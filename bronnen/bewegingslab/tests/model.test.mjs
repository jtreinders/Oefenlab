// node --test bronnen/bewegingslab/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {beweging, soort, flitsen, stap, leesGetal, klopt} from '../../../site/natuurkunde/bewegingslab/model.js';

test('eenparig, versneld en vertraagd', () => {
  const e = beweging({vb: 14, a: 0, T: 4});
  assert.equal(e.s(4), 56); assert.equal(e.v(2), 14); assert.equal(e.a(1), 0);
  const v = beweging({vb: 0, a: 2, T: 5});
  assert.equal(v.s(5), 25); assert.equal(v.v(5), 10);
  const r = beweging({vb: 8, a: -2, T: 6});
  assert.equal(r.tStop, 4); assert.equal(r.s(4), 16); assert.equal(r.s(6), 16); assert.equal(r.v(5), 0); assert.equal(r.a(5), 0);
  assert.equal(soort(0), 'eenparig'); assert.equal(soort(.4), 'eenparig versneld'); assert.equal(soort(-1), 'eenparig vertraagd');
});
test('valbeweging met g = 10', () => { const b = beweging({vb: 0, a: 10, T: 1}); assert.equal(b.s(1), 5); assert.equal(b.v(1), 10); });
test('flitsen en schaal', () => {
  assert.deepEqual(flitsen(2, .5), [0, .5, 1, 1.5, 2]);
  assert.equal(flitsen(1, .1).length, 11);
  assert.equal(stap(30, 8), 5); assert.equal(stap(1.8, 8), .25);
});
test('invoer van leerlingen', () => {
  assert.equal(leesGetal('2,5'), 2.5); assert.equal(leesGetal(' 12 '), 12);
  assert.ok(Number.isNaN(leesGetal('1.000,5'))); assert.ok(Number.isNaN(leesGetal('abc')));
  assert.ok(klopt(13.89, 50 / 3.6, .01)); assert.ok(!klopt(14, 50 / 3.6, .01));
});

import {HELLING, HELLING_TIJD, RIJDEN, STILSTAAN, hellingMarkering} from '../../../site/natuurkunde/bewegingslab/uitleg-grafiek.js';
test('uitleg: gemiddelde helling is de koorde tussen de werkelijke meetpunten', () => {
  const b = beweging(HELLING), [t1, t2] = HELLING_TIJD;
  assert.equal(b.s(t1), 10); assert.equal(b.s(t2), 14);
  assert.equal((b.s(t2) - b.s(t1))/(t2 - t1), 2);
  // Niet de momentane snelheid: die daalt tussen beide punten.
  assert.equal(b.v(t1), 3.5); assert.equal(b.v(t2), .5);
  const X = t => t * 10, Y = s => 100 - s * 2;
  assert.equal(hellingMarkering(b, 3.99, X, Y), '');
  const svg = hellingMarkering(b, 4, X, Y);
  assert.match(svg, /M20 80 L40 72/); assert.match(svg, /M20 80 H40 V72/);
  assert.match(svg, /Δt = 2 s/); assert.match(svg, /Δs = 4 m/);
});
test('uitleg: horizontale lijnen boven nul betekenen verschillende dingen', () => {
  const stil = beweging(STILSTAAN), rijdt = beweging(RIJDEN);
  for (const t of [2,3,4,5,6]) { assert.equal(stil.s(t),4); assert.equal(stil.v(t),0); }
  for (const t of [0,1,2,3,4]) { assert.equal(rijdt.v(t),2); assert.equal(rijdt.s(t),2*t); }
});
