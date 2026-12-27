// Animaties bij vergelijkingen in de hulpteksten van Kaarten lezen (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, huisje, boom } from '../beweging.js';
import { klem, deel, f, doek, pijl, zie, maak, mens, kop } from '../beeldspraak-basis.js';

/* hoogtelijnen als treden */
function trap(t) {
  const u = klem(t / .72) * 3, i = Math.min(2, Math.floor(u)), w = deel(u - i, .1, .9), x = 190 + (i + w) * 170, y = 290 - (i + w) * 62; let s = `<path d="M80 290H275V228H445V166H615V104H820V320H80Z" fill="#c9a873" stroke="${INKT}" stroke-width="4"/>`;
  [0, 20, 40, 60].forEach((h, k) => { s += kop([140, 360, 530, 720][k], [318, 262, 200, 140][k], h + ' m', 24); }); const eind = t > .76, mx = eind ? 360 : x, my = eind ? 197 : y - Math.sin(Math.PI * w) * 18 * (u < 3 ? 1 : 0);
  s += eind ? `<path d="M275 228L445 166" stroke="#6b4a2d" stroke-width="9" stroke-dasharray="16 9"/>` + mens(mx, 199, .85, '#b3261e') + kop(250, 66, 'tussen 20 en 40 m', 26) : mens(mx, my, .85, '#b3261e');
  return { svg: doek(s, 360, '#eaf2f7'), tekst: eind ? 'Sta je tussen twee treden, dan weet je alleen tussen welke twee getallen je hoogte ligt.' : 'Elke hoogtelijn is een trede van 20 meter.' };
}
/* zelfde klim, korte en lange weg */
function klim(t) {
  const u = klem(t / .86), een = [[60, 300], [180, 300], [300, 90], [400, 90]], twee = [[470, 300], [500, 300], [830, 90], [860, 90]], op = (L, q) => { const l = L.slice(1).map((p, i) => Math.hypot(p[0] - L[i][0], p[1] - L[i][1])); let d = q * l.reduce((a, b) => a + b); let i = 0; while (i < l.length - 1 && d > l[i]) d -= l[i++]; const v = klem(d / l[i]); return [L[i][0] + (L[i + 1][0] - L[i][0]) * v, L[i][1] + (L[i + 1][1] - L[i][1]) * v]; }; let s = '';
  for (const [L, k] of [[een, 0], [twee, 1]]) { s += `<path d="M${L.map(p => p.join(' ')).join('L')}V320H${L[0][0]}Z" fill="${k ? '#b9d08f' : '#c9a873'}" stroke="${INKT}" stroke-width="4"/>`; for (let j = 0; j <= 4; j++) { const a = L[1], b = L[2], x = a[0] + (b[0] - a[0]) * j / 4, y = a[1] + (b[1] - a[1]) * j / 4; s += `<path d="M${f(x)} ${f(y)}V346" stroke="#8a5a2b" stroke-width="3" stroke-dasharray="6 6"/><circle cx="${f(x)}" cy="346" r="7" fill="#8a5a2b"/>`; } const [x, y] = op(L, klem(u * (k ? 1 : 1.5))); s += mens(x, y + 2, .8, k ? '#4a7fb0' : '#b3261e'); }
  s += kop(110, 60, 'steil', 28) + kop(570, 60, 'flauw', 28);
  return { svg: doek(s, 372, '#eaf2f7'), tekst: t < .6 ? 'Allebei klimmen ze even hoog. Rood doet dat in een paar stappen.' : 'Blauw maakt er een lange wandeling van. De stippen onderaan zijn de hoogtelijnen op de kaart.' };
}
/* taart doorsnijden en tegen het snijvlak kijken */
function taart(t) {
  const mes = deel(t, .08, .34), weg = deel(t, .42, .72); let s = `<ellipse cx="300" cy="180" rx="190" ry="140" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M130 180A170 122 0 0 1 470 180Z" fill="#f3c9d2" stroke="${INKT}" stroke-width="4"/><g transform="translate(0 ${f(weg * 70)})" opacity="${f(1 - weg)}"><path d="M130 180A170 122 0 0 0 470 180Z" fill="#f3c9d2" stroke="${INKT}" stroke-width="4"/>${[210, 300, 390].map(x => `<circle cx="${x}" cy="234" r="12" fill="#b3261e" stroke="${INKT}" stroke-width="2"/>`).join('')}</g>${[210, 300, 390].map(x => `<circle cx="${x}" cy="122" r="12" fill="#b3261e" stroke="${INKT}" stroke-width="2"/>`).join('')}`;
  s += `<path d="M130 180H${f(130 + mes * 340)}" stroke="#b3261e" stroke-width="7"/>` + zie(t < .4, `<path d="M${f(130 + mes * 340)} 186l96 -30q8 12 -10 24Z" fill="#e2e8f0" stroke="${INKT}" stroke-width="3"/><path d="M${f(220 + mes * 340)} 160l64 -22" stroke="#6b4a2d" stroke-width="16" stroke-linecap="round"/>`) + kop(98, 188, 'A', 30) + kop(502, 188, 'B', 30);
  if (weg > .05) { const h = weg; s += `<g opacity="${f(h)}"><path d="M590 ${f(290 - 40 * h)}V290H860V${f(290 - 40 * h)}Z" fill="#e8c274" stroke="${INKT}" stroke-width="3"/><path d="M590 ${f(290 - 70 * h)}H860V${f(290 - 40 * h)}H590Z" fill="#fff6d8" stroke="${INKT}" stroke-width="3"/><path d="M590 ${f(290 - 120 * h)}H860V${f(290 - 70 * h)}H590Z" fill="#e8c274" stroke="${INKT}" stroke-width="3"/><path d="M584 ${f(290 - 140 * h)}H866V${f(290 - 118 * h)}H584Z" fill="#f3c9d2" stroke="${INKT}" stroke-width="3"/></g>` + zie(weg > .8, kop(590, 326, 'A', 30) + kop(860, 326, 'B', 30) + kop(725, 110, 'van opzij', 26)); }
  s += kop(300, 348, 'van boven', 26);
  return { svg: doek(s), tekst: t < .4 ? 'Je kijkt van boven op de taart, zoals op een kaart. Je snijdt van A naar B.' : t < .75 ? 'Je haalt de voorste helft weg en kijkt tegen het snijvlak aan.' : 'Nu zie je de zijkant. Dat is een doorsnede.' };
}
/* een kruising overzetten naar de grafiek */
function punt(t) {
  const P = [[0, 10], [2, 20], [4, 30], [6, 30], [8, 20], [10, 10]], X = k => 230 + k * 58, n = Math.min(6, Math.floor(t * 7.4)), u = klem(t * 7.4 - n); let s = `<path d="M230 70H810" stroke="#b3261e" stroke-width="5"/>` + kop(196, 78, 'A', 28) + kop(846, 78, 'B', 28); 
  P.forEach(([k, h]) => { s += `<path d="M${X(k) - 10} 24Q${X(k) + 14} 70 ${X(k) - 6} 116" stroke="#8a5a2b" stroke-width="4" fill="none"/>`; });
  s += `<path d="M230 160V310H830" fill="none" stroke="${INKT}" stroke-width="5"/>${[10, 20, 30].map(h => `<path d="M230 ${310 - h * 4.4}H820" stroke="#cbd5e1" stroke-width="2"/>` + kop(180, 318 - h * 4.4, h + ' m', 22)).join('')}`;
  const af = P.slice(0, n).map(([k, h]) => [X(k), 310 - h * 4.4]); if (n > 1) s += `<path d="M${af.map(p => p.join(' ')).join('L')}" stroke="#4f8f3d" stroke-width="7" fill="none" stroke-linejoin="round"/>`; s += af.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="#b3261e" stroke="${INKT}" stroke-width="3"/>`).join('');
  if (n < 6) { const [k, h] = P[n], y = 70 + (310 - h * 4.4 - 70) * deel(u, .1, .85); s += `<path d="M${X(k)} 70V${f(y)}" stroke="#b3261e" stroke-width="4" stroke-dasharray="9 7"/><circle cx="${X(k)}" cy="${f(y)}" r="10" fill="#ffd23f" stroke="${INKT}" stroke-width="3"/>` + kop(X(k) + (k > 7 ? -62 : 62), 54, h + ' m', 24); }
  s += kop(530, 346, 'afstand vanaf A', 22);
  return { svg: doek(s), tekst: n < 6 ? `Kruising ${n + 1}: ${P[n][0]} km van A, op de lijn van ${P[n][1]} meter. Recht naar beneden en op de goede hoogte zetten.` : 'Verbind de punten. Dat is het hoogteprofiel.' };
}
/* uitzoomen: het gebied wordt groter, het huis kleiner getekend */
function zoom(t) {
  const z = deel(t, .15, .88), S = 3.2 * (1 - z) + .3 * z; let s = `<defs><clipPath id="kz"><rect x="90" y="30" width="430" height="290"/></clipPath></defs><g clip-path="url(#kz)"><rect x="90" y="30" width="430" height="290" fill="#cfe0b4"/><g transform="translate(305 190) scale(${f(S * 10)}) scale(.1)"><path d="M-900 40Q-300 -20 0 34T900 10" stroke="#fff" stroke-width="20" fill="none"/><path d="M-900 -260Q-200 -160 260 -330T900 -380" stroke="${WATER}" stroke-width="34" fill="none"/>${[...Array(26)].map((_, i) => { const h = i * 2.4, r = 90 + i * 24; return i % 3 ? huisje(Math.cos(h) * r, Math.sin(h) * r + 10, 1.1) : boom(Math.cos(h) * r, Math.sin(h) * r + 10, 1.2); }).join('')}${huisje(0, 12, 1.2, '#b3261e')}</g></g><rect x="90" y="30" width="430" height="290" fill="none" stroke="${INKT}" stroke-width="7"/>`;
  s += kop(714, 96, z < .5 ? 'grootschaliger' : 'kleinschaliger', 28) + kop(715, 146, z < .5 ? '1 : 1 000' : '1 : 10 000', 28) + `<path d="M620 250V${f(250 - (6 + (1 - z) * 60))}h${f(4 + (1 - z) * 60)}V250Z" fill="#b3261e" stroke="${INKT}" stroke-width="3"/>` + kop(720, 296, z < .5 ? 'huis groot getekend' : 'huis klein getekend', 23);
  return { svg: doek(s), tekst: t < .35 ? 'Grootschaliger: de dingen zijn groot getekend. Je ziet maar een klein gebied.' : t < .85 ? 'Je zoomt uit. Het gebied wordt groter, het rode huis kleiner.' : 'Kleinschaliger: de dingen zijn klein getekend. Je ziet een groter gebied.' };
}
export const BEELDSPRAAK = maak('kaart', {
  trap: [trap, 9000, 'Een poppetje klimt over treden van 20 meter'],
  klim: [klim, 11000, 'Twee wandelaars klimmen even hoog over een steile en een flauwe helling'],
  taart: [taart, 10000, 'Een taart wordt doorgesneden en van opzij bekeken'],
  punt: [punt, 14000, 'Kruisingen met hoogtelijnen worden punten in een grafiek'],
  zoom: [zoom, 9000, 'Uitzoomen van een plattegrond naar een groot gebied'],
});
