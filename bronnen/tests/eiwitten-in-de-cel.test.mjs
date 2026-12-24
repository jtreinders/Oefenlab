/* Eiwitten in de cel: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/eiwitten-in-de-cel/model.js';
import { LEVELS } from '../../site/biologie/eiwitten-in-de-cel/vragen.js';
import { EIC } from '../../site/biologie/eiwitten-in-de-cel/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('roostervouwing: alle wandelingen geldig, beste vouwing heeft de meeste contacten', () => { const W = M.wandelingen(); assert.equal(W.length, (120292 / 4 - 1) / 2 + 1); for (const w of W.slice(0, 400)) { assert.equal(new Set(w.map(String)).size, 12); w.slice(1).forEach((p, i) => assert.equal(Math.abs(p[0] - w[i][0]) + Math.abs(p[1] - w[i][1]), 1)); } assert.equal(M.besteVouw('P'.repeat(12)).vorm, false); const v = M.besteVouw(M.VOORBEELD); assert.equal(v.n, Math.max(...W.map(w => M.contacten(w, M.VOORBEELD).length))); assert.equal(M.besteVouw('H'.repeat(12)).n, 6); });
test('denatureren: warmer en verder van pH 7 is minder gevouwen, een brug helpt', () => { for (let T = 20; T < 100; T += 5) assert.ok(M.gevouwen(T) > M.gevouwen(T + 5)); assert.ok(M.gevouwen(37) > .99 && M.gevouwen(80) < .01); assert.ok(M.gevouwen(50, 3) < M.gevouwen(50, 7)); assert.ok(M.gevouwen(66, 7, true) > .9 && M.gevouwen(66) < .1); });
test('volgen: samen altijd 100%, blokkade hoopt op', () => { for (const m of Object.keys(M.MISTV)) for (const t of [0, 10, 60, 120]) assert.ok(Math.abs(M.volg(t, m).reduce((a, b) => a + b) - 100) < 1e-6); assert.ok(M.volg(120)[3] > 90 && M.volg(120, 'er')[0] === 100 && M.volg(120, 'golgi')[1] > 95 && M.volg(120, 'fusie')[2] > 90); });
test('aanmaak en afbraak: evenwicht en halvering', () => { assert.ok(Math.abs(M.aantal(200, 100, 4) - M.evenwicht(100, 4)) < 1e-6); assert.equal(M.rest(800, 6, 3), 200); });
test('lading: daalt met pH en is nul bij het iso-elektrisch punt', () => { for (const e of Object.values(M.EIW)) { for (let p = 1; p < 13; p++) assert.ok(M.lading(e.a, p) > M.lading(e.a, p + 1)); assert.ok(Math.abs(M.lading(e.a, M.pI(e.a))) < 1e-6); } assert.ok(M.pI(M.EIW.zuur.a) < 5 && M.pI(M.EIW.basisch.a) > 9); });
test('gel en massa: zwaar blijft boven en vliegt langer', () => { assert.ok(M.diep(92) < M.diep(30) && M.diep(15) < 1); assert.equal(M.vlucht(64), 2 * M.vlucht(16)); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(EIC)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(EIC), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/eiwitten-in-de-cel/beeld.js'), I = await import('../../site/biologie/eiwitten-in-de-cel/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: EIC }) > 60);
});
