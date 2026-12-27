// Bouwstenen voor de animaties bij vergelijkingen in hulpteksten (LABSTIJL §7a). Gebruikt door beeldspraak.js in de labs.
import { INKT } from './beweging.js';
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const glad = x => { x = klem(x); return x * x * (3 - 2 * x); };
export const deel = (t, a, b) => glad((t - a) / (b - a)); // 0 vóór moment a, 1 na moment b
export const f = v => v.toFixed(1), M = { a: 'middle' };
// Op een telefoon worden de woorden in de tekening groter (--bs), anders zijn ze niet te lezen.
export const doek = (s, h = 360, k = '#f3f6fa') => `<svg viewBox="0 0 900 ${h}" class="bsp"><style>.bsp{--bs:1}@media(max-width:600px){.bsp{--bs:1.45}}</style><rect width="900" height="${h}" fill="${k}"/>${s}</svg>`;
// Dat geldt ook voor tekeningen uit het lab zelf (beeld.js) die onder een hulpknop staan.
if (typeof document !== 'undefined' && document.head) { const s = document.createElement('style'); s.textContent = '@media(max-width:600px){.uh-doek svg{--bs:1.45}}'; document.head.appendChild(s); }
export const pijl = (x, y, dx, dy, k = '#b3261e', b = 8) => { const l = Math.hypot(dx, dy) || 1, u = dx / l, v = dy / l; return `<path d="M${f(x)} ${f(y)}l${f(dx)} ${f(dy)}M${f(x + dx - 16 * u + 11 * v)} ${f(y + dy - 16 * v - 11 * u)}L${f(x + dx)} ${f(y + dy)}L${f(x + dx - 16 * u - 11 * v)} ${f(y + dy - 16 * v + 11 * u)}" fill="none" stroke="${k}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`; };
export const hand = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s} 1)"><rect x="-60" y="-19" width="62" height="38" rx="10" fill="#7d93b8" stroke="${INKT}" stroke-width="3"/><path d="M0 -17H34Q46 -17 46 -8H22M22 -8H48Q56 -4 48 2H22M22 2H44Q52 7 44 11H22M22 11H34Q42 16 32 19H0Z" fill="#e0ac85" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/></g>`;
export const zie = (a, b) => a ? b : '';
/** Lijst { naam: [teken, duur, beschrijving] } omzetten naar animaties voor UitlegHulp, met een voorvoegsel per lab. */
export const maak = (voor, lijst) => Object.fromEntries(Object.entries(lijst).map(([k, [teken, duur, naam]]) => [`${voor}-${k}`, { duur, fasen: 4, naam, teken }]));
/** Kleine figuren die in meer labs terugkomen. x is het midden, y de onderkant. */
export const mens = (x, y, s = 1, k = '#7d93b8') => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-9 0V-34M9 0V-34" stroke="${INKT}" stroke-width="8" stroke-linecap="round"/><path d="M-20 -34V-66Q-20 -82 0 -82T20 -66V-34Z" fill="${k}" stroke="${INKT}" stroke-width="3"/><circle cy="-98" r="16" fill="#e0ac85" stroke="${INKT}" stroke-width="3"/></g>`;
export const bak = (x, y, b, h, vol, k = '#5aa9cf', wand = '#9aa7b4') => { const w = klem(vol) * (h - 8); return `<path d="M${f(x - b / 2)} ${f(y - w)}H${f(x + b / 2)}V${f(y)}H${f(x - b / 2)}Z" fill="${k}"/><path d="M${f(x - b / 2)} ${f(y - h)}V${f(y)}H${f(x + b / 2)}V${f(y - h)}" fill="none" stroke="${wand}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`; };
export const munt = (x, y, r = 15, k = '#f2c230') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${k}" stroke="${INKT}" stroke-width="2.5"/><text x="${f(x)}" y="${f(y + r * .4)}" text-anchor="middle" style="font-size:${f(r * 1.15)}px;font-weight:700">€</text>`;
export const drup = (x, y, r = 8, k = '#5aa9cf') => `<path d="M${f(x)} ${f(y - r * 1.8)}Q${f(x + r * 1.3)} ${f(y)} ${f(x)} ${f(y + r * .8)}Q${f(x - r * 1.3)} ${f(y)} ${f(x)} ${f(y - r * 1.8)}Z" fill="${k}" stroke="${INKT}" stroke-width="1.5"/>`;
export const kop = (x, y, t, m = 26) => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" style="font-size:calc(var(--bs,1)*${m}px);font-weight:700;fill:${INKT};stroke:#fff;stroke-width:5px;paint-order:stroke">${t}</text>`;
