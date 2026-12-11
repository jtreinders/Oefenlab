// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {validScope} from './session.js';
import {LearningPractice,learningModes} from './leerroute.js';
import {skills} from './skills.js';
import {generate} from './generators.js';
import {diagnosticFinished,diagnosticLimit,validDiagnosticSelection} from './diagnostiek.js';
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&x.length>0&&x.length<=200;
// Inhoudssleutels kunnen een hele tabel of figuur bevatten. De ID-limiet geldt daarvoor niet.
const contentKey=x=>typeof x==='string'&&x.length>0;
const count=x=>Number.isSafeInteger(x)&&x>=0;
const tier=x=>Number.isInteger(x)&&x>=1&&x<=5;
const date=x=>x===null||x===undefined||Number.isFinite(x);
const route=r=>object(r)&&Object.hasOwn(skills,r.original)&&(r.phase==='recheck'||Object.hasOwn(skills,r.prerequisite))&&count(r.correct??0)&&count(r.attempts??0);
const unique=xs=>new Set(xs).size===xs.length;
function validReview(r){return object(r)&&id(r.id)&&['pending','passed'].includes(r.status)&&tier(r.referenceTier)&&Number.isFinite(r.startedAt)&&Number.isFinite(r.dueAt)&&['attempts','failures','consecutive'].every(k=>count(r[k]))&&r.consecutive<=r.attempts&&r.failures<=r.attempts&&date(r.lastAttemptAt)&&Array.isArray(r.contents)&&r.contents.every(contentKey)&&Array.isArray(r.structures)&&r.structures.every(id)&&Array.isArray(r.evidence)&&r.evidence.length<=20&&r.evidence.every(e=>object(e)&&id(e.questionId)&&Number.isFinite(e.at)&&tier(e.tier)&&typeof e.correct==='boolean'&&typeof e.helped==='boolean'&&typeof e.eligible==='boolean')&&(r.status!=='passed'||Number.isFinite(r.passedAt));}
function validateAnswers(results){
 for(const field of ['questionId','eventId'])if(!unique(results.map(r=>r?.[field])))throw Error('Dubbel antwoord-ID');
 for(const r of results)if(!object(r)||!id(r.eventId)||!id(r.questionId)||!Object.hasOwn(skills,r.skillId)||!tier(r.tier)||!id(r.variant)||typeof r.correct!=='boolean'||typeof r.helped!=='boolean'||!['below','appropriate','above'].includes(r.difficultyRelation))throw Error('Ongeldig antwoord');
}
function validateDiagnosticSession(session){
 if(session.scope!==undefined||!validDiagnosticSelection(session.skillIds)||
    session.results.length>diagnosticLimit||session.events.length||
    !['active','completed','aborted'].includes(session.status))throw Error('Ongeldige starttoets');
 validateAnswers(session.results);
 if((session.status==='completed')!==diagnosticFinished(session.results)||
    session.results.some(row=>!session.skillIds.includes(row.skillId))||
    (session.pending&&!session.skillIds.includes(session.pending.skillId)))throw Error('Ongeldige starttoetsstatus');
}
export function validateSummary(s){
 if(!object(s)||s.contractVersion!=='1.0'||!id(s.sessionId)||!id(s.eventId)||!['active','completed','aborted'].includes(s.status)||!Array.isArray(s.results)||s.results.length>10||!Array.isArray(s.events)||!Array.isArray(s.firstMasteredSkills))throw Error('Ongeldig resultaat');
 const completed=s.status==='completed'&&s.results.length===10;
 if(s.status==='completed'&&!completed||s.status==='active'&&s.results.length===10||s.completedTen!==completed||s.allTenCorrect!==(completed&&s.results.every(r=>r.correct===true)))throw Error('Ongeldige reeksstatus');
 validateAnswers(s.results);
 if(!unique(s.events.map(e=>e?.eventId))||s.events.some(e=>!object(e)||!id(e.eventId)))throw Error('Ongeldige gebeurtenis');
 if(!unique(s.firstMasteredSkills.map(e=>e?.skillId))||!unique(s.firstMasteredSkills.map(e=>e?.eventId))||s.firstMasteredSkills.some(e=>!object(e)||!id(e.eventId)||!id(e.skillId)||!Number.isFinite(e.at)))throw Error('Ongeldig eerste feit');
 const markers=s.events.filter(e=>e.type==='session.completed');
 if(completed?(markers.length!==1||markers[0].eventId!==`${s.sessionId}:completed`):markers.length!==0)throw Error('Ongeldige voltooiingsgebeurtenis');
 return s;
}
export function recover(saved){
 if(saved===null||saved===undefined)return {practice:new LearningPractice(),warning:null};
 const warnings=[];let learner={schema:1,skills:{},firstMastery:{}};
 if(object(saved?.learner)&&saved.learner.schema===1){
  learner=structuredClone(saved.learner);
  const ledger=object(learner.firstMastery)?Object.entries(learner.firstMastery):[];
  learner.firstMastery=Object.fromEntries(ledger.filter(([key,e])=>id(key)&&object(e)&&e.skillId===key&&id(e.eventId)&&Number.isFinite(e.at)));
  if(!object(saved.learner.firstMastery)||Object.keys(learner.firstMastery).length!==ledger.length)warnings.push('historische registratie');
  if(!object(learner.skills)){learner.skills={};warnings.push('vaardigheidsgegevens');}
  for(const [key,s] of Object.entries(learner.skills)){
   if(!Object.hasOwn(skills,key)||!object(s)||!tier(s.tier)||!Array.isArray(s.history)||!count(s.streak)||!count(s.errors)||typeof s.mastered!=='boolean'||!['lastPractice','masteredAt','reviewPassedAt'].every(k=>date(s[k]))||s.history.some(h=>!object(h)||!tier(h.tier)||typeof h.correct!=='boolean'||typeof h.helped!=='boolean'||!id(h.variant)||!Number.isFinite(h.at))){delete learner.skills[key];warnings.push('vaardigheidsgegevens');continue;}
   if(s.diagnosticHistory!==undefined&&(!Array.isArray(s.diagnosticHistory)||s.diagnosticHistory.length>24||s.diagnosticHistory.some(h=>!object(h)||!id(h.questionId)||!tier(h.tier)||typeof h.correct!=='boolean'||typeof h.helped!=='boolean'||!id(h.variant)||!Number.isFinite(h.at)))){
    delete s.diagnosticHistory;warnings.push('starttoetsantwoorden');
   }
   if(s.review&&!validReview(s.review)){delete s.review;warnings.push('herhalingsgegevens');}
   if(s.reviewHistory&&(!Array.isArray(s.reviewHistory)||s.reviewHistory.some(r=>!validReview(r)))){delete s.reviewHistory;warnings.push('herhalingshistorie');}
   if(s.tableEvidence&&(!object(s.tableEvidence)||Object.values(s.tableEvidence).some(e=>!object(e)||!Array.isArray(e.recent)||!Array.isArray(e.facts)||!count(e.successes)||typeof e.suspected!=='boolean'||!tier(e.tier)))){delete s.tableEvidence;s.mastered=false;warnings.push('tafelbewijs');}
   if(s.signalLedger&&(!object(s.signalLedger)||Object.values(s.signalLedger).some(xs=>!Array.isArray(xs)||xs.length>100||xs.some(h=>!object(h)||!tier(h.tier)||h.first!==true||h.primaryEvidenceEligible!==true||!id(h.questionId)||typeof h.contentKey!=='string'||!Number.isFinite(h.at)||!Array.isArray(h.coverageSignals))))){delete s.signalLedger;s.mastered=false;warnings.push('signaalbewijs');}
   if(s.signalTurn!==undefined&&!count(s.signalTurn)){delete s.signalTurn;warnings.push('signaalplanning');}
   if(s.nextVariant!==undefined&&!count(s.nextVariant)){delete s.nextVariant;warnings.push('variantteller');}
  }
  if(learner.planner){
   const p=learner.planner;
   const valid=object(p)&&count(p.turn)&&['last','routes','scaffolds','cooldowns'].every(k=>object(p[k]))&&Object.values(p.last).every(count)&&Object.values(p.cooldowns).every(count)&&Object.entries(p.routes).every(([key,r])=>Object.hasOwn(skills,key)&&object(r)&&r.original===key&&['practice','recheck'].includes(r.phase)&&(r.phase==='recheck'||Object.hasOwn(skills,r.prerequisite))&&count(r.correct??0)&&count(r.attempts??0))&&Object.entries(p.scaffolds).every(([key,s])=>Object.hasOwn(skills,key)&&object(s)&&tier(s.tier)&&count(s.correct)&&count(s.attempts)&&typeof s.check==='boolean');
   if(!valid){delete learner.planner;warnings.push('oefenplanning');}
  }
  if(learner.supportRoute&&!route(learner.supportRoute)){delete learner.supportRoute;warnings.push('oude hulproute');}
  if(learner.returnTo&&!Object.hasOwn(skills,learner.returnTo)){delete learner.returnTo;warnings.push('oude terugkeer');}
  if(!Array.isArray(learner.sessionIds)||!learner.sessionIds.every(id))delete learner.sessionIds;
 }else warnings.push('leerlinggegevens');
 let session=saved.schema===1?saved.session:null;
 if(saved.schema!==1)warnings.push('opslagversie');
 try{
  if(session!==null&&session!==undefined){
   if(!object(session)||session.schema!==1||!id(session.sessionId)||!Array.isArray(session.skillIds)||!session.skillIds.length||session.skillIds.some(key=>!Object.hasOwn(skills,key))||!unique(session.skillIds)||!learningModes.includes(session.mode)||!Number.isInteger(session.seed)||!Array.isArray(session.results)||!Array.isArray(session.events))throw Error('sessie');
   session=structuredClone(session);
   if(session.scope!==undefined&&(!validScope(session.scope,session.skillIds)||
    session.results.some(row=>!session.scope.includes(row.skillId))||
    (session.pending&&!session.scope.includes(session.pending.skillId))))throw Error('selectie onderdeel');
   if(session.support&&!route(session.support)){delete session.support;warnings.push('oude sessieroute');}
   if(session.returnTo&&!Object.hasOwn(skills,session.returnTo)){delete session.returnTo;warnings.push('oude sessieterugkeer');}
   const candidate=new LearningPractice(learner,session);
   if(session.mode==='diagnostic')validateDiagnosticSession(session);
   else validateSummary(candidate.summary());
   // Een opgeslagen selectie hoort bij haar historische versie, ook zonder pending.
   for(const skillId of session.skillIds)generate({skillId,generatorVersion:session.generatorVersion,seed:1});
   for(const e of session.events.filter(e=>e.skillId)){if(learner.firstMastery[e.skillId]&&learner.firstMastery[e.skillId].eventId!==e.eventId)throw Error('Tegenstrijdig historisch feit');if(!learner.firstMastery[e.skillId])learner.firstMastery[e.skillId]=structuredClone(e);}
   session.results.forEach((row,i)=>{if(row.questionId!==`${session.sessionId}:q${i+1}`)throw Error('vraagvolgorde');generate(row);});
   if(session.pending){if(session.status!=='active'||session.pending.questionId!==`${session.sessionId}:q${session.results.length+1}`||!['below','appropriate','above'].includes(session.pending.difficultyRelation)||typeof session.pending.helped!=='boolean')throw Error('actieve vraag');candidate.question();}
   if(session.firstAnswers&&(!object(session.firstAnswers)||Object.entries(session.firstAnswers).some(([key,value])=>
    typeof value!=='string'||value.length>1024||!session.results.some(row=>row.questionId===key&&row.generatorId==='rekenlab.gegevens4q')))){
    delete session.firstAnswers;warnings.push('eerste antwoorden');
   }
   if(session.improvements&&(!Array.isArray(session.improvements)||!unique(session.improvements.map(e=>e?.attemptId))||!unique(session.improvements.map(e=>e?.eventId))||session.improvements.some(e=>!object(e)||!id(e.eventId)||!id(e.attemptId)||!session.results.some(r=>r.questionId===e.questionId&&r.skillId===e.skillId)||!Number.isFinite(e.at)||!object(e.result)||typeof e.result.correct!=='boolean'))){delete session.improvements;warnings.push('verbeterpogingen');}
  }
 }catch{session=null;warnings.push('lopende reeks');}
 for(const [key,s] of Object.entries(learner.skills))if(s.mastered&&!learner.firstMastery[key]){s.firstMasteryUnknown=true;warnings.push('ontbrekend historisch feit');}
 const practice=new LearningPractice(learner,session);
 return {practice,warning:warnings.length?'Een deel van de opgeslagen voortgang kon niet worden hersteld. Geldige historische feiten zijn behouden.':null};
}
