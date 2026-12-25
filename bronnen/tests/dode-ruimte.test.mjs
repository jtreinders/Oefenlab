/* De dode ruimte: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, FASEN, WACHT, verseLucht, lucht, standen, toestand, teksten, beeld, liter, opAs } from '../../site/biologie/gaswisseling/dode-ruimte.js';
import * as M from '../../site/biologie/gaswisseling/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  undefined,                                        // zoals in Gaswisseling en hemoglobine, stap Dode ruimte
  { model: { teug: 1.1, dood: .2, rest: .4 } }      // een variant: andere getallen
];
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"
const TIJDEN = [...STIL, .01, .05, .07, .1, .15, .19, .21, .27, .3, .35, .39, .45, .5, .55, .59, .61, .67, .7, .75, .79, .83, .87, .9, .95, .99];
const lees = p => readFileSync(new URL(`../../site/biologie/gaswisseling/${p}`, import.meta.url), 'utf8');
const som = d => d.vers + d.gebruikt;

test('het rekenmodel: verse lucht per teug = teug − dode ruimte, net als in het lab', () => {
  bijna(verseLucht(), .65); assert.equal(STANDAARD.dood, M.dodeRuimte);
  for (const teug of [.3, .5, .8, 1.1]) bijna(verseLucht({ ...STANDAARD, teug }), M.ventilatie({ teug, frequentie: 1, luchtdruk: 101.3 }).alveolair);
  assert.equal(verseLucht({ teug: .1, dood: .15 }), 0);
  assert.throws(() => toestand(0, { model: { teug: .15, dood: .15 } }), /teug moet groter/);   // dan kloppen de zinnen niet meer
});
test('er gaat geen lucht verloren en de luchtwegen zijn altijd precies vol', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), totaal = m.teug + m.dood + m.rest;
    for (let i = 0; i <= 1000; i++) {
      const S = toestand(i / 1000, inst), D = S.delen;
      bijna(som(D.buiten) + som(D.wegen) + som(D.blaasjes), totaal); bijna(som(D.wegen), m.dood);
      bijna(som(D.blaasjes), m.rest + S.s); bijna(som(D.buiten), m.teug - S.s);                      // de longblaasjes rekken mee met wat is ingeademd
      bijna(S.eind, S.s + m.dood + m.rest); assert.ok(S.s >= -1e-12 && S.s <= m.teug + 1e-12);
      /* de pakketten sluiten aan, van de buitenkant van de teug tot het eind van de longblaasjes */
      let x = S.s - m.teug; for (const p of S.pakketten) { bijna(p.van, x); assert.ok(p.tot > p.van); x = p.tot; } bijna(x, S.eind);
    }
  }
});
test('de volgorde: eerst gebruikte lucht terug, dan verse lucht, en het laatste stuk blijft staan', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), V = verseLucht(m);
    /* inademen: tot de dode ruimte voorbij is, komt er geen verse lucht in de longblaasjes */
    for (let s = 0; s <= m.teug + 1e-9; s += m.teug / 200) {
      const L = lucht(s, 0, m);
      bijna(L.delen.blaasjes.vers, Math.max(0, s - m.dood)); bijna(L.bereikt, Math.max(0, s - m.dood));
      bijna(L.delen.blaasjes.gebruikt, m.rest + Math.min(s, m.dood)); bijna(L.delen.wegen.vers, Math.min(s, m.dood));
    }
    /* gaswisseling: alleen de lucht in de longblaasjes verandert, de luchtwegen blijven wat ze waren */
    for (const g of [.25, .5, 1]) { const L = lucht(m.teug, g, m); bijna(L.delen.blaasjes.vers, V * (1 - g)); bijna(L.delen.wegen.vers, m.dood); assert.equal(L.delen.wegen.gebruikt, 0); bijna(L.bereikt, V); }
    /* uitademen: eerst gaat de verse lucht uit de luchtwegen ongebruikt naar buiten, daarna gebruikte lucht */
    for (let uit = 0; uit <= m.teug + 1e-9; uit += m.teug / 200) {
      const L = lucht(m.teug - uit, 1, m);
      bijna(L.delen.buiten.vers, Math.min(uit, m.dood)); bijna(L.delen.buiten.gebruikt, Math.max(0, uit - m.dood)); bijna(L.delen.blaasjes.vers, 0);
    }
    /* na afloop: de luchtwegen zijn weer vol gebruikte lucht, en van de teug kwam V in de longblaasjes */
    const E = toestand(1, inst), B = toestand(0, inst);
    bijna(E.delen.wegen.gebruikt, m.dood); bijna(E.delen.buiten.gebruikt, V); bijna(E.delen.buiten.vers, m.dood); bijna(E.delen.buiten.gebruikt + E.delen.buiten.vers, m.teug);
    bijna(B.delen.wegen.gebruikt, m.dood); bijna(B.delen.buiten.vers, m.teug); bijna(som(E.delen.blaasjes), som(B.delen.blaasjes));
  }
});
test('de afgesproken beelden: de zes stilstaande beelden, elk in een eigen fase', () => {
  const S = STIL.map(t => toestand(t));
  assert.deepEqual(S.map(x => x.fase), [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(S.map(x => [liter(x.s), x.g, liter(x.bereikt)].join(' ')), ['0,00 0 0,00', '0,15 0 0,00', '0,80 0 0,65', '0,80 1 0,65', '0,65 1 0,65', '0,00 1 0,65']);
  assert.deepEqual(S.map(x => x.richting), [0, 0, 0, 0, 0, 0]); assert.deepEqual(S.map(x => x.wisselt), [false, false, false, true, false, false]);
  assert.deepEqual(S.map(x => x.binnen), [false, false, true, true, true, true]);
  for (const inst of VARIANTEN) {
    const m = model(inst), K = standen(m); assert.equal(K.length, FASEN);
    STIL.forEach((t, i) => {
      for (const d of [0, .2 * WACHT * .9]) { const x = toestand(Math.min(1, t + d), inst); bijna(x.s, K[i].s); assert.equal(x.g, K[i].g); assert.equal(x.fase, i); assert.equal(x.richting, 0); }   // het beeld staat eerst stil
      if (i) { const voor = toestand(t - .002, inst); assert.equal(voor.fase, i - 1); bijna(voor.s, K[i].s, .001); }                                                           // en er is geen sprong naar toe
    });
    /* de kolom gaat alleen naar binnen bij het inademen en alleen naar buiten bij het uitademen */
    let vorig = toestand(0, inst);
    for (let i = 1; i <= 1000; i++) {
      const x = toestand(i / 1000, inst), d = x.s - vorig.s;
      if (i <= 400) assert.ok(d >= -1e-12); else if (i <= 600) bijna(d, 0); else assert.ok(d <= 1e-12);
      if (x.richting) assert.equal(Math.sign(d), x.richting); assert.ok(x.g >= vorig.g && Math.abs(d) < m.teug / 100);
      vorig = x;
    }
  }
});
test('eigen getallen: niet de antwoorden van de oefenvragen over de dode ruimte', () => {
  const vragen = lees('vragen.js');
  assert.ok(vragen.includes("const t = kies([.45, .5, .55, .6]), f = kies([12, 14, 15, 16]); return vent('verse-lucht'"), 'de vraag verse-lucht is veranderd: leg de animatie er opnieuw naast');
  assert.ok(vragen.includes("const s = kies([.15, .2, .25]), f = kies([12, 15, 20]); return vent('snorkel'"), 'de vraag snorkel is veranderd: leg de animatie er opnieuw naast');
  assert.ok(vragen.includes('Persoon P ademt 30 keer per minuut 0,30 L. Persoon Q ademt 10 keer per minuut 0,90 L.'), 'de vraag diep-of-snel is veranderd: leg de animatie er opnieuw naast');
  assert.ok(lees('uitleghulp.js').includes("doodAnimatie('dode-ruimte');"), 'het lab gebruikt de instelling die hier getest wordt');
  const teugen = [.45, .5, .55, .6, .3, .9], antwoorden = new Set();
  for (const t of [.45, .5, .55, .6]) for (const f of [12, 14, 15, 16]) { antwoorden.add(liter(t - .15)); antwoorden.add(liter((t - .15) * f)); }
  for (const s of [.15, .2, .25]) for (const f of [12, 15, 20]) { antwoorden.add(liter(.6 - .15 - s)); antwoorden.add(liter((.6 - .15 - s) * f)); }
  for (const a of [4.5, 7.5]) antwoorden.add(liter(a));
  assert.ok(!teugen.some(t => Math.abs(t - STANDAARD.teug) < 1e-9), 'een andere teug dan in de oefenvragen');
  /* de teug en wat ervan aankomt zijn geen antwoord; de dode ruimte zelf staat in elke vraag gegeven */
  for (const g of [liter(STANDAARD.teug), liter(verseLucht())]) assert.ok(!antwoorden.has(g), `${g} is een antwoord van een oefenvraag`);
  /* ook niet het getal uit de uitlegstap zelf (een teug van 0,5 L) */
  assert.ok(lees('inhoud.js').includes('Van een teug van 0,5 L komt dus 0,35 L verse lucht'));
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of TIJDEN) {
    const m = model(inst), { svg, tekst } = beeld(t, inst), S = toestand(t, inst), X = v => opAs(v, m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg));
    /* de getallen rechts: de teug, wat in de longblaasjes kwam en (als de teug binnen is) wat in de luchtwegen bleef */
    const gezien = Object.fromEntries([...svg.matchAll(/data-vol="([a-z]+)"[^>]*>([\d,]+)</g)].map(x => [x[1], x[2]]));
    const hoort = { teug: liter(m.teug), bereikt: liter(S.bereikt) }; if (S.binnen) hoort.niet = liter(m.teug - S.bereikt);
    assert.deepEqual(gezien, hoort, `t = ${t}`);
    if (S.binnen) { bijna(S.bereikt, verseLucht(m)); assert.equal(gezien.niet, liter(m.dood)); }
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(x => x[1]).filter(x => !/^\d,\d\d$/.test(x)), []);
    /* de pakketten staan op de plek van hun volume: één lengte is één volume */
    const rechthoeken = [...svg.matchAll(/data-pakket="([a-z]+)" x="([\d.]+)" y="\d+" width="([\d.]+)"/g)];
    assert.equal(rechthoeken.length, S.pakketten.length);
    S.pakketten.forEach((p, i) => { assert.equal(rechthoeken[i][1], p.soort); bijna(+rechthoeken[i][2], X(p.van), .06); bijna(+rechthoeken[i][3], X(p.tot) - X(p.van), .11); });
    /* de wand van de longblaasjes eindigt waar de lucht eindigt */
    const kap = svg.match(/data-kap d="M[\d.]+ \d+L([\d.]+) /); bijna(+kap[1] + 6, X(S.eind), .06);
    /* de haken: boven het deel dat in de longblaasjes kwam en boven het deel dat bleef staan */
    const haken = Object.fromEntries([...svg.matchAll(/data-haak="([a-z]+)" d="M([\d.]+) \d+V\d+H([\d.]+)V/g)].map(x => [x[1], [+x[2], +x[3]]]));
    if (S.bereikt > .01) { bijna(haken.bereikt[0], X(S.s - S.bereikt), .06); bijna(haken.bereikt[1], X(S.s), .06); bijna((haken.bereikt[1] - haken.bereikt[0]) / (X(1) - X(0)), S.bereikt, .002); }
    assert.equal('niet' in haken, S.binnen); if (S.binnen) { bijna(haken.niet[0], X(S.s - m.teug), .06); bijna(haken.niet[1], X(S.s - S.bereikt), .06); }
    /* pijlpunten alleen als de kolom beweegt, in de richting waarin hij beweegt; O₂-pijlen alleen bij de gaswisseling */
    const pijlen = [...svg.matchAll(/data-stroom="(-?1)"/g)].map(x => +x[1]);
    assert.equal(pijlen.length > 0, S.richting !== 0, `t = ${t}`); assert.ok(pijlen.every(r => r === S.richting));
    assert.equal(svg.includes('data-o2'), S.wisselt); assert.ok(svg.includes(`data-stand="${S.richting}"`));
    for (const naam of ['buiten', 'luchtwegen', 'longblaasjes', 'bloed', 'verse lucht', 'gebruikte lucht']) assert.ok(svg.includes(`>${naam}<`));
  }
  /* alles past in de tekening */
  for (const inst of VARIANTEN) { const m = model(inst); bijna(opAs(-m.teug, m), 14); bijna(opAs(m.teug + m.dood + m.rest, m), 346); }
});
test('pijlpunten zitten aan de lucht vast: ze schuiven precies zo ver op als de kolom', () => {
  const plek = t => [...beeld(t).svg.matchAll(/data-stroom="-?1" d="M([\d.]+) /g)].map(x => +x[1]);
  for (const [a, b] of [[.3, .31], [.9, .91]]) {
    const A = toestand(a), B = toestand(b), pa = plek(a), pb = plek(b), d = opAs(B.s) - opAs(A.s);
    assert.ok(pa.length >= 3 && A.richting === B.richting && A.richting !== 0);
    assert.ok(pa.some(x => pb.some(y => Math.abs(y - x - d) < .11)), 'een pijlpunt is met de kolom meegegaan');
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  const svg = beeld(.5).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
  assert.ok(maten.length >= 10 && maten.every(x => x >= 14)); const g = [...svg.matchAll(/data-vol="[a-z]+" font-size="(\d+)"/g)]; assert.equal(g.length, 3); for (const x of g) assert.equal(+x[1], 19);
});
test('elke fase heeft één vaste zin, met alleen getallen uit het model', () => {
  for (const inst of VARIANTEN) {
    const m = model(inst), T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    const mag = new Set([liter(m.teug), liter(m.dood), liter(verseLucht(m))]);
    T.forEach((z, i) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      for (const x of z.match(/\d+(,\d+)?/g) || []) assert.ok(mag.has(x), `fase ${i}: ${x}`);
      assert.equal(beeld(STIL[i], inst).tekst, z);
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      if (i < FASEN - 1) for (const f of [.01, .5, .99]) assert.equal(beeld((i + f) / (FASEN - 1), inst).tekst, z);
    });
    assert.ok(T[2].includes(liter(verseLucht(m))) && T[5].includes(liter(verseLucht(m))) && T[5].includes(liter(m.teug)) && T[0].includes(liter(m.dood)));
  }
  bijna(STANDAARD.teug - verseLucht(), STANDAARD.dood);   // de drie getallen in de laatste zin tellen op
});
