/* Trillingen – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/trillingen.test.mjs.
   Uitwijkingen in cm, tenzij de naam iets anders zegt. Omhoog en naar rechts zijn positief. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'de slinger, fase en faseverschil, snelheid en energie'}];
export const vanaf = (nv, min) => nv === 'vwo' || min !== 'vwo';
const TAU = 2 * Math.PI;

/* ---------- natuurkunde ---------- */
export const G = {aarde: 9.81, maan: 1.62, mars: 3.71};
/** Trillingstijd van een massa (kg) aan een veer (N/m) en van een slinger (m, m/s²). */
export const Tveer = (m, C) => TAU * Math.sqrt(m / C);
export const Tslinger = (l, g = G.aarde) => TAU * Math.sqrt(l / g);
/** Harmonische trilling; fase in trillingen (0,25 = een kwart trilling verder). */
export const uitwijking = (t, A, T, fase = 0) => A * Math.sin(TAU * (t / T + fase));
export const snelheid = (t, A, T, fase = 0) => A * TAU / T * Math.cos(TAU * (t / T + fase));
/** Gedempte trilling vanaf het hoogste punt, met dempingsmaat d in 1/s. */
export const gedempt = (t, A, T, d) => A * Math.exp(-d * t) * Math.cos(TAU * t / T);
/** Amplitude en achterstand (in rad) van een gedwongen trilling: het ophangpunt beweegt met amplitude a en frequentie f. */
export function respons(f, f0, d, a) { const w = TAU * f, w0 = TAU * f0, x = w0 * w0 - w * w, y = 2 * d * w; return {A: a * w0 * w0 / Math.hypot(x, y), na: Math.atan2(y, x)}; }
/** Gedwongen trilling uit rust: de eindtoestand plus het inslingeren dat wegdempt. */
export function gedwongen(t, f, f0, d, a) {
  const w = TAU * f, {A, na} = respons(f, f0, d, a), w1 = Math.sqrt(Math.max(1e-6, (TAU * f0) ** 2 - d * d)), c = A * Math.sin(na), s = (-A * w * Math.cos(na) + d * c) / w1;
  return A * Math.sin(w * t - na) + Math.exp(-d * t) * (c * Math.cos(w1 * t) + s * Math.sin(w1 * t));
}

/** Vereenvoudigd cardiogram (mV): kleine golf, scherpe piek op t = 0,3·T, brede golf. Eén hartslag duurt T seconde. */
export const hart = (t, T) => { const p = (t % T + T) % T, w = Math.sqrt(T), g = (m, b, h) => h * Math.exp(-(((p - .3 * T - m * w) / (b * w)) ** 2)); return g(-.16, .035, .14) + g(-.032, .011, -.12) + g(0, .013, 1.1) + g(.034, .012, -.28) + g(.26, .055, .28); };

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Hoe lang duurt één hartslag/, /\|Hoe groot is de massa in kg/, /\|Bereken T²/, /\|Hoeveel tijd moet er/, /\|Hoe groot is de trillingstijd/];
export const LEVELS = [
  {id: 'aflezen', titel: 'Een (u,t)-diagram aflezen', ex: 'f = 1/T', desc: 'Lees de amplitude en de trillingstijd af. Bereken de frequentie.'},
  {id: 'kracht', titel: 'Kracht en snelheid', ex: 'de kracht wijst naar het midden', desc: 'Waar is de kracht het grootst? En waar de snelheid?'},
  {id: 'veer', titel: 'Massa aan een veer', ex: 'T = 2π·√(m/C)', desc: 'Bereken de trillingstijd, de massa of de veerconstante.'},
  {id: 'slinger', titel: 'De slinger', ex: 'T = 2π·√(ℓ/g)', desc: 'Reken met de lengte en de valversnelling.', min: 'vwo'},
  {id: 'fase', titel: 'Fase en faseverschil', ex: 'Δφ = Δt/T', desc: 'Hoeveel trillingen loopt de ene massa voor op de andere?', min: 'vwo'},
  {id: 'energie', titel: 'Snelheid en energie', ex: 'v_max = 2π·A/T', desc: 'Bereken de grootste snelheid en de energie.', min: 'vwo'},
  {id: 'resonantie', titel: 'Resonantie', ex: 'f = f₀', desc: 'Wanneer wordt een trilling steeds groter?'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const k = komma;
const PLEK = [   // naam, uitwijking als deel van A, richting van de snelheid
  ['in de hoogste stand', 1, 0], ['in de laagste stand', -1, 0], ['in de evenwichtsstand en gaat omhoog', 0, 1], ['in de evenwichtsstand en gaat omlaag', 0, -1], ['boven de evenwichtsstand en gaat omhoog', .6, 1], ['boven de evenwichtsstand en gaat omlaag', .6, -1], ['onder de evenwichtsstand en gaat omhoog', -.6, 1], ['onder de evenwichtsstand en gaat omlaag', -.6, -1]
];
export {PLEK};
const MAKERS = {
  aflezen(nv, r) {
    if (r() < .2) { const T = kies([.5, .6, .75, .8, 1, 1.2], r), W = 4, n = Math.floor((W - .3 * T) / T); return {tag: 'cardiogram', prompt: 'Je ziet een cardiogram: de spanning die het hart maakt, gemeten op de huid. Elke scherpe piek hoort bij één hartslag.', beeld: {scene: 'hart', T, W}, samen: `De periode is ${k(T)} s. Dat zijn 60/${k(T)} = ${k(60 / T)} slagen per minuut.`, stappen: [
      getal('Hoe lang duurt één hartslag?', T, 's', `Neem meer hartslagen. Tussen de eerste en de laatste piek zitten er ${n}. Deel de tijd door ${n}.`, {toonT: true}, [[1 / T, 'Dat is het aantal slagen per seconde.']], {tol: .05}),
      getal('Hoeveel slagen per minuut zijn dat?', 60 / T, 'per minuut', 'Een minuut is 60 s. Hoe vaak past de periode daarin?', {}, [[60 * T, 'Je hebt vermenigvuldigd. Deel 60 door de periode.'], [1 / T, 'Dat is per seconde.']], {tol: .05})]}; }
    const T = kies([.4, .5, .8, 1, 1.25, 1.6, 2, 2.5], r), A = kies([1, 1.5, 2, 2.5, 3, 4], r), n = kies([2, 3, 4], r), W = [1, 2, 3, 4, 5, 6, 8, 10, 12].find(w => w >= n * T), hoeveel = Math.floor(W / T + 1e-9);
    return {tag: 'diagram', prompt: 'Je ziet het (u,t)-diagram van een trilling. Lees af en bereken de frequentie.', beeld: {scene: 'diagram', T, A, W}, samen: `De amplitude is ${k(A)} cm. T = ${k(T)} s, dus f = 1/T = ${k(1 / T)} Hz.`, stappen: [
      getal('Hoe groot is de amplitude?', A, 'cm', 'Meet van de evenwichtsstand tot de hoogste stand.', {toonA: true}, [[2 * A, 'Dat is de afstand van laag naar hoog. De amplitude is de helft.']]),
      getal('Hoe lang duurt één trilling?', T, 's', hoeveel > 1 ? `Neem meer trillingen. In dit diagram passen er ${hoeveel}: ${k(hoeveel * T)} s in totaal.` : 'Zoek twee toppen naast elkaar.', {toonT: true}, [[T / 2, 'Dat is een halve trilling. Ga van top tot top.'], [hoeveel * T, `Dat is de tijd van ${hoeveel} trillingen samen.`]], {tol: .05}),
      getal('Bereken de frequentie.', 1 / T, 'Hz', 'f = 1/T', {klaar: true}, [[T, 'Dat is de trillingstijd. Bereken 1/T.']])]};
  },
  kracht(nv, r) {
    const [naam, u, v] = kies(PLEK, r), T = 2.4, fase = u === 1 ? .25 : u === -1 ? .75 : u === 0 ? (v > 0 ? 0 : .5) : u > 0 ? (v > 0 ? .1024 : .3976) : (v > 0 ? .8976 : .6024), beeld = {scene: 'stand', fase, T};
    const kr = u > 0 ? 'omlaag' : u < 0 ? 'omhoog' : 'er is geen resulterende kracht', gr = !u ? 'maximaal' : Math.abs(u) === 1 ? 'nul' : u * v > 0 ? 'steeds kleiner' : 'steeds groter';
    return {tag: 'kracht en snelheid', prompt: `Een massa trilt op en neer aan een veer. De massa is ${naam}.`, beeld, samen: `${u ? `De resulterende kracht wijst ${kr}, naar de evenwichtsstand.` : 'In de evenwichtsstand is de resulterende kracht nul.'} De snelheid is op dit moment ${gr}.`, stappen: [
      keuze('Welke kant wijst de resulterende kracht op?', kr, ['omhoog', 'omlaag', 'er is geen resulterende kracht'], r, {hint: 'De resulterende kracht wijst altijd naar de evenwichtsstand. Daar is hij nul.', foutbij: {[v > 0 ? 'omhoog' : 'omlaag']: 'Dat is de richting van de beweging. Kijk naar de plek.'}, toon: {F: true}}),
      keuze('Wat weet je van de snelheid?', gr, ['maximaal', 'nul', 'steeds groter', 'steeds kleiner'], r, {hint: 'Vergelijk de kracht met de bewegingsrichting. Op de keerpunten staat de massa even stil.', toon: {v: true}})]};
  },
  veer(nv, r) {
    const t = r(), m = kies([50, 80, 100, 120, 150, 200, 250, 300, 400, 500], r), C = kies([5, 8, 10, 12, 15, 20, 25, 40], r), T = Tveer(m / 1000, C), beeld = {scene: 'veer', m, C, A: 5};
    if (t < .3) { const f = kies([[4, 'twee keer zo groot'], [9, 'drie keer zo groot'], [.25, 'twee keer zo klein']], r), wat = r() < .5, om = wat ? f[1] : {4: 'twee keer zo klein', 9: 'drie keer zo klein', .25: 'twee keer zo groot'}[f[0]];
      return {tag: 'verband', prompt: `Je maakt de ${wat ? 'massa' : 'veerconstante'} ${f[0] === .25 ? '4 keer zo klein' : `${f[0]} keer zo groot`}. De rest blijft gelijk. Wat gebeurt er met de trillingstijd?`, beeld: {scene: 'duo', a: {m: 100, C: 10}, b: wat ? {m: 100 * f[0], C: 10} : {m: 100, C: 10 * f[0]}, A: 4}, samen: `De trillingstijd wordt ${om}: T hangt af van de wortel van m/C.`, stappen: [
        keuze('De trillingstijd wordt …', om, [f[0] === 9 ? 'drie keer zo groot' : 'twee keer zo groot', f[0] === 9 ? 'drie keer zo klein' : 'twee keer zo klein', f[0] === 9 ? 'negen keer zo groot' : 'vier keer zo groot', 'niet anders'], r, {hint: `In T = 2π·√(m/C) staat ${wat ? 'm boven' : 'C onder'} de deelstreep. Neem de wortel van ${f[0] === .25 ? '4' : f[0]}.`, toon: {klaar: true}})]}; }
    if (t < .6 || nv === 'havo' && t < .75) return {tag: 'massa-veersysteem', prompt: `Aan een veer met veerconstante ${k(C)} N/m hangt een massa van ${m} g. Bereken de trillingstijd.`, beeld, samen: `T = 2π·√(${k(m / 1000)}/${k(C)}) = ${k(T)} s.`, stappen: [
      getal('Hoe groot is de massa in kg?', m / 1000, 'kg', '1 kg is 1000 g.', {}, [[m / 100, 'Deel door 1000.'], [m / 10, 'Deel door 1000.']], {tol: 0}), getal('Bereken de trillingstijd.', T, 's', `T = 2π·√(m/C) = 2π·√(${k(m / 1000)}/${k(C)})`, {klaar: true}, [[TAU * m / 1000 / C, 'Je bent de wortel vergeten.'], [Tveer(m, C), 'Reken met de massa in kg.'], [TAU * Math.sqrt(C / (m / 1000)), 'Je hebt m en C omgewisseld.'], [Math.sqrt(m / 1000 / C), 'Vermenigvuldig nog met 2π.']])]};
    const T2 = +T.toFixed(3);
    if (r() < .5) return {tag: 'massa-veersysteem', prompt: `Een massa van ${m} g trilt aan een veer. De trillingstijd is ${k(T2)} s. Bereken de veerconstante.`, beeld: {...beeld, weg: 'C'}, samen: `C = 4π²·m/T² = ${k(4 * Math.PI ** 2 * m / 1000 / T2 ** 2)} N/m.`, stappen: [
      getal('Bereken T² eerst.', T2 * T2, 's²', 'Kwadrateer de trillingstijd.', {}, [[2 * T2, 'Kwadrateren is T · T, niet 2 · T.']]), getal('Bereken de veerconstante.', 4 * Math.PI ** 2 * m / 1000 / T2 ** 2, 'N/m', 'T² = 4π²·m/C, dus C = 4π²·m/T². Reken met kg.', {klaar: true, weg: ''}, [[4 * Math.PI ** 2 * m / T2 ** 2, 'Reken met de massa in kg.'], [TAU * m / 1000 / T2 ** 2, 'Kwadrateer ook 2π.']])]};
    return {tag: 'massa-veersysteem', prompt: `Aan een veer van ${k(C)} N/m trilt een onbekende massa. De trillingstijd is ${k(T2)} s. Bereken de massa.`, beeld: {...beeld, weg: 'm'}, samen: `m = C·T²/(4π²) = ${k(C * T2 ** 2 / (4 * Math.PI ** 2))} kg.`, stappen: [
      getal('Bereken T² eerst.', T2 * T2, 's²', 'Kwadrateer de trillingstijd.', {}, [[2 * T2, 'Kwadrateren is T · T, niet 2 · T.']]), getal('Bereken de massa.', C * T2 ** 2 / (4 * Math.PI ** 2), 'kg', 'T² = 4π²·m/C, dus m = C·T²/(4π²).', {klaar: true, weg: ''}, [[C * T2 / (4 * Math.PI ** 2), 'Gebruik T², niet T.'], [C * T2 ** 2 / TAU, 'Deel door 4π², niet door 2π.']])]};
  },
  slinger(nv, r) {
    const t = r(), l = kies([.25, .4, .5, .6, .8, 1, 1.2, 1.5, 2], r), wie = kies(['aarde', 'maan', 'mars'], r), g = G[wie], op = {aarde: 'op aarde', maan: 'op de maan', mars: 'op Mars'}[wie], T = Tslinger(l, g), beeld = {scene: 'slinger', l, hoek: 10, g};
    if (t < .25) { const w = kies([['de massa twee keer zo groot', 'niets'], ['de uitwijking kleiner, van 8° naar 4°', 'niets'], ['de lengte vier keer zo groot', 'T wordt twee keer zo groot'], ['de lengte vier keer zo klein', 'T wordt twee keer zo klein']], r);
      return {tag: 'slinger', prompt: `Je maakt van een slinger ${w[0]}. Wat verandert er aan de trillingstijd?`, beeld: {scene: 'duoslinger', a: {l: .5, m: 1, hoek: 8}, b: w[0].includes('massa') ? {l: .5, m: 2, hoek: 8} : w[0].includes('uitwijking') ? {l: .5, m: 1, hoek: 4} : w[0].includes('groot') ? {l: 2, m: 1, hoek: 8} : {l: .125, m: 1, hoek: 8}}, samen: w[1] === 'niets' ? 'De trillingstijd verandert niet: in T = 2π·√(ℓ/g) komen massa en amplitude niet voor.' : `${w[1]}. T hangt af van de wortel van de lengte.`, stappen: [
        keuze('Wat gebeurt er?', w[1], ['niets', 'T wordt twee keer zo groot', 'T wordt twee keer zo klein', 'T wordt vier keer zo groot'], r, {hint: 'Kijk welke grootheden in T = 2π·√(ℓ/g) staan.', toon: {klaar: true}})]}; }
    if (t < .65) return {tag: 'slinger', prompt: `Een slinger ${op} heeft een lengte van ${k(l)} m. Daar is g = ${k(g)} m/s². Bereken de trillingstijd.`, beeld, samen: `T = 2π·√(${k(l)}/${k(g)}) = ${k(T)} s.`, stappen: [getal('Bereken de trillingstijd.', T, 's', 'T = 2π·√(ℓ/g)', {klaar: true}, [[TAU * l / g, 'Je bent de wortel vergeten.'], [TAU * Math.sqrt(g / l), 'Je hebt ℓ en g omgewisseld.'], [Math.sqrt(l / g), 'Vermenigvuldig nog met 2π.']])]};
    const n = 10, tt = +(n * T).toFixed(1), T2 = tt / n;
    if (t < .85) return {tag: 'slinger', prompt: `Iemand meet ${op} met een slinger van ${k(l)} m. Tien trillingen duren ${k(tt)} s. Bereken de valversnelling.`, beeld: {...beeld, weg: 'g'}, samen: `T = ${k(T2)} s. g = 4π²·ℓ/T² = ${k(4 * Math.PI ** 2 * l / T2 ** 2)} m/s².`, stappen: [getal('Hoe groot is de trillingstijd?', T2, 's', 'Deel de gemeten tijd door het aantal trillingen.', {}, [[tt, 'Dat is de tijd van tien trillingen.']]), getal('Bereken de valversnelling.', 4 * Math.PI ** 2 * l / T2 ** 2, 'm/s²', 'T² = 4π²·ℓ/g, dus g = 4π²·ℓ/T².', {klaar: true, weg: ''}, [[4 * Math.PI ** 2 * l / T2, 'Gebruik T², niet T.'], [4 * Math.PI ** 2 * l / tt ** 2, 'Reken met de tijd van één trilling.']])]};
    const Tw = kies([1, 1.5, 2, 2.5], r), L = G.aarde * Tw ** 2 / (4 * Math.PI ** 2);
    return {tag: 'slinger', prompt: `Je wilt op aarde een slinger maken met een trillingstijd van ${k(Tw)} s. Neem g = 9,81 m/s². Bereken de lengte.`, beeld: {scene: 'slinger', l: L, hoek: 10, g: G.aarde, weg: 'l'}, samen: `ℓ = g·T²/(4π²) = ${k(L)} m.`, stappen: [getal('Bereken de lengte.', L, 'm', 'T² = 4π²·ℓ/g, dus ℓ = g·T²/(4π²).', {klaar: true, weg: ''}, [[G.aarde * Tw / (4 * Math.PI ** 2), 'Gebruik T², niet T.'], [G.aarde * Tw ** 2 / TAU, 'Deel door 4π², niet door 2π.']])]};
  },
  fase(nv, r) {
    const T = kies([.4, .5, .8, 1.2, 1.6, 2], r);
    if (r() < .5) { const d = kies([.1, .125, .2, .25, .3, .375, .4], r), dt = +(d * T).toFixed(3); return {tag: 'faseverschil', prompt: `Twee massa’s trillen allebei met T = ${k(T)} s. Massa 2 gaat ${k(dt)} s later door de evenwichtsstand omhoog dan massa 1. Bereken het faseverschil.`, beeld: {scene: 'fase', T, d, A: 4}, samen: `Δφ = Δt/T = ${k(dt)}/${k(T)} = ${k(d)}. Massa 2 loopt ${k(d)} trilling achter.`, stappen: [
      getal('Bereken het faseverschil.', dt / T, '', 'Δφ = Δt/T. Een faseverschil heeft geen eenheid.', {klaar: true}, [[T / dt, 'Je hebt omgekeerd gedeeld. Het faseverschil is kleiner dan 1.'], [dt * T, 'Deel Δt door T.']]),
      keuze('Welke massa loopt voor?', 'massa 1', ['massa 2', 'geen van beide'], r, {hint: 'Wie komt het eerst door de evenwichtsstand?'})]}; }
    const heel = kies([1, 2, 3, 4, 6], r), rest = kies([.25, .5, .75, .2, .4, .6], r), t = +((heel + rest) * T).toFixed(3), u = rest < .5 ? 'boven' : rest > .5 ? 'onder' : 'in';
    return {tag: 'fase', prompt: `Een trilling met T = ${k(T)} s begint op t = 0 in de evenwichtsstand en gaat omhoog. Je kijkt op t = ${k(t)} s.`, beeld: {scene: 'cirkel', T, fase: rest, A: 4, stil: true}, samen: `φ = t/T = ${k(heel + rest)}. De gereduceerde fase is ${k(rest)}. De massa is ${u} de evenwichtsstand.`, stappen: [
      getal('Bereken de fase.', heel + rest, '', 'φ = t/T', {}, [[T / t, 'Je hebt omgekeerd gedeeld.']]), getal('Hoe groot is de gereduceerde fase?', rest, '', 'Laat de hele trillingen weg. Alleen het stuk achter de komma blijft over.', {wijzer: true}, [[heel, 'Dat zijn de hele trillingen. Het gaat om het stuk dat overblijft.']]),
      keuze('Waar is de massa dan?', `${u} de evenwichtsstand`, ['boven de evenwichtsstand', 'onder de evenwichtsstand', 'in de evenwichtsstand'], r, {hint: 'Tussen 0 en 0,5 is de massa boven. Tussen 0,5 en 1 is hij onder.', toon: {klaar: true}})]};
  },
  energie(nv, r) {
    const A = kies([2, 3, 4, 5, 6, 8, 10], r), m = kies([100, 200, 250, 400, 500], r), C = kies([10, 20, 25, 40, 50], r);
    if (r() < .5) { const T = kies([.4, .5, .8, 1, 1.2, 1.5, 2], r), v = TAU * A / 100 / T; return {tag: 'grootste snelheid', prompt: `Een massa trilt met een amplitude van ${A} cm en een trillingstijd van ${k(T)} s. Bereken de grootste snelheid.`, beeld: {scene: 'energie', T, A, d: 0}, samen: `v_max = 2π·${k(A / 100)}/${k(T)} = ${k(v)} m/s, in de evenwichtsstand.`, stappen: [
      keuze('Waar is de snelheid het grootst?', 'in de evenwichtsstand', ['in de hoogste stand', 'in de laagste stand'], r, {hint: 'Op de keerpunten staat de massa even stil.'}), getal('Bereken de grootste snelheid.', v, 'm/s', 'v_max = 2π·A/T, met A in meter.', {klaar: true}, [[v * 100, 'Reken de amplitude om naar meter.'], [A / 100 / T, 'Vermenigvuldig nog met 2π.'], [v * T * T, 'Deel door T.']])]}; }
    const E = .5 * C * (A / 100) ** 2, v = Math.sqrt(2 * E / (m / 1000));
    return {tag: 'energie', prompt: `Een massa van ${m} g trilt aan een veer van ${C} N/m met een amplitude van ${A} cm. Er is geen demping.`, beeld: {scene: 'energie', T: Tveer(m / 1000, C), A, d: 0}, samen: `E = ½·C·A² = ${k(E)} J. In de evenwichtsstand is dat allemaal kinetische energie: v = ${k(v)} m/s.`, stappen: [
      getal('Bereken de trillingsenergie.', E, 'J', 'E = ½·C·A², met A in meter.', {}, [[.5 * C * A * A, 'Reken de amplitude om naar meter.'], [C * (A / 100) ** 2, 'Vergeet ½ niet.'], [.5 * C * A / 100, 'Kwadrateer de amplitude.']]), getal('Bereken de grootste snelheid.', v, 'm/s', 'In de evenwichtsstand geldt ½·m·v² = E.', {klaar: true}, [[2 * E / (m / 1000), 'Trek nog de wortel.'], [Math.sqrt(2 * E / m), 'Reken met de massa in kg.']])]};
  },
  resonantie(nv, r) {
    const f0 = kies([.8, 1, 1.25, 1.5, 2], r), t = r();
    if (t < .5) { const s = kies([4, 5, 6, 8, 10, 12], r), v = s * f0, ms = r() < .5; return {tag: 'resonantie', prompt: `Een auto rijdt over ribbels die ${s} m uit elkaar liggen. De eigenfrequentie van de auto op zijn veren is ${k(f0)} Hz. Bij welke snelheid schudt de auto het hardst?`, beeld: {scene: 'ribbels', s, v, f0}, samen: `Resonantie: elke ${k(1 / f0)} s een ribbel. v = ${s}/${k(1 / f0)} = ${k(v)} m/s, dat is ${k(3.6 * v)} km/h.`, stappen: [
      getal('Hoeveel tijd moet er tussen twee ribbels zitten?', 1 / f0, 's', 'Bij resonantie is de tijd tussen twee duwtjes gelijk aan de trillingstijd: T = 1/f.', {}, [[f0, 'Dat is de frequentie. Bereken 1/f.']]), getal(`Bereken de snelheid in ${ms ? 'm/s' : 'km/h'}.`, ms ? v : 3.6 * v, ms ? 'm/s' : 'km/h', `v = s/t = ${s}/${k(1 / f0)}${ms ? '' : ', en daarna × 3,6'}`, {klaar: true}, [[ms ? 3.6 * v : v, ms ? 'De vraag is in m/s.' : 'Reken nog om naar km/h.'], [s / f0, 'Deel de afstand door de tijd.']])]}; }
    const op = kies(['gelijk aan', 'veel kleiner dan', 'veel groter dan'], r), f = op === 'gelijk aan' ? f0 : op[5] === 'k' ? .35 * f0 : 2.4 * f0, uit = {'gelijk aan': 'steeds grotere uitslagen', 'veel kleiner dan': 'de massa volgt de hand', 'veel groter dan': 'de massa beweegt bijna niet'}[op];
    return {tag: 'resonantie', prompt: `Je beweegt je hand op en neer. Aan je hand hangt een veer met een massa. De frequentie van je hand is ${op} de eigenfrequentie. Wat zie je?`, beeld: {scene: 'resonantie', f, f0, d: .35, a: .6, dicht: true}, samen: `${uit[0].toUpperCase() + uit.slice(1)}. ${op === 'gelijk aan' ? 'Elk duwtje komt op het goede moment. Dit heet resonantie.' : 'De duwtjes komen niet op het goede moment. Er is geen resonantie.'}`, stappen: [
      keuze('Wat doet de massa?', uit, ['steeds grotere uitslagen', 'de massa volgt de hand', 'de massa beweegt bijna niet'], r, {hint: 'Denk aan iemand duwen op een schommel. Wanneer komt de schommel het hoogst?', toon: {dicht: false}}),
      keuze('Is er resonantie?', op === 'gelijk aan' ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: 'Resonantie treedt op als de aandrijffrequentie gelijk is aan de eigenfrequentie.'})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
