// Tests voor het gedeelde deeltjesvat (site/gedeeld/deeltjes.js). Draai: node --test bronnen/tests/deeltjes.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const ctx=new Proxy({},{get:()=>()=>{},set:()=>true});
globalThis.window={devicePixelRatio:1};globalThis.document={hidden:false};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
const {maakBuffervenster,hLabel,zetHModus}=await import('../../site/gedeeld/deeltjes.js');
const canvas=()=>({style:{},getContext:()=>ctx,isConnected:true,offsetParent:{}});
const loop=(v,s=6)=>{for(let i=0;i<s*60;i++)v.box.step(1/60);};
const leeg={hz:0,z:0,h:0,oh:0,cl:0,na:0};
test('zuur erbij: H⁺ vliegt naar Z⁻ en wordt HZ',()=>{const v=maakBuffervenster(canvas());v.sync({...leeg,hz:5,z:5});
  v.sync({...leeg,hz:6,z:4,cl:1},'zuur');assert.ok(v.box.P.some(p=>p.type==='h'&&p.target?.type==='z'));loop(v);
  assert.equal(v.box.count('hz'),6);assert.equal(v.box.count('z'),4);assert.equal(v.box.count('h'),0);});
test('base erbij: OH⁻ pakt een H⁺ van HZ',()=>{const v=maakBuffervenster(canvas());v.sync({...leeg,hz:5,z:5});
  v.sync({...leeg,hz:4,z:6,na:1},'base');loop(v);assert.equal(v.box.count('hz'),4);assert.equal(v.box.count('z'),6);});
test('buffer op: losse H⁺ blijft over',()=>{const v=maakBuffervenster(canvas());v.sync({...leeg,hz:2,z:0});
  v.sync({...leeg,hz:2,z:0,h:1},'zuur');loop(v);assert.equal(v.box.count('h'),1);});
test('H⁺/H₃O⁺-schakelaar',()=>{zetHModus('h3o');assert.equal(hLabel(),'H₃O⁺');zetHModus('h');assert.equal(hLabel(),'H⁺');});
