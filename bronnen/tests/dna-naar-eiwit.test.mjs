/* Van DNA naar eiwit: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/dna-naar-eiwit/model.js';
import { LEVELS } from '../../site/biologie/dna-naar-eiwit/vragen.js';
import { EIWIT } from '../../site/biologie/dna-naar-eiwit/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('genetische code: 64 codons, 20 aminozuren, 3 stop', () => { assert.equal(M.CODONS.length, 64); assert.deepEqual(M.codonsVan('*').sort(), ['UAA', 'UAG', 'UGA']); assert.equal(new Set(M.CODONS.map(M.code)).size, 21); const t = { AUG: 'M', UGG: 'W', UUU: 'F', GAG: 'E', GUG: 'V', AAA: 'K', CAC: 'H', GGC: 'G', AGA: 'R', AUA: 'I', UAC: 'Y', CAG: 'Q', AGC: 'S', UGC: 'C', GAC: 'D', AAC: 'N', ACU: 'T', CCA: 'P', GCG: 'A', CUA: 'L' }; for (const [c, l] of Object.entries(t)) assert.equal(M.code(c), l, c); assert.equal(M.codonsVan('L').length, 6); assert.equal(M.codonsVan('M').length, 1); });
test('overschrijven: mRNA is de coderende streng met U', () => { for (const s of ['ATGC', M.GEN, 'GGATTTAC']) assert.equal(M.rna(M.matrijs(s)), M.naarRna(s)); assert.equal(M.anti('AUG'), 'UAC'); });
test('vertalen: begint bij AUG en stopt bij het eerste stopcodon', () => { assert.equal(M.drie(M.vertaal(M.naarRna(M.GEN))), 'Met–Glu–Trp–Leu–Lys–Cys–Ser–stop'); assert.equal(M.vertaal('GCAUGUAAUUU'), 'M*'); assert.equal(M.vertaal('GGGCCC'), ''); });
test('gevolg van elke mogelijke verandering klopt met het eiwit', () => { const E = s => M.vertaal(M.naarRna(s)), oud = E(M.GEN), tel = {}; for (let i = 0; i < 24; i++) { for (const b of 'ATCG') { const s = M.vervang(M.GEN, i, b), w = M.gevolg(s), e = E(s); tel[w] = (tel[w] || 0) + 1; if (w === 'geen') assert.equal(s, M.GEN); if (w === 'stil') assert.equal(e, oud); if (w === 'ander') assert.ok(e.length === oud.length && [...e].filter((l, k) => l !== oud[k]).length === 1); if (w === 'vroeg') assert.ok(e.length < oud.length && e.endsWith('*')); if (w === 'lang') assert.ok(!e.endsWith('*')); if (w === 'start') assert.ok(i < 3); } assert.ok(['raam', 'start', 'stil', 'vroeg', 'geen'].includes(M.gevolg(M.weg(M.GEN, i)))); } assert.ok(tel.stil > 5 && tel.ander > 20 && tel.vroeg > 4); });
test('splicing en chromosomen', () => { assert.equal(M.aminozuren([0, 1, 3]), 89); assert.ok(M.EXON.every(x => x % 3 === 0)); assert.equal([...M.stukken('inversie')].sort().join(''), 'ABCDEF'); assert.equal(M.stukken('deletie').length, 4); assert.equal(M.stukken('duplicatie').length, 8); });
test('dystrofine: bekende deleties en pleisters kloppen met het leesraam', () => {
  const B = (w, a) => M.dmd(w, a).breuk; assert.equal(B([]), null); assert.equal(B([45, 46, 47]), null); assert.equal(B([48, 49, 50]), 51); assert.equal(B([48, 49, 50], 51), null); assert.equal(B([45]), 46); assert.equal(B([45], 44), null); assert.equal(B([45], 46), null); assert.equal(B([52]), 53); assert.equal(B([52], 51), null); assert.equal(B([52], 53), null);
  for (const w of Object.values(M.WEG)) for (const a of [0, ...M.NRS]) { const q = M.dmd(w, a); if (q.breuk === null) assert.equal(q.mist % 3, 0, `${w} ${a}`); }
});
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('puntmutatievraag: goed antwoord klopt met het model', () => { for (let k = 0; k < 300; k++) { const q = LEVELS[4].vragen[0](), w = M.gevolg(q.scene?.dna ?? q.sc?.dna ?? Object.values(q).find(x => x?.dna)?.dna); assert.ok(['stil', 'ander', 'vroeg'].includes(w)); assert.match(JSON.stringify(q), new RegExp(M.GEVOLG[w][0])); } });
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(EIWIT)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(EIWIT), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/dna-naar-eiwit/beeld.js'), I = await import('../../site/biologie/dna-naar-eiwit/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: EIWIT }) > 60);
});
