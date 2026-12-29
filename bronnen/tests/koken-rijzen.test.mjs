/* Rijzen (Koken). Draai: node --test bronnen/tests/koken-rijzen.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/koken/rijzen/kern.js';
import {teken} from '../../site/koken/rijzen/beeld.js';
import {WALK} from '../../site/koken/rijzen/uitleg.js';
import {vragen, goed} from './koken-hulp.mjs';

test('gist werkt het snelst rond 35 °C en is dood vanaf 55 °C', () => { let best = 0; for (let T = 0; T <= 80; T++) if (K.gist(T) > K.gist(best)) best = T; assert.equal(best, 35); assert.equal(K.gist(55), 0); assert.equal(K.gist(80), 0); assert.ok(K.gist(4) > 0 && K.gist(4) < .05); });
test('rijstijden kloppen met de uitleg', () => { assert.ok(Math.abs(K.dubbel(30) - 1) < .1); assert.ok(K.dubbel(4) > 24); assert.ok(K.ingezakt(4, 30) && !K.ingezakt(1.5, 30) && K.ingezakt(5, 30)); assert.equal(K.deeg(3, 70), 1); assert.ok(K.deeg(3, 16) > 1.9); });
test('bakpoeder: zuur geeft meteen gas, warmte geeft meer gas', () => { const [s, a, b] = K.POEDER; assert.ok(s.gas(20) < .1 && a.gas(20) === 1 && b.gas(20) < b.gas(70)); assert.ok(Math.abs(24 / 84 - K.PER_GRAM) < .01); });
test('in de oven: gist dood vóór het kruim vast is, midden onder 100 °C', () => { assert.ok(K.kern(8) < 55 && K.kern(14) > 55 && K.kern(14) < 75); assert.ok(K.kern(40) < 100); assert.ok(K.hoogte(8) < K.hoogte(16)); assert.equal(K.hoogte(20), K.hoogte(40)); });
vragen(K, teken);
test('elke stap en elke stand is te tekenen', () => { for (const w of WALK) goed(teken, w.b); for (let T = 0; T <= 70; T += 5) { for (const u of [0, 1, 3, 6]) goed(teken, {scene: 'rijs', T, u}); goed(teken, {scene: 'poeder', T}); } for (let k = 0; k <= 12; k++) goed(teken, {scene: 'kneden', k}); for (let t = 0; t <= 40; t += 4) goed(teken, {scene: 'oven', t}); });
