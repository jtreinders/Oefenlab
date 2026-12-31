/* Planten – alle beelden (canvas). Stap-voor-stap-processen staan in processen.js. */
import * as M from './model.js';
import { PROCES, proces } from '../processen.js';
import { PLANTEN } from './processen.js';
import * as T from './tekening.js';
import { klem, F, meng, INK, TAU, ovaal, vlak, label, doorzicht, rond, maat, ran } from '../tekenhulp.js';
Object.assign(PROCES, PLANTEN);
const { KG, KD, KL, LUCHT, ROOS } = T;
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const balk = (g, kop, zin) => { g.vak(0, 336, 460, 68, 8, g.K.wash, null); g.tekst(kop, 12, 359, { grootte: 18, kleur: g.K.vak }); if (zin) g.tekst(zin, 12, 381, { grootte: 14, vet: false, max: 436 }); };
/** Tekent in het vaste vlak van 460 × 404: beeld met ronde hoeken, daaronder ruimte voor de balk. */
const kader = (g, fn, na) => g.kader(460, 404, () => { const c = g.ctx; c.save(); c.beginPath(); c.roundRect(0, 0, 460, 330, 10); c.clip(); fn(); c.restore(); g.vak(0, 0, 460, 330, 10, null, g.K.line, 2); na?.(); });
const tijd = (g, S, vast) => S.stil || g.RM ? vast : g.t;
const punten = (g, L, S) => { if (S.letters) S.letters.forEach((q, i) => { g.bol(...L[q].p, 13, '#fff', INK, 2); g.tekst('ABCD'[i], L[q].p[0], L[q].p[1] + 5, { uitlijn: 'center', grootte: 15 }); }); else if (S.deel) { g.bol(...L[S.deel].p, 16 + Math.sin(g.t * 4) * 2, 'rgba(255,194,26,.6)', null); g.bol(...L[S.deel].p, 7, '#c2410c', INK, 2); } else if (S.tik) Object.values(L).forEach(v => g.bol(...v.p, 7, '#fff', INK, 2)); };
const raak = L => (x, y) => { const q = Object.entries(L).map(([k, v]) => [k, Math.hypot(v.p[0] - x, v.p[1] - y)]).sort((a, b) => a[1] - b[1])[0]; return q[1] < 28 ? q[0] : undefined; };
export const raakBloem = raak(M.BLOEM), raakPlant = raak(M.PLANT);

/* ---------- doorsnede van een bloem ---------- */
function bloemdelen(g, S) {
  kader(g, () => {
    vlak(g, LUCHT); T.vruchtbeginsel(g, T.bloemsnede(g, { korrels: true }));
    if (!S.vraag && !S.deel && !S.tik) (S.groep === 'meeldraad' ? [['helmknop', 40, 66, 157, 106], ['helmdraad', 40, 210, 178, 184]] : S.groep === 'stamper' ? [['stempel', 300, 40, 240, 82], ['stijl', 330, 130, 238, 136], ['vruchtbeginsel', 388, 250, 262, 226], ['zaadbeginsel', 64, 306, 218, 238]] : [['kroonblad', 48, 28, 84, 74], ['kelkblad', 60, 306, 130, 272], ['meeldraad', 392, 28, 298, 104], ['stamper', 230, 28, 230, 76]]).forEach(a => label(g, ...a));
    punten(g, M.BLOEM, S);
  }, () => { if (S.vraag) return; S.deel ? balk(g, hoofd(M.BLOEM[S.deel].n), M.BLOEM[S.deel].doet) : S.groep === 'meeldraad' ? balk(g, 'Meeldraad: het mannelijke deel', 'Helmdraad en helmknop samen. In de helmknop zit stuifmeel.') : S.groep === 'stamper' ? balk(g, 'Stamper: het vrouwelijke deel', 'Stempel, stijl en vruchtbeginsel samen.') : balk(g, 'Een bloem in doorsnede', S.tik ? 'Tik op een punt.' : 'De meeste bloemen hebben meeldraden én een stamper.'); });
}

/* ---------- hele plant, en wat je ervan eet ---------- */
const HAP = {
  peen: g => { T.zacht(g, [[-26, -14], [0, -22], [26, -14], [16, 26], [0, 66], [-16, 26]], '#ef8a2d', '#8f4a0c', 2.4); [-.5, 0, .5].forEach(a => T.blad(g, 0, -18, 44, 9, -Math.PI / 2 + a)); },
  asperge: g => { g.vak(-9, -36, 18, 96, 6, '#cfe0a0', '#5e7a2c', 2.4); T.zacht(g, [[-11, -30], [0, -66], [11, -30], [0, -24]], '#9dbd62', '#5e7a2c', 2.2); [[-9, 0], [3, 18], [-6, 36]].forEach(([x, y]) => T.vorm(g, [[x, y], [x + 6, y - 9], [x + 12, y]], '#9dbd62', '#5e7a2c', 1.5)); },
  sla: g => { [-1.1, 1.1, -.65, .65, 0].forEach(a => T.blad(g, 0, 46, 88, 30, -Math.PI / 2 + a, '#a5d46c', '#4b7d26')); },
  broccoli: g => { T.zacht(g, [[-12, 58], [-16, 10], [16, 10], [12, 58]], '#b6d489', '#4b7d26', 2.4); [[-30, 0, 20], [30, 0, 20], [-15, -22, 22], [17, -22, 22], [0, 2, 20]].forEach(([x, y, r]) => { g.bol(x, y, r, '#4f8a3c', '#2b5420', 2); for (let i = 0; i < 9; i++) g.bol(x + (ran(i, x) - .5) * r * 1.3, y + (ran(i, y + 3) - .5) * r * 1.3, 2, '#7fb863', null); }); },
  tomaat: g => { T.tomaat(g, 0, 6, 46); },
  erwt: g => { T.zacht(g, [[-72, 0], [-30, -26], [30, -26], [72, 0], [30, 26], [-30, 26]], '#8cc257', '#3f7a2c', 2.6); T.zacht(g, [[-56, 0], [-24, -15], [24, -15], [56, 0], [24, 15], [-24, 15]], '#dff0c0', '#3f7a2c', 1.4); [-34, -11, 12, 35].forEach(x => g.bol(x, 0, 11, '#6fae3a', '#3f7a2c', 2)); },
  aardappel: g => T.knol(g, 0, 6, 54), ui: g => T.bol(g, 0, 8, 44)
};
function plant(g, S) {
  const e = S.eten && M.ETEN[S.eten]; kader(g, () => {
    vlak(g, LUCHT); if (e) { g.ctx.fillStyle = '#fbf6ec'; g.ctx.fillRect(0, 0, 460, 330); g.vak(20, 26, 420, 278, 14, '#fff', g.K.line, 2); T.op(g, 230, 160, 1.35, () => HAP[S.eten](g)); return; }
    T.grond(g, 226); T.wortels(g, 226, 226, 88, 7); for (let i = 0; i < 16; i++) { const k = i % 2 ? 1 : -1; g.lijn([[226 + k * (6 + i * 1.5), 250 + i * 2.6], [226 + k * (16 + i * 1.6), 248 + i * 2.6]], T.WORTELD, 1.2); } T.tomatenplant(g, 226, 228, { f: .92 });
    if (!S.vraag && !S.deel && !S.tik) [['bloem', 306, 40, 240, 54], ['vrucht', 372, 176, 304, 156], ['blad', 66, 74, 158, 100], ['stengel', 330, 214, 232, 196], ['wortels', 92, 290, 200, 270]].forEach(a => label(g, ...a)); punten(g, M.PLANT, S);
  }, () => { if (S.vraag) return; if (e) return balk(g, `${hoofd(e.n)}: ${e.w === 'knol' || e.w === 'bol' ? `een ${e.w}` : `de ${e.w}`}`.replace('de blad', 'het blad').replace('de zaad', 'het zaad'), e.zin); S.deel ? balk(g, hoofd(M.PLANT[S.deel].n), M.PLANT[S.deel].doet) : balk(g, 'Een zaadplant', S.tik ? 'Tik op een punt.' : 'Elk deel heeft een eigen taak.'); });
}

/* ---------- bestuiving door insecten of wind ---------- */
function bestuif(g, S) {
  const o = { ...M.INSECTBLOEM, ...S.bloem }, via = S.via || 'insect', t = tijd(g, S, 5.4), n = M.past(o, via), A = [104, 186], B = [344, 186], s = 1.3, pa = T.plek(...A, o, s), pb = T.plek(...B, o, s), land = M.komtInsect(o), stil = S.vraag; kader(g, () => {
    vlak(g, LUCHT); T.grond(g, 292); [A, B].forEach(([x, y], i) => { g.lijn(rond([[x, 294], [x + 4, 244], [x, y]]), KD, 5); T.blad(g, x + 3, 262, 44, 11, i ? -.45 : Math.PI + .45); T.bloem(g, x, y, o, { s, t }); });
    if (stil) return;
    if (via === 'insect') {
      const u = t % 9, halen = land && o.stuif === 'plak' ? (o.meel === 'binnen' ? 6 : 2) : land && o.meel === 'binnen' ? 1 : 0, zit = land ? 1 : 0, P = land ? [[-40, 60], [40, 70], [pa.meel[0], A[1] - 78]] : [[-40, 60], [90, 44], [230, 40]], Q = land ? [[pa.meel[0], A[1] - 78], [224, 66], [B[0], B[1] - 84]] : [[230, 40], [360, 44], [500, 60]], R = [[B[0], B[1] - 84], [410, 60], [510, 40]];
      const rust = land ? Math.sin(u * 9) * 2 : 0, [x, y] = u < 2 ? maat(rond(P))(F(u, 0, 2)) : land && u < 3.6 ? [P[2][0] + rust, P[2][1]] : u < 5.6 ? maat(rond(Q))(land ? F(u, 3.6, 5.6) : F(u, 2, 4.6)) : land ? u < 7.2 ? [R[0][0] + rust, R[0][1]] : maat(rond(R))(F(u, 7.2, 9)) : [510, 60];
      const mee = u > 2.8 ? halen : 0, af = u > 6.4 && o.meel === 'binnen' ? Math.ceil(halen / 2) : 0; for (let i = 0; i < af; i++) T.korrel(g, pb.stempel[0] - 9 + i * 8, pb.stempel[1] - 14 - (i % 2) * 3, 4); T.bij(g, x, y, t, 1, mee - af); void zit;
    } else {
      [40, 96, 150].forEach((y, i) => { const x = ((t * 70 + i * 170) % 620) - 100; g.lijn(rond([[x, y], [x + 34, y - 5], [x + 70, y]]), '#8fb0cf', 3); }); const veel = (o.stuif === 'licht' ? 34 : 3) * (o.meel === 'buiten' ? 1 : .35), N = Math.round(veel), vang = o.stuif === 'licht' ? (o.meel === 'buiten' ? 4 : 1) : 0;
      for (let i = 0; i < N; i++) { const u = (t / 7 + ran(i, 5)) % 1, zwaar = o.stuif !== 'licht'; const x = pa.meel[0] + u * (zwaar ? 60 : 420), y = meng(pa.meel[1], zwaar ? 288 : 30 + ran(i, 7) * 220, Math.min(1, u * (zwaar ? 1 : 1.7))) + Math.sin(u * 14 + i) * 7; if (x < 470) doorzicht(g, Math.min(1, u * 9, (1 - u) * 9), () => T.korrel(g, x, y, zwaar ? 4.6 : 3)); }
      if (t > 3) for (let i = 0; i < vang; i++) T.korrel(g, pb.stempel[0] - 12 + i * 9, pb.stempel[1] - 6 + (i % 2) * 7, 3);
    }
  }, () => { if (S.vraag) return; const wie = via === 'insect' ? 'insecten' : 'wind'; balk(g, S.vast ? (via === 'insect' ? 'Bestuiving door insecten' : 'Bestuiving door de wind') : `Past bij ${wie}: ${n} van de 4`, S.vast ? (via === 'insect' ? 'Kleur, geur en nectar lokken insecten. Plakkerig stuifmeel gaat mee.' : 'Heel veel licht stuifmeel. Een klein deel komt op een stempel terecht.') : via === 'insect' ? !land ? 'Er landt geen insect: geen kleur, geen geur, geen nectar.' : o.meel === 'buiten' ? 'Het insect komt wel, maar raakt de meeldraden en stempel niet goed.' : o.stuif === 'licht' ? 'Het insect komt, maar dit stuifmeel plakt slecht.' : 'Er gaat stuifmeel mee naar de andere bloem.' : o.stuif === 'plak' ? 'Dit stuifmeel is te plakkerig. Het waait niet weg.' : o.meel === 'binnen' ? 'De meeldraden zitten binnen in de bloem. De wind kan er slecht bij.' : 'Het stuifmeel waait ver weg. Een klein deel komt op een stempel.'); });
}

/* ---------- zelfbestuiving en kruisbestuiving ---------- */
function kruis(g, S) {
  const zelf = S.hoe === 'zelf', t = tijd(g, S, 2), o = M.INSECTBLOEM; kader(g, () => {
    vlak(g, LUCHT); T.grond(g, 292); const X = [116, 344]; X.forEach((x, i) => { g.lijn(rond([[x, 294], [x + 4, 250], [x, 196]]), KD, 6); T.blad(g, x + 3, 260, 46, 12, i ? -.45 : Math.PI + .45); T.bloem(g, x, 196, { ...o, lok: 'nee' }, { s: 1.45, t, kleur: i ? '#f2c14a' : ROOS, rand: i ? '#9a6a08' : undefined }); }); if (S.vraag) return;
    const van = [130, 138], naar = zelf ? [116, 122] : [344, 122], W = rond(zelf ? [van, [152, 82], [130, 70], naar] : [van, [180, 62], [280, 48], naar]), u = (t % 4) / 3, m = maat(W); g.lijn(W, '#8a6a08', 2, [4, 6]); if (u <= 1) T.korrel(g, ...m(F(u, 0, 1)), 7); else T.korrel(g, ...naar, 7);
    label(g, 'plant 1', 116, 318); label(g, 'plant 2', 344, 318);
  }, () => S.vraag || (zelf ? balk(g, 'Zelfbestuiving', 'Stuifmeel komt op een stempel van dezelfde plant.') : balk(g, 'Kruisbestuiving', 'Stuifmeel komt op een stempel van een andere plant van dezelfde soort.')));
}

/* ---------- zaden op reis ---------- */
const hond = (g, x, y, t, klit) => T.op(g, x, y, 1, () => { [[-34, 0], [-22, 1], [20, 1], [32, 0]].forEach(([d, f], i) => g.lijn([[d, 0], [d + Math.sin(t * 8 + i * 2.2) * 8, 34]], '#8f5a2c', 8)); g.lijn(rond([[-42, -14], [-62, -30], [-66, -44]]), '#8f5a2c', 8); ovaal(g, 0, -10, 46, 21, '#b87b42', '#5f3a18', 2); ovaal(g, 50, -34, 20, 16, '#b87b42', '#5f3a18', 2); ovaal(g, 66, -29, 11, 8, '#d19a63', '#5f3a18', 1.6); g.bol(75, -31, 3.4, INK, null); T.blad(g, 42, -46, 26, 9, 1.9, '#8f5a2c', '#5f3a18', false); g.bol(54, -39, 2.6, INK, null); if (klit) klitje(g, -8, -26, 9); });
const klitje = (g, x, y, r) => { for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, u = [x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5]; g.lijn([[x, y], u, [u[0] + Math.cos(a + 1.5) * 3, u[1] + Math.sin(a + 1.5) * 3]], '#6d4a28', 1.5); } g.bol(x, y, r * .8, '#9a7a4a', '#5a3a18', 1.4); };
const vogel = (g, x, y, t, bes, k = 1) => T.op(g, x, y, 1, () => { T.blad(g, -12, 2, 30, 6, Math.PI, '#5a4a3a', INK, false); ovaal(g, 0, 0, 19, 12, '#8a6f56', INK, 1.8, -.15); g.bol(17, -8, 9, '#6d5844', INK, 1.6); T.vorm(g, [[25, -10], [36, -6], [25, -4]], '#f0a21e', INK, 1.3); g.bol(19, -10, 1.8, '#fff', null); T.blad(g, 0, -4, 34, 10, k ? -2 + Math.sin(t * 13) * .8 : 2.9, '#5a4a3a', INK, false); if (bes) g.bol(38, -6, 5, '#d9302f', '#7c1018', 1.4); });
const pluis = (g, x, y, h = 0, s = 1) => T.op(g, x, y, s, () => { g.lijn([[0, -20], [0, 0]], '#8a8a72', 1.4); for (let i = 0; i < 9; i++) { const a = -Math.PI * (.08 + .84 * i / 8); g.lijn([[0, -20], [Math.cos(a) * 14, -20 + Math.sin(a) * 11]], '#8d99a8', 1.3); } ovaal(g, 0, 4, 2.6, 6, '#8a5f2c', '#4d3314', 1); }, h);
const vleugel = (g, x, y, u) => { const w = Math.cos(u) * 30; T.zacht(g, [[x, y], [x + w * .5, y - 12], [x + w, y - 9], [x + w * .9, y + 1], [x + w * .4, y + 3]], '#cdb06a', '#7a5a20', 1.5); g.bol(x, y, 5, '#8a5f2c', '#4d3314', 1.4); };
function reis(g, S) {
  const k = S.soort || 'paardenbloem', R = M.REIS[k], w = S.wind ?? 5, t = tijd(g, S, k === 'spring' ? 2.5 : 3.4), eind = 40 + 400 * M.reikwijdte(k, w), G = 286; kader(g, () => {
    vlak(g, LUCHT); if (k === 'kokos') { vlak(g, '#5ba7d3', 0, 236, 460, 94); vlak(g, '#ecd9a4', 0, 232, 92, 98); T.vorm(g, [[92, 232], [130, 300], [130, 330], [92, 330]], '#ecd9a4', null); T.vorm(g, [[470, 236], [410, 262], [392, 330], [470, 330]], '#ecd9a4', '#c9ae6c', 1.5); } else { T.grond(g, G); }
    if (['paardenbloem', 'esdoorn'].includes(k) && w > 0 && !S.vraag) for (let i = 0; i < 1 + Math.ceil(w / 3); i++) { const x = ((t * (20 + w * 18) + i * 160) % 640) - 100, y = 30 + i * 34; g.lijn(rond([[x, y], [x + 34, y - 5], [x + 70, y]]), '#8fb0cf', 2.6); }
    if (k === 'paardenbloem') { g.lijn(rond([[52, G], [48, 230], [54, 180]]), KD, 4); [-.3, -2.8].forEach(a => T.blad(g, 52, G, 42, 9, a)); for (let i = 0; i < 9; i++) pluis(g, 54, 180, i / 9 * TAU, .8); g.bol(54, 180, 5, '#c9b77a', '#7a5a20', 1.4); if (S.vraag) return; for (let i = 0; i < 6; i++) { const f = ((t + i * 1.15) % 7) / 6, m = .55 + ran(i, 2) * .45; if (f > 1) { pluis(g, meng(58, eind, m), G - 4); continue; } pluis(g, meng(58, eind, m * f), meng(168, G - 4, f * f) - Math.sin(f * Math.PI) * (4 + w * 9) * m, Math.sin(t * 2 + i) * .2 + w * .02); } }
    if (k === 'esdoorn') { T.boom(g, 52, G + 2, 1.3); if (S.vraag) return vleugel(g, 110, 160, .3); for (let i = 0; i < 4; i++) { const f = ((t + i * 1.4) % 5.6) / 4.6, m = .6 + ran(i, 4) * .4; vleugel(g, meng(64, eind, m * Math.min(1, f)), meng(130, G - 3, Math.min(1, f)), f < 1 ? t * 15 + i : .3); } }
    if (k === 'klit') { g.lijn(rond([[96, G], [92, 236], [100, 190]]), KD, 5); T.blad(g, 95, 270, 50, 17, Math.PI + .3); T.blad(g, 95, 262, 46, 15, -.4); const u = t % 8, x = meng(-90, 540, u / 7.4), mee = u > 2.2 && u < 5.8; [[100, 184], [86, 200]].forEach(p => klitje(g, ...p, 9)); if (S.vraag || !(u > 2.2)) klitje(g, 116, 200, 9); if (S.vraag) return; hond(g, x, G - 34, t, mee); if (u >= 5.8) klitje(g, eind, meng(G - 60, G - 6, F(u, 5.8, 6.3)), 9); }
    if (k === 'bes') { T.boom(g, 70, G + 2, 1.15); [[40, 140], [62, 116], [92, 136], [104, 160], [66, 160]].forEach(([x, y]) => [[0, 0], [8, 5], [-7, 6], [1, 10]].forEach(([a, b]) => g.bol(x + a, y + b, 5, '#d9302f', '#7c1018', 1.2))); if (S.vraag) return; const u = t % 9, P = rond([[126, 124], [220, 66], [320, 74], [480, 40]]), x = u < 2 ? [meng(300, 118, F(u, 0, 1.6)), meng(30, 128, F(u, 0, 1.6))] : u < 3 ? [118, 128] : maat(P)(klem((u - 3) / 4)); T.op(g, x[0], x[1], 1, () => { g.ctx.scale(u < 2 ? -1 : u < 3 ? -1 : 1, 1); vogel(g, 0, 0, t, u > 1.8 && u < 3); }); const v = F(u, 5.6, 6.6); if (u > 5.6) { const y = meng(88, G - 4, v); ovaal(g, eind, y, 8, v < 1 ? 7 : 4, '#f3f1e6', '#8d8a76', 1.4); [-3, 3].forEach(d => g.bol(eind + d, y, 2, '#6d4a28', null)); } }
    if (k === 'spring') { g.lijn(rond([[96, G], [92, 220], [98, 150]]), KD, 6); [[240, Math.PI + .4], [216, -.4], [184, Math.PI + .5]].forEach(([y, a]) => T.blad(g, 94, y, 48, 12, a)); g.lijn([[98, 158], [120, 172]], KD, 2.6); const u = t % 6, open = !S.vraag && u > 1.4; if (!open) { const tril = S.vraag ? 0 : Math.sin(t * 40) * F(u, .8, 1.4) * 1.6; T.zacht(g, [[120 + tril, 172], [132 + tril, 184], [130 + tril, 210], [120 + tril, 222], [111 + tril, 206], [111 + tril, 184]], '#8cc257', KD, 2); return; } [-1, 1].forEach(q => g.lijn(rond([[120, 172], [120 + q * 16, 178], [120 + q * 20, 194], [120 + q * 10, 198]]), KD, 5)); for (let i = 0; i < 8; i++) { const f = klem((u - 1.4) / (1 + ran(i) * .5)), v = (i % 2 ? 1 : -.32) * (.35 + ran(i, 3) * .65); g.bol(meng(120, 120 + (eind - 40) * v, f), 190 - Math.sin(f * Math.PI * .82) * (60 + ran(i, 6) * 50) + (G - 194) * f * f, 4.5, '#4d3314', '#1f1408', 1); } }
    if (k === 'kokos') { g.lijn(rond([[40, 240], [46, 190], [66, 130], [80, 104]]), '#7a5a34', 11); [-2.9, -2.3, -1.4, -.6, .1].forEach(a => T.blad(g, 80, 102, 70, 12, a, '#5f9e4a', KD)); g.bol(74, 114, 8, '#7a4f24', INK, 1.5); if (S.vraag) return g.bol(90, 112, 9, '#7a4f24', INK, 1.5); const u = t % 11, val = F(u, .6, 1.6) ** 2, f = F(u, 2.4, 9.6), x = u < 2.4 ? meng(90, 110, val) : meng(110, eind + 8, f), y = u < 1.6 ? meng(112, 240, val) : f >= 1 ? 258 : 242 + Math.sin(t * 2.4) * 4; g.bol(x, y, 10, '#7a4f24', INK, 1.6); for (let i = 0; i < 6; i++) { const q = ((i * 90 + t * 16) % 380) + 90; if (q < 400) g.lijn(rond([[q, 262 + (i % 3) * 20], [q + 12, 257 + (i % 3) * 20], [q + 24, 262 + (i % 3) * 20]]), '#d6ecf8', 2.4); } }
  }, () => S.vraag || balk(g, `${hoofd(R.n)}: ${M.WIJZE[R.wijze]}`, R.zin));
}

/* ---------- het zaad van binnen ---------- */
export const ZAAD = { huid: { n: 'zaadhuid', p: [104, 172], doet: 'Beschermt het zaad tegen uitdrogen en beschadigen.' }, kiem: { n: 'kiempje', p: [318, 96], doet: 'Hieruit groeit de nieuwe plant: worteltje, stengeltje en eerste blaadjes.' }, voorraad: { n: 'reservestoffen', p: [214, 190], doet: 'Zetmeel, eiwitten en vetten. Het kiempje leeft hiervan tot het zelf suiker maakt.' } };
export const raakZaad = raak(ZAAD);
function zaad(g, S) {
  kader(g, () => {
    vlak(g, '#fbf6ec'); const B = [[92, 170], [112, 96], [190, 58], [290, 60], [366, 104], [384, 178], [344, 240], [282, 232], [226, 254], [150, 252]]; T.zacht(g, B, '#a8622f', '#5a3012', 3); T.op(g, 236, 162, .91, () => T.zacht(g, B.map(([x, y]) => [x - 236, y - 162]), '#f4e6bf', '#c9a868', 2)); for (let i = 0; i < 26; i++) { const x = 128 + ran(i) * 200, y = 112 + ran(i, 2) * 116; if (Math.hypot((x - 226) / 118, (y - 164) / 72) < 1) ovaal(g, x, y, 5, 3.6, '#fff9e6', '#cbb27a', 1); }
    g.lijn(rond([[352, 150], [346, 116], [318, 98], [286, 100]]), '#8a9a3c', 19); g.lijn(rond([[352, 150], [346, 116], [318, 98], [286, 100]]), '#e6edb0', 15); T.blad(g, 292, 100, 46, 14, Math.PI - .25, '#d3e08a', '#8a9a3c'); T.blad(g, 292, 102, 40, 12, Math.PI - .75, '#d3e08a', '#8a9a3c'); if (!S.vraag && !S.deel && !S.tik) { label(g, 'zaadhuid', 48, 116, 98, 146); label(g, 'reservestoffen', 210, 300, 214, 206); label(g, 'kiempje', 398, 66, 338, 104); } punten(g, ZAAD, S);
  }, () => S.vraag || (S.deel ? balk(g, hoofd(ZAAD[S.deel].n), ZAAD[S.deel].doet) : balk(g, 'Een bruine boon, opengemaakt', S.tik ? 'Tik op een punt.' : 'Elk zaad heeft een zaadhuid, een kiempje en reservestoffen.')));
}

/* ---------- kiemen ---------- */
export const kiemZin = (S, dag) => { const s = M.kiemStop(S), f = M.groei(S, dag); return s === 'geen water' ? 'Zonder water gebeurt er niets. Het zaad blijft in rust.' : s === 'geen zuurstof' ? 'Het zaad ligt onder water. Er komt te weinig zuurstof bij. Het gaat rotten.' : s === 'te koud' ? 'Het is te koud. Het zaad zwelt op, maar kiemt niet.' : s === 'te warm' ? 'Het is te warm. Het kiempje gaat dood.' : f < .06 ? 'Het zaad neemt water op en zwelt.' : f < .3 ? 'Eerst komt het worteltje naar buiten.' : f < .7 ? 'Het stengeltje groeit omhoog, gebogen als een haak.' : S.licht === false ? 'In het donker wordt de plant lang, slap en bleek. Zonder licht maakt hij geen bladgroen.' : 'De plant is groen. Hij maakt nu zelf suiker met licht.'; };
function kiem(g, S) {
  const dag = S.vraag ? 0 : S.dag ?? (S.stil || g.RM ? 14 : Math.min(14, g.t * 1.3)), T0 = S.T ?? 20, f = M.groei(S, dag), donker = S.licht === false, nat = S.water === 'nat', droog = S.water === 'droog'; kader(g, () => {
    vlak(g, donker ? '#56637a' : LUCHT); if (!donker) T.zon(g, 412, 42, 18); T.grond(g, 190); if (droog) { vlak(g, 'rgba(236,205,150,.45)', 0, 191, 460, 140); [60, 150, 310, 400].forEach((x, i) => g.lijn([[x, 192], [x + 6, 206], [x - 2 + i, 220]], T.AARDED, 2)); } else { vlak(g, nat ? 'rgba(70,130,190,.5)' : 'rgba(70,45,20,.2)', 0, nat ? 164 : 191, 460, nat ? 166 : 140); if (nat) g.lijn(rond([[0, 164], [115, 161], [230, 165], [345, 161], [460, 164]]), '#2f6fae', 2); for (let i = 0; i < (nat ? 26 : 13); i++) { const x = ran(i, 6) * 450 + 5, y = 204 + ran(i, 8) * 116; if (Math.abs(x - 230) > 30) ovaal(g, x, y, 3, 4.4, '#79bce8', '#2f6fae', 1); } }
    const dood = M.kiemStop(S) === 'te warm' && dag > 3; T.boon(g, 230, 238, f, { dak: 190, bleek: donker, zwel: M.zwel(S, dag) }); if (dood || (nat && dag > 5)) for (let i = 0; i < 7; i++) g.bol(216 + i * 5, 232 + (i * 7) % 14, 2.4, '#5d6b52', null);
    /* thermometer en dagen */ g.vak(20, 30, 18, 104, 9, '#fff', INK, 2); const h = 84 * klem(T0 / 45); g.vak(25, 122 - h, 8, h + 4, 3, '#d9302f', null); g.bol(29, 138, 13, '#d9302f', INK, 2); g.tekst(`${Math.round(T0)} °C`, 48, 142, { grootte: 15, achter: true }); if (!S.vraag) g.tekst(`dag ${Math.floor(dag)}`, 48, 48, { grootte: 18, achter: true }); if (!S.vraag && f > .2 && f < .5) label(g, 'worteltje', 340, 290, 238, 270);
  }, () => { if (S.vraag) return; const s = M.kiemStop(S); balk(g, s ? `Kiemt niet: ${s}` : f < .06 ? 'Het zaad zwelt' : f < .7 ? 'Het zaad kiemt' : 'Een kiemplant', kiemZin(S, dag)); });
}

/* ---------- groeien naar het licht: kiemplant van haver, met cellen van dichtbij ---------- */
function licht(g, S) {
  const uur = S.vraag ? 0 : S.uur ?? (S.stil || g.RM ? 24 : Math.min(24, g.t * 3)), van = S.van || 'rechts', kap = S.kap || 'geen', o = { van, kap }, a = M.buiging(o, uur), [cl, cr] = M.celLengte(o, uur), aan = van !== 'donker'; kader(g, () => {
    vlak(g, aan ? '#fdf8e4' : '#cfd6e2'); const LP = { links: [32, 92, 0], rechts: [268, 92, Math.PI], boven: [150, 26, Math.PI / 2] }[van]; if (LP) { const c = g.ctx, [x, y, h] = LP; c.save(); c.translate(x, y); c.rotate(h); c.beginPath(); c.moveTo(8, -14); c.lineTo(van === 'boven' ? 200 : 170, -80); c.lineTo(van === 'boven' ? 200 : 170, 80); c.lineTo(8, 14); c.closePath(); c.fillStyle = 'rgba(255,214,80,.32)'; c.fill(); T.vorm(g, [[-18, -8], [4, -18], [4, 18], [-18, 8]], '#5b6b84', INK, 2); g.bol(6, 0, 10, '#ffd84a', '#c99a06', 1.6); c.restore(); }
    /* pot */ T.vorm(g, [[100, 246], [200, 246], [188, 322], [112, 322]], '#c66a3c', '#7a3512', 2.4); g.vak(94, 236, 112, 18, 4, '#d67a4a', '#7a3512', 2.4); ovaal(g, 150, 238, 48, 5, T.AARDE, T.AARDED, 1.6);
    const P = [[150, 238]], n = 40, L = 118 + uur * 1.4; let x = 150, y = 238; for (let i = 0; i < n; i++) { const h = -Math.PI / 2 + a * Math.PI / 180 * F(i / n, .3, .88); x += Math.cos(h) * L / n; y += Math.sin(h) * L / n; P.push([x, y]); } g.lijn(P, KD, 17); g.lijn(P, KL, 13);
    const kp = (i, j) => { g.lijn(P.slice(i, j), INK, 21); g.lijn(P.slice(i, j), '#4d5668', 17); }; if (kap === 'top') kp(33, 41); if (kap === 'voet') kp(3, 20);
    /* cellen */ g.vak(306, 26, 144, 278, 10, '#fff', g.K.line, 2); if (S.vraag) { g.tekst('?', 378, 180, { uitlijn: 'center', grootte: 44, kleur: g.K.soft }); return; } g.tekst('cellen van dichtbij', 378, 46, { uitlijn: 'center', grootte: 14 }); [[cl, 326, 'links'], [cr, 380, 'rechts']].forEach(([l, X, naam]) => { const h = 20 * l; for (let i = 0; i < 4; i++) { g.vak(X, 274 - (i + 1) * h, 50, h - 1.5, 5, '#d9ecb8', KD, 2); g.bol(X + 25, 274 - (i + .5) * h, 4, '#8a5a9e', null); } g.tekst(naam, X + 25, 294, { uitlijn: 'center', grootte: 14 }); });
    if (S.uur === undefined || S.klok) g.tekst(`na ${Math.floor(uur)} uur`, 14, 26, { grootte: 15, achter: true });
  }, () => { if (S.vraag) return; const kant = van === 'links' ? 'rechts' : 'links'; Math.abs(a) > 4 ? balk(g, 'De stengel buigt naar het licht', `De cellen aan de schaduwkant (${kant}) strekken meer. Die kant wordt langer.`) : kap === 'top' && ['links', 'rechts'].includes(van) ? balk(g, 'De stengel groeit recht omhoog', 'De top zit in het donker en merkt niet van welke kant het licht komt.') : balk(g, 'De stengel groeit recht omhoog', van === 'donker' ? 'Zonder licht groeit hij recht omhoog. Dat komt door de zwaartekracht.' : 'De cellen aan beide kanten strekken evenveel.'); });
}

/* ---------- groeien en zwaartekracht ---------- */
const STAND0 = { recht: 90, zij: 0, kop: -90 };
function zwaarte(g, S) {
  const uur = S.vraag ? 0 : S.uur ?? (S.stil || g.RM ? 48 : Math.min(48, g.t * 6)), s = STAND0[S.kant || 'zij'], f = uur / 48; kader(g, () => {
    vlak(g, LUCHT); T.grond(g, 62); const groei = (start, doel, L, kl, rand, d) => { const P = [[230, 196]]; let [x, y] = P[0]; const n = 48, tot = S.vraag ? Math.ceil(52 * n / L) : Math.ceil(n * (.12 + .88 * f)); for (let i = 0; i < tot; i++) { const h = M.zwaarte(start, doel, S.vraag ? 0 : i * 1.5) * Math.PI / 180; x += Math.cos(h) * L / n; y += Math.sin(h) * L / n; P.push([x, y]); } g.lijn(P, rand, d + 3); g.lijn(P, kl, d); return P.at(-1); };
    groei(s, 90, 128, T.WORTEL, T.WORTELD, 6); const e = groei(s + 180, 270, S.kant === 'kop' ? 196 : 168, KL, KD, 7); T.blad(g, ...e, 20, 7, -Math.PI / 2 - .4, KG, KD); T.blad(g, ...e, 20, 7, -Math.PI / 2 + .4, KG, KD); ovaal(g, 230, 196, 27, 18, '#a8622f', '#5a3012', 2.4, s * Math.PI / 180); g.pijl(394, 214, 394, 282, INK, 4); g.tekst('zwaartekracht', 394, 304, { uitlijn: 'center', grootte: 14, achter: true }); if (!S.vraag) g.tekst(`na ${Math.floor(uur)} uur`, 14, 30, { grootte: 15, achter: true });
  }, () => S.vraag || balk(g, 'Wortel naar beneden, stengel omhoog', 'Het maakt niet uit hoe het zaad ligt. De plant reageert op de zwaartekracht.'));
}

/* ---------- levenscyclus ---------- */
const RING = [['zaad', 'Een zaad kan lang in rust blijven.'], ['kiemplant', 'Het zaad kiemt: eerst een worteltje, dan een stengel.'], ['volwassen plant', 'De plant groeit en maakt suiker met licht.'], ['bloem', 'De plant bloeit. Meeldraden maken stuifmeel.'], ['bestuiving en bevruchting', 'Stuifmeel komt op de stempel. Daarna smelten de kernen samen.'], ['vrucht met zaden', 'Het vruchtbeginsel wordt een vrucht, de zaadbeginsels worden zaden.']];
function kring(g, S) {
  const nu = S.nu ?? Math.floor(tijd(g, S, 0) / 2.6) % 6; kader(g, () => {
    vlak(g, '#fbfaf4'); const p = i => { const a = -Math.PI / 2 + i / 6 * TAU; return [230 + Math.cos(a) * 160, 165 + Math.sin(a) * 114]; };
    for (let i = 0; i < 6; i++) { const a = p(i), b = p((i + 1) % 6), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; g.pijl(a[0] + u[0] * 44, a[1] + u[1] * 43, b[0] - u[0] * 44, b[1] - u[1] * 43, '#8fa3bd', 3.5); }
    for (let i = 0; i < 6; i++) { const [x, y] = p(i), aan = !S.vraag && i === nu; g.bol(x, y, 40, aan ? '#fff3cf' : '#fff', aan ? '#c99a06' : g.K.line, aan ? 4 : 2); if (S.verberg === i) { g.tekst('?', x, y + 14, { uitlijn: 'center', grootte: 40, kleur: g.K.soft }); continue; }
      if (i === 0) [[-12, 4], [8, -8], [10, 12]].forEach(([a, b]) => { ovaal(g, x + a, y + b, 11, 8, '#ecd6a0', '#8a6a20', 1.6, a / 20); });
      if (i === 1) { g.lijn([[x, y + 22], [x, y - 6]], KD, 4); g.lijn(rond([[x, y + 20], [x + 3, y + 28], [x - 2, y + 36]]), T.WORTELD, 2.6); T.blad(g, x, y - 6, 28, 8, -.35); T.blad(g, x, y - 6, 28, 8, Math.PI + .35); }
      if (i === 2) T.op(g, x, y + 36, .4, () => T.tomatenplant(g, 0, 0, { bloei: false, vrucht: false }));
      if (i === 3) { for (let k = 0; k < 6; k++) T.blad(g, x, y, 32, 10, k / 6 * TAU, '#ffe04d', '#a87f00', false); g.bol(x, y, 9, '#e79a14', '#8a5a00', 1.6); }
      if (i === 4) { for (let k = 0; k < 6; k++) T.blad(g, x - 8, y + 10, 26, 8, k / 6 * TAU, '#ffe04d', '#a87f00', false); g.bol(x - 8, y + 10, 7, '#e79a14', '#8a5a00', 1.4); T.op(g, x + 12, y - 14, .8, () => T.bij(g, 0, 0, g.t, -1, 4)); }
      if (i === 5) { T.tomaat(g, x, y + 3, 27); ovaal(g, x, y + 5, 18, 17, '#f5a08c', null); [[-8, 0], [8, 0], [-7, 12], [7, 12]].forEach(([a, b]) => ovaal(g, x + a, y + b, 4, 5.4, '#f0d9a0', '#8a6a20', 1.2)); } }
  }, () => S.vraag || balk(g, `${nu + 1}. ${hoofd(RING[nu][0])}`, RING[nu][1]));
}
export { RING };

/* ---------- nakomelingen: uit zaad of uit een stek ---------- */
const KLEUR = ['#e05a8c', '#ea86a8', '#f2b0a6', '#f6cf8c', '#f6e04e'];
function kroost(g, S) {
  const stek = S.hoe === 'stek', N = M.nakomelingen(S.hoe, S.r || 1), t = tijd(g, S, 9); kader(g, () => {
    vlak(g, LUCHT); vlak(g, T.AARDE, 0, 126, 460, 18); vlak(g, T.AARDE, 0, 306, 460, 26); (stek ? [[230, 0]] : [[160, 0], [300, 4]]).forEach(([x, k]) => T.steelbloem(g, x, 128, 84, KLEUR[k], { r: 20 })); g.tekst(stek ? 'ouder' : 'ouders', 16, 32, { grootte: 15 }); if (!stek) g.tekst('×', 230, 92, { uitlijn: 'center', grootte: 30 }); g.pijl(230, 148, 230, 172, '#5b6b84', 4); g.tekst(stek ? 'stekken' : 'bevruchting: zaden', 246, 166, { grootte: 14 });
    if (S.vraag) return g.tekst('?', 230, 270, { uitlijn: 'center', grootte: 54, kleur: g.K.soft }); N.forEach((q, i) => { const f = F(t, .4 + i * .22, 1.6 + i * .22); if (f > .02) T.steelbloem(g, 36 + i * 55.5, 308, 88 * q.h * f, KLEUR[q.kleur], { r: 17 * f }); });
  }, () => S.vraag || (stek ? balk(g, 'Ongeslachtelijk: allemaal gelijk', 'Elke nieuwe plant heeft dezelfde erfelijke aanleg als de ouder.') : balk(g, 'Geslachtelijk: allemaal anders', 'Elke nieuwe plant krijgt een eigen mix van beide ouders.')));
}

/* ---------- overwinteren ---------- */
function winter(g, S) {
  const k = S.plant || 'klaproos', sz = S.sz || 'winter', i = M.SEIZOEN.indexOf(sz), koud = sz === 'winter', G = 206, W = M.WINTER[k], t = tijd(g, S, 2); kader(g, () => {
    vlak(g, ['#e3f3fb', '#d6effc', '#f3ecdc', '#dfe7ef'][i]); if (!koud) T.zon(g, 414, 40, [16, 20, 14][i]); T.grond(g, G); if (koud) { vlak(g, '#fff', 0, G - 8, 460, 12); for (let q = 0; q < 26; q++) { const y = (ran(q) * 210 + t * 22) % 200; g.bol(ran(q, 3) * 460 + Math.sin(t + q) * 6, y, 2.8, '#fff', '#b9c8d8', .8); } }
    const x = 230; if (k === 'klaproos') { const zaden = n => { for (let q = 0; q < n; q++) g.bol(130 + ran(q, 5) * 200, G + 14 + ran(q, 6) * 16, 3.2, '#3a3026', '#fff', .8); }; if (i === 0) { [170, 250, 300].forEach(a => { g.lijn([[a, G], [a, G - 22]], KD, 3); T.blad(g, a, G - 22, 22, 6, -.4); T.blad(g, a, G - 22, 22, 6, Math.PI + .4); T.wortels(g, a, G, 18, 3); }); } if (i === 1) [170, 250, 300].forEach((a, q) => { T.wortels(g, a, G, 34, 4); T.steelbloem(g, a, G, 118 + q * 9, '#e2483d', { r: 25 }); g.bol(a, G - 118 - q * 9, 8, '#3a3026', null); }); if (i === 2) { [170, 250, 300].forEach((a, q) => { g.lijn([[a, G], [a + 3, G - 104 - q * 8]], '#a5894c', 4); ovaal(g, a + 3, G - 112 - q * 8, 11, 14, '#c9a868', '#6d4a28', 2); g.vak(a - 9, G - 130 - q * 8, 24, 6, 3, '#a5894c', '#6d4a28', 1.4); for (let z = 0; z < 4; z++) { const f = (t * .5 + z / 4) % 1; g.bol(a + 14 + f * 30, G - 122 - q * 8 + f * f * 120, 2.6, '#3a3026', null); } }); zaden(8); } if (koud) zaden(18); }
    if (k === 'tulp') { if (i === 0) T.tulp(g, x, G, 120, 1); if (i !== 1) T.wortels(g, x, G + 62, 34, 6); if (i === 1) g.lijn(rond([[x - 50, G - 2], [x, G - 7], [x + 50, G - 2]]), '#a5894c', 6); if (i === 0) g.lijn([[x, G + 20], [x, G]], KL, 8); T.bol(g, x, G + 44, 27, { vol: i === 0 ? .2 : 1, spruit: koud ? .6 : 0 }); }
    if (k === 'rabarber') { const kroon = G + 6; if (koud) g.bol(x, kroon - 2, 9, '#d6566d', '#7c1a30', 1.6); else { const n = i === 0 ? .55 : 1; [-2.55, -.6, -2.1, -1.05, -1.57].forEach((a, q) => { const L = 96 * n * (1 - .08 * (q % 2)), e = [x + Math.cos(a) * L, kroon + Math.sin(a) * L]; const b = i === 2; g.lijn([[x, kroon], b ? [e[0], e[1] + 46] : e], b ? '#a5794c' : '#c83c54', 7); T.blad(g, e[0], e[1] + (b ? 46 : 0), 54 * n, 22 * n, a + (b ? .7 : 0), b ? '#c0a050' : KG, b ? '#7a5f28' : KD); }); } [-.5, .1, .62].forEach((a, q) => T.op(g, x + a * 22, G + 10, 1, () => T.zacht(g, [[-11, 0], [11, 0], [8, 44], [2, 92 - q * 9], [-7, 46]], '#e0b06a', '#7a5020', 2), -a * .6)); }
    if (k === 'beuk' || k === 'den') { T.wortels(g, x, G, 70, 7, '#b98a52'); T.boom(g, x, G + 2, 1.06, k === 'den' ? { den: true } : { blad: [.55, 1, .8, 0][i], kleur: i === 2 ? '#d9902f' : KG }); if (k === 'beuk' && i === 2) for (let q = 0; q < 9; q++) { const f = (t * .25 + ran(q)) % 1; T.blad(g, 160 + ran(q, 4) * 140 + Math.sin(f * 9) * 9, 90 + f * 112, 13, 4, f * 6, '#d9902f', '#7a4a10', false); } if (k === 'den' && koud) [[-30, -84], [-22, -118], [0, -152]].forEach(([a, b]) => g.lijn([[x + a * 1.06, G + 2 + (b + 16) * 1.06], [x, G + 2 + b * 1.06], [x - a * 1.06, G + 2 + (b + 16) * 1.06]], '#fff', 6)); }
    if (!S.vraag) g.tekst(sz, 16, 32, { grootte: 19, achter: true });
  }, () => S.vraag || (koud ? balk(g, `${hoofd(W.n)}: ${W.hoe}`, W.zin) : balk(g, `${hoofd(W.n)} in de ${sz}`, 'Kijk ook wat er onder de grond zit.')));
}

/* ---------- havo: zelfde genotype, ander milieu ---------- */
function milieu(g, S) {
  const l = S.licht ?? 3, w = S.water ?? 8, A = M.stekLengte(9, 9), B = M.stekLengte(l, w), t = tijd(g, S, 9), f = S.vraag ? 1 : S.door ? 1 : F(t, .2, 2.4); kader(g, () => {
    vlak(g, LUCHT); [[130, A, 9, 9, 'stek 1'], [330, B, l, w, 'stek 2']].forEach(([x, h, li, wa, naam], i) => { g.ctx.save(); g.ctx.globalAlpha *= .1 + li * .06; T.vorm(g, [[x - 14, 20], [x + 14, 20], [x + 84, 262], [x - 84, 262]], '#ffd84a', null); g.ctx.restore(); g.vak(x - 24, 8, 48, 15, 6, '#5b6b84', INK, 2); T.vorm(g, [[x - 42, 258], [x + 42, 258], [x + 32, 316], [x - 32, 316]], '#c66a3c', '#7a3512', 2.2); ovaal(g, x, 259, 41, 5, wa < 3 ? '#cfae7e' : T.AARDE, T.AARDED, 1.5); const q = h * 3.7 * f, verberg = S.vraag && i; if (!verberg) { const kl = li < 3 ? '#c3cf7a' : KG; g.lijn([[x, 258], [x, 258 - q]], KD, 5); for (let k = 0; k < Math.floor(q / 24); k++) T.blad(g, x, 246 - k * 24, 36, 10, k % 2 ? -.35 + (wa < 3 ? .7 : 0) : Math.PI + .35 - (wa < 3 ? .7 : 0), kl, KD); g.tekst(`${h} cm`, x + 48, 246, { grootte: 15, achter: true }); } else g.tekst('?', x, 190, { uitlijn: 'center', grootte: 46, kleur: g.K.soft }); g.tekst(naam, x - 76, 306, { uitlijn: 'center', grootte: 15 }); });
  }, () => S.vraag || balk(g, 'Zelfde genotype, ander fenotype', 'De stekken komen van één plant. Licht en water bepalen hier het verschil.'));
}

export const SCENES = { bloem: bloemdelen, plant, bestuif, kruis, reis, zaad, kiem, licht, zwaarte, kring, kroost, winter, milieu, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
