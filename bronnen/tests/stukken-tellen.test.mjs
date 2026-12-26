/* Hoeveel stukken?: de rekenregel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STANDAARD, MINAFSTAND, MATEN, aantal, stukken, fasen, grenzen, toestand, teksten, beeld, opRing, opLijn } from '../../site/biologie/dna-veranderen/stukken.js';
import * as LAB from '../../site/biologie/dna-veranderen/model.js';
import { HULP } from '../../site/biologie/dna-veranderen/uitleghulp.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const lees = pad => readFileSync(new URL('../../site/biologie/dna-veranderen/' + pad, import.meta.url), 'utf8');
const VARIANTEN = [
  undefined,                                                                                                                   // zoals in DNA veranderen, stap Hoeveel stukken?
  { ring: { naam: 'plasmide', lid: 'het' }, recht: { naam: 'chromosoom', lid: 'het' }, model: { plekken: [.3, .7, .5, .15] } }    // een variant: andere namen en andere knippen
];
const plekken = inst => (inst && inst.model ? inst.model : STANDAARD).plekken;
const stil = inst => { const n = plekken(inst).length; return Array.from({ length: n + 1 }, (_, i) => i / n); };   // de beelden bij "minder beweging"
const tijden = inst => { const n = plekken(inst).length, uit = [...stil(inst), .999]; for (let k = 0; k < n; k++) for (const u of [.02, .1, .19, .21, .3, .4, .54, .549, .55, .551, .6, .7, .79, .81, .9, .98]) uit.push((k + u) / n); return uit; };
const tekstGetallen = svg => [...svg.matchAll(/<(text|tspan)([^>]*)>([^<]*\d[^<]*)</g)].map(x => ({ attr: x[2], tekst: x[3] }));
const tel = (svg, re) => (svg.match(re) || []).length;

test('de rekenregel: een rechte streng geeft één stuk meer dan er knippen zijn, een ring evenveel (en heel blijft hij één stuk)', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map(k => aantal(k, false)), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map(k => aantal(k, true)), [1, 1, 2, 3, 4, 5, 6, 7]);
  for (let k = 0; k <= 20; k++) {
    assert.equal(aantal(k, false), k + 1); assert.equal(aantal(k, true), k === 0 ? 1 : k);
    assert.equal(aantal(k, false) - aantal(k, true), k === 0 ? 0 : 1, 'vanaf de eerste knip loopt de ring één achter');
    if (k) { assert.equal(aantal(k, false) - aantal(k - 1, false), 1); assert.equal(aantal(k, true) - aantal(k - 1, true), k === 1 ? 0 : 1, 'alleen de eerste knip in de ring geeft geen stuk erbij'); }
  }
});
test('de stukken één voor één uitgeteld: hetzelfde aantal als de rekenregel, samen de hele lengte, en hetzelfde als het rekenmodel van het lab', () => {
  for (const inst of VARIANTEN) {
    const P = plekken(inst);
    for (let k = 0; k <= P.length; k++) {
      const gedaan = P.slice(0, k), ring = stukken(gedaan, true), recht = stukken(gedaan, false);
      assert.equal(ring.length, aantal(k, true)); assert.equal(recht.length, aantal(k, false));
      for (const S of [ring, recht]) { bijna(S.reduce((a, b) => a + b.tot - b.van, 0), 1); S.forEach((b, i) => { assert.ok(b.tot > b.van); if (i) bijna(b.van, S[i - 1].tot); }); }
      assert.equal(recht[0].van, 0); assert.equal(recht.at(-1).tot, 1);                       // de rechte streng houdt zijn twee uiteinden
      assert.equal(!!ring[0].heel, k === 0); if (k) bijna(ring.at(-1).tot, ring[0].van + 1);   // de ring sluit op zichzelf aan
      /* de ring en de rechte streng krijgen dezelfde knippen */
      assert.deepEqual(recht.slice(1).map(b => b.van), [...gedaan].sort((a, b) => a - b)); if (k) assert.deepEqual(ring.map(b => b.van), [...gedaan].sort((a, b) => a - b));
      /* het lab rekent met basenparen op een plasmide: dezelfde plekken geven daar even veel stukken, met dezelfde lengtes */
      const bp = gedaan.map(p => Math.round(p * LAB.LEN));
      assert.deepEqual(LAB.stukkenRond(bp).map(x => x / LAB.LEN), ring.map(b => +(b.tot - b.van).toFixed(6)));
      assert.deepEqual(LAB.stukkenRecht(bp, LAB.LEN).map(x => x / LAB.LEN), recht.map(b => +(b.tot - b.van).toFixed(6)));
    }
  }
});
test('de standaardknippen: zes, in een vaste volgorde, en de afgesproken tellers', () => {
  assert.deepEqual(STANDAARD.plekken, [.56, .25, .88, .4, .1, .72]); assert.equal(fasen(), 7); assert.equal(fasen(VARIANTEN[1]), 5);
  assert.deepEqual(stil().map(t => { const S = toestand(t); return [S.knippen, S.ring.length, S.recht.length]; }), [[0, 1, 1], [1, 1, 2], [2, 2, 3], [3, 3, 4], [4, 4, 5], [5, 5, 6], [6, 6, 7]]);
  assert.deepEqual(stil(VARIANTEN[1]).map(t => { const S = toestand(t, VARIANTEN[1]); return [S.knippen, S.ring.length, S.recht.length]; }), [[0, 1, 1], [1, 1, 2], [2, 2, 3], [3, 3, 4], [4, 4, 5]]);
  /* het lab gebruikt de instelling die hier getest wordt, in de hulp bij de stap Hoeveel stukken? */
  assert.ok(lees('uitleghulp.js').includes("stukkenAnimatie('stukken-tellen');"));
  assert.ok(HULP['k-stukken'].snap.includes('data-uh-anim="stukken-tellen"'));
  /* een instelling die niet te tekenen is of waar de zinnen niet bij passen, wordt geweigerd */
  for (const p of [[.5], [], [.5, .5], [.5, .55], [.02, .5], [.5, .97], [.1, .95], [.1, .2, .3, .4, .5, .6, .7, .8, .9], 'x']) assert.throws(() => beeld(0, { model: { plekken: p } }), JSON.stringify(p));
  assert.ok(MINAFSTAND * (MATEN.LX1 - MATEN.LX0) > 2 * MATEN.KIER + 3, 'het kortste stuk van de rechte streng blijft zichtbaar tussen twee kieren');
});
test('eigen aantallen: de animatie eindigt voorbij elk antwoord van de oefenvragen, en noemt geen lengtes of enzymen', () => {
  const bron = lees('vragen.js');
  assert.ok(bron.includes("const n = kies([1, 2, 3, 4]), recht = kies([true, false]), a = recht ? n + 1 : n; return vr('aantal'"), 'de vraag over het aantal stukken is veranderd: leg de animatie er opnieuw naast');
  assert.ok(bron.includes("const es = kies([['EcoRI', 'BamHI'], ['EcoRI', 'HindIII'], ['BamHI', 'HindIII'], ['EcoRI', 'BamHI', 'HindIII']]), [L, sc] = kaartVraag(es); return vr('hoeveel'"), 'de vraag over het plasmide is veranderd: leg de animatie er opnieuw naast');
  /* de antwoorden van die twee vragen. De tellers lopen onderweg langs kleine aantallen (dat is de rekenregel zelf, die ook in
     de uitlegstap staat); het eindbeeld en het aantal knippen zijn eigen getallen, groter dan elk antwoord. */
  const antwoorden = new Set([1, 2, 3, 4].flatMap(n => [n, n + 1]));
  for (const es of [['EcoRI', 'BamHI'], ['EcoRI', 'HindIII'], ['BamHI', 'HindIII'], ['EcoRI', 'BamHI', 'HindIII']]) antwoorden.add(LAB.plekken(es).length);
  const eind = toestand(1), hoogste = Math.max(...antwoorden);
  assert.ok(eind.knippen > 4 && eind.knippen > hoogste && eind.ring.length > hoogste && eind.recht.length > hoogste);
  /* geen plek van het plasmide uit het lab, geen lengte in basenparen en geen naam van een enzym: de vraag over het kortste stuk blijft dicht */
  const labPlekken = new Set(Object.values(LAB.KAART).flat().map(p => p / LAB.LEN));
  for (const p of STANDAARD.plekken) assert.ok(!labPlekken.has(p), `${p} is een knipplaats van het plasmide in het lab`);
  for (const inst of VARIANTEN) for (const t of tijden(inst)) { const { svg, tekst } = beeld(t, inst), woorden = svg.replace(/<[^>]*>/g, ' ') + ' ' + tekst; assert.ok(!/\bbp\b|basenpa|EcoRI|BamHI|HindIII|SmaI|\d{3}/.test(woorden)); }
});
test('de tijdlijn: elk stilstaand beeld is af en valt in een eigen fase; een knip valt op zijn grens', () => {
  for (const inst of VARIANTEN) {
    const n = plekken(inst).length, G = grenzen(inst), S = stil(inst);
    assert.equal(G.length, n); G.reduce((a, b) => (assert.ok(b > a), b), 0);
    assert.deepEqual(S.map(t => toestand(t, inst).fase), S.map((_, i) => i));
    S.forEach((t, i) => {
      const A = toestand(t, inst);
      assert.equal(A.knippen, i); assert.equal(A.schaar, 0, `beeld ${i}: geen schaar in beeld`); assert.equal(A.open, i ? 1 : 0, `beeld ${i}: de eindjes staan stil`);
      for (const d of [-.1 / n, .1 / n]) { const B = toestand(t + d, inst); if (t + d < 0 || t + d > 1) continue; assert.equal(B.fase, i); assert.equal(B.schaar, 0); assert.equal(B.open, A.open); assert.equal(beeld(t + d, inst).svg, beeld(t, inst).svg); }
    });
    G.forEach((g, i) => {
      const voor = toestand(g - 1e-6, inst), na = toestand(g, inst);
      assert.equal(voor.knippen, i); assert.equal(na.knippen, i + 1);
      assert.ok(voor.schaar > .999, 'de schaar is bij het DNA als de knip valt'); assert.equal(voor.volgende, na.laatste, 'de knip valt waar de schaar stond');
      assert.equal(na.open, 0, 'de kier gaat open vanaf nul: geen sprong in het beeld'); assert.equal(na.schaar, 0);
    });
    /* tussen twee knippen loopt alles één kant op: de schaar komt dichterbij, de kier gaat open */
    for (let k = 0; k < n; k++) { let s = -1, o = -1; for (let j = 0; j <= 200; j++) { const A = toestand((k + j / 200) / n - (j === 200 ? 1e-9 : 0), inst); if (A.knippen === k) { assert.ok(A.schaar >= s); s = A.schaar; } else { assert.ok(A.open >= o); o = A.open; } } }
    assert.equal(toestand(-1, inst).fase, 0); assert.equal(toestand(2, inst).fase, n);
  }
});
test('elk getal in elk beeld komt uit de rekenregel, op alle tijdstippen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of tijden(inst)) {
    const { svg, tekst } = beeld(t, inst), S = toestand(t, inst), k = S.knippen;
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst && !/NaN|undefined/.test(svg), `t = ${t}`);
    assert.equal(svg.match(/data-knippen[^>]*>(\d+)</)[1], String(k));
    assert.equal(svg.match(/data-teller="ring"[^>]*>(\d+)</)[1], String(aantal(k, true)), `teller van de ring bij t = ${t}`);
    assert.equal(svg.match(/data-teller="recht"[^>]*>(\d+)</)[1], String(aantal(k, false)), `teller van de rechte streng bij t = ${t}`);
    /* één getekend stuk is één stuk: de tellers zijn het aantal stukken in het beeld */
    assert.equal(tel(svg, /data-stuk="ring"/g), aantal(k, true)); assert.equal(tel(svg, /data-stuk="recht"/g), aantal(k, false));
    /* enkelvoud en meervoud volgen het getal */
    assert.equal(tel(svg, /> stuk</g), [aantal(k, true), aantal(k, false)].filter(x => x === 1).length); assert.equal(tel(svg, /> stukken</g), [aantal(k, true), aantal(k, false)].filter(x => x !== 1).length);
    /* er staat geen ander getal in het beeld (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual(tekstGetallen(svg).filter(x => !/data-(knippen|teller)\b/.test(x.attr) || !/^\d+$/.test(x.tekst)), [], `t = ${t}`);
    const I = { ring: { naam: 'ring' }, recht: { naam: 'rechte streng' }, ...inst }; assert.ok(svg.includes(`>${I.ring.naam}<`) && svg.includes(`>${I.recht.naam}<`));
  }
});
test('de tekening: dezelfde knippen op dezelfde plek, kieren op de knippen, en alles binnen het vak', () => {
  const { CX, CY, R, LX0, LX1, KIER } = MATEN;
  bijna(opRing(0)[0], CX); bijna(opRing(0)[1], CY - R); bijna(opRing(.25)[0], CX + R); bijna(opRing(.5)[1], CY + R); assert.equal(opLijn(0), LX0); assert.equal(opLijn(1), LX1);
  assert.ok(CX + R + 40 < LX0 - 4 && CX - R - 40 > 0, 'de ring en de rechte streng staan los van elkaar, ook met de schaar erbij');
  for (const inst of VARIANTEN) for (const t of tijden(inst)) {
    const { svg } = beeld(t, inst), S = toestand(t, inst);
    /* de rechte streng: elk stuk loopt van knip tot knip, min de kier; de uiteinden blijven op hun plek */
    const recht = [...svg.matchAll(/data-stuk="recht" data-van="([\d.]+)" data-tot="([\d.]+)"><path d="M([\d.]+) [\d.]+L([\d.]+) /g)];
    assert.equal(recht.length, S.recht.length);
    for (const [, van, tot, a, z] of recht) {
      const k = p => +p === 0 || +p === 1 ? 0 : KIER * (+p === S.laatste ? S.open : 1);
      bijna(+a, opLijn(+van) + k(van), .051); bijna(+z, opLijn(+tot) - k(tot), .051); assert.ok(+z - +a > 3, 'elk stuk is te zien');
    }
    bijna(+recht[0][3], LX0, .051); bijna(+recht.at(-1)[4], LX1, .051);
    /* de ring: elk stuk begint en eindigt op de cirkel, een kier voorbij zijn knip */
    const ring = [...svg.matchAll(/data-stuk="ring" data-van="([\d.]+)" data-tot="([\d.]+)"><path d="M([\d.]+) ([\d.]+)A[^"]*? ([\d.]+) ([\d.]+)(Z?)"/g)];
    assert.equal(ring.length, S.ring.length);
    for (const [, van, tot, ax, ay, zx, zy, dicht] of ring) {
      assert.equal(dicht === 'Z', S.knippen === 0, 'alleen de hele ring is gesloten');
      for (const [x, y] of [[ax, ay], [zx, zy]]) bijna(Math.hypot(x - CX, y - CY), R, .11);
      if (S.knippen) {
        const kier = p => KIER / (2 * Math.PI * R) * (+p === S.laatste || +p - 1 === S.laatste ? S.open : 1), [bx, by] = opRing(+van + kier(van)), [ex, ey] = opRing(+tot - kier(tot));
        bijna(+ax, bx, .051); bijna(+ay, by, .051); bijna(+zx, ex, .051); bijna(+zy, ey, .051);
      }
    }
    /* de schaar en de stippellijn staan bij allebei op de plek van de volgende knip; het pijltje op de plek van de laatste */
    assert.equal(tel(svg, /data-schaar/g), S.schaar > 0 ? 2 : 0); assert.equal(tel(svg, /data-plek=/g), S.schaar > 0 ? 1 : 0); assert.equal(tel(svg, /data-laatste/g), S.knippen ? 2 : 0);
    if (S.schaar > 0) {
      assert.equal(+svg.match(/data-plek="([\d.]+)"/)[1], S.volgende);
      const [rx, ry] = opRing(S.volgende), plek = [...svg.matchAll(/data-schaar transform="translate\(([\d.]+) ([\d.]+)\) rotate\(([\d.]+)\)"/g)];
      bijna(+plek[0][1], rx, .051); bijna(+plek[0][2], ry, .051); bijna(+plek[0][3], S.volgende * 360, .051); bijna(+plek[1][1], opLijn(S.volgende), .051); assert.equal(+plek[1][2], CY); assert.equal(+plek[1][3], 0);
    }
    if (S.knippen) {
      const [rx, ry] = opRing(S.laatste), plek = [...svg.matchAll(/data-laatste transform="translate\(([\d.]+) ([\d.]+)\) rotate\(([\d.]+)\)"/g)];
      bijna(+plek[0][1], rx, .051); bijna(+plek[0][2], ry, .051); bijna(+plek[0][3], S.laatste * 360, .051); bijna(+plek[1][1], opLijn(S.laatste), .051);
    }
    /* de schaar (hoogstens 40 van het DNA af) blijft binnen de tekening, los van de rechte streng en boven de namen */
    for (const p of [S.volgende, S.laatste]) if (p !== null) { const [x, y] = opRing(p, R + 40); assert.ok(x > 0 && x < LX0 - 4 && y > 30 && y < 232, `de schaar bij ${p} valt buiten het vak`); }
  }
});
test('letters in het beeld zijn minstens 14 px, getallen 19 px', () => {
  for (const inst of VARIANTEN) for (const t of stil(inst)) {
    const svg = beeld(t, inst).svg, maten = [...svg.matchAll(/font-size="(\d+)"/g)].map(x => +x[1]);
    assert.ok(maten.length >= 7 && maten.every(x => x >= 14));
    assert.equal(tekstGetallen(svg).length, 3); for (const x of tekstGetallen(svg)) assert.equal(x.attr.match(/font-size="(\d+)"/)[1], '19', x.tekst);
    assert.ok(!/<text[^>]*>[^<]*[A-Za-z][^<]*<\/text>/.test(svg.replace(/<text[^>]*font-size="\d+"[^>]*>[^<]*<\/text>/g, '')), 'geen tekst zonder maat');
  }
});
test('elke fase heeft één vaste zin, met alleen getallen uit de rekenregel', () => {
  for (const inst of VARIANTEN) {
    const n = plekken(inst).length, T = teksten(inst); assert.equal(T.length, n + 1); assert.equal(new Set(T).size, n + 1);
    T.forEach((z, k) => {
      assert.ok(z.length > 60 && z.length < 190 && !/undefined|NaN/.test(z), z);
      const r = aantal(k, true), s = aantal(k, false);
      assert.deepEqual(z.match(/\d+/g).map(Number), k === 0 ? [r, s] : k === 1 ? [k, s, r] : [k, r, s], `fase ${k} noemt precies de getallen van haar stilstaande beeld`);
      assert.ok(!/ 1 stukken|[2-9] stuk\b/.test(z), 'enkelvoud en meervoud kloppen');
      /* de zin verandert niet binnen een fase: het bijschrift wordt alleen bij een nieuwe fase voorgelezen */
      for (const t of tijden(inst)) if (toestand(t, inst).fase === k) assert.equal(beeld(t, inst).tekst, z);
    });
    assert.ok(/één achter/.test(T[2]) && /één meer/.test(T[n]));
  }
  assert.ok(teksten()[1] === 'Knip 1. De rechte streng valt in 2 stukken. De ring gaat alleen open: nog steeds 1 stuk.' && teksten()[6].startsWith('Na 6 knippen: de ring heeft 6 stukken, de rechte streng 7.'));
  assert.ok(teksten(VARIANTEN[1])[1].startsWith('Knip 1. Het chromosoom valt in 2 stukken. Het plasmide gaat alleen open') && teksten(VARIANTEN[1])[4].startsWith('Na 4 knippen: het plasmide heeft 4 stukken, het chromosoom 5.'));
});
