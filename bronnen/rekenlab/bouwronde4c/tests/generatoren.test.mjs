import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,skills,coverageKeys,publicQuestion,feedback,hint,existingMappings} from '../index.mjs';
import {oracle,same as equivalent,fraction as frac} from './orakel.mjs';
import {generate as existing} from '../../../../site/wiskunde/rekenlab/generators.mjs';
import {skills as active,v212Variants} from '../../../../site/wiskunde/rekenlab/skills.mjs';
const N=Number(process.env.REKENLAB_4C_N||2000);
const totals={questions:0,patterns:0,choices:0,reproductions:0,contextSwitches:0},reached=new Set();
for(const [id,meta] of Object.entries(skills))for(let tier=1;tier<=5;tier++)for(const variant of meta.variants)for(const structure of meta.structures)test(`${id} tier ${tier} ${variant} ${structure}: ${N} seeds`,()=>{
 for(let seed=0;seed<N;seed++){
  const params={skillId:id,tier,variant,structure,seed},q=generate(params),pub=publicQuestion(q),raw=oracle(pub);
  totals.questions++;reached.add(`${id}:${tier}:${q.features.coverageKey}`);
  assert.deepEqual(generate(params),q);totals.reproductions++;
  assert.equal(feedback(q,raw).correct,true,JSON.stringify({params,p:q.prompt,raw}));
  for(const pattern of [...q.patterns,...(q.answer.misconceptions||[])]){
   totals.patterns++;const f=feedback(q,pattern.values?pattern.values.join(';'):pattern.value);
   assert.equal(f.correct,false);assert.equal(f.candidate,pattern.code);assert.ok(f.feedback.includes(q.feedbackPatterns[pattern.code]));
  }
  if(q.data.options){
   assert.equal(new Set(q.data.options.map(o=>o.label)).size,q.data.options.length);
   for(const o of q.data.options){totals.choices++;assert.equal(feedback(q,o.value).correct,o.value===raw);}
  }else{
   const xs=raw.split(';');
   assert.ok(xs.every((x,i)=>equivalent(x,q.answer.values?.[i]??q.answer.value)));
   const expanded=xs.map(x=>{const [n,d]=frac(x);return `${n*7n}/${d*7n}`;}).join(';');assert.ok(feedback(q,expanded).correct);
   assert.equal(feedback(q,xs.map(x=>{const [n,d]=frac(x);return `${n+d}/${d}`;}).join(';')).correct,false);
   if(xs.length>1)assert.equal(feedback(q,xs[0]).correct,false);
  }
  if(id==='rk.v.007'){
   const part=q.prompt.match(/Dat deel is ([\d/]+)/)[1];
   assert.equal(feedback(q,variant==='geheel'?part:`${part};0`).correct,false);
  }
  assert.deepEqual(Object.keys(pub).sort(),['questionId','prompt','presentation','data','answerForm','answerInstruction'].sort());
  assert.ok(!/answer|correct|explanation|misconception|coverageKey|contentKey/.test(JSON.stringify(pub.data)));
  assert.equal(q.hints.length,3);assert.equal(new Set(q.hints).size,3);for(let h=1;h<=3;h++)assert.equal(hint(q,h),q.hints[h-1]);
  assert.ok(q.answer.explanation.length>40);assert.ok(!/undefined|NaN|Infinity/.test(q.prompt));
  assert.deepEqual(q.features.evidenceSkills,[id]);assert.deepEqual(q.features.prerequisiteSkills,[]);assert.ok(coverageKeys[id].includes(q.features.coverageKey));
  const alternate=generate({...params,context:1-seed%2});totals.contextSwitches++;
  assert.equal(alternate.features.contentKey,q.features.contentKey);assert.equal(alternate.features.coverageKey,q.features.coverageKey);assert.notEqual(alternate.prompt,q.prompt);assert.equal(oracle(publicQuestion(alternate)),raw);
 }
});
test('bereikbaarheid zonder geforceerde structuur, per tier en variant',()=>{
 for(const [id,m] of Object.entries(skills))for(let tier=1;tier<=5;tier++)for(const variant of m.variants){
  const seen=new Set();for(let seed=0;seed<2000;seed++)seen.add(generate({skillId:id,tier,variant,seed}).features.coverageKey);
  const allowed=m.structures.filter(s=>!(id==='rk.v.007'&&tier>=4&&s==='aantal')).map(s=>`${variant}:${s}`);
  assert.deepEqual([...seen].sort(),allowed.sort());
 }
});
test('parameters, mapping en expliciete integratiegrens',()=>{
 assert.deepEqual(existingMappings,{});
 for(const id of Object.keys(skills)){
  assert.equal(Object.hasOwn(active,id),true);
  assert.deepEqual(active[id].variants,skills[id].variants);
  for(const seed of [0,4294967295]){const q=generate({skillId:id,seed});assert.ok(feedback(q,oracle(publicQuestion(q))).correct);}
  for(const bad of [{tier:0},{tier:6},{tier:1.1},{seed:-1},{seed:1.5},{seed:4294967296},{seed:NaN},{variant:'x'},{context:2},{structure:'x'}])assert.throws(()=>generate({skillId:id,...bad}));
 }
 assert.throws(()=>generate({skillId:'rk.v.008'}));assert.throws(()=>hint({},0));
});

test('dekking en telling',()=>{
 assert.equal(reached.size,130);assert.equal(totals.questions,130*N);
 console.log(JSON.stringify({...totals,coverageCombinations:reached.size}));
});
test('primaire denkhandeling, foutieve componenten en domeingrenzen',()=>{
 for(const id of Object.keys(skills))for(let tier=1;tier<=5;tier++)for(let seed=0;seed<100;seed++){
  const q=generate({skillId:id,tier,seed}),raw=oracle(publicQuestion(q));
  assert.equal(feedback(q,'').correct,false);
  if(q.answer.kind==='sequence'){
   const xs=raw.split(';');for(let i=0;i<xs.length;i++){const bad=[...xs],[n,d]=frac(bad[i]);bad[i]=`${n+d}/${d}`;assert.equal(feedback(q,bad.join(';')).correct,false);}
  }
  if(id==='rk.v.010')assert.match(q.prompt,/deel:geheel|deel:overig/);
  if(id==='rk.v.011')assert.match(q.prompt,/Dat is 100%/);
  if(id==='rk.v.012')assert.match(q.prompt,/te vergelijken deel/);
  if(id==='rk.v.013'){
   assert.match(q.prompt,/onbekende referentievoorraad/);
   const xs=(q.answer.values??[]);if(xs.length&&q.prompt.includes('euro'))for(const x of xs){const [n,d]=frac(x);assert.equal(n*100n%d,0n);}
  }
 }
 // Bestaande overlapdoelen houden hun eigen primaire bewijs-ID.
 for(const id of ['rk.g.043','b.quantity','rk.v.001','rk.v.003','rk.v.007']){
  const q=existing({skillId:id,tier:3,seed:19});assert.equal(q.skillId,id);
 }
 assert.equal(Object.hasOwn(v212Variants,'rk.v.008'),false);
});
