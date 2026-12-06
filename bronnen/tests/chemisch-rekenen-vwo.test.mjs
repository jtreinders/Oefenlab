// Tests voor het model van Chemisch rekenen havo/vwo (site/scheikunde/chemisch-rekenlab/vwo-model.js)
// Draaien: node --test bronnen/tests/chemisch-rekenen-vwo.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/chemisch-rekenlab/vwo-model.js';

const zaad = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const dichtbij = (a, b, rel = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * rel, `${a} ≉ ${b}`);

test('molaire massa’s zoals in de tabellen', () => {
  const mm = id => M.molmassa(M.stof(id));
  dichtbij(mm('h2o'), 18.016); dichtbij(mm('ch4'), 16.042); dichtbij(mm('ethanol'), 46.068); dichtbij(mm('azijnzuur'), 60.052);
  dichtbij(mm('octaan'), 114.224); dichtbij(mm('glucose'), 180.156); dichtbij(mm('nacl'), 58.44); dichtbij(mm('caco3'), 100.09);
});

test('alle reactievergelijkingen kloppen', () => {
  for (const r of M.REACTIES) assert.ok(M.klopt(r), r.id);
});

test('voorbeelden uit de leerstof', () => {
  dichtbij(10.0 / M.molmassa(M.stof('ch4')), 0.6234);                                   // 10,0 g methaan
  const e = M.omrekenen(M.stof('ethanol'), 'n', 2.0); dichtbij(e.V * 1000, 115.2, 2e-3);  // 2,0 mol ethanol ≈ 1,2·10² mL
  dichtbij(23.5 / M.molmassa(M.stof('azijnzuur')) / 0.500, 0.7826);                     // azijnzuur 0,783 M
  const o2 = M.doorrekenen(M.reactie('octaan'), 'octaan', 1000).find(x => x.id === 'o2'); dichtbij(o2.m, 3502, 2e-3);  // 3,50 kg O₂
});

test('behoud van massa in elke doorgerekende reactie', () => {
  for (const r of M.REACTIES) {
    const uit = M.doorrekenen(r, r.links[0][1], 100), som = kant => uit.filter(x => kant.some(k => k[1] === x.id)).reduce((t, x) => t + x.m, 0);
    dichtbij(som(r.links), som(r.rechts), 2e-3);   // atoommassa’s met vier cijfers: klein verschil mag
  }
});

test('overmaat en ondermaat', () => {
  const o = M.overmaat(M.reactie('nh3'), 100000, 50000);   // 100,0 kg N₂ en 50,0 kg H₂
  assert.equal(o.beperkend, 'n2'); assert.equal(o.over, 'h2');
  dichtbij(o.producten[0].m, 121.6e3, 2e-3); dichtbij(o.mOver, 28.42e3, 2e-3);
  for (let s = 1; s < 150; s++) {
    const g = M.genOvermaat(zaad(s)), [[ca, a], [cb, b]] = g.r.links, na = g.mA.v / M.molmassa(M.stof(a)), nb = g.mB.v / M.molmassa(M.stof(b));
    assert.equal(g.o.beperkend, na / ca <= nb / cb ? a : b); assert.ok(g.o.nOver > 0);
  }
});

test('significante cijfers tellen', () => {
  const t = {'0,002 30': 3, '50': 2, '50,0': 3, '50,00': 4, '2,30·10⁻³': 3, '6,02·10²³': 3, '4,8e24': 2, '1,000': 4, '0,050': 2, '120,5': 4, '3,0·10⁵': 2, '250': 3};
  for (const [w, n] of Object.entries(t)) assert.equal(M.sigCijfers(w), n, w);
});

test('afronden en notatie', () => {
  assert.equal(M.sig(0.6234, 3), '0,623'); assert.equal(M.sig(115.17, 2), '1,2·10²'); assert.equal(M.sig(4.816e24, 2), '4,8·10²⁴');
  assert.equal(M.sig(16.786, 3), '16,8'); assert.equal(M.sig(1503, 2), '1,5·10³'); assert.equal(M.sig(0.00054, 2), '5,4·10⁻⁴'); assert.equal(M.sig(1, 2), '1,0');
  for (const s of ['4,8·10²⁴', '4,8e24', '4,8 x 10^24', '4,8 × 10^24', '4.8E24']) dichtbij(M.leesGetal(s), 4.8e24, 1e-12);
});

test('nakijken: binnen 1 % of goed afgerond op het aantal gegeven cijfers', () => {
  assert.ok(M.klopt1('1,2·10²', 115.17)); assert.ok(M.klopt1('115', 115.17)); assert.ok(!M.klopt1('120', 115.17));
  assert.ok(M.klopt1('0,43', 0.4338)); assert.ok(!M.klopt1('0,5', 0.4338)); assert.ok(!M.klopt1('abc', 1));
});

test('route door het rekenschema', () => {
  assert.deepEqual(M.route('V', 'N'), ['V', 'm', 'n', 'N']); assert.deepEqual(M.route('N', 'm'), ['N', 'n', 'm']);
  assert.deepEqual(M.route('c', 'm'), ['c', 'n', 'm']); assert.deepEqual(M.route('V', 'c'), ['V', 'm', 'n', 'c']);
});

test('generatoren: antwoorden kloppen met een onafhankelijke berekening', () => {
  for (let s = 1; s < 200; s++) {
    const a = M.genMassaMol(zaad(s)), Ma = M.molmassa(a.s);
    dichtbij(a.antwoord, a.richting === 'm→n' ? a.m.v / Ma : a.n.v * Ma, 1e-9);
    const d = M.genDichtheid(zaad(s)), rho = d.s.fase === 'g' ? d.s.rho : d.s.rho / 1000;
    dichtbij(d.antwoord, d.richting === 'V→n' ? d.V.v * rho / M.molmassa(d.s) : d.n.v * M.molmassa(d.s) / rho, 1e-9);
    assert.ok(d.sf <= M.rhoSf(d.s));
    const r = M.genReactie(zaad(s)), cG = M.coef(r.r, r.gegeven), cV = M.coef(r.r, r.gevraagd);
    dichtbij(r.antwoord, r.m.v / M.molmassa(M.stof(r.gegeven)) * cV / cG * M.molmassa(M.stof(r.gevraagd)), 1e-9);
    const g = M.genGehalte(zaad(s)); assert.ok(g.antwoord > 0 && Number.isFinite(g.antwoord));
    if (g.type === 'massa%') dichtbij(g.antwoord, g.mStof.v / g.mMeng.v * 100, 1e-9);
    if (g.type === 'ppm') dichtbij(g.antwoord, g.mStof.v / g.mMeng.v, 1e-9);             // mg per kg = ppm
    if (g.type === 'ppb') dichtbij(g.antwoord, g.mStof.v / g.mMeng.v, 1e-9);             // µg per kg = ppb
    const sg = M.genSig(zaad(s));
    if (sg.type === 'keer') { assert.equal(M.sigCijfers(sg.antwoord), sg.sf); dichtbij(sg.waarde, sg.x, 5 * 10 ** (1 - sg.sf)); }
    if (sg.type === 'plus') assert.equal(Math.max(0, M.decimalen(sg.antwoord)), sg.d);
    const gw = M.genGaswet(zaad(s)); if (gw.richting === 'n→V') dichtbij(gw.antwoord, gw.n.v * 8.314 * gw.T.v / gw.p.v * 1000, 1e-9);
    const re = M.genRendement(zaad(s)); assert.ok(re.antwoord > 50 && re.antwoord < 100);
  }
});
