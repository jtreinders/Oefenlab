/* Bruin bakken – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/koken-bruin-bakken.test.mjs. Temperatuur in °C, tijd in minuten. */
import {kies, keuze} from '../../gedeeld/vraagbouw.js';
import {meerkeuze, klem} from '../keuken.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'iedereen', naam: 'iedereen'}];
export const vanaf = () => true;

/* ---------- het oppervlak: eerst droog, dan pas heter dan 100 °C ---------- */
export const BRUIN = 140;                       // vanaf hier gaat bruin worden snel (grens in het lab)
export const NAT = {nat: 1.6, droog: .3};       // hoeveel water er op en vlak onder het oppervlak zit
/** Minuten totdat het oppervlak droog is. Een hetere pan verdampt het water sneller; bij 100 °C of lager lukt het niet. */
export const droogtijd = (pan, water = 'nat') => pan <= 102 ? Infinity : NAT[water] * 160 / (pan - 100);
/** Temperatuur van het oppervlak na t minuten in een pan van `pan` graden. */
export function oppervlak(t, pan, water = 'nat') {
  const d = droogtijd(pan, water), top = Math.min(100, pan);
  if (t <= d) return 20 + (top - 20) * (1 - Math.exp(-t / .12));
  return 100 + (pan - 5 - 100) * (1 - Math.exp(-(t - d) / 1.2));
}
/** Hoe snel wordt het bruin? Verdubbelt bij elke 12 graden erbij. zuurgraad: zuur remt, basisch versnelt (aanname in het model). */
export const ZUURGRAAD = {zuur: .35, gewoon: 1, basisch: 3};
export const tempo = (T, zg = 'gewoon') => T < 105 ? 0 : Math.min(4, .28 * 2 ** ((T - 150) / 12)) * ZUURGRAAD[zg];
const cache = new Map();
/** Bruining na t minuten: 0 = bleek, 1 = mooi bruin, vanaf 2,6 = verbrand. */
export function bruining(t, pan, water = 'nat', zg = 'gewoon') {
  const sl = [t, pan, water, zg].join(); if (cache.has(sl)) return cache.get(sl);
  let b = 0; const dt = .02; for (let s = 0; s < t - 1e-9; s += dt) b += tempo(oppervlak(s, pan, water), zg) * dt;
  if (cache.size > 900) cache.clear(); cache.set(sl, b); return b;
}
/** Een broodje in de oven van 200 °C: hete lucht geeft de warmte langzamer af dan een pan. */
export const broodje = (t, zg = 'gewoon') => bruining(t / 3, 180, 'nat', zg);
/** Friet in heet vet: weinig water op het oppervlak, maar de binnenkant koelt mee. */
export const friet = (t, T) => bruining(.7 * t, T, 'droog');
export const kleurnaam = b => b < .12 ? 'bleek' : b < .7 ? 'goudgeel' : b < 1.7 ? 'bruin' : b < 2.8 ? 'donkerbruin' : 'verbrand';

/* ---------- karamel: elke suiker heeft een eigen begintemperatuur ---------- */
export const SUIKERS = [{id: 'fructose', n: 'fructose', w: 'uit fruit', T: 110}, {id: 'glucose', n: 'glucose', w: 'druivensuiker', T: 150}, {id: 'sacharose', n: 'sacharose', w: 'tafelsuiker', T: 170}, {id: 'maltose', n: 'maltose', w: 'moutsuiker', T: 180}, {id: 'lactose', n: 'lactose', w: 'melksuiker', T: 203}];
export const karamel = T => SUIKERS.filter(s => T >= s.T).map(s => s.n);

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'reactie', titel: 'Wat maakt eten bruin?', ex: 'eiwit en suiker, samen', desc: 'Leg de maillardreactie uit.'},
  {id: 'water', titel: 'Eerst droog, dan bruin', ex: 'waarom blijft gekookt eten bleek?', desc: 'Lees de grafiek van het oppervlak af.'},
  {id: 'karamel', titel: 'Karamel', ex: 'welke suiker kleurt het eerst?', desc: 'Voorspel wat er bij een temperatuur gebeurt.'},
  {id: 'tempo', titel: 'Sneller of langzamer', ex: 'waarom is een pretzel zo bruin?', desc: 'Leg uit wat het bruin worden sneller maakt.'},
  {id: 'mis', titel: 'Wat ging er mis?', ex: 'grijs vlees, zwarte friet', desc: 'Los een probleem in de keuken op.'}
];
export const levelsVoor = () => LEVELS;
const zoom = (u0, u1) => ({scene: 'reactie', u0, u1}), pan = (T, t, x = {}) => ({scene: 'pan', T, t, water: 'nat', ...x});
const MAKERS = {
  reactie: r => meerkeuze('reactie', [
    ['Welke twee stoffen reageren met elkaar in de maillardreactie?', 'suikers en aminozuren', ['water en zout', 'vet en zuurstof'], 'Kijk naar de legenda bij het beeld.', zoom(0, 0), 'Suikers en aminozuren reageren met elkaar. Aminozuren zijn de bouwstenen van eiwit.'],
    ['Wat ontstaat er bij de maillardreactie?', 'geurstoffen, smaakstoffen en bruine stoffen', ['alleen water', 'alleen zwarte koolstof'], 'Denk aan de geur van geroosterd brood.', zoom(0, 1), 'Er ontstaan honderden stoffen. Daardoor ruikt en smaakt gebakken eten anders dan gekookt eten.'],
    ['Wat is het verschil tussen karamelliseren en de maillardreactie?', 'Bij karamelliseren zijn er geen aminozuren nodig.', ['Karamelliseren gebeurt in koud water.', 'Bij karamelliseren is geen suiker nodig.'], 'Karamel maak je in een pan met alleen suiker.', {scene: 'suiker', T: 175}, 'Karamel ontstaat uit suiker alleen. Voor maillard heb je ook aminozuren uit eiwit nodig.'],
    ['Een korst van brood is bruin. Het kruim is wit. Hoe komt dat?', 'Alleen de buitenkant wordt droog en veel heter dan 100 °C.', ['In het kruim zit geen meel.', 'De bakker verft de korst.'], 'Binnen in het brood zit nog veel water.', zoom(0, 1), 'Zolang er water in het kruim zit, blijft het daar rond 100 °C. Dat is te koud om snel bruin te worden.'],
    ['Waarom ruik je gebakken uien al in de gang?', 'Er ontstaan kleine moleculen die als gas naar je neus gaan.', ['De ui verdampt helemaal.', 'De bruine stoffen vliegen door de lucht.'], 'Een geur is altijd een gas.', zoom(0, 1), 'De kleine geurmoleculen verdampen. De grote bruine moleculen blijven in de pan.'],
    ['In een wit toastje zit eiwit én zetmeel. Welke stof uit zetmeel doet mee aan de maillardreactie?', 'suiker die uit het zetmeel loskomt', ['het water in het zetmeel', 'zout uit het zetmeel'], 'Zetmeel is een lange keten van glucose.', zoom(0, 0), 'Zetmeel bestaat uit glucose. Bij verhitten en rijzen komen er kleine suikers vrij. Die reageren met aminozuren.', {u1: 1}]], r),
  water(r) {
    const T = kies([100, 140, 160, 180, 200], r), t = kies([1, 2, 5, 6], r), o = Math.round(oppervlak(t, T)), heet = o > 103;
    return {tag: 'grafiek', prompt: `Een nat stuk vlees ligt ${t === 1 ? '1 minuut' : `${t} minuten`} in een pan van ${T} °C. Is het oppervlak al droog?`, beeld: pan(T, t, {geheim: true}), samen: heet ? `Het oppervlak is ${o} °C. Het is dus droog en kan bruin worden.` : `Het oppervlak is ongeveer 100 °C. Er verdampt nog water. Bruin worden lukt nog niet.`, stappen: [
      keuze('Hoe warm is het oppervlak? Lees de lijn af.', heet ? 'duidelijk boven 100 °C' : 'ongeveer 100 °C', ['ongeveer 100 °C', 'duidelijk boven 100 °C'], r, {hint: `Zoek ${t} op de onderste as en ga omhoog tot de lijn.`}),
      keuze('Is het oppervlak droog?', heet ? 'ja, het water is verdampt' : 'nee, er verdampt nog water', ['ja, het water is verdampt', 'nee, er verdampt nog water'], r, {hint: 'Zolang er water verdampt, blijft het oppervlak rond 100 °C.', toon: {geheim: false}})]};
  },
  karamel(r) {
    const T = kies([105, 120, 160, 175, 190, 210], r), w = karamel(T), s = kies(SUIKERS.filter(x => Math.abs(x.T - T) >= 5), r), ja = T >= s.T, g = w.length ? (w.length === 5 ? 'alle vijf' : `${w.length} van de vijf`) : 'geen enkele';
    return {tag: 'karamel', prompt: `Vijf suikers liggen op een plaat van ${T} °C. Welke worden bruin?`, beeld: {scene: 'suiker', T, geheim: true}, samen: `Bij ${T} °C ${w.length === 1 ? 'karamelliseert' : 'karamelliseren'} ${g}${w.length && w.length < 5 ? `: ${w.join(', ')}` : ''}.`, stappen: [
      keuze(`Karamelliseert ${s.n} (${s.w}) bij ${T} °C?`, ja ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: `Vergelijk ${T} °C met het getal onder ${s.n}.`}),
      keuze('Hoeveel van de vijf suikers karamelliseren?', g, ['geen enkele', '1 van de vijf', '2 van de vijf', '3 van de vijf', '4 van de vijf', 'alle vijf'], r, {hint: `Tel de suikers met een getal van ${T} of lager.`, toon: {geheim: false}})]};
  },
  tempo: r => meerkeuze('tempo', [
    ['Een pretzel gaat voor het bakken in een basisch bad. Wat doet dat?', 'De korst wordt sneller en donkerder bruin.', ['De korst blijft wit.', 'De pretzel wordt zoeter van binnen.'], 'Vergelijk de drie broodjes in Vrij proberen.', {scene: 'zuurgraad', t: 17, open: true}, 'In een basische omgeving reageren aminozuren sneller met suikers.', {open: false}],
    ['Je dept het vlees droog met keukenpapier. Waarom wordt het nu sneller bruin?', 'Er hoeft minder water te verdampen.', ['Papier maakt het vlees warmer.', 'Er blijft suiker van het papier achter.'], 'Zolang er water verdampt, blijft het oppervlak rond 100 °C.', pan(180, 4, {water: 'nat'}), 'Een droog oppervlak komt sneller boven 140 °C.', {water: 'droog'}],
    ['Je legt de hele pan vol natte champignons. Ze worden grijs en niet bruin. Waarom?', 'Er komt zo veel water vrij dat de pan rond 100 °C blijft.', ['Champignons bevatten geen eiwit.', 'De pan is te schoon.'], 'Wat zie je onder in de pan staan?', pan(140, 3), 'Bak kleine porties in een hete pan. Dan kan het water snel weg.'],
    ['Je smeert melk op een broodje voor het in de oven gaat. Waarom wordt de korst bruiner?', 'In melk zitten eiwit én suiker.', ['Melk is basisch, net als zeep.', 'Melk maakt de oven heter.'], 'Welke twee stoffen heb je nodig voor maillard?', zoom(0, 0), 'Melk levert aminozuren en lactose. Dat zijn precies de twee stoffen die je nodig hebt.', {u1: 1}],
    ['Je zet de oven van 160 °C op 180 °C. Wat gebeurt er met het bruin worden?', 'Het gaat veel sneller.', ['Het gaat precies even snel.', 'Het stopt.'], 'Bij een hogere temperatuur botsen deeltjes vaker en harder.', pan(160, 6), 'Bijna elke reactie gaat sneller als het warmer is. In dit lab wordt het tempo bij 12 graden erbij twee keer zo groot.', {T: 180}],
    ['Je doet citroensap over de aardappelschijfjes. Ze blijven bleker in de oven. Waarom?', 'Zuur remt de maillardreactie.', ['Zuur haalt alle suiker weg.', 'Zuur koelt de oven af.'], 'Kijk naar het zure broodje.', {scene: 'zuurgraad', t: 17, open: true}, 'In een zure omgeving reageren aminozuren minder snel met suikers.', {open: false}]], r),
  mis: r => meerkeuze('keukenprobleem', [
    ['Je biefstuk is grijs en ligt in een plas vocht. Wat doe je de volgende keer?', 'droogdeppen, de pan heter maken en minder tegelijk bakken', ['extra water in de pan doen', 'een deksel op de pan leggen'], 'Het water moet snel weg kunnen.', pan(140, 4), 'Pas als het oppervlak droog is, wordt het heter dan 100 °C en kleurt het bruin.', {T: 180, water: 'droog'}],
    ['Je friet is donkerbruin. Waarom kun je die beter niet eten?', 'In donkere friet zit meer acrylamide.', ['In donkere friet zit meer water.', 'Donkere friet bevat meer vitamine C.'], 'Bij zetmeel dat heet en droog bakt, ontstaat nog een stof.', {scene: 'friet', T: 190, t: 5}, 'Bak friet goudgeel, op hoogstens 175 °C. Dan ontstaat er minder acrylamide.', {T: 170, t: 5}],
    ['Ontstaat er acrylamide als je aardappels kookt in water?', 'nee, water wordt niet heter dan 100 °C', ['ja, juist in water', 'ja, maar alleen met zout'], 'Acrylamide ontstaat pas boven ongeveer 120 °C.', {scene: 'friet', T: 100, t: 8}, 'Koken en stomen blijven onder de 120 °C. Bakken, roosteren en frituren niet.'],
    ['Een vriend zegt: "Door vlees aan te braden schroei je het dicht. Dan kan er geen sap uit." Klopt dat?', 'Nee, een bruine korst laat gewoon vocht door.', ['Ja, de korst is waterdicht.', 'Ja, maar alleen bij kip.'], 'Luister naar de pan. Het blijft sissen.', pan(180, 6), 'Het sissen is water dat verdampt. Aanbraden doe je voor de smaak en de geur.'],
    ['Je karamel is zwart en smaakt bitter. Wat ging er mis?', 'De suiker is te heet geworden.', ['Er zat te weinig eiwit in.', 'De suiker was te nat.'], 'Karamel gaat van goud naar bruin naar zwart.', {scene: 'suiker', T: 210}, 'Haal de pan van het vuur als de karamel amberkleurig is. De hete pan gaart nog even door.'],
    ['Je wilt morgen aardappels bakken. Waar bewaar je ze?', 'op een koele, donkere plek buiten de koelkast', ['in de koelkast', 'in de vriezer'], 'In de koelkast maakt een rauwe aardappel extra suiker.', {scene: 'friet', T: 175, t: 4}, 'Meer suiker geeft bij het bakken meer bruin en meer acrylamide.']], r)
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
export {klem};
