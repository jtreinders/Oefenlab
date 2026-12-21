/* =====================================================================
   Kern- en deeltjesprocessen – rekenkern en vraaggenerators (geen DOM).
   Geladen door index.html en getest met
   node --test bronnen/kern-deeltjesprocessen/tests/model.test.mjs
   ===================================================================== */
/* ---------------------------------------------------------------- getallen */
const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
export const supStr = n => String(n).split('').map(c => SUP[c] || c).join('');
/** Getal met komma, wetenschappelijk als het groot of klein is: 6,67 × 10⁻¹¹ */
export function fmt(x, sig = 3) {
  if (x === null || x === undefined || !Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const neg = x < 0, a = Math.abs(x);
  let e = Math.floor(Math.log10(a)), txt;
  if (e >= -2 && e < 5) {
    const d = Math.max(0, sig - 1 - e);
    txt = a.toFixed(d);
    if (d > 0 && Number(txt) >= 10 ** (e + 1) && sig - 2 - e >= 0) txt = a.toFixed(Math.max(0, sig - 2 - e));
    txt = txt.replace('.', ',');
  } else {
    let m = (a / 10 ** e).toFixed(sig - 1);
    if (Number(m) >= 10) { e++; m = (a / 10 ** e).toFixed(sig - 1); }
    txt = m.replace('.', ',') + ' × 10' + supStr(e);
  }
  return (neg ? '−' : '') + txt;
}
export const fmtE = (x, eenheid, sig = 3) => fmt(x, sig) + (eenheid ? ' ' + eenheid : '');
/** Getal zoals in een Coach-model: punt als decimaalteken, E-notatie. */
export function coachGetal(x) {
  if (!Number.isFinite(x)) return '0';
  const a = Math.abs(x);
  if (a !== 0 && (a < 0.01 || a >= 1e5)) return x.toExponential(2).replace('e+', 'E').replace('e-', 'E-');
  return String(+x.toPrecision(4));
}
/** Getal zoals in Nederlandse Excel: komma als decimaalteken. */
export const excelGetal = x => coachGetal(x).replace('.', ',');

export function leesGetal(invoer) {
  if (invoer === null || invoer === undefined) return NaN;
  let s = String(invoer).trim().replace(/[−–]/g, '-').replace(/\s+/g, '');
  const terug = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
  s = s.replace(/10([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, p) => '10^' + p.split('').map(c => terug[c]).join(''));
  s = s.replace(/,/g, '.');
  s = s.replace(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:[x×*·⋅])10\^?\(?([+-]?\d+)\)?/i, '$1e$2');
  s = s.replace(/^([+-]?)10\^\(?([+-]?\d+)\)?/, '$11e$2');
  const m = s.match(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);
  if (!m) return NaN;
  const rest = s.slice(m[0].length);
  if (rest && !/^[a-zA-Zµ°%/²³^·*\-0-9()]*$/.test(rest)) return NaN;
  if (rest && /^\d/.test(rest)) return NaN;
  return parseFloat(m[0]);
}
export const dichtbij = (a, b, tol = 0.03) => Number.isFinite(a) && Math.abs(a - b) <= tol * Math.abs(b) + 1e-300;

export function controleer(stap, invoer) {
  const v = leesGetal(invoer);
  if (!Number.isFinite(v)) return { ok: false, leeg: true, melding: 'Vul een getal in. Gebruik een komma of punt; machten mag je typen als 6,7e-3 of 6,7·10^-3.' };
  const tol = stap.tol ?? 0.03;
  if (dichtbij(v, stap.ans, tol)) return { ok: true };
  for (const [waarde, melding] of stap.diag || []) if (Number.isFinite(waarde) && dichtbij(v, waarde, tol)) return { ok: false, melding };
  if (dichtbij(-v, stap.ans, tol)) return { ok: false, melding: 'Het getal klopt, maar het teken niet. Denk aan de min.' };
  const q = Math.log10(Math.abs(v / stap.ans));
  if (Number.isFinite(q) && Math.abs(q - Math.round(q)) < 0.02 && Math.round(q) !== 0)
    return { ok: false, melding: `Je zit er een factor 10${supStr(Math.round(q))} naast. Controleer de eenheden en de machten van 10.` };
  return { ok: false, melding: 'Dat klopt niet. Controleer de formule, de eenheden en je rekenstappen.' };
}

/* ---------------------------------------------------------------- toeval */
let SEED = null;
export function zetSeed(s) { SEED = s >>> 0; }
export function rnd() { if (SEED === null) return Math.random(); SEED = (SEED * 1664525 + 1013904223) >>> 0; return SEED / 4294967296; }
export const kies = arr => arr[Math.floor(rnd() * arr.length)];
export const tussen = (a, b, stap = 1) => +(a + stap * Math.floor(rnd() * (Math.round((b - a) / stap) + 1))).toFixed(10);
export function schud(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export function opties(goedTekst, afleiders, foutMeldingen = {}) {
  const set = [goedTekst];
  for (const a of afleiders) if (!set.includes(a)) set.push(a);
  const lijst = schud(set), fout = {};
  lijst.forEach((t, i) => { if (t !== goedTekst && foutMeldingen[t]) fout[i] = foutMeldingen[t]; });
  return { opties: lijst, goed: lijst.indexOf(goedTekst), fout };
}
/** Factor als tekst: 4 → '4 keer zo groot', 0,25 → '4 keer zo klein'. */
export function factorTekst(f) {
  if (Math.abs(f - 1) < 1e-9) return 'blijft even groot';
  const breuk = x => { for (let d = 1; d <= 12; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return d === 1 ? String(n) : `${n}/${d}`; } return fmt(x, 3); };
  return f > 1 ? `wordt ${breuk(f)} keer zo groot` : `wordt ${breuk(1 / f)} keer zo klein`;
}
export function factorOpties(pre, f, kandidaten, meldingen = {}) {
  const goed = `${pre} ${factorTekst(f)}`, af = [];
  const voeg = x => { const t = `${pre} ${factorTekst(x)}`; if (Number.isFinite(x) && x > 0 && t !== goed && !af.includes(t)) af.push(t); };
  kandidaten.forEach(voeg);
  [f * 2, f / 2, 1 / f, 1].forEach(x => { if (af.length < 3) voeg(x); });
  const mm = {}; for (const [k, v] of Object.entries(meldingen)) mm[`${pre} ${factorTekst(+k)}`] = v;
  return opties(goed, af.slice(0, 3), mm);
}
export function opschonen(q) {
  q.steps.forEach(s => { if (s.diag) s.diag = s.diag.filter(([w]) => !(Number.isFinite(w) && dichtbij(w, s.ans, s.tol ?? 0.03))); });
  return q;
}

/* =====================================================================
   NATUURKUNDE VAN KERN- EN DEELTJESPROCESSEN
   Constanten zoals in Binas (tabel 7).
   ===================================================================== */
import { NUCLIDEN } from '../../gedeeld/nucliden.js';
export const e = 1.602176634e-19, c = 2.99792458e8, me = 9.1093837e-31, mp = 1.67262192e-27, mn = 1.67492750e-27, u = 1.66053907e-27;
export const uMeV = 931.494, me_u = 0.000548580, mp_u = 1.007276, mn_u = 1.008665, malfa = 6.6446573e-27;
const B3 = x => Math.round(x * 3) / 3;
/** 2/3 → '+⅔', −1/3 → '−⅓', 1 → '+1', 0 → '0' */
export function breuk(x, plus = true) {
  const n = Math.round(x * 3); if (n === 0) return '0';
  const t = n % 3 === 0 ? String(Math.abs(n / 3)) : (Math.abs(n) >= 3 ? String(Math.floor(Math.abs(n) / 3)) : '') + (Math.abs(n) % 3 === 1 ? '⅓' : '⅔');
  return (n < 0 ? '−' : plus ? '+' : '') + t;
}

/* ---------- deeltjes: lading Q (in e), baryongetal B, leptongetallen, massa (MeV/c²) ---------- */
const D = (id, n, s, Q, B, Le, Lm, Lt, m, soort, anti) => ({ id, n, s, Q, B, Le, Lm, Lt, m, soort, anti });
export const DEELTJES = [
  D('e-', 'elektron', 'e⁻', -1, 0, 1, 0, 0, 0.511, 'lepton', 'e+'), D('e+', 'positron', 'e⁺', 1, 0, -1, 0, 0, 0.511, 'lepton', 'e-'),
  D('mu-', 'muon', 'μ⁻', -1, 0, 0, 1, 0, 105.66, 'lepton', 'mu+'), D('mu+', 'antimuon', 'μ⁺', 1, 0, 0, -1, 0, 105.66, 'lepton', 'mu-'),
  D('tau-', 'tau', 'τ⁻', -1, 0, 0, 0, 1, 1776.9, 'lepton', 'tau+'), D('tau+', 'antitau', 'τ⁺', 1, 0, 0, 0, -1, 1776.9, 'lepton', 'tau-'),
  D('ve', 'elektronneutrino', 'ν<sub>e</sub>', 0, 0, 1, 0, 0, 0, 'lepton', 'vbe'), D('vbe', 'elektron-antineutrino', 'ν̄<sub>e</sub>', 0, 0, -1, 0, 0, 0, 'lepton', 've'),
  D('vm', 'muonneutrino', 'ν<sub>μ</sub>', 0, 0, 0, 1, 0, 0, 'lepton', 'vbm'), D('vbm', 'muon-antineutrino', 'ν̄<sub>μ</sub>', 0, 0, 0, -1, 0, 0, 'lepton', 'vm'),
  D('vt', 'tauneutrino', 'ν<sub>τ</sub>', 0, 0, 0, 0, 1, 0, 'lepton', 'vbt'), D('vbt', 'tau-antineutrino', 'ν̄<sub>τ</sub>', 0, 0, 0, 0, -1, 0, 'lepton', 'vt'),
  D('p', 'proton', 'p', 1, 1, 0, 0, 0, 938.27, 'baryon', 'pb'), D('pb', 'antiproton', 'p̄', -1, -1, 0, 0, 0, 938.27, 'baryon', 'p'),
  D('n', 'neutron', 'n', 0, 1, 0, 0, 0, 939.57, 'baryon', 'nb'), D('nb', 'antineutron', 'n̄', 0, -1, 0, 0, 0, 939.57, 'baryon', 'n'),
  D('L0', 'lambda', 'Λ⁰', 0, 1, 0, 0, 0, 1115.7, 'baryon', null),
  D('g', 'foton', 'γ', 0, 0, 0, 0, 0, 0, 'boson', 'g'),
  D('pi+', 'pion', 'π⁺', 1, 0, 0, 0, 0, 139.57, 'meson', 'pi-'), D('pi-', 'pion', 'π⁻', -1, 0, 0, 0, 0, 139.57, 'meson', 'pi+'), D('pi0', 'pion', 'π⁰', 0, 0, 0, 0, 0, 134.98, 'meson', 'pi0'),
  D('K+', 'kaon', 'K⁺', 1, 0, 0, 0, 0, 493.68, 'meson', 'K-'), D('K-', 'kaon', 'K⁻', -1, 0, 0, 0, 0, 493.68, 'meson', 'K+'),
  D('W-', 'W-deeltje', 'W⁻', -1, 0, 0, 0, 0, 80400, 'boson', 'W+'), D('W+', 'W-deeltje', 'W⁺', 1, 0, 0, 0, 0, 80400, 'boson', 'W-'), D('Z0', 'Z-deeltje', 'Z⁰', 0, 0, 0, 0, 0, 91190, 'boson', 'Z0')
];
export const deeltje = id => DEELTJES.find(d => d.id === id);
export const sym = id => deeltje(id)?.s ?? id;
export const antiVan = id => deeltje(id)?.anti ?? id;
export const vgl = (L, R) => `${L.map(sym).join(' + ')} → ${R.map(sym).join(' + ')}`;
export const WETTEN = [
  { k: 'Q', n: 'lading' }, { k: 'B', n: 'baryongetal' }, { k: 'Le', n: 'leptongetal L<sub>e</sub>' }, { k: 'Lm', n: 'leptongetal L<sub>μ</sub>' }, { k: 'Lt', n: 'leptongetal L<sub>τ</sub>' }
];
const som = (lijst, k) => lijst.reduce((s, id) => s + (deeltje(id)?.[k] ?? 0), 0);
/** Controleert een deeltjesvergelijking op alle behoudswetten. */
export function behoud(L, R, { kern = false } = {}) {
  const wetten = WETTEN.map(w => ({ ...w, links: som(L, w.k), rechts: som(R, w.k), ok: Math.abs(som(L, w.k) - som(R, w.k)) < 1e-9 }));
  const mL = som(L, 'm'), mR = som(R, 'm');
  let energie;
  if (L.length === 1 && deeltje(L[0])?.m === 0) energie = { ok: true, tekst: 'een foton heeft geen massa, maar wel energie' };
  else if (L.length === 1 && kern && mR > mL) energie = { ok: true, tekst: 'een vrij proton kan dit niet; in een kern levert de bindingsenergie het verschil' };
  else if (L.length === 1) energie = mL > mR + 1e-9 ? { ok: true, tekst: `massa links ${fmt(mL, 4)} MeV/c² > rechts ${fmt(mR, 4)} MeV/c²: er komt energie vrij` }
    : { ok: false, tekst: `massa rechts (${fmt(mR, 4)} MeV/c²) is groter dan links (${fmt(mL, 4)} MeV/c²): een vrij deeltje kan zo niet vervallen` + (['p', 'n'].includes(L[0]) ? '. In een kern kan bindingsenergie het verschil leveren.' : '.') };
  else energie = { ok: true, tekst: mR > mL ? `rechts ${fmt(mR - mL, 3)} MeV/c² meer massa: die komt uit de bewegingsenergie van de botsende deeltjes` : 'er komt energie vrij of de deeltjes houden bewegingsenergie' };
  let impuls = { ok: true, tekst: 'kan: de deeltjes kunnen de impuls verdelen' };
  const massaloos = id => deeltje(id)?.m === 0;
  if (L.length === 1 && R.length === 1 && L[0] !== R[0]) impuls = { ok: false, tekst: 'één deeltje kan niet overgaan in één ander deeltje met andere massa: energie en impuls kunnen dan niet allebei behouden blijven' };
  if (L.length === 1 && massaloos(L[0]) && R.some(id => !massaloos(id))) impuls = { ok: false, tekst: 'één foton alleen kan geen deeltjes met massa maken: dat kan alleen in de buurt van een kern (die neemt impuls op)' };
  if (R.length === 1 && massaloos(R[0]) && L.length >= 2) impuls = { ok: false, tekst: 'twee deeltjes kunnen niet in één foton overgaan: er zijn minstens twee fotonen nodig voor impulsbehoud' };
  const fout = wetten.find(w => !w.ok);
  return { wetten, energie, impuls, ok: !fout && energie.ok && impuls.ok, fout: fout ? fout.n : !energie.ok ? 'massa-energie' : !impuls.ok ? 'impuls' : null, mL, mR };
}
export const omkeren = ([L, R]) => [R.slice(), L.slice()];
/** Kruisingssymmetrie: haal deeltje id van de ene kant weg en zet het antideeltje aan de andere kant. */
export function kruis([L, R], id) {
  const l = L.slice(), r = R.slice(); let i = l.indexOf(id);
  if (i >= 0) { l.splice(i, 1); r.push(antiVan(id)); return [l, r]; }
  i = r.indexOf(id); if (i >= 0) { r.splice(i, 1); l.push(antiVan(id)); return [l, r]; }
  return [l, r];
}
/* Bekende processen */
export const PROCESSEN = [
  { id: 'bmin', n: 'bètamin-verval', L: ['n'], R: ['p', 'e-', 'vbe'] },
  { id: 'bplus', n: 'bètaplus-verval (in een kern)', L: ['p'], R: ['n', 'e+', 've'], kern: true },
  { id: 'kvangst', n: 'K-vangst', L: ['p', 'e-'], R: ['n', 've'] },
  { id: 'paar', n: 'paarproductie', L: ['g', 'g'], R: ['e-', 'e+'] },
  { id: 'annihilatie', n: 'annihilatie', L: ['e-', 'e+'], R: ['g', 'g'] },
  { id: 'muon', n: 'muonverval', L: ['mu-'], R: ['e-', 'vbe', 'vm'] },
  { id: 'pion', n: 'pionverval', L: ['pi+'], R: ['mu+', 'vm'] },
  { id: 'antiproton', n: 'antiprotonen maken', L: ['p', 'p'], R: ['p', 'p', 'p', 'pb'] },
  { id: 'lambda', n: 'lambdaverval', L: ['L0'], R: ['p', 'pi-'] },
  { id: 'neutrino', n: 'neutrino vangen', L: ['n', 've'], R: ['p', 'e-'] },
  { id: 'nee', n: 'neutron → elektron + positron', L: ['n'], R: ['e-', 'e+'], verboden: true },
  { id: 'mueg', n: 'muon → elektron + foton', L: ['mu-'], R: ['e-', 'g'], verboden: true },
  { id: 'pdecay', n: 'proton → positron + foton', L: ['p'], R: ['e+', 'g'], verboden: true },
  { id: 'ngeenv', n: 'neutron → proton + elektron', L: ['n'], R: ['p', 'e-'], verboden: true },
  { id: 'eenfoton', n: 'één foton → elektron + positron', L: ['g'], R: ['e-', 'e+'], verboden: true },
  { id: 'vv', n: 'neutron + antineutrino → proton + elektron', L: ['n', 'vbe'], R: ['p', 'e-'], verboden: true },
  { id: 'pvrij', n: 'vrij proton → neutron + positron + neutrino', L: ['p'], R: ['n', 'e+', 've'], verboden: true }
];
export const proces = id => PROCESSEN.find(p => p.id === id);

/* ---------- quarks en hadronen ---------- */
export const QUARKS = [
  { id: 'u', n: 'up', Q: 2 / 3, m: 2.2, gen: 1 }, { id: 'd', n: 'down', Q: -1 / 3, m: 4.7, gen: 1 },
  { id: 'c', n: 'charm', Q: 2 / 3, m: 1270, gen: 2 }, { id: 's', n: 'strange', Q: -1 / 3, m: 96, gen: 2 },
  { id: 't', n: 'top', Q: 2 / 3, m: 173000, gen: 3 }, { id: 'b', n: 'bottom', Q: -1 / 3, m: 4180, gen: 3 }
];
const OVER = '\u0305';
export const qSym = id => id.startsWith('a') ? id.slice(1) + OVER : id;
export const qLading = id => { const q = QUARKS.find(x => x.id === id.replace(/^a/, '')); return id.startsWith('a') ? -q.Q : q.Q; };
const HADRONEN_RUW = { 'u,u,d': ['proton', 'p'], 'd,d,u': ['neutron', 'n'], 'u,u,u': ['delta-plus-plus', 'Δ⁺⁺'], 'd,d,d': ['delta-min', 'Δ⁻'], 'd,s,u': ['lambda', 'Λ⁰'], 'ad,au,au': ['antiproton', 'p̄'], 'ad,ad,au': ['antineutron', 'n̄'],
  'ad,u': ['pion', 'π⁺'], 'au,d': ['pion', 'π⁻'], 'au,u': ['pion', 'π⁰'], 'ad,d': ['pion', 'π⁰'], 'as,u': ['kaon', 'K⁺'], 'au,s': ['kaon', 'K⁻'], 'as,d': ['kaon', 'K⁰'], 'as,s': ['phi', 'φ'], 'ac,c': ['J/psi', 'J/ψ'] };
const HADRONEN = Object.fromEntries(Object.entries(HADRONEN_RUW).map(([k, v]) => [k.split(',').sort().join(','), v]));
export function hadron(lijst) {
  const q = lijst.filter(x => !x.startsWith('a')).length, a = lijst.length - q, Q = B3(lijst.reduce((s, x) => s + qLading(x), 0)), B = B3((q - a) / 3);
  const soort = lijst.length === 3 && (q === 3 || a === 3) ? (q === 3 ? 'baryon' : 'antibaryon') : lijst.length === 2 && q === 1 ? 'meson' : 'geen';
  const naam = HADRONEN[lijst.slice().sort().join(',')] || null;
  return { Q, B, soort, kleurloos: soort !== 'geen', naam: naam?.[0] ?? null, s: naam?.[1] ?? null };
}
export const WISSEL = [
  { id: 'gluon', s: 'g', n: 'gluon', kracht: 'sterke kracht', m: 0, Q: 0, werkt: 'quarks (kleurlading)' },
  { id: 'foton', s: 'γ', n: 'foton', kracht: 'elektromagnetische kracht', m: 0, Q: 0, werkt: 'deeltjes met elektrische lading' },
  { id: 'W', s: 'W⁺, W⁻', n: 'W-deeltje', kracht: 'zwakke kracht (geladen)', m: 80400, Q: 1, werkt: 'alle quarks en leptonen; verandert de soort quark' },
  { id: 'Z', s: 'Z⁰', n: 'Z-deeltje', kracht: 'zwakke kracht (ongeladen)', m: 91190, Q: 0, werkt: 'alle quarks en leptonen' },
  { id: 'higgs', s: 'H', n: 'higgsdeeltje', kracht: 'geeft deeltjes massa', m: 125000, Q: 0, werkt: 'deeltjes met massa' }
];
/* Feynmandiagrammen: lijnen met begin- en eindpunt in een vak (0..1), tijd van onder naar boven. */
export const FEYNMAN = [
  { id: 'verstrooiing', n: 'twee elektronen stoten elkaar af', proces: 'e⁻ + e⁻ → e⁻ + e⁻', kracht: 'elektromagnetische kracht',
    lijnen: [['e-', [0.15, 0], [0.3, 0.5]], ['e-', [0.3, 0.5], [0.15, 1]], ['e-', [0.85, 0], [0.7, 0.5]], ['e-', [0.7, 0.5], [0.85, 1]], ['g', [0.3, 0.5], [0.7, 0.5]]] },
  { id: 'annihilatie', n: 'annihilatie', proces: 'e⁻ + e⁺ → γ + γ', kracht: 'elektromagnetische kracht',
    lijnen: [['e-', [0.2, 0], [0.5, 0.35]], ['e+', [0.8, 0], [0.5, 0.35]], ['e-', [0.5, 0.35], [0.5, 0.65]], ['g', [0.5, 0.35], [0.85, 0.5]], ['g', [0.5, 0.65], [0.2, 1]]], vereenvoudigd: true },
  { id: 'paar', n: 'paarproductie bij een kern', proces: 'γ + γ → e⁻ + e⁺', kracht: 'elektromagnetische kracht',
    lijnen: [['g', [0.2, 0], [0.5, 0.4]], ['g', [0.85, 0.15], [0.5, 0.6]], ['e-', [0.5, 0.6], [0.2, 1]], ['e+', [0.5, 0.4], [0.5, 0.6]], ['e+', [0.5, 0.6], [0.8, 1]]], vereenvoudigd: true },
  { id: 'beta', n: 'bètamin-verval', proces: 'n → p + e⁻ + ν̄ₑ (d → u + W⁻)', kracht: 'zwakke kracht',
    lijnen: [['d', [0.3, 0], [0.3, 0.45]], ['u', [0.3, 0.45], [0.3, 1]], ['W-', [0.3, 0.45], [0.65, 0.6]], ['e-', [0.65, 0.6], [0.55, 1]], ['vbe', [0.65, 0.6], [0.9, 1]]] }
];

/* ---------- geladen deeltjes in een magneetveld (klassiek) ---------- */
export const GELADEN = {
  'e-': { n: 'elektron', s: 'e⁻', m: me, q: -e }, 'e+': { n: 'positron', s: 'e⁺', m: me, q: e },
  'mu-': { n: 'muon', s: 'μ⁻', m: 1.8835316e-28, q: -e }, p: { n: 'proton', s: 'p', m: mp, q: e }, a: { n: 'alfadeeltje', s: 'α', m: malfa, q: 2 * e }
};
export const straal = (m, q, v, B) => m * v / (Math.abs(q) * B);
export const snelheidUitStraal = (m, q, r, B) => Math.abs(q) * B * r / m;
export const lorentzF = (q, v, B) => Math.abs(q) * v * B;
/** Draairichting gezien van voren: B het papier in ('in') of eruit ('uit'). */
export const draairichting = (q, Bricht) => (q > 0) === (Bricht === 'in') ? 'linksom' : 'rechtsom';
/* ---------- versnellen ---------- */
export const ekNaSpanning = (q, U, n = 1) => Math.abs(q) * U * n;
export const vKlassiek = (Ek, m) => Math.sqrt(2 * Ek / m);
export const buisLengte = (v, f) => v / (2 * f);

/* ---------- massa's en kernen ---------- */
const EXTRA = { 'Kr-92': 91.926173 };
export function massa(naam) { if (naam === 'n') return mn_u; if (naam === 'e') return me_u; return NUCLIDEN[naam]?.m ?? EXTRA[naam] ?? NaN; }
export function ontleed(naam) { const [s, A] = naam.split('-'); const k = NUCLIDEN[naam]; return { sym: s, A: +A, Z: k ? k.Z : naam === 'Kr-92' ? 36 : NaN }; }
export const REACTIES = [
  { id: 'U233', n: 'alfaverval van uranium-233', soort: 'a', L: ['U-233'], R: ['Th-229', 'He-4'], Ealfa: 4.83 },
  { id: 'Ra224', n: 'alfaverval van radium-224', soort: 'a', L: ['Ra-224'], R: ['Rn-220', 'He-4'] },
  { id: 'Pu239', n: 'alfaverval van plutonium-239', soort: 'a', L: ['Pu-239'], R: ['U-235', 'He-4'] },
  { id: 'C14', n: 'bètamin-verval van koolstof-14', soort: 'b-', L: ['C-14'], R: ['N-14'] },
  { id: 'H3', n: 'bètamin-verval van tritium', soort: 'b-', L: ['H-3'], R: ['He-3'] },
  { id: 'Co60', n: 'bètamin-verval van kobalt-60', soort: 'b-', L: ['Co-60'], R: ['Ni-60'] },
  { id: 'Na22', n: 'bètaplus-verval van natrium-22', soort: 'b+', L: ['Na-22'], R: ['Ne-22'] },
  { id: 'DT', n: 'fusie van deuterium en tritium', soort: 'fusie', L: ['H-2', 'H-3'], R: ['He-4', 'n'] },
  { id: 'DD', n: 'fusie van twee deuteriumkernen', soort: 'fusie', L: ['H-2', 'H-2'], R: ['He-3', 'n'] },
  { id: 'zon', n: 'netto fusie in de zon', soort: 'zon', L: ['H-1', 'H-1', 'H-1', 'H-1'], R: ['He-4'] },
  { id: 'U235', n: 'splijting van uranium-235', soort: 'splijting', L: ['U-235', 'n'], R: ['Ba-141', 'Kr-92', 'n', 'n', 'n'] }
];
export const reactie = id => REACTIES.find(r => r.id === id);
/** Massadefect met atoommassa's (u). Bij bètaplus komen er twee elektronmassa's bij. */
export function massadefect(r) {
  const mL = r.L.reduce((s, x) => s + massa(x), 0), mR = r.R.reduce((s, x) => s + massa(x), 0), extra = r.soort === 'b+' ? 2 * me_u : 0;
  const dm = mL - mR - extra;
  return { mL, mR, extra, dm, kg: dm * u, MeV: dm * uMeV, J: dm * u * c * c };
}
const SUPN = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const SUBN = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
export function kernTekst(naam) {
  if (naam === 'n') return '¹₀n'; const o = ontleed(naam); return `${SUPN(o.A)}${SUBN(o.Z)}${o.sym}`;
}
export function reactieTekst(r) {
  const deel = lijst => { const t = {}; lijst.forEach(x => t[x] = (t[x] || 0) + 1); return Object.entries(t).map(([x, k]) => (k > 1 ? k + ' ' : '') + kernTekst(x)).join(' + '); };
  const extra = { 'b-': ' + e⁻ + ν̄', 'b+': ' + e⁺ + ν', zon: ' + 2 e⁺ + 2 ν' }[r.soort] || '';
  return `${deel(r.L)} → ${deel(r.R)}${extra}`;
}
/** Bindingsenergie van een kern uit de atoommassa (zoals in het boek: kernmassa = atoommassa − Z·mₑ). */
export function bindingsenergie(naam) {
  const o = ontleed(naam), Z = o.Z, A = o.A, N = A - Z, mAtoom = massa(naam), mKern = mAtoom - Z * me_u, mLos = Z * mp_u + N * mn_u, dm = mLos - mKern;
  return { Z, N, A, mAtoom, mKern, mLos, dm, Eb: dm * uMeV, perN: dm * uMeV / A };
}
/** Bindingsenergie per nucleon van alle stabiele kernen (één per massagetal). */
export const CURVE = (() => {
  const per = {};
  for (const [k, v] of Object.entries(NUCLIDEN)) if (v.t === 0 && v.m && v.A > 1) { const b = bindingsenergie(k); if (!per[v.A] || b.perN > per[v.A][1]) per[v.A] = [v.A, b.perN, k]; }
  return Object.values(per).sort((a, b) => a[0] - b[0]);
})();
export const P_ZON = 3.85e26;

/* =====================================================================
   VRAAGGENERATORS
   ===================================================================== */
const F_ = (x, eh, s = 3) => fmtE(x, eh, s);
const kaal = t => String(t).replace(/<[^>]+>/g, '');
const groot = t => t[0].toUpperCase() + t.slice(1);
/* ===== 1. Deeltjes zien ===== */
function d1Richting() {
  const id = kies(['e-', 'e+', 'p', 'a']), Bd = kies(['in', 'uit']), g = GELADEN[id], goed = draairichting(g.q, Bd);
  const tekst = { linksom: 'linksom (tegen de klok in)', rechtsom: 'rechtsom (met de klok mee)' };
  return { tag: 'lorentzkracht', ask: `Een ${g.n} (${g.s}) komt van links een bellenvat binnen. Het magneetveld staat het papier ${Bd}.`, big: 'Welke kant buigt het spoor op?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Gebruik de linkerhandregel: veldlijnen in de handpalm, vingers in de richting van de stroom. Een negatief deeltje is een stroom de andere kant op.', ...opties(tekst[goed], [tekst[goed === 'linksom' ? 'rechtsom' : 'linksom'], 'rechtdoor: het magneetveld doet niets']), uitw: `${groot(g.n)}: ${g.q > 0 ? 'positief' : 'negatief'}, veld ${Bd} het papier → ${tekst[goed]}.` }],
    scene: { type: 'bellenvat', id, Bd, B: 0.05, v: id === 'e-' || id === 'e+' ? 1.5e7 : 2e7, stil: true, verberg: true }, naScene: { type: 'bellenvat', id, Bd, B: 0.05, v: id === 'e-' || id === 'e+' ? 1.5e7 : 2e7 }, res: tekst[goed] };
}
function d1Straal() {
  const v = tussen(1.0, 3.0, 0.1) * 1e7, B = tussen(10, 40, 5) / 1000, F = lorentzF(e, v, B), r = straal(me, e, v, B);
  return { tag: 'baan in een magneetveld', ask: `Een elektron beweegt met ${fmt(v, 2)} m/s loodrecht op een magneetveld van ${fmt(B * 1000, 2)} mT.`, big: 'Bereken de straal van de cirkelbaan.', ctx: 'm<sub>e</sub> = 9,109 × 10⁻³¹ kg · e = 1,602 × 10⁻¹⁹ C',
    steps: [
      { t: 'num', titel: 'Lorentzkracht', hint: 'F<sub>L</sub> = B·q·v, B in tesla.', label: 'F<sub>L</sub> =', eenheid: 'N', ans: F, diag: [[F * 1000, 'mT = 10⁻³ T.']], uitw: `F<sub>L</sub> = ${fmt(B, 2)} · 1,602 × 10⁻¹⁹ · ${fmt(v, 2)} = ${F_(F, 'N')}` },
      { t: 'num', kern: true, titel: 'Straal', hint: 'De lorentzkracht is de middelpuntzoekende kracht: B·q·v = m·v²/r, dus r = m·v/(B·q).', label: 'r =', eenheid: 'm', ans: r, diag: [[r * 100, 'Geef het antwoord in meter.']], uitw: `r = m·v/(B·q) = ${F_(r, 'm')} = ${fmt(r * 100, 3)} cm` }],
    scene: { type: 'bellenvat', id: 'e-', Bd: 'in', B, v, stil: true, verberg: true, vast: true }, naScene: { type: 'bellenvat', id: 'e-', Bd: 'in', B, v, vast: true }, res: `r = ${fmt(r * 100, 3)} cm` };
}
function d1Snelheid() {
  const id = kies(['e+', 'e-']), r = tussen(2.0, 6.0, 0.5) / 100, B = tussen(10, 30, 5) / 1000, v = snelheidUitStraal(me, e, r, B);
  return { tag: 'bellenvatfoto', ask: `Op een bellenvatfoto meet je dat een ${GELADEN[id].n} een cirkel beschrijft met een straal van ${fmt(r * 100, 2)} cm. Het magneetveld is ${fmt(B * 1000, 2)} mT.`, big: 'Bepaal de snelheid van het deeltje.',
    steps: [
      { t: 'num', kern: true, titel: 'Snelheid', hint: 'B·q·v = m·v²/r geeft v = B·q·r/m. r in meter.', label: 'v =', eenheid: 'm/s', ans: v, diag: [[v * 100, 'Reken cm om naar m.']], uitw: `v = B·e·r/m = ${F_(v, 'm/s')}` },
      { t: 'choice', titel: 'Mag je hier klassiek rekenen?', hint: 'Klassiek rekenen mag als v veel kleiner is dan c = 3,00 × 10⁸ m/s.', ...opties(v < 0.3 * c ? 'Ja: v is veel kleiner dan de lichtsnelheid' : 'Nee: v komt in de buurt van de lichtsnelheid', [v < 0.3 * c ? 'Nee: v komt in de buurt van de lichtsnelheid' : 'Ja: v is veel kleiner dan de lichtsnelheid', 'Nee: in een bellenvat geldt de lorentzkracht niet']), uitw: `v/c = ${fmt(v / c, 2)}` }],
    scene: { type: 'bellenvat', id, Bd: 'in', B, v, stil: true, vast: true }, naScene: { type: 'bellenvat', id, Bd: 'in', B, v, vast: true }, res: `v = ${F_(v, 'm/s')}` };
}
function d1Detector() {
  const [v, goed, af, d] = kies([
    ['Welk deeltje laat geen spoor achter in een bellenvat of spoorkamer?', 'een neutron', ['een proton', 'een elektron', 'een muon'], 'n'],
    ['Welk deeltje komt door alle lagen van een detector heen, tot in de buitenste muonkamers?', 'een muon', ['een elektron', 'een foton', 'een proton'], 'mu-'],
    ['Welk deeltje wordt helemaal niet gemeten, en verraadt zich alleen door ontbrekende energie en impuls?', 'een neutrino', ['een foton', 'een neutron', 'een muon'], 've'],
    ['Een foton laat in de spoorkamer geen spoor achter. Waar wordt het wel gemeten?', 'in de elektromagnetische calorimeter', ['in de hadronische calorimeter', 'in de muonkamers', 'nergens: fotonen worden nooit gemeten'], 'g']]);
  return { tag: 'detectoren', ask: v, big: 'Kies het goede antwoord.', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Geladen deeltjes ioniseren en laten een spoor na. Een calorimeter absorbeert de energie. Muonen gaan bijna overal doorheen; neutrino\'s wisselwerken bijna niet.', ...opties(groot(goed), af.map(groot)), uitw: groot(goed) + '.' }],
    scene: { type: 'detector', id: d, stil: true, verberg: true }, naScene: { type: 'detector', id: d }, res: goed };
}
/* ===== 2. Versnellen ===== */
function d2Linac() {
  const id = kies(['p', 'e-']), U = tussen(20, 80, 10) * 1e3, n = tussen(4, 12, 1), g = GELADEN[id], Ek = ekNaSpanning(e, U, n), v = vKlassiek(Ek, g.m);
  return { tag: 'lineaire versneller', ask: `In een lineaire versneller gaat een ${g.n} vanuit stilstand door ${n} spleten. In elke spleet is de spanning ${fmt(U / 1000, 2)} kV.`, big: `Bereken de energie en de snelheid van het ${g.n} aan het eind.`,
    steps: [
      { t: 'num', titel: 'Energie in eV', hint: 'In elke spleet krijgt een deeltje met lading e de energie e·U, dus U elektronvolt.', label: 'E<sub>k</sub> =', eenheid: 'eV', ans: n * U, diag: [[U, 'Het deeltje gaat door ' + n + ' spleten.']], uitw: `${n} × ${fmt(U / 1000, 2)} keV = ${F_(n * U, 'eV')}` },
      { t: 'num', titel: 'Energie in joule', hint: '1 eV = 1,602 × 10⁻¹⁹ J', label: 'E<sub>k</sub> =', eenheid: 'J', ans: Ek, uitw: F_(Ek, 'J') },
      { t: 'num', kern: true, titel: 'Snelheid (klassiek)', hint: 'E<sub>k</sub> = ½·m·v², dus v = √(2E<sub>k</sub>/m).', label: 'v =', eenheid: 'm/s', ans: v, diag: [[Math.sqrt(Ek / g.m), 'Vergeet de 2 niet.']], uitw: `v = √(2 · ${fmt(Ek, 3)}/${fmt(g.m, 4)}) = ${F_(v, 'm/s')}` + (v > c ? ' — groter dan c: klassiek rekenen klopt hier niet!' : '') }],
    scene: { type: 'linac', id, n, U, stil: true }, naScene: { type: 'linac', id, n, U }, res: `v = ${F_(v, 'm/s')}` };
}
function d2Klassiek() {
  const U = kies([1, 2, 5, 10]) * 1e6, v = vKlassiek(e * U, me);
  return { tag: 'grenzen van de klassieke mechanica', ask: `Een elektron wordt vanuit stilstand versneld met een spanning van ${fmt(U / 1e6, 2)} MV.`, big: 'Bereken de snelheid met de klassieke formule. Wat valt je op?',
    steps: [
      { t: 'num', titel: 'Snelheid (klassiek)', hint: 'e·U = ½·m·v²', label: 'v =', eenheid: 'm/s', ans: v, uitw: `v = √(2eU/m) = ${F_(v, 'm/s')}` },
      { t: 'choice', kern: true, titel: 'Wat valt op?', hint: 'Vergelijk met c = 3,00 × 10⁸ m/s.', ...opties('De snelheid is groter dan de lichtsnelheid: de klassieke mechanica klopt hier niet', ['De snelheid is precies de lichtsnelheid', 'Er valt niets op: elektronen kunnen sneller dan het licht', 'De lorentzkracht maakt het elektron langzamer']), uitw: `${fmt(v / c, 2)} × c. Bij zulke energieën heb je de relativiteitstheorie nodig.` }],
    scene: { type: 'linac', id: 'e-', n: 6, U: U / 6, stil: true }, naScene: { type: 'linac', id: 'e-', n: 6, U: U / 6 }, res: 'v > c: klassiek klopt niet' };
}
function d2Buis() {
  const f = kies([50, 100, 200]) * 1e6 / 1e3, U = 100e3, k = tussen(2, 6, 1), v = vKlassiek(ekNaSpanning(e, U, k), mp), L = buisLengte(v, f);
  return { tag: 'lineaire versneller', ask: `Protonen gaan door een lineaire versneller met een wisselspanning van ${fmt(f / 1000, 3)} kHz. In elke spleet krijgen ze 100 keV. Na ${k} spleten komen ze in de volgende buis.`, big: 'Hoe lang moet die buis zijn?', ctx: 'In de buis is geen veld. Het proton moet er precies een halve periode in zijn, zodat de spanning bij de volgende spleet is omgedraaid.',
    steps: [
      { t: 'num', titel: 'Snelheid na ' + k + ' spleten', hint: 'E<sub>k</sub> = k·100 keV; v = √(2E<sub>k</sub>/m<sub>p</sub>).', label: 'v =', eenheid: 'm/s', ans: v, uitw: F_(v, 'm/s') },
      { t: 'num', kern: true, titel: 'Lengte van de buis', hint: 'Een halve periode: t = 1/(2f). L = v·t.', label: 'L =', eenheid: 'm', ans: L, diag: [[v / f, 'Het proton is maar een halve periode in de buis.']], uitw: `L = v/(2f) = ${F_(L, 'm')}. De volgende buizen worden steeds langer.` }],
    scene: { type: 'linac', id: 'p', n: k + 2, U, stil: true }, naScene: { type: 'linac', id: 'p', n: k + 2, U }, res: `L = ${F_(L, 'm')}` };
}
function d2Ring() {
  const Ek = tussen(1, 10, 1) * 1e6 * e, B = tussen(5, 15, 1) / 10, v = vKlassiek(Ek, mp), r = straal(mp, e, v, B);
  return { tag: 'circulaire versneller', ask: `Protonen met een energie van ${fmt(Ek / e / 1e6, 2)} MeV draaien rond in een magneetveld van ${fmt(B, 2)} T.`, big: 'Bereken de straal van de baan.',
    steps: [
      { t: 'num', titel: 'Snelheid', hint: 'Reken MeV om naar J; v = √(2E<sub>k</sub>/m).', label: 'v =', eenheid: 'm/s', ans: v, uitw: F_(v, 'm/s') },
      { t: 'num', kern: true, titel: 'Straal', hint: 'r = m·v/(B·q)', label: 'r =', eenheid: 'm', ans: r, uitw: `r = ${F_(r, 'm')}. Meer energie of een zwakker veld: een grotere ring.` }],
    scene: { type: 'bellenvat', id: 'p', Bd: 'in', B, v, vast: true, ring: true, stil: true, verberg: true }, naScene: { type: 'bellenvat', id: 'p', Bd: 'in', B, v, vast: true, ring: true }, res: `r = ${F_(r, 'm')}` };
}
/* ===== 3. Massa en energie ===== */
function massaStappen(r, kern = true) {
  const d = massadefect(r), regels = r.L.concat(r.R).filter((x, i, a) => a.indexOf(x) === i).map(x => `${x === 'n' ? 'neutron' : x} ${fmt(massa(x), 7)} u`).join(' · ');
  return [
    { t: 'num', titel: 'Massadefect', hint: `Δm = massa vóór − massa na, met atoommassa's (Binas 25). ${r.soort === 'b+' ? 'Bij bètaplus moet je er nog twee elektronmassa\'s (2 × 0,000549 u) af halen.' : 'De elektronen vallen links en rechts tegen elkaar weg.'}`, label: 'Δm =', eenheid: 'u', ans: d.dm, tol: 0.02, diag: [[d.dm + d.extra, 'Bij bètaplus: trek nog 2 elektronmassa\'s af.'], [-d.dm, 'Vóór min na, niet andersom.']], uitw: `Δm = ${fmt(d.mL, 7)} − ${fmt(d.mR, 7)}${d.extra ? ' − 2 × 0,000549' : ''} = ${fmt(d.dm, 4)} u` },
    { t: 'num', kern, titel: 'Vrijgekomen energie', hint: '1 u ≙ 931,49 MeV (Binas 7). Of: E = Δm·c² met Δm in kg.', label: 'E =', eenheid: 'MeV', ans: d.MeV, tol: 0.02, diag: [[d.J, 'Geef het antwoord in MeV.'], [d.dm * c * c, 'Reken u eerst om naar kg (1 u = 1,6605 × 10⁻²⁷ kg), of gebruik 931,49 MeV per u.']], uitw: `E = ${fmt(d.dm, 4)} × 931,49 = ${F_(d.MeV, 'MeV')}` }
  ].map(s => ({ ...s, ctx: regels }));
}
function d3Verval() {
  const r = kies(REACTIES.filter(x => ['a', 'b-'].includes(x.soort)));
  return { tag: 'massadefect', ask: `${groot(r.n)}: ${reactieTekst(r)}.`, big: 'Bereken het massadefect en de energie die vrijkomt.', ctx: massaStappen(r)[0].ctx,
    steps: massaStappen(r), scene: { type: 'massa', r: r.id, stil: true, verberg: true }, naScene: { type: 'massa', r: r.id }, res: F_(massadefect(r).MeV, 'MeV') };
}
function d3Fusie() {
  const r = kies(REACTIES.filter(x => ['fusie', 'splijting'].includes(x.soort)));
  return { tag: r.soort === 'fusie' ? 'kernfusie' : 'kernsplijting', ask: `${groot(r.n)}: ${reactieTekst(r)}.`, big: 'Hoeveel energie komt er per reactie vrij?', ctx: massaStappen(r)[0].ctx,
    steps: massaStappen(r), scene: { type: 'massa', r: r.id, stil: true, verberg: true }, naScene: { type: 'massa', r: r.id }, res: F_(massadefect(r).MeV, 'MeV') };
}
function d3Bplus() {
  const r = reactie('Na22');
  return { tag: 'bètaplus-verval', ask: `${groot(r.n)}: ${reactieTekst(r)}.`, big: 'Bereken de energie die vrijkomt.', ctx: massaStappen(r)[0].ctx,
    steps: [{ t: 'choice', titel: 'Hoeveel elektronmassa\'s moet je apart aftrekken?', hint: 'Atoommassa Na: 11 elektronen. Atoommassa Ne: 10 elektronen. Rechts komt er ook nog een positron bij.', ...opties('twee', ['nul: ze vallen weg', 'één', 'drie']), uitw: 'Twee: het Na-atoom heeft één elektron meer dan het Ne-atoom, en er ontstaat een positron. Samen 2 × 0,000549 u.' }, ...massaStappen(r)],
    scene: { type: 'massa', r: r.id, stil: true, verberg: true }, naScene: { type: 'massa', r: r.id }, res: F_(massadefect(r).MeV, 'MeV') };
}
function d3Zon() {
  const P = P_ZON, dm = P / (c * c);
  return { tag: 'massa en energie', bron: 'Context: de zon', ask: 'De zon straalt per seconde 3,85 × 10²⁶ J uit (Binas). Die energie komt uit kernfusie.', big: 'Hoeveel massa verliest de zon per seconde?',
    steps: [{ t: 'num', kern: true, titel: 'Massaverlies per seconde', hint: 'E = m·c², dus m = E/c².', label: 'Δm =', eenheid: 'kg', ans: dm, diag: [[P / c, 'Deel door c², niet door c.'], [P * c * c, 'Delen door c², niet vermenigvuldigen.']], uitw: `Δm = 3,85 × 10²⁶ / (3,00 × 10⁸)² = ${F_(dm, 'kg')} per seconde` }],
    scene: { type: 'massa', r: 'zon', stil: true, verberg: true }, naScene: { type: 'massa', r: 'zon' }, res: F_(dm, 'kg/s') };
}
/* ===== 4. Bindingsenergie ===== */
const BIND = ['H-2', 'He-4', 'Li-6', 'C-12', 'O-16', 'Fe-56', 'U-235', 'Pb-208'];
function d4Eb() {
  const k = kies(BIND), b = bindingsenergie(k), o = ontleed(k);
  return { tag: 'bindingsenergie', ask: `De atoommassa van ${kernTekst(k)} is ${fmt(b.mAtoom, 7)} u (Binas 25).`, big: 'Bereken de bindingsenergie van deze kern, en de bindingsenergie per nucleon.', ctx: 'm<sub>p</sub> = 1,007276 u · m<sub>n</sub> = 1,008665 u · m<sub>e</sub> = 0,000549 u · 1 u ≙ 931,49 MeV',
    steps: [
      { t: 'num', titel: 'Kernmassa', hint: `Haal de ${o.Z} elektronen eraf: m<sub>kern</sub> = m<sub>atoom</sub> − Z·m<sub>e</sub>.`, label: 'm<sub>kern</sub> =', eenheid: 'u', ans: b.mKern, tol: 1e-6, uitw: `${fmt(b.mAtoom, 7)} − ${o.Z} × 0,000549 = ${fmt(b.mKern, 7)} u` },
      { t: 'num', titel: 'Massa van de losse nucleonen', hint: `${o.Z} protonen en ${b.N} neutronen.`, label: 'm<sub>los</sub> =', eenheid: 'u', ans: b.mLos, tol: 1e-6, uitw: `${o.Z} × 1,007276 + ${b.N} × 1,008665 = ${fmt(b.mLos, 7)} u` },
      { t: 'num', titel: 'Bindingsenergie', hint: 'E<sub>b</sub> = (m<sub>los</sub> − m<sub>kern</sub>) × 931,49 MeV', label: 'E<sub>b</sub> =', eenheid: 'MeV', ans: b.Eb, tol: 0.02, uitw: `Δm = ${fmt(b.dm, 4)} u → E<sub>b</sub> = ${F_(b.Eb, 'MeV', 4)}` },
      { t: 'num', kern: true, titel: 'Per nucleon', hint: `Deel door het aantal nucleonen A = ${o.A}.`, label: 'E<sub>b</sub>/A =', eenheid: 'MeV', ans: b.perN, tol: 0.02, diag: [[b.Eb / o.Z, 'Deel door het aantal nucleonen (A), niet door het aantal protonen.']], uitw: `${F_(b.perN, 'MeV')} per nucleon. Vergelijk met de grafiek.` }],
    scene: { type: 'curve', k, stil: true, verberg: true }, naScene: { type: 'curve', k }, res: `${F_(b.perN, 'MeV')} per nucleon` };
}
function d4Curve() {
  const [v, goed, af, pijl_] = kies([
    ['Twee lichte kernen (A = 2 en A = 3) fuseren tot helium-4.', 'Er komt energie vrij: helium-4 heeft een veel grotere bindingsenergie per nucleon', ['Er is energie nodig: de kern wordt zwaarder', 'Er gebeurt niets met de energie', 'Er komt energie vrij, omdat de massa toeneemt'], 'fusie'],
    ['Een uraniumkern (A = 236) splijt in twee kernen met A ≈ 118.', 'Er komt energie vrij: de brokstukken hebben een grotere bindingsenergie per nucleon', ['Er is energie nodig: de brokstukken zijn minder sterk gebonden', 'Er gebeurt niets met de energie', 'Er komt energie vrij, omdat er neutronen bij komen'], 'splijting'],
    ['Twee ijzerkernen (A = 56) zouden fuseren tot een kern met A = 112.', 'Er is energie nodig: na ijzer daalt de bindingsenergie per nucleon', ['Er komt veel energie vrij, net als bij waterstof', 'Er gebeurt niets met de energie', 'Er komt energie vrij, omdat ijzer zwaar is'], 'ijzer']]);
  return { tag: 'bindingsenergie per nucleon', ask: v, big: 'Komt er energie vrij? Gebruik de grafiek van de bindingsenergie per nucleon.', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Er komt energie vrij als de producten sterker gebonden zijn: hoger in de grafiek. De top ligt bij ijzer-56.', ...opties(goed, af), uitw: goed + '.' }],
    scene: { type: 'curve', stil: true }, naScene: { type: 'curve', pijl: pijl_ }, res: kaal(goed).split(':')[0] };
}
function d4Schatting() {
  const per1 = 7.6, per2 = 8.5, E = 236 * (per2 - per1);
  return { tag: 'energie uit de grafiek', ask: 'Bij splijting valt een uranium-236-kern uiteen in twee kernen met A ≈ 118. Lees af: uranium ongeveer 7,6 MeV per nucleon, de brokstukken ongeveer 8,5 MeV per nucleon.', big: 'Schat hoeveel energie er per splijting vrijkomt.',
    steps: [
      { t: 'num', titel: 'Verschil per nucleon', hint: '8,5 − 7,6', label: 'ΔE =', eenheid: 'MeV', ans: per2 - per1, uitw: '0,9 MeV per nucleon' },
      { t: 'num', kern: true, titel: 'Per splijting', hint: 'Alle 236 nucleonen raken 0,9 MeV sterker gebonden.', label: 'E =', eenheid: 'MeV', ans: E, tol: 0.05, uitw: `236 × 0,9 = ${fmt(E, 3)} MeV, ongeveer 200 MeV per splijting.` }],
    scene: { type: 'curve', k: 'U-235', stil: true }, naScene: { type: 'curve', pijl: 'splijting' }, res: `≈ ${fmt(E, 2)} MeV` };
}
/* ===== 5. Behoudswetten ===== */
function d5Welke() {
  const p = kies(PROCESSEN.filter(x => x.verboden)), b = behoud(p.L, p.R), goed = b.fout;
  const namen = ['lading', 'baryongetal', 'leptongetal L<sub>e</sub>', 'leptongetal L<sub>μ</sub>', 'massa-energie', 'impuls'];
  return { tag: 'behoudswetten', ask: `Iemand stelt dit proces voor: ${vgl(p.L, p.R)}.`, big: 'Dit proces wordt nooit waargenomen. Welke behoudswet wordt geschonden?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Tel links en rechts: lading, baryongetal (proton en neutron +1) en leptongetal (elektron en zijn neutrino L<sub>e</sub> = +1, muon en zijn neutrino L<sub>μ</sub> = +1; antideeltjes −1).', ...opties(goed, namen.filter(n => n !== goed).slice(0, 4)), uitw: `${groot(kaal(goed))}. ${b.wetten.filter(w => !w.ok).map(w => `${kaal(w.n)}: links ${breuk(w.links)}, rechts ${breuk(w.rechts)}`).join('; ') || (goed === 'massa-energie' ? b.energie.tekst : b.impuls.tekst)}` }],
    scene: { type: 'behoud', L: p.L, R: p.R, stil: true, verberg: true }, naScene: { type: 'behoud', L: p.L, R: p.R }, res: kaal(goed) };
}
function d5Ontbreekt() {
  const [L, R, mis, af] = kies([
    [['n'], ['p', 'e-'], 'vbe', ['ve', 'g', 'e+']], [['pi+'], ['mu+'], 'vm', ['vbm', 've', 'g']], [['mu-'], ['e-', 'vbe'], 'vm', ['vbm', 've', 'g']],
    [['p', 'vbe'], ['n'], 'e+', ['e-', 'g', 'vbe']], [['p', 'p'], ['p', 'p', 'p'], 'pb', ['p', 'n', 'e-']], [['p', 'e-'], ['n'], 've', ['vbe', 'g', 'e+']], [['pi-'], ['mu-'], 'vbm', ['vm', 'vbe', 'g']]]);
  return { tag: 'behoudswetten', ask: `In dit proces ontbreekt één deeltje: ${L.map(sym).join(' + ')} → ${R.map(sym).join(' + ')} + ?`, big: 'Welk deeltje moet er nog bij?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies het deeltje', hint: 'Zet links en rechts de lading, het baryongetal en de leptongetallen onder elkaar. Wat moet het ontbrekende deeltje hebben om alles kloppend te maken?', ...opties(sym(mis), af.map(sym)), uitw: `${sym(mis)} (${deeltje(mis).n}): Q = ${breuk(deeltje(mis).Q)}, B = ${breuk(deeltje(mis).B)}, L<sub>e</sub> = ${breuk(deeltje(mis).Le)}, L<sub>μ</sub> = ${breuk(deeltje(mis).Lm)}` }],
    scene: { type: 'behoud', L, R, mis: true, stil: true }, naScene: { type: 'behoud', L, R: R.concat(mis) }, res: kaal(sym(mis)) };
}
function d5Anti() {
  const d = deeltje(kies(['e-', 'p', 'n', 'mu-', 've'])), a = deeltje(d.anti);
  const goed = `massa ${fmt(a.m || 0, 4)} MeV/c², lading ${breuk(a.Q)}, B = ${breuk(a.B)}, L = ${breuk(a.Le + a.Lm + a.Lt)}`;
  const af = [`massa ${fmt(a.m || 0, 4)} MeV/c², lading ${breuk(d.Q)}, B = ${breuk(d.B)}, L = ${breuk(d.Le + d.Lm + d.Lt)}`, `massa −${fmt(a.m || 0, 4)} MeV/c², lading ${breuk(a.Q)}, B = ${breuk(a.B)}, L = ${breuk(a.Le + a.Lm + a.Lt)}`, `massa ${fmt(a.m || 0, 4)} MeV/c², lading ${breuk(a.Q)}, B = ${breuk(d.B)}, L = ${breuk(d.Le + d.Lm + d.Lt)}`];
  return { tag: 'antideeltjes', ask: `Het ${d.n} (${d.s}) heeft massa ${fmt(d.m || 0, 4)} MeV/c², lading ${breuk(d.Q)}, baryongetal ${breuk(d.B)} en leptongetal ${breuk(d.Le + d.Lm + d.Lt)}.`, big: `Welke eigenschappen heeft het antideeltje ${a.s}?`,
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Een antideeltje heeft dezelfde massa. Alle "ladingen" zijn tegengesteld: elektrische lading, baryongetal en leptongetal.', ...opties(goed, af.filter(x => x !== goed)), uitw: goed }],
    scene: { type: 'behoud', L: [d.id], R: [a.id], tabel: true, stil: true }, naScene: { type: 'behoud', L: [d.id], R: [a.id], tabel: true }, res: kaal(a.s) };
}
function d5Kan() {
  const p = kies(PROCESSEN.filter(x => !x.kern)), b = behoud(p.L, p.R), goed = b.ok ? 'Ja, dit kan' : `Nee: ${b.fout === 'massa-energie' || b.fout === 'impuls' ? b.fout : kaal(b.fout)} is niet behouden`;
  const af = ['Ja, dit kan', 'Nee: lading is niet behouden', 'Nee: baryongetal is niet behouden', 'Nee: leptongetal L<sub>e</sub> is niet behouden', 'Nee: massa-energie is niet behouden'].map(kaal).filter(x => x !== goed);
  return { tag: 'kan dit?', ask: `Kan dit proces plaatsvinden? ${vgl(p.L, p.R)}`, big: 'Controleer alle behoudswetten.',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Controleer lading, baryongetal, leptongetallen, en bij één deeltje links: is de massa links groter dan rechts?', ...opties(goed, schud(af).slice(0, 3)), uitw: `${goed}. ${b.ok ? '' : b.wetten.find(w => !w.ok) ? '' : (b.fout === 'impuls' ? b.impuls.tekst : b.energie.tekst)}` }],
    scene: { type: 'behoud', L: p.L, R: p.R, stil: true, verberg: true }, naScene: { type: 'behoud', L: p.L, R: p.R }, res: goed };
}
/* ===== 6. Omkeren en kruisen ===== */
function d6Omkeer() {
  const p = kies(['bmin', 'paar', 'annihilatie', 'kvangst'].map(proces)), [L, R] = omkeren([p.L, p.R]), goed = vgl(L, R);
  const af = [vgl(p.L, p.R), vgl(L.map(antiVan), R.map(antiVan)), vgl(p.R.map(antiVan), p.L)].filter(x => x !== goed);
  return { tag: 'omkeerbaarheid', ask: `${groot(p.n)}: ${vgl(p.L, p.R)}.`, big: 'Wat is het omgekeerde proces?',
    steps: [
      { t: 'choice', titel: 'Omgekeerd proces', hint: 'Omkeren: verwissel de linker- en de rechterkant. De deeltjes blijven hetzelfde.', ...opties(goed, af), uitw: goed },
      { t: 'choice', kern: true, titel: 'Energie', hint: 'Komt er bij het ene proces energie vrij, dan moet je bij het omgekeerde proces energie toevoeren.', ...opties(behoud(p.L, p.R).mR < behoud(p.L, p.R).mL ? 'Bij het omgekeerde proces moet je energie toevoeren' : 'Bij het omgekeerde proces komt energie vrij', [behoud(p.L, p.R).mR < behoud(p.L, p.R).mL ? 'Bij het omgekeerde proces komt energie vrij' : 'Bij het omgekeerde proces moet je energie toevoeren', 'Het omgekeerde proces is altijd verboden']), uitw: 'Alle behoudswetten blijven gelden; alleen de energie gaat de andere kant op.' }],
    scene: { type: 'behoud', L: p.L, R: p.R, stil: true }, naScene: { type: 'behoud', L, R }, res: kaal(goed) };
}
function d6Kruis() {
  const [p, id, naam] = kies([[proces('kvangst'), 'e-', 'bètaplus-verval'], [proces('bmin'), 'vbe', 'neutrino vangen'], [proces('bmin'), 'e-', 'K-vangst (omgekeerd: p + e⁻ → …)'], [proces('pion'), 'vm', 'neutrino vangen']]);
  const [L, R] = kruis([p.L, p.R], id), goed = vgl(L, R), fout = [vgl(L.map(x => x === antiVan(id) ? id : x), R.map(x => x === antiVan(id) ? id : x)), vgl(R, L), vgl(p.L, p.R.filter(x => x !== id))].filter(x => x !== goed);
  return { tag: 'kruisingssymmetrie', ask: `Neem ${p.n}: ${vgl(p.L, p.R)}. Verplaats ${sym(id)} naar de andere kant van de pijl.`, big: 'Welk proces krijg je?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Bij kruisingssymmetrie verandert het deeltje in zijn antideeltje als het naar de andere kant gaat.', ...opties(goed, fout), uitw: `${goed}. ${sym(id)} wordt ${sym(antiVan(id))}; alle ladingen blijven kloppen.` }],
    scene: { type: 'behoud', L: p.L, R: p.R, stil: true }, naScene: { type: 'behoud', L, R }, res: kaal(goed) };
}
function d6Naam() {
  const p = kies(['bmin', 'bplus', 'kvangst', 'paar', 'annihilatie'].map(proces)), namen = ['bètamin-verval', 'bètaplus-verval (in een kern)', 'K-vangst', 'paarproductie', 'annihilatie'];
  return { tag: 'deeltjesprocessen', ask: vgl(p.L, p.R), big: 'Hoe heet dit proces?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'K-vangst: een proton vangt een elektron uit de K-schil. Annihilatie: deeltje en antideeltje verdwijnen. Paarproductie: er ontstaan een deeltje en een antideeltje.', ...opties(p.n, namen.filter(x => x !== p.n).slice(0, 3)), uitw: groot(p.n) }],
    scene: { type: 'behoud', L: p.L, R: p.R, kern: p.kern, stil: true }, naScene: { type: 'behoud', L: p.L, R: p.R, kern: p.kern }, res: p.n };
}
function d6Waterstof() {
  const dm = massa('H-1') - mn_u, E = dm * uMeV;
  return { tag: 'waarom geen verval?', bron: 'Naar Nova, opdracht K-vangst', ask: 'Bij K-vangst vangt een proton een elektron: p + e⁻ → n + ν<sub>e</sub>. Een waterstofatoom (¹H) bestaat uit precies een proton en een elektron.', big: 'Kan een waterstofatoom zo vervallen tot een neutron?', ctx: 'm(¹H-atoom) = 1,007825 u · m<sub>n</sub> = 1,008665 u',
    steps: [
      { t: 'num', titel: 'Massadefect', hint: 'Δm = m(¹H-atoom) − m<sub>n</sub>', label: 'Δm =', eenheid: 'u', ans: dm, uitw: `Δm = 1,007825 − 1,008665 = ${fmt(dm, 3)} u (negatief)` },
      { t: 'choice', kern: true, titel: 'Conclusie', hint: 'Een negatief massadefect betekent dat er energie bij moet.', ...opties('Nee: het massadefect is negatief, er zou energie bij moeten', ['Ja: alle behoudswetten kloppen, dus het gebeurt', 'Nee: de lading is niet behouden', 'Ja: er komt ' + fmt(-E, 2) + ' MeV vrij']), uitw: `Er is ${fmt(-E, 2)} MeV nodig. Waterstof is stabiel.` }],
    scene: { type: 'behoud', L: ['p', 'e-'], R: ['n', 've'], stil: true }, naScene: { type: 'behoud', L: ['p', 'e-'], R: ['n', 've'] }, res: 'nee, Δm < 0' };
}
/* ===== 7. Quarks en het standaardmodel ===== */
function d7Lading() {
  const q = kies([['u', 'u', 'd'], ['u', 'd', 'd'], ['u', 'u', 'u'], ['d', 'd', 'd'], ['u', 'd', 's'], ['u', 'ad'], ['d', 'au'], ['u', 'as'], ['s', 'au']]), h = hadron(q);
  return { tag: 'quarks', ask: `Een deeltje bestaat uit de quarks ${q.map(qSym).join(' ')}.`, big: 'Wat is de lading, en wat voor deeltje is het?', ctx: 'u, c, t: +⅔ e · d, s, b: −⅓ e · een antiquark heeft de tegengestelde lading',
    steps: [
      { t: 'num', titel: 'Lading (in e)', hint: 'Tel de ladingen van de quarks op. ' + q.map(x => `${qSym(x)}: ${breuk(qLading(x))}`).join(', '), label: 'Q =', eenheid: 'e', ans: h.Q, tol: 0.001, diag: [[-h.Q, 'Let op het teken van de antiquark.']], uitw: `${q.map(x => breuk(qLading(x))).join(' ')} = ${breuk(h.Q)}` },
      { t: 'choice', kern: true, titel: 'Soort deeltje', hint: 'Drie quarks: baryon (B = 1). Een quark en een antiquark: meson (B = 0).', ...opties(h.soort === 'baryon' ? 'baryon' : 'meson', ['baryon', 'meson', 'lepton'].filter(x => x !== (h.soort === 'baryon' ? 'baryon' : 'meson'))), uitw: `${h.soort}${h.naam ? ': het ' + h.naam + ' (' + h.s + ')' : ''}` }],
    scene: { type: 'hadron', q, stil: true, verberg: true }, naScene: { type: 'hadron', q }, res: `${breuk(h.Q)} e, ${h.soort}` };
}
function d7Samenstelling() {
  const [n, q, af] = kies([['proton', 'u u d', ['u d d', 'u u u', 'u d̄']], ['neutron', 'u d d', ['u u d', 'd d d', 'u ū']], ['π⁺-meson', 'u d̄', ['ū d', 'u u d', 'u d']], ['antiproton', 'ū ū d̄', ['u u d', 'ū d̄ d̄', 'u u d̄']]]);
  return { tag: 'quarks', ask: `Waaruit bestaat een ${n}?`, big: 'Kies de quarksamenstelling.', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Controleer de lading: u = +⅔, d = −⅓, en een antiquark heeft de tegengestelde lading.', ...opties(q, af), uitw: q }],
    scene: { type: 'standaard', stil: true }, naScene: { type: 'hadron', q: q.split(' ').map(x => ({ 'ū': 'au' })[x] || (x.length > 1 ? 'a' + x[0] : x)) }, res: q };
}
function d7Kracht() {
  const [v, goed] = kies([['Bij bètamin-verval verandert een d-quark in een u-quark.', 'W⁻-deeltje (zwakke kracht)'], ['De quarks in een proton worden bij elkaar gehouden.', 'gluon (sterke kracht)'], ['Twee elektronen stoten elkaar af.', 'foton (elektromagnetische kracht)'], ['Een neutrino botst op een elektron en vliegt verder, zonder dat er lading wordt uitgewisseld.', 'Z⁰-deeltje (zwakke kracht)']]);
  const alle = ['W⁻-deeltje (zwakke kracht)', 'gluon (sterke kracht)', 'foton (elektromagnetische kracht)', 'Z⁰-deeltje (zwakke kracht)'];
  return { tag: 'wisselwerkingsdeeltjes', ask: v, big: 'Welk wisselwerkingsdeeltje hoort hierbij?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Foton: elektromagnetisch. Gluon: sterk, tussen quarks. W en Z: zwak; alleen het W-deeltje verandert de soort quark.', ...opties(goed, alle.filter(x => x !== goed)), uitw: goed }],
    scene: { type: 'standaard', stil: true }, naScene: { type: 'standaard', sel: goed.startsWith('W') ? 'W' : goed.startsWith('gluon') ? 'gluon' : goed.startsWith('foton') ? 'foton' : 'Z' }, res: goed };
}
function d7Feynman() {
  const f = kies(FEYNMAN), alle = FEYNMAN.map(x => x.proces);
  return { tag: 'feynmandiagram', ask: 'Bekijk het feynmandiagram. De tijd loopt van onder naar boven. Een pijl terug in de tijd hoort bij een antideeltje.', big: 'Welk proces hoort bij dit diagram?',
    steps: [
      { t: 'choice', titel: 'Proces', hint: 'Kijk welke deeltjes onderaan binnenkomen en welke bovenaan weggaan.', ...opties(f.proces, alle.filter(x => x !== f.proces)), uitw: f.proces },
      { t: 'choice', kern: true, titel: 'Welke kracht?', hint: 'Een golflijn (foton): elektromagnetisch. Een W-deeltje: zwak.', ...opties(f.kracht, ['elektromagnetische kracht', 'zwakke kracht', 'sterke kracht', 'gravitatiekracht'].filter(x => x !== f.kracht).slice(0, 3)), uitw: f.kracht }],
    scene: { type: 'feynman', f: f.id, stil: true, verberg: true }, naScene: { type: 'feynman', f: f.id }, res: f.proces };
}
function d7Generatie() {
  const [a, b] = kies([['mu-', 'e-'], ['tau-', 'mu-'], ['tau-', 'e-']]), A = deeltje(a), Bd = deeltje(b), f = A.m / Bd.m;
  return { tag: 'generaties', ask: `Het ${A.n} (${A.s}) en het ${Bd.n} (${Bd.s}) zijn leptonen met dezelfde lading. Massa: ${fmt(A.m, 4)} en ${fmt(Bd.m, 4)} MeV/c².`, big: `Hoeveel keer zo zwaar is het ${A.n}, en kan het in een ${Bd.n} vervallen?`,
    steps: [
      { t: 'num', titel: 'Verhouding van de massa\'s', hint: 'Deel de massa\'s op elkaar.', label: 'factor =', eenheid: '', ans: f, uitw: `${fmt(f, 3)} keer zo zwaar` },
      { t: 'choice', kern: true, titel: 'Verval', hint: 'Een zwaarder deeltje kan vervallen in lichtere. Het leptongetal per generatie moet behouden blijven: daarvoor zijn er neutrino\'s nodig.', ...opties(`Ja, met twee neutrino's: ${vgl([a], [b, b === 'e-' ? 'vbe' : 'vbm', a === 'mu-' ? 'vm' : 'vt'])}`, [`Ja, zonder neutrino's: ${vgl([a], [b, 'g'])}`, 'Nee: een lepton kan nooit vervallen', `Nee: het ${Bd.n} is zwaarder`]), uitw: vgl([a], [b, b === 'e-' ? 'vbe' : 'vbm', a === 'mu-' ? 'vm' : 'vt']) }],
    scene: { type: 'standaard', sel: a, stil: true }, naScene: { type: 'behoud', L: [a], R: [b, b === 'e-' ? 'vbe' : 'vbm', a === 'mu-' ? 'vm' : 'vt'] }, res: `${fmt(f, 3)} ×` };
}

const S_ = t => t.replace(/_([a-z]+|kern|los)/g, '<sub>$1</sub>');
export const LEGUIT = Object.fromEntries(Object.entries({
  d1Richting: ['Op een bewegend geladen deeltje werkt in een magneetveld de lorentzkracht, loodrecht op de snelheid.', 'Daardoor beschrijft het deeltje een cirkel. Positief en negatief buigen de andere kant op.', 'Met de linkerhandregel vind je de richting; een negatief deeltje is een stroom de andere kant op.'],
  d1Straal: ['De lorentzkracht levert de middelpuntzoekende kracht: B·q·v = m·v²/r.', 'Dus r = m·v/(B·q): sneller of zwaarder geeft een grotere cirkel, een sterker veld een kleinere.'],
  d1Snelheid: ['Uit de straal op de foto volgt de snelheid: v = B·q·r/m.', 'Wordt de straal steeds kleiner (een spiraal), dan verliest het deeltje energie door te ioniseren.'],
  d1Detector: ['Geladen deeltjes ioniseren en laten een spoor achter; ongeladen niet.', 'Een calorimeter absorbeert de energie. Muonen komen overal doorheen; neutrino\'s worden bijna nooit gemeten.'],
  d2Linac: ['In elke spleet krijgt een deeltje met lading e de energie e·U: U elektronvolt.', 'Klassiek: E_k = ½mv². Bij hoge energie klopt dat niet meer.'],
  d2Klassiek: ['Met ½mv² vind je soms een snelheid groter dan c.', 'Dat kan niet: bij zulke energieën gelden de formules van de relativiteitstheorie.'],
  d2Buis: ['In de buizen is geen veld: het deeltje beweegt eenparig.', 'Het moet precies een halve periode in een buis zijn. Het gaat steeds sneller, dus de buizen worden steeds langer.'],
  d2Ring: ['In een circulaire versneller houdt een magneetveld de deeltjes in een cirkel.', 'Hoe groter de energie, hoe groter de straal of hoe sterker het veld moet zijn.'],
  d3Verval: ['Na een kernreactie is de totale massa kleiner: het massadefect.', 'Die massa is omgezet in energie: E = Δm·c², of 931,49 MeV per u.', 'Met atoommassa\'s vallen de elektronen links en rechts tegen elkaar weg.'],
  d3Fusie: ['Ook bij fusie en splijting is de massa na de reactie kleiner.', 'Neutronen tel je mee met hun eigen massa (1,008665 u).'],
  d3Bplus: ['Bij bètaplus heeft de dochter één elektron minder in het atoom, en er ontstaat een positron.', 'Daarom trek je twee elektronmassa\'s extra af.'],
  d3Zon: ['De zon zet elke seconde massa om in energie: Δm = E/c².', 'Dat is ruim 4 miljard kilogram per seconde.'],
  d4Eb: ['Bindingsenergie: de energie die je moet toevoeren om alle nucleonen los te krijgen.', 'De losse nucleonen wegen meer dan de kern. Het verschil × 931,49 MeV is de bindingsenergie.', 'Per nucleon ligt dat rond 8 MeV; ijzer-56 zit bijna bovenaan.'],
  d4Curve: ['Hoger in de grafiek: sterker gebonden.', 'Fusie van lichte kernen en splijting van zware kernen gaan omhoog in de grafiek: er komt energie vrij.', 'Voorbij ijzer kost fusie energie.'],
  d4Schatting: ['Alle nucleonen gaan van ongeveer 7,6 naar 8,5 MeV per nucleon.', 'Dat is per splijting ongeveer 200 MeV.'],
  d5Welke: ['In elk deeltjesproces zijn lading, baryongetal, leptongetal (per generatie), massa-energie en impuls behouden.', 'Eén geschonden wet is genoeg: dan gebeurt het proces nooit.'],
  d5Ontbreekt: ['Zet de getallen links en rechts onder elkaar.', 'Het ontbrekende deeltje moet precies het verschil hebben. Zo is het neutrino voorspeld.'],
  d5Anti: ['Een antideeltje heeft dezelfde massa.', 'Elektrische lading, baryongetal en leptongetal zijn tegengesteld.'],
  d5Kan: ['Controleer alle wetten, niet maar één.', 'Eén deeltje links: de massa links moet groter zijn dan rechts.'],
  d6Omkeer: ['Elk deeltjesproces kan ook omgekeerd.', 'Komt er bij de ene kant op energie vrij, dan kost de andere kant op energie.'],
  d6Kruis: ['Kruisingssymmetrie: verplaats een deeltje naar de andere kant en maak er het antideeltje van.', 'Zo hangen bètamin, bètaplus en K-vangst samen.'],
  d6Naam: ['Bètamin: n → p + e⁻ + ν̄. Bètaplus: p → n + e⁺ + ν (alleen in een kern). K-vangst: p + e⁻ → n + ν.', 'Paarproductie maakt een deeltje en een antideeltje; annihilatie laat ze verdwijnen in fotonen.'],
  d6Waterstof: ['Alle ladingen kloppen, maar het massadefect is negatief.', 'Er komt dan geen energie vrij: er zou energie bij moeten. Daarom is waterstof stabiel.'],
  d7Lading: ['Up-quarks hebben +⅔ e, down-quarks −⅓ e.', 'Drie quarks: baryon. Een quark met een antiquark: meson.'],
  d7Samenstelling: ['Proton: uud (+⅔ +⅔ −⅓ = +1). Neutron: udd (0).', 'Een antideeltje bestaat uit de antiquarks.'],
  d7Kracht: ['Elke fundamentele kracht heeft een eigen wisselwerkingsdeeltje.', 'Alleen het W-deeltje kan de soort quark veranderen: daardoor is bètaverval mogelijk.'],
  d7Feynman: ['In een feynmandiagram loopt de tijd omhoog. Elk knooppunt houdt de lading behouden.', 'Een pijl terug in de tijd is een antideeltje.'],
  d7Generatie: ['Muon en tau zijn zware broertjes van het elektron, elk met een eigen neutrino.', 'Het leptongetal per generatie blijft behouden: daarom komen er twee neutrino\'s bij het verval.']
}).map(([k, v]) => [k, v.map(S_)]));

export const LEVELS = [
  { id: 1, title: 'Deeltjes zien', ex: 'r = m·v/(B·q)', desc: 'De lorentzkracht in een bellenvat, banen berekenen en detectoren.', gens: [d1Richting, d1Straal, d1Snelheid, d1Detector] },
  { id: 2, title: 'Versnellers', ex: 'E<sub>k</sub> = q·U', desc: 'Lineaire en circulaire versnellers, en waar de klassieke mechanica ophoudt.', gens: [d2Linac, d2Klassiek, d2Buis, d2Ring] },
  { id: 3, title: 'Massadefect', ex: 'E = Δm·c²', desc: 'Het massadefect bij verval, fusie en splijting uit atoommassa\'s.', gens: [d3Verval, d3Verval, d3Fusie, d3Bplus, d3Zon] },
  { id: 4, title: 'Bindingsenergie', ex: 'E<sub>b</sub>/A', desc: 'Bindingsenergie van een kern en de grafiek per nucleon.', gens: [d4Eb, d4Eb, d4Curve, d4Schatting] },
  { id: 5, title: 'Behoudswetten', ex: 'Q, B, L', desc: 'Welke processen kunnen? Vind het ontbrekende deeltje en de geschonden wet.', gens: [d5Welke, d5Ontbreekt, d5Anti, d5Kan] },
  { id: 6, title: 'Omkeren en kruisen', ex: 'p + e⁻ → n + ν', desc: 'Omkeerbaarheid, kruisingssymmetrie en de namen van de processen.', gens: [d6Omkeer, d6Kruis, d6Naam, d6Waterstof] },
  { id: 7, title: 'Quarks en het standaardmodel', ex: 'uud', desc: 'Quarks, wisselwerkingsdeeltjes, generaties en feynmandiagrammen, afgewisseld met vragen uit de andere onderdelen.', gens: [d7Lading, d7Samenstelling, d7Kracht, d7Feynman, d7Generatie], mix: true }
];
export const ALLE_GENS = LEVELS.slice(0, 6).flatMap(l => l.gens);
export function maakVraag(levelId, i = 0, vermijd = []) {
  const L = LEVELS.find(l => l.id === levelId);
  const uit = lijst => { const vrij = lijst.filter(g_ => !vermijd.includes(g_.name)); return kies(vrij.length ? vrij : lijst); };
  const gen = L.mix ? (i % 2 === 0 ? uit(L.gens) : uit(ALLE_GENS)) : uit(L.gens);
  const q = gen(); q.gen = gen.name; q.legUit = LEGUIT[gen.name] || null;
  if (!q.steps.some(s => s.kern)) q.steps[q.steps.length - 1].kern = true;
  return opschonen(q);
}
export const GENERATORS = Object.fromEntries(LEVELS.flatMap(l => l.gens).map(f => [f.name, f]));
