/* Wet van Gauss – rekenmodel en opgaven (hbo/wo). Geen DOM; getest in bronnen/tests/elektromagnetisme.test.mjs. */
import {EPS0, KE, vanaf, leerpad, komma, min, mac, kies, keuze, getal} from '../elektromagnetisme.js';
export {vanaf, komma};
export const NIVEAUS = [{id: 'ho', naam: 'hbo/wo'}];
export {leesGetal, puntAanwijzing, kloptStap} from '../elektromagnetisme.js';
const k = min, rad = g => g * Math.PI / 180;

/* ---------- natuurkunde (SI) ---------- */
export const puntveld = (q, r) => KE * q / r ** 2;
/** Geladen staaf: veld op afstand d van het midden, als N puntladingen en exact. */
export const staafN = (Q, L, d, N) => { let E = 0; for (let i = 0; i < N; i++) { const s = ((i + .5) / N - .5) * L, r = Math.hypot(s, d); E += KE * Q / N / r ** 2 * d / r; } return E; };
export const staaf = (Q, L, d) => KE * Q / (d * Math.hypot(d, L / 2));
/** Netto flux (N·m²/C) door een gesloten oppervlak dat een lading Q omsluit. */
export const flux = Q => Q / EPS0;
/** Bol met straal R: massief en gelijkmatig geladen (vol) of alleen op de buitenkant. */
export const bolveld = (Q, R, r, vol) => r >= R ? KE * Q / r ** 2 : vol ? KE * Q * r / R ** 3 : 0;
export const lijnveld = (la, r) => la / (2 * Math.PI * EPS0 * r), vlakveld = s => s / (2 * EPS0);
/** Twee oneindige vlakken: veld (positief naar rechts) links, tussen en rechts. */
export const tweeVlakken = (s1, s2) => [-(s1 + s2), s1 - s2, s1 + s2].map(vlakveld);
/** Holle geleider met nettolading Q en een lading q in de holte: lading op de binnen- en buitenkant. */
export const holte = (Q, q) => ({binnen: -q, buiten: Q + q});

/* ---------- leerpad ---------- */
const LEVELS = [
  {id: 'veld', titel: 'Velden optellen', ex: 'E = k·q/r², als vector', desc: 'Bereken het veld van twee ladingen samen.'},
  {id: 'flux', titel: 'Elektrische flux', ex: 'Φ = E·A·cos α', desc: 'Hoeveel veld gaat er door een vlak?'},
  {id: 'gauss', titel: 'De wet van Gauss', ex: 'Φ = Q_om/ε₀', desc: 'Welke ladingen tellen mee? En hoe groot is de flux?'},
  {id: 'bol', titel: 'Een geladen bol', ex: 'E·4π·r² = Q_om/ε₀', desc: 'Het veld buiten, in en op een bol.'},
  {id: 'lijn', titel: 'Draad en vlak', ex: 'E = λ/(2π·ε₀·r)', desc: 'Kies het goede oppervlak en bereken het veld.'},
  {id: 'geleider', titel: 'Geleiders', ex: 'binnenin: E = 0', desc: 'Waar gaat de lading zitten? En hoe sterk is het veld?'}
];
const teken = q => q > 0 ? 'positief' : 'negatief';
const MAKERS = {
  veld(r) {
    const q1 = kies([2, 3, 4, 5, 6, -3, -4], r), q2 = kies([2, 3, 4, 5, -2, -5], r), a = kies([5, 6, 8, 10], r), b = kies([4, 5, 6, 8], r), E1 = Math.abs(puntveld(q1 * 1e-9, a / 100)) / 1000, E2 = Math.abs(puntveld(q2 * 1e-9, b / 100)) / 1000, E = Math.hypot(E1, E2), g = q1 > 0 ? 'naar rechts' : 'naar links';
    return {tag: 'superpositie', prompt: `Links van P ligt op ${a} cm een lading van ${k(q1)} nC. Recht onder P ligt op ${b} cm een lading van ${k(q2)} nC. Bereken het veld in P.`, beeld: {scene: 'twee', q1, q2, a, b, dicht: true}, samen: `E = √(E_1² + E_2²) = √(${k(E1)}² + ${k(E2)}²) = ${k(E)} kN/C.`, stappen: [
      keuze('Welke kant wijst het veld van de linker lading in P op?', g, ['naar rechts', 'naar links', 'omhoog', 'omlaag'], r, {hint: 'Het veld wijst van een positieve lading af en naar een negatieve lading toe.', toon: {wijs: 1}}),
      getal('Bereken de grootte van dat veld in kN/C.', E1, 'kN/C', 'E = k·q/r², met k = 8,99·10⁹ N·m²/C², q in C en r in m.', {wijs: 1}, [[E1 * 1000, 'Dat is in N/C.'], [E1 * a / 100, 'Deel door r², niet door r.'], [E1 / 1e4, 'Reken cm om naar m.']]),
      getal('Bereken de grootte van het veld van de onderste lading in kN/C.', E2, 'kN/C', 'Gebruik dezelfde formule met de andere lading en afstand.', {wijs: 2}, [[E2 * 1000, 'Dat is in N/C.'], [E2 * b / 100, 'Deel door r², niet door r.']]),
      getal('Bereken de grootte van het totale veld in kN/C.', E, 'kN/C', 'De twee velden staan loodrecht op elkaar. Gebruik de stelling van Pythagoras.', {dicht: false, klaar: true}, [[E1 + E2, 'Velden zijn vectoren. Je mag de groottes hier niet gewoon optellen.']])]};
  },
  flux(r) {
    if (r() < .3) { const [v, g, w] = kies([['Een gesloten doos staat in een homogeen veld. In de doos zit geen lading.', 'nul', 'Alles wat erin gaat, komt er ook weer uit.'], ['Een dichte bol ligt in een homogeen veld. In de bol zit geen lading.', 'nul', 'Alle veldlijnen die erin gaan, komen er weer uit.'], ['In een gesloten doos zit een positieve lading.', 'positief', 'Er gaan meer veldlijnen uit dan in.'], ['In een gesloten doos zit een negatieve lading.', 'negatief', 'Er gaan meer veldlijnen in dan uit.']], r);
      return {tag: 'gesloten oppervlak', prompt: `${v} Wat weet je van de nettoflux door het hele oppervlak?`, beeld: {scene: 'flux', qa: 0, qb: 0, leeg: true, mx: 240, R: 80}, samen: `De nettoflux is ${g}. ${w}`, stappen: [keuze('De nettoflux is …', g, ['nul', 'positief', 'negatief'], r, {hint: 'Naar buiten telt als positief, naar binnen als negatief.'})]}; }
    const E = kies([200, 250, 400, 500, 800, 1200], r), A = kies([20, 50, 80, 120, 150, 200], r), h = kies([0, 30, 40, 60, 75], r), P = E * A / 1e4 * Math.cos(rad(h));
    return {tag: 'flux door een vlak', prompt: `Een vlak van ${A} cm² staat in een homogeen elektrisch veld van ${E} N/C. De hoek tussen het veld en de normaal is ${h}°. Bereken de flux.`, beeld: {scene: 'vlakflux', hoek: h}, samen: `Φ = E·A·cos α = ${E}·${k(A / 1e4)}·cos ${h}° = ${k(P)} N·m²/C.`, stappen: [
      getal('Bereken de oppervlakte in m².', A / 1e4, 'm²', '1 cm² = 10⁻⁴ m².', {}, [[A / 100, '1 cm² is 10⁻⁴ m², niet 10⁻² m².']]),
      getal('Bereken de flux in N·m²/C.', P, 'N·m²/C', 'Φ = E·A·cos α. De hoek α is de hoek met de normaal.', {klaar: true}, h ? [[E * A / 1e4, 'Vermenigvuldig nog met cos α.'], [E * A / 1e4 * Math.sin(rad(h)), 'Gebruik de cosinus. α is de hoek met de normaal.']] : [])]};
  },
  gauss(r) {
    const qa = kies([2, 3, 4, 5, 6], r), qb = kies([-3, -2, -1, 1, 2], r), Rb = kies([0, 1, 2], r), plek = [{mx: 150, R: 62}, {mx: 240, R: 140}, {mx: 330, R: 62}][Rb], Qo = [qa, qa + qb, qb][Rb], P = flux(Qo * 1e-9), [v2, g2] = kies([['Je maakt het oppervlak groter, zonder dat er een lading bij komt.', 'die blijft gelijk'], ['Je maakt van de bol een kubus om dezelfde lading.', 'die blijft gelijk'], ['Je schuift een lading buiten het oppervlak dichterbij.', 'die blijft gelijk'], ['Je verdubbelt de omsloten lading.', 'die verdubbelt']], r);
    return {tag: 'omsloten lading', prompt: `Links ligt een lading van ${k(qa)} nC, rechts een van ${k(qb)} nC. Om ${['de linker lading', 'beide ladingen', 'de rechter lading'][Rb]} ligt een gesloten oppervlak.`, beeld: {scene: 'flux', qa, qb, ...plek, dicht: true}, samen: `Φ = Q_om/ε₀ = ${k(Qo)}·10⁻⁹/(8,854·10⁻¹²) = ${k(P)} N·m²/C.`, stappen: [
      getal('Hoe groot is de omsloten lading in nC?', Qo, 'nC', 'Tel alleen de ladingen binnen het oppervlak, met hun teken.', {}, [[qa + qb, 'Tel alleen de lading binnen het oppervlak.'], [Math.abs(qa) + Math.abs(qb), 'Let op het minteken.']]),
      getal('Bereken de nettoflux in N·m²/C.', P, 'N·m²/C', 'Φ = Q_om/ε₀, met ε₀ = 8,854·10⁻¹² F/m en Q in coulomb. Is Q negatief, dan is de flux dat ook.', {dicht: false}, [[-P, 'Let op het teken van de lading.'], [P / 1000, 'Dat is in kN·m²/C.']]),
      keuze(`${v2} Wat gebeurt er met de nettoflux?`, g2, ['die blijft gelijk', 'die verdubbelt', 'die wordt groter, maar niet twee keer', 'die wordt kleiner'], r, {hint: 'Alleen de omsloten lading bepaalt de nettoflux.'})]};
  },
  bol(r) {
    const vol = r() < .6, R = kies([4, 5, 8, 10], r), Q = kies([2, 3, 5, 6, 8, 12], r), binnen = r() < .5, rr = binnen ? R * kies([.25, .5, .75], r) : R * kies([1.5, 2, 2.5], r), E = bolveld(Q * 1e-9, R / 100, rr / 100, vol) / 1000, Qo = binnen ? vol ? Q * (rr / R) ** 3 : 0 : Q, wat = vol ? 'Een massieve kunststof bol is gelijkmatig geladen' : 'Een holle bol heeft alleen lading op de buitenkant', b = {scene: 'bol', vol, R: 5, Q: 5, r: 5 * rr / R, dicht: true};
    if (!Qo) return {tag: 'holle bol', prompt: `${wat}: ${Q} nC. De straal is ${R} cm. Bekijk een punt op ${k(rr)} cm van het middelpunt.`, beeld: b, samen: 'Een bol door dat punt omsluit geen lading. Het veld is daar nul.', stappen: [keuze('Hoe groot is de omsloten lading?', 'nul', [`${Q} nC`, `een deel van ${Q} nC`], r, {hint: 'Teken een bol door het punt. Zit er lading binnen die bol?'}), keuze('Hoe groot is het veld in dat punt?', 'nul', ['even groot als op de rand', 'kleiner dan op de rand, maar niet nul'], r, {hint: 'E·4π·r² = Q_om/ε₀', toon: {dicht: false}})]};
    return {tag: binnen ? 'in de bol' : 'buiten de bol', prompt: `${wat}: ${Q} nC. De straal is ${R} cm. Bereken het veld op ${k(rr)} cm van het middelpunt.`, beeld: b, samen: `E = Q_om/(4π·ε₀·r²) = ${k(E)} kN/C.`, stappen: [
      getal('Hoe groot is de omsloten lading in nC?', Qo, 'nC', binnen ? 'De lading is verdeeld over het volume. Het deel binnen straal r is (r/R)³.' : 'Het oppervlak ligt om de hele bol heen.', {}, binnen ? [[Q, 'Alleen de lading binnen straal r telt mee.'], [Q * rr / R, 'Volume gaat met de derde macht van de straal.'], [Q * (rr / R) ** 2, 'Volume gaat met de derde macht van de straal.']] : []),
      getal('Bereken de veldsterkte in kN/C.', E, 'kN/C', 'E = Q_om/(4π·ε₀·r²) = k·Q_om/r², met r in m.', {dicht: false}, [[E * 1000, 'Dat is in N/C.'], [KE * Q * 1e-9 / (rr / 100) ** 2 / 1000, 'Gebruik de omsloten lading.'], [KE * Q * 1e-9 / (R / 100) ** 2 / 1000, 'Gebruik de afstand r, niet de straal van de bol.']])]};
  },
  lijn(r) {
    if (r() < .55) { const la = kies([2, 5, 8, 10, 20, 40], r), a = kies([2, 3, 4, 5, 10], r), E = lijnveld(la * 1e-9, a / 100) / 1000;
      return {tag: 'lange draad', prompt: `Een lange rechte draad heeft een lading van ${la} nC per meter. Bereken het veld op ${a} cm van de draad.`, beeld: {scene: 'lijn', la: 10, r: 3, dicht: true}, samen: `E = λ/(2π·ε₀·r) = ${k(E)} kN/C.`, stappen: [
        keuze('Welk oppervlak kies je?', 'een cilinder om de draad', ['een bol om een punt van de draad', 'een kubus om de draad', 'een plat vlak naast de draad'], r, {hint: 'Kies een oppervlak waarop het veld overal even sterk is en loodrecht staat.'}),
        keuze('Door welk deel gaat de flux?', 'alleen door de mantel', ['alleen door de twee uiteinden', 'door de mantel en de uiteinden'], r, {hint: 'Het veld wijst recht van de draad af.'}),
        getal('Bereken de veldsterkte in kN/C.', E, 'kN/C', 'E·2π·r·ℓ = λ·ℓ/ε₀, dus E = λ/(2π·ε₀·r).', {dicht: false}, [[E * 1000, 'Dat is in N/C.'], [E * 2 * Math.PI, 'Deel nog door 2π.'], [E / 100, 'Reken cm om naar m.']])]}; }
    const s1 = kies([20, 30, 50, 80], r), t = kies([1, -1], r), som = t > 0 ? 'gelijk' : 'tegengesteld', plek = kies(['tussen', 'buiten'], r), E = Math.abs(tweeVlakken(s1 * 1e-9, t * s1 * 1e-9)[plek === 'tussen' ? 1 : 2]) / 1000;
    const E1 = vlakveld(s1 * 1e-9) / 1000, b = {scene: 'vlakken', s1: 40, s2: 40 * t, dicht: true};
    return {tag: 'twee vlakken', prompt: `Twee grote evenwijdige platen hebben een ${som}e lading van ${s1} nC per m². Hoe sterk is het veld ${plek === 'tussen' ? 'tussen de platen' : 'buiten de platen'}?`, beeld: b, samen: E ? `De velden werken daar samen: E = 2·σ/(2ε₀) = σ/ε₀ = ${k(E)} kN/C.` : 'De velden van de twee platen heffen elkaar daar op.', stappen: [
      getal('Bereken het veld van één plaat in kN/C.', E1, 'kN/C', 'E = σ/(2ε₀). De afstand tot de plaat maakt niet uit.', {}, [[E1 * 2, 'Bij één vlak gaat het veld naar twee kanten. Deel door 2.'], [E1 * 1000, 'Dat is in N/C.']]),
      keuze(`Wat doen de twee velden ${plek === 'tussen' ? 'tussen de platen' : 'buiten de platen'}?`, E ? 'ze werken samen' : 'ze heffen elkaar op', ['ze werken samen', 'ze heffen elkaar op'], r, {hint: 'Teken per plaat een pijl op die plek. Van plus af, naar min toe.', toon: {dicht: false}}),
      ...(E ? [getal('Bereken het totale veld in kN/C.', E, 'kN/C', 'Tel de twee velden op.')] : [])]};
  },
  geleider(r) {
    if (r() < .6) { const Q = kies([-4, 0, 2, 3, 5, 6], r), q = kies([2, 3, 4, -2, -3], r), h = holte(Q, q);
      return {tag: 'holte', prompt: `Een holle geleider heeft een nettolading van ${k(Q)} nC. In de holte hangt een lading van ${k(q)} nC, los van de wand.`, beeld: {scene: 'geleider', Q, q, dicht: true}, samen: `Op de binnenkant zit ${k(h.binnen)} nC, op de buitenkant ${k(h.buiten)} nC.`, stappen: [
        keuze('Hoe groot is het veld in het metaal zelf?', 'nul', ['even groot als in de holte', 'even groot als buiten'], r, {hint: 'Zou er een veld zijn, dan gingen de vrije elektronen bewegen.'}),
        getal('Hoeveel lading zit er op de binnenkant, in nC?', h.binnen, 'nC', 'Neem een oppervlak in het metaal. Daar is E = 0, dus de omsloten lading is nul.', {}, [[q, 'Let op het teken. Samen met de lading in de holte moet het nul zijn.']]),
        getal('Hoeveel lading zit er op de buitenkant, in nC?', h.buiten, 'nC', 'Binnenkant en buitenkant zijn samen de nettolading van de geleider.', {dicht: false}, [[Q, 'Een deel van de lading zit op de binnenkant.'], [Q - q, 'Trek de lading van de binnenkant eraf. Let op het teken.']])]}; }
    const s = kies([2, 5, 8, 10, 20, 26], r), E = s * 1e-6 / EPS0 / 1e6;
    return {tag: 'aan het oppervlak', prompt: `Op een plek van een metalen bol zit een lading van ${s} µC per m². Hoe sterk is het veld vlak buiten het metaal?`, beeld: {scene: 'geleider', Q: 5, q: 0}, samen: `E = σ/ε₀ = ${k(E)} MV/m.${E > 3 ? ' Lucht slaat door bij ongeveer 3 MV/m. Er springt dus een vonk over.' : ''}`, stappen: [
      keuze('Welke kant wijst het veld vlak buiten het metaal op?', 'loodrecht op het oppervlak', ['evenwijdig aan het oppervlak', 'schuin op het oppervlak'], r, {hint: 'Een veld langs het oppervlak zou de vrije elektronen laten bewegen.'}),
      getal('Bereken het veld in MV/m.', E, 'MV/m', 'E = σ/ε₀, met σ in C/m². 1 MV/m = 10⁶ V/m.', {}, [[E / 2, 'Binnen het metaal is het veld nul. Alle flux gaat naar buiten. Deel niet door 2.'], [E * 1000, 'Dat is in kV/m.']])]};
  }
};
export const {levelsVoor, maakVraag} = leerpad(LEVELS, MAKERS);
