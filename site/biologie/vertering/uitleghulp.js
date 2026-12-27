/* Vertering, opname en lever — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { blokjesAnimatie } from './meer-oppervlak.js';

/* Animatie bij Meer oppervlak: een blokje valt uiteen in 8 en dan in 64 blokjes (zie ./meer-oppervlak.js). Eigen getallen, niet die van de oefenvragen. */
blokjesAnimatie('meer-oppervlak');

export const HULP = {
  /* ---------- Voeding ---------- */
  'v-stoffen': {
    snap: `<p>Een voedingsstof is een stof uit je eten die je lichaam echt gebruikt. De vier woorden zeggen <b>waarvoor</b>.</p>
<div class="tabelvak"><table><thead><tr><th>functie</th><th>betekenis</th><th>voorbeeld</th></tr></thead><tbody>
<tr><td>brandstof</td><td>levert energie</td><td>glucose, vet</td></tr>
<tr><td>bouwstof</td><td>hiervan maak je cellen en weefsels</td><td>eiwit in spieren, Ca²⁺ in bot</td></tr>
<tr><td>reservestof</td><td>voorraad voor later</td><td>glycogeen, vet</td></tr>
<tr><td>beschermende stof</td><td>houdt je gezond, in kleine hoeveelheden</td><td>vitaminen, mineralen</td></tr></tbody></table></div>
<p>Eén stof kan meer functies hebben. Vet is brandstof, reservestof én bouwstof.</p>`,
    meer: `<p>Niet elke brandstof levert evenveel energie. Per gram:</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>energie</th></tr></thead><tbody>
<tr><td>koolhydraten</td><td>ongeveer 17 kJ</td></tr><tr><td>eiwitten</td><td>ongeveer 17 kJ</td></tr><tr><td>vetten</td><td>ongeveer 37 kJ</td></tr></tbody></table></div>
<p>Vet levert per gram ruim twee keer zoveel energie. Daarom is vet een compacte reservestof: een dier draagt zo weinig mogelijk extra gewicht mee.</p>
<p>Voedingsvezels zijn ook koolhydraten. Je eigen enzymen kunnen ze niet knippen. Daarom tellen ze niet mee als voedingsstof, al zijn ze wel nuttig.</p>`
  },
  'v-essentieel': {
    snap: `<p><b>Essentieel</b> betekent hier niet "het belangrijkst". Het betekent: je kunt het niet zelf maken.</p>
<p>Je eiwitten bestaan uit twintig soorten aminozuren. Je hebt ze alle twintig nodig.</p>
<ul><li>Ongeveer elf kan je lever zelf maken, door een ander aminozuur om te bouwen.</li>
<li>Negen kan dat niet. Die moeten in je eten zitten. Dat zijn de essentiële aminozuren.</li></ul>
<p>Voor vetzuren geldt hetzelfde. De meeste maak je zelf. Een paar onverzadigde vetzuren niet.</p>`,
    meer: `<p>Mist er één essentieel aminozuur, dan stopt het ribosoom op de plek waar dat aminozuur moet komen. Het eiwit komt niet af, ook al is er van de andere aminozuren genoeg.</p>
<p>Dierlijk eiwit bevat alle essentiële aminozuren in een goede verhouding. Veel planten bevatten van één ervan weinig. Graan heeft weinig lysine, peulvruchten hebben weinig methionine. Wie ze combineert, zoals rijst met bonen, krijgt toch alles binnen.</p>`
  },
  'v-ziekten': {
    snap: `<p>Twee soorten ziekten door voeding. Het verschil zit in de oorzaak.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>gebreksziekte</th><th>welvaartsziekte</th></tr></thead><tbody>
<tr><td>oorzaak</td><td>van één stof te weinig</td><td>jarenlang te veel eten, weinig bewegen, roken</td></tr>
<tr><td>oplossing</td><td>die ene stof aanvullen</td><td>lastig: het gaat om gewoonten</td></tr>
<tr><td>ontstaat</td><td>in weken tot maanden</td><td>in jaren</td></tr></tbody></table></div>
<p><b>Aanleg</b> betekent: je genen maken de kans groter of kleiner. Twee mensen met dezelfde leefstijl lopen daardoor niet hetzelfde risico.</p>`,
    meer: `<p>Elke gebreksziekte laat zien waar de stof voor dient.</p>
<ul><li><b>Vitamine C</b> is nodig om collageen te maken. Zonder collageen worden bloedvaten en tandvlees zwak.</li>
<li><b>Vitamine D</b> is nodig om Ca²⁺ op te nemen. Bij een tekort blijven botten zacht.</li>
<li><b>IJzer</b> zit in hemoglobine. Bij een tekort krijg je bloedarmoede.</li>
<li><b>Jodium</b> zit in het schildklierhormoon. In Nederland zit het daarom in bakkerszout.</li></ul>`
  },
  'v-additief': {
    snap: `<p>Een E-nummer is geen waarschuwing. Het is een keurmerk: de stof is onderzocht en toegelaten.</p>
<p>Ook stoffen uit de natuur hebben een E-nummer, zodra een fabrikant ze toevoegt.</p>
<div class="tabelvak"><table><thead><tr><th>E-nummer</th><th>stof</th></tr></thead><tbody>
<tr><td>E300</td><td>vitamine C</td></tr><tr><td>E330</td><td>citroenzuur</td></tr><tr><td>E160a</td><td>caroteen, de kleurstof uit wortels</td></tr></tbody></table></div>
<p>De vraag is dus nooit of er een E-nummer in zit. De vraag is hoeveel je ervan binnenkrijgt. Daarover gaat de volgende stap.</p>`,
    meer: `<p>Aan het nummer zie je ongeveer wat de stof doet.</p>
<div class="tabelvak"><table><thead><tr><th>nummers</th><th>groep</th></tr></thead><tbody>
<tr><td>E100 tot E199</td><td>kleurstoffen</td></tr><tr><td>E200 tot E299</td><td>conserveermiddelen</td></tr>
<tr><td>E300 tot E399</td><td>antioxidanten en zuurteregelaars</td></tr><tr><td>E400 tot E499</td><td>verdikkingsmiddelen en emulgatoren</td></tr>
<tr><td>vanaf E950</td><td>zoetstoffen</td></tr></tbody></table></div>
<p>Een conserveermiddel remt de groei van bacteriën en schimmels. Een antioxidant voorkomt dat vet met O₂ reageert en ranzig wordt.</p>`
  },
  'v-adi': {
    snap: `<p>De ADI is een hoeveelheid <b>per kilogram lichaam</b>. Wie zwaarder is, mag dus meer.</p>
<p>Een voorbeeld met eigen getallen. Een stof heeft een ADI van 2 mg per kg. Iemand weegt 70 kg.</p>
<p class="uh-som">grens per dag = 2 × 70 = 140 mg</p>
<p>Zit er in één portie 35 mg van de stof?</p>
<p class="uh-som">140 ÷ 35 = 4 porties per dag</p>
<p>Een kind van 20 kg mag van dezelfde stof 2 × 20 = 40 mg. Dat is al na ruim één portie bereikt. Daarom letten onderzoekers extra op kinderen.</p>`,
    meer: `<p>Hoe komt men aan een ADI?</p>
<ol><li>Proefdieren krijgen lange tijd elke dag de stof, in oplopende hoeveelheden.</li>
<li>Men zoekt de hoogste hoeveelheid waarbij nog <b>geen</b> effect te zien is.</li>
<li>Die hoeveelheid wordt gedeeld door 100: een factor 10 omdat mensen geen proefdieren zijn, en nog een factor 10 omdat mensen onderling verschillen.</li></ol>
<p>Kom je één dag boven de ADI, dan word je daar dus niet meteen ziek van. De grens geldt voor elke dag, een leven lang.</p>`
  },
  'v-bacterien': {
    snap: `<p>Bacteriën in je darm klinkt als een ziekte. Het is juist normaal: beide partijen hebben er voordeel van.</p>
<ul><li>De bacteriën krijgen een warme plek en voedsel dat jij niet kunt verteren.</li>
<li>Jij krijgt stoffen die je zelf niet maakt, zoals vitamine K.</li>
<li>Ze bezetten de ruimte en gebruiken het voedsel. Een ziekmakende bacterie vindt daardoor moeilijk een plek.</li></ul>
<p>Alle bacteriën samen heten de <b>darmflora</b>. Ze zitten vooral in de dikke darm. Daar beweegt de inhoud langzaam en is er geen zuur.</p>`,
    meer: `<p>In je darm leven ongeveer evenveel bacteriën als je lichaam cellen heeft. Bacteriecellen zijn veel kleiner, dus samen wegen ze maar een paar honderd gram.</p>
<p>Een baby heeft vóór de geboorte bijna geen darmbacteriën. De eerste komen van de moeder, bij de geboorte en via de melk. In de eerste levensjaren groeit de darmflora uit tot honderden soorten.</p>
<p>Welke soorten je hebt, hangt af van wat je eet. Wie veel vezels eet, heeft meer bacteriën die vezels afbreken.</p>`
  },
  'v-vezels': {
    snap: `<p>Vezels komen onverteerd in de dikke darm aan. Hoe kan dat?</p>
<ol><li>Vezels bestaan vooral uit <b>cellulose</b>, de stof van plantaardige celwanden.</li>
<li>Cellulose is een lange keten van glucose, net als zetmeel. De schakels zitten alleen anders aan elkaar.</li>
<li>Jouw enzymen passen niet op die binding. De enzymen van bacteriën wel.</li>
<li>De bacteriën gebruiken de glucose zonder O₂. Daarbij blijven kleine vetzuren over, en gassen.</li></ol>
<p>De kleine vetzuren neem jij op. Zo krijg je via een omweg toch energie uit vezels.</p>`,
    meer: `<p>Een koe leeft bijna helemaal van cellulose. Zij kan het zelf ook niet knippen. In haar pens leven bacteriën die dat doen. De koe leeft van de vetzuren die de bacteriën maken, en verteert later ook de bacteriën zelf.</p>
<p>De dikke darm heeft nog een taak: water en zouten terughalen. Per dag komt er ruim een liter vloeistof binnen. Het grootste deel gaat terug naar het bloed. Gaat de inhoud te snel door de dikke darm, dan blijft er te veel water in: diarree.</p>`
  },

  /* ---------- Van mond tot darm ---------- */
  'w-weg': {
    snap: `<p>Maak onderscheid tussen het <b>kanaal</b> en de <b>klieren</b>.</p>
<ul><li>Het verteringskanaal is één lange buis van mond tot anus. Daar gaat het voedsel doorheen.</li>
<li>Speekselklieren, lever en alvleesklier liggen ernaast. Er komt nooit voedsel in. Ze leveren alleen sap, via een buisje.</li></ul>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>wat gebeurt er vooral</th></tr></thead><tbody>
<tr><td>mond</td><td>kauwen, begin vertering zetmeel</td></tr><tr><td>maag</td><td>kneden, begin vertering eiwit</td></tr>
<tr><td>twaalfvingerige darm</td><td>sappen erbij, zuur neutraliseren</td></tr><tr><td>dunne darm</td><td>vertering afmaken, opname</td></tr>
<tr><td>dikke darm</td><td>water terug, bacteriën</td></tr></tbody></table></div>`,
    meer: `<p>Het voedsel is niet overal even lang. Ongeveer:</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>tijd</th></tr></thead><tbody>
<tr><td>slokdarm</td><td>enkele seconden</td></tr><tr><td>maag</td><td>2 tot 4 uur</td></tr><tr><td>dunne darm</td><td>3 tot 5 uur</td></tr><tr><td>dikke darm</td><td>één tot twee dagen</td></tr></tbody></table></div>
<p>De inhoud van je darm ligt eigenlijk nog <b>buiten</b> je lichaam. Pas als een stof door een darmcel heen is, zit hij in je inwendige milieu. Daarom kunnen er in je darm bacteriën leven zonder dat je ziek wordt.</p>`
  },
  'w-slikken': {
    snap: `<p>In je keel kruisen twee wegen elkaar: die van lucht en die van voedsel. Bij slikken gaan er twee deuren dicht.</p>
<div class="tabelvak"><table><thead><tr><th>deur</th><th>sluit af</th><th>anders</th></tr></thead><tbody>
<tr><td>huig, met het zachte gehemelte</td><td>neusholte</td><td>komt er eten in je neus</td></tr>
<tr><td>strotklepje</td><td>luchtpijp</td><td>verslik je je</td></tr></tbody></table></div>
<p>Alleen de weg naar de slokdarm blijft open. Zolang je slikt, kun je dus niet ademen.</p>
<p>Het is een <b>reflex</b>. Je begint er zelf mee, door de brok naar achteren te duwen. De rest gaat vanzelf en altijd op dezelfde manier.</p>`,
    meer: `<p>Komt er toch iets in de luchtpijp, dan volgt een tweede reflex: hoesten. Een stoot lucht blaast de kruimel terug.</p>
<p>Dat lucht en voedsel elkaar kruisen is geen handig ontwerp. Het is zo ontstaan in de evolutie: bij de eerste gewervelde landdieren groeiden de longen als een uitstulping van het verteringskanaal. De kruising is gebleven.</p>`
  },
  'w-peristaltiek': {
    snap: `<p>Denk aan een tube tandpasta. Je knijpt <b>achter</b> de tandpasta en die schuift naar voren.</p>
<ol><li>Achter de voedselbrok trekken de <b>kringspieren</b> samen. De buis wordt daar nauw.</li>
<li>Vóór de brok ontspannen ze. De buis is daar wijd.</li>
<li>De <b>lengtespieren</b> maken dat stuk darm korter. De brok schuift op.</li>
<li>De vernauwing loopt als een golf mee.</li></ol>
<p>Het voedsel valt dus niet naar beneden. Het wordt geduwd. Daarom kun je ook liggend slikken.</p>
<p>Vezels maken de inhoud groter. De wand wordt meer opgerekt en de spieren werken harder.</p>`,
    meer: `<p>Deze spieren zijn <b>glad spierweefsel</b>. Je kunt ze niet bewust aansturen. In de darmwand ligt een eigen netwerk van zenuwcellen dat de golf regelt. Het autonome zenuwstelsel kan het tempo alleen versnellen of afremmen.</p>
<p>Naast peristaltiek is er <b>kneden</b>: kringspieren knijpen op veel plekken tegelijk, zonder dat de inhoud opschuift. Zo mengt het voedsel met de sappen en komt alles langs de darmwand.</p>`,
    voorkennis: [{ naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar zie je hoe het autonome zenuwstelsel de darm afremt of aanzet.' }]
  },
  'w-maag': {
    snap: `<p>De maag maakt een enzym dat eiwit knipt. Maar de maagwand bestaat zelf uit eiwit. Dat wordt opgelost met drie maatregelen.</p>
<ol><li>De cellen geven het enzym af in een vorm die nog <b>niet werkt</b>: pepsinogeen.</li>
<li>Pas in de holte van de maag, in het zuur, wordt het pepsine. Daar ligt het voedsel.</li>
<li>Een laag slijm houdt zuur en pepsine weg van de wand.</li></ol>
<p>Het zoutzuur doet drie dingen: bacteriën doden, pepsine actief maken en eiwitten <b>ontvouwen</b>. Een opgevouwen eiwit is een kluwen. Uitgevouwen is het een lange draad, waar pepsine overal bij kan.</p>`,
    meer: `<p>Cellen in de maagwand pompen H⁺ naar buiten, tegen een heel groot concentratieverschil in. Dat kost veel ATP. De pomp ruilt H⁺ tegen K⁺. Cl⁻ volgt door een eigen kanaal. Zo ontstaat zoutzuur pas in de holte en niet in de cel.</p>
<p>Zoutzuur knipt een stukje van pepsinogeen af. Het pepsine dat ontstaat, knipt daarna zelf andere moleculen pepsinogeen. De omzetting versnelt zichzelf.</p>
<p>Maagzuurremmers remmen de pomp. De pH in de maag stijgt dan.</p>`
  },
  'w-helicobacter': {
    snap: `<p>Een <b>maagzweer</b> is een wond in de maagwand.</p>
<ol><li>De bacterie leeft in de slijmlaag, dicht bij de wand.</li>
<li>Ze beschadigt de slijmlaag en de cellen eronder. Er ontstaat een ontsteking.</li>
<li>Op die plek kunnen zuur en pepsine bij de wand komen.</li>
<li>Ze tasten de wand aan. De wond geneest slecht, want het zuur komt steeds terug.</li></ol>
<p>Het zuur maakt de wond dus, maar de bacterie maakt het mogelijk.</p>`,
    meer: `<p>Hoe overleeft een bacterie bij pH 2? <i>Helicobacter</i> maakt het enzym urease. Dat zet ureum uit het maagsap om in ammoniak. Ammoniak is een base en neutraliseert het zuur vlak om de bacterie. Met zweepstaartjes boort ze zich daarna de slijmlaag in, waar de pH hoger is.</p>
<p>Lang dacht men dat maagzweren door stress en zuur kwamen. Twee Australische onderzoekers toonden in de jaren tachtig aan dat een bacterie de oorzaak is. Een van hen dronk een kweek op en kreeg een maagontsteking. Sindsdien helpt een kuur met antibiotica.</p>`
  },
  'w-twaalf': {
    snap: `<p>In de twaalfvingerige darm komen drie stromen bij elkaar.</p>
<div class="tabelvak"><table><thead><tr><th>komt uit</th><th>wat</th><th>waarvoor</th></tr></thead><tbody>
<tr><td>maag</td><td>zure voedselbrij</td><td>moet verder verteerd worden</td></tr>
<tr><td>alvleesklier</td><td>HCO₃⁻ en enzymen</td><td>zuur wegnemen, knippen</td></tr>
<tr><td>lever, via de galblaas</td><td>gal</td><td>vet in kleine druppels verdelen</td></tr></tbody></table></div>
<p>Waarom moet het zuur weg? De enzymen van de darm werken niet in zuur. En de darmwand heeft minder slijm dan de maag.</p>
<p>De maagportier is een kringspier. Hij laat steeds een klein beetje door. Zo is er genoeg HCO₃⁻ voor elke portie.</p>`,
    meer: `<p>Hoe weet de alvleesklier wanneer hij sap moet afgeven? De wand van de twaalfvingerige darm meet wat er binnenkomt en geeft hormonen af aan het bloed.</p>
<ul><li>Komt er <b>zuur</b> binnen, dan geeft de wand een hormoon af dat de alvleesklier HCO₃⁻ laat afgeven.</li>
<li>Komen er <b>vet en eiwit</b> binnen, dan laat een tweede hormoon de galblaas samentrekken en de alvleesklier enzymen afgeven.</li></ul>
<p>Dat is negatieve terugkoppeling: is het zuur geneutraliseerd, dan stopt de afgifte van het eerste hormoon.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar wordt negatieve terugkoppeling stap voor stap opgebouwd.' }]
  },

  /* ---------- Knippen met enzymen ---------- */
  'k-ph': {
    snap: `<p>Een enzym is een eiwit met een vaste vorm. Het voedingsmolecuul past in een holte: het <b>actieve centrum</b>.</p>
<p>De vorm hangt af van de pH. Bij een andere pH verandert de lading van het eiwit. Het vouwt iets anders en de holte past niet meer.</p>
<p>Daarom heeft elk enzym zijn eigen plek.</p>
<ul><li>Amylase uit speeksel werkt in de mond. In de zure maag stopt het.</li>
<li>Pepsine werkt in de maag. In de darm, na het neutraliseren, stopt het.</li></ul>
<p>Het voedsel schuift dus van het ene naar het andere "gereedschap".</p>`,
    meer: `<p>Zet je de activiteit van een enzym uit tegen de pH, dan krijg je een bergje. De top is het <b>pH-optimum</b>. Links en rechts ervan daalt de activiteit snel.</p>
<p>Een kleine afwijking is omkeerbaar: bij de goede pH werkt het enzym weer. Een grote afwijking beschadigt de vorm blijvend. Dat heet <b>denaturatie</b>.</p>
<p>Voor de temperatuur geldt iets vergelijkbaars. Alle enzymen van je vertering werken het best rond 37 °C.</p>`,
    voorkennis: [{ naar: '../../scheikunde/enzymen/index.html', tekst: 'Enzymen', waarom: 'Daar zie je hoe een stof in het actieve centrum past en wat pH en temperatuur daarmee doen.' }]
  },
  'k-koolhydraten': {
    snap: `<p>Zetmeel is een lange ketting van glucose. Het knippen gaat in twee stappen.</p>
<ol><li><b>Amylase</b> knipt de ketting in stukjes van twee: maltose. Dat gebeurt in de mond en in de dunne darm.</li>
<li><b>Maltase</b> knipt maltose in twee losse glucosemoleculen. Dat gebeurt op het membraan van de darmcel.</li></ol>
<p>Alleen enkelvoudige suikers kunnen de darmcel in.</p>
<div class="tabelvak"><table><thead><tr><th>tweevoudige suiker</th><th>enzym</th><th>wordt</th></tr></thead><tbody>
<tr><td>maltose</td><td>maltase</td><td>glucose + glucose</td></tr><tr><td>lactose (melk)</td><td>lactase</td><td>glucose + galactose</td></tr>
<tr><td>sacharose (suiker)</td><td>sacharase</td><td>glucose + fructose</td></tr></tbody></table></div>
<p>De naam van het enzym is de naam van de stof met -ase erachter.</p>`,
    meer: `<p>Zetmeel, glycogeen en cellulose zijn alle drie ketens van glucose. Toch knipt amylase er maar twee van.</p>
<ul><li>In zetmeel en glycogeen zitten de schakels op dezelfde manier vast. Amylase past daarop.</li>
<li>In cellulose is elke tweede glucose omgekeerd. De keten is daardoor recht en stijf, en amylase past niet.</li></ul>
<p>Een enzym herkent dus niet alleen de bouwsteen, maar ook de binding ertussen. Dat heet <b>specifiek</b>.</p>
<p>Kauw eens lang op een stukje brood. Na een tijd proef je zoet: amylase heeft maltose gemaakt.</p>`
  },
  'k-eiwitten': {
    snap: `<p>Een eiwit is een ketting van aminozuren. Twee soorten enzymen werken samen.</p>
<ol><li>Een <b>endo</b>peptidase knipt ergens middenin (endo = binnen). Uit één lange ketting komen veel korte.</li>
<li>Een <b>exo</b>peptidase knipt alleen het laatste aminozuur van een uiteinde af (exo = buiten).</li></ol>
<p>Waarom allebei? Een lange ketting heeft maar twee uiteinden. Daar zou een exopeptidase heel lang mee bezig zijn. Na het knippen in het midden zijn er veel meer uiteinden. De exopeptidasen kunnen dan op veel plekken tegelijk werken.</p>`,
    meer: `<p>Ook de alvleesklier geeft zijn eiwitknippers af in een vorm die nog niet werkt. Anders zou de klier zichzelf verteren.</p>
<p>Trypsine komt als <b>trypsinogeen</b> in de darm. Een enzym op de darmwand knipt er een stukje af. Het trypsine dat ontstaat, zet daarna de andere enzymen uit het alvleessap aan.</p>
<p>Elke endopeptidase knipt alleen naast bepaalde aminozuren. Pepsine en trypsine knippen dus op verschillende plekken. Samen maken ze kortere stukken dan één van beide.</p>`,
    voorkennis: [{ stap: 'w-maag', tekst: 'Stap: De maag', waarom: 'Daar staat hoe pepsine ontstaat uit pepsinogeen.' }]
  },
  'k-vet': {
    snap: `<p>Bij vet gebeuren twee verschillende dingen. Ze worden vaak verward.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>galzouten</th><th>lipase</th></tr></thead><tbody>
<tr><td>wat is het</td><td>geen enzym</td><td>een enzym</td></tr>
<tr><td>wat doet het</td><td>grote druppel wordt veel kleine</td><td>knipt het vetmolecuul</td></tr>
<tr><td>het vetmolecuul</td><td>blijft heel</td><td>valt uiteen</td></tr></tbody></table></div>
<p>Emulgeren ken je van afwasmiddel: het vet in de pan verdeelt zich in druppeltjes die in het water blijven zweven.</p>
<p>Een vetmolecuul is glycerol met drie vetzuren eraan. Lipase knipt meestal de twee buitenste los. Dan blijft een <b>monoglyceride</b> over: glycerol met nog één vetzuur.</p>`,
    meer: `<p>Een galzout heeft twee kanten. De ene kant lost op in vet, de andere in water. Galzouten gaan daarom op de grens van vet en water zitten, met de waterkant naar buiten. Twee druppels met zo'n laag stoten elkaar af en vloeien niet meer samen.</p>
<p>Na het knippen helpen galzouten nog een keer. Ze vormen met vetzuren en monoglyceriden heel kleine bolletjes: <b>micellen</b>. Die brengen de vetzuren door de waterlaag naar het membraan van de darmcel.</p>`
  },
  'k-oppervlak': {
    snap: `<p>Lipase lost niet op in vet. Het kan alleen knippen aan de <b>buitenkant</b> van een druppel. Meer buitenkant betekent sneller knippen.</p>
<p>Neem een blokje kaas met ribben van 2 cm. Snijd het in 8 blokjes en daarna in 64. De hoeveelheid kaas blijft gelijk. Let op de teller.</p>
<div data-uh-anim="meer-oppervlak"></div>
<p>Zo reken je het na:</p>
<p class="uh-som">oppervlak = 6 vlakken × 2 × 2 = 24 cm²</p>
<p class="uh-som">oppervlak = 8 blokjes × 6 vlakken × 1 × 1 = 48 cm²</p>
<p>Bij elke snede komen er nieuwe snijvlakken bij. Die waren eerst binnenkant, nu buitenkant. Een vetdruppel die uiteenvalt krijgt op dezelfde manier meer buitenkant.</p>`,
    meer: `<p>Voor bolletjes geldt een vaste regel. Verdeel je één druppel in n even grote druppels, dan wordt het totale oppervlak ∛n keer zo groot.</p>
<div class="tabelvak"><table><thead><tr><th>aantal druppels</th><th>straal</th><th>oppervlak</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td>1 ×</td></tr><tr><td>125</td><td>1/5</td><td>5 ×</td></tr><tr><td>1000</td><td>1/10</td><td>10 ×</td></tr></tbody></table></div>
<p>Waarom? Het volume hangt af van r³, het oppervlak van r². Wordt de straal 10 keer zo klein, dan heeft elke druppel 100 keer zo weinig oppervlak, maar zijn er 1000 keer zoveel druppels.</p>
<p>Hetzelfde principe zie je bij longblaasjes en darmvlokken: veel kleine eenheden geven veel oppervlak.</p>`
  },
  'k-dna': {
    snap: `<p>In alles wat je eet zit DNA. Een tomaat bestaat uit cellen, en elke cel heeft een kern met DNA. Vlees en brood ook.</p>
<p>Dat DNA wordt verteerd, net als eiwit en zetmeel.</p>
<ol><li>Nucleasen knippen de lange DNA-draad in losse <b>nucleotiden</b>.</li>
<li>Andere enzymen knippen elk nucleotide in drie delen: een fosfaat, een suiker en een stikstofbase.</li>
<li>Die losse delen neem je op.</li></ol>
<p>De volgorde van de basen is dan weg. En in die volgorde zat de informatie. Je cellen bouwen er hun eigen DNA mee, in hun eigen volgorde.</p>`,
    meer: `<p>Dit is van belang bij genetisch veranderd voedsel. Een gen dat in maïs is gezet, bestaat uit dezelfde vier nucleotiden als elk ander gen. Je enzymen knippen het op dezelfde manier. Het gen kan dus niet via je darm in je eigen DNA komen.</p>
<p>Of zo'n gewas veilig is, hangt daarom niet af van het DNA zelf. Het hangt af van het eiwit dat de plant ermee maakt. Dat eiwit wordt onderzocht voordat het gewas wordt toegelaten.</p>`,
    voorkennis: [{ naar: '../dna-kopieren/index.html', tekst: 'DNA kopiëren en lezen', waarom: 'Daar zie je hoe een nucleotide is opgebouwd en hoe de volgorde van de basen informatie vastlegt.' }]
  },

  /* ---------- Opname ---------- */
  'o-vlokken': { geen: 'Kijkopdracht bij een foto. De bouw van een darmvlok staat in de volgende stap.' },
  'o-doorsnede': {
    snap: `<p>Een darmvlok is een vingertje van ongeveer een millimeter. Kijk wat erin zit en wat daar naartoe gaat.</p>
<div class="tabelvak"><table><thead><tr><th>in de vlok</th><th>neemt mee</th></tr></thead><tbody>
<tr><td>haarvaten</td><td>glucose, aminozuren, water, zouten</td></tr>
<tr><td>lymfevat</td><td>vetten</td></tr></tbody></table></div>
<p>Een stof uit de darm hoeft maar door één laag cellen om bij een haarvat te komen. Die korte afstand maakt de opname snel.</p>
<p>Het bloed stroomt steeds door en neemt de stoffen mee. Zo blijft de concentratie in het haarvat laag en gaat de opname door.</p>`,
    meer: `<p>Darmcellen hebben een zwaar leven: zuur, enzymen en voedsel dat erlangs schuurt. Ze leven maar een paar dagen.</p>
<p>Tussen de vlokken liggen kuiltjes met <b>stamcellen</b>. Die delen voortdurend. De nieuwe cellen schuiven langs de vlok omhoog en laten aan de top los. Je vervangt zo elke week de hele bekleding van je dunne darm.</p>
<p>Daarom heeft de darm snel last van alles wat celdeling remt.</p>`
  },
  'o-microvilli': {
    snap: `<p>Er zijn drie vergrotingen, elk op een andere schaal. Ze worden vaak door elkaar gehaald.</p>
<div class="tabelvak"><table><thead><tr><th>naam</th><th>wat is het</th><th>grootte</th></tr></thead><tbody>
<tr><td>darmplooi</td><td>plooi van de hele wand</td><td>met het blote oog te zien</td></tr>
<tr><td>darmvlok</td><td>uitstulping met duizenden cellen</td><td>ongeveer 1 mm</td></tr>
<tr><td>microvilli</td><td>uitstulpingen van het membraan van één cel</td><td>ongeveer 1 µm</td></tr></tbody></table></div>
<p>Een darmvlok is dus een stukje weefsel. Microvilli zijn een deel van een cel.</p>
<p>Veel mitochondriën in een cel betekenen altijd: deze cel gebruikt veel ATP. Hier is dat voor de pompen in het membraan.</p>`,
    meer: `<p>De microvilli doen meer dan oppervlak leveren. In hun membraan zitten ook enzymen vast, zoals maltase, lactase en sacharase.</p>
<p>De laatste knip gebeurt dus op het membraan zelf, vlak naast de transporteiwitten. De glucose die vrijkomt, wordt meteen opgenomen. Er gaat weinig verloren aan bacteriën in de darm.</p>
<p>Onder de microscoop zien de microvilli samen eruit als de haren van een borstel. Vandaar de naam <b>borstelzoom</b>.</p>`
  },
  'o-oppervlak': {
    snap: `<p>De drie vergrotingen moet je <b>vermenigvuldigen</b>, niet optellen. Elke vergroting werkt op het oppervlak dat er al is.</p>
<p>Een voorbeeld met ronde, verzonnen getallen. Stel: plooien maken het oppervlak 2 keer zo groot, vlokken 5 keer en microvilli 10 keer.</p>
<p class="uh-som">2 × 5 × 10 = 100 keer zo groot (en niet 2 + 5 + 10 = 17)</p>
<p>Vergelijk het met een handdoek. De lussen maken de stof groter. Elk lusje bestaat weer uit draadjes. En elk draadje uit vezels.</p>
<p>De buis zelf wordt niet langer of dikker. Al dat oppervlak past in je buik.</p>`,
    meer: `<p>In oudere boeken staat dat de dunne darm zo groot is als een tennisveld: 250 tot 300 m². Dat getal was berekend uit darmen van overleden mensen. Zonder spierspanning is een darm veel langer en wijder.</p>
<p>In 2014 maten twee Zweedse onderzoekers opnieuw, met moderne beelden van levende mensen. Zij kwamen op ongeveer 30 m². Dat is een half badmintonveld.</p>
<p>Zo werkt wetenschap: een getal dat tientallen jaren in de boeken stond, werd bijgesteld toen iemand het beter kon meten.</p>`
  },
  'o-glucose': {
    snap: `<p>Glucose moet de cel in, ook als daar al meer glucose zit dan in de darm. Dat lukt met een omweg in vier stappen.</p>
<ol><li>Aan de bloedkant pompt de Na⁺-K⁺-pomp Na⁺ de cel uit. Dat kost ATP.</li>
<li>In de cel is daardoor weinig Na⁺. In de darm is veel Na⁺.</li>
<li>Na⁺ "wil" de cel in. Dat kan alleen door de <b>symporter</b>, en die draait alleen als er ook een glucose instapt.</li>
<li>In de cel loopt de glucose op. Aan de bloedkant gaat ze door een poort naar buiten, van veel naar weinig.</li></ol>
<p>Het ATP wordt dus bij de pomp gebruikt, niet bij de symporter. Daarom heet het <b>secundair</b> actief transport.</p>`,
    meer: `<p>Dit mechanisme redt levens. Bij zware diarree, zoals bij cholera, verliest iemand liters water. Alleen water drinken helpt weinig: het wordt slecht opgenomen.</p>
<p>Een oplossing met zout <b>en</b> glucose werkt wel. De symporter neemt Na⁺ en glucose samen op. De osmotische waarde in de darmcel en het weefsel stijgt, en water volgt door osmose.</p>
<p>Deze drank is goedkoop en overal te maken. Aminozuren gaan op dezelfde manier naar binnen, met eigen symporters.</p>`,
    voorkennis: [{ naar: '../nieren/index.html', tekst: 'Nieren', waarom: 'Daar werkt dezelfde symporter in het nierbuisje, en kun je de pomp uitzetten om te zien wat er gebeurt.' }]
  },
  'o-vetten': {
    snap: `<p>Vet neemt een andere weg dan glucose. Volg de stappen.</p>
<ol><li>Vetzuren en monoglyceriden lossen op in het membraan. Ze hebben geen transporteiwit nodig.</li>
<li>In de cel worden ze weer aan elkaar gezet tot vet.</li>
<li>De cel verpakt het vet in een bolletje met een laag eiwit eromheen: een <b>chylomicron</b>.</li>
<li>Dat bolletje is te groot voor de wand van een haarvat. De wand van een lymfevat heeft grotere openingen.</li>
<li>De lymfe stroomt naar een ader bij het sleutelbeen.</li></ol>
<p>Gevolg: glucose en aminozuren gaan via de poortader eerst naar de lever. Vet komt in het bloed zonder eerst langs de lever te gaan.</p>`,
    meer: `<p>Na een vette maaltijd is de lymfe uit de darm melkwit. Dat komt door de vele chylomicronen: ze verstrooien het licht, net als de vetdruppels in melk.</p>
<p>Niet alle vetzuren nemen de omweg. Korte vetzuren lossen redelijk op in water. Zij gaan direct naar de haarvaten en via de poortader naar de lever. Dat geldt ook voor de kleine vetzuren die bacteriën in de dikke darm maken.</p>
<p>In het bloed knipt een lipase op de wand van de haarvaten het vet uit de chylomicronen. Spiercellen en vetcellen nemen de vetzuren op.</p>`,
    voorkennis: [{ naar: '../haarvaten/index.html', tekst: 'Haarvaten, lymfe en stolling', waarom: 'Daar volg je de lymfe tot ze weer in het bloed komt.' }]
  },

  /* ---------- De lever ---------- */
  'l-lobjes': { geen: 'Kijkopdracht bij een foto. Hoe het bloed door een lobje stroomt, staat in de volgende stap.' },
  'l-aanvoer': {
    snap: `<p>De lever krijgt bloed uit twee vaten en voert het af door één.</p>
<div class="tabelvak"><table><thead><tr><th>vat</th><th>komt van</th><th>bevat veel</th><th>bevat weinig</th></tr></thead><tbody>
<tr><td>poortader</td><td>darmen</td><td>voedingsstoffen</td><td>O₂</td></tr>
<tr><td>leverslagader</td><td>aorta</td><td>O₂</td><td>voedingsstoffen</td></tr></tbody></table></div>
<p>Het bloed uit de poortader is al door de haarvaten van de darm geweest. Het heeft daar O₂ afgegeven. Daarom is de leverslagader nodig.</p>
<p>In een lobje stroomt het bloed van de hoeken naar het midden, door wijde haarvaten: de <b>sinusoïden</b>. Daarna gaat het via de centrale ader en de leverader naar de onderste holle ader.</p>`,
    meer: `<p>Een <b>poortader</b> is een ader die niet naar het hart gaat, maar naar een tweede net van haarvaten. Het bloed gaat dus door twee netten achter elkaar: eerst in de darm, dan in de lever.</p>
<p>De wand van een sinusoïde heeft grote openingen. Het bloedplasma komt direct tegen de levercellen aan. Zelfs eiwitten kunnen erdoor, in beide richtingen.</p>
<p>In de sinusoïden zitten ook macrofagen vast. Zij ruimen bacteriën op die door de darmwand zijn gekomen, voordat het bloed de rest van het lichaam bereikt. De gal stroomt in eigen buisjes de andere kant op: van het midden naar de hoeken.</p>`
  },
  'l-koolhydraten': {
    snap: `<p>De lever werkt als een spaarpot voor glucose.</p>
<div class="tabelvak"><table><thead><tr><th>moment</th><th>bloed uit de darm</th><th>wat doet de lever</th></tr></thead><tbody>
<tr><td>na een maaltijd</td><td>veel glucose</td><td>glucose → glycogeen (opslaan)</td></tr>
<tr><td>uren later</td><td>weinig glucose</td><td>glycogeen → glucose (afgeven)</td></tr></tbody></table></div>
<p>Glycogeen is een lange, vertakte keten van glucose. Het lost niet op en heeft dus geen invloed op de osmotische waarde van de cel.</p>
<p>Het bloed dat de lever <b>verlaat</b>, bevat daardoor steeds ongeveer evenveel glucose. Je hersenen hebben dat nodig: zij gebruiken dag en nacht glucose.</p>`,
    meer: `<p>De lever krijgt de opdracht van twee hormonen uit de alvleesklier. <b>Insuline</b> zegt: opslaan. <b>Glucagon</b> zegt: afgeven.</p>
<p>De voorraad is klein: ongeveer 100 gram. Na een nacht slapen is die grotendeels op. De lever maakt dan nieuwe glucose uit aminozuren en uit glycerol.</p>
<p>Ook spieren slaan glycogeen op. Maar een spiercel mist het enzym om glucose weer af te geven aan het bloed. Die voorraad is dus alleen voor de spier zelf.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je hoe insuline en glucagon de glucose in je bloed regelen.' }]
  },
  'l-vet': {
    snap: `<p>Wat gebeurt er met glucose die je niet meteen nodig hebt? Er zijn twee voorraden, na elkaar.</p>
<ol><li>Eerst <b>glycogeen</b>, in lever en spieren. Die voorraad is snel beschikbaar, maar klein.</li>
<li>Is die vol, dan maakt de lever van glucose <b>vet</b>. Die voorraad, in het vetweefsel, heeft bijna geen grens.</li></ol>
<p>Je kunt dus ook vetweefsel opbouwen door veel suiker te eten, zonder vet te eten.</p>
<p>Het vet moet van de lever naar het vetweefsel. Vet lost niet op in bloed. De lever verpakt het daarom in een <b>lipoproteïne</b>: een bolletje met eiwit aan de buitenkant.</p>`,
    meer: `<p>De weg van glucose naar vet is eenrichtingsverkeer. Je lichaam kan van vetzuren geen glucose maken. Alleen het glyceroldeel van een vetmolecuul kan de lever ombouwen tot glucose.</p>
<p>Daarom breekt je lichaam bij lang vasten ook spiereiwit af: aminozuren kunnen wel glucose worden, en je hersenen hebben glucose nodig.</p>
<p>Maakt de lever jarenlang meer vet dan hij afvoert, dan blijft er vet in de levercellen achter. Dat heet leververvetting. Het komt voor bij veel alcohol, maar ook bij veel suiker.</p>`
  },
  'l-eiwit': {
    snap: `<p>Elk aminozuur heeft twee delen: een <b>aminogroep</b> (met stikstof) en een <b>koolstofskelet</b>. Het skelet is bij elk aminozuur anders.</p>
<p>Bij transaminering wordt de aminogroep verplaatst.</p>
<ol><li>De lever heeft te veel van aminozuur A en te weinig van aminozuur B.</li>
<li>Een enzym haalt de aminogroep van A af.</li>
<li>Het zet die groep op het koolstofskelet van B. Nu is er een molecuul B bij.</li></ol>
<p>Dat lukt alleen als de cel het skelet van B zelf kan maken. Bij een essentieel aminozuur kan dat niet. Dan valt er niets om te bouwen.</p>`,
    meer: `<p>De enzymen die dit doen, heten transaminasen. Ze horen <b>in</b> de levercel te zitten.</p>
<p>Gaan er levercellen kapot, dan komen deze enzymen in het bloed. Een arts kan ze daar meten. Veel transaminase in het bloed is een teken van leverschade, bijvoorbeeld door een virus, alcohol of een medicijn.</p>
<p>Zo zegt een eenvoudige bloedtest iets over een orgaan waar je niet in kunt kijken.</p>`,
    voorkennis: [{ stap: 'v-essentieel', tekst: 'Stap: Essentieel', waarom: 'Daar staat wat essentiële aminozuren zijn.' }]
  },
  'l-afbreken': {
    snap: `<p>Glucose en vet kun je opslaan. Aminozuren niet. Wat over is, wordt afgebroken.</p>
<ol><li>De lever haalt de aminogroep eraf. Daarbij ontstaat <b>ammoniak</b>. Dat is giftig.</li>
<li>De lever maakt van ammoniak en CO₂ meteen <b>ureum</b>. Dat is veel minder giftig.</li>
<li>Ureum gaat met het bloed naar de nieren en verlaat je lichaam met de urine.</li>
<li>Het koolstofskelet blijft over. Dat wordt brandstof, of de lever maakt er glucose of vet van.</li></ol>
<p>Ureum komt dus uit eiwit. Wie veel eiwit eet, maakt meer ureum.</p>`,
    meer: `<p>Alcohol wordt in twee stappen afgebroken. Eerst ontstaat aceetaldehyde, een giftige stof. Daarna maakt een tweede enzym er azijnzuur van, en dat gaat de verbranding in.</p>
<p>De enzymen werken op hun maximale snelheid. De lever breekt daardoor elk uur ongeveer dezelfde hoeveelheid af, hoeveel iemand ook gedronken heeft. Koffie of een koude douche verandert dat niet.</p>
<p>Veel medicijnen en gifstoffen lossen slecht op in water. De lever zet er een groep aan die wel oplost. Daarna kunnen de nieren ze uitscheiden.</p>`,
    voorkennis: [{ naar: '../nieren/index.html', tekst: 'Nieren', waarom: 'Daar volg je ureum door de nier tot in de urine.' }]
  },

  /* ---------- Gal en cholesterol ---------- */
  'g-kringloop': {
    snap: `<p>Galzouten worden niet verbruikt. Ze doen hun werk en gaan terug. Volg het rondje.</p>
<ol><li>De lever maakt galzouten en geeft ze af in de gal.</li>
<li>De galblaas bewaart de gal tot er een maaltijd komt.</li>
<li>In de dunne darm emulgeren de galzouten het vet.</li>
<li>Aan het einde van de dunne darm worden ze opgenomen in het bloed.</li>
<li>De poortader brengt ze naar de lever. Die geeft ze opnieuw af.</li></ol>
<p>Het kleine deel dat niet wordt opgenomen, verlaat je lichaam met de ontlasting. Alleen dat deel hoeft de lever nieuw te maken.</p>`,
    meer: `<p>De lever maakt galzouten uit cholesterol. De kringloop bespaart dus cholesterol en energie. Tijdens één maaltijd gaan dezelfde galzouten een paar keer rond.</p>
<p>Hiervan wordt gebruikgemaakt in een medicijn. Het bindt galzouten in de darm, zodat ze niet meer worden opgenomen. De lever moet dan nieuwe maken en haalt daarvoor cholesterol uit het bloed.</p>
<p>In gal zit ook een afvalstof: de gele kleurstof die overblijft bij de afbraak van hemoglobine. Bacteriën in de darm zetten die om. Dat geeft ontlasting haar bruine kleur.</p>`
  },
  'g-galstenen': {
    snap: `<p>Hoe ontstaat een steen in een vloeistof?</p>
<ol><li>De galblaas haalt water uit de gal. De gal wordt geconcentreerder.</li>
<li>In gal zit cholesterol. Dat lost bijna niet op in water. Galzouten houden het in oplossing.</li>
<li>Is er te veel cholesterol of zijn er te weinig galzouten, dan slaat het cholesterol neer als kristallen.</li>
<li>De kristallen groeien aan tot een steen.</li></ol>
<p>Veel mensen merken er niets van. Pas als een steen in de afvoerbuis klem zit, geeft dat pijn. Dat gebeurt vaak na een vette maaltijd, want dan trekt de galblaas samen.</p>`
  },
  'g-lipoproteine': {
    snap: `<p>Een lipoproteïne is een verpakking. De naam zegt wat erin zit: lipo = vet, proteïne = eiwit.</p>
<ul><li><b>Binnenin</b> zitten vet en cholesterol. Die stoten water af.</li>
<li><b>Buitenom</b> ligt één laag fosfolipiden. De staarten wijzen naar binnen, naar het vet. De koppen wijzen naar buiten, naar het water.</li>
<li>In die laag steken eiwitten.</li></ul>
<p>Van buiten gezien is het bolletje dus "waterminnend". Zo kan vet toch met het bloed mee.</p>
<p>Let op: een celmembraan heeft een <b>dubbele</b> laag fosfolipiden. Hier is het een enkele laag, want binnenin zit geen water maar vet.</p>`,
    meer: `<p>De eiwitten aan de buitenkant zijn adreslabels. Een cel met de juiste receptor herkent het label en neemt het deeltje of de inhoud op.</p>
<p>Er zijn verschillende soorten. Ze verschillen in de verhouding tussen vet en eiwit. Vet is lichter dan eiwit. Hoe meer eiwit, hoe groter de dichtheid.</p>
<div class="tabelvak"><table><thead><tr><th>soort</th><th>gemaakt in</th><th>dichtheid</th></tr></thead><tbody>
<tr><td>chylomicron</td><td>darmcel</td><td>laagst (bijna alleen vet)</td></tr><tr><td>LDL</td><td>ontstaat in het bloed uit deeltjes van de lever</td><td>laag</td></tr><tr><td>HDL</td><td>lever en darm</td><td>hoog (veel eiwit)</td></tr></tbody></table></div>
<p>LDL en HDL zijn Engelse afkortingen: low en high density lipoprotein.</p>`,
    voorkennis: [{ stap: 'o-vetten', tekst: 'Stap: Vetten', waarom: 'Daar staat hoe de darmcel vet verpakt in een chylomicron.' }]
  },
  'g-ldl-hdl': {
    snap: `<p>Je hoort vaak "goed" en "slecht" cholesterol. Dat klopt niet helemaal: het cholesterol is hetzelfde. De <b>richting</b> verschilt.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>LDL</th><th>HDL</th></tr></thead><tbody>
<tr><td>richting</td><td>van de lever naar de cellen</td><td>van de cellen naar de lever</td></tr>
<tr><td>veel ervan</td><td>meer cholesterol blijft in de vaatwand</td><td>meer cholesterol wordt opgeruimd</td></tr></tbody></table></div>
<p>Cholesterol zelf is geen gif. Elke cel heeft het nodig voor zijn membraan. Je lichaam maakt er ook hormonen en galzouten van.</p>
<p>Het gaat mis als er meer wordt gebracht dan de cellen opnemen. Dan blijft LDL lang in het bloed en dringt het de vaatwand in.</p>`,
    meer: `<p>Een cel neemt LDL op met een <b>LDL-receptor</b> op zijn membraan. Heeft een cel genoeg cholesterol, dan maakt hij minder receptoren.</p>
<p>Bij sommige mensen werkt het gen voor deze receptor niet goed. LDL blijft dan in het bloed, hoe gezond ze ook eten. Dat is een voorbeeld van aanleg.</p>
<p>Een veelgebruikt medicijn remt het enzym waarmee de lever zelf cholesterol maakt. De levercel krijgt een tekort en maakt extra LDL-receptoren. Zo haalt de lever meer LDL uit het bloed.</p>`,
    voorkennis: [{ stap: 'g-lipoproteine', tekst: 'Stap: Lipoproteïne', waarom: 'Daar staat hoe zo\'n deeltje is opgebouwd.' }]
  },

  'w-gastrine': {
    snap: `<p>Er zijn twee signalen, na elkaar:</p>
<ul><li><b>Gastrine</b> zegt: er is eten, maak zuur.</li>
<li><b>Secretine</b> zegt: het zuur is in de darm, maak het onschadelijk.</li></ul>
<p>Beide gaan door het bloed. Alleen cellen met de goede receptor reageren. Is het zuur weg, dan stopt secretine vanzelf. Dat is negatieve terugkoppeling.</p>`,
    meer: `<p>De darmwand geeft ook <b>CCK</b> af als er vet en eiwit in de darm komen. Dat laat de galblaas samentrekken. De alvleesklier geeft dan enzymen af.</p>
<p>Secretine en CCK vertragen allebei de maag. Zo krijgt de dunne darm tijd om de brij te verwerken.</p>`
  },
  'l-ijzer': {
    snap: `<p>Volg hemoglobine als een auto op de sloop. Alles krijgt een eigen bestemming.</p>
<ul><li><b>Eiwit</b>: wordt geknipt tot aminozuren. Die gebruikt je lichaam opnieuw.</li>
<li><b>IJzer</b>: gaat in opslag en daarna naar het beenmerg.</li>
<li><b>De rest van heem</b>: wordt afval, eerst groen en dan geel. Dat gaat met de gal weg.</li></ul>`,
    meer: `<p>Je ziet dezelfde kleuren bij een blauwe plek. Eerst is hij rood of blauw, daarna groen (biliverdine) en dan geel (bilirubine). Macrofagen ruimen daar het gelekte bloed op.</p>
<p>Darmbacteriën zetten bilirubine om in een bruine stof. Daardoor is ontlasting bruin. Bij een afgesloten galgang wordt die juist heel licht.</p>`
  },
  'l-ferritine': { geen: 'Afbeelding bij de stap ervoor; daar staan de hulpteksten.' },

  vervolg: [
    { naar: '../nieren/index.html', tekst: 'Nieren', waarom: 'Daar zie je hoe het ureum uit de lever je lichaam verlaat.' },
    { naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar ga je verder met insuline en glucagon, die de lever aansturen.' },
    { naar: '../haarvaten/index.html', tekst: 'Haarvaten, lymfe en stolling', waarom: 'Daar zie je hoe LDL in de vaatwand een plaque vormt.' }
  ]
};
