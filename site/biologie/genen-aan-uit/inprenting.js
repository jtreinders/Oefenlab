/* Genen aan en uit – methylgroepen weghalen, de reset rond de bevruchting en genomische inprenting.
   Schematisch, niet op schaal. processen.js geeft de bouwstenen mee (D), zodat er geen kringverwijzing ontstaat. */
import { klem, F, meng, INK, TAU, ovaal, vlak, label, doorzicht, pad } from '../tekenhulp.js';
import { tegel } from '../dna-kopieren/processen.js';

export const OUDER = { v: '#2a9d8f', m: '#a45fbf' }, CH3 = '#f07c4a', HEEL = '#6db96a', KAPOT = '#d9534a';
const KERN = '#f1e9f7', CX = [0, 1, 2, 3].map(i => 70 + i * 52), RNA = '#c2352b', Y = 196;
const chip = (g, x, y, a = 1, s = 1) => doorzicht(g, a, () => { g.vak(x - 14 * s, y - 8.5 * s, 28 * s, 17 * s, 8 * s, CH3, INK, 1.3); g.tekst('CH₃', x, y + 4.5 * s, { uitlijn: 'center', grootte: Math.round(11 * s), kleur: INK }); });
const golfje = (g, x, y, len, t) => { const n = Math.max(2, Math.round(len / 5)); g.lijn(Array.from({ length: n }, (_, i) => [x + i * 5, y + Math.sin(i * .8 - t * 1.5) * 3.6]), RNA, 4.4); };

/* ---------- 1. methylgroepen eraf ---------- */
const demethyl = D => (g, t, o) => {
  vlak(g, KERN); D.promotorDna(g, [0, 0, 0, 0], Y, o); const e1 = t < 3 ? 0 : klem((t - 3.4) / 3.4), e2 = klem((t - 8) / 4.2);
  CX.forEach((x, i) => { const v = F(t, 3.5 + i * 1.05, 4 + i * 1.05); [[x, -1, 0], [x + 17, 1, .5]].forEach(([a, d, w]) => {
    const uit = F(t, 7.9 + i * 1.1 + w, 8.4 + i * 1.1 + w), in_ = F(t, 8.4 + i * 1.1 + w, 8.95 + i * 1.1 + w), y = Y + d * 9, yk = Y + d * 34;
    if (uit > 0) { g.vak(a - 8.6, y - 8.6, 17.2, 17.2, 2, '#fff3c4', null); g.lijn([[a - 9, Y + d * 20], [a + 9, Y + d * 20]], '#fff3c4', in_ < 1 ? 6 : .1); if (in_ > 0) { doorzicht(g, in_, () => tegel(g, a, y + d * 40 * (1 - in_), 'C', 8)); if (in_ >= 1) g.lijn([[a - 9, Y + d * 20], [a + 9, Y + d * 20]], d < 0 ? '#2b5fa8' : '#6f9bd6', 5); } }
    if (uit < 1) doorzicht(g, 1 - uit, () => { const q = d * 46 * uit; if (uit > 0) tegel(g, a, y + q, 'C', 8); g.lijn([[a, yk + q], [a, Y + d * 17 + q]], INK, 2); doorzicht(g, 1 - v, () => { g.vak(a - 14, yk - 9 + q, 28, 17, 8, CH3, INK, 1.3); g.tekst('CH₃', a, yk + 4.5 + q, { uitlijn: 'center', grootte: 11, kleur: INK }); }); doorzicht(g, v, () => { const yy = yk + d * 0 + q; g.vak(a - 14, yy - 9, 28, 17, 4, '#ffd84a', INK, 1.3); g.tekst('OH', a, yy + 4.5, { uitlijn: 'center', grootte: 11, kleur: INK }); }); }); }); });
  const enz = (x, a, kl) => doorzicht(g, a, () => [-1, 1].forEach(d => { const c = g.ctx, y = Y + d * 62; c.beginPath(); c.moveTo(x, y - d * 4); c.arc(x, y, 24, d < 0 ? Math.PI / 2 + .5 : -Math.PI / 2 + .5, d < 0 ? Math.PI / 2 - .5 + TAU : -Math.PI / 2 - .5 + TAU); c.closePath(); c.fillStyle = kl; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.8; c.stroke(); }));
  const ex = f => meng(CX[0] + 8, CX[3] + 8, f); enz(ex(e1), F(t, 2.8, 3.4) * (1 - F(t, 7, 7.6)), '#8a6fc4'); enz(ex(e2), F(t, 7.5, 8) * (1 - F(t, 12.6, 13.2)), '#5fa8d8');
  const tf = F(t, 13.6, 14.8); if (tf > 0) doorzicht(g, tf, () => ovaal(g, 154, meng(20, 152, tf), 84, 24, 'rgba(226,112,58,.85)', INK, 1.7)); if (t > 14.8) { const x = 270 + Math.min(4.4, Math.max(0, t - 15.6)) * 34; if (t > 15.6) golfje(g, 262, 140, Math.min(150, (t - 15.6) * 30), t); D.pol(g, x, 184, F(t, 14.8, 15.6)); }
  if (o.mini) return; if (t < 2.8) { label(g, 'methylgroep', 100, 96, CX[0], Y - 46); label(g, 'gen staat uit', 370, 140); } if (t > 3.4 && t < 7) label(g, 'enzym 1', 330, 96, ex(e1) + 22, Y - 74); if (t > 8 && t < 12.6) label(g, 'enzym 2 vervangt de C', 340, 96, ex(e2) + 22, Y - 74); if (t > 16.6) label(g, 'gen staat aan', 370, 110);
};

/* ---------- 2. twee keer gewist ---------- */
/** Balk DNA met vijf plekken. me = methylgroep per plek (0 tot 1); plek 3 is het ingeprente gen. */
const PL = 5, IN = 3;
function balk(g, x, y, w, kl, me, o = {}) { g.vak(x, y - 9, w, 18, 9, kl, INK, 1.6); for (let i = 0; i < PL; i++) { const p = x + w * (i + .5) / PL; g.vak(p - 7, y - 6, 14, 12, 3, i === IN && o.ster ? '#ffd84a' : '#fff', INK, 1.1); const a = me[i]; if (a > 0) doorzicht(g, a, () => { const q = (1 - a) * (o.val ? 26 : 0); g.lijn([[p, y - 8 - q], [p, y - 16 - q]], INK, 1.8); g.bol(p, y - 20 - q, 6.5, CH3, INK, 1.2); }); } }
const WISV = [1, 0, 1, 0, 1], WISM = [0, 1, 0, 1, 1];
function reset(g, t, o) {
  vlak(g, '#fdf8ee'); const w1 = 1 - F(t, 3.8, 5.6), n = F(t, 7.2, 9), sm = F(t, 11.2, 13), w2 = 1 - F(t, 13.6, 15.4), eind = F(t, 16.8, 17.8), c = g.ctx;
  /* voorlopers van geslachtscellen worden zaadcel en eicel */
  const ZX = meng(meng(112, 96, n), 262, sm), EX = meng(348, 318, n) - 88 * sm, EY = 152, ZY = 152, rz = meng(86, 34, n);
  if (sm < 1) doorzicht(g, 1 - F(t, 12.2, 13), () => { const L = Array.from({ length: 26 }, (_, i) => [ZX - rz - i * 4 * n, ZY + Math.sin(i * .5 - t * 7) * 8 * Math.min(1, i / 8)]); if (n > .1) g.lijn(L, '#8b95a5', 5); ovaal(g, ZX, ZY, meng(86, 70, n), meng(86, 30, n), '#dff1ee', '#2f6f66', 3); });
  ovaal(g, EX, EY, meng(86, 124, n) + 26 * sm, meng(86, 116, n) + 12 * sm, '#f3e6f7', '#7a4a90', 3);
  const vr = 1 - F(t, 6, 7), A = [.9, .1, .9, .9, .1], B = [.1, .9, .9, .1, .9]; if (vr > 0) doorzicht(g, vr, () => { [[112, 1], [348, 0]].forEach(([x, k]) => { balk(g, x - 58, 128, 116, OUDER.v, (k ? A : B).map(q => (q > .5 ? 1 : 0) * w1), { val: 1 }); balk(g, x - 58, 190, 116, OUDER.m, (k ? B : A).map(q => (q > .5 ? 1 : 0) * w1), { val: 1 }); }); });
  const na = F(t, 7.2, 8.2); if (na > 0) doorzicht(g, na, () => { const m = i => F(t, 8.2 + i * .25, 9 + i * .25), blijf = i => i === IN ? 1 : w2, zx = meng(ZX - 58, EX - 82, sm), zy = meng(ZY + 6, 118, sm), zw = meng(116, 164, sm); balk(g, zx, zy, zw, OUDER.v, WISV.map((q, i) => q * m(i) * blijf(i)), { val: w2 < 1, ster: t > 15.6 }); balk(g, EX - meng(78, 82, sm), meng(158, 200, sm), meng(156, 164, sm), OUDER.m, WISM.map((q, i) => q * m(i) * blijf(i)), { val: w2 < 1, ster: t > 15.6 }); });
  if (eind > 0) doorzicht(g, eind, () => { const x = EX - 82 + 164 * (IN + .5) / PL; c.save(); c.setLineDash([6, 5]); g.vak(x - 20, 86, 40, 138, 10, null, '#b3261e', 2.6); c.restore(); });
  if (o.mini) return; if (t < 6) { label(g, 'in het lichaam van een man', 118, 34); label(g, 'in het lichaam van een vrouw', 340, 34); if (t > 1 && t < 3.6) label(g, 'methylgroep', 230, 270, 303, 172); } if (t > 4 && t < 6.4) label(g, 'eerste reset', 230, 290); if (t > 8.6 && t < 11) { label(g, 'zaadcel', 96, 100); label(g, 'eicel', 330, 22); } if (t > 12.8 && t < 13.8) label(g, 'bevruchte eicel', 230, 20); if (t > 14 && t < 16.6) label(g, 'tweede reset', 230, 20); if (t > 17.2) { label(g, 'merk blijft bij het allel van de moeder', 230, 316, 262, 226); label(g, 'ingeprent gen', 230, 20); }
}

/* ---------- 3. ingeprent gen in een lichaamscel ---------- */
/** Allel: promotor en gen op een streng. o: {merk 0-1, kapot, aan, t, w} */
export function allel(g, x, y, o = {}) { const w = o.w || 300, p = w * .34, q = w * .44; g.lijn([[x, y], [x + w, y]], o.kl, 6); g.vak(x + w * .08, y - 12, p, 24, 5, '#ffe08a', INK, 1.5); g.vak(x + w - q - 6, y - 12, q, 24, 5, o.kapot ? KAPOT : HEEL, INK, 1.5); if (o.merk > 0) [0, 1, 2].forEach(i => { const a = x + w * .08 + p * (i + .5) / 3; doorzicht(g, o.merk, () => g.lijn([[a, y - 12], [a, y - 20 - (i % 2) * 13]], INK, 1.8)); chip(g, a, y - 25 - (i % 2) * 13, o.merk, .92); }); if (o.kapot) g.tekst('✕', x + w - q / 2 - 6, y + 8, { uitlijn: 'center', grootte: 21, kleur: '#fff' }); if (o.aan > 0) doorzicht(g, o.aan, () => golfje(g, x + w - q, y - 24, q - 8, o.t || 0)); }
const inprenting = D => (g, t, o) => {
  vlak(g, KERN); const me = F(t, 3.8, 5.4), k = F(t, 11.8, 12.6), yv = 96, ym = 218; [[yv, OUDER.v, 'v'], [ym, OUDER.m, 'm']].forEach(([y, kl]) => { g.vak(10, y - 14, 30, 28, 8, kl, INK, 1.5); }); allel(g, 46, yv, { kl: OUDER.v, w: 300 }); allel(g, 46, ym, { kl: OUDER.m, merk: me, w: 300 }); if (k > 0) doorzicht(g, k, () => { g.vak(208, yv - 12, 132, 24, 5, KAPOT, INK, 1.5); g.tekst('✕', 274, yv + 8, { uitlijn: 'center', grootte: 21, kleur: '#fff' }); });
  const u = t > 7 ? (t - 7) % 4.4 : -1, bij = F(t, 6.8, 7.6); if (u >= 0) { const x = meng(130, 336, klem(u / 3)); if (x > 214) golfje(g, 206, yv - 26, x - 214, t); D.pol(g, x, yv - 4, bij * F(u, 0, .4) * (1 - F(u, 3.4, 4.2)), .8); }
  if (t > 5.6) { const s = Math.abs(Math.sin((t - 5.6) * 2.4)) * 10; D.pol(g, 58 - s, ym - 58, F(t, 5.6, 6.4), .72); }
  for (let i = 0; i < 6; i++) { const b = 9.8 + i * .38, a = F(t, b, b + .5), f = F(t, b, b + 1.4), slecht = b > 11.4, p = pad([[330, 72], [376, 60 + (i % 3) * 12], [396 + (i % 2) * 34, 60 + i * 24]], f); if (a > 0) doorzicht(g, a * (slecht ? 1 : 1 - k * .75), () => { ovaal(g, p[0], p[1], 13, 11, slecht ? '#e9a8a3' : HEEL, INK, 1.4); if (slecht) g.tekst('✕', p[0], p[1] + 6, { uitlijn: 'center', grootte: 15, kleur: '#b3261e' }); }); }
  if (o.mini) return; if (t < 3.6) { label(g, 'van de vader', 100, 60); label(g, 'van de moeder', 104, 182); label(g, 'promotor', 121, 134); label(g, 'gen', 274, 134); } if (t > 4.4 && t < 6.8) label(g, 'methylgroepen', 300, 176, 172, 188); if (t > 6.8 && t < 11.4) label(g, 'uit', 274, 252); if (t > 7.6 && t < 11.4) label(g, 'aan', 274, 134); if (t > 10.2 && t < 11.6) label(g, 'eiwit', 410, 34); if (t > 12.8) { label(g, 'kapot allel', 274, 134); label(g, 'heel, maar uit', 274, 252); if (t > 13.4) label(g, 'geen goed eiwit', 396, 34); }
};

export const inprentProcessen = D => ({
  demethyl: { l: 19.4, naam: 'methylgroepen weghalen', s: [[0, 'De promotor is gemethyleerd. Het gen staat uit.'], [2.9, 'Een enzym verandert de methylgroepen. Zo krijgt die C een herkenningsteken.'], [7.6, 'Andere enzymen halen die C weg en zetten er een C zonder methylgroep in.'], [13.2, 'Transcriptiefactoren passen weer. Het gen gaat aan. De basenvolgorde is gelijk gebleven.']], teken: demethyl(D) },
  reset: { l: 20.6, naam: 'twee keer gewist', s: [[0, 'Voorlopers van geslachtscellen hebben nog het patroon van een gewone cel.'], [3.6, 'Enzymen halen bijna alle methylgroepen weg. Dat is de eerste reset.'], [6.8, 'Daarna krijgt een zaadcel een ander patroon dan een eicel.'], [11, 'Na de bevruchting wordt het grootste deel weer gewist: de tweede reset.'], [16.4, 'Ingeprente genen ontsnappen aan de tweede reset. Het merk van de ouder blijft staan.']], teken: reset },
  inprenting: { l: 17.4, naam: 'genomische inprenting', s: [[0, 'In een lichaamscel zit een allel van de vader en een allel van de moeder.'], [3.6, 'Bij dit gen draagt het allel van de moeder methylgroepen op de promotor.'], [6.8, 'Alleen het allel van de vader levert mRNA en eiwit.'], [11.6, 'Is juist dat allel kapot? Dan springt het andere niet bij. Het blijft uit.']], teken: inprenting(D) }
});
