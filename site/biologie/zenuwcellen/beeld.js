/* Zenuwcellen en impulsen – alle beelden (canvas). g = tekengereedschap uit labschil.js. */
import { membraan, poort, pomp, deeltje, receptor } from '../../gedeeld/celmembraan.js';
import * as M from './model.js';
import { fmt } from '../labkern.js';
import { PROCES, proces } from '../processen.js';
import { ZENUW } from './processen.js';
Object.assign(PROCES, ZENUW);

const CEL = '#f7d9a8', MYE = '#dbe7f7', IMPULS = '#f0b41e';
const golf = (t, d) => ((t / d) % 1 + 1) % 1;

/* ---------- één neuron ---------- */
export const DELEN = { dendriet: [96, 96], cellichaam: [118, 190], kern: [118, 172], axon: [252, 172], myeline: [205, 215], insnoering: [283, 215], synaps: [418, 250] };
const DEELNAAM = { dendriet: 'dendriet', cellichaam: 'cellichaam', kern: 'celkern', axon: 'axon', myeline: 'myelineschede', insnoering: 'insnoering van Ranvier', synaps: 'synaps' };
function neuron(g, S) {
  g.kader(460, 330, () => {
    const c = g.ctx, K = g.K, cx = 118, cy = 175;
    [[-70, -72], [-88, -18], [-80, 48], [-30, 88], [-12, -92], [42, -70]].forEach(([a, b], i) => {
      g.lijn([[cx, cy], [cx + a * .6, cy + b * .55], [cx + a, cy + b]], K.ink, 9); g.lijn([[cx, cy], [cx + a * .6, cy + b * .55], [cx + a, cy + b]], CEL, 6.5);
      [-1, 1].forEach(s => { const x = cx + a * .62, y = cy + b * .57, q = [x + a * .3 - s * b * .2, y + b * .22 + s * a * .2]; g.lijn([[x, y], q], K.ink, 6); g.lijn([[x, y], q], CEL, 4); });
    });
    g.lijn([[cx, cy], [392, cy]], K.ink, 11); g.lijn([[cx, cy], [392, cy]], CEL, 8);
    [-34, 0, 34].forEach(d => { g.lijn([[388, cy], [408, cy + d * .7], [428, cy + d * 1.6]], K.ink, 7); g.lijn([[388, cy], [408, cy + d * .7], [428, cy + d * 1.6]], CEL, 4.5); g.bol(431, cy + d * 1.7, 8, CEL); });
    [[172, 238], [250, 316], [328, 380]].forEach(([a, b]) => { if (S.myeline !== false) g.vak(a, cy - 13, b - a, 26, 12, MYE); });
    g.bol(cx, cy, 34, CEL); g.lijn([[cx + 26, cy], [cx + 46, cy]], CEL, 8); g.bol(cx, cy - 3, 13, '#c9a0c9'); g.bol(cx + 3, cy - 5, 4, '#7a4a7a', null);
    if (S.impuls) {
      // Door een dendriet en het cellichaam, met sprongen van insnoering naar insnoering, en aan het eind in alle drie de uiteinden.
      const f = golf(g.t, 4), D = [[30, 157], [cx - 53, cy - 10], [cx, cy], [168, cy]], in_ = f / .34, SPR = S.myeline === false ? null : [168, 244, 322, 386];
      if (f < .34) { const u = in_ * 3, i = Math.min(2, Math.floor(u)); g.bol(g.meng(D[i][0], D[i + 1][0], u - i), g.meng(D[i][1], D[i + 1][1], u - i), 9, IMPULS); }
      else if (f < .8) { const u = (f - .34) / .46 * 3, i = Math.min(2, Math.floor(u)), v = u - i; if (SPR) { const s = Math.min(1, v / .35), x = g.meng(SPR[i], SPR[i + 1], s); if (s < 1) g.lijn([[SPR[i], cy - 18], [(SPR[i] + SPR[i + 1]) / 2, cy - 34], [SPR[i + 1], cy - 18]], '#e8a13a', 2.5, [5, 4]); g.bol(x, cy, s < 1 ? 6 : 9, IMPULS); } else g.bol(g.meng(168, 386, u / 3), cy, 9, IMPULS); }
      else { const u = (f - .8) / .2; [-34, 0, 34].forEach(d => g.bol(g.meng(388, 431, u), cy + d * 1.7 * u, u > .85 ? 11 : 7, IMPULS)); }
    }
    Object.entries(DELEN).forEach(([id, [x, y]], i) => {
      const aan = S.deel === id; if (!S.nummers && !aan && !S.namen) return;
      const p = { dendriet: [58, 116], cellichaam: [100, 196], kern: [118, 172], axon: [244, 175], myeline: [205, 188], insnoering: [322, 175], synaps: [431, 175 + 58] }[id];
      const e = { dendriet: [40, 34], cellichaam: [58, 300], kern: [160, 60], axon: [254, 116], myeline: [205, 250], insnoering: [310, 282], synaps: [410, 300] }[id];
      const q = id === 'axon' ? [244, 169] : p;
      g.lijn([e, q], aan ? K.vak : K.soft, aan ? 2.5 : 1.4);
      if (S.nummers) { g.bol(e[0], e[1], 14, aan ? K.vak : '#fff'); g.tekst(i + 1, e[0], e[1] + 5, { uitlijn: 'center', grootte: 15, kleur: aan ? '#fff' : K.ink }); }
      else g.tekst(DEELNAAM[id], e[0], e[1] + (e[1] < 175 ? -6 : 15), { uitlijn: 'center', grootte: 15, kleur: aan ? K.vak : K.ink, achter: true });
    });
  });
}

/* ---------- keten van drie neuronen ---------- */
function keten(g, S) {
  g.kader(460, 330, () => {
    const K = g.K, f = golf(g.t, 5), kl = { s: '#8cc4ec', k: '#f3df7a', m: '#f4a9a0' };
    g.vak(268, 42, 160, 230, 70, '#f1f0f5'); g.vak(300, 88, 96, 138, 45, '#d9d6e2', K.soft); g.tekst(S.vraag ? '' : 'ruggenmerg', 348, 34, { uitlijn: 'center', grootte: 14 });
    g.bol(40, 92, 20, '#f7e3d0'); g.tekst('huid', 40, 62, { uitlijn: 'center', grootte: 14 }); g.vak(12, 222, 58, 36, 16, '#e79a92'); g.tekst('spier', 41, 280, { uitlijn: 'center', grootte: 14 });
    const A = [[60, 92], [190, 92], [318, 118]], B = [[322, 118], [372, 150], [326, 190]], C = [[322, 196], [190, 238], [74, 240]];
    g.lijn(A, K.ink, 8); g.lijn(A, kl.s, 5.5); g.lijn([[205, 93], [205, 70]], K.ink, 5); g.bol(205, 62, 15, kl.s); g.bol(205, 62, 5, '#7a4a7a', null);
    g.lijn(B, K.ink, 8); g.lijn(B, kl.k, 5.5); g.bol(370, 150, 13, kl.k); g.bol(370, 150, 4.5, '#7a4a7a', null);
    g.lijn(C, K.ink, 8); g.lijn(C, kl.m, 5.5); g.bol(326, 196, 15, kl.m); g.bol(326, 196, 5, '#7a4a7a', null);
    const pad = [...A, ...B, ...C], L = pad.map((p, i) => i ? Math.hypot(p[0] - pad[i - 1][0], p[1] - pad[i - 1][1]) : 0), tot = L.reduce((a, b) => a + b); let d = f * tot, i = 1; while (i < pad.length - 1 && d > L[i]) d -= L[i++];
    const r = Math.min(1, d / (L[i] || 1)); if (S.impuls !== false) g.bol(g.meng(pad[i - 1][0], pad[i][0], r), g.meng(pad[i - 1][1], pad[i][1], r), 9, IMPULS);
    [['sensorisch neuron', 150, 122, 1], ['schakelneuron', 402, 166, 2], ['motorisch neuron', 172, 212, 3]].forEach(([t, x, y, n]) => { if (S.vraag) { g.bol(x, y, 14, '#fff'); g.tekst(n, x, y + 5, { uitlijn: 'center', grootte: 15 }); } else g.tekst(t, x, y, { uitlijn: 'center', grootte: 14, achter: true }); });
  });
}

/* ---------- membraan met grafiek ---------- */
const cache = new Map();
export function run(S) {
  const k = JSON.stringify([S.pulsen, S.duur, S.na, S.k]);
  if (!cache.has(k)) { if (cache.size > 40) cache.clear(); cache.set(k, M.simuleer(S)); }
  return cache.get(k);
}
function grafiek(g, S, r, i, b, verberg) {
  const { X, Y } = g.assen(b, { xmin: 0, xmax: S.duur || 12, ymin: -90, ymax: 50, xt: (S.duur || 12) > 30 ? [0, 20, 40, 60, 80, 100] : [0, 2, 4, 6, 8, 10, 12, 16, 20].filter(v => v <= (S.duur || 12)), yt: (b.h < 130 ? [-70, -50, 0, 30] : [-80, -70, -50, 0, 30]), xl: 'tijd (ms)', yl: 'membraanpotentiaal (mV)' });
  g.lijn([[b.x, Y(M.DREMPEL)], [b.x + b.w, Y(M.DREMPEL)]], g.K.oranje, 1.5, [6, 5]); g.tekst('prikkeldrempel', b.x + b.w - 4, Y(M.DREMPEL) - 5, { uitlijn: 'right', grootte: 12, kleur: g.K.oranje });
  g.lijn(r.slice(0, i + 1).map(p => [X(p.t), Y(p.V)]), g.K.vak, 3);
  (S.pulsen || []).forEach(p => { if (p.t <= r[i].t) g.vak(X(p.t), b.y + b.h - 7, Math.max(3, X(p.t + p.d) - X(p.t)), 7, 0, g.K.ink, null); });
  if (!verberg) g.bol(X(r[i].t), Y(r[i].V), 5, g.K.vak);
}
function membraanScene(g, S) {
  const r = run(S), n = r.length - 1, i = S.moment != null ? Math.min(n, Math.round(S.moment / .05)) : Math.min(n, Math.round(g.t * (S.tempo || 1.1) / .05)), p = r[i], st = M.stand(p);
  const klein = g.H < 220;
  if (!klein) {
    const hB = g.H * .46, y = hB * .42, h = Math.min(46, hB * .24), xa = g.W * .22, xb = g.W * .5, xc = g.W * .8;
    membraan(g, { x: 0, y, w: g.W, h });
    const na = S.na === 0 ? 'geblokkeerd' : st.na, k = S.k < 1 ? 'geblokkeerd' : st.k;
    poort(g, { x: xa, y, h, stand: na, kleur: '#a9da8e' }); poort(g, { x: xb, y, h, stand: k, kleur: '#f6cf8e' }); const f = golf(g.t, 3); pomp(g, { x: xc, y, h, fase: f, tekst: '' });
    g.tekst('Na⁺-poort', xa, 16, { uitlijn: 'center', grootte: 13 }); g.tekst('K⁺-poort', xb, 16, { uitlijn: 'center', grootte: 13 }); g.tekst('Na⁺-K⁺-pomp', xc, 16, { uitlijn: 'center', grootte: 13 });
    if (!S.vraag) [[na, xa], [k, xb]].forEach(([s, x]) => g.tekst(s, x, hB - 3, { uitlijn: 'center', grootte: 13, kleur: s === 'open' ? g.K.groen : s === 'geblokkeerd' ? g.K.rood : g.K.soft }));
    const R = Math.min(11, g.W / 42), rij = (x, yy, s, m) => { for (let j = 0; j < m; j++) deeltje(g, x + (j - (m - 1) / 2) * R * 2.5, yy + Math.sin(g.t * 1.3 + j * 2) * 2, s, R); };
    rij(xa, y - 26, 'Na', 3); rij(xb, y - 26, 'Na', 2); rij(xb, y + h + 27, 'K', 3); rij(xa, y + h + 27, 'K', 2);
    if (na === 'open') for (let j = 0; j < 3; j++) deeltje(g, xa, g.meng(y - 18, y + h + 22, golf(g.t + j * .4, 1.2)), 'Na', R * .75);
    if (k === 'open') for (let j = 0; j < 3; j++) deeltje(g, xb, g.meng(y + h + 18, y - 22, golf(g.t + j * .4, 1.2)), 'K', R * .75);
    const q = f < .5 ? f * 2 : f * 2 - 1; if (f < .5) [-12, 0, 12].forEach(d => deeltje(g, xc + d, g.meng(y + h + 20, y + h * .5, q), 'Na', R * .6)); else { [-12, 0, 12].forEach(d => deeltje(g, xc + d, g.meng(y + h * .3, y - 28, q), 'Na', R * .6)); [-7, 7].forEach(d => deeltje(g, xc + d, g.meng(y - 20, y + h + 24, q), 'K', R * .6)); }
    g.tekst('buiten', 6, y - 6, { grootte: 12, kleur: g.K.soft }); g.tekst('binnen', 6, y + h + 16, { grootte: 12, kleur: g.K.soft });
  }
  const top = klein ? 24 : g.H * .46 + (S.vraag ? 34 : 52); grafiek(g, S, r, i, { x: 46, y: top, w: g.W - 60, h: g.H - top - 38 }, S.vraag && S.moment == null);
  if (!S.vraag) { const fn = M.faseNaam(r, i); g.tekst(`${fmt(Math.round(p.V))} mV · ${fn}`, klein ? 52 : 6, klein ? top + 14 : top - 29, { grootte: 14, kleur: g.K.vak, achter: true }); }
}

/* ---------- prikkelsterkte en impulsfrequentie ---------- */
function sterkte(g, S) {
  const s = { pulsen: [{ t: 5, d: 90, I: S.I }], duur: 100 }, r = run(s), i = Math.min(r.length - 1, Math.round(g.t * 18 / .05));
  grafiek(g, s, r, i, { x: 46, y: 28, w: g.W - 60, h: g.H - 70 }, false);
  if (!S.vraag && i === r.length - 1) g.tekst(`${M.pieken(r).length} impulsen`, 54, 46, { grootte: 16, kleur: g.K.vak, achter: true });
}

/* ---------- wedstrijd: met en zonder myeline ---------- */
function race(g, S) {
  g.kader(460, 330, () => {
    const K = g.K, x0 = 30, x1 = 430, t = g.t * 12; // 1 s = 12 ms
    const rij = (y, id) => {
      const v = M.VEZELS[id].v, w = x1 - x0; let f = Math.min(1, t / M.reistijd(1, v)), stop = false;
      if (id === 'ms' && f > .52) { f = .52; stop = true; }
      g.lijn([[x0, y], [x1, y]], K.ink, 13); g.lijn([[x0, y], [x1, y]], CEL, 10);
      if (id !== 'zonder') for (let i = 0; i < 8; i++) { const weg = id === 'ms' && (i === 4 || i === 5); if (!weg) g.vak(x0 + 4 + i * w / 8, y - 13, w / 8 - 9, 26, 12, MYE); else g.vak(x0 + 4 + i * w / 8, y - 10, w / 8 - 9, 20, 9, null, K.rood, 1.2); }
      const fx = id === 'zonder' ? f : Math.min(1, Math.round(f * 8) / 8); g.ctx.globalAlpha = stop ? Math.max(.15, 1 - (t / M.reistijd(1, v) - .52) * .4) : 1; g.bol(x0 + fx * w, y, 10, IMPULS); g.ctx.globalAlpha = 1;
      g.tekst(M.VEZELS[id].n, x0, y - 24, { grootte: 15 });
      if (!S.vraag) g.tekst(stop ? 'de impuls dooft uit' : `${fmt(Math.min(t, M.reistijd(1, v)), 3)} ms`, x1, y - 24, { grootte: 15, uitlijn: 'right', kleur: stop ? K.rood : K.vak });
    };
    const ids = S.ids || ['zonder', 'met']; ids.forEach((id, i) => rij(80 + i * (210 / ids.length + 20), id));
    g.lijn([[x0, 302], [x1, 302]], K.ink, 1.5); g.lijn([[x0, 296], [x0, 308]], K.ink, 1.5); g.lijn([[x1, 296], [x1, 308]], K.ink, 1.5); g.tekst('1 meter', 230, 322, { uitlijn: 'center', grootte: 14 });
  });
}

/* ---------- synaps ---------- */
function synaps(g, S) {
  g.kader(460, 380, () => {
    const c = g.ctx, K = g.K, b = S.blok || 'geen', T = Math.min(g.t, 11), F = (a, z) => Math.max(0, Math.min(1, (T - a) / (z - a))), rem = S.soort === 'rem', ion = rem ? 'K' : 'Na';
    c.beginPath(); c.moveTo(190, -5); c.lineTo(190, 50); c.bezierCurveTo(70, 70, 60, 205, 110, 212); c.lineTo(350, 212); c.bezierCurveTo(400, 205, 390, 70, 270, 50); c.lineTo(270, -5); c.closePath(); c.fillStyle = '#fdf1dc'; c.fill(); c.strokeStyle = K.ink; c.lineWidth = 2.5; c.stroke();
    g.vak(-10, 268, 480, 130, 18, '#eaf3e4'); g.lijn([[0, 268], [460, 268]], K.ink, 2.5);
    if (!S.vraag) { g.tekst('axonuiteinde', 292, 26, { grootte: 14 }); g.tekst('synapsspleet', 8, 246, { grootte: 14, kleur: K.soft }); g.tekst('volgende neuron', 8, 370, { grootte: 14 }); }
    // impuls en Ca-poorten
    if (T < 1.4) g.bol(230, g.meng(0, 60, F(0, 1.3)), 11, IMPULS);
    [[88, 150], [372, 150]].forEach(([x, y], i) => { const s = i ? -1 : 1, o = T > 1.2 && T < 4; g.vak(x - 9, y - 16, 18, 13, 5, '#8cc4ec'); g.vak(x - 9, y + (o ? 5 : -2), 18, 13, 5, '#8cc4ec'); if (o) for (let j = 0; j < 3; j++) deeltje(g, g.meng(x - s * 40, x + s * 50, golf(T + j * .5, 1.5)), y, 'Ca', 9); else deeltje(g, x - s * 34, y, 'Ca', 9); });
    // blaasjes
    const nt = (x, y) => g.bol(x, y, 4, rem ? K.blauw : K.paars, null), xs = [150, 205, 260, 312];
    [[170, 90], [230, 100], [290, 92]].forEach(([x, y]) => { g.bol(x, y, 14, '#fff'); nt(x - 4, y); nt(x + 5, y + 3); nt(x, y - 5); });
    xs.forEach((x, i) => { const start = 1.8 + i * .15, f = b === 'botox' ? F(start, start + .6) * .55 : F(start, start + .9), y = g.meng(140, 200, f); if (f < 1) { g.bol(x, y, 15, '#fff'); [[-5, 0], [5, 3], [0, -6]].forEach(([a, d]) => nt(x + a, y + d)); } else { c.fillStyle = '#fdf1dc'; c.fillRect(x - 13, 208, 26, 8); g.lijn([[x - 13, 212], [x - 8, 202], [x + 8, 202], [x + 13, 212]], K.ink, 2); } });
    // receptoren, neurotransmitter
    const gebonden = b !== 'botox' && b !== 'curare' && T > 3.9 && (b === 'remmer' || T < 7.5), rx = [120, 190, 260, 330];
    rx.forEach((x, i) => {
      const open = gebonden; g.vak(x + 14, 258, 12, 34, 5, rem ? '#f6cf8e' : '#a9da8e'); g.vak(x + 14 + (open ? 26 : 14), 258, 12, 34, 5, rem ? '#f6cf8e' : '#a9da8e'); receptor(g, { x, y: 268, bezet: gebonden }); if (b === 'curare') g.vak(x - 7, 250, 14, 9, 2, K.rood);
      if (open) { const f = golf(T + i * .3, 1.1); deeltje(g, x + 33, rem ? g.meng(318, 244, f) : g.meng(244, 318, f), ion, 9); } else deeltje(g, x + 33, rem ? 316 : 244, ion, 9);
    });
    if (b !== 'botox' && T > 2.7) rx.forEach((x, i) => { [0, 1, 2].forEach(j => { const sx = xs[i] + (j - 1) * 6, f = F(2.8 + j * .15, 3.8 + j * .15); if (T > 7.5 && b !== 'remmer') return; const klaar = f >= 1, wx = b === 'curare' || j ? x + (j - 1) * 22 + Math.sin(T * 2 + i + j * 2) * 6 : x; nt(g.meng(sx, wx, f), klaar && !j && b !== 'curare' ? 260 : g.meng(212, 238 + Math.sin(T * 3 + j + i) * 5, f)); }); });
    if (T > 6.3 && b !== 'botox') rx.forEach((x, i) => { g.vak(x - 32, 226, 16, 12, 6, b === 'remmer' ? '#ddd' : '#f7b2c4'); if (b === 'remmer') g.lijn([[x - 32, 226], [x - 16, 238]], K.rood, 2.5); });
    const stap = T < 1.3 ? '1. De impuls komt aan.' : T < 1.9 ? '2. Ca²⁺ stroomt naar binnen.' : T < 3.9 ? (b === 'botox' ? 'De blaasjes kunnen niet versmelten.' : '3. Blaasjes lozen neurotransmitter.') : T < 6.3 ? (b === 'botox' ? 'Er komt geen neurotransmitter vrij.' : b === 'curare' ? 'De receptoren zijn bezet door gif.' : rem ? '4. K⁺-poorten gaan open: remming.' : '4. Na⁺-poorten gaan open: depolarisatie.') : b === 'botox' || b === 'curare' ? 'De volgende cel reageert niet.' : b === 'remmer' ? 'Het enzym werkt niet: de poorten blijven open.' : '5. Een enzym breekt de stof af.';
    if (!S.vraag) g.tekst(stap, 230, 350, { uitlijn: 'center', grootte: 16, kleur: K.vak, achter: true });
  });
}

/* ---------- summatie ---------- */
export const PLEK = { a: [40, 60], b: [30, 180], c: [88, 118], d: [138, 142], e: [92, 262], f: [150, 214] };
function summatie(g, S) {
  g.kader(460, 330, () => {
    const K = g.K, cx = 170, cy = 180, V = M.summatie(S.aan || []), vuurt = V >= M.DREMPEL;
    [[40, 72], [30, 186], [92, 276], [120, 60]].forEach(([x, y]) => { g.lijn([[cx, cy], [x, y]], K.ink, 11); g.lijn([[cx, cy], [x, y]], CEL, 8); });
    g.lijn([[cx, cy], [300, cy]], K.ink, 11); g.lijn([[cx, cy], [300, cy]], CEL, 8); g.bol(cx, cy, 42, CEL); g.lijn([[205, cy], [225, cy]], CEL, 8); g.bol(cx + 6, cy, 13, '#c9a0c9');
    M.SYNAPSEN.forEach(s => { const [x, y] = PLEK[s.id], aan = (S.aan || []).includes(s.id), kl = s.soort > 0 ? '#2d9a48' : K.rood; g.bol(x, y, 13, aan ? kl : '#fff', kl, 2.5); g.tekst(s.soort > 0 ? '+' : '−', x, y + 6, { uitlijn: 'center', grootte: 18, kleur: aan ? '#fff' : kl }); g.tekst(s.id.toUpperCase(), x - 18, y - 12, { uitlijn: 'center', grootte: 13, achter: true }); if (aan) { const f = golf(g.t, 1.4); g.bol(g.meng(x, 212, f), g.meng(y, cy, f), 4, kl, null); } });
    if (!S.vraag && vuurt) g.bol(g.meng(216, 296, golf(g.t, .9)), cy, 9, IMPULS);
    const b = { x: 356, y: 42, w: 40, h: 236 }, Y = v => b.y + b.h - (v + 90) / 60 * b.h; g.vak(b.x, b.y, b.w, b.h, 4, '#fff');
    if (!S.vraag) { g.ctx.fillStyle = vuurt ? '#f0b41e' : '#a9da8e'; g.ctx.fillRect(b.x + 1, Y(Math.min(-31, V)), b.w - 2, b.y + b.h - Y(Math.min(-31, V)) - 1); }
    [[-50, 'drempel', K.oranje], [-70, 'rust', K.soft]].forEach(([v, t, k]) => { g.lijn([[b.x - 8, Y(v)], [b.x + b.w + 8, Y(v)]], k, 2, [5, 4]); g.tekst(`−${-v}`, b.x + b.w + 12, Y(v) + 5, { grootte: 14, kleur: k }); g.tekst(t, b.x - 10, Y(v) - 5, { grootte: 13, uitlijn: 'right', kleur: k, achter: true }); });
    g.tekst('mV', b.x + 20, 34, { uitlijn: 'center', grootte: 14 }); g.tekst(S.vraag ? '?' : `${fmt(V)} mV`, b.x + 20, 302, { uitlijn: 'center', grootte: 17, kleur: K.vak });
    if (!S.vraag) g.tekst(vuurt ? 'impuls!' : 'geen impuls', 268, cy + 34, { uitlijn: 'center', grootte: 15, kleur: vuurt ? K.vak : K.soft, achter: true });
  });
}
/* ---------- doorsnede van een gemengde zenuw ---------- */
function zenuw(g) {
  g.kader(460, 330, () => {
    const K = g.K, c = g.ctx; g.bol(230, 165, 142, '#f6e7d3', K.ink, 2.5);
    [[165, 118, 54], [292, 122, 58], [178, 226, 52], [290, 232, 46]].forEach(([x, y, r], b) => {
      g.bol(x, y, r, '#fff8ec', '#b08d57', 3);
      for (let i = 0, n = 1; i < 4; i++, n = i * 6) for (let j = 0; j < n; j++) { const a = j / n * 6.283 + i, d = i * (r - 9) / 3.6, s = (i + j + b) % 2, q = 5.2 + ((i * 3 + j) % 3); g.bol(x + d * Math.cos(a), y + d * Math.sin(a), q, '#dbe7f7', K.ink, 1); g.bol(x + d * Math.cos(a), y + d * Math.sin(a), q * .55, s ? '#8cc4ec' : '#f4a9a0', null); }
    });
    [[232, 168, '#c0392b'], [250, 178, '#3b6fb5'], [118, 172, '#c0392b']].forEach(([x, y, k]) => g.bol(x, y, 8, k));
    [['bundel uitlopers', 60, 28, 140, 92], ['bloedvat', 400, 186, 252, 178], ['bindweefsel', 70, 312, 118, 226]].forEach(([t, x, y, a, b]) => { g.lijn([[x, y - (y > 200 ? 14 : -4)], [a, b]], K.soft, 1.4); g.tekst(t, x, y, { uitlijn: 'center', grootte: 15, achter: true }); });
  });
}
export const SCENES = { zenuw, neuron, keten, membraan: membraanScene, sterkte, race, synaps, summatie, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
