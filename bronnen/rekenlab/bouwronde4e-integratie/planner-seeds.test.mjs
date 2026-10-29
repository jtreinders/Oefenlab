import test from 'node:test';
import assert from 'node:assert/strict';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {measureIds} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {coverageSatisfied} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {answerFromPublic} from '../bouwronde4e/tests/orakel.mjs';
for(const id of measureIds)test(`${id}: primaire dekking bereikbaar bij twintig onafhankelijke sessieseeds`,()=>{
 let worst=0;
 for(let seed=1;seed<=20;seed++){
  const p=new Practice();let turns=0;
  for(let round=0;round<8&&!p.learner.firstMastery[id];round++){
   p.start({skillIds:[id],sessionId:`seed-proof-${id}-${seed}-${round}`,seed:Math.imul(seed+round*20,2654435761)>>>0,now:1000});
   for(let i=0;i<10;i++){const q=p.next(1000);assert.equal(p.submit(q.questionId,answerFromPublic(q),1000).correct,true);turns++;}
  }
  assert.ok(p.learner.firstMastery[id],`${id} seed ${seed}`);assert.equal(coverageSatisfied(p.learner.skills[id]),true);worst=Math.max(worst,turns);
 }
 console.log(JSON.stringify({id,independentSeeds:20,maxAnswers:worst,allReached:true}));
});
