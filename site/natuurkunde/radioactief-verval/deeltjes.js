/* Radioactief verval: de bewegende deeltjes op de platen Afschermen, Doordringend vermogen en GM-teller (issue #2147).
   Zuivere functies: tijd t in seconden erin, svg eruit. Het beeld is sterk vertraagd en vergroot; hoeveel fotonen doorkomen volgt uit I = I₀ · (½)ⁿ. */
const KL = { a: '#d9a400', b: '#2f86d6', g: '#7a3fc0' }, INKT = '#16233b', f = n => Math.round(n * 10) / 10, mod = (x, m) => (x % m + m) % m;
/* Vaste rij getallen tussen 0 en 1 die goed verspreid is: zelfde nummer, zelfde deeltje. */
const kans = i => mod(.5 + i * .6180339887, 1), kans2 = i => mod(.3 + i * .7548776662, 1);
const foton = (x, y, k = KL.g) => `<path d="M${Array.from({ length: 13 }, (_, i) => `${f(x - 22 + i * 2)} ${f(y + 5 * Math.sin(i * 1.05))}`).join('L')}" fill="none" stroke="${k}" stroke-width="2.4"/><path d="M${f(x + 1)} ${f(y - 4)}l7 4l-7 4z" fill="${k}"/>`;
const alfa = (x, y) => `<g stroke="${INKT}" stroke-width=".8"><circle cx="${f(x - 4)}" cy="${f(y - 4)}" r="5" fill="${KL.a}"/><circle cx="${f(x + 4)}" cy="${f(y - 4)}" r="5" fill="#e4e8f0"/><circle cx="${f(x - 4)}" cy="${f(y + 4)}" r="5" fill="#e4e8f0"/><circle cx="${f(x + 4)}" cy="${f(y + 4)}" r="5" fill="${KL.a}"/></g>`;
const beta = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="${KL.b}" stroke="${INKT}" stroke-width=".8"/>`;
const plof = (x, y, k, u) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(4 + 9 * u)}" fill="none" stroke="${k}" stroke-width="2.5" opacity="${f(1 - u)}"/>`;

/** Hoe diep foton i in het materiaal komt, in cm. Bij halveringsdikte dh haalt de helft diepte dh. */
export const diepte = (i, dh) => -dh * Math.log2(1 - kans(i) * .9999);
/** Toestand van de fotonen: van x0 (bron) naar x1, scherm van sx, px per cm. Geeft alle fotonen in beeld. */
export function fotonen(t, { d, dh, sx, px, x0 = 40, x1 = 604, v = 130, perSec = 9 }) {
  const uit = [], eerste = Math.floor((t - (x1 - x0) / v) * perSec);
  for (let i = eerste; i <= t * perSec; i++) { const s = (t - i / perSec) * v, x = x0 + s, y = 66 + kans2(i) * 168, z = diepte(i, dh), stop = z < d ? sx + z * px : Infinity;
    if (x < stop) { if (x <= x1) uit.push({ x, y, i }); } else if ((x - stop) / v < .5) uit.push({ x: stop, y, i, weg: (x - stop) / v / .5 }); }
  return uit;
}
export const schermFotonen = (t, o) => fotonen(t, o).map(p => p.weg === undefined ? foton(p.x, p.y) : plof(p.x, p.y, '#fff', p.weg)).join('');

/** Doordringend vermogen: α stopt in papier (x = 200), β in aluminium (320–334), γ wordt pas in lood (450–484) voor een deel tegengehouden. */
export const STOP = { a: 200, b: 326, lood: [450, 484] };
export function rijen(t) {
  let g = '';
  const rij = (y, per, v, stop, teken, k) => { for (let i = 0; i < 9; i++) { const s = mod(t * v + i * per, 9 * per), x = 60 + s, eind = stop(i, Math.floor((t * v + i * per) / (9 * per))); if (x < eind) { if (x < 600) g += teken(x, y + (kans2(i) - .5) * 30, k); } else if (x - eind < 40) g += plof(eind, y + (kans2(i) - .5) * 30, k, (x - eind) / 40); } };
  rij(110, 62, 55, () => STOP.a, alfa, KL.a); rij(175, 64, 90, i => STOP.b - 3 + kans(i) * 6, beta, KL.b);
  rij(240, 64, 120, (i, n) => { const u = kans(i + n * 9); return u < .6 ? STOP.lood[0] + 3 + u / .6 * 28 : Infinity; }, foton, KL.g);
  return g;
}

/* ---------- GM-teller: doorsnede van de telbuis ---------- */
export const BUIS = { x: 236, b: 214, y: 58, h: 84, bron: 96 };
/** Vaste delen: bron, buis met draad en venster, teller. oy = verschuiving omlaag. */
export function buisVast(bron) {
  const B = BUIS, m = B.y + B.h / 2, T = (x, y, t, a = 'middle', k = INKT) => `<text x="${x}" y="${y}" font-size="13" text-anchor="${a}" fill="${k}">${t}</text>`;
  return `<rect x="${B.x}" y="${B.y}" width="${B.b}" height="${B.h}" fill="#f3f6fb" stroke="#55647e" stroke-width="5"/><path d="M${B.x} ${B.y + 2}v${B.h - 4}" stroke="#e8c25a" stroke-width="6"/><path d="M${B.x + 22} ${m}H${B.x + B.b + 60}" stroke="${INKT}" stroke-width="2.5"/>` +
    `<path d="M${B.x + B.b} ${B.y + B.h - 8}h60" stroke="${INKT}" stroke-width="2.5"/>${Array.from({ length: 24 }, (_, i) => `<circle cx="${f(B.x + 16 + kans(i) * (B.b - 30))}" cy="${f(B.y + 11 + kans2(i) * (B.h - 22))}" r="2.6" fill="#a9b4c6"/>`).join('')}` +
    `<rect x="${B.x + B.b + 60}" y="${B.y - 6}" width="88" height="${B.h + 6}" rx="8" fill="#334155"/><rect x="${B.x + B.b + 70}" y="${B.y + 6}" width="68" height="34" rx="3" fill="#0f172a"/>` +
    T(B.x + B.b / 2, B.y - 12, 'telbuis met gas') + T(B.x - 10, B.y + B.h + 20, 'dun venster') + T(B.x + 150, B.y + B.h + 20, 'wand (−)') + T(B.x + B.b - 8, m - 7, 'draad (+)', 'end') + T(B.x + B.b + 104, B.y + B.h + 20, 'teller') +
    (bron ? `<rect x="${B.bron - 24}" y="${m - 20}" width="48" height="40" rx="6" fill="#ffe28a" stroke="${INKT}" stroke-width="2"/>${T(B.bron, m + 5, 'bron')}` : T(B.bron, m - 4, 'geen bron:') + T(B.bron, m + 14, 'alleen achtergrond'));
}
/** Eén tik duurt `duur` s: straling komt binnen, maakt een elektron en een ion los, het elektron maakt bij de draad een lawine, de teller krijgt een puls. */
export const tikDuur = bron => bron ? 2.4 : 7;
export function buisLeeft(t, bron) {
  const B = BUIS, m = B.y + B.h / 2, D = tikDuur(bron), n = Math.floor(t / D), q = (t - n * D), a = bron ? [B.bron + 26, m] : [B.x + 40 + kans(n) * 90, 6], i = [B.x + 46 + kans(n) * 100, m + (bron ? (n % 2 ? 1 : -1) * (12 + 18 * kans2(n)) : -24)];
  let g = '', u = Math.min(1, q / .7);
  if (bron) for (let j = 0; j < 7; j++) { const s = mod(t * 60 + j * 26, 120), h = (j / 7 + .07) * 2 * Math.PI; if (Math.cos(h) < .75) g += `<g opacity="${f(1 - s / 120)}" transform="translate(${f(B.bron + (30 + s) * Math.cos(h))} ${f(m + (30 + s) * Math.sin(h) * .6)}) rotate(${f(Math.atan2(Math.sin(h) * .6, Math.cos(h)) * 57.3)})">${foton(8, 0)}</g>`; }
  if (u < 1) { const h = Math.atan2(i[1] - a[1], i[0] - a[0]) * 57.3; g += `<g transform="translate(${f(a[0] + (i[0] - a[0]) * u)} ${f(a[1] + (i[1] - a[1]) * u)}) rotate(${f(h)})">${foton(0, 0)}</g>`; }
  else if (q < 1.7) { const w = (q - .7), e = Math.min(1, w / .6), naarWand = i[1] < m ? B.y + 8 : B.y + B.h - 8;
    g += `<circle cx="${f(i[0])}" cy="${f(i[1] + (naarWand - i[1]) * Math.min(1, w))}" r="5" fill="#e07a5f" stroke="${INKT}"/><path d="M${f(i[0] - 3)} ${f(i[1] + (naarWand - i[1]) * Math.min(1, w))}h6M${f(i[0])} ${f(i[1] + (naarWand - i[1]) * Math.min(1, w) - 3)}v6" stroke="${INKT}" stroke-width="1.3"/>`;
    const lawine = Math.max(0, (e - .55) / .45); for (let j = 0; j < 1 + Math.round(lawine * 8); j++) g += beta(i[0] + (j % 2 ? 1 : -1) * Math.ceil(j / 2) * 7 * lawine, i[1] + (m - i[1]) * e - (j ? Math.sign(m - i[1]) * 5 * (j % 3) * (1 - e) : 0)); }
  const puls = q > 1.3 && q < 1.9;
  if (puls) g += `<circle cx="${f(i[0] + (B.x + B.b + 60 - i[0]) * Math.min(1, (q - 1.3) / .35))}" cy="${m}" r="7" fill="#f59e0b" stroke="${INKT}"/>`;
  const sx = B.x + B.b + 74, na = q > 1.65 ? q - 1.65 : null;
  g += `<path d="M${sx} ${B.y + 32}h${na !== null && na < 1 ? 22 : 60}${na !== null && na < 1 ? 'l5 -20l6 20h27' : ''}" fill="none" stroke="#7CFC9A" stroke-width="2.4"/>`;
  g += `<text x="${B.x + B.b + 104}" y="${B.y + 66}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${na !== null && na < .7 ? 'tik!' : ''}</text>`;
  return g;
}
