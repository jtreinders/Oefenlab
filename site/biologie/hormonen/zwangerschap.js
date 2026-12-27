/* Hormonen en regelkringen – insuline tijdens de zwangerschap en de glucosetolerantietest.
   Proces zwPlacenta voor ../processen.js (vlak 460 × 330) en de scène ogtt. Schematisch, niet op schaal, niet in echte tijd.
   Bronnen: zie "Voor de docent" in index.html. */
import { F, meng, INK, ovaal, vlak, label, zweef, doorzicht } from '../tekenhulp.js';
import { PROCES, orgaan, hormoon, kanaal, glu } from '../processen.js';
import { receptor } from '../../gedeeld/celmembraan.js';
import * as M from './model.js';

const PLAC = '#2a9d8f', KIND = '#3f6fd6', lb = (g, o, ...a) => { if (!o.mini) label(g, ...a); };
const pil = (g, x, y, kl, s = .8) => g.vak(x - 9 * s, y - 5.5 * s, 18 * s, 11 * s, 5.5 * s, kl, INK, 1.2);

/* ---------- de placenta tussen moeder en kind ---------- */
const POORT = [66, 150, 234], REC = [300, 352, 404], DOOR = [120, 214, 308];
function placenta(g, t, o) {
  const c = g.ctx, zwak = F(t, 5.6, 7.4);
  // boven: spiercel van de moeder, daaronder haar bloed, de placenta en het bloed van het kind
  vlak(g, '#f8ddd2', 0, 0, 460, 74); vlak(g, '#fdeae6', 0, 74, 460, 108); vlak(g, '#eef3fd', 0, 214, 460, 116);
  for (let i = 0; i < 4; i++) ovaal(g, ((i * 140 + t * 26) % 560) - 50, 104 + (i * 37) % 56, 17, 11, '#eda39b', '#c4655c', 1.2);
  for (let i = 0; i < 3; i++) ovaal(g, 500 - ((i * 187 + t * 20) % 560), 240 + (i * 31) % 62, 13, 9, '#e9a6b4', '#b8596d', 1.2);
  g.lijn([[-5, 74], [465, 74]], '#c99a3c', 11); g.lijn([[-5, 74], [465, 74]], '#fff1c4', 4);
  g.vak(-6, 184, 472, 30, 3, '#eebccb', '#a8506b', 2); for (let i = 0; i < 9; i++) ovaal(g, 24 + i * 52, 199, 11, 6, 'rgba(120,40,80,.45)', null);
  // glucosepoortjes in de spiercel: eerst drie open, later nog maar één
  POORT.forEach((x, i) => { const open = i === 0 || zwak < .5; kanaal(g, x, 74, open, '#8cc4ec'); for (let k = 0; k < 2; k++) { const f = (t * .32 + k / 2 + i * .17) % 1, a = Math.min(1, f * 6, (1 - f) * 6) * (i ? 1 - F(t, 5.2, 6.4) : 1); if (a > .02) doorzicht(g, a, () => glu(g, x, meng(128, 24, f), 7)); } });
  // receptoren voor insuline hangen aan de buitenkant van de spiercel
  REC.forEach((x, i) => { c.save(); c.translate(x, 80); c.scale(1, -1); receptor(g, { x: 0, y: 0, bezet: t > 1.4, kleur: '#a9da8e' }); c.restore(); pil(g, x, meng(140, 100, F(t, .2 + i * .2, 1.4)), '#4aa8dc'); if (i && zwak > .02) doorzicht(g, zwak, () => { g.lijn([[x - 10, 38], [x + 10, 58]], g.K.rood, 4); g.lijn([[x + 10, 38], [x - 10, 58]], g.K.rood, 4); }); if (zwak < 1 || !i) for (let k = 0; k < 2; k++) { const f = (t * .7 + k / 2) % 1, a = Math.min(1, f * 5, (1 - f) * 5) * (i ? 1 - zwak : 1); if (t > 1.6 && a > .02) doorzicht(g, a, () => g.bol(x, meng(64, 22, f), 4, '#f0b41e', INK, 1)); } });
  // hormonen uit de placenta
  for (let i = 0; i < 9; i++) { const s = .8 + i * .34, f = F(t, s, s + 2.2), [a, b] = zweef(t, i, 4); if (f > 0) doorzicht(g, Math.min(1, f * 4), () => pil(g, meng(60 + i * 42, 268 + (i % 5) * 38, f) + a, meng(188, 122 + (i % 3) * 17, f) + b, PLAC, .85)); }
  // glucose in het bloed van de moeder: er komt meer bij
  for (let i = 0; i < 13; i++) { const v = i < 4 ? 1 : F(t, 8.4 + (i - 4) * .3, 9.4 + (i - 4) * .3), [a, b] = zweef(t, i + 3, 5); doorzicht(g, v, () => glu(g, 22 + (i * 71) % 232 + a, 104 + (i * 29) % 66 + b, 7.5)); }
  // glucose door de placenta naar het kind
  DOOR.forEach((x, i) => { kanaal(g, x, 199, true, '#c9a0dc'); const snel = meng(.2, .42, F(t, 11.6, 13)); for (let k = 0; k < 3; k++) { const f = (t * snel + k / 3 + i * .21) % 1, a = Math.min(1, f * 6, (1 - f) * 6) * (k ? F(t, 11.4, 12.4) : 1); if (a > .02) doorzicht(g, a, () => glu(g, x, meng(168, 246, f), 7)); } });
  // insuline van de moeder kan er niet door
  if (t > 11.8 && t < 16.6) doorzicht(g, F(t, 11.8, 12.4) * (1 - F(t, 16, 16.6)), () => { const u = Math.abs(Math.sin((t - 11.8) * 1.6)); [366, 414].forEach((x, i) => pil(g, x, meng(140, 176, i ? 1 - u * .8 : u), '#4aa8dc', .9)); if (!o.mini) g.tekst('✗', 390, 208, { uitlijn: 'center', grootte: 28, kleur: g.K.rood, achter: true }); });
  // het kind: alvleesklier en vetcel
  for (let i = 0; i < 12; i++) { const s = 12.4 + i * .5, v = F(t, s, s + 1), w = F(t, 21 + i * .28, 22.4 + i * .28), [a, b] = zweef(t, i + 9, 4); if (v > 0) doorzicht(g, v, () => glu(g, meng(130 + (i * 61) % 196, 58, w) + a * (1 - w), meng(250 + (i * 23) % 58, 276, w) + b * (1 - w), meng(7, 3, w))); }
  orgaan(g, 'alvleesklier', 340, 256, 112, 62); for (let i = 0; i < 9; i++) { const s = 16.8 + i * .4, f = F(t, s, s + 2), [a, b] = zweef(t, i + 5, 4); if (f > 0) doorzicht(g, Math.min(1, f * 4), () => pil(g, meng(384, 110 + (i * 53) % 210, f) + a, meng(280, 236 + (i * 31) % 74, f) + b, KIND, .85)); }
  const vet = F(t, 21, 25.4), r = meng(20, 38, vet); ovaal(g, 58, 276, r * 1.15, r, '#ffe9a8', '#a9781c', 2.4); ovaal(g, 58 - r * .85, 276 + r * .45, 6, 4, 'rgba(90,50,130,.5)', null);
  lb(g, o, 'spiercel van de moeder', 92, 18); lb(g, o, 'bloed van de moeder', 84, 176); lb(g, o, 'placenta', 40, 204); if (t > 1.6 && t < 5.4) lb(g, o, 'hormonen uit de placenta', 252, 176); if (t > 5.8 && t < 11) lb(g, o, 'reageert slecht', 378, 32); lb(g, o, 'vetcel', 58, 326); lb(g, o, 'alvleesklier van het kind', 366, 326); if (t > 18 && t < 21) lb(g, o, 'insuline van het kind', 196, 326);
}
Object.assign(PROCES, {
  zwPlacenta: { l: 28, naam: 'placenta tussen moeder en kind', s: [[0, 'De placenta geeft hormonen af aan het bloed van de moeder.'], [4.6, 'Door die hormonen reageren haar cellen minder goed op insuline.'], [8.2, 'Er blijft meer glucose in haar bloed. Zo is er steeds genoeg voor het kind.'], [11.6, 'Glucose gaat door de placenta naar het kind. Insuline van de moeder niet.'], [16.4, 'Krijgt het kind te veel glucose, dan maakt het zelf extra insuline.'], [21, 'Het kind slaat de extra glucose op, vooral als vet. Het wordt zwaarder.']], teken: placenta }
});

/* ---------- de glucosetolerantietest ---------- */
const VLAK = [460, 440], TIJD = 180;
const buis = (g, x, y, vul) => { const c = g.ctx; g.vak(x - 9, y, 18, 40, 8, '#fff', INK, 1.6); if (vul > 0) { c.save(); c.beginPath(); c.roundRect(x - 7.5, y + 1.5, 15, 37, 7); c.clip(); c.fillStyle = '#c0392b'; c.fillRect(x - 8, y + 40 - 30 * vul, 16, 32); c.restore(); } g.vak(x - 11, y - 5, 22, 8, 2, '#8e5bd0', INK, 1.2); };
const glas = (g, x, y, vol) => { const c = g.ctx; c.beginPath(); c.moveTo(x - 13, y); c.lineTo(x - 9, y + 36); c.lineTo(x + 9, y + 36); c.lineTo(x + 13, y); c.closePath(); c.fillStyle = '#fff'; c.fill(); if (vol > .02) { const h = 30 * vol, b = 9 + 4 * h / 36; c.beginPath(); c.moveTo(x - b, y + 36 - h); c.lineTo(x - 9, y + 35); c.lineTo(x + 9, y + 35); c.lineTo(x + b, y + 36 - h); c.closePath(); c.fillStyle = '#f3d23a'; c.fill(); } g.lijn([[x - 13, y], [x - 9, y + 36], [x + 9, y + 36], [x + 13, y]], INK, 1.8); };
/** S.lijnen: [{wie} of {gevoelig, maak}], de eerste is de persoon zelf · S.punten: [nuchter, na 2 uur] zonder lijn · S.vraag: leeg assenstelsel · S.grens: false = geen grenzen */
export function ogtt(g, S) {
  g.kader(...VLAK, () => {
    const K = g.K, L = S.lijnen || [{ wie: 'voor' }], leeg = S.vraag, vast = S.stil || g.RM || S.punten, nu = leeg ? 0 : vast ? TIJD : Math.min(TIJD, Math.max(0, (g.t - 1.4) * 20)), R = L.map(l => M.tolerantie(l));
    const b = { x: 40, y: 92, w: 404, h: 200 }, { X, Y } = g.assen(b, { xmin: 0, xmax: TIJD, ymin: 0, ymax: 12, xt: [0, 30, 60, 90, 120, 150, 180], yt: [0, 2, 4, 6, 8, 10, 12], xl: 'tijd na het drankje (minuten)', yl: 'glucose in het bloed (mmol/L)' });
    // de test: eerst een buisje, dan het drankje, na 2 uur weer een buisje
    const v1 = leeg ? 0 : vast ? 1 : F(g.t, 0, .6), slok = leeg ? 1 : vast ? 0 : 1 - F(g.t, .7, 1.5), v2 = leeg ? 0 : F(nu, 116, 124);
    buis(g, X(0) + 4, 16, v1); g.tekst('nuchter', X(0) + 22, 32, { grootte: 14 }); glas(g, X(47), 18, slok); g.tekst('75 g glucose', X(47) + 18, 32, { grootte: 14 }); buis(g, X(120), 16, v2); g.tekst('na 2 uur', X(120) + 18, 32, { grootte: 14 });
    [0, 120].forEach(m => g.lijn([[X(m), b.y], [X(m), b.y + b.h]], K.soft, 1.3, [4, 4]));
    // De naam van de grens staat aan de kant waar de lijn niet loopt.
    const twee = S.punten ? S.punten[1] : leeg ? 0 : R[0][120].G, een = v => v.toFixed(1).replace('.', ','), grens = (m, v, van, tot) => { g.lijn([[X(van), Y(v)], [X(tot), Y(v)]], K.rood, 3.4); g.tekst(`grens ${een(v)}`, m ? X(tot) + 5 : X(van) + 4, Y(v) + (m ? twee >= v ? 17 : -3 : -8), { grootte: 13, kleur: K.rood, achter: true }); };
    if (S.grens !== false) { grens(0, M.GRENS.nuchter, 0, 9); grens(120, M.GRENS.twee, 111, 129); }
    const punt = (m, G) => { const hoog = G >= (m ? M.GRENS.twee : M.GRENS.nuchter); g.bol(X(m), Y(G), 6.5, '#fff', INK, 2.4); g.bol(X(m), Y(G), 3, INK, null); g.tekst(een(G), X(m) + (m ? 22 : 24), Y(G) + (hoog ? -9 : 20), { uitlijn: 'center', grootte: 17, achter: true }); };
    if (S.punten) { S.punten.forEach((G, i) => punt(i * 120, G)); }
    const onder = { x: 40, y: 346, w: 404, h: 54 }, A = g.assen(onder, { xmin: 0, xmax: TIJD, ymin: 0, ymax: 16, xt: [], yt: [], yl: 'insuline in het bloed' }); [0, 60, 120, 180].forEach(m => g.tekst(String(m), A.X(m), 416, { uitlijn: 'center', grootte: 12, vet: false, kleur: K.soft }));
    if (leeg || S.punten) { g.tekst('?', 242, 384, { uitlijn: 'center', grootte: 24, kleur: K.soft }); return; }
    const n = Math.round(nu), kl = [K.vak, K.soft];
    [...R.keys()].reverse().forEach(i => { const d = R[i].slice(0, n + 1), s = i ? [7, 5] : []; g.lijn(d.map(p => [X(p.t), Y(Math.min(12, p.G))]), kl[i], i ? 2.4 : 3.6, s); g.lijn(d.map(p => [A.X(p.t), A.Y(Math.min(16, p.I))]), i ? kl[1] : '#1d7fb8', i ? 2.2 : 3.2, s); });
    if (v1 === 1) punt(0, R[0][0].G); if (n >= 120) punt(120, R[0][120].G); if (n < TIJD) { g.bol(X(n), Y(Math.min(12, R[0][n].G)), 5, K.vak); g.bol(A.X(n), A.Y(Math.min(16, R[0][n].I)), 4.5, '#1d7fb8'); }
  });
}

/* ---------- animatie onder "Ik snap het nog niet": harder praten in een rumoerige zaal ----------
   De spreker is de alvleesklier (insuline), het rumoer zijn de placentahormonen, de luisteraar is de lichaamscel. */
const FASEN = [
  { rumoer: 0, stem: 1, hoort: 1, tekst: 'Het is stil. De spreker praat gewoon. De luisteraar verstaat hem.' },
  { rumoer: 1, stem: 1, hoort: 0, tekst: 'Er komt rumoer: de placentahormonen. De spreker praat even hard, maar de luisteraar verstaat hem niet.' },
  { rumoer: 1, stem: 3, hoort: 1, tekst: 'De spreker praat harder: de alvleesklier maakt meer insuline. De luisteraar verstaat hem weer.' },
  { rumoer: 1, stem: 1.5, hoort: 0, tekst: 'Een andere spreker kan niet hard genoeg praten. De boodschap komt niet over: zwangerschapsdiabetes.' }
];
export function rumoerBeeld(t) {
  const q = Math.min(3, Math.max(0, t) * 3), i = Math.min(3, Math.floor(q + 1e-9)), f = q - i, z = F(f, .55, 1), A = FASEN[i], B = FASEN[Math.min(3, i + 1)], rum = meng(A.rumoer, B.rumoer, z), stem = meng(A.stem, B.stem, z), hoort = meng(A.hoort, B.hoort, z), r1 = v => v.toFixed(1), golf = t * 60;
  const hoofd = (x, kl) => `<circle cx="${x}" cy="96" r="27" fill="${kl}" stroke="${INK}" stroke-width="2"/><path d="M${x - 40} 178c0-34 18-48 40-48s40 14 40 48z" fill="${kl}" stroke="${INK}" stroke-width="2"/>`;
  let s = `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  for (let k = 0; k < 7; k++) { const x = 118 + k * 21, h = rum * (10 + 9 * Math.abs(Math.sin(golf + k * 1.9))); if (rum > .02) s += `<rect x="${x - 6}" y="${r1(46 - h)}" width="12" height="${r1(h * 1.5)}" rx="4" fill="${PLAC}" opacity="${r1(.25 + .7 * rum)}"/>`; }
  if (rum > .5) s += `<text x="180" y="16" text-anchor="middle" font-size="14" fill="${INK}">rumoer = placentahormonen</text>`;
  s += hoofd(52, i === 3 || (i === 2 && z > .5) ? '#f6d2a8' : '#f3dcc4') + hoofd(308, '#cfe3f5');
  s += `<ellipse cx="68" cy="106" rx="6" ry="${r1(2 + stem * 2.6)}" fill="#7a2f2a"/><circle cx="60" cy="90" r="2.6" fill="${INK}"/><circle cx="300" cy="90" r="2.6" fill="${INK}"/><circle cx="286" cy="90" r="2.6" fill="${INK}"/>`;
  for (let k = 0; k < 4; k++) { const sterk = Math.min(1, Math.max(0, stem * 1.35 - k * (rum > .5 ? 1.05 : .3))), x = 92 + k * 44, h = 9 + k * 4 + stem * 3; if (sterk > .05) s += `<path d="M${x} ${r1(106 - h)}q${r1(8 + stem * 2)} ${r1(h)} 0 ${r1(2 * h)}" fill="none" stroke="#1d7fb8" stroke-width="${r1(2 + stem * 1.5)}" stroke-linecap="round" opacity="${r1(sterk)}"/>`; }
  s += hoort > .5 ? `<path d="M284 108q9 9 20 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><text x="308" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="#17703f">✓</text>` : `<path d="M285 111h18" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><text x="308" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="#8a5a00">?</text>`;
  s += `<text x="52" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">alvleesklier</text><text x="308" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">lichaamscel</text><text x="180" y="166" text-anchor="middle" font-size="14" font-weight="700" fill="#17638f">stem = insuline</text>`;
  s += `<text x="10" y="226" font-size="14" fill="${INK}">hoeveel insuline</text><rect x="126" y="214" width="224" height="14" rx="7" fill="#fff" stroke="${INK}" stroke-width="1.4"/><rect x="127" y="215" width="${r1(222 * stem / 3)}" height="12" rx="6" fill="#4aa8dc"/>`;
  return { svg: s + '</svg>', tekst: A.tekst };
}
if (typeof window !== 'undefined' && window.UitlegHulp) window.UitlegHulp.animaties['harder-praten'] = { duur: 16000, fasen: 4, naam: 'Een spreker en een luisteraar. Er komt rumoer bij. De spreker moet harder praten om verstaan te worden.', teken: rumoerBeeld };
