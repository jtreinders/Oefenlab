/* Matrices en determinanten: alle opgaven, uitlegstappen en animaties, en het rekenwerk los nagerekend uit de opgavetekst.
   Draai: node --test bronnen/tests/matrices.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { laad, keurLab } from './meetkundelabs-laden.mjs';
const D = laad('matrices', ['vOptellen', 'vVector', 'vProduct', 'vDet', 'vInverse', 'vStelsel', 'vCramer', 'vDet3', 'vVegen', 'vCramer3', 'vAfbeelding', 'sarrus', 'det3', 'AFB', 'FIG', 'verg', 'MATRIXANIM']);
const n = s => +String(s).replace(/−/g, '-').replace(',', '.'), bijna = (a, b, t = '') => assert.ok(Math.abs(a - b) < 1e-6, `${a} ≠ ${b} ${t}`), keer = (f, k = 250) => { for (let i = 0; i < k; i++) f(); };
const mats = t => [...t.matchAll(/\[([^\]]+)\]/g)].map(m => m[1].split(' | ').map(r => r.split(' ').map(n))), w = (v, i) => v.steps[i].velden.map(x => x.a), goed = s => s.opts.find(o => o.ok).t;
const maal = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, i) => s + x * B[i][j], 0)));
// Laplace, onafhankelijk van de regel van Sarrus in het lab
const det = A => A.length === 1 ? A[0][0] : A[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(A.slice(1).map(r => r.filter((_, k) => k !== j))), 0);
const coef = (t, l) => { const m = t.replace(/ /g, '').replace(/−/g, '-').split('=')[0].match(new RegExp(`([+-]?\\d*)${l}`)); return !m ? 0 : ['', '+'].includes(m[1]) ? 1 : m[1] === '-' ? -1 : +m[1]; }, rechts = t => n(t.split('=')[1].trim()), klopt = (vs, x) => vs.forEach(t => bijna(['x', 'y', 'z'].reduce((s, l, i) => s + (x[i] === undefined ? 0 : coef(t, l) * x[i]), 0), rechts(t), t));

test('elke vraag, uitlegstap en animatie is in orde', () => keurLab(D));
test('optellen, matrix keer vector en matrix keer matrix', () => keer(() => {
  let v = D.vOptellen(), [A, B] = mats(v.scene(0).alt); const m = v.big.match(/Bereken (\d?)A ([−+]) (\d?)B/), p = +(m[1] || 1), q = +(m[3] || 1) * (m[2] === '+' ? 1 : -1); v.steps.at(-1).velden.forEach((x, i) => bijna(x.a, p * A.flat()[i] + q * B.flat()[i]));
  v = D.vVector(); [A, B] = mats(v.scene(0).alt); assert.equal(v.steps.flatMap(s => s.velden.map(x => x.a)).join(), maal(A, B).flat().join());
  v = D.vProduct(); if (v.tag === 'afmetingen') { const [a, b, c, d] = v.ask.match(/\d/g).map(Number); assert.equal(goed(v.steps[0]), b === c ? `ja: een ${a} × ${d}-matrix` : 'nee, dat kan niet'); } else { [A, B] = mats(v.scene(0).alt); assert.equal([...w(v, 0), ...w(v, 1)].join(), maal(A, B).flat().join()); }
}));
test('determinant en inverse', () => keer(() => {
  let v = D.vDet(); if (v.tag === 'determinant') bijna(w(v, 0)[0], det(mats(v.scene(0).alt)[0])); else { const g = v.ask.match(/−?\d+/g).map(n).slice(-4); /* rij 1: k en b; rij 2: c en a */ const [, b, , c, a] = [0, ...v.ask.match(/k en (−?\d+), en op rij (2) de getallen (−?\d+) en (−?\d+)/).slice(1).map(n)]; bijna(w(v, 1)[0] * a - b * c, 0, v.ask); const e = goed(v.steps[0]).replace(/ /g, '').replace(/−/g, '-').match(/^(-?\d+)k-\(?(-?\d+)\)?=0$/); bijna(+e[1] * w(v, 1)[0] - +e[2], 0); }
  v = D.vInverse(); const [A] = mats(v.scene(0).alt); bijna(w(v, 0)[0], det(A)); if (v.tag === 'inverse') { const I = w(v, 2), P = maal(A, [I.slice(0, 2), I.slice(2)]); [1, 0, 0, 1].forEach((x, i) => bijna(P.flat()[i], x)); } else assert.equal(goed(v.steps[1]), det(A) ? 'ja' : 'nee');
  v = D.vDet3(); bijna(w(v, 2)[0], det(mats(v.scene(0).alt)[0]), v.ask);
}));
test('stelsels: de oplossing voldoet aan elke vergelijking', () => { const s = new Set(); keer(() => {
  let v = D.vStelsel(); klopt(v.ask.split(' en '), w(v, 3));
  v = D.vCramer(); const vs = v.ask.split(' en '); if (v.tag === 'regel van Cramer') klopt(vs, w(v, 2)); else { const [r, q] = vs.map(t => [coef(t, 'x'), coef(t, 'y'), rechts(t)]), d = r[0] * q[1] - r[1] * q[0], e = r[0] * q[2] - r[2] * q[0]; const u = goed(v.steps[1]); s.add(u); assert.equal(u, d ? 'precies één' : e ? 'geen' : 'oneindig veel'); }
  v = D.vVegen(); const z = w(v, 3); klopt(v.ask.split('; '), [z[2], z[1], z[0]]); klopt([w(v, 0), w(v, 1), w(v, 2)].map(r => D.verg(r.slice(0, 3), r[3])), [z[2], z[1], z[0]]); assert.ok(w(v, 0)[0] === 0 && w(v, 1)[0] === 0 && w(v, 2)[0] === 0 && w(v, 2)[1] === 0);
  v = D.vCramer3(); const M = v.ask.split('; ').map(t => ['x', 'y', 'z'].map(l => coef(t, l))), b = v.ask.split('; ').map(rechts), j = 'xyz'.indexOf(v.res[0]); bijna(w(v, 0)[0], det(M)); bijna(w(v, 1)[0], det(M.map((r, i) => r.map((x, k) => k === j ? b[i] : x)))); bijna(w(v, 2)[0] * det(M), w(v, 1)[0]);
}); assert.equal(s.size, 3); });
test('matrix als beweging: beelden van (1, 0) en (0, 1) horen bij de naam', () => {
  const doe = { 'een kwartslag linksom draaien': ([x, y]) => [-y, x], 'een kwartslag rechtsom draaien': ([x, y]) => [y, -x], 'een halve slag draaien': ([x, y]) => [-x, -y], 'spiegelen in de x-as': ([x, y]) => [x, -y], 'spiegelen in de y-as': ([x, y]) => [-x, y], '2 keer zo groot maken': ([x, y]) => [2 * x, 2 * y], 'spiegelen in de lijn y = x': ([x, y]) => [y, x], 'alleen de breedte 2 keer zo groot maken': ([x, y]) => [2 * x, y] };
  for (const [t, A] of D.AFB) { assert.ok(doe[t], t); const e = doe[t]([1, 0]), f = doe[t]([0, 1]); [e[0], f[0], e[1], f[1]].forEach((x, i) => bijna(x, A.flat()[i], t)); }
  keer(() => { const v = D.vAfbeelding(); if (v.tag === 'oppervlakte') bijna(w(v, 1)[0], +v.ask.match(/oppervlakte (\d+)/)[1] * Math.abs(det(mats(v.scene(0).alt)[0]))); });
});
test('animaties: stukken, Cramer en vegen kloppen', () => { const X = D.MATRIXANIM, s = X.stukken; assert.equal(s.groot - s.driehoekAC - s.driehoekBD - s.vakjes, s.vlak); const c = X.cramer(); bijna(c.Dx / c.D, c.x); X.vegen.forEach(M => M.forEach(r => bijna(r[0] * 1 + r[1] * 2 + r[2] * 3, r[3]))); });
