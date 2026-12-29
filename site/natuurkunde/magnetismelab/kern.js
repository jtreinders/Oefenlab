/* Magnetismelab – rekenkern (geen DOM). Getest in bronnen/tests/magnetismelab.test.mjs.
 *
 * Leerlijn: de syllabus NaSk1 vmbo 2028,
 * eindtermen K5 11–13 (magnetisme bij dynamo, transformator, luidspreker, relais,
 * reedcontact; dynamo; transformator met ideale transformator).
 *
 * Coördinaten: SVG-pixels, x naar rechts, y naar beneden. "Omhoog" op het scherm is noord.
 * Veldmodel: elke pool is een puntbron (N positief, Z negatief) met een 1/r²-veld.
 * Dat is een vereenvoudigd model; de vorm van de veldlijnen klopt kwalitatief.
 */

import {getalGoed as nagekeken, leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';

export const B = 600, H = 400;            // afmetingen van het beeld
export const AARDE = 4e-6;                // aardmagnetisch veld (modelwaarde), wijst naar boven (noord)

/* ---------- polen en veld ---------- */
/** Staafmagneet als twee polen. hoek 0: noordpool rechts. */
export function magneet(cx, cy, hoek = 0, sterkte = 1, lengte = 160) {
  const a = hoek * Math.PI / 180, d = lengte * 0.375, ux = Math.cos(a), uy = Math.sin(a);
  return [{x: cx + ux * d, y: cy + uy * d, q: sterkte}, {x: cx - ux * d, y: cy - uy * d, q: -sterkte}];
}
/** Veld [bx, by] in een punt. aarde = 0 zonder aardveld. */
export function veld(polen, x, y, aarde = 0) {
  let bx = 0, by = -aarde;
  for (const p of polen) {
    const dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy + 1e-6, r3 = r2 * Math.sqrt(r2);
    bx += p.q * dx / r3; by += p.q * dy / r3;
  }
  return [bx, by];
}
export const grootte = ([bx, by]) => Math.hypot(bx, by);
/** Richting als woord: rechts, links, omhoog of omlaag (de dichtstbijzijnde). */
export function richtingWoord([bx, by]) {
  return Math.abs(bx) >= Math.abs(by) ? (bx > 0 ? 'rechts' : 'links') : (by > 0 ? 'omlaag' : 'omhoog');
}
/** Hoek (graden) tussen het veld en de dichtstbijzijnde hoofdrichting. */
export function afwijking([bx, by]) {
  const a = Math.abs(Math.atan2(by, bx) * 180 / Math.PI) % 90;
  return Math.min(a, 90 - a);
}
/** Eén veldlijn vanaf (x, y), langs het veld (richting +1) of ertegenin (-1). */
export function veldlijn(polen, x, y, richting = 1, stap = 3, max = 700) {
  const pt = [[x, y]];
  for (let i = 0; i < max; i++) {
    const [ax, ay] = veld(polen, x, y), la = Math.hypot(ax, ay) || 1;
    const mx = x + richting * ax / la * stap / 2, my = y + richting * ay / la * stap / 2;
    const [bx, by] = veld(polen, mx, my), lb = Math.hypot(bx, by) || 1;
    x += richting * bx / lb * stap; y += richting * by / lb * stap;
    pt.push([x, y]);
    if (x < -60 || x > B + 60 || y < -60 || y > H + 60) break;
    if (polen.some(p => p.q * richting < 0 && Math.hypot(x - p.x, y - p.y) < 5)) break;
  }
  return pt;
}
/** Veldlijnen vanuit alle noordpolen, n per eenheid poolsterkte. Volgorde: verspreid (een begin van de lijst is gelijkmatig). */
export function veldlijnen(polen, n = 12) {
  const lijnen = [];
  for (const p of polen.filter(p => p.q > 0)) {
    const k = Math.max(1, Math.round(n * Math.min(p.q, 1.6)));
    for (const i of verspreid(k)) {
      const a = (i + 0.5) / k * 2 * Math.PI;
      lijnen.push(veldlijn(polen, p.x + 6 * Math.cos(a), p.y + 6 * Math.sin(a), 1));
    }
  }
  return lijnen;
}
/** 0..n-1 in een volgorde waarin elk begin gelijkmatig verdeeld is (bit-omkering). */
export function verspreid(n) {
  const r = [], gezien = new Set();
  for (let d = 1; r.length < n; d *= 2) for (let i = 0; i < d && r.length < n; i++) {
    const k = Math.floor((2 * i + 1) * n / (2 * d)) % n; if (!gezien.has(k)) { gezien.add(k); r.push(k); }
    if (d > 4 * n) break;
  }
  for (let k = 0; k < n; k++) if (!gezien.has(k)) r.push(k);
  return r;
}
/** Kracht van magneet A op magneet B langs x (positief = B wordt naar rechts geduwd). */
export function krachtX(polenA, polenB) {
  let f = 0;
  for (const b of polenB) { const [bx] = veld(polenA, b.x, b.y); f += b.q * bx; }
  return f;
}

/* ---------- elektromagneet ---------- */
export const KERNFACTOR = 12;   // modelwaarde: een weekijzeren kern maakt het veld ongeveer zo veel sterker
/** Poolsterkte van een spoel (modeleenheid; 200 windingen, 1 A, met kern = 1). Teken = richting van de stroom. */
export function spoelSterkte(windingen, stroom, kern) { return windingen * stroom * (kern ? 1 : 1 / KERNFACTOR) / 200; }
/** Spoel als twee polen, liggend in het midden. Stroom > 0: rechts de noordpool. */
export function spoelPolen(windingen, stroom, kern, cx = 300, cy = 200, lengte = 220) {
  const q = spoelSterkte(windingen, stroom, kern), d = lengte / 2 - 10;
  return [{x: cx + d, y: cy, q}, {x: cx - d, y: cy, q: -q}];
}
/** Hoeveel paperclips de elektromagneet optilt (model). */
export function paperclips(windingen, stroom, kern) { return Math.min(15, Math.floor(Math.abs(spoelSterkte(windingen, stroom, kern)) * 5 + 1e-9)); }
/** Wisselstroom: stroom op tijd t (s) bij frequentie f (Hz). */
export const wisselstroom = (I, f, t) => I * Math.sin(2 * Math.PI * f * t);

/* ---------- opwekken: magneet in een spoel, dynamo ---------- */
/** Fluxmodel: hoeveel veld door de spoel gaat als de magneet op afstand x (spoellengtes) van het midden is. */
export const flux = x => 1 / Math.pow(1 + 4 * x * x, 1.5);
export const fluxAfgeleide = x => -12 * x / Math.pow(1 + 4 * x * x, 2.5);
/** Inductiespanning (model, volt) bij magneetpositie x en snelheid v (spoellengtes per seconde). */
export function inductie(windingen, x, v, sterkte = 1) { return -windingen * sterkte * fluxAfgeleide(x) * v / 100; }
/** Dynamo: spanning op tijd t bij n omwentelingen per seconde. Umax groeit met windingen en toerental. */
export function dynamoMax(windingen, n) { return windingen * n / 100; }
export function dynamoSpanning(windingen, n, t) { return dynamoMax(windingen, n) * Math.sin(2 * Math.PI * n * t); }
/** Frequentie van de wisselspanning = omwentelingen per seconde. */
export const frequentie = n => n;

/* ---------- transformator ---------- */
export function secundaireSpanning(Up, Np, Ns, wissel = true) { return wissel ? Up * Ns / Np : 0; }
export function primaireStroom(Is, Np, Ns) { return Is * Ns / Np; }
export const soortTrafo = (Np, Ns) => Ns > Np ? 'omhoog' : Ns < Np ? 'omlaag' : 'gelijk';
export const PRESETS = [
  {id: 'adapter', naam: 'Adapter (oplader)', Up: 230, Np: 1150, Ns: 60, P: 12, zin: 'Van 230 V uit het stopcontact naar 12 V.'},
  {id: 'halogeen', naam: 'Halogeenlamp', Up: 230, Np: 460, Ns: 24, P: 20, zin: 'Een halogeenlampje werkt op 12 V.'},
  {id: 'centrale', naam: 'Centrale → hoogspanningsnet', Up: 10000, Np: 100, Ns: 3800, P: 50000, zin: 'De spanning gaat omhoog naar 380 000 V. De stroom wordt dan klein: minder energieverlies in de kabels.'},
  {id: 'wijk', naam: 'Transformatorhuisje in de wijk', Up: 10000, Np: 1000, Ns: 23, P: 2300, zin: 'Van 10 000 V naar 230 V voor de huizen.'},
  {id: 'vrij', naam: 'Zelf instellen', Up: 12, Np: 200, Ns: 400, P: 6, zin: ''},
];

/* ---------- onderdelen ---------- */
export const ONDERDELEN = {
  spoel: 'een draad die vaak om een buis of kern is gewikkeld',
  kern: 'weekijzeren kern: maakt het veld veel sterker en verliest zijn magnetisme als de stroom uit gaat',
  anker: 'een ijzeren plaatje dat door de spoel wordt aangetrokken',
  contacten: 'twee metalen plaatjes die de tweede stroomkring sluiten',
  veer: 'trekt het anker terug als de stroom uit gaat',
  tongen: 'twee ijzeren tongetjes in een glazen buisje',
  conus: 'de trechter van de luidspreker die de lucht laat trillen',
  'primaire spoel': 'de spoel waar de spanning op wordt aangesloten',
  'secundaire spoel': 'de spoel die de nieuwe spanning levert',
};

/* ---------- Oefenen ---------- */
export const NIVEAUS = [
  {id: 1, titel: 'Magneten en polen', zin: 'Aantrekken of afstoten? Welke stoffen zijn magnetisch?', ex: 'N–Z trekt aan'},
  {id: 2, titel: 'Veldlijnen en kompas', zin: 'Hoe lopen de veldlijnen en waar wijst het kompas heen?', ex: 'van N naar Z'},
  {id: 3, titel: 'De elektromagneet', zin: 'Onderdelen, sterker maken, gelijkstroom en wisselstroom.', ex: 'spoel · kern · stroom'},
  {id: 4, titel: 'Relais, reedcontact en luidspreker', zin: 'Hoe gebruiken apparaten een magneet?', ex: 'anker · tongen · conus'},
  {id: 5, titel: 'Stroom opwekken', zin: 'Magneet in een spoel en de dynamo.', ex: 'bewegen → spanning'},
  {id: 6, titel: 'De transformator', zin: 'Onderdelen, welke spoel de hoogste spanning geeft, en rekenen.', ex: 'Up : Us = Np : Ns'},
  {id: 7, titel: 'Alles door elkaar', zin: 'Vragen uit alle onderdelen.', ex: 'mix'},
];

const kies = (rnd, l) => l[Math.floor(rnd() * l.length)];
const tussen = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));
function schud(rnd, l) { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function keuze(rnd, titel, goed, fout, extra = {}) { const opties = schud(rnd, [goed, ...fout]); return {soort: 'keuze', titel, opties, goed: opties.indexOf(goed), ...extra}; }
const getal = (titel, antwoord, extra = {}) => ({soort: 'getal', titel, antwoord, tol: 0.01, ...extra});
// Herkent een bekende rekenfout (fouten: [[uitkomst, uitleg], ...]) en geeft de uitleg, of ''.
export const rekenfout = (stap, v) => (stap.fouten || []).find(([fout]) => Math.abs(v - fout) <= Math.abs(fout) * 0.02)?.[1] || '';
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});

export const STOFFEN = [
  ['een ijzeren spijker', true], ['een stalen paperclip', true], ['een stukje nikkel', true], ['een stukje kobalt', true], ['een stalen schaar', true], ['een blikje van staal', true],
  ['een koperen draad', false], ['een aluminium blikje', false], ['een houten potlood', false], ['een glazen knikker', false], ['een plastic liniaal', false], ['een zilveren ring', false], ['een gouden ketting', false],
];
function vraagPolen(rnd) {
  const soort = kies(rnd, ['polen', 'polen', 'stof', 'stof', 'breken', 'kompas']);
  if (soort === 'polen') {
    const links = kies(rnd, ['N', 'Z']), rechts = kies(rnd, ['N', 'Z']), afst = links === rechts;
    return {niveau: 1, tag: 'polen', vraag: `Twee magneten liggen met de ${links === 'N' ? 'noordpool' : 'zuidpool'} tegenover de ${rechts === 'N' ? 'noordpool' : 'zuidpool'}.`, groot: 'Trekken ze elkaar aan of stoten ze af?',
      beeld: {opstelling: 'magneten', twee: true, hoekA: links === 'N' ? 0 : 180, hoekB: rechts === 'N' ? 180 : 0, afstand: 230, lijnen: false, voorAntwoord: true, naAntwoord: {lijnen: true}},
      stappen: [keuze(rnd, 'Kies', afst ? 'ze stoten elkaar af' : 'ze trekken elkaar aan', [afst ? 'ze trekken elkaar aan' : 'ze stoten elkaar af', 'er gebeurt niets'], {hint: 'Gelijke polen stoten elkaar af. Ongelijke polen trekken elkaar aan.'})],
      uitleg: afst ? 'Gelijke polen (N–N of Z–Z) stoten elkaar af.' : 'Ongelijke polen (N–Z) trekken elkaar aan.', kort: `${links}–${rechts}: ${afst ? 'afstoten' : 'aantrekken'}`};
  }
  if (soort === 'stof') {
    const [naam, ja] = kies(rnd, STOFFEN);
    return {niveau: 1, tag: 'magnetische stoffen', vraag: `Je houdt een magneet bij ${naam}.`, groot: 'Wordt het aangetrokken?',
      beeld: {opstelling: 'magneten', twee: false, lijnen: true, wachten: true},
      stappen: [keuze(rnd, 'Kies', ja ? 'ja' : 'nee', [ja ? 'nee' : 'ja'], {hint: 'Een magneet trekt alleen ijzer (en staal), nikkel en kobalt aan.'})],
      uitleg: ja ? `Ja. ${naam[0].toUpperCase() + naam.slice(1)} bevat ijzer, nikkel of kobalt.` : `Nee. Een magneet trekt alleen ijzer (en staal), nikkel en kobalt aan. Andere metalen, zoals koper, aluminium, zilver en goud, niet.`, kort: `${naam}: ${ja ? 'ja' : 'nee'}`};
  }
  if (soort === 'breken') return {niveau: 1, tag: 'eigenschappen', vraag: 'Je breekt een staafmagneet in het midden doormidden.', groot: 'Wat krijg je?',
    beeld: {opstelling: 'magneten', twee: false, lijnen: true, wachten: true},
    stappen: [keuze(rnd, 'Kies', 'twee magneten, elk met een noord- en een zuidpool', ['een losse noordpool en een losse zuidpool', 'twee stukken ijzer zonder magnetisme'], {hint: 'Een magneet heeft altijd twee polen.'})],
    uitleg: 'Elk stuk is weer een magneet met een noordpool en een zuidpool. Een losse pool bestaat niet.', kort: 'breken: twee magneten'};
  return {niveau: 1, tag: 'kompas', vraag: 'Een kompasnaald is een klein magneetje.', groot: 'Waar wijst de noordpool van de naald naartoe, als er geen magneet in de buurt is?',
    beeld: {opstelling: 'magneten', twee: false, lijnen: false, kompassen: true, wachten: true},
    stappen: [keuze(rnd, 'Kies', 'naar het noorden', ['naar het zuiden', 'naar het oosten', 'maakt niet uit']
      , {hint: 'De aarde gedraagt zich als een grote magneet.'})],
    uitleg: 'De aarde werkt als een grote magneet. De noordpool van de naald wijst naar het (aardrijkskundige) noorden.', kort: 'kompas: noorden'};
}
/** Kompasplekken bij een magneet in het midden, met het goede antwoord uit het veldmodel. */
export const KOMPASPLEKKEN = [[150, 200], [450, 200], [300, 110], [300, 290], [130, 200], [470, 200]];
function vraagKompas(rnd) {
  if (rnd() < 0.3) {
    return {niveau: 2, tag: 'veldlijnen', vraag: 'Je kijkt naar de veldlijnen rond een staafmagneet.', groot: kies(rnd, ['Hoe lopen de veldlijnen buiten de magneet?', 'Waar is het magnetisch veld het sterkst?']),
      beeld: {opstelling: 'magneten', twee: false, lijnen: true, voorAntwoord: true}, _soort: 'lijn'};
  }
  const hoek = kies(rnd, [0, 180]), [x, y] = kies(rnd, KOMPASPLEKKEN), polen = magneet(300, 200, hoek);
  const r = richtingWoord(veld(polen, x, y, AARDE)), plek = y === 200 ? (x < 300 ? 'links naast' : 'rechts naast') : (y < 200 ? 'boven' : 'onder');
  const npool = hoek === 0 ? 'rechts' : 'links';
  return {niveau: 2, tag: 'kompas', vraag: `De noordpool van de magneet zit ${npool}. Er staat een kompas ${plek} de magneet.`, groot: 'Waar wijst de noordpool van de kompasnaald heen?',
    beeld: {opstelling: 'magneten', twee: false, hoekA: hoek, lijnen: false, kompas: [x, y], kompasVerberg: true, voorAntwoord: true, naAntwoord: {lijnen: true}},
    stappen: [
      keuze(rnd, 'Hoe lopen de veldlijnen buiten de magneet?', 'van de noordpool naar de zuidpool', ['van de zuidpool naar de noordpool'], {tussen: true, hint: 'Buiten de magneet gaan de veldlijnen van N naar Z.'}),
      keuze(rnd, 'Waar wijst de noordpool van de naald heen?', r, ['links', 'rechts', 'omhoog', 'omlaag'].filter(w => w !== r), {hint: 'De noordpool van de naald wijst in de richting van de veldlijn op die plek.'}),
    ], uitleg: `De naald volgt de veldlijn op die plek. Buiten de magneet loopt die van de noordpool (${npool}) naar de zuidpool. Hier wijst de noordpool van de naald ${r === 'omhoog' || r === 'omlaag' ? r : 'naar ' + r}.`, kort: `kompas ${plek}: ${r}`};
}
function vraagLijn(q, rnd) {
  if (q.groot.startsWith('Hoe')) return {...q, stappen: [keuze(rnd, 'Kies', 'van de noordpool naar de zuidpool', ['van de zuidpool naar de noordpool', 'in rondjes om het midden'], {hint: 'Kijk naar de pijltjes op de lijnen.'})],
    uitleg: 'Buiten de magneet lopen de veldlijnen van de noordpool naar de zuidpool. In de magneet lopen ze terug.', kort: 'veldlijnen: N → Z'};
  return {...q, stappen: [keuze(rnd, 'Kies', 'bij de polen', ['in het midden van de magneet, aan de zijkant', 'ver van de magneet'], {hint: 'Waar liggen de veldlijnen het dichtst bij elkaar?'})],
    uitleg: 'Bij de polen liggen de veldlijnen het dichtst bij elkaar. Daar is het veld het sterkst.', kort: 'sterkst: bij de polen'};
}
function vraagElektromagneet(rnd) {
  const soort = kies(rnd, ['sterker', 'sterker', 'omkeren', 'wissel', 'soort', 'weekijzer', 'onderdeel']);
  const beeld = {opstelling: 'elektromagneet', N: 200, I: 1, kern: true, wissel: false, wachten: true};
  if (soort === 'sterker') {
    const goed = kies(rnd, ['meer windingen', 'een grotere stroom', 'een weekijzeren kern in de spoel']);
    return {niveau: 3, tag: 'sterker maken', vraag: 'Je wilt een elektromagneet sterker maken.', groot: 'Welke verandering helpt?', beeld,
      stappen: [keuze(rnd, 'Kies', goed, schud(rnd, ['minder windingen', 'een kleinere stroom', 'een kern van hout', 'een kern van aluminium', 'een langer snoer naar de batterij'].filter(Boolean)).slice(0, 3), {hint: 'Drie dingen maken een elektromagneet sterker: windingen, stroom en de kern.'})],
      uitleg: 'Een elektromagneet wordt sterker met meer windingen, een grotere stroom en een weekijzeren kern.', kort: `sterker: ${goed}`};
  }
  if (soort === 'omkeren') return {niveau: 3, tag: 'gelijkstroom', vraag: 'Een elektromagneet werkt op gelijkstroom. Je draait de draden aan de batterij om.', groot: 'Wat gebeurt er met de polen?', beeld: {...beeld, wachten: false, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies', 'de noordpool en de zuidpool wisselen van plaats', ['de polen blijven hetzelfde', 'de magneet werkt niet meer'], {hint: 'De richting van de stroom bepaalt waar de noordpool zit.'})],
    uitleg: 'Draai je de stroom om, dan wisselen de polen: de noordpool wordt de zuidpool en andersom.', kort: 'stroom om: polen wisselen'};
  if (soort === 'wissel') return {niveau: 3, tag: 'wisselstroom', vraag: 'Een elektromagneet werkt op wisselstroom.', groot: 'Wat gebeurt er met de polen?', beeld: {...beeld, wachten: false, wissel: true, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies', 'ze wisselen steeds van plaats', ['ze blijven op dezelfde plaats', 'er zijn geen polen'], {hint: 'Wisselstroom verandert steeds van richting.'})],
    uitleg: 'Wisselstroom verandert steeds van richting. Daardoor wisselen de polen steeds: bij 50 Hz 50 keer per seconde heen en terug.', kort: 'wisselstroom: polen wisselen'};
  if (soort === 'soort') return {niveau: 3, tag: 'soort stroom', vraag: 'Een elektromagneet kan werken op gelijkstroom of op wisselstroom.', groot: 'Bij welke stroom hebben de polen een vaste plaats?', beeld,
    stappen: [keuze(rnd, 'Kies', 'bij gelijkstroom', ['bij wisselstroom', 'bij allebei'], {hint: 'Welke stroom gaat steeds dezelfde kant op?'})],
    uitleg: 'Een elektromagneet werkt op allebei. Bij gelijkstroom hebben de polen een vaste plaats. Bij wisselstroom wisselen ze steeds.', kort: 'vaste polen: gelijkstroom'};
  if (soort === 'weekijzer') return {niveau: 3, tag: 'de kern', vraag: 'De kern van een elektromagneet is van weekijzer, niet van staal.', groot: 'Waarom?', beeld,
    stappen: [keuze(rnd, 'Kies', 'weekijzer verliest zijn magnetisme meteen als de stroom uit gaat', ['weekijzer is lichter', 'weekijzer geleidt de stroom beter', 'staal wordt niet magnetisch'], {hint: 'Wat wil je als je de stroom uitzet?'})],
    uitleg: 'Weekijzer is alleen magnetisch zolang de stroom aan is. Staal blijft magnetisch. Je wilt de elektromagneet aan en uit kunnen zetten.', kort: 'weekijzer: niet blijvend magnetisch'};
  return {niveau: 3, tag: 'onderdelen', vraag: 'Je bouwt een elektromagneet.', groot: 'Welke onderdelen heb je nodig?', beeld,
    stappen: [keuze(rnd, 'Kies', 'een spoel, een weekijzeren kern en een stroombron', ['een staafmagneet en een kompas', 'een lampje en een schakelaar', 'een koperen kern en een magneet'], {hint: 'Een elektromagneet maak je met stroom.'})],
    uitleg: 'Een elektromagneet bestaat uit een spoel met een weekijzeren kern. Er moet stroom door de spoel lopen.', kort: 'spoel + kern + stroom'};
}
function vraagToepassing(rnd) {
  const soort = kies(rnd, ['relais', 'relais2', 'reed', 'luidspreker', 'welk']);
  if (soort === 'relais') return {niveau: 4, tag: 'relais', vraag: 'In een relais loopt stroom door de spoel.', groot: 'Wat gebeurt er?', beeld: {opstelling: 'toepassing', soort: 'relais', aan: false, voorAntwoord: true, naAntwoord: {aan: true}},
    stappen: [keuze(rnd, 'Kies', 'de spoel trekt het anker aan en de contacten sluiten de tweede kring', ['de spoel wordt heet en de lamp gaat uit', 'het anker stoot de spoel af'], {hint: 'De spoel is een elektromagneet. Het anker is van ijzer.'})],
    uitleg: 'De spoel wordt een elektromagneet en trekt het ijzeren anker aan. Het anker drukt de contacten tegen elkaar: de tweede stroomkring is gesloten. Gaat de stroom uit, dan trekt de veer het anker terug.', kort: 'relais: anker sluit contacten'};
  if (soort === 'relais2') return {niveau: 4, tag: 'relais', vraag: 'Een garagedeur heeft een grote motor. De schakelaar in het huis werkt met een kleine stroom.', groot: 'Waarom zit er een relais tussen?', beeld: {opstelling: 'toepassing', soort: 'relais', aan: false, wachten: true},
    stappen: [keuze(rnd, 'Kies', 'met een kleine stroom schakel je zo een grote stroom', ['het relais maakt de stroom groter', 'het relais zet wisselstroom om in gelijkstroom'], {hint: 'Een relais heeft twee aparte stroomkringen.'})],
    uitleg: 'Met een kleine, veilige stroom in de spoel schakel je de grote stroom in de tweede kring. De twee kringen raken elkaar niet.', kort: 'relais: klein schakelt groot'};
  if (soort === 'reed') return {niveau: 4, tag: 'reedcontact', vraag: 'Een reedcontact zit in een deurpost. In de deur zit een magneet.', groot: 'Wanneer is het contact gesloten?', beeld: {opstelling: 'toepassing', soort: 'reed', magneetX: 80, voorAntwoord: true, naAntwoord: {magneetX: 300}},
    stappen: [keuze(rnd, 'Kies', 'als de magneet dichtbij is (de deur is dicht)', ['als de magneet ver weg is (de deur is open)', 'altijd'], {hint: 'De tongetjes zijn van ijzer. Wat doet een magneet met ijzer?'})],
    uitleg: 'Is de magneet dichtbij, dan worden de ijzeren tongetjes magnetisch en trekken ze elkaar aan: het contact sluit. Gaat de deur open, dan veren ze terug.', kort: 'reed: dicht bij magneet'};
  if (soort === 'luidspreker') return {niveau: 4, tag: 'luidspreker', vraag: 'Door de spoel van een luidspreker loopt wisselstroom. De spoel zit bij een vaste magneet.', groot: 'Waarom trilt de conus?', beeld: {opstelling: 'toepassing', soort: 'luidspreker', f: 1, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies', 'de polen van de spoel wisselen: de magneet trekt hem steeds aan en stoot hem af', ['de magneet trilt zelf', 'de stroom duwt de lucht weg'], {hint: 'De spoel is een elektromagneet op wisselstroom.'})],
    uitleg: 'Door de wisselstroom wisselen de polen van de spoel steeds. De vaste magneet trekt de spoel aan en stoot hem af. De conus beweegt mee en laat de lucht trillen: geluid.', kort: 'luidspreker: polen wisselen'};
  const items = [['Met een kleine stroom schakel je een tweede stroomkring.', 'relais'], ['Twee ijzeren tongetjes in een glazen buisje sluiten bij een magneet.', 'reedcontact'], ['Een spoel en een conus maken geluid van wisselstroom.', 'luidspreker'], ['Een draaiende magneet bij een spoel wekt spanning op.', 'dynamo']];
  const [t, goed] = kies(rnd, items);
  return {niveau: 4, tag: 'welk apparaat', vraag: t, groot: 'Welk apparaat is dit?', beeld: {opstelling: 'toepassing', soort: 'relais', wachten: true},
    stappen: [keuze(rnd, 'Kies', goed, ['relais', 'reedcontact', 'luidspreker', 'dynamo'].filter(x => x !== goed), {hint: 'Denk aan de onderdelen die genoemd worden.'})],
    uitleg: `Dat is een ${goed}.`, kort: `${goed}`};
}
function vraagOpwekken(rnd) {
  const soort = kies(rnd, ['wanneer', 'meer', 'omkeren', 'dynamo', 'freq', 'freq']);
  if (soort === 'wanneer') return {niveau: 5, tag: 'magneet in spoel', vraag: 'Een spoel is aangesloten op een gevoelige meter. Een magneet ligt stil in de spoel.', groot: 'Wat wijst de meter aan?', beeld: {opstelling: 'opwekken', soort: 'spoel', auto: false, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies', 'niets (0 V)', ['een vaste spanning', 'een steeds grotere spanning'], {hint: 'Er ontstaat alleen spanning als het veld in de spoel verandert.'})],
    uitleg: 'Een stilliggende magneet wekt geen spanning op. Alleen als de magneet (of de spoel) beweegt, verandert het veld in de spoel en ontstaat er spanning.', kort: 'stil: 0 V'};
  if (soort === 'meer') {
    const goed = kies(rnd, ['de magneet sneller bewegen', 'een spoel met meer windingen', 'een sterkere magneet']);
    return {niveau: 5, tag: 'meer spanning', vraag: 'Je beweegt een magneet in een spoel en meet een kleine spanning.', groot: 'Hoe krijg je een grotere spanning?', beeld: {opstelling: 'opwekken', soort: 'spoel', auto: true, wachten: true},
      stappen: [keuze(rnd, 'Kies', goed, ['de magneet langzamer bewegen', 'een spoel met minder windingen', 'de magneet stil in de spoel houden'], {hint: 'Hoe sneller en sterker het veld verandert, hoe groter de spanning.'})],
      uitleg: 'Meer spanning krijg je door sneller te bewegen, meer windingen te nemen of een sterkere magneet te gebruiken.', kort: `meer spanning: ${goed}`};
  }
  if (soort === 'omkeren') return {niveau: 5, tag: 'richting', vraag: 'Je duwt een magneet in een spoel: de meter slaat naar rechts uit.', groot: 'Wat gebeurt er als je de magneet eruit trekt?', beeld: {opstelling: 'opwekken', soort: 'spoel', auto: true, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies', 'de meter slaat naar links uit', ['de meter slaat weer naar rechts uit', 'de meter blijft op 0'], {hint: 'Eruit trekken is de omgekeerde beweging.'})],
    uitleg: 'Beweeg je de magneet de andere kant op, dan keert de spanning om. Heen en weer bewegen geeft daarom wisselspanning.', kort: 'eruit: andere kant'};
  if (soort === 'dynamo') return {niveau: 5, tag: 'dynamo', vraag: 'In een fietsdynamo draait een magneet bij een spoel met een weekijzeren kern.', groot: 'Welke spanning levert de dynamo?', beeld: {opstelling: 'opwekken', soort: 'dynamo', n: 1, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies', 'wisselspanning', ['gelijkspanning', 'geen spanning'], {hint: 'De noordpool en de zuidpool komen om de beurt langs de spoel.'})],
    uitleg: 'De noordpool en de zuidpool komen om de beurt langs de spoel. Het veld in de spoel keert steeds om: de dynamo levert wisselspanning.', kort: 'dynamo: wisselspanning'};
  const n = kies(rnd, [5, 10, 20, 25, 50, 60]);
  return {niveau: 5, tag: 'frequentie', vraag: `De magneet van een dynamo draait ${n} keer per seconde rond.`, groot: 'Wat is de frequentie van de wisselspanning?', beeld: {opstelling: 'opwekken', soort: 'dynamo', n: 1, wachten: true},
    stappen: [getal('Frequentie', frequentie(n), {eenheid: 'Hz', tol: 0, hint: 'Eén omwenteling geeft één keer heen en terug. Hz betekent: per seconde.'})],
    uitleg: `Elke omwenteling geeft één volledige golf. ${n} omwentelingen per seconde = ${n} Hz.`, kort: `${n} Hz`};
}
function vraagTrafo(rnd) {
  const soort = kies(rnd, ['hoogste', 'hoogste', 'Us', 'Us', 'Np', 'Ip', 'gelijk', 'onderdeel', 'hoogspanning']);
  const p = kies(rnd, [[230, 1000, 50], [230, 1150, 60], [230, 460, 24], [12, 100, 500], [230, 2300, 90], [10000, 1000, 23], [230, 920, 48], [6, 200, 1000]]);
  const [Up, Np, Ns] = p, Us = Up * Ns / Np;
  const beeld = {opstelling: 'transformator', Up, Np, Ns, wissel: true, verbergUs: true, voorAntwoord: true, naAntwoord: {verbergUs: false}};
  if (soort === 'hoogste') {
    const goed = Ns > Np ? 'de secundaire spoel' : 'de primaire spoel';
    return {niveau: 6, tag: 'welke spoel', vraag: `De primaire spoel heeft ${Np} windingen, de secundaire spoel ${Ns}.`, groot: 'Welke spoel heeft de hoogste spanning?', beeld,
      stappen: [keuze(rnd, 'Kies', goed, [goed === 'de secundaire spoel' ? 'de primaire spoel' : 'de secundaire spoel', 'ze hebben dezelfde spanning'], {hint: 'De spoel met de meeste windingen heeft de hoogste spanning.'})],
      uitleg: `De spoel met de meeste windingen heeft de hoogste spanning. ${Math.max(Np, Ns)} windingen: ${goed}.`, kort: `hoogste spanning: ${goed}`};
  }
  if (soort === 'Us') return {niveau: 6, tag: 'rekenen', vraag: `Primaire spanning Up = ${Up} V. Np = ${Np} windingen, Ns = ${Ns} windingen.`, groot: 'Bereken de secundaire spanning Us.', beeld,
    stappen: [Ns > Np
        ? getal('Hoeveel keer zo veel windingen heeft de secundaire spoel? (Ns : Np)', Ns / Np, {tussen: true, eenheid: 'keer', tol: 0.02, hint: `${Ns} : ${Np}`, fouten: [[Np / Ns, 'Je deelde andersom: Np : Ns in plaats van Ns : Np.']]})
        : getal('Hoeveel keer zo veel windingen heeft de primaire spoel? (Np : Ns)', Np / Ns, {tussen: true, eenheid: 'keer', tol: 0.02, hint: `${Np} : ${Ns}`, fouten: [[Ns / Np, 'Je deelde andersom: Ns : Np in plaats van Np : Ns.']]}),
      getal('Secundaire spanning Us', Us, {eenheid: 'V', fouten: [[Up * Np / Ns, Ns > Np ? 'Je deelde door de verhouding. De secundaire spoel heeft meer windingen, dus de spanning wordt groter.' : 'Je vermenigvuldigde met de verhouding. De secundaire spoel heeft minder windingen, dus de spanning wordt kleiner.']], hint: Ns > Np ? 'De spanning wordt evenveel keer groter als het aantal windingen.' : 'De spanning wordt evenveel keer kleiner als het aantal windingen.'})],
    uitleg: Ns > Np ? `Ns : Np = ${komma(Ns / Np, 2)}. Us = ${Up} × ${komma(Ns / Np, 2)} = ${komma(Us)} V.` : `Np : Ns = ${komma(Np / Ns, 2)}. Us = ${Up} : ${komma(Np / Ns, 2)} = ${komma(Us)} V.`, kort: `Us = ${komma(Us)} V`};
  if (soort === 'Np') {
    const doel = komma(Us);
    return {niveau: 6, tag: 'rekenen', vraag: `Een transformator maakt van ${Up} V een spanning van ${doel} V. De secundaire spoel heeft ${Ns} windingen.`, groot: 'Hoeveel windingen heeft de primaire spoel?', beeld,
      stappen: [getal('Primaire windingen Np', Np, {eenheid: 'windingen', tol: 0.01, fouten: [[Ns * Us / Up, 'Je gebruikte de verhouding andersom: Us : Up in plaats van Up : Us.']], hint: 'Np : Ns = Up : Us, dus Np = Ns × Up : Us.'})],
      uitleg: `Np = ${Ns} × ${Up} : ${doel} = ${Np} windingen.`, kort: `Np = ${Np}`};
  }
  if (soort === 'Ip') {
    const Is = kies(rnd, [0.5, 1, 2, 2.5, 4]), P = Us * Is;
    return {niveau: 6, tag: 'ideale transformator', vraag: `Ideale transformator. Up = ${Up} V, Us = ${komma(Us)} V. De secundaire stroom is ${komma(Is)} A.`, groot: 'Bereken de primaire stroom Ip.', beeld: {...beeld, verbergUs: false},
      stappen: [getal('Vermogen aan de secundaire kant (P = U × I)', P, {tussen: true, eenheid: 'W', hint: `P = ${komma(Us)} × ${komma(Is)}`}),
        getal('Primaire stroom Ip', P / Up, {eenheid: 'A', tol: 0.02, afrond: 2, fouten: [[P * Up, 'Je vermenigvuldigde met Up. Deel het vermogen door Up.'], [Up / P, 'Je deelde andersom: Up : P in plaats van P : Up.'], [Is * Up / Us, 'Je gebruikte de verhouding andersom. Bij de hoogste spanning hoort de kleinste stroom.']], hint: 'Bij een ideale transformator is Pp = Ps. Dus Ip = P : Up.'})],
      uitleg: `Ps = ${komma(Us)} × ${komma(Is)} = ${komma(P)} W. Ideaal: Pp = Ps, dus Ip = ${komma(P)} : ${Up} = ${komma(P / Up, 3)} A.`, kort: `Ip = ${komma(P / Up, 3)} A`};
  }
  if (soort === 'gelijk') return {niveau: 6, tag: 'gelijkspanning', vraag: 'Je sluit een transformator aan op een batterij (gelijkspanning).', groot: 'Welke spanning levert de secundaire spoel?', beeld: {...beeld, wissel: false},
    stappen: [keuze(rnd, 'Kies', 'geen spanning (0 V)', ['dezelfde spanning als de batterij', 'een hogere spanning'], {hint: 'Spanning ontstaat alleen als het veld in de kern verandert.'})],
    uitleg: 'Bij gelijkspanning verandert het veld in de kern niet. Dan ontstaat er geen spanning in de secundaire spoel (alleen een kort piekje bij aan- of uitzetten). Een transformator werkt alleen op wisselspanning.', kort: 'gelijkspanning: 0 V'};
  if (soort === 'onderdeel') {
    const [vr, goed] = kies(rnd, [['Waar sluit je de spanning op aan?', 'de primaire spoel'], ['Welke spoel levert de nieuwe spanning?', 'de secundaire spoel'], ['Waar zijn de twee spoelen omheen gewikkeld?', 'een weekijzeren kern']]);
    return {niveau: 6, tag: 'onderdelen', vraag: 'Een transformator heeft twee spoelen en een kern.', groot: vr, beeld: {...beeld, verbergUs: false},
      stappen: [keuze(rnd, 'Kies', goed, ['de primaire spoel', 'de secundaire spoel', 'een weekijzeren kern'].filter(x => x !== goed), {hint: 'Primair = eerst (ingang), secundair = daarna (uitgang).'})],
      uitleg: 'De spanning gaat op de primaire spoel. De secundaire spoel levert de nieuwe spanning. Beide spoelen zitten om een weekijzeren kern.', kort: goed};
  }
  return {niveau: 6, tag: 'elektriciteitstransport', vraag: 'Bij een centrale maakt een transformator de spanning heel hoog voordat de stroom het land in gaat.', groot: 'Waarom?', beeld: {opstelling: 'transformator', preset: 'centrale', wachten: true},
    stappen: [keuze(rnd, 'Kies', 'bij hoge spanning is de stroom klein: minder energieverlies in de kabels', ['hoge spanning is veiliger', 'hoge spanning gaat sneller'], {hint: 'P = U × I. Hetzelfde vermogen met een hogere spanning ...'})],
    uitleg: 'Hetzelfde vermogen (P = U × I) met een hoge spanning betekent een kleine stroom. Een kleine stroom maakt de kabels minder warm: er gaat minder energie verloren.', kort: 'hoogspanning: minder verlies'};
}
const MAKERS = {1: vraagPolen, 2: (rnd) => { const q = vraagKompas(rnd); return q._soort === 'lijn' ? vraagLijn(q, rnd) : q; }, 3: vraagElektromagneet, 4: vraagToepassing, 5: vraagOpwekken, 6: vraagTrafo};
export function maakVraag(niveau, rnd = Math.random) {
  const n = niveau === 7 ? 1 + Math.floor(rnd() * 6) : niveau;
  return MAKERS[n](rnd);
}
// Kleine marge tot 0,05 (hoogstens 10 %). Kleine antwoorden zoals Ip hebben `afrond`: 0,026 A → 0,03 A is goed.
export const getalGoed = (stap, waarde) => nagekeken({minMarge: 0.05, niveau: 'vmbo', ...stap}, waarde);
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal = t => leesGedeeld(t);
