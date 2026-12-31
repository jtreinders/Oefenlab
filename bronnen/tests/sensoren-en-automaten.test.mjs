import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/sensoren-en-automaten/kern.js';
import {teken} from '../../site/natuurkunde/sensoren-en-automaten/beeld.js';
import {WALK} from '../../site/natuurkunde/sensoren-en-automaten/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-12, `${a} ≠ ${b}`);
const goed = b => { const T = teken(b); for (const t of [0, .4, 1.9, 17]) assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los?.(t) || '') + T.label), JSON.stringify(b)); };

test('sensoren: kleinere weerstand bij licht en warmte, spanningsdeler klopt', () => {
  bijna(K.ldr(10), 1e4); assert.ok(K.ldr(1000) < K.ldr(100)); bijna(K.ntc(25), 1e4); bijna(K.ntc(0), 33621, 2e-3); assert.ok(K.ntc(80) < K.ntc(20)); bijna(K.deler(1e4, 1e4), 2.5); bijna(K.deler(12500, 1e4), 2.222);
  for (const x of [.5, 3]) assert.ok(K.basis(x).aan); for (const x of [10, 300]) assert.ok(!K.basis(x).aan && K.basis(x).u < .7);
});
test('testdag: het goede ontwerp haalt alles, elk fout ontwerp mist iets, de verbetering helpt', () => {
  for (const op in K.OPDRACHT) assert.ok(K.dag(K.ontwerp(op)).goed, op);
  for (const [op, a] of K.FOUT) assert.ok(!K.dag(K.ontwerp(op, a)).goed, op + JSON.stringify(a));
});
test('testdag: verkeerde sensor of actuator haalt nooit alle eisen', () => {
  for (const op in K.OPDRACHT) for (const s in K.SENSOR) for (const v in K.VERWERKER) for (const r of ['onder', 'boven']) for (const a in K.ACTUATOR) { const o = K.ontwerp(op, {s, v, r, a}), D = K.dag(o); assert.equal(D.eisen.length, 3); if (D.goed) { assert.equal(a, K.OPDRACHT[op].goed.a, JSON.stringify(o)); if (op !== 'kas') assert.equal(s, K.OPDRACHT[op].goed.s, JSON.stringify(o)); } }
});
test('AD-omzetter', () => { assert.equal(K.adc(0, 3), 0); assert.equal(K.adc(5, 3), 7); assert.equal(K.adc(2.5, 3), 4); bijna(K.trede(10), 5 / 1024); assert.equal(K.bin(5, 4), '0101'); });
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t); assert.ok(Q.stappen.length);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.ok(s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord >= 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(b); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap, elk systeem en elk ontwerp is te tekenen', () => {
  for (const w of WALK) goed(w.b); for (const id in K.SYS) for (const aan of [0, 1]) goed({scene: 'keten', id, aan}); for (const s in K.SENSOR) for (const a in K.ACTUATOR) for (const op in K.OPDRACHT) goed({scene: 'dag', o: K.ontwerp(op, {s, a, v: 'gewoon', r: 'boven'})}); for (const n of [2, 3, 4, 6]) goed({scene: 'adc', n});
});
test('dimmer: meer weerstand geeft minder stroom en vermogen', () => {
  assert.equal(K.dimmer(24).I, .25); assert.equal(K.dimmer(24).P, 1.5); assert.equal(K.dimmer(0).P, 6);
  for (let R = 1; R <= 100; R++) assert.ok(K.dimmer(R).P < K.dimmer(R - 1).P);
  assert.doesNotMatch(teken({scene: 'dimmer', R: 24}).vast, /NaN|undefined/);
});
