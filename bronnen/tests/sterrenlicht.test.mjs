import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/sterrenlicht/kern.js';
import {teken} from '../../site/natuurkunde/sterrenlicht/beeld.js';
import {WALK} from '../../site/natuurkunde/sterrenlicht/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p, `${a} ≠ ${b}`);
const goed = b => { const T = teken(b); for (const t of [0, .4, 17]) assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los?.(t) || '') + T.label), JSON.stringify(b)); };

test('wet van Wien klopt met de top van de planckkromme', () => { for (const T of [3000, 5780, 12000]) { let m = 0, t = 0; for (let nm = 100; nm < 1500; nm++) { const p = K.planck(nm, T); if (p > m) { m = p; t = nm; } } bijna(t, K.top(T), 4e-3); } bijna(K.top(5780), 501.4); });
test('Stefan-Boltzmann, kwadratenwet en doppler: bekende waarden en omkeren', () => {
  bijna(K.vermogen(K.ZON.R, K.ZON.T), 3.85e26, .01); bijna(K.intensiteit(K.ZON.P, K.AE), 1369, .005); bijna(K.maalZon(2, 11560), 64); bijna(K.straalUit(K.vermogen(1e9, 4000), 4000), 1e9); bijna(K.verschoven(656.3, .01 * K.C), 662.863);
});
test('elke echte ster ligt in het gebied dat erbij staat', () => { for (const s of Object.values(K.STER)) assert.equal(K.gebied(s.T, K.maalZon(s.R, s.T)), s.soort, s.naam); });
test('getallen in de tekst', () => { assert.equal(K.duizend(5780), '5780'); assert.equal(K.duizend(12100), '12 100'); assert.equal(K.keer(87800), '88 000'); assert.equal(K.macht(3.85e26), '3,85·10²⁶'); });
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t); assert.ok(Q.stappen.length);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, s.opties.length); assert.ok(s.opties.length > 1); } else { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(b); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap en elke stand van de schuiven is te tekenen', () => { for (const w of WALK) goed(w.b); for (let T = 2800; T <= 35000; T += 700) for (const L of [3e-4, .1, 1, 500, 5e5]) goed({scene: 'hr', T, L}); for (const R of [.01, .2, 1, 30, 1000]) for (const T of [3000, 25000]) goed({scene: 'ster', R, T}); for (let v = -.05; v < .051; v += .005) goed({scene: 'doppler', v}); });
