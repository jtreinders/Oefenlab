/* Het ei – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/koken-ei.test.mjs. Temperatuur in °C, tijd in minuten. */
import {kies, keuze} from '../../gedeeld/vraagbouw.js';
import {meerkeuze, klem, reeks} from '../keuken.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'iedereen', naam: 'iedereen'}];
export const vanaf = () => true;

/* ---------- eiwitten ---------- */
/** Temperatuur waarbij een eiwit uit het wit zich ontvouwt, en het aandeel in alle eiwit van het wit. */
export const EIWIT = {ovotransferrine: {T: 61, deel: 12}, ovalbumine: {T: 84, deel: 54}};
/** Deel van de moleculen dat ontvouwen is (0–1), als het ei lang genoeg op temperatuur T is. */
export const ontvouwen = (T, Tm) => 1 / (1 + Math.exp((Tm - T) / 1.2));
/** Stevigheid van 0 (vloeibaar) tot 1 (stevig). Wit stolt tussen 60 en 65 °C, dooier tussen 62 en 70 °C. */
export const stevigWit = T => klem((T - 60) / 5, 0, 1), stevigGeel = T => klem((T - 62) / 8, 0, 1);
export const toestandWit = T => T < 60 ? 'vloeibaar' : T < 65 ? 'half gestold' : 'gestold', toestandGeel = T => T < 62 ? 'vloeibaar' : T < 70 ? 'dik en smeuïg' : 'stevig';

/* ---------- een ei koken: warmte van buiten naar binnen ---------- */
/** Het ei als bol van 44 mm, de dooier 30 mm. a = warmtevereffening van ei in mm²/s. */
export const EI = {R: 22, dooier: 15, a: .14, water: 100, koud: 10};
const cache = new Map();
/** Temperatuur per schil van 1 mm (index = afstand tot het midden), en de hoogste temperatuur tot dan toe.
    koel: na het koken in koud water ('koud') of gewoon in de hete pan laten staan ('pan'); na = minuten daarna. */
export function schillen(t, T0 = 4, koel = 'koud', na = 0) {
  const sl = [t, T0, koel, na].join(); if (cache.has(sl)) return cache.get(sl);
  const {R, a, dooier} = EI, dt = 1, T = Array(R + 1).fill(T0), max = [...T]; let heet = 0;
  const stap = rand => { const o = [...T]; o[R] = rand; T[R] = rand; for (let i = 1; i < R; i++) T[i] = o[i] + a * dt * (o[i + 1] - 2 * o[i] + o[i - 1] + (o[i + 1] - o[i - 1]) / i); T[0] = o[0] + a * dt * 6 * (o[1] - o[0]); T.forEach((v, i) => { max[i] = Math.max(max[i], v); }); if (T[dooier] >= 88) heet += dt / 60; };
  for (let s = 0; s < t * 60; s += dt) stap(EI.water);
  for (let s = 0; s < na * 60; s += dt) stap(koel === 'pan' ? EI.water - 1.5 * s / 60 : EI.koud);
  const uit = {T, max, heet}; if (cache.size > 400) cache.clear(); cache.set(sl, uit); return uit;
}
export const midden = (t, T0) => schillen(t, T0).T[0], grens = (t, T0) => schillen(t, T0).T[EI.dooier];
/** Groene rand: 0 = geen, 1 = duidelijk. Hangt af van hoelang de buitenkant van de dooier heel heet is (aanname in het model). */
export const rand = heet => klem((heet - 1) / 5, 0, 1);
export const DOOIER = {zacht: 'vloeibaar midden', half: 'smeuïg midden', hard: 'helemaal stevig'};
/** Hoe is de dooier na t minuten? */
export const dooier = (t, T0) => { const m = midden(t, T0); return m < 50 ? 'zacht' : m < 70 ? 'half' : 'hard'; };

/* ---------- eiwit kloppen ---------- */
/** Schuim na m minuten kloppen: volume (1 = begin), vocht dat uitlekt (0–1). bij: niets, dooier of zuur. */
export function schuim(m, bij = 'niets') {
  const top = bij === 'dooier' ? .5 : 6, teLang = bij === 'zuur' ? 9 : 6, over = klem((m - teLang) / 3, 0, 1);
  return {volume: 1 + top * (1 - Math.exp(-m / 1.6)) * (1 - .35 * over), lek: bij === 'dooier' ? 0 : over, pieken: bij === 'dooier' ? 'geen schuim' : m < 1.5 ? 'losse bellen' : m < 3.5 ? 'zachte pieken' : over ? 'korrelig, er loopt vocht uit' : 'stijve pieken'};
}

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'eiwit', titel: 'Wat gebeurt er met eiwit?', ex: 'opgevouwen, uitgerold, netwerk', desc: 'Leg uit waarom een ei hard wordt.'},
  {id: 'temp', titel: 'Wit en dooier', ex: 'wat is er bij 65 °C gestold?', desc: 'Voorspel de toestand bij een temperatuur.'},
  {id: 'tijd', titel: 'Hoelang koken?', ex: '6 minuten: zacht of hard?', desc: 'Lees af hoe warm het midden is.'},
  {id: 'schuim', titel: 'Eiwit kloppen', ex: 'waarom mag er geen dooier bij?', desc: 'Leg uit hoe schuim ontstaat en inzakt.'},
  {id: 'mis', titel: 'Wat ging er mis?', ex: 'een groene rand om de dooier', desc: 'Los een probleem in de keuken op.'}
];
export const levelsVoor = () => LEVELS;
const een = (u0, u1, x = {}) => ({scene: 'een', u0, u1, ...x});
const MAKERS = {
  eiwit: r => meerkeuze('eiwit', [
    ['Hoe ziet een eiwitmolecuul in een rauw ei eruit?', 'als een lange keten die is opgevouwen', ['als een los bolletje van één atoom', 'als een plat velletje dat hard is'], 'Kijk naar het beeld. Volg de keten.', een(0, 0), 'Een eiwit is een lange keten. In een rauw ei is die keten opgevouwen tot een propje.'],
    ['Wat doet warmte als eerste met de eiwitten in een ei?', 'De ketens trillen harder en rollen uit.', ['De ketens smelten.', 'De ketens worden kleiner en harder.'], 'Bij een hogere temperatuur bewegen deeltjes sneller.', een(0, 0), 'Door de warmte trilt de keten los. Het propje rolt uit. Dat heet denaturatie.', {u1: 1}],
    ['Waarom wordt een ei stevig als je het kookt?', 'De uitgerolde ketens haken aan elkaar en vormen een netwerk.', ['Al het water verdampt uit het ei.', 'De eiwitten bevriezen.'], 'Een gekookt ei is bijna even zwaar als een rauw ei. Het water is er dus nog.', {scene: 'temp', T: 20, alleen: true}, 'De ketens vormen een netwerk. Het water zit daarin gevangen.', {T: 92}],
    ['Waar is het water in een hardgekookt ei gebleven?', 'Het zit gevangen in het netwerk van eiwit.', ['Het is door de schaal verdampt.', 'Het is veranderd in eiwit.'], 'Het wit van een ei bestaat voor ongeveer 90% uit water, ook na het koken.', {scene: 'temp', T: 92, alleen: true}, 'Een ei blijft na het koken vol water. Het netwerk houdt het vast.'],
    ['Kun je een hardgekookt ei weer vloeibaar maken door het af te koelen?', 'Nee, de ketens zitten in een netwerk aan elkaar vast.', ['Ja, de ketens vouwen vanzelf weer op.', 'Ja, maar alleen in de vriezer.'], 'Denk aan een ei uit de koelkast dat gisteren gekookt is.', {scene: 'temp', T: 92, alleen: true}, 'Smelten en stollen van water kun je omkeren. Het stollen van een ei niet.'],
    ['Waarom wordt helder eiwit wit als het stolt?', 'Het netwerk kaatst licht alle kanten op.', ['Er komt een witte kleurstof vrij.', 'Het vet uit de dooier trekt in het wit.'], 'Licht gaat recht door losse, kleine propjes heen.', {scene: 'temp', T: 92, alleen: true}, 'De klonten in het netwerk zijn groot genoeg om licht te verstrooien. Daarom zie je wit.'],
    ['Welke stukjes van de keten zitten in een rauw ei vooral aan de binnenkant?', 'de stukjes die water afstoten', ['de stukjes die graag bij water zitten', 'de stukjes met lucht erin'], 'Buiten het propje zit overal water.', een(0, 0), 'De waterafstotende stukjes verstoppen zich binnenin, weg van het water.']], r),
  temp(r) {
    const T = kies([45, 55, 66, 67, 72, 75, 90], r), w = toestandWit(T), d = toestandGeel(T);
    return {tag: 'temperatuur', prompt: `Je houdt een ei heel lang op ${T} °C. Hoe zijn het wit en de dooier?`, beeld: {scene: 'temp', T}, samen: `Bij ${T} °C is het wit ${w} en de dooier ${d}.`, stappen: [
      keuze('Hoe is het wit?', w, ['vloeibaar', 'gestold'], r, {hint: 'Wit stolt tussen 60 en 65 °C.', toon: {wit: true}}),
      keuze('Hoe is de dooier?', d, ['vloeibaar', 'dik en smeuïg', 'stevig'], r, {hint: 'De dooier wordt dikker vanaf ongeveer 62 °C en is stevig vanaf ongeveer 70 °C.', toon: {geel: true}})]};
  },
  tijd(r) {
    const T0 = kies([4, 20], r), t = kies([4, 5, 6, 7, 8, 12, 13], r), m = midden(t, T0), soort = m >= 70;
    return {tag: 'grafiek', prompt: `Een ei uit de ${T0 === 4 ? 'koelkast (4 °C)' : 'kast (20 °C)'} ligt ${t} minuten in kokend water. Is de dooier dan helemaal stevig?`, beeld: {scene: 'koken', t, T0, geheim: true}, samen: `Na ${t} minuten is het midden ongeveer ${Math.round(m)} °C. De dooier is ${soort ? 'helemaal stevig' : 'nog niet helemaal stevig'}.`, stappen: [
      keuze('Hoe warm is het midden van de dooier? Lees de onderste lijn af.', m >= 70 ? '70 °C of hoger' : 'lager dan 70 °C', ['70 °C of hoger', 'lager dan 70 °C'], r, {hint: `Zoek ${t} minuten op de onderste as. Ga omhoog tot de lijn van het midden.`}),
      keuze('Is de dooier helemaal stevig?', soort ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: 'Dooier is stevig vanaf ongeveer 70 °C.', toon: {geheim: false}})]};
  },
  schuim: r => meerkeuze('schuim', [
    ['Wat houdt de luchtbellen in stijfgeklopt eiwit vast?', 'een vliesje van uitgerolde eiwitten', ['een laagje vet', 'de kou van de lucht'], 'Kijk in het vergrote beeld wat er om de bel heen zit.', {scene: 'schuim', m: 4}, 'Kloppen rolt eiwitten uit. Ze gaan om de luchtbel zitten en haken aan elkaar.'],
    ['Er komt een beetje dooier bij het wit. Waarom wordt het nu niet stijf?', 'Vet en andere stoffen uit de dooier verdringen de eiwitten om de bel.', ['De dooier maakt het wit te koud.', 'De dooier neemt alle lucht op.'], 'In dooier zit veel vet. In wit bijna niet.', {scene: 'schuim', m: 4, bij: 'dooier', open: true}, 'De stoffen uit de dooier nemen de plaats van het eiwit in. Het vliesje wordt zwak en de bellen knappen.'],
    ['Welke kant van de eiwitketen steekt in de luchtbel?', 'de stukjes die water afstoten', ['de stukjes die graag bij water zitten', 'geen enkel stukje'], 'In de bel zit lucht en geen water.', {scene: 'schuim', m: 4}, 'De waterafstotende stukjes gaan weg van het water: naar de lucht.'],
    ['Je klopt eiwit veel te lang. Wat gebeurt er?', 'Het netwerk trekt te strak en er loopt vocht uit.', ['Het schuim blijft steeds verder groeien.', 'Het eiwit wordt weer gewoon vloeibaar en helder.'], 'De eiwitten blijven zich aan elkaar vastmaken.', {scene: 'schuim', m: 5}, 'Te lang geklopt schuim wordt korrelig en lekt.', {m: 11}],
    ['Een bakker doet een paar druppels citroensap bij het eiwit. Waarom?', 'Zuur maakt het schuim minder snel te stijf en korrelig.', ['Zuur maakt extra luchtbellen.', 'Zuur haalt het water weg.'], 'Vergelijk in Vrij proberen het kloppen met en zonder zuur.', {scene: 'schuim', m: 5, bij: 'zuur'}, 'Zuur remt sterke bindingen tussen de eiwitten. Je klopt het schuim minder snel stuk.'],
    ['Waarom hoef je eiwit niet te verwarmen om er schuim van te maken?', 'Kloppen kan de ketens ook uitrollen.', ['Kloppen maakt het eiwit 60 °C.', 'In schuim blijven alle ketens opgevouwen.'], 'De garde trekt aan de ketens en duwt ze naar de rand van een bel.', {scene: 'schuim', m: 3}, 'Eiwit rolt uit door warmte, maar ook door kloppen of door zuur.']], r),
  mis: r => meerkeuze('keukenprobleem', [
    ['Om de dooier van je hardgekookte ei zit een grijsgroene rand. Wat is er gebeurd?', 'Het ei is te lang heet gebleven.', ['Het ei is bedorven.', 'Het ei was te vers.'], 'IJzer uit de dooier en zwavel uit het wit reageren bij lang verhitten.', {scene: 'koken', t: 15, T0: 4, na: 6, koel: 'pan'}, 'De rand is ijzersulfide. Hij is niet schadelijk. Koel het ei na het koken meteen in koud water.'],
    ['Je wilt morgen geen groene rand om de dooier. Wat doe je?', 'korter koken en het ei meteen in koud water leggen', ['langer koken en het ei in de pan laten staan', 'zout in het kookwater doen'], 'De rand ontstaat als het ei lang heet blijft.', {scene: 'koken', t: 11, T0: 4, na: 6, koel: 'koud'}, 'In koud water stopt het garen snel. De rand krijgt geen kans.'],
    ['Je roerei is droog en er ligt water in de pan. Wat ging er mis?', 'Het ei werd te heet. Het netwerk trok samen en perste water naar buiten.', ['Er zat te weinig lucht in.', 'De eieren waren te koud.'], 'Hoe heter, hoe meer eiwitten zich aan elkaar vastmaken.', {scene: 'temp', T: 95}, 'Verwarm roerei rustig en haal het van het vuur als het nog zacht is.'],
    ['Je eiwit wil niet stijf worden. In de kom zat nog wat boter. Hoe komt dat?', 'Vet verstoort het vliesje van eiwit om de bellen.', ['Boter maakt het eiwit te warm.', 'Boter haalt zuurstof uit de lucht.'], 'Bij dooier in het wit gebeurt hetzelfde.', {scene: 'schuim', m: 4, bij: 'boter'}, 'Gebruik een schone, vetvrije kom.'],
    ['Je kookt een ei uit de koelkast 5 minuten. Een vriend kookt een even groot ei van 20 °C ook 5 minuten. Welk ei is van binnen het zachtst?', 'het ei uit de koelkast', ['het ei van 20 °C', 'ze zijn precies gelijk'], 'Welk ei moet het meest opwarmen?', {scene: 'koken', t: 5, T0: 4, geheim: true}, 'Een koud ei heeft meer warmte nodig. Het midden is dus later gaar.', {geheim: false}],
    ['Je giet hete melk in één keer bij geklopte eieren. Er komen klontjes in. Waarom?', 'Een deel van het ei werd te snel te heet en stolde.', ['De melk is bevroren.', 'Het ei lost niet op in vet.'], 'Boven ongeveer 60 °C beginnen de eiwitten te stollen.', {scene: 'temp', T: 82}, 'Giet de hete melk er langzaam bij en blijf roeren. Dan warmt al het ei rustig op.'],
    ['Een taart met rauw geklopt eiwit is voor je oma van 85. Wat is verstandig?', 'een recept kiezen waarin het ei goed verhit wordt', ['het eiwit langer kloppen', 'citroensap toevoegen en verder niets'], 'Kloppen en zuur rollen eiwitten uit, maar maken een ei niet betrouwbaar vrij van bacteriën.', {scene: 'schuim', m: 4}, 'Rauw ei kan salmonella bevatten. Ouderen, jonge kinderen, zwangeren en zieken eten het beter niet.']], r)
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
