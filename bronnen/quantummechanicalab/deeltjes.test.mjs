/* Foto-elektrisch effect en golflengte van een deeltje: rekenmodel en rekenvragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/natuurkunde/quantummechanicalab/deeltjesmodel.js';
import { lesstof, oefenvragen } from '../../site/natuurkunde/quantummechanicalab/lesstof.js';
const rel = (a, b, e = 1e-3) => assert.ok(Math.abs(a - b) <= e * Math.abs(b), `${a} ≠ ${b}`);

test('foton, uittree-energie en grensgolflengte', () => {
  rel(M.fotonEnergie(300), 4.133); rel(M.kinetisch(300, 'natrium'), 1.673); rel(M.H_EV * M.frequentie(432), M.fotonEnergie(432), 1e-5);
  for (const m of Object.keys(M.METALEN)) { assert.ok(Math.abs(M.kinetisch(M.grensgolflengte(m), m)) < 1e-9); assert.ok(M.kinetisch(M.grensgolflengte(m) + 1, m) < 0); }
});
test('golflengte en snelheid uit de SI-constanten', () => {
  const h = 6.62607e-34, m = 9.10938e-31, e = 1.602177e-19;
  for (const U of [1000, 4000, 10000]) { rel(M.deBroglie(U) * 1e-9, h / Math.sqrt(2 * m * e * U), 1e-5); rel(M.eindsnelheid(U) * 1000, Math.sqrt(2 * e * U / m), 1e-5); }
  rel(M.deBroglie(1000) / M.deBroglie(4000), 2); rel(M.deBroglie(4000) / M.deBroglie(4000, M.PROTON), 42.85);
});
test('ringen: kleine-hoekbenadering, volgorde en stippen op de ring', () => {
  const g = M.deBroglie(4000), r = M.VLAKKEN.map(d => M.ringstraal(g, d)); rel(r[0], M.SCHERM * g / M.VLAKKEN[0], .02); assert.ok(r[1] > r[0]);
  const s = Array.from({ length: 2500 }, (_, i) => Math.hypot(...M.detectie(i, g))); assert.ok(s.every(Number.isFinite));
  assert.ok(s.filter(q => Math.min(q > .6 ? 9 : 0, ...r.map(R => Math.abs(q - R))) < .35).length > 2480);
});
test('remspanning: alleen een elektron met meer energie dan e·U komt aan', () => {
  for (const [E, U] of [[1.7, 0], [1.7, 1.6], [4, 1]]) { const t = M.aankomst(E, U); rel(M.vlucht(t - 1e-9, E, U), 1); assert.equal(M.vlucht(t + .01, E, U), null); }
  for (let t = 0; t < 40; t += .05) { const x = M.vlucht(t, 1.7, 2); assert.ok(x === null || x < 1.7 / 2 + 1e-9); } assert.equal(M.aankomst(1.7, 1.8), Infinity);
});
test('rekenvragen en hun varianten kloppen', () => {
  const n = s => +s.replace(',', '.');
  for (let i = 0; i < 40; i++) for (const v of [false, true]) {
    const a = oefenvragen('fotoelektrisch', v)[4], [E, W] = [...a.vraag.matchAll(/([\d,]+) eV/g)].map(q => n(q[1])); assert.ok(Math.abs(a.goed - (E - W)) < 1e-9);
    const b = oefenvragen('materiegolf', v)[4], p = n(b.vraag.match(/van ([\d,]+) ×/)[1]); assert.ok(Math.abs(b.goed - .66 / p) < 1e-9);
  }
  assert.match(lesstof.materiegolf.vragen[3].uitleg, /38,8 pm naar 19,4/); rel(M.deBroglie(1000) * 1000, 38.8, 2e-3);
});
