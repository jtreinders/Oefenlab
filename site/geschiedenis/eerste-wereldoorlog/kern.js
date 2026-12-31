/* Eerste Wereldoorlog – feiten, tijdlijn en opgaven. Geen DOM; getest in bronnen/tests/geschiedenis-wo1.test.mjs. */
import {uitRijen, v, orde} from '../labbouw.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'basis', naam: 'basis'}, {id: 'kgt', naam: 'kader/gl/tl', extra: 'modern imperialisme, het Von Schlieffenplan, totale oorlog, censuur en de gevolgen voor de Nederlandse politiek'}];
export const vanaf = (niv, min) => NIVEAUS.findIndex(n => n.id === niv) >= NIVEAUS.findIndex(n => n.id === min);

/* ---------- landen en tijdlijn ---------- */
export const LANDEN = {
  dr: {naam: 'Duitsland', waar: 'een groot land in het midden van Europa'}, oh: {naam: 'Oostenrijk-Hongarije', kaart: ['Oostenrijk-', 'Hongarije'], waar: 'een groot land ten zuidoosten van Duitsland'},
  tr: {naam: 'Turkse Rijk', waar: 'een groot land in het zuidoosten, rond Constantinopel'}, fr: {naam: 'Frankrijk', waar: 'een groot land in het westen'}, gb: {naam: 'Groot-Brittannië', kaart: ['Groot-', 'Brittannië'], waar: 'een eilandenrijk in het noordwesten'},
  ru: {naam: 'Rusland', waar: 'het grootste land, in het oosten'}, it: {naam: 'Italië', waar: 'een land in de vorm van een laars'}, sr: {naam: 'Servië', waar: 'een klein land ten zuiden van Oostenrijk-Hongarije'},
  be: {naam: 'België', waar: 'een klein land tussen Frankrijk en Duitsland'}, bg: {naam: 'Bulgarije', waar: 'een land op de Balkan'}, ro: {naam: 'Roemenië', waar: 'een land aan de Zwarte Zee'}, nl: {naam: 'Nederland', waar: 'een klein land aan de Noordzee'},
  me: {naam: 'Montenegro', waar: 'een heel klein land op de Balkan'}, gr: {naam: 'Griekenland', waar: 'een land in het zuiden van de Balkan'}, pt: {naam: 'Portugal', waar: 'een land in het uiterste westen'}, vs: {naam: 'Verenigde Staten', waar: 'een land buiten Europa'}
};
/** Kleinere landen (Montenegro, Roemenië, Griekenland, Portugal) staan op de kaart, maar niet in de uitleg. */
export const TIJD = [
  {id: 'moord', d: '28 juni 1914', t: 'In Sarajevo wordt Frans Ferdinand doodgeschoten.', erbij: {}},
  {id: 'servie', d: '28 juli 1914', t: 'Oostenrijk-Hongarije verklaart Servië de oorlog.', erbij: {oh: 'c', sr: 'g'}, pijl: [['oh', 'sr']], nieuw: ['sr']},
  {id: 'rusland', d: '1 augustus 1914', t: 'Rusland helpt Servië. Daarop verklaart Duitsland Rusland de oorlog.', erbij: {dr: 'c', ru: 'g'}, pijl: [['dr', 'ru']]},
  {id: 'frankrijk', d: '3 augustus 1914', t: 'Duitsland verklaart ook Frankrijk de oorlog.', erbij: {fr: 'g'}, pijl: [['dr', 'fr']]},
  {id: 'belgie', d: '4 augustus 1914', t: 'Duitsland valt het neutrale België binnen. Nu doet ook Groot-Brittannië mee.', erbij: {be: 'g', gb: 'g', me: 'g'}, pijl: [[[106, 152], 'dr']], nieuw: ['be']},
  {id: 'turks', d: 'november 1914', t: 'Het Turkse Rijk vecht mee met de Centralen.', erbij: {tr: 'c'}},
  {id: 'italie', d: 'mei 1915', t: 'Italië kiest de kant van de Geallieerden.', erbij: {it: 'g'}, nieuw: ['it']},
  {id: 'bulgarije', d: 'oktober 1915', t: 'Bulgarije sluit zich aan bij de Centralen.', erbij: {bg: 'c'}, nieuw: ['bg']},
  {id: 'vs', d: 'april 1917', t: 'De Verenigde Staten gaan meedoen, aan de kant van de Geallieerden.', erbij: {vs: 'g', ro: 'g', pt: 'g', gr: 'g'}},
  {id: 'russvrede', d: 'maart 1918', t: 'Na de revolutie sluit Rusland vrede met Duitsland. Rusland doet niet meer mee.', erbij: {ru: 'n'}},
  {id: 'einde', d: '11 november 1918', t: 'Wapenstilstand. Het vechten stopt. De Centralen hebben verloren.', erbij: {}}
];
/** Wie hoort waarbij na gebeurtenis n? {staat: 'g' (Geallieerden), 'c' (Centralen) of 'n' (doet niet meer mee)} */
export const standVan = n => Object.assign({}, ...TIJD.slice(0, n + 1).map(x => x.erbij));
const NR = Object.fromEntries(TIJD.map((x, i) => [x.id, i]));
export const kantNaam = x => ({g: 'Geallieerden', c: 'Centralen'}[x] || 'neutraal');

export const OORZAKEN = [
  {id: 'militarisme', naam: 'militarisme'}, {id: 'nationalisme', naam: 'nationalisme'}, {id: 'imperialisme', naam: 'imperialisme'}, {id: 'bond', naam: 'bondgenootschappen'}
];
export const DELEN = {
  loopgraaf: {naam: 'Loopgraaf', t: 'Een diepe gang in de grond. Daar ben je beschermd tegen kogels. Het is er nat en vies, en er zijn ratten.'},
  schuilplaats: {naam: 'Schuilplaats', t: 'Een hol onder de grond. Soldaten slapen hier en schuilen voor granaten.'},
  mitrailleur: {naam: 'Mitrailleur', t: 'Een machinegeweer dat honderden kogels per minuut schiet. Eén mitrailleur kan een hele aanval stoppen.'},
  prikkeldraad: {naam: 'Prikkeldraad', t: 'Dikke rollen prikkeldraad houden aanvallers tegen. Wie vast komt te zitten, is een makkelijk doelwit.'},
  niemandsland: {naam: 'Niemandsland', t: 'De strook tussen de twee loopgraven. Hij is van niemand. Wie aanvalt, moet hier zonder dekking doorheen.'},
  artillerie: {naam: 'Artillerie', t: 'Grote kanonnen achter het front. Granaten maakten de meeste slachtoffers.'}
};
/** Gesneuvelde soldaten in miljoenen, afgerond. De schattingen lopen uiteen. */
export const DODEN = [['Duitsland', 'dr', 2], ['Rusland', 'ru', 1.8], ['Frankrijk', 'fr', 1.4], ['Oostenrijk-Hongarije', 'oh', 1.3], ['Britse Rijk', 'gb', 1], ['Italië', 'it', .6], ['Turkse Rijk', 'tr', .5], ['Verenigde Staten', 'vs', .1]];

/* ---------- opgaven ---------- */
const kaart = (id, x = {}) => ({scene: 'kaart', n: NR[id], ...x}), geel = kies => ({scene: 'kaart', n: 4, geheim: true, kies, zonderNaam: true, titel: false}), vat = (x = {}) => ({scene: 'kruitvat', ...x}), foto = f => ({scene: 'foto', f}), graaf = (kies, x = {}) => ({scene: 'loopgraaf', ...(kies ? {kies, geheim: true} : {}), ...x}), K = {min: 'kgt'};
const G = 'Geallieerden', C = 'Centralen';
export const RIJEN = {
  oorzaken: [
    v('Wat was de aanleiding van de Eerste Wereldoorlog?', 'de moord op Frans Ferdinand', ['de wapenwedloop', 'de bondgenootschappen'], 'De aanleiding is de laatste gebeurtenis vlak voor de oorlog. Dat is de vonk.', vat({vonk: true}), 'De moord op Frans Ferdinand op 28 juni 1914 was de aanleiding. De andere twee zijn oorzaken.'),
    v('Wat is een oorzaak van de Eerste Wereldoorlog?', 'Landen maakten steeds meer wapens.', ['Frans Ferdinand werd vermoord.', 'Het vechten stopte in 1918.'], 'Een oorzaak bestaat al langer. Dat is het kruit in het vat.', vat({n: 0}), 'De wapenwedloop duurde al jaren. Zo’n probleem dat al langer bestaat, is een oorzaak.'),
    v('Hoe heet het als mensen hun eigen volk en land het belangrijkst vinden?', 'nationalisme', ['neutraliteit', 'mobilisatie'], 'In het woord zit het woord natie. Dat betekent volk of land.', vat({n: 0}), 'Bij nationalisme vinden mensen hun eigen volk en land beter of belangrijker dan andere.'),
    v('Hoe heet het als een land steeds meer aandacht en geld geeft aan leger en wapens?', 'militarisme', ['nationalisme', 'propaganda'], 'Denk aan het woord militair.', {scene: 'wedloop'}, 'Bij militarisme heeft het leger veel invloed en gaat er veel geld naar wapens.'),
    v('Twee landen willen allebei meer oorlogsschepen dan de ander. Hoe heet dat?', 'een wapenwedloop', ['een bondgenootschap', 'een wapenstilstand'], 'Het is een soort wedstrijd.', {scene: 'wedloop'}, 'In een wapenwedloop maken landen om de beurt meer wapens. Niemand voelt zich daardoor veiliger.'),
    v('Wat spraken landen in een bondgenootschap met elkaar af?', 'Wij helpen elkaar als er oorlog komt.', ['Wij worden samen één land.', 'Wij maken geen wapens meer.'], 'Een bondgenoot is een vriend in de oorlog.', kaart('belgie'), 'Bondgenoten helpen elkaar bij oorlog. Daardoor werd een kleine oorlog snel een heel grote oorlog.'),
    v('In welke stad werd Frans Ferdinand vermoord?', 'Sarajevo', ['Berlijn', 'Parijs'], 'De stad ligt op de Balkan, in het zuiden van Oostenrijk-Hongarije.', foto('sarajevo'), 'Frans Ferdinand werd vermoord in Sarajevo. Die stad ligt nu in Bosnië en Herzegovina.'),
    v('Wie was Frans Ferdinand?', 'de kroonprins van Oostenrijk-Hongarije', ['de keizer van Duitsland', 'de koning van Servië'], 'Hij zou later de keizer van zijn land worden.', foto('sarajevo'), 'Frans Ferdinand was de kroonprins van Oostenrijk-Hongarije. Hij zou de volgende keizer worden.'),
    v('Wie schoot Frans Ferdinand dood?', 'Gavrilo Princip', ['Pieter Jelles Troelstra', 'Alfred von Schlieffen'], 'Hij was een Servische nationalist uit Bosnië.', foto('sarajevo'), 'Gavrilo Princip was een Bosnische Serviër. Hij wilde dat Bosnië niet langer bij Oostenrijk-Hongarije hoorde.', K),
    v('Wat is modern imperialisme?', 'Landen willen zoveel mogelijk koloniën hebben.', ['Landen willen buiten de oorlog blijven.', 'Landen willen een nieuwe keizer kiezen.'], 'Een imperium is een groot rijk.', {scene: 'kolonien'}, 'Bij modern imperialisme veroveren industrielanden koloniën voor grondstoffen, afzet en macht.', K),
    v('Waarom botste Duitsland met Groot-Brittannië en Frankrijk over koloniën?', 'Duitsland had er weinig en wilde er meer.', ['Duitsland wilde alle koloniën vrij maken.', 'Duitsland had de meeste koloniën.'], 'Vergelijk de vierkanten.', {scene: 'kolonien'}, 'Duitsland begon laat met koloniën. Het wilde ook een groot rijk, net als Groot-Brittannië en Frankrijk.', K),
    v('Een krant schrijft in 1912: “Onze buren zijn gemeen en loeren op ons land.” Welk begrip past erbij?', 'vijandbeeld', ['neutraliteit', 'wapenstilstand'], 'Hoe wordt het andere volk hier neergezet?', vat({n: 0}), 'Een vijandbeeld is een eenzijdig, slecht beeld van een ander volk. Het maakt een oorlog makkelijker.', K)
  ],
  kanten: [
    v('Hoe heet het gele land in het midden van Europa?', 'Duitsland', ['Rusland', 'Frankrijk'], 'Het ligt in het midden van Europa.', geel('dr'), 'Dit is Duitsland. Het hoorde bij de Centralen.', {toon: {geheim: false, zonderNaam: false}}),
    v('Welk land is geel? Wenen was de hoofdstad.', 'Oostenrijk-Hongarije', ['het Turkse Rijk', 'Italië'], 'Dit land bestaat nu niet meer. Het viel in 1918 uit elkaar.', geel('oh'), 'Dit is Oostenrijk-Hongarije. Het hoorde bij de Centralen.', {toon: {geheim: false, zonderNaam: false}}),
    v('Welk land is geel? Constantinopel was de hoofdstad.', 'het Turkse Rijk', ['Rusland', 'Oostenrijk-Hongarije'], 'Constantinopel heet nu Istanbul.', geel('tr'), 'Dit is het Turkse Rijk. Het vocht vanaf eind 1914 mee met de Centralen.', {toon: {geheim: false, zonderNaam: false, n: NR.turks}}),
    v('Bij welke groep hoorde Duitsland?', C, [G, 'de neutrale landen'], 'Deze landen liggen in het midden van Europa.', geel('dr'), 'Duitsland, Oostenrijk-Hongarije en het Turkse Rijk waren de Centralen.', {toon: {geheim: false, zonderNaam: false}}),
    v('Bij welke groep hoorde Frankrijk?', G, [C, 'de neutrale landen'], 'Frankrijk vocht samen met Groot-Brittannië.', geel('fr'), 'Frankrijk, Groot-Brittannië en Rusland waren de Geallieerden.', {toon: {geheim: false, zonderNaam: false}}),
    v('Welke drie landen waren de Centralen?', 'Duitsland, Oostenrijk-Hongarije en het Turkse Rijk', ['Duitsland, Frankrijk en Rusland', 'Groot-Brittannië, Frankrijk en Rusland'], 'Denk aan het woord centraal: in het midden.', {scene: 'kaart', n: 5, geheim: true, titel: false}, 'De Centralen waren Duitsland, Oostenrijk-Hongarije en het Turkse Rijk.', {toon: {geheim: false}}),
    v('Welk land kwam in 1917 bij de Geallieerden?', 'de Verenigde Staten', ['het Turkse Rijk', 'Nederland'], 'Dit land ligt niet in Europa.', geel('vs'), 'De Verenigde Staten gingen in april 1917 meedoen, aan de kant van de Geallieerden.', {toon: {geheim: false, zonderNaam: false, n: NR.vs}}),
    v('Welk land stopte met vechten na een revolutie in 1917?', 'Rusland', ['Groot-Brittannië', 'Duitsland'], 'De tsaar verloor daar zijn macht.', geel('ru'), 'In 1917 kwam er in Rusland een revolutie. In maart 1918 sloot het land vrede met Duitsland.', {toon: {geheim: false, zonderNaam: false, n: NR.russvrede}}),
    v('Welk land bleef de hele oorlog neutraal?', 'Nederland', ['België', 'Rusland'], 'Dit land lag naast het oorlogsgebied, maar vocht niet mee.', {scene: 'kaart', n: 4, geheim: true, kies: 'nl', zonderNaam: true, titel: false, zoom: [160, 160, 3]}, 'Nederland koos geen partij en vocht niet mee.', {toon: {geheim: false}}),
    v('Rusland en Frankrijk waren bondgenoten. Waarom was dat lastig voor Duitsland?', 'Duitsland kon aan twee kanten worden aangevallen.', ['Duitsland kon geen schepen meer bouwen.', 'Duitsland lag niet aan zee.'], 'Zoek de drie landen op de kaart.', kaart('frankrijk'), 'Duitsland ligt tussen Frankrijk en Rusland in. Het was bang voor een oorlog aan twee kanten.', K)
  ],
  ketting: [
    orde('Hoe begon de oorlog in 1914?', ['moord in Sarajevo', 'Oostenrijk-Hongarije valt Servië aan', 'Duitsland verklaart Rusland de oorlog', 'Duitsland valt België binnen'], 'Het begon met de moord. Daarna deden steeds meer bondgenoten mee.', kaart('moord'), 'Eerst de moord, dan Servië, dan Rusland en dan België. Binnen zes weken was het een grote oorlog.', {toon: {n: 4}}),
    orde('Zet de grote gebeurtenissen van de oorlog op volgorde.', ['moord op Frans Ferdinand', 'de Verenigde Staten doen mee', 'wapenstilstand'], 'De jaren zijn 1914, 1917 en 1918.', kaart('moord'), 'De oorlog begon in 1914. In 1917 kwamen de Verenigde Staten erbij. In 1918 stopte het vechten.', {toon: {n: 10}}),
    orde('Wat gebeurde er na elkaar?', ['de oorlog begint', 'soldaten graven loopgraven', 'revolutie in Rusland', 'het vechten stopt'], 'Loopgraven kwamen er al in het eerste jaar.', kaart('belgie'), 'Al in 1914 groeven de soldaten zich in. In 1917 kwam de revolutie in Rusland. In 1918 was het voorbij.', {toon: {n: 10}}),
    v('In welk jaar begon de Eerste Wereldoorlog?', '1914', ['1917', '1918'], 'In dat jaar werd Frans Ferdinand vermoord.', {scene: 'foto', f: 'trein'}, 'De oorlog begon in de zomer van 1914.'),
    v('In welk jaar kwam er een wapenstilstand?', '1918', ['1914', '1917'], 'De oorlog duurde ruim vier jaar.', {scene: 'doden', geheim: true}, 'Op 11 november 1918 stopte het vechten. Dat was de wapenstilstand.', {toon: {geheim: false}}),
    v('Wat gebeurde er in 1917?', 'De Verenigde Staten gingen meedoen.', ['Frans Ferdinand werd vermoord.', 'Duitsland viel België binnen.'], 'In dat jaar kwam er ook een revolutie in Rusland.', {scene: 'foto', f: 'duikboot'}, 'In 1917 kwamen de Verenigde Staten erbij en was er een revolutie in Rusland.'),
    v('Waarom hielp Rusland Servië?', 'Rusland en Servië waren vrienden.', ['Servië was een deel van Rusland.', 'Rusland wilde neutraal blijven.'], 'Denk aan bondgenoten.', kaart('rusland'), 'Rusland steunde Servië. Daarom maakte het zijn leger klaar toen Oostenrijk-Hongarije aanviel.', {tot: 'basis'}),
    v('Waarom deed Groot-Brittannië in augustus 1914 mee?', 'Duitsland viel het neutrale België binnen.', ['Duitsland viel Londen aan.', 'Frans Ferdinand was een Brit.'], 'Welk klein land lag op de route naar Frankrijk?', kaart('frankrijk'), 'Groot-Brittannië had beloofd dat België neutraal mocht blijven. Na de Duitse inval verklaarde het Duitsland de oorlog.', {toon: {n: 4}}),
    v('Waarom werd de ruzie tussen twee landen een grote oorlog?', 'Bondgenoten gingen elkaar helpen.', ['Alle landen wilden Sarajevo hebben.', 'Niemand had een leger.'], 'Kijk hoeveel landen er in één week bij komen.', kaart('belgie'), 'Door de bondgenootschappen trok het ene land het andere mee.'),
    orde('Hoe kwamen de Verenigde Staten in de oorlog?', ['Britse schepen houden goederen voor Duitsland tegen', 'Duitse duikboten vallen ook neutrale schepen aan', 'Amerikaanse schepen worden getroffen', 'de Verenigde Staten verklaren Duitsland de oorlog'], 'Duitsland reageerde op de Britse blokkade.', foto('duikboot'), 'De onbeperkte duikbotenoorlog trof ook Amerikaanse schepen. In april 1917 gingen de Verenigde Staten meedoen.', K)
  ],
  front: [
    v('Hoe heet de strook grond tussen twee loopgraven?', 'niemandsland', ['bondgenootschap', 'schuilplaats'], 'De grond is van geen van beide kanten.', graaf('niemandsland'), 'Tussen de loopgraven lag niemandsland. Wie daar liep, had geen dekking.', {toon: {geheim: false}}),
    v('Waarom kwamen de legers in de loopgravenoorlog bijna niet vooruit?', 'Verdedigen was makkelijker dan aanvallen.', ['De soldaten wilden niet meer schieten.', 'Er waren te weinig wapens.'], 'Denk aan de mitrailleur en het prikkeldraad.', graaf(null), 'Aanvallers moesten door prikkeldraad en mitrailleurvuur. Daarom veranderde het front jarenlang bijna niet.'),
    v('Welk wapen schoot honderden kogels per minuut?', 'de mitrailleur', ['de tank', 'gifgas'], 'Het is een machinegeweer.', graaf('mitrailleur'), 'Een mitrailleur schoot honderden kogels per minuut en kon zo een hele aanval stoppen.', {toon: {geheim: false}}),
    v('Waarom dragen deze soldaten een masker?', 'als bescherming tegen gifgas', ['als bescherming tegen de kou', 'om niet herkend te worden'], 'Vanaf 1915 zat er soms een gevaarlijke stof in de lucht.', foto('gas'), 'Beide kanten gebruikten gifgas. Een gasmasker beschermde de ogen en de longen.'),
    v('Waarvoor was dit nieuwe wapen bedoeld?', 'om over loopgraven en prikkeldraad te rijden', ['om eten naar steden te brengen', 'om schepen te laten zinken'], 'Kijk naar de rupsbanden.', foto('tank'), 'De eerste tanks reden in 1916. Ze konden over loopgraven en door prikkeldraad.'),
    v('Waar lagen de meeste loopgraven in West-Europa?', 'in Noord-Frankrijk en België', ['in Nederland en Denemarken', 'in Italië en Spanje'], 'Kijk naar de gele lijn op de kaart.', {scene: 'front', linie: true}, 'Het front liep van de Belgische kust door Noord-Frankrijk naar Zwitserland.'),
    v('Hoe dachten veel jonge mannen in augustus 1914 over de oorlog?', 'We winnen snel en zijn met Kerst weer thuis.', ['Deze oorlog duurt zeker vier jaar.', 'Niemand mag van ons vechten.'], 'Kijk naar de gezichten op de foto.', foto('trein'), 'In het begin waren veel mannen enthousiast. Ze dachten dat de oorlog kort zou duren.'),
    v('Hoeveel soldaten kwamen er ongeveer om in de Eerste Wereldoorlog?', 'ongeveer 9 miljoen', ['ongeveer 90.000', 'ongeveer 900.000'], 'Tel de stippen. Eén stip is 100.000 soldaten.', {scene: 'doden'}, 'Ongeveer 9 miljoen soldaten kwamen om. Zo veel doden waren er in Europa nog nooit in één oorlog gevallen.'),
    v('Wat was het doel van het Von Schlieffenplan?', 'eerst Frankrijk snel verslaan en daarna Rusland', ['eerst Rusland verslaan en daarna Italië', 'alleen Duitsland verdedigen'], 'Duitsland wilde niet lang aan twee kanten vechten.', {scene: 'front', plan: true}, 'Duitsland wilde Frankrijk in zes weken verslaan, via België. Daarna kon het hele leger naar Rusland.', K),
    v('Waardoor mislukte het Von Schlieffenplan?', 'Het Duitse leger werd vlak voor Parijs tegengehouden.', ['Duitsland verklaarde geen oorlog aan Frankrijk.', 'Rusland gaf zich meteen over.'], 'Hoe ver kwamen de Duitsers?', {scene: 'front', linie: true}, 'Franse en Britse troepen hielden de Duitsers tegen bij de rivier de Marne. Daarna groeven beide kanten zich in.', K)
  ],
  thuis: [
    v('Wat is propaganda?', 'informatie die jouw mening moet sturen', ['een bericht dat alle kanten laat zien', 'een kaart met loopgraven'], 'Denk aan een affiche dat jou iets wil laten doen.', foto('affiche'), 'Propaganda laat één kant zien. Zo probeert een regering mensen te laten denken wat zij wil.'),
    v('Wat wilde de Britse regering met dit affiche bereiken?', 'dat mannen vrijwillig soldaat werden', ['dat mensen minder brood aten', 'dat vrouwen thuisbleven'], 'De man wijst jou aan. Wat moet jij doen?', foto('affiche'), 'Het affiche riep mannen op om vrijwillig bij het leger te gaan.'),
    v('Waarom werkten er in de oorlog zo veel vrouwen in fabrieken?', 'Veel mannen waren soldaat.', ['Machines waren verboden.', 'De fabrieken maakten alleen kleding.'], 'Waar waren de mannen?', foto('fabriek'), 'Mannen vochten aan het front. Vrouwen namen hun werk over, ook in wapenfabrieken.'),
    v('Wat maken de vrouwen op deze foto?', 'granaten voor het leger', ['flessen melk', 'onderdelen voor fietsen'], 'Fabrieken werkten voor de oorlog.', foto('fabriek'), 'Zij werken in een munitiefabriek. Fabrieken maakten miljoenen granaten.'),
    v('Hoe merkten gewone mensen thuis iets van de oorlog?', 'Er was te weinig eten en brandstof.', ['Alles werd goedkoper.', 'Er veranderde niets.'], 'Boeren waren soldaat en schepen kwamen niet aan.', foto('fabriek'), 'Eten en kolen werden schaars. In Duitsland leden veel mensen honger.'),
    v('Kijk naar het affiche. Wat laat het níét zien?', 'dat veel soldaten sneuvelen of gewond raken', ['dat het leger mannen zoekt', 'dat jij wordt aangesproken'], 'Propaganda laat één kant zien.', foto('affiche'), 'Een affiche van de regering vertelt niet wat er mis kan gaan. Dat hoort bij propaganda.'),
    v('Wat is een totale oorlog?', 'Het hele land werkt mee aan de oorlog.', ['Alle landen van de wereld vechten.', 'Alleen beroepssoldaten vechten.'], 'Niet alleen de soldaten doen mee.', foto('fabriek'), 'In een totale oorlog zijn ook burgers, fabrieken, wetenschap en kranten bezig met de oorlog.', K),
    v('De regering streept een zin over verliezen uit een brief van een soldaat. Hoe heet dat?', 'censuur', ['propaganda', 'mobilisatie'], 'Er wordt informatie weggehaald.', {scene: 'foto', f: 'loopgraaf'}, 'Bij censuur houdt de regering informatie tegen. Zo wist men thuis niet hoe erg het front was.', K),
    v('Wat is het verschil tussen propaganda en censuur?', 'Propaganda stuurt je mening, censuur houdt informatie tegen.', ['Propaganda is altijd waar, censuur is altijd gelogen.', 'Propaganda is voor soldaten, censuur voor kinderen.'], 'Wordt er iets verteld of juist weggehaald?', foto('affiche'), 'Ze horen vaak bij elkaar: het ene bericht wordt verspreid en het andere weggelaten.', K),
    v('Een Britse dichter en soldaat schrijft over een aanval. Welk wapen beschrijft hij?', 'gifgas', ['de tank', 'de duikboot'], 'Waarom heeft hij haast met zijn masker?', foto('loopgraaf'), 'Wilfred Owen beschrijft een aanval met gifgas. Hij was zelf soldaat en sneuvelde een week voor het einde.', {...K, bron: {tekst: '“Gas! Gas! Snel, jongens! Haastig en onhandig zetten we net op tijd de helmen op.”', van: 'Wilfred Owen, uit een gedicht van 1917 (vertaald). Met de helm bedoelt hij het gasmasker.'}})
  ],
  nederland: [
    v('Wat betekent het dat Nederland neutraal was?', 'Nederland koos geen partij en vocht niet mee.', ['Nederland hielp alleen de Geallieerden.', 'Nederland had geen leger.'], 'Neutraal is ertussenin.', {scene: 'schaal', kant: 0}, 'Nederland koos geen partij. Het leger stond wel klaar om de grens te verdedigen.'),
    v('Wat is mobilisatie?', 'Het leger wordt opgeroepen en klaargemaakt.', ['Het leger geeft zich over.', 'Burgers vluchten het land uit.'], 'Soldaten worden in beweging gebracht.', foto('grens'), 'Nederland mobiliseerde in 1914 ongeveer 200.000 soldaten om de grenzen te bewaken.'),
    v('Waarom vluchtten er in 1914 zo veel mensen naar Nederland?', 'Duitsland was België binnengevallen.', ['In België was geen werk meer.', 'Nederland had de oorlog gewonnen.'], 'Uit welk buurland kwamen deze mensen?', foto('vlucht'), 'Ongeveer een miljoen Belgen vluchtten in 1914 naar Nederland. De meesten gingen al snel weer terug.'),
    v('Wat was de dodendraad?', 'een hek onder stroom op de grens met België', ['prikkeldraad tussen twee loopgraven', 'een telefoonlijn naar Duitsland'], 'De Duitsers wilden vluchten en smokkelen tegenhouden.', foto('draad'), 'De Duitsers zetten langs de Belgisch-Nederlandse grens draad met 2000 volt erop. Honderden mensen kwamen daar om.'),
    v('Waarom was er in Nederland te weinig eten, terwijl het niet meevocht?', 'Er kwamen veel minder schepen met goederen aan.', ['Boeren mochten niet meer werken.', 'Alle winkels waren kapot geschoten.'], 'Nederland kocht veel graan in het buitenland.', {scene: 'schaal', kant: 0}, 'De oorlog op zee hield de handel tegen. Daardoor kwam er minder graan, veevoer en steenkool binnen.'),
    v('Waarvoor gebruikte je een bonkaart?', 'om een eerlijk deel van schaarse producten te kopen', ['om gratis met de trein te reizen', 'om soldaat te worden'], 'Van alles was te weinig. Iedereen moest iets krijgen.', foto('bon'), 'Met een bon mocht je bijvoorbeeld een vaste hoeveelheid brood kopen. Je moest het wel betalen. Dat heet distributie.'),
    v('Een visser verkoopt al zijn vis aan Duitsland. Waarom kan dat Nederland in gevaar brengen?', 'Groot-Brittannië kan vinden dat Nederland partij kiest.', ['Duitsland heeft genoeg vis.', 'Vis is verboden in Nederland.'], 'Kijk naar de weegschaal.', {scene: 'schaal', kant: -1}, 'Nederland moest met beide kanten in evenwicht blijven. Anders kon een van de twee boos worden.'),
    v('Wat veranderde er in 1917 aan het kiesrecht in Nederland?', 'Alle mannen mochten voortaan stemmen.', ['Alle vrouwen mochten voortaan stemmen.', 'Niemand mocht meer stemmen.'], 'Vrouwen kregen het actieve kiesrecht pas in 1919.', {scene: 'kaart', n: 8, zoom: [160, 160, 3], namen: ['nl', 'be', 'dr']}, 'In 1917 kwam er algemeen mannenkiesrecht. Vrouwen mochten toen al wel gekozen worden, maar nog niet stemmen.', {...K, toon: {scene: 'stem'}}),
    v('Wat probeerde Troelstra in november 1918?', 'een socialistische revolutie in Nederland', ['een aanval op België', 'een verbod op stemmen'], 'In Duitsland en Rusland waren er toen ook opstanden.', {scene: 'kaart', n: 10, zoom: [160, 160, 3], namen: ['nl', 'be', 'dr']}, 'Troelstra, de leider van de SDAP, dacht dat arbeiders de macht konden overnemen. Hij kreeg te weinig steun en het ging niet door.', K)
  ]
};

export const LEVELS = [
  {id: 'oorzaken', titel: 'Oorzaken en aanleiding', ex: 'kruit of vonk?', desc: 'Leg uit waardoor de oorlog begon.'},
  {id: 'kanten', titel: 'Wie vecht met wie?', ex: 'Centralen of Geallieerden', desc: 'Zoek landen op de kaart en kies de juiste kant.'},
  {id: 'ketting', titel: 'Van moord naar oorlog', ex: '1914, 1917 of 1918?', desc: 'Zet gebeurtenissen in de goede volgorde.'},
  {id: 'front', titel: 'Aan het front', ex: 'loopgraaf en niemandsland', desc: 'Leg uit hoe de loopgravenoorlog ging.'},
  {id: 'thuis', titel: 'Oorlog thuis', ex: 'wat wil dit affiche?', desc: 'Herken propaganda en gevolgen voor burgers.'},
  {id: 'nederland', titel: 'Nederland neutraal', ex: 'bonkaart en dodendraad', desc: 'Leg uit wat Nederland van de oorlog merkte.'}
];
export const levelsVoor = () => LEVELS;
const TAG = {oorzaken: 'oorzaak of aanleiding', kanten: 'twee kanten', ketting: 'tijd', front: 'het front', thuis: 'aan het thuisfront', nederland: 'Nederland'};
export const magOp = niv => q => (!q.min || vanaf(niv, q.min)) && (!q.tot || q.tot === niv);
export const maakVraag = (level, niv, r = Math.random) => uitRijen(TAG[level], RIJEN[level], r, magOp(niv));
