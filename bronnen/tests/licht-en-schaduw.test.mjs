import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/licht-en-schaduw/kern.js';
import {teken} from '../../site/natuurkunde/licht-en-schaduw/beeld.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, dicht = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} ≠ ${b}`);

test('schaduw: gelijkvormige driehoeken', () => {
  const [a, b] = K.schaduw([0, 100], {x: 20, boven: 96, onder: 104}, 60); dicht(b - a, 24); dicht((a + b) / 2, 100);
  assert.ok(K.schaduw([0, 50], {x: 20, boven: 96, onder: 104}, 60)[0] > a, 'lamp hoger: schaduw lager');
});
test('kernschaduw en halfschaduw volgen uit welke lampen je ziet', () => {
  const v = {x: 300, boven: 113, onder: 173}, L = [[44, 95], [44, 190]], Z = K.stukken(L, v, 440, 24, 262);
  assert.deepEqual(Z.map(z => z[2]), ['licht', 'halfschaduw', 'kernschaduw', 'halfschaduw', 'licht']);
  const klein = K.stukken([[44, 60], [44, 230]], {x: 200, boven: 137, onder: 149}, 440, 24, 262, true); assert.ok(!klein.some(z => z[2] === 'kernschaduw'));
});
test('spiegel: hoek van inval is hoek van terugkaatsing en het beeld ligt even ver', () => {
  const p = [110, 90], oog = [90, 220], R = K.raakpunt(p, oog, 250); dicht((R[1] - p[1]) / (250 - p[0]), (oog[1] - R[1]) / (250 - oog[0])); dicht(K.spiegelbeeld(p, 250)[0] - 250, 250 - p[0]);
  const zicht = K.zietVia([180, 260], [310, 200], 60, 180, 300); assert.equal(zicht, true); assert.equal(K.zietVia([180, 260], [110, 160], 60, 180, 300), false); assert.equal(K.zietVia([180, 260], [420, 280], 60, 180, 300), true);
  assert.equal(K.zietVia([310, 200], [180, 260], 60, 180, 300), zicht, 'de lichtweg is omkeerbaar');
});
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, beeld is te tekenen`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(37); for (let i = 0; i < 200; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined/.test(t), t); if (!K.vanaf(n.id, 'kb')) assert.ok(!/ · | \/ /.test(t), t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed)); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), `${s.vraag} ${s.antwoord} ${f}`); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { const T = teken(b); assert.ok(!/NaN|undefined/.test(T.vast + (T.los ? T.los(1) : '')), L.id); b = {...b, ...s.toon}; } teken({...b, open: false});
    if (L.id === 'half') { const v = {x: Q.beeld.vx, boven: Q.beeld.vy - Q.beeld.h / 2, onder: Q.beeld.vy + Q.beeld.h / 2}; assert.ok(Q.samen.includes(K.zone(K.ziet([[44, Q.beeld.l1], [44, Q.beeld.l2]], v, 440, Q.beeld.P)))); } } }
});
