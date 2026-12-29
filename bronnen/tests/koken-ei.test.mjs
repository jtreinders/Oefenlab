/* Het ei (Koken). Draai: node --test bronnen/tests/koken-ei.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/koken/ei/kern.js';
import {teken} from '../../site/koken/ei/beeld.js';
import {WALK} from '../../site/koken/ei/uitleg.js';
import {vragen, goed} from './koken-hulp.mjs';

test('wit stolt eerder dan de dooier', () => { assert.equal(K.toestandWit(59), 'vloeibaar'); assert.equal(K.toestandWit(66), 'gestold'); assert.equal(K.toestandGeel(66), 'dik en smeuïg'); assert.equal(K.toestandGeel(70), 'stevig'); assert.ok(K.ontvouwen(66, 61) > .95 && K.ontvouwen(66, 84) < .01); });
test('kooktijden kloppen met de keuken en met de uitleg', () => { assert.ok(K.midden(6, 4) < 50, 'na 6 minuten vloeibaar'); assert.ok(K.midden(8, 4) < 62); assert.ok(K.midden(11, 4) >= 70 && K.midden(10, 4) < 70, 'na 11 minuten 70 °C'); for (const t of [4, 6, 9]) { assert.ok(K.midden(t, 20) > K.midden(t, 4)); assert.ok(K.grens(t, 4) > K.midden(t, 4)); } });
test('warmte trekt nog door na het koken, en de rand komt alleen bij lang en heet', () => { assert.ok(K.schillen(8, 4, 'koud', 6).max[0] > K.midden(8, 4)); assert.equal(K.rand(K.schillen(9, 4, 'koud', 6).heet), 0); assert.ok(K.rand(K.schillen(15, 4, 'pan', 6).heet) > .9); });
test('schuim: dooier houdt het klein, te lang kloppen geeft vocht, zuur stelt dat uit', () => { assert.ok(K.schuim(5).volume > 5); assert.ok(K.schuim(5, 'dooier').volume < 2); assert.ok(K.schuim(9).lek > .9 && K.schuim(9, 'zuur').lek === 0); });
vragen(K, teken);
test('elke stap en elke stand is te tekenen', () => { for (const w of WALK) goed(teken, w.b); for (let T = 20; T <= 100; T += 5) goed(teken, {scene: 'temp', T}); for (let t = 1; t <= 15; t++) for (const koel of ['koud', 'pan']) goed(teken, {scene: 'koken', t, T0: 4, na: 6, koel}); for (let m = 0; m <= 12; m++) for (const bij of ['niets', 'dooier', 'zuur']) goed(teken, {scene: 'schuim', m, bij}); });
