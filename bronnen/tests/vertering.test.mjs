/* Vertering, opname en lever: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/vertering/model.js';
import { LEVELS } from '../../site/biologie/vertering/vragen.js';
import { VERTERING } from '../../site/biologie/vertering/processen.js';
import { IJZER } from '../../site/biologie/vertering/ijzer.js';
import { PROCES } from '../../site/biologie/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('elk enzym werkt op zijn eigen plek', () => {
  assert.ok(M.activiteit('pepsine', 2.5) === 1 && M.activiteit('pepsine', 7.5) < .01 && M.activiteit('amylase', 2) < .01);
  for (const e of ['lipase', 'trypsine', 'amylase']) assert.ok(M.activiteit(e, 7.7) > .4, e);
});
test('emulgeren: gelijke inhoud, groter oppervlak, sneller klaar', () => { for (const n of [8, 27, 64]) { const d = M.druppels(n); assert.ok(Math.abs(n * d.r ** 3 - 1) < 1e-9 && Math.abs(n * d.r ** 2 - d.A) < 1e-9); assert.ok(M.verteerd(30, n) > M.verteerd(30, 1)); } });
test('oppervlak van de dunne darm sluit aan bij Helander & Fändriks (2014)', () => { const A = M.OPP.at(-1).A; assert.ok(A > 28 && A < 32, String(A)); assert.ok(M.OPP[0].A > .2 && M.OPP[0].A < .25); });
test('de lever vlakt de glucosepiek af', () => { let hoog = 0, laag = 99, poort = 0; for (let t = 0; t <= 12; t += .1) { const q = M.glucose(t); hoog = Math.max(hoog, q.na); laag = Math.min(laag, q.na); poort = Math.max(poort, q.poort); assert.equal(M.glucose(t, false).na, q.poort); } assert.ok(poort > 9 && hoog < 7 && laag >= 5); assert.ok(M.glucose(1.9).slaat > 0 && M.glucose(11).slaat < 0); });
test('ADI', () => { assert.equal(M.inname({ stof: 'benzoe', glazen: 4, kg: 30 }).mg, 150); assert.equal(M.inname({ stof: 'benzoe', glazen: 4, kg: 30 }).deel, 1); assert.equal(M.inname({ stof: 'benzoe', glazen: 1, kg: 30 }).grens, 4); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries({ ...VERTERING, ...IJZER })) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i}`));
  assert.deepEqual(beweging({ ...VERTERING, ...IJZER }), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES, laadLijf } = await import('../../site/biologie/vertering/beeld.js'), I = await import('../../site/biologie/vertering/inhoud.js'); await laadLijf(); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: { ...VERTERING, ...IJZER, hsVertering: PROCES.hsVertering } }) > 80);
});
