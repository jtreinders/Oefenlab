// Snelle modeltests voor het samengevoegde Elektrochemielab (zonder browser).
// Draaien: node --test bronnen/elektrochemielab/elektrokern.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pad = new URL('../../site/scheikunde/elektrochemielab/elektrokern.js', import.meta.url);
const K = await import('data:text/javascript;base64,' + Buffer.from(readFileSync(pad, 'utf8')).toString('base64'));

test('bronspanning en polen van bekende cellen', () => {
  const d = K.celUitKoppels('Zn', 'Cu');
  assert.equal(d.V, 1.10); assert.equal(d.negKant, 'L'); assert.equal(d.totaal, 'Cu²⁺ + Zn → Cu + Zn²⁺');
  assert.equal(K.celUitKoppels('Ag', 'Cu').negKant, 'R');
  assert.equal(K.celUitKoppels('Fe3', 'Zn').totaal, '2 Fe³⁺ + Zn → 2 Fe²⁺ + Zn²⁺');
  assert.equal(K.celUitKoppels('Cu', 'Al').totaal, '3 Cu²⁺ + 2 Al → 3 Cu + 2 Al³⁺');
  assert.equal(K.CEL.lood.V, 2.05);
  assert.equal(K.CEL.ijzercel.ontladen.totaal, '2 Fe³⁺ + Fe → 3 Fe²⁺');
});

test('ionen: bij stroomlevering + naar +, bij opladen andersom', () => {
  const d = K.celToestand(K.CEL.daniell);
  assert.equal(d.plusNaar, 'R'); assert.equal(d.minNaar, 'L'); assert.equal(d.elektronenVan, 'L');
  const l = K.celToestand(K.CEL.lood, 'laden');
  assert.equal(l.oxidatieKant, 'R'); assert.equal(l.elektronenNaar, 'L'); assert.equal(l.plusNaar, 'L');
  assert.equal(K.celToestand(K.CEL.elektrolyse).laden, true);
});

test('brandstofcel: elektronen en zuurstof per molecuul', () => {
  assert.deepEqual([K.brandstofHalf(K.BRANDSTOFCEL_STOFFEN.methanol).e, K.brandstofHalf(K.BRANDSTOFCEL_STOFFEN.methanol).o2], [6, 1.5]);
  assert.equal(K.brandstofHalf(K.BRANDSTOFCEL_STOFFEN.glucose).e, 24);
  assert.equal(K.brandstofHalf(K.BRANDSTOFCEL_STOFFEN.methaan).tekst, 'CH₄ + 2 H₂O → CO₂ + 8 H⁺ + 8 e⁻');
});

test('energiedichtheid en CO₂', () => {
  assert.ok(Math.abs(K.perKg(K.BRANDSTOFFEN.ethanol) - 29.7) < 0.1);
  assert.ok(Math.abs(K.perL(K.BRANDSTOFFEN.ethanol) - 23.4) < 0.1);
  assert.ok(Math.abs(K.co2PerMJ(K.BRANDSTOFFEN.methaan) - 49.4) < 0.1);
  assert.equal(K.chVerhouding(K.BRANDSTOFFEN.methaan), 0.25);
});

test('getallen lezen zoals een leerling typt', () => {
  assert.equal(K.parseGetal('-0,76 V'), -0.76);
  assert.equal(K.parseGetal('2,4 × 10⁵'), 240000);
  assert.ok(Math.abs(K.parseGetal('1,7e-5') - 1.7e-5) < 1e-12);
  assert.ok(Math.abs(K.parseGetal('2.4·10^-3') - 0.0024) < 1e-12);
  assert.equal(K.parseGetal('abc'), null);
  assert.equal(K.fmtSig(123456, 3), '1,23 × 10⁵');
});

test('elke gegenereerde vraag is beantwoordbaar', () => {
  const r = K.maakToeval(7);
  for (let level = 1; level <= 10; level++) {
    for (let i = 0; i < 60; i++) {
      const v = K.maakVraag(level, r);
      assert.ok(v.stappen.length >= 2, `niveau ${level}`);
      for (const s of v.stappen) {
        if (s.soort === 'keuze') {
          assert.ok(s.goed >= 0 && s.goed < s.opties.length);
          assert.equal(new Set(s.opties).size, s.opties.length, 'dubbele opties: ' + s.opties.join(' | '));
        } else {
          assert.ok(Number.isFinite(s.antwoord));
          assert.ok(K.klopt(s.antwoord, s.antwoord, s.tol ?? 0.02, !!s.abs));
        }
      }
    }
  }
});

test('examenopgaven zijn compleet', () => {
  const r = K.maakToeval(3);
  for (const e of K.EXAMENS) {
    const x = K.maakExamen(e.id, r);
    assert.ok(x.intro.length && x.stappen.length >= 3, e.id);
    for (const s of x.stappen) {
      assert.ok(s.id && s.uitwerking, e.id + ' ' + s.id);
      if (s.soort === 'getal') assert.ok(Number.isFinite(s.antwoord));
      if (s.soort === 'keuze') assert.ok(s.goed >= 0);
    }
  }
});

test('elke cel heeft een uitleg (Leg uit)', () => {
  for (const c of K.CELLEN) { const u = K.legUit(c); assert.ok(u && u.ontladen.length >= 3, c.id); if (c.laden && !c.extern) assert.ok(u.laden?.length, c.id + ' laden'); }
  for (const a of K.KOPPEL_IDS) for (const b of K.KOPPEL_IDS) { const u = K.legUit(K.eigenCel(a, b)); assert.ok(u && u.ontladen.length >= 1 && !u.ontladen.some(x => x.includes('undefined')), a + b); }
});
