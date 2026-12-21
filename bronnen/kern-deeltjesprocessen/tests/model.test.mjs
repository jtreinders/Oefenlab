// Snelle modeltests voor Kern- en deeltjesprocessen (zonder browser).
// Draaien: node --test bronnen/kern-deeltjesprocessen/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/kern-deeltjesprocessen/model.js';

const bijna = (a, b, tol, wat) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), `${wat}: ${a} ≠ ${b}`);

test('massadefect zoals in het boek (U-233 alfaverval ≈ 4,9 MeV)', () => {
  const d = M.massadefect(M.reactie('U233')); bijna(d.dm, 0.00528, 0.01, 'Δm'); bijna(d.MeV, 4.92, 0.01, 'E');
  bijna(M.massadefect(M.reactie('DT')).MeV, 17.6, 0.01, 'D-T fusie');
  bijna(M.massadefect(M.reactie('zon')).MeV, 26.7, 0.01, 'zon');
  assert.ok(M.massadefect(M.reactie('Na22')).dm > 0, 'bètaplus met 2 mₑ');
});

test('bindingsenergie U-235 ≈ 1784 MeV, 7,59 MeV per nucleon; top bij ijzer/nikkel', () => {
  const b = M.bindingsenergie('U-235'); bijna(b.Eb, 1783.9, 0.002, 'Eb'); bijna(b.perN, 7.59, 0.005, 'per nucleon');
  const top = M.CURVE.reduce((m, x) => x[1] > m[1] ? x : m); assert.ok(top[0] >= 56 && top[0] <= 62, top[2]);
});

test('behoudswetten: toegestane en verboden processen', () => {
  for (const p of M.PROCESSEN) assert.equal(M.behoud(p.L, p.R, { kern: p.kern }).ok, !p.verboden, p.id);
  assert.equal(M.behoud(['n'], ['e-', 'e+']).fout, 'baryongetal');
  assert.equal(M.behoud(['g'], ['e-', 'e+']).fout, 'impuls');
});

test('omkeren en kruisingssymmetrie: K-vangst ↔ bètaplus', () => {
  const kv = M.proces('kvangst'), [L, R] = M.kruis([kv.L, kv.R], 'e-');
  assert.deepEqual(L, ['p']); assert.deepEqual(R.slice().sort(), ['e+', 'n', 've'].sort());
  const [L2, R2] = M.omkeren([['n'], ['p', 'e-', 'vbe']]); assert.deepEqual(L2, ['p', 'e-', 'vbe']); assert.deepEqual(R2, ['n']);
});

test('quarks: proton, neutron, pion; twee quarks is niet kleurloos', () => {
  assert.equal(M.hadron(['u', 'u', 'd']).Q, 1); assert.equal(M.hadron(['u', 'u', 'd']).naam, 'proton');
  assert.equal(M.hadron(['u', 'd', 'd']).Q, 0); assert.equal(M.hadron(['u', 'ad']).soort, 'meson');
  assert.equal(M.hadron(['u', 'u']).kleurloos, false);
});

test('lorentzkracht: straal en draairichting', () => {
  bijna(M.straal(M.me, M.e, 1e7, 0.02), 2.843e-3, 0.002, 'r elektron');
  assert.equal(M.draairichting(M.e, 'in'), 'linksom'); assert.equal(M.draairichting(-M.e, 'in'), 'rechtsom');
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
