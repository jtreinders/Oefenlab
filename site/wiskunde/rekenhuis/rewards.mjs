import {rules} from './config.mjs';
import {validateResult} from './results.mjs';
import {boosterFor} from './boosters.mjs';
export function reward(state,input) {
 const result=validateResult(input);
 // Een sessie-ID is leidend, ook als de afzender eventId of status wijzigt.
 if(state.receipts.some(r=>r.sessionId===result.sessionId)) throw Error('Deze sessie is al beloond.');
 const boost=boosterFor(state,result);
 let answers=0,extra=0;
 for(const r of result.results) if(r.correct){const base=rules.answers[r.difficultyRelation];answers+=base;if(rules.boostedRelations.includes(r.difficultyRelation))extra+=base*(boost.multiplier-1);}
 const completion=result.completedTen?rules.completed:0,perfect=result.allTenCorrect?rules.perfect:0;
 const newSkills=[];
 for(const e of result.firstMasteredSkills) if(!state.mastered.some(x=>x.skillId===e.skillId || x.eventId===e.eventId) && !newSkills.some(x=>x.skillId===e.skillId || x.eventId===e.eventId)) newSkills.push({skillId:e.skillId,eventId:e.eventId});
 const mastery=newSkills.length*rules.mastery;
 const total=answers+extra+completion+perfect+mastery;
 if(!Number.isSafeInteger(state.earnedCoins+total)||!Number.isSafeInteger(state.coins+total))throw Error('Muntlimiet bereikt.');
 const receipt={sessionId:result.sessionId,eventId:result.eventId,answers,extra,completion,perfect,mastery,total};
 state.coins+=total;state.earnedCoins+=total;state.mastered.push(...newSkills);state.receipts.push(receipt);
 if(boost.consume && --state.boosters.active.remaining===0)state.boosters.active=null;
 return receipt;
}
