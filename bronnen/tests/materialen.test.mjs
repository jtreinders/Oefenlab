// Tests voor het model van het lab Materialen (node --test)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/materialen/model.js';

test('elk materiaal hoort bij een bestaande klasse en heeft geldige waarden', () => {
  for (const m of M.MATERIALEN) {
    assert.ok(M.KLASSEN[m.klasse], m.id);
    assert.ok(m.rho > 0.5 && m.rho < 10 && m.E > 0.005 && m.E < 1000, m.id + ' past op de kaart');
  }
  assert.ok(M.MATERIALEN.filter(m => m.klasse === 'metaal').every(m => m.geleidt));
  assert.ok(M.MATERIALEN.filter(m => m.klasse === 'keramiek').every(m => m.bros && !m.geleidt));
});

test('mengregel: grenzen en tussenwaarden', () => {
  const v = M.vezel('glas'), m = M.matrix('epoxy');
  assert.equal(M.Elangs(v, m, 0), m.E); assert.equal(M.Elangs(v, m, 1), v.E);
  assert.ok(Math.abs(M.Elangs(v, m, 0.5) - 37.5) < 1e-9);
  assert.ok(Math.abs(M.rhoC(v, m, 0.4) - (0.4 * 2.55 + 0.6 * 1.2)) < 1e-9);
  assert.ok(M.Edwars(v, m, 0.5) < M.Elangs(v, m, 0.5), 'dwars slapper dan langs');
  assert.ok(Math.abs(M.fVoor(v, m, M.Elangs(v, m, 0.37)) - 0.37) < 1e-9);
});

test('composiet is stijver per gram dan metalen', () => {
  const c = M.mat('cfrp');
  for (const id of ['staal', 'aluminium', 'titaan']) assert.ok(M.specifiek(c) > M.specifiek(M.mat(id)), id);
});

test('elke toepassing heeft een goed antwoord en genoeg ongeschikte afleiders', () => {
  for (const t of M.TOEPASSINGEN) {
    assert.ok(M.MATERIALEN.some(t.eis), t.t);
    assert.ok(M.MATERIALEN.filter(m => !t.eis(m) && t.fout(m)).length >= 3, t.t + ': afleiders');
    for (const m of M.MATERIALEN.filter(t.eis)) assert.ok(!t.fout(m), t.t + ': goed antwoord mag geen afleider zijn');
  }
});
