// Kleine beeldafspraken uit de animatie-audit (#2150 en #2151).
import test from 'node:test';
import assert from 'node:assert/strict';
import {kleurschaal} from '../../site/techniek/fabricagelab/warmtebehandeling.js';
import {drukkleur} from '../../site/techniek/pompenlab/beeld.js';
import {buisPlek} from '../../site/techniek/industriele-meettechniek/beeld.js';

const rgb=k=>k.match(/\d+/g).map(Number);

test('gloeiend staal is rood tot oranje, nooit groen', () => {
  for (let T=600;T<=1000;T+=20) { const [r,g,b]=rgb(kleurschaal(T)); assert.ok(r>g&&g>=b-10&&r>=100,`${T} °C: ${r},${g},${b}`); }
  const [r,g,b]=rgb(kleurschaal(20)); assert.ok(Math.max(r,g,b)-Math.min(r,g,b)<40,'koud staal is grijs');
});

test('de drukkleur van de tandwielpomp verandert met de tegendruk', () => {
  assert.notEqual(drukkleur(0),drukkleur(4)); assert.notEqual(drukkleur(4),drukkleur(16));
  assert.ok(rgb(drukkleur(16))[0]>rgb(drukkleur(16))[2]);
});

test('een meegevoerd pijltje gaat sneller in de keel dan in de wijde buis', () => {
  for (const id of ['venturi','flange']) {
    const v=f=>buisPlek(id,f+.002)-buisPlek(id,f);
    const stappen=Array.from({length:99},(_,i)=>({x:buisPlek(id,i/100),v:v(i/100)}));
    const wijd=stappen.find(s=>s.x>110).v, keel=stappen.filter(s=>id==='venturi'?s.x>265&&s.x<350:s.x>305&&s.x<345).map(s=>s.v);
    assert.ok(keel.length&&Math.min(...keel)>1.8*wijd,`${id}: ${wijd} en ${keel}`);
    for (let i=1;i<stappen.length;i++) assert.ok(stappen[i].x>stappen[i-1].x);
  }
});

test('turbinedetail: de rotorschoepen bewegen met de as mee', async () => {
  const {turbineDetail}=await import('../../site/techniek/stoomlab/centrale-verdieping.js');
  const html=turbineDetail(); assert.equal((html.match(/data-turbine-blade/g)||[]).length,48);
  assert.ok(!/NaN/.test(html));
});

test('zuigerpomp: bij de zuigslag is alleen de zuigklep open, bij de persslag alleen de persklep', async () => {
  const {modules}=await import('../../site/techniek/pompenlab/modules.js');
  for (const id of ['zuigerpomp','membraanpomp']) {
    const m=modules.find(x=>x.id===id), p=Object.fromEntries(m.inputs.map(i=>[i.id,i.value]));
    const stand=t=>[...m.draw(p,m.model(p,t),t,{overlay:'Geen',flow:true}).matchAll(/data-klep="(\w+)"/g)].map(x=>x[1]).join();
    assert.equal(stand(.25),'open,dicht'); assert.equal(stand(.75),'dicht,open');
  }
});
