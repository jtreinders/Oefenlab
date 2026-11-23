import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { signalEvidence } from '../../../site/wiskunde/rekenlab/evidence.mjs';
import { generate, generatorVersion, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { defaults, skills, v215Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { validateResult } from '../../../site/wiskunde/rekenhuis/results.mjs';
import { eigenschappen, orienteer } from '../bouwronde4p/geometrie.mjs';
import { meta } from '../bouwronde4p/rk-m-025.mjs';
import { classificatieAntwoord, kenmerken } from '../bouwronde4p/tests/classificatie-orakel.mjs';
import { verifyBaseline } from '../historie/baseline.mjs';

const { id } = meta;
const { variants } = skills[id];
const day = 86_400_000;
const definitie = 'Een trapezium is een vierhoek met minstens één paar evenwijdige overstaande zijden.';
const vorm = q => meta.tiers[q.tier - 1][variants.indexOf(q.variant)].naam;
const solve = (q, panels = q.data.geometry.panels) => classificatieAntwoord(panels, vorm(q), q.prompt);

// Verwachte handelingen per vorm zijn onafhankelijk van de runtimevelden.
const signals = {
  hoekpunten: ['eigenschap', 'classificeren'],
  'driehoek-kiezen': ['herkennen'],
  'rechte-hoeken': ['eigenschap', 'classificeren'],
  'gelijke-zijden': ['eigenschap', 'classificeren'],
  'ruit-of-rechthoek': ['eigenschap', 'classificeren'],
  'parallelle-paren': ['eigenschap', 'classificeren'],
  'vierkant-inclusief': ['classificeren', 'meerdere-categorieen'],
  'trapezium-kiezen': ['herkennen'],
  'stelling-toetsen': ['eigenschap'],
  'eigenschap-combineren': []
};

test('4R voegt uitsluitend rk.m.025 toe in 2.16.0 onder Meten en maten', () => {
  assert.equal(generatorVersion, '2.16.0');
  assert.equal(Object.keys(skills).length, 86);
  assert.deepEqual(Object.keys(skills).filter(key => !Object.hasOwn(v215Variants, key)), [id]);
  assert.equal(skills[id].module, 'M');
  for (const version of ['1.0.0', ...Array.from({ length: 16 }, (_, i) => `2.${i}.0`)]) {
    assert.throws(() => generate({ skillId: id, generatorVersion: version }));
  }
});

test('4R inclusieve hiërarchie blijft gelijk bij draaiing en spiegeling', () => {
  const anchors = [
    [[[0, 0], [4, 0], [4, 4], [0, 4]], ['vierhoek', 'rechthoek', 'vierkant', 'ruit', 'parallellogram', 'trapezium']],
    [[[0, 0], [7, 0], [7, 4], [0, 4]], ['vierhoek', 'rechthoek', 'parallellogram', 'trapezium']],
    [[[0, 0], [5, 0], [8, 4], [3, 4]], ['vierhoek', 'ruit', 'parallellogram', 'trapezium']],
    [[[0, 0], [7, 0], [10, 4], [3, 4]], ['vierhoek', 'parallellogram', 'trapezium']],
    [[[0, 0], [7, 0], [5, 4], [3, 4]], ['vierhoek', 'trapezium']],
    [[[0, 0], [7, 1], [5, 4], [-1, 5]], ['vierhoek']]
  ];
  for (const [points, categories] of anchors) {
    for (let turn = 0; turn < 6; turn++) for (const mirrored of [false, true]) {
      const transformed = orienteer(points, turn, mirrored);
      assert.deepEqual(kenmerken(transformed).namen, categories);
      assert.deepEqual(eigenschappen(transformed).categorieen, categories);
    }
  }
});

test('Historische vraagmodellen, beoordelingen en hervatting uit 2.15.0 (volledig)', async () => {
  const baseline = JSON.parse(readFileSync(new URL('../historie/v215-baseline.json', import.meta.url)));
  assert.deepEqual(v215Variants, baseline.cohort);
  await verifyBaseline(baseline, true);
  for (const snapshot of baseline.sessions) {
    const { practice } = recover(snapshot);
    assert.deepEqual(practice.session.firstAnswers, snapshot.session.firstAnswers);
    assert.deepEqual(practice.session.improvements, snapshot.session.improvements);
    assert.deepEqual(practice.session.results, snapshot.session.results);
    assert.deepEqual(practice.learner.firstMastery, snapshot.learner.firstMastery);
  }
});

for (const [level, forms] of meta.tiers.entries()) for (const [index, form] of forms.entries()) {
  const tier = level + 1;
  test(`4R classificatie T${tier} ${form.naam}: onafhankelijk orakel en antwoordcontract`, () => {
    for (let seed = 0; seed < 32; seed++) {
      const q = generate({ skillId: id, tier, variant: variants[index], seed });
      const view = publicQuestion(q);
      const { panels, textProvidesHelp, definitie: shown } = view.data.geometry;
      const answers = solve(view);
      assert.equal(textProvidesHelp, true);
      for (const field of view.data.fields) assert.deepEqual(Object.keys(field), field.options ? ['id', 'label', 'kind', 'options'] : ['id', 'label', 'kind']);
      for (const key of ['answer', 'hint', 'hints', 'patterns', 'features']) assert.ok(!(key in view));
      for (const panel of panels) for (const key of ['kenmerken', 'categorieen', 'answer', 'oplossing']) assert.ok(!(key in panel));
      assert.equal(new Set(q.answer.hints).size, 3);
      const assessment = check(q, answers);
      assert.equal(assessment.correct, true);
      assert.deepEqual(solve(view, panels.map(p => ({ ...p, punten: orienteer(p.punten, p.draai, p.spiegel) }))), answers);
      assert.deepEqual(solve(view, panels.map(p => ({ ...p, punten: orienteer(p.punten, (p.draai + 1) % 6, !p.spiegel) }))), answers);
      assert.equal(shown, ['parallelle-paren', 'trapezium-kiezen', 'vierkant-inclusief'].includes(form.naam) ? definitie : '');
      if (shown) {
        assert.match(assessment.feedback, /Uitleg:.*evenwijdige/);
        assert.doesNotMatch(assessment.feedback, /precies één paar/i);
      }
      const expectedSignals = [...signals[form.naam]];
      if (form.naam === 'parallelle-paren' && answers.namen.length > 1) expectedSignals.push('meerdere-categorieen');
      assert.deepEqual(q.features.coverageSignals, expectedSignals);
      if (form.naam === 'vierkant-inclusief') {
        assert.deepEqual(answers.namen, ['vierhoek', 'rechthoek', 'vierkant', 'ruit', 'parallellogram', 'trapezium']);
        assert.equal(check(q, { namen: ['vierkant'] }).correct, false);
      }
      if (form.naam === 'trapezium-kiezen') {
        assert.equal(answers.figuren.length, 2);
        assert.ok(panels.some(p => kenmerken(p.punten).paren === 2));
      }
      for (const { id: field, options } of view.data.fields) {
        const { [field]: answer, ...missing } = answers;
        const wrong = options?.find(option => Array.isArray(answer) ? !answer.includes(option) : option !== answer);
        const invalid = Array.isArray(answer) ? [[], [answer[0], answer[0]], [wrong ?? 'ongeldig']] : ['', null, 'ongeldig', wrong ?? 99];
        for (const response of [missing, ...invalid.map(value => ({ ...answers, [field]: value }))]) {
          const result = check(q, response);
          assert.equal(result.correct, false);
          assert.equal(result.components[field], false);
          assert.match(result.fieldFeedback[field], /\S/);
        }
      }
    }
  });
}

test('4R G1, G2 en G3 gebruiken zelfstandige eerste antwoorden en verse signalen', () => {
  let practice = new Practice();
  let serial = 0;
  let now = 20 * day;
  const start = options => practice.start({ skillIds: [id], seed: ++serial, now, ...options });
  const next = () => practice.session?.status === 'active' ? practice.next(now) : start();
  const submit = (q, value = solve(q)) => practice.submit(q.questionId, value, ++now);
  const learner = () => practice.learner.skills[id];

  const first = start({ mode: 'adaptive' });
  practice.help();
  const firstHint = practice.hint();
  const restored = recover(practice.snapshot());
  assert.equal(restored.warning, null);
  practice = restored.practice;
  assert.deepEqual(practice.question(), first);
  assert.equal(new Set([firstHint, practice.hint(), practice.hint()]).size, 3);
  const wrong = submit(first, {});
  assert.equal(wrong.helped, true);
  assert.equal(wrong.correct, false);
  assert.equal(practice.retry(first, solve(first), ++now).correct, true);
  assert.deepEqual(practice.session.results, [wrong]);
  assert.ok(Object.values(signalEvidence(learner(), defaults, now).counts).every(count => count === 0));

  for (let i = 0; i < 100 && !learner().mastered; i++) assert.equal(submit(next()).correct, true);
  assert.equal(learner().tier, 5);
  assert.equal(learner().mastered, true);
  assert.equal(signalEvidence(learner(), defaults, now).complete, true);
  const firstMastery = structuredClone(practice.learner.firstMastery);
  assert.deepEqual(Object.keys(firstMastery), [id]);
  const earlier = next();
  now += 8 * day;
  submit(earlier);
  assert.equal(learner().review.status, 'pending');
  for (let i = 0; i < 2; i++) {
    const q = next();
    practice.help();
    assert.equal(submit(q).helped, true);
  }
  assert.equal(learner().review.status, 'pending');
  for (let i = 0; i < 60 && learner().review.status !== 'passed'; i++) submit(next());
  assert.equal(learner().review.status, 'passed');
  assert.deepEqual(practice.learner.firstMastery, firstMastery);
  while (practice.session.status === 'active') submit(next());
  assert.equal(validateResult(practice.summary()).contractVersion, '1.0');

  const support = new Practice();
  const initial = support.start({ skillIds: [id], seed: 4, now });
  const save = support.snapshot();
  save.learner.skills[id].tier = 3;
  practice = recover(save).practice;
  assert.equal(practice.question().questionId, initial.questionId);
  practice.abort(now);
  let guided = start({ mode: 'support' });
  for (let i = 0; i < 2; i++) {
    assert.equal(guided.tier, 2);
    assert.equal(submit(guided).difficultyRelation, 'below');
    guided = practice.next(now);
  }
  assert.equal(guided.tier, 3);
});
