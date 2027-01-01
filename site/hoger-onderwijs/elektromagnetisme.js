/* Gedeelde bouwstenen van de zes labs Elektromagnetisme (hbo/wo): constanten, leerpad, bediening en tekenwerk. Geen DOM.
   Labs: wet-van-gauss, potentiaal-en-condensator, magnetisch-veld-van-stromen, inductie-en-zelfinductie, wisselstroom-complex en maxwell-en-golven.
   De motor is ../gedeeld/stappenlab.js. Getest in bronnen/tests/elektromagnetisme.test.mjs. */
import {komma} from '../gedeeld/vraagbouw.js';
import {svgIndex} from '../gedeeld/letterindex.js';
import {INKT, BLAUW, VAK, GRIJS, ZACHT, f, tx, lijn, stip} from '../gedeeld/tekenbouw.js';
export {leesGetal, puntAanwijzing} from '../gedeeld/nakijken.js';
export {komma, kloptStap, kies, hussel, keuze, getal} from '../gedeeld/vraagbouw.js';
export {INKT, VAK, BLAUW, GRIJS, GROEN, LICHT, LUCHT, ZACHT, TAU, f, klem, tx, lijn, stip, bol, pijl, maat} from '../gedeeld/tekenbouw.js';

/* ---------- constanten (SI) ---------- */
export const EPS0 = 8.854e-12, MU0 = 4e-7 * Math.PI, C0 = 2.998e8, KE = 8.988e9;
export const reeks = (n, fn) => Array.from({length: n}, (_, i) => fn(i));

/* ---------- leerpad: één niveau ---------- */
export const vanaf = () => true;
export const leerpad = (LEVELS, MAKERS) => ({levelsVoor: () => LEVELS, maakVraag: (level, nv, r = Math.random) => MAKERS[level](r)});

/* ---------- teksten ---------- */
const SUP = {'-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'};
/** Getal met een macht van tien als dat korter leest: 2,5·10⁻⁶. */
export const mac = x => { const a = Math.abs(x); if (!a || a >= .01 && a < 1e4) return komma(x).replace('-', '−'); let e = Math.floor(Math.log10(a)), m = x / 10 ** e; if (Math.abs(+m.toPrecision(3)) >= 10) { m /= 10; e++; } return `${komma(m).replace('-', '−')}·10${String(e).split('').map(c => SUP[c]).join('')}`; };
export const min = x => komma(x).replace('-', '−');
/** Formule op een eigen regel in een uitlegstap. */
export const F = t => `<span class="formule" style="display:block">${t}</span>`;
export const beeld = naam => `<div data-uh-anim="${naam}"></div>`;

/* ---------- bediening ---------- */
export const schuif = (k, label, min, max, step, toon) => ({soort: 'schuif', k, label, min, max, step, toon}), knoppen = (k, label, opties) => ({soort: 'knoppen', k, label, opties});
export const eh = e => x => `${min(x)} ${e}`;

/* ---------- tekenen ---------- */
/** Tekst met een index: U_r, ook met één hoofdletter: U_L. */
export const tk = (x, y, t, ...r) => tx(x, y, svgIndex(t).replace(/\b([A-Z])_([A-Z])\b/g, '$1<tspan dy="3" font-size="75%">$2</tspan><tspan dy="-3">\u200b</tspan>'), ...r);
/** Punt (z > 0, naar je toe) of kruis (z < 0, van je af) in een rondje. */
export const pk = (x, y, z, r = 9, c = INKT, vul = '#fff') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${vul}" stroke="${c}" stroke-width="2"/>` + (z > 0 ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .32)}" fill="${c}"/>` : `<path d="M${f(x - r * .55)} ${f(y - r * .55)}l${f(r * 1.1)} ${f(r * 1.1)}M${f(x + r * .55)} ${f(y - r * .55)}l${f(-r * 1.1)} ${f(r * 1.1)}" stroke="${c}" stroke-width="2"/>`);
/** Losse pijlpunt op (x, y) in richting (ux, uy). */
export const kop = (x, y, ux, uy, c = ZACHT, m = 7) => `<path d="M${f(x + ux * m)} ${f(y + uy * m)}L${f(x - ux * m * .7 - uy * m * .7)} ${f(y - uy * m * .7 + ux * m * .7)}L${f(x - ux * m * .7 + uy * m * .7)} ${f(y - uy * m * .7 - ux * m * .7)}Z" fill="${c}"/>`;
/** Lading met plus of min; plus is oranje, min is blauw. */
export const lading = (x, y, q, r = 11) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${q > 0 ? VAK : q < 0 ? BLAUW : GRIJS}" stroke="${INKT}" stroke-width="1.6"/>` + (q ? `<path d="M${f(x - r * .55)} ${f(y)}h${f(r * 1.1)}${q > 0 ? `M${f(x)} ${f(y - r * .55)}v${f(r * 1.1)}` : ''}" stroke="#fff" stroke-width="${f(r * .22 + .3)}"/>` : '');
export const rond = (x, y, r, c = INKT, b = 2, vul = 'none', e = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(0, r))}" fill="${vul}" stroke="${c}" stroke-width="${b}" ${e}/>`;
export const blok = (x, y, b, h, vul = '#fff', c = INKT, d = 2, e = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, b))}" height="${f(Math.max(0, h))}" fill="${vul}" stroke="${c}" stroke-width="${d}" ${e}/>`;
/** Assenstelsel: links op x0, de tijdas of x-as op hoogte y0, b breed, h omhoog en (bij neer) evenveel omlaag. xm en ym horen bij b en h. */
export function vak({x0, y0, b, h, neer = 0, xm, ym, xn = '', yn = ''}) {
  const X = x => x0 + b * x / xm, Y = y => y0 - h * y / ym;
  return {X, Y, assen: lijn([[x0, y0 - h - 8], [x0, y0 + neer]], INKT, 2) + lijn([[x0, y0], [x0 + b + 8, y0]], INKT, 2) + tk(x0 + 6, y0 - h - 2, yn, 'start', 14) + tk(x0 + b + 8, y0 + (neer ? -7 : 18), xn, 'end', 14),
    lijn: (fn, c = VAK, d = 3, tot = xm, van = 0, n = 160, e = '') => tot <= van ? '' : lijn(reeks(n + 1, i => { const x = van + (tot - van) * i / n; return [X(x), Y(Math.max(neer ? -ym * neer / h : 0, Math.min(ym * 1.04, fn(x))))]; }), c, d, e),
    stip: (x, y, c = VAK) => `<circle cx="${f(X(x))}" cy="${f(Y(Math.max(neer ? -ym * neer / h : 0, Math.min(ym * 1.04, y))))}" r="5.5" fill="${c}" stroke="${INKT}" stroke-width="1.6"/>`,
    merk: (x, t, c = ZACHT) => lijn([[X(x), y0 - h], [X(x), y0]], GRIJS, 1.4, stip) + tk(X(x), y0 + 18, t, 'middle', 14, c),
    hoog: (y, t, c = ZACHT) => lijn([[x0 - 5, Y(y)], [x0, Y(y)]], INKT, 1.6) + tk(x0 - 8, Y(y) + 5, t, 'end', 14, c)};
}
/** Veldlijn volgen in een veld fn(x, y) → [u, v] (beeldcoördinaten, y omlaag), vanaf (x, y), met stap ds en richting ri. */
export function volg(fn, x, y, ri = 1, {ds = 4, n = 400, stop = () => false} = {}) {
  const p = [[x, y]]; for (let i = 0; i < n; i++) { let [u, v] = fn(x, y), g = Math.hypot(u, v); if (!(g > 1e-12)) break; const [u2, v2] = fn(x + ri * u / g * ds / 2, y + ri * v / g * ds / 2), g2 = Math.hypot(u2, v2); if (!(g2 > 1e-12)) break;
    x += ri * u2 / g2 * ds; y += ri * v2 / g2 * ds; p.push([x, y]); if (x < -20 || x > 500 || y < -20 || y > 350 || stop(x, y, i)) break; }
  return p;
}
/** Getekende veldlijn met een pijlpunt op een deel van de lengte. */
export const veldlijn = (p, ri = 1, c = BLAUW, b = 1.8, waar = .5) => { const i = Math.max(1, Math.min(p.length - 1, Math.round(p.length * waar))); if (p.length < 3) return ''; const [x, y] = p[i], [a, d] = p[i - 1], l = Math.hypot(x - a, y - d) || 1; return lijn(p, c, b) + kop(x, y, ri * (x - a) / l, ri * (y - d) / l, c, 6); };
/** Vloeiend van 0 naar 1. */
export const glad = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** Heen en weer vegen tussen a en b in T seconden. */
export const veeg = (t, a, b, T = 8) => a + (b - a) * (1 - Math.cos(2 * Math.PI * t / T)) / 2;
/** Lijnen van gelijke waarde van fn(x, y) in het beeld van 480 bij 330 (marching squares met stap s). stijl(n) geeft [kleur, dikte]. */
export function contour(fn, niveaus, stijl, s = 8) {
  const nx = Math.ceil(480 / s) + 1, ny = Math.ceil(330 / s) + 1, V = reeks(ny, j => reeks(nx, i => fn(i * s, j * s))); let o = '';
  for (const n of niveaus) { let d = ''; for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const c = [V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]], P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], p = []; for (let e = 0; e < 4; e++) { const a = c[e] - n, b = c[(e + 1) % 4] - n; if (a * b < 0) { const t = a / (a - b), A = P[e], B = P[(e + 1) % 4]; p.push([(A[0] + (B[0] - A[0]) * t) * s, (A[1] + (B[1] - A[1]) * t) * s]); } } for (let q = 0; q + 1 < p.length; q += 2) d += `M${f(p[q][0])} ${f(p[q][1])}L${f(p[q + 1][0])} ${f(p[q + 1][1])}`; } if (d) { const [c, b] = stijl(n); o += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${b}"/>`; } }
  return o;
}
/** Twee grafieken onder elkaar met dezelfde tijdas van 0 tot T. boven en onder: {naam, fn (−1 tot 1), kleur}. vast is het hele verloop in licht; los(u) tekent tot u. */
export function duo(T, boven, onder, {x0 = 262, b = 190, xn = 't', licht = true} = {}) {
  const G = [boven, onder].map((g, i) => ({...g, v: vak({x0, y0: i ? 252 : 92, b, h: 58, neer: 58, xm: T, ym: 1.08, xn: i ? xn : '', yn: g.naam})}));
  return {vast: G.map(g => g.v.assen + (licht ? g.v.lijn(g.fn, '#d5dbe4', 2.4) : '')).join(''), los: u => G.map(g => g.v.lijn(g.fn, g.kleur, 3, u) + g.v.stip(u, g.fn(u), g.kleur)).join('')};
}
/** Veer als symbool van een spoel, van (x, y) naar beneden (staand) of naar rechts, l lang, met n bochten. */
export const spoelteken = (x, y, l, {n = 4, staand = true, c = INKT, b = 2.5} = {}) => { const d = l / n, r = d / 2; return `<path d="M${f(x)} ${f(y)}${reeks(n, () => staand ? `a${f(r)} ${f(r)} 0 0 1 0 ${f(d)}` : `a${f(r)} ${f(r)} 0 0 1 ${f(d)} 0`).join('')}" fill="none" stroke="${c}" stroke-width="${b}"/>`; };
