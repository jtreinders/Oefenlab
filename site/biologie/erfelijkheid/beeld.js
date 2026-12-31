/* Erfelijkheid – de beelden (canvas). Moeder is overal oranje, vader overal blauw. */
import * as M from './model.js';
import { F, klem, meng, INK, ovaal, vlak, label, doorzicht } from '../tekenhulp.js';

export const MOE = '#f4b03c', VAD = '#8cc4ec', LMOE = '#fbdfa8', LVAD = '#cfe6f8';
const mid = (g, t, x, y, o = {}) => g.tekst(t, x, y, { uitlijn: 'center', ...o });
const balk = (g, kop, zin) => { g.vak(0, 342, 460, 62, 8, g.K.wash, null); g.tekst(kop, 12, 360, { grootte: 17, kleur: g.K.vak, max: 436 }); g.tekst(zin, 12, 379, { grootte: 14, vet: false, max: 436 }); };
/** Tekst binnen een verschoven of geschaald stuk tekening: g.tekst houdt tekst binnen het beeld en schuift hem daar weg. */
const los = (g, t, x, y, px = 14, kl = INK) => { const c = g.ctx; c.font = `700 ${px}px "Atkinson Hyperlegible", system-ui, sans-serif`; c.fillStyle = kl; c.fillText(t, x - c.measureText(t).width / 2, y); };
const chip = (g, a, x, y, kl, r = 15) => { g.bol(x, y, r, kl, INK, 1.8); mid(g, M.allel(a), x, y + r * .36, { grootte: r * 1.12 }); };
const vorm = (g, pad, vul, rand = INK, dik = 1.8) => { const c = g.ctx; c.beginPath(); pad(c); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dik; c.lineJoin = 'round'; c.stroke(); } };
const plek = (g, x, y, s, fn) => { const c = g.ctx; c.save(); c.translate(x, y); c.scale(s, s); fn(); c.restore(); };

/* ---------- planten, dieren en mensen: ongeveer 70 × 70 rond (0, 0) ---------- */
function erwt(g, kl) {
  const [vlag, zij, kiel, r] = kl === 'paars' ? ['#b065c9', '#7a2f86', '#e6c4ee', '#4d1a57'] : ['#ffffff', '#f1f3ee', '#fffdf2', '#6b7668'];
  g.lijn([[2, 34], [0, 16]], '#4e8a3a', 4); ovaal(g, 1, 17, 9, 6, '#7db561', '#3f6e2f', 1.4);
  vorm(g, c => { c.moveTo(0, 14); c.bezierCurveTo(-40, 14, -42, -26, -18, -30); c.bezierCurveTo(-8, -32, -3, -27, 0, -22); c.bezierCurveTo(3, -27, 8, -32, 18, -30); c.bezierCurveTo(42, -26, 40, 14, 0, 14); }, vlag, r, 1.8);
  ovaal(g, -9, 3, 9, 13, zij, r, 1.5, .5); ovaal(g, 9, 3, 9, 13, zij, r, 1.5, -.5); ovaal(g, 0, 8, 6, 9, kiel, r, 1.4);
}
function wonder(g, kl) {
  const v = { rood: '#d3263a', roze: '#f3a3bd', wit: '#ffffff' }[kl], r = { rood: '#7d1020', roze: '#a14c6b', wit: '#6b7668' }[kl], c = g.ctx;
  g.lijn([[0, 36], [0, 12]], '#4e8a3a', 4);
  for (let i = 0; i < 5; i++) { c.save(); c.rotate(i * Math.PI * .4); vorm(g, c => { c.moveTo(0, 0); c.bezierCurveTo(-22, -10, -18, -32, -5, -30); c.lineTo(0, -26); c.lineTo(5, -30); c.bezierCurveTo(18, -32, 22, -10, 0, 0); }, v, r, 1.5); c.restore(); }
  g.bol(0, 0, 5, '#fff7d6', r, 1.2); for (let i = 0; i < 5; i++) { const h = i * 1.257 + .6; g.lijn([[0, 0], [Math.cos(h) * 13, Math.sin(h) * 13]], r, 1); g.bol(Math.cos(h) * 13, Math.sin(h) * 13, 2, '#e9b93a', null); }
}
function hond(g, kl) {
  const [v, d, r] = kl === 'zwart' ? ['#3b3f47', '#24272d', '#101216'] : ['#8a5a35', '#6b4122', '#41260f'];
  ovaal(g, 0, 30, 24, 14, v, r); ovaal(g, 0, -2, 27, 28, v, r);
  vorm(g, c => { c.moveTo(-18, -22); c.bezierCurveTo(-38, -26, -40, 2, -31, 16); c.bezierCurveTo(-24, 16, -20, 0, -18, -22); }, d, r); vorm(g, c => { c.moveTo(18, -22); c.bezierCurveTo(38, -26, 40, 2, 31, 16); c.bezierCurveTo(24, 16, 20, 0, 18, -22); }, d, r);
  ovaal(g, 0, 13, 16, 13, kl === 'zwart' ? '#4c515b' : '#9d6b44', r, 1.4); ovaal(g, 0, 6, 6.5, 4.6, kl === 'zwart' ? '#0d0e11' : '#4a2a17', null);
  g.lijn([[0, 10], [0, 17], [-6, 20]], r, 1.6); g.lijn([[0, 17], [6, 20]], r, 1.6);
  [-10, 10].forEach(x => { ovaal(g, x, -6, 4.4, 4.8, kl === 'zwart' ? '#a8692c' : '#c79a4b', r, 1.2); g.bol(x, -6, 2.4, '#0d0e11', null); g.bol(x + 1, -7.4, 1, '#fff', null); });
}
function merel(g, kl) {
  const wit = kl === 'albino', v = wit ? '#fffdf8' : '#33353c', d = wit ? '#f1ece2' : '#202127', r = wit ? '#85796a' : '#0d0e11', sn = wit ? '#f0c79a' : '#f09a1c';
  g.lijn([[-2, 18], [-4, 34], [-10, 35]], sn, 2.4); g.lijn([[6, 17], [6, 34], [0, 35]], sn, 2.4);
  vorm(g, c => { c.moveTo(18, 4); c.lineTo(42, 20); c.lineTo(36, 25); c.lineTo(12, 16); c.closePath(); }, d, r);
  vorm(g, c => { c.moveTo(-26, -14); c.bezierCurveTo(-26, 14, -8, 24, 8, 20); c.bezierCurveTo(22, 16, 26, 8, 22, 0); c.bezierCurveTo(10, -12, -2, -10, -8, -18); }, v, r);
  g.bol(-17, -17, 12.5, v, r, 1.8); vorm(g, c => { c.moveTo(-28, -21); c.lineTo(-43, -15); c.lineTo(-28, -13); c.closePath(); }, sn, r, 1.4);
  vorm(g, c => { c.moveTo(-8, -4); c.bezierCurveTo(4, -8, 18, 0, 27, 12); c.bezierCurveTo(12, 14, -4, 12, -8, -4); }, d, r, 1.4);
  g.bol(-20, -19, 3.4, wit ? '#fff' : sn, null); g.bol(-20, -19, 2.3, wit ? '#d6556a' : '#000', null);
}
function konijn(g, kl) {
  if (kl === 'dood') { const c = g.ctx; c.setLineDash([5, 4]); g.bol(0, 4, 24, '#f1f3f7', '#6b7686', 2); c.setLineDash([]); los(g, 'sterft', 0, 9, 14, '#4f5a6e'); return; }
  const dw = kl === 'dwerg', v = '#b99a7a', r = '#5b4631', c = g.ctx; c.save(); if (dw) { c.translate(0, 12); c.scale(.74, .74); }
  ovaal(g, 12, 16, 24, 18, v, r); g.bol(35, 16, 7, '#f7f1e8', r, 1.4); const o = dw ? 13 : 24;
  ovaal(g, -17, -14 - o * .8, 5.5, o, v, r, 1.8, -.12); ovaal(g, -6, -14 - o * .8, 5.5, o, v, r, 1.8, .2); ovaal(g, -6, -14 - o * .8, 2.4, o * .7, '#e9c3bb', null, 1, .2);
  dw ? g.bol(-13, 0, 19, v, r, 1.8) : ovaal(g, -14, -1, 18, 15, v, r); g.bol(-18, -4, 2.8, '#16110c', null); ovaal(g, -30, 2, 2.4, 1.8, '#c4746e', null); ovaal(g, -8, 32, 10, 4, v, r, 1.4); ovaal(g, 20, 33, 13, 4.5, v, r, 1.4); c.restore();
}
/** Hoofd en schouders. aan = heeft de eigenschap (gevuld, met een streep zodat kleur niet het enige verschil is). */
function mens(g, aan) { const v = aan ? '#8fb3a0' : '#ffffff'; vorm(g, c => { c.moveTo(-28, 34); c.bezierCurveTo(-28, 8, -14, 6, 0, 6); c.bezierCurveTo(14, 6, 28, 8, 28, 34); c.closePath(); }, v, INK, 2); g.bol(0, -12, 15, v, INK, 2); if (aan) { g.lijn([[-18, 32], [-4, 10]], INK, 1.5); g.lijn([[-5, 32], [9, 10]], INK, 1.5); g.lijn([[9, 32], [20, 14]], INK, 1.5); } }
/** Teken uit een stamboom: vrouw = rondje, man = vierkant, gevuld = heeft de eigenschap. */
export const teken = (g, s, z, x, y, r = 16, rand = INK, dik = 2.2) => { const v = z ? '#2f6b4a' : '#fff'; s === 'v' ? g.bol(x, y, r, v, rand, dik) : g.vak(x - r * .92, y - r * .92, r * 1.84, r * 1.84, 2, v, rand, dik); };
function druppel(g, t) { vorm(g, c => { c.moveTo(0, -34); c.bezierCurveTo(10, -14, 26, 0, 26, 14); c.arc(0, 14, 26, 0, Math.PI); c.bezierCurveTo(-26, 0, -10, -14, 0, -34); }, '#f3b9b3', '#8e2b25', 2); los(g, t, 0, 22, 22); }
export function wezen(g, k, f, x, y, s = 1) {
  plek(g, x, y, s, () => {
    if (k === 'erwt') erwt(g, f); else if (k === 'inter') wonder(g, f); else if (k === 'hond') hond(g, f); else if (k === 'merel') merel(g, f); else if (k === 'dwerg') konijn(g, f); else if (k === 'bloed') druppel(g, f);
    else if (k === 'taai' || k === 'hunt') mens(g, f === 'ziek'); else teken(g, f.startsWith('meisje') ? 'v' : 'm', f.endsWith('B'), 0, 0, 24);
  });
}

/* ---------- kruisingsschema ----------
   S: k, m, v (genotypen), fase 1 ouders · 2 geslachtscellen · 3 vakjes, vraag (vraagtekens), geheim (ook de ouders verborgen), alleen (genotype zonder tekening), zoek (rol van de ouder met een vraagteken) */
const KX = [205, 345], KY = [152, 276];
function kruis(g, S) {
  const k = S.k || 'hond', e = M.EIG[k], m = S.m, v = S.v, t = S.stil ? 99 : g.t, max = S.fase || 3, c = M.vakjes(m, v), kan = M.kruis(k, m, v);
  g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 336);
    const fv = S.fase === 1 ? 0 : F(t, .8, 2.2), wm = S.zoek === 'm', wv = S.zoek === 'v';
    g.vak(4, 4, 132, 84, 8, '#fff', g.K.line); g.tekst('vader', 12, 22, { grootte: 14 }); g.tekst(wv ? '?' : S.geheim ? '??' : M.schrijf(k, v), 12, 46, { grootte: 20 }); if (!S.geheim && !e.geslacht && !S.zonder) wezen(g, k, e.zie(v), 100, 48, .8); if (e.geslacht) teken(g, 'm', e.zie(v).endsWith('B'), 100, 48, 20);
    g.vak(4, 164, 112, 100, 8, '#fff', g.K.line); g.tekst('moeder', 12, 182, { grootte: 14 }); g.tekst(wm ? '?' : S.geheim ? '??' : M.schrijf(k, m), 12, 206, { grootte: 20 }); if (!S.geheim && !e.geslacht && !S.zonder) wezen(g, k, e.zie(m), 84, 226, .74); if (e.geslacht) teken(g, 'v', e.zie(m).endsWith('B'), 88, 228, 18);
    for (const x of KX) for (const y of KY) g.vak(x - 68, y - 60, 136, 120, 6, '#fff', INK, 1.6);
    if (max < 2) { mid(g, 'geslachtscellen van de vader', 275, 60, { grootte: 14, kleur: g.K.soft }); return; }
    v.forEach((a, i) => { const x = meng(60, KX[i], fv), y = meng(60, 58, fv); fv > .02 && chip(g, wv ? '?' : S.geheim ? '?' : a, x, y, VAD, 18); });
    m.forEach((a, i) => { const x = meng(50, 126, fv), y = meng(214, KY[i], fv); fv > .02 && chip(g, wm ? '?' : S.geheim ? '?' : a, x, y, MOE, 18); });
    mid(g, 'zaadcellen', 275, 26, { grootte: 14, kleur: g.K.soft }); mid(g, 'eicellen', 60, 288, { grootte: 14, kleur: g.K.soft });
    if (max < 3) return;
    c.forEach((q, i) => {
      const x = KX[i % 2], y = KY[i >> 1], t0 = 2.6 + i * 1.5, f = F(t, t0, t0 + .9), z = F(t, t0 + .8, t0 + 1.4);
      if (S.vraag) return mid(g, '?', x, y + 14, { grootte: 40, kleur: g.K.soft });
      if (f <= .01) return;
      const ab = [...q], om = M.orden(k, q)[0] !== q[0]; /* hoofdletter vooraan, elk allel houdt zijn kleur */
      chip(g, ab[0], meng(126, x + (om ? -34 : -62) + 14, f), meng(y, y - 40, f), MOE, 13); chip(g, ab[1], meng(x, x + (om ? -62 : -34) + 14, f), meng(58, y - 40, f), VAD, 13);
      doorzicht(g, z, () => { S.alleen || wezen(g, k, e.zie(q), x + (e.geslacht ? 0 : k === 'dwerg' ? 22 : 6), y + (k === 'dwerg' ? 20 : 12), k === 'dwerg' ? .84 : k === 'merel' || k === 'hond' ? .95 : .9); });
    });
    if (t > 8.4 && !S.vraag) balk(g, 'Kans bij elk kind', S.alleen ? Object.entries(kan.gen).map(([a, p]) => `${p}% ${a}`).join(', ') : Object.entries(kan.fen).map(([a, p]) => `${p}% ${e.fen[a]}`).join(', '));
    else if (!S.vraag) balk(g, `Kruising: ${e.n}`, e.uitleg);
  });
}
/* ---------- een nest: verwacht en gekregen ---------- */
const KLEUR = { paars: '#b065c9', wit: '#ffffff', zwart: '#3b3f47', bruin: '#8a5a35', gewoon: '#3b3f47', albino: '#fffdf8', rood: '#d3263a', roze: '#f3a3bd', dwerg: '#e2c9ac', gezond: '#ffffff', ziek: '#2f6b4a', meisje: MOE, jongen: VAD };
function nestje(g, S) {
  const k = S.k, e = M.EIG[k], n = S.n || 8, l = M.nest(k, S.m, S.v, n, S.seed || 1), kan = M.kruis(k, S.m, S.v).levend, klaar = S.stil ? n : Math.min(n, Math.floor(g.t * Math.max(3, n / 5))), nu = l.slice(0, klaar), T = M.tel(k, nu);
  g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 404); g.tekst(`${M.schrijf(k, S.m)} × ${M.schrijf(k, S.v)}: ${n} nakomelingen`, 12, 26, { grootte: 18 });
    if (S.vraag) { mid(g, '?', 230, 150, { grootte: 60, kleur: g.K.soft }); return; }
    if (n <= 24) { const kol = n <= 8 ? 4 : 8, s = n <= 8 ? 1 : .62, w = 440 / kol, h = n <= 8 ? 88 : 62; nu.forEach((q, i) => wezen(g, k, e.zie(q), 10 + w * (i % kol + .5), 40 + h * (Math.floor(i / kol) + .5), s)); }
    else nu.forEach((q, i) => { const r = Math.ceil(Math.sqrt(n * .42)), kol = Math.ceil(n / r), d = Math.min(440 / kol, 184 / r); g.bol(12 + d * (i % kol + .5), 40 + d * (Math.floor(i / kol) + .5), d * .4, KLEUR[e.zie(q)] || '#ccc', INK, 1); });
    const f = Object.keys(kan); g.tekst('gekregen', 170, 254, { grootte: 14 }); g.tekst('verwacht (streep)', 290, 254, { grootte: 14, kleur: g.K.rood });
    f.forEach((q, i) => { const y = 266 + i * (f.length > 2 ? 44 : 60), h = f.length > 2 ? 26 : 32, p = klaar ? T[q] / klaar : 0; g.tekst(e.fen[q], 10, y + 15, { grootte: 14, max: 150 }); g.vak(170, y, 270, h, 4, '#fff', g.K.line, 1.4); if (p > 0) g.vak(170, y, 270 * p, h, 4, KLEUR[q] === '#ffffff' || q === 'albino' ? '#dfe5ee' : KLEUR[q] || g.K.vak, INK, 1.4); const x = 170 + 2.7 * kan[q]; g.lijn([[x, y - 5], [x, y + h + 5]], g.K.rood, 3); g.tekst(`${T[q]}`, 182, y + h / 2 + 6, { grootte: 16, achter: true }); });
  });
}

/* ---------- chromosomen ---------- */
/** Eén chromosoom als staafje met een insnoering. b = band met een allel. */
function chrom(g, x, y, l, kl, { b = '', by = .28, hoek = 0, dik = 13, naam = true } = {}) {
  const c = g.ctx; c.save(); c.translate(x, y); c.rotate(hoek); const h = l / 2, s = Math.min(l * .1, dik);
const q = dik / 2, n = dik * .24;
  vorm(g, c => { c.moveTo(-q, -h + q); c.arc(0, -h + q, q, Math.PI, 0); c.lineTo(q, -s - n); c.bezierCurveTo(q, -s * .3, n, -s * .3, n, 0); c.bezierCurveTo(n, s * .3, q, s * .3, q, s + n); c.lineTo(q, h - q); c.arc(0, h - q, q, 0, Math.PI); c.lineTo(-q, s + n); c.bezierCurveTo(-q, s * .3, -n, s * .3, -n, 0); c.bezierCurveTo(-n, -s * .3, -q, -s * .3, -q, -s - n); c.closePath(); }, kl, INK, 1.5);
  if (b) { g.vak(-dik / 2, l * by - 4, dik, 9, 0, '#2f6b4a', INK, 1.2); if (naam) los(g, M.allel(b), 0, h + 16, 15); } c.restore();
}
const cel = (g, x, y, a, b, kl = '#fdf6e8', kern = true) => { ovaal(g, x, y, a, b, kl, '#a9772e', 2.4); if (kern) ovaal(g, x, y, a * .74, b * .74, '#f4eefb', '#7a5ca8', 1.8); };
const PAREN = [[70, 62], [48, 40], [34, 30]];
/** Van cel naar gen, in vijf stappen. */
const ZOOM = [['Een cel', 'In bijna elke cel van je lichaam zit een celkern.'], ['De celkern', 'In de kern liggen de chromosomen. Bij een mens zijn dat er 46: 23 paren. Hier staan er 3 paren.'], ['Eén paar', 'Eén chromosoom komt van je moeder (oranje), één van je vader (blauw).'], ['Een gen', 'Een gen is een stukje chromosoom met de informatie voor één eigenschap.'], ['DNA', 'Een chromosoom is een heel lange, opgerolde draad DNA.']];
function zoom(g, S) {
  const t = S.stil ? 99 : g.t, i = S.stap ? S.stap - 1 : Math.min(4, Math.floor(t / 3.6)), u = S.stap ? (S.stil ? 1 : F(t, 0, 1)) : i === 4 && t > 18 ? 1 : F(t - i * 3.6, 0, 1);
  g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 336); const c = g.ctx;
    c.save(); c.beginPath(); c.rect(0, 0, 460, 336); c.clip();
    doorzicht(g, meng(.15, 1, u), () => plek(g, 230, 168, meng(.62, 1, u), () => {
      if (i === 0) { cel(g, 0, 0, 190, 140, '#fdf6e8', false); ovaal(g, 20, 6, 62, 54, '#f4eefb', '#7a5ca8', 2.4); [[-110, -40], [-90, 60], [120, -60], [110, 70], [-20, -100]].forEach(([x, y]) => ovaal(g, x, y, 20, 10, '#f3cf9a', '#a9772e', 1.6, x)); for (let j = 0; j < 6; j++) chrom(g, -10 + (j % 3) * 28, -12 + (j > 2 ? 34 : 0), 24, j % 2 ? VAD : MOE, { hoek: j, dik: 6 }); if (!S.vraag) { los(g, 'celkern', 20, 80, 17); los(g, 'celmembraan', 0, 126, 15); } }
      if (i === 1) { ovaal(g, 0, 0, 190, 150, '#f4eefb', '#7a5ca8', 3); [[-105, -30], [10, -60], [95, 40], [-60, 82], [40, 50], [-25, 10]].forEach(([x, y], j) => chrom(g, x, y, PAREN[j >> 1][0], j % 2 ? VAD : MOE, { hoek: j * 1.1 + .3 })); }
      if (i === 2 || i === 3) { const b = i === 3 ? 'B' : ''; chrom(g, -50, 0, 250, MOE, { dik: 40 }); chrom(g, 50, 0, 250, VAD, { dik: 40 }); los(g, 'van moeder', -128, -96, 17); los(g, 'van vader', 122, -96, 17); if (b) { [[-50, 'B'], [50, 'b']].forEach(([x, a]) => { g.vak(x - 20, 58, 40, 24, 0, '#2f6b4a', INK, 1.8); los(g, S.vraag ? '?' : a, x + (x < 0 ? -44 : 44), 78, 24); }); S.vraag || los(g, 'gen voor vachtkleur', 0, 154, 16); } }
      if (i === 4) { chrom(g, -150, 0, 210, MOE, { dik: 34 }); g.vak(-167, 52, 34, 22, 0, '#2f6b4a', INK, 1.6); g.lijn([[-132, 54], [-70, -90]], '#2f6b4a', 2, [6, 4]); g.lijn([[-132, 72], [-70, 100]], '#2f6b4a', 2, [6, 4]); const A = [], B = []; for (let y = -110; y <= 120; y += 6) { const h = y / 34 + (S.stil ? 0 : t * .5); A.push([50 + Math.cos(h) * 62, y]); B.push([50 - Math.cos(h) * 62, y]); } A.forEach((p, j) => j % 2 || g.lijn([p, B[j]], '#b8c2d3', 4)); g.lijn(A, '#2f6b4a', 7); g.lijn(B, '#8fb3a0', 7); }
    })); c.restore();
    if (!S.vraag) balk(g, ZOOM[i][0], ZOOM[i][1]);
  });
}
/* Ouders → geslachtscellen → bevruchte eicel. Twee paren chromosomen, het toeval kiest. */
const OUD = [[105, 72], [355, 72]], GES = [[165, 190], [295, 190]], ZYG = [230, 284];
function voort(g, S) {
  const t = S.stil ? 99 : g.t, r = M.toeval(S.seed || 3), kies = [[0, 0], [0, 0]].map(q => q.map(() => r() < .5 ? 0 : 1)), alle = S.fase || 3;
  g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 336); const f1 = alle < 2 ? 0 : F(t, 1.6, 3.8), f2 = alle < 3 ? 0 : F(t, 5.4, 7.6);
    OUD.forEach(([x, y], o) => { cel(g, x, y, 88, 62); });
    if (f1 > .05) { doorzicht(g, f1, () => { ovaal(g, meng(GES[0][0], ZYG[0], f2), meng(GES[0][1], ZYG[1], f2), 48, 40, f2 > .95 ? '#fdf0dc' : LMOE, '#a9772e', 2.4); if (f2 < .97) { const [x, y] = [meng(GES[1][0], ZYG[0], f2), meng(GES[1][1], ZYG[1], f2)]; doorzicht(g, 1 - f2 * .9, () => { g.lijn(Array.from({ length: 14 }, (_, i) => [x + 34 + i * 6, y + Math.sin(i * .8 + t * 6) * 5]), '#4a7ea8', 2.6); ovaal(g, x, y, 36, 30, LVAD, '#4a7ea8', 2.2); }); } }); }
    OUD.forEach(([x, y], o) => [0, 1].forEach(p => [0, 1].forEach(h => {
      const mee = kies[o][p] === h, L = PAREN[p][1] * .92, x0 = x - 45 + p * 60 + h * 25, y0 = y - (p ? 0 : 8), kl = o ? (h ? '#5b9fd0' : VAD) : (h ? '#dd8a12' : MOE);
      chrom(g, x0, y0, L, kl, { b: p ? '' : 'Bb'[h], dik: 12, naam: !p });
      if (mee && f1 > .02) { const gx = GES[o][0] - 14 + p * 24, zx = ZYG[0] - 32 + p * 38 + o * 15; chrom(g, meng(meng(x0, gx, f1), zx, f2), meng(meng(y0, GES[o][1], f1), ZYG[1], f2), L * .86, kl, { b: p ? '' : 'Bb'[h], dik: 11, naam: !p && f1 > .95 }); }
    })));
    mid(g, 'moeder', 50, 146, { grootte: 14, achter: true }); mid(g, 'vader', 412, 146, { grootte: 14, achter: true });
    if (S.vraag) return; if (f1 > .9 && f2 < .3) { mid(g, 'eicel', 88, 200, { grootte: 14 }); mid(g, 'zaadcel', 370, 222, { grootte: 14 }); } if (f2 > .95) mid(g, 'bevruchte eicel', 230, 236, { grootte: 14, achter: true });
    f2 > .95 ? balk(g, 'Bevruchting: weer paren', 'Van elk paar komt één chromosoom van de moeder en één van de vader. Bij een mens: 23 + 23 = 46.') : f1 > .9 ? balk(g, 'Geslachtscellen: van elk paar één', 'Bij een mens heeft een eicel of zaadcel 23 chromosomen. Het toeval bepaalt welke.') : balk(g, 'Lichaamscellen: paren', 'Hier zie je twee paren per ouder. Een mens heeft er 23.');
  });
}
/* Mitose en meiose met twee paren. Elke chromatide heeft per moment een plek; de cellen delen mee. */
const MO = [0, 2.2, 4.4, 7, 9.6];
function deling(g, S) {
  const mei = S.soort === 'meiose', t = S.stil ? 99 : g.t, k = t >= MO[4] ? 4 : MO.findIndex((x, i) => t < (MO[i + 1] ?? 1e9)), f = k === 4 ? 0 : F(t, MO[k + 1] - 1.2, MO[k + 1]);
  /* cellen per moment: [x, y, a, b] */
  const A = [230, 168, 128, 92], L2 = [122, 168, 104, 80], R2 = [338, 168, 104, 80];
  const C = mei ? [[A], [A], [A], [L2, R2], [[122, 88, 92, 66], [122, 248, 92, 66], [338, 88, 92, 66], [338, 248, 92, 66]]] : [[A], [A], [A], [L2, R2], [L2, R2]];
  const waar = (m, p, h, c) => {
    const d = (c - .5) * 14;
    if (m <= 1) return [230 - 66 + p * 92 + h * 38 + (m ? d : 0), 168 + (h ? 9 : -9)];
    if (mei) { const kant = h ^ p; if (m === 2) return [230 + (kant ? 26 : -26) + d, 168 - 34 + p * 70]; if (m === 3) { const [x, y] = C[3][kant]; return [x - 28 + p * 54 + d, y]; } const [x, y] = C[4][kant * 2 + c]; return [x - 20 + p * 40, y]; }
    if (m === 2) return [230 + d, 168 - 60 + (p * 2 + h) * 40]; const [x, y] = C[m][c]; return [x - 57 + p * 72 + h * 34, y];
  };
  g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 336); const nu = C[k], na = C[Math.min(4, k + 1)];
    na.forEach((q, i) => { const o = nu[Math.floor(i * nu.length / na.length)], z = q.map((v, j) => meng(o[j], v, f)); ovaal(g, ...z, '#fdf6e8', '#a9772e', 2.4); });
    for (let p = 0; p < 2; p++) for (let h = 0; h < 2; h++) for (let c = 0; c < 2; c++) {
      const a = waar(k, p, h, c), b = waar(Math.min(4, k + 1), p, h, c), alfa = c ? (k ? 1 : f) : 1, plat = !mei && (k === 2 || k === 1) ? (k === 2 ? 1 - f : f) : 0;
      doorzicht(g, alfa, () => chrom(g, meng(a[0], b[0], f), meng(a[1], b[1], f), (p ? 42 : 64) * (plat ? 1 - (p ? .2 : .42) * plat : 1), h ? VAD : MOE, { dik: 14 }));
    }
    if (S.vraag) return;
    const T = mei ? [['Een cel met 4 chromosomen', 'Twee paren. Oranje komt van de moeder, blauw van de vader.'], ['Kopiëren', 'Elk chromosoom wordt gekopieerd. De kopieën zitten aan elkaar vast.'], ['Paren naast elkaar', 'De twee chromosomen van een paar gaan naast elkaar liggen.'], ['Eerste deling', 'De paren gaan uit elkaar. Elke cel krijgt van elk paar één chromosoom.'], ['Tweede deling: 4 geslachtscellen', 'Nu gaan ook de kopieën uit elkaar. Elke cel heeft de helft: 2 chromosomen.']]
      : [['Een cel met 4 chromosomen', 'Twee paren. Oranje komt van de moeder, blauw van de vader.'], ['Kopiëren', 'Elk chromosoom wordt gekopieerd. De kopieën zitten aan elkaar vast.'], ['Op een rij', 'De chromosomen gaan op een rij liggen.'], ['Delen', 'De kopieën gaan uit elkaar, elk naar een eigen cel.'], ['Klaar: 2 gelijke cellen', 'Elke cel heeft weer 4 chromosomen, precies dezelfde als de eerste cel.']];
    balk(g, ...T[k]);
  });
}
/* Twee genen: op verschillende chromosomen (vier combinaties) of op hetzelfde (gekoppeld). */
function combi(g, S) {
  const t = S.stil ? 99 : g.t, C = S.koppel ? [[0, 0], [1, 1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
  g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 336); cel(g, 230, 82, 120, 72);
    const kr = (x, y, a, b, s) => { const kl = [MOE, VAD]; if (S.koppel) { chrom(g, x, y, 66 * s, kl[a], { b: 'Aa'[a], by: -.3, dik: 13 * s, naam: false }); g.vak(x - 6.5 * s, y + 14 * s, 13 * s, 9 * s, 0, '#7a5ca8', INK, 1.2); g.tekst('Aa'[a], x + 10 * s, y - 14 * s, { grootte: 14 }); g.tekst('Ee'[a], x + 10 * s, y + 24 * s, { grootte: 14 }); } else { if (a !== null) { chrom(g, x, y, 66 * s, kl[a], { b: 'Aa'[a], by: -.3, dik: 13 * s, naam: false }); g.tekst('Aa'[a], x + 10 * s, y - 14 * s, { grootte: 14 }); } if (b !== null) { const xb = x + 32; chrom(g, xb, y + 4, 40 * s, kl[b], { dik: 13 * s }); g.vak(xb - 6.5 * s, y + 10 * s, 13 * s, 8 * s, 0, '#7a5ca8', INK, 1.2); g.tekst('Ee'[b], xb + 10 * s, y + 22 * s, { grootte: 14 }); } } };
    if (S.koppel) { kr(200, 82, 0, 0, 1.2); kr(248, 82, 1, 1, 1.2); } else { kr(158, 82, 0, null, 1); kr(196, 82, 1, null, 1); kr(214, 82, null, 0, 1); kr(254, 82, null, 1, 1); }
    if (S.vraag) { mid(g, 'Welke geslachtscellen kunnen er ontstaan?', 230, 230, { grootte: 16 }); return; }
    C.forEach(([a, b], i) => { const f = F(t, 1 + i * 1.3, 2.2 + i * 1.3), x = S.koppel ? 140 + i * 180 : 62 + i * 112, y = 246; doorzicht(g, f, () => { ovaal(g, x, meng(140, y, f), 52, 56, '#fff', '#a9772e', 2.2); kr(x - (S.koppel ? 6 : 24), meng(140, y, f), a, b, 1); }); });
    S.koppel ? balk(g, 'Gekoppelde genen', 'Beide genen liggen op hetzelfde chromosoom. Ze gaan meestal samen naar een geslachtscel.') : balk(g, 'Twee paren: vier combinaties', 'Elk paar verdeelt zich los van het andere. Met 23 paren zijn er ruim 8 miljoen combinaties.');
  });
}

/* ---------- stamboom ---------- S: id, kies (persoon), geno, hyp ('dom' of 'rec'), vraag, wie (genotypen die al te zien zijn) */
const SY = [52, 158, 268], SR = 17;
export const raakPersoon = (id, x, y) => M.STAM[id].p.find(p => Math.hypot(x - p.x, y - SY[p.gen]) < 26)?.id;
function stam(g, S) {
  const st = M.STAM[S.id], w = i => M.persoon(st, i), A = S.vraag ? null : M.leidAf(st, S.hyp || st.soort), bots = S.hyp && !S.vraag ? M.botsing(st, S.hyp) : null, p = S.stil || g.RM ? 1 : .6 + .4 * Math.sin(g.t * 3);
  g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 336); ['I', 'II', 'III'].forEach((r, i) => g.tekst(r, 8, SY[i] + 6, { grootte: 16, kleur: g.K.soft }));
    st.paren.forEach(([a, b]) => {
      const v = w(a), m = w(b), y = SY[v.gen], mx = (v.x + m.x) / 2, kids = st.p.filter(q => q.o?.[0] === a && q.o[1] === b), yk = SY[v.gen + 1] - 46; g.lijn([[v.x, y], [m.x, y]], INK, 2.2);
      g.lijn([[mx, y], [mx, yk]], INK, 2.2); const xs = kids.map(q => q.x).concat(mx); g.lijn([[Math.min(...xs), yk], [Math.max(...xs), yk]], INK, 2.2); kids.forEach(q => g.lijn([[q.x, yk], [q.x, SY[q.gen]]], INK, 2.2));
    });
    st.p.forEach(q => {
      const y = SY[q.gen], aan = S.kies === q.id || bots?.includes(q.id);
      if (aan) doorzicht(g, p, () => g.bol(q.x, y, 28, bots ? '#f6b9b4' : '#ffd766', null)); teken(g, q.s, q.z, q.x, y, SR);
      mid(g, q.id.split('-')[1], q.x - 25, y - 9, { grootte: 13, vet: false, achter: true });
      if ((S.geno && A) || S.wie?.includes(q.id)) mid(g, M.toonGeno((A || M.leidAf(st))[q.id]), q.x, y + 36, { grootte: 16, kleur: g.K.vak, achter: true });
      else if (S.vraag && S.kies === q.id) mid(g, '?', q.x, y + 36, { grootte: 18, achter: true });
    });
    if (S.vraag) return;
    if (S.hyp) { const nm = S.hyp === 'dom' ? 'dominant' : 'recessief'; return bots ? balk(g, `${nm}: dat kan niet`, S.hyp === 'dom' ? `${bots[2]} heeft de eigenschap, maar beide ouders niet.` : `${bots[2]} heeft de eigenschap niet, maar beide ouders wel.`) : balk(g, `${nm}: dat kan`, 'Elke persoon past in deze stamboom.'); }
    balk(g, `Stamboom: ${st.eig}`, 'Rondje: vrouw. Vierkant: man. Gevuld: heeft de eigenschap.');
  });
}

/* ---------- genen en omgeving: een Siamese kat ---------- */
const mengKl = (a, b, f) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return `rgb(${p.map((v, i) => Math.round(meng(v, q[i], f))).join(',')})`; };
function kat(g, S) {
  const T = S.T ?? 20, kl = d => mengKl('#f7ecd9', '#4a342a', M.vacht(d, T)), r = '#3a281f';
  g.kader(460, 404, () => {
    const c = g.ctx; vlak(g, T < 14 ? '#eaf2fa' : T > 27 ? '#fff3e0' : '#f8fafc', 0, 0, 460, 336); vlak(g, T < 14 ? '#ffffff' : '#e4e9dc', 0, 286, 460, 50);
    g.lijn([[288, 270], [330, 262], [352, 226], [346, 186]], r, 21); g.lijn([[288, 270], [330, 262], [352, 226], [346, 186]], kl('oor'), 17);
    ovaal(g, 232, 222, 74, 82, kl('romp'), r, 2); ovaal(g, 270, 270, 44, 28, kl('romp'), r, 2); [[196, 262], [232, 262]].forEach(([x, y]) => { g.vak(x - 13, y - 42, 26, 74, 12, kl('poot'), r, 2); ovaal(g, x - 3, y + 32, 18, 10, kl('poot'), r, 2); });
    [[-1, 176], [1, 262]].forEach(([s, x]) => vorm(g, c => { c.moveTo(x - 22, 88); c.lineTo(x + s * 14, 30); c.lineTo(x + 24, 88); c.closePath(); }, kl('oor'), r, 2)); ovaal(g, 219, 112, 62, 52, kl('romp'), r, 2); ovaal(g, 219, 120, 38, 40, kl('kop'), null);
    [194, 244].forEach(x => { ovaal(g, x, 108, 10, 8, '#7fb8e8', r, 2); ovaal(g, x, 108, 3, 7, '#111', null); }); vorm(g, c => { c.moveTo(212, 124); c.lineTo(226, 124); c.lineTo(219, 132); c.closePath(); }, '#d58c86', r, 1.4); g.lijn([[219, 132], [219, 138], [208, 143]], r, 1.6); g.lijn([[219, 138], [230, 143]], r, 1.6);
    g.vak(396, 40, 22, 180, 11, '#fff', INK, 2); const h = 150 * (T + 5) / 45; g.vak(401, 212 - h, 12, h + 2, 5, g.K.rood, null); g.bol(407, 224, 16, g.K.rood, INK, 2); mid(g, `${g.fmt(T)} °C`, 407, 28, { grootte: 16 }); if (S.vraag) return;
    balk(g, T > 27 ? 'Warm: bijna overal licht' : T < 14 ? 'Koud: meer donkere vacht' : 'Donker op de koele plekken', 'De genen blijven gelijk. De omgeving verandert het fenotype.');
  });
}
/* ---------- twee kolommen met kaartjes ---------- */
export const KAART = {
  fold: { k: ['biologische argumenten', 'ethische argumenten'], l: ['Het allel is dominant: één is genoeg voor vouworen.', 'Hetzelfde allel maakt ook het kraakbeen in de gewrichten ziek.', 'Ook katten met één allel krijgen vaak pijn.'], r: ['Een dier mag niet lijden voor een leuk uiterlijk.', 'De mens is verantwoordelijk voor een dier dat hij fokt.', 'Een fokker wil graag zelf kiezen.'] },
  milieu: { k: ['vooral erfelijk', 'niet erfelijk'], l: ['je bloedgroep', 'albinisme', 'je natuurlijke haarkleur'], r: ['een litteken', 'geverfd haar', 'de taal die je spreekt'] },
  advies: { k: ['erfelijkheidsadvies', 'onderzoek in de zwangerschap'], l: ['Een arts bekijkt je stamboom.', 'Een test in het bloed laat zien of je drager bent.', 'Je hoort hoe groot de kans is. Jij kiest wat je doet.'], r: ['NIPT: een bloedtest bij de moeder.', 'Echo: kijken hoe de baby groeit.', 'Vlokkentest of vruchtwaterpunctie: cellen onderzoeken.'] }
};
function kaarten(g, S) {
  const D = KAART[S.id], t = S.stil ? 99 : g.t; g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 404); [D.l, D.r].forEach((l, j) => { const x = 8 + j * 226; g.vak(x, 8, 218, 48, 8, j ? LVAD : LMOE, INK, 1.8); mid(g, D.k[j], x + 109, 37, { grootte: 15 }); l.forEach((z, i) => { const f = F(t, .6 + i * 1.6 + j * .8, 1.4 + i * 1.6 + j * .8); if (S.vraag) return; doorzicht(g, f, () => { g.vak(x, 72 + i * 108, 218, 96, 8, '#fff', g.K.line, 2); g.tekst(z, x + 12, 102 + i * 108, { grootte: 16, max: 196, vet: false }); }); }); });
  });
}
/* ---------- X-chromosoom naast Y ---------- */
function xy(g, S) {
  g.kader(460, 404, () => {
    vlak(g, '#f8fafc', 0, 0, 460, 336); g.lijn([[230, 20], [230, 316]], g.K.line, 2); mid(g, 'vrouw', 115, 34, { grootte: 18 }); mid(g, 'man', 345, 34, { grootte: 18 });
    [[80, 170, 'X', 1], [150, 170, 'X', 0], [310, 170, 'X', 0]].forEach(([x, l, n, b]) => { chrom(g, x, 150, l, x === 150 || x === 380 ? VAD : MOE, { dik: 30 }); if (S.gen) { g.vak(x - 15, 192, 30, 16, 0, '#2f6b4a', INK, 1.6); } mid(g, n, x, 268, { grootte: 22 }); }); chrom(g, 380, 196, 72, VAD, { dik: 30 }); mid(g, 'Y', 380, 268, { grootte: 22 });
    if (S.vraag) return; if (S.gen) { mid(g, 'twee kansen op een goed allel', 115, 304, { grootte: 14 }); mid(g, 'maar één kans', 345, 304, { grootte: 14 }); }
    S.gen ? balk(g, 'Een gen op het X-chromosoom', 'Groen: het gen voor kleuren zien. Op het Y-chromosoom ontbreekt dit gen.') : balk(g, 'Geslachtschromosomen', 'Een vrouw heeft XX. Een man heeft XY. De andere 22 paren zijn bij beiden gelijk van bouw.');
  });
}
export const SCENES = { kruis, nest: nestje, zoom, voort, deling, combi, stam, kat, kaarten, xy };
