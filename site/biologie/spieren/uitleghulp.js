/* Spieren — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { impulsAnimatie } from './impulsen-optellen.js';

/* Eén animatie voor twee stappen: Meer impulsen en Vloeiend bewegen (uitleg en rekenmodel in impulsen-optellen.js). */
impulsAnimatie('impulsen-optellen');

export const HULP = {
  /* ---------- Bouw van spier en pees ---------- */
  'b-pezen': {
    snap: `<p>Pezen en banden lijken op elkaar. Het zijn allebei stevige, witte strengen. Ze zitten op een andere plek en doen iets anders.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>pees</th><th>band</th></tr></thead><tbody>
<tr><td>zit tussen</td><td>spier en bot</td><td>bot en bot</td></tr>
<tr><td>taak</td><td>de kracht van de spier doorgeven</td><td>een gewricht bij elkaar houden</td></tr></tbody></table></div>
<p>Een spier trekt nooit rechtstreeks aan een bot. Daar zit altijd een pees tussen.</p>
<p>Een pees kan lang zijn. Kijk naar de aquarel. De spieren die je vingers buigen, liggen in je onderarm. Alleen hun pezen lopen door je pols naar je vingers. Leg je hand op je onderarm en beweeg je vingers: je voelt de spieren daar werken.</p>`,
    meer: `<p>Waarom zitten de spieren voor je vingers niet in je hand zelf? Een spier heeft een dikke buik nodig om kracht te leveren. Een hand vol spieren zou log zijn. Door de spieren in de onderarm te leggen en alleen dunne pezen door te laten lopen, blijft de hand smal en precies.</p>
<p>Waar een pees langs een bot of door een nauwe doorgang glijdt, ligt hij in een koker met een beetje vocht: de peesschede. Die werkt als een smeerlaag.</p>
<p>Doe je lang dezelfde beweging, dan kan zo’n peesschede geïrriteerd raken en opzwellen. De pees glijdt dan stroef. Dat geeft pijn bij elke beweging van de pols of de vingers.</p>`
  },
  'b-bindweefsel': {
    snap: `<p>In de meeste weefsels liggen de cellen tegen elkaar aan. Bij bindweefsel niet. Daar liggen de cellen los van elkaar in een stof die ze zelf hebben gemaakt: de <b>tussencelstof</b>.</p>
<p>Wat heeft dat met spieren te maken? Een spier is verpakt in bindweefsel, in drie lagen.</p>
<ul><li>een dun laagje om elke spiervezel;</li>
<li>een laag om elke bundel spiervezels;</li>
<li>een laag om de hele spier.</li></ul>
<p>Aan het eind van de spier lopen al die lagen samen. Ze gaan over in de pees. Zo komt de kracht van elke losse spiervezel bij het bot.</p>
<p>In de foto is het bindweefsel lichtbruin, tussen de rode vezels.</p>`,
    meer: `<p>Je kent dat bindweefsel uit de keuken. Het zijn de vliezen en de taaie draden in vlees.</p>
<p>Vlees van een spier die veel werk doet, zoals een poot of een nek, bevat veel bindweefsel. Kort gebakken is dat taai. Collageen laat zich niet doorbijten.</p>
<p>Laat je hetzelfde vlees urenlang zachtjes stoven, dan verandert het. Bij langdurig verwarmen in vocht laten de drie ketens van collageen elkaar los. Er ontstaat gelatine. Die is zacht en bindt het vocht.</p>
<p>Daarom is stoofvlees mals, en daarom wordt de jus stijf als hij afkoelt. Biefstuk komt van een spier met weinig bindweefsel. Die hoeft maar kort in de pan.</p>`,
    voorkennis: [{ naar: '../eiwitten-in-de-cel/index.html', tekst: 'Eiwitten in de cel', waarom: 'Daar zie je hoe collageen is opgebouwd en wat verwarmen met een eiwit doet.' }]
  },
  'b-collageen': {
    snap: `<p>Een kabel van een brug is niet één dikke staaf. Hij is opgebouwd uit dunne draden, die samen strengen vormen, die samen de kabel vormen. Een pees is net zo gemaakt.</p>
<ol><li>Drie eiwitketens draaien om elkaar. Dat is één molecuul collageen.</li>
<li>Veel moleculen liggen naast en achter elkaar. Dat is een fibril.</li>
<li>Veel fibrillen vormen een vezel.</li>
<li>Veel vezels vormen een bundel.</li>
<li>Veel bundels vormen de pees.</li></ol>
<p>Dit heeft een voordeel boven één dikke streng. Breekt er één draadje, dan loopt de scheur niet door. De andere draadjes dragen de last verder.</p>`,
    meer: `<p>In een pees in rust liggen de collageenvezels niet strak. Ze lopen in kleine golfjes. Je ziet dat in de foto bij de volgende stap.</p>
<p>Daardoor reageert een pees in twee fasen.</p>
<ul><li><b>Eerst</b> trekken de golfjes recht. Dat kost weinig kracht. De pees geeft een klein beetje mee.</li>
<li><b>Daarna</b> staan de vezels strak. Nu rekt de pees bijna niet meer, hoe hard de spier ook trekt.</li></ul>
<p>Dat begin is nuttig. Het vangt een plotselinge ruk op, zodat de kracht niet in één klap op het bot komt.</p>
<p>Een pees kan veel hebben. Bij hardlopen komt er op je achillespees een kracht van een paar keer je lichaamsgewicht.</p>`
  },
  'b-scheur': {
    snap: `<p>Een pees is gemaakt om kracht door te geven, niet om mee te rekken. Een elastiekje kun je tot het dubbele uitrekken. Een pees rekt maar een paar procent. Trek je verder, dan breken er vezels.</p>
<p>Waarom herstelt een pees zo langzaam? Kijk naar de kleur. Een spier is rood: er stroomt veel bloed door. Een pees is wit: er lopen maar weinig bloedvaten.</p>
<ul><li>Weinig bloed betekent weinig aanvoer van bouwstoffen.</li>
<li>Een pees heeft ook weinig cellen. En alleen cellen kunnen nieuw collageen maken.</li></ul>
<p>In de foto zie je het verschil tussen heel en beschadigd. Rechtsonder liggen de vezels netjes naast elkaar. In het midden liggen ze door elkaar.</p>`,
    meer: `<p>Een gescheurde pees geneest in drie fasen.</p>
<ol><li><b>Dichten.</b> In de eerste dagen vult de scheur zich met een stolsel en komen er cellen op af.</li>
<li><b>Vullen.</b> In de weken daarna maken cellen veel nieuw collageen. Dat ligt kriskras door elkaar. Het is littekenweefsel: het houdt, maar het is zwakker dan een gezonde pees.</li>
<li><b>Ordenen.</b> In de maanden daarna worden de vezels vervangen door vezels die in de trekrichting liggen.</li></ol>
<p>Voor die derde fase heeft de pees een signaal nodig: er moet aan getrokken worden. Daarom laat een fysiotherapeut een herstellende pees stap voor stap zwaarder belasten. Helemaal stilhouden geeft een zwakker resultaat.</p>`,
    voorkennis: [{ stap: 'b-collageen', tekst: 'Stap: Collageen', waarom: 'Daar staat hoe de vezels in een pees zijn opgebouwd.' }]
  },
  'b-inzoomen': {
    snap: `<p>De woorden lijken op elkaar: vezel, fibril, filament. Het helpt om te weten hoe dik elk onderdeel is.</p>
<div class="tabelvak"><table><thead><tr><th>onderdeel</th><th>wat het is</th><th>dikte ongeveer</th></tr></thead><tbody>
<tr><td>spiervezel</td><td>één spiercel</td><td>zo dik als een haar</td></tr>
<tr><td>myofibril</td><td>een draad ín de cel</td><td>een duizendste millimeter</td></tr>
<tr><td>filament</td><td>een streng van eiwit</td><td>honderd keer zo dun als een myofibril</td></tr></tbody></table></div>
<p>Een spiervezel is dus een cel, maar een vreemde. Ze kan centimeters lang zijn en heeft veel celkernen. Dat komt doordat ze uit veel cellen is ontstaan.</p>
<p>Volg in de animatie hoe het beeld stap voor stap dieper de spier in gaat.</p>`,
    meer: `<p>Een volgroeide spiervezel deelt niet meer. Je wordt geboren met ongeveer het aantal spiervezels dat je je hele leven houdt.</p>
<p>Hoe wordt een spier dan dikker door training? De vezels zelf worden dikker. In elke vezel komen er myofibrillen bij.</p>
<p>Meer myofibrillen vragen om meer eiwit, en dus om meer celkernen die de genen aflezen. Die kernen komen van reservecellen. Ze liggen als kleine, platte cellen tegen de spiervezel aan.</p>
<ul><li>Bij zware belasting gaan ze delen.</li>
<li>Een deel van de dochtercellen versmelt met de spiervezel en levert zijn kern af.</li></ul>
<p>Dezelfde reservecellen herstellen een beschadigde spiervezel.</p>`
  },
  'b-soorten': {
    snap: `<p>Vergelijk de drie soorten op vier punten: strepen, besturing, de cellen en de plek.</p>
<ul><li><b>Skeletspier.</b> Met strepen. Je bestuurt hem bewust. Lange vezels met veel kernen. Zit vast aan het skelet.</li>
<li><b>Hartspier.</b> Met strepen. Werkt zonder dat je eraan denkt. Korte, vertakte cellen die aan elkaar vastzitten. Alleen in het hart.</li>
<li><b>Glad spierweefsel.</b> Zonder strepen. Werkt zonder dat je eraan denkt. Kleine, spoelvormige cellen met één kern. In de wand van darm, bloedvaten en blaas.</li></ul>
<p>Alle drie trekken samen met actine en myosine. Het verschil zit in de bouw en in de aansturing.</p>`,
    meer: `<p>De drie soorten krijgen hun opdracht op een andere manier.</p>
<div class="tabelvak"><table><thead><tr><th>spierweefsel</th><th>wie geeft het sein?</th></tr></thead><tbody>
<tr><td>skeletspier</td><td>een motorische zenuwcel. Zonder impuls gebeurt er niets.</td></tr>
<tr><td>hartspier</td><td>het hart zelf. Een groepje cellen in de wand geeft het ritme aan. Zenuwen maken het alleen sneller of trager.</td></tr>
<tr><td>glad spierweefsel</td><td>het autonome zenuwstelsel, hormonen, en ook rek. Een darmwand die wordt opgerekt, trekt vanzelf samen.</td></tr></tbody></table></div>
<p>Dat verklaart waarom een hart dat uit het lichaam is gehaald nog een tijd kan blijven kloppen. Het heeft geen zenuw nodig om te beginnen.</p>`,
    voorkennis: [{ naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar zie je het verschil tussen bewuste aansturing en het autonome zenuwstelsel.' }]
  },
  'b-glad': {
    meer: `<p>Glad spierweefsel is traag, maar zuinig. Het kan lang gespannen blijven en gebruikt daarbij heel weinig ATP.</p>
<p>In een skeletspier laten de myosinekoppen steeds los en pakken ze opnieuw vast. Elke ronde kost ATP. In glad spierweefsel kunnen de koppen lang aan actine blijven zitten zonder nieuwe ATP te gebruiken. De spanning blijft staan.</p>
<p>Dat past bij het werk.</p>
<ul><li>Een kringspier aan het eind van de maag of de blaas is urenlang dicht.</li>
<li>De spiertjes in de wand van je slagaders houden dag en nacht de bloeddruk op peil.</li></ul>
<p>Een skeletspier die zo lang zou moeten aanspannen, is binnen een paar minuten uitgeput.</p>`
  },

  /* ---------- Zo trekt een sarcomeer samen ---------- */
  's-strepen': {
    snap: `<p>De strepen zijn lichte en donkere banden, dwars op de lengte van de vezel.</p>
<ul><li><b>Donker</b>: daar liggen de dikke filamenten van myosine.</li>
<li><b>Licht</b>: daar liggen alleen de dunne filamenten van actine.</li></ul>
<p>Eén myofibril heeft duizenden van die stukjes achter elkaar, steeds in hetzelfde patroon. In een spiervezel liggen honderden myofibrillen naast elkaar, en hun patronen liggen precies op dezelfde hoogte. Daardoor loopt een streep over de hele breedte van de vezel.</p>
<p>Skeletspier en hartspier heten daarom <i>dwarsgestreept</i>.</p>
<p>In de foto is het met kleurstof zichtbaar gemaakt: actine rood, myosine groen.</p>`
  },
  's-sarcomeer': {
    snap: `<p>Een sarcomeer is één herhaald stukje van een myofibril. Leer het als een plattegrond, van rand tot rand.</p>
<p class="uh-som">Z | I | A — H — A | I | Z</p>
<div class="tabelvak"><table><thead><tr><th>naam</th><th>wat ligt er</th></tr></thead><tbody>
<tr><td>Z-lijn</td><td>de grens. Hier zit actine vast.</td></tr>
<tr><td>I-band</td><td>alleen actine</td></tr>
<tr><td>A-band</td><td>myosine, over de hele lengte van het dikke filament. Aan de randen steekt er actine tussen.</td></tr>
<tr><td>H-band</td><td>het midden van de A-band, waar alleen myosine ligt</td></tr></tbody></table></div>
<p>Let op: een I-band ligt aan twee kanten van een Z-lijn. Hij hoort dus bij twee sarcomeren.</p>
<p>Verschuif bij <i>Vrij proberen</i> de lengte en kijk welke banden meebewegen.</p>`,
    meer: `<p>In een sarcomeer zit een derde filament dat in schema’s vaak ontbreekt: titine. Het is het grootste eiwit dat we kennen. Eén keten telt ruim dertigduizend aminozuren.</p>
<p>Eén molecuul titine loopt van de Z-lijn tot het midden van het sarcomeer. Het heeft twee taken.</p>
<ul><li><b>Centreren.</b> Het houdt het dikke filament precies in het midden tussen de twee Z-lijnen.</li>
<li><b>Veren.</b> Het stuk in de I-band is een veer. Rek je een ontspannen spier uit, dan trekt titine hem weer terug.</li></ul>
<p>Die veer is de reden dat een ontspannen spier weerstand biedt als je hem ver uitrekt, ook zonder dat er een myosinekop vastzit.</p>`,
    voorkennis: [{ stap: 's-strepen', tekst: 'Stap: Strepen', waarom: 'Daar staat waar de lichte en donkere banden vandaan komen.' }]
  },
  's-schuiven': {
    snap: `<p>Steek de vingers van je twee handen een klein stukje tussen elkaar. Duw nu je handen naar elkaar toe.</p>
<ul><li>Je vingers worden niet korter.</li>
<li>Ze schuiven verder tussen elkaar.</li>
<li>Je handen komen dichter bij elkaar.</li></ul>
<p>Zo werkt een sarcomeer. Je vingers zijn de filamenten. Je handpalmen zijn de Z-lijnen.</p>
<p>Wat betekent dat voor de banden? Een band waarin maar één soort filament ligt, wordt smaller als de filamenten verder over elkaar schuiven. Een band die even lang is als een filament zelf, verandert niet.</p>
<p>Ga met die regel de banden na in de animatie.</p>`,
    meer: `<p>Tot 1954 dacht men dat de eiwitten in een spier zelf korter werden, als een veer die inkrimpt. Twee groepen onderzoekers maten toen onafhankelijk van elkaar de banden in een levende spiervezel, in rust en samengetrokken. De band met de dikke filamenten bleek niet van lengte te veranderen. Daaruit volgde het idee van schuivende filamenten.</p>
<p>Dat idee verklaart ook iets anders. De kracht van een spier hangt af van zijn lengte.</p>
<ul><li>Is de spier ver uitgerekt, dan overlappen actine en myosine nog maar weinig. Weinig koppen kunnen een bindingsplaats bereiken. De kracht is klein.</li>
<li>Bij een middelmatige lengte kunnen de meeste koppen binden. De kracht is het grootst.</li></ul>
<p>Daarom til je het zwaarst met een half gebogen arm.</p>`
  },
  's-rust': {
    snap: `<p>Op een actinefilament zit een rij plekken waar een myosinekop kan vastpakken: de bindingsplaatsen. In rust zijn die afgedekt.</p>
<ul><li><b>Tropomyosine</b> is een lange, dunne draad. Hij ligt over de bindingsplaatsen heen.</li>
<li><b>Troponine</b> is een klein eiwit dat op de draad zit en hem op zijn plek houdt.</li></ul>
<p>Vergelijk het met een rij stopcontacten met een klepje ervoor. De stekker is er, de stroom is er, maar je komt er niet in.</p>
<p>Een spier in rust heeft dus alles om samen te trekken: ATP en myosinekoppen die klaarstaan. Alleen de toegang is dicht.</p>
<p>De namen lijken op elkaar. Onthoud: tropo<b>myosine</b> is de draad, tropo<b>nine</b> is het slotje.</p>`,
    meer: `<p>Glad spierweefsel doet het anders. Het heeft wel actine, myosine en tropomyosine, maar geen troponine. De schakelaar zit daar niet op het actine, maar op het myosine.</p>
<ol><li>Ca²⁺ komt de cel in.</li>
<li>Ca²⁺ bindt aan een eiwit in het grondplasma.</li>
<li>Samen zetten ze een enzym aan.</li>
<li>Dat enzym zet een fosfaatgroep op de myosinekop.</li>
<li>Pas dan kan de kop aan actine binden.</li></ol>
<p>Dat zijn meer stappen dan in een skeletspier, en het gaat dus trager. Het voordeel: hormonen kunnen op verschillende plekken in deze keten ingrijpen. Zo kan één signaal de spiertjes in een bloedvat laten ontspannen en een ander signaal ze laten samentrekken.</p>`
  },
  's-calcium': {
    snap: `<p>Ca²⁺ is de sleutel van het slotje.</p>
<ol><li>Ca²⁺ bindt aan troponine.</li>
<li>Troponine verandert daardoor van vorm.</li>
<li>Het trekt tropomyosine een stukje opzij, de groef van het actinefilament in.</li>
<li>De bindingsplaatsen liggen open.</li>
<li>Myosinekoppen kunnen vastpakken.</li></ol>
<p>Ca²⁺ is een <b>signaal</b>, geen brandstof. Het levert geen energie voor de beweging. Die komt van ATP. Ca²⁺ bepaalt alleen óf er getrokken mag worden.</p>
<p>Verdwijnt het Ca²⁺, dan gaat alles terug: troponine krijgt zijn oude vorm en tropomyosine schuift weer voor de bindingsplaatsen.</p>
<p>Probeer het bij <i>Vrij proberen</i>: haal Ca²⁺ weg en kijk wat de koppen doen.</p>`,
    meer: `<p>Een cel houdt de concentratie Ca²⁺ in haar grondplasma extreem laag: ongeveer tienduizend keer zo laag als buiten de cel. Daar is ze voortdurend mee bezig.</p>
<p>Dat maakt Ca²⁺ een goed signaal. Er hoeft maar een klein beetje vrij te komen, en de concentratie in de cel stijgt in een paar duizendsten van een seconde tot het honderdvoudige. Dat verschil is niet te missen.</p>
<p>Cellen gebruiken Ca²⁺ daarom op veel plekken als schakelaar.</p>
<ul><li>In een zenuwuiteinde laat Ca²⁺ de blaasjes met neurotransmitter versmelten met het membraan.</li>
<li>In een eicel start een golf van Ca²⁺ de ontwikkeling na de bevruchting.</li></ul>`,
    voorkennis: [{ stap: 's-rust', tekst: 'Stap: Rust', waarom: 'Daar staat hoe tropomyosine en troponine de bindingsplaatsen afdekken.' }]
  },
  's-kop': {
    snap: `<p>Een myosinekop werkt als een roeispaan.</p>
<ol><li><b>Inzetten.</b> De kop pakt een bindingsplaats op actine vast.</li>
<li><b>Trekken.</b> De kop klapt om. Het actinefilament schuift een heel klein stukje op.</li>
<li><b>Uitlichten.</b> De kop laat los.</li>
<li><b>Terugzwaaien.</b> De kop gaat terug naar zijn beginstand en pakt een plek verderop vast.</li></ol>
<p>Eén slag verplaatst het actine maar een paar miljoensten van een millimeter. Een dik filament heeft honderden koppen. Samen, slag na slag, geven ze een beweging die je kunt zien.</p>
<p>De richting ligt vast. In elke helft van het sarcomeer trekken de koppen het actine naar het midden. De twee Z-lijnen komen zo naar elkaar toe.</p>`,
    meer: `<p>Hoe kunnen de koppen aan beide kanten naar het midden trekken? Dat volgt uit de bouw van het dikke filament.</p>
<p>Eén molecuul myosine lijkt op een golfclub met twee koppen: een lange staart met aan één uiteinde twee koppen. Een dik filament is een bundel van een paar honderd van die moleculen.</p>
<ul><li>In de linkerhelft wijzen alle staarten naar het midden en alle koppen naar links.</li>
<li>In de rechterhelft is het andersom.</li></ul>
<p>In het midden liggen dus alleen staarten. Daar steken geen koppen uit. De twee helften zijn elkaars spiegelbeeld, en daardoor trekken ze in tegengestelde richting: allebei naar het midden toe.</p>`,
    voorkennis: [{ stap: 's-calcium', tekst: 'Stap: Ca²⁺', waarom: 'Daar staat hoe de bindingsplaatsen op actine vrijkomen.' }]
  },
  's-atp': {
    snap: `<p>ATP doet in deze kringloop twee verschillende dingen, op twee momenten.</p>
<div class="tabelvak"><table><thead><tr><th>moment</th><th>wat ATP doet</th><th>gevolg</th></tr></thead><tbody>
<tr><td>ATP <b>bindt</b> aan de kop</td><td>verandert de vorm van de kop</td><td>de kop laat actine los</td></tr>
<tr><td>ATP wordt <b>gesplitst</b></td><td>levert energie</td><td>de kop zwaait terug en staat gespannen klaar</td></tr></tbody></table></div>
<p>Vergelijk de gespannen kop met een muizenval die is gezet. De energie zit er al in. Zodra de kop een bindingsplaats vastpakt, klapt hij om.</p>
<p>De trekkende slag zelf gebruikt dus geen nieuw ATP. De energie daarvoor is al eerder opgeslagen, bij het splitsen.</p>`,
    meer: `<p>Houd een zware tas stil in je hand. Volgens de natuurkunde verricht je geen arbeid: er beweegt niets. Toch word je moe en warm.</p>
<p>In je spier gebeurt wel van alles. De koppen maken steeds dezelfde kringloop: vastpakken, trekken, loslaten. Elke ronde kost een ATP. Alleen schuiven de filamenten niet op, omdat de tas even hard terugtrekt.</p>
<div class="tabelvak"><table><thead><tr><th>de spier</th><th>voorbeeld</th></tr></thead><tbody>
<tr><td>wordt korter terwijl hij trekt</td><td>een tas optillen</td></tr>
<tr><td>blijft even lang terwijl hij trekt</td><td>een tas stilhouden</td></tr>
<tr><td>wordt langer terwijl hij trekt</td><td>een tas rustig laten zakken</td></tr></tbody></table></div>
<p>In alle drie de gevallen werken de koppen en gebruiken ze ATP.</p>`,
    voorkennis: [{ naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je wat ATP is en hoe een cel het steeds opnieuw maakt.' }]
  },

  /* ---------- Van zenuw naar spier ---------- */
  'z-opdracht': {
    snap: `<p>Een skeletspier doet niets uit zichzelf. Hij trekt alleen samen als een zenuwcel het sein geeft.</p>
<p>De weg van een bewuste beweging loopt over twee zenuwcellen achter elkaar.</p>
<ol><li>Een zenuwcel in de hersenschors stuurt een impuls naar beneden, door het ruggenmerg.</li>
<li>In het ruggenmerg geeft ze het sein door aan een tweede zenuwcel: het motorische neuron.</li>
<li>De uitloper van het motorische neuron verlaat het ruggenmerg en loopt in een zenuw naar de spier.</li></ol>
<p>Zoek de twee cellen op in de tekening.</p>
<p>Het motorische neuron is de laatste schakel. Alles wat de spier moet doen, komt via deze cel binnen.</p>`,
    meer: `<p>Waar de schade zit, bepaalt wat iemand merkt.</p>
<div class="tabelvak"><table><thead><tr><th>schade aan</th><th>gevolg</th></tr></thead><tbody>
<tr><td>het ruggenmerg, bijvoorbeeld bij een dwarslaesie</td><td>De opdracht uit de hersenen komt niet meer aan. De motorische neuronen onder de breuk leven nog. Reflexen via het ruggenmerg werken daar vaak nog wel.</td></tr>
<tr><td>de motorische neuronen zelf</td><td>De spier krijgt helemaal geen impulsen meer. Hij wordt slap en dunner.</td></tr></tbody></table></div>
<p>Dat de spier dunner wordt, laat iets zien. Een spier die geen impulsen krijgt, breekt zijn eigen eiwitten af. Een spier heeft de zenuw dus niet alleen nodig voor de opdracht, maar ook om in stand te blijven.</p>`,
    voorkennis: [{ naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar zie je de route door de hersenen en het ruggenmerg.' }]
  },
  'z-contact': {
    snap: `<p>Het axon en de spiervezel raken elkaar niet. Er zit een smalle spleet tussen. Een impuls kan daar niet overheen springen. Het signaal steekt over als een stof.</p>
<p>Die plek heet een synaps. <i>Neuro</i> betekent zenuw, <i>musculair</i> betekent van de spier.</p>
<p>Twee dingen over de bouw.</p>
<ul><li>Eén axon splitst zich aan het eind in takjes. Elk takje gaat naar een andere spiervezel.</li>
<li>Elke spiervezel heeft maar één zo’n contactplaats, ongeveer in het midden.</li></ul>
<p>In de foto zijn de uitlopers groen. De rode en gele plekjes zijn de contactplaatsen. Tel hoeveel spiervezels je bij één uitloper ziet horen.</p>`,
    meer: `<p>Deze synaps is gebouwd op zekerheid. In de hersenen heeft een zenuwcel vaak het signaal van veel synapsen tegelijk nodig voordat ze zelf een impuls maakt. Bij een spier is dat anders: elke impuls in het axon geeft een impuls in de spiervezel.</p>
<p>Dat komt door overmaat.</p>
<ul><li>Het zenuwuiteinde is groot en geeft per impuls veel meer neurotransmitter af dan nodig is.</li>
<li>Het membraan van de spiervezel is op deze plek diep geplooid. Daardoor passen er miljoenen receptoren.</li></ul>
<p>Er is dus een ruime marge. Ook als een deel van de neurotransmitter zijn doel mist, of een deel van de receptoren niet werkt, komt de opdracht nog door.</p>`
  },
  'z-acetylcholine': {
    snap: `<p>Volg het signaal over de spleet.</p>
<ol><li>De impuls komt aan in het uiteinde van het axon.</li>
<li>Blaasjes met acetylcholine versmelten met het membraan. De stof komt in de spleet.</li>
<li>Acetylcholine bindt aan receptoren op de spiervezel.</li>
<li>Die receptoren zijn eiwitpoorten. Ze gaan open. Er stromen positieve ionen de vezel in.</li>
<li>Daardoor ontstaat een impuls in het membraan van de spiervezel.</li>
<li>Een enzym in de spleet breekt het acetylcholine meteen af.</li></ol>
<p>Het signaal verandert dus twee keer van vorm: van elektrisch naar een stof, en weer terug naar elektrisch.</p>`,
    meer: `<p>De receptor voor acetylcholine op een spier is poort en ontvanger in één eiwit. Bindt de neurotransmitter, dan gaat de poort binnen een duizendste seconde open. Sneller kan een synaps niet werken.</p>
<p>Er bestaat ook een tweede soort receptor voor dezelfde stof. Die is geen poort. Hij zet in de cel een reeks reacties in gang. Dat gaat trager en werkt langer door. Zo’n receptor zit bijvoorbeeld op het hart. Daar maakt acetylcholine de hartslag juist langzamer.</p>
<p>Dezelfde neurotransmitter kan dus de ene spier laten samentrekken en de andere afremmen. Wat een signaalstof doet, wordt bepaald door de receptor, niet door de stof.</p>`,
    voorkennis: [{ naar: '../zenuwcellen/index.html', tekst: 'Zenuwcellen en impulsen', waarom: 'Daar zie je wat een impuls is en hoe een synaps werkt.' }]
  },
  'z-tbuisjes': {
    snap: `<p>Een impuls loopt over het membraan van de spiervezel, aan de buitenkant. De myofibrillen liggen binnenin, sommige diep in het midden. Hoe krijgen die het sein op tijd?</p>
<p>Het membraan van de vezel is op regelmatige afstanden naar binnen gestulpt. Zo ontstaan smalle tunnels die dwars door de vezel lopen: de T-buisjes. De T staat voor transversaal: dwars.</p>
<ul><li>De wand van een T-buisje is gewoon celmembraan.</li>
<li>De impuls loopt over het membraan, dus ook de tunnels in.</li></ul>
<p>Zo komt het sein overal in de vezel bijna tegelijk aan. Alle myofibrillen trekken samen op hetzelfde moment.</p>`,
    meer: `<p>Een T-buisje ligt ingeklemd tussen twee zakjes van het sarcoplasmatisch reticulum. Op die plek gebeurt de overdracht.</p>
<ul><li>In de wand van het T-buisje zit een eiwit dat de spanningsverandering van de impuls voelt.</li>
<li>In de wand van het zakje ernaast zit een poort voor Ca²⁺.</li>
<li>Die twee eiwitten raken elkaar.</li></ul>
<p>Verandert het eerste eiwit van vorm, dan trekt het de poort ernaast letterlijk open. Het is een mechanische koppeling, zonder tussenstof. Dat is een van de redenen dat een skeletspier zo snel reageert.</p>
<p>In het hart zijn de twee eiwitten niet aan elkaar gekoppeld. Daar gaat het sein over met een beetje Ca²⁺ dat van buiten de cel komt.</p>`
  },
  'z-sr': {
    snap: `<p>Het sarcoplasmatisch reticulum is het ER van een spiercel. Het ligt als een net van zakjes om elke myofibril heen. In die zakjes zit de voorraad Ca²⁺.</p>
<ol><li>Een impuls loopt een T-buisje in.</li>
<li>In het SR ernaast gaan poorten open.</li>
<li>Ca²⁺ stroomt uit het SR, van hoge naar lage concentratie. Dat kost geen ATP.</li>
<li>Het Ca²⁺ komt tussen de filamenten.</li></ol>
<p>Zet nu de hele keten achter elkaar:</p>
<p class="uh-som">impuls → T-buisje → SR → Ca²⁺ → troponine → tropomyosine opzij → koppen binden</p>
<p>Elke schakel ken je uit een eerdere stap. Dit is het punt waar ze aan elkaar komen.</p>`,
    meer: `<p>Hoe snel een spier kan samentrekken en weer ontspannen, hangt sterk af van het SR. Hoe meer SR, hoe sneller het Ca²⁺ vrijkomt en weer weg is.</p>
<div class="tabelvak"><table><thead><tr><th>spier</th><th>aandeel SR in de vezel</th><th>hoe snel</th></tr></thead><tbody>
<tr><td>een houdingsspier in je rug</td><td>klein</td><td>traag</td></tr>
<tr><td>een spier die je oog beweegt</td><td>groot</td><td>heel snel</td></tr>
<tr><td>de ratelspier van een ratelslang</td><td>zeer groot</td><td>tientallen keren per seconde, minutenlang</td></tr></tbody></table></div>
<p>Er staat iets tegenover. Ruimte die het SR inneemt, kan niet door myofibrillen worden gebruikt. Een heel snelle spier is daardoor niet sterk.</p>`,
    voorkennis: [{ stap: 'z-tbuisjes', tekst: 'Stap: De diepte in', waarom: 'Daar staat hoe de impuls diep in de vezel komt.' }]
  },
  'z-ontspannen': {
    snap: `<p>Ontspannen gaat niet vanzelf. De spier moet er iets voor doen.</p>
<ol><li>De impulsen stoppen. De poorten in het SR gaan dicht.</li>
<li>Pompen in de wand van het SR brengen Ca²⁺ terug naar binnen. Dat is tegen de concentratie in, en kost dus ATP.</li>
<li>Tussen de filamenten daalt de concentratie Ca²⁺.</li>
<li>Ca²⁺ laat los van troponine.</li>
<li>Tropomyosine schuift weer voor de bindingsplaatsen.</li>
<li>De koppen kunnen niet meer vastpakken.</li></ol>
<p>De filamenten schuiven daarna niet uit zichzelf terug. Iets moet de spier weer lang trekken. Wat dat is, zie je bij het onderdeel Kracht en samenwerking.</p>`,
    meer: `<p>De pompen van het SR werken de hele tijd dat een spier actief is. Bij elke impuls komt er Ca²⁺ vrij, en dat moet meteen weer terug.</p>
<p>Dat kost veel. In een werkende spier gaat naar schatting een kwart tot een derde van het ATP naar deze pompen. De rest gaat vooral naar de myosinekoppen.</p>
<p>In het SR zit een eiwit dat Ca²⁺ losjes vasthoudt. Daardoor past er veel Ca²⁺ in de zakjes, terwijl de concentratie vrij Ca²⁺ er niet te hoog wordt. De pompen hoeven dan minder hard te werken.</p>
<p>Na een zware inspanning duurt het ontspannen langer. De pompen krijgen het Ca²⁺ minder snel weg. Je spieren voelen stijf en traag.</p>`,
    voorkennis: [{ stap: 'z-sr', tekst: 'Stap: Ca²⁺ komt vrij', waarom: 'Daar staat waar het Ca²⁺ vandaan komt.' }]
  },
  'z-hart': {
    snap: `<p>Vergelijk hoe het sein zich verspreidt.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>skeletspier</th><th>hartspier</th></tr></thead><tbody>
<tr><td>krijgt het sein van</td><td>een zenuwuiteinde op elke vezel</td><td>de buurcel</td></tr>
<tr><td>vezels onderling</td><td>van elkaar geïsoleerd</td><td>met elkaar verbonden</td></tr>
<tr><td>gevolg</td><td>je kunt een deel van de spier laten werken</td><td>het is alles of niets</td></tr></tbody></table></div>
<p>Een <b>gap junction</b> is een heel klein kanaaltje van eiwit. Het loopt van het grondplasma van de ene cel rechtstreeks naar dat van de volgende. Ionen kunnen erdoor.</p>
<p>Voor het hart is dat nodig. Een kamer die maar half samentrekt, pompt geen bloed weg.</p>`,
    meer: `<p>Een skeletspier kan een tetanus maken: een aanhoudende samentrekking door impulsen snel achter elkaar. Voor het hart zou dat dodelijk zijn. Een hart dat samengetrokken blijft, vult zich niet meer.</p>
<p>De hartspier kan het ook niet. Dat komt door de impuls zelf.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>skeletspier</th><th>hartspier</th></tr></thead><tbody>
<tr><td>duur van de impuls</td><td>een paar duizendste seconde</td><td>ongeveer een kwart seconde</td></tr>
<tr><td>nieuwe impuls mogelijk</td><td>terwijl de vezel nog samentrekt</td><td>pas als de cel alweer ontspant</td></tr></tbody></table></div>
<p>In het hart duurt de impuls bijna even lang als de samentrekking. Zolang een impuls bezig is, kan er geen nieuwe beginnen. Elke hartslag wordt dus gevolgd door ontspanning.</p>`,
    voorkennis: [{ naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar zie je waar de impuls in het hart begint en hoe hij zich verspreidt.' }]
  },
  'z-hartfoto': { geen: 'Kijkopdracht bij een foto. Wat je ziet, staat in de tekst onder de foto.' },

  /* ---------- Kracht en samenwerking ---------- */
  'k-eenheid': {
    snap: `<p>Een motorisch neuron heeft één axon. Vlak bij de spier splitst dat axon zich in takjes. Elk takje eindigt op een eigen spiervezel.</p>
<ul><li>Komt er een impuls, dan gaat die alle takjes in.</li>
<li>Alle spiervezels van dit neuron trekken dus tegelijk samen.</li>
<li>Een deel ervan laten werken kan niet.</li></ul>
<p>Daarom is dit de kleinste <i>eenheid</i> die je lichaam kan aansturen: het is alles of niets.</p>
<p>De vezels van één eenheid liggen niet bij elkaar. Ze liggen verspreid door de spier, tussen vezels van andere eenheden. In het beeld zie je dat aan de kleuren.</p>
<p>Een eenheid kan klein of groot zijn: van een handvol vezels tot meer dan duizend.</p>`,
    meer: `<p>Wat gebeurt er als motorische neuronen afsterven? Dat is goed bekend van polio, een ziekte door een virus dat deze cellen aantast.</p>
<p>De spiervezels van een dode zenuwcel krijgen geen impulsen meer. Ze geven dan zelf een stof af die zenuwuitlopers aantrekt. Een overlevend neuron in de buurt laat extra takjes uitgroeien en neemt de verweesde vezels over.</p>
<p>De spier kan zo een deel van zijn kracht terugkrijgen. Het heeft een prijs.</p>
<ul><li>De eenheden zijn groter geworden. De kracht is minder fijn te regelen.</li>
<li>De overgebleven neuronen moeten jarenlang veel meer vezels onderhouden. Tientallen jaren later kunnen ze dat soms niet meer volhouden.</li></ul>`,
    voorkennis: [{ stap: 'z-contact', tekst: 'Stap: Contact', waarom: 'Daar staat hoe één axon contact maakt met meer spiervezels.' }]
  },
  'k-meer': {
    snap: `<p>Eén spiervezel kan niet <i>een beetje</i> samentrekken op een impuls. Hoe til je dan de ene keer een veertje op en de andere keer een volle tas?</p>
<p>Je lichaam kiest hoeveel eenheden meedoen. Een voorbeeld met verzonnen getallen: een spier heeft eenheden van 10, 50 en 200 vezels.</p>
<div class="tabelvak"><table><thead><tr><th>actief</th><th>aantal vezels</th></tr></thead><tbody>
<tr><td>één eenheid</td><td>10</td></tr>
<tr><td>twee eenheden</td><td>10 + 50 = 60</td></tr>
<tr><td>alle drie</td><td>10 + 50 + 200 = 260</td></tr></tbody></table></div>
<p>Meer eenheden betekent meer vezels die tegelijk trekken, en dus meer kracht.</p>
<p>Schakel bij <i>Vrij proberen</i> zelf eenheden in en kijk naar de kracht.</p>`,
    meer: `<p>Begin je met krachttraining, dan word je in de eerste weken snel sterker. Je spieren zijn dan nog nauwelijks dikker geworden. Waar komt de winst vandaan?</p>
<p>Uit het zenuwstelsel. Een ongetrainde persoon kan bij een maximale inspanning niet al zijn motorische eenheden tegelijk inschakelen. Door te oefenen leert het zenuwstelsel:</p>
<ul><li>meer eenheden tegelijk te activeren;</li>
<li>ze sneller achter elkaar impulsen te sturen;</li>
<li>de spieren die tegenwerken beter te laten ontspannen.</li></ul>
<p>Pas na een aantal weken gaan de spiervezels zelf meetellen. Ze worden dikker doordat er myofibrillen bij komen.</p>
<p>Kracht is dus niet alleen een eigenschap van de spier. Het is ook een vaardigheid van het zenuwstelsel.</p>`,
    voorkennis: [{ stap: 'k-eenheid', tekst: 'Stap: Motorische eenheid', waarom: 'Daar staat wat een motorische eenheid is.' }]
  },
  'k-summatie': {
    snap: `<p>Eén impuls geeft één korte samentrekking: de spanning loopt op en zakt weer weg. Dat heet een trekking.</p>
<p>Komt de volgende impuls pas als de vezel weer helemaal is ontspannen, dan krijg je twee losse trekkingen van dezelfde hoogte.</p>
<p>Komt de volgende impuls eerder, terwijl de spanning nog niet terug is bij nul, dan begint de tweede trekking bovenop de rest van de eerste. De top komt hoger uit.</p>
<p>Bekijk dezelfde vezel bij steeds meer impulsen per seconde. Let op het moment waarop een nieuwe trekking begint: vanaf nul, of bovenop de vorige? De stippellijnen zijn de trekkingen apart, de dikke lijn is wat de vezel echt doet. De getallen zijn een voorbeeld en de tijd is vertraagd.</p>
<div data-uh-anim="impulsen-optellen"></div>
<p>Let op wat er <b>niet</b> verandert. De impuls zelf wordt niet groter. Een impuls is altijd even sterk. Het is de <b>spanning</b> in de spier die optelt.</p>
<p>Je lichaam heeft dus twee knoppen voor kracht: het aantal eenheden, en het aantal impulsen per seconde.</p>`,
    meer: `<p>Hoe snel impulsen op elkaar moeten volgen om op te tellen, verschilt per spier. Het hangt af van hoe lang één trekking duurt.</p>
<div class="tabelvak"><table><thead><tr><th>spier</th><th>duur van één trekking</th></tr></thead><tbody>
<tr><td>een spier die het oog beweegt</td><td>ongeveer een honderdste seconde</td></tr>
<tr><td>een kuitspier voor de houding</td><td>ongeveer een tiende seconde</td></tr></tbody></table></div>
<p>Bij de trage kuitspier tellen impulsen al op bij een lage frequentie. De snelle oogspier is tussen twee impulsen steeds alweer ontspannen. Daar zijn veel meer impulsen per seconde voor nodig.</p>
<p>Dat past bij de taak. Je ogen moeten razendsnel van richting kunnen veranderen. Je kuit moet vooral lang en zuinig spanning houden.</p>`
  },
  'k-tetanus': {
    snap: `<p>Voer het aantal impulsen per seconde stap voor stap op. Kijk wat de vezel doet <b>tussen</b> twee impulsen: helemaal ontspannen, voor een deel, of niet meer.</p>
<div data-uh-anim="impulsen-optellen"></div>
<p>De getallen zijn een voorbeeld en de tijd is vertraagd. De stippellijnen zijn de trekkingen apart, de dikke lijn is wat de vezel echt doet. Onderaan trekt de vezel aan een veer: eerst met schokken, aan het eind gelijkmatig.</p>
<p>De hoge, vlakke lijn is de gladde tetanus. De spier trekt dan gelijkmatig, zonder schokken.</p>
<p>Het woord <i>tetanus</i> betekent hier alleen: aanhoudende samentrekking. Het is gewoon hoe je spieren werken. Het is ook de naam van een ziekte, maar daar gaat deze stap niet over.</p>`,
    meer: `<p>Bij gewoon bewegen helpt er nog iets mee om de beweging vloeiend te maken. De motorische eenheden van een spier krijgen hun impulsen niet op precies hetzelfde moment.</p>
<p>Elke eenheid op zich geeft een spanning die een beetje schommelt. Maar terwijl de ene eenheid net iets inzakt, zit de andere net op een top. Tel je ze bij elkaar op, dan middelen de schommelingen elkaar uit. De kracht van de hele spier is vlak.</p>
<p>Je merkt het als het systeem tegen zijn grens aan zit. Bij grote vermoeidheid of bij een heel zware last gaan de eenheden meer gelijk lopen. De schommelingen tellen dan op in plaats van uit te middelen. Je spier gaat trillen.</p>`,
    voorkennis: [{ stap: 'k-summatie', tekst: 'Stap: Meer impulsen', waarom: 'Daar staat hoe twee trekkingen bij elkaar optellen.' }]
  },
  'k-tonus': {
    snap: `<p>Een ontspannen spier is nooit helemaal slap. Er is altijd een lichte, constante spanning: de tonus.</p>
<p>Zo werkt het. Op elk moment is een klein deel van de motorische eenheden actief. Na korte tijd stopt die groep en neemt een andere groep het over. De spanning van de hele spier blijft gelijk.</p>
<p>Waar is het goed voor?</p>
<ul><li>Het houdt je rechtop. Zonder tonus in je nek zakt je hoofd op je borst.</li>
<li>Het houdt je gewrichten stevig bij elkaar.</li>
<li>De spier staat klaar. Hij hoeft bij een beweging niet eerst strak te komen.</li></ul>
<p>Je merkt het aan iemand die in de trein in slaap valt. De tonus zakt weg en het hoofd valt opzij.</p>`,
    meer: `<p>De tonus wordt geregeld door een reflex. In elke spier liggen voelers die meten hoe ver de spier is uitgerekt.</p>
<ol><li>De spier rekt een beetje uit, bijvoorbeeld doordat je hoofd iets naar voren zakt.</li>
<li>De voelers sturen impulsen naar het ruggenmerg.</li>
<li>Daar gaan de motorische neuronen van dezelfde spier meer impulsen afgeven.</li>
<li>De spier spant iets aan en komt terug op zijn oude lengte.</li></ol>
<p>Dit gaat de hele dag door zonder dat je het merkt. De hersenen stellen alleen in hoe gevoelig de reflex is.</p>
<p>In de slaap wordt die gevoeligheid omlaag gezet. Tijdens dromen staat de tonus van bijna alle skeletspieren zelfs vrijwel uit.</p>`,
    voorkennis: [{ naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar zie je hoe een reflex via het ruggenmerg loopt.' }]
  },
  'k-vezeltypen': {
    snap: `<p>Zet de twee typen naast elkaar. Je vindt ze ook in Binas 90B.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>langzame vezels</th><th>snelle vezels</th></tr></thead><tbody>
<tr><td>myosinekoppen splitsen ATP</td><td>traag</td><td>snel</td></tr>
<tr><td>mitochondriën</td><td>veel</td><td>weinig</td></tr>
<tr><td>haarvaten eromheen</td><td>veel</td><td>weinig</td></tr>
<tr><td>ATP komt vooral uit</td><td>afbraak met zuurstof</td><td>glycolyse</td></tr>
<tr><td>vermoeid</td><td>laat</td><td>snel</td></tr>
<tr><td>goed in</td><td>houding, duurloop</td><td>sprinten, springen</td></tr></tbody></table></div>
<p>Elk type is een pakket van eigenschappen die bij elkaar passen. Een vezel die lang moet werken, heeft zuurstof en mitochondriën nodig. Een vezel die hard moet werken, heeft snel veel ATP nodig.</p>`,
    meer: `<p>Iedereen heeft een mengsel van beide typen. De verhouding verschilt per spier en per persoon.</p>
<ul><li>In de beenspieren van topmarathonlopers is vaak rond de vier vijfde van de vezels langzaam.</li>
<li>Bij topsprinters is het ongeveer andersom.</li></ul>
<p>Die verhouding is voor een groot deel aangeboren. Training verandert vooral de eigenschappen binnen een type.</p>
<div class="tabelvak"><table><thead><tr><th>training</th><th>wat er verandert</th></tr></thead><tbody>
<tr><td>duurtraining</td><td>meer mitochondriën en haarvaten, ook in snelle vezels</td></tr>
<tr><td>krachttraining</td><td>dikkere vezels, vooral de snelle</td></tr></tbody></table></div>
<p>Van een langzame vezel een snelle maken, of omgekeerd, lukt met training bijna niet.</p>`,
    voorkennis: [{ naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je het verschil tussen ATP maken met en zonder zuurstof.' }]
  },
  'k-antagonist': {
    snap: `<p>Een spier kan maar één ding: korter worden en daarbij trekken. Duwen kan hij niet. Na het samentrekken blijft hij kort, tot iets hem weer lang trekt.</p>
<p>Daarom werken spieren in paren aan weerszijden van een gewricht. Neem je knie.</p>
<div class="tabelvak"><table><thead><tr><th>beweging</th><th>trekt samen</th><th>wordt uitgerekt</th></tr></thead><tbody>
<tr><td>knie strekken</td><td>de spier aan de voorkant van je bovenbeen</td><td>de spieren aan de achterkant</td></tr>
<tr><td>knie buigen</td><td>de spieren aan de achterkant</td><td>de spier aan de voorkant</td></tr></tbody></table></div>
<p>De twee zijn elkaars <b>antagonist</b>: tegenspeler. De ene maakt de beweging, de andere maakt haar ongedaan.</p>
<p>De spier die wordt uitgerekt, moet daarbij ontspannen zijn.</p>`,
    meer: `<p>Antagonisten werken niet altijd om de beurt. Soms spannen ze tegelijk aan.</p>
<p>Dat doe je als een gewricht stil en stevig moet zijn. Houd je een volle kop thee recht voor je, dan trekken de buigers en de strekkers van je elleboog en pols allebei. Het gewricht staat klem tussen twee krachten. Het beweegt niet, maar het is stijf.</p>
<p>Daarnaast zijn er spieren die elkaar helpen. Bij het buigen van je elleboog doet niet alleen de biceps het werk. Twee andere spieren trekken mee. Zulke helpers heten synergisten.</p>
<p>Een beweging is dus bijna nooit het werk van één spier. Het zenuwstelsel stuurt steeds een hele groep aan, elk met de juiste kracht op het juiste moment.</p>`
  },
  'k-slokdarm': {
    snap: `<p>In de wand van de slokdarm liggen twee lagen spierweefsel. De vezels lopen in een andere richting. Bovenin is het vooral dwarsgestreept, onderin glad spierweefsel.</p>
<div class="tabelvak"><table><thead><tr><th>laag</th><th>de vezels lopen</th><th>bij samentrekken wordt de buis</th></tr></thead><tbody>
<tr><td>kringspieren</td><td>rond de buis</td><td>nauwer</td></tr>
<tr><td>lengtespieren</td><td>in de lengte van de buis</td><td>korter en wijder</td></tr></tbody></table></div>
<p>Hier zijn geen botten om aan te trekken. De twee lagen rekken elkaar uit. Trekt de ene laag samen, dan wordt de andere langer.</p>
<p>Door de lagen op de juiste plek en het juiste moment te laten werken, loopt er een golf door de wand. Die golf duwt het voedsel verder.</p>
<p>Kijk in de animatie welke laag waar samentrekt.</p>`,
    meer: `<p>Een regenworm beweegt met precies hetzelfde principe. Hij heeft geen botten, maar wel een kringspierlaag en een lengtespierlaag om zijn hele lijf.</p>
<p>Zijn lijf is verdeeld in segmenten gevuld met vocht. Vocht laat zich niet samenpersen. Het werkt daardoor als een skelet.</p>
<ul><li>Trekken de kringspieren van een segment samen, dan wordt het dun en lang. De kop schuift naar voren.</li>
<li>Trekken de lengtespieren samen, dan wordt het segment kort en dik. Het zet zich vast in de gang.</li></ul>
<p>Een golf van die twee bewegingen loopt van voor naar achter over het dier.</p>
<p>Jouw tong werkt op een verwante manier. Het is een spier zonder bot, met vezels in drie richtingen.</p>`,
    voorkennis: [{ stap: 'k-antagonist', tekst: 'Stap: Antagonisten', waarom: 'Daar staat waarom een spier een tegenspeler nodig heeft.' }]
  },

  /* ---------- Soorten bindweefsel ---------- */
  'w-tussencelstof': {
    snap: `<p>Bij de meeste weefsels bepalen de cellen wat het weefsel kan. Bij bindweefsel is dat anders. Daar doet de tussencelstof het werk.</p>
<p>Vergelijk het met een gebouw van gewapend beton. De bouwvakkers hebben het gemaakt, maar het gebouw staat overeind door het beton en het staal.</p>
<p>De tussencelstof heeft twee ingrediënten.</p>
<ul><li><b>Vezels</b> van eiwit.</li>
<li>Een <b>grondstof</b> daartussen. Die kan waterig zijn, een stevige gel, of hard door kalk.</li></ul>
<p>Welke vezels er zijn, hoe ze liggen en wat ertussen zit, verschilt per soort bindweefsel. Dat verschil bepaalt de eigenschappen. De volgende stappen laten ze één voor één zien.</p>`,
    meer: `<p>De tussencelstof lijkt dood materiaal, maar ze wordt voortdurend vernieuwd. De cellen die erin liggen, breken oud materiaal af en maken nieuw.</p>
<p>Elk soort bindweefsel heeft daarvoor zijn eigen cellen: andere in een pees dan in kraakbeen of bot.</p>
<p>Het tempo verschilt sterk.</p>
<div class="tabelvak"><table><thead><tr><th>weefsel</th><th>vernieuwing</th></tr></thead><tbody>
<tr><td>bot</td><td>ongeveer een tiende per jaar</td></tr>
<tr><td>pees</td><td>heel langzaam: de kern van een pees wordt na je groei nauwelijks meer vervangen</td></tr></tbody></table></div>
<p>Dat verklaart waarom het ene weefsel zich goed aanpast aan belasting en het andere bij schade lang nodig heeft.</p>`,
    voorkennis: [{ stap: 'b-bindweefsel', tekst: 'Stap: Bindweefsel', waarom: 'Daar staat wat bindweefsel is en waar het in een spier zit.' }]
  },
  'w-pees': {
    snap: `<p>Collageen is sterk als je eraan trekt, in de lengte van de vezel. Dwars op de vezel is het veel zwakker. De richting van de vezels doet er dus toe.</p>
<p>Vergelijk een touw met een vilten lap. In een touw liggen alle draden in de lengte. Het is heel sterk als je aan de uiteinden trekt. In vilt liggen de draden kriskras. Het is in elke richting een beetje sterk, maar nergens heel sterk.</p>
<p>Aan een pees wordt altijd in dezelfde richting getrokken: van spier naar bot. Alle vezels liggen daarom in die richting. Elke vezel draagt mee.</p>
<p>Trek bij <i>Vrij proberen</i> aan de pees en vergelijk met de andere weefsels.</p>`,
    meer: `<p>Een band lijkt op een pees, maar is net iets anders gebouwd.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>pees</th><th>band</th></tr></thead><tbody>
<tr><td>richting van de vezels</td><td>bijna allemaal gelijk</td><td>meer afwisselend</td></tr>
<tr><td>elastine</td><td>heel weinig</td><td>iets meer</td></tr>
<tr><td>de kracht komt uit</td><td>één richting</td><td>wisselende richtingen</td></tr></tbody></table></div>
<p>Een gewricht beweegt en draait. De krachten op een band komen daardoor niet steeds uit dezelfde hoek. Een band heeft daarom vezels in meer richtingen en geeft iets meer mee.</p>
<p>De bouw volgt dus uit de belasting. Dat geldt voor al het bindweefsel: de cellen leggen de vezels neer in de richting waarin er aan het weefsel wordt getrokken.</p>`,
    voorkennis: [{ stap: 'b-collageen', tekst: 'Stap: Collageen', waarom: 'Daar staat hoe een pees uit collageen is opgebouwd.' }]
  },
  'w-huid': { geen: 'Kijkopdracht bij een foto. De uitleg over elastine volgt in de volgende stap.' },
  'w-terugveren': {
    snap: `<p>De twee soorten vezels in de lederhuid hebben elk een eigen taak. Vergelijk ze met een elastiek en een touw dat slap hangt.</p>
<div class="tabelvak"><table><thead><tr><th>vezel</th><th>lijkt op</th><th>wat het doet</th></tr></thead><tbody>
<tr><td>elastine</td><td>een elastiek</td><td>rekt ver uit en trekt daarna terug</td></tr>
<tr><td>collageen</td><td>een touw met speling</td><td>doet eerst niets. Staat het strak, dan houdt het tegen.</td></tr></tbody></table></div>
<p>Trek je een beetje aan je huid, dan werkt alleen het elastiek. Trek je harder, dan komt het touw strak te staan. Verder gaat het niet.</p>
<p>Samen geven ze een huid die meegeeft bij bewegen, weer glad trekt, en niet scheurt.</p>`,
    meer: `<p>Elastine wordt vooral aangemaakt tijdens de groei. Daarna maken de cellen er nog maar heel weinig van. De elastine in je huid en je slagaders moet dus een leven lang mee.</p>
<p>In de loop der jaren raken de vezels beschadigd en worden ze niet vervangen. De huid veert minder goed terug. Er komen rimpels.</p>
<p>Uv-straling van de zon versnelt dat. Ze beschadigt de vezels en zet enzymen aan die collageen afbreken. Huid die veel zon heeft gehad, is daardoor eerder gerimpeld dan huid die bedekt was. Vergelijk bij een ouder iemand de rug van de hand met de binnenkant van de bovenarm.</p>
<p>Hetzelfde verlies aan elastine maakt slagaders op hoge leeftijd stugger.</p>`
  },
  'w-kraakbeen': {
    snap: `<p>De gel van kraakbeen bestaat uit grote moleculen die veel water vasthouden. Ze zijn negatief geladen en trekken water aan, zoals een spons.</p>
<p>Door al dat water wil de gel opzwellen. Een net van collageenvezels houdt hem in bedwang. De gel duwt naar buiten, het net trekt naar binnen. Dat geeft een stevig, veerkrachtig kussen.</p>
<p>Vergelijk het met een fietsband: de lucht duwt, het rubber houdt tegen. Samen dragen ze je gewicht.</p>
<p>Waar vind je kraakbeen?</p>
<ul><li>op de uiteinden van botten in een gewricht;</li>
<li>in je neus en oorschelp;</li>
<li>als ringen in je luchtpijp;</li>
<li>tussen je wervels.</li></ul>`,
    meer: `<p>Er zijn drie soorten kraakbeen. Ze verschillen in de vezels die in de gel liggen.</p>
<ul><li><b>Glasachtig kraakbeen</b> heeft fijn collageen. Het is glad en stevig. Je vindt het op gewrichtsvlakken, in de luchtpijp en in de neus.</li>
<li><b>Elastisch kraakbeen</b> heeft ook elastine. Het buigt en veert terug. Je vindt het in de oorschelp en het strotklepje.</li>
<li><b>Vezelig kraakbeen</b> heeft veel dik collageen. Het kan tegen trek en druk. Je vindt het in de tussenwervelschijven en de meniscus.</li></ul>
<p>Buig je oorschelp om en laat los: hij springt terug. Dat is de elastine.</p>
<p>Het skelet van een embryo is eerst helemaal van glasachtig kraakbeen. Later wordt het grootste deel vervangen door bot.</p>`
  },
  'w-schokken': {
    snap: `<p>Kraakbeen werkt als een natte spons onder een deksel.</p>
<ol><li>Je zet je voet neer. Er komt druk op het kraakbeen in je knie.</li>
<li>Het water in de gel wordt langzaam naar buiten geperst. Dat kost tijd, en juist daardoor wordt de schok gedempt.</li>
<li>De druk gaat eraf. De gel zuigt het water terug.</li></ol>
<p>Dat in- en uitstromen heeft een tweede nut. Kraakbeen heeft geen bloedvaten. Zuurstof en voedingsstoffen moeten uit het gewrichtsvocht komen. Met het water dat terugstroomt, komen ze mee.</p>
<p>Bewegen werkt voor kraakbeen dus als een pomp. Afwisselend belasten en ontlasten houdt het gevoed.</p>`,
    meer: `<p>Je bent ’s avonds een tot twee centimeter korter dan ’s ochtends. Dat komt door je tussenwervelschijven.</p>
<p>Overdag draagt je wervelkolom je gewicht. De schijven worden samengedrukt en verliezen langzaam water. ’s Nachts lig je. De druk is eraf, en de schijven nemen het water weer op.</p>
<p>Astronauten zijn in de ruimte een paar centimeter langer. Zonder zwaartekracht worden hun schijven nooit samengedrukt.</p>
<p>Bij artrose wordt het kraakbeen in een gewricht dunner en ruwer. De gel houdt minder water vast en dempt minder goed. Uiteindelijk kan bot op bot komen. Dat doet pijn, want in bot zitten zenuwen en in kraakbeen niet.</p>`,
    voorkennis: [{ stap: 'w-kraakbeen', tekst: 'Stap: Kraakbeen', waarom: 'Daar staat hoe de gel van kraakbeen water vasthoudt.' }]
  },
  'w-bot': {
    snap: `<p>Bot lijkt dood, als steen. Het is levend weefsel. Er liggen cellen in, en die hebben voeding nodig.</p>
<p>Dat is lastig, want door kalk kan geen stof diffunderen. Bot lost het zo op.</p>
<ul><li>Door het bot lopen kanalen met bloedvaten. Dat zijn de grote openingen in de foto.</li>
<li>Elke botcel ligt in een eigen holte in de kalk. Dat zijn de donkere vlekjes.</li>
<li>Vanuit elke holte lopen heel fijne gangetjes naar de buren. Daarin liggen de uitlopers van de cel.</li></ul>
<p>Via die uitlopers geven botcellen stoffen aan elkaar door, van het bloedvat tot de verste cel.</p>
<p>Zoek in de foto een donker vlekje en volg de fijne lijntjes eromheen.</p>`,
    meer: `<p>Bot wordt je hele leven afgebroken en opnieuw opgebouwd. Twee soorten cellen werken daarbij tegen elkaar in.</p>
<ul><li>De ene soort lost bot op.</li>
<li>De andere soort maakt nieuw bot.</li></ul>
<p>De botcellen in hun holtes voelen hoe zwaar het bot wordt belast. Ze geven signalen af die de balans verschuiven.</p>
<div class="tabelvak"><table><thead><tr><th>situatie</th><th>gevolg</th></tr></thead><tbody>
<tr><td>een bot wordt veel belast</td><td>het wordt dikker en dichter. De slagarm van een tennisser heeft zwaardere botten dan de andere arm.</td></tr>
<tr><td>een bot wordt niet belast</td><td>het wordt dunner. Een astronaut verliest in de ruimte elke maand botmassa.</td></tr></tbody></table></div>
<p>Op hoge leeftijd wint de afbraak het vaak. De botten worden brozer.</p>`
  },
  'w-hardtaai': {
    snap: `<p>Twee proeven laten zien wat elk ingrediënt doet.</p>
<div class="tabelvak"><table><thead><tr><th>proef</th><th>wat overblijft</th><th>het bot is nu</th></tr></thead><tbody>
<tr><td>een kippenbotje een paar dagen in azijn leggen: de kalk lost op</td><td>collageen</td><td>buigzaam als rubber</td></tr>
<tr><td>een botje sterk verhitten: het collageen verbrandt</td><td>kalk</td><td>hard, maar het verkruimelt</td></tr></tbody></table></div>
<p>Geen van beide is op zichzelf goed genoeg. Samen wel.</p>
<p>Vergelijk het met gewapend beton. Beton kan goed tegen druk, maar scheurt als je eraan trekt. Staal kan goed tegen trek. In bot is kalk het beton en collageen het staal.</p>`,
    meer: `<p>De verhouding tussen kalk en collageen verandert met de leeftijd. Dat zie je aan hoe een bot breekt.</p>
<ul><li>Bij een kind bevat bot naar verhouding veel collageen. Het bot buigt eerst en knakt dan aan één kant, als een verse tak. Zo’n breuk heet een twijgbreuk.</li>
<li>Bij een oudere is het bot brosser. Het breekt helemaal door, soms in meer stukken.</li></ul>
<p>De kalk in bot is een verbinding van calcium en fosfaat. Bot is daarmee ook de voorraadkast voor calcium. Daalt de calciumconcentratie in het bloed, dan zorgt een hormoon ervoor dat er een beetje bot wordt opgelost.</p>
<p>Dat heeft voorrang. Spieren en zenuwen werken niet zonder calcium in het bloed. Het skelet levert dan in.</p>`,
    voorkennis: [{ stap: 'w-bot', tekst: 'Stap: Bot', waarom: 'Daar staat hoe bot is opgebouwd en dat er levende cellen in zitten.' }]
  },
  'w-vet': {
    snap: `<p>Vetweefsel is een buitenbeentje onder de bindweefsels. Hier doen de cellen zelf het werk.</p>
<p>Een vetcel is bijna helemaal gevuld met één grote druppel vet. De kern en het grondplasma zijn naar de rand geduwd. Tussen de cellen zit alleen een dun net van vezels en veel haarvaten.</p>
<div class="tabelvak"><table><thead><tr><th>taak</th><th>voorbeeld</th></tr></thead><tbody>
<tr><td>energie bewaren</td><td>onderhuids vet, buikvet</td></tr>
<tr><td>warmte vasthouden</td><td>de vetlaag onder de huid</td></tr>
<tr><td>stoten dempen</td><td>onder je hiel, achter je oogbol, rond je nieren</td></tr></tbody></table></div>
<p>Het vet onder je hiel wordt ook bij honger gespaard. Het is geen voorraad. Het is een kussen.</p>`,
    meer: `<p>Vetweefsel is meer dan een opslagplaats. Het geeft hormonen af aan het bloed.</p>
<p>Het bekendste is leptine. Vetcellen maken er meer van naarmate ze voller zijn. Het werkt als een peilstok.</p>
<ol><li>Er is veel vet opgeslagen. De vetcellen geven veel leptine af.</li>
<li>Leptine bereikt de hersenen.</li>
<li>De hersenen remmen de honger en verhogen het energieverbruik.</li></ol>
<p>Neemt de voorraad af, dan daalt het leptine en krijg je meer honger.</p>
<p>Dit is een regelkring met negatieve terugkoppeling. Ze verklaart waarom afvallen moeilijk vol te houden is. Het lichaam verdedigt zijn voorraad: met minder vet is er minder leptine, en dus meer honger.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je hoe een regelkring met negatieve terugkoppeling werkt.' }]
  },

  vervolg: [
    { naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je hoe een spiercel het ATP maakt dat de myosinekoppen en de pompen gebruiken.' },
    { naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar ga je verder met de aansturing: van hersenen en ruggenmerg naar de spier.' },
    { naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar zie je de hartspier aan het werk als pomp.' }
  ]
};
