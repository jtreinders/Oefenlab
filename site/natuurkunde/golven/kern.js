/* Golven – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/golven.test.mjs.
   Afstanden in m, tijden in s, frequenties in Hz, tenzij de naam iets anders zegt. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'faseverschil, interferentie, het tralie en het dopplereffect'}];
export const vanaf = (nv, min) => nv === 'vwo' || min !== 'vwo';
const TAU = 2 * Math.PI, k = komma;

/* ---------- natuurkunde ---------- */
export const VG = 343, C = 3e5;   // geluid in lucht van 20 °C in m/s; licht in km/s
/** Lopende golf op plaats x en tijd t. ri = 1: naar rechts, −1: naar links. */
export const golf = (x, t, A, lam, f, ri = 1) => A * Math.sin(TAU * (f * t - ri * x / lam));
/** Kant waarop het deeltje op x beweegt: 1 is omhoog. */
export const kant = (x, t, lam, f, ri = 1) => Math.sign(Math.cos(TAU * (f * t - ri * x / lam)));
/** Golflengte van toon n (1 = grondtoon). soort: 'snaar' en 'open' (twee gelijke uiteinden) of 'dicht' (één kant gesloten). */
export const lamToon = (soort, n, L) => soort === 'dicht' ? 4 * L / (2 * n - 1) : 2 * L / n;
/** Vorm van de staande golf: uitwijking op plaats x, tussen −1 en 1. Bij 'dicht' is x = 0 het gesloten uiteinde. */
export const vorm = (soort, n, L, x) => soort === 'dicht' ? Math.sin((2 * n - 1) * Math.PI * x / 2 / L) : soort === 'open' ? Math.cos(n * Math.PI * x / L) : Math.sin(n * Math.PI * x / L);
/** Plaatsen van de knopen en de buiken. */
export function knopen(soort, n, L) {
  const s = lamToon(soort, n, L) / 4, m = Math.round(L / s), K = [], B = [];
  for (let i = 0; i <= m; i++) ((i % 2 === 1) === (soort === 'open') ? K : B).push(i * s);
  return {K, B};
}
/** Punt met afstand a tot de bovenste en b tot de onderste bron; de bronnen staan op (0, ±D/2). */
export const plek = (a, b, D) => { const y = (b * b - a * a) / 2 / D, x2 = a * a - (y - D / 2) ** 2; return {x: Math.sqrt(Math.max(0, x2)), y}; };
/** Hoek (graden) van orde n achter een tralie; N lijnen per mm, golflengte in nm. NaN als de orde niet bestaat. */
export const tralieHoek = (N, nm, n) => Math.asin(n * nm * N * 1e-6) * 180 / Math.PI;
/** Golflengte bij een bewegende bron. rel = snelheid van de bron / golfsnelheid, positief is van je af. */
export const lamDoppler = (lam, rel) => lam * (1 + rel);

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Welke formule/, /\|Hoe groot is de golflengte/, /\|Hoeveel buiken/, /\|Hoeveel halve golflengtes/, /\|Wat zit er bij/, /\|Hoeveel golflengte past/, /\|Bereken de tralieconstante/, /\|Bereken sin/, /\|Hoe groot is Δλ/];
export const LEVELS = [
  {id: 'lopend', titel: 'Golflengte en golfsnelheid', ex: 'v = f · λ', desc: 'Lees de golflengte af. Bereken de golfsnelheid of de frequentie.'},
  {id: 'deeltjes', titel: 'Wat doen de deeltjes?', ex: 'omhoog of omlaag', desc: 'Transversaal of longitudinaal? En welke kant beweegt een deeltje op?'},
  {id: 'snaar', titel: 'Tonen van een snaar', ex: 'ℓ = n · ½λ', desc: 'Tel de buiken en bereken de frequentie.'},
  {id: 'buis', titel: 'Tonen van een buis', ex: 'knoop bij dicht, buik bij open', desc: 'Reken met een staande golf in lucht.'},
  {id: 'fase', titel: 'Faseverschil in een golf', ex: 'Δφ = Δx/λ', desc: 'Bewegen twee punten gelijk of juist tegengesteld?', min: 'vwo'},
  {id: 'interferentie', titel: 'Interferentie', ex: 'wegverschil = n · λ', desc: 'Versterken twee golven elkaar of doven ze elkaar uit?', min: 'vwo'},
  {id: 'tralie', titel: 'Het tralie', ex: 'd · sin α = n · λ', desc: 'Bereken een hoek of de golflengte van licht.', min: 'vwo'},
  {id: 'doppler', titel: 'Dopplereffect', ex: 'Δλ/λ = v/c', desc: 'Bereken hoe snel een ster beweegt.', min: 'vwo'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const VOORBEELD = [['Geluid gaat door de lucht.', 'long'], ['Je beweegt een touw op en neer.', 'trans'], ['Je duwt en trekt aan een lange, slappe veer in de lengterichting.', 'long'], ['Een snaar van een gitaar gaat heen en weer. De golf loopt langs de snaar.', 'trans'], ['Licht gaat door een vacuüm.', 'trans']];
const MAKERS = {
  lopend(nv, r) {
    const t = r();
    if (t < .5) { const lam = kies([.8, 1, 1.2, 1.6, 2], r), T = kies([.2, .25, .4, .5, .8], r), n = Math.floor(4 / lam + 1e-9); return {tag: 'touw', prompt: `Door een touw loopt een golf. Eén trilling duurt ${k(T)} s. Bereken de golfsnelheid.`, beeld: {scene: 'golf', soort: 'trans', lam, f: 1 / T, stil: true}, samen: `λ = ${k(lam)} m en v = λ/T = ${k(lam)}/${k(T)} = ${k(lam / T)} m/s.`, stappen: [
      getal('Hoe groot is de golflengte?', lam, 'm', `Meet van top tot top. Of neem ${n} golven samen: ${k(n * lam)} m.`, {maat: true}, [[lam / 2, 'Dat is een halve golflengte. Ga van top tot top.'], [n * lam, `Dat zijn ${n} golflengtes samen.`]], {tol: .05}),
      getal('Bereken de golfsnelheid.', lam / T, 'm/s', 'In één trillingstijd schuift de golf één golflengte op: v = λ/T.', {klaar: true, stil: false}, [[lam * T, 'Deel door T. f is 1/T.'], [T / lam, 'Je hebt omgekeerd gedeeld.']])]}; }
    if (t < .75) { const f = kies([110, 220, 262, 330, 440, 500, 880, 1000, 2000], r); return {tag: 'geluid', prompt: `Een toon van ${f} Hz gaat door de lucht. De geluidssnelheid is 343 m/s. Bereken de golflengte.`, beeld: {scene: 'golf', soort: 'long', lam: 1.4, f: .6, zonder: true}, samen: `λ = v/f = 343/${f} = ${k(VG / f)} m.`, stappen: [
      keuze('Welke formule heb je nodig?', 'λ = v/f', ['λ = v·f', 'λ = f/v'], r, {hint: 'Begin met v = f·λ en deel links en rechts door f.'}), getal('Bereken de golflengte.', VG / f, 'm', `λ = 343/${f}`, {klaar: true}, [[f / VG, 'Je hebt omgekeerd gedeeld.'], [f * VG, 'Deel de snelheid door de frequentie.']])]}; }
    const [wat, v, lam] = kies([['Watergolven', 1.5, 3], ['Watergolven', 2.4, 4], ['Watergolven', 6.25, 25], ['Radiogolven', 3e8, 3.2], ['Ultrasone golven in water', 1500, .0003], ['Geluidsgolven in lucht', 343, .5]], r), mooi = x => x >= 1e5 ? k(x / 1e6) + ' MHz' : k(x) + ' Hz', groot = v / lam > 1e5, u = groot ? 1e6 : 1;
    return {tag: 'frequentie', prompt: `${wat} hebben een golflengte van ${lam < .01 ? k(lam * 1000) + ' mm' : k(lam) + ' m'} en een snelheid van ${v === 3e8 ? '3,00·10⁸' : k(v)} m/s. Bereken de frequentie${groot ? ' in MHz' : ''}.`, beeld: {scene: 'golf', soort: wat[0] === 'W' || wat[0] === 'R' ? 'trans' : 'long', lam: 1.4, f: .6, zonder: true}, samen: `f = v/λ = ${mooi(v / lam)}.`, stappen: [
      keuze('Welke formule heb je nodig?', 'f = v/λ', ['f = v·λ', 'f = λ/v'], r, {hint: 'Begin met v = f·λ en deel links en rechts door λ.'}), getal('Bereken de frequentie.', v / lam / u, groot ? 'MHz' : 'Hz', groot ? 'Reken alles in m en s. 1 MHz is 1 000 000 Hz.' : 'f = v/λ', {klaar: true}, [[v / lam, groot ? 'Deel nog door 1 000 000.' : ''], [lam / v, 'Je hebt omgekeerd gedeeld.'], [v * lam, 'Deel door de golflengte.']])]};
  },
  deeltjes(nv, r) {
    if (r() < .35) { const [zin, s] = kies(VOORBEELD, r), g = s === 'trans' ? 'loodrecht op de golf' : 'in de richting van de golf'; return {tag: 'soort golf', prompt: `${zin} Wat voor golf is dit?`, beeld: {scene: 'golf', soort: s, lam: 1.4, f: .6, zonder: true, dicht: true}, samen: `De trilling is ${g}. Dit is een ${s === 'trans' ? 'transversale' : 'longitudinale'} golf.`, stappen: [
      keuze('Welke kant op is de trilling?', g, ['loodrecht op de golf', 'in de richting van de golf'], r, {hint: zin.startsWith('Licht') ? 'Bij licht trillen geen deeltjes, maar een elektrisch en een magnetisch veld. Die staan loodrecht op de lichtstraal.' : 'Stel je één deeltje voor. Welke kant gaat dat op? En welke kant gaat de golf op?', toon: {dicht: false}}),
      keuze('Hoe heet deze golf?', s === 'trans' ? 'transversaal' : 'longitudinaal', ['transversaal', 'longitudinaal'], r, {hint: 'Transversaal is dwars op de golf. Longitudinaal is in de lengterichting.'})]}; }
    const lam = kies([1.6, 2, 2.4], r), ri = kies([1, -1], r), q = kies([.12, .38, .62, .88, .5, 1], r), x = lam * (q + (lam < 2 ? 1 : 0)), t0 = 0, om = kant(x, t0, lam, 1, ri), g = om > 0 ? 'omhoog' : 'omlaag';
    return {tag: 'momentopname', prompt: `Dit is een foto van een golf in een touw. De golf loopt naar ${ri > 0 ? 'rechts' : 'links'}. Welke kant beweegt punt P op dat moment op?`, beeld: {scene: 'golf', soort: 'trans', lam, f: .5, ri, P: x, stil: true, zonder: true}, samen: `Punt P beweegt ${g}. Een moment later is de golf een stukje naar ${ri > 0 ? 'rechts' : 'links'} geschoven.`, stappen: [
      keuze('Welke kant beweegt punt P op?', g, ['omhoog', 'omlaag', ri > 0 ? 'naar rechts' : 'naar links'], r, {hint: `Teken de golf een klein stukje verder naar ${ri > 0 ? 'rechts' : 'links'}. Is het touw bij P dan hoger of lager?`, foutbij: {[ri > 0 ? 'naar rechts' : 'naar links']: 'De golf gaat opzij. De deeltjes van het touw gaan op en neer.'}, toon: {straks: true}})]};
  },
  snaar(nv, r) {
    const L = kies([.33, .4, .5, .65, .8, 1, 1.2], r), v = kies([60, 80, 120, 150, 200, 260, 400], r), n = kies([1, 2, 3, 4], r);
    if (r() < .3) { const f1 = kies([82, 110, 147, 196, 220, 330], r), b = kies([1, 2, 3], r), N = ['', 'eerste', 'tweede', 'derde'][b]; return {tag: 'boventoon', prompt: `De grondtoon van een snaar is ${f1} Hz. Bereken de frequentie van de ${N} boventoon.`, beeld: {scene: 'snaar', n: b + 1, L: 1, dicht: true}, samen: `De ${N} boventoon heeft ${b + 1} buiken. f = ${b + 1} · ${f1} = ${(b + 1) * f1} Hz.`, stappen: [
      getal('Hoeveel buiken heeft deze boventoon?', b + 1, 'buiken', 'De grondtoon heeft één buik. Elke boventoon heeft er één meer.', {dicht: false}, [[b, 'De grondtoon heeft al één buik.']], {tol: 0}), getal('Bereken de frequentie.', (b + 1) * f1, 'Hz', 'Meer buiken op dezelfde lengte: de golflengte is kleiner, dus de frequentie groter.', {klaar: true}, [[b * f1, 'Tel de grondtoon mee: die heeft n = 1.']])]}; }
    const lam = 2 * L / n; return {tag: 'snaar', prompt: `Een snaar van ${k(L)} m trilt zoals in het beeld. De golfsnelheid in de snaar is ${v} m/s. Bereken de frequentie.`, beeld: {scene: 'snaar', n, L}, samen: `Er past ${n} keer een halve golflengte op de snaar. λ = ${k(lam)} m en f = v/λ = ${k(v / lam)} Hz.`, stappen: [
      getal('Hoeveel halve golflengtes passen er op de snaar?', n, '', 'Van knoop tot knoop is een halve golflengte. Elke buik is er één.', {}, [[n + 1, 'Dat is het aantal knopen. Tel de buiken.']], {tol: 0}), getal('Hoe groot is de golflengte?', lam, 'm', `ℓ = n·½λ, dus λ = 2ℓ/n = 2·${k(L)}/${n}.`, {maat: true}, [[L / n, 'Dat is een halve golflengte.'], [L, 'Dat is de lengte van de snaar.'], [2 * L * n, 'Deel door het aantal halve golflengtes.']]), getal('Bereken de frequentie.', v / lam, 'Hz', 'f = v/λ', {klaar: true}, [[v * lam, 'Deel door de golflengte.'], [v / L, 'Gebruik de golflengte, niet de lengte van de snaar.']])]};
  },
  buis(nv, r) {
    const soort = kies(['dicht', 'dicht', 'open'], r), L = kies([.2, .25, .3, .4, .5, .6, .85, 1.2], r), n = kies(soort === 'dicht' ? [1, 1, 2, 3] : [1, 2, 3], r), lam = lamToon(soort, n, L), deel = soort === 'dicht' ? {1: '¼', 2: '¾', 3: '1¼'}[n] : {1: '½', 2: '1', 3: '1½'}[n], naam = n === 1 ? 'grondtoon' : `${n === 2 ? 'eerste' : 'tweede'} boventoon`;
    return {tag: soort === 'dicht' ? 'één kant gesloten' : 'twee kanten open', prompt: `Een buis van ${k(L)} m is ${soort === 'dicht' ? 'aan één kant gesloten' : 'aan twee kanten open'}. De geluidssnelheid is 343 m/s. Bereken de frequentie van de ${naam}.`, beeld: {scene: 'buis', soort, n, L, dicht: true}, samen: `Er past ${deel}·λ in de buis. λ = ${k(lam)} m en f = 343/${k(lam)} = ${k(VG / lam)} Hz.`, stappen: [
      keuze(soort === 'dicht' ? 'Wat zit er bij het gesloten uiteinde?' : 'Wat zit er bij open uiteinde?', soort === 'dicht' ? 'een knoop' : 'een buik', ['een knoop', 'een buik'], r, {hint: 'Kan de lucht daar heen en weer bewegen?'}),
      keuze('Hoeveel golflengte past er in de buis?', deel + '·λ', (soort === 'dicht' ? ['¼·λ', '½·λ', '¾·λ', '1¼·λ'] : ['¼·λ', '½·λ', '1·λ', '1½·λ']), r, {hint: `Van knoop tot buik is ¼·λ. ${n === 1 ? 'De grondtoon heeft zo weinig mogelijk knopen.' : 'Bij elke volgende toon komt er een halve golflengte bij.'}`, toon: {dicht: false}}),
      getal('Hoe groot is de golflengte?', lam, 'm', `${deel}·λ = ${k(L)} m`, {maat: true}, [[L, 'Dat is de lengte van de buis.'], [L * L / lam, `Deel de lengte door ${deel}.`]]), getal('Bereken de frequentie.', VG / lam, 'Hz', 'f = v/λ', {klaar: true}, [[VG * lam, 'Deel door de golflengte.'], [VG / L, 'Gebruik de golflengte, niet de lengte van de buis.']])]};
  },
  fase(nv, r) {
    const lam = kies([.8, 1, 1.2, 1.6, 2], r), d = kies([.25, .5, .75, 1, 1.25, 1.5, 2], r), dx = +(d * lam).toFixed(3), g = Number.isInteger(d) ? 'in fase' : d % 1 === .5 ? 'in tegenfase' : 'geen van beide';
    if (dx > 3.2) return MAKERS.fase(nv, r);
    return {tag: 'faseverschil', prompt: `Een golf met een golflengte van ${k(lam)} m loopt door een touw. De punten P en Q liggen ${k(dx)} m uit elkaar. Bereken het faseverschil.`, beeld: {scene: 'golf', soort: 'trans', lam, f: .5, P: .3, Q: .3 + dx, zonder: true, stil: true}, samen: `Δφ = ${k(dx)}/${k(lam)} = ${k(d)}. De punten bewegen ${g === 'geen van beide' ? 'niet in fase en niet in tegenfase' : g}.`, stappen: [
      getal('Bereken het faseverschil.', d, '', 'Δφ = Δx/λ. Het faseverschil heeft geen eenheid.', {maat: true}, [[1 / d, 'Je hebt omgekeerd gedeeld.'], [dx * lam, 'Deel de afstand door de golflengte.']]),
      keuze('Hoe bewegen P en Q?', g, ['in fase', 'in tegenfase', 'geen van beide'], r, {hint: 'Een heel getal: in fase. Een half erbij: in tegenfase.', toon: {klaar: true, stil: false}})]};
  },
  interferentie(nv, r) {
    const lam = kies([.5, .8, 1, 1.2], r), m = kies([0, 1, 2, 3, 4], r), a = kies([3, 3.5, 4], r), b = +(a + m * lam / 2).toFixed(2), D = Math.max(2, Math.ceil(b - a + 1)), heel = m % 2 === 0, g = heel ? 'maximum' : 'minimum';
    return {tag: 'interferentie', prompt: `Twee luidsprekers geven precies tegelijk dezelfde toon. De golflengte is ${k(lam)} m. Punt P is ${k(a)} m van de ene en ${k(b)} m van de andere luidspreker. Hoor je daar een maximum of een minimum?`, beeld: {scene: 'interferentie', lam, D, a, b, dicht: true}, samen: `Het wegverschil is ${k(b - a)} m. Dat is ${k(m / 2)}·λ. In P is een ${g}.`, stappen: [
      getal('Bereken het wegverschil.', b - a, 'm', 'Trek de twee afstanden van elkaar af.', {}, [[a + b, 'Trek de afstanden van elkaar af.']]),
      getal('Hoeveel golflengtes is dat?', m / 2, '', 'Deel het wegverschil door de golflengte.', {}, [[(b - a) * lam, 'Deel door de golflengte.']]),
      keuze('Wat hoor je in P?', g, ['maximum', 'minimum'], r, {hint: 'Een heel aantal golflengtes: de golven komen in fase aan. Een half erbij: in tegenfase.', toon: {klaar: true, dicht: false}})]};
  },
  tralie(nv, r) {
    const N = kies([300, 400, 500, 600], r), nm = kies([405, 450, 532, 589, 633, 650], r), d = 1000 / N; let n = kies([1, 1, 2, 3], r); while (!(tralieHoek(N, nm, n) < 62)) n--;
    const al = tralieHoek(N, nm, n), s = n * nm * N * 1e-6, sd = getal('Bereken de tralieconstante d.', d, 'µm', `Op 1 mm = 1000 µm passen ${N} lijnen. d = 1000/${N}`, {d: true}, [[N / 1000, 'Je hebt omgekeerd gedeeld.'], [1 / N, 'Dat is in mm. Reken om naar µm.']]);
    if (r() < .55) return {tag: 'hoek', prompt: `Licht van ${nm} nm valt op een tralie met ${N} lijnen per mm. Bereken de hoek van het maximum van orde ${n}.`, beeld: {scene: 'tralie', N, nm, n, dicht: true}, samen: `d = ${k(d)} µm. sin α = n·λ/d = ${k(s)}, dus α = ${k(al)}°.`, stappen: [sd,
      getal('Bereken sin α.', s, '', `sin α = n·λ/d. Neem λ = ${k(nm / 1000)} µm.`, {}, [[nm / d * n, 'Reken nm om naar µm: deel door 1000.'], ...(n > 1 ? [[s / n, 'Vergeet de orde n niet.']] : [])]), getal('Bereken α.', al, '°', 'Gebruik de knop sin⁻¹. Je rekenmachine staat op graden.', {klaar: true, dicht: false}, [[al * Math.PI / 180, 'Je rekenmachine staat op radialen.']])]};
    const h = +al.toFixed(1), nm2 = Math.sin(h * Math.PI / 180) * d / n * 1000;
    return {tag: 'golflengte', prompt: `Licht van een laser valt op een tralie met ${N} lijnen per mm. Het maximum van orde ${n} zit bij ${k(h)}°. Bereken de golflengte in nm.`, beeld: {scene: 'tralie', N, nm, n, geheim: true}, samen: `λ = d·sin α/n = ${k(d)}·sin ${k(h)}°/${n} = ${k(nm2 / 1000)} µm = ${Math.round(nm2)} nm.`, stappen: [sd,
      getal('Bereken de golflengte.', nm2, 'nm', 'λ = d·sin α/n. Je vindt eerst µm. Vermenigvuldig met 1000.', {klaar: true, geheim: false}, [[nm2 / 1000, 'Dat is in µm. Reken om naar nm.'], ...(n > 1 ? [[nm2 * n, 'Deel nog door de orde.']] : []), [Math.abs(Math.sin(h)) * d / n * 1000, 'Je rekenmachine staat op radialen.']])]};
  },
  doppler(nv, r) {
    const [stof, l0] = kies([['waterstof', 656.3], ['waterstof', 486.1], ['natrium', 589], ['helium', 587.6]], r), v = kies([-300, -120, -60, 90, 150, 240, 600, 1200], r), dl = +(l0 * v / C).toFixed(2), l1 = l0 + dl, w = x => x.toFixed(2).replace('.', ','), u = Math.abs(dl) / l0 * C, g = v > 0 ? 'van ons af' : 'naar ons toe';
    return {tag: 'ster', prompt: `Een spectraallijn van ${stof} heeft op aarde een golflengte van ${w(l0)} nm. Bij een ster meet je ${w(l1)} nm. Hoe beweegt de ster?`, beeld: {scene: 'doppler', rel: v > 0 ? .35 : -.35, ster: true, l0, dl, dicht: true}, samen: `Δλ = ${w(Math.abs(dl))} nm. v = Δλ/λ·c = ${k(u)} km/s, ${g}.`, stappen: [
      keuze('Welke kant beweegt de ster op?', g, ['van ons af', 'naar ons toe'], r, {hint: 'Is de gemeten golflengte langer? Dan is de golf uitgerekt en gaat de bron van je af.', toon: {dicht: false}}),
      getal('Hoe groot is Δλ?', Math.abs(dl), 'nm', 'Trek de twee golflengtes van elkaar af.', {}, [], {tol: .03}),
      getal('Bereken de snelheid in km/s.', u, 'km/s', 'v = Δλ/λ·c, met de golflengte op aarde en c = 3,00·10⁵ km/s.', {klaar: true}, [[u * 1000, 'Dat is in m/s. De vraag is in km/s.'], [l0 / Math.abs(dl) * C, 'Je hebt omgekeerd gedeeld.']])]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
