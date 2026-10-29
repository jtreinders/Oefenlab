import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {measureIds} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {importGame,exportGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {answerFromPublic} from '../bouwronde4e/tests/orakel.mjs';
for(const id of measureIds)test(`${id}: contract 1.0, eenmalige eigen beheersingsbonus, permanente en tijdelijke bonus, herstel`,()=>{
 let p=new Practice(),game=importGame(readFileSync(new URL('../../rekenhuis/tests/fixtures/phase5.json',import.meta.url),'utf8')),serial=0,masteryPaid=0;
 game.boosters.active={type:'double',remaining:1};
 function round(correct=true){
  p.start({skillIds:[id],sessionId:`measure-reward-${id}-${++serial}`,seed:Math.imul(serial,2654435761)>>>0,now:1000});
  for(let i=0;i<10;i++){const q=p.next(1000);p.submit(q.questionId,correct?answerFromPublic(q):'onjuist',1000);}
  const summary=p.summary(),valid=validateResult(summary);assert.equal(valid.contractVersion,'1.0');assert.ok(valid.results.every(r=>r.skillId===id));
  const before=game.permanentBonus.remainder,r=reward(game,summary);assert.equal(r.bonus.bps,11500);assert.equal(r.permanentExtra,Math.floor((r.bonus.eligible*1500+before)/10000));
  assert.equal(r.extra,serial===1?r.bonus.eligible:0);masteryPaid+=r.mastery;
  assert.ok(game.mastered.every(s=>s.skillId===id));
  const saved=exportGame(game);assert.throws(()=>reward(game,summary),/al beloond/);assert.equal(exportGame(game),saved);
  game=importGame(saved);const restored=recover(p.snapshot());assert.equal(restored.warning,null);p=restored.practice;
 }
 for(let i=0;i<6;i++)round();assert.equal(p.learner.skills[id].mastered,true);assert.equal(masteryPaid,20);assert.equal(game.mastered.length,1);assert.equal(game.boosters.active,null);
 const first=structuredClone(p.learner.firstMastery[id]);
 for(let i=0;i<3;i++)round(false);assert.equal(p.learner.skills[id].mastered,false);
 for(let i=0;i<8;i++)round();assert.equal(p.learner.skills[id].mastered,true);assert.equal(masteryPaid,20);assert.equal(game.mastered.length,1);assert.deepEqual(p.learner.firstMastery[id],first);
});
