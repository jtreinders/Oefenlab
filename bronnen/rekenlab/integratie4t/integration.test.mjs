import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { generate, generatorVersion, publicQuestion } from '../../../site/wiskunde/rekenlab/generators.mjs';
import { skills, v217Variants } from '../../../site/wiskunde/rekenlab/skills.mjs';
import { verifyBaseline } from '../historie/baseline.mjs';
import { round4tIds } from './runtime.mjs';
import { oplossing } from './orakel.mjs';

test('4T registreert uitsluitend de acht doelen naast de 94 bestaande 4S-vaardigheden', () => {
  assert.equal(generatorVersion, '2.18.0');
  assert.equal(Object.keys(v217Variants).length, 94);
  assert.deepEqual(Object.keys(skills).filter(id => !Object.hasOwn(v217Variants, id)).sort(), [...round4tIds].sort());
  for (const id of round4tIds) {
    assert.throws(() => generate({skillId:id,generatorVersion:'2.17.0'}));
    assert.ok(skills[id].prerequisites.every(prior => Object.hasOwn(skills,prior)));
  }
});

test('Historische modellen, antwoorden en sessies uit 2.17.0 (volledig)', async () => {
  const fixture = JSON.parse(readFileSync(new URL('../historie/v217-baseline.json',import.meta.url)));
  assert.deepEqual(v217Variants,fixture.cohort);
  await verifyBaseline(fixture, true);
});

for (const skillId of round4tIds) {
  test(`${skillId} · generator en corrector toetsen openbare 4T-gegevens`, () => {
    for (const variant of skills[skillId].variants) for (let tier=1;tier<=5;tier++) for (let j=0;j<8;j++) {
      const q=generate({skillId,variant,tier,seed:Math.imul(j,2654435761)>>>0});
      const open=publicQuestion(q);
      for (const key of ['answer','patterns','hint','features']) assert.ok(!Object.hasOwn(open,key));
      assert.equal(check(q,oplossing(open)).correct,true);
      assert.equal(check(q,null).correct,false);
    }
  });
}
