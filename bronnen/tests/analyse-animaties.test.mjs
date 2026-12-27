/* Afbuigen, de winkelstraat en wisselgeld (Analysetechnieken, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as A from '../../site/scheikunde/analyse/afbuigen.js';
import * as W from '../../site/scheikunde/analyse/winkelstraat.js';
import * as G from '../../site/scheikunde/analyse/wisselgeld.js';
import * as M from '../../site/scheikunde/analyse/model.js';
import { keur, tijden, tel } from './animatie-keuring.mjs';
const bijna = (a, b, marge = 1e-6, wat = '') => assert.ok(Math.abs(a - b) <= marge, `${wat} ${a} is niet ${b}`);
const eigenschap = (svg, naam) => [...svg.matchAll(new RegExp(`<[a-z]+ ${naam}="([^"]*)"[^>]*>`, 'g'))];
const getal = (stuk, naam) => +stuk.match(new RegExp(` ${naam}="([-\\d.]+)"`))[1];

/* ---------- afbuigen ---------- */
const ANDERE_IONEN = { massa: [9, 25, 49], spanning: 1000 };
test('afbuigen: zinnen en beelden', () => { keur(A); keur(A, ANDERE_IONEN); });
test('afbuigen: de straal volgt uit versnellen en afbuigen, en is evenredig met de wortel uit de massa', () => {
  const I = A.ionen(), e = 1.602176634e-19, u = 1.66053906660e-27;
  for (const ion of I) {
    const m = ion.mz * u;
    bijna(.5 * m * ion.v ** 2, e * A.STANDAARD.spanning, 1e-22, 'bewegingsenergie');           // q·U = ½·m·v²
    bijna(e * ion.v * A.STANDAARD.veld, m * ion.v ** 2 / (ion.straal / 100), 1e-20, 'kracht');   // q·v·B = m·v²/r
    bijna(ion.tijd, Math.PI * m / (e * A.STANDAARD.veld) * 1e6, 1e-9, 'tijd');                   // een halve omloop
  }
  assert.deepEqual(I.map(i => Math.round(i.straal)), [20, 30, 40]);
  bijna(I[1].straal / I[0].straal, Math.sqrt(54 / 24), 1e-9); bijna(I[2].straal / I[0].straal, 2, 1e-9);
  assert.ok(I[0].tijd < I[1].tijd && I[1].tijd < I[2].tijd, 'het lichtste ion is er het eerst');
});
test('afbuigen: elk ion blijft op zijn eigen cirkel en landt twee stralen naast de spleet', () => {
  for (const inst of [undefined, ANDERE_IONEN]) {
    const I = A.ionen(inst), px = A.schaal(inst);
    I.forEach((ion, i) => {
      const r = ion.straal * px;
      for (const d of [0, .1, .37, .5, .8, 1]) { const [x, y] = A.plek(i, d, inst); bijna(Math.hypot(x - (A.X0 + r), y - A.Y0), r, 1e-6, 'afstand tot het middelpunt'); assert.ok(y <= A.Y0 + 1e-9, 'in het veld'); }
      bijna(A.plek(i, 1, inst)[0], A.X0 + 2 * r, 1e-6, 'landingsplek');
    });
    bijna(A.X0 + 2 * Math.max(...I.map(i => i.straal)) * px, A.X0 + A.BREED, 1e-6, 'de grootste bocht past');
  }
});
test('afbuigen: de straal staat er pas als het ion er is, en is het getal van het model', () => {
  for (const t of tijden(100)) {
    const S = A.toestand(t), svg = A.beeld(t).svg, I = A.ionen();
    I.forEach((ion, i) => { const tekst = svg.match(new RegExp(`data-straal="${i}"[^>]*>([^<]*)<`))[1]; assert.equal(tekst, S.deel[i] >= 1 ? `${Math.round(ion.straal)} cm` : '?'); });
    assert.equal(tel(svg, 'data-ion='), 3);
  }
  const eind = A.toestand(1); assert.deepEqual(eind.deel, [1, 1, 1]);
});
test('afbuigen: de massa\'s zijn geen pieken uit de spectra van het lab', () => {
  const pieken = new Set(M.STOFFEN ? M.STOFFEN.flatMap(s => s.pieken.map(p => p[0])) : fs.readFileSync(new URL('../../site/scheikunde/analyse/model.js', import.meta.url), 'utf8').match(/pieken: \[\[.*?\]\]\}/g).flatMap(r => [...r.matchAll(/\[(\d+), \d+, '/g)].map(m => +m[1])));
  assert.ok(pieken.size > 20);
  for (const m of A.STANDAARD.massa) assert.ok(!pieken.has(m), `m/z ${m} staat in een spectrum`);
});

/* ---------- de winkelstraat ---------- */
const ANDERE_STOFFEN = { mee: [0.2, 0.6] };
test('winkelstraat: zinnen en beelden', () => { keur(W); keur(W, ANDERE_STOFFEN); });
test('winkelstraat: een stof komt precies zo ver als het deel van de tijd dat ze meeloopt', () => {
  for (const inst of [undefined, ANDERE_STOFFEN]) for (const mee of { ...W.STANDAARD, ...inst }.mee) {
    bijna(W.afstand(1, mee, inst), mee, 1e-9, 'eindafstand');
    let vorige = 0, stil = 0, n = 2000;
    for (let k = 1; k <= n; k++) {
      const f = k / n, a = W.afstand(f, mee, inst);
      assert.ok(a <= f + 1e-9, 'nooit voor het front uit'); assert.ok(a >= vorige - 1e-9, 'nooit terug');
      assert.ok(a - vorige <= 1 / n + 1e-9, 'nooit sneller dan het loopmiddel');
      if (W.hangt(f - 1 / n, mee, inst) && W.hangt(f, mee, inst)) { stil++; bijna(a, vorige, 1e-9, 'wie hangt, staat stil'); }
      vorige = a;
    }
    bijna(stil / n, 1 - mee, .02, 'deel van de tijd dat de stof hangt');
  }
});
test('winkelstraat: wandelaar en vlek staan steeds even hoog, en onder het front', () => {
  for (const t of tijden(120)) {
    const S = W.toestand(t), svg = W.beeld(t).svg;
    const front = getal(svg.match(/<path data-front d="M\d+ ([\d.]+)H/)[0].replace(/d="M\d+ ([\d.]+)H/, ' y="$1" '), 'y');
    bijna(front, W.opHoogte(S.front), .06, 'front');
    S.stof.forEach((st, i) => {
      const w = eigenschap(svg, 'data-wandelaar').find(m => m[1] === String(i))[0], v = eigenschap(svg, 'data-vlek').find(m => m[1] === String(i))[0];
      bijna(getal(w, 'cy'), W.opHoogte(st.afstand), .06, 'wandelaar'); bijna(getal(v, 'cy'), getal(w, 'cy'), 1e-9, 'vlek en wandelaar');
      assert.ok(getal(v, 'cy') >= front - .06, 'de vlek ligt niet boven het front');
    });
  }
  assert.equal(tel(W.beeld(0).svg, 'data-winkel'), 2 * W.STANDAARD.winkels);
});
test('winkelstraat: de verhoudingen zijn geen Rf-waarden uit het lab', () => {
  const rf = M.KLEURSTOFFEN.map(k => k.rf);
  for (const mee of [...W.STANDAARD.mee, ...ANDERE_STOFFEN.mee]) assert.ok(!rf.includes(mee), `${mee} is de Rf van een kleurstof`);
  assert.ok(!/\d,\d/.test(W.teksten().join(' ')), 'er staat geen Rf-waarde in de zinnen');
});

/* ---------- wisselgeld ---------- */
const ANDERE_PROEF = { zuur: 18, stof: 5, per: 2 };
test('wisselgeld: zinnen en beelden', () => { keur(G); keur(G, ANDERE_PROEF); });
test('wisselgeld: heen en terug komen op hetzelfde uit', () => {
  const P = G.proef(); assert.deepEqual(P, { zuur: 20, gereageerd: 12, over: 8 });
  assert.deepEqual(G.terug(P.zuur, P.over, G.STANDAARD.per), { gereageerd: 12, stof: 6 });
  for (const inst of [undefined, ANDERE_PROEF, { zuur: 15, stof: 3, per: 3 }]) { const m = { ...G.STANDAARD, ...inst }, p = G.proef(inst); assert.equal(G.terug(p.zuur, p.over, m.per).stof, m.stof); assert.equal(p.gereageerd + p.over, p.zuur); }
});
test('wisselgeld: de blokjes zijn steeds samen de hele balk, boven en onder gelijk', () => {
  for (const inst of [undefined, ANDERE_PROEF]) for (const t of tijden(100)) {
    const svg = G.beeld(t, inst).svg, P = G.proef(inst), S = G.toestand(t, inst);
    for (const soort of ['euro', 'zuur']) {
      const b = eigenschap(svg, `data-${soort}`).map(m => m[1]);
      assert.equal(b.length, P.zuur); assert.equal(b.filter(x => x === 'weg').length, S.weg); assert.equal(b.filter(x => x === 'geteld').length, S.geteld);
    }
    assert.ok(S.weg <= P.gereageerd && S.geteld <= P.over);
    if (S.geteld) assert.ok(S.weg === P.gereageerd, 'tellen begint pas als de reactie klaar is');
  }
});
test('wisselgeld: het verschil staat er pas na het tellen, en de uitkomst is die van de terugweg', () => {
  for (const t of tijden(100)) {
    const svg = G.beeld(t).svg, S = G.toestand(t);
    if (!S.som) assert.ok(!svg.includes('boodschap: 12') && !svg.includes('gereageerd: 12,0'), `t = ${t}`);
    else { assert.equal(S.geteld, 8); assert.ok(svg.includes('boodschap: 12 euro') && svg.includes('gereageerd: 12,0 mmol') && svg.includes('over: 8,0 mmol')); }
  }
  const eind = G.beeld(1).svg; assert.ok(eind.includes('data-uitkomst="6"') && eind.includes('12,0 mmol : 2 = 6,0 mmol stof')); assert.equal(tel(eind, 'data-stof'), 6);
});
test('wisselgeld: andere getallen dan de oefenvraag over terugtitratie', () => {
  for (let k = 0; k < 50; k++) { const r = M.maakTerug(); assert.notEqual(r.nH, G.STANDAARD.zuur); assert.notEqual(Math.round(r.nRest * 100), 800); }
});
