/* Integreren: rekent elke integraal, elke primitieve en elk rekenvoorbeeld in de hulpteksten numeriek na.
   Draai: node --test bronnen/wiskundelab/tests/integreren.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { laadLab } from './oefenen.test.mjs';
import { keur } from '../../tests/animatie-keuring.mjs';
const { LAB, W } = laadLab('integreren'), uit = c => vm.runInContext(c, W);
const bijna = (a, b, e, t) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${t}: ${a} ≠ ${b}`);
/** Som van middens met veel stroken; de wortel bij 0 maakt dat 1e-4 het haalbare is. */
const som = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + .5) * h); return s * h; };
test('elke uitkomst klopt met een numerieke som', () => {
  let n = 0; for (const L of LAB.LEVELS) for (let k = 0; k < 60; k++) { const v = L.maak(); if (v.na) { const [f, a, b, u] = v.na; bijna(som(f, a, b), u, 1e-4, v.res); n++; } }
  assert.ok(n > 400);
});
test('de primitieven differentiëren terug naar f', () => {
  const d = (F, x) => (F(x + 1e-5) - F(x - 1e-5)) / 2e-5;
  for (const s of uit('STAND')) for (const x of [.5, 1.3, 2.4]) bijna(d(s.H, x), s.g(x), 1e-6, s.f);
  for (const [k, s] of Object.entries(uit('VF'))) for (const x of [.5, 1.2, 1.9]) { bijna(d(s.F, x), s.f(x), 1e-6, k); bijna(d(s.F2, x), s.f(x) ** 2, 1e-6, k + ' kwadraat'); }
  for (let i = 0; i < 60; i++) { const v = LAB.LEVELS[3].maak(); assert.ok(v.steps[1].velden[0].a > 0); }
  const b = uit('benader'); bijna(b(x => x ** 3, 0, 2, 2, 'simpson'), 4, 1e-12, 'Simpson is precies bij x³'); bijna(b(x => x * x, 0, 2, 2, 'trapezium'), 3, 1e-12, 'trapezium');
});
test('hulpteksten: elke animatie is in orde en elk voorbeeld klopt', () => {
  const A = W.UitlegHulp.animaties, X = uit('INTANIM'), ids = LAB.WALKS.flatMap(w => w.s.map(s => s.id)), tekst = JSON.stringify(LAB.HULP);
  assert.deepEqual(Object.keys(LAB.HULP).filter(k => k !== 'vervolg').sort(), [...ids].sort());
  for (const [k, a] of Object.entries(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(tekst.includes(`data-uh-anim=\\"${k}\\"`), k); }
  for (const n of X.klemsom.n) assert.ok(X.klemsom.onder(n) < 9 && X.klemsom.boven(n) > 9);
  bijna(X.log[0], X.log[1], 1e-12, 'log'); assert.equal(X.log[0].toFixed(2), '0.69'); assert.equal(X.teller[1] - X.teller[0], 75);
  bijna(som(Math.sin, 0, Math.PI), 2, 1e-5, 'bult'); bijna(som(x => Math.sin(2 * x), 0, Math.PI / 2), 1, 1e-5, 'halve bult');
  bijna(som(X.roller.f, 0, 6), X.roller.F(6), 1e-5, 'roller'); assert.equal(X.komkommer.V.toFixed(2), '6.28'); bijna(som(X.glad.f, 0, X.glad.b) / X.glad.b, X.glad.m, 1e-6, 'glad');
  assert.deepEqual([...X.simp.w], [0, 1, 2, 3, 4].map(i => X.simp.a[i] + X.simp.b[i])); assert.equal(X.eff.eff.toFixed(2), '0.71'); bijna(X.pizza[0], X.pizza[1] + X.pizza[2], 1e-12, 'pizza');
  bijna(som(x => x * x, 0, 1) / som(x => x, 0, 1), X.balans.x, 1e-6, 'balans'); assert.equal(Math.round(230 * Math.SQRT2), 325);
});
