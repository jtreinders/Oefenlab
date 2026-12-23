/* Kringlopen – wat gebeurt er echt met stikstof? Bewegende doorsneden voor ../processen.js (vlak 460 × 330).
   Schematisch en niet op schaal. Kleuren van atomen: N blauw, O rood, C donkergrijs, H wit. */
import { membraan, pomp, poort } from '../../gedeeld/celmembraan.js';

export const klem = x => Math.max(0, Math.min(1, x));
export const F = (t, a, b) => { const x = klem((t - a) / (b - a)); return x * x * (3 - 2 * x); };
/** Vaste, grillige verdeling tussen 0 en 1 (elk beeld hetzelfde). */
export const ran = (k, s = 0) => { const v = Math.sin((k + 1) * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
export const meng = (a, b, f) => a + (b - a) * f;
export const INK = '#16233b', TAU = Math.PI * 2;
export const ovaal = (g, x, y, a, b, vul, rand = INK, dik = 1.4, hoek = 0) => { const c = g.ctx; c.beginPath(); c.ellipse(x, y, Math.max(.5, a), Math.max(.5, b), hoek, 0, TAU); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dik; c.stroke(); } };
export const vlak = (g, kl, x = 0, y = 0, w = 460, h = 330) => { g.ctx.fillStyle = kl; g.ctx.fillRect(x, y, w, h); };
export const label = (g, tx, x, y, x2, y2, o = {}) => { if (x2 !== undefined) g.lijn([[x, y - 4], [x2, y2]], INK, 1.3); g.tekst(tx, x, y, { uitlijn: 'center', grootte: 14, achter: true, ...o }); };
export const zweef = (t, i, a = 4) => [Math.sin(t * .9 + i * 2.1) * a, Math.cos(t * .8 + i * 1.7) * a];
export const doorzicht = (g, a, fn) => { const c = g.ctx, o = c.globalAlpha; c.globalAlpha = o * klem(a); if (a > .01) fn(); c.globalAlpha = o; };

/* ---------- moleculen ---------- */
const KL = { N: ['#3f74d8', 8], O: ['#d8453b', 8], C: ['#4a5260', 8.5], H: ['#ffffff', 4.8], S: ['#e3b51f', 9] };
const MOL = {
  N2: ['N₂', [['N', -7, 0], ['N', 7, 0]]], O2: ['O₂', [['O', -7, 0], ['O', 7, 0]]], NO: ['NO', [['N', -7, 0], ['O', 7, 0]]],
  NH3: ['NH₃', [['H', -9, 6], ['H', 9, 6], ['H', 0, -10], ['N', 0, 0]]], NH4: ['NH₄⁺', [['H', -10, 5], ['H', 10, 5], ['H', -4, -10], ['H', 5, 10], ['N', 0, 0]]],
  NO2: ['NO₂⁻', [['O', -11, 5], ['O', 11, 5], ['N', 0, -2]]], NO3: ['NO₃⁻', [['O', -11, 6], ['O', 11, 6], ['O', 0, -12], ['N', 0, 0]]], N2O: ['N₂O', [['N', -13, 0], ['O', 13, 0], ['N', 0, 0]]],
  CO2: ['CO₂', [['O', -13, 0], ['O', 13, 0], ['C', 0, 0]]], CH4: ['CH₄', [['H', -10, 5], ['H', 10, 5], ['H', -4, -10], ['H', 5, 10], ['C', 0, 0]]], H2O: ['H₂O', [['H', -8, 6], ['H', 8, 6], ['O', 0, 0]]],
  HCO3: ['HCO₃⁻', [['O', -11, 6], ['O', 11, 6], ['O', 0, -12], ['H', 17, 11], ['C', 0, 0]]], CO3: ['CO₃²⁻', [['O', -11, 6], ['O', 11, 6], ['O', 0, -12], ['C', 0, 0]]], H: ['H⁺', [['H', 0, 0]]], H2: ['H₂', [['H', -4.5, 0], ['H', 4.5, 0]]]
};
/** Molecuul als bollen. tx = false laat de formule weg. */
export function mol(g, soort, x, y, { s = 1, hoek = 0, tx = true } = {}) {
  const c = g.ctx, [naam, A] = MOL[soort], cs = Math.cos(hoek), sn = Math.sin(hoek);
  A.forEach(([e, a, b]) => { const [kl, r] = KL[e], px = x + (a * cs - b * sn) * s, py = y + (a * sn + b * cs) * s, q = soort === 'H' ? 8 : r; g.bol(px, py, q * s, kl, INK, 1.2); if (e !== 'H') g.bol(px - r * .3 * s, py - r * .35 * s, r * .22 * s, 'rgba(255,255,255,.55)', null); });
  if (soort === 'H') { c.font = `700 ${10 * s}px "Atkinson Hyperlegible", system-ui`; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('H⁺', x, y + 3.5 * s); c.textAlign = 'left'; } else if (tx) g.tekst(naam, x, y + 26 * s, { uitlijn: 'center', grootte: 12.5, achter: true });
}
export function ion(g, tx, x, y, kl, r = 11, wit = false) { g.bol(x, y, r, kl, INK, 1.3); const c = g.ctx; c.font = `700 ${r * .85}px "Atkinson Hyperlegible", system-ui`; c.textAlign = 'center'; c.fillStyle = wit ? '#fff' : INK; c.fillText(tx, x, y + r * .3); c.textAlign = 'left'; }
export function glucose(g, x, y, r = 11) { const c = g.ctx; c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(x + r * Math.cos(i * TAU / 6), y + r * Math.sin(i * TAU / 6)); c.closePath(); c.fillStyle = '#f3d23a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke(); }
export function atp(g, x, y, s = 1) { g.vak(x - 17 * s, y - 9 * s, 34 * s, 18 * s, 9 * s, '#fbbf57', INK, 1.3); g.tekst('ATP', x, y + 4.5 * s, { uitlijn: 'center', grootte: 12 * s }); }
const AZ = ['#e98a80', '#8cc4ec', '#a9da8e', '#c9b6e4', '#f0b95a'];
/** Aminozuur: gekleurd blokje met een stikstofatoom eraan. */
export function amino(g, x, y, i = 0, { N = true, r = 10 } = {}) { if (N) { g.lijn([[x, y], [x, y - r * 1.5]], INK, 2); g.bol(x, y - r * 1.55, r * .55, KL.N[0], INK, 1.2); } g.vak(x - r, y - r * .8, r * 2, r * 1.6, 4, AZ[i % 5], INK, 1.3); }
/** Bacterie van opzij: capsule met celwand, DNA en zweephaar. */
export function bacterie(g, x, y, w, h, kl, t = 0, { staart = true, slaap = 0 } = {}) {
  if (staart) g.lijn(Array.from({ length: 16 }, (_, i) => [x + w / 2 + i * 3.4, y + Math.sin(i * .7 - t * 7 * (1 - slaap)) * 5 * Math.min(1, i / 4)]), '#7d6a4a', 2.4);
  g.vak(x - w / 2, y - h / 2, w, h, h / 2, kl, '#5a4a2e', 3); if (h > 12) g.vak(x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, h / 2 - 5, null, 'rgba(255,255,255,.55)', 2);
  g.lijn(Array.from({ length: 61 }, (_, i) => { const a = i * TAU / 60, r = 1 + .28 * Math.sin(a * 5); return [x - w * .2 + Math.cos(a) * w * .13 * r, y - h * .06 + Math.sin(a) * h * .2 * r]; }), 'rgba(80,50,130,.6)', 1.8);
}
const korrels = (g, y0, kl, rand, n = 62, r0 = 13) => { for (let i = 0; i < n; i++) { const x = ran(i) * 480 - 10, y = y0 + ran(i, 7) * (344 - y0); ovaal(g, x, y, r0 + (i * 7) % 9, r0 * .7 + (i * 5) % 7, kl[i % kl.length], rand, 1.2, i); } };
export const bodem = (g, y0 = 0, nat = false) => { vlak(g, nat ? '#7d8f95' : '#e9d8bd', 0, y0, 460, 330 - y0); korrels(g, y0 + 14, ['#b08a5c', '#9c774b', '#c39d6d'], '#7b5a35'); };
/** Rustig vlak in de bodem waarin je een cel groot kunt tekenen. */
const porie = (g, nat = false) => { bodem(g, 0, nat); g.vak(18, 18, 424, 294, 34, nat ? '#cfe3ea' : '#f7efe1', '#7b5a35', 2); };
const pad = (P, f) => { const n = P.length - 1, q = klem(f) * n, i = Math.min(n - 1, Math.floor(q)), u = q - i; return [meng(P[i][0], P[i + 1][0], u), meng(P[i][1], P[i + 1][1], u)]; };
function bladrand(g, y) { const c = g.ctx; c.beginPath(); c.moveTo(0, 0); c.lineTo(460, 0); for (let x = 460; x >= 0; x -= 20) c.lineTo(x, y + Math.sin(x * .06) * 8 + (x % 60 ? 0 : 7)); c.closePath(); c.fillStyle = '#b5813f'; c.fill(); c.strokeStyle = '#74491b'; c.lineWidth = 2.4; c.stroke(); g.lijn([[0, y * .4], [230, y * .52], [460, y * .35]], '#8d5d28', 3); [60, 150, 250, 340, 420].forEach(x => g.lijn([[x, y * .45], [x + 26, y - 4]], '#8d5d28', 1.8)); }
function wortel(g) {
  const c = g.ctx; bodem(g, 60); vlak(g, '#d8ecfb', 0, 0, 460, 60); g.lijn([[0, 60], [460, 60]], '#6a9a45', 7);
  const W = (p, d) => { g.lijn(p, '#8a6a3c', d + 3); g.lijn(p, '#f1e2bf', d); }; W([[230, 60], [232, 120], [222, 190], [236, 250], [230, 326]], 15); W([[230, 110], [170, 150], [120, 160], [60, 200]], 7); W([[226, 180], [290, 210], [340, 215], [410, 260]], 7); W([[232, 236], [180, 270], [120, 300]], 6); W([[231, 130], [300, 140], [380, 130]], 6);
  [[150, 154], [100, 176], [205, 128], [300, 212], [356, 226], [160, 282], [320, 140], [262, 134], [236, 210]].forEach(([x, y], i) => { ovaal(g, x, y + 9, 15 + i % 3 * 2, 13 + i % 2 * 2, '#eeb9a2', '#a7654a', 2); ovaal(g, x - 4, y + 5, 4, 3, 'rgba(255,255,255,.6)', null); });
  [-1, 1].forEach(s => { g.lijn([[230, 60], [230, 24]], '#4c8a35', 6); [[34, 26], [22, 8], [44, 6]].forEach(([dx, dy]) => ovaal(g, 230 + s * dx, dy + 6, 17, 10, '#69b34c', '#38702a', 1.6, s * .4)); });
}

export const STIKSTOF = {
  binding: { l: 23, naam: 'wortelknolletje van een klaverplant', s: [[0, 'In knolletjes op de wortel leven stikstofbindende bacteriën.'], [4, 'De plant geeft suiker. De bacterie maakt daar ATP van.'], [8, 'N₂ uit de lucht past in het enzym nitrogenase.'], [11, 'ATP en waterstof breken de drievoudige binding. Dat kost veel energie.'], [16, 'Er ontstaat NH₃. Dat neemt H⁺ op en wordt NH₄⁺.'], [19, 'De plant maakt er aminozuren van. Zo hebben beide voordeel.']], teken(g, t, o) {
    const z = F(t, 2.4, 4); if (z < 1) { const c = g.ctx; c.save(); const s = 1 + z * 8; c.translate(150 * (1 - s) * z + 0, 163 * (1 - s) * z); c.scale(meng(1, s, z), meng(1, s, z)); wortel(g); c.restore(); if (!o.mini && t < 2.4) { label(g, 'wortelknolletjes', 356, 288, 356, 246); } if (z < .02) return; }
    doorzicht(g, F(z, .3, 1), () => {
      vlak(g, '#e3f1d3'); g.vak(-20, -40, 500, 96, 20, '#cfe6b5', '#5d8f3c', 4); ovaal(g, 236, 196, 206, 116, '#f3c3b2', '#a85a44', 4); ovaal(g, 236, 196, 198, 108, null, 'rgba(255,255,255,.6)', 2);
      if (!o.mini) { label(g, 'plantencel', 60, 24); label(g, 'bacterie', 396, 306, 372, 270); }
      for (let i = 0; i < 4; i++) { const f = F(t, 4 + i * .55, 5.6 + i * .55), a = F(t, 5.9 + i * .55, 6.6 + i * .55); if (f > 0 && a < 1) doorzicht(g, 1 - a, () => glucose(g, meng(130 + i * 56, 96 + i * 12, f), meng(28, 170, f), 11)); }
      if (t > 5.8) for (let i = 0; i < 8; i++) { const v = F(t, 6 + i * .22, 6.6 + i * .22), n = F(t, 11 + i * .4, 12 + i * .4); if (v > 0 && n < 1) doorzicht(g, v * (1 - n * .8), () => atp(g, meng(92 + (i % 2) * 40, 186, n), meng(150 + Math.floor(i / 2) * 27, 206, n), .9)); }
      // enzym met holte
      const druk = t > 11 && t < 16 ? 1 + Math.sin(t * 9) * .02 : 1; ovaal(g, 214, 222, 44 * druk, 38, '#b79ae0', '#5b3b8c', 2.4); ovaal(g, 296, 222, 44 * druk, 38, '#a583d6', '#5b3b8c', 2.4); ovaal(g, 255, 196, 27, 20, '#f3c3b2', null); if (!o.mini) label(g, 'nitrogenase', 256, 284, 256, 256);
      const inN = F(t, 8, 10.4), uit = F(t, 15.4, 17.4), weg = F(t, 18.6, 20.6);
      if (t < 11.2) mol(g, 'N2', meng(430, 255, inN), meng(90, 194, inN), { tx: inN < .9 });
      else if (t < 15.4) { const d = meng(7, 17, F(t, 12, 15)), n = 3 - Math.floor(F(t, 11.6, 15) * 2.99); for (let k = 0; k < n; k++) g.lijn([[255 - d, 194 + (k - 1) * 5], [255 + d, 194 + (k - 1) * 5]], INK, 2); [-1, 1].forEach(s => { for (let k = 0; k < 3; k++) { const f = F(t, 12 + k * .9, 13 + k * .9), hx = 255 + s * (d + [9, -1, 5][k]), hy = 194 + [5, -12, 13][k]; if (f > 0) g.bol(meng(255 + s * 130, hx, f), meng(130 + k * 22, hy, f), 5, '#fff', INK, 1.2); } g.bol(255 + s * d, 194, 9, KL.N[0], INK, 1.3); }); }
      else [-1, 1].forEach((s, i) => { const x = meng(meng(255 + s * 17, 255 + s * 66, uit), 236 + s * 70, weg), y = meng(meng(194, 132, uit), 26, weg), b = F(t, 17 + i * .3, 18 + i * .3), az = F(t, 20.4, 21.4); if (b < 1 && t > 16.6) mol(g, 'H', meng(x + s * 60, x + s * 9, b), y - 4); if (az < 1) doorzicht(g, 1 - az, () => mol(g, b < 1 ? 'NH3' : 'NH4', x, y, { tx: weg < .2 })); if (az > 0) doorzicht(g, az, () => [0, 1, 2].slice(0, 2).forEach(k => amino(g, x + (k - .5) * 24, y + 8, i * 2 + k, { r: 11 }))); });
      if (t > 20.6 && !o.mini) label(g, 'aminozuren', 376, 40);
    });
  } },
  ammonificatie: { l: 16, naam: 'rottend blad in de bodem', s: [[0, 'Een dood blad bevat eiwit. Daar zit stikstof in.'], [3, 'Een bacterie geeft enzymen af. Die knippen het eiwit in aminozuren.'], [7, 'De bacterie neemt aminozuren op en verbrandt een deel.'], [10.5, 'Wat over is aan stikstof komt vrij als NH₃.'], [13, 'In vochtige grond wordt dat NH₄⁺. Dit heet ammonificatie.']], teken(g, t, o) {
    porie(g); bladrand(g, 78); if (!o.mini) label(g, 'dood blad', 62, 30); bacterie(g, 226, 236, 176, 84, '#d9b27a', t); if (!o.mini) label(g, 'rottingsbacterie', 100, 304);
    for (let k = 0; k < 9; k++) { const los = F(t, 4.4 + (k % 3) * .7, 5.6 + (k % 3) * .7), inn = k < 4 ? F(t, 7.2 + k * .5, 9 + k * .5) : 0, x0 = 108 + k * 27, y0 = 118 + Math.sin(k * .9) * 9, x = meng(x0 + los * ((k % 3) - 1) * 9, 180 + k * 26, inn), y = meng(y0 + los * (6 + (k % 2) * 8), 238, inn); if (k < 8 && los < .3 && t < 5.4) g.lijn([[x0, y0], [x0 + 27, 118 + Math.sin((k + 1) * .9) * 9]], INK, 3); const v = k < 4 ? F(t, 10 + k * .3, 10.8 + k * .3) : 0; if (v < 1) doorzicht(g, 1 - v, () => amino(g, x, y, k)); }
    if (!o.mini && t < 4) label(g, 'eiwit', 398, 124);
    [0, 1, 2].forEach(k => { const f = F(t, 3 + k * .5, 4.3 + k * .5), x = meng(200 + k * 34, 148 + k * 80, f), y = meng(204, 138, f); if (f > 0 && t < 9) { const c = g.ctx, op = .25 + Math.abs(Math.sin(t * 6)) * .35; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 11, -Math.PI / 2 + op, -Math.PI / 2 - op + TAU); c.closePath(); c.fillStyle = '#7aa23a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke(); } }); if (!o.mini && t > 3.6 && t < 7) label(g, 'enzym', 400, 160);
    [0, 1, 2, 3].forEach(k => { const s = 10.6 + k * .4, f = F(t, s, s + 1.8), b = F(t, 13 + k * .25, 14 + k * .25), x = meng(200 + k * 20, [66, 158, 324, 400][k], f), y = meng(230, [230, 170, 178, 262][k], f); if (f > 0) { mol(g, b < 1 ? 'NH3' : 'NH4', x, y); if (b < 1 && t > 12.8) mol(g, 'H', meng(x + 40, x + 9, b), y - 12); } });
  } },
  nitrificatie: { l: 20, naam: 'twee soorten bacteriën in luchtige grond', s: [[0, 'NH₄⁺ gaat de nitrietbacterie in.'], [3.5, 'Die laat het met zuurstof reageren. Er ontstaat nitriet: NO₂⁻.'], [8, 'Een nitraatbacterie neemt het nitriet op.'], [10.5, 'Met nog meer zuurstof ontstaat nitraat: NO₃⁻.'], [14.5, 'Met de energie maken ze glucose uit CO₂. Dat heet chemosynthese.']], teken(g, t, o) {
    porie(g); bacterie(g, 128, 176, 178, 156, '#a9d3c0', t, { staart: false }); bacterie(g, 334, 176, 178, 156, '#c6b8e6', t + 1, { staart: false }); if (!o.mini) { label(g, 'nitrietbacterie', 128, 280); label(g, 'nitraatbacterie', 334, 280); label(g, 'lucht tussen de korrels', 230, 44); }
    [0, 1].forEach(i => {
      const d = i * .7, a = F(t, .4 + d, 3 + d), r1 = t > 5.4 + d, b = F(t, 6.4 + d, 8 + d), c = F(t, 8.2 + d, 10 + d), r2 = t > 12.2 + d, e = F(t, 13 + d, 14.6 + d), y0 = 138 + i * 64;
      let x, y; if (!r1) { x = meng(-14, 116, a); y = meng(120 + i * 110, y0, a); } else if (b < 1) { x = meng(116, 230, b); y = y0; } else if (!r2) { x = meng(230, 328, c); y = y0; } else { x = meng(328, 412, e); y = meng(y0, 62 + i * 224, e); }
      mol(g, !r1 ? 'NH4' : !r2 ? 'NO2' : 'NO3', x, y, { s: .95 });
      const o1 = F(t, 3.6 + d, 5.4 + d), o2 = F(t, 10.6 + d, 12.2 + d); if (t > 3 && o1 < 1) mol(g, 'O2', meng(60 + i * 130, 152, o1), meng(66, y0 - 6, o1), { tx: o1 < .5 }); if (t > 10 && o2 < 1) mol(g, 'O2', meng(290 + i * 90, 358, o2), meng(66, y0 - 6, o2), { tx: o2 < .5 });
      [[5.4, 116], [12.2, 328]].forEach(([s, fx]) => { const q = t - s - d; if (q > 0 && q < .9) ovaal(g, fx, y0, 14 + q * 34, 12 + q * 28, null, `rgba(240,150,30,${1 - q})`, 5); });
    });
    if (t > 14.5) [[128, 0], [334, 1]].forEach(([x, i]) => { for (let k = 0; k < 3; k++) { const f = F(t, 14.6 + k * .5, 16.4 + k * .5); if (f < 1) mol(g, 'CO2', meng(x - 50 + k * 50, x - 6, f), meng(290, 180, f), { s: .8, tx: f < .4 }); } const m = F(t, 16.6, 17.6); if (m > 0) { glucose(g, x, 176, 17 * m); if (!o.mini) label(g, 'glucose', x, 210); } });
  } },
  denitrificatie: { l: 18, naam: 'natte grond zonder zuurstof', s: [[0, 'Water vult de poriën. De bacteriën gebruiken de laatste zuurstof.'], [4, 'Denitrificerende bacteriën gebruiken nu nitraat om glucose te verbranden.'], [8, 'Ze halen stap voor stap de O-atomen van nitraat af.'], [12, 'Er blijft N₂ over. Dat borrelt naar de lucht.'], [15, 'Soms stopt het bij N₂O, een sterk broeikasgas.']], teken(g, t, o) {
    const nat = F(t, 0, 2.4); porie(g, false); doorzicht(g, nat, () => porie(g, true)); if (nat < 1) { const y = meng(18, 312, nat); vlak(g, 'rgba(90,150,190,.35)', 18, 18, 424, Math.max(0, y - 18)); }
    bacterie(g, 222, 204, 216, 108, '#e0a99a', t); if (!o.mini) label(g, 'denitrificerende bacterie', 128, 294); [0, 1, 2].forEach(k => { const v = 1 - F(t, 1.6 + k * .7, 2.8 + k * .7); if (v > 0) doorzicht(g, v, () => mol(g, 'O2', 100 + k * 120, 70 + (k % 2) * 30)); });
    for (let k = 0; k < 2; k++) { const v = 1 - F(t, 8 + k * 3, 10 + k * 3); if (t > 3.4) doorzicht(g, v, () => glucose(g, 168 + k * 34, 242, 12)); }
    const a = [F(t, 4, 6.6), F(t, 4.5, 7.1)], n = Math.min(3, Math.floor(Math.max(0, t - 8) / 1.15)), vorm = ['NO3', 'NO2', 'NO', 'N2O'][Math.min(3, n)];
    if (t < 11.6) [0, 1].forEach(i => { if (n >= 3) return; mol(g, vorm, meng(-10, 200 + i * 66, a[i]), meng(110 + i * 80, 196, a[i]), { s: 1.05 }); });
    for (let k = 0; k < 6; k++) { const s = 8.6 + Math.floor(k / 2) * 1.15, f = F(t, s, s + 1.8); if (t > s && f < 1) { mol(g, 'H2O', meng(200 + (k % 2) * 66, 60 + (k % 2) * 350, f), meng(180, 120 + k * 12, f), { s: .8 }); } }
    if (t > 11.4) { const p = F(t, 11.4, 12.4), n2o = t > 15; for (let k = 0; k < (n2o ? 5 : 3); k++) { const s = 12 + k * .7, u = (t - s) / 3.4; if (u < 0 || u > 1) continue; const y = meng(196, 26, u); g.bol(200 + (k % 3) * 34 + Math.sin(u * 9 + k) * 6, y, 21, 'rgba(255,255,255,.75)', '#7fb0c6', 1.6); mol(g, n2o && k > 2 ? 'N2O' : 'N2', 200 + (k % 3) * 34 + Math.sin(u * 9 + k) * 6, y, { s: .85, tx: false }); } if (!o.mini && p > .5) label(g, n2o ? 'N₂O (lachgas)' : 'N₂', 370, 70); }
  } },
  opname: { l: 17, naam: 'wortelhaar van een plant', s: [[0, 'Een pomp in het celmembraan brengt H⁺ naar buiten. Dat kost ATP.'], [4, 'H⁺ stroomt terug en neemt nitraat mee: actief transport.'], [8.5, 'In de plant wordt nitraat omgezet in NH₄⁺.'], [12, 'Met glucose maakt de plant aminozuren: stikstofassimilatie.'], [14.5, 'Aminozuren vormen eiwitten voor nieuwe cellen.']], teken(g, t, o) {
    bodem(g, 0); vlak(g, 'rgba(214,232,240,.75)', 0, 0, 460, 96); vlak(g, '#eaf5dc', 0, 128, 460, 202); membraan(g, { x: 0, y: 96, w: 460, h: 34 }); if (!o.mini) { label(g, 'bodemwater', 62, 24); label(g, 'wortelcel', 54, 320); }
    pomp(g, { x: 96, y: 96, h: 34, fase: (t * .5) % 1 }); const open = t > 3.8 && t < 9; poort(g, { x: 286, y: 96, h: 34, stand: open ? 'open' : 'dicht', b: 18 });
    for (let k = 0; k < 7; k++) { const s = .4 + k * .5, f = klem((t - s) / 1.7), z = zweef(t, k); if (!(k < 3 && t > 4.6 + k * 1.1)) { const [x, y] = pad([[70 + (k * 23) % 60, 176 + (k * 31) % 60], [96, 156], [96, 72], [96 + (k * 47) % 240, 24 + (k * 19) % 40]], f); mol(g, 'H', x + z[0] * f, y + z[1] * f); } }
    for (let k = 0; k < 3; k++) { const s = 4.2 + k * 1.1, f = F(t, s, s + 2.2), red = F(t, 8.6 + k * .7, 10 + k * .7), am = F(t, 12 + k * .4, 13 + k * .4), P = [[210 + k * 60, 52], [286, 78], [286, 142], [200 + k * 76, 200]], [x, y] = pad(P, f); if (am < 1) doorzicht(g, 1 - am, () => mol(g, red < .6 ? 'NO3' : 'NH4', x, y)); if (f > 0 && f < 1) mol(g, 'H', x + 20, y - 10); if (red > .1 && red < .9) ovaal(g, x, y, 14 + red * 26, 12 + red * 22, null, `rgba(240,150,30,${1 - red})`, 4); if (am > 0) doorzicht(g, am, () => { const q = F(t, 14.6, 16); amino(g, meng(x, 236 + k * 26, q), meng(y, 256, q), k, { r: 12 }); }); }
    if (t > 11 && t < 13.2) for (let k = 0; k < 3; k++) glucose(g, 200 + k * 76, meng(304, 214, F(t, 11.2, 12.6)), 11); if (t > 14.6) { const q = F(t, 14.6, 16); [-2, -1, 3, 4].forEach((k, i) => amino(g, meng(k < 0 ? -20 : 480, 236 + k * 26, q), 256, i + 3, { r: 12 })); if (!o.mini && q > .8) label(g, 'eiwit', 262, 300); }
  } },
  uitspoelen: { l: 14, naam: 'kleideeltjes in de bodem na veel regen', s: [[0, 'Kleideeltjes zijn negatief geladen. NH₄⁺ en K⁺ blijven eraan vast.'], [4, 'Nitraat is ook negatief. Klei stoot het af.'], [7, 'Regenwater neemt het nitraat mee naar beneden: uitspoeling.'], [10.5, 'Zo komt nitraat in het grondwater en in sloten.']], teken(g, t, o) {
    klei(g, o); const V = [['NH₄⁺', '#8cc4ec'], ['K⁺', '#f0a030'], ['Ca²⁺', '#d9d2f2']]; PLEK.forEach(([x, y], i) => ion(g, V[i % 3][0], x, y, V[i % 3][1], 13));
    for (let k = 0; k < 6; k++) { const d = F(t, 4 + (k % 3) * .3, 5.4 + (k % 3) * .3), val = Math.max(0, t - 7 - k * .45), x0 = [150, 304, 236, 168, 320, 244][k], y0 = 70 + Math.floor(k / 3) * 74 + (k % 3 === 1 ? 26 : 0), x = meng(x0, [184, 230, 276, 200, 262, 230][k], d), y = y0 + val * val * 9 + val * 16; const na = F(val * val * 9 + val * 16 + y0, 300, 700); mol(g, 'NO3', meng(x, 70 + k * 64, na) + Math.sin(t + k) * 5 * na, Math.min(308, y), { s: .85, tx: k < 3 && y < 280 }); }
    if (t > 6.4) for (let i = 0; i < 26; i++) { const y = ((i * 61 + t * 190) % 330), x = 166 + (i * 29) % 130; g.lijn([[x, y], [x, y + 10]], '#4a90c8', 2.4); } if (!o.mini) label(g, 'grondwater', 70, 282);
  } },
  verzuren: { l: 18, naam: 'bodem die verzuurt', s: [[0, 'Kleideeltjes houden voedingsstoffen vast: Ca²⁺, Mg²⁺ en K⁺.'], [3.5, 'Uit NH₃ en NOₓ ontstaat zuur. Er komt H⁺ in de bodem.'], [6.5, 'H⁺ verdringt de voedingsstoffen. Die spoelen weg.'], [11, 'In zure grond lost aluminium op: Al³⁺.'], [14, 'Al³⁺ beschadigt de wortels. De plant neemt minder op.']], teken(g, t, o) {
    klei(g, o, true); const V = [['Ca²⁺', '#8cc4ec'], ['Mg²⁺', '#a9da8e'], ['K⁺', '#f0a030']], ziek = F(t, 14.4, 16.6), c = g.ctx;
    const w = [[230, 0], [236, 60], [226, 120], [232, 176]]; g.lijn(w, '#8a6a3c', 29); g.lijn(w, ziek > .5 ? '#b98a57' : '#f1e2bf', 24); doorzicht(g, ziek, () => { g.lijn(w.slice(1), '#8f5b30', 24); }); [0, 1, 2, 3, 4].forEach(i => [-1, 1].forEach(s => g.lijn([[230 + s * 12, 36 + i * 26], [230 + s * (12 + 22 * (1 - ziek * .75)), 44 + i * 26]], ziek > .5 ? '#8f5b30' : '#cdb98c', 3))); if (!o.mini) label(g, 'wortel', 300, 26, 246, 22);
    PLEK.forEach(([x, y], i) => { const s = 6.6 + i * .38, h = F(t, s - 2.2, s), los = Math.max(0, t - s); const v = los * los * 22 + los * 12; if (y + v < 345) ion(g, V[i % 3][0], x + (x < 230 ? 1 : -1) * Math.min(34, los * 26), y + v, V[i % 3][1], 13); if (h > 0) mol(g, 'H', meng(150 + (i * 43) % 190, x, h), meng(-12, y, h), { s: 1.35 }); });
    if (t > 11) for (let k = 0; k < 6; k++) { const f = F(t, 11 + k * .35, 14.2 + k * .35), l = k % 2; ion(g, 'Al³⁺', meng(l ? 384 : 76, 230 + (l ? 1 : -1) * (24 + (k % 3) * 5), f), meng(70 + k * 34, 62 + k * 22, f), '#9aa1ac', 14); }
    if (!o.mini) { g.vak(352, 286, 102, 38, 8, '#fff', g.K.line, 1.5); g.tekst(`pH ${String((6 - 2.2 * F(t, 4, 13)).toFixed(1)).replace('.', ',')}`, 403, 311, { uitlijn: 'center', grootte: 18, kleur: t > 9 ? g.K.rood : INK }); } c.globalAlpha = 1;
  } },
  fabriek: { l: 15, naam: 'kunstmestfabriek', s: [[0, 'N₂ komt uit de lucht. H₂ wordt meestal gemaakt uit aardgas.'], [3.5, 'Bij ongeveer 450 °C en hoge druk hechten de gassen aan ijzer.'], [6.5, 'Op het ijzer gaan de bindingen los en ontstaan nieuwe.'], [10.5, 'Er komt NH₃ vrij. Daar maakt de fabriek kunstmest van.']], teken(g, t, o) {
    vlak(g, '#eef1f6'); g.vak(40, 20, 380, 286, 60, '#d3dae6', '#5e6b80', 6); g.vak(54, 34, 352, 258, 48, '#fdf0e3', '#8b97aa', 2); for (let i = 0; i < 9; i++) for (let k = 0; k < 2; k++) g.bol(74 + i * 39 + k * 19, 262 + k * 20, 20, k ? '#a8795a' : '#c08d69', '#6e4a30', 1.5); if (!o.mini) label(g, 'ijzer als katalysator', 230, 316);
    const hecht = F(t, 3.6, 6), los = F(t, 6.4, 8), bouw = F(t, 8, 10.2), weg = F(t, 10.6, 13); if (hecht < 1) { [0, 1].forEach(i => mol(g, 'N2', meng(110 + i * 220, 150 + i * 150, hecht) + (1 - hecht) * Math.sin(t * 3 + i) * 12, meng(90 + i * 24, 230, hecht), { tx: hecht < .5 })); for (let k = 0; k < 6; k++) mol(g, 'H2', meng(90 + k * 58, 92 + k * 55, hecht) + (1 - hecht) * Math.cos(t * 4 + k) * 10, meng(150 + (k % 2) * 34, 234, hecht), { tx: hecht < .5 && k < 2 }); }
    else for (let m = 0; m < 4; m++) { const bx = 100 + m * 86, nx = meng(meng((m < 2 ? 143 : 293) + (m % 2 ? 7 : -7), bx, los), bx, bouw), y = meng(230, 110 + (m % 2) * 36, weg), wx = weg * Math.sin(t * 2 + m) * 8; [[-9, 6], [9, 6], [0, -10]].forEach(([dx, dy], k) => { const i = m * 3 + k, hx = 88 + i * 26, f = bouw; g.bol(meng(hx, nx + dx, f) + wx, meng(236, y + dy, f), 5, '#fff', INK, 1.2); }); g.bol(nx + wx, y, 8.5, KL.N[0], INK, 1.3); if (weg > .5) g.tekst('NH₃', nx + wx, y + 28, { uitlijn: 'center', grootte: 13, achter: true }); }
  } }
};
const PLEK = [[92, 96], [104, 142], [88, 190], [100, 236], [368, 96], [356, 142], [372, 190], [360, 236]];
function klei(g, o, leeg) {
  vlak(g, '#ead9bd'); if (!leeg) { vlak(g, '#a9cfe6', 0, 288, 460, 42); g.lijn([[0, 288], [460, 288]], '#4a90c8', 2); }
  [[-10, 74, 90, 186], [380, 74, 90, 186]].forEach(([x, y, w, h]) => { g.vak(x, y, w, h, 16, '#b98b62', '#74512f', 3); for (let i = 1; i < 5; i++) g.lijn([[x + 8, y + i * h / 5], [x + w - 8, y + i * h / 5]], '#94683f', 2); for (let i = 0; i < 7; i++) g.tekst('−', x < 0 ? 58 : 402, y + 24 + i * 25, { uitlijn: 'center', grootte: 22, kleur: '#fff' }); }); if (!o.mini) label(g, 'klei', 34, 62);
}
