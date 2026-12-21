/* =====================================================================
   Impuls en botsingen – rekenkern en vraaggenerators (geen DOM).
   Geladen door index.html en getest met
   node --test bronnen/impuls-botsingen/tests/model.test.mjs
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
   NATUURKUNDE VAN BOTSINGEN
   Afspraak: naar rechts is positief. e = restitutiecoëfficiënt:
   e = 1 volkomen elastisch (veren), e = 0 samen verder (klittenband).
   ===================================================================== */
export const g = 9.81;
/** Centrale botsing van twee karretjes. Geeft de snelheden na de botsing. */
export function botsing(m1, v1, m2, v2, e = 1) {
  const p = m1 * v1 + m2 * v2, M = m1 + m2;
  return { u1: (p + m2 * e * (v2 - v1)) / M, u2: (p + m1 * e * (v1 - v2)) / M };
}
export const impuls = (m, v) => m * v;
export const ek = (m, v) => 0.5 * m * v * v;
/** Alles over een botsing: impuls en energie voor en na. */
export function botsInfo(m1, v1, m2, v2, e = 1) {
  const { u1, u2 } = botsing(m1, v1, m2, v2, e), raakt = v1 > v2;
  const na = raakt ? [u1, u2] : [v1, v2];
  return { raakt, u1: na[0], u2: na[1], pVoor: m1 * v1 + m2 * v2, pNa: m1 * na[0] + m2 * na[1], EVoor: ek(m1, v1) + ek(m2, v2), ENa: ek(m1, na[0]) + ek(m2, na[1]) };
}
/** Uit elkaar duwen vanuit stilstand: totale impuls blijft 0. */
export const afduw = (m1, v1, m2) => -m1 * v1 / m2;
/** Ballistische slinger: kogel m met snelheid v blijft in blok M steken. */
export function slinger(m, M, v) { const u = m * v / (m + M); return { u, h: u * u / (2 * g), verlies: 1 - (m + M) * u * u / (m * v * v) }; }
/** Stoot met een halve sinus: F(t) = Fmax·sin(π·t/Δt). Oppervlakte = 2·Fmax·Δt/π. */
export function stoot(m, vIn, vUit, dt) {
  const dp = m * (vIn + vUit), Fgem = dp / dt, Fmax = Math.PI * dp / (2 * dt);
  return { dp, Fgem, Fmax };
}
/** Schuine elastische botsing van twee gelijke ballen. b = treffer als deel van de diameter (0 = recht, 1 = schampt). */
export function schuin(v0, b) {
  const a = Math.asin(Math.min(0.999, Math.max(0, b)));
  return { a, v1: v0 * Math.sin(a), v2: v0 * Math.cos(a), r1: Math.PI / 2 - a, r2: -a };
}

/* =====================================================================
   VRAAGGENERATORS (zelfde vorm als in de andere natuurkundelabs)
   ===================================================================== */
const F_ = (x, e, s = 3) => fmtE(x, e, s);
const kaal = h => String(h).replace(/<[^>]+>/g, '');
const kmh = v => v / 3.6;
const DINGEN = [
  { n: 'een vrachtwagen', m: 12000, v: 72, kmh: true }, { n: 'een personenauto', m: 1200, v: 108, kmh: true }, { n: 'een fietser met fiets', m: 85, v: 18, kmh: true },
  { n: 'een kogel', m: 0.010, v: 400, kmh: false }, { n: 'een voetbal', m: 0.43, v: 25, kmh: false }, { n: 'een tennisbal', m: 0.058, v: 50, kmh: false }, { n: 'een hardloper', m: 70, v: 9.5, kmh: false }
];
const mTekst = m => m < 1 ? `${fmt(m * 1000, 3)} g` : `${fmt(m, 3)} kg`;
const vTekst = d => `${fmt(d.v, 3)} ${d.kmh ? 'km/h' : 'm/s'}`;
function i1P() {
  const d = kies(DINGEN), v = d.kmh ? kmh(d.v) : d.v, p = d.m * v;
  const steps = [];
  if (d.kmh) steps.push({ t: 'num', titel: 'Reken de snelheid om naar m/s', hint: 'Deel door 3,6.', label: 'v =', eenheid: 'm/s', ans: v, diag: [[d.v * 3.6, 'Delen door 3,6, niet vermenigvuldigen.']], uitw: `${fmt(d.v, 3)} / 3,6 = ${F_(v, 'm/s')}` });
  if (d.m < 1) steps.push({ t: 'num', titel: 'Reken de massa om naar kg', hint: '1 g = 0,001 kg', label: 'm =', eenheid: 'kg', ans: d.m, uitw: `${mTekst(d.m)} = ${F_(d.m, 'kg')}` });
  steps.push({ t: 'num', kern: true, titel: 'Bereken de impuls', hint: 'p = m · v', label: 'p =', eenheid: 'kg m/s', ans: p, diag: [[d.m * d.v, 'Reken eerst om naar m/s.'], [d.m * 1000 * v, 'Reken de massa om naar kg.'], [0.5 * d.m * v * v, 'Dat is de bewegingsenergie. Impuls is m·v.']], uitw: `p = ${fmt(d.m, 3)} · ${fmt(v, 3)} = ${F_(p, 'kg m/s')}` });
  return { tag: 'impuls', ask: `${d.n[0].toUpperCase() + d.n.slice(1)} (${mTekst(d.m)}) beweegt met ${vTekst(d)}.`, big: 'Bereken de impuls.', steps,
    scene: { type: 'baan', m1: Math.min(5, Math.max(0.5, d.m / 300)), v1: 1.5, m2: 1, v2: 0, e: 1, stil: true, alleen1: true }, naScene: { type: 'baan', m1: 1, v1: 1.5, m2: 1, v2: 0, e: 1, alleen1: true }, res: `p = ${F_(p, 'kg m/s')}` };
}
function i1Vergelijk() {
  const set = schud(DINGEN).slice(0, 4), p = set.map(d => d.m * (d.kmh ? kmh(d.v) : d.v)), i = p.indexOf(Math.max(...p));
  return { tag: 'vergelijken', ask: set.map(d => `${d.n}: ${mTekst(d.m)}, ${vTekst(d)}`).join(' · '), big: 'Wat heeft de grootste impuls?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Reken p = m·v uit voor elk, in kg en m/s.', ...opties(set[i].n, set.filter((_, k) => k !== i).map(d => d.n)), uitw: set.map((d, k) => `${d.n}: ${F_(p[k], 'kg m/s')}`).join(' · ') }],
    scene: { type: 'baan', m1: 2, v1: 1.5, m2: 1, v2: 0, e: 1, stil: true, alleen1: true }, naScene: { type: 'baan', m1: 2, v1: 1.5, m2: 1, v2: 0, e: 1, alleen1: true }, res: set[i].n };
}
function i1Totaal() {
  const m1 = tussen(0.5, 3, 0.5), m2 = tussen(0.5, 3, 0.5), v1 = tussen(0.5, 2.5, 0.5), v2 = -tussen(0.5, 2.5, 0.5), p = m1 * v1 + m2 * v2;
  return { tag: 'impuls als vector', ask: `Karretje A (${fmt(m1, 2)} kg) rijdt met ${fmt(v1, 2)} m/s naar rechts. Karretje B (${fmt(m2, 2)} kg) rijdt met ${fmt(-v2, 2)} m/s naar links. Naar rechts is positief.`,
    big: 'Bereken de totale impuls.',
    steps: [
      { t: 'num', titel: 'Impuls van B (met teken)', hint: 'Naar links: negatieve snelheid, dus negatieve impuls.', label: 'p<sub>B</sub> =', eenheid: 'kg m/s', ans: m2 * v2, uitw: `p<sub>B</sub> = ${fmt(m2, 2)} · (${fmt(v2, 2)}) = ${F_(m2 * v2, 'kg m/s')}` },
      { t: 'num', kern: true, titel: 'Totale impuls', hint: 'Tel de impulsen op, met teken.', label: 'p<sub>tot</sub> =', eenheid: 'kg m/s', ans: p, tol: 0.03, diag: [[m1 * v1 - m2 * v2, 'B rijdt naar links: zijn impuls is negatief.']], uitw: `${fmt(m1 * v1, 3)} + (${fmt(m2 * v2, 3)}) = ${F_(p, 'kg m/s')}` }],
    scene: { type: 'baan', m1, v1, m2, v2, e: 1, stil: true }, naScene: { type: 'baan', m1, v1, m2, v2, e: 1 }, res: `p = ${F_(p, 'kg m/s')}` };
}
function i1Eenheid() {
  return { tag: 'eenheid', ask: 'De impuls is p = m·v. Uit de stoot F·Δt = Δp volgt nog een eenheid voor p.', big: 'Welke twee eenheden zijn gelijk aan de eenheid van impuls?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'kg · m/s = kg m s⁻¹. En N · s = (kg m s⁻²) · s.', ...opties('kg m/s en N s', ['kg m/s² en N', 'J en N m', 'kg m²/s² en J']), uitw: 'N s = kg m s⁻² · s = kg m s⁻¹ = kg m/s' }],
    scene: { type: 'stoot', m: 0.43, vIn: 20, vUit: 10, dt: 0.01, stil: true }, naScene: { type: 'stoot', m: 0.43, vIn: 20, vUit: 10, dt: 0.01 }, res: 'kg m/s = N s' };
}
function i2Samen() {
  const ctx = kies([['Een goederenwagon', 'rijdt tegen een stilstaande wagon en koppelt aan', 1000], ['Een karretje met klittenband', 'botst op een stilstaand karretje en ze blijven aan elkaar vastzitten', 1], ['Een auto', 'rijdt achterop een stilstaande auto en ze schuiven samen door', 1]]);
  const s = ctx[2], m1 = tussen(1, 4, 0.5) * s * (s === 1 ? 0.5 : 20), m2 = tussen(1, 4, 0.5) * s * (s === 1 ? 0.5 : 20), v1 = tussen(1, 5, 0.5), u = m1 * v1 / (m1 + m2);
  return { tag: 'samen verder', ask: `${ctx[0]} (${F_(m1, 'kg')}) ${ctx[1]}. De eerste heeft een snelheid van ${fmt(v1, 2)} m/s; de tweede heeft een massa van ${F_(m2, 'kg')}.`,
    big: 'Bereken de snelheid na de botsing.',
    steps: [
      { t: 'num', titel: 'Impuls vóór de botsing', hint: 'Alleen de eerste beweegt: p = m₁·v₁.', label: 'p<sub>voor</sub> =', eenheid: 'kg m/s', ans: m1 * v1, uitw: `${fmt(m1, 3)} · ${fmt(v1, 2)} = ${F_(m1 * v1, 'kg m/s')}` },
      { t: 'num', kern: true, titel: 'Snelheid na de botsing', hint: 'Impulsbehoud: p<sub>na</sub> = (m₁ + m₂)·u = p<sub>voor</sub>.', label: 'u =', eenheid: 'm/s', ans: u, diag: [[m1 * v1 / m2, 'Na de botsing bewegen ze samen: deel door m₁ + m₂.'], [v1 / 2, 'Alleen bij gelijke massa’s is het de helft.']], uitw: `u = ${fmt(m1 * v1, 3)} / ${fmt(m1 + m2, 3)} = ${F_(u, 'm/s')}` }],
    scene: { type: 'baan', m1: s === 1 ? m1 : m1 / 1000, v1, m2: s === 1 ? m2 : m2 / 1000, v2: 0, e: 0, stil: true, verberg: true }, naScene: { type: 'baan', m1: s === 1 ? m1 : m1 / 1000, v1, m2: s === 1 ? m2 : m2 / 1000, v2: 0, e: 0 }, res: `u = ${F_(u, 'm/s')}` };
}
function i2Tegemoet() {
  const m1 = tussen(0.5, 2.5, 0.5), m2 = tussen(0.5, 2.5, 0.5), v1 = tussen(1, 3, 0.5), v2 = -tussen(1, 3, 0.5), u = (m1 * v1 + m2 * v2) / (m1 + m2);
  if (Math.abs(u) < 0.05) return i2Tegemoet();
  return { tag: 'samen verder', ask: `Twee karretjes met klittenband rijden naar elkaar toe. A: ${fmt(m1, 2)} kg met ${fmt(v1, 2)} m/s naar rechts. B: ${fmt(m2, 2)} kg met ${fmt(-v2, 2)} m/s naar links. Ze blijven aan elkaar zitten.`,
    big: 'Hoe snel en welke kant op bewegen ze na de botsing?',
    steps: [
      { t: 'num', titel: 'Totale impuls (rechts = positief)', hint: 'p = m₁v₁ + m₂v₂, met v₂ negatief.', label: 'p<sub>tot</sub> =', eenheid: 'kg m/s', ans: m1 * v1 + m2 * v2, diag: [[m1 * v1 - m2 * v2, 'B rijdt naar links: negatieve impuls.']], uitw: `${fmt(m1 * v1, 3)} + (${fmt(m2 * v2, 3)}) = ${F_(m1 * v1 + m2 * v2, 'kg m/s')}` },
      { t: 'num', titel: 'Snelheid na de botsing (met teken)', hint: 'u = p<sub>tot</sub>/(m₁ + m₂)', label: 'u =', eenheid: 'm/s', ans: u, uitw: `u = ${fmt(m1 * v1 + m2 * v2, 3)}/${fmt(m1 + m2, 3)} = ${F_(u, 'm/s')}` },
      { t: 'choice', kern: true, titel: 'Welke kant op?', hint: 'Het teken van u zegt de richting.', ...opties(u > 0 ? 'naar rechts' : 'naar links', [u > 0 ? 'naar links' : 'naar rechts', 'ze staan stil']), uitw: u > 0 ? 'u > 0: naar rechts' : 'u < 0: naar links' }],
    scene: { type: 'baan', m1, v1, m2, v2, e: 0, stil: true, verberg: true }, naScene: { type: 'baan', m1, v1, m2, v2, e: 0 }, res: `u = ${F_(u, 'm/s')}` };
}
function i2Energie() {
  const m1 = tussen(0.5, 2, 0.5), m2 = tussen(0.5, 2, 0.5), v1 = tussen(1, 3, 0.5), u = m1 * v1 / (m1 + m2), E0 = ek(m1, v1), E1 = ek(m1 + m2, u);
  return { tag: 'energie bij een botsing', ask: `Een karretje van ${fmt(m1, 2)} kg rijdt met ${fmt(v1, 2)} m/s tegen een stilstaand karretje van ${fmt(m2, 2)} kg. Ze haken aan elkaar en rijden samen verder.`,
    big: 'Hoeveel bewegingsenergie gaat er verloren?',
    steps: [
      { t: 'num', titel: 'Snelheid na de botsing', hint: 'Impulsbehoud: u = m₁v₁/(m₁ + m₂)', label: 'u =', eenheid: 'm/s', ans: u, uitw: `u = ${F_(u, 'm/s')}` },
      { t: 'num', titel: 'E<sub>k</sub> vóór de botsing', hint: '½·m₁·v₁²', label: 'E<sub>k,voor</sub> =', eenheid: 'J', ans: E0, uitw: `${F_(E0, 'J')}` },
      { t: 'num', kern: true, titel: 'Verlies aan E<sub>k</sub>', hint: 'E<sub>k,na</sub> = ½·(m₁ + m₂)·u². Verlies = voor − na.', label: 'ΔE =', eenheid: 'J', ans: E0 - E1, diag: [[E1, 'Dat is de energie die over is. Trek af van E<sub>k,voor</sub>.']], uitw: `${fmt(E0, 3)} − ${fmt(E1, 3)} = ${F_(E0 - E1, 'J')}. Die energie wordt warmte en vervorming.` }],
    scene: { type: 'baan', m1, v1, m2, v2: 0, e: 0, stil: true, verberg: true }, naScene: { type: 'baan', m1, v1, m2, v2: 0, e: 0 }, res: `ΔE = ${F_(E0 - E1, 'J')}` };
}
function i3Afduw() {
  const C = kies([
    { zin: 'Twee schaatsers staan stil en duwen zich van elkaar af.', a: 'schaatser A', b: 'schaatser B', m1: () => tussen(40, 70, 5), m2: () => tussen(60, 95, 5), sc: 25 },
    { zin: 'Twee karretjes staan stil met een ingedrukte veer ertussen. De veer schiet los.', a: 'karretje A', b: 'karretje B', m1: () => tussen(0.5, 2, 0.5), m2: () => tussen(0.5, 3, 0.5), sc: 1 },
    { zin: 'Een astronaut zweeft stil in de ruimte en gooit een gereedschapskist weg.', a: 'de kist', b: 'de astronaut', m1: () => tussen(5, 15, 1), m2: () => tussen(70, 95, 5), sc: 25 }]);
  const m1 = C.m1(), m2 = C.m2(), v1 = tussen(1, 4, 0.5), v2 = afduw(m1, v1, m2), hoofd = t => t[0].toUpperCase() + t.slice(1);
  const sc = { type: 'afduw', m1: Math.min(4, Math.max(0.4, m1 / C.sc)), m2: Math.min(4, Math.max(0.4, m2 / C.sc)), v1: Math.min(2, v1) };
  return { tag: 'uit elkaar', ask: `${C.zin} ${hoofd(C.a)} (${fmt(m1, 3)} kg) krijgt een snelheid van ${fmt(v1, 2)} m/s. ${hoofd(C.b)} heeft een massa van ${fmt(m2, 3)} kg.`,
    big: `Bereken de snelheid van ${C.b}.`,
    steps: [
      { t: 'choice', titel: 'Hoe groot is de totale impuls?', hint: 'Voor het afduwen stond alles stil.', ...opties('0, voor en na', ['m₁·v₁, voor en na', 'Die wordt groter door het duwen', 'Die hangt af van de duwkracht']), uitw: 'p<sub>tot</sub> = 0: m₁·v₁ + m₂·v₂ = 0' },
      { t: 'num', kern: true, titel: `Snelheid van ${C.b} (met teken)`, hint: 'v₂ = −m₁·v₁/m₂. Het min-teken betekent: de andere kant op.', label: 'v₂ =', eenheid: 'm/s', ans: v2, diag: [[m2 * v1 / m1, 'Je hebt de massa’s verwisseld.']], uitw: `v₂ = −${fmt(m1, 3)} · ${fmt(v1, 2)}/${fmt(m2, 3)} = ${F_(v2, 'm/s')} (tegengesteld)` }],
    scene: { ...sc, stil: true }, naScene: sc, res: `v₂ = ${F_(v2, 'm/s')}` };
}
function i3Kanon() {
  const m = kies([2, 5, 8, 12]), v = tussen(200, 500, 50), M = tussen(500, 2000, 100), u = m * v / M;
  return { tag: 'terugslag', ask: `Een kanon van ${M} kg staat stil op wielen. Het schiet een kogel van ${m} kg weg met ${v} m/s.`, big: 'Met welke snelheid rolt het kanon terug?',
    steps: [{ t: 'num', kern: true, titel: 'Terugslagsnelheid', hint: 'Impulsbehoud vanuit stilstand: M·u = m·v.', label: 'u =', eenheid: 'm/s', ans: u, diag: [[v, 'Het kanon is veel zwaarder: het gaat veel langzamer.'], [M * v / m, 'Je hebt de massa’s verwisseld.']], uitw: `u = ${m} · ${v}/${M} = ${F_(u, 'm/s')}` }],
    scene: { type: 'afduw', m1: 0.6, m2: 4, v1: 2, stil: true }, naScene: { type: 'afduw', m1: 0.6, m2: 4, v1: 2 }, res: `u = ${F_(u, 'm/s')}` };
}
function i3Factor() {
  const f = kies([2, 3, 4, 5]);
  return { tag: 'redeneren', ask: `Twee karretjes staan stil met een veer ertussen. Karretje B is ${f} keer zo zwaar als A. De veer schiet los.`, big: 'Hoe verhoudt de snelheid van B zich tot die van A?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'm<sub>A</sub>·v<sub>A</sub> = m<sub>B</sub>·v<sub>B</sub> (in grootte).', ...factorOpties('De snelheid van B', 1 / f, [f, f * f, 1 / (f * f)]), uitw: `v<sub>B</sub> = v<sub>A</sub>/${f}. Ook de krachten zijn even groot (derde wet), maar B is zwaarder.` }],
    scene: { type: 'afduw', m1: 1, m2: f, v1: 1.6, stil: true }, naScene: { type: 'afduw', m1: 1, m2: f, v1: 1.6 }, res: `v_B = v_A/${f}` };
}
function i4Fgem() {
  const d = kies([['Een voetbal', 0.43, 'wordt weggeschoten vanuit stilstand en krijgt', 'Het contact met de schoen duurt'], ['Een golfbal', 0.046, 'wordt weggeslagen vanuit stilstand en krijgt', 'Het contact met de club duurt'], ['Een honkbal', 0.145, 'wordt vanuit stilstand weggeslagen en krijgt', 'Het contact met de knuppel duurt']]);
  const v = tussen(20, 60, 5), dt = tussen(2, 12, 1) / 1000, F = d[1] * v / dt;
  return { tag: 'stoot', ask: `${d[0]} (${mTekst(d[1])}) ${d[2]} een snelheid van ${v} m/s. ${d[3]} ${fmt(dt * 1000, 2)} ms.`, big: 'Bereken de gemiddelde kracht op de bal.',
    steps: [
      { t: 'num', titel: 'Verandering van de impuls', hint: 'Δp = m·Δv', label: 'Δp =', eenheid: 'kg m/s', ans: d[1] * v, uitw: `Δp = ${fmt(d[1], 3)} · ${v} = ${F_(d[1] * v, 'kg m/s')}` },
      { t: 'num', kern: true, titel: 'Gemiddelde kracht', hint: 'F·Δt = Δp, dus F = Δp/Δt. Reken ms om naar s.', label: 'F<sub>gem</sub> =', eenheid: 'N', ans: F, diag: [[d[1] * v / (dt * 1000), 'Reken ms om naar s: delen door 1000.']], uitw: `F = ${fmt(d[1] * v, 3)}/${fmt(dt, 3)} = ${F_(F, 'N')}` }],
    scene: { type: 'stoot', m: d[1], vIn: 0, vUit: v, dt, stil: true, verberg: true }, naScene: { type: 'stoot', m: d[1], vIn: 0, vUit: v, dt }, res: `F = ${F_(F, 'N')}` };
}
function i4Muur() {
  const m = tussen(0.2, 0.6, 0.05), v1 = tussen(8, 20, 1), v2 = Math.round(v1 * tussen(0.5, 0.9, 0.1)), dt = tussen(5, 20, 1) / 1000, dp = m * (v1 + v2);
  return { tag: 'stoot', ask: `Een bal van ${mTekst(m)} botst met ${v1} m/s loodrecht tegen een muur en kaatst terug met ${v2} m/s. Het contact duurt ${fmt(dt * 1000, 2)} ms.`, big: 'Bereken de gemiddelde kracht van de muur op de bal.',
    steps: [
      { t: 'num', titel: 'Grootte van Δp', hint: 'De bal keert om. Δv = v<sub>na</sub> − v<sub>voor</sub> = (−v₂) − v₁: de snelheden tellen op.', label: '|Δp| =', eenheid: 'kg m/s', ans: dp, diag: [[m * (v1 - v2), 'De bal keert om: de snelheden tellen op, niet af.'], [m * v1, 'Na het terugkaatsen heeft de bal weer snelheid. Tel die mee.']], uitw: `|Δp| = ${fmt(m, 3)} · (${v1} + ${v2}) = ${F_(dp, 'kg m/s')}` },
      { t: 'num', kern: true, titel: 'Gemiddelde kracht', hint: 'F = Δp/Δt', label: 'F<sub>gem</sub> =', eenheid: 'N', ans: dp / dt, diag: [[m * (v1 - v2) / dt, 'Gebruik Δp met de opgetelde snelheden.']], uitw: `F = ${fmt(dp, 3)}/${fmt(dt, 3)} = ${F_(dp / dt, 'N')}` }],
    scene: { type: 'stoot', m, vIn: v1, vUit: v2, dt, stil: true, verberg: true }, naScene: { type: 'stoot', m, vIn: v1, vUit: v2, dt }, res: `F = ${F_(dp / dt, 'N')}` };
}
function i4Airbag() {
  const f = kies([3, 5, 8, 10]);
  return { tag: 'redeneren', ask: `Bij een botsing komt het hoofd van een bestuurder tot stilstand. Met een airbag duurt het afremmen ${f} keer zo lang als tegen het stuur.`, big: 'Wat gebeurt er met de gemiddelde kracht op het hoofd?',
    steps: [
      { t: 'choice', titel: 'Wat blijft gelijk?', hint: 'Het hoofd gaat van dezelfde snelheid naar stilstand.', ...opties('De verandering van de impuls Δp', ['De kracht F', 'De tijd Δt', 'Niets']), uitw: 'Δp = m·Δv is in beide gevallen gelijk.' },
      { t: 'choice', kern: true, titel: 'De gemiddelde kracht …', hint: 'F = Δp/Δt', ...factorOpties('De kracht', 1 / f, [f, 1 / (f * f)]), uitw: `F = Δp/Δt: ${f} keer zo lang geeft een ${f} keer zo kleine kracht. Dezelfde oppervlakte onder de (F,t)-grafiek.` }],
    scene: { type: 'stoot', m: 5, vIn: 14, vUit: 0, dt: 0.01, stil: true, airbag: true }, naScene: { type: 'stoot', m: 5, vIn: 14, vUit: 0, dt: 0.01 * f, airbag: true }, res: `F wordt ${f} keer zo klein` };
}
function i4Oppervlak() {
  const Fm = tussen(200, 1200, 100), dt = tussen(4, 20, 2) / 1000, m = tussen(0.2, 0.6, 0.05), dp = 0.5 * Fm * dt;
  return { tag: '(F,t)-diagram', ask: `De kracht op een bal van ${mTekst(m)} neemt lineair toe tot ${Fm} N en dan weer lineair af tot 0, in totaal in ${fmt(dt * 1000, 2)} ms (een driehoek in het (F,t)-diagram). De bal lag eerst stil.`, big: 'Bereken de snelheid van de bal na de stoot.',
    steps: [
      { t: 'num', titel: 'Oppervlakte onder het (F,t)-diagram', hint: 'Driehoek: ½ · basis · hoogte. Die oppervlakte is de stoot = Δp.', label: 'Δp =', eenheid: 'N s', ans: dp, diag: [[Fm * dt, 'Het is een driehoek: neem de helft.']], uitw: `½ · ${fmt(dt, 3)} · ${Fm} = ${F_(dp, 'N s')}` },
      { t: 'num', kern: true, titel: 'Snelheid na de stoot', hint: 'v = Δp/m (vanuit stilstand).', label: 'v =', eenheid: 'm/s', ans: dp / m, uitw: `v = ${fmt(dp, 3)}/${fmt(m, 3)} = ${F_(dp / m, 'm/s')}` }],
    scene: { type: 'stoot', m, vIn: 0, vUit: dp / m, dt, driehoek: true, stil: true, verberg: true }, naScene: { type: 'stoot', m, vIn: 0, vUit: dp / m, dt, driehoek: true }, res: `v = ${F_(dp / m, 'm/s')}` };
}
function i5Soort() {
  const m = 1, v0 = 3, soort = kies(['elastisch', 'niet', 'onmogelijk']);
  const [u1, u2] = { elastisch: [0, 3], niet: [0.5, 2.5], onmogelijk: [-1, 4] }[soort];
  const E0 = ek(m, v0), E1 = ek(m, u1) + ek(m, u2);
  const T = { elastisch: 'Volkomen elastisch: E<sub>k</sub> blijft gelijk', niet: 'Niet elastisch: er gaat E<sub>k</sub> verloren', onmogelijk: 'Onmogelijk: er komt E<sub>k</sub> bij' };
  return { tag: 'elastisch of niet', ask: `Karretje A (1,0 kg) botst met 3,0 m/s op een stilstaand karretje B (1,0 kg). Na de botsing: v<sub>A</sub> = ${fmt(u1, 2)} m/s en v<sub>B</sub> = ${fmt(u2, 2)} m/s.`, big: 'Wat voor botsing is dit?',
    steps: [
      { t: 'num', titel: 'E<sub>k</sub> na de botsing (samen)', hint: '½·m·v<sub>A</sub>² + ½·m·v<sub>B</sub>²; vóór was het 4,5 J.', label: 'E<sub>k,na</sub> =', eenheid: 'J', ans: E1, uitw: `${F_(E1, 'J')} (vóór: ${F_(E0, 'J')})` },
      { t: 'choice', kern: true, titel: 'Wat voor botsing?', hint: 'De impuls klopt (3,0 kg m/s). Vergelijk de bewegingsenergie.', ...opties(T[soort], Object.values(T).filter(x => x !== T[soort])), uitw: T[soort] }],
    scene: { type: 'baan', m1: 1, v1: 3, m2: 1, v2: 0, e: 1, stil: true, verberg: true }, naScene: { type: 'baan', m1: 1, v1: 3, m2: 1, v2: 0, vast: [u1, u2] }, res: kaal(T[soort]) };
}
function i5Elastisch() {
  const m1 = tussen(0.5, 3, 0.5), m2 = tussen(0.5, 3, 0.5), v = tussen(1, 3, 0.5), { u1, u2 } = botsing(m1, v, m2, 0, 1);
  return { tag: 'elastische botsing', ask: `Karretje A (${fmt(m1, 2)} kg) rijdt met ${fmt(v, 2)} m/s op een stilstaand karretje B (${fmt(m2, 2)} kg). Er zit een veer tussen: de botsing is volkomen elastisch.`,
    big: 'Bereken de snelheid van B na de botsing.', ctx: 'Bij een volkomen elastische botsing tegen een stilstaand voorwerp geldt: v<sub>B</sub> = 2·m<sub>A</sub>·v/(m<sub>A</sub> + m<sub>B</sub>) en v<sub>A</sub> = (m<sub>A</sub> − m<sub>B</sub>)·v/(m<sub>A</sub> + m<sub>B</sub>). Die formules volgen uit impulsbehoud én energiebehoud samen.',
    steps: [
      { t: 'num', titel: 'Snelheid van B', hint: 'v<sub>B</sub> = 2·m<sub>A</sub>·v/(m<sub>A</sub> + m<sub>B</sub>)', label: 'v<sub>B</sub> =', eenheid: 'm/s', ans: u2, uitw: `v<sub>B</sub> = ${F_(u2, 'm/s')}` },
      Math.abs(u1) < 1e-9
        ? { t: 'choice', kern: true, titel: 'Wat doet A na de botsing?', hint: 'Gelijke massa’s: (m<sub>A</sub> − m<sub>B</sub>) = 0.', ...opties('A staat stil', ['A kaatst terug', 'A rijdt door met de halve snelheid']), uitw: 'A staat stil: de snelheden wisselen om.' }
        : { t: 'num', kern: true, titel: 'Snelheid van A (met teken)', hint: 'v<sub>A</sub> = (m<sub>A</sub> − m<sub>B</sub>)·v/(m<sub>A</sub> + m<sub>B</sub>). Controleer met impulsbehoud.', label: 'v<sub>A</sub> =', eenheid: 'm/s', ans: u1, diag: [[-u1, 'Let op het teken: is A zwaarder of lichter dan B?']], uitw: `v<sub>A</sub> = ${F_(u1, 'm/s')}${u1 < 0 ? ': A kaatst terug' : ': A rijdt door'}` }],
    scene: { type: 'baan', m1, v1: v, m2, v2: 0, e: 1, stil: true, verberg: true }, naScene: { type: 'baan', m1, v1: v, m2, v2: 0, e: 1 }, res: `v_B = ${F_(u2, 'm/s')}` };
}
function i5Wieg() {
  const n = kies([1, 2, 3]);
  return { tag: 'redeneren', ask: `Bij een wieg van Newton hangen vijf even zware stalen kogels tegen elkaar. Je laat aan de linkerkant ${n} kogel${n > 1 ? 's' : ''} los.`, big: 'Wat gebeurt er aan de rechterkant?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Zowel de impuls als de bewegingsenergie moeten (bijna) behouden blijven.', ...opties(`Er schieten ${n} kogel${n > 1 ? 's' : ''} weg, even snel`, [`Er schiet 1 kogel weg, ${n} keer zo snel`, `Er schieten ${n + 1} kogels weg, langzamer`, 'Alle kogels bewegen samen verder'].filter(t => !t.startsWith(`Er schieten ${n} kogel`))), uitw: `Alleen ${n} kogel${n > 1 ? 's' : ''} met dezelfde snelheid voldoet aan impulsbehoud én energiebehoud. Bijvoorbeeld 1 kogel met ${n} keer de snelheid: impuls klopt, maar E<sub>k</sub> zou ${n} keer zo groot worden.` }],
    scene: { type: 'wieg', n, stil: true }, naScene: { type: 'wieg', n }, res: `${n} kogel(s)` };
}
function i6Slinger() {
  const m = tussen(5, 20, 1) / 1000, M = tussen(1, 4, 0.5), h = tussen(4, 20, 1) / 100, u = Math.sqrt(2 * g * h), v = (m + M) * u / m;
  return { tag: 'ballistische slinger', ask: `Een kogel van ${mTekst(m)} wordt in een houten blok van ${fmt(M, 2)} kg geschoten dat aan touwen hangt. De kogel blijft in het blok steken. Het blok zwaait ${fmt(h * 100, 2)} cm omhoog.`,
    big: 'Bereken de snelheid van de kogel.',
    steps: [
      { t: 'num', titel: 'Snelheid van blok + kogel vlak na de inslag', hint: 'Bij het omhoog zwaaien geldt energiebehoud: ½·u² = g·h.', label: 'u =', eenheid: 'm/s', ans: u, diag: [[2 * g * h, 'Vergeet de wortel niet.']], uitw: `u = √(2·9,81·${fmt(h, 2)}) = ${F_(u, 'm/s')}` },
      { t: 'num', kern: true, titel: 'Snelheid van de kogel', hint: 'Bij de inslag geldt impulsbehoud (geen energiebehoud!): m·v = (m + M)·u.', label: 'v =', eenheid: 'm/s', ans: v, diag: [[M * u / m, 'Na de inslag bewegen kogel én blok: gebruik m + M.'], [Math.sqrt((m + M) * u * u / m), 'Bij de inslag gaat energie verloren. Gebruik impulsbehoud.']], uitw: `v = ${fmt(m + M, 4)} · ${fmt(u, 3)}/${fmt(m, 3)} = ${F_(v, 'm/s')}` }],
    scene: { type: 'slinger', m: m * 1000, M, v, stil: true, verberg: true }, naScene: { type: 'slinger', m: m * 1000, M, v }, res: `v = ${F_(v, 'm/s')}` };
}
function i6Waarom() {
  return { tag: 'redeneren', ask: 'Bij de ballistische slinger gebruik je eerst impulsbehoud (de inslag) en daarna energiebehoud (het omhoog zwaaien).', big: 'Waarom mag je bij de inslag geen energiebehoud gebruiken?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Wat gebeurt er met het hout en de kogel bij de inslag?', ...opties('Bij de inslag wordt veel bewegingsenergie omgezet in warmte en vervorming', ['Bij de inslag is de impuls niet behouden', 'Bij de inslag werkt de zwaartekracht', 'Energiebehoud geldt alleen bij hoge snelheden']), uitw: 'Het is een volkomen onelastische botsing: impuls blijft, bewegingsenergie niet. Bij het zwaaien wordt E<sub>k</sub> wel helemaal E<sub>z</sub>.' }],
    scene: { type: 'slinger', m: 10, M: 2, v: 300, stil: true }, naScene: { type: 'slinger', m: 10, M: 2, v: 300 }, res: 'warmte en vervorming' };
}
function i6Schuin() {
  const v0 = tussen(2, 4, 0.5), hoek = kies([20, 30, 40, 50, 60]), a = hoek * Math.PI / 180, v2 = v0 * Math.cos(a), v1 = v0 * Math.sin(a);
  return { tag: 'impuls als vector', ask: `Een biljartbal botst met ${fmt(v0, 2)} m/s schuin op een stilstaande bal van dezelfde massa. De gestoten bal gaat onder ${hoek}° met de oorspronkelijke richting weg. De botsing is elastisch.`,
    big: 'Bereken de snelheid van de gestoten bal.', ctx: 'Bij gelijke massa’s en een elastische botsing gaan de ballen onder 90° uit elkaar. Het impulsdiagram is dan een rechthoekige driehoek.',
    steps: [
      { t: 'choice', titel: 'Welke hoek maken de twee banen na de botsing?', hint: 'Impuls: v₀ = v₁ + v₂ als vectoren. Energie: v₀² = v₁² + v₂². Dat is Pythagoras.', ...opties('90°', ['45°', '180°', `${hoek}°`]), uitw: '90°: de vectoren v₁ en v₂ staan loodrecht op elkaar.' },
      { t: 'num', kern: true, titel: 'Snelheid van de gestoten bal', hint: 'v₂ = v₀·cos α', label: 'v₂ =', eenheid: 'm/s', ans: v2, diag: [[v1, 'Dat is de snelheid van de stotende bal (sin). De gestoten bal: cos.']], uitw: `v₂ = ${fmt(v0, 2)}·cos ${hoek}° = ${F_(v2, 'm/s')}; de stotende bal: ${F_(v1, 'm/s')}` }],
    scene: { type: 'schuin', v0, b: Math.sin(a), stil: true, verberg: true }, naScene: { type: 'schuin', v0, b: Math.sin(a) }, res: `v₂ = ${F_(v2, 'm/s')}` };
}
function i7Crash() {
  const m = tussen(900, 1600, 100), v = tussen(36, 72, 18), dt = tussen(8, 15, 1) / 100, vs = v / 3.6, F = m * vs / dt;
  return { tag: 'context', bron: 'Context: botsproef met een kreukelzone', ask: `Bij een botsproef rijdt een auto van ${m} kg met ${v} km/h tegen een betonblok en staat na ${fmt(dt, 2)} s stil. De kreukelzone vervormt.`,
    big: 'Bereken de gemiddelde kracht op de auto.',
    steps: [
      { t: 'num', titel: 'Snelheid in m/s', hint: 'Deel door 3,6.', label: 'v =', eenheid: 'm/s', ans: vs, uitw: `${v}/3,6 = ${F_(vs, 'm/s')}` },
      { t: 'num', kern: true, titel: 'Gemiddelde kracht', hint: 'F = Δp/Δt = m·v/Δt', label: 'F =', eenheid: 'N', ans: F, diag: [[m * v / dt, 'Reken km/h om naar m/s.']], uitw: `F = ${m} · ${fmt(vs, 3)}/${fmt(dt, 2)} = ${F_(F, 'N')}. Een kreukelzone maakt Δt groter en F kleiner.` }],
    scene: { type: 'stoot', m: 1, vIn: 14, vUit: 0, dt: 0.1, stil: true, airbag: true, verberg: true }, naScene: { type: 'stoot', m: 1, vIn: 14, vUit: 0, dt: 0.1, airbag: true }, res: `F = ${F_(F, 'N')}` };
}
function i7Ijshockey() {
  const m1 = 0.17, v1 = tussen(20, 40, 5), M = tussen(60, 90, 5), u = m1 * v1 / (M + m1);
  return { tag: 'context', bron: 'Context: keeper op het ijs', ask: `Een ijshockeykeeper (${M} kg) staat stil op het ijs. Hij vangt een puck van 170 g die met ${v1} m/s aankomt.`, big: 'Met welke snelheid glijdt de keeper achteruit?',
    steps: [{ t: 'num', kern: true, titel: 'Snelheid van de keeper met puck', hint: 'Samen verder: u = m·v/(m + M). Op ijs is er (bijna) geen wrijving.', label: 'u =', eenheid: 'm/s', ans: u, diag: [[m1 * v1 / M, 'Na het vangen bewegen keeper én puck: deel door M + m.']], uitw: `u = 0,17 · ${v1}/${fmt(M + m1, 4)} = ${F_(u, 'm/s')}` }],
    scene: { type: 'baan', m1: 0.4, v1: 2.4, m2: 4, v2: 0, e: 0, stil: true, verberg: true }, naScene: { type: 'baan', m1: 0.4, v1: 2.4, m2: 4, v2: 0, e: 0 }, res: `u = ${F_(u, 'm/s')}` };
}
function i7Raket() {
  const mg = tussen(1, 5, 0.5), vg = tussen(2000, 3500, 500), F = mg * vg;
  return { tag: 'context', bron: 'Context: raketmotor', ask: `Een raketmotor stoot per seconde ${fmt(mg, 2)} kg gas uit met ${vg} m/s ten opzichte van de raket.`, big: 'Bereken de stuwkracht.',
    steps: [{ t: 'num', kern: true, titel: 'Stuwkracht', hint: 'Per seconde krijgt het gas een impuls Δp = m·v. F = Δp/Δt, met Δt = 1 s.', label: 'F =', eenheid: 'N', ans: F, uitw: `F = ${fmt(mg, 2)} · ${vg} / 1 = ${F_(F, 'N')}. Het gas duwt even hard terug op de raket.` }],
    scene: { type: 'afduw', m1: 0.4, m2: 4, v1: 2, stil: true }, naScene: { type: 'afduw', m1: 0.4, m2: 4, v1: 2 }, res: `F = ${F_(F, 'N')}` };
}

const S_ = t => t.replace(/_([a-z]+|tot|voor|na)/g, '<sub>$1</sub>');
export const LEGUIT = Object.fromEntries(Object.entries({
  i1P: ['Impuls is massa maal snelheid: p = m·v. De eenheid is kg m/s.', 'Een zware vrachtwagen die langzaam rijdt, kan evenveel impuls hebben als een snelle kogel.', 'Impuls heeft een richting, net als snelheid.'],
  i1Vergelijk: ['Reken eerst alles om naar kg en m/s.', 'Een grote massa of een grote snelheid geeft een grote impuls.'],
  i1Totaal: ['Kies een positieve richting. Wat de andere kant op gaat, krijgt een min.', 'De totale impuls is de som met tekens.'],
  i1Eenheid: ['Uit F·Δt = Δp volgt: N s = kg m/s.'],
  i2Samen: ['Bij een botsing werken de karretjes even hard en even lang op elkaar (derde wet). Daardoor blijft de totale impuls gelijk.', 'Samen verder: de massa na de botsing is m₁ + m₂.', 'Bij gelijke massa’s halveert de snelheid.'],
  i2Tegemoet: ['Werk met tekens: rechts positief, links negatief.', 'Het teken van de uitkomst zegt welke kant ze op gaan.'],
  i2Energie: ['Impuls blijft behouden, bewegingsenergie niet altijd.', 'Bij samen verder gaat altijd bewegingsenergie verloren: het wordt warmte en vervorming.'],
  i3Afduw: ['Vóór het afduwen is de totale impuls 0. Na het afduwen ook.', 'Dus m₁·v₁ = −m₂·v₂: de lichtste krijgt de grootste snelheid, de andere kant op.'],
  i3Kanon: ['Kanon en kogel krijgen even grote, tegengestelde impulsen.', 'Een zwaar kanon krijgt maar een kleine terugslagsnelheid.'],
  i3Factor: ['Even grote impulsen: snelheid omgekeerd evenredig met de massa.'],
  i4Fgem: ['De stoot F·Δt is gelijk aan de verandering van de impuls Δp.', 'Een kort contact geeft een grote kracht.'],
  i4Muur: ['Bij terugkaatsen keert de snelheid om. Δv is dan de som van de twee snelheden.', 'Daarom is terugkaatsen een grotere stoot dan alleen stoppen.'],
  i4Airbag: ['Δp ligt vast: van rijden naar stilstand.', 'Een airbag of kreukelzone maakt Δt groter. Dan wordt F kleiner.', 'In het (F,t)-diagram blijft de oppervlakte gelijk: lager en breder.'],
  i4Oppervlak: ['De oppervlakte onder een (F,t)-diagram is de stoot: Δp.', 'Bij een driehoek is dat ½ · Δt · F<sub>max</sub>.'],
  i5Soort: ['Volkomen elastisch: E_k blijft gelijk (bijvoorbeeld met een veer of stalen kogels).', 'Niet elastisch: een deel van E_k wordt warmte of vervorming.', 'Meer E_k na de botsing kan alleen als er energie wordt toegevoegd (bijvoorbeeld een explosie).'],
  i5Elastisch: ['Voor een elastische botsing heb je twee wetten nodig: impulsbehoud én energiebehoud.', 'Gelijke massa’s: de snelheden wisselen om. Zware tegen lichte: de zware rijdt door.'],
  i5Wieg: ['Twee behoudswetten leggen de uitkomst vast.', 'Eén kogel met dubbele snelheid heeft dezelfde impuls als twee kogels, maar twee keer zoveel energie.'],
  i6Slinger: ['Stap 1, de inslag: impulsbehoud (energie gaat verloren).', 'Stap 2, het zwaaien: energiebehoud (½u² = gh).', 'Reken terug: eerst u uit h, dan v uit u.'],
  i6Waarom: ['De kogel boort zich in het hout: wrijving en vervorming maken warmte.', 'Bij de inslag gaat meestal meer dan 99 % van de E_k verloren.'],
  i6Schuin: ['Impuls is een vector: teken de impulsen als pijlen.', 'Gelijke massa’s, elastisch: de banen staan na de botsing loodrecht op elkaar.'],
  i7Crash: ['Een kreukelzone verlengt de botsingstijd.', 'F = Δp/Δt: een langere tijd geeft een kleinere kracht op de inzittenden.'],
  i7Ijshockey: ['Vangen is een volkomen onelastische botsing: samen verder.', 'De keeper is veel zwaarder dan de puck: hij gaat maar langzaam.'],
  i7Raket: ['Een raket duwt gas naar achteren. Het gas duwt de raket naar voren (derde wet).', 'De stuwkracht is de impuls van het gas per seconde.']
}).map(([k, v]) => [k, v.map(S_)]));

export const LEVELS = [
  { id: 1, title: 'Impuls', ex: 'p = m·v', desc: 'Bereken de impuls, vergelijk impulsen en tel ze op met tekens.', gens: [i1P, i1P, i1Vergelijk, i1Totaal, i1Eenheid] },
  { id: 2, title: 'Samen verder', ex: 'm₁v₁ + m₂v₂ = (m₁ + m₂)·u', desc: 'Botsingen waarbij de voorwerpen aan elkaar blijven zitten. Ook naar elkaar toe, en het verlies aan bewegingsenergie.', gens: [i2Samen, i2Samen, i2Tegemoet, i2Energie] },
  { id: 3, title: 'Uit elkaar', ex: '0 = m₁v₁ + m₂v₂', desc: 'Afduwen, terugslag en een veer die losschiet: de totale impuls blijft nul.', gens: [i3Afduw, i3Afduw, i3Kanon, i3Factor] },
  { id: 4, title: 'Stoot', ex: 'F·Δt = Δp', desc: 'Gemiddelde kracht bij schoppen, terugkaatsen en een airbag. De oppervlakte onder een (F,t)-diagram.', gens: [i4Fgem, i4Muur, i4Airbag, i4Oppervlak] },
  { id: 5, title: 'Elastisch of niet', ex: 'E<sub>k</sub> voor en na', desc: 'Is een botsing elastisch? Snelheden bij een elastische botsing en de wieg van Newton.', gens: [i5Soort, i5Soort, i5Elastisch, i5Wieg] },
  { id: 6, title: 'Combineren', ex: 'impuls, dan energie', desc: 'Ballistische slinger en schuine botsingen: twee behoudswetten na elkaar of als vectoren.', gens: [i6Slinger, i6Slinger, i6Waarom, i6Schuin] },
  { id: 7, title: 'Contexten', ex: 'botsproef, ijshockey, raket', desc: 'Langere opgaven in echte situaties, afgewisseld met vragen uit de andere onderdelen.', gens: [i7Crash, i7Ijshockey, i7Raket], mix: true }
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
