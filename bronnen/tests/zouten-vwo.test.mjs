// Tests voor het model van Zouten havo/vwo (node --test)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/zouten/vwo-model.js';

const dicht = (a, b, d = 0.01) => assert.ok(Math.abs(a - b) <= d, `${a} ≠ ${b}`);

test('molaire massa van zouten en hydraten (BINAS)', () => {
  dicht(M.molmassa('CuSO4·5H2O'), 249.71);
  dicht(M.molmassa('Na2CO3·10H2O'), 286.19);
  dicht(M.molmassa('Ca3(PO4)2'), 310.18);
  dicht(M.molmassa('NaCl'), 58.44);
});

test('hydraten: naam, formule en oplosvergelijking', () => {
  const cu = M.HYDRATEN[0];
  assert.equal(M.hFormule(cu), 'CuSO₄·5H₂O');
  assert.equal(M.hNaam(cu), 'kopersulfaat-5-water');
  assert.equal(M.hNaamGrieks(cu), 'kopersulfaatpentahydraat');
  assert.equal(M.hOplos(M.HYDRATEN[1]), 'Na₂CO₃·10H₂O(s) → 2 Na⁺(aq) + CO₃²⁻(aq) + 10 H₂O(l)');
});

test('kristalwater: uit massa vóór en na komt x terug', () => {
  for (let i = 0; i < 300; i++) { const k = M.genKristalwater(); assert.equal(Math.round(k.x), k.h.w, M.hFormule(k.h)); assert.ok(Math.abs(k.x - k.h.w) < 0.15); }
});

test('ionconcentratie volgt de verhouding in de formule', () => {
  for (let i = 0; i < 200; i++) {
    const r = M.genConcentratie();
    dicht(r.cIon, r.cz * (r.welk === 'pos' ? r.a : r.b), 1e-9);
    assert.equal(M.Z.oplosbaarheid(r.p, r.n), 'g');
  }
});

test('neerslag: beperkend ion bepaalt de hoeveelheid, overmaat klopt', () => {
  for (let i = 0; i < 300; i++) {
    const n = M.genNeerslag();
    assert.notEqual(M.Z.oplosbaarheid(n.ns.p, n.ns.n), 'g', 'moet slecht oplosbaar zijn');
    dicht(n.nZout, Math.min(n.nPos / n.a, n.nNeg / n.b), 1e-9);
    const restPos = n.nPos - n.nZout * n.a, restNeg = n.nNeg - n.nZout * n.b;
    assert.ok(restPos > -1e-9 && restNeg > -1e-9);
    assert.ok(Math.min(restPos, restNeg) < 1e-9, 'één ion moet op zijn');
    dicht(n.over.mmol, Math.max(restPos, restNeg), 1e-9);
  }
});
