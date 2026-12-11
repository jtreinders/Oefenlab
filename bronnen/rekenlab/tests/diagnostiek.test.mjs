import test from 'node:test';
import assert from 'node:assert/strict';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {diagnosticFinished, diagnosticLimit, diagnosticNext, diagnosticSkills, firstAttempts} from '../../../site/wiskunde/rekenlab/diagnostiek.mjs';

test('starttoets kiest alle modules en wisselt probe na eerdere lokale antwoorden', () => {
 const ids = diagnosticSkills();
 assert.equal(new Set(ids.map(id => skills[id].module)).size, 7);
 const history = [{correct:true, helped:false, tier:2, at:1, questionId:'oud:q1'}];
 const learner = {skills:{[ids[0]]:{history}}};
 const before = structuredClone(learner);
 assert.notEqual(diagnosticSkills(learner)[0], ids[0]);
 assert.deepEqual(learner, before);
 assert.equal(firstAttempts(learner, ids[0]).length, 1);
});

for (const correct of [true, false]) {
 test(`starttoets past niveau, spreiding en lengte aan bij ${correct ? 'juiste' : 'onjuiste'} antwoorden`, () => {
  const learner = {skills:{}};
  const ids = diagnosticSkills(learner);
  const results = [];
  let item;
  while ((item = diagnosticNext(ids, results, learner))) {
   assert.ok(results.length < diagnosticLimit);
   const last = results.at(-1);
   if (last) assert.notEqual(skills[last.skillId].module, skills[item.skillId].module);
   const prior = results.find(row => row.skillId === item.skillId);
   assert.equal(item.tier, prior ? (correct ? 3 : 1) : 2);
   if (prior) assert.notEqual(item.variant, prior.variant);
   const q = generate({...item, seed:40 + results.length});
   assert.equal(q.skillId, item.skillId);
   results.push({...item, correct, helped:false});
  }
  assert.equal(results.length, correct ? 10 : diagnosticLimit);
  assert.equal(diagnosticFinished(results), true);
 });
}

test('geholpen antwoord verhoogt het niveau niet en geeft geen korte route', () => {
 const ids = diagnosticSkills();
 const results = ids.map(id => ({skillId:id, tier:2, variant:skills[id].variants[0], correct:true, helped:true}));
 assert.equal(diagnosticNext(ids, results).tier, 1);
 assert.equal(diagnosticFinished([...results, ...results.slice(0, 3)]), false);
});

test('alle probevarianten kunnen op elk niveau worden gegenereerd', () => {
 const first = diagnosticSkills();
 const second = diagnosticSkills({skills:Object.fromEntries(first.map(id =>
  [id, {history:[{correct:true, helped:false, tier:2, at:1}]}]))});
 for (const skillId of [...first, ...second]) {
  for (const variant of skills[skillId].variants) {
   for (let tier = 1; tier <= 5; tier++) {
    assert.equal(generate({skillId, variant, tier, seed:37}).tier, tier);
   }
  }
 }
});
