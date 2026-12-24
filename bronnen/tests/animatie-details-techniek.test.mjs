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

test('plaatkoppeling: met ingetrapt pedaal is er geen koppel en blijft de uitgaande as staan', async () => {
  const {koppeling}=await import('../../site/techniek/mechanismenlab/model.js');
  const p={rpm:400,druk:900,last:20,voering:'Droog'};
  assert.ok(koppeling(2,p).capaciteit>0&&koppeling(2,p).uitRpm>0,'zonder pedaalkeuze is hij gekoppeld');
  const los=koppeling(2,{...p,pedaal:'Ingetrapt'});
  assert.equal(los.capaciteit,0); assert.equal(los.uitRpm,0); assert.ok(Number.isFinite(los.slipVermogen)&&los.slipVermogen===0);
});

test('schroef van opzij: elk blad blijft binnen de straal en de bladen wisselen van voor naar achter', async () => {
  const {rotorZij}=await import('../../site/techniek/scheepvaarttechnieklab/tekenen.js');
  const beelden=new Set();
  for (let hoek=0;hoek<90;hoek+=15) {
    const svg=rotorZij(0,0,100,hoek,24); beelden.add(svg); assert.ok(!/NaN/.test(svg));
    for (const [,d] of svg.matchAll(/<path d="M([-\d. L]+)Z" fill="url\(#copper\)"/g)) for (const q of d.split('L')) assert.ok(Math.abs(+q.trim().split(' ')[1])<=112,q);
  }
  assert.equal(beelden.size,6);
});

test('zuigercompressor: nooit beide kleppen tegelijk open, en ze gaan allebei wel een keer open', async () => {
  const {modules}=await import('../../site/techniek/pneumatieklab/modules.js');
  const m=modules.find(x=>x.id==='compressor'), p=Object.fromEntries(m.inputs.map(i=>[i.id,i.value])), standen=new Set();
  for (let t=0;t<1;t+=.02) {
    const stand=[...m.draw(p,m.model(p,t),t,{overlay:'Geen',flow:true}).matchAll(/data-klep="(\w+)"/g)].map(x=>x[1]).join();
    assert.notEqual(stand,'open,open'); standen.add(stand);
  }
  assert.deepEqual([...standen].sort(),['dicht,dicht','dicht,open','open,dicht']);
});

test('luchtbehandeling: het beeld loopt na één ronde naadloos door en rekent overal', async () => {
  const {modules}=await import('../../site/techniek/pneumatieklab/modules.js');
  const m=modules.find(x=>x.id==='persluchtbehandeling');
  for (const application of ['Verfspuitlijn','Nevelgesmeerde luchtmotor']) {
    const p={...Object.fromEntries(m.inputs.map(i=>[i.id,i.value])),application};
    const lucht=t=>{const h=m.draw(p,m.model(p,t),t,{overlay:'Geen',flow:true});assert.ok(!/NaN|undefined/.test(h));return h.match(/<g data-lucht>(.*?)<\/g>/s)[1].match(/<circle[^>]*>/g).sort().join();};
    assert.equal(lucht(0),lucht(1));
  }
});

test('ABS: de kleppen volgen de regelaar en het beeld tekent in elke stand', async () => {
  const { absCircuit, draw, viewBox } = await import('../../site/techniek/autotechnieklab/beeld.js');
  const { stoppingComparison } = await import('../../site/techniek/autotechnieklab/model.js');
  const k = valve => { const c = absCircuit({ valve, bar: 40, vraag: 110 }); return [c.inlaatOpen, c.uitlaatOpen, c.pomp, c.naarRem, c.vanRem]; };
  assert.deepEqual(k('Opbouwen'), [true, false, false, true, false]);
  assert.deepEqual(k('Vasthouden'), [false, false, false, false, false]);
  assert.deepEqual(k('Afbouwen'), [false, true, true, false, true]);
  const frames = stoppingComparison({ speed: 80, surface: 'nat', pedal: 100 }), gezien = new Set();
  for (let i = 0; i < 400 && i < frames.length; i += 3) { const s = draw('abs', frames[i], { distanceScale: 70 }); gezien.add(frames[i].on.valve); assert.doesNotMatch(s, /NaN|undefined/); }
  assert.ok(gezien.size >= 3); assert.equal(viewBox('esp'), '0 0 560 286');
});
