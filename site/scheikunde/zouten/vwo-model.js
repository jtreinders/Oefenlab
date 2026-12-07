/* =====================================================================
   Zouten havo/vwo – het model
   Hydraten (kristalwater), molaire massa's, ionconcentraties, oplossingen
   maken en (vwo) rekenen aan neerslagreacties. Ionen, formules en de
   oplosbaarheidstabel komen uit kern.js (de vmbo-versie van het lab).
   ===================================================================== */
import * as Z from './kern.js';
export {Z};

export const kies = a => a[Math.floor(Math.random() * a.length)];
export const hussel = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const tussen = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const rond = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
export const komma = (x, d = 1) => rond(x, d).toFixed(d).replace('.', ',');
const SUB = '₀₁₂₃₄₅₆₇₈₉';
export const mooi = f => f.replace(/\d/g, d => SUB[d]);
const ascii = f => f.replace(/[₀-₉]/g, d => SUB.indexOf(d));

/* Atoommassa's (BINAS, afgerond op twee decimalen) */
export const ATOOM = {H: 1.008, C: 12.01, N: 14.01, O: 16.00, Na: 22.99, Mg: 24.31, Al: 26.98, P: 30.97, S: 32.06, Cl: 35.45, K: 39.10, Ca: 40.08,
  Fe: 55.85, Cu: 63.55, Zn: 65.38, Br: 79.90, Ag: 107.87, Cd: 112.41, I: 126.90, Ba: 137.33, Hg: 200.59, Pb: 207.2};
/* Molaire massa van een formule, ook met haakjes, subscripts en ·n H2O */
export function molmassa(f) {
  const [zout, water] = ascii(f).split('·');
  let i = 0; const s = zout;
  function groep() {
    let m = 0;
    while (i < s.length && s[i] !== ')') {
      let deel;
      if (s[i] === '(') { i++; deel = groep(); i++; }
      else { const r = /^[A-Z][a-z]?/.exec(s.slice(i)); if (!r || !(r[0] in ATOOM)) throw new Error('onbekend: ' + f); deel = ATOOM[r[0]]; i += r[0].length; }
      const n = /^\d+/.exec(s.slice(i)); if (n) i += n[0].length;
      m += deel * (n ? +n[0] : 1);
    }
    return m;
  }
  let m = groep();
  if (water) { const n = /^(\d*)H2O$/.exec(water.trim()); m += (n[1] ? +n[1] : 1) * MW; }
  return m;
}
export const MW = 18.02;   // water, zoals in BINAS

/* ---------------------------------------------------------------------
   Hydraten. p, n = ionen uit kern.js; w = aantal watermoleculen.
   --------------------------------------------------------------------- */
export const GRIEKS = ['', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca'];
export const HYDRATEN = [
  {p: 'cu', n: 'so4', w: 5, roep: 'blauw kopersulfaat', kleur: ['#2f7fc1', '#f1f1ec'], opm: 'blauw; watervrij is het wit'},
  {p: 'na', n: 'co3', w: 10, roep: 'soda', kleur: ['#f4f4ef', '#f4f4ef']},
  {p: 'ca', n: 'so4', w: 2, roep: 'gips', kleur: ['#f4f4ef', '#f4f4ef']},
  {p: 'mg', n: 'so4', w: 7, roep: 'bitterzout', kleur: ['#f4f4ef', '#f4f4ef']},
  {p: 'na', n: 'so4', w: 10, roep: 'glauberzout', kleur: ['#f4f4ef', '#f4f4ef']},
  {p: 'ca', n: 'cl', w: 6, kleur: ['#f4f4ef', '#f4f4ef']},
  {p: 'fe', n: 'so4', w: 7, kleur: ['#a7d3a1', '#f1f1ec'], opm: 'lichtgroen'},
  {p: 'zn', n: 'so4', w: 7, kleur: ['#f4f4ef', '#f4f4ef']},
  {p: 'ba', n: 'cl', w: 2, kleur: ['#f4f4ef', '#f4f4ef']},
  {p: 'al', n: 'cl', w: 6, kleur: ['#f4f4ef', '#f4f4ef']},
];
export const hFormule = h => `${Z.formule(h.p, h.n)}·${h.w}H₂O`;
export const hFormuleAscii = h => ascii(Z.formule(h.p, h.n)) + '·' + h.w + 'H2O';
export const hNaam = h => `${Z.zoutNaam(h.p, h.n)}-${h.w}-water`;
export const hNaamGrieks = h => `${Z.zoutNaam(h.p, h.n)}${GRIEKS[h.w]}hydraat`;
export const hNamen = h => [hNaam(h), hNaamGrieks(h), `${Z.zoutNaam(h.p, h.n)} ${GRIEKS[h.w]}hydraat`, `${Z.zoutNaam(h.p, h.n)}-${GRIEKS[h.w]}hydraat`];
export const hM = h => molmassa(hFormuleAscii(h));
export const zM = (p, n) => molmassa(ascii(Z.formule(p, n)));
/* Oplosvergelijking van een hydraat */
export const hOplos = h => { const [a, b] = Z.verhouding(h.p, h.n); const c = k => k === 1 ? '' : k + ' ';
  return `${hFormule(h)}(s) → ${c(a)}${Z.ionF(Z.pos(h.p), true)}(aq) + ${c(b)}${Z.ionF(Z.neg(h.n), false)}(aq) + ${h.w} H₂O(l)`; };

/* Kristalwater bepalen: verhitten tot het water weg is */
export function genKristalwater() {
  const h = kies(HYDRATEN), mol = rond(0.005 + Math.random() * 0.02, 4);
  const mH = rond(mol * hM(h), 3), mZ = rond(mol * zM(h.p, h.n), 3), mW = rond(mH - mZ, 3);
  const nW = mW / MW, nZ = mZ / zM(h.p, h.n);
  return {h, mH, mZ, mW, nW, nZ, x: nW / nZ};
}

/* ---------------------------------------------------------------------
   Ionconcentraties en oplossingen maken
   --------------------------------------------------------------------- */
export const GOEDE_ZOUTEN = (() => { const l = []; for (const P of Z.POS) for (const N of Z.NEG) if (Z.oplosbaarheid(P.id, N.id) === 'g' && !P.zwaar && N.id !== 's2' && N.id !== 'oh') l.push([P.id, N.id]); return l; })();
export function genConcentratie() {
  const [p, n] = kies(GOEDE_ZOUTEN), M_ = zM(p, n), V = kies([100.0, 250.0, 500.0, 1000.0]);
  const c = kies([0.050, 0.100, 0.150, 0.200, 0.250, 0.300]);
  const m = rond(c * V / 1000 * M_, 2);
  const cz = m / M_ / (V / 1000), [a, b] = Z.verhouding(p, n);
  const welk = Math.random() < 0.5 ? 'pos' : 'neg';
  return {p, n, M: M_, V, m, cz, a, b, welk, cIon: cz * (welk === 'pos' ? a : b)};
}
export function genOplossingMaken() {
  const h = Math.random() < 0.6 ? kies(HYDRATEN) : null;
  const [p, n] = h ? [h.p, h.n] : kies(GOEDE_ZOUTEN);
  const V = kies([100.0, 250.0, 500.0]), c = kies([0.050, 0.100, 0.200, 0.250]);
  const M_ = h ? hM(h) : zM(p, n);
  return {h, p, n, V, c, M: M_, mol: c * V / 1000, m: c * V / 1000 * M_};
}

/* ---------------------------------------------------------------------
   Neerslag (vwo): twee oplossingen samenvoegen, één ion in overmaat
   --------------------------------------------------------------------- */
export const NEERSLAGEN = [
  {p: 'ag', n: 'cl', van: [['ag', 'no3'], ['na', 'cl']]},
  {p: 'ba', n: 'so4', van: [['ba', 'cl'], ['na', 'so4']]},
  {p: 'ca', n: 'co3', van: [['ca', 'cl'], ['na', 'co3']]},
  {p: 'pb', n: 'i', van: [['pb', 'no3'], ['k', 'i']]},
  {p: 'cu', n: 'oh', van: [['cu', 'so4'], ['na', 'oh']]},
  {p: 'mg', n: 'oh', van: [['mg', 'cl'], ['k', 'oh']]},
  {p: 'ag', n: 'co3', van: [['ag', 'no3'], ['k', 'co3']]},
  {p: 'ca', n: 'po4', van: [['ca', 'cl'], ['na', 'po4']]},
];
export function genNeerslag() {
  const ns = kies(NEERSLAGEN), [a, b] = Z.verhouding(ns.p, ns.n);
  const [z1, z2] = ns.van, [a1] = Z.verhouding(...z1), [, b2] = Z.verhouding(...z2);
  const V1 = kies([20.0, 25.0, 50.0]), V2 = kies([20.0, 25.0, 50.0]), c1 = kies([0.100, 0.200, 0.250]), c2 = kies([0.100, 0.150, 0.200]);
  const nPos = c1 * V1 * a1, nNeg = c2 * V2 * b2;      // mmol ionen
  const nZout = Math.min(nPos / a, nNeg / b);            // mmol neerslag
  const beperkend = nPos / a <= nNeg / b ? 'pos' : 'neg';
  if (Math.abs(nPos / a - nNeg / b) < 0.05) return genNeerslag();
  const Mz = zM(ns.p, ns.n), massa = nZout * Mz;         // mg
  const over = beperkend === 'pos' ? {ion: 'neg', mmol: nNeg - nZout * b} : {ion: 'pos', mmol: nPos - nZout * a};
  return {ns, a, b, z1, z2, a1, b2, V1, V2, c1, c2, nPos, nNeg, nZout, beperkend, Mz, massa, over, cOver: over.mmol / (V1 + V2)};
}
export const neerslagVgl = ns => { const [a, b] = Z.verhouding(ns.p, ns.n); const c = k => k === 1 ? '' : k + ' ';
  return `${c(a)}${Z.ionF(Z.pos(ns.p), true)}(aq) + ${c(b)}${Z.ionF(Z.neg(ns.n), false)}(aq) → ${Z.formule(ns.p, ns.n)}(s)`; };
