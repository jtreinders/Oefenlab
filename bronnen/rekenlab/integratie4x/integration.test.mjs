import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {generate,generatorVersion,publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {skills,v220Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {newGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {verifyBaseline} from '../historie/baseline.mjs';
import {round4xIds} from './runtime.mjs';

test('4X registreert vijftien nieuwe vaardigheden bij de bestaande 115',()=>{
 assert.equal(generatorVersion,'2.21.0');
 assert.equal(Object.keys(v220Variants).length,115);
 assert.deepEqual(Object.keys(skills).filter(id=>!Object.hasOwn(v220Variants,id)).sort(),[...round4xIds].sort());
 for(const skillId of round4xIds)assert.throws(()=>generate({skillId,generatorVersion:'2.20.0'}));
});

test('Historische modellen, antwoorden en sessies uit 2.20.0 (volledig)',async()=>{
 const fixture=JSON.parse(readFileSync(new URL('../historie/v220-baseline.json',import.meta.url)));
 assert.deepEqual(v220Variants,fixture.cohort);
 await verifyBaseline(fixture,true);
});

for(const id of round4xIds)test(`4X ${id} geeft hints, hervat en keert munten eenmalig uit`,()=>{
 let practice=new Practice();
 practice.start({skillIds:[id],scope:[id],seed:42,now:1000});
 const hints=practice.hint();
 assert.ok(hints);
 const restoration=recover(practice.snapshot());
 assert.equal(restoration.warning,null);
 practice=restoration.practice;
 for(let i=0;i<10;i++){
  const question=practice.next(1000+i);
  assert.equal(question.skillId,id);
  assert.equal(question.generatorId,'rekenlab.opgaven4x');
  const full=generate(question);
  const answer=full.answer.oplossingen[0];
  assert.ok(!Object.hasOwn(publicQuestion(full),'answer'));
  assert.ok(!Object.hasOwn(publicQuestion(full),'features'));
  assert.equal(check(full,{}).correct,false);
  assert.equal(practice.submit(question.questionId,answer,1000+i).correct,true);
 }
 const summary=practice.summary(),game=newGame();
 assert.equal(summary.completedTen,true);
 assert.equal(game.earnedCoins,0);
 const receipt=reward(game,summary);
 assert.ok(receipt.total>0);
 assert.equal(game.earnedCoins,receipt.total);
 assert.throws(()=>reward(game,summary),/al beloond/);
});
