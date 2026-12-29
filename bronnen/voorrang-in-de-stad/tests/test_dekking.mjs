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
