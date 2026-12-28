/* Limieten en reeksen: rekent elke limiet, reeks, straal en benadering en elk rekenvoorbeeld in de hulpteksten na.
   Draai: node --test bronnen/wiskundelab/tests/limieten.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { laadLab } from './oefenen.test.mjs';
import { keur } from '../../tests/animatie-keuring.mjs';
const { LAB, W } = laadLab('limieten'), uit = c => vm.runInContext(c, W);
const bijna = (a, b, e, t) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${t}: ${a} ≠ ${b}`);
const vragen = (naam, n) => { const L = LAB.LEVELS.find(l => l.maak === uit(naam)); return Array.from({ length: n }, () => L.maak()); };
test('elke limiet klopt vlak bij het punt, van beide kanten', () => {
  let n = 0; for (const L of LAB.LEVELS) for (let k = 0; k < 60; k++) { const v = L.maak(), l = v.na && v.na.lim; if (!l) continue; const [f, p, u] = l; for (const x of Math.abs(p) >= 25 ? [p] : [p - 1e-4, p + 1e-4]) bijna(f(x), u, 6e-3, v.res); n++; }
  assert.ok(n > 300);
});
test('convergentie, verhouding en straal kloppen', () => {
  for (const v of vragen('lVerhouding', 60)) { const [f, L] = v.verh; bijna(f(150) / f(149), L, .04, v.res); assert.equal(v.ok, L < 1); }
  /* De som van term N+1 tot en met 2N: die gaat bij een convergente reeks naar 0. */
  for (const v of vragen('lConvergent', 40)) { let s = 0; for (let n = 20001; n <= 40000; n++) s += v.f(n); assert.equal(Math.abs(s) < 1e-3, v.ok, v.res); }
  for (const v of vragen('lStraal', 40)) { const [c, R] = v.straal; bijna(c(100) / c(101), R, .03, v.res); }
});
test('Maclaurin en Taylor: waarde en afgeleiden kloppen', () => {
  let n = 0; for (const L of LAB.LEVELS) for (let k = 0; k < 40; k++) { const v = L.maak(), t = v.na && v.na.taylor; if (!t) continue; const [f, a, c] = t, h = .02, P = x => c.reduce((s, q, i) => s + q * x ** i, 0);
    bijna(P(0), f(a), 1e-9, v.res); bijna((f(a + h) - f(a - h)) / (2 * h), c[1], 1e-2, v.res); bijna((f(a + h) - 2 * f(a) + f(a - h)) / (h * h) / 2, c[2], 1e-2, v.res); n++; }
  assert.ok(n > 80);
});
test('Vrij proberen: limieten, sommen en reeksen kloppen', () => {
  for (const q of Object.values(uit('VL'))) if (q.L !== null) for (const s of [-1, 1]) bijna(q.f(q.p + s * 1e-4), q.L, 1e-3, q.t);
  for (const q of Object.values(uit('VR'))) if (q.S !== undefined) { let s = 0; for (let n = 1; n <= 4000; n++) s += q.f(n); bijna(s, q.S, 5e-4, q.t); }
  const fac = n => n < 2 ? 1 : n * fac(n - 1);
  for (const q of Object.values(uit('VT'))) { const a = q.vast ? 0 : .5, h = .3; let s = 0; for (let n = 0; n < 30; n++) s += (q.vast ? q.c(n) : q.d(n, a) / fac(n)) * h ** n; bijna(s, q.f(a + h), 1e-6, q.t); }
});
test('hulpteksten: elke animatie is in orde en elk voorbeeld klopt', () => {
  const A = W.UitlegHulp.animaties, X = uit('LIMANIM'), ids = LAB.WALKS.flatMap(w => w.s.map(s => s.id)), tekst = JSON.stringify(LAB.HULP);
  assert.deepEqual(Object.keys(LAB.HULP).filter(k => k !== 'vervolg').sort(), [...ids].sort());
  for (const [k, a] of Object.entries(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(tekst.includes(`data-uh-anim=\\"${k}\\"`), k); }
  X.deur.slice(1).forEach((d, i) => assert.equal(d, X.deur[i] / 2));
  assert.deepEqual([1, 10, 100].map(x => (100 * X.deel(x)).toFixed(1)), ['45.5', '7.7', '0.8']);
  assert.equal(X.glas(.25), 4); assert.deepEqual([...X.boog].map(b => b[1].toFixed(2)), ['0.78', '0.94', '0.99']);
  assert.deepEqual([1, 2, 3].map(n => X.vlo(n)), [.5, .75, .875]);
  for (const k of [1, 2, 3, 4]) assert.ok(X.groep(k) >= .5);
  /* De vierkanten overlappen niet en passen in het vak van 1 bij 1 naast het eerste. */
  const V = X.vak.slice(1); for (const q of V) { assert.ok(q.x + q.z < 1 + 1e-9 && q.y + q.z < 1 + 1e-9, 'past ' + q.n); for (const p of V) if (p.n < q.n) assert.ok(p.x + p.z <= q.x + 1e-9 || p.y + p.z <= q.y + 1e-9, `overlap ${p.n} ${q.n}`); }
  bijna(X.exp[3](.5), Math.exp(.5), 3e-3, 'eˣ'); bijna(X.sin(3, 4), Math.sin(3), .1, 'golf 4'); bijna(X.sin(5, 7), Math.sin(5), .1, 'golf 7');
  X.heen.forEach((s, i) => { assert.equal(s > Math.LN2, i % 2 === 0); if (i) assert.ok(Math.abs(X.heen[i - 1] - Math.LN2) < Math.abs(s - X.heen[i - 1])); });
  for (const [f, , a] of X.nulnul) bijna(f(1e-6) / 1e-6, a, 1e-5, '0/0'); assert.ok(Math.abs(X.krom.goed(-1) - Math.exp(-1)) < Math.abs(X.krom.fout(-1) - Math.exp(-1)));
});
