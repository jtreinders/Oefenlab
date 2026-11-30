import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {generate,publicQuestion,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {skills,v219CoveragePolicies,v219SkillDefinitions,defaults,v212Variants,v213Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {coverageSatisfied,skillState} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {signalEvidence} from '../../../site/wiskunde/rekenlab/evidence.mjs';
import {validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {solve,lineModel} from './orakel.mjs';

const ids=['rk.g.025','rk.v.008'];
const restore=snapshot=>{
 const result=recover(structuredClone(snapshot));
 assert.equal(result.warning,null);
 return result.practice;
};

test('4O activeert precies twee IDs en bewaart de 2.12.0-definities, policies en notatiebeoordelingen',()=>{
 const baseline=JSON.parse(readFileSync(new URL('./v212-baseline.json',import.meta.url)));
 const [fixture]=baseline.fixtures;
 assert.equal(generate({skillId:ids[0],generatorVersion:'2.13.0'}).generatorVersion,'2.13.0');
 assert.equal(Object.keys(v213Variants).length,78);
 assert.equal(Object.keys(v212Variants).length,76);
 assert.deepEqual(v212Variants,fixture.cohort);
 assert.deepEqual(Object.keys(v213Variants).filter(id=>!(id in v212Variants)),ids);
 for(const [id,definition] of Object.entries(baseline.skills)){
  assert.deepEqual(v219SkillDefinitions[id],definition);
  assert.deepEqual(v219CoveragePolicies[id],baseline.coveragePolicies[id]);
 }
 for(const skillId of ids)for(const version of ['1.0.0','2.11.0','2.12.0'])assert.throws(()=>generate({skillId,generatorVersion:version}));
 for(const item of fixture.notationCases){
  const q=generate(item.parameters);
  assert.deepEqual(q,item.question);
  assert.deepEqual(item.inputs.map(value=>check(q,value)),item.outcomes);
  assert.deepEqual(item.inputs.map(value=>check(generate({...item.parameters,generatorVersion}),value)),item.outcomes);
  const practice=restore(item.snapshot);
  assert.deepEqual(practice.next(1000),item.publicQuestion);
  assert.deepEqual(practice.submit(item.publicQuestion.questionId,item.inputs[0],1001),item.submission);
  assert.deepEqual(practice.snapshot(),item.after);
  assert.deepEqual(practice.summary(),item.summary);
 }
});

test('4O historie: complete v2.12.0-volumesteekproef en hervatting per vaardigheid (volledig)',async()=>{
 await import('./controleer-2120.mjs');
});

const expectedFields={
 'rk.g.025':{
  plaatsen:Array(5).fill(['position']),
  ijken:[['position','step'],['position','step'],...Array(3).fill(['position','step','equivalent'])]
 },
 'rk.v.008':{
  toepassen:[...Array(2).fill(['end','direction']),...Array(3).fill(['end','direction','assessment'])],
  bepalen:[['factor'],['factor','difference'],['inverse'],['factor','difference'],['factor','inverse']]
 }
};

for(const skillId of ids)for(const variant of skills[skillId].variants)for(let tier=1;tier<=5;tier++){
 test(`4O orakel ${skillId} T${tier} ${variant}`,()=>{
  const contents=new Set(),signs=new Set();
  for(let seed=0;seed<16;seed++){
   const q=generate({skillId,variant,tier,seed}),view=publicQuestion(q),fields=view.data.fields;
   const correct=solve(view);
   assert.deepEqual(fields.map(field=>field.id),expectedFields[skillId][variant][tier-1]);
   assert.ok(check(q,correct.join(';')).correct,view.prompt);
   for(const key of ['answer','patterns','features','hint','hints','explanation'])assert.equal(key in view,false);
   assert.equal(new Set(q.answer.hints).size,3);
   contents.add(q.features.contentKey);
   for(const [i,field] of fields.entries()){
    assert.equal('value' in field,false);
    const wrong=field.options?field.options.find(option=>option.value!==correct[i]).value:field.id==='position'?String(Number(correct[i])+1):'99';
    for(const value of ['', 'ongeldig', wrong]){
     const given=[...correct];
     given[i]=value;
     const result=check(q,given.join(';'));
     assert.equal(result.correct,false,view.prompt+' '+given.join(';'));
     assert.equal(result.components[field.id],false);
     assert.ok(result.feedback.toLowerCase().includes(field.label.toLowerCase()));
    }
   }
   assert.equal(check(q,correct.join(';')+';0').correct,false);
   if(skillId===ids[0]){
    const {labels,intervals,marker}=view.data.placementLine;
    const {tick,grid,target}=lineModel(view);
    assert.equal(marker,null);
    assert.ok(tick>0&&tick<intervals);
    assert.equal(labels[0]==='0',tier<3);
    if(tier===1)assert.ok(target[0]<target[1]);
    if(tier===2)assert.ok(target[0]>target[1]);
    if(tier===5)assert.equal(grid.at(-1)[0]*grid[0][1]-grid[0][0]*grid.at(-1)[1],2n*grid[0][1]*grid.at(-1)[1]);
    for(const misplaced of [tick-1,tick+1,-1,intervals+1,`${tick}.5`]){
     assert.equal(check(q,[misplaced,...correct.slice(1)].join(';')).components.position,false);
    }
    if(variant==='ijken'){
     const wrongUnit=[...correct];
     wrongUnit[1]='1';
     assert.equal(check(q,wrongUnit.join(';')).components.step,false);
    }
   }else if(variant==='toepassen'){
    signs.add(correct[1]);
   }else if(tier===3||tier===5){
    const [n,d]=correct.at(-1).split('/');
    assert.notEqual(n,d);
    assert.equal(check(q,[...correct.slice(0,-1),d+'/'+n].join(';')).components.inverse,false);
   }
  }
  assert.ok(contents.size>=4);
  if(skillId===ids[1]&&variant==='toepassen'){
   assert.deepEqual([...signs].sort(),tier<=3?['gelijk','groter','kleiner']:['groter','kleiner']);
  }
 });
}

test('4O schaalfactor 12 → 18 is exact 3/2 of 1,5, verschil is 6 en de terugfactor is 2/3',()=>{
 const variants=Array.from({length:250},(_,seed)=>generate({skillId:ids[1],tier:2,variant:'bepalen',seed}));
 const forward=variants.find(q=>/Beginhoeveelheid 12 .* Eindhoeveelheid 18 /.test(q.prompt));
 assert.ok(forward);
 for(const factor of ['3/2','6/4','1,5','1.50','1 1/2'])assert.equal(check(forward,factor+';6').correct,true);
 for(const factor of ['6','2/3','1.49999','3/0',''])assert.equal(check(forward,factor+';6').components.factor,false);
 assert.match(check(forward,'6;6').feedback,/verschil.*geen schaalfactor/);
 const reverse=Array.from({length:30},(_,seed)=>generate({skillId:ids[1],tier:3,variant:'bepalen',seed})).find(q=>{
  const [a,b]=solve(publicQuestion(q))[0].split('/');
  return a!==b;
 });
 assert.ok(reverse);
 const [answer]=solve(publicQuestion(reverse)),[n,d]=answer.split('/');
 assert.equal(check(reverse,d+'/'+n).correct,false);
 assert.equal(check(reverse,answer).correct,true);
});

test('4O bewijs is gescheiden van herkennen, deel-van en gegeven factoren',()=>{
 const practice=new Practice();
 const start=id=>practice.start({skillIds:[id],seed:10,now:1000});
 const answer=(q,raw)=>practice.submit(q.questionId,raw,1001);
 let q=start('b.recognize');
 answer(q,generate(q).answer.value);
 q=start('b.quantity');
 answer(q,generate(q).answer.value);
 for(const id of ids)assert.equal(practice.learner.skills[id],undefined);
 for(let i=0;i<15;i++){
  q=start(ids[1]);
  Object.assign(practice.session.pending,{tier:3,variant:'toepassen',seed:i});
  practice.internal=null;q=practice.question();
  assert.ok(answer(q,solve(q).join(';')).correct);
 }
 const state=practice.learner.skills[ids[1]],evidence=signalEvidence(state,defaults,1001);
 assert.equal(evidence.counts.bepalen,0);
 assert.equal(evidence.counts.omkeren,0);
 assert.equal(coverageSatisfied(state),false);
});

for(const id of ids)test(`4O ${id} eerste antwoord, herstel, G1/G2/G3 en resultaatcontract`,()=>{
 let practice=new Practice(),now=1000,serial=0;
 const next=()=>practice.session?.status==='active'?practice.next(now):
  practice.start({skillIds:[id],sessionId:`4o-${++serial}`,seed:serial,now});
 const submit=(q,value=solve(q).join(';'))=>practice.submit(q.questionId,value,++now);
 let q=next();
 const firstHint=practice.hint();
 practice=restore(practice.snapshot());
 assert.deepEqual(practice.next(now),q);
 assert.equal(practice.session.pending.helped,true);
 assert.equal(practice.session.pending.hintLevel,1);
 assert.notEqual(practice.hint(),firstHint);
 const first=submit(q,'');
 assert.equal(first.helped,true);
 assert.equal(first.correct,false);
 const before=practice.snapshot();
 assert.equal(practice.retry(q,solve(q).join(';'),++now).correct,true);
 assert.deepEqual(practice.learner,before.learner);
 assert.deepEqual(practice.session.results,before.session.results);
 const state=()=>practice.learner.skills[id];
 assert.equal(signalEvidence(state(),defaults,now).complete,false);
 const seen=new Set();
 for(let i=0;i<70;i++){
  q=next();seen.add(q.tier);
  assert.ok(submit(q).correct);
 }
 assert.deepEqual([...seen].sort(),[1,2,3,4,5]);
 assert.ok(state().mastered);
 const fact=structuredClone(practice.learner.firstMastery);
 assert.deepEqual(Object.keys(fact),[id]);
 for(let i=0;i<3;i++)assert.equal(submit(next(),'').correct,false);
 assert.equal(state().tier,4);
 assert.equal(state().mastered,false);
 practice=restore(practice.snapshot());
 for(let i=0;i<45;i++)assert.ok(submit(next()).correct);
 assert.ok(state().mastered);
 assert.deepEqual(practice.learner.firstMastery,fact);
 q=next();now+=8*86400000;
 assert.ok(submit(q).correct);
 const review=state().review;
 assert.equal(review.status,'pending');
 for(let i=0;i<12;i++){
  q=next();
  practice.session.pending.reviewId='oude-uitgifte';
  submit(q);
 }
 assert.equal(state().review.status,'pending');
 for(let i=0;i<35;i++)assert.ok(submit(next()).correct);
 assert.equal(state().review.status,'passed');
 assert.deepEqual(practice.learner.firstMastery,fact);
 while(practice.session.status==='active')assert.ok(submit(next()).correct);
 assert.ok(validateResult(practice.summary()));

 const support=new Practice();
 skillState(support.learner,id).tier=3;
 let guided=support.start({skillIds:[id],mode:'support',seed:87,now});
 for(let i=0;i<2;i++){
  assert.equal(guided.tier,2);
  assert.equal(support.submit(guided.questionId,solve(guided).join(';'),++now).difficultyRelation,'below');
  guided=support.next(now);
 }
 assert.equal(guided.tier,3);
 assert.equal(support.submit(guided.questionId,solve(guided).join(';'),++now).difficultyRelation,'appropriate');
});
