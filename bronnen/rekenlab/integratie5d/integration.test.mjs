import {createHash} from 'node:crypto';
import {v225Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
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


test('Generator 2.27.0 behoudt de oorspronkelijke nakijkbare schatvragen',()=>{
 const hash=createHash('sha256');
 for(const variant of ['referentie','grootteorde'])for(const tier of [1,3,5]){
  hash.update(JSON.stringify(generate({skillId:'rk.m.002',variant,tier,seed:123456789,generatorVersion:'2.27.0'}))+'\n');
 }
 assert.equal(hash.digest('hex'),'d079981e42dd1df48c32de7b757e37518431d02b1c0bcdee344dd1da9486a049');
});

test('2.25.0 behoudt de opgaven en correctie van main vóór 5D',()=>{
 const hash=createHash('sha256');
 for(const [skillId,variants] of Object.entries(v225Variants)) for(const variant of variants) for(const tier of [1,3,5]){
  const q=generate({skillId,variant,tier,seed:123456789,generatorVersion:'2.25.0'});
  hash.update(JSON.stringify([q,check(q,'ongeldig')])+'\n');
 }
 assert.equal(hash.digest('hex'),'09dd08a7e73fa4a570d84cc82b3e3ee5e36a27f29cb8469981d2cd3aecb1ea0e');
});

test('De begrensde meetvragen zijn oplosbaar vanuit de leerlingweergave',()=>{
 for(const [skillId,varianten] of Object.entries({'rk.m.001':['grootheid','eenheid'],'rk.m.002':['referentie','grootteorde'],'rk.m.008':['aflezen','schaalstap','startwaarde']})){
  for(const variant of varianten) for(const tier of [1,2,3,4,5]) for(let seed=0;seed<32;seed++){
   const q=generate({skillId,variant,tier,seed});
   const antwoord=oplossing(publicQuestion(q));
   assert.ok(check(q,antwoord).correct);
   const veld=q.data.fields[0];
   const fout=veld.options?veld.options.find(optie=>optie!==antwoord[veld.id]):'99999';
   const beoordeling=check(q,{[veld.id]:fout});
   assert.equal(beoordeling.correct,false);
   assert.ok(beoordeling.fieldFeedback[veld.id]);
  }
 }
});

test('Een meetvraag beoordeelt de gekozen grootheid en eenheid afzonderlijk',()=>{
 for(const tier of [1,3,5]){
  const q=generate({skillId:'rk.m.001',tier,seed:42});
  const goed=oplossing(publicQuestion(q));
  assert.deepEqual(Object.keys(goed),['grootheid','eenheid']);
  for(const field of q.data.fields){
   const fout=field.options.find(option=>option!==goed[field.id]);
   const beoordeling=check(q,{...goed,[field.id]:fout});
   assert.equal(beoordeling.correct,false);
   assert.ok(beoordeling.fieldFeedback[field.id]);
  }
  assert.ok(check(q,goed).correct);
 }
});

test('Generator 2.26.0 toont dezelfde eerdere grootheid- en eenheidsvragen',()=>{
 const hash=createHash('sha256');
 for(const variant of ['grootheid','eenheid'])for(const tier of [1,3,5]){
  hash.update(JSON.stringify(generate({skillId:'rk.m.001',variant,tier,seed:123456789,generatorVersion:'2.26.0'}))+'\n');
 }
 assert.equal(hash.digest('hex'),'1a78dd4a4f001f22079cc52e35e55af81a2ad08c806068ab5caff14f3eda95d0');
});

test('Een geholpen meetkeuze of verbetering herschrijft het eerste antwoord niet',()=>{
 const id='rk.m.001';
 let p=new Practice();
 const q=p.start({skillIds:[id],scope:[id],seed:721,now:1000});
 const goed=oplossing(q);
 p.hint();
 ({practice:p}=recover(p.snapshot()));
 const first=p.submit(q.questionId,{...goed,eenheid:''},1001);
 assert.equal(first.correct,false);
 assert.equal(first.helped,true);
 assert.ok(p.retry(q,goed,1002,'meetkeuze-verbeterd').correct);
 assert.deepEqual(p.submit(q.questionId,goed,1003),first);
 const next=p.next(1004);
 assert.notEqual(next.questionId,q.questionId);
 const independent=p.submit(next.questionId,oplossing(next),1005);
 assert.equal(independent.correct,true);
 assert.equal(independent.helped,false);
});
