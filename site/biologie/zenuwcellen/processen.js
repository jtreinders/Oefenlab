/* Zenuwcellen – wat gebeurt er echt? Bewegende doorsneden voor ../processen.js (vlak 460 × 330). Schematisch, niet op schaal. */
import { klem, F, ran, meng, INK, ovaal, vlak, label, zweef, doorzicht, pad } from '../tekenhulp.js';
import { membraan, poort, deeltje } from '../../gedeeld/celmembraan.js';

const RUST = [225, 234, 250], AAN = [255, 214, 120], tint = f => `rgb(${RUST.map((q, i) => Math.round(q + (AAN[i] - q) * klem(f))).join(',')})`;
const teken = (g, s, x, y, kl) => g.tekst(s, x, y, { uitlijn: 'center', grootte: 19, kleur: kl });
const NA = '#a9da8e', KA = '#f6cf8e', B0 = 84, B1 = 108, O0 = 226, O1 = 250; // bovenste en onderste membraan
/** Na⁺ door een poort op x: van buiten (y0) naar binnen (y1). */
const doorheen = (g, soort, x, y0, y1, t, begin, n, stap, duur = 1, r = 9) => { for (let i = 0; i < n; i++) { const u = (t - begin - i * stap) / duur; if (u > 0 && u < 1) doorzicht(g, Math.min(1, u * 6, (1 - u) * 6), () => deeltje(g, x, meng(y0, y1, u), soort, r)); } };

/* ---------- axon zonder myeline: poort na poort ---------- */
const XN = [46, 138, 230, 322, 414], XK = [92, 184, 276, 368], WACHT = 1.25, START = 2.4;
function stukje(g, t, o) {
  const u = x => t - START - (x - 46) / 92 * WACHT, hoog = x => { const q = u(x); return F(q, 0, .5) * (1 - F(q, 1.1, 1.9)); }; vlak(g, '#eef6ee');
  for (let x = 0; x < 460; x += 10) vlak(g, tint(hoog(x)), x, B1 - 4, 11, O0 - B1 + 8); membraan(g, { x: 0, y: B0, w: 460, h: 24 }); membraan(g, { x: 0, y: O0, w: 460, h: 24 });
  for (let i = 0; i < 9; i++) { const q = zweef(t, i, 4); deeltje(g, 26 + i * 51 + q[0], 24 + (i % 3) * 14 + q[1] * .6, 'Na', 9); } for (let i = 0; i < 9; i++) { const q = zweef(t, i + 9, 4); deeltje(g, 22 + i * 52 + q[0], 196 + (i % 2) * 14 + q[1] * .6, 'K', 9); }
  XN.forEach((x, i) => { const q = u(x), s = q > 0 && q < 1.1 ? 'open' : q >= 1.1 && q < 4 ? 'geblokkeerd' : 'dicht'; poort(g, { x, y: B0, h: 24, stand: s, kleur: NA, b: 12 }); doorheen(g, 'Na', x, 48, 156, t, START + i * WACHT + .05, 4, .22, .95); });
  XK.forEach((x, i) => { const b = START + (i + .5) * WACHT + 1.1; poort(g, { x, y: B0, h: 24, stand: t > b && t < b + 1.5 ? 'open' : 'dicht', kleur: KA, b: 9 }); doorheen(g, 'K', x, 164, 46, t, b + .05, 3, .3, .95); });
  for (let i = 0; i < 10; i++) { const x = 23 + i * 46, f = hoog(x); teken(g, f > .5 ? '+' : '−', x, 186, f > .5 ? '#b3261e' : '#1d4fd8'); }
  if (t > START + .6 && t < 9.4) { const x = meng(46, 414, (t - START - .6) / (WACHT * 4)); if (x < 440) g.pijl(x, 290, x + 44, 290, '#c2410c', 5); }
  if (o.mini) return; label(g, 'buiten', 34, 72); if (t < 2.4) { label(g, 'binnen in het axon', 380, 138); label(g, 'Na⁺-poort', 138, 316, 138, 118); label(g, 'K⁺-poort', 276, 316, 276, 118); } if (t > 8.6 && t < 11.3) label(g, 'even geblokkeerd', 380, 316, 413, 130);
}
/* ---------- axon met myeline ---------- */
const KNOOP = [44, 230, 416];
function rol(g, x, w, weg = 0) { doorzicht(g, 1 - weg, () => { for (let i = 0; i < 5; i++) { const d = 6 - i; [[B0 - d * 9 + 14, -1], [O0 + 1 + i * 9, 1]].forEach(([y, s]) => { const j = s < 0 ? d : i + 2; g.vak(x + (s < 0 ? (6 - d) : 0) * 0 + j * .8, y, w - j * 1.6, 9, 4, i % 2 ? '#c4d6ee' : '#e4edf9', '#7f97ba', 1.2); }); } }); }
function myeline(g, t, o, ms) {
  const S = 3, stap = ms ? 99 : 2.5, q = i => t - S - i * stap, hoog = x => { let m = 0; KNOOP.forEach((k, i) => { const u = q(i), d = (x - k) / 186; if (u < 0) return; const reik = F(u, .5 + Math.max(0, d) * 1.5, 1.4 + Math.max(0, d) * 1.5), verval = d < -.1 ? 0 : ms ? Math.exp(-Math.max(0, d) * 3.4) : 1 - klem(d) * .35; m = Math.max(m, (d <= 1 ? reik : 0) * verval * (1 - F(u, 3, 4.4))); }); return m; };
  vlak(g, '#eef6ee'); for (let x = 0; x < 460; x += 10) vlak(g, tint(hoog(x)), x, B1 - 4, 11, O0 - B1 + 8); membraan(g, { x: 0, y: B0, w: 460, h: 24 }); membraan(g, { x: 0, y: O0, w: 460, h: 24 });
  [[-150, 170], [72, 130], [258, 130], [444, 130]].forEach(([x, w], i) => { if (!(ms && i === 1)) rol(g, x, w); });
  KNOOP.forEach((x, i) => { const u = q(i), s = u > 0 && u < 1.3 ? 'open' : u >= 1.3 && u < 4.6 ? 'geblokkeerd' : 'dicht'; [-1, 1].forEach(z => poort(g, { x, y: z < 0 ? B0 : O0, h: 24, stand: s === 'geblokkeerd' && z > 0 ? 'dicht' : s, kleur: NA, b: 11 })); doorheen(g, 'Na', x, 34, 146, t, S + i * stap + .05, 5, .2, 1); doorheen(g, 'Na', x, 300, 190, t, S + i * stap + .1, 5, .2, 1); });
  KNOOP.forEach((k, i) => [0, 1, 2].forEach(j => { const z = zweef(t, i * 3 + j, 4); deeltje(g, k - 18 + j * 18 + z[0], 20 + (j % 2) * 12 + z[1] * .5, 'Na', 9); deeltje(g, k - 16 + j * 16 + z[0], 312 - (j % 2) * 10 + z[1] * .5, 'Na', 9); }));
  // K⁺ binnen schuift op: de lading duwt
  for (let i = 0; i < 13; i++) { const x0 = 66 + i * 28, k = ms ? 0 : x0 < 230 ? 0 : 1, d = (x0 - KNOOP[k]) / 186, u = q(k), kracht = ms ? Math.exp(-d * 3) : 1 - d * .4, duw = F(u, .4 + d * 1.5, 1 + d * 1.5) * (1 - F(u, 2.4 + d, 4.2 + d)) * 17 * kracht, z = zweef(t, i, 2); if (Math.abs(x0 - 230) < 16) continue; deeltje(g, x0 + duw + z[0], 167 + (i % 2 ? 14 : -14) + z[1], 'K', 9.5); }
  if (ms) { [112, 160].forEach(x => { poort(g, { x, y: B0, h: 24, stand: 'open', kleur: KA, b: 8 }); poort(g, { x, y: O0, h: 24, stand: 'open', kleur: KA, b: 8 }); }); [[112, 5], [160, 5.5]].forEach(([x, b]) => { doorheen(g, 'K', x, 140, 34, t, b, 6, .5, 1.1); doorheen(g, 'K', x, 196, 298, t, b + .25, 6, .5, 1.1); }); }
  if (!ms && t > S + .6) KNOOP.slice(0, 2).forEach((k, i) => { const u = klem((q(i) - .5) / 1.6); if (u > 0 && u < 1) doorzicht(g, Math.min(1, u * 5, (1 - u) * 5), () => g.pijl(k + 20 + u * 90, 138, k + 62 + u * 90, 138, '#c2410c', 4.5)); });
  if (o.mini) return; if (t < 3) { label(g, 'insnoering', 230, 316); label(g, ms ? 'myeline is weg' : 'myeline', 137, ms ? 46 : 30, 137, ms ? 84 : 58); } if (ms && t > 5 && t < 8.4) label(g, 'K⁺ lekt weg', 270, 24); if (t < 3) label(g, 'binnen in het axon', 325, 172); if (ms && t > 8.6) label(g, 'poorten blijven dicht', 296, 316);
}
/* ---------- drukzintuig in de huid ---------- */
const druk = t => meng(F(t, 3, 4.4) * .42, 1, F(t, 12, 13.2)), PIEK = [9.2, 10.1, 11, 12.9, 13.25, 13.6, 13.95, 14.3, 14.65, 15, 15.35, 15.7, 16.05];
function huid(g, t, o) {
  const c = g.ctx, p = druk(t), diep = p * 26, X = 150; vlak(g, '#fdfbf6', 0, 0, 460, 172);
  const opp = x => 48 + diep * Math.exp(-(((x - X) / 58) ** 2)); c.beginPath(); c.moveTo(0, 174); for (let x = 0; x <= 460; x += 6) c.lineTo(x, opp(x)); c.lineTo(460, 174); c.closePath(); c.fillStyle = '#f6d3bd'; c.fill(); g.lijn(Array.from({ length: 78 }, (_, i) => [i * 6, opp(i * 6)]), '#a5583c', 3); g.lijn(Array.from({ length: 78 }, (_, i) => [i * 6, opp(i * 6) + 17 + Math.sin(i * .9) * 3]), '#d99a7c', 2);
  // vinger
  const y = Math.min(opp(X), 48 + diep) - (1 - F(t, 2, 3.2)) * 34; c.beginPath(); c.moveTo(X - 26, -10); c.lineTo(X - 26, y - 22); c.bezierCurveTo(X - 26, y + 4, X + 26, y + 4, X + 26, y - 22); c.lineTo(X + 26, -10); c.closePath(); c.fillStyle = '#eab38f'; c.fill(); c.strokeStyle = '#a5583c'; c.lineWidth = 2.4; c.stroke(); if (p > .02) g.pijl(X, Math.max(-8, y - 58), X, y - 14, '#c2410c', 3 + p * 6);
  // zintuig met lagen
  const zy = 122 + diep * .3, a = 44 + p * 13, b = 32 - p * 11; for (let i = 5; i > 0; i--) ovaal(g, X, zy, a * (.36 + i * .128), b * (.3 + i * .14), i % 2 ? '#fbe7d8' : '#f3c9ae', '#a5583c', 1.3); g.lijn([[X, zy], [X + 60, zy + 4], [230, 140], [470, 140]], INK, 11); g.lijn([[X, zy], [X + 60, zy + 4], [230, 140], [470, 140]], '#f7d9a8', 8); ovaal(g, X, zy, 20 + p * 7, 7 - p * 1.6, '#f7d9a8', INK, 1.6);
  PIEK.forEach(s => { const u = (t - s) / 1.1; if (u > 0 && u < 1) g.bol(...pad([[X + 20, zy + 1], [X + 60, zy + 4], [230, 140], [345, 140], [466, 140]], u), 7, '#f0b41e', INK, 1.4); });
  // uitvergroting van het membraan
  g.lijn([[X - 14, zy + 5], [8, 178]], INK, 1.2, [4, 4]); g.lijn([[X + 14, zy + 5], [300, 178]], INK, 1.2, [4, 4]); c.save(); c.beginPath(); c.roundRect(6, 178, 296, 146, 10); c.clip(); vlak(g, '#eef6ee', 6, 178, 296, 146); const in_ = F(t, 7, 9) * meng(.5, 1, F(t, 12.6, 13.6)); vlak(g, tint(in_), 6, 246, 296, 80); membraan(g, { x: -10 - p * 14, y: 228, w: 330 + p * 28, h: 24 });
  [64, 154, 244].forEach((x0, i) => { const x = 154 + (x0 - 154) * (1 + p * .16), open = i === 1 ? t > 6.4 : t > 12.6; poort(g, { x, y: 228, h: 24, stand: open ? 'open' : 'dicht', kleur: NA, b: 12 }); if (open) for (let k = 0; k < 3; k++) { const s = (i === 1 ? 6.5 : 12.7) + k * .36 + i * .07, u = ((t - s) / 1.1); if (u > 0) { const w = u % 1; doorzicht(g, Math.min(1, w * 6, (1 - w) * 6), () => deeltje(g, x, meng(196, 300, w), 'Na', 9)); } } if (p > .05) [-1, 1].forEach(s => g.pijl(x + s * 24, 268, x + s * (26 + p * 16), 268, '#c2410c', 2.5)); });
  for (let i = 0; i < 6; i++) { const z = zweef(t, i, 3); deeltje(g, 28 + i * 50 + z[0], 194 + (i % 2) * 12 + z[1] * .5, 'Na', 9); } c.restore(); g.vak(6, 178, 296, 146, 10, null, INK, 2);
  // meting
  g.vak(314, 178, 140, 146, 8, '#fff', INK, 1.6); const Y = 288, x = s => 322 + (s - 3) / 13.6 * 124; g.lijn([[322, Y], [x(3 + klem((t - 3) / 13.6) * 13.6), Y]], INK, 1.8); PIEK.forEach(s => { if (t > s) g.lijn([[x(s) - 1.6, Y], [x(s), 216], [x(s) + 1.6, Y]], INK, 2); });
  if (o.mini) return; g.tekst('impulsen', 384, 198, { uitlijn: 'center', grootte: 13.5 }); g.tekst('tijd', 384, 312, { uitlijn: 'center', grootte: 12.5 }); if (t < 3) label(g, 'drukzintuig', 60, 160, 112, 130); label(g, 'axon', 420, 122); label(g, p < .02 ? '' : t < 12 ? 'zacht' : 'hard', 236, 30); label(g, 'huid', 414, 76);
}
export const ZENUW = {
  stukje: { l: 12, naam: 'axon zonder myeline, in de lengte doorgesneden', s: [[0, 'In rust is de binnenkant negatief. Alle poorten zijn dicht.'], [2.4, 'Links gaan Na⁺-poorten open. Na⁺ stroomt naar binnen. Daar wordt het positief.'], [4.2, 'De lading verspreidt zich. Ook het stukje ernaast haalt de drempel, en zo steeds verder.'], [7.6, 'Achter de impuls zijn de poorten even geblokkeerd. De impuls kan dus niet terug.']], teken: stukje },
  sprong: { l: 14, naam: 'axon met myeline, in de lengte doorgesneden', s: [[0, 'Myeline is opgerold membraan. Daar kunnen geen ionen door het membraan van het axon.'], [3, 'Bij een insnoering stroomt Na⁺ naar binnen.'], [4.2, 'De positieve lading duwt andere ionen vooruit, onder de myeline door. Dat gaat heel snel.'], [5.6, 'Bij de volgende insnoering gaan poorten open. Daar ontstaat de impuls opnieuw.'], [8.4, 'Zo springt de impuls van insnoering naar insnoering.']], teken: (g, t, o) => myeline(g, t, o, false) },
  lek: { l: 12.5, naam: 'axon met beschadigde myeline', s: [[0, 'Een stuk myeline is weg. Het kale membraan heeft hier bijna geen Na⁺-poorten.'], [3, 'Bij de eerste insnoering stroomt Na⁺ naar binnen.'], [5, 'Onderweg lekt lading weg door het kale membraan.'], [8.4, 'Bij de volgende insnoering is er te weinig over. De impuls dooft uit.']], teken: (g, t, o) => myeline(g, t, o, true) },
  huid: { l: 17.6, naam: 'drukzintuig in de huid', s: [[0, 'In je huid liggen drukzintuigen: het uiteinde van een sensorisch neuron, vaak met lagen eromheen.'], [3, 'Je drukt zacht. Het uiteinde wordt platter en het membraan rekt uit.'], [6.4, 'Door de rek gaat een poort open. Na⁺ stroomt naar binnen.'], [9, 'De drempel wordt gehaald. Er gaan een paar impulsen naar het ruggenmerg.'], [12, 'Je drukt hard. Er gaan meer poorten open. Er komen meer impulsen per seconde, maar even hoog.']], teken: huid }
};
