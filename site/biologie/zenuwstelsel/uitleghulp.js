/* Zenuwstelsel en reflexen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { drukkringAnimatie } from './regelkring-bloeddruk.js';

/* Animatie bij De regelkring: opstaan uit bed, de bloeddruk daalt en komt terug (zie ./regelkring-bloeddruk.js). Eigen getallen, niet die van de oefenvragen. */
drukkringAnimatie('opstaan');

const CELLEN = { naar: '../zenuwcellen/index.html', tekst: 'Zenuwcellen en impulsen' };
export const HULP = {
  /* ---------- Bouw van het zenuwstelsel ---------- */
  'b-indeling': {
    snap: `<p>Dit is een indeling naar <b>plaats</b>. Vraag je af: zit het in de schedel of de wervelkolom?</p>
<div class="tabelvak"><table><thead><tr><th></th><th>centraal</th><th>perifeer</th></tr></thead><tbody>
<tr><td>waar</td><td>in schedel en wervelkolom</td><td>daarbuiten</td></tr>
<tr><td>onderdelen</td><td>hersenen, ruggenmerg</td><td>alle zenuwen</td></tr>
<tr><td>taak</td><td>verwerken en beslissen</td><td>aanvoeren en afvoeren</td></tr></tbody></table></div>
<p>Vergelijk het met een kantoor en de wegen ernaartoe. De post komt binnen over de weg, wordt binnen verwerkt en het antwoord gaat over de weg terug.</p>
<p>Eén zenuwcel kan in beide delen liggen. Het cellichaam ligt dan in het ruggenmerg en het axon loopt door een zenuw naar een spier.</p>`,
    meer: `<p>Het verschil is ook van belang bij schade.</p>
<ul><li>Een doorgesneden zenuw in je arm kan herstellen. Het axon groeit vanuit het cellichaam opnieuw uit, ongeveer een millimeter per dag. De cellen die de myeline maken, vormen een buisje dat de weg wijst.</li>
<li>In hersenen en ruggenmerg groeien axonen bijna niet terug. De steuncellen daar vormen een litteken en geven stoffen af die de groei remmen.</li></ul>
<p>Daarom is een dwarslaesie blijvend, terwijl een zenuw in een vinger na maanden weer kan werken.</p>`,
    voorkennis: [{ ...CELLEN, waarom: 'Daar zie je hoe één zenuwcel is gebouwd en wat een zenuw is.' }]
  },
  'b-hoofd': {
    snap: `<p>De hersenen zijn zacht, ongeveer als pudding. Ze hebben daarom drie soorten bescherming, van buiten naar binnen.</p>
<ol><li>De <b>schedel</b>: een harde doos tegen stoten.</li>
<li>Drie <b>hersenvliezen</b>: het buitenste is taai, het binnenste ligt als een dun laagje op de hersenen.</li>
<li><b>Hersenvloeistof</b> tussen de vliezen en in holtes in de hersenen.</li></ol>
<p>De hersenen drijven in die vloeistof. Daardoor drukken ze niet met hun volle gewicht op de schedelbodem. Bij een klap remt de vloeistof de beweging af, zoals water in een pot een ei beschermt.</p>`,
    meer: `<p>De hersenvloeistof wordt gemaakt in de holtes van de hersenen, uit bloedplasma. Ze stroomt om hersenen en ruggenmerg heen en gaat daarna terug naar het bloed. Per dag wordt ze een paar keer ververst.</p>
<p>Bij een <b>ruggenprik</b> haalt een arts met een naald een beetje vloeistof weg, laag in de rug. Het ruggenmerg zelf houdt daar al op. In de vloeistof zie je of er een ontsteking van de hersenvliezen is: er zitten dan witte bloedcellen of bacteriën in.</p>
<p>Tijdens de slaap spoelt de vloeistof sterker tussen de hersencellen door en neemt afvalstoffen mee.</p>`
  },
  'b-grijs-wit': {
    snap: `<p>De kleur zegt welk deel van de zenuwcellen daar ligt.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>grijze stof</th><th>witte stof</th></tr></thead><tbody>
<tr><td>bevat</td><td>cellichamen, dendrieten, synapsen</td><td>axonen met myeline</td></tr>
<tr><td>wat gebeurt er</td><td>schakelen en verwerken</td><td>doorgeven over afstand</td></tr>
<tr><td>vergelijk met</td><td>de computers</td><td>de kabels</td></tr></tbody></table></div>
<p>Myeline is een vettige laag om een axon. Vet is wit. Vandaar de kleur.</p>
<p>De grijze buitenlaag van de grote hersenen heet de <b>schors</b>. Die is sterk geplooid. Zo past er veel schors in je schedel.</p>`,
    meer: `<p>Niet alle grijze stof zit aan de buitenkant. Diep in de hersenen liggen groepen cellichamen bij elkaar: <b>kernen</b>. De thalamus en de basale ganglia zijn zulke kernen. Dit woord betekent hier dus iets anders dan een celkern.</p>
<p>De schors is maar een paar millimeter dik. Uitgevouwen heeft ze ongeveer het oppervlak van een opengeslagen krant.</p>
<p>Witte stof blijft zich lang ontwikkelen. Tot na je twintigste krijgen axonen nog myeline, het laatst in het voorste deel van de hersenen. Verbindingen worden daardoor sneller.</p>`,
    voorkennis: [{ ...CELLEN, waarom: 'Daar zie je wat myeline is en waarom een impuls daardoor sneller gaat.' }]
  },
  'b-bundels': {
    snap: `<p>Op de foto zie je geen cellen, maar de <b>route</b> van bundels axonen. Elke kleur is een richting.</p>
<p>Er zijn drie soorten verbindingen.</p>
<ul><li>Van voor naar achter, <b>binnen</b> één hersenhelft. Zo werken bijvoorbeeld zien en bewegen samen.</li>
<li>Van links naar rechts, <b>tussen</b> de twee helften. Dat is de hersenbalk.</li>
<li>Van boven naar beneden: tussen de schors en de hersenstam en het ruggenmerg.</li></ul>
<p>Geen enkel gebied werkt alleen. Bij alles wat je doet, zijn veel gebieden tegelijk actief en wisselen ze impulsen uit.</p>`,
    meer: `<p>Zo'n beeld wordt gemaakt met een MRI-scanner. De scanner meet in welke richting watermoleculen het makkelijkst bewegen. In een bundel axonen is dat langs de vezels: de myeline houdt het water tegen in de dwarsrichting.</p>
<p>Een computer rijgt die richtingen aan elkaar tot lijnen. Het zijn dus berekende routes, geen foto's van losse axonen. Eén lijn staat voor duizenden vezels.</p>
<p>Chirurgen gebruiken deze beelden om bij een operatie belangrijke banen te ontwijken.</p>`
  },
  'b-ruggenmerg': {
    snap: `<p>Waarom is het hier andersom? Kijk naar wat elk deel doet.</p>
<ul><li>Het ruggenmerg is vooral een <b>doorgeefweg</b>. Lange banen lopen omhoog naar de hersenen en omlaag naar de spieren. Die witte stof ligt aan de buitenkant.</li>
<li>Het <b>schakelen</b> gebeurt in het midden. Daar ligt de grijze stof, in de vorm van een vlinder.</li></ul>
<p>Op elke hoogte komen zenuwen het ruggenmerg in en gaan er zenuwen uit. Die sluiten aan op de grijze stof van die hoogte.</p>
<p>Het ruggenmerg loopt door een kanaal in de wervels. Het is ongeveer zo dik als je pink.</p>`,
    meer: `<p>Het ruggenmerg is korter dan de wervelkolom. Het stopt ter hoogte van je onderste ribben. De zenuwen voor je benen lopen daaronder nog een stuk door het wervelkanaal, als een bundel losse draden.</p>
<p>Dat komt door de groei. Bij een embryo zijn ruggenmerg en wervelkolom even lang. Daarna groeit de wervelkolom harder.</p>
<p>Tussen elke twee wervels komt links en rechts een zenuw naar buiten. Je hebt 31 paar van deze ruggenmergzenuwen. Elk paar hoort bij een eigen strook huid en eigen spieren.</p>`
  },
  'b-motorcellen': {
    snap: `<p>Een bewegingszenuwcel is de laatste schakel naar een spier. Alles wat je hersenen of een reflex willen doen, moet via deze cel.</p>
<ul><li>Het <b>cellichaam</b> ligt in de grijze stof van het ruggenmerg. Op de foto zijn dat de grote cellen.</li>
<li>Het <b>axon</b> verlaat het ruggenmerg en loopt door een zenuw naar de spier. Naar je voet is dat ongeveer een meter. Het is één cel.</li>
<li>Aan het eind vertakt het axon. Elke tak eindigt op een eigen spiervezel.</li></ul>
<p>Geeft de cel een impuls, dan trekken al zijn spiervezels tegelijk samen.</p>`,
    meer: `<p>Eén bewegingszenuwcel met al zijn spiervezels heet een <b>motorische eenheid</b>. De grootte verschilt per spier.</p>
<ul><li>In de spieren die je oog bewegen, stuurt één cel maar een paar spiervezels aan. Daarmee kun je heel precies sturen.</li>
<li>In je bovenbeen stuurt één cel honderden tot duizenden vezels aan. Dat geeft kracht, maar weinig precisie.</li></ul>
<p>Voor meer kracht doen er meer eenheden mee, en geven ze meer impulsen per seconde.</p>
<p>Bij de ziekte ALS sterven juist deze cellen af. De spieren zijn gezond, maar krijgen geen opdracht meer.</p>`,
    voorkennis: [{ naar: '../spieren/index.html', tekst: 'Spieren', waarom: 'Daar zie je wat er in de spiervezel gebeurt als de impuls aankomt.' }]
  },
  'b-barriere': {
    snap: `<p>Een barrière is een afsluiting. Deze zit tussen het bloed en de vloeistof om de hersencellen.</p>
<p>In de meeste weefsels zitten spleetjes tussen de wandcellen van een haarvat. Daar gaan water en kleine opgeloste stoffen vrij doorheen. In de hersenen zijn die spleetjes dichtgemaakt.</p>
<p>Een stof kan daar alleen nog <b>door</b> de wandcel heen. De cel bepaalt dus wat erin komt.</p>
<ul><li>Voor wat de hersenen nodig hebben, zoals glucose en aminozuren, zitten er transporteiwitten in het membraan.</li>
<li>Voor de rest is er geen doorgang.</li></ul>
<p>Zo blijft de samenstelling van de vloeistof om de zenuwcellen heel constant, ook als die van je bloed schommelt.</p>`,
    meer: `<p>Waarom is dat voor zenuwcellen zo belangrijk? Een impuls hangt af van de concentraties van K⁺ en Na⁺ buiten de cel. Na een maaltijd of na inspanning verandert de K⁺-concentratie in je bloed. Zonder barrière zouden zenuwcellen daardoor vanzelf impulsen gaan geven, of juist niet meer.</p>
<p>Ook sommige stoffen in het bloed werken in de hersenen als neurotransmitter. Die mogen niet zomaar naar binnen.</p>
<p>Op een paar plekken is de barrière open. Bij de hypothalamus moeten zenuwcellen het bloed juist kunnen "proeven", en hormonen kunnen afgeven.</p>`,
    voorkennis: [{ naar: '../haarvaten/index.html', tekst: 'Haarvaten, lymfe en stolling', waarom: 'Daar vergelijk je de haarvaten van de hersenen met die van nier, darm en lever.' }]
  },
  'b-barriere-foto': { geen: 'Kijkopdracht bij een foto. Hoe de barrière werkt, staat in de stap ervoor.' },

  /* ---------- Wie doet wat in de hersenen? ---------- */
  'h-bewegen': {
    snap: `<p>De motorische schors is een smalle strook, dwars over de bovenkant van je hersenen. Van oor tot oor, ongeveer waar een haarband zit.</p>
<p>Elk stukje van die strook hoort bij een eigen lichaamsdeel. Geeft een groepje cellen daar impulsen, dan beweegt dat lichaamsdeel.</p>
<p>De weg is kort:</p>
<p class="uh-som">motorische schors → baan door hersenstam en ruggenmerg → bewegingszenuwcel → spier</p>
<p><b>Primair</b> betekent hier: het laatste station in de hersenen. Van hieruit gaat het bevel het ruggenmerg in. Het bedenken van de beweging gebeurt eerder, in andere gebieden.</p>`,
    meer: `<p>Hoe weten we welk stukje bij welk lichaamsdeel hoort? Rond 1940 opereerde de Canadese arts Wilder Penfield patiënten met epilepsie. De patiënten waren wakker: hersenweefsel zelf voelt geen pijn.</p>
<p>Voordat hij sneed, prikkelde hij de schors met een zwak stroompje. Op de ene plek bewoog een duim, op een andere een mondhoek. Zo tekende hij een kaart.</p>
<p>Dat wordt nog steeds gedaan bij operaties aan een hersentumor. De chirurg wil weten welke stukjes hij moet sparen.</p>`
  },
  'h-voelen': {
    snap: `<p>De twee stroken liggen naast elkaar, met een groef ertussen. Ze doen het omgekeerde.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>motorische schors</th><th>sensorische schors</th></tr></thead><tbody>
<tr><td>ligt</td><td>vóór de groef</td><td>achter de groef</td></tr>
<tr><td>richting van de impulsen</td><td>eruit, naar de spieren</td><td>erin, vanuit de huid en spieren</td></tr>
<tr><td>woord</td><td>motor = beweging</td><td>sensor = voeler</td></tr></tbody></table></div>
<p>Je "voelt" dus niet in je vinger. De zintuigcellen in je vinger maken impulsen. Pas als die in de sensorische schors aankomen, word je je bewust van de aanraking.</p>`,
    meer: `<p>Dat voelen in de hersenen gebeurt, zie je bij <b>fantoompijn</b>. Iemand mist een arm, maar voelt nog pijn of jeuk in de hand die er niet meer is.</p>
<p>Het stukje schors dat bij die hand hoorde, bestaat nog. Het krijgt nog steeds impulsen, bijvoorbeeld van de zenuwuiteinden in de stomp of van naburige stukjes schors. De hersenen leggen dat uit als een signaal uit de hand.</p>
<p>Sommige patiënten hebben baat bij een spiegel. Ze zien dan de gezonde hand op de plek van de ontbrekende hand bewegen.</p>`
  },
  'h-groot-klein': {
    snap: `<p>De hoeveelheid schors hangt niet af van hoe <b>groot</b> een lichaamsdeel is. Ze hangt af van hoe <b>nauwkeurig</b> je het gebruikt.</p>
<ul><li>Je rug is groot. Je beweegt hem grof en voelt er weinig verschil mee. Hij krijgt weinig schors.</li>
<li>Je vingers en lippen zijn klein. Je beweegt ze heel precies en voelt er het kleinste korreltje mee. Ze krijgen veel schors.</li></ul>
<p>Test het zelf. Laat iemand met twee potloodpunten, dicht bij elkaar, je vingertop aanraken en daarna je rug. Op je vinger voel je twee punten. Op je rug voel je er één.</p>`,
    meer: `<p>De kaart ligt niet voor altijd vast. Wie een lichaamsdeel veel en precies gebruikt, krijgt er meer schors voor.</p>
<ul><li>Bij violisten is het gebied voor de vingers van de linkerhand groter dan bij anderen.</li>
<li>Bij blinden die braille lezen, groeit het gebied voor de leesvinger.</li></ul>
<p>Het omgekeerde gebeurt ook. Valt een lichaamsdeel weg, dan nemen de buren het vrijgekomen stukje schors over. Dit vermogen om verbindingen aan te passen heet <b>plasticiteit</b>. Het is bij kinderen het grootst, maar blijft je hele leven.</p>`
  },
  'h-zien': {
    snap: `<p>Je ogen zitten voor, maar zien doe je achter in je hoofd.</p>
<ol><li>Het netvlies zet licht om in impulsen.</li>
<li>De oogzenuw brengt ze naar binnen.</li>
<li>Via de thalamus gaan ze naar de visuele schors in het achterhoofd.</li>
<li>Pas daar ontstaat het beeld dat je ervaart.</li></ol>
<p>Het oog is dus de camera. De visuele schors is het scherm.</p>`,
    meer: `<p>De visuele schors bouwt een beeld op uit onderdelen. Sommige cellen reageren alleen op een lijn in één bepaalde richting. Andere alleen op beweging, of op kleur.</p>
<p>Gebieden eromheen zetten die onderdelen in elkaar. Eén route loopt naar de slaapkwab en gaat over <b>wat</b> je ziet. Een andere loopt naar boven en gaat over <b>waar</b> het is en hoe het beweegt.</p>
<p>Schade in zo'n gebied geeft vreemde uitval. Iemand kan dan bijvoorbeeld alles zien, maar geen beweging meer: een rijdende auto is een reeks stilstaande beelden.</p>`,
    voorkennis: [{ naar: '../zintuigen/index.html', tekst: 'Zintuigen', waarom: 'Daar zie je hoe het netvlies licht omzet in impulsen.' }]
  },
  'h-primair': {
    snap: `<p>Waarnemen gaat in twee stappen. Elke stap heeft een eigen gebied.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>primair gebied</th><th>secundair gebied</th></tr></thead><tbody>
<tr><td>vraag</td><td>is er iets?</td><td>wat is het?</td></tr>
<tr><td>bij zien</td><td>vormen, kleuren, lijnen</td><td>"dat is mijn fiets"</td></tr>
<tr><td>nodig</td><td>impulsen van het zintuig</td><td>ook je geheugen</td></tr></tbody></table></div>
<p>Het secundaire gebied ligt steeds vlak naast het primaire. Het vergelijkt wat binnenkomt met wat je eerder hebt meegemaakt.</p>
<p>Een baby ziet en hoort al goed. Herkennen moet nog worden opgebouwd.</p>`,
    meer: `<p>Je merkt het verschil als je een taal hoort die je niet kent. De klanken komen gewoon binnen: je primaire gehoorschors werkt. Maar ze betekenen niets, want er is niets in je geheugen waar ze bij passen.</p>
<p>Voor taal zijn er aparte gebieden, bij de meeste mensen in de linkerhersenhelft. Eén gebied is nodig om woorden te begrijpen, een ander om zinnen te maken en uit te spreken. Ze staan in de tabel onder deze uitleg.</p>`
  },
  'h-thalamus': {
    snap: `<p>Op elk moment maken je zintuigen veel meer impulsen dan je kunt verwerken. Denk aan het gevoel van je kleren op je huid, of het zoemen van een koelkast.</p>
<p>De thalamus is de portier.</p>
<ul><li>Alles komt eerst hier binnen.</li>
<li>Wat nu van belang is, gaat door naar het juiste gebied van de schors.</li>
<li>De rest wordt afgezwakt. Je wordt het je niet bewust.</li></ul>
<p>Daarom voel je je sokken pas als iemand erover begint. De impulsen waren er steeds, maar ze kwamen niet door.</p>`,
    meer: `<p>De thalamus bestaat uit een aantal kernen. Elk zintuig heeft een eigen kern met een vaste lijn naar zijn eigen stuk schors.</p>
<p>De schors praat terug. Er lopen zelfs meer axonen van de schors naar de thalamus dan andersom. Zo stelt de schors zelf in wat hij wil ontvangen. Dat is aandacht.</p>
<p>Tijdens diepe slaap gaat de poort grotendeels dicht. Geluiden bereiken je oren en je thalamus, maar je schors nauwelijks.</p>
<p>Reukcellen sturen hun impulsen direct naar gebieden die met emotie en geheugen te maken hebben. Een geur roept daardoor snel een herinnering op.</p>`
  },
  'h-hypothalamus': {
    snap: `<p>De hypothalamus is klein, ongeveer zo groot als een amandel. Hij is de schakel tussen het zenuwstelsel en de rest van je lichaam.</p>
<p>Hij <b>meet</b> het inwendige milieu, zoals de temperatuur en de osmotische waarde van je bloed. En hij stuurt bij langs twee wegen.</p>
<div class="tabelvak"><table><thead><tr><th>weg</th><th>via</th><th>snelheid</th></tr></thead><tbody>
<tr><td>zenuwen</td><td>autonome zenuwstelsel</td><td>seconden</td></tr>
<tr><td>hormonen</td><td>hypofyse</td><td>minuten tot uren</td></tr></tbody></table></div>
<p><b>Hypo</b> betekent onder: de hypothalamus ligt onder de thalamus. De twee hebben verder een heel andere taak.</p>`,
    meer: `<p>De biologische klok is een groepje zenuwcellen vlak boven de plek waar de oogzenuwen kruisen. Elke cel heeft een eigen ritme van ongeveer 24 uur, door genen die elkaar om de beurt aan- en uitzetten.</p>
<p>Zonder daglicht loopt de klok door, maar net niet precies gelijk met de dag. Licht zet hem elke ochtend gelijk. Speciale cellen in het netvlies geven de lichtsterkte door.</p>
<p>De klok laat de pijnappelklier 's avonds <b>melatonine</b> afgeven. Bij een jetlag loopt je klok nog op de tijd van thuis.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je hoe de hypothalamus de hypofyse aanstuurt.' }]
  },
  'h-klein': {
    snap: `<p>De kleine hersenen geven zelf geen bevel om te bewegen. Ze <b>controleren</b>.</p>
<ol><li>De grote hersenen sturen een bevel naar de spieren. Een kopie gaat naar de kleine hersenen: dit is het plan.</li>
<li>Spierspoeltjes, het evenwichtsorgaan en de ogen melden wat er echt gebeurt.</li>
<li>De kleine hersenen vergelijken die twee.</li>
<li>Is er verschil, dan sturen ze een correctie terug.</li></ol>
<p>Dat gaat vele keren per seconde, onbewust. Daardoor pak je een glas in één vloeiende beweging en schiet je hand er niet voorbij.</p>`,
    meer: `<p>De kleine hersenen <b>leren</b> ook. Bij elke herhaling wordt het verschil tussen plan en uitvoering kleiner. De correctie wordt opgeslagen.</p>
<p>Na veel oefenen is er bijna geen correctie meer nodig. De beweging gaat dan vanzelf: fietsen, typen, een bal vangen. Je hoeft er niet meer bij na te denken, en dat komt goed uit, want nadenken is traag.</p>
<p>Het lerende deel is de synaps. Een verbinding die vaak tegelijk met een fout actief is, wordt zwakker gemaakt.</p>`
  },
  'h-klein-foto': { geen: 'Kijkopdracht bij een foto. Wat de kleine hersenen doen, staat in de stap ervoor.' },
  'h-plan': {
    snap: `<p>Een beweging als een bal gooien is geen enkele spiertrekking. Tientallen spieren moeten in de goede volgorde en op het goede moment samentrekken.</p>
<div class="tabelvak"><table><thead><tr><th>gebied</th><th>taak</th><th>vergelijk met</th></tr></thead><tbody>
<tr><td>premotorcortex</td><td>het plan: welke spieren, in welke volgorde</td><td>de componist</td></tr>
<tr><td>primaire motorische schors</td><td>het bevel naar elke spier</td><td>de pianist die de toetsen aanslaat</td></tr></tbody></table></div>
<p>Een <b>motorprogramma</b> is een plan dat klaarligt. Je handtekening zetten is er een. Je hoeft niet meer elke lus te bedenken: je start het programma en het loopt af.</p>`,
    meer: `<p>De premotorcortex wordt al actief vóórdat je beweegt. Met elektroden op het hoofd is dat te meten: ruim een halve seconde voor een beweging neemt de activiteit toe.</p>
<p>In dit gebied zijn bij apen cellen gevonden die actief zijn als de aap een pinda pakt, maar ook als hij <b>ziet</b> dat een ander een pinda pakt. Ze heten spiegelneuronen. Mogelijk helpen zulke cellen bij het leren door nadoen.</p>
<p>Ook in gedachten oefenen maakt dit gebied actief. Sporters en musici gebruiken dat.</p>`
  },
  'h-ganglia': {
    snap: `<p>Het klinkt omgekeerd: een gebied dat steeds remt. Vergelijk het met een auto die stationair draait met de handrem erop.</p>
<ol><li>De premotorcortex heeft veel plannen tegelijk klaarliggen.</li>
<li>De basale ganglia houden ze allemaal tegen. Zo beweeg je niet zomaar.</li>
<li>Kies je voor één beweging, dan valt alleen voor dat plan de rem weg.</li>
<li>De thalamus geeft dat plan door aan de motorische schors.</li></ol>
<p>De basale ganglia kiezen dus welke beweging mag beginnen. Alle andere blijven geremd.</p>`,
    meer: `<p>Wat er gebeurt als dit niet goed werkt, zie je bij twee ziekten.</p>
<ul><li>Bij de ziekte van <b>Parkinson</b> sterven cellen af die de basale ganglia helpen de rem los te laten. De rem blijft te sterk. Beginnen met bewegen kost veel moeite. Iemand loopt met kleine pasjes en heeft een strak gezicht.</li>
<li>Bij de ziekte van <b>Huntington</b> sterven remmende cellen af. De rem is te zwak. Er komen bewegingen die iemand niet wil.</li></ul>
<p>Dezelfde schakeling kiest ook tussen gedachten en gewoonten, niet alleen tussen bewegingen.</p>`
  },
  'h-houding': {
    snap: `<p>Elke beweging verstoort je evenwicht. Til je een arm naar voren, dan verschuift je zwaartepunt. Zonder correctie zou je voorover kantelen.</p>
<p>Twee delen lossen dat op, zonder dat je het merkt.</p>
<ul><li>De <b>hersenstam</b> krijgt informatie van het evenwichtsorgaan en de ogen. Hij stelt de spanning van rug- en beenspieren bij.</li>
<li>De <b>kleine hersenen</b> vergelijken plan en uitvoering en sturen bij.</li></ul>
<p>Een deel van die correctie komt zelfs vóór de beweging. Je kuitspieren spannen al aan net voordat je je arm optilt.</p>`,
    meer: `<p>De hersenstam verandert ook hoe sterk reflexen zijn. Dezelfde rekreflex kan sterker of zwakker worden gezet, afhankelijk van wat je doet.</p>
<p>Loop je over ijs, dan zet de hersenstam de reflexen in je benen scherper. Een kleine uitglijder geeft dan meteen een sterke correctie. Lig je ontspannen op de bank, dan staan ze zachter.</p>
<p>Een reflex is dus geen vaste, losse schakeling. Het ruggenmerg voert hem uit, maar de hersenen stellen in hoe gevoelig hij is.</p>`,
    voorkennis: [{ stap: 'r-spoel', tekst: 'Stap: Wat meet je spier?', waarom: 'Daar staat hoe de rekreflex je houding vasthoudt.' }]
  },
  'h-samen': {
    snap: `<p>Zet de gebieden uit deze reeks achter elkaar. Een voorbeeld: je vangt een bal die iemand naar je gooit.</p>
<ol><li>Ogen → thalamus → <b>visuele schors</b>: er komt iets aan.</li>
<li><b>Secundaire gebieden</b>: het is een bal, hij komt hierheen.</li>
<li><b>Premotorcortex</b>: het plan om te vangen.</li>
<li><b>Basale ganglia</b>: de rem gaat van dat plan af.</li>
<li><b>Motorische schors</b>: het bevel naar de arm.</li>
<li><b>Kleine hersenen</b> en <b>hersenstam</b>: bijsturen en overeind blijven.</li></ol>
<p>Dit alles duurt een paar tienden van een seconde.</p>`
  },

  /* ---------- Links en rechts ---------- */
  'k-kruisen': {
    snap: `<p>Volg de baan met je vinger in het beeld.</p>
<ol><li>Het bevel begint in de motorische schors van de <b>linker</b>helft.</li>
<li>De baan loopt naar beneden, de hersenstam in.</li>
<li>Onder in de hersenstam steekt ze over naar de andere kant.</li>
<li>In het ruggenmerg loopt ze aan de <b>rechter</b>kant verder.</li>
<li>Ze eindigt op een bewegingszenuwcel voor een spier rechts.</li></ol>
<p>Voor het gevoel geldt hetzelfde, in omgekeerde richting. Onthoud één regel: boven de kruising hoort links bij rechts. Onder de kruising hoort een kant bij zichzelf.</p>`,
    meer: `<p>Waarom de banen kruisen, weet niemand zeker. Het komt bij alle gewervelde dieren voor en is dus heel oud.</p>
<p>Een bekende verklaring begint bij het oog. Een lens draait het beeld om: wat links van je ligt, valt rechts op het netvlies. Dieren met kruisende banen houden zo de kaart van wat ze zien en de kaart van hun spieren aan dezelfde kant van de hersenen.</p>
<p>Niet alles kruist op dezelfde hoogte. De banen voor pijn en temperatuur steken al over in het ruggenmerg, vlak nadat ze zijn binnengekomen.</p>`
  },
  'k-beroerte': {
    snap: `<p>Een zenuwcel heeft geen voorraad. Hij heeft elke seconde O₂ en glucose uit het bloed nodig. Na een paar minuten zonder bloed sterft hij af.</p>
<p>Wat iemand daarna niet meer kan, hangt af van <b>welk</b> stuk is beschadigd.</p>
<ol><li>Zoek de kant van de schade.</li>
<li>De schade zit in de hersenen, dus boven de kruising.</li>
<li>De uitval zit daarom aan de andere kant van het lichaam.</li></ol>
<p>Zo wordt een beroerte herkend: een scheve mond, een arm die wegzakt, onduidelijk praten. Dan direct 112 bellen: hoe sneller de behandeling, hoe meer weefsel er gered wordt.</p>`,
    meer: `<p>Er zijn twee soorten beroerte. Ze vragen een tegengestelde behandeling.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>herseninfarct</th><th>hersenbloeding</th></tr></thead><tbody>
<tr><td>oorzaak</td><td>een stolsel sluit een slagader af</td><td>een bloedvat scheurt</td></tr>
<tr><td>komt voor</td><td>meestal</td><td>minder vaak</td></tr>
<tr><td>behandeling</td><td>het stolsel oplossen of weghalen</td><td>de bloeding stoppen, druk wegnemen</td></tr></tbody></table></div>
<p>Aan de buitenkant zie je het verschil niet. Daarom maakt een ziekenhuis eerst een scan.</p>
<p>Na een beroerte kunnen andere gebieden een deel van de taken overnemen. Daarom begint revalidatie zo vroeg mogelijk.</p>`,
    voorkennis: [{ stap: 'k-kruisen', tekst: 'Stap: Kruisende banen', waarom: 'Daar staat waar de banen oversteken.' }]
  },
  'k-dwarslaesie': {
    snap: `<p>Het ruggenmerg is de enige weg tussen je hersenen en je lichaam onder je hoofd. Is die weg onderbroken, dan gebeuren er twee dingen.</p>
<ul><li>Bevelen van de hersenen komen niet meer voorbij de schade: de spieren daaronder kun je niet bewust bewegen.</li>
<li>Impulsen uit de huid daaronder bereiken de hersenen niet: je voelt daar niets.</li></ul>
<p>De <b>hoogte</b> bepaalt hoeveel er uitvalt. Hoe hoger de schade, hoe meer zenuwen eronder liggen.</p>
<div class="tabelvak"><table><thead><tr><th>schade</th><th>uitval</th></tr></thead><tbody>
<tr><td>laag in de rug</td><td>benen</td></tr><tr><td>in de nek</td><td>benen, romp en armen</td></tr></tbody></table></div>`,
    meer: `<p>Het ruggenmerg onder de schade is niet dood. De zenuwcellen daar leven nog en de reflexbogen zijn heel. Een tik onder de knie geeft daarom nog steeds een reflex. Vaak is die zelfs sterker dan normaal, omdat de remmende invloed van de hersenen wegvalt.</p>
<p>Onderzoekers gebruiken dat. Bij enkele patiënten is een chip in de hersenen via een computer verbonden met elektroden op het ruggenmerg, onder de schade. De computer slaat zo een brug over de onderbreking. Deze mensen konden weer een stukje lopen.</p>`,
    voorkennis: [{ stap: 'r-knie', tekst: 'Stap: De kniepeesreflex', waarom: 'Daar staat dat een reflexboog via het ruggenmerg loopt, zonder de hersenen.' }]
  },

  /* ---------- Reflexen ---------- */
  'r-test': {
    meer: `<p>Wat leert een arts van een tik met een hamertje? Elke reflex loopt via een vast stukje van het ruggenmerg.</p>
<div class="tabelvak"><table><thead><tr><th>uitkomst</th><th>wat het kan betekenen</th></tr></thead><tbody>
<tr><td>gewone reflex</td><td>zintuig, zenuw, dat stukje ruggenmerg en de spier werken</td></tr>
<tr><td>geen of zwakke reflex</td><td>de boog zelf is ergens onderbroken</td></tr>
<tr><td>te sterke reflex</td><td>de boog is heel, maar de hersenen stellen hem niet meer bij</td></tr></tbody></table></div>
<p>Door reflexen op verschillende hoogten te testen, aan arm, knie en hiel, vindt de arts de plek van de schade. De test kost een paar seconden en doet geen pijn.</p>`
  },
  'r-knie': {
    snap: `<p>Volg de impuls door de vijf onderdelen van de boog.</p>
<ol><li><b>Zintuig.</b> De tik rekt de pees en daarmee de spier op je bovenbeen. Spierspoeltjes in die spier meten de rek.</li>
<li><b>Gevoelszenuwcel.</b> De impuls gaat naar het ruggenmerg.</li>
<li><b>Schakeling.</b> In de grijze stof zit één synaps, direct op een bewegingszenuwcel.</li>
<li><b>Bewegingszenuwcel.</b> De impuls gaat terug naar dezelfde spier.</li>
<li><b>Spier.</b> De spier trekt samen. Je onderbeen schiet naar voren.</li></ol>
<p>De hersenen doen niet mee. Daarom is een reflex snel en gaat hij altijd hetzelfde.</p>`,
    meer: `<p>Je kunt uitrekenen hoe snel dit gaat. Een voorbeeld met eigen getallen: de weg heen en terug is samen 0,9 m, de impuls gaat 30 m/s en er is één synaps van 0,5 ms.</p>
<p class="uh-som">geleiding: 0,9 ÷ 30 = 0,030 s = 30 ms<br>synaps: 0,5 ms<br>samen: 30,5 ms</p>
<p>Bijna alle tijd zit in de geleiding. De synaps kost weinig. Toch telt hij mee: bij een bewuste reactie zitten er tientallen synapsen in de weg, en is de weg zelf veel langer.</p>
<p>In het echt gaan de impulsen in deze dikke axonen met myeline sneller dan in dit voorbeeld.</p>`,
    voorkennis: [{ ...CELLEN, waarom: 'Daar zie je hoe een impuls over een axon loopt en hoe een synaps hem doorgeeft.' }]
  },
  'r-spoel': {
    snap: `<p>De kniepeesreflex is niet gemaakt voor het hamertje van de dokter. Het is een reflex die je de hele dag gebruikt.</p>
<p>Een voorbeeld: je staat rechtop en zakt een klein beetje door je knieën.</p>
<ol><li>De spier op je bovenbeen wordt uitgerekt.</li>
<li>De spierspoeltjes in die spier rekken mee en geven meer impulsen.</li>
<li>Via het ruggenmerg krijgt dezelfde spier het bevel om samen te trekken.</li>
<li>Je been strekt weer. De spier heeft zijn oude lengte terug.</li></ol>
<p>Dat is een regelkring: een afwijking van de lengte wordt meteen hersteld. Je merkt er niets van.</p>`,
    meer: `<p>Spierspoeltjes doen meer dan reflexen starten. Hun impulsen gaan ook omhoog, naar de kleine hersenen en de schors.</p>
<p>Zo weet je waar je armen en benen zijn zonder te kijken. Je kunt in het donker je schoenen strikken en een trap op lopen. Dit zintuig heet het <b>spiergevoel</b>.</p>
<p>Spieren waarmee je precies werkt, zoals in je vingers en nek, hebben per gram veel meer spoeltjes dan grote spieren voor kracht.</p>`,
    voorkennis: [{ stap: 'r-knie', tekst: 'Stap: De kniepeesreflex', waarom: 'Daar staat de weg van de reflexboog.' }]
  },
  'r-spoel-foto': { geen: 'Kijkopdracht bij een foto. Wat een spierspoeltje meet, staat in de stap ervoor.' },
  'r-pees': {
    snap: `<p>Een spier heeft twee soorten meters. Ze meten iets anders en doen het omgekeerde.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>spierspoeltje</th><th>peeslichaampje</th></tr></thead><tbody>
<tr><td>ligt</td><td>in de spier, tussen de vezels</td><td>in de pees</td></tr>
<tr><td>meet</td><td>lengte (rek)</td><td>spanning (trekkracht)</td></tr>
<tr><td>gevolg</td><td>de spier trekt samen</td><td>de spier wordt geremd</td></tr>
<tr><td>beschermt tegen</td><td>te ver uitrekken</td><td>te hard trekken</td></tr></tbody></table></div>
<p>Een pees zit vast aan het bot. Trekt de spier te hard, dan kan de pees scheuren of losraken. Het peeslichaampje voorkomt dat.</p>`,
    meer: `<p>Hoe kan een impuls een spier remmen? Een gevoelszenuwcel kan zelf alleen stimuleren. Er zit daarom een cel tussen.</p>
<ol><li>De gevoelszenuwcel van het peeslichaampje stimuleert een <b>schakelcel</b> in het ruggenmerg.</li>
<li>Die schakelcel geeft een remmende neurotransmitter af aan de bewegingszenuwcel.</li>
<li>De bewegingszenuwcel komt minder makkelijk boven de drempel en geeft minder impulsen.</li></ol>
<p>Bij normale kracht helpt dit signaal vooral om de kracht gelijkmatig te houden. Pas bij heel grote spanning schakelt het de spier uit.</p>`,
    voorkennis: [{ ...CELLEN, waarom: 'Daar zie je hoe een remmende synaps werkt en hoe een cel signalen optelt.' }]
  },
  'r-terugtrekken': {
    snap: `<p>Vanuit het ruggenmerg gaat de impuls twee kanten op. De ene weg is veel korter dan de andere.</p>
<div class="tabelvak"><table><thead><tr><th>weg</th><th>route</th><th>resultaat</th></tr></thead><tbody>
<tr><td>kort</td><td>ruggenmerg → schakelcel → bewegingszenuwcel → armspier</td><td>je hand gaat weg</td></tr>
<tr><td>lang</td><td>ruggenmerg → omhoog → thalamus → sensorische schors</td><td>je voelt pijn</td></tr></tbody></table></div>
<p>De korte weg is eerder klaar. Daardoor komt het bewegen vóór het voelen.</p>
<p>De schakelcellen maken het mogelijk dat één prikkel meer spieren tegelijk aanstuurt. Eén spier is niet genoeg om je hele arm terug te trekken.</p>`,
    meer: `<p>Stap je met je blote voet op een punaise, dan gebeurt er nog iets. Je trekt dat been op. Tegelijk strekt je andere been, zodat je niet omvalt.</p>
<p>Schakelcellen steken daarvoor over naar de andere kant van het ruggenmerg. Daar stimuleren ze de strekspieren van het andere been.</p>
<p>Eén prikkel geeft zo een heel patroon: buigen aan de ene kant, strekken aan de andere. Dat patroon ligt vast in de verbindingen van het ruggenmerg. De hersenen hoeven het niet te bedenken.</p>`,
    voorkennis: [{ stap: 'r-knie', tekst: 'Stap: De kniepeesreflex', waarom: 'Vergelijk met de boog zonder schakelcel.' }]
  },
  'r-hoofd': {
    snap: `<p>Een reflex loopt via het deel van het centrale zenuwstelsel waar de zenuw binnenkomt.</p>
<ul><li>Zenuwen van romp, armen en benen komen binnen in het <b>ruggenmerg</b>.</li>
<li>Zenuwen van ogen, oren, mond en keel komen binnen in de <b>hersenstam</b>. Ze gaan niet via het ruggenmerg.</li></ul>
<p>De opbouw van de boog is hetzelfde: zintuig, gevoelszenuwcel, schakeling, bewegingszenuwcel, spier of klier.</p>
<p>De hersenstam hoort bij de hersenen, maar je bent je er niet van bewust. Ook deze reflexen gaan dus buiten je wil om.</p>`,
    meer: `<p>De hersenstam regelt ook dingen die je leven lang doorgaan. Hier liggen de centra voor de ademhaling, de hartslag en de bloeddruk.</p>
<p>Daarom is schade aan de hersenstam zo gevaarlijk. Iemand kan grote delen van de schors missen en toch zelf ademen. Zonder hersenstam kan dat niet.</p>
<p>Niet elke reflex heeft een spier als eindpunt. Bij de speekselreflex is het een klier: voedsel in je mond geeft via de hersenstam meer speeksel.</p>`
  },

  /* ---------- Het autonome zenuwstelsel ---------- */
  'a-indeling': {
    snap: `<p>Dit is een tweede indeling. De eerste ging over de <b>plaats</b> (centraal of perifeer). Deze gaat over de <b>taak</b>.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>animaal</th><th>autonoom</th></tr></thead><tbody>
<tr><td>stuurt aan</td><td>skeletspieren</td><td>hart, gladde spieren, klieren</td></tr>
<tr><td>bewust?</td><td>meestal wel</td><td>nee</td></tr>
<tr><td>voorbeeld</td><td>een stap zetten</td><td>je hart sneller laten kloppen</td></tr></tbody></table></div>
<p><b>Autonoom</b> betekent zelfstandig: het regelt zichzelf. Je hoeft er niet aan te denken en je kunt het niet zomaar veranderen.</p>
<p>De twee indelingen lopen door elkaar. Beide delen hebben centra in het centrale zenuwstelsel en zenuwen in het perifere.</p>`,
    meer: `<p>De grens is minder scherp dan de tabel doet lijken.</p>
<ul><li><b>Ademen</b> gaat vanzelf, ook als je slaapt. Toch kun je je adem inhouden. De ademspieren zijn skeletspieren met een automatisch ritme uit de hersenstam.</li>
<li>Een <b>reflex</b> gebruikt skeletspieren, maar gaat buiten je wil om.</li></ul>
<p>Ook in de bouw is er een verschil. Bij het animale deel loopt één zenuwcel van het ruggenmerg tot aan de spier. Bij het autonome deel zijn het er twee achter elkaar, met een synaps onderweg in een zenuwknoop.</p>`,
    voorkennis: [{ stap: 'b-indeling', tekst: 'Stap: Centraal en perifeer', waarom: 'Daar staat de indeling naar plaats.' }]
  },
  'a-rust': {
    snap: `<p>Onthoud het parasympatische deel als: <b>opbouwen en opslaan</b>. Je lichaam gebruikt de rust om te verteren en te herstellen.</p>
<ul><li>De darmen bewegen meer en de klieren geven verteringssappen af.</li>
<li>Het hart klopt rustig. Meer is niet nodig.</li>
<li>De lever slaat glucose op als glycogeen.</li></ul>
<p>De <b>zwervende zenuw</b> dankt zijn naam aan zijn route. Hij begint in de hersenstam en "zwerft" langs hart, longen, maag en darmen.</p>
<p>Ezelsbruggetje: <b>p</b>arasympatisch hoort bij <b>p</b>auze.</p>`,
    meer: `<p>De zwervende zenuw is niet alleen een uitgang. Ongeveer vier van de vijf axonen erin geleiden impulsen de andere kant op: van de organen naar de hersenen.</p>
<p>Zo krijgt de hersenstam steeds bericht over de vulling van de maag, de rek van de longen en de bloeddruk. Het autonome zenuwstelsel meet dus ook.</p>
<p>De parasympatische zenuwen ontspringen op twee plekken: in de hersenstam en helemaal onderaan het ruggenmerg. Dat onderste deel regelt onder meer het legen van de blaas.</p>`
  },
  'a-actie': {
    snap: `<p>Onthoud het orthosympatische deel als: <b>energie vrijmaken, nu</b>. Alles wat helpt bij inspanning gaat aan. Alles wat kan wachten, gaat uit.</p>
<div class="tabelvak"><table><thead><tr><th>gaat omhoog</th><th>gaat omlaag</th></tr></thead><tbody>
<tr><td>hartslag en slagvolume</td><td>darmbewegingen</td></tr>
<tr><td>wijdte van de luchtwegen</td><td>afgifte van verteringssappen</td></tr>
<tr><td>glucose in het bloed</td><td>doorbloeding van darmen en huid</td></tr></tbody></table></div>
<p>De <b>grensstrengen</b> zijn twee snoeren van zenuwknopen, links en rechts van de wervelkolom. Vanuit elke knoop lopen zenuwen naar de organen.</p>`,
    meer: `<p>Het orthosympatische deel heeft twee manieren om organen te bereiken.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>zenuwen</th><th>adrenaline uit het bijniermerg</th></tr></thead><tbody>
<tr><td>weg</td><td>axon naar één orgaan</td><td>via het bloed naar alle organen</td></tr>
<tr><td>begint na</td><td>een fractie van een seconde</td><td>enkele seconden</td></tr>
<tr><td>houdt aan</td><td>kort</td><td>minuten</td></tr></tbody></table></div>
<p>Het bijniermerg is eigenlijk een omgebouwde zenuwknoop. De cellen geven hun stof niet af in een synaps, maar aan het bloed. Daardoor blijf je na een schrik nog een tijd trillerig, ook als het gevaar al weg is.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je hoe een hormoon via het bloed bij zijn doelwitcellen komt.' }]
  },
  'a-dubbel': {
    snap: `<p><b>Innervatie</b> betekent: voorzien van zenuwen. Dubbel: van twee soorten.</p>
<p>Het is geen schakelaar met twee standen. Beide delen geven steeds een beetje impulsen af. Het orgaan reageert op de <b>verhouding</b>.</p>
<p>Denk aan een schuifregelaar. Schuif je naar de ene kant, dan overheerst het parasympatische deel. Schuif je naar de andere kant, dan het orthosympatische. Daartussen zijn alle standen mogelijk.</p>
<p>In het beeld zie je dat bij het hart. Beide zenuwen eindigen bij de sinusknoop, de plek waar elke hartslag begint. De ene maakt het ritme sneller, de andere langzamer.</p>`,
    meer: `<p>Hoe kunnen twee zenuwen op dezelfde cel een tegengesteld effect hebben? Ze geven een andere neurotransmitter af, en de cel heeft voor elk een eigen receptor.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>parasympatisch</th><th>orthosympatisch</th></tr></thead><tbody>
<tr><td>stof bij het orgaan</td><td>acetylcholine</td><td>noradrenaline</td></tr></tbody></table></div>
<p>Dezelfde stof kan in het ene orgaan stimuleren en in het andere remmen. Dat hangt af van de receptor op de cel. Noradrenaline laat het hart harder werken, maar remt de spieren van de darm.</p>
<p>Veel medicijnen lijken op een van deze twee stoffen of blokkeren hun receptor.</p>`,
    voorkennis: [{ naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar zie je wat de sinusknoop doet en hoe een hartslag ontstaat.' }]
  },
  'a-pupil': {
    snap: `<p>Een spier kan maar één ding: korter worden. Hij kan niet duwen. Om de pupil zowel kleiner als groter te maken, zijn er dus twee spieren nodig.</p>
<div class="tabelvak"><table><thead><tr><th>spier in de iris</th><th>vezels lopen</th><th>trekt samen →</th><th>aangestuurd door</th></tr></thead><tbody>
<tr><td>kringspier</td><td>in een cirkel om de pupil</td><td>pupil kleiner</td><td>parasympatisch</td></tr>
<tr><td>straalsgewijze spier</td><td>als spaken van een wiel</td><td>pupil groter</td><td>orthosympatisch</td></tr></tbody></table></div>
<p>Trek een koordje om de opening van een zak aan: de opening wordt kleiner. Zo werkt de kringspier. Trek aan de rand naar buiten: de opening wordt groter. Zo werken de spaken.</p>`,
    meer: `<p>De grootte van je pupil wordt door twee dingen bepaald.</p>
<ul><li><b>Licht.</b> Bij veel licht start een reflex via de hersenstam. De kringspier trekt samen. Dat beschermt het netvlies en maakt het beeld scherper.</li>
<li><b>Je toestand.</b> Bij schrik, spanning of grote aandacht worden je pupillen groter, ook bij gelijk licht.</li></ul>
<p>Schijn je in één oog, dan worden beide pupillen kleiner. De reflex schakelt in de hersenstam naar beide kanten door.</p>`,
    voorkennis: [{ naar: '../zintuigen/index.html', tekst: 'Zintuigen', waarom: 'Daar zie je de bouw van het oog en wat het netvlies met licht doet.' }]
  },
  'a-meten': {
    snap: `<p>Om iets constant te houden, moet je het eerst meten. Daarvoor zitten er zintuigcellen in de wand van je grootste slagaders.</p>
<div class="tabelvak"><table><thead><tr><th>receptor</th><th>meet</th><th>hoe</th></tr></thead><tbody>
<tr><td>drukreceptor</td><td>bloeddruk</td><td>hoe ver de vaatwand wordt uitgerekt</td></tr>
<tr><td>chemoreceptor</td><td>pO₂, pCO₂, pH</td><td>stoffen in het bloed</td></tr></tbody></table></div>
<p>De plek is goed gekozen. De aorta voert bloed naar het hele lichaam. De halsslagaders voeren bloed naar de hersenen. Daar mag het nooit misgaan.</p>
<p>De receptoren beslissen niets. Ze sturen impulsen naar de hersenstam. Die vergelijkt de meting met de gewenste waarde en stuurt het autonome zenuwstelsel aan.</p>`,
    meer: `<p>Een drukreceptor is het vertakte uiteinde van een gevoelszenuwcel in de vaatwand. Rekt de wand uit, dan gaan ionkanalen in het membraan open en ontstaan er impulsen. Hoe sterker de rek, hoe hoger de frequentie.</p>
<p>De receptoren passen zich aan. Is de bloeddruk maandenlang te hoog, dan gaan ze die hoge druk als normaal doorgeven. Ze helpen dus goed bij snelle schommelingen, maar niet tegen blijvend hoge bloeddruk. Daarvoor zijn de nieren en hormonen nodig.</p>`,
    voorkennis: [{ naar: '../ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar zie je hoe chemoreceptoren de ademhaling bijsturen.' }]
  },
  'a-kring': {
    snap: `<p>Loop de kring één keer rond met een voorbeeld. Je staat snel op uit bed. Volg de impulsen in de animatie.</p>
<div data-uh-anim="opstaan"></div>
<ol><li><b>Verstoring.</b> Bloed zakt naar je benen. De bloeddruk in je halsslagaders daalt.</li>
<li><b>Receptor.</b> De drukreceptoren worden minder uitgerekt en geven minder impulsen.</li>
<li><b>Regelcentrum.</b> De hersenstam merkt dat op.</li>
<li><b>Effectoren.</b> Meer orthosympatische en minder parasympatische impulsen: het hart klopt sneller en slagadertjes worden nauwer.</li>
<li><b>Resultaat.</b> De bloeddruk stijgt weer.</li></ol>
<p><b>Negatief</b> betekent: het resultaat werkt de verstoring tegen. Het zegt niets over goed of slecht.</p>
<p>De getallen in de animatie zijn een voorbeeld. Het begin speelt vertraagd af, zodat je de impulsen kunt volgen.</p>`,
    meer: `<p>Soms is de kring net te traag. Je staat op en het wordt even zwart voor je ogen. Je hersenen kregen een of twee seconden te weinig bloed. Daarna heeft de reflex de bloeddruk hersteld.</p>
<p>Dit komt vaker voor als je weinig gedronken hebt, bij warm weer en bij mensen die lang en dun zijn. Er is dan minder bloed beschikbaar, of het bloed moet verder omhoog.</p>
<p>Bij een giraffe is dit probleem veel groter. Zijn hersenen zitten twee meter boven zijn hart. Hij heeft daarom een heel hoge bloeddruk en een sterke regeling in de bloedvaten van zijn hals.</p>`,
    voorkennis: [{ naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar zie je hoe hartslag en de wijdte van bloedvaten samen de bloeddruk bepalen.' }]
  },

  'h-beloning': {
    snap: `<p>Zie het als een markeerstift. Gebeurt er iets fijns, dan zet het beloningscentrum een streep onder wat je net deed: dit is de moeite waard.</p>
<ol><li>Iets fijns gebeurt, bijvoorbeeld muziek.</li>
<li>Cellen in de middenhersenen geven dopamine af in het beloningscentrum.</li>
<li>Je krijgt zin om het nog eens te doen.</li></ol>
<p>Zo helpt het je om te eten, te drinken en contact te zoeken.</p>`,
    meer: `<p>Dopamine wordt vaak het gelukshormoon genoemd. Dat klopt niet goed. Het is hier een neurotransmitter, geen hormoon. En het hoort meer bij <b>zin hebben in</b> dan bij genieten zelf.</p>
<p>Sommige drugs blokkeren de opnamepompjes. Dopamine blijft dan veel langer in de spleet. De ontvangende cel maakt na een tijd minder receptoren. Gewone dingen geven dan minder zin. Dat is een van de oorzaken van verslaving.</p>`
  },

  vervolg: [
    { naar: '../zintuigen/index.html', tekst: 'Zintuigen', waarom: 'Daar zie je waar de impulsen vandaan komen die het zenuwstelsel verwerkt.' },
    { naar: '../spieren/index.html', tekst: 'Spieren', waarom: 'Daar zie je wat er in een spier gebeurt als de impuls van een bewegingszenuwcel aankomt.' },
    { naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je het tweede regelsysteem, dat samenwerkt met het zenuwstelsel.' }
  ]
};
