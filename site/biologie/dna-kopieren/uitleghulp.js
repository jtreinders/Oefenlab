/* DNA kopiëren en lezen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { pcrAnimatie } from './pcr-rondes.js';

/* Animatie bij PCR: drie rondes achter elkaar, met een teller per soort streng (zie ./pcr-rondes.js). Eigen getallen, niet die van de oefenvragen. */
pcrAnimatie('pcr-rondes');

export const HULP = {
  /* ---------- Bouw van DNA ---------- */
  'b-nucleotiden': {
    snap: `<p>Een nucleotide is één schakel van de DNA-ketting. Elke schakel heeft drie delen.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>taak</th><th>verschilt per schakel?</th></tr></thead><tbody>
<tr><td>fosfaatgroep</td><td>verbindt de schakel met de volgende</td><td>nee</td></tr>
<tr><td>suiker (deoxyribose)</td><td>het middenstuk, hieraan zit de base</td><td>nee</td></tr>
<tr><td>base: A, T, C of G</td><td>de "letter"</td><td>ja</td></tr></tbody></table></div>
<p>Suiker en fosfaat wisselen elkaar af en vormen de ruggengraat van de streng. Die is overal gelijk. De basen steken opzij uit. Hun <b>volgorde</b> is de informatie.</p>`,
    meer: `<p>De koolstofatomen van de suiker hebben een nummer: 1' tot en met 5'. Het streepje spreek je uit als "accent".</p>
<ul><li>Aan <b>1'</b> zit de base.</li>
<li>Aan <b>3'</b> zit een OH-groep. Daar komt het volgende nucleotide aan vast.</li>
<li>Aan <b>5'</b> zit de fosfaatgroep.</li></ul>
<p>Deze nummers heb je verderop nodig: ze geven de richting van een streng aan.</p>
<p>RNA heeft een andere suiker, ribose. Die heeft aan 2' een OH-groep. Bij deoxyribose ontbreekt daar een zuurstofatoom: de-oxy betekent "zonder zuurstof". In Binas staat ook de spelling desoxyribose.</p>`
  },
  'b-paren': {
    snap: `<p>De twee strengen zitten aan elkaar met hun basen, als de treden van een ladder. Elke trede bestaat uit twee basen die op elkaar passen.</p>
<p class="uh-som">A hoort bij T · C hoort bij G</p>
<p><b>Complementair</b> betekent: elkaar aanvullend. Ken je de ene streng, dan ken je de andere. Een voorbeeld:</p>
<p class="uh-som">streng 1: G A T T C<br>streng 2: C T A A G</p>
<p>De strengen zijn dus niet gelijk. Ze zijn elkaars "negatief".</p>
<p>Een waterstofbrug is een zwakke binding. Eén brug breekt makkelijk, maar duizenden achter elkaar houden de strengen stevig bij elkaar. En toch kan een enzym ze openritsen.</p>`,
    meer: `<p>Waarom past A niet op C, of A op G? Er zijn twee redenen.</p>
<ul><li><b>Grootte.</b> A en G zijn grote basen met twee ringen. T en C zijn klein, met één ring. Een trede bestaat altijd uit een grote en een kleine. Zo is de ladder overal even breed.</li>
<li><b>Vorm.</b> De plekken waar waterstofbruggen kunnen ontstaan, liggen bij A en T precies tegenover elkaar, en bij C en G ook. Bij andere combinaties passen ze niet.</li></ul>
<p>Past er toch een verkeerde base tegenover, dan ontstaat er een bobbel in de helix. Herstelenzymen herkennen die.</p>`
  },
  'b-rekenen': {
    snap: `<p>Dit volgt direct uit de vaste paren. Tegenover elke A staat een T. Er zijn er dus evenveel. Hetzelfde geldt voor C en G.</p>
<p>Daardoor hoef je maar één percentage te weten. Een voorbeeld: van de basen in een stuk DNA is 22% C.</p>
<ol><li>G is evenveel als C: ook 22%.</li>
<li>Samen is dat 44%.</li>
<li>Voor A en T samen blijft over: 100 − 44 = 56%.</li>
<li>A en T zijn gelijk: elk 28%.</li></ol>
<p>Controleer: 22 + 22 + 28 + 28 = 100.</p>
<p>Ook waterstofbruggen kun je tellen. Een stuk van 7 paren met 3 paren A–T heeft 4 paren C–G.</p>
<p class="uh-som">3 × 2 + 4 × 3 = 6 + 12 = 18 waterstofbruggen</p>`,
    meer: `<p>Deze regel is ouder dan het model van DNA. De scheikundige Erwin Chargaff mat rond 1950 de basen in DNA van allerlei soorten. Hij vond steeds A = T en C = G, maar begreep niet waarom.</p>
<p>Watson en Crick gebruikten zijn getallen in 1953. Vaste paren verklaarden de regel in één keer.</p>
<p>De regel geldt alleen voor <b>dubbelstrengs</b> DNA. Sommige virussen hebben enkelstrengs DNA. Daar is er geen tweede streng, en hoeft A niet gelijk te zijn aan T. Zo kun je aan de percentages zien met welk soort erfelijk materiaal je te maken hebt.</p>`,
    voorkennis: [{ stap: 'b-paren', tekst: 'Stap: Vaste paren', waarom: 'Daar staat welke basen bij elkaar horen.' }]
  },
  'b-richting': {
    snap: `<p>Een nucleotide is niet symmetrisch. Het heeft een "kop" en een "staart", net als een pijl.</p>
<ul><li>De kant met de fosfaatgroep heet <b>5'</b>.</li>
<li>De kant met de OH-groep heet <b>3'</b>.</li></ul>
<p>In een streng wijzen alle nucleotiden dezelfde kant op. De hele streng heeft dus ook een 5'-eind en een 3'-eind.</p>
<p>De twee strengen liggen omgekeerd tegen elkaar, als twee rijbanen van een weg.</p>
<p class="uh-som">5' – G A T T C – 3'<br>3' – C T A A G – 5'</p>
<p>Schrijf bij een streng altijd op welke kant 5' is. Zonder dat weet je niet hoe je hem moet lezen.</p>`,
    meer: `<p>De richting is geen detail. Enzymen kunnen maar in één richting werken.</p>
<ul><li>DNA-polymerase kan een nieuw nucleotide alleen vastzetten aan een vrije OH-groep. Die zit aan de 3'-kant. Een streng groeit dus altijd aan zijn 3'-eind.</li>
<li>Ook RNA wordt van 5' naar 3' gemaakt.</li>
<li>Een ribosoom leest mRNA van 5' naar 3'.</li></ul>
<p>Dat de strengen tegengesteld lopen, maakt het kopiëren ingewikkeld. Bij de replicatievork zie je wat de cel daarvoor heeft bedacht.</p>`,
    voorkennis: [{ stap: 'b-nucleotiden', tekst: 'Stap: Nucleotiden', waarom: 'Daar staan de drie delen van een nucleotide.' }]
  },
  'b-helix': {
    snap: `<p>Neem een touwladder en draai de onderkant een paar slagen rond. Dan heb je de vorm van DNA.</p>
<ul><li>De twee touwen zijn de ruggengraten van suiker en fosfaat. Ze zitten aan de buitenkant.</li>
<li>De treden zijn de basenparen. Ze liggen binnenin, plat op elkaar gestapeld.</li></ul>
<p><b>Helix</b> betekent schroef. Dubbel: er draaien twee strengen om elkaar.</p>
<p>Dat de basen binnenin zitten, is nuttig. De informatie is afgeschermd van stoffen in de cel die een base kunnen beschadigen. Om het DNA te lezen of te kopiëren, moet de helix eerst open.</p>`,
    meer: `<p>De helix is niet aan alle kanten gelijk. Er lopen twee groeven omheen: een brede en een smalle. In de brede groef zijn de randen van de basen van buitenaf te "voelen".</p>
<p>Eiwitten die een gen moeten aan- of uitzetten, gebruiken dat. Ze herkennen een bepaalde volgorde van basen zonder de helix open te maken.</p>
<p>De vorm werd in 1953 gevonden. Rosalind Franklin maakte de röntgenfoto waarop een kruis te zien is: het teken van een schroefvorm. Watson en Crick bouwden met die foto en de regel van Chargaff hun model.</p>`,
    voorkennis: [{ naar: '../genen-aan-uit/index.html', tekst: 'Genen aan en uit', waarom: 'Daar zie je hoe eiwitten aan het DNA binden om een gen aan of uit te zetten.' }]
  },
  'b-histonen': {
    snap: `<p>Het probleem: in één celkern zit ongeveer twee meter DNA. De kern is zo klein dat je hem met het blote oog niet ziet.</p>
<p>De oplossing is oprollen, zoals garen op een klosje.</p>
<ol><li>Acht histonen vormen samen een bolletje: het klosje.</li>
<li>Het DNA wikkelt er bijna twee keer omheen.</li>
<li>Dan loopt het DNA een stukje los door naar het volgende klosje.</li></ol>
<p>Onder een elektronenmicroscoop ziet dat eruit als kralen aan een snoer. Eén kraal is een nucleosoom.</p>
<p>Histonen zijn eiwitten met veel positieve lading. DNA is negatief geladen, door de fosfaatgroepen. Ze trekken elkaar dus aan.</p>`,
    meer: `<p>Histonen doen meer dan opbergen. Ze bepalen ook hoe makkelijk een gen te lezen is.</p>
<ul><li>Zit het DNA strak om de histonen, dan kunnen de enzymen er niet bij. Genen op die plek staan uit.</li>
<li>Zit het losser, dan zijn de genen bereikbaar.</li></ul>
<p>De cel regelt dat door kleine groepen aan de histonen te zetten of eraf te halen. Dat verandert hun lading en daarmee hoe strak het DNA vastzit.</p>
<p>Bij replicatie moeten de nucleosomen even los. Achter de replicatievork worden ze direct weer opgebouwd, half uit oude en half uit nieuwe histonen.</p>`,
    voorkennis: [{ naar: '../genen-aan-uit/index.html', tekst: 'Genen aan en uit', waarom: 'Daar zie je hoe groepen aan histonen een gen bereikbaar of onbereikbaar maken.' }]
  },
  'b-chromosomen': {
    snap: `<p>De woorden lijken op elkaar. Zet ze naast elkaar.</p>
<div class="tabelvak"><table><thead><tr><th>woord</th><th>betekenis</th></tr></thead><tbody>
<tr><td>chromosoom</td><td>één DNA-molecuul met zijn histonen</td></tr>
<tr><td>chromatide</td><td>één van de twee gelijke helften van een gekopieerd chromosoom</td></tr>
<tr><td>centromeer</td><td>de plek waar de twee chromatiden aan elkaar vastzitten</td></tr></tbody></table></div>
<p>De volgorde in de tijd is: eerst kopiëren (S-fase), dan pas strak oprollen. De X-vorm die je op de foto ziet, bestaat dus uit een origineel en zijn kopie.</p>
<p>Meestal is een chromosoom niet opgerold. Het ligt dan als een lange, dunne draad in de kern en is onder een lichtmicroscoop niet te zien.</p>`,
    meer: `<p>Waarom rolt de cel alles op vóór een deling? Probeer twee kluwens lange, dunne draad uit elkaar te trekken: ze raken in de knoop en breken. Als compacte pakketjes kunnen de chromatiden heel naar de twee nieuwe cellen.</p>
<p>Het nadeel: opgerold DNA is niet te lezen. Tijdens de deling maakt de cel bijna geen RNA.</p>
<p>Een menselijke lichaamscel heeft 46 chromosomen: 23 van de moeder en 23 van de vader. Het langste bevat ongeveer 250 miljoen basenparen, het kortste minder dan 50 miljoen.</p>`,
    voorkennis: [{ stap: 'b-histonen', tekst: 'Stap: Om histonen gewikkeld', waarom: 'Daar staat de eerste stap van het oprollen.' }]
  },

  /* ---------- DNA kopiëren ---------- */
  'k-start': {
    snap: `<p>Een cel die gaat delen, moet aan elke dochtercel een volledige set DNA meegeven. Dus eerst kopiëren, dan delen.</p>
<p>De <b>S-fase</b> is het deel van de celcyclus waarin dat gebeurt. De S staat voor synthese: maken.</p>
<p>Op een startpunt gebeurt het volgende.</p>
<ol><li>De twee strengen gaan daar uit elkaar. Er ontstaat een <b>bel</b>.</li>
<li>De bel heeft twee uiteinden. Elk uiteinde is een replicatievork.</li>
<li>De twee vorken lopen van elkaar af, de ene naar links, de andere naar rechts.</li>
<li>De bel groeit tot hij een bel van een ander startpunt tegenkomt. Dan vloeien ze samen.</li></ol>`,
    meer: `<p>Elk stuk DNA mag in een S-fase precies één keer gekopieerd worden. Twee keer zou extra kopieën van genen geven, nul keer een gat.</p>
<p>De cel regelt dat met een soort vergunning. Vóór de S-fase komen er eiwitten op elk startpunt te zitten. Alleen een startpunt met die eiwitten kan beginnen. Bij de start laten ze los, en tijdens de S-fase kunnen er geen nieuwe op.</p>
<p>Aan het eind van een chromosoom is er een probleem: het laatste stukje kan niet worden gekopieerd. De uiteinden, de telomeren, worden daardoor bij elke deling iets korter.</p>`
  },
  'k-helicase': {
    snap: `<p>Denk aan een rits. De twee strengen zijn de twee helften. De waterstofbruggen zijn de tandjes die in elkaar grijpen. <b>Helicase</b> is het lipje dat je omlaag trekt.</p>
<p>De plek waar de rits open gaat, heeft de vorm van een Y: één dubbele streng die splitst in twee enkele. Dat is de <b>replicatievork</b>.</p>
<p>Na het openen liggen de basen van beide strengen bloot. Dat is het doel: elke streng kan nu als voorbeeld dienen voor een nieuwe.</p>
<p>Helicase verbreekt alleen de zwakke waterstofbruggen tussen de strengen. De sterke bindingen in de ruggengraat blijven heel.</p>`,
    meer: `<p>Rondom de vork werken nog twee soorten eiwitten.</p>
<ul><li>Losse strengen willen meteen weer aan elkaar. Kleine eiwitten gaan op de enkele strengen zitten en houden ze uit elkaar tot het polymerase komt.</li>
<li>Door het openritsen wordt de helix vóór de vork steeds strakker gedraaid, zoals een touw dat je aan één kant uit elkaar trekt. Een enzym knipt daar het DNA even door, laat de spanning eruit lopen en plakt het weer vast.</li></ul>
<p>Sommige medicijnen tegen kanker remmen dat laatste enzym. Cellen die snel delen, lopen dan vast bij het kopiëren.</p>`
  },
  'k-primer': {
    snap: `<p>DNA-polymerase kan een keten langer maken, maar er niet zelf een beginnen. Het heeft een vrij uiteinde nodig om het eerste nucleotide aan vast te zetten.</p>
<p>Vergelijk het met breien. Doorbreien lukt alleen als er al een paar steken op de naald staan. Iemand moet eerst opzetten.</p>
<ol><li><b>Primase</b> kan wel vanaf niets beginnen. Het maakt een kort stukje van ongeveer tien nucleotiden.</li>
<li>Dat stukje is van RNA. Het past op de DNA-streng volgens de regels voor basenparing.</li>
<li>DNA-polymerase bouwt verder aan het uiteinde van de primer.</li></ol>
<p>De primer is een hulpstuk. Later wordt hij weggehaald.</p>`,
    meer: `<p>Waarom is de primer van RNA en niet meteen van DNA? De eerste nucleotiden van een nieuwe keten worden minder nauwkeurig geplaatst. Er is nog geen stevige dubbele streng die een fout nucleotide laat opvallen.</p>
<p>Door dat begin van RNA te maken, is het gemerkt als "tijdelijk". Het wordt later altijd vervangen door DNA, dat wél nauwkeurig wordt geplaatst en gecontroleerd.</p>
<p>In RNA staat U op de plaats van T. Tegenover een A in het DNA komt in de primer dus een U.</p>`
  },
  'k-leidend': {
    snap: `<p>Onthoud één regel: een nieuwe streng groeit alleen aan zijn <b>3'-kant</b>.</p>
<p>Wat betekent "leest van 3' naar 5'"? De oude streng en de nieuwe streng lopen tegengesteld. Schuift het enzym over de oude streng richting diens 5'-eind, dan groeit de nieuwe streng in zijn eigen richting van 5' naar 3'.</p>
<p class="uh-som">oude streng: 3' – T A C G – 5'<br>nieuwe streng: 5' – A T G C – 3' →</p>
<p>Bij een van de twee oude strengen wijst die richting naar de vork toe. Het polymerase loopt daar gewoon achter de helicase aan, zonder te stoppen. Dat is de <b>leidende streng</b>. Er is maar één primer nodig.</p>`,
    meer: `<p>DNA-polymerase controleert zijn eigen werk. Past het laatste nucleotide niet goed op de oude streng, dan gaat het enzym een stapje terug, knipt dat nucleotide eraf en probeert opnieuw.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>ongeveer één fout per</th></tr></thead><tbody>
<tr><td>alleen op basenparing</td><td>100 000 nucleotiden</td></tr>
<tr><td>met controle door het polymerase</td><td>10 miljoen nucleotiden</td></tr>
<tr><td>met herstel achteraf door andere enzymen</td><td>miljard nucleotiden</td></tr></tbody></table></div>
<p>Een fout die overblijft, is een mutatie. Bij een genoom van enkele miljarden basenparen komen er per celdeling dus maar een paar bij.</p>`,
    voorkennis: [{ stap: 'b-richting', tekst: 'Stap: Tegengestelde richting', waarom: 'Daar staat wat 5\' en 3\' betekenen.' }]
  },
  'k-volgend': {
    snap: `<p>Bij de andere oude streng wijst de bouwrichting <b>van de vork af</b>. Het polymerase kan de helicase daar niet volgen.</p>
<p>De oplossing is werken in stukjes, steeds achteruit.</p>
<ol><li>De vork gaat een stukje open. Er komt een stuk enkele streng vrij.</li>
<li>Primase zet een primer vlak bij de vork.</li>
<li>DNA-polymerase bouwt vanaf die primer, van de vork af, tot het het vorige stukje raakt.</li>
<li>Intussen is de vork verder open. Het begint opnieuw, met een nieuwe primer.</li></ol>
<p>Vergelijk het met een straat vegen terwijl je achteruit loopt: je veegt een stukje, doet een stap terug, veegt het volgende stukje.</p>`,
    meer: `<p>De fragmenten zijn genoemd naar het Japanse echtpaar Reiji en Tsuneko Okazaki. Zij toonden rond 1968 aan dat nieuw DNA eerst uit korte stukjes bestaat.</p>
<p>Ze gaven bacteriën heel kort radioactieve nucleotiden. Het nieuwe, radioactieve DNA zat eerst vooral in korte stukjes. Wachtten ze iets langer, dan zat het in lange strengen.</p>
<p>Bij mensen is een fragment ongeveer 100 tot 200 nucleotiden lang. Dat komt overeen met de afstand tussen twee nucleosomen. Voor de volgende streng van één chromosoom zijn dus honderdduizenden primers nodig.</p>`,
    voorkennis: [{ stap: 'k-leidend', tekst: 'Stap: De leidende streng', waarom: 'Daar staat in welke richting een nieuwe streng groeit.' }]
  },
  'k-afwerken': {
    snap: `<p>Na het bouwen is de volgende streng nog niet af. Er zijn twee dingen mis.</p>
<ul><li>Aan het begin van elk fragment zit nog een primer van RNA. RNA hoort niet in een chromosoom.</li>
<li>Tussen de fragmenten zit in de ruggengraat nog een opening.</li></ul>
<p>Dat wordt in twee stappen opgelost.</p>
<ol><li>Een polymerase haalt de RNA-nucleotiden weg en zet er DNA-nucleotiden voor in de plaats.</li>
<li>Nu ligt DNA tegen DNA, maar de laatste binding ontbreekt. <b>Ligase</b> maakt die binding tussen de suiker van het ene en het fosfaat van het andere fragment.</li></ol>
<p>Ook de ene primer van de leidende streng wordt zo vervangen.</p>`,
    meer: `<p>Ligase is voor de cel een algemene reparateur. Elke breuk in één streng van het DNA wordt door ligase gedicht, ook na schade door straling of bij het herstellen van een fout.</p>
<p>In het laboratorium is ligase een onmisbaar gereedschap. Wil een onderzoeker een gen in een stuk DNA van een bacterie zetten, dan knipt hij beide open met een knipenzym en plakt ze met ligase aan elkaar.</p>
<p>Het polymerase dat de primers vervangt, is een ander enzym dan het polymerase dat de lange stukken bouwt. Het werkt langzamer.</p>`,
    voorkennis: [{ naar: '../dna-veranderen/index.html', tekst: 'DNA veranderen en veredelen', waarom: 'Daar zie je hoe je met knipenzymen en ligase een gen in ander DNA zet.' }]
  },
  'k-semi': {
    snap: `<p><b>Semi</b> betekent half. <b>Conservatief</b> betekent behoudend. Van elk nieuw DNA-molecuul is de helft behouden uit het oude.</p>
<p>Volg het met kleuren, zoals in het beeld.</p>
<ol><li>Je begint met één molecuul: twee blauwe strengen.</li>
<li>De strengen gaan uit elkaar.</li>
<li>Tegen elke blauwe streng wordt een oranje streng gebouwd.</li>
<li>Je hebt nu twee moleculen. Elk heeft één blauwe en één oranje streng.</li></ol>
<p>Er is dus geen "origineel" en "kopie". De twee moleculen zijn gelijkwaardig. En omdat elke nieuwe streng complementair is aan een oude, zijn beide moleculen gelijk aan het oorspronkelijke.</p>`,
    meer: `<p>Dat het zo gaat, moest bewezen worden. Er waren twee andere mogelijkheden: het oude molecuul blijft heel en er komt een geheel nieuw molecuul bij, of oud en nieuw raken door elkaar verdeeld.</p>
<p>Meselson en Stahl lieten in 1958 bacteriën groeien met zware stikstof, zodat al hun DNA zwaar was. Daarna zetten ze de bacteriën over op gewone, lichte stikstof.</p>
<p>Na één deling was al het DNA <b>halfzwaar</b>. Er was geen zwaar en geen licht DNA. Dat sluit de eerste mogelijkheid uit: dan zou je zwaar en licht naast elkaar vinden. De uitkomst na de tweede deling sloot ook de andere mogelijkheid uit.</p>`
  },

  /* ---------- DNA vermeerderen en scheiden ---------- */
  'v-isoleren': {
    snap: `<p>Het DNA zit goed verpakt: in een kern, in een cel, om eiwitten gewikkeld. Elke stof in het recept haalt één verpakking weg.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>wat het doet</th><th>waarom het werkt</th></tr></thead><tbody>
<tr><td>zeep</td><td>opent celmembraan en kernmembraan</td><td>membranen bestaan uit vetachtige stoffen, en zeep lost vet op</td></tr>
<tr><td>enzym</td><td>knipt eiwitten kapot</td><td>het DNA zit vast aan eiwitten</td></tr>
<tr><td>alcohol</td><td>maakt het DNA zichtbaar</td><td>DNA lost op in water, maar niet in alcohol</td></tr></tbody></table></div>
<p>In de alcohol kleven de lange draden aan elkaar. Je ziet dan witte slierten. Dat zijn miljoenen moleculen bij elkaar.</p>`,
    meer: `<p>Dit kun je thuis doen met een kiwi of aardbeien. Prak het fruit, voeg water met afwasmiddel en een beetje zout toe, en filter het door een koffiefilter. Giet er voorzichtig koude spiritus of sterke alcohol op. Op de grens verschijnen de slierten.</p>
<p>Het zout helpt mee. DNA is negatief geladen, waardoor de moleculen elkaar afstoten. De positieve ionen van het zout schermen die lading af. De draden kunnen dan dichter bij elkaar komen.</p>
<p>Verse ananas of kiwi bevat zelf enzymen die eiwitten knippen. Daarom werkt het met die vruchten ook zonder extra enzym.</p>`
  },
  'v-pcr': {
    snap: `<p>PCR doet in een buisje na wat een cel doet bij replicatie. In het buisje zitten: het DNA, losse nucleotiden, polymerase en primers.</p>
<p>Eén ronde heeft drie stappen. De machine regelt ze met de temperatuur.</p>
<ol><li><b>Heet:</b> de twee strengen laten los van elkaar. Dit doet het werk van helicase.</li>
<li><b>Afkoelen:</b> de primers hechten aan de plek waar ze passen.</li>
<li><b>Iets warmer:</b> polymerase bouwt vanaf elke primer een nieuwe streng.</li></ol>
<p>Een primer is een kort stukje enkelstrengs DNA dat de onderzoeker laat maken. Hij past maar op één plek. Zo kies je welk stuk wordt gekopieerd. De rest van het DNA blijft liggen.</p>`,
    meer: `<p>Waarom krijg je precies het stuk tussen de primers? Een primer bepaalt alleen waar een nieuwe streng <b>begint</b>. Waar ze ophoudt, hangt af van het voorbeeld: het polymerase bouwt door tot het voorbeeld op is.</p>
<p>Volg dat drie rondes lang. Let op waar elke nieuwe streng stopt.</p>
<div data-uh-anim="pcr-rondes"></div>
<p>De strengen die precies passen, verdubbelen daarna bijna elke ronde. Van de te lange komen er per ronde maar een paar bij. Na twintig of dertig rondes vind je die niet meer terug tussen alle precieze stukken. De lengtes in de animatie zijn een voorbeeld.</p>
<p>PCR staat voor polymerase chain reaction: een kettingreactie met polymerase.</p>`,
    voorkennis: [{ stap: 'k-primer', tekst: 'Stap: Een begin maken', waarom: 'Daar staat waarom polymerase een primer nodig heeft.' }]
  },
  'v-machine': {
    snap: `<p>De meeste enzymen gaan kapot boven ongeveer 45 °C. Hun vorm verandert en ze werken niet meer. Bij PCR moet het buisje elke ronde heel heet worden om de strengen te scheiden.</p>
<p>Een gewoon polymerase overleeft dat niet. Je zou na elke ronde nieuw enzym moeten toevoegen.</p>
<p>De oplossing kwam uit de natuur. In hete bronnen leven bacteriën bij temperaturen waarbij een ei kookt. Hun enzymen zijn daarop gebouwd. Het polymerase van zo'n bacterie blijft heel, ronde na ronde.</p>
<p>Daardoor kan het buisje dicht blijven. De machine hoeft alleen te verwarmen en af te koelen.</p>`,
    meer: `<p>De bacterie heet <i>Thermus aquaticus</i>. Ze werd in de jaren zestig gevonden in een hete bron in het Amerikaanse park Yellowstone, door een bioloog die wilde weten bij welke temperatuur nog leven mogelijk is. Aan een toepassing dacht niemand.</p>
<p>Twintig jaar later bedacht Kary Mullis de PCR. Hij kreeg er in 1993 de Nobelprijs voor.</p>
<p>Wat maakt het enzym hittebestendig? Het heeft dezelfde bouw als andere polymerasen, maar met meer bindingen tussen de delen van de eiwitketen. Daardoor blijft het bij hoge temperatuur in vorm.</p>`
  },
  'v-verdubbelen': {
    snap: `<p>Elke ronde maakt van elk molecuul er twee. Het aantal verdubbelt dus steeds.</p>
<div class="tabelvak"><table><thead><tr><th>na ronde</th><th>aantal moleculen</th><th>als macht</th></tr></thead><tbody>
<tr><td>0</td><td>1</td><td>2⁰</td></tr><tr><td>1</td><td>2</td><td>2¹</td></tr><tr><td>2</td><td>4</td><td>2²</td></tr><tr><td>3</td><td>8</td><td>2³</td></tr></tbody></table></div>
<p>Op je rekenmachine: 2, de machtstoets, het aantal rondes.</p>
<p>Verdubbelen gaat eerst langzaam en dan heel snel. Twintig rondes geven al ruim een miljoen moleculen. Elke ronde erbij is evenveel als alle rondes ervoor samen.</p>
<p>Begin je met meer dan één molecuul, dan vermenigvuldig je daarmee: 50 moleculen worden na drie rondes 50 × 8 = 400.</p>`,
    meer: `<p>In de praktijk gaat het verdubbelen niet eindeloos door. Na ongeveer dertig tot veertig rondes raken de primers en nucleotiden op, en zit er zoveel DNA in het buisje dat strengen elkaar terugvinden voordat een primer kan hechten.</p>
<p>Het tempo van de verdubbeling wordt gebruikt om te <b>meten</b>. Een kleurstof geeft licht als ze aan dubbelstrengs DNA bindt. De machine meet na elke ronde hoeveel licht er is.</p>
<p>Zat er aan het begin veel DNA in het monster, dan is het licht al na weinig rondes te zien. Zat er weinig in, dan duurt het langer. Zo werd bij de coronatest bepaald of er virus in een monster zat, en ongeveer hoeveel.</p>`
  },
  'v-gel': {
    snap: `<p>Een gel is een soort pudding met heel fijne gaatjes. Je legt het DNA in een putje aan één kant en zet er stroom op.</p>
<ol><li>DNA is negatief geladen, door de fosfaatgroepen. Het wordt aangetrokken door de pluspool.</li>
<li>Alle stukken trekken dus dezelfde kant op.</li>
<li>Een kort stuk glipt makkelijk door de gaatjes. Een lang stuk blijft steeds haken.</li>
<li>Na een tijd zet je de stroom uit. Korte stukken zijn ver gekomen, lange minder ver.</li></ol>
<p>Vergelijk het met een dicht bos. Een kind rent er zo doorheen. Iemand met een lange ladder op zijn schouder komt nauwelijks vooruit.</p>`,
    meer: `<p>DNA is kleurloos. Om de bandjes te zien, zit er een kleurstof in de gel die tussen de basenparen schuift. Onder blauw of ultraviolet licht geeft ze licht.</p>
<p>Eén bandje is niet één molecuul. Het zijn miljarden moleculen van dezelfde lengte, die allemaal even ver zijn gekomen. Daarom is eerst PCR nodig: van één molecuul zie je niets.</p>
<p>Hoe dik het bandje is, zegt iets over de hoeveelheid DNA. Hoe ver het is gekomen, zegt iets over de lengte.</p>
<p>Met een dichtere gel kun je stukken scheiden die maar één nucleotide in lengte verschillen. Dat heb je nodig bij het lezen van DNA.</p>`
  },
  'v-gel-foto': {
    snap: `<p>Een bandje zegt zelf niet hoe lang het DNA is. Je ziet alleen hoe ver het is gekomen. De ladder is je liniaal.</p>
<ol><li>Zoek de baan met de ladder. Bij elk bandje daarvan is de lengte bekend.</li>
<li>Zoek het bandje dat je wilt meten.</li>
<li>Kijk recht opzij naar de ladder. Tussen welke twee bandjes ligt het?</li>
<li>De lengte ligt tussen die twee waarden.</li></ol>
<p>Een voorbeeld: een bandje ligt tussen de ladderbandjes van 400 en 500 basenparen, iets dichter bij 500. Het is dus ongeveer 460 basenparen lang.</p>
<p>De ladder moet in dezelfde gel meelopen. De afstand hangt ook af van de tijd en de spanning.</p>`
  },

  /* ---------- DNA-profiel en verwantschap ---------- */
  'p-str': {
    snap: `<p>STR staat voor short tandem repeat: een korte herhaling. Een stukje van een paar basen staat een aantal keren achter elkaar.</p>
<p class="uh-som">… GATA GATA GATA GATA GATA … = 5 herhalingen</p>
<p>Iedereen heeft deze STR, op dezelfde plek in het DNA. Het <b>aantal</b> herhalingen verschilt van persoon tot persoon. De een heeft er 5, een ander 9.</p>
<p>Meer herhalingen betekent een langer stuk DNA. Dat verschil in lengte kun je meten.</p>
<p>Een STR ligt buiten de genen. Het aantal herhalingen heeft geen invloed op hoe je eruitziet of hoe gezond je bent. Het is alleen een kenmerk, zoals een streepjescode.</p>`,
    meer: `<p>Zo bepaalt een laboratorium het aantal herhalingen.</p>
<ol><li>Primers worden zo gekozen dat ze vlak <b>voor</b> en vlak <b>na</b> de STR passen. Die stukken zijn bij iedereen gelijk.</li>
<li>PCR kopieert het stuk ertussen.</li>
<li>Elektroforese meet de lengte van de kopieën.</li>
<li>Uit de lengte volgt het aantal herhalingen.</li></ol>
<p>Elke primer heeft een gekleurd label. Zo kunnen stukken van veel STR's tegelijk in één buisje en in één baan. Een laser leest de kleuren. De uitslag is een rij pieken in plaats van bandjes.</p>`,
    voorkennis: [{ stap: 'v-pcr', tekst: 'Stap: PCR', waarom: 'Daar staat hoe primers bepalen welk stuk wordt gekopieerd.' }]
  },
  'p-allelen': {
    snap: `<p>Je chromosomen komen in paren: van elk paar heb je er één van je moeder en één van je vader. Een STR ligt op een vaste plek, dus je hebt hem twee keer.</p>
<p>De notatie 6/9 betekent: op het ene chromosoom 6 herhalingen, op het andere 9.</p>
<p>Een kind krijgt van elke ouder één van de twee. Een voorbeeld: moeder 6/9, vader 7/9.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>7 (vader)</th><th>9 (vader)</th></tr></thead><tbody>
<tr><th>6 (moeder)</th><td>6/7</td><td>6/9</td></tr><tr><th>9 (moeder)</th><td>7/9</td><td>9/9</td></tr></tbody></table></div>
<p>Bij 9/9 zijn beide exemplaren gelijk. In de gel zie je dan één bandje in plaats van twee.</p>`,
    meer: `<p>Een STR erft over als elk ander kenmerk met allelen, maar er is geen dominant of recessief. Je ziet altijd allebei de allelen.</p>
<p>Daardoor is verwantschap goed te controleren. Elk allel van een kind moet bij een van de twee ouders terug te vinden zijn. Heeft een kind op meerdere plekken een allel dat de moeder en de vermoedelijke vader allebei missen, dan is die man niet de vader.</p>
<p>Heel soms verandert het aantal herhalingen bij het doorgeven met één. Daarom kijkt een laboratorium nooit naar één afwijkende plek, maar naar het geheel.</p>`,
    voorkennis: [{ naar: '../bloedgroepen/index.html', tekst: 'Bloedgroepen en transplantatie', waarom: 'Daar oefen je met allelen en een kruisingsschema bij bloedgroepen.' }]
  },
  'p-jeffreys': {
    meer: `<p>Jeffreys onderzocht hoe genen verschillen tussen mensen. Op een röntgenfilm van DNA van een laborant en haar ouders zag hij een patroon van strepen, bij elk van de drie anders, maar duidelijk verwant. Hij begreep meteen wat je ermee kon.</p>
<p>De eerste toepassing was een familiezaak. Een jongen uit Ghana mocht Engeland niet in, omdat men niet geloofde dat hij de zoon van zijn moeder was. Het DNA liet zien dat hij dat wel was.</p>
<p>Kort daarna werd de methode gebruikt bij twee moorden. De man die had bekend, bleek onschuldig. De dader werd gevonden nadat duizenden mannen uit de omgeving DNA hadden afgestaan.</p>`
  },
  'p-plekken': {
    snap: `<p>Eén STR heeft maar een beperkt aantal varianten. Veel mensen delen dus dezelfde combinatie. Elke plek die je erbij neemt, maakt de groep kleiner.</p>
<p>Je mag de kansen vermenigvuldigen, omdat de plekken los van elkaar overerven. Een voorbeeld met eigen getallen:</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>past bij</th><th>samen past bij</th></tr></thead><tbody>
<tr><td>1</td><td>1 op de 8 mensen</td><td>1 op de 8</td></tr>
<tr><td>2</td><td>1 op de 12</td><td>1 op de 8 × 12 = 96</td></tr>
<tr><td>3</td><td>1 op de 10</td><td>1 op de 960</td></tr></tbody></table></div>
<p>Met drie plekken zit je al bij één op de duizend. Elke plek erbij deelt de groep weer door ongeveer tien.</p>`,
    meer: `<p>Een Nederlands DNA-profiel gebruikt meer dan twintig plekken. De kans dat twee mensen die geen familie zijn op al die plekken gelijk zijn, is kleiner dan één op een miljard.</p>
<p>Voor familie ligt dat anders. Broers en zussen delen veel allelen. Een eeneiige tweeling heeft hetzelfde profiel.</p>
<p>Van dat verband wordt gebruikgemaakt. Past een spoor bij niemand in de databank, dan kan men zoeken naar iemand die er <b>bijna</b> op past. Dat kan een familielid van de onbekende zijn. In Nederland mag dat alleen bij zeer ernstige misdrijven en met toestemming van een rechter.</p>`,
    voorkennis: [{ stap: 'p-allelen', tekst: 'Stap: Twee allelen', waarom: 'Daar staat wat een combinatie als 6/9 betekent.' }]
  },
  'p-mtdna': {
    snap: `<p>Bijna al je DNA zit in de celkern. Een heel klein beetje zit in je mitochondriën. Dat tweede soort volgt andere regels.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>DNA in de kern</th><th>mtDNA</th></tr></thead><tbody>
<tr><td>vorm</td><td>lange draden: chromosomen</td><td>een kleine ring</td></tr>
<tr><td>erf je van</td><td>moeder en vader, elk de helft</td><td>alleen je moeder</td></tr>
<tr><td>aantal per cel</td><td>twee exemplaren</td><td>honderden tot duizenden</td></tr></tbody></table></div>
<p>Volg de lijn omhoog: jij hebt het mtDNA van je moeder. Zij heeft het van haar moeder. Broers en zussen van dezelfde moeder hebben hetzelfde mtDNA. Een vader geeft het zijne niet door.</p>`,
    meer: `<p>Het mtDNA van een mens is ongeveer 16 500 basenparen lang en bevat 37 genen. Dat is heel weinig vergeleken met de miljarden basenparen in de kern.</p>
<p>Omdat het zonder menging van moeder op kind gaat, verandert het alleen door mutaties. Die komen met een ongeveer vaste snelheid. Hoe meer verschillen tussen het mtDNA van twee mensen, hoe langer geleden hun gemeenschappelijke voormoeder leefde.</p>
<p>Zo hebben onderzoekers de verspreiding van de mens over de wereld gevolgd. Voor mannen bestaat er iets vergelijkbaars: het Y-chromosoom gaat alleen van vader op zoon.</p>`
  },
  'p-mito': {
    snap: `<p>Het gaat hier om aantallen. Vergelijk een boek waarvan er twee exemplaren zijn met een folder waarvan er duizend zijn gedrukt.</p>
<ul><li>Van het kern-DNA heeft een cel twee exemplaren.</li>
<li>Een cel heeft veel mitochondriën, en elk mitochondrium heeft meerdere ringen mtDNA.</li></ul>
<p>Na de dood valt DNA langzaam in stukken, door water, bacteriën en warmte. Hoe meer exemplaren er waren, hoe groter de kans dat er van een bepaald stuk nog iets leesbaars over is.</p>
<p>De ringvorm helpt ook een beetje. Enzymen die DNA vanaf een los uiteinde afbreken, hebben bij een ring geen beginpunt.</p>`,
    meer: `<p>Met mtDNA is een bekend raadsel opgelost. In 2012 werd onder een parkeerplaats in de Engelse stad Leicester een skelet gevonden. Was het koning Richard III, gesneuveld in 1485?</p>
<p>Onderzoekers zochten nakomelingen van zijn zus, steeds via dochters. Na ruim vijfhonderd jaar leefden er nog twee. Hun mtDNA kwam overeen met dat uit het skelet.</p>
<p>Het nadeel van mtDNA: iedereen in dezelfde moederlijn heeft hetzelfde. Je kunt er een familie mee aanwijzen, maar geen persoon. Daarvoor heb je het kern-DNA nodig.</p>`,
    voorkennis: [{ stap: 'p-mtdna', tekst: 'Stap: DNA van de moeder', waarom: 'Daar staat hoe mtDNA overerft.' }]
  },

  /* ---------- DNA lezen ---------- */
  'l-ddntp': {
    snap: `<p>Een gewoon nucleotide heeft aan zijn 3'-kant een OH-groep. Dat is de haak waar het volgende nucleotide aan komt. Een <b>ddNTP</b> is een nucleotide zonder die haak.</p>
<p>In het buisje zitten van elke base heel veel gewone nucleotiden en een paar ddNTP's. Het polymerase pakt wat er toevallig langskomt.</p>
<ul><li>Meestal is dat een gewoon nucleotide. De keten groeit door.</li>
<li>Af en toe is het een ddNTP. Waar dat gebeurt, is toeval.</li></ul>
<p>In het buisje worden miljoenen kopieën tegelijk gemaakt. Bij elke kopie valt het toeval anders. Dat is de bedoeling, zoals je in de volgende stappen ziet.</p>`,
    meer: `<p>De namen leg je zo uit. Een dNTP is een <b>d</b>eoxy-<b>n</b>ucleotide met drie fosfaatgroepen (<b>t</b>ri-<b>p</b>hosphate): de gewone bouwsteen van DNA. De N staat voor een van de vier basen.</p>
<p>Deoxy betekent dat de suiker op plaats 2' geen OH-groep heeft. Bij een ddNTP, <b>d</b>i-<b>d</b>eoxy, ontbreekt hij op twee plaatsen: 2' en 3'.</p>
<p>Frederick Sanger bedacht deze methode in 1977. Hij kreeg er zijn tweede Nobelprijs voor. Het menselijk genoom is rond 2000 voor het eerst gelezen met machines die zijn methode gebruikten. Dat kostte ruim tien jaar.</p>`,
    voorkennis: [{ stap: 'b-richting', tekst: 'Stap: Tegengestelde richting', waarom: 'Daar staat dat de OH-groep aan de 3\'-kant zit.' }]
  },
  'l-stop': {
    snap: `<p>Het polymerase kan een nieuw nucleotide alleen vastzetten aan een OH-groep. Na een ddNTP is die er niet. Het enzym laat los en deze keten is af, hoe kort hij ook is.</p>
<p>Je weet nu twee dingen van die keten.</p>
<ul><li>Hoe <b>lang</b> hij is: daar zat de ddNTP.</li>
<li>Welke <b>base</b> het laatst is ingebouwd: de base van die ddNTP. Elke soort ddNTP heeft een eigen kleur.</li></ul>
<p>Een keten die na 12 nucleotiden stopt en rood oplicht, vertelt je dus: op plek 12 staat de base die bij rood hoort.</p>`,
    voorkennis: [{ stap: 'l-ddntp', tekst: 'Stap: Kopiëren met stopplekken', waarom: 'Daar staat wat een ddNTP is.' }]
  },
  'l-sorteren': {
    snap: `<p>Na het kopiëren zit er een mengsel in het buisje: ketens die op plek 1 zijn gestopt, op plek 2, op plek 3, enzovoort. Van elke lengte zijn er heel veel.</p>
<p>Elke keten draagt aan zijn uiteinde één gekleurde ddNTP. Dat is de laatste letter.</p>
<p>Door elkaar zegt dat niets. Elektroforese sorteert ze op lengte: de kortste voorop, dan de op één na kortste, steeds één nucleotide langer.</p>
<p>Nu staan de kleuren op een rij. De kleur van de kortste keten is de eerste letter, die van de volgende de tweede letter.</p>`,
    voorkennis: [{ stap: 'v-gel', tekst: 'Stap: Elektroforese', waarom: 'Daar staat waarom korte stukken het verst komen.' }]
  },
  'l-aflezen': {
    snap: `<p>Lees in twee stappen. Een voorbeeld met vier stukken.</p>
<div class="tabelvak"><table><thead><tr><th>lengte van het stuk</th><th>laatste base</th></tr></thead><tbody>
<tr><td>1 (kortste)</td><td>G</td></tr><tr><td>2</td><td>A</td></tr><tr><td>3</td><td>T</td></tr><tr><td>4</td><td>C</td></tr></tbody></table></div>
<p><b>Stap 1.</b> Zet de laatste basen achter elkaar, van kort naar lang. Dat is de nieuwe streng. Die begint bij 5', want een streng groeit aan zijn 3'-kant.</p>
<p class="uh-som">nieuwe streng: 5' – G A T C – 3'</p>
<p><b>Stap 2.</b> Wil je het onderzochte DNA weten? Neem van elke base de partner en draai de richting om.</p>
<p class="uh-som">onderzocht DNA: 3' – C T A G – 5'</p>`,
    voorkennis: [{ stap: 'b-paren', tekst: 'Stap: Vaste paren', waarom: 'Daar staat hoe je de complementaire streng maakt.' }]
  },
  'l-vroeger': { geen: 'Kijkopdracht bij een foto. Hoe je de volgorde afleest, staat in de stap ervoor.' },
  'l-nu': {
    snap: `<p>Een apparaat leest stukken van hooguit een paar honderd basen. Een chromosoom is miljoenen keren zo lang. De oplossing is een puzzel.</p>
<ol><li>Het DNA van veel cellen wordt willekeurig in stukjes gebroken. Bij elke cel vallen de breuken ergens anders.</li>
<li>Alle stukjes worden gelezen.</li>
<li>De stukjes overlappen elkaar. Een computer zoekt stukken waarvan het eind van de een gelijk is aan het begin van de ander.</li></ol>
<p>Een klein voorbeeld:</p>
<p class="uh-som">stuk 1: A T G G C A<br>stuk 2: · · · G C A T T C<br>samen: A T G G C A T T C</p>
<p>Elke plek wordt zo tientallen keren gelezen. Een leesfout in één stukje valt dan weg tegen de rest.</p>`,
    meer: `<p>De prijs van sequencen is sneller gedaald dan bijna elke andere techniek. Het eerste menselijke genoom kostte miljarden en ruim tien jaar. Nu kost het een paar honderd euro en een dag of twee.</p>
<p>Daardoor kan het voor steeds meer dingen worden gebruikt: bij een kind met een onbekende erfelijke ziekte het hele genoom lezen, van een tumor bepalen welke mutaties erin zitten, of bij een uitbraak in een ziekenhuis nagaan of patiënten dezelfde bacterie hebben.</p>
<p>De volgende reeks laat zien hoe zo'n apparaat werkt.</p>`
  },

  /* ---------- Nieuw sequencen ---------- */
  'n-adapters': {
    snap: `<p>Het DNA wordt eerst in miljoenen stukjes gebroken. Elk stukje heeft een andere, onbekende volgorde. Hoe kun je ze dan allemaal op dezelfde manier vastzetten en kopiëren?</p>
<p>Door aan elk stukje twee <b>bekende</b> eindjes te plakken. Dat zijn de adapters.</p>
<p>Vergelijk het met een stekker. Apparaten zijn allemaal anders, maar ze hebben dezelfde stekker en passen daarom in hetzelfde stopcontact.</p>
<ul><li>De adapter past op korte stukjes DNA die vastzitten op het glazen plaatje. Zo blijft het stukje op zijn plek.</li>
<li>De adapter is ook de plek waar de primer hecht. Eén soort primer werkt dus voor alle stukjes.</li></ul>`,
    meer: `<p>In een adapter kan ook een <b>streepjescode</b> zitten: een kort stukje van een paar basen dat voor elk monster anders is.</p>
<p>Daardoor kunnen de stukjes DNA van tientallen patiënten door elkaar op één plaatje. Het apparaat leest van elk stukje eerst de code. De computer sorteert ze daarna weer per persoon.</p>
<p>Zo wordt één dure meting gedeeld en daalt de prijs per monster.</p>
<p>Het plakken van een adapter gebeurt met ligase, hetzelfde enzym dat in de cel de Okazaki-fragmenten aan elkaar zet.</p>`,
    voorkennis: [{ stap: 'k-afwerken', tekst: 'Stap: Afwerken', waarom: 'Daar staat wat ligase doet.' }]
  },
  'n-clusters': {
    snap: `<p>Het apparaat leest met een camera. Elk ingebouwd nucleotide geeft een flitsje gekleurd licht. Van één molecuul is dat veel te zwak.</p>
<p>Daarom wordt elk stukje eerst ter plekke gekopieerd.</p>
<ol><li>Eén stukje DNA zit vast op het plaatje.</li>
<li>Het wordt gekopieerd. De kopie hecht vlak ernaast.</li>
<li>Beide worden weer gekopieerd, enzovoort.</li>
<li>Er ontstaat een plukje van ongeveer duizend gelijke stukjes op één punt: een cluster.</li></ol>
<p>Alle stukjes in een cluster bouwen in dezelfde ronde hetzelfde nucleotide in. Ze lichten dus samen op in dezelfde kleur. Dat is één duidelijke stip op de foto.</p>`,
    meer: `<p>Het kopiëren op het plaatje heet brugvermeerdering. Het vastzittende stukje buigt om, en zijn vrije adapter hecht aan een primer vlak ernaast op het glas. Het staat dan als een bruggetje. Polymerase maakt de tweede streng. Daarna laten de strengen los van elkaar, en staan er twee stukjes naast elkaar.</p>
<p>Het is dus PCR, maar dan vastgezet op een oppervlak. Omdat de kopieën niet kunnen wegdrijven, blijft elk cluster zuiver: het bevat alleen kopieën van dat ene stukje.</p>
<p>De clusters liggen zo dicht op elkaar dat er miljoenen op een vierkante millimeter passen.</p>`,
    voorkennis: [{ stap: 'v-pcr', tekst: 'Stap: PCR', waarom: 'Daar staat hoe je met primers en polymerase een stuk DNA vermeerdert.' }]
  },
  'n-ronde': {
    snap: `<p>Het idee lijkt op dat van de ddNTP's, met één groot verschil: de stop is <b>tijdelijk</b>.</p>
<p>Elke ronde gaat zo.</p>
<ol><li>Alle vier soorten nucleotiden stromen over het plaatje. Elk heeft een eigen kleur en een blokkering op de 3'-kant.</li>
<li>In elk cluster wordt het nucleotide ingebouwd dat past. Door de blokkering kan er geen tweede bij.</li>
<li>De rest wordt weggespoeld.</li>
<li>De camera maakt een foto. De kleur van elk cluster is de base van deze ronde.</li>
<li>Kleur en blokkering worden eraf gehaald. De 3'-kant is weer vrij.</li></ol>
<p>Ronde 1 geeft de eerste base, ronde 2 de tweede. Na 150 rondes ken je 150 basen van elk cluster.</p>`,
    meer: `<p>Vergelijk de twee methoden.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>met ddNTP's</th><th>nieuw sequencen</th></tr></thead><tbody>
<tr><td>stop</td><td>blijvend</td><td>tijdelijk</td></tr>
<tr><td>volgorde blijkt uit</td><td>stukken sorteren op lengte</td><td>een reeks foto's van dezelfde plek</td></tr>
<tr><td>elektroforese</td><td>nodig</td><td>niet nodig</td></tr>
<tr><td>tegelijk</td><td>één stuk DNA</td><td>miljoenen stukken</td></tr></tbody></table></div>
<p>Waarom niet duizend rondes? Bij elke ronde gaat het bij een paar stukjes in een cluster mis: de blokkering blijft zitten, of er komt er toch één te veel bij. Die stukjes lopen daarna uit de pas. Na een paar honderd rondes is de kleur van het cluster niet meer zuiver.</p>`,
    voorkennis: [{ stap: 'l-stop', tekst: 'Stap: Stop', waarom: 'Daar staat hoe een ddNTP de keten blijvend laat stoppen.' }]
  },
  'n-tegelijk': {
    snap: `<p>De winst zit niet in sneller kopiëren. Eén ronde duurt minuten. De winst zit in <b>tegelijk</b>.</p>
<p>Bij de oude methode had je voor elk stuk DNA een eigen buisje en een eigen baan in de gel. Honderd stukken betekende honderd keer het hele werk.</p>
<p>Hier liggen miljoenen clusters naast elkaar op één plaatje. Eén foto leest ze allemaal in één keer af.</p>
<p>Vergelijk het met het nakijken van een toets. De oude methode leest één antwoordblad tegelijk. De nieuwe maakt een foto van een hele zaal vol leerlingen die allemaal tegelijk hun antwoord omhoog houden.</p>`
  },
  'n-edna': {
    snap: `<p>De e staat voor environmental: uit de omgeving. Een dier verliest steeds cellen: huidschilfers, slijm, ontlasting. In die cellen zit zijn DNA. Dat blijft een tijd in het water zweven.</p>
<p>Zo wordt het gebruikt.</p>
<ol><li>Neem een monster water en filter het.</li>
<li>Haal het DNA van het filter.</li>
<li>Vermeerder met PCR een stukje DNA dat bij elke soort net iets anders is.</li>
<li>Lees de volgorde van al die stukjes.</li>
<li>Vergelijk elke volgorde met een databank van bekende soorten.</li></ol>
<p>Elke volgorde die past, is een soort die er kort geleden was.</p>`,
    meer: `<p>In Nederland wordt eDNA onder meer gebruikt om zeldzame of schuwe dieren op te sporen, zoals de grote modderkruiper en de kamsalamander, en om te zien of een exoot zoals de Amerikaanse rivierkreeft een sloot heeft bereikt.</p>
<p>De methode heeft grenzen.</p>
<ul><li>DNA spoelt mee met de stroming. Het dier kan een eind verderop zitten.</li>
<li>Het zegt weinig over aantallen: één grote vis geeft meer DNA af dan tien kleine.</li>
<li>In warm water en zonlicht is het DNA na een paar dagen afgebroken.</li>
<li>Een soort die niet in de databank staat, wordt niet herkend.</li></ul>`,
    voorkennis: [{ stap: 'v-pcr', tekst: 'Stap: PCR', waarom: 'Daar staat hoe je één gekozen stukje uit een mengsel van DNA vermeerdert.' }]
  },
  'n-snp': {
    snap: `<p>SNP spreek je uit als "snip". Het staat voor single nucleotide polymorphism: een verschil van één nucleotide dat bij veel mensen voorkomt.</p>
<p>Leg het DNA van twee mensen naast elkaar. Bijna alles is gelijk. Hier en daar verschilt één letter.</p>
<p class="uh-som">persoon 1: … A A G C <b>T</b> T G A …<br>persoon 2: … A A G C <b>C</b> T G A …</p>
<p>Vergelijk met de andere kenmerken uit dit lab.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>STR</th><th>SNP</th></tr></thead><tbody>
<tr><td>verschil</td><td>aantal herhalingen</td><td>één base</td></tr>
<tr><td>varianten per plek</td><td>veel</td><td>meestal twee</td></tr>
<tr><td>aantal plekken in het genoom</td><td>duizenden</td><td>miljoenen</td></tr></tbody></table></div>`,
    meer: `<p>De meeste SNP's doen niets. Ze liggen tussen genen, of ze veranderen een triplet in een ander triplet voor hetzelfde aminozuur.</p>
<p>Een enkele ligt in een gen en verandert één aminozuur in het eiwit, of ligt in een stuk DNA dat regelt hoe vaak een gen wordt afgelezen. Die kan wel een verschil maken.</p>
<p>Een voorbeeld: of je als volwassene lactose kunt verteren, hangt af van één SNP vlak voor het gen voor lactase.</p>
<p>Ook de werking van medicijnen kan ervan afhangen. Sommige mensen breken een medicijn door een SNP langzamer af. Een arts kan de dosis daarop aanpassen.</p>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je wat één andere base doet met het eiwit dat een gen maakt.' }]
  },

  vervolg: [
    { naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je hoe de cel de volgorde van basen gebruikt om een eiwit te maken.' },
    { naar: '../dna-veranderen/index.html', tekst: 'DNA veranderen en veredelen', waarom: 'Daar ga je verder met wat je met knipenzymen, ligase en PCR kunt maken.' },
    { naar: '../genen-aan-uit/index.html', tekst: 'Genen aan en uit', waarom: 'Daar zie je hoe een cel bepaalt welke genen worden gelezen.' }
  ]
};
