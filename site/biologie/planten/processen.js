/* Planten – processen in stappen (canvas, 460 × 330). Getoond door proces() uit ../processen.js. */
import { klem, F, meng, INK, TAU, ovaal, vlak, label, doorzicht, rond, maat, ran } from '../tekenhulp.js';
import * as T from './tekening.js';
const { KG, KD, KL, GEEL, AARDE, AARDED, LUCHT } = T;
const lb = (g, o, ...a) => o.vraag || label(g, ...a);
const paars = '#6d28d9';

/* ---------- van stuifmeel tot bevruchting: de stamper van dichtbij ---------- */
const BUIS = rond([[204, 46], [214, 70], [222, 120], [224, 160], [214, 186], [192, 204], [178, 222], [184, 240]]), BUISP = maat(BUIS);
function buis(g, t, o) {
  vlak(g, LUCHT); const c = g.ctx;
  T.zacht(g, [[230, 150], [330, 180], [352, 250], [300, 318], [230, 326], [160, 318], [108, 250], [130, 180]], '#bcd98f', KD, 3); T.zacht(g, [[230, 172], [312, 196], [330, 250], [288, 300], [230, 306], [172, 300], [130, 250], [148, 196]], '#f4f8df', '#9dbb72', 1.6);
  g.vak(206, 58, 48, 108, 6, '#bcd98f', null); g.lijn([[206, 66], [206, 160]], KD, 3); g.lijn([[254, 66], [254, 160]], KD, 3); T.zacht(g, [[230, 34], [276, 40], [284, 56], [258, 68], [230, 70], [202, 68], [176, 56], [184, 40]], '#d8e79e', KD, 2.6);
  [[190, 250], [282, 236]].forEach(([x, y], i) => { g.lijn([[x + (i ? 26 : -30), y + 26], [x + (i ? 14 : -14), y + 14]], KD, 6); ovaal(g, x, y, 27, 34, '#fff', KD, 2.6); });
  const f = F(t, 3, 9), vol = t > 9.2;
  if (f > 0) { const n = Math.max(2, Math.ceil(BUIS.length * f)), P = BUIS.slice(0, n - 1).concat([BUISP(f)]); g.lijn(P, '#a87f00', 9); g.lijn(P, '#ffe69a', 6); }
  /* kernen */
  const sm = F(t, 9.4, 11.4), e = [190, 250], z = f < 1 ? BUISP(Math.max(0, f - .03)) : [meng(184, e[0], sm), meng(240, e[1], sm)];
  g.bol(e[0], e[1], 13, '#ffd9c2', '#c2410c', 1.8); g.bol(e[0], e[1], meng(5.5, 8, F(t, 11, 12)), t > 11.4 ? '#8a3fb8' : '#c2410c', null); if (!vol || sm < 1) g.bol(z[0], z[1], 4.6, paars, '#fff', 1.2);
  if (t > 11.4) doorzicht(g, 1 - F(t, 12, 14.6), () => g.bol(e[0], e[1], 18 + (t - 11.4) * 7, null, '#e0a800', 3));
  /* korrels komen aan */
  const v = F(t, 0, 2.2), kx = meng(60, 204, v), ky = meng(10, 38, v) - Math.sin(v * Math.PI) * 14; g.bol(kx, ky, 12, GEEL, '#8a6a08', 2); if (f === 0) g.bol(kx, ky, 4.6, paars, '#fff', 1.2); [[244, 32], [268, 40]].forEach(([x, y]) => g.bol(x, y, 9, GEEL, '#8a6a08', 1.6)); void c;
  if (t < 3.2) { lb(g, o, 'stuifmeelkorrel', 90, 68, kx - 6, ky + 8); lb(g, o, 'stempel', 344, 48, 284, 54); }
  else if (t < 9.2) { lb(g, o, 'stuifmeelbuis', 100, 118, ...BUISP(Math.min(f, .4))); lb(g, o, 'zaadbeginsel', 392, 226, 306, 238); lb(g, o, 'eicel', 92, 292, 180, 256); }
  else { lb(g, o, 'kern van de eicel', 88, 296, 184, 256); lb(g, o, 'zaadbeginsel', 392, 226, 306, 238); }
}

/* ---------- van bloem tot vrucht ---------- */
function vrucht(g, t, o) {
  vlak(g, LUCHT); const af = F(t, 2.6, 5.4) , dik = F(t, 5.6, 10.6), rijp = F(t, 10.6, 13), b = T.bloemsnede(g, { af, dik }); T.vruchtbeginsel(g, b, rijp);
  if (t > 2.6 && t < 6.4) [0, 1, 2, 3, 4].forEach(i => { const f = klem((t - 2.6 - i * .35) / 2.6); if (f <= 0 || f >= 1) return; const k = i % 2 ? 1 : -1; T.blad(g, 230 + k * (70 + i * 16) + Math.sin(f * 7) * 14, 120 + f * 220, 54, 18, f * 4 + i, T.ROOS, T.ROOSD); });
  if (t < 2.6) { lb(g, o, 'vruchtbeginsel', 370, 250, 262, 226); lb(g, o, 'zaadbeginsel', 90, 300, 218, 238); } else if (t > 10.6) { lb(g, o, 'vrucht', 392, 130, 310, 170); lb(g, o, 'zaad', 70, 150, 198, 172); }
}

/* ---------- aardappel: knollen ---------- */
function plantaardappel(g, x, y, f, bruin = 0) { if (f < .02) return; const kl = bruin ? '#b99a55' : KG, kr = bruin ? '#7a5f28' : KD; [[-1, 34, 58], [1, 40, 66], [-.25, 58, 84], [.35, 60, 80]].forEach(([k, l, h]) => { const top = [x + k * l * f, y - h * f * (1 - bruin * .55)]; g.lijn(rond([[x, y], [x + k * l * .35 * f, y - h * .6 * f * (1 - bruin * .4)], top]), kr, 4); [.55, .8, 1].forEach((q, i) => { const p = [meng(x, top[0], q), meng(y, top[1], q)]; T.blad(g, ...p, 26 * f, 9 * f, i % 2 ? -.3 + bruin : Math.PI + .3 - bruin, kl, kr); }); T.blad(g, ...top, 28 * f, 10 * f, -Math.PI / 2 + k * .6 + bruin * k, kl, kr); }); }
const NIEUW = [[122, 236, 26], [340, 232, 28], [168, 286, 22], [300, 288, 24], [84, 282, 17]];
function knol(g, t, o) {
  vlak(g, LUCHT); T.zon(g, 414, 38, 15); T.grond(g, 166); const op = F(t, 1.6, 6), nw = F(t, 5.6, 10), dood = F(t, 10.4, 12.4), leeg = F(t, 5, 10), x = 230;
  g.lijn(rond([[x, 224], [x + 4, 196], [x, meng(222, 166, F(t, 1, 3))]]), KL, 7 * F(t, .8, 1.6) + .1); plantaardappel(g, x, 168, op, dood);
  if (nw > 0) NIEUW.forEach(([a, b, r]) => { const P = rond([[x, 206], [meng(x, a, .5), meng(206, b, .3)], [a, b]]), n = Math.max(2, Math.ceil(P.length * klem(nw * 2))); g.lijn(P.slice(0, n), T.WORTELD, 4); T.knol(g, a, b, r * F(nw, .3, 1) + .6); });
  T.wortels(g, x, 214, 56 * F(t, 2, 5) + .1, 4); T.knol(g, x, 236, meng(34, 22, leeg), leeg > .6 ? '#a98a5c' : '#d9b16a'); if (dood > .9) NIEUW.forEach(([a, b, r], i) => i < 4 && g.lijn(rond([[a, b - r * .6], [a + 3, b - r * .6 - 10 * F(t, 12.6, 14)]]), KL, 5));
  if (t < 1.8) lb(g, o, 'pootaardappel', 90, 262, 200, 242); else if (t > 6 && t < 10.4) { lb(g, o, 'nieuwe knol', 404, 288, 356, 246); lb(g, o, 'oude knol', 232, 322, 232, 252); } else if (t > 10.6) lb(g, o, 'dode bladeren', 90, 110, 198, 146);
}

/* ---------- tulp: bollen ---------- */
function bollen(g, t, o) {
  vlak(g, LUCHT); T.zon(g, 414, 38, 15); T.grond(g, 176); const op = F(t, 1.4, 5), weg = F(t, 9.4, 11.4), nw = F(t, 5.6, 9.4), x = 230; T.wortels(g, x, 262, 46 * F(t, .4, 2.4) + .1, 6);
  doorzicht(g, 1 - weg, () => { g.lijn([[x, 212], [x, 178]], KL, 8 * F(t, 1, 1.8) + .1); T.tulp(g, x, 178, 130, op); }); if (weg > 0) doorzicht(g, weg, () => g.lijn(rond([[x - 60, 172], [x - 20, 168], [x + 10, 174], [x + 52, 170]]), '#a5894c', 6));
  doorzicht(g, 1 - .75 * F(t, 8, 11), () => T.bol(g, x, 238, 34, { vol: 1 - nw })); if (nw > 0) { T.bol(g, x + 50 * nw, 240, 28 * nw + .5); T.bol(g, x - 44 * nw, 246, 18 * nw + .5); T.bol(g, x - 16 * nw, 250, 14 * nw + .5); }
  if (t < 1.8) lb(g, o, 'bol', 120, 230, 196, 236); else if (t < 5.6) lb(g, o, 'rokken', 104, 268, 212, 246); else if (t > 7.4) { lb(g, o, 'nieuwe bol', 392, 292, 294, 250); if (t < 9.4) lb(g, o, 'oude bol', 88, 300, 216, 262); }
}

/* ---------- aardbei: uitlopers ---------- */
function aardbei(g, x, y, f, vr = false) { if (f < .03) return; [[-2.6, 46], [-.5, 46], [-2.05, 58], [-1.1, 56]].forEach(([a, l]) => { const e = [x + Math.cos(a) * l * f, y + Math.sin(a) * l * f]; g.lijn([[x, y], e], KD, 3); [-.9, 0, .9].forEach(d => T.blad(g, ...e, 25 * f, 10 * f, a + d)); }); if (vr) { g.lijn(rond([[x, y], [x + 16, y - 30], [x + 34, y - 14]]), KD, 2.4); T.zacht(g, [[x + 34, y - 14], [x + 44, y - 8], [x + 35, y + 10], [x + 25, y - 8]], '#d92f3c', '#7c1018', 1.6); } }
function uitloper(g, t, o) {
  vlak(g, LUCHT); T.zon(g, 414, 34, 15); T.grond(g, 226); T.wortels(g, 90, 228, 52, 6); aardbei(g, 90, 226, 1, true);
  const L = rond([[96, 222], [150, 196], [206, 210], [240, 222]]), M = rond([[246, 222], [300, 198], [350, 212], [384, 222]]), a = F(t, 1.4, 4.4), b = F(t, 6.6, 9), los = F(t, 10.6, 12);
  const lijn = (P, f) => { const n = Math.ceil(P.length * f); if (n > 1) { g.lijn(P.slice(0, n), '#8f3b2f', 5); g.lijn(P.slice(0, n), '#d98a72', 2.6); } };
  doorzicht(g, 1 - los, () => { lijn(L, a); lijn(M, b); }); const p = F(t, 4, 6.6), q = F(t, 8.6, 11); T.wortels(g, 240, 228, 44 * p + .1, 5); aardbei(g, 240, 226, .85 * p); T.wortels(g, 384, 228, 38 * q + .1, 4); aardbei(g, 384, 226, .7 * q);
  if (t > 1.8 && t < 6.6) lb(g, o, 'uitloper', 170, 160, 160, 194); else if (t >= 6.6 && t < 11) lb(g, o, 'nieuwe plant', 240, 306, 240, 236); else if (t >= 11.4) lb(g, o, 'drie losse planten', 236, 306);
}

/* ---------- havo: auxine in de top van een kiemplant ---------- */
function auxine(g, t, o) {
  const licht = t > 3.6; vlak(g, licht ? '#fdf8e4' : '#eef1f5'); const bu = F(t, 8.4, 13.4) * .85, n = 40, as = []; let x = 200, y = 322; for (let i = 0; i <= n; i++) { as.push([x, y, 0]); const a = -Math.PI / 2 + bu * F(i / n, .25, .9); as[i][2] = a; x += Math.cos(a) * 6.9; y += Math.sin(a) * 6.9; }
  const B = 38, zij = (i, k) => { const [a, b, h] = as[i], w = B * (i > n - 7 ? Math.sqrt(klem((n - i + .15) / 7)) : 1); return [a + Math.sin(h) * w * k, b - Math.cos(h) * w * k]; };
  const li = as.map((_, i) => zij(i, 1)), re = as.map((_, i) => zij(i, -1)); T.vorm(g, [...li, ...re.reverse()], '#d5e8b0', KD, 2.6); re.reverse();
  /* cellen: aan de schaduwkant (links) worden ze langer doordat de stengel buigt */
  for (let i = 3; i < n - 5; i += 4) { g.lijn([li[i], as[i]], '#8fb463', 1.4); g.lijn([as[i], re[i]], '#8fb463', 1.4); } g.lijn(as.slice(0, n - 4), '#8fb463', 1.6);
  if (licht) { T.zon(g, 424, 62, 19); [0, 1, 2].forEach(i => { const u = (t * .5 + i / 3) % 1; doorzicht(g, Math.sin(u * Math.PI), () => g.pijl(meng(396, 330, u), 56 + i * 26, meng(364, 298, u), 62 + i * 26, '#e0a800', 4)); }); }
  for (let k = 0; k < 26; k++) { const start = (25 - k) * .3, u = klem((t - start) / 7), s = Math.max(1, (n - 2) * (1 - u * (.1 + .78 * k / 26))), i = Math.min(n - 2, Math.floor(s)), kant = (ran(k) * 2 - 1) * .74, schuif = F(t, 4, 7.4), doel = meng(kant, k % 7 ? -.15 - ran(k, 3) * .62 : kant, schuif); if (t < start) continue; const [ax, ay] = as[i], z = zij(i, 1); g.bol(meng(ax, z[0], -doel), meng(ay, z[1], -doel), 5, '#e58a2e', INK, 1.1); }
  if (t < 4) { lb(g, o, 'top maakt auxine', 344, 40, 208, 60); } else { lb(g, o, 'schaduwkant', 72, 176, 158, 190); lb(g, o, 'lichtkant', 328, 214, 240, 214); }
}

/* ---------- havo: chromosomen bij de voortplanting ---------- */
const chrom = (g, x, y, kl, s = 1) => { g.lijn([[x - 4 * s, y - 13 * s], [x + 2 * s, y], [x - 2 * s, y + 13 * s]], INK, 8 * s); g.lijn([[x - 4 * s, y - 13 * s], [x + 2 * s, y], [x - 2 * s, y + 13 * s]], kl, 5.4 * s); };
const kort = (g, x, y, kl) => chrom(g, x, y, kl, .62);
const R1 = '#d6336c', R2 = '#f3a3c0', B1 = '#1d5fb8', B2 = '#9cc3ee';
const cel = (g, x, y, r, vul = '#fffdf2', rand = '#c99a06') => g.bol(x, y, r, vul, rand, 3);
function halveren(g, t, o) {
  vlak(g, '#fbfaf4'); const a = F(t, 2.4, 4.6), b = F(t, 7, 9.6), c = F(t, 9.6, 10.6); const X = 118, Y = 342;
  g.tekst('cel in de helmknop', X, 22, { uitlijn: 'center', grootte: 14 }); g.tekst('cel in het zaadbeginsel', Y, 22, { uitlijn: 'center', grootte: 14 });
  const ouder = (x, k1, k2, kl) => doorzicht(g, 1 - .75 * a, () => { cel(g, x, 78, 44, kl); chrom(g, x - 20, 76, k1); chrom(g, x - 4, 82, k2); kort(g, x + 12, 74, k1); kort(g, x + 26, 82, k2); }); ouder(X, B1, B2, '#fff6cf'); ouder(Y, R1, R2, '#ffeadd');
  if (a > 0) { const rij = (x, k1, k2, kl, dx) => [[-1, k1, k2], [1, k2, k1]].forEach(([s, p, q], i) => { const y = meng(78, 184, a), gaat = i === dx, xx = gaat ? meng(x + s * 42, 230, b) : x + s * 42, yy = gaat ? meng(y, 262, b) : y; doorzicht(g, klem(a * 2) * (gaat ? 1 - c : 1 - .6 * b), () => { cel(g, xx, yy, 27, kl); chrom(g, xx - 8, yy, p); kort(g, xx + 10, yy, q); }); }); rij(X, B1, B2, '#fff6cf', 1); rij(Y, R1, R2, '#ffeadd', 0); if (t > 4.6 && t < 7) { g.tekst('stuifmeel: 2 chromosomen', X, 236, { uitlijn: 'center', grootte: 14 }); g.tekst('eicel: 2 chromosomen', Y, 236, { uitlijn: 'center', grootte: 14 }); } }
  if (c > 0) doorzicht(g, c, () => { cel(g, 230, 262, 46, '#eaf6df', KD); chrom(g, 208, 260, B2); kort(g, 222, 266, B1); chrom(g, 240, 260, R1); kort(g, 256, 266, R2); if (t > 10.8) { g.tekst('bevruchte eicel:', 372, 256, { uitlijn: 'center', grootte: 14 }); g.tekst('4 chromosomen', 372, 276, { uitlijn: 'center', grootte: 14 }); } });
  if (t < 2.4) { g.tekst('4 chromosomen', X, 148, { uitlijn: 'center', grootte: 14 }); g.tekst('4 chromosomen', Y, 148, { uitlijn: 'center', grootte: 14 }); } void o;
}
/* ---------- waar groeit een wortel? streepjes op een jonge wortel ---------- */
function merk(g, t, o) {
  vlak(g, '#e9dcc6'); const f = F(t, 2.4, 7), REK = [0, 0, 0, 0, .04, .16, .46, .8, 1], y = i => 60 + i * 15 + 92 * REK[i] * f, top = y(8) + 14, x = 118;
  g.vak(0, 0, 460, 34, 0, '#cfe6f3', null); g.lijn([[0, 34], [460, 34]], AARDED, 4); T.zacht(g, [[x - 34, 40], [x, 26], [x + 34, 40], [x + 26, 62], [x, 70], [x - 26, 62]], '#a8622f', '#6d3a16', 2.4);
  T.zacht(g, [[x - 10, 56], [x + 10, 56], [x + 11, top - 26], [x + 8, top - 6], [x, top + 6], [x - 8, top - 6], [x - 11, top - 26]], '#f6ebcf', '#a98d55', 2.4);
  for (let i = 1; i < 9; i++) g.lijn([[x - 10, y(i)], [x + 10, y(i)]], INK, 3); if (t < 2.4) lb(g, o, 'streepjes', 212, 120, x + 12, 120);
  if (f > .5) { g.lijn([[x + 24, y(5)], [x + 32, y(5)], [x + 32, y(8)], [x + 24, y(8)]], '#c2410c', 3); lb(g, o, 'hier groeit hij', 214, 186, x + 34, 186); }
  const c = F(t, 7.4, 8.4); if (c > 0) doorzicht(g, c, () => { g.vak(292, 48, 156, 270, 10, '#fff', '#c9d4e5', 2); let q = 58; [58, 46, 32, 20, 15, 13, 13, 13].forEach((h, i) => { [314, 340].forEach(a => { g.vak(a, q, 25, h - 1.5, 4, '#f6ebcf', '#a98d55', 1.8); g.bol(a + 12.5, q + h / 2, 3.6, '#a583b8', INK, .8); }); q += h + 1; }); g.tekst('strekken', 374, 118, { grootte: 14 }); g.tekst('delen', 374, 246, { grootte: 14 }); g.tekst('cellen bij de top', 370, 306, { uitlijn: 'center', grootte: 14 }); });
}
export const PLANTEN = {
  pl_merk: { l: 14, naam: 'een jonge wortel met streepjes', teken: merk, s: [[0, 'Op een jonge wortel staan streepjes, steeds even ver uit elkaar.'], [2.4, 'De wortel groeit. Alleen vlak achter de top komen de streepjes verder uit elkaar.'], [7.4, 'In de top delen cellen zich. Vlak daarachter strekken de cellen. Zo wordt de wortel langer.']] },
  pl_buis: { l: 15, naam: 'de stamper van dichtbij', teken: buis, s: [[0, 'Een stuifmeelkorrel landt op de stempel: bestuiving.'], [3, 'Er groeit een stuifmeelbuis door de stijl naar een zaadbeginsel.'], [9.2, 'De kern uit de stuifmeelkorrel smelt samen met de kern van de eicel: bevruchting.']] },
  pl_vrucht: { l: 15.5, naam: 'van bloem tot vrucht', teken: vrucht, s: [[0, 'De eicellen zijn bevrucht.'], [2.6, 'De bloem heeft geen insecten meer nodig. Kroonbladeren en meeldraden vallen af.'], [5.6, 'Het vruchtbeginsel groeit uit tot een vrucht. De zaadbeginsels worden zaden.'], [10.6, 'De vrucht is rijp. Elk zaad kan een nieuwe plant worden.']] },
  pl_knol: { l: 15.5, naam: 'een aardappelplant in één jaar', teken: knol, s: [[0, 'In het voorjaar gaat er een aardappel de grond in.'], [1.6, 'Hij loopt uit. De jonge plant leeft eerst van het zetmeel in de knol.'], [5.6, 'De bladeren maken suiker. De plant bewaart die als zetmeel in nieuwe knollen.'], [10.4, 'De plant sterft boven de grond af. Uit elke nieuwe knol kan weer een plant groeien.']] },
  pl_bol: { l: 14, naam: 'een tulp in één jaar', teken: bollen, s: [[0, 'In de herfst gaat een bol de grond in. Er groeien wortels aan.'], [1.8, 'In het voorjaar groeien blad en bloem uit de reservestoffen in de rokken.'], [5.6, 'De bladeren maken nieuwe reservestoffen. Er ontstaan nieuwe bollen.'], [9.4, 'Blad en bloem sterven af. De nieuwe bollen wachten op de volgende lente.']] },
  pl_uitloper: { l: 14.5, naam: 'een aardbeiplant', teken: uitloper, s: [[0, 'Dit is een aardbeiplant met een vrucht.'], [1.4, 'Er groeit een lange stengel over de grond: een uitloper.'], [4, 'Aan de uitloper komt een nieuwe plant met eigen wortels.'], [6.6, 'De uitloper groeit door. Er komt nog een plant.'], [10.6, 'De uitloper sterft af. Nu zijn het losse planten.']] },
  pl_auxine: { l: 15.5, naam: 'auxine in de top van een kiemplant', teken: auxine, s: [[0, 'De top maakt auxine. Dat groeihormoon zakt naar beneden.'], [3.6, 'Er komt licht van rechts. Auxine gaat naar de schaduwkant.'], [8.4, 'Door meer auxine strekken de cellen daar sterker. De stengel buigt naar het licht.']] },
  pl_halveren: { l: 14.5, naam: 'chromosomen van een verzonnen plant met 4 chromosomen', teken: halveren, s: [[0, 'Gewone cellen van deze plant hebben 4 chromosomen: 2 paren.'], [2.4, 'Bij de reductiedeling (meiose) krijgt elke geslachtscel één chromosoom van elk paar.'], [7, 'Bij de bevruchting komen 2 en 2 chromosomen samen.'], [10.6, 'De bevruchte eicel heeft weer 4 chromosomen: van elke ouder de helft.']] }
};
void TAU; void AARDE; void AARDED;
