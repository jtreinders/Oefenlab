import {calibratedVersion} from '../../../site/wiskunde/rekenlab/versions.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {skills,v219CoveragePolicies,v219SkillDefinitions,defaults,v211Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {coverageSatisfied} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {signalEvidence} from '../../../site/wiskunde/rekenlab/evidence.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {oracle as decimal} from '../bouwronde2c/orakel.mjs';
import {oracle as percent} from '../bouwronde4c/tests/orakel.mjs';
import {solve} from './orakel.mjs';

const ids=['rk.g.024','rk.g.054'];
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url)));
const restore=snapshot=>{
 const restored=recover(structuredClone(snapshot));
 assert.equal(restored.warning,null);
 return restored.practice;
};

test('4N bewaart 74 definities, policies en de gerichte historische beoordelingen en sessies',()=>{
 const baseline=read('./registry-2110.json');
 const [fixture]=read('./v211-baseline.json').fixtures;
 assert.ok(calibratedVersion(generatorVersion));
 assert.equal(Object.keys(skills).length,169);
 assert.deepEqual(v211Variants,fixture.cohort);
 for(const [id,skill] of Object.entries(baseline.skills)){
  assert.deepEqual(v219SkillDefinitions[id],skill);
  assert.deepEqual(v219CoveragePolicies[id],baseline.coveragePolicies[id]);
 }
 for(const id of ids)assert.throws(()=>generate({skillId:id,generatorVersion:fixture.version}));
 for(const item of fixture.notationCases){
  const q=generate(item.parameters);
  assert.deepEqual(q,item.question);
  assert.deepEqual(item.inputs.map(input=>check(q,input)),item.outcomes);
  const p=restore(item.snapshot);
  const question=p.question(1000);
  assert.deepEqual(p.next(1000),item.publicQuestion);
  assert.equal(question.questionId,item.publicQuestion.questionId);
  assert.deepEqual(p.session.pending,item.snapshot.session.pending);
  assert.deepEqual(p.submit(question.questionId,item.inputs[0],1001),item.submission);
  assert.deepEqual(p.snapshot(),item.after);
  assert.deepEqual(p.summary(),item.summary);
  assert.throws(()=>validateResult(p.summary()),/nog actief/);
 }
});

test('4N: alle 422.500 vraagmodellen en 74 bevroren sessies (volledig)',async()=>{
 await import('./controleer-2110.mjs');
});

test('4N exacte waarde en decimale notatie worden afzonderlijk beoordeeld',()=>{
 const g=generate({skillId:'rk.g.043',tier:1,variant:'to-decimal',seed:7});
 const v=generate({skillId:'rk.v.010',tier:1,variant:'aanvullen',seed:7});
 for(const raw of ['8/10','4/5']){
  const r=check(g,raw);
  assert.equal(r.numericCorrect,true);
  assert.equal(r.notationCorrect,false);
  assert.equal(r.correct,false);
  assert.match(r.feedback,/Je waarde klopt.*kommagetal/);
 }
 for(const raw of ['0,8','0.8','0,80'])assert.ok(check(g,raw).correct);
 assert.equal(check(g,'0,08').numericCorrect,false);
 assert.match(check(g,'0,08').feedback,/exact|plaats van de komma/);
 assert.match(check(g,'ongeldig').feedback,/Gebruik cijfers en een komma of punt/);
 for(const raw of ['1/2;0,5;2;4;50','2/4;0.5;2;4;50'])assert.ok(check(v,raw).correct);
 const bad=check(v,'1/2;1/2;2;4;50');
 assert.equal(bad.numericCorrect,true);
 assert.equal(bad.notationCorrect,false);
 assert.deepEqual(bad.components,{v0:true,v1:false,v2:true,v3:true,v4:true});
 assert.match(bad.feedback,/Controleer Kommagetal.*Je waarde klopt/);
 assert.equal(check(v,'1/2;;2;4;50').correct,false);
 assert.equal(check(v,'1/2;0.5;2;4;0,5').components.v4,false);
 const rounded=Array.from({length:60},(_,seed)=>generate({skillId:g.skillId,tier:1,variant:'approximate',seed})).find(q=>q.prompt.startsWith('Benader 1/3 '));
 assert.match(rounded.prompt,/Rond af op 2 decimalen/);
 for(const raw of ['0,33','0.33','0,330'])assert.match(check(rounded,raw).feedback,/bij benadering/);
 assert.match(check(rounded,'0,333').feedback,/gevraagde benadering/);
 for(const raw of ['1/3','33/100','0,333','0,3'])assert.equal(check(rounded,raw).correct,false);
 for(const id of [g.skillId,v.skillId])for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants){
  const q=generate({skillId:id,tier,variant,seed:7}),p=publicQuestion(q);
  assert.ok(check(q,id===g.skillId?decimal(p):percent(p)).correct,p.prompt);
 }
 for(const [q,wrong,good] of [[g,'4/5','0.8'],[v,'1/2;1/2;2;4;50','1/2;0,5;2;4;50']]){
  const p=new Practice();
  p.start({skillIds:[q.skillId],sessionId:q.skillId,seed:7,now:1000});
  Object.assign(p.session.pending,{seed:7,variant:q.variant});
  p.internal=null;
  const publicView=p.question(1000);
  assert.equal(p.submit(publicView.questionId,wrong,1001).correct,false);
  const original=p.snapshot();
  assert.equal(p.retry(publicView,good,1002).correct,true);
  assert.deepEqual(p.learner,original.learner);
  assert.deepEqual(p.session.results,original.session.results);
 }
});

for(const id of ids)test(`4N ${id}: zichtbaar orakel, afgeschermde oplossingen en ieder verplicht veld`,()=>{
 let unequalCases=0;
 for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants)for(let seed=0;seed<32;seed++){
  const q=generate({skillId:id,tier,variant,seed}),view=publicQuestion(q),values=solve(view);
  assert.ok(check(q,values.join(';')).correct,view.prompt+' '+values.join(';'));
  assert.equal(q.answer.hints.length,3);
  assert.equal(new Set(q.answer.hints).size,3);
  for(const key of ['answer','patterns','features','hint','hints','explanation'])assert.equal(key in view,false);
  for(const field of view.data.fields)assert.ok(Object.keys(field).every(key=>['id','label','feedback','showWhen'].includes(key)));
  for(let i=0;i<values.length;i++){
   if(!values[i])continue;
   const plausible=values[i].includes('/')?'1/20':String(Number(values[i])===1?2:Number(values[i])-1);
   for(const wrong of ['', 'ongeldig', plausible]){
    const altered=[...values];
    altered[i]=wrong;
    const result=check(q,altered.join(';'));
    assert.equal(result.correct,false);
    assert.equal(result.components[view.data.fields[i].id],false);
    assert.ok(result.feedback.includes(view.data.fields[i].label));
   }
  }
  if(id==='rk.g.054'){
   assert.equal(check(q,[values[1],values[0],...values.slice(2)].join(';')).correct,false);
  }else if(values[1]==='2'){
   unequalCases++;
   assert.deepEqual(values.slice(2,5),['','','1']);
  }
 }
 if(id==='rk.g.024')assert.ok(unequalCases>0);
});

for(const id of ids)test(`4N ${id}: hervatten, G1/G2/G3, terugval en eenmalig beheersingsfeit`,()=>{
 let p=new Practice(),now=1000,serial=0;
 const next=()=>{
  if(p.session?.status==='active')p.next(now);
  else p.start({skillIds:[id],sessionId:`4n-${++serial}`,seed:serial,now});
  return p.question();
 };
 const submit=(q,answer=solve(q).join(';'))=>p.submit(q.questionId,answer,++now);
 let q=next();
 assert.ok(p.hint());
 p=restore(p.snapshot());
 assert.deepEqual(p.question(),q);
 assert.ok(p.hint());
 const first=submit(q,'');
 assert.equal(first.helped,true);
 const before=p.snapshot();
 assert.ok(p.retry(q,solve(q).join(';'),++now).correct);
 assert.deepEqual(p.learner,before.learner);
 assert.deepEqual(p.session.results,before.session.results);
 const state=()=>p.learner.skills[id];
 assert.equal(signalEvidence(state(),defaults,now).complete,false);
 const tiers=new Set();
 for(let i=0;i<75;i++){q=next();tiers.add(q.tier);assert.ok(submit(q).correct);}
 assert.deepEqual([...tiers].sort(),[1,2,3,4,5]);
 assert.ok(state().mastered);
 assert.equal(coverageSatisfied({...state(),history:state().history.map(h=>({...h,tier:4}))},defaults),false);
 const fact=structuredClone(p.learner.firstMastery);
 assert.deepEqual(Object.keys(fact),[id]);
 for(let i=0;i<3;i++)submit(next(),'');
 assert.equal(state().tier,4);
 assert.equal(state().mastered,false);
 p=restore(p.snapshot());
 for(let i=0;i<60;i++)submit(next());
 assert.ok(state().mastered);
 assert.deepEqual(p.learner.firstMastery,fact);
 q=next();
 now+=8*86400000;
 assert.ok(submit(q).correct);
 const review=state().review;
 assert.equal(review.status,'pending');
 assert.equal(signalEvidence(state(),defaults,now,review.startedAt).complete,false);
 for(let i=0;i<12;i++){
  q=next();
  p.session.pending.reviewId='onjuiste-herhaling';
  submit(q);
 }
 assert.equal(state().review.status,'pending');
 for(let i=0;i<35;i++)assert.ok(submit(next()).correct);
 assert.equal(state().review.status,'passed');
 assert.deepEqual(p.learner.firstMastery,fact);
 while(p.session.status==='active')assert.ok(submit(next()).correct);
 assert.ok(validateResult(p.summary()));
});
