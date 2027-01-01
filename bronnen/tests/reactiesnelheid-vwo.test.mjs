// Tests voor het botsingsmodel en de opgaven van Reactiesnelheid havo/vwo (site/scheikunde/reactiesnelheid/vwo-model.js)
// Draaien: node --test bronnen/tests/reactiesnelheid-vwo.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/reactiesnelheid/vwo-model.js';

const zaad = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const dichtbij = (a, b, rel = 0.01) => assert.ok(Math.abs(a - b) <= Math.abs(b) * rel, `${a} ≉ ${b}`);
/* gemiddeld aantal omgezette I₂ na 30 s, over een paar zaden */
function omgezet(opt, n = 6) { let t = 0; for (let z = 1; z <= n; z++) { const b = new M.Botsing(opt, zaad(z * 7919)); for (let i = 0; i < 600; i++) b.stap(0.05); t += (opt.i2 ?? 30) - b.tel('i2'); } return t / n; }

test('energieverdeling: genormeerd en fractie boven Eₐ klopt met numerieke integratie', () => {
  for (const T of [250, 300, 450]) {
    let som = 0, boven = 0; const dE = 5;
    for (let E = dE / 2; E < 200e3; E += dE) { const f = M.verdeling(E, T) * dE; som += f; if (E > M.EA) boven += f; }
    dichtbij(som, 1, 0.002); dichtbij(M.fractieBoven(M.EA, T), boven, 0.01);
  }
  assert.ok(M.fractieBoven(M.EA, 400) > M.fractieBoven(M.EA, 300));
  assert.ok(M.fractieBoven(M.EA_KAT, 300) > M.fractieBoven(M.EA, 300));
});

test('botsingsenergie in het model volgt de verdeling (gemiddeld 3/2 RT)', () => {
  const b = new M.Botsing({h2: 40, i2: 40, T: 350}, zaad(3)), E = [];
  for (let k = 0; k < 400; k++) { const p = b.P[Math.floor(b.rng() * 40)], q = b.P[40 + Math.floor(b.rng() * 40)]; E.push(b.energie(p, q)); }
  const gem = E.reduce((a, x) => a + x, 0) / E.length; dichtbij(gem, 1.5 * M.R * 350, 0.15);
});

test('het model reageert sneller bij hogere concentratie, hogere temperatuur en met katalysator', () => {
  const basis = omgezet({h2: 30, i2: 30, T: 300});
  assert.ok(omgezet({h2: 40, i2: 40, T: 300}, 6) > basis, 'concentratie');
  assert.ok(omgezet({h2: 30, i2: 30, T: 425}) > basis, 'temperatuur');
  assert.ok(omgezet({h2: 30, i2: 30, T: 300, kat: true}) > basis, 'katalysator');
  assert.ok(omgezet({h2: 30, i2: 30, T: 250}) < basis, 'koeler');
});

test('behoud van atomen: H₂ + I₂ → 2 HI', () => {
  const b = new M.Botsing({h2: 25, i2: 35, T: 400}, zaad(9));
  for (let i = 0; i < 1200; i++) b.stap(0.05);
  assert.equal(b.tel('h2') + b.tel('hi') / 2, 25); assert.equal(b.tel('i2') + b.tel('hi') / 2, 35);
});

test('getallen lezen en schrijven', () => {
  assert.equal(M.leesGetal('2,5e-3'), 2.5e-3); assert.equal(M.leesGetal('2,5 × 10^-3'), 2.5e-3); assert.equal(M.leesGetal('2,5·10⁻³'), 2.5e-3);
  assert.equal(M.fmt(2.5e-4, 2), '2,5 × 10⁻⁴');
});

test('generatoren: antwoorden kloppen', () => {
  const rng = zaad(17);
  for (let i = 0; i < 300; i++) {
    const g = M.genGemiddeld(rng); dichtbij(g.antwoord, Math.abs(g.c2 - g.c1) / (g.t2 - g.t1), 1e-9); assert.ok(g.c2 >= 0 && g.antwoord > 0);
    const s = M.genGas(rng); dichtbij(s.antwoord, s.n / s.V / s.dt, 1e-9);
    const o = M.genOrde(rng), [r1, r2, r3] = o.rijen;
    dichtbij(r2[2] / r1[2], o.f ** o.m, 1e-9); dichtbij(r3[2] / r1[2], o.f ** o.n, 1e-9);
    const h = M.genHalf(rng); if (h.vorm === 't12') dichtbij(h.antwoord * h.k, Math.LN2, 1e-9); else dichtbij(h.antwoord, h.c0 * Math.exp(-h.k * h.t), 1e-9);
    const a = M.genArrhenius(rng);
    if (a.vorm === 'k2') { assert.ok(a.antwoord > a.k1); } else { dichtbij(a.k1 * Math.exp(-a.antwoord * 1000 / M.R * (1 / a.T2 - 1 / a.T1)), a.k2, 1e-6); }
    const v = M.genVerklaring(rng); assert.equal(new Set([v.v.goed, ...v.v.fout]).size, 4);
    const d = M.genVerdeling(rng); assert.ok(d.goed >= 0 && d.goed < d.opties.length);
  }
});

test('Toetslab-bank reactiesnelheid-vwo: rekenantwoorden onafhankelijk nagerekend', async () => {
  const fs = await import('node:fs'), vm = await import('node:vm');
  let bank; const ctx = {TOETSLAB: {add: b => { bank = b; }}};
  vm.createContext(ctx); vm.runInContext(fs.readFileSync(new URL('../../site/toetslab/banken/reactiesnelheid-vwo.vragen.js', import.meta.url), 'utf8'), ctx);
  const na = {rs01: (0.80 - 0.62) / 40, rs02: 0.0040 / 0.100 / 50, rs03: (0.050 - 0.036) / (40 - 20)};
  // sommen van vragen die met voeg_vragen_toe.py zijn toegevoegd
  const sommen = JSON.parse(fs.readFileSync(new URL('../toetslab/tests/nagerekend.json', import.meta.url), 'utf8'))['reactiesnelheid-vwo'] || {};
  for (const [id, som] of Object.entries(sommen)) na[id] = new Function('return ' + som)();
  const getallen = bank.vragen.filter(q => q.type === 'getal');
  assert.equal(JSON.stringify(getallen.map(q => q.id).sort()), JSON.stringify(Object.keys(na).sort()));
  for (const q of getallen) assert.ok(Math.abs(q.a - na[q.id]) <= na[q.id] * 0.005, q.id);
});
