import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { generate, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { Practice } from '../../../site/wiskunde/rekenlab/session.mjs';
import { recover } from '../../../site/wiskunde/rekenlab/recovery.mjs';
import { v221Variants, v222Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { heeftVakuitleg } from '../../../site/wiskunde/rekenlab/uitleg/index.mjs';
import { meetkundeIds } from '../../../site/wiskunde/rekenlab/opgaven4z/runtime.mjs';
import { reward } from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import { newGame } from '../../../site/wiskunde/rekenhuis/storage.mjs';

const lees = bestand => JSON.parse(readFileSync(new URL(bestand, import.meta.url)));

test('2.21.0 genereert dezelfde opgaven en hervat een reeks na een eerder antwoord', () => {
  const { version, sha256 } = lees('./v221-kern.json');
  const hash = createHash('sha256');
  for (const [skillId, variants] of Object.entries(v221Variants)) {
    for (const variant of variants) for (const tier of [1, 3, 5]) {
      const q = generate({ skillId, variant, tier, seed: 123456789, generatorVersion: version });
      hash.update(JSON.stringify([q, check(q, 'ongeldig')]) + '\n');
    }
  }
  assert.equal(hash.digest('hex'), sha256);
  const { snapshot, view } = lees('./v221-sessie.json');
  const { practice, warning } = recover(snapshot);
  assert.equal(warning, null);
  assert.deepEqual(JSON.parse(JSON.stringify(practice.question())), view);
  for (let i = 1; i < 10; i++) {
    const q = generate(practice.next(2000 + i));
    assert.equal(q.generatorVersion, version);
    assert.ok(practice.submit(q.questionId, q.answer.oplossingen[0], 2000 + i).correct);
  }
  assert.ok(practice.summary().completedTen);
});

test('De nieuwe meetdoelen zitten alleen in de nieuwe generatorversie', () => {
  assert.deepEqual(Object.keys(v222Variants).filter(id => !Object.hasOwn(v221Variants, id)), meetkundeIds);
  for (const skillId of meetkundeIds) {
    assert.throws(() => generate({ skillId, generatorVersion: '2.21.0' }), /Ongeldige opgaveparameters/);
    const preview = publicQuestion(generate({ skillId, seed: 4213 }));
    assert.equal(preview.answer, undefined);
    assert.equal(preview.features, undefined);
    assert.ok(heeftVakuitleg(skillId));
  }
});

for (const skillId of meetkundeIds) test(skillId + ' oefent tien opgaven en keert munten één keer uit', () => {
  let practice = new Practice();
  practice.start({ skillIds: [skillId], scope: [skillId], sessionId: '4z-' + skillId, seed: 42, now: 1000 });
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
