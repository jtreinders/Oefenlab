/* Vertering, opname en lever – alle beelden (canvas). */
import * as M from './model.js';
import { fmt } from '../labkern.js';
import { PROCES, proces, venster } from '../processen.js';
import { VERTERING, enzym } from './processen.js';
import { klem, F, ran, meng, INK, TAU, ovaal, vlak, zweef, doorzicht, rond, maat } from '../tekenhulp.js';
import { glucose } from '../kringlopen/stikstof.js';
import { IJZER } from './ijzer.js';
import '../hormonen/signalen.js';
Object.assign(PROCES, VERTERING, IJZER);
const letter = (g, l, x, y) => { g.bol(x, y, 13, '#fff', g.K.ink, 2); g.tekst(l, x, y + 5.5, { uitlijn: 'center', grootte: 15 }); };
/* ---------- spijsverteringsstelsel ---------- */
let LIJF = null;
export function laadLijf() { return new Promise(r => { const i = new Image(); i.onload = () => { LIJF = i; r(); }; i.onerror = r; setTimeout(r, 4000); i.src = new URL('foto/stelsel.webp', import.meta.url).href; }); }
/** Weg van het voedsel, in delen van breedte en hoogte van de tekening. */
const WEG = maat(rond([[.1, .235], [.34, .205], [.52, .225], [.54, .3], [.53, .38], [.72, .42], [.74, .5], [.5, .54], [.27, .56], [.24, .6], [.42, .635], [.62, .66], [.3, .7], [.7, .76], [.3, .8], [.72, .84], [.3, .85], [.13, .83], [.1, .7], [.12, .62], [.45, .675], [.84, .6], [.86, .72], [.84, .83], [.55, .87], [.52, .95]]).map(([x, y]) => [x * 130, y * 400]));
function stelsel(g, S) {
  const K = g.K, x0 = S.letters ? 150 : 4, w = S.letters ? 130 : 130, X = f => x0 + f * w, Y = f => 2 + f * 400;
  g.kader(460, 404, () => {
    if (LIJF) g.ctx.drawImage(LIJF, x0, 2, w, 400);
    if (!S.stil) { const u = (g.t * .045) % 1, p = WEG(u); g.bol(x0 + p[0], 2 + p[1], meng(6, 4, u), u < .3 ? '#c9a35c' : u < .7 ? '#e0b86a' : '#8a5a2a', INK, 1.4); }
    if (S.letters) { S.letters.forEach(([l, id], i) => { const q = M.PLEK[id] ? [M.PLEK[id].x, M.PLEK[id].y] : M.ORGAAN[id], r = i % 2 === 0, lx = r ? 372 : 92; g.lijn([[X(q[0]), Y(q[1])], [lx + (r ? -13 : 13), Y(q[1])]], INK, 2); g.bol(X(q[0]), Y(q[1]), 4, INK, '#fff', 1.4); letter(g, l, lx, Y(q[1])); }); return; }
    const id = S.plek || 'maag', p = M.PLEK[id], q = 1 + .12 * Math.sin(g.t * 4); ovaal(g, X(p.x), Y(p.y), 15 * q, 15 * q, null, '#fff', 6); ovaal(g, X(p.x), Y(p.y), 15 * q, 15 * q, null, '#c2410c', 3.4); g.lijn([[X(p.x) + 16 * q, Y(p.y)], [144, Y(p.y)], [152, klem((Y(p.y) - 30) / 190) * 190 + 30]], '#c2410c', 2);
    venster(g, p.proces, 152, 26, 304, 208, { oy: 0 }); g.vak(152, 26, 304, 208, 8, null, '#c2410c', 2.4); g.tekst(p.n, 152, 18, { grootte: 17 });
    g.vak(152, 244, 304, 156, 8, K.wash, null); g.tekst(p.doet, 162, 264, { grootte: 14, max: 286 }); [['pH', p.pH], ['sap', p.sap], ['enzymen', p.enz]].forEach(([a, b], i) => { g.tekst(a, 162, 324 + i * 24, { grootte: 13.5, kleur: K.soft }); g.tekst(b, 230, 324 + i * 24, { grootte: 13.5, max: 222 }); });
  });
}
/* ---------- enzymen en pH ---------- */
function ph(g, S) {
  const v = S.pH ?? 7, K = g.K, E = Object.entries(M.ENZYM); g.kader(460, 404, () => {
    const b = { x: 42, y: 54, w: 410, h: 196 }, A = g.assen(b, { xmin: 1, xmax: 10, ymin: 0, ymax: 100, xt: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yt: [0, 50, 100], xl: 'pH', yl: '' }); g.tekst('activiteit (%)', 4, 16, { grootte: 12 });
    [['maag', 1.5, 3.5, '#f3c9a0'], ['mond', 6, 7.45, '#cfe3f3'], ['dunne darm', 7.5, 8.2, '#d5e9c9']].forEach(([n, a, c, kl]) => { g.vak(A.X(a), 26, A.X(c) - A.X(a), 20, 4, kl, null); g.ctx.globalAlpha = .25; vlak(g, kl, A.X(a), 46, A.X(c) - A.X(a), 204); g.ctx.globalAlpha = 1; g.tekst(n, n === 'dunne darm' ? A.X(8.3) : (A.X(a) + A.X(c)) / 2, 41, { uitlijn: n === 'dunne darm' ? 'left' : 'center', grootte: 13 }); });
    E.forEach(([id, e]) => { g.lijn(Array.from({ length: 121 }, (_, i) => [A.X(1 + i * .075), A.Y(100 * M.activiteit(id, 1 + i * .075))]), e.kl, 3.2); }); if (S.letters) { S.letters.forEach(([l, id]) => letter(g, l, A.X(M.ENZYM[id].opt), A.Y(100) + 16)); return; }
    if (!S.vraag) { g.lijn([[A.X(v), 48], [A.X(v), 250]], INK, 2, [5, 4]); E.forEach(([id, e]) => g.bol(A.X(v), A.Y(100 * M.activiteit(id, v)), 6, e.kl, '#fff', 2)); }
    E.forEach(([id, e], i) => { const x = 10 + i * 114, a = M.activiteit(id, v), bz = a > .06; g.vak(x, 292, 108, 108, 8, '#fff', e.kl, 2.2); const n = Math.floor(g.t * a * 2.2 + i * .3), f = (g.t * a * 2.2 + i * .3) % 1; enzym(g, x + 34, 336, 19, e.kl, 0, bz ? Math.max(0, Math.sin(f * TAU)) : 0); if (bz && !S.vraag) { [-1, 1].forEach(s => doorzicht(g, 1 - f, () => g.vak(x + 48 + f * 26, 331 + s * f * 14 - (s > 0 ? 0 : 5) + 2, 12, 9, 2, '#e8c98a', INK, 1))); } g.tekst(e.n, x + 8, 372, { grootte: 13.5 }); if (!S.vraag) g.tekst(`${Math.round(100 * a)}%`, x + 8, 392, { grootte: 16, kleur: e.kl }); });
  });
}
/* ---------- emulgeren ---------- */
const NET = { 1: [1, 1], 8: [4, 2], 27: [6, 5], 64: [8, 8] };
function emulsie(g, S) {
  const n = S.n ?? 1, D = M.druppels(n), K = g.K, [ko, rij] = NET[n], R = 47 * D.r, t = g.t; g.kader(460, 404, () => {
    g.vak(4, 24, 244, 250, 10, '#e3f0f8', '#7f97ba', 2); for (let i = 0; i < n; i++) { const kx = i % ko, ky = Math.floor(i / ko), z = zweef(t, i, n > 1 ? 1.6 : 4), x = 126 + (kx - (ko - 1) / 2) * 236 / ko + z[0], y = 149 + (ky - (rij - 1) / 2) * 242 / rij + z[1]; g.bol(x, y, R, '#f8dd84', '#b58a1a', 1.8); if (S.gal !== false && n > 1) { const m = n > 30 ? 8 : n > 10 ? 10 : 14; for (let k = 0; k < m; k++) { const a = k / m * TAU + t * .2; g.bol(x + Math.cos(a) * (R + 1), y + Math.sin(a) * (R + 1), 2.8, '#4f9a3f', INK, .7); } } if (i % Math.ceil(n / 8) === 0) { const a = t * .5 + i; enzym(g, x + Math.cos(a) * (R + 7), y + Math.sin(a) * (R + 7), 8, '#c2415f', a + Math.PI, Math.max(0, Math.sin(t * 5 + i)) * .8); } }
    g.tekst(n === 1 ? 'één grote druppel' : `${n} kleine druppels`, 8, 17, { grootte: 15 }); if (!S.vraag) { g.tekst(`straal: ${fmt(D.r)} × het begin`, 8, 296, { grootte: 14, vet: false }); g.tekst('inhoud: gelijk', 8, 318, { grootte: 14, vet: false }); g.tekst(`oppervlak: ${fmt(D.A)} ×`, 8, 344, { grootte: 19, kleur: K.vak }); } g.bol(14, 370, 5, '#4f9a3f'); g.tekst('galzout', 26, 375, { grootte: 13.5 }); enzym(g, 100, 370, 8, '#c2415f', 0, 0); g.tekst('lipase', 114, 375, { grootte: 13.5 });
    const A = g.assen({ x: 296, y: 54, w: 158, h: 220 }, { xmin: 0, xmax: 60, ymin: 0, ymax: 100, xt: [0, 20, 40, 60], yt: [0, 50, 100], xl: 'tijd (min)', yl: 'verteerd vet (%)' }); if (S.vraag) { g.tekst('?', 374, 180, { uitlijn: 'center', grootte: 40 }); return; } const T = S.stil ? 60 : Math.min(60, t * 9), kr = (m, kl, d, tot = 60) => g.lijn(Array.from({ length: 61 }, (_, i) => [A.X(i / 60 * tot), A.Y(100 * M.verteerd(i / 60 * tot, m))]), kl, d); if (n > 1) { kr(1, '#a9b2c2', 2.2); g.tekst('één druppel', A.X(58), A.Y(100 * M.verteerd(58, 1)) + 18, { uitlijn: 'right', grootte: 12.5, kleur: K.soft }); } kr(n, K.vak, 3.4, Math.max(.1, T)); g.bol(A.X(T), A.Y(100 * M.verteerd(T, n)), 5.5, K.vak, '#fff', 2); g.tekst(`${Math.round(100 * M.verteerd(T, n))}%`, 454, 340, { uitlijn: 'right', grootte: 24, kleur: K.vak }); g.tekst(`na ${Math.round(T)} min`, 454, 362, { uitlijn: 'right', grootte: 14 });
  });
}
/* ---------- oppervlak van de dunne darm ---------- */
const OPKL = ['#8a93a5', '#c98a1a', '#c2415f', '#2a9d8f'];
function opp(g, S) {
  const st = S.stap ?? 3, K = g.K, O = M.OPP; g.kader(460, 404, () => {
    const c = g.ctx, f = S.stil ? 1 : F(g.t, 0, 1.2); g.vak(4, 24, 212, 330, 10, '#fdf4dc', '#a5584a', 2); c.save(); c.beginPath(); c.roundRect(4, 24, 212, 330, 10); c.clip();
    const golf = [0, 26, 74, 74][st] * f, P = []; const per = st === 1 ? 72 : 54; // vorm van de wand: buis, plooi, vlok, microvilli
    if (st < 3) { for (let y = 14; y <= 364; y += 1.5) { const q = Math.abs(((y / per) % 1) - .5) * 2, v = st === 0 ? 0 : 1 - Math.pow(q, 6), v2 = st === 1 ? .5 + .5 * Math.cos(y / per * TAU) : v; P.push([136 - golf * (st === 1 ? v2 : v2) + (st === 1 ? 10 : 34), y]); } c.beginPath(); c.moveTo(220, 14); P.forEach(p => c.lineTo(...p)); c.lineTo(220, 364); c.closePath(); c.fillStyle = '#e8a79a'; c.fill(); g.lijn(P, '#8e4a3e', 3.4); if (st === 2) for (let i = 0; i < 7; i++) { const y = (i + .5) * per + 0; [[-6, '#c93a2e'], [6, '#1d5fb8'], [0, '#5a9a4a']].forEach(([d, kl]) => g.lijn([[214, y + d], [110, y + d]], kl, 3)); } }
    else { vlak(g, '#f6cdbd', 92, 14, 130, 350); [96, 206, 316].forEach(y => g.lijn([[92, y], [222, y]], '#a5584a', 2.4)); [48, 150, 262, 340].forEach(y => ovaal(g, 172, y, 18, 22, '#9a78b0', INK, 1.4)); for (let i = 0; i < 27; i++) { const y = 20 + i * 13; g.vak(92 - 58 * f, y, 58 * f + 4, 7.5, 4, '#f6cdbd', '#8e4a3e', 1.6); } }
    for (let i = 0; i < 9; i++) { const z = zweef(g.t, i, 5); glucose(g, 18 + ran(i) * (st === 3 ? 14 : 24) + z[0] * .5, 44 + i * 36 + z[1], 6.5); } c.restore(); g.tekst(['een gladde buis', 'plooien in de wand', 'darmvlokken op een plooi', 'microvilli op een darmcel'][st], 6, 17, { grootte: 15 }); g.tekst(['', 'plooi: ongeveer 1 cm hoog', 'vlok: ongeveer 1 mm hoog', 'microvillus: ongeveer 1 µm lang'][st], 8, 372, { grootte: 13.5, vet: false });
    // vloeroppervlak op schaal, met een mens van 1,70 m
    const s = 38, bx = 232, by = 354; g.tekst('zo groot is het oppervlak', bx, 17, { grootte: 14 }); for (let i = 3; i >= 0; i--) { if (i > st) continue; const z = Math.sqrt(O[i].A) * s * (i === st ? f : 1); g.vak(bx, by - z, z, z, 2, i === st ? OPKL[i] : meng(0, 1, 1) && ['#d5d9e1', '#efd9ae', '#efc0ca', '#bfe3de'][i], INK, 1.6); } if (st < 3) g.vak(bx, by - Math.sqrt(O[3].A) * s, Math.sqrt(O[3].A) * s, Math.sqrt(O[3].A) * s, 2, null, '#c9d4e5', 1.6);
    const mx = 440, m = 1.7 * s; g.bol(mx, by - m + 5, 5.4, '#4f5a6e', null); g.vak(mx - 6, by - m + 12, 12, 27, 5, '#4f5a6e', null); g.vak(mx - 6, by - 29, 5, 29, 2, '#4f5a6e', null); g.vak(mx + 1, by - 29, 5, 29, 2, '#4f5a6e', null); if (S.vraag) return; g.tekst(`${fmt(O[st].A, 2)} m²`, 232, 384, { grootte: 23, kleur: K.vak }); if (st) g.tekst(`× ${fmt(O[st].f)}`, 452, 384, { uitlijn: 'right', grootte: 17 });
  });
}
/* ---------- glucose voor en na de lever ---------- */
function suiker(g, S) {
  const buf = S.buffer !== false, K = g.K, t = S.stil ? 9 : Math.min(12, g.t * .8), q = M.glucose(t, buf); g.kader(460, 404, () => {
    const A = g.assen({ x: 42, y: 196, w: 410, h: 170 }, { xmin: 0, xmax: 12, ymin: 0, ymax: 12, xt: [0, 2, 4, 6, 8, 10, 12], yt: [0, 3, 6, 9, 12], xl: 'tijd (uur)', yl: 'glucose (mmol/L)' }); g.lijn([[A.X(1), 196], [A.X(1), 366]], K.soft, 1.6, [4, 4]); g.tekst('maaltijd', A.X(1) + 5, 208, { grootte: 13, kleur: K.soft });
    const lijn = k => Array.from({ length: Math.max(2, Math.round(t * 20) + 1) }, (_, i) => { const x = Math.min(t, i / 20); return [A.X(x), A.Y(M.glucose(x, buf)[k])]; }); g.lijn(lijn('poort'), '#6d28d9', 3); g.lijn(lijn('na'), '#c93a2e', 3, buf ? [] : [8, 6]); g.bol(A.X(t), A.Y(q.poort), 6, '#6d28d9', '#fff', 2); g.bol(A.X(t), A.Y(q.na), 6, '#c93a2e', '#fff', 2);
    const c = g.ctx; g.lijn([[0, 98], [150, 98]], '#5a4a90', 34); g.lijn([[0, 98], [150, 98]], '#e3dcf2', 27); g.lijn([[320, 98], [460, 98]], '#5a4a90', 34); g.lijn([[320, 98], [460, 98]], '#f0dde2', 27); c.beginPath(); c.moveTo(126, 84); c.bezierCurveTo(130, 20, 240, 14, 344, 50); c.bezierCurveTo(356, 90, 320, 128, 262, 140); c.bezierCurveTo(200, 168, 130, 160, 126, 84); c.closePath(); c.fillStyle = '#c08a72'; c.fill(); c.strokeStyle = '#6a3226'; c.lineWidth = 3; c.stroke();
    const vul = (a, b, conc, k) => { const n = Math.round(conc * 1.5); for (let i = 0; i < n; i++) { const u = (g.t * .22 + i / n) % 1; glucose(g, meng(a, b, u), 98 + (ran(i, k) - .5) * 20, 5.4); } }; c.save(); c.beginPath(); c.rect(0, 80, 128, 36); c.clip(); vul(-10, 136, q.poort, 1); c.restore(); c.save(); c.beginPath(); c.rect(342, 80, 118, 36); c.clip(); vul(330, 470, q.na, 2); c.restore();
    let V = 14; for (let x = 0; x < t; x += .1) V += M.glucose(x, buf).slaat * .16; const nV = Math.round(klem(V / 34) * 34); for (let i = 0; i < nV; i++) { const x = 164 + (i % 12) * 13, y = 78 + Math.floor(i / 12) * 19; if (i % 12) g.lijn([[x - 13, y], [x, y]], INK, 2); glucose(g, x, y, 5.6); }
    g.tekst('poortader', 4, 72, { grootte: 13.5 }); g.tekst('naar het lichaam', 456, 72, { uitlijn: 'right', grootte: 13.5 }); g.tekst(buf ? 'voorraad glycogeen' : 'stel: de lever doet niets', 230, 178, { uitlijn: 'center', grootte: 13.5 }); if (S.vraag) return; g.tekst(fmt(q.poort, 2), 60, 140, { uitlijn: 'center', grootte: 20, kleur: '#6d28d9' }); g.tekst(fmt(q.na, 2), 404, 140, { uitlijn: 'center', grootte: 20, kleur: '#c93a2e' }); const w = buf ? q.slaat > .3 ? 'opslaan' : q.slaat < -.3 ? 'afgeven' : 'in evenwicht' : ''; if (w) g.tekst(w, 236, 42, { uitlijn: 'center', grootte: 15, kleur: '#fff' });
  });
}
/* ---------- ADI ---------- */
function adi(g, S) {
  const s = { stof: S.stof || 'benzoe', glazen: S.glazen ?? 2, kg: S.kg ?? 50 }, q = M.inname(s), st = M.STOF[s.stof], K = g.K; g.kader(460, 404, () => {
    g.tekst(st.n, 6, 18, { grootte: 17 }); g.tekst(st.soort, 6, 38, { grootte: 14, vet: false }); for (let i = 0; i < 12; i++) { const x = 10 + (i % 4) * 62, y = 56 + Math.floor(i / 4) * 86, vol = i < s.glazen ? (S.stil ? 1 : F(g.t, i * .12, i * .12 + .7)) : 0, c = g.ctx, kl = { aspartaam: '#c9e4f2', benzoe: '#e9b06a', geel: '#f2a63a' }[s.stof]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6, y + 70); c.lineTo(x + 40, y + 70); c.lineTo(x + 46, y); c.closePath(); c.fillStyle = '#fff'; c.fill(); if (vol) { const h = 62 * vol; c.save(); c.clip(); vlak(g, kl, x, y + 70 - h, 50, h); for (let k = 0; k < 5; k++) { const u = (g.t * .3 + ran(k, i)) % 1; g.bol(x + 12 + ran(i, k) * 22, y + 68 - u * (h - 4), 2, 'rgba(255,255,255,.8)', null); } c.restore(); } g.lijn([[x, y], [x + 6, y + 70], [x + 40, y + 70], [x + 46, y]], vol ? INK : '#c9d4e5', 2.2); }
    if (!S.vraag) { g.tekst(`${s.glazen} × ${fmt(M.GLAS)} L × ${st.max} mg/L = ${fmt(q.mg)} mg`, 6, 338, { grootte: 14, max: 250 }); g.tekst(`${fmt(q.mg)} mg ÷ ${s.kg} kg = ${fmt(q.perKg)} mg/kg`, 6, 376, { grootte: 14, max: 250 }); }
    const mx = Math.max(1.35, q.deel * 1.12) * st.adi, y0 = 366, h = 320, Y = v => y0 - v / mx * h; g.vak(300, y0 - h, 70, h, 6, '#f3f6fb', '#7f97ba', 1.6); if (!S.vraag) { const v = S.stil ? 1 : F(g.t, .2, 1.8), kl = q.deel > 1 ? '#c2410c' : '#2a9d8f'; g.vak(302, Y(q.perKg * v), 66, y0 - Y(q.perKg * v), 3, kl, null); } g.lijn([[290, Y(st.adi)], [380, Y(st.adi)]], K.rood, 3.4); g.tekst('ADI', 386, Y(st.adi) + 1, { grootte: 16, kleur: K.rood }); g.tekst(`${st.adi} mg/kg`, 386, Y(st.adi) + 18, { grootte: 13 }); g.tekst('per dag', 386, Y(st.adi) + 34, { grootte: 13, vet: false }); g.tekst('mg per kg lichaamsgewicht', 335, 388, { uitlijn: 'center', grootte: 12.5 }); if (!S.vraag) g.tekst(`${Math.round(100 * q.deel)}%`, 335, 34, { uitlijn: 'center', grootte: 21, kleur: q.deel > 1 ? '#c2410c' : K.vak }); });
}
export const SCENES = { stelsel, ph, emulsie, opp, suiker, adi, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
