// Tests voor het rekenmodel van Chemisch evenwicht (site/scheikunde/evenwicht/model.js)
// Draaien: node --test bronnen/tests/evenwicht.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/evenwicht/model.js';

const zaad = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const dichtbij = (a, b, rel = 0.01) => assert.ok(Math.abs(a - b) <= Math.abs(b) * rel, `${a} ≉ ${b}`);

test('K uit de tabelwaarden: NO₂/N₂O₄ bij 25 °C ≈ 167 L/mol, HI bij 698 K = 54', () => {
  dichtbij(M.K(M.REACTIES.no2, 298.15), 167.3, 0.01);
  dichtbij(M.K(M.REACTIES.hi, 698.15), 54, 1e-9);
  assert.equal(M.K(M.REACTIES.fescn), 300);
});

test("van 't Hoff: exotherm → K kleiner bij hogere temperatuur", () => {
  const r = M.REACTIES.no2;
  assert.ok(M.K(r, M.kelvin(100)) < M.K(r, M.kelvin(50)));
  assert.ok(M.K(M.REACTIES.hi, M.kelvin(500)) < M.K(M.REACTIES.hi, M.kelvin(350)));
});

test('evenwicht(): Q = K, en atomen blijven behouden', () => {
  for (const id of ['no2', 'hi', 'fescn']) {
    const r = M.REACTIES[id], T = r.T ? M.kelvin(r.T.start) : r.Tref;
    const ev = M.evenwicht(r, {...r.start}, r.V0, T);
    dichtbij(M.Q(r, ev, r.V0), M.K(r, T), 1e-6);
  }
  const ev = M.evenwicht(M.REACTIES.no2, {no2: 30, n2o4: 0}, 1, M.kelvin(50));
  dichtbij(ev.no2 + 2 * ev.n2o4, 30, 1e-9);
});

test('van links of van rechts: hetzelfde evenwicht', () => {
  const r = M.REACTIES.hi, T = 698.15;
  const a = M.evenwicht(r, {h2: 20, i2: 20, hi: 0}, 1, T), b = M.evenwicht(r, {h2: 0, i2: 0, hi: 40}, 1, T);
  dichtbij(a.hi, b.hi, 1e-6);
});

test('simulatie: het gemiddelde ligt dicht bij het berekende evenwicht en heen ≈ terug', () => {
  for (const id of ['no2', 'hi', 'fescn']) {
    const s = new M.Sim(id, {}, zaad(7)), r = s.r;
    const ev = M.evenwicht(r, {...r.start}, s.V, s.T), soort = r.rechts[0][0];
    let som = 0, n = 0, h = 0, t = 0;
    for (let i = 0; i < 12000; i++) { const e = s.stap(0.05); if (s.t > 40) { som += s.a[soort]; n++; h += e.heen; t += e.terug; } }
    const gem = som / n;
    assert.ok(Math.abs(gem - ev[soort]) < Math.max(1.5, ev[soort] * 0.12), `${id}: gemiddeld ${gem.toFixed(2)}, verwacht ${ev[soort].toFixed(2)}`);
    assert.ok(Math.abs(h - t) <= 3, `${id}: heen ${h}, terug ${t}`);
    for (const v of Object.values(s.a)) assert.ok(v >= 0);
  }
});

test('richting(): Q < K → rechts, Q > K → links', () => {
  assert.equal(M.richting(1, 10), 'rechts');
  assert.equal(M.richting(10, 1), 'links');
  assert.equal(M.richting(5, 5), 'geen');
});

test('Le Chatelier: de antwoorden bij de verstoringen kloppen met Q en K', () => {
  for (const [id, lijst] of Object.entries(M.VERSTORINGEN)) {
    const r = M.REACTIES[id], T0 = r.T ? M.kelvin(r.T.start) : r.Tref;
    const ev = M.evenwicht(r, {...r.start}, r.V0, T0);
    for (const v of lijst) {
      let a = {...ev}, V = r.V0, T = T0;
      if (v.soort === 'conc') a[v.stof] = Math.max(0, a[v.stof] + v.d);
      if (v.soort === 'volume') V = v.V;
      if (v.soort === 'temp') T = T0 + v.dT;
      const d = Math.log(M.Q(r, a, V) / M.K(r, T));
      const verwacht = Math.abs(d) < 1e-9 ? 'geen' : d < 0 ? 'rechts' : 'links';
      assert.equal(verwacht, v.antwoord, `${id} ${v.id}`);
    }
  }
});

test('getallen lezen en schrijven (Nederlandse notatie)', () => {
  assert.equal(M.leesGetal('1,7e-5'), 1.7e-5);
  assert.equal(M.leesGetal('1,7 × 10^-5'), 1.7e-5);
  assert.equal(M.leesGetal('1,7·10⁻⁵'), 1.7e-5);
  assert.equal(M.leesGetal('1.7*10^(-5)'), 1.7e-5);
  assert.equal(M.leesGetal('-12,5'), -12.5);
  assert.ok(Number.isNaN(M.leesGetal('abc')));
  assert.equal(M.fmt(0.0123, 2), '0,012');
  assert.equal(M.fmt(1.7e-5, 2), '1,7 × 10⁻⁵');
  assert.equal(M.fmt(2.5e6, 2), '2,5 × 10⁶');
  assert.equal(M.fmt(9.99e-5, 2), '1 × 10⁻⁴');
});

test('evenwichtsvoorwaarde: vaste stoffen en water (l) vallen weg, machten kloppen', () => {
  const byId = id => M.DATABANK.find(d => d.id === id);
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('nh3'))), 'K = [NH₃]² / ([N₂] · [H₂]³)');
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('caco3'))), 'K = [CO₂]');
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('agcl'))), 'K = [Ag⁺] · [Cl⁻]');
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('hac'))), 'K = [CH₃COO⁻] · [H₃O⁺] / [CH₃COOH]');
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('wgs'))), 'K = [CO₂] · [H₂] / ([CO] · [H₂O])');
});

test('generatoren: elke vraag heeft precies één goede keuze en een eindig antwoord', () => {
  const rng = zaad(3);
  for (let i = 0; i < 300; i++) {
    const v = M.genVoorwaarde(rng);
    assert.equal(v.opties.filter(o => o.goed).length, 1);
    assert.ok(v.opties.length >= 2);
    const teksten = v.opties.map(o => M.uitdrukkingTekst(o.u) + (o.u.maal ? 'm' : '') + (o.u.som ? 's' : ''));
    assert.equal(new Set(teksten).size, teksten.length, 'geen dubbele opties');
    const k = M.genKRekenen(rng); assert.ok(Number.isFinite(k.K) && k.K > 0);
    const t = M.genTabel(rng); assert.ok(Number.isFinite(t.K) && t.K > 0);
    for (const n of Object.values(t.ev)) assert.ok(n > 0, 'alle hoeveelheden bij evenwicht positief');
    const q = M.genQ(rng); assert.ok(q.Q !== q.Kgeg);
    const g = M.genDG(rng); dichtbij(g.dG * 1000, -M.R * g.T * Math.log(g.K), 1e-9);
    const h = M.genVantHoff(rng); assert.ok(Number.isFinite(h.K2) && h.K2 > 0);
  }
});

test('reactietabel: K uit de tabel klopt met de concentraties', () => {
  const rng = zaad(11);
  for (let i = 0; i < 100; i++) {
    const t = M.genTabel(rng);
    for (const [f, , c] of t.rx.links) dichtbij(t.begin[f] - t.ev[f], c * t.x, 1e-6);
    const cc = Object.fromEntries(Object.entries(t.ev).map(([f, n]) => [f, n / t.V]));
    dichtbij(M.rekenK(t.u, cc), t.K, 1e-9);
  }
});
