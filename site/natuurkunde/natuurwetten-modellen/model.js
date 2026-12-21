/* =====================================================================
   Natuurwetten en modellen – rekenkern, modellen, meetreeksen en
   vraaggenerators (geen DOM). Geladen door index.html en getest met
   node --test bronnen/natuurwetten-modellen/tests/model.test.mjs

   Eenheden: SI. Computermodellen rekenen zoals Coach: eerst de kracht,
   dan a, dan v := v + a*dt, dan x := x + v*dt (semi-impliciete Euler).
   ===================================================================== */

export const g = 9.81;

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
/* vaste ruis voor meetreeksen: zelfde getallen bij elke start van Vrij proberen */
const RUIS = [0.012, -0.018, 0.006, 0.015, -0.009, -0.004, 0.017, -0.014, 0.008, -0.011];

/* =====================================================================
   1. SCHAALWETTEN: met welke macht van de lengteschaal groeit iets?
   ===================================================================== */
export const SCHAAL = [
  { id: 'persoon', n: 'Kleuter en volwassene', vraag: 'Waarom doen kiezelsteentjes een volwassene meer pijn dan een kleuter?', rijen: [['lengte l', 1], ['oppervlakte van de voetzolen', 2], ['volume, massa en zwaartekracht', 3], ['druk op de voetzolen (F/A)', 1]],
    uitkomst: 'De druk p = F/A groeit met l³/l² = l. Een volwassene drukt harder op de steentjes.' },
  { id: 'bol', n: 'Bol: oppervlak en volume', vraag: 'Waarom koelt een grote bol (of een olifant) langzamer af dan een kleine?', rijen: [['straal R', 1], ['oppervlakte 4πR²', 2], ['volume 4/3·πR³', 3], ['oppervlakte per volume', -1]],
    uitkomst: 'A/V groeit met R²/R³ = R⁻¹. Een grote bol heeft per kubieke meter minder oppervlak om warmte af te geven.' },
  { id: 'tokamak', n: 'Tokamak (ITER)', vraag: 'Waarom hoeft een grotere kernfusiereactor geen energie meer toegevoerd te krijgen?', rijen: [['alle afmetingen (factor k)', 1], ['buitenoppervlak: energieverlies', 2], ['volume: energieproductie', 3], ['productie gedeeld door verlies', 1]],
    uitkomst: 'De productie groeit met k³, het verlies met k². De verhouding groeit met k: bij een grote k blijft er netto energie over.' },
  { id: 'satelliet', n: 'Satelliet vlak boven een planeet', vraag: 'Hoe hangt de omlooptijd vlak boven het oppervlak af van de grootte van de planeet (bij gelijke dichtheid)?', rijen: [['straal R', 1], ['massa M = ρ·4/3·πR³', 3], ['r³ (baanstraal ≈ R)', 3], ['T² = 4π²r³/(GM)', 0]],
    uitkomst: 'r³ en M groeien allebei met R³. Die vallen tegen elkaar weg: T hangt alleen af van de dichtheid, niet van de grootte (R⁰).' },
  { id: 'draad', n: 'Gloeidraad: dikker maken', vraag: 'Een even lange draad wordt k keer zo dik, op dezelfde spanning. Hoe heet wordt hij?', rijen: [['dikte d', 1], ['doorsnede A, dus 1/R', 2], ['vermogen P = U²/R', 2], ['buitenoppervlak (2πr·l)', 1], ['T⁴ ∝ P/oppervlak', 1], ['temperatuur T', 0.25]],
    uitkomst: 'P groeit met d², het stralende oppervlak met d. Dan groeit T⁴ met d, dus T met d^¼. Twee keer zo dik: T wordt 2^¼ = 1,19 keer zo groot.' }
];
export const schaalFactor = (k, macht) => k ** macht;

/* =====================================================================
   2. VERBAND ZOEKEN: meetreeksen en coördinatentransformatie
   ===================================================================== */
export const TX = { 'x': v => v, 'x²': v => v * v, '√x': v => Math.sqrt(v), '1/x': v => 1 / v, '1/x²': v => 1 / (v * v) };
export const TY = { 'y': v => v, 'y²': v => v * v, '√y': v => Math.sqrt(v), '1/y': v => 1 / v, 'log(y₀/y)': (v, y0) => Math.log10(y0 / v) };
const LOG2 = Math.log10(2);
export const DATA = [
  { id: 'slinger', n: 'Slinger: periode en lengte', x: { s: 'l', e: 'm' }, y: { s: 'T', e: 's' }, xs: [0.20, 0.35, 0.50, 0.65, 0.80, 1.00],
    f: x => 2 * Math.PI * Math.sqrt(x / g), formule: 'T = 2π·√(l/g)', y0: null,
    combos: { 'x|y²': { naam: 'g', e: 'm/s²', uit: rc => 4 * Math.PI ** 2 / rc, uitleg: 'T² = (4π²/g)·l, dus rc = 4π²/g en g = 4π²/rc.' },
              '√x|y': { naam: 'g', e: 'm/s²', uit: rc => 4 * Math.PI ** 2 / (rc * rc), uitleg: 'T = (2π/√g)·√l, dus rc = 2π/√g en g = 4π²/rc².' } } },
  { id: 'koord', n: 'Trillend koord: golflengte en spankracht', x: { s: 'F', e: 'N' }, y: { s: 'λ', e: 'm' }, xs: [0.98, 1.96, 2.94, 3.92, 4.91],
    f: x => Math.sqrt(x / 1.24e-3) / 87, formule: 'λ = (1/f)·√(F/μ), met μ = 1,24 × 10⁻³ kg/m', y0: null,
    combos: { 'x|y²': { naam: 'f', e: 'Hz', uit: rc => 1 / Math.sqrt(rc * 1.24e-3), uitleg: 'λ² = F/(μ·f²), dus rc = 1/(μ·f²) en f = 1/√(rc·μ).' },
              '√x|y': { naam: 'f', e: 'Hz', uit: rc => 1 / (rc * Math.sqrt(1.24e-3)), uitleg: 'λ = √F/(f·√μ), dus rc = 1/(f·√μ) en f = 1/(rc·√μ).' } } },
  { id: 'licht', n: 'Lamp: lichtintensiteit en afstand', x: { s: 'r', e: 'm' }, y: { s: 'I', e: 'W/m²' }, xs: [0.50, 0.75, 1.00, 1.50, 2.00, 2.50],
    f: x => 40 / (4 * Math.PI * x * x), formule: 'I = P/(4π·r²)', y0: null,
    combos: { '1/x²|y': { naam: 'P', e: 'W', uit: rc => 4 * Math.PI * rc, uitleg: 'I = (P/4π)·(1/r²), dus rc = P/4π en P = 4π·rc.' },
              '1/x|√y': { naam: 'P', e: 'W', uit: rc => 4 * Math.PI * rc * rc, uitleg: '√I = √(P/4π)·(1/r), dus rc = √(P/4π) en P = 4π·rc².' } } },
  { id: 'water', n: 'Rood licht onder water', x: { s: 'd', e: 'm' }, y: { s: 'I', e: '% van I₀' }, xs: [0.25, 0.50, 1.00, 1.50, 2.00, 2.50],
    f: x => 100 * 0.5 ** (x / 0.56), formule: 'I = I₀·(½)^(d/d½), met I₀ = 100 %', y0: 100,
    combos: { 'x|log(y₀/y)': { naam: 'd½', e: 'm', uit: rc => LOG2 / rc, uitleg: 'log(I₀/I) = (log 2/d½)·d, dus rc = log 2/d½ en d½ = log 2/rc.' } } },
  { id: 'val', n: 'Vrije val: valhoogte en tijd', x: { s: 't', e: 's' }, y: { s: 'h', e: 'm' }, xs: [0.20, 0.30, 0.40, 0.50, 0.60, 0.70],
    f: x => 0.5 * g * x * x, formule: 'h = ½·g·t²', y0: null,
    combos: { 'x²|y': { naam: 'g', e: 'm/s²', uit: rc => 2 * rc, uitleg: 'h = (½g)·t², dus rc = ½g en g = 2·rc.' },
              'x|√y': { naam: 'g', e: 'm/s²', uit: rc => 2 * rc * rc, uitleg: '√h = √(g/2)·t, dus rc = √(g/2) en g = 2·rc².' } } }
];
/** Meetpunten met een beetje meetfout. ruis: array met relatieve afwijkingen (of null: willekeurig). */
export function meetpunten(d, ruis = RUIS) {
  return d.xs.map((x, i) => [x, d.f(x) * (1 + (ruis ? ruis[i % ruis.length] : (rnd() - 0.5) * 0.04))]);
}
export function transformeer(d, pts, tx, ty) { return pts.map(([x, y]) => [TX[tx](x), TY[ty](y, d.y0)]); }
/** Beste lijn door de oorsprong en hoe recht de punten liggen. */
export function lijnDoorOorsprong(pts) {
  let sxy = 0, sxx = 0; pts.forEach(([x, y]) => { sxy += x * y; sxx += x * x; });
  const rc = sxy / sxx;
  const gem = pts.reduce((s, p) => s + Math.abs(p[1]), 0) / pts.length;
  const rms = Math.sqrt(pts.reduce((s, [x, y]) => s + (y - rc * x) ** 2, 0) / pts.length);
  return { rc, afwijking: rms / gem, recht: rms / gem < 0.05 };
}

/* =====================================================================
   3. RAAKLIJN EN AFGELEIDE
   ===================================================================== */
export const FUNS = [
  { id: 'sinus', n: 'Trilling: u(t) = 2,0·sin(0,5π·t)', tmax: 8, yl: 'u (m)', dl: 'v (m/s)', f: t => 2 * Math.sin(0.5 * Math.PI * t), df: t => Math.PI * Math.cos(0.5 * Math.PI * t), afg: 'v(t) = u′(t) = 2,0 · 0,5π · cos(0,5π·t)' },
  { id: 'kwadraat', n: 'Optrekken: x(t) = 0,75·t²', tmax: 6, yl: 'x (m)', dl: 'v (m/s)', f: t => 0.75 * t * t, df: t => 1.5 * t, afg: 'v(t) = x′(t) = 1,5·t' },
  { id: 'verval', n: 'Verval: N(t) = 1000·(½)^(t/3)', tmax: 12, yl: 'N', dl: 'dN/dt (per s)', f: t => 1000 * 0.5 ** (t / 3), df: t => -Math.LN2 / 3 * 1000 * 0.5 ** (t / 3), afg: 'dN/dt = −(ln 2/3) · N(t)' }
];

/* =====================================================================
   4. BEHOUDSWETTEN
   ===================================================================== */
/** Centrale botsing: m1 met v0 tegen stilstaande m2. Geeft de twee uitkomsten die energie én impuls toestaan. */
export function botsing(m1, m2, v0) {
  return { mis: [v0, 0], raak: [(m1 - m2) / (m1 + m2) * v0, 2 * m1 / (m1 + m2) * v0] };
}
/** Hoeveel energie en impuls er na de botsing is (als fractie van ervoor). */
export function behoudCheck(m1, m2, v0, v1, v2) {
  return { E: (m1 * v1 * v1 + m2 * v2 * v2) / (m1 * v0 * v0), p: (m1 * v1 + m2 * v2) / (m1 * v0) };
}
/** Schakeling: U over R1 in serie met (R2 // R3). */
export function kring(U, R1, R2, R3) {
  const Rp = R2 * R3 / (R2 + R3), I = U / (R1 + Rp), U1 = I * R1, Up = I * Rp;
  return { I, U1, Up, I2: Up / R2, I3: Up / R3, Rp };
}
/** Bal recht omhoog met luchtweerstand: energieën in de tijd. */
export function worp(v0 = 12, m = 0.5, k = 0.012, dt = 0.002) {
  let h = 0, v = v0, t = 0, Q = 0; const uit = [];
  const E0 = 0.5 * m * v0 * v0;
  while (t < 10) {
    const Fw = -Math.sign(v) * k * v * v, a = (-m * g + Fw) / m;
    const vn = v + a * dt, hn = h + vn * dt;
    Q += Math.abs(Fw * vn * dt);
    v = vn; h = hn; t += dt;
    if (uit.length === 0 || t - uit.at(-1).t >= 0.02) uit.push({ t, h, v, Ek: 0.5 * m * v * v, Ez: m * g * h, Q });
    if (h < 0) break;
  }
  return { E0, uit };
}

/* =====================================================================
   5. COMPUTERMODELLEN (de modelbouwer)
   Elk model: regels in Coach en in Excel, parameters, een stapfunctie
   die precies doet wat de regels zeggen, en wat je kunt plotten.
   ===================================================================== */
const w = 6.23e-5;
export const MODELLEN = [
  { id: 'eenparig', n: 'Eenparige beweging', anim: 'auto', dt: 0.1, tEind: 10,
    params: [{ k: 'v', l: 'snelheid v', min: 0.5, max: 5, stap: 0.5, v: 2, e: 'm/s' }, { k: 'x0', l: 'beginplaats x', min: 0, max: 5, stap: 0.5, v: 1, e: 'm' }],
    init: p => ({ t: 0, x: p.x0 }), stap: (s, p, dt) => { s.x += p.v * dt; s.t += dt; },
    vars: { x: 'x (m)' }, plot: 'x',
    coach: [['dx', 'dx := v*dt'], ['x', 'x := x + dx'], ['t', 't := t + dt']],
    startC: p => ['t := 0', `x := ${coachGetal(p.x0)}`, `v := ${coachGetal(p.v)}`, 'dt := 0.1'],
    excel: { kol: 'A t · B x', cons: p => `E2 = v (${excelGetal(p.v)}) · E3 = dt (0,1)`, rij2: p => `A2 = 0 · B2 = ${excelGetal(p.x0)}`, regels: [['x', 'B3: =B2+$E$2*$E$3'], ['t', 'A3: =A2+$E$3']] },
    patroon: 'De verandering per stap (dx) is constant. Dan groeit x lineair: een rechte lijn.' },
  { id: 'verval', n: 'Radioactief verval', anim: 'kernen', dt: null, tEind: null,
    params: [{ k: 'th', l: 'halveringstijd t½', min: 1, max: 20, stap: 1, v: 5, e: 's' }],
    afgeleid: p => ({ k: Math.LN2 / p.th, dt: p.th / 100, tEind: 5 * p.th }),
    init: () => ({ t: 0, N: 1e6 }), stap: (s, p, dt) => { const dN = Math.LN2 / p.th * s.N * dt; s.N -= dN; s.t += dt; },
    vars: { N: 'N (kernen)' }, plot: 'N',
    coach: [['dN', 'dN := k*N*dt'], ['N', 'N := N - dN'], ['t', 't := t + dt']],
    startC: p => ['t := 0', 'N := 1.0E6', `k := ${coachGetal(Math.LN2 / p.th)}`, `dt := ${coachGetal(p.th / 100)}`],
    excel: { kol: 'A t · B N', cons: p => `E2 = k (${excelGetal(Math.LN2 / p.th)}) · E3 = dt (${excelGetal(p.th / 100)})`, rij2: () => 'A2 = 0 · B2 = 1,0E6', regels: [['N', 'B3: =B2-$E$2*B2*$E$3'], ['t', 'A3: =A2+$E$3']] },
    patroon: 'De afname per stap is evenredig met N zelf. Dan neemt N exponentieel af: elke t½ de helft. Een kleinere t½ betekent een grotere k.' },
  { id: 'veer', n: 'Massa aan een veer', anim: 'veer', dt: null, tEind: null,
    params: [{ k: 'C', l: 'veerconstante C', min: 0.1, max: 2, stap: 0.05, v: 0.3, e: 'N/m' }, { k: 'm', l: 'massa m', min: 0.1, max: 2, stap: 0.05, v: 0.5, e: 'kg' }, { k: 'u0', l: 'beginuitwijking u', min: 0.5, max: 3, stap: 0.1, v: 2, e: 'm' }],
    afgeleid: p => { const T = 2 * Math.PI * Math.sqrt(p.m / p.C); return { T, dt: +(T / 200).toPrecision(2), tEind: 3 * T }; },
    init: p => ({ t: 0, u: p.u0, v: 0, a: 0, F: 0 }), stap: (s, p, dt) => { s.F = -p.C * s.u; s.a = s.F / p.m; s.v += s.a * dt; s.u += s.v * dt; s.t += dt; },
    vars: { u: 'u (m)', v: 'v (m/s)', a: 'a (m/s²)' }, plot: 'u',
    coach: [['F', 'F := -C*u'], ['a', 'a := F/m'], ['v', 'v := v + a*dt'], ['u', 'u := u + v*dt'], ['t', 't := t + dt']],
    startC: (p, a) => ['t := 0', `u := ${coachGetal(p.u0)}`, 'v := 0', `C := ${coachGetal(p.C)}`, `m := ${coachGetal(p.m)}`, `dt := ${coachGetal(a.dt)}`],
    excel: { kol: 'A t · B u · C v · D F · E a', cons: (p, a) => `G2 = C (${excelGetal(p.C)}) · G3 = m (${excelGetal(p.m)}) · G4 = dt (${excelGetal(a.dt)})`, rij2: p => `A2 = 0 · B2 = ${excelGetal(p.u0)} · C2 = 0`,
      regels: [['F', 'D2: =-$G$2*B2'], ['a', 'E2: =D2/$G$3'], ['v', 'C3: =C2+E2*$G$4'], ['u', 'B3: =B2+C3*$G$4'], ['t', 'A3: =A2+$G$4']] },
    patroon: 'De versnelling is evenredig met −u: een harmonische trilling. De periode is T = 2π·√(m/C).' },
  { id: 'val', n: 'Vallen met luchtweerstand', anim: 'val', dt: 0.01, tEind: 120,
    params: [{ k: 'm', l: 'massa m', min: 0.1, max: 2, stap: 0.05, v: 0.5, e: 'kg' }, { k: 'kw', l: 'luchtweerstand k', min: 0.002, max: 0.05, stap: 0.002, v: 0.01, e: 'kg/m' }, { k: 'h0', l: 'beginhoogte h', min: 20, max: 400, stap: 10, v: 200, e: 'm' }],
    init: p => ({ t: 0, h: p.h0, v: 0, a: -g, Fw: 0 }),
    stap: (s, p, dt) => { const Fz = -p.m * g; s.Fw = -Math.sign(s.v) * p.kw * s.v * s.v; s.a = (Fz + s.Fw) / p.m; s.v += s.a * dt; s.h += s.v * dt; s.t += dt; if (s.h <= 0) return false; },
    vars: { h: 'h (m)', v: 'v (m/s)', a: 'a (m/s²)' }, plot: 'v',
    coach: [['Fz', 'Fz := -m*g'], ['Fw', 'Fw := -Teken(v)*k*v^2'], ['Fres', 'Fres := Fz + Fw'], ['a', 'a := Fres/m'], ['v', 'v := v + a*dt'], ['h', 'h := h + v*dt'], ['t', 't := t + dt'], ['stop', 'Als h <= 0 Dan Stop EindAls']],
    startC: p => ['t := 0', `h := ${coachGetal(p.h0)}`, 'v := 0', `m := ${coachGetal(p.m)}`, `k := ${coachGetal(p.kw)}`, 'g := 9.81', 'dt := 0.01'],
    excel: { kol: 'A t · B h · C v · D F<sub>res</sub> · E a', cons: p => `G2 = m (${excelGetal(p.m)}) · G3 = k (${excelGetal(p.kw)}) · G4 = g (9,81) · G5 = dt (0,01)`, rij2: p => `A2 = 0 · B2 = ${excelGetal(p.h0)} · C2 = 0`,
      regels: [['Fres', 'D2: =-$G$2*$G$4-TEKEN(C2)*$G$3*C2^2'], ['a', 'E2: =D2/$G$2'], ['v', 'C3: =C2+E2*$G$5'], ['h', 'B3: =B2+C3*$G$5'], ['t', 'A3: =A2+$G$5']], noot: 'Excel stopt niet vanzelf. Kijk in kolom B waar h onder 0 komt.' },
    patroon: 'Eerst versnelt het voorwerp met g. De luchtweerstand groeit met v². Bij v<sub>eind</sub> = √(m·g/k) is F<sub>res</sub> = 0: de snelheid blijft constant.' },
  { id: 'kabel', n: 'Kabel glijdt over een rand', anim: 'kabel', dt: 0.01, tEind: 60,
    params: [{ k: 'L', l: 'lengte kabel L', min: 2, max: 20, stap: 1, v: 10, e: 'm' }, { k: 'x0', l: 'begin over de rand x', min: 0.1, max: 2, stap: 0.1, v: 0.1, e: 'm' }],
    init: p => ({ t: 0, x: p.x0, v: 0, a: 0 }),
    stap: (s, p, dt) => { const m = 5; let Meff = (s.x / p.L) * m; if (s.x > p.L) Meff = m; s.a = Meff * g / m; s.v += s.a * dt; s.x += s.v * dt; s.t += dt; if (s.x > 100) return false; },
    vars: { x: 'x (m)', v: 'v (m/s)', a: 'a (m/s²)' }, plot: 'x',
    coach: [['Meff', 'Meff := (x/L)*m'], ['als', 'Als x > L Dan Meff := m EindAls'], ['F', 'F := Meff*g'], ['a', 'a := F/m'], ['v', 'v := v + a*dt'], ['x', 'x := x + v*dt'], ['t', 't := t + dt'], ['stop', 'Als x > 100 Dan Stop EindAls']],
    startC: p => ['t := 0', `x := ${coachGetal(p.x0)}`, 'v := 0', 'm := 5', `L := ${coachGetal(p.L)}`, 'g := 9.81', 'dt := 0.01'],
    excel: { kol: 'A t · B x · C v · D M<sub>eff</sub> · E a', cons: p => `G2 = L (${excelGetal(p.L)}) · G3 = m (5) · G4 = dt (0,01)`, rij2: p => `A2 = 0 · B2 = ${excelGetal(p.x0)} · C2 = 0`,
      regels: [['Meff', 'D2: =ALS(B2>$G$2;$G$3;B2/$G$2*$G$3)'], ['a', 'E2: =D2*9,81/$G$3'], ['v', 'C3: =C2+E2*$G$4'], ['x', 'B3: =B2+C3*$G$4'], ['t', 'A3: =A2+$G$4']], noot: 'De ALS-functie doet hetzelfde als Als … Dan … EindAls in Coach.' },
    patroon: 'Zolang de kabel nog op de rand ligt, groeit de kracht met x: steeds sneller versnellen. Hangt alles over de rand (x > L), dan is a = g: een gewone val.' },
  { id: 'zonneauto', n: 'Zonneauto: een dag rijden', anim: 'zonneauto', dt: 1, tEind: 50400, tSchaal: 3600, tLabel: 't (h)',
    params: [{ k: 'Pm', l: 'maximaal vermogen P<sub>max</sub>', min: 200, max: 600, stap: 20, v: 300, e: 'W' }, { k: 'kw', l: 'luchtweerstand k', min: 0.03, max: 0.12, stap: 0.005, v: 0.06, e: 'kg/m' }, { k: 'm', l: 'massa m', min: 200, max: 400, stap: 10, v: 300, e: 'kg' }],
    init: () => ({ t: 0, x: 0, v: 1, P: 0, a: 0 }),
    stap: (s, p, dt) => { s.P = p.Pm * Math.sin(w * s.t); const Fm = s.P / s.v, Fw = p.kw * s.v * s.v; s.a = (Fm - Fw) / p.m; s.v += s.a * dt; if (s.v < 0.05) s.v = 0.05; s.x += s.v * dt; s.t += dt; },
    vars: { v: 'v (m/s)', x: 'x (m)', P: 'P (W)' }, plot: 'v',
    coach: [['P', 'P := Pmax*sin(w*t)'], ['Fm', 'Fmotor := P/v'], ['Fw', 'Fw := k*v^2'], ['a', 'a := (Fmotor - Fw)/m'], ['v', 'v := v + a*dt'], ['x', 'x := x + v*dt'], ['t', 't := t + dt']],
    startC: p => ['t := 0', 'x := 0', 'v := 1', `Pmax := ${coachGetal(p.Pm)}`, 'w := 6.23E-5', `k := ${coachGetal(p.kw)}`, `m := ${coachGetal(p.m)}`, 'dt := 1'],
    excel: { kol: 'A t · B x · C v · D P · E a', cons: p => `G2 = P<sub>max</sub> (${excelGetal(p.Pm)}) · G3 = k (${excelGetal(p.kw)}) · G4 = m (${excelGetal(p.m)}) · G5 = dt (1) · G6 = w (6,23E-5)`, rij2: () => 'A2 = 0 · B2 = 0 · C2 = 1',
      regels: [['P', 'D2: =$G$2*SIN($G$6*A2)'], ['a', 'E2: =(D2/C2-$G$3*C2^2)/$G$4'], ['v', 'C3: =C2+E2*$G$5'], ['x', 'B3: =B2+C3*$G$5'], ['t', 'A3: =A2+$G$5']] },
    patroon: 'Het vermogen volgt de zon. De auto rijdt steeds bijna met de snelheid waarbij P = k·v³: daar is de motorkracht gelijk aan de luchtweerstand.' },
  { id: 'planeet', n: 'Planeetbaan: geldt de kwadratenwet?', anim: 'planeet', dt: 0.01, tEind: 650,
    params: [{ k: 'macht', l: 'macht van r in F', min: -2.2, max: -1.8, stap: 0.02, v: -2, e: '' }, { k: 'vx', l: 'beginsnelheid v<sub>x</sub>', min: 0.8, max: 1.4, stap: 0.05, v: 1.2, e: '' }],
    init: p => ({ t: 0, x: 0, y: 10, vx: p.vx, vy: 0 }),
    stap: (s, p, dt) => { const r = Math.hypot(s.x, s.y), a = 10 * r ** p.macht / 1; s.vx += -s.x / r * a * dt; s.vy += -s.y / r * a * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.t += dt; },
    vars: { y: 'y' }, plot: 'xy',
    coach: [['r', 'r := sqrt(x^2 + y^2)'], ['F', 'F := c*r^macht'], ['a', 'a := F/m'], ['ax', 'ax := -x/r*a'], ['ay', 'ay := -y/r*a'], ['vx', 'vx := vx + ax*dt'], ['vy', 'vy := vy + ay*dt'], ['x', 'x := x + vx*dt'], ['y', 'y := y + vy*dt'], ['t', 't := t + dt']],
    startC: p => ['t := 0', 'm := 1', 'c := 10', `macht := ${coachGetal(p.macht)}`, 'x := 0', 'y := 10', `vx := ${coachGetal(p.vx)}`, 'vy := 0', 'dt := 0.01'],
    excel: { kol: 'A t · B x · C y · D v<sub>x</sub> · E v<sub>y</sub> · F r · G a', cons: p => `I2 = c (10) · I3 = macht (${excelGetal(p.macht)}) · I4 = m (1) · I5 = dt (0,01)`, rij2: p => `A2 = 0 · B2 = 0 · C2 = 10 · D2 = ${excelGetal(p.vx)} · E2 = 0`,
      regels: [['r', 'F2: =WORTEL(B2^2+C2^2)'], ['a', 'G2: =$I$2*F2^$I$3/$I$4'], ['vx', 'D3: =D2-B2/F2*G2*$I$5'], ['vy', 'E3: =E2-C2/F2*G2*$I$5'], ['x', 'B3: =B2+D3*$I$5'], ['y', 'C3: =C2+E3*$I$5'], ['t', 'A3: =A2+$I$5']] },
    patroon: 'Alleen bij macht −2 (de kwadratenwet) sluit de ellips precies. Bij −1,96 draait de baan steeds een stukje door: een rozet.' },
  { id: 'uitrijden', n: 'Uitrijdende auto: model passend maken', anim: 'auto', dt: 0.1, tEind: 600, meting: true,
    params: [{ k: 'kw', l: 'luchtweerstand k', min: 0.1, max: 1.0, stap: 0.02, v: 0.24, e: 'kg/m' }, { k: 'Fr', l: 'rolweerstand F<sub>rol</sub>', min: 0, max: 400, stap: 10, v: 70, e: 'N' }],
    init: () => ({ t: 0, x: 0, v: 33.3, a: 0 }),
    stap: (s, p, dt) => { const Fres = p.kw * s.v * s.v + p.Fr; s.a = -Fres / 1520; s.v += s.a * dt; s.x += s.v * dt; s.t += dt; if (s.v <= 0) { s.v = 0; return false; } },
    vars: { v: 'v (m/s)', x: 'x (m)' }, plot: 'v',
    coach: [['Fl', 'Flucht := k*v^2'], ['Fres', 'Fres := Flucht + Frol'], ['a', 'a := -Fres/m'], ['v', 'v := v + a*dt'], ['x', 'x := x + v*dt'], ['t', 't := t + dt'], ['stop', 'Als v <= 0 Dan Stop EindAls']],
    startC: p => ['t := 0', 'x := 0', 'v := 33.3', 'm := 1520', `k := ${coachGetal(p.kw)}`, `Frol := ${coachGetal(p.Fr)}`, 'dt := 0.1'],
    excel: { kol: 'A t · B x · C v · D F<sub>res</sub> · E a', cons: p => `G2 = k (${excelGetal(p.kw)}) · G3 = F<sub>rol</sub> (${excelGetal(p.Fr)}) · G4 = m (1520) · G5 = dt (0,1)`, rij2: () => 'A2 = 0 · B2 = 0 · C2 = 33,3',
      regels: [['Fres', 'D2: =$G$2*C2^2+$G$3'], ['a', 'E2: =-D2/$G$4'], ['v', 'C3: =C2+E2*$G$5'], ['x', 'B3: =B2+C3*$G$5'], ['t', 'A3: =A2+$G$5']] },
    patroon: 'Bij hoge snelheid bepaalt vooral k hoe snel de auto afremt; bij lage snelheid vooral F<sub>rol</sub>. Zo pas je het model stap voor stap aan de meting aan.' }
];
export const UITRIJ_ECHT = { kw: 0.40, Fr: 150 };
export const modelVan = id => MODELLEN.find(m => m.id === id);
export const standaard = M => Object.fromEntries(M.params.map(p => [p.k, p.v]));
/** Rekent een model door. Geeft maximaal ~1500 punten terug. */
export function draai(M, p = standaard(M)) {
  const a = M.afgeleid ? M.afgeleid(p) : { dt: M.dt, tEind: M.tEind };
  const dt = a.dt ?? M.dt, tEind = a.tEind ?? M.tEind, n = Math.ceil(tEind / dt), elk = Math.max(1, Math.ceil(n / 1500));
  const s = M.init(p), pts = [{ ...s }];
  let gestopt = false;
  for (let i = 1; i <= n; i++) {
    const r = M.stap(s, p, dt);
    if (i % elk === 0 || r === false) pts.push({ ...s });
    if (r === false) { gestopt = true; break; }
  }
  return { pts, dt, tEind, gestopt, a };
}
/** De meting bij de uitrijdende auto (de 'echte' auto, met kleine meetfouten, elke 10 s). */
export function uitrijMeting() {
  const r = draai(modelVan('uitrijden'), UITRIJ_ECHT), uit = [];
  for (let t = 0, i = 0; t <= r.pts.at(-1).t; t += 10, i++) { const q = r.pts.reduce((b, p) => Math.abs(p.t - t) < Math.abs(b.t - t) ? p : b); uit.push([t, Math.max(0, q.v * (1 + RUIS[i % RUIS.length] * 0.6))]); }
  return uit;
}

/* foute varianten per regel, in Coach en Excel (zelfde volgorde) */
export const GAT = {
  eenparig: { x: { coach: ['x := dx', 'x := x + v', 'x := x*dx'], excel: ['B3: =$E$2*$E$3', 'B3: =B2+$E$2', 'B3: =B2*$E$2*$E$3'], m: 'De nieuwe plaats is de oude plaats plus de verplaatsing in één stap: v·dt.' } },
  verval: { N: { coach: ['N := N + dN', 'N := dN', 'N := N - k*dt'], excel: ['B3: =B2+$E$2*B2*$E$3', 'B3: =$E$2*B2*$E$3', 'B3: =B2-$E$2*$E$3'], m: 'Per stap vervalt een vast deel van de kernen die er nog zijn: k·N·dt. Trek dat af van N.' } },
  veer: {
    F: { coach: ['F := C*u', 'F := -C/u', 'F := -u/C'], excel: ['D2: =$G$2*B2', 'D2: =-$G$2/B2', 'D2: =-B2/$G$2'], m: 'De veerkracht is evenredig met de uitwijking en wijst terug naar de evenwichtsstand: F = −C·u.' },
    a: { coach: ['a := F*m', 'a := m/F', 'a := F'], excel: ['E2: =D2*$G$3', 'E2: =$G$3/D2', 'E2: =D2'], m: 'Tweede wet van Newton: a = F/m.' },
    v: { coach: ['v := a*dt', 'v := v + a', 'v := v + u*dt'], excel: ['C3: =E2*$G$4', 'C3: =C2+E2', 'C3: =C2+B2*$G$4'], m: 'Nieuwe snelheid = oude snelheid + a·dt.' },
    u: { coach: ['u := v*dt', 'u := u + v', 'u := u + a*dt'], excel: ['B3: =C3*$G$4', 'B3: =B2+C3', 'B3: =B2+E2*$G$4'], m: 'Nieuwe uitwijking = oude uitwijking + v·dt.' } },
  val: {
    a: { coach: ['a := Fres*m', 'a := Fz/m', 'a := Fres'], excel: ['E2: =D2*$G$2', 'E2: =-$G$4', 'E2: =D2'], m: 'Tweede wet van Newton met de resulterende kracht: a = F<sub>res</sub>/m.' },
    h: { coach: ['h := v*dt', 'h := h - v*dt', 'h := h + a*dt'], excel: ['B3: =C3*$G$5', 'B3: =B2-C3*$G$5', 'B3: =B2+E2*$G$5'], m: 'h := h + v·dt. v is negatief (omlaag), dus h neemt vanzelf af.' } },
  kabel: {
    v: { coach: ['v := a*dt', 'v := v + a', 'v := v + x*dt'], excel: ['C3: =E2*$G$4', 'C3: =C2+E2', 'C3: =C2+B2*$G$4'], m: 'Nieuwe snelheid = oude snelheid + a·dt.' },
    x: { coach: ['x := v*dt', 'x := x + v', 'x := x + a*dt'], excel: ['B3: =C3*$G$4', 'B3: =B2+C3', 'B3: =B2+E2*$G$4'], m: 'Nieuwe plaats = oude plaats + v·dt.' } },
  zonneauto: {
    P: { coach: ['P := Pmax*sin(t)', 'P := Pmax*w*t', 'P := sin(w*t)'], excel: ['D2: =$G$2*SIN(A2)', 'D2: =$G$2*$G$6*A2', 'D2: =SIN($G$6*A2)'], m: 'Het vermogen volgt de zon: P = P<sub>max</sub>·sin(w·t). Zonder w zou de zon in een paar seconden op- en ondergaan.' },
    a: { coach: ['a := (Fmotor + Fw)/m', 'a := Fmotor/m', 'a := (P - Fw)/m'], excel: ['E2: =(D2/C2+$G$3*C2^2)/$G$4', 'E2: =D2/C2/$G$4', 'E2: =(D2-$G$3*C2^2)/$G$4'], m: 'De luchtweerstand werkt tegen: F<sub>res</sub> = F<sub>motor</sub> − F<sub>w</sub>, met F<sub>motor</sub> = P/v.' } },
  planeet: {
    r: { coach: ['r := x + y', 'r := sqrt(x + y)', 'r := x^2 + y^2'], excel: ['F2: =B2+C2', 'F2: =WORTEL(B2+C2)', 'F2: =B2^2+C2^2'], m: 'r is de afstand tot de zon: stelling van Pythagoras, r = √(x² + y²).' },
    vx: { coach: ['vx := ax*dt', 'vx := vx + ax', 'vx := vx + a*dt'], excel: ['D3: =-B2/F2*G2*$I$5', 'D3: =D2-B2/F2*G2', 'D3: =D2+G2*$I$5'], m: 'Behandel x en y apart: v<sub>x</sub> := v<sub>x</sub> + a<sub>x</sub>·dt, met a<sub>x</sub> = −(x/r)·a.' } },
  uitrijden: {
    a: { coach: ['a := Fres/m', 'a := -Fres*m', 'a := -m/Fres'], excel: ['E2: =D2/$G$4', 'E2: =-D2*$G$4', 'E2: =-$G$4/D2'], m: 'De weerstand remt de auto af: a = −F<sub>res</sub>/m.' },
    Fres: { coach: ['Fres := Flucht - Frol', 'Fres := Flucht*Frol', 'Fres := k*v + Frol'], excel: ['D2: =$G$2*C2^2-$G$3', 'D2: =$G$2*C2^2*$G$3', 'D2: =$G$2*C2+$G$3'], m: 'Beide weerstanden werken tegen de beweging: tel ze op. De luchtweerstand gaat met v².' } }
};

/* =====================================================================
   6. MODELLEN EN HUN GRENZEN
   ===================================================================== */
export const CYCLUS = ['Concreet probleem', 'Oriëntatie: het probleem begrijpen', 'Vereenvoudigen: aannamen kiezen', 'Mathematiseren: vergelijkingen opstellen', 'Vergelijkingen oplossen', 'Evaluatie: klopt de uitkomst?', 'Reflectie: een nieuwe vraag'];
export const CYCLUS_BLAD = [
  'Herfstbladeren dalen veel langzamer dan eikels. Kun je uit de daalsnelheid de dikte van een blad berekenen?',
  'Het blad daalt met een (bijna) constante snelheid. Groot en klein blad dalen even snel.',
  'Aannamen: constante snelheid, het blad ligt horizontaal, C<sub>w</sub> ≈ 1, alleen zwaartekracht en luchtweerstand.',
  'Constante snelheid: F<sub>res</sub> = 0 (eerste wet). m·g = ½·C<sub>w</sub>·ρ<sub>lucht</sub>·A·v², met m = ρ<sub>blad</sub>·A·d.',
  'A valt weg: d = C<sub>w</sub>·ρ<sub>lucht</sub>·v²/(2·ρ<sub>blad</sub>·g). Controleer de eenheid: m.',
  'Voorspelling: de oppervlakte doet er niet toe (klopt met de waarneming). Een dubbelgevouwen vel valt √2 keer zo snel.',
  'Beperking: een blad dwarrelt en ligt niet horizontaal. Nieuwe vraag: hoe neem je het dwarrelen mee?'];
export const ATOMEN = [
  { n: 'Demokritos', j: 'ca. 400 v.Chr.', beeld: 'deeltjes', wel: 'Stoffen bestaan uit ondeelbare deeltjes.', niet: 'Doet geen meetbare voorspellingen.' },
  { n: 'Dalton', j: '1808', beeld: 'bol', wel: 'Massaverhoudingen bij reacties en gasdruk (bolletjes botsen tegen de wand).', niet: 'Elektronen en lading.' },
  { n: 'Thomson', j: '1904', beeld: 'krentenbol', wel: 'Uit atomen kun je elektronen vrijmaken (krentenbolmodel).', niet: 'Waarom alfadeeltjes soms terugkaatsen.' },
  { n: 'Rutherford', j: '1911', beeld: 'kern', wel: 'Goudfolieproef: een kleine, zware, positieve kern; elektronen eromheen als een mini-zonnestelsel.', niet: 'Lijnenspectra; en waarom het elektron niet in de kern valt.' },
  { n: 'Bohr', j: '1913', beeld: 'schillen', wel: 'Lijnenspectra: alleen vaste energieniveaus, E<sub>n</sub> = −13,6 eV/n².', niet: 'Atomen met meer elektronen; waarom de niveaus vastliggen.' },
  { n: 'Chadwick', j: '1932', beeld: 'neutron', wel: 'De kern is zwaarder dan de protonen alleen: er zijn ook neutronen.', niet: 'Hoe de elektronen zich gedragen.' },
  { n: 'Schrödinger', j: '1926', beeld: 'wolk', wel: 'Het elektron als golf rond de kern: waarschijnlijkheidswolken met discrete energieën.', niet: 'Dit is het beste model nu; het omvat de oudere modellen.' }
];
/** Zonnecel met een gelijkmatig spectrum van 0 tot Emax. x = Egap/Emax. */
export function zonnecel(x) {
  const elek = 2 * x * (1 - x), nietGeabs = x * x, warmte = (1 - x) * (1 - x);
  return { elek, nietGeabs, warmte };
}
export const rekenstappen = N => N * (N - 1);

/* =====================================================================
   VRAAGGENERATORS
   Elke generator geeft { tag, ask, big, ctx?, bron?, steps, scene, naScene, res, code? }
   Stap: { t:'choice', titel, hint, opties, goed, fout, uitw, kern }
         { t:'num', titel, hint, label, ans, eenheid, diag, uitw, kern, tol }
   ===================================================================== */
const F_ = (x, e, s = 3) => fmtE(x, e, s);

/* ===== 1. Evenredigheden en schaalwetten ===== */
const VERBANDEN = [
  ['De stroomsterkte I en de spanning U, bij een vaste weerstand', 'I = U/R', 'recht evenredig'],
  ['De stroomsterkte I en de weerstand R, bij een vaste spanning', 'I = U/R', 'omgekeerd evenredig'],
  ['De gravitatiekracht F<sub>g</sub> en de afstand r', 'F<sub>g</sub> = G·m·M/r²', 'kwadratenwet (∝ 1/r²)'],
  ['De lichtintensiteit I van een ster op aarde en de afstand r', 'I = P/(4π·r²)', 'kwadratenwet (∝ 1/r²)'],
  ['De kinetische energie E<sub>k</sub> en de snelheid v', 'E<sub>k</sub> = ½·m·v²', 'kwadratisch (∝ v²)'],
  ['De lorentzkracht F<sub>L</sub> op een deeltje en zijn snelheid v', 'F<sub>L</sub> = B·q·v', 'recht evenredig'],
  ['De trillingstijd T van een massa-veersysteem en de massa m', 'T = 2π·√(m/C)', 'evenredig met de wortel (∝ √m)'],
  ['De golflengte λ en de frequentie f, bij een vaste golfsnelheid', 'v = f·λ', 'omgekeerd evenredig'],
  ['De druk p op een zuiger en de kracht F, bij een vaste oppervlakte', 'p = F/A', 'recht evenredig'],
  ['De kracht F op een lading en de afstand r tot een geladen bol', 'F = f·q·Q/r²', 'kwadratenwet (∝ 1/r²)'],
  ['Het uitgestraalde vermogen P van een ster en zijn temperatuur T', 'P = σ·A·T⁴', 'evenredig met T⁴'],
  ['De energie E<sub>n</sub> van een deeltje in een doos en zijn massa m', 'E<sub>n</sub> = n²·h²/(8·m·L²)', 'omgekeerd evenredig']
];
const SOORTEN = ['recht evenredig', 'omgekeerd evenredig', 'kwadratenwet (∝ 1/r²)', 'kwadratisch (∝ v²)', 'evenredig met de wortel (∝ √m)', 'evenredig met T⁴'];
function e1Soort() {
  const [ctx, form, goed] = kies(VERBANDEN);
  const af = schud(SOORTEN.filter(s => s !== goed)).slice(0, 3);
  return { tag: 'verband herkennen', ask: ctx + '.', big: 'Welk verband is dit?', ctx: `Formule: ${form}. De andere grootheden zijn constant.`,
    steps: [{ t: 'choice', kern: true, titel: 'Kies het verband', hint: 'Kijk waar de grootheid in de formule staat: boven of onder de deelstreep, en met welke macht.', ...opties(goed, af, Object.fromEntries(af.map(a => [a, 'Kijk naar de macht en of de grootheid boven of onder de deelstreep staat.']))), uitw: `${form}: ${goed}.` }],
    scene: { type: 'drieverbanden' }, naScene: { type: 'drieverbanden', markeer: goed }, res: goed };
}
function e1Factor() {
  const ob = kies(SCHAAL.filter(s => s.id !== 'draad')), k = kies([2, 3, 4, 0.5]), rij = kies(ob.rijen.slice(1));
  const f = k ** rij[1];
  return { tag: 'schaalwet', ask: `${ob.n}: alle lengtes worden ${k < 1 ? '2 keer zo klein' : k + ' keer zo groot'}.`, big: `Wat gebeurt er met: ${rij[0]}?`,
    ctx: ob.vraag,
    steps: [
      { t: 'choice', titel: 'Met welke macht van de lengteschaal groeit dit?', hint: 'Een oppervlakte groeit met l², een volume (en dus de massa) met l³. Deel je twee grootheden, trek dan de machten af.',
        ...opties(machtTekst(rij[1]), ['l', 'l²', 'l³', 'l⁻¹', 'l⁰'].filter(t => t !== machtTekst(rij[1]))),
        uitw: ob.uitkomst },
      { t: 'choice', kern: true, titel: 'Hoeveel keer zo groot?', hint: `Vul de factor in: (${k < 1 ? '½' : k})${supStr(rij[1])}.`, ...factorOpties(rij[0].split(' (')[0], f, [k, k ** 2, k ** 3, 1 / k].filter(x => Math.abs(x - f) > 1e-9)), uitw: `${k < 1 ? '½' : k}${supStr(rij[1])} = ${fmt(f, 3)}` }],
    scene: { type: 'schaal', obj: ob.id, k: 1 }, naScene: { type: 'schaal', obj: ob.id, k }, res: `${rij[0]}: ×${fmt(f, 3)}` };
}
/* de macht van een rij als tekst: 1 → l, 2 → l², −1 → l⁻¹, 0 → l⁰ */
const machtTekst = m => m === 1 ? 'l' : m === 0.25 ? 'l^¼' : 'l' + supStr(m);
function e1Macht() {
  const ob = kies(SCHAAL), r = ob.rijen.at(-1), goed = machtTekst(r[1]);
  const af = ['l', 'l²', 'l³', 'l⁻¹', 'l⁰', 'l^¼'].filter(t => t !== goed);
  return { tag: 'schaalwet opstellen', ask: ob.vraag, big: `${r[0]} is evenredig met …`, ctx: 'Ga uit van een voorwerp dat in alle richtingen evenveel is vergroot. l is de lengteschaal.',
    steps: [
      ...ob.rijen.slice(1, -1).map(([n, m], i) => ({ t: 'choice', titel: `Hoe groeit: ${n}?`, hint: 'Oppervlakte: l². Volume en massa: l³.', ...opties(machtTekst(m), ['l', 'l²', 'l³', 'l⁻¹', 'l⁰'].filter(t => t !== machtTekst(m)).slice(0, 3)), uitw: `${n}: ${machtTekst(m)}` })),
      { t: 'choice', kern: true, titel: `Dus: ${r[0]}`, hint: 'Combineer de stappen hierboven. Delen = machten aftrekken.', ...opties(goed, schud(af).slice(0, 3)), uitw: ob.uitkomst }],
    scene: { type: 'schaal', obj: ob.id, k: 1 }, naScene: { type: 'schaal', obj: ob.id, k: 2 }, res: `${r[0]} ∝ ${goed}` };
}
function e1Draad() {
  const k = kies([1.5, 2, 3]), l1 = tussen(1.0, 1.6, 0.1), T = k ** 0.25, l2 = l1 / T;
  return { tag: 'redeneren en rekenen', ask: `Twee even lange gloeidraden van hetzelfde materiaal hangen aan dezelfde spanning. De ene draad is ${fmt(k, 2)} keer zo dik. Het maximum van de stralingskromme van de dunne draad ligt bij λ<sub>max</sub> = ${fmt(l1, 2)} µm.`,
    big: 'Bereken λ<sub>max</sub> van de dikke draad.', ctx: 'Neem aan dat de soortelijke weerstand gelijk blijft. Gebruik de wet van Stefan-Boltzmann (P ∝ A<sub>buiten</sub>·T⁴) en de wet van Wien (λ<sub>max</sub>·T = constant).',
    steps: [
      { t: 'num', titel: 'Hoeveel keer zo groot is het vermogen van de dikke draad?', hint: 'R ∝ 1/A<sub>doorsnede</sub> ∝ 1/d². Bij dezelfde U is P = U²/R ∝ d².', label: 'P<sub>dik</sub>/P<sub>dun</sub> =', eenheid: '', ans: k * k, diag: [[k, 'De weerstand hangt af van de doorsnede: die groeit met d².']], uitw: `${fmt(k, 2)}² = ${fmt(k * k, 3)}` },
      { t: 'num', titel: 'Hoeveel keer zo groot is de temperatuur?', hint: 'P ∝ A<sub>buiten</sub>·T⁴ en A<sub>buiten</sub> ∝ d. Dus T⁴ ∝ d²/d = d.', label: 'T<sub>dik</sub>/T<sub>dun</sub> =', eenheid: '', ans: T, diag: [[Math.sqrt(k), 'T⁴ groeit met d, niet T².'], [k ** 0.5 * 1, 'Neem de vierdemachtswortel.']], uitw: `T⁴ wordt ${fmt(k, 2)} keer zo groot, dus T wordt ${fmt(k, 2)}^¼ = ${fmt(T, 3)} keer zo groot.` },
      { t: 'num', kern: true, titel: 'Bereken λ<sub>max</sub> van de dikke draad', hint: 'λ<sub>max</sub> is omgekeerd evenredig met T.', label: 'λ<sub>max</sub> =', eenheid: 'µm', ans: l2, diag: [[l1 * T, 'Een hogere temperatuur geeft een kleinere golflengte: deel door de factor.']], uitw: `${fmt(l1, 2)} / ${fmt(T, 3)} = ${fmt(l2, 3)} µm` }],
    scene: { type: 'schaal', obj: 'draad', k: 1 }, naScene: { type: 'schaal', obj: 'draad', k }, res: `λ = ${fmt(l2, 3)} µm` };
}

/* ===== 2. Vergelijkingen oplossen en eenheden ===== */
function e2Elektron() {
  const E = tussen(1.0, 9.0, 0.5), J = E * 1.602e-19, v = Math.sqrt(2 * J / 9.109e-31);
  return { tag: 'kwadratische vergelijking', ask: `Een elektron wordt versneld tot het een kinetische energie heeft van ${fmt(E, 2)} eV.`, big: 'Bereken de snelheid van het elektron.', ctx: 'm<sub>e</sub> = 9,109 × 10⁻³¹ kg · 1 eV = 1,602 × 10⁻¹⁹ J',
    steps: [
      { t: 'num', titel: 'Reken de energie om naar joule', hint: 'Vermenigvuldig met 1,602 × 10⁻¹⁹.', label: 'E<sub>k</sub> =', eenheid: 'J', ans: J, uitw: `${fmt(E, 2)} × 1,602 × 10⁻¹⁹ = ${F_(J, 'J')}` },
      { t: 'num', kern: true, titel: 'Bereken v', hint: 'E<sub>k</sub> = ½mv². Deel eerst door ½m, trek dan de wortel.', label: 'v =', eenheid: 'm/s', ans: v, diag: [[2 * J / 9.109e-31, 'Vergeet de wortel niet.'], [Math.sqrt(J / 9.109e-31), 'Deel door ½m: dat is vermenigvuldigen met 2/m.']], uitw: `v = √(2·${fmt(J, 3)}/9,109 × 10⁻³¹) = ${F_(v, 'm/s')}` }],
    scene: { type: 'vergelijking', soort: 'kwadratisch' }, naScene: { type: 'vergelijking', soort: 'kwadratisch' }, res: `v = ${F_(v, 'm/s')}` };
}
function e2Halveringsdikte() {
  const d = tussen(0.5, 2.0, 0.5), pct = tussen(40, 85, 1), rest = 1 - pct / 100, dh = d * Math.log10(0.5) / Math.log10(rest);
  return { tag: 'exponentiële vergelijking', ask: `De bovenste ${fmt(d, 2)} m water absorbeert ${pct} % van het rode licht.`, big: 'Bereken de halveringsdikte van water voor rood licht.', ctx: 'Voor licht in een materiaal geldt hetzelfde als voor straling: I = I₀·(½)^(d/d½).',
    steps: [
      { t: 'num', titel: 'Welk deel van het licht komt erdoor?', hint: '100 % − het geabsorbeerde deel. Schrijf het als een getal tussen 0 en 1.', label: 'I/I₀ =', eenheid: '', ans: rest, diag: [[pct / 100, 'Dat is het geabsorbeerde deel. Wat komt er dóór?']], uitw: `I/I₀ = ${fmt(rest, 2)}` },
      { t: 'num', kern: true, titel: 'Bereken d½', hint: 'Neem links en rechts de log: (d/d½)·log(½) = log(I/I₀). Dan d½ = d·log(½)/log(I/I₀).', label: 'd½ =', eenheid: 'm', ans: dh, diag: [[d * Math.log10(0.5) / Math.log10(pct / 100), 'Gebruik het deel dat dóórkomt, niet het geabsorbeerde deel.'], [d / 2, 'Het licht is niet precies na de helft van d gehalveerd. Gebruik de log.']], uitw: `d½ = ${fmt(d, 2)} · log 0,5 / log ${fmt(rest, 2)} = ${F_(dh, 'm')}` }],
    scene: { type: 'verband', data: 'water', tx: 'x', ty: 'y' }, naScene: { type: 'verband', data: 'water', tx: 'x', ty: 'log(y₀/y)', lijn: true }, res: `d½ = ${F_(dh, 'm')}` };
}
const EENHEDEN = [
  ['k in F<sub>w</sub> = k·v²', 'kg m⁻¹', ['kg m s⁻¹', 'N s m⁻¹', 'kg m⁻²'], 'k = F/v²: (kg m s⁻²)/(m² s⁻²) = kg m⁻¹.'],
  ['C in F = C·u (veerconstante)', 'kg s⁻²', ['kg m s⁻²', 'kg m⁻¹', 'N m'], 'C = F/u: (kg m s⁻²)/m = kg s⁻².'],
  ['G in F = G·m·M/r²', 'm³ kg⁻¹ s⁻²', ['N m kg⁻¹', 'kg m³ s⁻²', 'm² kg⁻² s⁻²'], 'G = F·r²/(m·M): (kg m s⁻²)·m²/kg² = m³ kg⁻¹ s⁻².'],
  ['h in E = h·f', 'kg m² s⁻¹', ['kg m² s⁻²', 'kg m s⁻¹', 'J s⁻¹'], 'h = E/f: (kg m² s⁻²)/s⁻¹ = kg m² s⁻¹.'],
  ['ρ<sub>lin</sub> in v = √(F/ρ<sub>lin</sub>) (koord)', 'kg m⁻¹', ['kg m⁻³', 'kg m s⁻²', 'kg s⁻¹'], 'ρ<sub>lin</sub> = F/v²: (kg m s⁻²)/(m² s⁻²) = kg m⁻¹.'],
  ['σ in P = σ·A·T⁴', 'kg s⁻³ K⁻⁴', ['W m⁻² K⁻⁴ s', 'kg m² s⁻³ K⁻⁴', 'J K⁻⁴'], 'σ = P/(A·T⁴): (kg m² s⁻³)/(m²·K⁴) = kg s⁻³ K⁻⁴.']
];
function e2Eenheid() {
  const [w_, goed, af, uitw] = kies(EENHEDEN);
  return { tag: 'eenheden', ask: `Leid de eenheid af van ${w_}.`, big: 'Geef de eenheid in SI-basiseenheden (kg, m, s, A, K).',
    ctx: 'N = kg m s⁻² · J = kg m² s⁻² · W = kg m² s⁻³',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de eenheid', hint: 'Maak de constante vrij in de formule. Vervang N, J en W door basiseenheden en vereenvoudig.', ...opties(goed, af), uitw: uitw }],
    scene: { type: 'vergelijking', soort: 'eenheid' }, naScene: { type: 'vergelijking', soort: 'eenheid' }, res: goed };
}
const VRIJ = [
  ['P = U·I', 'I', 'I = P/U', ['I = U/P', 'I = P·U', 'I = U − P']],
  ['E<sub>k</sub> = ½·m·v²', 'v', 'v = √(2·E<sub>k</sub>/m)', ['v = 2·E<sub>k</sub>/m', 'v = √(E<sub>k</sub>/2m)', 'v = √(½·m·E<sub>k</sub>)']],
  ['T = 2π·√(l/g)', 'g', 'g = 4π²·l/T²', ['g = 2π·l/T', 'g = 4π²·T²/l', 'g = l/(4π²·T²)']],
  ['F = G·m·M/r²', 'r', 'r = √(G·m·M/F)', ['r = G·m·M/F', 'r = √(F/(G·m·M))', 'r = (G·m·M/F)²']],
  ['v = √(F/ρ<sub>lin</sub>)', 'F', 'F = ρ<sub>lin</sub>·v²', ['F = v²/ρ<sub>lin</sub>', 'F = √(ρ<sub>lin</sub>·v)', 'F = ρ<sub>lin</sub>/v²']],
  ['I = I₀·(½)^(d/d½)', 'd', 'd = d½·log(I/I₀)/log(½)', ['d = d½·(I/I₀)/½', 'd = d½·log(½)/log(I/I₀)', 'd = log(I₀/I)·½']]
];
function e2Vrijmaken() {
  const [form, gr, goed, af] = kies(VRIJ);
  return { tag: 'formule omschrijven', ask: `Gegeven: ${form}.`, big: `Schrijf de formule om naar ${gr} = …`,
    steps: [{ t: 'choice', kern: true, titel: `Kies de juiste vorm voor ${gr}`, hint: 'Doe links en rechts van het =-teken steeds hetzelfde. Werk in kleine stapjes; een kwadraat haal je weg met een wortel, een macht met de log.', ...opties(goed, af), uitw: goed }],
    scene: { type: 'vergelijking', soort: 'vrijmaken' }, naScene: { type: 'vergelijking', soort: 'vrijmaken' }, res: goed };
}
function e2Halveringstijd() {
  const th = tussen(2, 30, 1), t = tussen(1, 4, 1) * th + kies([0, th / 2]), rest = 0.5 ** (t / th);
  return { tag: 'exponentiële vergelijking', ask: `Een radioactieve bron heeft een halveringstijd van ${th} dagen.`, big: `Welk deel van de kernen is na ${fmt(t, 3)} dagen nog over?`,
    steps: [
      { t: 'num', titel: 'Hoeveel halveringstijden zijn verstreken?', hint: 'Deel de tijd door t½.', label: 'n =', eenheid: '', ans: t / th, uitw: `${fmt(t, 3)}/${th} = ${fmt(t / th, 3)}` },
      { t: 'num', kern: true, titel: 'Bereken N/N₀', hint: 'N/N₀ = (½)ⁿ', label: 'N/N₀ =', eenheid: '', ans: rest, diag: [[1 / (t / th) / 2, 'Gebruik (½) tot de macht n.']], uitw: `(½)^${fmt(t / th, 3)} = ${fmt(rest, 3)}` }],
    scene: { type: 'raak', fun: 'verval', t: 3 }, naScene: { type: 'raak', fun: 'verval', t: 3 }, res: `N/N₀ = ${fmt(rest, 3)}` };
}

/* ===== 3. Grafiek rechtmaken ===== */
const RECHT = [
  ['slinger', 'T = 2π·√(l/g)', 'T² tegen l', ['T tegen l', 'T tegen l²', '1/T tegen l']],
  ['koord', 'λ = (1/f)·√(F/μ)', 'λ² tegen F', ['λ tegen F', 'λ tegen F²', 'λ tegen 1/F']],
  ['licht', 'I = P/(4π·r²)', 'I tegen 1/r²', ['I tegen r', 'I tegen 1/r', 'I tegen r²']],
  ['val', 'h = ½·g·t²', 'h tegen t²', ['h tegen t', 'h tegen √t', 'h tegen 1/t']],
  ['water', 'I = I₀·(½)^(d/d½)', 'log(I₀/I) tegen d', ['I tegen d', 'I tegen 1/d', 'I² tegen d']]
];
function e3Welke() {
  const [id, form, goed, af] = kies(RECHT), d = DATA.find(x => x.id === id);
  const combo = Object.keys(d.combos)[0].split('|');
  return { tag: 'coördinatentransformatie', ask: `${d.n}. Je wilt met een grafiek controleren of ${form} klopt.`, big: 'Wat zet je tegen elkaar uit om een rechte lijn door de oorsprong te krijgen?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de assen', hint: 'Zorg dat de formule de vorm y = constante · x krijgt. Alles wat vastligt, zit in de richtingscoëfficiënt.', ...opties(goed, af, Object.fromEntries(af.map(a => [a, 'Dan krijg je een kromme, geen rechte lijn door de oorsprong.']))), uitw: `${goed}: dan is de grafiek recht. ${d.combos[combo.join('|')].uitleg}` }],
    scene: { type: 'verband', data: id, tx: 'x', ty: 'y' }, naScene: { type: 'verband', data: id, tx: combo[0], ty: combo[1], lijn: true }, res: goed };
}
function e3Rc() {
  const d = kies(DATA), sleutel = Object.keys(d.combos)[0], c = d.combos[sleutel], [tx, ty] = sleutel.split('|');
  const pts = transformeer(d, meetpunten(d, null), tx, ty), rc = lijnDoorOorsprong(pts).rc, uit = c.uit(rc);
  const xs = pts.map(p => p[0]), xl = Math.max(...xs) * 0.9, yl = rc * xl;
  const asx = tx.replace('x', d.x.s), asy = ty.replace('y₀', d.y.s + '₀').replace('y', d.y.s);
  return { tag: 'richtingscoëfficiënt', ask: `${d.n}. In de grafiek staat ${asy} tegen ${asx}, met de beste rechte lijn door de oorsprong. Die lijn gaat door het punt (${fmt(xl, 3)} ; ${fmt(yl, 3)}).`,
    big: `Bepaal ${c.naam}.`, ctx: `Formule: ${d.formule}.`,
    steps: [
      { t: 'num', titel: 'Bepaal de richtingscoëfficiënt', hint: 'rc = Δy/Δx. De lijn gaat door de oorsprong, dus rc = y/x van het punt op de lijn.', label: 'rc =', eenheid: '', ans: rc, uitw: `rc = ${fmt(yl, 3)}/${fmt(xl, 3)} = ${fmt(rc, 3)}` },
      { t: 'num', kern: true, titel: `Bereken ${c.naam}`, hint: c.uitleg, label: `${c.naam} =`, eenheid: c.e, ans: uit, diag: [[1 / uit, 'Je hebt de verhouding omgedraaid.']], uitw: `${c.uitleg} ${c.naam} = ${F_(uit, c.e)}` }],
    scene: { type: 'verband', data: d.id, tx, ty, eigen: pts, lijn: true, punt: [xl, yl] }, naScene: { type: 'verband', data: d.id, tx, ty, eigen: pts, lijn: true, punt: [xl, yl] }, res: `${c.naam} = ${F_(uit, c.e)}` };
}
function e3Recht() {
  const d = kies(DATA.filter(x => x.id !== 'water')), sleutel = kies(Object.keys(d.combos)), [tx, ty] = sleutel.split('|');
  const fout = kies([['x', 'y'], ['x²', 'y'], ['x', 'y²'], ['1/x', 'y'], ['√x', 'y']].filter(([a, b]) => `${a}|${b}` !== sleutel && !d.combos[`${a}|${b}`]));
  const toon = kies([[tx, ty, true], [fout[0], fout[1], false]]);
  const pts = transformeer(d, meetpunten(d), toon[0], toon[1]), r = lijnDoorOorsprong(pts);
  const ja = r.recht;
  return { tag: 'grafiek beoordelen', ask: `${d.n} (${d.formule}). Je zet ${toon[1].replace('y', d.y.s)} uit tegen ${toon[0].replace('x', d.x.s)}.`, big: 'Bevestigt deze grafiek het verband?',
    steps: [{ t: 'choice', kern: true, titel: 'Wat zie je?', hint: 'Het verband klopt als de punten op een rechte lijn liggen die door de oorsprong gaat.',
      ...opties(ja ? 'Ja: de punten liggen op een rechte lijn door de oorsprong' : 'Nee: de punten liggen niet op een rechte lijn door de oorsprong', [ja ? 'Nee: de punten liggen niet op een rechte lijn door de oorsprong' : 'Ja: de punten liggen op een rechte lijn door de oorsprong', 'Ja: de lijn stijgt, dus het verband klopt']),
      fout: {}, uitw: ja ? 'Rechte lijn door de oorsprong: het verband klopt.' : `Met deze assen is de grafiek krom. Zet ${tx.replace('x', d.x.s)} op de x-as en ${ty.replace('y', d.y.s)} op de y-as.` }],
    scene: { type: 'verband', data: d.id, tx: toon[0], ty: toon[1], eigen: pts }, naScene: { type: 'verband', data: d.id, tx: toon[0], ty: toon[1], eigen: pts, lijn: true }, res: ja ? 'recht' : 'krom' };
}

/* ===== 4. Raaklijn en afgeleide ===== */
function e4Raaklijn() {
  const f = kies(FUNS.slice(0, 2)), t0 = f.id === 'sinus' ? kies([0, 2, 4]) : tussen(1, 5, 1), s = f.df(t0), y0 = f.f(t0), dt = 1;
  const p1 = [t0 - dt, y0 - s * dt], p2 = [t0 + dt, y0 + s * dt];
  return { tag: 'raaklijn', ask: `In de grafiek staat ${f.n}. Bij t = ${t0} s is de raaklijn getekend. Die gaat door (${fmt(p1[0], 2)} ; ${fmt(p1[1], 3)}) en (${fmt(p2[0], 2)} ; ${fmt(p2[1], 3)}).`,
    big: `Bepaal de snelheid op t = ${t0} s.`,
    steps: [{ t: 'num', kern: true, titel: 'Bepaal de steilheid van de raaklijn', hint: 'v = Δx/Δt van de raaklijn: (y₂ − y₁)/(t₂ − t₁).', label: 'v =', eenheid: 'm/s', ans: s, tol: 0.04, diag: [[y0 / t0, 'Dat is de gemiddelde snelheid vanaf t = 0. Gebruik de raaklijn.']], uitw: `v = (${fmt(p2[1], 3)} − ${fmt(p1[1], 3)})/(${fmt(2 * dt, 2)}) = ${F_(s, 'm/s')}. Met de afgeleide: ${f.afg} → ${F_(s, 'm/s')}.` }],
    scene: { type: 'raak', fun: f.id, t: t0, raak: true, stippen: [p1, p2], verberg: true }, naScene: { type: 'raak', fun: f.id, t: t0, raak: true, afgeleide: true }, res: `v = ${F_(s, 'm/s')}` };
}
function e4Vmax() {
  const A = tussen(0.5, 4, 0.5), T = tussen(1, 8, 0.5), v = 2 * Math.PI * A / T;
  return { tag: 'afgeleide', ask: `Een trilling heeft amplitude ${fmt(A, 2)} m en trillingstijd ${fmt(T, 2)} s: u(t) = A·sin(2π·t/T).`, big: 'Bereken de maximale snelheid.',
    steps: [
      { t: 'choice', titel: 'Wat is de afgeleide v(t) = u′(t)?', hint: 'De afgeleide van sin(c·t) is c·cos(c·t) (kettingregel).', ...opties('v(t) = (2π·A/T)·cos(2π·t/T)', ['v(t) = A·cos(2π·t/T)', 'v(t) = −(2π·A/T)·sin(2π·t/T)', 'v(t) = (A/T)·cos(t)']), uitw: 'v(t) = (2π·A/T)·cos(2π·t/T)' },
      { t: 'num', kern: true, titel: 'Bereken v<sub>max</sub>', hint: 'De cosinus is hoogstens 1.', label: 'v<sub>max</sub> =', eenheid: 'm/s', ans: v, diag: [[A / T, 'Vergeet de factor 2π niet.'], [A, 'Dat is de amplitude; neem de afgeleide.']], uitw: `v<sub>max</sub> = 2π·${fmt(A, 2)}/${fmt(T, 2)} = ${F_(v, 'm/s')}` }],
    scene: { type: 'raak', fun: 'sinus', t: 0, raak: true, verberg: true }, naScene: { type: 'raak', fun: 'sinus', t: 0, raak: true, afgeleide: true }, res: `v_max = ${F_(v, 'm/s')}` };
}
const GRAFIEK = [
  ['de steilheid van een (x,t)-diagram', 'de snelheid v', ['de versnelling a', 'de afgelegde afstand', 'de kracht F']],
  ['de steilheid van een (v,t)-diagram', 'de versnelling a', ['de snelheid v', 'de afgelegde afstand', 'het vermogen P']],
  ['de oppervlakte onder een (v,t)-diagram', 'de verplaatsing', ['de versnelling a', 'de snelheid v', 'de kracht F']],
  ['de oppervlakte onder een (F,x)-diagram', 'de arbeid W', ['het vermogen P', 'de snelheid v', 'de impuls p']],
  ['de oppervlakte onder een (P,t)-diagram', 'de energie E', ['de kracht F', 'het vermogen P', 'de stroomsterkte I']],
  ['de steilheid van een (N,t)-diagram', 'de activiteit (met een min-teken)', ['de halveringstijd', 'het aantal kernen', 'de dosis']]
];
function e4Betekenis() {
  const [w_, goed, af] = kies(GRAFIEK);
  return { tag: 'grafieken lezen', ask: `Je bepaalt ${w_}.`, big: 'Welke grootheid vind je zo?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de grootheid', hint: 'Steilheid = afgeleide (delen door Δt of Δx). Oppervlakte = optellen van y·Δx.', ...opties(goed, af), uitw: `${w_[0].toUpperCase() + w_.slice(1)} geeft ${goed}.` }],
    scene: { type: 'raak', fun: kies(['sinus', 'kwadraat']), t: 2, raak: true, verberg: true }, naScene: { type: 'raak', fun: 'kwadraat', t: 2, raak: true, afgeleide: true }, res: goed };
}
function e4Afleiden() {
  const a = tussen(0.5, 3, 0.5), v0 = tussen(0, 5, 1), t = tussen(1, 6, 1), v = v0 + a * t;
  return { tag: 'afgeleide', ask: `Voor de plaats van een fietser geldt x(t) = ${fmt(v0, 2)}·t + ${fmt(a / 2, 3)}·t² (SI).`, big: `Bereken de snelheid op t = ${t} s.`,
    steps: [{ t: 'num', kern: true, titel: 'Differentieer en vul in', hint: `v(t) = x′(t) = ${fmt(v0, 2)} + 2·${fmt(a / 2, 3)}·t`, label: 'v =', eenheid: 'm/s', ans: v, diag: [[(v0 * t + a / 2 * t * t) / t, 'Dat is de gemiddelde snelheid. Neem de afgeleide.'], [v0 + a / 2 * t, 'De afgeleide van c·t² is 2c·t.']], uitw: `v(${t}) = ${fmt(v0, 2)} + ${fmt(a, 2)}·${t} = ${F_(v, 'm/s')}` }],
    scene: { type: 'raak', fun: 'kwadraat', t: Math.min(5, t), raak: true, verberg: true }, naScene: { type: 'raak', fun: 'kwadraat', t: Math.min(5, t), raak: true, afgeleide: true }, res: `v = ${F_(v, 'm/s')}` };
}

/* ===== 5. Behoudswetten ===== */
function e5Biljart() {
  const v0 = tussen(2.0, 4.0, 0.5), v1 = +(v0 * tussen(0.3, 0.9, 0.05)).toFixed(2), v2 = Math.sqrt(v0 * v0 - v1 * v1);
  return { tag: 'behoud van energie', ask: `Een biljartbal botst met ${fmt(v0, 3)} m/s schuin tegen een identieke bal die stilligt (een schampschot). Na de botsing heeft de eerste bal een snelheid van ${fmt(v1, 3)} m/s. Er gaat geen energie verloren.`,
    big: 'Bereken de snelheid van de andere bal.',
    steps: [
      { t: 'choice', titel: 'Welke vergelijking volgt uit behoud van energie?', hint: 'Schrijf ½mv² voor en na. De massa’s zijn gelijk en vallen weg.', ...opties('v₁² + v₂² = v₀²', ['v₁ + v₂ = v₀', 'v₁·v₂ = v₀²', 'v₂ = v₀ − v₁']), uitw: 'v₁² + v₂² = v₀²: een cirkel in het (v₁,v₂)-vlak.' },
      { t: 'num', kern: true, titel: 'Bereken v₂', hint: 'v₂ = √(v₀² − v₁²)', label: 'v₂ =', eenheid: 'm/s', ans: v2, diag: [[v0 - v1, 'Bij een schampschot mag je de snelheden niet aftrekken: de energie gaat met v².']], uitw: `v₂ = √(${fmt(v0, 3)}² − ${fmt(v1, 3)}²) = ${F_(v2, 'm/s')}` }],
    scene: { type: 'biljart', m2: 1, v0, v1: null, toonE: true }, naScene: { type: 'biljart', m2: 1, v0, v1, v2, toonE: true, schamp: true }, res: `v₂ = ${F_(v2, 'm/s')}` };
}
const SYSTEMEN = [
  ['Een hoogspringster zet af en stijgt op. Je kijkt alleen naar haar bewegingsenergie.', 'E<sub>k</sub> + E<sub>z</sub> (persoon en aarde)', ['alleen E<sub>k</sub>', 'alleen E<sub>z</sub>', 'E<sub>k</sub> + de warmte in de lucht'], 'Tijdens de sprong wordt E<sub>k</sub> omgezet in E<sub>z</sub>. Neem de aarde mee in het systeem.'],
  ['Een bal valt met merkbare luchtweerstand.', 'E<sub>k</sub> + E<sub>z</sub> + de warmte in de lucht', ['E<sub>k</sub> + E<sub>z</sub>', 'alleen E<sub>k</sub>', 'alleen de warmte'], 'Door de wrijving ontstaat warmte. Pas als die meetelt, is de totale energie constant.'],
  ['Een fietser remt af tot stilstand op een vlakke weg.', 'E<sub>k</sub> + de warmte in remblokken en velg', ['alleen E<sub>k</sub>', 'E<sub>k</sub> + E<sub>z</sub>', 'alleen E<sub>z</sub>'], 'De bewegingsenergie wordt warmte in de remmen.'],
  ['Een slinger zwaait zonder wrijving heen en weer.', 'E<sub>k</sub> + E<sub>z</sub>', ['alleen E<sub>k</sub>', 'alleen E<sub>z</sub>', 'E<sub>k</sub> + warmte'], 'Zonder wrijving wisselen E<sub>k</sub> en E<sub>z</sub> elkaar af; de som blijft gelijk.']
];
function e5Systeem() {
  const [sit, goed, af, uitw] = kies(SYSTEMEN);
  return { tag: 'systeem kiezen', ask: sit, big: 'Welke energieën moeten in het systeem zitten, zodat de totale energie constant is?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies het systeem', hint: 'Een behoudswet geldt alleen voor een gesloten systeem: er lekt geen energie weg.', ...opties(goed, af), uitw }],
    scene: { type: 'systeem', delen: { ek: true, ez: false, q: false } }, naScene: { type: 'systeem', delen: { ek: true, ez: true, q: true } }, res: kaal(goed) };
}
const kaal = h => String(h).replace(/<[^>]+>/g, '');
function e5Kring() {
  const U = kies([6, 9, 12]), R1 = kies([10, 20, 30]), R2 = kies([20, 30, 60]), R3 = kies([20, 30, 60]), k = kring(U, R1, R2, R3);
  return { tag: 'behoud van lading en energie', ask: `Een spanningsbron van ${U} V voedt R₁ = ${R1} Ω in serie met R₂ = ${R2} Ω en R₃ = ${R3} Ω die parallel staan. Door R₁ loopt ${fmt(k.I, 3)} A en door R₂ ${fmt(k.I2, 3)} A.`,
    big: 'Bereken de stroom door R₃ en de spanning over R₁.',
    steps: [
      { t: 'num', titel: 'Stroom door R₃', hint: 'Behoud van lading: wat een knooppunt in gaat, komt er ook uit. I₁ = I₂ + I₃.', label: 'I₃ =', eenheid: 'A', ans: k.I3, diag: [[k.I + k.I2, 'In het knooppunt splitst de stroom: trek af.']], uitw: `I₃ = ${fmt(k.I, 3)} − ${fmt(k.I2, 3)} = ${F_(k.I3, 'A')}` },
      { t: 'num', kern: true, titel: 'Spanning over R₁', hint: 'Behoud van energie: U<sub>bron</sub> = U₁ + U<sub>parallel</sub>. Of gebruik U₁ = I₁·R₁.', label: 'U₁ =', eenheid: 'V', ans: k.U1, diag: [[k.Up, 'Dat is de spanning over het parallelle deel.']], uitw: `U₁ = ${fmt(k.I, 3)} · ${R1} = ${F_(k.U1, 'V')}; samen met ${fmt(k.Up, 3)} V over R₂ en R₃ is dat ${U} V.` }],
    scene: { type: 'kring', U, R1, R2, R3, verberg: true }, naScene: { type: 'kring', U, R1, R2, R3 }, res: `I₃ = ${F_(k.I3, 'A')}` };
}
function e5Worp() {
  const v0 = tussen(5, 15, 1), h = v0 * v0 / (2 * g);
  return { tag: 'behoud van energie', ask: `Een bal wordt met ${v0} m/s recht omhoog gegooid. Verwaarloos de luchtweerstand.`, big: 'Bereken hoe hoog de bal komt.',
    steps: [
      { t: 'choice', titel: 'Welke vergelijking gebruik je?', hint: 'Onderweg wordt bewegingsenergie zwaarte-energie. In het hoogste punt is v = 0.', ...opties('½·m·v₀² = m·g·h', ['m·v₀ = m·g·h', '½·m·v₀ = m·g·h', 'm·v₀² = m·g·h']), uitw: '½·m·v₀² = m·g·h; m valt weg.' },
      { t: 'num', kern: true, titel: 'Bereken h', hint: 'h = v₀²/(2g)', label: 'h =', eenheid: 'm', ans: h, diag: [[v0 * v0 / g, 'Vergeet de ½ niet.'], [v0 / (2 * g), 'v₀ in het kwadraat.']], uitw: `h = ${v0}²/(2·9,81) = ${F_(h, 'm')}` }],
    scene: { type: 'systeem', delen: { ek: true, ez: true, q: false }, v0, k: 0.0001 }, naScene: { type: 'systeem', delen: { ek: true, ez: true, q: false }, v0, k: 0.0001 }, res: `h = ${F_(h, 'm')}` };
}
function e5Mogelijk() {
  const v0 = 3, soort = kies(['samen', 'energie', 'impuls', 'stopshot']);
  const uit = { samen: [1.5, 1.5], energie: [-0.5, 3.5], impuls: [-1, 2], stopshot: [0, 3] }[soort];
  const TEKST = { stopshot: 'Ja: energie en impuls zijn allebei behouden', samen: 'Ja: de impuls is behouden; er gaat energie naar warmte', energie: 'Nee: er komt energie bij', impuls: 'Nee: de impuls is niet behouden' }, goed = TEKST[soort];
  const c = behoudCheck(1, 1, v0, uit[0], uit[1]);
  return { tag: 'behoudswetten', ask: `Een biljartbal botst met 3,0 m/s recht op een identieke bal die stilligt. Iemand beweert: na de botsing heeft bal 1 een snelheid van ${fmt(uit[0], 2)} m/s en bal 2 van ${fmt(uit[1], 2)} m/s (in dezelfde richting = positief).`,
    big: 'Kan deze uitkomst?', ctx: 'Controleer v₁ + v₂ (impuls, want m is gelijk) en v₁² + v₂² (energie).',
    steps: [
      { t: 'num', titel: 'Bereken v₁ + v₂ na de botsing', hint: 'Voor de botsing is dat 3,0 m/s.', label: 'v₁ + v₂ =', eenheid: 'm/s', ans: uit[0] + uit[1], uitw: `${fmt(uit[0] + uit[1], 2)} m/s (vóór: 3,0)` },
      { t: 'num', titel: 'Bereken v₁² + v₂² na de botsing', hint: 'Voor de botsing is dat 9,0 m²/s².', label: 'v₁² + v₂² =', eenheid: 'm²/s²', ans: uit[0] ** 2 + uit[1] ** 2, uitw: `${fmt(uit[0] ** 2 + uit[1] ** 2, 3)} (vóór: 9,0)` },
      { t: 'choice', kern: true, titel: 'Kan het?', hint: 'Beide behoudswetten moeten kloppen. Energie mag bij een echte botsing wel iets afnemen (warmte), maar niet toenemen.', ...opties(goed, Object.values(TEKST).filter(x => x !== goed)), uitw: `Impuls: ${fmt(c.p * 100, 3)} %, energie: ${fmt(c.E * 100, 3)} % van wat er vóór was.` }],
    scene: { type: 'biljart', m2: 1, v0, v1: null }, naScene: { type: 'biljart', m2: 1, v0, v1: uit[0], v2: uit[1], toonE: true, toonP: true }, res: goed };
}

/* ===== 6. Computermodellen ===== */
function e6Regel(taal = 'coach') {
  const id = kies(Object.keys(GAT)), Mo = modelVan(id), key = kies(Object.keys(GAT[id])), f = GAT[id][key];
  const lijst = taal === 'excel' ? Mo.excel.regels : Mo.coach;
  const i = lijst.findIndex(r => r[0] === key), goed = lijst[i][1];
  return { tag: 'computermodel', taal: true, ask: `Dit model rekent ‘${Mo.n.toLowerCase()}’ door. Eén regel ontbreekt.`, big: 'Wat hoort er op de plek van (?)',
    code: { model: id, leeg: key, p: standaard(Mo) },
    steps: [{ t: 'model', kern: true, titel: 'Kies de ontbrekende regel', hint: f.m, ...opties(goed, f[taal], Object.fromEntries(f[taal].map(x => [x, f.m]))), uitw: goed, gat: { id, key } }],
    scene: { type: 'model', id, stil: true }, naScene: { type: 'model', id }, res: `modelregel ${key}` };
}
const PATRONEN = [
  ['dx := v*dt, met v constant', 'een rechte lijn (lineair)', 'eenparig'],
  ['dN := k*N*dt en N := N − dN', 'exponentiële afname', 'verval'],
  ['a := F/m met F constant; v := v + a*dt; x := x + v*dt', 'een parabool (kwadratisch)', null],
  ['F := −C*u; a := F/m; v := v + a*dt; u := u + v*dt', 'een trilling (sinus)', 'veer']
];
function e6Patroon() {
  const [r, goed, id] = kies(PATRONEN), af = PATRONEN.map(p => p[1]).filter(x => x !== goed);
  return { tag: 'model lezen', ask: `In een model staat: ${r}.`, big: 'Welke grafiek levert dit model, zonder het door te rekenen?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de vorm', hint: 'Constante eerste afgeleide: lineair. Afgeleide evenredig met de grootheid zelf: exponentieel. Constante tweede afgeleide: kwadratisch. Tweede afgeleide evenredig met −x: trilling.', ...opties(goed, af), uitw: goed }],
    scene: { type: 'cyclus', stap: 3, geval: 'blad' }, naScene: id ? { type: 'model', id } : { type: 'raak', fun: 'kwadraat', t: 3 }, res: goed };
}
const VOORWAARDE = [
  ['De bal moet stoppen zodra hij de grond (h = 0) raakt.', { coach: 'Als h <= 0 Dan Stop EindAls', excel: 'Kijk in kolom h waar de waarde voor het eerst ≤ 0 is' }, { coach: ['Als h = 0 Dan Stop EindAls', 'Als h >= 0 Dan Stop EindAls', 'Als v = 0 Dan Stop EindAls'], excel: ['Kijk waar h precies 0 is', 'Kijk waar v het grootst is', 'Kijk waar h het grootst is'] }, 'Bij stapjes kom je nooit precies op 0 uit. Daarom ≤ 0.'],
  ['Het model moet stoppen als de accu leeg is óf als de hele afstand is afgelegd.', { coach: 'Als (Accu <= 0) OF (x >= xtotaal) Dan Stop EindAls', excel: '=OF(F2<=0;B2>=$H$2)' }, { coach: ['Als (Accu <= 0) EN (x >= xtotaal) Dan Stop EindAls', 'Als Accu = 0 Dan Stop EindAls', 'Als x >= xtotaal Dan Stop EindAls'], excel: ['=EN(F2<=0;B2>=$H$2)', '=F2=0', '=B2>=$H$2'] }, 'Eén van de twee is genoeg: dan gebruik je OF. EN betekent: allebei tegelijk.'],
  ['De luchtweerstand moet altijd tegen de bewegingsrichting in werken, ook als v negatief is.', { coach: 'Fw := -Teken(v)*k*v^2', excel: '=-TEKEN(C2)*$G$3*C2^2' }, { coach: ['Fw := -k*v^2', 'Fw := k*v^2', 'Fw := -Abs(v)*k'], excel: ['=-$G$3*C2^2', '=$G$3*C2^2', '=-ABS(C2)*$G$3'] }, 'v² is altijd positief. Teken(v) geeft +1 of −1, zodat de kracht tegen v in wijst.']
];
function e6Voorwaarde(taal = 'coach') {
  const vw = Math.floor(rnd() * VOORWAARDE.length), [sit, goed, af, uitw] = VOORWAARDE[vw];
  return { tag: 'voorwaarden en functies', ask: sit, big: taal === 'excel' ? 'Wat doe je in Excel?' : 'Welke modelregel past?',
    steps: [{ t: 'choice', kern: true, isModel: true, vw, titel: 'Kies', hint: uitw, ...opties(goed[taal], af[taal]), uitw: `${goed[taal]}. ${uitw}` }],
    scene: { type: 'model', id: 'val', stil: true }, naScene: { type: 'model', id: 'val' }, res: goed[taal] };
}
function e6Tijdstap() {
  const id = kies(['veer', 'planeet', 'val']), T = { veer: 8.1, planeet: 150, val: 30 }[id];
  const goed = `dt = ${fmt(T / 500, 2)} s`;
  return { tag: 'tijdstap', ask: `Je modelleert ${modelVan(id).n.toLowerCase()}. Het hele proces duurt ongeveer ${fmt(T, 3)} s.`, big: 'Welke tijdstap kies je?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies dt', hint: 'Je wilt honderden stappen, zodat grootheden per stap weinig veranderen. Controleer daarna met een kleinere dt of de uitkomst gelijk blijft.',
      ...opties(goed, [`dt = ${fmt(T / 3, 2)} s`, `dt = ${fmt(T, 2)} s`, `dt = ${fmt(T / 1e8, 2)} s`], { [`dt = ${fmt(T / 3, 2)} s`]: 'Dan rekent het model maar drie stappen.', [`dt = ${fmt(T, 2)} s`]: 'Eén stap voor het hele proces: dat klopt nooit.', [`dt = ${fmt(T / 1e8, 2)} s`]: 'Veel te klein: honderd miljoen stappen.' }),
      uitw: 'Een paar honderd tot duizend stappen is een goed begin. Snel veranderende grootheden vragen een kleinere dt.' }],
    scene: { type: 'model', id, stil: true }, naScene: { type: 'model', id }, res: goed };
}
function e6Verval() {
  const th = tussen(2, 30, 1), k = Math.LN2 / th;
  return { tag: 'computermodel', ask: `In een vervalmodel staat dN := k*N*dt. Je wilt een isotoop met een halveringstijd van ${th} s modelleren.`, big: 'Bereken de waarde van k.',
    steps: [
      { t: 'choice', titel: 'Moet k groter of kleiner worden als t½ kleiner wordt?', hint: 'Bij een kleinere t½ vervallen de kernen sneller: per stap vervalt een groter deel.', ...opties('groter', ['kleiner', 'k hangt niet af van t½']), uitw: 'groter: k = ln 2/t½' },
      { t: 'num', kern: true, titel: 'Bereken k', hint: 'k = ln 2/t½ (ln 2 = 0,693)', label: 'k =', eenheid: 's⁻¹', ans: k, diag: [[1 / th, 'Vermenigvuldig met ln 2 = 0,693.'], [th / Math.LN2, 'Je hebt de breuk omgedraaid.']], uitw: `k = 0,693/${th} = ${F_(k, 's⁻¹')}` }],
    scene: { type: 'model', id: 'verval', p: { th: 5 }, stil: true }, naScene: { type: 'model', id: 'verval', p: { th } }, res: `k = ${F_(k, 's⁻¹')}` };
}

/* ===== 7. Modellen en hun grenzen ===== */
function e7Blad() {
  const v = tussen(0.6, 1.5, 0.1), rb = kies([600, 700, 800]), rl = 1.29, d = rl * v * v / (2 * rb * g);
  return { tag: 'model opstellen', ask: `Een blad daalt met een constante snelheid van ${fmt(v, 2)} m/s. De dichtheid van het blad is ${rb} kg/m³. Neem C<sub>w</sub> = 1 en ρ<sub>lucht</sub> = 1,29 kg/m³.`,
    big: 'Bereken de dikte van het blad.',
    steps: [
      { t: 'choice', titel: 'Welke wet gebruik je?', hint: 'De snelheid is constant.', ...opties('Eerste wet van Newton: F<sub>res</sub> = 0, dus F<sub>z</sub> = F<sub>w</sub>', ['Tweede wet: F<sub>res</sub> = m·a met a = g', 'Behoud van energie: E<sub>z</sub> = E<sub>k</sub>', 'Derde wet: het blad duwt de lucht omhoog']), uitw: 'F<sub>z</sub> = F<sub>w</sub>: m·g = ½·C<sub>w</sub>·ρ<sub>lucht</sub>·A·v².' },
      { t: 'choice', titel: 'Welke uitdrukking volgt voor d?', hint: 'Vul m = ρ<sub>blad</sub>·A·d in. De oppervlakte A valt weg.', ...opties('d = C<sub>w</sub>·ρ<sub>lucht</sub>·v²/(2·ρ<sub>blad</sub>·g)', ['d = 2·ρ<sub>blad</sub>·g/(C<sub>w</sub>·ρ<sub>lucht</sub>·v²)', 'd = ρ<sub>lucht</sub>·v/(ρ<sub>blad</sub>·g)', 'd = C<sub>w</sub>·ρ<sub>lucht</sub>·A·v²/(2·m·g)']), uitw: 'd = C<sub>w</sub>·ρ<sub>lucht</sub>·v²/(2·ρ<sub>blad</sub>·g)' },
      { t: 'num', kern: true, titel: 'Bereken d', hint: 'Vul in, alles in SI.', label: 'd =', eenheid: 'm', ans: d, diag: [[rl * v * v / (rb * g), 'Vergeet de 2 in de noemer niet.']], uitw: `d = 1,29·${fmt(v, 2)}²/(2·${rb}·9,81) = ${F_(d, 'm')}` }],
    scene: { type: 'cyclus', stap: 3, geval: 'blad' }, naScene: { type: 'cyclus', stap: 5, geval: 'blad' }, res: `d = ${F_(d, 'm')}` };
}
function e7Cyclus() {
  const i = kies([1, 2, 3, 4, 5]), goed = CYCLUS[i + 1];
  return { tag: 'modelleercyclus', ask: `Je bent bij de stap “${CYCLUS[i]}”.`, big: 'Wat is de volgende stap in de modelleercyclus?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de volgende stap', hint: 'Probleem → begrijpen → vereenvoudigen → vergelijkingen opstellen → oplossen → beoordelen → nieuwe vraag.', ...opties(goed, schud(CYCLUS.filter(c => c !== goed && c !== CYCLUS[i])).slice(0, 3)), uitw: goed }],
    scene: { type: 'cyclus', stap: i, geval: 'blad' }, naScene: { type: 'cyclus', stap: i + 1, geval: 'blad' }, res: goed };
}
function e7Atoom() {
  const a = kies(ATOMEN.filter(x => x.n !== 'Demokritos' && x.n !== 'Schrödinger')), af = ATOMEN.filter(x => x !== a).map(x => x.n);
  return { tag: 'atoommodellen', ask: `Waarneming: ${a.wel}`, big: 'Welk atoommodel verklaarde dit als eerste?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies het model', hint: 'Dalton: bolletjes. Thomson: elektronen in een positieve bol. Rutherford: kleine kern. Bohr: vaste energieniveaus. Chadwick: neutronen.', ...opties(a.n, schud(af).slice(0, 3)), uitw: `${a.n} (${a.j}). Kon nog niet verklaren: ${a.niet}` }],
    scene: { type: 'atoom', i: 0 }, naScene: { type: 'atoom', i: ATOMEN.indexOf(a) }, res: a.n };
}
function e7Rekentijd() {
  const N1 = kies([100, 1000, 2000]), f = kies([2, 3, 10]), N2 = N1 * f;
  return { tag: 'veel deeltjes', ask: `Een computer rekent de beweging van ${N1} sterren uit. Elke ster trekt aan elke andere ster. Nu wil je ${N2} sterren doorrekenen.`, big: 'Hoeveel keer zo lang duurt één tijdstap ongeveer?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de factor', hint: 'Per ster reken je de kracht van alle andere sterren uit: N·(N − 1) ≈ N² berekeningen.', ...factorOpties('De rekentijd', f * f, [f, f ** 3, 2 * f]), uitw: `${f}² = ${f * f} keer zo lang.` }],
    scene: { type: 'deeltjes', N: 6 }, naScene: { type: 'deeltjes', N: 12 }, res: `${f * f}×` };
}
function e7Zonnecel() {
  const soort = kies(['klein', 'groot', 'optimum']);
  const [vraag, goed, af] = {
    klein: ['Een zonnecel heeft een heel kleine energiekloof (gap).', 'De spanning is klein: elk elektron krijgt maar weinig bruikbare energie', ['De stroom is klein: bijna geen foton wordt geabsorbeerd', 'Er ontstaat bijna geen warmte', 'Het rendement is 100 %']],
    groot: ['Een zonnecel heeft een heel grote energiekloof (gap).', 'De stroom is klein: maar weinig fotonen hebben genoeg energie', ['De spanning is klein: elk elektron krijgt weinig energie', 'Er ontstaat veel warmte', 'Het rendement is het grootst']],
    optimum: ['Je vergelijkt zonnecellen met steeds een andere gap.', 'Er is een optimale gap: daar is P = U·I het grootst', ['Hoe kleiner de gap, hoe beter', 'Hoe groter de gap, hoe beter', 'De gap maakt niet uit']]
  }[soort];
  return { tag: 'model met twee ingrediënten', ask: vraag + ' Er valt wit licht op.', big: 'Wat is het gevolg?', ctx: 'Model: energieniveaus vormen banden met een kloof E<sub>gap</sub>; licht bestaat uit fotonen met E = h·f.',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Fotonen met E < E<sub>gap</sub> worden niet geabsorbeerd. Wat boven E<sub>gap</sub> uitkomt, wordt warmte. Elk elektron levert E<sub>gap</sub> als elektrische energie.', ...opties(goed, af), uitw: goed }],
    scene: { type: 'bandgap', x: soort === 'klein' ? 0.15 : soort === 'groot' ? 0.85 : 0.5, toon: false }, naScene: { type: 'bandgap', x: soort === 'klein' ? 0.15 : soort === 'groot' ? 0.85 : 0.5, toon: true }, res: kaal(goed) };
}
function e7Beperking() {
  const [sit, goed, af] = kies([
    ['Het vervalmodel dN := k*N*dt geeft altijd een gladde kromme.', 'Verval is een toevalsproces: het aantal vervallen kernen schommelt. Dat zit niet in het model', ['Het model houdt geen rekening met de halveringstijd', 'Het model werkt alleen voor alfastraling', 'Het model klopt niet bij veel kernen']],
    ['Een model voor de valbeweging gebruikt E<sub>z</sub> = m·g·h voor een rotsblok dat van 6000 km hoogte valt.', 'g is daar niet constant: gebruik de gravitatie-energie −G·m·M/r', ['De massa van het blok ontbreekt', 'De snelheid is te klein voor dit model', 'De aarde draait niet mee']],
    ['Het model van het vallende blad neemt aan dat het blad horizontaal blijft.', 'In werkelijkheid dwarrelt een blad; het model voorspelt dan te weinig luchtweerstand of te veel', ['Het blad heeft geen massa', 'De zwaartekracht ontbreekt', 'Het model werkt alleen op Mount Everest']],
    ['Het atoommodel van Rutherford ziet elektronen als planeten rond een kern.', 'Het verklaart geen lijnenspectra: elektronen kunnen in dit model elke baan hebben', ['Het verklaart de goudfolieproef niet', 'Er zit geen kern in', 'Elektronen zijn in dit model positief']]
  ]);
  return { tag: 'geldigheid van een model', ask: sit, big: 'Wat is een beperking van dit model?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de beperking', hint: 'Elk model rust op aannamen. Waar die niet gelden, klopt het model niet meer.', ...opties(goed, af), uitw: goed }],
    scene: { type: 'cyclus', stap: 5, geval: 'blad' }, naScene: { type: 'cyclus', stap: 6, geval: 'blad' }, res: kaal(goed) };
}

/* ===== 8. Examentraining (eigen woorden en getallen, met bron) ===== */
function exITER() {
  const k = kies([1.5, 2, 2.5, 3]);
  return { tag: 'examencontext', bron: 'Naar examen vwo 2015-I (tokamak)', ask: `In een tokamak (een kernfusiereactor) is de energieproductie evenredig met het volume van het plasma, het energieverlies met het buitenoppervlak. In de nieuwe reactor ITER zijn alle afmetingen ${fmt(k, 2)} keer zo groot als in een oudere reactor.`,
    big: 'Hoeveel keer zo groot wordt de verhouding productie : verlies?',
    steps: [
      { t: 'num', titel: 'Hoeveel keer zo groot wordt de productie?', hint: 'Volume ∝ k³', label: 'factor =', eenheid: '', ans: k ** 3, uitw: `${fmt(k, 2)}³ = ${fmt(k ** 3, 3)}` },
      { t: 'num', titel: 'Hoeveel keer zo groot wordt het verlies?', hint: 'Oppervlakte ∝ k²', label: 'factor =', eenheid: '', ans: k ** 2, uitw: `${fmt(k, 2)}² = ${fmt(k ** 2, 3)}` },
      { t: 'num', kern: true, titel: 'Factor voor productie : verlies', hint: 'Deel de twee factoren.', label: 'factor =', eenheid: '', ans: k, diag: [[k ** 5, 'Delen, niet vermenigvuldigen.']], uitw: `${fmt(k ** 3, 3)}/${fmt(k ** 2, 3)} = ${fmt(k, 3)}. Bij een grote reactor blijft er dus netto energie over.` }],
    scene: { type: 'schaal', obj: 'tokamak', k: 1 }, naScene: { type: 'schaal', obj: 'tokamak', k }, res: `×${fmt(k, 3)}` };
}
function exKoord() {
  const d = DATA.find(x => x.id === 'koord'), pts = transformeer(d, meetpunten(d, null), 'x', 'y²'), rc = lijnDoorOorsprong(pts).rc, f = 1 / Math.sqrt(rc * 1.24e-3), xl = 4.5, yl = rc * xl;
  return { tag: 'examencontext', bron: 'Naar examen vwo 2018-I (trillend koord)', ask: 'Een koord wordt in trilling gebracht met een elektrische tandenborstel. Het koord loopt over een katrol en wordt gespannen door blokjes. Bij verschillende spankrachten F ontstaat een staande golf; je bepaalt steeds de golflengte λ.',
    big: 'Bepaal de frequentie van de tandenborstel.', ctx: `v = √(F/ρ<sub>lin</sub>) met ρ<sub>lin</sub> = 1,24 × 10⁻³ kg/m, en v = f·λ. De beste lijn in de (λ²,F)-grafiek gaat door (${fmt(xl, 2)} ; ${fmt(yl, 3)}).`,
    steps: [
      { t: 'choice', titel: 'Waarom zet je λ² tegen F uit?', hint: 'Combineer v = f·λ met v = √(F/ρ<sub>lin</sub>) en kwadrateer.', ...opties('λ² = F/(ρ<sub>lin</sub>·f²): bij een vaste f is λ² recht evenredig met F', ['λ is recht evenredig met F', 'λ² hangt niet af van F', 'Dan gaat de lijn niet door de oorsprong']), uitw: 'λ² = F/(ρ<sub>lin</sub>·f²): rechte lijn door de oorsprong met rc = 1/(ρ<sub>lin</sub>·f²).' },
      { t: 'num', titel: 'Bepaal de richtingscoëfficiënt', hint: 'rc = λ²/F van het punt op de lijn.', label: 'rc =', eenheid: 'm²/N', ans: rc, uitw: `rc = ${fmt(yl, 3)}/${fmt(xl, 2)} = ${fmt(rc, 3)} m²/N` },
      { t: 'num', kern: true, titel: 'Bereken f', hint: 'f = 1/√(rc·ρ<sub>lin</sub>)', label: 'f =', eenheid: 'Hz', ans: f, tol: 0.04, diag: [[1 / (rc * 1.24e-3), 'Vergeet de wortel niet.']], uitw: `f = 1/√(${fmt(rc, 3)} · 1,24 × 10⁻³) = ${F_(f, 'Hz')}` }],
    scene: { type: 'verband', data: 'koord', tx: 'x', ty: 'y²', eigen: pts, lijn: true, punt: [xl, yl] }, naScene: { type: 'verband', data: 'koord', tx: 'x', ty: 'y²', eigen: pts, lijn: true, punt: [xl, yl] }, res: `f = ${F_(f, 'Hz')}` };
}
function exWeerstation() {
  const P = tussen(1.5, 3.5, 0.1), C = kies([60, 75, 100]), U = 12, E = P * 365 * 24 * 3600, Ea = U * C * 3600, n = E / Ea;
  const Izp = tussen(0.10, 0.30, 0.05), Iac = tussen(0.05, 0.20, 0.05), I = Izp + Iac;
  return { tag: 'examencontext', bron: 'Naar examen vwo 2018-I (zonnepaneel en accu)', ask: `Een afgelegen weerstation werkt het hele jaar op een accu van 12 V. Het gemiddelde vermogen is ${fmt(P, 2)} W. Een volle accu heeft een capaciteit van ${C} Ah.`,
    big: 'Bereken hoeveel volle accu’s per jaar nodig zijn zonder opladen. Bereken daarna de stroom en het vermogen van het weerstation met een zonnepaneel erbij.',
    ctx: `Met een zonnepaneel parallel aan de accu levert het paneel ${fmt(Izp, 2)} A en de accu ${fmt(Iac, 2)} A aan het weerstation (spanning 12 V).`,
    steps: [
      { t: 'num', titel: 'Energie per jaar', hint: 'E = P·t met t = 365·24·3600 s', label: 'E =', eenheid: 'J', ans: E, uitw: `E = ${fmt(P, 2)} · 3,15 × 10⁷ = ${F_(E, 'J')}` },
      { t: 'num', titel: 'Energie in één volle accu', hint: 'E = U·I·t: 12 V · (capaciteit in A·s). 1 Ah = 3600 As.', label: 'E<sub>accu</sub> =', eenheid: 'J', ans: Ea, diag: [[U * C, 'Reken Ah om naar As: × 3600.']], uitw: `12 · ${C} · 3600 = ${F_(Ea, 'J')}` },
      { t: 'num', titel: 'Aantal accu’s per jaar', hint: 'Deel de twee energieën.', label: 'n =', eenheid: '', ans: n, uitw: `n = ${fmt(n, 3)}: dus ${Math.ceil(n)} accu’s.` },
      { t: 'num', kern: true, titel: 'Vermogen van het weerstation met paneel', hint: 'Behoud van lading: I = I<sub>paneel</sub> + I<sub>accu</sub>. Dan P = U·I.', label: 'P =', eenheid: 'W', ans: U * I, diag: [[U * Izp, 'Tel de stroom van de accu erbij.']], uitw: `I = ${fmt(Izp, 2)} + ${fmt(Iac, 2)} = ${fmt(I, 2)} A; P = 12 · ${fmt(I, 2)} = ${F_(U * I, 'W')}` }],
    scene: { type: 'kring', U: 12, R1: 10, R2: 30, R3: 30, verberg: true }, naScene: { type: 'kring', U: 12, R1: 10, R2: 30, R3: 30 }, res: `${fmt(n, 3)} accu’s` };
}
function exUitrijden() {
  const soort = kies(['eenheid', 'k', 'rol', 'vermogen']);
  const basis = { tag: 'examencontext', bron: 'Naar examen vwo 2018-I (uitrijden)', ask: 'Een auto van 1520 kg rijdt uit vanaf 33,3 m/s. Een computermodel gebruikt F<sub>lucht</sub> = k·v² en een constante rolweerstand F<sub>rol</sub>. De gemeten (v,t)-grafiek en de modeluitkomst staan in het beeld.',
    scene: { type: 'model', id: 'uitrijden', meting: true, stil: true }, naScene: { type: 'model', id: 'uitrijden', meting: true, p: UITRIJ_ECHT } };
  if (soort === 'eenheid') return { ...basis, big: 'Leid de eenheid van k af in SI-basiseenheden.', steps: [{ t: 'choice', kern: true, titel: 'Kies de eenheid', hint: 'k = F/v²', ...opties('kg m⁻¹', ['kg m s⁻¹', 'kg m² s⁻²', 'kg m⁻² s']), uitw: 'k = F/v² = (kg m s⁻²)/(m² s⁻²) = kg m⁻¹' }], res: 'kg m⁻¹' };
  if (soort === 'k') return { ...basis, big: 'In het begin (hoge snelheid) remt het model minder snel af dan de meting. Wat pas je aan?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Bij hoge snelheid is de luchtweerstand k·v² veel groter dan F<sub>rol</sub>.', ...opties('k groter maken', ['k kleiner maken', 'F<sub>rol</sub> kleiner maken', 'de massa groter maken']), uitw: 'Bij hoge v domineert k·v²: k groter maken.' }], res: 'k groter' };
  if (soort === 'rol') return { ...basis, big: 'Aan het eind (lage snelheid) remt het model minder snel af dan de meting. Wat pas je aan?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Bij lage snelheid is k·v² klein; dan bepaalt F<sub>rol</sub> de vertraging.', ...opties('F<sub>rol</sub> groter maken', ['F<sub>rol</sub> kleiner maken', 'k groter maken', 'dt kleiner maken']), uitw: 'Bij lage v domineert F<sub>rol</sub>: groter maken.' }], res: 'F_rol groter' };
  const v = tussen(15, 30, 5), P = (UITRIJ_ECHT.kw * v * v + UITRIJ_ECHT.Fr) * v;
  return { ...basis, big: `Bereken het vermogen dat de motor moet leveren om constant ${v} m/s te rijden.`, ctx: `Met de goede parameters: k = ${fmt(UITRIJ_ECHT.kw, 2)} kg/m en F<sub>rol</sub> = ${UITRIJ_ECHT.Fr} N.`,
    steps: [
      { t: 'num', titel: 'Totale weerstand bij deze snelheid', hint: 'F<sub>w</sub> = k·v² + F<sub>rol</sub>', label: 'F<sub>w</sub> =', eenheid: 'N', ans: UITRIJ_ECHT.kw * v * v + UITRIJ_ECHT.Fr, uitw: `${fmt(UITRIJ_ECHT.kw, 2)}·${v}² + ${UITRIJ_ECHT.Fr} = ${F_(UITRIJ_ECHT.kw * v * v + UITRIJ_ECHT.Fr, 'N')}` },
      { t: 'num', kern: true, titel: 'Bereken P', hint: 'Constante snelheid: F<sub>motor</sub> = F<sub>w</sub>, en P = F·v.', label: 'P =', eenheid: 'W', ans: P, uitw: `P = ${fmt(UITRIJ_ECHT.kw * v * v + UITRIJ_ECHT.Fr, 4)} · ${v} = ${F_(P, 'W')}` }], res: `P = ${F_(P, 'W')}` };
}
function exZonneauto() {
  const soort = kies(['afstand', 'dag', 'snelheid']);
  const basis = { tag: 'context: zonneauto', bron: 'Context: World Solar Challenge (eindopdracht van het hoofdstuk)', scene: { type: 'model', id: 'zonneauto', stil: true }, naScene: { type: 'model', id: 'zonneauto' } };
  if (soort === 'afstand') { const p = tussen(2.0, 4.0, 0.1), f = 1 / (1 - p / 100) ** 2;
    return { ...basis, ask: `In januari staat de aarde ${fmt(p, 2)} % dichter bij de zon dan in juli.`, big: 'Hoeveel procent meer zonlicht valt er dan per m² op de aarde?', steps: [
      { t: 'choice', titel: 'Welk verband geldt?', hint: 'Het licht verspreidt zich over een bol met oppervlakte 4πr².', ...opties('de kwadratenwet: I ∝ 1/r²', ['recht evenredig: I ∝ r', 'omgekeerd evenredig: I ∝ 1/r', 'I hangt niet van r af']), uitw: 'I = P/(4π·r²)' },
      { t: 'num', kern: true, titel: 'Bereken de toename', hint: `I<sub>jan</sub>/I<sub>jul</sub> = (1/(1 − ${fmt(p / 100, 3)}))²`, label: 'toename =', eenheid: '%', ans: (f - 1) * 100, tol: 0.05, diag: [[p, 'Het verband is kwadratisch: ongeveer 2 × zoveel procent.']], uitw: `(1/${fmt(1 - p / 100, 4)})² = ${fmt(f, 4)}: ${fmt((f - 1) * 100, 3)} % meer.` }], res: `${fmt((f - 1) * 100, 3)} %` }; }
  if (soort === 'dag') { const ww = kies([6.23e-5, 7.0e-5, 5.8e-5]), t = Math.PI / ww;
    return { ...basis, ask: `Het vermogen van de zonnepanelen is P = 300·sin(${fmt(ww, 3)}·t), met t in seconden vanaf zonsopgang.`, big: 'Bereken hoe lang de zon op is.', steps: [
      { t: 'num', kern: true, titel: 'Bereken de tijd tot de zon ondergaat', hint: 'De sinus is weer 0 als het argument π is (rekenen in radialen).', label: 't =', eenheid: 'h', ans: t / 3600, diag: [[t, 'Reken om naar uren.'], [2 * Math.PI / ww / 3600, 'Bij 2π is de sinus al een keer negatief geweest: de zon is onder bij π.']], uitw: `t = π/${fmt(ww, 3)} = ${F_(t, 's')} = ${fmt(t / 3600, 3)} h` }], res: `${fmt(t / 3600, 3)} h` }; }
  const P = tussen(200, 400, 50), k = 0.06, v = Math.cbrt(P / k);
  return { ...basis, ask: `Een zonneauto rijdt op een vlakke weg. Het vermogen is ${P} W en wordt direct gebruikt. De enige tegenkracht is de luchtweerstand 0,060·v².`, big: 'Bereken de constante snelheid die de auto haalt.', steps: [
    { t: 'choice', titel: 'Welke vergelijking geldt bij constante snelheid?', hint: 'F<sub>motor</sub> = F<sub>w</sub> en P = F<sub>motor</sub>·v.', ...opties('P = k·v³', ['P = k·v²', 'P = ½·m·v²', 'P = k·v']), uitw: 'P = F·v = k·v²·v = k·v³' },
    { t: 'num', kern: true, titel: 'Bereken v', hint: 'v = ∛(P/k)', label: 'v =', eenheid: 'm/s', ans: v, diag: [[Math.sqrt(P / k), 'Het is een derdemachtswortel.']], uitw: `v = ∛(${P}/0,060) = ${F_(v, 'm/s')} (${fmt(v * 3.6, 3)} km/h)` }], res: `v = ${F_(v, 'm/s')}` };
}
function exSlinger() {
  const d = DATA[0], pts = transformeer(d, meetpunten(d, null), 'x', 'y²'), rc = lijnDoorOorsprong(pts).rc, gg = 4 * Math.PI ** 2 / rc, xl = 0.9, yl = rc * xl;
  return { tag: 'practicum', bron: 'Practicum: slinger (onderzoek)', ask: `Je meet de periode T van een slinger bij verschillende lengtes l. Je zet T² uit tegen l. De beste lijn door de oorsprong gaat door (${fmt(xl, 2)} m ; ${fmt(yl, 3)} s²).`,
    big: 'Bepaal de valversnelling g.', ctx: 'T = 2π·√(l/g)',
    steps: [
      { t: 'choice', titel: 'Waarom meet je de tijd van tien slingeringen?', hint: 'Je reactietijd bij het starten en stoppen telt maar één keer mee.', ...opties('Dan wordt de fout door het indrukken van de stopwatch per periode tien keer zo klein', ['Dan wordt de slinger rustiger', 'Dan wordt T groter', 'Dan hoef je minder vaak te meten']), uitw: 'De reactietijd deel je mee door tien.' },
      { t: 'num', kern: true, titel: 'Bereken g', hint: 'T² = (4π²/g)·l: rc = 4π²/g, dus g = 4π²/rc.', label: 'g =', eenheid: 'm/s²', ans: gg, tol: 0.04, diag: [[rc, 'Dat is de richtingscoëfficiënt zelf.'], [rc / (4 * Math.PI ** 2), 'Je hebt de breuk omgedraaid.']], uitw: `rc = ${fmt(rc, 3)} s²/m; g = 4π²/${fmt(rc, 3)} = ${F_(gg, 'm/s²')}` }],
    scene: { type: 'verband', data: 'slinger', tx: 'x', ty: 'y²', eigen: pts, lijn: true, punt: [xl, yl] }, naScene: { type: 'verband', data: 'slinger', tx: 'x', ty: 'y²', eigen: pts, lijn: true, punt: [xl, yl] }, res: `g = ${F_(gg, 'm/s²')}` };
}

/* ---------------------------------------------------------------- Leg uit */
const S_ = t => t.replace(/_([a-z]+|tot)/g, '<sub>$1</sub>');
export const LEGUIT = Object.fromEntries(Object.entries({
  e1Soort: ['Recht evenredig: twee keer zo groot geeft twee keer zo groot. De grafiek is een rechte lijn door de oorsprong.', 'Omgekeerd evenredig: twee keer zo groot geeft twee keer zo klein. De grafiek is een hyperbool.', 'Kwadratenwet: twee keer zo ver geeft vier keer zo klein. Die daalt sneller dan omgekeerd evenredig.', 'Kijk naar de formule: staat de grootheid boven of onder de deelstreep, en met welke macht?'],
  e1Factor: ['Bij vergroten met factor k worden lengtes k keer, oppervlakken k² keer en volumes k³ keer zo groot.', 'De massa groeit mee met het volume, dus ook met k³.', 'Bij een verhouding trek je de machten af: k³/k² = k.'],
  e1Macht: ['Een schaalwet zegt met welke macht een grootheid van de lengteschaal afhangt.', 'Werk stap voor stap: wat is een oppervlak, wat is een volume? Combineer dan met de formule.', 'Macht 0 betekent: de grootheid hangt niet van de grootte af.'],
  e1Draad: ['Dikker maken verandert drie dingen: de weerstand, het vermogen en het stralende oppervlak.', 'Stefan-Boltzmann: het vermogen gaat met A·T⁴. Daarom stijgt T maar weinig.', 'Wien: een hetere draad straalt bij een kortere golflengte (witter licht).'],
  e2Elektron: ['Reken eerst om naar SI: elektronvolt naar joule.', 'Maak v in kleine stapjes vrij: eerst delen door ½m, dan de wortel.', 'Controleer de significante cijfers en de eenheid.'],
  e2Halveringsdikte: ['De halveringsdikte is de dikte waarbij de helft van het licht is tegengehouden.', 'De onbekende staat in de exponent: neem links en rechts de log.', 'Rood licht wordt veel sneller geabsorbeerd dan blauw licht. Daarom is het diep onder water blauw.'],
  e2Eenheid: ['Maak de constante vrij uit de formule.', 'Schrijf alle eenheden als kg, m, s (en A, K): N = kg m s⁻².', 'Klopt de eenheid links en rechts van het =-teken? Dat is een goede controle van een afleiding.'],
  e2Vrijmaken: ['Doe links en rechts hetzelfde.', 'Een kwadraat haal je weg met een wortel; een wortel met een kwadraat.', 'Een grootheid in de exponent haal je naar beneden met de log.'],
  e2Halveringstijd: ['Na n halveringstijden is er (½)ⁿ over.', 'n hoeft geen geheel getal te zijn.'],
  e3Welke: ['Alleen een rechte lijn door de oorsprong kun je met het oog goed controleren.', 'Zet de grootheden zo uit dat de formule de vorm y = c·x krijgt.', 'Alle constanten zitten dan in de richtingscoëfficiënt.'],
  e3Rc: ['Bepaal de rc met een punt op de lijn, niet met een losse meetwaarde.', 'Neem een punt ver weg: dan is de afleesfout relatief klein.', 'Schrijf de formule als y = rc·x en lees af wat rc betekent.'],
  e3Recht: ['Liggen de punten op een kromme, dan klopt het verband met deze assen niet.', 'Ligt de lijn wel recht maar niet door de oorsprong, dan is er een extra constante (of een meetfout).'],
  e4Raaklijn: ['De steilheid van de raaklijn is de snelheid op dat ene moment.', 'Kies twee punten ver uit elkaar op de raaklijn: dan is de afleesfout klein.', 'Met de afgeleide reken je dezelfde waarde precies uit.'],
  e4Vmax: ['De snelheid is de afgeleide van de uitwijking.', 'Met de kettingregel komt de factor 2π/T naar voren.', 'v_max = 2π·A/T staat ook in Binas.'],
  e4Betekenis: ['Steilheid: delen door de grootheid op de x-as (afgeleide).', 'Oppervlakte: vermenigvuldigen met de grootheid op de x-as (optellen).'],
  e4Afleiden: ['De afgeleide van c·t is c; van c·t² is 2c·t.', 'De gemiddelde snelheid is iets anders dan de snelheid op één moment.'],
  e5Biljart: ['Behoud van energie laat alle punten op een cirkel over: v₁² + v₂² = v₀².', 'Welk punt het wordt, hangt af van hoe de ballen elkaar raken.', 'Een tweede behoudswet (impuls) legt de uitkomst helemaal vast.'],
  e5Systeem: ['Een behoudswet geldt alleen in een gesloten systeem.', 'Kijk welke energiesoorten er onderweg ontstaan of verdwijnen, en neem die mee.'],
  e5Kring: ['Behoud van lading: stroom splitst bij een knooppunt, maar raakt niet op.', 'Behoud van energie: de spanningen in een kring tellen op tot de bronspanning.'],
  e5Worp: ['Zonder luchtweerstand is E_k + E_z constant.', 'm valt weg: een zware en een lichte bal komen even hoog.'],
  e5Mogelijk: ['Impuls moet precies gelijk blijven.', 'Energie mag bij een botsing wel afnemen (warmte, vervorming), maar nooit toenemen.', 'Bij gelijke massa’s en een centrale, elastische botsing staat de eerste bal stil: een stop shot.'],
  e6Regel: ['Elke tijdstap: eerst de krachten, dan a = F/m, dan de nieuwe v, dan de nieuwe plaats.', 'In Coach staan de regels onder elkaar; in Excel staat elke grootheid in een eigen kolom.'],
  e6Patroon: ['Constante dx: lineair. dN ∝ N: exponentieel.', 'Constante a: kwadratisch. a ∝ −x: trilling.'],
  e6Voorwaarde: ['Als … Dan … EindAls voert een regel alleen uit als de voorwaarde klopt.', 'OF: één van de twee is genoeg. EN: allebei tegelijk.', 'Teken(v) is +1 of −1; Abs(v) is de grootte zonder min.'],
  e6Tijdstap: ['Een te grote dt geeft een verkeerde uitkomst; een te kleine dt rekent heel lang.', 'Test: halveer dt. Blijft de uitkomst gelijk, dan is dt klein genoeg.'],
  e6Verval: ['Per stap vervalt het deel k·dt van de kernen.', 'k = ln 2/t½ (de vervalconstante).'],
  e7Blad: ['Het model rust op aannamen: constante snelheid, horizontaal blad, C_w ≈ 1.', 'Een verdienste: de oppervlakte valt weg. Dat klopt: groot en klein blad dalen even snel.', 'Controleer altijd de eenheid van je uitkomst.'],
  e7Cyclus: ['De modelleercyclus is een kringloop: een nieuwe waarneming kan een nieuwe vraag opleveren.', 'Vereenvoudigen = aannamen kiezen. Die bepalen waar het model geldt.'],
  e7Atoom: ['Elk nieuw model verklaart een nieuwe waarneming én de oude.', 'Oudere modellen zijn niet fout, maar hebben een beperkt geldigheidsgebied.'],
  e7Rekentijd: ['Bij N deeltjes reken je per stap N·(N − 1) krachten uit.', 'De rekentijd groeit dus met N²: tien keer zoveel sterren is honderd keer zo lang.'],
  e7Zonnecel: ['Fotonen met te weinig energie worden niet geabsorbeerd.', 'Het deel boven E_gap wordt warmte.', 'Een kleine gap geeft een kleine spanning, een grote gap een kleine stroom. Daartussen ligt een optimum.'],
  e7Beperking: ['Elk model rust op aannamen.', 'Een beperking is een situatie waarin een aanname niet meer klopt.'],
  exITER: ['Productie ∝ volume ∝ k³; verlies ∝ oppervlak ∝ k².', 'De verhouding groeit met k: groter is beter voor kernfusie.'],
  exKoord: ['Combineer v = f·λ met v = √(F/ρ_lin): λ² = F/(ρ_lin·f²).', 'De rc van de (λ²,F)-lijn is 1/(ρ_lin·f²).'],
  exWeerstation: ['1 Ah is 3600 As: een stroom van 1 A gedurende een uur.', 'Parallel geschakelde bronnen leveren samen de stroom: I = I_paneel + I_accu.'],
  exUitrijden: ['Bij hoge snelheid domineert de luchtweerstand, bij lage snelheid de rolweerstand.', 'Pas één parameter tegelijk aan en vergelijk met de meting.', 'Bij constante snelheid is F_motor = F_w; het vermogen is P = F·v.'],
  exZonneauto: ['De kwadratenwet: een paar procent dichterbij geeft ongeveer twee keer zoveel procent meer licht.', 'Bij constante snelheid geldt P = k·v³: een twee keer zo groot vermogen geeft maar 1,26 keer zo’n grote snelheid.'],
  exSlinger: ['Meet steeds een flink aantal perioden: dan wordt de fout per periode klein.', 'Zet T² tegen l: een rechte lijn door de oorsprong met rc = 4π²/g.', 'Bij grote uitwijkingen klopt de formule niet meer: dan is sin α ≠ α.']
}).map(([k, v]) => [k, v.map(S_)]));

/* ---------------------------------------------------------------- leerpad */
export const LEVELS = [
  { id: 1, title: 'Evenredigheden en schaalwetten', ex: 'p ∝ l · A ∝ l² · V ∝ l³', desc: 'Herken recht en omgekeerd evenredig en de kwadratenwet. Stel schaalwetten op.', gens: [e1Soort, e1Soort, e1Factor, e1Macht, e1Draad] },
  { id: 2, title: 'Vergelijkingen en eenheden', ex: 'v = √(2E<sub>k</sub>/m) · log', desc: 'Maak een grootheid vrij, ook in een kwadraat of een exponent. Leid eenheden af in kg, m en s.', gens: [e2Elektron, e2Halveringsdikte, e2Eenheid, e2Vrijmaken, e2Halveringstijd] },
  { id: 3, title: 'Grafiek rechtmaken', ex: 'T² tegen l', desc: 'Kies de assen voor een rechte lijn door de oorsprong en haal een grootheid uit de richtingscoëfficiënt.', gens: [e3Welke, e3Welke, e3Rc, e3Rc, e3Recht] },
  { id: 4, title: 'Raaklijn en afgeleide', ex: 'v = dx/dt', desc: 'Bepaal een snelheid met een raaklijn en bereken hem met de afgeleide.', gens: [e4Raaklijn, e4Vmax, e4Betekenis, e4Afleiden] },
  { id: 5, title: 'Behoudswetten', ex: 'E, p en lading blijven behouden', desc: 'Gebruik behoud van energie, impuls en lading. Kies het systeem goed.', gens: [e5Biljart, e5Systeem, e5Kring, e5Worp, e5Mogelijk] },
  { id: 6, title: 'Computermodellen', ex: 'v := v + a*dt', desc: 'Vul modelregels aan in Coach of Excel, kies voorwaarden en een tijdstap, en lees af welk verband een model geeft.', gens: [e6Regel, e6Regel, e6Patroon, e6Voorwaarde, e6Tijdstap, e6Verval] },
  { id: 7, title: 'Modellen en hun grenzen', ex: 'aannamen → geldigheid', desc: 'Stel een model op, doorloop de modelleercyclus en benoem beperkingen. Atoommodellen en rekentijd.', gens: [e7Blad, e7Cyclus, e7Atoom, e7Rekentijd, e7Zonnecel, e7Beperking] },
  { id: 8, title: 'Examentraining', ex: 'contexten uit examens', desc: 'Langere opgaven naar examens en de zonneauto, afgewisseld met vragen uit de andere onderdelen.', gens: [exITER, exKoord, exWeerstation, exUitrijden, exZonneauto, exSlinger], mix: true }
];
export const ALLE_GENS = LEVELS.slice(0, 7).flatMap(l => l.gens);
const TAALGENS = new Set(['e6Regel', 'e6Voorwaarde']);

export function maakVraag(levelId, i = 0, taal = 'coach', vermijd = []) {
  const L = LEVELS.find(l => l.id === levelId);
  const uit = lijst => { const vrij = lijst.filter(g_ => !vermijd.includes(g_.name)); return kies(vrij.length ? vrij : lijst); };
  const gen = L.mix ? (i % 2 === 0 ? uit(L.gens) : uit(ALLE_GENS)) : uit(L.gens);
  const q = TAALGENS.has(gen.name) ? gen(taal) : gen();
  q.gen = gen.name; q.taal = taal;
  q.legUit = LEGUIT[gen.name] || null;
  q.steps.forEach(s => { if (s.t === 'model') { s.t = 'choice'; s.isModel = true; } });
  if (!q.steps.some(s => s.kern)) q.steps[q.steps.length - 1].kern = true;
  return opschonen(q);
}
/** Zet een modelvraag om naar de andere omgeving (Coach ↔ Excel): zelfde regel, zelfde afleiders. */
export function wisselTaal(q, naar) {
  if (q.taal === naar) return q;
  if (q.gen === 'e6Voorwaarde') {
    const st = q.steps[0], rij = VOORWAARDE[st.vw];
    if (rij) { const kaart = new Map([[rij[1][q.taal], rij[1][naar]], ...rij[2][q.taal].map((t, i) => [t, rij[2][naar][i]])]); st.opties = st.opties.map(o => kaart.get(o) ?? o); st.uitw = `${rij[1][naar]}. ${rij[3]}`; q.big = naar === 'excel' ? 'Wat doe je in Excel?' : 'Welke modelregel past?'; }
    q.taal = naar; return q;
  }
  if (!q.code) { q.taal = naar; return q; }
  const st = q.steps.find(s => s.gat), { id, key } = st.gat, Mo = modelVan(id), f = GAT[id][key];
  const regel = t => (t === 'excel' ? Mo.excel.regels : Mo.coach).find(r => r[0] === key)[1];
  const kaart = new Map([[regel(q.taal), regel(naar)], ...f[q.taal].map((t, i) => [t, f[naar][i]])]);
  st.opties = st.opties.map(o => kaart.get(o) ?? o); st.uitw = kaart.get(st.uitw) ?? st.uitw; st.fout = Object.fromEntries(Object.keys(st.fout).map(k => [k, f.m]));
  q.taal = naar; return q;
}
export const GENERATORS = Object.fromEntries(LEVELS.flatMap(l => l.gens).map(f => [f.name, f]));
