/* Sterrenlicht – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/sterrenlicht.test.mjs.
   Een ster straalt hier als een zwart lichaam. Eenheden: SI, tenzij de naam iets anders zegt (nm, Rz = straal van de zon). */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'intensiteit en afstand, het uitgestraalde vermogen en lijnen die verschuiven'}];
export const vanaf = (nv, min) => nv === 'vwo' || min !== 'vwo';
const k = komma, SUP = q => '⁰¹²³⁴⁵⁶⁷⁸⁹'[q] || '⁻', hoofd = s => s[0].toUpperCase() + s.slice(1);

/* ---------- constanten (Binas havo/vwo) ---------- */
export const KW = 2.898e-3, SIGMA = 5.670e-8, C = 2.998e8, LJ = 9.461e15, AE = 1.496e11;
export const ZON = {T: 5780, R: 6.96e8, P: 3.85e26};

/* ---------- straling ---------- */
/** Golflengte met de meeste straling, in nm. */
export const top = T => KW / T * 1e9;
/** Vorm van de planckkromme zonder schaal; nm en K. */
export const planck = (nm, T) => (500 / nm) ** 5 / (Math.exp(1.4388e7 / nm / T) - 1);
/** Uitgestraald vermogen in W: P = σAT⁴ met A = 4πR². */
export const vermogen = (R, T) => 4 * Math.PI * R * R * SIGMA * T ** 4;
/** Vermogen vergeleken met de zon; R in zonnestralen. */
export const maalZon = (Rz, T) => Rz ** 2 * (T / ZON.T) ** 4;
export const straalUit = (P, T) => Math.sqrt(P / (4 * Math.PI * SIGMA * T ** 4));
export const intensiteit = (P, r) => P / (4 * Math.PI * r * r);
/** Golflengte die je meet als de bron met snelheid v van je af beweegt (v klein vergeleken met c). */
export const verschoven = (lam, v) => lam * (1 + v / C);

/** Kleur van een gloeiend lichaam op een scherm, [r, g, b] van 0 tot 1. Benadering uit een tabel. */
const KT = [[2500, 1, .62, .3], [3500, 1, .76, .5], [4500, 1, .86, .69], [5780, 1, .95, .88], [6600, 1, 1, 1], [8000, .85, .9, 1], [10000, .76, .84, 1], [15000, .68, .78, 1], [30000, .61, .73, 1]];
export function gloed(T) { T = Math.max(2500, Math.min(30000, T)); const i = KT.findIndex(q => T <= q[0]), a = KT[Math.max(0, i - 1)], b = KT[i], u = a === b ? 0 : (T - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * u); }
export const css = c => `rgb(${c.map(x => Math.round(255 * Math.max(0, Math.min(1, x)))).join(',')})`;
export const kleurnaam = T => T < 3900 ? 'oranjerood' : T < 5200 ? 'oranje' : T < 6000 ? 'geelwit' : T < 7500 ? 'wit' : 'blauwwit';
/** Kleur van zichtbaar licht bij een golflengte in nm, ongeveer. */
export function lichtkleur(nm) {
  if (nm < 380 || nm > 780) return [.2, .2, .2];
  const P = [[380, .35, 0, .5], [430, .3, 0, 1], [470, 0, .3, 1], [495, 0, .85, .9], [520, 0, .85, .1], [560, .6, .9, 0], [580, 1, .9, 0], [605, 1, .55, 0], [640, 1, .1, 0], [700, .85, 0, 0], [780, .45, 0, 0]], i = P.findIndex(p => nm <= p[0]), a = P[Math.max(0, i - 1)], b = P[i], u = a === b ? 0 : (nm - a[0]) / (b[0] - a[0]);
  return [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * u);
}

/* ---------- echte sterren, afgerond. T in K, R in zonnestralen, d in lichtjaar ---------- */
export const STER = {
  zon: {naam: 'de zon', T: 5780, R: 1, d: 1.58e-5, soort: 'hoofdreeks'}, sirius: {naam: 'Sirius', T: 9940, R: 1.71, d: 8.6, soort: 'hoofdreeks'}, wega: {naam: 'Wega', T: 9600, R: 2.5, d: 25, soort: 'hoofdreeks'},
  proxima: {naam: 'Proxima Centauri', T: 2990, R: .154, d: 4.24, soort: 'hoofdreeks'}, arcturus: {naam: 'Arcturus', T: 4290, R: 25.4, d: 37, soort: 'reus'}, aldebaran: {naam: 'Aldebaran', T: 3900, R: 45, d: 65, soort: 'reus'},
  betelgeuze: {naam: 'Betelgeuze', T: 3600, R: 764, d: 550, soort: 'superreus'}, rigel: {naam: 'Rigel', T: 12100, R: 79, d: 860, soort: 'superreus'}, siriusb: {naam: 'Sirius B', T: 25000, R: .0084, d: 8.6, soort: 'witte dwerg'}
};
export const SOORTEN = ['hoofdreeks', 'reus', 'superreus', 'witte dwerg'];
/** Hoofdreeks: temperatuur en vermogen (maal de zon) van gewone sterren. */
export const REEKS = [[40000, 4e5], [30000, 3e4], [20000, 2.5e3], [15000, 400], [9700, 40], [7200, 6.5], [5780, 1], [5200, .45], [3800, .07], [3100, .003]];
/** Naam van het gebied in het HR-diagram. */
export function gebied(T, L) {
  const lt = Math.log10(T), i = Math.max(1, REEKS.findIndex(q => T >= q[0])), j = REEKS.findIndex(q => T >= q[0]) < 0 ? REEKS.length - 1 : i, a = REEKS[j - 1], b = REEKS[j], u = (lt - Math.log10(a[0])) / (Math.log10(b[0]) - Math.log10(a[0])), m = Math.log10(a[1]) + u * (Math.log10(b[1]) - Math.log10(a[1])), d = Math.log10(L) - m;
  return L < .1 && T > 6000 && d < -1.5 ? 'witte dwerg' : Math.abs(d) < 1.1 ? 'hoofdreeks' : L > 1.5e4 ? 'superreus' : d > 0 ? 'reus' : 'geen gewone ster';
}

/* ---------- spectraallijnen in nm, afgerond ---------- */
export const STOF = {
  waterstof: [410.2, 434, 486.1, 656.3], helium: [402.6, 447.1, 471.3, 492.2, 501.6, 587.6, 667.8], natrium: [589, 589.6], magnesium: [516.7, 517.3, 518.4]
};

/* ---------- weergave ---------- */
export const exp10 = e => `10${String(e).replace(/./g, SUP)}`;
export const macht = x => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return e >= -2 && e <= 3 ? k(x) : `${(+m.toFixed(2)).toString().replace('.', ',')}·${exp10(e)}`; };
export const duizend = x => { const s = String(Math.round(x)); return s.length < 5 ? s : s.replace(/\B(?=(\d{3})+$)/g, ' '); };
/** Getal zoals 0,0017 of 88 000, voor vergelijkingen met de zon. */
export const keer = x => x >= 1e6 ? macht(x) : x >= 1000 ? duizend(+x.toPrecision(2)) : k(+x.toPrecision(2));

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Hoeveel meter is de golflengte/, /\|Welke formule/, /\|Hoe groot is het boloppervlak/, /\|Bereken de oppervlakte/, /\|Hoe groot is de verschuiving/];
export const LEVELS = [
  {id: 'kleur', titel: 'Kleur en temperatuur', ex: 'blauw is heter dan rood', desc: 'Lees de temperatuur af aan het licht.'},
  {id: 'wien', titel: 'De wet van Wien', ex: 'λmax · T = kW', desc: 'Bereken temperatuur of golflengte.'},
  {id: 'lijnen', titel: 'Donkere lijnen', ex: 'welke stof zit erin?', desc: 'Vergelijk het spectrum van een ster met stoffen in het lab.'},
  {id: 'hr', titel: 'Het HR-diagram', ex: 'reus, dwerg of hoofdreeks', desc: 'Zoek sterren op en vergelijk ze.'},
  {id: 'kwadraat', titel: 'Intensiteit en afstand', ex: 'I = P / 4πr²', desc: 'Twee keer zo ver is vier keer zo zwak.', min: 'vwo'},
  {id: 'stefan', titel: 'Hoeveel straalt een ster uit?', ex: 'P = σ · A · T⁴', desc: 'Reken met temperatuur en oppervlakte.', min: 'vwo'},
  {id: 'doppler', titel: 'Beweegt de ster?', ex: 'Δλ / λ = v / c', desc: 'Bereken de snelheid uit verschoven lijnen.', min: 'vwo'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const deel = x => { const e = Math.floor(Math.log10(x) + 1e-9); return {e, m: x / 10 ** e}; };
const reken = (vraag, x, eenheid, hint, toon, fouten = []) => { const {e, m} = deel(x); return getal(`${vraag} Schrijf je antwoord als … · ${exp10(e)}${eenheid ? ' ' + eenheid : ''} en vul het eerste getal in.`, m, `·${exp10(e)}${eenheid ? ' ' + eenheid : ''}`, hint, toon, fouten); };
const MAKERS = {
  kleur(nv, r) {
    const [a, b] = kies([[3500, 6000], [4500, 9000], [3000, 12000], [5780, 3500], [10000, 5000], [7500, 4000]], r), hoog = Math.max(a, b), h = hoog === a ? 'A' : 'B';
    if (r() < .5) return {tag: 'twee sterren', prompt: `Ster A ziet er ${kleurnaam(a)} uit. Ster B is ${kleurnaam(b)}. Welke ster heeft het heetste oppervlak?`, beeld: {scene: 'paar', a, b}, samen: `Ster ${h} is het heetst. Hoe heter, hoe meer blauw licht er in zit.`, stappen: [
      keuze('Welke ster is het heetst?', `ster ${h}`, ['ster A', 'ster B'], r, {hint: 'Van koel naar heet: oranjerood, oranje, geelwit, wit, blauwwit.', toon: {getal: true}}),
      keuze('Waar ligt de top van de kromme bij de heetste ster?', 'bij een kortere golflengte', ['bij een langere golflengte', 'op dezelfde plek'], r, {hint: 'Blauw licht heeft een kortere golflengte dan rood licht.'})]};
    const T = kies([3500, 4500, 5780, 8000], r), nm = top(T), w = nm < 380 ? 'ultraviolet' : nm > 780 ? 'infrarood' : 'zichtbaar licht';
    return {tag: 'kromme lezen', prompt: 'Hieronder staat de straling van een ster. In welk deel van het spectrum straalt hij het meest?', beeld: {scene: 'kromme', T, geheim: true}, samen: `De top ligt bij ${Math.round(nm)} nm. Dat is ${w}. De ster is ${duizend(T)} K.`, stappen: [
      keuze('Waar ligt de top?', w, ['ultraviolet', 'zichtbaar licht', 'infrarood'], r, {hint: 'Zichtbaar licht loopt van ongeveer 380 tot 780 nm.'}),
      keuze('Wat gebeurt er met de top als de ster heter wordt?', 'hij schuift naar links en wordt hoger', ['hij schuift naar rechts en wordt hoger', 'hij schuift naar links en wordt lager', 'hij blijft staan en wordt hoger'], r, {hint: 'Een hetere ster straalt meer, en vooral meer blauw.', toon: {geheim: false}})]};
  },
  wien(nv, r) {
    const S = kies(['zon', 'sirius', 'proxima', 'arcturus', 'aldebaran', 'betelgeuze', 'rigel'], r), {naam, T} = STER[S], N = hoofd(naam), nm = Math.round(top(T));
    if (r() < .5) return {tag: 'temperatuur', prompt: `${N} straalt het meest bij ${nm} nm. Bereken de temperatuur van het oppervlak. kW = 2,898·10⁻³ m·K.`, beeld: {scene: 'kromme', T, geheim: true, top: true}, samen: `T = kW/λmax = 2,898·10⁻³/${macht(nm * 1e-9)} = ${duizend(KW / nm * 1e9)} K.`, stappen: [
      keuze('Hoeveel meter is de golflengte?', `${macht(nm * 1e-9)} m`, [`${macht(nm * 1e-6)} m`, `${macht(nm * 1e-12)} m`, `${macht(nm * 1e-8)} m`], r, {hint: '1 nm = 10⁻⁹ m.'}),
      getal('Bereken de temperatuur.', KW / nm * 1e9, 'K', 'λmax · T = kW, dus T = kW/λmax.', {geheim: false}, [[KW / nm, 'Reken de golflengte om naar meter.'], [KW * nm, 'Je hebt vermenigvuldigd. Deel kW door λmax.']])]};
    return {tag: 'golflengte', prompt: `Het oppervlak van ${naam} is ${duizend(T)} K. Bij welke golflengte straalt ${S === 'zon' ? 'de zon' : 'deze ster'} het meest? kW = 2,898·10⁻³ m·K.`, beeld: {scene: 'kromme', T, geheimtop: true}, samen: `λmax = kW/T = 2,898·10⁻³/${duizend(T)} = ${macht(top(T) * 1e-9)} m = ${Math.round(top(T))} nm.`, stappen: [
      getal('Bereken λmax in nm.', top(T), 'nm', 'λmax = kW/T. Je vindt meters. 1 m = 10⁹ nm.', {geheimtop: false, top: true}, [[top(T) / 1000, 'Dat is in µm. Reken om naar nm.'], [top(T) * 1e-9, 'Dat is in m. Reken om naar nm.']]),
      keuze('In welk gebied ligt dat?', top(T) < 380 ? 'ultraviolet' : top(T) > 780 ? 'infrarood' : 'zichtbaar licht', ['ultraviolet', 'zichtbaar licht', 'infrarood'], r, {hint: 'Zichtbaar licht loopt van ongeveer 380 tot 780 nm.'})]};
  },
  lijnen(nv, r) {
    const L = Object.keys(STOF);
    if (r() < .3) { const [v, g, fo, h] = kies([
      ['Waardoor ontstaan de donkere lijnen in het spectrum van een ster?', 'Gas in de buitenste laag van de ster neemt precies die kleuren op.', ['Die kleuren worden in de kern niet gemaakt.', 'De telescoop laat die kleuren niet door.'], 'Het licht van binnenuit bevat alle kleuren. Onderweg gaat er iets af.'],
      ['Waarom heeft elke stof zijn eigen lijnen?', 'De energieniveaus zijn bij elk atoom anders.', ['Elk atoom heeft een andere kleur verf.', 'Zware atomen bewegen langzamer.'], 'Een atoom neemt alleen licht op dat precies past bij een sprong tussen twee energieniveaus.']], r);
      return {tag: 'hoe het werkt', prompt: v, beeld: {scene: 'lijnen', in: ['waterstof']}, samen: g, stappen: [keuze('Kies de beste uitleg.', g, fo, r, {hint: h})]}; }
    const a = kies(L, r), b = r() < .5 ? kies(L.filter(q => q !== a), r) : null, inn = b ? [a, b] : [a], uit = L.filter(q => !inn.includes(q));
    return {tag: b ? 'twee stoffen' : 'één stof', prompt: 'Bovenaan staat het spectrum van een ster. Daaronder staan de lijnen van vier stoffen uit het lab.', beeld: {scene: 'lijnen', in: inn, geheim: true}, samen: `In de buitenste laag van deze ster zit ${inn.join(' en ')}.`, stappen: [
      keuze(b ? 'Welke twee stoffen zitten in de ster?' : 'Welke stof zit in de ster?', b ? L.filter(q => inn.includes(q)).join(' en ') : a, b ? L.flatMap((x, i) => L.slice(i + 1).map(y => `${x} en ${y}`)) : uit, r, {hint: 'Een stof zit er alleen in als al zijn lijnen op dezelfde plek terugkomen.', toon: {geheim: false}})]};
  },
  hr(nv, r) {
    const t = r();
    if (t < .4) { const id = kies(['sirius', 'proxima', 'arcturus', 'aldebaran', 'betelgeuze', 'rigel', 'siriusb', 'zon'], r), S = STER[id], L = maalZon(S.R, S.T); return {tag: 'soort ster', prompt: `${hoofd(S.naam)} heeft een oppervlak van ${duizend(S.T)} K en straalt ${keer(L)} keer zoveel uit als de zon. Wat voor ster is het?`.replace('straalt 1 keer zoveel uit als de zon', 'straalt 3,85·10²⁶ W uit'), beeld: {scene: 'hr', T: S.T, L, kies: id}, samen: `${hoofd(S.naam)}: ${S.soort}.`, stappen: [
      keuze('Waar ligt de ster in het diagram?', S.soort, SOORTEN, r, {hint: 'Linksonder: witte dwergen. De band van linksboven naar rechtsonder: de hoofdreeks. Rechtsboven: reuzen. Helemaal boven: superreuzen.'})]}; }
    if (t < .7) { const [v, g, fo, h] = kies([
      ['Betelgeuze is koeler dan de zon. Toch straalt hij veel meer uit. Hoe kan dat?', 'Hij is veel groter.', ['Hij staat dichterbij.', 'Hij is blauwer.', 'Hij is ouder.'], 'Per vierkante meter straalt hij juist minder uit. Hij moet dus heel veel vierkante meters hebben.'],
      ['Een witte dwerg is heet, maar straalt weinig uit. Wat weet je dan?', 'Hij is heel klein.', ['Hij is heel ver weg.', 'Hij is bijna uit.', 'Hij is heel groot.'], 'Heet betekent veel straling per vierkante meter. Hoeveel vierkante meters zijn er dan?'],
      ['Twee sterren hebben dezelfde temperatuur. Ster A staat hoger in het HR-diagram. Wat weet je?', 'Ster A is groter.', ['Ster A is kleiner.', 'Ster A is heter.', 'Ster A staat dichterbij.'], 'Per vierkante meter stralen ze evenveel uit.'],
      ['De temperatuur-as van een HR-diagram is bijzonder. Waarom?', 'De hoogste temperatuur staat links.', ['De hoogste temperatuur staat rechts.', 'De temperatuur staat in graden Celsius.'], 'Kijk naar de getallen onder het diagram.']], r);
      return {tag: 'begrijpen', prompt: v, beeld: {scene: 'hr', T: 5780, L: 1, kies: 'zon'}, samen: g, stappen: [keuze('Kies de beste uitleg.', g, fo, r, {hint: h})]}; }
    const ids = ['zon', 'proxima', 'sirius', 'arcturus', 'rigel', 'betelgeuze', 'siriusb'], a = kies(ids, r), b = kies(ids.filter(q => q !== a), r), wat = r() < .5, w = q => wat ? STER[q].T : maalZon(STER[q].R, STER[q].T), g = w(a) > w(b) ? a : b;
    return {tag: 'vergelijken', prompt: `Vergelijk ${STER[a].naam} en ${STER[b].naam} in het HR-diagram.`, beeld: {scene: 'hr', T: STER[a].T, L: maalZon(STER[a].R, STER[a].T), kies: a, ook: b}, samen: `${hoofd(STER[g].naam)} ${wat ? 'is heter' : 'straalt meer uit'}.`, stappen: [
      keuze(wat ? 'Welke ster is het heetst?' : 'Welke ster straalt het meeste vermogen uit?', STER[g].naam, [STER[a].naam, STER[b].naam], r, {hint: wat ? 'De heetste sterren staan links.' : 'Hoe hoger, hoe meer vermogen.'})]};
  },
  kwadraat(nv, r) {
    if (r() < .4) { const n = kies([2, 3, 4, 5, 10], r), ver = r() < .5; return {tag: 'verhouding', prompt: `Twee sterren stralen evenveel vermogen uit. Ster B staat ${n} keer zo ${ver ? 'ver weg' : 'dichtbij'} als ster A.`, beeld: {scene: 'afstand', r: Math.min(3, n), n: ver ? n : 1 / n}, samen: `${n}² = ${n * n}. De intensiteit van B is ${n * n} keer zo ${ver ? 'klein' : 'groot'}.`, stappen: [
      getal(`Hoeveel keer zo ${ver ? 'klein' : 'groot'} is de intensiteit van ster B?`, n * n, 'keer', 'Het licht verdeelt zich over een oppervlak. Dat oppervlak groeit met het kwadraat van de afstand.', {}, [[n, 'Je vergeet het kwadraat.'], [2 * n, 'Je hebt keer 2 gedaan in plaats van het kwadraat.']])]}; }
    const S = kies(['sirius', 'wega', 'arcturus', 'aldebaran', 'rigel', 'zon'], r), {naam, R, T, d} = STER[S], P = +(maalZon(R, T) * ZON.P).toPrecision(3), rm = S === 'zon' ? AE : +(d * LJ).toPrecision(3), I = intensiteit(P, rm);
    if (r() < .5) return {tag: 'intensiteit', prompt: `${hoofd(naam)} straalt ${macht(P)} W uit. De afstand tot de aarde is ${macht(rm)} m. Bereken de intensiteit bij de aarde.`, beeld: {scene: 'afstand', r: 2}, samen: `I = P/(4πr²) = ${macht(P)}/(4π · (${macht(rm)})²) = ${macht(I)} W/m².`, stappen: [
      reken('Hoe groot is het boloppervlak waarover het licht zich verdeelt?', 4 * Math.PI * rm * rm, 'm²', 'A = 4πr², met r de afstand tot de ster.', {}, [[deel(4 * Math.PI * rm).m, 'Vergeet het kwadraat van r niet.']]), reken('Bereken de intensiteit.', I, 'W/m²', 'I = P/A.', {})]};
    return {tag: 'afstand', prompt: `Van ${naam} meet je bij de aarde een intensiteit van ${macht(+I.toPrecision(3))} W/m². De ster straalt ${macht(P)} W uit. Bereken de afstand.`, beeld: {scene: 'afstand', r: 2}, samen: `r = √(P/(4πI)) = ${macht(Math.sqrt(P / 4 / Math.PI / +I.toPrecision(3)))} m.`, stappen: [
      keuze('Welke formule geeft de afstand?', 'r = √(P / (4πI))', ['r = P / (4πI)', 'r = √(4πI / P)', 'r = 4πI / P'], r, {hint: 'Begin met I = P/(4πr²). Haal r² naar voren en neem de wortel.'}), reken('Bereken de afstand.', Math.sqrt(P / 4 / Math.PI / +I.toPrecision(3)), 'm', 'Reken eerst P/(4πI) uit. Neem daarna de wortel.', {})]};
  },
  stefan(nv, r) {
    const t = r();
    if (t < .4) { const [wat, n, x] = kies([['de temperatuur 2 keer zo hoog', 16, '2⁴ = 16'], ['de straal 3 keer zo groot', 9, '3² = 9'], ['de straal 10 keer zo groot', 100, '10² = 100'], ['de temperatuur 3 keer zo hoog', 81, '3⁴ = 81'], ['de straal 2 keer zo groot en de temperatuur ook 2 keer zo hoog', 64, '2² · 2⁴ = 64']], r), T = wat.includes('temperatuur') ? (n === 81 ? 17340 : 11560) : 5780, R = wat.includes('straal') ? (n === 9 ? 3 : n === 100 ? 10 : 2) : 1; return {tag: 'verhouding', prompt: `Bij ster B is ${wat} als bij ster A. Hoeveel keer zoveel vermogen straalt ster B uit?`, beeld: {scene: 'ster', T, R, zonder: true}, samen: `${x}.`, stappen: [getal('Hoeveel keer zoveel?', n, 'keer', 'P = σ · 4πR² · T⁴. De straal telt in het kwadraat, de temperatuur tot de vierde macht.', {}, [[n === 16 ? 2 : n === 9 ? 3 : 10, 'Denk aan de macht in de formule.']])]}; }
    const S = kies(['sirius', 'proxima', 'arcturus', 'aldebaran', 'rigel', 'siriusb'], r), {naam, R, T} = STER[S], Rm = +(R * ZON.R).toPrecision(3), P = vermogen(Rm, T), Pg = +P.toPrecision(3);
    if (t < .7) return {tag: 'vermogen', prompt: `${hoofd(naam)} heeft een straal van ${macht(Rm)} m en een temperatuur van ${duizend(T)} K. Bereken het uitgestraalde vermogen. σ = 5,67·10⁻⁸ W/(m²·K⁴).`, beeld: {scene: 'ster', T, R, zonder: true}, samen: `P = σ · 4πR² · T⁴ = ${macht(P)} W.`, stappen: [
      reken('Bereken de oppervlakte van de ster.', 4 * Math.PI * Rm * Rm, 'm²', 'A = 4πR².', {}, [[deel(Math.PI * Rm * Rm).m, 'Dat is de oppervlakte van een cirkel. Een bol heeft 4πR².']]), reken('Bereken het vermogen.', P, 'W', 'P = σ · A · T⁴.', {zonder: false})]};
    return {tag: 'straal van de ster', prompt: `${hoofd(naam)} straalt ${macht(Pg)} W uit bij een temperatuur van ${duizend(T)} K. Bereken de straal. σ = 5,67·10⁻⁸ W/(m²·K⁴).`, beeld: {scene: 'ster', T, R, zonder: true, geheim: true}, samen: `A = P/(σT⁴), R = √(A/4π) = ${macht(straalUit(Pg, T))} m.`, stappen: [
      reken('Bereken de oppervlakte.', Pg / (SIGMA * T ** 4), 'm²', 'P = σ · A · T⁴, dus A = P/(σ · T⁴).', {}), reken('Bereken de straal.', straalUit(Pg, T), 'm', 'A = 4πR², dus R = √(A/4π).', {geheim: false, zonder: false})]};
  },
  doppler(nv, r) {
    const lam = kies([656.3, 486.1, 434], r), p = kies([.004, .008, .012, .02, -.004, .03], r), gem = +(lam * (1 + p)).toFixed(1), d = +(gem - lam).toFixed(1), v = Math.abs(d) / lam * C, weg = d > 0;
    return {tag: weg ? 'roodverschuiving' : 'blauwverschuiving', prompt: `Een waterstoflijn ligt in het lab bij ${lam.toFixed(1).replace('.', ',')} nm. In het licht van een sterrenstelsel ligt hij bij ${gem.toFixed(1).replace('.', ',')} nm.`, beeld: {scene: 'doppler', v: p}, samen: `v = ${k(Math.abs(d))}/${String(lam).replace('.', ',')} · 3,00·10⁸ = ${macht(v)} m/s, ${weg ? 'van ons af' : 'naar ons toe'}.`, stappen: [
      keuze('Beweegt het stelsel naar ons toe of van ons af?', weg ? 'van ons af' : 'naar ons toe', ['van ons af', 'naar ons toe'], r, {hint: 'Wordt de golflengte langer, dan is de lijn naar rood verschoven. De bron beweegt dan van ons af.'}),
      getal('Hoe groot is de verschuiving Δλ?', Math.abs(d), 'nm', 'Trek de golflengte in het lab af van de gemeten golflengte. Vul een positief getal in.', {}),
      reken('Bereken de snelheid. De lichtsnelheid is 3,00·10⁸ m/s.', v, 'm/s', 'Δλ/λ = v/c, dus v = c · Δλ/λ. Deel door de golflengte in het lab.', {})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
