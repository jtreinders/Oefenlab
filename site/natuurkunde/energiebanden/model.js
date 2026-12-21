/* =====================================================================
   Energiebanden en halfgeleiders – rekenkern en vraaggenerators (geen DOM).
   Geladen door index.html en getest met
   node --test bronnen/energiebanden/tests/model.test.mjs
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
   NATUURKUNDE VAN ENERGIEBANDEN
   Energieën in eV tenzij anders vermeld.
   ===================================================================== */
export const h = 6.626e-34, c = 2.998e8, e = 1.602e-19, kB = 8.617e-5;
export const fotonEV = lambdaNm => h * c / (lambdaNm * 1e-9) / e;
export const lambdaNm = eV => h * c / (eV * e) * 1e9;
export const fotonenPerSec = (P, lambdaNm_) => P / (h * c / (lambdaNm_ * 1e-9));
/** Kleur van licht bij een golflengte (benadering), als css-kleur. Buiten 380–750 nm: grijs. */
export function kleurVan(l) {
  if (l < 380 || l > 750) return l < 380 ? '#7b5cff' : '#8b2b2b';
  const st = [[380, [97, 0, 160]], [440, [0, 0, 255]], [490, [0, 200, 255]], [510, [0, 220, 0]], [580, [240, 220, 0]], [645, [255, 40, 0]], [750, [170, 0, 0]]];
  for (let i = 1; i < st.length; i++) if (l <= st[i][0]) { const [a, ka] = st[i - 1], [b, kb] = st[i], t = (l - a) / (b - a); return `rgb(${ka.map((v, k) => Math.round(v + (kb[k] - v) * t)).join(',')})`; }
  return '#a00';
}
export function soortLicht(l) { return l < 280 ? 'uv-C' : l < 320 ? 'uv-B' : l < 380 ? 'uv-A' : l <= 750 ? 'zichtbaar licht' : 'infrarood'; }

/* Materialen (band-gaps: gangbare tabelwaarden, afgerond). soort: geleider | halfgeleider | isolator */
export const MATERIALEN = [
  { id: 'Na', n: 'natrium', soort: 'geleider', gap: 0, val: 1, uitleg: 'Eén valentie-elektron per atoom: de valentieband is maar half gevuld. Vlak boven de bezette toestanden zijn vrije toestanden.' },
  { id: 'Mg', n: 'magnesium', soort: 'geleider', gap: 0, val: 2, overlap: true, uitleg: 'Twee valentie-elektronen: de valentieband zou vol zijn. Maar die band overlapt met de volgende band, dus er zijn toch vrije toestanden vlak boven de bezette.' },
  { id: 'Cu', n: 'koper', soort: 'geleider', gap: 0, val: 1, uitleg: 'Een metaal met een deels gevulde band: een kleine spanning is genoeg voor een stroom.' },
  { id: 'Ge', n: 'germanium', soort: 'halfgeleider', gap: 0.72, val: 4, uitleg: 'Volle valentieband, kleine gap van 0,72 eV.' },
  { id: 'Si', n: 'silicium', soort: 'halfgeleider', gap: 1.10, val: 4, uitleg: 'Volle valentieband, gap van 1,1 eV. De basis van bijna alle elektronica en zonnecellen.' },
  { id: 'GaAs', n: 'galliumarsenide', soort: 'halfgeleider', gap: 1.42, val: 4, uitleg: 'Gap van 1,42 eV: leds en lasers in het infrarood.' },
  { id: 'CdTe', n: 'cadmiumtelluride', soort: 'halfgeleider', gap: 1.58, val: 4, uitleg: 'Gap van 1,58 eV: dunne-film-zonnecellen.' },
  { id: 'ZnSe', n: 'zinkselenide', soort: 'halfgeleider', gap: 2.70, val: 4, uitleg: 'Gap van 2,7 eV: absorbeert alleen blauw en violet.' },
  { id: 'ZnS', n: 'zinksulfide', soort: 'isolator', gap: 3.60, val: 4, uitleg: 'Gap van 3,6 eV: doorzichtig voor zichtbaar licht.' },
  { id: 'C', n: 'diamant', soort: 'isolator', gap: 5.5, val: 4, uitleg: 'Volle valentieband en een grote gap van 5,5 eV: geleidt slecht.' }
];
export const materiaal = id => MATERIALEN.find(m => m.id === id);
/** Relatief aantal elektronen in de geleidingsband (∝ e^(−Eg/2kT)), genormeerd op silicium bij 300 K. */
export const dragers = (gap, T = 300) => gap === 0 ? Infinity : Math.exp(-gap / (2 * kB * T)) / Math.exp(-1.10 / (2 * kB * 300));
/** NTC: R(T) = R25·e^(B·(1/T − 1/298)), T in kelvin. */
export const ntcR = (T, R25 = 10e3, B = 3500) => R25 * Math.exp(B * (1 / T - 1 / 298.15));
/** LDR: weerstand bij een verlichtingssterkte in lux (benadering van een gangbare LDR). */
export const ldrR = lux => 5e5 * Math.pow(lux + 0.5, -0.85);
/** Banden uit atomen: N atomen op afstand d (relatief, 1 = ver uit elkaar). Geeft niveaus per band en de gap. */
export function banden(N, d) {
  const w1 = 3 * Math.exp(-(d - 0.3) * 2.4), w2 = 6 * Math.exp(-(d - 0.3) * 2.0), E1 = 2, E2 = 6;
  const nv = (E, w) => N === 1 ? [E] : Array.from({ length: N }, (_, i) => E - w / 2 + w * i / (N - 1));
  const b1 = nv(E1, w1), b2 = nv(E2, w2);
  return { b1, b2, gap: (E2 - w2 / 2) - (E1 + w1 / 2), w1, w2, E1, E2 };
}
/** Eén foton op een zonnecel: elektrisch deel = gap, rest warmte; onder de gap: niet geabsorbeerd. */
export function zonnecelFoton(E, gap) { return E < gap ? { geabs: false, elek: 0, warmte: 0 } : { geabs: true, elek: gap, warmte: E - gap }; }
/** Gestapelde zonnecel: lagen van boven naar beneden; elk foton wordt geabsorbeerd door de eerste laag met gap ≤ E. */
export function stapel(lagen, fotonen) {
  let elek = 0, tot = 0; const per = fotonen.map(E => { tot += E; const L = lagen.find(l => l.gap <= E); if (L) elek += L.gap; return L ? L.id : null; });
  return { elek, tot, rendement: elek / tot, per };
}
export const TANDEM = [{ id: 'ZnSe', gap: 2.70 }, { id: 'CdTe', gap: 1.58 }, { id: 'Si', gap: 1.10 }, { id: 'Ge', gap: 0.72 }, { id: 'ZnS', gap: 3.60 }];
export const FOTONEN_ZON = [3.2, 2.8, 2.4, 2.1, 1.9, 1.7, 1.5, 1.3, 1.15, 0.9];
export const ZONNEBRAND = [{ n: 'galliumoxide', f: 'Ga₂O₃', gap: 4.4 }, { n: 'titaandioxide', f: 'TiO₂', gap: 3.3 }, { n: 'zilveroxide', f: 'Ag₂O', gap: 1.9 }];
/* Leds voor het Planck-practicum: kleur, golflengte (nm). Kniespanning = h·f/e met een kleine meetfout. */
export const LEDS = [{ n: 'infrarood', l: 940 }, { n: 'rood', l: 630 }, { n: 'oranje', l: 605 }, { n: 'geel', l: 590 }, { n: 'groen', l: 525 }, { n: 'blauw', l: 470 }];
const RUISL = [0.02, -0.015, 0.01, -0.02, 0.015, -0.01];
export function ledMeting(ruis = RUISL) { return LEDS.map((d, i) => { const f = c / (d.l * 1e-9); return { ...d, f, U: h * f / e * (1 + (ruis ? ruis[i % ruis.length] : (rnd() - 0.5) * 0.05)) }; }); }
export function lijnDoorOorsprong(pts) { let sxy = 0, sxx = 0; pts.forEach(([x, y]) => { sxy += x * y; sxx += x * x; }); return sxy / sxx; }

/* =====================================================================
   VRAAGGENERATORS
   ===================================================================== */
const F_ = (x, eh, s = 3) => fmtE(x, eh, s);
const kaal = t => String(t).replace(/<[^>]+>/g, '');
/* ===== 1. Fotonen en elektronen tellen ===== */
function b1Fotonen() {
  const d = kies([['Een ledlamp', tussen(50, 300, 10) / 1000, tussen(450, 650, 10)], ['Een laserpointer', tussen(1, 5, 1) / 1000, kies([532, 650, 405])], ['Een uv-lamp', tussen(5, 20, 1), tussen(300, 370, 10)]]);
  const [n, P, l] = d, E = h * c / (l * 1e-9), N = P / E;
  return { tag: 'fotonen tellen', ask: `${n} zendt ${P < 1 ? fmt(P * 1000, 3) + ' mW' : fmt(P, 3) + ' W'} uit aan licht met een golflengte van ${l} nm.`, big: 'Hoeveel fotonen zendt de lamp per seconde uit?',
    ctx: 'h = 6,626 × 10⁻³⁴ J s · c = 2,998 × 10⁸ m/s',
    steps: [
      { t: 'num', titel: 'Energie van één foton', hint: 'E = h·c/λ, λ in meter.', label: 'E<sub>f</sub> =', eenheid: 'J', ans: E, diag: [[h * c / l, 'Reken nm om naar m: × 10⁻⁹.']], uitw: `E = ${F_(E, 'J')}` },
      { t: 'num', kern: true, titel: 'Aantal fotonen per seconde', hint: 'N = P/E<sub>f</sub>: het vermogen is de energie per seconde.', label: 'N =', eenheid: 'per s', ans: N, diag: [[P * E, 'Delen, niet vermenigvuldigen.']], uitw: `N = ${fmt(P, 3)}/${fmt(E, 3)} = ${F_(N, 'per s')}` }],
    scene: { type: 'fotonen', l, P, stil: true, verberg: true }, naScene: { type: 'fotonen', l, P }, res: `${F_(N, 'fotonen/s')}` };
}
function b1Elektronen() {
  const I = tussen(0.5, 3, 0.5), t = tussen(1, 4, 0.5), N = I * t * 3600 / e;
  return { tag: 'lading tellen', ask: `De oplader van een telefoon levert ${fmt(I, 2)} A, ${fmt(t, 2)} uur lang.`, big: 'Hoeveel elektronen stromen er door de oplader?', ctx: 'e = 1,602 × 10⁻¹⁹ C',
    steps: [
      { t: 'num', titel: 'Totale lading', hint: 'Q = I·t, t in seconden.', label: 'Q =', eenheid: 'C', ans: I * t * 3600, diag: [[I * t, 'Reken uren om naar seconden.']], uitw: `Q = ${fmt(I, 2)} · ${fmt(t * 3600, 4)} = ${F_(I * t * 3600, 'C')}` },
      { t: 'num', kern: true, titel: 'Aantal elektronen', hint: 'Lading is gequantiseerd: N = Q/e.', label: 'N =', eenheid: '', ans: N, uitw: `N = ${F_(N, '')}` }],
    scene: { type: 'band', mat: 'Cu', U: 3, stil: true }, naScene: { type: 'band', mat: 'Cu', U: 3 }, res: `N = ${F_(N, '')}` };
}
function b1Energie() {
  const l = tussen(300, 1100, 10), E = fotonEV(l);
  return { tag: 'fotonenergie', ask: `Licht met een golflengte van ${l} nm valt op een materiaal.`, big: 'Bereken de energie van één foton in eV.',
    steps: [
      { t: 'num', titel: 'Energie in joule', hint: 'E = h·c/λ', label: 'E =', eenheid: 'J', ans: E * e, uitw: `${F_(E * e, 'J')}` },
      { t: 'num', kern: true, titel: 'Energie in eV', hint: 'Deel door 1,602 × 10⁻¹⁹ J/eV.', label: 'E =', eenheid: 'eV', ans: E, diag: [[E * e * e, 'Delen door e, niet vermenigvuldigen.']], uitw: `${F_(E, 'eV')} (${soortLicht(l)})` }],
    scene: { type: 'zonnecel', l, mat: 'Si', stil: true }, naScene: { type: 'zonnecel', l, mat: 'Si' }, res: `${F_(E, 'eV')}` };
}
/* ===== 2. Van atomen naar banden ===== */
function b2Tellen() {
  const m = kies([['natrium', 1, 'geleider', 'De band met 2N plaatsen is maar half vol: er zijn vrije toestanden vlak boven de bezette.'], ['magnesium', 2, 'toch een geleider, door overlappende banden', 'De valentieband zou vol zijn (2N elektronen voor 2N plaatsen), maar hij overlapt met de geleidingsband.'], ['kalium', 1, 'geleider', 'Groep 1: half gevulde band.']]);
  const N = kies([10, 1e3, 1e23]);
  return { tag: 'banden tellen', ask: `Een stukje ${m[0]} bestaat uit N = ${fmt(N, 2)} atomen. Elk atoom heeft ${m[1]} valentie-elektron${m[1] > 1 ? 'en' : ''}.`, big: `Is ${m[0]} een geleider of een isolator?`,
    steps: [
      { t: 'num', titel: 'Hoeveel toestanden heeft de valentieband?', hint: 'Elk atoom levert één toestand; in elke toestand passen 2 elektronen. Dus N toestanden met 2N plaatsen.', label: 'aantal toestanden =', eenheid: '', ans: N, uitw: `${fmt(N, 2)} toestanden, met plaats voor ${fmt(2 * N, 2)} elektronen` },
      { t: 'num', titel: 'Hoeveel valentie-elektronen zijn er?', hint: 'N atomen × valentie-elektronen per atoom.', label: 'aantal elektronen =', eenheid: '', ans: N * m[1], uitw: `${fmt(N * m[1], 2)}` },
      { t: 'choice', kern: true, titel: 'Geleider of isolator?', hint: 'Een half volle band geleidt. Een volle band geleidt alleen als hij overlapt met een lege band.', ...opties(`${m[2][0].toUpperCase() + m[2].slice(1)}`, ['Isolator: de band is vol', 'Halfgeleider: de gap is klein', 'Isolator: er zijn te weinig elektronen'].filter(t => !t.startsWith(m[2]))), uitw: m[3] }],
    scene: { type: 'band', mat: m[1] === 2 ? 'Mg' : 'Na', U: 0, stil: true }, naScene: { type: 'band', mat: m[1] === 2 ? 'Mg' : 'Na', U: 3 }, res: m[2] };
}
function b2Splitsen() {
  const N = kies([2, 3, 5, 10]);
  return { tag: 'banden ontstaan', ask: `Je brengt ${N} gelijke atomen dicht bij elkaar. Elk los atoom heeft een grondtoestand n = 1.`, big: 'Wat gebeurt er met de grondtoestand?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Elektronen kunnen tussen de atomen tunnelen. Uit N gelijke toestanden ontstaan N toestanden met iets verschillende energie.', ...opties(`Hij splitst in ${N} toestanden die dicht bij elkaar liggen`, ['Er blijft één toestand over met dezelfde energie', `Hij splitst in ${N} toestanden die ver uit elkaar liggen`, `Hij splitst in ${2 * N} toestanden`]), uitw: `${N} toestanden dicht bij elkaar. Bij 10²³ atomen liggen ze zo dicht dat het een band wordt.` }],
    scene: { type: 'splitsen', N: 1, d: 0.6, stil: true }, naScene: { type: 'splitsen', N, d: 0.6 }, res: `${N} toestanden` };
}
function b2Afstand() {
  return { tag: 'banden ontstaan', ask: 'De atomen in een vaste stof komen dichter bij elkaar te staan.', big: 'Wat gebeurt er met de energiebanden?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Hoe dichter bij elkaar, hoe makkelijker een elektron tunnelt. Dan liggen de toestanden verder uiteen.', ...opties('De banden worden breder; de gap wordt kleiner en kan zelfs verdwijnen', ['De banden worden smaller; de gap wordt groter', 'De banden blijven gelijk; alleen de gap verandert niet', 'Er verdwijnen toestanden uit de band']), uitw: 'Breder, en bij genoeg overlap verdwijnt de gap: zo kan een materiaal met volle valentieband toch geleiden.' }],
    scene: { type: 'splitsen', N: 10, d: 0.9, stil: true }, naScene: { type: 'splitsen', N: 10, d: 0.35 }, res: 'banden breder' };
}
/* ===== 3. Geleider, halfgeleider, isolator ===== */
function b3Soort() {
  const m = kies(MATERIALEN.filter(x => x.gap > 0)), goed = m.soort === 'isolator' ? 'isolator' : 'halfgeleider';
  return { tag: 'band-gap', ask: `${m.n[0].toUpperCase() + m.n.slice(1)} heeft een volle valentieband en een band-gap van ${fmt(m.gap, 3)} eV.`, big: 'Is het een geleider, halfgeleider of isolator?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Een halfgeleider is een isolator met een kleine gap (tot ongeveer 3 eV). Een gap van enkele eV of meer: isolator.', ...opties(goed, ['geleider', 'halfgeleider', 'isolator'].filter(x => x !== goed)), uitw: m.uitleg }],
    scene: { type: 'band', mat: m.id, U: 0, stil: true }, naScene: { type: 'band', mat: m.id, U: 2 }, res: goed };
}
function b3Lambda() {
  const m = kies(MATERIALEN.filter(x => x.gap > 0 && x.gap < 4)), l = lambdaNm(m.gap);
  return { tag: 'band-gap en licht', ask: `${m.n[0].toUpperCase() + m.n.slice(1)} heeft een band-gap van ${fmt(m.gap, 3)} eV.`, big: 'Bereken de grootste golflengte van licht dat een elektron naar de geleidingsband kan brengen.',
    steps: [
      { t: 'num', titel: 'Gap in joule', hint: 'Vermenigvuldig met 1,602 × 10⁻¹⁹.', label: 'E =', eenheid: 'J', ans: m.gap * e, uitw: `${F_(m.gap * e, 'J')}` },
      { t: 'num', kern: true, titel: 'Grootste golflengte', hint: 'λ = h·c/E. Een grotere golflengte heeft te weinig energie.', label: 'λ =', eenheid: 'nm', ans: l, diag: [[l * 1e-9, 'Geef het antwoord in nm.'], [lambdaNm(m.gap) / 1e3, 'Controleer de omrekening naar nm.']], uitw: `λ = ${F_(l, 'nm')} (${soortLicht(l)})` }],
    scene: { type: 'zonnecel', l: 500, mat: m.id, stil: true }, naScene: { type: 'zonnecel', l: Math.round(l) - 5, mat: m.id }, res: `λ = ${F_(l, 'nm')}` };
}
function b3Waarom() {
  const [v, goed, af] = kies([
    ['Waarom geleidt koper al bij een heel kleine spanning?', 'Vlak boven de bezette toestanden zijn vrije toestanden: elektronen hebben maar een beetje extra energie nodig', ['Koper heeft geen elektronen in de valentieband', 'Koper heeft een grote band-gap', 'De elektronen van koper tunnelen door de draad']],
    ['Waarom geleidt diamant (gap 5,5 eV) bijna niet?', 'De valentieband is vol en er is heel veel energie nodig om de gap over te steken', ['Diamant heeft geen valentie-elektronen', 'De banden van diamant overlappen', 'Diamant is een metaal']],
    ['Waarom geleidt silicium toch een beetje, ook al is de valentieband vol?', 'De gap is klein (1,1 eV): door warmte komen er al wat elektronen in de geleidingsband', ['Silicium heeft een half gevulde band', 'Er is geen gap bij silicium', 'Silicium is een isolator, het geleidt nooit']]]);
  return { tag: 'uitleggen', ask: v, big: 'Kies de beste uitleg.', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Spanning is energie per lading. Kijk of er vrije toestanden vlak boven de bezette zijn.', ...opties(goed, af), uitw: goed }],
    scene: { type: 'band', mat: v.includes('koper') ? 'Cu' : v.includes('diamant') ? 'C' : 'Si', U: 0, stil: true }, naScene: { type: 'band', mat: v.includes('koper') ? 'Cu' : v.includes('diamant') ? 'C' : 'Si', U: 3 }, res: kaal(goed) };
}
/* ===== 4. NTC en LDR ===== */
function b4Richting() {
  const [v, goed, af, sc] = kies([
    ['De temperatuur van een NTC stijgt.', 'De weerstand daalt: er komen meer elektronen in de geleidingsband', ['De weerstand stijgt: de atomen trillen harder', 'De weerstand blijft gelijk', 'De gap wordt groter'], { type: 'ntc', T: 330 }],
    ['Er valt meer licht op een LDR.', 'De weerstand daalt: fotonen brengen elektronen naar de geleidingsband', ['De weerstand stijgt: het licht verwarmt de LDR', 'De weerstand blijft gelijk', 'De LDR gaat licht uitzenden'], { type: 'ldr', lux: 800 }]]);
  return { tag: 'NTC en LDR', ask: v, big: 'Wat gebeurt er met de weerstand, en waarom?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Een halfgeleider geleidt beter als er meer elektronen in de geleidingsband zitten.', ...opties(goed, af), uitw: goed }],
    scene: { ...sc, stil: true, verberg: true, T: sc.T ? 290 : undefined, lux: sc.lux ? 5 : undefined }, naScene: sc, res: kaal(goed) };
}
function b4Deler() {
  const T = kies([273, 293, 313, 333]), Rn = ntcR(T), R = 10e3, U = 12, Uw = U * R / (R + Rn);
  return { tag: 'NTC in een schakeling', ask: `Een NTC staat in serie met een weerstand van 10 kΩ op 12 V. Bij ${T - 273} °C is de weerstand van de NTC ${fmt(Rn / 1000, 3)} kΩ.`, big: 'Bereken de spanning over de vaste weerstand.',
    steps: [
      { t: 'num', titel: 'Stroomsterkte', hint: 'In serie: R<sub>tot</sub> = R<sub>NTC</sub> + R. Dan I = U/R<sub>tot</sub>.', label: 'I =', eenheid: 'A', ans: U / (R + Rn), uitw: `I = 12/${fmt(R + Rn, 4)} = ${F_(U / (R + Rn), 'A')}` },
      { t: 'num', kern: true, titel: 'Spanning over de weerstand', hint: 'U = I·R', label: 'U =', eenheid: 'V', ans: Uw, diag: [[U - Uw, 'Dat is de spanning over de NTC.']], uitw: `U = ${F_(Uw, 'V')}. Wordt het warmer, dan daalt R<sub>NTC</sub> en stijgt deze spanning.` }],
    scene: { type: 'ntc', T, stil: true }, naScene: { type: 'ntc', T }, res: `U = ${F_(Uw, 'V')}` };
}
/* ===== 5. Zonnecel en led ===== */
function b5Foton() {
  const g_ = kies([1.10, 1.42, 0.72]), E = tussen(1.6, 3.0, 0.1);
  return { tag: 'zonnecel', ask: `Een foton van ${fmt(E, 2)} eV valt op een zonnecel met een band-gap van ${fmt(g_, 3)} eV.`, big: 'Hoeveel energie wordt elektrische energie, en hoeveel warmte?',
    steps: [
      { t: 'num', titel: 'Elektrische energie', hint: 'Het elektron komt eerst hoog in de geleidingsband en valt dan naar de onderkant. Bruikbaar is alleen de gap.', label: 'E<sub>elek</sub> =', eenheid: 'eV', ans: g_, diag: [[E, 'Niet alles is bruikbaar: alleen de gap.']], uitw: `${fmt(g_, 3)} eV` },
      { t: 'num', kern: true, titel: 'Warmte', hint: 'De rest: E<sub>foton</sub> − E<sub>gap</sub>.', label: 'E<sub>warmte</sub> =', eenheid: 'eV', ans: E - g_, uitw: `${fmt(E, 2)} − ${fmt(g_, 3)} = ${fmt(E - g_, 3)} eV` }],
    scene: { type: 'zonnecel', l: Math.round(lambdaNm(E)), gapVast: g_, stil: true, verberg: true }, naScene: { type: 'zonnecel', l: Math.round(lambdaNm(E)), gapVast: g_ }, res: `${fmt(g_, 3)} eV elektrisch` };
}
function b5Stapel() {
  const keuze = schud(['ZnSe', 'CdTe', 'Ge']).slice(0, 2).concat(['Si']), lagen = keuze.map(id => TANDEM.find(t => t.id === id)), goed = lagen.slice().sort((a, b) => b.gap - a.gap).map(l => l.id).join(' → ');
  const fout = [lagen.slice().sort((a, b) => a.gap - b.gap).map(l => l.id).join(' → '), keuze.join(' → '), keuze.slice().reverse().join(' → ')].filter((x, i, a) => x !== goed && a.indexOf(x) === i);
  while (fout.length < 2) fout.push(schud(keuze).join(' → '));
  return { tag: 'gestapelde zonnecel', bron: 'Naar examen vwo 2021-I', ask: `Je stapelt dunne laagjes halfgeleider op een zonnecel: ${lagen.map(l => `${l.id} (${fmt(l.gap, 3)} eV)`).join(', ')}. Fotonen die een laag niet absorbeert, gaan erdoor naar de volgende.`,
    big: 'In welke volgorde (van boven naar beneden) wordt het rendement het grootst?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de volgorde', hint: 'Elke laag levert per foton alleen zijn eigen gap. Laat de fotonen met veel energie eerst door een laag met een grote gap gaan.', ...opties(goed, fout.filter(x => x !== goed)), uitw: `${goed}: grote gap bovenaan. Een laag met een kleine gap bovenaan zou alle fotonen pakken en per foton maar weinig leveren.` }],
    scene: { type: 'stapel', lagen: keuze.slice().reverse(), stil: true }, naScene: { type: 'stapel', lagen: goed.split(' → ') }, res: goed };
}
function b5Zonnebrand() {
  const st = ZONNEBRAND.map(s => ({ ...s, l: lambdaNm(s.gap) }));
  return { tag: 'zonnebrandcrème', bron: 'Naar examen vwo 2019-I', ask: 'Een stof in zonnebrandcrème moet uv-B (280–320 nm) absorberen, maar geen zichtbaar licht (380–750 nm). Mogelijke stoffen: ' + st.map(s => `${s.f} (${fmt(s.gap, 2)} eV)`).join(', ') + '.',
    big: 'Welke stof is geschikt?',
    steps: [
      { t: 'num', titel: 'Grootste golflengte die TiO₂ absorbeert', hint: 'λ = h·c/E<sub>gap</sub>. Alle kortere golflengten worden ook geabsorbeerd.', label: 'λ =', eenheid: 'nm', ans: st[1].l, uitw: `λ = ${F_(st[1].l, 'nm')}` },
      { t: 'choice', kern: true, titel: 'Welke stof?', hint: 'Ga₂O₃ absorbeert pas onder ' + fmt(st[0].l, 3) + ' nm, Ag₂O tot ' + fmt(st[2].l, 3) + ' nm.', ...opties('titaandioxide (TiO₂)', ['galliumoxide (Ga₂O₃)', 'zilveroxide (Ag₂O)']), uitw: `TiO₂ absorbeert tot ${fmt(st[1].l, 3)} nm: alle uv-B, geen zichtbaar licht. Ga₂O₃ (tot ${fmt(st[0].l, 3)} nm) mist uv-B; Ag₂O (tot ${fmt(st[2].l, 3)} nm) absorbeert ook zichtbaar licht.` }],
    scene: { type: 'zonnebrand', i: 0, stil: true }, naScene: { type: 'zonnebrand', i: 1 }, res: 'TiO₂' };
}
function b5Led() {
  const m = kies([['GaAs', 1.42], ['GaP', 2.26], ['InGaN', 2.7], ['AlGaInP', 1.97]]), l = lambdaNm(m[1]);
  return { tag: 'led', ask: `In een led vallen elektronen van de geleidingsband naar de valentieband en zenden een foton uit. De halfgeleider ${m[0]} heeft een band-gap van ${fmt(m[1], 3)} eV.`, big: 'Welke golflengte heeft het licht van deze led, en wat voor licht is het?',
    steps: [
      { t: 'num', titel: 'Golflengte', hint: 'λ = h·c/E<sub>gap</sub>', label: 'λ =', eenheid: 'nm', ans: l, uitw: `λ = ${F_(l, 'nm')}` },
      { t: 'choice', kern: true, titel: 'Wat voor licht?', hint: 'Zichtbaar licht: 380–750 nm. Rood rond 630, groen rond 530, blauw rond 460 nm.', ...opties(soortLicht(l) === 'zichtbaar licht' ? (l > 600 ? 'rood' : l > 500 ? 'groen' : 'blauw') : 'infrarood', ['rood', 'groen', 'blauw', 'infrarood']), uitw: `${fmt(l, 3)} nm: ${soortLicht(l)}` }],
    scene: { type: 'led', i: 2, stil: true, verberg: true }, naScene: { type: 'ledgap', gap: m[1] }, res: `${fmt(l, 3)} nm` };
}
/* ===== 6. Planck bepalen en contexten ===== */
function b6Planck() {
  const m = ledMeting(null), pts = m.map(d => [d.f, d.U]), rc = lijnDoorOorsprong(pts), hh = rc * e, fx = 6.0e14, Ux = rc * fx;
  return { tag: 'practicum', bron: 'Practicum: de constante van Planck bepalen met leds', ask: `Je meet de kniespanning U<sub>k</sub> van leds van verschillende kleuren en zet U<sub>k</sub> uit tegen de frequentie f. De beste lijn door de oorsprong gaat door (${fmt(fx, 2)} Hz ; ${fmt(Ux, 3)} V).`,
    big: 'Bepaal de constante van Planck.', ctx: 'Bij de kniespanning krijgt elk elektron de energie e·U<sub>k</sub>; die wordt één foton: e·U<sub>k</sub> = h·f.',
    steps: [
      { t: 'num', titel: 'Richtingscoëfficiënt', hint: 'rc = U/f van het punt op de lijn.', label: 'rc =', eenheid: 'V s', ans: rc, uitw: `rc = ${fmt(Ux, 3)}/${fmt(fx, 2)} = ${F_(rc, 'V s')}` },
      { t: 'num', kern: true, titel: 'Constante van Planck', hint: 'U<sub>k</sub> = (h/e)·f, dus rc = h/e en h = rc·e.', label: 'h =', eenheid: 'J s', ans: hh, tol: 0.05, diag: [[rc / e, 'Vermenigvuldig met e, niet delen.']], uitw: `h = ${fmt(rc, 3)} · 1,602 × 10⁻¹⁹ = ${F_(hh, 'J s')} (Binas: 6,626 × 10⁻³⁴ J s)` }],
    scene: { type: 'planck', eigen: pts, lijn: true, punt: [fx, Ux] }, naScene: { type: 'planck', eigen: pts, lijn: true, punt: [fx, Ux] }, res: `h = ${F_(hh, 'J s')}` };
}
function b6Magnetron() {
  const P = kies([700, 800, 1000]), f = 2.45e9, N = P / (h * f);
  return { tag: 'context', bron: 'Context: magnetron', ask: `Een magnetron zet ${P} W om in microgolven met een frequentie van 2450 MHz.`, big: 'Hoeveel fotonen per seconde zijn dat?',
    steps: [{ t: 'num', kern: true, titel: 'Aantal fotonen per seconde', hint: 'E<sub>f</sub> = h·f; N = P/E<sub>f</sub>.', label: 'N =', eenheid: 'per s', ans: N, diag: [[P / (h * 2450), 'MHz = 10⁶ Hz.']], uitw: `E<sub>f</sub> = ${F_(h * f, 'J')}; N = ${F_(N, 'per s')}. Zo veel fotonen dat je het quantumkarakter niet merkt.` }],
    scene: { type: 'fotonen', l: 1e8, P, stil: true }, naScene: { type: 'fotonen', l: 1e8, P }, res: `${F_(N, 'per s')}` };
}
function b6Zon() {
  const g_ = kies([2.0, 0.7]);
  return { tag: 'zonnecel ontwerpen', ask: `Ontwerpers overwegen een zonnecel met een band-gap van ${fmt(g_, 2)} eV in plaats van silicium (1,1 eV).`, big: 'Wat is het gevolg?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Grote gap: minder fotonen worden geabsorbeerd, maar elk levert meer. Kleine gap: veel fotonen, elk levert weinig.', ...opties(g_ > 1.1 ? 'Elk foton levert meer energie (hogere spanning), maar veel minder fotonen worden geabsorbeerd (kleinere stroom)' : 'Veel meer fotonen worden geabsorbeerd (grotere stroom), maar elk levert minder energie (lagere spanning)', [g_ > 1.1 ? 'Veel meer fotonen worden geabsorbeerd (grotere stroom), maar elk levert minder energie (lagere spanning)' : 'Elk foton levert meer energie (hogere spanning), maar veel minder fotonen worden geabsorbeerd (kleinere stroom)', 'Er verandert niets: de gap doet er niet toe', 'Het rendement wordt 100 %']), uitw: 'P = U·I: tussen een kleine en een grote gap ligt een optimum.' }],
    scene: { type: 'zonnecel', l: 600, gapVast: 1.1, stil: true }, naScene: { type: 'zonnecel', l: 600, gapVast: g_ }, res: g_ > 1.1 ? 'minder stroom, meer spanning' : 'meer stroom, minder spanning' };
}

const S_ = t => t.replace(/_([a-z]+|gap|max|elek)/g, '<sub>$1</sub>');
export const LEGUIT = Object.fromEntries(Object.entries({
  b1Fotonen: ['Licht bestaat uit fotonen: energiepakketjes E = h·f = h·c/λ.', 'Het vermogen is de energie per seconde. Delen door de energie per foton geeft het aantal fotonen per seconde.', 'Het zijn er zoveel dat je het quantumkarakter van licht in het dagelijks leven niet merkt.'],
  b1Elektronen: ['Lading is gequantiseerd: elke lading is een veelvoud van e.', 'Q = I·t, en N = Q/e.'],
  b1Energie: ['E = h·c/λ. Een kortere golflengte geeft een grotere energie.', '1 eV = 1,602 × 10⁻¹⁹ J: de energie die een elektron krijgt bij 1 V.'],
  b2Tellen: ['Elk atoom levert één toestand aan de band; in elke toestand passen twee elektronen.', 'Half vol: geleider. Vol: isolator, tenzij de banden overlappen (zoals bij magnesium).'],
  b2Splitsen: ['Atomen dicht bij elkaar: elektronen tunnelen van het ene naar het andere atoom.', 'Uit N gelijke toestanden ontstaan N toestanden met iets verschillende energie. Bij 10²³ atomen is dat een band.'],
  b2Afstand: ['Hoe dichter de atomen, hoe breder de banden.', 'Als twee banden overlappen, verdwijnt de gap.'],
  b3Soort: ['Geleider: vrije toestanden vlak boven de bezette.', 'Halfgeleider: een isolator met een kleine gap (silicium 1,1 eV).', 'Isolator: volle valentieband en een grote gap (diamant 5,5 eV).'],
  b3Lambda: ['Een foton moet minstens de gap aan energie hebben.', 'De grootste golflengte hoort bij de kleinste energie: λ_max = h·c/E_gap.'],
  b3Waarom: ['Spanning is energie per lading.', 'Een stroom kan alleen lopen als elektronen naar een hogere, vrije toestand kunnen.'],
  b4Richting: ['Bij een NTC brengt warmte elektronen naar de geleidingsband; bij een LDR doet licht dat.', 'Meer elektronen in de geleidingsband: kleinere weerstand.'],
  b4Deler: ['NTC en weerstand vormen een spanningsdeler.', 'Een grotere weerstand krijgt een groter deel van de spanning.'],
  b5Foton: ['Een foton met E > E_gap brengt een elektron hoog in de geleidingsband.', 'Het elektron valt in kleine stapjes naar de onderkant van de band; dat verschil wordt warmte.', 'Bruikbaar is alleen de gap.'],
  b5Stapel: ['Elke laag absorbeert de fotonen boven zijn gap en levert per foton alleen zijn gap.', 'Zet de grootste gap bovenaan: dan pakken de bovenste lagen de energierijke fotonen en gaan de andere door.'],
  b5Zonnebrand: ['Een stof met een band-gap absorbeert alle fotonen boven de gap, niet alleen bepaalde lijnen.', 'De gap bepaalt de grens: λ = h·c/E_gap.'],
  b5Led: ['Een led werkt andersom als een zonnecel: elektronen vallen over de gap en zenden een foton uit.', 'De kleur hangt af van de gap.'],
  b6Planck: ['Bij de kniespanning krijgt een elektron net genoeg energie voor één foton: e·U = h·f.', 'Zet U tegen f: de rc is h/e.'],
  b6Magnetron: ['Microgolven hebben een heel kleine fotonenergie.', 'Daarom zijn er enorm veel fotonen per seconde.'],
  b6Zon: ['P = U·I. Een grote gap geeft een grote spanning maar een kleine stroom, een kleine gap andersom.', 'Daartussen ligt een optimum. Gestapelde cellen omzeilen dat.']
}).map(([k, v]) => [k, v.map(S_)]));

export const LEVELS = [
  { id: 1, title: 'Fotonen en elektronen tellen', ex: 'E = h·f · N = P/E', desc: 'Energie van een foton in J en eV, fotonen per seconde, elektronen per seconde.', gens: [b1Fotonen, b1Fotonen, b1Elektronen, b1Energie] },
  { id: 2, title: 'Van atomen naar banden', ex: 'N atomen → N toestanden', desc: 'Hoe energiebanden ontstaan, en toestanden en elektronen tellen.', gens: [b2Tellen, b2Tellen, b2Splitsen, b2Afstand] },
  { id: 3, title: 'Geleider, halfgeleider, isolator', ex: 'E<sub>gap</sub>', desc: 'Herken het soort materiaal aan de band-gap en reken met de golflengte die bij de gap hoort.', gens: [b3Soort, b3Lambda, b3Lambda, b3Waarom] },
  { id: 4, title: 'NTC en LDR', ex: 'meer warmte of licht → kleinere R', desc: 'Leg uit waarom de weerstand daalt en reken aan een NTC in een schakeling.', gens: [b4Richting, b4Richting, b4Deler, b4Deler] },
  { id: 5, title: 'Zonnecel, zonnebrand en led', ex: 'E<sub>elek</sub> = E<sub>gap</sub>', desc: 'Wat een foton oplevert, gestapelde zonnecellen, zonnebrandcrème en de kleur van een led.', gens: [b5Foton, b5Stapel, b5Zonnebrand, b5Led] },
  { id: 6, title: 'Practicum en contexten', ex: 'e·U = h·f', desc: 'De constante van Planck bepalen met leds, en contexten, afgewisseld met vragen uit de andere onderdelen.', gens: [b6Planck, b6Magnetron, b6Zon], mix: true }
];
export const ALLE_GENS = LEVELS.slice(0, 5).flatMap(l => l.gens);
export function maakVraag(levelId, i = 0, vermijd = []) {
  const L = LEVELS.find(l => l.id === levelId);
  const uit = lijst => { const vrij = lijst.filter(g_ => !vermijd.includes(g_.name)); return kies(vrij.length ? vrij : lijst); };
  const gen = L.mix ? (i % 2 === 0 ? uit(L.gens) : uit(ALLE_GENS)) : uit(L.gens);
  const q = gen(); q.gen = gen.name; q.legUit = LEGUIT[gen.name] || null;
  if (!q.steps.some(s => s.kern)) q.steps[q.steps.length - 1].kern = true;
  return opschonen(q);
}
export const GENERATORS = Object.fromEntries(LEVELS.flatMap(l => l.gens).map(f => [f.name, f]));
