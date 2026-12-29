/* Mayonaise, room en schuim (Koken). Draai: node --test bronnen/tests/koken-emulsies.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/koken/emulsies/kern.js';
import {teken} from '../../site/koken/emulsies/beeld.js';
import {WALK} from '../../site/koken/emulsies/uitleg.js';
import {vragen, goed} from './koken-hulp.mjs';

test('mayonaise wordt dikker met meer olie en schift bij te veel of te snel', () => { assert.equal(K.mayo(20), 'dun'); assert.equal(K.mayo(60), 'als dikke saus'); assert.equal(K.mayo(150), 'stevig'); assert.equal(K.mayo(300), 'geschift'); assert.equal(K.mayo(120, 'ineens'), 'geschift'); assert.ok(Math.abs(K.oliedeel(90) - .75) < 1e-9); assert.equal(K.mayo(255), 'stevig'); });
test('slagroom verdubbelt koud, niet warm, en wordt boter', () => { assert.ok(K.room(4, 5).vol > 1.8 && K.room(4, 5).vol <= 2.05); assert.equal(K.room(4, 5).toestand, 'stijf geklopt'); assert.ok(K.room(4, 20).vol < 1.1); assert.equal(K.room(8, 5).toestand, 'boter en karnemelk'); assert.notEqual(K.room(8, 22).toestand, 'boter en karnemelk'); });
test('soorten emulsies', () => { const s = Object.fromEntries(K.SOORTEN.map(q => [q.n, q.s])); assert.equal(s.mayonaise, 'ow'); assert.equal(s.melk, 'ow'); assert.equal(s.boter, 'wo'); });
vragen(K, teken);
test('elke stap en elke stand is te tekenen', () => { for (const w of WALK) goed(teken, w.b); for (let olie = 0; olie <= 300; olie += 30) for (const giet of ['druppels', 'ineens']) goed(teken, {scene: 'mayo', olie, giet}); for (let m = 0; m <= 9; m++) for (const T of [2, 5, 10, 15, 22]) goed(teken, {scene: 'room', m, T}); });
