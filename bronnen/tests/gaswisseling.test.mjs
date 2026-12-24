/* Gaswisseling en hemoglobine: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/gaswisseling/model.js';
import { LEVELS } from '../../site/biologie/gaswisseling/vragen.js';
import { GAS } from '../../site/biologie/gaswisseling/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('longvolumes tellen op en het respirogram blijft binnen de grenzen', () => {
  for (const [w, p] of Object.entries(M.PERSONEN)) { const G = M.grenzen(w), d = k => G[k][1] - G[k][0]; assert.ok(Math.abs(d('ir') + d('vt') + d('er') - p.vc) < 1e-9 && Math.abs(p.vc + p.rest - p.tot) < 1e-9, w); const R = Array.from({ length: 301 }, (_, i) => M.respirogram(i / 10, w)); assert.ok(Math.abs(Math.max(...R) - p.tot) < .01 && Math.abs(Math.min(...R) - p.rest) < .01); }
});
test('lucht stroomt naar de lage druk', () => { for (const diep of [false, true]) for (let f = .01; f < 1; f += .01) { const a = M.adem(f, diep), b = M.adem(f + .001, diep); if (Math.abs(b.V - a.V) > 1e-6 && a.fase === b.fase) assert.equal(Math.sign(b.V - a.V), -Math.sign(a.long), `${f}`); assert.ok(a.vlies < 0); } });
test('verzadigingskrommen sluiten aan bij Binas 83D', () => {
  const S = (f, k, p) => M.kromme(f, k).S(p), bijna = (a, b, d = 6) => assert.ok(Math.abs(a - b) <= d, `${a} hoort ongeveer ${b} te zijn`);
  bijna(S('co2', '5.3', 4), 56); bijna(S('co2', '5.3', 8), 88); bijna(S('co2', '10.7', 4), 39); bijna(S('soort', 'mb', 4), 83); bijna(S('soort', 'mb', 2), 70); bijna(S('soort', 'kind', 4), 64, 7); bijna(S('temp', '20', 2), 72);
  assert.ok(M.afgifte({ keuze: '10.7', weefsel: 2.5 }).mL > 2.5 * M.afgifte({}).mL);
});
test('regeling: na hyperventileren raakt O₂ op vóór de ademdrang', () => { const a = M.regeling('inhouden'), b = M.regeling('hyper'); assert.ok(a.drang && !a.weg); assert.ok(b.weg && !b.drang); assert.ok(M.regeling('rust').punten.every(p => Math.abs(p.c - M.NORM) < .1)); });
test('elke longziekte vertraagt de gaswisseling', () => { for (const [k, l] of Object.entries(M.LONGEN)) assert.ok(k === 'gezond' ? M.fick(l) === 1 : M.fick(l) < .5, k); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(GAS)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i}`));
  assert.deepEqual(beweging(GAS), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/gaswisseling/beeld.js'), I = await import('../../site/biologie/gaswisseling/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: GAS }) > 80);
});
