import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {skills,defaults,v29Variants,v210Variants,v219CoveragePolicies} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {signalEvidence} from '../../../site/wiskunde/rekenlab/evidence.mjs';
import {mastery} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {arithmeticIds,arithmeticPolicies} from './runtime.mjs';
import {solveVisible} from './orakel.mjs';
import {answer} from './antwoord.mjs';
const historicalDefaults={...defaults,coveragePolicies:v219CoveragePolicies};
const hash=s=>createHash('sha256').update(s).digest('hex');
test('4L: bronhashes uit #419 horen bij de aangesloten canonieke makers; historisch cohort afgesloten',()=>{
 const review=JSON.parse(readFileSync(new URL('../bouwronde4j-review/review.json',import.meta.url)));
 for(const [file,expected]of Object.entries(review.sourceHashes))assert.equal(hash(readFileSync(new URL('../bouwronde4j/'+file,import.meta.url))),expected,file);
 assert.equal(review.overall.source,'GO');assert.equal(review.overall.production,'NO-GO');
 assert.equal(Object.keys(v210Variants).length,Object.keys(v29Variants).length+arithmeticIds.length);
 for(const id of arithmeticIds)for(const version of ['1.0.0','2.0.0','2.1.0','2.2.0','2.3.0','2.4.0','2.5.0','2.6.0','2.7.0','2.8.0','2.9.0'])assert.throws(()=>generate({skillId:id,generatorVersion:version}));
 for(const id of arithmeticIds)for(const prerequisite of skills[id].prerequisites)assert.ok(skills[prerequisite]);
});
for(const id of arithmeticIds)test(`4L: ${id}, 5 tiers × 2 vormen, zichtbaar orakel en elk verplicht veld`,()=>{
 for(let tier=1;tier<=5;tier++)for(const variant of v210Variants[id])for(const seed of [0,17,187,0xffffffff]){
  const q=generate({skillId:id,tier,variant,seed}),p=publicQuestion(q),raw=answer(q),values=raw.split(';');
  assert.equal(check(q,raw).correct,true,JSON.stringify({id,tier,variant,seed,raw}));
  assert.deepEqual(generate(p),q);assert.equal(q.answer.hints.length,3);
  for(const name of ['answer','patterns','expected','solution','hints','features','hint'])assert.equal(name in p,false,name);
  for(let i=0;i<values.length;i++)for(const wrong of ['', '99999997','ongeldig']){
   const bad=[...values];bad[i]=wrong;const r=check(q,bad.join(';'));assert.equal(r.correct,false);assert.equal(r.components[p.data.fields[i].id],false);assert.ok(r.feedback.includes(p.data.fields[i].label));
  }
  assert.equal(check(q,raw+';0').correct,false);
  if(id!=='rk.g.026')for(let i=0;i<values.length;i++)if(values[i].includes('/')){const xs=[...values],[n,d]=xs[i].split('/').map(BigInt);xs[i]=`${2n*n}/${2n*d}`;assert.equal(check(q,xs.join(';')).correct,true);}
 }
});
test('4L: equivalente verkeerde noemer en onvereenvoudigde rest falen in echte hervatte sessies',()=>{
 for(const variant of skills['rk.g.026'].variants){
  let p=new Practice();p.start({skillIds:['rk.g.026'],sessionId:variant,now:1000});Object.assign(p.session.pending,{tier:4,variant,seed:17});p.internal=null;
  p=recover(p.snapshot()).practice;const q=generate(p.question()),good=answer(q),xs=good.split(';');
  if(variant==='naar-breuk'){const [n,d]=xs[0].split('/').map(BigInt);xs[0]=`${n*2n}/${d*2n}`;}else{const [n,d]=xs[2].split('/').map(BigInt);xs[2]=`${n*2n}/${d*2n}`;}
  const result=check(q,xs.join(';'));assert.equal(result.correct,false);assert.deepEqual(Object.fromEntries(Object.keys(result).map(k=>[k,p.submit(q.questionId,xs.join(';'),1001)[k]])),result);
  const first=structuredClone(p.session.results[0]);assert.equal(p.retry(q,good,1002,'fix').correct,true);assert.deepEqual(p.session.results[0],first);assert.equal(p.session.improvements[0].helped,true);assert.equal(signalEvidence(p.learner.skills[q.skillId],historicalDefaults,1002).complete,false);
 }
});
function respond(p,now,wrong=false,help=false){
 const q=generate(p.question());if(q.data.scale)p.representation('sequential');if(help)p.hint();
 return p.submit(q.questionId,wrong?'onjuist':arithmeticIds.includes(q.skillId)?answer(q):q.answer.value,now);
}
function startHistorical(p,options){
 p.start(options);
 p.config.coveragePolicies=v219CoveragePolicies;
 p.session.generatorVersion='2.19.0';
 p.session.pending=null;
 p.internal=null;
 return p.next(options.now);
}
function walk(p,id,n,now=1000,mixed=false){
 for(let i=0;i<n;i++){if(!p.session||p.session.status!=='active')startHistorical(p,{skillIds:mixed?[id,'a.mul']:[id],sessionId:`${id}:${now}:${i}`,now:now+i});else p.next(now+i);respond(p,now+i);}
 return p;
}
for(const id of arithmeticIds)test(`4L bewijs ${id}: verse G3, terugval, verval, gemengde selectie, hervatten en één eerste feit`,()=>{
 let p=walk(new Practice(),id,160),state=p.learner.skills[id];
 assert.equal(state.tier,5);assert.equal(state.mastered,true,JSON.stringify(signalEvidence(state,historicalDefaults,1200)));
 const fact=structuredClone(p.learner.firstMastery[id]);assert.ok(fact);assert.ok(validateResult(p.summary()));
 p=recover(p.snapshot()).practice;assert.equal(p.learner.skills[id].mastered,true);
 const later=8*86400000+10000;assert.equal(signalEvidence(state,historicalDefaults,later).complete,false);walk(p,id,180,later,true);
 state=p.learner.skills[id];assert.equal(state.review.status,'passed');assert.equal(state.mastered,true);assert.deepEqual(p.learner.firstMastery[id],fact);
 for(let i=0;i<3;i++){if(p.session.status!=='active')startHistorical(p,{skillIds:[id],sessionId:`fall:${id}:${i}`,now:later+1000+i});else p.next(later+1000+i);if(p.question().skillId!==id){respond(p,later+1000+i);i--;continue;}respond(p,later+1000+i,true);}
 assert.equal(p.learner.skills[id].mastered,false);assert.equal(p.learner.skills[id].tier,4);assert.deepEqual(p.learner.firstMastery[id],fact);
 p.abort();p=recover(p.snapshot()).practice;walk(p,id,160,later+2000);assert.equal(p.learner.skills[id].mastered,true);assert.deepEqual(p.learner.firstMastery[id],fact);
});
test('4L bewijs: hoge antwoorden bewijzen geen lagere handelingen; lage antwoorden bewijzen geen hoge prestatie',()=>{
 for(const id of arithmeticIds){
  const policy=arithmeticPolicies[id].signalPolicy;
  const events=Object.entries(policy.signals).flatMap(([key,rule])=>[1,2].map(n=>({questionId:key+n,first:true,primaryEvidenceEligible:true,tier:rule.tier,at:1000,variant:rule.variant,correct:true,helped:false,contentKey:key+n,coverageKey:rule.variant,coverageSignals:[key]})));
  const state={skillId:id,tier:5,evidenceVersion:2,lastPractice:1000,history:events};
  assert.equal(mastery({...state,history:events.filter(h=>h.tier===5)},historicalDefaults),false);
  assert.equal(mastery({...state,history:events.filter(h=>h.tier<5)},historicalDefaults),false);
  for(const change of [{helped:true},{first:false},{primaryEvidenceEligible:false},{at:1001}])assert.equal(signalEvidence({...state,history:events.map(h=>({...h,...change}))},historicalDefaults,1000).complete,false);
  assert.equal(signalEvidence(state,historicalDefaults,1000,1001).complete,false);
  assert.equal(signalEvidence(state,historicalDefaults,1000+7*86400000).complete,true);
  assert.equal(signalEvidence(state,historicalDefaults,1001+7*86400000).complete,false);
 }
});
test('4L: bevroren 2.9.0-vraagmodellen en hervatte historische sessies (volledig)',async()=>{await import('./controleer-290.mjs');});
test('4L tegenvoorbeeldreview: coprime en verse uitgifte zijn afzonderlijk verplicht',()=>{
 for(const id of arithmeticIds){
  const policy=arithmeticPolicies[id].signalPolicy;
  const state={skillId:id,tier:5,history:[],review:{id:'fresh'}};
  for(const [key,rule]of Object.entries(policy.signals))for(const n of [1,2])state.history.push({questionId:key+n,first:true,primaryEvidenceEligible:true,tier:rule.tier,at:2000,issuedAt:2000,reviewId:'fresh',variant:rule.variant,correct:true,helped:false,contentKey:key+n,coverageKey:rule.variant,coverageSignals:[key]});
  assert.equal(signalEvidence(state,historicalDefaults,2000,2000).complete,true);
  for(const change of [{issuedAt:1999},{issuedAt:undefined},{issuedAt:2001},{reviewId:null},{reviewId:'old'}])assert.equal(signalEvidence({...state,history:state.history.map(h=>({...h,...change}))},historicalDefaults,2000,2000).complete,false);
  if(id==='rk.g.023')assert.equal(signalEvidence({...state,history:state.history.filter(h=>!h.coverageSignals[0].includes('coprime'))},historicalDefaults,2000).complete,false);
 }
 // Werkelijke vóór de G3-start uitgegeven, ná de start ingediende vraag.
 const p=walk(new Practice(),'rk.g.026',160);p.start({skillIds:['rk.g.026'],sessionId:'pre-review',now:2000});const q=p.question();
 const now=8*86400000;p.submit(q.questionId,answer(generate(q)),now);
 const s=p.learner.skills[q.skillId];assert.ok(s.review);assert.equal(signalEvidence(s,historicalDefaults,now,s.review.startedAt).complete,false);
 for(const key of generate(q).features.coverageSignals)assert.equal(signalEvidence(s,historicalDefaults,now,s.review.startedAt).counts[key],0);
});
test('4L: historische lege selectie weigert nieuwe IDs; hints en verbetering geven geen primair bewijs',()=>{
 for(const id of arithmeticIds){
  let p=new Practice();p.start({skillIds:[id],sessionId:'hint:'+id,now:1000});const q=p.question();p.hint();assert.equal(p.submit(q.questionId,answer(generate(q)),1001).helped,true);assert.equal(signalEvidence(p.learner.skills[id],historicalDefaults,1001).complete,false);
  const snapshot=p.snapshot();snapshot.session.generatorVersion='2.9.0';snapshot.session.results=[];snapshot.session.pending=null;snapshot.session.status='active';
  const r=recover(snapshot);assert.ok(r.warning);assert.equal(r.practice.session,null);
 }
});
test('4L tegenvoorbeeldreview: verwisselde productfactoren zijn één inhoud, delen blijft gericht',()=>{
 const a=generate({skillId:'rk.g.034',tier:1,variant:'product',seed:0}),b=generate({skillId:'rk.g.034',tier:1,variant:'product',seed:6});
 assert.notEqual(a.prompt,b.prompt);assert.equal(a.features.contentKey,b.features.contentKey);
 const p=new Practice();p.start({skillIds:[a.skillId],sessionId:'commutative',now:1000});
 for(const [i,q]of [a,b].entries()){Object.assign(p.session.pending,{tier:1,variant:'product',seed:q.seed});p.internal=null;const pub=p.question();p.submit(pub.questionId,answer(generate(pub)),1000+i);if(i===0)p.next(1001);}
 assert.equal(signalEvidence(p.learner.skills[a.skillId],historicalDefaults,1002).counts['rk.g.034:t1:product'],1);
});
test('4L: alle 61 bestaande definities en bewijsregels blijven exact behouden',()=>{
 const frozen=JSON.parse(readFileSync(new URL('./registry-290.json',import.meta.url)));
 for(const id of Object.keys(frozen.skills)){assert.deepEqual(skills[id],frozen.skills[id],id);assert.deepEqual(defaults.coveragePolicies[id],frozen.coveragePolicies[id],id);}
});
test('4L runtime: vaste-ratiopatroon, overdrachten, inclusieve grens, nul en tekenen',()=>{
 for(const variant of skills['rk.g.023'].variants){let wins=0;const ratios=new Set();for(let seed=0;seed<60;seed++){
  const q=generate({skillId:'rk.g.023',tier:2,variant,seed}),ns=[...q.prompt.matchAll(/\d+/g)].map(x=>Number(x[0])).sort((a,b)=>a-b);ratios.add(ns[1]/ns[0]);
  if(check(q,String(variant==='grootste-deler'?ns[0]/2:ns[1]*2)).correct)wins++;
 }assert.ok(ratios.size>=4);assert.ok(wins<45);}
 let boundaries=0;
 for(let seed=0;seed<60;seed++){
  const q=generate({skillId:'rk.g.012',tier:5,variant:'deelproducten',seed});let carry=0,count=0;
  for(const digit of String(q.data.a).split('').reverse().map(Number)){carry=Math.floor((digit*(q.data.b%10)+carry)/10);if(carry)count++;}assert.ok(count>=2);
  const m=generate({skillId:'rk.g.022',tier:5,variant:'volgend-veelvoud',seed});
  for(const d of m.data.divisors)if(m.data.n%d===0){const values=answer(m).split(';');assert.equal(Number(values[m.data.divisors.indexOf(d)]),m.data.n);boundaries++;}
 }
 assert.ok(boundaries>0);
 for(const id of ['rk.g.033','rk.g.034','rk.g.035']){
  const q=generate({skillId:id,tier:id==='rk.g.033'?2:5,variant:skills[id].variants[0],seed:0});assert.equal(check(q,'0/2').correct,true);
 }
 const negative=generate({skillId:'rk.g.026',tier:5,variant:'naar-gemengd',seed:0}),raw=answer(negative);assert.ok(raw.startsWith('-1;'));assert.equal(check(negative,raw.replace('-1;','1;')).correct,false);
});
test('4L: inhoudelijke review hoort bij definitieve policies en alle 40 aansluitcellen',()=>{
 const review=JSON.parse(readFileSync(new URL('./bewijsreview.json',import.meta.url)));
 assert.equal(review.overall.contentEvidencePolicy,'GO');assert.deepEqual(review.remainingContentBlockers,[]);
 for(const [file,expected]of Object.entries(review.reviewedFileHashes)){
  let source=readFileSync(new URL('../../../'+file,import.meta.url),'utf8');
  // De kwaliteitsronde houdt de laatste beschikbare hint zichtbaar en accepteert Unicode-mintekens in breuken.
  if(file.endsWith('/session.mjs'))source=source
   .replace("import {questionHint} from './language.mjs';\n",'')
   .replace('return questionHint(q,index);','return q.answer.hints[index];');
  if(file.endsWith('/check.mjs'))source=source
   .replaceAll(String.raw`/^[+−-]?\d+\s*\/\s*(\d+)$`,String.raw`/^[+-]?\d+\s*\/\s*(\d+)$`)
   .replaceAll(String.raw`/^[+−-]?\d+\s*\/\s*\d+$`,String.raw`/^[+-]?\d+\s*\/\s*\d+$`);
  // De verdiepingsvragen houden de 5D-registratie en historische modellen beschikbaar.
  if(file.endsWith('/adaptive.mjs'))source=source
   .replace('calibratedVersion,meetVersions','calibratedVersion,generatorVersion')
   .replace('meetVersions.includes(q.generatorVersion)?','q.generatorVersion===generatorVersion?');
  if(file.endsWith('/session.mjs'))source=source
   .replace(',v228CoveragePolicies','')
   .replace('session.generatorVersion!==generatorVersion)this.config.coveragePolicies=meetVersions.includes(session.generatorVersion)?v228CoveragePolicies:',
    '!meetVersions.includes(session.generatorVersion))this.config.coveragePolicies=');
  if(file.endsWith('/session.mjs'))source=source
   .replace('calibratedVersion,meetVersions','calibratedVersion')
   .replace('!meetVersions.includes(session.generatorVersion)','session.generatorVersion!==generatorVersion')
   .replaceAll('...meetVersions','generatorVersion');
  // 5D bewaart de registratie en het bewijsbeleid van 2.25.0.
  if(file.endsWith('/adaptive.mjs'))source=source.replace(',v225Variants','')
   .replace("q.generatorVersion==='2.25.0'?v225Variants[q.skillId]:",'');
  if(file.endsWith('/session.mjs'))source=source.replace(',v225CoveragePolicies,v225Variants','')
   .replace(":s.generatorVersion==='2.25.0'?v225Variants[id]",'').replaceAll(",'2.25.0'",'')
   .replace("session.generatorVersion==='2.25.0'?v225CoveragePolicies:",'');
  // 5C bewaart de registratie en het bewijsbeleid van 2.24.0.
  if(file.endsWith('/adaptive.mjs'))source=source.replace(',v224Variants','')
   .replace("q.generatorVersion==='2.24.0'?v224Variants[q.skillId]:",'');
  if(file.endsWith('/session.mjs'))source=source.replace(',v224Variants,v224CoveragePolicies','')
   .replace(":s.generatorVersion==='2.24.0'?v224Variants[id]",'').replaceAll(",'2.24.0'",'')
   .replace("session.generatorVersion==='2.24.0'?v224CoveragePolicies:",'');
  // 5B bewaart de registratie en het bewijsbeleid van 2.23.0.
  if(file.endsWith('/adaptive.mjs'))source=source.replace(',v223Variants','')
   .replace("q.generatorVersion==='2.23.0'?v223Variants[q.skillId]:",'');
  if(file.endsWith('/session.mjs'))source=source.replace(',v223Variants,v223CoveragePolicies','')
   .replace(":s.generatorVersion==='2.23.0'?v223Variants[id]",'').replaceAll(",'2.23.0'",'')
   .replace("session.generatorVersion==='2.23.0'?v223CoveragePolicies:",'');
  // 5A bewaart de registratie en het bewijsbeleid van 2.22.0.
  if(file.endsWith('/adaptive.mjs'))source=source.replace(',v222Variants','')
   .replace("q.generatorVersion==='2.22.0'?v222Variants[q.skillId]:",'');
  if(file.endsWith('/session.mjs'))source=source.replace(',v222Variants,v222CoveragePolicies','')
   .replace(":s.generatorVersion==='2.22.0'?v222Variants[id]",'').replaceAll(",'2.22.0'",'')
   .replace("session.generatorVersion==='2.22.0'?v222CoveragePolicies:",'');
  // 4Z bewaart de registratie en het bewijsbeleid van 2.21.0.
  if(file.endsWith('/adaptive.mjs'))source=source.replace(',v221Variants','')
   .replace("q.generatorVersion==='2.21.0'?v221Variants[q.skillId]:",'');
  if(file.endsWith('/session.mjs'))source=source.replace(',v221Variants,v221CoveragePolicies','')
   .replace(":s.generatorVersion==='2.21.0'?v221Variants[id]",'').replaceAll(",'2.21.0'",'')
   .replace("session.generatorVersion==='2.21.0'?v221CoveragePolicies:",'');
  // 4X bewaart de registratie en het bewijsbeleid van 2.20.0.
  if(file.endsWith('/adaptive.mjs'))source=source.replace(',v220Variants','')
   .replace("q.generatorVersion==='2.20.0'?v220Variants[q.skillId]:",'');
  if(file.endsWith('/session.mjs'))source=source.replace(',v220Variants,v220CoveragePolicies','')
   .replace(":s.generatorVersion==='2.20.0'?v220Variants[id]",'').replaceAll(",'2.20.0'",'')
   .replace("session.generatorVersion==='2.20.0'?v220CoveragePolicies:",'');
  // Losse onderdelen mogen adaptieve vragen begrenzen tot hun eigen vaardigheden.
  if(file.endsWith('/session.mjs'))source=source
   .replace(/^export function validScope[\s\S]*?(?=^export class Practice)/m,'')
   .replace('start({skillIds,scope,mode','start({skillIds,mode')
   .replace(/^  if\(scope!==undefined.*\n/m,'')
   .replace(',...(scope?{scope:[...scope]}:{})','')
   .replace('practiceRoute(s,planner.routes[ownerSkillId])','planner.routes[ownerSkillId]')
   .replaceAll('practiceRoute(s,planner.routes[owner])','planner.routes[owner]')
   .replace('if(prerequisite&&(!s.scope||s.scope.includes(prerequisite)))','if(prerequisite)');
  // 4V voegt gekozen antwoordvormen toe aan twee bestaande vaardigheden.
  if(file.endsWith('/adaptive.mjs'))source=source.replace('calibratedVersion,generatorVersion','calibratedVersion')
   .replace(',v219Variants','').replace('(q.generatorVersion===generatorVersion?skills[q.skillId].variants:v219Variants[q.skillId])','skills[q.skillId].variants');
  if(file.endsWith('/session.mjs'))source=source.replace(',v219Variants,v219CoveragePolicies','')
   .replace(":s.generatorVersion==='2.19.0'?v219Variants[id]",'').replaceAll(",'2.19.0'",'')
   .replace(/^  .*this.versionedCoverage.*\n/gm,'');
  // 4U bewaart het volledige 2.18.0-cohort.
  if(file.endsWith('/session.mjs'))source=source.replace(',v218Variants','')
   .replace(":s.generatorVersion==='2.18.0'?v218Variants[id]",'').replaceAll(",'2.18.0'",'');
  // 4T bewaart het volledige 2.17.0-cohort.
  if(file.endsWith('/session.mjs'))source=source.replace(',v217Variants','')
   .replace(":s.generatorVersion==='2.17.0'?v217Variants[id]",'').replaceAll(",'2.17.0'",'');
  // 4S voegt het 2.16.0-cohort en een nieuw samengesteld contract toe.
  if(file.endsWith('/session.mjs'))source=source.replace(',v216Variants','')
   .replace(":s.generatorVersion==='2.16.0'?v216Variants[id]",'').replaceAll(",'2.16.0'",'');
  if(file.endsWith('/check.mjs'))source=source
   .replace(/^import .*beoordeel4s.*\n/m,'')
   .replace(/^ else if\(a.kind==='round4s-fields'\)\{[\s\S]*?^ }\n/m,'')
   .replace("||a.kind==='round4s-fields'",'');
  // 4R bewaart het 2.15.0-cohort.
  if(file.endsWith('/session.mjs'))source=source.replace(',v215Variants','')
   .replace(":s.generatorVersion==='2.15.0'?v215Variants[id]",'').replaceAll(",'2.15.0'",'');
  // 4Q voegt het 2.14.0-cohort en lokale eerste antwoorden voor statistiek toe.
  if(file.endsWith('/session.mjs'))source=source.replace(',v214Variants','')
   .replace(":s.generatorVersion==='2.14.0'?v214Variants[id]",'').replaceAll(",'2.14.0'",'')
   .replace(/^  if\(q\.presentation==='statistics-4q'.*\n[^]*?^  }\n/m,'');
  // 4P voegt een versiecohort en een nieuw contract voor benoemde velden toe.
  if(file.endsWith('/session.mjs'))source=source.replace(',v213Variants','')
   .replace(":s.generatorVersion==='2.13.0'?v213Variants[id]",'').replaceAll(",'2.13.0'",'');
  if(file.endsWith('/check.mjs'))source=source
   .replace('components={},fieldFeedback;','components={};')
   .replace(/(^ else if\(a.kind==='selection'\)\{)[^]*?(?=^ else if\(a.kind==='table'\))/m,'')
   .replace(",...(fieldFeedback?{fieldFeedback}:{})",'')
   .replace(/^ if\(a.kind==='fields'\)return result\('structured-fields',[\s\S]*?;\n/m,'');
  // Projecteer de toevoegingen na 4L terug en toets de oorspronkelijke hash.
  // 4O voegt een versiecohort toe en maakt alleen de nieuwe veldfeedback specifieker.
  if(file.endsWith('/session.mjs'))source=source.replace(',v212Variants','').replace(":s.generatorVersion==='2.12.0'?v212Variants[id]",'').replaceAll(",'2.12.0'",'');
  if(file.endsWith('/check.mjs'))source=source.replace(
   /  const messages=fields.map\(f=>\{\n[^]*?\n +return `Controleer /,
   "  const messages=fields.map(f=>{const i=a.parts.indexOf(f),part=check({...q,data:{},answer:f,patterns:[]},xs[i]);return `Controleer "
  );
  if(file.endsWith('/session.mjs'))source=source.replace(',v211Variants','').replace(":s.generatorVersion==='2.11.0'?v211Variants[id]",'').replaceAll(',generatorVersion].includes(s.generatorVersion)','].includes(s.generatorVersion)');
  if(file.endsWith('/check.mjs'))source=source
   .replace(" if(a.kind==='blank')numericCorrect=String(raw??'').trim()==='';\n else if(a.kind==='number'){"," if(a.kind==='number'){")
   .replace(/^ if\(a\.notation===.*\n/gm,'')
   .replace("['sequence','composite'].includes(a.kind)?String(raw)","a.kind==='sequence'?String(raw)")
   .replace("!r.components[f.id]&&f.kind!=='blank'","!r.components[f.id]");
  // #927 voegt alleen Practice.extern toe (bewijs uit Onder elkaar oefenen); de beoordeelde rest blijft gelijk.
  if(file.endsWith('/session.mjs'))source=source.replace("\nimport {externOpgave} from './extern.mjs';",'').replace(/ \/\/ Een afgeronde som uit Onder elkaar oefenen \(#927\)[^]*?\n }\n/,'');
  if(file.endsWith('/worker.mjs'))source=source.replace(",'summary','extern']",",'summary']");
  // Projecteer de 4M-uitbreidingen terug naar de beoordeelde 4L-versie.
  if(file.endsWith('/session.mjs'))source=source.replace(',v210Variants','').replace(":s.generatorVersion==='2.10.0'?v210Variants[id]",'').replaceAll(",'2.11.0'",'');
  if(file.endsWith('/check.mjs'))source=source.replace(
   /  const evaluate=values=>[^\n]+\n  let parts=evaluate\(xs\);\n  if\(a\.commutativeFirstPair[^]*?\n  }\n/,
   "  const parts=a.parts.map((part,i)=>check({...q,data:{},answer:part,patterns:[]},xs[i]));\n");
  assert.equal(hash(source),expected,file);
 }
 const matrix=JSON.parse(readFileSync(new URL('./acceptatiematrix.json',import.meta.url)));assert.equal(matrix.cells.length,40);assert.equal(matrix.reviewHash,hash(readFileSync(new URL('./bewijsreview.json',import.meta.url))));
 for(const cell of matrix.cells){assert.equal(cell.forms.length,2);assert.equal(cell.sourceDecision,'GO');assert.equal(cell.evidenceDecision,'GO');for(const variant of cell.forms.map(f=>f.variant))assert.ok(skills[cell.skillId].variants.includes(variant));}
});
