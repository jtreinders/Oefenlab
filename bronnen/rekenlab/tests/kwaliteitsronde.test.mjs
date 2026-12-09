import {createHash} from 'node:crypto';
import {v226Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {newLearner, skillState} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';

test('Herlaad een herhaalreeks met inhoudsbewijs uit een lange tabel', () => {
  const skillId = 'rk.b.014';
  const learner = newLearner();
  const state = skillState(learner, skillId);
  Object.assign(state, {mastered: true, masteredAt: 0, lastPractice: 0});
  learner.firstMastery[skillId] = {skillId, at: 0, eventId: 'eerste-beheersing'};
  const now = 8 * 86400000;
  const practice = new Practice(learner);
  practice.start({skillIds: [skillId], sessionId: 'herhaling-tabel', now});
  const question = generate(practice.session.pending);
  assert.ok(question.features.contentKey.length > 200);
  practice.submit(question.questionId, question.answer.oplossingen[0], now);
  const review = structuredClone(state.review);
  assert.deepEqual(review.contents, [question.features.contentKey]);
  const restored = recover(JSON.parse(JSON.stringify(practice.snapshot())));
  assert.equal(restored.warning, null);
  assert.deepEqual(restored.practice.learner.skills[skillId].review, review);
});

test('2.26.0 behoudt de oorspronkelijke opgaven van alle actieve vaardigheden', () => {
  const hash = createHash('sha256');
  for (const [skillId, variants] of Object.entries(v226Variants)) {
    for (const variant of variants) for (const tier of [1, 2, 3, 4, 5]) {
      for (const seed of [0, 41, 123456789]) {
        hash.update(JSON.stringify(generate({skillId, variant, tier, seed, generatorVersion: '2.26.0'})) + '\n');
      }
    }
  }
  assert.equal(hash.digest('hex'), '14899402a66614137afd7880ba3c37979cfa6054467f9ca94142b4855512a6b2');
});

test('Machten met negatief grondtal vragen om de pariteit van de exponent', () => {
  const tekens = new Set();
  for (let seed = 0; seed < 32; seed++) {
    const q = generate({skillId: 'rk.g.047', tier: 4, variant: 'waarde', seed});
    const match = /\((-\d+)\)\^\((\d+)\)/.exec(q.prompt);
    if (!match) continue;
    const [, grondtal, exponent] = match;
    const waarde = Array.from({length: Number(exponent)}, () => Number(grondtal)).reduce((a, b) => a * b, 1);
    tekens.add(Math.sign(waarde));
    assert.equal(check(q, {antwoord: waarde}).correct, true);
    assert.equal(check(q, {antwoord: -waarde}).correct, false);
  }
  assert.deepEqual(tekens, new Set([-1, 1]));
});

test('Een breuk met het wiskundige minteken houdt de gevraagde breuknotatie', () => {
  const question = {rules: {}, answer: {kind: 'fraction', value: '-1/2', simplified: true}};
  assert.equal(check(question, '−1/2').correct, true);
  assert.equal(check(question, '−2/4').correct, false);
  const metNoemer = {...question, answer: {kind: 'fraction', value: '-1/2', denominator: 4}};
  assert.equal(check(metNoemer, '−2/4').correct, true);
  assert.equal(check(metNoemer, '−1/2').correct, false);
});
