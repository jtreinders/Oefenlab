import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { signalEvidence } from '../../../site/wiskunde/rekenlab/evidence.mjs';
import { generate, generatorVersion, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { defaults, skills, v214Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { validateResult } from '../../../site/wiskunde/rekenhuis/results.mjs';
import { solve } from './antwoord.mjs';
import { solutionFor } from '../bouwronde4q/tests/orakel.mjs';
import { verifyBaseline } from '../historie/baseline.mjs';

const baseline = JSON.parse(readFileSync(new URL('../historie/v214-baseline.json', import.meta.url)));
const ids = Object.keys(solutionFor);
const day = 86400000;

test('4Q registreert vier vaardigheden onder Verbanden en bevriest 2.14.0', () => {
  assert.equal(generatorVersion, '2.15.0');
  assert.equal(Object.keys(skills).length, 85);
  assert.deepEqual(v214Variants, baseline.cohort);
  assert.deepEqual(Object.keys(skills).filter(id => !Object.hasOwn(v214Variants, id)), ids);
  for (const id of ids) {
    assert.equal(skills[id].module, 'C');
    assert.throws(() => generate({ skillId: id, generatorVersion: '2.14.0' }));
  }
});

test('Historische vraagmodellen en hervatting uit 2.14.0 (volledig)', async () => {
  await verifyBaseline(baseline, true);
});

for (const skillId of ids) {
  for (let tier = 1; tier <= 5; tier++) for (const variant of skills[skillId].variants) {
    test(`4Q productie ${skillId} T${tier} ${variant} vanuit de zichtbare gegevens`, () => {
      for (const seed of [0, 1, 5, 42, 93, 361, 0x80000000, 0xffffffff]) {
        const full = generate({ skillId, tier, variant, seed });
        const visible = publicQuestion(full);
        assert.equal(visible.generatorId, 'rekenlab.gegevens4q');
        for (const key of ['answer', 'features', 'hint', 'hints', 'patterns']) assert.ok(!(key in visible));
        assert.equal(new Set(full.answer.hints).size, 3);
        assert.equal(check(full, solve(visible)).correct, true, full.questionId);
        const parts = solve(visible).split(';');
        for (const [index, field] of visible.data.fields.entries()) {
          for (const invalid of ['', 'ongeldig']) {
            const partial = parts.with(index, invalid).join(';');
            const result = check(full, partial);
            assert.equal(result.correct, false);
            assert.deepEqual(result.components, Object.fromEntries(visible.data.fields.map(f => [f.id, f.id !== field.id])));
            assert.ok(result.feedback.includes(field.label));
          }
        }
        if (skillId === 'rk.b.021') {
          assert.equal(full.features.coverageSignals.includes('construeren'), variant === 'maken' && tier >= 3);
          if (variant === 'maken') assert.equal(check(full, parts.map(part => part.replace('hoogte=', '')).join(';')).correct, false);
        }
      }
    });
  }

  test(`4Q ${skillId}: eerste poging, hervatten, G1, G2 en verse G3`, () => {
    let practice = new Practice();
    let serial = 0;
    const now = 20 * day;
    function start(at) {
      return practice.start({ skillIds: [skillId], now: at, seed: Math.imul(++serial, 2654435761) >>> 0 });
    }
    function restore() {
      const restored = recover(practice.snapshot());
      assert.equal(restored.warning, null);
      practice = restored.practice;
    }
    function next(at) {
      return practice.session?.status === 'active' ? practice.next(at) : start(at);
    }

    const first = start(now);
    const hints = [practice.hint()];
    restore();
    hints.push(practice.hint(), practice.hint());
    assert.equal(new Set(hints).size, 3);
    const wrong = practice.submit(first.questionId, '', now);
    assert.equal(wrong.correct, false);
    assert.equal(wrong.helped, true);
    assert.equal(practice.retry(first, solve(first), now).correct, true);
    restore();
    assert.equal(practice.session.firstAnswers[first.questionId], '');
    assert.deepEqual(practice.session.results, [wrong]);
    assert.equal(practice.session.improvements.length, 1);
    assert.ok(!Object.hasOwn(practice.summary(), 'firstAnswers'));

    for (let i = 0; i < 160 && !practice.learner.skills[skillId].mastered; i++) {
      const q = next(now);
      assert.equal(q.skillId, skillId);
      assert.equal(practice.submit(q.questionId, solve(q), now).correct, true);
      if (practice.session.status === 'completed') assert.doesNotThrow(() => validateResult(practice.summary()));
      restore();
    }
    const state = practice.learner.skills[skillId];
    assert.ok(state.tier >= 3 && state.mastered);
    const mastery = structuredClone(practice.learner.firstMastery[skillId]);
    assert.ok(mastery);
    assert.equal(signalEvidence(state, defaults, now).missing.length, 0);

    const due = now + 8 * day;
    const historicalIds = new Set(state.history.map(event => event.questionId));
    for (let i = 0; i < 100 && practice.learner.skills[skillId].review?.status !== 'passed'; i++) {
      const q = next(due);
      assert.ok(!historicalIds.has(q.questionId));
      assert.equal(practice.submit(q.questionId, solve(q), due).correct, true);
      restore();
    }
    const review = practice.learner.skills[skillId].review;
    assert.equal(review.status, 'passed');
    assert.ok(review.evidence.every(event => !historicalIds.has(event.questionId)));
    assert.deepEqual(practice.learner.firstMastery[skillId], mastery);
  });
}
