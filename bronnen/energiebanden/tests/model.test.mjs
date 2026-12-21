// Snelle modeltests voor Energiebanden en halfgeleiders (zonder browser).
// Draaien: node --test bronnen/energiebanden/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/energiebanden/model.js';

const bijna = (a, b, tol, wat) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), `${wat}: ${a} ≠ ${b}`);

test('fotonen, golflengte en band-gap', () => {
  bijna(M.fotonEV(620), 2.0, 0.01, '620 nm ≈ 2,0 eV');
  bijna(M.lambdaNm(1.10), 1127, 0.01, 'silicium tot ~1130 nm');
  bijna(M.fotonenPerSec(0.12, 630), 3.8e17, 0.02, 'ledlamp');
  const z = M.zonnecelFoton(1.9, 1.1); bijna(z.elek, 1.1, 1e-9, 'elektrisch'); bijna(z.warmte, 0.8, 1e-9, 'warmte');
  assert.equal(M.zonnecelFoton(1.0, 1.1).geabs, false);
});

test('NTC en LDR: meer warmte of licht geeft een kleinere weerstand', () => {
  bijna(M.ntcR(298.15), 1e4, 1e-9, 'R25'); assert.ok(M.ntcR(330) < M.ntcR(290));
  assert.ok(M.ldrR(1000) < M.ldrR(10)); assert.ok(M.dragers(0.72) > M.dragers(1.1) && M.dragers(1.1) > M.dragers(5.5));
});

test('banden: meer atomen meer niveaus, dichter bij elkaar bredere banden', () => {
  assert.equal(M.banden(7, 0.7).b1.length, 7);
  assert.ok(M.banden(10, 0.4).w1 > M.banden(10, 0.9).w1);
  assert.ok(M.banden(10, 0.9).gap > 0 && M.banden(10, 0.3).gap < 0, 'overlap bij kleine afstand');
});

test('gestapelde zonnecel: grootste gap bovenaan is het best', () => {
  const T = id => M.TANDEM.find(t => t.id === id);
  const goed = M.stapel(['ZnSe', 'CdTe', 'Si'].map(T), M.FOTONEN_ZON).rendement, fout = M.stapel(['Si', 'CdTe', 'ZnSe'].map(T), M.FOTONEN_ZON).rendement;
  assert.ok(goed > fout);
});

test('zonnebrand: alleen TiO2 absorbeert uv-B en geen zichtbaar licht', () => {
  const ok = M.ZONNEBRAND.filter(s => { const l = M.lambdaNm(s.gap); return l >= 320 && l < 380; });
  assert.deepEqual(ok.map(s => s.f), ['TiO₂']);
});

test('Planck-practicum geeft h binnen 3 %', () => {
  const pts = M.ledMeting().map(d => [d.f, d.U]); bijna(M.lijnDoorOorsprong(pts) * M.e, M.h, 0.03, 'h');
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
