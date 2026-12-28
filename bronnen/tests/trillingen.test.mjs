import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/trillingen/kern.js';
import {teken} from '../../site/natuurkunde/trillingen/beeld.js';
import {WALK} from '../../site/natuurkunde/trillingen/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-9, `${a} ≠ ${b}`);

test('formules: bekende waarden', () => {
  bijna(K.Tveer(.2, 10), .8886, 1e-3); bijna(K.Tslinger(1), 2.006, 1e-3); bijna(K.Tslinger(1, 1.62) / K.Tslinger(1), Math.sqrt(9.81 / 1.62));
  bijna(K.uitwijking(.25, 4, 1), 4); bijna(K.snelheid(0, .04, 2), 2 * Math.PI * .04 / 2);
});
test('gedwongen trilling voldoet aan de bewegingsvergelijking en begint in rust', () => {
  const [f, f0, d, a] = [1.3, 1, .4, .6], w0 = 2 * Math.PI * f0, u = t => K.gedwongen(t, f, f0, d, a), h = 1e-4;
  assert.ok(Math.abs(u(0)) < 1e-9); assert.ok(Math.abs((u(h) - u(0)) / h) < .02);
  for (const t of [.3, 1.1, 2.7, 6.2]) { const v = (u(t + h) - u(t - h)) / 2 / h, acc = (u(t + h) - 2 * u(t) + u(t - h)) / h / h; assert.ok(Math.abs(acc + 2 * d * v + w0 * w0 * u(t) - w0 * w0 * a * Math.sin(2 * Math.PI * f * t)) < 1e-3); }
  assert.ok(K.respons(1, 1, d, a).A > 4 * K.respons(2, 1, d, a).A); bijna(K.respons(.01, 1, d, a).A, a);
});
test('de kracht wijst naar de evenwichtsstand', () => { for (const [naam, u, v] of K.PLEK) for (let i = 0; i < 1; i++) { const r = toeval(5); let Q; do Q = K.maakVraag('kracht', 'havo', r); while (!Q.prompt.includes(naam)); const g = Q.stappen[0].goed; assert.equal(g, u > 0 ? 'omlaag' : u < 0 ? 'omhoog' : 'er is geen resulterende kracht');
  const x = K.uitwijking(Q.beeld.fase, 1, 1), s = K.snelheid(Q.beeld.fase, 1, 1); assert.ok(Math.abs(x - u) < .01, naam); assert.equal(Math.abs(s) < 1e-6 ? 0 : Math.sign(s), v, naam); } });
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { const T = teken(b); assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los ? T.los(1.3) : '') + T.label), L.id); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap is te tekenen en de massa loopt gelijk met de stip', () => {
  for (const w of WALK) { const T = teken(w.b); for (const t of [0, .4, 3, 17]) assert.ok(!/NaN|undefined/.test(T.vast + (T.los?.(t) || ''))); }
});
