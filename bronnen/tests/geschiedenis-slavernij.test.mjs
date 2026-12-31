/* Slavernij en kolonisatie. Draai: node --test bronnen/tests/geschiedenis-slavernij.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import * as K from '../../site/geschiedenis/slavernij-en-kolonisatie/kern.js';
import {teken} from '../../site/geschiedenis/slavernij-en-kolonisatie/beeld.js';
import {WALK, DEEL} from '../../site/geschiedenis/slavernij-en-kolonisatie/uitleg.js';
import {FOTO} from '../../site/geschiedenis/slavernij-en-kolonisatie/fotos.js';
import {toeval, goed} from './geschiedenis-hulp.mjs';
const map = new URL('../../site/geschiedenis/slavernij-en-kolonisatie/', import.meta.url);

test('feiten: jaren, aantallen en volgorde kloppen met elkaar', () => {
  assert.deepEqual(K.KAART.map(k => k.jaar), [...K.KAART.map(k => k.jaar)].sort((a, b) => a - b)); assert.equal(K.KAART.length, 10);
  for (const [i, kolom] of [[1, 0], [2, 1]]) assert.ok(Math.abs(K.AANTAL.reduce((s, q) => s + q[i], 0) - K.TOTAAL[kolom]) < 20, `som van kolom ${i}`);
  assert.deepEqual(K.AFSCHAF.map(q => q.jaar), [...K.AFSCHAF.map(q => q.jaar)].sort((a, b) => a - b));
  const op = j => K.KOL.filter(k => K.actief(k, j)).map(k => k.id);
  assert.ok(!op(1615).length); assert.ok(op(1650).includes('nn') && !op(1664).includes('nn')); assert.ok(op(1974).includes('sur') && !op(1975).includes('sur')); assert.deepEqual(op(2025), ['car']);
});
for (const {id: niv} of K.NIVEAUS) for (const L of K.levelsVoor(niv)) test(`${niv}, ${L.id}: elke vraag klopt en is te tekenen`, () => {
  const r = toeval(41); if (K.RIJEN[L.id]) { const R = K.RIJEN[L.id].filter(K.magOp(niv)); assert.ok(R.length >= 8); assert.equal(new Set(R.map(q => q.v)).size, R.length); }
  for (let i = 0; i < 60; i++) {
    const Q = K.maakVraag(L.id, niv, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|null/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
    let b = {...Q.beeld, open: true}; goed(teken, b, niv);
    for (const s of Q.stappen) {
      assert.ok(s.hint, t);
      if (s.soort === 'volgorde') assert.equal(new Set(s.items).size, s.items.length, t);
      else if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length === 3, t); assert.equal(new Set(s.opties).size, 3, t); }
      else if (s.soort === 'getal') assert.ok(Number.isFinite(s.antwoord) && s.antwoord > 0, t);
      else if (s.soort === 'klik') { assert.ok(s.namen[s.goed], t); assert.ok((T => T.vast + (T.boven || ''))(teken({...b, klik: true}, niv)).includes(`data-klik="${s.goed}"`), t); }
      else if (s.soort === 'sorteer') { assert.equal(s.bakken.length, 3); assert.ok(s.items.every(([x, k]) => x && k >= 0 && k < 3), t); assert.equal(new Set(s.items.map(x => x[1])).size, 3); }
      else assert.fail(s.soort);
      b = {...b, ...s.toon}; goed(teken, b, niv);
    }
  }
});
test('elke stand in Vrij proberen is te tekenen', () => {
  for (const jaar of [1615, 1624, 1664, 1700, 1863, 2025]) for (const kies of [null, ...K.KOL.map(k => k.id)]) goed(teken, {scene: 'kolonie', jaar, kies, klik: true}, 'vmbo');
  for (const kies of [null, ...Object.keys(K.PLANT)]) goed(teken, {scene: 'plantage', kies, klik: true}, 'vmbo');
  for (const [f, b] of Object.entries(K.BRON)) { assert.ok(FOTO[f]); b.punten.forEach((p, i) => { assert.ok(p[0] > 0 && p[0] < 1 && p[1] > 0 && p[1] < 1); goed(teken, {scene: 'bron', f, kies: `p${i}`, klik: true}, 'vmbo'); }); }
  for (const m of K.MENS) { assert.ok(K.VORM[m.vorm]); goed(teken, {scene: 'mensen', kies: m.id, vorm: m.vorm, klik: true}, 'vmbo'); }
  K.AANTAL.forEach((q, i) => { for (const nl of [true, false]) goed(teken, {scene: 'aantal', i, nl, klik: true}, 'vmbo'); });
  for (let jaar = 1790; jaar <= 1890; jaar += 10) goed(teken, {scene: 'afschaf', jaar, klik: true}, 'vmbo');
  for (const kies of [null, ...Object.keys(K.SPOOR)]) goed(teken, {scene: 'sporen', kies, klik: true}, 'vmbo');
  goed(teken, {scene: 'bouw', leg: Array(10).fill(0), stapel: K.KAART.map(k => k.n), kies: 3}, 'vmbo'); goed(teken, {scene: 'lijn', toon: K.KAART.map(k => k.n)}, 'vmbo');
});
test('elke uitlegstap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); for (const {id: niv} of K.NIVEAUS) goed(teken, w.b, niv); } });
test('elke foto bestaat, heeft een beschrijving en staat in bronnen.csv', () => { const csv = readFileSync(new URL('img/bronnen.csv', map), 'utf8'); for (const F of Object.values(FOTO)) { assert.ok(existsSync(new URL(F.bestand, map)), F.bestand); assert.ok(csv.includes(F.bestand.slice(4))); assert.ok(F.alt.length > 15 && F.bron.length > 5); } });
test('de teksten gebruiken het woord slaaf alleen als uitleg of in een vaste uitdrukking', () => {
  const t = JSON.stringify([K.KOL, K.PLANT, K.MENS, K.SPOOR, K.AFSCHAF, K.ROUTE, K.BRON]); assert.ok(!/\bslaven\b(?! van Suriname)/i.test(t), t.match(/.{30}\bslaven\b.{20}/i)?.[0]);
});
