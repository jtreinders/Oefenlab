import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {skills,defaults,v28Variants,v29Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {newLearner,skillState,record,mastery,coverageSatisfied} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {signalEvidence} from '../../../site/wiskunde/rekenlab/evidence.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {solve} from '../bouwronde4h/tests/orakel.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
const id='rk.m.010',day=86400000,policy=defaults.coveragePolicies[id].signalPolicy;
export function independentAnswer(q){const p=publicQuestion(q),s=solve({...p,fields:p.data.fields});return p.data.fields.map(f=>f.kind==='decision'?(s[f.id]==='ja'?'1':'0'):s[f.id]).join(';');}
const event=(tier,variant,n,extra={})=>({questionId:`e:${tier}:${variant}:${n}`,first:true,primaryEvidenceEligible:true,at:1000,tier,variant,correct:true,helped:false,contentKey:`c:${tier}:${variant}:${n}`,coverageKey:variant,coverageSignals:[`meetprecisie:t${tier}:${variant}`],representations:tier===1?['sequential']:[],...extra});
function complete(){return Object.values(policy.signals).flatMap(r=>[event(r.tier,r.variant,1),event(r.tier,r.variant,2)]);}
function model(history){return {skillId:id,tier:5,evidenceVersion:2,lastPractice:1000,history};}
test('4K: cumulatieve handelingen en actuele prestaties zijn afzonderlijke voorwaarden',()=>{
 const high=Array.from({length:12},(_,i)=>event(5,i%2?'vorm-a':'vorm-b',10+i));
 assert.equal(mastery({...model(high),evidenceVersion:undefined}),false,'oude status mag nieuwe primaire eisen niet omzeilen');
 assert.equal(mastery(model(high)),false,'T5 alleen bewijst T1–T4 niet');
 assert.equal(mastery(model([...complete(),...high])),true);
 assert.equal(mastery(model(complete().filter(h=>h.tier<5))),false,'lagere tiers bewijzen geen T5-prestatie');
 const lower=complete().map(h=>({...h,tier:1}));assert.equal(signalEvidence(model(lower),defaults,1000).complete,false);
 assert.equal(coverageSatisfied(model([...complete(),...high]),defaults,1000+7*day),true);
 assert.equal(coverageSatisfied(model([...complete(),...high]),defaults,1001+7*day),false);
});
test('4K: primaire eerstestatus, hulp, fouten, duplicaten, inhoudsidentiteit en verval',()=>{
 for(const change of [{first:false},{first:undefined},{primaryEvidenceEligible:false},{helped:true},{helped:undefined},{at:1001},{contentKey:''}])assert.equal(signalEvidence(model(complete().map(h=>({...h,...change}))),defaults,1000).complete,false,JSON.stringify(change));
 const split=complete().map(h=>h.tier===1&&h.questionId.endsWith(':1')?{...h,representations:['visual']}:h);assert.equal(signalEvidence(model(split),defaults,1000).complete,false,'één visueel en één serieel geval vormen geen twee bewijzen van dezelfde route');
 const xs=complete();assert.equal(signalEvidence(model([...xs,...xs]),defaults,1000).counts['meetprecisie:t1:vorm-a'],2);
 assert.equal(signalEvidence(model(xs.map(h=>({...h,contentKey:'same'}))),defaults,1000).complete,false);
 const bad=event(1,'vorm-a',3,{correct:false,helped:true});
 assert.equal(signalEvidence(model([...xs,bad]),defaults,1000).counts['meetprecisie:t1:vorm-a'],0);
 assert.equal(signalEvidence(model([...xs,bad,event(1,'vorm-a',4),event(1,'vorm-a',5)]),defaults,1000).complete,true);
 assert.equal(signalEvidence(model(xs),defaults,1000,1001).complete,false,'bewijs van vóór G3-start telt niet opnieuw');
});
test('4K: onafhankelijke zichtbare-opgave-orakels, verplichte velden, grenzen en eenheden',()=>{
 let cases=0;
 for(let tier=1;tier<=5;tier++)for(const variant of ['vorm-a','vorm-b'])for(let seed=0;seed<12;seed++){
  const q=generate({skillId:id,tier,variant,seed}),p=publicQuestion(q),raw=independentAnswer(q),values=raw.split(';');
  assert.equal(check(q,raw).correct,true);assert.deepEqual(generate(p),q);assert.equal(q.answer.hints.length,3);
  for(const key of ['answer','expected','hints','hint','features','solution'])assert.equal(key in p,false,key);
  for(let i=0;i<values.length;i++){
   const wrong=[...values];wrong[i]='';assert.equal(check(q,wrong.join(';')).correct,false);
   assert.match(check(q,wrong.join(';')).feedback,new RegExp(q.data.fields[i].label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
   wrong[i]=q.data.fields[i].kind==='decision'?(values[i]==='1'?'0':'1'):'999999';assert.equal(check(q,wrong.join(';')).correct,false);
   if(q.data.fields[i].kind==='number'){wrong[i]=values[i]+' '+q.data.unit;assert.equal(check(q,wrong.join(';')).correct,false,'eenheid staat vast bij het veld');}
  }
  assert.equal(check(q,raw+';0').correct,false);cases++;
 }
 assert.equal(cases,120);
 assert.throws(()=>generate({skillId:id,generatorVersion:'2.8.0'}));assert.equal(Object.keys(v28Variants).length,60);assert.equal(Object.keys(v29Variants).length,61);assert.equal(generate({skillId:id,generatorVersion:'2.9.0'}).generatorVersion,'2.9.0');
});
test('4K: een vast antwoord zonder bedoelde meetgegevens lost geen volledige vorm op',()=>{
 for(let tier=1;tier<=5;tier++)for(const variant of ['vorm-a','vorm-b']){
  const questions=Array.from({length:32},(_,seed)=>generate({skillId:id,tier,variant,seed}));
  const fixed=independentAnswer(questions[0]);
  assert.ok(questions.filter(q=>check(q,fixed).correct).length<questions.length/2,`${tier} ${variant}`);
  assert.ok(new Set(questions.map(q=>independentAnswer(q))).size>=8,`${tier} ${variant}: gegevens wijzigen antwoorden`);
 }
});
function respond(p,now,{wrong=false,help=false}={}){
 const q=generate(p.question());if(q.data.scale)p.representation('sequential');if(help){p.hint();p.hint();p.hint();}
 const raw=q.skillId===id?independentAnswer(q):q.answer.value;
 return p.submit(q.questionId,wrong?'onjuist':raw,now);
}
function walk(p,count,now=1000){
 for(let i=0;i<count;i++){
  if(!p.session||p.session.status!=='active')p.start({skillIds:[id],sessionId:`walk:${now}:${i}`,now:now+i});else p.next(now+i);
  respond(p,now+i);
 }
 return p;
}
test('4K: echte planner bereikt beheersing, bewaart lagere handelingen en vraagt verse G3-herhaling',()=>{
 const p=walk(new Practice(),120),state=p.learner.skills[id];
 assert.equal(state.tier,5);assert.equal(state.mastered,true);assert.equal(signalEvidence(state,defaults,1200).complete,true);
 const first=structuredClone(p.learner.firstMastery[id]);assert.ok(first);
 assert.ok(validateResult(p.summary()));
 const resumed=recover(p.snapshot());assert.equal(resumed.warning,null);assert.deepEqual(resumed.practice.snapshot(),p.snapshot());
 const later=10000+8*day;walk(resumed.practice,120,later);
 const reviewed=resumed.practice.learner.skills[id];assert.equal(reviewed.mastered,true);assert.equal(reviewed.review.status,'passed');assert.ok(reviewed.review.passedAt>=later);
 assert.deepEqual(resumed.practice.learner.firstMastery[id],first);
 assert.ok(reviewed.reviewHistory[0].evidence.some(h=>!h.eligible),'lagere herhaling behoudt eigen moeilijkheidsrelatie');
 assert.ok(validateResult(resumed.practice.summary()));
});
test('4K: lagere consolidatie promoveert niet, gemengde G1-beurten en afbreken blijven behouden',()=>{
 const p=new Practice();p.start({skillIds:[id,'a.mul'],sessionId:'mixed',now:1000});
 const s=p.learner.skills[id];s.tier=5;s.streak=2;p.session.pending=null;p.internal=null;s.signalTurn=3;
 let q=p.next(1001);assert.equal(q.tier,1);assert.equal(p.session.pending.difficultyRelation,'below');
 const r=respond(p,1002);assert.equal(r.adaptation.decision,'continue');assert.equal(s.tier,5);assert.equal(s.streak,0);
 q=p.next(1003);assert.equal(q.skillId,'a.mul');p.abort();const before=structuredClone(p.learner);
 const restored=recover(p.snapshot());assert.equal(restored.warning,null);assert.deepEqual(restored.practice.learner,before);
 assert.equal(restored.practice.session.status,'aborted');assert.ok(validateResult(restored.practice.summary()));
});
test('4K: fout verbeteren, hints, herladen, dubbele indiening en terugval veranderen het eerste antwoord niet',()=>{
 let p=new Practice();p.start({skillIds:[id],sessionId:'first',now:1000});p.representation('visual');p.representation('sequential');
 const q=p.question(),first=respond(p,1001,{wrong:true}),before=p.snapshot();
 assert.equal(first.helped,false);assert.deepEqual(first.features.representations,['visual','sequential']);
 assert.equal(p.retry(q,independentAnswer(generate(q)),1002,'fix').correct,true);assert.equal(p.session.improvements[0].helped,true);
 assert.deepEqual(p.learner,before.learner);assert.deepEqual(p.submit(q.questionId,'anything',1003),first);
 p=recover(p.snapshot()).practice;p.next(1004);const h=respond(p,1005,{help:true});assert.equal(h.helped,true);
 assert.equal(signalEvidence(p.learner.skills[id],defaults,1005).complete,false);
 p=walk(new Practice(),120);const fact=structuredClone(p.learner.firstMastery[id]);
 for(let i=0;i<3;i++){if(p.session.status!=='active')p.start({skillIds:[id],sessionId:`fall:${i}`,now:2000+i});else p.next(2000+i);respond(p,2000+i,{wrong:true});}
 assert.equal(p.learner.skills[id].tier,4);assert.equal(p.learner.skills[id].mastered,false);assert.deepEqual(p.learner.firstMastery[id],fact);
});
test('4K: alle bestaande vaardigheden behouden de onafhankelijk vóór wijziging vastgelegde G1/G2/G3-beslissingen',()=>{
 const fixture=JSON.parse(readFileSync(new URL('./legacy-decisions.json',import.meta.url)));assert.equal(fixture.traces.length,180);
 for(const trace of fixture.traces){
  const learner=newLearner(),decisions=[];
  for(let i=0;i<90;i++){
   const s=skillState(learner,trace.skillId),q=generate({skillId:trace.skillId,tier:s.tier,variant:skills[trace.skillId].variants[(s.nextVariant||0)%skills[trace.skillId].variants.length],seed:i+1,questionId:`baseline:${i}`,generatorVersion:'2.8.0'});
   const helped=trace.profile==='helped'&&i%4===0,correct=trace.profile==='relearn'?!(i>=25&&i<34):trace.profile==='helped'?i%7!==0:true;
   decisions.push(record(learner,q,{correct,candidate:null},helped,1000+i*7200000,defaults));
  }
  assert.equal(createHash('sha256').update(JSON.stringify({learner,decisions})).digest('hex'),trace.sha256,trace.skillId+' '+trace.profile);
 }
});

test('4K: volledige bevroren 2.8.0-vraagmodellen en sessies (volledig)',async()=>{await import('../bouwronde4f/controleer-280.mjs');});
