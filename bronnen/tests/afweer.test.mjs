/* Afweer: modellen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/afweer/model.js';
import { LEVELS } from '../../site/biologie/afweer/vragen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';
import { AFWEER as A1 } from '../../site/biologie/afweer/processen.js';
import { ZIEK } from '../../site/biologie/afweer/ziekmakers.js';
import { TESTPROCES, littekenBeeld } from '../../site/biologie/afweer/bloedtest.js';
const AFWEER = { ...A1, ...ZIEK, ...TESTPROCES };

const na = o => M.respons(o).filter(p => p.t >= M.TWEEDE), ziek = o => Math.max(...na(o).map(p => p.ziek)) > .5, top = o => Math.max(...na(o).map(M.totaal));
test('alleen geheugen tegen dezelfde ziekteverwekker beschermt in week 20', () => {
  for (const voor of ['infectie', 'vaccin']) { assert.ok(!ziek({ voor })); assert.ok(ziek({ voor, ander: true })); assert.ok(top({ voor }) > top({ voor: 'niets' }) + 1); }
  assert.ok(ziek({ voor: 'niets' }) && ziek({ voor: 'antiserum' })); assert.ok(M.respons({ voor: 'antiserum' })[0].oud > 2 && M.respons({ voor: 'vaccin' }).every(p => p.t > 19 || p.ziek === 0));
});
test('antibioticum selecteert, maar maakt niet resistent', () => { assert.ok(M.resistentie().at(-1) > .95); assert.ok(M.resistentie({ antibioticum: false }).at(-1) < .01); assert.equal(M.resistentie({ start: 0 }).at(-1), 0); assert.equal(M.groei(1, 120), 64); });
test('zonder T-helpercel vallen beide takken weg', () => { const a = M.keten('th'); assert.ok(!a.tc && !a.b && !a.plasma && a.apc); assert.ok(M.keten('tc').plasma && !M.keten('b').plasma && M.keten('b').tc); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(AFWEER)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i}`));
  assert.deepEqual(beweging(AFWEER), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/afweer/beeld.js'), I = await import('../../site/biologie/afweer/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I }) > 60);
});

test('antistoffentest: het patroon verandert in de volgorde uit de bron', () => {
  const weken = Array.from({ length: M.EBV_DUUR }, (_, w) => w + 1), P = weken.map(w => M.duid(M.uitslag(w))), weg = weken.find(w => !M.uitslag(w)[0]), ebna = weken.find(w => M.uitslag(w)[2]);
  assert.ok(weg >= 5 && weg <= 7, 'IgM weg na 4 tot 6 weken'); assert.ok(ebna >= 9 && ebna <= 17, 'EBNA na 2 tot 4 maanden'); assert.ok(weken.every(w => M.uitslag(w)[1]), 'IgG blijft');
  assert.deepEqual([...new Set(P)], ['nu', 'onduidelijk', 'eerder']); assert.equal(P[7], 'onduidelijk'); assert.equal(P[15], 'eerder'); assert.equal(M.duid(M.uitslag(0)), 'nooit', 'op de eerste dag is er nog niets te meten'); assert.equal(M.duid(M.uitslag(3, 'nooit')), 'nooit'); assert.equal(M.duid([true, true, true]), 'onduidelijk');
  const top = weken.reduce((a, w) => M.ebv(w).igg > M.ebv(a).igg ? w : a); assert.ok(top >= 2 && top <= 4, 'IgG piekt na 2 tot 4 weken');
});
test('antistoffentest: het goede antwoord bij een uitslag klopt met het model', () => {
  const f = LEVELS.find(l => l.id === 11).vragen.find(v => typeof v === 'function' && v().gen === 'pf-lees'), gezien = new Set(), begin = { nooit: 'Deze', nu: 'De infectie is van nu', eerder: 'De infectie was' };
  for (let i = 0; i < 200; i++) { const q = f(), d = M.duid(q.naScene.rijen[0][1].map(Boolean)); assert.ok(q.steps[1].goedTekst.startsWith(begin[d]), d); gezien.add(d); } assert.equal(gezien.size, 3);
  for (let t = 0; t <= 1; t += .01) assert.ok(!/NaN|undefined/.test(JSON.stringify(littekenBeeld(t))));
});
