/* Verlichting en Franse Revolutie. Draai: node --test bronnen/tests/geschiedenis-verlichting.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import * as K from '../../site/geschiedenis/verlichting-en-revolutie/kern.js';
import {teken} from '../../site/geschiedenis/verlichting-en-revolutie/beeld.js';
import {POP, IC} from '../../site/geschiedenis/verlichting-en-revolutie/poppen.js';
import {WALK, DEEL} from '../../site/geschiedenis/verlichting-en-revolutie/uitleg.js';
import {FOTO} from '../../site/geschiedenis/verlichting-en-revolutie/fotos.js';
import {toeval, goed} from './geschiedenis-hulp.mjs';

test('stemmen: per stand verliest de derde stand, per hoofd is een kleine hulp genoeg', () => {
  const T = K.STEM.tel; assert.equal(T(0).standen, 1); assert.equal(T(151).standen, 1); assert.equal(T(152).standen, 2);
  assert.ok(T(0).totaal < K.STEM.som / 2); assert.ok(T(10).totaal > K.STEM.som / 2);
});
test('macht: alle gevallen lopen eerlijk af als het parlement wetten maakt en een ander oordeelt dan bestuurt', () => {
  const W = ['koning', 'parlement', 'rechter'], alles = V => Object.keys(K.GEVAL).every(g => K.uitslag(V, g).ok);
  for (const wet of W) for (const uit of W) for (const recht of W) { const V = {wet, uit, recht}; for (const g in K.GEVAL) { const U = K.uitslag(V, g); assert.ok(U.tekst.length > 20 && U.tekst.length < 125, U.tekst); goed(teken, {scene: 'macht', ...V, geval: g, kaarten: true}, 'vmbo'); } if (alles(V)) assert.ok(wet === 'parlement' && recht === 'rechter' && uit !== recht); }
  assert.ok(alles({wet: 'parlement', uit: 'koning', recht: 'rechter'})); assert.ok(!alles({wet: 'koning', uit: 'koning', recht: 'koning'}));
});
test('tijdlijn, regeringen en tocht staan op volgorde', () => {
  K.MOMENT.forEach((m, i) => { assert.equal(m.n, i + 1); if (i) assert.ok(m.jaar >= K.MOMENT[i - 1].jaar); assert.ok(IC[m.ic]); });
  for (let j = 1774; j <= 1815; j++) assert.ok(K.regering(j), String(j));
  for (const [j, id] of [[1788, 'koning'], [1791, 'grondwet'], [1792, 'republiek'], [1793, 'schrik'], [1799, 'consul'], [1804, 'keizer'], [1814, 'terug']]) assert.equal(K.regering(j).id, id, String(j));
  K.NL.slice(1).forEach((n, i) => assert.equal(n.van, K.NL[i].tot));
});
test('rechten: elke groep heeft voor elk jaar een oordeel met uitleg', () => { for (const k in K.GROEP) { assert.ok(POP[k]); assert.equal(K.RECHT[k].length, K.JAREN.length); for (const [s, t] of K.RECHT[k]) assert.ok([0, 1, 2].includes(s) && t.length > 15); } });
for (const {id: niv} of K.NIVEAUS) for (const L of K.levelsVoor(niv)) test(`${niv}, ${L.id}: elke vraag klopt en is te tekenen`, () => {
  const r = toeval(41), P = new Set(); for (let i = 0; i < 80; i++) {
    const Q = K.maakVraag(L.id, niv, r), t = JSON.stringify(Q); P.add(t.slice(0, 200)); assert.ok(!/NaN|undefined/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
    let b = {...Q.beeld, open: true}; goed(teken, b, niv);
    for (const s of Q.stappen) {
      assert.ok(s.hint, t);
      if (s.soort === 'volgorde') assert.equal(new Set(s.items).size, s.items.length, t);
      else if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length >= 3, t); assert.equal(new Set(s.opties).size, s.opties.length, t); }
      else if (s.soort === 'getal') assert.ok(Number.isFinite(s.antwoord) && s.antwoord > 0, t);
      else if (s.soort === 'klik') { assert.ok(s.namen[s.goed], t); const T = teken({...b, klik: true}, niv); for (const n in s.namen) assert.ok((T.vast + T.boven).includes(`data-klik="${n}"`), `${n}: ${t}`); }
      else if (s.soort === 'sorteer') { assert.ok(s.items.every(([x, k]) => x && k >= 0 && k < s.bakken.length), t); assert.equal(new Set(s.items.map(x => x[1])).size, s.bakken.length); assert.equal(new Set(s.items.map(x => x[0])).size, s.items.length); }
      else assert.fail(s.soort);
      b = {...b, ...s.toon}; goed(teken, b, niv);
    }
  }
  assert.ok(P.size >= 6, `${P.size} verschillende vragen`);
});
test('elke stand in Vrij proberen is te tekenen', () => {
  for (const toon of ['mensen', 'land', 'betalen']) for (const kies of [null, ...Object.keys(K.WIE)]) goed(teken, {scene: 'standen', toon, kies, klik: true}, 'vmbo');
  for (let prijs = 7; prijs <= 16; prijs++) goed(teken, {scene: 'brood', prijs}, 'vmbo'); for (const wijze of ['stand', 'hoofd']) for (const mee of [0, 150, 300]) goed(teken, {scene: 'stem', mee, wijze}, 'vmbo');
  for (let j = 1774; j <= 1815; j++) goed(teken, {scene: 'jaar', jaar: j, sleep: true}, 'vmbo'); for (const jaar of K.JAREN) goed(teken, {scene: 'gelijk', jaar, klik: true}, 'vmbo');
  for (let stap = 0; stap < K.TOCHT.length; stap++) goed(teken, {scene: 'tocht', stap}, 'vmbo'); for (const n of [0, 5, 10]) goed(teken, {scene: 'bouw', leg: K.MOMENT.map(m => m.n <= n ? m.n : 0), stapel: K.MOMENT.map(m => m.n), kies: 0}, 'vmbo');
});
test('elke uitlegstap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); for (const {id: niv} of K.NIVEAUS) goed(teken, typeof w.b === 'function' ? w.b(niv) : w.b, niv); } });
test('elke bron heeft een foto met beschrijving en bronregel', () => { for (const b of K.BRON) assert.ok(FOTO[b[0]], b[0]); for (const F of Object.values(FOTO)) { assert.ok(existsSync(new URL(`../../site/geschiedenis/verlichting-en-revolutie/${F.bestand}`, import.meta.url)), F.bestand); assert.ok(F.alt.length > 15 && F.bron.length > 5); } });
