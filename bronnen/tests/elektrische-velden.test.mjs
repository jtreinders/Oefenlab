import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/elektrische-velden/kern.js';
import {teken} from '../../site/natuurkunde/elektrische-velden/beeld.js';
import {WALK} from '../../site/natuurkunde/elektrische-velden/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-30, `${a} ≠ ${b}`);

test('kracht en veld: tekens, kwadratenwet en superpositie', () => {
  bijna(K.coulomb(5e-9, 5e-9, .05), 8.99e-5); bijna(K.coulomb(1e-9, 1e-9, .1) / K.coulomb(1e-9, 1e-9, .2), 4); assert.ok(K.coulomb(1, -1, 1) < 0);
  const dip = [{x: -1, y: 0, q: 1}, {x: 1, y: 0, q: -1}]; let [x, y] = K.veld(dip, 0, .7); assert.ok(x > 0 && Math.abs(y) < 1e-3); [x, y] = K.veld([{x: -1, y: 0, q: 1}, {x: 1, y: 0, q: 1}], 0, 0); assert.ok(Math.hypot(x, y) < 1e-3);
});
test('versnellen: bekende waarde en onafhankelijk van de afstand', () => { bijna(K.vNa(K.QE, 100, K.ME), 5.93e6, 2e-3); bijna(.5 * K.MP * K.vNa(K.QE, 1000, K.MP) ** 2, 1000 * K.QE); });
test('hangende ballonnen: evenwicht van krachten', () => { for (const [a, b] of [[100, 100], [240, 200], [-60, 40]]) { const h = K.hangend(a * 1e-9, b * 1e-9); assert.equal(Math.sign(h.hoek), Math.sign(a * b)); if (h.r > .1201) bijna(K.coulomb(a * 1e-9, b * 1e-9, h.r), .002 * K.GZ * Math.tan(h.hoek), .03); } assert.equal(K.hangend(0, 1e-7).r.toFixed(3), '0.300'); });
test('macht schrijft de macht van tien goed', () => { assert.equal(K.macht(1.602e-19), '1,6·10⁻¹⁹'); assert.equal(K.macht(1e6), '1·10⁶'); assert.equal(K.macht(26500000), '2,65·10⁷'); });
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null|positiefe|negatiefe/.test(t), t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { const T = teken(b); assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los ? T.los(1.3) : '') + T.label), L.id + JSON.stringify(b)); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap is te tekenen', () => { for (const w of WALK) { const T = teken(w.b); for (const t of [0, .4, 3, 17]) assert.ok(!/NaN|undefined/.test(T.vast + (T.los?.(t) || '')), w.id); } });
