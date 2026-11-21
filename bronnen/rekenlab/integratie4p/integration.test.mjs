import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { generate, generatorVersion, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { coverageSatisfied, skillState } from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import { signalEvidence } from '../../../site/wiskunde/rekenlab/evidence.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { defaults, skills, v213Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { validateResult } from '../../../site/wiskunde/rekenhuis/results.mjs';
import { answerFor, verifyBaseline } from '../historie/baseline.mjs';
import * as perimeter from '../bouwronde4p/rk-m-011.mjs';
import * as area from '../bouwronde4p/rk-m-012.mjs';
import * as angles from '../bouwronde4p/rk-m-026.mjs';

const makers = [perimeter, area, angles];
const baseline = JSON.parse(readFileSync(new URL('../historie/v213-baseline.json', import.meta.url)));

test('4P registreert uitsluitend de vrijgegeven IDs en bewaart het 2.13.0-cohort', () => {
  assert.equal(generatorVersion, '2.14.0');
  assert.equal(Object.keys(skills).length, 81);
  assert.deepEqual(v213Variants, baseline.cohort);
  assert.deepEqual(Object.keys(skills).filter(id => !Object.hasOwn(v213Variants, id)), makers.map(maker => maker.meta.id));
  for (const maker of makers) assert.throws(() => generate({ skillId: maker.meta.id, generatorVersion: '2.13.0' }));
});

test('Historische vraagmodellen en hervatting uit 2.13.0 (volledig)', async () => {
  await verifyBaseline(baseline, true);
});

for (const maker of makers) for (const [level, forms] of maker.meta.tiers.entries()) {
  for (const [index, form] of forms.entries()) {
    const skillId = maker.meta.id;
    const variant = skills[skillId].variants[index];
    const tier = level + 1;
    test(`4P antwoordcontract ${skillId} T${tier} ${form.naam}`, () => {
      for (const seed of [0, 42, 93, 0xffffffff]) {
        let mixed = seed >>> 0;
        mixed = Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b);
        mixed = Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b);
        mixed ^= mixed >>> 16;
        const source = maker.generate(tier, form.naam, mixed >>> 0);
        const full = generate({ skillId, tier, variant, seed });
        const view = publicQuestion(full);
        const raw = Object.fromEntries(source.fields.map(field => [field.id, field.value]));
        assert.deepEqual(full.answer.hints, source.hints);
        assert.deepEqual(view.data.fields.map(field => field.id), Object.keys(raw));
        assert.equal(check(full, raw).correct, true);
        for (const key of ['answer', 'hint', 'hints', 'patterns', 'features']) assert.equal(Object.hasOwn(view, key), false);
        for (const [i, panel] of source.visual.panelen.entries()) {
          assert.deepEqual(view.data.geometry.panels[i].punten, panel.weergave ?? panel.punten);
        }
        for (const field of source.fields) {
          const { [field.id]: omitted, ...missing } = raw;
          assert.equal(check(full, missing).correct, false);
          for (const value of [true, '', null, {}, field.kind === 'selectie' ? [...omitted, omitted[0]] : 'ongeldig']) {
            const result = check(full, { ...raw, [field.id]: value });
            assert.equal(result.correct, false);
            assert.equal(result.components[field.id], false);
            assert.deepEqual(result.fieldFeedback, { [field.id]: field.feedback });
          }
        }
        assert.equal(check(full, { ...raw, extra: 0 }).correct, false);
      }
    });
  }
}

test('Meetkundige handelingen hebben eigen bewijsvelden', () => {
  const lines = generate({ skillId: perimeter.meta.id, tier: 4, variant: 'vorm-a' });
  const { rand, ...calculation } = answerFor(lines);
  assert.deepEqual(check(lines, calculation).components, { rand: false, omtrek: true, eenheid: true });
  const numeric = generate({ skillId: perimeter.meta.id, tier: 3, variant: 'vorm-b' });
  assert(!numeric.features.coverageSignals.includes('buitenrand'));
  const product = generate({ skillId: area.meta.id, tier: 2, variant: 'vorm-a' });
  assert.deepEqual(product.features.coverageSignals, ['rekenen']);
  const understanding = generate({ skillId: area.meta.id, tier: 3, variant: 'vorm-a' });
  const { reden, ...number } = answerFor(understanding);
  assert.equal(check(understanding, number).components.reden, false);
  assert(understanding.features.coverageSignals.includes('begrip'));
});

for (const { meta: { id } } of makers) {
  test(`4P ${id} G1, G2, G3, eerste bewijs en resultaatcontract`, () => {
    let practice = new Practice(), serial = 0, now = 1000;
    const next = () => practice.session?.status === 'active' ? practice.next(now) :
      practice.start({ skillIds: [id], sessionId: `meetkunde-${++serial}`, seed: serial, now });
    const submit = (view, value = answerFor(generate(view))) => practice.submit(view.questionId, value, ++now);
    const state = () => practice.learner.skills[id];
    const first = next();
    practice.help();
    const hinted = practice.hint();
    const restored = recover(practice.snapshot());
    assert.equal(restored.warning, null);
    practice = restored.practice;
    assert.deepEqual(practice.question(), first);
    assert.notEqual(practice.hint(), hinted);
    const row = submit(first, {});
    assert.equal(row.helped, true);
    assert.equal(row.correct, false);
    assert.equal(practice.retry(first, answerFor(generate(first)), now + 1, 'verbetering').correct, true);
    assert.deepEqual(practice.session.results, [row]);
    assert.equal(signalEvidence(state(), defaults, now).complete, false);

    for (let i = 0; i < 80; i++) assert.equal(submit(next()).correct, true);
    assert.equal(state().tier, 5);
    assert.equal(coverageSatisfied(state(), defaults, now), true);
    assert.equal(state().mastered, true);
    const fact = structuredClone(practice.learner.firstMastery);
    assert.deepEqual(Object.keys(fact), [id]);

    const old = next();
    now += 8 * 86400000;
    submit(old);
    assert.equal(state().review.status, 'pending');
    for (let i = 0; i < 10; i++) {
      const view = next();
      practice.session.pending.reviewId = 'verouderde-uitgifte';
      submit(view);
    }
    assert.equal(state().review.status, 'pending');
    for (let i = 0; i < 36; i++) submit(next());
    assert.equal(state().review.status, 'passed');
    assert.deepEqual(practice.learner.firstMastery, fact);
    while (practice.session.status === 'active') submit(next());
    assert.ok(validateResult(practice.summary()));

    const support = new Practice();
    skillState(support.learner, id).tier = 3;
    let guided = support.start({ skillIds: [id], mode: 'support', seed: 87, now });
    for (let i = 0; i < 2; i++) {
      assert.equal(guided.tier, 2);
      assert.equal(support.submit(guided.questionId, answerFor(generate(guided)), ++now).difficultyRelation, 'below');
      guided = support.next(now);
    }
    assert.equal(guided.tier, 3);
  });
}
