import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/kleur-en-spectrum/kern.js';
import {teken} from '../../site/natuurkunde/kleur-en-spectrum/beeld.js';
import {WALK} from '../../site/natuurkunde/kleur-en-spectrum/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-12, `${a} ≠ ${b}`), {RGB} = K;
const goed = b => { const T = teken(b); for (const t of [0, .4, 17]) assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los?.(t) || '') + T.label), JSON.stringify(b)); };

test('licht optellen, filters en inkt vermenigvuldigen', () => {
  assert.equal(K.naam(K.samen(RGB.rood, RGB.groen)), 'geel'); assert.equal(K.naam(K.samen(RGB.geel, RGB.blauw)), 'wit');
  assert.equal(K.naam(K.door(RGB.geel, RGB.cyaan)), 'groen'); assert.equal(K.naam(K.door(RGB.magenta, RGB.geel)), 'rood'); assert.equal(K.naam(K.door(RGB.groen, RGB.rood)), 'zwart');
  assert.equal(K.delen(RGB.wit), 'rood, groen en blauw'); assert.equal(K.delen(RGB.zwart), 'niets');
});
test('golflengte, frequentie en soort straling', () => {
  bijna(K.freq(5.32e-7), 5.635e14); assert.equal(K.soort(5.5e-7).id, 'licht'); assert.equal(K.soort(1e-5).id, 'ir'); assert.equal(K.soort(.12).id, 'micro'); assert.equal(K.soort(3).id, 'radio'); assert.equal(K.soort(1e-10).id, 'rontgen');
  for (let i = 1; i < K.SOORT.length; i++) assert.equal(K.SOORT[i].van, K.SOORT[i - 1].tot); assert.equal(K.lengte(5.32e-7), '532 nm'); assert.equal(K.lengte(.12), '12 cm'); assert.equal(K.macht(5.32e-7), '5,32·10⁻⁷');
});
test('spectra: verschuivingswet van Wien, gloeilamp loopt op naar infrarood', () => {
  for (const T of [2700, 5800]) { let m = 0, top = 0; for (let nm = 200; nm < 3000; nm++) { const p = K.planck(nm, T); if (p > m) { m = p; top = nm; } } bijna(top, 2.898e6 / T, 2e-3); }
  assert.ok(K.LAMP.gloei.fn(450) < .15 && K.LAMP.gloei.fn(900) > 1); assert.ok(K.LAMP.zon.fn(450) > .9 && K.LAMP.zon.fn(700) > .7); for (const L of Object.values(K.LAMP)) for (let nm = 380; nm <= 780; nm++) assert.ok(L.fn(nm) >= 0 && L.fn(nm) <= 1.03);
});
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t); assert.ok(Q.stappen.length);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord >= 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(b); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap, elk voorwerp en elke golflengte is te tekenen', () => {
  for (const w of WALK) goed(w.b); for (const a of Object.values(RGB)) for (const b of Object.values(RGB)) { goed({scene: 'filter', licht: a, f: b, f2: RGB.geel}); goed({scene: 'voorwerp', licht: a, stof: b, vorm: 'bal'}); } for (let e = -12.5; e <= 3.5; e += .25) goed({scene: 'em', lam: 10 ** e});
});
