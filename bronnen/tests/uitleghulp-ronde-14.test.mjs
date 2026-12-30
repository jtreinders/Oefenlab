/* Hulpknoppen ronde 14 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Reactiesnelheid, Chemisch rekenen, Zuren en basen en Titreren. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const S = '../../site/scheikunde/', laad = p => import(S + p);
const RS = await laad('reactiesnelheid/uitleghulp.js'), RH = await laad('reactiesnelheid/vwo-uitleghulp.js'), CR = await laad('chemisch-rekenlab/uitleghulp.js'), CV = await laad('chemisch-rekenlab/vwo-uitleghulp.js'),
  ZB = await laad('zuren-basen/uitleghulp.js'), ZW = await laad('zuren-basen/vwo-uitleghulp.js'), TI = await laad('titreerlab-uitleghulp.js'), K = await laad('chemisch-rekenlab/kern.js'), ZM = await laad('zuren-basen/vwo-model.js');
const { WORPEN, HARDER, over } = await laad('hulpbouw.js');
const A = window.UitlegHulp.animaties, bij = (k, i) => A[k].teken(i / (A[k].fasen - 1)).svg, lees = p => readFileSync(new URL('../../site/scheikunde/' + p, import.meta.url), 'utf8');
const plat = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '), staat = (h, ...s) => s.forEach(x => assert.ok(plat(h).includes(x), `"${x}" staat er niet`));
const dingen = (svg, begin) => [...svg.matchAll(/data-id="([^"]+)" data-soort="([^"]+)" opacity="([\d.]+)" transform="translate\(([-\d.]+) ([-\d.]+)\)"/g)].filter(m => new RegExp(`^${begin}\\d*$`).test(m[1])).map(m => ({ id: m[1], x: +m[4], y: +m[5] }));
const maat = (svg, id, wat) => +svg.match(new RegExp(`data-id="${id}"[^>]*>\\s*<rect[^>]* ${wat}="([\\d.]+)"`))[1];

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN', () => {
  const eigen = Object.keys(A).filter(k => !k.endsWith('-oppervlak')); assert.ok(eigen.length >= 50);   // de blokjes van …-oppervlak worden bij Massa gekeurd
  for (const k of eigen) { const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); }
});
test('elke animatie wordt gebruikt en elke gevraagde animatie bestaat', () => {
  const tekst = [RS, RH, CR, CV, ZB, ZW, TI].flatMap(m => Object.values(m.HULP)).map(h => (h.snap || '') + (h.meer || '')).join(''), gevraagd = [...tekst.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual([...new Set(gevraagd)].sort(), Object.keys(A).sort());
});
test('elk lab hervat één keer; Speel alles af stopt als de leerling hulp opent', () => {
  for (const p of ['titreerlab.html', ...['reactiesnelheid', 'chemisch-rekenlab', 'zuren-basen'].flatMap(m => [m + '/index.html', m + '/vwo-app.js'])]) assert.equal(tel(lees(p), 'UitlegHulp.hervat()'), 1, p);
  for (const p of ['titreerlab.html', 'reactiesnelheid/index.html', 'reactiesnelheid/vwo-app.js', 'chemisch-rekenlab/index.html', 'zuren-basen/index.html']) assert.ok(lees(p).includes(".closest('.uh-knop')"), p);
});
test('chemisch rekenen: elke stap van elk soort voorbeeld krijgt de goede ID', () => {
  const rx = id => K.REACTIES.find(r => r.id === id), een = K.fasenEen({ rx: rx('mg-o2'), a: 'Mg', b: 'MgO', m: 12, eenheid: 'g' });
  assert.equal(een.length, CR.STAPPEN.een.length); assert.match(een[5].t + een[5].p, /1/);
  for (const v of [{ rx: 'mg-o2', x: 'Mg', y: 'O2', p: 'MgO', mx: 12, my: 6, vraag: 'product' }, { rx: 'c-o2', x: 'C', y: 'O2', p: 'CO2', mx: 12, my: 40, vraag: 'rest' }]) {
    const L = K.overmaatFasen(K.overmaatInfo({ ...v, rx: rx(v.rx), eenheid: 'g' })), ids = CR.stapIds('over', L);
    assert.equal(ids.length, L.length); assert.equal(new Set(ids).size, ids.length); assert.ok(ids.every(id => CR.HULP[id])); assert.equal(ids.at(-1), 'co-antwoord'); assert.match(L[6].t, /[Vv]ergelijk/);
  }
  const pct = K.procentFasen({ soort: 'massa', ctx: K.PROCENT_CONTEXT.massa[0], type: 'deel', M: 500, p: 8, m: 40 }); assert.equal(pct.length, CR.STAPPEN.pct.length);
});
test('reactiesnelheid: het aantal ballen over het hek klopt met de tekst', () => {
  assert.deepEqual([over(75, WORPEN), over(75, HARDER)], [2, 4]);
  for (const [k, i, n] of [['rs-hek', 1, 2], ['rs-hek', 3, 4], ['rh-hek', 1, 2], ['rh-warm', 2, 4], ['rh-laag', 2, 4]]) assert.equal(dingen(bij(k, i), 'b').filter(p => p.x > 184).length, n, k);
  const t = bij('rh-twee', 2); assert.equal(tel(t, '>I</text>'), 6); assert.equal(tel(t, '>H</text>'), 6);
  assert.ok(Math.abs(Math.sqrt(308 / 298) - 1.0166) < 1e-3); assert.ok(Math.abs(maat(bij('rh-winst', 2), 'b', 'height') / maat(bij('rh-winst', 0), 'b', 'height') - 2) < .01);
});
test('chemisch rekenen vmbo: tosti’s, appels, benzine, siroop en driewieler', () => {
  assert.equal(600 / 4 * 6, 900); assert.equal(20 / 200 * 100, 10); assert.equal(5 + 3 * 1, 8);
  const mol = 1 / 114.2; assert.equal((mol * 12.5 * 32).toFixed(1), '3.5'); assert.equal((mol * 8 * 44).toFixed(1), '3.1'); assert.equal((mol * 9 * 18).toFixed(1), '1.4');
  const o = bij('co-tostis', 1); assert.equal(dingen(o, 'b').length, 6); assert.equal(dingen(o, 'k').length, 5); assert.equal(dingen(o, 'k').filter(p => p.y > 120).length, 2);
  assert.equal(maat(bij('cp-siroop', 1), 'w', 'width') / maat(bij('cp-siroop', 1), 's', 'width'), 9);
});
test('chemisch rekenen havo/vwo: elk getal in de hulpteksten klopt', () => {
  assert.ok(Math.abs(6.02e23 * 1e-9 / 33.5e9 / 1000 - 18) < .1); assert.equal(60 / 7.5, 8); assert.equal(100 * .9 / 50, 1.8); assert.equal(12 / 4e6 * 1e6, 3);
  assert.equal((2 * 8.314 * 320 / 1.2e5).toFixed(4), '0.0443'); assert.equal((2 * 8.314 * 320 / 1.2e5 * 1000).toFixed(1), '44.3'); staat(CV.HULP['cv-gaswet'].snap, '0,0443', '44,3 L');
  assert.equal(400 / 20, 20); assert.ok(Math.abs(3 / 20 - .15) < 1e-12); assert.equal(dingen(bij('cv-popcorn', 1), 'm').length, 20); assert.equal(17 / 20, .85); assert.equal(tel(bij('cv-popcorn', 1), '#fffbe8'), 17);
  assert.equal(dingen(bij('cv-ondermaat', 2), 'p').length, 12); assert.equal(dingen(bij('cv-ondermaat', 2), 'b').length, 5);
  for (const i of [0, 1, 2]) assert.equal(dingen(bij('cv-verdunnen', i), 'p').length, 8);
});
test('zuren en basen vmbo: stippen × 10, paren en wip', () => {
  assert.deepEqual([...bij('zb-tien', 2).matchAll(/data-n="(\d+)"/g)].map(m => +m[1]).sort((a, b) => a - b), [1, 10, 100]);
  const p = bij('zb-paren', 1); assert.deepEqual([dingen(p, 'h').length, dingen(p, 'o').length, dingen(p, 'w').length], [5, 3, 3]);
  const w = bij('z3-wip', 2); assert.equal(tel(w, 'data-blok="zuur"'), tel(w, 'data-blok="base"'));
  assert.ok(!/[⁺⁻₂₃]/.test(Object.entries(ZB.HULP).filter(([k]) => k.startsWith('z3-')).map(([, h]) => (h.snap || '') + (h.meer || '')).join('')), 'geen formules op 3TL');
});
test('zuren en basen havo/vwo: elk rekenvoorbeeld klopt', () => {
  const pH = h => -Math.log10(h), H = ZW.HULP; assert.equal(Math.round(55.5 / 1e-7 / 1e6), 555); assert.ok(Math.abs(8.2e9 / 5.55e8 - 15) < .5); assert.equal(dingen(bij('zw-aarde', 1), 'm').length, 15);
  for (const [h, t] of [[6e-3, '2,22'], [6e-5, '4,22'], [6e-8, '7,22']]) { assert.equal(pH(h).toFixed(2).replace('.', ','), t); staat(H['zw-afronden'].snap, t); }
  assert.ok(Math.abs(1e-14 / 2e-3 - 5e-12) < 1e-24); assert.ok(!lees('zuren-basen/vwo-model.js').includes("'KNO₂'"));
  assert.ok(Math.abs((40 * .3 - 10 * .2) / 50 - .2) < 1e-12); assert.equal(pH(.2).toFixed(2), '0.70'); assert.ok(Math.abs(Math.sqrt(2e-6 * .5) - 1e-3) < 1e-12);
  const c = 1e-3, Kz = 1e-4, x = (-Kz + Math.sqrt(Kz * Kz + 4 * Kz * c)) / 2; assert.equal((x * 1e4).toFixed(1), '2.7'); assert.equal(pH(x).toFixed(2), '3.57'); assert.equal((Math.sqrt(Kz * c) * 1e4).toFixed(1), '3.2'); assert.equal(pH(Math.sqrt(Kz * c)).toFixed(2), '3.50');
  assert.equal(+bij('zw-honderd', 1).match(/data-vol="(\d+)"/)[1], 100 - Math.round(x / c * 100)); assert.equal(tel(bij('zw-half', 2), '>HZ<'), tel(bij('zw-half', 2), '>Z⁻<'));
  for (const f of ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻']) { const kz = ZM.alsZuur(f).kz; const t = ZM.wet(kz); assert.ok(A['zw-trap'].teken(['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻'].indexOf(f) / 3).svg.includes(t), f + ' ' + t); }
});
test('titreren: de sprong is nagerekend en het voorbeeld klopt', () => {
  const pH = v => { const n = 1 - .1 * v, V = 30 + v; return Math.abs(n) < 1e-9 ? 7 : n > 0 ? -Math.log10(n / V) : 14 + Math.log10(-n / V); };
  [[9.9, '3,6'], [9.95, '3,9'], [10, '7,0'], [10.05, '10,1']].forEach(([v, t], i) => { assert.equal(pH(v).toFixed(1).replace('.', ','), t); assert.ok(bij('ti-sprong', i).includes('pH ' + t)); });
  assert.equal(12368 - 12350, 18); assert.equal(+(.2 * 15).toFixed(2), 3); assert.equal(+(3 / 25).toFixed(3), .12); for (const i of [0, 1, 2]) assert.equal(dingen(bij('ti-water', i), 'p').length, 8);
});
test('besluiten uit #2619: geen tanken, zout als katalysator of steken meer; geen dubbel goede afleider bij de maagtablet', async () => {
  assert.ok(!/brandstof tanken|sneller roesten/.test(lees('reactiesnelheid/index.html')));
  for (const p of ['zuren-basen/index.html', 'zuren-basen/kern.js', '../toetslab/banken/water-3tl.vragen.js', '../speelhal/outlabrun/vragen.js']) assert.ok(!/wesp|bijengif/i.test(lees(p)), p);
  const Z = await laad('zuren-basen/kern.js'), gezien = new Set();
  for (let i = 0; i < 1500; i++) {
    const q = Z.maakVraag(35, null); if (q.tag !== 'reactieschema') continue;
    const maag = q.ask.includes('maagtablet'); if (maag || q.ask.includes('citroensap')) gezien.add(maag);
    for (const s of q.stappen) { assert.equal(new Set(s.opties).size, s.opties.length); if (maag) assert.ok(!s.opties.includes('zoutzuur') && !s.opties.includes('kalk'), s.opties.join()); }
  }
  assert.equal(gezien.size, 2);
});
