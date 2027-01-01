// Tests voor het rekenmodel van Energie bij reacties (site/scheikunde/energie/model.js)
// Draaien: node --test bronnen/tests/energie.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/energie/model.js';

const zaad = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const dichtbij = (a, b, rel = 0.005) => assert.ok(Math.abs(a - b) <= Math.abs(b) * rel, `${a} ≉ ${b}`);
const per = id => M.reactiewarmte(M.reactie(id)).perMol;

test('reactiewarmten kloppen met bekende waarden (J per mol)', () => {
  dichtbij(per('methaan'), -8.90e5);      // verbrandingswarmte methaan
  dichtbij(per('propaan'), -22.2e5);
  dichtbij(per('ethanol'), -13.67e5);
  dichtbij(per('h2s'), -5.18e5);          // 2 H₂S + 3 O₂ → 2 SO₂ + 2 H₂O(g)
  dichtbij(per('fotosynthese'), 28.16e5);   // Binas 7e tabel 56: verbrandingswarmte glucose −28,16 × 10⁵
  dichtbij(per('elektrolyse'), 2.86e5);
  dichtbij(per('kalk'), 1.795e5);            // met de Binas-waarden: −6,35 − 3,935 + 12,08
  dichtbij(per('octaan'), -54.7e5);
});

test('exotherm en endotherm: teken van ΔE, en omgekeerde reactie heeft tegengesteld teken', () => {
  assert.ok(per('methaan') < 0 && per('kalk') > 0);
  dichtbij(M.reactiewarmte(M.reactie('fotosynthese')).totaal, -M.reactiewarmte(M.reactie('glucose')).totaal, 1e-12);
});

test('water als gas geeft minder warmte dan water als vloeistof', () => {
  const l = M.reactiewarmte(M.metWater(M.reactie('methaan'), 'l')).perMol, g = M.reactiewarmte(M.metWater(M.reactie('methaan'), 'g')).perMol;
  dichtbij(g - l, 2 * 0.44e5, 1e-9);
});

test('specifieke CO₂-emissie: methaan 49 g/MJ, ethanol hoger dan methaan', () => {
  dichtbij(M.specifiekeCO2(M.reactie('methaan')), 44.01 / 0.8905, 1e-6);
  assert.ok(Math.round(M.specifiekeCO2(M.reactie('methaan'))) === 49);
  assert.ok(M.specifiekeCO2(M.reactie('ethanol')) > M.specifiekeCO2(M.reactie('methaan')));
});

test('hbo/wo: kalk branden wordt vanzelf boven ongeveer 1100 K', () => {
  const k = M.reactie('kalk'), dH = M.reactiewarmte(k).totaal, dS = M.entropie(k);
  assert.ok(dS > 0); const T = dH / dS; assert.ok(T > 1050 && T < 1200, String(T));
  assert.ok(M.gibbs(k, 298) > 0 && M.gibbs(k, 1300) < 0);
});

test('wet van Hess: de deelreacties tellen op tot de waarde uit vormingswarmten', () => {
  const rng = zaad(3), viaEf = {'C(s) + ½ O₂(g) → CO(g)': M.STOFFEN.co.Ef, 'H₂O(l) → H₂O(g)': M.STOFFEN.h2o_g.Ef - M.STOFFEN.h2o_l.Ef,
    'C₂H₄(g) + H₂(g) → C₂H₆(g)': per('etheen'), '2 NO(g) + O₂(g) → 2 NO₂(g)': 2 * (M.STOFFEN.no2.Ef - M.STOFFEN.no.Ef)};
  for (const h of M.HESS) { const g = M.genHess(() => M.HESS.indexOf(h) / M.HESS.length + 1e-9); dichtbij(g.antwoord, viaEf[h.doel], 0.01); }
  void rng;
});

test('getallen lezen en schrijven', () => {
  assert.equal(M.leesGetal('−8,90e5'), -8.90e5);
  assert.equal(M.leesGetal('-8,90 × 10^5'), -8.90e5);
  assert.equal(M.leesGetal('-8,90·10⁵'), -8.90e5);
  assert.equal(M.fmt5(-8.90e5), '−8,90 × 10⁵');
  assert.equal(M.fmt5(2.86e5), '+2,86 × 10⁵');
  assert.equal(M.fmt5(-22.2e5), '−22,2 × 10⁵');
});

test('generatoren geven eindige, consistente antwoorden', () => {
  const rng = zaad(11);
  for (let i = 0; i < 300; i++) {
    const r = M.genReactiewarmte(rng); dichtbij(r.perMol * r.coef, r.producten - r.beginstoffen, 1e-9);
    const v = M.genVormingswarmte(rng), b = v.rx.links.find(([s]) => s === v.rx.per)[1];
    dichtbij(M.som(v.rx.rechts) / b - v.Ef, v.verbranding, 1e-9);
    const c = M.genCO2(rng); dichtbij(c.antwoord, c.molCO2 * 44.01 / (Math.abs(c.verbranding) / 1e6), 1e-9);
    const k = M.genCalorimeter(rng); dichtbij(k.antwoord, -4.18e3 * k.mw / 1000 * (k.T1 - k.T0) / (k.m / k.k.M), 1e-9);
    assert.equal(k.T1 > k.T0, k.k.exo, 'temperatuur stijgt alleen bij exotherm');
    dichtbij(k.antwoord, k.k.dE, 0.08);   // de afgeronde meting ligt dicht bij de tabelwaarde
    const e = M.genRendement(rng); assert.ok(Number.isFinite(e.antwoord) && e.antwoord > 0);
    if (e.vorm === 'eta') assert.ok(e.antwoord > 30 && e.antwoord < 95);
    const d = M.genDiagram(rng); assert.ok(d.goed >= 0 && d.goed < d.opties.length);
    const gb = M.genGibbs(rng); dichtbij(gb.dG, gb.dH - gb.T * gb.dS, 1e-9);
  }
});

test('Toetslab-bank energie-bij-reacties: rekenantwoorden onafhankelijk nagerekend', async () => {
  const fs = await import('node:fs'), vm = await import('node:vm');
  let bank; const ctx = {TOETSLAB: {add: b => { bank = b; }}};
  vm.createContext(ctx); vm.runInContext(fs.readFileSync(new URL('../../site/toetslab/banken/energie-bij-reacties.vragen.js', import.meta.url), 'utf8'), ctx);
  const na = {
    en09: (M.STOFFEN.co2.Ef + 2 * M.STOFFEN.h2o_l.Ef - M.STOFFEN.ch4.Ef) / 1e5, en10: per('h2s') / 1e5,
    en11: (2 * M.STOFFEN.co2.Ef + 3 * M.STOFFEN.h2o_l.Ef + 13.67e5) / 1e5, en14: 44.01 / 0.890, en15: 3 * 44.01 / 2.22,
    en17: 4.18e3 * 0.1 * 6.0, en18: -4.18e3 * 0.1 * 10.6 / 0.100 / 1e4, en20: 95 / 250 * 100, en21: 80e6 / 0.38 / 8.90e5,
  };
  // sommen van vragen die met voeg_vragen_toe.py zijn toegevoegd
  const sommen = JSON.parse(fs.readFileSync(new URL('../toetslab/tests/nagerekend.json', import.meta.url), 'utf8'))['energie-bij-reacties'] || {};
  for (const [id, som] of Object.entries(sommen)) na[id] = new Function('return ' + som)();
  const getallen = bank.vragen.filter(q => q.type === 'getal');
  assert.equal(JSON.stringify(getallen.map(q => q.id).sort()), JSON.stringify(Object.keys(na).sort()));
  for (const q of getallen) assert.ok(Math.abs(q.a - na[q.id]) <= Math.abs(na[q.id]) * 0.005, `${q.id}: ${q.a} ≠ ${na[q.id]}`);
});
