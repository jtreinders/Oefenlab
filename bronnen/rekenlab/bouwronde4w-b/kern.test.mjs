import test from 'node:test';
import assert from 'node:assert/strict';
import {additionPlan,assessAddition,decimalAlignment,assessDecimal} from './kern.mjs';

test('4W-B 008: twee verschillende geldige rekenroutes, 5 tiers en 128 seeds',()=>{
 for(let tier=1;tier<=5;tier++)for(let seed=0;seed<128;seed++){
  const q=additionPlan({tier,seed});
  assert.deepEqual(q,additionPlan({tier,seed}));
  assert.notDeepEqual(q.plans[0].steps,q.plans[1].steps);
  for(const plan of q.plans){
   assert.equal(plan.steps.at(-1),q.factors.a+q.factors.b);
   const answer={plan:plan.id,steps:plan.steps,total:q.expectedTotal};
   assert.equal(assessAddition(q,answer).correct,true);
   assert.equal(assessAddition(q,answer).primaryEvidenceEligible,false);
   for(const field of ['plan','steps','total']){
    const wrong={...answer};
    if(field==='plan')wrong.plan='onbekend';
    if(field==='steps')wrong.steps=[...answer.steps.slice(0,-1),-1];
    if(field==='total')wrong.total=-1;
    assert.equal(assessAddition(q,wrong).correct,false,field);
   }
  }
 }
});

test('4W-B 039: komma-uitlijning, beide bewerkingen, 5 tiers en 128 seeds',()=>{
 for(let tier=1;tier<=5;tier++)for(let seed=0;seed<128;seed++)for(const operation of ['optellen','aftrekken']){
  const q=decimalAlignment({tier,seed,operation});
  assert.deepEqual(q,decimalAlignment({tier,seed,operation}));
  assert.ok(q.expected.aDigits.every(Number.isSafeInteger));
  assert.equal(q.expected.aDigits.length,q.expected.bDigits.length);
  assert.equal(q.expected.amount,operation==='optellen'?q.operands.a+q.operands.b:q.operands.a-q.operands.b);
  assert.ok(q.expected.amount>=0);
  const answer={...q.expected};
  assert.equal(assessDecimal(q,answer).correct,true);
  assert.equal(assessDecimal(q,answer).primaryEvidenceEligible,false);
  for(const field of ['aDigits','bDigits','amount']){
   const wrong={...answer};
   if(field==='amount')wrong.amount=-1;
   else wrong[field]=[...wrong[field].slice(0,-1),-1];
   assert.equal(assessDecimal(q,wrong).correct,false,field);
  }
 }
});
test('4W-B: ongeldige parameters weigeren',()=>{
 for(const bad of [{tier:0},{tier:6},{seed:-1},{seed:2**32}]){assert.throws(()=>additionPlan(bad));assert.throws(()=>decimalAlignment(bad));}
 assert.throws(()=>decimalAlignment({operation:'vermenigvuldigen'}));
});
