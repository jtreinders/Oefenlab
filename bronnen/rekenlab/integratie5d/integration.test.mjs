import test from 'node:test';
import assert from 'node:assert/strict';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { generate, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { heeftVakuitleg } from '../../../site/wiskunde/rekenlab/uitleg/index.mjs';
import { reward } from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import { newGame } from '../../../site/wiskunde/rekenhuis/storage.mjs';

import { oplossing } from './orakel.mjs';
for (const skillId of ['rk.m.001','rk.m.002','rk.m.008']) test(skillId + ' werkt in een hervatte oefenreeks met munten', () => {
  assert.throws(() => generate({ skillId, generatorVersion: '2.25.0' }), /Ongeldige opgaveparameters/);
  const preview = publicQuestion(generate({ skillId, seed: 4213 }));
  assert.equal(preview.answer, undefined);
  assert.equal(preview.features, undefined);
  assert.ok(heeftVakuitleg(skillId));

  let practice = new Practice();
  practice.start({ skillIds: [skillId], scope: [skillId], sessionId: '5d-' + skillId, seed: 42, now: 1000 });
  assert.ok(practice.hint());
  ({ practice } = recover(practice.snapshot()));
  const varianten = new Set();
  for (let i = 0; i < 10; i++) {
    const q = generate(practice.next(1000 + i));
    assert.equal(q.skillId, skillId);
    varianten.add(q.variant);
    assert.equal(check(q, {}).correct, false);
    assert.ok(practice.submit(q.questionId, oplossing(publicQuestion(q)), 1000 + i).correct);
  }
  assert.ok(varianten.size >= 2);
  const summary = practice.summary();
  const game = newGame();
  assert.ok(summary.completedTen);
  const receipt = reward(game, summary);
  assert.ok(receipt.total > 0);
  assert.equal(game.earnedCoins, receipt.total);
  assert.throws(() => reward(game, summary), /al beloond/);
});
