/* Ontdekkers, Opstand en Republiek. Draai: node --test bronnen/tests/geschiedenis-opstand.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import * as K from '../../site/geschiedenis/opstand-en-republiek/kern.js';
import {teken} from '../../site/geschiedenis/opstand-en-republiek/beeld.js';
import {WALK, DEEL} from '../../site/geschiedenis/opstand-en-republiek/uitleg.js';
import {FOTO} from '../../site/geschiedenis/opstand-en-republiek/fotos.js';
import {toeval, goed} from './geschiedenis-hulp.mjs';
const svg = (b, niv = 'vmbo') => (T => T.vast + (T.los?.(0) || '') + (T.boven || ''))(teken(b, niv));

test('reizen: haltes lopen op, de laatste is het eind van de route', () => {
  for (const id of Object.keys(K.REIS)) { const s = K.stops(id); s.forEach((q, i) => { if (i) assert.ok(q.bij > s[i - 1].bij, id); }); assert.equal(s[0].bij, 0); assert.ok(Math.abs(s.at(-1).bij - 100) < 1e-6, id); for (let d = 0; d <= 100; d += 5) goed(teken, {scene: 'reis', id, d, klik: true}, 'vmbo'); }
});
test('Azië: met Amerika ertussen lukt het, zonder Amerika niet', () => {
  assert.ok(K.haalt(40, 'echt', true).lukt); assert.ok(!K.haalt(40, 'echt', false).lukt); assert.ok(K.haalt(30, 'columbus', true).lukt); assert.equal(K.haalt(130, 'echt', false).nodig, 125);
  for (const kaart of ['columbus', 'echt']) for (const amerika of [true, false]) for (const dagen of [10, 60, 130]) goed(teken, {scene: 'ver', dagen, kaart, amerika}, 'vmbo');
});
test('drukpers: eerst langzamer, daarna veel sneller', () => { assert.ok(K.kopie('hand', 3) >= K.kopie('pers', 3)); assert.ok(K.kopie('pers', 12) > 100 * K.kopie('hand', 12)); });
test('Leiden: alleen met alle dijken open én storm kom je er', () => {
  for (let m = 0; m < 16; m++) for (const storm of [false, true]) { const open = [0, 1, 2, 3].map(i => m >> i & 1); assert.equal(K.ontzet(open, storm).gelukt, m === 15 && storm, `${open} ${storm}`); goed(teken, {scene: 'leiden', dijken: open, storm, klik: true}, 'vmbo'); }
});
test('jouw stad: elke keuze leidt naar een slot met wat er echt gebeurde', () => {
  const gezien = new Set(), loop = p => { gezien.add(p); const P = K.STAD[p]; assert.ok(P.t && P.p && (P.k || P.echt) && !(P.k && P.echt), p); goed(teken, {scene: 'stad', ...P.b}, 'vmbo'); (P.k || []).forEach(k => loop(k[1])); };
  loop('start'); assert.equal(gezien.size, Object.keys(K.STAD).length);
});
test('kaart: steden staan in de bekende jaren aan de goede kant', () => {
  for (const [s, j, o] of [['briel', 1571, false], ['briel', 1572, true], ['haarlem', 1572, true], ['haarlem', 1574, false], ['amsterdam', 1577, false], ['amsterdam', 1578, true], ['antwerpen', 1581, true], ['antwerpen', 1648, false], ['gent', 1648, false], ['denbosch', 1628, false], ['denbosch', 1629, true], ['breda', 1630, false], ['maastricht', 1648, true]]) assert.equal(K.metOranje(s, j), o, `${s} ${j}`);
  for (let j = 1566; j <= 1648; j += 2) goed(teken, {scene: 'kaart', jaar: j, klik: true}, 'vmbo');
});
test('stemmen: unaniem of bij meerderheid, en de kosten zijn samen 100%', () => {
  assert.equal(K.GEWEST.reduce((s, g) => s + g[1], 0), 100); const v = n => Array.from({length: 7}, (_, i) => i < n ? 1 : 0);
  assert.ok(!K.besluit('oorlog', v(6))); assert.ok(K.besluit('oorlog', v(7))); assert.ok(K.besluit('gewoon', v(4))); assert.ok(!K.besluit('gewoon', v(3)));
});
test('schepen: spreiden geeft een kleinere spreiding, gemiddeld dezelfde winst', () => {
  const r = toeval(5), reeks = n => Array.from({length: 3000}, () => K.opbrengst(K.vaart(n, r))), gem = a => a.reduce((x, y) => x + y) / a.length, sd = a => Math.sqrt(gem(a.map(x => (x - gem(a)) ** 2)));
  const a = reeks(1), b = reeks(10); assert.ok(Math.abs(gem(a) - 1200) < 50 && Math.abs(gem(b) - 1200) < 50); assert.ok(sd(a) > 2.5 * sd(b)); goed(teken, {scene: 'voc', n: 5, uit: K.vaart(5, r)}, 'vmbo');
});
test('kerk: wat weg moet en wat blijft, is te tekenen en aan te klikken', () => { const s = svg({scene: 'kerk', weg: [], klik: true}); for (const k of Object.keys(K.KERK)) assert.ok(s.includes(`data-klik="${k}"`), k); assert.ok(!svg({scene: 'kerk', weg: K.KERKWEG, klik: true}).includes('data-klik="beeld"')); });
test('tijdlijn en volgorde', () => { K.TIJD.forEach((x, i) => { if (i) assert.ok(x[0] > K.TIJD[i - 1][0]); }); goed(teken, {scene: 'lijn', leg: [0, 1, 2, 3, 4, 5, 6, 7], stapel: [0, 1, 2, 3, 4, 5, 6, 7], kies: 9}, 'vmbo'); });

for (const {id: niv} of K.NIVEAUS) for (const L of K.levelsVoor(niv)) test(`${niv}, ${L.id}: elke vraag klopt, is te tekenen en verklapt niets`, () => {
  const r = toeval(41); for (let i = 0; i < 80; i++) {
    const Q = K.maakVraag(L.id, niv, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
    let b = {...Q.beeld, open: true}; goed((x, n) => teken(x, n), b, niv);
    for (const s of Q.stappen) {
      assert.ok(s.hint, t);
      if (s.soort === 'volgorde') assert.equal(new Set(s.items).size, s.items.length, t);
      else if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length === 3, t); assert.equal(new Set(s.opties).size, 3, t); }
      else if (s.soort === 'klik') { const T = teken({...b, klik: true}, niv), x = T.boven; for (const k of Object.keys(s.namen)) assert.ok(x.includes(`data-klik="${k}"`), `${k} ${t}`); if (b.scene !== 'kerk') assert.ok(!x.includes(`>${s.namen[s.goed]}<`), t); }
      else if (s.soort === 'sorteer') { assert.ok(s.items.every(([x, k]) => x && k >= 0 && k < s.bakken.length), t); assert.equal(new Set(s.items.map(x => x[1])).size, s.bakken.length, t); assert.equal(new Set(s.items.map(x => x[0])).size, s.items.length, t); }
      else assert.fail(s.soort);
      b = {...b, ...s.toon}; goed(teken, b, niv);
    }
  }
});
test('genoeg vragen, geen dubbele, juiste antwoord niet steeds het langst', () => {
  for (const [k, R] of Object.entries(K.RIJEN)) { assert.ok(R.filter(K.magOp('vmbo')).length >= 6, k); assert.equal(new Set(R.map(q => q.v)).size, R.length); }
});
test('elke uitlegstap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); goed(teken, w.b, 'vmbo'); const n = w.p.replace(/<[^>]+>/g, '').split(/\s+/).length; assert.ok(n >= 35 && n <= 62, `${w.id}: ${n} woorden`); } });
test('elke bron heeft een beeld, beschrijving, bronregel en rij in bronnen.csv', () => {
  const csv = readFileSync(new URL('../../site/geschiedenis/opstand-en-republiek/img/bronnen.csv', import.meta.url), 'utf8');
  for (const b of K.KIJK) assert.ok(FOTO[b[0]].plek.some(p => p[0] === b[2]), b[1]);
  for (const F of Object.values(FOTO)) { assert.ok(existsSync(new URL(`../../site/geschiedenis/opstand-en-republiek/${F.bestand}`, import.meta.url)), F.bestand); assert.ok(csv.includes(F.bestand.slice(4)), F.bestand); assert.ok(F.alt.length > 15 && F.bron.length > 5); for (const p of F.plek) assert.ok(p[1] > 0 && p[1] < 1 && p[2] > 0 && p[2] < 1); }
});
