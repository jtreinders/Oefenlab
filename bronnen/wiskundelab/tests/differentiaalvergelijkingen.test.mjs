/* Differentiaalvergelijkingen: vult elke oplossing in de vergelijking in en rekent elk voorbeeld in de hulpteksten na.
   Draai: node --test bronnen/wiskundelab/tests/differentiaalvergelijkingen.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { laadLab } from './oefenen.test.mjs';
import { keur } from '../../tests/animatie-keuring.mjs';
const { LAB, W } = laadLab('differentiaalvergelijkingen'), uit = c => vm.runInContext(c, W);
const bijna = (a, b, e, t) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${t}: ${a} ≠ ${b}`);
const d1 = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h), d2 = (f, x, h = 1e-3) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const vragen = (naam, n) => { const L = LAB.LEVELS.find(l => l.maak === uit(naam)); return Array.from({ length: n }, () => L.maak()); };
test('elke oplossing voldoet aan de vergelijking en aan de beginwaarde', () => {
  let goed = 0, fout = 0; for (const L of LAB.LEVELS) for (let k = 0; k < 80; k++) { const v = L.maak(), n = v.na; if (!n || !n.y) continue;
    const rest = Math.max(...n.x.map(x => Math.abs(d1(n.y, x) - n.F(x, n.y(x))) / Math.max(1, Math.abs(d1(n.y, x)))));
    if (n.fout) { assert.ok(rest > 1e-3, 'toch een oplossing: ' + v.res); fout++; } else { assert.ok(rest < 1e-4, `${v.res}: ${rest}`); goed++; }
    if (n.start) bijna(n.y(n.start[0]), n.start[1], 1e-9, 'begin ' + v.res); }
  assert.ok(goed > 300 && fout > 20);
});
test('de laatste waarde klopt met een numerieke oplossing', () => {
  const rk = uit('rk'); for (const naam of ['lScheiden', 'lFactor', 'lGrens', 'lLogistisch', 'lMengvat', 'lGroei']) for (const v of vragen(naam, 30)) { const n = v.na, x = n.x.at(-1); bijna(rk(n.F, ...n.start, x, 2000), n.y(x), 1e-4, v.res); }
});
test('evenwicht, helling, Euler en tweede orde kloppen', () => {
  for (const naam of ['lOpstellen', 'lEvenwicht']) for (const v of vragen(naam, 60)) for (const e of v.na.evenwicht) { bijna(v.na.F(0, e), 0, 1e-9, v.res); if ('stabiel' in v.na) assert.equal(v.na.F(0, e + .1) < 0 && v.na.F(0, e - .1) > 0, v.na.stabiel === e, v.res); }
  for (const v of vragen('lHelling', 80)) { const [F, a, b, m] = v.helling; assert.equal(F(a, b), m); const s = v.steps[0].tip.replaceAll('−', '-').replaceAll('²', '**2').replaceAll('·', '*').replace(/(\d|\))\(/g, '$1*('); assert.equal(vm.runInNewContext(s) + 0, m + 0, s); }
  for (const v of vragen('lEuler', 40)) { const [F, a, b, h, u] = v.na.euler, y1 = b + h * F(a, b); bijna(y1 + h * F(a + h, y1), u, 1e-9, v.res); }
  for (const v of vragen('lTweede', 60)) { const [b, c, ...Y] = v.na.twee; for (const y of Y) for (const x of [.2, .7]) assert.ok(Math.abs(d2(y, x) + b * d1(y, x) + c * y(x)) < 1e-2 * Math.max(1, Math.abs(d2(y, x))), v.res); }
});
test('hulpteksten: elke animatie is in orde en elk voorbeeld klopt', () => {
  const A = W.UitlegHulp.animaties, X = uit('DVANIM'), ids = LAB.WALKS.flatMap(w => w.s.map(s => s.id)), tekst = JSON.stringify(LAB.HULP);
  assert.deepEqual(Object.keys(LAB.HULP).filter(k => k !== 'vervolg').sort(), [...ids].sort());
  for (const [k, a] of Object.entries(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(tekst.includes(`data-uh-anim=\\"${k}\\"`), k); }
  assert.deepEqual([0, 1, 3].map(X.bad), [4, 6, 10]); assert.equal(X.veld(2), 1); assert.deepEqual([0, 2, 4].map(X.cel), [1, 4, 16]);
  X.kop.slice(1).forEach((v, i) => assert.equal(v, X.kop[i] / 2)); assert.deepEqual([...X.emmer.h].map(h => h * X.emmer.k), [1, 3, 6]);
  X.loop.slice(1).forEach((p, i) => { const [x, y] = X.loop[i]; assert.equal(p[1], y + (x + 1) / 2); });
  assert.deepEqual([1, 2, 4, 8].map(n => X.eind(n).toFixed(2)), ['3.00', '4.00', '5.06', '5.96']); assert.equal(Math.exp(2).toFixed(2), '7.39');
  const groei = X.nest.map(n => n * (1 - n / 40)); assert.equal(Math.max(...groei), groei[2]);
  bijna(d1(x => X.naar(2, x), 1) + X.naar(2, 1), 3, 1e-6, 'y′ + y = 3'); assert.equal(Math.round(100 * X.ranja(.7)), 50); assert.equal(Math.round(100 * X.ranja(1.6)), 80);
  for (const [f, b, c] of [[X.veer[0], 0, 9], [X.veer[1], .9, 9 + .45 ** 2], [X.veer[2], 6, 9]]) assert.ok(Math.abs(d2(f, .5) + b * d1(f, .5) + c * f(.5)) < 1e-3);
});
