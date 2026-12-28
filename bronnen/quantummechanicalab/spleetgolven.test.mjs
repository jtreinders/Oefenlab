// Detail achter de dubbele spleet: het wegverschil hoort bij de maxima en minima van het model.
import test from 'node:test';
import assert from 'node:assert/strict';
import { faseOrde } from '../../site/natuurkunde/quantummechanicalab/model.js';

globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
const { wegverschil, maten, hoogteBij, oordeel } = await import('../../site/natuurkunde/quantummechanicalab/spleetgolven.js');

test('op een faseorde is het wegverschil een geheel aantal golflengtes', () => {
  for (const lambda of [400, 500, 700]) for (const d of [.3, .5, 1]) for (const n of [0, 1, 2]) {
    const m = wegverschil(faseOrde(n, lambda, d, 2), { lambda, d, L: 2 });
    assert.ok(Math.abs(m - n) < 1e-3); assert.equal(oordeel(m), 'versterken elkaar'); assert.equal(oordeel(m + .5), 'doven elkaar uit');
  }
});
test('het gekozen punt in het beeld heeft hetzelfde wegverschil in golflengtes', () => {
  const p = { lambda: 500, d: .5, L: 2 }, M = maten(p);
  for (const m of [-1, -.5, 0, .5, 1]) { const y = hoogteBij(m, M, 480, 74); assert.ok(y !== null); assert.ok(Math.abs((Math.hypot(480, y + M.d / 2) - Math.hypot(480, y - M.d / 2)) / M.l - m) < 1e-6); }
  assert.equal(hoogteBij(9, M, 480, 74), null);
});
