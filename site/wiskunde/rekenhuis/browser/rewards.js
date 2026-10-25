// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {bonusSnapshot} from './permanent-bonus.js';
import {recordProgression} from './progression.js';
import {rules} from './config.js';
import {validateResult} from './results.js';
import {boosterFor} from './boosters.js';
export function reward(state,input) {
 const result=validateResult(input);
 if(!result.completedTen)throw Error('Alleen een afgeronde reeks van tien opgaven levert munten op.');
 // Een sessie-ID is leidend, ook als de afzender eventId of status wijzigt.
 if(state.receipts.some(r=>r.sessionId===result.sessionId)) throw Error('Deze sessie is al beloond.');
 const answerEventIds=result.results.map(r=>r.eventId);
 if(state.receipts.some(r=>r.eventId===result.eventId || r.answerEventIds?.some(id=>answerEventIds.includes(id))))throw Error('Deze gebeurtenis is al verwerkt.');
 const boost=boosterFor(state,result);
 let answers=0,extra=0,eligible=0;
 for(const r of result.results) if(r.correct){const base=rules.answers[r.difficultyRelation];answers+=base;if(rules.boostedRelations.includes(r.difficultyRelation)){eligible+=base;extra+=base*(boost.multiplier-1);}}
 const completion=result.completedTen?rules.completed:0,perfect=result.allTenCorrect?rules.perfect:0;
 const newSkills=[];
 for(const e of result.firstMasteredSkills) if(!state.mastered.some(x=>x.skillId===e.skillId || x.eventId===e.eventId) && !newSkills.some(x=>x.skillId===e.skillId || x.eventId===e.eventId)) newSkills.push({skillId:e.skillId,eventId:e.eventId});
 const mastery=newSkills.length*rules.mastery;
 const bonus=bonusSnapshot(state,eligible,boost.multiplier),permanentExtra=bonus.permanentExtra;
 const total=answers+extra+permanentExtra+completion+perfect+mastery;
 if(!Number.isSafeInteger(state.earnedCoins+total)||!Number.isSafeInteger(state.coins+total))throw Error('Muntlimiet bereikt.');
 const receipt={sessionId:result.sessionId,eventId:result.eventId,answerEventIds,answers,extra,permanentExtra,bonus,completion,perfect,mastery,total};
 state.permanentBonus.remainder=bonus.remainderAfter;state.permanentBonus.sessions.push(result.sessionId);
 state.coins+=total;state.earnedCoins+=total;state.mastered.push(...newSkills);state.receipts.push(receipt);
 if(boost.consume && --state.boosters.active.remaining===0)state.boosters.active=null;
 recordProgression(state,result);
 return receipt;
}
