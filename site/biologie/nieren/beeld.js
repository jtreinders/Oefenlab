/* Nieren – alle beelden (canvas). */
import { membraan, deeltje, pomp } from '../../gedeeld/celmembraan.js';
import { regelkring, VLAK, blokBij } from '../../gedeeld/regelkring.js';
import * as M from './model.js';
import { fmt } from '../labkern.js';
import { PROCES, proces, venster, hormoon } from '../processen.js';
import { NIEREN, steroid } from './processen.js';
Object.assign(PROCES, NIEREN);

export const KRINGEN = {
  adh: { hoog: { waarde: 'osmotische waarde van het bloed', norm: '', receptor: 'osmoreceptoren', centrum: 'hypothalamus', signaal: 'meer ADH', effector: 'verzamelbuisjes', gevolg: 'meer water terug' }, laag: { signaal: 'minder ADH', gevolg: 'minder water terug' } },
  raas: { hoog: { waarde: 'bloeddruk', norm: '', receptor: 'cellen in de nier', centrum: 'bijnierschors', signaal: 'minder aldosteron', effector: 'nierbuisjes', gevolg: 'minder Na⁺ en water terug' }, laag: { signaal: 'aldosteron', gevolg: 'meer Na⁺ en water terug' } }
};
export const kring = (id, r) => ({ ...KRINGEN[id].hoog, ...(r < 0 ? KRINGEN[id].laag : {}), richting: r });

/* ---------- de weg door een niereenheid ---------- */
const DELEN = [
  [[92, 74], [112, 74]],
  [[112, 74], [126, 52], [142, 74], [128, 98], [146, 116], [166, 96], [178, 116], [180, 140]],
  [[180, 140], [180, 338], [186, 352], [198, 358]],
  [[198, 358], [210, 352], [216, 338], [216, 140]],
  [[216, 140], [216, 112], [230, 92], [218, 70], [236, 50], [256, 66], [248, 90], [270, 100], [306, 96]],
  [[306, 96], [312, 104], [312, 410]]
];
// Haarvaten rond de buisjes: ze beginnen achter de glomerulus en nemen op wat uit de buisjes terugkomt.
const HAARVAT = [[[46, 92], [62, 126], [96, 134], [146, 150], [146, 336], [164, 372], [198, 384], [232, 372], [250, 336], [250, 150], [240, 128], [6, 128]], [[250, 336], [278, 356], [278, 160], [250, 150]]];
const GLOM = [[14, 40], [44, 58], [60, 62], [66, 74], [58, 86], [44, 90]];
const vloeiend = p => { const u = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let k = 1; k <= 8; k++) { const t = k / 8, h = (q, w, e, r) => .5 * (2 * w + (e - q) * t + (2 * q - 5 * w + 4 * e - r) * t * t + (3 * w - q - 3 * e + r) * t ** 3); u.push([h(a[0], b[0], c[0], d[0]), h(a[1], b[1], c[1], d[1])]); } } return u; };
const PAD = DELEN.map((d, i) => i === 1 || i === 4 ? vloeiend(d) : d);
const LEN = PAD.map(p => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0)), TOT = LEN.reduce((a, b) => a + b);
function plek(s) { let r = s * TOT; for (let d = 0; d < PAD.length; d++) { if (r > LEN[d] && d < PAD.length - 1) { r -= LEN[d]; continue; } const deel = Math.min(1, r / LEN[d]), p = PAD[d]; for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (r > l && i < p.length - 1) { r -= l; continue; } const f = Math.min(1, r / l), u = (p[i][0] - p[i - 1][0]) / l, v = (p[i][1] - p[i - 1][1]) / l; return { x: p[i - 1][0] + u * l * f, y: p[i - 1][1] + v * l * f, d, deel, u, v }; } } }
const geel = o => { const f = Math.min(1, Math.max(0, Math.log(o / 60) / Math.log(20))); return `rgb(${Math.round(255 - 35 * f)},${Math.round(251 - 90 * f)},${Math.round(224 - 175 * f)})`; };
export const DEELNAAM = { kapsel: 'glomerulus en kapsel van Bowman', eerste: 'eerste gekronkelde nierbuisje', dalend: 'dalende been van de lis van Henle', stijgend: 'stijgende been van de lis van Henle', tweede: 'tweede gekronkelde nierbuisje', verzamel: 'verzamelbuisje' };
const IDS = Object.keys(DEELNAAM), PLEK = [[62, 74], [150, 78], [180, 240], [216, 240], [240, 76], [312, 240]];

function nefron(g, S) {
  const r = M.nier(S), K = g.K, stil = S.stil;
  g.kader(460, 400, () => {
    const c = g.ctx, gr = c.createLinearGradient(0, 150, 0, 396); gr.addColorStop(0, '#fbeee9'); gr.addColorStop(1, S.pil ? '#f3d5cb' : '#dd9c8d');
    c.fillStyle = '#fdf6f3'; c.fillRect(0, 0, 460, 150); c.fillStyle = gr; c.fillRect(0, 150, 460, 250); g.lijn([[0, 150], [460, 150]], '#c98f82', 1.5, [6, 5]);
    g.tekst('nierschors', 8, 147, { grootte: 12.5, kleur: '#7a3b2e' }); g.tekst('niermerg', 8, 168, { grootte: 13, kleur: '#7a3b2e' });
    // glomerulus
    HAARVAT.forEach(p => g.lijn(p, '#a83a33', 11)); HAARVAT.forEach(p => g.lijn(p, '#f0aaa2', 8));
    g.lijn([[14, 40], [44, 58]], '#d5524a', 9); g.lijn([[44, 90], HAARVAT[0][1]], '#d5524a', 5); g.bol(62, 74, 35, '#fffbe0', K.ink, 2);
    for (let i = 0; i < 7; i++) { const a = i * .9; g.bol(58 + Math.cos(a) * 12, 74 + Math.sin(a) * 13, 9, '#e98a80', '#a83a33', 1.2); }
    g.pijl(4, 34, 20, 44, '#a83a33', 2);
    PAD.forEach(p => g.lijn(p, K.ink, 19)); PAD.forEach((p, i) => g.lijn(p, r.voor < 1 ? '#fffdf5' : geel(i === 0 ? 300 : i === 3 ? (r.osmo[2] + r.osmo[3]) / 2 : r.osmo[i]), 15));
    if (!stil) { const langs = (p, n, v, r0) => { const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), T = L.reduce((a, b) => a + b); for (let i = 0; i < n; i++) { let s = ((g.t * v + i / n) % 1) * T, j = 0; while (j < L.length - 1 && s > L[j]) s -= L[j++]; const f = s / L[j]; g.bol(p[j][0] + (p[j + 1][0] - p[j][0]) * f, p[j][1] + (p[j + 1][1] - p[j][1]) * f, r0, '#c0332a', '#fff', 1); } }; langs(HAARVAT[0], 16, .045, 3.2); langs(HAARVAT[1], 4, .09, 3.2); if (r.voor >= 1) langs(GLOM, 4, .45, 4); }
    const sel = IDS.indexOf(S.deel); if (sel >= 0) { if (sel === 0) g.lijn(Array.from({ length: 41 }, (_, i) => [62 + 39 * Math.cos(i * Math.PI / 20), 74 + 39 * Math.sin(i * Math.PI / 20)]), K.oranje, 5); else { c.globalAlpha = .55; g.lijn(PAD[sel], K.oranje, 27); c.globalAlpha = 1; g.lijn(PAD[sel], geel(300), 15); } }
    // deeltjes
    if (!stil) {
      const N = 69, v = .045, deel = r.voor / 270, vol = r.volume.map(x => Math.sqrt(x / 100));
      // Bij 180 L voorurine zijn er ongeveer 46 deeltjes; zonder voorurine geen enkel.
      for (let i = 0; i < N; i++) {
        if ((i * .7549) % 1 >= deel) continue;
        const soort = i % 5 === 1 ? 'glucose' : i % 5 === 3 ? 'ureum' : i % 23 === 5 && S.lek ? 'eiwit' : 'water', rang = (i * .618) % 1, tt = g.t * v + 1 + i / N, s = tt % 1; if (g.t < 1e3 && tt < 1) continue;
        // waar verlaat dit deeltje het buisje?
        let uit = 9; const q = soort === 'water' ? vol : soort === 'glucose' ? [1, ...Array(5).fill(Math.sqrt(r.voor ? r.glucose / (r.voor * (S.glucose || 5)) : 0))] : soort === 'ureum' ? [1, .75, .75, .75, .75, .72 - .1 * (S.adh ?? .5)] : [1, 1, 1, 1, 1, 1];
        let cum = 0; for (let d = 1; d < 6; d++) { const s0 = (cum += LEN[d - 1]) / TOT, s1 = s0 + LEN[d] / TOT; if (q[d] <= rang) { const f = (q[d - 1] - rang) / Math.max(.001, q[d - 1] - q[d]); uit = s0 + (s1 - s0) * Math.max(.04, Math.min(1, f)); break; } }
        const p = plek(Math.min(s, uit)); let { x, y } = p, a = 1; if (s > uit) { const w = Math.min(1, (s - uit) / .05); // Terug naar het bloed: naar het haarvat dat langs dit deel loopt.
          const naar = p.d === 2 ? [146, y] : p.d === 3 ? [250, y] : p.d === 5 ? [278, Math.max(160, y)] : p.d === 1 ? [Math.min(146, x), 134] : [Math.min(240, x), 128]; x = g.meng(x, naar[0], w); y = g.meng(y, naar[1], w); a = w < .8 ? 1 : 1 - (w - .8) * 5; }
        if (a <= 0) continue; c.globalAlpha = a; soort === 'water' ? g.bol(x, y, 4, '#3d8fe0', '#1c5fa8', 1) : deeltje(g, x, y, soort, soort === 'eiwit' ? 8 : 6); c.globalAlpha = 1;
      }
    }
    // Dalende been: waterkanalen in de wand. Stijgende been: pompen voor zout, en geen water door de wand.
    [190, 240, 290].forEach(y => { g.lijn([[171, y - 5], [171, y + 5]], '#fff', 5); g.lijn([[166, y - 6], [176, y - 6]], '#1c5fa8', 3); g.lijn([[166, y + 6], [176, y + 6]], '#1c5fa8', 3); g.bol(226, y, 6.5, '#f0b41e', K.ink, 1.4); g.pijl(222, y, 236, y, K.ink, 1.6); });
    if (r.voor < 1) g.tekst('geen voorurine', 230, 190, { uitlijn: 'center', grootte: 15, kleur: K.oranje, achter: true });
    if (S.nummers) PLEK.forEach(([x, y], i) => { g.bol(x, y, 13, '#fff', K.ink, 2); g.tekst(String(i + 1), x, y + 6, { uitlijn: 'center', grootte: 16 }); });
    else if (S.vraag) return;
    else if (S.namen) [['kapsel van', 'Bowman', 28, 18], ['eerste', 'nierbuisje', 112, 18], ['tweede', 'nierbuisje', 222, 18]].forEach(([a, b, x, y]) => { g.tekst(a, x, y, { grootte: 12.5 }); g.tekst(b, x, y + 14, { grootte: 12.5 }); });
    if (S.namen && !S.nummers) { g.tekst('waterkanaal', 62, 262, { grootte: 12, achter: true, kleur: '#1c5fa8' }); g.lijn([[128, 258], [164, 242]], '#1c5fa8', 1.4); g.tekst('zoutpomp', 254, 284, { grootte: 12, achter: true, kleur: '#7a5a00' }); g.tekst('haarvat', 246, 392, { grootte: 12.5, achter: true, kleur: '#a83a33' }); g.tekst('lis van Henle', 54, 318, { grootte: 14, achter: true }); g.tekst('dalend', 122, 226, { grootte: 12.5, achter: true }); g.tekst('stijgend', 230, 226, { grootte: 12.5, achter: true }); g.tekst('verzamel-', 328, 200, { grootte: 13 }); g.tekst('buisje', 328, 215, { grootte: 13 }); g.tekst('naar het nierbekken', 328, 390, { grootte: 12 }); }
    if (S.meting && !S.vraag) {
      const V = r.volume, w = v => fmt(v, v < 1 ? 1 : 2) + '%'; if (r.voor >= 1) [[128, 24, 0], [150, 136, 1], [198, 384, 2], [262, 142, 4]].forEach(([x, y, i]) => g.tekst(w(V[i]), x, y, { uitlijn: 'center', grootte: 14, kleur: K.blauw, achter: true })); if (r.voor >= 1) g.tekst(w(V[5]), 330, 372, { grootte: 14, kleur: K.blauw });
      g.tekst('urine per dag', 392, 34, { uitlijn: 'center', grootte: 13 }); beker(g, 356, 44, 72, 120, r); g.tekst(`${fmt(r.urine, 2)} L`, 392, 186, { uitlijn: 'center', grootte: 18, kleur: K.vak, achter: true });
    }
  });
}
function beker(g, x, y, w, h, r) { const c = g.ctx, f = Math.min(1, Math.sqrt(r.urine / 12)); c.save(); c.beginPath(); c.roundRect(x, y, w, h, [2, 2, 12, 12]); c.fillStyle = '#fff'; c.fill(); c.clip(); c.fillStyle = geel(r.osm); c.fillRect(x, y + h * (1 - f), w, h * f); c.restore(); g.vak(x, y, w, h, [2, 2, 12, 12], null, g.K.ink, 2); }

/* ---------- het filter ---------- */
function filter(g, S) {
  g.kader(460, 340, () => {
    const K = g.K, c = g.ctx, d = S.druk ?? 1, net = Math.max(0, (d - .4) / .6), my = 170, gaten = [60, 145, 230, 315, 400], breed = S.lek ? 24 : 11;
    c.fillStyle = '#fbd9d5'; c.fillRect(0, 34, 460, my - 34); c.fillStyle = '#fffbe0'; c.fillRect(0, my + 16, 460, 154); g.tekst('bloed in de glomerulus', 8, 24, { grootte: 14 }); g.tekst('voorurine in het kapsel van Bowman', 8, 332, { grootte: 14 });
    let x0 = -4; [...gaten, 480].forEach(x => { g.vak(x0, my, x - breed - x0, 16, 6, '#e98a80', '#a83a33', 1.5); x0 = x + breed; });
    const t = S.stil ? 0 : g.t, T = ['water', 'glucose', 'water', 'ureum', 'Na', 'water', 'eiwit', 'cel'];
    for (let i = 0; i < 40; i++) {
      const s = T[i % 8], klein = s !== 'eiwit' && s !== 'cel', gaat = net > 0 && (klein || (s === 'eiwit' && S.lek)) && (i * .618) % 1 < .3 + net * .3, f = ((t * .09 + i / 40) % 1), gx = gaten[i % 5], h = 50 + (i * 47) % 92;
      let x = f * 520 - 30, y = h; if (gaat) { const p = gx / 520, q = (f - p) * 5; if (q > -.4) { const u = Math.min(1, (q + .4) / .5); x = x * (1 - u) + (gx + (q > .1 ? Math.sin(i) * (q - .1) * 22 : 0)) * u; y = h + (my + 8 - h) * Math.min(1, u) + Math.max(0, q - .1) * 90; if (y > 312) continue; } }
      if (!gaat && !klein) y = Math.min(y, 132);
      s === 'cel' ? (g.bol(x, y, 17, '#d5524a', '#8e2a24', 1.5), g.bol(x, y, 7, '#e4837b', null)) : s === 'water' ? g.bol(x, y, 4.5, '#3d8fe0', '#1c5fa8', 1) : deeltje(g, x, y, s, s === 'eiwit' ? 14 : 8);
    }
    if (!S.vraag) g.tekst(net === 0 ? 'Te weinig druk: er wordt niets gefilterd.' : `${fmt(M.nier({ druk: d }).voor, 2)} L voorurine per dag`, 452, 24, { uitlijn: 'right', grootte: 14, kleur: K.vak });
  });
}

/* ---------- cel van het eerste nierbuisje ---------- */
function cel(g, S) {
  g.kader(460, 386, () => {
    const K = g.K, c = g.ctx, t = S.stil ? 0 : g.t, stop = S.stop, vol = S.glucose === 'hoog';
    c.fillStyle = '#fffbe0'; c.fillRect(0, 0, 460, 92); c.fillStyle = '#eef4ea'; c.fillRect(0, 92, 460, 158); c.fillStyle = '#fbe9e6'; c.fillRect(0, 250, 460, 100);
    membraan(g, { x: 0, y: 84, w: 460, h: 32 }); membraan(g, { x: 0, y: 234, w: 460, h: 32 });
    g.tekst('voorurine', 8, 22, { grootte: 14 }); g.tekst('cel van het nierbuisje', 8, 138, { grootte: 14 }); g.tekst('weefselvloeistof en bloed', 8, 342, { grootte: 14 });
    // symport
    [140, 260].forEach((x, k) => { g.vak(x - 24, 76, 20, 48, 7, '#8cc4ec'); g.vak(x + 4, 76, 20, 48, 7, '#8cc4ec'); c.fillStyle = '#fff'; c.fillRect(x - 4, 76, 8, 48); if (S.blok) { g.lijn([[x - 14, 84], [x + 14, 116]], K.rood, 4); g.lijn([[x + 14, 84], [x - 14, 116]], K.rood, 4); } else if (!stop) { const f = (t * .3 + k * .5) % 1; deeltje(g, x - 7, g.meng(36, 170, f), 'Na', 9); deeltje(g, x + 10, g.meng(36, 170, f), 'glucose', 8); } });
    if (!S.vraag) { g.tekst('Na⁺ en glucose samen', 290, 70, { grootte: 13, achter: true }); g.tekst('(symport)', 290, 138, { grootte: 13 }); }
    // pomp
    const f = stop ? 0 : (t * .35) % 1; pomp(g, { x: 120, y: 234, h: 32, fase: f, tekst: stop ? '' : 'ATP' }); if (!stop) { const u = Math.min(1, f * 2); for (let i = 0; i < 3; i++) deeltje(g, 108 + i * 12, g.meng(200, 312, u), 'Na', 8); if (f > .5) for (let i = 0; i < 2; i++) deeltje(g, 112 + i * 16, g.meng(312, 200, (f - .5) * 2), 'K', 8); } else { g.lijn([[104, 238], [136, 264]], K.rood, 4); g.lijn([[136, 238], [104, 264]], K.rood, 4); }
    if (!S.vraag) g.tekst('Na⁺-K⁺-pomp', 156, 288, { grootte: 13, achter: true });
    // glucosepoort
    g.vak(326, 226, 16, 48, 7, '#f4c28a'); g.vak(354, 226, 16, 48, 7, '#f4c28a'); c.fillStyle = '#fff'; c.fillRect(342, 226, 12, 48); if (!stop && !S.blok) deeltje(g, 348, g.meng(190, 320, (t * .3) % 1), 'glucose', 8); if (!S.vraag) g.tekst('poort voor glucose', 326, 214, { grootte: 13 });
    const n = stop || S.blok ? 9 : vol ? 11 : 3; for (let i = 0; i < n; i++) deeltje(g, 320 + (i % 6) * 24 + Math.sin(t + i) * 3, 22 + Math.floor(i / 6) * 24 + Math.cos(t * .9 + i) * 3, 'glucose', 8);
    for (let i = 0; i < 5; i++) deeltje(g, 30 + i * 19 + Math.sin(t * .8 + i) * 3, 46 + (i % 2) * 14, 'Na', 8);
    if (stop) for (let i = 0; i < 6; i++) deeltje(g, 210 + (i % 6) * 18, 180 + (i % 2) * 16, 'Na', 8);
    if (!S.vraag) g.tekst(S.blok ? 'De symporter is geblokkeerd: glucose blijft in de voorurine.' : stop ? 'Geen verschil in Na⁺ meer: glucose blijft in de voorurine.' : vol ? 'Alle symporters zijn bezet. De rest blijft in de voorurine.' : 'Bijna alle glucose gaat terug naar het bloed.', 230, 374, { uitlijn: 'center', grootte: 14, kleur: K.vak, max: 440 });
  });
}

/* ---------- lis van Henle ---------- */
function henle(g, S) {
  g.kader(460, 392, () => {
    const K = g.K, c = g.ctx, top = S.pil ? 400 : 1200, o = y => 300 + (top - 300) * Math.max(0, Math.min(1, (y - 60) / 240)), t = S.stil ? 0 : g.t;
    for (let i = 0; i < 6; i++) { const y = 40 + i * 50, f = (o(y + 25) - 300) / 900; c.fillStyle = `rgb(${253 - 40 * f},${242 - 100 * f},${236 - 115 * f})`; c.fillRect(0, y, 460, 51); }
    const buis = (x, y0, y1, van, tot) => { c.fillStyle = K.ink; c.fillRect(x - 20, y0, 40, y1 - y0); for (let i = 0; i < 24; i++) { const y = y0 + (y1 - y0) * i / 24; c.fillStyle = geel(van + (tot - van) * i / 24); c.fillRect(x - 17, y, 34, (y1 - y0) / 24 + 1); } };
    g.lijn([[150, 304], [160, 330], [200, 338], [240, 330], [250, 304]], K.ink, 40); g.lijn([[150, 300], [160, 328], [200, 337], [240, 328], [250, 300]], geel(top), 34);
    buis(150, 20, 306, 300, top); buis(250, 20, 306, S.pil ? 280 : 100, top);
    if (!S.stil) {
      for (let i = 0; i < 7; i++) { const f = (t * .12 + i / 7) % 1; g.bol(150, g.meng(24, 312, f), 4.5, '#3d8fe0', '#1c5fa8', 1); g.bol(250, g.meng(312, 24, f), 4.5, '#3d8fe0', '#1c5fa8', 1); }
      if (!S.pil || S.water) for (let i = 0; i < 4; i++) { const f = (t * .5 + i * .27) % 1; g.bol(g.meng(146, 88, f), 90 + i * 58, 4.5, '#3d8fe0', '#1c5fa8', 1); }
      if (!S.pil) for (let i = 0; i < 4; i++) { const f = (t * .45 + i * .31) % 1; deeltje(g, g.meng(256, 318, f), 80 + i * 60, i % 2 ? 'Cl' : 'Na', 9); }
    }
    g.pijl(150, 6, 150, 20, K.ink); g.pijl(250, 20, 250, 4, K.ink);
    if (S.vraag) { g.tekst('A', 150, 175, { uitlijn: 'center', grootte: 20, achter: true }); g.tekst('B', 250, 175, { uitlijn: 'center', grootte: 20, achter: true }); return; }
    g.tekst('dalend: water eruit', 8, 62, { grootte: 14, kleur: K.blauw, max: 100 }); g.tekst(S.pil ? 'stijgend: weinig zout eruit, geen water' : 'stijgend: zout eruit, geen water', 332, 62, { grootte: 14, kleur: '#1d6b30', max: 120 }); if (S.pil) g.tekst('pomp geremd', 332, 134, { grootte: 14, kleur: K.rood });
    [[60, 'schors'], [180, ''], [300, 'merg']].forEach(([y, n]) => { g.tekst(fmt(M.mpa(o(y)), o(y) < 380 ? 1 : 2), 200, y + 5, { uitlijn: 'center', grootte: 14, achter: true }); if (n) g.tekst(n, 8, y + 50 - (y > 200 ? 20 : 0), { grootte: 14, kleur: '#7a3b2e' }); });
    g.tekst('osmotische waarde van het weefsel in 10⁶ Pa', 230, 382, { uitlijn: 'center', grootte: 13 });
  });
}

/* ---------- verzamelbuisje met ADH ---------- */
function verzamel(g, S) {
  const r = M.nier(S), a = S.adh ?? .5;
  g.kader(460, 370, () => {
    const K = g.K, c = g.ctx, t = S.stil ? 0 : g.t, n = Math.round(a * 6), gr = c.createLinearGradient(0, 0, 0, 370); gr.addColorStop(0, '#fbeee9'); gr.addColorStop(1, '#dd9c8d'); c.fillStyle = gr; c.fillRect(0, 0, 300, 370);
    c.fillStyle = '#eef4ea'; c.fillRect(150, 0, 56, 370); g.lijn([[150, 0], [150, 370]], '#a87f2a', 4); g.lijn([[206, 0], [206, 370]], '#a87f2a', 4);
    const v = c.createLinearGradient(0, 0, 0, 370); v.addColorStop(0, geel(100)); v.addColorStop(1, geel(r.osm)); c.fillStyle = v; c.fillRect(40, 0, 108, 370);
    g.tekst('cel', 178, 20, { uitlijn: 'center', grootte: 13 }); g.tekst('merg', 214, 20, { grootte: 13 });
    for (let i = 0; i < 6; i++) { const y = 58 + i * 50, open = i < n; if (open) { g.vak(141, y - 13, 18, 8, 3, '#8cc4ec'); g.vak(141, y + 5, 18, 8, 3, '#8cc4ec'); g.vak(197, y - 13, 18, 8, 3, '#8cc4ec'); g.vak(197, y + 5, 18, 8, 3, '#8cc4ec'); if (!S.stil) for (let j = 0; j < 2; j++) g.bol(g.meng(120, 262, (t * .4 + i * .23 + j * .5) % 1), y, 4.5, '#3d8fe0', '#1c5fa8', 1); g.vak(272, y - 7, 20, 13, 6, '#c3b1e1'); } else g.bol(178, y, 10, '#fff', K.ink, 1.3), g.vak(172, y - 4, 12, 8, 3, '#8cc4ec'); }
    for (let i = 0; i < 9; i++) g.bol(62 + (i * 37) % 70, (t * 26 + i * 43) % 370, 4.5, '#3d8fe0', '#1c5fa8', 1);
    g.tekst('voorurine', 48, 20, { grootte: 13, achter: true });
    if (S.vraag) { g.tekst('?', 380, 180, { uitlijn: 'center', grootte: 40 }); return; }
    g.tekst('urine per dag', 382, 60, { uitlijn: 'center', grootte: 14 }); beker(g, 338, 76, 88, 170, r); g.tekst(`${fmt(r.urine, 2)} L`, 382, 276, { uitlijn: 'center', grootte: 22, kleur: K.vak }); g.tekst(`osmotische waarde ${fmt(M.mpa(r.osm), 2)} · 10⁶ Pa`, 382, 298, { uitlijn: 'center', grootte: 13, max: 150 });
  });
}

/* ---------- meestroom en tegenstroom ---------- */
function stroom(g, S) {
  g.kader(460, 370, () => {
    const K = g.K, c = g.ctx, r = M.stroom(S.mee), t = S.stil ? 0 : g.t, L = { x: 40, w: 390 }, kleur = v => `rgb(${Math.round(90 + 150 * v / 100)},${Math.round(130 - 50 * v / 100)},${Math.round(220 - 150 * v / 100)})`;
    const [na, nb] = S.namen || ['warm bloed naar de poot', 'koud bloed naar het lichaam'];
    [['a', 40], ['b', 92]].forEach(([k, y]) => { for (let i = 0; i < 60; i++) { c.fillStyle = S.vraag ? '#e6ebf3' : kleur(r[i][k]); c.fillRect(L.x + L.w * i / 60, y, L.w / 60 + 1, 34); } g.vak(L.x, y, L.w, 34, 4, null, K.ink, 2); for (let i = 0; i < 6; i++) { let f = (t * .15 + i / 6) % 1; if (k === 'b' && !S.mee) f = 1 - f; const x = L.x + 14 + (L.w - 28) * f, d = k === 'b' && !S.mee ? -1 : 1; g.pijl(x - 8 * d, y + 17, x + 8 * d, y + 17, '#fff', 3); } });
    g.tekst(na, L.x, 32, { grootte: 14 }); g.tekst(nb, L.x, 143, { grootte: 14 });
    if (!S.vraag) for (let i = 0; i < 9; i++) { const v = r[Math.round((i + .5) / 9 * 60)], d = v.a - v.b; if (d > 3) g.pijl(L.x + L.w * (i + .5) / 9, 72, L.x + L.w * (i + .5) / 9, 94, K.oranje, 1 + d / 30); }
    const { X, Y } = g.assen({ x: 46, y: 186, w: 380, h: 140 }, { xmin: 0, xmax: 1, ymin: 0, ymax: 100, xt: [], yt: [0, 50, 100], xl: 'plaats langs de vaten', yl: S.as || 'warmte (%)' });
    if (S.vraag) return; g.lijn(r.map(p => [X(p.x), Y(p.a)]), '#c93a2e', 3.2); g.lijn(r.map(p => [X(p.x), Y(p.b)]), '#2f6fd0', 3.2, [8, 5]);
    g.tekst(`overgedragen: ${Math.round(100 - r.at(-1).a)}%`, 424, 178, { uitlijn: 'right', grootte: 15, kleur: K.vak });
  });
}

/* ---------- concentraties in bloedplasma, voorurine en urine (mmol/L; eiwit in g/L) ---------- */
export function gehalte(S) { const r = M.nier(S), gl = S.glucose || 5; return { glucose: [gl, gl, r.glucose / r.urine], ureum: [5, 5, r.ureum / r.urine], 'Na⁺': [140, 140, r.zout / 2 / r.urine], eiwit: [70, S.lek ? 2 : 0, S.lek ? r.eiwit / r.urine : 0] }; }
function staven(g, S) {
  const q = gehalte(S), n = Object.keys(q), max = { glucose: 60, ureum: 300, 'Na⁺': 200, eiwit: 80 };
  g.kader(460, 340, () => { n.forEach((s, i) => { const x0 = 14 + i * 112, b = 262; g.tekst(s, x0 + 48, 34, { uitlijn: 'center', grootte: 16 }); g.lijn([[x0, b], [x0 + 98, b]], g.K.ink, 1.5); q[s].forEach((v, k) => { const h = Math.min(1, v / max[s]) * 190, x = x0 + 4 + k * 31; if (S.vraag && k === 2) return g.tekst('?', x + 13, b - 8, { uitlijn: 'center', grootte: 20 }); g.vak(x, b - h, 26, Math.max(1, h), 3, ['#e98a80', '#fff3b0', '#e0a93a'][k]); g.tekst(fmt(v, v < 10 ? 1 : 2), x + 13, b - h - 6, { uitlijn: 'center', grootte: 12 }); }); g.tekst(s === 'eiwit' ? 'g/L' : 'mmol/L', x0 + 48, b + 18, { uitlijn: 'center', grootte: 12, kleur: g.K.soft }); });
    [['#e98a80', 'bloedplasma'], ['#fff3b0', 'voorurine'], ['#e0a93a', 'urine']].forEach(([k, t], i) => { g.vak(60 + i * 130, 308, 16, 16, 3, k); g.tekst(t, 82 + i * 130, 321, { grootte: 14 }); }); });
}
let SCHEMA = false;
export const BLOK = { adh: { waarde: 'bloedWater', receptor: 'osmo', centrum: 'adhAf', effector: 'nierbuis' }, raas: { waarde: 'drukLaag', receptor: 'renine', centrum: 'aldoAf', effector: 'aldoWerk' } };
export function raak(px, py, W, H) { if (!SCHEMA) return null; const [w, h] = VLAK, s = Math.min(W / w, H / h); return blokBij((px - (W - w * s) / 2) / s, (py - (H - h * s) / 2) / s) || null; }
function kringbeeld(g, S) {
  const r = S.r ?? 1, b = S.kring === 'raas' && r > 0 ? null : BLOK[S.kring]; SCHEMA = !!S.tik;
  regelkring(g, { ...kring(S.kring, r), stuk: S.stuk, tik: S.tik, verberg: S.verberg, ...(b && { signaalbeeld: (x, y) => S.kring === 'raas' ? steroid(g, x, y, .7) : hormoon(g, x, y, 'ADH', .9), venster: Object.fromEntries(Object.entries(b).map(([k, id], i) => [k, (x, y, w, h) => venster(g, id, x, y, w, h, { r, fase: 2 + i * .8 })])) }) });
}
export const SCENES = { nefron, filter, cel, henle, verzamel, stroom, staven, kring: kringbeeld, proces: (g, S) => { SCHEMA = false; proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }); } };
