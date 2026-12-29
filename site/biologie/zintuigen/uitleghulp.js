/* Zintuigen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { scherpstelAnimatie } from './scherpstellen.js';

const CELLEN = { naar: '../zenuwcellen/index.html', tekst: 'Zenuwcellen en impulsen' };
const STELSEL = { naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen' };
/* Animatie bij Scherpstellen: kringspier, lensbandjes en lens samen, van ver naar dichtbij (zie ./scherpstellen.js). Eigen getallen uit een rekenmodel. */
scherpstelAnimatie('scherpstellen');
export const HULP = {
  /* ---------- Van prikkel naar impuls ---------- */
  'p-adequaat': {
    snap: `<p><b>Adequaat</b> betekent passend. Elke zintuigcel is een specialist: hij is gebouwd om één vorm van energie om te zetten in een elektrisch signaal.</p>
<ul><li>Een <b>prikkel</b> is een verandering in je omgeving of in je lichaam: licht, een trilling, een stof, warmte.</li>
<li>Een <b>zintuigcel</b> zet die prikkel om in een verandering van zijn membraanpotentiaal.</li>
<li>Is die verandering groot genoeg, dan ontstaan er <b>impulsen</b> in een zenuwcel.</li></ul>
<p>Voor de hersenen zijn alle impulsen gelijk. Wat je ervaart, hangt af van het gebied waar ze aankomen. Impulsen uit de gehoorzenuw worden altijd geluid, die uit de oogzenuw altijd licht.</p>`,
    meer: `<p>Zintuigcellen worden ingedeeld naar de soort prikkel.</p>
<div class="tabelvak"><table><thead><tr><th>soort</th><th>reageert op</th><th>waar</th></tr></thead><tbody>
<tr><td>mechanoreceptor</td><td>vervorming: druk, rek, trilling</td><td>huid, oor, spieren</td></tr>
<tr><td>chemoreceptor</td><td>een stof</td><td>neus, tong, slagaders</td></tr>
<tr><td>fotoreceptor</td><td>licht</td><td>netvlies</td></tr>
<tr><td>thermoreceptor</td><td>warmte of kou</td><td>huid, hypothalamus</td></tr></tbody></table></div>
<p>Wat een dier kan waarnemen, hangt af van welke zintuigcellen het heeft. Bijen zien ultraviolet licht. Sommige slangen hebben thermoreceptoren waarmee ze de warmte van een muis "zien". Haaien voelen de zwakke elektrische velden van spieren van een prooi.</p>`,
    voorkennis: [{ ...CELLEN, waarom: 'Daar zie je wat een membraanpotentiaal is en hoe een impuls ontstaat.' }]
  },
  'p-drempel': {
    snap: `<p>Een impuls is alles of niets. Hij is er, of hij is er niet. Hij kan niet groter of kleiner zijn.</p>
<p>Hoe geeft een zintuig dan door dat een prikkel sterk is? Met het <b>aantal</b> impulsen per seconde.</p>
<div class="tabelvak"><table><thead><tr><th>prikkel</th><th>impulsen</th></tr></thead><tbody>
<tr><td>onder de drempel</td><td>geen</td></tr><tr><td>net erboven</td><td>een paar per seconde</td></tr><tr><td>sterk</td><td>veel per seconde</td></tr></tbody></table></div>
<p>Vergelijk het met morse op een toeter. Elke toon klinkt even hard. De boodschap zit in het ritme.</p>
<p>Een sterke prikkel bereikt bovendien meer zintuigcellen. De hersenen krijgen dan impulsen via meer zenuwcellen tegelijk.</p>`,
    meer: `<p>Er zit een grens aan. Na elke impuls is een stukje membraan heel even niet prikkelbaar. Meer dan enkele honderden impulsen per seconde lukt daardoor niet.</p>
<p>Toch kun je verschillen waarnemen over een enorm bereik: van een fluistering tot een straaljager. Dat kan doordat zintuigen niet rechtlijnig reageren. Maak je een prikkel tien keer zo sterk, dan komen er niet tien keer zoveel impulsen, maar een vast aantal extra.</p>
<p>Daarom merk je één kaars op in een donkere kamer, maar niet in de zon. Het gaat om de verhouding tot wat er al was.</p>`,
    voorkennis: [{ ...CELLEN, waarom: 'Daar zie je waarom elke impuls even groot is en wat de drempel is.' }]
  },
  'p-chemisch': {
    snap: `<p>De geurstof gaat de cel niet in. Ze blijft buiten en geeft alleen een signaal af, zoals een vinger op een deurbel.</p>
<ol><li>De geurstof past op een <b>receptor</b> in het membraan.</li>
<li>De receptor verandert van vorm en zet in de cel een enzym aan.</li>
<li>Dat enzym maakt veel kleine moleculen: de <b>second messenger</b>, de tweede boodschapper. De geurstof zelf was de eerste.</li>
<li>De second messenger zet ionkanalen open. Positieve ionen stromen naar binnen.</li>
<li>De membraanpotentiaal stijgt. Boven de drempel ontstaan impulsen.</li></ol>
<p>Bij stap 3 zit de versterking: één enzym maakt heel veel boodschappers.</p>`,
    meer: `<p>Mensen hebben ongeveer 400 verschillende geurreceptoren. Elke reukcel maakt er maar één van. Toch kun je veel meer dan 400 geuren onderscheiden.</p>
<p>Dat kan doordat één geurstof op meerdere receptoren past, op de ene goed en op de andere matig. Elke geur geeft zo een eigen <b>patroon</b> van actieve cellen. De hersenen herkennen het patroon, zoals je een akkoord herkent aan de combinatie van toetsen.</p>
<p>Een hond heeft ongeveer twee keer zoveel soorten receptoren en een veel groter reukslijmvlies.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar werkt een hormoon op dezelfde manier: receptor buiten, second messenger binnen.' }]
  },
  'p-smaak': {
    snap: `<p>De vijf smaken werken niet allemaal hetzelfde. Er zijn twee manieren.</p>
<div class="tabelvak"><table><thead><tr><th>smaak</th><th>stof</th><th>hoe</th></tr></thead><tbody>
<tr><td>zout</td><td>Na⁺</td><td>het ion stroomt zelf door een kanaal de cel in</td></tr>
<tr><td>zuur</td><td>H⁺</td><td>het ion werkt direct op kanalen</td></tr>
<tr><td>zoet, bitter, umami</td><td>suikers, bitterstoffen, aminozuren</td><td>receptor en second messenger</td></tr></tbody></table></div>
<p>Dat bedoelt de vorige stap met "vaak bij smaak".</p>
<p><b>Umami</b> is Japans voor hartig. Het is de smaak van bouillon, oude kaas en sojasaus. De cel reageert op glutamaat, een aminozuur.</p>`,
    meer: `<p>Elke smaak zegt iets over voedsel. Zoet wijst op energie, umami op eiwit, zout op mineralen. Bitter en zuur waarschuwen: veel giftige stoffen uit planten zijn bitter, en bedorven of onrijp voedsel is vaak zuur.</p>
<p>Voor bitter heb je dan ook tientallen soorten receptoren, voor zoet maar één.</p>
<p>Wat je "smaak" noemt, is grotendeels geur. Geurstoffen uit je mond bereiken via je keel je neus. Knijp je neus dicht en proef een stukje appel en een stukje ui: het verschil is veel kleiner dan je denkt.</p>`
  },
  'p-adaptatie': {
    snap: `<p>De meeste zintuigen melden vooral <b>veranderingen</b>. Dat is zuinig: wat gelijk blijft, is geen nieuws.</p>
<p>Een voorbeeld. Je doet een horloge om.</p>
<ol><li>Eerste seconden: de drukzintuigen in je huid geven veel impulsen. Je voelt het bandje.</li>
<li>De druk blijft gelijk. De zintuigcellen geven steeds minder impulsen.</li>
<li>Na een minuut geven ze er bijna geen meer. Je voelt het bandje niet.</li>
<li>Je doet het horloge af: een verandering. Er komen weer impulsen.</li></ol>
<p>De adaptatie zit in de zintuigcel zelf. De prikkel is er nog, maar de cel reageert er minder op.</p>`,
    meer: `<p>Niet alle zintuigcellen passen zich even snel aan. In je huid zitten beide soorten.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>snel aangepast</th><th>langzaam aangepast</th></tr></thead><tbody>
<tr><td>geeft impulsen</td><td>alleen bij het begin en het eind van een aanraking</td><td>zolang de druk duurt</td></tr>
<tr><td>goed voor</td><td>trillingen, iets dat over je huid beweegt</td><td>vorm en stevigheid van wat je vasthoudt</td></tr></tbody></table></div>
<p>Samen geven ze een volledig beeld. Zo kun je met je vingers zowel een ruw oppervlak voelen als een glas vasthouden zonder het te laten vallen.</p>`
  },
  'p-filteren': {
    snap: `<p>Er zijn twee manieren waarop je iets niet meer merkt. Het verschil zit in de <b>plek</b>.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>adaptatie</th><th>filteren</th></tr></thead><tbody>
<tr><td>waar</td><td>in de zintuigcel</td><td>in de hersenen (thalamus)</td></tr>
<tr><td>impulsen naar de hersenen</td><td>worden minder</td><td>blijven komen</td></tr>
<tr><td>terug te halen door</td><td>een verandering van de prikkel</td><td>je aandacht erop te richten</td></tr></tbody></table></div>
<p>Zo test je het. Kun je het weer merken door er alleen aan te <b>denken</b>? Dan was het filteren. De impulsen waren er dus nog.</p>`,
    meer: `<p>Het filter laat wel door wat belangrijk is, ook als je er niet op let. Op een druk feest hoor je het gesprek naast je niet. Zegt daar iemand je naam, dan hoor je het meteen.</p>
<p>Alle geluiden worden dus tot op zekere hoogte verwerkt, ook de geluiden waar je niet naar luistert. Pas daarna wordt bepaald wat tot je bewustzijn doordringt.</p>
<p>Een ouder slaapt door het verkeer heen, maar wordt wakker van een zacht geluid van de baby. Het filter kijkt naar betekenis, niet naar hoe hard iets klinkt.</p>`,
    voorkennis: [{ ...STELSEL, waarom: 'Daar zie je waar de thalamus ligt en wat hij doorgeeft aan de schors.' }]
  },

  /* ---------- De huid ---------- */
  'hd-lagen': {
    snap: `<p>Van buiten naar binnen, met de taak van elke laag:</p>
<div class="tabelvak"><table><thead><tr><th>laag</th><th>bevat</th><th>taak</th></tr></thead><tbody>
<tr><td>opperhuid</td><td>dode hoornlaag, delende kiemlaag, pigmentcellen</td><td>beschermen</td></tr>
<tr><td>lederhuid</td><td>bloedvaten, receptoren, zweet- en talgklieren, haarzakjes</td><td>waarnemen, warmte regelen</td></tr>
<tr><td>onderhuids bindweefsel</td><td>vetcellen</td><td>isoleren, reserve</td></tr></tbody></table></div>`,
    meer: `<p>De opperhuid heeft geen bloedvaten. Zuurstof en voedingsstoffen komen uit de haarvaten in de lederhuid en gaan door <b>diffusie</b> naar de kiemlaag. Hoe verder een cel omhoogschuift, hoe slechter die aanvoer wordt. De cellen maken hoornstof en gaan dood.</p>`
  },
  'hd-receptoren': {
    snap: `<p>Eén aanraking kan meer receptoren prikkelen. Je hersenen combineren die signalen.</p>
<ul><li>Een veertje: alleen de ondiepe tastreceptoren.</li><li>Een stevige duw: ook de diepe drukreceptoren.</li><li>Een ijsklontje: temperatuurreceptoren voor kou.</li></ul>
<p>Alle receptoren in de huid horen bij <b>gevoelszenuwcellen</b>.</p>`,
    meer: `<p>De dichtheid verschilt per plek. Op je vingertoppen voel je twee punten al apart als ze 2 tot 3 millimeter uit elkaar staan. Op je rug moet er een paar centimeter tussen zitten. Je vingertoppen krijgen ook een veel groter deel van de hersenschors.</p>`,
    voorkennis: [{ ...STELSEL, waarom: 'Daar zie je hoeveel schors elk lichaamsdeel krijgt.' }]
  },
  'hd-pijn': {
    snap: `<p>De meeste receptoren reageren op één soort prikkel. Een pijnreceptor reageert op <b>schade</b>, of op iets dat bijna schade geeft. De oorzaak maakt niet uit.</p>
<p>Je went nauwelijks aan pijn. Dat is nuttig: zolang de schade er is, blijf je gewaarschuwd.</p>`,
    meer: `<p>Beschadigd weefsel maakt onder andere <b>prostaglandinen</b>. Die maken pijnreceptoren gevoeliger: hun drempelwaarde daalt. Daarom doet een gewone aanraking pijn op een verbrande huid. Ibuprofen remt de aanmaak van prostaglandinen.</p>`
  },
  'hd-warm': {
    snap: `<ol><li>Je bloed wordt warmer dan de norm, ongeveer 37 °C.</li><li>De hypothalamus meet dat.</li><li>Bloedvaten in de huid worden wijder. Er stroomt meer warm bloed langs de buitenkant.</li><li>Zweet verdampt en neemt warmte mee.</li><li>Je bloed koelt af. De reactie stopt.</li></ol>`,
    meer: `<p>Is de lucht warmer dan je huid, dan helpen wijde bloedvaten niet meer. Je neemt dan juist warmte op uit de lucht. Verdampen is de enige manier die overblijft. Bij hitte is drinken daarom zo belangrijk.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je hoe een regelkring met negatieve terugkoppeling werkt.' }]
  },
  'hd-koud': {
    snap: `<p>Bij kou gebeurt het omgekeerde. Nauwe bloedvaten houden het warme bloed binnen. Dat zie je: je wordt bleek.</p><p>Is dat niet genoeg, dan ga je <b>rillen</b>. Spieren die samentrekken, maken warmte.</p>`,
    meer: `<p>Kippenvel helpt mensen bijna niet. Bij dieren met een vacht houden rechtopstaande haren een laag stilstaande lucht vast. Lucht geleidt warmte slecht. Bij ons is de reflex overgebleven, maar de vacht niet.</p>`
  },
  'hd-pigment': {
    snap: `<p>Uv-straling kan het DNA in een celkern beschadigen. In de kiemlaag delen cellen vaak. Een fout in het DNA wordt daar snel doorgegeven.</p><p>Het pigment ligt precies boven de kern, zoals een parasol. Meer zon geeft na een paar dagen meer pigment: je wordt bruin.</p>`,
    meer: `<p>Mensen met een lichte en met een donkere huid hebben ongeveer evenveel pigmentcellen. Het verschil zit in hoeveel pigment die cellen maken en welk soort.</p><p>Uv-straling is ook nuttig: je huid maakt er <b>vitamine D</b> mee. Die heb je nodig om calcium op te nemen.</p>`
  },
  'hd-foto': { geen: 'foto van echte huid; de lagen zijn hiervoor uitgelegd' },

  /* ---------- Evenwicht ---------- */
  'e-kanalen': {
    snap: `<p>Je hoofd kan om drie assen draaien. Probeer ze uit.</p>
<ul><li><b>Ja knikken</b>: voorover en achterover.</li>
<li><b>Nee schudden</b>: naar links en rechts.</li>
<li><b>Oor naar schouder</b>: opzij kantelen.</li></ul>
<p>Voor elke as is er één kanaal dat in dat vlak ligt. Bij een schuine beweging doen er twee of drie een beetje mee. Uit de verhouding berekenen de hersenen de richting.</p>
<p>De kanalen horen niet bij het gehoor. Ze liggen alleen in hetzelfde stukje bot en gebruiken dezelfde soort zintuigcel: de haarcel.</p>`,
    meer: `<p>Je hebt een evenwichtsorgaan aan elke kant. De twee werken als een paar. Draai je je hoofd naar links, dan geeft het linker kanaal <b>meer</b> impulsen en het rechter <b>minder</b>.</p>
<p>De hersenen kijken naar het verschil. Dat is betrouwbaarder dan één meting.</p>
<p>Valt één evenwichtsorgaan uit, bijvoorbeeld door een ontsteking, dan is er een verschil terwijl het hoofd stilstaat. De hersenen leggen dat uit als draaien. De patiënt is hevig duizelig. Na een paar weken leren de hersenen de nieuwe situatie als "stil" te zien.</p>`
  },
  'e-draaien': {
    snap: `<p>Het werkt door <b>traagheid</b>: wat stilstaat, komt niet meteen mee.</p>
<p>Zet een kop thee neer en draai de kop snel een kwartslag. De kop draait, de thee blijft eerst staan. Een theeblaadje dat aan de wand zit, wordt door de thee omgebogen.</p>
<p>In een kanaal is dat hetzelfde.</p>
<ol><li>Je hoofd draait. Het kanaal zit vast in het bot en draait mee.</li>
<li>De vloeistof in het kanaal blijft even achter.</li>
<li>De <b>cupula</b>, een gelei-achtig klepje dwars in het kanaal, wordt door de vloeistof omgebogen.</li>
<li>De haartjes van de haarcellen in de cupula buigen mee. De cellen veranderen hun signaal.</li></ol>`,
    meer: `<p>De impulsen uit de kanalen sturen direct je oogspieren aan. Draait je hoofd naar links, dan draaien je ogen even snel naar rechts. Je blik blijft daardoor op hetzelfde punt gericht.</p>
<p>Probeer het. Houd je vinger stil en schud je hoofd: je ziet je vinger scherp. Houd nu je hoofd stil en beweeg je vinger even snel heen en weer: hij wordt wazig.</p>
<p>Deze reflex heeft maar drie zenuwcellen nodig en is een van de snelste van je lichaam. Ogen volgen op het zicht is veel trager.</p>`
  },
  'e-maculae': {
    snap: `<p>De maculae gebruiken het <b>gewicht</b> van kalksteentjes. Die liggen boven op een laagje gelei, waar de haartjes van haarcellen in steken.</p>
<div class="tabelvak"><table><thead><tr><th>wat gebeurt er</th><th>de steentjes</th><th>de haartjes</th></tr></thead><tbody>
<tr><td>je hoofd kantelt</td><td>zakken door de zwaartekracht naar de lage kant</td><td>buigen mee</td></tr>
<tr><td>je trekt op</td><td>blijven door hun traagheid achter</td><td>buigen naar achteren</td></tr>
<tr><td>je remt</td><td>schieten door</td><td>buigen naar voren</td></tr></tbody></table></div>
<p>Vergelijk het met een tas aan een haakje in de bus. Aan de stand van de tas zie je of de bus helt, optrekt of remt.</p>`,
    meer: `<p>Er zijn aan elke kant twee maculae. De ene ligt ongeveer plat, de andere staat rechtop. Samen meten ze versnellingen in alle richtingen: voor en achter, links en rechts, omhoog en omlaag.</p>
<p>Een macula kan geen verschil zien tussen kantelen en versnellen. In beide gevallen schuiven de steentjes. Piloten in een wolk voelen bij hard optrekken daardoor dat het vliegtuig omhoog wijst. Ze leren om op hun instrumenten te vertrouwen en niet op hun gevoel.</p>
<p>Normaal lossen je ogen en de kanalen die twijfel op.</p>`,
    voorkennis: [{ stap: 'e-draaien', tekst: 'Stap: Draaien', waarom: 'Daar staat wat traagheid doet in een kanaal.' }]
  },
  'e-steentje': { geen: 'Kijkopdracht bij een foto. Wat de steentjes doen, staat in de stap ervoor.' },
  'e-samen': {
    snap: `<p>Je evenwichtsorgaan is niet de enige bron. De hersenstam krijgt informatie van vier kanten.</p>
<div class="tabelvak"><table><thead><tr><th>bron</th><th>meldt</th></tr></thead><tbody>
<tr><td>evenwichtsorgaan</td><td>draaien, kantelen, versnellen van je hoofd</td></tr>
<tr><td>ogen</td><td>of de omgeving beweegt</td></tr>
<tr><td>spierspoeltjes</td><td>de stand van je nek, romp en benen</td></tr>
<tr><td>drukzintuigen in je voetzolen</td><td>waar je gewicht rust</td></tr></tbody></table></div>
<p>Meestal zeggen ze hetzelfde. Soms niet. In een bioscoop met een groot scherm zeggen je ogen dat je door de lucht vliegt. Je evenwichtsorgaan zegt dat je stilzit. Van zo'n tegenspraak kun je misselijk worden.</p>`,
    meer: `<p>Sta op één been. Dat lukt wel. Doe nu je ogen dicht. Je gaat meteen wiebelen. Je hebt één bron weggehaald en merkt hoeveel je ogen bijdragen.</p>
<p>Ouderen vallen vaker, onder meer doordat alle bronnen wat minder worden: het gevoel in de voeten, de ogen, het evenwichtsorgaan. Geen van de drie is uitgevallen, maar samen leveren ze te weinig.</p>
<p>Waarom misselijk? Een bekende verklaring: in de natuur ontstaat zo'n tegenspraak vooral na het eten van iets giftigs. Overgeven is dan een nuttige reactie.</p>`,
    voorkennis: [{ ...STELSEL, waarom: 'Daar zie je hoe de hersenstam en de kleine hersenen je houding bijsturen.' }]
  },

  /* ---------- Horen ---------- */
  'h-weg': {
    snap: `<p>Het oor heeft drie delen. In elk deel trilt iets anders.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>onderdelen</th><th>wat trilt er</th></tr></thead><tbody>
<tr><td>buitenoor</td><td>oorschelp, gehoorgang</td><td>lucht</td></tr>
<tr><td>middenoor</td><td>trommelvlies, hamer, aambeeld, stijgbeugel</td><td>vaste delen</td></tr>
<tr><td>binnenoor</td><td>slakkenhuis</td><td>vloeistof</td></tr></tbody></table></div>
<p>De stijgbeugel staat met zijn voetplaat in het <b>ovale venster</b>, een opening met een vlies in het slakkenhuis. Elke trilling duwt het vlies in en uit.</p>
<p>Tot hier is het geluid nog steeds een trilling. Er is nog geen impuls. Die ontstaat pas in het slakkenhuis.</p>`,
    meer: `<p>Aan twee gehoorbeentjes zit een heel klein spiertje. Bij hard geluid trekken ze in een reflex samen. De keten wordt stijver en geeft minder trilling door. Dat beschermt het binnenoor een beetje.</p>
<p>De reflex heeft een fractie van een seconde nodig. Tegen een knal, zoals vuurwerk, komt hij te laat.</p>
<p>De spiertjes spannen ook aan vlak voordat je zelf gaat praten. Daardoor hoor je je eigen stem minder hard. Je eigen stem bereikt je binnenoor bovendien via de botten van je schedel. Daarom klinkt je stem op een opname anders dan je gewend bent.</p>`
  },
  'h-slakkenhuis': {
    snap: `<p>Rol het slakkenhuis in gedachten uit. Je krijgt een rechte buis van ongeveer drie centimeter.</p>
<ul><li>De buis is in de lengte verdeeld in gangen, gevuld met vloeistof.</li>
<li>De scheidingswand tussen twee gangen is het <b>basilair membraan</b>.</li>
<li>Het ovale venster duwt op de vloeistof in de bovenste gang.</li></ul>
<p>Vloeistof kun je niet samenpersen. Duwt het ovale venster naar binnen, dan moet er ergens iets naar buiten. Dat is het <b>ronde venster</b>, aan het eind van de onderste gang. Onderweg duwt de drukgolf het basilair membraan op en neer.</p>`,
    meer: `<p>Het basilair membraan is niet overal gelijk. Bij het ovale venster is het smal en stijf. Naar de top toe wordt het breder en slapper.</p>
<p>Een stijve, korte snaar trilt snel. Een lange, slappe snaar trilt langzaam. Zo heeft elk stukje membraan zijn eigen frequentie waarbij het het sterkst meetrilt.</p>
<p>Het slakkenhuis werkt daardoor als een piano die van buiten wordt aangeslagen: bij elke toon trilt vooral de snaar die erbij past. Hoe dat de toonhoogte bepaalt, staat een paar stappen verder.</p>`
  },
  'h-corti': {
    snap: `<p>Hier wordt de trilling een signaal. Het werkt door een verschil in beweging tussen twee lagen.</p>
<ol><li>Het basilair membraan gaat op en neer. De haarcellen staan erop en gaan mee.</li>
<li>Het dakmembraan hangt erboven en beweegt minder mee.</li>
<li>De haartjes zitten ertussen. Ze worden heen en weer gebogen.</li>
<li>Bij buiging gaan ionkanalen in de haartjes open. De membraanpotentiaal van de haarcel verandert.</li>
<li>De haarcel geeft neurotransmitter af aan een zenuwcel van de gehoorzenuw.</li></ol>
<p>Wrijf je vlakke handen over elkaar met een borstel ertussen: de haren buigen om. Zo gaat het ook hier.</p>`,
    meer: `<p>Er zijn twee soorten haarcellen in het orgaan van Corti.</p>
<ul><li>Eén rij <b>binnenste</b> haarcellen. Zij geven het signaal door aan de gehoorzenuw.</li>
<li>Drie rijen <b>buitenste</b> haarcellen. Zij kunnen zelf korter en langer worden, in het ritme van het geluid. Daarmee versterken ze de beweging van het membraan op precies die plek.</li></ul>
<p>Door die versterking hoor je heel zachte geluiden en kun je tonen goed uit elkaar houden.</p>
<p>Een gezond oor maakt daardoor zelf een heel zacht geluid. Met een microfoontje in de gehoorgang is dat te meten. Zo wordt het gehoor van pasgeboren baby's getest.</p>`
  },
  'h-rijen': { geen: 'Kijkopdracht bij een foto. Wat de haarcellen doen, staat in de stap ervoor.' },
  'h-toonhoogte': {
    snap: `<p>Haarcellen zijn allemaal gelijk. Er bestaan geen cellen voor hoog en cellen voor laag. Het verschil zit in <b>waar</b> ze staan.</p>
<ol><li>Elke toon laat het basilair membraan op één plek het sterkst trillen.</li>
<li>Alleen de haarcellen op die plek worden flink gebogen.</li>
<li>Elke haarcel heeft zijn eigen zenuwcel naar de hersenen.</li>
<li>De hersenen weten welke zenuwcel bij welke plek hoort. Zo maken ze er een toonhoogte van.</li></ol>
<p>Vergelijk het met een piano. Elke toets is hetzelfde. Welke toon je hoort, hangt af van de plaats van de toets.</p>`,
    meer: `<p>De indeling naar plaats blijft bestaan tot in de hersenen. Ook in de gehoorschors liggen de tonen op een rij, van laag naar hoog.</p>
<p>Mensen horen tonen van ongeveer 20 tot 20 000 Hz. Andere dieren hebben een ander bereik. Honden en vleermuizen horen veel hogere tonen. Olifanten gebruiken tonen die voor ons te laag zijn.</p>
<p>De meeste geluiden zijn een mengsel van tonen. Het basilair membraan trilt dan op meer plekken tegelijk. Het slakkenhuis haalt het geluid zo uit elkaar, en de hersenen zetten het weer in elkaar tot een stem of een instrument.</p>`,
    voorkennis: [{ stap: 'h-slakkenhuis', tekst: 'Stap: Het slakkenhuis', waarom: 'Daar staat hoe het basilair membraan in het slakkenhuis ligt.' }]
  },
  'h-sterkte': {
    snap: `<p>De decibelschaal telt niet op, maar vermenigvuldigt. Elke stap van 10 dB is een factor 10.</p>
<div class="tabelvak"><table><thead><tr><th>verschil</th><th>geluidsenergie</th></tr></thead><tbody>
<tr><td>+10 dB</td><td>10 keer zo veel</td></tr><tr><td>+20 dB</td><td>10 × 10 = 100 keer zo veel</td></tr><tr><td>+30 dB</td><td>10 × 10 × 10 = 1000 keer zo veel</td></tr></tbody></table></div>
<p>Een voorbeeld. Een stofzuiger geeft 75 dB, een rustige kamer 55 dB.</p>
<p class="uh-som">verschil: 20 dB = twee stappen van 10 → 10 × 10 = 100 keer zo veel energie</p>
<p>Een geluid van 0 dB is niet "geen geluid". Het is het zachtste geluid dat een jong, gezond oor net kan horen.</p>`,
    meer: `<p>Waarom zo'n vreemde schaal? Het hardste geluid dat je zonder pijn kunt horen, heeft ongeveer een biljoen keer zoveel energie als het zachtste. Met gewone getallen is dat onhandig. Op de decibelschaal loopt het van 0 tot ongeveer 120.</p>
<p>De schaal past ook bij hoe je hoort. Tien keer zoveel energie klinkt voor je gevoel ongeveer twee keer zo hard, niet tien keer.</p>
<p>In het slakkenhuis betekent harder: het membraan slaat verder uit. De haartjes buigen verder en de haarcellen geven meer neurotransmitter af. Ook trilt een breder stuk van het membraan mee.</p>`
  },
  'h-schade': {
    snap: `<p>Een haartje is een heel dun staafje, en het buigt bij elke trilling. Bij hard geluid is de uitslag van het membraan groot. De haartjes worden te ver doorgebogen.</p>
<ul><li>Na één luide avond zijn ze slap en verkleefd. Je hoort dof of hebt een piep. Dat herstelt meestal.</li>
<li>Gebeurt het vaak of is de klap heel hard, dan breken ze af of sterft de hele haarcel.</li></ul>
<p>Een dode haarcel wordt niet vervangen. De schade telt dus op, je hele leven lang.</p>
<p>Het gaat om hoe hard én hoe lang. Daarom helpen oordoppen, en ook pauzes.</p>`,
    meer: `<p>Bij vogels en vissen groeien haarcellen wel terug. De steuncellen ernaast delen en worden nieuwe haarcellen. Bij zoogdieren staat dat vermogen uit. Onderzoekers proberen het met genen of medicijnen weer aan te zetten.</p>
<p>Een piep na hard geluid ontstaat in de hersenen. De gehoorschors krijgt uit een deel van het slakkenhuis minder signaal en gaat zelf harder "luisteren". Blijft de piep, dan heet dat <b>tinnitus</b>.</p>
<p>Een gehoorapparaat versterkt geluid voor de haarcellen die er nog zijn. Het maakt geen nieuwe.</p>`
  },

  /* ---------- Het oog ---------- */
  'o-breken': {
    snap: `<p>Om scherp te zien moeten alle lichtstralen uit één punt weer in één punt op het netvlies samenkomen. Daarvoor moeten ze van richting veranderen: <b>breking</b>.</p>
<p>Licht breekt op de grens tussen twee stoffen. Hoe groter het verschil tussen die stoffen, hoe sterker de breking.</p>
<div class="tabelvak"><table><thead><tr><th>grens</th><th>verschil</th><th>breking</th></tr></thead><tbody>
<tr><td>lucht → hoornvlies</td><td>groot</td><td>sterk, maar vast</td></tr>
<tr><td>vocht → lens → vocht</td><td>klein</td><td>zwakker, maar instelbaar</td></tr></tbody></table></div>
<p>Het hoornvlies doet dus het grove werk. De lens is de fijnregeling: alleen de lens kan van vorm veranderen.</p>`,
    meer: `<p>Is de oogbol iets te lang of te kort, dan valt het scherpe beeld niet precies op het netvlies.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>bijziend</th><th>verziend</th></tr></thead><tbody>
<tr><td>oogbol</td><td>te lang</td><td>te kort</td></tr>
<tr><td>beeld van ver weg valt</td><td>vóór het netvlies</td><td>achter het netvlies</td></tr>
<tr><td>bril</td><td>holle lens (min)</td><td>bolle lens (plus)</td></tr></tbody></table></div>
<p>Bij ooglaseren haalt een laser een dun laagje van het hoornvlies weg. De kromming verandert, en daarmee de breking. Dat het hoornvlies zo sterk breekt, maakt deze ingreep mogelijk.</p>`
  },
  'o-scherpstellen': {
    snap: `<p>De lens is van zichzelf bol en veerkrachtig. Hij hangt met dunne <b>lensbandjes</b> in een ring van spier: de <b>kringspier in het straalvormig lichaam</b>. Hieronder heet hij kort: kringspier.</p>
<p>Het werkt anders dan je verwacht: de spier trekt samen om de lens te laten <b>ontspannen</b>.</p>
<p>Bekijk het. Links kijk je van voren tegen de lens aan: de spier is een ring. Trekt een ring samen, dan wordt de opening <b>nauwer</b>. De bandjes hebben dan lengte over.</p>
<div data-uh-anim="scherpstellen"></div>
<p>De veranderingen zijn groter getekend dan in een echt oog. De getallen zijn een voorbeeld.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>ver kijken</th><th>dichtbij kijken</th></tr></thead><tbody>
<tr><td>kringspier</td><td>ontspannen: de ring is wijd</td><td>samengetrokken: de ring is nauw</td></tr>
<tr><td>lensbandjes</td><td>strak</td><td>slap</td></tr>
<tr><td>lens</td><td>platgetrokken</td><td>veert terug, boller</td></tr></tbody></table></div>
<p>Dichtbij kijken kost dus spierkracht. Ver kijken is de ruststand. Daarom worden je ogen moe van lang lezen en niet van naar de horizon staren.</p>`,
    meer: `<p>Waarom moet de lens boller voor dichtbij? Lichtstralen uit een punt ver weg lopen bijna evenwijdig. Stralen uit een punt dichtbij lopen sterk uit elkaar. Ze moeten sterker gebroken worden om toch op het netvlies samen te komen.</p>
<p>Kijk je dichtbij, dan gebeuren er drie dingen tegelijk: de lens wordt boller, de pupillen worden kleiner en je ogen draaien naar elkaar toe. Het is één gezamenlijke reflex.</p>
<p>Een camera stelt scherp door de lens te verschuiven. Vissen doen dat ook. Zoogdieren en vogels veranderen de vorm van de lens.</p>`
  },
  'o-pupil': {
    snap: `<p>De pupil is geen onderdeel, maar een <b>gat</b>: de opening in de iris. De iris is het gekleurde deel van je oog en bestaat uit spierweefsel.</p>
<ul><li>Veel licht: de iris sluit verder. De pupil is klein.</li>
<li>Weinig licht: de iris gaat open. De pupil is groot.</li></ul>
<p>Dat is een reflex. Je hoeft er niets voor te doen en je kunt het niet tegenhouden.</p>
<p>De pupil is zwart omdat het licht dat naar binnen gaat, bijna niet meer naar buiten komt. Het wordt binnen in het oog opgenomen.</p>`,
    meer: `<p>De hoeveelheid licht hangt af van het <b>oppervlak</b> van de pupil, en dat hangt af van het kwadraat van de diameter.</p>
<p>Een voorbeeld met eigen getallen: de diameter gaat van 4 mm naar 8 mm.</p>
<p class="uh-som">diameter 2 keer zo groot → oppervlak 2 × 2 = 4 keer zo groot → 4 keer zo veel licht</p>
<p>Dat is niet veel. Tussen een zonnige dag en een nacht met sterren zit een factor van vele miljoenen. De pupil regelt alleen het eerste, snelle stukje. De rest van de aanpassing gebeurt in het netvlies zelf en duurt langer.</p>
<p>Een kleine pupil geeft ook een scherper beeld, net als een klein diafragma bij een camera.</p>`,
    voorkennis: [{ ...STELSEL, waarom: 'Daar zie je de twee spieren in de iris en welke zenuwen ze aansturen.' }]
  },
  'o-gele-vlek': {
    snap: `<p>Je ziet niet overal even scherp. Alleen het kleine stukje waar je recht naar kijkt, is echt scherp. Het beeld daarvan valt op de gele vlek.</p>
<p>Test het. Kijk strak naar één woord in deze zin. De woorden twee regels hoger of lager kun je niet lezen, al zie je dat ze er staan.</p>
<p>Waarom is het daar scherp? De kegeltjes staan er heel dicht op elkaar. Het beeld wordt dus opgebouwd uit heel veel kleine puntjes. Vergelijk het met een scherm met veel pixels.</p>
<p>Om een heel beeld scherp te zien, bewegen je ogen steeds. Ze springen een paar keer per seconde naar een nieuw punt.</p>`,
    meer: `<p>In het midden van de gele vlek ligt een kuiltje. De lagen zenuwcellen die elders vóór de zintuigcellen liggen, zijn daar opzij geschoven. Het licht valt er direct op de kegeltjes.</p>
<p>De gele kleur komt van een kleurstof die je uit groente haalt. Ze neemt blauw licht op. Dat beschermt de kegeltjes en maakt het beeld iets scherper.</p>
<p>Roofvogels hebben per oog twee van zulke plekken, met nog veel meer kegeltjes per vierkante millimeter. Een valk ziet een muis vanaf een hoogte waarop wij niets zouden onderscheiden.</p>`
  },
  'o-blinde-vlek': {
    snap: `<p>Alle zenuwcellen van het netvlies sturen hun axon naar de hersenen. Die axonen lopen over de binnenkant van het netvlies en komen op één plek samen. Daar gaan ze als oogzenuw door de wand van het oog naar buiten.</p>
<p>Op die plek is het netvlies onderbroken. Er is een gat met alleen axonen en bloedvaten.</p>
<p>Je hebt er in het dagelijks leven geen last van. De blinde vlekken van je twee ogen liggen niet op dezelfde plaats van het beeld. Wat het ene oog mist, ziet het andere.</p>
<p>Op de foto is de blinde vlek de lichte, ronde plek waar de bloedvaten vandaan komen.</p>`,
    meer: `<p>Een blinde vlek is geen noodzaak. Bij een inktvis liggen de zintuigcellen vooraan in het netvlies en de zenuwcellen erachter. De axonen vertrekken aan de achterkant. Er is geen gat.</p>
<p>Bij gewervelde dieren ligt het netvlies "achterstevoren": het licht moet eerst door de zenuwcellen heen. Dat is zo ontstaan in de evolutie en niet meer om te keren.</p>
<p>Het heeft ook een voordeel. De zintuigcellen liggen nu tegen de laag met pigmentcellen en bloedvaten aan. Die voorziet ze van voedingsstoffen en ruimt gebruikte onderdelen op.</p>`,
    voorkennis: [{ stap: 'n-lagen', tekst: 'Stap: Lagen in het netvlies', waarom: 'Daar zie je in welke volgorde de cellen in het netvlies liggen.' }]
  },
  'o-macula': {
    snap: `<p>Macula is het Latijnse woord voor vlek. Hier gaat het om de gele vlek van het oog. Het heeft niets te maken met de maculae van het evenwichtsorgaan.</p>
<p>Bij deze ziekte gaan de zintuigcellen in de gele vlek langzaam kapot. De rest van het netvlies blijft werken.</p>
<div class="tabelvak"><table><thead><tr><th>deel van het netvlies</th><th>nodig voor</th><th>bij deze ziekte</th></tr></thead><tbody>
<tr><td>gele vlek</td><td>scherp zien in het midden</td><td>valt uit</td></tr>
<tr><td>daaromheen</td><td>de omgeving, beweging</td><td>blijft</td></tr></tbody></table></div>
<p>Iemand ziet dus een wazige of donkere plek precies waar hij naar kijkt. Hij kan nog wel zijn weg vinden in een kamer.</p>`,
    meer: `<p>Er zijn twee vormen. Bij de <b>droge</b> vorm hopen zich afvalstoffen op onder het netvlies. De cellen sterven langzaam af. Daar is nog weinig aan te doen.</p>
<p>Bij de <b>natte</b> vorm groeien er nieuwe, lekkende bloedvaatjes onder de gele vlek. Die vorm gaat snel, maar is te remmen. Een arts spuit een stof in het oog die de groeifactor voor bloedvaten blokkeert.</p>
<p>De ziekte komt vooral voor op hoge leeftijd. Roken vergroot de kans sterk.</p>`,
    voorkennis: [{ stap: 'o-gele-vlek', tekst: 'Stap: De gele vlek', waarom: 'Daar staat waarom je alleen met de gele vlek scherp ziet.' }]
  },

  /* ---------- Staafjes, kegeltjes en kleur ---------- */
  's-twee': {
    snap: `<p>Je hebt twee systemen in één netvlies: een voor de dag en een voor de schemering.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>kegeltjes</th><th>staafjes</th></tr></thead><tbody>
<tr><td>werken bij</td><td>veel licht</td><td>weinig licht</td></tr>
<tr><td>kleur</td><td>ja, drie typen</td><td>nee, één type</td></tr>
<tr><td>scherpte</td><td>groot</td><td>klein</td></tr>
<tr><td>liggen vooral</td><td>in en bij de gele vlek</td><td>daaromheen</td></tr></tbody></table></div>
<p>Kleur zien vraagt om vergelijken: je hebt minstens twee typen cellen nodig die verschillend reageren. Staafjes zijn allemaal gelijk. Ze melden alleen: meer of minder licht.</p>`,
    meer: `<p>Een staafje is zo gevoelig dat het op één enkel foton reageert, het kleinste pakketje licht dat bestaat. Je merkt een flits op als een handvol staafjes tegelijk een foton vangt.</p>
<p>Je hebt ongeveer twintig keer zoveel staafjes als kegeltjes.</p>
<p>De verhouding hangt af van de leefwijze van een dier. Nachtdieren zoals uilen hebben bijna alleen staafjes. Veel van hen hebben achter het netvlies een spiegelende laag. Licht dat niet is opgevangen, kaatst terug en krijgt een tweede kans. Daardoor lichten de ogen van een kat op in een koplamp.</p>`
  },
  's-licht': {
    snap: `<p>Je zou verwachten: licht aan, cel aan. Bij een staafje is het precies omgekeerd.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>in het donker</th><th>in het licht</th></tr></thead><tbody>
<tr><td>Na⁺-kanalen</td><td>open</td><td>dicht</td></tr>
<tr><td>membraanpotentiaal</td><td>minder negatief</td><td>negatiever: hyperpolarisatie</td></tr>
<tr><td>neurotransmitter</td><td>veel</td><td>weinig</td></tr></tbody></table></div>
<p>Het staafje "roept" dus in het donker en wordt stil in het licht.</p>
<p>Voor de volgende cel maakt dat niet uit. Die reageert op de <b>verandering</b>. Minder neurotransmitter is net zo goed een boodschap als meer.</p>`,
    meer: `<p>De stappen in de cel lijken op die bij geur, maar met een omgekeerd einde.</p>
<ol><li>Licht verandert de vorm van rodopsine.</li>
<li>Rodopsine zet een eiwit aan, en dat zet een enzym aan.</li>
<li>Het enzym breekt een second messenger af.</li>
<li>Die second messenger hield de Na⁺-kanalen open. Nu is hij weg, dus de kanalen gaan dicht.</li></ol>
<p>Elke stap versterkt. Eén foton sluit zo honderden kanalen.</p>
<p>Zintuigcellen in het netvlies maken zelf geen impulsen. Ze geven alleen meer of minder neurotransmitter af. Pas de ganglioncellen maken impulsen.</p>`,
    voorkennis: [{ stap: 'p-chemisch', tekst: 'Stap: Chemische zintuigen', waarom: 'Daar staat wat een second messenger doet.' }]
  },
  's-donker': {
    snap: `<p>Je loopt vanuit de zon een donkere schuur in. Eerst zie je niets. Na een paar minuten zie je vormen. Na een half uur zie je bijna alles. Wat gebeurt er?</p>
<ol><li>Buiten in de zon is bijna al het <b>rodopsine</b> in je staafjes uiteengevallen. De staafjes kunnen niets meer opvangen.</li>
<li>In het donker wordt het rodopsine weer opgebouwd. Dat gaat langzaam.</li>
<li>Hoe meer rodopsine er is, hoe gevoeliger het staafje.</li></ol>
<p>Andersom gaat het snel. Kom je uit het donker in fel licht, dan valt het rodopsine in seconden uiteen. Je bent even verblind. Daarna nemen de kegeltjes het over.</p>`,
    meer: `<p>Rodopsine bestaat uit twee delen: een eiwit en een klein molecuul dat van vitamine A is gemaakt. Dat kleine molecuul vangt het licht.</p>
<ol><li>In het donker heeft het een knik.</li>
<li>Een foton maakt het recht. Daardoor verandert het eiwit van vorm, en dat start het signaal.</li>
<li>Het rechte molecuul laat los van het eiwit.</li>
<li>Pigmentcellen achter het netvlies maken er weer de geknikte vorm van en geven het terug.</li></ol>
<p>Bij elke ronde gaat er een beetje verloren. Dat wordt aangevuld vanuit het bloed. Vitamine A zit in lever, boter en eieren. Uit het caroteen in wortels kan je lichaam het zelf maken.</p>`
  },
  's-kegeltjes': {
    snap: `<p>Eén kegeltje kan geen kleur zien. Het meldt alleen hoe sterk het reageert. Een zwakke reactie kan betekenen: weinig licht, of licht van een golflengte waar dit type slecht op reageert.</p>
<p>Pas door drie typen te <b>vergelijken</b> wordt het duidelijk. Elke kleur geeft een eigen verhouding.</p>
<div class="tabelvak"><table><thead><tr><th>licht</th><th>blauwe kegeltjes</th><th>groene kegeltjes</th><th>rode kegeltjes</th></tr></thead><tbody>
<tr><td>blauw</td><td>sterk</td><td>zwak</td><td>bijna niet</td></tr>
<tr><td>blauwgroen</td><td>matig</td><td>matig</td><td>zwak</td></tr></tbody></table></div>
<p>De namen zijn dus een beetje misleidend. Een "rood" kegeltje reageert ook op groen en geel licht, alleen minder sterk.</p>`,
    meer: `<p>De drie typen verschillen alleen in het eiwitdeel van hun lichtgevoelige stof. Het kleine molecuul dat het licht vangt, is hetzelfde als in staafjes. Het eiwit eromheen bepaalt voor welke golflengte het het gevoeligst is.</p>
<p>De meeste zoogdieren hebben twee typen kegeltjes. Apen en mensen hebben er drie. Het derde type is ontstaan doordat een gen werd verdubbeld en één kopie daarna veranderde. Daarmee zijn rijpe vruchten goed te onderscheiden tussen groene bladeren.</p>
<p>Veel vogels hebben vier typen, waaronder één voor ultraviolet. Zij zien kleuren die wij ons niet kunnen voorstellen.</p>`
  },
  's-kleurenblind': {
    snap: `<p>Het woord is te sterk. Iemand die kleurenblind is, ziet bijna altijd wel kleuren. Hij kan er alleen minder van uit elkaar houden.</p>
<p>Met drie typen kegeltjes geeft elke kleur een eigen verhouding van drie reacties. Mist er één type, dan blijven er twee reacties over. Sommige kleuren geven dan precies dezelfde verhouding. Voor die persoon zijn ze gelijk.</p>
<p>Welke kleuren dat zijn, hangt af van het type dat ontbreekt. Het zijn de kleuren die juist door dat type van elkaar verschilden.</p>`,
    meer: `<p>Rood-groenkleurenblindheid komt bij ongeveer 1 op de 12 mannen voor en bij minder dan 1 op de 100 vrouwen. Dat komt door de plaats van de genen.</p>
<p>De genen voor het eiwit van de rode en de groene kegeltjes liggen op het X-chromosoom. Een man heeft één X-chromosoom. Is een van die genen daarop defect, dan heeft hij geen tweede exemplaar. Een vrouw heeft twee X-chromosomen. Zij is pas kleurenblind als het gen op beide defect is.</p>
<p>Het gen voor de blauwe kegeltjes ligt op een ander chromosoom. Een afwijking daarin is zeldzaam en komt bij mannen en vrouwen even vaak voor.</p>`,
    voorkennis: [{ stap: 's-kegeltjes', tekst: 'Stap: Drie typen kegeltjes', waarom: 'Daar staat hoe de hersenen uit drie reacties een kleur afleiden.' }]
  },
  's-test': {
    meer: `<p>Tegenwoordig gebruikt men platen met gekleurde stippen. Daarin staat een cijfer in een kleur die voor een kleurenblinde even licht en even "gekleurd" is als de achtergrond. Hij ziet alleen stippen.</p>
<p>Waarom wordt erop getest? Voor sommige beroepen moet je kleuren snel en zeker herkennen: machinist, piloot, elektricien. Kleuren van seinen en draden zijn daar een veiligheidscode.</p>
<p>De wol-test kwam er na een treinongeluk in Zweden in 1875. Men vermoedde dat de machinist een rood sein niet van een groen kon onderscheiden. Daarna werden spoorwegmensen getest.</p>`
  },

  /* ---------- Van netvlies naar hersenen ---------- */
  'n-lagen': {
    snap: `<p>Het netvlies heeft drie lagen cellen. Let op de twee richtingen: licht gaat de ene kant op, het signaal de andere.</p>
<div class="tabelvak"><table><thead><tr><th>laag (van binnen naar buiten)</th><th>cellen</th></tr></thead><tbody>
<tr><td>1, aan de kant van de lens</td><td>ganglioncellen: hun axonen vormen de oogzenuw</td></tr>
<tr><td>2, in het midden</td><td>schakelcellen</td></tr>
<tr><td>3, achterin</td><td>staafjes en kegeltjes</td></tr></tbody></table></div>
<p class="uh-som">licht: 1 → 2 → 3 · signaal: 3 → 2 → 1</p>
<p>De lagen 1 en 2 zijn doorzichtig. Het licht gaat er bijna ongehinderd doorheen.</p>`,
    meer: `<p>De middelste laag doet meer dan doorgeven. Er liggen ook cellen die <b>zijwaarts</b> verbinden. Zij laten een zintuigcel die sterk wordt belicht, zijn buren afremmen.</p>
<p>Daardoor worden verschillen groter gemaakt. Op een grens tussen licht en donker lijkt de lichte kant extra licht en de donkere kant extra donker. Randen en lijnen springen eruit.</p>
<p>Het netvlies stuurt dus geen ruwe foto naar de hersenen. Het stuurt een bewerkt beeld, waarin vooral contrasten en veranderingen zitten. Het netvlies is ook een stukje hersenen: het groeit bij een embryo uit de hersenen naar buiten.</p>`
  },
  'n-velden': {
    snap: `<p>Meerdere zintuigcellen delen samen één lijn naar de hersenen. Hoeveel het er zijn, bepaalt wat die lijn goed kan.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>klein veld</th><th>groot veld</th></tr></thead><tbody>
<tr><td>zintuigcellen per ganglioncel</td><td>één of enkele</td><td>heel veel</td></tr>
<tr><td>scherpte</td><td>groot: de hersenen weten precies waar het licht viel</td><td>klein: ergens in een groot gebied</td></tr>
<tr><td>gevoeligheid</td><td>klein</td><td>groot: zwakke signalen tellen op</td></tr>
<tr><td>hoort bij</td><td>kegeltjes in de gele vlek</td><td>staafjes aan de rand</td></tr></tbody></table></div>
<p>Vergelijk het met een regenmeter. Een grote trechter vangt ook bij motregen genoeg op. Maar je weet niet waar in de trechter de druppels vielen.</p>`,
    meer: `<p>Een receptief veld is niet zomaar een optelsom. Het heeft een <b>midden</b> en een <b>rand</b> die het omgekeerde doen. Licht op het midden maakt de ganglioncel bijvoorbeeld actiever, licht op de rand remt hem.</p>
<p>Wat gebeurt er bij egaal licht over het hele veld? Midden en rand heffen elkaar bijna op. De cel reageert nauwelijks. Valt er een rand tussen licht en donker door het veld, dan reageert hij sterk.</p>
<p>Zo geeft een ganglioncel geen helderheid door, maar <b>contrast</b>. Dat verklaart veel gezichtsbedrog met grijze vlakken.</p>`,
    voorkennis: [{ ...CELLEN, waarom: 'Daar zie je hoe een zenuwcel stimulerende en remmende signalen optelt.' }]
  },
  'n-ganglion': { geen: 'Kijkopdracht bij een foto. Wat een receptief veld is, staat in de stap ervoor.' },
  'n-kruising': {
    snap: `<p>Let op: het gaat om de helften van het <b>gezichtsveld</b>, niet om het linker- en rechteroog. Elk oog ziet links én rechts.</p>
<ol><li>De lens draait het beeld om. Wat <b>links</b> van je is, valt in beide ogen op de <b>rechter</b>helft van het netvlies.</li>
<li>Elk netvlies heeft dus een helft aan de neuskant en een helft aan de oorkant.</li>
<li>In het chiasma kruisen alleen de vezels van de <b>neuskant</b>. De vezels van de oorkant blijven aan hun eigen kant.</li>
<li>Zo komen de rechterhelften van beide netvliezen samen in de rechterhersenhelft.</li></ol>
<p>Volg in het beeld één kleur van begin tot eind.</p>`,
    meer: `<p>Waarom zo ingewikkeld? Zo krijgt elke hersenhelft de informatie over dezelfde kant van de wereld uit <b>beide</b> ogen. Die twee beelden zijn nodig om diepte te berekenen.</p>
<p>Het past ook bij de rest. De rechterhersenhelft bestuurt de linkerhand. Dezelfde helft ziet dus de bal die van links komt en stuurt de hand die hem moet vangen.</p>
<p>Bij dieren met ogen aan de zijkant van de kop, zoals een paard, kruisen bijna alle vezels. Hun ogen zien nauwelijks hetzelfde stuk van de wereld.</p>`,
    voorkennis: [{ ...STELSEL, waarom: 'Daar zie je dat ook de banen voor bewegen en voelen naar de andere kant oversteken.' }]
  },
  'n-diepte': {
    snap: `<p>Je ogen staan een paar centimeter uit elkaar. Ze kijken dus elk vanuit een iets andere hoek.</p>
<p>Probeer het. Houd een vinger op twintig centimeter voor je neus. Sluit om de beurt je linker- en je rechteroog. De vinger verspringt ten opzichte van de achtergrond. Doe hetzelfde met je arm gestrekt: de vinger verspringt minder.</p>
<p>De regel is dus:</p>
<ul><li>dichtbij → groot verschil tussen de twee beelden;</li>
<li>ver weg → klein verschil.</li></ul>
<p>De visuele schors heeft cellen die dit verschil meten. Daaruit volgt de afstand. Je merkt er niets van: je ziet gewoon één beeld met diepte.</p>`,
    meer: `<p>Er zijn meer aanwijzingen voor diepte. Die werken ook met één oog.</p>
<ul><li><b>Grootte.</b> Een auto die klein lijkt, is ver weg.</li>
<li><b>Bedekken.</b> Wat een ander voorwerp afdekt, staat ervoor.</li>
<li><b>Lijnen.</b> Rails lijken in de verte naar elkaar toe te lopen.</li>
<li><b>Bewegen.</b> Vanuit de trein schuiven bomen dichtbij snel voorbij en bergen in de verte langzaam.</li></ul>
<p>Schilders gebruiken de eerste drie om diepte te maken op een plat doek. Een 3D-film voegt het verschil tussen twee ogen toe: de bril geeft elk oog een eigen beeld.</p>`
  },
  'n-hersenen': {
    snap: `<p>Wat op je netvlies valt, is onvolledig: plat, ondersteboven, met een gat op de plek van de blinde vlek en alleen in het midden scherp.</p>
<p>Je ervaart iets heel anders: een stabiele wereld met diepte, overal scherp. Dat beeld <b>maken</b> je hersenen. Ze gebruiken daarbij regels die bijna altijd kloppen.</p>
<ul><li>Licht komt van boven.</li>
<li>Wat verder weg is, lijkt kleiner.</li>
<li>Een voorwerp houdt dezelfde kleur, ook in de schaduw.</li></ul>
<p>Bij gezichtsbedrog is een plaatje zo gemaakt dat een regel juist niet opgaat. Je hersenen passen hem toch toe.</p>`,
    meer: `<p>Opvallend is dat de illusie niet verdwijnt als je weet hoe ze werkt. Je kunt de lijnen nameten en zeker weten dat ze even lang zijn. Je blijft ze ongelijk zien.</p>
<p>De regels zitten dus niet in je bewuste denken. Ze zitten in de schakelingen van de visuele schors zelf, en je kunt ze niet uitzetten.</p>
<p>Voor wetenschappers zijn illusies daarom nuttig. Ze laten zien welke regels de hersenen gebruiken. Dezelfde kennis wordt gebruikt om computers te leren zien.</p>`,
    voorkennis: [{ ...STELSEL, waarom: 'Daar zie je waar de visuele schors ligt en wat een primair en een secundair gebied doen.' }]
  },

  'n-dwars': {
    snap: `<p>Denk aan een rij mensen die allemaal praten. Wie hard praat, legt zijn buren het zwijgen op. Zo hoor je precies waar de luide groep begint.</p>
<ol><li>Belichte cellen geven een sterk signaal.</li>
<li>Via dwarsverbindingen remmen ze hun buren.</li>
<li>Buren in het donker geven nu nog minder impulsen.</li>
<li>Het verschil bij de rand wordt groter.</li></ol>`,
    meer: `<p>Dit heet <b>laterale remming</b>. Hetzelfde principe zit in je huid. Daardoor voel je precies waar een punt je raakt, ook al vervormt de huid eromheen.</p>
<p>Je kunt het zelf zien. Leg een grijs vierkantje op wit papier en eenzelfde vierkantje op zwart papier. Het lijkt donkerder op wit en lichter op zwart. Het grijs is toch gelijk.</p>`
  },

  vervolg: [
    { naar: '../spieren/index.html', tekst: 'Spieren', waarom: 'Daar zie je hoe een spier reageert op de opdracht die na een prikkel volgt.' },
    { naar: '../../natuurkunde/kleur-en-spectrum/index.html', tekst: 'Kleur en spectrum', waarom: 'Daar onderzoek je uit welke kleuren het licht bestaat dat je oog opvangt.' }
  ]
};
