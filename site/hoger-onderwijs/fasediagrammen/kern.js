/* Fasediagrammen – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/thermodynamica.test.mjs. SI-eenheden: K, Pa, J, mol, tenzij anders vermeld.
   Grenslijnen: water volgens IAPWS (dampdruk Wagner en Pruss 1992; sublimatie en smelten R14-08), CO₂ volgens Span en Wagner (1996). */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}];
export const vanaf = () => true;
const k = komma, mn = x => komma(x).replace('-', '−');

/* ---------- natuurkunde ---------- */
export const R = 8.314462618, ATM = 101325, L_DAMP = 40650, L_SMELT = 6010;
const WATER = {
  n: 'water', Tt: 273.16, pt: 611.657, Tc: 647.096, pc: 22.064e6, M: 18.015,
  damp: T => { const t = 1 - T / 647.096; return 22.064e6 * Math.exp(647.096 / T * (-7.85951783 * t + 1.84408259 * t ** 1.5 - 11.7866497 * t ** 3 + 22.6807411 * t ** 3.5 - 15.9618719 * t ** 4 + 1.80122502 * t ** 7.5)); },
  sub: T => { const q = T / 273.16; return 611.657 * Math.exp((-21.2144006 * q ** .00333333333 + 27.3203819 * q ** 1.20666667 - 6.1059813 * q ** 1.70333333) / q); },
  smelt: T => { const q = T / 273.16; return 611.657 * (1 + 1195393.37 * (1 - q ** 3) + 80818.3159 * (1 - q ** 25.75) + 3338.2686 * (1 - q ** 103.75)); }   // geldt tot ongeveer 209 MPa (251 K); daarboven andere soorten ijs
};
const CO2 = {
  n: 'koolstofdioxide', Tt: 216.592, pt: 517950, Tc: 304.1282, pc: 7.3773e6, M: 44.01,
  damp: T => { const t = 1 - T / 304.1282; return 7.3773e6 * Math.exp(304.1282 / T * (-7.0602087 * t + 1.9391218 * t ** 1.5 - 1.6463597 * t ** 2 - 3.2995634 * t ** 4)); },
  sub: T => { const t = 1 - T / 216.592; return 517950 * Math.exp(216.592 / T * (-14.740846 * t + 2.4327015 * t ** 1.9 - 5.3061778 * t ** 2.9)); },
  smelt: T => { const q = T / 216.592 - 1; return 517950 * (1 + 1955.539 * q + 2055.4593 * q * q); }
};
export const STOF = {water: WATER, co2: CO2};
/** Fase bij T en p: 'vast', 'vloeibaar', 'gas' of 'superkritisch'. */
export function fase(stof, T, p) {
  const S = STOF[stof]; if (T >= S.Tc && p >= S.pc) return 'superkritisch';
  if (T < S.Tt) { if (p < S.sub(T)) return 'gas'; return stof === 'water' && T > 251.165 && p > S.smelt(T) ? 'vloeibaar' : 'vast'; }
  if (stof === 'co2' && p > S.smelt(T)) return 'vast';
  return T < S.Tc && p > S.damp(T) ? 'vloeibaar' : 'gas';
}
/** Kookpunt (of sublimatiepunt) bij druk p, door te halveren. */
export function overgang(stof, p) { const S = STOF[stof], fn = p < S.pt ? S.sub : S.damp; let a = p < S.pt ? 130 : S.Tt, b = p < S.pt ? S.Tt : S.Tc; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (fn(m) < p) a = m; else b = m; } return (a + b) / 2; }
/** Clausius-Clapeyron met constante L (J/mol). */
export const dampCC = (L, T1, p1, T2) => p1 * Math.exp(-L / R * (1 / T2 - 1 / T1));
export const kookCC = (L, T1, p1, p2) => 1 / (1 / T1 - R / L * Math.log(p2 / p1));
/** Vanderwaals: a in Pa·m⁶/mol², b in m³/mol uit Tc en pc. */
export const VDW = {co2: {n: 'koolstofdioxide', a: .364, b: 4.267e-5}, n2: {n: 'stikstof', a: .137, b: 3.87e-5}, h2o: {n: 'waterdamp', a: .5536, b: 3.049e-5}, he: {n: 'helium', a: .00346, b: 2.38e-5}};
export const pvdw = (g, V, T, n = 1) => n * R * T / (V - n * g.b) - g.a * n * n / V / V;
/** Gereduceerde vanderwaalsvergelijking en de evenwichtsdruk met gelijke oppervlakten (Maxwell), voor t < 1. */
export const pred = (v, t) => 8 * t / (3 * v - 1) - 3 / (v * v);
export function maxwell(t) {
  const wortels = p => { const fn = v => pred(v, t) - p, uit = []; let v = .36; while (v < 60 && uit.length < 3) { const d = v < 3 ? .004 : .03; if (fn(v) * fn(v + d) <= 0) { let a = v, b = v + d; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (fn(a) * fn(m) <= 0) b = m; else a = m; } uit.push((a + b) / 2); } v += d; } return uit; };
  const F = v => 8 * t / 3 * Math.log(3 * v - 1) + 3 / v;
  /* De druk ligt tussen het minimum (of 0) en het maximum van de golvende isotherm. */
  let lo = 1e9, hi = 0, daal = true, vorig = pred(.36, t); for (let v = .364; v < 40; v += .004) { const p = pred(v, t); if (daal && p > vorig) { lo = vorig; daal = false; } if (!daal && p < vorig) { hi = vorig; break; } vorig = p; }
  lo = Math.max(lo, 1e-4); for (let i = 0; i < 40; i++) { const p = (lo + hi) / 2, w = wortels(p); if (w.length < 3) { hi = p; continue; } if (F(w[2]) - F(w[0]) - p * (w[2] - w[0]) > 0) lo = p; else hi = p; }
  const p = (lo + hi) / 2, w = wortels(p); return {p, vl: w[0], vg: w.at(-1)};
}
/** Molaire Gibbsenergie (J/mol) van water ten opzichte van vloeibaar water bij 273,15 K; enthalpieën en S constant genomen. */
export const G = {S: {vast: 41, vloeibaar: 63, gas: 63 + L_DAMP / 373.15},
  vast: T => -G.S.vast * (T - 273.15), vloeibaar: T => -G.S.vloeibaar * (T - 273.15), gas: (T, p = ATM) => G.vloeibaar(T) + L_DAMP * (1 - T / 373.15) + R * T * Math.log(p / ATM)};
/** Benzeen-tolueen: dampdruk in kPa (Antoine, T in °C) en de ideale oplossing van Raoult. x = molfractie benzeen. */
const antoine = (A, B, C) => T => 10 ** (A - B / (C + T)) * .1333224;
export const PB = antoine(6.90565, 1211.033, 220.79), PT = antoine(6.95464, 1344.8, 219.482);
export const vloei = (T, p = 101.325) => (p - PT(T)) / (PB(T) - PT(T)), damp = (T, p = 101.325) => vloei(T, p) * PB(T) / p;
export function kookmengsel(x, p = 101.325) { let a = 20, b = 150; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (x * PB(m) + (1 - x) * PT(m) < p) a = m; else b = m; } return (a + b) / 2; }
export function dauwpunt(y, p = 101.325) { let a = 20, b = 150; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (1 / (y / PB(m) + (1 - y) / PT(m)) < p) a = m; else b = m; } return (a + b) / 2; }

/* ---------- opgaven ---------- */
export const LEVELS = [
  {id: 'lezen', titel: 'Een fasediagram lezen', ex: 'vast, vloeibaar of gas?', desc: 'Zoek de fase bij een druk en een temperatuur.'},
  {id: 'dampdruk', titel: 'Dampdruk en kookpunt', ex: 'ln(p₂/p₁) = −L/R·(1/T₂ − 1/T₁)', desc: 'Reken met Clausius en Clapeyron.'},
  {id: 'gibbs', titel: 'Gibbsenergie en evenwicht', ex: 'ΔG = ΔH − T·ΔS', desc: 'Welke fase wint?'},
  {id: 'waals', titel: 'Vanderwaals en het kritieke punt', ex: '(p + a·n²/V²)·(V − n·b) = n·R·T', desc: 'Reken aan een gas dat niet ideaal is.'},
  {id: 'vrijheid', titel: 'De faseregel van Gibbs', ex: 'F = C − P + 2', desc: 'Hoeveel grootheden mag je zelf kiezen?'},
  {id: 'mengsel', titel: 'Een mengsel dat kookt', ex: 'p = x₁·p₁* + x₂·p₂*', desc: 'Lees het kookdiagram en gebruik de hefboomregel.'}
];
export const levelsVoor = () => LEVELS;
const DRUK = [['1,0 kPa', 1e3], ['10 kPa', 1e4], ['100 kPa', 1e5], ['1,0 MPa', 1e6], ['10 MPa', 1e7], ['200 Pa', 200]];
const MAKERS = {
  lezen(nv, r) {
    let s, T, P, fs; do { s = kies(['water', 'co2'], r); T = s === 'water' ? kies([220, 250, 290, 330, 360, 400, 450, 550, 680], r) : kies([150, 180, 200, 230, 250, 280, 295, 320, 340], r); P = kies(DRUK, r); fs = fase(s, T, P[1]); } while (s === 'water' && T < 273 && P[1] >= 1e7);
    const S = STOF[s], onder = P[1] < S.pt, boven = P[1] > S.pc;
    return {tag: S.n, prompt: `Bekijk het fasediagram van ${S.n}. De temperatuur is ${T} K en de druk ${P[0]}. De drukschaal is logaritmisch: elke lijn is een factor 10.`, beeld: {scene: 'fase', stof: s, T, p: P[1], dicht: true}, samen: `Bij ${T} K en ${P[0]} is ${S.n} ${fs}. Het tripelpunt ligt bij ${k(S.Tt)} K en ${s === 'water' ? '612 Pa' : '518 kPa'}.`, stappen: [
      keuze(`In welke toestand is ${S.n} hier?`, fs, ['vast', 'vloeibaar', 'gas', 'superkritisch'], r, {hint: 'Zoek het punt en kijk in welk gebied het ligt.', toon: {dicht: false}}),
      keuze('Je verwarmt de stof vanuit de vaste toestand bij deze druk. Wat gebeurt er?', onder ? 'De stof sublimeert.' : boven ? 'De stof smelt en wordt geleidelijk superkritisch.' : 'De stof smelt en kookt daarna.', ['De stof sublimeert.', 'De stof smelt en kookt daarna.', 'De stof smelt en wordt geleidelijk superkritisch.'], r, {hint: 'Trek een horizontale lijn. Ligt die onder het tripelpunt, ertussen of boven het kritieke punt?', toon: {pad: true, klaar: true}})]};
  },
  dampdruk(nv, r) {
    if (r() < .5) { const [waar, p] = kies([['op 2000 m hoogte', 79.5], ['op de Mont Blanc', 55], ['op de Mount Everest', 33.7], ['in een snelkookpan', 180], ['in een vacuümketel', 20]], r), T = kookCC(L_DAMP, 373.15, 101.3, p); return {tag: 'kookpunt', prompt: `De druk ${waar} is ${k(p)} kPa. Water kookt bij 101,3 kPa bij 373 K. L = 40,7 kJ/mol en R = 8,314 J/(mol·K).`, beeld: {scene: 'damp', p, dicht: true}, samen: `1/T₂ = 1/373 − R/L·ln(${k(p)}/101,3). T₂ = ${k(T)} K = ${k(T - 273.15)} °C.`, stappen: [
      keuze('Is het kookpunt hoger of lager dan 100 °C?', p < 101 ? 'lager' : 'hoger', [p < 101 ? 'hoger' : 'lager', 'gelijk'], r, {hint: 'Water kookt als de dampdruk gelijk is aan de druk van de omgeving.'}),
      getal('Bereken het kookpunt in °C.', T - 273.15, '°C', 'Schrijf 1/T₂ = 1/T₁ − (R/L)·ln(p₂/p₁). Reken daarna om naar °C.', {dicht: false, klaar: true}, [[T, 'Dat is in K. De vraag is in °C.'], [1 / (1 / 373.15 + R / L_DAMP * Math.log(p / 101.3)) - 273.15, 'Controleer het minteken.']], {tol: .015})]}; }
    const [naam, L, Tk] = kies([['ethanol', 38600, 351.4], ['water', L_DAMP, 373.15], ['benzeen', 30700, 353.2], ['aceton', 29100, 329.2]], r), T = kies([293, 298, 303, 313], r), p = dampCC(L, Tk, 101.3, T); return {tag: 'dampdruk', prompt: `${naam[0].toUpperCase() + naam.slice(1)} kookt bij 101,3 kPa bij ${k(Tk)} K. De verdampingswarmte is ${k(L / 1000)} kJ/mol. R = 8,314 J/(mol·K).`, beeld: {scene: 'dampstof', L, Tk, T, naam, dicht: true}, samen: `ln(p/101,3) = ${mn(Math.log(p / 101.3))}. De dampdruk bij ${T} K is ${k(p)} kPa.`, stappen: [
      getal(`Bereken ln(p/101,3) bij ${T} K. Let op het teken.`, Math.log(p / 101.3), '', 'ln(p₂/p₁) = −(L/R)·(1/T₂ − 1/T₁), met L in J/mol.', {}, [[-Math.log(p / 101.3), 'Bij een lagere temperatuur is de dampdruk lager. De logaritme is dan negatief.'], [Math.log(p / 101.3) / 1000, 'Reken kJ om naar J.']], {tol: .03}),
      getal('Bereken de dampdruk in kPa.', p, 'kPa', 'p = 101,3·e^(…)', {dicht: false, klaar: true}, [], {tol: .05})]};
  },
  gibbs(nv, r) {
    if (r() < .5) { const [naam, H, Sm, wat] = kies([['water', 6010, 22, 'smelten'], ['ethanol', 38600, 110, 'verdampen'], ['benzeen', 9870, 35.4, 'smelten'], ['ammoniak', 23350, 97.4, 'verdampen'], ['kwik', 2290, 9.77, 'smelten']], r), T = H / Sm, d = kies([-20, -10, 10, 20], r), Tx = Math.round(T + d), dG = H - Tx * Sm; return {tag: 'ΔG = ΔH − T·ΔS', prompt: `Voor het ${wat} van ${naam} bij 1 atm is ΔH = ${k(H / 1000)} kJ/mol en ΔS = ${k(Sm)} J/(mol·K).`, beeld: {scene: 'gibbs', T: 300, p: ATM, dicht: true, alg: {H, S: Sm, T: Tx, wat}}, samen: `T = ΔH/ΔS = ${k(T)} K. Bij ${Tx} K is ΔG = ${mn(dG)} J/mol.`, stappen: [
      getal('Bij welke temperatuur zijn de twee fasen in evenwicht, in K?', T, 'K', 'In evenwicht is ΔG = 0, dus T = ΔH/ΔS.', {}, [[T / 1000, 'Reken kJ om naar J.']]),
      getal(`Bereken ΔG bij ${Tx} K in J/mol. Let op het teken.`, dG, 'J/mol', 'ΔG = ΔH − T·ΔS, met ΔH in J/mol.', {dicht: false}, [[-dG, 'Controleer het teken.']], {tol: .12}),
      keuze(`Gaat het ${wat} bij ${Tx} K vanzelf?`, dG < 0 ? 'Ja, ΔG is negatief.' : 'Nee, ΔG is positief.', [dG < 0 ? 'Nee, ΔG is negatief.' : 'Ja, ΔG is positief.', 'Alleen als je roert.'], r, {hint: 'Bij constante T en p daalt G vanzelf.', toon: {klaar: true}})]}; }
    const T = kies([240, 255, 300, 340, 400, 430], r), w = T < 273 ? 'vast' : T < 373 ? 'vloeibaar' : 'gas'; return {tag: 'laagste lijn', prompt: `De lijnen A, B en C zijn de Gibbsenergie per mol van ijs, water en waterdamp bij 1 atm. De temperatuur is ${T} K.`, beeld: {scene: 'gibbs', T, p: ATM, dicht: true, letters: true}, samen: `De helling is −S. Damp heeft de grootste entropie en dus de steilste lijn. Bij ${T} K ligt ${w === 'gas' ? 'damp' : w === 'vast' ? 'ijs' : 'water'} het laagst.`, stappen: [
      keuze('Welke lijn hoort bij waterdamp?', 'C', ['A', 'B'], r, {hint: 'De helling van de lijn is −S. Welke fase heeft de grootste entropie?', toon: {letters: false}}),
      keuze(`Welke fase is stabiel bij ${T} K?`, w === 'gas' ? 'damp' : w === 'vast' ? 'ijs' : 'water', ['ijs', 'water', 'damp'], r, {hint: 'De fase met de laagste Gibbsenergie wint.', toon: {dicht: false}}),
      keuze('Je verlaagt de druk. Welke lijn verschuift het meest?', 'die van damp, naar beneden', ['die van damp, naar boven', 'die van water, naar beneden', 'die van ijs, naar boven'], r, {hint: 'De verschuiving is V·dp. Damp heeft verreweg het grootste volume.', toon: {p2: .2 * ATM, klaar: true}})]};
  },
  waals(nv, r) {
    const g = VDW[kies(['co2', 'n2', 'h2o'], r)], a = g.a * 1000, b = g.b * 1000;
    if (r() < .6) { const T = g === VDW.h2o ? 600 : kies([300, 320, 350], r), V = kies([.5, 1, 2], r), id = R * T / V, p = pvdw(g, V / 1000, T) / 1000; return {tag: 'echt gas', prompt: `1 mol ${g.n} zit in ${k(V)} L bij ${T} K. a = ${k(a)} kPa·L²/mol² en b = ${k(b)} L/mol. R = 8,314 kPa·L/(mol·K).`, beeld: {scene: 'echt', V, T, g, dicht: true}, samen: `Ideaal: ${k(id)} kPa. Vanderwaals: ${k(p)} kPa. Dat is ${k(100 * p / id)} % van de ideale druk.`, stappen: [
      getal('Bereken de druk volgens de ideale gaswet, in kPa.', id, 'kPa', 'p = n·R·T/V', {}, []),
      getal('Bereken de druk volgens Van der Waals, in kPa.', p, 'kPa', 'p = n·R·T/(V − n·b) − a·n²/V²', {dicht: false}, [[id - a / V / V, 'Trek b af van het volume.'], [R * T / (V - b), 'Trek nog a/V² af.'], [R * T / (V - b) + a / V / V, 'De aantrekking maakt de druk kleiner.']], {tol: .015}),
      keuze(p < id ? 'Waarom is de echte druk hier lager?' : 'Waarom is de echte druk hier hoger?', p < id ? 'De moleculen trekken elkaar aan.' : 'De moleculen nemen zelf ruimte in.', ['De moleculen trekken elkaar aan.', 'De moleculen nemen zelf ruimte in.', 'De moleculen gaan sneller.'], r, {hint: p < id ? 'De term met a is hier belangrijker dan b.' : 'De term met b is hier belangrijker dan a.', toon: {klaar: true}})]}; }
    const Tc = 8 * g.a / (27 * R * g.b), pc = g.a / (27 * g.b * g.b) / 1000; return {tag: 'kritiek punt', prompt: `Voor ${g.n} is a = ${k(a)} kPa·L²/mol² en b = ${k(b)} L/mol. R = 8,314 kPa·L/(mol·K).`, beeld: {scene: 'waals', t: 1.1, v: 3, dicht: true}, samen: `T_c = ${k(Tc)} K en p_c = ${k(pc / 1000)} MPa.`, stappen: [
      getal('Bereken de kritieke temperatuur in K.', Tc, 'K', 'T_c = 8·a/(27·R·b)', {}, [[g.a / (R * g.b), 'Vermenigvuldig met 8/27.']]),
      getal('Bereken de kritieke druk in MPa.', pc / 1000, 'MPa', 'p_c = a/(27·b²). De uitkomst is in kPa.', {dicht: false, t: 1, klaar: true}, [[pc, 'Dat is in kPa.']], {tol: .03}),
      keuze('Wat zie je als je dit gas ruim boven de kritieke temperatuur samenperst?', 'Het wordt steeds dichter, zonder druppels.', ['Er ontstaan druppels en daarna vloeistof.', 'Het wordt meteen vast.'], r, {hint: 'Boven T_c heeft de isotherm geen vlak stuk.'})]};
  },
  vrijheid(nv, r) {
    const [wat, C, P, b] = kies([['Water in evenwicht met waterdamp', 1, 2, {scene: 'fase', stof: 'water', T: 400, p: WATER.damp(400)}], ['IJs, water en waterdamp samen in evenwicht', 1, 3, {scene: 'fase', stof: 'water', T: 273.16, p: 611.657}], ['Alleen gasvormige koolstofdioxide', 1, 1, {scene: 'fase', stof: 'co2', T: 300, p: 1e5}], ['Een vloeibaar mengsel van benzeen en tolueen met de damp erboven', 2, 2, {scene: 'mengsel', x: .5, T: 95}], ['Een mengsel van benzeen en tolueen, alleen damp', 2, 1, {scene: 'mengsel', x: .5, T: 108}], ['Droogijs in evenwicht met koolstofdioxidegas', 1, 2, {scene: 'fase', stof: 'co2', T: 194.7, p: 101325}]], r), F = C - P + 2;
    return {tag: 'F = C − P + 2', prompt: `${wat}. Hoeveel intensieve grootheden (zoals T, p en samenstelling) mag je vrij kiezen?`, beeld: {...b, dicht: true}, samen: `C = ${C}, P = ${P}, dus F = ${C} − ${P} + 2 = ${F}.`, stappen: [
      getal('Hoeveel componenten (C) zijn er?', C, '', 'Tel de verschillende stoffen.', {}, [], {tol: 0}), getal('Hoeveel fasen (P) zijn er?', P, '', 'Een mengsel van gassen is één fase. Een goed gemengde vloeistof ook.', {}, [], {tol: 0}), getal('Hoeveel vrijheidsgraden (F) blijven er over?', F, '', 'F = C − P + 2', {dicht: false}, [], {tol: 0}),
      keuze('Wat betekent dat?', ['niets te kiezen: een punt', 'kies er één, de rest ligt vast: een lijn', 'kies er twee: een vlak', 'kies er drie'][F], ['niets te kiezen: een punt', 'kies er één, de rest ligt vast: een lijn', 'kies er twee: een vlak', 'kies er drie'], r, {hint: 'Nul vrijheden is een punt, één is een lijn, twee is een vlak.', toon: {klaar: true}})]};
  },
  mengsel(nv, r) {
    const T = kies([85, 90, 95, 100, 105], r), x = vloei(T), y = damp(T);
    if (r() < .5) { const X = kies([.2, .3, .4, .5, .6, .7], r), t = kies([85, 90, 95, 100], r), b = PB(t), w = PT(t), p = X * b + (1 - X) * w; return {tag: 'wet van Raoult', prompt: `Een vloeistof is een mengsel van benzeen (molfractie ${k(X)}) en tolueen. Bij ${t} °C is de dampdruk van zuiver benzeen ${k(b)} kPa en van zuiver tolueen ${k(w)} kPa.`, beeld: {scene: 'mengsel', x: X, T: t, los: true, dicht: true}, samen: `p = ${k(X * b)} + ${k((1 - X) * w)} = ${k(p)} kPa. In de damp is y = ${k(X * b / p)}.`, stappen: [
      getal('Bereken de partiële druk van benzeen in kPa.', X * b, 'kPa', 'Raoult: p₁ = x₁·p₁*', {}, [[(1 - X) * b, 'Gebruik de molfractie van benzeen.']]),
      getal('Bereken de totale dampdruk in kPa.', p, 'kPa', 'Tel de partiële druk van tolueen erbij op.', {}, [[b + w, 'Vermenigvuldig elke dampdruk met de molfractie.']]),
      getal('Bereken de molfractie benzeen in de damp.', X * b / p, '', 'y₁ = p₁/p', {dicht: false, klaar: true}, [[X, 'De damp bevat meer van de vluchtige stof.']], {tol: .03})]}; }
    const z = Math.round((x + (y - x) * kies([.3, .5, .6], r)) * 100) / 100, d = (z - x) / (y - x); return {tag: 'hefboomregel', prompt: `Een mengsel met molfractie benzeen ${k(z)} is ${T} °C bij 1 atm. De vloeistof heeft dan x = ${k(x)} en de damp y = ${k(y)}.`, beeld: {scene: 'mengsel', x: z, T, dicht: true}, samen: `Deel damp = (${k(z)} − ${k(x)})/(${k(y)} − ${k(x)}) = ${k(d)}.`, stappen: [
      keuze('Waarom bevat de damp meer benzeen dan de vloeistof?', 'Benzeen is vluchtiger: de dampdruk is hoger.', ['Benzeen is zwaarder.', 'Tolueen lost niet op.'], r, {hint: 'Vergelijk de kookpunten: benzeen 80 °C, tolueen 111 °C.', toon: {dicht: false}}),
      getal('Welk deel van de stof (in mol) is damp?', d, '', 'Hefboomregel: deel damp = (z − x)/(y − x)', {klaar: true}, [[1 - d, 'Dat is het deel vloeistof.']], {tol: .06})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
