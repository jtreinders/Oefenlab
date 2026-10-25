import test from 'node:test';
import assert from 'node:assert/strict';
import {PAIRS,createBuffer,addReagent,evaluate} from './buffer-engine.mjs';
const near=(a,b,tol=1e-5)=>assert.ok(Math.abs(a-b)<tol,`${a} is ongelijk aan ${b}`);
for(const pair of Object.keys(PAIRS)) {
 test(`${pair}: begin-pH bij gelijke beginhoeveelheden`,()=>near(evaluate(createBuffer({pair})).pH,PAIRS[pair].pKa,pair==='fosfaat3'?.2:.002));
 test(`${pair}: sterk zuur verlaagt pH`,()=>{const b=createBuffer({pair});assert.ok(evaluate(addReagent(b,'acid',.001)).pH<evaluate(b).pH)});
 test(`${pair}: sterke base verhoogt pH`,()=>{const b=createBuffer({pair});assert.ok(evaluate(addReagent(b,'base',.001)).pH>evaluate(b).pH)});
 test(`${pair}: water laat ideale buffer-pH vrijwel gelijk`,()=>{const b=createBuffer({pair});near(evaluate(addReagent(b,'water',.05)).pH,evaluate(b).pH,pair==='fosfaat3'?.03:.002)});
 test(`${pair}: volledige uitputting heeft eindige fysische pH`,()=>{const b=createBuffer({pair});for(const reagent of ['acid','base']){const r=evaluate(addReagent(b,reagent,.04));assert.ok(Number.isFinite(r.pH)&&r.approximation===null)}});
 test(`${pair}: atoom- en ladingsbalans`,()=>{const b=addReagent(createBuffer({pair}), 'acid', .002);const r=evaluate(b);near((r.otherSpecies.length?r.otherSpecies.reduce((sum,v)=>sum+v.concentration,0):r.acid+r.base)*b.volume,b.nTotal,1e-12);near(r.chargeResidual,0,1e-10)});
}
test('monoprotisch azijnzuur: zuivere verdunde zure oplossing',()=>{const r=evaluate(createBuffer({baseFraction:0,concentration:.01}));near(r.pH,3.385,0.015)});
test('azijnzuur bij gelijke componenten: 2:1 verhouding',()=>{const r=evaluate(createBuffer({baseFraction:2/3}));near(r.pH,4.77+Math.log10(2),.001)});
test('onmogelijke hoeveelheden worden geweigerd',()=>assert.throws(()=>createBuffer({concentration:-1}),RangeError));
test('negatieve toevoeging wordt geweigerd',()=>assert.throws(()=>addReagent(createBuffer(),'acid',-.001),RangeError));

for(const pair of ['fosfaat2','fosfaat3','carbonaat']) {
 test(`${pair}: overige evenwichtsvormen opgenomen in massabalans`,()=>{
  const r=evaluate(createBuffer({pair,baseFraction:.5}));
  assert.ok(r.otherSpecies.length>=3);
  near(r.otherSpecies.reduce((a,v)=>a+v.concentration,0),.2,1e-10);
  assert.ok(r.otherSpecies.some(v=>v.concentration>0 && Math.abs(v.concentration-r.acid)>1e-9));
 });
}

import {test as carbonTest} from "node:test";
carbonTest("koolzuurtekst onderscheidt schijnbaar evenwicht en gesloten systeem",()=>{const s=evaluate(createBuffer({pair:"carbonaat"}));assert.match(s.modelNote,/CO₂\(aq\).*H₂CO₃/);assert.match(s.modelNote,/schijnbare/);});
