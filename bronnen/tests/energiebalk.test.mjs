/* De energiebalk (Elektrochemie, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../../site/scheikunde/elektrochemielab/energiebalk.js';
import { keur, tijden } from './animatie-keuring.mjs';
const ANDER = { start: 200, rendement: [.8, .5] };
test('zinnen en beelden', () => { keur(B); keur(B, ANDER); });
test('100 J, 90% en 30%: 90, dan 27 over en samen 73 warmte', () => {
  const K = B.keten(); assert.deepEqual(K.stappen.map(s => [s.erin, s.nuttig, s.warmte]), [[100, 90, 10], [90, 27, 63]]); assert.deepEqual([K.nuttig, K.warmte, K.totaal], [27, 73, .27]);
  assert.equal(B.keten(ANDER).nuttig, 80);
});
test('de balken bewaren energie: de breedtes zijn samen steeds de hele balk', () => {
  for (const inst of [undefined, ANDER]) { const svg = B.beeld(1, inst).svg, rij = y => [...svg.matchAll(/<rect data-(?:nuttig|warmte)="[^"]+" x="[\d.]+" y="([\d.]+)" width="([\d.]+)"/g)].filter(m => +m[1] === y).reduce((a, m) => a + +m[2], 0); for (const y of [44, 118, 192]) assert.ok(Math.abs(rij(y) - 312) < .3, `rij ${y}: ${rij(y)}`); }
  for (const t of tijden(40)) assert.ok(B.beeld(t).svg.includes('data-getal="100"'));
});
