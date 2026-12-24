/* DNA veranderen en veredelen: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/dna-veranderen/model.js';
import { LEVELS } from '../../site/biologie/dna-veranderen/vragen.js';
import { VERANDER } from '../../site/biologie/dna-veranderen/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('restrictie-enzymen: palindromen met bekende plakuiteinden', () => { const w = { EcoRI: 'AATT', BamHI: 'GATC', HindIII: 'AGCT', SmaI: '' }; for (const e of Object.keys(M.ENZ)) { assert.ok(M.palindroom(M.ENZ[e].s), e); assert.equal(M.plak(e), w[e]); assert.ok(M.past(e, e)); } assert.ok(!M.palindroom('GAATTA')); assert.ok(!M.past('EcoRI', 'BamHI')); for (const e of ['EcoRI', 'BamHI', 'HindIII']) assert.equal(M.plaatsen(M.REEKS, e).length, 1, e); });
test('stukken: ring en rechte streng', () => { assert.deepEqual(M.stukkenRond([300, 1500]), [1200, 2800]); assert.deepEqual(M.stukkenRond([]), [4000]); assert.deepEqual(M.stukkenRond([2600]), [4000]); assert.deepEqual(M.stukkenRecht([300, 1500], 4000), [300, 1200, 2500]); for (const es of [['EcoRI'], ['EcoRI', 'BamHI'], ['EcoRI', 'BamHI', 'HindIII']]) { const L = M.stukkenRond(M.plekken(es).map(p => p[0])); assert.equal(L.reduce((a, b) => a + b), 4000); assert.equal(L.length, M.plekken(es).length); } });
test('CRISPR: PAM is N-G-G en de gids is RNA', () => { const g = [...Array(M.MAXI + 1).keys()].filter(M.heeftPam); assert.deepEqual(g, [2, 14]); assert.equal(M.gids(2), 'CGUUACAG'); assert.equal(M.pam(2), 'TGG'); assert.ok(!/T/.test(M.gids(0))); });
test('terugkruisen en nakomelingen', () => { assert.deepEqual([0, 1, 2].map(M.terug), [.5, .75, .875]); assert.equal(new Set(M.nakomelingen('stekken').map(p => JSON.stringify(p))).size, 1); assert.ok(new Set(M.nakomelingen('kruisen').map(p => JSON.stringify(p))).size > 4); assert.equal(M.nakomelingen('stekken').filter(p => M.overleeft(p, true)).length, 0); assert.equal(M.nakomelingen('kruisen').filter(p => M.overleeft(p, true)).length, 5); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(VERANDER)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(VERANDER), []);
});
test('elk beeld is te tekenen en aantikken werkt', async () => {
  nepBrowser(); const { SCENES, raakPlek, raakStrook } = await import('../../site/biologie/dna-veranderen/beeld.js'), I = await import('../../site/biologie/dna-veranderen/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: VERANDER }) > 60);
  assert.equal(raakPlek(128, 152), null); assert.equal(raakStrook(300, 200, 30, 6), null); assert.equal(raakStrook(14 + 16 * 14.4, 34, 30, 6), 13); assert.equal(I.wissel('BamHI', 'EcoRI'), 'EcoRI+BamHI'); assert.equal(I.wissel('EcoRI+BamHI', 'EcoRI'), 'BamHI');
});
