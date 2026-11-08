// A4c — sneeuwmodel: massabehoud, natuurkundige grenzen en toetsing aan de stationsnormalen.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {simuleerJaar, sneeuwdeel, SNEEUW_STANDAARD} from '../kern/sneeuw.mjs';
import {NORMALEN} from '../klimaatnormalen.mjs';
const C = NORMALEN.canada, jaar = (o = {}) => simuleerJaar(C.temperatuur, C.neerslag, o);

test('massabehoud: neerslag = regen + sneeuw; sneeuw = smelt + verandering van de voorraad', () => {
  for (const verschil of [-6, -2, 0, 3, 6]) for (const ddf of [2, 3, 6]) {
    const {maanden} = jaar({verschil, ddf});
    let vorig = maanden.at(-1).voorraad; // tweede ronde begint met de eindvoorraad
    for (const m of maanden) {
      assert.ok(Math.abs(m.regen + m.sneeuwval - m.neerslag) < 1e-9);
      assert.ok(Math.abs(vorig + m.sneeuwval - m.smelt - m.voorraad) < 1e-9);
      assert.ok(m.voorraad >= 0 && m.smelt >= 0 && m.regen >= 0);
      vorig = m.voorraad;
    }
  }
});

test('natuurkundige grenzen: geen smelt bij gemiddeld 0 °C of kouder; geen sneeuwval bij warm weer', () => {
  for (const m of jaar().maanden) {
    if (m.temperatuur <= 0) assert.equal(m.smelt, 0, m.naam);
    if (m.temperatuur >= SNEEUW_STANDAARD.regenBoven) assert.equal(m.sneeuwval, 0, m.naam);
  }
  assert.equal(sneeuwdeel(-10), 1); assert.equal(sneeuwdeel(10), 0); assert.ok(sneeuwdeel(1) > 0 && sneeuwdeel(1) < 1);
});

test('toetsing aan Stony Rapids 1981–2010: sneeuw per jaar, smeltmaand en sneeuwvrije zomer', () => {
  const {maanden, samenvatting: s} = jaar();
  // Gemeten sneeuw als water: totale neerslag min regen = 144 mm. Model binnen 15 %.
  const gemeten = C.neerslag.reduce((a, b) => a + b, 0) - C.regen.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(s.sneeuwJaar - gemeten) / gemeten < .15, `model ${s.sneeuwJaar.toFixed(0)} mm, gemeten ${gemeten.toFixed(0)} mm`);
  // Per maand: waar het station vooral sneeuw meet, berekent het model ook vooral sneeuw.
  for (let m = 0; m < 12; m++) { const gem = 1 - C.regen[m] / C.neerslag[m], mod = sneeuwdeel(C.temperatuur[m]); assert.ok(Math.abs(gem - mod) < .45, `maand ${m + 1}: gemeten ${gem.toFixed(2)}, model ${mod.toFixed(2)}`); }
  // Hele bereik van de graaddagfactor: de sneeuw smelt in mei; juni–september sneeuwvrij.
  for (const ddf of [2, 3, 4, 6]) { const r = jaar({ddf}); assert.equal(r.samenvatting.smeltPiekMaand, 4, `ddf ${ddf}`); for (const m of r.maanden) if ([5, 6, 7, 8].includes(m.maand)) assert.ok(m.voorraad < 1); }
  assert.ok(s.piek > 100 && s.piek < 200, `piek ${s.piek.toFixed(0)} mm`);
  assert.equal(s.blijvend, false);
});

test('gedachte-experiment: warmer = minder sneeuwmaanden; veel kouder = sneeuw blijft liggen', () => {
  let vorig = Infinity;
  for (const verschil of [0, 2, 4, 6, 8]) { const n = jaar({verschil}).samenvatting.sneeuwmaanden; assert.ok(n <= vorig); vorig = n; }
  assert.ok(jaar({verschil: 6}).samenvatting.sneeuwmaanden < jaar().samenvatting.sneeuwmaanden);
  assert.equal(jaar({verschil: -18}).samenvatting.blijvend, true);
  assert.throws(() => simuleerJaar([1], [1]), /twaalf/);
});

test('normalen horen bij een locatie uit het register met een zomer- en een winterbeeld', async () => {
  const {locatie} = await import('../klimaatlocaties.mjs');
  const {scenesVoor} = await import('../beeld/scenes.mjs');
  for (const [id, n] of Object.entries(NORMALEN)) {
    assert.ok(locatie(id), id);
    assert.deepEqual(scenesVoor(id).map(s => s.geo.seizoen), ['zomer', 'winter']);
    for (const k of ['temperatuur', 'neerslag', 'regen']) assert.equal(n[k].length, 12);
    assert.ok(n.bron && n.periode && n.station);
    n.regen.forEach((r, i) => assert.ok(r <= n.neerslag[i] + 1e-9, 'regen ≤ neerslag'));
  }
});

test('jaarbalans gebruikt de echte beginvoorraad, ook bij blijvend accumulerende sneeuw',()=>{
 for(const verschil of [-50,-18,0,6,45]){
  const r=jaar({verschil});assert.ok(Math.abs(r.balans.residu)<1e-8);
  for(const [i,m] of r.maanden.entries()){
   if(i)assert.equal(m.beginvoorraad,r.maanden[i-1].voorraad);
   assert.ok(Math.abs(m.beginvoorraad+m.sneeuwval-m.smelt-m.voorraad)<1e-8);
  }
 }
 const koud=jaar({verschil:-50});assert.ok(koud.balans.opslag>0);assert.ok(koud.maanden[0].beginvoorraad>0);
});
test('sneeuwjaar weigert ongeldige niet-eindige gegevens en onmogelijke maandinstellingen',()=>{
 for(const v of [NaN,Infinity,'5',null]){assert.throws(()=>simuleerJaar(Array(12).fill(v),C.neerslag));assert.throws(()=>simuleerJaar(C.temperatuur,Array(12).fill(v)));assert.throws(()=>sneeuwdeel(v));}
 assert.throws(()=>simuleerJaar(C.temperatuur,Array(12).fill(-1)));
 for(const o of [{startMaand:12},{startMaand:-1},{startMaand:1.5},{ddf:Infinity},{verschil:NaN},{regenBoven:-2},{onbekend:1},null])assert.throws(()=>jaar(o));
});
