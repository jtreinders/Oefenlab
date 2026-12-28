/* Losse onderdelen voor de korte animaties bij de hulpknoppen in de technieklabs, naast de bouwstenen in animatiebasis.js. Geen DOM.
   Alles geeft svg-tekst terug. De tekeningen gebruiken dezelfde kleuren en lijndikten als de bouwstenen.
   Getest in bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, WATER, klem, f1, tekst, lijn, vlak, rond } from './animatiebasis.js';

export const GOED = '#17703f', FOUT = '#b3261e', HEET = '#e0673f', KOUD = '#5b9fd0', HUID = '#e0ac85', GROEN = '#8fbf7a', HOUT = '#d9b27c';

/** Eén getal per stilstaand beeld; tussen de beelden loopt het vloeiend over. */
export const op = (lijst, k) => lijst.reduce((v, w, i) => i ? v + (w - lijst[i - 1]) * k(i) : w, 0);
/** Zichtbaarheid 0 tot 1 om een groep heen. */
export const schijn = (u, s) => u <= .02 ? '' : u >= .98 ? s : `<g opacity="${klem(u).toFixed(2)}">${s}</g>`;
export const draai = (hoek, x, y, s) => `<g transform="rotate(${f1(hoek)} ${f1(x)} ${f1(y)})">${s}</g>`;
export const zet = (x, y, s, schaal = 1) => `<g transform="translate(${f1(x)} ${f1(y)})${schaal === 1 ? '' : ` scale(${schaal})`}">${s}</g>`;
export const pad = (punten, k = INKT, d = 2.5, vul = 'none', dicht = false) => `<path d="M${punten.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}${dicht ? 'Z' : ''}" fill="${vul}" stroke="${k}" stroke-width="${d}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Punt op deel u (0 tot 1) van een gebroken lijn. */
export function plek(punten, u) {
  const l = punten.slice(1).map((q, i) => Math.hypot(q[0] - punten[i][0], q[1] - punten[i][1]));
  let rest = klem(u) * l.reduce((a, b) => a + b, 0);
  for (let i = 0; i < l.length; i++) {
    if (rest <= l[i] || i === l.length - 1) { const v = l[i] ? klem(rest / l[i]) : 0; return [0, 1].map(j => punten[i][j] + (punten[i + 1][j] - punten[i][j]) * v); }
    rest -= l[i];
  }
}
/** n stipjes die over een lijn schuiven; `fase` is hoe ver ze zijn. Bij een gesloten kring is het laatste punt gelijk aan het eerste. */
export const stroom = (punten, n, fase, k = VAK, r = 4) => Array.from({ length: n }, (_, i) => { const [x, y] = plek(punten, ((i / n + fase) % 1 + 1) % 1); return rond(x, y, r, typeof k === 'function' ? k(((i / n + fase) % 1 + 1) % 1) : k, '#fff', 1); }).join('');

/** Golvende lijn, bijvoorbeeld een wateroppervlak. */
export function golf(x1, x2, y, a, lengte, fase = 0, k = INKT, d = 2.5) {
  const p = []; for (let x = x1; x <= x2 + .01; x += Math.min(6, (x2 - x1) / 8)) p.push([x, y + a * Math.sin((x - x1) / lengte * 2 * Math.PI + fase)]);
  return pad(p, k, d);
}
/** Vlak met water: gevuld van y tot onder. */
export const water = (x, y, b, h, k = WATER) => vlak(x, y, b, h, k, 0, k, 0) + lijn(x, y, x + b, y, KOUD, 2.5);
/** Zigzagveer tussen (x, y1) en (x, y2). */
export function veer(x, y1, y2, breed = 18, n = 6, k = INKT, d = 3) {
  const h = (y2 - y1) / (n + 1), p = [[x, y1], [x, y1 + h / 2]];
  for (let i = 0; i < n; i++) p.push([x + (i % 2 ? breed / 2 : -breed / 2), y1 + h * (i + 1)]);
  return pad([...p, [x, y2 - h / 2], [x, y2]], k, d);
}
/** Tandwiel of spaakwiel met n tanden; hoek in graden. */
export function tandwiel(x, y, r, n, hoek, k = ZACHT) {
  const p = []; for (let i = 0; i < n; i++) for (const [q, s] of [[-.28, 0], [-.16, 1], [.16, 1], [.28, 0]]) { const a = (hoek + (i + q) * 360 / n) * Math.PI / 180, R = s ? r : r - 7; p.push([x + R * Math.cos(a), y + R * Math.sin(a)]); }
  return pad(p, INKT, 2, k, true) + draai(hoek, x, y, lijn(x, y, x + r * .55, y, INKT, 3)) + rond(x, y, 4, INKT);
}
export const wiel = (x, y, r, hoek, k = ZACHT, spaken = 4) => rond(x, y, r, k, INKT, 4) + Array.from({ length: spaken }, (_, i) => draai(hoek + i * 180 / spaken, x, y, lijn(x - r + 4, y, x + r - 4, y, INKT, 2))).join('') + rond(x, y, 3.5, INKT);
export const vlam = (x, y, s = 1) => zet(x, y, `<path d="M0 0C-14 -2 -13 -16 -5 -23C-5 -16 -1 -16 0 -32C11 -22 15 -4 0 0Z" fill="${TWEE}" stroke="${HEET}" stroke-width="2.5" stroke-linejoin="round"/>`, s);
export const zon = (x, y, r = 18) => Array.from({ length: 8 }, (_, i) => draai(i * 45, x, y, lijn(x + r + 5, y, x + r + 12, y, TWEE, 3))).join('') + rond(x, y, r, TWEE, TWEE, 0);
/** Huis met de voet op y; x is het midden. */
export const huis = (x, y, b = 60, h = 40, k = '#fff') => vlak(x - b / 2, y - h, b, h, k) + pad([[x - b / 2 - 7, y - h], [x, y - h - b * .45], [x + b / 2 + 7, y - h]], INKT, 3, ZACHT, true);
/** Auto van opzij, rijdt naar rechts. (x, y) is het midden onder op de weg; breedte 96 × schaal. */
export const auto = (x, y, hoek = 0, k = VAK, schaal = 1) => zet(x, y, `<path d="M-48 -12V-27Q-46 -33 -36 -33L-22 -50H14L31 -33L44 -30Q48 -28 48 -12Z" fill="${k}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-16 -45H-3V-33H-27ZM2 -45H11L22 -33H2Z" fill="#fff" stroke="${INKT}" stroke-width="1.5"/>` + wiel(-28, -10, 10, hoek, '#fff', 2) + wiel(28, -10, 10, hoek, '#fff', 2), schaal);
/** Handpalm met vingers, wijst naar rechts; (x, y) is de vingertop. */
export const hand = (x, y, schaal = 1, hoek = 0) => zet(x, y, `<g transform="rotate(${f1(hoek)})"><rect x="-62" y="-13" width="24" height="26" rx="4" fill="${VAK}" stroke="${INKT}" stroke-width="2"/><path d="M-40 -12H-18V-6H-3Q2 -6 2 -1Q2 4 -3 4H-12V12H-40Z" fill="${HUID}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/></g>`, schaal);
export const vink = (x, y) => pad([[x - 9, y], [x - 2, y + 8], [x + 11, y - 9]], GOED, 5);
export const kruis = (x, y, r = 9) => lijn(x - r, y - r, x + r, y + r, FOUT, 5) + lijn(x - r, y + r, x + r, y - r, FOUT, 5);
export const bliksem = (x, y, s = 1) => zet(x, y, `<path d="M4 -16L-9 3H-1L-5 17L10 -4H1Z" fill="${TWEE}" stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round"/>`, s);
export const lamp = (x, y, aan = 1, r = 13) => (aan > .05 ? rond(x, y, r + 9 * aan, '#fdeabf', '#fdeabf', 0) : '') + rond(x, y, r, aan > .05 ? TWEE : '#fff') + vlak(x - 6, y + r - 1, 12, 9, VAK, 2);
export const klok = (x, y, r, u, t = '') => rond(x, y, r, '#fff') + draai(u * 360 - 90, x, y, lijn(x, y, x + r - 6, y, INKT, 3)) + rond(x, y, 2.5, INKT) + (t ? tekst(x, y + r + 18, t, { b: 1 }) : '');
/** Staande balk met naam eronder en waarde erboven. u van 0 tot 1. */
export const staaf = (x, y, b, h, u, k, naam, waarde = '') => vlak(x - b / 2, y - h * klem(u), b, h * klem(u), k, 0, INKT, 2) + tekst(x, y + 18, naam) + (waarde ? tekst(x, y - h * klem(u) - 8, waarde, { b: 1 }) : '');
/** Assenkruis met een lijn van f(0..1) → 0..1, getekend tot u. */
export function grafiek(x, y, b, h, f, u = 1, k = VAK, d = 3.5) {
  const p = [], n = 60; for (let i = 0; i <= n; i++) { const s = i / n; if (s > u) break; p.push([x + s * b, y - f(s) * h]); }
  return p.length > 1 ? pad(p, k, d) : '';
}
export const assen = (x, y, b, h, tx = '', ty = '') => pad([[x, y - h], [x, y], [x + b, y]], INKT, 2.5) + (tx ? tekst(x + b, y + 18, tx, { a: 'end' }) : '') + (ty ? tekst(x + 6, y - h + 4, ty, { a: 'start' }) : '');
export const vat = (x, y, b, h, u, k = WATER) => vlak(x, y - h * u, b, h * u, k, 0, k, 0) + pad([[x, y - h], [x, y], [x + b, y], [x + b, y - h]], INKT, 4);
/** Plek [0..1, 0..1] van deeltje i: gelijkmatig verspreid, zonder toeval. */
export const strooi = i => [(i * .7549 + .3) % 1, (i * .5698 + .3) % 1];
