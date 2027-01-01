/* Entropie – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/thermodynamica.test.mjs. SI-eenheden: J, K, kg, mol. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}];
export const vanaf = () => true;
const k = komma, mn = x => komma(x).replace('-', '−');

/* ---------- natuurkunde ---------- */
export const R = 8.314462618, KB = 1.380649e-23, C_WATER = 4180, L_IJS = 334000, L_STOOM = 2257000;
/** Aantal manieren om n van N deeltjes links te leggen. */
export const manieren = (N, n) => { let s = 1; for (let i = 1; i <= n; i++) s = s * (N - n + i) / i; return Math.round(s); };
/** Entropie van opwarmen met constante soortelijke warmte. */
export const dSwarm = (m, c, T1, T2) => m * c * Math.log(T2 / T1);
/** Ideaal gas: n mol, f vrijheidsgraden, van (T1, V1) naar (T2, V2); alleen de verhoudingen tellen. */
export const dSgas = (n, f, qT, qV) => n * R * (f / 2 * Math.log(qT) + Math.log(qV));
/** Twee hoeveelheden van dezelfde stof bij elkaar. */
export const eind = (m1, T1, m2, T2) => (m1 * T1 + m2 * T2) / (m1 + m2);
/** Twee bronnen: warmte Q van heet naar koud, arbeid W eraf. */
export const dSbronnen = (Q, Th, Tk, W = 0) => -Q / Th + (Q - W) / Tk;

/* ---------- opgaven ---------- */
export const LEVELS = [
  {id: 'tellen', titel: 'Mogelijkheden tellen', ex: 'S = k·ln Ω', desc: 'Op hoeveel manieren kan het?'},
  {id: 'bronnen', titel: 'Warmte van heet naar koud', ex: 'ΔS = Q/T', desc: 'Reken de entropie van twee warmtebronnen uit.'},
  {id: 'warm', titel: 'Opwarmen, smelten en mengen', ex: 'ΔS = m·c·ln(T₂/T₁)', desc: 'De temperatuur verandert onderweg.'},
  {id: 'gas', titel: 'Een gas dat uitzet', ex: 'ΔS = n·R·ln(V₂/V₁)', desc: 'Omkeerbaar of in één klap: wat is het verschil?'},
  {id: 'grens', titel: 'Kan deze machine bestaan?', ex: 'ΔS_tot ≥ 0', desc: 'Toets een bewering aan de tweede hoofdwet.'},
  {id: 'verlies', titel: 'Verloren arbeid', ex: 'W_verlies = T₀·ΔS_tot', desc: 'Wat kost een onomkeerbaar proces?'}
];
export const levelsVoor = () => LEVELS;
const MAKERS = {
  tellen(nv, r) {
    if (r() < .6) { const N = kies([4, 5, 6, 8, 10], r), n = kies([0, 1, 2, Math.floor(N / 2)], r), w = manieren(N, n), tot = 2 ** N; return {tag: 'microtoestanden', prompt: `In een vat zitten ${N} verschillende moleculen. Elk molecuul kan links of rechts zitten.`, beeld: {scene: 'vakken', N, n, dicht: true}, samen: `Er zijn 2^${N} = ${tot} mogelijkheden. Daarvan hebben er ${w} precies ${n} links: kans ${k(100 * w / tot)} %.`, stappen: [
      getal('Hoeveel mogelijkheden (microtoestanden) zijn er samen?', tot, '', `Elk molecuul heeft 2 keuzes: 2 × 2 × … , ${N} keer.`, {}, [[2 * N, 'Vermenigvuldig de keuzes: 2ᴺ.'], [N * N, 'Het is 2ᴺ, niet N².']], {tol: 0}),
      getal(`Hoeveel daarvan hebben precies ${n} ${n === 1 ? 'molecuul' : 'moleculen'} links?`, w, '', n ? `Kies ${n} uit ${N}: N!/(n!·(N−n)!)` : 'Alle moleculen zitten dan rechts.', {dicht: false}, [], {tol: 0}),
      getal('Hoe groot is die kans, in %?', 100 * w / tot, '%', 'Deel door het totale aantal mogelijkheden. Elke microtoestand is even waarschijnlijk.', {klaar: true}, [[w / tot, 'Dat is als breuk. Vermenigvuldig met 100.']], {tol: .03})]}; }
    const n = kies([1, 2, .5, 3], r), q = kies([2, 3, 4], r), dS = n * R * Math.log(q); return {tag: 'S = k·ln Ω', prompt: `Het volume van ${k(n)} mol gas wordt ${q} keer zo groot. De temperatuur blijft gelijk. Elk molecuul heeft dan ${q} keer zoveel plekken. R = 8,314 J/(mol·K).`, beeld: {scene: 'vrij', q, n, dicht: true}, samen: `Ω wordt ${q}ᴺ keer zo groot. ΔS = k·N·ln ${q} = n·R·ln ${q} = ${k(dS)} J/K.`, stappen: [
      keuze('Hoeveel keer zo groot wordt het aantal microtoestanden van N moleculen?', `${q}ᴺ`, [`${q}·N`, `N${'²³⁴'[q - 2]}`, `${q}`], r, {hint: `Elk molecuul geeft een factor ${q}. Vermenigvuldig ze.`}),
      getal('Bereken de toename van de entropie in J/K.', dS, 'J/K', `ΔS = k·ln(${q}ᴺ) = N·k·ln ${q}. En N·k = n·R.`, {dicht: false, klaar: true}, [[n * R * q, 'Neem ln van de verhouding.'], [n * R * Math.log10(q), 'Gebruik ln, niet log.']])]};
  },
  bronnen(nv, r) {
    const Th = kies([400, 500, 600, 800], r), Tk = kies([280, 300, 320], r), Q = kies([600, 1200, 2400, 6000], r), a = -Q / Th, b = Q / Tk;
    return {tag: 'warmtestroom', prompt: `Er stroomt ${Q} J warmte van een heet blok van ${Th} K naar een koud blok van ${Tk} K. De blokken zijn zo groot dat hun temperatuur niet verandert.`, beeld: {scene: 'bronnen', Th, Tk, Q, dicht: true}, samen: `ΔS = ${mn(a)} + ${k(b)} = ${k(a + b)} J/K.`, stappen: [
      getal('Bereken ΔS van het hete blok in J/K. Let op het teken.', a, 'J/K', 'ΔS = Q/T. Het hete blok verliest warmte, dus Q is negatief.', {}, [[-a, 'Het hete blok verliest warmte.'], [-b, 'Gebruik de temperatuur van het hete blok.']]),
      getal('Bereken ΔS van het koude blok in J/K.', b, 'J/K', 'Het koude blok krijgt dezelfde warmte bij een lagere temperatuur.', {}, [[-a, 'Gebruik de temperatuur van het koude blok.']]),
      getal('Bereken de totale verandering van de entropie in J/K.', a + b, 'J/K', 'Tel de twee op.', {dicht: false, klaar: true}, [[b - a, 'Het hete blok telt negatief mee.']], {tol: .04}),
      keuze('Kan dezelfde warmte vanzelf van koud naar heet stromen?', 'Nee, dan zou de totale entropie dalen.', ['Ja, de energie blijft behouden.', 'Ja, maar alleen heel langzaam.'], r, {hint: 'Draai beide tekens om en kijk naar het totaal.'})]};
  },
  warm(nv, r) {
    const x = r();
    if (x < .35) { const m = kies([.5, 1, 2], r), t1 = kies([10, 20, 30], r), t2 = kies([60, 80, 100], r), T1 = t1 + 273, T2 = t2 + 273, S = dSwarm(m, C_WATER, T1, T2); return {tag: 'opwarmen', prompt: `Je verwarmt ${k(m)} kg water van ${t1} °C naar ${t2} °C. c = 4180 J/(kg·K).`, beeld: {scene: 'warm', m, T1, T2, dicht: true}, samen: `ΔS = ${k(m)}·4180·ln(${T2}/${T1}) = ${k(S)} J/K.`, stappen: [
      keuze('Waarom mag je niet gewoon Q/T invullen?', 'De temperatuur verandert tijdens het opwarmen.', ['Water is geen gas.', 'De warmte is niet bekend.'], r, {hint: 'ΔS = Q/T geldt alleen bij één vaste temperatuur.'}),
      getal('Bereken de toename van de entropie in J/K.', S, 'J/K', 'ΔS = ∫ m·c/T dT = m·c·ln(T₂/T₁), met T in kelvin.', {dicht: false, klaar: true}, [[m * C_WATER * Math.log(t2 / t1), 'Gebruik kelvin, geen graden Celsius.'], [m * C_WATER * Math.log10(T2 / T1), 'Gebruik ln, niet log.']], {tol: .03})]}; }
    if (x < .6) { const ijs = r() < .5, g = kies([50, 100, 200, 500], r), L = ijs ? L_IJS : L_STOOM, T = ijs ? 273 : 373, Q = g / 1000 * L; return {tag: ijs ? 'smelten' : 'verdampen', prompt: ijs ? `${g} g ijs smelt bij 0 °C. De smeltwarmte is 334 kJ/kg.` : `${g} g water verdampt bij 100 °C en 1 atm. De verdampingswarmte is 2257 kJ/kg.`, beeld: {scene: 'fase', ijs, dicht: true}, samen: `Q = ${k(Q / 1000)} kJ en ΔS = Q/${T} = ${k(Q / T)} J/K.`, stappen: [
      getal('Hoeveel warmte is er nodig, in kJ?', Q / 1000, 'kJ', 'Q = m·L, met m in kg.', {}, [[Q, 'Reken g om naar kg.']]),
      getal('Bereken de toename van de entropie in J/K.', Q / T, 'J/K', 'De temperatuur blijft gelijk, dus ΔS = Q/T. Gebruik kelvin en J.', {dicht: false, klaar: true}, [[Q / T / 1000, 'Dat is in kJ/K.']])]}; }
    const m1 = kies([.5, 1, 2], r), m2 = kies([.5, 1, 2], r), t1 = kies([60, 80, 90], r), t2 = kies([10, 20], r), T1 = t1 + 273, T2 = t2 + 273, T = eind(m1, T1, m2, T2), a = dSwarm(m1, C_WATER, T1, T), b = dSwarm(m2, C_WATER, T2, T); return {tag: 'mengen', prompt: `Je giet ${k(m1)} kg water van ${t1} °C bij ${k(m2)} kg water van ${t2} °C. Er gaat geen warmte verloren. c = 4180 J/(kg·K).`, beeld: {scene: 'mengen', m1, T1, m2, T2, dicht: true}, samen: `T = ${k(T)} K. ΔS = ${mn(a)} + ${k(b)} = ${k(a + b)} J/K.`, stappen: [
      getal('Bereken de eindtemperatuur in °C.', T - 273, '°C', 'Warmte afgestaan = warmte opgenomen.', {}, m1 === m2 ? [] : [[(t1 + t2) / 2, 'De massa’s zijn niet gelijk.']]),
      getal('Bereken ΔS van het warme water in J/K. Let op het teken.', a, 'J/K', 'ΔS = m·c·ln(T_eind/T_begin), met T in kelvin.', {}, [[-a, 'Het warme water koelt af.']], {tol: .03}),
      getal('Bereken ΔS van het koude water in J/K.', b, 'J/K', 'Zelfde formule, met de begintemperatuur van het koude water.', {dicht: false}, [[-a, 'Dat is het warme water.']], {tol: .03}),
      keuze('Wat zegt de som van de twee?', 'Die is positief: het mengen is onomkeerbaar.', ['Die is nul: er gaat geen warmte verloren.', 'Die is negatief: het warme water koelt af.'], r, {hint: 'Vergelijk de twee getallen zonder teken.', toon: {klaar: true}})]};
  },
  gas(nv, r) {
    const n = kies([.5, 1, 2], r), q = kies([2, 3, 4, 5], r), T = kies([280, 300, 350], r), dS = n * R * Math.log(q), Q = T * dS, vrij = r() < .5;
    return {tag: vrij ? 'vrije expansie' : 'isotherm en omkeerbaar', prompt: vrij ? `${k(n)} mol ideaal gas van ${T} K zit in een geïsoleerd vat. Je haalt een tussenwand weg en het gas vult een volume dat ${q} keer zo groot is. R = 8,314 J/(mol·K).` : `${k(n)} mol ideaal gas zet langzaam uit tot een ${q} keer zo groot volume. Een warmtebron houdt de temperatuur op ${T} K. R = 8,314 J/(mol·K).`, beeld: {scene: 'vrij', q, n, zuiger: !vrij, T, dicht: true}, samen: vrij ? `W = 0 en Q = 0. Toch is ΔS = n·R·ln ${q} = ${k(dS)} J/K. Dat is ook de totale toename.` : `Q = W = ${k(Q)} J. ΔS_gas = ${k(dS)} J/K en ΔS_bron = −${k(dS)} J/K. Samen nul.`, stappen: [
      vrij ? keuze('Wat gebeurt er met de temperatuur van het ideale gas?', 'Die blijft gelijk.', ['Die daalt.', 'Die stijgt.'], r, {hint: 'Er is geen warmte en het gas duwt nergens tegen. ΔU = 0.'}) : getal('Hoeveel warmte neemt het gas op, in J?', Q, 'J', 'ΔU = 0, dus Q = W = n·R·T·ln(V₂/V₁).', {}, [[n * R * T * (q - 1), 'De druk daalt onderweg. Gebruik ln.']]),
      getal('Bereken ΔS van het gas in J/K.', dS, 'J/K', vrij ? 'S is een toestandsgrootheid. Reken met een omkeerbare weg: ΔS = n·R·ln(V₂/V₁).' : 'De temperatuur is constant: ΔS = Q/T.', {dicht: false}, [[n * R * Math.log10(q), 'Gebruik ln, niet log.']]),
      vrij ? keuze('Hoeveel verandert de entropie van de omgeving?', '0 J/K', [`−${k(dS)} J/K`, `${k(dS)} J/K`], r, {hint: 'Het vat is geïsoleerd. Er gaat geen warmte in of uit.', toon: {klaar: true}}) : keuze('Hoeveel verandert de entropie van de warmtebron?', `−${k(dS)} J/K`, ['0 J/K', `${k(dS)} J/K`], r, {hint: 'De bron staat dezelfde warmte af bij dezelfde temperatuur.', toon: {klaar: true}})]};
  },
  grens(nv, r) {
    const Th = kies([500, 600, 750, 800], r), Tk = kies([300, 290], r), mx = 1 - Tk / Th, kan = r() < .5, e = Math.round(100 * (kan ? mx - kies([.08, .15, .2], r) : mx + kies([.06, .1, .15], r))) / 100, Q = 1000, W = e * Q, a = -Q / Th, b = (Q - W) / Tk, s = a + b;
    return {tag: 'bewering toetsen', prompt: `Een uitvinder beweert: “Mijn motor neemt ${Q} J op bij ${Th} K, levert ${k(W)} J arbeid en geeft de rest af bij ${Tk} K.”`, beeld: {scene: 'machine', Th, Tk, Q, W, dicht: true}, samen: `ΔS_tot = ${mn(a)} + ${k(b)} = ${mn(s)} J/K. ${kan ? 'Dat is positief, dus het mag.' : 'Dat is negatief, dus het kan niet.'} Het maximum is ${k(mx * Q)} J arbeid.`, stappen: [
      getal('Hoeveel warmte gaat er naar de koude kant, in J?', Q - W, 'J', 'Eerste hoofdwet: Q_k = Q_h − W', {}, [[Q + W, 'Trek de arbeid eraf.']]),
      getal('Bereken de totale verandering van de entropie per ronde, in J/K. Let op het teken.', s, 'J/K', 'ΔS = −Q_h/T_h + Q_k/T_k. De motor zelf is na een ronde weer hetzelfde.', {dicht: false}, [[-s, 'De hete kant verliest warmte en telt negatief.'], [b - a, 'De hete kant telt negatief mee.']], {tol: .05}),
      keuze('Kan deze motor bestaan?', kan ? 'Ja, de totale entropie neemt toe.' : 'Nee, de totale entropie zou dalen.', [kan ? 'Nee, de totale entropie zou dalen.' : 'Ja, de totale entropie neemt toe.', kan ? 'Nee, de energie klopt niet.' : 'Ja, want de energie klopt.'], r, {hint: 'ΔS_tot mag nooit negatief zijn.'}),
      getal('Hoeveel arbeid is er bij deze temperaturen hoogstens mogelijk, in J?', mx * Q, 'J', 'W_max = Q_h·(1 − T_k/T_h)', {klaar: true}, [[Q * Tk / Th, 'Dat is de warmte die minstens naar de koude kant moet.']])]};
  },
  verlies(nv, r) {
    const Th = kies([400, 500, 600, 1000], r), Tm = kies([320, 350, 380], r), T0 = kies([280, 290, 300], r), Q = kies([5, 10, 20, 50], r), a = Q * (1 - T0 / Th), b = Q * (1 - T0 / Tm), S = 1000 * Q * (1 / Tm - 1 / Th);
    return {tag: 'verloren arbeid', prompt: `${Q} kJ warmte stroomt van ${Th} K naar water van ${Tm} K. De omgeving is ${T0} K.`, beeld: {scene: 'verlies', Th, Tm, T0, Q, dicht: true}, samen: `ΔS = ${k(S)} J/K. W_verlies = ${T0}·${k(S)} J = ${k(a - b)} kJ.`, stappen: [
      getal(`Hoeveel arbeid kon een ideale motor uit deze warmte halen bij ${Th} K, in kJ?`, a, 'kJ', 'W = Q·(1 − T₀/T)', {}, [[Q * T0 / Th, 'Dat is de restwarmte.']]),
      getal(`En hoeveel nog bij ${Tm} K, in kJ?`, b, 'kJ', 'Zelfde formule, nu met de lagere temperatuur.', {dicht: false}, [[a, 'Dat is bij de hoge temperatuur.']], {tol: .03}),
      getal('Bereken de toename van de entropie in J/K.', S, 'J/K', 'ΔS = Q/T_laag − Q/T_hoog, met Q in J.', {}, [[S / 1000, 'Dat is in kJ/K.']], {tol: .03}),
      keuze('Wat is het verband?', 'Het verschil in arbeid is T₀·ΔS.', ['Het verschil in arbeid is Q·ΔS.', 'Er is geen verband.'], r, {hint: `Reken uit: ${T0}·ΔS.`, toon: {klaar: true}})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
