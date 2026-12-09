import test from 'node:test';
import assert from 'node:assert/strict';
import { AANTAL,BAK,fasesBij,maakFaseModel,stelFaseTemperatuur,stapFaseModel,faseBanden,stapRondeLoep } from '../../../site/natuurkunde/waterlab/fasedeeltjes.js';

function sim(m,seconden){for(let i=0;i<Math.round(seconden*60);i++)stapFaseModel(m,1/60);}
const afstand=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
test('Bij 0 en 100 graden kan zuiver water bij normale druk in twee fasen voorkomen',()=>{
  assert.deepEqual(fasesBij(-20),['vast']);
  assert.deepEqual(fasesBij(0),['vast','vloeibaar']);
  assert.deepEqual(fasesBij(20),['vloeibaar']);
  assert.deepEqual(fasesBij(100),['vloeibaar','gas']);
  assert.deepEqual(fasesBij(120),['gas']);
  assert.equal(maakFaseModel(100).deeltjes.filter(p=>p.doel==='gas').length,AANTAL/2);
});
test('IJs heeft vaste roosterplaatsen en verdwijnt niet spontaan uit het rooster',()=>{
  const m=maakFaseModel(-20), toen=m.deeltjes.map(p=>({...p}));
  assert.ok(faseBanden(m).length>20);
  sim(m,8);
  assert.ok(m.deeltjes.every((p,i)=>afstand(p,toen[i])<3));
});
test('Vloeistof verplaatst zich langs buren bij de bodem; gas verkent het hele venster',()=>{
  const water=maakFaseModel(20), damp=maakFaseModel(120);
  const toen=water.deeltjes.map(p=>({...p}));
  const hoeken=new Set();
  for(let i=0;i<8;i++){
    sim(water,1);sim(damp,1);
    damp.deeltjes.forEach(p=>hoeken.add(Math.floor((p.x-BAK.x0)/118)+'/'+Math.floor((p.y-BAK.y0)/68)));
  }
  assert.ok(water.deeltjes.filter((p,i)=>afstand(p,toen[i])>35).length>16);
  assert.ok(water.deeltjes.filter(p=>p.y>BAK.y1-130).length>=30);
  assert.ok(hoeken.size>=15);
  assert.ok(damp.deeltjes.some(p=>p.y<BAK.y0+70));
});
test('Verwarmen en afkoelen behouden de moleculen en blijven binnen de vensterrand',()=>{
  const m=maakFaseModel(-20), origineel=[...m.deeltjes];
  for(const T of [0,20,100,120,100,20,0,-20]){
    stelFaseTemperatuur(m,T);sim(m,3);
    assert.deepEqual(m.deeltjes,origineel);
    assert.equal(m.deeltjes.length,AANTAL);
    assert.ok(m.deeltjes.every((p,i)=>p===origineel[i]&&Number.isFinite(p.x+p.y+p.h) && p.x>=BAK.x0+8 && p.x<=BAK.x1-8 && p.y>=BAK.y0+8 && p.y<=BAK.y1-8));
  }
});
test('Vergrootglas: gas beweegt rechtdoor en kaatst bij het beeldkader',()=>{
  const p={x:22,y:0,vx:110,vy:0,w:1,h:0};
  stapRondeLoep([p],.02,25,100,true);
  assert.equal(p.y,0);
  assert.ok(p.x>22 && p.vx>0);
  for(let i=0;i<5;i++)stapRondeLoep([p],.02,25,100,true);
  assert.ok(p.x<25 && p.vx<0);
});
