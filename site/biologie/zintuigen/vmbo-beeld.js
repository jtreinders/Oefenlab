/* Zintuigen en huid, vmbo – de beelden (canvas). De doorsneden en processen komen uit beeld.js en huid.js. */
import * as M from './vmbo-model.js';
import { SCENES as VWO, raakDeel } from './beeld.js';
import { huid, huidzon } from './huid.js';
import { PROCES, proces, orgaan } from '../processen.js';
import { variant } from '../niveaukeuze.js';
import { zenuw, impuls, oog, SENS } from '../zenuwstelsel/processen.js';
import { klem, F, meng, INK, TAU, ovaal, vlak, label, doorzicht, rond, maat, ran } from '../tekenhulp.js';

Object.assign(PROCES, {
  v_oor: variant(PROCES.oor, [[0, 'Je oorschelp vangt geluid op. Dat is trillende lucht.'], [3, 'Het trommelvlies gaat meetrillen.'], [6.2, 'De gehoorbeentjes geven de trilling door en maken die sterker.'], [9, 'In het slakkenhuis gaat vloeistof bewegen. Zintuigcellen maken er impulsen van.'], [13, 'De gehoorzenuw brengt de impulsen naar de hersenen. Nu hoor je geluid.']]),
  v_scherp: variant(PROCES.scherp, [[0, 'Je kijkt ver weg. De kringspier om de lens is ontspannen. De lens is plat.'], [3.4, 'Je kijkt dichtbij. Je ziet het nog wazig: het beeld valt achter het netvlies.'], [8, 'De kringspier trekt samen. De lens wordt boller.'], [10.6, 'De bolle lens breekt het licht sterker. Het beeld valt op het netvlies: scherp.']]),
  v_kanaal: variant(PROCES.kanaal, [[0, 'Je zit stil. De haartjes in het evenwichtsorgaan staan recht.'], [2.2, 'Je hoofd begint te draaien. De vloeistof blijft achter en buigt de haartjes.'], [5, 'Je draait steeds even snel. De vloeistof draait nu mee en de haartjes staan recht.'], [10.2, 'Je stopt. De vloeistof stroomt nog door en buigt de haartjes de andere kant op.'], [12.6, 'Je staat al stil, maar voelt je nog draaien. Je bent duizelig.']], { cupula: 'gelei' }, 'evenwichtsorgaan'),
  v_tast: variant(PROCES.tast, [[0, 'Er drukt nog niets op de huid.'], [1.8, 'Iets drukt op je huid. Beide zintuigen geven impulsen.'], [4, 'De druk blijft gelijk. Het snelle zintuig stopt: gewenning.'], [7.6, 'Het trage zintuig blijft impulsen geven. Een knellende schoen blijf je voelen.'], [11.4, 'De druk gaat weg. Het snelle zintuig merkt ook dat.']])
});
let TRAAN = null;
export const laadTraan = () => new Promise(r => { const i = new Image(); i.onload = () => { TRAAN = i; r(); }; i.onerror = r; setTimeout(r, 4000); i.src = new URL('foto/traan.webp', import.meta.url).href; });
const balk = (g, kop, zin) => { g.vak(0, 336, 460, 68, 8, g.K.wash, null); g.tekst(kop, 12, 359, { grootte: 18, kleur: g.K.vak }); g.tekst(zin, 12, 381, { grootte: 14, vet: false, max: 436 }); };
const rand = g => g.vak(0, 0, 460, 330, 10, null, g.K.line, 2);
const inRand = (g, fn) => { const c = g.ctx; c.save(); c.beginPath(); c.roundRect(0, 0, 460, 330, 10); c.clip(); fn(); c.restore(); rand(g); };

/* ---------- van prikkel naar hersenen ---------- */
const smoel = (g, wat) => { // eenvoudig zintuig van dichtbij, midden op (190, 150)
  const x = 176, y = 168, c = g.ctx;
  if (wat === 'oog') { c.beginPath(); c.moveTo(x - 58, y); c.quadraticCurveTo(x, y - 62, x + 58, y); c.quadraticCurveTo(x, y + 62, x - 58, y); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#a5683a'; c.lineWidth = 3; c.stroke(); oog(g, x, y, 26, 4); }
  if (wat === 'oor') { c.beginPath(); c.moveTo(x + 14, y + 56); c.bezierCurveTo(x - 18, y + 62, x - 10, y + 22, x - 30, y + 4); c.bezierCurveTo(x - 62, y - 50, x + 2, y - 84, x + 32, y - 46); c.bezierCurveTo(x + 56, y - 12, x + 22, y + 10, x + 14, y + 56); c.fillStyle = '#f3cdb0'; c.fill(); c.strokeStyle = '#a5683a'; c.lineWidth = 3; c.stroke(); g.lijn(rond([[x + 22, y - 30], [x, y - 50], [x - 24, y - 30], [x - 14, y - 6], [x - 2, y + 14], [x + 6, y + 34]]), '#c98a63', 4); ovaal(g, x + 6, y - 6, 8, 11, '#8a5a3c', null); }
  if (wat === 'neus') { c.beginPath(); c.moveTo(x + 34, y - 74); c.bezierCurveTo(x + 16, y - 26, x - 30, y + 6, x - 48, y + 26); c.bezierCurveTo(x - 54, y + 46, x - 26, y + 52, x - 12, y + 44); c.lineTo(x + 46, y + 56); c.lineTo(x + 46, y - 74); c.closePath(); c.fillStyle = '#f3cdb0'; c.fill(); c.strokeStyle = '#a5683a'; c.lineWidth = 3; c.stroke(); g.lijn(rond([[x - 22, y + 40], [x - 8, y + 8], [x + 14, y - 20], [x + 34, y - 26]]), '#e7a08e', 20); g.lijn(rond([[x + 12, y - 30], [x + 24, y - 36], [x + 36, y - 38]]), '#ffc21a', 7); }
  if (wat === 'tong') { c.beginPath(); c.moveTo(x + 52, y - 34); c.bezierCurveTo(x + 6, y - 46, x - 58, y - 28, x - 60, y + 2); c.bezierCurveTo(x - 58, y + 32, x + 6, y + 46, x + 52, y + 34); c.closePath(); c.fillStyle = '#e58a86'; c.fill(); c.strokeStyle = '#a0413a'; c.lineWidth = 3; c.stroke(); for (let i = 0; i < 26; i++) g.bol(x - 42 + (i * 17) % 88, y - 22 + (i * 29) % 46, 3.2, '#f4b5ae', '#b85c55', 1); g.lijn([[x - 44, y], [x + 50, y]], '#c0605a', 2); }
  if (wat === 'huid') { g.vak(x - 58, y - 28, 116, 22, 5, '#f1b994', '#a5683a', 2); g.vak(x - 58, y - 6, 116, 56, 5, '#f8d3c5', '#a5683a', 2); ovaal(g, x, y + 10, 9, 13, '#cfe0f7', '#1d4f8f', 2); [-6, 0, 6].forEach(d => g.lijn([[x - 7, y + 10 + d], [x + 7, y + 9 + d]], '#1d4f8f', 1.4)); }
};
function route(g, S) {
  const wat = S.wat || 'oog', Z = M.ZINTUIG[wat], t = S.stil ? 9 : g.t, u = S.vraag ? 0 : t % 9; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#fbf6ec'); smoel(g, wat); orgaan(g, 'hersenen', 330, 34, 122, 118); const L = rond([[234, 168], [286, 176], [330, 172], [378, 136]]), m = maat(L); if (F(u, 6, 6.8) > 0) doorzicht(g, .5 * F(u, 6, 6.8) * (S.stil ? 1 : 1 - F(u, 8.4, 9)), () => ovaal(g, 390, 92, 66, 52, '#ffc21a', null)); zenuw(g, L, SENS, 7);
      /* de prikkel komt aan */
      for (let i = 0; i < 6; i++) { const f = klem((u - i * .35) / 2.2); if (f <= 0 || f >= 1) continue; const x = meng(8, 112, f), y = 168 + (ran(i) - .5) * 60; doorzicht(g, Math.min(1, f * 5, (1 - f) * 6), () => { if (wat === 'oog') g.pijl(x, y, x + 24, y + (168 - y) * .2, '#e0a800', 4); if (wat === 'oor') { const c = g.ctx; c.beginPath(); c.arc(x - 14, 160, 32, -.7, .7); c.strokeStyle = SENS; c.lineWidth = 4; c.stroke(); } if (wat === 'neus') g.bol(x, y + 30 - f * 20, 6, '#d6559a', INK, 1.4); if (wat === 'tong') g.vak(x, y - 6, 12, 12, 3, '#f0b41e', INK, 1.4); if (wat === 'huid' && i < 1) { const q = meng(20, 128, f); g.lijn([[176, q - 30], [176, q - 4]], '#6b7a90', 5); g.bol(176, q, 8, '#6b7a90', INK, 1.4); } }); }
      if (u > 2 && u < 3.6) doorzicht(g, .5 * F(u, 2, 2.4) * (1 - F(u, 3.2, 3.6)), () => g.bol(wat === 'neus' ? 198 : 176, wat === 'neus' ? 134 : 172, 26, '#ffc21a', null)); if (!S.stil) for (let i = 0; i < 6; i++) impuls(g, m, (u - 2.8 - i * .45) / 2.2, 8);
      if (S.vraag) return; const nu = u < 2.4 ? 0 : u < 3.4 ? 1 : u < 6 ? 2 : 3; [['1. prikkel', Z.prikkel, 56], ['2. zintuig', Z.n, 176], ['3. impulsen', Z.deel, 292], ['4. hersenen', Z.merk, 402]].forEach(([a, b, x], i) => { const aan = S.stil || i === nu; g.vak(x - 53, 246, 106, 58, 8, aan ? '#fff3cf' : '#fff', aan ? '#c99a06' : g.K.line, aan ? 3 : 1.6); g.tekst(a, x, 269, { uitlijn: 'center', grootte: 14.5 }); g.tekst(b, x, 291, { uitlijn: 'center', grootte: b.length > 13 ? 12.5 : 14, vet: false }); });
    });
    if (!S.vraag) balk(g, `${Z.prikkel[0].toUpperCase()}${Z.prikkel.slice(1)} → ${Z.merk}`, `De prikkel komt aan bij ${Z.cel}.`);
  });
}
/* ---------- drempelwaarde en gewenning ---------- */
function drempel(g, S) {
  const s = S.s ?? 6, wen = S.wen, t = S.stil ? 6 : g.t, K = g.K, boven = s >= M.DREMPEL; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#fbf6ec'); g.vak(16, 14, 150, 176, 10, '#fff', K.line, 2); g.tekst('geur in de lucht', 91, 34, { uitlijn: 'center', grootte: 14 }); for (let i = 0; i < Math.round(s * 5); i++) g.bol(28 + ran(i) * 126 + Math.sin(t * .8 + i) * 5, 50 + ran(i, 4) * 126 + Math.cos(t * .7 + i * 2) * 5, 4.4, '#d6559a', INK, 1);
      g.tekst('sterkte van de prikkel', 316, 34, { uitlijn: 'center', grootte: 14 }); g.vak(284, 46, 64, 144, 6, '#fff', INK, 2); const h = 140 * s / 10; g.vak(286, 188 - h, 60, h, 4, boven ? '#f4b03c' : '#cfd6e0', null); const y = 188 - 140 * M.DREMPEL / 10; g.lijn([[268, y], [364, y]], K.vak, 4); g.tekst('drempel', 370, y + 5, { grootte: 14, kleur: K.vak });
      g.tekst('impulsen naar de hersenen', 16, 216, { grootte: 14, kleur: SENS }); g.vak(16, 226, 428, 88, 8, '#fff', K.line, 2); if (S.vraag) return g.tekst('?', 230, 288, { uitlijn: 'center', grootte: 44, kleur: K.soft });
      /* de laatste 9 seconden, het nieuwste rechts */
      const v = 47, P = [[20, 300]]; let f = 0; for (let q = 0; q <= t; q += .02) { f += M.impulsen(s, q, wen) * .02; if (f >= 1) { f -= 1; const x = 440 - (t - q) * v; if (x > 26) P.push([x - 4, 300], [x, 242], [x + 4, 300]); } } P.push([440, 300]); g.lijn(P, SENS, 2.8);
    });
    if (S.vraag) return; const nu = M.impulsen(s, t, wen); balk(g, !boven ? 'Onder de drempel' : wen && t > 9 ? 'Gewenning' : 'Boven de drempel', !boven ? 'Er gaan geen impulsen naar de hersenen. Je merkt niets.' : wen && t > 9 ? `De geur is er nog, maar er zijn steeds minder impulsen (nu ${nu < 1 ? 'minder dan 1' : `ongeveer ${Math.round(nu)}`} per seconde).` : 'Er gaan impulsen naar de hersenen. Je ruikt het.');
  });
}
/* ---------- buitenkant van het oog en tranen ---------- */
export const ROND = { brauw: { n: 'wenkbrauw', p: [128, 26], doet: 'Houdt zweet uit je oog.' }, wimper: { n: 'wimpers', p: [60, 104], doet: 'Houden stof tegen. Raakt iets de wimpers, dan knipper je.' }, klier: { n: 'traanklier', p: [82, 74], doet: 'Maakt traanvocht. Dat houdt het oog vochtig en schoon.' }, lid: { n: 'ooglid', p: [150, 82], doet: 'Beschermt het oog en verspreidt traanvocht als je knippert.' }, buis: { n: 'traanbuis', p: [262, 196], doet: 'Voert traanvocht af naar je neus.' } };
export const raakRond = (x, y) => { const L = Object.entries(ROND).map(([k, v]) => [k, Math.hypot(v.p[0] - x, v.p[1] - y)]).sort((a, b) => a[1] - b[1]); return L[0][1] < 28 ? L[0][0] : undefined; };
function traan(g, S) {
  const t = S.stil ? 1 : g.t, K = g.K; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#eef6fb'); if (TRAAN) g.ctx.drawImage(TRAAN, 110, 90, 590, 649, 0, 0, 300, 330); const k = t % 4, dicht = S.stil || g.RM ? 0 : F(k, 2.6, 2.8) * (1 - F(k, 2.95, 3.2)); /* knipperen */
      if (dicht > .02) { const c = g.ctx, x0 = 90, x1 = 212, y0 = 128; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(148, 38, x1, y0 + 2); c.quadraticCurveTo(148, meng(38, 176, dicht), x0, y0); c.fillStyle = '#f3dccb'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); }
      if (!S.vraag) { const A = maat(rond([[84, 84], [104, 104], [146, 112], [190, 126], [214, 134]])), B = maat(rond([[216, 130], [236, 110], [258, 116], [258, 180], [250, 250], [244, 318]])); for (let i = 0; i < 9; i++) { const u = (t * .12 + i / 9) % 1, [x, y] = u < .5 ? A(u * 2) : B(u * 2 - 1); g.bol(x, y, 5, '#5bb4ea', '#1f6fa5', 1.4); } }
      if (S.letters) S.letters.forEach((q, i) => { g.bol(...ROND[q].p, 12, '#fff', INK, 2); g.tekst('ABCD'[i], ROND[q].p[0], ROND[q].p[1] + 5, { uitlijn: 'center', grootte: 14 }); }); else if (S.deel) { g.bol(...ROND[S.deel].p, 15 + Math.sin(g.t * 4) * 2, 'rgba(255,194,26,.55)', null); g.bol(...ROND[S.deel].p, 7, '#c2410c', INK, 2); } else if (S.tik) Object.values(ROND).forEach(v => g.bol(...v.p, 6, '#fff', INK, 2)); else { label(g, 'traanklier', 60, 44, 78, 70); label(g, 'traanbuis', 262, 220, 256, 190); }
      if (S.vraag) return; [['1', 'De traanklier maakt vocht.'], ['2', 'Knipperen verspreidt het over je oog.'], ['3', 'De traanbuis voert het af naar je neus.']].forEach(([n, z], i) => { g.bol(324, 62 + i * 92, 13, K.vak, null); g.tekst(n, 324, 67 + i * 92, { uitlijn: 'center', grootte: 15, kleur: '#fff' }); g.tekst(z, 344, 67 + i * 92, { grootte: 14, max: 108, vet: false }); });
    });
    if (S.vraag) return; S.deel ? balk(g, ROND[S.deel].n, ROND[S.deel].doet) : balk(g, 'Je oog wordt steeds schoongespoeld', 'Huil je, dan is er te veel vocht. Een deel loopt over je wangen, een deel naar je neus.');
  });
}
/* ---------- iris en pupil ---------- */
function iris(g, S) {
  const doel = M.pupilMm(S.licht ?? 5), van = S.van !== undefined ? M.pupilMm(S.van) : doel, f = S.stil || S.vraag ? 1 : F(g.t, .4, 1.8), mm = meng(van, doel, f), licht = S.licht ?? 5, kring = klem((licht - 5) / 5), straal = klem((5 - licht) / 5), K = g.K; g.kader(460, 404, () => {
    inRand(g, () => {
      const a = meng(60, 252, licht / 10); vlak(g, `rgb(${a},${a},${meng(84, 236, licht / 10)})`); ovaal(g, 180, 166, 168, 118, '#fff', '#b9a08e', 4); oog(g, 180, 166, 106, S.vraag ? 4.5 : mm, S.vraag ? {} : { kring, straal }); const c = g.ctx; for (let i = 0; i < 5; i++) { if (licht < .5 || S.vraag) break; const u = (g.t * .6 + i / 5) % 1; doorzicht(g, Math.min(1, licht / 5) * Math.min(1, u * 5, (1 - u) * 4), () => g.pijl(meng(452, 330, u), 40 + i * 14 + u * 34, meng(428, 306, u), 47 + i * 14 + u * 34, '#e0a800', 4)); } void c;
      if (S.vraag) return; g.tekst(`pupil: ${mm.toFixed(1).replace('.', ',')} mm`, 356, 300, { uitlijn: 'center', grootte: 16, achter: true }); if (kring > .1) label(g, 'kringspieren trekken samen', 336, 230, 206, 172 - 20); if (straal > .1) label(g, 'lengtespieren trekken samen', 336, 230, 250, 192);
    });
    if (!S.vraag) balk(g, kring > .1 ? 'Veel licht: kleine pupil' : straal > .1 ? 'Weinig licht: grote pupil' : 'Gewoon licht', kring > .1 ? 'De kringspieren trekken samen. Er komt minder licht op je netvlies.' : straal > .1 ? 'De lengtespieren trekken samen. Er komt meer licht op je netvlies.' : 'De pupil is ongeveer 4 tot 5 millimeter.');
  });
}
export const SCENES = { route, drempel, traan, iris, huid, huidzon, bouw: (g, S) => VWO.bouw(g, { ...S, delen: S.wat === 'oor' ? M.OOR : M.OOG }), toon: VWO.toon, vlek: VWO.vlek, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
export { raakDeel };
void TAU;
