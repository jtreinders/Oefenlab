/* Bruin bakken (Koken). Draai: node --test bronnen/tests/koken-bruin-bakken.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/koken/bruin-bakken/kern.js';
import {teken} from '../../site/koken/bruin-bakken/beeld.js';
import {WALK} from '../../site/koken/bruin-bakken/uitleg.js';
import {vragen, goed} from './koken-hulp.mjs';

test('zolang er water is, blijft het oppervlak rond 100 °C', () => { for (const T of [140, 180, 220]) { const d = K.droogtijd(T); assert.ok(K.oppervlak(d * .95, T) <= 100); assert.ok(K.oppervlak(d + 2, T) > 115, `${T}`); } assert.ok(K.oppervlak(60, 100) <= 100); assert.equal(K.kleurnaam(K.bruining(20, 100)), 'bleek'); });
test('droogdeppen en een hetere pan geven sneller kleur, zuur remt en base versnelt', () => { assert.ok(K.bruining(3, 180, 'droog') > 2 * K.bruining(3, 180, 'nat')); assert.ok(K.bruining(6, 200) > K.bruining(6, 170)); const z = ['zuur', 'gewoon', 'basisch'].map(q => K.broodje(17, q)); assert.ok(z[0] < z[1] && z[1] < z[2]); });
test('kleuren in uitleg en opgaven kloppen met de tekst', () => { const n = (t, T, w) => K.kleurnaam(K.bruining(t, T, w)); assert.equal(K.kleurnaam(K.friet(5, 190)), 'donkerbruin'); for (const [t, T] of [[4, 175], [5, 170]]) assert.equal(K.kleurnaam(K.friet(t, T)), 'goudgeel'); assert.deepEqual(['zuur', 'gewoon', 'basisch'].map(z => K.kleurnaam(K.broodje(17, z))), ['goudgeel', 'bruin', 'donkerbruin']); assert.equal(n(4, 180, 'droog'), 'bruin'); assert.equal(n(6, 180), 'bruin'); assert.ok(['bleek', 'goudgeel'].includes(n(3, 140))); assert.equal(n(8, 100), 'bleek'); });
test('suikers karamelliseren in de goede volgorde', () => { assert.deepEqual(K.karamel(175), ['fructose', 'glucose', 'sacharose']); assert.equal(K.karamel(100).length, 0); });
vragen(K, teken);
test('elke stap en elke stand is te tekenen', () => { for (const w of WALK) goed(teken, w.b); for (let T = 100; T <= 220; T += 20) { goed(teken, {scene: 'suiker', T}); for (let t = 0; t <= 20; t += 2) { for (const water of ['nat', 'droog']) goed(teken, {scene: 'pan', T, t, water}); goed(teken, {scene: 'friet', T, t}); goed(teken, {scene: 'zuurgraad', t}); } } });
