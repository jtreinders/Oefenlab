/* Bouwstenen voor de beelden van de natuurkundelabs met stappenlab.js: lijnen, pijlen, maten en tekst als SVG-tekst. Geen DOM.
   Gebruikt door Trillingen, Golven, Elektrische velden en Magnetische velden. Pijl: van (x, y) over (dx, dy); korter dan 5 px wordt niet getekend. */
import {komma} from './vraagbouw.js';
export const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', GRIJS = '#8b95a5', GROEN = '#17703f', LICHT = '#f0a27c', LUCHT = '#9cc2ea', ZACHT = '#4a5568', TAU = 2 * Math.PI;
export const f = x => (+x).toFixed(1), klem = (x, a, b) => Math.max(a, Math.min(b, x));
export const tx = (x, y, t, a = 'middle', m = 16, c = INKT) => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${c}" paint-order="stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${t}</text>`;
export const lijn = (p, c = INKT, b = 2, e = '') => `<path d="M${p.map(q => q.map(f).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
export const stip = 'stroke-dasharray="5 6"', bol = (x, y, r, c = VAK) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" stroke="${INKT}" stroke-width="2"/>`;
export function pijl(x, y, dx, dy, c, b = 4) { const L = Math.hypot(dx, dy); if (L < 5) return ''; const ux = dx / L, uy = dy / L, p = Math.min(12, L * .6); return lijn([[x, y], [x + dx - ux * p * .8, y + dy - uy * p * .8]], c, b) + `<path d="M${f(x + dx)} ${f(y + dy)}L${f(x + dx - ux * p - uy * p * .55)} ${f(y + dy - uy * p + ux * p * .55)}L${f(x + dx - ux * p + uy * p * .55)} ${f(y + dy - uy * p - ux * p * .55)}Z" fill="${c}"/>`; }
export const maat = (x1, y1, x2, y2) => { const v = x1 === x2; return lijn([[x1, y1], [x2, y2]], INKT, 1.8) + [[x1, y1], [x2, y2]].map(([x, y]) => v ? lijn([[x - 6, y], [x + 6, y]], INKT, 1.8) : lijn([[x, y - 6], [x, y + 6]], INKT, 1.8)).join(''); };
/** Nette stap (1, 2, 5, 10 …) voor een as van 0 tot max met hoogstens n vakken. */
export const stap = (max, n) => { const r = max / n, e = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map(q => q * e).find(q => q >= r - 1e-9); };
/** Plaats van een (u,t)-diagram: van x0 tot x1, met de tijdas op hoogte y. */
export const GR = {x0: 178, x1: 466, y: 160};
/** Assen van een (u,t)-diagram. De getallen langs de tijdas staan in de bewegende laag, want het blad schuift door. */
export const assen = (o = {}) => { const g = {...GR, h: 104, naam: 'u', ...o}; return lijn([[g.x0, g.y - g.h - 8], [g.x0, g.y + g.h]], INKT, 2) + lijn([[g.x0, g.y], [g.x1 + 6, g.y]], INKT, 2) + tx(g.x0 + 8, g.y - g.h - 2, g.naam, 'start', 14) + tx(g.x1 + 6, g.y - 8, 't (s)', 'end', 14); };
/** Lijn van fn(t) op het huidige blad van W seconden, tot nu; met de stip en de tijdschaal. */
export function spoor(t, W, fn, sch, o = {}) {
  const g = {...GR, kleur: VAK, ...o}, bl = Math.floor(t / W + 1e-9), t0 = bl * W, u = t - t0, X = s => g.x0 + (g.x1 - g.x0) * s / W, n = Math.max(2, Math.ceil(150 * u / W)), p = [];
  for (let i = 0; i <= n; i++) p.push([X(u * i / n), g.y - sch * fn(t0 + u * i / n)]);
  const stap = W <= 3 ? .5 : W <= 6 ? 1 : W <= 12 ? 2 : 5, tik = o.tik === false ? '' : Array.from({length: Math.floor(W / stap)}, (_, i) => { const s = (i + 1) * stap; return lijn([[X(s), g.y - 4], [X(s), g.y + 4]], INKT, 1.6) + (i % (W / stap > 6 ? 2 : 1) ? '' : tx(X(s), g.y + (o.onder ?? 20), komma(t0 + s), 'middle', 13, '#4a5568')); }).join('');
  return tik + lijn(p, g.kleur, 3) + bol(...p.at(-1), 5, g.kleur);
}
