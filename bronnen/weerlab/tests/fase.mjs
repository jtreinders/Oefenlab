// A4c — faseovergangen: bekende waarden, energiebehoud en grenzen.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {FASE, energieSmelten, smeltMet, energieSublimeren} from '../kern/fase.mjs';
const dicht = (a, b, rel = 1e-9) => assert.ok(Math.abs(a - b) <= rel * Math.max(1, Math.abs(b)), `${a} ≈ ${b}`);

test('bekende waarden: 1 kg ijs van 0 °C smelten kost 334 kJ; van −10 °C 355 kJ', () => {
  dicht(energieSmelten(1, 0).totaal, 334e3);
  dicht(energieSmelten(1, -10).totaal, 334e3 + 21e3);
  dicht(energieSublimeren(1), 2.501e6 + 334e3);
  // Smelten kost veel meer dan 10 graden opwarmen: de kern van de leerlingvraag.
  assert.ok(energieSmelten(1, -10).smelten > 15 * energieSmelten(1, -10).opwarmen);
});

test('energiebehoud: wat erin gaat, zit in opwarmen, smelten en restwarmte', () => {
  for (const t of [0, -1, -15, -30]) for (const E of [0, 5e3, 1e5, 4e5, 9e5]) {
    const m = 2, r = smeltMet(m, t, E), {opwarmen} = energieSmelten(m, t);
    const terug = r.gesmolten > 0 || r.eindtemperatuur === 0 ? Math.min(E, opwarmen) + r.gesmolten * FASE.Lf + r.rest : m * FASE.cIjs * (r.eindtemperatuur - t);
    dicht(terug, E, 1e-9);
    assert.ok(r.gesmolten >= 0 && r.gesmolten <= m && Math.abs(r.ijs + r.gesmolten - m) < 1e-12);
    assert.ok(r.eindtemperatuur >= t);
  }
});

test('volgorde klopt: eerst opwarmen, dan smelten bij precies 0 °C, dan pas warmer water', () => {
  const m = 1, t = -20, {opwarmen, smelten} = energieSmelten(m, t);
  assert.equal(smeltMet(m, t, opwarmen / 2).gesmolten, 0);
  assert.ok(smeltMet(m, t, opwarmen / 2).eindtemperatuur < 0);
  const half = smeltMet(m, t, opwarmen + smelten / 2);
  dicht(half.gesmolten, .5); assert.equal(half.eindtemperatuur, 0);
  assert.ok(smeltMet(m, t, opwarmen + smelten + 4180).eindtemperatuur > .99);
  // Meer energie geeft nooit minder smeltwater.
  let vorig = -1; for (let E = 0; E < 8e5; E += 1e4) { const g = smeltMet(m, t, E).gesmolten; assert.ok(g >= vorig); vorig = g; }
});

test('ongeldige invoer wordt geweigerd in plaats van stil verkeerd gerekend', () => {
  assert.throws(() => energieSmelten(1, 5), /niet warmer dan 0/);
  assert.throws(() => energieSmelten(-1, -5), /negatief/);
  assert.throws(() => smeltMet(1, -5, -10), /negatief/);
  assert.throws(() => energieSmelten(1, NaN), /getal/);
});
