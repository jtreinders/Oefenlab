import test from 'node:test';import assert from 'node:assert/strict';import {generate,definitions,publicQuestion,assess} from '../index.mjs';import {solve} from './orakel.mjs';
const ids=Object.keys(definitions);
function matrix(seeds){let cases=0;for(const skillId of ids)for(let tier=1;tier<=5;tier++)for(const variant of definitions[skillId].variants)for(const seed of seeds){
 const args={skillId,tier,variant,seed},q=generate(args),p=publicQuestion(q),answer=solve(p);
 assert.deepEqual(q,generate(args));assert.equal(assess(q,answer).correct,true,JSON.stringify(args));assert.equal(assess(q,answer).primaryEvidenceEligible,false);
 for(const field of q.fields){assert.equal(assess(q,{...answer,[field.id]:''}).correct,false);assert.equal(assess(q,{...answer,[field.id]:field.kind==='choice'?(answer[field.id]==='ja'?'nee':'ja'):'99999999'}).correct,false);}
 for(const key of ['expected','solution','hints'])assert.equal(key in p,false);assert.equal(q.hints.length,3);assert.ok(q.hints.every(x=>typeof x==='string'&&x.length>10));cases++;
 }return cases;}
test('4J: 320 onafhankelijke ankers, determinisme, verplichte velden en bewijsgrenzen',()=>assert.equal(matrix([0,1,17,271]),320));
test('4J: gespreide volumeproef (volledig)',()=>assert.equal(matrix(Array.from({length:100},(_,i)=>Math.imul(i,2654435761)>>>0)),8000));
test('4J: equivalentie, voorgeschreven noemer, rest nul, teken en grensveelvoud',()=>{
 const product=generate({skillId:'rk.g.034',tier:1,variant:'product',seed:17}),a=solve(publicQuestion(product));const [n,d]=a.uitkomst.split('/').map(BigInt);assert.ok(assess(product,{uitkomst:`${n*2n}/${d*2n}`}).correct);
 const conversion=generate({skillId:'rk.g.026',tier:3,variant:'naar-gemengd',seed:0});assert.equal(solve(publicQuestion(conversion)).rest,'0/1');assert.equal(assess(conversion,{...solve(publicQuestion(conversion)),rest:'0/2'}).correct,false);
 const fixed=generate({skillId:'rk.g.026',tier:1,variant:'naar-breuk',seed:17});assert.equal(assess(fixed,{uitkomst:fixed.data.n/fixed.data.d}).correct,false);
 const negative=generate({skillId:'rk.g.026',tier:5,variant:'naar-gemengd',seed:0});assert.equal(solve(publicQuestion(negative)).teken,'-1');assert.ok(assess(negative,solve(publicQuestion(negative))).correct);
 let boundary=false,zeroProduct=false,zeroDividend=false;
 for(let seed=0;seed<80;seed++){
  const q=generate({skillId:'rk.g.022',tier:1,variant:'volgend-veelvoud',seed});if(q.data.n%q.data.divisors[0]===0){boundary=true;assert.equal(solve(publicQuestion(q))['veelvoud'+q.data.divisors[0]],String(q.data.n));}
  zeroProduct ||=generate({skillId:'rk.g.034',tier:5,seed}).data.an===0;zeroDividend ||=generate({skillId:'rk.g.035',tier:5,seed}).data.an===0;
  const division=generate({skillId:'rk.g.014',tier:2,seed});assert.notEqual(Math.floor(division.data.total/10)%division.data.divisor,0);
  const carrying=generate({skillId:'rk.g.012',tier:2,seed});assert.ok(carrying.data.a%10*carrying.data.b>=10);
 }
 assert.ok(boundary&&zeroProduct&&zeroDividend);for(const args of [{skillId:'onbekend'},{skillId:ids[0],tier:0},{skillId:ids[0],seed:-1},{skillId:ids[0],variant:'onbekend'}])assert.throws(()=>generate(args));
});
test('4J: blinde constante en positie-antwoorden bewijzen geen tier',()=>{
 for(const skillId of ids)for(let tier=1;tier<=5;tier++){
  const wins=new Map(['nul','een','eerste','laatste','ja'].map(x=>[x,0]));let cases=0;
  for(const variant of definitions[skillId].variants)for(let seed=0;seed<30;seed++){
   const q=generate({skillId,tier,variant,seed}),numbers=JSON.stringify(q.data).match(/-?\d+/g)||[];
   for(const [strategy,value]of [['nul','0'],['een','1'],['eerste',numbers[0]],['laatste',numbers.at(-1)],['ja','ja']])if(assess(q,Object.fromEntries(q.fields.map(f=>[f.id,value]))).correct)wins.set(strategy,wins.get(strategy)+1);cases++;
  }
  for(const [strategy,count]of wins)assert.ok(count<=cases*.5,`${skillId} T${tier} ${strategy}: ${count}/${cases}`);
 }
});
