/* Jagers, boeren en oudheid. Draai: node --test bronnen/tests/geschiedenis-jagers-boeren-oudheid.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import * as K from '../../site/geschiedenis/jagers-boeren-oudheid/kern.js';
import {teken, HEEFT} from '../../site/geschiedenis/jagers-boeren-oudheid/beeld.js';
import {WALK, DEEL} from '../../site/geschiedenis/jagers-boeren-oudheid/uitleg.js';
import {FOTO} from '../../site/geschiedenis/jagers-boeren-oudheid/fotos.js';
import {toeval, goed} from './geschiedenis-hulp.mjs';

test('rondtrekken: wie blijft krijgt honger, wie op tijd verhuist niet', () => {
  let S = K.trekBegin(); for (let i = 0; i < 3; i++) S = K.trekWeek(S); assert.equal(S.honger, 1);
  S = K.trekBegin(); for (let i = 0; i < 24; i++) S = K.trekWeek(S, Math.floor(i / 2) % 6); assert.equal(S.honger, 0); assert.ok(S.eten.every(e => e >= 0 && e <= 100));
});
test('zaaien: niets zaaien loopt mis, veertig zakken houdt het dorp acht jaar in leven', () => {
  let S = K.boerBegin(); S = K.boerJaar(S, 0); S = K.boerJaar(S, 0); assert.ok(S.log.tekort > 0);
  S = K.boerBegin(); for (let i = 0; i < 8; i++) { S = K.boerJaar(S, 40); assert.equal(S.log.tekort, 0, `jaar ${i + 1}`); assert.ok(S.graan >= 0); } assert.ok(S.mensen > 30);
});
test('landbouw, Athene en Rome kloppen', () => {
  K.LANDBOUW.forEach((p, i) => { if (i) assert.ok(p[3] >= K.LANDBOUW[i - 1][3]); if (p[4] !== null) assert.ok(K.LANDBOUW[p[4]][3] < p[3]); });
  assert.equal(K.mogen(0), 100); assert.equal(K.mogen(4), 15); assert.equal(K.REGEL.length, K.ATHENE.length);
  assert.deepEqual([...HEEFT].sort(), Object.keys(K.GEBIED).sort()); const n = j => HEEFT.filter(k => K.isRomeins(k, j)).length;
  assert.equal(n(-500), 1); assert.equal(n(117), HEEFT.length); assert.ok(HEEFT.filter(k => K.isRomeins(k, 476)).every(k => K.GEBIED[k][2])); assert.ok(!K.isRomeins('gallie', -60) && K.isRomeins('gallie', 47));
});
test('Nijl: elke maand heeft een seizoen van vier maanden', () => { const t = {}; for (let m = 1; m <= 12; m++) t[K.seizoen(m)] = (t[K.seizoen(m)] || 0) + 1; assert.deepEqual(t, {zaai: 4, oogst: 4, water: 4}); });
for (const {id: niv} of K.NIVEAUS) for (const L of K.levelsVoor(niv)) test(`${niv}, ${L.id}: elke vraag klopt en is te tekenen`, () => {
  if (K.RIJEN[L.id]) assert.ok(K.RIJEN[L.id].filter(K.magOp(niv)).length >= 6);
  const r = toeval(41); for (let i = 0; i < 80; i++) {
    const Q = K.maakVraag(L.id, niv, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
    let b = {...Q.beeld, open: Q.beeld.open ?? true}; goed(teken, b, niv);
    for (const s of Q.stappen) {
      assert.ok(s.hint, t);
      if (s.soort === 'volgorde') assert.equal(new Set(s.items).size, s.items.length, t);
      else if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, 3, t); }
      else if (s.soort === 'klik') { assert.ok(s.namen[s.goed], t); assert.ok(teken({...b, klik: true}, niv).boven.includes(`data-klik="${s.goed}"`), t); }
      else if (s.soort === 'sorteer') { assert.equal(new Set(s.items.map(x => x[0])).size, s.items.length); assert.equal(new Set(s.items.map(x => x[1])).size, s.bakken.length); }
      else assert.fail(s.soort);
      b = {...b, ...s.toon}; goed(teken, b, niv);
    }
  }
});
test('elke stand in Vrij proberen is te tekenen', () => {
  for (let jaar = -10000; jaar <= -3000; jaar += 500) goed(teken, {scene: 'landbouw', jaar, klik: true}, 'vmbo'); for (let jaar = -500; jaar <= 500; jaar += 50) goed(teken, {scene: 'rome', jaar: jaar || 1}, 'vmbo');
  for (let maand = 1; maand <= 12; maand++) for (const vloed of Object.keys(K.VLOED)) goed(teken, {scene: 'nijl', maand, vloed}, 'vmbo'); for (let n = 0; n < 5; n++) goed(teken, {scene: 'stem', n, klik: true}, 'vmbo');
  for (const vraag of Object.keys(K.VRAAGG)) goed(teken, {scene: 'geloof', vraag, om: [1, 0, 1], klik: true}, 'vmbo'); goed(teken, {scene: 'lagen', leg: [1, 0, 0, 0, 1], stapel: [2, 0, 4, 1, 3], kies: 2, klik: true}, 'vmbo');
});
test('elke uitlegstap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); goed(teken, w.b, 'vmbo'); } });
test('elke foto bestaat, heeft een beschrijving en een bronregel', () => { for (const F of Object.values(FOTO)) { assert.ok(existsSync(new URL(`../../site/geschiedenis/jagers-boeren-oudheid/${F.bestand}`, import.meta.url)), F.bestand); assert.ok(F.breed && F.alt.length > 15 && F.bron.length > 5); } });
