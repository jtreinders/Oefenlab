import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { generate, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { v224Variants, v225Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { heeftVakuitleg } from '../../../site/wiskunde/rekenlab/uitleg/index.mjs';
import { algebraIds } from '../../../site/wiskunde/rekenlab/opgaven5c/runtime.mjs';
import { reward } from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import { newGame } from '../../../site/wiskunde/rekenhuis/storage.mjs';

test('2.24.0 bewaart opgaven en correctie in drie tiers van alle varianten', () => {
  const { version, sha256 } = JSON.parse(readFileSync(new URL('./v224-kern.json', import.meta.url)));
  const hash = createHash('sha256');
  for (const [skillId, variants] of Object.entries(v224Variants)) {
    for (const variant of variants) for (const tier of [1, 3, 5]) {
      const q = generate({ skillId, variant, tier, seed: 123456789, generatorVersion: version });
      hash.update(JSON.stringify([q, check(q, 'ongeldig')]) + '\n');
    }
  }
  assert.equal(hash.digest('hex'), sha256);
  assert.deepEqual(Object.keys(v225Variants).filter(id => !Object.hasOwn(v224Variants, id)), algebraIds);
});

for (const skillId of algebraIds) test(skillId + ' werkt in een hervatte oefenreeks met munten', () => {
  assert.throws(() => generate({ skillId, generatorVersion: '2.24.0' }), /Ongeldige opgaveparameters/);
  const preview = publicQuestion(generate({ skillId, seed: 4213 }));
  assert.equal(preview.answer, undefined);
  assert.equal(preview.features, undefined);
  assert.ok(heeftVakuitleg(skillId));

  let practice = new Practice();
  practice.start({ skillIds: [skillId], scope: [skillId], sessionId: '5c-' + skillId, seed: 42, now: 1000 });
  assert.ok(practice.hint());
  ({ practice } = recover(practice.snapshot()));
  const varianten = new Set();
  for (let i = 0; i < 10; i++) {
    const q = generate(practice.next(1000 + i));
    assert.equal(q.skillId, skillId);
    varianten.add(q.variant);
    assert.equal(check(q, {}).correct, false);
    assert.ok(practice.submit(q.questionId, q.answer.oplossingen[0], 1000 + i).correct);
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
