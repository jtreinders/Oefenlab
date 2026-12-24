/* Dissimilatie – wat gebeurt er echt? Bewegende beelden voor ../processen.js (vlak 460 × 330).
   Grijs = C-atoom, geel = fosfaat, paars = NADH, blauwe stipjes = elektronen. Schematisch, niet op schaal. */
import { klem, F, meng, INK, TAU, ovaal, vlak, label, zweef, doorzicht, pad, rond } from '../tekenhulp.js';
import { membraan, pomp, deeltje } from '../../gedeeld/celmembraan.js';

export const KC = '#4a5568', KP = '#f6d743', KATP = '#f0b41e', KNADH = '#8059b5', KFADH = '#2a8f7d', KE = '#1d5fd8', KO = '#e0463c';
const PLASMA = '#fdf8ee', MATRIX = '#fdeeda', RUIMTE = '#e9f1fb', MEM = '#c98a3c';
const mid = (g, tx, x, y, s, kl = INK, o = {}) => g.tekst(tx, x, y, { uitlijn: 'center', grootte: s, kleur: kl, ...o });
export const C = (g, x, y, r = 12) => { g.bol(x, y, r, KC, INK, 1.4); if (r > 7) mid(g, 'C', x, y + r * .36, r, '#fff'); };
export const Pf = (g, x, y, r = 10) => { g.bol(x, y, r, KP, INK, 1.3); if (r > 7) mid(g, 'P', x, y + r * .38, r * 1.1); };
export const pil = (g, x, y, tx, kl, o = {}) => { const s = o.s || 1, w = (o.w || 44) * s, h = 21 * s; g.vak(x - w / 2, y - h / 2, w, h, h / 2, kl, INK, 1.3); if (tx) mid(g, tx, x, y + 4.6 * s, 13 * s, o.wit ? '#fff' : INK); };
export const atp = (g, x, y, vol, s = 1) => pil(g, x, y, vol ? 'ATP' : 'ADP', vol ? KATP : '#fbe7b0', { s });
export const nad = (g, x, y, vol, s = 1) => pil(g, x, y, vol ? 'NADH' : 'NAD⁺', vol ? KNADH : '#e6dff3', { s, w: 50, wit: vol });
export const fad = (g, x, y, vol, s = 1) => pil(g, x, y, vol ? 'FADH₂' : 'FAD', vol ? KFADH : '#d9efe9', { s, w: 52, wit: vol });
export const el = (g, x, y, r = 5) => { g.bol(x - r * .9, y, r, KE, '#fff', 1); g.bol(x + r * .9, y, r, KE, '#fff', 1); };
export const co2 = (g, x, y, s = 1) => { g.bol(x - 12 * s, y, 8 * s, KO, INK, 1.2); g.bol(x + 12 * s, y, 8 * s, KO, INK, 1.2); g.bol(x, y, 9 * s, KC, INK, 1.2); };
export const o2 = (g, x, y, s = 1) => { g.bol(x - 7 * s, y, 9 * s, KO, INK, 1.2); g.bol(x + 7 * s, y, 9 * s, KO, INK, 1.2); };
const H = (g, x, y) => { g.bol(x, y, 9, '#fff', INK, 1.3); mid(g, 'H', x, y + 4, 11); };
const water = (g, x, y, r = 12) => deeltje(g, x, y, 'water', r);
const keten = (g, P, r = 12) => { g.lijn(P, INK, 3); P.forEach(p => C(g, ...p, r)); };
/** n C-atomen op een rij met midden (x, y). */
export const rij = (g, x, y, n, r = 12, d = r * 2.05) => keten(g, Array.from({ length: n }, (_, i) => [x + (i - (n - 1) / 2) * d, y]), r);
const enzym = (g, x, y, a, b, kl, al = 1) => doorzicht(g, al, () => { ovaal(g, x, y, a, b, kl, INK, 1.6); });
const mitovorm = (g, x, y, a, b, plooi = true) => { ovaal(g, x, y, a, b, '#f6d7a8', MEM, 4); ovaal(g, x, y, a - 13, b - 13, MATRIX, MEM, 3); if (plooi) for (let i = 0; i < 6; i++) { const u = -.7 + i * .28, px = x + u * a, h = Math.sqrt(1 - u * u) * (b - 14), s = i % 2 ? 1 : -1; g.lijn([[px - 5, y + s * h], [px - 5, y + s * h * .45], [px + 5, y + s * h * .45], [px + 5, y + s * h]], MEM, 3); } };
const boog = (g, x, y, r, a, b, kl, dik) => g.lijn(Array.from({ length: 25 }, (_, i) => { const h = a + (b - a) * i / 24; return [x + Math.cos(h) * r, y + Math.sin(h) * r]; }), kl, dik);

/* ---------- 1. overzicht ---------- */
function overzicht(g, t, o) {
  vlak(g, PLASMA); mitovorm(g, 318, 196, 132, 118); const gl = F(t, .4, 2.4), sp = F(t, 2.8, 4), inn = F(t, 5, 7), op = F(t, 7.6, 9.6), zu = F(t, 9.6, 11.6), uit = F(t, 11.8, 14);
  if (sp < 1) doorzicht(g, 1 - sp * .0, () => { if (sp <= 0) rij(g, meng(-60, 96, gl), 78, 6, 10); }); if (sp > 0 && op < 1) [0, 1].forEach(i => { const x = meng(meng(96 + (i ? 31 : -31), 96, sp), 290, inn), y = meng(meng(78, i ? 118 : 74, sp), i ? 214 : 176, inn); doorzicht(g, 1 - op, () => rij(g, x, y, 3, 10)); });
  for (let i = 0; i < 6; i++) { const a = F(t, 7.6 + i * .3, 8.6 + i * .3), w = F(t, 8.6 + i * .35, 12 + i * .35); if (a > 0) doorzicht(g, a * (1 - F(t, 13.4, 14.6)), () => co2(g, meng(270 + (i % 3) * 32, 150 + i * 46, w), meng(176 + (i % 2) * 36, 18 + (i % 2) * 26, w), .8)); }
  if (zu > 0) for (let i = 0; i < 6; i++) { const x = meng(20 + (i % 3) * 30, 300 + (i % 3) * 34, zu), y = meng(300 - (i % 2) * 26, 230 + (i % 2) * 26, zu); doorzicht(g, F(zu, 0, .2), () => { if (uit < .3) o2(g, x, y, .8); else water(g, x, y, 13); }); }
  const n = Math.round(F(t, 3.4, 4.6) * 2 + F(t, 11.4, 14.4) * 34); for (let i = 0; i < n; i++) g.bol(16 + (i % 12) * 13, 178 + Math.floor(i / 12) * 14, 5.6, KATP, INK, 1); if (n) mid(g, `${n} ATP`, 60, 236, 18); if (o.mini) return;
  if (t < 4.4) label(g, sp > .5 ? 'pyrodruivenzuur' : 'glucose (6 C)', 100, 46); label(g, 'mitochondrium', 372, 322); if (t > 8.8 && t < 13) label(g, 'CO₂', 226, 62); if (t > 9.6 && t < 12) label(g, 'zuurstof', 60, 262); if (t > 12.2) label(g, 'water', 332, 282); label(g, 'grondplasma', 54, 20);
}

/* ---------- 2. ATP doet werk ---------- */
const atpgroot = (g, x, y, n, los = 0) => { g.vak(x - 74, y - 17, 62, 34, 9, '#cfe3f5', INK, 1.5); mid(g, 'adenosine', x - 43, y + 5, 12); for (let i = 0; i < n; i++) { g.lijn([[x - 12 + i * 27 - 2, y], [x + 4 + i * 27, y]], INK, 3); Pf(g, x + 4 + i * 27 + (i === 2 ? los : 0), y, 12); } };
function werk(g, t, o) {
  vlak(g, RUIMTE, 0, 0, 460, 140); vlak(g, PLASMA, 0, 140, 460, 190); membraan(g, { x: 0, y: 104, w: 460, h: 44 }); const naar = F(t, 2.6, 4.4), P1 = F(t, 4.6, 5.8), dr = F(t, 6, 7.6), los = F(t, 9, 10.4), terug = F(t, 10.6, 13.2), weer = t > 13.2, om = dr * (1 - F(t, 9.6, 11)); pomp(g, { x: 300, y: 104, h: 44, fase: om, tekst: '' });
  const ion = i => { const a = F(t, .4 + i * .3, 1.8 + i * .3), b = F(t, 6.8 + i * .2, 8.6 + i * .2), x0 = 300 + (i - 1) * 12; return [meng(meng(330 + i * 44, x0, a), 262 + i * 40, b), meng(meng(232 + (i % 2) * 24, 160, a), 46 + (i % 2) * 22, b)]; }; [0, 1, 2].forEach(i => deeltje(g, ...ion(i), 'Na', 11));
  const ax = meng(meng(92, 196, naar), 92, F(t, 6, 8)), ay = meng(meng(250, 186, naar), 250, F(t, 6, 8)); atpgroot(g, ax, ay, 2); const px = ax + 58, py = ay, qx = 268, qy = 172, p3 = P1 < 1 ? [meng(px, qx, P1), meng(py, qy, P1)] : los < 1 ? [meng(qx, 236, los), meng(qy, 296, los)] : [meng(236, ax + 58, terug), meng(296, ay, terug)]; if (P1 <= 0 || weer) g.lijn([[ax + 42, ay], [ax + 50, ay]], INK, 3); Pf(g, ...p3, 12);
  if (t > 10.8 && t < 14.4) doorzicht(g, F(t, 10.8, 11.6) * (1 - F(t, 13.6, 14.4)), () => g.bol(ax + 44, ay, 34, 'rgba(255,170,40,.35)', null)); if (o.mini) return;
  if (t < 2.8) { label(g, 'ATP: drie fosfaatgroepen', 116, 292); label(g, 'Na⁺', 420, 292); } label(g, 'pomp in het celmembraan', 330, 22, 310, 92); if (t > 6 && t < 9) label(g, 'ADP', ax - 20, ay + 40); if (t > 5.8 && t < 8.4) label(g, 'pomp verandert van vorm', 356, 200, 316, 160); if (t > 11 && t < 14) label(g, 'energie uit dissimilatie', 140, 212); if (t > 14.2) label(g, 'weer ATP', 110, 292);
}

/* ---------- 3. fosfaataccu ---------- */
function accu(g, t, o) {
  vlak(g, '#fbeceb'); [60, 84, 108].forEach(y => { g.lijn([[14, y], [446, y]], '#d58c86', 8); }); const verbr = Math.min(8, Math.max(0, (t - 1) * 1.1)), k = Math.floor(verbr); const cp = F(t, 4, 5), Q = [0, 1, 2, 3].map(i => 5 + i * 2.1);
  const A = i => { const gebruikt = i < 4 ? 1.4 + i * .8 : 99, q = Q[i] ?? 99, u = F(t, q + .9, q + 1.7), op = F(t, gebruikt, gebruikt + .8); return [60 + i * 92, op * (1 - u)]; }; void k; void cp;
  [0, 1, 2, 3].forEach(i => { const [x, leeg] = A(i), y = 170, p = 1.4 + i * .8, u = F(t, p, p + 1); atp(g, x, y, leeg < .5, 1.25); if (u > 0 && u < 1) Pf(g, x + u * 26, y - 10 - u * 46, 9); if (u > 0 && u < 1) doorzicht(g, 1 - u, () => g.bol(x + 10, 92, 24, 'rgba(255,150,40,.5)', null)); });
  [0, 1, 2, 3].forEach(i => { const q = Q[i], u = F(t, q, q + 1.7), x = 60 + i * 92, y = 262; g.vak(x - 36, y - 13, 56, 26, 8, '#a9c9ec', INK, 1.4); mid(g, 'creatine', x - 8, y + 5, 12); if (u < 1) { if (u <= 0) g.lijn([[x + 20, y], [x + 28, y]], INK, 3); Pf(g, meng(x + 34, x + 14, u), meng(y, 172, u), 11); } });
  if (o.mini) return; label(g, 'spiereiwitten', 60, 34); if (t < 4.6) label(g, 'creatinefosfaat', 100, 300); if (t > 5.4 && t < 13) label(g, 'fosfaat gaat naar ADP', 230, 218); if (t > 13.4) { label(g, 'creatine is nu leeg', 230, 304); }
}

/* ---------- 4. glycolyse ---------- */
function glycolyse(g, t, o) {
  vlak(g, PLASMA); const in1 = F(t, 2.2, 3.6), in2 = F(t, 3.6, 5), sp = F(t, 6, 7.8), nd = F(t, 8.6, 10.2), pi = F(t, 9, 10.6), af = [F(t, 11.8, 13.2), F(t, 13.6, 15)], X = 230, d = 27, cy = 150;
  const pos = i => { const s = i < 3 ? -1 : 1, x = X + (i - 2.5) * d, j = i % 3, nx = X + (j - 1) * d; return [meng(x, nx, sp), meng(cy, cy + s * 58, sp)]; };
  const P0 = [0, 1, 2, 3, 4, 5].map(pos); if (sp <= .02) g.lijn(P0, INK, 3); else [P0.slice(0, 3), P0.slice(3)].forEach(q => g.lijn(q, INK, 3));
  /* P 0 en 1: uit ATP; P 2 en 3: los fosfaat */ const kant = (r, s) => { const i = r * 3 + (s < 0 ? 0 : 2), q = pos(i); return [q[0] + s * 26, q[1]]; };
  const start = [meng(110, X - 2.5 * d - 26, in1), meng(60, cy, in1)], start2 = [meng(350, X + 2.5 * d + 26, in2), meng(60, cy, in2)];
  const naarATP = (q, r, w) => { const u = af[w], y = r ? cy + 100 : cy - 100, x = w ? 400 : 60; return u > 0 ? [meng(q[0], x - (w ? 34 : -34), F(u, 0, .7)), meng(q[1], y, F(u, 0, .7))] : q; };
  [[start, 0, in1, t > 2.2], [start2, 1, in2, t > 3.6]].forEach(([s, r, u]) => { const k = r ? kant(1, 1) : kant(0, -1), q = u < 1 ? s : k, w = r ? 1 : 0; const z = naarATP(q, r, w); if (af[w] < .98) { if (u >= 1 && af[w] <= 0) g.lijn([z, pos(r ? 5 : 0)], INK, 3); Pf(g, ...z, 11); } });
  [0, 1].forEach(r => { const w = r ? 0 : 1, k = kant(r, r ? -1 : 1), y0 = r ? 318 : 14, q = [meng(k[0] + (r ? -60 : 60), k[0], pi), meng(y0, k[1], pi)], z = naarATP(q, r, w); if (pi > 0 && af[w] < .98) doorzicht(g, F(pi, 0, .2), () => { if (pi >= 1 && af[w] <= 0) g.lijn([z, pos(r ? 3 : 2)], INK, 3); Pf(g, ...z, 11); }); });
  P0.forEach(p => C(g, ...p, 12)); if (t < 5.6) { atp(g, 78, 60, in1 < .15, 1.15); atp(g, 384, 60, in2 < .15, 1.15); }
  [0, 1].forEach(r => { const y = r ? cy + 58 : cy - 58, a = F(t, 7.6, 8.6), x = 330 - r * 200; if (a > 0) doorzicht(g, a, () => nad(g, meng(x + (r ? -60 : 60), x, nd), y + (r ? 34 : -34), nd > .8, 1.1)); const hu = F(t, 9.4, 10.2); if (hu > 0 && hu < 1) el(g, meng(X, x, hu), meng(y, y + (r ? 34 : -34), hu)); });
  if (t > 11) [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([r, w]) => doorzicht(g, F(t, 11, 11.8), () => atp(g, w ? 412 : 48, r ? cy + 100 : cy - 100, af[w] > .7, 1.15)));
  if (o.mini) return; if (t < 2.4) label(g, 'glucose: 6 C-atomen', 230, 196); if (t > 5 && t < 6.6) label(g, 'fructose-1,6-difosfaat', 230, 200); if (t > 7.8 && t < 9) label(g, 'twee keer 3 C', 230, 154); if (t > 2.6 && t < 5.4) label(g, 'kost 2 ATP', 230, 60); if (t > 13 && t < 16) label(g, 'levert 4 ATP', 230, 154); if (t > 16) { label(g, '2 pyrodruivenzuur', 230, 154); label(g, 'netto: 2 ATP en 2 NADH', 230, 316); }
}

/* ---------- 5/6. gisting ---------- */
function gisting(alcohol) {
  return (g, t, o) => {
    vlak(g, PLASMA); g.vak(14, 18, 116, 60, 12, '#dfe9f7', '#5f7fa8', 2); mid(g, 'glycolyse', 72, 54, 16); const B = t => (t % 15), u = B(t), komt = F(u, .4, 2.2), af = alcohol ? F(u, 3, 4.6) : 1, d0 = alcohol ? 5 : 3, over = F(u, d0 + .8, d0 + 2.2), terug = F(u, d0 + 3.2, d0 + 5.4), weg = F(u, d0 + 3.4, d0 + 5);
    g.pijl(132, 48, 206, 48, INK, 2.2); const cx = meng(150, 300, komt), cy = meng(48, 170, komt);
    /* C-keten */ if (alcohol) { const a = F(u, 3, 4.6); if (a > 0) { const kx = cx + 27 + a * 82, ky = cy - a * 128; doorzicht(g, 1 - F(u, 6.6, 8), () => co2(g, kx, ky, 1.1)); rij(g, cx - 13, cy, 2, 13); } else rij(g, cx, cy, 3, 13); } else rij(g, cx, cy, 3, 13);
    const nx = [meng(72, 236, F(u, 1.4, d0)), meng(104, 244, F(u, 1.4, d0))], nt = pad([[236, 244], [150, 286], [60, 230], [72, 104]], terug), vol = over < .5; const p = terug > 0 ? nt : nx; nad(g, ...p, vol, 1.25);
    [0, 1].forEach(i => { const q = [meng(p[0] + 26 + i * 15, cx - 6 + i * 22, over), meng(p[1] - 20, cy + 26, over)]; if (terug <= 0 && u > 1.4) H(g, ...(over > 0 ? q : [p[0] + 26 + i * 15, p[1] - 20])); else if (terug > 0) H(g, cx - 6 + i * 22, cy + 26); });
    doorzicht(g, weg * (1 - F(u, 14, 14.8)), () => boog(g, 104, 176, 96, 1.2, 4.3, KNADH, 3)); if (weg > .5) doorzicht(g, F(weg, .5, 1) * (1 - F(u, 14, 14.8)), () => [0, 1].forEach(i => atp(g, 176 + i * 58, 84, true, 1.05)));
    if (o.mini) return; if (u > 1.6 && u < d0) label(g, 'pyrodruivenzuur (3 C)', 330, 130); if (alcohol && u > 3.4 && u < 7) label(g, 'CO₂', 412, 70); if (alcohol && u > 4.8 && u < 6.4) label(g, 'ethanal (2 C)', 330, 130); if (u > d0 + 2.4) label(g, alcohol ? 'ethanol (2 C)' : 'melkzuur (3 C)', 330, 130); if (terug > .2) label(g, 'NAD⁺ gaat terug naar de glycolyse', 210, 316); if (weg > .8) label(g, 'glycolyse kan door', 206, 120);
  };
}

/* ---------- 7. melkzuur naar de lever ---------- */
function lever(g, t, o) {
  vlak(g, '#fff6f4'); g.vak(0, 60, 150, 220, 0, '#f4c7c2', null); g.vak(310, 60, 150, 220, 0, '#d9a48f', null); [[86, '#f8d9d5'], [238, '#f8d9d5']].forEach(([y, k]) => g.vak(130, y, 200, 44, 8, k, '#b8433a', 2)); mid(g, 'spiercel', 72, 50, 16); mid(g, 'levercel', 388, 50, 16);
  const m = F(t, 2, 5.2), at = F(t, 5.6, 8.4), gl = F(t, 9, 12.4), sp = F(t, .4, 1.6), a0 = 1 - F(t, 5.8, 7.6); if (sp < 1) doorzicht(g, 1 - sp, () => rij(g, 72, 170, 6, 10)); [0, 1].forEach(i => { const p = pad([[72, 150 + i * 44], [96, 108], [230, 104 + i * 10], [360, 108], [388, 144 + i * 46]], m); doorzicht(g, sp * a0, () => rij(g, p[0], p[1], 3, 10)); });
  for (let i = 0; i < 6; i++) { const x = 356 + (i % 3) * 40, y = 208 + Math.floor(i / 3) * 26, u = F(t, 5.6 + i * .4, 6.4 + i * .4); doorzicht(g, F(t, 4.6, 5.6) * (1 - F(t, 10, 11)), () => atp(g, x, y, u < .5, .84)); } if (at > .5) { const p = pad([[388, 168], [366, 250], [230, 260], [94, 256], [72, 220]], gl); doorzicht(g, F(at, .5, 1), () => rij(g, p[0], p[1], 6, 10)); }
  if (o.mini) return; if (t > 1.2 && t < 5) label(g, '2 melkzuur', 230, 78); if (t > 5.8 && t < 9.4) label(g, 'kost 6 ATP', 388, 300); if (t > 9.6) label(g, 'glucose', 230, 306); label(g, 'bloed', 230, 172);
}

/* ---------- 8. decarboxylering ---------- */
function decarb(g, t, o) {
  vlak(g, PLASMA, 0, 0, 90, 330); vlak(g, RUIMTE, 90, 0, 70, 330); vlak(g, MATRIX, 160, 0, 300, 330); [90, 160].forEach(x => { for (let y = 6; y < 330; y += 11) { g.bol(x - 9, y, 5, '#e9c46a', '#a87f2a', 1); g.bol(x + 9, y, 5, '#e9c46a', '#a87f2a', 1); } g.vak(x - 15, 128, 30, 18, 6, '#8cc4ec', INK, 1.4); g.vak(x - 15, 176, 30, 18, 6, '#8cc4ec', INK, 1.4); });
  const inn = F(t, .6, 5), c = F(t, 6, 7.6), n = F(t, 7.6, 9), k = F(t, 9.4, 11), weg = F(t, 12, 14), x = meng(-34, 290, inn) + weg * 76, y = 161; enzym(g, 290, 161, 74, 56, 'rgba(143,193,160,.55)', F(t, 3, 4.4) * (1 - F(t, 12.4, 13.4)));
  if (c > 0) { const p = [x + 25 + c * 60, y - c * 120]; rij(g, x - 12.5, y, 2, 12); co2(g, ...p, 1.05); } else rij(g, x, y, 3, 12);
  const nx = meng(200, 262, F(t, 6.4, 7.6)) - F(t, 9.4, 10.6) * 40, ny = meng(290, 236, F(t, 6.4, 7.6)) + F(t, 9.4, 10.6) * 40; nad(g, nx, ny, n > .8, 1.15); if (n > 0 && n < 1) el(g, meng(x - 6, nx, n), meng(y + 10, ny - 6, n)); pil(g, meng(400, x + 34, k), meng(270, y, k), 'CoA', '#7fb2dd', { s: 1.15 });
  if (o.mini) return; if (t < 4.6) { label(g, 'pyrodruivenzuur', 74, 232, meng(20, 160, inn), 178); label(g, 'transporteiwit', 236, 60, 164, 124); } label(g, 'buiten', 44, 22); label(g, 'matrix', 420, 316); if (t > 6.6 && t < 9) label(g, 'CO₂ gaat weg', 410, 96); if (t > 9 && t < 11) label(g, 'NADH', nx, ny + 34); if (t > 11.2) label(g, 'acetyl-CoA (2 C)', 330, 226);
}

/* ---------- 9. citroenzuurcyclus ---------- */
const CX = 224, CY = 172, CR = 96, hoek = a => [CX + Math.cos(a) * CR, CY + Math.sin(a) * CR * .98], AF = [[4.6, .02, 'co2', 1], [4.9, -.12, 'nadh', 1], [7.2, .85, 'co2', 2], [7.5, .7, 'nadh', 2], [9.6, 1.75, 'atp', 1], [11.4, 2.6, 'fadh', 1], [13.4, 3.6, 'nadh', 3]];
const tros = (g, x, y, n) => { const k = n === 2 ? [[-9, 0], [9, 0]] : n === 6 ? [[-18, -9], [0, -9], [18, -9], [-18, 9], [0, 9], [18, 9]] : n === 5 ? [[-18, -9], [0, -9], [18, -9], [-9, 9], [9, 9]] : [[-9, -9], [9, -9], [-9, 9], [9, 9]]; k.forEach(([a, b]) => C(g, x + a, y + b, 9.5)); };
function cyclus(g, t, o) {
  vlak(g, MATRIX); boog(g, CX, CY, CR, 0, TAU, '#f2cf8d', 22); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2, [x, y] = hoek(a), [x2, y2] = hoek(a + .1); g.lijn([[x + Math.cos(a) * 6 - (x2 - x) * .6, y + Math.sin(a) * 6 - (y2 - y) * .6], [x2, y2], [x - Math.cos(a) * 6 - (x2 - x) * .6, y - Math.sin(a) * 6 - (y2 - y) * .6]], '#c98a3c', 2.4); }
  const T0 = [[0, -2.1], [2.8, -2.1], [4.4, -.35], [7, .5], [9.4, 1.4], [11.2, 2.3], [13.2, 3.2], [15, 4.18]]; let i = T0.findLastIndex(q => t >= q[0]); i = Math.min(i, T0.length - 2); const a = meng(T0[i][1], T0[i + 1][1], F(t, T0[i][0] + (i ? .5 : 0), T0[i + 1][0])), [x, y] = hoek(a), n = t < 2.8 ? 4 : t < 4.8 ? 6 : t < 7.4 ? 5 : 4, bij = F(t, .8, 2.8);
  if (t < 2.8) { const q = [meng(40, x + 4, bij), meng(34, y - 22, bij)]; pil(g, q[0] + 36 + F(t, 2.2, 2.8) * 60, q[1] - F(t, 2.2, 2.8) * 30, 'CoA', '#7fb2dd'); tros(g, ...q, 2); } tros(g, x, y, n);
  AF.forEach(([tt, h, s]) => { const u = F(t, tt, tt + 1.6); if (u <= 0) return; const r = meng(CR, CR + (s === 'co2' ? 66 : 74), u), p = [CX + Math.cos(h) * r * 1.12, Math.min(308, CY + Math.sin(h) * r * .92)]; doorzicht(g, F(u, 0, .3), () => s === 'co2' ? co2(g, p[0], p[1] + 14, .85) : s === 'nadh' ? nad(g, p[0], p[1] - 12, true) : s === 'atp' ? atp(g, ...p, true, 1.05) : fad(g, ...p, true)); });
  mid(g, 'citroenzuur-', CX, CY - 4, 15); mid(g, 'cyclus', CX, CY + 14, 15); if (o.mini) return; if (t < 2.6) { label(g, 'acetyl-CoA', 60, 74); label(g, 'oxaalazijnzuur (4 C)', 130, 128); } if (t > 2.9 && t < 4.6) label(g, 'citroenzuur (6 C)', 330, 40); if (t > 5.4 && t < 7) label(g, '5 C over', 330, 316); if (t > 7.8 && t < 9.4) label(g, '4 C over', 130, 316); if (t > 14.6) label(g, 'opnieuw oxaalazijnzuur', 100, 24);
}

/* ---------- 10. de ademhalingsketen ---------- */
const MY = 128, KX = { 1: 62, 2: 122, 3: 208, 4: 306, s: 408 }, BAAN = [[0, 14, 262], [1.1, 40, 212], [1.5, 40, 212], [2.2, 62, 158], [3.4, 184, 150], [4, 208, 136], [4.2, 208, 116], [5.4, 292, 116], [6, 306, 170], [6.8, 318, 226]];
const ebaan = u => { if (u <= 0) return [14, 262]; let i = BAAN.findLastIndex(q => u >= q[0]); if (i >= BAAN.length - 1) return BAAN.at(-1).slice(1); const [a, x, y] = BAAN[i], [b, p, q] = BAAN[i + 1], f = F(u, a, b); return [meng(x, p, f), meng(y, q, f)]; };
const complex = (g, x, tx, half, kl = '#f29a6b') => { if (half) g.vak(x - 20, MY + 24, 40, 34, 14, '#e8b06a', INK, 1.6); else g.vak(x - 23, MY - 16, 46, 80, 14, kl, INK, 1.6); mid(g, tx, x, half ? MY + 46 : MY + 59, 14); };
/** Hele keten. o.stoor: verstoring (zie STOOR in model.js); o.syn: ATP-synthase doet mee. */
export function ketenbeeld(g, t, o = {}) {
  const st = o.stoor || 'geen', vast = st === 'o2' || st === 'gif', J = 9, dT = 2.5; vlak(g, RUIMTE, 0, 0, 460, MY); vlak(g, MATRIX, 0, MY + 44, 460, 330 - MY - 44); membraan(g, { x: 0, y: MY, w: 460, h: 44 });
  const kap = j => vast ? [5.9, 3.95, 2.1][j] ?? .95 : st === 'syn' ? (j < 3 ? 99 : [5.9, 3.95, 2.1][j - 3] ?? .95) : 99, U = j => Math.min(kap(j), t - .6 - j * dT);
  complex(g, KX[1], 'I'); complex(g, KX[2], 'II', true); complex(g, KX[3], 'III'); complex(g, KX[4], 'IV', false, st === 'gif' ? '#b9bec7' : '#f29a6b'); if (st === 'gif') { g.lijn([[KX[4] - 16, MY + 24], [KX[4] + 16, MY + 54]], '#b3261e', 5); g.lijn([[KX[4] + 16, MY + 24], [KX[4] - 16, MY + 54]], '#b3261e', 5); }
  /* ATP-synthase */ g.vak(KX.s - 17, MY - 8, 34, 60, 9, '#9bb7e0', INK, 1.6); g.vak(KX.s - 5, MY + 50, 10, 24, 2, '#7f97c4', INK, 1.3); ovaal(g, KX.s, MY + 92, 31, 23, st === 'syn' ? '#b9bec7' : '#9bb7e0', INK, 1.6); if (st === 'syn') { g.lijn([[KX.s - 14, MY - 20], [KX.s + 14, MY - 2]], '#b3261e', 5); g.lijn([[KX.s + 14, MY - 20], [KX.s - 14, MY - 2]], '#b3261e', 5); } if (st === 'lek') { g.vak(354, MY - 2, 16, 48, 3, '#fff', '#b3261e', 2); }
  /* protonen: gepompt bij complex 1, 3 en 4 */ let k = 0, door = 0; for (let j = 0; j < J; j++) [[1, 1.6], [3, 4], [4, 5.7]].forEach(([c, u0]) => { if (U(j) < u0) { k += 2; return; } const tp = .6 + j * dT + u0; for (let q = 0; q < 2; q++, k++) { const a = t - tp - q * .25; if (a <= 0) continue; const x0 = KX[c] + (q ? 9 : -9), slot = [30 + (k * 71) % 400, 22 + (k * 37) % 66], m = F(a, 0, .5), h = F(a, .5, 1.5), v = F(a, 1.5, 3), W = 4.2 + (k % 6) * .5, terug = o.syn && st !== 'syn' ? a - W : -1, gx = st === 'lek' ? 362 : KX.s, z = zweef(t, k, 4 * v);
      let p = [meng(x0, slot[0], v) + z[0], meng(meng(248, MY - 26, h), slot[1], v) + z[1]]; if (terug > 0) { const b = F(terug, 0, 1.4), c2 = F(terug, 1.4, 2.6); p = [meng(p[0], gx, b), meng(meng(p[1], MY - 18, b), MY + (st === 'lek' ? 96 : 128), c2)]; if (terug > 2.2) door++; } doorzicht(g, m * (1 - (terug > 0 ? F(terug, 2.4, 3.2) : 0)), () => deeltje(g, ...p, 'H', 9)); } });
  /* zuurstof en water */ const klaar = Array.from({ length: J }, (_, j) => U(j)).filter(u => u > 6.6).length; if (st !== 'o2') { const paar = Math.floor(klaar / 2), half = klaar % 2, tn = klaar ? .6 + (klaar - 1) * dT + 6.6 : 0, op = klaar && !half ? F(t, tn + .3, tn + 1.4) : 1; void paar; doorzicht(g, op, () => { if (!half) g.bol(312, 238, 10, KO, INK, 1.3); g.bol(328, 238, 10, KO, INK, 1.3); }); }
  for (let j = 0; j < klaar; j++) { const a = t - (.6 + j * dT + 6.6), p = [meng(318, 250 + (j * 53) % 90, F(a, 0, 2.4)), meng(238, 296 + (j % 2) * 12, F(a, 0, 2.4))]; doorzicht(g, 1 - F(a, 4, 5.4), () => water(g, ...p, 14)); }
  /* dragers en elektronen */ for (let j = J - 1; j >= 0; j--) { const u = U(j), vrij = t - .6 - j * dT; if (vrij < -1.2) continue; const wacht = kap(j) < 1 ? Math.min(3, j - (st === 'syn' ? 6 : 3)) : 0, [x, y] = ebaan(Math.max(0, u)), inN = u < 1.5, nx = inN ? x + (wacht ? 8 : 0) : meng(40, -40, F(u, 1.9, 3.2)), ny = inN ? y + wacht * 25 : meng(212, 262, F(u, 1.9, 3.2)); if (nx > -36) doorzicht(g, F(vrij, -1.2, -.2), () => nad(g, nx + 8, ny, u < 1.6, 1.05)); if (u >= 1.5 && u < 6.75) { if (u > 2.2 && u < 3.5) ovaal(g, x, y, 17, 11, '#b9a3e0', INK, 1.3); if (u > 4.1 && u < 5.5) ovaal(g, x, y, 17, 11, '#c96aa0', INK, 1.3); el(g, x, y, 5.2); } }
  /* ATP */ const nA = o.syn && st !== 'lek' ? Math.floor(door / 3) : 0; for (let i = 0; i < nA; i++) atp(g, 386 + (i % 2) * 48, 262 + Math.floor(i / 2) * 22, true, .9); return { klaar, nA };
}
function ademketen(g, t, o) {
  ketenbeeld(g, t, {}); if (o.mini) return; label(g, 'tussen de membranen', 380, 20); label(g, 'matrix', 440, 320); if (t > 1.6 && t < 3.4) label(g, 'elektronen', 130, 90, 72, 146); if (t > 3.2 && t < 5.6) label(g, 'H⁺ omhoog', 60, 96); if (t > 5.4 && t < 7.2) label(g, 'cytochroom c', 250, 88, 282, 108); if (t > 6.4 && t < 9) label(g, 'O₂', 356, 270); if (t > 9.2 && t < 13) label(g, 'water', 214, 284); if (t > 14) label(g, 'veel H⁺ hier', 230, 60);
}

/* ---------- 11. ATP-synthase ---------- */
function synthase(g, t, o) {
  vlak(g, RUIMTE, 0, 0, 460, 96); vlak(g, MATRIX, 0, 136, 460, 200); membraan(g, { x: 0, y: 92, w: 460, h: 48 }); const start = 2.4, w = t < start ? 0 : (t - start) * .72, X0 = 158; g.vak(X0 + 47, 84, 30, 64, 8, '#7f97c4', INK, 1.6); g.vak(X0 - 46, 84, 92, 64, 10, '#9bb7e0', INK, 1.8);
  for (let i = 0; i < 10; i++) { const h = i * TAU / 10 + w; if (Math.cos(h) > 0) { const x = X0 + Math.sin(h) * 44, b = 8 * Math.cos(h); g.vak(x - b, 88, 2 * b + .5, 56, Math.min(4, b), i % 2 ? '#c7d7f0' : '#b2c7ea', '#5d78ab', 1); } }
  /* H+: door het ene halve kanaal erin, een rondje mee, er onder uit */ for (let i = 0; i < 10; i++) { const q = t - start - i * 1.1, z = zweef(t, i, 4), wachtx = 34 + (i * 83) % 390, wachty = 22 + (i * 29) % 44; if (q < 0) { deeltje(g, wachtx + z[0], wachty + z[1], 'H', 10); continue; } const a = F(q, 0, 1.3), P = q < 1.3 ? [meng(wachtx + z[0], X0 + 40, a), meng(wachty + z[1], 104, a)] : q < 4 ? [X0 + 40 * Math.cos((q - 1.3) / 2.7 * Math.PI), 108 + 10 * Math.sin((q - 1.3) / 2.7 * Math.PI)] : [X0 - 40 - F(q, 4, 5.6) * 70, meng(108, 262, F(q, 4, 5.6))]; doorzicht(g, 1 - F(q, 5.4, 6.4), () => deeltje(g, ...P, 'H', 10)); }
  const nok = Math.cos(w * 1) * 9; g.vak(X0 - 7 + nok * .3, 146, 14, 56, 3, '#f0c36a', INK, 1.5); [[-34, '#8fc1a0'], [34, '#8fc1a0'], [0, '#a9d3b6']].forEach(([d, k]) => ovaal(g, X0 + d, 218, 34, 40, k, INK, 1.6)); ovaal(g, X0 + nok, 192, 11, 8, '#f0c36a', INK, 1.4); g.lijn([[X0 + 62, 148], [X0 + 84, 186], [X0 + 64, 214]], '#7f97c4', 7);
  /* bovenaanzicht van de kop */ const bx = 358, by = 226; g.bol(bx, by, 76, '#fff', '#7f97c4', 2); [0, 1, 2].forEach(i => { const h = i * TAU / 3 - Math.PI / 2, x = bx + Math.cos(h) * 40, y = by + Math.sin(h) * 40, f = ((w - i * TAU / 3) / TAU % 1 + 1) % 1; ovaal(g, x, y, 32, 32, f < .33 ? '#cfe8d6' : f < .66 ? '#8fc1a0' : '#e6f3ea', INK, 1.5); if (t < start) { doorzicht(g, .9, () => atp(g, x - 3, y, false, .82)); return; } if (f < .33) { atp(g, x - 5, y, false, .82); Pf(g, x + 18, y + 14, 7); } else if (f < .66) atp(g, x, y, true, .95); else { const v = (f - .66) / .34; doorzicht(g, 1 - v, () => atp(g, x + Math.cos(h) * v * 40, y + Math.sin(h) * v * 40, true, .95)); } });
  const wijs = w - Math.PI / 2 + 1.05; g.bol(bx, by, 12, '#f0c36a', INK, 1.4); g.lijn([[bx, by], [bx + Math.cos(wijs) * 17, by + Math.sin(wijs) * 17]], '#c4861a', 7);
  if (o.mini) return; if (t < 3) label(g, 'veel H⁺', 60, 78); if (t < 4.4) { label(g, 'rotor in het membraan', 360, 78, X0 + 30, 100); } if (t > 4.6 && t < 8) label(g, 'as draait mee', 44, 178, X0 - 8, 172); label(g, 'kop van boven gezien', 358, 322); if (t > 8.4) label(g, 'H⁺ in de matrix', 60, 300);
}

/* ---------- 12. geen zuurstof ---------- */
function vastlopen(g, t, o) {
  vlak(g, PLASMA); g.vak(24, 92, 412, 226, 60, '#f6d7a8', MEM, 4); g.vak(38, 106, 384, 198, 50, MATRIX, MEM, 3); const op = F(t, 5, 7), stil = 7.6, tt = Math.min(t, stil), traag = tt + (t > stil ? 0 : 0), w = traag * 1.1; g.vak(148, 14, 150, 44, 12, '#dfe9f7', '#5f7fa8', 2); mid(g, 'glycolyse', 223, 42, 16); boog(g, 128, 204, 52, 0, TAU, '#f2cf8d', 16);
  for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + w, x = 128 + Math.cos(a) * 52, y = 204 + Math.sin(a) * 52; g.bol(x, y, 7, '#c98a3c', INK, 1.2); } mid(g, 'cyclus', 128, 209, 14); g.vak(330, 140, 66, 128, 14, op > .6 ? '#c9ced6' : '#f29a6b', INK, 1.8); mid(g, 'keten', 363, 208, 15);
  const N = 6, r = [], fase = i => (tt * .13 + i / N) % 1; for (let i = 0; i < N; i++) { let f = fase(i); const v = f < .5, p = v ? pad([[186, 180], [250, 138], [326, 168]], f * 2) : pad([[326, 236], [250, 278], [186, 230]], f * 2 - 1); r.push([p, v, i]); } const rang = [...r].sort((a, b) => fase(b[2]) - fase(a[2])).map(x => x[2]); r.forEach(([p, v, i]) => { const s = F(t, stil, stil + 2.4), k = rang.indexOf(i), q = [244 + (k % 2) * 56, 156 + Math.floor(k / 2) * 46]; nad(g, meng(p[0], q[0], s), meng(p[1], q[1], s), v || s > .5, 1.02); });
  for (let i = 0; i < 5; i++) { const x = 408 + (i % 2) * 24, y = 40 + i * 16 + (t * 8) % 4 * 0; doorzicht(g, 1 - F(t, 3.6 + i * .5, 4.6 + i * .5), () => o2(g, x + zweef(t, i, 3)[0], y + zweef(t, i, 3)[1], .7)); }
  const nP = Math.floor(F(t, 9.6, 12.6) * 5); for (let i = 0; i < nP; i++) rij(g, 58 + (i % 2) * 58, 34 + Math.floor(i / 2) * 19, 3, 6.4); if (t > 13.4) doorzicht(g, F(t, 13.4, 14.4), () => { g.pijl(300, 34, 344, 34, '#b3261e', 3); mid(g, 'melkzuur', 384, 70, 15, '#b3261e'); });
  if (o.mini) return; if (t < 4) label(g, 'zuurstof', 366, 26); if (t > 5.4 && t < 9) label(g, 'geen O₂: keten staat stil', 330, 300); if (t > 9.4 && t < 13) label(g, 'alles is NADH, geen NAD⁺', 262, 300); if (t > 13.4) label(g, 'gisting maakt nog NAD⁺', 230, 82);
}

/* ---------- 13. vet ---------- */
function vet(g, t, o) {
  vlak(g, PLASMA); const los = F(t, 2, 4), gy = F(t, 4, 5.6), Y = i => 80 + i * 46, r = 8, d = 17; [0, 1, 2].forEach(i => { const dx = los * 26, weg = i === 1 ? 0 : F(t, 5.2, 6.6); if (i !== 1) doorzicht(g, 1 - weg, () => { if (los < .1) g.lijn([[70, Y(i)], [92, Y(i)]], INK, 3); keten(g, Array.from({ length: 12 }, (_, k) => [98 + dx + k * d, Y(i) + (k % 2 ? -5 : 5)]), r); }); }); doorzicht(g, 1 - F(t, 7.6, 8.6), () => { const q = gy; keten(g, [0, 1, 2].map(i => [meng(70, 66, q), meng(Y(i), 20 + i * 19, q)]), 9); }); if (los < .1) g.lijn([[70, Y(1)], [92, Y(1)]], INK, 3);
  const mv = F(t, 5.6, 7), y1 = meng(Y(1), 110, mv), x1 = 98 + los * 26 - mv * 60, kn = i => 8 + i * 1.7; for (let p = 0; p < 6; p++) { const s = 5 - p, u = p < 5 ? F(t, kn(p), kn(p) + 1.5) : F(t, kn(4), kn(4) + 1.5), a = [x1 + s * 2 * d, y1 + 5], b = [x1 + s * 2 * d + d, y1 - 5], tx = 60 + p * 68, ty = 226, m = [a, b].map((q, i) => [meng(q[0], tx - 8 + i * 17, u), meng(q[1], ty, u)]); if (s > 0 && u <= 0) g.lijn([[a[0] - d, a[1] - 10], a], INK, 3); keten(g, m, r); if (u > .4) doorzicht(g, F(u, .4, 1), () => pil(g, tx, ty + 26, 'CoA', '#7fb2dd', { s: .95 })); if (p < 5) { const v = F(t, kn(p) + .4, kn(p) + 1.4); if (v > 0) doorzicht(g, v, () => { nad(g, 330 + (p % 2) * 58, 38 + Math.floor(p / 2) * 24, true, .86); fad(g, 212 + (p % 2) * 54, 38 + Math.floor(p / 2) * 24, true, .86); }); if (u > 0 && u < .5) mid(g, '✂', (a[0] + a[0] - d) / 2, y1 - 18, 22); } }
  if (o.mini) return; if (t < 2) { label(g, 'glycerol', 48, 214, 68, 180); label(g, 'drie vetzuren', 230, 220); } if (t > 4.4 && t < 7) label(g, 'glycerol naar de glycolyse', 190, 30); if (t > 5.8 && t < 8) label(g, 'één vetzuur (12 C)', 180, 150); if (t > 9.6) label(g, 'acetyl-CoA: naar de citroenzuurcyclus', 230, 300);
}

/* ---------- 14. eiwit ---------- */
const KN = '#3f7fd6';
function eiwit(g, t, o) {
  vlak(g, PLASMA); const lk = F(t, 1.4, 3), af = F(t, 4.6, 6.4), ur = F(t, 7.4, 9.4), ing = F(t, 10, 12.4); const K = ['#5aa552', '#e2703a', '#7a5fc0', '#3f8fc4', '#d6a21a']; doorzicht(g, 1 - F(t, 3.6, 4.6), () => { const P = K.map((_, i) => [70 + i * 44 + (i - 2) * lk * 26, 46 + lk * ((i % 2) * 22 - 8)]); if (lk < .1) g.lijn(P, INK, 3); P.forEach((p, i) => g.bol(...p, 17, K[i], INK, 1.5)); });
  if (ur > 0) doorzicht(g, F(ur, .6, 1), () => { g.lijn([[314, 176], [340, 160], [366, 176]], INK, 3); g.lijn([[340, 160], [340, 134]], INK, 3); });
  const a = F(t, 3, 4.4), x = 150, y = 160; doorzicht(g, a, () => { const p = [meng(x, 110, ing), meng(y, 264, ing)]; rij(g, ...p, 3, 13); [0, 1].forEach(i => { const q = i ? F(t, 5.4, 6.8) : af, zx = meng(x, 330 + (i ? 28 : -28), q), zy = meng(y - 30, 150, q); if (i && t < 5) return; doorzicht(g, i ? F(t, 5, 5.6) : 1, () => { if (ur < 1 || true) { g.bol(meng(zx, 340 + (i ? 26 : -26), ur), meng(zy, 176, ur), 13, KN, INK, 1.5); mid(g, 'N', meng(zx, 340 + (i ? 26 : -26), ur), meng(zy, 176, ur) + 5, 13, '#fff'); } }); if (!i && af <= 0) g.lijn([[x, y - 14], [x, y - 18]], INK, 3); }); });
  if (ur > 0) { doorzicht(g, ur, () => { C(g, 340, meng(230, 158, ur), 13); g.bol(340, meng(256, 130, ur), 11, KO, INK, 1.4); }); } g.vak(12, 286, 196, 32, 10, '#dfe9f7', '#5f7fa8', 2); mid(g, 'dissimilatie in mitochondrium', 110, 307, 12);
  if (o.mini) return; if (t < 1.8) label(g, 'eiwit: keten van aminozuren', 170, 98); if (t > 3.6 && t < 5) label(g, 'één aminozuur', 150, 206); if (t > 5.4 && t < 7.4) label(g, 'NH₂-groep eraf', 330, 116); if (t > 9.2) label(g, 'ureum: via de nieren weg', 340, 214); if (t > 10.4) label(g, 'pyrodruivenzuur', 110, 234);
}

export const DISSIM = {
  overzicht: { l: 16, naam: 'de hele route', s: [[0, 'Glucose splitst in het grondplasma in twee kleinere moleculen. Dat levert 2 ATP.'], [4.8, 'Die gaan een mitochondrium in. Daar verdwijnt alle koolstof als CO₂.'], [9.6, 'Zuurstof neemt aan het eind elektronen en H⁺ op. Er ontstaat water en veel ATP.']], teken: overzicht },
  werk: { l: 16, naam: 'ATP doet werk', s: [[0, 'Een pomp bindt drie ionen. ATP komt eraan.'], [4.4, 'ATP geeft één fosfaatgroep aan de pomp. Er blijft ADP over.'], [6, 'Daardoor verandert de pomp van vorm. De ionen gaan naar buiten.'], [9, 'De fosfaatgroep laat los. De pomp klapt terug.'], [10.8, 'Dissimilatie levert de energie om van ADP en fosfaat weer ATP te maken.']], teken: werk },
  accu: { l: 16, naam: 'fosfaataccu in een spier', s: [[0, 'Een spier trekt samen. In een paar seconden is het ATP op.'], [4.8, 'Creatinefosfaat geeft zijn fosfaatgroep aan ADP. Er is meteen weer ATP.'], [13.2, 'Ook deze voorraad is snel op. Dan moet dissimilatie het overnemen.']], teken: accu },
  glycolyse: { l: 19, naam: 'glycolyse in het grondplasma', s: [[0, 'Glucose heeft zes C-atomen.'], [2.2, 'Eerst kost het energie: twee ATP geven een fosfaatgroep.'], [5.8, 'De keten breekt in twee stukken met elk drie C-atomen.'], [8.4, 'NAD⁺ neemt elektronen en H⁺ op. Aan elk stuk komt nog een fosfaat.'], [11.4, 'Vier fosfaatgroepen gaan naar ADP. Dat geeft vier ATP.'], [16, 'Netto over: 2 ATP, 2 NADH en 2 pyrodruivenzuur.']], teken: glycolyse },
  melkzuur: { l: 15, naam: 'melkzuurgisting', s: [[0, 'Zonder zuurstof kan NADH zijn elektronen niet kwijt in het mitochondrium.'], [3.4, 'NADH geeft elektronen en H⁺ aan pyrodruivenzuur. Dat wordt melkzuur.'], [6, 'Nu is er weer NAD⁺. De glycolyse kan doorgaan en levert steeds 2 ATP.']], teken: gisting(false) },
  alcohol: { l: 15, naam: 'alcoholische gisting', s: [[0, 'Gistcellen maken ook eerst pyrodruivenzuur.'], [2.8, 'Een enzym haalt er CO₂ af. Er blijft ethanal over, met twee C-atomen.'], [5.6, 'NADH geeft elektronen en H⁺ aan ethanal. Dat wordt ethanol.'], [8, 'Er is weer NAD⁺ voor de glycolyse.']], teken: gisting(true) },
  lever: { l: 14, naam: 'melkzuur wordt weer glucose', s: [[0, 'Een spiercel maakt melkzuur en geeft het af aan het bloed.'], [5.4, 'Een levercel maakt er weer glucose van. Dat kost 6 ATP.'], [9, 'De glucose gaat terug naar het bloed.']], teken: lever },
  decarb: { l: 15, naam: 'decarboxylering', s: [[0, 'Pyrodruivenzuur gaat door beide membranen naar de matrix.'], [5.4, 'Een enzymcomplex splitst CO₂ af. Er blijven twee C-atomen over.'], [7.6, 'NAD⁺ neemt elektronen en H⁺ op en wordt NADH.'], [9.2, 'Co-enzym A bindt aan het C2-stuk. Dat heet nu acetyl-CoA.']], teken: decarb },
  cyclus: { l: 17, naam: 'citroenzuurcyclus', s: [[0, 'Acetyl-CoA geeft zijn twee C-atomen aan een stof met vier C-atomen.'], [2.8, 'Zo ontstaat citroenzuur, met zes C-atomen.'], [4.4, 'Twee keer splitst CO₂ af. Twee keer ontstaat ook NADH.'], [9.2, 'Daarna ontstaan nog één ATP, één FADH₂ en één NADH.'], [14.8, 'De beginstof is terug. De volgende ronde kan beginnen.']], teken: cyclus },
  keten: { l: 20, naam: 'ademhalingsketen in het binnenmembraan', s: [[0, 'NADH geeft twee elektronen aan eiwitcomplex I.'], [3, 'De elektronen gaan van complex naar complex. Elke stap levert energie.'], [5.2, 'Complex I, III en IV gebruiken die energie om H⁺ naar buiten te pompen.'], [7, 'Zuurstof neemt aan het eind de elektronen op. Met H⁺ wordt dat water.'], [12, 'Buiten zit nu veel meer H⁺ dan in de matrix.']], teken: ademketen },
  synthase: { l: 17, naam: 'ATP-synthase', s: [[0, 'Boven het membraan is de concentratie H⁺ hoog.'], [2.6, 'H⁺ stroomt door het eiwit naar de matrix. Daardoor draait de rotor.'], [6, 'De as draait mee en verandert steeds de vorm van de kop.'], [9.4, 'Die vormverandering maakt ATP uit ADP en fosfaat en laat het los.']], teken: synthase },
  vastlopen: { l: 17, naam: 'als de zuurstof opraakt', s: [[0, 'NADH brengt elektronen naar de keten. NAD⁺ gaat leeg terug.'], [5, 'De zuurstof raakt op. De keten kan zijn elektronen niet meer kwijt.'], [8.4, 'Al het NAD⁺ is nu NADH. Zonder NAD⁺ stopt ook de citroenzuurcyclus.'], [13.2, 'Alleen gisting maakt nog NAD⁺. Zo blijft de glycolyse draaien.']], teken: vastlopen },
  vet: { l: 19, naam: 'vet als brandstof', s: [[0, 'Een vetmolecuul bestaat uit glycerol en drie vetzuren.'], [2, 'Enzymen knippen het vet los. Glycerol gaat naar de glycolyse.'], [7.4, 'Van een vetzuur gaan steeds twee C-atomen af. Elke knip levert NADH en FADH₂.'], [15.4, 'Elk stukje wordt acetyl-CoA en gaat de citroenzuurcyclus in.']], teken: vet },
  eiwit: { l: 15, naam: 'eiwit als brandstof', s: [[0, 'Enzymen knippen een eiwit in aminozuren.'], [4.4, 'De NH₂-groep moet eraf. Die is niet bruikbaar als brandstof.'], [7.2, 'Levercellen maken er ureum van. De nieren verwijderen dat.'], [9.8, 'De rest wordt bijvoorbeeld pyrodruivenzuur en gaat de gewone route in.']], teken: eiwit }
};
void klem; void rond;
