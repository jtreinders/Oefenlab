/* Hormonen en regelkringen – korte en lange stress van dichtbij. Bewegende doorsneden voor ../processen.js
   (vlak 460 × 330). Oranje = orthosympatische zenuw. Schematisch, niet op schaal, niet in echte tijd. */
import { klem, F, meng, INK, TAU, ovaal, vlak, label, zweef, doorzicht, rond, maat } from '../tekenhulp.js';
import { PROCES, orgaan, hormoon, vat, weefsel, cel, kern, blaasje, afgifte, kanaal, glu, ca } from '../processen.js';
import { deeltje, receptor } from '../../gedeeld/celmembraan.js';
import { zenuw, reeks, cellijf, synaps, hartje } from '../zenuwstelsel/processen.js';
import * as M from './model.js';

export const KL = { adrenaline: '#d6336c', noradrenaline: '#1f9e8f', cortisol: '#c2630a', ACTH: '#1d5fb8', ortho: '#d9822b', acetylcholine: '#5b7fd6' };
/** Optelling van een snelheid v(t), zodat een ritme zonder sprong sneller of langzamer gaat. */
const teller = (v, l) => { const L = [0]; for (let i = 1; i <= l * 50 + 50; i++) L.push(L[i - 1] + v(i / 50) / 50); return t => { const q = Math.max(0, t) * 50, i = Math.min(L.length - 2, Math.floor(q)); return meng(L[i], L[i + 1], q - i); }; };
const slag = f => Math.max(0, Math.sin((f % 1) * TAU)) ** 3;
const lb = (g, o, ...a) => { if (!o.mini) label(g, ...a); };

/* ---------- 1. de snelle route: zenuw en bijniermerg ---------- */
const Z = { hart: rond([[84, 100], [84, 130], [88, 156], [132, 152]]), hart2: rond([[132, 152], [180, 128], [236, 78], [290, 62]]), nier: rond([[84, 100], [84, 180], [88, 246], [132, 240], [190, 250], [262, 268]]), bloed: rond([[300, 270], [372, 272], [420, 236], [424, 170], [398, 120], [348, 100]]), weg: rond([[424, 170], [429, 120], [430, 60], [430, -14]]) };
const ZM = Object.fromEntries(Object.entries(Z).map(([k, L]) => [k, maat(L)])), hartF = teller(t => 1.1 + .6 * F(t, 7.6, 9) + .7 * F(t, 15.6, 17), 18);
function schrik(g, t, o) {
  vlak(g, '#f6f3ee'); g.vak(72, 100, 24, 236, 8, '#fdf1d6', '#a58a55', 2.5); orgaan(g, 'hersenen', 6, 4, 122, 106); const wek = F(t, .4, 1.4) * (1 - F(t, 4, 5.4)); if (wek) doorzicht(g, wek * .7, () => { ovaal(g, 58, 56, 13, 9, '#ffc21a', '#a55a00', 2); ovaal(g, 77, 84, 9, 18, '#ffc21a', '#a55a00', 2, -.2); });
  g.lijn([[132, 124], [132, 300]], '#d9b98a', 5); [152, 196, 240, 284].forEach(y => ovaal(g, 132, y, 12, 14, '#fbe3c0', '#a5651c', 2));
  g.lijn(Z.bloed, '#b9675d', 26); g.lijn(Z.weg, '#b9675d', 26); g.lijn(Z.bloed, '#fdeae6', 20); g.lijn(Z.weg, '#fdeae6', 20);
  hartje(g, 320, 96, .98 * (1 - .12 * slag(hartF(t)))); orgaan(g, 'bijnier', 206, 208, 132, 112);
  [['hart'], ['hart2'], ['nier']].forEach(([k]) => zenuw(g, Z[k], KL.ortho, 5)); cellijf(g, 84, 156, KL.ortho, 7); cellijf(g, 84, 240, KL.ortho, 7); cellijf(g, 132, 152, KL.ortho, 7); synaps(g, 124, 152, KL.ortho, F(t, 5, 5.6) * (1 - F(t, 8, 9)));
  reeks(g, ZM.hart, t, 1.8, 3, 5, .5, 8); reeks(g, ZM.hart2, t, 5.2, 2.6, 6, .5, 8); reeks(g, ZM.nier, t, 10, 3, 6, .5, 8);
  if (t > 7.6) for (let i = 0; i < 7; i++) { const s = 7.6 + i * .35, f = F(t, s, s + 1.2); if (f > 0) hormoon(g, meng(290, 292 + (i % 3) * 9, f), meng(62, 68 + (i * 11) % 34, f), 'noradrenaline', .6 * f); }
  if (t > 12.8) for (let i = 0; i < 14; i++) { const s = 12.8 + i * .28, f = (t - s) / 3; if (f <= 0) continue; const w = i % 2 && f > .38, p = f < .12 ? [meng(272, 306, f / .12), meng(268, 270, f / .12)] : w ? ZM.weg(klem((f - .38) / .5)) : ZM.bloed((f - .12) / .88); if (f < 1) hormoon(g, p[0], p[1] + (i % 3 - 1) * 5, 'adrenaline', .62); }
  lb(g, o, 'ruggenmerg', 48, 322); if (t > 3 && t < 9.6) lb(g, o, 'ganglion', 170, 200, 144, 160); if (t > 7.4 && t < 13) lb(g, o, 'noradrenaline', 236, 34, 288, 64); if (t < 3.4) { lb(g, o, 'hypothalamus', 190, 40, 68, 55); lb(g, o, 'hersenstam', 190, 94, 86, 84); } if (t > 9.6) lb(g, o, 'bijniermerg', 216, 214, 262, 252); lb(g, o, 'bijnierschors', 306, 326); if (t > 13.4) lb(g, o, 'adrenaline', 384, 312, 372, 280);
}
/* ---------- 2. cel in het bijniermerg ---------- */
function merg(g, t, o) {
  const c = g.ctx, ACH = KL.acetylcholine; weefsel(g); vat(g, t); cel(g, 104, 104, 346, 262, '#fbe6ec'); kern(g, 392, 262, 32);
  // zenuwuiteinde links, tegen de cel aan
  const as = rond([[24, 340], [26, 290], [44, 244]]); g.lijn(as, '#b8620f', 22); ovaal(g, 56, 214, 34, 42, '#fbd9b0', '#b8620f', 4, .25); g.lijn(as, '#fbd9b0', 14); reeks(g, maat(as), t, .3, 1.8, 4, .5, 8);
  [[44, 196, 0], [48, 224, 1], [62, 240, 2], [40, 212, 3]].forEach(([x, y, i]) => { const s = 2.2 + i * .5, f = F(t, s, s + .7), q = F(t, s + .7, s + 1.7), ey = 194 + (i % 3) * 20; if (f < 1) { const X = meng(x, 78, f), Y = meng(y, ey, f); g.bol(X, Y, 8, '#fff', '#b8620f', 2); [[-3, -2], [3, -2], [0, 3]].forEach(([a, b]) => g.bol(X + a, Y + b, 2.2, ACH, null)); } else if (t < 11) doorzicht(g, 1 - F(t, 8.6, 10.4), () => [0, 1, 2].forEach(k => g.bol(meng(84, 95, q), meng(ey, 186 + ((i * 3 + k) * 7) % 50, q), 3, ACH, null))); });
  // receptorpoort (Na⁺) en Ca²⁺-poort in de linkerwand
  const op1 = F(t, 4.4, 5) * (1 - F(t, 9.6, 10.6)), op2 = F(t, 5.4, 6) * (1 - F(t, 10.4, 11.2)); [[214, op1, '#a9da8e'], [146, op2, '#8cc4ec']].forEach(([y, d, kl]) => { c.fillStyle = '#fffdf6'; c.fillRect(96, y - 2 - 5 * d, 17, 4 + 10 * d); g.vak(93, y - 14 - 5 * d, 23, 12, 4, kl, INK, 1.3); g.vak(93, y + 2 + 5 * d, 23, 12, 4, kl, INK, 1.3); });
  for (let i = 0; i < 7; i++) { const s = 5.6 + i * .4, f = F(t, s, s + 1.5), [a, b] = zweef(t, i, 3); if (t < s && t < 5.6) ca(g, 54 + (i % 3) * 18 + a, 118 + Math.floor(i / 3) * 18 + b, 7); else if (f < .3) ca(g, meng(54 + (i % 3) * 18 + a, 84, Math.min(1, f / .3)), meng(118 + Math.floor(i / 3) * 18 + b, 146, Math.min(1, f / .3)), 7); else ca(g, meng(84, 150 + (i * 47) % 150, (f - .3) / .7) + a, meng(146, 138 + (i * 29) % 60, (f - .3) / .7) + b, 7); }
  c.save(); c.translate(38, 0); afgifte(g, t, 'adrenaline', 7.6, { n: 6, x0: 212, y0: 232, tempo: .4 }); c.restore();
  lb(g, o, 'zenuwuiteinde', 58, 280); if (t > 2.4 && t < 9) lb(g, o, 'acetylcholine', 186, 196, 100, 208); if (t > 5 && t < 9) lb(g, o, 'Ca²⁺-poort', 158, 170, 116, 150); if (t < 7.6) lb(g, o, 'adrenaline', 268, 312, 258, 280); else if (t > 10) lb(g, o, 'adrenaline', 300, 90);
}
/* ---------- 3. vier organen reageren ---------- */
const PAN = [[4, 4], [232, 4], [4, 167], [232, 167]], orgF = teller(t => 1.1 + 1.2 * F(t, 3.4, 5), 20), darmF = teller(t => 1 - .93 * F(t, 13, 15), 20);
const BOOM = [[0, 0], [16, 0], [32, 0], [8, 14], [24, 14], [-16, 0], [48, 0], [40, 14], [-8, 14], [0, 28], [32, 28], [16, 28], [56, 14], [-24, 14]];
function organen(g, t, o) {
  const c = g.ctx, B = [3, 6.4, 9.8, 13]; vlak(g, '#eef2f7');
  PAN.forEach(([x, y], i) => { const nu = t >= B[i] && t < (B[i + 1] ?? 16.4) || t >= 16.4; g.vak(x, y, 224, 159, 10, ['#fdf1ee', '#eef6fc', '#f8e3d0', '#fbf6ec'][i], nu ? '#d9822b' : '#c9d4e5', nu ? 3.5 : 1.5); c.save(); c.beginPath(); c.roundRect(x + 2, y + 2, 220, 155, 8); c.clip(); c.translate(x, y); [hart, lucht, lever, darm][i](); c.restore(); });
  function komt(i, P) { P.forEach(([x, y, x0, y0], k) => { const f = F(t, B[i] + k * .2, B[i] + 1.1 + k * .2); if (f > 0) hormoon(g, meng(x0, x, f), meng(y0, y, f), i === 3 && k % 2 ? 'noradrenaline' : 'adrenaline', .62); }); }
  function hart() { const a = F(t, 3.4, 5), s = slag(orgF(t)); hartje(g, 112, 92, .86 * (1 - (.08 + .1 * a) * s)); komt(0, [[84, 78, -10, 30], [142, 84, 234, 30], [112, 112, 60, 170]]); }
  function lucht() {
    const a = F(t, 7, 9.2), r = meng(17, 38, a), d = meng(21, 11, a), R = r + 7 + d / 2; for (let i = 0; i < 9; i++) { const h = i / 9 * TAU, L = Math.PI * R / 9 * 1.16, x = 112 + Math.cos(h) * R, y = 80 + Math.sin(h) * R; ovaal(g, x, y, L, d / 2, '#e5907f', '#9c4437', 1.6, h + Math.PI / 2); ovaal(g, x, y, 5, 2.6, '#7a2f55', null, 1, h + Math.PI / 2); }
    c.beginPath(); for (let k = 0; k <= 90; k++) { const h = k / 90 * TAU, q = r + 5 + Math.sin(h * 9) * 4 * (1 - a); c[k ? 'lineTo' : 'moveTo'](112 + Math.cos(h) * q, 80 + Math.sin(h) * q); } c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#f2b8a0'; c.lineWidth = 6; c.stroke();
    for (let i = 0; i < 12; i++) { const f = (t * .5 + i / 12) % 1, h = i * 2.4, q = (r - 4) * Math.sqrt((i + .5) / 12); g.bol(112 + Math.cos(h) * q, 80 + Math.sin(h) * q, 1.6 + 2.2 * f, `rgba(74,144,200,${.9 - .6 * f})`, null); } komt(1, [[58, 60, -10, 30], [166, 62, 234, 30], [112, 134, 60, 170]]);
  }
  function lever() {
    c.fillStyle = '#fdeae6'; c.fillRect(0, 0, 224, 40); c.fillStyle = '#c99a3c'; c.fillRect(0, 40, 224, 6); [150, 192].forEach(x => { c.fillStyle = '#fffdf6'; c.fillRect(x - 8, 38, 16, 10); [-1, 1].forEach(q => g.vak(q < 0 ? x - 14 : x + 7, 35, 7, 16, 3, '#8cc4ec', INK, 1.1)); }); receptor(g, { x: 40, y: 43, bezet: t > 10.9 });
    BOOM.forEach(([x, y], i) => { const n = BOOM.length - 1 - i, s = 11 + n * .55, f = n < 9 ? F(t, s, s + 2) : 0, X = 78 + x, Y = 96 + y, q = n % 2 ? 150 : 192; if (f <= 0) { glu(g, X, Y, 8.5); return; } const u = Math.min(1, f * 2), v = Math.max(0, f * 2 - 1), dr = Math.max(0, t - s - 2) * 26; glu(g, meng(meng(X, q, u), q, v) + dr, meng(meng(Y, 66, u), 14 + (n % 2) * 13, v), 8.5); });
    if (t > 10.9) for (let k = 0; k < 6; k++) { const f = F(t, 10.9 + k * .1, 12 + k * .1); if (f > .02 && f < .98) g.bol(meng(40, 76, f), meng(60, 90 + (k % 3) * 10, f), 3.4, '#f0b41e'); } komt(2, [[40, 28, -20, 14]]);
  }
  function darm() {
    const a = F(t, 13.4, 15), f = darmF(t), wal = x => 20 + 11 * (1 - .8 * a) * Math.sin(x / 26 - f * 3.2), P = q => Array.from({ length: 58 }, (_, i) => [i * 4 - 2, 74 + q * wal(i * 4)]); c.beginPath(); [...P(-1), ...P(1).reverse()].forEach(p => c.lineTo(...p)); c.closePath(); c.fillStyle = '#fde3dd'; c.fill(); [-1, 1].forEach(q => { g.lijn(P(q), '#b9675d', 13); g.lijn(P(q), '#f0a79b', 9); });
    for (let i = 0; i < 8; i++) { const x = ((i * 31 + f * 21) % 248) - 12; g.bol(x, 74 + ((i * 7) % 15) - 7, 5, ['#c9a227', '#8fae4a', '#b07a3c'][i % 3], INK, 1); }
    const h = meng(11, 4.5, a); g.vak(-6, 134 - h - 4, 236, h * 2 + 8, 6, '#e5907f', '#9c4437', 1.4); g.vak(-6, 134 - h, 236, h * 2, 4, '#fdeae6'); for (let i = 0; i < 6; i++) ovaal(g, ((i * 41 + f * 40) % 246) - 10, 134, 8, Math.min(5, h * .8), '#d9483f', '#8e2a24', 1); komt(3, [[60, 118, -10, 150], [110, 44, 60, -10], [168, 118, 234, 150]]);
  }
  ['hart', 'luchtweg (doorsnede)', 'lever', 'darm en bloedvat'].forEach((n, i) => lb(g, o, n, PAN[i][0] + (i === 2 ? 88 : 112), PAN[i][1] + 152, undefined, undefined, { grootte: 14 })); if (!o.mini) { if (t > 7 && t < 16) label(g, 'spier ontspant', 410, 20, 388, 42, { grootte: 13 }); if (t > 9.8 && t < 13) label(g, 'glycogeen', 42, 294, 66, 276, { grootte: 13 }); if (t > 11.6) label(g, 'glucose', 110, 184, undefined, undefined, { grootte: 13 }); }
}
/* ---------- 4. cortisol remt zijn eigen aanmaak ---------- */
const UIT = [...Array.from({ length: 15 }, (_, i) => -2.6 + i * .75), 11.4, 14.2];
function rem(g, t, o) {
  weefsel(g); vat(g, t, { n: 3 }); cel(g, 14, 104, 432, 262, '#f3edfb'); kern(g, 96, 246, 48, 1 - F(t, 7.4, 8.4));
  UIT.forEach((s, i) => { const tt = t - s; if (tt < 0 || tt > 6) return; const X = 196 + (i * 53) % 108, f = F(tt, 0, 1.6); if (tt < 1.7) { doorzicht(g, Math.min(1, tt * 3), () => blaasje(g, meng(150, X, f), meng(236, 122, f), 'CRH', 12)); return; } const p = F(tt, 1.7, 2.3); if (p < .95) { const c = g.ctx; c.beginPath(); c.arc(X, 104 + 14 * (1 - p), 12, -.5 + p * .5, Math.PI + .5 - p * .5); c.strokeStyle = '#c99a3c'; c.lineWidth = 5 * (1 - p) + .1; c.stroke(); } for (let k = 0; k < 2; k++) { const q = F(tt, 1.8 + k * .25, 3.2 + k * .25); hormoon(g, X + (k - .5) * 18 + Math.max(0, tt - 3.2) * 55, meng(112, 20 + (i * 17 + k * 23) % 36, q), 'CRH', .8); } });
  // cortisol in het bloed: eerst veel, na de remming minder
  for (let i = 0; i < 6; i++) { const w = i < 2 ? 1 : 1 - F(t, 12 + i * .3, 14 + i * .3); doorzicht(g, w, () => hormoon(g, ((i * 83 + t * 26) % 500) - 20, 18 + (i * 19) % 38, 'cortisol', .9)); }
  const a = F(t, 3.4, 5), b = F(t, 5.2, 6.8), gen = 1 - F(t, 7.4, 8.4); receptor(g, { x: meng(60, 96, b), y: meng(158, 252, b), bezet: a > .95 }); if (t > 3.2) hormoon(g, meng(meng(40, 60, a), 96, b), meng(meng(40, 144, a), 238, b), 'cortisol'); if (gen < .5) { g.bol(140, 214, 12, '#fff', '#c2352b', 3); g.lijn([[133, 214], [147, 214]], '#c2352b', 3.5); }
  // meters: hoeveel is er in het bloed?
  g.vak(306, 172, 134, 150, 10, '#fff', '#c9d4e5', 2); [['CRH', '#8e5bd0', 9.4], ['ACTH', '#4aa8dc', 10.8], ['cortisol', '#f4a23a', 12.2]].forEach(([n, kl, s], i) => { const v = 1 - .62 * F(t, s, s + 2.4), x = 314 + i * 42; g.lijn([[x, 298], [x + 26, 298]], INK, 1.5); g.vak(x + 2, 298 - v * 110, 22, v * 110, 3, kl, INK, 1.2); if (!o.mini) g.tekst(n, x + 13, 314, { uitlijn: 'center', grootte: 11 }); });
  lb(g, o, 'celkern', 96, 322); if (t < 7) lb(g, o, 'gen voor CRH aan', 100, 190); else if (t > 8) lb(g, o, 'gen uit', 176, 200); if (t > 3.6 && t < 6) lb(g, o, 'receptor', 128, 150, 76, 156); lb(g, o, 'CRH', 404, 97);
}
/* ---------- 5. spier en lever: van eiwit naar glucose ---------- */
const VRIJ = Array.from({ length: 8 }, (_, i) => ({ r: 3 + i % 2, k: 12 - Math.floor(i / 2) }));
const amino = (g, x, y, n = 1) => { g.lijn([[x - 7, y + 3], [x, y - 2], [x + 7, y + 3]], INK, 2); [-7, 0, 7].forEach((d, i) => g.bol(x + d, y + (i === 1 ? -2 : 3), 3.4, '#3b4252', null)); if (n > 0) doorzicht(g, n, () => { g.lijn([[x, y - 2], [x, y - 9]], INK, 2); g.bol(x, y - 10, 4, '#3f7fd6', INK, 1); }); };
function spierLever(g, t, o) {
  weefsel(g); g.vak(206, -10, 48, 350, 0, '#fdeae6', '#b9675d', 3); for (let i = 0; i < 4; i++) { ovaal(g, 230, ((i * 96 + t * 34) % 384) - 24, 13, 17, '#d9483f', '#8e2a24', 1.4); }
  cel(g, 8, 10, 188, 312, '#fbe0da', 22); cel(g, 264, 10, 188, 312, '#f8e3d0', 22); const gen = F(t, 2.8, 3.8); kern(g, 52, 62, 26, gen); kern(g, 408, 62, 26, gen);
  [0, 1].forEach(q => { const f = F(t, .3, 2.6); hormoon(g, meng(230, q ? 408 : 52, f), meng(30 + q * 34, 48, f), 'cortisol', .9); });
  const dik = r => VRIJ.filter((v, i) => v.r === r && t > 4.2 + i * .35).length;
  for (let r = 0; r < 5; r++) { const y = 122 + r * 42, n = 13 - dik(r), P = k => [28 + k * 12, y + Math.sin(k * .9) * 5]; g.lijn(Array.from({ length: n }, (_, k) => P(k)), '#8e3f2a', 3); for (let k = 0; k < n; k++) g.bol(...P(k), 5.6, ['#d9776a', '#e8a06a', '#b98ad0', '#e5c56a'][(k * 3 + r) % 4], INK, 1); if (r > 2 && gen > .5) { const [x] = P(n - 1); ovaal(g, x + 9, y - 13, 12, 8, '#7fc97f', INK, 1.3, .5); } }
  if (gen > .5) [[300, 106], [428, 256]].forEach(([x, y]) => ovaal(g, x, y, 18, 12, '#7fc97f', INK, 1.4));
  VRIJ.forEach((v, i) => {
    const s = 4.2 + i * .35; if (t < s) return; const x0 = 28 + v.k * 12, y0 = 122 + v.r * 42, u = F(t, s, s + 1), h = F(t, 7.8 + i * .22, 9 + i * .22), l = F(t, 9 + i * .22, 10.6 + i * .15), X = 292 + (i % 4) * 42, Y = 146 + Math.floor(i / 4) * 66;
    const n = F(t, 11.2 + (i >> 1) * .3, 12 + (i >> 1) * .3), k = F(t, 14 + (i >> 1) * .35, 15.2 + (i >> 1) * .35), x = meng(meng(meng(x0, 174, u), 230, h), X, l), y = meng(meng(meng(y0, 196 + (i % 4) * 32 - (i > 3 ? 6 : 0), u), 150 + i * 14, h), Y, l), mx = 292 + (i >> 1) % 2 * 84 + 21;
    if (k < 1) doorzicht(g, 1 - F(k, .7, 1), () => amino(g, meng(x, mx + (i % 2 ? 10 : -10), k), y, 1 - F(n, 0, .15)));
    if (n > 0 && i % 2 === 0) { const w = F(t, 12.4 + (i >> 1) * .3, 14 + (i >> 1) * .3); if (n < 1) [X, X + 42].forEach(q => g.bol(meng(q, X + 21, n), Y - 10 - 14 * n, 4, '#3f7fd6', INK, 1)); else if (w < 1 || t < 17) { const uy = meng(Y - 24, 100 + (i >> 1) * 50, w) + Math.max(0, t - 14 - (i >> 1) * .3) * 34; if (uy < 336) deeltje(g, meng(X + 21, 218 + (i % 4) * 8, w), uy, 'ureum', 7); } }
    if (i % 2 === 0) { const j = i >> 1, a = F(t, 14.8 + j * .35, 15.4 + j * .35), w = F(t, 17 + j * .35, 18.8 + j * .35); if (a > 0) glu(g, meng(mx, 240 - (j % 2) * 18, w), meng(Y, 40 + j * 40, w) + Math.max(0, t - 18.8 - j * .35) * 34, 11 * a); }
  });
  lb(g, o, 'spiercel', 140, 40); lb(g, o, 'levercel', 326, 40); lb(g, o, 'bloed', 230, 322); if (t < 7.6) lb(g, o, 'eiwit', 100, 104); if (t > 4.6 && t < 10.6) lb(g, o, 'aminozuur', t < 9.4 ? 100 : 358, t < 9.4 ? 314 : 262); if (t > 12.6 && t < 16.6) lb(g, o, 'ureum', 178, 82, 222, 104); if (t > 15.6) lb(g, o, 'glucose', 356, 268);
}
Object.assign(PROCES, {
  stSchrik: { l: 18, naam: 'de snelle route', s: [[0, 'Je schrikt. De hypothalamus en de hersenstam geven impulsen af.'], [3.4, 'Via het ruggenmerg gaan ze naar een ganglion. Een tweede zenuwcel loopt door naar het hart.'], [7.4, 'Bij de sinusknoop komt noradrenaline vrij. Het hart klopt sneller.'], [10, 'Een andere zenuw loopt door tot in het bijniermerg.'], [12.8, 'Het bijniermerg geeft adrenaline af. Het bloed brengt die naar alle organen.']], teken: schrik },
  stMerg: { l: 15, org: 'bijnier', naam: 'cel in het bijniermerg', s: [[0, 'Een orthosympatische zenuw eindigt op een cel van het bijniermerg.'], [2.2, 'Uit het uiteinde komt acetylcholine vrij. Dat bindt aan receptoren op de cel.'], [5.2, 'Poorten gaan open. Ca²⁺ stroomt de cel in.'], [7.6, 'Blaasjes met adrenaline versmelten met het celmembraan.'], [11, 'Adrenaline zit nu in het bloed. Dit duurt maar een paar seconden.']], teken: merg },
  stOrganen: { l: 20, naam: 'vier organen reageren', s: [[0, 'Rust. Het hart klopt rustig, de darm werkt door.'], [3, 'Adrenaline bindt aan receptoren. Het hart klopt sneller en krachtiger.'], [6.4, 'Spiertjes rond de luchtwegen ontspannen. Er kan meer lucht door.'], [9.8, 'De lever knipt glucose van glycogeen af en geeft die aan het bloed.'], [13, 'De darm beweegt minder en krijgt minder bloed.'], [16.4, 'Zo is er meer zuurstof en glucose voor je spieren en hersenen.']], teken: organen },
  stRem: { l: 18, org: 'hersenen', naam: 'zenuwcel in de hypothalamus', s: [[0, 'Bij stress maakt deze cel veel CRH. Daardoor stijgen ook ACTH en cortisol.'], [3.4, 'Cortisol uit het bloed gaat de cel in en bindt aan een receptor.'], [7, 'Samen remmen ze in de kern het gen voor CRH.'], [9.4, 'De cel geeft minder CRH af. Daarna dalen ook ACTH en cortisol.'], [14.4, 'Cortisol remt dus zijn eigen aanmaak: negatieve terugkoppeling.']], teken: rem },
  stSpierLever: { l: 21, naam: 'spiercel, bloed en levercel', s: [[0, 'Cortisol zet genen aan in een spiercel en in een levercel.'], [4, 'De spiercel breekt eiwitten af tot aminozuren.'], [7.8, 'Het bloed brengt de aminozuren naar de lever.'], [11, 'De lever haalt de stikstof eraf en maakt daar ureum van.'], [14, 'Van de koolstof die overblijft, maakt de lever glucose: gluconeogenese.'], [17, 'De glucose gaat naar het bloed.']], teken: spierLever }
});

/* ---------- verloop in de tijd ---------- */
export function stresstijd(g, S) {
  const b = { x: 46, y: 34, w: g.W - 62, h: g.H - 78 }, E = M.STRESS, { X, Y } = g.assen(b, { xmin: 0, xmax: 240, ymin: 0, ymax: 6, xt: [0, 60, 120, 180, 240], yt: [0, 1, 2, 3, 4, 5, 6], xl: 'tijd (minuten)', yl: 'hoeveelheid in het bloed (rust = 1)' });
  if (S.vraag && !S.letters) return; const r = M.stress({ duur: S.duur || 'kort', rem: S.rem !== false }), n = S.stil || g.RM ? 240 : Math.min(240, Math.round(g.t * 34)), x1 = X(E.start), x2 = X(E.start + E[S.duur || 'kort']);
  g.ctx.fillStyle = 'rgba(217,130,43,.16)'; g.ctx.fillRect(x1, b.y, x2 - x1, b.h); g.tekst('stress', x1 + 3, b.y + 14, { grootte: 13, kleur: '#8a4b08', achter: true }); g.lijn([[b.x, Y(1)], [b.x + b.w, Y(1)]], g.K.soft, 1.4, [5, 4]);
  const lijn = (k, kl, dik, streep) => { g.lijn(r.slice(0, n + 1).map(p => [X(p.t), Y(Math.min(6, p[k]))]), kl, dik, streep); if (n < 240) g.bol(X(r[n].t), Y(Math.min(6, r[n][k])), 5, kl); };
  if (!S.letters) lijn('acth', KL.ACTH, 2.4, [6, 5]); lijn('a', KL.adrenaline, 3.4); lijn('cort', KL.cortisol, 3.4, S.letters ? [12, 4] : []);
  if (S.letters) { g.tekst('P', X(34), Y(4), { grootte: 18, kleur: KL.adrenaline, achter: true }); g.tekst('Q', X(62), Y(r[62].cort) - 10, { grootte: 18, kleur: KL.cortisol, achter: true }); }
}
