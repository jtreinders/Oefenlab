import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../../site/techniek/technisch-tekenen/kern.js';
import {teken, optie} from '../../../site/techniek/technisch-tekenen/beeld.js';
import {WALK, VB} from '../../../site/techniek/technisch-tekenen/uitleg.js';
import {HULP, ANIMATIES} from '../../../site/techniek/technisch-tekenen/uitleghulp.js';
import {dobbel, controleerVragen, controleerUitleg, controleerBeeld} from './vragen.mjs';
const G = m => K.gevuld(m).map(r => r.map(v => v ? 1 : 0).join('')).join('/');

test('aanzichten van een bekend bouwsel: links heeft de voorkant rechts, boven heeft de voorkant onder', () => {
  const m = K.stapel([[2, 1, 1], [3, 1, 0]]);
  assert.equal(G(K.aanzicht(m, 'voor')), '100/100/111');
  assert.equal(G(K.aanzicht(m, 'links')), '10/11/11');
  assert.equal(G(K.aanzicht(m, 'boven')), '110/111');
});
test('isometrische tekening van één blokje heeft negen lijnen, een muurtje van twee geen naad', () => {
  assert.equal(K.isolijnen(K.stapel([[1]])).size, 9);
  // twee blokjes naast elkaar: lengte 2 op vier plekken (twee onder-/bovenranden voor, één achter) en geen tussenlijn
  assert.equal(K.isolijnen(K.stapel([[1, 1]])).size, 12);
});
test('de tekening mag overal op het papier staan, maar niet gespiegeld of met een lijn te weinig', () => {
  const doel = K.isolijnen(K.stapel([[1, 2]]));
  const schuif = new Set([...doel].map(e => e.split('|').map(p => { const [i, j] = p.split(',').map(Number); return [i + 3, j + 1]; })).map(([a, b]) => K.lijnsleutel(a, b)));
  assert.ok(K.kijkNa(schuif, doel).goed);
  const min = new Set([...schuif].slice(1)); assert.ok(!K.kijkNa(min, doel).goed);
  assert.ok(!K.kijkNa(K.isolijnen(K.stapel([[2, 1]])), doel).goed);
  assert.equal(K.stukjes([0, 0], [2, 1]), null); assert.equal(K.stukjes([0, 0], [3, 3]).length, 3);
});
test('doorsnede: het blinde gat stopt halverwege, het doorlopende gat niet', () => {
  const d = id => K.doorsnede(K.HOL.find(x => x.id === id).m, K.MIDDEN).map(r => r.map(v => v ? 1 : 0).join('')).join('/');
  assert.equal(d('blind'), '11011/11011/11111/11111'); assert.equal(d('gat'), '11011/11011/11011');
});
test('willekeurige bouwsels hangen aan elkaar en hebben geen lege rand', () => { const r = dobbel(5); for (let i = 0; i < 200; i++) { const h = K.bouwsel(r); assert.ok(h[0].some(Boolean) && h.at(-1).some(Boolean)); } });
test('vragen', () => controleerVragen(K.ONDERDELEN, (o, r, s) => K.maakVraag(o, r, s, optie), {soorten: ['raster', 'bouw', 'stippen', 'afwijkend'], minstens: 5}));
test('uitleg en hulp', () => controleerUitleg(WALK, HULP, ANIMATIES));
test('beeld', () => controleerBeeld(teken, [...WALK.map(w => w.b), {scene: 'blad', h: VB}, ...K.ONDERDELEN.flatMap(o => [1, 2, 3, 4, 5, 6].map(i => ({...K.maakVraag(o.id, dobbel(i), 'geen', optie).beeld, open: true})))]));
