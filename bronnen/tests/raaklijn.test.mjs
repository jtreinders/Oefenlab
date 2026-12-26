/* De raaklijn: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, model, plaats, punten, afgeleide, steilheid, afstand, toestand, teksten, beeld, assen, opGrafiek, lijnstuk, ms, sec } from '../../site/natuurkunde/natuurwetten-modellen/raaklijn.js';
import * as LAB from '../../site/natuurkunde/natuurwetten-modellen/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                                                                   // zoals in Natuurwetten en modellen, stap De raaklijn
  { model: { a: .5, moment: 3, links: 2, rechts: 1, afstanden: [1.5, 1, .6, .3, .1, 0] } }     // een variant: andere getallen, geen kopie
];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .03, .09, .11, .15, .19, .27, .33, .39, .45, .51, .58, .66, .71, .79, .85, .93, .97, .999];

test('het model: beide punten liggen op de grafiek, links en rechts van het moment', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    for (const d of [...m.afstanden, .37, 1.234]) {
      const { p, q } = punten(d, m);
      bijna(p[1], m.a * p[0] ** 2); bijna(q[1], m.a * q[0] ** 2);
      bijna(m.moment - p[0], m.links * d); bijna(q[0] - m.moment, m.rechts * d);
      assert.ok(p[0] >= -1e-12 && p[0] <= m.moment && q[0] >= m.moment);
    }
    bijna(punten(0, m).p[0], m.moment); assert.deepEqual(punten(0, m).p, punten(0, m).q);
  }
});
test('het model: de steilheid van de lijn is Δx/Δt tussen de twee punten', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    for (const d of [...m.afstanden.slice(0, -1), .37, 1.234]) {
      const { p, q } = punten(d, m), s = steilheid(d, m);
      bijna(s, (q[1] - p[1]) / (q[0] - p[0]));
      bijna(p[1] + s * (q[0] - p[0]), q[1]);   // de lijn door het ene punt gaat ook door het andere
    }
  }
});
test('hoe dichter de punten bij elkaar, hoe dichter de steilheid bij die van de raaklijn', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), raak = steilheid(0, m);
    bijna(raak, afgeleide(m.moment, m)); bijna(raak, 2 * m.a * m.moment);
    /* de afgeleide zelf nagerekend met twee punten die bijna samenvallen */
    bijna((plaats(m.moment + 1e-6, m) - plaats(m.moment - 1e-6, m)) / 2e-6, raak, 1e-6);
    const verschil = m.afstanden.map(d => Math.abs(steilheid(d, m) - raak));
    for (let i = 1; i < FASEN; i++) assert.ok(verschil[i] < verschil[i - 1], 'het verschil met de raaklijn wordt in elk beeld kleiner');
    assert.equal(verschil[FASEN - 1], 0);
    /* het verschil is evenredig met de afstand: half zo ver uit elkaar, half zo groot verschil */
    bijna((steilheid(.2, m) - raak) / (steilheid(.1, m) - raak), 2, 1e-9);
    bijna(steilheid(1e-7, m), raak, 1e-6);   // geen sprong op het moment dat de punten samenvallen
    /* de lijn draait echt: een lijn door twee punten even ver van het moment zou bij een parabool niet draaien */
    assert.notEqual(m.links, m.rechts); assert.ok(verschil[0] > .2);
  }
});
test('de standaardgetallen: van 1,20 m/s naar 0,80 m/s', () => {
  assert.deepEqual(STANDAARD.afstanden.map(d => ms(steilheid(d))), ['1,20', '1,00', '0,90', '0,84', '0,81', '0,80']);
  assert.deepEqual(STANDAARD.afstanden.map(d => { const { p, q } = punten(d); return [sec(p[0]), sec(q[0])]; }), [['0', '6'], ['1', '4'], ['1,5', '3'], ['1,8', '2,4'], ['1,95', '2,1'], ['2', '2']]);
  /* na afronden op twee decimalen is elk beeld anders: de leerling ziet het getal in elk beeld veranderen */
  for (const inst of VARIANTEN) { const m = model(inst); assert.equal(new Set(m.afstanden.map(d => ms(steilheid(d, m)))).size, FASEN); }
});
test('eigen getallen: de animatie toont nooit het antwoord van de oefenvraag over de raaklijn', () => {
  const m = model(), gen = LAB.LEVELS.find(l => l.title === 'Raaklijn en afgeleide').gens.find(g => g.name === 'e4Raaklijn'); assert.ok(gen, 'de vraag over de raaklijn bestaat nog');
  const getoond = []; for (let t = 0; t <= 1.0001; t += .002) getoond.push(toestand(Math.min(1, t)).steilheid);
  const laag = Math.min(...getoond), hoog = Math.max(...getoond);
  /* een andere grafiek dan de vragen en dan het beeld van het lab */
  for (const f of LAB.FUNS) assert.ok([1, 2, 3].some(t => Math.abs(f.f(t) - plaats(t, m)) > .1), `${f.id} is dezelfde grafiek`);
  for (let i = 0; i < 80; i++) {
    const v = gen(); assert.equal(v.tag, 'raaklijn');
    const antwoord = Math.abs(v.steps.find(s => s.kern).ans), marge = .1 * antwoord + .05;
    assert.ok(antwoord < laag - marge || antwoord > hoog + marge, `de animatie komt langs ${antwoord} m/s, het antwoord van een oefenvraag: kies andere getallen`);
  }
  /* ook niet het voorbeeld uit de hulptekst zelf */
  assert.ok(laag > .3 + .1);
});
test('de tijdlijn: zes stilstaande beelden, elk het begin van een eigen fase, zonder sprong', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst);
    assert.deepEqual(STIL.map(t => afstand(t, m).fase), [0, 1, 2, 3, 4, 5]);
    STIL.forEach((t, i) => bijna(afstand(t, m).afstand, m.afstanden[i], 1e-12));
    assert.equal(afstand(1, m).afstand, 0);
    /* de eerste helft van een fase staat het beeld stil */
    for (let i = 0; i < FASEN - 1; i++) for (const f of [.1, .3, .49]) assert.equal(afstand(STIL[i] + f / (FASEN - 1), m).afstand, m.afstanden[i]);
    /* de punten schuiven alleen naar elkaar toe, en vlak voor een nieuw beeld staan ze er al bijna */
    let vorige = Infinity;
    for (let t = 0; t <= 1; t += .001) { const d = afstand(t, m).afstand; assert.ok(d <= vorige + 1e-12); vorige = d; }
    for (let i = 1; i < FASEN; i++) bijna(afstand(STIL[i] - 1e-7, m).afstand, m.afstanden[i], 1e-5);
  }
});
test('een instelling die niet bij de zinnen of het beeld past, wordt geweigerd', () => {
  assert.throws(() => model({ model: { afstanden: [2, 1, .5, 0] } }));
  assert.throws(() => model({ model: { afstanden: [2, 1, .5, .2, .05, .01] } }));
  assert.throws(() => model({ model: { afstanden: [2, 1, 1, .2, .05, 0] } }));
  assert.throws(() => model({ model: { links: 2 } }), 'even ver links als rechts: de lijn draait niet');
  assert.throws(() => model({ model: { moment: 1 } }), 'het linker punt valt buiten de grafiek');
});
test('elk getal en elke plek in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), S = toestand(t, inst), A = assen(m), { svg, tekst } = beeld(t, inst);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined|Infinity/.test(svg));
    assert.equal(S.afstand, afstand(t, m).afstand); assert.equal(S.raak, S.afstand === 0); assert.equal(S.raak, t === 1);
    bijna(S.steilheid, steilheid(S.afstand, m));
    /* de steilheid als getal */
    const g = svg.match(/data-steilheid="([\d.]+)"[^>]*>([\d,]+)</); assert.ok(g, 'de steilheid staat erbij');
    bijna(+g[1], S.steilheid, 1e-4); assert.equal(g[2], ms(S.steilheid));
    /* de punten staan op de plek van het model, op de grafiek */
    const cirkel = k => { const r = svg.match(new RegExp(`data-punt="${k}" cx="([\\d.]+)" cy="([\\d.]+)"`)); return r ? [+r[1], +r[2]] : null; };
    const P = opGrafiek(...S.p, m), Q = opGrafiek(...S.q, m);
    if (S.raak) { const r = cirkel('raak'); bijna(r[0], P[0], .06); bijna(r[1], P[1], .06); assert.ok(!cirkel('p') && !cirkel('q')); }
    else { for (const [k, W] of [['p', P], ['q', Q]]) { const r = cirkel(k); bijna(r[0], W[0], .06); bijna(r[1], W[1], .06); } assert.ok(!cirkel('raak')); }
    /* de lijn gaat door beide punten en houdt op bij de rand van de grafiek */
    const L = svg.match(/data-lijn="([a-z-]+)" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/); assert.ok(L);
    assert.equal(L[1], S.raak ? 'raaklijn' : 'twee-punten');
    const [x1, y1, x2, y2] = L.slice(2).map(Number), opLijn = W => Math.abs((x2 - x1) * (W[1] - y1) - (y2 - y1) * (W[0] - x1)) / Math.hypot(x2 - x1, y2 - y1);
    assert.ok(opLijn(P) < .25 && opLijn(Q) < .25, `t = ${t}: de lijn gaat niet door de punten`);
    const [linksonder, rechtsboven] = [opGrafiek(0, 0, m), opGrafiek(A.tmax, A.xmax, m)];
    assert.ok(x1 >= linksonder[0] - .06 && x2 <= rechtsboven[0] + .06 && Math.max(y1, y2) <= linksonder[1] + .06 && Math.min(y1, y2) >= rechtsboven[1] - .06, 'de lijn blijft binnen de grafiek');
    assert.ok(x2 - x1 > 150, 'de lijn is lang genoeg om haar richting te zien');
    /* de steilheid van de getekende lijn, teruggerekend uit de tekening, is het getal dat erbij staat */
    const perS = opGrafiek(1, 0, m)[0] - opGrafiek(0, 0, m)[0], perM = opGrafiek(0, 0, m)[1] - opGrafiek(0, 1, m)[1];
    bijna(-(y2 - y1) / perM / ((x2 - x1) / perS), S.steilheid, .01);
    /* het stuk op de tijd-as is zo breed als de tijd tussen de punten; weg als ze samenvallen */
    const stuk = svg.match(/data-stuk="([\d.-]+)"/); assert.equal(!!stuk, !S.raak); if (stuk) bijna(+stuk[1], Q[0] - P[0], .06);
    /* het moment staat op zijn plek, en de legenda zegt welke lijn het is */
    bijna(+svg.match(/data-moment="([\d.]+)"/)[1], opGrafiek(m.moment, 0, m)[0], .06);
    assert.equal(svg.match(/data-legenda[^>]*>([^<]+)</)[1], S.raak ? 'raaklijn' : 'lijn door twee punten');
    /* de getallen langs de assen staan op hun plek */
    const as = k => [...svg.matchAll(new RegExp(`data-as="${k}" x="([\\d.]+)" y="([\\d.]+)"[^>]*>([\\d,]+)<`, 'g'))].map(x => [+x[1], +x[2], +x[3].replace(',', '.')]);
    assert.deepEqual(as('t').map(x => x[2]), A.t); assert.deepEqual(as('x').map(x => x[2]), A.x);
    for (const [x, , w] of as('t')) bijna(x, opGrafiek(w, 0, m)[0], .06);
    for (const [, y, w] of as('x')) bijna(y - 5, opGrafiek(0, w, m)[1], .06);
    assert.ok(A.t.length >= 3 && A.t.length <= 6 && A.x.length >= 3 && A.x.length <= 6);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    const los = [...svg.matchAll(/<(text|tspan)([^>]*)>([^<]*\d[^<]*)</g)];
    for (const x of los) assert.ok(/data-(steilheid|as)=/.test(x[2]) && /^\d+(,\d+)?$/.test(x[3]), `los getal in het beeld: ${x[3]}`);
    assert.equal(los.length, 1 + A.t.length + A.x.length);
  }
});
test('de grafiek in het beeld is de grafiek van het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), d = beeld(.4, inst).svg.match(/data-grafiek d="M([^"]+)"/)[1].split('L').map(p => p.split(' ').map(Number));
    assert.equal(d.length, 61);
    const perS = opGrafiek(1, 0, m)[0] - opGrafiek(0, 0, m)[0], x0 = opGrafiek(0, 0, m)[0];
    for (const [x, y] of d) bijna(y, opGrafiek(0, plaats((x - x0) / perS, m), m)[1], .5);
    assert.ok(d.at(-1)[1] >= opGrafiek(0, assen(m).xmax, m)[1] - .06, 'de grafiek blijft onder de bovenrand');
    /* de eerste twee punten passen ruim in het beeld */
    const { q } = punten(m.afstanden[0], m), A = assen(m); assert.ok(q[0] < A.tmax && q[1] < A.xmax);
    const [[ta, xa], [tb, xb]] = lijnstuk([1, 1], .5, m); bijna(xa, 1 + .5 * (ta - 1)); bijna(xb, 1 + .5 * (tb - 1)); assert.ok(ta >= 0 && tb <= A.tmax);
  }
});
test('letters in het beeld zijn minstens 14 px, de steilheid 19 px', () => {
  for (const t of STIL) {
    const svg = beeld(t).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 6 && maten.every(x => x >= 14));
    assert.equal(+svg.match(/data-steilheid="[\d.]+" font-size="(\d+)"/)[1], 19);
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    T.forEach((z, i) => {
      const { p, q } = punten(m.afstanden[i], m), mag = new Set([sec(p[0]), sec(q[0]), sec(m.moment), ms(steilheid(m.afstanden[i], m))]);
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.ok(z.includes(`${ms(steilheid(m.afstanden[i], m))} m/s`), `fase ${i} noemt de steilheid van haar beeld`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld(STIL[i] + f / (FASEN - 1), inst).tekst, z);
    });
    assert.ok(T[0].includes('gemiddelde snelheid') && T[5].includes('raaklijn') && !T.slice(0, 5).some(z => z.includes('raaklijn')));
  }
});
test('de hulptekst heeft de animatie, en het lab registreert haar', () => {
  const tekst = readFileSync(new URL('../../site/natuurkunde/natuurwetten-modellen/uitleghulp.js', import.meta.url), 'utf8'), a = tekst.indexOf("'ra-raaklijn': {"), snap = tekst.slice(a, tekst.indexOf('meer:', a));
  assert.ok(a > 0 && snap.includes('data-uh-anim="raaklijn-twee-punten"') && tekst.includes("raaklijnAnimatie('raaklijn-twee-punten')"));
  assert.equal(tekst.split('data-uh-anim="raaklijn-twee-punten"').length, 2, 'alleen bij de stap De raaklijn');
  /* de hulptekst noemt geen steilheid uit de animatie: haar eigen voorbeeld blijft een ander voorbeeld */
  const eigen = new Set(STANDAARD.afstanden.map(d => ms(steilheid(d)))), genoemd = [...snap.replace(/<[^>]+>/g, '').matchAll(/(\d+,\d+) m\/s/g)].map(x => x[1]);
  assert.ok(genoemd.length >= 1); for (const x of genoemd) assert.ok(!eigen.has(x), `${x} m/s staat ook in de animatie`);
});
