/* De vinger en Het spiegelbeeld (Organische naamgeving, issue #2266, ronde 6). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as V from '../../site/scheikunde/naamgeving/vinger.js';
import * as S from '../../site/scheikunde/naamgeving/spiegelbeeld.js';
import { keur, tijden, tel, lees } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(V); keur(S); });

/* ---------- De vinger ---------- */
test('het skelet is het voorbeeld uit de hulptekst: negen C-atomen, geen ring, geen C met meer dan vier bindingen', () => {
  assert.equal(V.SKELET.atomen.length, 9); assert.equal(V.SKELET.bindingen.length, 8);          // een boom: atomen − 1 bindingen
  for (let i = 0; i < 9; i++) assert.ok(V.buren(i).length >= 1 && V.buren(i).length <= 4);
  assert.deepEqual(V.uiteinden(), [0, 6, 8]); assert.equal(V.buren(1).length, 3);                // de zijtak zit aan het tweede C-atoom
  /* H-atomen bij een alkaan: elk C-atoom vult aan tot vier bindingen. Samen C₉H₂₀. */
  assert.equal(V.SKELET.atomen.reduce((n, _, i) => n + 4 - V.buren(i).length, 0), 20);
});
test('elke route is een echte weg: buren achter elkaar, geen atoom twee keer', () => {
  for (const r of V.routes()) { assert.equal(new Set(r.atomen).size, r.lengte); for (let i = 1; i < r.lengte; i++) assert.ok(V.buren(r.atomen[i - 1]).includes(r.atomen[i])); assert.ok(V.uiteinden().includes(r.atomen[0]) && V.uiteinden().includes(r.atomen.at(-1))); }
});
test('rechtdoor is 7, door de zijtak 8: de hoofdketen is octaan en de naam 3-methyloctaan', () => {
  assert.deepEqual(V.routes().map(r => r.lengte), [7, 4, 8]);
  const H = V.hoofdketen(); assert.equal(H.lengte, 8); assert.equal(H.naam, '3-methyloctaan'); assert.deepEqual(H.zijgroep, [0]); assert.equal(H.atomen[0], 8);
  assert.equal(H.atomen.indexOf(1) + 1, 3);    // het atoom met de zijgroep is nummer 3, geteld vanaf de zijtak
});
test('de vinger telt mee: de teller loopt per route op van 1 tot de lengte, en het beeld toont evenveel nummers', () => {
  let vorig = { route: -1, geteld: 0 };
  for (const t of tijden(600)) {
    const s = V.toestand(t), svg = V.beeld(t).svg;
    if (s.route === vorig.route) assert.ok(s.geteld >= vorig.geteld && s.geteld <= vorig.geteld + 1, 'de vinger slaat geen atoom over'); else if (s.route >= 0) assert.equal(s.geteld, 1);
    assert.equal(tel(svg, 'data-nummer'), s.geteld); vorig = s;
  }
  V.routes().forEach((r, i) => { const s = V.toestand((i + 1) / 3); assert.equal(s.geteld, r.lengte); assert.ok(s.klaar); });
  assert.equal(tel(V.beeld(1).svg, 'data-vinger'), 0); assert.equal(tel(V.beeld(.5).svg, 'data-vinger'), 1);
});

/* ---------- Het spiegelbeeld ---------- */
const inp = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
test('de bouw is een tetraëder: elke hoek is 109,5°', () => {
  const H = S.HOEKPUNTEN;
  for (let i = 0; i < 4; i++) { assert.ok(Math.abs(Math.hypot(...H[i]) - 1) < 1e-12); for (let j = i + 1; j < 4; j++) assert.ok(Math.abs(Math.acos(inp(H[i], H[j])) * 180 / Math.PI - 109.4712) < 1e-3); }
});
test('spiegelen verwisselt links en rechts en laat boven en voor liggen', () => { assert.deepEqual(S.spiegel(['a', 'b', 'c', 'd']), ['a', 'b', 'd', 'c']); });
test('er zijn twaalf verschillende draaiingen, en elk legt de tetraëder op zichzelf', () => {
  const D = S.draaiingen(), uit = D.map(d => S.gedraaid(['a', 'b', 'c', 'd'], d.as, d.hoek));
  assert.equal(D.length, 12); assert.ok(uit.every(u => u && u.filter(Boolean).length === 4)); assert.equal(new Set(uit.map(u => u.join(''))).size, 12);
  /* een draaiing is nooit een spiegeling: het spiegelbeeld van vier verschillende groepen zit er niet tussen */
  assert.ok(!uit.some(u => u.join('') === S.spiegel(['a', 'b', 'c', 'd']).join('')));
});
test('vier verschillende groepen: het spiegelbeeld past in geen enkele stand; twee gelijke groepen: het past', () => {
  const [a, b] = S.MOLECULEN;
  assert.equal(new Set(a.groepen).size, 4); assert.equal(S.past(a.groepen), false); assert.equal(Math.max(...S.standen(a.groepen)), 2);
  assert.equal(new Set(b.groepen).size, 3); assert.equal(S.past(b.groepen), true);
  assert.deepEqual(S.getoond(a.groepen).map(g => g.past), [2, 2, 2]); assert.equal(S.getoond(b.groepen)[0].past, 4);
});
test('de vinkjes in beeld tellen op tot de telling, in elke stand waar het spiegelbeeld stilstaat', () => {
  for (const t of tijden(600)) {
    const s = S.toestand(t), svg = S.beeld(t).svg, goed = tel(svg, 'data-merk="past"'), fout = tel(svg, 'data-merk="past-niet"');
    assert.ok(goed + fout === 0 || goed + fout === 4);
    if (goed + fout === 4 && s.gelijk < .5) assert.equal(goed, 2);
    if (s.stand < 0) assert.equal(goed + fout, 0, 'tijdens het draaien staan er geen vinkjes');
    assert.equal(tel(svg, 'data-groep'), 8);
  }
  assert.equal(tel(S.beeld(1 / 3).svg, 'data-merk="past"'), 2); assert.equal(tel(S.beeld(1).svg, 'data-merk="past"'), 4);
  assert.equal(tel(S.beeld(1).svg, 'data-groep="C₃H₇"'), 4); assert.match(S.beeld(2 / 3).svg, /past nooit/); assert.equal(tel(S.beeld(1).svg, 'data-telling="4"'), 1);
});
test('het spiegelbeeld draait precies één keer rond en staat stil op 0°, 120° en 240°', () => {
  let vorig = 0; for (const t of tijden(600)) { const h = S.toestand(t).hoek; assert.ok(h >= vorig - 1e-9); vorig = h; }
  assert.equal(S.toestand(2 / 3).hoek, 360); assert.equal(S.toestand(1 / 3).hoek, 0);
});
