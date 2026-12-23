/* Nieren: model en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/nieren/model.js';
import { LEVELS } from '../../site/biologie/nieren/vragen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';
import { NIEREN } from '../../site/biologie/nieren/processen.js';

test('urine per dag blijft in een geloofwaardig gebied', () => {
  const n = M.nier(); assert.ok(n.urine > .9 && n.urine < 2 && n.voor === 180);
  assert.ok(M.nier({ adh: 0 }).urine > 7 && M.nier({ adh: 1 }).urine < .7);
  assert.ok(M.nier({ adh: 1 }).osm <= 1200 && M.nier({ adh: 0 }).osm < 100);
});
test('storingen doen wat de uitleg zegt', () => {
  assert.equal(M.nier({ glucose: 9 }).glucose, 0); assert.ok(M.nier({ glucose: 18 }).glucose > 0 && M.nier({ glucose: 18 }).urine > 2 * M.nier().urine);
  assert.ok(M.nier({ pil: true }).urine > 2 * M.nier().urine); assert.equal(M.nier({ druk: .4 }).voor, 0); assert.ok(M.nier({ aldo: 1 }).zout < M.nier({ aldo: 0 }).zout);
});
test('het volume neemt in de niereenheid nooit toe', () => { for (const o of [{}, { adh: 0 }, { glucose: 25 }, { pil: true, adh: 0 }, { druk: .6 }]) { const v = M.nier(o).volume; v.reduce((a, b) => (assert.ok(b <= a + 1e-9, JSON.stringify([o, v])), b)); } });
test('tegenstroom draagt meer over dan meestroom', () => { const m = M.stroom(true).at(-1), t = M.stroom(false).at(-1); assert.ok(m.a >= 50 && t.a < 25); assert.ok(M.stroom(false).every(p => p.a > p.b)); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(NIEREN)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i}`));
  assert.deepEqual(beweging(NIEREN), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/nieren/beeld.js'), I = await import('../../site/biologie/nieren/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: NIEREN }) > 60);
});
