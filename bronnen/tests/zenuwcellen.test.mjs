/* Zenuwcellen en impulsen + de gedeelde kern van de biologielabs. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/zenuwcellen/model.js';
import * as K from '../../site/biologie/labkern.js';
import { LEVELS } from '../../site/biologie/zenuwcellen/vragen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';
import { ZENUW } from '../../site/biologie/zenuwcellen/processen.js';

test('het membraan geeft de waarden uit de uitleg', () => {
  const r = M.simuleer({ pulsen: [{ t: 1, d: 1, I: 15 }] });
  assert.ok(Math.abs(r[0].V + 70) < .1); assert.ok(M.top(r) > 28 && M.top(r) < 40);
  const laag = Math.min(...r.map(p => p.V)); assert.ok(laag < -78 && laag > -84);
});
test('alles of niets', () => {
  assert.equal(M.pieken(M.simuleer({ pulsen: [{ t: 1, d: 1, I: 5 }] })).length, 0);
  const a = M.top(M.simuleer({ pulsen: [{ t: 1, d: 1, I: 15 }] })), b = M.top(M.simuleer({ pulsen: [{ t: 1, d: 1, I: 40 }] }));
  assert.ok(Math.abs(a - b) < 5);
});
test('refractaire periode en frequentie', () => {
  const twee = dt => M.pieken(M.simuleer({ pulsen: [{ t: 1, d: 1, I: 15 }, { t: 1 + dt, d: 1, I: 15 }], duur: 30 })).length;
  assert.equal(twee(3), 1); assert.equal(twee(16), 2);
  const f = I => M.pieken(M.simuleer({ pulsen: [{ t: 5, d: 90, I }], duur: 100 })).length;
  assert.ok(f(7) < f(15) && f(15) < f(40)); assert.equal(f(2), 0);
});
test('geblokkeerde poorten', () => {
  assert.equal(M.pieken(M.simuleer({ pulsen: [{ t: 1, d: 1, I: 15 }], na: 0 })).length, 0);
});
test('summatie en reistijd', () => { assert.equal(M.summatie([]), -70); assert.equal(M.summatie(['a', 'b', 'c', 'd']), -45); assert.equal(M.reistijd(1.2, 60), 20); });
test('getallen lezen en nakijken', () => {
  assert.equal(K.leesGetal('1,5·10^-3'), .0015); assert.equal(K.leesGetal('−55'), -55); assert.ok(Number.isNaN(K.leesGetal('abc')));
  assert.ok(K.controleer({ ans: 14.2857 }, '14,3').ok); assert.ok(!K.controleer({ ans: -55 }, '55').ok);
});
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(ZENUW)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i}`));
  assert.deepEqual(beweging(ZENUW), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/zenuwcellen/beeld.js'), I = await import('../../site/biologie/zenuwcellen/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: ZENUW }) > 40);
});
