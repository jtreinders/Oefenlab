import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/breking/kern.js';
import {teken} from '../../site/natuurkunde/breking/beeld.js';
import {WALK} from '../../site/natuurkunde/breking/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-9, `${a} ≠ ${b}`), G = Math.PI / 180;

test('Snellius en grenshoek: bekende waarden, heen en terug dezelfde weg', () => { bijna(K.breek(50, 1, 1.52), 30.26); bijna(K.grens(1.33), 48.75); bijna(K.grens(2.42), 24.41); assert.ok(Number.isNaN(K.breek(60, 1.5, 1))); assert.ok(Number.isNaN(K.grens(1, 1.5))); for (const i of [10, 35, 70]) bijna(K.breek(K.breek(i, 1, 1.5), 1.5, 1), i); });
test('terugkaatsing: 4 % bij glas loodrecht, alles boven de grenshoek', () => { bijna(K.terug(0, 1, 1.5), .04); assert.equal(K.terug(60, 1.5, 1), 1); assert.ok(K.terug(80, 1, 1.5) > .3); });
test('prisma: violet buigt sterker af dan rood, elke kleur komt eruit', () => { for (let i = 42; i <= 58; i++) { const a = K.KLEUR.map(q => K.prisma(i, q[2]).afb); assert.ok(a.every(Number.isFinite)); for (let j = 1; j < a.length; j++) assert.ok(a[j] > a[j - 1]); } bijna(K.prisma(48.59, 1.5).afb, 37.18); });
test('kijken in water: breekpunt voldoet aan Snellius', () => { for (const [x, d] of [[60, 50], [280, 100], [340, 125]]) { const b = K.breekpunt(x, 78, d, 1.33); bijna(Math.sin(Math.atan(b / 78)), 1.33 * Math.sin(Math.atan((x - b) / d)), 1e-6); } bijna(K.schuif(50, 1.52, 10), 10 * Math.sin((50 - 30.26) * G) / Math.cos(30.26 * G)); });
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(41); for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t); assert.ok(Q.stappen.length);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord >= 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { const T = teken(b); assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los ? T.los(1.3) : '') + T.label), L.id + JSON.stringify(b)); b = {...b, ...s.toon}; } } }
});
test('elke uitlegstap en elke hoek is te tekenen', () => { const goed = b => { const T = teken(b); for (const t of [0, .4, 17]) assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.los?.(t) || '')), JSON.stringify(b)); }; for (const w of WALK) goed(w.b); for (const s of ['water', 'perspex', 'glas', 'diamant']) for (let i = 0; i <= 85; i += 5) { goed({scene: 'vlak', van: 'lucht', naar: s, i, fronten: i % 2}); goed({scene: 'vlak', van: s, naar: 'lucht', i}); } for (let i = 25; i <= 75; i++) goed({scene: 'vezel', i}); });
