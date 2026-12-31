// Leerstof en oefenvragen van Koude Oorlog. Alleen gegevens: geen pagina-code.
// Leerdoelen: syllabus geschiedenis en staatsinrichting vmbo 2027 (bb, kb en gl/tl). `min` = vanaf welk niveau.
import {luchtbrug, NODIG} from './kern.js';

const WEST = '#1f5fa8';
const kaart = (jaar, meer = {}) => ({beeld: 'kaart', jaar, ...meer});
const foto = (naam, meer = {}) => ({beeld: 'foto', foto: naam, ...meer});
const brug = (vluchten, soort, meer = {}) => ({beeld: 'luchtbrug', vluchten, soort, ...meer});
const VRIJ = {vs: 'voor', su: 'voor', vk: 'voor', fr: 'voor', cn: 'voor'};
const raad = (vast, andere, meer = {}) => ({beeld: 'raad', vast: {...VRIJ, ...vast}, andere, ...meer});

export const delen = [
  {id: 'blokken', naam: 'Twee blokken'}, {id: 'berlijn', naam: 'Berlijn'}, {id: 'gevaar', naam: 'Kernwapens en Cuba'},
  {id: 'opstand', naam: 'Opstand in het Oostblok', min: 'kader'}, {id: 'vn', naam: 'De Verenigde Naties'}, {id: 'einde', naam: 'Het einde'}
];

export const lessons = [
  /* ---------- Twee blokken ---------- */
  {id: 'ko-winnaars', deel: 'blokken', short: 'Na de oorlog', title: 'Bondgenoten worden tegenstanders', state: kaart(1945, {labels: ['de', 'pl', 'cs', 'hu', 'ro', 'bg']}),
    text: 'In de Tweede Wereldoorlog vochten Amerika en de Sovjet-Unie samen tegen Duitsland. In 1945 was Duitsland verslagen. Toen werden de twee winnaars elkaars tegenstanders. Zij waren nu de sterkste landen ter wereld: de <strong>supermachten</strong>.',
    term: ['Koude Oorlog', 'de strijd tussen Amerika en de Sovjet-Unie, van ongeveer 1945 tot 1991. In Europa vochten ze niet rechtstreeks tegen elkaar.'], look: 'De landen in lichtoranje zijn bezet of bevrijd door het leger van de Sovjet-Unie.'},
  {id: 'ko-ideeen', deel: 'blokken', short: 'Twee ideeën', title: 'Twee ideeën over een land', state: {beeld: 'ideeen'},
    text: n => 'Amerika en de Sovjet-Unie dachten heel anders over een goed land. Amerika koos voor <strong>kapitalisme</strong> en <strong>democratie</strong>. De Sovjet-Unie koos voor <strong>communisme</strong>. Het land was een <strong>dictatuur</strong>, met Stalin als leider.' + (n === 'basis' ? '' : ' Zo’n verzameling ideeën over hoe een land moet zijn, heet een <strong>ideologie</strong>.'),
    look: 'Vergelijk steeds links en rechts: wie is de baas over fabrieken, over de regering en over het nieuws?'},
  {id: 'ko-gordijn', deel: 'blokken', short: 'IJzeren Gordijn', title: 'Een grens door Europa', state: kaart(1947, {gordijn: true, speel: true, labels: ['pl', 'cs', 'hu', 'ro', 'bg']}),
    text: 'In het oosten van Europa bleef het leger van de Sovjet-Unie staan. Daar kwamen communistische regeringen die deden wat Moskou wilde. Zulke landen heten <strong>satellietstaten</strong>. De grens tussen oost en west ging dicht. De Britse politicus Churchill noemde die grens in 1946 het <strong>IJzeren Gordijn</strong>.',
    term: ['Invloedssfeer', 'het gebied waar een machtig land de baas is, ook al hoort het niet bij dat land.'], look: 'Speel het beeld af. De zwarte lijn is het IJzeren Gordijn. West-Berlijn komt straks.'},
  {id: 'ko-marshall', deel: 'blokken', short: 'Marshallplan', title: 'Hulp uit Amerika', state: kaart(1948, {amerika: true, titel: 'Het Marshallplan (1948–1952)', uitleg: 'Amerika helpt zestien landen in West-Europa. De pijlen zijn een schema.', pijlen: [[[-22, 53], [-4, 53], WEST], [[-22, 48], [1, 47.5], WEST], [[-22, 50.5], [5, 52], WEST], [[-22, 45.7], [8, 45.4], WEST]]}),
    text: n => 'Europa lag in puin. Amerika gaf vanaf 1948 geld en goederen voor de wederopbouw. Dat heet het <strong>Marshallplan</strong>. Amerika wilde helpen, maar had ook een eigen doel. Arme mensen kiezen misschien voor het communisme. En een rijk Europa koopt Amerikaanse spullen.' + (n === 'basis' ? '' : ' Het plan paste bij de <strong>containmentpolitiek</strong>: Amerika wilde voorkomen dat het communisme zich verder verspreidde.'),
    look: 'Naar welke kant van Europa gaan de pijlen? De satellietstaten mochten van Moskou niet meedoen.'},
  {id: 'ko-bondgenootschappen', deel: 'blokken', short: 'NAVO en Warschaupact', title: 'Twee legers tegenover elkaar', state: kaart(1955, {gordijn: true, labels: ['brd', 'ddr', 'nl', 'pl']}),
    text: 'In 1949 richtten Amerika, Canada en tien landen in Europa de <strong>NAVO</strong> op. Ook Nederland deed mee. De afspraak: wie één lid aanvalt, valt alle leden aan. In 1955 kwam de Sovjet-Unie met een eigen bondgenootschap: het <strong>Warschaupact</strong>.',
    term: ['Bondgenootschap', 'landen die beloven elkaar te helpen bij een aanval.'], look: 'Blauw is de NAVO, oranje met strepen is het Warschaupact. Zoek ook een land dat bij geen van beide hoort.'},

  /* ---------- Berlijn ---------- */
  {id: 'ko-zones', deel: 'berlijn', short: 'Vier delen', title: 'Een stad in vier stukken', state: {beeld: 'zones'},
    text: 'De winnaars verdeelden Duitsland in 1945 in vier <strong>bezettingszones</strong>. Elk land bestuurde één zone. De hoofdstad Berlijn werd ook in vieren gedeeld. Maar Berlijn lag midden in de zone van de Sovjet-Unie.',
    look: 'Zoek het witte rondje: dat is Berlijn. Hoe kom je er vanuit het westen? Alleen door de zone van de Sovjet-Unie.'},
  {id: 'ko-blokkade', deel: 'berlijn', short: 'De blokkade', title: 'Een stad van eten voorzien door de lucht', state: brug(450, 'c54'),
    text: 'In juni 1948 voerden de westelijke zones nieuw geld in: de D-mark. Stalin was het daar niet mee eens. Hij liet alle wegen, spoorlijnen en kanalen naar West-Berlijn afsluiten. Dat was de <strong>blokkade van Berlijn</strong>. Twee miljoen mensen dreigden zonder eten en kolen te zitten. Amerika en Groot-Brittannië brachten alles met vliegtuigen: de <strong>luchtbrug</strong>. In mei 1949 stopte Stalin de blokkade.',
    look: 'Speel het beeld af. Vliegtuigen komen binnen via Hamburg en Frankfurt en gaan terug via Hannover.'},
  {id: 'ko-tweeduitslanden', deel: 'berlijn', short: 'BRD en DDR', title: 'Duitsland wordt twee landen', state: kaart(1949, {licht: ['brd', 'ddr'], labels: ['brd', 'ddr'], berlijn: true}),
    text: 'In 1949 ontstonden twee Duitslanden. In het westen de <strong>BRD</strong>: een democratie, met hulp van Amerika. In het oosten de <strong>DDR</strong>: een communistisch land, onder invloed van de Sovjet-Unie. West-Berlijn hoorde bij het Westen, maar lag midden in de DDR.',
    look: 'De twee Duitslanden hebben een gele kleur. Het blauwe punt is West-Berlijn.'},
  {id: 'ko-muur', deel: 'berlijn', short: 'De Muur', title: 'Waarom kwam er een muur?', state: {beeld: 'muur'},
    text: 'Tussen 1949 en 1961 vluchtten bijna drie miljoen mensen uit de DDR. Zij wilden vrijheid of een beter leven. Velen gingen via Berlijn, want daar kon je makkelijk naar het westen. De DDR verloor artsen, leraren en vakmensen. In de nacht van 12 op 13 augustus 1961 sloot de DDR de grens. Eerst met prikkeldraad, later met een muur.',
    look: 'Speel het beeld af. Welke hindernissen moest een vluchteling voorbij?'},
  {id: 'ko-leven', deel: 'berlijn', short: 'Leven met de Muur', title: 'Een stad met een grens', state: foto('muur-slachtoffers'),
    text: 'De Muur stond er 28 jaar. Families en vrienden zagen elkaar vaak jarenlang niet. Grenssoldaten mochten schieten op vluchtelingen. Zeker 140 mensen kwamen bij de Muur om het leven. De Muur werd het bekendste teken van de Koude Oorlog.',
    look: 'De foto is uit 1968. Het bord staat aan de westkant. Voor wie is de tekst bedoeld, denk je?'},

  /* ---------- Kernwapens en Cuba ---------- */
  {id: 'ko-afschrikking', deel: 'gevaar', short: 'Wapenwedloop', title: 'Steeds meer kernwapens', state: {beeld: 'wapens', cuba: true},
    text: 'Amerika had in 1945 als eerste een <strong>kernwapen</strong>. In 1949 had de Sovjet-Unie er ook een. Daarna wilden beide landen er steeds meer hebben dan de ander. Dat heet een <strong>wapenwedloop</strong>. Beide landen konden elkaar vernietigen. Wie begon, ging er zelf ook aan. Daardoor durfde niemand te beginnen: <strong>afschrikking</strong>.',
    look: 'Speel het beeld af. Wie heeft er eerst de meeste kernwapens? En wie na 1980?'},
  {id: 'ko-cuba-raketten', deel: 'gevaar', short: 'Raketten op Cuba', title: 'Raketten vlak bij Amerika', state: {beeld: 'raketten', raket: 'r12'},
    text: 'Cuba werd na 1959 communistisch, met Fidel Castro als leider. Amerika wilde hem weg hebben. Castro vroeg hulp aan de Sovjet-Unie. De leider daar was toen <strong>Chroesjtsjov</strong>. Hij liet in 1962 in het geheim kernraketten naar Cuba brengen. Die konden Washington in ongeveer een kwartier bereiken.',
    look: 'Een kruisje betekent: deze stad ligt binnen bereik. Amerika had zelf ook raketten bij de Sovjet-Unie staan, in Turkije.'},
  {id: 'ko-cuba-blokkade', deel: 'gevaar', short: 'Dertien dagen', title: 'De wereld houdt de adem in', state: {beeld: 'dagen'},
    text: 'Amerika ontdekte de raketten op foto’s uit een spionagevliegtuig. President <strong>Kennedy</strong> kon Cuba bombarderen, maar dat kon een kernoorlog worden. Hij koos voor een <strong>zeeblokkade</strong>: Amerikaanse schepen hielden schepen met wapens tegen. Dit is de <strong>Cubacrisis</strong>.',
    look: 'Speel het beeld af en volg de datum linksboven. Op welke dag keren de oranje schepen om?'},
  {id: 'ko-cuba-oplossing', deel: 'gevaar', short: 'De oplossing', title: 'Allebei iets toegeven', state: {beeld: 'raketten', raket: 'jupiter'},
    text: 'Op 28 oktober 1962 kwam er een afspraak. Chroesjtsjov haalde de raketten weg. Kennedy beloofde Cuba niet aan te vallen. In het geheim beloofde hij ook dat de Amerikaanse raketten uit Turkije zouden verdwijnen. Daarna kwam er een directe verbinding tussen Moskou en Washington, om zo’n crisis te voorkomen.',
    look: 'Dit is het bereik van de Amerikaanse raketten in Turkije. Lijkt dit op de situatie bij Cuba?'},

  /* ---------- Opstand ---------- */
  {id: 'ko-hongarije-protest', deel: 'opstand', min: 'kader', short: 'Hongarije: protest', title: 'Hongaren willen vrijheid', state: foto('hongarije-betoging'),
    text: 'Stalin stierf in 1953. Mensen in het Oostblok hoopten op meer vrijheid. Op 23 oktober 1956 gingen in Boedapest duizenden mensen de straat op. Zij wilden vrije verkiezingen. En het leger van de Sovjet-Unie moest weg. Dit is de <strong>Hongaarse opstand</strong>.',
    look: 'Dit is een echte foto van die dag. Hoe zie je dat het om veel mensen gaat?'},
  {id: 'ko-hongarije-tanks', deel: 'opstand', min: 'kader', short: 'Hongarije: tanks', title: 'Tanks in Boedapest', state: foto('hongarije-tanks'),
    text: 'De nieuwe Hongaarse leider Imre Nagy wilde uit het Warschaupact stappen. Dat ging Chroesjtsjov te ver. Op 4 november 1956 reden tanks van de Sovjet-Unie Boedapest binnen. Ongeveer 2.500 Hongaren kwamen om. Zo’n 200.000 mensen vluchtten, ook naar Nederland.',
    look: 'De tanks rijden door een gewone winkelstraat.'},
  {id: 'ko-hongarije-westen', deel: 'opstand', min: 'kader', short: 'Waarom geen hulp?', title: 'Het Westen kijkt toe', state: kaart(1956, {gordijn: true, licht: ['hu'], labels: ['hu'], pijlen: [[[31, 50], [22.3, 47.6]]], titel: 'Hongarije in 1956', uitleg: 'Hongarije ligt achter het IJzeren Gordijn. De pijl laat zien waar de tanks vandaan kwamen.'}),
    text: 'De Hongaren vroegen het Westen om hulp. Die kwam niet. Hongarije hoorde bij de invloedssfeer van de Sovjet-Unie. Een aanval van de NAVO kon een kernoorlog worden. De opstand liet twee dingen zien. Moskou liet geen satellietstaat gaan. En het Westen greep daar niet in.',
    look: 'Aan welke kant van het IJzeren Gordijn ligt Hongarije?'},
  {id: 'ko-praag', deel: 'opstand', min: 'gt', short: 'Praagse Lente', title: 'De Praagse Lente', state: kaart(1968, {licht: ['cs'], labels: ['cs'], pijlen: [[[18, 53], [16.8, 50.4]], [[30, 50.5], [22, 49]], [[20, 46.8], [18.6, 48.2]]], titel: 'Tsjechoslowakije in 1968', uitleg: 'Legers van de Sovjet-Unie, Polen, Hongarije en Bulgarije vallen binnen. De pijlen zijn een schema.'}),
    text: 'In 1968 wilde Dubček, de leider van Tsjechoslowakije, communisme met meer vrijheid. Kranten mochten weer kritiek geven. Deze maanden heten de <strong>Praagse Lente</strong>. Moskou was bang dat andere landen het ook zouden willen. In de nacht van 20 op 21 augustus 1968 vielen legers van het Warschaupact binnen. De hervormingen werden teruggedraaid.',
    look: 'Speel het beeld af. De legers komen van meer kanten. Vergelijk dat met Hongarije in 1956.'},

  /* ---------- VN ---------- */
  {id: 'ko-vn', deel: 'vn', short: 'De VN', title: 'Landen praten met elkaar', state: raad({}, 10, {leeg: true}),
    text: n => 'In 1945 richtten 51 landen de <strong>Verenigde Naties (VN)</strong> op. Zij wilden een nieuwe wereldoorlog voorkomen. In de VN praten landen over ruzies en maken ze afspraken. Het belangrijkste onderdeel voor de vrede is de <strong>Veiligheidsraad</strong>. Die kan straffen opleggen of soldaten sturen.' + (n === 'basis' ? '' : ' In de raad zitten vijftien landen. Vijf zijn er altijd bij: Amerika, de Sovjet-Unie (nu Rusland), Groot-Brittannië, Frankrijk en China.'),
    look: 'De grote stoelen zijn voor de vijf vaste leden. De andere tien landen wisselen om de twee jaar.'},
  {id: 'ko-veto', deel: 'vn', short: 'Het veto', title: 'Eén land kan alles tegenhouden', state: raad({su: 'tegen'}, 8),
    text: n => 'De vijf vaste leden hebben een <strong>vetorecht</strong>. Stemt één van hen tegen, dan gaat een plan niet door. In de Koude Oorlog hielden Amerika en de Sovjet-Unie zo elkaars plannen tegen. Daardoor kon de Veiligheidsraad vaak weinig doen.' + (n === 'basis' ? '' : ' Zo hield de Sovjet-Unie in 1956 een plan over Hongarije tegen.'),
    look: 'Tel de stemmen voor. Het zijn er genoeg. Toch gaat het plan niet door. Bij wie staat het kruisje?'},

  /* ---------- Einde ---------- */
  {id: 'ko-gorbatsjov', deel: 'einde', short: 'Gorbatsjov', title: 'Een nieuwe leider in Moskou', state: kaart(1985, {gordijn: true, titel: 'Europa in 1985', uitleg: 'De twee blokken bestaan nog. Maar het gaat slecht met de Sovjet-Unie.'}),
    text: n => 'In 1985 werd <strong>Gorbatsjov</strong> leider van de Sovjet-Unie. Het ging slecht met het land. De winkels waren vaak leeg en de wapens kostten te veel geld. Gorbatsjov wilde meer vrijheid en een betere economie.' + (n === 'basis' ? '' : ' Zijn plannen kregen twee namen. <strong>Glasnost</strong> betekent openheid: mensen mochten problemen noemen. <strong>Perestrojka</strong> betekent hervorming: bedrijven kregen meer vrijheid.') + ' Hij besloot ook dat satellietstaten voortaan zelf mochten kiezen.',
    look: 'Zo zag Europa eruit toen Gorbatsjov begon. Onthoud deze kaart voor straks.'},
  {id: 'ko-inf', deel: 'einde', short: 'Minder wapens', title: 'Praten in plaats van dreigen', state: foto('inf-verdrag'),
    text: 'Gorbatsjov wilde minder geld uitgeven aan wapens. Hij praatte met de Amerikaanse president <strong>Reagan</strong>. In 1987 tekenden zij een verdrag. Alle kernraketten op land voor de middellange afstand gingen weg. Voor het eerst verdween een hele soort kernwapens.',
    look: 'Gorbatsjov zit links, Reagan rechts. Beiden zetten hun handtekening.'},
  {id: 'ko-1989', deel: 'einde', short: '1989', title: 'Het ene land na het andere', state: kaart(1989, {namen: false, titel: 'Oost-Europa in 1989', uitleg: 'In één jaar verliezen communistische leiders in zes landen hun macht.', data: [['Polen', [26, 55], 'juni', 'pl'], ['Hongarije', [4, 44.6], 'september', 'hu'], ['DDR', [4, 55.6], 'november', 'ddr'], ['Bulgarije', [35, 41.4], 'november', 'bg'], ['Tsjechoslowakije', [-1, 49.4], 'november', 'cs'], ['Roemenië', [37, 46.6], 'december', 'ro']]}),
    text: 'In 1989 kwamen in veel satellietstaten mensen in opstand. Gorbatsjov stuurde nu géén tanks. In Polen kwamen er in juni verkiezingen. Hongarije opende in september de grens met Oostenrijk. Duizenden mensen uit de DDR reisden zo naar het westen. In Roemenië vielen doden, in de andere landen verliep het bijna zonder geweld.',
    look: 'Speel het beeld af en volg de maanden.'},
  {id: 'ko-muurval', deel: 'einde', short: 'De Muur valt', title: 'De Muur gaat open', state: foto('potsdamer-platz'),
    text: 'In de DDR liepen elke week meer mensen mee in betogingen. Op 9 november 1989 zei een woordvoerder op televisie dat reizen naar het westen mocht. “Vanaf wanneer?” vroeg een journalist. “Meteen”, was zijn antwoord. Dat was een vergissing. Duizenden mensen gingen naar de Muur. De grenswachten deden de poorten open.',
    look: 'Deze foto is een paar dagen later gemaakt. Mensen staan bij de Muur en niemand schiet.'},
  {id: 'ko-1991', deel: 'einde', short: '1990 en 1991', title: 'De kaart van Europa verandert', state: kaart(1991, {labels: ['brd', 'su-ru', 'su-ua', 'su-by', 'su-lt', 'su-lv', 'su-ee']}),
    text: 'Op 3 oktober 1990 werden de DDR en de BRD weer één Duitsland. In 1991 stopte het Warschaupact. In december van dat jaar viel de Sovjet-Unie uiteen in vijftien landen, zoals Rusland, Oekraïne en Litouwen. Daarmee was de Koude Oorlog voorbij.',
    look: 'Vergelijk met de kaart van 1985. Welke grens is weg? Welke grenzen zijn nieuw?'}
];

/* ---------- Oefenen ---------- */
const a = (tekst, mis) => [tekst, mis];
const kies = (prompt, answers, hint, why, meer = {}) => ({kind: 'keuze', prompt, answers, correct: 0, hint, why, ...meer});
const wijs = (prompt, doelen, hint, why, mis) => ({kind: 'klik', prompt, targets: doelen, correct: doelen[0].id, hint, why, mis});
const op = (prompt, items, hint, why, mis = 'Kijk nog eens naar de jaartallen of naar oorzaak en gevolg.') => ({kind: 'volgorde', prompt, items, ends: 'Bovenaan staat wat het eerst gebeurde.', hint, why, mis});
const reken = (prompt, answer, unit, hint, why, typical = [], tol = 0) => ({kind: 'getal', prompt, answer, unit, hint, why, typical, tol});
const doel = (id, name, at) => ({id, name, at});
const v = (title, setup, state, steps, meer = {}) => ({title, setup, state, steps: [].concat(steps), blind: state.beeld !== 'foto', ...meer});

const POLEN = doel('pl', 'Polen', [19.3, 52]), FRANKRIJK = doel('fr', 'Frankrijk', [2.5, 47]), BRD = doel('brd', 'West-Duitsland', [9, 50.5]), DDR = doel('ddr', 'Oost-Duitsland', [12.4, 51.6]), JOEGO = doel('yu', 'Joegoslavië', [18.5, 44.2]),
  HONG = doel('hu', 'Hongarije', [19.3, 47]), ITALIE = doel('it', 'Italië', [12.5, 43]), TSJECH = doel('cs', 'Tsjechoslowakije', [17, 49.4]), OOSTENRIJK = doel('at', 'Oostenrijk', [14, 47.4]), SPANJE = doel('es', 'Spanje', [-4, 40]), OEKR = doel('ua', 'Oekraïne', [32, 49]);
const zonderNaam = doelen => doelen.map(({name, ...rest}) => rest);
const kaal = jaar => kaart(jaar, {namen: false, toonJaar: true});

const blokken = [
  v('Wie hoort waarbij?', 'Je ziet Europa in 1955. Blauw is de NAVO. Oranje met strepen is het Warschaupact.', kaal(1955),
    wijs('Wijs een satellietstaat van de Sovjet-Unie aan.', [POLEN, FRANKRIJK, JOEGO], 'Zoek een letter in het gebied met strepen.', 'Polen was een satellietstaat. De regering daar deed wat Moskou wilde.', {fr: 'Frankrijk hoorde bij het Westen en was lid van de NAVO.', yu: 'Joegoslavië was wel communistisch, maar volgde Moskou niet. Kijk naar de kleur.'})),
  v('Wat is het IJzeren Gordijn?', 'Kijk naar de zwarte lijn op de kaart.', kaart(1947, {gordijn: true, namen: false}),
    kies('Wat laat de zwarte lijn zien?', [a('De grens tussen het communistische oosten en het westen'), a('Een lange muur van ijzer', 'Het was geen echt gordijn van ijzer. Het is beeldspraak voor een gesloten grens.'), a('De grens van Duitsland', 'De lijn loopt veel verder door, tot aan de Adriatische Zee.')], 'Welke landen liggen rechts van de lijn? Wat hebben die gemeen?', 'De grens tussen oost en west ging dicht. Mensen konden er niet zomaar overheen.')),
  v('Amerika of Sovjet-Unie?', 'Je leest twee uitspraken. Bij welk land passen ze?', {beeld: 'tijdbalk', leeg: true}, [
    kies('“De fabriek is van de staat. De staat bepaalt wat we maken.”', [a('Sovjet-Unie'), a('Amerika', 'In Amerika zijn fabrieken meestal van ondernemers. Dat heet kapitalisme.')], 'Bij welk idee is de staat de baas over bedrijven?', 'Dit past bij het communisme.', {hulp: true}),
    kies('“Bij de verkiezingen kun je kiezen uit meer partijen.”', [a('Amerika'), a('Sovjet-Unie', 'In de Sovjet-Unie had één partij alle macht.')], 'In een democratie kun je echt kiezen.', 'Vrije verkiezingen horen bij een democratie.')]),
  v('Waarom gaf Amerika geld?', 'Amerika hielp West-Europa met het Marshallplan. Dat was niet alleen uit vriendelijkheid.', kaart(1948, {namen: false}),
    kies('Wat was een belangrijk eigen doel van Amerika?', [a('Voorkomen dat mensen in West-Europa voor het communisme kozen'), a('West-Europa veroveren', 'Amerika wilde invloed en handel. Het veroverde de landen niet.'), a('De Sovjet-Unie helpen met opbouwen', 'De Sovjet-Unie en de satellietstaten deden juist niet mee.')], 'Waar kiezen mensen misschien voor als ze arm en ontevreden zijn?', 'Met welvaart was het communisme minder aantrekkelijk. En een rijk Europa kon Amerikaanse spullen kopen.')),
  v('Eén voor allen', 'Een NAVO-land wordt aangevallen.', kaart(1955, {namen: false}),
    kies('Wat hebben de NAVO-landen afgesproken?', [a('Een aanval op één lid is een aanval op alle leden'), a('Elk land lost zijn eigen oorlog op', 'Dan is een bondgenootschap niet nodig. De leden helpen elkaar juist.'), a('Eerst vraagt het land toestemming aan Moskou', 'Moskou was de leider van het andere bondgenootschap: het Warschaupact.')], 'Waarom sluit je een bondgenootschap?', 'Door deze belofte durft een ander land minder snel aan te vallen.')),
  v('Eerst en daarna', 'Zo raakte Europa verdeeld.', {beeld: 'tijdbalk', leeg: true},
    op('Zet de gebeurtenissen op volgorde.', ['Einde van de Tweede Wereldoorlog', 'Oprichting van de NAVO', 'Oprichting van het Warschaupact'], 'Het Warschaupact was een reactie. Waarop?', 'Oorlog voorbij in 1945, NAVO in 1949, Warschaupact in 1955.')),
  v('Niet bij een blok', 'Je ziet Europa in 1955. Niet elk land koos een kant.', kaal(1955),
    wijs('Wijs een land aan dat niet bij de NAVO en niet bij het Warschaupact hoorde.', [OOSTENRIJK, ITALIE, TSJECH], 'Zoek een land zonder blauw en zonder strepen.', 'Oostenrijk werd in 1955 neutraal: het koos geen kant.', {it: 'Italië is blauw. Het was vanaf 1949 lid van de NAVO.', cs: 'Tsjechoslowakije heeft strepen. Het hoorde bij het Warschaupact.'})),
  v('Containment', 'Amerika had een plan voor zijn buitenlandse politiek.', kaart(1949, {namen: false}),
    kies('Wat betekent containmentpolitiek?', [a('Voorkomen dat het communisme zich verder verspreidt'), a('Het communisme uit Rusland verjagen', 'Amerika viel de Sovjet-Unie niet aan. Het wilde verdere uitbreiding tegenhouden.'), a('Goederen vervoeren in containers', 'Het woord lijkt erop, maar het Engelse “to contain” betekent hier: binnen de grenzen houden.')], 'Het Engelse “to contain” betekent: binnenhouden.', 'Het Marshallplan en de NAVO pasten bij deze politiek.'), {min: 'kader'})
];

const nodigC47 = luchtbrug(1, 'c47').nodig;
const berlijn = [
  v('Waar lag Berlijn?', 'Duitsland was na de oorlog verdeeld in zones.', {beeld: 'zones'},
    kies('Waarom kon Stalin West-Berlijn zo makkelijk afsluiten?', [a('Berlijn lag midden in de zone van de Sovjet-Unie'), a('Berlijn lag aan de grens met Polen', 'De plaats van Berlijn telt wel, maar kijk welke zone er helemaal omheen ligt.'), a('West-Berlijn hoorde bij de Sovjet-Unie', 'West-Berlijn werd juist bestuurd door Amerika, Groot-Brittannië en Frankrijk.')], 'Volg een weg van het westen naar Berlijn. Door welke zone rijd je?', 'Alle wegen naar Berlijn liepen door de zone van de Sovjet-Unie.')),
  v('Genoeg voor de stad?', `West-Berlijn had elke dag ongeveer ${NODIG.toLocaleString('nl-NL')} ton nodig. Een C-54 kon ongeveer 10 ton meenemen.`, brug(300, 'c54', {verberg: true}), [
    reken('Hoeveel ton brengen 300 vluchten per dag?', 3000, 'ton', 'Elke vlucht brengt 10 ton. Hoeveel is 300 keer 10?', '300 × 10 = 3.000 ton.', [[30, 'Je hebt gedeeld door 10. Elke vlucht brengt 10 ton, dus je moet keer doen.']]),
    kies('Is dat genoeg?', [a('Nee, er is nog 1.500 ton te weinig'), a('Ja, het is genoeg', 'Vergelijk 3.000 ton met de 4.500 ton die nodig is.')], 'Vergelijk met de streeplijn: 4.500 ton.', '4.500 − 3.000 = 1.500 ton te weinig. Er moesten dus meer vluchten komen.')]),
  v('Kleine vliegtuigen', `In het begin vloog Amerika met de kleine C-47. Die nam ongeveer 2,5 ton mee. Er was ${NODIG.toLocaleString('nl-NL')} ton per dag nodig.`, brug(600, 'c47', {verberg: true}),
    reken('Hoeveel vluchten met een C-47 heb je per dag nodig?', nodigC47, 'vluchten', 'Hoe vaak past 2,5 in 4.500?', `4.500 : 2,5 = ${nodigC47.toLocaleString('nl-NL')} vluchten. Daarom kwamen er snel grotere vliegtuigen.`, [[11250, 'Je hebt keer gedaan. Je zoekt hoe vaak 2,5 ton in 4.500 ton past, dus je moet delen.'], [450, 'Dit klopt voor een vliegtuig van 10 ton. De C-47 neemt maar 2,5 ton mee.']])),
  v('BRD of DDR?', 'In 1949 ontstonden twee Duitslanden.', kaal(1949),
    wijs('Wijs de DDR aan.', [DDR, BRD, OOSTENRIJK], 'De DDR hoorde bij het oosten. Zoek de oranje kleur.', 'De DDR was Oost-Duitsland, onder invloed van de Sovjet-Unie.', {brd: 'Dit is de BRD: West-Duitsland.', at: 'Dit is Oostenrijk. Dat was een ander land.'})),
  v('Waarom een muur?', 'In 1961 bouwde de DDR een muur door Berlijn.', foto('muur-reichstag'),
    kies('Wat was de belangrijkste reden?', [a('Mensen uit de DDR vluchtten naar het westen'), a('Mensen uit West-Berlijn wilden naar de DDR', 'Het was precies andersom: bijna drie miljoen mensen verlieten de DDR.'), a('Een aanval van de NAVO tegenhouden', 'Dat zei de regering van de DDR wel. Maar de hindernissen stonden aan de kant van het oosten, tegen vluchtelingen.')], 'Aan welke kant stonden het hek, de wachttorens en het zand?', 'De Muur moest de eigen inwoners binnenhouden.')),
  v('Blokkade, luchtbrug of Muur?', 'Drie dingen in Berlijn worden vaak door elkaar gehaald.', {beeld: 'zones'},
    op('Zet ze op volgorde.', ['De Sovjet-Unie sluit de wegen naar West-Berlijn af', 'Vliegtuigen brengen eten en kolen', 'De DDR ontstaat', 'De DDR bouwt de Muur'], 'De luchtbrug was een antwoord op de blokkade. De Muur kwam pas veel later.', 'Blokkade en luchtbrug in 1948, de DDR in oktober 1949, de Muur in 1961.')),
  v('Een lange tijd', 'De Muur werd gebouwd in 1961. In 1989 ging hij open.', foto('muur-brandenburger-tor'),
    reken('Hoeveel jaar stond de Muur er?', 28, 'jaar', 'Tel van 1961 naar 1989.', '1989 − 1961 = 28 jaar. Wie bij de bouw 10 was, was bij de val 38.', [[38, 'Je hebt 10 jaar te veel. Tel eerst van 1961 naar 1981: dat is 20 jaar.']]))
];

const gevaar = [
  v('Waarom geen oorlog?', 'Beide supermachten hadden duizenden kernwapens. Toch gebruikten ze die niet tegen elkaar.', {beeld: 'wapens'},
    kies('Hoe heet dat, en waarom werkte het?', [a('Afschrikking: wie begint, wordt zelf ook vernietigd'), a('Wapenwedloop: wie de meeste wapens heeft, wint', 'De wapenwedloop is het steeds meer maken van wapens. De vraag gaat over het niet gebruiken ervan.'), a('Bondgenootschap: ze waren vrienden', 'Ze waren juist tegenstanders.')], 'Wat gebeurt er met een land dat als eerste schiet?', 'De angst voor een tegenaanval hield beide landen tegen.')),
  v('Voorspel de wapenwedloop', 'Je ziet het aantal kernwapens tot 1965. Amerika heeft er veel meer.', {beeld: 'wapens', tot: 1965},
    {kind: 'voorspel', prompt: 'Wat gebeurt er daarna, denk je?', answers: [a('De Sovjet-Unie haalt Amerika in'), a('Amerika blijft altijd voor'), a('Beide landen stoppen in 1965')], correct: 0, run: {label: 'Laat de jaren lopen', frames: [1965, 1967, 1969, 1971, 1973, 1975, 1977, 1979, 1981, 1983, 1985, 1987, 1989, 1991].map(tot => ({beeld: 'wapens', tot}))}, result: 'De Sovjet-Unie haalde Amerika aan het eind van de jaren zeventig in. Na 1986 werden het er bij beide minder.'}),
  v('Binnen bereik', 'De raketten op Cuba kwamen ongeveer 2.000 km ver. De streeplijn laat dat zien.', {beeld: 'raketten', raket: 'r12', verberg: true},
    kies('Welke stad ligt buiten bereik?', [a('Los Angeles'), a('Washington', 'Washington ligt net binnen de streeplijn. Daarom schrok de regering zo.'), a('Miami', 'Miami ligt juist heel dicht bij Cuba.')], 'Zoek de stad buiten de cirkel.', 'Los Angeles ligt ongeveer 3.600 km van Cuba.')),
  v('Wat koos Kennedy?', 'Kennedy zag de foto’s van de raketten. Zijn generaals wilden Cuba bombarderen.', foto('cuba-luchtfoto'),
    kies('Wat deed Kennedy?', [a('Hij hield met schepen de zee rond Cuba in de gaten en liet geen wapens door'), a('Hij bombardeerde Cuba', 'Dat plan was er wel. Kennedy vond het risico op een kernoorlog te groot.'), a('Hij deed niets', 'Hij wilde de raketten echt weg hebben. Hij koos een stap tussen niets doen en aanvallen.')], 'Welke keuze geeft de ander tijd om na te denken?', 'De zeeblokkade was streng, maar nog geen aanval. Zo bleef er tijd om te praten.')),
  v('Wie gaf wat toe?', 'Op 28 oktober 1962 was er een afspraak.', {beeld: 'dagen', dag: 28}, [
    kies('Wat deed Chroesjtsjov?', [a('Hij haalde de raketten weg van Cuba'), a('Hij haalde de raketten weg uit Turkije', 'De raketten in Turkije waren van Amerika.')], 'Van wie waren de raketten op Cuba?', 'De raketten op Cuba gingen terug naar de Sovjet-Unie.', {hulp: true}),
    kies('Wat beloofde Kennedy openlijk?', [a('Amerika valt Cuba niet aan'), a('Amerika stopt met de NAVO', 'De NAVO bleef gewoon bestaan.'), a('Amerika wordt communistisch', 'Dat was nooit aan de orde.')], 'Waar was Castro bang voor?', 'De belofte over de raketten in Turkije bleef lang geheim.')]),
  v('Dertien dagen', 'De Cubacrisis duurde dertien dagen.', {beeld: 'raketten', raket: 'r12', verberg: true},
    op('Zet de gebeurtenissen op volgorde.', ['Een vliegtuig maakt foto’s van raketten', 'Kennedy vertelt het op televisie', 'Schepen van de Sovjet-Unie keren om', 'Chroesjtsjov haalt de raketten weg'], 'Je moet de raketten eerst ontdekken voor je er iets over kunt vertellen.', '14 oktober, 22 oktober, 24 oktober en 28 oktober 1962.')),
  v('Gaat het door?', 'De Veiligheidsraad stemt. Een plan heeft negen stemmen nodig.', raad({su: 'tegen'}, 9, {verberg: true}),
    kies('Dertien landen zijn voor. De Sovjet-Unie is tegen. Eén land stemt niet mee. Gaat het plan door?', [a('Nee, want een vast lid stemt tegen'), a('Ja, want dertien is meer dan negen', 'Er zijn genoeg stemmen. Maar er is nog een regel, voor de vijf vaste leden.'), a('Nee, want alle landen moeten voor zijn', 'Dat hoeft niet. Negen stemmen zijn genoeg, als geen vast lid tegen is.')], 'Wat is een veto?', 'Dit is het vetorecht. Zo hielden de supermachten elkaars plannen tegen.')),
  v('Waarvoor is de VN?', 'In 1945 werden de Verenigde Naties opgericht.', raad({}, 10, {leeg: true}),
    kies('Wat is het belangrijkste doel van de VN?', [a('Vrede en veiligheid in de wereld bewaren'), a('West-Europa verdedigen tegen de Sovjet-Unie', 'Dat was het doel van de NAVO. De Sovjet-Unie was zelf lid van de VN.'), a('Het communisme verspreiden', 'In de VN zitten landen met heel verschillende ideeën.')], 'De VN kwam er vlak na de Tweede Wereldoorlog.', 'Bijna alle landen ter wereld zijn nu lid van de VN.'))
];

const opstanden = [
  v('Wat wilden de Hongaren?', 'Boedapest, 23 oktober 1956.', foto('hongarije-betoging'),
    kies('Wat eisten de betogers?', [a('Vrije verkiezingen en het vertrek van het leger van de Sovjet-Unie'), a('Meer tanks uit Moskou', 'De betogers wilden het leger van de Sovjet-Unie juist weg hebben.'), a('Aansluiten bij de DDR', 'De DDR was zelf een satellietstaat. De Hongaren wilden meer vrijheid.')], 'Hongarije was een satellietstaat. Wat miste je daar?', 'De Hongaren wilden zelf over hun land beslissen.')),
  v('Een beeld van Stalin', 'Betogers trokken in Boedapest een groot beeld van Stalin om. Alleen de laarzen bleven staan.', foto('stalin-voetstuk', {zonder: true}),
    kies('Waarom juist dit beeld?', [a('Stalin stond voor de macht van de Sovjet-Unie over Hongarije'), a('Stalin was de koning van Hongarije', 'Stalin was de leider van de Sovjet-Unie, tot 1953.'), a('Het beeld stond in de weg', 'Mensen kozen dit beeld bewust. Denk aan waar Stalin voor stond.')], 'Van welk land was Stalin de leider?', 'Een standbeeld omtrekken is een teken: deze macht willen we niet meer.')),
  v('De grens die te ver ging', 'De Hongaarse leider Nagy beloofde meer vrijheid. Toen deed hij nog iets.', kaart(1956, {namen: false, licht: ['hu']}),
    kies('Wat ging Chroesjtsjov te ver?', [a('Hongarije wilde uit het Warschaupact stappen'), a('Hongarije wilde lid worden van de VN', 'Hongarije was al lid van de VN, sinds 1955.'), a('Hongarije wilde de DDR aanvallen', 'Dat speelde niet. Het ging om de band met Moskou.')], 'Wat gebeurt er met het blok als één land weggaat?', 'Als één land kon vertrekken, zouden er misschien meer volgen.')),
  v('Vlucht uit Hongarije', 'Zo’n 200.000 mensen vluchtten uit Hongarije. Bijna iedereen ging eerst naar één buurland.', kaal(1956),
    wijs('Wijs het buurland aan waar ze veilig waren.', [OOSTENRIJK, TSJECH, JOEGO], 'Zoek een buurland dat niet communistisch was.', 'Oostenrijk was neutraal en lag aan de westkant van het IJzeren Gordijn. Een kleiner deel vluchtte via Joegoslavië.', {cs: 'Tsjechoslowakije hoorde ook bij het Warschaupact.', yu: 'Een kleiner deel ging hierheen. Maar Joegoslavië was zelf ook communistisch. Bijna iedereen koos het neutrale buurland.'})),
  v('Waarom kwam er geen hulp?', 'De Hongaren riepen het Westen om hulp. Die kwam niet.', kaart(1956, {namen: false, gordijn: true, licht: ['hu']}),
    kies('Wat was de belangrijkste reden?', [a('Ingrijpen kon een kernoorlog met de Sovjet-Unie worden'), a('Het Westen wist niets van de opstand', 'Kranten en radio berichtten er elke dag over.'), a('Hongarije was lid van de NAVO', 'Hongarije hoorde bij het Warschaupact.')], 'Denk aan kernwapens en aan invloedssferen.', 'Hongarije lag in de invloedssfeer van Moskou. Het Westen durfde daar niet in te grijpen.')),
  v('Van hoop naar tanks', 'Zo verliep de Hongaarse opstand.', foto('hongarije-tank-kapot'),
    op('Zet de gebeurtenissen op volgorde.', ['Stalin sterft', 'Betogingen in Boedapest', 'Nagy wil uit het Warschaupact', 'Tanks van de Sovjet-Unie slaan de opstand neer'], 'De dood van Stalin gaf mensen hoop op meer vrijheid.', '1953, 23 oktober 1956, 1 november 1956 en 4 november 1956.')),
  v('Een woord voor Hongarije', 'Hongarije had een eigen regering en een eigen vlag. Toch besliste Moskou.', kaart(1955, {namen: false, licht: ['hu']}),
    kies('Hoe heet zo’n land?', [a('Satellietstaat'), a('Bezettingszone', 'Een bezettingszone wordt direct bestuurd door een ander land, zoals Duitsland vlak na 1945.'), a('Supermacht', 'Een supermacht is juist het land dat de baas is over anderen.')], 'Een satelliet draait om iets groters heen.', 'Een satellietstaat lijkt zelfstandig, maar volgt een machtig land.')),
  v('Praag, 1968', 'In Tsjechoslowakije probeerde Dubček iets nieuws.', kaart(1968, {namen: false, licht: ['cs']}),
    kies('Wat wilde Dubček?', [a('Communisme met meer vrijheid'), a('Lid worden van de NAVO', 'Dubček zei juist dat zijn land in het Warschaupact zou blijven.'), a('Terug naar de tijd van Stalin', 'Hij wilde juist minder censuur en minder angst.')], 'Kranten mochten weer kritiek geven.', 'Zijn plan heette “socialisme met een menselijk gezicht”.'), {min: 'gt'}),
  v('Hongarije en Praag vergelijken', 'In 1956 en in 1968 reden er tanks een satellietstaat binnen.', kaart(1968, {namen: false, licht: ['hu', 'cs']}),
    kies('Wat was in 1968 anders dan in 1956?', [a('Ook andere landen van het Warschaupact stuurden soldaten'), a('Het Westen stuurde soldaten om te helpen', 'Ook in 1968 greep het Westen niet in.'), a('De hervormingen gingen gewoon door', 'Ook in 1968 werden de hervormingen teruggedraaid.')], 'Kijk in de uitleg waar de pijlen vandaan komen.', 'In 1968 kwamen er ook soldaten uit Polen, Hongarije en Bulgarije.'), {min: 'gt'})
];

const bronnen = [
  v('Een bord bij de Muur', 'Je ziet een foto uit West-Berlijn, 1968. Op het bord staat: “Slachtoffers van de Muur, 63 doden”.', foto('muur-slachtoffers', {zonder: true}),
    kies('Wie heeft dit bord waarschijnlijk neergezet?', [a('Mensen in West-Berlijn die de Muur veroordelen'), a('De regering van de DDR', 'De DDR sprak niet openlijk over doden bij de Muur.'), a('Soldaten van de Sovjet-Unie', 'Het bord staat in het westen en geeft kritiek op de Muur.')], 'Wie wil dat iedereen weet hoeveel doden er zijn?', 'Vraag bij elke bron: wie maakte dit, en met welk doel?')),
  v('Churchill over Europa', 'Churchill hield in maart 1946 een toespraak in Amerika.', kaart(1947, {gordijn: true, namen: false}),
    kies('Wat bedoelde Churchill?', [a('Europa is in tweeën verdeeld'), a('Er hangt een echt gordijn door Europa', 'Het is beeldspraak. Er was een gesloten grens, geen gordijn.'), a('De oorlog tegen Duitsland is nog bezig', 'Die oorlog was in 1945 voorbij.')], 'Wat doet een gordijn met wat erachter ligt?', 'Je kon niet meer goed zien wat er achter de grens gebeurde, en mensen konden er niet door.'),
    {source: {text: 'Van de Oostzee tot de Adriatische Zee is er een ijzeren gordijn over Europa neergedaald.', cite: 'Winston Churchill, toespraak in Fulton, 5 maart 1946 (vertaald en ingekort)', quote: {lang: 'en', text: 'an iron curtain has descended across the Continent', cite: 'Uit de oorspronkelijke Engelse tekst'}}}),
  v('Foto als bewijs', 'Deze foto is van 14 oktober 1962. Hij is gemaakt vanuit een spionagevliegtuig.', foto('cuba-luchtfoto', {zonder: true}),
    kies('Waarom zijn er woorden op de foto gezet?', [a('Zodat iedereen kan zien wat er staat'), a('Omdat de Cubanen dat vroegen', 'De Cubanen wilden dit juist geheim houden.'), a('Omdat de foto nep is', 'De foto is echt. De woorden zijn er later op gezet als uitleg.')], 'Zou je zonder de woorden zien dat dit raketwagens zijn?', 'Uitleg bij een foto helpt. Maar vraag je ook af wie die uitleg gaf: hier was dat Amerika.')),
  v('Twee kanten van de Muur', 'De DDR noemde de Muur de “antifascistische beschermingsmuur”. In het westen zei men “muur van de schande”.', foto('muur-brandenburger-tor'),
    kies('Waarom koos de DDR dit woord?', [a('Om te laten lijken dat de Muur de inwoners beschermde'), a('Omdat de Muur fascisten tegenhield die wilden aanvallen', 'Dat is wat de DDR wilde dat mensen geloofden. De hindernissen waren tegen vluchtelingen.'), a('Omdat het woord korter was', 'Kijk naar het woord “bescherming”. Welk gevoel geeft dat?')], 'Welk gevoel krijg je bij het woord bescherming?', 'Zo’n gekleurd woord heet propaganda: informatie die je mening wil sturen.')),
  v('Agenten bij de Muur', 'Berlijn, 14 november 1989. Agenten uit de DDR staan bij een nieuwe opening.', foto('muurdoorgang', {zonder: true}),
    kies('Wat zie je op deze foto dat een jaar eerder niet kon?', [a('Mensen lopen gewoon van oost naar west'), a('Er staan agenten bij de Muur', 'Die stonden er al sinds 1961. Kijk naar wat ze nu níet doen.'), a('Er staat een muur', 'De Muur stond er al. Let op de mensen.')], 'Wat deden grenswachten vóór 9 november 1989 met mensen die wilden oversteken?', 'De agenten kijken alleen toe. Dat was een paar dagen eerder nog ondenkbaar.')),
  v('Wat weet je niet?', 'Je ziet een foto van tanks in Boedapest, 1956.', foto('hongarije-tanks', {zonder: true}),
    kies('Welke vraag kun je met alleen deze foto níet beantwoorden?', [a('Hoeveel mensen er die dag omkwamen'), a('Of er tanks in de stad waren', 'Die zie je wel op de foto.'), a('Of de tanks in een straat met huizen reden', 'Dat kun je op de foto zien.')], 'Wat staat er niet op de foto?', 'Een foto laat één moment en één plek zien. Voor aantallen heb je andere bronnen nodig.')),
  v('Een grafiek lezen', 'De grafiek toont het aantal kernwapens van Amerika en de Sovjet-Unie.', {beeld: 'wapens'},
    kies('Welke zin klopt met de grafiek?', [a('Rond 1965 had Amerika er veel meer dan de Sovjet-Unie'), a('De Sovjet-Unie had er altijd meer', 'Kijk naar de linkerkant van de grafiek. Welke lijn ligt daar boven?'), a('Na 1986 kwamen er steeds meer bij', 'Kijk naar de rechterkant. Gaan de lijnen omhoog of omlaag?')], 'Zoek 1965 op de onderste lijn en ga recht omhoog.', 'De getallen zijn schattingen, want beide landen hielden ze geheim.'))
];

const einde = [
  v('Waarom nu wel?', 'In 1956 stuurde Moskou tanks. In 1989 niet.', kaart(1989, {namen: false}),
    kies('Wat was er veranderd?', [a('Gorbatsjov liet de satellietstaten zelf kiezen'), a('De Sovjet-Unie had geen leger meer', 'Het leger was er nog. De leider wilde het niet meer gebruiken.'), a('De NAVO had Moskou veroverd', 'Dat is nooit gebeurd.')], 'Wie was sinds 1985 de leider van de Sovjet-Unie?', 'Zonder steun uit Moskou konden de communistische leiders niet blijven.')),
  v('De laatste jaren', 'In een paar jaar was de Koude Oorlog voorbij.', {beeld: 'tijdbalk', leeg: true},
    op('Zet de gebeurtenissen op volgorde.', ['Gorbatsjov wordt leider van de Sovjet-Unie', 'De Berlijnse Muur gaat open', 'Duitsland wordt weer één land', 'De Sovjet-Unie valt uiteen'], 'Duitsland kon pas één worden toen de Muur open was.', '1985, 1989, 1990 en 1991.')),
  v('Een gat in de Muur', 'Berlijn, november 1989.', foto('muuropening'),
    kies('Waarom is de val van de Muur zo belangrijk?', [a('De Muur was het teken van het verdeelde Europa'), a('Toen begon de Koude Oorlog', 'De Koude Oorlog was toen bijna voorbij.'), a('Toen werd Duitsland verdeeld', 'Het was andersom: een jaar later werd Duitsland weer één land.')], 'Waar stond de Muur voor?', 'Met de Muur viel ook de grens tussen oost en west.')),
  v('Een nieuw land?', 'Je ziet Europa eind 1991.', kaart(1991, {namen: false}),
    wijs('Wijs een land aan dat vóór 1991 bij de Sovjet-Unie hoorde.', [OEKR, POLEN, SPANJE], 'Zoek een land in de lichtoranje kleur.', 'Oekraïne werd in 1991 een zelfstandig land, net als veertien andere.', {pl: 'Polen was een satellietstaat, maar geen deel van de Sovjet-Unie.', es: 'Spanje hoorde nooit bij het oosten.'})),
  v('Handtekeningen', 'Washington, 8 december 1987. Twee leiders tekenen een verdrag.', foto('inf-verdrag', {zonder: true}),
    kies('Waar ging het verdrag over?', [a('Een hele soort kernraketten verdween'), a('Duitsland werd verdeeld', 'Dat gebeurde al in 1949.'), a('Het Warschaupact werd opgericht', 'Dat was in 1955.')], 'Reagan en Gorbatsjov wilden de wapenwedloop afremmen.', 'Gorbatsjov en Reagan maakten zo een begin met minder kernwapens.')),
  v('Wat verdween er?', 'Vergelijk Europa in 1985 en in 1991. Gebruik de knop om te wisselen.', kaart(1985, {namen: false}),
    kies('Welk land staat niet meer op de kaart van 1991?', [a('De DDR'), a('Polen', 'Polen staat er nog. Het hoort alleen niet meer bij een blok.'), a('Italië', 'Italië staat er nog en is nog steeds lid van de NAVO.')], 'Kijk naar het midden van Europa. Welke twee landen zijn samengegaan?', 'De DDR en de BRD zijn sinds 3 oktober 1990 één Duitsland.'), {alternate: {label: 'Laat 1991 zien', state: kaart(1991, {namen: false})}}),
  v('Openheid en hervorming', 'Gorbatsjov gebruikte twee Russische woorden voor zijn plannen.', kaart(1985, {namen: false}),
    kies('In de krant mocht je opeens schrijven over lege winkels. Bij welk woord past dat?', [a('Glasnost (openheid)'), a('Perestrojka (hervorming)', 'Perestrojka ging over de economie: bedrijven kregen meer vrijheid.'), a('Containment', 'Dat was de politiek van Amerika.')], 'Welk woord betekent openheid?', 'Glasnost ging over openheid, perestrojka over een andere economie.'), {min: 'kader'})
];

export const levels = [
  {id: 'blokken', title: 'Twee blokken', text: 'Supermachten, satellietstaten, NAVO en Warschaupact.', tasks: blokken},
  {id: 'berlijn', title: 'Berlijn', text: 'Blokkade, luchtbrug, BRD, DDR en de Muur.', tasks: berlijn},
  {id: 'gevaar', title: 'Kernwapens, Cuba en de VN', text: 'Afschrikking, de Cubacrisis en het veto.', tasks: gevaar},
  {id: 'opstand', title: 'Opstand in het Oostblok', text: 'Mensen in satellietstaten willen vrijheid.', tasks: opstanden, min: 'kader'},
  {id: 'einde', title: 'Het einde van de Koude Oorlog', text: 'Gorbatsjov, de val van de Muur en een nieuwe kaart.', tasks: einde},
  {id: 'bronnen', title: 'Bronnen bekijken', text: 'Foto’s, een toespraak en een grafiek: wat zeggen ze wel en niet?', tasks: bronnen}
];
