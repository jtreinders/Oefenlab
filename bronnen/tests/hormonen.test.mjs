/* Hormonen en regelkringen: modellen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/hormonen/model.js';
import { LEVELS } from '../../site/biologie/hormonen/vragen.js';
import '../../site/biologie/hormonen/stress.js';
import '../../site/biologie/hormonen/signalen.js';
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

test('cyclus: oestradiol, dan LH, dan progesteron; en de terugkoppeling slaat één keer om', () => {
  const top = (s, k) => M.cyclus(s).reduce((a, b) => b[k] > a[k] ? b : a), q = M.cyclus(); assert.equal(q.length, 281);
  assert.ok(top('gewoon', 'o').d < top('gewoon', 'lh').d && top('gewoon', 'lh').d < top('gewoon', 'p').d); assert.ok(Math.abs(top('gewoon', 'lh').d - 14) < .3);
  assert.ok(top('geenpiek', 'lh').lh < 1 && top('geenpiek', 'p').p < .2); assert.ok(top('pil', 'lh').lh < 1 && top('pil', 'o').o < 1); assert.ok(M.cyclus('zwanger').at(-1).p > 4 && q.at(-1).p < .8 && q.at(-1).fsh > q[220].fsh);
  assert.deepEqual([2, 10, 13, 21, 28].map(d => M.terug('gewoon', d)), ['zwak', 'min', 'plus', 'min', 'zwak']); assert.equal(M.terug('pil', 13), 'min'); assert.notEqual(M.terug('geenpiek', 13), 'plus');
  for (const s of Object.keys(M.CYCLUS)) M.cyclus(s).forEach((p, i, L) => { for (const k of ['fsh', 'lh', 'o', 'p']) { assert.ok(p[k] >= 0 && p[k] < 6, `${s} ${k}`); if (i) assert.ok(Math.abs(p[k] - L[i - 1][k]) < .8, `${s} ${k} sprong op dag ${p.d}`); } });
});
