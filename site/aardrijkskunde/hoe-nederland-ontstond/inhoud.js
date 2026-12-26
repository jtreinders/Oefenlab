// Teksten en vragen. Het juiste antwoord staat hier altijd vooraan; lab.js husselt.
export const TIJD = [
  { j: '9000 v.Chr.', kort: '9000 v.Chr.', t: 'De laatste ijstijd is net voorbij. Er ligt nog veel water als ijs op het land. De zeespiegel is daarom laag. De Noordzee is hier nog droog land.' },
  { j: '5500 v.Chr.', kort: '5500 v.Chr.', t: 'Het ijs is gesmolten en de zee staat veel hoger. Het westen verandert in een gebied met wadden en slikken. Langs de rand groeit het eerste veen.' },
  { j: '3850 v.Chr.', kort: '3850 v.Chr.', t: 'De zee stijgt nu langzamer. Langs de kust liggen strandwallen. Daarachter, in stil en nat gebied, breidt het veen zich uit.' },
  { j: '2750 v.Chr.', kort: '2750 v.Chr.', t: 'De kust raakt meer gesloten. Achter de strandwallen wordt het natter en rustiger. Er groeit steeds meer veen.' },
  { j: '1500 v.Chr.', kort: '1500 v.Chr.', t: 'Bijna heel West-Nederland is veen. Ook in het noordoosten ligt een groot veengebied.' },
  { j: '500 v.Chr.', kort: '500 v.Chr.', t: 'Het veen is nu op zijn grootst: ongeveer 21.000 km². Op de kwelders in het noorden gaan mensen op terpen wonen.' },
  { j: '250 v.Chr.', kort: '250 v.Chr.', t: 'De zee dringt op sommige plaatsen het land weer binnen. In het zuidwesten verdwijnt veen.' },
  { j: '100 na Chr.', kort: '100', t: 'De Romeinen zijn in Nederland. De Rijn is de grens van hun rijk. Het grootste deel van het westen is nog veen.' },
  { j: '800 na Chr.', kort: '800', t: 'De zee heeft grote gaten in het veen geslagen, vooral in Zeeland en in het noorden.' },
  { j: '1250 na Chr.', kort: '1250', t: 'Mensen leggen dijken aan. Ze graven sloten om het veen droger te maken. Midden in het land is een grote binnenzee ontstaan: de Zuiderzee.' },
  { j: '1500 na Chr.', kort: '1500', t: 'Bijna al het klei- en veengebied is bedijkt. Door ontwatering en turf steken wordt het veengebied kleiner.' },
  { j: '1850 na Chr.', kort: '1850', t: 'Meren zijn drooggemalen, zoals de Beemster. Dat zijn droogmakerijen. Op de hoge zandgronden is stuifzand ontstaan.' },
  { j: '2000 na Chr.', kort: '2000', t: 'De Zuiderzee is nu het IJsselmeer. Flevoland is drooggelegd. Rood zijn de steden. Van het veen is nog maar een klein deel over.' }
];
// naam op de legenda van de RCE → naam in dit lab
export const LAND = {
  duinlaag: ['strandwal of lage duinen', 'Zand dat de zee en de wind langs de kust hebben neergelegd.'],
  duinhoog: ['duinen', 'Zand dat door de wind is opgeblazen, langs de kust of langs een rivier.'],
  strandvlakte: ['strandvlakte of duinvallei', 'Laag gebied tussen de duinen.'],
  wad: ['wadden en slikken', 'Modder en zand. Bij vloed staat het onder water, bij eb valt het droog.'],
  kwelder: ['kwelder of riviervlakte', 'Klei. Alleen bij hoog water komt het onder water te staan.'],
  kwelderrug: ['hogere rug op de kwelder', 'Klei en zand dat iets hoger ligt. Een droge plek om te wonen.'],
  veen: ['veen', 'Resten van planten die in nat gebied niet zijn verteerd.'],
  bedijkt: ['bedijkte klei', 'Kleigebied met een dijk eromheen.'],
  droogmakerij: ['droogmakerij', 'Een meer of stuk zee dat is leeggepompt.'],
  stad: ['stad', 'Bebouwd gebied.'],
  binnenwater: ['meer', 'Water in het binnenland.'],
  buitenwater: ['zee', 'Water dat in verbinding staat met de zee.'],
  zand16: ['heel laag zandgebied', 'Oud zand, meer dan 16 meter onder zeeniveau.'],
  zandlaag: ['laag zandgebied', 'Oud zand, tussen 0 en 16 meter onder zeeniveau.'],
  zandhoog: ['hoog zandgebied', 'Oud zand boven zeeniveau. Bovenop ligt vaak dekzand uit de laatste ijstijd.'],
  rivierdal: ['rivierdal of beekdal', 'Laag gebied langs een rivier of beek.'],
  rivierduin: ['rivierduin', 'Zand dat de wind uit een droog rivierdal heeft geblazen.'],
  loss: ['löss', 'Heel fijn stof dat de wind in de ijstijd heeft neergelegd.'],
  stuwwal: ['stuwwal en keileem', 'Heuvels van grond die door landijs is opgeduwd, en keileem die het ijs achterliet.'],
  oud: ['heel oud gesteente', 'Lagen van miljoenen jaren oud, dicht aan de oppervlakte.'],
  stuifzand: ['stuifzand', 'Zand dat ging stuiven nadat mensen de begroeiing hadden weggehaald.'],
  buitenland: ['buitenland', 'Hier heeft de kaart geen gegevens.']
};
export const VOLG = ['veen', 'buitenwater', 'wad', 'kwelder', 'bedijkt', 'droogmakerij', 'stad', 'zandhoog', 'zandlaag', 'stuwwal'];

export const PLEKKEN = [
  { id: 'terp', n: '01', naam: 'Terp van Hogebeintum (Friesland)', soort: 'Terp', deel: 'Laag', wie: 'mensen',
    lucht: 'Een dorpje met een ronde weg, tussen akkers en weilanden.', hoogte: 'Linksboven ligt één kleine, hoge plek. De rest is laag en vlak.',
    t: 'Dit is een <b>terp</b>: een heuvel die mensen hebben opgehoogd met klei, plaggen en mest. Zo bleven ze droog bij hoog water. Dijken waren er toen nog niet. Op de luchtfoto zie je de terp bijna niet, op de hoogtekaart meteen.' },
  { id: 'beemster', n: '02', naam: 'De Beemster (Noord-Holland)', soort: 'Droogmakerij', deel: 'Laag', wie: 'mensen',
    lucht: 'Rechte wegen en rechthoekige akkers in een vast patroon.', hoogte: 'Het gebied is donkerblauw: heel laag en overal even hoog. Rechts ligt een hogere dijk.',
    t: 'Dit is een <b>droogmakerij</b>. Tot 1612 was dit een meer. Molens pompten het leeg. De bodem van het meer werd land. Omdat het op papier is ontworpen, zijn de wegen kaarsrecht.' },
  { id: 'heuvelrug', n: '03', naam: 'Utrechtse Heuvelrug', soort: 'Stuwwal', deel: 'Hoog', wie: 'ijs',
    lucht: 'Een lange donkere strook bos, met akkers aan beide kanten.', hoogte: 'De strook bos is een lange, hoge rug. Onderaan loopt een rivier.',
    t: 'Dit is een <b>stuwwal</b>. Ongeveer 150.000 jaar geleden schoof landijs uit Scandinavië ons land in. Het ijs duwde de grond op, zoals een bulldozer. De droge zandgrond was niet zo goed voor akkers. Daarom ligt er nu bos.' },
  { id: 'geul', n: '04', naam: 'Zuid-Limburg: het dal van de Geul', soort: 'Plateau met dalen', deel: 'Hoog', wie: 'rivier',
    lucht: 'Akkers op de vlakke stukken, met groene stroken ertussen.', hoogte: 'Een vertakt dal is diep in hoog land uitgesneden.',
    t: 'Zuid-Limburg is langzaam omhooggekomen. De Maas en de Geul sneden zich daarbij in. Zo ontstonden <b>plateaus</b> met dalen ertussen. Op de plateaus ligt vruchtbare <b>löss</b>. Bij harde regen kan die löss van de helling spoelen: bodemerosie.' },
  { id: 'veen', n: '05', naam: 'Krimpenerwaard (Zuid-Holland)', soort: 'Veenpolder', deel: 'Laag', wie: 'mensen',
    lucht: 'Lange smalle stroken gras met heel veel sloten.', hoogte: 'Alles is laag. De sloten verdelen het land in smalle stroken.',
    t: 'Dit is een <b>veenpolder</b>. Boeren groeven in de middeleeuwen sloten om het veen droger te maken. Maar droog veen klinkt in en verteert. Daardoor zakt de bodem nog steeds.' },
  { id: 'stuif', n: '06', naam: 'Kootwijkerzand (Veluwe)', soort: 'Stuifzand', deel: 'Hoog', wie: 'wind en mensen',
    lucht: 'Een kale zandvlakte midden in het bos.', hoogte: 'Alles is geel: het gebied ligt een stuk hoger dan de zee. Kleine bulten zie je op deze kleurschaal bijna niet.',
    t: 'Dit is <b>stuifzand</b>. Mensen kapten bomen, staken plaggen en lieten schapen grazen. De begroeiing verdween en de wind kreeg vat op het zand uit de ijstijd.' },
  { id: 'duin', n: '07', naam: 'Duinen bij Schoorl (Noord-Holland)', soort: 'Duinen', deel: 'Laag', wie: 'wind en zee',
    lucht: 'Links zee en strand, daarachter kaal en begroeid zand.', hoogte: 'Achter het strand wordt het snel hoog, met veel toppen en kuilen.',
    t: 'De zee legt zand neer op het strand. De wind blaast het landinwaarts. Planten houden het vast en zo groeien <b>duinen</b>. Ze beschermen het lage land erachter. Duinen horen bij Laag-Nederland, ook al zijn ze hoog.' },
  { id: 'flevo', n: '08', naam: 'Zuidelijk Flevoland', soort: 'Droogmakerij', deel: 'Laag', wie: 'mensen',
    lucht: 'Links moeras en water, daarachter bos en grote rechte kavels.', hoogte: 'Het land is donkerblauw: heel laag. Er loopt een dijk omheen.',
    t: 'Dit was de bodem van de Zuiderzee. In 1932 sloot de Afsluitdijk de zee af. Zuidelijk Flevoland viel in 1968 droog. Het is een <b>droogmakerij</b>, net als de Beemster, maar met veel grotere kavels.' },
  { id: 'rivier', n: '09', naam: 'Betuwe: de Waal bij Druten', soort: 'Rivierengebied', deel: 'Laag', wie: 'rivier',
    lucht: 'Een brede rivier met groene stroken erlangs. Dorpen liggen verderop.', hoogte: 'Langs de rivier zie je smalle dijken. Verder weg is het land lager.',
    t: 'Bij een overstroming zakt grof zand meteen naast de rivier naar de bodem: daar ontstaat een hogere <b>oeverwal</b>. Fijne klei komt verder weg terecht, in de lagere <b>kom</b>. Dorpen liggen vaak op de oeverwal.' },
  { id: 'kwelder', n: '10', naam: 'Zeekleigebied in Noordoost-Friesland', soort: 'Zeekleipolder', deel: 'Laag', wie: 'zee en mensen',
    lucht: 'Boven het wad, een dijk en daarachter akkers.', hoogte: 'De dijk is een smalle, hoge lijn. Het land erachter is vlak.',
    t: 'Bij elke vloed bracht de zee een laagje klei. Zo groeide een <b>kwelder</b>. Mensen legden er een dijk omheen. Nu is het vruchtbare akkerbouwgrond.' }
];

const K = n => `kaart/kaart-${String(n).padStart(2, '0')}.webp`, L = (n, s) => `beeld/plek-${n}-${s}.webp`;
export const UITLEG = [
  { id: 'stuwwal', t: 'Landijs duwt heuvels op', p: ['Ongeveer 150.000 jaar geleden bedekte landijs het noorden van Nederland. Het ijs duwde de grond op tot stuwwallen. In zo’n heuvel liggen de lagen scheef. De Utrechtse Heuvelrug is een stuwwal.', 'Deze ijstijd heet het Saalien. Het ijs was op veel plekken honderden meters dik. Het schoof vooral door lage delen, zoals rivierdalen. Aan de zijkanten en aan de voorkant werd de bevroren grond omhoog geduwd. Ook de Veluwe en de Sallandse Heuvelrug zijn zo ontstaan.'], f: 'stuwwal' },
  { id: 'zwerfstenen', t: 'Het ijs bracht stenen mee', p: ['In het ijs zaten stenen uit Scandinavië. Toen het ijs smolt, bleven ze liggen. Dat zijn zwerfstenen. In Drenthe bouwden mensen er later hunebedden van.', 'Het ijs maalde steen ook fijn. Dat mengsel van leem, zand en stenen heet keileem. Het is zo dicht dat water er bijna niet doorheen zakt. Daardoor zijn stukken van Drenthe nat gebleven, met heide en hoogveen.'], f: 'hunebed' },
  { id: 'wind', t: 'De wind brengt zand en löss', p: ['In de laatste ijstijd kwam het landijs niet tot Nederland. Het was hier wel koud, droog en kaal. De wind blies zand over het land: dekzand. Heel fijn stof waaide verder en viel in Zuid-Limburg neer: löss.', 'Zand is zwaarder dan stof. Het rolt en springt dicht over de grond en blijft snel liggen. Stof blijft lang in de lucht. Daarom ligt het zand in een groot deel van Nederland en de löss pas verder naar het zuiden. Löss houdt water goed vast en is erg vruchtbaar.'], f: 'loss' },
  { id: 'groter', t: 'Nederland is veel groter', p: ['Dit is Nederland rond 9000 v.Chr. Veel water zit nog in het ijs op aarde. De zee staat laag. Je kunt naar Engeland lopen.', 'Op de bodem van de Noordzee worden nog steeds botten van mammoeten en werktuigen van mensen gevonden. Jagers leefden daar. Het gebied heet Doggerland. De Rijn en de Maas stroomden veel verder door naar zee dan nu.'], b: K(1), k: 1 },
  { id: 'zee', t: 'De zee stijgt', p: ['Het wordt warmer en het ijs smelt. Rond 5500 v.Chr. ligt het westen onder invloed van de zee. De zee legt zand en klei neer.', 'Eerst stijgt de zee snel, soms meer dan een halve meter per eeuw. Ook het grondwater stijgt mee. Lage gebieden worden daardoor eerst nat en veranderen in moeras. Daarna komt de zee er pas echt overheen.'], b: K(2), k: 2 },
  { id: 'strandwal', t: 'Strandwallen sluiten de kust', p: ['Langs de kust ontstaan strandwallen. Daarachter wordt het rustig en nat. Dode planten verteren daar niet. Laag op laag groeit er veen.', 'Rond die tijd stijgt de zee langzamer. De golven en de stroming krijgen de kans om zand op te bouwen. Zo groeit de kust zelfs een stuk naar zee. Later blies de wind op de strandwallen de duinen op. Op de oude strandwallen liggen nu onder andere Haarlem en Den Haag.'], b: K(4), k: 4 },
  { id: 'veen', t: 'Bijna overal veen', p: ['Rond 500 v.Chr. ligt er ongeveer 21.000 km² veen. Dat is de helft van het Nederland van nu.', 'Veen kan boven het grondwater uit groeien. Veenmos houdt regenwater vast als een spons. Zo ontstonden kussens die enkele meters boven de zee uitkwamen. Het westen lag toen dus hoger dan nu!'], b: K(6), k: 6 },
  { id: 'terp', t: 'Wonen op een terp', p: ['In het noorden wonen mensen op de kwelder. Bij hoog water staat het land blank. Daarom wonen ze op een zelfgemaakte heuvel: een terp.', 'Een kwelder is land dat af en toe onder water loopt. Bij elke overstroming blijft er een laagje klei achter. Die klei is vruchtbaar en er groeit goed gras. Dat maakte het gebied aantrekkelijk, ook met natte voeten. Terpen werden steeds hoger gemaakt, met kleizoden, mest en afval.'], f: 'terp' },
  { id: 'rivierland', t: 'Rivieren bouwen ook land', p: 'Overstroomt een rivier, dan zakt het zand meteen naast de rivier. Daar ontstaat een hogere <b>oeverwal</b>. De fijne klei komt verder weg, in de lagere <b>kom</b>. Dorpen kwamen op de droge oeverwal en koeien in de natte kom.', f: 'oeverwal' },
  { id: 'dijken', t: 'Dijken en sloten', p: ['Vanaf ongeveer 1000 na Chr. leggen mensen dijken aan. Ze graven sloten om het veen te gebruiken. Maar droog veen zakt in. Het land komt lager te liggen en de zee slaat grote stukken weg.', 'Bewoners werkten samen om dijken en sluizen te onderhouden. Daaruit ontstonden de waterschappen, die nu nog bestaan. Doordat dijken het water tegenhouden, komt er ook geen nieuwe klei meer op het land. Het land achter de dijk kan dus niet meer meegroeien met de zee.'], b: K(10), k: 10 },
  { id: 'bodemdaling', t: 'De bodem zakt nog steeds', p: ['Bij droog veen komt er lucht bij de plantenresten. Die verteren en de bodem zakt. Daarna moet het water nog lager, en zakt de bodem weer. Dat heet <b>bodemdaling</b>. Huizen op palen zakken niet mee, straten en tuinen wel.', 'In veengebieden gaat het vaak om ongeveer een centimeter per jaar. Bij het verteren van veen komt ook koolstofdioxide vrij. Boeren hebben een lager waterpeil nodig om met machines het land op te kunnen. Voor huizen, natuur en klimaat is een hoger peil beter. Daarover moet dus gekozen worden.'], f: 'veen3' },
  { id: 'turf', t: 'Turf: veen als brandstof', p: ['Gedroogd veen heet turf. Eeuwenlang stookten mensen turf in de kachel. Waar veen werd uitgegraven, ontstonden plassen.', 'Turf was belangrijk voor de groei van de steden. Brouwers, bakkers en steenbakkers hadden er veel van nodig. In het noordoosten ontstonden lange rechte kanaaldorpen om de turf weg te brengen, zoals Stadskanaal. In het westen sloeg de wind soms zoveel van de oevers weg dat plassen meren werden.'], f: 'turf' },
  { id: 'water-land', t: 'Water wordt land', p: ['Met molens en later met pompen maalden mensen meren droog. Ook een deel van de Zuiderzee werd land. Zulke gebieden heten droogmakerijen.', 'Eerst legt men een dijk rond het water: de ringdijk. Daarbuiten graaft men een ringvaart. Dan malen molens of pompen het water naar die ringvaart. De Beemster was in 1612 klaar, met tientallen molens. De Flevopolders zijn uit de twintigste eeuw.'], b: K(13), k: 13 },
  { id: 'hoog-laag', t: 'Hoog en Laag', p: 'Hoog-Nederland ligt vooral in het oosten en zuiden. De bodem is er van zand en löss en is oud. Laag-Nederland ligt in het westen en noorden. De bodem is er jong en bestaat vooral uit klei en veen. Zonder dijken en gemalen zou een groot deel onder water staan.', b: 'beeld/plek-03-lucht.webp', a: 'Luchtfoto met links een bosrijke heuvelrug en daaromheen laag land' }
];

const q = (b, vraag, goed, fout, hint, uitleg) => ({ b, vraag, opties: [goed, ...fout], hint, uitleg });
export const ONDERDELEN = [
  { id: 'tijd', titel: 'Welke tijd is dit?', wat: 'Lees de kaart en kies de tijd', vragen: [
    q(K(1), 'Wat valt op aan de zee op deze kaart?', 'Er is bijna geen zee: de Noordzee is nog land', ['De zee staat hoger dan nu', 'De zee is net drooggemalen'], 'Zoek de zee bij de kustlijn van nu.', 'Vlak na de ijstijd zat veel water nog in ijs. De zeespiegel was laag.'),
    q(K(6), 'Bruin is veen. Bij welke tijd past deze kaart?', '500 v.Chr.', ['9000 v.Chr.', '2000 na Chr.'], 'Wanneer lag er het meeste veen?', 'Rond 500 v.Chr. was het veengebied op zijn grootst.'),
    q(K(13), 'Hoe weet je dat dit de nieuwste kaart is?', 'Er zijn steden en drooggelegde polders te zien', ['Er ligt overal veen', 'Er is geen zee'], 'Kijk naar rood en naar het midden van de kaart.', 'Flevoland is pas in de 20e eeuw drooggelegd.'),
    q(K(2), 'Lichtgroen zijn wadden en slikken. Waardoor zijn die in het westen ontstaan?', 'De zee steeg en drong het land binnen', ['Mensen pompten het water weg', 'Het landijs duwde de grond op'], 'Dit is kort na de ijstijd. Het ijs is gesmolten.', 'Door het smeltende ijs steeg de zeespiegel.'),
    q(K(10), 'Midden in het land ligt een grote binnenzee. Welke?', 'De Zuiderzee', ['Het Markermeer', 'De Beemster'], 'Later is hij afgesloten met de Afsluitdijk.', 'De zee sloeg veen weg. Zo groeide de Zuiderzee.'),
    q(K(4), 'Langs de westkust liggen gele strandwallen. Wat ontstond daarachter?', 'Veen', ['Een stuwwal', 'Löss'], 'Het is er nat en rustig.', 'Achter de strandwallen stond het water stil. Plantenresten verteerden niet en vormden veen.'),
    q(K(12), 'Deze kaart is van 1850. Donkergroen in het westen zijn drooggemalen meren. Hoe kregen mensen het water weg?', 'Met molens en pompen', ['Door te wachten op een droge zomer', 'Met schepen'], 'Het meer ligt lager dan het water eromheen.', 'Molens pompten het water omhoog en over de ringdijk.') ] },
  { id: 'plek', titel: 'Herken het landschap', wat: 'Luchtfoto of hoogtekaart', vragen: [
    q(L('01', 'hoogte'), 'Op deze hoogtekaart is groen hoger dan blauw. Wat is de kleine hoge plek linksboven?', 'Een terp', ['Een stuwwal', 'Een droogmakerij'], 'De plek is maar een paar huizen groot.', 'Een terp is een kleine heuvel die mensen hebben gemaakt.'),
    q(L('03', 'hoogte'), 'Wat heeft deze lange hoge rug gemaakt?', 'Landijs dat de grond opduwde', ['Mensen die klei opstapelden', 'De zee die zand neerlegde'], 'De rug is tientallen kilometers lang.', 'Dit is een stuwwal: de Utrechtse Heuvelrug.'),
    q(L('02', 'lucht'), 'Waarom zijn de wegen en akkers hier zo recht?', 'Het gebied is op papier ontworpen', ['Het landijs heeft ze recht geschoven', 'De rivier stroomde hier rechtdoor'], 'Dit land was vroeger een meer.', 'Een droogmakerij begint leeg. Mensen konden alles zelf indelen.'),
    q(L('05', 'lucht'), 'Je ziet smalle stroken gras met heel veel sloten. Wat voor bodem is dit?', 'Veen', ['Löss', 'Dekzand'], 'De grond is hier erg nat.', 'Veen is nat. Er zijn veel sloten nodig om het te kunnen gebruiken.'),
    q(L('06', 'lucht'), 'Hoe is deze kale zandvlakte ontstaan?', 'Mensen haalden de begroeiing weg en de wind verstoof het zand', ['De zee heeft hier een strand gemaakt', 'Een rivier legde hier zand neer'], 'Er ligt bos omheen, geen water.', 'Door kappen, plaggen steken en grazen verdween de begroeiing.'),
    q(L('04', 'hoogte'), 'Hier is een vertakt dal te zien in hoog land. Wat heeft het dal gemaakt?', 'Een rivier met zijbeken', ['Landijs', 'Mensen met scheppen'], 'De vorm lijkt op een boom met takken.', 'De Geul en haar zijbeken sneden zich in toen het land omhoogkwam.'),
    q(L('07', 'lucht'), 'Wat heeft het zand achter het strand gebracht?', 'De wind', ['Landijs', 'Vrachtwagens'], 'Het zand op het strand droogt op.', 'De wind blaast droog zand landinwaarts. Planten houden het vast.'),
    q(L('08', 'hoogte'), 'Donkerblauw is heel laag land. Hoe blijft het droog?', 'Met dijken en gemalen', ['Het regent hier nooit', 'Het water zakt vanzelf naar zee'], 'Het land ligt lager dan de zee.', 'Een dijk houdt het water tegen. Een gemaal pompt regenwater weg.') ] },
  { id: 'bodem', titel: 'Wat zit er in de grond?', wat: 'Zand, klei, veen, löss en keileem', vragen: [
    q(null, 'Welke grondsoort bestaat uit plantenresten?', 'Veen', ['Klei', 'Löss'], 'Planten verteren niet goed onder water.', 'In nat gebied komt er weinig zuurstof bij. Plantenresten stapelen zich op.'),
    q(null, 'Wie of wat bracht dekzand?', 'De wind', ['De zee', 'Een rivier'], 'Het was koud, droog en kaal.', 'In de laatste ijstijd hielden bijna geen planten het zand vast.'),
    q('f:loss', 'Dit is een brok löss. In welk deel van Nederland vind je dat vooral?', 'Zuid-Limburg', ['Friesland', 'Zeeland'], 'Het fijnste stof waaide het verst.', 'Löss is heel fijn stof. Het viel vooral in Zuid-Limburg neer.'),
    q('f:zwerfsteen', 'Deze grote steen ligt in Flevoland. Hij komt uit Scandinavië. Hoe kwam hij hier?', 'Landijs nam hem mee', ['Een rivier rolde hem hierheen', 'De wind blies hem hierheen'], 'Wat kan zo’n zware steen vervoeren?', 'Alleen ijs kan zulke zware stenen ver meenemen. Het is een zwerfsteen.'),
    q('f:kwelder', 'Dit land staat alleen bij heel hoog water onder. Welke grondsoort blijft er achter?', 'Klei', ['Löss', 'Keileem'], 'Het water staat er bijna stil.', 'In stilstaand water zakken de fijnste deeltjes naar de bodem: klei.'),
    q(null, 'Waar vind je de oudste bodem aan de oppervlakte?', 'In Hoog-Nederland', ['In Laag-Nederland', 'In Flevoland'], 'Waar is de zee na de ijstijd niet geweest?', 'De klei en het veen van Laag-Nederland zijn pas na de ijstijd gevormd.'),
    q('f:oeverwal', 'Lichte grond is zand, grijze grond is klei. Waarom staat het dorp vlak bij de rivier en niet verder weg?', 'Daar ligt het land hoger en droger', ['Daar is de grond van klei', 'Daar stroomt nooit water'], 'Vergelijk de hoogte van de lichte en de grijze grond.', 'Het dorp staat op de oeverwal. De kom met klei ligt lager en wordt sneller nat.'),
    q('f:stuwwal', 'De lagen in deze heuvelrug staan scheef. Hoe komt dat?', 'Het ijs heeft ze opgeduwd', ['De wind heeft ze zo neergelegd', 'Mensen hebben ze opgestapeld'], 'Wat ligt er links van de heuvel?', 'Landijs duwde bevroren lagen zand en grind omhoog. Zo ontstond een stuwwal.'),
    q(null, 'Een rivier overstroomt. Wat blijft vlak naast de rivier liggen?', 'Zand', ['Klei', 'Veen'], 'Het grofste materiaal zakt het eerst.', 'Zo ontstaat een hogere oeverwal. De klei komt verder weg in de kom.') ] },
  { id: 'mens', titel: 'Mens en water', wat: 'Terpen, dijken, polders en bodemdaling', vragen: [
    q('f:terp', 'Waarom bouwden mensen dit dorp op een heuvel?', 'Om droog te blijven bij hoog water', ['Om de vijand uit Zweden te zien', 'Omdat de heuvel er al lag door het landijs'], 'Er waren nog geen dijken.', 'Een terp hield huizen en vee droog.'),
    q('f:veen3', 'De grond rond dit huis is gezakt, maar het huis niet. Hoe kan dat?', 'De palen staan in het zand onder het veen', ['Het huis is lichter dan het veen', 'De dijk houdt het huis omhoog'], 'Kijk waar de palen eindigen.', 'Zand zakt bijna niet. Veen wel, als het droog wordt.'),
    q('f:veen3', 'Er valt veel regen op dit land. Hoe komt het water weg?', 'Een gemaal pompt het omhoog over de dijk', ['Het stroomt vanzelf naar het water achter de dijk', 'Het zakt door de dijk heen'], 'Wat ligt hoger: het land of het water achter de dijk?', 'Het land ligt lager dan het water. Zonder gemaal loopt het onder.'),
    q('f:turf', 'Hier wordt veen gestoken. Waarvoor werd het vroeger vooral gebruikt?', 'Als brandstof', ['Als bouwsteen voor dijken in de bergen', 'Als zout voor het eten'], 'Gedroogd veen heet turf.', 'Turf ging in de kachel.'),
    q(null, 'Een boer verlaagt het waterpeil in een veenpolder. Wat gebeurt er met de bodem?', 'Die zakt', ['Die stijgt', 'Die verandert in löss'], 'Droog veen komt in contact met lucht.', 'Droog veen klinkt in en verteert. De bodem daalt.'),
    q(null, 'Zet in de goede volgorde.', 'Terpen → dijken → droogmakerijen', ['Droogmakerijen → terpen → dijken', 'Dijken → droogmakerijen → terpen'], 'Wat kon je het eerst, zonder machines?', 'Terpen: vanaf ongeveer 600 v.Chr. Dijken: vanaf ongeveer 1000. Grote droogmakerijen: vanaf de 17e eeuw.'),
    q(null, 'Wat is het verschil tussen een gewone polder en een droogmakerij?', 'Een droogmakerij was eerst water', ['Een polder heeft geen dijk', 'Een droogmakerij ligt altijd op een berg'], 'Denk aan de Beemster.', 'Elke droogmakerij is een polder, maar niet elke polder was een meer.'),
    q(null, 'De bodem daalt en de zee stijgt. Wat is het gevolg voor de dijken en gemalen?', 'Ze moeten sterker worden', ['Ze zijn niet meer nodig', 'Ze kunnen lager worden'], 'Het hoogteverschil tussen land en zee wordt groter.', 'Er is meer druk van buiten en er moet meer water omhoog gepompt worden.') ] },
  { id: 'mix', titel: 'Alles door elkaar', wat: 'Vragen uit alle onderdelen', vragen: [] }
];
