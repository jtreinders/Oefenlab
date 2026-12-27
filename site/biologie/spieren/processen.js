/* Spieren – wat gebeurt er echt? Bewegende beelden voor ../processen.js (vlak 460 × 330).
   Roze = actine, blauw = myosine, geel = tropomyosine, lichtblauw = Ca²⁺. Schematisch, niet op schaal. */
import { klem, F, ran, meng, INK, TAU, ovaal, vlak, label, zweef, doorzicht, pad, rond, maat } from '../tekenhulp.js';
import { deeltje, membraan, poort, pomp } from '../../gedeeld/celmembraan.js';
import * as M from './model.js';
import { BINDPROCES } from './bindweefsel.js';

export const ACT = '#d9578f', MYO = '#2f6fb0', TRO = '#eab020', TRN = '#7a4fc0', CA = '#4aa8dc', SPIER = '#cf5f55', PEES = '#f1e6cc', SR = '#cfe6d6';
const ZACHT = '#f7f9fc', VEZEL = '#fbeeea', BOT = '#f4ead2', W = Math.sin, C = Math.cos;
const vorm = (g, P, vul, rand = INK, dik = 1.6) => { const c = g.ctx; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dik; c.stroke(); } };
const ster = (g, x, y, r, kl = '#ffd84a') => vorm(g, Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU, q = i % 2 ? r * .74 : r; return [x + C(a) * q, y + W(a) * q]; }), kl, '#c98a00', 1.2);
export const atp = (g, x, y, tx = 'ATP') => { ster(g, x, y, tx === 'ATP' ? 21 : 0.6, '#ffd84a'); if (tx !== 'ATP') g.vak(x - 17, y - 10, 34, 20, 8, '#ffeeb0', '#c98a00', 1.4); g.tekst(tx, x, y + 5, { uitlijn: 'center', grootte: 13 }); };
const fosfaat = (g, x, y) => { g.bol(x, y, 9, '#f6d743', INK, 1.3); g.tekst('P', x, y + 4, { uitlijn: 'center', grootte: 12 }); };

/* ---------- bouwstenen ---------- */
/** Actinefilament van dichtbij: twee ketens, bindingsplaatsen, tropomyosine en troponine. */
export function actine(g, x0, x1, y, sch, open, ca = open) {
  const s = 22, n0 = Math.floor((x0 - sch) / s), n1 = Math.ceil((x1 - sch) / s); for (let i = n0; i <= n1; i++) { const x = i * s + sch; if (x < x0 - 11 || x > x1 + 11) continue; ovaal(g, x + 11, y - 9, 11, 10, '#eb8db4', INK, 1.2); ovaal(g, x, y + 5, 11, 10, ACT, INK, 1.2); ovaal(g, x, y + 11, 4.5, 3.6, '#2a1420', null); }
  const L = []; for (let x = x0; x <= x1; x += 6) L.push([x, y + meng(11, -2, open) + W((x - sch) / 22) * 2.4]); g.lijn(L, INK, 8); g.lijn(L, TRO, 5.6);
  for (let k = Math.floor((x0 - sch) / 154); k <= Math.ceil((x1 - sch) / 154); k++) { const x = k * 154 + sch + 77; if (x < x0 || x > x1) continue; const yy = y + meng(8, -5, open); ovaal(g, x, yy, 15, 9.5, TRN, INK, 1.4); if (ca > .02) doorzicht(g, ca, () => deeltje(g, x, yy - 13, 'Ca', 9)); }
}
const dik = (g, x0, x1, y) => { g.vak(x0, y, x1 - x0, 40, 6, MYO, INK, 1.8); for (let i = 1; i < 4; i++) g.lijn([[x0, y + i * 10], [x1, y + i * 10]], '#6fa2d4', 1.6); };
/** Myosinekop: voet op (x, y), top op (x + d, y - h). */
export function kop(g, x, y, d, h, gloed = 0) { const t = [x + d, y - h], k = [x + d * .15, y - h * .36]; g.lijn([[x, y], k], INK, 13); g.lijn([[x, y], k], MYO, 9); const a = Math.atan2(t[1] - k[1], t[0] - k[0]), m = [(k[0] + t[0]) / 2, (k[1] + t[1]) / 2], r = Math.hypot(t[0] - k[0], t[1] - k[1]) / 2 + 3; if (gloed > 0) doorzicht(g, gloed * .6, () => ovaal(g, m[0], m[1], r + 9, 25, '#ffd84a', null, 1, a)); ovaal(g, m[0], m[1], r, 15, '#4f8fcf', INK, 1.8, a); return m; }
/** Sarcomeer: midden (cx, cy), lengte L in µm, s = px per µm. */
export function sarcomeer(g, cx, cy, L, s, n = 4, o = {}) {
  const h = o.h || 34, w = L * s / 2, a = M.A * s / 2, y0 = cy - (n - 1) * h / 2, top = y0 - h * .75, bot = y0 + (n - 1) * h + h * .75; if (o.vlak) { g.vak(cx - w, top, 2 * w, bot - top, 0, '#fdf4f1', null); }
  for (let i = -1; i < n; i++) { const y = y0 + (i + .5) * h; [-1, 1].forEach(k => g.lijn([[cx + k * w, y], [cx + k * (w - M.ACT * s), y]], ACT, 5)); }
  for (let i = 0; i < n; i++) { const y = y0 + i * h; for (let x = 14; x < a - 3; x += o.fijn ? 9 : 13) [-1, 1].forEach(k => { const z = k * (o.trek || 0) * -4; g.lijn([[cx + k * x, y - 3], [cx + k * x + z, y - h * .33]], MYO, 3); g.lijn([[cx + k * x, y + 3], [cx + k * x + z, y + h * .33]], MYO, 3); }); g.vak(cx - a, y - 4.5, 2 * a, 9, 4, MYO, INK, 1.2); }
  if (!o.geenM) g.lijn([[cx, top + 4], [cx, bot - 4]], '#8aa6c4', 2.4); [-1, 1].forEach(k => { const Z = []; for (let i = 0; i <= n * 2; i++) Z.push([cx + k * w + (i % 2 ? 4 : -4), meng(top, bot, i / (n * 2))]); g.lijn(Z, INK, 4.5); }); return { w, a, top, bot };
}
/** Spierbuik met pezen tussen p en q. */
export function spier(g, p, q, br, kl = SPIER, pd = .16) { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, n = [-dy / l, dx / l], P = (f, b) => [p[0] + dx * f + n[0] * b, p[1] + dy * f + n[1] * b]; g.lijn([p, q], INK, 8.5); g.lijn([p, q], PEES, 6); const b = f => br * Math.pow(Math.max(0, W(Math.PI * klem((f - pd) / (1 - 2 * pd)))), .75), Fs = Array.from({ length: 21 }, (_, i) => pd + i / 20 * (1 - 2 * pd)); vorm(g, [...Fs.map(f => P(f, b(f))), ...[...Fs].reverse().map(f => P(f, -b(f)))], kl, INK, 1.8); [-.5, 0, .5].forEach(k => g.lijn(Fs.map(f => P(f, b(f) * k)), 'rgba(120,25,20,.38)', 1.6)); }
const kern = (g, x, y, a = 10, b = 5, h = 0) => ovaal(g, x, y, a, b, '#8a5a9e', INK, 1.1, h);
const mito = (g, x, y, s = 1) => { ovaal(g, x, y, 15 * s, 7.5 * s, '#e58a6d', '#8e3f2a', 1.4); g.lijn(Array.from({ length: 7 }, (_, i) => [x + (-9 + i * 3) * s, y + (i % 2 ? -3.4 : 3.4) * s]), '#fbd9c6', 1.6); };
/** Gestreepte vezel (lengte); per = afstand tussen de strepen. */
const strepen = (g, x, y, w, h, per, kl = '#e79a8f', o = {}) => { const c = g.ctx; g.vak(x, y, w, h, o.r ?? 10, kl, null); c.save(); c.beginPath(); c.roundRect(x, y, w, h, o.r ?? 10); c.clip(); for (let q = x + per * .5; q < x + w; q += per) g.lijn([[q, y], [q, y + h]], o.donker || '#a94a42', per * .42); c.restore(); g.vak(x, y, w, h, o.r ?? 10, null, INK, 1.6); };
const impulsje = (g, P, f) => { if (f <= 0 || f >= 1) return; const [x, y] = P(f); doorzicht(g, .6, () => g.bol(x, y, 13, '#ffc21a', null)); g.bol(x, y, 6, '#ff9d00', INK, 1.2); };

/* ---------- 1. inzoomen ---------- */
const VR = k => 27.5 * Math.sqrt(k + .55), HV = k => { const a = k * 2.4 + .5, r = VR(k); return [230 + C(a) * r + C(a + 1) * 26, 165 + W(a) * r + W(a + 1) * 26]; };
const NIV = [
  g => { g.vak(4, 126, 46, 78, 18, BOT, INK, 1.8); g.vak(410, 126, 46, 78, 18, BOT, INK, 1.8); spier(g, [44, 165], [416, 165], 78); },
  g => { g.bol(230, 165, 132, SPIER, INK, 3); g.bol(230, 165, 124, '#f6e4cf', null); [[230, 165], ...Array.from({ length: 7 }, (_, i) => [230 + C(i / 7 * TAU) * 82, 165 + W(i / 7 * TAU) * 82])].forEach(([x, y]) => { g.bol(x, y, 35, '#e08a7f', INK, 1.4); for (let k = 0; k < 19; k++) { const r = 7.2 * Math.sqrt(k), a = k * 2.4; g.bol(x + C(a) * r, y + W(a) * r, 3.6, '#c9544a', null); } }); },
  g => { g.bol(230, 165, 140, '#f6e4cf', INK, 3); for (let k = 0; k < 19; k++) { const r = VR(k), a = k * 2.4 + .5, x = 230 + C(a) * r, y = 165 + W(a) * r; g.bol(x, y, 22, '#e79a8f', INK, 1.5); for (let q = 0; q < 12; q++) g.bol(x + C(q * 2.4) * 5.2 * Math.sqrt(q), y + W(q * 2.4) * 5.2 * Math.sqrt(q), 1.8, '#a94a42', null); kern(g, x + C(a) * 19, y + W(a) * 19, 6, 3, a + 1.57); if (k > 4) g.bol(x + C(a + 1) * 26, y + W(a + 1) * 26, 4, '#d9281e', INK, .8); } },
  g => { strepen(g, 60, 86, 420, 158, 21); ovaal(g, 62, 165, 26, 79, '#fbeeea', INK, 1.8); for (let k = 0; k < 16; k++) { const r = 17 * Math.sqrt(k), a = k * 2.4; ovaal(g, 62 + C(a) * r * .32, 165 + W(a) * r, 3.4, 8, '#c9544a', INK, .8); } [150, 260, 370].forEach((x, i) => kern(g, x, i % 2 ? 236 : 95, 17, 6)); },
  g => { [0, 1].forEach(r => strepen(g, -10, 60 + r * 160, 480, 34, 92, '#f7ddd6', { r: 4 })); const c = g.ctx; g.vak(-10, 118, 480, 80, 6, '#f7ddd6', INK, 2); for (let x = -46; x < 470; x += 138) { g.vak(x + 34, 119, 70, 78, 0, '#b9605a', null); g.vak(x + 60, 119, 18, 78, 0, '#d98f86', null); g.lijn([[x, 119], [x, 197]], INK, 3.4); } void c; },
  g => { sarcomeer(g, 230, 165, 2.6, 150, 5, { h: 38, fijn: 1 }); }
];
const NT = [0, 3, 6, 9, 12, 15];
function inzoomen(g, t, o) {
  vlak(g, ZACHT); const i = Math.max(0, NT.findLastIndex(a => t >= a)), u = i < 5 ? F(t, NT[i + 1] - 1, NT[i + 1]) : 0, c = g.ctx, zet = (k, s, a) => doorzicht(g, a, () => { c.save(); c.translate(230, 165); c.scale(s, s); c.translate(-230, -165); NIV[k](g); c.restore(); }); if (u > 0) zet(i + 1, .25 + .75 * u, u); zet(i, 1 + 3 * u, 1 - u);
  if (o.mini || u > 0) return; [() => { label(g, 'pees', 76, 100, 76, 160); label(g, 'bot', 28, 232); label(g, 'spier', 230, 60, 230, 92); }, () => { label(g, 'bundel spiervezels', 230, 24, 230, 60); label(g, 'bindweefsel', 402, 60, 300, 90); }, () => { label(g, 'spiervezel', 404, 60, 322, 118); { const [x, y] = HV(16); label(g, 'haarvat', x < 230 ? 52 : 408, y < 165 ? 24 : 306, x, y); }; label(g, 'celkern', 50, 40, 120, 92); }, () => { label(g, 'myofibril', 62, 290, 62, 220); label(g, 'celkern', 260, 290, 260, 243); }, () => { label(g, 'sarcomeer', 230, 224); g.lijn([[92, 206], [230, 206]], '#b3261e', 3); }, () => { label(g, 'Z-lijn', 36, 40, 36, 66); label(g, 'myosine (dik)', 230, 34, 230, 84); label(g, 'actine (dun)', 330, 304, 350, 262); }][i]();
}

/* ---------- 2. filamenten schuiven ---------- */
function schuiven(g, t, o) {
  vlak(g, ZACHT); const f = F(t, 3.4, 8.4) - F(t, 11.6, 15), L = meng(2.7, 2.04, f), s = 150, pulls = t > 3.4 && t < 8.6 ? W(t * 7) : 0, r = sarcomeer(g, 230, 150, L, s, 5, { trek: pulls }); if (o.mini) return; const y = r.bot + 14, m = (a, b, yy, tx, kl) => { if (b - a > 3) g.lijn([[a, yy], [b, yy]], kl, 5); g.tekst(tx, (a + b) / 2, yy + 19, { uitlijn: 'center', grootte: 14, kleur: kl }); };
  m(230 - r.a, 230 + r.a, y, 'A-band (blijft gelijk)', MYO); const h = M.banden(L).H * s / 2; if (h > 4) { g.lijn([[230 - h, y + 36], [230 + h, y + 36]], '#8a5a00', 5); g.tekst('H-band', 230, y + 55, { uitlijn: 'center', grootte: 14, kleur: '#8a5a00' }); } else g.tekst('H-band is weg', 230, y + 45, { uitlijn: 'center', grootte: 14, kleur: '#8a5a00' }); [-1, 1].forEach(k => m(...[230 + k * r.a, 230 + k * r.w].sort((a, b) => a - b), y + 36, '½ I-band', '#b3261e')); label(g, 'Z-lijn', 230 - r.w, 34); label(g, 'M-lijn', 230, 34); label(g, 'Z-lijn', 230 + r.w, 34); if (t > 3.6 && t < 8.4) [-1, 1].forEach(k => g.pijl(230 + k * (r.w - 4), 48, 230 + k * (r.w - 40), 48, '#b3261e', 3)); if (t > 11.6 && t < 15) [-1, 1].forEach(k => g.pijl(230 + k * (r.w - 40), 48, 230 + k * (r.w - 4), 48, '#2f7a2f', 3));
}

/* ---------- 3. de myosinekop ---------- */
/** Stand van de kop in de cyclus: u in 0–1 (0 = op scherp). */
export function cyclus(u) { const bind = F(u, .16, .24), slag = F(u, .36, .48), los = F(u, .62, .7), terug = F(u, .8, .92); return { vast: bind * (1 - los), d: meng(24, -20, slag) + 44 * terug, sch: -44 * slag, pi: 1 - F(u, .24, .34), adp: 1 - F(u, .46, .56), atp: F(u, .54, .62) * (u < .78 ? 1 : 0), splits: F(u, .78, .8), hoog: 78 + 14 * bind * (1 - los) }; }
function dwarsbrug(g, t, o) {
  vlak(g, VEZEL); const u = t / 18, q = cyclus(u), y = 96; actine(g, 0, 460, y, q.sch + 220, 1); dik(g, 0, 460, 258); const m = kop(g, 196, 260, q.d, meng(116, 146, q.vast), F(u, .78, .84) * (1 - F(u, .9, .97)));
  const x = m[0], yy = m[1] + 6; if (q.splits < 1 && q.atp > 0) { const v = F(u, .54, .62); atp(g, meng(360, x, v), meng(190, yy, v)); } if (u < .6) { if (q.pi < 1) doorzicht(g, q.pi * 1.4, () => fosfaat(g, x + 18 + (1 - q.pi) * 100, yy - 14 + (1 - q.pi) * 40)); else fosfaat(g, x + 18, yy - 14); doorzicht(g, q.adp * 1.4, () => atp(g, x - (1 - q.adp) * 110, yy + 6 + (1 - q.adp) * 22, 'ADP')); } if (q.splits >= 1) { atp(g, x, yy + 6, 'ADP'); fosfaat(g, x + 18, yy - 14); }
  if (o.mini) return; label(g, 'actine', 34, 52); label(g, 'myosine', 414, 312); if (u < .16) label(g, 'myosinekop', 350, 214, 238, 208); if (u > .36 && u < .5) { g.pijl(330, 150, 250, 150, '#b3261e', 4); label(g, 'actine schuift', 360, 180); } if (u > .62 && u < .76) label(g, 'kop laat los', 330, 170); if (u > .82) label(g, 'weer op scherp', 340, 170); label(g, '← midden van het sarcomeer', 112, 24);
}

/* ---------- 4. bindingsplaatsen vrij ---------- */
function vrijmaken(g, t, o) {
  vlak(g, VEZEL); const bi = F(t, 3.6, 5.6), op = F(t, 6, 7.8), k = F(t, 9.4, 11); dik(g, 0, 460, 262); actine(g, 0, 460, 124, 0, op, t >= 5.6 ? 1 : 0); [120, 252, 384].forEach((x, i) => { const v = i * .3, kk = F(t, 9.4 + v, 10.8 + v), stoot = t < 3.4 ? Math.max(0, W(t * 2.4 + i)) * .35 : 0; kop(g, x - 10, 264, meng(16, 10, kk), meng(92, 122, Math.max(kk, stoot))); });
  if (t > 3 && t < 5.6) [77, 231, 385].forEach((x, i) => { const [zx, zy] = zweef(t, i, 6 * (1 - bi)); deeltje(g, x + (1 - bi) * (i - 1) * -50 + zx, meng(24, 119, bi) + zy, 'Ca', 9); }); if (t > 3) [0, 1, 2, 3].forEach(i => { const [zx, zy] = zweef(t, i + 5, 7); doorzicht(g, F(t, 3, 4), () => deeltje(g, 40 + i * 122 + zx, 40 + (i % 2) * 22 + zy, 'Ca', 9)); });
  if (o.mini) return; if (t < 3.4) { label(g, 'tropomyosine', 60, 66, 40, 132); label(g, 'troponine', 210, 66, 230, 126); label(g, 'bedekte bindingsplaats', 368, 66, 330, 128); } if (t > 4 && t < 6) label(g, 'Ca²⁺ bindt aan troponine', 230, 320); if (t > 7.4 && t < 9.4) label(g, 'bindingsplaats vrij', 230, 320); if (t > 11.6) label(g, 'koppen binden', 230, 320); void k;
}

/* ---------- 5. van zenuw naar spiervezel ---------- */
const VL = [[0, 212], [60, 212], [64, 236], [76, 236], [80, 212], [118, 212], [122, 236], [134, 236], [138, 212], [176, 212], [180, 236], [192, 236], [196, 212], [330, 212]];
function zenuwspier(g, t, o) {
  vlak(g, '#fdf8ee'); const c = g.ctx; vorm(g, [...VL, [334, 330], [0, 330]], VEZEL, null); g.vak(372, 212, 90, 120, 0, VEZEL, null); const L1 = [...VL, [334, 330]], L2 = [[372, 330], [376, 212], [460, 212]]; [L1, L2].forEach(L => { g.lijn(L, '#a87f2a', 7); g.lijn(L, '#f3d58a', 4); });
  const as = [[40, -10], [60, 26], [118, 62]]; g.lijn(rond(as), '#c99a3c', 36); vorm(g, rond([[14, 130], [22, 90], [70, 62], [128, 50], [186, 70], [236, 104], [240, 140], [214, 172], [120, 182], [36, 170], [14, 130]]), '#fdf6df', '#c99a3c', 5); g.lijn(rond([[42, -10], [62, 28], [118, 66]]), '#fdf6df', 27); mito(g, 176, 96, 1.1);
  impulsje(g, pad2([[44, 0], [62, 30], [110, 74], [130, 120]]), (t - .4) / 2.4); const bx = [50, 98, 146, 194];
  bx.forEach((x, i) => { const f = F(t, 3 + i * .2, 4 + i * .2), y = meng(126 + (i % 2) * 12, 166, f), op = F(t, 4 + i * .2, 4.7 + i * .2); if (op < 1) { doorzicht(g, 1 - op, () => g.bol(x, y, 13, '#fff', '#c99a3c', 2.6)); if (t < 4 + i * .2) [[-4, -3], [4, -3], [0, 5]].forEach(([a, b]) => g.bol(x + a, y + b, 3, '#2a9d8f', null)); } for (let k = 0; k < 4; k++) { const v = F(t, 4 + i * .2 + k * .12, 5.8 + i * .2 + k * .12), weg = F(t, 13 + k * .2, 14.6 + k * .2); if (t >= 4 + i * .2) doorzicht(g, 1 - weg, () => g.bol(x + (k - 1.5) * 8 + W(t * 2 + k) * 1.5, meng(168, 204, v), 3.6, '#2a9d8f', INK, .7)); } });
  const rx = [30, 99, 157, 222, 262], open = t > 6 && t < 13.6; rx.forEach((x, i) => { g.vak(x - 9, 204, 7, 20, 3, '#8cc4ec', INK, 1.1); g.vak(x + 2 + (open ? 4 : 0), 204, 7, 20, 3, '#8cc4ec', INK, 1.1); if (t > 6.2 && t < 12) for (let k = 0; k < 2; k++) { const f = ((t - 6.2) * .7 + k * .5 + i * .13) % 1; if (t < 11) doorzicht(g, W(f * Math.PI), () => deeltje(g, x + 2, meng(192, 268, f), 'Na', 9)); } });
  const P = pad2([[230, 214], [330, 214], [334, 330]]), P2 = pad2([[230, 214], [330, 200], [376, 200], [456, 212]]); [0, 1.6].forEach(d => { impulsje(g, P, (t - 9 - d) / 2.4); impulsje(g, P2, (t - 9 - d) / 2.6); });
  if (o.mini) return; if (t < 3) { label(g, 'uiteinde van het axon', 330, 60, 206, 84); label(g, 'membraan van de spiervezel', 150, 300, 150, 240); } if (t > 3 && t < 6) { label(g, 'acetylcholine', 340, 150, 206, 176); } if (t > 6.4 && t < 9) label(g, 'Na⁺ stroomt naar binnen', 150, 306); if (t > 9) label(g, 'T-buisje', 420, 296, 354, 280); if (t > 13.4) label(g, 'enzym breekt acetylcholine af', 330, 160); void c;
}
const pad2 = P => maat(rond(P));

/* ---------- 6. calcium eruit en terug ---------- */
function calcium(g, t, o) {
  vlak(g, VEZEL); const op = t > 3.4 && t < 9.2, f = F(t, 5.6, 8.4) , L = meng(2.6, 2.08, f); g.vak(208, -10, 44, 180, 16, '#fdf8ee', '#a87f2a', 5); [[20, 178], [262, 178]].forEach(([x, w]) => g.vak(x, 40, w, 92, 30, SR, '#2f8f6a', 5)); impulsje(g, y => [230, meng(-10, 160, y)], (t - 2.4) / 1.6); impulsje(g, y => [230, meng(-10, 160, y)], (t - 4.4) / 1.6);
  sarcomeer(g, 230, 262, L, 158, 3, { h: 32, trek: t > 5.6 && t < 8.6 ? W(t * 7) : 0 }); [[170, 132], [292, 132]].forEach(([x, y]) => { g.ctx.fillStyle = SR; if (op) g.vak(x - 8, y - 6, 16, 12, 0, VEZEL, null); [-1, 1].forEach(s => g.vak(s < 0 ? x - (op ? 8 : 1.5) - 11 : x + (op ? 8 : 1.5), y - 12, 11, 24, 4, '#8cc4ec', INK, 1.3)); });
  const terug = F(t, 9.4, 10.2); [[70, 132], [392, 132]].forEach(([x, y], i) => { g.vak(x - 20, y - 14, 40, 28, 7, '#c3b1e1', INK, 1.5); if (t > 10 && t < 15.4) { const p = ((t - 10) * .75 + i * .5) % 1; if (p < .5) atp(g, x + (i ? 46 : -46) * 0 + (i ? 40 : -40), y + 24); } });
  for (let i = 0; i < 14; i++) { const l = i % 2, kx = l ? 292 : 170, hx = (l ? 298 : 48) + ((i >> 1) * 47) % 116, hy = 62 + ((i >> 1) * 29) % 54, d = 3.5 + (i >> 1) * .22, a = F(t, d, d + 1), b = F(t, d + 1, d + 2.4), dx = 70 + ((i * 71) % 320), dy = 196 + (i % 3) * 32 + 14, px = l ? 392 : 70, e = 10.2 + (i >> 1) * .66, r1 = F(t, e, e + 1), r2 = F(t, e + 1, e + 2), [zx, zy] = zweef(t, i, 3); let x = meng(meng(hx, kx, a), dx, b), y = meng(meng(hy, 132, a), dy, b); x = meng(meng(x, px, r1), hx, r2); y = meng(meng(y, 150, r1), hy, r2); deeltje(g, x + zx * (a > 0 && a < 1 ? .2 : 1), y + zy * .5, 'Ca', 9); }
  if (o.mini) return; if (t < 3.2) { label(g, 'sarcoplasmatisch reticulum (SR)', 122, 28); label(g, 'T-buisje', 300, 28, 240, 20); } if (t > 3.6 && t < 5.4) label(g, 'Ca²⁺-poorten open', 230, 186); if (t > 10 && t < 15) label(g, 'Ca²⁺-pompen', 230, 186); void terug;
}

/* ---------- 7. motorische eenheden ---------- */
const EK = ['#2f8f4e', '#e07b1a', '#7a4fc0'], EV = [2, 0, 2, 1, 2, 1, 2, 0, 2, 1], EN = [[60, 70], [60, 150], [60, 230]];
function eenheid(g, t, o) {
  vlak(g, ZACHT); ovaal(g, 40, 150, 66, 138, '#f1ead8', '#b9a878', 3); const act = [t > 2 && t < 15.6, t > 7 && t < 15.6, t > 11 && t < 15.6], per = 1.1; EV.forEach((e, i) => { const y = 34 + i * 27, tr = act[e] ? .5 + .5 * W((t * TAU / per)) ** 2 : 0, w = 186 - 26 * tr; strepen(g, 266 + 13 * tr, y - 9 - tr * 1.5, w, 18 + tr * 3, 11 - 1.5 * tr, act[e] ? '#f3b0a6' : '#ecd3cd', { donker: act[e] ? '#b8433a' : '#cfa49c' }); });
  [2, 1, 0].forEach(e => { const [x, y] = EN[e]; EV.forEach((v, i) => { if (v !== e) return; const yy = 34 + i * 27, T = rond([[x, y], [130, y], [180, meng(y, yy, .4)], [232, yy], [262, yy]]); g.lijn(T, INK, 5); g.lijn(T, EK[e], 3); ovaal(g, 266, yy, 7, 6, EK[e], INK, 1.2); if (act[e]) { const P = maat(T); impulsje(g, P, ((t / per + e * .3) % 1) * 1.1); } }); [[-24, -16], [-26, 12], [4, -28], [6, 26]].forEach(([a, b]) => g.lijn([[x, y], [x + a, y + b]], EK[e], 5)); g.bol(x, y, 17, EK[e], INK, 1.8); kern(g, x, y, 6, 6); });
  if (o.mini) return; const n = act.filter(Boolean).length, k = act.reduce((s, a, e) => s + (a ? EV.filter(v => v === e).length : 0), 0); g.vak(20, 296, 200, 22, 6, '#fff', INK, 1.6); g.vak(20, 296, 200 * k / 10, 22, 6, '#e0574b', null); g.tekst('kracht', 226, 312, { grootte: 14 }); if (t < 2) { label(g, 'ruggenmerg', 48, 24); label(g, 'spiervezels', 370, 22); } if (t > 3 && t < 6.6) label(g, 'één eenheid', 170, 42); if (n > 1) label(g, `${n} eenheden`, 170, 42);
}

/* ---------- 8. impulsen optellen ---------- */
const OP = [0, 520, 640, ...M.reeks(16, 1000, 1680), ...M.reeks(70, 2050, 2900)];
function optellen(g, t, o) {
  vlak(g, ZACHT); const ms = Math.min(3300, Math.max(0, (t - .8) * 200)), X = m => 40 + m / 3300 * 300, Y = s => 246 - s * 48; g.lijn([[40, 30], [40, 246], [346, 246]], INK, 2); const L = []; for (let m = 0; m <= ms; m += 6) L.push([X(m), Y(M.spanning(m, OP))]); if (L.length > 1) g.lijn(L, '#c2352b', 3.6); OP.forEach(p => { if (p <= ms) g.lijn([[X(p), 256], [X(p), 272]], '#e08a00', 2.6); }); const s = M.spanning(ms, OP), len = 176 - s * 11; g.vak(376, 8, 60, 12, 3, '#9aa5b8', INK, 1.4); spier(g, [406, 20], [406, 20 + len], 15 + s * 2.4); g.vak(386, 20 + len, 40, 34, 5, '#55627a', INK, 1.6);
  if (o.mini) return; g.tekst('spanning', 46, 26, { grootte: 14 }); g.tekst('impulsen', 40, 292, { grootte: 14, kleur: '#8a5a00' }); g.tekst('tijd', 344, 292, { uitlijn: 'right', grootte: 14 }); const lb = [[0, 460, 'los', 200], [500, 960, 'opgeteld', 164], [1000, 2000, 'getand', 116], [2050, 3300, 'glad', 42]]; lb.forEach(([a, b, tx, y]) => { if (ms > a + 150) g.tekst(tx, X((a + Math.min(b, 2900)) / 2), y - 0, { uitlijn: 'center', grootte: 14, achter: true }); });
}

/* ---------- 9. buigen en strekken ---------- */
export function armbeeld(g, h, o = {}) {
  const A = M.arm(h), e = M.ARM.e; g.vak(112, 14, 78, 32, 14, BOT, INK, 1.8); g.lijn([M.ARM.s, e], INK, 25); g.lijn([M.ARM.s, e], BOT, 20); spier(g, ...A.t, 2700 / A.tri, o.tri ? '#e0463c' : '#d99a92', .14); const p = [e[0] - A.d[0] * 16, e[1] - A.d[1] * 16]; g.lijn([p, A.hand], INK, 21); g.lijn([p, A.hand], BOT, 16); g.bol(e[0], e[1], 12, '#fffaf0', INK, 1.8); g.bol(A.hand[0], A.hand[1], 17, '#f0c9a4', INK, 1.8); spier(g, ...A.b, 2900 / A.bi, o.bi ? '#e0463c' : '#d99a92', .14); return A;
}
function antagonist(g, t, o) {
  vlak(g, ZACHT); const a = F(t, 2.6, 5.6), b = F(t, 10, 13), h = 14 + 106 * (a - b), bi = t > 2.4 && t < 7.4, tri = t > 9.8 && t < 13.6, A = armbeeld(g, h, { bi, tri }); if (o.mini) return; const mb = [(A.b[0][0] + A.b[1][0]) / 2, (A.b[0][1] + A.b[1][1]) / 2]; label(g, bi ? 'buigspier trekt samen' : tri ? 'buigspier wordt uitgerekt' : t > 7.4 && t < 9.8 ? 'geen impulsen: slap, maar kort' : 'buigspier (biceps)', 350, 64, mb[0] + 14, mb[1]); label(g, tri ? 'strekspier trekt samen' : bi ? 'strekspier wordt uitgerekt' : 'strekspier (triceps)', 350, 300, 128, 150);
}

/* ---------- 10. slokdarm ---------- */
function slokdarm(g, t, o) {
  vlak(g, '#f6ece4'); const bx = meng(40, 420, klem((t - 1) / 13)), wijd = x => 13 + 31 * Math.exp(-(((x - bx) / 46) ** 2)) - 8 * Math.exp(-(((x - bx + 78) / 34) ** 2)), X = Array.from({ length: 47 }, (_, i) => i * 10); vorm(g, [...X.map(x => [x, 165 - wijd(x)]), ...[...X].reverse().map(x => [x, 165 + wijd(x)])], '#fff6f0', '#c0776a', 3);
  for (let x = 12; x < 460; x += 21) { const kn = Math.exp(-(((x - bx + 78) / 34) ** 2)), w = wijd(x); [-1, 1].forEach(s => ovaal(g, x, 165 + s * (w + 13), 9 - kn * 1, 9 + kn * 4, kn > .4 ? '#e0463c' : '#dfa59d', INK, 1.3)); } [-1, 1].forEach(s => { const lijn = d => X.map(x => [x, 165 + s * (wijd(x) + 32 + d)]); g.lijn(lijn(0), INK, 14); g.lijn(lijn(0), '#dfa59d', 11); const V = X.filter(x => x > bx + 22 && x < bx + 104).map(x => [x, 165 + s * (wijd(x) + 32)]); if (V.length > 1) g.lijn(V, '#e0463c', 11); });
  ovaal(g, bx, 165, 46, 34, '#c99a5a', INK, 1.8); [[-16, -8], [10, 6], [20, -12], [-6, 14]].forEach(([a, b]) => ovaal(g, bx + a, 165 + b, 6, 4, '#8f6a34', null)); if (o.mini) return; if (t < 5) { label(g, 'kringspier (doorgesneden)', 300, 60, 306, 130); label(g, 'lengtespier', 300, 296, 330, 214); } if (t > 5.4 && bx > 150) { label(g, 'kringspieren trekken samen', Math.max(110, bx - 80), 60, bx - 78, 132); if (t > 8) label(g, 'lengtespieren trekken samen', Math.min(350, bx + 20), 296, Math.min(440, bx + 60), 226); }
}

/* ---------- 11. drie soorten spierweefsel ---------- */
export function weefsel(g, k, x, y, w, t) {
  if (k === 0) { const u = .5 + .5 * W(t * 2.2), q = w * .06 * u; [0, 1].forEach(r => { strepen(g, x + q, y + r * 38, w - 2 * q, 32, 12 - 1.4 * u); for (let i = 0; i < 4; i++) kern(g, x + w * (.14 + i * .24), y + r * 38 + (i % 2 ? 28 : 4), 10, 4); }); }
  if (k === 1) { const u = Math.max(0, W(t * 3.6)) ** 2, c = g.ctx; c.save(); c.translate(x + w / 2, y + 36); c.scale(1 - .06 * u, 1 + .06 * u); c.translate(-x - w / 2, -y - 36); const n = 4, b = w / n; for (let i = 0; i < n; i++) { [0, 1].forEach(r => strepen(g, x + i * b + 1, y + r * 42, b - 2, 30, 11, '#eda69b', { r: 3 })); if (i < n - 1) vorm(g, [[x + i * b + b * .55, y + 30], [x + i * b + b * .75, y + 30], [x + (i + 1) * b + b * .4, y + 42], [x + (i + 1) * b + b * .2, y + 42]], '#eda69b', INK, 1.4); kern(g, x + (i + .5) * b, y + 15, 11, 6); kern(g, x + (i + .4) * b, y + 57, 11, 6); if (i) [0, 1].forEach(r => g.lijn([[x + i * b, y + r * 42], [x + i * b + 4, y + r * 42 + 10], [x + i * b - 4, y + r * 42 + 20], [x + i * b, y + r * 42 + 30]], INK, 4)); } c.restore(); }
  if (k === 2) { const u = .5 + .5 * W(t * .8); for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const cx = x + w * (.12 + i * .25) + (r % 2) * w * .1, L = w * .15 * (1 - .22 * u), yy = y + 6 + r * 19; if (cx + L > x + w + 6) continue; vorm(g, rond([[cx - L, yy], [cx, yy - 8 - 3 * u], [cx + L, yy], [cx, yy + 8 + 3 * u], [cx - L, yy]]), '#eeb7ac', INK, 1.3); kern(g, cx, yy, 10 - 2 * u, 4); } }
}
function typen(g, t, o) {
  vlak(g, ZACHT); const nu = t < 4.6 ? 0 : t < 9.6 ? 1 : 2; [0, 1, 2].forEach(k => { const y = 14 + k * 106; g.vak(6, y - 6, 448, 98, 10, '#fff', k === nu ? '#c2352b' : '#d5dce7', k === nu ? 3 : 1.5); weefsel(g, k, 150, y + 7, 290, t); if (!o.mini) g.tekst(['skeletspier', 'hartspier', 'glad'][k], 16, y + 48, { grootte: 16 }); });
}

/* ---------- 12. gap junctions ---------- */
function gap(g, t, o) {
  vlak(g, '#eef3f8'); const a1 = F(t, 2.4, 3.4), a2 = F(t, 6.4, 8), kl = a => a > .5 ? '#fbd9b4' : '#fbeeea'; g.vak(-20, 26, 236, 278, 26, kl(a1), '#a87f2a', 5); g.vak(244, 26, 236, 278, 26, kl(a2), '#a87f2a', 5); [90, 165, 240].forEach(y => { g.ctx.fillStyle = kl(a1); g.vak(208, y - 13, 44, 26, 0, '#fff', null); [-1, 1].forEach(s => { g.vak(206, y + s * 13 - 5, 23, 10, 4, '#7fb89a', INK, 1.3); g.vak(231, y + s * 13 - 5, 23, 10, 4, '#7fb89a', INK, 1.3); }); });
  for (let i = 0; i < 15; i++) { const hx = 30 + (i * 53) % 150, hy = 52 + (i * 67) % 226, y = [90, 165, 240][i % 3], d = 3.8 + i * .28, inn = F(t, 2 + i * .05, 3 + i * .05), a = F(t, d, d + 1.2), b = F(t, d + 1.2, d + 2.2), c = F(t, d + 2.2, d + 3.4), [zx, zy] = zweef(t, i, 4), ga = i < 10, x = !ga ? hx : meng(meng(meng(hx, 196, a), 264, b), 290 + (i * 37) % 140, c), yy = !ga ? hy : meng(meng(hy, y, a), 60 + (i * 83) % 210, c), v = ga && a > 0 && c < .2 ? 0 : 1; doorzicht(g, inn, () => deeltje(g, x + zx * v, yy + zy * v, 'Na', 9)); }
  if (o.mini) return; label(g, 'hartspiercel 1', 90, 22); label(g, 'hartspiercel 2', 360, 22); if (t < 3.6) label(g, 'gap junction', 230, 316, 230, 256); if (t > 8.4) label(g, 'cel 2 trekt ook samen', 350, 316); else if (t > 3.6) label(g, 'impuls in cel 1', 100, 316);
}

/* ---------- 13. pees ---------- */
const HK = ['#c9a24a', '#e5c676', '#a87f2a'], keten = (g, x0, x1, y, A, per, k, d) => { const L = []; for (let x = x0; x <= x1; x += 4) L.push([x, y + W(x / per + k * TAU / 3) * A]); g.lijn(L, HK[k], d); };
function pees(g, t, o) {
  vlak(g, ZACHT); const f1 = 1 - F(t, 3.6, 4.4), f2 = F(t, 4, 4.8) * (1 - F(t, 7.6, 8.4)), f3 = F(t, 8, 8.8);
  if (f1 > 0) doorzicht(g, f1, () => { const n = F(t, .4, 3); [0, 1, 2].forEach(k => keten(g, 30, meng(60, 430, n), 165 + (k - 1) * 70 * (1 - F(t, .8, 3)), 20 * F(t, .8, 3), 26, k, 9)); if (!o.mini) label(g, 'drie ketens draaien in elkaar', 230, 270); });
  if (f2 > 0) doorzicht(g, f2, () => { for (let r = 0; r < 9; r++) for (let i = -1; i < 4; i++) { const v = F(t, 4.4 + r * .15, 5.6 + r * .15), x = i * 150 + (r % 4) * 37 + (1 - v) * (r % 2 ? 260 : -260); g.vak(x, 60 + r * 23, 132, 14, 7, r % 2 ? '#d9b65c' : '#e5c676', INK, 1.1); } if (!o.mini) label(g, 'fibril: veel moleculen, op een vaste rij', 230, 302); });
  if (f3 > 0) doorzicht(g, f3, () => { const d = F(t, 9.6, 11) * (1 - F(t, 12.6, 13.6)), hiel = [150, 236 - 26 * F(t, 12.6, 13.8)], teen = [330, 262], kn = [214 + 6 * d, 20], en = [206, 206 + 8 * d - 14 * F(t, 12.6, 13.8)]; g.lijn([kn, en], INK, 27); g.lijn([kn, en], BOT, 22); vorm(g, rond([[hiel[0] - 10, hiel[1] - 6], [en[0], en[1] + 4], [280, 232], [teen[0] + 40, 250], [teen[0] + 44, 266], [240, 262], [hiel[0] + 4, hiel[1] + 26], [hiel[0] - 14, hiel[1] + 14], [hiel[0] - 10, hiel[1] - 6]]), '#f0c9a4', INK, 2); g.lijn([[20, 272], [440, 272]], '#7d8794', 4); const ps = [168, 128]; spier(g, [188, 26], [ps[0], ps[1] + 10], 22, SPIER, .06); const Z = Array.from({ length: 17 }, (_, i) => [meng(ps[0], hiel[0] - 2, i / 16) + (i > 0 && i < 16 ? (i % 2 ? 6 : -6) : 0), meng(ps[1], hiel[1] + 2, i / 16)]); g.lijn(Z, INK, 7); g.lijn(Z, d > .3 ? '#ffb12e' : '#e5c676', 4.5); if (d > .1) doorzicht(g, d, () => g.pijl(330, 90, 330, 160, INK, 4)); if (o.mini) return; label(g, 'achillespees', 70, 180, 152, 186); label(g, 'kuitspier', 90, 60, 160, 74); if (t > 10 && t < 12.6) label(g, 'pees rekt iets uit', 330, 190); if (t > 12.8) label(g, 'energie komt vrij', 330, 190); });
}

/* ---------- 14. langzame en snelle vezels ---------- */
function vezeltypen(g, t, o) {
  vlak(g, ZACHT); [0, 1].forEach(k => { const y = 14 + k * 160, sp = k ? 5.2 : 2, moe = k ? F(t, 10.4, 14) : 0, pos = k ? F(t, 5.2, 6.8) : F(t, 5.2, 9.2), loop = t > 5.2; g.vak(8, y, 444, 146, 14, k ? '#f8dcd6' : '#d98077', INK, 2); if (!k) { g.lijn([[8, y + 3], [452, y + 3]], '#d9281e', 9); g.lijn([[8, y + 143], [452, y + 143]], '#d9281e', 9); } else g.lijn([[8, y + 143], [452, y + 143]], '#d9281e', 5); (k ? [40] : [40, 84, 128, 172, 216]).forEach((x, i) => mito(g, x, y + 24 + (i % 2) * 8, 1)); if (!k) for (let i = 0; i < 9; i++) { const [a, b] = zweef(t, i, 3); g.bol(250 + i * 22 + a, y + 26 + (i % 3) * 5 + b, 4.5, '#8e1f1a', null); }
    const n = 6, sch = -90 * pos; g.vak(20, y + 104, 330, 13, 4, MYO, INK, 1.4); for (let i = 0; i < n; i++) { const w = loop && moe < .9 && (pos < 1 || true) ? W(t * sp + i * 1.3) * (1 - moe) : 0; g.lijn([[44 + i * 52, y + 104], [44 + i * 52 + w * 10, y + 84]], INK, 9); g.lijn([[44 + i * 52, y + 104], [44 + i * 52 + w * 10, y + 84]], '#4f8fcf', 6); } g.lijn([[130 + sch, y + 72], [442 + sch, y + 72]], INK, 13); g.lijn([[130 + sch, y + 72], [442 + sch, y + 72]], ACT, 9); g.lijn([[442 + sch, y + 46], [442 + sch, y + 98]], INK, 5);
    if (loop) { const tel = Math.floor((Math.min(t, k ? 13 : 99) - 5.2) * (k ? 3 : 1)) + 1; if (!o.mini) g.tekst(`ATP gebruikt: ${tel}`, 438, y + 134, { uitlijn: 'right', grootte: 14, achter: true }); } if (o.mini) return; g.tekst(k ? 'snelle vezel' : 'langzame vezel', 20, y + 135, { grootte: 15, achter: true }); if (t < 5) { if (!k) { label(g, 'veel mitochondriën', 130, y + 60); label(g, 'myoglobine', 340, y + 56); } else label(g, 'weinig mitochondriën, weinig haarvaten', 230, y + 30); } if (k && t > 12) label(g, 'vermoeid', 230, y + 30); });
}

export const SPIEREN = {
  inzoomen: { l: 18, naam: 'van spier tot sarcomeer', s: [[0, 'Een skeletspier zit met pezen vast aan botten.'], [3, 'De spier bestaat uit bundels, met bindweefsel eromheen.'], [6, 'Elke bundel bevat spiervezels. Elke vezel heeft veel kernen.'], [9, 'Een spiervezel zit vol dunne draden: de myofibrillen.'], [12, 'Een myofibril heeft lichte en donkere banden. Daardoor is de spier gestreept.'], [15, 'Het stuk tussen twee Z-lijnen heet een sarcomeer.']], teken: inzoomen },
  schuiven: { l: 16.4, naam: 'een sarcomeer verkort', s: [[0, 'In rust overlappen actine en myosine maar voor een deel.'], [3.4, 'Myosine trekt actine naar het midden. De Z-lijnen komen dichter bij elkaar.'], [8.6, 'De filamenten zelf worden niet korter. Ze schuiven alleen langs elkaar.'], [11.6, 'Een andere spier trekt het sarcomeer weer uit.']], teken: schuiven },
  dwarsbrug: { l: 18, naam: 'één myosinekop aan het werk', s: [[0, 'De myosinekop staat op scherp. ADP en fosfaat zitten er nog aan.'], [2.9, 'De kop bindt aan actine. Het fosfaat laat los.'], [6.4, 'De kop klapt om en trekt actine mee. Daarna laat ook ADP los.'], [9.6, 'Een nieuw ATP bindt. Daardoor laat de kop actine los.'], [14, 'ATP wordt gesplitst. Met die energie komt de kop weer op scherp.']], teken: dwarsbrug },
  vrijmaken: { l: 14.4, naam: 'Ca²⁺ maakt de weg vrij', s: [[0, 'In rust ligt tropomyosine over de bindingsplaatsen. De koppen kunnen niet binden.'], [3.2, 'Er komen calciumionen bij. Ze binden aan troponine.'], [6, 'Troponine verandert van vorm en schuift tropomyosine opzij.'], [9.2, 'De bindingsplaatsen zijn vrij. De myosinekoppen binden aan actine.']], teken: vrijmaken },
  zenuwspier: { l: 16.4, naam: 'neuromusculaire synaps', s: [[0, 'Een impuls komt aan in het uiteinde van een motorisch axon.'], [3, 'Blaasjes geven acetylcholine af in de synapsspleet.'], [6, 'Acetylcholine opent poorten. Na⁺ stroomt de spiervezel in.'], [9, 'Er ontstaat een impuls. Die loopt over het membraan en een T-buisje in.'], [13, 'Een enzym breekt acetylcholine af. De poorten sluiten weer.']], teken: zenuwspier },
  calcium: { l: 17.6, naam: 'Ca²⁺ eruit en weer terug', s: [[0, 'In rust zit het Ca²⁺ opgeslagen in het SR, een netwerk rond de myofibrillen.'], [2.4, 'Een impuls loopt door het T-buisje. De Ca²⁺-poorten van het SR gaan open.'], [5.6, 'Ca²⁺ komt bij de filamenten. De sarcomeren verkorten.'], [9.4, 'De impulsen stoppen. Pompen brengen Ca²⁺ terug. Dat kost ATP.'], [15.2, 'De koppen laten los. De spier is ontspannen, maar nog wel kort.']], teken: calcium },
  eenheid: { l: 16.8, naam: 'motorische eenheden', s: [[0, 'Een axon vertakt naar een aantal spiervezels. Samen heet dat een motorische eenheid.'], [2, 'Alle vezels van één eenheid trekken tegelijk samen.'], [7, 'Is er meer kracht nodig? Dan doen er meer eenheden mee.'], [11, 'Grote eenheden komen er het laatst bij.']], teken: eenheid },
  optellen: { l: 18, naam: 'impulsen optellen', s: [[0, 'Eén impuls geeft één korte trekking.'], [3.2, 'Komt de tweede impuls snel, dan telt de spanning op. Dat heet summatie.'], [5.8, 'Bij meer impulsen ontspant de spier niet meer helemaal: getande tetanus.'], [11, 'Bij heel veel impulsen trekt de spier vloeiend samen: gladde tetanus.']], teken: optellen },
  antagonist: { l: 14.6, naam: 'buigen en strekken', s: [[0, 'Een spier kan alleen trekken. Daarom werken spieren in paren.'], [2.4, 'De buigspier trekt samen. De arm buigt en de strekspier rekt uit.'], [7.4, 'Zonder impulsen wordt de buigspier slap. Hij wordt niet vanzelf langer.'], [9.8, 'De strekspier trekt samen en rekt de buigspier weer uit.']], teken: antagonist },
  slokdarm: { l: 15, naam: 'gladde spieren in de slokdarm', s: [[0, 'In de wand liggen kringspieren en lengtespieren. Onderin is het glad spierweefsel.'], [5.2, 'Achter de brok trekken kringspieren samen. Ze duwen de brok vooruit.'], [8.4, 'Vóór de brok trekken lengtespieren samen. Daar wordt de slokdarm wijder.']], teken: slokdarm },
  typen: { l: 15, naam: 'drie soorten spierweefsel', s: [[0, 'Skeletspier: lange, gestreepte vezels met veel kernen. Je bestuurt ze bewust.'], [4.6, 'Hartspier: gestreepte cellen die vertakken en aan elkaar vastzitten.'], [9.6, 'Glad spierweefsel: losse, spoelvormige cellen zonder strepen. Ze werken langzaam.']], teken: typen },
  gap: { l: 13, naam: 'gap junctions in het hart', s: [[0, 'Kanaaltjes van eiwit verbinden twee hartspiercellen: gap junctions.'], [2.2, 'Er komt een impuls in de eerste cel. Er stromen positieve ionen naar binnen.'], [4.4, 'Ionen gaan door de kanaaltjes naar de buurcel.'], [8.2, 'Ook daar ontstaat een impuls. Zo trekken de cellen samen als één geheel.']], teken: gap },
  pees: { l: 15, naam: 'een sterke pees', s: [[0, 'Een collageenmolecuul bestaat uit drie ketens die om elkaar draaien.'], [4, 'Veel moleculen vormen een fibril. Veel fibrillen vormen een vezel.'], [8, 'Zo is een pees sterk als een kabel. Zet je je voet neer, dan rekt hij iets uit.'], [12.6, 'Bij het afzetten veert de pees terug. Dat spaart energie.']], teken: pees },
  vezeltypen: { l: 15.6, naam: 'langzame en snelle vezels', s: [[0, 'Langzame vezels zijn rood: veel myoglobine, haarvaten en mitochondriën.'], [5.2, 'In snelle vezels splitst myosine ATP sneller. Ze verkorten dus sneller.'], [10.4, 'Snelle vezels raken snel vermoeid. Langzame houden het lang vol.']], teken: vezeltypen },
  ...BINDPROCES
};
void ran; void membraan; void poort; void pomp; void CA;
