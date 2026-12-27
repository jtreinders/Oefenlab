/* Dezelfde duw, Eerlijk delen en Kop aan staart (Bindingen en roosters, issue #2266, ronde 6). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../../site/scheikunde/bindingen/zelfde-duw.js';
import * as E from '../../site/scheikunde/bindingen/eerlijk-delen.js';
import * as K from '../../site/scheikunde/bindingen/kop-aan-staart.js';
import { keur, tijden, tel, lees } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(D); keur(E); keur(K); });

/* ---------- Dezelfde duw ---------- */
test('beide roosters zijn neutraal: evenveel plus als min, en per atoomrest één vrij elektron', () => {
  assert.deepEqual(D.telling('zout'), { plus: 12, min: 12, elektronen: 0, netto: 0 });
  assert.deepEqual(D.telling('metaal'), { plus: 24, min: 0, elektronen: 24, netto: 0 });
});
test('zout: voor de duw ligt overal ongelijk tegen ongelijk, erna overal gelijk tegen gelijk', () => {
  assert.equal(D.naad('zout', 0).length, 6); assert.ok(D.naad('zout', 0).every(p => !p.gelijk));
  assert.equal(D.naad('zout', 1).length, 5); assert.ok(D.naad('zout', 1).every(p => p.gelijk));
  for (let r = 0; r < D.ROOSTER.rijen; r++) for (let k = 0; k + 1 < D.ROOSTER.kolommen; k++) assert.notEqual(D.lading('zout', r, k), D.lading('zout', r, k + 1));
});
test('metaal: de naad ziet er voor en na de duw hetzelfde uit', () => { for (const n of [0, 1]) assert.ok(D.naad('metaal', n).every(p => p.boven === 1 && p.onder === 1)); });
test('in elk beeld staan alle ionen, atoomresten en elektronen; er verdwijnt of ontstaat niets', () => {
  for (const t of tijden()) {
    const svg = D.beeld(t).svg;
    assert.equal(tel(svg, 'data-ion="1"'), 12); assert.equal(tel(svg, 'data-ion="-1"'), 12);
    assert.equal(tel(svg, 'data-rest'), 24); assert.equal(tel(svg, 'data-elektron'), 24);
  }
  assert.equal(tel(D.beeld(0).svg, 'data-afstoting'), 0); assert.equal(tel(D.beeld(1).svg, 'data-afstoting'), 5);
  assert.match(D.teksten()[2], / 5 keer gelijk tegen gelijk/);
});

/* ---------- Eerlijk delen ---------- */
test('het aantal elektronen in de tekening klopt met de valentie-elektronen en de lading van het ion', () => {
  assert.equal(E.beschikbaar(), 8); assert.equal(E.getekend(), 8);
  for (const t of tijden()) { const svg = E.beeld(t).svg; assert.equal(tel(svg, 'data-elektron="vrij"'), 4); assert.equal(tel(svg, 'data-elektron="binding"') + 2 * tel(svg, 'data-streepje'), E.toestand(t).splits > 0 && E.toestand(t).splits < 1 ? 8 : 4); }
  assert.equal(tel(E.beeld(0).svg, 'data-streepje'), 2); assert.equal(tel(E.beeld(1).svg, 'data-streepje'), 0); assert.equal(tel(E.beeld(1).svg, 'data-elektron'), 8);
});
test('oktet en formele lading: twee manieren van tellen', () => {
  assert.deepEqual([0, 1, 2].map(E.omAtoom), [8, 2, 2]);      // N heeft een oktet, H heeft er twee
  assert.deepEqual([0, 1, 2].map(E.opAtoom), [6, 1, 1]);
  assert.deepEqual([0, 1, 2].map(E.formeel), [-1, 0, 0]);
  assert.equal([0, 1, 2].map(E.formeel).reduce((a, b) => a + b), E.ION.lading);   // de formele ladingen tellen op tot de lading van het ion
});
test('de tellers lopen op van de vrije paren naar het eindgetal en gaan nooit terug', () => {
  let vorig = [4, 0, 0];
  for (const t of tijden()) { const n = E.toestand(t).teller; n.forEach((x, i) => assert.ok(x >= vorig[i])); vorig = n; }
  assert.deepEqual(E.toestand(0).teller, [4, 0, 0]); assert.deepEqual(E.toestand(2 / 3).teller, [6, 1, 1]);
  const svg = E.beeld(1).svg; assert.equal(+lees(svg, 'data-teller="0"'), 6); assert.equal(lees(svg, 'data-formeel="0"'), '−1'); assert.equal(lees(svg, 'data-formeel="1"'), '0');
});

/* ---------- Kop aan staart ---------- */
const inp = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
test('de bouw is een tetraëder: elke hoek is 109,5° en elke binding is even lang', () => {
  const R = K.richtingen();
  for (const r of R) assert.ok(Math.abs(K.lengte(r) - 1) < 1e-12);
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) assert.ok(Math.abs(Math.acos(inp(R[i], R[j])) * 180 / Math.PI - 109.4712) < 1e-3);
});
test('ΔEN: C–F is polair (1,5), C–H niet (0,4 is niet groter dan 0,4)', () => { assert.equal(K.trek('C', 'F'), 1.5); assert.equal(K.trek('C', 'H'), 0); });
test('CF₄: de pijlen tellen op tot nul, in de ruimte en in de tekening; CH₃F houdt één pijl over, in de richting van F', () => {
  const [cf4, ch3f] = K.MOLECULEN;
  assert.ok(K.lengte(K.som(cf4)) < 1e-12); assert.equal(K.isDipool(cf4), false);
  const plat = K.pijlen(cf4).map(K.plat).reduce((s, p) => [s[0] + p[0], s[1] + p[1]], [0, 0]); assert.ok(Math.hypot(...plat) < 1e-12);
  assert.equal(K.isDipool(ch3f), true); const s = K.som(ch3f); assert.ok(Math.abs(s[0]) < 1e-12 && Math.abs(s[2]) < 1e-12 && Math.abs(s[1] - 1.5) < 1e-12);
});
test('in beeld: vier pijlen bij CF₄, één bij CH₃F, en het oordeel volgt uit de som', () => {
  assert.equal(tel(K.beeld(0).svg, 'data-pijl'), 4); assert.equal(tel(K.beeld(1 / 3).svg, 'data-oordeel="geen dipool"'), 1);
  assert.equal(tel(K.beeld(2 / 3).svg, 'data-pijl'), 1); assert.equal(tel(K.beeld(1).svg, 'data-oordeel="dipool"'), 1);
  assert.equal(tel(K.beeld(1).svg, 'data-atoom="H"'), 3); assert.equal(tel(K.beeld(0).svg, 'data-atoom="F"'), 4);
  /* de laatste pijl van CF₄ eindigt op het beginpunt */
  const svg = K.beeld(1 / 3).svg, begin = svg.match(/data-begin cx="([\d.]+)" cy="([\d.]+)"/), punten = [...svg.matchAll(/data-pijl[^>]*><path d="M[\d.]+ [\d.]+L([\d.]+) ([\d.]+)M/g)];
  const laatste = punten.at(-1); assert.ok(Math.hypot(laatste[1] - begin[1], laatste[2] - begin[2]) < .25);
});
