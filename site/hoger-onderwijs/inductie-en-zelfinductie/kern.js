/* Inductie en zelfinductie – rekenmodel en opgaven (hbo/wo). Geen DOM; getest in bronnen/tests/elektromagnetisme.test.mjs. */
import {MU0, vanaf, leerpad, komma, min, kies, keuze, getal} from '../elektromagnetisme.js';
export {vanaf, komma};
export const NIVEAUS = [{id: 'ho', naam: 'hbo/wo'}];
export {leesGetal, puntAanwijzing, kloptStap} from '../elektromagnetisme.js';
const k = min, {PI, exp, sqrt, abs, sin, cos} = Math;

/* ---------- natuurkunde (SI) ---------- */
/** Staaf op rails: spanning, stroom, remkracht en vermogen. */
export const rails = (B, l, v, R) => { const U = B * l * v, I = U / R; return {U, I, F: B * I * l, P: U * I}; };
/** Eindsnelheid als je met een vaste kracht F trekt. */
export const eindsnelheid = (F, B, l, R) => F * R / (B * l) ** 2;
/** Elektrisch wervelveld om een veld met straal R dat verandert met dB/dt. */
export const wervelE = (dB, R, r) => r <= R ? dB * r / 2 : dB * R * R / (2 * r);
export const spoelL = (N, A, l) => MU0 * N * N * A / l, koppelM = (N1, N2, A, l) => MU0 * N1 * N2 * A / l;
/** Inschakelen en uitschakelen van een RL-kring. */
export const rlAan = (U, R, L, t) => U / R * (1 - exp(-t * R / L)), rlUit = (I, R, L, t) => I * exp(-t * R / L);
export const spoelE = (L, I) => L * I * I / 2, dichtheid = B => B * B / (2 * MU0);
export const lcF = (L, C) => 1 / (2 * PI * sqrt(L * C));
/** Verloop van B(t) op een rondje van 8 s, geschaald op 1, met de afgeleide per seconde. Positief is naar je toe. */
const lin = (p, t) => { for (let i = 1; i < p.length; i++) if (t <= p[i][0]) { const [a, b] = p[i - 1], [c, d] = p[i], h = (d - b) / (c - a); return [b + h * (t - a), h]; } return [p.at(-1)[1], 0]; };
export const VORM = {
  trap: {naam: 'op, vlak en af', fn: t => lin([[0, 0], [2, 1], [5, 1], [7, 0], [8, 0]], t)},
  klap: {naam: 'snel op, langzaam af', fn: t => lin([[0, 0], [1, 0], [1.8, 1], [7, 0], [8, 0]], t)},
  sinus: {naam: 'een sinus', fn: t => [sin(PI * t / 4), PI / 4 * cos(PI * t / 4)]},
  om: {naam: 'van je af, dan naar je toe', fn: t => lin([[0, -1], [2, -1], [5, 1], [7, 1], [8, -1]], t)}
};

/* ---------- leerpad ---------- */
const LEVELS = [
  {id: 'faraday', titel: 'De wet van Faraday', ex: 'U = −N·dΦ/dt', desc: 'Bereken de inductiespanning bij een veld dat verandert.'},
  {id: 'lenz', titel: 'De wet van Lenz', ex: 'de stroom werkt tegen', desc: 'Bepaal in drie stappen welke kant de stroom op loopt.'},
  {id: 'bewegen', titel: 'Een staaf op rails', ex: 'U = B·ℓ·v', desc: 'Bereken spanning, stroom, remkracht en vermogen.'},
  {id: 'zelfinductie', titel: 'Zelfinductie', ex: 'U = L·dI/dt', desc: 'Hoe sterk verzet een spoel zich tegen verandering?'},
  {id: 'rl', titel: 'In- en uitschakelen', ex: 'τ = L/R', desc: 'Bereken de stroom in een spoel op elk moment.'},
  {id: 'energie', titel: 'Energie in het veld', ex: 'E = ½·L·I²', desc: 'Hoeveel energie zit er in een magnetisch veld?'}
];
const MAKERS = {
  faraday(r) {
    const N = kies([10, 20, 50, 100, 200], r), A = kies([5, 10, 20, 40, 50], r);
    if (r() < .5) { const a = kies([.1, .2, .3, .5], r), b = kies([.1, .4, .6], r), t = kies([1, 2, 3], r), dB = 2 * a * t + b, dF = dB * A / 1e4, U = N * dF * 1000; return {tag: 'veld als functie', prompt: `Een spoel heeft ${N} windingen van ${A} cm². Het veld staat loodrecht op de windingen en verandert volgens B(t) = ${k(a)}·t² + ${k(b)}·t, in tesla. Bereken de spanning op t = ${t} s.`, beeld: {scene: 'flux', vorm: 'trap', kaal: true}, samen: `U = N·A·dB/dt = ${N} · ${A}·10⁻⁴ · ${k(dB)} = ${k(U)} mV.`, stappen: [
      getal(`Bereken dB/dt op t = ${t} s, in T/s.`, dB, 'T/s', `De afgeleide van ${k(a)}·t² is ${k(2 * a)}·t.`, {}, [[a * t * t + b * t, 'Dat is B zelf. Je zoekt hoe snel B verandert.'], [a * t + b, 'De afgeleide van t² is 2·t.']]),
      getal('Bereken dΦ/dt voor één winding, in mWb/s.', dF * 1000, 'mWb/s', 'Φ = B·A, dus dΦ/dt = A·dB/dt. 1 cm² = 10⁻⁴ m².', {}, [[dF * 1e5, '1 cm² is 10⁻⁴ m².'], [dF, 'Dat is in Wb/s.']]),
      getal('Bereken de grootte van de spanning over de spoel, in mV.', U, 'mV', 'U = N·dΦ/dt. 1 Wb/s = 1 V.', {}, [[U / N, 'Vergeet het aantal windingen niet.'], [U / 1000, 'Dat is in V.']])]}; }
    const B = kies([.1, .2, .4, .5], r), fr = kies([10, 25, 50, 60], r), w = 2 * PI * fr, U = N * B * A / 1e4 * w;
    return {tag: 'draaiende spoel', prompt: `Een spoel met ${N} windingen van ${A} cm² draait ${fr} keer per seconde rond in een veld van ${k(B)} T. Bereken de maximale spanning.`, beeld: {scene: 'generator', dicht: true}, samen: `ω = ${k(w)} rad/s en U(max) = N·B·A·ω = ${k(U)} V.`, stappen: [
      getal('Bereken de hoeksnelheid ω in rad/s.', w, 'rad/s', 'ω = 2π·f', {}, [[fr, 'Eén rondje is 2π radialen.']]),
      getal('Bereken de maximale spanning in V.', U, 'V', 'Φ = B·A·cos(ω·t). De afgeleide heeft als grootste waarde B·A·ω. Vermenigvuldig met N.', {dicht: false}, [[U / (2 * PI), 'Gebruik ω, niet f.'], [U * 100, '1 cm² is 10⁻⁴ m².'], [U / N, 'Vergeet het aantal windingen niet.']]),
      keuze('In welke stand is de spanning maximaal?', 'als er geen flux door de spoel gaat', ['als de flux het grootst is', 'in elke stand even groot'], r, {hint: 'De spanning hangt af van hoe snel de flux verandert, niet van de flux zelf.'})]};
  },
  lenz(r) {
    const z = r() < .5 ? 1 : -1, toe = r() < .5, w = x => x > 0 ? 'naar je toe' : 'van je af', eigen = toe ? -z : z, kl = eigen > 0 ? 'tegen de klok in' : 'met de klok mee', oorzaak = kies([[toe ? 'Het veld wordt sterker.' : 'Het veld wordt zwakker.'], [toe ? 'De ring wordt het veld in geduwd.' : 'De ring wordt uit het veld getrokken.']], r)[0];
    return {tag: toe ? 'flux neemt toe' : 'flux neemt af', prompt: `Een metalen ring ligt in een magnetisch veld dat ${w(z)} wijst. ${oorzaak} Welke kant loopt de stroom in de ring op?`, beeld: {scene: 'ring', z, toe, dicht: true}, samen: `De flux ${w(z)} neemt ${toe ? 'toe' : 'af'}. De ring maakt een veld ${w(eigen)}. De stroom loopt ${kl}.`, stappen: [
      keuze('Wat gebeurt er met de flux door de ring?', toe ? 'die neemt toe' : 'die neemt af', ['die neemt toe', 'die neemt af', 'die blijft gelijk'], r, {hint: 'Flux is het veld keer het oppervlak dat in het veld ligt.'}),
      keuze('Welke kant wijst het veld van de ring zelf op?', w(eigen), ['naar je toe', 'van je af'], r, {hint: toe ? 'De ring werkt de toename tegen. Zijn veld wijst dus tegen het andere veld in.' : 'De ring werkt de afname tegen. Zijn veld vult het andere veld aan.', toon: {}}),
      keuze('Welke kant loopt de stroom op?', kl, ['tegen de klok in', 'met de klok mee', 'er loopt geen stroom'], r, {hint: 'Rechterhand: duim langs het veld van de ring, vingers langs de stroom.', toon: {dicht: false}})]};
  },
  bewegen(r) {
    const B = kies([.2, .4, .5, .8, 1.2], r), l = kies([10, 20, 25, 40, 50], r), v = kies([2, 3, 4, 5, 8], r), R = kies([.1, .2, .5, 1, 2], r), a = rails(B, l / 100, v, R), F = a.F * 1000;
    return {tag: 'staaf op rails', prompt: `Een staaf van ${l} cm glijdt met ${v} m/s over twee rails. Het veld is ${k(B)} T en staat loodrecht op de rails. De weerstand van de kring is ${k(R)} Ω. Hoe hard moet je trekken?`, beeld: {scene: 'rails', B, l, v, R, dicht: true}, samen: `U = ${k(a.U)} V, I = ${k(a.I)} A en F = ${k(F)} mN. Jij levert P = F·v = ${k(a.P)} W, precies de warmte in de weerstand.`, stappen: [
      getal('Bereken de inductiespanning in V.', a.U, 'V', 'U = B·ℓ·v, met ℓ in m.', {}, [[a.U * 100, 'Reken cm om naar m.']]),
      getal('Bereken de stroom in A.', a.I, 'A', 'I = U/R', {}, [[a.U * R, 'Deel door de weerstand.']]),
      getal('Bereken de kracht waarmee je moet trekken, in mN.', F, 'mN', 'De lorentzkracht op de staaf is F = B·I·ℓ. Bij vaste snelheid trek jij even hard.', {dicht: false}, [[F / 1000, 'Dat is in N.']]),
      getal('Hoeveel vermogen lever jij, in W?', a.P, 'W', 'P = F·v. Controleer met P = U·I.', {}, [[a.P * 1000, 'Dat is in mW.']])]};
  },
  zelfinductie(r) {
    const s = r(), N = kies([100, 200, 400, 500, 1000], r), A = kies([2, 4, 5, 10, 20], r), l = kies([5, 10, 20, 25], r);
    if (s < .4) { const L = spoelL(N, A / 1e4, l / 100) * 1e3; return {tag: 'L van een spoel', prompt: `Een lange spoel heeft ${N} windingen, een doorsnede van ${A} cm² en een lengte van ${l} cm. Bereken de zelfinductie.`, beeld: {scene: 'zelf', stil: true}, samen: `L = μ₀·N²·A/ℓ = ${k(L)} mH.`, stappen: [
      getal('Bereken L in mH.', L, 'mH', 'L = μ₀·N²·A/ℓ, met A in m² en ℓ in m.', {}, [[L / N, 'Het aantal windingen staat in het kwadraat.'], [L / 1000, 'Dat is in H.'], [L * 100, '1 cm² is 10⁻⁴ m², 1 cm is 10⁻² m.']]),
      keuze('Je verdubbelt het aantal windingen bij dezelfde lengte. Wat gebeurt er met L?', 'die wordt vier keer zo groot', ['die wordt twee keer zo groot', 'die blijft gelijk', 'die wordt vier keer zo klein'], r, {hint: 'Het veld wordt twee keer zo sterk. En er zijn twee keer zoveel windingen die het vangen.'})]}; }
    if (s < .75) { const L = kies([10, 20, 50, 100, 250], r), dI = kies([.5, 1, 2, 4], r), dt = kies([1, 2, 5, 10, 20], r), U = L * dI / dt; return {tag: 'spanning over een spoel', prompt: `De stroom in een spoel van ${L} mH daalt in ${dt} ms gelijkmatig van ${k(dI)} A naar 0 A. Hoe groot is de spanning over de spoel?`, beeld: {scene: 'zelf', dicht: true}, samen: `U = L·ΔI/Δt = ${L}·10⁻³ · ${k(dI)}/(${dt}·10⁻³) = ${k(U)} V.`, stappen: [
      getal('Hoe snel verandert de stroom, in A/s?', dI / dt * 1000, 'A/s', 'ΔI/Δt, met Δt in s.', {}, [[dI / dt, 'Reken ms om naar s.']]),
      getal('Bereken de grootte van de spanning in V.', U, 'V', 'U = L·ΔI/Δt, met L in H.', {dicht: false}, [[U * 1000, 'Reken mH om naar H.']]),
      keuze('Welke kant werkt de spanning op?', 'de spoel probeert de stroom in stand te houden', ['de spoel probeert de stroom sneller te laten dalen', 'de spoel doet niets'], r, {hint: 'Denk aan de wet van Lenz.'})]}; }
    const N2 = kies([50, 100, 300], r), M = koppelM(N, N2, A / 1e4, l / 100), sn = kies([10, 50, 100, 200], r), U = M * sn * 1000;
    return {tag: 'twee spoelen', prompt: `Om een lange spoel (${N} windingen, ${A} cm², ${l} cm) zit een tweede spoel met ${N2} windingen. De stroom in de eerste spoel verandert met ${sn} A/s. Hoe groot is de spanning in de tweede spoel?`, beeld: {scene: 'koppel', dicht: true}, samen: `M = ${k(M * 1e3)} mH en U_2 = ${k(U)} mV.`, stappen: [
      getal('Bereken de wederzijdse inductie M in mH.', M * 1e3, 'mH', 'M = μ₀·N_1·N_2·A/ℓ', {}, [[M, 'Dat is in H.'], [spoelL(N, A / 1e4, l / 100) * 1e3, 'Dat is L van de eerste spoel. Gebruik N_1·N_2.']]),
      getal('Bereken de grootte van de spanning in de tweede spoel, in mV.', U, 'mV', 'U_2 = M·dI_1/dt', {dicht: false}, [[U / 1000, 'Dat is in V.']])]};
  },
  rl(r) {
    const U = kies([6, 12, 24, 48], r), R = kies([2, 4, 6, 8, 12, 24], r), L = kies([20, 50, 100, 200, 400], r), n = kies([.5, 1, 2, 3], r), tau = L / R, I0 = U / R, aan = r() < .6, t = n * tau, I = aan ? I0 * (1 - exp(-n)) : I0 * exp(-n);
    return {tag: aan ? 'inschakelen' : 'uitschakelen', prompt: aan ? `Je sluit een spoel van ${L} mH en een weerstand van ${R} Ω in serie aan op ${U} V. Hoe groot is de stroom na ${k(t)} ms?` : `Door een spoel van ${L} mH en een weerstand van ${R} Ω in serie loopt ${k(I0)} A. Je vervangt de bron door een draad. Hoe groot is de stroom na ${k(t)} ms?`, beeld: {scene: 'rl', aan, dicht: true}, samen: `τ = ${k(tau)} ms. Na ${k(n)}·τ is I = ${k(I)} A.`, stappen: [
      getal('Bereken de tijdconstante τ in ms.', tau, 'ms', 'τ = L/R. mH gedeeld door Ω geeft ms.', {}, [[tau / 1000, 'Dat is in s.'], [L * R, 'Bij een spoel is het L gedeeld door R.'], [R / L, 'Omgekeerd: L gedeeld door R.']]),
      getal(aan ? 'Hoe groot wordt de stroom uiteindelijk, in A?' : 'Hoe groot is de stroom op t = 0, in A?', I0, 'A', aan ? 'Na lange tijd verandert de stroom niet meer. De spoel heeft dan geen spanning. I = U/R.' : 'De stroom door een spoel kan niet springen.', {}),
      getal(`Bereken de stroom na ${k(t)} ms, in A.`, I, 'A', aan ? 'I = (U/R)·(1 − e^(−t/τ))' : 'I = I(0)·e^(−t/τ)', {dicht: false, n}, [[I0 - I, aan ? 'Dat is wat er nog ontbreekt. Trek het van de eindwaarde af.' : 'Dat is wat er al af is.']])]};
  },
  energie(r) {
    if (r() < .5) { const L = kies([5, 10, 50, 100, 200, 500], r), I = kies([.5, 2, 3, 4, 5, 10], r), E = spoelE(L / 1000, I), t = kies([1, 2, 5, 10], r), P = E / t * 1000; return {tag: 'energie in een spoel', prompt: `Door een spoel van ${L} mH loopt ${k(I)} A. Hoeveel energie zit er in het veld? Die energie komt vrij in ${t} ms. Hoe groot is het gemiddelde vermogen?`, beeld: {scene: 'bouw', stil: true}, samen: `E = ½·L·I² = ${k(E)} J en P = E/t = ${k(P)} W.`, stappen: [
      getal('Bereken de energie in J.', E, 'J', 'E = ½·L·I², met L in H.', {}, [[E * 2, 'Vergeet de factor ½ niet.'], [E * 1000, 'Reken mH om naar H.'], [L * I / 2000, 'De stroom staat in het kwadraat.']]),
      getal('Bereken het gemiddelde vermogen in W.', P, 'W', 'P = E/t, met t in s.', {}, [[P / 1000, 'Reken ms om naar s.']]),
      keuze('Waarom ontstaat er een vonk als je de stroom ineens onderbreekt?', 'de stroom verandert heel snel, dus is de spanning heel groot', ['de weerstand van de spoel wordt nul', 'de bron geeft een hogere spanning'], r, {hint: 'U = L·dI/dt'})]}; }
    const B = kies([.5, 1, 1.5, 3, 5], r), V = kies([.5, 2, 3, 10], r), u = dichtheid(B), E = u * V / 1e3;
    return {tag: 'energiedichtheid', prompt: `In een ruimte van ${k(V)} liter heerst een veld van ${k(B)} T. Hoeveel energie zit daarin?`, beeld: {scene: 'bouw', stil: true}, samen: `u = B²/(2·μ₀) = ${k(u / 1e6)} MJ/m³ en E = ${k(E / 1000)} kJ.`, stappen: [
      getal('Bereken de energiedichtheid in MJ/m³.', u / 1e6, 'MJ/m³', 'u = B²/(2·μ₀), met μ₀ = 1,257·10⁻⁶ T·m/A.', {}, [[u / 1e3, 'Dat is in kJ/m³.'], [u / 5e5, 'Vergeet de 2 in de noemer niet.'], [u, 'Dat is in J/m³.']]),
      getal('Bereken de energie in kJ.', E / 1000, 'kJ', 'E = u·V. 1 liter = 10⁻³ m³.', {}, [[E, 'Dat is in J.']]),
      keuze('Je maakt het veld twee keer zo sterk. Wat gebeurt er met de energie?', 'die wordt vier keer zo groot', ['die wordt twee keer zo groot', 'die blijft gelijk'], r, {hint: 'B staat in het kwadraat.'})]};
  }
};
export const {levelsVoor, maakVraag} = leerpad(LEVELS, MAKERS);
