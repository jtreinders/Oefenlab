/* teken.js – svg-bouwstenen voor de onderbouwroutes. Geen DOM: alles geeft svg-tekst terug. */
export const INKT = '#16233b', ROOD = '#8a5a00', VAK = '#475569', GOED = '#17703f', FOUT = '#b3261e';
export const f = x => (+x).toFixed(1);
export const tekst = (x, y, t, {a = 'middle', s = 15, b = 0, k = INKT, extra = ''} = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" font-size="${s}"${b ? ' font-weight="700"' : ''} fill="${k}"${extra}>${t}</text>`;
export const lijn = (x1, y1, x2, y2, k = INKT, d = 2, extra = '') => `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${k}" stroke-width="${d}" stroke-linecap="round" fill="none"${extra}/>`;
export const vlak = (x, y, b, h, k, d = 2, rand = INKT, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(b)}" height="${f(h)}" fill="${k}" stroke="${rand}" stroke-width="${d}"${extra}/>`;
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), glad = u => u * u * (3 - 2 * u);
export const tussen = (t, a, b) => glad(klem((t - a) / (b - a)));
export const pijlkop = (x, y, h, k = INKT, g = 7) => { const c = Math.cos(h), s = Math.sin(h); return `<path d="M${f(x)} ${f(y)}L${f(x - g * 1.4 * c + g * .42 * s)} ${f(y - g * 1.4 * s - g * .42 * c)}L${f(x - g * 1.4 * c - g * .42 * s)} ${f(y - g * 1.4 * s + g * .42 * c)}Z" fill="${k}"/>`; };
/* Arcering als losse lijnen (geen <pattern>), zodat twee tekeningen op één pagina elkaar niet in de weg zitten. */
export function arceer(x, y, b, h, stap = 7) { let d = ''; for (let q = -h; q < b; q += stap) { const a = Math.max(0, q), e = Math.min(b, q + h); if (e > a) d += `M${f(x + a)} ${f(y + h - (a - q))}L${f(x + e)} ${f(y + h - (e - q))}`; } return `<path d="${d}" stroke="${ROOD}" stroke-width="1.6" fill="none"/>`; }
export const rond = (x, y, r, k = '#fff', d = 2, rand = INKT, extra = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${k}" stroke="${rand}" stroke-width="${d}"${extra}/>`;
export const pad = (p, k = INKT, d = 2.5, vul = 'none', dicht = false, extra = '') => `<path d="M${p.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}${dicht ? 'Z' : ''}" fill="${vul}" stroke="${k}" stroke-width="${d}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
export const pijl = (x1, y1, x2, y2, k = INKT, d = 4, g = 5 + d * 2) => { const h = Math.atan2(y2 - y1, x2 - x1); return lijn(x1, y1, x2 - g * Math.cos(h), y2 - g * Math.sin(h), k, d) + pijlkop(x2, y2, h, k, g); };
export const groep = (x, y, s, extra = '') => `<g transform="translate(${f(x)} ${f(y)})${extra}">${s}</g>`;
/** Zichtbaarheid 0 tot 1 om een groep heen. */
export const schijn = (u, s) => u <= .02 ? '' : u >= .98 ? s : `<g opacity="${u.toFixed(2)}">${s}</g>`;
/** Aanklikbaar onderdeel. `rand` is het vlak dat oplicht; route.js toont naam en functie uit `delen`. */
export const deel = (naam, titel, s, rand) => `<g data-deel="${naam}" tabindex="0" role="button" aria-label="${titel}">${s}${rand}</g>`;
export const raakvlak = (x, y, b, h) => `<rect class="rand" x="${f(x)}" y="${f(y)}" width="${f(b)}" height="${f(h)}" rx="6" fill="#fff" fill-opacity="0" stroke="none"/>`;
/** Punt op deel u (0 tot 1) van een gebroken lijn, en n stipjes die daarover schuiven. */
export function plek(p, u) {
  const l = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let rest = klem(u) * l.reduce((a, b) => a + b, 0);
  for (let i = 0; i < l.length; i++) { if (rest <= l[i] || i === l.length - 1) { const v = l[i] ? klem(rest / l[i]) : 0; return [0, 1].map(j => p[i][j] + (p[i + 1][j] - p[i][j]) * v); } rest -= l[i]; }
}
export const stroom = (p, n, fase, k = VAK, r = 5) => Array.from({length: n}, (_, i) => { const [x, y] = plek(p, ((i / n + fase) % 1 + 1) % 1); return rond(x, y, r, k, 1.5, '#fff'); }).join('');
/** Animatie voor gedeeld/uitleghulp.js: één zin per beeld; teken(k, p) krijgt de overgang naar beeld i als k(i), van 0 tot 1. */
export const HOOGTE = 210;
export const maak = (naam, duur, teksten, teken) => ({naam, duur, fasen: teksten.length, teken: t => { const p = t * (teksten.length - 1), k = i => tussen(p, i - .7, i); return {svg: `<svg viewBox="0 0 360 ${HOOGTE}" xmlns="http://www.w3.org/2000/svg">${teken(k, p)}</svg>`, tekst: teksten[Math.min(teksten.length - 1, Math.round(p))]}; }});
