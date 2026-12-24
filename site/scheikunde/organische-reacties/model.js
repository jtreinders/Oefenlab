/* =====================================================================
   Organische reacties (havo/vwo) – het model
   Substitutie, additie, eliminatie, kraken, verbranding en (vwo)
   oxidatie van alkanolen. Stoffen zijn beschrijvingen ('specs') zoals in
   ../naamgeving/model.js; namen en formules komen uit die motor.
   ===================================================================== */
import * as N from '../naamgeving/model.js';

let RNG = Math.random;
export const zetRandom = f => { RNG = f; };
const ri = (a, b) => a + Math.floor(RNG() * (b - a + 1));
export const kies = l => l[Math.floor(RNG() * l.length)];
export const hussel = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RNG() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kopie = s => JSON.parse(JSON.stringify(s));
export const naam = s => N.naamVan(s);
export const formule = s => N.formule(s).tekst;
const uniek = l => { const z = new Map(); for (const s of l) { const n = naam(s); if (n && !z.has(n)) z.set(n, s); } return [...z.values()]; };

/* ---------- stoffen ---------- */
export const alkaan = (n, groepen = []) => ({n, groepen, bindingen: {}});
export const alkeen = (n, p, groepen = []) => ({n, groepen, bindingen: {[p]: 2}});
export const alkanol = (n, p, groepen = []) => ({n, groepen: [{p, g: 'OH'}, ...groepen], bindingen: {}});
export const HALO = {Cl: {mol: 'Cl₂', zuur: 'HCl', naam: 'chloor'}, Br: {mol: 'Br₂', zuur: 'HBr', naam: 'broom'}};

/* ---------- substitutie: alkaan + X₂ (licht) → halogeenalkaan + HX ---------- */
export function substitutie(s, X) {
  const prod = uniek(Array.from({length: s.n}, (_, i) => ({...kopie(s), groepen: [...kopie(s.groepen), {p: i + 1, g: X}]})).filter(t => N.benoem(t).ok));
  return {type: 'substitutie', start: s, reagens: HALO[X].mol, bij: HALO[X].zuur, producten: prod, voorwaarde: 'onder invloed van licht (UV)'};
}
/* ---------- additie aan een C=C ---------- */
export const ADD = {
  H2: {mol: 'H₂', naam: 'waterstof', g: [null, null]},
  Cl2: {mol: 'Cl₂', naam: 'chloor', g: ['Cl', 'Cl']},
  Br2: {mol: 'Br₂', naam: 'broom', g: ['Br', 'Br']},
  HCl: {mol: 'HCl', naam: 'waterstofchloride', g: ['Cl', null]},
  HBr: {mol: 'HBr', naam: 'waterstofbromide', g: ['Br', null]},
  H2O: {mol: 'H₂O', naam: 'water', g: ['OH', null]},
};
export function additie(s, R) {
  const p = +Object.keys(s.bindingen).find(k => s.bindingen[k] === 2), a = ADD[R], uit = [];
  for (const [x, y] of [[p, p + 1], [p + 1, p]]) {
    const t = kopie(s); delete t.bindingen[p];
    if (a.g[0]) t.groepen.push({p: x, g: a.g[0]}); if (a.g[1]) t.groepen.push({p: y, g: a.g[1]});
    uit.push(t);
  }
  const producten = uniek(uit);
  /* Hoofdproduct (regel van Markovnikov): bij HX en H₂O komt X of OH vooral op het C-atoom met de meeste C-buren. Gelijk aantal buren: geen hoofdproduct. */
  let hoofd = null;
  if (producten.length > 1 && a.g[0] && !a.g[1]) {
    const buren = c => (c > 1 ? 1 : 0) + (c < s.n ? 1 : 0);
    if (buren(p) !== buren(p + 1)) { const x = buren(p) > buren(p + 1) ? p : p + 1; hoofd = producten.find(t => t.groepen.some(g => g.p === x && g.g === a.g[0])) || null; }
  }
  return {type: 'additie', start: s, reagens: a.mol, bij: null, producten, hoofd, voorwaarde: R === 'H2' ? 'met een katalysator (platina of nikkel)' : R === 'H2O' ? 'met een zuur als katalysator' : ''};
}
/* ---------- eliminatie: alkanol → alkeen + H₂O ---------- */
export function eliminatie(s) {
  const oh = s.groepen.find(g => g.g === 'OH'), rest = s.groepen.filter(g => g !== oh), uit = [];
  for (const q of [oh.p - 1, oh.p + 1]) if (q >= 1 && q <= s.n) { const lo = Math.min(q, oh.p); const t = {n: s.n, groepen: kopie(rest), bindingen: {...s.bindingen, [lo]: 2}}; if (N.benoem(t).ok) uit.push(t); }
  return {type: 'eliminatie', start: s, reagens: null, bij: 'H₂O', producten: uniek(uit), voorwaarde: 'verhitten met een zuur als katalysator'};
}
/* ---------- kraken: alkaan → kleiner alkaan + alkeen ---------- */
export function kraken(n, k) {
  return {type: 'kraken', start: alkaan(n), reagens: null, bij: null, producten: [alkaan(n - k), alkeen(k, 1)], voorwaarde: 'hoge temperatuur en een katalysator'};
}
/* ---------- verbranding ---------- */
const ggd = (a, b) => b ? ggd(b, a % b) : a;
export function verbranding(s, volledig = true) {
  const t = N.formule(s).tel, C = t.C, H = t.H, O = t.O || 0;
  // a CxHyOz + b O₂ → c CO₂ (of CO) + d H₂O
  const oPerC = volledig ? 2 : 1;
  let a = 1, b2 = oPerC * C + H / 2 - O;       // b2 = 2b (O-atomen die O₂ moet leveren)
  let f = 1; while ((b2 * f) % 2 || (H * f) % 2) f++;
  a *= f; const b = b2 * f / 2, c = C * f, d = H * f / 2;
  const g = [a, b, c, d].reduce(ggd);
  const [A, B, Cc, D] = [a, b, c, d].map(x => x / g);
  const k = n => n === 1 ? '' : n + ' ';
  return {type: 'verbranding', start: s, a: A, b: B, c: Cc, d: D, volledig,
    vgl: `${k(A)}${formule(s)} + ${k(B)}O₂ → ${k(Cc)}${volledig ? 'CO₂' : 'CO'} + ${k(D)}H₂O`, voorwaarde: volledig ? 'genoeg zuurstof' : 'te weinig zuurstof'};
}
/* ---------- oxidatie van alkanolen (vwo) ---------- */
export function soortAlkanol(s) {
  const oh = s.groepen.find(g => g.g === 'OH'), G = N.graaf(s), a = oh.p - 1;
  const c = G.at[a].nb.length;
  return c <= 1 ? 'primair' : c === 2 ? 'secundair' : 'tertiair';
}
export function oxidatie(s) {
  const oh = s.groepen.find(g => g.g === 'OH'), rest = s.groepen.filter(g => g !== oh), soort = soortAlkanol(s);
  if (soort === 'tertiair') return {type: 'oxidatie', start: s, soort, producten: [], voorwaarde: 'een tertiair alkanol wordt niet geoxideerd'};
  const een = {n: s.n, groepen: [...kopie(rest), {p: oh.p, g: 'O'}], bindingen: {}};
  const uit = [een];
  if (soort === 'primair') uit.push({n: s.n, groepen: [...kopie(rest), {p: oh.p, g: 'O'}, {p: oh.p, g: 'OH'}], bindingen: {}});
  return {type: 'oxidatie', start: s, soort, producten: uit, voorwaarde: soort === 'primair' ? 'eerst een aldehyde, bij verder oxideren een alkaanzuur' : 'er ontstaat een keton'};
}

/* verestering: alkaanzuur + alkanol → ester + water (alleen voor de uitlegstap; onvertakt) */
export function verestering(nZuur, nAlk) {
  const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const keten = n => n === 1 ? 'CH₃' : 'CH₃' + '–CH₂'.repeat(n - 1), stam = ['', 'meth', 'eth', 'prop', 'but', 'pent'];
  const zuur = nZuur === 1 ? 'H' : keten(nZuur - 1);
  const alk = nAlk === 1 ? 'CH₃' : 'CH₂–'.repeat(nAlk - 1) + 'CH₃';
  return {type: 'condensatie', bij: 'H₂O', voorwaarde: 'zwavelzuur (katalysator)',
    zuur: {naam: stam[nZuur] + 'aanzuur', links: zuur}, alkanol: {naam: stam[nAlk] + 'anol', rechts: alk},
    ester: {naam: `${stam[nAlk]}yl${stam[nZuur]}anoaat`},
    vgl: `C${nZuur > 1 ? sub(nZuur) : ''}H${sub(2 * nZuur)}O₂ + C${nAlk > 1 ? sub(nAlk) : ''}H${sub(2 * nAlk + 2)}O ⇌ C${sub(nZuur + nAlk)}H${sub(2 * (nZuur + nAlk))}O₂ + H₂O`};
}

/* ---------- beschrijving van een reactie in woorden en formules ---------- */
export const TYPES = {
  substitutie: 'Een H-atoom wordt vervangen door een ander atoom (hier een halogeen). Er ontstaat ook een waterstofhalogenide.',
  additie: 'Een molecuul wordt aan de dubbele binding gekoppeld. De C=C wordt een enkele binding; de twee moleculen worden samen één molecuul.',
  eliminatie: 'Uit een molecuul wordt een klein molecuul (hier H₂O) afgesplitst. Er ontstaat een dubbele binding.',
  kraken: 'Een lang molecuul wordt in kleinere moleculen gesplitst. Er ontstaat altijd ook een alkeen.',
  verbranding: 'Reactie met zuurstof. Bij volledige verbranding ontstaan CO₂ en H₂O.',
  oxidatie: 'Een alkanol reageert met een oxidator: een primair alkanol geeft een aldehyde en daarna een alkaanzuur, een secundair alkanol een keton.',
  condensatie: 'Twee moleculen koppelen en er komt een klein molecuul (meestal water) vrij, zoals bij verestering.',
};
export function vergelijking(r) {
  if (r.type === 'verbranding') return r.vgl;
  if (r.type === 'oxidatie') return r.producten.length ? `${naam(r.start)} → ${r.producten.map(naam).join(' → ')}` : `${naam(r.start)}: geen reactie`;
  const f = formule(r.start), p = r.producten.length ? formule(r.producten[0]) : '—';
  if (r.type === 'kraken') return `${f} → ${formule(r.producten[0])} + ${formule(r.producten[1])}`;
  return `${f}${r.reagens ? ' + ' + r.reagens : ''} → ${p}${r.bij ? ' + ' + r.bij : ''}`;
}

/* =====================================================================
   Vraaggeneratoren
   ===================================================================== */
export function genSubstitutie() { const n = ri(2, 4); return substitutie(alkaan(n), kies(['Cl', 'Br'])); }
export function genAdditie() {
  const n = ri(2, 5), p = n === 2 ? 1 : ri(1, n - 1), s = alkeen(n, p), R = kies(Object.keys(ADD));
  return additie(s, R);
}
export function genEliminatie() { const n = ri(2, 5), p = ri(1, n); return eliminatie(alkanol(n, p)); }
export function genKraken() { const n = ri(8, 14), k = ri(2, 4); return kraken(n, k); }
export function genVerbranding() {
  const s = kies([alkaan(ri(1, 8)), alkeen(ri(2, 6), 1), alkanol(ri(1, 4), 1)]);
  return verbranding(s, RNG() < .75);
}
export function genOxidatie() {
  const keuze = kies(['primair', 'secundair', 'tertiair']);
  const s = keuze === 'primair' ? alkanol(ri(1, 4), 1) : keuze === 'secundair' ? alkanol(ri(3, 5), 2) : alkanol(ri(3, 4), 2, [{p: 2, g: 'me'}]);
  return oxidatie(s);
}
export function genType() {
  return kies([genSubstitutie, genAdditie, genEliminatie, genKraken, genVerbranding])();
}
