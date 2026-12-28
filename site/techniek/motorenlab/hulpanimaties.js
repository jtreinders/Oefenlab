/* Meer animaties bij de hulpknoppen van Motoren (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, TWEE, DONKER, klem, f1, tekst, lijn, vlak, rond, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, schijn, pad, vink, kruis, bliksem } from '../mechanismenlab/animatiedelen.js';

/** Hoogte van de zuigerpen boven de krukas bij hoek a (graden na het hoogste punt), kruk r en drijfstang l. */
export const pen = (a, r = 30, l = 78) => { const z = a * Math.PI / 180; return r * Math.cos(z) + Math.sqrt(l * l - (r * Math.sin(z)) ** 2); };
/** Graden die de krukas draait in t seconden bij n omwentelingen per minuut. */
export const graden = (n, t) => n / 60 * 360 * t;
const motor = (x, a, vuur) => { const z = a * Math.PI / 180, cx = x + 30 * Math.sin(z), cy = 164 - 30 * Math.cos(z), y = 164 - pen(a); return vlak(x - 34, 16, 68, Math.max(0, y - 30), vuur > 0 ? '#fdeabf' : '#eef6fb', 0, INKT, 0) + (vuur > 0 ? `<ellipse cx="${x}" cy="${f1(18 + (y - 34) * vuur / 2)}" rx="${f1(33 * vuur)}" ry="${f1(Math.max(1, (y - 34) * vuur / 2))}" fill="${HEET}"/>` : '') + pad([[x - 36, 118], [x - 36, 14], [x + 36, 14], [x + 36, 118]], INKT, 5) + vlak(x - 5, 2, 10, 18, '#fff') + rond(x, 164, 32, 'none', '#9aa6b4', 2) + lijn(x, y, cx, cy, VAK, 9) + vlak(x - 32, y - 16, 64, 32, '#a9b4c0', 3) + rond(x, y, 4, INKT) + lijn(x, 164, cx, cy, INKT, 9) + rond(x, 164, 5, '#fff') + rond(cx, cy, 5, '#fff'); };
export const vonk = maak({
  duur: 18000, hoogte: 206, naam: 'De bougie vonkt 36 graden voor het hoogste punt. Als het mengsel verbrand is, staat de zuiger net bovenaan.',
  teksten: ['De zuiger gaat nog omhoog. Hij is er bijna: nog 36° te gaan. Nu al komt de vonk.', 'Het mengsel verbrandt. Dat duurt 0,002 s. De krukas draait intussen door.', 'Precies als de zuiger bovenaan staat, is alles verbrand. De druk is hoog en duwt hem omlaag.', 'Komt de vonk pas bovenaan? Dan is de zuiger al 36° voorbij het hoogste punt als alles brandt. Dat kost arbeid.'],
  teken(p, k) {
    const f = p < 2.5, a = f ? -36 + 36 * klem((p - .15) / 1.7) : 36, v = f ? klem((p + .15) / 1.9) : 1; let s = motor(110, a, v) + (p < .4 ? bliksem(128, 30, .9) : ''); s += lijn(110, 164, 110, 128, GOED, 2, ' stroke-dasharray="4 4"') + tekst(180, 52, 'vonk', { a: 'start', b: 1 }) + tekst(180, 72, f ? '36° vóór het hoogste punt' : 'op het hoogste punt', { a: 'start', s: 14, k: f ? GOED : FOUT });
    if (p > .6) s += tekst(180, 104, 'alles verbrand', { a: 'start', b: 1 }) + tekst(180, 124, f ? (p < 1.6 ? 'nog bezig …' : 'zuiger staat bovenaan') : 'zuiger is al aan het dalen', { a: 'start', s: 14, k: f ? GOED : FOUT }); return s + (Math.round(p) === 2 ? vink(196, 154) : p > 2.5 ? kruis(196, 154) : '');
  }
});

export const stukken = maak({
  duur: 16000, hoogte: 206, naam: 'Een cilinder is in 8 gelijke stukken verdeeld. De zuiger veegt er 7 weg, één stuk blijft over.',
  teksten: ['De zuiger staat onderaan. Verdeel de ruimte in stukken zo groot als Vc. Bij ε = 8 zijn dat er 8.', 'De zuiger gaat omhoog en veegt stuk na stuk weg.', 'Bovenaan is er nog 1 stuk over. Dat is Vc.', 'Er zijn dus 7 stukken weggeveegd. Dat is Vs: 280 cm³. Eén stuk is 280 : 7 = 40 cm³.'],
  teken(p, k) {
    const h = 18, u = 7 * klem(p / 1.8), y = 14 + (8 - u) * h; let s = ''; for (let i = 0; i < 8; i++) s += vlak(60, 14 + i * h, 100, h, i ? '#dbeaf5' : TWEE, 0, KOUD, 1.5) + tekst(110, 28 + i * h, `${i + 1}`, { s: 14, b: 1 }); s += vlak(58, y, 104, 178 - y + 10, '#fff', 0, '#fff', 0) + vlak(60, y, 100, 26, '#a9b4c0', 3) + lijn(110, y + 26, 110, 198, VAK, 10) + pad([[58, 180], [58, 12], [162, 12], [162, 180]], INKT, 5);
    s += schijn(k(2), tekst(180, 28, 'Vc: 1 stuk', { a: 'start', b: 1, k: DONKER })); s += schijn(k(3), pad([[176, 34], [184, 34], [184, 156], [176, 156]], GOED, 3) + tekst(194, 88, 'Vs: 7 stukken', { a: 'start', b: 1, k: GOED }) + tekst(194, 110, '280 cm³', { a: 'start' }) + tekst(194, 140, '1 stuk = 40 cm³', { a: 'start', b: 1 })); return s + (p < .5 ? tekst(180, 88, 'samen 8 stukken', { a: 'start', b: 1 }) : '');
  }
});

export const VOLGORDE = [1, 3, 4, 2];
export const krukas = maak({
  duur: 18000, hoogte: 206, naam: 'Vier zuigers op één krukas. Zuiger 1 en 4 staan steeds even hoog, 2 en 3 andersom. De vonken komen in de volgorde 1, 3, 4, 2.',
  teksten: ['Vonk in cilinder 1. Zuiger 1 en 4 staan boven, 2 en 3 staan onder.', 'Een halve omwenteling verder staan 2 en 3 boven. Nu vonkt cilinder 3.', 'Weer een halve omwenteling: 1 en 4 staan boven. Nu is cilinder 4 aan de beurt.', 'En dan cilinder 2. De volgorde is 1–3–4–2.'],
  teken(p, k) {
    const a = [1, 2, 3].reduce((z, i) => z + 180 * k(i), 0), f = Math.round(p), nu = VOLGORDE[f]; let s = ''; const c = Math.cos(a * Math.PI / 180); const cy = [1, -1, -1, 1].map(q => 150 - 24 * c * q), X = [60, 140, 220, 300]; X.forEach((x, i) => { const y = cy[i] - 62; const v = i + 1 === nu && Math.abs(p - f) < .25; s += vlak(x - 26, 22, 52, 86, v ? '#fdeabf' : '#fff', 0, INKT, 3) + (v ? `<ellipse cx="${x}" cy="${f1((24 + y - 10) / 2)}" rx="22" ry="${f1(Math.max(3, (y - 34) / 2))}" fill="${HEET}"/>` + bliksem(x + 1, 38, .8) : '') + lijn(x, y, x, cy[i], VAK, 7) + vlak(x - 23, y - 10, 46, 20, '#a9b4c0', 2) + tekst(x, 16, `${i + 1}`, { b: 1, k: v ? FOUT : INKT }); });
    const P = [[14, 150]]; X.forEach((x, i) => P.push([x - 15, 150], [x - 15, cy[i]], [x + 15, cy[i]], [x + 15, 150])); P.push([346, 150]); s += pad(P, INKT, 6) + X.map((x, i) => rond(x, cy[i], 5, TWEE)).join(''); return s + tekst(180, 200, VOLGORDE.slice(0, f + 1).join(' – '), { b: 1, s: 18 });
  }
});

registreer({ 'motor-vonk': vonk, 'motor-stukken': stukken, 'motor-krukas': krukas });
