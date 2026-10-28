import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {generate,publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {percentChangeIds} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {importGame,exportGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {oracle} from '../bouwronde4d/tests/orakel.mjs';

test('4D echte beheersingsbonnen: vijf nieuwe IDs, permanente bonus en geen tweede beloning na herbeheersing',()=>{
 for(const id of percentChangeIds){
  let p=new Practice(),game=importGame(readFileSync(new URL('../../rekenhuis/tests/fixtures/phase5.json',import.meta.url),'utf8'));
  let serial=0,masteryPaid=0;
  function round(correct=true){
   p.start({skillIds:[id],sessionId:`percent-change-reward-${id}-${++serial}`,seed:Math.imul(serial,2654435761)>>>0,now:1000});
   for(let i=0;i<10;i++){const q=generate(p.next(1000));p.submit(q.questionId,correct?oracle(publicQuestion(q)):'onjuist',1000);}
   const summary=p.summary(),before=game.permanentBonus.remainder,r=reward(game,summary);
   assert.equal(r.bonus.bps,11500);
   assert.equal(r.permanentExtra,Math.floor((r.bonus.eligible*1500+before)/10000));
   assert.equal(game.permanentBonus.remainder,(r.bonus.eligible*1500+before)%10000);
   masteryPaid+=r.mastery;
   const saved=exportGame(game);assert.throws(()=>reward(game,summary),/al beloond/);assert.equal(exportGame(game),saved);
   game=importGame(saved);const restored=recover(p.snapshot());assert.equal(restored.warning,null);p=restored.practice;
  }
  for(let i=0;i<20;i++)round();
  assert.equal(p.learner.skills[id].mastered,true,id);assert.equal(masteryPaid,20,id);
  assert.equal(game.mastered.filter(s=>s.skillId===id).length,1);
  const first=structuredClone(p.learner.firstMastery[id]);
  for(let i=0;i<3;i++)round(false);
  assert.equal(p.learner.skills[id].mastered,false);
  for(let i=0;i<20;i++)round();
  assert.equal(p.learner.skills[id].mastered,true);assert.equal(masteryPaid,20);
  assert.deepEqual(p.learner.firstMastery[id],first);assert.equal(game.mastered.filter(s=>s.skillId===id).length,1);
 }
});
