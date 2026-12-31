/* Eerste Wereldoorlog. Draai: node --test bronnen/tests/geschiedenis-wo1.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/geschiedenis/eerste-wereldoorlog/kern.js';
import {teken} from '../../site/geschiedenis/eerste-wereldoorlog/beeld.js';
import {WALK, DEEL} from '../../site/geschiedenis/eerste-wereldoorlog/uitleg.js';
import {FOTO, PUNT} from '../../site/geschiedenis/eerste-wereldoorlog/fotos.js';
import {controleer, goed, puntenKloppen, besluitenKloppen, klikNamen} from './geschiedenis-hulp.mjs';
const na = id => K.standVan(K.TIJD.findIndex(x => x.id === id));
test('de kanten kloppen per datum', () => {
  assert.deepEqual(na('moord'), {}); assert.equal(na('servie').oh, 'c'); assert.equal(na('servie').dr, undefined); assert.equal(na('belgie').gb, 'g'); assert.equal(na('belgie').it, undefined);
  assert.equal(na('italie').it, 'g'); assert.equal(na('bulgarije').vs, undefined); assert.equal(na('vs').vs, 'g'); assert.equal(na('vs').ru, 'g'); assert.equal(na('einde').ru, 'n');
  for (let n = 0; n < K.TIJD.length; n++) assert.equal(K.standVan(n).nl, undefined, 'Nederland blijft neutraal');
});
test('ongeveer 9 miljoen gesneuvelde soldaten', () => { const t = K.DODEN.reduce((a, x) => a + x[2], 0); assert.ok(t > 8 && t < 9.5, String(t)); });
test('elke stand in Vrij proberen is te tekenen', () => { for (let n = 0; n < K.TIJD.length; n++) goed(teken, {scene: 'kaart', n, klik: true}, 'kgt'); for (const kies of Object.keys(K.DELEN)) goed(teken, {scene: 'loopgraaf', kies, klik: true}, 'kgt'); for (const kant of [-1, 0, 1]) goed(teken, {scene: 'schaal', kant, gevolg: 'x'}, 'kgt'); });
test('Wie doet er nu mee? eindigt in de stand van 4 augustus 1914', () => { const {me, ...echt} = na('belgie'); assert.deepEqual(K.meedoenStand(6), echt); for (let n = 0; n <= 6; n++) { const B = {scene: 'kaart', stand: K.meedoenStand(n), kop: 'x', pijl: K.MEEDOEN[n - 1]?.pijl || [], zoom: [215, 170, 1.45], sarajevo: true, klik: true}; goed(teken, B, 'kgt'); if (n < 6) assert.ok(klikNamen(teken(B, 'kgt')).includes(K.MEEDOEN[n].land)); } });
test('minister: wie de echte besluiten neemt, blijft neutraal en houdt eten over', () => { const L = K.MINISTER.map(b => b.opties.find(o => o.echt)), S = K.ministerStand(L); assert.equal(S.kant, 0); assert.ok(S.eten >= 2 && S.eten <= 4); goed(teken, {scene: 'schaal', ...S}, 'basis'); assert.equal(K.ministerStand(K.MINISTER.map(b => b.opties.reduce((a, o) => o.kant < a.kant ? o : a))).kant, -1); });
besluitenKloppen('minister: elk besluit heeft één echte keuze en overal een gevolg', K.MINISTER);
puntenKloppen(teken, PUNT, 'basis');
controleer({K, teken, WALK, DEEL, FOTO, map: 'eerste-wereldoorlog'});
