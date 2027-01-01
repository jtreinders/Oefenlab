/* Bouwstenen voor de beelden van de vier labs Thermodynamica (kinetische-gastheorie, kringprocessen, entropie, fasediagrammen).
   Lijnen, pijlen en tekst komen uit ../gedeeld/tekenbouw.js. Geen DOM. */
import {komma as k} from '../gedeeld/vraagbouw.js';
import {svgIndex} from '../gedeeld/letterindex.js';
import {INKT, VAK, BLAUW, GRIJS, LICHT, LUCHT, ZACHT, f, klem, tx as tekst, lijn, stip, bol, pijl, stap} from '../gedeeld/tekenbouw.js';
export {INKT, VAK, BLAUW, GRIJS, LICHT, LUCHT, ZACHT, f, klem, lijn, stip, bol, pijl, stap, k};
export const GEEL = '#f4b03c', BRUIN = '#8a5a00', GLAS = '#eef2f8';
export const tx = (x, y, t, a = 'middle', m = 14, c = INKT) => tekst(x, y, svgIndex(t), a, m, c);
export const reeks = (n, fn) => Array.from({length: n}, (_, i) => fn(i));
/** Vast 'toeval' tussen 0 en 1, zodat een beeld elke keer gelijk is. */
export const toeval = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
/** Heen en weer tussen 0 en 1. */
export const kaats = x => { x = ((x % 2) + 2) % 2; return x > 1 ? 2 - x : x; };
/** Eén keer van 0 naar 1 in T seconden, dan even rust. */
export const loop = (t, T, rust = 1.5) => Math.min(t % (T + rust), T) / T;
const meng = (a, b, u) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * u).toString(16).padStart(2, '0')).join(''); };
/** Kleur bij een temperatuur: blauw (koud) via bijna wit naar oranje (warm). */
export const warmte = (T, laag, hoog) => { const u = klem((T - laag) / (hoog - laag || 1), 0, 1); return u < .5 ? meng(LUCHT, '#f6efe6', u * 2) : meng('#f6efe6', '#f08a55', u * 2 - 1); };
/** Assen met een rooster. X en Y: [van, tot]. Geeft {s, px, py}. */
export function vlak({x0 = 250, x1 = 462, y0 = 36, y1 = 270, X, Y, nx = 4, ny = 4, naamx, naamy, getalx = k, getaly = k}) {
  const px = q => x0 + (x1 - x0) * (q - X[0]) / (X[1] - X[0]), py = q => y1 - (y1 - y0) * (q - Y[0]) / (Y[1] - Y[0]), dx = stap(X[1] - X[0], nx), dy = stap(Y[1] - Y[0], ny);
  let s = '';
  for (let q = Math.ceil(X[0] / dx - 1e-9) * dx; q <= X[1] + 1e-9 * dx; q += dx) s += lijn([[px(q), y0], [px(q), y1]], '#dfe5ee', 1) + tx(px(q), y1 + 17, getalx(q), 'middle', 12, ZACHT);
  for (let q = Math.ceil(Y[0] / dy - 1e-9) * dy; q <= Y[1] + 1e-9 * dy; q += dy) s += lijn([[x0, py(q)], [x1, py(q)]], '#dfe5ee', 1) + tx(x0 - 6, py(q) + 4, getaly(q), 'end', 12, ZACHT);
  return {s: s + lijn([[x0, y0 - 6], [x0, y1], [x1 + 4, y1]], INKT, 2) + tx(x0 - 4, y0 - 14, naamy, 'start', 13) + tx(x1 + 4, y1 + 35, naamx, 'end', 13), px, py, x0, x1, y0, y1};
}
/** Punten van een kromme y = fn(x) in een vlak; wat boven of onder het vlak valt, vervalt. */
export const krom = (g, fn, a, b, n = 80) => reeks(n + 1, i => { const x = a + (b - a) * i / n; return [g.px(x), g.py(fn(x))]; }).filter(([, y]) => y >= g.y0 - 7 && y <= g.y1 + 1);
/** Gesloten vlak (lijst punten) met een vulkleur. */
export const vul = (p, c, o = .55) => `<path d="M${p.map(q => q.map(f).join(' ')).join('L')}Z" fill="${c}" opacity="${o}"/>`;
/** Staven die ook onder nul kunnen: [naam, waarde, kleur, tekst]. y = nullijn, h = hoogte bij max. */
export const staven = (x, y, h, L, max, b = 30, sp = 54) => lijn([[x - 8, y], [x + sp * (L.length - 1) + b + 8, y]], INKT, 2) + L.map(([n, w, c, t], i) => { const d = h * klem(w / max, -1, 1), X = x + i * sp; return `<rect x="${f(X)}" y="${f(d >= 0 ? y - d : y)}" width="${b}" height="${f(Math.abs(d))}" fill="${c}" stroke="${INKT}" stroke-width="1.5"/>` + tx(X + b / 2, d >= 0 ? y + 16 : y - 6, n, 'middle', 13) + (t ? tx(X + b / 2, d >= 0 ? y - d - 6 : y - d + 15, t, 'middle', 13) : ''); }).join('');
/** Deeltjes in een rechthoek. fase = afgelegde weg (1 = één keer de breedte bij snelheid 1); snel(i) = eigen snelheid. */
export const gas = (n, x, y, b, h, fase, {r = 4, c = VAK, snel = i => .5 + toeval(i + 7), id = 0, hok} = {}) => reeks(n, i => { const a = toeval(i + id) * 6.283, w = Math.max(1, b - 2 * r - 2), g = Math.max(1, h - 2 * r - 2), v = snel(i) * fase; return `<circle cx="${f(x + r + 1 + w * kaats(toeval(i + id + 50) * 2 + Math.cos(a) * v * 110 / (hok || w)))}" cy="${f(y + r + 1 + g * kaats(toeval(i + id + 90) * 2 + Math.sin(a) * v * 110 / (hok || g)))}" r="${r}" fill="${typeof c === 'function' ? c(i) : c}" stroke="${INKT}" stroke-width="1.1"/>`; }).join('');
/** Staande cilinder met zuiger. u = 0..1 is het deel dat met gas gevuld is; (x, y) is de bodem links. */
export function cilinder(x, y, b, h, u, kleur, binnen = '') {
  const t = y - h * u;
  return `<rect x="${f(x)}" y="${f(t)}" width="${b}" height="${f(h * u)}" fill="${kleur}"/>` + binnen + lijn([[x, y - h - 14], [x, y], [x + b, y], [x + b, y - h - 14]], INKT, 3.5) + `<rect x="${f(x + 2)}" y="${f(t - 12)}" width="${b - 4}" height="12" fill="#b9c2cf" stroke="${INKT}" stroke-width="1.6"/><rect x="${f(x + b / 2 - 5)}" y="${f(t - 12 - 46)}" width="10" height="46" fill="#d5dbe4" stroke="${INKT}" stroke-width="1.6"/>`;
}
/** Warmtereservoir: afgerond blok met naam en temperatuur. */
export const bron = (x, y, b, h, naam, T, c) => `<rect x="${f(x)}" y="${f(y)}" width="${b}" height="${h}" rx="8" fill="${c}" stroke="${INKT}" stroke-width="2"/>` + tx(x + b / 2, y + h / 2 + (T ? -3 : 5), naam, 'middle', 14) + (T ? tx(x + b / 2, y + h / 2 + 15, T, 'middle', 14) : '');
/** Energie onderweg: n blokjes die over een lijn schuiven; breed = dikte van de stroom. */
export function stroom(x1, y1, x2, y2, breed, c, t, v = .35) {
  if (breed < .5) return '';
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, n = Math.max(2, Math.round(L / 30)), p = breed / 2;
  return `<path d="M${f(x1 - uy * p)} ${f(y1 + ux * p)}L${f(x2 - uy * p)} ${f(y2 + ux * p)}L${f(x2 + uy * p)} ${f(y2 - ux * p)}L${f(x1 + uy * p)} ${f(y1 - ux * p)}Z" fill="${c}" opacity=".38"/>` + reeks(n, i => { const d = ((i / n + t * v) % 1) * L, q = Math.min(p, 9), w = Math.max(4, q); return lijn([[x1 + ux * (d - 4) - uy * w, y1 + uy * (d - 4) + ux * w], [x1 + ux * (d + 4), y1 + uy * (d + 4)], [x1 + ux * (d - 4) + uy * w, y1 + uy * (d - 4) - ux * w]], c, 3); }).join('');
}
