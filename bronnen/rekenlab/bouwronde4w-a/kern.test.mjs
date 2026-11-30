import test from 'node:test';
import assert from 'node:assert/strict';
import {productStrategy,divisionMeaning,assessProduct,assessDivision} from './kern.mjs';

test('4W-A 012: twee geldige, verschillende ontledingen bij 5 tiers en 128 seeds',()=>{
 for(let tier=1;tier<=5;tier++)for(let seed=0;seed<128;seed++){
  const q=productStrategy({tier,seed}),again=productStrategy({tier,seed});
  assert.deepEqual(q,again);
  assert.equal(q.choices.length,2);
  assert.notDeepEqual(q.choices[0].parts,q.choices[1].parts);
  for(const choice of q.choices){
   assert.equal(choice.parts.reduce((a,b)=>a+b,0),q.factors.a);
   const answer={choice:choice.code,parts:choice.parts,products:choice.parts.map(n=>n*q.factors.b),total:q.factors.a*q.factors.b};
   assert.equal(assessProduct(q,answer).correct,true);
   assert.equal(assessProduct(q,answer).primaryEvidenceEligible,false);
   for(const field of ['choice','parts','products','total']){
    const wrong={...answer};
    if(field==='choice')wrong.choice=9;
    if(field==='parts')wrong.parts=[...answer.parts.slice(0,-1),-1];
    if(field==='products')wrong.products=[...answer.products.slice(0,-1),-1];
    if(field==='total')wrong.total=-1;
    assert.equal(assessProduct(q,wrong).correct,false,field);
   }
  }
 }
});

test('4W-A 013: beide deelsituaties, rol, teller en tegenvoorbeelden',()=>{
 for(let tier=1;tier<=5;tier++)for(let seed=0;seed<128;seed++){
  for(const variant of ['verdelen','groeperen']){
   const q=divisionMeaning({tier,seed,variant}),again=divisionMeaning({tier,seed,variant});
   assert.deepEqual(q,again);
   const e=q.expected;
   assert.equal(e.total%e.given,0);
   assert.equal(e.given*e.quotient,e.total);
   assert.equal(e.role,variant==='verdelen'?'aantal per groep':'aantal groepen');
   const correct={...e};
   assert.equal(assessDivision(q,correct).correct,true);
   assert.equal(assessDivision(q,correct).primaryEvidenceEligible,false);
   for(const field of ['role','given','quotient','check']){
    const wrong={...correct,[field]:field==='role'?'aantal in het totaal':-1};
    assert.equal(assessDivision(q,wrong).correct,false,field);
   }
  }
 }
});
test('4W-A: ongeldige parameters worden geweigerd',()=>{
 for(const bad of [{tier:0},{tier:6},{tier:1.5},{seed:-1},{seed:2**32}])assert.throws(()=>productStrategy(bad));
 for(const bad of [{tier:0},{tier:6},{seed:-1},{variant:'rest'}])assert.throws(()=>divisionMeaning(bad));
});
