/* Dissimilatie: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/dissimilatie/model.js';
import { volume } from '../../site/biologie/dissimilatie/proefstof.js';
import { LEVELS } from '../../site/biologie/dissimilatie/vragen.js';
import { DISSIM } from '../../site/biologie/dissimilatie/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('opbrengst per glucose volgt Binas 68A', () => { const q = M.telling(); assert.deepEqual([q.nadh, q.fadh, q.co2, q.direct, q.keten, q.totaal], [10, 2, 6, 4, 34, 38]); assert.equal(M.telling(3, 'binas', true).totaal, 36); assert.equal(M.telling(3, 'nieuw').totaal, 32); assert.equal(M.telling(3, 'nieuw', true).totaal, 30); });
test('koolstof: steeds zes atomen, en CO2 loopt op', () => { M.KOOL.forEach((k, i) => { assert.equal(k.delen.reduce((a, b) => a + b, 0) + k.co2, 6); assert.ok(!i || k.co2 >= M.KOOL[i - 1].co2); }); });
test('verbranding klopt per atoom en geeft het bekende RQ', () => { for (const s of Object.values(M.STOF)) { const q = M.verbrand(s); assert.equal(s.O + 2 * q.o2, 2 * q.co2 + q.h2o); } assert.equal(M.verbrand(M.STOF.glucose).rq, 1); assert.ok(Math.abs(M.verbrand(M.STOF.palmitine).rq - 16 / 23) < 1e-9); });
test('vetzuur: palmitinezuur geeft 129 ATP, en de elektronen kloppen met het O2-verbruik', () => { assert.equal(M.vetzuur(16).atp, 129); for (const n of [12, 14, 16]) { const q = M.vetzuur(n), dragers = q.nadh + q.fadh + q.ac * 4; assert.equal(dragers / 2, M.verbrand({ C: n, H: 2 * n, O: 2 }).o2); } });
test('spier: vraag wordt altijd gehaald, minder zuurstof geeft meer melkzuur', () => { for (const v of [60, 200, 600]) { let oud = Infinity; for (let o = 0; o <= 100; o += 10) { const q = M.spier(o, v); assert.ok(Math.abs(q.aer + q.an - v) < 1e-9 && q.melkzuur <= oud); oud = q.melkzuur; } } assert.equal(M.spier(100, 200).an, 0); });
test('energiebronnen: samen 100%, met de bekende volgorde', () => { for (let t = 0; t <= 120; t += 5) { const q = M.bronnen(t); assert.ok(Math.abs(q.fosfaat + q.anaeroob + q.aeroob - 1) < 1e-9); } const top = t => Object.entries(M.bronnen(t)).sort((a, b) => b[1] - a[1])[0][0]; assert.deepEqual([5, 40, 110].map(top), ['fosfaat', 'anaeroob', 'aeroob']); });
test('respirometer', () => { assert.equal(volume('graan', false), 0); assert.equal(volume('graan', true), -20); assert.ok(volume('zonnebloem', false) < 0 && volume('zonnebloem', false) > -20); assert.ok(volume('gist', false) > 0); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(DISSIM)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(DISSIM), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/dissimilatie/beeld.js'), I = await import('../../site/biologie/dissimilatie/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: DISSIM }) > 60);
});
