import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../../site/techniek/materialen-verbinden/kern.js';
import {teken} from '../../../site/techniek/materialen-verbinden/beeld.js';
import {WALK} from '../../../site/techniek/materialen-verbinden/uitleg.js';
import {HULP, ANIMATIES} from '../../../site/techniek/materialen-verbinden/uitleghulp.js';
import {dobbel, controleerVragen, controleerUitleg, controleerBeeld} from './vragen.mjs';
const dicht = (a, b, p = .02) => assert.ok(Math.abs(a / b - 1) < p, `${a} is niet ongeveer ${b}`);

test('waarden vallen binnen de gebieden uit de bron (dichtheid, stijfheid, warmtegeleiding)', () => {
  const G = {staal: [7800, 7900, 200, 220, 49, 54], rvs: [7600, 8100, 190, 210, 12, 24], alu: [2500, 2900, 68, 82, 76, 240], koper: [8900, 8950, 110, 150, 160, 390], pp: [890, 910, .9, 1.6, .11, .17], pmma: [1160, 1220, 2.2, 3.8, .08, .25], glas: [2400, 2500, 68, 72, .7, 1.3], gvk: [1750, 2000, 15, 28, .4, .55], cfk: [1500, 1600, 69, 150, 1.3, 2.6]};
  for (const [id, [a, b, c, d, e, g]] of Object.entries(G)) { const M = K.MAT[id]; assert.ok(M.rho >= a && M.rho <= b && M.E >= c && M.E <= d && M.lab >= e && M.lab <= g, id); }
});
test('proeven: handberekening', () => {
  dicht(K.buiging('alu'), 4.905 * 2.7e7 / (48 * 70000 * 67.5)); dicht(K.massa('staal'), 7.85);
  assert.ok(K.lepel('koper') > K.lepel('alu') && K.lepel('alu') > K.lepel('staal') && K.lepel('staal') > K.lepel('rvs')); dicht(K.lepel('vuren'), 20, .01); assert.ok(K.lepel('koper') < 80);
});
test('elk product heeft een goed materiaal en genoeg foute', () => {
  for (const p of Object.keys(K.PRODUCT)) { const g = K.goede(p); assert.ok(g.length >= 1 && g.length <= 5, `${p}: ${g}`); }
  assert.deepEqual(K.goede('ruit'), ['glas']); assert.deepEqual(K.goede('mes'), ['rvs']); assert.ok(K.goede('steel').includes('vuren') && !K.goede('steel').includes('pp')); assert.deepEqual(K.goede('trommel'), ['alu', 'pp']);
});
test('vragen', () => controleerVragen(K.ONDERDELEN, K.maakVraag));
test('uitleg en hulp', () => controleerUitleg(WALK, HULP, ANIMATIES));
test('beeld', () => controleerBeeld(teken, [...WALK.map(w => w.b), ...K.IDS.flatMap(a => Object.keys(K.PROEF).map(proef => ({scene: 'proef', proef, ids: [a, 'glas']}))), ...Object.keys(K.PRODUCT).map(prod => ({scene: 'product', prod, mat: 'staal'})), ...K.VIDS.flatMap(id => [{}, {stil: 1}, {kracht: 'trek'}, {kracht: 'schuif'}].map(x => ({scene: 'verbinding', id, ...x}))), ...K.ONDERDELEN.flatMap(o => Array.from({length: 20}, (_, i) => { const q = K.maakVraag(o.id, dobbel(i), 'geen'); return Object.assign({...q.beeld}, ...q.stappen.map(s => s.toon || {})); }))]));
