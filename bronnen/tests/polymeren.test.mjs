// Tests voor het model van Polymeren (site/scheikunde/polymeren/model.js)
// Draaien: node --test bronnen/tests/polymeren.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/polymeren/model.js';
import * as T from '../../site/scheikunde/polymeren/tekening.js';
import * as N from '../../site/scheikunde/naamgeving/model.js';

const zaad = x => () => (x = (x * 16807) % 2147483647) / 2147483647;
/* valentie in een rij: elk C-atoom vier bindingen, N drie, O twee (inclusief de automatisch getekende H) */
function valentieOk(r) {
  const V = {C: 4, N: 3, O: 2};
  return r.units.every((u, i) => {
    if (u.t === 'label') return true;
    const links = i > 0 ? (u.b ?? 1) : r.openL ? 1 : 0, rechts = i < r.units.length - 1 ? (r.units[i + 1].b ?? 1) : r.openR ? 1 : 0;
    const groepen = (u.up ? (u.up === 'O' ? 2 : 1) : 0) + (u.down ? (u.down === 'O' ? 2 : 1) : 0);
    return links + rechts + groepen <= V[u.t];
  });
}

test('verestering: namen en vergelijking', () => {
  const v = M.verestering(2, 2);
  assert.equal(v.zuur, 'ethaanzuur'); assert.equal(v.alkanol, 'ethanol'); assert.equal(v.ester, 'ethylethanoaat');
  assert.equal(v.vgl, 'CH₃–COOH + HO–CH₂–CH₃ → CH₃–COO–CH₂–CH₃ + H₂O');
  assert.equal(M.verestering(4, 1).ester, 'methylbutanoaat');
  assert.equal(M.verestering(1, 3).vgl, 'HCOOH + HO–CH₂–CH₂–CH₃ → HCOO–CH₂–CH₂–CH₃ + H₂O');
  // massabehoud: zuur + alkanol = ester + water
  const tel = f => { const t = {}; for (const [, e, n] of f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)) t[e] = (t[e] || 0) + (n ? +[...n].map(c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') : 1); return t; };
  for (let n = 1; n <= 5; n++) for (let k = 1; k <= 4; k++) {
    const x = M.verestering(n, k), a = tel(x.formule.zuur), b = tel(x.formule.alkanol), c = tel(x.formule.ester);
    for (const e of ['C', 'H', 'O']) assert.equal((a[e] || 0) + (b[e] || 0), (c[e] || 0) + (e === 'H' ? 2 : e === 'O' ? 1 : 0), `${x.ester} ${e}`);
  }
});

test('monomeernamen uit de naamgevingsmotor', () => {
  assert.deepEqual(M.DIOLEN.map(x => x.naam), ['ethaan-1,2-diol', 'propaan-1,3-diol', 'butaan-1,4-diol']);
  assert.deepEqual(M.DIAMINES.map(x => x.naam), ['ethaan-1,2-diamine', 'hexaan-1,6-diamine']);
  assert.deepEqual(M.DIZUREN.slice(0, 3).map(x => x.naam), ['ethaandizuur', 'butaandizuur', 'hexaandizuur']);
  assert.deepEqual(M.EEN.map(x => x.naam), ['2-hydroxypropaanzuur', '6-aminohexaanzuur', 'aminoethaanzuur']);
});

test('alle rijen kloppen met de valentie en zijn te tekenen', () => {
  const rijen = [];
  // de eerste afleider (dubbele binding blijft staan) is met opzet onmogelijk: vijf bindingen
  for (const m of M.ADDITIE) { rijen.push(M.monomeerRij(m), M.herhaalRij(m), M.stukjeAdditie(m), ...M.afleidersAdditie(m).slice(1).map(x => x.rij)); assert.match(T.teken([[{rij: M.afleidersAdditie(m)[0].rij}]]), /^<svg/); }
  for (const a of [...M.DIOLEN, ...M.DIAMINES]) for (const b of M.DIZUREN) rijen.push(M.monomeerRijC(a), M.monomeerRijC(b), M.herhaalRijC(a, b), M.stukjeC(a, b));
  for (const a of M.EEN) rijen.push(M.monomeerRijC(a), M.herhaalRijC(a, null), M.stukjeC(a, null));
  for (let n = 1; n <= 5; n++) for (let k = 1; k <= 4; k++) rijen.push(M.zuurRij(n), M.alkanolRij(k), M.esterRij(n, k));
  rijen.push(M.peptideRij(['Gly', 'Ala', 'Ser']));
  for (const r of rijen) { assert.ok(valentieOk(r), JSON.stringify(r)); assert.match(T.teken([[{rij: r}]]), /^<svg/); }
});

test('polymeersoort en water', () => {
  const pe = M.polymeerC(M.DIOLEN[0], M.DIZUREN[1]); assert.equal(pe.type, 'polyester'); assert.equal(pe.water, 2);
  const ny = M.polymeerC(M.DIAMINES[1], M.DIZUREN[2]); assert.equal(ny.type, 'polyamide'); assert.equal(ny.bekend, 'nylon-6,6');
  assert.equal(M.polymeerC(M.EEN[0], null).type, 'polyester'); assert.equal(M.polymeerC(M.EEN[0], null).water, 1);
  assert.equal(M.polymeerC(M.EEN[1], null).type, 'polyamide');
});

test('generatoren: juiste antwoord staat altijd tussen de opties', () => {
  M.zetRandom(zaad(5));
  for (let i = 0; i < 200; i++) {
    const h = M.genHydrolyse(); assert.ok(h.opties.includes(h.goed)); assert.equal(new Set(h.opties).size, h.opties.length);
    const c = M.genCondensatie(), a = M.afleidersCondensatie(c); assert.ok(a.opties.includes(a.goed)); assert.equal(new Set(a.opties).size, a.opties.length);
    const v = M.genVerestering(); assert.ok(N.controleerNaam(v.ester, v.r).goed);
    const p = M.genPeptide(); assert.equal(p.bindingen, p.lengte - 1);
    const s = M.genSoort(); assert.ok(['additie', 'condensatie'].includes(s.soort));
  }
  M.zetRandom(Math.random);
});
