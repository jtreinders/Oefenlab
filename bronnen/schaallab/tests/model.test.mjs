import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { pixels, begrens, pinchExponent, si, categorieen, statussen, alsDiameter } from '../../../site/natuurkunde/schaallab/metingen.mjs';
import { bekend, oefening, oefenvoorwerpen, maakVraag, leesGetal } from '../../../site/natuurkunde/schaallab/werkvormen.mjs';
import { koppeling } from '../../../site/natuurkunde/schaallab/koppeling.js';
import { standaardVoorwerpen, voorwerpen } from '../../../site/natuurkunde/van-atoom-tot-heelal/voorwerpen.js';
import { beelden } from '../../../site/natuurkunde/schaallab/beelden.mjs';
import { berekenBanen, berekenGetijden } from '../../../site/natuurkunde/schaal-universum/banen.mjs';
import { kosmologie } from '../../../site/natuurkunde/schaal-universum/kosmologie.mjs';

const root = new URL('../../../site/natuurkunde/',import.meta.url);
const data = path => JSON.parse(readFileSync(new URL(path,root)));
const all = data('schaallab/catalogus.json');
const byId = new Map(all.map(o=>[o.id,o]));

test('catalogus is compleet, heeft unieke items en controleerbare metadata',()=>{
 assert.ok(all.length>=300);
 assert.equal(byId.size,all.length);
 assert.deepEqual(new Set(all.map(o=>o.categorie)),new Set(Object.keys(categorieen)));
 for (const o of all) {
   assert.match(o.id,/^[a-z0-9][a-z0-9-]+$/);
   assert.ok(o.meter>0 && Number.isFinite(o.meter),o.id);
   assert.ok(Object.hasOwn(statussen,o.meetstatus),o.id);
   assert.match(o.bron[1],/^https:/);
   assert.ok(o.bron[0] && o.maat && o.toelichting,o.id);
   if (o.meetstatus==='theorie') assert.doesNotMatch(o.maat,/diameter/);
 }
 assert.equal(byId.get('proton').meter,8.4075e-16);
 assert.equal(byId.get('maan').meter,3474800);
 assert.equal(byId.get('maan-501').meter,3642980);
 assert.equal(byId.get('astronomische-eenheid').meter,149597870700);
 assert.equal(Object.values(beelden).filter(beeld=>beeld.goedgekeurd).length,4);
 for (const [id,beeld] of Object.entries(beelden)) {
   assert.ok(byId.has(id));
   for (const path of [beeld.src,beeld.fallback].filter(Boolean)) assert.ok(existsSync(new URL('schaallab/'+path,root)));
 }
});

test('schaal en SI werken over de hele zoomreeks',()=>{
 assert.equal(begrens(-36),-35.3);
 assert.equal(begrens(28),27);
 assert.ok(Math.abs(pixels(.22,0)-22)<1e-8);
 assert.ok(Math.abs(pixels(.22,.5)-22/Math.sqrt(10))<1e-8);
 assert.ok(Math.abs(pixels(1,pinchExponent(0,200,100))-200)<1e-8);
 assert.equal(si(1e-30),'1 qm');
 assert.equal(si(8e-6),'8 µm');
 assert.equal(si(1e27),'1 Rm');
 assert.equal(si(1e-35),'');
 assert.ok(pixels(byId.get('plancklengte').meter,-35.3)>3);
 assert.equal(pixels(byId.get('waarneembare-heelal').meter,27),88);
});

test('Lokale Groep behoudt startafstand en scenario’s leveren verschillende passages',()=>{
 const catalog=data('schaal-universum/data/lokalegroep.json');
 const near=berekenBanen(catalog,20);
 const far=berekenBanen(catalog,115);
 const isolated=berekenBanen(catalog,20,false);
 assert.equal(near.frames.length,201);
 assert.equal(near.frames[0].positions.length,4);
 assert.equal(isolated.frames[0].positions.length,2);
 assert.ok(near.frames[0].distances[0]>770 && near.frames[0].distances[0]<790);
 assert.equal(near.frames[0].distances[0],far.frames[0].distances[0]);
 assert.ok(near.nearest.distance<55 && far.nearest.distance>300);
 assert.ok(Math.abs(isolated.nearest.distance-near.nearest.distance)>5);
 assert.ok(near.frames.every(f=>f.positions.flat().every(Number.isFinite)));
});

test('getijdenmodel volgt echte testbanen en rekt de aanvankelijke schijf uit',()=>{
 const model=berekenGetijden(150);
 const extent = frame => {
   const {stars,positions}=frame;
   let max=0;
   for (let i=0;i<stars.length;i+=3) {
     const center=positions[i<model.n*3 ? 0 : 1];
     max=Math.max(max,Math.hypot(stars[i]-center[0],stars[i+1]-center[1],stars[i+2]-center[2]));
   }
   return max;
 };
 assert.equal(model.frames.length,101);
 assert.ok(extent(model.frames[0])<45);
 assert.ok(extent(model.frames[75])>85);
 assert.ok(model.frames.every(f=>f.stars.every(Number.isFinite)));
});

test('kosmologische grenzen en nabijheidsbenadering',()=>{
 const today=kosmologie(0), nearby=kosmologie(.01), historic=kosmologie(1100);
 assert.equal(today.a,1);
 assert.equal(today.lookback,0);
 assert.equal(today.currentDistance,0);
 assert.ok(today.ageThen>13.7 && today.ageThen<13.9);
 assert.ok(Math.abs(nearby.hubbleApprox-299792.458*.01)/(299792.458*.01)<.01);
 assert.equal(kosmologie(3).a,.25);
 assert.ok(historic.ageThen>.00035 && historic.ageThen<.0004);
 assert.ok(historic.currentDistance>13800 && historic.currentDistance<14000);
 assert.ok(historic.emissionDistance<historic.currentDistance/1000);
 assert.throws(()=>kosmologie(-1));
});

// Controleer ook de herkomst en integriteit van de lokale detailbeelden.
import './detailbeelden.test.mjs';

test('kernen en atomen als middellijn, bronstraal blijft bewaard',()=>{
 const proton=alsDiameter(byId.get('proton'));
 assert.equal(proton.meter,2*8.4075e-16);
 assert.equal(proton.bronStraal,8.4075e-16);
 assert.match(proton.maat,/tweemaal/);
 assert.equal(alsDiameter(byId.get('waterstofatoom')).meter,byId.get('waterstofatoom').meter);
 assert.equal(alsDiameter(byId.get('aarde')).meter,byId.get('aarde').meter);
 for (const o of all.map(alsDiameter)) assert.ok(!/straal/.test(o.maat) || /tweemaal/.test(o.maat),o.id);
});

test('koppeling: catalogusmaat en voorwerp in de zoomapp verschillen minder dan 8%',()=>{
 const app=new Map(voorwerpen.map(o=>[o.id,o]));
 for (const o of all.map(alsDiameter)) if (koppeling[o.id]) assert.ok(Math.abs(app.get(koppeling[o.id]).m/o.meter-1)<.08,o.id);
 for (const id of Object.keys(koppeling)) assert.ok(byId.has(id),id);
});
test('oefenvragen komen uit de zoomapp en zijn juist',()=>{
 for (const id of bekend) assert.ok(byId.has(id),id);
 const ids=oefenvoorwerpen;
 for (const id of oefening) assert.ok(ids.has(id),id);
 assert.equal(leesGetal('2,5 × 10^3'),2500);
 assert.equal(leesGetal('2,5·10⁻³'),0.0025);
 assert.equal(leesGetal('−6'),-6);
 for (let i=0;i<200;i++) {
   const vorige=maakVraag('schat',ids);
   const q=maakVraag('schat',ids,vorige.ids);
   assert.notEqual(q.ids[0],vorige.ids[0]);
   const o=ids.get(q.ids[0]);
   assert.ok(q.goed<=Math.log10(o.meter)+1e-9 && Math.log10(o.meter)<q.goed+1);
   assert.equal(new Set(q.opties).size,4);
   assert.ok(q.opties.includes(q.goed));
   const r=maakVraag('reken',ids);
   const [a,b]=r.ids.map(id=>ids.get(id));
   assert.ok(r.check(b.meter/a.meter) && !r.check(a.meter/b.meter));
   const z=maakVraag('zoek',ids);
   assert.ok(z.check(ids.get(z.goed).meter) && !z.check(ids.get(z.goed).meter*10) && !z.check(ids.get(z.goed).meter/100));
   const v=maakVraag('verschil',ids);
   const [c,d]=v.ids.map(id=>ids.get(id));
   assert.ok(Math.abs(Math.log10(d.meter/c.meter)-v.goed)<0.25);
 }
});

test('zoekvraag accepteert de onderste schaalgrens, de bovenste hoort bij de volgende tienmacht', () => {
  const meter = 0.01;
  const rond = new Map([['kubus', { id: 'kubus', naam: 'Kubus', meter }]]);
  const vraag = maakVraag('zoek', rond);
  assert.equal(vraag.e, -2);
  assert.ok(vraag.check(meter));
  assert.ok(vraag.check(0.099));
  assert.ok(!vraag.check(0.00999));
  assert.ok(!vraag.check(0.1));
});

test('alle zoomobjecten hebben een eindige lengte en een tekenas', () => {
  assert.equal(new Set(voorwerpen.map(o => o.id)).size, voorwerpen.length);
  for (const o of voorwerpen) {
    assert.ok(Number.isFinite(o.m) && o.m > 0, o.id);
    assert.ok(['b', 'h'].includes(o.as), o.id);
    if (o.tw !== undefined) assert.ok(Number.isFinite(o.tw) && o.tw > 0, o.id);
    if (o.mb) assert.equal(new URL(o.mb).protocol, 'https:', o.id);
  }
  const lookup = new Map(voorwerpen.map(o => [o.id, o]));
  assert.equal(lookup.get('aardemaan').m, 384400e3);
  assert.match(lookup.get('aardemaan').t, /middelpunt.*middelpunt/);
  assert.ok(Math.abs(lookup.get('proton').m / (2 * 8.4075e-16) - 1) < .02);
  assert.equal(lookup.get('zon').m, 2 * 695700e3);
});

test('de standaardset houdt dezelfde objecten voor en na toewijzing van beeldposities', () => {
  const standaard = standaardVoorwerpen(voorwerpen).map(o => o.id);
  const metPositie = voorwerpen.map((o, index) => ({ ...o, x: index + 1, y: -index }));
  assert.ok(standaard.length > 0 && standaard.length < voorwerpen.length);
  assert.deepEqual(standaardVoorwerpen(metPositie).map(o => o.id), standaard);
});
