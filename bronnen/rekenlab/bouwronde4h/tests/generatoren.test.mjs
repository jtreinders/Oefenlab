import test from 'node:test';import assert from 'node:assert/strict';
import {generate,publicQuestion,feedback,variantsByTier} from '../index.mjs';import {solve} from './orakel.mjs';
function matrix(dimensions,seeds){
 for(let tier=1;tier<=5;tier++)for(const variant of variantsByTier[tier-1])for(const structure of dimensions)for(const seed of seeds){
  const args={tier,variant,structure,seed},q=generate(args),p=publicQuestion(q),answer=solve(p);assert.deepEqual(q,generate(args));assert.ok(feedback(q,answer).correct,JSON.stringify(args));assert.equal(feedback(q,answer).primaryEvidenceEligible,false);
  for(const field of p.fields){const wrong={...answer,[field.id]:field.kind==='number'?'999999':answer[field.id]==='ja'?'nee':'ja'};assert.equal(feedback(q,wrong).correct,false,field.id);}
  assert.equal('expected' in p,false);assert.equal('solution' in p,false);assert.equal('hints' in p,false);
 }
}
test('4H: korte onafhankelijke rekenproef',()=>matrix(['lengte'],[17]));
test('4H: alle dimensies en grensseeds (volledig)',()=>matrix(['lengte','massa','inhoud'],[0,2,5,17,271,0xffffffff]));
test('4H: instructies, grenzen, verschilgevallen en instrumentrang wisselen inhoudelijk',()=>{
 const outcomes=new Set(),ranks=new Set();let equality=false,half=false;
 for(let seed=0;seed<100;seed++){
  const q=generate({tier:5,variant:'verschil',seed});outcomes.add(Math.sign(Number(q.expected.low.replace(',','.'))));
  const tools=generate({tier:5,variant:'foutbudget',seed});ranks.add(tools.data.instruments.tools.filter(x=>tools.expected[x.id+'range']==='ja'&&tools.expected[x.id+'budget']==='ja').map(x=>x.id).join(''));
  const round=generate({tier:2,seed});assert.doesNotMatch(round.instruction,/Rond niet af/);const x=round.data.round;half ||= (Number(x.raw.replace(',','.'))-Number(x.offset.replace(',','.')))/Number(x.step.replace(',','.'))%1===0.5;
  const t=tools.data.instruments;for(const x of t.tools)equality ||= Number(x.step.replace(',','.'))+2*Number(x.error.replace(',','.'))===Number(t.budget.replace(',','.'));
 }
 assert.deepEqual([...outcomes].sort(),[-1,0,1]);assert.ok(ranks.size>=5);assert.ok(half);assert.ok(equality);
});
test('4H: compound antwoord voorkomt beslissing zonder berekening',()=>{
 for(const [tier,variant]of [[3,'toetswaarde'],[4,'combineren'],[5,'verschil'],[5,'foutbudget']]){const q=generate({tier,variant});const only=Object.fromEntries(q.fields.filter(f=>f.kind==='decision').map(f=>[f.id,q.expected[f.id]]));assert.equal(feedback(q,only).correct,false);}
 assert.throws(()=>generate({tier:5,variant:'wijzer'}));assert.throws(()=>generate({seed:-1}));assert.equal(feedback(generate(),null).correct,false);
});
