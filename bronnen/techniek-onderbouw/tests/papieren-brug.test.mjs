import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../../site/techniek/papieren-brug/kern.js';
import {teken, optie} from '../../../site/techniek/papieren-brug/beeld.js';
import {WALK} from '../../../site/techniek/papieren-brug/uitleg.js';
import {HULP, ANIMATIES} from '../../../site/techniek/papieren-brug/uitleghulp.js';
import {dobbel, controleerVragen, controleerUitleg, controleerBeeld} from './vragen.mjs';
const F = (id, o) => K.draagkracht(id, o).gram, dicht = (a, b, p = .01) => assert.ok(Math.abs(a / b - 1) < p, `${a} is niet ongeveer ${b}`);

test('doorsnede klopt met de formules uit het boek', () => {
  const v = K.doorsnede('vierkant'), z = 48, t = .1; dicht(v.y0, z / 2); dicht(v.I, 2 * t * z ** 3 / 12 + 2 * z * t * (z / 2) ** 2);
  dicht(K.doorsnede('buis').I, Math.PI * 31 ** 3 * t); dicht(K.doorsnede('plat').I, 210 * t ** 3 / 12);
  for (const id of K.VOLGORDE) assert.ok(K.doorsnede(id).A <= 210 * t * 1.001, id + ' gebruikt meer dan één vel');
});
test('de last volgt uit M = F · L / 4: handberekening voor de vierkante koker', () => {
  const D = K.doorsnede('vierkant'), knik = 4 * .9 * 3000 * (.1 / 48) ** 2, M = Math.sqrt(knik * 10) * D.I / (24 + .05); dicht(F('vierkant'), 4 * M / 200 / 9.81 * 1000, .02);
});
test('volgorde van de vormen, invloed van overspanning en dikte', () => {
  assert.equal(F('plat'), 0); assert.ok(F('goot') < F('driehoek') && F('driehoek') < F('vierkant') && F('vierkant') < F('buis'));
  for (const id of K.VOLGORDE.slice(1)) { assert.ok(F(id, {L: 150}) > F(id, {L: 250}), id); assert.ok(F(id, {vellen: 2}) > 2 * F(id), id); assert.ok(F(id, {vellen: 2, L: 150}) < K.LASTEN.at(-1), id + ' is in de testbank niet kapot te krijgen'); }
});
test('meetreeks', () => { assert.deepEqual(K.meetreeks([10, 20, 30]), {n: 3, gem: 20, min: 10, max: 30}); assert.equal(K.meetreeks([NaN, NaN]), null); assert.equal(K.ruw(1068), 1100); assert.equal(K.ruw(.4), 0); });
test('vragen', () => controleerVragen(K.ONDERDELEN, (o, r, s) => K.maakVraag(o, r, s, optie), {minstens: 6}));
test('uitleg en hulp', () => controleerUitleg(WALK, HULP, ANIMATIES));
test('beeld', () => controleerBeeld(teken, [...WALK.map(w => w.b), ...K.VOLGORDE.flatMap(id => [{scene: 'doos', id, vellen: 1, L: 200, gram: 0}, ...[0, 100, 5000].map(gram => ({scene: 'bank', id, vellen: 2, L: 250, gram}))]), {scene: 'twee', reeks: [[NaN, 20, 30], [NaN, NaN, NaN]], ids: ['plat', 'buis'], eis: 200}, ...K.ONDERDELEN.flatMap(o => Array.from({length: 25}, (_, i) => { const q = K.maakVraag(o.id, dobbel(i), 'geen', optie); return Object.assign({...q.beeld}, ...q.stappen.map(s => s.toon || {})); }))]));
