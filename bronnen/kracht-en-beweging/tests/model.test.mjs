// node --test bronnen/kracht-en-beweging/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/kracht-en-beweging/model.js';

test('rit: eindsnelheid waar nettokracht 0 is', () => {
  const p = {m: 85, Fa: 30, k: .3, crol: .006};
  let st = {v: 0, s: 0}; for (let i = 0; i < 4000; i++) st = M.ritStap(st, p, .1);
  assert.ok(Math.abs(st.v - M.eindSnelheid(p)) < .02);
  assert.ok(Math.abs(M.ritKrachten(st.v, p).Fnet) < .05);
});
test('rit: stilstaand voertuig zonder aandrijving blijft staan', () => {
  const st = M.ritStap({v: 0, s: 0}, {m: 1200, Fa: 0, k: .4, crol: .012, Frem: 5000}, 1);
  assert.equal(st.v, 0); assert.equal(st.s, 0);
});
test('energie: formules', () => {
  assert.equal(M.zwaarteEnergie(50, 3, 10), 1500);
  assert.equal(M.bewegingsEnergie(1000, 20), 200000);
  assert.ok(Math.abs(M.snelheidUitHoogte(20, 10) - 20) < 1e-9);
  assert.equal(M.arbeid(200, 6), 1200);
});
test('val zonder lucht: v = √(2gh) en massa maakt niet uit', () => {
  for (const m of [.5, 5]) { let st = {y: 0, v: 0, t: 0}; const p = {m, h: 20, g: 9.8, k: 0}; while (st.y < 20) st = M.valStap(st, p, .05);
    assert.ok(Math.abs(st.v - M.snelheidUitHoogte(20, 9.8)) < .01); assert.ok(Math.abs(st.t - Math.sqrt(40 / 9.8)) < .01); }
});
test('val met lucht: lichte bal is langzamer en er ontstaat warmte', () => {
  const k = .0107, r = [.5, 5].map(m => { let st = {y: 0, v: 0, t: 0}; const p = {m, h: 60, g: 9.8, k}; while (st.y < 60) st = M.valStap(st, p, .05); return {st, e: M.valEnergie(st, p)}; });
  assert.ok(r[0].st.v < r[1].st.v); assert.ok(r[0].e.Q > 0);
});
test('halfpipe zonder wrijving: energie blijft behouden, zelfde hoogte aan de andere kant', () => {
  const b = M.halfpipe(3.5, 4), p = {m: 50, g: 9.8, wr: 0}, E0 = M.zwaarteEnergie(50, 2.5, 9.8);
  let st = {s: b.sBijHoogte(2.5), v: 0, t: 0}, hMax = 0, vMax = 0;
  for (let i = 0; i < 600; i++) { st = M.pijpStap(st, p, b, .01); const e = M.pijpEnergie(st, p, b, E0); vMax = Math.max(vMax, Math.abs(st.v)); if (b.pos(st.s).x > 0) hMax = Math.max(hMax, e.h); assert.ok(Math.abs(e.Ez + e.Ek - E0) < E0 * .005); }
  assert.ok(Math.abs(vMax - M.snelheidUitHoogte(2.5, 9.8)) < .02); assert.ok(Math.abs(hMax - 2.5) < .02);
});
test('halfpipe met wrijving: komt steeds minder hoog', () => {
  const b = M.halfpipe(3.5, 4), p = {m: 50, g: 9.8, wr: .25}, E0 = M.zwaarteEnergie(50, 2.5, 9.8);
  let st = {s: b.sBijHoogte(2.5), v: 0, t: 0}, hMax = 0;
  for (let i = 0; i < 600; i++) { st = M.pijpStap(st, p, b, .01); if (b.pos(st.s).x > 0) hMax = Math.max(hMax, b.pos(st.s).y); }
  assert.ok(hMax < 2.4); assert.ok(M.pijpEnergie(st, p, b, E0).Q > 0);
});
test('getallen lezen', () => {
  assert.equal(M.leesGetal('3,5'), 3.5); assert.equal(M.leesGetal('12.000'), 12); assert.equal(M.leesGetal('12 000'), 12000); assert.equal(M.leesGetal('0.125'), .125); assert.equal(M.leesGetal('3 m'), 3); assert.ok(Number.isNaN(M.leesGetal('m')));
});
