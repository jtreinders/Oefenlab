import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/medische-beeldvorming/kern.js';
import {teken} from '../../site/natuurkunde/medische-beeldvorming/beeld.js';
import {WALK} from '../../site/natuurkunde/medische-beeldvorming/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p, `${a} ≠ ${b}`);
const goed = b => { const T = teken(b); for (const t of [0, .4, 3, 17]) assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los?.(t) || '') + T.label), JSON.stringify(b)); };

test('halveringsdiktes passen bij de NIST-coëfficiënten (cm²/g) maal de dichtheid', () => { for (const [E, stof, mu, rho] of [[50, 'spier', .2264, 1.06], [50, 'bot', .4242, 1.92], [50, 'lood', 8.041, 11.35], [100, 'spier', .1693, 1.06], [100, 'bot', .1855, 1.92], [100, 'lood', 5.549, 11.35]]) bijna(K.DHALF[E][stof], Math.LN2 / mu / rho, .03); });
test('echo, MRI en activiteit: bekende waarden en omkeren', () => { bijna(K.echotijd(7.7), 100); bijna(K.echodiepte(K.echotijd(4.2)), 4.2); bijna(K.larmor(3), 127.74); bijna(K.over(24, 6), .0625); });
test('achter bot komt minder straling aan, en bij 100 keV is het verschil kleiner', () => { const v = E => K.door(3, E).deel / K.door(0, E).deel; assert.ok(v(50) > v(100) && v(100) > 1); assert.equal(K.door(6, 50).deel, 1); });
test('CT: met 60 richtingen lijkt het beeld op de borstkas, met 4 niet', () => {
  const fout = n => { const b = K.ct(n); let s = 0; for (let r = 0; r < K.CTN; r++) for (let m = 0; m < K.CTN; m++) s += Math.abs(b[r * K.CTN + m] - K.borst(-1 + 2 * (m + .5) / K.CTN, -1 + 2 * (r + .5) / K.CTN)); return s / K.CTN ** 2; };
  assert.ok(fout(60) < .12, String(fout(60))); assert.ok(fout(4) > 2 * fout(60)); assert.ok(fout(16) < fout(4));
});
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(43); for (let i = 0; i < 120; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t); assert.ok(Q.stappen.length);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, s.opties.length); assert.ok(s.opties.length > 1); } else { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(b); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap en elke stand van de schuiven is te tekenen', () => { for (const w of WALK) goed(w.b); for (let d = 2; d <= 14; d += .5) for (const gel of [true, false]) goed({scene: 'echo', d, gel}); for (const n of [1, 2, 8, 16]) goed({scene: 'ct', n}); for (const deel of [1, .3, .06]) { goed({scene: 'scinti', deel}); goed({scene: 'pet', deel}); } for (const stof of ['spier', 'bot', 'lood']) goed({scene: 'laag', stof, E: 100, n: .2}); });
