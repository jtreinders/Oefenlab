/* Zintuigen – de huid (canvas en gegevens). Gebruikt door de vmbo-pagina en door havo.
     huid(g, S)     doorsnede: S.warmte −1 (koud) tot 1 (warm), S.deel, S.voel (prikkel), S.vraag, S.letters
     huidzon(g, S)  opperhuid van dichtbij: S.zon 0–10, S.pigment 0–1, S.creme
   Schematisch, niet op schaal. */
import { klem, F, meng, INK, ovaal, vlak, label, doorzicht, rond, maat, ran } from '../tekenhulp.js';
import { zenuw, impuls, SENS } from '../zenuwstelsel/processen.js';

/** Delen van de huid: naam, plek in het beeld (460 × 330) en taak. */
export const HUID = {
  hoorn: { n: 'hoornlaag', p: [60, 63], doet: 'Dode, platte cellen vol hoornstof. Ze houden bacteriën en water tegen en slijten steeds af.' },
  kiem: { n: 'kiemlaag', p: [44, 92], doet: 'Levende cellen die steeds delen. Nieuwe cellen schuiven omhoog.' },
  leder: { n: 'lederhuid', p: [66, 160], doet: 'Stevige laag onder de opperhuid. Hierin liggen bloedvaten, zintuigen, klieren en haarzakjes.' },
  zweet: { n: 'zweetklier', p: [150, 226], doet: 'Maakt zweet. Als zweet verdampt, koelt je huid af.' },
  porie: { n: 'zweetporie', p: [150, 57], doet: 'Opening waar het zweet naar buiten komt.' },
  haar: { n: 'haarzakje', p: [331, 206], doet: 'Hierin groeit een haar.' },
  haarspier: { n: 'haarspier', p: [366, 158], doet: 'Trekt samen bij kou of schrik. De haar gaat dan rechtop staan: kippenvel.' },
  talg: { n: 'talgklier', p: [315, 138], doet: 'Maakt talg: vet dat haar en huid soepel houdt.' },
  bloed: { n: 'bloedvat', p: [262, 214], doet: 'Brengt voedingsstoffen en zuurstof. Regelt ook hoeveel warmte je huid afgeeft.' },
  tast: { n: 'tastzintuig', p: [206, 121], doet: 'Reageert op lichte aanraking.' },
  druk: { n: 'drukzintuig', p: [96, 218], doet: 'Reageert op stevige druk en trillingen. Ligt diep in de huid.' },
  pijn: { n: 'pijnpunt', p: [240, 88], doet: 'Uiteinde van een zenuw in de opperhuid. Waarschuwt bij beschadiging.' },
  warm: { n: 'temperatuurzintuig', p: [420, 124], doet: 'Reageert op warmte of op kou. Voor elk is er een eigen soort.' },
  vet: { n: 'onderhuids bindweefsel', p: [300, 296], doet: 'Laag met vetcellen. Vet is een reserve en houdt warmte vast.' }
};
/** Dicht bij welk deel is getikt? */
export const raakHuid = (x, y) => { const L = Object.entries(HUID).map(([k, v]) => [k, Math.hypot(v.p[0] - x, v.p[1] - y)]).sort((a, b) => a[1] - b[1]); return L[0][1] < 26 ? L[0][0] : undefined; };
/** Welke zintuigen reageren op een prikkel? */
export const VOEL = {
  veer: { n: 'een veertje', z: ['tast'], x: 206, zin: 'Alleen het tastzintuig reageert. De druk is te klein voor het drukzintuig.' },
  duim: { n: 'een duw', z: ['tast', 'druk'], x: 118, zin: 'Je duwt de huid diep in. Het drukzintuig reageert, en de tastzintuigen ook.' },
  naald: { n: 'een prik', z: ['pijn'], x: 240, zin: 'De naald beschadigt cellen. Het pijnpunt reageert.' },
  ijs: { n: 'een ijsklontje', z: ['warm'], x: 414, zin: 'Je huid koelt af. Het zintuig voor kou reageert.' }
};
/** Hoe reageert de huid? w van −1 (te koud) tot 1 (te warm). */
export const huidStand = w => ({ vat: 1 + .75 * w, zweet: klem((w - .15) / .85), haar: klem((-w - .15) / .85), warmte: klem(.5 + .5 * w) });
export const huidZin = w => w > .15 ? 'Je bent <b>te warm</b>. De bloedvaten in de huid worden wijder en je zweet. Zo raak je meer warmte kwijt.' : w < -.15 ? 'Je bent <b>te koud</b>. De bloedvaten in de huid worden nauwer en de haarspieren trekken samen. Zo houd je meer warmte vast.' : 'Je temperatuur is precies goed, ongeveer 37 °C.';

const ROZE = '#f8d3c5', OPP = '#f1b994', HOORN = '#f3dcbf', GEEL = '#fbe6a2';
const grens = x => 106 + 7 * Math.sin(x / 13);                 // onderkant van de opperhuid
const buis = [[150, 56], [150, 74], [146, 88], [154, 104], [146, 122], [153, 142], [147, 162], [152, 184], [150, 200]];
const kluwen = Array.from({ length: 60 }, (_, i) => [150 + Math.sin(i * .62) * (15 + 5 * Math.sin(i * .21)), 202 + i * .72 + Math.cos(i * .9) * 5]);
const ZEN = { tast: [[206, 131], [206, 170], [196, 236], [150, 262], [-6, 266]], druk: [[96, 226], [94, 250], [60, 264], [-6, 266]], pijn: [[240, 92], [240, 122], [232, 190], [212, 246], [150, 263], [-6, 266]], warm: [[420, 132], [424, 176], [404, 238], [330, 262], [150, 266], [-6, 266]] };

export function huidDoorsnede(g, S, t) {
  const w = S.warmte || 0, q = huidStand(w), c = g.ctx, v = VOEL[S.voel], actief = k => v?.z.includes(k);
  const duw = v ? { veer: 2, duim: 20, naald: 3, ijs: 6 }[S.voel] * F(t, .4, 1.4) : 0, in_ = x => v ? duw * Math.exp(-(((x - v.x) / 34) ** 2)) : 0;
  vlak(g, '#eef6fb'); if (w > .15) doorzicht(g, w * .55, () => vlak(g, '#ffe3b8', 0, 0, 460, 52)); if (w < -.15) doorzicht(g, -w * .5, () => vlak(g, '#cfe4f7', 0, 0, 460, 52));
  /* lagen */
  vlak(g, GEEL, 0, 262, 460, 68); vlak(g, ROZE, 0, 90, 460, 176);
  const band = (y1, y2, kl) => { c.beginPath(); for (let x = -4; x <= 464; x += 6) c.lineTo(x, y1(x)); for (let x = 464; x >= -4; x -= 6) c.lineTo(x, y2(x)); c.closePath(); c.fillStyle = kl; c.fill(); };
  const bult = x => -7 * q.haar * Math.exp(-(((x - 352) / 17) ** 2)), top = x => 54 + in_(x) + bult(x), hb = x => 73 + in_(x) * .8 + bult(x) * .7;
  band(hb, x => grens(x) + in_(x) * .5, OPP); band(top, hb, HOORN);
  g.lijn(Array.from({ length: 79 }, (_, i) => [i * 6 - 4, grens(i * 6 - 4) + in_(i * 6 - 4) * .5]), '#c07a56', 2); g.lijn(Array.from({ length: 79 }, (_, i) => [i * 6 - 4, top(i * 6 - 4)]), '#a5704e', 2);
  /* cellen: onderin delen ze, daarna schuiven ze omhoog en worden plat */
  for (let i = 0; i < 40; i++) { const x = 6 + i * 11.8; for (let k = 0; k < 2; k++) { const u = ((t * .05 + k / 2 + ran(i) * .4) % 1), y = meng(grens(x) - 7, hb(x) + 5, u) + in_(x) * .2; ovaal(g, x + (k ? 5 : 0), y, 5, meng(5, 3.2, u), '#f7cfb0', '#c98a63', .9); g.bol(x + (k ? 5 : 0), y, 1.8, '#8a5a9e', null); } }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 24; i++) { const x = (i + (r % 2) / 2) * 20; g.lijn([[x, top(x) + 4 + r * 5], [x + 15, top(x + 15) + 4 + r * 5]], '#d2aa80', 1.6); }
  /* vetcellen */
  for (let i = 0; i < 26; i++) ovaal(g, (i % 13) * 37 + (i > 12 ? 18 : 0), 286 + (i > 12 ? 26 : 0), 17, 13, '#fdf2c4', '#d3b04a', 1.6);
  /* bloedvaten: slagader rood, ader blauw, lussen onder de opperhuid */
  const dik = 7 * q.vat, lus = 3.4 * q.vat, SL = rond([[466, 246], [340, 240], [262, 248], [120, 242], [-6, 250]]), AD = rond([[-6, 234], [120, 226], [262, 232], [340, 224], [466, 230]]);
  g.lijn(SL, '#8e2a24', dik + 3); g.lijn(SL, '#dc4b41', dik); g.lijn(AD, '#28456f', dik + 3); g.lijn(AD, '#5f8fce', dik);
  const LUS = [30, 178, 268, 392].map(x => rond([[x - 8, 246], [x - 9, 180], [x - 8, 134], [x, 122], [x + 8, 134], [x + 9, 180], [x + 8, 232]]));
  LUS.forEach(L => { const m = Math.floor(L.length / 2); g.lijn(L, '#7a2f38', lus + 2.4); g.lijn(L.slice(0, m + 1), '#dc4b41', lus); g.lijn(L.slice(m), '#7f9ad0', lus); });
  LUS.forEach((L, j) => { const m = maat(L), n = Math.round(1 + 4 * klem(.5 + w * .5)); for (let i = 0; i < n; i++) { const [x, y] = m((t * .22 * (.5 + q.vat / 2) + i / n + j * .13) % 1); ovaal(g, x, y, 2.6 + lus * .16, 2 + lus * .1, '#ffb4ab', '#7a2f38', .8); } });
  /* warmte die de huid uit gaat */
  if (!S.vraag && S.warmte !== undefined) [30, 178, 268, 392].forEach((x, j) => { const u = (t * .45 + j * .23) % 1, a = meng(.12, 1, q.warmte); doorzicht(g, a * Math.min(1, u * 4, (1 - u) * 3), () => g.pijl(x, 48 - u * 14, x, meng(40, 20, q.warmte) - u * 14, '#e07a1a', 1.5 + 3.5 * q.warmte)); });
  /* zweetklier */
  g.lijn(kluwen, '#1f5f58', 8); g.lijn(kluwen, '#7cc8bd', 5); const B = rond(buis); g.lijn(B, '#1f5f58', 7); g.lijn(B, '#bfe8e1', 4);
  if (q.zweet > 0) { const m = maat([...B].reverse()); for (let i = 0; i < 5; i++) { const u = (t * .3 * (.4 + q.zweet) + i / 5) % 1; const [x, y] = m(u); g.bol(x, y, 2.6, '#2f8fd0', null); } const gr = (t * .35) % 1; [0, 1].forEach(k => { const u = (gr + k / 2) % 1, x = 150 + (k ? 13 : -9) * u; doorzicht(g, q.zweet * Math.min(1, u * 5), () => ovaal(g, x, 50, 4 + 5 * q.zweet * u, 3 + 4 * q.zweet * u, '#9fd4f2', '#2f7fb8', 1.3)); }); for (let i = 0; i < 4; i++) { const u = (t * .4 + i / 4) % 1; doorzicht(g, q.zweet * .7 * (1 - u), () => g.bol(136 + i * 9 + Math.sin(t * 2 + i) * 3, 42 - u * 36, 2.2, '#7fbfe6', null)); } }
  /* haar, haarzakje, talgklier, haarspier */
  const recht = q.haar, sch = 34 * (1 - recht * .8), hx = 352, hy = 54 + bult(352), wx = 330 + 8 * recht, H = rond([[wx, 216], [meng(wx, hx, .5), 138], [hx, hy], [hx + sch * .75, hy - 40]]), hh = H.slice(0, 17);
  g.lijn(hh, '#a5683a', 19); g.lijn(hh, '#f6d6b8', 14); ovaal(g, wx, 214, 12, 11, '#f0bf99', '#a5683a', 2); ovaal(g, 318, 134, 11, 15, '#fbe9a8', '#b8912e', 1.8, .5); ovaal(g, 325, 121, 8, 9, '#fbe9a8', '#b8912e', 1.8);
  const sp1 = [396, 112], sp2 = [meng(341, 344, recht), 186]; g.lijn([sp1, sp2], '#8e3b36', 7 + 5 * recht); g.lijn([sp1, sp2], '#d8665c', 4 + 5 * recht);
  g.lijn(H, '#5a3a1e', 4.4);
  /* zintuigen en zenuwen */
  const aanK = k => v ? actief(k) : false;
  Object.entries(ZEN).forEach(([k, P]) => { const L = rond(P); doorzicht(g, v && !actief(k) ? .5 : 1, () => zenuw(g, L, SENS, 3.4)); if (aanK(k) && !S.vraag) { const m = maat(L); for (let i = 0; i < 4; i++) { const u = (t * .32 + i / 4) % 1; if (t > 1.4) impuls(g, m, u, 6.5); } } });
  const gl = (k, x, y, r) => aanK(k) && t > 1.2 && doorzicht(g, .55, () => g.bol(x, y, r, '#ffc21a', null));
  gl('tast', 206, 121, 17); ovaal(g, 206, 121, 8, 12, '#cfe0f7', '#1d4f8f', 2); [-6, 0, 6].forEach(d => g.lijn([[200, 121 + d], [212, 120 + d]], '#1d4f8f', 1.4));
  gl('druk', 96, 214, 26); [18, 13, 8, 3.5].forEach((r, i) => ovaal(g, 96, 214, r * .85, r, i % 2 ? '#cfe0f7' : '#eaf2fc', '#1d4f8f', 1.4));
  gl('pijn', 240, 88, 17); [[240, 82], [230, 86], [250, 85]].forEach(p => { g.lijn([[240, 104], p], SENS, 2.4); g.bol(...p, 2.4, SENS, null); });
  gl('warm', 420, 124, 17); g.bol(420, 124, 9, '#d8ecf9', '#1d4f8f', 2); g.lijn(rond([[414, 124], [418, 119], [422, 129], [426, 123]]), '#1d4f8f', 1.6);
  /* de prikkel */
  if (v) { const y = top(v.x), z = (1 - F(t, 0, 1)) * 34; if (S.voel === 'veer') { g.lijn(rond([[206, y - 2 - z], [222, y - 24 - z], [252, y - 42 - z]]), '#6b7a90', 3); for (let i = 0; i < 9; i++) g.lijn([[212 + i * 4.4, y - 12 - i * 3.4 - z], [205 + i * 5, y - 24 - i * 2.4 - z]], '#9fb0c6', 2.4); } if (S.voel === 'duim') { g.vak(98, y - 46 - z, 40, 47, 18, '#f3c9a8', '#a5683a', 2); } if (S.voel === 'naald') { g.lijn([[240, y + 24 - z], [240, y - 44 - z]], '#5b6677', 4); g.bol(240, y - 42 - z, 6, '#d6336c', INK, 1.4); } if (S.voel === 'ijs') { g.vak(396, y - 34 - z, 36, 34, 6, 'rgba(190,226,246,.95)', '#4b86ad', 2); } }
}

const letter = (g, l, x, y) => { g.bol(x, y, 12, '#fff', INK, 2); g.tekst(l, x, y + 5, { uitlijn: 'center', grootte: 14 }); };
export function huid(g, S) {
  const K = g.K, t = S.stil ? 3 : g.t; g.kader(460, 404, () => {
    const c = g.ctx; c.save(); c.beginPath(); c.roundRect(0, 0, 460, 330, 10); c.clip(); huidDoorsnede(g, S, t); c.restore(); g.vak(0, 0, 460, 330, 10, null, K.line, 2);
    const puls = S.stil ? 1 : 1 + .16 * Math.sin(g.t * 4);
    if (S.letters) S.letters.forEach((k, i) => letter(g, 'ABCD'[i], ...HUID[k].p));
    else if (S.deel) { const P = HUID[S.deel].p; doorzicht(g, .5, () => g.bol(...P, 16 * puls, '#ffc21a', null)); g.bol(...P, 7, '#c2410c', INK, 2); }
    else if (S.tik) Object.values(HUID).forEach(v => g.bol(...v.p, 6, '#fff', INK, 2));
    else if (S.lagen) { [['opperhuid', 74], ['lederhuid', 186], ['onderhuids bindweefsel', 300]].forEach(([n, y]) => g.tekst(n, 446, y, { uitlijn: 'right', grootte: 16, achter: true })); }
    if (S.vraag || S.letters) return;
    const balk = (kop, zin) => { g.vak(0, 336, 460, 68, 8, K.wash, null); g.tekst(kop, 12, 359, { grootte: 18, kleur: K.vak }); g.tekst(zin, 12, 381, { grootte: 14, vet: false, max: 436 }); };
    if (S.deel) return balk(HUID[S.deel].n, HUID[S.deel].doet);
    if (S.voel) return balk(VOEL[S.voel].n, VOEL[S.voel].zin);
    if (S.tik) return g.tekst('Tik op een punt', 230, 372, { uitlijn: 'center', grootte: 16, kleur: K.soft });
    if (S.lagen) return balk('Drie lagen', 'Elke laag heeft een eigen taak.');
    if (S.warmte !== undefined) { const w = S.warmte; balk(w > .15 ? 'Te warm: warmte kwijtraken' : w < -.15 ? 'Te koud: warmte vasthouden' : 'Precies goed', w > .15 ? 'Wijde bloedvaten, en zweet dat verdampt.' : w < -.15 ? 'Nauwe bloedvaten, en haren die rechtop staan.' : 'Er gaat evenveel warmte uit als je lichaam maakt.'); }
  });
}

/* ---------- pigment en zon ---------- */
/** Welk deel van de uv-straling bereikt de delende cellen? */
export const uvDoor = (pigment, creme) => (1 - .75 * pigment) * (creme ? .1 : 1);
export const schade = S => (S.zon ?? 6) * uvDoor(S.pigment ?? .3, S.creme);
export const zonZin = S => { const s = schade(S); return s < .5 ? 'Bijna geen uv-straling bereikt de celkernen.' : s < 2.5 ? 'Een beetje uv-straling bereikt de celkernen. Blijf niet te lang in de zon.' : s < 5 ? 'Veel uv-straling bereikt de celkernen. Je huid kan verbranden.' : 'Heel veel uv-straling bereikt de celkernen. Je huid verbrandt snel en het DNA raakt beschadigd.'; };
export function huidzon(g, S) {
  const K = g.K, t = S.stil ? 3 : g.t, zon = S.zon ?? 6, p = S.pigment ?? .3; g.kader(460, 404, () => {
    const c = g.ctx; c.save(); c.beginPath(); c.roundRect(0, 0, 460, 330, 10); c.clip(); vlak(g, '#eef6fb'); vlak(g, HOORN, 0, 92, 460, 34); vlak(g, OPP, 0, 126, 460, 154); vlak(g, ROZE, 0, 280, 460, 50);
    g.bol(424, 14, 34, '#ffd34d', '#d99a00', 2); if (S.creme) { doorzicht(g, .92, () => vlak(g, '#ffffff', 0, 80, 460, 12)); g.lijn([[0, 80], [460, 80]], '#9fb0c6', 2); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) g.vak(i * 42 - (r % 2) * 21, 94 + r * 11, 38, 8, 4, '#f8e8d0', '#cfa57a', 1.3);
    for (let i = 0; i < 9; i++) { const x = i * 56 + 4; ovaal(g, x, 146, 25, 11, '#f7cfb0', '#c98a63', 1.6); ovaal(g, x, 146, 6, 4, '#a583b8', null); }
    const cellen = [28, 84, 140, 196, 264, 320, 376, 432], raak = schade(S);
    for (let i = 0; i < 8; i++) { ovaal(g, cellen[i] + 20, 180, 24, 15, '#f7cfb0', '#c98a63', 1.6); ovaal(g, cellen[i] + 20, 180, 8, 6, '#a583b8', null); }
    /* pigmentcel met uitlopers tussen de delende cellen */
    const pc = [230, 262]; [[60, 206], [112, 202], [168, 206], [292, 206], [348, 202], [402, 206]].forEach(e => { const L = rond([pc, [meng(pc[0], e[0], .5), 268], [e[0], 238], e]); g.lijn(L, '#4a2f1c', 6); g.lijn(L, '#a5764a', 3.6); const m = maat(L); if (!S.stil) for (let i = 0; i < Math.round(p * 4); i++) { const [x, y] = m((t * .2 + i / 4 + e[0] / 100) % 1); g.bol(x, y, 2.4, '#3a2010', null); } });
    cellen.forEach((x, i) => { g.vak(x - 24, 212, 48, 60, 14, '#f9dcc4', '#c98a63', 1.8); g.bol(x, 246, 13, '#c9a6dc', '#6b4585', 2); const n = Math.round(p * 16); for (let k = 0; k < n; k++) { const a = -Math.PI + (k + .5) / n * Math.PI; g.bol(x + Math.cos(a) * (17 + (k % 2) * 4), 246 + Math.sin(a) * (17 + (k % 2) * 4), 2.7, '#3a2010', null); } void i; });
    ovaal(g, ...pc, 24, 15, '#a5764a', '#4a2f1c', 2); ovaal(g, ...pc, 8, 6, '#6b4585', null);
    /* uv-straling: een deel stopt bij de crème of bij het pigment boven de kern */
    if (!S.vraag && zon > 0) { const n = Math.max(1, Math.round(zon * 1.6)); for (let i = 0; i < n; i++) { const x = cellen[(i * 5) % 8] + (ran(i, 3) - .5) * 10, f = ran(i, 7), eind = S.creme && f > .1 ? 82 : ran(i, 9) < .75 * p ? 226 : 246, u = (t * .5 + ran(i, 5)) % 1.25, y = meng(-20, eind, Math.min(1, u)); if (u < 1) { const L = Array.from({ length: 12 }, (_, k) => [x + Math.sin(k * 1.5 - t * 9) * 3.4, y - 28 + k * 2.4]); g.lijn(L, '#7a2fc0', 2.4); } else if (eind === 246) doorzicht(g, (1.25 - u) * 4, () => { g.bol(x, 246, 19, 'rgba(214,60,60,.35)', null); g.lijn([[x - 12, 236], [x + 12, 256]], '#b3261e', 4); g.lijn([[x + 12, 236], [x - 12, 256]], '#b3261e', 4); }); } }
    label(g, 'uv-straling', 60, 30); label(g, 'hoornlaag', 404, 114); label(g, 'pigmentcel', 230, 306, 230, 276); label(g, 'delende cellen', 74, 306, 84, 272); if (S.creme) label(g, 'zonnebrandcrème', 90, 74); c.restore(); g.vak(0, 0, 460, 330, 10, null, K.line, 2); if (S.vraag) return;
    g.vak(0, 336, 460, 68, 8, K.wash, null); g.tekst('uv-straling bij de celkernen', 12, 356, { grootte: 15, kleur: K.vak }); g.vak(250, 344, 196, 16, 6, '#fff', INK, 1.4); if (raak > .05) g.vak(251.5, 345.5, 193 * klem(raak / 10), 13, 5, '#7a2fc0', null); g.tekst(zonZin(S), 12, 380, { grootte: 14, vet: false, max: 436 });
  });
}
