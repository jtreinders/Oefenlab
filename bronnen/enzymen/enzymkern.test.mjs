// Snelle modeltests voor het vernieuwde Enzymlab (zonder browser).
// Draaien: node --test bronnen/enzymen/enzymkern.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const pad = new URL('../../site/scheikunde/enzymen/enzymkern.js', import.meta.url);
const K = await import('data:text/javascript;base64,' + Buffer.from(readFileSync(pad, 'utf8')).toString('base64'));

test('temperatuurcurve: piek bij het optimum, steil omlaag boven de denaturatietemperatuur', () => {
  for (const e of Object.values(K.ENZYMEN)) {
    let piek = 0; for (let t = 0; t <= 100; t += 0.5) if (K.activiteitT(t, e) > K.activiteitT(piek, e)) piek = t;
    assert.ok(Math.abs(piek - e.optT) <= 1.5, e.naam + ' piek ' + piek);
    assert.ok(K.activiteitT(e.Tm + 10, e) < 0.1);
    assert.ok(K.activiteitT(e.optT - 20, e) > 0.1 || e.optT > 60);
  }
});
test('pH-curve en verzadiging', () => {
  assert.equal(K.activiteitPh(2, K.ENZYMEN.pepsine), 1);
  assert.ok(K.activiteitPh(7, K.ENZYMEN.pepsine) < 0.01);
  const v = K.beginsnelheid({ substraat: 2, enzym: 2 });
  assert.equal(v.vmax, 10); assert.equal(v.v, 5);
});
test('energiediagram: enzym verlaagt alleen Eₐ', () => {
  assert.equal(K.ea(K.ENERGIE, false), 75); assert.equal(K.ea(K.ENERGIE, true), 30); assert.equal(K.reactieEnergie(K.ENERGIE), -35);
});
test('getallen lezen', () => {
  assert.equal(K.parseGetal('1,0·10^-2'), 0.01);
  assert.equal(K.parseGetal('75 kJ/mol'), 75);
  assert.equal(K.parseGetal('x'), null);
});
test('elke gegenereerde vraag is beantwoordbaar', () => {
  const r = K.maakToeval(11);
  for (let level = 1; level <= 8; level++) for (let i = 0; i < 80; i++) {
    const v = K.maakVraag(level, r);
    assert.ok(v.stappen.length >= 2 && v.beeld?.soort, 'niveau ' + level);
    for (const s of v.stappen) {
      if (s.soort === 'keuze') { assert.ok(s.goed >= 0 && s.goed < s.opties.length); assert.equal(new Set(s.opties).size, s.opties.length, s.opties.join(' | ')); }
      else assert.ok(Number.isFinite(s.antwoord));
    }
  }
});
test('examenopgaven zijn compleet', () => {
  const r = K.maakToeval(2);
  for (const e of K.EXAMENS) {
    const x = K.maakExamen(e.id, r);
    assert.ok(x.intro.length && x.stappen.length >= 3, e.id);
    for (const s of x.stappen) { assert.ok(s.id && s.uitwerking, e.id + s.id); if (s.soort === 'getal') assert.ok(Number.isFinite(s.antwoord)); }
  }
});
