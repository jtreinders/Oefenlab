// Tests voor het model van Organische reacties (site/scheikunde/organische-reacties/model.js)
// Draaien: node --test bronnen/tests/organische-reacties.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/organische-reacties/model.js';
import * as N from '../../site/scheikunde/naamgeving/model.js';

const zaad = x => () => (x = (x * 16807) % 2147483647) / 2147483647;
const namen = r => r.producten.map(M.naam);
/* atomen tellen in een formule zoals C₃H₇Cl */
const tel = f => { const t = {}; for (const [, e, n] of f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)) t[e] = (t[e] || 0) + (n ? +[...n].map(c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') : 1); return t; };
const som = (...fs) => { const t = {}; for (const [k, f] of fs) for (const [e, n] of Object.entries(tel(f))) t[e] = (t[e] || 0) + k * n; return t; };

test('substitutie', () => {
  assert.deepEqual(namen(M.substitutie(M.alkaan(3), 'Cl')), ['1-chloorpropaan', '2-chloorpropaan']);
  assert.deepEqual(namen(M.substitutie(M.alkaan(2), 'Br')), ['broomethaan']);
  assert.equal(M.substitutie(M.alkaan(5), 'Cl').producten.length, 3);
});
test('additie', () => {
  assert.deepEqual(namen(M.additie(M.alkeen(2, 1), 'Br2')), ['1,2-dibroomethaan']);
  assert.deepEqual(namen(M.additie(M.alkeen(3, 1), 'H2O')).sort(), ['propaan-1-ol', 'propaan-2-ol']);
  assert.deepEqual(namen(M.additie(M.alkeen(4, 2), 'HCl')), ['2-chloorbutaan']);
  assert.deepEqual(namen(M.additie(M.alkeen(4, 1), 'H2')), ['butaan']);
});
test('eliminatie, kraken en oxidatie', () => {
  assert.deepEqual(namen(M.eliminatie(M.alkanol(4, 2))).sort(), ['but-1-een', 'but-2-een']);
  assert.deepEqual(namen(M.eliminatie(M.alkanol(2, 1))), ['etheen']);
  assert.deepEqual(namen(M.kraken(10, 3)), ['heptaan', 'propeen']);
  assert.deepEqual(namen(M.oxidatie(M.alkanol(3, 1))), ['propanal', 'propaanzuur']);
  assert.deepEqual(namen(M.oxidatie(M.alkanol(3, 2))), ['propanon']);
  assert.equal(M.oxidatie(M.alkanol(4, 2, [{p: 2, g: 'me'}])).producten.length, 0);
});
test('verbranding: kloppend en met de kleinste gehele getallen', () => {
  assert.equal(M.verbranding(M.alkaan(3)).vgl, 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O');
  assert.equal(M.verbranding(M.alkaan(8)).vgl, '2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O');
  assert.equal(M.verbranding(M.alkanol(2, 1)).vgl, 'C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O');
  for (const s of [...[1, 2, 3, 4, 5, 6, 7, 8].map(n => M.alkaan(n)), M.alkeen(3, 1), M.alkanol(4, 1)]) for (const vol of [true, false]) {
    const r = M.verbranding(s, vol), f = M.formule(s);
    const L = som([r.a, f], [r.b, 'O₂']), R2 = som([r.c, vol ? 'CO₂' : 'CO'], [r.d, 'H₂O']);
    assert.deepEqual(L, R2, r.vgl);
  }
});
test('massabehoud bij substitutie, additie, eliminatie en kraken', () => {
  M.zetRandom(zaad(3));
  for (let i = 0; i < 150; i++) {
    for (const r of [M.genSubstitutie(), M.genAdditie(), M.genEliminatie(), M.genKraken()]) {
      const L = som([1, M.formule(r.start)], ...(r.reagens ? [[1, r.reagens]] : []));
      for (const p of (r.type === 'kraken' ? [r.producten] : r.producten.map(x => [x]))) {
        const R2 = som(...p.map(x => [1, M.formule(x)]), ...(r.bij ? [[1, r.bij]] : []));
        assert.deepEqual(L, R2, `${r.type}: ${M.vergelijking(r)}`);
      }
      for (const p of r.producten) assert.ok(N.benoem(p).ok);
    }
  }
  M.zetRandom(Math.random);
});
