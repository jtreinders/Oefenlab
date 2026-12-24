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
test('bindweefsel: vet geeft het meest mee bij druk, huid bij trek, bot bijna niets', () => { const B = M.BIND, r = (k, i) => Math.abs(B[k].rek[i]), K = Object.keys(B); assert.equal(K.length, 5); assert.ok(K.every(k => k === 'huid' || r('huid', 0) > r(k, 0)) && K.every(k => k === 'vet' || r('vet', 1) > r(k, 1)) && r('bot', 0) < .01 && r('bot', 1) < .01); K.forEach(k => { assert.ok(B[k].stof.length === 3 && B[k].cel.length === 3); assert.ok([...B[k].stof, ...B[k].cel].every(z => z.length < 80), k); }); });
test('bindweefsel: cellen in het beeld zijn aan te tikken', async () => { nepBrowser(); const { raakBind } = await import('../../site/biologie/spieren/beeld.js'); assert.deepEqual(raakBind('pees', 60, 60), { ac: 'trek' }); assert.deepEqual(raakBind('pees', 60, 200), { ac: 'druk' }); for (const k of Object.keys(M.BIND)) { let c = 0, s = 0; for (let x = 180; x < 390; x += 4) for (let y = 56; y < 218; y += 4) { const w = raakBind(k, x, y)?.kijk; w === 'cel' ? c++ : s++; } assert.ok(c > 20 && s > 20, `${k} ${c} ${s}`); } });
test('spiertonus: eenheden wisselen af, de som blijft twee', () => { const actief = new Set(); for (let t = 0; t < 12; t += .05) { const a = M.tonus(t); assert.ok(Math.abs(a.reduce((x, y) => x + y, 0) - 2) < 1e-9, `${t}`); a.forEach((v, i) => { assert.ok(v >= 0 && v <= 1); if (v > .9) actief.add(i); }); } assert.equal(actief.size, 4); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(SPIEREN)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(SPIEREN), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/spieren/beeld.js'), I = await import('../../site/biologie/spieren/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: SPIEREN }) > 60);
});
