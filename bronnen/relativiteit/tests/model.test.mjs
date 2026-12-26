// Snelle modeltests voor Relativiteit (zonder browser).
// Draaien: node --test bronnen/relativiteit/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/relativiteit/model.js';

const bijna = (a, b, tol, wat) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), `${wat}: ${a} ≠ ${b}`);

test('gammafactor', () => {
  bijna(M.gamma(0.6), 1.25, 1e-9, 'γ(0,6)'); bijna(M.betaUitGamma(1.25), 0.6, 1e-9, 'β uit γ');
  bijna(M.gammaMin1(30), 5.0e-15, 0.01, 'kleine snelheid');
});

test('lorentztransformatie zoals in figuur 15 van het boek (β = 0,5)', () => {
  const p = M.lorentz(1.9, 1.6, 0.5); bijna(p.x, 1.27, 0.01, 'x'); bijna(p.t, 0.75, 0.01, 't');
  const q = M.lorentz(0.6, 1.2, 0.5); assert.ok(Math.abs(q.x) < 1e-9); bijna(q.t, 1.04, 0.01, 't op de t\'-as');
  assert.ok(M.gelijktijdigVerschil(0.5, 2.5, 1.5, 0.5) < 0, 'rechts eerder voor B');
});

test('muonen: zonder tijdrek vrijwel niets, met tijdrek ongeveer 4 % (halveringstijd 1,5 μs)', () => {
  assert.ok(M.muonen(1e4, 0.98, { rel: false }).fractie < 1e-4);
  bijna(M.muonen(1e4, 0.98).fractie, 0.044, 0.02, 'met tijdrek');
});

test('energie: relativistisch ≈ klassiek bij kleine v, veel groter dichtbij c', () => {
  bijna(M.ekRel(1, 0.01), M.ekKlas(1, 0.01), 1e-3, 'kleine v');
  assert.ok(M.ekRel(1, 0.9) > 2 * M.ekKlas(1, 0.9));
  assert.ok(M.vRel(1, 1, 1e12) < M.c);
});

test('alle vraaggenerators geven geldige vragen', () => {
  for (let seed = 1; seed <= 80; seed++) for (const L of M.LEVELS) {
    M.zetSeed(seed * 17 + L.id); const q = M.maakVraag(L.id, seed % 6, []);
    assert.ok(q.ask && q.big && q.steps.length && q.scene && q.naScene, q.gen);
    for (const s of q.steps) {
      if (s.t === 'num') assert.ok(Number.isFinite(s.ans), `${q.gen}: ${s.titel}`);
      else { assert.ok(s.opties.length >= 2 && s.goed >= 0, `${q.gen}: ${s.titel}`); assert.equal(new Set(s.opties).size, s.opties.length, `${q.gen}: dubbel`); }
    }
  }
  M.zetSeed(null);
});
