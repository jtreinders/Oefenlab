// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {signalEvidence,rememberSignals} from './evidence.js';
import {calibratedVersion,generatorVersion} from './versions.js';
import {skills,defaults,legacyVariants,v219Variants,v220Variants,v221Variants,v222Variants,v223Variants,v224Variants,v225Variants,v226Variants} from './skills.js';
import {reviewDefaults,reviewDue,beginReview,recordReview} from './review.js';
export {beginReview};
export function newLearner(){return {schema:1,skills:{},firstMastery:{}};}
export function skillState(learner,id){if(!Object.hasOwn(skills,id))throw Error('Onbekende vaardigheid');return learner.skills[id]??=( {tier:1,streak:0,errors:0,history:[],skillId:id,mastered:false,lastPractice:null,reviewPassedAt:null} );}
export function due(state,now,config=defaults){return reviewDue(state,now,{...reviewDefaults,...config});}
export function mastery(state,config=defaults,now=state.lastPractice){
 const recent=state.history.filter(h=>h.tier>=state.tier).slice(-config.window),n=recent.length;
 const numeric=state.tier>=3&&n>=config.minAnswers&&recent.filter(h=>h.correct).length*100>=config.correctPercent*n&&recent.filter(h=>h.correct&&!h.helped).length*100>=config.independentPercent*n&&new Set(recent.filter(h=>h.correct&&!h.helped).map(h=>h.variant)).size>=config.minVariants;
 const cumulative=(config.coveragePolicies?.[state.skillId]??defaults.coveragePolicies[state.skillId])?.signalPolicy;
 if(!numeric||state.evidenceVersion!==2)return numeric&&!cumulative;
 if(Object.values(state.tableEvidence||{}).some(e=>e.suspected))return false;
 if(!cumulative&&state.legacyBridge&&recent.filter(h=>calibratedVersion(h.generatorVersion)).length<config.minAnswers)return true;
 return coverageSatisfied(state,config,now);
}
export function coverageSatisfied(state,config=defaults,now=state.lastPractice){
 const policy=(config.coveragePolicies||defaults.coveragePolicies)[state.skillId]||defaults.coveragePolicies[state.skillId];
 const recent=state.history.filter(h=>h.tier>=state.tier).slice(-config.window).filter(h=>h.correct&&!h.helped&&h.contentKey&&h.coverageKey&&(!policy?.allowedStructures||policy.allowedStructures.includes(h.coverageKey)));
 const signals=new Set(recent.flatMap(h=>Array.isArray(h.coverageSignals)?h.coverageSignals:[]));
 return !!policy&&(!policy.signalPolicy||signalEvidence(state,config,now)?.complete)&&new Set(recent.map(h=>h.contentKey)).size>=policy.minContents&&new Set(recent.map(h=>h.coverageKey)).size>=policy.minStructures&&(!policy.requiredSignals||policy.requiredSignals.every(key=>signals.has(key)))&&!Object.values(state.tableEvidence||{}).some(e=>e.suspected);
}
export function focusedTable(state){
 if((state.tableTurn||0)%2!==0)return null;
 const pending=Object.entries(state.tableEvidence||{}).filter(([,e])=>e.suspected&&e.tier<=state.tier).sort((a,b)=>a[1].lastReviewed-b[1].lastReviewed||Number(a[0])-Number(b[0]));
 return pending.length?{table:Number(pending[0][0]),tier:pending[0][1].tier}:null;
}
function tableRecord(s,q,result,helped,config){
 const table=q.features.table;if(!Number.isInteger(table))return;
 s.tableTurn=(s.tableTurn||0)+1;s.tableEvidence??={};
 const e=s.tableEvidence[table]??={recent:[],suspected:false,successes:0,facts:[],tier:table<=2||table===5||table===10?1:table<=4?2:table===6||table===8?3:table<=10?4:5,lastReviewed:0};
 e.recent.push({correct:result.correct,helped});e.recent=e.recent.slice(-8);e.lastReviewed=s.tableTurn;
 if(!result.correct){e.successes=0;e.facts=[];if(e.recent.filter(x=>!x.correct).length>=config.tableErrorEvidence)e.suspected=true;}
 else if(!helped){e.successes++;if(!e.facts.includes(q.features.partner))e.facts.push(q.features.partner);if(e.successes>=config.tableReviewSuccesses&&e.facts.length>=config.tableReviewFacts)e.suspected=false;}
 else{e.successes=0;e.facts=[];}
 e.facts=e.facts.slice(-config.tableReviewFacts);
}
export function record(learner,q,result,helped,now,config=defaults,issued=null){
 config={...reviewDefaults,...config};
 const s=skillState(learner,q.skillId);s.skillId=q.skillId;
 const review=beginReview(s,now,config);
 issued??={issuedAt:now,reviewId:review?.id};
 const calibrated=calibratedVersion(q.generatorVersion);
 // Ook een nieuw verwerkt oud antwoord mag geen nieuwe claim zonder dekking
 // opleveren. Alleen een reeds bestaand historisch feit krijgt de overgang.
 if(s.evidenceVersion!==2){s.legacyBridge=!!(s.mastered&&learner.firstMastery[q.skillId]);s.evidenceVersion=2;}
 s.skillId=q.skillId;
 if(config.coveragePolicies[q.skillId]?.signalPolicy)s.signalTurn=(s.signalTurn??s.history.length)+1;
 s.history.push({questionId:q.questionId,tier:q.tier,variant:q.variant,correct:result.correct,helped,candidate:result.candidate,at:now,...(config.coveragePolicies[q.skillId]?.signalPolicy?{first:true,primaryEvidenceEligible:q.features.primaryEvidenceEligible===true,representations:issued.representations||[],...(config.coveragePolicies[q.skillId].signalPolicy.requireFreshIssue?{issuedAt:issued.issuedAt,reviewId:issued.reviewId??null}:{})}:{}),...(calibrated?{generatorVersion:q.generatorVersion,contentKey:q.features.contentKey,coverageKey:q.features.coverageKey,...(Array.isArray(q.features.coverageSignals)?{coverageSignals:[...q.features.coverageSignals]}:{})}:{})});rememberSignals(s,s.history.at(-1),config);s.history=s.history.slice(-100);
 const variants=calibrated?(q.generatorVersion===generatorVersion?skills[q.skillId].variants:q.generatorVersion==='2.20.0'?v220Variants[q.skillId]:q.generatorVersion==='2.21.0'?v221Variants[q.skillId]:q.generatorVersion==='2.22.0'?v222Variants[q.skillId]:q.generatorVersion==='2.23.0'?v223Variants[q.skillId]:q.generatorVersion==='2.24.0'?v224Variants[q.skillId]:q.generatorVersion==='2.25.0'?v225Variants[q.skillId]:q.generatorVersion==='2.26.0'?v226Variants[q.skillId]:v219Variants[q.skillId]):legacyVariants[q.skillId];s.nextVariant=(variants.indexOf(q.variant)+1)%variants.length;
 if(calibrated&&q.skillId==='a.mul')tableRecord(s,q,result,helped,config);
 s.lastPractice=now;s.streak=result.correct&&!helped&&q.tier>=s.tier?s.streak+1:0;s.errors=!result.correct?s.errors+1:0;
 const recent=s.history.slice(-4),repeats=result.candidate?recent.filter(h=>h.candidate===result.candidate).length:0;
 let decision='continue';
 if(s.streak>=config.promoteStreak){decision=s.tier<5?'promote':'consolidate';s.tier=Math.min(5,s.tier+1);s.streak=0;}
 if(s.errors>=config.errorStreak){s.tier=Math.max(1,s.tier-1);s.errors=0;decision='support';}
 let firstMastery=null;
 if(s.history.filter(h=>h.tier>=s.tier&&calibratedVersion(h.generatorVersion)).length>=config.minAnswers)s.legacyBridge=false;
 const qualifies=mastery(s,config,now);if(s.mastered&&!qualifies)s.mastered=false;
 if(qualifies){
  if(!s.mastered)s.masteredAt=now;s.mastered=true;
  if(!learner.firstMastery[q.skillId]&&!s.firstMasteryUnknown){firstMastery={eventId:`mastery:${q.skillId}:${q.questionId}`,skillId:q.skillId,at:now};learner.firstMastery[q.skillId]=firstMastery;}
 }
 const reviewResult=recordReview(s,q,result,helped,now,config,issued);
 return {decision,diagnostic:repeats>=2?result.candidate:null,firstMastery,...(reviewResult?{review:reviewResult}:{})};
}
export function relation(tier,current){return tier<current?'below':tier>current?'above':'appropriate';}
