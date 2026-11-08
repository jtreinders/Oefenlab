import test from 'node:test';import assert from 'node:assert/strict';
import {generate,publicQuestion,feedback,variantsByTier} from '../index.mjs';import {solve} from './orakel.mjs';
import {scaleStops} from '../schaalgegevens.mjs';
test('4H: seriële schaal behoudt labels en wijzer zonder berekend antwoord',()=>{
 for(const variant of variantsByTier[0])for(const seed of [0,1,17,271]){
  const q=generate({tier:1,variant,seed}),s=q.data.scale,stops=scaleStops(s);
  assert.equal(stops.length,s.count+1);
  assert.equal(stops.filter(x=>x.pointer).length,1);
  assert.deepEqual(stops.map((x,i)=>x.label===null?null:i).filter(x=>x!==null),[0,s.count/2,s.count]);
  assert.equal(stops[0].label,s.start);assert.equal(stops.at(-1).label,s.end);
  assert.equal(stops[s.mark].pointer,true);assert.equal(stops[s.mark].label,null);
  assert.ok(stops.every(x=>Object.keys(x).join(',')==='label,pointer'));
  // Onafhankelijke reconstructie uit de aangeboden streepjes, zonder expected.
  const number=x=>Number(x.replace(',','.'));
  const step=(number(stops.at(-1).label)-number(stops[0].label))/(stops.length-1);
  const value=number(stops[0].label)+stops.findIndex(x=>x.pointer)*step;
  assert.equal(feedback(q,{step:String(Math.round(step*1000)/1000),value:String(Math.round(value*1000)/1000)}).correct,true);
  assert.equal(q.features.primaryEvidenceEligible,false);
 }
});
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
