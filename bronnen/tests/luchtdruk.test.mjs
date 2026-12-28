import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/luchtdruk/kern.js';
import {teken} from '../../site/natuurkunde/luchtdruk/beeld.js';
import {WALK} from '../../site/natuurkunde/luchtdruk/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-2) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-12, `${a} ≠ ${b}`);
const goed = b => { const T = teken(b); for (const t of [0, .4, 1.9, 17]) assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los?.(t) || '') + T.label), JSON.stringify(b)); };

test('luchtdruk en kookpunt op hoogte (standaardatmosfeer)', () => { bijna(K.druk(0), 1013); bijna(K.druk(5000), 540); bijna(K.druk(8849), 314); bijna(K.kook(1013), 100); bijna(K.kook(K.druk(5500)), 82, .02); });
test('barometer: 760 mm kwik en ruim 10 m water', () => { bijna(1000 * K.kolom(1013, 'kwik'), 760, 2e-3); bijna(K.kolom(1013, 'water'), 10.33, 2e-3); bijna(K.kolom(1013, 'water') / K.kolom(1013, 'kwik'), 13.6); });
test('kracht door drukverschil en het weer', () => { assert.equal(K.kracht(800, 20), 160); assert.equal(K.weer(1030), 'zon'); assert.equal(K.weer(990), 'regen'); assert.ok(K.verloop(2) > 1020 && K.verloop(34) < 1000 && K.verloop(64) > 1020); });
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t); assert.ok(Q.stappen.length);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.ok(s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord >= 0 && K.kloptStap(s, K.leesGetal(String(+s.antwoord.toPrecision(5)).replace('.', ','))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(b); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap en elke stand is te tekenen', () => {
  for (const w of WALK) goed(w.b); for (let h = 0; h <= 11000; h += 500) goed({scene: 'hoogte', h, zak: true}); for (const D of Object.values(K.DING)) goed({scene: 'meter', p: D.p}); for (const p of [0, 500, 1000]) for (const m of [0, 5, 40]) goed({scene: 'zuignap', p, A: 20, m}); for (let p = 990; p <= 1013; p++) goed({scene: 'rietje', p}); for (const d of [22, 32, 46]) goed({scene: 'kaart', d}); for (const stof of ['kwik', 'water']) for (const p of [970, 1045]) goed({scene: 'kwik', p, stof});
});
