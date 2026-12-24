/* Hormonen en regelkringen: modellen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/hormonen/model.js';
import { LEVELS } from '../../site/biologie/hormonen/vragen.js';
import '../../site/biologie/hormonen/stress.js';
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

/* ---------- processen in de blokken ---------- */
test('elk proces heeft stappen die in de tijd passen en een bestaande orgaantekening', async () => {
  const { PROCES, ORGANEN, stappen } = await import('../../site/biologie/processen.js');
  for (const [id, p] of Object.entries(PROCES)) for (const r of [1, -1]) {
    const s = stappen(id, { r }); assert.equal(s[0][0], 0, id); assert.ok(!p.org || ORGANEN[p.org], `${id}: orgaan`);
    s.forEach(([t, zin], i) => { assert.ok(t < p.l - 1 && (!i || t > s[i - 1][0]), `${id}: tijd`); assert.ok(zin.length <= 110 && zin.endsWith('.'), `${id}: ${zin}`); });
  }
});

test('stress: adrenaline eerst, cortisol later en geremd', () => {
  const top = (o, k) => M.stress(o).reduce((a, b) => b[k] > a[k] ? b : a);
  for (const duur of ['kort', 'lang']) { const o = { duur }; assert.ok(top(o, 'a').t < top(o, 'acth').t && top(o, 'acth').t < top(o, 'cort').t, duur); assert.ok(top({ duur, rem: false }, 'cort').cort > top(o, 'cort').cort); }
  assert.ok(top({ duur: 'lang', rem: false }, 'cort').cort > 2 * top({ duur: 'lang' }, 'cort').cort); const p = M.stress(); assert.deepEqual([p[0].a, p[0].cort, p.length], [1, 1, 241]); assert.ok(Math.abs(p.at(-1).a - 1) < .01 && Math.abs(p.at(-1).cort - 1) < .05);
});
