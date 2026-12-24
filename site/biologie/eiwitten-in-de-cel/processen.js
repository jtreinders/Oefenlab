/* Eiwitten in de cel – wat gebeurt er echt? Bewegende beelden voor ../processen.js (vlak 460 × 330).
   Schematisch, niet op schaal en vertraagd. */
import { klem, F, meng, INK, TAU, ovaal, vlak, label, zweef, doorzicht, pad, rond } from '../tekenhulp.js';
import { AZK } from '../dna-naar-eiwit/processen.js';

export const PLASMA = '#fdf8ee', LUMEN = '#e6effa', WATER = '#eef6fc', HF = '#e9a23b', HL = '#5a9bd6', KET = '#3f8f7a', LAB = '#c2352b', LBL = '#f08a24', SHM = '#8a5cc0', UBI = '#e07bb0', ENZ = '#8fc1a0', RIB = '#8fb8d6', RIBK = '#b7d3e6';
const KL = Object.values(AZK), mid = (g, tx, x, y, s = 13, k) => g.tekst(tx, x, y, { uitlijn: 'center', grootte: s, kleur: k });
const vorm = (g, P, vul, rand = INK, dik = 1.8) => { const c = g.ctx; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dik; c.stroke(); } };
/** Membraan langs een lijn. */
export const wand = (g, P, d = 10) => { g.lijn(P, '#c99a3c', d); g.lijn(P, '#fff1c4', d * .5); };
const cirkel = (x, y, a, b = a, van = 0, tot = TAU, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const h = van + (tot - van) * i / n; return [x + Math.cos(h) * a, y + Math.sin(h) * b]; });
const stippel = (g, a, b, kl = LAB, d = 2) => g.lijn([a, b], kl, d, [4, 4]);
/* Vaste kluwen (gevouwen eiwit) en een losse keten van 14 punten. */
const KLU = [[-15, 9], [-19, -5], [-8, -16], [-3, -4], [-10, 5], [1, 13], [5, 1], [3, -12], [14, -16], [19, -4], [10, 4], [18, 13], [8, 18], [-5, 20]], FOUT = [[-30, 4], [-24, -12], [-14, 6], [-8, -14], [-2, 8], [2, -10], [4, 14], [10, -4], [15, 12], [20, -13], [24, 6], [29, -8], [22, 18], [30, 22]];
export const vouwpunten = (x, y, u, o = {}) => KLU.map((p, i) => { const q = o.fout ? FOUT[i] : [(i - 6.5) * (o.los || 11), Math.sin(i * 1.1 + (o.t || 0) * 1.4) * 7], s = o.s || 1; return [x + meng(q[0], p[0], u) * s, y + meng(q[1], p[1], u) * s]; });
export const keten = (g, P, kl = KET, d = 8) => { const L = rond(P); g.lijn(L, INK, d); g.lijn(L, kl, d - 3); };
export const eiwit = (g, x, y, u = 1, o = {}) => keten(g, vouwpunten(x, y, u, o), o.kl || KET, (o.d || 8) * Math.min(1, o.s || 1));
const enzym = (g, x, y, r, kl = ENZ, al = 1, h = 0) => doorzicht(g, al, () => { vorm(g, [[x, y], ...cirkel(x, y, r, r, h + .5, h + TAU - .5)], kl); });
const pil = (g, tx, x, y, kl = '#f0b41e', al = 1) => doorzicht(g, al, () => { const b = tx.length * 5 + 6; g.vak(x - b, y - 10, b * 2, 20, 10, kl, INK, 1.2); mid(g, tx, x, y + 5, 12); });

/* ---------- 1. vier niveaus van bouw ---------- */
const LIN = i => [22 + i * 22, 165 + (i % 2 ? 4 : -4)], SEC = i => i < 10 ? [40 + i * 15, 165 + Math.sin(i * 1.75) * 27] : i < 15 ? [236 + (i - 10) * 42, 134 + (i % 2 ? 5 : -5)] : [236 + (19 - i) * 42, 196 + (i % 2 ? 5 : -5)], TER = i => i < 10 ? [158 + i * 14, 112 + Math.sin(i * 1.75) * 24] : i < 15 ? [298 - (i - 10) * 34, 172 + (i % 2 ? 5 : -5)] : [162 + (i - 15) * 34, 218 + (i % 2 ? 5 : -5)];
const VIER = [[178, 100], [286, 100], [178, 214], [286, 214]];
function structuren(g, t, o) {
  vlak(g, '#f7f9fc'); const a = F(t, 4, 7), b = F(t, 9, 12), q = F(t, 13.6, 16), s = meng(1, .66, q), P = Array.from({ length: 20 }, (_, i) => { const p = LIN(i), e = SEC(i), f = TER(i); return [meng(meng(p[0], e[0], a), f[0], b), meng(meng(p[1], e[1], a), f[1], b)]; });
  const teken = (dx, dy, al, s2, kl) => doorzicht(g, al, () => { const R = P.map(([x, y]) => [230 + (x - 230) * s2 + dx, 165 + (y - 165) * s2 + dy]); if (a > .9) { doorzicht(g, F(t, 6.6, 7.6), () => { for (let i = 0; i < 6; i++) stippel(g, R[i], R[i + 4]); for (let k = 0; k < 5; k++) stippel(g, R[10 + k], R[19 - k]); }); } g.lijn(R, INK, 5 * s2); R.forEach((p, i) => g.bol(...p, 9.5 * s2, kl || KL[(i * 7) % 20], INK, 1.2)); });
  if (q <= 0) teken(0, 0, 1, 1); else VIER.forEach(([x, y], k) => { const v = k ? F(t, 13.8 + k * .35, 15.8 + k * .35) : 1, dx = x - 230, dy = y - 165; if (k) teken(dx * (1 + (1 - v) * .9), dy * (1 + (1 - v) * .9), v, .66, k % 3 ? '#8fb8e6' : '#e79a92'); else { teken(dx * q, dy * q, 1, s); doorzicht(g, F(t, 16, 17), () => teken(dx, dy, 1, .66, '#e79a92')); } });
  if (o.mini) return; if (t < 3.8) { label(g, 'aminozuur', 90, 110, LIN(3)[0], 152); label(g, 'peptidebinding', 300, 220, 253, 172); } if (t > 7.4 && t < 9) { label(g, 'alfahelix', 106, 100); label(g, 'bètaplaat', 320, 100); label(g, 'waterstofbrug', 380, 250, 362, 172); } if (t > 12 && t < 13.6) label(g, 'één keten, opgevouwen', 230, 280); if (t > 17) label(g, 'vier ketens samen', 230, 306);
}

/* ---------- 2. vouwen in water ---------- */
const HP = 'HPHHPPHPHPPHHPHP', water = (g, x, y, h) => { g.bol(x, y, 5, '#e8343c', INK, .8); [-.6, .6].forEach(d => g.bol(x + Math.cos(h + d) * 6.5, y + Math.sin(h + d) * 6.5, 2.8, '#fff', INK, .8)); };
function vouwen(g, t, o) {
  vlak(g, WATER); const u = F(t, 4, 9.6), n = 16; for (let i = 0; i < 34; i++) { const h = i * 2.4, bx = 20 + (i % 9) * 53, by = 26 + Math.floor(i / 9) * 88 + (i % 2) * 24, [zx, zy] = zweef(t, i, 6); let x = bx + zx, y = by + zy; const d = Math.hypot(x - 230, y - 165), w = Math.max(0, 104 - d) * u; if (d > 1) { x += (x - 230) / d * w; y += (y - 165) / d * w; } const e = (1 - u) * Math.max(0, 26 - Math.abs(y - 165)); y += y > 165 ? e : -e; water(g, x, y, h + t * .3); }
  const P = Array.from({ length: n }, (_, i) => { const a = i / n * TAU - 2.2, r = HP[i] === 'H' ? 25 : 63, [zx, zy] = zweef(t, i, 3); return [meng(28 + i * 27, 230 + Math.cos(a) * r, u) + zx, meng(165 + Math.sin(i * .8) * 10, 165 + Math.sin(a) * r, u) + zy]; });
  g.lijn(rond(P), INK, 6); P.forEach((p, i) => g.bol(...p, 12, HP[i] === 'H' ? HF : HL, INK, 1.5)); if (o.mini) return;
  if (t < 4) { label(g, 'waterafstotend', 96, 70, P[2][0], P[2][1] - 12); label(g, 'houdt van water', 300, 262, P[10][0], P[10][1] + 12); } if (t > 5.4 && t < 9) label(g, 'waterafstotende delen bij elkaar', 230, 40); if (t > 10) { label(g, 'kern zonder water', 70, 120, 214, 160); label(g, 'buitenkant', 392, 236, 286, 190); }
}

/* ---------- 3. bindingen die de vorm vasthouden ---------- */
function bindingen(g, t, o) {
  vlak(g, '#f7f9fc'); const X = [70, 170, 270, 366], T = [1, 4.6, 8.2, 11.8], d = i => F(t, T[i], T[i] + 1.8), yb = x => { let s = 0; X.forEach((q, i) => { s += d(i) * Math.exp(-(((x - q) / 60) ** 2)); }); return Math.min(1, s) * 40; };
  const B = Array.from({ length: 40 }, (_, i) => [8 + i * 10.4, 68 + yb(8 + i * 10.4)]), O = B.map(([x, y]) => [x, 330 - y]); g.lijn([...B, [440, 90], [452, 165], [440, 240], ...O.reverse()], INK, 13); g.lijn([...B, [440, 90], [452, 165], [440, 240], ...O], KET, 9);
  const zij = (i, a, b, ka, kb) => { const y = 68 + yb(X[i]), q = 30, x = X[i]; [[y, y + q, a, ka], [330 - y, 330 - y - q, b, kb]].forEach(([p, e, tx, k]) => { g.lijn([[x, p], [x, e]], INK, 4); g.bol(x, e, 17, k, INK, 1.6); mid(g, tx, x, e + 5, 14, '#fff'); }); return [y + q + 17, 330 - y - q - 17]; };
  { const [a, b] = zij(0, 'S', 'S', '#c9a100', '#c9a100'), v = F(t, 2.4, 3.2), w = F(t, 2.6, 4.2); [[1, a - 22], [-1, b + 22]].forEach(([r, y], k) => { const [zx, zy] = zweef(t, k, 2); doorzicht(g, 1 - F(t, 3.8, 4.4), () => { g.bol(meng(X[0] + 22, X[0] + 36 + k * 16, w) + zx * w, meng(y, 165 + r * -4, w) + zy * w, 8, '#fff', INK, 1.3); }); }); doorzicht(g, v, () => g.lijn([[X[0], a], [X[0], b]], '#c9a100', 7)); }
  { const [a, b] = zij(1, '+', '−', '#c2352b', '#1d5fb8'); doorzicht(g, F(t, 6.2, 7), () => stippel(g, [X[1], a + 1], [X[1], b - 1], '#6d28d9', 4)); }
  { const [a, b] = zij(2, 'OH', 'O', '#5c7f99', '#c94f4f'); doorzicht(g, F(t, 9.8, 10.6), () => stippel(g, [X[2], a + 1], [X[2], b - 1], LAB, 3)); }
  { const [a, b] = zij(3, 'CH₃', 'CH₃', HF, HF); doorzicht(g, F(t, 13.4, 14.2) * .5, () => ovaal(g, X[3], (a + b) / 2, 30, (b - a) / 2 + 26, '#ffe9a8', null)); zij(3, 'CH₃', 'CH₃', HF, HF); }
  if (o.mini) return; if (t > 3) label(g, 'zwavelbrug', 70, 40); if (t > 6.6) label(g, 'ionbinding', 170, 300); if (t > 10.2) label(g, 'waterstofbrug', 270, 40); if (t > 13.8) label(g, 'vanderwaals', 366, 300);
}

/* ---------- 4. denatureren ---------- */
const DEN = [[96, 90], [232, 110], [330, 80], [130, 226], [262, 240], [352, 210]];
const NET = [[150, 110], [245, 130], [300, 95], [150, 190], [225, 215], [300, 200]];
function denatureren(g, t, o) {
  const T = meng(20, 85, F(t, 2.4, 9)), los = F(t, 6, 10), net = F(t, 10, 13); vlak(g, '#fbf6e4'); doorzicht(g, net * .9, () => vlak(g, '#ffffff', 0, 0, 420)); const am = 1 + (T - 20) / 65 * 5, alle = DEN.map(([x, y], k) => { const [zx, zy] = zweef(t * 5, k, am * .8); return vouwpunten(meng(x, NET[k][0], net) + zx, meng(y, NET[k][1], net) + zy, 1 - los * .92, { t, los: 11, s: 1.35 - los * .35 }).map(([a, b], i) => { const h = (k % 2 ? 1 : -1) * .5 * los + k * .3 * los, mx = meng(x, NET[k][0], net), my = meng(y, NET[k][1], net), dx = a - mx, dy = b - my; return [mx + dx * Math.cos(h) - dy * Math.sin(h) + Math.sin(t * 17 + i * 2 + k) * am * .35, my + dx * Math.sin(h) + dy * Math.cos(h) + Math.cos(t * 15 + i * 3 + k) * am * .35]; }); });
  alle.forEach(P => { doorzicht(g, 1 - F(t, 5, 6.6), () => { [[0, 4], [1, 2], [6, 10], [7, 8], [5, 12]].forEach(([a, b]) => stippel(g, P[a], P[b])); }); keten(g, P); }); doorzicht(g, net, () => { for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) { let n = 0; for (let i = a % 3; i < 14 && n < 2; i += 3) for (let j = 1; j < 14 && n < 2; j += 3) if (Math.hypot(alle[a][i][0] - alle[b][j][0], alle[a][i][1] - alle[b][j][1]) < 44) { stippel(g, alle[a][i], alle[b][j], LAB, 2.4); n++; } } });
  g.vak(428, 60, 16, 190, 8, '#fff', INK, 1.6); const h = (T - 10) / 80 * 176; g.vak(431, 246 - h, 10, h + 6, 5, '#c2352b', null); g.bol(436, 262, 15, '#c2352b', INK, 1.6); mid(g, `${Math.round(T)}°`, 434, 48, 14); if (o.mini) return;
  if (t < 4.6) label(g, 'waterstofbruggen', 190, 34, 238, 98); if (t > 7 && t < 10) label(g, 'de vorm gaat verloren', 210, 34); if (t > 12.6) label(g, 'een vast netwerk', 210, 34);
}

/* ---------- 5. chaperonne ---------- */
function chaperonne(g, t, o) {
  vlak(g, PLASMA); const inn = F(t, 1.6, 4), dicht = F(t, 4.4, 5.6), vouw = F(t, 6.4, 9.6), open = F(t, 10.6, 11.8), px = meng(meng(96, 230, F(t, 1, 2.6)), 372, F(t, 12.6, 14.4)), py = meng(meng(56, 214, inn), 66, F(t, 11.8, 13.4));
  g.vak(160, 134, 140, 164, 22, '#dcebf8', null); doorzicht(g, vouw * (1 - open) * .6, () => g.vak(182, 156, 96, 124, 16, '#fff2b8', null)); if (t > 1) eiwit(g, px, py, vouw, { fout: 1, s: 1.2 }); else eiwit(g, 96, 56, 0, { fout: 1, s: 1.2 });
  [[-1, 178], [1, 282]].forEach(([r, x]) => { for (let k = 0; k < 3; k++) { ovaal(g, x + r * (k === 1 ? 4 : 0), 166 + k * 50, 25, 27, k % 2 ? '#7fb089' : ENZ, INK, 1.8); } }); g.vak(172, 286, 116, 22, 10, '#7fb089', INK, 1.8);
  const ky = meng(meng(60, 122, dicht), 40, open), kx = meng(330, 230, dicht) + open * -110; doorzicht(g, F(t, 0, .5), () => vorm(g, [...cirkel(kx, ky, 58, 34, Math.PI, TAU, 20), [kx + 58, ky + 12], [kx - 58, ky + 12]], '#d98a7a')); [0, 1].forEach(i => { const x = i ? 326 : 134, k = F(t, 4.6, 5.4), w = F(t, 9.8, 10.8); pil(g, w > .5 ? 'ADP' : 'ATP', meng(i ? 420 : 40, x, k) + (i ? 1 : -1) * w * 60, 216, w > .5 ? '#dfe4ea' : '#f0b41e', k * (1 - F(t, 11.4, 12.4))); });
  if (o.mini) return; if (t < 2.4) label(g, 'verkeerd gevouwen', 100, 108); label(g, 'chaperonne', 62, 280, 156, 262); if (t > 5.4 && t < 10) label(g, 'deksel', 360, 62, 280, 104); if (t > 7 && t < 10.4) label(g, 'eigen ruimte om te vouwen', 230, 322); if (t > 13.8) label(g, 'goed gevouwen', 372, 118);
}

/* ---------- 6. klonteren ---------- */
const PLAT = i => [((i % 7) - 3) * 9 * (i < 7 ? 1 : -1), (i < 7 ? -7 : 7) + (i % 2 ? 2.5 : -2.5)];
function klonteren(g, t, o) {
  vlak(g, PLASMA); const n = 6, y0 = i => 268 - i * 34, T = [0, 3.4, 5.8, 7.9, 9.8, 11.5], A = [[96, 60], [330, 60], [392, 140], [70, 150], [388, 236], [78, 246]];
  for (let k = 0; k < n; k++) { const komt = k ? F(t, T[k] - 1.8, T[k]) : 1, om = k ? F(t, T[k] - .3, T[k] + 1) : 1, [zx, zy] = zweef(t, k, 5 * (1 - komt)), x = k ? meng(A[k][0], 230, komt) + zx : 230, y = k ? meng(A[k][1], y0(k), komt) + zy : 268, P = KLU.map((p, i) => { const q = PLAT(i); return [x + meng(p[0], q[0] * 1.5, om), y + meng(p[1], q[1], om)]; }); keten(g, P, om > .5 ? '#c2562b' : KET); if (k && om >= 1) for (let j = -2; j <= 2; j++) stippel(g, [230 + j * 17, y + 11], [230 + j * 17, y + 24]); }
  if (o.mini) return; if (t < 3) { label(g, 'verkeerde vorm', 350, 292, 284, 272); label(g, 'normale vorm', 100, 84, 74, 130); } if (t > 3.6 && t < 6) label(g, 'verandert mee', 352, 190, 280, 230); if (t > 12.6) label(g, 'een lange, stugge draad', 230, 60);
}

/* ---------- 7. adreslabel ---------- */
const RX = 220, MY = 196;
function ribo(g, x, y, a = 1, uit = 0) { doorzicht(g, a, () => { ovaal(g, x, y - 26 - uit * 40, 40, 15, RIBK, INK, 1.6); ovaal(g, x, y + 8 + uit * 6, 46, 27, RIB, INK, 1.8); }); }
function adreslabel(g, t, o) {
  vlak(g, PLASMA); vlak(g, LUMEN, 0, MY + 6, 460, 130); const dok = F(t, 5.4, 7.8), rx = meng(130, RX, dok), ry = meng(92, 146, dok), poort = F(t, 8.8, 9.8) * (1 - F(t, 16.6, 17.6)), kl = F(t, .4, 2.4), gr = F(t, 10, 15.4), weg = F(t, 15.8, 17.6), knip = F(t, 12.4, 13.2);
  const mr = Array.from({ length: 24 }, (_, i) => [rx - 120 + i * 11 + (gr - .5) * -30, ry - 13 + Math.sin(i * .7) * 5]); doorzicht(g, 1 - weg * .6, () => g.lijn(mr, LAB, 4));
  wand(g, [[0, MY], [RX - 9 - poort * 7, MY]], 14); wand(g, [[RX + 9 + poort * 7, MY], [460, MY]], 14); [-1, 1].forEach(s => g.vak(RX + (s < 0 ? -25 - poort * 6 : 5 + poort * 6), MY - 17, 20, 34, 6, '#8cc4ec', INK, 1.5)); g.vak(256, MY - 20, 26, 32, 6, '#c9b2e6', INK, 1.6);
  const uit = F(t, 9.4, 10.4), len = gr * 13, yk = ry + 34; if (weg < 1 && gr > 0) { const P = Array.from({ length: Math.max(2, Math.round(len) + 2) }, (_, i) => { const d = i / 13; return [RX + Math.sin(i * .9 + t) * 10 * klem(i / 4) + i * i * .55 * (i > 5 ? 1 : 1), Math.min(306, MY - 14 + i * 12 - Math.max(0, i - 8) * 13 * d)]; }); doorzicht(g, 1 - F(t, 15.6, 16.4), () => { g.lijn([[RX, ry + 26], P[0]], INK, 7); g.lijn([[RX, ry + 26], P[0]], KET, 4.5); keten(g, P); }); }
  doorzicht(g, F(t, 15.8, 16.8), () => eiwit(g, meng(290, 330, F(t, 16, 18.6)), 270, F(t, 16, 18), { t, los: 8 }));
  const ly = meng(yk, MY + 2, uit), lx = meng(rx, RX, uit), k = knip, af = F(t, 13.2, 15.4), L = Array.from({ length: 6 }, (_, i) => { const a = [lx + Math.sin(i * 1.2) * 5, ly + i * 8 * kl], b = [RX - 22 - i * 8, MY + 26 + Math.sin(i) * 4], c = [90 - i * 7, 290 + Math.sin(i * 1.3) * 5], v = F(t, 9.6, 11); return [meng(meng(a[0], b[0], v), c[0], af), meng(meng(a[1], b[1], v), c[1], af)]; }); doorzicht(g, F(t, .4, 1) * 1, () => keten(g, L, LBL)); if (uit > .9 && k < .5 && gr > 0) g.lijn([L[0], [RX, MY + 20]], LBL, 5);
  const s1 = F(t, 2.6, 4.2), s2 = F(t, 9.6, 11.6), sx = meng(meng(340, rx + 28, s1), 420, s2), sy = meng(meng(60, ry + 50 - dok * 14, s1), 60, s2); doorzicht(g, 1, () => { g.lijn(rond([[sx + 6, sy + 16], [sx - 12, sy + 9], [sx - 14, sy - 7], [sx + 4, sy - 15]]), INK, 15); g.lijn(rond([[sx + 6, sy + 16], [sx - 12, sy + 9], [sx - 14, sy - 7], [sx + 4, sy - 15]]), SHM, 11); });
  ribo(g, rx, ry, 1 - F(t, 17.4, 18.6), F(t, 16.6, 18.2)); const gt = F(t, 7.6, 8.8), sp = F(t, 9.2, 10); pil(g, sp > .5 ? 'GDP' : 'GTP', meng(430, 306, gt) + sp * 40, meng(120, 158, gt) - sp * 30, sp > .5 ? '#dfe4ea' : '#f0b41e', gt * (1 - F(t, 11, 12))); enzym(g, meng(120, RX - 34, F(t, 11, 12.4)) - F(t, 13.4, 15) * 60, MY + 48, 14, '#e8a0bf', F(t, 10.8, 11.6) * (1 - F(t, 14.4, 15.2)), -1.2);
  if (o.mini) return; label(g, 'binnenruimte van het ER', 374, 318); if (t < 2.6) { label(g, 'ribosoom', 60, 40, 110, 70); label(g, 'adreslabel', 220, 160, 142, 150); } if (t > 3.4 && t < 5.4) label(g, 'SHM', 240, 150, sx + 4, sy); if (t > 6 && t < 8.4) label(g, 'SHM-receptor', 380, 240, 276, 206); if (t > 9.8 && t < 12) label(g, 'eiwitpoort', 120, 176, 196, 196); if (t > 12 && t < 15) label(g, 'adreslabel eraf', 90, 250); if (t > 17.6) label(g, 'eiwit in het ER', 330, 232);
}

/* ---------- 8. de route door de cel ---------- */
const blaas = (g, x, y, kl, r = 13, al = 1) => doorzicht(g, al, () => { g.bol(x, y, r, '#fffaf0', '#c99a3c', 3.4); [[-4, -3], [5, 0], [-1, 6]].forEach(([a, b]) => g.bol(x + a * r / 13, y + b * r / 13, 3.6 * r / 13, kl, INK, .8)); });
const GX = i => 214 + i * 21, KR = '#c2352b', KB = '#2f6fb8', KG = '#3a8f4a';
export function celdeel(g, o = {}) {
  vlak(g, PLASMA); vlak(g, '#e9f3fa', 424, 0, 36, 330); g.bol(-26, 176, 82, '#f1e9f7', '#8c6aa8', 5); wand(g, [[424, -5], [424, 335]], 12);
  [0, 1, 2].forEach(i => { const P = rond([[72 + i * 24, 80], [80 + i * 26, 120], [74 + i * 27, 176], [82 + i * 26, 230], [72 + i * 24, 276]]); g.lijn(P, INK, 17); g.lijn(P, '#c99a3c', 14.5); g.lijn(P, LUMEN, 9); for (let k = 2; k < 32; k += 5) g.bol(P[k][0] + 9, P[k][1], 3.2, RIB, INK, .8); });
  [0, 1, 2, 3].forEach(i => { const x = GX(i), h = 62 - i * 6, P = rond([[x - 8, 170 - h], [x + 6, 170 - h * .5], [x + 9, 170], [x + 6, 170 + h * .5], [x - 8, 170 + h]]); g.lijn(P, INK, 15); g.lijn(P, '#c99a3c', 12.5); g.lijn(P, ['#f7d9b0', '#f5cf9c', '#f2c488', '#efb974'][i], 8); });
  if (o.lys !== 0) g.bol(330, 276, 24, '#e3f0dc', '#5c8f4a', 3.6);
}
function route(g, t, o) {
  celdeel(g); [KR, KB, KG].forEach((k, i) => { const a = F(t, .8 + i * .7, 3.6 + i * .7), p = pad([[140, 116 + i * 52], [172, 126 + i * 40], [204, 136 + i * 34]], a); blaas(g, p[0], p[1], k, 11, F(t, .4 + i * .7, .9 + i * .7) * (1 - F(t, 3.5 + i * .7, 4.1 + i * .7))); });
  for (let k = 0; k < 9; k++) { const a = F(t, 4 + (k % 3) * .5, 8.2 + (k % 3) * .3), al = F(t, 3.8 + (k % 3) * .6, 4.6 + (k % 3) * .6) * (1 - F(t, 8.4 + (k % 3) * 2.6, 9 + (k % 3) * 2.6)), kl = [KR, KB, KG][k % 3], y = meng(170 + ((k * 37) % 9 - 4) * 11, 126 + (k % 3) * 44 + (Math.floor(k / 3) - 1) * 9, F(t, 6, 8.2)); doorzicht(g, al, () => { const x = GX(a * 3) + 6; g.bol(x, y, 4.4, kl, INK, 1); if (a > .4) g.lijn([[x + 4, y - 4], [x + 9, y - 9]], '#e07bb0', 3); }); }
  { const a = F(t, 9, 11.4), x = meng(296, 408, a); blaas(g, x, 120, KR, 13, F(t, 8.6, 9.2) * (1 - F(t, 11.4, 11.9))); for (let k = 0; k < 5; k++) doorzicht(g, F(t, 11.4, 11.9), () => { const q = F(t, 11.4, 13 + k * .3), [zx, zy] = zweef(t, k, 3); g.bol(meng(412, 446 - (k % 2) * 8, q) + zx * q * .6, 120 + (k - 2) * meng(3, 14, q) + zy * q, 4.4, KR, INK, 1); }); }
  { const a = F(t, 11.8, 14.2), x = meng(296, 406, a); doorzicht(g, F(t, 11.2, 11.8) * (1 - F(t, 14.2, 14.8)), () => { g.bol(x, 186, 13, '#fffaf0', '#c99a3c', 3.4); [0, 2.1, 4.2].forEach(h => g.vak(x + Math.cos(h) * 13 - 4, 186 + Math.sin(h) * 13 - 4, 8, 8, 2, KB, INK, 1)); }); doorzicht(g, F(t, 14.2, 14.8), () => [170, 188, 206].forEach(y => g.vak(415, y - 5, 18, 10, 3, KB, INK, 1.2))); }
  { const a = F(t, 14.6, 17), p = pad([[292, 214], [304, 236], [326, 262]], a); blaas(g, p[0], p[1], KG, 12, F(t, 14, 14.6) * (1 - F(t, 17, 17.6))); doorzicht(g, F(t, 17, 17.6), () => { for (let k = 0; k < 5; k++) { const [zx, zy] = zweef(t, k, 2.6); g.bol(330 + Math.cos(k * 1.26) * 11 + zx, 276 + Math.sin(k * 1.26) * 11 + zy, 4.2, KG, INK, 1); } }); }
  if (o.mini) return; label(g, 'ruw ER', 98, 306); if (t > 1 && t < 5) label(g, 'transportblaasje', 210, 60, 176, 122); if (t > 4) label(g, 'golgisysteem', 246, 262, 238, 226); label(g, 'celmembraan', 372, 24, 420, 40); if (t > 12 && t < 14.4) label(g, 'uit de cel', 372, 90); if (t > 14.8) label(g, 'membraaneiwit', 352, 200, 414, 190); if (t > 16) label(g, 'lysosoom', 392, 308, 350, 286);
}

/* ---------- 9. exocytose ---------- */
function exocytose(g, t, o) {
  vlak(g, PLASMA); vlak(g, '#e9f3fa', 0, 216, 460, 114); const af = F(t, .6, 3.6), op = F(t, 4.4, 7.2), pl = F(t, 9, 12.4), R = 44, ph = meng(.06, Math.PI / 2, op), y0 = 216, D = [-2.6, -1.9, -1.2, -.5], cyk = af < 1 ? meng(62, y0 - R - 4, af) : y0 - Math.cos(ph) * R - 4 * (1 - op);
  const smelt = t > 4.4, A = meng(R, 104, pl), H = meng(R, 1, pl); let P;
  if (!smelt) { wand(g, [[-5, y0], [465, y0]], 12); wand(g, cirkel(230, cyk, R), 11); g.ctx.fillStyle = '#fffaf0'; ovaal(g, 230, cyk, R - 5, R - 5, '#fffaf0', null); }
  else if (op < 1) { P = cirkel(230, cyk, R, R, Math.PI / 2 + ph, TAU + Math.PI / 2 - ph, 60); vorm(g, P, '#e9f3fa', null); const a = P[0], b = P.at(-1); wand(g, [[-5, y0], [a[0] - 7, y0], ...P, [b[0] + 7, y0], [465, y0]], 11); }
  else { P = cirkel(230, y0, A, H, Math.PI, TAU, 50); vorm(g, P, '#e9f3fa', null); wand(g, [[-5, y0], ...P, [465, y0]], 11); }
  D.forEach(a => { const x = smelt && op >= 1 ? 230 + Math.cos(a) * A : 230 + Math.cos(a) * R, y = smelt && op >= 1 ? y0 + Math.sin(a) * H : cyk + Math.sin(a) * R; g.vak(x - 6, y - 9, 12, 18, 4, KB, INK, 1.4); });
  for (let k = 0; k < 12; k++) { const h = k * 2.4, r = 6 + (k % 4) * 8, [zx, zy] = zweef(t, k, 2.6), q = F(t, 6 + (k % 6) * .35, 9.4 + (k % 5) * .5); g.bol(meng(230 + Math.cos(h) * r, 60 + (k * 97) % 340, q) + zx, meng(cyk + Math.sin(h) * r, 250 + (k * 29) % 62, q) + zy, 6, KR, INK, 1.1); }
  if (o.mini) return; label(g, 'in de cel', 48, 30); label(g, 'buiten de cel', 60, 316); if (t < 4) { label(g, 'blaasje', 340, 70, 276, meng(66, 150, af)); label(g, 'celmembraan', 380, 186, 380, 212); } if (t > 5 && t < 8) label(g, 'membranen versmelten', 350, 140); if (t > 8.6 && t < 11.4) label(g, 'inhoud naar buiten', 360, 178); if (t > 12.4) label(g, 'eiwitten van het blaasje, nu in het celmembraan', 230, 170);
}

/* ---------- 10. motoreiwit ---------- */
function motor(g, t, o) {
  vlak(g, PLASMA); for (let i = 0; i < 24; i++) [0, 1].forEach(r => { g.bol(8 + i * 20 + r * 10, 268 + r * 17, 10.5, i % 2 ? '#a8d5a2' : '#7fbf8a', INK, 1.1); }); const d = 40, ST = [[2.4, 3], [8.6, 1.4], [10.4, 1.4], [12.2, 1.4], [14, 1.4]]; let n = 0, u = 0; ST.forEach(([a, w], i) => { if (t >= a) { n = i; u = F(t, a, a + w); } }); if (t < 2.4) { n = 0; u = 0; }
  const x0 = 88, vast = x0 + (n + 1) * d, los = x0 + n * d + u * 2 * d, lh = Math.sin(u * Math.PI) * 34, F1 = [vast, 250], F2 = [los, 250 - lh], par = n % 2, cx = (vast + los) / 2, heup = [cx + 4, 176]; const been = (v, kl) => { g.lijn(rond([v, [meng(v[0], heup[0], .4) + 7, meng(v[1], heup[1], .55)], heup]), INK, 11); g.lijn(rond([v, [meng(v[0], heup[0], .4) + 7, meng(v[1], heup[1], .55)], heup]), kl, 7.5); ovaal(g, v[0], v[1] - 2, 16, 11, kl, INK, 1.7); };
  const K1 = '#e08a3c', K2 = '#6f8fd0'; been(par ? F1 : F2, par ? K1 : K2); been(par ? F2 : F1, par ? K2 : K1); g.lijn([heup, [cx + 2, 112]], INK, 9); g.lijn([heup, [cx + 2, 112]], '#b9a0d8', 6); g.bol(cx + 2, 72, 44, '#fffaf0', '#c99a3c', 6); for (let k = 0; k < 7; k++) { const h = k * 2.4; g.bol(cx + 2 + Math.cos(h) * (6 + k * 4), 72 + Math.sin(h) * (6 + k * 4), 6, KR, INK, 1); }
  if (n === 0) { const a = F(t, .4, 1.6); pil(g, 'ADP', vast + 26 + a * 50, 226 - a * 40, '#dfe4ea', 1 - F(t, 1.2, 1.8)); pil(g, 'ATP', meng(vast + 100, vast + 30, F(t, 1.4, 2.4)), meng(180, 224, F(t, 1.4, 2.4)), '#f0b41e', F(t, 1.4, 2) * (1 - F(t, 6.4, 6.8))); const s = F(t, 6.4, 6.8), w = F(t, 6.8, 8.2); pil(g, 'ADP', vast - 34, 222, '#dfe4ea', s * (1 - F(t, 8.2, 8.8))); pil(g, 'P', vast - 34 - w * 44, 222 - w * 34, '#f6d743', s * (1 - F(t, 8, 8.6))); }
  if (o.mini) return; label(g, 'microtubulus', 380, 320); label(g, 'blaasje', Math.min(400, cx + 96), 40, cx + 44, 58); if (t < 2.4) label(g, 'motoreiwit', 230, 150, cx + 10, 140); if (t > 9) g.pijl(30, 226, 72, 226, INK, 2.6);
}

/* ---------- 11. ubiquitine en proteasoom ---------- */
function proteasoom(g, t, o) {
  vlak(g, PLASMA); const X = 318, naar = F(t, 6, 8.2), px = meng(110, X, naar), py = meng(170, 62, naar), los = F(t, 8.6, 10), door = F(t, 9.6, 15);
  g.vak(X - 32, 118, 64, 146, 6, '#fbe9df', null);
  if (door < 1) { if (los <= 0) eiwit(g, px, py, 1, { fout: 1, kl: '#b8743a' }); else { const M = Array.from({ length: 14 }, (_, i) => { const p = KLU[i], s = meng(1, 0, los), yy = 60 - 10 + (i - 13) * 11 + door * 330; return [X + p[0] * s + Math.sin(i * 1.3 + t) * 3 * los, meng(62 + p[1], yy, los)]; }), K = M.filter(p => p[1] < 196); if (K.length > 1) doorzicht(g, 1, () => keten(g, K, '#b8743a')); } }
  for (let k = 0; k < 7; k++) { const s = 10 + k * .8, q = F(t, s, s + 3.4); doorzicht(g, F(t, s, s + .4), () => { const x = X + (k % 2 ? 1 : -1) * q * (30 + (k * 23) % 70), y = 206 + klem(q * 2) * 74 + q * ((k * 17) % 30); keten(g, [[x - 10, y], [x - 3, y + 4], [x + 4, y - 3], [x + 11, y + 2]], '#b8743a', 7); }); }
  [[-1, X - 48], [1, X + 48]].forEach(([r, x]) => [0, 1, 2, 3].forEach(k => ovaal(g, x, 134 + k * 38, 21, 20, k === 0 || k === 3 ? '#d9a3c0' : '#c2769b', INK, 1.7))); [[-1, X - 36], [1, X + 36]].forEach(([r, x]) => { ovaal(g, x, 104, 24, 12, '#8fa8d6', INK, 1.7); ovaal(g, x, 278, 24, 12, '#8fa8d6', INK, 1.7); doorzicht(g, .9, () => vorm(g, [[X + r * 27, 180], [X + r * 27, 206], [X + r * 13, 193]], '#8e1b12', INK, 1)); });
  for (let k = 0; k < 4; k++) { const a = F(t, 1.6 + k * .9, 2.8 + k * .9), w = F(t, 8.4 + k * .3, 11 + k * .3), bx = px + 34 + k * 17, by = py - 18 - k * 9; const [zx, zy] = zweef(t, k, 4 * w); const sx = 30 + k * 46, sy = 40; const x = meng(meng(sx, bx, a), 60 + k * 44, w) + zx, y = meng(meng(sy, by, a), 40 + (k % 2) * 18, w) + zy; if (a > .95 && w < .1) g.lijn([[x, y], k ? [px + 34 + (k - 1) * 17, py - 18 - (k - 1) * 9] : [px + 14, py - 8]], INK, 3); g.bol(x, y, 10, UBI, INK, 1.4); }
  enzym(g, 176, 96, 19, ENZ, F(t, 1, 1.8) * (1 - F(t, 5.2, 6)), 2.2); pil(g, 'ATP', 236, 128, '#f0b41e', F(t, 1.4, 2) * (1 - F(t, 4.6, 5.4)));
  if (o.mini) return; if (t < 1.8) label(g, 'beschadigd eiwit', 110, 222); if (t > 1 && t < 6) label(g, 'ubiquitine', 70, 84); if (t > 5 && t < 9) label(g, 'proteasoom', 420, 312, 366, 270); if (t > 9 && t < 12.4) label(g, 'ubiquitine is weer vrij', 120, 92); if (t > 10.4) { if (t < 13) label(g, 'keten gaat erin', 404, 60, X + 10, 46); }; if (t > 12.4) label(g, 'korte stukjes', 130, 300, X - 60, 292);
}

/* ---------- 12. lysosoom ---------- */
function lysosoom(g, t, o) {
  vlak(g, PLASMA); const om = F(t, .8, 4), ko = F(t, 4.6, 7), sm = F(t, 7, 8.6), ver = F(t, 9, 13), cx = 170 + sm * 40, cy = 166, lx = meng(392, meng(300, cx, sm), ko), R = 74, zuur = F(t, 7.4, 9);
  if (om >= 1) ovaal(g, cx, cy, R + sm * 12, R + sm * 4, `rgba(${Math.round(meng(255, 227, zuur))},${Math.round(meng(250, 240, zuur))},${Math.round(meng(240, 220, zuur))},1)`, null); if (sm < 1) doorzicht(g, 1 - sm, () => ovaal(g, lx, cy, 40, 40, '#e3f0dc', null));
  const s = 1 - ver * .55; doorzicht(g, 1 - ver, () => { ovaal(g, cx, cy, 50 * s, 28 * s, '#e58a6d', '#8e3f2a', 2.4); g.lijn(Array.from({ length: 11 }, (_, i) => [cx + (-36 + i * 7.2) * s, cy + (i % 2 ? -14 : 14) * s * (1 - Math.abs(i - 5) / 8)]), '#fbd9c6', 4 * s); });
  const rr = [R + sm * 12, R + sm * 4]; wand(g, om < 1 ? cirkel(cx, cy, R, R, -Math.PI / 2 - .2 - om * Math.PI, -Math.PI / 2 - .2 + om * Math.PI) : cirkel(cx, cy, ...rr), 9); if (sm < 1) doorzicht(g, 1 - F(sm, .2, 1), () => wand(g, cirkel(lx, cy, 40), 9));
  for (let k = 0; k < 7; k++) { const h = k * .9 + t * .25, r = 8 + (k % 3) * 9, dr = meng(r, 26 + (k % 3) * 15, sm); enzym(g, lx + Math.cos(h) * dr * 1, cy + Math.sin(h) * dr * .95, 8, ENZ, 1, h + Math.PI); }
  for (let k = 0; k < 16; k++) { const q = F(t, 9.4 + (k % 8) * .35, 11.4 + (k % 8) * .35), w = F(t, 12.6 + (k % 6) * .35, 15.4 + (k % 4) * .2), h = k * 2.4, [zx, zy] = zweef(t, k, 3); doorzicht(g, q, () => g.bol(cx + Math.cos(h) * meng(meng(10, 56, q), 118 + (k % 4) * 24, w) + zx, cy + Math.sin(h) * meng(meng(6, 46, q), 98 + (k % 3) * 18, w) + zy, 5, KL[(k * 3) % 20], INK, .9)); }
  if (o.mini) return; if (t < 4) { label(g, 'versleten mitochondrium', 170, 306, 170, 196); if (t > 1.6) label(g, 'membraan sluit het in', 330, 34, 226, 104); } if (t < 7) label(g, 'lysosoom', 398, 250, 394, 208); if (t > 8.4 && t < 11) label(g, 'zuur, met verterende enzymen', 230, 34, 220, 90); if (t > 13.6) label(g, 'bouwstenen', 404, 60);
}

/* ---------- 13. 2D-gelelektroforese ---------- */
const VL = [[4.2, 68], [5.1, 30], [5.1, 92], [6.4, 48], [7.3, 21], [7.3, 62], [8.7, 36], [9.4, 15]], gx = p => 40 + (p - 3) / 7.5 * 360, gd = m => (Math.log(110) - Math.log(m)) / (Math.log(110) - Math.log(12));
const strook = (g, y) => { for (let i = 0; i < 30; i++) g.vak(34 + i * 13, y - 13, 13.6, 26, 0, `hsl(${8 + i * 7.6},62%,78%)`, null); g.vak(34, y - 13, 390, 26, 4, null, INK, 1.6); };
function gel2d(g, t, o) {
  vlak(g, '#f7f9fc'); const zak = F(t, 8.2, 9.6), sy = meng(120, 44, zak), v = F(t, 1.4, 6.6), z = F(t, 10.6, 15.6), kl = F(t, 15.8, 17); doorzicht(g, zak, () => g.vak(34, 60, 390, 250, 6, '#e6e0f4', '#8a7fb0', 2)); strook(g, sy);
  VL.forEach(([p, m], i) => { const x0 = 70 + ((i * 5) % 8) * 44, x = meng(x0, gx(p), v), y = z > 0 ? meng(sy, 78 + gd(m) * 218, z) : sy, r = 4.5 + Math.sqrt(m) * .72; doorzicht(g, 1 - kl, () => g.bol(x, y, r, KL[(i * 3) % 20], INK, 1.2)); doorzicht(g, kl, () => ovaal(g, x, y, r + 3, r * .7, '#4b2e83', null)); if (t < 8 && Math.abs(x - gx(p)) > 7) mid(g, gx(p) > x ? '+' : '−', x, y + 6, 17); });
  const pm = (x, y, s) => { g.bol(x, y, 11, s === '+' ? '#c2352b' : '#1d4fd8', INK, 1.3); mid(g, s, x, y + 6, 17, '#fff'); }; doorzicht(g, 1 - zak, () => { pm(16, 120, '+'); pm(444, 120, '−'); }); doorzicht(g, zak, () => { pm(444, 66, '−'); pm(444, 304, '+'); });
  if (o.mini) return; if (t < 8) { mid(g, 'pH laag', 66, 96); mid(g, 'pH hoog', 392, 96); } if (t < 6) label(g, 'gel met oplopende pH', 230, 176); if (t > 6.6 && t < 8.2) label(g, 'netto lading is nul', 230, 176); if (t > 10 && t < 15) g.pijl(20, 90, 20, 270, INK, 2.6); if (t > 15.6) { label(g, 'groot', 74, 92); label(g, 'klein', 74, 296); }
}

/* ---------- 14. massaspectrometer ---------- */
const IO = [[16, '#6db96a'], [36, '#e0a03a'], [64, '#5a8fd0']];
function massa(g, t, o) {
  vlak(g, '#f7f9fc'); g.vak(110, 50, 300, 90, 8, '#eef2f7', '#8296ab', 2); [[34, '+', '#c2352b'], [104, '−', '#1d4fd8']].forEach(([x, s, k]) => { g.vak(x - 4, 46, 8, 34, 2, k, INK, 1.2); g.vak(x - 4, 110, 8, 34, 2, k, INK, 1.2); mid(g, s, x, 38, 18, k); }); g.vak(410, 46, 14, 98, 3, '#3f4b5e', INK, 1.4);
  IO.forEach(([m, k], i) => { const v = 118 / Math.sqrt(m / 16), t0 = 4, a = klem((t - t0) / (100 / v)), x = t < t0 ? 50 : Math.min(406, a < 1 ? 50 + 54 * a * a : 104 + (t - t0 - 100 / v) * v), r = 5 + Math.sqrt(m) * 1.1, y = 95 + (i - 1) * 24, laat = F(t, 1.4, 2.6); const [zx, zy] = zweef(t, i, t < t0 ? 3 : 0); g.bol(x + zx, y + zy, r, k, INK, 1.4); doorzicht(g, laat, () => mid(g, '+', x + zx, y + zy + 6, 16)); const ta = t0 + 100 / v + 302 / v, X = 60 + (ta - t0) / 9.4 * 320, p = F(t, ta, ta + .8); if (p > 0) g.lijn(Array.from({ length: 21 }, (_, j) => { const u = (j - 10) / 10; return [X + u * 14, 296 - 86 * p * Math.exp(-u * u * 6)]; }), k, 4); });
  g.lijn([[56, 190], [56, 298], [430, 298]], INK, 2); if (o.mini) return; mid(g, 'tijd tot de detector →', 330, 320); g.tekst('signaal', 62, 184, { grootte: 13 }); if (t < 4) label(g, 'eiwitten krijgen lading', 200, 170, 60, 116); if (t > 4.4 && t < 8) label(g, 'vliegbuis', 250, 38); label(g, 'detector', 416, 168); if (t > 12.8) { label(g, 'licht', 100, 206); label(g, 'zwaar', 400, 206); }
}

export const EIC = {
  structuren: { l: 19, naam: 'vier niveaus van bouw', s: [[0, 'Een ribosoom maakt een keten. De volgorde van de aminozuren is de primaire structuur.'], [4, 'Waterstofbruggen vormen een alfahelix of een bètaplaat. Dat is de secundaire structuur.'], [9, 'De hele keten vouwt op tot één vorm. Dat is de tertiaire structuur.'], [13.6, 'Soms vormen meer ketens samen één eiwit. Dat is de quaternaire structuur.']], teken: structuren },
  vouwen: { l: 14.4, naam: 'vouwen in water', s: [[0, 'Sommige aminozuren stoten water af. Andere trekken water aan.'], [4, 'Het water drijft de waterafstotende delen bij elkaar.'], [9.6, 'Zij vormen de kern. De andere aminozuren zitten aan de buitenkant.']], teken: vouwen },
  bindingen: { l: 16.6, naam: 'bindingen tussen restgroepen', s: [[0, 'Twee cysteïnes geven elk een H-atoom af. Er ontstaat een sterke zwavelbrug.'], [4.6, 'Een positieve en een negatieve restgroep trekken elkaar aan.'], [8.2, 'Tussen OH en O ontstaat een waterstofbrug. Die is zwak, maar er zijn er veel.'], [11.8, 'Waterafstotende groepen kruipen tegen elkaar. Daar werken vanderwaalskrachten.']], teken: bindingen },
  denatureren: { l: 16, naam: 'denatureren door warmte', s: [[0, 'Bij 20 °C houden zwakke bindingen de vorm vast.'], [2.4, 'Bij verwarmen bewegen de moleculen steeds heftiger.'], [5.4, 'De zwakke bindingen breken en de ketens vallen open.'], [10, 'De losse ketens haken aan elkaar vast. Zo wordt eiwit van een ei wit en stevig.']], teken: denatureren },
  chaperonne: { l: 16, naam: 'een chaperonne helpt', s: [[0, 'Een verkeerd gevouwen eiwit gaat een chaperonne in.'], [4.2, 'ATP bindt en het deksel sluit.'], [6.2, 'In de afgesloten ruimte kan de keten opnieuw vouwen, zonder andere eiwitten in de buurt.'], [10.6, 'Het deksel gaat open. Het eiwit heeft nu de goede vorm.']], teken: chaperonne },
  klonteren: { l: 15, naam: 'eiwitten klonteren', s: [[0, 'Onderaan ligt een eiwit met een verkeerde, platte vorm.'], [2, 'Een normaal eiwit komt ertegenaan en neemt de verkeerde vorm over.'], [6.4, 'Zo groeit er een draad. De cel kan die moeilijk afbreken.']], teken: klonteren },
  adreslabel: { l: 20, naam: 'een adreslabel voor het ER', s: [[0, 'Het begin van de keten is een adreslabel.'], [2.6, 'Een SHM bindt aan het label. Het ribosoom pauzeert.'], [5.4, 'Het SHM brengt het ribosoom naar zijn receptor op het ER.'], [8.8, 'GTP splitst. Het SHM gaat weg, de eiwitpoort opent en de keten groeit het ER in.'], [12, 'Een enzym knipt het adreslabel eraf.'], [15.6, 'De keten is klaar. Het ribosoom laat los en de poort sluit.']], teken: adreslabel },
  route: { l: 19, naam: 'van ER naar bestemming', s: [[0, 'Blaasjes brengen eiwitten van het ER naar het golgisysteem.'], [4, 'Het golgisysteem past ze aan, bijvoorbeeld met suikers, en sorteert ze.'], [9, 'Bestemming 1: het blaasje geeft zijn inhoud af buiten de cel.'], [11.8, 'Bestemming 2: eiwitten in de wand van een blaasje komen in het celmembraan.'], [14.4, 'Bestemming 3: verterende enzymen gaan naar een lysosoom.']], teken: route },
  exocytose: { l: 15.4, naam: 'exocytose', s: [[0, 'Een blaasje met eiwitten gaat naar het celmembraan.'], [4.2, 'De twee membranen versmelten. Er ontstaat een opening.'], [7.2, 'De inhoud komt buiten de cel.'], [10, 'De wand van het blaasje is nu een deel van het celmembraan.']], teken: exocytose },
  motor: { l: 16, naam: 'een motoreiwit loopt', s: [[0, 'De voorste voet zit vast. ADP laat los en ATP bindt.'], [2.4, 'Het eiwit verandert van vorm. De achterste voet zwaait naar voren.'], [6, 'In de voet die nu achter staat, splitst ATP in ADP en fosfaat. Die voet laat straks los.'], [8.6, 'Zo loopt het eiwit stap voor stap met zijn lading.']], teken: motor },
  proteasoom: { l: 17.6, naam: 'afbreken in een proteasoom', s: [[0, 'Een eiwit is beschadigd of niet meer nodig.'], [1.6, 'Enzymen plakken er een rij ubiquitine aan. Dat kost ATP.'], [6, 'Een proteasoom herkent het merkteken. Ubiquitine laat los en is weer te gebruiken.'], [10, 'De keten gaat ontvouwen naar binnen. Binnenin knippen enzymen hem in stukjes.']], teken: proteasoom },
  lysosoom: { l: 16.6, naam: 'opruimen met een lysosoom', s: [[0, 'Een membraan sluit een versleten celonderdeel in.'], [4.6, 'Een lysosoom versmelt ermee.'], [8.4, 'Het is binnenin zuur. Daar werken de verterende enzymen het best.'], [12.4, 'De bouwstenen gaan terug naar het grondplasma.']], teken: lysosoom },
  gel2d: { l: 18.4, naam: 'eiwitten scheiden in twee richtingen', s: [[0, 'Eiwitten liggen in een strook gel. De pH loopt op van links naar rechts.'], [1.4, 'Een positief eiwit gaat naar de minpool, een negatief naar de pluspool.'], [6.6, 'Bij zijn iso-elektrisch punt is de netto lading nul. Daar blijft het eiwit liggen.'], [8.4, 'De strook komt op een tweede gel. Een hulpstof maakt alle eiwitten negatief.'], [10.6, 'Kleine eiwitten lopen sneller. Een kleurstof maakt de vlekken zichtbaar.']], teken: gel2d },
  massa: { l: 16.4, naam: 'eiwitten wegen', s: [[0, 'In een massaspectrometer krijgen eiwitten een lading.'], [4, 'Een elektrisch veld geeft alle ionen evenveel energie. Lichte ionen vliegen sneller.'], [7.6, 'De detector meet de tijd. Hoe zwaarder het ion, hoe later het aankomt.']], teken: massa }
};
