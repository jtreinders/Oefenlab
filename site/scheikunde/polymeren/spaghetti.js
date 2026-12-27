/* Spaghetti en visnet — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Links losse ketens (thermoplast), rechts een netwerk (thermoharder). Bij verwarmen gaan ze even hard bewegen.
   De ketens glijden langs elkaar, het netwerk blijft vastzitten. Pas bij veel hogere temperatuur breken de atoombindingen.

   Gebruik, in uitleghulp.js van dit lab:
     import { spaghettiAnimatie } from './spaghetti.js';
     spaghettiAnimatie('spaghetti-visnet');
   Geen DOM. Getest met: node --test bronnen/tests/polymeren-animaties.test.mjs */
const INKT = '#16233b', KETEN = ['#d99a1c', '#c98412', '#8a3f0f', '#b97708', '#d08f2a'], NET = '#6d28d9', BREUK = '#c2410c', WARM = '#c2410c';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
export const STANDAARD = { ketens: 5, rijen: 5, kolommen: 5 };
/* temperatuur 0 = koud, 1 = warm (de thermoplast is zacht), 2 = zo heet dat atoombindingen breken */
const VENSTER = { warm: [.08, .3], glij: [.16, .62], heet: [.7, .8], breek: [.78, .96] }, ZIN = [.27, .6, .7];
/** Wat er op tijdstip t te zien is: de temperatuur, hoe ver de ketens gegleden zijn en hoeveel bindingen er in het net gebroken zijn. */
export function toestand(t) {
  const temp = glad(deel(t, ...VENSTER.warm)) + glad(deel(t, ...VENSTER.heet)), glij = glad(deel(t, ...VENSTER.glij)), alle = bindingen();
  return { fase: ZIN.filter(g => t >= g).length, temp, glij, gebroken: temp <= 1 ? 0 : Math.round(BREEKT.length * deel(t, ...VENSTER.breek)), totaal: alle.length };
}
/** De bindingen van het net: elke knoop met zijn buur rechts en onder. */
export function bindingen(m = STANDAARD) { const uit = []; for (let r = 0; r < m.rijen; r++) for (let k = 0; k < m.kolommen; k++) { if (k < m.kolommen - 1) uit.push([[r, k], [r, k + 1]]); if (r < m.rijen - 1) uit.push([[r, k], [r + 1, k]]); } return uit; }
const BREEKT = [5, 22, 13, 30, 9, 26, 17, 34, 2, 20];
export function teksten() {
  return [
    'Links liggen losse ketens, als gekookte spaghetti. Rechts zit alles met atoombindingen aan elkaar vast, als een visnet. Dan gaan ze allebei verwarmd worden.',
    'De ketens gaan heftiger bewegen en glijden langs elkaar. Het net trilt ook, maar er kan niets glijden.',
    'De thermoplast is zacht en zakt uit. De thermoharder houdt zijn vorm.',
    'Nog veel heter. In het net breken nu atoombindingen: de stof ontleedt. Hij is dan niet gesmolten, maar een andere stof geworden.'
  ];
}
/* De tekening: twee vakken van 164 breed. */
const VAKKEN = [[8, 'thermoplast'], [188, 'thermoharder']], B = 164, TOP = 40, BODEM = 178;
const tril = (i, t, amp) => amp * Math.sin(2 * Math.PI * (t * 26 + i * .37));
/** De punten van keten i. Koud: een slordige stapel. Na het glijden: uitgezakt over de bodem. De lengte blijft bijna gelijk. */
export function keten(i, t) {
  const S = toestand(t), punten = [], n = 40;
  for (let j = 0; j <= n; j++) {
    const s = j / n, w = 2 * Math.PI * s, g = (i - 2) * 1.1 * S.glij;   // g: elke keten schuift een ander stuk op
    const koud = [90 + (56 + 5 * (i % 2)) * Math.sin(w * 1.5 + i * 1.1 + g) * (.75 + .25 * Math.cos(w + i)), 108 + (i - 2) * 11 + 26 * Math.sin(w * 1.1 + i * 1.7)];
    const zacht = [18 + 144 * klem(.5 + .5 * Math.sin(w * 1.5 + i * 1.1 + g) * (.92 + .08 * Math.cos(i))), 160 - (i * 6) + 9 * Math.sin(w * 1.1 + i * 1.7)];
    punten.push([koud[0] + (zacht[0] - koud[0]) * S.glij + tril(i + j * .13, t, 1.8 * Math.min(1, S.temp)), koud[1] + (zacht[1] - koud[1]) * S.glij + tril(i * 2 + j * .17, t, 1.8 * Math.min(1, S.temp))]);
  }
  return punten;
}
const vloeiend = p => p.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
/** De plek van een knoop in het net: trilt om een vaste plaats. */
export function knoop([r, k], t, m = STANDAARD) { const S = toestand(t), a = S.temp * 1.7; return [270 + (k - (m.kolommen - 1) / 2) * 29 + (r % 2 ? 4 : -4) + tril(r * 3 + k, t, a), 110 + (r - (m.rijen - 1) / 2) * 25 + (k % 2 ? 3 : -3) + tril(r + k * 5, t, a)]; }
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), stuk = new Set(BREEKT.slice(0, S.gebroken));
  let s = `<svg viewBox="0 0 360 226" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  const gloed = S.temp / 2;
  for (const [x, naam] of VAKKEN) s += `<rect x="${x}" y="${TOP - 8}" width="${B}" height="${BODEM - TOP + 8}" fill="rgb(255,${Math.round(255 - 38 * gloed)},${Math.round(255 - 82 * gloed)})" stroke="${INKT}" stroke-width="2"/><text x="${x + B / 2}" y="20" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${naam}</text>`;
  for (let i = 0; i < STANDAARD.ketens; i++) { const d = vloeiend(keten(i, t)); s += `<path d="${d}" fill="none" stroke="${INKT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path data-keten d="${d}" fill="none" stroke="${KETEN[i]}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`; }
  bindingen().forEach(([a, b], i) => { const [p, q] = [knoop(a, t), knoop(b, t)]; if (stuk.has(i)) { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; s += `<path data-breuk d="M${f1(m[0] - 5)} ${f1(m[1] - 5)}l10 10M${f1(m[0] + 5)} ${f1(m[1] - 5)}l-10 10" stroke="${BREUK}" stroke-width="2.6"/>`; } else s += `<line data-binding x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="${NET}" stroke-width="3.6"/>`; });
  for (let r = 0; r < STANDAARD.rijen; r++) for (let k = 0; k < STANDAARD.kolommen; k++) { const [x, y] = knoop([r, k], t); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.6" fill="${NET}" stroke="${INKT}" stroke-width="1.3"/>`; }
  /* de temperatuur: één balk voor allebei */
  s += `<text x="8" y="213" font-size="14" fill="${INKT}">temperatuur</text><rect x="100" y="201" width="176" height="14" rx="7" fill="#fff" stroke="${INKT}" stroke-width="1.6"/><rect data-temp="${f1(S.temp)}" x="102" y="203" width="${f1(10 + 162 * S.temp / 2)}" height="10" rx="5" fill="${WARM}"/><text x="352" y="213" font-size="14" text-anchor="end" fill="${INKT}">${S.temp < .5 ? 'koud' : S.temp < 1.5 ? 'warm' : 'zeer heet'}</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function spaghettiAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 21000, fasen: FASEN, naam: 'Links losse ketens, rechts een netwerk. Bij verwarmen glijden de ketens langs elkaar en zakken uit. Het netwerk houdt zijn vorm, tot er bij grote hitte bindingen breken.', teken: t => beeld(t) };
}
