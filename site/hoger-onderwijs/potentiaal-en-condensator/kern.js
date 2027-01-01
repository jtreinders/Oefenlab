/* Potentiaal en condensatoren – rekenmodel en opgaven (hbo/wo). Geen DOM; getest in bronnen/tests/elektromagnetisme.test.mjs. */
import {EPS0, KE, vanaf, leerpad, komma, min, kies, keuze, getal} from '../elektromagnetisme.js';
export {vanaf, komma};
export const NIVEAUS = [{id: 'ho', naam: 'hbo/wo'}];
export {leesGetal, puntAanwijzing, kloptStap} from '../elektromagnetisme.js';
const k = min;

/* ---------- natuurkunde (SI) ---------- */
/** Potentiaal (V) van puntladingen: [[q, r], …]. */
export const potentiaal = L => L.reduce((s, [q, r]) => s + KE * q / r, 0);
/** Plaatcondensator: capaciteit (F). */
export const plaatC = (A, d, er = 1) => EPS0 * er * A / d;
/** Coaxkabel: capaciteit per meter (F/m); a = straal van de kern, b = binnenstraal van de mantel. */
export const coaxC = (a, b, er = 1) => 2 * Math.PI * EPS0 * er / Math.log(b / a);
export const coaxV = (U, a, b, r) => r <= a ? U : r >= b ? 0 : U * Math.log(b / r) / Math.log(b / a);
export const coaxE = (U, a, b, r) => r <= a || r >= b ? 0 : U / (r * Math.log(b / a));
export const serie = (...C) => 1 / C.reduce((s, c) => s + 1 / c, 0), parallel = (...C) => C.reduce((s, c) => s + c, 0);
/** Spanning en lading per condensator: 'serie', 'parallel' of 'gemengd' (C1 in serie met C2 en C3 parallel). */
export function netwerk(soort, [a, b, c], U) {
  if (soort === 'parallel') return {C: parallel(a, b, c), U: [U, U, U], Q: [a * U, b * U, c * U]};
  const C = soort === 'serie' ? serie(a, b, c) : serie(a, b + c), Q = C * U; if (soort === 'serie') return {C, U: [Q / a, Q / b, Q / c], Q: [Q, Q, Q]};
  const U2 = Q / (b + c); return {C, U: [Q / a, U2, U2], Q: [Q, b * U2, c * U2]};
}
export const energie = (C, U) => C * U * U / 2;
/** Profielen van de potentiaal langs een lijn: V in volt, x in cm. E = −dV/dx in V/cm. */
export const PROFIEL = {
  platen: {naam: 'twee platen', xm: 10, V: x => x < 2 ? 100 : x > 8 ? 0 : 100 * (8 - x) / 6, E: x => x > 2 && x < 8 ? 100 / 6 : 0},
  bol: {naam: 'metalen bol', xm: 10, V: x => x < 3 ? 100 : 300 / x, E: x => x < 3 ? 0 : 300 / x ** 2},
  heuvel: {naam: 'een heuvel', xm: 10, V: x => 100 * Math.exp(-((x - 5) ** 2) / 4), E: x => 50 * (x - 5) * Math.exp(-((x - 5) ** 2) / 4)}
};

/* ---------- leerpad ---------- */
const LEVELS = [
  {id: 'potentiaal', titel: 'Potentiaal van ladingen', ex: 'V = k·q/r', desc: 'Tel potentialen op. Dat zijn gewone getallen met een teken.'},
  {id: 'arbeid', titel: 'Arbeid en spanning', ex: 'W = q·ΔV', desc: 'Hoeveel energie kost het om een lading te verplaatsen?'},
  {id: 'helling', titel: 'Van potentiaal naar veld', ex: 'E = −dV/dx', desc: 'Bepaal het veld uit de helling van de potentiaal.'},
  {id: 'capaciteit', titel: 'Capaciteit', ex: 'C = ε₀·εᵣ·A/d', desc: 'Reken aan een plaatcondensator.'},
  {id: 'schakelen', titel: 'Serie en parallel', ex: 'C_v = C_1 + C_2', desc: 'Bereken de vervangingscapaciteit, de lading en de spanning.'},
  {id: 'energie', titel: 'Energie en diëlektricum', ex: 'E = ½·C·U²', desc: 'Wat verandert er als je de platen verschuift of iets ertussen stopt?'}
];
const MAKERS = {
  potentiaal(r) {
    const q1 = kies([2, 3, 4, 5, 6, 8], r), q2 = kies([-8, -6, -5, -3, -2, 2, 4], r), a = kies([5, 6, 8, 10, 12], r), b = kies([4, 5, 10, 15], r), V1 = potentiaal([[q1 * 1e-9, a / 100]]), V2 = potentiaal([[q2 * 1e-9, b / 100]]), V = V1 + V2;
    if (Math.abs(V) < 25) return MAKERS.potentiaal(r);
    return {tag: 'potentialen optellen', prompt: `Punt P ligt op ${a} cm van een lading van ${k(q1)} nC en op ${b} cm van een lading van ${k(q2)} nC. Bereken de potentiaal in P. Ver weg is V = 0.`, beeld: {scene: 'twee', q1, q2, a, b}, samen: `V = ${k(V1)} ${V2 < 0 ? '−' : '+'} ${k(Math.abs(V2))} = ${k(V)} V.`, stappen: [
      getal('Bereken de potentiaal van de eerste lading in V.', V1, 'V', 'V = k·q/r, met k = 8,99·10⁹ N·m²/C² en r in m.', {}, [[V1 * 100 / a, 'Deel door r, niet door r².'], [V1 / 100, 'Reken cm om naar m.']]),
      getal('Bereken de potentiaal van de tweede lading in V.', V2, 'V', 'Neem het teken van de lading mee.', {}, [[-V2, 'Let op het teken van de lading.']]),
      getal('Bereken de totale potentiaal in V.', V, 'V', 'Potentiaal heeft geen richting. Tel de getallen op, met hun teken.', {klaar: true}, [[Math.hypot(V1, V2), 'Pythagoras is voor vectoren. Potentiaal is een gewoon getal.'], [Math.abs(V1) + Math.abs(V2), 'Let op de tekens.']])]};
  },
  arbeid(r) {
    const q = kies([2, 3, 5, -2, -4], r), VA = kies([0, 50, 100, 200], r), VB = kies([150, 250, 300, 400], r), W = q * (VB - VA) * 1e-3, omhoog = W > 0;
    return {tag: 'arbeid', prompt: `Je verplaatst een lading van ${k(q)} nC rustig van A (V = ${VA} V) naar B (V = ${VB} V). Hoeveel arbeid moet jij verrichten?`, beeld: {scene: 'route', dicht: true}, samen: `W = q·ΔV = ${k(q)}·10⁻⁹·${VB - VA} = ${k(W)} µJ. ${omhoog ? 'Jij moet duwen.' : 'Het veld trekt. Jij moet juist tegenhouden.'}`, stappen: [
      getal('Hoe groot is ΔV in V?', VB - VA, 'V', 'ΔV = V(B) − V(A), eindpunt min beginpunt.', {}, VA ? [[VB, 'Trek de potentiaal van A eraf.']] : []),
      getal('Bereken de arbeid in µJ. Gebruik een minteken als het veld jou helpt.', W, 'µJ', 'W = q·ΔV. 1 nC · 1 V = 10⁻⁹ J = 0,001 µJ.', {}, [[-W, 'Let op het teken van de lading.'], [W * 1000, 'Dat is in nJ.']]),
      keuze('Je neemt een langere weg van A naar B. Wat gebeurt er met de arbeid?', 'die blijft gelijk', ['die wordt groter', 'die wordt kleiner'], r, {hint: 'De arbeid hangt alleen af van het begin en het eind.', toon: {dicht: false}})]};
  },
  helling(r) {
    if (r() < .5) { const U = kies([12, 24, 60, 100, 240, 400], r), d = kies([2, 3, 4, 5, 8], r), E = U / d; return {tag: 'homogeen veld', prompt: `Tussen twee platen daalt de potentiaal gelijkmatig van ${U} V naar 0 V over een afstand van ${d} mm. Bereken het veld.`, beeld: {scene: 'helling', soort: 'platen', dicht: true}, samen: `E = −ΔV/Δx = ${U}/${d}·10⁻³ = ${k(E)} kV/m, van hoge naar lage potentiaal.`, stappen: [
      getal('Bereken de veldsterkte in kV/m.', E, 'kV/m', 'E = ΔV/Δx. 1 V/mm is 1 kV/m.', {}, [[E * 1000, 'Dat is in V/m.'], [U * d, 'Deel door de afstand.']]), keuze('Welke kant wijst het veld op?', 'naar de lage potentiaal', ['naar de hoge potentiaal', 'evenwijdig aan de platen'], r, {hint: 'Denk aan het minteken in E = −dV/dx. Een positieve lading gaat bergafwaarts.', toon: {dicht: false}})]}; }
    const a = kies([2, 3, 4, 5, 6], r), b = kies([10, 15, 20, 30], r), x = kies([1, 2, 3], r), E = -(2 * a * x - b); if (!E) return MAKERS.helling(r);
    return {tag: 'differentiëren', prompt: `Langs de x-as geldt V(x) = ${a}·x² − ${b}·x + 50, met V in volt en x in meter. Bereken het veld op x = ${x} m.`, beeld: {scene: 'kromme', a, b, x, dicht: true}, samen: `E = −dV/dx = −(${2 * a}·x − ${b}) = ${k(E)} V/m.`, stappen: [
      getal(`Bereken dV/dx op x = ${x} m, in V/m.`, -E, 'V/m', `De afgeleide van ${a}·x² − ${b}·x + 50 is ${2 * a}·x − ${b}.`, {}, [[a * x - b, 'De afgeleide van x² is 2·x.'], [a * x * x - b * x + 50, 'Dat is V zelf, niet de helling.']]),
      getal('Hoe groot is E langs de x-as, in V/m? Neem het teken mee.', E, 'V/m', 'E = −dV/dx', {}, [[-E, 'Vergeet het minteken niet.']]),
      keuze('Welke kant wijst het veld op?', E > 0 ? 'naar rechts, langs +x' : 'naar links, langs −x', ['naar rechts, langs +x', 'naar links, langs −x'], r, {hint: 'Een positieve E wijst langs +x.', toon: {dicht: false}})]};
  },
  capaciteit(r) {
    const A = kies([20, 50, 80, 100, 200, 400], r), d = kies([.1, .2, .5, 1, 2], r), er = kies([1, 1, 2.2, 3.5, 5, 7], r), U = kies([5, 9, 12, 24, 50, 100], r), C = plaatC(A / 1e4, d / 1000, er) * 1e12, Q = C * U / 1000;
    return {tag: 'plaatcondensator', prompt: `Twee platen van ${A} cm² staan ${k(d)} mm uit elkaar. ${er === 1 ? 'Ertussen zit lucht (εᵣ = 1).' : `Ertussen zit een stof met εᵣ = ${k(er)}.`} De spanning is ${U} V.`, beeld: {scene: 'plaat', A: 100, d: 2, er, U: 12, dicht: true}, samen: `C = ε₀·εᵣ·A/d = ${k(C)} pF en Q = C·U = ${k(Q)} nC.`, stappen: [
      getal('Bereken de capaciteit in pF.', C, 'pF', 'C = ε₀·εᵣ·A/d, met ε₀ = 8,854·10⁻¹² F/m. 1 cm² = 10⁻⁴ m², 1 pF = 10⁻¹² F.', {}, [[C * 100, '1 cm² is 10⁻⁴ m², niet 10⁻² m².'], [C / 1000, 'Reken mm om naar m.'], ...(er > 1 ? [[C / er, 'Vergeet εᵣ niet.']] : [])]),
      getal('Bereken de lading op een plaat in nC.', Q, 'nC', 'Q = C·U. 1 pF · 1 V = 1 pC = 0,001 nC.', {dicht: false}, [[Q * 1000, 'Dat is in pC.'], [C / U, 'Vermenigvuldig C met U.']])]};
  },
  schakelen(r) {
    const soort = kies(['serie', 'parallel', 'gemengd'], r), C = [kies([2, 3, 4, 6], r), kies([2, 3, 6, 8], r), kies([1, 4, 6, 12], r)], U = kies([6, 12, 24], r), N = netwerk(soort, C, U), Qt = N.C * U, b = {scene: 'netwerk', soort, C, U, dicht: true}, t = C.map((c, i) => `C_${i + 1} = ${c} µF`).join(', ');
    const tekst = {serie: 'Drie condensatoren staan in serie', parallel: 'Drie condensatoren staan parallel', gemengd: 'C_1 staat in serie met C_2 en C_3, die samen parallel staan'}[soort];
    return {tag: soort, prompt: `${tekst}: ${t}. De bron geeft ${U} V.`, beeld: b, samen: `C_v = ${k(N.C)} µF. De bron levert Q = ${k(Qt)} µC. Over C_1 staat ${k(N.U[0])} V.`, stappen: [
      getal('Bereken de vervangingscapaciteit in µF.', N.C, 'µF', soort === 'serie' ? '1/C_v = 1/C_1 + 1/C_2 + 1/C_3. Draai het antwoord aan het eind om.' : soort === 'parallel' ? 'Parallel tel je de capaciteiten op.' : 'Tel eerst C_2 en C_3 op. Zet de uitkomst dan in serie met C_1.', {}, [[1 / N.C, 'Draai de breuk nog om.'], [parallel(...C), 'Optellen geldt alleen bij parallel.'], [serie(...C), 'Kijk nog eens goed welke condensatoren parallel staan.']]),
      getal('Hoeveel lading levert de bron, in µC?', Qt, 'µC', 'Q = C_v·U', {}, [[N.C / U, 'Vermenigvuldig met de spanning.']]),
      getal('Hoe groot is de spanning over C_1, in V?', N.U[0], 'V', soort === 'parallel' ? 'Parallel staat over elke condensator de hele bronspanning.' : 'In serie is de lading op C_1 gelijk aan de lading die de bron levert. Gebruik U = Q/C.', {dicht: false}, [[U / 3, 'De spanning verdeelt zich niet gelijk, maar omgekeerd evenredig met C.'], ...(soort === 'parallel' ? [] : [[U, 'Dat is de bronspanning.']])])]};
  },
  energie(r) {
    if (r() < .45) { const C = kies([10, 47, 100, 220, 470], r), U = kies([5, 12, 24, 50, 300], r), E = energie(C * 1e-6, U) * 1000; return {tag: 'energie', prompt: `Een condensator van ${C} µF is geladen tot ${U} V. Hoeveel energie zit erin?`, beeld: {scene: 'laden', stil: true, dicht: true}, samen: `E = ½·C·U² = ${k(E)} mJ.`, stappen: [
      getal('Bereken de energie in mJ.', E, 'mJ', 'E = ½·C·U². 1 µF = 10⁻⁶ F.', {dicht: false}, [[E * 2, 'Vergeet de factor ½ niet. Tijdens het laden stijgt de spanning van 0 tot U.'], [C * U / 2000, 'De spanning staat in het kwadraat.'], [E / 1000, 'Dat is in J.']]), keuze('Je verdubbelt de spanning. Wat gebeurt er met de energie?', 'die wordt vier keer zo groot', ['die wordt twee keer zo groot', 'die blijft gelijk', 'die wordt acht keer zo groot'], r, {hint: 'Kijk naar het kwadraat in de formule.'})]}; }
    const aan = r() < .5, [doe, fc] = kies([['Je trekt de platen twee keer zo ver uit elkaar.', .5], ['Je schuift een stof met εᵣ = 3 tussen de platen.', 3], ['Je schuift een stof met εᵣ = 2 tussen de platen.', 2], ['Je duwt de platen twee keer zo dicht bij elkaar.', 2]], r), w = x => x === 1 ? 'blijft gelijk' : x > 1 ? `wordt ${x} keer zo groot` : `wordt ${Math.round(1 / x)} keer zo klein`, fE = aan ? fc : 1 / fc, alle = ['blijft gelijk', 'wordt 2 keer zo groot', 'wordt 2 keer zo klein', 'wordt 3 keer zo groot', 'wordt 3 keer zo klein'];
    const drie = goed => [goed, 'blijft gelijk', w(fc), w(1 / fc), w(4)];
    return {tag: aan ? 'bron aangesloten' : 'bron los', prompt: `Een condensator met lucht is geladen. De bron ${aan ? 'blijft aangesloten' : 'is losgekoppeld'}. ${doe}`, beeld: {scene: 'plaat', A: 100, d: 2, er: 1, U: 12, accu: aan, dicht: true}, samen: `C ${w(fc)}. ${aan ? 'U blijft gelijk' : 'Q blijft gelijk'}, dus de energie ${w(fE)}.`, stappen: [
      keuze('Wat gebeurt er met de capaciteit?', w(fc), drie(w(fc)), r, {hint: 'C = ε₀·εᵣ·A/d'}),
      keuze('Welke grootheid blijft gelijk?', aan ? 'de spanning U' : 'de lading Q', ['de spanning U', 'de lading Q', 'de energie'], r, {hint: aan ? 'De bron houdt de spanning vast.' : 'De lading kan nergens heen.'}),
      keuze('Wat gebeurt er met de energie in de condensator?', w(fE), drie(w(fE)), r, {hint: aan ? 'U is gelijk. Gebruik E = ½·C·U².' : 'Q is gelijk. Gebruik E = Q²/(2·C).'})]};
  }
};
export const {levelsVoor, maakVraag} = leerpad(LEVELS, MAKERS);
