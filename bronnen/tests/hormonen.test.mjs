/* Hormonen en regelkringen: modellen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/hormonen/model.js';
import { LEVELS } from '../../site/biologie/hormonen/vragen.js';
import { controleerLab } from './biologie-lab.mjs';

const top = o => Math.max(...M.glucose(o).map(p => p.G)), laag = o => Math.min(...M.glucose(o).map(p => p.G));
test('glucose: gezond blijft binnen de band, diabetes niet', () => {
  assert.ok(top({}) < 8 && laag({ sport: true }) > 4); assert.ok(Math.abs(M.glucose({}).at(-1).G - 5) < .3);
  assert.ok(top({ wie: 'type1' }) > 12 && top({ wie: 'type2' }) > 8 && top({ wie: 'type2' }) < top({ wie: 'type1' }));
  assert.ok(top({ wie: 'type1', spuit: 1 }) < 10 && laag({ wie: 'type1', spuit: 1 }) > 4); assert.ok(laag({ wie: 'type1', spuit: 3, maaltijd: .5 }) < 3.9);
});
test('hormoonketen reageert zoals de uitleg zegt', () => {
  const e = M.eind; assert.ok(Math.abs(e('geen').e - 1) < .01);
  assert.ok(e('klier').st > 1.3 && e('klier').e < .8); assert.ok(e('hypofyse').st < .8 && e('hypofyse').e < .8); assert.ok(e('tablet').st < .5 && e('tablet').e > 1.3); assert.ok(e('kou').e > 1.15);
});
test('oxytocine en bot', () => { const o = M.oxytocine(); assert.ok(o.at(-1).x < 2 && Math.max(...o.map(p => p.x)) > 8); assert.equal(Math.round(M.bot({}).at(-1).m), 100); assert.ok(M.bot({ oestrogeen: false }).at(-1).m < 80); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
