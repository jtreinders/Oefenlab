/* =====================================================================
   Relativiteit – rekenkern en vraaggenerators (geen DOM).
   Geladen door index.html en getest met
   node --test bronnen/relativiteit/tests/model.test.mjs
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
   NATUURKUNDE VAN DE RELATIVITEIT
   Snelheden vaak als β = v/c. Ruimtetijd in lichtseconden (ls) en seconden.
   ===================================================================== */
export const c = 2.99792458e8, e = 1.602176634e-19, me = 9.1093837e-31, mp = 1.67262192e-27;
export const gamma = b => 1 / Math.sqrt(1 - b * b);
export const betaUitGamma = g => Math.sqrt(1 - 1 / (g * g));
/** Benadering voor kleine snelheden: γ − 1 ≈ v²/(2c²). */
export const gammaMin1 = v => v * v / (2 * c * c);
export const tijdrek = (dt, b) => gamma(b) * dt;
export const lengtekrimp = (L, b) => L / gamma(b);
export const galilei = (x, t, v) => ({ x: x - v * t, t });
/** Lorentztransformatie met c = 1 (x in ls, t in s). */
export function lorentz(x, t, b) { const g = gamma(b); return { x: g * (x - b * t), t: g * (t - b * x) }; }
export const relMassa = (m, b) => gamma(b) * m;
export const ekRel = (m, b) => (gamma(b) - 1) * m * c * c;
export const ekKlas = (m, b) => 0.5 * m * (b * c) ** 2;
/** Constante kracht op een massa: snelheid na tijd t, klassiek en relativistisch (p = γmv = F·t). */
export const vKlas = (F, m, t) => F * t / m;
export function vRel(F, m, t) { const p = F * t; return p / Math.sqrt(m * m + (p / c) ** 2); }
/* Muonen door de atmosfeer: 0,98·c en 10 km hoogte. De gemiddelde levensduur van een muon is 2,2 μs;
   de halveringstijd is dus 2,2 × ln 2 = 1,5 μs (besluit JT 24-12-2026, #2263). */
export const MUON_T = 1.5e-6;
export function muonen(h, b, { rel = true } = {}) {
  const v = b * c, t = h / v, teigen = rel ? t / gamma(b) : t;
  return { t, teigen, fractie: 0.5 ** (teigen / MUON_T), halfAfstand: v * MUON_T * (rel ? gamma(b) : 1) };
}
/* Geluid: een vliegtuig met snelheid u door stilstaande lucht. */
export const GELUID = 343;
export function geluidVoorAchter(u, vs = GELUID) { return { voor: vs - u, achter: vs + u }; }
/* Michelson-Morley: verwachte verschuiving (in franjes) als er een etherwind zou zijn. */
export function mmVerwacht(L, v, lambda) { return 2 * L * v * v / (c * c * lambda); }
/* Stroomdraad: lengtekrimp maakt de ladingsdichtheid groter. */
export const dichtheid = (n0, b) => n0 * gamma(b);

/* ---------- ruimtetijd: de assen van een bewegende waarnemer ---------- */
/** Waar ligt gebeurtenis (x,t) in het stelsel van B volgens beide transformaties? */
export function beide(x, t, b) { return { galilei: galilei(x, t, b), lorentz: lorentz(x, t, b) }; }
/** Twee gebeurtenissen die voor A gelijktijdig zijn: verschil in t' voor B. */
export const gelijktijdigVerschil = (x1, x2, t, b) => lorentz(x2, t, b).t - lorentz(x1, t, b).t;

/* =====================================================================
   VRAAGGENERATORS
   ===================================================================== */
const F_ = (x, eh, s = 3) => fmtE(x, eh, s);
const kaal = t => String(t).replace(/<[^>]+>/g, '');
const pct = x => fmt(x * 100, 3) + ' %';
/* ===== 1. Klassiek relatief ===== */
function r1Inhalen() {
  const vA = tussen(25, 35, 1), vB = tussen(12, 22, 1), t = tussen(2, 6, 1), xA = vA * t, xB = vB * t;
  return { tag: 'galileitransformatie', ask: `Een Audi (${vA} m/s) haalt een Bentley (${vB} m/s) in. Op t = 0 s rijden ze naast een agent langs de weg. Na ${t} s is de Audi volgens de agent op x = ${xA} m.`, big: 'Waar is de Audi volgens de bestuurder van de Bentley?',
    steps: [
      { t: 'num', titel: 'Snelheid van de Audi volgens de Bentley', hint: 'Trek de snelheid van de waarnemer af: v\' = v − u.', label: 'v\' =', eenheid: 'm/s', ans: vA - vB, diag: [[vA + vB, 'Aftrekken, niet optellen: de Bentley rijdt dezelfde kant op.']], uitw: `${vA} − ${vB} = ${vA - vB} m/s` },
      { t: 'num', kern: true, titel: 'Positie volgens de Bentley', hint: 'x\' = x − u·t. De Bentley is zelf ook verder gereden.', label: 'x\' =', eenheid: 'm', ans: xA - xB, diag: [[xA, 'Dat is de positie volgens de agent.']], uitw: `x' = ${xA} − ${vB} × ${t} = ${xA - xB} m` }],
    scene: { type: 'weg', vA, vB, tEind: t, stil: true }, naScene: { type: 'weg', vA, vB, tEind: t }, res: `x' = ${xA - xB} m` };
}
function r1Absoluut() {
  const [v, goed, af] = kies([
    ['Je zit in een trein die met constante snelheid rijdt. De ramen zijn afgeplakt.', 'Je kunt met geen enkele proef bepalen of de trein rijdt of stilstaat', ['Een vallende bal komt achter je voeten neer', 'Een slinger slingert langzamer', 'Je voelt de snelheid in je rug']],
    ['Een vliegtuig trekt op op de startbaan.', 'Je voelt de versnelling: versnelling is absoluut', ['Je voelt niets: alle beweging is relatief', 'Je voelt de snelheid, niet de versnelling', 'Alleen de piloot voelt het']],
    ['Welke grootheid is in de klassieke mechanica níet relatief?', 'de versnelling', ['de snelheid', 'de positie', 'de verplaatsing van een voorwerp sinds t = 0']]]);
  return { tag: 'relativiteitsbeginsel', ask: v, big: 'Wat klopt?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Er is geen absolute snelheid: een constante snelheid is in essentie hetzelfde als stilstaan. Een verandering van snelheid voel je wel.', ...opties(goed, af), uitw: goed + '.' }],
    scene: { type: 'trein', b: 0.5, stil: true }, naScene: { type: 'trein', b: 0.5 }, res: goed };
}
function r1Bal() {
  const u = tussen(20, 40, 5), w = tussen(5, 15, 1), richting = kies(['vooruit', 'achteruit']), v = richting === 'vooruit' ? u + w : u - w;
  return { tag: 'snelheden optellen', ask: `Een trein rijdt met ${u} m/s langs een perron. In de trein gooit iemand een bal ${richting} met ${w} m/s ten opzichte van de trein.`, big: 'Hoe snel gaat de bal volgens iemand op het perron?',
    steps: [{ t: 'num', kern: true, titel: 'Snelheid volgens het perron', hint: 'Galilei: tel de snelheden op. Achteruit telt negatief.', label: 'v =', eenheid: 'm/s', ans: v, diag: [[richting === 'vooruit' ? u - w : u + w, 'Let op de richting van de worp.']], uitw: `${u} ${richting === 'vooruit' ? '+' : '−'} ${w} = ${v} m/s` }],
    scene: { type: 'trein', b: 0.5, stil: true }, naScene: { type: 'trein', b: 0.5 }, res: `${v} m/s` };
}
/* ===== 2. De lichtsnelheid ===== */
function r2Geluid() {
  const u = kies([100, 200, 300]), g_ = geluidVoorAchter(u);
  return { tag: 'golven en waarnemers', bron: 'Naar Nova §2', ask: `Een vliegtuig vliegt met ${u} m/s laag over en maakt een knal. Het geluid gaat met 343 m/s door de stilstaande lucht.`, big: 'Hoe snel gaat het geluid volgens de piloot, vóór en achter het vliegtuig?',
    steps: [
      { t: 'num', titel: 'Vóór het vliegtuig', hint: 'De piloot beweegt mee met de bron, maar het geluid gaat door de lucht. Vooruit: 343 − u.', label: 'v<sub>voor</sub> =', eenheid: 'm/s', ans: g_.voor, uitw: `343 − ${u} = ${g_.voor} m/s` },
      { t: 'num', kern: true, titel: 'Achter het vliegtuig', hint: 'Achteruit: 343 + u.', label: 'v<sub>achter</sub> =', eenheid: 'm/s', ans: g_.achter, uitw: `343 + ${u} = ${g_.achter} m/s. Voor geluid hangt de gemeten snelheid af van je beweging door de lucht; voor licht niet.` }],
    scene: { type: 'golven', soort: 'geluid', b: u / 343, stil: true }, naScene: { type: 'golven', soort: 'geluid', b: u / 343 }, res: `${g_.voor} en ${g_.achter} m/s` };
}
function r2Licht() {
  const [v, goed, af, sc] = kies([
    ['Een ruimteschip vliegt met 0,5·c naar de aarde toe en zendt een lichtflits naar voren.', 'c: de lichtsnelheid is voor elke waarnemer gelijk', ['1,5·c: snelheden tel je op', '0,5·c: je trekt de snelheden af', 'Dat hangt af van de ether'], { type: 'golven', soort: 'licht', b: 0.5 }],
    ['Een jachtvlieger (300 m/s) schiet kogels die volgens hem 500 m/s gaan.', '800 m/s: voor kogels tel je de snelheden op', ['500 m/s: de snelheid van de bron telt niet mee', '200 m/s', 'c'], { type: 'golven', soort: 'kogels', b: 0.6 }],
    ['Michelson en Morley lieten licht in twee richtingen lopen en draaiden hun opstelling. Wat vonden ze?', 'Geen verschuiving van het interferentiepatroon: er is geen etherwind', ['Een grote verschuiving: de ether bestaat', 'Licht gaat sneller met de aarde mee', 'Het patroon verdween helemaal'], { type: 'mm' }]]);
  return { tag: 'de lichtsnelheid', ask: v, big: v.includes('Michelson') ? 'Kies.' : 'Welke snelheid meet iemand op de aarde?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Kogels krijgen de snelheid van de bron mee. Licht niet: de lichtsnelheid is altijd c, ook als de bron of de waarnemer beweegt.', ...opties(goed, af), uitw: goed + '.' }],
    scene: { ...sc, stil: true, verberg: true }, naScene: sc, res: kaal(goed).split(':')[0] };
}
function r2Postulaat() {
  return { tag: 'postulaten van Einstein', ask: 'Einstein baseerde zijn nieuwe theorie op twee postulaten.', big: 'Welke twee?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Het eerste bestond al bij Galilei. Het tweede volgt uit Maxwell en uit metingen.', ...opties('Het relativiteitsbeginsel, en: de lichtsnelheid is voor elke waarnemer gelijk', ['Er is een ether, en: licht is een golf in die ether', 'Massa is behouden, en: tijd is absoluut', 'Snelheden tel je op, en: de lichtsnelheid hangt van de bron af']), uitw: 'Zonder absolute snelheid en met een vaste lichtsnelheid kan de ether worden afgeschaft.' }],
    scene: { type: 'mm', stil: true }, naScene: { type: 'mm' }, res: 'relativiteitsbeginsel + vaste c' };
}
/* ===== 3. De gammafactor ===== */
function r3Gamma() {
  const b = kies([0.1, 0.3, 0.5, 0.6, 0.8, 0.9, 0.95, 0.99]);
  return { tag: 'gammafactor', ask: `Een raket beweegt met v = ${fmt(b, 2)}·c ten opzichte van de aarde.`, big: 'Bereken de gammafactor.',
    steps: [{ t: 'num', kern: true, titel: 'γ', hint: 'γ = 1/√(1 − v²/c²). Met v = β·c wordt dat 1/√(1 − β²).', label: 'γ =', eenheid: '', ans: gamma(b), tol: 0.01, diag: [[1 / (1 - b * b), 'Vergeet de wortel niet.'], [Math.sqrt(1 - b * b), 'Dat is 1/γ: je moet 1 delen door de wortel.']], uitw: `γ = 1/√(1 − ${fmt(b, 2)}²) = ${fmt(gamma(b), 4)}` }],
    scene: { type: 'gamma', b, stil: true, verberg: true }, naScene: { type: 'gamma', b }, res: `γ = ${fmt(gamma(b), 4)}` };
}
function r3Beta() {
  const g_ = kies([1.05, 1.1, 1.25, 1.5, 2, 3, 5]), b = betaUitGamma(g_);
  return { tag: 'gammafactor', ask: `Bij een deeltje is de gammafactor ${fmt(g_, 3)}.`, big: 'Hoe snel beweegt het deeltje (als deel van c)?',
    steps: [{ t: 'num', kern: true, titel: 'v/c', hint: 'Herschrijf: 1 − β² = 1/γ², dus β = √(1 − 1/γ²).', label: 'v/c =', eenheid: '', ans: b, tol: 0.01, uitw: `v = ${fmt(b, 3)}·c = ${F_(b * c, 'm/s')}` }],
    scene: { type: 'gamma', b: 0.3, stil: true }, naScene: { type: 'gamma', b }, res: `v = ${fmt(b, 3)}·c` };
}
function r3Klein() {
  const v = kies([30, 300, 7800]), d = gammaMin1(v);
  return { tag: 'slimmer dan de rekenmachine', bron: 'Naar Nova, opdracht Slimmer dan de rekenmachine', ask: `Bij v = ${v} m/s geeft je rekenmachine voor γ gewoon 1. Voor kleine snelheden geldt: γ ≈ 1 + v²/(2c²).`, big: 'Hoeveel wijkt γ af van 1?',
    steps: [{ t: 'num', kern: true, titel: 'γ − 1', hint: 'Bereken v²/(2c²), met c = 3,00 × 10⁸ m/s.', label: 'γ − 1 =', eenheid: '', ans: d, diag: [[v / (2 * c), 'Kwadrateer v en c.'], [v * v / (c * c), 'Deel ook nog door 2.']], uitw: `${v}²/(2 × (3,00 × 10⁸)²) = ${fmt(d, 2)}` + (v === 7800 ? ' (een gps-satelliet)' : '') }],
    scene: { type: 'gamma', b: 0.05, stil: true }, naScene: { type: 'gamma', b: 0.05 }, res: fmt(d, 2) };
}
function r3Kleiner() {
  return { tag: 'de formule begrijpen', ask: 'Een leerling zegt: "Bij een bepaalde snelheid is γ = 0,90."', big: 'Klopt dat?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: '1 − β² is altijd kleiner dan of gelijk aan 1 (voor v < c). De wortel daarvan ook. Dus 1 gedeeld door zo\'n getal is…', ...opties('Nee: γ is altijd 1 of groter, want √(1 − v²/c²) is hoogstens 1', ['Ja, bij heel grote snelheden', 'Ja, bij snelheden groter dan c', 'Nee: γ is altijd precies 1']), uitw: 'γ ≥ 1: een bewegende klok loopt nooit sneller, een bewegende lat is nooit langer. En voor v > c bestaat γ niet eens (wortel uit een negatief getal).' }],
    scene: { type: 'gamma', b: 0.6, stil: true }, naScene: { type: 'gamma', b: 0.9 }, res: 'nee, γ ≥ 1' };
}
/* ===== 4. Tijdrek en lengtekrimp ===== */
function r4Tijdrek() {
  const b = kies([0.6, 0.8, 0.9, 0.95]), dt = tussen(2, 10, 1);
  return { tag: 'tijdrek', ask: `In een raket die met ${fmt(b, 2)}·c langs de aarde vliegt, kookt een astronaut ${dt} minuten een ei (gemeten op de klok in de raket).`, big: 'Hoe lang duurt dat volgens iemand op de aarde?',
    steps: [{ t: 'num', titel: 'γ', hint: 'γ = 1/√(1 − β²)', label: 'γ =', eenheid: '', ans: gamma(b), tol: 0.01, uitw: fmt(gamma(b), 4) },
      { t: 'num', kern: true, titel: 'Tijdsduur op aarde', hint: 'Een bewegende klok loopt langzamer: Δt\' = γ·Δt. Op aarde duurt het langer.', label: 'Δt\' =', eenheid: 'min', ans: tijdrek(dt, b), tol: 0.01, diag: [[dt / gamma(b), 'Op aarde duurt het juist langer: vermenigvuldig met γ.']], uitw: `Δt' = ${fmt(gamma(b), 4)} × ${dt} = ${fmt(tijdrek(dt, b), 3)} min` }],
    scene: { type: 'lichtklok', b, stil: true }, naScene: { type: 'lichtklok', b }, res: `${fmt(tijdrek(dt, b), 3)} min` };
}
function r4Krimp() {
  const b = kies([0.5, 0.6, 0.8, 0.9]), L = tussen(20, 100, 10);
  return { tag: 'lengtekrimp', ask: `Een ruimteschip is volgens de bemanning ${L} m lang. Het vliegt met ${fmt(b, 2)}·c langs de aarde.`, big: 'Hoe lang is het ruimteschip volgens iemand op de aarde?',
    steps: [{ t: 'num', kern: true, titel: 'Lengte volgens de aarde', hint: 'Een bewegend voorwerp is korter in de bewegingsrichting: L\' = L/γ.', label: 'L\' =', eenheid: 'm', ans: lengtekrimp(L, b), tol: 0.01, diag: [[L * gamma(b), 'Bewegend wordt korter: delen door γ.']], uitw: `γ = ${fmt(gamma(b), 4)}; L' = ${L}/${fmt(gamma(b), 4)} = ${fmt(lengtekrimp(L, b), 3)} m` }],
    scene: { type: 'krimp', b, L, stil: true, verberg: true }, naScene: { type: 'krimp', b, L }, res: `${fmt(lengtekrimp(L, b), 3)} m` };
}
function r4Muon() {
  const h = 10e3, b = 0.98, kl = muonen(h, b, { rel: false }), re = muonen(h, b);
  return { tag: 'muonen door de atmosfeer', bron: 'Naar Nova, opdracht Muonen door de atmosfeer', ask: 'Hoog in de atmosfeer ontstaan muonen met een halveringstijd van 1,5 μs. Ze bewegen met 0,98·c en ontstaan op 10 km hoogte.', big: 'Hoeveel procent bereikt het aardoppervlak?',
    steps: [
      { t: 'num', titel: 'Afstand in één halveringstijd, zonder tijdrek', hint: 's = v·t = 0,98 × 3,00 × 10⁸ × 1,5 × 10⁻⁶', label: 's =', eenheid: 'm', ans: kl.halfAfstand, uitw: `${fmt(kl.halfAfstand, 3)} m. Zonder tijdrek komt bijna geen muon beneden: (½)^${fmt(kl.t / MUON_T, 3)} = ${pct(kl.fractie)}.` },
      { t: 'num', titel: 'Reistijd volgens het muon', hint: 'Volgens de aarde duurt de reis t = h/v. Voor het muon loopt de tijd γ keer zo langzaam: t<sub>muon</sub> = t/γ.', label: 't<sub>muon</sub> =', eenheid: 's', ans: re.teigen, uitw: `t = ${F_(re.t, 's')}; γ = ${fmt(gamma(b), 3)}; t<sub>muon</sub> = ${F_(re.teigen, 's')}` },
      { t: 'num', kern: true, titel: 'Percentage dat de grond bereikt', hint: 'Aantal halveringstijden n = t<sub>muon</sub>/1,5 μs; over: (½)ⁿ × 100 %.', label: 'percentage =', eenheid: '%', ans: re.fractie * 100, tol: 0.05, diag: [[kl.fractie * 100, 'Dat is zonder tijdrek.']], uitw: `n = ${fmt(re.teigen / MUON_T, 3)}; (½)ⁿ = ${pct(re.fractie)}` }],
    scene: { type: 'muon', b, rel: false, stil: true }, naScene: { type: 'muon', b, rel: true }, res: pct(re.fractie) };
}
function r4Tompkins() {
  const L0 = 40, L1 = kies([30, 35, 20]), b = Math.sqrt(1 - (L1 / L0) ** 2);
  return { tag: 'lengtekrimp', bron: 'Naar Nova, opdracht Meneer Tompkins en Maud', ask: `De buik van meneer Tompkins steekt ${L0} cm naar voren. Hij wil voor de stilstaande Maud maar ${L1} cm dik lijken.`, big: 'Hoe snel moet hij bewegen?',
    steps: [
      { t: 'num', titel: 'Gammafactor', hint: 'L\' = L/γ, dus γ = L/L\'.', label: 'γ =', eenheid: '', ans: L0 / L1, uitw: `γ = ${L0}/${L1} = ${fmt(L0 / L1, 4)}` },
      { t: 'num', kern: true, titel: 'Snelheid', hint: 'β = √(1 − 1/γ²)', label: 'v/c =', eenheid: '', ans: b, tol: 0.01, uitw: `v = ${fmt(b, 3)}·c` }],
    scene: { type: 'krimp', b: 0.3, L: L0, mens: true, stil: true }, naScene: { type: 'krimp', b, L: L0, mens: true }, res: `${fmt(b, 3)}·c` };
}
/* ===== 5. Ruimtetijd ===== */
function r5Lorentz() {
  const b = kies([0.4, 0.5, 0.6]), x = tussen(1, 3, 0.5), t = tussen(1, 3.5, 0.5), L = lorentz(x, t, b), g_ = gamma(b);
  return { tag: 'lorentztransformatie', ask: `Waarnemer A ziet een gebeurtenis op x = ${fmt(x, 2)} ls en t = ${fmt(t, 2)} s. Waarnemer B beweegt met ${fmt(b, 2)}·c ten opzichte van A. Op t = 0 waren ze op dezelfde plek.`, big: 'Waar en wanneer is de gebeurtenis volgens B?', ctx: 'Met c = 1 (afstanden in lichtseconden): x\' = γ(x − β·t) en t\' = γ(t − β·x).',
    steps: [
      { t: 'num', titel: 'γ', hint: 'γ = 1/√(1 − β²)', label: 'γ =', eenheid: '', ans: g_, tol: 0.01, uitw: fmt(g_, 4) },
      { t: 'num', titel: 'x\'', hint: 'x\' = γ(x − β·t)', label: 'x\' =', eenheid: 'ls', ans: L.x, tol: 0.02, diag: [[x - b * t, 'Dat is galilei. Vermenigvuldig nog met γ.']], uitw: `x' = ${fmt(g_, 4)} × (${fmt(x, 2)} − ${fmt(b, 2)} × ${fmt(t, 2)}) = ${fmt(L.x, 3)} ls` },
      { t: 'num', kern: true, titel: 't\'', hint: 't\' = γ(t − β·x). Bij galilei zou t\' = t zijn.', label: 't\' =', eenheid: 's', ans: L.t, tol: 0.02, diag: [[t, 'Dat is galilei: in de relativiteitstheorie verandert de tijd ook.']], uitw: `t' = ${fmt(g_, 4)} × (${fmt(t, 2)} − ${fmt(b, 2)} × ${fmt(x, 2)}) = ${fmt(L.t, 3)} s` }],
    scene: { type: 'ruimtetijd', b, x, t, modus: 'lorentz', stil: true, verberg: true }, naScene: { type: 'ruimtetijd', b, x, t, modus: 'lorentz' }, res: `(${fmt(L.x, 3)} ls ; ${fmt(L.t, 3)} s)` };
}
function r5Gelijk() {
  const b = kies([0.3, 0.5]), x1 = 0.5, x2 = 2.5, t = 1.5, d = gelijktijdigVerschil(x1, x2, t, b);
  return { tag: 'gelijktijdigheid', ask: `Volgens A gebeuren twee dingen tegelijk (t = ${t} s): één bij x = ${x1} ls en één bij x = ${x2} ls. B beweegt met ${b}·c naar rechts.`, big: 'Wat ziet B?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Lees t\' af langs lijnen evenwijdig aan de x\'-as. Die as kantelt omhoog. t\' = γ(t − β·x): een grotere x geeft een kleinere t\'.', ...opties('Voor B gebeurt het rechter ding eerder', ['Voor B gebeuren ze ook tegelijk', 'Voor B gebeurt het linker ding eerder', 'Voor B gebeuren ze helemaal niet']), uitw: `Het verschil is ${fmt(-d, 3)} s. Gelijktijdigheid is relatief.` }],
    scene: { type: 'ruimtetijd', b, x: x1, t, x2, modus: 'lorentz', stil: true }, naScene: { type: 'ruimtetijd', b, x: x1, t, x2, modus: 'lorentz', lees: true }, res: 'rechts eerder' };
}
function r5Assen() {
  const [v, goed, af] = kies([
    ['In een ruimtetijddiagram van A loopt een lichtpuls langs de diagonaal (de bissectrice).', 'Ook voor B ligt de lichtpuls op de bissectrice tussen zijn x\'- en t\'-as', ['Voor B gaat de lichtpuls langzamer', 'Voor B gaat de lichtpuls sneller', 'Voor B staat de lichtpuls stil']],
    ['Bij galilei kantelt alleen de t\'-as. Wat gebeurt er in de relativiteitstheorie?', 'De x\'-as kantelt ook, over dezelfde hoek, naar de lichtlijn toe', ['Alleen de x\'-as kantelt', 'Geen van beide assen kantelt', 'De t\'-as kantelt de andere kant op']]]);
  return { tag: 'ruimtetijddiagram', ask: v, big: 'Wat klopt?', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'Het tweede postulaat: de lichtsnelheid is voor iedereen gelijk. Daarom moet de lichtlijn voor beide waarnemers midden tussen de assen liggen.', ...opties(goed, af), uitw: goed + '.' }],
    scene: { type: 'ruimtetijd', b: 0.5, x: 2, t: 2.5, modus: 'galilei', stil: true }, naScene: { type: 'ruimtetijd', b: 0.5, x: 2, t: 2.5, modus: 'lorentz' }, res: kaal(goed) };
}
/* ===== 6. Massa, energie en licht ===== */
function r6Massa() {
  const b = kies([0.6, 0.8, 0.9, 0.99]), m = 1;
  return { tag: 'relativistische massa', ask: `Een deeltje met een rustmassa van ${m} kg beweegt met ${fmt(b, 2)}·c.`, big: 'Welke massa neem je waar?',
    steps: [{ t: 'num', kern: true, titel: 'Waargenomen massa', hint: 'm\' = γ·m', label: 'm\' =', eenheid: 'kg', ans: relMassa(m, b), tol: 0.01, uitw: `m' = ${fmt(gamma(b), 4)} kg. Hoe dichter bij c, hoe moeilijker het nog sneller gaat.` }],
    scene: { type: 'energie', b, stil: true }, naScene: { type: 'energie', b }, res: `${fmt(relMassa(m, b), 4)} kg` };
}
function r6Ek() {
  const b = kies([0.5, 0.8, 0.9, 0.99]), E = ekRel(me, b), Ek = ekKlas(me, b);
  return { tag: 'relativistische energie', ask: `Een elektron beweegt met ${fmt(b, 2)}·c.`, big: 'Bereken de kinetische energie, relativistisch en klassiek.', ctx: 'm<sub>e</sub> = 9,109 × 10⁻³¹ kg · c = 3,00 × 10⁸ m/s',
    steps: [
      { t: 'num', titel: 'Relativistisch', hint: 'E<sub>k</sub> = (γ − 1)·m·c²', label: 'E<sub>k</sub> =', eenheid: 'J', ans: E, tol: 0.02, diag: [[gamma(b) * me * c * c, 'Dat is de totale energie. Trek de rustenergie m·c² eraf.']], uitw: `γ = ${fmt(gamma(b), 4)}; E<sub>k</sub> = ${F_(E, 'J')} = ${fmt(E / e / 1e6, 3)} MeV` },
      { t: 'num', kern: true, titel: 'Klassiek', hint: 'E<sub>k</sub> = ½·m·v²', label: 'E<sub>k</sub> =', eenheid: 'J', ans: Ek, tol: 0.02, uitw: `${F_(Ek, 'J')}: ${fmt(E / Ek, 3)} keer zo klein als relativistisch. Bij grote snelheid klopt ½mv² niet meer.` }],
    scene: { type: 'energie', b, grafiek: 'ek', stil: true, verberg: true }, naScene: { type: 'energie', b, grafiek: 'ek' }, res: F_(E, 'J') };
}
function r6Licht() {
  const [v, goed, af, sc] = kies([
    ['Kan een proton met de lichtsnelheid bewegen?', 'Nee: daarvoor zou een oneindige hoeveelheid energie nodig zijn', ['Ja, in een grote deeltjesversneller', 'Ja, als de kracht maar groot genoeg is', 'Nee, want protonen zijn geladen'], { type: 'energie', b: 0.99 }],
    ['Fotonen bewegen met de lichtsnelheid. Wat volgt daaruit?', 'Hun rustmassa is nul', ['Hun massa is oneindig groot', 'Ze hebben geen energie', 'Ze kunnen ook langzamer dan c gaan'], { type: 'energie', b: 0.99 }],
    ['Een elektron beweegt naast een stroomdraad mee met de elektronen in de draad. In het stelsel van het elektron is v = 0, dus geen lorentzkracht. Toch wordt het elektron aangetrokken. Waarom?', 'In zijn stelsel is het positieve rooster gekrompen: de draad is positief geladen', ['De zwaartekracht trekt het naar de draad', 'De lorentzkracht werkt toch, want v is niet nul', 'Het magneetveld is in elk stelsel even groot'], { type: 'draad', stelsel: 'elektron' }]]);
  return { tag: 'massa, licht en magnetisme', ask: v, big: 'Kies het goede antwoord.', steps: [{ t: 'choice', kern: true, titel: 'Kies', hint: 'E = γ·m·c² met γ → oneindig als v → c. En: een bewegend voorwerp krimpt, ook een rij ladingen.', ...opties(goed, af), uitw: goed + '.' }],
    scene: { ...sc, stil: true }, naScene: sc, res: kaal(goed).split(':')[0] };
}

const S_ = t => t.replace(/_([a-z]+)/g, '<sub>$1</sub>');
export const LEGUIT = Object.fromEntries(Object.entries({
  r1Inhalen: ['Elke waarnemer meet posities vanaf zijn eigen plek: zijn eigen referentiestelsel.', 'Galileitransformatie: x\' = x − u·t en t\' = t.'],
  r1Absoluut: ['Er bestaat geen absolute snelheid: met constante snelheid merk je niets.', 'Een versnelling voel je wel: versnelling is absoluut.'],
  r1Bal: ['Klassiek tel je snelheden op (galilei).', 'Voor licht werkt dat niet.'],
  r2Geluid: ['Een geluidsgolf gaat met een vaste snelheid door de lucht.', 'Wie door de lucht beweegt, meet vóór en achter een verschillende snelheid.'],
  r2Licht: ['Licht krijgt geen snelheid mee van de bron, en ook de waarnemer meet steeds c.', 'Licht gedraagt zich dus niet als kogels en ook niet als een golf in een medium.'],
  r2Postulaat: ['Postulaat 1: het relativiteitsbeginsel. Postulaat 2: de lichtsnelheid is voor elke waarnemer gelijk.', 'De ether is niet meer nodig.'],
  r3Gamma: ['γ = 1/√(1 − v²/c²).', 'Bij kleine snelheden is γ bijna 1; dichtbij c wordt γ heel groot.'],
  r3Beta: ['Omgekeerd: v/c = √(1 − 1/γ²).'],
  r3Klein: ['Bij gewone snelheden is γ − 1 heel klein: γ ≈ 1 + v²/(2c²).', 'Toch merkbaar: gps-satellieten moeten ermee rekening houden.'],
  r3Kleiner: ['γ is altijd minstens 1.', 'Voor v > c bestaat γ niet: niets met massa gaat sneller dan het licht.'],
  r4Tijdrek: ['Een bewegende klok zie je langzamer lopen: Δt\' = γ·Δt.', 'De astronaut zelf merkt niets: hij meet zijn eigen tijd.'],
  r4Krimp: ['Een bewegend voorwerp is korter in de bewegingsrichting: L\' = L/γ.', 'Loodrecht op de beweging verandert er niets.'],
  r4Muon: ['Zonder tijdrek zou bijna geen muon de grond halen.', 'Voor de aarde leven de muonen γ keer zo lang. Voor het muon is de atmosfeer γ keer zo dun. Beide geven hetzelfde antwoord.'],
  r4Tompkins: ['Lengtekrimp: L\' = L/γ, dus γ = L/L\'.', 'Voor een merkbaar effect moet je met een flink deel van c bewegen.'],
  r5Lorentz: ['De lorentztransformatie vertaalt plaats én tijd van het ene stelsel naar het andere.', 'Bij kleine β wordt dat weer de galileitransformatie.'],
  r5Gelijk: ['Twee gebeurtenissen die voor A gelijktijdig zijn, zijn dat voor B niet.', 'In het diagram: lijnen met gelijke t\' lopen evenwijdig aan de gekantelde x\'-as.'],
  r5Assen: ['De t\'-as is de baan van B zelf. De x\'-as kantelt over dezelfde hoek.', 'Zo blijft de lichtlijn voor beide waarnemers de bissectrice: dezelfde c.'],
  r6Massa: ['m\' = γ·m: hoe sneller, hoe moeilijker nog sneller.', 'Daardoor kom je nooit boven c.'],
  r6Ek: ['E = γ·m·c² is de totale energie, m·c² de rustenergie.', 'E_k = (γ − 1)·m·c². Bij kleine snelheid wordt dat weer ½mv².'],
  r6Licht: ['Een deeltje met massa kan c niet bereiken; deeltjes met snelheid c hebben rustmassa nul.', 'Wat de ene waarnemer magnetisch noemt, is voor een andere waarnemer elektrisch.']
}).map(([k, v]) => [k, v.map(S_)]));

export const LEVELS = [
  { id: 1, title: 'Klassiek relatief', ex: 'x\' = x − u·t', desc: 'Het relativiteitsbeginsel, snelheden optellen en de galileitransformatie.', gens: [r1Inhalen, r1Inhalen, r1Absoluut, r1Bal] },
  { id: 2, title: 'De lichtsnelheid', ex: 'c is voor iedereen gelijk', desc: 'Kogels, geluid en licht; Michelson en Morley; de postulaten van Einstein.', gens: [r2Geluid, r2Licht, r2Licht, r2Postulaat] },
  { id: 3, title: 'De gammafactor', ex: 'γ = 1/√(1 − v²/c²)', desc: 'γ uitrekenen, v uit γ, en γ bij kleine snelheden.', gens: [r3Gamma, r3Gamma, r3Beta, r3Klein, r3Kleiner] },
  { id: 4, title: 'Tijdrek en lengtekrimp', ex: 'Δt\' = γ·Δt · L\' = L/γ', desc: 'Bewegende klokken en meetlatten, muonen door de atmosfeer.', gens: [r4Tijdrek, r4Krimp, r4Muon, r4Tompkins] },
  { id: 5, title: 'Ruimtetijd', ex: 't\' = γ(t − β·x)', desc: 'Ruimtetijddiagrammen, gelijktijdigheid en de lorentztransformatie.', gens: [r5Lorentz, r5Lorentz, r5Gelijk, r5Assen] },
  { id: 6, title: 'Massa, energie en licht', ex: 'E<sub>k</sub> = (γ − 1)·m·c²', desc: 'Relativistische massa en energie, licht en magnetisme, afgewisseld met vragen uit de andere onderdelen.', gens: [r6Massa, r6Ek, r6Licht], mix: true }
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
