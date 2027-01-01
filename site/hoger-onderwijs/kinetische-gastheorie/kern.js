/* Kinetische gastheorie – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/thermodynamica.test.mjs. SI-eenheden, tenzij anders vermeld. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}];
export const vanaf = () => true;
const k = komma;

/* ---------- natuurkunde ---------- */
export const R = 8.314462618, KB = 1.380649e-23, NA = 6.02214076e23;
/** M in g/mol, f = vrijheidsgraden bij kamertemperatuur, d = kinetische diameter in nm. */
export const GAS = {
  He: {n: 'helium', s: 'He', M: 4.003, f: 3, d: .26, c: '#9cc2ea'}, H2: {n: 'waterstof', s: 'H₂', M: 2.016, f: 5, d: .289, c: '#f4f4f0'}, Ne: {n: 'neon', s: 'Ne', M: 20.18, f: 3, d: .275, c: '#f0a27c'},
  N2: {n: 'stikstof', s: 'N₂', M: 28.01, f: 5, d: .364, c: '#4d8fe0'}, O2: {n: 'zuurstof', s: 'O₂', M: 32, f: 5, d: .346, c: '#ef6a6a'}, Ar: {n: 'argon', s: 'Ar', M: 39.95, f: 3, d: .34, c: '#b9c2cf'}, Xe: {n: 'xenon', s: 'Xe', M: 131.3, f: 3, d: .396, c: '#a77ce0'}
};
const mol = g => GAS[g].M / 1000;
export const vrms = (g, T) => Math.sqrt(3 * R * T / mol(g)), vgem = (g, T) => Math.sqrt(8 * R * T / Math.PI / mol(g)), vtop = (g, T) => Math.sqrt(2 * R * T / mol(g));
/** Maxwell-Boltzmannverdeling: kansdichtheid in s/m, en het deel met een snelheid onder v. */
export const dichtheid = (g, T, v) => { const a = mol(g) / (2 * R * T); return 4 * Math.PI * (a / Math.PI) ** 1.5 * v * v * Math.exp(-a * v * v); };
export function onder(g, T, v) { const n = 400, d = v / n; let s = 0; for (let i = 0; i <= n; i++) s += dichtheid(g, T, i * d) * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); return s * d / 3; }
/** Snelheid van deeltje nummer i van n: de kwantielen van de verdeling. */
export function snelheden(g, T, n) { const vp = vtop(g, T), uit = []; let v = 0, s = 0; const d = vp / 200; for (let i = 0; i < n; i++) { const doel = (i + .5) / n; while (s < doel && v < 6 * vp) { s += dichtheid(g, T, v + d / 2) * d; v += d; } uit.push(v); } return uit; }
/** Druk uit botsingen: N deeltjes met massa m (kg) en wortel-gemiddelde-kwadraatsnelheid v in volume V. */
export const druk = (N, m, v, V) => N * m * v * v / (3 * V);
export const Cv = f => f / 2 * R, Cp = f => (f / 2 + 1) * R, gamma = f => (f + 2) / f;
/** Gemiddelde vrije weglengte in m; d in nm, p in Pa. */
export const weglengte = (d, T, p) => KB * T / (Math.SQRT2 * Math.PI * (d * 1e-9) ** 2 * p);

/* ---------- opgaven ---------- */
export const LEVELS = [
  {id: 'druk', titel: 'Van botsing naar druk', ex: 'p·V = ⅓·N·m·v²', desc: 'Bereken de druk uit de snelheid van de deeltjes.'},
  {id: 'snelheid', titel: 'Temperatuur en snelheid', ex: 'v_rms = √(3·R·T/M)', desc: 'Hoe snel gaan de moleculen?'},
  {id: 'verdeling', titel: 'De snelheidsverdeling', ex: 'v_top < v_gem < v_rms', desc: 'Lees de kromme van Maxwell en Boltzmann.'},
  {id: 'vrijheid', titel: 'Vrijheidsgraden en warmtecapaciteit', ex: 'C_V = ½·f·R', desc: 'Waar blijft de warmte?'},
  {id: 'weg', titel: 'Gemiddelde vrije weglengte', ex: 'λ = k·T/(√2·π·d²·p)', desc: 'Hoe ver komt een molecuul tot de volgende botsing?'}
];
export const levelsVoor = () => LEVELS;
const MAKERS = {
  druk(nv, r) {
    const g = kies(['He', 'N2', 'O2', 'Ar'], r), G = GAS[g], n = kies([.5, 1, 2, 3], r), V = kies([10, 20, 25, 40], r), T = kies([250, 300, 350, 400], r), v = Math.round(vrms(g, T)), m = n * mol(g), p = m * v * v / (3 * V / 1000);
    return {tag: 'druk', prompt: `In een vat van ${V} L zit ${k(n)} mol ${G.n}. De molaire massa is ${k(G.M)} g/mol. De snelheid v_rms is ${v} m/s.`, beeld: {scene: 'vat', gas: g, T, V, dicht: true}, samen: `N·m = ${k(m * 1000)} g. p = ⅓·N·m·v_rms²/V = ${k(p / 1000)} kPa.`, stappen: [
      getal('Hoe groot is de totale massa van het gas, in g?', m * 1000, 'g', 'N·m is de massa van alle moleculen samen: n·M.', {}, [[G.M / n, 'Vermenigvuldig met het aantal mol.']]),
      getal('Bereken de druk in kPa.', p / 1000, 'kPa', 'p = ⅓·N·m·v_rms²/V, met de massa in kg en het volume in m³.', {dicht: false}, [[3 * p / 1000, 'Vergeet ⅓ niet.'], [p, 'Dat is in Pa. De vraag is in kPa.'], [p / v / 1000, 'Kwadrateer de snelheid.'], [p / 1e6, 'Reken L om naar m³ en g naar kg.']], {tol: .03}),
      keuze('Je halveert het volume. De temperatuur blijft gelijk. Waarom verdubbelt de druk?', 'Er botsen per seconde twee keer zoveel moleculen op elke vierkante meter.', ['De moleculen botsen twee keer zo hard.', 'De moleculen gaan twee keer zo snel.'], r, {hint: 'Bij dezelfde temperatuur verandert de snelheid niet.', toon: {klaar: true}})]};
  },
  snelheid(nv, r) {
    if (r() < .5) { const g = kies(Object.keys(GAS), r), G = GAS[g], T = kies([200, 300, 400, 500, 600], r), E = 1.5 * KB * T * 1e21, v = vrms(g, T), q = kies([2, 4], r); return {tag: 'snelheid uit T', prompt: `${G.n[0].toUpperCase() + G.n.slice(1)} heeft een temperatuur van ${T} K. M = ${k(G.M)} g/mol, k = 1,381·10⁻²³ J/K en R = 8,314 J/(mol·K).`, beeld: {scene: 'vat', gas: g, T, V: 20, dicht: true}, samen: `³⁄₂·k·T = ${k(E)}·10⁻²¹ J. v_rms = √(3·R·T/M) = ${k(v)} m/s.`, stappen: [
      getal('Bereken de gemiddelde translatie-energie van één molecuul, in 10⁻²¹ J.', E, '× 10⁻²¹ J', 'E = ³⁄₂·k·T. Vul alleen het getal voor 10⁻²¹ in.', {}, [[E / 3, 'Er zijn drie richtingen: 3 keer ½·k·T.'], [E * 2 / 3, 'Vermenigvuldig met ³⁄₂.']]),
      getal('Bereken v_rms in m/s.', v, 'm/s', 'v_rms = √(3·R·T/M), met M in kg/mol.', {dicht: false, klaar: true}, [[v / Math.sqrt(1000), 'Reken g/mol om naar kg/mol.'], [v / Math.sqrt(3), 'Vergeet de 3 niet.'], [v * v, 'Trek nog de wortel.']]),
      keuze(`De absolute temperatuur wordt ${q} keer zo hoog. Wat gebeurt er met v_rms?`, `${q === 4 ? '2' : '√2'} keer zo groot`, [`${q} keer zo groot`, 'blijft gelijk', `${q * q} keer zo groot`], r, {hint: 'De temperatuur staat onder de wortel.'})]}; }
    const [a, b] = kies([['He', 'Ne'], ['H2', 'O2'], ['He', 'Ar'], ['N2', 'Xe'], ['H2', 'N2'], ['He', 'Xe']], r), A = GAS[a], B = GAS[b], T = kies([280, 300, 350], r), vb = vrms(b, T), u = Math.sqrt(B.M / A.M);
    return {tag: 'twee gassen', prompt: `Een mengsel van ${A.n} (${k(A.M)} g/mol) en ${B.n} (${k(B.M)} g/mol) heeft één temperatuur. Voor ${B.n} is v_rms ${k(vb)} m/s.`, beeld: {scene: 'vat', gas: a, tweede: b, T, V: 20, dicht: true}, samen: `v_rms van ${A.n} is √(${k(B.M)}/${k(A.M)}) = ${k(u)} keer zo groot: ${k(u * vb)} m/s.`, stappen: [
      keuze('Welk gas heeft de grootste gemiddelde translatie-energie per molecuul?', 'Die is voor beide gassen gelijk.', [`${A.n}`, `${B.n}`], r, {hint: 'E = ³⁄₂·k·T. Daarin staat geen massa.'}),
      getal(`Bereken v_rms van ${A.n} in m/s.`, u * vb, 'm/s', '½·m·v² is gelijk. De snelheid is dus evenredig met 1/√M.', {dicht: false, klaar: true}, [[u * u * vb, 'Trek de wortel uit de verhouding van de massa’s.'], [vb / u, 'Het lichte gas is sneller.']])]};
  },
  verdeling(nv, r) {
    const g = kies(['N2', 'O2', 'Ar', 'Ne'], r), G = GAS[g], T = kies([200, 300, 400, 500], r), vp = vtop(g, T), vr = vrms(g, T), warm = T * 2, om = r() < .5;
    if (r() < .5) { const z = kies([['He', 'Ne'], ['N2', 'Xe'], ['He', 'N2']], r), [l, h] = om ? z : [z[1], z[0]]; return {tag: 'kromme herkennen', prompt: `Twee gassen hebben dezelfde temperatuur van ${T} K: ${GAS[z[0]].n} en ${GAS[z[1]].n}. De krommen heten A (oranje) en B (blauw, gestippeld).`, beeld: {scene: 'verdeling', gas: l, T, tweede: {gas: h, T}, dicht: true}, samen: `Het lichte gas, ${GAS[z[0]].n}, heeft de brede en lage kromme. De oppervlakte onder beide krommen is 1.`, stappen: [
      keuze(`Welke kromme hoort bij ${GAS[z[0]].n}?`, om ? 'A' : 'B', [om ? 'B' : 'A'], r, {hint: 'Lichte moleculen zijn gemiddeld sneller.', toon: {namen: true}}),
      keuze('Waarom is de kromme van het lichte gas lager?', 'De oppervlakte onder elke kromme is 1, en deze kromme is breder.', ['Er zijn minder moleculen van het lichte gas.', 'De lichte moleculen hebben minder energie.'], r, {hint: 'De oppervlakte is de kans op een willekeurige snelheid.'}),
      getal(`Bereken de meest voorkomende snelheid van ${GAS[z[1]].n} in m/s. M = ${k(GAS[z[1]].M)} g/mol.`, vtop(z[1], T), 'm/s', 'v_top = √(2·R·T/M), met M in kg/mol.', {dicht: false, klaar: true}, [[vrms(z[1], T), 'Dat is v_rms. Bij de top hoort 2 in plaats van 3.']])]}; }
    return {tag: 'drie snelheden', prompt: `De kromme geldt voor ${G.n} bij ${T} K. M = ${k(G.M)} g/mol.`, beeld: {scene: 'verdeling', gas: g, T, dicht: true}, samen: `v_top = ${k(vp)} m/s en v_rms = ${k(vr)} m/s. Bij ${warm} K is alles √2 keer zo groot.`, stappen: [
      getal('Bereken de meest voorkomende snelheid in m/s.', vp, 'm/s', 'De top ligt bij v_top = √(2·R·T/M).', {merk: ['top']}, [[vr, 'Dat is v_rms. Bij de top hoort 2 in plaats van 3.'], [vp / Math.sqrt(1000), 'Reken g/mol om naar kg/mol.']]),
      keuze('Waar ligt de gemiddelde snelheid?', 'rechts van de top', ['precies bij de top', 'links van de top'], r, {hint: 'De kromme heeft een lange staart naar rechts.', toon: {merk: ['top', 'gem', 'rms']}}),
      getal(`Hoe groot wordt v_top bij ${warm} K, in m/s?`, vp * Math.SQRT2, 'm/s', 'v_top is evenredig met √T.', {dicht: false, tweede: {gas: g, T: warm}, namen: true, klaar: true}, [[2 * vp, 'De snelheid is evenredig met de wortel van T.']])]};
  },
  vrijheid(nv, r) {
    const g = kies(['He', 'Ne', 'Ar', 'N2', 'O2'], r), G = GAS[g], n = kies([.5, 1, 2, 4], r), dT = kies([10, 20, 50, 80], r), cv = Cv(G.f), QV = n * cv * dT, Qp = n * Cp(G.f) * dT, tw = G.f === 5;
    return {tag: 'warmtecapaciteit', prompt: `Je verwarmt ${k(n)} mol ${G.n} (${G.s}) van 300 K tot ${300 + dT} K. R = 8,314 J/(mol·K).`, beeld: {scene: 'vrij', soort: tw ? 2 : 1, T: 300, dicht: true}, samen: `f = ${G.f}. C_V = ${k(cv)} J/(mol·K). Bij constant volume ${k(QV)} J, bij constante druk ${k(Qp)} J.`, stappen: [
      keuze('Hoeveel vrijheidsgraden tellen mee bij kamertemperatuur?', String(G.f), ['3', '5', '6', '7'], r, {hint: tw ? 'Drie richtingen om te bewegen en twee assen om te draaien. Trillen doet nog niet mee.' : 'Eén los atoom kan alleen bewegen: in drie richtingen.', toon: {dicht: false}}),
      getal('Hoeveel warmte is nodig bij constant volume, in J?', QV, 'J', 'Q = n·C_V·ΔT, met C_V = ½·f·R.', {}, [[2 * QV, 'Elke vrijheidsgraad telt voor ½·R.'], [Qp, 'Dat is bij constante druk.']]),
      getal('Hoeveel warmte is nodig bij constante druk, in J?', Qp, 'J', 'Het gas duwt nu ook een zuiger weg: C_p = C_V + R.', {klaar: true}, [[QV, 'Bij constante druk is er extra warmte nodig voor de arbeid.']])]};
  },
  weg(nv, r) {
    const g = kies(['N2', 'O2', 'Ar', 'He', 'Xe'], r), G = GAS[g], T = kies([280, 300, 350, 400], r), P = kies([['1,0·10⁵', 1e5], ['5,0·10⁴', 5e4], ['2,0·10⁵', 2e5]], r), l = weglengte(G.d, T, P[1]) * 1e9, v = vgem(g, T), z = v / l, q = kies([2, 10], r);
    return {tag: 'vrije weglengte', prompt: `${G.n[0].toUpperCase() + G.n.slice(1)} heeft een temperatuur van ${T} K en een druk van ${P[0]} Pa. De diameter van een molecuul is ${k(G.d)} nm. k = 1,381·10⁻²³ J/K.`, beeld: {scene: 'weg', gas: g, T, p: P[1] / 1e5, dicht: true}, samen: `λ = ${k(l)} nm. Dat is ${k(l / G.d)} keer de diameter. Er zijn ${k(z)}·10⁹ botsingen per seconde.`, stappen: [
      getal('Bereken de gemiddelde vrije weglengte in nm.', l, 'nm', 'λ = k·T/(√2·π·d²·p), met d in m.', {dicht: false}, [[l * Math.SQRT2, 'Vergeet √2 niet. De andere moleculen bewegen ook.'], [l * 4, 'Gebruik de hele diameter d, niet de straal.'], [l / 4, 'Gebruik de diameter zoals gegeven.']], {tol: .03}),
      getal(`De gemiddelde snelheid is ${k(v)} m/s. Hoeveel botsingen zijn er per seconde, in 10⁹?`, z, '× 10⁹', 'z = v_gem/λ. Vul alleen het getal voor 10⁹ in.', {klaar: true}, [[l / v, 'Deel de snelheid door de weglengte.']], {tol: .04}),
      keuze(`Je maakt de druk ${q} keer zo klein. De temperatuur blijft gelijk. Wat gebeurt er met λ?`, `${q} keer zo groot`, [`${q} keer zo klein`, 'blijft gelijk', `${q * q} keer zo groot`], r, {hint: 'Bij een lagere druk zitten de moleculen verder uit elkaar.'})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
