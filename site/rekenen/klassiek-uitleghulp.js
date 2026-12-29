/* Klassiek rekenen: hulpteksten bij de uitleg van Staartdelen, Priemgetallen, Cijferen, Negenproef en elfproef, Klassiek rekenen met breuken en
   Worteltrekken (uitrol #2277; regels in LABSTIJL.md §7a en bronnen/uitleghulp/README.md), met een animatie bij elke tekst.
   HULP[lab][stap]; `geen` = waarom een stap geen knop heeft. ES-module; de knoppen komen uit gedeeld/uitleghulp.js, de tekenhulp uit
   wiskunde/uitlegbeeld.js. Rekenmodellen staan in MODEL. Getest in bronnen/tests/uitleghulp-klassiek-rekenen.test.mjs */
import '../gedeeld/uitleghulp.js';
import '../wiskunde/uitlegbeeld.js';
const { maak, zet, T, L, V, R, C, lijnpad, pijl, boog, mens, rij, pk, nl, klem, VAK, INKT, BRUIN } = globalThis.WisBeeld;
export const MODEL = {};
const M = MODEL, ROOD = '#c2410c', GRIJS = '#8a94a6';
const tus = (a, b, u) => a + (b - a) * u, som = (t, y, o = {}) => T(180, y, t, { m: 19, k: ROOD, ...o });
/* Deel j van een rij die na elkaar beweegt: elk ding begint iets later. */
const beurt = (u, j, n) => klem(u * (1 + (n - 1) * .12) - j * .12);
const beurtZacht = (u, j, n) => { const x = beurt(u, j, n); return x * x * (3 - 2 * x); };
const biljet = (x, y, w, t, k, o) => R(x, y, w, 20, { k, d: 1.5, o }) + T(x + w / 2, y + 15, t, { m: 14, o });
const munt = (x, y, t, k = 2, o) => C(x, y, 10, { k, d: 1.5, o }) + (t ? T(x, y + 5, t, { m: 14, o }) : '');
const tik = (x, y, w, h, n, k, o) => rij(n, i => R(x, y - (i + 1) * h, w, h, { k, d: 1, o }));

/* ---------- Staartdelen ---------- */
/* 534 euro voor 2 kinderen: van groot naar klein, met wisselen. */
M.geld = { deeltal: 534, deler: 2, rij: [[5, 2, 1], [13, 6, 1], [14, 7, 0]] };
zet('kl-geld', maak({ naam: '534 euro wordt over twee kinderen verdeeld: eerst honderdjes, dan tientjes, dan euro’s', hoog: 236, scenes: [
  ['Verdeel € 534 over 2 kinderen. Je hebt 5 briefjes van 100, 3 van 10 en 4 losse euro’s.', { h: 0, w: 0, t: 0, v: 0, e: 0 }],
  ['Begin met de grootste briefjes. Ieder krijgt er 2 van 100. Er blijft 1 over.', { h: 1 }],
  ['Wissel dat briefje voor 10 tientjes. Met de 3 die er al lagen, heb je er 13.', { w: 1 }],
  ['Ieder krijgt 6 tientjes. Er blijft 1 over. Wissel die weer: 10 euro’s en 4 euro’s zijn er 14.', { t: 1, v: 1 }],
  ['Ieder krijgt 7 euro. Samen is dat 267 euro voor elk kind.', { e: 1 }]],
  teken: (s, i) => { const kol = [22, 142, 262], doos = [138, 190]; const pak = (n, per, x, breed, hoogte, u, maakt) => rij(n, j => { const heeft = j < per * 2, kind = j % 2, plek = Math.floor(j / 2); if (!heeft) return maakt(x, 14 + j * hoogte, 1); const y0 = 14 + j * hoogte; return u < .98 ? maakt(tus(x, x, u), tus(y0, doos[kind], beurtZacht(u, j, per * 2)), 1 - .8 * klem(beurt(u, j, per * 2) * 2 - 1)) : ''; });
    const tien = s.w > .5 ? 13 : 3, een = s.v > .5 ? 14 : 4;
    return pak(5, 2, kol[0], 70, 22, s.h, (x, y, o) => s.w > .5 && y > 90 ? '' : biljet(x, y, 70, '100', 1, o)) + rij(tien, j => { const weg = j < 12 && s.t > .02, u = weg ? beurtZacht(s.t, j, 12) : 0; return u > .98 || (j === 12 && s.v > .5) ? '' : R(kol[1] + (j % 2) * 40, tus(12 + Math.floor(j / 2) * 17, doos[j % 2], u), 36, 14, { k: 2, d: 1.3, o: 1 - .8 * u }) + (j < 1 && !weg ? T(kol[1] + 18, 24, '10', { m: 14 }) : ''); })
      + rij(een, j => { const u = s.e > .02 ? beurtZacht(s.e, j, 14) : 0; return u > .98 ? '' : C(kol[2] + 10 + (j % 4) * 22, tus(22 + Math.floor(j / 4) * 22, doos[j % 2], u), 9, { k: 3, d: 1.3, o: 1 - .8 * u }); })
      + [0, 1].map(k => mens(24, 158 + 52 * k, 2) + R(48, 132 + 52 * k, 296, 34, { k: 'licht', d: 1.5 }) + (s.h > .9 ? T(96, 155 + 52 * k, '2', { m: 22, k: ROOD }) + T(118, 155 + 52 * k, '× 100', { m: 14, a: 'start' }) : '') + (s.t > .9 ? T(190, 155 + 52 * k, '6', { m: 22, k: ROOD }) + T(204, 155 + 52 * k, '× 10', { m: 14, a: 'start' }) : '') + (s.e > .9 ? T(282, 155 + 52 * k, '7', { m: 22, k: ROOD }) + T(296, 155 + 52 * k, '× 1', { m: 14, a: 'start' }) : '')).join(''); } }));

/* Hoe vaak past 4 in 23? */
M.past = { deel: 23, deler: 4, q: 5, rest: 3 };
zet('kl-past', maak({ naam: 'Stukken van 4 worden naast elkaar op een strook van 23 gelegd; er blijft 3 over', hoog: 196, scenes: [
  ['Hoe vaak past 4 in 23? Zie 23 als een strook. Leg er stukken van 4 op.', { n: 0 }],
  ['1, 2, 3, 4, 5 keer. Je hebt nu 5 × 4 = 20 bedekt.', { n: 5 }],
  ['Nog een stuk past niet: 6 × 4 = 24 is te veel. Schrijf dus 5 op. De rest is 23 − 20 = 3.', { r: 1 }]],
  teken: s => { const X = v => 17 + 13.6 * v; return R(X(0), 94, 13.6 * 23, 30, { k: 'licht' }) + rij(22, i => L(X(i + 1), 94, X(i + 1), 124, { d: .8, k: GRIJS })) + rij(5, i => { const o = klem(s.n - i); return o <= 0 ? '' : R(X(i * 4), tus(24, 62, o), 13.6 * 4, 28, { k: 1, o }) + T(X(i * 4 + 2), tus(24, 62, o) + 20, i + 1, { m: 17, o }); }) + (s.r > 0 ? R(X(20), 62 - 22 * (1 - s.r), 13.6 * 4, 28, { k: 'none', r: ROOD, s: 1, o: s.r }) + R(X(20), 94, 13.6 * 3, 30, { k: 2, o: s.r }) + T(X(21.5), 144, 'rest 3', { m: 15, k: BRUIN, o: s.r }) : '') + (s.n > 4.9 ? som(s.r > .5 ? '23 = 5 × 4 + 3' : '5 × 4 = 20', 180) : som('23', 180, { k: INKT })); } }));

/* 816 euro voor 4 kinderen: 1 tientje kun je niet verdelen. */
M.nul = { deeltal: 816, deler: 4, goed: 204, fout: 24 };
zet('kl-nul', maak({ naam: 'Eén tientje is te weinig voor vier kinderen; het vakje van de tientallen krijgt een 0', hoog: 222, scenes: [
  ['Verdeel € 816 over 4 kinderen. Van de 8 honderdjes krijgt ieder er 2.', { a: 1, n: 0, w: 0, e: 0, x: 0 }],
  ['Nu is er 1 tientje voor 4 kinderen. Niemand krijgt een tientje. Schrijf daarom een 0 in dat vakje.', { n: 1 }],
  ['Wissel het tientje. Met de 6 euro erbij heb je 16 euro. Ieder krijgt er 4.', { w: 1, e: 1 }],
  ['Vergeet je de 0, dan schuift de 2 op. Er staat dan 24 in plaats van 204!', { x: 1 }]],
  teken: s => { const vak = (x, y, t, o, k) => R(x, y, 46, 46, { k: 'licht' }) + (o > 0 ? T(x + 23, y + 33, t, { m: 28, k, o }) : ''); return [0, 1, 2, 3].map(i => mens(38 + i * 44, 40, 2)).join('') + (s.w < .5 ? biljet(238, 20, 74, 'tientje', 2) : rij(16, i => { const u = beurtZacht(s.e, i, 16); return C(tus(222 + (i % 8) * 16, 38 + (i % 4) * 44, u), tus(20 + Math.floor(i / 8) * 18, 60 + Math.floor(i / 4) * 5, u), 6, { k: 3, d: 1.2 }); }))
    + ['honderd', 'tien', 'één'].map((t, i) => T(63 + i * 66, 102, t, { m: 14, k: GRIJS })).join('') + vak(40, 110, '2', s.a, ROOD) + vak(106, 110, '0', s.n, ROOD) + vak(172, 110, '4', s.e, ROOD) + (s.e > .9 ? T(288, 142, '= 204', { m: 22 }) : '')
    + (s.x > 0 ? `<g opacity="${s.x}">` + vak(106, 168, '2', 1, INKT) + vak(172, 168, '4', 1, INKT) + T(288, 200, '= 24', { m: 22 }) + T(66, 198, '✗ fout', { m: 16, k: '#b3261e' }) + '</g>' : ''); } }));

/* 3 euro voor 4 kinderen: wisselen tot je kunt verdelen. */
M.komma = { deeltal: 3, deler: 4, uit: .75 };
zet('kl-komma', maak({ naam: 'Drie euro worden gewisseld voor dubbeltjes en daarna voor centen, zodat vier kinderen evenveel krijgen', hoog: 220, scenes: [
  ['Verdeel 3 euro over 4 kinderen. Hele euro’s gaat niet. Je schrijft 0 en een komma.', { f: 0 }],
  ['Wissel de 3 euro voor 30 dubbeltjes. Dat is de 0 die je erbij haalt.', { f: 1 }],
  ['Ieder krijgt 7 dubbeltjes. Er blijven er 2 over.', { f: 2 }],
  ['Wissel die 2 voor 20 centen: weer een 0 erbij. Ieder krijgt 5 cent. Samen € 0,75.', { f: 3 }]],
  teken: s => { const f = s.f; return (f < .5 ? rij(3, i => munt(130 + i * 50, 34, '€ 1', 2).replace(/r="10\.0"/, 'r="20.0"')) : f < 2.5 ? rij(f < 1.5 ? 30 : 30, i => { const u = beurtZacht(klem(f - 1), i, 28), k = i % 4; if (i >= 28) return C(46 + (i % 15) * 19, 18 + Math.floor(i / 15) * 20, 7, { k: 2, d: 1.2 }); return C(tus(46 + (i % 15) * 19, 28 + k * 88 + (Math.floor(i / 4) % 4) * 13, u), tus(18 + Math.floor(i / 15) * 20, 120 + (i > 15 ? 13 : 0), u), 6.5, { k: 2, d: 1.2 }); }) : rij(20, i => { const u = beurtZacht(klem((f - 2.5) * 2), i, 20), k = i % 4; return C(tus(80 + (i % 10) * 20, 32 + k * 88 + Math.floor(i / 4) * 9, u), tus(18 + Math.floor(i / 10) * 18, 149, u), 4.5, { k: 3, d: 1 }); }))
    + rij(4, k => mens(48 + 88 * k, 98, 1) + (f > 2.5 ? rij(7, j => C(28 + k * 88 + (j % 4) * 13, 120 + (j > 3 ? 13 : 0) - (j > 3 ? 1 : 0), 6.5, { k: 2, d: 1.2 })) : '')) + ['0', ',', '7', '5'].map((t, i) => (i < 2 || f > i - .1) ? T(146 + [0, 16, 32, 56][i], 198, t, { m: 28, k: i < 2 ? INKT : ROOD }) : '').join(''); } }));

/* Terugleggen: 4 dozen van 6 en 2 los is 26. */
M.terug = { uit: 4, deler: 6, rest: 2, deeltal: 26 };
zet('kl-terug', maak({ naam: 'Vier volle dozen van zes eieren en twee losse eieren worden weer bij elkaar gelegd', hoog: 190, scenes: [
  ['26 : 6 = 4 rest 2. Dat zijn 4 volle dozen met 6 eieren en 2 losse eieren.', { u: 0 }],
  ['Controleer door alles weer bij elkaar te leggen: 4 × 6 = 24 eieren.', { u: 1 }],
  ['En de 2 losse erbij: 24 + 2 = 26. Dat is het getal waarmee je begon. Het klopt!', { r: 1 }]],
  teken: s => { const ei = (x, y, k) => C(x, y, 9, { k, d: 1.4 }); return rij(4, d => (s.u < .95 ? R(12 + d * 72, 22, 64, 46, { k: 'licht', o: 1 - s.u }) : '') + rij(6, j => { const n = d * 6 + j, u = beurtZacht(s.u, n, 24); return ei(tus(24 + d * 72 + (j % 3) * 20, 40 + (n % 13) * 22, u), tus(34 + Math.floor(j / 3) * 22, 96 + Math.floor(n / 13) * 24, u), 2); })) + rij(2, j => ei(tus(316 + j * 22, 40 + (11 + j) * 22, s.r || 0), tus(46, 120, s.r || 0), 3)) + som(s.r > .5 ? '4 × 6 + 2 = 26' : s.u > .5 ? '4 × 6 = 24' : '26 : 6 = 4 rest 2', 174); } }));

/* ---------- Priemgetallen ---------- */
/* 12 en 17 blokjes in rijen van 3. */
M.rijen = { n: [12, 14], k: 3 };
zet('kl-rijen', maak({ naam: 'Blokjes worden in rijen van drie gelegd; bij 12 komt het precies uit, bij 14 blijven er 2 over', hoog: 196, scenes: [
  ['12 blokjes. Kun je er rijen van 3 van maken?', { n: 12, u: 0 }],
  ['Ja: 4 volle rijen. Er blijft niets over. 12 is deelbaar door 3.', { u: 1 }],
  ['Nu 14 blokjes. Na 4 rijen blijven er 2 over. 14 is niet deelbaar door 3.', { n: 14 }]],
  teken: s => rij(Math.round(s.n), i => R(tus(14 + (i % 7) * 48 + (i > 6 ? 10 : 0), 130 + (i % 3) * 34, s.u), tus(30 + Math.floor(i / 7) * 46, 8 + Math.floor(i / 3) * 30, s.u), 28, 26, { k: i >= 12 ? 2 : 1 })) + som(s.u < .5 ? '12 : 3 = ?' : s.n > 13 ? '14 : 3 = 4 rest 2' : '12 : 3 = 4', 186) }));

/* 47: tienstaven passen altijd in tweetallen en vijftallen. */
M.laatste = { n: 47 };
zet('kl-laatste', maak({ naam: 'Vier staven van tien vallen in paren uiteen; alleen de zeven losse blokjes tellen', hoog: 214, scenes: [
  ['47 is 4 staven van 10 en 7 losse blokjes. Is 47 deelbaar door 2?', { p: 0, w: 0 }],
  ['Elke staaf van 10 kun je precies in tweetallen verdelen. Dat lukt altijd, hoeveel staven je ook hebt.', { p: 1 }],
  ['Alleen de losse blokjes tellen nog. 7 is 3 tweetallen en 1 over. 47 is dus niet deelbaar door 2.', { w: 1 }]],
  teken: s => { const h = 15; return rij(4, k => rij(10, j => R(24 + k * 44, 10 + j * h + Math.floor(j / 2) * 4 * s.p, 26, h, { k: 1, d: 1.2, o: 1 - .6 * s.w }))) + rij(7, j => R(226 + (j % 2) * tus(34, 28, s.w), 22 + Math.floor(j / 2) * tus(34, 38, s.w), 26, 26, { k: s.w > .5 && j === 6 ? 2 : 3 })) + (s.w > .5 ? T(306, 152, '1 over', { m: 16, k: BRUIN }) : '') + T(100, 206, '4 staven van 10', { m: 15 }) + T(254, 206, '7 los', { m: 15 }); } }));

/* Cijfersom: elke tien is 9 + 1. 34 heeft evenveel over als 3 + 4. */
M.negen = { n: 34, som: 7 };
zet('kl-cijfersom', maak({ naam: 'Van elke staaf van tien gaat een negental weg; het ene blokje dat overblijft gaat naar de losse blokjes', hoog: 218, scenes: [
  ['34 is 3 staven van 10 en 4 losse blokjes. Is 34 deelbaar door 9?', { u: 0, v: 0 }],
  ['Haal van elke staaf 9 blokjes weg. Een negental is altijd deelbaar door 9 (en door 3). Er blijft 1 blokje per staaf over.', { u: 1 }],
  ['Leg die 3 bij de 4 losse: 3 + 4 = 7. Dat is precies de cijfersom! 7 is niet deelbaar door 9, dus 34 ook niet.', { v: 1 }]],
  teken: s => { const h = 16; return rij(3, k => rij(9, j => R(30 + k * 46, 34 + j * h, 28, h, { k: 'licht', d: 1, o: 1 - .55 * s.u })) + R(tus(30 + k * 46, 206 + k * 36, s.v), tus(18, 66, s.v) - 8 * s.u * (1 - s.v), 28, tus(h, 28, s.v), { k: 2 }) + (s.u > .9 ? T(44 + k * 46, 196, '9', { m: 15, k: GRIJS }) : '')) + rij(4, j => R(206 + j * 36, 104, 28, 28, { k: 3 })) + (s.v > .5 ? som('3 + 4 = 7', 170, { m: 20 }).replace('x="180.0"', 'x="270.0"') : ''); } }));

/* Honderd is 25 viertallen. 236. */
M.vier = { n: 236, twee: 36 };
zet('kl-viertallen', maak({ naam: 'Een honderdveld wordt in 25 vierkantjes van vier verdeeld; alleen de laatste twee cijfers tellen nog', hoog: 210, scenes: [
  ['236 is 2 honderdvelden en nog 36. Is 236 deelbaar door 4?', { g: 0, w: 0 }],
  ['Een honderdveld verdeel je precies in 25 groepjes van 4. Honderdtallen komen dus altijd goed uit.', { g: 1 }],
  ['Alleen de 36 hoef je nog te bekijken. 36 : 4 = 9. Dus 236 is deelbaar door 4.', { w: 1 }]],
  teken: s => { const m = 11, veld = x => rij(100, i => R(x + (i % 10) * m, 24 + Math.floor(i / 10) * m, m, m, { k: (Math.floor((i % 10) / 2) + Math.floor(i / 20)) % 2 && s.g > .5 ? 2 : 1, d: .6 })) + (s.g > 0 ? rij(6, i => L(x + i * 22, 24, x + i * 22, 134, { d: 2.2, o: s.g }) + L(x, 24 + i * 22, x + 110, 24 + i * 22, { d: 2.2, o: s.g })) : ''); return `<g opacity="${1 - .6 * s.w}">` + veld(10) + veld(130) + '</g>' + rij(36, i => R(256 + (i % 6) * 16 + (s.w > .5 ? Math.floor((i % 6) / 2) * 3 : 0), 24 + Math.floor(i / 6) * 16 + (s.w > .5 ? Math.floor(i / 12) * 3 : 0), 15, 15, { k: 3, d: 1 })) + T(65, 156, '100', { m: 16 }) + T(185, 156, '100', { m: 16 }) + T(305, 156, '36', { m: 16 }) + (s.w > .5 ? som('36 : 4 = 9', 194) : ''); } }));

/* Twee poortjes: deelbaar door 2 en door 3. */
M.poort = [8, 9, 12];
zet('kl-poort', maak({ naam: 'Drie getallen rijden naar twee poortjes; alleen 12 komt door allebei', hoog: 204, scenes: [
  ['Deelbaar door 6? Dan moet een getal door twee poortjes: deelbaar door 2 én deelbaar door 3.', { a: 0, b: 0, c: 0 }],
  ['8 komt door het eerste poortje. Bij het tweede blijft hij staan: 8 is niet deelbaar door 3.', { a: 1 }],
  ['9 stopt al bij het eerste poortje: 9 is oneven.', { b: 1 }],
  ['12 komt door allebei. Dus 12 is deelbaar door 6.', { c: 1 }]],
  teken: s => { const baan = (y, n, x, ok) => L(20, y + 18, 340, y + 18, { d: 1.5, k: GRIJS }) + C(x, y, 16, { k: ok ? 1 : 2 }) + T(x, y + 6, n, { m: 16 }); return [[130, ': 2'], [240, ': 3']].map(([x, t]) => R(x, 30, 10, 164, { k: 'licht' }) + T(x + 5, 22, t, { m: 17, k: VAK })).join('') + baan(56, 8, tus(40, 216, s.a), 0) + baan(108, 9, tus(40, 106, s.b), 0) + baan(160, 12, tus(40, 304, s.c), 1) + (s.a > .95 ? T(216, 90, '', {}) + T(300, 62, 'stopt', { m: 15, k: BRUIN }) : '') + (s.b > .95 ? T(192, 114, 'stopt', { m: 15, k: BRUIN }) : ''); } }));

/* Rechthoeken leggen met 6 en 7 tegels. */
M.tegels = { zes: [[1, 6], [2, 3]], zeven: [[1, 7]] };
zet('kl-tegels', maak({ naam: 'Zes tegels passen in twee rechthoeken, zeven tegels alleen in één lange rij', hoog: 204, scenes: [
  ['6 tegels. Je kunt ze in één lange rij leggen: 1 bij 6.', { u: 0, z: 0 }],
  ['Maar ook als blok van 2 bij 3. 6 heeft dus extra delers: 2 en 3. Het is geen priemgetal.', { u: 1 }],
  ['Met 7 tegels lukt alleen de lange rij. Bij 2 rijen blijft er een over. 7 is een priemgetal.', { z: 1 }]],
  teken: s => { const m = 38; return rij(6, i => R(tus(24 + i * m, 24 + (i % 3) * m, s.u), tus(14, 14 + Math.floor(i / 3) * m, s.u), m, m, { k: 1 })) + T(300, 60, s.u > .5 ? '2 × 3 = 6' : '1 × 6 = 6', { m: 18, k: VAK }) + (s.z > 0 ? rij(7, i => R(24 + i * m, 128, m, m, { k: 2, o: s.z })) + som('7 = 1 × 7', 194, { o: s.z }) : ''); } }));

/* Springen met stappen van 3. */
M.sprong = { p: 3, tot: 15 };
zet('kl-kikker', maak({ naam: 'Een kikker springt steeds 3 verder; elk getal waar hij landt wordt weggestreept', hoog: 176, scenes: [
  ['Zet een kikker op 3. Hij springt steeds 3 verder.', { x: 3 }],
  ['Hij landt op 6, 9, 12 en 15. Die getallen zijn deelbaar door 3. Streep ze weg.', { x: 15 }],
  ['3 zelf blijft staan: dat is een priemgetal. Wat na alle rondes nooit geraakt is, is ook priem.', { k: 1 }]],
  teken: s => { const X = v => 20 + 20.6 * v, y = 112, p = s.x / 3, q = p - Math.floor(p), hoog = 46 * 4 * q * (1 - q) * 1; return L(X(0), y, X(16), y, { d: 3 }) + rij(15, i => { const v = i + 1, weg = v > 3 && v % 3 === 0 && s.x > v - .1; return L(X(v), y - 5, X(v), y + 5, { d: 2 }) + (v === 3 && s.k > .5 ? C(X(3), y + 22, 14, { k: 2 }) : '') + T(X(v), y + 28, v, { m: 15, k: weg ? GRIJS : INKT }) + (weg ? L(X(v) - 9, y + 32, X(v) + 9, y + 14, { k: ROOD, d: 3 }) : ''); }) + `<g transform="translate(${X(s.x)} ${y - 10 - hoog})"><ellipse cx="0" cy="0" rx="13" ry="9" fill="#8fc66b" stroke="${INKT}" stroke-width="2"/><circle cx="-6" cy="-9" r="4" fill="#fff" stroke="${INKT}" stroke-width="1.5"/><circle cx="6" cy="-9" r="4" fill="#fff" stroke="${INKT}" stroke-width="1.5"/></g>`; } }));

/* Delers van 36 in paren: ze ontmoeten elkaar bij 6 × 6. */
M.paren = { n: 36, p: [[2, 18], [3, 12], [4, 9], [6, 6]] };
zet('kl-paren', maak({ naam: 'Een rechthoek van 36 tegels wordt van plat en lang steeds vierkanter tot 6 bij 6', hoog: 214, scenes: [
  ['Neem 36 tegels. 2 rijen van 18: de ene deler is klein, de andere groot.', { a: 2 }],
  ['3 rijen van 12, en 4 rijen van 9. Wordt de ene groter, dan wordt de andere kleiner.', { a: 4 }],
  ['Bij 6 bij 6 komen ze elkaar tegen. Verder zoeken geeft alleen dezelfde rechthoeken, maar gedraaid.', { a: 6 }],
  ['Zo is het ook bij de zeef tot 100: 10 × 10 = 100. Priemgetallen boven de 10 hoef je dus niet meer te proberen.', { t: 1 }]],
  teken: (s, i, u) => { const a = i === 1 && u < .5 ? 3 : i === 0 ? 2 : i === 1 ? 4 : u < .4 && i === 2 ? 4 : 6, b = 36 / a, m = Math.min(18, 330 / b, 150 / a) , x = 180 - b * m / 2; return rij(36, q => R(x + (q % b) * m, 12 + Math.floor(q / b) * m, m, m, { k: 1, d: 1 })) + som(`${a} × ${b} = 36`, 150) + (s.t > .5 ? som('10 × 10 = 100', 188, { k: VAK }) : ''); } }));

/* 30 in stukken breken. */
M.breek = { n: 30, factoren: [2, 3, 5] };
zet('kl-breek', maak({ naam: '30 wordt steeds verder gesplitst in kleinere factoren, tot het niet meer kan', hoog: 212, scenes: [
  ['Zie 30 als een steen die je in stukken mag breken. Elke breuk is een keersom.', { a: 0, b: 0 }],
  ['30 breekt in 5 en 6, want 5 × 6 = 30.', { a: 1 }],
  ['6 breekt nog verder: 2 × 3. De stukken 2, 3 en 5 zijn niet meer te breken. Dat zijn de priemfactoren.', { b: 1 }]],
  teken: s => { const steen = (x, y, r, t, k, o) => C(x, y, r, { k, o }) + T(x, y + 8, t, { m: 22, o }); return (s.a < 1 ? steen(180, 84, 44, '30', 1, 1 - s.a) : '') + (s.a > 0 ? steen(tus(170, 80, s.a), 84, 30, '5', 2, s.a) + (s.b < 1 ? steen(tus(190, 260, s.a), 84, 34, '6', 1, s.a * (1 - s.b)) : '') : '') + (s.b > 0 ? steen(tus(250, 190, s.b), 84, 24, '2', 2, s.b) + steen(tus(270, 290, s.b), 84, 26, '3', 2, s.b) + T(134, 92, '×', { m: 24, o: s.b }) + T(238, 92, '×', { m: 24, o: s.b }) : s.a > .9 ? T(164, 92, '×', { m: 24 }) : '') + som(s.b > .5 ? '30 = 5 × 2 × 3' : s.a > .5 ? '30 = 5 × 6' : '30', 176); } }));

/* Twee bomen voor 24, dezelfde blaadjes. */
M.bomen = { n: 24, een: [4, 6], twee: [3, 8], blad: [2, 2, 2, 3] };
zet('kl-bomen', maak({ naam: 'Twee verschillende factorbomen van 24 krijgen dezelfde blaadjes', hoog: 226, scenes: [
  ['Twee leerlingen ontbinden 24. De een begint met 4 × 6, de ander met 3 × 8.', { u: 0 }],
  ['Ze splitsen verder tot er alleen priemgetallen over zijn.', { u: 1 }],
  ['Tel de blaadjes: allebei drie keer een 2 en één keer een 3. De weg is anders, de uitkomst gelijk.', { t: 1 }]],
  teken: s => { const kn = (x, y, t, bl, o) => (bl ? C(x, y, 15, { k: 2, o }) : C(x, y, 15, { k: '#fff', r: false, o })) + T(x, y + 6, t, { m: 18, o }), tak = (a, b, o) => L(...a, ...b, { d: 2, o }), o = klem(s.u * 2), o2 = klem(s.u * 2 - 1);
    return tak([90, 28], [50, 78]) + tak([90, 28], [130, 78]) + tak([50, 78], [28, 130], o) + tak([50, 78], [70, 130], o) + tak([130, 78], [110, 130], o) + tak([130, 78], [152, 130], o) + kn(90, 28, 24) + kn(50, 78, 4) + kn(130, 78, 6) + kn(28, 130, 2, 1, o) + kn(70, 130, 2, 1, o) + kn(110, 130, 2, 1, o) + kn(152, 130, 3, 1, o)
      + tak([270, 28], [232, 78]) + tak([270, 28], [306, 78]) + tak([306, 78], [280, 130], o) + tak([306, 78], [334, 130], o) + tak([280, 130], [258, 180], o2) + tak([280, 130], [302, 180], o2) + kn(270, 28, 24) + kn(232, 78, 3, 1) + kn(306, 78, 8) + kn(280, 130, 4, 0, o) + kn(334, 130, 2, 1, o) + kn(258, 180, 2, 1, o2) + kn(302, 180, 2, 1, o2) + (s.t > .5 ? som('24 = 2 × 2 × 2 × 3', 218) : ''); } }));

/* De ladder: 60 blokjes hoog, steeds krimpen. */
M.trap = { n: 60, rij: [60, 30, 15, 5, 1], delers: [2, 2, 3, 5] };
zet('kl-ladder', maak({ naam: 'Een staaf van 60 krimpt stap voor stap tot 1; elke deler wordt genoteerd', hoog: 220, scenes: [
  ['De ladder maakt een getal steeds kleiner. Begin met 60.', { n: 0 }],
  ['Deel door 2 en nog eens door 2: 60, 30, 15. Door 2 gaat het nu niet meer.', { n: 2 }],
  ['Deel door 3 en dan door 5: 15, 5, 1. Bij 1 ben je klaar.', { n: 4 }],
  ['Links staan alle delers die je gebruikte. Samen zijn ze precies 60: 2 × 2 × 3 × 5.', { t: 1 }]],
  teken: s => M.trap.rij.map((g, i) => { const o = klem(s.n - i + 1); return o <= 0 ? '' : R(96, 14 + i * 34, Math.max(4, 200 * g / 60), 24, { k: 1, o }) + T(104 + Math.max(4, 200 * g / 60), 32 + i * 34, g, { a: 'start', o }) + (i < 4 && s.n > i + .5 ? T(54, 49 + i * 34, ': ' + M.trap.delers[i], { m: 18, k: ROOD }) : ''); }).join('') + (s.t > .5 ? som('60 = 2 × 2 × 3 × 5', 208) : '') }));

/* Machten als stapeltjes. */
M.macht = { factoren: [2, 5, 2, 5, 2], uit: 2 ** 3 * 5 ** 2 };
zet('kl-stapel', maak({ naam: 'Kaartjes met 2 en 5 worden op stapeltjes gelegd; de hoogte van de stapel is de exponent', hoog: 214, scenes: [
  ['200 = 2 × 5 × 2 × 5 × 2. Dat is een lange rij kaartjes.', { u: 0 }],
  ['Leg gelijke kaartjes op een stapel. Er zijn drie kaartjes met 2 en twee met 5.', { u: 1 }],
  ['Schrijf op hoe hoog de stapel is: 2³ × 5². Het kleine getal telt de kaartjes.', { t: 1 }]],
  teken: s => { const tel = {}; return M.macht.factoren.map((f, i) => { const h = tel[f] = (tel[f] || 0) + 1; const x = tus(32 + i * 62, f === 2 ? 98 : 214, s.u), y = tus(64, 130 - (h - 1) * 36, s.u); return R(x, y, 46, 32, { k: f === 2 ? 1 : 2 }) + T(x + 23, y + 23, f, { m: 19 }); }).join('') + (s.t > .5 ? T(121, 198, '2³', { m: 28, k: ROOD }) + T(180, 198, '×', { m: 24 }) + T(237, 198, '5²', { m: 28, k: ROOD }) : ''); } }));

/* ggd: twee touwen in even lange stukken knippen. */
M.touw = { a: 12, b: 18, ggd: 6 };
zet('kl-touw', maak({ naam: 'Touwen van 12 en 18 meter worden in even lange stukken geknipt: 2, 3 en ten slotte 6 meter', hoog: 200, scenes: [
  ['Je hebt touwen van 12 en 18 meter. Knip ze allebei in even lange stukken, zonder rest.', { d: 0 }],
  ['Stukken van 2 meter kan. Stukken van 3 meter kan ook. 2 en 3 zijn gemeenschappelijke delers.', { d: 3 }],
  ['De langste stukken die passen, zijn 6 meter. Dat is de ggd van 12 en 18.', { d: 6 }]],
  teken: (s, i, u) => { const d = i === 0 ? 0 : i === 1 ? (u < .5 ? 2 : 3) : 6, X = v => 18 + 18 * v, touw = (y, n, k) => L(X(0), y, X(n), y, { d: 13, k }) + (d ? rij(n / d + 1, q => L(X(q * d), y - 15, X(q * d), y + 15, { d: 3.5 })) : ''); return touw(44, 12, '#f4b03c') + touw(104, 18, '#7795e8') + T(X(12) + 14, 50, '12 m', { a: 'start' }) + T(X(18) - 4, 82, '18 m', { a: 'end' }) + som(d ? `stukken van ${d} m` : '12 m en 18 m', 172); } }));

/* Kaartjes van 12 en 18 in het midden leggen. */
M.venn = { a: [2, 2, 3], b: [2, 3, 3], samen: [2, 3] };
zet('kl-venn', maak({ naam: 'Kaartjes die beide kinderen hebben, schuiven samen naar het midden', hoog: 212, scenes: [
  ['Links de priemfactoren van 12, rechts die van 18. Zoek paren: kaartjes die ze allebei hebben.', { a: 0, b: 0 }],
  ['Allebei een 2: leg ze samen in het midden. Dat telt daar als één kaartje.', { a: 1 }],
  ['Allebei een 3: ook samen naar het midden. Voor de laatste 2 en de laatste 3 is er geen paar. Die blijven aan de kant.', { b: 1 }]],
  teken: s => { const kaart = (x, y, t, k) => R(x - 18, y - 16, 36, 32, { k }) + T(x, y + 7, t, { m: 19 }); return C(130, 104, 88, { k: 'licht', o: .6 }) + C(230, 104, 88, { k: 'licht', o: .6 }) + C(130, 104, 88, { k: 'none' }) + C(230, 104, 88, { k: 'none' }) + T(52, 24, '12', { m: 20, k: VAK }) + T(308, 24, '18', { m: 20, k: VAK })
    + kaart(82, 146, 2, 1) + kaart(278, 146, 3, 2) + kaart(tus(82, 180, s.a), tus(62, 82, s.a), 2, 1) + kaart(tus(278, 180, s.a), tus(62, 82, s.a), 2, s.a > .9 ? 1 : 2) + kaart(tus(82, 180, s.b), tus(104, 126, s.b), 3, 1) + kaart(tus(278, 180, s.b), tus(104, 126, s.b), 3, s.b > .9 ? 1 : 2); } }));

/* kgv: twee vuurtorens knipperen om de 4 en 6 seconden. */
M.toren = { a: 4, b: 6, kgv: 12 };
zet('kl-toren', maak({ naam: 'Twee vuurtorens knipperen om de 4 en om de 6 seconden; na 12 seconden knipperen ze tegelijk', hoog: 214, scenes: [
  ['Twee vuurtorens knipperen samen op tijd 0. De ene daarna elke 4 seconden, de andere elke 6 seconden.', { t: 0 }],
  ['Na 4 seconden knippert alleen de ene. Na 6 seconden alleen de andere. Na 8 weer de ene.', { t: 8 }],
  ['Na 12 seconden knipperen ze voor het eerst weer samen. 12 is het kgv van 4 en 6.', { t: 12 }]],
  teken: s => { const X = v => 74 + 21 * v, y = [58, 128], aan = p => Math.abs(s.t / p - Math.round(s.t / p)) * p < .3; const torentje = (yy, p, k) => V([[22, yy + 28], [46, yy + 28], [41, yy - 8], [27, yy - 8]], { k: '#fff' }) + R(27, yy - 22, 14, 14, { k: aan(p) ? '#ffe14d' : 'grijs' }) + (aan(p) ? L(46, yy - 15, 62, yy - 20, { k: BRUIN, d: 3 }) + L(46, yy - 11, 62, yy - 6, { k: BRUIN, d: 3 }) : '') + L(X(0), yy, X(12), yy, { d: 2, k: GRIJS }) + rij(12 / p + 1, i => i * p <= s.t + .1 ? C(X(i * p), yy, 9, { k }) + T(X(i * p), yy + 28, i * p, { m: 15 }) : '');
    return torentje(y[0], 4, 1) + torentje(y[1], 6, 2) + L(X(s.t), 26, X(s.t), 146, { k: ROOD, d: 2, s: 1 }) + som('tijd: ' + Math.round(s.t) + ' s', 200); } }));

/* Euclides: rechthoek 30 bij 12 vullen met vierkanten. */
M.vierkanten = { a: 30, b: 12, rij: [[12, 2], [6, 2]], ggd: 6 };
zet('kl-vierkanten', maak({ naam: 'Een rechthoek van 30 bij 12 wordt gevuld met de grootste vierkanten die passen', hoog: 206, scenes: [
  ['Een vloer van 30 bij 12. Zoek de grootste vierkante tegel waarmee je alles precies vult.', { n: 0 }],
  ['Leg eerst zo groot mogelijke vierkanten: 12 bij 12. Er passen er 2. Er blijft een strook van 6 bij 12 over.', { n: 2 }],
  ['Vul die strook met vierkanten van 6 bij 6. Dat komt precies uit. De ggd van 30 en 12 is 6.', { n: 4 }],
  ['Met tegels van 6 bij 6 past ook de rest. 6 is dus de grootste tegel voor de hele vloer.', { t: 1 }]],
  teken: s => { const e = 10.6, x = 21, y = 24; const vk = (a, b, m, i, k) => { const o = klem(s.n - i); return o <= 0 ? '' : R(x + a * e, y + b * e, m * e, m * e, { k, o }) + (s.t > .5 ? '' : T(x + (a + m / 2) * e, y + (b + m / 2) * e + 6, m, { m: 18, o })); }; return R(x, y, 30 * e, 12 * e, { k: 'licht', d: 3 }) + vk(0, 0, 12, 0, 1) + vk(12, 0, 12, 1, 1) + vk(24, 0, 6, 2, 2) + vk(24, 6, 6, 3, 2) + (s.t > .5 ? rij(6, i => L(x + i * 6 * e, y, x + i * 6 * e, y + 12 * e, { d: 3, k: ROOD })) + L(x, y + 6 * e, x + 30 * e, y + 6 * e, { d: 3, k: ROOD }) : '') + T(180, 17, '30', { m: 16 }) + som(s.t > .5 ? 'tegel van 6 bij 6' : s.n > 3 ? '12 = 2 × 6 + 0' : s.n > .5 ? '30 = 2 × 12 + 6' : '30 bij 12', 188); } }));

/* ---------- Cijferen ---------- */
const staafje = (x, y, k = 1, o) => rij(10, j => R(x, y + j * 11, 14, 11, { k, d: 1, o }));
/* 27 + 15: tien losse blokjes worden een staaf. */
M.wissel = { a: 27, b: 15, uit: 42 };
zet('kl-onthouden', maak({ naam: 'Twaalf losse blokjes: tien schuiven samen tot een nieuwe staaf, twee blijven over', hoog: 214, scenes: [
  ['27 + 15. Leg het neer met staven van 10 en losse blokjes. 7 + 5 = 12 losse blokjes.', { u: 0, v: 0 }],
  ['Tien losse blokjes schuiven samen tot één nieuwe staaf. Er blijven 2 blokjes over.', { u: 1 }],
  ['Die nieuwe staaf is het cijfer dat je onthoudt: 2 + 1 + 1 = 4 staven. Samen 42.', { v: 1 }]],
  teken: s => rij(3, k => staafje(30 + k * 26 + (k === 2 ? 10 * (1 - s.v) : 0), 16)) + rij(12, i => { const op = i < 10, x0 = 196 + (i % 4) * 30, y0 = 20 + Math.floor(i / 4) * 34; return op ? R(tus(x0, tus(140, 108, s.v), s.u), tus(y0, 16 + i * 11, s.u), tus(20, 14, s.u), tus(20, 11, s.u), { k: s.u > .5 ? 2 : 3, d: 1.2 }) : R(x0, y0, 20, 20, { k: 3, d: 1.2 }); }) + T(80, 156, s.v > .5 ? '4 tientallen' : '3 tientallen', { m: 15 }) + T(256, 156, s.u > .5 ? '2 eenheden' : '12 eenheden', { m: 15 }) + som(s.v > .5 ? '27 + 15 = 42' : '27 + 15', 198) }));

/* 43 − 17: een staaf breken. */
M.leen = { a: 43, b: 17, uit: 26 };
zet('kl-lenen', maak({ naam: 'Een staaf van tien valt uiteen in losse blokjes, zodat er 7 af kunnen', hoog: 214, scenes: [
  ['43 − 17. Je hebt 4 staven en 3 losse blokjes. Er moeten 7 losse blokjes af, maar er zijn er maar 3.', { u: 0, e: 0, t: 0 }],
  ['Breek één staaf in 10 losse blokjes. Nu heb je 3 staven en 13 blokjes. Dat is nog steeds 43!', { u: 1 }],
  ['Haal er 7 blokjes af: 6 over. Haal er 1 staaf af: 2 over. Dat is 26.', { e: 1, t: 1 }]],
  teken: s => rij(3, k => staafje(28 + k * 26, 16, 1, k === 2 ? 1 - .88 * s.t : 1)) + rij(13, i => { const x1 = 176 + (i % 5) * 32, y1 = 20 + Math.floor(i / 5) * 36, weg = i >= 6, o = weg ? 1 - .85 * s.e : 1; return i < 3 ? R(x1, y1, 20, 20, { k: 3, d: 1.2, o }) : R(tus(106, x1, s.u), tus(16 + (i - 3) * 11, y1, s.u), tus(14, 20, s.u), tus(11, 20, s.u), { k: s.u > .5 ? 2 : 1, d: 1.2, o }); }) + som(s.e > .5 ? '43 − 17 = 26' : s.u > .5 ? '3 staven en 13 los = 43' : '43 − 17', 190) }));

/* 200 − 6: wisselen over een nul. */
M.nullen = { a: 200, b: 6, uit: 194 };
zet('kl-nullen', maak({ naam: 'Een briefje van 100 wordt tien tientjes en één tientje wordt tien euro; er blijven negen tientjes liggen', hoog: 224, scenes: [
  ['Je hebt € 200: 2 briefjes van 100. Je moet € 6 betalen, maar je hebt geen losse euro’s en geen tientjes.', { a: 0, b: 0, c: 0 }],
  ['Wissel 1 honderdje voor 10 tientjes.', { a: 1 }],
  ['Wissel 1 tientje voor 10 euro’s. Er blijven 9 tientjes liggen. Daar komt de 9 vandaan!', { b: 1 }],
  ['Betaal € 6. Over: 1 honderdje, 9 tientjes en 4 euro. Dat is € 194.', { c: 1 }]],
  teken: s => { const kop = ['honderd', 'tien', 'één'], n = [s.a > .5 ? 1 : 2, s.b > .5 ? 9 : s.a > .5 ? 10 : 0, s.c > .5 ? 4 : s.b > .5 ? 10 : 0]; return [66, 180, 294].map((x, i) => R(x - 54, 8, 108, 158, { k: 'licht', d: 1.5 }) + T(x, 26, kop[i], { m: 14, k: GRIJS }) + T(x, 202, n[i], { m: 28, k: ROOD })).join('') + biljet(28, 44, 76, '100', 1) + (s.a < 1 ? biljet(tus(28, 142, s.a), 78, 76, '100', 1, 1 - s.a) : '') + (s.a > 0 ? rij(10, i => i === 9 && s.b > 0 ? (s.b < 1 ? biljet(tus(184, 260, s.b), 138, 40, '10', 2, 1 - s.b) : '') : biljet(134 + (i % 2) * 50, 38 + Math.floor(i / 2) * 25, 40, '10', 2, s.a)) : '')
    + (s.b > 0 ? rij(10, i => C(262 + (i % 3) * 32, 52 + Math.floor(i / 3) * 30, 11, { k: 3, o: s.b * (i >= 4 ? 1 - .88 * s.c : 1) })) : ''); } }));

/* 23 × 14 als tuin van 23 bij 14. */
M.tuin = { a: 23, b: 14, delen: [92, 230], uit: 322 };
zet('kl-tuin', maak({ naam: 'Een rechthoek van 23 bij 14 wordt gesplitst in een deel van 4 hoog en een deel van 10 hoog', hoog: 224, scenes: [
  ['23 × 14 is een tuin van 23 bij 14 meter. Hoeveel tegels van 1 bij 1 passen erin?', { u: 0, a: 0, b: 0 }],
  ['Splits 14 in 4 en 10. Het deel van 4 hoog heeft 23 × 4 = 92 tegels. Dat is de eerste rij op papier.', { u: 1, a: 1 }],
  ['Het deel van 10 hoog heeft 23 × 10 = 230 tegels. Daarom eindigt de tweede rij op een 0.', { b: 1 }],
  ['Samen 92 + 230 = 322 tegels.', { t: 1 }]],
  teken: s => { const e = 9.6, x = 34, y = 18, g = 14 * s.u; const deel = (yy, h, k) => R(x, yy, 23 * e, h * e, { k, d: 2.5 }) + rij(22, i => L(x + (i + 1) * e, yy, x + (i + 1) * e, yy + h * e, { d: .5, k: INKT, o: .4 })) + rij(h - 1, i => L(x, yy + (i + 1) * e, x + 23 * e, yy + (i + 1) * e, { d: .5, k: INKT, o: .4 })); return deel(y, 4, s.a > .5 ? 2 : 'licht') + deel(y + 4 * e + g, 10, s.b > .5 ? 1 : 'licht') + T(x + 11.5 * e, 13, '23', { m: 15 }) + (s.u > .5 ? T(20, y + 2 * e + 5, '4') + T(18, y + 9 * e + g + 5, '10') : T(18, y + 7 * e + 5, '14')) + (s.a > .5 ? T(302, y + 2 * e + 6, '92', { m: 22, k: ROOD }) : '') + (s.b > .5 ? T(302, y + 9 * e + g + 6, '230', { m: 22, k: ROOD }) : '') + (s.t > .5 ? som('92 + 230 = 322', 208) : ''); } }));

/* ---------- Negenproef en elfproef ---------- */
const klok = (cx, cy, r, stand, n = 9) => C(cx, cy, r, { k: '#fff', d: 3 }) + rij(n, i => { const [x, y] = pk(cx, cy, r - 17, 90 - i * 360 / n); return T(x, y + 5, i, { m: 15 }); }) + pijl(cx, cy, ...pk(cx, cy, r - 32, 90 - stand * 360 / n), { k: ROOD, d: 4 });
/* Een klok met 9 uren: 25 + 13. */
M.klok = { a: 25, b: 13, som: 38, rest: x => x % 9 };
zet('kl-klok', maak({ naam: 'Een wijzer draait over een klok met negen uren; hij eindigt voor beide wegen op dezelfde plek', hoog: 226, scenes: [
  ['Zie de rest bij delen door 9 als een klok met maar 9 uren: 0 tot en met 8. Hele rondes tellen niet mee.', { w: 0 }],
  ['Ga 25 stappen verder: 2 hele rondes en nog 7. Je kunt dus net zo goed 7 stappen zetten: 2 + 5.', { w: 25 }],
  ['Nu nog 13 stappen erbij, of 1 + 3 = 4. Je staat op 2.', { w: 38 }],
  ['Direct 38 stappen: 3 + 8 = 11 en 1 + 1 = 2. Weer op 2. De som 25 + 13 = 38 kan dus kloppen.', { t: 1 }]],
  teken: s => klok(116, 112, 100, s.w) + T(284, 66, Math.round(s.w), { m: 34 }) + T(284, 90, 'stappen', { m: 15 }) + T(284, 142, 'stand ' + Math.round(s.w) % 9, { m: 20, k: ROOD }) + (s.t > .5 ? T(284, 180, '✓ gelijk', { m: 18, k: '#17703f' }) : '') }));

/* Elf: een tienstaaf mist 1. 34 heeft rest 4 − 3 = 1. */
M.elf = { n: 34, rest: 1 };
zet('kl-elf', maak({ naam: 'Drie staven van tien missen elk één blokje om elf te worden; losse blokjes vullen de gaten', hoog: 218, scenes: [
  ['Maak groepen van 11. Een staaf van 10 mist er steeds 1. Dat is een tekort van 1: je telt −1.', { u: 0 }],
  ['34 heeft 3 staven: 3 gaten. Vul ze met 3 van de 4 losse blokjes.', { u: 1 }],
  ['Er blijft 4 − 3 = 1 blokje over. De rest van 34 bij delen door 11 is dus 1.', { t: 1 }]],
  teken: s => rij(3, k => rij(10, j => R(36 + k * 46, 30 + j * 14, 26, 14, { k: 1, d: 1 })) + R(36 + k * 46, 12, 26, 18, { k: 'none', s: 1, r: ROOD })) + rij(4, i => i < 3 ? R(tus(206 + i * 36, 36 + i * 46, s.u), tus(60, 13, s.u), 26, tus(26, 16, s.u), { k: 2 }) : R(206 + i * 36, 60, 26, 26, { k: 2 })) + rij(3, k => T(49 + k * 46, 188, s.u > .9 ? '11' : '10', { m: 16 })) + (s.t > .5 ? T(276, 130, '4 − 3 = 1', { m: 20, k: ROOD }) : '') + T(276, 34, s.u > .9 ? '1 los' : '4 los', { m: 16 }) }));

/* Fout van 9: een ronde te ver. */
M.rond = { goed: 23, fout: 32 };
zet('kl-ronde', maak({ naam: 'Een antwoord dat 9 te groot is, staat op de klok met negen uren op dezelfde plek', hoog: 226, scenes: [
  ['Het goede antwoord is 23. Op de klok met 9 uren staat de wijzer op 5.', { w: 23 }],
  ['Iemand schrijft 32. Dat is 9 te veel: precies één hele ronde verder.', { w: 32 }],
  ['De wijzer staat weer op 5. De negenproef ziet geen verschil, maar het antwoord is wel fout!', { t: 1 }]],
  teken: s => klok(116, 112, 100, s.w) + T(284, 78, Math.round(s.w), { m: 36, k: s.t > .5 ? '#b3261e' : INKT }) + T(284, 118, 'stand 5', { m: 20, k: ROOD }) + (s.t > .5 ? T(284, 156, '✗ niet gezien', { m: 16, k: '#b3261e' }) : '') }));

/* Deling terugdraaien met dozen. */
M.dozen = { deeltal: 18, deler: 6, uit: 3 };
zet('kl-dozen', maak({ naam: 'Achttien eieren gaan in drie dozen van zes en komen er weer uit', hoog: 178, scenes: [
  ['18 : 6 = 3. Je verdeelt 18 eieren in dozen van 6. Je krijgt 3 dozen.', { u: 1 }],
  ['Draai de film terug: haal ze er weer uit. 3 dozen van 6 is 18 eieren.', { u: 0 }],
  ['Delen en vermenigvuldigen maken elkaar ongedaan. Daarom controleer je 18 : 6 = 3 met 6 × 3 = 18.', { t: 1 }]],
  teken: s => rij(3, d => R(24 + d * 112, 78, 88, 58, { k: 'licht', o: tus(.35, 1, s.u) }) + rij(6, j => { const n = d * 6 + j; return C(tus(24 + n * 18.3, 40 + d * 112 + (j % 3) * 28, s.u), tus(38, 94 + Math.floor(j / 3) * 26, s.u), 8.5, { k: 2, d: 1.4 }); })) + som(s.t > .5 ? '6 × 3 = 18' : s.u > .5 ? '18 : 6 = 3' : '3 × 6 = 18', 168) }));

/* ---------- Breuken ---------- */
/* 1/4 en 1/6: strepen op dezelfde plek bij 12. */
M.streep = { a: 4, b: 6, kgv: 12 };
zet('kl-strepen', maak({ naam: 'Een reep in vieren en een reep in zessen krijgen allebei strepen voor twaalf stukjes', hoog: 212, scenes: [
  ['Een reep in 4 stukken en een even lange reep in 6 stukken. De strepen vallen niet op dezelfde plek.', { u: 0 }],
  ['Snijd elk kwart in 3 en elk zesde in 2. Nu hebben beide repen 12 even grote stukjes.', { u: 1 }],
  ['Een kwart is 3 van die stukjes, een zesde is er 2. Ze hebben dezelfde maat gekregen.', { t: 1 }]],
  teken: s => { const X = v => 24 + 312 * v, reep = (y, n, f, k) => R(X(0), y, 312, 46, { k: 'licht' }) + R(X(0), y, 312 / n, 46, { k }) + rij(n - 1, i => L(X((i + 1) / n), y, X((i + 1) / n), y + 46, { d: 3 })) + (s.u > 0 ? rij(11, i => L(X((i + 1) / 12), y, X((i + 1) / 12), y + 46 * s.u, { d: 1.5, s: 1, k: ROOD })) : ''); return reep(28, 4, 3, 1) + reep(116, 6, 2, 2) + T(X(1 / 8), 20, s.t > .5 ? '3/12' : '1/4', { k: ROOD, m: 17 }) + T(X(1 / 12), 108, s.t > .5 ? '2/12' : '1/6', { k: ROOD, m: 17 }) + som(s.u > .5 ? 'allebei in 12 stukjes' : '4 stukken en 6 stukken', 198); } }));

/* 1/2 + 1/3 als stukken pizza. */
M.pizza = { a: [1, 2], b: [1, 3], uit: [5, 6] };
const taart = (cx, cy, r, van, n, van1, k, o) => rij(n, i => V([[cx, cy], ...Array.from({ length: 25 }, (_, j) => pk(cx, cy, r, 90 - (van + (i + j / 24) * van1) * 360))], { k, o }));
zet('kl-pizza', maak({ naam: 'Een halve en een derde pizza worden in zesden gesneden en op één bord gelegd', hoog: 214, scenes: [
  ['Een halve pizza en een derde pizza. De stukken zijn niet even groot. Je kunt ze zo niet tellen.', { c: 0, u: 0 }],
  ['Snijd allebei in zesden. De halve wordt 3 stukken, de derde wordt 2 stukken.', { c: 1 }],
  ['Leg ze op één bord: 3 + 2 = 5 stukken. Dat is 5/6. De stukken blijven zesden!', { u: 1 }]],
  teken: s => { const r = 66, bx = tus(268, 180, s.u), ax = tus(92, 180, s.u), v = .5 * s.u; return (s.u > 0 ? C(180, 88, r + 8, { k: '#fff', r: GRIJS, o: s.u }) : '') + (s.u < 1 ? C(ax, 88, r + 5, { k: '#fff', r: GRIJS, o: 1 - s.u }) + C(bx, 88, r + 5, { k: '#fff', r: GRIJS, o: 1 - s.u }) : '') + (s.c < .5 ? taart(ax, 88, r, 0, 1, .5, 2) + taart(bx, 88, r, v, 1, 1 / 3, 1) : taart(ax, 88, r, 0, 3, 1 / 6, 2) + taart(bx, 88, r, v, 2, 1 / 6, 1)) + (s.u > .9 ? som('3/6 + 2/6 = 5/6', 198) : s.u < .1 ? T(92, 196, s.c > .5 ? '3/6' : '1/2', { m: 20, k: ROOD }) + T(268, 196, s.c > .5 ? '2/6' : '1/3', { m: 20, k: ROOD }) : ''); } }));

/* 2/3 van 4/5 van een plak chocola. */
M.plak = { a: [2, 3], b: [4, 5], uit: [8, 15] };
zet('kl-plak', maak({ naam: 'Van een plak in vijf stroken worden er vier gekleurd en daarvan twee derde genomen', hoog: 216, scenes: [
  ['Een bakplaat koek. Er is nog 4/5 over: 4 van de 5 stroken.', { a: 1, b: 0 }],
  ['Jij krijgt 2/3 van wat er over is. Snijd de plaat overdwars in 3 lagen.', { s: 1 }],
  ['Neem 2 van de 3 lagen. Je hebt 2 × 4 = 8 stukjes. De hele plaat heeft 3 × 5 = 15 stukjes: 8/15.', { b: 1 }]],
  teken: s => { const b = 46, h = 48, x = 65, y = 10; return rij(5, i => rij(3, j => R(x + i * b, y + j * h, b, h, { k: i < 4 ? (j < 2 && s.b > .5 ? 2 : 'licht') : '#fff', d: 1, r: s.s > .5 ? INKT : false }))) + rij(6, i => L(x + i * b, y, x + i * b, y + 3 * h, { d: 2.5 })) + L(x, y, x + 5 * b, y) + L(x, y + 3 * h, x + 5 * b, y + 3 * h) + (s.s > 0 ? [1, 2].map(j => L(x, y + j * h, x + 5 * b * s.s, y + j * h, { k: ROOD, d: 3 })).join('') : '') + T(x + 2 * b, 178, '4/5', { m: 17, k: VAK }) + (s.b > .5 ? T(32, y + h + 6, '2/3', { m: 17, k: ROOD }) + som('2/3 × 4/5 = 8/15', 206) : ''); } }));

/* 3 liter in bekers van 3/4. */
M.bekers = { liter: 3, beker: 3 / 4, uit: 4 };
zet('kl-bekers', maak({ naam: 'Drie liter water wordt in kwarten verdeeld; drie kwarten vullen telkens één beker', hoog: 220, scenes: [
  ['Je hebt 3 liter limonade. In een beker gaat 3/4 liter. Hoeveel bekers kun je vullen?', { k: 0, b: 0 }],
  ['Verdeel elke liter in 4 kwarten. Je hebt 3 × 4 = 12 kwarten. Daar komt keer 4 vandaan.', { k: 1 }],
  ['In elke beker gaan 3 kwarten. 12 : 3 = 4 bekers. Daar komt gedeeld door 3 vandaan.', { b: 1 }],
  ['Keer 4 en gedeeld door 3 is samen: keer 4/3. Dat is het omgekeerde van 3/4.', { t: 1 }]],
  teken: s => rij(3, i => R(44 + i * 100, 10, 72, 80, { k: '#fff', d: 3 })) + rij(12, i => { const l = Math.floor(i / 4), q = i % 4, bk = Math.floor(i / 3), r = i % 3, u = beurtZacht(s.b, i, 12); return R(tus(46 + l * 100, 34 + bk * 80, u), tus(70 - q * 19.5, 158 - r * 16, u), tus(68, 52, u), tus(s.k > .5 ? 18 : 19.5, 15, u), { k: 2, d: s.k > .5 ? 1.5 : 0, r: s.k > .5 ? INKT : false }); }) + (s.b > .3 ? rij(4, i => lijnpad([[31 + i * 80, 118], [31 + i * 80, 175], [89 + i * 80, 175], [89 + i * 80, 118]], { d: 3, o: s.b })) : '') + som(s.t > .5 ? '3 : 3/4 = 3 × 4/3 = 4' : s.b > .5 ? '12 : 3 = 4 bekers' : s.k > .5 ? '3 × 4 = 12 kwarten' : '3 : 3/4 = ?', 208) }));

/* 2/3 tegen 3/5 op een rooster van 15. */
M.vergelijk = { a: [2, 3], b: [3, 5], tellers: [10, 9], noemer: 15 };
zet('kl-rooster', maak({ naam: 'Twee even grote platen worden in 15 vakjes verdeeld, zodat je de gekleurde vakjes kunt tellen', hoog: 200, scenes: [
  ['Wat is meer: 2/3 of 3/5? Twee even grote platen. De ene heeft 3 rijen, de andere 5 kolommen.', { g: 0 }],
  ['Geef de linker ook 5 kolommen en de rechter ook 3 rijen. Nu hebben ze allebei 15 vakjes.', { g: 1 }],
  ['Tel: links 2 × 5 = 10 vakjes, rechts 3 × 3 = 9 vakjes. 2/3 is dus net iets meer.', { t: 1 }]],
  teken: s => { const b = 28, h = 38, plaat = (x, links) => rij(15, i => { const k = i % 5, r = Math.floor(i / 5); return R(x + k * b, 14 + r * h, b, h, { k: links ? (r < 2 ? 1 : '#fff') : (k < 3 ? 2 : '#fff'), r: false }); }) + rij(4, i => { const o = links ? s.g : 1; return o > 0 ? L(x + (i + 1) * b, 14, x + (i + 1) * b, 128, { d: links ? 1.8 : 3, k: links ? ROOD : INKT, o }) : ''; }) + rij(2, i => { const o = links ? 1 : s.g; return o > 0 ? L(x, 14 + (i + 1) * h, x + 140, 14 + (i + 1) * h, { d: links ? 3 : 1.8, k: links ? INKT : ROOD, o }) : ''; }) + R(x, 14, 140, 114, { k: 'none', d: 3 }); return plaat(20, true) + plaat(200, false) + T(90, 156, s.t > .5 ? '2/3 = 10/15' : '2/3', { m: 19, k: ROOD }) + T(270, 156, s.t > .5 ? '3/5 = 9/15' : '3/5', { m: 19, k: ROOD }) + (s.t > .5 ? T(180, 188, '10 is meer dan 9', { m: 17 }) : ''); } }));

/* 4 broodjes kosten 6 euro, wat kosten er 10? */
M.brood = { n: 4, prijs: 6, een: 1.5, vraag: 10, uit: 15 };
zet('kl-broodjes', maak({ naam: 'Van vier broodjes gaat het naar één broodje en dan naar tien broodjes', hoog: 214, scenes: [
  ['4 broodjes kosten 6 euro. Wat kosten 10 broodjes?', { f: 0 }],
  ['Ga eerst naar 1 broodje. Verdeel de 6 euro over 4 broodjes: € 1,50 per stuk.', { f: 1 }],
  ['Nu 10 broodjes: 10 × € 1,50 = € 15.', { f: 2 }],
  ['De regel van drieën doet hetzelfde, maar keert de volgorde om: eerst 6 × 10 = 60, dan 60 : 4 = 15.', { f: 3 }]],
  teken: s => { const br = (x, y, o) => `<g${o < 1 ? ` opacity="${o}"` : ''}><path d="M${x - 14} ${y + 8}q0 -18 14 -18t14 18z" fill="#e9b872" stroke="${INKT}" stroke-width="1.8"/></g>`; const n = s.f < .5 ? 4 : s.f < 1.5 ? 1 : 10; return rij(10, i => { const o = i < 1 ? 1 : i < 4 ? (s.f < 1 ? 1 - s.f : klem(s.f - 1)) : klem(s.f - 1); return o > 0 ? br(70 + (i % 5) * 54, 34 + Math.floor(i / 5) * 40, o) : ''; }) + T(120, 132, n + (n === 1 ? ' broodje' : ' broodjes'), { m: 19 }) + T(252, 132, n === 4 ? '€ 6' : n === 1 ? '€ 1,50' : '€ 15', { m: 24, k: ROOD }) + (s.f > 2.5 ? som('6 × 10 : 4 = 15', 184, { k: VAK }) : s.f > 1.5 ? som('10 × 1,50 = 15', 184, { k: VAK }) : s.f > .5 ? som('6 : 4 = 1,50', 184, { k: VAK }) : ''); } }));

/* ---------- Worteltrekken ---------- */
/* √529 = 23: een plein van 529 tegels. */
M.plein = { opp: 529, tien: 20, een: 3, rest: 129 };
zet('kl-plein', maak({ naam: 'Een vierkant plein van 529 tegels wordt opgebouwd: eerst 20 bij 20, dan een rand van 3 breed', hoog: 226, scenes: [
  ['√529 vraagt: je hebt 529 tegels. Hoe lang is de zijde van het vierkante plein?', { a: 0, r: 0, h: 0 }],
  ['Begin groot. 20 bij 20 kost 400 tegels. 30 bij 30 zou 900 kosten, dat is te veel. Over: 129.', { a: 1 }],
  ['Leg met de rest een rand aan twee kanten. Een rand van 3 breed kost 2 × 20 × 3 = 120 tegels.', { r: 1 }],
  ['En nog een hoekje van 3 × 3 = 9. Samen 129. Alles is op. De zijde is 20 + 3 = 23.', { h: 1 }]],
  teken: s => { const e = 7.4, x = 34, y = 14, A = 20 * e, B = 3 * e; return (s.a > 0 ? R(x, y, A, A, { k: 1, o: s.a }) + T(x + A / 2, y + A / 2 + 6, '400', { m: 20, o: s.a }) : rij(60, i => R(40 + (i % 12) * 14, 30 + Math.floor(i / 12) * 14, 11, 11, { k: 1, d: 1 }))) + (s.r > 0 ? R(x + A + 20 * (1 - s.r), y, B, A, { k: 2, o: s.r }) + R(x, y + A + 20 * (1 - s.r), A, B, { k: 2, o: s.r }) + T(x + A / 2, y + A + 17, '60', { m: 15, o: s.r }) : '') + (s.h > 0 ? R(x + A, y + A, B, B, { k: 3, o: s.h }) + T(x + A + B / 2, y + A + 17, '9', { m: 15, o: s.h }) : '') + (s.a > .5 ? T(x + A / 2, y + A + B + 20, s.h > .5 ? '20 + 3 = 23' : '20', { m: 17, k: ROOD }) : '') + T(290, 70, 'over', { m: 16 }) + T(290, 104, s.h > .5 ? '0' : s.r > .5 ? '9' : s.a > .5 ? '129' : '529', { m: 30, k: ROOD }); } }));

/* √10404 = 102: een rand van 10 breed past niet. */
M.rand = { opp: 10404, a: 100, tien: 2 * 100 * 10 + 100, over: 404, twee: 2 * 100 * 2 + 4 };
zet('kl-rand', maak({ naam: 'Een rand van tien breed kost te veel tegels; een rand van twee breed past precies', hoog: 226, scenes: [
  ['Een plein van 100 bij 100 ligt al. Er zijn nog 404 tegels over.', { b: 0, x: 0 }],
  ['Past een rand van 10 breed? Die kost 2 × 100 × 10 + 100 = 2100 tegels. Dat is veel te veel. Schrijf 0 tientallen.', { b: 10, x: 1 }],
  ['Een rand van 2 breed kost 2 × 100 × 2 + 4 = 404 tegels. Precies goed! De zijde is 102, met een 0 in het midden.', { b: 2, x: 0 }]],
  teken: s => { const e = 1.6, x = 30, y = 14, A = 100 * e, B = s.b * e * (s.b < 4 ? 2.2 : 1.6), k = s.x > .5 ? 'none' : 2; return R(x, y, A, A, { k: 1 }) + T(x + A / 2, y + A / 2 + 6, '100 bij 100', { m: 17 }) + (B > .5 ? R(x + A, y, B, A, { k, s: s.x > .5 }) + R(x, y + A, A, B, { k, s: s.x > .5 }) + R(x + A, y + A, B, B, { k: s.x > .5 ? 'none' : 3, s: s.x > .5 }) : '') + T(290, 56, 'over: 404', { m: 17 }) + (s.b > .5 ? T(290, 90, s.x > .5 ? 'nodig: 2100' : 'nodig: 404', { m: 17, k: ROOD }) + T(290, 124, s.x > .5 ? '✗ past niet' : '✓ past', { m: 17, k: s.x > .5 ? '#b3261e' : '#17703f' }) : ''); } }));

/* √3 op een getallenlijn die inzoomt. */
M.zoom = [[1, 2], [1.7, 1.8], [1.73, 1.74]];
zet('kl-zoom', maak({ naam: 'Een vergrootglas zoomt in op de getallenlijn; elk volgend cijfer maakt het stukje tien keer zo klein', hoog: 206, scenes: [
  ['√3 is geen heel getal. 1 × 1 = 1 is te klein, 2 × 2 = 4 is te groot. √3 ligt dus tussen 1 en 2.', { z: 0 }],
  ['Zoom in op dat stuk. 1,7 × 1,7 = 2,89 en 1,8 × 1,8 = 3,24. √3 ligt tussen 1,7 en 1,8.', { z: 1 }],
  ['Nog een keer. √3 ligt tussen 1,73 en 1,74. Elk cijfer achter de komma maakt het stukje 10 keer zo klein.', { z: 2 }]],
  teken: s => { const i = Math.floor(s.z + .001), u = s.z - i, A = M.zoom[i], B = M.zoom[Math.min(2, i + 1)], a = tus(A[0], B[0], u), b = tus(A[1], B[1], u), X = v => 30 + 300 * (v - a) / (b - a), st = 10 ** -(i + 1), n0 = Math.ceil(a / st - 1e-6); let uit = L(20, 92, 340, 92, { d: 3 }); for (let q = n0; q * st <= b + 1e-9; q++) { const v = q * st, groot = q % 10 === 0; uit += L(X(v), 92 - (groot ? 14 : 8), X(v), 92 + (groot ? 14 : 8), { d: groot ? 3 : 1.5 }) + (u < .05 && (groot || q % 10 === 5 || i > 0 && Math.abs(v - 1.7 - (i > 1 ? .03 : 0)) < 1e-6) ? T(X(v), 126, nl(v, i + 1), { m: 14 }) : ''); } return uit + pijl(X(Math.sqrt(3)), 44, X(Math.sqrt(3)), 82, { k: ROOD, d: 4 }) + T(X(Math.sqrt(3)), 34, '√3', { m: 20, k: ROOD }) + som(['1 en 2', '1,7 en 1,8', '1,73 en 1,74'][Math.round(s.z)], 186, { k: VAK }); } }));

/* √0,49: 49 van de 100 vakjes. */
M.honderd = { opp: .49, zijde: .7 };
zet('kl-paar', maak({ naam: 'Een vierkante meter is verdeeld in honderd vakjes; 49 daarvan vormen een vierkant met zijde 0,7', hoog: 226, scenes: [
  ['Een vierkante meter: 1 bij 1. Verdeel elke zijde in 10. Je krijgt 10 × 10 = 100 vakjes.', { n: 0 }],
  ['0,49 is 49 van die 100 vakjes. Kun je er een vierkant van leggen? Ja: 7 bij 7.', { n: 49 }],
  ['De zijde is 7 van de 10 stukjes: 0,7. Bij de oppervlakte heb je 2 cijfers, bij de zijde maar 1. Daarom werk je met paren.', { t: 1 }]],
  teken: s => { const m = 18, x = 24, y = 12; return rij(100, i => { const k = i % 10, r = Math.floor(i / 10), nr = r * 7 + k, aan = k < 7 && r < 7 && nr < s.n; return R(x + k * m, y + r * m, m, m, { k: aan ? 2 : '#fff', d: .8 }); }) + R(x, y, 10 * m, 10 * m, { k: 'none', d: 3 }) + (s.t > .5 ? L(x, y + 7 * m, x + 7 * m, y + 7 * m, { k: ROOD, d: 6 }) + T(280, 116, 'zijde 0,7', { m: 18, k: ROOD }) : '') + T(280, 72, s.n > 1 ? `0,${String(Math.round(s.n)).padStart(2, '0')} m²` : '1 m²', { m: 20, k: VAK }) + T(x + 5 * m, 212, '1 meter', { m: 15 }); } }));

export const HULP = {
  staartdelen: {
    start: { snap: '<p>Een staartdeling is eerlijk <b>geld verdelen</b>. Je begint met de grootste briefjes. Wat overblijft, wissel je voor kleiner geld.</p><div data-uh-anim="kl-geld"></div><p>Daarom werk je van links naar rechts. De honderdtallen staan vooraan.</p>' },
    deel: { snap: '<p>Hoe vaak past het? Je zoekt het <b>grootste</b> aantal keer dat nog past. Kijk mee met een strook.</p><div data-uh-anim="kl-past"></div><p>Is je rest even groot als de deler of groter? Dan past hij er nog een keer in. Verhoog je cijfer.</p>',
      voorkennis: [{ naar: 'tafels.html', tekst: 'Tafels', waarom: 'Als je de tafels kent, vind je het cijfer veel sneller.' }] },
    nul: { snap: '<p>Past de deler niet? Dan lijkt er niets te gebeuren. Toch moet je een <b>0</b> opschrijven. Die houdt de plek vrij.</p><div data-uh-anim="kl-nul"></div><p>Na het eerste cijfer hoort bij elk cijfer dat je erbij haalt een cijfer in de uitkomst.</p>' },
    komma: { snap: '<p>Wat doe je als er minder is dan de deler? Je gaat <b>wisselen</b> voor kleiner geld. Dat is wat de komma en de extra nullen doen.</p><div data-uh-anim="kl-komma"></div><p>De komma in de uitkomst staat er dus precies als je van hele euro’s naar dubbeltjes gaat.</p>' },
    klaar: { snap: '<p>Waarom reken je terug met keer en plus? Omdat je dan alles <b>weer bij elkaar legt</b>. Je moet uitkomen op het begin.</p><div data-uh-anim="kl-terug"></div><p>Kom je anders uit? Zoek dan eerst in de aftreksommen. Daar gaat het het vaakst mis.</p>' },
    vervolg: [{ naar: 'delen.html', tekst: 'Delen en rest', waarom: 'Daar oefen je delen op de manier van nu.' }, { naar: 'klassieke-breuken.html', tekst: 'Klassiek rekenen met breuken', waarom: 'Een deling met rest kun je ook als breuk schrijven.' }]
  },
  priemgetallen: {
    'deelbaar-wat': { snap: '<p><b>Deelbaar</b> betekent: je kunt er volle rijen van maken en er blijft niets over. Je ziet het als je met blokjes gaat leggen.</p><div data-uh-anim="kl-rijen"></div><p>Bij deelbaar gaat het alleen om de rest. Hoe groot de uitkomst is, maakt niet uit.</p>', voorkennis: [{ naar: 'delen.html', tekst: 'Delen en rest', waarom: 'Daar oefen je eerst delen met een rest.' }] },
    'deelbaar-laatste': { snap: '<p>Waarom hoef je bij 2, 5 en 10 niet naar de andere cijfers te kijken? Omdat <b>tientallen</b> altijd vanzelf goed uitkomen.</p><div data-uh-anim="kl-laatste"></div><p>Bij 5 gaat het net zo: een staaf van 10 is precies twee vijftallen.</p>' },
    'deelbaar-cijfersom': { snap: '<p>Cijfers optellen lijkt een trucje. Toch zit er iets eenvoudigs achter: 10 is <b>9 + 1</b>.</p><div data-uh-anim="kl-cijfersom"></div><p>Met honderdtallen gaat het net zo, want 100 is 99 + 1. Elk honderdtal laat dus ook 1 blokje over.</p>' },
    'deelbaar-cijfers': { snap: '<p>Bij 4 kijk je naar twee cijfers en bij 8 naar drie. Dat komt doordat <b>100</b> precies in viertallen past en 1000 precies in achttallen.</p><div data-uh-anim="kl-viertallen"></div><p>10 past niet in viertallen. Daarom is één cijfer hier niet genoeg.</p>' },
    'deelbaar-zes': { snap: '<p>6 is 2 × 3. Een getal moet daarom door <b>twee poortjes</b>. Eén poortje is niet genoeg.</p><div data-uh-anim="kl-poort"></div><p>Zo kun je ook 15 maken: deelbaar door 3 én door 5. Voor 11 bestaat een eigen regel, die je bij Negenproef en elfproef ziet.</p>' },
    'priem-wat': { snap: '<p>Probeer een getal als <b>rechthoek</b> te leggen. Lukt dat alleen met één lange rij? Dan is het een priemgetal.</p><div data-uh-anim="kl-tegels"></div><p>En 1? Eén tegel heeft maar één deler: 1. Een priemgetal heeft er precies twee. Dus 1 doet niet mee.</p>' },
    'zeef-2': { geen: 'de zeef laat zelf zien wat er wegvalt' },
    'zeef-3': { snap: '<p>Een <b>veelvoud</b> van 3 is een getal waar je op landt als je steeds 3 verder springt. Die getallen kun je wegstrepen zonder te rekenen.</p><div data-uh-anim="kl-kikker"></div><p>Sommige getallen, zoals 6, waren al weg. Daar was je bij de sprongen van 2 ook al geweest.</p>' },
    'zeef-5': { geen: 'zelfde stap als bij 3' },
    'zeef-7': { snap: '<p>Waarom mag je na 7 al stoppen? Omdat delers altijd in <b>paren</b> komen: een kleine met een grote. Heb je alle kleine gehad, dan heb je de grote ook.</p><div data-uh-anim="kl-paren"></div><p>Het eerste priemgetal na 7 is 11. En 11 × 11 is al groter dan 100.</p>' },
    'priem-klaar': { geen: 'dit is alleen de lijst met uitkomsten' },
    'ontbind-wat': { snap: '<p><b>Ontbinden</b> is een getal in stukken breken, net zo lang tot het niet kleiner kan. De stukken horen bij keer, niet bij plus.</p><div data-uh-anim="kl-breek"></div><p>Controleren is makkelijk: vermenigvuldig alle stukken weer met elkaar.</p>' },
    'ontbind-boom': { snap: '<p>Met welke twee getallen moet je beginnen? Dat maakt <b>niet uit</b>. Kijk wat er gebeurt met twee verschillende bomen.</p><div data-uh-anim="kl-bomen"></div><p>Kies dus gewoon een splitsing die je snel ziet. Alleen 1 keer het getal zelf helpt je niet verder.</p>' },
    'ladder-0': { snap: '<p>In een ladder maak je het getal steeds <b>kleiner</b>. Je haalt er telkens één priemfactor uit.</p><div data-uh-anim="kl-ladder"></div><p>Begin bij 2. Gaat dat niet meer, probeer dan 3, dan 5, dan 7. Zo sla je niets over.</p>' },
    'ladder-stap': { geen: 'één deling uit de ladder; het idee staat bij de eerste stap van de ladder' },
    'ontbind-netjes': { snap: '<p>Een <b>macht</b> is alleen een korte manier van opschrijven. Leg gelijke getallen op een stapel en tel hoe hoog die is.</p><div data-uh-anim="kl-stapel"></div><p>Let op: 2³ is 2 × 2 × 2 = 8 en niet 2 × 3 = 6.</p>' },
    'ggd-wat': { snap: '<p>De <b>ggd</b> is de grootste maat waarmee je twee dingen allebei precies kunt verdelen. Denk aan touw knippen.</p><div data-uh-anim="kl-touw"></div><p>De ggd is nooit groter dan het kleinste van de twee getallen. Het kgv is juist nooit kleiner dan het grootste. Zo haal je ze niet door elkaar.</p>' },
    'ggd-ontbind': { geen: 'herhaling van het onderdeel Ontbinden' },
    'ggd-venn': { snap: '<p>Zie de priemfactoren als <b>kaartjes</b>. Wat ze allebei hebben, mag naar het midden. Wel steeds één kaartje tegen één kaartje.</p><div data-uh-anim="kl-venn"></div><p>Heeft de een twee keer een 2 en de ander maar één keer? Dan gaat er maar één 2 naar het midden.</p>' },
    'ggd-midden': { geen: 'één vermenigvuldiging; wat de ggd betekent, staat bij de eerste stap' },
    'ggd-kgv': { snap: '<p>Het <b>kgv</b> is het eerste moment waarop twee ritmes weer samenvallen. Kijk naar twee vuurtorens.</p><div data-uh-anim="kl-toren"></div><p>Je kunt 4 × 6 = 24 nemen: dan knipperen ze ook samen. Maar 12 was eerder. In het diagram tel je wat gelijk is daarom maar één keer.</p>' },
    'euclides-waarom': { snap: '<p>Je kunt het rekenen van Euclides <b>leggen met tegels</b>. Leg steeds de grootste vierkanten die passen en ga verder met wat overblijft.</p><div data-uh-anim="kl-vierkanten"></div><p>De laatste maat die precies past, is de ggd. Zo zie je het ook gebeuren in de tabel.</p>' },
    'euclides-stap': { geen: 'één deling met rest uit de tabel; het idee staat bij de eerste stap' },
    'euclides-ggd': { geen: 'de animatie bij Waarom Euclides? laat zien dat de laatste maat overal past' },
    vervolg: [{ naar: 'klassieke-breuken.html', tekst: 'Klassiek rekenen met breuken', waarom: 'Daar gebruik je het kgv om breuken gelijknamig te maken.' }, { naar: 'getalproeven.html', tekst: 'Negenproef en elfproef', waarom: 'Daar gebruik je de cijfersom om sommen te controleren.' }]
  },
  'klassiek-cijferen': {
    op: { snap: '<p>Wat is dat kleine cijfer dat je onthoudt? Het is een <b>nieuwe staaf van 10</b>. Die hoort bij de tientallen en niet bij de losse blokjes.</p><div data-uh-anim="kl-onthouden"></div><p>Tel hem daarom mee in de volgende kolom. Vergeet je hem, dan kom je precies 10 te laag uit.</p>', voorkennis: [{ naar: 'optellen-aftrekken.html', tekst: 'Optellen en aftrekken', waarom: 'Daar oefen je kleinere sommen eerst uit je hoofd.' }] },
    af: { snap: '<p><b>Lenen</b> is eigenlijk wisselen. Je krijgt er niets bij. Je breekt een staaf van 10 in losse blokjes.</p><div data-uh-anim="kl-lenen"></div><p>Draai nooit het bovenste en onderste cijfer om. 3 − 7 is iets anders dan 7 − 3.</p>' },
    nul: { snap: '<p>Waar komen die <b>negens</b> vandaan? Doe het met geld. Je moet twee keer wisselen, want er zijn geen tientjes.</p><div data-uh-anim="kl-nullen"></div><p>Bij nog meer nullen gaat het steeds zo door. Elke nul in het midden wordt een 9. Alleen de laatste plek wordt 10.</p>' },
    keer: { snap: '<p>Waarom komt er een nul achter de tweede rij? Teken de som als een <b>tuin</b> en knip hem in twee stukken.</p><div data-uh-anim="kl-tuin"></div><p>In de tweede rij reken je niet met 1, maar met 10. De nul zorgt dat elk cijfer op de goede plek staat.</p>' },
    vervolg: [{ naar: 'staartdelen.html', tekst: 'Staartdelen', waarom: 'Daar gebruik je aftrekken en vermenigvuldigen samen.' }, { naar: 'getalproeven.html', tekst: 'Negenproef en elfproef', waarom: 'Daarmee controleer je snel een cijfersom.' }]
  },
  getalproeven: {
    rest: { snap: '<p>Reken met een <b>klok</b> die maar 9 uren heeft. Elke hele ronde brengt je terug op dezelfde plek. Alleen de rest telt.</p><div data-uh-anim="kl-klok"></div><p>Komen de twee wegen op verschillende plekken uit, dan is de som zeker fout.</p>',
      voorkennis: [{ naar: 'priemgetallen.html', tekst: 'Priemgetallen en ontbinden', waarom: 'Bij Deelbaarheid zie je met blokjes waarom de cijfersom werkt.' }] },
    elf: { snap: '<p>Waarom trek je hier soms cijfers <b>af</b>? Omdat 10 net te klein is voor een groep van 11. Elk tiental heeft een gat.</p><div data-uh-anim="kl-elf"></div><p>Bij 100 is het weer plus, want 100 is 99 + 1 en 99 is 9 × 11. Zo wisselen plus en min elkaar af.</p>' },
    blind: { snap: '<p>Een proef kan een fout <b>missen</b>. Op de klok zie je waarom: na precies één hele ronde sta je weer op dezelfde plek.</p><div data-uh-anim="kl-ronde"></div><p>Een fout van 9 maak je snel. Dat gebeurt bijvoorbeeld als je twee cijfers verwisselt, zoals 23 en 32.</p>' },
    deel: { snap: '<p>Een deling controleer je door de film <b>terug te draaien</b>. Delen en vermenigvuldigen zijn elkaars tegengestelde.</p><div data-uh-anim="kl-dozen"></div><p>Met de resten doe je hetzelfde: rest van de deler keer rest van de uitkomst.</p>' },
    vervolg: [{ naar: 'staartdelen.html', tekst: 'Staartdelen', waarom: 'Maak daar een deling en controleer hem met de negenproef.' }]
  },
  'klassieke-breuken': {
    kgv: { snap: '<p>Gelijknamig maken is <b>dezelfde maat snijden</b>. Snijd twee repen zo, dat alle stukjes even groot worden.</p><div data-uh-anim="kl-strepen"></div><p>Je kunt ook 24 stukjes maken. Dat klopt ook, maar met 12 heb je minder werk.</p>',
      voorkennis: [{ naar: 'priemgetallen.html', tekst: 'Priemgetallen en ontbinden', waarom: 'Daar leer je het kgv zoeken bij lastige noemers.' }] },
    op: { snap: '<p>Een halve en een derde: is dat samen 2/5? Nee. Kijk wat er gebeurt met echte <b>stukken pizza</b>.</p><div data-uh-anim="kl-pizza"></div><p>De noemer vertelt hoe groot een stuk is. Dat verandert niet als je er meer bij legt. Tel dus alleen de tellers op.</p>' },
    keer: { snap: '<p>Bij breuken betekent <b>keer</b> vaak: een deel <b>van</b> iets. Daarom kan de uitkomst kleiner worden. Kijk naar een plaat koek.</p><div data-uh-anim="kl-plak"></div><p>De noemers samen tellen alle stukjes van de hele plaat. De tellers samen tellen jouw stukjes.</p>' },
    deel: { snap: '<p>Waarom draai je de deler om? Lees de som als: <b>hoe vaak past het erin</b>? Kijk hoeveel bekers je kunt vullen.</p><div data-uh-anim="kl-bekers"></div><p>De uitkomst is groter dan 3. Dat klopt, want in een beker gaat minder dan 1 liter.</p>' },
    vergelijk: { snap: '<p>Kruislings vermenigvuldigen telt stiekem <b>vakjes</b>. Verdeel twee even grote platen allebei in rijen én kolommen.</p><div data-uh-anim="kl-rooster"></div><p>De noemer 15 is voor allebei gelijk. Daarom hoef je die niet op te schrijven en vergelijk je alleen de tellers.</p>' },
    drie: { snap: '<p>Bij de regel van drieën raak je snel kwijt wat je doet. Ga daarom eerst terug naar <b>één stuk</b>.</p><div data-uh-anim="kl-broodjes"></div><p>Eerst vermenigvuldigen en dan delen geeft hetzelfde. Zo hoef je minder vaak met kommagetallen te rekenen.</p>' },
    vervolg: [{ naar: 'verhoudingen.html', tekst: 'Verhoudingen', waarom: 'Daar los je zulke sommen op met een verhoudingstabel.' }]
  },
  worteltrekken: {
    kwadraat: { snap: '<p>Een wortel is de <b>zijde van een vierkant</b>. Je kent het aantal tegels en zoekt hoe lang de zijde is. Bouw het plein in stappen.</p><div data-uh-anim="kl-plein"></div><p>De twee randen verklaren waarom je op papier de wortel tot nu toe verdubbelt: er is een rand rechts en een rand onder.</p>', voorkennis: [{ naar: 'machten-wortels.html', tekst: 'Machten en wortels', waarom: 'Daar leer je wat een kwadraat en een wortel zijn.' }] },
    nul: { snap: '<p>Soms is de rest te klein voor een nieuwe rand. Dan schrijf je een <b>0</b> en ga je verder met een smallere rand.</p><div data-uh-anim="kl-rand"></div><p>Sla je de 0 over, dan staat er 12 in plaats van 102. Dat scheelt nogal!</p>' },
    komma: { snap: '<p>De meeste wortels komen nooit precies uit. Je kunt ze wel steeds beter <b>insluiten</b> tussen twee getallen.</p><div data-uh-anim="kl-zoom"></div><p>Je kapt af: je schrijft het laatste cijfer op dat nog past. 1,73 is dus een beetje te klein.</p>' },
    invoer: { snap: '<p>Waarom neem je cijfers in <b>paren</b>? Kijk naar een vierkante meter. De zijde deel je in 10, maar dan krijg je 100 vakjes.</p><div data-uh-anim="kl-paar"></div><p>Eén cijfer in de wortel hoort dus bij twee cijfers onder de wortel, aan beide kanten van de komma.</p>' },
    vervolg: [{ naar: '../wiskunde/pythagoraslab.html', tekst: 'Stelling van Pythagoras', waarom: 'Daar heb je wortels nodig om een zijde uit te rekenen.' }]
  }
};

/* De ID van een stap in Staartdelen: alleen de eerste deelstap, een nul en de komma krijgen een knop. */
export function staartStap(sd, w) {
  if (w === 0) return 'start';
  if (w > sd.stappen.length) return 'klaar';
  const s = sd.stappen[w - 1];
  return sd.decimalen && (s.komma || (w === 1 && s.i >= String(sd.deeltal).length)) ? 'komma' : w === 1 ? 'deel' : s.q === 0 ? 'nul' : null;
}
