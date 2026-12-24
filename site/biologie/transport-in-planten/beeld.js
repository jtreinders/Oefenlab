/* Transport in planten – alle beelden (canvas). */
import * as M from './model.js';
import { fmt } from '../labkern.js';
import { PROCES, proces } from '../processen.js';
import { PLANTEN, plant, doorsnede, stroom, suiker, drup, vorm, raakBlad, KW, KHOUT, KBAST, KD, KG } from './processen.js';
import { klem, F, meng, INK, ovaal, vlak, rond, doorzicht } from '../tekenhulp.js';
Object.assign(PROCES, PLANTEN);
export { raakBlad };
const mid = (g, tx, x, y, s = 14, kl) => g.tekst(tx, x, y, { uitlijn: 'center', grootte: s, kleur: kl });
const balk = (g, y, h) => g.vak(0, y, 460, h, 8, g.K.wash, null);
const kop = (g, y, a, b, kl) => { g.tekst(a, 14, y, { grootte: 17, kleur: kl }); if (b) g.tekst(b, 14, y + 24, { grootte: 14, vet: false, max: 432 }); };
const schaal = (g, x, y, s, fn) => { const c = g.ctx; c.save(); c.translate(x, y); c.scale(s, s); fn(); c.restore(); };

/* ---------- doorsnede van een blad (tikbaar) ---------- */
function blad(g, S) {
  const w = S.deel; g.kader(460, 404, () => { doorsnede(g, 1, w); if (S.vraag) { balk(g, 330, 72); return g.tekst(S.zoek ? 'Welk deel is uitgelicht?' : 'Dwarsdoorsnede van een blad', 14, 372, { grootte: 16 }); } balk(g, 318, 84); if (!w) return kop(g, 352, 'Tik op een deel van het blad.', 'De bovenkant van het blad ligt boven.'); const [n, z] = M.BLAD[w]; kop(g, 346, n[0].toUpperCase() + n.slice(1), z, '#1c5f34'); });
}

/* ---------- waterpotentiaal ---------- */
const PL = ['lucht', 'blad', 'stengel', 'wortel', 'bodem'];
const waarde = S => ({ lucht: M.psiLucht(S.rv ?? 60), ...M.PLANT, bodem: M.BODEM[S.bodem || 'nat'].psi });
function psi(g, S) {
  const v = waarde(S), K = g.K, t = S.stil ? 1 : g.t; g.kader(460, 404, () => {
    g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(0, 0, 214, 318); g.ctx.clip(); vlak(g, '#eaf4fb', 0, 0, 214, 230); vlak(g, S.bodem === 'zout' ? '#d9c7a8' : S.bodem === 'droog' ? '#c9a06e' : '#b98d5e', 0, 230, 214, 90); schaal(g, -100, 6, .92, () => plant(g, { slap: S.vraag ? 0 : S.bodem === 'zout' ? F(t, .5, 4) : 0 })); if (S.bodem === 'zout') for (let i = 0; i < 12; i++) g.vak(14 + (i * 53) % 188, 244 + (i * 29) % 64, 6, 6, 1, '#fff', '#a08a63', 1); g.ctx.restore();
    PL.forEach((p, i) => { const y = 10 + i * 64; g.vak(226, y, 228, 40, 8, ['#eaf4fb', '#dcefc6', '#e6f2d6', '#efe0c6', '#dcc19a'][i], '#9fb0c4', 1.6); g.tekst(p, 238, y + 26, { grootte: 16 }); g.tekst(S.vraag && S.verberg === p ? '?' : `${fmt(v[p], 2).replace('-', '−')} MPa`, 446, y + 26, { grootte: 16, uitlijn: 'right' }); if (i < 4) { const r = M.richting(v[PL[i + 1]], v[p]); const ya = y + 42, yb = y + 62; if (S.vraag) mid(g, '?', 340, y + 57, 15); else if (r > 0) g.pijl(340, yb, 340, ya, KW, 4); else g.pijl(340, ya, 340, yb, K.rood, 4); } });
    balk(g, 334, 68); if (S.vraag) return g.tekst('ψ = waterpotentiaal', 14, 374, { grootte: 16 }); const o = M.opname(S.bodem || 'nat'); kop(g, 360, { in: 'Water stroomt van de bodem naar de lucht', traag: 'De wortels nemen nog maar weinig water op', uit: 'De wortels verliezen water aan de bodem' }[o], { in: 'Water gaat steeds naar de laagste waterpotentiaal.', traag: 'Het verschil tussen bodem en wortel is klein.', uit: 'De bodem heeft een lagere waterpotentiaal dan de wortel.' }[o], o === 'in' ? '#1c5f34' : K.rood); });
}

/* ---------- stijghoogte in een nauw buisje ---------- */
function capillair(g, S) {
  const r = S.r || 25, h = M.stijg(r), K = g.K, Y = m => 300 - m * 90, f = S.stil || S.vraag ? 1 : F(g.t, 0, 1.6); g.kader(460, 404, () => { vlak(g, '#f7f9fc', 0, 0, 460, 318); for (let m = 0; m <= 3; m++) { g.lijn([[44, Y(m)], [450, Y(m)]], '#d5dde8', 1.4); g.tekst(`${m} m`, 38, Y(m) + 5, { grootte: 14, uitlijn: 'right' }); }
    ovaal(g, 118, Y(1.62), 13, 15, '#8d9bb0', null); g.vak(103, Y(1.42), 30, 62, 9, '#8d9bb0', null); g.vak(105, Y(.76), 11, 68, 4, '#8d9bb0', null); g.vak(120, Y(.76), 11, 68, 4, '#8d9bb0', null); mid(g, '1,80 m', 118, 24 + Y(1.95) - 24, 13); vlak(g, 'rgba(47,134,214,.35)', 176, 300, 274, 18);
    const T = S.vraag ? [r] : [r, 25, 100]; T.forEach((q, i) => { const x = 230 + i * 86, b = Math.max(3, Math.min(34, q * .17)), hh = S.vraag ? 0 : M.stijg(q) * (i ? 1 : f); doorzicht(g, i ? .5 : 1, () => { vlak(g, KW, x - b / 2, Y(hh), b, 300 - Y(hh) + 8); [-1, 1].forEach(k => g.lijn([[x + k * (b / 2 + 2), 4], [x + k * (b / 2 + 2), 308]], KHOUT, 3)); }); mid(g, `${q} µm`, x - (i === 2 ? 6 : 0), 314, 13); if (S.vraag) mid(g, '?', x + 34, 170, 28); else mid(g, `${fmt(M.stijg(q), 2)} m`, x + 34 - (i ? 4 : 0), Y(hh) - 6 < 14 ? 16 : Y(hh) - 6, 14, i ? undefined : '#1d4fd8'); });
    balk(g, 330, 72); if (S.vraag) return g.tekst('h (in m) = 14,9 : r (in µm)', 14, 372, { grootte: 17 }); kop(g, 358, `Straal ${r} µm: het water stijgt ${fmt(h, 2)} m`, r <= 15 ? 'Heel nauw: hoog, maar er kan weinig water doorheen.' : h < .3 ? 'Wijd: er kan veel water door, maar het stijgt maar weinig.' : 'Voor een hoge boom is dit niet genoeg. Daar trekt verdamping het water omhoog.'); });
}

/* ---------- verdamping meten ---------- */
export const cond = S => ({ licht: S.licht !== false, water: S.water !== false, wind: S.wind || 0, T: S.T ?? 20, rv: S.rv ?? 50 });
function meter(g, S) {
  const c = cond(S), v = M.verdamping(c), K = g.K, t = S.stil ? 3 : g.t; g.kader(460, 404, () => { vlak(g, c.licht ? '#fdf6dc' : '#3a4a66', 0, 0, 460, 226); if (c.licht) g.bol(420, 34, 20, '#ffc21a', '#e0a51c', 2); else g.bol(420, 34, 16, '#f3edcf', null); vlak(g, '#f7f9fc', 0, 226, 460, 96);
    const wi = c.wind ? Math.sin(t * 3) * 3 * c.wind : 0; if (c.wind) for (let i = 0; i < 4 + c.wind * 3; i++) { const x = ((i * 97 + t * 90 * c.wind) % 560) - 50; g.lijn([[x, 30 + i * 22], [x + 34, 30 + i * 22]], c.licht ? '#9db4d3' : '#7f93b8', 2.4); } g.lijn([[120, 232], [120 + wi, 60]], KD, 8); const slap = c.water ? 0 : .8; [[118, 160, Math.PI + .3], [122, 130, -.3], [118, 98, Math.PI + .4], [122, 72, -.5]].forEach(([x, y, a], i) => { const cc = g.ctx; cc.save(); cc.translate(x + wi * (1 - y / 230), y); cc.rotate(a + (i % 2 ? 1 : -1) * slap); vorm(g, rond([[0, 0], [30, -18], [66, -14], [88, 0], [66, 14], [30, 18], [0, 0]]), c.water ? KG : '#a9ad5c', KD, 2); g.lijn([[0, 0], [80, 0]], KD, 1.6); cc.restore(); });
    const nd = Math.min(12, Math.round(v * 5)); for (let i = 0; i < nd; i++) stroom(g, [[50 + (i * 37) % 150, 130 - (i % 3) * 30], [60 + (i * 37) % 150 + c.wind * 40, 80 - (i % 3) * 26], [50 + (i * 37) % 150 + c.wind * 120, 6]], t + i, { n: 1, v: .25, r: 4 });
    g.lijn([[120, 228], [120, 276], [440, 276]], '#8fa6c4', 24); g.lijn([[120, 228], [120, 276], [440, 276]], '#cfe6fa', 18); for (let i = 0; i <= 10; i++) { g.lijn([[180 + i * 24, 291], [180 + i * 24, i % 5 ? 297 : 302]], INK, 1.6); } mid(g, 'het takje zuigt water op', 310, 252, 14); if (!S.vraag) { const x = 430 - ((t * 26 * v) % 252); doorzicht(g, klem(Math.min((430 - x) / 14, (x - 178) / 14)), () => g.vak(x - 13, 269, 26, 14, 7, '#fff', INK, 1.6)); mid(g, 'luchtbel', 310, 316, 13); }
    balk(g, 326, 76); if (S.vraag) return g.tekst(S.zin || 'Een takje in een buis met water.', 14, 368, { grootte: 15, max: 432 }); g.tekst('verdamping', 14, 352, { grootte: 15 }); g.vak(116, 338, 240, 18, 9, '#fff', '#9fb0c4', 1.6); g.vak(116, 338, Math.max(8, Math.min(240, v * 48)), 18, 9, KW, null); g.tekst(`${fmt(v, v < .1 ? 1 : 2)} ×`, 368, 353, { grootte: 17, kleur: '#1d4fd8' }); g.tekst(!c.water ? 'Watertekort: de huidmondjes sluiten.' : !c.licht ? 'In het donker zijn de huidmondjes bijna dicht.' : 'Vergeleken met: licht, 20 °C, 50% vocht en geen wind.', 14, 385, { grootte: 14, vet: false, max: 432 }); });
}

/* ---------- een laag van de stengel weghalen (tikbaar) ---------- */
export const raakSnij = (x, y) => { if (y < 40 || y > 290 || x < 262 || x > 446) return null; return x < 288 || x > 420 ? 'bast' : 'hout'; };
function snijden(g, S) {
  const k = S.wat || 'geen', q = M.SNIJ[k], K = g.K, u = S.vraag ? 0 : S.stil ? 1 : F(g.t, 1.5, 6), t = S.stil ? 2 : g.t, wb = k === 'geen' || k === 'hout', wh = k === 'geen' || k === 'bast'; g.kader(460, 404, () => {
    g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(0, 0, 240, 318); g.ctx.clip(); vlak(g, '#eaf4fb', 0, 0, 240, 238); vlak(g, '#c39a6b', 0, 238, 240, 90); schaal(g, -86, 4, .92, () => { plant(g, { slap: q.blad === 'slap' ? F(u, 0, .5) : 0, dood: q.wortel === 'hongert' && u > .7 }); if (k !== 'geen') g.vak(219, 208, 22, 12, 1, k === 'bast' ? '#e8d3ad' : '#eaf4fb', INK, 1.4); if (q.bult && !S.vraag) ovaal(g, 230, 201, 11 + u * 6, 7, '#9cc47a', KD, 2); }); g.ctx.restore(); mid(g, S.vraag ? '' : u > .6 ? (wh ? 'na een paar weken' : 'na een paar dagen') : 'nu', 70, 24, 14);
    g.tekst(S.vraag ? '' : 'tik op een laag', 446, 24, { uitlijn: 'right', grootte: 13, vet: false }); vlak(g, '#f3ecd9', 288, 40, 132, 250); [288, 332, 376, 420].forEach(x => g.lijn([[x, 40], [x, 290]], KHOUT, x === 288 || x === 420 ? 3 : 7)); [[262, 26], [420, 26]].forEach(([x, w]) => g.vak(x, 40, w, 250, 0, '#d5e6ad', KBAST, 2));
    const cy = 170; if (!wh) g.vak(288, cy - 15, 132, 30, 0, '#fff', '#b3261e', 2); if (!wb) [262, 420].forEach(x => g.vak(x - 1, cy - 15, 28, 30, 0, '#fff', '#b3261e', 2)); if (q.bult && !S.vraag) [262, 446].forEach(x => ovaal(g, x, cy - 30, 5 + u * 14, 17, '#d5e6ad', KBAST, 2.4));
    [310, 354, 398].forEach((x, i) => { if (wh) stroom(g, [[x, 288], [x, 42]], t + i, { n: 5, v: .17 }); else stroom(g, [[x, 288], [x, cy + 24]], t * .3 + i, { n: 3, v: .1 }); }); [275, 433].forEach((x, i) => { if (wb) stroom(g, [[x, 42], [x, 288]], t + i * 1.6, { n: 4, v: .13, teken: suiker, r: 5 }); else { stroom(g, [[x, 42], [x, cy - 34]], t * .5 + i, { n: 3, v: .14, teken: suiker, r: 5 }); } }); mid(g, 'bast', 275, 310, 14); mid(g, 'hout', 354, 310, 14); mid(g, 'bast', 433, 310, 14);
    balk(g, 326, 76); if (S.vraag) return g.tekst(k === 'geen' ? 'Blauw: water. Geel: suiker.' : `Weggehaald: ${q.n}.`, 14, 370, { grootte: 16 }); kop(g, 350, q.kop, q.zin, k === 'geen' ? '#1c5f34' : K.rood); });
}

/* ---------- source en sink door het jaar ---------- */
function seizoen(g, S) {
  const k = S.s || 'zomer', q = M.SEIZOEN[k], t = S.stil ? 2 : g.t, K = g.K; g.kader(460, 404, () => { vlak(g, k === 'lente' ? '#eef3f8' : '#eaf4fb', 0, 0, 460, 238); vlak(g, '#c39a6b', 0, 238, 460, 84); plant(g, { kaal: k === 'lente', vrucht: k === 'zomer', knop: k === 'lente' ? S.vraag ? .3 : .3 + F(t, 1, 8) * .7 : 0 }); if (k !== 'zomer' || !S.vraag) ovaal(g, 230, 270, k === 'zomer' ? 15 : k === 'nazomer' ? (S.vraag ? 16 : 16 + F(t, 1, 8) * 12) : (S.vraag ? 28 : 28 - F(t, 1, 8) * 8), 24, '#e8c98f', '#a67f52', 2.4);
    if (!S.vraag) { const L = k === 'lente' ? [[[230, 270], [231, 200], [230, 130], [184, 102]], [[230, 270], [229, 160], [230, 92], [278, 62]], [[230, 270], [231, 140], [230, 62], [182, 34]]] : [[[140, 74], [214, 100], [231, 130], [231, 200], [230, 264]], [[330, 112], [246, 144], [229, 170], [230, 264]], ...(k === 'zomer' ? [[[330, 44], [246, 78], [230, 120], [232, 172], [262, 188]], [[126, 136], [210, 172], [204, 196]]] : [[[330, 44], [246, 78], [230, 120], [230, 264]]])]; L.forEach((p, i) => stroom(g, p, t + i * 1.3, { n: 4, v: .13, teken: suiker, r: 6 })); }
    balk(g, 326, 76); if (S.vraag) return g.tekst(`Seizoen: ${q.n}`, 14, 370, { grootte: 17 }); const [bx, by] = k === 'lente' ? [330, 276] : [398, 150]; g.vak(bx - 46, by - 16, 92, 26, 8, '#ffd34d', INK, 1.4); mid(g, 'source', bx, by + 3, 15); (k === 'lente' ? [[364, 60]] : k === 'zomer' ? [[330, 206], [330, 286]] : [[330, 286]]).forEach(([x, y]) => { g.vak(x - 36, y - 16, 72, 26, 8, '#d9c8ef', INK, 1.4); mid(g, 'sink', x, y + 3, 15); }); kop(g, 350, `${q.source[0].toUpperCase() + q.source.slice(1)} → ${q.sinks.join(' en ')}`, q.zin, K.vak); });
}
void meng; void drup;
export const SCENES = { blad, psi, capillair, meter, snijden, seizoen, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
