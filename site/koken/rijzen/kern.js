/* Rijzen – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/koken-rijzen.test.mjs. Temperatuur in °C, tijd in uren of minuten. */
import {kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
import {meerkeuze, klem} from '../keuken.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'iedereen', naam: 'iedereen'}];
export const vanaf = () => true;

/* ---------- gist ---------- */
const TEMPO = [[0, .01], [4, .03], [10, .12], [15, .25], [20, .45], [25, .7], [30, .92], [35, 1], [40, .85], [45, .4], [50, .08], [55, 0], [100, 0]];
/** Hoe snel maakt gist CO₂? 1 = het snelst, bij ongeveer 35 °C. Vanaf 55 °C gaat gist dood. */
export function gist(T) { const i = TEMPO.findIndex(([q]) => T <= q); if (i <= 0) return TEMPO[0][1]; const [a, x] = TEMPO[i - 1], [b, y] = TEMPO[i]; return x + (y - x) * (T - a) / (b - a); }
export const DOOD = 55, BEST = 35;
/** Volume van het deeg na u uur rijzen (1 = begin). Boven 3 keer zo groot scheuren de vliesjes en zakt het deeg in. */
export function deeg(u, T) { const v = 1 + 1.15 * gist(T) * u; return v <= 3 ? v : Math.max(1.6, 3 - .8 * (v - 3)); }
export const ingezakt = (u, T) => 1 + 1.15 * gist(T) * u > 3;
/** Uren totdat het deeg twee keer zo groot is. */
export const dubbel = T => gist(T) > 0 ? 1 / (1.15 * gist(T)) : Infinity;

/* ---------- kneden ---------- */
/** Sterkte van het glutennetwerk na k minuten kneden (0–1). */
export const netwerk = k => klem(k / 10, 0, 1);
export const houdtVast = k => .15 + .8 * netwerk(k);

/* ---------- rijsmiddelen uit een zakje ---------- */
/** Deel van het gas dat vrijkomt: natriumwaterstofcarbonaat met water, met azijn, en bakpoeder met water. */
export const POEDER = [{id: 'soda', n: 'zuiveringszout', w: '+ water', gas: T => T < 60 ? .04 : klem(.04 + (T - 60) / 50, 0, .45)}, {id: 'azijn', n: 'zuiveringszout', w: '+ azijn', gas: () => 1}, {id: 'bak', n: 'bakpoeder', w: '+ water', gas: T => klem(.3 + .7 * (T - 20) / 45, .3, 1)}];
/** Liter CO₂ (bij 20 °C) uit m gram natriumwaterstofcarbonaat: 84 g geeft 24 L. */
export const PER_GRAM = .29;
export const liter = m => m * PER_GRAM;

/* ---------- in de oven ---------- */
/** Temperatuur in het midden van een brood na t minuten bakken. */
export const kern = t => 98 - 73 * Math.exp(-((t / 14) ** 2));
/** Hoogte van het brood (1 = bij het begin): groeit tot het kruim vast wordt, rond 70 °C. */
export const hoogte = t => 1 + .32 * klem((Math.min(kern(t), 70) - 25) / 45, 0, 1);
export const fase = t => { const T = kern(t); return T < DOOD ? 'gist werkt nog en gas zet uit' : T < 70 ? 'gist is dood, gas zet nog uit' : T < 90 ? 'het kruim wordt vast' : 'het brood is gaar'; };

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'gist', titel: 'Wat doet gist?', ex: 'suiker wordt gas', desc: 'Leg uit waar de bellen vandaan komen.'},
  {id: 'temp', titel: 'De juiste temperatuur', ex: 'deeg in de koelkast', desc: 'Voorspel hoe snel deeg rijst.'},
  {id: 'poeder', titel: 'Bakpoeder', ex: 'hoeveel gas geeft 3 gram?', desc: 'Voorspel en bereken hoeveel gas er ontstaat.'},
  {id: 'brood', titel: 'Van deeg naar brood', ex: 'waarom moet je kneden?', desc: 'Leg uit hoe een brood luchtig blijft.'},
  {id: 'mis', titel: 'Wat ging er mis?', ex: 'een plat brood', desc: 'Los een probleem in de keuken op.'}
];
export const levelsVoor = () => LEVELS;
const rijs = (T, u, x = {}) => ({scene: 'rijs', T, u, ...x}), net = (k, x = {}) => ({scene: 'kneden', k, ...x}), oven = (t, x = {}) => ({scene: 'oven', t, ...x}), poeder = (T, x = {}) => ({scene: 'poeder', T, ...x});
const MAKERS = {
  gist: r => meerkeuze('gist', [
    ['Welk gas maakt gist in het deeg?', 'koolstofdioxide', ['zuurstof', 'waterstof'], 'Het is hetzelfde gas als in frisdrank.', {scene: 'gist', geheim: true}, 'Gist zet suiker om in koolstofdioxide en alcohol. Het gas maakt bellen in het deeg.', {geheim: false}],
    ['Wat is gist?', 'een levende schimmel van één cel', ['een soort zout', 'een poeder dat uit meel ontstaat'], 'Gist heeft voedsel en water nodig.', {scene: 'gist'}, 'Gist is een heel klein organisme. In 1 gram zitten miljarden cellen.'],
    ['Waar leeft gist van in een deeg met alleen meel, water, zout en gist?', 'van suikers uit het zetmeel van het meel', ['van het zout', 'van de lucht in de oven'], 'Er is geen suiker toegevoegd. Toch rijst het deeg.', {scene: 'gist'}, 'Enzymen in het meel knippen zetmeel in kleine suikers. Die neemt de gist op.'],
    ['Wat gebeurt er met de alcohol die gist maakt?', 'Die verdampt bijna helemaal in de oven.', ['Die wordt weer suiker.', 'Die blijft als korst achter.'], 'Alcohol kookt al bij 78 °C.', {scene: 'gist'}, 'In de oven verdampt de alcohol. Van brood word je dus niet dronken.'],
    ['Eén molecuul glucose geeft twee moleculen alcohol. Hoeveel moleculen CO₂ ontstaan er ook?', '2', ['1', '6'], 'Glucose is C₆H₁₂O₆. Alcohol is C₂H₆O. Tel de C-atomen.', {scene: 'gist'}, 'C₆H₁₂O₆ → 2 C₂H₆O + 2 CO₂. Links en rechts staan 6 C-atomen.'],
    ['Waarom groeit een deeg als gist CO₂ maakt?', 'Het gas blijft in kleine bellen in het deeg zitten.', ['Het gas maakt het meel zwaarder.', 'Het gas lost helemaal op in het zout.'], 'Kijk naar een snee brood. Wat zijn de gaatjes?', net(10), 'Elke bel wordt groter door nieuw gas. Alle bellen samen duwen het deeg omhoog.']], r),
  temp(r) {
    const T = kies([4, 10, 20, 25, 35, 45, 60], r), g = gist(T), hoe = g < .15 ? (T >= DOOD ? 'helemaal niet' : 'heel langzaam') : g < .8 ? 'rustig' : 'het snelst', na = deeg(1, T);
    return {tag: 'grafiek', prompt: `Je laat brooddeeg 1 uur rijzen bij ${T} °C. Wat gebeurt er?`, beeld: rijs(T, 1, {geheim: true}), samen: `Bij ${T} °C werkt gist ${hoe}. ${na > 1.9 ? 'Het deeg is na een uur ongeveer twee keer zo groot.' : na > 1.2 ? 'Het deeg is na een uur wat groter, maar nog niet dubbel.' : 'Het deeg is na een uur bijna even groot.'}`, stappen: [
      keuze('Hoe snel werkt de gist? Lees de grafiek af.', hoe, ['helemaal niet', 'heel langzaam', 'rustig', 'het snelst'], r, {hint: `Zoek ${T} °C op de onderste as. Hoe hoog is de lijn daar?`}),
      keuze('Hoe groot is het deeg na 1 uur?', na > 1.9 ? 'ongeveer twee keer zo groot' : na > 1.2 ? 'groter, maar niet dubbel' : 'bijna even groot', ['bijna even groot', 'groter, maar niet dubbel', 'ongeveer twee keer zo groot'], r, {hint: 'Veel gas geeft een groot deeg. Weinig gas geeft een klein deeg.', toon: {geheim: false}})]};
  },
  poeder(r) {
    if (r() < .5) { const m = kies([2, 3, 4, 5, 10], r); return {tag: 'berekenen', prompt: `In je beslag zit ${m} gram zuiveringszout en genoeg zuur. Hoeveel liter CO₂ ontstaat er?`, beeld: poeder(20), samen: `${m} × 0,29 = ${String(+liter(m).toFixed(2)).replace('.', ',')} liter CO₂.`, stappen: [getal('1 gram zuiveringszout geeft 0,29 liter CO₂. Bereken het volume.', liter(m), 'L', `Reken uit: ${m} × 0,29.`, undefined, [[m / PER_GRAM, 'Je hebt gedeeld. Elke gram geeft 0,29 liter. Vermenigvuldig dus.'], [m, 'Dit is het aantal gram. Vermenigvuldig nog met 0,29.']])]}; }
    return meerkeuze('bakpoeder', [
      ['Je roert zuiveringszout door koud water. Waarom ontstaat er bijna geen gas?', 'Er is geen zuur bij.', ['Er is te weinig zuurstof.', 'Het water is te schoon.'], 'Vergelijk de eerste twee flessen.', poeder(20), 'Zuiveringszout is een base. Met een zuur reageert het en komt CO₂ vrij.'],
      ['Wat zit er in bakpoeder, maar niet in zuiveringszout?', 'een vast zuur en zetmeel', ['gist en suiker', 'lucht en zout'], 'Bakpoeder heeft alleen water nodig om te werken.', poeder(20), 'Bakpoeder is zuiveringszout met een zuur in poedervorm. Het zetmeel houdt het droog.'],
      ['Waarom staat er op bakpoeder: droog bewaren?', 'Met water begint de reactie al in het zakje.', ['Met water wordt het zout.', 'Met water gaan er gistcellen groeien.'], 'Wat gebeurt er in de derde fles?', poeder(20), 'Zodra het nat wordt, lossen het zuur en de base op. Dan komt het gas al vrij.'],
      ['Een recept heeft karnemelk en zuiveringszout, maar geen bakpoeder. Waarom rijst het beslag toch?', 'Karnemelk is zuur.', ['Karnemelk bevat gist.', 'Karnemelk is heel koud.'], 'Hoe smaakt karnemelk?', poeder(20), 'Het melkzuur uit de karnemelk reageert met het zuiveringszout. Zo ontstaat CO₂.'],
      ['Wat gebeurt er met beslag met bakpoeder als het in de oven warm wordt?', 'Er komt nog meer gas vrij.', ['Het gas wordt weer poeder.', 'De reactie stopt meteen.'], 'Vergelijk de derde fles koud en warm.', poeder(20), 'Het zuur in de meeste bakpoeders werkt pas goed als het warm wordt.', {T: 70}]], r);
  },
  brood: r => meerkeuze('brood', [
    ['Waarom kneed je brooddeeg?', 'Zo ontstaat een rekbaar netwerk dat gas vasthoudt.', ['Zo wordt de gist kleiner.', 'Zo verdampt het water.'], 'Vergelijk het vergrote deeg na 0 en na 10 minuten.', net(1), 'Door kneden vormen eiwitten uit het meel samen gluten. Dat netwerk rekt mee met de bellen.', {k: 10}],
    ['Uit welke stof in tarwemeel ontstaat het glutennetwerk?', 'eiwit', ['zetmeel', 'vet'], 'Ook in een ei maakt deze stof een netwerk.', net(8), 'Twee eiwitten uit tarwe, gliadine en glutenine, vormen samen met water gluten.'],
    ['Waarom groeit het brood in de oven eerst nog verder?', 'Gas zet uit als het warmer wordt.', ['Er komt extra meel bij.', 'De gist blijft tot het eind groeien.'], 'Denk aan een ballon die je opwarmt.', oven(8), 'Het gas in de bellen zet uit en water wordt damp. Ook maakt de gist nog even sneller gas.'],
    ['Waarom zakt een gaar brood niet in als het afkoelt?', 'Zetmeel en eiwit zijn stevig geworden.', ['Het gas kan nooit meer weg.', 'De korst is van steen.'], 'Wat gebeurt er in het kruim rond 70 °C?', oven(24), 'Het kruim is door de warmte vast geworden. De gaatjes blijven, ook als het gas eruit is.'],
    ['Bij welke temperatuur gaat gist dood?', 'bij ongeveer 55 °C', ['bij ongeveer 20 °C', 'pas bij 200 °C'], 'Kijk naar de stippellijn in de grafiek.', oven(12), 'Rond 55 °C sterven de gistcellen. In een gebakken brood leeft de gist dus niet meer.'],
    ['Hoe heet het in het midden van een brood dat gaar is, in een oven van 220 °C?', 'net onder de 100 °C', ['220 °C', '150 °C'], 'Er zit nog water in het kruim.', oven(30), 'Zolang er water in zit, blijft het kruim onder de 100 °C. Alleen de korst wordt heter.']], r),
  mis: r => meerkeuze('keukenprobleem', [
    ['Je lost gist op in water van 70 °C. Het deeg rijst niet. Hoe komt dat?', 'De gist is dood.', ['De gist slaapt.', 'Er zit te veel zuurstof in het water.'], 'Boven welke temperatuur sterft gist?', rijs(70, 1), 'Gebruik lauw water. Voelt het net warm aan je pols, dan is het goed.', {T: 35}],
    ['Het deeg is na een uur nog bijna even groot. In de keuken is het 16 °C. Wat doe je?', 'langer laten rijzen of een warmere plek zoeken', ['er kokend water over gieten', 'meteen bakken'], 'De gist leeft nog, maar werkt langzaam.', rijs(16, 1), 'Kou doodt gist niet. Het duurt alleen langer.', {u: 3}],
    ['Je brood is ingezakt en heeft grote gaten. Het deeg stond 5 uur bij 30 °C. Wat ging er mis?', 'Het heeft te lang gerezen.', ['Het heeft te kort gerezen.', 'Er zat te weinig gas in.'], 'Een ballon die te ver uitrekt, gaat stuk.', rijs(30, 5), 'De vliesjes zijn te dun geworden en scheuren. Het gas ontsnapt.'],
    ['Je cakebeslag met bakpoeder heeft twee uur op het aanrecht gestaan. De cake blijft plat. Waarom?', 'Een deel van het gas is al weg.', ['Het bakpoeder is doodgegaan.', 'Er is gist in gekomen.'], 'Bakpoeder begint te werken zodra het nat is.', poeder(20), 'Bak beslag met bakpoeder snel. Het dunne beslag houdt het gas niet lang vast.'],
    ['Je koekjes smaken naar zeep. Er zat zuiveringszout in, maar geen zuur. Wat is er gebeurd?', 'Een deel van de base is overgebleven.', ['Het zout is verdampt.', 'De gist heeft zeep gemaakt.'], 'Zonder zuur kan de base niet reageren.', poeder(70), 'Een overschot aan base smaakt naar zeep. Gebruik bakpoeder, of doe er iets zuurs bij.'],
    ['Je brood van glutenvrij meel blijft laag. Wat mist het deeg?', 'een netwerk dat het gas vasthoudt', ['gist die gas maakt', 'warmte in de oven'], 'De gist werkt gewoon. Waar blijft het gas?', net(0), 'Zonder gluten ontsnapt het gas. Bakkers doen er daarom een bindmiddel bij, zoals xanthaangom of psyllium.']], r)
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
