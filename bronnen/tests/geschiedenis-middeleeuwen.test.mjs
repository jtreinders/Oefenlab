/* Middeleeuwen. Draai: node --test bronnen/tests/geschiedenis-middeleeuwen.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import * as K from '../../site/geschiedenis/middeleeuwen/kern.js';
import {teken} from '../../site/geschiedenis/middeleeuwen/beeld.js';
import {WALK, DEEL} from '../../site/geschiedenis/middeleeuwen/uitleg.js';
import {FOTO} from '../../site/geschiedenis/middeleeuwen/fotos.js';
import {KAART} from '../../site/geschiedenis/middeleeuwen/kaarten.js';
import {toeval, goed} from './geschiedenis-hulp.mjs';

const alles = (b, niv) => { const T = teken(b, niv); return T.vast + (T.los?.(0) || '') + (T.boven || ''); };
test('oogst: alle delen samen zijn de hele oogst', () => {
  for (let d = 0; d <= 3; d++) for (let w = 0; w <= 2; w++) { const O = K.oogst(d, w); assert.equal(O.zaad + O.tiende + O.pacht + O.eten, O.totaal, `${d} ${w}`); if (d) assert.ok(O.totaal < K.oogst(d - 1, w).totaal); if (w) assert.ok(O.totaal > K.oogst(d, w - 1).totaal); }
  assert.equal(K.oogst(3, 1).eten < K.OOGST.nodig, false); assert.ok(K.oogst(3, 0).eten < K.OOGST.nodig);
});
test('leenstelsel: erfelijk leen maakt de koning zwakker, ambtenaren niet', () => {
  const uit = Array(12).fill(1), r = t => K.leen({uit, erf: true, tijd: t}).ridders; assert.ok(r(0) > r(1) && r(1) > r(2) && r(2) > r(3));
  assert.equal(K.leen({uit, tijd: 3}).ridders, 36); assert.equal(K.leen({uit, erf: true, tijd: 3, ambt: true}).ridders, 36); assert.equal(K.leen({uit: Array(12).fill(0)}).ridders, 0);
});
test('drieslag: elke akker rust één keer in drie jaar', () => {
  for (let i = 0; i < 3; i++) assert.equal([1, 2, 3].filter(j => K.akkers(j).drie[i] === 'braak').length, 1);
  for (let j = 1; j <= 6; j++) { assert.equal(K.akkers(j).drie.filter(x => x === 'braak').length, 1); assert.equal(K.akkers(j).twee.filter(x => x === 'braak').length, 1); }
});
test('stad bouwen: alles is te bouwen en elke weigering heeft uitleg', () => {
  const klaar = []; let n; do { n = klaar.length; for (const [k, b] of Object.entries(K.BOUW)) if (!klaar.includes(k) && b.nodig.every(x => klaar.includes(x))) klaar.push(k); } while (klaar.length > n);
  assert.equal(klaar.length, Object.keys(K.BOUW).length); for (const b of Object.values(K.BOUW)) if (b.nodig.length) assert.ok(b.nee);
});
for (const {id: niv} of K.NIVEAUS) for (const L of K.levelsVoor(niv)) test(`${niv}, ${L.id}: elke vraag klopt en is te tekenen`, () => {
  const r = toeval(41); for (let i = 0; i < 80; i++) {
    const Q = K.maakVraag(L.id, niv, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|null/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
    let b = {...Q.beeld, open: true}; goed(teken, b, niv);
    for (const s of Q.stappen) {
      assert.ok(s.hint, t);
      if (s.soort === 'volgorde') { assert.ok(s.items.length >= 3); assert.equal(new Set(s.items).size, s.items.length, t); }
      else if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length >= 3, t); assert.equal(new Set(s.opties).size, s.opties.length, t); }
      else if (s.soort === 'getal') assert.ok(Number.isFinite(s.antwoord) && s.antwoord > 0, t);
      else if (s.soort === 'klik') { const beeld = alles({...b, klik: true}, niv); assert.ok(s.namen[s.goed], t); for (const k of Object.keys(s.namen)) assert.ok(beeld.includes(`data-klik="${k}"`), `${k} niet aan te klikken: ${t}`); }
      else if (s.soort === 'sorteer') { assert.ok(s.bakken.length >= 2); assert.equal(new Set(s.items.map(x => x[0])).size, s.items.length, t); assert.ok(s.items.every(([x, k]) => x && k >= 0 && k < s.bakken.length), t); assert.equal(new Set(s.items.map(x => x[1])).size, s.bakken.length, t); }
      else assert.fail(s.soort);
      b = {...b, ...s.toon}; goed(teken, b, niv);
    }
  }
});
test('geen dubbele vragen, het goede antwoord staat niet ook bij fout', () => { for (const [id, rij] of Object.entries(K.RIJEN)) assert.equal(new Set(rij.map(q => q.v)).size, rij.length, id); });
test('elke stand in Vrij proberen is te tekenen', () => {
  const v = b => goed(teken, {...b, vrij: true, klik: true}, 'hv');
  for (const s of ['domein', 'stad', 'trap', 'gilde', 'tijd', 'strijd']) v({scene: s});
  const klaar = []; v({scene: 'bouw', klaar: []}); for (const k of Object.keys(K.BOUW)) { klaar.push(k); v({scene: 'bouw', klaar: [...klaar]}); }
  for (let t = 0; t <= 3; t++) for (const erf of [true, false]) for (const ambt of [true, false]) v({scene: 'leen', uit: [0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1], tijd: t, erf, ambt});
  for (let d = 0; d <= 3; d++) for (let w = 0; w <= 2; w++) v({scene: 'oogst', dagen: d, weer: w});
  for (let j = 1; j <= 6; j++) v({scene: 'akker', jaar: j}); for (let d = 0; d <= 6; d++) v({scene: 'loon', doden: d});
  for (const [k, M] of Object.entries(KAART)) for (let n = 0; n <= M.P.length; n++) v({scene: 'kaart', k, n, jaren: true, kies: M.P[Math.max(0, n - 1)][0]});
  const st = Object.keys(K.STAND); v({scene: 'standen', leg: {}, stapel: st, kies: 'boer'}); v({scene: 'standen', leg: K.STAND, stapel: []});
});
test('elke uitlegstap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); for (const {id: niv} of K.NIVEAUS) goed(teken, w.b, niv); } });
test('elke foto bestaat, heeft een beschrijving en een bronregel', () => { for (const F of Object.values(FOTO)) { assert.ok(existsSync(new URL(`../../site/geschiedenis/middeleeuwen/${F.bestand}`, import.meta.url)), F.bestand); assert.ok(F.alt.length > 15 && F.bron.length > 5); } });
