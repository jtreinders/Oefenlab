import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {skills,measureIds,defaults} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {coverageSatisfied,due} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {solve,answerFromPublic,raw,plus,fraction} from '../bouwronde4e/tests/orakel.mjs';
const version='2.8.0';
for(const id of measureIds)test(`${id}: vijf tiers, alle varianten, onafhankelijke zichtbare rekenopdracht`,()=>{
 let count=0;const structures=new Set();
 for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants){
  const keys=defaults.coveragePolicies[id].allowedStructures.filter(k=>k.startsWith(variant+':')),cells=new Map(keys.map(k=>[k,0]));
  for(let seed=0;seed<5000&&keys.some(k=>cells.get(k)<625);seed++){
  const q=generate({skillId:id,tier,variant,seed,generatorVersion:version}),p=publicQuestion(q),solution=solve(p),answer=answerFromPublic(p,solution);
  assert.ok(cells.has(q.features.coverageKey));
  if(cells.get(q.features.coverageKey)>=625)continue;
  cells.set(q.features.coverageKey,cells.get(q.features.coverageKey)+1);
  assert.equal(check(q,answer).correct,true,`${id} ${tier} ${seed} ${q.prompt}`);
  assert.equal(Object.hasOwn(p,'answer'),false);assert.equal(Object.hasOwn(p,'features'),false);assert.equal(Object.hasOwn(p,'hint'),false);
  assert.equal(Object.hasOwn(p,'measurementEvidence'),false);assert.deepEqual(q.features.evidenceSkills,[id]);
  for(const wrong of q.patterns){const diagnosed=check(q,wrong.value);assert.equal(diagnosed.correct,false);assert.ok(diagnosed.candidate);assert.ok(diagnosed.feedback.length>15);assert.doesNotMatch(diagnosed.feedback,/undefined|NaN/);}
  assert.ok(q.answer.hints.length>=1);structures.add(`${tier}:${q.features.coverageKey}`);
  if(solution.kind==='number'&&!p.data.options){
   assert.ok(p.data.fixedUnit);assert.ok(p.data.unitName);
   assert.equal(check(q,raw(plus(solution.value,fraction(1)))).correct,false);
   assert.equal(check(q,answer+' '+p.data.fixedUnit).correct,false);
   assert.equal(check(q,`${solution.value.n*2n}/${solution.value.d*2n}`).correct,true);
   const decimal=Number(solution.value.n)/Number(solution.value.d);
   if(Number.isSafeInteger(decimal*1e6))for(const value of [String(decimal),String(decimal).replace('.',',')])assert.equal(check(q,value).correct,true);
  }else for(const o of p.data.options)assert.equal(check(q,o.value).correct,o.value===answer);
  count++;
  }
  for(const [key,n] of cells)assert.equal(n,625,`${id} tier ${tier} ${key}: volledige cel ontbreekt`);
 }
 assert.equal(structures.size,5*defaults.coveragePolicies[id].allowedStructures.length);
 console.log(JSON.stringify({id,count,structures:structures.size}));
});
// Gewone start, zonder niveau, variant, seed van een vraag of bewijs te forceren.
function candidateStart(p,id,round,now=1000){
 return p.start({skillIds:[id],sessionId:`candidate-${id}-${round}`,seed:round+101,now});
}
for(const id of measureIds)test(`${id}: natuurlijke planner bereikt G2 zonder niveau of bewijs te forceren`,()=>{
 let p=new Practice();let answered=0;
 for(let round=0;round<20&&!p.learner.firstMastery[id];round++){
  candidateStart(p,id,round);
  while(p.session.status==='active'){
   const q=p.next(1000),answer=answerFromPublic(q);
   const result=p.submit(q.questionId,answer,1000);assert.equal(result.correct,true,q.prompt);answered++;
   assert.equal(p.submit(q.questionId,answer,1000).correct,true); // idempotent eerste antwoord
   const state=recover(p.snapshot());assert.equal(state.warning,null);p=state.practice;
  }
 }
 const s=p.learner.skills[id];assert.ok(p.learner.firstMastery[id],`${id}: geen G2 na ${answered}`);assert.equal(coverageSatisfied(s),true);
 assert.equal(p.learner.firstMastery['a.mul'],undefined);
 assert.deepEqual(Object.keys(p.learner.skills).filter(k=>p.learner.skills[k].history.length),[id]);
 const first=structuredClone(p.learner.firstMastery),at=1000+8*86400000;
 assert.equal(due(s,at,p.config),true);
 for(let round=20;round<25&&due(p.learner.skills[id],at,p.config);round++){
  candidateStart(p,id,round,at);
  while(p.session.status==='active'){
   const q=p.next(at);assert.equal(p.submit(q.questionId,answerFromPublic(q),at).correct,true);
   const restored=recover(p.snapshot());assert.equal(restored.warning,null);p=restored.practice;
  }
 }
 assert.equal(p.learner.skills[id].review.status,'passed');assert.deepEqual(p.learner.firstMastery,first);
 console.log(JSON.stringify({id,answered,tier:s.tier,firstMastery:p.learner.firstMastery[id]}));
});

test('zelfde inhoud in andere taakvariant geeft geen tweede inhoudsbewijs; uitgesloten IDs blijven dicht',()=>{
 for(const id of measureIds)for(let tier=1;tier<=5;tier++)for(let seed=0;seed<50;seed++){
  const qs=skills[id].variants.map(variant=>generate({skillId:id,tier,variant,seed,generatorVersion:version}));
  if(id!=='rk.m.021'||!qs[0].features.coverageKey.endsWith(':eenheden'))assert.equal(new Set(qs.map(q=>q.features.contentKey)).size,1,`${id} ${tier} ${seed}`);
  assert.ok(qs.every(q=>q.features.contentKey.startsWith(id+':')));
 }
 for(const id of ['rk.m.001','rk.m.002'])assert.equal(Object.hasOwn(skills,id),false);
 for(const id of ['rk.m.001','rk.m.002','rk.v.008']){assert.throws(()=>generate({skillId:id,tier:1,seed:1,generatorVersion:version}));}
 assert.throws(()=>generate({skillId:'rk.m.010',generatorVersion:version})); // 2.8.0-cohort blijft bevroren.
 for(const id of measureIds)assert.throws(()=>generate({skillId:id,tier:1,seed:1,generatorVersion:'2.7.0'}));
});
test('primaire structuren zonder verplichte eenheidsrelatie bewijzen geen G2',()=>{
 for(const id of measureIds){
  const policy=defaults.coveragePolicies[id];
  if(!policy.requiredSignals.length)continue;
  const history=Array.from({length:20},(_,i)=>({tier:5,correct:true,helped:false,contentKey:`case-${i}`,coverageKey:policy.allowedStructures[i%policy.allowedStructures.length],coverageSignals:[...policy.requiredSignals]}));
  const state={skillId:id,tier:5,history};assert.equal(coverageSatisfied(state),true);
  for(const signal of policy.requiredSignals){state.history=history.map(h=>({...h,coverageSignals:h.coverageSignals.filter(s=>s!==signal)}));assert.equal(coverageSatisfied(state),false,`${id} ${signal}`);}
 }
});
