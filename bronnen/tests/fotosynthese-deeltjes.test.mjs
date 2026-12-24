// Stofstromen in blad en bladgroenkorrel (#2149).
import test from 'node:test';
import assert from 'node:assert/strict';
import { bladDeeltjes, korrelDeeltjes } from '../../site/biologie/fotosynthese/deeltjes.js';
const tel = (html, soort) => (html.match(new RegExp(`data-deel="${soort}"`, 'g')) || []).length;
const duur = html => Number(html.match(/data-deel="co2"[^>]*--duur:([\d.]+)s/)?.[1]);
const stand = licht => korrelDeeltjes({ licht, co2: 420, temperatuur: 25 });

test('zes CO₂ en zes water geven één glucose en zes zuurstof', () => {
  const h = stand(600);
  assert.deepEqual(['co2', 'water', 'glucose', 'o2'].map(x => tel(h, x)), [6, 6, 1, 6]);
});
test('meer licht geeft een hoger tempo, zonder licht beweegt er niets', () => {
  assert.ok(duur(stand(60)) > duur(stand(200))); assert.ok(duur(stand(200)) > duur(stand(400)));
  assert.equal(tel(stand(0), 'co2'), 0); assert.equal(tel(stand(0), 'licht'), 0);
});
test('blad: overdag water en CO₂, bij een dicht huidmondje komt er niets binnen', () => {
  assert.equal(tel(bladDeeltjes(true, true), 'water'), 6); assert.equal(tel(bladDeeltjes(true, false), 'water'), 0);
  const dicht = bladDeeltjes(false, true);
  assert.equal(tel(dicht, 'o2'), 0);
  for (const [, route] of dicht.matchAll(/path\('([^']+)'\)/g)) for (const [, y] of route.matchAll(/[\d.]+ ([\d.]+)/g)) assert.ok(Number(y) > 280, 'blijft onder het blad');
});
