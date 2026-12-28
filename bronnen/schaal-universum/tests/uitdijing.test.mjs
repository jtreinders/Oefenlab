// Licht dat reist terwijl de ruimte uitdijt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { lichtreis, ZMAX } from '../../../site/natuurkunde/schaal-universum/uitdijing.js';
import { kosmologie } from '../../../site/natuurkunde/schaal-universum/kosmologie.js';

for (const z of [.1, 1.1, 3, 10]) test(`z = ${z}`, () => {
  const r = lichtreis(z), a = r.op(0), b = r.op(1), k = kosmologie(z);
  assert.ok(Math.abs(a.licht - a.stelsel) < 1e-6 && Math.abs(b.licht) < 1e-6, 'van het stelsel naar ons');
  assert.ok(Math.abs(b.golflengte / a.golflengte - (1 + z)) < 1e-6, 'uitgerekt met 1 + z');
  assert.ok(Math.abs(a.stelsel * r.D - k.emissionDistance) < 1e-3 * k.emissionDistance && Math.abs(b.stelsel - 1) < 1e-9);
  let v = a; for (let q = .01; q <= 1; q += .01) { const n = r.op(q); assert.ok(n.golflengte >= v.golflengte && n.tijd > v.tijd && n.stelsel >= n.licht && n.licht / n.a < v.licht / v.a); v = n; }
});
test('boven z = 10 begint het beeld bij z = 10', () => assert.equal(lichtreis(1100).z, ZMAX));
