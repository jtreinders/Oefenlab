/* Genen aan en uit: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/genen-aan-uit/model.js';
import { LEVELS } from '../../site/biologie/genen-aan-uit/vragen.js';
import { GENREG } from '../../site/biologie/genen-aan-uit/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('operons: lactose zet aan, tryptofaan zet uit', () => { assert.deepEqual([M.operon('lac', false).aan, M.operon('lac', true).aan, M.operon('trp', false).aan, M.operon('trp', true).aan], [false, true, true, false]); });
test('mutanten reageren niet meer op de stof', () => { for (const op of ['lac', 'trp']) for (const s of [true, false]) { assert.ok(M.operon(op, s, 'repressor').aan); assert.ok(M.operon(op, s, 'operator').aan); assert.ok(!M.operon(op, s, 'promotor').aan); } });
test('eukaryoot gen: activators versterken, remmen remmen', () => { const e = M.expressie; assert.ok(e({ a: 1, b: 1 }) > e({ a: 1 }) + e({ b: 1 })); assert.ok(e({ a: 1, b: 1 }) <= 100); assert.equal(e({ a: 1, r: 1 }), e({})); assert.equal(e({ a: 1, b: 1, m: 1 }), 0); });
test('chromatine: los en ongemethyleerd is leesbaar', () => { const c = M.chromatine; assert.ok(c([1, 1, 1, 0], [1, 0, 0, 0]).aan); assert.ok(!c([1, 1, 0, 0], [0, 0, 0, 0]).aan); assert.ok(!c([1, 1, 1, 1], [1, 1, 0, 0]).aan); });
test('lapjeskat: vakken per kiezende cel, kater één kleur', () => { for (const s of [0, 1, 2, 3, 4]) { const v = M.vacht(s, 5), d = 16 / 2 ** s; for (let r = 0; r < 16; r++) for (let k = 0; k < 16; k++) assert.equal(v[r][k], v[r - r % d][k - k % d]); } assert.equal(new Set(M.vacht(3, 4, false).flat()).size, 1); assert.notDeepEqual(M.vacht(2, 5), M.vacht(2, 8)); assert.equal(new Set(M.vacht(2, 1).flat()).size, 2); });
test('miRNA: twee doelwitten, en de gelijke volgorde past niet', () => { const b = M.DOELEN.map(([, m]) => M.past(M.MIR, m).best); assert.deepEqual(b.map(x => x >= M.GRENS), [true, false, false, true]); assert.ok(M.DOELEN[1][1].includes(M.MIR)); });
test('microarray: vier kleuren', () => { assert.deepEqual([[3, 0], [0, 3], [2, 2], [0, 0], [3, 1]].map(x => M.spot(...x)), ['groen', 'rood', 'geel', 'zwart', 'groen']); assert.equal(M.CHIP.length, 16); });
test('inprenting: het geslacht van de ouder bepaalt welk allel aanstaat', () => {
  const I = M.inprent; for (const uit of ['moeder', 'vader']) for (const van of ['opa', 'oma']) for (const ouder of ['man', 'vrouw']) { const q = I({ uit, van, ouder }), k = uit === 'moeder' ? 1 : 0; for (const r of [q.ouder, q.kind]) { assert.ok(r[k].uit && !r[1 - k].uit); assert.equal(r.filter(a => a.kapot).length, 1); } assert.equal(q.kindOk, (ouder === 'man') !== (uit === 'moeder')); assert.equal(q.ouderOk, (van === 'opa') !== (uit === 'moeder')); }
  const q = I({ uit: 'moeder', van: 'oma', ouder: 'man' }); assert.ok(q.ouderOk && !q.kindOk && q.wissel);
});
test('stamboom: opa, oma en ouder zijn aan te tikken', async () => { nepBrowser(); const { raakStam } = await import('../../site/biologie/genen-aan-uit/beeld.js'); assert.deepEqual([[155, 40], [305, 40], [50, 146], [300, 250]].map(p => raakStam(...p)), ['opa', 'oma', 'ouder', null]); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(GENREG)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(GENREG), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/genen-aan-uit/beeld.js'), I = await import('../../site/biologie/genen-aan-uit/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: GENREG }) > 60);
});
