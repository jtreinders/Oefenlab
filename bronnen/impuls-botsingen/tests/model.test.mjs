// Snelle modeltests voor Impuls en botsingen (zonder browser).
// Draaien: node --test bronnen/impuls-botsingen/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/impuls-botsingen/model.js';

const bijna = (a, b, tol, wat) => assert.ok(Math.abs(a - b) <= tol * Math.max(1e-9, Math.abs(b)) + 1e-9, `${wat}: ${a} ≠ ${b}`);

test('botsingen: impuls altijd behouden, energie alleen bij e = 1', () => {
  for (const [m1, v1, m2, v2] of [[1, 2, 1, 0], [1, 2, 3, 0], [2, 1, 1, -2], [0.5, 3, 4, 1]]) {
    for (const e of [0, 0.5, 1]) {
      const i = M.botsInfo(m1, v1, m2, v2, e);
      bijna(i.pNa, i.pVoor, 1e-9, 'impuls');
      if (e === 1) bijna(i.ENa, i.EVoor, 1e-9, 'energie elastisch'); else assert.ok(i.ENa < i.EVoor, 'energieverlies');
      if (e === 0) bijna(i.u1, i.u2, 1e-9, 'samen verder');
    }
  }
  const g = M.botsing(1, 2, 1, 0, 1); bijna(g.u1, 0, 1, 'stop shot'); bijna(g.u2, 2, 1e-9, 'snelheid doorgegeven');
});

test('slinger, stoot en schuine botsing', () => {
  const s = M.slinger(0.010, 2, 300); bijna(s.u, 3 / 2.01, 1e-9, 'u'); bijna(s.h, s.u ** 2 / (2 * 9.81), 1e-9, 'h');
  const st = M.stoot(0.5, 10, 6, 0.01); bijna(st.dp, 8, 1e-9, 'Δp terugkaatsen'); bijna(st.Fgem, 800, 1e-9, 'F gem');
  bijna(2 * st.Fmax * 0.01 / Math.PI, st.dp, 1e-9, 'oppervlakte halve sinus');
  const c = M.schuin(3, 0.5); bijna(c.v1 ** 2 + c.v2 ** 2, 9, 1e-9, 'energie'); bijna(c.r1 - c.r2, Math.PI / 2, 1e-9, '90 graden');
  bijna(M.afduw(1, 2, 4), -0.5, 1e-9, 'afduwen');
});

test('alle vraaggenerators geven geldige vragen', () => {
  for (let seed = 1; seed <= 80; seed++) for (const L of M.LEVELS) {
    M.zetSeed(seed * 13 + L.id);
    const q = M.maakVraag(L.id, seed % 6, []);
    assert.ok(q.ask && q.big && q.steps.length && q.scene && q.naScene, q.gen);
    for (const s of q.steps) {
      if (s.t === 'num') assert.ok(Number.isFinite(s.ans) && (s.tol ?? 0.03) < 0.2, `${q.gen}: ${s.titel}`);
      else { assert.ok(s.opties.length >= 2 && s.goed >= 0, `${q.gen}: ${s.titel}`); assert.equal(new Set(s.opties).size, s.opties.length, `${q.gen}: dubbele opties`); }
    }
  }
  M.zetSeed(null);
});
