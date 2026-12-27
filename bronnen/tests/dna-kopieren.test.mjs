/* DNA kopiëren en lezen: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/dna-kopieren/model.js';
import { LEVELS } from '../../site/biologie/dna-kopieren/vragen.js';
import { laddernamen } from '../../site/biologie/dna-kopieren/beeld.js';
import { DNA } from '../../site/biologie/dna-kopieren/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('basen: complementair, percentages en waterstofbruggen', () => { assert.equal(M.compl('ATGC'), 'TACG'); assert.equal(M.compl(M.compl('GATTACA')), 'GATTACA'); for (const a of [10, 20, 35]) assert.equal(Object.values(M.basen(a)).reduce((x, y) => x + y), 100); assert.deepEqual(M.hbruggen(20, 20), { at: 8, cg: 12, h: 52 }); });
test('PCR: verdubbelen, en de goede lengte pas vanaf ronde 3', () => { assert.equal(M.kopie(10), 1024); assert.deepEqual([1, 2, 3, 4].map(n => M.goedeLengte(n)), [0, 0, 2, 8]);
  // naspelen: een streng is [begin, eind] met 0 = vrij uiteinde, 1 = primer
  let D = [[[0, 0], [0, 0]]]; for (let n = 1; n <= 6; n++) { D = D.flatMap(p => p.map(s => [s, [1, s[0]]])); assert.equal(D.length, 2 ** n); assert.equal(D.filter(p => p.every(s => s[0] && s[1])).length, M.goedeLengte(n), `ronde ${n}`); } });
test('replicatie: twee oude strengen blijven bestaan', () => { for (let n = 1; n < 6; n++) { const d = M.delingen(n); assert.equal(d.half, 2); assert.equal(d.half + d.licht, 2 ** n); } });
test('gel: kort komt verder dan lang', () => { const L = [100, 200, 500, 1000].map(b => M.afstand(b)); assert.ok(L.every((x, i) => !i || x < L[i - 1]) && L[0] < 1 && L[3] > 0); });
test('profielen: frequenties samen 1, alleen B past overal', () => { for (const l of M.LOCI) assert.ok(Math.abs(Object.values(l.f).reduce((a, b) => a + b) - 1) < 1e-9, l.id); assert.deepEqual(['A', 'B', 'C'].filter(k => M.past(k, 4)), ['B']); assert.ok(M.past('A', 2) && !M.past('A', 3)); assert.ok(M.profielkans(4) < 1e-3); assert.ok(M.kindVan([9, 11], [7, 9], [8, 11]) && !M.kindVan([7, 9], [7, 9], [8, 11])); });
test('mtDNA loopt altijd via de moeder', () => { assert.equal(M.bron('zoon'), 'oma2'); assert.equal(M.bron('vader'), 'oma1'); assert.equal(M.bron('neef'), 'oma1'); assert.equal(M.bron('opa1'), 'opa1'); for (const k of Object.keys(M.STAM)) assert.ok(M.lijn(k).slice(1).every(x => M.STAM[x][1] === 'v')); });
test('eDNA: stukje 1 en 2 passen bij één soort, stukje 3 bij geen', () => { assert.deepEqual(M.WATER.map(M.beste), ['makreel', 'bruinvis', null]); for (const w of M.WATER) assert.ok(Object.values(M.SOORT).filter(s => M.verschil(w, s) <= 1).length <= 1); assert.ok(Object.values(M.SOORT).every(s => s.length === M.WATER[0].length)); });
test('SNP: alleen op plek 2 verschillen de groepen duidelijk', () => { assert.deepEqual(M.SNP.map(q => Math.abs(q.met - q.zonder) > 6), [false, true, false]); for (const q of M.SNP) for (const n of [q.met, q.zonder]) assert.equal(Array.from({ length: 20 }, (_, i) => (i * 7) % 20 < n).filter(Boolean).length, n); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(DNA)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(DNA), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/dna-kopieren/beeld.js'), I = await import('../../site/biologie/dna-kopieren/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: DNA }) > 60);
});
test('gel: de lengtes naast de ladder staan nooit over elkaar en aan het eind staan ze er allemaal', () => {
  for (let T = 0; T <= 1.1001; T += .05) { const Y = bp => 50 + M.afstand(bp, T) * 294, n = [...laddernamen(Y, T)].map(Y).sort((a, b) => a - b); for (let i = 1; i < n.length; i++) assert.ok(n[i] - n[i - 1] >= 12); if (T < .15) assert.equal(n.length, 0); }
  assert.equal(laddernamen(bp => 50 + M.afstand(bp, .7) * 294, .7).size, 6);
});
