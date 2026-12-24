/* Spieren: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/spieren/model.js';
import { LEVELS } from '../../site/biologie/spieren/vragen.js';
import { SPIEREN, cyclus } from '../../site/biologie/spieren/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('sarcomeer: A-band blijft gelijk, I en H worden evenveel korter', () => { const a = M.banden(2.6), b = M.banden(2.2); assert.equal(a.A, b.A); assert.ok(Math.abs((a.I - b.I) - .4) < 1e-9 && Math.abs((a.H - b.H) - .4) < 1e-9); assert.equal(M.banden(2).H, 0); });
test('Ca²⁺ en ATP: vier toestanden', () => { assert.deepEqual([[1, 1], [1, 0], [0, 1], [0, 0]].map(([c, a]) => M.toestand(c, a)), ['trekt', 'vast', 'rust', 'stijf']); });
test('impulsen: los, getand en glad in deze volgorde', () => { const V = Array.from({ length: 59 }, (_, i) => M.soort(i + 2)), n = { los: 0, getand: 1, glad: 2 }; V.forEach((v, i) => assert.ok(!i || n[v] >= n[V[i - 1]], `${i + 2}`)); assert.equal(new Set(V).size, 3); assert.ok(M.spanning(500, M.reeks(50, 0, 500)) > 2 && M.spanning(40, [0]) === 1); });
test('eenheden en arm', () => { assert.equal(M.vezels(4), 60); const a = M.arm(20), b = M.arm(110); assert.ok(b.bi < a.bi && b.tri > a.tri); let o = M.arm(5); for (let h = 10; h <= 130; h += 5) { const n = M.arm(h); assert.ok(n.bi < o.bi && n.tri > o.tri, `hoek ${h}`); o = n; } });
test('myosinekop: begin en eind van de cyclus sluiten aan', () => { const a = cyclus(0), b = cyclus(1); assert.equal(a.d, 24); assert.equal(b.d, 24); assert.equal(b.sch, -44); assert.equal(b.vast, 0); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(SPIEREN)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(SPIEREN), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/spieren/beeld.js'), I = await import('../../site/biologie/spieren/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: SPIEREN }) > 60);
});
