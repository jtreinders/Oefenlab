/* Argumenteren – teksten, regels en vragen. Geen DOM; getest in bronnen/tests/argumenteren.test.mjs.
   Alle teksten zijn voor Oefenlab geschreven (1-1-2027). Begrippen volgens de syllabus Nederlands havo/vwo 2027, domein D en bijlage 4 (CvTE). */
import {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
import {kies, hussel, keuze, kloptStap, komma} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing, kloptStap, komma};
export const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}, {id: 'hv', naam: 'havo/vwo', extra: 'argumentatiestructuren, argumentatieschema’s, twaalf drogredenen en een betoog beoordelen'}];
export const vanaf = (nv, min) => min !== 'hv' || nv === 'hv';
const magOp = nv => x => !x.min || vanaf(nv, x.min);
export const klein = t => t[0].toLowerCase() + t.slice(1), zonderPunt = t => t.replace(/[.!]$/, '');
export const quote = t => `‘${t}’`;

/* ---------- feit of mening ---------- */
/** soort: waar | onwaar | mening. hoe = zo ga je het na, of het woord dat de mening verraadt. */
export const UITSPRAAK = [
  {t: 'Een week heeft zeven dagen.', soort: 'waar', hoe: 'op een kalender kijken'},
  {t: 'De Erasmusbrug staat in Rotterdam.', soort: 'waar', hoe: 'op een kaart kijken'},
  {t: 'Groningen ligt noordelijker dan Maastricht.', soort: 'waar', hoe: 'op een kaart kijken'},
  {t: 'Op zeeniveau kookt water bij ongeveer 100 graden.', soort: 'waar', hoe: 'meten met een thermometer'},
  {t: 'Voor de Tweede Kamer mag je stemmen vanaf 18 jaar.', soort: 'waar', hoe: 'in de wet opzoeken'},
  {t: 'Een spin heeft zes poten.', soort: 'onwaar', hoe: 'tellen', echt: 'Een spin heeft er acht.'},
  {t: 'Nederland heeft tien provincies.', soort: 'onwaar', hoe: 'tellen op een kaart', echt: 'Het zijn er twaalf.'},
  {t: 'Amsterdam ligt aan de Maas.', soort: 'onwaar', hoe: 'op een kaart kijken', echt: 'De Maas stroomt veel zuidelijker.'},
  {t: 'Een uur heeft honderd minuten.', soort: 'onwaar', hoe: 'op een klok kijken', echt: 'Een uur heeft zestig minuten.'},
  {t: 'Een voetbalteam begint met twaalf spelers op het veld.', soort: 'onwaar', hoe: 'in de spelregels opzoeken', echt: 'Het zijn er elf.'},
  {t: 'Voetbal is leuker dan hockey.', soort: 'mening', hoe: 'leuker', mis: ['voetbal', 'dan']},
  {t: 'Een hond is het beste huisdier.', soort: 'mening', hoe: 'beste', mis: ['hond', 'huisdier']},
  {t: 'Rotterdam is de mooiste stad van Nederland.', soort: 'mening', hoe: 'mooiste', mis: ['stad', 'Nederland']},
  {t: 'De eerste les moet later beginnen.', soort: 'mening', hoe: 'moet', mis: ['les', 'eerste']},
  {t: 'Huiswerk in de vakantie is oneerlijk.', soort: 'mening', hoe: 'oneerlijk', mis: ['huiswerk', 'vakantie']},
  {t: 'De nieuwe kantine is gezellig.', soort: 'mening', hoe: 'gezellig', mis: ['nieuwe', 'kantine']},
  {t: 'Het is onbeleefd om tijdens het eten te bellen.', soort: 'mening', hoe: 'onbeleefd', mis: ['eten', 'bellen']}
];
export const SOORT = {waar: 'je kunt het nagaan en het klopt: een feit', onwaar: 'je kunt het nagaan, maar het klopt niet', mening: 'je kunt het niet nagaan: een mening'};
const HOE = ['op een kalender kijken', 'op een kaart kijken', 'meten met een thermometer', 'op een klok kijken', 'in de wet opzoeken'];
/** Feitelijke en waarderende argumenten (havo/vwo). */
export const FW = {
  feitelijk: ['De remmen van de fiets werken slecht.', 'Een kaartje kost acht euro.', 'Het dak van de school lekt.', 'De bus rijdt twee keer per uur.', 'In deze straat wonen driehonderd mensen.'],
  waarderend: ['Rust is belangrijker dan snelheid.', 'Oude gebouwen zijn mooi.', 'Liegen hoort niet.', 'Samen eten is waardevol.', 'Afval op straat gooien is asociaal.']
};

/* ---------- teksten met rollen ---------- */
export const ROL = {I: 'inleiding', S: 'standpunt', A: 'argument', V: 'voorbeeld', T: 'tegenargument', W: 'weerlegging'};
export const TEKST = [
  {over: 'een straat bij school', z: [['In onze straat rijden veel auto’s langs de school.', 'I'], ['Deze straat moet autovrij worden.', 'S'], ['Kinderen kunnen dan veiliger oversteken.', 'A'], ['Vorige week moest een jongen nog opzij springen voor een auto.', 'V']]},
  {over: 'de bibliotheek', z: [['De gemeente wil de bibliotheek in ons dorp sluiten.', 'I'], ['Dat is een slecht plan.', 'S'], ['Veel leerlingen hebben thuis geen rustige plek om te leren.', 'A'], ['Mijn buurmeisje maakt er elke middag haar huiswerk.', 'V']]},
  {over: 'zwemles', z: [['Op veel plekken in Nederland is water dichtbij.', 'I'], ['Elk kind zou gratis zwemles moeten krijgen.', 'S'], ['Kinderen die kunnen zwemmen, lopen minder gevaar.', 'A'], ['Mijn nichtje viel in de sloot en kon zelf naar de kant.', 'V']]},
  {over: 'frisdrank op school', z: [['Sinds maandag verkoopt de kantine geen frisdrank meer.', 'I'], ['Dat is een goed besluit.', 'S'], ['Leerlingen krijgen zo minder suiker binnen.', 'A'], ['Sommigen halen nu wel frisdrank in de supermarkt.', 'T'], ['Maar de meesten blijven in de pauze gewoon op school.', 'W']]},
  {over: 'telefoons in de les', z: [['Telefoons horen tijdens de les in je tas.', 'S'], ['Zonder meldingen kun je beter opletten.', 'A'], ['Je kunt met een telefoon wel snel iets opzoeken.', 'T'], ['Maar dat kan ook op een laptop van school.', 'W']]},
  {over: 'een hond kiezen', z: [['Haal je hond liever uit een asiel.', 'S'], ['Daar wachten veel dieren op een nieuw thuis.', 'A'], ['Een hond uit een asiel heeft soms moeilijk gedrag.', 'T'], ['Toch hoeft dat geen probleem te zijn: het asiel vertelt het je vooraf.', 'W']]},
  {over: 'bekers bij de sportclub', z: [['Onze sportclub moet stoppen met plastic wegwerpbekers.', 'S'], ['Na elke wedstrijd ligt er afval in het gras.', 'A'], ['Stevige bekers zijn wel duurder.', 'T'], ['Maar die gebruik je honderden keren, dus dat verdien je terug.', 'W']]},
  {over: 'een helm op de e-bike', z: [['Draag een helm op een elektrische fiets.', 'S'], ['Je rijdt sneller en valt dus harder.', 'A'], ['Het is lastig om een helm mee te nemen.', 'T'], ['Toch valt dat mee: je maakt hem met je slot aan de fiets vast.', 'W']]},
  {over: 'een tuin bij school', z: [['Onze school moet een eigen tuin krijgen.', 'S'], ['Leerlingen zien dan zelf hoe groente groeit.', 'A'], ['Een tuin kost wel veel werk.', 'T'], ['Maar als elke klas één week helpt, is dat werk zo verdeeld.', 'W']]}
];
/** Een standpunt dat niet in de tekst staat (havo/vwo): [tekst, standpunt, [fout, fout]]. */
export const IMPLICIET = [
  ['Op deze kruising gebeurden dit jaar zes ongelukken. Een stoplicht kost minder dan één ongeluk.', 'er moet een stoplicht op deze kruising komen', ['op deze kruising gebeuren veel ongelukken', 'stoplichten zijn goedkoop']],
  ['Het buurthuis zit elke avond vol. Nergens anders kunnen ouderen hier samen koffiedrinken.', 'het buurthuis moet open blijven', ['ouderen drinken te veel koffie', 'het buurthuis is te klein']],
  ['Je leert er samenwerken. Je verdient er je eigen geld. En je ontmoet er mensen van alle leeftijden.', 'een bijbaan is een goed idee', ['geld is belangrijker dan school', 'samenwerken leer je alleen op je werk']],
  ['De trein doet er twee uur langer over. Maar wat is twee uur als je ziet wat een vliegtuig uitstoot?', 'neem de trein in plaats van het vliegtuig', ['de trein is te langzaam', 'vliegtuigen moeten sneller worden']]
];

/* ---------- een redenering bouwen ---------- */
/** [standpunt, goed argument, herhaling, los feit] */
export const BOUW = [
  ['Er moet een watertap op het schoolplein komen.', 'Dan kun je je fles de hele dag gratis vullen.', 'Zo’n watertap hoort er gewoon te zijn.', 'Het schoolplein heeft nieuwe tegels.'],
  ['De speeltuin moet open blijven.', 'Kinderen uit de flats hebben geen eigen tuin.', 'De speeltuin mag niet dicht.', 'De speeltuin ligt naast de apotheek.'],
  ['Je kunt beter met de trein naar Parijs dan met het vliegtuig.', 'De trein stoot veel minder CO₂ uit.', 'Met de trein gaan is een betere keuze.', 'Parijs is de hoofdstad van Frankrijk.'],
  ['Elke klas moet een klassenvertegenwoordiger hebben.', 'Die kan klachten van de klas doorgeven.', 'Een klas kan echt niet zonder.', 'In klas 2B zitten 27 leerlingen.'],
  ['Ouderen moeten gratis met de bus kunnen.', 'Wie geen auto heeft, zit dan minder vaak alleen thuis.', 'De bus moet voor ouderen niets kosten.', 'De bussen in onze stad zijn blauw.'],
  ['Een bijbaan is goed voor je.', 'Je leert er op tijd komen en samenwerken.', 'Werken naast school is een goed idee.', 'Veel winkels zijn op zondag open.'],
  ['Het dierenpark moet grotere hokken bouwen.', 'De dieren hebben nu te weinig ruimte om te bewegen.', 'De hokken horen groter te zijn.', 'Het dierenpark heeft een nieuwe ingang.'],
  ['Schoolreisjes moeten goedkoper worden.', 'Sommige leerlingen kunnen nu niet mee, omdat het te duur is.', 'De prijs van een schoolreisje moet omlaag.', 'De vorige schoolreis ging naar Antwerpen.']
];
/** Signaalwoorden: [zin met …, goed, fout, uitleg] */
export const SIGNAAL = [
  ['Ik neem de bus, … mijn fiets is kapot.', 'want', ['maar', 'dus'], 'Na ‘want’ komt het argument.'],
  ['Mijn fiets is kapot, … ik neem de bus.', 'dus', ['want', 'maar'], 'Na ‘dus’ komt de conclusie, en dat is hier het standpunt.'],
  ['Deze jas is waterdicht. … is hij niet duur.', 'Bovendien', ['Daardoor', 'Bijvoorbeeld'], 'Met ‘bovendien’ voeg je een tweede argument toe.'],
  ['De film duurt lang, … hij verveelt geen moment.', 'maar', ['want', 'omdat'], 'Na ‘maar’ komt een tegenstelling.'],
  ['Sporten is gezond. Je slaapt er … beter door.', 'namelijk', ['dus', 'echter'], 'Met ‘namelijk’ geef je een argument bij de zin ervoor.'],
  ['Kleine winkels hebben het moeilijk. De bakker in onze straat ging … vorige maand dicht.', 'bijvoorbeeld', ['daarom', 'echter'], 'Met ‘bijvoorbeeld’ geef je een voorbeeld.']
];
/** Alinea's om op volgorde te zetten: standpunt, argument, voorbeeld, conclusie. */
export const ALINEA = [
  ['de gracht', ['De gracht in ons dorp moet schoner.', 'In vies water kunnen vissen namelijk niet goed leven.', 'Zo dreven er vorige zomer tientallen dode vissen.', 'Kortom, haal het afval uit de gracht.']],
  ['lezen', ['Lees elke dag tien minuten.', 'Je leert er namelijk nieuwe woorden van.', 'Zo kwam ik gisteren het woord ‘grillig’ tegen.', 'Kortom, leg vanavond een boek naast je bed.']],
  ['de fietsenstalling', ['Onze school heeft een grotere fietsenstalling nodig.', 'Er zijn namelijk te weinig plekken voor alle fietsen.', 'Zo stond mijn fiets vanmorgen op het trottoir.', 'Kortom, bouw er een rek bij.']],
  ['vrijwilligerswerk', ['Iedereen zou eens vrijwilligerswerk moeten doen.', 'Je helpt er namelijk mensen mee die hulp nodig hebben.', 'Zo doet mijn broer elke week boodschappen voor een buurman.', 'Kortom, zoek een klus die bij je past.']]
];
/** Vrij proberen: kies zelf argumenten. soort: sterk | voorbeeld | herhaal | los */
export const BOUWSET = [
  {id: 'tap', n: 'Een watertap op school', st: 'Er moet een watertap op het schoolplein komen.', args: [['Je kunt je fles gratis vullen.', 'sterk'], ['Er komt minder plastic afval.', 'sterk'], ['Zo’n tap hoort er gewoon te zijn.', 'herhaal'], ['Het plein heeft nieuwe tegels.', 'los'], ['Op de school van mijn neef staat er een.', 'voorbeeld']]},
  {id: 'laat', n: 'Later beginnen', st: 'De eerste les moet om negen uur beginnen.', args: [['Uitgeruste leerlingen letten beter op.', 'sterk'], ['Wie ver weg woont, hoeft minder vroeg op.', 'sterk'], ['Acht uur is gewoon te vroeg.', 'herhaal'], ['De schoolbel is vorig jaar vervangen.', 'los'], ['Mijn vriendin viel maandag in slaap.', 'voorbeeld']]},
  {id: 'kat', n: 'Een kat uit het asiel', st: 'Haal je kat uit het asiel.', args: [['Daar zoeken veel dieren een thuis.', 'sterk'], ['De dierenarts heeft hem al gezien.', 'sterk'], ['Een asielkat is de beste keuze.', 'herhaal'], ['Katten slapen veel.', 'los'], ['Mijn oom heeft er ook een.', 'voorbeeld']]}
];
export const KEUR = {sterk: ['draagt', 'Dit argument past bij het standpunt en maakt het sterker.'], voorbeeld: ['alleen een voorbeeld', 'Eén voorbeeld is geen reden. Het kan een argument wel duidelijker maken.'], herhaal: ['herhaling', 'Dit zegt hetzelfde als het standpunt, in andere woorden. Je geeft dus geen reden.'], los: ['past niet', 'Dit kun je nagaan, maar het zegt niets over het standpunt.']};

/* ---------- tegenargument en weerlegging ---------- */
export const TEGEN = [
  {n: 'Een schooluniform', st: 'De school moet een uniform invoeren.', arg: 'Dan zie je geen verschil tussen dure en goedkope kleren.', tegen: 'Aan schoenen en telefoons zie je dat verschil nog steeds.', weer: 'Dat klopt, maar kleren vallen het meest op. Het verschil wordt dus kleiner.', nee: 'Een uniform moet er niet komen.', pers: 'Jij loopt zelf altijd in rare kleren.'},
  {n: 'Een dag geen vlees', st: 'Eet één dag per week geen vlees.', arg: 'Dat is beter voor het klimaat.', tegen: 'Eén dag per week maakt bijna geen verschil.', weer: 'Als miljoenen mensen het doen, is het verschil wel groot.', nee: 'Nee, je moet elke dag vlees eten.', pers: 'Jij wilt alleen maar interessant doen.'},
  {n: 'Winkels op zondag dicht', st: 'Winkels moeten op zondag dicht.', arg: 'Het personeel heeft dan een vaste vrije dag.', tegen: 'Veel scholieren verdienen juist op zondag hun geld.', weer: 'Zij kunnen ook op zaterdag of op koopavond werken.', nee: 'Winkels moeten gewoon open zijn.', pers: 'Jij bent zelf te lui om te werken.'},
  {n: 'Gratis parkeren bij zee', st: 'Parkeren bij het strand moet gratis zijn.', arg: 'Dan kunnen ook gezinnen met weinig geld naar zee.', tegen: 'Er komen dan zoveel auto’s dat de wegen vastlopen.', weer: 'Dat voorkom je met extra bussen vanaf een parkeerplaats buiten het dorp.', nee: 'Parkeren moet gewoon geld kosten.', pers: 'Jij wilt altijd alles gratis.'},
  {n: 'Zelf je toetsweek plannen', st: 'Leerlingen moeten zelf hun toetsweek plannen.', arg: 'Zo leren ze keuzes maken.', tegen: 'Sommige leerlingen stellen dan alles uit.', weer: 'Die leerlingen kan de mentor helpen met een planning.', nee: 'Dat moeten ze niet zelf doen.', pers: 'Jij bent de slechtste planner van de klas.'},
  {n: 'Een speeltuin zonder honden', st: 'Honden mogen niet in de speeltuin komen.', arg: 'Kleine kinderen zijn soms bang voor honden.', tegen: 'Met een lijn om kan een hond niet naar een kind toe.', weer: 'Ook een hond aan de lijn kan een kind laten schrikken.', nee: 'Honden mogen overal komen.', pers: 'Jij haat gewoon dieren.'}
];

/* ---------- geloofwaardig? ---------- */
export const BRONSOORT = {goed: 'de spreker is deskundig en heeft er zelf geen voordeel van', weet: 'de spreker weet hier te weinig van', belang: 'de spreker heeft er zelf voordeel van', zelf: 'de spreker spreekt zichzelf tegen'};
export const SPREKER = [
  {wie: 'Een directeur van een snoepfabriek', zegt: 'Van snoep krijg je geen gaatjes.', s: 'belang', w: 'Hij verdient geld als jij snoep koopt.'},
  {wie: 'Een verkoper in een telefoonwinkel', zegt: 'Je telefoon is te oud. Je hebt echt een nieuwe nodig.', s: 'belang', w: 'De verkoper verdient geld als jij een telefoon koopt.'},
  {wie: 'De eigenaar van een parkeergarage', zegt: 'Er moeten meer auto’s in de binnenstad komen.', s: 'belang', w: 'Meer auto’s betekent meer geld voor de garage.'},
  {wie: 'Een tandarts in de schoolkrant', zegt: 'Poets twee keer per dag je tanden.', s: 'goed', w: 'Een tandarts weet veel van tanden en verkoopt hier niets.'},
  {wie: 'Een weerkundige op de radio', zegt: 'Morgen is er veel kans op onweer.', s: 'goed', w: 'Het weer voorspellen is het vak van een weerkundige.'},
  {wie: 'Een onderzoeker die geen geld krijgt van fabrikanten', zegt: 'Deze helm kwam het best uit onze test.', s: 'goed', w: 'De onderzoeker heeft getest en heeft er zelf geen voordeel van.'},
  {wie: 'Je neefje van tien', zegt: 'Die brug is sterk genoeg voor een vrachtwagen.', s: 'weet', w: 'Een kind van tien kan niet uitrekenen hoe sterk een brug is.'},
  {wie: 'Een zanger die er geen geld voor krijgt', zegt: 'Met dit drankje gaat griep sneller over.', s: 'weet', w: 'Een zanger weet veel van muziek, niet van ziektes.'},
  {wie: 'Een bakker in een interview', zegt: 'Over tien jaar rijden er geen dieselauto’s meer.', s: 'weet', w: 'Een bakker weet veel van brood, niet van de toekomst van auto’s.'},
  {wie: 'Een vlogger, in twee filmpjes', zegt: 'Ik eet nooit vlees. … Gisteren at ik weer zo’n lekkere hamburger van rundvlees.', s: 'zelf', w: 'Nooit vlees eten en gisteren rundvlees eten kan niet allebei waar zijn.'},
  {wie: 'Een wethouder, in mei en in juni', zegt: 'Er is genoeg geld voor het zwembad. … Dat geld is er nooit geweest.', s: 'zelf', w: 'Die twee uitspraken kunnen niet allebei waar zijn.'}
];
/** Hetzelfde nieuws, andere woorden. */
export const FRAME = [
  {n: 'Bomen voor een fietspad', neutraal: 'Gemeente kapt twaalf bomen voor fietspad', boos: 'Gemeente slacht onze prachtige bomen af', blij: 'Eindelijk veilig naar school: gemeente maakt ruim baan voor fietsers', gevoel: 'boosheid', w: 'slacht af', mis: ['gemeente', 'bomen']},
  {n: 'Klachten over honden', neutraal: 'Veertig klachten over honden in de wijk', boos: 'Bewoners doodsbang voor gevaarlijke honden', blij: 'Bijna alle hondenbezitters houden zich netjes aan de regels', gevoel: 'angst', w: 'doodsbang', mis: ['bewoners', 'honden']},
  {n: 'Duurdere zwemles', neutraal: 'Zwemles wordt twee euro duurder', boos: 'Ouders leeggeroofd voor simpele zwemles', blij: 'Voor maar twee euro extra zwemt je kind nog veiliger', gevoel: 'boosheid', w: 'leeggeroofd', mis: ['ouders', 'zwemles']},
  {n: 'Nieuwe huizen', neutraal: 'Dorp krijgt dertig nieuwe huizen', boos: 'Ons geliefde dorp wordt volgepropt', blij: 'Dertig gezinnen krijgen hun droomhuis', gevoel: 'verdriet en boosheid', w: 'volgepropt', mis: ['ons', 'dorp']}
];
export const FOTO = {src: 'vader', b: 680, h: 1020, alt: 'Oude prent in zwart-wit. Een man wil een café binnengaan. Een klein meisje houdt hem met beide handen tegen. Achter hen staat een vrouw te huilen.', van: 'Volksbond tegen Drankmisbruik, rond 1900, Rijksmuseum'};

/* ---------- drogredenen ---------- */
/** doel = waar de reactie op mikt in het beeld. mijd = drogredenen die er te veel op lijken om als fout antwoord te dienen. */
export const DROG = {
  persoon: {n: 'persoonlijke aanval', wat: 'de persoon wordt aangevallen, niet het argument', doel: 'persoon', mijd: ['bewijslast', 'publiek']},
  generalisatie: {n: 'overhaaste generalisatie', wat: 'uit te weinig voorbeelden volgt een grote conclusie', schema: 'voorbeelden', mijd: ['oorzaak', 'kenmerk', 'vergelijking', 'overdrijven']},
  vertekenen: {n: 'vertekenen van een standpunt', wat: 'het standpunt van de ander wordt verdraaid', doel: 'pop', mijd: ['overdrijven', 'persoon', 'dilemma']},
  publiek: {n: 'bespelen van publiek', wat: 'er komt een beroep op gevoel in plaats van een argument', doel: 'publiek', mijd: ['persoon', 'overdrijven', 'dilemma', 'autoriteit', 'bewijslast']},
  cirkel: {min: 'hv', n: 'cirkelredenering', wat: 'het standpunt wordt in andere woorden herhaald', doel: 'cirkel', mijd: ['bewijslast', 'kenmerk']},
  bewijslast: {min: 'hv', n: 'ontduiken van de bewijslast', wat: 'de spreker wil geen argument geven', doel: 'bal', mijd: ['cirkel', 'persoon', 'publiek']},
  oorzaak: {min: 'hv', n: 'onjuist beroep op oorzaak en gevolg', wat: 'dat het tegelijk of na elkaar gebeurt, bewijst nog geen oorzaak', schema: 'oorzaak', mijd: ['generalisatie', 'kenmerk']},
  kenmerk: {min: 'hv', n: 'onjuist beroep op een kenmerk', wat: 'één kenmerk telt, andere belangrijke kenmerken niet', schema: 'kenmerk', mijd: ['generalisatie', 'oorzaak', 'cirkel']},
  overdrijven: {min: 'hv', n: 'overdrijven van voor- of nadelen', wat: 'de gevolgen worden veel te groot gemaakt', schema: 'voordelen', mijd: ['dilemma', 'publiek', 'generalisatie', 'oorzaak', 'vertekenen']},
  dilemma: {min: 'hv', n: 'vals dilemma', wat: 'er lijken maar twee keuzes te zijn, maar er zijn er meer', schema: 'voordelen', mijd: ['overdrijven', 'publiek', 'oorzaak']},
  vergelijking: {min: 'hv', n: 'verkeerde vergelijking', wat: 'de twee dingen verschillen op een belangrijk punt', schema: 'vergelijking', mijd: ['generalisatie', 'kenmerk']},
  autoriteit: {min: 'hv', n: 'onjuist beroep op autoriteit', wat: 'de bron is niet deskundig of heeft er zelf voordeel van', schema: 'autoriteit', mijd: ['publiek', 'overdrijven', 'kenmerk']}
};
/** soort, wat A zegt, de drogreden van B, een eerlijke reactie van B. */
export const GESPREK = [
  ['persoon', 'De kantine moet ook op vrijdag open.', 'Jij eet toch al veel te veel.', 'Op vrijdag zijn er weinig leerlingen. Er blijft dan eten over.'],
  ['persoon', 'We kunnen beter morgen vertrekken. Dan is het droog.', 'Jij snapt ook nooit iets van plannen.', 'Het hotel is al voor vannacht geboekt.'],
  ['persoon', 'Volgens mij klopt deze rekening niet.', 'Iemand met zulke lage cijfers moet niet zeuren.', 'Ik heb hem twee keer nagerekend. Kijk maar mee.'],
  ['generalisatie', 'Zullen we naar Maastricht gaan?', 'Nee, daar regent het altijd. Ik was er één keer en het goot.', 'Liever niet. Voor zaterdag is daar veel regen voorspeld.'],
  ['generalisatie', 'Hoe is de nieuwe buurtbus?', 'Die komt altijd te laat. Gisteren stond ik tien minuten te wachten.', 'Vaak te laat. Ik hield het bij: 12 van de 20 keer.'],
  ['generalisatie', 'Er komen studenten naast ons wonen.', 'Studenten maken alleen maar lawaai. De vorige draaide harde muziek.', 'Laten we meteen afspraken maken over muziek in de avond.'],
  ['vertekenen', 'Ik wil iets minder huiswerk in het weekend.', 'Dus jij wilt dat niemand nog iets leert.', 'Dan krijg je doordeweeks meer werk. Wil je dat?'],
  ['vertekenen', 'Auto’s moeten in het centrum langzamer rijden.', 'Dus jij wilt alle auto’s verbieden. Belachelijk!', 'Dan doet de bus er ook langer over.'],
  ['vertekenen', 'Ik eet liever niet elke dag vlees.', 'O, dus iedereen die vlees eet, is volgens jou slecht.', 'Krijg je dan wel genoeg eiwitten binnen?'],
  ['publiek', 'Waarom moet er een nieuw clubhuis komen?', 'Iedereen met een hart voor deze club stemt vóór!', 'Het dak lekt. Repareren kost bijna evenveel als nieuwbouw.'],
  ['publiek', 'Waarom moet de speeltuin nu al worden opgeknapt?', 'Denk aan die arme kindjes die huilend voor het hek staan!', 'De glijbaan is kapot. Wachten is gevaarlijk.'],
  ['publiek', 'Waarom zouden wij op jou stemmen?', 'Omdat zulke slimme leerlingen als jullie altijd goed kiezen!', 'Ik ga elke week met twee klassen praten over hun wensen.'],
  ['cirkel', 'Waarom is die regel oneerlijk?', 'Omdat het geen eerlijke regel is.', 'Omdat hij alleen voor de eerste klas geldt.'],
  ['cirkel', 'Waarom is hij te vertrouwen?', 'Omdat hij een heel betrouwbaar mens is.', 'Omdat hij elke afspraak met mij is nagekomen.'],
  ['cirkel', 'Waarom is roken ongezond?', 'Omdat het slecht is voor je gezondheid.', 'Omdat het je longen beschadigt.'],
  ['bewijslast', 'Waarom moet de fabriek dicht?', 'Dat ga ik niet uitleggen. Dat weet toch iedereen.', 'De metingen laten zien dat de lucht er vervuild is.'],
  ['bewijslast', 'Hoe weet je dat hij het geld heeft gepakt?', 'Bewijs jij eerst maar dat hij het niet heeft gedaan.', 'Op de camerabeelden is het te zien.'],
  ['bewijslast', 'Waarom is jouw plan beter?', 'Dat spreekt vanzelf. Daar praat ik niet over.', 'Mijn plan kost de helft en is eerder klaar.'],
  ['oorzaak', 'Je hebt goede cijfers!', 'Ja, sinds ik nieuwe schoenen heb. Die schoenen helpen dus.', 'Ja, sinds ik elke dag een uur leer.'],
  ['oorzaak', 'De winkel verkoopt meer dan vorig jaar.', 'De deur is toen rood geverfd. Dus dat komt door de deur.', 'De winkel ernaast ging dicht. Veel klanten komen nu hier.'],
  ['oorzaak', 'In de zomer verdrinken meer mensen.', 'Dan worden ook meer ijsjes verkocht. IJs eten is dus gevaarlijk.', 'In de zomer gaan meer mensen zwemmen.'],
  ['kenmerk', 'Wie vragen we voor de quiz?', 'Tom. Hij draagt een bril, dus hij is slim.', 'Tom. Hij won de quiz van vorig jaar.'],
  ['kenmerk', 'Zullen we in dit restaurant eten?', 'Ja, er staan dure stoelen. Het eten is dus vast goed.', 'Ja, mijn ouders aten hier drie keer heel goed.'],
  ['kenmerk', 'Wie zetten we in het basketbalteam?', 'Eva. Zij is lang, dus zij is een goede speler.', 'Eva. Zij scoorde het meest bij de training.'],
  ['overdrijven', 'We komen vijf minuten te laat.', 'Dan worden we van school gestuurd en vinden we nooit meer werk!', 'Dan missen we het begin van de uitleg.'],
  ['overdrijven', 'De gemeente kapt een boom.', 'Dan is er straks geen vogel meer in de hele stad!', 'In die boom zit een nest. Kan het na de broedtijd?'],
  ['overdrijven', 'Heb je iets aan die leer-app?', 'Zeker. Daarmee haal je zonder moeite alleen nog maar tienen!', 'Ja, je kunt er goed woordjes mee herhalen.'],
  ['dilemma', 'Is die nieuwe weg echt nodig?', 'We bouwen die weg, of het hele dorp sterft uit.', 'De huidige weg staat elke ochtend vol. Een busbaan kan ook.'],
  ['dilemma', 'Die laptop vind ik te duur.', 'Je koopt deze laptop, of je haalt je diploma niet.', 'Er is ook een goedkoper model dat snel genoeg is.'],
  ['dilemma', 'Ik weet niet of ik naar Spanje wil.', 'We gaan naar Spanje, of we zitten de hele zomer binnen.', 'Zullen we ook naar Frankrijk of Zeeland kijken?'],
  ['vergelijking', 'Deze leerling haalt slechte cijfers.', 'Een school is net een bedrijf. Ontslaan dus.', 'Laten we eerst uitzoeken waar het misgaat.'],
  ['vergelijking', 'Moeten kinderen leren zwemmen?', 'Vissen krijgen ook geen zwemles. Kinderen hebben dat dus niet nodig.', 'Ja, er is hier veel water in de buurt.'],
  ['vergelijking', 'Moet een fiets naar de keuring?', 'Ja. Auto’s worden gekeurd, dus fietsen ook.', 'Nee, een fiets is lichter en langzamer dan een auto.'],
  ['autoriteit', 'Werkt die crème tegen puistjes?', 'Ja, want een bekende acteur zegt het zelf.', 'In een onderzoek van het ziekenhuis hielp ze bij de helft.'],
  ['autoriteit', 'Is dit drankje gezond?', 'Ja hoor, dat zegt de fabrikant van het drankje.', 'Het bevat veel suiker. Dat staat op het etiket.'],
  ['autoriteit', 'Gaan de huizenprijzen dalen?', 'Ja, dat zegt mijn tandarts.', 'Ja, dat verwachten drie banken in hun onderzoek.']
].map(([s, a, b, eerlijk]) => ({s, a, b, eerlijk, min: DROG[s].min}));
export const drogVoor = nv => Object.keys(DROG).filter(k => magOp(nv)(DROG[k]));

/* ---------- argumentatieschema's (havo/vwo) ---------- */
export const SCHEMA = {
  oorzaak: {n: 'oorzaak en gevolg', vraag: 'Leidt het ene echt tot het andere?', tip: 'Het ene gebeurt dóór het andere.', fout: 'oorzaak', stuk: ['Ik droeg mijn nieuwe schoenen.', 'Daardoor haalde ik een goed cijfer.']},
  kenmerk: {n: 'kenmerk of eigenschap', vraag: 'Zegt dit kenmerk genoeg over de persoon of het ding?', tip: 'Eigenschappen van iets of iemand leiden tot een oordeel.', fout: 'kenmerk', stuk: ['Tom draagt een bril.', 'Tom is slim.']},
  voordelen: {n: 'voor- en nadelen', vraag: 'Kloppen de voordelen en nadelen, en zijn er geen vergeten?', tip: 'Het gaat om wat je wel of niet moet doen, en wat dat oplevert of kost.', fout: 'overdrijven', stuk: ['Je haalt zonder moeite alleen nog tienen.', 'Koop deze app.']},
  voorbeelden: {n: 'voorbeelden', vraag: 'Zijn er genoeg voorbeelden en zijn ze niet bijzonder?', tip: 'Losse gevallen leiden tot een algemene uitspraak.', fout: 'generalisatie', stuk: ['Ik was er één keer en toen regende het.', 'In Maastricht regent het altijd.']},
  vergelijking: {n: 'vergelijking', vraag: 'Lijken de twee situaties genoeg op elkaar?', tip: 'Wat in de ene situatie geldt, geldt ook in een andere.', fout: 'vergelijking', stuk: ['Vissen krijgen ook geen zwemles.', 'Kinderen hebben geen zwemles nodig.']},
  autoriteit: {n: 'autoriteit', vraag: 'Is de bron deskundig en onafhankelijk?', tip: 'Iemand met kennis van zaken zegt het.', fout: 'autoriteit', stuk: ['Een bekende acteur zegt het.', 'Deze crème helpt tegen puistjes.']}
};
/** [schema, argument, standpunt] */
export const SCHEMAVB = [
  ['oorzaak', 'Er ligt ijzel op de weg.', 'Er zullen vanmorgen meer ongelukken gebeuren.'],
  ['oorzaak', 'De hele straat is nat.', 'Het heeft vannacht geregend.'],
  ['oorzaak', 'De supermarkt naast school gaat dicht.', 'Er zullen meer leerlingen in de kantine eten.'],
  ['kenmerk', 'Zij luistert goed, blijft rustig en legt helder uit.', 'Zij is een goede mentor.'],
  ['kenmerk', 'Het boek heeft korte hoofdstukken en makkelijke zinnen.', 'Dit boek past bij beginnende lezers.'],
  ['kenmerk', 'Het hout splintert en de poten wiebelen.', 'Deze stoel is slecht gemaakt.'],
  ['voordelen', 'Je spaart geld uit en je beweegt meer.', 'Je kunt beter gaan fietsen dan de bus nemen.'],
  ['voordelen', 'Ze zijn duur en bijna niemand gebruikt ze.', 'De school moet geen nieuwe kluisjes kopen.'],
  ['voordelen', 'Patiënten hoeven dan niet meer over te stappen.', 'Er moet een directe bus naar het ziekenhuis komen.'],
  ['voorbeelden', 'Malala Yousafzai en Greta Thunberg waren tieners toen zij wereldnieuws werden.', 'Ook tieners kunnen veel mensen bereiken.'],
  ['voorbeelden', 'Mijn tante, mijn trainer en onze buurman leerden het na hun zestigste.', 'Ook ouderen kunnen nog leren zwemmen.'],
  ['voorbeelden', 'In vijf dorpen in de buurt verdween na de winkel ook de school.', 'Een dorp zonder winkel verliest vaak meer.'],
  ['vergelijking', 'Om auto te rijden heb je ook een bewijs nodig.', 'Voor een zware drone moet je eerst een bewijs halen.'],
  ['vergelijking', 'Een bibliotheek leent al jaren boeken uit.', 'De buurt kan op dezelfde manier gereedschap uitlenen.'],
  ['vergelijking', 'In de sport helpen videobeelden de scheidsrechter.', 'Ook bij ons schooltoernooi kunnen beelden helpen bij twijfel.'],
  ['autoriteit', 'De Hartstichting schrijft dat bewegen goed is voor je hart.', 'Elke dag wandelen is verstandig.'],
  ['autoriteit', 'Dat zegt een onafhankelijke ingenieur die al jaren bruggen onderzoekt.', 'Deze brug moet snel worden gerepareerd.'],
  ['autoriteit', 'Volgens de kinderarts kan dat geen kwaad.', 'Mijn broertje kan met deze verkoudheid naar school.']
].map(([s, arg, st]) => ({s, arg, st}));

/* ---------- argumentatiestructuur (havo/vwo) ---------- */
export const STRUCT = {
  enkel: {n: 'enkelvoudig', wat: 'één argument steunt het standpunt'},
  los: {n: 'nevenschikkend, onafhankelijk', wat: 'elk argument steunt het standpunt apart'},
  samen: {n: 'nevenschikkend, afhankelijk', wat: 'de argumenten steunen het standpunt alleen samen'},
  onder: {n: 'onderschikkend', wat: 'een subargument steunt het argument'}
};
export const STRUCTVB = [
  {s: 'enkel', st: 'De aula moet geverfd worden.', a: ['De verf bladdert van de muur.'], t: 'De aula moet geverfd worden, want de verf bladdert van de muur.'},
  {s: 'enkel', st: 'We moeten nu vertrekken.', a: ['De laatste trein gaat zo.'], t: 'De laatste trein gaat zo. We moeten dus nu vertrekken.'},
  {s: 'enkel', st: 'Deze app past niet bij kleuters.', a: ['Je moet ervoor kunnen lezen.'], t: 'Deze app past niet bij kleuters. Je moet er namelijk voor kunnen lezen.'},
  {s: 'los', st: 'Neem deze fiets.', a: ['Hij is licht.', 'Hij heeft goede remmen.'], t: 'Neem deze fiets, want hij is licht. Bovendien heeft hij goede remmen.'},
  {s: 'los', st: 'De school moet zonnepanelen nemen.', a: ['De stroomrekening wordt lager.', 'Het is beter voor het klimaat.'], t: 'De school moet zonnepanelen nemen. De stroomrekening wordt dan lager. Daarnaast is het beter voor het klimaat.'},
  {s: 'los', st: 'Dit is een goede camping.', a: ['Je kunt er mooi wandelen.', 'Het is er stil.'], t: 'Dit is een goede camping, want je kunt er mooi wandelen. Ook is het er stil.'},
  {s: 'samen', st: 'Mila mag nog niet stemmen.', a: ['Stemmen mag vanaf 18 jaar.', 'Mila is 17 jaar.'], t: 'Mila mag nog niet stemmen. Dat mag namelijk vanaf 18 jaar, en Mila is 17.'},
  {s: 'samen', st: 'Het museum is vandaag dicht.', a: ['Het is op maandag altijd dicht.', 'Vandaag is het maandag.'], t: 'Het museum is op maandag altijd dicht en vandaag is het maandag. Het is dus vandaag dicht.'},
  {s: 'samen', st: 'Bo heeft de taart gepakt.', a: ['Alleen Bo en Sam waren thuis.', 'Sam lag de hele tijd te slapen.'], t: 'Bo heeft de taart gepakt. Alleen Bo en Sam waren namelijk thuis, en Sam lag de hele tijd te slapen.'},
  {s: 'onder', st: 'We moeten de wandeling uitstellen.', a: ['Het wordt morgen gevaarlijk in het bos.', 'Er komt zware storm.'], t: 'We moeten de wandeling uitstellen, want het wordt morgen gevaarlijk in het bos. Er komt namelijk zware storm.'},
  {s: 'onder', st: 'De zwemles moet goedkoper worden.', a: ['Veel kinderen leren nu niet zwemmen.', 'Hun ouders kunnen het niet betalen.'], t: 'De zwemles moet goedkoper worden. Veel kinderen leren nu namelijk niet zwemmen, omdat hun ouders het niet kunnen betalen.'},
  {s: 'onder', st: 'Kies een andere route.', a: ['Op de snelweg staan we lang stil.', 'Er is een ongeluk gebeurd.'], t: 'Kies een andere route, want op de snelweg staan we lang stil. Daar is namelijk een ongeluk gebeurd.'}
];
/** Welke argumenten vallen er om als argument i niet klopt, en staat het standpunt dan nog? */
export function valt(soort, n, weg) {
  let w = [...new Set(weg)];
  if (soort === 'samen' && w.length) w = [...Array(n).keys()];
  if (soort === 'onder' && w.includes(1)) w = [0, 1];
  return {weg: w.sort(), staat: soort === 'onder' ? !w.includes(0) : w.length < n};
}

/* ---------- een betoog beoordelen (havo/vwo) ---------- */
export const GEBREK = {
  relevant: {n: 'een argument past niet bij het standpunt', eis: 'relevant', beter: 'geef een argument dat echt over het standpunt gaat'},
  consistent: {n: 'twee argumenten spreken elkaar tegen', eis: 'consistent', beter: 'haal een van de twee argumenten weg'},
  toereikend: {n: 'er is te weinig bewijs voor zo’n groot standpunt', eis: 'toereikend', beter: 'geef meer bewijs of maak het standpunt kleiner'},
  juist: {n: 'een argument klopt niet met de feiten', eis: 'aanvaardbaar', beter: 'controleer de bewering en verbeter haar'},
  goed: {n: 'er is niets mis', eis: 'in orde', beter: 'niets: de argumenten kloppen, passen erbij en zijn genoeg'}
};
export const BETOOG = [
  {g: 'relevant', st: 'Deze laptop is de beste keuze voor school.', a: ['De winkel heeft een ruime parkeerplaats.'], w: 'De parkeerplaats zegt niets over de laptop.'},
  {g: 'relevant', st: 'Joris moet onze klassenvertegenwoordiger worden.', a: ['Hij heeft een mooi handschrift.'], w: 'Voor een klassenvertegenwoordiger maakt zijn handschrift niet uit.'},
  {g: 'relevant', st: 'Het theater verdient meer geld van de gemeente.', a: ['Het staat in de Stationsstraat.'], w: 'De straat zegt niets over de vraag of het theater geld verdient.'},
  {g: 'consistent', st: 'Koop deze telefoon.', a: ['Hij is heel goedkoop.', 'Aan de hoge prijs zie je de kwaliteit.'], w: 'De telefoon kan niet goedkoop en duur tegelijk zijn.'},
  {g: 'consistent', st: 'Het zwembad moet open blijven.', a: ['Het is er elke dag heel druk.', 'Het is er altijd lekker leeg.'], w: 'Het kan niet altijd druk en altijd leeg zijn.'},
  {g: 'consistent', st: 'Ga mee op kamp.', a: ['Je bepaalt zelf wat je doet.', 'Elk uur staat vast in een strak rooster.'], w: 'Met een strak rooster bepaal je niet zelf wat je doet.'},
  {g: 'toereikend', st: 'Heel Nederland wil een autovrije zondag.', a: ['Mijn twee buren zijn vóór.'], w: 'Twee buren zijn te weinig om iets over heel Nederland te zeggen.'},
  {g: 'toereikend', st: 'Dit is de beste school van het land.', a: ['Vorig jaar slaagde één klas helemaal.'], w: 'Eén klas in één jaar is te weinig voor ‘de beste van het land’.'},
  {g: 'toereikend', st: 'Dit medicijn helpt iedereen van de hoofdpijn af.', a: ['Bij mijn oom hielp het.'], w: 'Eén persoon is te weinig om iets over iedereen te zeggen.'},
  {g: 'juist', st: 'Een spin is een insect.', a: ['Een spin heeft zes poten.'], w: 'Een spin heeft acht poten en is dus geen insect.'},
  {g: 'juist', st: 'De film van twee uur past nog voor het eten.', a: ['Van vijf tot zes uur is twee uur.'], w: 'Van vijf tot zes uur is één uur.'},
  {g: 'juist', st: 'Ga naar Groningen voor een weekend Limburg.', a: ['Groningen ligt in Limburg.'], w: 'De stad Groningen ligt in de provincie Groningen, in het noorden.'},
  {g: 'goed', st: 'De brug moet tijdelijk dicht.', a: ['Twee ingenieurs vonden scheuren.', 'Er rijden zware vrachtwagens over.'], w: 'Deskundigen vonden schade en de brug wordt zwaar belast. Dat past bij het standpunt en is genoeg.'},
  {g: 'goed', st: 'Laat je fiets nakijken.', a: ['De remmen werken slecht.', 'Je fietst elke dag langs een drukke weg.'], w: 'De argumenten passen bij het standpunt, spreken elkaar niet tegen en zijn genoeg.'}
];
const RIJTJE = {relevant: 'Vraag je af: gaat dit argument over het standpunt?', consistent: 'Kunnen beide argumenten tegelijk waar zijn?', toereikend: 'Is het standpunt groter dan het bewijs?', juist: 'Ga na of de bewering klopt.', goed: 'Loop de eisen na: klopt het, past het, botst er niets en is het genoeg?'};

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'feit', titel: 'Feit of mening?', ex: 'Voetbal is leuker dan hockey.', desc: 'Kijk of je een uitspraak kunt nagaan.'},
  {id: 'rol', titel: 'Vind het standpunt', ex: 'standpunt · argument · voorbeeld', desc: 'Klik in een korte tekst aan welke zin wat doet.'},
  {id: 'bouw', titel: 'Bouw een redenering', ex: '…, want …', desc: 'Kies een argument dat past en verbind de zinnen.'},
  {id: 'tegen', titel: 'Reageer op een ander', ex: 'tegenargument en weerlegging', desc: 'Ga in op wat de ander zegt.'},
  {id: 'bron', titel: 'Geloof je dat?', ex: 'Wie zegt het, en in welke woorden?', desc: 'Beoordeel de spreker en herken woorden die op je gevoel werken.'},
  {id: 'struct', titel: 'Argumentatiestructuur', ex: 'enkelvoudig, nevenschikkend, onderschikkend', desc: 'Ontdek hoe de argumenten samenhangen.', min: 'hv'},
  {id: 'schema', titel: 'Argumentatieschema’s', ex: 'oorzaak, kenmerk, autoriteit …', desc: 'Herken het verband tussen argument en standpunt.', min: 'hv'},
  {id: 'drog', titel: 'Drogredenen', ex: 'Jij snapt ook nooit iets.', desc: 'Ontdek wat er misgaat en kies een eerlijke reactie.'},
  {id: 'oordeel', titel: 'Een betoog beoordelen', ex: 'relevant, consistent, toereikend', desc: 'Kijk of de argumenten goed genoeg zijn.', min: 'hv'},
  {id: 'mix', titel: 'Alles door elkaar', ex: 'van mening tot drogreden', desc: 'Vragen uit alle onderdelen.'}
];
export const levelsVoor = nv => LEVELS.filter(magOp(nv));
const twee = (L, r) => hussel(L, r).slice(0, 2);
const sorteer = (vraag, bakken, items, r, hint) => ({soort: 'sorteer', vraag, bakken, items: hussel(items, r), hint});

const G = {
  feit(nv, r) {
    const x = r();
    if (x < .2) { const nagaan = twee(UITSPRAAK.filter(u => u.soort === 'waar'), r).concat(kies(UITSPRAAK.filter(u => u.soort === 'onwaar'), r)), mening = hussel(UITSPRAAK.filter(u => u.soort === 'mening'), r).slice(0, 3);
      return {tag: 'sorteren', prompt: `Kun je het nagaan of is het een mening? Verdeel zes uitspraken, zoals ${quote(mening[0].t)}`, beeld: {s: 'feit', scene: 'vfeit'}, samen: 'Een feitelijke uitspraak kun je nagaan, ook als ze niet klopt. Een mening kun je niet nagaan.',
        stappen: [sorteer('Leg elk kaartje in het goede vak.', ['je kunt het nagaan', 'het is een mening'], [...nagaan.map(u => [u.t, 0]), ...mening.map(u => [u.t, 1])], r, 'Kun je meten, tellen of opzoeken of het klopt? Dan kun je het nagaan.')]}; }
    if (nv === 'hv' && x < .5) { const f = hussel(FW.feitelijk, r).slice(0, 3), w = hussel(FW.waarderend, r).slice(0, 3);
      return {tag: 'argumenten', prompt: `Feitelijk of waarderend argument? Verdeel zes argumenten, zoals ${quote(f[0])}`, beeld: {s: 'feit', scene: 'vfeit'}, samen: 'Een feitelijk argument kun je nagaan. Een waarderend argument zegt wat goed, mooi, belangrijk of gepast is.',
        stappen: [sorteer('Leg elk argument in het goede vak.', ['feitelijk argument', 'waarderend argument'], [...f.map(t => [t, 0]), ...w.map(t => [t, 1])], r, 'Zegt de zin wat goed, mooi of belangrijk is? Dan is het waarderend.')]}; }
    const u = kies(UITSPRAAK, r), m = u.soort === 'mening';
    return {tag: 'feit of mening', prompt: u.t, beeld: {s: 'feit', scene: 'vfeit', t: u.t}, samen: m ? `Dit is een mening. Dat zie je aan het woord ${quote(u.hoe)}.` : u.soort === 'waar' ? 'Je kunt dit nagaan en het klopt. Het is een feit.' : `Je kunt dit nagaan, maar het klopt niet. ${u.echt} Het is dus geen feit, maar ook geen mening.`, stappen: [
      keuze('Wat voor uitspraak is dit?', SOORT[u.soort], Object.values(SOORT), r, {hint: 'Vraag eerst: kun je nagaan of dit klopt? Vraag daarna pas: klopt het?', toon: {soort: u.soort}}),
      m ? keuze('Welk woord laat zien dat dit een mening is?', u.hoe, u.mis, r, {hint: 'Zoek het woord dat een oordeel geeft.'}) : keuze('Hoe ga je dit na?', u.hoe, twee(HOE.filter(h => h !== u.hoe && !(/kaart/.test(h) && /kaart/.test(u.hoe))), r), r, {hint: 'Waar kun je zien of dit klopt?'})]};
  },
  rol(nv, r) {
    if (nv === 'hv' && r() < .25) { const [t, st, fout] = kies(IMPLICIET, r); return {tag: 'verborgen standpunt', prompt: t, beeld: {s: 'bouw', scene: 'vimpl', st: '?', args: [{t: 'zin 1'}, {t: 'zin 2'}]}, samen: `Het standpunt is: ${st}. Het staat niet in de tekst, maar je kunt het eruit afleiden.`, stappen: [keuze('Het standpunt staat niet in de tekst. Wat wil de schrijver?', st, fout, r, {hint: 'Maak de tekst af: dus …'})]}; }
    const x = kies(TEKST, r), zoek = r() < .5 ? 'S' : kies([...new Set(x.z.map(z => z[1]))].filter(k => k === 'A' || k === 'V'), r), i = x.z.findIndex(z => z[1] === zoek), ander = x.z.map((z, j) => j).filter(j => j !== i), j = kies(ander, r);
    const H = {S: 'Het standpunt is wat de schrijver vindt of wil. De andere zinnen horen daarbij.', A: 'Het argument geeft antwoord op de vraag: waarom vindt de schrijver dat?', V: 'Een voorbeeld gaat over één gebeurtenis of persoon.'};
    return {tag: 'korte tekst', prompt: `Lees de tekst over ${x.over}. Zoek het ${ROL[zoek]}.`, beeld: {s: 'tekst', scene: 'vtekst' + x.over, z: x.z, rollen: []}, samen: x.z.map(z => `${ROL[z[1]]}: ${quote(z[0])}`).join(' '), stappen: [
      {soort: 'klik', vraag: `Welke zin is het ${ROL[zoek]}?`, goed: 'z' + i, namen: Object.fromEntries(x.z.map((z, k) => ['z' + k, quote(z[0])])), hint: H[zoek], toon: {rollen: [i]}},
      keuze(`Wat doet deze zin? ${quote(x.z[j][0])}`, WERK[x.z[j][1]], twee(Object.keys(WERK).filter(k => k !== x.z[j][1]), r).map(k => WERK[k]), r, {hint: 'Vergelijk de zin met het standpunt. Steunt, toont of bestrijdt de zin iets?', toon: {rollen: x.z.map((z, k) => k)}})]};
  },
  bouw(nv, r) {
    const x = r();
    if (x < .25) { const [z, goed, fout, w] = kies(SIGNAAL, r); return {tag: 'signaalwoord', prompt: z, beeld: {s: 'zin', scene: 'vzin', z}, samen: `${z.replace('…', goed)} ${w}`, stappen: [keuze('Welk woord past op de stippen?', goed, fout, r, {hint: 'Is het tweede deel een reden, een conclusie, iets extra’s, een voorbeeld of een tegenstelling?', toon: {w: goed}})]}; }
    if (x < .45) { const [n, items] = kies(ALINEA, r); return {tag: 'volgorde', prompt: `Zet de zinnen over ${n} in de goede volgorde.`, beeld: {s: 'tekst', scene: 'vorde', z: items.map((t, i) => ['', 'SAVS'[i]]), rollen: []}, samen: items.join(' '), stappen: [{soort: 'volgorde', vraag: 'Maak er een alinea van.', items, boven: 'Begin met het standpunt. Daarna komen het argument, het voorbeeld en de conclusie.', hint: 'Let op de woorden ‘namelijk’, ‘zo’ en ‘kortom’.', toon: {z: items.map((t, i) => [t, 'SAVS'[i]]), rollen: [0, 1, 2, 3]}}]}; }
    const [st, goed, her, los] = kies(BOUW, r), isHer = r() < .5;
    return {tag: 'argument', prompt: `${quote(st)} Kies een argument.`, beeld: {s: 'bouw', scene: 'vbouw', st, args: [{t: '?'}]}, samen: `${zonderPunt(st)}, want ${klein(goed)}`, stappen: [
      keuze('Welke zin is een goed argument?', goed, [her, los], r, {hint: 'Een argument geeft antwoord op de vraag: waarom?', foutbij: {[her]: 'Dit zegt hetzelfde als het standpunt, in andere woorden.', [los]: 'Dit zegt niets over het standpunt.'}, toon: {args: [{t: goed}]}}),
      keuze(`Waarom is dit geen goed argument? ${quote(isHer ? her : los)}`, isHer ? 'het herhaalt het standpunt' : 'het heeft niets met het standpunt te maken', [isHer ? 'het heeft niets met het standpunt te maken' : 'het herhaalt het standpunt', 'het is te kort'], r, {hint: 'Leg de zin naast het standpunt. Zegt hij hetzelfde of gaat hij over iets anders?'})]};
  },
  tegen(nv, r) {
    if (r() < .4) { const x = kies(TEKST.filter(t => t.z.some(z => z[1] === 'T')), r), zoek = kies(['T', 'W'], r), i = x.z.findIndex(z => z[1] === zoek);
      return {tag: 'korte tekst', prompt: `Zoek het antwoord in de tekst over ${x.over}. Let op het woord ${ROL[zoek]}.`, beeld: {s: 'tekst', scene: 'vteg' + x.over, z: x.z, rollen: [x.z.findIndex(z => z[1] === 'S')]}, samen: `Tegenargument: ${quote(x.z.find(z => z[1] === 'T')[0])} Weerlegging: ${quote(x.z.find(z => z[1] === 'W')[0])}`,
        stappen: [{soort: 'klik', vraag: zoek === 'T' ? 'Welke zin is het tegenargument?' : 'Welke zin is de weerlegging?', goed: 'z' + i, namen: Object.fromEntries(x.z.map((z, k) => ['z' + k, quote(z[0])])), hint: zoek === 'T' ? 'Een tegenargument pleit tegen het standpunt.' : 'De weerlegging laat zien waarom het tegenargument niet sterk is.', toon: {rollen: x.z.map((z, k) => k)}}]}; }
    const x = kies(TEGEN, r), ander = kies(TEGEN.filter(y => y !== x), r);
    return {tag: 'discussie', prompt: `Iemand zegt: ${quote(`${zonderPunt(x.st)}, want ${klein(x.arg)}`)}`, beeld: {s: 'tegen', scene: 'vtegen', x}, samen: `Tegenargument: ${quote(x.tegen)} Weerlegging: ${quote(x.weer)}`, stappen: [
      keuze('Jij bent het er niet mee eens. Welk tegenargument past hierbij?', x.tegen, [x.nee, x.pers], r, {hint: 'Een tegenargument geeft een reden waarom het argument of het standpunt niet sterk is.', foutbij: {[x.nee]: 'Je zegt alleen dat je het niet eens bent. Je geeft geen reden.', [x.pers]: 'Dit gaat over de persoon, niet over het argument.'}, toon: {stand: 'raak'}}),
      keuze('Hoe weerlegt de ander jouw tegenargument?', x.weer, [x.st, ander.weer], r, {hint: 'De weerlegging gaat in op het tegenargument.', foutbij: {[x.st]: 'Dit is alleen het standpunt nog een keer.', [ander.weer]: 'Dit gaat over iets anders.'}, toon: {stand: 'weer'}})]};
  },
  bron(nv, r) {
    const x = r();
    if (x < .3) { const f = kies(FRAME, r); return {tag: 'woordkeuze', prompt: `Drie koppen over hetzelfde nieuws: ${klein(f.n)}.`, beeld: {s: 'kop', scene: 'vkop', f, k: 'open'}, samen: `${quote(f.boos)} speelt op ${f.gevoel}. De neutrale kop is: ${quote(f.neutraal)}`, stappen: [
        keuze('Welke kop is het meest neutraal?', f.neutraal, [f.boos, f.blij], r, {hint: 'Een neutrale kop zegt wat er gebeurt, zonder oordeel.', toon: {k: 'neutraal'}}),
        keuze(`Welk woord speelt op ${f.gevoel}? ${quote(f.boos)}`, f.w, f.mis, r, {hint: 'Welk woord is veel sterker dan nodig?', toon: {k: 'boos'}})]}; }
    if (x < .4) return {tag: 'prent', prompt: 'Bekijk de prent van rond 1900. De maker is tegen drankmisbruik.', beeld: {s: 'foto', scene: 'vfoto'}, samen: 'De maker laat een smekend kind en een huilende vrouw zien. Je krijgt medelijden. Cijfers of redenen zie je niet.', stappen: [
        keuze('Welk gevoel wil de maker oproepen?', 'medelijden met het gezin', ['bewondering voor de man', 'zin om ook naar het café te gaan'], r, {hint: 'Kijk naar het meisje en naar de vrouw achter haar.'}),
        keuze('Wat zie je niet op de prent?', 'een argument met cijfers over drank', ['een kind dat haar vader tegenhoudt', 'een vrouw die huilt'], r, {hint: 'Zoek wat er ontbreekt.'})]};
    const S = kies(SPREKER, r);
    return {tag: 'geloofwaardig?', prompt: `${S.wie} zegt: ${quote(S.zegt)}`, beeld: {s: 'bron', scene: 'vbron', S}, samen: S.w, stappen: [
      keuze('Wat klopt er over deze spreker?', BRONSOORT[S.s], twee(Object.keys(BRONSOORT).filter(k => k !== S.s && !(S.s === 'zelf' && k === 'belang')), r).map(k => BRONSOORT[k]), r, {hint: 'Vraag: weet deze persoon er veel van? Verdient hij eraan? Zegt hij steeds hetzelfde?', toon: {klaar: true}}),
      keuze('Hoe ga je met deze uitspraak om?', S.s === 'goed' ? 'je mag haar voorlopig aannemen' : 'je zoekt een tweede, betere bron', [S.s === 'goed' ? 'je gelooft haar zeker niet' : 'je neemt haar zonder nadenken over', 'je kijkt alleen of de spreker bekend is'], r, {hint: 'Een zwakke bron kan gelijk hebben, maar je weet het nog niet.'})]};
  },
  struct(nv, r) {
    const x = kies(STRUCTVB, r), i = x.s === 'onder' ? 1 : Math.floor(r() * x.a.length), na = valt(x.s, x.a.length, [i]);
    return {tag: 'structuur', prompt: x.t, beeld: {s: 'bouw', scene: 'vstruct', st: x.st, args: x.a.map(t => ({t})), vorm: 'dicht'}, samen: `${STRUCT[x.s].n}: ${STRUCT[x.s].wat}.`, stappen: [
      keuze('Welke structuur heeft deze redenering?', STRUCT[x.s].n, twee(Object.keys(STRUCT).filter(k => k !== x.s), r).map(k => STRUCT[k].n), r, {hint: 'Tel de argumenten. Steunen ze het standpunt apart, alleen samen, of steunt het ene argument het andere?', toon: {vorm: x.s}}),
      keuze(`Stel: ${quote(x.a[i])} blijkt niet te kloppen. Wat gebeurt er?`, na.staat ? 'het standpunt houdt nog een argument over' : 'het standpunt verliest al zijn steun', [na.staat ? 'het standpunt verliest al zijn steun' : 'het standpunt houdt nog een argument over', 'er verandert niets'], r, {hint: 'Haal het argument in gedachten weg. Kan de rest het standpunt nog dragen?', toon: {weg: [i], scene: 'vval'}})]};
  },
  schema(nv, r) {
    const x = kies(SCHEMAVB, r), S = SCHEMA[x.s], ander = twee(Object.keys(SCHEMA).filter(k => k !== x.s), r);
    return {tag: 'schema', prompt: `${x.arg} ${x.st.startsWith('Het heeft') ? 'Dus: ' + klein(x.st) : 'Daarom: ' + klein(x.st)}`, beeld: {s: 'schema', scene: 'vschema', arg: x.arg, st: x.st}, samen: `Dit is argumentatie op basis van ${S.n}. Controlevraag: ${S.vraag}`, stappen: [
      keuze('Op basis waarvan redeneert de schrijver?', S.n, ander.map(k => SCHEMA[k].n), r, {hint: S.tip, toon: {n: S.n}}),
      keuze('Welke vraag stel je om dit argument te controleren?', S.vraag, ander.map(k => SCHEMA[k].vraag), r, {hint: 'De controlevraag past bij het soort verband.', toon: {vraag: S.vraag}})]};
  },
  drog(nv, r) {
    const g = kies(GESPREK.filter(magOp(nv)), r), D = DROG[g.s], ander = twee(drogVoor(nv).filter(k => k !== g.s && !D.mijd.includes(k)), r);
    return {tag: 'gesprek', prompt: `A: ${quote(g.a)} B: ${quote(g.b)}`, beeld: {s: 'gesprek', scene: 'vdrog', r: [[0, g.a], [1, g.b]]}, samen: `${D.n[0].toUpperCase() + D.n.slice(1)}: ${D.wat}. Eerlijk is bijvoorbeeld: ${quote(g.eerlijk)}`, stappen: [
      keuze('Wat gaat er mis in de reactie van B?', D.wat, ander.map(k => DROG[k].wat), r, {hint: 'Kijk of B ingaat op wat A zegt en of B een goede reden geeft.', toon: {mis: 1}}),
      keuze('Hoe heet deze drogreden?', D.n, ander.map(k => DROG[k].n), r, {hint: 'De naam zegt vaak al wat er misgaat.', toon: {naam: D.n}}),
      keuze('Welke reactie van B is wel eerlijk?', g.eerlijk, [g.b, 'Dat slaat nergens op. Einde gesprek.'], r, {hint: 'Een eerlijke reactie gaat over de zaak zelf en geeft een reden.', toon: {r: [[0, g.a], [1, g.eerlijk]], mis: null, naam: null, goed: 1}})]};
  },
  oordeel(nv, r) {
    const x = kies(BETOOG, r), g = GEBREK[x.g], ander = twee(Object.keys(GEBREK).filter(k => k !== x.g && !(x.g === 'toereikend' && k === 'relevant')), r);
    return {tag: 'beoordelen', prompt: `Standpunt: ${quote(x.st)} ${x.a.length > 1 ? 'Argumenten' : 'Argument'}: ${x.a.map(quote).join(' en ')}`, beeld: {s: 'bouw', scene: 'voord', st: x.st, args: x.a.map(t => ({t}))}, samen: x.w, stappen: [
      keuze('Wat vind je van deze argumentatie?', g.n, ander.map(k => GEBREK[k].n), r, {hint: RIJTJE[x.g], toon: x.g === 'goed' ? {ok: true} : {weg: x.a.map((_, i) => i).slice(x.g === 'consistent' ? 0 : -1), scene: 'voval'}}),
      keuze('Hoe maak je het beter?', g.beter, ander.map(k => GEBREK[k].beter), r, {hint: 'Kies wat past bij de fout die je vond.'})]};
  },
  mix(nv, r) { return G[kies(levelsVoor(nv).map(l => l.id).filter(x => x !== 'mix'), r)](nv, r); }
};
/** Wat een zin in een tekst doet. */
export const WERK = {I: 'deze zin leidt het onderwerp in', S: 'deze zin zegt wat de schrijver vindt', A: 'deze zin geeft een reden', V: 'deze zin geeft een voorbeeld', T: 'deze zin pleit tegen het standpunt', W: 'deze zin maakt het tegenargument zwakker'};
export const maakVraag = (level, nv, r = Math.random) => G[level](nv, r);
