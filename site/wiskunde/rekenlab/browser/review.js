// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {signalEvidence} from './evidence.js';
// Herhaling is een eigen controle; een oude promotiereeks is geen nieuw bewijs.
export const reviewDefaults={reviewSuccesses:3,reviewMinContents:3,reviewMinStructures:2,reviewIntervals:{}};
export function reviewInterval(state,config){return (config.reviewIntervals?.[state.skillId]??config.reviewAfterDays)*86400000;}
export function reviewDue(state,now,config){
 if(state.review?.status==='pending')return true;
 const anchor=state.reviewPassedAt??state.masteredAt??state.lastPractice;
 return state.mastered&&Number.isFinite(anchor)&&now-anchor>=reviewInterval(state,config);
}
export function beginReview(state,now,config){
 if(!reviewDue(state,now,config))return null;
 if(state.review?.status!=='pending'){
  const dueAt=(state.reviewPassedAt??state.masteredAt??state.lastPractice)+reviewInterval(state,config);
  state.review={id:`${state.skillId}:review:${now}`,status:'pending',dueAt,startedAt:now,referenceTier:state.tier,attempts:0,failures:0,consecutive:0,contents:[],structures:[],evidence:[]};
 }
 return state.review;
}
export function recordReview(state,q,result,helped,now,config,issued){
 const review=beginReview(state,now,config);if(!review)return null;
 if(issued.reviewId!==review.id||!Number.isFinite(issued.issuedAt)||issued.issuedAt<review.startedAt||now<issued.issuedAt)return null;
 // Een promotie vereist nieuw bewijs op die hogere tier; een verlaging maakt
 // oud hoger-tier-bewijs niet tot een geslaagde controle op een lager niveau.
 if(state.tier>review.referenceTier){review.referenceTier=state.tier;review.consecutive=0;review.contents=[];review.structures=[];}
 const eligible=q.tier>=review.referenceTier,independent=eligible&&result.correct&&!helped;
 review.attempts++;review.lastAttemptAt=now;
 if(eligible){
  if(independent){
   review.consecutive++;
   if(review.contents.length<config.reviewMinContents&&q.features.contentKey&&!review.contents.includes(q.features.contentKey))review.contents.push(q.features.contentKey);
   if(review.structures.length<config.reviewMinStructures&&q.features.coverageKey&&!review.structures.includes(q.features.coverageKey))review.structures.push(q.features.coverageKey);
  }else{review.failures++;review.consecutive=0;review.contents=[];review.structures=[];}
 }
 review.lastOutcome=!eligible?'below-reference':helped?'helped':result.correct?'correct':'incorrect';
 review.evidence.push({questionId:q.questionId,at:now,tier:q.tier,eligible,correct:result.correct,helped});review.evidence=review.evidence.slice(-20);
 if(review.consecutive>=config.reviewSuccesses&&review.contents.length>=config.reviewMinContents&&review.structures.length>=config.reviewMinStructures&&state.mastered&&(!config.coveragePolicies?.[state.skillId]?.signalPolicy||signalEvidence(state,config,now,review.startedAt)?.complete)){
  review.status='passed';review.passedAt=now;state.reviewPassedAt=now;
  state.reviewHistory??=[];state.reviewHistory.push(structuredClone(review));state.reviewHistory=state.reviewHistory.slice(-10);
 }
 return {id:review.id,status:review.status,referenceTier:review.referenceTier,attempts:review.attempts,failures:review.failures,consecutive:review.consecutive,lastOutcome:review.lastOutcome};
}
