/* Spieren – soorten bindweefsel van dichtbij. Het blokje weefsel zit tussen twee platen.
   e = verandering in de lengte (−0,3 = 30% korter), v = hoe ver de proef is (0 tot 1). Schematisch, niet op schaal. */
import { F, ran, meng, INK, TAU, ovaal, vlak, label, doorzicht, rond, klem } from '../tekenhulp.js';
import * as M from './model.js';

const W = Math.sin, C = Math.cos, CX = 262, CY = 136, B = 108, H = 78;
const vorm = (g, P, vul, rand = INK, dik = 1.6) => { const c = g.ctx; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dik; c.stroke(); } };
export const KLEUR = { collageen: '#d8b04a', elastine: '#8a3fa8', cel: '#4f8fcf', vet: '#ffdf73', water: '#4aa8dc', kalk: '#ffffff' };
const GROND = { pees: '#fbf3dc', bot: '#ecdcb4', kraakbeen: '#cfe4ee', huid: '#fbe6dc', vet: '#f6ead8' };
/** Cellen per weefsel: plaats van −1 tot 1 in het blokje en grootte in beeldpunten. */
const VET = [0, 1, 2, 3].flatMap(r => Array.from({ length: r % 2 ? 4 : 5 }, (_, i) => [(i - (r % 2 ? 1.5 : 2)) * .41, -.75 + r * .5]));
export const CELLEN = {
  pees: [[-.62, -.45], [-.62, .5], [-.21, .02], [.21, -.5], [.21, .48], [.62, 0]].map(p => [...p, 5, 17]),
  bot: [[-.5, 0], [.55, 0]].flatMap(([x, y], k) => [.44, .8].flatMap((r, q) => Array.from({ length: q ? 7 : 5 }, (_, i) => { const a = i / (q ? 7 : 5) * TAU + k * .5 + q * .3; return [x + C(a) * r * .5, y + W(a) * r * .86, 7, 4, a + Math.PI / 2]; }))).filter(p => Math.abs(p[0]) < .93 && Math.abs(p[1]) < .9 && Math.abs(p[0] - .03) > .06),
  kraakbeen: [[-.7, -.6], [-.5, -.52], [.2, -.62], [.72, -.3], [.55, -.22], [-.25, 0], [-.05, .04], [-.75, .42], [.3, .55], [.5, .6], [-.3, .68]].map(p => [...p, 10, 10]),
  huid: [[-.6, -.3], [.1, .1], [.62, -.5], [-.35, .66], [.6, .62]].map(p => [...p, 15, 7]),
  vet: VET.map(p => [...p, 21, 20])
};
const plek = (x, y, e) => [CX + x * B * (1 - e * .45), CY + y * H * (1 + e)];
export const raakCel = (s, x, y) => CELLEN[s].some(([a, b, r, q]) => { const p = plek(a, b, 0); return Math.abs(p[0] - x) < r + 5 && Math.abs(p[1] - y) < q + 5; });
export const raakBlok = (x, y) => Math.abs(x - CX) < B + 6 && Math.abs(y - CY) < H + 6;

const kernen = (g, x, y, a = 4, b = 4, h = 0) => ovaal(g, x, y, a, b, '#23406b', null, 1, h);
const TEKEN = {
  pees(g, e, v, kl) {
    const golf = v >= 0 ? 6 * (1 - v) : 6 + 9 * -v;
    for (let i = 0; i < 11; i++) { const x = -.92 + i * .184, L = []; for (let k = 0; k <= 40; k++) { const y = -1 + k / 20, p = plek(x, y, e); L.push([p[0] + W(y * 9.4 + .4) * golf * Math.min(1, 3 * (1 - Math.abs(y))), p[1]]); } g.lijn(L, '#8f6d1c', 13); g.lijn(L, KLEUR.collageen, 10.5); g.lijn(L, '#efd591', 2.4); }
    CELLEN.pees.forEach(([x, y, a, b]) => { const p = plek(x, y, e), q = p[0] + W(y * 9.4 + .4) * golf + 1; ovaal(g, q, p[1], a, b * (1 + e), kl, INK, 1.3); kernen(g, q, p[1], 2.6, 7); });
  },
  bot(g, e, v, kl, t) {
    [[-.5, 0], [.55, 0]].forEach(([x, y]) => { const p = plek(x, y, e); [1.02, .84, .66, .48, .3].forEach((r, i) => ovaal(g, p[0], p[1], r * .5 * B, r * .86 * H, i % 2 ? '#e2cc96' : '#f4e8c8', '#b2945a', 1.3)); ovaal(g, p[0], p[1], 10, 12, '#d9281e', INK, 1.6); });
    for (let i = 0; i < 60; i++) { const p = plek(ran(i) * 1.9 - .95, ran(i, 3) * 1.84 - .92, e); g.vak(p[0] - 2.5, p[1] - 1.5, 5, 3, 0, KLEUR.kalk, '#a58a52', .7); }
    CELLEN.bot.forEach(([x, y, a, b, h], i) => { const p = plek(x, y, e); for (let k = 0; k < 8; k++) { const q = k / 8 * TAU + i; g.lijn([p, [p[0] + C(q) * 13, p[1] + W(q) * 11]], '#5b6f8f', 1); } ovaal(g, p[0], p[1], a, b, kl, INK, 1.2, h); kernen(g, p[0], p[1], 2.6, 2, h); }); void t;
  },
  kraakbeen(g, e, v, kl, t) {
    for (let i = 0; i < 26; i++) { const x = ran(i, 1) * 1.8 - .9, y = ran(i, 2) * 1.8 - .9, h = ran(i, 4) * 3; g.lijn([plek(x - C(h) * .16, y - W(h) * .16, e), plek(x + C(h) * .16, y + W(h) * .16, e)], '#8fb0c4', 1.6); }
    CELLEN.kraakbeen.forEach(([x, y, a]) => { const p = plek(x, y, e); ovaal(g, p[0], p[1], (a + 5) * (1 - e * .4), (a + 5) * (1 + e), '#f3fafd', '#7fa3b8', 1.4); ovaal(g, p[0], p[1], a * (1 - e * .4), a * (1 + e), kl, INK, 1.3); kernen(g, p[0], p[1]); });
    const uit = Math.max(0, -v); for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, y = -.8 + Math.floor(i / 2) * .32, p = plek(s * .9, y, e), x = p[0] + s * uit * (22 + ran(i, 6) * 26) + W(t * 1.3 + i) * 1.5; vorm(g, rond([[x, p[1] - 7], [x + 4.4, p[1] + 1], [x, p[1] + 5], [x - 4.4, p[1] + 1], [x, p[1] - 7]]), KLEUR.water, '#1f6f9e', 1); }
  },
  huid(g, e, v, kl) {
    const los = 1 - Math.max(0, v);
    for (let i = 0; i < 7; i++) { const x0 = -.86 + i * .29, L = []; for (let k = 0; k <= 48; k++) { const y = -1 + k / 24, p = plek(x0, y, e), a = Math.min(1, 4 * (1 - Math.abs(y))); L.push([p[0] + W(y * 11 + i * 1.9) * 13 * los * a, p[1]]); } g.lijn(L, '#8f6d1c', 10); g.lijn(L, KLEUR.collageen, 7.4); }
    for (let i = 0; i < 9; i++) { const a = -.95 + i * .235, b = a + (i % 2 ? .3 : -.3), n = (x, y) => plek(Math.max(-.97, Math.min(.97, x)), y, e), d = 3.4 - 1.5 * Math.max(0, v); g.lijn([n(a, -1), n((a + b) / 2, -.34), n(b, .02), n((a + b) / 2, .4), n(a, 1)], KLEUR.elastine, d); }
    CELLEN.huid.forEach(([x, y, a, b], i) => { const p = plek(x, y, e), h = i * .7 * los + (1 - los) * Math.PI / 2; vorm(g, rond([[-a, 0], [-3, -b], [a, -2], [3, b], [-a, 0]].map(([q, w]) => [p[0] + q * C(h) - w * W(h), p[1] + q * W(h) + w * C(h)])), kl, INK, 1.3); kernen(g, p[0], p[1], 5, 3, h); });
  },
  vet(g, e, v, kl) {
    const p0 = plek(-1, .24, e), p1 = plek(1, .24, e); g.lijn([p0, p1], '#a31d15', 6); g.lijn([p0, p1], '#e0463c', 3.6);
    CELLEN.vet.forEach(([x, y, a, b], i) => { const p = plek(x, y, e), r = a * (1 - e * .45), q = b * (1 + e), h = i * 1.7; ovaal(g, p[0], p[1], r, q, kl, INK, 1.5); ovaal(g, p[0] - C(h) * 2, p[1] - W(h) * 2, r - 4, q - 4, KLEUR.vet, '#d5a51e', 1); ovaal(g, p[0] + C(h) * (r - 3), p[1] + W(h) * (q - 3), 5.5, 2.6, '#23406b', null, 1, h + Math.PI / 2); });
  }
};
/** Blokje weefsel s tussen twee platen. v loopt van −1 (drukken) tot 1 (trekken). */
export function blokje(g, s, v, t, o = {}) {
  const r = M.BIND[s].rek, e = v >= 0 ? r[0] * v : r[1] * -v, b = B * (1 - e * .45), h = H * (1 + e), kl = o.licht === 'cel' ? '#ff9d2e' : KLEUR.cel, c = g.ctx;
  c.save(); c.beginPath(); c.rect(CX - b - (s === 'kraakbeen' ? 60 : 0), CY - h, 2 * b + (s === 'kraakbeen' ? 120 : 0), 2 * h); c.clip(); g.vak(CX - b, CY - h, 2 * b, 2 * h, 0, GROND[s], null); TEKEN[s](g, e, v, kl, t); c.restore();
  g.vak(CX - b, CY - h, 2 * b, 2 * h, 0, null, o.licht === 'stof' ? '#ff9d2e' : INK, o.licht === 'stof' ? 5 : 2);
  [-1, 1].forEach(k => { const y = CY + k * h; g.vak(CX - B - 14, k < 0 ? y - 14 : y, 2 * B + 28, 14, 4, '#7d8794', INK, 1.6); if (Math.abs(v) > .05) doorzicht(g, Math.abs(v), () => { const a = y + k * 16, z = y + k * 36, x = CX + 92; v > 0 ? g.pijl(x, a, x, z, '#b3261e', 5) : g.pijl(x, z, x, a, '#b3261e', 5); }); });
  return { e, b, h };
}
/** Trekken of drukken, even vasthouden en loslaten: verloop van v in de tijd. */
export const verloop = t => F(t, .5, 1.7) * (1 - F(t, 4, 5.2));

/* ---------- stap voor stap: vijf soorten achter elkaar ---------- */
const RIJ = [['pees', 1, 4], ['huid', 1, 8.2], ['kraakbeen', -1, 12.4], ['bot', -1, 16.6], ['vet', -1, 20.8]];
function bindweefsel(g, t, o) {
  vlak(g, '#f7f9fc'); g.ctx.save(); g.ctx.translate(-32, 22);
  const a0 = 1 - F(t, 3.5, 4); if (a0 > 0) doorzicht(g, a0, () => { blokje(g, 'huid', 0, t, { licht: t > 1.4 && t < 2.3 ? 'cel' : '' }); if (!o.mini && t > .5) { label(g, 'cel', 90, 60, 197, 110); if (t > 1.8) label(g, 'tussencelstof', 92, 220, 170, 184); } });
  RIJ.forEach(([s, k, b], i) => { const a = F(t, b - .1, b + .3) * (i < 4 ? 1 - F(t, b + 3.7, b + 4.1) : 1); if (a <= 0) return; doorzicht(g, a, () => { const v = k * F(t, b + .8, b + 1.8) * (1 - F(t, b + 2.8, b + 3.5)); blokje(g, s, v, t); if (!o.mini) g.tekst(M.BIND[s].naam, 48, 6, { grootte: 19 }); }); });
  if (!o.mini) { const l = (tx, x, y, a, b) => label(g, tx, x, y, a, b); if (t > 4.6 && t < 7.6) l(t > 5.6 ? 'vezels recht' : 'collageen, licht gegolfd', 100, 250); if (t > 8.8 && t < 11.8) { l('elastine', 92, 130, 166, 130); } if (t > 13 && t < 16) l(t < 15.2 ? 'water eruit' : 'water terug', 98, 250); if (t > 17.2 && t < 20.2) l('kalk en collageen', 100, 250); if (t > 21.4) l('vetdruppel in de cel', 116, 250); }
  g.ctx.restore();
}

/* ---------- spiertonus ---------- */
const EK = ['#2f8f4e', '#e07b1a', '#7a4fc0', '#2a7fb8'];
function tonus(g, t, o) {
  vlak(g, '#f7f9fc'); const af = F(t, 16.4, 18.2), A = M.tonus(t).map(a => a * (1 - .85 * af)), S = A.reduce((x, y) => x + y, 0), kn = af * .62, nek = [92, 214], c = g.ctx;
  /* lichaam: romp, nek, hoofd dat vooruit kan zakken */
  vorm(g, rond([[34, 330], [40, 262], [62, 226], [92, 218], [122, 234], [138, 280], [140, 330]]), '#9db7d6', INK, 2); c.save(); c.translate(...nek); c.rotate(kn); g.lijn([[0, 12], [0, -40]], INK, 34); g.lijn([[0, 12], [0, -40]], '#f0c9a4', 30); ovaal(g, 8, -86, 46, 52, '#f0c9a4', INK, 2); vorm(g, rond([[50, -92], [64, -76], [52, -70]]), '#f0c9a4', INK, 2); vorm(g, rond([[-38, -72], [-46, -104], [-14, -142], [30, -138], [46, -116], [10, -118], [-12, -100], [-16, -76], [-38, -72]]), '#6b4a2f', INK, 1.6); if (af < .5) g.bol(34, -92, 3.6, INK, null); else g.lijn([[27, -92], [40, -92]], INK, 3); c.restore();
  const p1 = [nek[0] - 26 * C(kn) + 66 * W(kn), nek[1] - 26 * W(kn) - 66 * C(kn)], p0 = [62, 246]; g.lijn([p0, [p0[0] - 2, 214], p1], INK, 15); g.lijn([p0, [p0[0] - 2, 214], p1], g.ctx ? kleur(S / 2) : '#d99a92', 11.5);
  /* de nekspier van dichtbij */
  const ex = t => F(t, 3.7, 4.6), a = ex(t); doorzicht(g, a, () => {
    g.lijn([[70, 200], [206, 20]], '#8b95a5', 1.4); g.lijn([[70, 216], [206, 262]], '#8b95a5', 1.4); g.vak(206, 14, 244, 250, 12, '#fff', INK, 1.8);
    for (let i = 0; i < 12; i++) { const e = [0, 2, 1, 3, 1, 0, 3, 2, 0, 3, 2, 1][i], y = 27 + i * 19, k = A[e]; g.vak(292 + 5 * k, y - 7 - k, 148 - 10 * k, 13 + 2 * k, 6, menging(k, EK[e]), INK, 1.2); g.lijn(rond([[232, 48 + e * 60], [258, meng(48 + e * 60, y, .4)], [278, y], [292, y]]), k > .5 ? EK[e] : '#b8c1ce', 2); }
    EK.forEach((kl, e) => { const y = 48 + e * 60; g.bol(230, y, 14, A[e] > .5 ? kl : '#dfe4ec', INK, 1.8); kernen(g, 230, y, 5, 5); });
    g.vak(206, 280, 244, 18, 6, '#fff', INK, 1.6); g.vak(206, 280, 244 * S / 4, 18, 6, '#e0574b', null); if (!o.mini) g.tekst('spanning in de spier', 206, 318, { grootte: 14 });
  });
  if (o.mini) return; if (t < 3.6) label(g, 'nekspier', 250, 150, 62, 190); if (t > 8 && t < 12) label(g, 'kleur = actief', 400, 318); if (af > .3) label(g, 'minder eenheden actief', 100, 30);
}
const hex = k => [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16)), mix = (a, b, f) => { const p = hex(a), q = hex(b); return `rgb(${p.map((x, i) => Math.round(meng(x, q[i], klem(f)))).join(',')})`; };
const kleur = f => mix('#ecc4bd', '#d8685c', f), menging = (k, kl) => mix('#f3e3df', kl, k * .75);

export const BINDPROCES = {
  bindweefsel: { l: 25.4, naam: 'vijf soorten bindweefsel', s: [[0, 'Bindweefsel bestaat uit cellen met stof ertussen: de tussencelstof.'], [4, 'Pees: collageenvezels liggen in de trekrichting. Ze worden recht en houden dan tegen.'], [8.2, 'Huid: elastine rekt mee en trekt de huid weer terug. Collageen begrenst de rek.'], [12.4, 'Kraakbeen: bij druk gaat er water uit de tussencelstof. Daarna zuigt die het weer op.'], [16.6, 'Bot: kalk maakt de tussencelstof hard. Je ziet bijna geen verandering.'], [20.8, 'Vet: weinig tussencelstof. De cellen zelf worden platter en veren terug.']], teken: bindweefsel },
  tonus: { l: 20.6, naam: 'spiertonus', s: [[0, 'Je zit rechtop en beweegt niet. Toch staan je spieren een beetje gespannen.'], [3.6, 'In de nekspier is steeds een deel van de motorische eenheden actief.'], [8, 'De eenheden wisselen elkaar af. Zo wordt geen enkele eenheid snel moe.'], [12.2, 'Samen blijft de spanning bijna gelijk. Dat heet spiertonus.'], [16.2, 'Val je zittend in slaap, dan daalt de tonus. Je hoofd zakt naar voren.']], teken: tonus }
};
