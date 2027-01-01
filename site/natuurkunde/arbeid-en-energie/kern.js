/* Arbeid en energie – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/arbeid-en-energie.test.mjs.
   Alles in SI: m, s, kg, N, J, W. Hoeken in graden. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'de horizontale worp en de kogelbaan'}];
export const vanaf = (nv, min) => nv === 'vwo' || min !== 'vwo';
const k = komma, RAD = Math.PI / 180;

/* ---------- natuurkunde ---------- */
export const G = 9.81;
/** Arbeid van een constante kracht; hoek tussen kracht en verplaatsing. Een rechte hoek geeft precies nul. */
export const arbeid = (F, s, hoek = 0) => { const c = Math.cos(hoek * RAD); return Math.abs(c) < 1e-12 ? 0 : F * s * c; };
export const Ek = (m, v) => .5 * m * v * v, Ez = (m, h) => m * G * h, Ev = (C, u) => .5 * C * u * u;
/** Snelheid van een kar (massa m) die door een ingedrukte veer wordt weggeschoten, zonder wrijving. */
export const veerSnelheid = (C, u, m) => u * Math.sqrt(C / m);
/** Auto: rolweerstand Fr en luchtweerstand c·v². */
export const AUTO = {Fr: 200, c: .42};
export const weerstand = (v, a = AUTO) => a.Fr + a.c * v * v, vermogen = (v, a = AUTO) => weerstand(v, a) * v;
/** Topsnelheid bij vermogen P: los P = Fw·v op door te halveren. */
export function top(P, a = AUTO) { let lo = 0, hi = 200; for (let i = 0; i < 60; i++) { const q = (lo + hi) / 2; if (vermogen(q, a) < P) lo = q; else hi = q; } return (lo + hi) / 2; }
/** Baan met twee heuvels: hoogte op plaats x (0 tot BREED meter). */
export const BREED = 40;
export const baan = (x, h1, h2) => x < 18 ? h1 * (1 + Math.cos(Math.PI * x / 18)) / 2 : x < 34 ? h2 * (1 - Math.cos(Math.PI * (x - 18) / 16)) / 2 : h2;
/** Rit over de baan: lijst van {t, x, h, v, Q}. Het karretje krijgt een klein zetje. Fw werkt langs de hele weg. */
export function rit(h1, h2, m, Fw) {
  const L = [{t: 0, x: 0, h: h1, v: 0, Q: 0}], dx = .1; let t = 0, w = 0;
  for (let i = 1; i <= BREED / dx; i++) { const x = i * dx, h = baan(x, h1, h2), a = L.at(-1), ds = Math.hypot(dx, h - a.h), E = G * (h1 - h) - Fw * (w + ds) / m; if (E <= 0 && x > 9) return Object.assign(L, {haalt: false}); w += ds; const v = Math.sqrt(2 * Math.max(0, E)); t += ds / Math.max(.8, (v + a.v) / 2); L.push({t, x, h, v, Q: Math.min(Fw * w, m * G * Math.max(0, h1 - h))}); }
  return Object.assign(L, {haalt: true});
}
/** Worp zonder luchtweerstand vanaf hoogte h; hoek boven de horizontaal. */
export function worp(v, hoek, h) {
  const vx = v * Math.cos(hoek * RAD), vy = v * Math.sin(hoek * RAD), T = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G;
  return {vx, vy, T, ver: vx * T, top: h + (vy > 0 ? vy * vy / 2 / G : 0), op: t => ({x: vx * t, y: h + vy * t - .5 * G * t * t, vx, vy: vy - G * t})};
}

/* ---------- opgaven ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Hoe groot is het deel van de kracht/, /\|Bereken de bewegingsenergie/, /\|Hoe groot is de zwaarte-energie/, /^veer\|Bereken de veer(constante|energie)/, /\|Hoe groot is de motorkracht/, /^vermogen\|Bereken de snelheid/, /\|Hoeveel arbeid is er minstens/, /\|Bereken de verticale beginsnelheid/, /\|Hoeveel seconden duurt de val/];
export const LEVELS = [
  {id: 'arbeid', titel: 'Arbeid onder een hoek', ex: 'W = F · s · cos α', desc: 'Trek een slee voort en bereken de arbeid.'},
  {id: 'remmen', titel: 'Arbeid en snelheid', ex: 'F · s = ½ · m · v²', desc: 'Van remkracht naar remweg.'},
  {id: 'behoud', titel: 'Energie omzetten', ex: 'zwaarte, beweging en warmte', desc: 'Hoe snel gaat een karretje onder aan de heuvel?'},
  {id: 'veer', titel: 'Veerenergie', ex: 'E = ½ · C · u²', desc: 'Druk een veer in en schiet een karretje weg.'},
  {id: 'vermogen', titel: 'Vermogen en snelheid', ex: 'P = F · v', desc: 'Hoeveel vermogen vraagt een snelheid?'},
  {id: 'worp', titel: 'Horizontale worp en kogelbaan', ex: 'x en y apart', desc: 'Hoe ver komt de bal?', min: 'vwo'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const MAKERS = {
  arbeid(nv, r) {
    const F = kies([40, 60, 80, 100, 150], r), s = kies([5, 8, 10, 20, 50], r), h = kies([0, 20, 30, 40, 60], r), W = arbeid(F, s, h);
    if (r() < .3) { const Fw = F, m = kies([20, 30, 40], r); return {tag: 'teken', prompt: `Een slee van ${m} kg schuift ${s} m over vlakke sneeuw. Er werkt een schuifweerstand van ${Fw} N.`, beeld: {scene: 'slee', F: 0, Fw, hoek: 0, s, dicht: true}, samen: `De zwaartekracht verricht geen arbeid. W = −${Fw}·${s} = −${k(Fw * s)} J.`, stappen: [
      keuze('Hoeveel arbeid verricht de zwaartekracht?', 'geen arbeid', [`${k(m * G * s)} J`, `${k(m * s)} J`], r, {hint: 'De zwaartekracht staat loodrecht op de verplaatsing. cos 90° = 0.'}),
      keuze('De arbeid van de weerstand is …', 'negatief', ['positief', 'nul'], r, {hint: 'De weerstand wijst tegen de beweging in. cos 180° = −1.'}),
      getal('Hoeveel joule wordt er omgezet in warmte?', Fw * s, 'J', 'Q = Fw·s', {dicht: false, klaar: true}, [[Fw / s, 'Vermenigvuldig met de afstand.']])]}; }
    return {tag: 'arbeid', prompt: `Je trekt een slee ${s} m vooruit met een kracht van ${F} N. Het touw maakt een hoek van ${h}° met de grond.`, beeld: {scene: 'slee', F, Fw: 0, hoek: h, s, dicht: true}, samen: `W = F·s·cos α = ${F}·${s}·cos ${h}° = ${k(W)} J.`, stappen: [
      getal('Hoe groot is het deel van de kracht in de richting van de beweging?', F * Math.cos(h * RAD), 'N', 'F_x = F·cos α', {dicht: false}, h ? [[F * Math.sin(h * RAD), 'Dat is het deel omhoog. Gebruik de cosinus.'], [F, 'Alleen het deel langs de grond telt.']] : []),
      getal('Bereken de arbeid in J.', W, 'J', 'W = F_x·s', {klaar: true}, h ? [[F * s, 'Vermenigvuldig met cos α.'], [F * s * Math.sin(h * RAD), 'Gebruik de cosinus.']] : [])]};
  },
  remmen(nv, r) {
    const m = kies([800, 1000, 1200, 1500], r), v = kies([10, 15, 20, 25, 30], r), F = kies([4000, 5000, 6000, 8000], r), E = Ek(m, v), s = E / F;
    return {tag: 'remweg', prompt: `Een auto van ${m} kg rijdt ${v} m/s. De remkracht is ${k(F / 1000)} kN. De auto remt tot stilstand.`, beeld: {scene: 'rem', m, v, F, dicht: true}, samen: `½·m·v² = ${k(E / 1000)} kJ. s = E/F = ${k(s)} m.`, stappen: [
      getal('Bereken de bewegingsenergie in kJ.', E / 1000, 'kJ', 'E_k = ½·m·v². 1 kJ is 1000 J.', {}, [[2 * E / 1000, 'Vergeet ½ niet.'], [m * v / 2000, 'Kwadrateer de snelheid.'], [E, 'Dat is in J. De vraag is in kJ.']]),
      getal('Bereken de remweg in m.', s, 'm', 'De remkracht zet alle bewegingsenergie om in warmte: F·s = E_k.', {dicht: false, klaar: true}, [[F / E, 'Deel de energie door de kracht.'], [s / 1000, 'Reken kJ en kN om naar J en N.']]),
      keuze('De auto rijdt twee keer zo snel. Wat gebeurt er met de remweg?', 'vier keer zo lang', ['twee keer zo lang', 'even lang'], r, {hint: 'In de bewegingsenergie staat v in het kwadraat.'})]};
  },
  behoud(nv, r) {
    const m = kies([200, 250, 400, 500], r), h = kies([10, 12, 15, 20, 25], r), v0 = Math.sqrt(2 * G * h), v = Math.floor(v0 * kies([.8, .85, .9], r)), E = Ez(m, h), Q = E - Ek(m, v), h2 = h * .25, Fw = Q / rit(h, h2, m, 1).find(p => p.x >= 18).Q;   // de wrijving die bij de gemeten snelheid hoort
    return {tag: 'behoud van energie', prompt: `Een karretje van ${m} kg start vanuit stilstand op een heuvel van ${h} m. Beneden is de gemeten snelheid ${v} m/s. g = 9,81 m/s².`, beeld: {scene: 'heuvel', h1: h, h2, m, Fw: 0, dicht: true}, samen: `Zonder wrijving v = √(2·g·h) = ${k(v0)} m/s. Er is ${k(Q / 1000)} kJ omgezet in warmte.`, stappen: [
      getal('Hoe groot is de zwaarte-energie boven, in kJ?', E / 1000, 'kJ', 'E_z = m·g·h', {}, [[E, 'Dat is in J. De vraag is in kJ.'], [m * h / 1000, 'Vermenigvuldig met g.']]),
      getal('Hoe groot zou de snelheid beneden zijn zonder wrijving, in m/s?', v0, 'm/s', 'm·g·h = ½·m·v², dus v = √(2·g·h)', {dicht: false}, [[G * h, 'Trek nog de wortel uit 2·g·h.'], [Math.sqrt(G * h), 'Vergeet de 2 niet.'], [2 * G * h, 'Trek nog de wortel.']]),
      getal('Hoeveel kJ is er omgezet in warmte?', Q / 1000, 'kJ', 'Q = E_z − E_k, met de gemeten snelheid.', {klaar: true, Fw}, [[Ek(m, v) / 1000, 'Dat is de bewegingsenergie. Trek die af van de zwaarte-energie.']], {tol: .04})]};
  },
  veer(nv, r) {
    const C = kies([200, 400, 500, 800], r), cm = kies([5, 8, 10, 15, 20], r), m = kies([.1, .2, .25, .5], r), u = cm / 100, E = Ev(C, u), v = veerSnelheid(C, u, m), F = C * u;
    return {tag: 'veerenergie', prompt: `Je drukt een veer met ${k(F)} N precies ${cm} cm in. De veer schiet een karretje van ${k(m)} kg weg. Er is geen wrijving.`, beeld: {scene: 'veer', C, u, m, dicht: true}, samen: `C = F/u = ${k(C)} N/m. E = ½·C·u² = ${k(E)} J. v = ${k(v)} m/s.`, stappen: [
      getal('Bereken de veerconstante in N/m.', C, 'N/m', 'F = C·u, met u in meter.', {}, [[F / cm, 'Reken cm om naar m.'], [F * u, 'Deel de kracht door de indrukking.']]),
      getal('Bereken de veerenergie in J.', E, 'J', 'E_v = ½·C·u²', {dicht: false}, [[2 * E, 'Vergeet ½ niet. De kracht loopt op van nul tot F.'], [.5 * C * u, 'Kwadrateer u.']]),
      getal('Bereken de snelheid van het karretje in m/s.', v, 'm/s', '½·m·v² = E_v, dus v = √(2·E/m)', {klaar: true}, [[2 * E / m, 'Trek nog de wortel.'], [Math.sqrt(E / m), 'Vergeet de 2 niet.']], {tol: .03})]};
  },
  vermogen(nv, r) {
    if (r() < .5) { const kmh = kies([54, 72, 90, 108], r), v = kmh / 3.6, F = kies([300, 400, 500, 600], r), P = F * v; return {tag: 'P = F · v', prompt: `Een auto rijdt met een constante snelheid van ${kmh} km/h. De totale weerstand is ${F} N.`, beeld: {scene: 'auto', v, Fw: F, dicht: true}, samen: `De motorkracht is ook ${F} N. P = F·v = ${F}·${v} = ${k(P / 1000)} kW.`, stappen: [
      keuze('Hoe groot is de motorkracht?', `${F} N`, [`groter dan ${F} N`, `kleiner dan ${F} N`, '0 N'], r, {hint: 'De snelheid is constant. De krachten zijn dan in evenwicht.', toon: {krachten: true}}), getal('Bereken de snelheid in m/s.', v, 'm/s', 'Deel km/h door 3,6.', {}, [[kmh * 3.6, 'Deel door 3,6.']]),
      getal('Bereken het vermogen in kW.', P / 1000, 'kW', 'P = F·v, met v in m/s.', {dicht: false, klaar: true}, [[F * kmh / 1000, 'Gebruik de snelheid in m/s.'], [P, 'Dat is in W. De vraag is in kW.']])]}; }
    const m = kies([50, 60, 70, 80], r), h = kies([3, 6, 9, 12], r), t = kies([5, 8, 10, 15, 20], r), P = Ez(m, h) / t; return {tag: 'P = W / t', prompt: `Een leerling van ${m} kg loopt in ${t} s een trap op. Boven is de leerling ${h} m hoger. g = 9,81 m/s².`, beeld: {scene: 'trap', m, h, t, dicht: true}, samen: `W = m·g·h = ${k(Ez(m, h))} J. P = W/t = ${k(P)} W.`, stappen: [
      getal('Hoeveel arbeid is er minstens nodig, in J?', Ez(m, h), 'J', 'W = m·g·h', {}, [[m * h, 'Vermenigvuldig met g.']]), getal('Bereken het vermogen in W.', P, 'W', 'P = W/t', {dicht: false, klaar: true}, [[Ez(m, h) * t, 'Deel door de tijd.']])]};
  },
  worp(nv, r) {
    if (r() < .5) { const h = kies([1.25, 1.8, 5, 10, 20, 45], r), v = kies([2, 4, 5, 8, 10, 15], r), W = worp(v, 0, h), ve = Math.hypot(v, G * W.T); return {tag: 'horizontale worp', prompt: `Een bal gaat horizontaal van een rand af met ${v} m/s. De rand is ${k(h)} m hoog. Reken zonder luchtweerstand, met g = 9,81 m/s².`, beeld: {scene: 'worp', v, hoek: 0, h, dicht: true}, samen: `t = √(2·h/g) = ${k(W.T)} s. x = ${v}·${k(W.T)} = ${k(W.ver)} m. v = ${k(ve)} m/s.`, stappen: [
      getal('Hoeveel seconden duurt de val?', W.T, 's', 'Verticaal is het een vrije val: h = ½·g·t².', {}, [[2 * h / G, 'Trek nog de wortel.'], [h / v, 'De horizontale snelheid bepaalt de valtijd niet.']], {tol: .03}),
      getal('Hoeveel meter komt de bal horizontaal verder?', W.ver, 'm', 'Horizontaal blijft de snelheid gelijk: x = v·t.', {dicht: false}, [], {tol: .03}),
      getal('Met welke snelheid raakt de bal de grond, in m/s?', ve, 'm/s', 'Gebruik energie: ½·v² = ½·v₀² + g·h.', {klaar: true}, [[v + G * W.T, 'De snelheden staan loodrecht op elkaar. Gebruik Pythagoras.'], [G * W.T, 'Dat is alleen de verticale snelheid.']], {tol: .03})]}; }
    const v = kies([10, 12, 15, 20], r), hoek = kies([30, 40, 50, 60], r), W = worp(v, hoek, 0); return {tag: 'kogelbaan', prompt: `Je schopt een bal weg met ${v} m/s, onder een hoek van ${hoek}° met de grond. Reken zonder luchtweerstand, met g = 9,81 m/s².`, beeld: {scene: 'worp', v, hoek, h: 0, dicht: true}, samen: `v_x = ${k(W.vx)} m/s, v_y = ${k(W.vy)} m/s en de top ligt op ${k(W.top)} m.`, stappen: [
      getal('Bereken de verticale beginsnelheid in m/s.', W.vy, 'm/s', 'v_y = v·sin α', {pijlen: true}, [[W.vx, 'Dat is de horizontale snelheid.']], {tol: .03}),
      keuze('Hoe groot is de snelheid in het hoogste punt?', `${k(W.vx)} m/s`, ['0 m/s', `${v} m/s`], r, {hint: 'Alleen de verticale snelheid is daar nul.', foutbij: {'0 m/s': 'De bal beweegt daar nog horizontaal.'}}),
      getal('Hoe hoog komt de bal, in m?', W.top, 'm', 'v_y² = 2·g·h', {dicht: false, klaar: true}, [[v * v / 2 / G, 'Gebruik alleen de verticale snelheid.'], [W.vy / 2 / G, 'Kwadrateer v_y.']], {tol: .04})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
