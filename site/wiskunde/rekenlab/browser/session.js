// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {skills,defaults,legacyVariants,v2Variants,v21Variants,v22Variants,v23Variants,v24Variants,v25Variants,v26Variants,v27Variants,v28Variants,v29Variants,v210Variants,v211Variants,v212Variants,v213Variants,v214Variants,v215Variants,v216Variants,v217Variants,v218Variants,v219Variants,v219CoveragePolicies,v220Variants,v220CoveragePolicies,v221Variants,v221CoveragePolicies,v222Variants,v222CoveragePolicies,v223Variants,v223CoveragePolicies,v224Variants,v224CoveragePolicies,v225CoveragePolicies,v225Variants,v228CoveragePolicies,measureIds,percentChangeIds,prerequisiteFor} from './skills.js';
import {generate,publicQuestion,generatorVersion} from './generators.js';
import {check,patterns} from './check.js';
import {newLearner,skillState,record,relation,due,focusedTable,beginReview} from './adaptive.js';
import {calibratedVersion,meetVersions} from './versions.js';
import {signalEvidence} from './evidence.js';
import {questionHint} from './language.js';
import {externOpgave} from './extern.js';
import {reviewDefaults} from './review.js';
const validId=id=>typeof id==='string'&&id.length>0&&id.length<=80;
export function validScope(scope, skillIds){
 return Array.isArray(scope) && scope.length > 0 &&
  scope.every(id => Object.hasOwn(skills, id)) && skillIds.every(id => scope.includes(id));
}
function practiceRoute(session, route){
 return route?.phase === 'practice' && session.scope && !session.scope.includes(route.prerequisite)
  ? undefined
  : route;
}

export class Practice {
 constructor(learner=newLearner(),session=null,config={}){
  this.learner=learner;this.session=session;this.config={...defaults,...reviewDefaults,...config};
  for(const key of ['reviewSuccesses','reviewMinContents','reviewMinStructures'])if(!Number.isInteger(this.config[key])||this.config[key]<1)throw Error('Ongeldige herhalingsconfiguratie');
  if(!Number.isFinite(this.config.reviewAfterDays)||this.config.reviewAfterDays<=0||!this.config.reviewIntervals||Object.entries(this.config.reviewIntervals).some(([id,days])=>!Object.hasOwn(skills,id)||!Number.isFinite(days)||days<=0))throw Error('Ongeldig herhalingsinterval');this.internal=null;
  learner.sessionIds??=[];
  for(const state of Object.values(learner.skills))for(const h of state.history||[]){const old=/^(.*):q\d+$/.exec(h.questionId||'')?.[1];if(old&&!learner.sessionIds.includes(old))learner.sessionIds.push(old);}
  if(session&&!learner.sessionIds.includes(session.sessionId))learner.sessionIds.push(session.sessionId);
  for(const [id,state] of Object.entries(learner.skills))state.skillId=id;
  if(session){session.generatorVersion??=session.pending?.generatorVersion||session.results?.at(-1)?.generatorVersion||'1.0.0';if(session.pending)session.pending.generatorVersion??=session.generatorVersion;}
  this.versionedCoverage=!Object.hasOwn(config??{},'coveragePolicies');
  if(this.versionedCoverage&&session&&session.generatorVersion!==generatorVersion&&!['2.29.0','2.30.0'].includes(session.generatorVersion))this.config.coveragePolicies=['2.26.0','2.27.0','2.28.0'].includes(session.generatorVersion)?v228CoveragePolicies:session.generatorVersion==='2.20.0'?v220CoveragePolicies:session.generatorVersion==='2.21.0'?v221CoveragePolicies:session.generatorVersion==='2.22.0'?v222CoveragePolicies:session.generatorVersion==='2.23.0'?v223CoveragePolicies:session.generatorVersion==='2.24.0'?v224CoveragePolicies:session.generatorVersion==='2.25.0'?v225CoveragePolicies:v219CoveragePolicies;
  // Alleen planningsgegevens; nooit bewijs van een andere vaardigheid overnemen.
  const planner=learner.planner??={turn:0,last:{},routes:{},scaffolds:{},cooldowns:{}};
  const legacy=learner.supportRoute||session?.support,returnTo=learner.returnTo||session?.returnTo;
  if(legacy&&!planner.routes[legacy.original])planner.routes[legacy.original]={...legacy,attempts:0,phase:'practice'};
  if(returnTo)planner.routes[returnTo]={original:returnTo,phase:'recheck'};
  delete learner.supportRoute;delete learner.returnTo;
  if(session)delete session.returnTo;
 }
 start({skillIds,scope,mode='adaptive',seed=1,sessionId=crypto.randomUUID(),now=Date.now()}){
  if(!Number.isFinite(now)||!Number.isInteger(seed))throw Error('Ongeldige sessieparameters');
  if(!Array.isArray(skillIds)||!skillIds.length||skillIds.some(id=>!Object.hasOwn(skills,id))||!['lesson','support','adaptive'].includes(mode))throw Error('Ongeldige sessiekeuze');
  if(scope!==undefined&&!validScope(scope,skillIds))throw Error('Ongeldige selectie voor dit onderdeel');
  if(!validId(sessionId)||this.learner.sessionIds.includes(sessionId))throw Error('Ongeldig of al gebruikt sessie-ID');
  if(this.session?.status==='active')this.abort();
  this.learner.sessionIds.push(sessionId);
  if(this.versionedCoverage)this.config.coveragePolicies=defaults.coveragePolicies;
  this.session={schema:1,sessionId,identityVersion:2,improvements:[],generatorVersion,skillIds:[...new Set(skillIds)],mode,seed:seed>>>0,status:'active',results:[],events:[],pending:null,support:null,...(scope?{scope:[...scope]}:{})};this.internal=null;return this.next(now);
 }
 question(){const p=this.session?.pending;if(!p)return null;this.internal??=generate(p);return publicQuestion(this.internal);}
 next(now=Date.now()){
  if(!Number.isFinite(now))throw Error('Ongeldig tijdstip');
  const s=this.session;if(!s||s.status!=='active')return null;if(s.pending)return this.question();
  if(s.results.length>=10)throw Error('Tien antwoorden bereikt');
  const planner=this.learner.planner;
  // Wachttijd groeit bij ieder antwoord, ook over sessiegrenzen. Herhaling en
  // terugkeer krijgen een begrensde voorsprong, geen onbeperkt voorrangsrecht.
  const chosen=s.skillIds.map((id,index)=>{
   planner.last[id]??=planner.turn;
   const priority=due(skillState(this.learner,id),now,this.config)?s.skillIds.length:0;
   return {id,index,score:planner.turn-planner.last[id]+priority+(planner.routes[id]?.phase==='recheck'?1:0)};
  });
  chosen.sort((a,b)=>b.score-a.score||a.index-b.index);
  const ownerSkillId=chosen[0].id,route=practiceRoute(s,planner.routes[ownerSkillId]);
  const diagnostic=route?.phase==='practice',id=diagnostic?route.prerequisite:ownerSkillId;
  s.support=route||null;
  const state=skillState(this.learner,id);state.skillId=id;const review=beginReview(state,now,this.config);let tier=state.tier;
  if(s.mode==='support'&&!route){
   let scaffold=planner.scaffolds[id];
   if(!scaffold||scaffold.tier!==state.tier)scaffold=planner.scaffolds[id]={tier:state.tier,correct:0,attempts:0,check:false};
   if(!scaffold.check)tier=Math.max(1,state.tier-1);
  }
  const candidateFocus=calibratedVersion(s.generatorVersion)&&id==='a.mul'&&!route?focusedTable(state):null;
  const focus=candidateFocus&&candidateFocus.tier<=tier?candidateFocus:null;
  if(focus)tier=Math.min(tier,focus.tier);
  const variants=s.generatorVersion==='1.0.0'?legacyVariants[id]:s.generatorVersion==='2.0.0'?v2Variants[id]:s.generatorVersion==='2.1.0'?v21Variants[id]:s.generatorVersion==='2.2.0'?v22Variants[id]:s.generatorVersion==='2.3.0'?v23Variants[id]:s.generatorVersion==='2.4.0'?v24Variants[id]:s.generatorVersion==='2.5.0'?v25Variants[id]:s.generatorVersion==='2.6.0'?v26Variants[id]:s.generatorVersion==='2.7.0'?v27Variants[id]:s.generatorVersion==='2.8.0'?v28Variants[id]:s.generatorVersion==='2.9.0'?v29Variants[id]:s.generatorVersion==='2.10.0'?v210Variants[id]:s.generatorVersion==='2.11.0'?v211Variants[id]:s.generatorVersion==='2.12.0'?v212Variants[id]:s.generatorVersion==='2.13.0'?v213Variants[id]:s.generatorVersion==='2.14.0'?v214Variants[id]:s.generatorVersion==='2.15.0'?v215Variants[id]:s.generatorVersion==='2.16.0'?v216Variants[id]:s.generatorVersion==='2.17.0'?v217Variants[id]:s.generatorVersion==='2.18.0'?v218Variants[id]:s.generatorVersion==='2.19.0'?v219Variants[id]:s.generatorVersion==='2.20.0'?v220Variants[id]:s.generatorVersion==='2.21.0'?v221Variants[id]:s.generatorVersion==='2.22.0'?v222Variants[id]:s.generatorVersion==='2.23.0'?v223Variants[id]:s.generatorVersion==='2.24.0'?v224Variants[id]:s.generatorVersion==='2.25.0'?v225Variants[id]:skills[id].variants,last=state.history.at(-1);
  let variant=variants[(state.nextVariant??(last?(variants.indexOf(last.variant)+1)%variants.length:0))%variants.length];
  let seed=(s.seed+Math.imul(s.results.length+1,2654435761))>>>0;
  // Bied echte afrondstructuren op de actuele tier aan, oudste eerst.
  // Geen lager niveau, soepeler beheersingsdrempel of cosmetische nieuwe variant.
  if(['2.3.0','2.4.0','2.5.0','2.6.0','2.7.0','2.8.0','2.9.0','2.10.0','2.11.0','2.12.0','2.13.0','2.14.0','2.15.0','2.16.0','2.17.0','2.18.0','2.19.0','2.20.0','2.21.0','2.22.0','2.23.0','2.24.0','2.25.0',...meetVersions].includes(s.generatorVersion)&&id==='rk.g.038'&&tier>=3){
   const structures=['direction','half','carry','chain-trap','judge','boundary'];
   const recent=state.history.filter(h=>h.tier>=tier).slice(-this.config.window);
   const wanted=[...structures].sort((a,b)=>recent.findLastIndex(h=>h.coverageKey===a)-recent.findLastIndex(h=>h.coverageKey===b))[0];
   variant=wanted==='judge'?'beoordelen':wanted==='boundary'?'grens':wanted==='direction'?'afronden':'grensgeval';
   let found=false;
   for(let i=0;i<512;i++){
    const candidate=(seed+Math.imul(i,2654435761))>>>0;
    if(generate({skillId:id,tier,variant,seed:candidate,generatorVersion:s.generatorVersion}).features.coverageKey===wanted){seed=candidate;found=true;break;}
   }
   if(!found)throw Error('Afrondstructuur niet bereikbaar op dit niveau');
  }
  // Alle zes conceptuele structuren aanbieden; contextwissels tellen niet als bewijs.
  if(['rk.v.005','rk.v.009','rk.v.010',...percentChangeIds].includes(id)){
   const structures=this.config.coveragePolicies[id].allowedStructures.filter(key=>key.startsWith(variant+':'));
   const recent=state.history.filter(h=>h.tier>=tier).slice(-this.config.window);
   const wanted=[...structures].sort((a,b)=>recent.findLastIndex(h=>h.coverageKey===a)-recent.findLastIndex(h=>h.coverageKey===b))[0];
   let found=false;
   for(let i=0;i<512;i++){
    const candidate=(seed+Math.imul(i,2654435761))>>>0;
    if(generate({skillId:id,tier,variant,seed:candidate,generatorVersion:s.generatorVersion}).features.coverageKey===wanted){seed=candidate;found=true;break;}
   }
   if(!found)throw Error('Verhoudingsstructuur niet bereikbaar op dit niveau');
  }
  // Nieuwe meettaken gebruiken dezelfde planner en drempels. Zoek binnen de
  // werkelijke tier zowel ontbrekende handelingen als concrete eenheidsrelaties.
  if(measureIds.includes(id)&&['2.8.0','2.9.0','2.10.0','2.11.0','2.12.0','2.13.0','2.14.0','2.15.0','2.16.0','2.17.0','2.18.0','2.19.0','2.20.0','2.21.0','2.22.0','2.23.0','2.24.0','2.25.0',...meetVersions].includes(s.generatorVersion)&&tier>=3){
   const policy=this.config.coveragePolicies[id],recent=state.history.filter(h=>h.tier>=tier).slice(-this.config.window).filter(h=>h.correct&&!h.helped);
   const structures=policy.allowedStructures.filter(key=>key.startsWith(variant+':'));
   const wanted=[...structures].sort((a,b)=>recent.findLastIndex(h=>h.coverageKey===a)-recent.findLastIndex(h=>h.coverageKey===b))[0];
   const covered=new Set(recent.flatMap(h=>h.coverageSignals||[])),missing=policy.requiredSignals.filter(key=>!covered.has(key)),contents=new Set(recent.map(h=>h.contentKey));
   let best=null,bestScore=-1;
   for(let i=0;i<512;i++){
    const candidate=(seed+Math.imul(i,2654435761))>>>0,features=generate({skillId:id,tier,variant,seed:candidate,generatorVersion:s.generatorVersion}).features;
    if(features.coverageKey!==wanted)continue;
    const score=missing.filter(key=>features.coverageSignals.includes(key)).length*10+(contents.has(features.contentKey)?0:1);
    if(score>bestScore){best=candidate;bestScore=score;}
    if(score===missing.length*10+1)break;
   }
   if(best===null)throw Error('Meetstructuur niet bereikbaar op dit niveau');seed=best;
  }
  // Cumulatieve signalen: één gerichte consolidatiebeurt per vier eigen
  // antwoorden; drie gewone doelvragen blijven bereikbaar voor G1/G3.
  // Geen voorvaardigheidshercheck vervangen, ook niet in een gemengde selectie.
  const signalPolicy=this.config.coveragePolicies[id]?.signalPolicy;
  const signalStatus=signalEvidence(state,this.config,now,review?.status==='pending'?review.startedAt:null);
  let desiredSignal=null;
  if(signalPolicy&&!route&&(state.signalTurn??state.history.length)%4===3){
   const key=signalStatus.missing.find(key=>signalPolicy.signals[key].tier<=state.tier);
   const wanted=key&&signalPolicy.signals[key];
   if(wanted){tier=wanted.tier;variant=wanted.variant;desiredSignal=key;}
  }
  if(signalPolicy){
   const used=new Set(state.history.map(h=>h.contentKey));
   for(let i=0;i<128;i++){
    const candidate=(seed+Math.imul(i,2654435761))>>>0;
    const features=generate({skillId:id,tier,variant,seed:candidate,generatorVersion:s.generatorVersion}).features;
    if((!desiredSignal||features.coverageSignals?.includes(desiredSignal))&&!used.has(features.contentKey)){seed=candidate;break;}
   }
  }
  s.pending={questionId:`${s.sessionId}:q${s.results.length+1}`,generatorVersion:s.generatorVersion,skillId:id,tier,seed,variant,difficultyRelation:relation(tier,state.tier),helped:false,diagnostic,ownerSkillId,routePhase:route?.phase||null,issuedAt:now,reviewId:review?.id??null,...(focus?{focusTable:focus.table}:{})};
  this.internal=null;return this.question();
 }
 representation(value){
  const p=this.session?.pending;
  if(!p||p.skillId!=='rk.m.010'||p.tier!==1||!['visual','sequential'].includes(value))throw Error('Ongeldige schaalrepresentatie');
  p.representations??=[];if(!p.representations.includes(value))p.representations.push(value);p.scaleRepresentation=value;return true;
 }
 help(){if(!this.session?.pending)throw Error('Geen opgave');this.session.pending.helped=true;return true;}
 hint(){if(!this.session?.pending)throw Error('Geen opgave');const p=this.session.pending;p.helped=true;const q=this.internal??generate(p);if(!q.answer.hints)return q.hint;const index=Number.isInteger(p.hintLevel)?Math.max(0,Math.min(2,p.hintLevel)):0;p.hintLevel=Math.min(2,index+1);return questionHint(q,index);}
 submit(questionId,answer,now=Date.now()){
  if(!Number.isFinite(now))throw Error('Ongeldig tijdstip');
  const s=this.session;if(!s)throw Error('Geen sessie');const previous=s.results.find(x=>x.questionId===questionId);if(previous)return structuredClone(previous);
  if(s.status!=='active'||s.pending?.questionId!==questionId)throw Error('Deze opgave is niet actief');
  const q=this.internal??generate(s.pending),p=s.pending,result=check(q,answer);
  if(q.data?.scale&&!p.representations?.length)throw Error('Kies eerst een schaalrepresentatie');
  if(q.skillId==='rk.m.010')q.features={...q.features,representations:[...(p.representations||[])],representation:q.data.scale?'scale-'+(p.representations.length===1?p.representations[0]:'mixed'):'text'};
  const adaptation=record(this.learner,q,result,p.helped,now,this.config,{issuedAt:p.issuedAt,reviewId:p.reviewId,representations:p.representations});
  const entry={eventId:`${s.sessionId}:answer:${questionId}`,questionId,skillId:q.skillId,generatorId:q.generatorId,generatorVersion:q.generatorVersion,seed:q.seed,tier:q.tier,variant:q.variant,features:q.features,difficultyRelation:p.difficultyRelation,helped:p.helped,...result,adaptation,at:now};
  if(q.presentation==='statistics-4q'&&typeof answer==='string'&&answer.length<=1024){
   s.firstAnswers??={};s.firstAnswers[questionId]=answer;
  }
  s.results.push(entry);
  if(adaptation.firstMastery)s.events.push(adaptation.firstMastery);
  const planner=this.learner.planner,owner=p.ownerSkillId||(p.diagnostic?s.support?.original:null)||q.skillId;
  const route=practiceRoute(s,planner.routes[owner]),independent=result.correct&&!p.helped;
  planner.last[owner]=++planner.turn;
  if(route&&(p.routePhase==='practice'||(!p.routePhase&&p.diagnostic))){
   route.correct=independent?(route.correct||0)+1:0;route.attempts=(route.attempts||0)+1;
   // Geen recursieve voorvaardigheidsketen. Ook bij blijvende fouten volgt
   // een hercheck van het oorspronkelijke doel, zonder beheersing te claimen.
   if(route.correct>=this.config.prerequisiteSuccesses||route.attempts>=Math.max(4,this.config.prerequisiteSuccesses))route.phase='recheck';
  }else if(route){
   delete planner.routes[owner];planner.cooldowns[owner]=2;
  }else{
   const scaffold=planner.scaffolds[q.skillId];
   if(s.mode==='support'&&scaffold){
    if(q.tier<scaffold.tier){
     scaffold.correct=independent?scaffold.correct+1:0;scaffold.attempts=(scaffold.attempts||0)+1;
     if(scaffold.correct>=this.config.prerequisiteSuccesses||scaffold.attempts>=Math.max(4,this.config.prerequisiteSuccesses))scaffold.check=true;
    }else if(!independent){scaffold.correct=0;scaffold.attempts=0;scaffold.check=false;}
   }
   if(planner.cooldowns[owner]>0)planner.cooldowns[owner]--;
   else if(adaptation.decision==='support'||adaptation.diagnostic){
    const prerequisite=q.generatorVersion==='1.0.0'?skills[q.skillId].prerequisites[0]:prerequisiteFor(q.skillId,adaptation.diagnostic);
    if(prerequisite&&(!s.scope||s.scope.includes(prerequisite)))planner.routes[owner]={original:owner,prerequisite,correct:0,attempts:0,phase:'practice'};
   }
  }
  s.support=practiceRoute(s,planner.routes[owner])||null;
  if(adaptation.diagnostic)entry.feedback+=' '+(q.feedbackPatterns?.[adaptation.diagnostic]??patterns[adaptation.diagnostic]??q.hint)+' Dit is een vermoeden. De vervolgvraag helpt het te controleren.';
  s.pending=null;this.internal=null;
  if(s.results.length===10){s.status='completed';s.events.push({eventId:`${s.sessionId}:completed`,type:'session.completed'});}
  return structuredClone(entry);
 }
 retry(question,answer,now=Date.now(),attemptId=crypto.randomUUID()){
  const s=this.session,row=s?.results.find(r=>r.questionId===question.questionId);
  if(!row||!validId(attemptId)||!Number.isFinite(now))throw Error('Ongeldige verbeterpoging');
  s.improvements??=[];const previous=s.improvements.find(r=>r.attemptId===attemptId);
  if(previous){if(previous.questionId!==row.questionId)throw Error('Verbeterpoging hoort bij een andere vraag');return structuredClone(previous.result);}
  const result=check(generate(row),answer);
  s.improvements.push({eventId:`${s.sessionId}:improvement:${s.improvements.length+1}`,attemptId,questionId:row.questionId,skillId:row.skillId,at:now,helped:true,first:false,result:structuredClone(result)});
  return result;
 }
 abort(){if(this.session?.status==='active'){this.session.status='aborted';this.session.pending=null;this.internal=null;}return this.summary();}
 // Een afgeronde som uit Onder elkaar oefenen (#927). Telt als één eerste antwoord, los van de reeks.
 extern(payload,now=Date.now()){
  if(!Number.isFinite(now))throw Error('Ongeldig tijdstip');
  const {q,correct,reden}=externOpgave(payload);
  if(!q)return {counted:false,reden};
  const ids=this.learner.externIds??=[];
  if(ids.includes(q.questionId)||skillState(this.learner,q.skillId).history.some(h=>h.questionId===q.questionId))return {counted:false,reden:'al-geteld'};
  ids.push(q.questionId);this.learner.externIds=ids.slice(-300);
  const config={...this.config,coveragePolicies:this.versionedCoverage?defaults.coveragePolicies:this.config.coveragePolicies};
  const r=record(this.learner,q,{correct,candidate:null},payload.helped===true,now,config);
  const s=skillState(this.learner,q.skillId);
  return {counted:true,correct,tier:s.tier,mastered:s.mastered,firstMastery:r.firstMastery};
 }
 summary(){const s=this.session;if(!s)return null;return {contractVersion:'1.0',sessionId:s.sessionId,eventId:s.status==='active'?`${s.sessionId}:result:active:${s.results.length}`:`${s.sessionId}:${s.identityVersion===2?'result:':''}${s.status}`,status:s.status,completedTen:s.status==='completed'&&s.results.length===10,allTenCorrect:s.status==='completed'&&s.results.length===10&&s.results.every(r=>r.correct),results:structuredClone(s.results),firstMasteredSkills:structuredClone(s.events.filter(e=>e.skillId)),events:structuredClone(s.events)};}
 snapshot(){return structuredClone({schema:1,learner:this.learner,session:this.session});}
}
