/* Afweer – een antistoffentest lezen, met de ziekte van Pfeiffer als voorbeeld.
   Proces elisa voor ../processen.js (vlak 460 × 330) en de scène ebv. Schematisch, niet op schaal, niet in echte tijd.
   Bronnen: zie "Voor de docent" in index.html. */
import { F, meng, ran, INK, TAU, vlak, label, zweef, doorzicht } from '../tekenhulp.js';
import { antigeen, antistof } from './processen.js';
import * as M from './model.js';

export const KT = { igm: '#c2410c', igg: '#1d4fd8', ebna: '#6d28d9' };
const EERSTE = '#1d6b9e', ANDER = '#9a8a6a', TWEEDE = '#c2410c', KLEURSTOF = '#1f8fd6', lb = (g, o, ...a) => { if (!o.mini) label(g, ...a); };

/* ---------- wat er in een putje gebeurt ---------- */
const PUT = [{ x: 18, wel: true }, { x: 244, wel: false }], B = 198, PX = [30, 65, 100, 135, 170];   // links: bloed met passende antistoffen, rechts zonder
const enzym = (g, x, y, t, i) => { const c = g.ctx, op = .25 + Math.abs(Math.sin(t * 5 + i)) * .4; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 7, op, TAU - op); c.closePath(); c.fillStyle = '#7a4fb0'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke(); };
/** Vloeistof in het putje: erin, eruit bij het spoelen, weer erin. */
const vol = t => F(t, 3.4, 4.6) * (1 - F(t, 8, 9)) + F(t, 10.6, 11.6) * (1 - F(t, 14.6, 15.6)) + F(t, 16.2, 17.2);
function elisa(g, t, o) {
  vlak(g, '#f4f7fb'); const c = g.ctx, kleur = F(t, 18, 22.4), spoel1 = F(t, 8, 9.4), spoel2 = F(t, 14.6, 15.9);
  PUT.forEach(({ x: X, wel }, p) => {
    c.save(); c.beginPath(); c.roundRect(X, 48, B, 250, [0, 0, 26, 26]); c.clip(); c.fillStyle = '#fff'; c.fillRect(X, 48, B, 250);
    const y0 = 298 - 178 * vol(t), k = wel ? kleur : 0; c.fillStyle = `rgb(${Math.round(meng(232, 122, k))},${Math.round(meng(242, 194, k))},${Math.round(meng(250, 240, k))})`; if (vol(t) > .01) c.fillRect(X, y0, B, 300 - y0);
    // het antigeen zit vast op de bodem
    PX.forEach(x => antigeen(g, X + x, 286, 10));
    // passende antistoffen: binden met een arm aan het antigeen
    if (wel) PX.slice(0, 4).forEach((x, i) => { const s = 3.8 + i * .4, f = F(t, s, s + 2.4), [a, b] = zweef(t, i, 5); if (f > 0) antistof(g, X + meng(30 + i * 44, x + 9, f) + a * (1 - f), meng(60, 266, f) + b * (1 - f), Math.PI * f, 1, EERSTE); });
    // andere antistoffen: binden niet en spoelen weg
    if (spoel1 < 1) for (let i = 0; i < (wel ? 3 : 7); i++) { const s = 3.7 + i * .25, f = F(t, s, s + 2), [a, b] = zweef(t, i + 4, 8); if (f > 0) doorzicht(g, 1 - spoel1, () => antistof(g, X + 26 + ((i * 61 + (wel ? 40 : 0)) % 150) + a, meng(60, 142 + (i * 37) % 86, f) + b - spoel1 * 110, i * 1.3 + t * .3, 1, ANDER)); }
    // tweede antistof met enzym: past op de steel van een antistof
    for (let i = 0; i < 5; i++) { const s = 10.8 + i * .35, f = F(t, s, s + 2.4), [a, b] = zweef(t, i + 11, 6), vast = wel && i < 4, weg = vast ? 0 : spoel2; if (f <= 0 || weg >= 1) continue; const tx = vast ? PX[i] + 9 : 34 + i * 34, ty = vast ? 236 : 150 + (i * 31) % 74, los = vast ? 1 - f : 1, x = X + meng(30 + i * 34, tx, f) + a * los, y = meng(60, ty, f) + b * los - weg * 110, h = vast ? Math.PI * f : i * 1.1 + t * .25; doorzicht(g, 1 - weg, () => { antistof(g, x, y, h, 1, TWEEDE); enzym(g, x - Math.sin(h) * 20, y + Math.cos(h) * 20, t, i); }); }
    // kleurloze stof wordt blauw bij het enzym
    for (let i = 0; i < 26; i++) { const s = 16.6 + i * .05, f = F(t, s, s + 1), [a, b] = zweef(t, i + 20, 6), om = wel ? F(t, 18 + (i % 13) * .3, 18.8 + (i % 13) * .3) : 0; if (f > 0) doorzicht(g, f, () => { const x = X + 16 + ran(i, 1) * 166 + a, y = 134 + ran(i, 2) * 74 + b; g.bol(x, y, 4.2, '#fff', '#8a97ad', 1.2); if (om > 0) doorzicht(g, om, () => g.bol(x, y, 4.2, KLEURSTOF, '#0f5c92', 1.2)); }); }
    c.restore(); g.lijn([[X, 46], [X, 272], [X + 3, 284], [X + 12, 294], [X + 26, 298], [X + B - 26, 298], [X + B - 12, 294], [X + B - 3, 284], [X + B, 272], [X + B, 46]], INK, 3);
    if (!o.mini) { g.tekst(wel ? 'bloed van P' : 'bloed van Q', X + B / 2, 34, { uitlijn: 'center', grootte: 16 }); if (t > 22.2) g.tekst(wel ? 'blauw: antistof aanwezig' : 'kleurloos: geen antistof', X + B / 2, 90, { uitlijn: 'center', grootte: 14, achter: true }); }
    if (!o.mini && ((t > 8 && t < 9.8) || (t > 14.6 && t < 16.2))) g.tekst('spoelen', X + B / 2, 90, { uitlijn: 'center', grootte: 16, kleur: g.K.blauw, achter: true });
  });
  if (t < 3.4) lb(g, o, 'antigeen van het virus', 230, 322); if (t > 6 && t < 8) { lb(g, o, 'past', 116, 322); lb(g, o, 'past niet', 342, 322); } if (t > 12.6 && t < 14.6) lb(g, o, 'tweede antistof met enzym', 230, 322); if (t > 16.8 && t < 18) lb(g, o, 'kleurloze stof', 230, 322);
}
export const TESTPROCES = {
  elisa: { l: 25, naam: 'twee putjes van een antistoffentest', s: [[0, 'Op de bodem van elk putje zit antigeen van het virus.'], [3.4, 'Er komt bloedplasma bij. Alleen passende antistoffen binden aan het antigeen.'], [8, 'Spoelen. Alles wat niet vastzit, gaat weg.'], [10.6, 'Nu een tweede antistof. Die past op de steel van de eerste en draagt een enzym.'], [14.6, 'Weer spoelen. Daarna komt er een kleurloze stof in het putje.'], [18, 'Het enzym maakt die stof blauw. Blauw betekent: de antistof zat in het bloed.']], teken: elisa }
};

/* ---------- antistoffen in de tijd en de uitslag ---------- */
const NAAM = ['IgM', 'IgG', 'EBNA'], KOL = [['igm', 'IgM', 'tegen de mantel'], ['igg', 'IgG', 'tegen de mantel'], ['ebna', 'IgG', 'tegen EBNA']];
function putje(g, x, y, r, plus, dicht = 1) { g.bol(x, y, r, '#fff', INK, 2.4); if (plus) doorzicht(g, dicht, () => g.bol(x, y, r - 4, KLEURSTOF, null)); g.tekst(plus === null ? '?' : plus ? '+' : '−', x, y + r * .36, { uitlijn: 'center', grootte: r * 1.05, kleur: plus ? '#fff' : INK }); }
/** S.wie: 'besmet' of 'nooit' · S.week: vaste week, anders loopt de tijd · S.rijen: [[naam, [IgM, IgG, EBNA]], …] = alleen de plaat · S.letters: P, Q, R bij de lijnen */
export function ebv(g, S) {
  const n = S.rijen?.length, h = n ? Math.min(104, 300 / n) : 0;   // de plaat is zo hoog als nodig: dan blijft hij ook op een telefoon leesbaar
  g.kader(460, n ? 136 + h * n : 440, () => {
    const K = g.K;
    if (S.rijen) {
      const y0 = 112; g.vak(78, 92, 374, h * n + 8, 16, '#eef3fa', '#9aa5b8', 2); KOL.forEach(([, a, b], j) => { const x = 146 + j * 119; g.tekst(a, x, 52, { uitlijn: 'center', grootte: 19 }); g.tekst(b, x, 74, { uitlijn: 'center', grootte: 14, kleur: K.soft }); });
      S.rijen.forEach(([naam, u], i) => { const y = y0 + h * i + h / 2 - 16; g.tekst(naam, 70, y + 6, { uitlijn: 'right', grootte: 17 }); u.forEach((p, j) => putje(g, 146 + j * 119, y, Math.min(34, h * .4), S.vraag && !S.toon ? null : !!p)); });
      g.tekst('+ blauw: antistof gevonden     − kleurloos: niet gevonden', 230, 126 + h * n, { uitlijn: 'center', grootte: 14 }); return;
    }
    const E = M.EBV_DUUR, wie = S.wie || 'besmet', leeg = S.vraag && !S.letters, w = S.letters || leeg ? E : S.week ?? (S.stil || g.RM ? E : Math.min(E, Math.max(0, (g.t - .6) * 2.4))), b = { x: 24, y: 40, w: 424, h: 226 };
    const { X, Y } = g.assen(b, { xmin: 0, xmax: E, ymin: 0, ymax: 7, xt: [0, 4, 8, 12, 16, 20, 24], yt: [], xl: 'weken na de eerste klachten' }); g.tekst('hoeveelheid antistof in het bloed', 14, 26, { grootte: 14 });
    g.ctx.fillStyle = 'rgba(79,90,110,.10)'; g.ctx.fillRect(b.x, Y(1), b.w, Y(0) - Y(1)); g.lijn([[b.x, Y(1)], [b.x + b.w, Y(1)]], K.soft, 1.6, [6, 5]); g.tekst('te weinig om te meten', b.x + b.w - 6, Y(0) - 9, { uitlijn: 'right', grootte: 13, kleur: K.soft });
    if (!leeg) {
      const r = Array.from({ length: E * 5 + 1 }, (_, i) => ({ t: i / 5, ...M.ebv(i / 5, wie) })), d = r.filter(p => p.t <= w + 1e-6), nu = M.ebv(w, wie);
      Object.keys(KT).forEach((k, i) => { const kl = S.letters ? INK : KT[k], s = [[], [11, 5], [3, 5]][i]; g.lijn(r.map(p => [X(p.t), Y(p[k])]), S.letters ? 'rgba(0,0,0,0)' : `${KT[k]}2e`, 2.4); g.lijn(d.map(p => [X(p.t), Y(p[k])]), kl, 3.6, s); if (!S.letters) g.bol(X(w), Y(nu[k]), 5, KT[k], INK, 1); });
      if (S.letters) [['P', 'igg', 8, -12], ['Q', 'igm', 2.6, -12], ['R', 'ebna', 18, -12]].forEach(([n, k, t, q]) => g.tekst(n, X(t) + (n === 'Q' ? 30 : 0), Y(M.ebv(t)[k]) + (n === 'Q' ? 30 : q), { uitlijn: 'center', grootte: 20, achter: true }));
      else { g.lijn([[X(w), b.y], [X(w), b.y + b.h]], K.soft, 1.4, [4, 4]); }
    }
    if (S.letters) return; const u = leeg ? [null, null, null] : M.uitslag(w, wie); if (!leeg) g.tekst(`week ${Math.floor(w + 1e-6)}`, 14, 324, { grootte: 18, kleur: K.vak });
    g.vak(100, 304, 346, 130, 14, '#eef3fa', '#9aa5b8', 2); KOL.forEach(([k, a, c2], j) => { const x = 158 + j * 115; g.tekst(a, x, 324, { uitlijn: 'center', grootte: 16, kleur: leeg ? INK : KT[k] }); g.tekst(c2, x, 341, { uitlijn: 'center', grootte: 13, kleur: K.soft }); putje(g, x, 388, 30, u[j]); }); g.tekst('uitslag', 14, 392, { grootte: 15 });
  });
}
/** De uitslag in woorden, voor de schermlezer. */
export const leesPlaat = (naam, u) => `${naam}: ${u.map((p, i) => `${NAAM[i]} ${p ? 'positief' : 'negatief'}`).join(', ')}`;

/* ---------- animatie onder "Ik snap het nog niet": een blauwe plek en een litteken ----------
   De blauwe plek staat voor IgM (verdwijnt), het litteken voor IgG (blijft). */
const FASEN = [
  { plek: 1, wond: 1, tijd: 'dag 1', tekst: 'Je bent net gevallen. Je hebt een blauwe plek en een wondje.' },
  { plek: .55, wond: .45, tijd: 'week 2', tekst: 'De blauwe plek wordt lichter. Het wondje gaat dicht.' },
  { plek: 0, wond: 0, tijd: 'week 6', tekst: 'De blauwe plek is weg, net als IgM. Er blijft een litteken, net als IgG.' },
  { plek: 0, wond: 0, tijd: 'jaren later', tekst: 'Het litteken is er nog. Je ziet dat je ooit gevallen bent, maar niet wanneer.' }
];
export function littekenBeeld(t) {
  const q = Math.min(3, Math.max(0, t) * 3), i = Math.min(3, Math.floor(q + 1e-9)), z = F(q - i, .35, 1), A = FASEN[i], N = FASEN[Math.min(3, i + 1)], plek = meng(A.plek, N.plek, z), wond = meng(A.wond, N.wond, z), r = v => v.toFixed(2);
  let s = `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<path d="M0 66C110 56 240 58 360 74v62C240 150 110 152 0 146z" fill="#efc7a5"/><path d="M0 66C110 56 240 58 360 74M0 146c110 6 240 4 360-10" stroke="${INK}" stroke-width="2" fill="none"/><text x="10" y="112" font-size="14" fill="${INK}">arm</text>`;
  if (plek > .01) { const g = 1 - plek; s += `<ellipse cx="112" cy="106" rx="${r(34 - 6 * g)}" ry="${r(23 - 4 * g)}" fill="rgb(${Math.round(meng(88, 176, g))},${Math.round(meng(74, 160, g))},${Math.round(meng(150, 80, g))})" opacity="${r(Math.min(.85, plek * 1.1))}"/>`; }
  s += `<path d="M206 88c8 10 4 22 12 34" stroke="#c98f7c" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M206 88c8 10 4 22 12 34" stroke="#f8e3d6" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  if (wond > .01) s += `<path d="M206 88c8 10 4 22 12 34" stroke="#9c2b20" stroke-width="${r(4 + 8 * wond)}" stroke-linecap="round" fill="none" opacity="${r(Math.min(1, wond * 1.6))}"/>`;
  s += `<path d="M112 ${plek > .1 ? 82 : 100}V48" stroke="${INK}" stroke-width="1.4"/><text x="112" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${plek > .1 ? 'blauwe plek' : 'niets meer te zien'}</text><path d="M210 84V48" stroke="${INK}" stroke-width="1.4"/><text x="232" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${wond > .2 ? 'wondje' : 'litteken'}</text>`;
  s += `<text x="180" y="176" text-anchor="middle" font-size="18" font-weight="700" fill="#15803d">${(z > .5 ? N : A).tijd}</text>`;
  s += `<text x="112" y="206" text-anchor="middle" font-size="15" fill="${INK}">lijkt op <tspan font-weight="700">IgM</tspan></text><text x="250" y="206" text-anchor="middle" font-size="15" fill="${INK}">lijkt op <tspan font-weight="700">IgG</tspan></text>`;
  return { svg: s + '</svg>', tekst: A.tekst };
}
if (typeof window !== 'undefined' && window.UitlegHulp) window.UitlegHulp.animaties['blauwe-plek'] = { duur: 15000, fasen: 4, naam: 'Een arm met een blauwe plek en een wondje. De blauwe plek verdwijnt. Het wondje wordt een litteken en dat blijft.', teken: littekenBeeld };
