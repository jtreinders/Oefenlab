import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { controleerDekking, controleerPakketten } from '../kaart/steden/gedeeld/controleer-netdekking.mjs';
class FakeNet {
  constructor(D) { this.wegen=D.wegen; this.knopen=D.knopen; this.rij=new Map(); this.vbs=new Map(); }
  mag(w,r,soort) { return r===0 && soort==='fiets'; }
  lijn(i) { return this.wegen[i].pts; }
  in(a) { return 0; }
  keuzes(k,i) { return i===0 ? [1] : []; }
  vb(k) { return {pts:k.pts}; }
}
const fixture=()=>({o:[233500,582500],x0:[0,0],blok:['0_0'],wegen:[{i:0,n:'a',pts:[[250,250],[510,250]]},{i:1,n:'b',pts:[[100,100]]}],knopen:[{id:0,ar:[{e:0},{e:1}],pts:[[250,250],[550,250],[250,250]]}]});
test('herkent een ontbrekend blok voor rijlijn én bocht, niet alleen knopen',()=>{const r=controleerDekking(fixture(),FakeNet);assert.equal(r.rijlijnBuiten,1);assert.equal(r.bochtBuiten,1);assert.deepEqual(r.wegenBuiten[0].blokken,['1_0']);assert.deepEqual(r.bochtenBuiten[0].blokken,['1_0']);});
test('uitgebreide kaart lost beide gaten op',()=>{const D=fixture();D.blok.push('1_0');const r=controleerDekking(D,FakeNet);assert.equal(r.rijlijnBuiten+r.bochtBuiten,0);});
test('pakketheader vereist exact geregistreerde bloklid en valide grenzen',()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'kaart-test-'));try{const D=fixture();assert.equal(controleerPakketten(D,dir).fouten.length,1);const b=Buffer.alloc(26);b.writeUInt32LE(1,0);b.writeInt16LE(0,4);b.writeInt16LE(0,6);b.writeUInt32LE(16,8);b.writeUInt32LE(10,12);b.writeUInt32LE(1,16);b.writeUInt32LE(1,20);fs.writeFileSync(path.join(dir,'0_0.bin'),b);assert.deepEqual(controleerPakketten(D,dir).fouten,[]);D.blok.push('1_0');assert.match(controleerPakketten(D,dir).fouten[0],/ontbreekt/);b.writeUInt32LE(900,12);fs.writeFileSync(path.join(dir,'0_0.bin'),b);assert.match(controleerPakketten(D,dir).fouten[0],/ongeldig/);}finally{fs.rmSync(dir,{recursive:true,force:true});}});

import zlib from 'node:zlib';
import { hoogteOpDriehoek, controleerNieuwMesh } from '../kaart/steden/gedeeld/controleer-nieuwe-wegmesh.mjs';
class FakeMeshNet {
  constructor(D) { this.wegen=D.wegen;this.knopen=[];this.rij=new Map();this.vbs=new Map(); }
  mag(w,ri,s){return ri===0&&s==='fiets';}
  lijn(){return [[125,125,0]];}
}
function meshFixture(layers, verkeerdeOorsprong=false) {
  const raw=new ArrayBuffer(40),xy=new Int16Array(raw,0,6);xy.set([-200,-200,200,-200,0,200]);new Uint16Array(raw,12,3).set([0,1,2]);new Int16Array(raw,20,3).fill(0);new Int16Array(raw,28,3).fill(500);
  const sub={c:[125,125],v:{},dk:{}};
  for(const [vlak,laag,hoog] of layers)sub[laag][vlak]=[[0,6],[12,3],0,[hoog?28:20,3]];
  if(verkeerdeOorsprong)sub.c=[0,0];
  const H={subs:[sub,{c:[125,375],v:{}},{c:[375,125],v:{}},{c:[375,375],v:{}}]};
  return ()=>({H,raw,off:0});
}
function dummyPack(dir) {
  const gz=zlib.gzipSync(Buffer.from('fixture')),jpg=Buffer.from([255,216,255,217]),lid=Buffer.alloc(8+gz.length+jpg.length);lid.writeUInt32LE(gz.length,0);lid.writeUInt32LE(jpg.length,4);gz.copy(lid,8);jpg.copy(lid,8+gz.length);const pack=Buffer.alloc(16+lid.length);pack.writeUInt32LE(1,0);pack.writeInt16LE(0,4);pack.writeInt16LE(0,6);pack.writeUInt32LE(16,8);pack.writeUInt32LE(lid.length,12);lid.copy(pack,16);fs.writeFileSync(path.join(dir,'0_0.bin'),pack);
}
const meshData=()=>({o:[0,0],x0:[0,0],blok:['0_0'],wegen:[{i:0,n:'fixture'}]});
function meshProbe(dir,layers,wrong=false){const D=meshData(),A={...D,blok:[]};return controleerNieuwMesh(A,D,FakeMeshNet,meshFixture(layers,wrong),dir).nieuweRijlijnpunten;}
test('barycentrisch hoogtevlak, buiten de driehoek of degeneraat',()=>{assert.equal(hoogteOpDriehoek([0,0,0],[2,0,2],[0,2,2],.5,.5),1);assert.equal(hoogteOpDriehoek([0,0,0],[2,0,2],[0,2,2],3,3),null);assert.equal(hoogteOpDriehoek([0,0,0],[1,1,1],[2,2,2],1,1),null);});
test('meshcontrole kiest dichtstbijzijnde echte weglaag, niet automatisch hoogste',()=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'mesh-'));try{dummyPack(d);const r=meshProbe(d,[['asfalt','v',false],['asfalt','dk',true]]);assert.equal(r.punten,1);assert.equal(r.hoogteFout,0);assert.equal(r.zonderWeg,0);assert.equal(r.maxAfwijking,0);}finally{fs.rmSync(d,{recursive:true,force:true});}});
test('meshcontrole onderscheidt hoogtefout, alternatief vlak, geen weg en geen geladen blok',()=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'mesh-'));try{const m=meshProbe(d,[]);assert.equal(m.zonderKaart,1);dummyPack(d);const h=meshProbe(d,[['asfalt','dk',true]]);assert.equal(h.hoogteFout,1);assert.equal(h.maxAfwijking,5);const s=meshProbe(d,[['stoep','v',false]]);assert.equal(s.zonderWeg,1);assert.equal(s.alternatiefVlak,1);const e=meshProbe(d,[]);assert.equal(e.zonderWeg,1);assert.equal(e.alternatiefVlak,0);assert.throws(()=>meshProbe(d,[['asfalt','v',false]],true),/oorsprong/);}finally{fs.rmSync(d,{recursive:true,force:true});}});
