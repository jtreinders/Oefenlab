/* Hart en bloeddruk: model en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/hart-en-bloeddruk/model.js';
import { LEVELS } from '../../site/biologie/hart-en-bloeddruk/vragen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';
import { HART } from '../../site/biologie/hart-en-bloeddruk/processen.js';

test('kleppen volgen het drukverschil', () => {
  for (const h of ['links', 'rechts']) for (let t = 0; t < M.DUUR; t += .005) {
    const d = M.druk(t, h);
    if (t > M.OA + .02 && t < M.SA - .02) assert.ok(Math.abs(d.kamer - d.slagader) < 1.2, `${h} ${t}: tijdens het persen volgen kamer en slagader elkaar`);
    if (t < M.SK - .01 || t > M.OK + .02) assert.ok(d.kamer < d.slagader, `${h} ${t}: slagaderklep hoort dicht`);
    if (t > M.SK + .01 && t < M.OK - .01) assert.ok(d.kamer > d.boezem, `${h} ${t}: hartklep hoort dicht`);
  }
});
test('waarden liggen in het gebied van een gezond hart', () => {
  const p = Array.from({ length: 160 }, (_, i) => M.druk(i / 200)), r = Array.from({ length: 160 }, (_, i) => M.druk(i / 200, 'rechts')), top = (L, k) => Math.max(...L.map(x => x[k]));
  assert.ok(top(p, 'kamer') > 15.5 && top(p, 'kamer') < 17 && top(r, 'kamer') > 3.5 && top(r, 'kamer') < 4.5);
  assert.equal(M.volume(.25) - M.volume(.55), 80); assert.equal(M.frequentie('normaal'), 75); assert.equal(M.frequentie('kamerfib'), 0);
});
test('storingen veranderen de druk zoals de uitleg zegt', () => {
  assert.ok(M.druk(.2, 'links', 'lek').slagader < M.druk(.2).slagader - 2); assert.ok(M.druk(.42, 'links', 'stenose').kamer > M.druk(.42, 'links', 'stenose').slagader + 5); assert.ok(M.druk(.42, 'links', 'mitralis').boezem > 4);
});
test('klepgebreken zitten alleen in de linkerharthelft', () => {
  for (const [storing, klep, t] of [['lek', 'slagader', .7], ['mitralis', 'hart', .4], ['stenose', 'slagader', .4]]) {
    const ziek = M.stand(t, storing), gezond = M.stand(t);
    assert.notEqual(ziek[klep].links, gezond[klep].links, storing);
    assert.equal(ziek.hart.rechts, gezond.hart.rechts); assert.equal(ziek.slagader.rechts, gezond.slagader.rechts);
  }
});
test('inspanning: percentages kloppen en de hersenen houden hun bloed', () => {
  for (const x of [0, .3, .6, 1]) { const q = M.inspanning(x); assert.ok(Math.abs(q.deel.reduce((a, d) => a + d.p, 0) - 100) < .01); assert.ok(q.deel.find(d => d.n === 'hersenen').L > .6); }
  assert.ok(M.inspanning(1).hmv < 23 && M.inspanning(0).hmv < 5.1);
});
test('zwaartekracht en vaten', () => {
  const p = k => M.hoofd(M.HOUDING[k].hart, M.HOUDING[k].h); assert.ok(p('staan') > 8 && p('giraf') > 8 && p('drinkt') > 30); assert.ok(M.hoofd(12.5, .35, 5) < 0);
  for (let s = 0; s < 1; s += .01) assert.ok(M.langs(s).hoog >= M.langs(s).laag - 1e-9); assert.equal(M.hoor(22, M.PERSONEN.A), 'dicht'); assert.equal(M.hoor(13, M.PERSONEN.A), 'kloppen');
});
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(HART)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i}`));
  assert.deepEqual(beweging(HART), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/hart-en-bloeddruk/beeld.js'), I = await import('../../site/biologie/hart-en-bloeddruk/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: HART }) > 60);
});

test('bloedcellen doen langer over de haarvaten dan over de aorta', async () => {
  const { uBij } = await import('../../site/biologie/hart-en-bloeddruk/beeld.js');
  const tijd = (a, b) => Array.from({ length: 1000 }, (_, i) => uBij(i / 1000)).filter(u => u >= a && u < b).length / (b - a);
  assert.ok(tijd(.47, .53) > 3 * tijd(0, .2));
  assert.ok(uBij(0) === 0 && uBij(.999) > .98);
});
