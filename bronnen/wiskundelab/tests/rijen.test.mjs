/* Rijen en sommen: telt elke rij term voor term na en rekent de voorbeelden in de hulpteksten na.
   Draai: node --test bronnen/wiskundelab/tests/rijen.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { laadLab } from './oefenen.test.mjs';
import { keur } from '../../tests/animatie-keuring.mjs';
const { LAB, W } = laadLab('rijen');
const bijna = (a, b, e, t) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${t}: ${a} ≠ ${b}`);
test('elk antwoord klopt als je de rij term voor term natelt', () => {
  let n = 0; for (const L of LAB.LEVELS) for (let k = 0; k < 150; k++) { const v = L.maak(); if (!v.na) continue; const [f, a, b, u] = v.na; let s = 0; for (let i = a; i <= b; i++) s += f(i); bijna(s, u, 1e-9, v.res);
    const g = v.steps.filter(x => x.type === 'getal').at(-1); assert.ok(g.velden.some(x => Math.abs(x.a - u) < 1e-9), `laatste antwoord hoort ${u} te zijn: ${v.res}`); n++; }
  assert.ok(n > 1400);
});
test('hulpteksten: elke animatie is in orde en elk voorbeeld klopt', () => {
  const A = W.UitlegHulp.animaties, X = vm.runInContext('RIJANIM', W), ids = LAB.WALKS.flatMap(w => w.s.map(s => s.id)), tekst = JSON.stringify(LAB.HULP);
  assert.deepEqual(Object.keys(LAB.HULP).filter(k => k !== 'vervolg').sort(), [...ids].sort());
  for (const [k, a] of Object.entries(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(tekst.includes(`data-uh-anim=\\"${k}\\"`), k); }
  assert.equal(X.stoel(5), 112); X.estafette.slice(1).forEach((v, i) => assert.equal(v, 2 * X.estafette[i] + 1)); X.takken.forEach((v, i) => assert.equal(v, 3 ** i));
  assert.equal(X.paren.h.reduce((a, b) => a + b, 0), X.paren.som); assert.equal(X.band.reduce((a, b) => a + b, 0), 24); assert.deepEqual([1, 2, 3, 4].map(X.lagen), [1, 5, 14, 30]);
  assert.deepEqual([...X.bak], [4, 12, 16, 18, 19]); assert.equal(X.web.f(X.web.E), X.web.E); bijna(X.groei[3], 133.1, 1e-9, 'sneeuwbal');
  for (const n of [2, 3, 4, 9]) { let s = 0, d = 0; for (let k = 1; k <= n; k++) { s += k; d += k ** 3; } assert.equal(d, s * s); }
});
