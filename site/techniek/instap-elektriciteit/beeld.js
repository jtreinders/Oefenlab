/* Eerste stroomkringen – het beeld. Tekening van het voorwerp en het schema horen bij dezelfde toestand uit kern.js. */
import * as K from './kern.js';
import {INKT, ROOD, GOED, FOUT, f, tekst, lijn, vlak, rond, pad, pijl, klem, deel, raakvlak, groep, stroom, plek, schijn} from '../onderbouw/teken.js';
import {komma} from '../onderbouw/vraag.js';
export const PLUS = '#c0392b', MIN = '#3b5b86', STROOM = '#f4b03c', KOP = '#c77d4a';
const bolletjes = (p, n, t, I, k = STROOM) => I > 0 ? Array.from({length: n}, (_, i) => rond(...plek(p, (i / n + t * (.03 + I * .35)) % 1), 5, k, 1.4, ROOD)).join('') : '';

/* ---------- schemasymbolen ---------- */
export const lampS = (x, y, fel = 0, r = 17) => (fel > .02 ? rond(x, y, r + 9, '#ffe27a', 0, 'none', ` opacity="${f(klem(fel) * .8)}"`) : '') + rond(x, y, r, fel > .02 ? '#ffeea8' : '#fff', 3) + lijn(x - r * .7, y - r * .7, x + r * .7, y + r * .7, INKT, 2.5) + lijn(x + r * .7, y - r * .7, x - r * .7, y + r * .7, INKT, 2.5);
const schakelS = (x, y, dicht) => vlak(x - 23, y - 5, 46, 10, '#fff', 0, 'none') + rond(x - 21, y, 4, INKT, 0) + rond(x + 21, y, 4, INKT, 0) + lijn(x - 21, y, x + (dicht ? 21 : 15), y - (dicht ? 0 : 20), INKT, 3.5);
const meterS = (x, y, L) => rond(x, y, 19, '#e8f1fb', 3) + tekst(x, y + 7, L, {b: 1, s: 20});
/* batterij in een verticale draad: n cellen, plus boven; om = de laatste cel omgekeerd */
const batS = (x, y, n, om) => { const h = 20, b = y - (n * h) / 2; let s = vlak(x - 4, b, 8, n * h, '#fff', 0, 'none'); for (let i = 0; i < n; i++) { const o = om && i === n - 1, a = b + i * h + 6, c = a + 8; s += lijn(x, b + i * h, x, a, INKT, 3) + lijn(x, c, x, b + (i + 1) * h, INKT, 3) + lijn(x - 17, o ? c : a, x + 17, o ? c : a, INKT, 3) + lijn(x - 9, o ? a : c, x + 9, o ? a : c, INKT, 6.5); } return s; };

/* ---------- zaklamp in doorsnede ---------- */
const CB = 82, LX = 352, YC = 92;
const maten = n => ({x0: 324 - n * CB, veer: 324 - n * CB - 24, achter: 324 - n * CB - 36});
const cel = (x, om, leeg, k = '#7fa7c9') => { const l = om ? x + 8 : x, plus = om ? x : x + CB - 8; return vlak(l, YC - 21, CB - 8, 42, k, 2.5) + vlak(om ? l : l + CB - 30, YC - 21, 22, 42, '#e0b25a', 2.5) + vlak(plus + (om ? 1 : -1), YC - 8, 8, 16, '#cdd5de', 2) + tekst(om ? l + 11 : l + CB - 19, YC + 6, '+', {b: 1, s: 18}) + tekst(om ? l + CB - 18 : l + 9, YC + 6, '−', {b: 1, s: 18}) + (leeg ? tekst(l + 33, YC + 5, 'leeg', {s: 14, b: 1}) : tekst(l + 33, YC + 5, om ? '' : '1,5 V', {s: 14})); };
export function zaklamp(Z, {n = 2, om = false, aan = true, storing = '', t = 0, laat = true, namen = false, wijs = ''} = {}) {
  const M = maten(n), gek = om || storing === 'om', fel = laat ? Z.fel : 0, stuk = laat && Z.stuk; let s = '';
  if (fel > .02) s += `<path d="M398 62L478 ${f(62 - 34)}V${f(122 + 34)}L398 122Z" fill="#ffe27a" opacity="${f(klem(fel, .18, 1) * .75)}"/>`;
  // huis en reflector
  s += `<path d="M${M.achter} 50H324L362 34H402V150H362L324 134H${M.achter}Z" fill="#e4e8ee" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + `<path d="M${M.achter + 9} 59H326L330 62V122L326 125H${M.achter + 9}Z" fill="#fbfcfe" stroke="none"/>` + `<path d="M399 42Q344 52 344 92Q344 132 399 142Z" fill="${fel > .02 ? '#fff3bd' : '#f2f5f8'}" stroke="#7d8ca6" stroke-width="4"/>` + lijn(402, 38, 402, 146, '#7fb2dd', 5);
  // strip langs de bovenkant met schakelaar
  const SX = 236, dicht = aan && storing !== 'schakelaar'; s += pad([[LX - 6, 74], [334, 64], [SX + 22, 64]], KOP, 5) + pad([[SX - 22, 64], [M.veer - 2, 64], [M.veer - 2, YC - 14]], KOP, 5);
  s += dicht ? lijn(SX - 24, 64, SX + 24, 64, KOP, 5) : lijn(SX - 22, 64, SX + 16, storing === 'schakelaar' && aan ? 69 : 76, KOP, 5); s += `<rect x="${SX - 15 + (aan ? 8 : -8)}" y="37" width="30" height="18" rx="5" fill="${aan ? '#5c8f6b' : '#8d98a8'}" stroke="${INKT}" stroke-width="2.5"/>` + tekst(SX, 28, aan ? 'aan' : 'uit', {s: 14, b: 1});
  // cellen en veer
  for (let i = 0; i < n; i++) s += cel(M.x0 + i * CB, gek && i === 0, storing === 'leeg');
  const mis = storing === 'contact' ? 9 : 0, vx = M.veer, vl = 22 - mis; s += pad([[vx - 2, YC - 14], ...Array.from({length: 6}, (_, i) => [vx + i * vl / 5, YC + (i % 2 ? 12 : -12)]), [vx + vl, YC]], INKT, 3);
  // lampje
  s += vlak(330, YC - 9, 18, 18, '#cdd5de', 2.5) + rond(362, YC, 14, fel > .02 ? '#fff2a8' : '#fff', 2.5) + (storing === 'lamp' || stuk ? pad([[349, YC - 4], [357, YC - 6]], ROOD, 2.5) + pad([[349, YC + 4], [359, YC + 6]], ROOD, 2.5) + pad([[363, YC - 1], [369, YC + 6]], ROOD, 2.5) : pad([[349, YC - 4], [360, YC - 6], [364, YC], [360, YC + 6], [349, YC + 4]], fel > .02 ? '#d97a1b' : ROOD, 2.5));
  const weg = [[M.x0 + 6, YC], [340, YC], [360, YC - 6], [364, YC], [346, 74], [334, 64], [M.veer - 2, 64], [M.veer - 2, YC - 12], [M.x0 + 6, YC]];
  s += bolletjes(weg, 5 + n * 2, t, laat && !stuk ? Z.E < 0 ? 0 : Z.I : 0);
  const P = {batterij: [M.x0 + CB * (n - 1) + 34, YC], lamp: [362, YC], schakelaar: [SX, 46], veer: [M.veer + 9, YC], strip: [(M.veer + SX) / 2 - 4, 64], spiegel: [384, 136], huis: [M.achter + 26, 129]};
  if (wijs) s += lijn(P[wijs][0], P[wijs][1], P[wijs][0], wijs === 'schakelaar' ? 46 : 168, FOUT, 3) + rond(P[wijs][0], P[wijs][1], 5, FOUT, 0) + (wijs === 'schakelaar' ? rond(P[wijs][0], 16, 14, '#fff', 3, FOUT) + tekst(P[wijs][0], 22, namen ? '!' : '?', {b: 1, k: FOUT, s: 18}) : rond(P[wijs][0], 174, 15, '#fff', 3, FOUT) + tekst(P[wijs][0], 180, namen ? '!' : '?', {b: 1, k: FOUT, s: 18}));
  if (namen && wijs) s += tekst(P[wijs][0] + 24, wijs === 'schakelaar' ? 22 : 180, K.DEEL[wijs][0], {b: 1, a: P[wijs][0] > 250 ? 'end' : 'start'}).replace(/x="[\d.]+"/, `x="${f(P[wijs][0] + (P[wijs][0] > 250 ? -24 : 24))}"`);
  return {s, P, M};
}
const vakken = n => { const M = maten(n); return {batterij: [M.x0, YC - 23, CB * n - 4, 46], lamp: [330, YC - 18, 50, 36], schakelaar: [206, 32, 60, 26], veer: [M.veer - 6, YC - 16, 30, 32], strip: [M.veer + 2, 56, 196 - M.veer, 13], spiegel: [382, 40, 20, 104], huis: [M.achter, 126, 322 - M.achter, 14]}; };

/** Schema van dezelfde kring. meter: '' | 'V' | 'A'; punt: waar de voltmeter overheen staat. */
export function schema(Z, {n = 2, om = false, aan = true, storing = '', t = 0, laat = true, meter = '', punt = 'lamp', waarde = '', y = 206, meet = [], veer = false} = {}) {
  const x1 = 120, x2 = 360, y1 = y, y2 = y + 98, gek = om || storing === 'om', my = (y1 + y2) / 2; let s = pad([[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]], INKT, 3);
  s += batS(x1, my, n, gek) + schakelS(240, y1, aan && storing !== 'schakelaar') + lampS(x2, my, laat ? Z.fel : 0);
  if (veer || storing === 'contact') s += (laat && storing === 'contact' ? vlak(192, y2 - 6, 16, 12, '#fff', 0, 'none') + rond(190, y2, 4, INKT, 0) + rond(210, y2, 4, INKT, 0) : '');
  s += bolletjes([[x1, y1], [x2, y1], [x2, my - 18], [x2, my + 18], [x2, y2], [x1, y2], [x1, y1]], 9, t, laat && !Z.stuk ? Math.max(0, Z.E < 0 ? 0 : Z.I) : 0);
  if (meter === 'A') s += meterS(240, y2, 'A') + (waarde ? tekst(240, y2 - 28, waarde, {b: 1, s: 17}) : '');
  if (meter === 'V') { const Q = {batterij: [[x1, my - 34], [44, my - 34], [44, my + 34], [x1, my + 34], 44, my], lamp: [[x2, my - 30], [430, my - 30], [430, my + 30], [x2, my + 30], 430, my], schakelaar: [[196, y1], [196, y1 - 46], [284, y1 - 46], [284, y1], 240, y1 - 46], veer: [[170, y2], [170, y2 - 38], [230, y2 - 38], [230, y2], 200, y2 - 38]}[punt]; s += pad(Q.slice(0, 4), '#2563a8', 3) + meterS(Q[4], Q[5], 'V') + rond(...Q[0], 4.5, '#2563a8', 0) + rond(...Q[3], 4.5, '#2563a8', 0) + (waarde ? tekst(240, my + 6, waarde, {b: 1, s: 22, k: '#1d4e86'}) : ''); }
  const plekF = {leeg: [x1, my], om: [x1, my], lamp: [x2, my], contact: [200, y2], schakelaar: [240, y1 - 6]}[storing || (om ? 'om' : Z.stuk ? 'lamp' : '')]; if (laat && plekF) s += rond(...plekF, 30, 'none', 3, FOUT, ' stroke-dasharray="7 5"');
  const W = {batterij: [x1 - 24, my + 5, 'end'], lamp: [x2 + 34, my + 5, 'start'], schakelaar: [240, y1 - 24, 'middle'], veer: [200, y2 + 21, 'middle']}; for (const p of meet) s += tekst(W[p][0], W[p][1], K.volt(Z.over[p]), {b: 1, a: W[p][2], k: '#1d4e86'});
  return s;
}

/* ---------- fiets ---------- */
function fiets(B, t) {
  const F = K.fiets(B), dv = B.dicht ? 0 : F.voor, da = B.dicht ? 0 : F.achter; let s = '';
  if (dv) s += `<path d="M352 58L476 34V116L352 78Z" fill="#ffe27a" opacity=".7"/>`; if (da) s += rond(88, 92, 24, '#ef7d72', 0, 'none', ' opacity=".6"');
  const buis = [['128 150', '206 150'], ['206 150', '180 72'], ['128 150', '184 86'], ['184 80', '308 72'], ['206 150', '313 88'], ['303 54', '340 150']]; s += rond(128, 150, 42, 'none', 5) + rond(340, 150, 42, 'none', 5) + buis.map(([a, b]) => `<path d="M${a}L${b}" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>`).join('') + lijn(162, 68, 196, 68, INKT, 7) + pad([[303, 54], [322, 46], [334, 52]], INKT, 5);
  s += vlak(224, 92, 50, 26, '#7fa7c9', 2.5) + tekst(249, 110, '6 V', {b: 1, s: 15}) + `<path d="M328 58h18l8 -6v32l-8 -6h-18Z" fill="${dv ? '#fff2a8' : '#dfe5ec'}" stroke="${INKT}" stroke-width="2.5"/>` + vlak(92, 82, 13, 20, da ? '#ef4b3c' : '#b98a86', 2.5) + pad([[105, 92], [140, 92]], '#94a3b8', 5);
  // schema: accu links, twee takken
  const X = [110, 250, 370], y1 = 222, y2 = 312, my = 267, w = (v, k) => B.meet ? B.verberg === k ? '?' : komma(v) + ' A' : ''; s += pad([[X[0], y1], [X[2], y1], [X[2], y2], [X[0], y2], [X[0], y1]], INKT, 3) + lijn(X[1], y1, X[1], y2, INKT, 3) + rond(X[1], y1, 5, INKT, 0) + rond(X[1], y2, 5, INKT, 0) + batS(X[0], my, 2, false) + schakelS(178, y1, B.aan) + lampS(X[1], my, dv ? .9 : 0) + lampS(X[2], my, da ? .6 : 0);
  const kapot = x => rond(x, my, 25, 'none', 3, FOUT, ' stroke-dasharray="6 4"'); if (!B.voor) s += kapot(X[1]) + rond(341, 66, 24, 'none', 3, FOUT, ' stroke-dasharray="6 4"'); if (!B.achter) s += kapot(X[2]) + rond(98, 92, 20, 'none', 3, FOUT, ' stroke-dasharray="6 4"');
  s += tekst(X[1] + 28, my + 5, B.meet ? w(.4, 'voor') : 'koplamp', {a: 'start', s: 14, b: B.meet}) + tekst(X[2] + 28, my + 5, B.meet ? w(.1, 'achter') : 'achterlicht', {a: 'start', s: 14, b: B.meet}) + tekst(X[0] - 24, my + 5, B.meet ? w(.5, 'samen') : 'accu', {a: 'end', s: 14, b: B.meet});
  if (B.meet) s += tekst(X[1] + 28, my + 22, 'koplamp', {a: 'start', s: 14}) + tekst(X[2] + 28, my + 22, 'achterlicht', {a: 'start', s: 14}) + tekst(X[0] - 24, my + 22, 'accu', {a: 'end', s: 14});
  return s + (dv ? bolletjes([[X[0], y1], [X[1], y1], [X[1], y2], [X[0], y2], [X[0], y1]], 10, t, .22) : '') + (da ? bolletjes([[X[0], y1], [X[2], y1], [X[2], y2], [X[0], y2], [X[0], y1]], 4, t, .1, '#ef7d72') : '');
}
const VORM = {
  spijker: g => pad([[182, 238], [182, 262], [188, 262], [188, 254], [284, 254], [298, 250], [284, 246], [188, 246], [188, 238]], INKT, 2.5, g, true), munt: g => rond(240, 250, 27, g, 3) + tekst(240, 257, '1', {b: 1, s: 20}), folie: g => pad([[186, 232], [230, 238], [262, 230], [296, 238], [290, 268], [246, 262], [214, 270], [184, 264]], INKT, 2.5, g, true), koper: g => pad([[184, 252], [206, 244], [240, 256], [274, 244], [298, 251]], INKT, 12) + pad([[184, 252], [206, 244], [240, 256], [274, 244], [298, 251]], g, 7),
  potlood: g => vlak(200, 241, 78, 18, '#f0c04a', 2.5) + pad([[278, 241], [298, 250], [278, 259]], INKT, 2.5, '#ecd2a0', true) + vlak(184, 246, 16, 8, g, 2) + pad([[290, 246], [298, 250], [290, 254]], INKT, 2, g, true), gum: g => vlak(196, 234, 88, 34, g, 2.5), glas: g => vlak(184, 243, 114, 14, g, 2.5), hout: g => vlak(184, 241, 114, 18, g, 2.5) + lijn(192, 248, 290, 250, '#a87843', 1.5), papier: g => vlak(184, 236, 114, 28, g, 2) + [244, 250, 256].map(y => lijn(192, y, 288, y, '#9aa8bd', 1.5)).join(''), liniaal: g => vlak(182, 238, 118, 24, g, 2.5) + Array.from({length: 11}, (_, i) => lijn(190 + i * 10, 238, 190 + i * 10, 246, INKT, 1.5)).join('')
};
const TINT = {spijker: '#a9b4c0', munt: '#d9b25a', folie: '#d5dbe2', koper: '#c77d4a', potlood: '#4a5160', gum: '#e88ea4', glas: '#d9eef8', hout: '#ecd2a0', papier: '#ffffff', liniaal: '#cfe8c6'};
function geleidt(B, t) {
  const g = K.DING[B.ding][1], aan = g && !B.dicht, fel = aan ? 1 : 0; let s = pad([[180, 250], [80, 250], [80, 80], [400, 80], [400, 250], [300, 250]], INKT, 3.5) + batS(80, 165, 2, false) + tekst(48, 171, '3 V', {b: 1, a: 'end'}) + lampS(240, 80, fel, 26); if (fel) s += Array.from({length: 7}, (_, i) => { const h = (-180 + i * 30) * Math.PI / 180; return lijn(240 + 40 * Math.cos(h), 80 + 40 * Math.sin(h), 240 + 54 * Math.cos(h), 80 + 54 * Math.sin(h), '#c98a1b', 4); }).join('');
  s += VORM[B.ding](TINT[B.ding]) + [[166, 1], [314, -1]].map(([x, r]) => pad([[x, 238], [x + 24 * r, 243], [x + 24 * r, 249], [x, 246]], INKT, 2.5, '#d9694a', true) + pad([[x, 262], [x + 24 * r, 257], [x + 24 * r, 251], [x, 254]], INKT, 2.5, '#d9694a', true)).join('') + tekst(240, 300, K.DING[B.ding][0], {b: 1, s: 16});
  return s + (aan ? bolletjes([[80, 250], [80, 80], [400, 80], [400, 250], [80, 250]], 14, t, .3) : '');
}

export function teken(B) {
  if (B.scene === 'fiets') { const F = K.fiets(B), staat = B.dicht ? '' : ` Koplamp ${F.voor ? 'aan' : 'uit'}, achterlicht ${F.achter ? 'aan' : 'uit'}.`; return {vast: '', los: t => fiets(B, t), eind: 1, label: `Fiets met een accu van 6 volt, een koplamp en een achterlicht. Eronder het schema met twee takken.${B.voor ? '' : ' De koplamp is kapot.'}${B.achter ? '' : ' Het achterlicht is kapot.'}${staat}`, legenda: [[STROOM, 'stroom door de koplamp'], ['#ef7d72', 'stroom door het achterlicht']]}; }
  if (B.scene === 'geleidt') return {vast: '', los: t => geleidt(B, t), eind: 1, label: `Kring met een batterij, een lampje en ${K.DING[B.ding][0]} tussen twee klemmen.${B.dicht ? '' : K.DING[B.ding][1] ? ' Het lampje brandt.' : ' Het lampje blijft uit.'}`};
  if (B.scene === 'rij') { const n = B.n, b = Math.min(104, 440 / n), x0 = 240 - n * b / 2; let s = ''; if (B.dicht) s = tekst(240, 150, '? batterijen', {b: 1, s: 24}) + tekst(240, 200, K.volt(n * 1.5), {b: 1, s: 20}); else { for (let i = 0; i < n; i++) s += vlak(x0 + i * b, 110, b - 8, 46, '#7fa7c9', 2.5) + vlak(x0 + i * b + (b - 8) * .72, 110, (b - 8) * .28, 46, '#e0b25a', 2.5) + vlak(x0 + (i + 1) * b - 8, 125, 6, 16, '#cdd5de', 2) + tekst(x0 + i * b + (b - 8) * .86, 139, '+', {b: 1, s: 17}) + tekst(x0 + i * b + (b - 8) / 2, 182, '1,5 V', {s: 14}); s += pad([[x0, 200], [x0, 212], [x0 + n * b - 2, 212], [x0 + n * b - 2, 200]], INKT, 2.5) + tekst(240, 240, B.totaalDicht ? 'samen ? V' : 'samen ' + K.volt(n * 1.5), {b: 1, s: 20}); } return {vast: s, label: B.dicht ? 'Een onbekend aantal batterijen.' : `${n} batterijen van 1,5 volt achter elkaar.`}; }
  const o = {n: B.n || 2, om: !!B.om, aan: B.aan !== false, storing: B.storing || ''}, Z = K.zaklamp(o), laat = !B.dicht;
  if (B.scene === 'meten') { const w = !B.meter || B.dicht ? (B.meter ? '?' : '') : B.meter === 'A' ? K.ampere(Z.I) : K.volt(Z.over[B.punt || 'lamp']), leeg = {...Z, fel: laat ? Z.fel : 0}; return {vast: '', los: t => `<g transform="translate(-9 -121) scale(1.05)">${schema(leeg, {...o, laat, t, meter: B.meter, punt: B.punt || 'lamp', waarde: w, y: 246})}</g>`, eind: 1, label: `Schema met een batterij, schakelaar (${o.aan ? 'dicht' : 'open'}) en lampje.${B.meter === 'V' ? ` Een voltmeter staat over ${K.MEETPUNT[B.punt || 'lamp']}${B.dicht ? '' : ' en wijst ' + w + ' aan'}.` : B.meter === 'A' ? ` Een ampèremeter staat in de kring${B.dicht ? '' : ' en wijst ' + w + ' aan'}.` : ''}`}; }
  // zaklamp met schema eronder; bij te veel spanning brandt het lampje kort heel fel en gaat dan stuk
  const nu = t => Z.stuk ? t < 1.6 ? {...Z, stuk: false} : {...Z, fel: 0, I: 0} : Z;
  const vrag = B.dicht, uitl = Z.oordeel; return {vast: '', los: t => zaklamp(nu(t), {...o, storing: vrag && B.meet ? '' : o.storing, laat, t, namen: B.namen, wijs: B.wijs}).s + schema(vrag && B.meet ? {...Z, fel: 0} : nu(t), {...o, storing: vrag && B.meet ? '' : o.storing, laat, t, meet: B.meet || [], veer: true}), eind: 2,
    boven: B.klikbaar ? Object.entries(vakken(o.n)).map(([k, v]) => deel(k, K.DEEL[k][0], '', raakvlak(...v))).join('') : '', delen: K.DEEL,
    label: `Doorsnede van een zaklamp met ${o.n} ${o.n === 1 ? 'batterij' : 'batterijen'}${o.om ? ', één verkeerd om' : ''}. De schakelaar staat op ${o.aan ? 'aan' : 'uit'}.${vrag ? '' : ` Het lampje ${uitl === 'uit' ? 'is uit' : uitl === 'zwak' ? 'brandt zwak' : uitl === 'goed' ? 'brandt' : 'brandt te fel'}.`}${B.wijs ? ' Eén onderdeel is aangewezen' + (B.namen ? ': ' + K.DEEL[B.wijs][0] : '') + '.' : ''} Eronder het schema.`, legenda: [[STROOM, 'stroom, van plus naar min']]};
}
