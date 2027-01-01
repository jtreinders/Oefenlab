/* Bewegingsvergelijkingen – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/mechanica-hoger-onderwijs.test.mjs. SI-eenheden, hoeken in graden waar dat erbij staat. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}], vanaf = () => true;
export const G = 9.81, rad = Math.PI / 180;

/* ---------- natuurkunde ---------- */
/** Blok op een helling: blijft het liggen, en zo niet, wat is de versnelling? */
export function helling(hoek, mus, muk) { const a = hoek * rad, glijdt = Math.tan(a) > mus + 1e-9; return {glijdt, a: glijdt ? G * (Math.sin(a) - muk * Math.cos(a)) : 0, fw: glijdt ? muk * Math.cos(a) : Math.sin(a), n: Math.cos(a)}; }
/** Blok m1 op tafel (wrijving mu), via een katrol verbonden met hangend blok m2. */
export function tafel(m1, m2, mu) { const beweegt = m2 > mu * m1, a = beweegt ? G * (m2 - mu * m1) / (m1 + m2) : 0; return {beweegt, a, T: m2 * (G - a), fw: beweegt ? mu * m1 * G : m2 * G}; }
/** Val met weerstand F = k·v (soort 'lin') of F = c·v² ('kwad'); k is de evenredigheidsconstante. */
export function val(m, k, soort) {
  const ve = soort === 'lin' ? m * G / k : Math.sqrt(m * G / k), tau = ve / G;
  return {ve, tau, v: soort === 'lin' ? t => ve * (1 - Math.exp(-t / tau)) : t => ve * Math.tanh(t / tau), y: soort === 'lin' ? t => ve * (t - tau * (1 - Math.exp(-t / tau))) : t => ve * tau * (Math.log1p(Math.exp(-2 * t / tau)) + t / tau - Math.LN2)};
}
/** Karretje in een looping: kleinste snelheid onderaan, en normaalkracht gedeeld door m·g bij hoek h (0 = onderaan). */
export const loopMin = R => Math.sqrt(5 * G * R), loopTop = R => Math.sqrt(G * R);
export const loopN = (v0, R, h) => (v0 * v0 - 2 * G * R * (1 - Math.cos(h))) / (G * R) + Math.cos(h);
/** Verhoogde bocht: hoek zonder wrijving en nodige wrijvingscoëfficiënt (positief = wrijving wijst langs de weg omlaag). */
export const bochtHoek = (v, r) => Math.atan(v * v / (r * G)) / rad;
export const bochtMu = (v, r, hoek) => { const a = v * v / r, h = hoek * rad; return (a * Math.cos(h) - G * Math.sin(h)) / (a * Math.sin(h) + G * Math.cos(h)); };
/** Raket: m0 startmassa, b brandstof, u uitstroomsnelheid, T brandtijd, g valversnelling. */
export const raket = (m0, b, u, T, g = 0) => { const q = b / T, v = t => { const s = Math.min(t, T); return u * Math.log(m0 / (m0 - q * s)) - g * t; }; return {q, F: q * u, v, eind: u * Math.log(m0 / (m0 - b)), a0: q * u / m0 - g}; };
export const coriolis = (w, v) => 2 * w * v;

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'vector', titel: 'Van plaats naar versnelling', ex: 'v = dr/dt, a = dv/dt', desc: 'Differentieer een plaatsvector per richting.'},
  {id: 'schil', titel: 'Langs en dwars op de baan', ex: 'a_t = dv/dt, a_n = v²/r', desc: 'Splits de versnelling in een bocht.'},
  {id: 'helling', titel: 'Helling met wrijving', ex: 'F_w ≤ μ_s·F_n', desc: 'Blijft het blok liggen? Zo niet, bereken de versnelling.'},
  {id: 'touw', titel: 'Verbonden voorwerpen', ex: 'ΣF = m·a per voorwerp', desc: 'Twee vergelijkingen, twee onbekenden: a en de spankracht.'},
  {id: 'weerstand', titel: 'Weerstand en eindsnelheid', ex: 'm·dv/dt = m·g − k·v', desc: 'Bereken de eindsnelheid, de tijdconstante of de versnelling.'},
  {id: 'cirkel', titel: 'Looping en verhoogde bocht', ex: 'ΣF_n = m·v²/r', desc: 'Kies de as naar het middelpunt.'},
  {id: 'raket', titel: 'De raket', ex: 'Δv = u·ln(m_0/m)', desc: 'Reken met een massa die steeds kleiner wordt.'},
  {id: 'coriolis', titel: 'In een draaiend stelsel', ex: 'a_c = 2·Ω·v', desc: 'Welke kant buigt de baan op, en hoe sterk?'}
];
export const levelsVoor = () => LEVELS;
const k = komma;
const MAKERS = {
  vector(r) {
    const a = kies([.5, 1, 1.5, 2], r), b = kies([1, 2, 3, 4], r), t = kies([1, 2, 3], r), p = {a, n: 3, b, m: 2, t}, vx = 3 * a * t * t, vy = 2 * b * t, ax = 6 * a * t, ay = 2 * b;
    const beeld = {scene: 'koorde', ...p, stil: true}, tekst = `De plaats van een punt is x = ${a === 1 ? '' : k(a) + '·'}t³ en y = ${b === 1 ? '' : k(b) + '·'}t², in meter en seconde.`;
    if (r() < .6) return {tag: 'snelheid', prompt: `${tekst} Bereken de grootte van de snelheid op t = ${t} s.`, beeld, samen: `v = (${k(vx)}; ${k(vy)}) m/s, dus v = √(${k(vx)}² + ${k(vy)}²) = ${k(Math.hypot(vx, vy))} m/s.`, stappen: [
      getal('Bereken v_x.', vx, 'm/s', `v_x = dx/dt = 3·${k(a)}·t²`, {}, [[a * t ** 3, 'Dat is de plaats. Differentieer eerst.'], [ax, 'Dat is de versnelling. Differentieer één keer.']]), getal('Bereken v_y.', vy, 'm/s', `v_y = dy/dt = 2·${k(b)}·t`, {}, [[b * t * t, 'Dat is de plaats. Differentieer eerst.']]),
      getal('Bereken de grootte van de snelheid.', Math.hypot(vx, vy), 'm/s', 'De richtingen staan loodrecht op elkaar: gebruik Pythagoras.', {klaar: true}, [[vx + vy, 'Tel de componenten niet gewoon op. Gebruik Pythagoras.']])]};
    return {tag: 'versnelling', prompt: `${tekst} Bereken de grootte van de versnelling op t = ${t} s.`, beeld: {...beeld, wat: 'a'}, samen: `a = (${k(ax)}; ${k(ay)}) m/s², dus a = ${k(Math.hypot(ax, ay))} m/s².`, stappen: [
      getal('Bereken a_x.', ax, 'm/s²', `Differentieer twee keer: a_x = 6·${k(a)}·t`, {}, [[vx, 'Dat is de snelheid. Differentieer nog een keer.']]), getal('Bereken a_y.', ay, 'm/s²', `Differentieer twee keer: a_y = 2·${k(b)}`, {}, [[vy, 'Dat is de snelheid. Differentieer nog een keer.']]),
      getal('Bereken de grootte van de versnelling.', Math.hypot(ax, ay), 'm/s²', 'Gebruik Pythagoras.', {klaar: true}, [[ax + ay, 'Tel de componenten niet gewoon op.']])]};
  },
  schil(r) {
    const v = kies([10, 12, 15, 20, 25], r), R = kies([40, 50, 60, 80, 100], r), at = kies([1, 1.5, 2, 2.5, 3], r), rem = r() < .5, an = v * v / R, a = Math.hypot(an, at);
    return {tag: 'a_t en a_n', prompt: `Een auto rijdt met ${v} m/s door een bocht met straal ${R} m. Hij ${rem ? 'remt' : 'trekt op'}: zijn snelheid ${rem ? 'daalt' : 'stijgt'} elke seconde met ${k(at)} m/s.`, beeld: {scene: 'bochtpunt', an, at: rem ? -at : at, v}, samen: `a_n = v²/r = ${k(an)} m/s² en a_t = ${rem ? '−' : ''}${k(at)} m/s². Samen: a = ${k(a)} m/s².`, stappen: [
      keuze('Waar wijst de versnelling naartoe?', rem ? 'schuin naar binnen en naar achter' : 'schuin naar binnen en naar voren', ['precies naar het middelpunt', 'precies langs de baan', 'schuin naar binnen en naar voren', 'schuin naar binnen en naar achter', 'naar buiten'], r, {hint: 'Een bocht geeft een deel naar het middelpunt. Optrekken geeft een deel vooruit, remmen een deel achteruit.'}),
      getal('Bereken de normaalcomponent a_n.', an, 'm/s²', 'a_n = v²/r', {toonN: true}, [[v / R, 'Kwadrateer de snelheid.'], [at, 'Dat is de tangentiële component.']]),
      getal('Bereken de totale versnelling.', a, 'm/s²', 'a_t en a_n staan loodrecht op elkaar.', {klaar: true}, [[an + at, 'Gebruik Pythagoras.']])]};
  },
  helling(r) {
    const hoek = kies([10, 15, 20, 25, 30, 35, 40], r), mus = kies([.3, .4, .5, .6], r), muk = +(mus - kies([.05, .1, .15], r)).toFixed(2), H = helling(hoek, mus, muk), g = Math.tan(hoek * rad);
    if (Math.abs(g - mus) < .03) return MAKERS.helling(r);
    const beeld = {scene: 'helling', hoek, mus, muk}, prompt = `Je legt een blok op een helling van ${hoek}°. De statische wrijvingscoëfficiënt is ${k(mus)}, de kinetische is ${k(muk)}.`;
    const eerst = keuze('Wat doet het blok?', H.glijdt ? 'het gaat glijden' : 'het blijft liggen', ['het gaat glijden', 'het blijft liggen', 'dat hangt van de massa af'], r, {hint: `Het blok blijft liggen zolang tan α ≤ μ_s. Hier is tan ${hoek}° = ${k(g)}.`, foutbij: {'dat hangt van de massa af': 'De massa staat aan beide kanten en valt weg.'}, toon: {weet: true}});
    if (!H.glijdt) return {tag: 'statische wrijving', prompt, beeld, samen: `tan ${hoek}° = ${k(g)} is kleiner dan ${k(mus)}: het blok blijft liggen. De wrijving is ${k(Math.sin(hoek * rad))} keer het gewicht, niet het maximum.`, stappen: [eerst,
      getal('Hoe groot is de wrijvingskracht, als deel van het gewicht? Bereken F_w/(m·g).', Math.sin(hoek * rad), '', 'Het blok ligt stil. De wrijving is dus gelijk aan de component van de zwaartekracht langs de helling: m·g·sin α.', {klaar: true}, [[mus * Math.cos(hoek * rad), 'Dat is het maximum. Zolang het blok stilligt, is de wrijving kleiner.'], [Math.cos(hoek * rad), 'Dat is de component loodrecht op de helling.']])]};
    return {tag: 'kinetische wrijving', prompt, beeld, samen: `a = g·(sin α − μ_k·cos α) = ${k(H.a)} m/s².`, stappen: [eerst, getal('Bereken de versnelling.', H.a, 'm/s²', `a = g·(sin α − μ_k·cos α), met g = 9,81 m/s² en μ_k = ${k(muk)}.`, {klaar: true}, [[G * Math.sin(hoek * rad), 'Trek de wrijving er nog af.'], [G * (Math.sin(hoek * rad) - mus * Math.cos(hoek * rad)), 'Het blok glijdt. Gebruik de kinetische coëfficiënt.']])]};
  },
  touw(r) {
    const m1 = kies([2, 3, 4, 5, 6], r), m2 = kies([1, 2, 3, 4, 5], r), mu = kies([0, .1, .2, .25, .3], r); if (m2 <= mu * m1 * 1.3) return MAKERS.touw(r);
    const S = tafel(m1, m2, mu);
    return {tag: 'spankracht', prompt: `Blok 1 (${m1} kg) ligt op een tafel${mu ? ` met μ_k = ${k(mu)}` : ' zonder wrijving'}. Een touw loopt over een lichte katrol naar blok 2 (${m2} kg), dat vrij hangt. De blokken bewegen. Neem g = 9,81 m/s².`, beeld: {scene: 'tafel', m1, m2, mu}, samen: `a = g·(m_2 − μ·m_1)/(m_1 + m_2) = ${k(S.a)} m/s². De spankracht is m_2·(g − a) = ${k(S.T)} N.`, stappen: [
      keuze('Wat weet je van de spankracht?', 'kleiner dan het gewicht van blok 2', ['gelijk aan het gewicht van blok 2', 'groter dan het gewicht van blok 2', 'nul'], r, {hint: 'Blok 2 versnelt omlaag. Welke kracht op blok 2 is dan het grootst?'}),
      getal('Bereken de versnelling.', S.a, 'm/s²', `Neem de blokken samen: ${mu ? 'm_2·g − μ·m_1·g' : 'm_2·g'} = (m_1 + m_2)·a.`, {toonA: true}, [[G * (m2 - mu * m1) / m1, 'Ook blok 2 moet versnellen. Deel door de totale massa.'], [G * m2 / (m1 + m2), mu ? 'Trek de wrijving er nog af.' : ''], [G, 'Het touw houdt blok 2 tegen.']]),
      getal('Bereken de spankracht.', S.T, 'N', 'Kijk alleen naar blok 2: m_2·g − F_s = m_2·a.', {klaar: true}, [[m2 * G, 'Dan zou blok 2 niet versnellen.'], [m2 * S.a, 'Dat is de nettokracht op blok 2.'], [m2 * (G + S.a), 'Blok 2 versnelt omlaag. De spankracht is dus kleiner dan het gewicht.']])]};
  },
  weerstand(r) {
    const t = r();
    if (t < .4) { const m = kies([60, 70, 80, 90, 100], r), c = kies([.2, .25, .3, .4, 20, 25, 30], r), W = val(m, c, 'kwad'); return {tag: 'eindsnelheid', prompt: `Een parachutist (samen ${m} kg) valt met weerstand F = c·v². Hier is c = ${k(c)} kg/m, met de parachute ${c < 1 ? 'dicht' : 'open'}. Bereken de eindsnelheid.`, beeld: {scene: 'val', m, k: c, soort: 'kwad'}, samen: `Bij de eindsnelheid is m·g = c·v², dus v = √(m·g/c) = ${k(W.ve)} m/s.`, stappen: [
      keuze('Wat geldt bij de eindsnelheid?', 'dv/dt = 0', ['v = 0', 'F = 0 voor elke kracht', 'dv/dt = g'], r, {hint: 'De snelheid verandert niet meer.'}), getal('Bereken de eindsnelheid.', W.ve, 'm/s', 'Zet dv/dt op nul: m·g = c·v².', {klaar: true}, [[m * G / c, 'Trek nog de wortel.'], [Math.sqrt(m / c), 'Vergeet g niet.']])]}; }
    const m = kies([.002, .004, .005, .008, .01], r), kk = kies([.02, .04, .05, .1], r), W = val(m, kk, 'lin');
    if (t < .7) return {tag: 'tijdconstante', prompt: `Een kogeltje van ${k(m * 1000)} g zakt in olie. De weerstand is F = k·v met k = ${k(kk)} kg/s. Verwaarloos de opwaartse kracht.`, beeld: {scene: 'val', m, k: kk, soort: 'lin'}, samen: `τ = m/k = ${k(W.tau)} s en v_e = g·τ = ${k(W.ve)} m/s. Na 3τ is ${k(95)} % bereikt.`, stappen: [
      getal('Bereken de tijdconstante.', W.tau, 's', 'm·dv/dt = m·g − k·v. Deel door k: de tijdconstante is m/k. Reken met kg.', {}, [[kk / m, 'Je hebt m en k omgewisseld.'], [m * 1000 / kk, 'Reken met de massa in kg.']]), getal('Bereken de eindsnelheid.', W.ve, 'm/s', 'Zet dv/dt op nul: m·g = k·v.', {klaar: true}, [[Math.sqrt(m * G / kk), 'De weerstand is hier evenredig met v, niet met v².']])]};
    const q = kies([.25, .5, .75], r), lin = r() < .5; return {tag: 'versnelling', prompt: `Een voorwerp valt met weerstand evenredig met ${lin ? 'v' : 'v²'}. De snelheid is ${100 * q} % van de eindsnelheid. Hoe groot is de versnelling?`, beeld: {scene: 'val', m: 1, k: lin ? 1 : .1, soort: lin ? 'lin' : 'kwad', tip: q}, samen: `a = g·(1 − ${lin ? k(q) : k(q) + '²'}) = ${k(G * (1 - (lin ? q : q * q)))} m/s².`, stappen: [
      getal('Hoe groot is de weerstand, als deel van het gewicht?', lin ? q : q * q, '', `Bij de eindsnelheid is de weerstand gelijk aan het gewicht. De weerstand is evenredig met ${lin ? 'v' : 'v²'}.`, {}, [[lin ? q * q : q, `De weerstand is evenredig met ${lin ? 'v' : 'v²'}.`]]), getal('Bereken de versnelling.', G * (1 - (lin ? q : q * q)), 'm/s²', 'm·a = m·g − F_w', {klaar: true}, [[G * (lin ? q : q * q), 'Dat is het deel dat de weerstand opheft. Trek het van g af.']])]};
  },
  cirkel(r) {
    const t = r();
    if (t < .5) { const R = kies([2, 3, 4, 5, 6, 8, 10, 12], r), onder = r() < .5; return {tag: 'looping', prompt: `Een karretje rijdt zonder wrijving en zonder motor door een looping met straal ${R} m. Hoe snel moet het onderaan minstens rijden om de baan nergens los te laten?`, beeld: {scene: 'looping', R, v0: 1.0001 * loopMin(R)}, samen: `Bovenaan is v² = g·R, dus v = ${k(loopTop(R))} m/s. Onderaan is v² = 5·g·R, dus v = ${k(loopMin(R))} m/s.`, stappen: [
      keuze('Wat geldt in het hoogste punt, als het karretje de baan net niet loslaat?', 'F_n = 0', ['v = 0', 'F_z = 0', 'F_n = m·g'], r, {hint: 'Net niet loslaten betekent: de baan duwt niet meer.', foutbij: {'v = 0': 'Dan valt het karretje recht omlaag. Het moet nog rijden.'}}),
      getal('Bereken de snelheid in het hoogste punt.', loopTop(R), 'm/s', 'Alleen de zwaartekracht houdt het karretje in de cirkel: m·g = m·v²/R.', {toonV: true}, [[G * R, 'Trek nog de wortel.'], [Math.sqrt(2 * G * R), 'Er geldt m·g = m·v²/R, zonder factor 2.']]),
      getal('Bereken de snelheid onderaan.', loopMin(R), 'm/s', 'Energiebehoud over de hoogte 2R: v_onder² = v_boven² + 4·g·R.', {klaar: true}, [[2 * Math.sqrt(G * R), 'Je vergeet de snelheid die bovenaan nodig is.'], [Math.sqrt(3 * G * R), 'Het hoogteverschil is 2R, niet R.']])]}; }
    const v = kies([15, 20, 25, 30], r), R = kies([80, 100, 150, 200, 250], r), h = bochtHoek(v, R); if (h > 42) return MAKERS.cirkel(r);
    if (t < .8) return {tag: 'verhoogde bocht', prompt: `Een bocht met straal ${R} m is schuin aangelegd. Bij ${v} m/s is er geen wrijving nodig. Bereken de hellingshoek.`, beeld: {scene: 'bocht', v, r: R, hoek: h, dicht: true}, samen: `tan β = v²/(r·g) = ${k(v * v / R / G)}, dus β = ${k(h)}°.`, stappen: [
      keuze('Welke kracht levert de versnelling naar het middelpunt?', 'de horizontale component van de normaalkracht', ['de zwaartekracht', 'de hele normaalkracht', 'de motorkracht'], r, {hint: 'De versnelling is horizontaal. Welke kracht heeft een horizontaal deel?'}),
      getal('Bereken tan β.', v * v / R / G, '', 'Deel F_n·sin β = m·v²/r door F_n·cos β = m·g.', {}, [[R * G / v / v, 'Je hebt omgekeerd gedeeld.']]), getal('Bereken de hoek.', h, '°', 'Gebruik de inverse tangens.', {klaar: true, dicht: false})]};
    const an = v * v / R; return {tag: 'vlakke bocht', prompt: `Een auto rijdt met ${v} m/s door een vlakke bocht met straal ${R} m. Hoe groot moet de statische wrijvingscoëfficiënt minstens zijn?`, beeld: {scene: 'bocht', v, r: R, hoek: 0}, samen: `μ_s·m·g = m·v²/r, dus μ_s = v²/(r·g) = ${k(an / G)}.`, stappen: [
      getal('Bereken de versnelling naar het middelpunt.', an, 'm/s²', 'a_n = v²/r', {}, [[v / R, 'Kwadrateer de snelheid.']]), getal('Bereken de kleinste μ_s.', an / G, '', 'De wrijving is hoogstens μ_s·m·g en moet m·v²/r leveren.', {klaar: true}, [[G / an, 'Je hebt omgekeerd gedeeld.']])]};
  },
  raket(r) {
    const u = kies([2500, 3000, 3500, 4000, 4400], r), m0 = kies([200, 300, 400, 500], r), deel = kies([.6, .7, .75, .8, .9], r), b = Math.round(m0 * deel), T = kies([100, 120, 150, 200], r), S = raket(m0 * 1000, b * 1000, u, T, G);
    if (r() < .5) return {tag: 'Δv', prompt: `Een rakettrap van ${m0} ton bestaat voor ${b} ton uit brandstof. De uitstroomsnelheid is ${u} m/s. Bereken de grootst mogelijke snelheidstoename in de vrije ruimte.`, beeld: {scene: 'raket', m0, b, u, T, g: 0}, samen: `Δv = u·ln(m_0/m) = ${u}·ln(${k(m0 / (m0 - b))}) = ${k(S.eind)} m/s.`, stappen: [
      getal('Hoe groot is de massa als de brandstof op is?', m0 - b, 'ton', 'Trek de brandstof van de startmassa af.', {}, [[b, 'Dat is de brandstof.']]), getal('Bereken Δv.', S.eind, 'm/s', 'Δv = u·ln(m_0/m_eind). Gebruik de natuurlijke logaritme.', {klaar: true}, [[u * Math.log10(m0 / (m0 - b)), 'Gebruik ln, niet log.'], [u * b / m0, 'De massa verandert tijdens het branden. Je moet integreren: dat geeft een logaritme.'], [u * b / (m0 - b), 'De massa verandert tijdens het branden. Je moet integreren: dat geeft een logaritme.']])]};
    const q = b * 1000 / T; if (S.a0 < .8) return MAKERS.raket(r);
    return {tag: 'stuwkracht', prompt: `Een raket van ${m0} ton staat rechtop. Hij verbrandt ${b} ton brandstof in ${T} s. De uitstroomsnelheid is ${u} m/s. Bereken de versnelling direct na de start.`, beeld: {scene: 'raket', m0, b, u, T, g: G}, samen: `De stuwkracht is q·u = ${k(S.F / 1e6)} MN. a = F/m_0 − g = ${k(S.a0)} m/s².`, stappen: [
      getal('Hoeveel gas stroomt er per seconde uit?', q, 'kg/s', 'Deel de brandstof in kg door de brandtijd.', {}, [[b / T, 'Reken de ton om naar kg.']]), getal('Bereken de stuwkracht in MN.', S.F / 1e6, 'MN', 'F = q·u. Eén MN is 10⁶ N.', {}, [[S.F, 'Dat is in N.']]), getal('Bereken de versnelling.', S.a0, 'm/s²', 'm_0·a = F − m_0·g', {klaar: true}, [[S.F / m0 / 1000, 'Trek de valversnelling er nog af.']])]};
  },
  coriolis(r) {
    const tegen = r() < .5, naar = tegen ? 'naar rechts' : 'naar links', w = kies([.2, .3, .5, .8, 1], r), v = kies([1, 1.5, 2, 3, 4], r), beeld = {scene: 'draaischijf', w: tegen ? w : -w, v};
    if (r() < .55) return {tag: 'schijf', prompt: `Je staat op een draaischijf die ${tegen ? 'tegen de klok in' : 'met de klok mee'} draait met ${k(w)} rad/s, van boven gezien. Je rolt een bal met ${k(v)} m/s vanaf het midden naar buiten.`, beeld: {...beeld, dicht: true}, samen: `Voor jou buigt de bal ${naar}. De coriolisversnelling is 2·Ω·v = ${k(2 * w * v)} m/s².`, stappen: [
      keuze('Welke kant buigt de bal op, voor iemand op de schijf?', naar, ['naar rechts', 'naar links', 'nergens heen'], r, {hint: 'Van buiten gezien gaat de bal rechtdoor en draait de schijf eronder weg.', foutbij: {'nergens heen': 'Dat ziet iemand die naast de schijf staat.'}, toon: {dicht: false}}),
      getal('Bereken de coriolisversnelling.', 2 * w * v, 'm/s²', 'a_c = 2·Ω·v als v loodrecht op de draaias staat.', {klaar: true}, [[w * v, 'Vergeet de factor 2 niet.'], [w * w * v, 'Er geldt a_c = 2·Ω·v.']])]};
    const br = kies([30, 45, 52, 60], r), noord = r() < .6, vv = kies([20, 50, 100, 250], r), ac = 2 * 7.292e-5 * vv * Math.sin(br * rad) * 1000;
    return {tag: 'aarde', prompt: `Een ${vv >= 100 ? 'vliegtuig' : 'luchtstroom'} beweegt met ${vv} m/s over ${br}° ${noord ? 'noorderbreedte' : 'zuiderbreedte'}. De aarde draait met Ω = 7,29·10⁻⁵ rad/s.`, beeld: {scene: 'draaischijf', w: noord ? .5 : -.5, v: 2, aarde: true, dicht: true}, samen: `Op het ${noord ? 'noordelijk halfrond is de afwijking naar rechts' : 'zuidelijk halfrond is de afwijking naar links'}. a_c = 2·Ω·v·sin φ = ${k(ac)} mm/s².`, stappen: [
      keuze('Naar welke kant is de afwijking?', noord ? 'naar rechts' : 'naar links', ['naar rechts', 'naar links', 'alleen omlaag'], r, {hint: 'Kijk van boven op de Noordpool: daar draait de aarde tegen de klok in. Boven de Zuidpool is het andersom.', toon: {dicht: false}}),
      getal('Bereken de horizontale coriolisversnelling in mm/s².', ac, 'mm/s²', `a_c = 2·Ω·v·sin φ. Reken daarna om naar mm/s².`, {klaar: true}, [[ac / 1000, 'Dat is in m/s².'], [ac / 2, 'Vergeet de factor 2 niet.'], [2 * 7.292e-5 * vv * Math.cos(br * rad) * 1000, 'Voor het horizontale deel gebruik je sin φ.']])]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
