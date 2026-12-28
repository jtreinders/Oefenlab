/* Meer animaties bij de hulpknoppen van Stoommachine (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, TWEE, WATER, klem, komma, tekst, lijn, vlak, rond, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, schijn, pad, assen, strooi } from '../mechanismenlab/animatiedelen.js';

/** Arbeid (J) bij druk p (bar) en volume dV (L). */
export const arbeid = (p, dV) => p * dV * 100;
export const rechthoek = maak({
  duur: 16000, hoogte: 206, naam: 'Stoom van 7 bar duwt een zuiger weg. In het diagram groeit een rechthoek van 7 bar hoog en 0,2 liter breed: 140 joule.',
  teksten: ['Stoom van 7 bar duwt tegen de zuiger. Rechts staat het diagram.', 'De zuiger schuift op. In het diagram groeit een rechthoek.', 'Het volume is 0,2 L groter. De rechthoek is 7 hoog en 0,2 breed: 1,4 × 100 = 140 J.', 'Daalt de druk tijdens het duwen? Dan loopt de lijn schuin omlaag. De oppervlakte eronder blijft de arbeid.'],
  teken(p, k) {
    const u = p < 2.4 ? klem(p / 2) : klem((p - 2.4) / .55), z = p > 2.4, x = 36 + 90 * u, pr = z ? 7 - 4 * u : 7; let s = vlak(16, 50, x - 16, 70, HEET, 0, HEET, 0) + Array.from({ length: 14 }, (_, i) => rond(22 + strooi(i)[0] * (x - 30), 57 + strooi(i)[1] * 56 + 2 * Math.sin(p * 40 + i), 3.5, '#fff', INKT, 1)).join('') + pad([[150, 48], [14, 48], [14, 122], [150, 122]], INKT, 5) + vlak(x, 50, 12, 70, VAK) + lijn(x + 12, 85, x + 48, 85, VAK, 8) + tekst(70, 38, `${komma(pr, 0)} bar`, { b: 1 }) + tekst(80, 144, `+ ${komma(.2 * u, 2)} L`, { b: 1 });
    s += assen(212, 170, 136, 144, 'volume', 'druk'); const w = 90 * u, P = [[232, 170], [232, 170 - 7 * 16]]; s += z ? pad([...P, [232 + w, 170 - pr * 16], [232 + w, 170]], INKT, 2.5, TWEE, true) : vlak(232, 58, w, 112, TWEE, 0, INKT, 2.5); return s + lijn(208, 58, 216, 58, INKT, 2) + tekst(204, 63, '7', { a: 'end', b: 1 }) + (Math.round(p) === 2 ? tekst(277, 120, '140 J', { b: 1, s: 18 }) + tekst(277, 48, '0,2 L breed', { s: 14 }) : z ? tekst(272, 146, 'arbeid', { b: 1 }) : '');
  }
});

/** Hoogste rendement bij Tk en Th (in kelvin). */
export const carnot = (Tk, Th) => 1 - Tk / Th;
export const nulpunt = maak({
  duur: 16000, hoogte: 206, naam: 'Twee balken, voor 300 en 600 kelvin. De koude balk is half zo hoog. In Celsius begint de telling te hoog en lijkt hij bijna nul.',
  teksten: ['De hete kant is 327 °C, de koude kant 27 °C. Tel je vanaf 0 °C, dan is de koude balk bijna niets.', 'Maar 0 °C is niet het echte nulpunt. Daaronder zit nog 273 graden!', 'Tel je vanaf het echte nulpunt, dan zijn het 600 K en 300 K.', 'De koude balk is de helft van de hete. Het rendement is dus hoogstens 50%, en niet 92%.'],
  teken(p, k) {
    const S = .25, y0 = 188, yc = y0 - 273 * S, o = k(1); let s = schijn(o, vlak(130, yc, 60, 273 * S, '#f3c0ad', 0, INKT, 2.5) + vlak(220, yc, 60, 273 * S, '#c3def0', 0, INKT, 2.5) + lijn(100, y0, 320, y0, INKT, 4) + tekst(92, y0 + 5, '0 K', { a: 'end', b: 1 })) + vlak(130, yc - 327 * S, 60, 327 * S, HEET, 0, INKT, 2.5) + vlak(220, yc - 27 * S, 60, 27 * S, KOUD, 0, INKT, 2.5) + lijn(100, yc, 320, yc, INKT, o > .5 ? 2 : 4, o > .5 ? ' stroke-dasharray="6 5"' : '') + tekst(92, yc + 5, '0 °C', { a: 'end', b: 1 }); const K = k(2) > .5; s += tekst(160, yc - 327 * S - 8, K ? '600 K' : '327 °C', { b: 1 }) + tekst(250, yc - 27 * S - 8, K ? '300 K' : '27 °C', { b: 1 }); return s + (k(3) > .5 ? tekst(322, 60, 'de helft:', { b: 1 }) + tekst(322, 84, '50%', { b: 1, s: 20, k: GOED }) : p < .5 ? tekst(322, 60, 'lijkt 92%', { b: 1, k: FOUT }) : '');
  }
});

export const koeltoren = maak({
  duur: 16000, hoogte: 206, naam: 'Een koeltoren. Een klein deel van het warme water verdampt. Boven de toren koelt de damp af en ontstaan druppels: de witte wolk.',
  teksten: ['Warm koelwater wordt in de toren uitgesproeid. Er stroomt lucht omhoog.', 'Een klein deel verdampt. Waterdamp is een gas: die zie je niet.', 'Buiten koelt de damp af. Er ontstaan heel kleine druppels. Dat is de witte wolk.', 'Verdampen kost veel warmte. Er gaat maar weinig water weg, en toch koelt de rest flink af.'],
  teken(p, k) {
    const w = k(2); let s = vlak(0, 0, 360, 190, '#dff0fa', 0, '#dff0fa', 0) + lijn(0, 190, 360, 190, INKT, 4); s += schijn(w, [[140, 34, 24], [172, 22, 28], [208, 30, 24], [240, 20, 20], [120, 18, 16]].map(([x, y, r]) => rond(x + 6 * Math.sin(p), y, r, '#fff', '#fff', 0)).join('')); s += `<path d="M96 188Q142 118 126 62H210Q194 118 240 188Z" fill="#c9d2dc" stroke="${INKT}" stroke-width="4"/><path d="M118 184Q152 130 138 70H198Q184 130 218 184Z" fill="#eef4f9"/>`; s += vlak(20, 128, 126, 9, HEET, 2) + [148, 160, 172, 184].map((x, i) => [0, 1].map(j => { const u = (p * 3 + i * .21 + j / 2) % 1; return rond(x, 138 + u * 36, 3.5, HEET, INKT, 1); }).join('')).join('') + vlak(118, 176, 100, 10, k(3) > .5 ? KOUD : WATER, 0) + vlak(218, 176, 122, 9, KOUD, 2) + tekst(16, 120, 'warm water', { a: 'start', b: 1, s: 14, k: '#a8401c' }) + tekst(344, 168, 'koel water', { a: 'end', b: 1, s: 14, k: '#146481' });
    if (k(1) > .1) s += Array.from({ length: 9 }, (_, i) => { const u = (p * 1.6 + i / 9) % 1, y = 130 - u * 100; return y < 44 && w > .3 ? '' : rond(150 + (i * 17) % 40, y, 3, '#fff', '#146481', 1.8); }).join(''); return s + (k(1) > .5 ? tekst(216, 96, 'damp: onzichtbaar', { a: 'start', b: 1, s: 14 }) : '') + (w > .5 ? tekst(354, 54, 'wolk van druppels', { a: 'end', b: 1, s: 14 }) : '');
  }
});

registreer({ 'stoom-rechthoek': rechthoek, 'stoom-nulpunt': nulpunt, 'stoom-koeltoren': koeltoren });
