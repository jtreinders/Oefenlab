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
