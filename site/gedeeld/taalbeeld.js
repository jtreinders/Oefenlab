/* Taalbeeld: tekenhulp voor de animaties onder de hulpknoppen van de taallabs (LABSTIJL.md §7a, issue #2277).
   Bovenop de motor scheikunde/uitlegbeeld.js: een animatie is een lijst scènes, en een ding dat zijn id houdt, schuift naar zijn nieuwe plek.

     import { anim, Z, T } from '../../../gedeeld/taalbeeld.js';
     anim('en-s-verhuist', 'De s verhuist van play naar does.', [
       ['De s zit vast aan play.', { ...Z(70, 'She play +s*2'), h: ['pop', 60, 180] }],
       ['Een vraag begint met do.', Z(70, 'do*1 she play +s*2')],
       ['De s springt naar do: does.', Z(70, 'do*1 +s:es*2 she play')]
     ])                                    // registreert de animatie en geeft de <div> voor in de hulptekst terug

   Z(y, zin, o)  een rij woordkaartjes, gecentreerd en op maat. Per woord: [+][id:]tekst[*kleur][^label]
                 +       vast aan het vorige kaartje (een uitgang)        _  spatie binnen een kaartje
                 id:     eigen naam; anders is het de tekst in kleine letters (dubbel: tekst2, tekst3). In de scène heet het 'w.' + id
                 *0…*5   kleur: wit, vakkleur, oranje, blauw, groen, grijs; *g leeg vakje; *t kale tekst zonder kaartje
                 ^label  klein woord eronder, bijvoorbeeld de vertaling
                 o: { x, m, max }  midden, lettergrootte (17) en grootste breedte (344)
   T(x, y, tekst, o)  losse tekst. Beeldjes: ['hond', x, y, { z, k, l }]: (x, y) is midden-onder, z de schaal, k de kleur, l een bijschrift.
   Een kaartje dat een ander kaartje op dezelfde rij passeert, springt er met een boog overheen.
   Getest met: node --test bronnen/tests/uitleghulp-taal.test.mjs */
import '../scheikunde/uitlegbeeld.js';

const UB = globalThis.UitlegBeeld, I = '#16233b', f = n => (+n).toFixed(1);
export const KLEUR = { 0: '#fff', 1: 'var(--vak-soft,#e0e7ff)', 2: '#fcd38a', 3: '#b9d7f5', 4: '#bfe5c8', 5: '#e5e8ee', 6: '#f3b8d2', h: '#f2c9a5', b: '#b98a5e' };
const kl = (k, anders = 0) => KLEUR[k ?? anders] || (k ?? anders);
const BREED = {}; // tekenbreedte van Atkinson Hyperlegible 700, in honderdsten van de lettergrootte
for (const [w, l] of [[22, "'"], [23, '|'], [24, ',.:;'], [26, 'j'], [28, '!’‘"'], [30, 'îï'], [31, 'il'], [32, ' '], [37, '()-fr'], [38, 't'], [44, '/'], [45, '1'], [46, 'I'], [50, '“”„'], [51, '–'], [52, 'cyzç'], [53, 'svx'], [54, '7FL×'], [55, 'aàâä'], [56, '9J'], [57, 'ehknouéèêùûôëöü'], [58, 'EÉ'], [60, '3bdgpq'], [61, '5?'], [62, '$+8=STZß'], [63, '46P'], [64, 'B'], [65, '0R'], [66, 'KUVÜ'], [67, 'CÇ«»'], [68, 'H'], [69, 'ADYÀÄ'], [70, '&NX'], [72, 'Gw'], [76, 'OÖ'], [78, 'Q'], [80, '…'], [84, 'M'], [89, 'Wm✓✗'], [94, 'œ'], [98, '%'], [100, '→']]) for (const c of l) BREED[c] = w;
export const breedte = (t, m) => [...String(t)].reduce((a, c) => a + (BREED[c] ?? 62), 0) * m / 100;
const xml = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const txt = (x, y, t, m = 14, a = 'middle', k = I) => `<text x="${f(x)}" y="${f(y)}" font-size="${f(m)}" font-weight="700" text-anchor="${a}" fill="${k}">${xml(t)}</text>`;

export function Z(y, zin, o = {}) {
  const teller = {}, delen = zin.trim().split(/\s+/).map(deel => {
    const r = { vast: deel[0] === '+' && deel.length > 1 }; if (r.vast) deel = deel.slice(1);
    let i = deel.indexOf('^'); if (i > 0) { r.l = deel.slice(i + 1).replace(/_/g, ' '); deel = deel.slice(0, i); }
    const k = deel.match(/\*([0-6gt])$/); if (k) { r.k = k[1]; deel = deel.slice(0, -2); }
    i = deel.length > 1 ? deel.indexOf(':') : -1; if (i > 0 && i < deel.length - 1) { r.id = deel.slice(0, i); deel = deel.slice(i + 1); }
    r.t = deel.replace(/_/g, ' '); r.id ||= r.t.toLowerCase(); const n = teller[r.id] = (teller[r.id] || 0) + 1; if (n > 1) r.id += n;
    return r;
  });
  const max = o.max || 344, x = o.x ?? 180;
  const meet = m => { let b = 0; for (const r of delen) { r.w = r.k === 't' ? breedte(r.t, m) + 2 : Math.max(26, breedte(r.t, m) + (r.t.length < 3 && r.vast ? 8 : 14)); r.cel = Math.max(r.w, r.l ? breedte(r.l, 14) + 2 : 0); b += r.cel + (r === delen[0] || r.vast ? 0 : 7); } return b; };
  let m = o.m || 17, b = meet(m); while (b > max && m > 14) b = meet(m -= .5);
  if (b > max + .5) throw new Error(`Rij te breed (${Math.round(b)}): ${zin}`);
  const uit = {}; let p = x - b / 2;
  for (const r of delen) { if (r !== delen[0] && !r.vast) p += 7; uit['w.' + r.id] = ['woord', p + r.cel / 2, y, { t: r.t, k: r.k ?? 0, b: r.w, m, l: r.l }]; p += r.cel; }
  uit[Symbol('rij')] = { ...uit }; // zo merkt anim() het als twee rijen in één beeld hetzelfde id gebruiken
  return uit;
}
export const T = (x, y, t, o = {}) => ['tekst', x, y, { t: xml(t), m: 15, ...o }];

/* ---------- beeldjes: (0,0) is midden-onder, ongeveer 40 bij 40 ---------- */
const st = (k, extra = '') => `fill="${k}" stroke="${I}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"${extra}`;
const pad = (d, k = 'none', e = '') => `<path d="${d}" ${st(k, e)}/>`, rond = (x, y, r, k, r2) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r2 ?? r}" ${st(k)}/>`, vak = (x, y, b, h, k, q = 2) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${q}" ${st(k)}/>`;
const stip = (x, y, r = 1.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${I}"/>`;
const wolk = k => pad('M-17 -14a8 8 0 0 1 2 -15a11 11 0 0 1 21 -3a9 9 0 0 1 11 9a5 5 0 0 1 -1 9z', k);
const VLAG = { nl: ['h', '#c8313e', '#fff', '#2b4b9b'], fr: ['v', '#2b4b9b', '#fff', '#c8313e'], de: ['h', '#222', '#c8313e', '#f2c230'] };
const plaatjes = {
  pop: r => pad('M-5 -14L-6 0M5 -14L6 0') + pad(r.arm ? 'M-7 -28L-15 -40M7 -28L15 -40' : r.wijst ? 'M-7 -28L-12 -17M7 -28L20 -30' : 'M-7 -28L-13 -16M7 -28L13 -16') + pad('M-8 -12V-26q0 -5 8 -5t8 5v14z', kl(r.k, 3)) + rond(0, -39, 8, KLEUR.h) + stip(-3, -40, 1.3) + stip(3, -40, 1.3) + pad(r.boos ? 'M-3 -34q3 -3 6 0' : 'M-3 -36q3 3 6 0'),
  hond: r => pad('M-14 -8L-13 0M-7 -8V0M7 -8V0M13 -8V0') + pad('M-15 -18L-22 -25') + pad('M-16 -19H12q5 0 5 6v4q0 3 -4 3H-13q-4 0 -4 -4z', kl(r.k, 'b')) + pad('M10 -31h9l8 5v5q0 2 -3 2h-7l-7 2z', kl(r.k, 'b')) + pad('M10 -31l-4 10 6 1z', '#7a5636') + stip(18, -27) + stip(27, -25, 2),
  kat: r => pad('M-14 -6q-10 -2 -8 -16') + pad('M-14 0v-8q0 -8 8 -8h12q8 0 8 8v8z', kl(r.k, 5)) + pad('M-1 -18v-16l5 5h8l5 -5v16q0 5 -9 5t-9 -5z', kl(r.k, 5)) + stip(5, -23) + stip(11, -23) + pad('M8 -19v2'),
  vogel: r => pad('M-3 -6V0M4 -6V0') + pad('M-20 -20l8 4q4 -10 14 -10a8 8 0 0 1 10 6l7 3 -7 3q-3 10 -14 10t-14 -9z', kl(r.k, 3)) + pad('M-6 -15q5 6 10 0') + stip(8, -20),
  vis: r => pad('M12 -14l12 -9v18z', kl(r.k, 2)) + pad('M-20 -14q12 -14 32 0q-20 14 -32 0z', kl(r.k, 2)) + stip(-11, -16),
  muis: r => pad('M13 -5q10 0 10 -8') + pad('M-17 -4q2 -14 16 -14t14 14q0 4 -4 4h-20q-6 0 -6 -4z', kl(r.k, 5)) + rond(-5, -17, 4.5, KLEUR[6]) + stip(-11, -8) + stip(-18, -4, 2),
  huis: r => vak(-17, -24, 34, 24, kl(r.k, 1)) + pad('M-22 -23L0 -42L22 -23z', '#c8755a') + vak(-5, -14, 10, 14, '#8a5a3c') + vak(7, -19, 7, 7, '#dff0ff'),
  school: r => vak(-24, -24, 48, 24, kl(r.k, 2)) + pad('M-9 -24V-32L0 -39L9 -32V-24z', kl(r.k, 2)) + rond(0, -30, 3.5, '#fff') + vak(-5, -13, 10, 13, '#8a5a3c') + vak(-19, -18, 8, 8, '#dff0ff') + vak(11, -18, 8, 8, '#dff0ff'),
  boom: r => vak(-4, -16, 8, 16, '#8a5a3c') + rond(0, -29, 16, kl(r.k, 4), 15),
  bloem: r => pad('M0 0V-22') + pad('M0 -8q10 -8 11 0q-6 4 -11 0z', KLEUR[4]) + [0, 72, 144, 216, 288].map(a => rond(8 * Math.sin(a * Math.PI / 180), -30 - 8 * Math.cos(a * Math.PI / 180), 5.5, kl(r.k, 6))).join('') + rond(0, -30, 5, '#f2c230'),
  boek: r => pad('M0 -26q-10 -6 -20 -2V-3q10 -4 20 2q10 -6 20 -2V-28q-10 -4 -20 2z', kl(r.k, 0)) + pad('M0 -26V-1M-15 -21q6 -1 10 1M-15 -14q6 -1 10 1M15 -21q-6 -1 -10 1M15 -14q-6 -1 -10 1'),
  appel: r => pad('M0 -22q-14 -8 -15 6q0 14 10 16q5 -2 10 0q10 -2 10 -16q-1 -14 -15 -6z', kl(r.k, '#e0594f')) + pad('M0 -22q0 -6 4 -9') + pad('M2 -26q6 -6 11 -2q-4 6 -11 2z', KLEUR[4]),
  peer: r => pad('M0 -34q-7 0 -7 9q-8 6 -8 14t15 11t15 -11t-8 -14q0 -9 -7 -9z', kl(r.k, '#c6d64f')) + pad('M0 -34q0 -4 3 -7'),
  bal: r => rond(0, -12, 12, kl(r.k, 2)) + pad('M-12 -12q12 8 24 0M0 -24q-8 12 0 24'),
  doos: r => (r.dicht ? '' : pad('M-22 -22L-28 -30M22 -22L28 -30')) + vak(-22, -24, 44, 24, kl(r.k, 'b')) + (r.t ? txt(0, -7, r.t, 15) : '') + (r.dicht ? vak(-25, -30, 50, 8, kl(r.k, 'b')) : ''),
  mand: r => pad('M-22 -20h44l-5 20h-34z', kl(r.k, 'b')) + pad('M-19 -10h38') + (r.t ? txt(0, -5, r.t, 14) : ''),
  tas: r => pad('M-9 -26q0 -11 9 -11t9 11') + vak(-16, -27, 32, 27, kl(r.k, 1), 5) + pad('M-16 -16H16') + vak(-4, -19, 8, 6, '#f2c230'),
  koffer: r => pad('M-7 -28v-7h14v7') + vak(-21, -28, 42, 28, kl(r.k, 'b'), 4) + pad('M-13 -28V0M13 -28V0'),
  klok: r => { const u = r.u ?? 3, m = r.min ?? 0, w = (a, l) => `M0 -20L${f(l * Math.sin(a))} ${f(-20 - l * Math.cos(a))}`; return rond(0, -20, 19, kl(r.k, 0)) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => stip(15.5 * Math.sin(i * Math.PI / 6), -20 - 15.5 * Math.cos(i * Math.PI / 6), .9)).join('') + pad(w((u + m / 60) * Math.PI / 6, 9) + w(m * Math.PI / 30, 13)); },
  zon: r => [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const s = Math.sin(a * Math.PI / 180), c = Math.cos(a * Math.PI / 180); return pad(`M${f(14 * s)} ${f(-20 - 14 * c)}L${f(20 * s)} ${f(-20 - 20 * c)}`, 'none', ' style="stroke:#c98a12"'); }).join('') + rond(0, -20, 11, kl(r.k, '#f2c230')),
  maan: r => pad('M6 -37a17 17 0 1 0 9 27a15 15 0 0 1 -9 -27z', kl(r.k, '#f2e3a0')),
  wolk: r => wolk(kl(r.k, 0)),
  regen: r => wolk(kl(r.k, 5)) + pad('M-10 -9l-3 8M0 -9l-3 8M10 -9l-3 8', 'none', ' style="stroke:#2f6fb5"'),
  sneeuw: r => rond(0, -10, 11, '#fff') + rond(0, -27, 8, '#fff') + stip(-3, -28, 1.2) + stip(3, -28, 1.2) + pad('M0 -26l7 1.5 -7 1z', '#ee8a34') + pad('M-7 -35h14M-4 -35v-6h8v6z', '#444'),
  auto: r => pad('M-25 -7v-8l8 -2 6 -9h15l8 9 11 2v8z', kl(r.k, '#e0594f')) + pad('M-9 -17l4 -6h4v6zM2 -17v-6h4l6 6z', '#dff0ff') + rond(-14, -6, 6, '#444') + rond(14, -6, 6, '#444'),
  bus: r => vak(-27, -30, 54, 25, kl(r.k, '#f2c230'), 4) + [-22, -10, 2].map(x => vak(x, -25, 9, 9, '#dff0ff')).join('') + vak(14, -25, 9, 20, '#dff0ff') + rond(-15, -5, 5, '#444') + rond(12, -5, 5, '#444'),
  trein: r => pad('M-28 -5v-25h38q12 0 18 17v8z', kl(r.k, '#f2c230')) + [-23, -11, 1].map(x => vak(x, -25, 9, 9, '#dff0ff')).join('') + pad('M14 -25q6 3 8 9h-8z', '#dff0ff') + rond(-17, -4, 4, '#444') + rond(-5, -4, 4, '#444') + rond(14, -4, 4, '#444'),
  fiets: r => rond(-15, -10, 10, 'none') + rond(15, -10, 10, 'none') + pad('M-15 -10L-7 -24H9L15 -10M-7 -24L0 -10H-15M0 -10L9 -24M-7 -24l-2 -5h-5h9M9 -24l-1 -7h6', 'none', ` style="stroke:${r.k ? kl(r.k) : '#a33a30'}"`),
  vliegtuig: r => pad('M-26 -18l-3 -12h6l7 9h14l-9 -14h7l15 14h10q8 1 8 4t-8 4h-9l-13 12h-7l7 -12h-16z', kl(r.k, 0)),
  boot: r => pad('M0 -12V-40L18 -16H0', '#fff') + pad('M-22 -12H22L15 0H-15z', kl(r.k, 'b')),
  bed: r => pad('M-26 0V-24M26 0V-14') + vak(-26, -15, 52, 9, kl(r.k, 3)) + vak(-23, -21, 13, 7, '#fff', 3),
  tafel: r => vak(-26, -24, 52, 6, kl(r.k, 'b')) + pad('M-21 -18V0M21 -18V0'),
  stoel: r => pad('M-11 0V-38M11 0V-17') + vak(-12, -19, 24, 5, kl(r.k, 'b')) + pad('M-11 -36V-20', 'none', ' style="stroke-width:5"'),
  deur: r => vak(-13, -40, 26, 40, '#444') + (r.open ? pad(`M-13 -40l${f(26 - 16 * r.open)} ${f(5 * r.open)}v${f(40 - 2 * r.open)}l${f(-26 + 16 * r.open)} ${f(-3 * r.open)}z`, kl(r.k, 'b')) : vak(-13, -40, 26, 40, kl(r.k, 'b')) + stip(8, -19, 2)),
  raam: r => vak(-17, -36, 34, 34, r.nacht ? '#33456b' : '#dff0ff') + pad('M0 -36V-2M-17 -19H17'),
  kop: r => pad('M13 -18q10 0 8 7t-10 4') + pad('M-14 -22h27l-2 18q-1 4 -5 4h-13q-4 0 -5 -4z', kl(r.k, 0)) + pad('M-6 -27q-3 -4 0 -7M4 -27q-3 -4 0 -7'),
  glas: r => { const v = r.v ?? .7, h = 26 * v; return (h > 0 ? `<path d="M${f(-9 - 2 * v)} ${f(-1 - h)}h${f(18 + 4 * v)}L9 -1H-9z" fill="${r.k ? kl(r.k) : '#9cc9ee'}"/>` : '') + pad('M-12 -32L-9 0H9L12 -32'); },
  fles: r => pad('M-4 -44h8v10q6 4 6 10v21q0 3 -3 3h-14q-3 0 -3 -3v-21q0 -6 6 -10z', r.v === undefined ? kl(r.k, 3) : '#fff') + (r.v === undefined ? vak(-10, -20, 20, 10, '#fff', 0) : r.v > 0 ? `<rect x="-9" y="${f(-1.5 - 26 * r.v)}" width="18" height="${f(26 * r.v)}" rx="2" fill="#9cc9ee"/>` : ''), // v = hoe vol (0 tot 1): dan zonder etiket
  brood: r => pad('M-22 0v-12q-5 -9 6 -11h30q12 1 8 11v12z', kl(r.k, '#d9a05b')) + pad('M-9 -18l4 8M2 -18l4 8M12 -18l3 8'),
  kaas: r => pad('M-20 -14L14 -28q8 4 8 14v14h-42z', kl(r.k, '#f2c230')) + pad('M-20 -14H22') + rond(-7, -6, 3, '#d99c1b') + rond(9, -8, 2.5, '#d99c1b'),
  pizza: r => { const n = r.n ?? 8; let uit = ''; for (let i = 0; i < n; i++) { const a = i * Math.PI / 4, b = a + Math.PI / 4; uit += pad(`M0 -20L${f(19 * Math.sin(a))} ${f(-20 - 19 * Math.cos(a))}A19 19 0 0 1 ${f(19 * Math.sin(b))} ${f(-20 - 19 * Math.cos(b))}z`, '#f2c25a') + `<circle cx="${f(12 * Math.sin(a + .39))}" cy="${f(-20 - 12 * Math.cos(a + .39))}" r="2.8" fill="#c8313e"/>`; } return uit || '<g></g>'; },
  taart: r => vak(-19, -18, 38, 18, kl(r.k, 6), 3) + pad('M-19 -11q5 6 9.500 0t9.500 0t9.500 0t9.500 0') + pad('M0 -18v-9') + rond(0, -30, 2.5, '#f2c230', 4),
  ijs: r => pad('M-9 -20L0 0L9 -20z', '#d9a05b') + rond(0, -26, 11, kl(r.k, 6)),
  ei: r => pad('M0 -28q11 6 11 17t-11 11t-11 -11t11 -17z', kl(r.k, 0)),
  suiker: r => vak(-13, -32, 26, 32, '#fff', 3) + vak(-13, -24, 26, 13, kl(r.k, 3), 0),
  munt: r => rond(0, -12, 12, '#f2c230') + txt(0, -6.5, r.t || '€', 16),
  geld: r => rond(-7, -9, 9, '#f2c230') + rond(7, -9, 9, '#f2c230') + txt(7, -4, '€', 14),
  biljet: r => vak(-22, -24, 44, 22, '#bfe5c8') + rond(0, -13, 7, '#fff') + txt(0, -8, '€', 14),
  ster: r => pad('M0 -40l5.500 13 14 1 -11 9 3.500 14 -12 -8 -12 8 3.500 -14 -11 -9 14 -1z', kl(r.k, '#f2c230')),
  hart: r => pad('M0 -4C-24 -20 -16 -36 -7 -34Q-2 -33 0 -27Q2 -33 7 -34C16 -36 24 -20 0 -4z', kl(r.k, '#e0594f')),
  telefoon: r => vak(-10, -36, 20, 36, '#444', 4) + vak(-7.5, -32, 15, 25, kl(r.k, 3)) + stip(0, -3.5, 0),
  brief: r => vak(-21, -28, 42, 28, kl(r.k, 0)) + pad('M-21 -28L0 -11L21 -28'),
  bril: r => rond(-11, -12, 9, 'none') + rond(11, -12, 9, 'none') + pad('M-2 -13q2 -2 4 0M-20 -13l-5 -5M20 -13l5 -5'),
  jas: r => pad('M-8 -38h16l13 9 -4 14 -6 -2v17h-22v-17l-6 2 -4 -14z', kl(r.k, 3)) + pad('M0 -38V0') + stip(3, -26, 1.5) + stip(3, -16, 1.5),
  trui: r => pad('M-8 -36q8 6 16 0l14 9 -5 13 -6 -3v17h-22v-17l-6 3 -5 -13z', kl(r.k, 6)),
  schoen: r => pad('M-19 -20h13l6 9 14 3q6 2 6 8h-39z', kl(r.k, 'b')) + pad('M-19 -4h38'),
  gitaar: r => pad('M3 -21L18 -42', 'none', ' style="stroke-width:5;stroke:#7a5636"') + rond(-6, -10, 11, kl(r.k, '#d9a05b'), 10) + rond(2, -20, 8, kl(r.k, '#d9a05b')) + rond(-2, -15, 3.5, '#444'),
  tv: r => vak(-23, -34, 46, 29, '#444', 3) + vak(-19, -30, 38, 21, kl(r.k, 3)) + pad('M-8 0h16M0 -5V0'),
  mes: r => vak(-22, -12, 17, 8, '#7a5636', 3) + pad('M-5 -12h20q8 2 9 8h-29z', '#dfe5ec'),
  schaar: r => { const a = r.dicht ? 3 : 11; return pad(`M-6 -12L20 ${-12 - a}M-6 -18L20 ${-18 + a}`, 'none', ' style="stroke-width:3"') + rond(-13, -9, 6, 'none') + rond(-13, -21, 6, 'none'); },
  lijm: r => vak(-9, -26, 18, 26, kl(r.k, '#f2c230'), 3) + pad('M-5 -26l3 -10h4l3 10z', '#e0594f'),
  bord: r => pad('M0 0V-14') + pad('M-8 -48h16l10 10v14l-10 10h-16l-10 -10v-14z', '#d13b32') + txt(0, -26, r.t || 'stop', 14, 'middle', '#fff'),
  wegwijzer: r => pad('M0 0V-44', 'none', ' style="stroke-width:4;stroke:#7a5636"') + pad('M-4 -42h28l8 8 -8 8h-28z', kl(r.k, 1)) + (r.t ? txt(12, -29, r.t, 14) : ''),
  lamp: r => pad('M-4 -10h8v7h-8z', '#aab') + pad('M-5 -11q-8 -7 -8 -15a13 13 0 0 1 26 0q0 8 -8 15z', r.uit ? '#dfe5ec' : '#ffe27a'),
  sleutel: r => rond(-13, -10, 8, kl(r.k, '#f2c230')) + rond(-13, -10, 2.5, '#fff') + pad('M-5 -10H20M13 -10v7M19 -10v6', 'none', ' style="stroke-width:3.500"'),
  hoed: r => pad('M-24 -4q24 9 48 0q-6 -4 -11 -4v-16q-13 -8 -26 0v16q-6 0 -11 4z', kl(r.k, 2)) + pad('M-13 -12q13 5 26 0'),
  masker: r => pad('M-18 -28q18 -8 36 0q0 28 -18 28t-18 -28z', kl(r.k, 2)) + pad('M-11 -18q4 -4 7 0q-4 3 -7 0zM4 -18q4 -4 7 0q-4 3 -7 0z', '#fff') + pad('M-7 -9q7 6 14 0'),
  magneet: r => pad('M-16 0v-18a16 16 0 0 1 32 0v18h-10v-18a6 6 0 0 0 -12 0v18z', '#e0594f') + vak(-16, -7, 10, 7, '#fff', 0) + vak(6, -7, 10, 7, '#fff', 0),
  puzzel: r => pad('M-20 -26h13a6 6 0 1 1 12 0h13v10a5 5 0 1 1 0 9v7h-38z', kl(r.k, 1)) + (r.t ? txt(-1, -7, r.t, 14) : ''),
  oor: r => pad('M-8 -12q-6 -6 -4 -16q3 -12 13 -11q12 2 11 14q-1 7 -7 11q-2 14 -9 13q-6 -1 -4 -11z', KLEUR.h) + pad('M-4 -23q1 -9 7 -8q6 1 4 8q-2 4 -5 5'),
  mond: r => pad('M-18 -14q9 -11 18 -5q9 -6 18 5q-18 20 -36 0z', '#e58a8a') + (r.open ? `<ellipse cx="0" cy="-12" rx="${f(6 + 5 * r.open)}" ry="${f(1 + 6 * r.open)}" fill="#7a2430" stroke="${I}" stroke-width="1.500"/>` : pad('M-14 -13q14 4 28 0')),
  geluid: r => pad('M0 -26q6 8 0 16M8 -32q10 14 0 28M16 -38q14 20 0 40', 'none', ' style="stroke-width:2.500"'),
  vlag: r => { const q = VLAG[r.t]; return pad('M-18 0V-40', 'none', ' style="stroke-width:3"') + (q ? [0, 1, 2].map(i => q[0] === 'v' ? `<rect x="${-17 + 12 * i}" y="-39" width="12" height="24" fill="${q[i + 1]}"/>` : `<rect x="-17" y="${-39 + 8 * i}" width="36" height="8" fill="${q[i + 1]}"/>`).join('') : `<rect x="-17" y="-39" width="36" height="24" fill="#24408e"/><path d="M-17 -39L19 -15M19 -39L-17 -15" stroke="#fff" stroke-width="5"/><path d="M1 -39V-15M-17 -27H19" stroke="#fff" stroke-width="8"/><path d="M1 -39V-15M-17 -27H19" stroke="#c8313e" stroke-width="4.500"/>`) + `<rect x="-17" y="-39" width="36" height="24" fill="none" stroke="${I}" stroke-width="1.500"/>`; },
  hek: r => [-20, -10, 0, 10, 20].map(x => pad(`M${x - 3} 0v-24l3 -5 3 5v24z`, kl(r.k, 0))).join('') + pad('M-24 -18H24M-24 -8H24'),
  kroon: r => pad('M-18 0l-4 -24 11 9 11 -15 11 15 11 -9 -4 24z', kl(r.k, '#f2c230')),
  beker: r => pad('M-12 -32q-11 0 -9 8t11 7M12 -32q11 0 9 8t-11 7') + pad('M-13 -36h26q0 18 -9 22v7h7v7h-22v-7h7v-7q-9 -4 -9 -22z', kl(r.k, '#f2c230')) + (r.t ? txt(0, -20, r.t, 14) : ''),
  raket: r => pad('M-9 -8l-7 8v-14l7 -6M9 -8l7 8v-14l-7 -6', '#e0594f') + pad('M0 -46q10 9 9 24v16h-18v-16q-1 -15 9 -24z', '#fff') + rond(0, -27, 4, KLEUR[3]),
  potlood: r => pad('M-22 -3l3 -9 28 -28 7 7 -28 28z', kl(r.k, '#f2c230')) + pad('M-19 -12l6 6M-22 -3l4 -1'),
  gum: r => pad('M-16 -4l8 -16h24l-8 16z', kl(r.k, 6)) + pad('M-2 -20l-8 16'),
  loep: r => pad('M7 -14L20 -1', 'none', ' style="stroke-width:5"') + rond(-3, -24, 13, 'rgba(210,232,250,.6)') + (r.t ? txt(-3, -19, r.t, 15) : ''),
  vink: r => pad('M-12 -14L-4 -5L13 -27', 'none', ' style="stroke:#17703f;stroke-width:5"'),
  kruis: r => pad('M-11 -26L11 -4M11 -26L-11 -4', 'none', ' style="stroke:#b3261e;stroke-width:5"'),
  vraag: r => rond(0, -15, 15, kl(r.k, 1)) + txt(0, -7.5, '?', 22)
};
const om = teken => r => `<g transform="scale(${f((r.flip ? -1 : 1) * (r.z || 1))} ${f(r.z || 1)})${r.rot ? ` rotate(${f(r.rot)} 0 -18)` : ''}">${teken(r)}</g>${r.l ? txt(0, 15, r.l, 14) : ''}`;
const soorten = {
  ...Object.fromEntries(Object.entries(plaatjes).map(([n, t]) => [n, om(t)])),
  woord: r => { const h = r.m + 13, k = r.k; return (k === 't' ? '' : `<rect x="${f(-r.b / 2)}" y="${f(-h / 2)}" width="${f(r.b)}" height="${f(h)}" rx="5" fill="${k === 'g' ? '#fff' : kl(k)}" stroke="${I}" stroke-width="1.500"${k === 'g' ? ' stroke-dasharray="5 4"' : ''}/>`) + (k === 'g' && r.t === '…' ? '' : txt(0, r.m * .35, r.t, r.m)) + (r.l ? txt(0, h / 2 + 14, r.l, 14) : ''); },
  /* tekstballon: (x, y) is de punt; b = breedte vanzelf; naar = -1 of 1: kant waar de ballon hangt */
  ballon: r => { const b = breedte(r.t, 15) + 18, a = r.naar ?? 1, x = a > 0 ? -14 : 14 - b; return pad(`M0 0l${3 * a} -13h${8 * a}z`, '#fff') + `<rect x="${f(x)}" y="-40" width="${f(b)}" height="28" rx="12" fill="${kl(r.k, 0)}" stroke="${I}" stroke-width="1.800"/>` + txt(x + b / 2, -21, r.t, 15); },
  kader: r => `<rect x="${f(-r.b / 2)}" y="${f(-r.h / 2)}" width="${f(r.b)}" height="${f(r.h)}" rx="10" fill="${r.k === undefined ? 'none' : kl(r.k)}" stroke="${I}" stroke-width="1.800"${r.streep ? ' stroke-dasharray="6 5"' : ''}/>${r.t ? txt(0, -r.h / 2 + 17, r.t, 14) : ''}`,
  kring: r => `<ellipse rx="${f(r.b / 2)}" ry="${f((r.h || r.b) / 2)}" fill="none" stroke="#b45309" stroke-width="3"/>`,
  balk: r => { const l = Math.max(0, r.b * (r.v ?? 1)); return `<rect x="0" y="-8" width="${f(l)}" height="16" rx="5" fill="${kl(r.k, 1)}" stroke="${I}" stroke-width="1.500"/>` + (r.t ? txt(r.b / 2, -14, r.t, 14) : ''); }
};
export const SOORTEN = Object.keys(soorten);
/* Vaste dingen: de vloer en de tijdlijn (vroeger – nu – later). */
export const vloer = (y = 180) => ({ vloer: ['lijn', 14, y, { dx: 332, dy: 0, d: 2 }] });
export const tijdlijn = (y = 150, nu = 250, o = {}) => ({ tl: ['pijl', 20, y, { dx: 322, dy: 0, k: I }], tnu: ['lijn', nu, y - 9, { dx: 0, dy: 18, d: 3 }], tv: T(20, y + 28, o.v ?? 'vroeger', { a: 'start' }), tn: T(nu, y + 28, o.n ?? 'nu'), ...(o.zonderLater ? {} : { tw: T(344, y + 28, o.w ?? 'later', { a: 'end' }) }) });

export function anim(sleutel, naam, scenes, o = {}) {
  for (const [tekst, items] of scenes) for (const rij of Object.getOwnPropertySymbols(items)) for (const k of Object.keys(items[rij])) if (items[k] !== items[rij][k]) throw new Error(`${sleutel}: kaartje ${k} staat dubbel in '${tekst}'`);
  const S = scenes.map(([tekst, items]) => ({ tekst, items: Object.fromEntries(Object.entries(items).map(([k, d]) => [k, [d[0], d[1], d[2], { ...(d[3] || {}) }]])) }));
  for (let i = 1; i < S.length; i++) { // kaartjes die elkaar op één rij passeren: het kaartje dat het verst gaat, springt
    const a = S[i - 1].items, b = S[i].items, ids = Object.keys(b).filter(k => a[k] && b[k][0] === 'woord' && a[k][0] === 'woord' && Math.abs(a[k][2] - b[k][2]) < 5);
    for (const p of ids) for (const q of ids) if (p < q && Math.abs(b[p][2] - b[q][2]) < 5 && (a[p][1] - a[q][1]) * (b[p][1] - b[q][1]) < 0) { const v = Math.abs(a[p][1] - b[p][1]) >= Math.abs(a[q][1] - b[q][1]) ? p : q; b[v][3].boog ??= 36; }
  }
  UB.zet(sleutel, UB.maak({ naam, hoog: o.hoog || 200, scenes: S, soorten, duur: o.duur || S.length * 5000 }));
  return `<div data-uh-anim="${sleutel}"></div>`;
}
/* Kort schrijven: een alinea en een woord in de doeltaal. */
export const P = (...a) => a.map(t => `<p>${t}</p>`).join('');
export const taal = code => t => `<i lang="${code}">${t}</i>`;
/* Stappen zonder knop, met de reden: ...geen({ 'vb-dog': 'reden' }). */
export const geen = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { geen: v }]));
