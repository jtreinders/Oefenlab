import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/golven/kern.js';
import {teken} from '../../site/natuurkunde/golven/beeld.js';
import {WALK} from '../../site/natuurkunde/golven/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-9, `${a} ≠ ${b}`);

test('een lopende golf schuift in één trillingstijd één golflengte op', () => { for (const ri of [1, -1]) for (const x of [.1, .7, 1.3]) { bijna(K.golf(x + ri * 1.2, 2, 3, 1.2, .5, ri), K.golf(x, 0, 3, 1.2, .5, ri), 1e-6); bijna(K.golf(x + ri * .3, .5, 3, 1.2, .5, ri), K.golf(x, 0, 3, 1.2, .5, ri), 1e-6); const h = 1e-5; assert.equal(Math.sign(K.golf(x, h, 1, 1.2, .5, ri) - K.golf(x, 0, 1, 1.2, .5, ri)), K.kant(x, 0, 1.2, .5, ri)); } });
test('staande golven: knoop bij vast of dicht, buik bij open', () => { for (const s of ['snaar', 'dicht', 'open']) for (let n = 1; n < 6; n++) { const L = .6, {K: kn, B} = K.knopen(s, n, L); for (const x of kn) assert.ok(Math.abs(K.vorm(s, n, L, x)) < 1e-9, `${s} ${n}`); for (const x of B) bijna(Math.abs(K.vorm(s, n, L, x)), 1); assert.equal(kn.length, s === 'snaar' ? n + 1 : n); assert.equal(B.length, s === 'open' ? n + 1 : n); bijna(K.vorm(s, n, L, .05 + K.lamToon(s, n, L)), K.vorm(s, n, L, .05), 1e-6); } });
test('bekende waarden: tralie, plek en doppler', () => { bijna(K.tralieHoek(500, 633, 1), 18.45, 1e-3); assert.ok(Number.isNaN(K.tralieHoek(600, 650, 3))); const p = K.plek(3, 4.5, 3); bijna(Math.hypot(p.x, p.y - 1.5), 3); bijna(Math.hypot(p.x, p.y + 1.5), 4.5); assert.ok(K.lamDoppler(1, .1) > 1); });
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord >= 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    if (L.id === 'interferentie') { const {a, b, D} = Q.beeld; assert.ok(D <= a + b && D >= b - a, t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { const T = teken(b); assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los ? T.los(1.3) : '') + T.label), L.id + JSON.stringify(b)); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap is te tekenen', () => { for (const w of WALK) { const T = teken(w.b); for (const t of [0, .4, 3, 17]) assert.ok(!/NaN|undefined/.test(T.vast + (T.los?.(t) || '')), w.id); } });
