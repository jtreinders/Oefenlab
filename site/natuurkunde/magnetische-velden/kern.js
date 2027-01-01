/* Magnetische velden en inductie – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/magnetische-velden.test.mjs.
   Assen: x naar rechts, y omhoog, z naar je toe. teken z = 1: het papier uit (punt), −1: het papier in (kruis). */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'de sterkte van een veld, een deeltje dat afbuigt, magnetische flux en rekenen met inductie'}];
export const vanaf = (nv, min) => nv === 'vwo' || min !== 'vwo';
const TAU = 2 * Math.PI, k = komma;

/* ---------- natuurkunde ---------- */
export const MU0 = 4e-7 * Math.PI, QE = 1.602e-19, DEELTJE = {elektron: {q: -1, m: 9.109e-31}, proton: {q: 1, m: 1.673e-27}};
/** Veld (T) van een lange rechte draad en in een lange spoel. */
export const Bdraad = (I, r) => MU0 * I / (TAU * r);
export const Bspoel = (N, I, L) => MU0 * N * I / L;
/** Richting van het veld in (x, y) rond een draad in de oorsprong met stroom z·. */
export const richtingDraad = (z, x, y) => { const r = Math.hypot(x, y); return [-z * y / r, z * x / r]; };
/** Veld (willekeurige eenheid) van draden: [{x, y, z}]. */
export function veldDraden(D, x, y) { let X = 0, Y = 0; for (const d of D) { const a = x - d.x, b = y - d.y, r2 = a * a + b * b + 1e-6; X -= d.z * b / r2; Y += d.z * a / r2; } return [X, Y]; }
/** Richting van de lorentzkracht: (stroom of q·v) × B, met B = z. */
export const lorentz = ([x, y], z) => [y * z + 0, -x * z + 0];
export const straal = (m, v, B, q = QE) => m * v / (B * q);
/** Flux (Wb) door één winding; hoek in graden tussen de normaal en het veld. */
export const flux = (B, A, hoek = 0) => B * A * Math.cos(hoek * Math.PI / 180);
/** Magneet die heen en weer gaat voor een spoel: afstand (cm), flux per winding (mWb) en inductiespanning (mV) op tijd t. */
export const magneet = (t, {f = .4, N = 200} = {}) => {
  const x = z => 7 - 7 * Math.cos(TAU * f * z), F = z => .1 / (1 + (x(z) / 4) ** 2) ** 1.5, h = 1e-4;
  return {x: x(t), F: F(t), U: -N * (F(t + h) - F(t - h)) / 2 / h};
};
/** Draaiende spoel: flux en spanning. Hoek 0: de normaal wijst met het veld mee. */
export const dynamo = (t, {f, N, B, A}) => ({hoek: 360 * f * t, F: flux(B, A, 360 * f * t), U: N * B * A * TAU * f * Math.sin(TAU * f * t)});

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Bereken de oppervlakte/, /\|Hoe groot is de verandering van de flux/];
export const LEVELS = [
  {id: 'draad', titel: 'Het veld van een draad', ex: 'rechterhand: duim = stroom', desc: 'Welke kant wijst het magnetische veld op?'},
  {id: 'spoel', titel: 'Het veld van een spoel', ex: 'vingers = stroom, duim = noord', desc: 'Zoek de noordpool en bepaal hoe sterk het veld is.'},
  {id: 'kracht', titel: 'Kracht op een stroomdraad', ex: 'F = B · I · ℓ', desc: 'Bereken de lorentzkracht en bepaal de richting.'},
  {id: 'deeltje', titel: 'Een deeltje in een magnetisch veld', ex: 'r = m·v/(B·q)', desc: 'Welke kant buigt het af? En hoe groot is de cirkel?', min: 'vwo'},
  {id: 'flux', titel: 'Magnetische flux', ex: 'Φ = B · A · cos α', desc: 'Hoeveel veld gaat er door een winding?', min: 'vwo'},
  {id: 'inductie', titel: 'Inductiespanning', ex: 'verandering geeft spanning', desc: 'Wanneer ontstaat er een spanning? En hoe groot is die?'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const KANT = {'1,0': 'naar rechts', '-1,0': 'naar links', '0,1': 'omhoog', '0,-1': 'omlaag'}, naam = ([x, y]) => KANT[[Math.round(x) + 0, Math.round(y) + 0]], ALLE = Object.values(KANT), VIER = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const zin = z => z > 0 ? 'het papier uit' : 'het papier in', plek = ([x, y]) => x > 0 ? 'rechts van' : x < 0 ? 'links van' : y > 0 ? 'boven' : 'onder';
const MAKERS = {
  draad(nv, r) {
    if (nv === 'vwo' && r() < .4) { const I = kies([2, 5, 8, 10, 15, 20], r), cm = kies([1, 2, 4, 5, 8, 10], r), B = Bdraad(I, cm / 100) * 1e6; return {tag: 'sterkte', prompt: `Door een lange rechte draad loopt een stroom van ${I} A. Bereken de magnetische veldsterkte op ${cm} cm van de draad. μ₀ = 1,257·10⁻⁶ H/m.`, beeld: {scene: 'draad', z: 1, P: [1, 0]}, samen: `B = μ₀·I/(2π·r) = ${k(B)} µT.`, stappen: [getal('Bereken de veldsterkte in µT.', B, 'µT', 'B = μ₀·I/(2π·r), met r in meter. 1 µT is 10⁻⁶ T.', {klaar: true}, [[B * TAU, 'Deel nog door 2π.'], [B / 100, 'Reken de afstand om naar meter.'], [B / 1000, 'Dat is in mT.']])]}; }
    const z = kies([1, -1], r), p = kies(VIER, r), g = naam(richtingDraad(z, ...p)), [vr, a] = kies([['Je gaat twee keer zo ver van de draad af.', 'zwakker'], ['Je maakt de stroom twee keer zo groot.', 'sterker'], ['Je gaat dichter naar de draad toe.', 'sterker'], ['Je maakt de stroom kleiner.', 'zwakker']], r);
    return {tag: 'richting', prompt: `Je kijkt recht tegen het uiteinde van een draad. De stroom gaat ${zin(z)}. Punt P ligt ${plek(p)} de draad.`, beeld: {scene: 'draad', z, P: p, dicht: true}, samen: `In P wijst het veld ${g}. Het veld loopt in cirkels ${z > 0 ? 'tegen de klok in' : 'met de klok mee'} rond de draad.`, stappen: [
      keuze('Welke kant wijst het veld in P op?', g, ALLE, r, {hint: `Wijs met je rechterduim ${z > 0 ? 'naar jezelf toe' : 'van je af'}. Je gekromde vingers geven de richting van het veld.`, foutbij: {[naam(p)]: 'Het veld wijst niet van de draad af. Het loopt eromheen.', [naam([-p[0], -p[1]])]: 'Het veld wijst niet naar de draad toe. Het loopt eromheen.'}, toon: {dicht: false}}),
      keuze(`${vr} Hoe wordt het veld in P?`, a, ['sterker', 'zwakker', 'even sterk'], r, {hint: 'Meer stroom geeft meer veld. Verder weg is het veld zwakker.'})]};
  },
  spoel(nv, r) {
    if (nv === 'vwo' && r() < .5) { const N = kies([100, 200, 300, 500, 800], r), I = kies([.5, .8, 1, 1.5, 2, 3], r), cm = kies([10, 15, 20, 25, 40, 50], r), B = Bspoel(N, I, cm / 100) * 1000; return {tag: 'sterkte', prompt: `Een lange spoel van ${cm} cm heeft ${N} windingen. De stroom is ${k(I)} A. Bereken de veldsterkte in de spoel. μ₀ = 1,257·10⁻⁶ H/m.`, beeld: {scene: 'spoel', op: 1}, samen: `B = μ₀·N·I/ℓ = ${k(B)} mT.`, stappen: [getal('Bereken de veldsterkte in mT.', B, 'mT', 'B = μ₀·N·I/ℓ, met ℓ in meter. 1 mT is 10⁻³ T.', {klaar: true}, [[B / 100, 'Reken de lengte om naar meter.'], [B / 1000, 'Dat is in T. Reken om naar mT.'], [B * (cm / 100) ** 2, 'Deel door de lengte.']])]}; }
    const op = kies([1, -1], r), g = op > 0 ? 'links' : 'rechts', [vr, a] = kies([['Je schuift een kern van ijzer in de spoel.', 'sterker'], ['Je maakt de stroom kleiner.', 'zwakker'], ['Je neemt meer windingen op dezelfde lengte.', 'sterker'], ['Je draait de stroomrichting om.', 'even sterk, maar omgekeerd']], r);
    return {tag: 'noordpool', prompt: `Aan de voorkant van een spoel gaat de stroom ${op > 0 ? 'omhoog' : 'omlaag'}. Waar zit de noordpool?`, beeld: {scene: 'spoel', op, dicht: true}, samen: `De noordpool zit ${g}. Daar komen de veldlijnen uit de spoel.`, stappen: [
      keuze('Aan welke kant zit de noordpool?', g, ['links', 'rechts'], r, {hint: 'Leg je rechterhand om de spoel. Je vingers gaan met de stroom mee. Je duim wijst naar de noordpool.', toon: {dicht: false}}),
      keuze(`${vr} Hoe wordt het veld?`, a, ['sterker', 'zwakker', 'even sterk, maar omgekeerd'], r, {hint: 'Meer stroom, meer windingen per meter en een ijzeren kern maken het veld sterker.'})]};
  },
  kracht(nv, r) {
    const z = kies([1, -1], r), i = kies(VIER, r), B = kies([20, 50, 80, 100, 200, 250, 400], r), I = kies([.5, 1, 1.5, 2, 3, 4, 5], r), cm = kies([4, 5, 6, 8, 10, 12, 20], r), F = B * I * cm / 100, g = naam(lorentz(i, z));
    return {tag: 'lorentzkracht', prompt: `Een draad staat loodrecht op een magnetisch veld van ${B} mT. Het veld wijst ${zin(z)}. Over een lengte van ${cm} cm loopt een stroom van ${k(I)} A ${naam(i)}.`, beeld: {scene: 'kracht', z, i, B, I, cm, dicht: true}, samen: `F = B·I·ℓ = ${k(B / 1000)}·${k(I)}·${k(cm / 100)} = ${k(F / 1000)} N = ${k(F)} mN, ${g}.`, stappen: [
      keuze('Welke kant wijst de lorentzkracht op?', g, ALLE, r, {hint: 'Rechterhand: vingers met de stroom mee, buig ze naar de richting van het veld. Je duim geeft de kracht.', foutbij: {[naam(i)]: 'De kracht staat altijd loodrecht op de stroom.', [naam([-i[0], -i[1]])]: 'De kracht staat altijd loodrecht op de stroom.'}, toon: {dicht: false}}),
      getal('Bereken de kracht in mN.', F, 'mN', 'F = B·I·ℓ, met B in T en ℓ in m. 1 mN is 0,001 N.', {klaar: true}, [[F / 1000, 'Dat is in N. De vraag is in mN.'], [F * 100, 'Reken de lengte om naar meter.'], [F * 1000, 'Reken mT om naar T.']])]};
  },
  deeltje(nv, r) {
    const wie = kies(['elektron', 'proton'], r), {q, m} = DEELTJE[wie], z = kies([1, -1], r), e = wie === 'elektron', B = e ? kies([1, 2, 3, 4, 5], r) : kies([50, 80, 100, 150, 200], r), v = e ? kies([5, 8, 10, 15, 20], r) : kies([1, 1.5, 2, 3, 4], r), p = e ? 6 : 5, R = straal(m, v * 10 ** p, B / 1000) * 100, g = naam(lorentz([q, 0], z)), pp = e ? '10⁶' : '10⁵';
    if (R > 7 || R < .7) return MAKERS.deeltje(nv, r);
    return {tag: 'cirkelbaan', prompt: `Een ${wie} (massa ${e ? '9,11·10⁻³¹' : '1,67·10⁻²⁷'} kg) vliegt met ${k(v)}·${pp} m/s naar rechts een magnetisch veld van ${B} mT in. Het veld wijst ${zin(z)}.`, beeld: {scene: 'deeltje', wie, z, B, v: v * 10 ** p, dicht: true}, samen: `Het ${wie} buigt ${g} af. r = m·v/(B·q) = ${k(R)} cm.`, stappen: [
      keuze('Welke kant buigt het deeltje op?', g, ['omhoog', 'omlaag', 'het gaat rechtdoor'], r, {hint: `Bepaal eerst de stroomrichting. ${e ? 'Een elektron is negatief: de stroom is tegengesteld aan de beweging.' : 'Een proton is positief: de stroom gaat met de beweging mee.'}`, toon: {dicht: false}}),
      keuze('Wat gebeurt er met de grootte van de snelheid?', 'die blijft gelijk', ['die wordt groter', 'die wordt kleiner'], r, {hint: 'De kracht staat steeds loodrecht op de snelheid. Hij verricht geen arbeid.'}),
      getal('Bereken de straal van de baan in cm.', R, 'cm', 'B·q·v = m·v²/r, dus r = m·v/(B·q), met q = 1,602·10⁻¹⁹ C.', {klaar: true}, [[R / 100, 'Dat is in meter. De vraag is in cm.'], [R / 1000, 'Reken mT om naar T.'], [R / 100000, 'Reken mT om naar T en het antwoord naar cm.']])]};
  },
  flux(nv, r) {
    const B = kies([20, 50, 80, 100, 200, 500], r), a = kies([4, 5, 8, 10, 12], r), b = kies([5, 6, 10, 15, 20], r), h = kies([0, 30, 45, 60, 0, 90], r), A = a * b / 1e4, F = flux(B / 1000, A, h) * 1e6;
    if (h === 90) return {tag: 'flux', prompt: 'Een winding staat evenwijdig aan het magnetische veld. De hoek tussen de normaal en het veld is 90°.', beeld: {scene: 'flux', hoek: 90}, samen: 'Er gaan geen veldlijnen door de winding. De flux is nul, want cos 90° = 0.', stappen: [keuze('Hoe groot is de flux door de winding?', 'nul', ['maximaal', 'de helft van het maximum'], r, {hint: 'Tel de veldlijnen die door de winding heen gaan.'})]};
    return {tag: 'flux', prompt: `Een rechthoekige winding van ${a} cm bij ${b} cm staat in een veld van ${B} mT. De hoek tussen de normaal en het veld is ${h}°. Bereken de flux.`, beeld: {scene: 'flux', hoek: h}, samen: `Φ = B·A·cos α = ${k(B / 1000)}·${k(A)}·cos ${h}° = ${k(F)} µWb.`, stappen: [
      getal('Bereken de oppervlakte in cm².', a * b, 'cm²', 'lengte · breedte', {}, [[2 * (a + b), 'Dat is de omtrek.']]), getal('Bereken de flux in µWb.', F, 'µWb', 'Φ = B·A·cos α, met A in m². 1 cm² = 10⁻⁴ m². 1 µWb = 10⁻⁶ Wb.', {klaar: true}, [...(h ? [[F / Math.cos(h * Math.PI / 180), 'Vermenigvuldig nog met cos α.'], [F * Math.tan(h * Math.PI / 180), 'Gebruik de cosinus. α is de hoek met de normaal.']] : []), [F * 100, '1 cm² is 10⁻⁴ m², niet 10⁻² m².'], [F / 1000, 'Dat is in mWb.']])]};
  },
  inductie(nv, r) {
    if (nv === 'vwo' && r() < .6) { const N = kies([100, 200, 300, 500, 600], r), F1 = kies([0, 20, 40, 50], r), F2 = kies([80, 100, 150, 200], r), dt = kies([.02, .05, .1, .2, .25], r), U = N * (F2 - F1) * 1e-6 / dt * 1000; return {tag: 'inductiewet', prompt: `De flux door een spoel met ${N} windingen gaat in ${k(dt)} s gelijkmatig van ${F1} µWb naar ${F2} µWb. Bereken de inductiespanning.`, beeld: {scene: 'fluxstap', N, F1, F2, dt, dicht: true}, samen: `U = N·ΔΦ/Δt = ${N}·${F2 - F1}·10⁻⁶/${k(dt)} = ${k(U)} mV.`, stappen: [
      getal('Hoe groot is de verandering van de flux?', F2 - F1, 'µWb', 'ΔΦ = eindwaarde − beginwaarde', {}, F1 ? [[F2, 'Trek de beginwaarde eraf.'], [F2 + F1, 'Neem het verschil.']] : []), getal('Bereken de inductiespanning in mV.', U, 'mV', 'U = N·ΔΦ/Δt, met ΔΦ in Wb. 1 mV is 0,001 V.', {klaar: true, dicht: false}, [[U / N, 'Vermenigvuldig met het aantal windingen.'], [U / 1000, 'Dat is in V. De vraag is in mV.'], [U * dt * dt, 'Deel door de tijd.']])]}; }
    const [vr, g, w] = kies([['Je beweegt een magneet naar een spoel toe.', 'er ontstaat een spanning', 'De flux door de spoel verandert.'], ['Een magneet ligt stil in een spoel.', 'er is geen spanning', 'Er is wel flux, maar die verandert niet.'], ['Je beweegt een spoel naar een stilstaande magneet toe.', 'er ontstaat een spanning', 'De flux door de spoel verandert. Het maakt niet uit wie er beweegt.'], ['Je beweegt een magneet en een spoel samen even snel naar rechts.', 'er is geen spanning', 'De magneet blijft op dezelfde afstand. De flux verandert niet.'], ['Je draait een winding rond in een magnetisch veld.', 'er ontstaat een spanning', 'De hoek verandert, dus de flux ook.']], r), [v2, g2] = kies([['Je beweegt de magneet sneller.', 'groter'], ['Je neemt een spoel met meer windingen.', 'groter'], ['Je beweegt de magneet langzamer.', 'kleiner'], ['Je neemt een zwakkere magneet.', 'kleiner']], r);
    return {tag: 'wanneer', prompt: vr, beeld: {scene: 'magneet', N: 200, f: .4, dicht: true}, samen: `${w} Dus ${g}.`, stappen: [keuze('Wat gebeurt er in de spoel?', g, ['er ontstaat een spanning', 'er is geen spanning'], r, {hint: 'Er ontstaat alleen een inductiespanning als de flux door de spoel verandert.', toon: {dicht: false}}),
      keuze(`Een magneet beweegt naar een spoel toe. ${v2} Hoe wordt de spanning?`, g2, ['groter', 'kleiner', 'gelijk'], r, {hint: 'Een snellere verandering, meer windingen of een sterkere magneet geeft meer spanning.', toon: {klaar: true}})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
