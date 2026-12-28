import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/arbeid-en-energie/kern.js';
import {teken} from '../../site/natuurkunde/arbeid-en-energie/beeld.js';
import {WALK} from '../../site/natuurkunde/arbeid-en-energie/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-9, `${a} ≠ ${b}`);

test('bekende waarden', () => {
  bijna(K.arbeid(80, 10, 30), 692.8); assert.equal(K.arbeid(80, 10, 90), 0); bijna(K.Ek(1000, 20), 2e5); bijna(K.Ev(400, .1), 2); bijna(K.veerSnelheid(400, .1, .2), 4.472); bijna(K.vermogen(K.top(6e4)), 6e4);
  bijna(K.worp(4, 0, 1.8).ver, 4 * Math.sqrt(3.6 / 9.81)); bijna(K.worp(15, 30, 0).ver, K.worp(15, 60, 0).ver); assert.ok(K.worp(15, 45, 0).ver > K.worp(15, 44, 0).ver && K.worp(15, 45, 0).ver > K.worp(15, 46, 0).ver);
});
test('op de heuvel blijft de energie bewaard', () => {
  for (const [h1, h2, m, Fw] of [[20, 11, 250, 0], [20, 18, 250, 300], [10, 30, 100, 20], [25, 0, 500, 500]]) { const R = K.rit(h1, h2, m, Fw), E = K.Ez(m, h1); for (const p of R) { assert.ok(p.h >= 0 && p.Q >= 0 && p.v >= 0); const som = K.Ez(m, p.h) + K.Ek(m, p.v) + p.Q; assert.ok(som <= E * 1.001 && som >= E * .999, `${som} bij ${p.x}`); } }
  bijna(K.rit(20, 11, 250, 0).find(p => p.x >= 18).v, Math.sqrt(2 * 9.81 * 20), .002); assert.equal(K.rit(10, 30, 100, 0).haalt, false); assert.equal(K.rit(20, 11, 250, 0).haalt, true);
});
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(47); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { const T = teken(b); assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los ? T.los(1.3) + T.los(0) : '') + T.label), L.id + JSON.stringify(b)); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap en uiterste stand is te tekenen', () => { for (const b of [...WALK.map(w => w.b), {scene: 'worp', v: 2, hoek: 0, h: 0}, {scene: 'heuvel', h1: 5, h2: 30, m: 100, Fw: 500}, {scene: 'auto', v: 55, lijn: true, P: 1e4}]) { const T = teken(b); for (const t of [0, .4, 3, 17]) assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los?.(t) || '')), JSON.stringify(b)); } });
