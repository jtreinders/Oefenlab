/* De fabriek start op en Stap voor stap minder (Industriële chemie, issue #2266, ronde 6). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../../site/scheikunde/industriele-chemie/opstarten.js';
import * as S from '../../site/scheikunde/industriele-chemie/stap-voor-stap.js';
import * as M from '../../site/scheikunde/industriele-chemie/model.js';
import { keur, tijden, tel, lees } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(F); keur(F, { vers: 10, omzetting: .25, eind: 30 }); keur(S); keur(S, { start: 200, rendement: [.8, .5] }); });

/* ---------- De fabriek start op ---------- */
test('elk uur klopt de massabalans: bij het mengpunt, in de reactor en over de hele fabriek', () => {
  let vorig = F.uur(0);
  assert.deepEqual(vorig, { erin: 0, reageert: 0, terug: 0 });
  for (let n = 1; n <= 40; n++) {
    const u = F.uur(n);
    assert.ok(Math.abs(u.erin - (12 + vorig.terug)) < 1e-8, 'mengpunt: erin = vers + terug van het vorige uur');
    assert.ok(Math.abs(u.reageert - .3 * u.erin) < 1e-8, 'reactor: 30% reageert');
    assert.ok(Math.abs(u.erin - u.reageert - u.terug) < 1e-8, 'scheiding: wat niet reageert, gaat terug');
    assert.ok(u.erin > vorig.erin && u.reageert < 12, 'de kring groeit en er reageert nooit meer dan er vers bij komt');
    vorig = u;
  }
});
test('de stabiele fabriek is de som uit de hulptekst (12 ton, 30%: 40 erin, 28 terug) en volgt de formule van het lab', () => {
  assert.deepEqual(F.stabiel(), { erin: 40, reageert: 12, terug: 28 });
  assert.deepEqual(F.uur(1), { erin: 12, reageert: 3.6, terug: 8.4 });
  const e = F.uur(F.STANDAARD.eind), s = F.stabiel(); for (const k of ['erin', 'reageert', 'terug']) assert.ok(Math.abs(e[k] - s[k]) < .01);
  /* dezelfde verhouding als M.blokschema van het lab: recycle = vers × (1 − c) / c */
  for (const p of M.PROCESSEN.filter(p => p.conversie < 100)) { const b = M.blokschema(p, 10, p.conversie), s = F.stabiel({ vers: b.s1, omzetting: p.conversie / 100 }); assert.ok(Math.abs(s.terug - b.s6) < 1e-6 && Math.abs(s.erin - b.s2) < 1e-6); }
});
test('de staven en de buizen volgen het model; in het laatste beeld zijn de twee staven even lang', () => {
  const b = (svg, naam) => +svg.match(new RegExp(`data-staaf="${naam}"[^>]* width="([\\d.]+)"`))[1];
  let vorig = -1;
  for (const t of tijden()) { const svg = F.beeld(t).svg, r = b(svg, 'reageert'); assert.ok(r >= vorig - 1e-9 && r <= b(F.beeld(1).svg, 'vers') + .05); vorig = r; assert.equal(tel(svg, 'data-buis='), 5); }
  assert.ok(Math.abs(b(F.beeld(1).svg, 'reageert') - b(F.beeld(1).svg, 'vers')) < .1);
  const eind = F.beeld(1).svg; assert.equal(lees(eind, 'data-getal="erin"'), '40,0'); assert.equal(lees(eind, 'data-getal="terug"'), '28,0'); assert.equal(lees(eind, 'data-getal="product"'), '12,0');
  assert.equal(lees(F.beeld(1 / 3).svg, 'data-getal="terug"'), '8,4'); assert.match(F.beeld(0).svg, /data-buis="terug" data-stroom="0.0"/);
});
test('de leidingen sluiten aan: vers en terug komen bij het mengpunt, de recycle begint op de scheiding', () => {
  const L = F.LEIDING, eind = p => p.at(-1), begin = p => p[0];
  assert.ok(Math.hypot(eind(L.vers)[0] - 64, eind(L.vers)[1] - 150) <= 8); assert.ok(Math.hypot(eind(L.terug)[0] - 64, eind(L.terug)[1] - 150) <= 8); assert.ok(Math.hypot(begin(L.erin)[0] - 64, begin(L.erin)[1] - 150) <= 8);
  assert.deepEqual(eind(L.erin), [112, 150]); assert.deepEqual(begin(L.uit), [182, 150]); assert.deepEqual(eind(L.uit), [222, 150]); assert.deepEqual(begin(L.product), [292, 150]);
  assert.ok(begin(L.terug)[0] > 222 && begin(L.terug)[0] < 292 && begin(L.terug)[1] === 120);
});
test('de getallen van de animatie staan niet in de vaste voorbeelden van het lab (10 ton, 25%)', () => { assert.notEqual(F.STANDAARD.vers, 10); assert.notEqual(F.STANDAARD.omzetting, .25); });

/* ---------- Stap voor stap minder ---------- */
test('elke stap werkt met wat de vorige overliet, en er gaat geen massa verloren in de boekhouding', () => {
  const R = S.route(); assert.deepEqual(R.stappen.map(s => [s.erin, s.over, s.weg]), [[100, 50, 50], [50, 25, 25]]); assert.equal(R.totaal, .25);
  for (const inst of [undefined, { start: 200, rendement: [.8, .5] }, { rendement: [.9, .8] }]) { const r = S.route(inst); assert.equal(r.stappen[1].erin, r.stappen[0].over); assert.ok(Math.abs(r.over + r.stappen[0].weg + r.stappen[1].weg - r.start) < 1e-9); assert.ok(r.totaal <= Math.min(...r.stappen.map(s => s.rendement)) + 1e-12); }
});
test('de balken in beeld zijn zo breed als hun massa', () => {
  const svg = S.beeld(1).svg, breed = m => +svg.match(new RegExp(`data-over="${m}"[^>]* width="([\\d.]+)"`))[1];
  assert.ok(Math.abs(breed(50) / breed(100) - .5) < .002); assert.ok(Math.abs(breed(25) / breed(100) - .25) < .002);
  assert.match(svg, /0,50 × 0,50 = <tspan[^>]*>0,25<\/tspan> → 25%/);
  for (const t of tijden()) assert.ok(tel(S.beeld(t).svg, 'data-onderweg') <= 1);
});
