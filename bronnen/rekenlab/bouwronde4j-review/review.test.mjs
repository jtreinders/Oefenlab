// Onafhankelijke review: reken uitsluitend met zichtbare opgave en veldlabels.
// Geen makerorakel, expected, solution, data of centrale rekenhelpers als oracle.
import test from 'node:test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const source=process.env.REKENLAB_4J_SOURCE?pathToFileURL(process.env.REKENLAB_4J_SOURCE):new URL('../bouwronde4j/index.mjs',import.meta.url);
const {generate,definitions,publicQuestion,assess}=await import(source);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function rational(n,d=1n){if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
const show=({n,d})=>`${n}/${d}`;
function value(text){
 const s=text.trim().replace(/^\(/,'').replace(/\)$/,'').trim();
 if(/^\d+\s*\+\s*\d+$/.test(s))return {n:s.split('+').reduce((a,b)=>a+BigInt(b.trim()),0n),d:1n};
 const mixed=s.match(/^(-?)(\d+) (\d+)\/(\d+)$/);
 if(mixed){const d=BigInt(mixed[4]);return {n:(mixed[1]?-1n:1n)*(BigInt(mixed[2])*d+BigInt(mixed[3])),d};}
 const f=s.match(/^(-?\d+)\/(\d+)$/);if(f)return {n:BigInt(f[1]),d:BigInt(f[2])};
 if(/^-?\d+$/.test(s))return {n:BigInt(s),d:1n};
 throw Error('Niet herkend zichtbaar getal: '+s);
}
function solveVisible(q){
 const text=q.prompt,answer={};
 if(q.skillId==='rk.g.012'){
  const [,a,b]=text.match(/^Bereken (\d+) × (\d+)\./).map(x=>/^\d+$/.test(x)?BigInt(x):x);
  for(const field of q.fields){if(field.id==='uitkomst')answer[field.id]=String(a*b);else{const [,x,y]=field.label.match(/^(\d+) × (\d+)$/);answer[field.id]=String(BigInt(x)*BigInt(y));}}
 }else if(q.skillId==='rk.g.014'){
  let total,divisor;
  if(text.includes('Bereken eerst')){const [,a,op,b,d]=text.match(/^Bereken eerst (\d+) ([−+]) (\d+)\. Deel de uitkomst daarna door (\d+)\./);total=op==='+'?BigInt(a)+BigInt(b):BigInt(a)-BigInt(b);divisor=BigInt(d);}else{const [,n,d]=text.match(/^Bereken (\d+) : (\d+)\./);total=BigInt(n);divisor=BigInt(d);}
  answer.uitkomst=String(total/divisor);if(q.fields.some(f=>f.id==='tussen'))answer.tussen=String(total);if(q.fields.some(f=>f.id==='terug'))answer.terug=String(total);
 }else if(q.skillId==='rk.g.022'){
  const n=Number(text.match(/(?:of |aan )(\d+)/)[1]);
  for(const field of q.fields){const divisor=Number(field.label.match(/(?:door |van )(\d+)/)[1]);let rem=n;while(rem>=divisor)rem-=divisor;
   answer[field.id]=field.id.startsWith('rest')?String(rem):field.id.startsWith('keuze')?(rem===0?'ja':'nee'):String(rem===0?n:n+divisor-rem);}
 }else if(q.skillId==='rk.g.023'){
  const numbers=[...text.matchAll(/\d+/g)].map(x=>Number(x[0])).filter(n=>n>0);
  if(q.variant==='grootste-deler'){let d=Math.min(...numbers);while(numbers.some(n=>n%d!==0))d--;answer.uitkomst=String(d);}else{const step=Math.max(...numbers);let m=step;while(numbers.some(n=>m%n!==0))m+=step;answer.uitkomst=String(m);}
 }else if(q.skillId==='rk.g.026'){
  if(q.variant==='naar-breuk'){const [,shown,den]=text.match(/^Schrijf (.+) als één breuk met noemer (\d+)\./);const a=value(shown),d=BigInt(den);answer.uitkomst=`${a.n*d/a.d}/${d}`;}else{const [,n,d]=text.match(/^Zet (-?\d+)\/(\d+) om/);const a=BigInt(n),b=BigInt(d),abs=a<0n?-a:a;answer.teken=a<0n?'-1':'1';answer.gehelen=String(abs/b);answer.rest=show(rational(abs%b,b));}
 }else{
  let a,b;
  if(q.skillId==='rk.g.033'&&q.variant==='herhaling'){
   const [,part,count,extra]=text.match(/^Je neemt (.+) liter per herhaling\. Je herhaalt dit (\d+)(?: \+ (\d+))? keer\./);a=value(part);b=value(extra?`${count}+${extra}`:count);
  }else{
   const [,left,op,right]=text.replace(' De deler is niet nul.','').match(/^Bereken (.+) (×|:) (.+)\.$/);a=value(left);b=value(right);
  }
  if(q.fields.some(f=>f.id==='aantal'))answer.aantal=String(b.n/b.d);
  if(q.fields.some(f=>f.id==='tellerproduct')){answer.tellerproduct=String(a.n*b.n);answer.noemerproduct=String(a.d*b.d);}
  if(q.fields.some(f=>f.id==='factor'))answer.factor=show(rational(b.d,b.n));
  answer.uitkomst=show(q.skillId==='rk.g.035'?rational(a.n*b.d,a.d*b.n):rational(a.n*b.n,a.d*b.d));
 }
 return answer;
}
for(const skillId of Object.keys(definitions))test(`4J onafhankelijke zichtbare-opgave-orakels: ${skillId}, vijf tiers`,()=>{
 for(let tier=1;tier<=5;tier++)for(const variant of definitions[skillId].variants)for(const seed of [0,17,187,0xffffffff]){
  const q=generate({skillId,tier,variant,seed}),p=publicQuestion(q),visible={skillId,tier,variant,prompt:p.prompt,fields:p.fields};
  const answer=solveVisible(visible);assert.equal(assess(q,answer).correct,true,JSON.stringify({skillId,tier,variant,seed,answer}));
  for(const field of p.fields){assert.equal(assess(q,{...answer,[field.id]:''}).correct,false);assert.equal(assess(q,{...answer,[field.id]:field.kind==='choice'?(answer[field.id]==='ja'?'nee':'ja'):'99999997'}).correct,false);if(field.kind==='fraction'){const [n,d]=answer[field.id].split('/').map(BigInt);assert.equal(assess(q,{...answer,[field.id]:`${n*2n}/${d*2n}`}).correct,skillId!=='rk.g.026','Equivalentie of gevraagde noemer/vereenvoudiging');}}
  const result=assess(q,answer);assert.equal(result.primaryEvidenceEligible,false);assert.equal(result.automaticMasteryAllowed,false);assert.equal(p.features.primaryEvidenceEligible,false);assert.equal(p.automaticMasteryAllowed,false);
 }
});
test('4J onafhankelijke aanval: vaste 2:3-verhouding lost g023T2 niet op',()=>{
 for(const variant of definitions['rk.g.023'].variants){let wins=0;const ratios=new Set();for(let seed=0;seed<60;seed++){
  const q=generate({skillId:'rk.g.023',tier:2,variant,seed}),numbers=[...q.prompt.matchAll(/\d+/g)].map(x=>Number(x[0])).sort((a,b)=>a-b);ratios.add(numbers[1]/numbers[0]);
  if(assess(q,{uitkomst:String(variant==='grootste-deler'?numbers[0]/2:numbers[1]*2)}).correct)wins++;
 }assert.ok(ratios.size>=4);assert.ok(wins<45,`${variant}: ${wins}/60`);}
});
test('4J onafhankelijke grensankers: geen omzetting of omkeren overslaan',()=>{
 const q=generate({skillId:'rk.g.026',tier:5,variant:'naar-gemengd',seed:0}),answer=solveVisible(q);
 assert.equal(answer.teken,'-1');assert.equal(assess(q,{...answer,teken:'1'}).correct,false);assert.equal(assess(q,{...answer,rest:'-1/3'}).correct,false);
 for(const id of ['rk.g.034','rk.g.035']){
  const zero=generate({skillId:id,tier:5,variant:definitions[id].variants[0],seed:0});assert.equal(solveVisible(zero).uitkomst,'0/1');assert.equal(assess(zero,{uitkomst:'0/2'}).correct,true);
 }
 const division=generate({skillId:'rk.g.035',tier:3,variant:'omkeerfactor',seed:17}),good=solveVisible(division);assert.equal(assess(division,{uitkomst:good.uitkomst}).correct,false);
});
test('4J onafhankelijke structuurcontrole: T5-overdrachten en geen private tussenuitkomsten',()=>{
 for(let seed=0;seed<60;seed++){
  const q=generate({skillId:'rk.g.012',tier:5,variant:'product',seed}),[,a,b]=q.prompt.match(/^Bereken (\d+) × (\d+)\./);let carry=0,carries=0;
  for(const digit of a.split('').reverse().map(Number)){carry=Math.floor((digit*(Number(b)%10)+carry)/10);if(carry)carries++;}
  assert.ok(carries>=2,q.prompt);
  const divided=publicQuestion(generate({skillId:'rk.g.014',tier:5,seed}));assert.equal(Object.hasOwn(divided.data,'total'),false);
  const converted=publicQuestion(generate({skillId:'rk.g.026',tier:5,seed}));for(const key of ['wholeInput','remainderInput','whole','remainder','expected'])assert.equal(Object.hasOwn(converted.data,key),false);
 }
});
