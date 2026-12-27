/* Animaties bij de hulpknoppen van Warmtepomp en koelkast (#2276, ronde 10). */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, f1, klem, tekst, lijn, vlak, rond, pijl, maak, popje, thermometer, registreer } from '../mechanismenlab/animatiebasis.js';
import { pomp } from '../motorenlab/fietspomp.js';

/* Een blikje uit de vriezer: ook lucht van 0 °C kan iets verwarmen. */
export const BLIK = { lucht: 0, vriezer: -10 };
export const blikje = maak({
  duur: 20000, hoogte: 210, naam: 'Een blikje van −10 °C staat in lucht van 0 °C. Er stroomt warmte naar het blikje.',
  teksten: [
    'Een blikje komt uit de vriezer: −10 °C. Je zet het buiten, in lucht van 0 °C.',
    'De lucht is koud, maar het blikje is kouder. Er stroomt dus warmte van de lucht naar het blikje.',
    'Het blikje wordt 0 °C. Nu is er geen verschil meer en stopt de warmtestroom.',
    'In de verdamper stopt het niet. Het koudemiddel gebruikt de warmte om te verdampen en blijft −10 °C.'
  ],
  teken(p, k) {
    const terug = k(3), t = BLIK.vriezer + (BLIK.lucht - BLIK.vriezer) * (.4 * k(1) + .6 * k(2)) * (1 - klem(terug * 2)), stroom = klem(k(1) * 2) * (1 - k(2)) + klem(terug * 2 - 1); let s = vlak(4, 24, 210, 180, '#eef7fc', 8, WATER, 2);
    s += tekst(16, 46, 'lucht: 0 °C', { a: 'start', b: 1 });
    if (terug < .5) s += vlak(82, 84, 52, 92, ZACHT, 8, INKT, 3) + lijn(86, 96, 130, 96, INKT, 2) + lijn(86, 164, 130, 164, INKT, 2);
    else { s += `<path d="M30 112H176Q188 112 188 122T176 132H42Q30 132 30 142T42 152H190" fill="none" stroke="${INKT}" stroke-width="17" stroke-linejoin="round"/><path d="M28 112H176Q188 112 188 122T176 132H42Q30 132 30 142T42 152H192" fill="none" stroke="${WATER}" stroke-width="11"/>`; for (let i = 0; i < 9; i++) s += rond(56 + i * 15, 112 + 20 * (i % 3) + 1, 3 + (i % 2), '#fff', INKT, 1); s += tekst(108, 192, 'verdamper', { b: 1 }); }
    if (stroom > .05) { const g = stroom, sch = 5 * Math.sin(p * 14); s += `<g opacity="${f1(g)}">${terug < .5 ? pijl(26 + sch, 130, 40, 0, DONKER, 6) + pijl(190 - sch, 130, -40, 0, DONKER, 6) : pijl(70, 62 + sch, 0, 30, DONKER, 6) + pijl(146, 62 + sch, 0, 30, DONKER, 6)}</g>` + tekst(terug < .5 ? 172 : 108, 72, 'warmte', { b: 1, k: DONKER }); }
    return s + thermometer(256, 176, (t + 16) / 22, `${Math.round(t)} °C`.replace('-', '−').replace('−0', '0'), 110) + tekst(terug < .5 ? 256 : 286, 42, terug < .5 ? 'blikje' : 'koudemiddel', { b: 1 });
  }
});

/* De compressor: samenpersen maakt heet. Zelfde pomp als bij de dieselmotor, met damp. Getallen zijn een voorbeeld. */
export const damppomp = pomp({ ruimte: [1, .55, .3, .3], graden: [0, 30, 60, 60], bereik: [-20, 80], stof: 'damp', naam: 'Een zuiger perst koude damp samen. De damp wordt heter dan het water van de verwarming.',
  teksten: [
    'De damp uit de verdamper is koud, bijvoorbeeld 0 °C.',
    'De compressor duwt de damp samen. Dat duwen kost energie. Die energie komt in de damp terecht.',
    'De damp is nu veel heter, bijvoorbeeld 60 °C. Er zit nog evenveel damp in.',
    'Het water van de verwarming is 35 °C. De damp is heter, dus nu stroomt de warmte vanzelf naar het water.'
  ],
  slot: (u, y) => u <= .02 ? '' : `<g opacity="${f1(u)}">${vlak(138, 164, 76, 32, WATER, 4)}${tekst(176, 185, '35 °C', { b: 1 })}${pijl(118, (y + 196) / 2, 34, 0, DONKER, 6)}</g>` });

/* De spuitbus: de druk valt weg, een deel verdampt, de rest wordt koud. */
export const spuitbus = maak({
  duur: 20000, hoogte: 210, naam: 'Een spuitbus met vloeibaar drijfgas. Bij het spuiten verdampt een deel van de vloeistof en wordt de rest koud.',
  teksten: [
    'In veel spuitbussen zit vloeibaar drijfgas. Het is niet koud. Door de hoge druk blijft het vloeibaar.',
    'Je drukt op de knop. Achter de nauwe opening valt de druk weg.',
    'Nu verdampt een deel van de druppels meteen. Dat kost warmte. Die komt uit de druppels zelf.',
    'Daarom voelt de spray ijskoud. Het expansieventiel doet hetzelfde met het koudemiddel.'
  ],
  teken(p, k) {
    const aan = klem(k(1) * 3), y0 = 58; let s = '';
    s += vlak(34, 74, 66, 126, '#fff', 8, INKT, 3) + vlak(37, 116, 60, 81, WATER, 6, WATER, 0) + `<path d="M36 78Q44 58 56 58H78Q90 58 98 78" fill="${ZACHT}" stroke="${INKT}" stroke-width="3"/>` + vlak(54, 40 + 5 * aan, 28, 18, VAK, 4);
    for (let i = 0; i < 10; i++) s += rond(44 + (i * 17) % 48, 86 + (i * 11) % 26, 2, VAK, VAK, 0);
    s += tekst(67, 164, 'hoge', { b: 1 }) + tekst(67, 182, 'druk', { b: 1 });
    if (aan > .02) for (let i = 0; i < 20; i++) {
      const u = ((p * 1.5 + i / 20) % 1), x = 86 + u * 180 * aan, y = y0 - 6 + ((i * 7) % 11 - 5) * u * 7, damp = k(2) > .1 && (i % 2 === 0) && u > .3;
      s += damp ? rond(x, y, 3 + 3 * u, '#fff', VAK, 1.2) : rond(x, y, 4.2 - (k(2) > .1 ? 1.2 * u : 0), WATER, INKT, 1.2);
    }
    if (aan > .5) s += tekst(196, 128, 'lage druk', { b: 1 });
    if (k(2) > .3) s += rond(136, 156, 5, WATER, INKT, 1.5) + tekst(148, 161, 'druppel: wordt koud', { a: 'start' }) + rond(136, 182, 6, '#fff', VAK, 1.5) + tekst(148, 187, 'damp', { a: 'start' });
    return s + thermometer(318, 128, .62 - .5 * k(2), '', 84) + tekst(318, 162, k(2) > .5 ? 'koud' : 'niet koud', { b: 1, k: DONKER });
  }
});

/* Blokjes van 1 kJ: de warmtepomp maakt geen energie, hij haalt die op. */
export const BLOK = { stroom: 3, buiten: 6 };
export const blokjes = maak({
  duur: 22000, hoogte: 236, naam: 'Een kachel maakt van 3 blokjes stroom 3 blokjes warmte. Een warmtepomp haalt er 6 blokjes van buiten bij en levert er 9.',
  teksten: [
    'Elk blokje is 1 kJ energie. De kachel en de warmtepomp krijgen allebei 3 blokjes stroom.',
    'De kachel maakt van 3 kJ stroom 3 kJ warmte.',
    'De warmtepomp gebruikt zijn 3 kJ om 6 kJ warmte uit de buitenlucht te halen.',
    'Alles komt in huis aan: 3 + 6 = 9 kJ. Er is geen energie bij gemaakt. Die 6 kJ was buiten al.'
  ],
  teken(p, k) {
    const z = 17, blok = (x, y, kl) => vlak(x, y, z - 2, z - 2, kl, 2, INKT, 1.5), naar = (a, b, u) => a + (b - a) * u; let s = '';
    s += vlak(214, 20, 140, 84, '#fff', 6, INKT, 2.5) + vlak(214, 128, 140, 84, '#fff', 6, INKT, 2.5) + tekst(284, 38, 'in huis', { b: 1 }) + tekst(284, 146, 'in huis', { b: 1 });
    s += tekst(8, 38, 'elektrische kachel', { a: 'start', b: 1 }) + tekst(8, 146, 'warmtepomp', { a: 'start', b: 1 });
    for (let i = 0; i < BLOK.stroom; i++) { s += blok(naar(10 + i * z, 226 + i * z, k(1)), naar(52, 52, k(1)), TWEE); s += blok(naar(10 + i * z, 226 + i * z, k(3)), naar(158, 158, k(3)), TWEE); }
    for (let i = 0; i < BLOK.buiten; i++) { const u = klem(k(2) * 1.6 - i * .1), x = naar(-24, 10 + i * z, u); if (u > 0) s += blok(naar(x, 226 + i * z, k(3)), naar(190, 178, k(3)), WATER); }
    if (k(1) > .98) s += tekst(284, 94, '3 kJ', { b: 1, k: DONKER });
    if (k(3) > .98) s += tekst(342, 170, '9 kJ', { a: 'end', b: 1, k: DONKER });
    return s + blok(10, 218, TWEE) + tekst(30, 231, 'uit het stopcontact', { a: 'start' }) + (k(2) > .3 ? blok(190, 218, WATER) + tekst(210, 231, 'uit de buitenlucht', { a: 'start' }) : '');
  }
});

/* Een emmer de trap op: hoe hoger, hoe meer energie voor dezelfde emmer. */
export const HOOG = { laag: 1, hoog: 3 };
export const emmer = maak({
  duur: 22000, hoogte: 226, naam: 'Iemand draagt een emmer water één verdieping omhoog en daarna drie verdiepingen. De tweede keer kost het drie keer zo veel energie.',
  teksten: [
    'Je wilt een emmer water naar boven brengen.',
    'Eén verdieping omhoog kost weinig energie.',
    'Dezelfde emmer drie verdiepingen omhoog kost drie keer zo veel energie. Je hebt boven nog steeds één emmer.',
    'Bij een warmtepomp is het temperatuurverschil de hoogte. Een groot verschil kost meer stroom voor dezelfde warmte.'
  ],
  teken(p, k) {
    const v = 48, y0 = 200, trap = (x0, n) => { let d = `M${x0} ${y0}`; for (let i = 0; i < n * 4; i++) d += `v${-v / 4}h${n === 1 ? 14 : 8}`; return `<path d="${d}V${y0}Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`; };
    const klim = (x0, n, u) => { const b = n === 1 ? 14 : 8, i = u * n * 4; return [x0 - 8 + i * b, y0 - Math.min(n * 4, Math.ceil(i - 1e-9)) * v / 4]; };
    const draag = (x, y) => popje(x, y, .42) + `<path d="M${f1(x + 7)} ${f1(y - 17)}h15l-3 13h-9z" fill="${WATER}" stroke="${INKT}" stroke-width="2"/>`;
    let s = lijn(6, y0, 354, y0, INKT, 3) + trap(46, 1) + trap(196, 3) + draag(...klim(46, 1, k(1))) + draag(...klim(196, 3, k(2)));
    const balk = (x, u, t) => u <= .01 ? '' : vlak(x, 26, 24 * u, 14, TWEE, 2) + tekst(x, 18, t, { a: 'start', b: 1, k: DONKER });
    s += balk(20, k(1), 'energie') + balk(130, 3 * k(2), 'energie');
    return s + (k(3) > .5 ? tekst(74, 219, 'klein verschil', { b: 1 }) + tekst(250, 219, 'groot verschil', { b: 1 }) : tekst(74, 219, '1 verdieping', { b: 1 }) + tekst(250, 219, '3 verdiepingen', { b: 1 }));
  }
});
registreer({ 'wp-blikje': blikje, 'wp-damppomp': damppomp, 'wp-spuitbus': spuitbus, 'wp-blokjes': blokjes, 'wp-emmer': emmer });
