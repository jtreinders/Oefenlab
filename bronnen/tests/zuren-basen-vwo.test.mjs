// Tests voor het model van Zuren en basen havo/vwo (site/scheikunde/zuren-basen/vwo-model.js)
// Draaien: node --test bronnen/tests/zuren-basen-vwo.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/zuren-basen/vwo-model.js';

const zaad = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const dichtbij = (a, b, d = 0.005) => assert.ok(Math.abs(a - b) <= d, `${a} ≉ ${b}`);

test('de koppels staan van sterk naar zwak zuur', () => {
  for (let i = 1; i < M.KOPPELS.length; i++) assert.ok(M.KOPPELS[i].kz < M.KOPPELS[i - 1].kz, M.KOPPELS[i].zuur);
  for (const p of M.KOPPELS.filter(p => p.kz < 1 && p.kz > M.KW)) dichtbij(p.kz * M.kb(p), M.KW, 1e-20);
});

test('rol en sterkte van deeltjes', () => {
  assert.equal(M.rol('H₂O'), 'amfolyt'); assert.equal(M.rol('HCO₃⁻'), 'amfolyt'); assert.equal(M.rol('NH₄⁺'), 'zuur');
  assert.equal(M.rol('CO₃²⁻'), 'base'); assert.equal(M.rol('Cl⁻'), 'geen'); assert.equal(M.rol('Na⁺'), 'geen');
  assert.equal(M.sterkteZuur('HCl'), 'sterk'); assert.equal(M.sterkteZuur('CH₃COOH'), 'zwak');
  assert.equal(M.sterkteBase('OH⁻'), 'sterk'); assert.equal(M.sterkteBase('O²⁻'), 'sterk'); assert.equal(M.sterkteBase('NH₃'), 'zwak');
});

test('voorbeelden uit de uitleg', () => {
  dichtbij(M.pH(1.4e-2), 1.85); dichtbij(M.pH(3.5e-4), 3.46); dichtbij(M.hUitPH(2.345) * 1e3, 4.52);
  dichtbij(M.pH(M.xBenadering(1.8e-5, 0.10)), 2.87);                                   // azijnzuur 0,10 M
  dichtbij(14 - M.pH(M.xBenadering(M.kb(M.alsBase('NH₃')), 0.10)), 11.13);             // ammoniak 0,10 M
  dichtbij(14 - M.pH(0.5 / 25), 12.30);                                                // 10 mL HCl + 15 mL NaOH
  const x = M.xExact(1.8e-5, 0.10); dichtbij(x * x / (0.10 - x), 1.8e-5, 1e-9);
});

test('zuur-basereacties uit de tabel', () => {
  const r = ids => M.zuurBaseReactie(M.deeltjesVan(ids));
  let a = r(['zoutzuur', 'natronloog']); assert.equal(a.soort, 'aflopend'); assert.equal(a.zuur.zuur, 'H₃O⁺'); assert.equal(a.base.base, 'OH⁻');
  a = r(['azijnzuur', 'natronloog']); assert.equal(a.soort, 'aflopend'); assert.equal(a.zuur.zuur, 'CH₃COOH');
  a = r(['azijnzuur', 'ammonia']); assert.equal(a.soort, 'evenwicht'); assert.equal(a.ligging, 'rechts');
  a = r(['nh4cl', 'naf']); assert.equal(a.soort, 'evenwicht'); assert.equal(a.ligging, 'links');
  a = r(['soda', 'zoutzuur']); assert.equal(a.base.base, 'CO₃²⁻'); assert.match(a.vergelijking, /HCO₃⁻/);
  assert.equal(r(['nacl', 'water']).soort, 'geen');
  for (const m of M.MENGSELS) { const x = r(m); assert.ok(['geen', 'aflopend', 'evenwicht'].includes(x.soort), m.join('+')); if (x.soort !== 'geen') assert.ok(x.vergelijking.includes(x.zuur.base) && x.vergelijking.includes(x.base.zuur), m.join('+')); }
});

test('zouten: het antwoord volgt uit de ionen', () => {
  for (const [f, ionen, antwoord] of M.ZOUTEN) {
    const z = ionen.filter(i => M.rol(i) === 'zuur').length, b = ionen.filter(i => M.rol(i) === 'base').length, amf = ionen.find(i => M.rol(i) === 'amfolyt');
    const verwacht = amf ? (M.alsZuur(amf).kz > M.kb(M.alsBase(amf)) ? 'zuur' : 'basisch') : z ? 'zuur' : b ? 'basisch' : 'neutraal';
    assert.equal(antwoord, verwacht, f);
  }
});

test('generatoren geven kloppende antwoorden', () => {
  const rng = zaad(7);
  for (let i = 0; i < 300; i++) {
    const p = M.genPH(rng); if (p.richting === 'h→pH') dichtbij(p.antwoord, -Math.log10(p.h.v)); else dichtbij(-Math.log10(p.antwoord), p.p, 1e-9);
    const q = M.genPOH(rng); if (q.type === 'oh→pH') dichtbij(q.antwoord + q.pOH, 14); else if (q.type === 'pH→pOH') dichtbij(q.antwoord, 14 - q.p);
    const s = M.genSterkPH(rng); s.type === 'zuur' ? dichtbij(s.antwoord, -Math.log10(s.c.v)) : dichtbij(s.antwoord, 14 + Math.log10(s.c.v * s.per));
    const m = M.genMengen(rng); dichtbij(m.rest, Math.abs(m.Vz * m.cz - m.Vb * m.cb), 1e-9); assert.ok(m.over === 'H₃O⁺' ? m.antwoord < 7 : m.antwoord > 7);
    const t = M.genTitratie(rng); dichtbij(t.antwoord * t.Vm * t.t.r, t.Vb * t.cb, 1e-9);
    const z = M.genZwakPH(rng); assert.ok(z.x / z.c.v < 0.06, `${z.f} benadering`); assert.ok(z.type === 'zuur' ? z.antwoord < 7 : z.antwoord > 7);
    const e = M.genExact(rng); dichtbij(e.x * e.x / (e.c.v - e.x), e.K, e.K * 1e-6); assert.ok(e.xb > e.x);
    const h = M.genHalf(rng); dichtbij(h.antwoord, -Math.log10(h.K));
    const r = M.genRol(rng); assert.ok(['zuur', 'base', 'amfolyt', 'geen'].includes(r.antwoord), r.f);
    const sz = M.genSterkZwak(rng); assert.ok(['sterk', 'zwak'].includes(sz.sterkte));
  }
});

test('notatie van getallen', () => {
  assert.equal(M.wet(6.9e-3), '6,9·10⁻³'); assert.equal(M.wet(9.96e-4), '1,0·10⁻³'); assert.equal(M.getalTekst(0.25, 2), '0,25');
});
