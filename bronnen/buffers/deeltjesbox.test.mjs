import test from 'node:test';import assert from 'node:assert/strict';
import {createBuffer,addReagent,evaluate} from './buffer-engine.mjs';
// Nep-canvas en animatieklok zodat het deeltjesvenster zonder browser draait.
const ctx=new Proxy({},{get:()=>()=>{} ,set:()=>true});
globalThis.window={devicePixelRatio:1};globalThis.document={hidden:false};
let frames=[];globalThis.requestAnimationFrame=f=>{frames.push(f);return frames.length};globalThis.cancelAnimationFrame=()=>{};
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
const {maakBuffervenster,doelAantallen,eenheid}=await import('./deeltjesbox.mjs');
function canvas(){return{style:{},getContext:()=>ctx,isConnected:true,offsetParent:{}}}
function laatLopen(v,sec=6){for(let i=0;i<sec*60;i++)v.box.step(1/60);}
const tel=(v,t)=>v.box.count(t);
test('eenheid: minstens 1 mmol en hooguit 40 bufferdeeltjes',()=>{
  assert.equal(eenheid(createBuffer({concentration:.1,volume:.2})),0.001);
  assert.ok(Math.abs(eenheid(createBuffer({concentration:.5,volume:.2}))-0.0025)<1e-12);
});
test('beginaantallen volgen de verhouding zuur : base',()=>{
  const s=createBuffer({concentration:.2,volume:.2,baseFraction:.25}),d=doelAantallen(s,evaluate(s));
  assert.equal(d.hz+d.z,40);assert.ok(d.hz>d.z);assert.equal(d.h,0);assert.equal(d.oh,0);
});
test('zuur toevoegen: H⁺ vliegt naar Z⁻ en wordt HZ; daarna kloppen de aantallen',()=>{
  let s=createBuffer({concentration:.2,volume:.2,baseFraction:.5});const v=maakBuffervenster(canvas());
  v.sync(doelAantallen(s,evaluate(s)));const z0=tel(v,'z'),hz0=tel(v,'hz');
  s=addReagent(s,'acid',.001);const d=doelAantallen(s,evaluate(s));v.sync(d,'zuur');
  assert.ok(v.box.P.some(p=>p.type==='h'&&p.target?.type==='z'),'er vliegt een H⁺ naar een Z⁻');
  laatLopen(v);
  assert.equal(tel(v,'z'),d.z);assert.equal(tel(v,'hz'),d.hz);assert.equal(tel(v,'cl'),d.cl);
  assert.equal(tel(v,'z'),z0-1);assert.equal(tel(v,'hz'),hz0+1);assert.equal(tel(v,'h'),0);
});
test('base toevoegen: OH⁻ pakt een H van HZ',()=>{
  let s=createBuffer({concentration:.2,volume:.2,baseFraction:.5});const v=maakBuffervenster(canvas());
  v.sync(doelAantallen(s,evaluate(s)));
  s=addReagent(s,'base',.001);const d=doelAantallen(s,evaluate(s));v.sync(d,'base');
  assert.ok(v.box.P.some(p=>p.type==='oh'&&p.target?.type==='hz'));
  laatLopen(v);assert.equal(tel(v,'z'),d.z);assert.equal(tel(v,'hz'),d.hz);assert.equal(tel(v,'na'),d.na);
});
test('buffer uitgeput: daarna blijven losse H⁺ over',()=>{
  let s=createBuffer({concentration:.05,volume:.2,baseFraction:.5});const v=maakBuffervenster(canvas());
  v.sync(doelAantallen(s,evaluate(s)));
  for(let i=0;i<9;i++){s=addReagent(s,'acid',.001);v.sync(doelAantallen(s,evaluate(s)),'zuur');laatLopen(v,1);}
  laatLopen(v);const d=doelAantallen(s,evaluate(s));
  assert.equal(d.z,0);assert.ok(d.h>0);assert.equal(tel(v,'z'),0);
  assert.equal(v.box.P.filter(p=>p.type==='h').length,d.h);
});
test('snel achter elkaar klikken: aantallen blijven kloppen',()=>{
  let s=createBuffer({concentration:.2,volume:.2,baseFraction:.5});const v=maakBuffervenster(canvas());
  v.sync(doelAantallen(s,evaluate(s)));
  for(const r of ['acid','acid','base','acid','base','base','base']){s=addReagent(s,r,.001);v.sync(doelAantallen(s,evaluate(s)),r==='acid'?'zuur':'base');v.box.step(1/60);}
  laatLopen(v);const d=doelAantallen(s,evaluate(s));
  for(const t of ['hz','z','cl','na'])assert.equal(tel(v,t),d[t],t);
  assert.ok(tel(v,'h2o')<=20);
});
test('gepauzeerd: een toevoeging wordt direct afgerond',()=>{
  let s=createBuffer({concentration:.2,volume:.2,baseFraction:.5});const v=maakBuffervenster(canvas());
  v.sync(doelAantallen(s,evaluate(s)));v.pauzeer(true);
  s=addReagent(s,'acid',.001);const d=doelAantallen(s,evaluate(s));v.sync(d,'zuur');v.box.step(1/60);
  assert.equal(tel(v,'z'),d.z);assert.equal(tel(v,'hz'),d.hz);
});
