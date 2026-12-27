// Bouwstenen voor de animaties bij vergelijkingen in hulpteksten (LABSTIJL §7a). Gebruikt door beeldspraak.js in de labs.
import { INKT } from './beweging.js';
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const glad = x => { x = klem(x); return x * x * (3 - 2 * x); };
export const deel = (t, a, b) => glad((t - a) / (b - a)); // 0 vóór moment a, 1 na moment b
export const f = v => v.toFixed(1), M = { a: 'middle' };
export const doek = (s, h = 360, k = '#f3f6fa') => `<svg viewBox="0 0 900 ${h}"><rect width="900" height="${h}" fill="${k}"/>${s}</svg>`;
export const pijl = (x, y, dx, dy, k = '#b3261e', b = 8) => { const l = Math.hypot(dx, dy) || 1, u = dx / l, v = dy / l; return `<path d="M${f(x)} ${f(y)}l${f(dx)} ${f(dy)}M${f(x + dx - 16 * u + 11 * v)} ${f(y + dy - 16 * v - 11 * u)}L${f(x + dx)} ${f(y + dy)}L${f(x + dx - 16 * u - 11 * v)} ${f(y + dy - 16 * v + 11 * u)}" fill="none" stroke="${k}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`; };
export const hand = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s} 1)"><rect x="-60" y="-19" width="62" height="38" rx="10" fill="#7d93b8" stroke="${INKT}" stroke-width="3"/><path d="M0 -17H34Q46 -17 46 -8H22M22 -8H48Q56 -4 48 2H22M22 2H44Q52 7 44 11H22M22 11H34Q42 16 32 19H0Z" fill="#e0ac85" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/></g>`;
export const zie = (a, b) => a ? b : '';
/** Lijst { naam: [teken, duur, beschrijving] } omzetten naar animaties voor UitlegHulp, met een voorvoegsel per lab. */
export const maak = (voor, lijst) => Object.fromEntries(Object.entries(lijst).map(([k, [teken, duur, naam]]) => [`${voor}-${k}`, { duur, fasen: 4, naam, teken }]));
