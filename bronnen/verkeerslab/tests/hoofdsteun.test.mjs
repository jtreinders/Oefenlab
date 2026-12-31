/* De botsproef met de hoofdsteun: het hoofd blijft achter tot de nek of de steun het meeneemt. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const bron = readFileSync(new URL('../../../site/natuurkunde/verkeerslab-app.js', import.meta.url), 'utf8');
const stuk = bron.slice(bron.indexOf('const STEUN = {'), bron.indexOf('function steunTeken('));
const {STEUN, steunStand} = new Function(stuk + '\nreturn {STEUN, steunStand};')();
const top = (dv, soort) => Math.max(...Array.from({length: 400}, (_, i) => steunStand(i / 1000, dv, soort).hoek)) * 180 / Math.PI;
test('een betere hoofdsteun geeft een kleinere hoek van de nek, bij elke snelheid', () => {
  for (const km of [5, 10, 15, 20, 25, 30]) {
    const [g, l, n] = ['goed', 'laag', 'geen'].map(s => top(km / 3.6, s));
    assert.ok(g < l && l <= n, `${km} km/h: ${g} ${l} ${n}`);
    for (const [s, h] of [['goed', g], ['laag', l], ['geen', n]]) assert.ok(h <= STEUN[s].hoek + 1e-9, s);
  }
});
test('de auto haalt na 0,1 s de gekozen snelheid en houdt die', () => {
  const dv = 15 / 3.6;
  assert.equal(steunStand(-.05, dv, 'goed').auto, 0);
  assert.ok(Math.abs(steunStand(.05, dv, 'goed').v - dv / 2) < 1e-9);
  assert.equal(steunStand(.3, dv, 'goed').v, dv);
  assert.ok(Math.abs(steunStand(.1, dv, 'geen').auto - dv * .05) < 1e-9);
});
