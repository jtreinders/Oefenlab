/* Middeleeuwen – feiten, modellen en opgaven. Geen DOM; getest in bronnen/tests/geschiedenis-middeleeuwen.test.mjs. */
import {kies, hussel, keuze, getal} from '../../gedeeld/vraagbouw.js';
import {uitRijen, v, orde} from '../labbouw.js';
import {DING, DOMEIN, STAD} from './dingen.js';
import {KAART} from './kaarten.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {kloptStap} from '../../gedeeld/vraagbouw.js';
export const komma = x => String(x);
export const NIVEAUS = [
  {id: 'vmbo', naam: 'vmbo'},
  {id: 'hv', naam: 'havo/vwo', extra: 'heer en leenman in meer lagen, paus tegen keizer en koningen die meer macht krijgen'}
];
export const vanaf = (niv, min) => NIVEAUS.findIndex(n => n.id === niv) >= NIVEAUS.findIndex(n => n.id === min);

/* ---------- modellen (verzonnen getallen, zie Voor de docent) ---------- */
export const OOGST = {vol: [32, 48, 60], zaad: 10, pacht: 2, nodig: 10};
/** Zakken graan van een horige boer die een deel van de week voor de heer werkt. */
export function oogst(dagen, weer) {
  const totaal = Math.round(OOGST.vol[weer] * (6 - dagen) / 6), tiende = Math.round(totaal / 10);
  return {totaal, zaad: OOGST.zaad, tiende, pacht: OOGST.pacht, eten: totaal - tiende - OOGST.zaad - OOGST.pacht};
}
/** Leenstelsel. uit: 12 keer 0 of 1; tijd 0–3 generaties; erf: het leen gaat over op de zoon; ambt: de koning stuurt ambtenaren. */
export function leen({uit, tijd = 0, erf = false, ambt = false}) {
  const te = uit.map((u, i) => u ? i : -1).filter(i => i >= 0), los = erf && !ambt ? Math.round(te.length * tijd / 4) : 0, eigen = new Set(los ? te.slice(-los) : []);
  const stuk = uit.map((u, i) => !u ? 'koning' : ambt ? 'ambt' : eigen.has(i) ? 'eigen' : 'trouw'), telling = {koning: 0, trouw: 0, eigen: 0, ambt: 0};
  stuk.forEach(s => telling[s]++); return {stuk, telling, ridders: 3 * (telling.trouw + telling.ambt)};
}
/** Wat staat er in jaar j op de velden? Bij tweeslag rust de helft, bij drieslag een derde. */
export const akkers = j => ({twee: j % 2 ? ['graan', 'braak'] : ['braak', 'graan'], drie: [0, 1, 2].map(i => ['wintergraan', 'zomergraan', 'braak'][(i + j - 1) % 3])});
export const loon = d => ({munten: [2, 2, 3, 3, 4, 5, 6][d], tekst: ['Er zijn genoeg arbeiders. Het loon blijft laag.', 'Er is één akker te veel. De heer merkt er weinig van.', 'De heer zoekt mensen en biedt iets meer.', 'Arbeiders kunnen kiezen voor wie ze werken.', 'Het loon is nu twee keer zo hoog.', 'Heren bieden tegen elkaar op.', 'De helft is dood. Wie nog leeft, kan veel vragen.'][d]});
export const BOUW = {
  haven: {naam: 'haven', kort: 'haven', nodig: [], mensen: 300},
  markt: {naam: 'markt', kort: 'markt', nodig: ['haven'], mensen: 500, nee: 'Zonder haven komen er te weinig kooplieden voor een markt.'},
  recht: {naam: 'stadsrechten', kort: 'stadsrecht', nodig: ['markt'], mensen: 700, nee: 'De heer geeft stadsrechten niet zomaar. Verdien eerst geld met een markt.'},
  gasthuis: {naam: 'gasthuis', kort: 'gasthuis', nodig: ['markt'], mensen: 300, nee: 'Er zijn nog te weinig reizigers en zieken. Begin met een markt.'},
  muur: {naam: 'stadsmuur', kort: 'muur', nodig: ['recht'], mensen: 700, nee: 'Een muur bouwen mag niet zomaar. Daar heb je stadsrechten voor nodig.'},
  gilde: {naam: 'gilden', kort: 'gilden', nodig: ['recht'], mensen: 1200, nee: 'Gilden horen bij een stad met eigen regels. Zorg eerst voor stadsrechten.'},
  raadhuis: {naam: 'raadhuis', kort: 'raadhuis', nodig: ['recht'], mensen: 400, nee: 'Pas met stadsrechten heeft de stad een eigen bestuur.'},
  grotekerk: {naam: 'grote kerk', kort: 'grote kerk', nodig: ['gilde', 'muur'], mensen: 700, nee: 'Dit is het duurste gebouw. Je hebt rijke gilden en een veilige muur nodig.'}
};
export const inwoners = n => 200 + n.reduce((s, k) => s + BOUW[k].mensen, 0);
export const STAND = {bisschop: 0, monnik: 0, non: 0, koning: 1, ridderman: 1, edelvrouw: 1, boer: 2, smid: 2, koopman: 2};
export const STANDNAAM = ['geestelijkheid', 'adel', 'derde stand'];
/** [id, jaar, kort, tekst, hoogte in de tekening] */
export const GEBEURD = [
  ['medina', 622, 'Mohammed naar Medina', 'De islamitische jaartelling begint. Binnen honderd jaar loopt het islamitische rijk van Spanje tot voorbij Perzië.', -1],
  ['willibrord', 690, 'Willibrord komt', 'De monnik Willibrord komt uit Engeland. Hij wil de Friezen christen maken.', 1],
  ['karel', 800, 'Karel wordt keizer', 'De paus kroont Karel de Grote tot keizer. Hij bestuurt een groot deel van West-Europa.', 2],
  ['viking', 834, 'Vikingen in Dorestad', 'Vikingen plunderen de handelsstad Dorestad. Ze komen daarna nog vaker terug.', -2],
  ['canossa', 1077, 'Canossa', 'Koning Hendrik IV vraagt in Canossa vergeving aan de paus. Ze hebben ruzie over wie bisschoppen mag kiezen.', -1],
  ['jeruzalem', 1099, 'kruisvaarders in Jeruzalem', 'Kruisvaarders veroveren Jeruzalem en doden veel inwoners.', 3],
  ['magna', 1215, 'Magna Carta', 'De Engelse koning moet beloven dat ook hij zich aan de wet houdt.', -2],
  ['haarlem', 1245, 'stadsrechten Haarlem', 'De graaf van Holland geeft Haarlem stadsrechten.', 1],
  ['pest', 1347, 'de pest', 'De pest komt met schepen naar Europa. Miljoenen mensen sterven.', -1],
  ['druk', 1450, 'boekdrukkunst', 'Rond 1450 drukt Gutenberg in Duitsland boeken met losse letters.', 2],
  ['val', 1453, 'val van Constantinopel', 'De Ottomanen veroveren Constantinopel. Het Byzantijnse Rijk houdt op te bestaan.', -3]
];

/* ---------- opgaven ---------- */
const H = {min: 'hv'}, dom = (kies) => ({scene: 'domein', ...(kies ? {kies} : {})}), st = kies => ({scene: 'stad', ...(kies ? {kies} : {})}), foto = f => ({scene: 'foto', f}), krt = (k, x = {}) => ({scene: 'kaart', k, ...x});
const tussen = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const magOp = niv => q => !q.min || vanaf(niv, q.min);
const uit = (tag, lijst) => (niv, r) => uitRijen(tag, lijst, r, magOp(niv));
const namen = lijst => Object.fromEntries(lijst.map(([k]) => [k, DING[k].naam]));
const aanwijs = (tag, scene, lijst, K) => (niv, r) => { const [goed, vraag, hint, samen] = kies(K, r), N = namen(lijst); return {tag, prompt: vraag, beeld: {scene}, samen, stappen: [{soort: 'klik', vraag: 'Klik het goede aan in de plaat.', goed, namen: N, foutbij: Object.fromEntries(Object.keys(N).filter(k => k !== goed).map(k => [k, `Je koos: ${N[k]}.`])), hint, toon: {kies: goed}}]}; };
const sorteer = (tag, prompt, vraag, bakken, kaarten, per, beeld, hint, samen) => (niv, r) => { const items = hussel(bakken.flatMap((_, j) => hussel(kaarten.filter(k => k[1] === j && magOp(niv)({min: k[2]})), r).slice(0, per)), r).map(k => [k[0], k[1]]); return {tag, prompt, beeld, samen, stappen: [{soort: 'sorteer', vraag, bakken, items, hint}]}; };

const DOMKLIK = [
  ['vroonland', 'Op dit land werken boeren voor de heer. De oogst is voor hem.', 'De heer krijgt het grootste stuk goede grond.', 'Dit is het land van de heer. Horige boeren doen er herendienst.'],
  ['strook', 'Van dit land moet een boerengezin zelf leven.', 'Boeren hebben smalle stroken naast elkaar.', 'Boeren hebben stroken grond. Ze geven een deel van de oogst aan de heer.'],
  ['kasteel', 'Hier zoeken boeren bescherming als er vijanden komen.', 'Zoek het gebouw met torens.', 'De heer moet zijn boeren beschermen. In ruil werken zij voor hem.'],
  ['klooster', 'Hier schrijven mensen boeken over met de hand.', 'Monniken kunnen lezen en schrijven.', 'Dankzij kloosters bleven veel oude boeken bewaard.'],
  ['kerk', 'Naar dit gebouw gaat een tiende deel van de oogst.', 'Die belasting heet de tiende.', 'De tiende was bedoeld voor de kerk, de priester en de armen.'],
  ['molen', 'Boeren moeten hier hun graan laten malen en daarvoor betalen.', 'Van graan maak je hier meel.', 'De molen was van de heer. Zo verdiende hij nog een keer aan het graan.'],
  ['ridder', 'Hij krijgt land te leen en vecht daarvoor te paard.', 'Zoek de man in het harnas.', 'Een ridder is leenman van een heer.'],
  ['ploeg', 'Hij hoort bij het land en mag niet zomaar weg.', 'Zo iemand heet een horige.', 'Een horige is niet vrij, maar ook geen slaaf. Hij mag niet los van het land worden verkocht.'],
  ['bos', 'Hier mogen boeren hout zoeken, maar niet op herten jagen.', 'Jagen op groot wild was iets voor de adel.', 'Het bos was van de heer. Boeren mochten er een beetje gebruik van maken.']];
const STADKLIK = [
  ['haven', 'Hier komen zout, vis en laken met schepen aan.', 'Kijk op de rivier.', 'Een rivier was de beste weg voor zware spullen.'],
  ['muur', 'Dit mag een stad bouwen als ze stadsrechten heeft.', 'Het beschermt tegen vijanden.', 'Een muur beschermde de stad. Bij de poort kon je ook belasting innen.'],
  ['recht', 'Hierin staat wat de stad zelf mag regelen.', 'Zoek het papier met een zegel.', 'In een oorkonde met een zegel staan de stadsrechten.'],
  ['gilde', 'Hij mag zijn vak uitoefenen omdat hij lid is van een groep vakgenoten.', 'Zo’n groep heet een gilde.', 'Een gilde bewaakte de kwaliteit en hield andere verkopers tegen.'],
  ['raadhuis', 'Hier vergaderen de bestuurders van de stad.', 'Rijke burgers bestuurden de stad.', 'In het raadhuis maakte het stadsbestuur regels voor de burgers.'],
  ['markt', 'Hier verkoopt een boer het graan dat hij over heeft.', 'Zoek de kraam.', 'Op de markt kwamen boeren, handwerkslieden en kooplieden samen.'],
  ['gasthuis', 'Hier krijgen zieken en arme reizigers een bed.', 'Zoek het gebouw met een kruis op het dak, vooraan.', 'Een gasthuis was herberg en ziekenhuis tegelijk.'],
  ['grotekerk', 'De bouw hiervan duurde vaak meer dan honderd jaar.', 'Zoek het hoogste gebouw.', 'Met een hoge kerk liet een stad zien dat ze rijk en gelovig was.']];
const PERSOON = [['bisschop', 0], ['monnik', 0], ['non', 0], ['priester', 0], ['abdis van een klooster', 0], ['koning', 1], ['graaf', 1], ['ridder', 1], ['edelvrouw', 1], ['hertog', 1], ['boer', 2], ['smid', 2], ['rijke koopman', 2], ['schoenmaker', 2], ['dienstmeid', 2]];
const RUIL = [['een stuk land te leen', 0], ['bescherming als een ander aanvalt', 0], ['een plek in zijn raad', 0], ['trouw zweren', 1], ['vechten als de heer roept', 1], ['advies geven', 1], ['zijn deel van het land goed besturen', 1, 'hv']];
const HORIG = [['bescherming in het kasteel', 0], ['een paar stroken grond', 0], ['rechtspraak bij ruzie', 0], ['werken op het land van een ander', 1], ['een deel van de oogst afstaan', 1], ['bruggen en wegen herstellen', 1]];
const STADLAND = [['gilde', 0], ['stadsmuur', 0], ['burgemeester en schepenen', 0], ['leven van handel en ambacht', 0], ['herendienst', 1], ['stroken grond', 1], ['horige boeren', 1], ['bijna alles zelf maken', 1]];
const GEVOLG = [['de paus roept christenen op', 0], ['ridders hopen op land en roem', 0], ['de keizer in Constantinopel vraagt hulp', 0], ['Jeruzalem is een heilige stad', 0], ['meer handel met het Midden-Oosten', 1], ['haat tussen christenen en moslims groeit', 1], ['veel doden, ook onder joden en burgers', 1], ['Italiaanse havensteden worden rijker', 1]];
const PESTORDE = [['kooplieden varen weg uit een stad met pest', 'zieken, ratten en vlooien komen in een haven aan', 'de ziekte gaat van stad naar stad', 'er zijn te weinig arbeiders', 'arbeiders vragen meer loon'], ['boeren gebruiken een betere ploeg', 'de oogst wordt groter', 'er blijft graan over', 'er komt een markt', 'een dorp groeit uit tot stad']];
const DUISTER = [['Veel kinderen stierven vóór hun vijfde.', 0], ['De meeste mensen konden niet lezen.', 0], ['Een slechte oogst betekende honger.', 0], ['Joden werden vervolgd en vermoord.', 0], ['Mensen bouwden kerken die er nog staan.', 1], ['In Bologna en Parijs kwamen universiteiten.', 1], ['De bril werd uitgevonden.', 1], ['Boeren haalden steeds meer eten van het land.', 1], ['Karel de Grote had een olifant.', 2], ['In een schilderij uit 1450 draagt een man een rode hoed.', 2], ['Haarlem ligt aan het Spaarne.', 2]];

export const RIJEN = {
  leen: [
    v('Een koning kan niet overal tegelijk zijn. Wat doet hij?', 'Hij geeft land te leen aan mensen die hem trouw beloven.', ['Hij verkoopt zijn hele land.', 'Hij laat alle boeren stemmen.'], 'Er waren nog geen telefoons, treinen of ambtenaren.', {scene: 'leen', uit: Array(12).fill(0)}, 'Zo bestuurt hij zijn land met hulp van leenmannen.', {toon: {uit: [0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1]}}),
    v('Wat belooft een leenman aan zijn leenheer?', 'trouw en hulp in de oorlog', ['elke week een zak goud', 'dat hij monnik wordt'], 'In het beeld gaat er een schild naar boven.', {scene: 'trap'}, 'De leenman zweert trouw. Hij komt met zijn ridders als de heer roept.'),
    v('Wie is de leenheer?', 'degene die het land uitleent', ['degene die het land krijgt', 'degene die ploegt'], 'Een leenheer is een heer die iets te leen geeft.', {scene: 'trap'}, 'De leenheer geeft, de leenman krijgt.'),
    v('Wat gebeurt er als het leen steeds van vader op zoon gaat?', 'De familie gaat het land als eigen land zien.', ['De koning krijgt meer macht.', 'Het land wordt van de boeren.'], 'Iets wat je opa al had, geef je niet makkelijk terug.', {scene: 'leen', uit: Array(12).fill(1), erf: true, tijd: 0}, 'De koning raakt macht kwijt. Leenmannen luisteren minder goed.', {toon: {tijd: 3}}),
    v('Waarom krijgt een ridder land en geen salaris?', 'Er was weinig geld. Land gaf eten en inkomsten.', ['Ridders konden niet tellen.', 'Geld was verboden.'], 'In de vroege middeleeuwen was er weinig handel.', dom('ridder'), 'Van de opbrengst van het land betaalde hij zijn paard en harnas.'),
    v('Wat krijgt een horige boer in ruil voor zijn werk?', 'grond en bescherming', ['een harnas', 'stadsrechten'], 'Denk aan de stroken grond en het kasteel.', dom('ploeg'), 'Het was een ongelijke ruil. De boer kon er niet zomaar mee stoppen.'),
    v('Is een horige boer hetzelfde als een slaaf?', 'Nee, een horige mag niet los van het land worden verkocht.', ['Ja, er is geen verschil.', 'Nee, een horige mag gaan waar hij wil.'], 'Een horige hoort bij de grond.', dom('ploeg'), 'Een horige was niet vrij. Maar hij had eigen stroken grond en een paar rechten.'),
    v('Een ridder is leenman van een graaf. De graaf is leenman van de koning. Hoe heet de ridder voor de koning?', 'achterleenman', ['horige', 'schepen'], 'Hij zit één laag verder naar achteren.', {scene: 'trap', kies: 't2'}, 'De ridder zwoer trouw aan de graaf, niet aan de koning. Dat was lastig voor de koning.', H),
    v('Wat is een ander woord voor leenman?', 'vazal', ['abt', 'gezel'], 'Je hoort het woord nog in ‘vazalstaat’.', {scene: 'trap'}, 'Leenman en vazal betekenen hetzelfde.', H)
  ],
  stad: [
    v('Waardoor konden er na het jaar 1000 weer steden groeien?', 'Boeren oogstten meer. Er bleef eten over om te verkopen.', ['Iedereen werd ridder.', 'De heren gaven het land aan de boeren.'], 'In een stad verbouwen mensen weinig eten.', {scene: 'akker', jaar: 3}, 'Meer eten betekent: niet iedereen hoeft boer te zijn.'),
    v('Waarom geeft een heer stadsrechten aan een stad?', 'Hij krijgt er geld en steun voor.', ['Hij wil niet meer rijk zijn.', 'De boeren hebben hem weggestemd.'], 'Kasteel, soldaten en oorlog kosten geld.', st('recht'), 'De heer kreeg belasting. De stad kreeg vrijheid. Allebei hadden er voordeel van.'),
    v('Wat is een gilde?', 'een groep mensen met hetzelfde beroep', ['een groep ridders', 'een soort munt'], 'Denk aan bakkers of schoenmakers.', st('gilde'), 'Een gilde maakte regels over prijs, kwaliteit en opleiding.'),
    v('Welke volgorde klopt in een gilde?', 'leerling, gezel, meester', ['meester, leerling, gezel', 'gezel, leerling, meester'], 'Je begint met leren.', {scene: 'foto', f: 'handwerk'}, 'Een gezel moest een meesterproef maken. Daarna mocht hij zelf een werkplaats beginnen.', {toon: {scene: 'gilde'}}),
    v('Waarom zijn veel steden ontstaan aan een rivier?', 'Schepen konden er zware spullen brengen.', ['Mensen wilden graag zwemmen.', 'Daar was nooit een overstroming.'], 'Wegen waren slecht.', st('haven'), 'Met een schip vervoerde je veel meer dan met een kar.'),
    v('‘Stadslucht maakt vrij.’ Wat betekent dat?', 'Een horige die lang genoeg in de stad woonde, werd vrij.', ['In de stad was de lucht schoon.', 'In de stad hoefde je niet te werken.'], 'Vaak was een jaar en een dag genoeg.', st('muur'), 'In veel steden kon een heer zijn horige na een jaar en een dag niet meer terughalen.'),
    v('Wie bestuurden een middeleeuwse stad?', 'een kleine groep rijke burgers', ['alle inwoners samen', 'de monniken'], 'Wie rijk was, had invloed.', st('raadhuis'), 'De meeste mensen mochten niet meebeslissen.'),
    v('Hoe groot was de Hanze?', 'een samenwerking van heel veel handelssteden', ['één heel groot schip', 'een leger van een koning'], 'Bekijk de kaart.', krt('hanze'), 'Kooplieden uit die steden hielpen elkaar en kregen samen betere afspraken.'),
    v('Waarom probeerden koningen vriendschap te sluiten met rijke steden?', 'Met belasting uit de stad konden ze soldaten en ambtenaren betalen.', ['In de stad woonden alle leenmannen.', 'Steden hadden geen muren nodig.'], 'Dan ben je minder afhankelijk van leenmannen.', st('raadhuis'), 'Vorst en stad hadden elkaar nodig. Dat was slecht nieuws voor de adel.', H)
  ],
  geloof: [
    v('Hoe werd het christendom in ons land bekend?', 'Monniken zoals Willibrord kwamen erover vertellen.', ['De Vikingen brachten het mee.', 'Het stond in de krant.'], 'Willibrord kwam in 690 uit Engeland.', {scene: 'tijd', alleen: ['willibrord', 'karel', 'viking']}, 'Eerst probeerden zendelingen de leiders te bekeren. Karel de Grote gebruikte ook geweld.'),
    v('Waarom waren kloosters belangrijk voor boeken?', 'Monniken en nonnen schreven boeken met de hand over.', ['Daar stond de drukpers.', 'Daar kochten boeren hun krant.'], 'Vóór 1450 was er in Europa geen drukpers.', foto('schrijver'), 'Eén boek overschrijven duurde maanden. Een boek was dus heel duur.'),
    v('Hoeveel van de oogst gaf een boer aan de kerk?', 'een tiende deel', ['de helft', 'niets'], 'Het heette de tiende.', dom('kerk'), 'Van elke tien schoven graan was er één voor de kerk.'),
    v('Met welke gebeurtenis begint de islamitische jaartelling?', 'Mohammed gaat van Mekka naar Medina.', ['Karel de Grote wordt keizer.', 'De Romeinen verlaten Nederland.'], 'Dat was in 622.', krt('islam', {n: 2, jaren: true}), 'Deze reis heet de hidjra.'),
    v('Hoever reikte het islamitische rijk rond 750?', 'van Spanje tot voorbij Perzië', ['van Engeland tot Noorwegen', 'alleen in Mekka'], 'Bekijk de punten op de kaart.', krt('islam', {jaren: true}), 'In ruim honderd jaar ontstond een van de grootste rijken tot dan toe.'),
    v('Wat deden geleerden in Bagdad?', 'Ze vertaalden oude boeken en deden nieuw onderzoek.', ['Ze verbrandden alle boeken.', 'Ze bouwden stoommachines.'], 'Kijk naar het astrolabium, een instrument om sterren te meten.', foto('astrolabium'), 'Via Spanje en Sicilië kwam die kennis later ook in West-Europa.'),
    v('Welke cijfers kwamen via de Arabische wereld naar Europa?', 'de cijfers 0 tot en met 9', ['de Romeinse cijfers', 'de cijfers op een dobbelsteen'], 'Je gebruikt ze elke dag.', krt('islam', {jaren: true}), 'Ze zijn bedacht in India. Arabische geleerden namen ze over en gaven ze door.'),
    v('Waarom gingen mensen op pelgrimstocht?', 'Ze hoopten op vergeving of genezing.', ['Ze moesten van het gilde.', 'Ze zochten goudmijnen.'], 'Pelgrims reisden naar een heilige plek.', foto('insigne'), 'Een pelgrim nam vaak een speldje mee. Zo zag iedereen waar hij was geweest.')
  ],
  macht: [
    v('Waarover hadden paus en keizer ruzie?', 'wie bisschoppen mocht benoemen', ['wie de Hanze mocht leiden', 'wie de pest had meegebracht'], 'Een bisschop had vaak ook land en soldaten.', {scene: 'strijd'}, 'Dit heet de investituurstrijd. In 1122 sloten ze een compromis in Worms.'),
    v('Waarom wilde de keizer graag zelf bisschoppen kiezen?', 'Een bisschop had geen wettige kinderen. Zijn land kwam dus steeds terug.', ['Een bisschop vocht nooit.', 'Een bisschop was altijd familie van de keizer.'], 'Denk aan het probleem met leenmannen en hun zonen.', {scene: 'strijd'}, 'Bij een gewone leenman erfde de zoon vaak het leen. Bij een bisschop kon dat niet.'),
    v('Waarom trok Hendrik IV in 1077 naar Canossa?', 'De paus had hem uit de kerk gezet.', ['Hij wilde er vakantie houden.', 'Daar begon de kruistocht.'], 'Leenmannen hoefden een koning zonder kerk niet meer te gehoorzamen.', {scene: 'tijd', kies: 'canossa'}, 'Door vergeving te vragen redde Hendrik zijn macht. De ruzie was daarmee niet voorbij.'),
    v('Een koning stuurt ambtenaren in plaats van leenmannen. Wat is het voordeel?', 'Een ambtenaar krijgt loon en kan worden ontslagen.', ['Een ambtenaar neemt zijn eigen kasteel mee.', 'Een ambtenaar erft het land.'], 'Vergelijk het met een leenman die zijn leen doorgeeft aan zijn zoon.', {scene: 'leen', uit: Array(12).fill(1), erf: true, tijd: 3}, 'Zo kreeg de koning weer greep op zijn land.', {toon: {ambt: true}}),
    v('Wat is centralisatie?', 'Een land wordt steeds meer vanuit één punt bestuurd.', ['Iedere stad krijgt een eigen koning.', 'Alle kerken staan in het centrum.'], 'Centraal betekent: vanuit het midden.', {scene: 'leen', uit: Array(12).fill(1), ambt: true}, 'De vorst krijgt overal dezelfde regels, belastingen en ambtenaren.'),
    v('Wat stond er in de Magna Carta van 1215?', 'Ook de koning moet zich aan de wet houden.', ['Alle Engelsen krijgen stemrecht.', 'De paus wordt koning van Engeland.'], 'Boze edelen dwongen de Engelse koning Jan.', {scene: 'tijd', kies: 'magna'}, 'De afspraak was vooral goed voor de adel. Later werd het een voorbeeld voor de rechten van iedereen.'),
    v('Hoe konden koningen vanaf ongeveer 1200 een eigen leger betalen?', 'met belasting uit de steden', ['met de tiende', 'met land van de paus'], 'In steden werd met geld betaald.', st('markt'), 'Een koning met geld heeft minder ridders van leenmannen nodig.'),
    v('Bij welk kenmerkend aspect hoort de Franse koning die ambtenaren stuurt?', 'het begin van staatsvorming en centralisatie', ['het ontstaan van de islam', 'hofstelsel en horigheid'], 'Er ontstaat één staat met één bestuur.', {scene: 'leen', uit: Array(12).fill(1), ambt: true}, 'Dit aspect hoort bij het tijdvak Steden en staten.')
  ],
  mis: [
    v('‘In de middeleeuwen dacht iedereen dat de aarde plat was.’ Klopt dat?', 'Nee. Geleerden wisten dat de aarde rond is.', ['Ja. Dat stond in elk boek.', 'Ja. Niemand keek naar de sterren.'], 'De oude Grieken wisten het al.', foto('astrolabium'), 'Dit verhaal is pas veel later bedacht.'),
    v('‘Iedereen werd maar dertig jaar oud.’ Klopt dat?', 'Nee. Het gemiddelde is laag doordat veel kinderen stierven.', ['Ja. Niemand werd zestig.', 'Nee. Mensen werden ouder dan nu.'], 'Een gemiddelde zegt niet alles.', foto('dood'), 'Wie volwassen werd, kon best zestig worden.'),
    v('Wie bedachten de naam ‘middeleeuwen’?', 'geleerden die later leefden', ['de ridders zelf', 'de Romeinen'], 'Een ridder wist niet dat hij in het midden leefde.', {scene: 'tijd', alleen: ['karel', 'druk']}, 'Geleerden vonden de oudheid mooi en hun eigen tijd ook. Alles ertussen noemden ze de midden-eeuwen.'),
    v('‘Alle ridders waren eerlijk en beleefd.’ Wat weet je daarover?', 'Zo wilden ridders gezien worden. In het echt plunderden ze ook.', ['Dat klopt, want het staat in een lied.', 'Ridders hebben nooit bestaan.'], 'Wie betaalde de zanger?', foto('toernooi'), 'Liederen en kunst laten vaak het ideaal zien, niet het gewone leven.'),
    v('‘Joden kregen de schuld van de pest.’ Wat was waar?', 'Zij hadden er geen schuld aan. Toch werden ze vermoord.', ['Zij hadden de pest meegenomen.', 'Dat is nooit gebeurd.'], 'Mensen zochten een zondebok.', krt('pest', {n: 12, jaren: true}), 'Joden stierven zelf ook aan de pest. In veel steden werden ze verdreven of vermoord.'),
    v('Welke bron is het beste om te weten hoe hoog de boetes in een stad waren?', 'een lijst met boetes van het stadsbestuur', ['een lied over een ridder', 'een schilderij van een kerk'], 'Bruikbaar hangt af van je vraag.', st('raadhuis'), 'Een bron is bruikbaar als hij antwoord geeft op jouw vraag.')
  ]
};

/* oogst rekenen */
function vraagOogst(niv, r) {
  const soort = tussen(r, 0, 3);
  if (soort === 0) { const n = 10 * tussen(r, 2, 9); return {tag: 'de tiende', prompt: 'Een boer geeft een tiende deel van zijn oogst aan de kerk. Hoeveel zakken zijn dat?', groot: `${n} zakken graan`, beeld: dom('kerk'), samen: `${n} : 10 = ${n / 10} zakken voor de kerk.`, stappen: [getal('Aantal zakken voor de kerk?', n / 10, 'zakken', 'Een tiende deel: deel door 10.', {}, [[n / 2, 'Dat is de helft.'], [n - n / 10, 'Dat is wat de boer zelf overhoudt.']], {tol: 0})]}; }
  if (soort === 1) { const d = tussen(r, 1, 3), w = 48 + 2 * tussen(r, 0, 2); return {tag: 'herendienst', prompt: `Een horige boer werkt elke week ${d} ${d === 1 ? 'dag' : 'dagen'} op het land van de heer. Hoeveel dagen zijn dat in ${w} weken?`, beeld: dom('vroonland'), samen: `${w} × ${d} = ${w * d} dagen herendienst.`, stappen: [getal('Aantal dagen?', w * d, 'dagen', `Reken ${w} × ${d}.`, {}, [[w * (6 - d), 'Dat zijn de dagen dat hij voor zichzelf werkt.']], {tol: 0})]}; }
  if (soort === 2) { let d, w, O; do { d = tussen(r, 0, 3); w = tussen(r, 0, 2); O = oogst(d, w); } while (O.eten < 1); return {tag: 'wat blijft er over?', prompt: `De oogst is ${O.totaal} zakken. Er gaan ${O.zaad} zakken naar het zaaigoed, ${O.tiende} naar de kerk en ${O.pacht} naar de heer.`, beeld: {scene: 'oogst', dagen: d, weer: w, dicht: true}, samen: `${O.totaal} − ${O.zaad} − ${O.tiende} − ${O.pacht} = ${O.eten} zakken. Het gezin heeft er ${OOGST.nodig} nodig.`,
    stappen: [getal('Hoeveel zakken houdt het gezin over?', O.eten, 'zakken', 'Trek alle drie de getallen af van de oogst.', {dicht: false}, [[O.totaal - O.zaad, 'Haal ook het deel van de kerk en de heer eraf.'], [O.totaal - O.tiende - O.pacht, 'Vergeet het zaaigoed niet. Zonder zaad is er volgend jaar geen oogst.']].filter(q => q[0] !== O.eten), {tol: 0}),
      keuze('Is dat genoeg? Het gezin heeft 10 zakken nodig.', O.eten < 10 ? 'Nee, er is honger.' : O.eten === 10 ? 'Precies genoeg.' : 'Ja, er blijft iets over.', ['Nee, er is honger.', 'Precies genoeg.', 'Ja, er blijft iets over.'], r, {hint: `Vergelijk ${O.eten} met 10.`})]}; }
  const n = 6 * tussen(r, 2, 10), drie = r() < .6; return {tag: drie ? 'drieslagstelsel' : 'tweeslagstelsel', prompt: drie ? `Een dorp heeft ${n} akkers en gebruikt het drieslagstelsel. Elk jaar ligt een derde braak. Op hoeveel akkers groeit graan?` : `Een dorp heeft ${n} akkers en gebruikt het tweeslagstelsel. Elk jaar ligt de helft braak. Op hoeveel akkers groeit graan?`, beeld: {scene: 'akker', jaar: 1}, samen: drie ? `Een derde van ${n} is ${n / 3}. Dus ${n} − ${n / 3} = ${2 * n / 3} akkers met graan.` : `De helft van ${n} is ${n / 2}. Op die akkers groeit graan.`,
    stappen: [getal('Aantal akkers met graan?', drie ? 2 * n / 3 : n / 2, 'akkers', 'Braak betekent: de grond rust een jaar.', {}, drie ? [[n / 3, 'Dat is het deel dat braak ligt.']] : [], {tol: 0})]};
}

/* kaarten */
const KAARTVRAAG = {
  islam: [['mekka', 'Hier begon Mohammed te preken.'], ['medina', 'Naar deze stad trok Mohammed in 622.'], ['cordoba', 'Deze stad in Spanje werd een van de grootste van Europa.'], ['bagdad', 'In deze nieuwe hoofdstad vertaalden geleerden veel boeken.'], ['poitiers', 'Hier versloeg een Frankisch leger in 732 een islamitisch leger.']],
  kruis: [['clermont', 'Hier riep de paus in 1095 op tot een kruistocht.'], ['jeruzalem', 'Deze stad veroverden de kruisvaarders in 1099.'], ['constantinopel', 'De keizer in deze stad had om hulp gevraagd.'], ['akko', 'Dit was de laatste grote stad van de kruisvaarders. Ze viel in 1291.'], ['damiate', 'Bij deze stad in Egypte vochten ook Hollanders en Friezen.'], ['mainz', 'In deze stad aan de Rijn vermoordden kruisvaarders Joodse inwoners.']],
  hanze: [['bergen', 'Hier koop je stokvis: gedroogde kabeljauw uit Noorwegen.'], ['londen', 'Hier koop je Engelse wol.'], ['novgorod', 'Hier koop je bont en was, ver in het oosten.'], ['kampen', 'Deze Hanzestad ligt in ons land, aan de IJssel.'], ['lubeck', 'Dit was de belangrijkste stad van de Hanze.'], ['brugge', 'In deze stad in Vlaanderen koop je laken en specerijen.']],
  pest: [['messina', 'In deze haven op Sicilië kwam de pest in oktober 1347 aan.'], ['marseille', 'Via deze haven kwam de pest Frankrijk binnen.'], ['moskou', 'Hier kwam de pest pas in 1353.'], ['kaffa', 'Uit deze haven aan de Zwarte Zee vluchtten Italiaanse kooplieden.'], ['londen', 'Voor deze stad moest de pest de zee oversteken.']]
};
function vraagKaart(niv, r) {
  const k = kies(Object.keys(KAARTVRAAG), r), K = KAART[k], P = Object.fromEntries(K.P.map(q => [q[0], q]));
  if (k !== 'hanze' && r() < .3) { const s = hussel(K.P.filter((q, i, a) => a.findIndex(x => x[4] === q[4]) === i), r).slice(0, 4).sort((a, b) => a[4] - b[4]); return {tag: K.kort, prompt: k === 'pest' ? 'In welke volgorde bereikte de pest deze steden?' : k === 'kruis' ? 'Zet deze plaatsen van de kruistochten op volgorde van jaar.' : 'In welke volgorde speelden deze plaatsen een rol in de geschiedenis van de islam?', beeld: krt(k), samen: s.map(q => `${q[1]}: ${q[5]}`).join('; ') + '.', stappen: [{soort: 'volgorde', vraag: 'De eerste plaats staat bovenaan.', items: s.map(q => q[1]), hint: {pest: 'De pest kwam uit het oosten, over zee. Volg de havens.', kruis: 'De tocht begon in Frankrijk en ging naar Jeruzalem. De laatste stad viel in 1291.', islam: 'De islam begon in Arabië en verspreidde zich van daar.'}[k], boven: 'Bovenaan staat de eerste.', toon: {jaren: true}}]}; }
  const [id, vraag] = kies(KAARTVRAAG[k], r), q = P[id]; return {tag: K.kort, prompt: vraag, beeld: krt(k), samen: `${q[1]}, ${q[5]}. ${q[6]}`, stappen: [{soort: 'klik', vraag: 'Klik de plaats aan op de kaart.', goed: id, namen: Object.fromEntries(K.P.map(x => [x[0], x[1]])), foutbij: Object.fromEntries(K.P.filter(x => x[0] !== id).map(x => [x[0], `Je koos ${x[1]}. ${x[5][0].toUpperCase() + x[5].slice(1)}: ${x[6]}`])), hint: {islam: 'Arabië ligt rechtsonder. Spanje ligt links.', kruis: 'Frankrijk ligt links, Jeruzalem rechtsonder.', hanze: 'Noorwegen ligt boven, Engeland links en Rusland rechts.', pest: 'De Zwarte Zee ligt rechts, Italië in het midden.'}[k], toon: {kies: id, jaren: true}}]};
}

/* echte bronnen: [foto, wat zie je, [fout, fout], waarvoor bruikbaar, [fout, fout], hint, uitleg, min] */
export const BRON = [
  ['oogst', 'Een man en een vrouw snijden graan met een sikkel.', ['Een ridder en een vrouw dansen.', 'Een machine maait het graan.'], 'Hoe werd er geoogst?', ['Hoeveel verdiende deze boer?', 'Hoe heette deze boer?'], 'Kijk naar wat ze in hun hand hebben.', 'Mannen en vrouwen oogstten samen. Het boek was van een koningin. Het beeld is dus mooier dan het echte werk.'],
  ['schrijver', 'Een monnik schrijft en zit op een draak.', ['Een ridder leest een kaart.', 'Een boer rijdt op een ezel.'], 'Vonden mensen schrijven belangrijk genoeg om af te beelden?', ['Hoe zag een echte draak eruit?', 'Hoeveel boeken had dit klooster?'], 'Kijk naar de kleren en naar zijn handen.', 'De draak is verzonnen, het schrijven niet. Ook een bron met fantasie vertelt je iets.'],
  ['sporen', 'Twee sporen voor aan de voeten van een ruiter.', ['Twee sleutels van een kasteel.', 'Twee sikkels van een boer.'], 'Hoe liet een ruiter zijn paard sneller lopen?', ['Hoe vaak won deze ruiter?', 'Was deze ruiter getrouwd?'], 'De scherpe punt prikte in de buik van een paard.', 'Sporen hoorden bij een ridder. ‘Je sporen verdienen’ zeggen we nog steeds.'],
  ['toernooi', 'Ridders vechten in een toernooi en mensen kijken toe.', ['Boeren oogsten graan en mensen helpen mee.', 'Monniken bidden en mensen zingen mee.'], 'Wat vond de adel mooi en stoer?', ['Hoe leefde een arme boer?', 'Hoeveel kostte een brood?'], 'Kijk in het midden en op het balkon.', 'Dit luxe kistje was voor een rijke koper. Het laat zien hoe de adel zichzelf graag zag.'],
  ['goudsmid', 'Een goudsmid weegt iets in zijn winkel.', ['Een priester leest in de kerk.', 'Een boer verkoopt koeien.'], 'Welke spullen maakte en verkocht een goudsmid?', ['Wat aten arme mensen?', 'Hoe werkte een horige boer?'], 'Let op de weegschaal in zijn hand.', 'De schilder werkte in Brugge, een van de rijkste handelssteden.'],
  ['handwerk', 'Een man werkt aan een tafel in zijn werkplaats.', ['Een koning zit op zijn troon.', 'Een ridder poetst zijn harnas.'], 'Hoe zag een werkplaats in een stad eruit?', ['Hoe ploegde een boer?', 'Hoeveel ridders had Italië?'], 'Achter hem kijkt een jongere man toe.', 'Bij een meester leerde een leerling het vak. Dit is een van de kaarten over beroepen en rangen, van bedelaar tot paus.'],
  ['astrolabium', 'Een instrument met Arabische letters.', ['Een munt met een Romeinse keizer.', 'Een klok met een batterij.'], 'Wisten mensen in de islamitische wereld veel van sterren?', ['Hoe bouwde men een kerk in Utrecht?', 'Wat kostte een paard in Brugge?'], 'Hiermee kon je de hoogte van sterren meten.', 'Een geleerde prins uit Jemen maakte dit in 1291. Een paar jaar later werd hij sultan.'],
  ['schaakspel', 'Een schaakspel met stukken zonder gezicht.', ['Een stel poppetjes van plastic.', 'Een serie munten.'], 'Speelden mensen in Iran al schaak?', ['Wie won het laatste spel?', 'Hoe oud was de speler?'], 'De stukken staan in twee kleuren klaar.', 'Schaken kwam via de Arabische wereld naar Europa. Ons woord ‘schaak’ komt van sjah: koning.'],
  ['pelgrimsfles', 'Een flesje van metaal met plaatjes erop.', ['Een beker van plastic.', 'Een helm van een ridder.'], 'Namen pelgrims iets mee uit Jeruzalem?', ['Hoe duur was de reis?', 'Hoe lang duurde de reis?'], 'Het is klein genoeg om om je nek te hangen.', 'In zo’n flesje zat olie of water van een heilige plek. Het is uit de tijd dat kruisvaarders Jeruzalem bestuurden.'],
  ['scherf', 'Een stuk van een kom met een ruiter erop.', ['Een foto van een ruiter.', 'Een stuk van een harnas.'], 'Hoe tekende een pottenbakker in die tijd een ruiter?', ['Wie at er uit deze kom?', 'Won deze ruiter de strijd?'], 'De randen zijn gebroken.', 'Zulke kommen werden gemaakt in het gebied van de kruisvaarders. Je ziet er stijlen uit verschillende landen in.', 'hv'],
  ['insigne', 'Een speldje van een heilige.', ['Een sleutel van een stadspoort.', 'Een medaille voor een sportwedstrijd.'], 'Lieten pelgrims zien waar ze waren geweest?', ['Hoeveel pelgrims waren er precies?', 'Hoe heette de eigenaar?'], 'Een pelgrim maakte dit vast aan zijn hoed of jas.', 'Zulke speldjes waren goedkoop. Ook gewone mensen konden ze kopen.'],
  ['dood', 'De dood is getekend als een geraamte.', ['Een dokter onderzoekt een zieke.', 'Een ridder slaapt in het gras.'], 'Dachten mensen na over de dood?', ['Hoeveel mensen stierven in 1469?', 'Welke ziekte had deze persoon?'], 'Kijk naar de ribben en de schedel.', 'Na 1348 keerde de pest steeds terug. Op veel beelden uit die tijd zie je de dood.']
];
function vraagBron(niv, r) {
  const [f, g, ff, b, bf, h, u] = kies(BRON.filter(q => !q[7] || vanaf(niv, q[7])), r);
  return {tag: 'echte bron', prompt: 'Bekijk de bron goed.', beeld: {...foto(f), geheim: true}, samen: u, stappen: [keuze('Wat zie je?', g, ff, r, {hint: h, toon: {geheim: false}}), keuze('Bij welke vraag helpt deze bron je het best?', b, bf, r, {hint: 'Kies de vraag waarop je in deze bron een antwoord ziet.'})]};
}

export const LEVELS = [
  {id: 'stand', titel: 'Wie hoort waar?', ex: 'een non, een graaf, een smid', desc: 'Verdeel mensen over de drie standen.'},
  {id: 'domein', titel: 'Op het land van de heer', ex: 'waar doen boeren herendienst?', desc: 'Klik in de plaat aan waar het over gaat.'},
  {id: 'leen', titel: 'Leenheer en leenman', ex: 'wat krijgt wie?', desc: 'Oefen met de ruil tussen koning, ridders en boeren.'},
  {id: 'oogst', titel: 'Rekenen met de oogst', ex: '30 zakken: hoeveel voor de kerk?', desc: 'Reken uit wat een boerengezin overhoudt.'},
  {id: 'geloof', titel: 'Christendom en islam', ex: 'waarom schreven monniken?', desc: 'Vragen over kloosters, de islam en geleerden.'},
  {id: 'stad', titel: 'Steden en gilden', ex: 'wat mag je met stadsrechten?', desc: 'Klik in de stad en beantwoord vragen.'},
  {id: 'kaart', titel: 'Kruistochten, Hanze en pest', ex: 'waar koop je stokvis?', desc: 'Klik de goede plaats aan op de kaart.'},
  {id: 'gevolg', titel: 'Oorzaak en gevolg', ex: 'waardoor steeg het loon?', desc: 'Zet stappen op volgorde en sorteer kaartjes.'},
  {id: 'macht', titel: 'Paus, keizer en koning', ex: 'wie kiest de bisschop?', desc: 'Vragen over de strijd om de macht.', min: 'hv'},
  {id: 'bron', titel: 'Echte bronnen', ex: 'waarvoor is dit beeld bruikbaar?', desc: 'Bekijk een voorwerp of schilderij uit de middeleeuwen.'},
  {id: 'mis', titel: 'Was het een duistere tijd?', ex: 'dacht men dat de aarde plat was?', desc: 'Ontdek wat er klopt van bekende verhalen.'},
  {id: 'mix', titel: 'Alles door elkaar', ex: 'van alles wat', desc: 'Vragen uit alle onderdelen.'}
];
export const levelsVoor = niv => LEVELS.filter(l => !l.min || vanaf(niv, l.min));
const volg = (niv, r) => { const g = kies([0, 0, 1], r), rij = PESTORDE[g]; return {tag: 'van oorzaak naar gevolg', prompt: g ? 'Hoe groeide een dorp uit tot een stad?' : 'Hoe veranderde de pest het leven van arbeiders?', beeld: g ? {scene: 'akker', jaar: 3} : krt('pest', {jaren: true}), samen: rij.join(' → ') + '.', stappen: [{soort: 'volgorde', vraag: 'Zet de stappen op volgorde.', items: rij, hint: g ? 'Begin op het land bij de boer.' : 'Begin bij de schepen.', boven: 'Bovenaan staat wat het eerst gebeurde.', toon: g ? {scene: 'bouw', klaar: Object.keys(BOUW)} : {scene: 'loon', doden: 4}}]}; };
const tijdVolg = (niv, r) => { const s = hussel(GEBEURD, r).slice(0, 4).sort((a, b) => a[1] - b[1]); return {tag: 'tijdlijn', prompt: 'Zet de gebeurtenissen op volgorde.', beeld: {scene: 'tijd', alleen: []}, samen: s.map(q => `${q[1]}: ${q[2]}`).join('; ') + '.', stappen: [{soort: 'volgorde', vraag: 'Het oudste staat bovenaan.', items: s.map(q => q[2]), hint: 'Bedenk eerst: hoort het bij Monniken en ridders (tot 1000) of bij Steden en staten?', boven: 'Bovenaan staat het oudste.', toon: {alleen: s.map(q => q[0])}}]}; };
const M = {
  stand: [[1, sorteer('drie standen', 'In de middeleeuwen hoorde je bij een stand. Bijna altijd was dat al bij je geboorte zo.', 'Leg elk kaartje bij de goede stand.', ['Geestelijkheid', 'Adel', 'Derde stand'], PERSOON, 2, {scene: 'standen'}, 'Bidden, vechten of werken?', 'Geestelijken bidden, de adel vecht en bestuurt, de derde stand werkt. Ook een rijke koopman hoort bij de derde stand.')]],
  domein: [[1, aanwijs('op het domein', 'domein', DOMEIN, DOMKLIK)]],
  leen: [[3, uit('leenstelsel', RIJEN.leen)], [1, sorteer('leenheer en leenman', 'Een leenheer en een leenman ruilen met elkaar.', 'Wie geeft wat?', ['De leenheer geeft', 'De leenman geeft'], RUIL, 3, {scene: 'trap'}, 'De leenheer heeft land. De leenman heeft een zwaard en een paard.', 'De leenheer geeft land en bescherming. De leenman geeft trouw, advies en soldaten.')], [1, sorteer('heer en horige', 'Een heer en een horige boer hebben allebei plichten.', 'Wie doet of geeft wat?', ['Van de heer', 'Van de horige'], HORIG, 3, dom(), 'De heer heeft het land, het kasteel en de macht.', 'De heer gaf grond en bescherming. De horige gaf werk en een deel van de oogst.')]],
  oogst: [[1, vraagOogst]],
  geloof: [[1, uit('christendom en islam', RIJEN.geloof)]],
  stad: [[2, aanwijs('in de stad', 'stad', STAD, STADKLIK)], [2, uit('steden en gilden', RIJEN.stad)], [1, sorteer('stad of platteland', 'In de stad leefden mensen anders dan op het platteland.', 'Waar hoort het bij?', ['De stad', 'Het land van een heer'], STADLAND, 3, st(), 'In de stad leven mensen van handel en ambacht.', 'In de stad golden eigen regels. Op het platteland bepaalde de heer veel.')]],
  kaart: [[1, vraagKaart]],
  gevolg: [[2, volg], [2, sorteer('kruistochten', 'Waardoor kwamen er kruistochten? En wat kwam ervan?', 'Oorzaak of gevolg?', ['Oorzaak', 'Gevolg'], GEVOLG, 3, krt('kruis', {jaren: true}), 'Een oorzaak komt vóór de tocht. Een gevolg komt erna.', 'Oorzaken waren geloof, macht en de vraag om hulp. Gevolgen waren handel, maar ook haat en veel doden.')], [2, tijdVolg]],
  macht: [[1, uit('macht', RIJEN.macht)]],
  bron: [[1, vraagBron]],
  mis: [[2, uit('klopt dat?', RIJEN.mis)], [1, sorteer('een stelling', 'Stelling: de middeleeuwen waren een duistere tijd.', 'Wat doet elke zin met de stelling?', ['Steunt de stelling', 'Spreekt haar tegen', 'Zegt er niets over'], DUISTER, 2, {scene: 'tijd', alleen: []}, 'Duister betekent hier: slecht, dom en gevaarlijk.', 'Er zijn zinnen voor en tegen. Een goed oordeel noemt allebei.')]]
};
export function maakVraag(level, niv, r = Math.random) {
  if (level === 'mix') level = kies(levelsVoor(niv).filter(l => l.id !== 'mix'), r).id;
  const L = M[level]; let x = r() * L.reduce((s, q) => s + q[0], 0); for (const [g, f] of L) { if ((x -= g) < 0) return f(niv, r); } return L[0][1](niv, r);
}
export const _data = {DOMKLIK, STADKLIK, KAARTVRAAG, PERSOON};
