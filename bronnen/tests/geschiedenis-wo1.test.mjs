/* Eerste Wereldoorlog. Draai: node --test bronnen/tests/geschiedenis-wo1.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/geschiedenis/eerste-wereldoorlog/kern.js';
import {teken} from '../../site/geschiedenis/eerste-wereldoorlog/beeld.js';
import {WALK, DEEL} from '../../site/geschiedenis/eerste-wereldoorlog/uitleg.js';
import {FOTO} from '../../site/geschiedenis/eerste-wereldoorlog/fotos.js';
import {controleer, goed} from './geschiedenis-hulp.mjs';
const na = id => K.standVan(K.TIJD.findIndex(x => x.id === id));
test('de kanten kloppen per datum', () => {
  assert.deepEqual(na('moord'), {}); assert.equal(na('servie').oh, 'c'); assert.equal(na('servie').dr, undefined); assert.equal(na('belgie').gb, 'g'); assert.equal(na('belgie').it, undefined);
  assert.equal(na('italie').it, 'g'); assert.equal(na('bulgarije').vs, undefined); assert.equal(na('vs').vs, 'g'); assert.equal(na('vs').ru, 'g'); assert.equal(na('einde').ru, 'n');
  for (let n = 0; n < K.TIJD.length; n++) assert.equal(K.standVan(n).nl, undefined, 'Nederland blijft neutraal');
});
test('ongeveer 9 miljoen gesneuvelde soldaten', () => { const t = K.DODEN.reduce((a, x) => a + x[2], 0); assert.ok(t > 8 && t < 9.5, String(t)); });
test('elke stand in Vrij proberen is te tekenen', () => { for (let n = 0; n < K.TIJD.length; n++) goed(teken, {scene: 'kaart', n, klik: true}, 'kgt'); for (const kies of Object.keys(K.DELEN)) goed(teken, {scene: 'loopgraaf', kies, klik: true}, 'kgt'); for (const kant of [-1, 0, 1]) goed(teken, {scene: 'schaal', kant, gevolg: 'x'}, 'kgt'); });
controleer({K, teken, WALK, DEEL, FOTO, map: 'eerste-wereldoorlog'});
