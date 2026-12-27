/* Twee vingers en vier weegschalen (Redoxreacties, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as V from '../../site/scheikunde/redox/vingers.js';
import * as W from '../../site/scheikunde/redox/weegschalen.js';
import { TABEL, beoordeel } from '../../site/scheikunde/redox/model.js';
import { keur, lees } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(V); keur(W); });
test('de vingers stoppen bij het eerste deeltje dat er is', () => { const Z = V.zoek(); assert.deepEqual([Z.links, Z.rechts, Z.oxidator, Z.reductor], [[0, 1], [3, 2], 'B²⁺', 'C']); });
test('de vingers vinden hetzelfde als het rekenmodel van het lab', () => {
  const rijen = TABEL.filter(h => !h.voorwaarde && ['Ag⁺', 'Cu²⁺', 'Pb²⁺', 'Zn²⁺', 'Mg²⁺'].includes(h.ox)), tabel = rijen.map(h => [h.ox, h.red]);
  for (const d of [['Ag⁺', 'Zn'], ['Cu²⁺', 'Pb²⁺', 'Zn', 'Ag'], ['Zn²⁺', 'Mg', 'Cu']]) { const Z = V.zoek({ tabel, aanwezig: d }), b = beoordeel(d); assert.equal(Z.oxidator, b.ox.ox); assert.equal(Z.reductor, b.red.red); }
});
test('na elke stap staat er een weegschaal meer recht, en die blijft recht', () => {
  const K = ['hoofd', 'O', 'H', 'lading'], T = W.STANDAARD.standen.map(s => ({ l: W.tel(s.l, 'I'), r: W.tel(s.r, 'I') }));
  T.forEach((x, i) => K.slice(0, i).forEach(k => assert.equal(x.l[k], x.r[k], `stap ${i}: ${k}`)));
  for (const i of [0, 1, 2, 3]) assert.notEqual(T[i].l[K[i]], T[i].r[K[i]], `vóór stap ${i + 1} staat ${K[i]} scheef`);
  assert.equal(W.vergelijking(W.STANDAARD.standen.at(-1)), '2 IO₃⁻ + 12 H⁺ + 10 e⁻ → I₂ + 6 H₂O');
});
test('de getallen op de schalen komen uit de formules', () => { for (const [i, t] of [0, .25, .5, .75, 1].entries()) { const s = W.STANDAARD.standen[i], svg = W.beeld(t).svg; for (const k of ['l', 'r']) { const n = W.tel(s[k], 'I'); assert.equal(+lees(svg, `data-tel="hoofd-${k}"`), n.hoofd); assert.equal(+lees(svg, `data-tel="O-${k}"`), n.O); assert.equal(+lees(svg, `data-tel="H-${k}"`), n.H); assert.equal(lees(svg, `data-tel="lading-${k}"`), W.alsLading(n.lading)); } } });
