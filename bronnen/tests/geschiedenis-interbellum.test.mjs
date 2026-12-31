/* Interbellum en nazi-Duitsland. Draai: node --test bronnen/tests/geschiedenis-interbellum.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/geschiedenis/interbellum/kern.js';
import {teken} from '../../site/geschiedenis/interbellum/beeld.js';
import {WALK, DEEL} from '../../site/geschiedenis/interbellum/uitleg.js';
import {FOTO} from '../../site/geschiedenis/interbellum/fotos.js';
import {controleer, goed} from './geschiedenis-hulp.mjs';
test('de Sovjet-Unie staat alleen bij gl/tl', () => { for (const n of ['basis', 'kader']) { assert.ok(!K.levelsVoor(n).some(l => l.id === 'su')); } assert.ok(K.levelsVoor('gt').some(l => l.id === 'su')); });
test('cijfers: nooit een meerderheid voor de NSDAP, werkloosheid bijna drie keer zo groot, brood steeds duurder', () => {
  assert.ok(K.STEMMEN.every(x => x[2] < 50)); assert.ok(K.STEMMEN[3][2] < K.STEMMEN[2][2]); const f = K.WERKLOOS[1932] / K.WERKLOOS[1929]; assert.ok(f > 2.8 && f < 3.1);
  for (let i = 1; i < K.BROOD.length; i++) assert.ok(K.BROOD[i][1] > K.BROOD[i - 1][1]); assert.equal(K.pondPrijs(1930), 1); assert.equal(K.pondPrijs(1933), 1.5);
});
test('aan het eind staat er geen pijler meer', () => { assert.equal(K.PIJLERS.filter(x => x[1] > 0).length, 5); assert.equal(K.PIJLERS.filter(x => x[1] > K.STAP33.length - 1).length, 0); });
test('elke stand in Vrij proberen is te tekenen', () => {
  for (const jaar of [1914, 1923]) for (const kies of Object.keys(K.STATEN)) goed(teken, {scene: 'kaart', jaar, kies, klik: true}, 'gt');
  for (const [scene, k, L] of [['pijlers', 'n', K.STAP33], ['stemmen', 'n', K.STEMMEN], ['brood', 'n', K.BROOD], ['expansie', 'n', K.UITBREIDING], ['vergelijk', 'k', K.VERGELIJK]]) for (let i = 0; i < L.length; i++) goed(teken, {scene, [k]: i}, 'gt');
  for (const jaar of [1930, 1933, 1937]) goed(teken, {scene: 'gulden', jaar}, 'gt');
});
controleer({K, teken, WALK, DEEL, FOTO, map: 'interbellum'});
