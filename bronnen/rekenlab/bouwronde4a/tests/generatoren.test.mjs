import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,skills,coverageKeys,publicQuestion,feedback} from '../index.mjs';
import {oracle} from './orakel.mjs';
const N=Number(process.env.VERHOUDING_N||2000);
const totals={questions:0,patterns:0,misconceptions:0,choices:0},reached=new Set();
for(const [id,meta] of Object.entries(skills))for(let tier=1;tier<=5;tier++)for(const variant of meta.variants)test(`${id} tier ${tier} ${variant}: ${N} seeds`,()=>{
 const coverage=new Set();
 for(let seed=0;seed<N;seed++){
  const params={skillId:id,tier,variant,seed},q=generate(params),raw=oracle(q);
  totals.questions++;reached.add(`${id}:${q.features.coverageKey}`);
  assert.deepEqual(generate(params),q);
  assert.equal(feedback(q,raw).correct,true,JSON.stringify({params,p:q.prompt,raw}));
  for(const pattern of q.patterns){totals.patterns++;const result=feedback(q,pattern.value);assert.equal(result.correct,false);assert.equal(result.candidate,pattern.code);assert.ok(result.feedback.length>15);}
  if(id==='rk.v.001'&&variant==='referentie'&&tier<4)assert.ok(!q.data.options.some(o=>o.label==='de rode en blauwe samen'));
  if(q.data.options){assert.equal(new Set(q.data.options.map(o=>o.label)).size,q.data.options.length);for(const o of q.data.options){totals.choices++;assert.equal(feedback(q,o.value).correct,o.value===raw);}}
  for(const m of q.answer.misconceptions||[]){totals.misconceptions++;const f=feedback(q,q.answer.kind==='table'?m.values:m.values.join(';'));assert.equal(f.correct,false);assert.equal(f.candidate,m.code);}
  if(id==='rk.v.004'){assert.equal(feedback(q,raw.split(';')[1]).correct,false);assert.equal(feedback(q,`0;${raw.split(';')[1]}`).correct,false);}
  assert.equal(q.hints.length,3);assert.equal(new Set(q.hints).size,3);assert.ok(q.answer.explanation.length>30);
  assert.ok(!/undefined|NaN|Infinity|\.\d/.test(q.prompt));
  const pub=publicQuestion(q);assert.ok(!('answer'in pub));assert.ok(!('patterns'in pub));assert.ok(!('feedbackPatterns'in pub));
  assert.deepEqual(q.features.evidenceSkills,[id]);assert.ok(coverageKeys[id].includes(q.features.coverageKey));coverage.add(q.features.coverageKey);
  const alternate=generate({...params,context:1-seed%2});assert.equal(alternate.features.contentKey,q.features.contentKey);assert.notEqual(alternate.prompt,q.prompt);assert.deepEqual(oracle(alternate),raw);
 }
 assert.equal(coverage.size,1);
});
test('parameters en seedgrenzen',()=>{for(const id of Object.keys(skills)){for(const seed of [0,4294967295])assert.ok(feedback(generate({skillId:id,seed}),oracle(generate({skillId:id,seed}))).correct);for(const seed of [-1,1.5,4294967296,NaN])assert.throws(()=>generate({skillId:id,seed}));}assert.throws(()=>generate({skillId:'rk.v.001',tier:6}));assert.throws(()=>generate({skillId:'rk.v.001',variant:'onbekend'}));});

test('volledige gesloten dekking en werkelijk uitgevoerde aantallen',()=>{
 assert.equal(totals.questions,40*N);
 assert.deepEqual([...reached].sort(),Object.entries(coverageKeys).flatMap(([id,keys])=>keys.map(k=>`${id}:${k}`)).sort());
 console.log('Bouwronde 4A: '+JSON.stringify({...totals,reproductions:totals.questions,contextSwitches:totals.questions,coverageKeys:reached.size}));
});
