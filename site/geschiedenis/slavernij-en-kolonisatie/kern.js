/* Slavernij en kolonisatie – feiten en opgaven. Geen DOM; getest in bronnen/tests/geschiedenis-slavernij.test.mjs.
   Bronnen staan in index.html onder 'Voor de docent'. Toon: feiten, echte mensen, geen rollenspel en geen rekenen met mensen als lading. */
import {kies, hussel, getal} from '../../gedeeld/vraagbouw.js';
import {uitRijen, v} from '../labbouw.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {kloptStap} from '../../gedeeld/vraagbouw.js';
export const komma = x => String(x);
export const NIVEAUS = [
  {id: 'vmbo', naam: 'vmbo'},
  {id: 'hv', naam: 'havo/vwo', extra: 'verschillende standpunten uit de tijd zelf, het cultuurstelsel en hoe betrouwbaar een bron is'}
];
export const vanaf = (niv, min) => NIVEAUS.findIndex(n => n.id === niv) >= NIVEAUS.findIndex(n => n.id === min);
export const duizend = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '.');

/* ---------- koloniën en handelsposten: van en tot; tot null = hoort nog bij het Koninkrijk ---------- */
export const KOL = [
  {id: 'nn', naam: 'Nieuw-Nederland', streek: 'de oostkust van Noord-Amerika', l: -74, b: 41, van: 1624, tot: 1664, tekst: 'Aan de oostkust van Amerika stichtte de WIC Nieuw-Amsterdam. Hier woonden al inheemse volken, zoals de Lenape. In 1664 namen de Engelsen de kolonie over. De stad heet nu New York.'},
  {id: 'car', naam: 'Caribische eilanden', streek: 'eilanden in de Caribische Zee', l: -67, b: 14.5, van: 1634, tot: null, tekst: 'In 1634 veroverde de WIC Curaçao. Later hoorden er zes eilanden bij Nederland. Curaçao werd een plek waar kooplieden tot slaaf gemaakte mensen doorverkochten. De eilanden horen nog steeds bij het Koninkrijk.'},
  {id: 'bra', naam: 'Nederlands-Brazilië', streek: 'de oostpunt van Zuid-Amerika', l: -36, b: -8, van: 1630, tot: 1654, tekst: 'De WIC veroverde hier suikerplantages op de Portugezen. Om die te laten draaien, ging de WIC meedoen aan de slavenhandel. In 1654 kregen de Portugezen het gebied terug.'},
  {id: 'sur', naam: 'Suriname', streek: 'de noordkust van Zuid-Amerika', l: -56, b: 4, van: 1667, tot: 1975, tekst: 'In 1667 kreeg de Republiek Suriname in handen. Er kwamen honderden plantages met suiker, koffie en katoen. Tot slaaf gemaakte mensen deden het werk. Sinds 25 november 1975 is Suriname onafhankelijk.'},
  {id: 'elm', naam: 'Elmina', streek: 'de kust van West-Afrika', l: -1.3, b: 6, van: 1637, tot: 1872, tekst: 'Elmina was een fort aan de kust van West-Afrika, in het huidige Ghana. De WIC hield er gevangenen vast tot een schip hen naar Amerika bracht. Het fort staat er nog. Mensen bezoeken het om te herdenken.'},
  {id: 'kaap', naam: 'Kaapkolonie', streek: 'de zuidpunt van Afrika', l: 18.4, b: -34, van: 1652, tot: 1806, tekst: 'Hier haalden VOC-schepen vers water en eten. Er kwamen steeds meer boeren uit Europa. Zij verdreven de Khoikhoi van hun land. De VOC bracht tot slaaf gemaakte mensen uit Azië en Afrika hierheen.'},
  {id: 'cey', naam: 'Ceylon', streek: 'een eiland bij India', l: 80.5, b: 7.5, van: 1658, tot: 1796, tekst: 'Op Ceylon, nu Sri Lanka, wilde de VOC de handel in kaneel. In 1658 verjoeg zij de laatste Portugezen. In het binnenland bleef een eigen koning de baas. In 1796 namen de Britten het eiland over.'},
  {id: 'jav', naam: 'Java', streek: 'een groot eiland in Zuidoost-Azië', l: 108, b: -7.5, van: 1619, tot: 1949, tekst: 'In 1619 veroverde de VOC Jayakarta en bouwde daar Batavia. Dat is nu Jakarta. Vanaf ongeveer 1800 was de Nederlandse staat er de baas. In 1945 riep Indonesië de onafhankelijkheid uit. Nederland erkende die in 1949, na een oorlog.'},
  {id: 'ban', naam: 'Banda', streek: 'kleine eilanden in het oosten van Indonesië', l: 130, b: -4.5, van: 1621, tot: 1949, tekst: 'Alleen hier groeide nootmuskaat. In 1621 veroverde de VOC de eilanden met veel geweld. Van de ongeveer 15.000 bewoners bleven er zo’n 1.000 over. De VOC liet daarna tot slaaf gemaakte mensen op de plantages werken.'},
  {id: 'des', naam: 'Deshima', streek: 'een eilandje bij Japan', l: 130, b: 33, van: 1641, tot: 1859, post: true, tekst: 'Dit was géén kolonie maar een handelspost. Japan was hier de baas. De Nederlanders mochten alleen op dit eilandje wonen en moesten zich aan de Japanse regels houden.'}
];
export const actief = (k, j) => j >= k.van && (k.tot === null || j < k.tot);

/* ---------- aantallen: mensen die aan boord werden gedwongen, per 25 jaar [begin, alle landen, Nederlandse schepen] – SlaveVoyages, schattingen ---------- */
export const AANTAL = [[1501, 13363, 0], [1526, 50762, 0], [1551, 61007, 0], [1576, 152373, 1365], [1601, 352844, 1829], [1626, 315050, 31729], [1651, 488065, 100526], [1676, 719675, 85847], [1701, 1088909, 73816], [1726, 1471725, 83095], [1751, 1925315, 132330], [1776, 2008670, 40773], [1801, 1876992, 2669], [1826, 1770978, 357], [1851, 225609, 0]];
export const TOTAAL = [12521337, 554336];
export const rond = x => x < 1000 ? 'minder dan duizend' : x < 1e6 ? `${Math.round(x / 1000)} duizend` : `${(x / 1e6).toFixed(1).replace('.', ',')} miljoen`;

/* ---------- wanneer werd de slavernij afgeschaft? ---------- */
export const AFSCHAF = [
  ['Haïti', 1793, 'In 1791 kwamen tot slaaf gemaakte mensen in opstand. Twee jaar later moest Frankrijk hier de slavernij afschaffen. In 1804 werd Haïti een vrij land.'],
  ['Britse koloniën', 1834, 'De wet kwam in 1833 en ging in 1834 in. De slavenhandel was al sinds 1807 verboden. Ook hier moesten de meeste mensen eerst nog een paar jaar verplicht doorwerken.'],
  ['Franse koloniën', 1848, 'Napoleon had de slavernij in 1802 weer toegestaan. Pas in 1848 schafte Frankrijk haar voorgoed af.'],
  ['Deense koloniën', 1848, 'Op Saint Croix kwam een grote groep mensen in opstand. Zij wilden niet nog jaren wachten. De gouverneur gaf hun de vrijheid.'],
  ['Nederlands-Indië', 1860, 'De wet gold voor gebieden waar Nederland echt de baas was. Op andere eilanden bestond slavernij nog langer.'],
  ['Suriname en Cariben', 1863, 'Op 1 juli 1863 kwamen ongeveer 45.000 mensen vrij. Nederland was later dan de meeste buurlanden.'],
  ['Verenigde Staten', 1865, 'De slavernij verdween na een burgeroorlog tussen het noorden en het zuiden.'],
  ['Puerto Rico', 1873, 'Dit was een Spaanse kolonie. Ook hier moesten vrijgemaakte mensen eerst nog drie jaar doorwerken.'],
  ['Cuba', 1886, 'Ook Cuba was een Spaanse kolonie. Hier werkten nog heel lang tot slaaf gemaakte mensen op suikerplantages.'],
  ['Brazilië', 1888, 'Brazilië schafte de slavernij als laatste land in Amerika af. Nergens waren zoveel Afrikanen naartoe gebracht.']
].map(([naam, jaar, tekst]) => ({naam, jaar, tekst}));

/* ---------- tijdbalk om te leggen ---------- */
export const KAART = [
  [1621, 'VOC verovert Banda', 'De VOC wilde alle nootmuskaat voor zichzelf.'], [1667, 'Suriname wordt Nederlands', 'De Republiek kreeg Suriname na een oorlog met Engeland.'],
  [1760, 'Vrede met de Okanisi', 'De kolonie moest de vrijheid van deze marrons erkennen.'], [1795, 'Opstand van Tula', 'Op Curaçao eisten ongeveer 2.000 mensen hun vrijheid.'],
  [1814, 'Slavenhandel verboden', 'Mensen verkopen naar Amerika mocht niet meer. De slavernij zelf bleef.'], [1863, 'Afschaffing in Suriname', 'Op 1 juli 1863 kwamen ook de mensen op de Caribische eilanden vrij.'],
  [1873, 'Einde van het toezicht', 'Na tien jaar staatstoezicht konden mensen in Suriname pas echt weg van de plantages.'], [1949, 'Indonesië erkend', 'Nederland erkende de onafhankelijkheid, vier jaar nadat die was uitgeroepen.'],
  [1975, 'Suriname onafhankelijk', 'Op 25 november 1975 werd Suriname een eigen land.'], [2023, 'Excuses van de koning', 'Op 1 juli 2023 bood koning Willem-Alexander excuses aan voor het slavernijverleden.']
].map(([jaar, naam, tekst], i) => ({n: i + 1, jaar, naam, tekst}));

/* ---------- mensen: vorm = opstand, vluchten, dagelijks of woorden ---------- */
export const VORM = {opstand: 'opstand', vluchten: 'vluchten', dagelijks: 'verzet van elke dag', woorden: 'woorden'};
export const MENS = [
  {id: 'surapati', naam: 'Surapati', waar: 'Java', wanneer: '1684', vorm: 'vluchten', tekst: 'Hij kwam van Bali en werd als slaaf verkocht in Batavia. In 1684 vocht hij zich vrij. Later was hij zelf vorst in het oosten van Java. Indonesië eert hem als nationale held.'},
  {id: 'mingo', naam: 'Mingo', waar: 'Suriname', wanneer: '1707', vorm: 'dagelijks', tekst: 'Een directeur beval hem zijn hoed af te zetten. Mingo weigerde. Hij zei dat het pad van iedereen was. Dat was gevaarlijk: op zulk verzet stond zware straf.'},
  {id: 'wally', naam: 'Wally', waar: 'Suriname', wanneer: '1707', vorm: 'opstand', tekst: 'Op plantage Palmeneribo pakte de directeur de vrije zaterdag af. Wally en zijn broers leidden het verzet. Zij vluchtten, werden gevangen en kregen de doodstraf. In het verslag van het proces staan hun eigen woorden nog.'},
  {id: 'sapali', naam: 'Ma Sapali', waar: 'Suriname', wanneer: '18e eeuw', vorm: 'vluchten', tekst: 'De Okanisi vertellen dat zij rijst in haar haar verstopte toen ze vluchtte. Zo konden de marrons in het bos eten verbouwen. Biologen vonden dat hun rijst echt familie is van rijst uit Afrika.'},
  {id: 'boni', naam: 'Boni', waar: 'Suriname', wanneer: 'rond 1770', vorm: 'opstand', tekst: 'Boni leidde een grote groep marrons. Vanuit het moeras vielen zij plantages aan en bevrijdden zij mensen. Het leger vocht jaren tegen hem. Zijn nakomelingen zijn de Aluku.'},
  {id: 'tula', naam: 'Tula', waar: 'Curaçao', wanneer: '1795', vorm: 'opstand', tekst: 'Hij begon met een groep van ongeveer vijftig mensen. Het werden er zo’n 2.000. Tula wist dat Haïti al vrij was en eiste hetzelfde. Hij kreeg de doodstraf. In 2023 gaf de Nederlandse regering hem eerherstel.'},
  {id: 'toussaint', naam: 'Toussaint', waar: 'Haïti', wanneer: '1791', vorm: 'opstand', tekst: 'Toussaint Louverture was zelf in slavernij geboren. Hij werd generaal in de grootste geslaagde opstand van tot slaaf gemaakte mensen. In 1804 was Haïti een vrij land.'},
  {id: 'dekom', naam: 'Anton de Kom', waar: 'Suriname en Den Haag', wanneer: '1934', vorm: 'woorden', tekst: 'Zijn vader was nog in slavernij geboren. De Kom schreef het boek ‘Wij slaven van Suriname’. Dat was de geschiedenis door de ogen van de mensen zelf. In de Tweede Wereldoorlog zat hij in het verzet. Hij stierf in 1945 in een kamp.'}
];

/* ---------- plantage: [naam, wat het was, hoe mensen zich hier verzetten] ---------- */
export const PLANT = {
  huis: ['Het huis van de directeur', 'De directeur leidde de plantage. De eigenaar woonde vaak in Nederland. Jonas Witsen, de eigenaar van Palmeneribo, bleef in Amsterdam en is er nooit geweest.', 'De directeur had de boot van Mingo stukgeslagen. De volgende ochtend stonden de mensen hier voor de deur. Zij eisten een vergoeding. Later zeiden zij dat zij deze directeur niet meer wilden.'],
  veld: ['De suikerrietvelden', 'Hier plantten, wiedden en kapten mensen suikerriet, in de hitte en onder dwang. Een opzichter keek toe en strafte. Niemand kreeg loon.', 'Mensen werkten expres langzaam of deden alsof ze ziek waren. Zo hielden zij iets van hun leven in eigen hand.'],
  molen: ['De suikermolen', 'Zware rollen persten het sap uit het riet. Bij eb en vloed draaide het water uit de kreek het waterrad. In de oogsttijd ging het werk ook ’s nachts door. Er gebeurden veel ongelukken.', 'Ging de molen kapot, dan stond de hele plantage stil. Soms gebeurde dat met opzet.'],
  kook: ['Het kookhuis', 'Hier kookten mensen het sap in grote ketels tot suiker. Het was gloeiend heet en gevaarlijk werk. Je moest er veel van weten. Zonder hun kennis was er geen suiker.', 'De eigenaar kon niet zonder mensen met deze kennis. Dat gaf hun soms een beetje ruimte om iets te eisen.'],
  dorp: ['De huizen van de bewoners', 'Hier woonden de tot slaaf gemaakte mensen, op Palmeneribo 156. Families leefden hier samen. Maar een eigenaar kon iemand altijd verkopen.', '’s Avonds vertelden mensen elkaar verhalen over de spin Anansi. Zij maakten muziek en vierden hun geloof. Zo bleef hun cultuur bestaan, ook als het verboden was.'],
  kost: ['De kostgrondjes', 'Op kleine stukjes grond verbouwden mensen hun eigen eten. Dat deden zij op hun vrije dag, na een week zwaar werk. Zij hielden ook kippen en varkens.', 'Dit was een plek voor henzelf. Soms verkochten zij wat eten. Toen de directeur de vrije dag en de dieren afpakte, kwamen zij in opstand.'],
  rivier: ['De rivier', 'Er waren bijna geen wegen. Alles ging over het water. Boten brachten vaten suiker naar Paramaribo. Vandaar voeren schepen naar Amsterdam.', 'Met een korjaal, een smalle boot, konden mensen ’s nachts wegvaren. Zij bezochten familie op een andere plantage of vluchtten.'],
  bos: ['Het bos', 'Achter de plantage begon het regenwoud. Hier woonden inheemse volken. Voor de eigenaar was het bos een gevaar: hij had er geen macht.', 'Duizenden mensen vluchtten het bos in. Zij heten marrons. Zij bouwden dorpen en dwongen de kolonie tot vrede.']
};

/* ---------- wat slavernij iemand afpakte ---------- */
export const WOORD = [['loon', 'Wie tot slaaf gemaakt was, kreeg geen loon. Alles wat hij of zij maakte, was van de eigenaar.'], ['zelf kiezen', 'Mensen mochten niet weg en konden hun werk niet weigeren. Op vluchten stond zware straf.'], ['een veilige familie', 'Een eigenaar kon een vader, moeder of kind verkopen. Ook hun kinderen werden zijn bezit.'], ['hun eigen naam', 'Eigenaren gaven mensen vaak een andere naam. Onder elkaar gebruikten mensen hun eigen namen toch.']];

/* ---------- driehoek van routes ---------- */
export const ROUTE = [
  {id: 'r1', naam: 'Naar West-Afrika', tekst: 'Schepen uit Zeeland en Holland brachten stoffen, ijzer, drank en wapens. Daarmee betaalden kooplieden Afrikaanse handelaren en vorsten voor gevangenen.'},
  {id: 'r2', naam: 'Over de oceaan', tekst: 'Kooplieden dwongen mensen aan boord. De reis duurde weken tot maanden. Er was veel te weinig ruimte, water en frisse lucht. Van alle mensen haalde ongeveer één op de zeven de overkant niet.'},
  {id: 'r3', naam: 'Terug naar Europa', tekst: 'Terug gingen suiker, koffie, tabak en katoen mee. Ook gewone mensen in Europa kochten dat.'},
  {id: 'r4', naam: 'Slavernij in Azië', tekst: 'Ook in het gebied van de VOC werden mensen verkocht: uit India, van Bali en Sulawesi en van Madagaskar. Onderzoekers schatten hun aantal op 660.000 tot ruim 1,1 miljoen.'}
];

/* ---------- echte bronnen met plekken om aan te klikken: x en y als deel van het beeld ---------- */
export const BRON = {
  valkenburg: {naam: 'Schilderij: ‘Plantage in Suriname’', vraag: 'Zie je hier slavernij?', punten: [
    [.77, .55, 'Het huis', 'Heel klein, achter de struiken, staat het huis van de plantage. De schilder zet het bijna uit beeld.'],
    [.55, .78, 'Mensen', 'Dit zijn inheemse mensen, waarschijnlijk Lokono. De tot slaaf gemaakte mensen op de plantage zie je nergens.'],
    [.33, .95, 'De maker', 'Hier staat: Valkenburg, 1707. Dirk Valkenburg werkte op de plantage als boekhouder en schilder. In dat jaar kwamen de mensen er in opstand. Daar laat hij niets van zien.'],
    [.9, .8, 'De opdracht', 'De eigenaar, Jonas Witsen, betaalde voor dit schilderij. Hij was nooit in Suriname. Hij kreeg een mooi en rustig landschap voor aan de muur.']]},
  cnoll: {naam: 'Schilderij: een rijke familie in Batavia', vraag: 'Wie staat vooraan en wie in de schaduw?', punten: [
    [.63, .46, 'De koopman', 'Pieter Cnoll was een hoge koopman van de VOC. Hij betaalde de schilder. Zijn kleren laten zien hoe rijk hij was.'],
    [.735, .55, 'Zijn vrouw', 'Cornelia van Nijenrode had een Japanse moeder en een Nederlandse vader. In de koloniën leefden mensen uit allerlei landen samen, maar niet als gelijken.'],
    [.84, .47, 'In de schaduw', 'Rechts staan twee tot slaaf gemaakte bedienden. De man is waarschijnlijk Surapati. Hij ontsnapte in 1684 en werd later zelf vorst.'],
    [.95, .62, 'Geen naam', 'Van deze vrouw weten we de naam niet. De namen van de rijke familie zijn wel bewaard. Ook dat vertelt iets over macht.']]},
  dansfeest: {naam: 'Kijkkast: een feest op de plantage, 1830', vraag: 'Klopt dit beeld van een vrolijk feest?', punten: [
    [.5, .83, 'Het feest', 'Een du was een feest met dans, zang en toneel. Mensen maakten grappen over wat er op de plantage gebeurde. Het feest was voor hen heel belangrijk.'],
    [.24, .87, 'De muziek', 'Trommels en liederen kwamen uit Afrika en veranderden in Suriname. Zo ontstond een nieuwe cultuur, die er nu nog is.'],
    [.82, .85, 'Het rode pak', 'Kleren laten zien welke rol iemand speelt. Mensen kozen hun eigen feestkleren. In het gewone leven had de eigenaar veel te zeggen.'],
    [.5, .45, 'Wat zie je niet?', 'De maker, Gerrit Schouten, maakte kijkkasten voor mensen die ze konden betalen. Dwang en straf laat hij niet zien. Een feest was er maar een paar keer per jaar.']]},
  wissel: {naam: 'Betaling na de afschaffing, 1865', vraag: 'Wie kreeg hier geld, en waarvoor?', punten: [
    [.13, .1, 'Waarvoor?', 'Hier staat: ‘opheffing der slavernij, dienstjaar 1863’. Dit papier hoort dus bij de afschaffing.'],
    [.74, .18, 'Het bedrag', 'Er staat ƒ 1366,66. De ƒ betekent gulden. Dat was toen heel veel geld.'],
    [.42, .37, 'Voor wie?', 'Het geld ging naar een eigenaar. In Suriname kreeg een eigenaar 300 gulden voor elke persoon die vrijkwam. De vrijgemaakte mensen zelf kregen niets.'],
    [.61, .77, 'Betaald', 'Het stempel ‘Betaald’ laat zien dat de staat echt heeft betaald. In totaal kostte dat bijna 12 miljoen gulden.']]}
};

/* ---------- sporen in Nederland van nu ---------- */
export const SPOOR = {
  gracht: ['Een grachtenhuis', 'Sommige bewoners verdienden geld aan plantages of aan de slavenhandel. Een deel van dat geld zit nog in mooie huizen en verzamelingen.'],
  straat: ['Een straatnaam', 'Veel straten heten naar bestuurders van de VOC of WIC, zoals Coen. Daar is discussie over. Er zijn nu ook pleinen en straten naar verzetsmensen genoemd, zoals het Anton de Komplein in Amsterdam.'],
  naam: ['Een naambordje', 'In 1863 kregen vrijgemaakte mensen een achternaam. Die leek soms op de naam van een eigenaar of plantage. Zo werd Wilkens omgedraaid tot Kenswil, en De Vries werd Vriesde. Hun nakomelingen dragen die namen nog.'],
  eten: ['Een eethuisje', 'Roti, bami en pom kwamen via Suriname en Indonesië naar Nederland. Achter dat eten zitten verhalen van mensen die moesten of wilden verhuizen.'],
  monument: ['Een monument', 'In het Oosterpark in Amsterdam staat sinds 2002 het nationale monument over het slavernijverleden. Elk jaar komen mensen er samen om te herdenken.'],
  keti: ['Keti Koti', 'Op 1 juli vieren en herdenken mensen de afschaffing. Keti Koti is Surinaams voor ‘verbroken ketenen’.'],
  museum: ['Een museum', 'Musea vertellen nu vaker wie de mensen op de achtergrond van een schilderij waren. In 2021 had het Rijksmuseum een grote tentoonstelling over slavernij.']
};

/* ---------- opgaven ---------- */
const H = {min: 'hv'}, kol = (jaar, x = {}) => ({scene: 'kolonie', jaar, ...x}), plant = (x = {}) => ({scene: 'plantage', ...x}), bron = f => ({scene: 'bron', f}), mens = id => ({scene: 'mensen', kies: id}), foto = f => ({scene: 'foto', f}), sch = jaar => ({scene: 'afschaf', jaar}), aan = (i, nl) => ({scene: 'aantal', i, nl}), route = kies => ({scene: 'route', kies}), spoor = kies => ({scene: 'sporen', kies});
const sorteer = (vraag, bakken, items, hint) => ({soort: 'sorteer', vraag, bakken, items, hint, toon: {}});
const klik = (vraag, goed, namen, hint, toon = {}) => ({soort: 'klik', vraag, goed, namen, hint, toon: {kies: goed, ...toon}});

/* kaart: klik de kolonie aan */
const NAMEN = Object.fromEntries(KOL.map(k => [k.id, `${k.naam}, ${k.streek}`]));
const KAARTVRAAG = [
  ['nn', 1650, 'Waar lag Nieuw-Amsterdam, het latere New York?', 'Zoek de oostkust van Noord-Amerika.'], ['sur', 1750, 'Waar lagen honderden Nederlandse plantages met suiker en koffie?', 'Dit land ligt aan de noordkust van Zuid-Amerika.'],
  ['ban', 1650, 'Op welke eilanden groeide als enige plek nootmuskaat?', 'Kijk helemaal in het oosten van Indonesië.'], ['elm', 1700, 'Waar hield de WIC gevangenen vast in een fort, voor de reis naar Amerika?', 'Het fort lag aan de kust van West-Afrika.'],
  ['car', 1795, 'Waar begon Tula zijn opstand?', 'Tula leefde op Curaçao, in de Caribische Zee.'], ['jav', 1700, 'Waar bouwde de VOC de stad Batavia?', 'Batavia heet nu Jakarta. Dat ligt in Indonesië.'],
  ['kaap', 1700, 'Waar haalden VOC-schepen onderweg vers water en eten?', 'Dat was halverwege: de zuidpunt van Afrika.'], ['bra', 1640, 'Waar veroverde de WIC suikerplantages op de Portugezen?', 'Zoek de oostpunt van Zuid-Amerika.'],
  ['des', 1700, 'Waar was niet Nederland maar het land zelf de baas?', 'Hier mochten Nederlanders alleen op een klein eilandje wonen.'], ['cey', 1700, 'Waar wilde de VOC de handel in kaneel?', 'Dit eiland ligt vlak bij India.']
];
function vraagKaart(niv, r) {
  const [id, jaar, vraag, hint] = kies(KAARTVRAAG, r), k = KOL.find(q => q.id === id);
  return {tag: 'kaart', prompt: vraag, beeld: kol(jaar, {kaal: true}), samen: k.tekst, stappen: [klik('Klik de goede punt aan.', id, NAMEN, hint, {kaal: false})]};
}
/* plantage: klik de plek aan */
const PNAAM = Object.fromEntries(Object.entries(PLANT).map(([k, q]) => [k, q[0]]));
const PLANTVRAAG = [
  ['huis', 'Vanaf welke plek werd de plantage geleid?', 'De directeur woonde in het grootste huis.'], ['veld', 'Waar groeide het suikerriet?', 'Suikerriet groeit op grote velden in rijen.'], ['molen', 'Waar werd het sap uit het riet geperst?', 'Er zit een waterrad aan.'],
  ['kook', 'Waar werd van sap suiker gemaakt?', 'Daar brandde altijd vuur. Zoek de rook.'], ['kost', 'Waar verbouwden mensen hun eigen eten?', 'Zoek de kleine stukjes grond.'], ['rivier', 'Langs welke weg ging de suiker naar Paramaribo?', 'Er waren bijna geen wegen over land.'],
  ['bos', 'Waar bouwden marrons hun dorpen?', 'Zij kozen een plek waar soldaten de weg niet wisten.'], ['dorp', 'Waar vertelden mensen ’s avonds verhalen over Anansi?', 'Dat deden zij waar zij woonden.']
];
function vraagPlantage(niv, r) {
  const [id, vraag, hint] = kies(PLANTVRAAG, r);
  return {tag: 'plantage', prompt: vraag, beeld: plant(), samen: PLANT[id][1], stappen: [klik('Klik de goede plek aan.', id, PNAAM, hint)]};
}
/* sorteren */
export const SORT = [
  {vraag: 'Welke vorm van verzet is dit?', bakken: ['opstand', 'vluchten', 'verzet van elke dag'], hint: 'Bij een opstand strijdt een groep openlijk. Verzet van elke dag gebeurt vaak stil.', beeld: plant(), samen: 'Verzet had veel vormen. Ook langzaam werken of je eigen verhalen vertellen was verzet.',
    items: [['met honderden mensen de vrijheid opeisen', 0], ['wapens pakken en de plantage bezetten', 0], ['’s nachts wegvaren in een korjaal', 1], ['een dorp bouwen diep in het bos', 1], ['expres langzaam werken', 2], ['verboden liederen en verhalen doorgeven', 2], ['je hoed niet afzetten voor de directeur', 2]]},
  {vraag: 'Wat hoort bij wie?', bakken: ['VOC', 'WIC', 'allebei'], hint: 'De VOC voer naar Azië, de WIC naar Afrika en Amerika.', beeld: kol(1670), samen: 'De VOC had haar gebied in Azië, de WIC rond de Atlantische Oceaan. In beide gebieden bestond slavernij.',
    items: [['Batavia en Banda', 0], ['nootmuskaat en kaneel', 0], ['Elmina en Curaçao', 1], ['Nieuw-Nederland', 1], ['handel in tot slaaf gemaakte mensen', 2], ['geweld om handel te krijgen', 2]]},
  {vraag: 'Wanneer was dit in Suriname?', bakken: ['vóór 1863', 'van 1863 tot 1873', 'na 1873'], hint: '1863 is de afschaffing. Daarna kwamen tien jaar staatstoezicht.', beeld: sch(1863), samen: 'Slavernij, staatstoezicht en contractarbeid volgden op elkaar.',
    items: [['mensen zijn volgens de wet bezit', 0], ['marrons sluiten vrede met de kolonie', 0], ['vrij, maar verplicht een contract op een plantage', 1], ['tien jaar staatstoezicht', 1], ['arbeiders uit India en Java komen met een contract', 2], ['Suriname wordt onafhankelijk', 2]]},
  {vraag: 'Is het een oorzaak, een gevolg of verzet?', bakken: ['oorzaak van de slavenhandel', 'verzet ertegen', 'gevolg tot nu'], hint: 'Een oorzaak komt ervoor. Een gevolg komt erna.', beeld: route(), samen: 'Eigenaren wilden goedkope arbeid. Mensen verzetten zich vanaf het begin. De gevolgen merk je nog.',
    items: [['vraag naar suiker in Europa', 0], ['plantages zoeken arbeiders zonder loon', 0], ['een opstand op een schip', 1], ['vluchten naar het bos', 1], ['families met wortels in drie werelddelen', 2], ['discriminatie en oude vooroordelen', 2]]}
];
function vraagSorteer(niv, r) { const S = kies(SORT, r); let I; do I = hussel(S.items, r).slice(0, 5); while (new Set(I.map(x => x[1])).size < 3); return {tag: 'sorteren', prompt: S.vraag, beeld: S.beeld, samen: S.samen, stappen: [sorteer('Zet elk kaartje in het goede vak.', S.bakken, I, S.hint)]}; }
/* volgorde en rekenen met jaren */
function vraagJaren(niv, r) {
  if (r() < .5) { const s = hussel(KAART, r).slice(0, niv === 'hv' ? 5 : 4).sort((a, b) => a.n - b.n); return {tag: 'volgorde', prompt: 'Zet deze gebeurtenissen in de goede volgorde.', beeld: {scene: 'lijn', toon: [], open: true}, samen: s.map(t => `${t.jaar}: ${t.naam}`).join('. ') + '.', stappen: [{soort: 'volgorde', vraag: 'De oudste gebeurtenis staat bovenaan.', items: s.map(t => t.naam), hint: 'Eerst veroveren en handelen, dan verzet en afschaffing, dan onafhankelijkheid.', boven: 'Bovenaan staat wat het eerst gebeurde.', toon: {toon: s.map(t => t.n)}}]}; }
  const q = kies(REKEN, r); return {tag: 'jaren', prompt: q[0], groot: `${q[1]} → ${q[2]}`, beeld: q[4], samen: q[3], stappen: [getal('Hoeveel jaar is dat?', q[2] - q[1], 'jaar', `Reken uit: ${q[2]} − ${q[1]}.`, {}, [], {tol: 0})]};
}
const REKEN = [
  ['Engeland schafte de slavernij in 1834 af. Nederland deed dat in Suriname in 1863. Hoeveel jaar later was Nederland?', 1834, 1863, 'Nederland was 29 jaar later dan de Britten.', sch(1834)],
  ['De slavenhandel werd in 1814 verboden, de slavernij in Suriname pas in 1863. Hoeveel jaar zat ertussen?', 1814, 1863, 'Nog 49 jaar bleven mensen in Suriname volgens de wet bezit van een ander.', {scene: 'lijn', toon: [5, 6]}],
  ['Vrijgemaakte mensen in Suriname stonden tot 1873 onder staatstoezicht. Hoe lang na de afschaffing in 1863?', 1863, 1873, 'Tien jaar lang moesten zij een contract tekenen op een plantage.', {scene: 'lijn', toon: [6, 7]}],
  ['Suriname was Nederlands van 1667 tot 1975. Hoe lang was dat?', 1667, 1975, 'Suriname was 308 jaar een Nederlands gebied. In 1975 werd het onafhankelijk.', {scene: 'lijn', toon: [2, 9]}],
  ['Tula eiste in 1795 de vrijheid. De slavernij op Curaçao verdween in 1863. Hoeveel jaar later was dat?', 1795, 1863, 'Tula heeft de afschaffing niet meegemaakt. Die kwam pas 68 jaar later.', {scene: 'lijn', toon: [4, 6]}],
  ['Anton de Kom publiceerde zijn boek in 1934. Hoeveel jaar was dat na de afschaffing in 1863?', 1863, 1934, 'Dat was 71 jaar later. Zijn eigen vader was nog in slavernij geboren.', mens('dekom')]
];

export const RIJEN = {
  begrip: [
    v('Wat is een kolonie?', 'een gebied waar een ander land de baas is', ['een groep schepen met soldaten', 'een land zonder inwoners'], 'Denk aan Suriname vóór 1975.', kol(1750), 'In een kolonie beslist een ander land. De bewoners werd meestal niets gevraagd.'),
    v('Waarom zeggen veel mensen ‘tot slaaf gemaakt’ in plaats van ‘slaaf’?', 'Het laat zien dat anderen hen daartoe dwongen.', ['Het woord slaaf is moeilijker te spellen.', 'Zij kozen er zelf voor.'], 'Niemand wordt als slaaf geboren. Iemand maakt een ander onvrij.', {scene: 'woord'}, 'Zo blijft duidelijk dat het om mensen gaat, en dat anderen hen dat aandeden.'),
    v('Wat is slavernij?', 'Een mens is volgens de wet bezit van een ander.', ['Een mens krijgt weinig loon voor zwaar werk.', 'Een mens zit in de gevangenis.'], 'Bij slavernij kon iemand verkocht worden.', {scene: 'woord'}, 'Een tot slaaf gemaakt mens kreeg geen loon, mocht niet weg en kon verkocht worden.'),
    v('Wat zijn marrons?', 'mensen die uit de slavernij vluchtten en eigen dorpen stichtten', ['soldaten van de WIC', 'eigenaren van een plantage in Amsterdam'], 'Zij leefden vrij in het bos van Suriname.', plant({kies: 'bos', lens: 'verzet'}), 'Marrons sloten verdragen met de kolonie. Hun nakomelingen leven nog in Suriname en Nederland.'),
    v('Wat was Elmina?', 'een fort waar de WIC gevangenen vasthield voor de reis over zee', ['een eiland waar nootmuskaat groeide', 'een dorp van marrons in Suriname'], 'Het lag aan de kust van West-Afrika.', foto('elmina'), 'De WIC veroverde Elmina in 1637. Het fort staat in het huidige Ghana en is nu een plek om te herdenken.'),
    v('Wat is een plantage?', 'een groot landbouwbedrijf met één gewas voor de verkoop', ['een klein tuintje voor eigen eten', 'een fort aan de kust'], 'Denk aan suiker, koffie of katoen.', plant({kies: 'veld'}), 'Op een plantage groeit één gewas voor de handel. In de koloniën deden tot slaaf gemaakte mensen het werk.'),
    v('Wat betekent Keti Koti?', 'verbroken ketenen', ['goede reis', 'nieuw land'], 'Het is een feest over vrijheid, op 1 juli.', spoor('keti'), 'Op 1 juli vieren en herdenken mensen de afschaffing van de slavernij in 1863.'),
    v('Wat was het staatstoezicht?', 'Vrijgemaakte mensen moesten tien jaar verplicht blijven werken.', ['De staat gaf iedereen een stuk grond.', 'De staat strafte eigenaren van plantages.'], 'Het duurde in Suriname van 1863 tot 1873.', {scene: 'lijn', toon: [6, 7]}, 'Mensen kregen loon en mochten een plantage kiezen. Maar zij moesten een contract tekenen.'),
    v('Wat waren contractarbeiders in Suriname?', 'arbeiders uit India en Java die voor een aantal jaar tekenden', ['de eigenaren van plantages', 'tot slaaf gemaakte mensen uit Afrika'], 'Zij kwamen na 1873, toen vrijgemaakte mensen konden vertrekken.', {scene: 'lijn', toon: [7]}, 'Zij kwamen vanaf 1873 uit India en vanaf 1890 van Java. Het werk was zwaar en weglopen was strafbaar.'),
    v('Wat was het cultuurstelsel op Java?', 'Boeren moesten gewassen verbouwen voor de Nederlandse staat.', ['Boeren kregen les over kunst en muziek.', 'Boeren mochten zelf kiezen wat zij verkochten.'], 'Cultuur betekent hier: gewassen verbouwen.', foto('suikerfabriek'), 'Van 1830 tot 1870 gebruikten boeren een vijfde van hun grond voor koffie, suiker of indigo. Anders moesten zij 66 dagen werken.', H),
    v('Wat is abolitionisme?', 'de beweging die slavernij wilde afschaffen', ['de handel in suiker en koffie', 'het bestuur van een kolonie'], 'Het Engelse abolish betekent afschaffen.', sch(1834), 'In Engeland tekenden honderdduizenden mensen petities. In Nederland was de beweging veel kleiner.', H)
  ],
  bron: [
    v('Dit schilderij heet ‘Plantage in Suriname’. Wat ontbreekt er?', 'de tot slaaf gemaakte mensen die er werkten', ['de lucht met wolken', 'de palmbomen'], 'Wie deed het werk op een plantage?', bron('valkenburg'), 'De schilder laat een rustig landschap zien. Slavernij zie je niet, terwijl er 156 tot slaaf gemaakte mensen woonden.'),
    v('Wie betaalde voor dit schilderij van de plantage?', 'de eigenaar in Amsterdam', ['de mensen op het veld', 'een marron uit het bos'], 'Kijk wie er graag een mooi beeld wilde.', bron('valkenburg'), 'Jonas Witsen gaf de opdracht. Een opdrachtgever bepaalt mee wat je wel en niet ziet.'),
    v('Waarom staan de twee mensen rechts in de schaduw?', 'De schilder liet zien wie hij belangrijk vond.', ['Het was die dag te donker om te schilderen.', 'Zij wilden niet op het schilderij.'], 'Wie betaalde de schilder?', bron('cnoll'), 'De familie Cnoll staat in het licht. De tot slaaf gemaakte bedienden moesten hun rijkdom laten zien.'),
    v('Van de vrouw rechts kennen we de naam niet. Wat vertelt dat?', 'Haar naam vond men toen niet belangrijk genoeg.', ['Zij had geen naam.', 'Zij woonde niet in Batavia.'], 'De namen van de rijke familie zijn wel opgeschreven.', bron('cnoll'), 'Ook wat er niet in bronnen staat, vertelt iets over macht.'),
    v('Deze kijkkast toont een feest op een plantage. Wat mag je niet concluderen?', 'dat mensen in slavernij een goed leven hadden', ['dat er muziek en dans was', 'dat mensen eigen feestkleren droegen'], 'Een feest was er maar een paar keer per jaar.', bron('dansfeest'), 'De maker koos een vrolijk moment. Over dwang en straf vertelt deze bron niets.'),
    v('Wat bewijst deze bron uit 1865?', 'Eigenaren kregen geld van de staat bij de afschaffing.', ['Vrijgemaakte mensen kregen loon voor vroeger.', 'De slavernij bestond toen nog in Suriname.'], 'Kijk naar het stempel ‘Betaald’ en voor wie het geld was.', bron('wissel'), 'Eigenaren kregen 300 gulden per persoon. De mensen die vrijkwamen, kregen niets.'),
    v('Wat eist Tula volgens deze bron?', 'vrijheid', ['meer suiker', 'een schip naar Afrika'], 'Lees de eerste zin nog eens.', mens('tula'), 'Tula gebruikte ook het geloof van de eigenaren: als iedereen van Adam en Eva afstamt, zijn alle mensen gelijk.', {bron: {tekst: 'Wij zoeken niemand kwaad te doen, maar zoeken onze vrijheid. Is niet iedereen op aarde een afstammeling van Adam en Eva?', van: 'Woorden van Tula, 1795, opgeschreven door pater Jacobus Schinck'}}),
    v('Pater Schinck schreef de woorden van Tula op. Waarom moet je dan toch goed nadenken?', 'Een ander schreef het op, dus er kan iets veranderd zijn.', ['De pater was er niet bij.', 'Bronnen uit 1795 zijn altijd verzonnen.'], 'Je leest Tula via iemand anders.', mens('tula'), 'De pater sprak echt met Tula. Toch koos hij zelf welke woorden hij opschreef. De bron blijft heel waardevol.', {bron: {tekst: 'Vader, zelfs een dier wordt beter behandeld dan wij.', van: 'Woorden van Tula, 1795, opgeschreven door pater Jacobus Schinck'}}),
    v('Waarom vertelden mensen lang door dat Ma Sapali rijst in haar haar verstopte?', 'Verhalen bewaren wat niemand opschreef.', ['Zij wilden een kookboek maken.', 'De directeur gaf die opdracht.'], 'De marrons bewaarden hun geschiedenis niet op papier.', mens('sapali'), 'Dit heet mondelinge overlevering. Onderzoek aan de rijst past bij het verhaal.'),
    v('Bij deze huizen in Paramaribo staat een groep tot slaaf gemaakte mannen onder een boom. Wat leer je hiervan?', 'Slavernij was er ook in de stad.', ['In de stad was iedereen vrij.', 'Paramaribo was een plantage.'], 'Paramaribo was een stad met winkels en rijke huizen.', foto('waterkant'), 'In de stad werkten tot slaaf gemaakte mensen in huizen, werkplaatsen en in de haven.'),
    v('Wat laat deze kaart van Suriname vooral zien?', 'welke stukken grond van een plantage waren', ['waar inheemse volken woonden', 'hoe mensen op de plantage leefden'], 'De witte vakken langs de rivier zijn plantages.', foto('kaart'), 'De opdracht kwam van de bestuurders van de kolonie. Zij wilden weten wie welke grond had.'),
    v('Capitein was in Afrika geboren en als kind weggevoerd. In 1742 schreef hij dat slavernij mocht van het geloof. Wat leer je hiervan?', 'Afkomst bepaalt niet vanzelf wat iemand vindt.', ['Alle Afrikanen vonden slavernij goed.', 'De bron is dus vals.'], 'Denk ook aan zijn omgeving: hij studeerde in Leiden bij mensen die dit graag hoorden.', foto('capitein'), 'Zijn boek was populair, omdat het de slavernij verdedigde. Je moet een standpunt altijd in zijn tijd en omgeving bekijken.', H),
    v('Een bestuurder schrijft in 1850: ‘De mensen op de plantages zijn tevreden.’ Wat doe je als onderzoeker?', 'zoeken naar bronnen van de mensen zelf', ['de zin overnemen, want hij was erbij', 'de zin weggooien, want hij is oud'], 'De bestuurder had er belang bij om dit te schrijven.', plant({kies: 'huis'}), 'De zin zegt vooral iets over de bestuurder. Met verslagen van opstanden en rechtszaken kun je hem controleren.', H)
  ],
  denk: [
    v('Bestond slavernij alleen in de koloniën van Europa?', 'Nee, slavernij bestond al veel langer en op veel plekken.', ['Ja, de Nederlanders bedachten slavernij.', 'Ja, vóór 1600 was iedereen vrij.'], 'Denk aan de Grieken en Romeinen.', aan(7), 'Nieuw waren de enorme aantallen, de plantages en het idee dat huidskleur bepaalde wie vrij was.'),
    v('Waarom is ‘driehoekshandel’ een misleidend woord?', 'Het klinkt als gewone handel, terwijl het om mensen ging.', ['De route had vier hoeken.', 'Er werd helemaal niets verkocht.'], 'Wat zat er in het schip op het tweede stuk?', route('r2'), 'Het woord verstopt dat kooplieden mensen ontvoerden, vervoerden en verkochten.'),
    v('Waarom schafte Nederland de slavernij pas in 1863 af?', 'De politiek had lang ruzie over geld voor de eigenaren.', ['Niemand vond slavernij verkeerd.', 'Tot slaaf gemaakte mensen wilden wachten.'], 'Wie kreeg er bij de afschaffing geld?', sch(1863), 'Er was al lang verzet en kritiek. Politici wilden eerst regelen dat eigenaren geld kregen.'),
    v('Waarom kwamen er na 1873 arbeiders uit India en Java naar Suriname?', 'Veel vrijgemaakte mensen verlieten de plantages.', ['Er was geen eten in Paramaribo.', 'De plantages waren allemaal gesloten.'], 'Het staatstoezicht was voorbij.', {scene: 'lijn', toon: [7]}, 'Eigenaren zochten nieuwe goedkope arbeiders. Zo kreeg Suriname een bevolking met wortels in veel landen.'),
    v('Hoe zie je het slavernijverleden nog in Suriname en Nederland?', 'in namen, feesten, families en discussies', ['nergens meer, want het is lang geleden', 'alleen in oude forten'], 'Klik in Vrij proberen op Sporen van nu.', spoor('naam'), 'Je ziet het in achternamen, eten en monumenten. Ook in vooroordelen over huidskleur werkt het door.'),
    v('Wat had een gewoon gezin in Europa met slavernij te maken?', 'Het kocht suiker, koffie of tabak van de plantages.', ['Niets, het had geen schip.', 'Elk gezin had zelf een plantage.'], 'Wat ging er mee op de terugreis?', route('r3'), 'Veel mensen verdienden mee of kochten de producten, vaak zonder erover na te denken.'),
    v('Marrons sloten in 1760 vrede met de kolonie. Wat laat dat zien?', 'De kolonie kon hen niet verslaan.', ['De slavernij was toen afgeschaft.', 'Zij gingen terug naar de plantage.'], 'Je sluit alleen vrede met een sterke tegenstander.', {scene: 'lijn', toon: [3]}, 'De Okanisi dwongen hun vrijheid af. Wel moesten zij beloven nieuwe vluchtelingen terug te brengen.'),
    v('Wanneer waren de meeste mensen op Nederlandse schepen gedwongen aan boord?', 'tussen 1751 en 1775', ['tussen 1526 en 1550', 'tussen 1826 en 1850'], 'Zoek in het beeld de hoogste staaf.', aan(6, true), 'In die 25 jaar ging het om ongeveer 132.000 mensen.'),
    v('Wat betekende 1 juli 1863 voor iemand in Suriname?', 'vrij volgens de wet, maar nog tien jaar verplicht werken', ['meteen een eigen stuk grond', 'geld voor alle jaren zonder loon'], 'Er kwam staatstoezicht.', {scene: 'lijn', toon: [6, 7]}, 'De vrijheid was echt en werd gevierd. Maar gelijk waren mensen nog lang niet.'),
    v('Elisabeth Samson was een vrije zwarte vrouw in Suriname. Rond 1760 had zij zelf plantages met tot slaaf gemaakte mensen. Wat laat dat zien?', 'De samenleving was ingewikkelder dan zwart tegenover wit.', ['Slavernij was dus niet erg.', 'Alle vrije mensen waren rijk.'], 'Let op: één voorbeeld geldt niet voor iedereen.', plant({kies: 'huis'}), 'Een kleine groep vrije zwarte mensen kreeg geld en bezit. Het systeem bleef voor de grote meerderheid even hard.', H),
    v('Twee historici denken anders over de winst uit slavernij. Hoe kan dat?', 'Zij tellen andere dingen mee, zoals suiker raffineren of schepen bouwen.', ['Een van de twee kan niet rekenen.', 'Er zijn helemaal geen cijfers.'], 'Wat reken je mee: alleen de handel in mensen, of alles eromheen?', aan(10, true), 'Rond 1770 hing volgens onderzoekers ruim vijf procent van de Nederlandse economie samen met slavernij. In Holland was dat meer.', H),
    v('In 1863 gebruikte de politiek het woord ‘tegemoetkoming’ voor het geld aan eigenaren. Waarom is dat woord belangrijk?', 'Woorden laten zien wie men als slachtoffer zag.', ['Het woord was fout gespeld.', 'Het geld ging naar de vrijgemaakte mensen.'], 'Wie kwam men tegemoet?', bron('wissel'), 'De wet dacht aan de eigenaren. Voor de mensen die jaren zonder loon werkten, stond er niets in.', H)
  ]
};

export const LEVELS = [
  {id: 'begrip', titel: 'Woorden die je nodig hebt', ex: 'marron, plantage, Keti Koti', desc: 'Kies de goede uitleg bij een begrip.'},
  {id: 'kaart', titel: 'Zoek op de kaart', ex: 'waar lag Elmina?', desc: 'Klik de goede kolonie of handelspost aan.'},
  {id: 'plantage', titel: 'Op de plantage', ex: 'waar werd suiker gemaakt?', desc: 'Klik de goede plek in de tekening aan.'},
  {id: 'sorteer', titel: 'Wat hoort waar?', ex: 'opstand, vluchten of stil verzet', desc: 'Sorteer kaartjes over drie vakken.'},
  {id: 'jaren', titel: 'Volgorde en jaren', ex: 'wat kwam eerst?', desc: 'Zet gebeurtenissen op volgorde en reken met jaartallen.'},
  {id: 'bron', titel: 'Kritisch kijken naar bronnen', ex: 'wie betaalde dit schilderij?', desc: 'Onderzoek echte schilderijen, papieren en woorden.'},
  {id: 'denk', titel: 'Oorzaak, gevolg en nu', ex: 'waarom pas in 1863?', desc: 'Leg verbanden en kijk naar vandaag.'},
  {id: 'mix', titel: 'Alles door elkaar', ex: 'van alles wat', desc: 'Vragen uit alle onderdelen.'}
];
export const levelsVoor = niv => LEVELS.filter(l => !l.min || vanaf(niv, l.min));
export const magOp = niv => q => !q.min || vanaf(niv, q.min);
const MAKERS = {kaart: vraagKaart, plantage: vraagPlantage, sorteer: vraagSorteer, jaren: vraagJaren};
export function maakVraag(level, niv, r = Math.random) {
  if (level === 'mix') level = kies(levelsVoor(niv).filter(l => l.id !== 'mix'), r).id;
  return MAKERS[level] ? MAKERS[level](niv, r) : uitRijen({begrip: 'begrippen', bron: 'bronnen', denk: 'verbanden'}[level], RIJEN[level], r, magOp(niv));
}
