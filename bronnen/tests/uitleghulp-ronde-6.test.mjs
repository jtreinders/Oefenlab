// Hulpknoppen in zes biologielabs voor onderbouw en vmbo (#2276, ronde 6): de animaties en de getallen in de hulpteksten.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tijden, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const SITE = '../../site/biologie/', LABS = { fotosynthese: 'FOTOSYNTHESE', spijsvertering: 'SPIJSVERTERING', bloedsomloop: 'BLOEDSOMLOOP', ademhaling: 'ADEMHALING', voortplanting: 'VOORTPLANTING', 'ecosysteemlab-hulp': 'ECOSYSTEMEN' };
await import(SITE + 'hulpbeeld.js');
for (const m of Object.keys(LABS)) { await import(`${SITE}${m}/hulpbeelden.js`); await import(`${SITE}${m}/uitleghulp.js`); }
const A = window.UitlegHulp.animaties, H = lab => window['HULP_' + lab], kaal = s => s.replace(/<[^>]+>/g, ' ');
const teksten = lab => Object.entries(H(lab)).filter(([k]) => k !== 'vervolg').flatMap(([k, h]) => ['snap', 'meer'].filter(s => h[s]).map(s => [k, s, h[s]]));

test('elke animatie: één zin per beeld, leesbare letters, geen NaN', () => {
  for (const [naam, a] of Object.entries(A)) {
    try { keur({ beeld: t => a.teken(t), teksten: () => a.teksten, FASEN: a.fasen }); } catch (e) { e.message = `${naam}: ${e.message}`; throw e; }
  }
});
test('elke animatie wordt gebruikt en elk lab gebruikt alleen zijn eigen animaties', () => {
  const gebruikt = Object.values(LABS).flatMap(l => teksten(l).flatMap(([, , t]) => [...t.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1])));
  assert.deepEqual([...new Set(gebruikt)].sort(), Object.keys(A).sort());
});
test('de hulp is kort: hoogstens 75 woorden, en zonder verwijzing naar een hoofdstuk of boek', () => {
  for (const l of Object.values(LABS)) for (const [k, s, t] of teksten(l)) {
    const n = kaal(t).split(/\s+/).filter(Boolean).length; assert(n <= 75, `${l} ${k} ${s}: ${n} woorden`); assert.doesNotMatch(kaal(t), /hoofdstuk|je boek|Vivo|Nova/i);
  }
});
test('Fietsen: nooit meer fietsen dan frames, en het beeld klopt met de zin', () => {
  const m = A['foto-fietsen'].model; assert.deepEqual(m.wielen.map(m.fietsen), [1, 2, 3, 3]);
  m.wielen.forEach((w, i) => { const b = A['foto-fietsen'].teken(i / 3); assert(b.svg.includes(`${w} wielen → ${m.fietsen(w)}`)); assert.equal(tel(b.svg, '<circle'), w); });
});
test('Munten: netto = erin − eruit', () => {
  assert.match(A['foto-munten'].teken(1).svg, />8 − 5 = 3</); assert.match(A['foto-munten'].teksten.at(-1), /3 euro over/);
  assert.match(A['foto-schuld'].teken(1).svg, />0 − 2 = −2</); assert.match(A['foto-schuld'].teksten.at(-1), /2 euro in de min/);
});
test('Boom: ruim 70 kilo erbij, minder dan 1 kilo aarde eraf', () => {
  const { boom, aarde } = A['foto-boom'].model; assert(boom[1] - boom[0] > 70); assert(aarde[0] - aarde[1] <= .1001);
});
test('Vetdruppel: evenveel vet, 2 en 4 keer zo veel buitenkant', () => {
  for (const v of A['eten-vetdruppel'].model) { assert(Math.abs(v.n * v.straal ** 3 - 1) < 1e-9); assert(Math.abs(v.n * v.straal ** 2 - v.buitenkant) < 1e-9); }
  assert.deepEqual(A['eten-vetdruppel'].model.map(v => Math.round(v.buitenkant)), [1, 2, 4]);
  [1, 8, 64].forEach((n, i) => { const r = [...A['eten-vetdruppel'].teken(i / 2).svg.matchAll(/ r="([\d.]+)" fill="#f2d64b"/g)].map(x => +x[1]); assert.equal(r.length, n); assert(r.every(x => x === 40 / Math.cbrt(n))); });
});
test('Darmvlokken: de uitgerolde rand is 4 keer zo lang', () => { assert.equal(A['eten-vlokken'].model.keer, 4); });
test('Touw: met vaste punten is een korter touw platter', () => {
  const { booghoogte, lang, kort, BREED } = A['adem-touw'].model; assert(kort > BREED); let v = Infinity; for (let L = lang; L >= kort; L -= 5) { const h = booghoogte(L); assert(h < v); v = h; }
  const h = booghoogte(lang), r = (BREED ** 2 / 4 + h * h) / (2 * h), hoek = 2 * Math.atan2(BREED / 2, r - h); assert(Math.abs(r * hoek - lang) < .01, 'de getekende boog heeft de opgegeven lengte');
});
test('Lokalen: 12 leerlingen, van 10 en 2 naar 6 en 6; het aantal in beeld klopt', () => {
  const a = A['adem-lokalen']; a.model.stand.forEach(([l, r], i) => { assert.equal(l + r, 12); const xs = [...a.teken(i / 2).svg.matchAll(/<circle cx="([\d.]+)"/g)].map(m => +m[1]); assert.equal(xs.filter(x => x < 180).length, l); assert.equal(xs.filter(x => x > 180).length, r); });
});
test('Bus: vier stoelen, met twee CO blijven er twee over voor zuurstof', () => {
  const s = i => A['adem-bus'].teken(i / 3).svg; assert.equal(tel(s(0), '>O₂<'), 4); assert.equal(tel(s(1), '>O₂<'), 0); assert.equal(tel(s(2), '>CO<'), 2); assert.equal(tel(s(3), '>CO<'), 2); assert.equal(tel(s(3), '>O₂<'), 2);
});
test('De 8: het treintje komt twee keer langs het hart en is alleen tussen longen en organen zuurstofrijk', () => {
  const { baan, rijk, CX } = A['bloed-acht'].model; for (const s of [0, 2, 4]) { const [x, y] = baan(s); assert(Math.abs(x - CX) < .01 && Math.abs(y - 112) < .01); }
  assert(baan(1)[1] < 60 && baan(3)[1] > 160); assert.deepEqual([.5, 1.5, 2.5, 3.5].map(rijk), [false, true, true, false]);
});
test('Beek: tien beekjes van een vijfde zijn samen twee keer zo breed, dus half zo snel', () => {
  const m = A['bloed-beek'].model; assert.equal(m.breedte, 2); assert.equal(m.snelheid, .5); assert.equal(10 * 2, 20);
});
test('Terugtellen: het laatste stuk is altijd 14 dagen, met andere cycli dan in de uitleg en de vragen', () => {
  const { cycli, dag } = A['vp-terugtellen'].model; assert.deepEqual(cycli.map(dag), [16, 12]);
  const bron = ['vp-uitleg.js', 'vp-vragen.js'].map(f => readFileSync(new URL(`${SITE}voortplanting/${f}`, import.meta.url), 'utf8')).join(''); for (const c of cycli) assert(!bron.includes(`cyclus van ${c} dagen`));
  for (const [i, c] of [[1, 30], [3, 26]]) { const s = A['vp-terugtellen'].teken(i / 3).svg; assert.equal(tel(s, 'fill="#f4b03c"'), 14); assert(s.includes(`${c} − 14 = ${c - 14}`)); }
});
test('Energie: 100, 10, 1; en acht steentjes blijven acht steentjes', () => {
  assert.deepEqual(A['eco-tien'].model, [100, 10, 1]); const s = A['eco-tien'].teken(1).svg; assert.equal(tel(s, 'fill="#f4b03c"'), 10); assert.equal(tel(s, 'fill="#e39bc4"'), 1);
  for (const t of tijden(40)) assert.equal(tel(A['eco-lego'].teken(t).svg, 'width="30" height="18"'), 8);
});
test('de losse sommen in de hulpteksten kloppen', () => {
  const b = H('BLOEDSOMLOOP'), a = H('ADEMHALING');
  assert(b['vijf-liter'].meer.includes('24 × 60 = 1440') && 24 * 60 === 1440 && b['vijf-liter'].meer.includes('5 × 1440 = <b>7200 liter</b>') && 5 * 1440 === 7200); assert.equal(7200 / 150, 48);
  assert(b.nieren.meer.includes('178,5 van de 180') && 180 - 1.5 === 178.5);
  const perSeconde = 25e12 / (120 * 86400); assert(perSeconde > 1.8e6 && perSeconde < 2.6e6);
  assert(a.energie.meer.includes('25 leerlingen') && a.energie.meer.includes('2500 watt') && 25 * 100 === 2500);
});
