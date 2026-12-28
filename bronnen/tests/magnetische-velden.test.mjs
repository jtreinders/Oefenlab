import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/magnetische-velden/kern.js';
import {teken} from '../../site/natuurkunde/magnetische-velden/beeld.js';
import {WALK} from '../../site/natuurkunde/magnetische-velden/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-12, `${a} ≠ ${b}`);

test('richtingen: rechterhandregels', () => {
  assert.deepEqual(K.richtingDraad(1, 1, 0).map(x => x + 0), [0, 1]); assert.deepEqual(K.richtingDraad(1, 0, 1).map(x => x + 0), [-1, 0]); assert.deepEqual(K.richtingDraad(-1, 1, 0).map(x => x + 0), [0, -1]);
  assert.deepEqual(K.lorentz([1, 0], -1), [0, 1]); assert.deepEqual(K.lorentz([0, 1], 1), [1, 0]);
  // Spoel: voorkant omhoog = bovenin het papier in, onderin het papier uit; het veld binnenin wijst naar links.
  assert.ok(K.veldDraden([{x: 0, y: 1, z: -1}, {x: 0, y: -1, z: 1}], 0, 0)[0] < 0);
});
test('bekende waarden en verbanden', () => {
  bijna(K.Bdraad(10, .05), 4e-5); bijna(K.Bspoel(400, 2, .2), 5.027e-3); bijna(K.straal(9.109e-31, 1e7, 2e-3), .02843); bijna(K.flux(.2, .01, 60), 1e-3);
  const p = {f: .5, N: 200, B: .2, A: .01}, h = 1e-5; for (const t of [.1, .6, 1.3]) bijna(K.dynamo(t, p).U, -p.N * (K.dynamo(t + h, p).F - K.dynamo(t - h, p).F) / 2 / h, 1e-4);
  assert.ok(Math.abs(K.magneet(0).U) < 1e-3 && K.magneet(0).F > K.magneet(1).F);
});
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { const T = teken(b); assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los ? T.los(1.3) : '') + T.label), L.id + JSON.stringify(b)); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap is te tekenen', () => { for (const w of WALK) { const T = teken(w.b); for (const t of [0, .4, 3, 17]) assert.ok(!/NaN|undefined/.test(T.vast + (T.los?.(t) || '')), w.id); } });
