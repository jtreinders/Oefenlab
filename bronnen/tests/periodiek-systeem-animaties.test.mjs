/* Knippen en stapelen, buren en paren, halveren en optellen op de kernkaart (Periodiek systeem: ontstaan en grenzen, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as S from '../../site/scheikunde/periodiek-systeem/stapelen.js';
import * as P from '../../site/scheikunde/periodiek-systeem/paren.js';
import * as H from '../../site/scheikunde/periodiek-systeem/halveren.js';
import * as O from '../../site/scheikunde/periodiek-systeem/optellen.js';
import { ELEMENTEN, BIJ_SYM } from '../../site/gedeeld/elementen.js';
import { NUCLIDEN } from '../../site/gedeeld/nucliden.js';
import { keur, tijden, tel } from './animatie-keuring.mjs';
const bijna = (a, b, marge = 1e-6, wat = '') => assert.ok(Math.abs(a - b) <= marge, `${wat} ${a} is niet ${b}`);
const INHOUD = fs.readFileSync(new URL('../../site/scheikunde/periodiek-systeem/inhoud.js', import.meta.url), 'utf8');
const PLATEN = fs.readFileSync(new URL('../../site/scheikunde/periodiek-systeem/platen.js', import.meta.url), 'utf8');

/* ---------- knippen en stapelen ---------- */
test('stapelen: zinnen en beelden', () => keur(S));
test('stapelen: de maandag komt om de 7 dagen terug, het alkalimetaal om de 7 elementen', () => {
  assert.equal(S.periode(S.weken()), 7); assert.equal(S.periode(S.weken(5)), 7);
  const rij = S.elementen1869(); assert.equal(S.periode(rij), 7);
  assert.equal(rij.map(e => e.teken).join(' '), 'Li Be B C N O F Na Mg Al Si P S Cl K');
  assert.throws(() => S.periode(rij.slice(0, 5)));
});
test('stapelen: de rij is die van 1869: op massa, zonder edelgassen', () => {
  const rij = S.elementen1869().map(e => BIJ_SYM[e.teken]);
  for (let i = 1; i < rij.length; i++) assert.ok(rij[i].massa > rij[i - 1].massa, 'van licht naar zwaar');
  assert.ok(rij.every(e => e.k1869 && e.soort !== 'edelgas'));
  assert.ok(ELEMENTEN.filter(e => e.soort === 'edelgas').every(e => !e.k1869), 'in 1869 was nog geen edelgas bekend');
});
test('stapelen: gestapeld staat elke soort in haar eigen kolom', () => {
  for (const rij of [S.weken(), S.elementen1869()]) {
    const stapel = S.stapel(rij); assert.equal(stapel.flat().length, rij.length);
    for (let k = 0; k < 7; k++) assert.equal(new Set(stapel.map(r => r[k]).filter(Boolean).map(x => x.soort)).size, 1, `kolom ${k + 1}`);
  }
  assert.deepEqual(S.stapel(S.elementen1869()).map(r => r[0].naam), ['lithium', 'natrium', 'kalium']);
});
test('stapelen: in het beeld staan de gekleurde vakjes eerst in de rij en daarna recht onder elkaar', () => {
  const vakjes = svg => [...svg.matchAll(/<rect data-vakje="([^"]+)" data-eerste="(\d)" x="([\d.]+)" y="([\d.]+)"/g)].map(m => ({ teken: m[1], eerste: m[2] === '1', x: +m[3], y: +m[4] }));
  for (const [rijT, stapelT, tekens] of [[0, 1 / 3, ['m', 'm', 'm']], [2 / 3, 1, ['Li', 'Na', 'K']]]) {
    const rij = vakjes(S.beeld(rijT).svg), stapel = vakjes(S.beeld(stapelT).svg);
    assert.deepEqual(rij.filter(v => v.eerste).map(v => v.teken), tekens); assert.equal(new Set(rij.map(v => v.y)).size, 1, 'eerst één rij');
    const eerste = stapel.filter(v => v.eerste); assert.equal(new Set(eerste.map(v => v.x)).size, 1, 'daarna één kolom'); assert.equal(new Set(eerste.map(v => v.y)).size, 3);
    assert.ok(stapel.every(v => v.x >= 0 && v.x <= 340)); assert.equal(tel(S.beeld(stapelT).svg, 'data-kolom'), 1); assert.equal(tel(S.beeld(rijT).svg, 'data-boog'), 2);
  }
  for (const t of tijden(80)) for (const v of vakjes(S.beeld(t).svg)) assert.ok(v.x >= 0 && v.x + 22 <= 360, `vakje in beeld op t = ${t}`);
});

/* ---------- buren en paren ---------- */
test('paren: zinnen en beelden', () => keur(P));
test('paren: het aantal paren is geteld en klopt met n·(n − 1) / 2, ook voor de tabel in de hulptekst', () => {
  for (let n = 2; n <= 82; n++) assert.equal(P.paren(n).length, n * (n - 1) / 2);
  assert.deepEqual([10, 40, 82].map(n => P.paren(n).length), [45, 780, 3321]);
});
test('paren: buren raken elkaar, elk proton heeft er hoogstens zes, en er komen er per proton hoogstens drie bij', () => {
  for (let n = 2; n <= 40; n++) {
    const b = P.buren(n), aantal = Array(n).fill(0);
    for (const [i, j] of b) { bijna(Math.hypot(P.plek(i)[0] - P.plek(j)[0], P.plek(i)[1] - P.plek(j)[1]), 1, 1e-9, 'afstand tussen buren'); aantal[i]++; aantal[j]++; }
    assert.ok(Math.max(...aantal) <= 6); assert.ok(Math.min(...aantal) >= 1, 'geen los proton');
    const erbij = b.length - P.buren(n - 1).length; assert.ok(erbij >= 1 && erbij <= 3, `bij proton ${n} komen ${erbij} bindingen`);
    assert.equal(P.paren(n).length - P.paren(n - 1).length, n - 1, 'rechts komt er een lijn naar elk ander proton bij');
  }
  assert.equal(P.buren(10).length, 18);
});
test('paren: de tellers zijn het aantal getekende lijnen', () => {
  for (const t of tijden(200)) {
    const svg = P.beeld(t).svg, T = P.toestand(t);
    for (const woord of ['bindingen', 'paren']) {
      const teller = +svg.match(new RegExp(`data-teller="${woord}"[^>]*>${woord}: (\\d+)<`))[1];
      assert.equal(teller, tel(svg, `data-${woord}="af"`), `${woord} op t = ${t}`);
    }
    assert.equal(tel(svg, 'data-proton '), 2 * T.n); assert.equal(+svg.match(/data-protonen[^>]*>protonen: (\d+)</)[1], T.af);
    assert.ok(T.n - T.af <= 1, 'er is hoogstens één proton onderweg');
  }
  assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => P.toestand(t).af), [2, 5, 8, 10]);
  for (const t of [0, 1 / 3, 2 / 3, 1]) assert.equal(tel(P.beeld(t).svg, '="nieuw"'), 0, 'op een stilstaand beeld is niets halverwege');
});

/* ---------- halveren ---------- */
const ANDER = { halveringstijd: 4, eenheid: 'seconden', kort: 's' };
test('halveren: zinnen en beelden', () => { keur(H); keur(H, ANDER); });
test('halveren: na elke halveringstijd is precies de helft over', () => {
  assert.deepEqual([0, 10, 20, 30, 40, 50].map(t => H.over(t)), [64, 32, 16, 8, 4, 2]);
  assert.deepEqual([0, 4, 8, 12].map(t => H.over(t, ANDER)), [64, 32, 16, 8]);
});
test('halveren: tussendoor volgt het aantal de wet N = N₀ · (½)^(t / t½), tot op één kern', () => {
  let vorig = 64;
  for (let t = 0; t <= 50; t += .05) { const n = H.over(t); assert.ok(Math.abs(n - 64 * .5 ** (t / 10)) <= 1, `t = ${t}: ${n}`); assert.ok(n <= vorig); vorig = n; }
  assert.equal(new Set(Array.from({ length: 64 }, (_, i) => H.levensduur(i))).size, 64, 'elke kern heeft een eigen moment');
});
test('halveren: de klok staat stil op de ronde momenten en het beeld telt wat er getekend is', () => {
  for (let k = 0; k <= 5; k++) for (const d of [-.02, 0, .02]) { const t = Math.max(0, Math.min(1, k / 5 + d)); assert.equal(H.modeltijd(t), 10 * k); }
  let vorig = 0; for (const t of tijden(300)) { const m = H.modeltijd(t); assert.ok(m >= vorig); vorig = m; }
  for (const t of tijden(100)) {
    const svg = H.beeld(t).svg, T = H.toestand(t);
    assert.equal(tel(svg, 'data-kern'), T.over); assert.equal(tel(svg, 'data-kern') + tel(svg, 'data-vervallen'), 64);
    assert.equal(+svg.match(/data-over[^>]*>nog (\d+) van/)[1], T.over); assert.equal(+svg.match(/data-klok[^>]*>tijd: (\d+) min/)[1], Math.floor(T.tijd + 1e-9));
    const staven = [...svg.matchAll(/data-staaf="(\d+)" x="[\d.]+" y="[\d.]+" width="([\d.]+)"/g)];
    assert.deepEqual(staven.map(m => +m[1]), [64, 32, 16, 8, 4, 2].slice(0, T.fase + 1));
    for (const m of staven) bijna(+m[2], H.LIJST.staaf * m[1] / 64, .06, 'de staaf is evenredig met het aantal');
  }
});
test('halveren: de halveringstijd is geen gegeven van een oefenvraag, en er staan geen percentages van 1 tot en met 4 halveringstijden in', () => {
  const vraag = INHOUD.match(/kies\(\[\['8 dagen'.*?\]\]\)/)[0];
  assert.ok(!vraag.includes(`'${H.STANDAARD.halveringstijd} ${H.STANDAARD.eenheid}'`));
  const alles = H.teksten().join(' ') + tijden(50).map(t => H.beeld(t).svg.replace(/<[^>]+>/g, ' ')).join(' ');
  for (const pct of ['50%', '25%', '12,5%', '6,25%', '50 %', '25 %', '12,5 %', '6,25 %']) assert.ok(!alles.includes(pct), pct);
});

/* ---------- optellen op de kernkaart ---------- */
test('optellen: zinnen en beelden', () => keur(O));
test('optellen: protonen bij protonen, neutronen bij neutronen', () => {
  const a = O.kern('Ca-48'), b = O.kern('Cm-248'), s = O.som();
  assert.deepEqual([a.naam, a.Z, a.N, b.naam, b.Z, b.N], ['calcium-48', 20, 28, 'curium-248', 96, 152]); assert.deepEqual(s, { Z: 116, N: 180 });
  assert.equal(s.Z + s.N, NUCLIDEN['Ca-48'].A + NUCLIDEN['Cm-248'].A, 'geen deeltje verdwijnt');
  assert.equal(O.tekort(s), 4); assert.deepEqual(O.verdampt(3), { Z: 116, N: 177 }); assert.equal(O.tekort(O.verdampt(3)), 7);
  assert.ok(O.tekort(O.verdampt(3)) > O.tekort(s), 'na het wegschieten is de kern verder van het eiland');
  assert.throws(() => O.kern('Xx-1'));
});
test('optellen: de kern die overblijft bestaat echt, en het eiland ligt waar het lab het tekent', () => {
  const na = O.verdampt(O.STANDAARD.weg), id = `Lv-${na.Z + na.N}`;
  assert.ok(NUCLIDEN[id] && NUCLIDEN[id].Z === na.Z, `${id} staat in de gegevens`);
  const E = O.STANDAARD.eiland, m = PLATEN.match(/<ellipse cx="\$\{X\((\d+)\)\}" cy="\$\{Y\((\d+)\)\}" rx="\$\{(\d+) \* sx\}" ry="\$\{(\d+) \* sz\}"/);
  assert.deepEqual([E.N, E.Z, E.rn, E.rz], m.slice(1).map(Number)); assert.equal(O.STANDAARD.schil, E.N);
  const meeste = Math.max(...Object.values(NUCLIDEN).filter(k => k.Z >= 110).map(k => k.A - k.Z));
  assert.ok(meeste < O.STANDAARD.schil, 'geen gemaakte superzware kern haalt 184 neutronen'); assert.equal(meeste, 177, 'zoals in de uitleg van het lab'); assert.equal(na.N, meeste, 'de kern uit de animatie is de neutronrijkste die gemaakt is');
  assert.equal(na.Z, E.Z, 'de protonen kloppen met het midden van het eiland');
});
test('optellen: elk punt in het beeld staat waar de kaart het legt', () => {
  const stip = (svg, soort) => { const m = svg.match(new RegExp(`data-kern="${soort}" data-n="([\\d.]+)" data-z="(\\d+)" cx="(-?[\\d.]+)" cy="(-?[\\d.]+)"`)); return m && m.slice(1).map(Number); };
  for (const t of tijden(100)) {
    const svg = O.beeld(t).svg, T = O.toestand(t), z = T.zoom;
    for (const [soort, k] of [['licht', O.kern('Ca-48')], ['zwaar', O.kern('Cm-248')]]) { const [n, p, x, y] = stip(svg, soort), [mx, my] = O.opKaart(k.N, k.Z, z); assert.deepEqual([n, p], [k.N, k.Z]); bijna(x, mx, .06); bijna(y, my, .06); }
    const nieuw = stip(svg, 'nieuw');
    if (T.schuif < 1) assert.equal(nieuw, null, 'de som staat er pas als de pijl is aangekomen');
    else { bijna(nieuw[0], 180 - T.weg, 1e-9); assert.equal(nieuw[1], 116); const [mx, my] = O.opKaart(nieuw[0], 116, z); bijna(nieuw[2], mx, .06); bijna(nieuw[3], my, .06); }
    const schil = +svg.match(/data-schil d="M([\d.]+) /)[1]; bijna(schil, O.opKaart(184, 0, z)[0], .06, 'de lijn van 184 neutronen');
  }
  /* de opgetelde pijl eindigt precies op de som */
  const eind = O.beeld(.4).svg.match(/data-pijl="opgeteld" d="M[\d.-]+ [\d.-]+L([\d.]+) ([\d.]+)M/), [sx, sy] = O.opKaart(180, 116, 0);
  bijna(+eind[1], sx, .06); bijna(+eind[2], sy, .06);
});
test('optellen: het tekort in het beeld is geteld vanaf de kern', () => {
  const tekort = t => { const m = O.beeld(t).svg.match(/data-tekort-getal="(\d+)"/); return m && +m[1]; };
  assert.equal(tekort(1 / 3), null); assert.equal(tekort(2 / 3), 4); assert.equal(tekort(1), 7);
  let vorig = 4; for (const t of tijden(100)) { const x = tekort(t); if (x === null) continue; assert.ok(x >= vorig && x <= 7); vorig = x; const n = +O.beeld(t).svg.match(/data-nieuw[^>]*>(\d+) neutronen/)[1]; assert.equal(n + x, 184); }
});
test('optellen: de combinatie staat niet in de oefenvragen, en het nieuwe element wordt niet genoemd', () => {
  const vraag = INHOUD.match(/const \[b, d\] = kies\(\[(.*?)\]\); const z = b\[1\] \+ d\[1\]/)[1], paren = [...vraag.matchAll(/\[\['(\w+)', (\d+), \d+\], \['(\w+)', (\d+), \d+\]\]/g)];
  assert.ok(paren.length >= 8);
  for (const m of paren) assert.ok(!(m[1] === 'Ca' && m[3] === 'Cm'), 'calcium op curium is een oefenvraag');
  /* Een andere oefenvraag (titaan op plutonium) komt ook op 116 uit en vraagt daarna de naam. Die naam staat hier nergens. */
  const naam = ELEMENTEN.find(e => e.Z === O.som().Z).naam, alles = O.teksten().join(' ') + tijden(40).map(t => O.beeld(t).svg).join(' ');
  assert.ok(!alles.toLowerCase().includes(naam), naam);
});
