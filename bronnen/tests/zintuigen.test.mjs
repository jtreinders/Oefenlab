/* Zintuigen: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/zintuigen/model.js';
import { LEVELS } from '../../site/biologie/zintuigen/vragen.js';
import { ZINTUIG } from '../../site/biologie/zintuigen/processen.js';
import { DWARS, vuur } from '../../site/biologie/zintuigen/dwars.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('toonhoogte: van ongeveer 20 Hz in de top tot 20 kHz bij het venster', () => { assert.ok(M.freqVan(0) > 15 && M.freqVan(0) < 25 && M.freqVan(1) > 19000 && M.freqVan(1) < 22000); for (const f of [60, 440, 3000, 12000]) assert.ok(Math.abs(M.freqVan(M.plaatsVan(f)) / f - 1) < 1e-9); const p = M.plaatsVan(1000); assert.ok(M.uitslag(p, 1000) === 1 && M.uitslag(p + .15, 1000) > M.uitslag(p - .15, 1000)); });
test('gehoorschade begint bij de hoge tonen', () => { assert.ok(M.hoort(10000, 0) && !M.hoort(10000, .3) && M.hoort(500, .3)); assert.equal(Math.round(M.keerEnergie(30)), 1000); });
test('kegeltjes: elk type op zijn eigen golflengte het gevoeligst', () => { for (const [k, v] of Object.entries(M.KEGEL)) { const R = M.reactie(v.top); assert.ok(Object.entries(R).every(([q, x]) => q === k ? x === 1 : x < 1)); } const g = M.reactie(580); assert.ok(g.rood > .7 && g.groen > .4 && g.blauw < .01); assert.equal(M.reactie(535, 'groen').groen, 0); });
test('gezichtsbanen: schade geeft de juiste uitval', () => { const u = k => M.KNIPBAAN[k].uit; assert.ok(u('zenuwL').every(x => x.startsWith('L-'))); assert.deepEqual(u('kruising'), ['L-links', 'R-rechts']); assert.ok(u('baanL').every(x => x.endsWith('rechts')) && u('baanR').every(x => x.endsWith('links'))); assert.ok(M.kijkhoek(20) > M.kijkhoek(100)); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(ZINTUIG)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging({ ...ZINTUIG, ...DWARS }), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/zintuigen/beeld.js'), I = await import('../../site/biologie/zintuigen/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: { ...ZINTUIG, ...DWARS } }) > 60);
});
test('dwarsverbindingen: naast de lichtvlek de minste impulsen', () => { const r = [0, 1, 2, 3, 4, 5].map(i => vuur(i, 1)); assert.ok(r[1] < r[0] && r[4] < r[5] && r[2] > 3 * r[0]); assert.equal(vuur(0, 0), vuur(1, 0)); });
test('havo: een eigen keuze, elke stap heeft hulp en alles is te tekenen', async () => {
  nepBrowser(); globalThis.document ??= { querySelector: () => null }; const H = await import('../../site/biologie/zintuigen/havo.js'), I = await import('../../site/biologie/zintuigen/inhoud.js'), { SCENES } = await import('../../site/biologie/zintuigen/beeld.js');
  controleerLab(H.LEVELS); for (const r of H.REEKSEN) for (const s of r.stappen) assert.ok(H.HULP[s.id], s.id);
  assert.ok(!H.REEKSEN.some(r => r.stappen.some(s => /second messenger|polarisatie|receptieve/i.test(s.p)))); assert.ok(tekenAlles({ SCENES, STAND: I.STAND, ...H }) > 40);
});
