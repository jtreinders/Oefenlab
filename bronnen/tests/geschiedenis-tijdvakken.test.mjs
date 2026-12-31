/* De tien tijdvakken. Draai: node --test bronnen/tests/geschiedenis-tijdvakken.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import * as K from '../../site/geschiedenis/tijdvakken/kern.js';
import {teken} from '../../site/geschiedenis/tijdvakken/beeld.js';
import {WALK, DEEL} from '../../site/geschiedenis/tijdvakken/uitleg.js';
import {FOTO} from '../../site/geschiedenis/tijdvakken/fotos.js';
import {DING, PLAAT, LAGEN} from '../../site/geschiedenis/tijdvakken/dingen.js';
import {toeval, goed} from './geschiedenis-hulp.mjs';

test('tien tijdvakken sluiten op elkaar aan', () => {
  assert.equal(K.TV.length, 10); K.TV.forEach((t, i) => { assert.equal(t.n, i + 1); if (i) assert.equal(t.van, K.TV[i - 1].tot); assert.ok(K.PERIODES.some(p => p.id === t.periode)); });
});
test('eeuwen, tijdvakken en jaren tellen', () => {
  for (const [j, e] of [[1, 1], [100, 1], [101, 2], [1648, 17], [1700, 17], [1701, 18], [-1, -1], [-44, -1], [-100, -1], [-101, -2], [-508, -6]]) assert.equal(K.eeuwVan(j), e, `jaar ${j}`);
  for (const [j, n] of [[-5000, 1], [-3000, 2], [499, 2], [500, 3], [1000, 4], [1500, 5], [1799, 7], [1949, 9], [1950, 10], [2026, 10]]) assert.equal(K.tijdvakVan(j).n, n, `jaar ${j}`);
  assert.equal(K.jarenTussen(-44, 476), 519); assert.equal(K.jarenTussen(-1, 1), 1); assert.equal(K.jarenTussen(-776, -44), 732);
});
test('zoek de fout: het foute ding bestond echt nog niet', () => {
  const r = toeval(7); for (let n = 1; n <= 8; n++) for (let i = 0; i < 60; i++) { const F = K.foutPlaat(n, r); assert.ok(DING[F.fout].vanaf >= K.TV[n - 1].tot, `${F.fout} in tijdvak ${n}`); assert.ok(F.hoort >= n + 2); assert.ok(!PLAAT[n - 1].some(x => x[0] === F.fout)); }
});
for (const {id: niv} of K.NIVEAUS) for (const L of K.levelsVoor(niv)) test(`${niv}, ${L.id}: elke vraag klopt en is te tekenen`, () => {
  const r = toeval(41); for (let i = 0; i < 60; i++) {
    const Q = K.maakVraag(L.id, niv, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|null/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
    let b = {...Q.beeld}; goed(teken, b, niv);
    for (const s of Q.stappen) {
      assert.ok(s.hint, t);
      if (s.soort === 'volgorde') assert.equal(new Set(s.items).size, s.items.length, t);
      else if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length >= 3, t); assert.equal(new Set(s.opties).size, s.opties.length, t); }
      else if (s.soort === 'getal') assert.ok(Number.isFinite(s.antwoord) && s.antwoord > 0, t);
      else if (s.soort === 'klik') { assert.ok(s.namen[s.goed], t); assert.ok((T => T.vast + (T.los?.(0) || '') + (T.boven || ''))(teken({...b, klik: true}, niv)).includes(`data-klik="${s.goed}"`), t); }
      else if (s.soort === 'sorteer') { assert.equal(s.bakken.length, 3); assert.ok(s.items.every(([x, k]) => x && k >= 0 && k < 3), t); assert.equal(new Set(s.items.map(x => x[1])).size, 3); }
      else assert.fail(s.soort);
      b = {...b, ...s.toon}; goed(teken, b, niv);
    }
  }
});
test('elk kenmerk hoort bij precies één tijdvak', () => { const A = Object.values(K.KENMERK).flat(); assert.equal(new Set(A).size, A.length); });
test('elke stand in Vrij proberen is te tekenen', () => {
  for (let n = 1; n <= 10; n++) { goed(teken, {scene: 'plek', n, klik: true}, 'vmbo'); goed(teken, {scene: 'wereld', n, klik: true}, 'vmbo'); }
  for (let n = 0; n <= LAGEN.length; n++) goed(teken, {scene: 'graaf', n, klik: true}, 'vmbo');
  for (const jaar of [-3500, -1, 1, 1648, 2026]) goed(teken, {scene: 'schaal', jaar}, 'vmbo'); for (const jaar of [1, 100, 1648, 2000]) goed(teken, {scene: 'eeuw', jaar}, 'vmbo');
});
test('elke uitlegstap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); for (const {id: niv} of K.NIVEAUS) goed(teken, typeof w.b === 'function' ? w.b(niv) : w.b, niv); } });
test('elke bron heeft een foto met beschrijving en bronregel', () => { for (const b of K.BRON) assert.ok(FOTO[b[0]], b[0]); for (const F of Object.values(FOTO)) { assert.ok(existsSync(new URL(`../../site/geschiedenis/tijdvakken/${F.bestand}`, import.meta.url)), F.bestand); assert.ok(F.alt.length > 15 && F.bron.length > 5); } });
