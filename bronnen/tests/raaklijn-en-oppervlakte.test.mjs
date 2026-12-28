import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/raaklijn-en-oppervlakte/kern.js';
import {teken} from '../../site/natuurkunde/raaklijn-en-oppervlakte/beeld.js';
import {stap} from '../../site/gedeeld/tekenbouw.js';
import {WALK} from '../../site/natuurkunde/raaklijn-en-oppervlakte/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-9, `${a} ≠ ${b}`);

test('snelheid is de steilheid van s en versnelling die van v', () => {
  const h = 1e-5; for (const m of [{k: [[0, 0], [3, 12], [7, 12], [9, 0]]}, {ve: 30, tau: 2}, {k: [[0, 15], [2, 15], [8, 3]]}]) for (const t of [.5, 1.7, 3.3, 5.2, 7.4]) { bijna((K.S(m, t + h) - K.S(m, t - h)) / 2 / h, K.V(m, t), 1e-4); assert.ok(Math.abs((K.V(m, t + h) - K.V(m, t - h)) / 2 / h - K.A(m, t)) < 1e-3); }
});
test('bekende waarden', () => {
  const rit = {k: [[0, 0], [3, 12], [7, 12], [9, 0]]}; bijna(K.S(rit, 9), 78); bijna(K.S(rit, 3), 18); bijna(K.vgem({k: [[0, 0], [6, 18]]}, 2, 6), 12); bijna(K.S({k: [[0, 0], [2, 19.62]]}, 2), 19.62);
  assert.equal(stap(78, 6), 20); assert.equal(stap(12, 6), 2); assert.equal(stap(.4, 8), .05);
});
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(43); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { const T = teken(b); assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los ? T.los(1.3) + T.los(0) : '') + T.label), L.id + JSON.stringify(b)); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap is te tekenen', () => { for (const w of WALK) { const T = teken(w.b); for (const t of [0, .4, 3, 17]) assert.ok(!/NaN|undefined/.test(T.vast + (T.los?.(t) || '')), w.id); } });
