// Oefenen: het beeld, de uitleesvakjes en de grafiek tonen geen antwoord dat de leerling nog moet geven (#2041).
// node --test bronnen/kracht-en-beweging/tests/antwoord-in-beeld.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';

// Klein nep-DOM: elk element onthoudt alleen zijn innerHTML. Genoeg om de echte tekenfuncties te draaien.
const elementen = new Map();
const element = () => ({innerHTML: '', textContent: '', hidden: false, value: '', style: {}, dataset: {}, classList: {add() {}, remove() {}, toggle() {}},
  setAttribute() {}, getAttribute: () => null, addEventListener() {}, focus() {}, remove() {}, append() {}, after() {}, querySelector: () => element(), querySelectorAll: () => []});
const zoek = s => { if (!elementen.has(s)) elementen.set(s, element()); return elementen.get(s); };
globalThis.window = globalThis;
globalThis.document = {querySelector: zoek, getElementById: id => zoek('#' + id), querySelectorAll: () => [], addEventListener() {}, body: element(), hidden: false, createElement: element};
globalThis.location = {hash: '', search: '', pathname: '/'};
globalThis.history = {replaceState() {}};
globalThis.localStorage = {getItem: () => null, setItem() {}};
globalThis.matchMedia = () => ({matches: true, addEventListener() {}});
globalThis.Image = class {};
globalThis.requestAnimationFrame = () => 0; globalThis.cancelAnimationFrame = () => {};

await import('../../../site/natuurkunde/kracht-en-beweging/app.js');
const K = globalThis.KrachtBeweging;
const kaal = s => s.replace(/<tspan[^>]*>|<\/tspan>/g, '').replace(/<[^>]*>/g, ' ').replace(/[\u00a0\u202f]/g, ' ').replace(/&nbsp;/g, ' ');
const beeld = () => ({scene: kaal(zoek('#scene').innerHTML.replace(/<g class="(krachtenschaal|as)">.*?<\/g>/gs, ' ')), // zonder schaallijnen en meetlatten
   uitlees: kaal(zoek('#uitlees').innerHTML), grafiek: kaal(zoek('#grafiek').innerHTML), schaal: zoek('#scene').innerHTML.includes('class="krachtenschaal"')});
// Alle getallen met hun eenheid: [waarde, eenheid]
const metEenheid = s => [...s.matchAll(/(-?\d{1,3}(?:[ .]\d{3})+(?:,\d+)?|-?\d+(?:,\d+)?) ?(m\/s²|m\/s|km\/h|kg|N|J|m|s)(?![\w/²])/g)].map(m => [Number(m[1].replace(/[ .]/g, '').replace(',', '.')), m[2]]);

test('geen enkel gevraagd getal staat vooraf in het beeld', () => {
  const gelekt = new Map();
  for (const niveau of [2, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15]) for (let n = 0; n < 400; n++) {
    const q = K.MAAK[niveau](), vraag = kaal(q.ask + ' ' + q.big), bekend = metEenheid(vraag);
    K.zet(q.beeld.deel, q.beeld.o);
    const b = beeld(), zichtbaar = metEenheid(b.scene + ' ; ' + b.uitlees);
    for (const st of q.stappen) {
      if (st.opts) continue;
      const zelfde = ([v, e]) => e === st.unit && Math.abs(v - st.a) <= Math.max(.005, Math.abs(st.a) * .002);
      if (bekend.some(zelfde) || st.a === 0) continue; // staat al in de vraag, of 0 zoals bij de start
      const i = zichtbaar.find(zelfde);
      if (i) gelekt.set(`${niveau}: ${q.big} | ${st.l}`, `${i[0]} ${i[1]} — ${vraag}`);
    }
  }
  assert.deepEqual([...gelekt], []);
});

test('een gevraagde kracht heeft een vraagteken en geen krachtenschaal; na het antwoord wel de juiste waarde', () => {
  const gezien = new Set();
  for (const [niveau, tekst] of [[4, 'Hoe groot is de nettokracht op de auto?'], [4, 'Bereken de vertraging en de remkracht (de nettokracht).'], [5, 'Bereken de hijskracht en de arbeid.'], [13, 'Hoe groot is de schuifwrijving op de kist?'], [14, 'Bereken de luchtwrijving.']]) {
    for (let n = 0; n < 400 && !gezien.has(tekst); n++) {
      const q = K.MAAK[niveau](); if (q.big !== tekst) continue;
      gezien.add(tekst);
      K.zet(q.beeld.deel, q.beeld.o); let b = beeld();
      assert.match(b.scene, /(F ?net = |hijskracht |wrijvingskracht |luchtwrijving )\?/, tekst);
      assert.equal(b.schaal, false, tekst);
      K.zet(q.beeld.deel, {...q.beeld.o, verberg: {}}); b = beeld();
      const F = q.stappen.find(s => s.unit === 'N').a;
      assert.ok(metEenheid(b.scene).some(([v, e]) => e === 'N' && Math.abs(v - F) <= Math.max(.5, F * .002)), `${tekst}: ${F} N staat niet in ${b.scene}`);
      assert.equal(b.schaal, true, tekst);
    }
    assert.ok(gezien.has(tekst), tekst);
  }
});

test('traagheid: de versnelling en de soort beweging staan niet in het beeld', () => {
  for (let n = 0; n < 300; n++) {
    const q = K.MAAK[3](); K.zet(q.beeld.deel, q.beeld.o); const b = beeld();
    if (/versnelt het snelst|langste remweg/.test(q.ask)) assert.doesNotMatch(b.scene, /m\/s²/);
    if (/versnelling a = 0|nettokracht is 0 N/.test(q.ask)) assert.doesNotMatch(b.scene, /constante snelheid/);
  }
});

test('Vrij proberen toont alle waarden gewoon', () => {
  for (const [deel, o] of [['rit', {vt: 'auto', v: 10}], ['trek', {}], ['trek', {modus: 'afremmen'}], ['arbeid', {soort: 'kist'}], ['arbeid', {soort: 'kraan'}], ['val', {}], ['pijp', {}]]) {
    K.zet(deel, o); const b = beeld(); assert.doesNotMatch(b.scene + b.uitlees, /\?|NaN|undefined/, deel);
  }
});

test('het beeld toont de massa, kracht en snelheid uit de vraag (#2415)', () => {
  const gezien = new Set();
  for (const [niveau, soort] of [[4, 'Bereken de versnelling.'], [7, 'Bereken de bewegingsenergie.'], [12, 'Bereken de versnelling op dit moment.'], [13, 'Bereken de versnelling van de sprinter.']]) for (let n = 0; n < 500; n++) {
    const q = K.MAAK[niveau](); if (q.big !== soort) continue;
    K.zet(q.beeld.deel, {...q.beeld.o, verberg: {}}); const b = beeld(), staat = metEenheid(b.scene + ' ; ' + b.uitlees);
    for (const [v, e] of metEenheid(kaal(q.ask)).filter(([, e]) => ['kg', 'N', 'm/s'].includes(e))) {
      if (/km\/h/.test(q.ask) && e === 'kg') continue; // de auto die 36 km/h rijdt: het beeld noemt geen massa
      assert.ok(staat.some(([x, y]) => y === e && Math.abs(x - v) <= Math.max(.005, v * .002)), `${v} ${e} niet in beeld: ${q.ask}\n${b.scene}`);
    }
    if (niveau === 12 || niveau === 13 || q.beeld.deel === 'een') { const a = q.stappen.at(-1); assert.ok(staat.some(([x, y]) => y === a.unit && Math.abs(x - a.a) <= Math.max(.06, a.a * .005)), `antwoord ${a.a} ${a.unit} niet in beeld: ${q.ask}`); }
    gezien.add(q.ask.split(' ').slice(0, 2).join(' '));
  }
  for (const wie of ['Een scooter', 'Een fietser', 'Een hardloper', 'Een voetbal', 'Een skateboarder', 'Een parachutist', 'Een sprinter']) assert.ok(gezien.has(wie), wie);
});
