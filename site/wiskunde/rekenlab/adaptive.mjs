import {skills,defaults} from './skills.mjs';
export function newLearner(){return {schema:1,skills:{},firstMastery:{}};}
export function skillState(learner,id){if(!skills[id])throw Error('Onbekende vaardigheid');return learner.skills[id]??=( {tier:1,streak:0,errors:0,history:[],mastered:false,lastPractice:null,reviewPassedAt:null} );}
export function due(state,now,config=defaults){return state.mastered&&now-(state.reviewPassedAt??state.masteredAt??state.lastPractice)>=config.reviewAfterDays*86400000;}
export function mastery(state,config=defaults){
 const recent=state.history.filter(h=>h.tier>=state.tier).slice(-config.window),n=recent.length;
 return state.tier>=3&&n>=config.minAnswers&&recent.filter(h=>h.correct).length*100>=config.correctPercent*n&&recent.filter(h=>h.correct&&!h.helped).length*100>=config.independentPercent*n&&new Set(recent.filter(h=>h.correct&&!h.helped).map(h=>h.variant)).size>=config.minVariants;
}
export function record(learner,q,result,helped,now,config=defaults){
 const s=skillState(learner,q.skillId),reviewDue=due(s,now,config);
 s.history.push({questionId:q.questionId,tier:q.tier,variant:q.variant,correct:result.correct,helped,candidate:result.candidate,at:now});s.history=s.history.slice(-100);
 s.nextVariant=(skills[q.skillId].variants.indexOf(q.variant)+1)%skills[q.skillId].variants.length;
 s.lastPractice=now;s.streak=result.correct&&!helped&&q.tier>=s.tier?s.streak+1:0;s.errors=!result.correct?s.errors+1:0;
 const recent=s.history.slice(-4),repeats=result.candidate?recent.filter(h=>h.candidate===result.candidate).length:0;
 let decision='continue';
 if(s.streak>=config.promoteStreak){decision=s.tier<5?'promote':'consolidate';s.tier=Math.min(5,s.tier+1);s.streak=0;if(reviewDue)s.reviewPassedAt=now;}
 if(s.errors>=config.errorStreak){s.tier=Math.max(1,s.tier-1);s.errors=0;decision='support';}
 let firstMastery=null;
 const qualifies=mastery(s,config);if(s.mastered&&!qualifies)s.mastered=false;
 if(qualifies){
  if(!s.mastered)s.masteredAt=now;s.mastered=true;
  if(!learner.firstMastery[q.skillId]){firstMastery={eventId:`mastery:${q.skillId}:${q.questionId}`,skillId:q.skillId,at:now};learner.firstMastery[q.skillId]=firstMastery;}
 }
 return {decision,diagnostic:repeats>=2?result.candidate:null,firstMastery};
}
export function relation(tier,current){return tier<current?'below':tier>current?'above':'appropriate';}
