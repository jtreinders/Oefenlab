// Tests voor het model van het lab Analysetechnieken (node --test)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/analyse/model.js';

test('massaspectra: elk fragmention heeft de massa van zijn piek', () => {
  for (const s of M.MS) {
    for (const [mz, , f] of s.pieken) assert.equal(M.nominaal(f), mz, `${s.id} ${mz} ${f}`);
    assert.equal(M.basispiek(s)[1], 100, s.id + ': basispiek 100 %');
    assert.ok(M.molecuulpiek(s), s.id + ': molecuulpiek ontbreekt');
    assert.equal(M.nominaal(s.formule.replace('Cl2', 'Cl2') + '+'), s.M, s.id + ': molecuulmassa');
  }
});

test('isotopenpieken van chloor en broom', () => {
  const h = id => { const s = M.ms(id); return s.pieken.find(p => p[0] === s.M + 2)[1] / M.molecuulpiek(s)[1]; };
  assert.ok(Math.abs(h('chloormethaan') - 1 / 3) < 0.05);
  assert.ok(Math.abs(h('broomethaan') - 1) < 0.05);
  assert.ok(Math.abs(h('dichloormethaan') - 6 / 9) < 0.05);
});

test('IR: banden liggen in hun gebied en geven een dal', () => {
  for (const B of Object.values(M.BANDEN)) assert.ok(B.midden >= B.van && B.midden <= B.tot, B.naam);
  const alc = M.ir('ethanol'), ket = M.ir('propanon');
  assert.ok(M.transmissie(ket, 1720) < 40 && M.transmissie(alc, 1720) > 80, 'C=O alleen bij keton');
  assert.ok(M.transmissie(alc, 3350) < 50 && M.transmissie(ket, 3350) > 80, 'O-H alleen bij alcohol');
});

test('ijklijn: rechte lijn door de oorsprong', () => {
  for (const t of M.IJK) for (const [c, E] of M.ijkpunten(t)) assert.ok(Math.abs(E - c * t.k) < 0.001, t.id);
});

test('gehaltebepaling: van mL naar gehalte', () => {
  const t = M.titratie('azijn'), r = M.reken(t, {c: 0.100, Vm: 10.00, Vt: 15.20, verdunning: 1});
  assert.ok(Math.abs(r.nT - 1.52) < 1e-9);
  assert.ok(Math.abs(r.gehalte - 1.52 * 60.05 / 10) < 1e-9);     // g/L
  const k = M.reken(M.titratie('kalk'), {c: 0.500, m: 1.000, Vt: 18.00, verdunning: 1});
  assert.ok(Math.abs(k.nS - 4.5) < 1e-9 && Math.abs(k.gehalte - 45.04) < 0.01);
  for (let i = 0; i < 300; i++) for (const t2 of M.TITRATIES) { const g = M.maakTitratie(t2); assert.ok(g.Vt >= 5 && g.Vt <= 40); }
});

test('terugtitratie: CaCO3 = (toegevoegd − over) / 2', () => {
  for (let i = 0; i < 200; i++) {
    const r = M.maakTerug();
    assert.ok(Math.abs(r.nCa - (r.nH - r.cOH * r.Vb) / 2) < 1e-9);
    assert.ok(r.pct > 40 && r.pct < 85, 'percentage ' + r.pct);
  }
});

/* #1529: chromatografie */
test('chromatografie: Rf-waarden tussen 0 en 1 en goed van elkaar te onderscheiden', () => {
  const r = M.KLEURSTOFFEN.map(k => k.rf).sort((a, b) => a - b);
  for (const x of r) assert.ok(x > 0 && x < 1);
  for (let i = 1; i < r.length; i++) assert.ok(r[i] - r[i - 1] >= 0.07 - 1e-9, 'Rf te dicht bij elkaar: ' + r[i]);
  for (const m of M.PC_MENGSELS) for (const id of m.stoffen) assert.ok(M.kleurstof(id), m.id + ' ' + id);
  assert.equal(M.rf(5.8, 8.0), 0.73); assert.equal(M.rf(5.76, 8.0), 0.72);
});
test('gaschromatografie: retentietijden uit elkaar, piek op de retentietijd, percentages tellen op tot 100', () => {
  const t = M.GC_STOFFEN.map(s => s.tr);
  for (let i = 1; i < t.length; i++) assert.ok(t[i] - t[i - 1] >= 0.5 - 1e-9);
  for (const m of M.GC_MENGSELS) {
    let som = 0;
    for (const [id] of m.pieken) {
      som += M.gcProcent(m.pieken, id); const tr = M.gcStof(id).tr;
      assert.ok(M.gcSignaal(m.pieken, tr) > M.gcSignaal(m.pieken, tr - 0.2) && M.gcSignaal(m.pieken, tr) > M.gcSignaal(m.pieken, tr + 0.2), m.id + ' ' + id);
    }
    assert.ok(Math.abs(som - 100) < 1e-9, m.id);
  }
  /* het oppervlak onder een piek is (numeriek) gelijk aan het opgegeven oppervlak */
  let opp = 0; for (let x = 0; x < 8; x += 0.001) opp += M.gcSignaal([['ethanol', 400]], x) * 0.001;
  assert.ok(Math.abs(opp - 400) < 1);
  assert.equal(M.gcProcent(M.gcMengsel('nagellak').pieken, 'propanon'), 62);
});
