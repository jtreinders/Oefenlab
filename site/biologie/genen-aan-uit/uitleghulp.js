/* Genen aan en uit — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { methylAnimatie } from './methylpatroon.js';

/* Animatie bij Doorgeven: een enzym zet de methylgroepen bij op de nieuwe streng (zie ./methylpatroon.js). Een eigen basenvolgorde, niet die van het labbeeld. */
methylAnimatie('methylpatroon');

export const HULP = {
  /* ---------- Genexpressie ---------- */
  'g-zelfde': {
    snap: `<p>Al je cellen stammen af van één bevruchte eicel. Bij elke gewone celdeling wordt eerst al het DNA gekopieerd. Elke dochtercel krijgt een volledig exemplaar.</p>
<p>Een huidcel heeft dus ook het gen voor een spijsverteringsenzym. Ze gebruikt het alleen nooit.</p>
<p>Vergelijk het met een school waar elke klas hetzelfde dikke boek krijgt. De ene klas leest hoofdstuk 3, de andere hoofdstuk 12. De boeken zijn gelijk. Het verschil zit in wat er wordt gelezen.</p>
<p>Een <b>stamcel</b> heeft nog niet gekozen. Ze kan nog meer kanten op.</p>`,
    meer: `<p>Hoe weet je dat een gespecialiseerde cel echt nog al het DNA heeft? Dat is getest.</p>
<ul><li>In 1962 haalde John Gurdon de kern uit een darmcel van een kikker. Hij zette die kern in een eicel waaruit de eigen kern was verwijderd. Er groeide een kikkervisje uit.</li>
<li>In 1996 lukte hetzelfde bij een zoogdier: het schaap Dolly, met de kern van een uiercel.</li></ul>
<p>De kern van een darmcel of uiercel bevat dus nog alle informatie voor een heel dier.</p>
<p>Er zijn een paar uitzonderingen. Rijpe rode bloedcellen van zoogdieren hebben geen kern meer. En witte bloedcellen die antistoffen maken, hebben een stuk van hun DNA verbouwd.</p>`
  },
  'g-expressie': {
    snap: `<p><i>Aan</i> en <i>uit</i> zijn korte woorden voor iets wat de cel doet.</p>
<ul><li><b>Aan</b>: RNA-polymerase schrijft het gen over. Er komt mRNA, en daarmee eiwit.</li>
<li><b>Uit</b>: het gen wordt niet overgeschreven. Het ligt er wel, maar er gebeurt niets mee.</li></ul>
<p>Er zit geen echte schakelaar op een gen. Het werkt ook niet alleen met twee standen. Een gen kan een beetje of heel sterk worden afgelezen. Denk eerder aan een dimmer dan aan een lichtknop.</p>
<p>In de rest van dit lab zie je wie er aan die dimmer draait.</p>`,
    meer: `<p>Tussen gen en werkend eiwit liggen veel stappen. Bij elke stap kan de cel bijsturen.</p>
<div class="tabelvak"><table><thead><tr><th>stap</th><th>wat de cel regelt</th><th>in dit lab bij</th></tr></thead><tbody>
<tr><td>DNA bereikbaar maken</td><td>strak of los opgerold</td><td>Epigenetica</td></tr>
<tr><td>transcriptie starten</td><td>hoe vaak het gen wordt overgeschreven</td><td>Regeling bij bacteriën, Regeling bij cellen met een kern</td></tr>
<tr><td>mRNA gebruiken</td><td>hoe lang het mRNA bestaat en of het wordt vertaald</td><td>RNA-interferentie</td></tr>
<tr><td>eiwit</td><td>aan- en uitzetten, afbreken</td><td>lab Eiwitten in de cel</td></tr></tbody></table></div>
<p>De meeste regeling zit bij het begin: de start van de transcriptie. Dat is het zuinigst, want dan maakt de cel niets voor niets.</p>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je hoe een cel van een gen eerst mRNA en dan een eiwit maakt.' }]
  },
  'g-differentiatie': {
    snap: `<p>Een cel wordt wat ze is door de eiwitten die ze maakt. Een paar voorbeelden.</p>
<div class="tabelvak"><table><thead><tr><th>celtype</th><th>gen dat sterk aanstaat</th><th>het eiwit zorgt voor</th></tr></thead><tbody>
<tr><td>cel in de ooglens</td><td>kristalline</td><td>een heldere lens</td></tr>
<tr><td>levercel</td><td>albumine</td><td>eiwit in het bloedplasma</td></tr>
<tr><td>huidcel</td><td>keratine</td><td>een stevige hoornlaag</td></tr></tbody></table></div>
<p>Alle drie de cellen hebben alle drie de genen. Elke cel leest er één van sterk af.</p>
<p>Differentiatie gaat in stappen. Een cel kiest eerst een richting, daarna steeds preciezer. Onderweg gaan er genen aan, en andere gaan voorgoed uit.</p>`,
    meer: `<p>Soms zet één eiwit een heel programma aan. Zo’n eiwit schakelt een groep genen in, en die schakelen weer andere genen in.</p>
<ul><li>Zet je in een bindweefselcel het gen voor het eiwit MyoD aan, dan verandert ze in een spiercel.</li>
<li>In 2006 liet Shinya Yamanaka zien dat het ook andersom kan. Met vier van zulke eiwitten veranderde hij een huidcel terug in een cel die op een embryonale stamcel lijkt.</li></ul>
<p>Differentiatie is dus niet onomkeerbaar. Het is een toestand die de cel actief vasthoudt. Met zulke teruggezette cellen proberen onderzoekers weefsel te kweken uit cellen van de patiënt zelf.</p>`
  },
  'g-kweek': {
    snap: `<p>Hoe weet een stamcel wat ze moet worden? Ze krijgt het te horen van buiten.</p>
<ol><li>Cellen in de buurt geven signaalstoffen af.</li>
<li>Een signaalstof bindt aan een receptor van de stamcel.</li>
<li>In de cel wordt daardoor een eiwit actief dat genen aanzet.</li>
<li>Die genen sturen de cel een richting op.</li></ol>
<p>In een embryo hangt het signaal af van de plek: wie zijn je buren? In het laboratorium doet de onderzoeker het na. Hij voegt de signaalstoffen in de juiste volgorde toe aan de kweekvloeistof.</p>
<p>Daarom leveren dezelfde stamcellen in het ene bakje zenuwcellen en in het andere steuncellen.</p>`,
    meer: `<p>Laat je stamcellen in een gel groeien in plaats van op een vlakke bodem, dan ordenen ze zichzelf. Er ontstaat een bolletje van een paar millimeter dat lijkt op een stukje orgaan: een <b>organoïde</b>.</p>
<p>Er zijn organoïden van darm, lever, nier en hersenen. De techniek voor darm-organoïden is in Utrecht ontwikkeld, in het laboratorium van Hans Clevers.</p>
<p>Een toepassing: van een patiënt met taaislijmziekte kweekt men een darm-organoïde. Daarop wordt getest welk medicijn bij deze patiënt werkt, voordat hij het krijgt.</p>`
  },
  'g-plek': {
    snap: `<p>Hoe maak je zichtbaar wáár een gen aanstaat? Je zoekt het mRNA van dat gen.</p>
<ol><li>Maak een kort stukje RNA dat complementair is aan het mRNA dat je zoekt. Dat is de <b>probe</b>.</li>
<li>Maak aan de probe een stof vast die later een kleur kan geven.</li>
<li>Leg het embryo in een oplossing met de probe. De probe hecht alleen waar het passende mRNA zit.</li>
<li>Spoel de rest weg en laat de kleur ontstaan.</li></ol>
<p>Waar het embryo paars is, zit mRNA. Kijk in de foto of de kleur aan beide kanten van de middenlijn even sterk is.</p>`,
    meer: `<p>Van buiten ben je bijna symmetrisch. Van binnen niet: je hart wijst naar links, je lever ligt rechts.</p>
<p>Dat verschil begint vroeg. Het eiwit van het gen <i>nodal</i> is een signaalstof. Aan de kant waar het wordt gemaakt, gaan andere genen aan. Die sturen de aanleg van de organen aan die kant.</p>
<p>Heel soms gaat het precies andersom. Dan liggen alle organen in spiegelbeeld. Dat komt voor bij ongeveer één op de tienduizend mensen. Zolang álles is gespiegeld, heeft iemand er meestal geen last van.</p>`
  },

  /* ---------- Regeling bij bacteriën ---------- */
  'b-zuinig': {
    snap: `<p>Een bacterie als <i>E. coli</i> heeft ruim vierduizend genen. Ze heeft ze nooit allemaal tegelijk nodig.</p>
<p>Een enzym maken dat je niet gebruikt, is duur. De bacterie betaalt met ATP en met aminozuren. Die kan ze niet meer gebruiken om te groeien.</p>
<p>Bacteriën delen snel, soms elke twintig minuten. Een bacterie die zuinig is, deelt net iets sneller dan een bacterie die verspilt. Na een paar dagen zijn er van de zuinige soort veel meer.</p>
<p>Daarom heeft natuurlijke selectie bacteriën opgeleverd die hun genen nauwkeurig regelen.</p>`
  },
  'b-operon': {
    snap: `<p>De onderdelen liggen in een vaste volgorde op het DNA.</p>
<p class="uh-som">regulatorgen … promotor – operator – gen 1 – gen 2 – gen 3</p>
<div class="tabelvak"><table><thead><tr><th>onderdeel</th><th>wat is het</th><th>taak</th></tr></thead><tbody>
<tr><td>promotor</td><td>stuk DNA</td><td>landingsplaats voor RNA-polymerase</td></tr>
<tr><td>operator</td><td>stuk DNA</td><td>plek waar de schakelaar wordt omgezet</td></tr>
<tr><td>genen 1, 2, 3</td><td>stuk DNA</td><td>code voor de enzymen</td></tr>
<tr><td>regulatorgen</td><td>een gen, ergens anders</td><td>code voor het eiwit dat de schakelaar bedient</td></tr></tbody></table></div>
<p>Let op het verschil tussen DNA en eiwit. De promotor en de operator zijn plekken op het DNA. Ze doen zelf niets. Het zijn eiwitten die eraan binden.</p>`,
    meer: `<p>RNA-polymerase schrijft de genen van een operon in één keer over. Er ontstaat één lang mRNA met de code voor alle enzymen achter elkaar.</p>
<p>Op dat mRNA heeft elk gen zijn eigen startcodon en stopcodon. Een ribosoom maakt dus toch losse eiwitten.</p>
<p>Het operon is in 1961 beschreven door François Jacob en Jacques Monod. Het was het eerste bewijs dat sommige genen geen bouwstof of enzym opleveren, maar een eiwit dat andere genen regelt. Zij kregen daarvoor in 1965 de Nobelprijs.</p>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar staat wat een promotor is en hoe RNA-polymerase een gen overschrijft.' }]
  },
  'b-uit': {
    snap: `<p>De operator ligt tussen de promotor en de genen. RNA-polymerase moet er dus langs.</p>
<p>De repressor is een eiwit dat precies op de operator past. Zit het daar, dan is de weg versperd. Het is een slagboom.</p>
<ul><li>RNA-polymerase kan nog wel landen op de promotor.</li>
<li>Het kan niet verder schuiven.</li>
<li>Er komt geen mRNA van de drie genen.</li></ul>
<p>Waar komt de repressor vandaan? Van het regulatorgen. Dat gen staat altijd een beetje aan. Er is dus altijd repressor in de cel. <i>Uit</i> is de gewone stand.</p>`,
    meer: `<p><i>Uit</i> is niet helemaal nul. De repressor zit niet vastgelijmd. Af en toe laat hij even los. In dat moment glipt er een RNA-polymerase langs.</p>
<p>Er zijn daardoor altijd een paar moleculen van elk enzym in de cel. Dat lijkt verspilling, maar het is nodig. Eén van de drie genen codeert voor een transporteiwit in het membraan. Zonder een paar van die eiwitten zou lactose de cel niet in kunnen. De bacterie zou dan nooit merken dat er lactose is.</p>
<p>Een regelsysteem heeft dus zelf ook een klein beetje van zijn eigen producten nodig om te kunnen starten.</p>`
  },
  'b-lactose': {
    snap: `<p>Volg wat er gebeurt als er lactose in de omgeving komt.</p>
<ol><li>Lactose komt de cel in.</li>
<li>Lactose bindt aan de repressor, op een andere plek dan waar het DNA zit.</li>
<li>De repressor verandert van vorm. Hij past niet meer op de operator en laat los.</li>
<li>De weg is vrij. RNA-polymerase schrijft de drie genen over.</li>
<li>De cel maakt de enzymen om lactose op te nemen en te splitsen.</li></ol>
<p>De repressor is dus een voeler én een schakelaar in één eiwit. De bacterie hoeft niets te beslissen. De stof waar het om gaat, zet zelf de genen aan.</p>
<p>De binding is omkeerbaar. Lactose wordt er niet door verbruikt.</p>`,
    meer: `<p>De drie genen hebben elk een eigen taak.</p>
<div class="tabelvak"><table><thead><tr><th>gen</th><th>eiwit</th><th>taak</th></tr></thead><tbody>
<tr><td>1</td><td>β-galactosidase</td><td>splitst lactose in glucose en galactose</td></tr>
<tr><td>2</td><td>permease</td><td>transporteert lactose door het membraan</td></tr>
<tr><td>3</td><td>transacetylase</td><td>ruimt verwante stoffen op die de cel niet kan gebruiken</td></tr></tbody></table></div>
<p>Preciezer gezegd bindt niet lactose zelf aan de repressor. Het is allolactose: een stof die β-galactosidase in kleine hoeveelheden uit lactose maakt. Voor het principe maakt dat niet uit. Het laat wel zien waarom er altijd een beetje enzym in de cel moet zijn.</p>`
  },
  'b-trp': {
    snap: `<p>Tryptofaan is een aminozuur. De bacterie kan het zelf maken met vijf enzymen. De genen daarvoor liggen in het trp-operon.</p>
<p>Volg wat er gebeurt.</p>
<ol><li>Er is weinig tryptofaan. De repressor is alleen en past <b>niet</b> op de operator.</li>
<li>De genen staan aan. De enzymen maken tryptofaan.</li>
<li>De concentratie tryptofaan stijgt.</li>
<li>Tryptofaan bindt aan de repressor. Nu past de repressor <b>wel</b>.</li>
<li>De genen gaan uit.</li></ol>
<p>Bij het lac-operon haalt de stof de repressor van het DNA af. Hier zet de stof de repressor er juist op.</p>`,
    meer: `<p>Genen uitzetten werkt traag. De enzymen die er al zijn, blijven nog een tijd bestaan en werken door. Daarom is er een tweede, snelle rem.</p>
<p>Tryptofaan bindt ook aan het eerste enzym van de reeks. Het enzym verandert daardoor van vorm en werkt minder. Dat gaat in seconden.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>rem op het enzym</th><th>rem op het operon</th></tr></thead><tbody>
<tr><td>snelheid</td><td>seconden</td><td>minuten</td></tr>
<tr><td>wat het spaart</td><td>grondstoffen voor tryptofaan</td><td>ook het maken van de enzymen</td></tr></tbody></table></div>
<p>Samen geven ze een snelle en een zuinige regeling.</p>`,
    voorkennis: [{ stap: 'b-lactose', tekst: 'Stap: Aan door lactose', waarom: 'Daar zie je hoe een stof de vorm van een repressor verandert.' }]
  },
  'b-vergelijk': {
    snap: `<p>Zet de twee operons naast elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>lac-operon</th><th>trp-operon</th></tr></thead><tbody>
<tr><td>de enzymen</td><td>breken een stof af</td><td>bouwen een stof op</td></tr>
<tr><td>de stof die regelt</td><td>de voedingsstof</td><td>het eindproduct</td></tr>
<tr><td>repressor zonder die stof</td><td>past op de operator</td><td>past niet</td></tr>
<tr><td>gewone stand</td><td>uit</td><td>aan</td></tr></tbody></table></div>
<p>Beide zijn logisch. Enzymen om iets af te breken heb je nodig als die stof er is. Enzymen om iets te maken heb je nodig als die stof er niet is.</p>
<p><b>Negatieve terugkoppeling</b> ken je van een thermostaat: wordt het warm genoeg, dan gaat de verwarming uit. Het resultaat remt het proces dat het resultaat oplevert.</p>`,
    meer: `<p>Voor de twee soorten operons bestaan vaste namen.</p>
<ul><li><b>Induceerbaar</b>: normaal uit, gaat aan door een stof. Het lac-operon is het voorbeeld.</li>
<li><b>Represseerbaar</b>: normaal aan, gaat uit door een stof. Het trp-operon is het voorbeeld.</li></ul>
<p>Er zit een vuistregel achter. Routes die stoffen afbreken, zijn bijna altijd induceerbaar. Routes die stoffen opbouwen, zijn bijna altijd represseerbaar.</p>
<p>In beide gevallen werkt de repressor door te remmen. Daarnaast bestaan er bij bacteriën ook eiwitten die RNA-polymerase juist helpen binden. Die werken als gaspedaal in plaats van als rem.</p>`
  },

  /* ---------- Regeling bij cellen met een kern ---------- */
  'k-factoren': {
    snap: `<p>Bij een bacterie herkent RNA-polymerase de promotor zelf. In cellen met een kern lukt dat niet. Het enzym heeft een opstapje nodig.</p>
<ol><li>Een eerste eiwit bindt aan de TATA-box in de promotor.</li>
<li>Daar komen andere eiwitten bij. Samen vormen ze een platform.</li>
<li>Pas op dat platform kan RNA-polymerase aanhaken.</li>
<li>Het enzym begint met overschrijven.</li></ol>
<p>Al die hulpeiwitten heten <b>transcriptiefactoren</b>. De naam zegt wat ze doen: het zijn factoren die de transcriptie beïnvloeden. Het zijn eiwitten die aan DNA binden, geen enzymen die zelf RNA maken.</p>`,
    meer: `<p>Waarom zo ingewikkeld? Elke extra stap is een plek waar de cel kan bijsturen.</p>
<p>Een menselijke cel heeft ongeveer twintigduizend genen voor eiwitten. Daarvan coderen er ruim vijftienhonderd voor een transcriptiefactor. Bijna een op de twaalf genen bestaat dus om andere genen te regelen.</p>
<p>Er zijn twee groepen.</p>
<ul><li><b>Algemene</b> transcriptiefactoren zitten op elke promotor. Zonder deze groep begint er niets.</li>
<li><b>Specifieke</b> transcriptiefactoren verschillen per celtype en per moment. Zij bepalen welke genen sterk of zwak worden afgelezen. Dat zijn de activators en repressors uit de volgende stappen.</li></ul>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je de promotor, de TATA-box en het werk van RNA-polymerase.' }]
  },
  'k-enhancer': {
    snap: `<p>Een promotor en een enhancer zijn allebei stukken DNA die een gen regelen. Ze doen iets anders.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>promotor</th><th>enhancer</th></tr></thead><tbody>
<tr><td>ligt</td><td>vlak vóór het gen</td><td>dichtbij of ver weg, ervoor of erachter</td></tr>
<tr><td>hier bindt</td><td>het platform met RNA-polymerase</td><td>een activator</td></tr>
<tr><td>bepaalt</td><td>wáár het overschrijven begint</td><td>hoe váák het begint</td></tr></tbody></table></div>
<p>Let weer op het verschil tussen DNA en eiwit. De <b>enhancer</b> is een stuk DNA. De <b>activator</b> is het eiwit dat erop gaat zitten.</p>
<p>Een enhancer zonder activator doet niets.</p>`,
    meer: `<p>Een mutatie in een enhancer verandert het eiwit niet. Ze verandert waar of wanneer het eiwit wordt gemaakt. Een bekend voorbeeld heb je misschien zelf.</p>
<p>Zoogdieren maken als jong het enzym lactase, om de lactose in moedermelk te verteren. Na de zoogtijd gaat het gen uit.</p>
<p>Bij veel mensen uit Europa blijft het gen aan. Zij kunnen als volwassene melk verteren. Het gen voor lactase is bij hen niet veranderd. De mutatie zit in een enhancer, duizenden basenparen vóór het gen.</p>
<p>De mutatie heeft zich in een paar duizend jaar sterk verspreid onder volken die vee hielden.</p>`
  },
  'k-lus': {
    snap: `<p>Twee soorten afstand lopen hier door elkaar.</p>
<ul><li>De afstand <b>langs de draad</b>: hoeveel basenparen liggen er tussen enhancer en promotor?</li>
<li>De afstand <b>in de ruimte</b>: hoe ver liggen ze in de kern van elkaar?</li></ul>
<p>Pak een veter bij de twee uiteinden en breng je handen naar elkaar. Langs de veter is de afstand nog even groot. In de ruimte raken de uiteinden elkaar.</p>
<p>DNA is net zo buigzaam. De activator op de enhancer komt zo tegen het platform op de promotor aan. Hij helpt RNA-polymerase om te starten.</p>
<p>De activator schuift dus niet over het DNA naar de promotor. Het DNA buigt.</p>`,
    meer: `<p>Hoe ver weg kan een enhancer liggen? Een van de verst bekende hoort bij een gen dat de aanleg van handen en voeten stuurt. Die enhancer ligt ongeveer een miljoen basenparen van het gen, midden in een intron van een heel ander gen.</p>
<p>Een mutatie van één base in die enhancer geeft een extra vinger of teen. Het gen zelf is dan onveranderd. Het staat alleen ook aan op een plek in de hand waar het uit hoort te zijn.</p>
<p>Lussen ontstaan niet zomaar. Eiwitten verdelen het DNA in afgesloten lussen. Een enhancer werkt vooral op genen binnen zijn eigen lus. Dat voorkomt dat hij het verkeerde gen aanzet.</p>`
  },
  'k-silencer': {
    snap: `<p>Een silencer is het spiegelbeeld van een enhancer.</p>
<div class="tabelvak"><table><thead><tr><th>stuk DNA</th><th>eiwit dat bindt</th><th>gevolg</th></tr></thead><tbody>
<tr><td>enhancer</td><td>activator</td><td>meer mRNA</td></tr>
<tr><td>silencer</td><td>repressor</td><td>minder mRNA</td></tr></tbody></table></div>
<p>De repressor werkt hier anders dan je misschien denkt. Hij staat RNA-polymerase niet in de weg. Hij hindert de activator. Dat kan op twee manieren:</p>
<ul><li>hij zit op de plek waar de activator moet binden;</li>
<li>hij dekt het deel van de activator af dat het platform moet aanraken.</li></ul>
<p>In beide gevallen krijgt RNA-polymerase minder hulp. Het gen wordt minder vaak overgeschreven.</p>`,
    meer: `<p>Veel repressors doen meer dan de activator hinderen. Ze halen enzymen naar het gen toe die de verpakking van het DNA veranderen.</p>
<p>Zulke enzymen halen acetylgroepen van de histonen. Het DNA rolt daardoor strakker op. De promotor is dan slecht bereikbaar, ook als de repressor zelf alweer weg is.</p>
<p>Zo kan een tijdelijk signaal een blijvend effect krijgen. De regeling met transcriptiefactoren en de verpakking van het DNA zijn dus geen twee losse systemen. Ze werken op elkaar in. Hoe de verpakking werkt, zie je bij het onderdeel Epigenetica.</p>`,
    voorkennis: [{ stap: 'k-enhancer', tekst: 'Stap: Enhancers', waarom: 'Daar staat hoe een activator op een enhancer de transcriptie versterkt.' }]
  },
  'k-samen': {
    snap: `<p>Een gen luistert niet naar één eiwit. Het telt alles op wat er op zijn schakelaars zit.</p>
<p>Zie elke enhancer als een stem vóór en elke silencer als een stem tegen. Een stem telt alleen als het passende eiwit in de cel aanwezig is en op het DNA zit.</p>
<ul><li>Geen enkele activator: het gen wordt bijna niet overgeschreven.</li>
<li>Meer activators: meer mRNA.</li>
<li>Een repressor erbij: weer minder.</li></ul>
<p>De uitkomst is dus een hoeveelheid, geen ja of nee.</p>
<p>Probeer het bij <i>Vrij proberen</i>: zet eiwitten op de schakelaars en kijk wat er met de hoeveelheid mRNA gebeurt.</p>`,
    meer: `<p>Hoe nauwkeurig zulke combinaties werken, zie je bij het embryo van de fruitvlieg. Eén gen staat daar aan in zeven smalle strepen, dwars over het embryo. Later worden dat de segmenten van het lijf.</p>
<p>Elke streep heeft een eigen enhancer. Neem de enhancer van streep twee. Daarop passen twee activators en twee repressors. Elk van die vier eiwitten komt in een ander deel van het embryo voor.</p>
<p>Alleen in een smalle strook zijn beide activators er wel en beide repressors niet. Precies daar gaat het gen aan. De randen zijn een paar cellen breed.</p>
<p>Zo maakt een embryo uit vage verschillen in concentratie een scherp patroon.</p>`
  },
  'k-signalen': {
    snap: `<p>Een cel past zich aan door te reageren op signalen. De weg van signaal naar gen gaat in stappen.</p>
<ol><li>Er verandert iets buiten of in de cel.</li>
<li>Een eiwit in de cel merkt dat op.</li>
<li>Een transcriptiefactor wordt actief of juist niet.</li>
<li>Genen gaan sterker of zwakker aan.</li></ol>
<p>Een voorbeeld: je bent een paar weken in de bergen. Je cellen krijgen minder O₂. Een transcriptiefactor die normaal steeds wordt afgebroken, blijft nu bestaan. Hij zet in de nieren het gen voor het hormoon epo aan. Epo laat het beenmerg meer rode bloedcellen maken.</p>
<p>De transcriptiefactor is er dus altijd. Het signaal bepaalt of hij zijn werk kan doen.</p>`,
    meer: `<p>Regelen met genen is grondig, maar traag. Na het signaal moet de cel nog overschrijven, het RNA afwerken, vertalen en het eiwit vouwen. Dat kost minstens een half uur, vaak langer.</p>
<p>Een eiwit dat er al is aan- of uitzetten gaat in seconden.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>bestaand eiwit aanpassen</th><th>genexpressie veranderen</th></tr></thead><tbody>
<tr><td>snelheid</td><td>seconden</td><td>uren</td></tr>
<tr><td>duur van het effect</td><td>kort</td><td>lang</td></tr>
<tr><td>voorbeeld</td><td>schrikreactie</td><td>meer mitochondriën na weken trainen</td></tr></tbody></table></div>
<p>Cellen gebruiken beide. Voor een snelle reactie het eerste, voor een blijvende aanpassing het tweede.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je hoe een hormoon bij een doelwitcel aankomt en wat een receptor doet.' }]
  },
  'k-reporter': {
    snap: `<p>Een schakelaar zie je niet werken. Een lichtgevend eiwit wel. Daarom koppelen onderzoekers die twee aan elkaar.</p>
<ol><li>Neem het stuk DNA met de schakelaar die je wilt onderzoeken.</li>
<li>Zet daarachter het gen voor een eiwit dat licht geeft.</li>
<li>Bouw dit geheel in het DNA van een dier of plant.</li>
<li>Kijk waar het organisme oplicht.</li></ol>
<p>Elke cel heeft nu het ingebouwde gen. Toch licht niet elke cel op. Alleen de cellen met de passende activators zetten de schakelaar om.</p>
<p>Bij de vlieg op de foto is dat alleen in de ogen zo.</p>`,
    meer: `<p>Het bekendste lichtgevende eiwit is GFP: groen fluorescerend eiwit. Het komt uit een kwal. Schijn je er blauw licht op, dan straalt het groen licht uit.</p>
<p>GFP heeft twee voordelen. Het heeft geen andere stof nodig om licht te geven. En het is niet giftig. Je kunt er dus levende cellen mee volgen, urenlang.</p>
<p>Onderzoekers plakken het gen voor GFP ook vast aan een ander gen. De cel maakt dan één eiwit met een lichtje eraan. Zo zie je waar in de cel dat eiwit naartoe gaat.</p>
<p>Voor de ontdekking en de toepassing van GFP is in 2008 de Nobelprijs voor scheikunde uitgereikt.</p>`
  },

  /* ---------- Epigenetica ---------- */
  'e-chromatine': {
    snap: `<p>In elke celkern zit ongeveer twee meter DNA. De kern is een paar duizendste millimeter groot. Het DNA moet dus worden opgerold.</p>
<ul><li>Het DNA is gewonden om klosjes van eiwit: de <b>histonen</b>.</li>
<li>Eén klosje met DNA eromheen heet een <b>nucleosoom</b>.</li>
<li>De nucleosomen liggen als kralen aan een snoer.</li></ul>
<p>Liggen de kralen dicht tegen elkaar, dan kunnen transcriptiefactoren en RNA-polymerase niet bij de promotor. Liggen ze los, dan wel.</p>
<p>Vergelijk het met een boek. Een open boek kun je lezen. Een boek in krimpfolie niet, ook al staat er precies hetzelfde in.</p>`,
    meer: `<p>Er zijn twee soorten strak opgerold DNA.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>altijd strak</th><th>strak in sommige cellen</th></tr></thead><tbody>
<tr><td>waar</td><td>rond het midden en bij de uiteinden van een chromosoom</td><td>genen die dit celtype niet gebruikt</td></tr>
<tr><td>bevat</td><td>vooral herhalingen, weinig genen</td><td>gewone genen</td></tr>
<tr><td>in elk celtype gelijk?</td><td>ja</td><td>nee</td></tr></tbody></table></div>
<p>Op een foto met de elektronenmicroscoop zie je het verschil. Strak DNA is donker en ligt vaak tegen de binnenkant van het kernmembraan. Los DNA is licht en ligt meer in het midden.</p>
<p>Een cel die veel verschillende eiwitten maakt, heeft daardoor een lichte kern.</p>`
  },
  'e-acetyl': {
    snap: `<p>Het draait om lading. Plus en min trekken elkaar aan.</p>
<ul><li>DNA is negatief geladen, door de fosfaatgroepen.</li>
<li>Uit elk histon steekt een staart naar buiten. In die staart zitten aminozuren met een positieve lading.</li></ul>
<p>De staarten houden het DNA dus stevig vast, als magneetjes. Ook het DNA van het nucleosoom ernaast.</p>
<p>Een acetylgroep is een klein groepje atomen zonder lading. Een enzym zet het op een positief aminozuur in de staart. Daarna is die plek neutraal.</p>
<p>Hoe meer acetylgroepen, hoe zwakker de staarten trekken. De nucleosomen komen losser van elkaar te liggen. De promotor wordt bereikbaar.</p>`,
    meer: `<p>Acetylering is snel en omkeerbaar. Er zijn twee groepen enzymen die tegen elkaar in werken.</p>
<ul><li>De ene groep zet acetylgroepen op de staarten.</li>
<li>De andere groep haalt ze er weer af.</li></ul>
<p>Welke groep wint, wordt per gen bepaald. Een activator op een enhancer brengt vaak een enzym mee dat acetylgroepen zet. Het DNA rond de promotor gaat dan open.</p>
<p>Zo sluit dit aan op het vorige onderdeel. Een activator doet twee dingen tegelijk: hij helpt RNA-polymerase starten, en hij zorgt dat het DNA ter plekke leesbaar wordt.</p>`
  },
  'e-methyl': {
    snap: `<p>Het woord methylering wordt voor twee dingen gebruikt. Houd ze uit elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>methylgroep op DNA</th><th>methylgroep op een histon</th></tr></thead><tbody>
<tr><td>waar precies</td><td>op een cytosine, in de promotor</td><td>op een staart van een histon</td></tr>
<tr><td>gevolg</td><td>gen meestal uit</td><td>hangt af van de plek, vaak strakker</td></tr></tbody></table></div>
<p>Waarom zet een methylgroep op het DNA een gen uit?</p>
<ul><li>De groep steekt uit het DNA. Transcriptiefactoren passen er slechter op.</li>
<li>Er zijn eiwitten die juist gemethyleerd DNA herkennen. Zij halen enzymen erbij die het DNA strakker oprollen.</li></ul>
<p>Een ezelsbruggetje: <b>a</b>cetyl maakt <b>a</b>ctief, <b>m</b>ethyl op DNA maakt <b>m</b>inder actief.</p>`,
    meer: `<p>Niet elke cytosine kan een methylgroep krijgen. Het gebeurt vooral bij een C die direct wordt gevolgd door een G.</p>
<p>In de promotor van veel genen liggen zulke CG-paren dicht op elkaar. Bij een gen dat aanstaat, zijn ze daar vrij van methylgroepen.</p>
<p>In kankercellen is dat patroon vaak verstoord. De promotor van een gen dat de celdeling remt, kan vol methylgroepen zitten. Het gen is dan niet gemuteerd, maar het werkt niet. Voor de cel is het gevolg hetzelfde als bij een kapot gen.</p>
<p>Omdat het geen mutatie is, kan het in principe worden teruggedraaid. Daar wordt onderzoek naar gedaan.</p>`,
    voorkennis: [{ stap: 'e-acetyl', tekst: 'Stap: Acetylgroepen', waarom: 'Daar staat hoe groepen op de histonen het DNA losser of strakker maken.' }]
  },
  'e-doorgeven': {
    snap: `<p>Bij het kopiëren van DNA krijgt elke nieuwe dubbele helix één oude en één nieuwe streng. De oude streng heeft methylgroepen. De nieuwe nog niet.</p>
<ol><li>Vlak na het kopiëren is het DNA half gemethyleerd.</li>
<li>Een enzym zoekt plekken waar tegenover een C met een methylgroep een C zonder staat.</li>
<li>Het zet daar een methylgroep op de nieuwe streng.</li>
<li>Beide dochtercellen hebben weer het volledige patroon.</li></ol>
<p>Dit kan doordat de plekken symmetrisch zijn. Tegenover de volgorde CG staat op de andere streng, in de andere richting gelezen, ook CG. Er is dus aan beide kanten een C.</p>
<p>Kijk hoe het enzym langs het DNA loopt. Het stopt bij elke C van de oude streng. De basenvolgorde is een voorbeeld.</p>
<div data-uh-anim="methylpatroon"></div>`,
    meer: `<p>Ook de merken op de histonen gaan mee bij een deling. Dat werkt op een vergelijkbare manier.</p>
<ol><li>Bij het kopiëren laten de oude histonen even los van het DNA.</li>
<li>Ze worden verdeeld over de twee nieuwe dubbele helices. Elk krijgt ongeveer de helft.</li>
<li>De gaten worden gevuld met nieuwe histonen zonder merken.</li>
<li>Enzymen herkennen de merken op de oude histonen en zetten dezelfde merken op de nieuwe buren.</li></ol>
<p>Een strak stuk DNA blijft zo strak, en een los stuk blijft los. Dat is het geheugen van een cel: ze onthoudt welk celtype ze is zonder dat het in de basenvolgorde staat.</p>`,
    voorkennis: [{ naar: '../dna-kopieren/index.html', tekst: 'DNA kopiëren en lezen', waarom: 'Daar zie je dat elke nieuwe dubbele helix één oude en één nieuwe streng heeft.' }]
  },
  'e-geenmutatie': {
    snap: `<p><i>Epi</i> betekent: bovenop. Epigenetica gaat over wat er bovenop de genen zit.</p>
<p>Zie het DNA als de gedrukte tekst van een boek. Epigenetische merken zijn de markeerstift en de plakbriefjes: <i>dit lezen</i>, <i>dit overslaan</i>. De tekst zelf verandert niet.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>mutatie</th><th>epigenetische verandering</th></tr></thead><tbody>
<tr><td>wat verandert</td><td>de basen zelf</td><td>groepen op het DNA of de histonen</td></tr>
<tr><td>omkeerbaar</td><td>in de praktijk niet</td><td>ja</td></tr>
<tr><td>mee bij een celdeling</td><td>ja</td><td>ja</td></tr></tbody></table></div>
<p>Let op de laatste regel. Ook een epigenetisch merk gaat van cel op dochtercel. Het lijkt daardoor op een mutatie, maar het is er geen.</p>`,
    meer: `<p>Een voorbeeld uit Nederland. In de Hongerwinter van 1944–1945 was er in het westen maandenlang veel te weinig eten.</p>
<p>Onderzoekers uit Leiden vergeleken zestig jaar later mensen die in die winter waren verwekt met hun broers en zussen die ervoor of erna waren geboren. Bij een gen dat de groei regelt, vonden ze een verschil in methylering.</p>
<p>Zulk onderzoek laat een samenhang zien. Het bewijst nog niet dat de honger de oorzaak was van latere verschillen in gezondheid. Daarvoor zijn er te veel andere dingen die ook meespelen.</p>
<p>Het laat wel zien dat omstandigheden vroeg in het leven sporen kunnen achterlaten die tientallen jaren blijven.</p>`
  },
  'e-barr': {
    snap: `<p>Een vrouw heeft twee X-chromosomen, een man één. Op het X-chromosoom liggen ruim achthonderd genen voor eiwitten. De meeste hebben niets met geslacht te maken.</p>
<p>Zouden bij een vrouw beide X-chromosomen werken, dan maakte zij van al die eiwitten twee keer zo veel als een man. Dat verdraagt een cel slecht.</p>
<p>De oplossing: in elke cel gaat één X-chromosoom uit.</p>
<ol><li>Vroeg in het embryo kiest elke cel door toeval één van de twee.</li>
<li>Dat chromosoom rolt strak op.</li>
<li>Alle cellen die uit die cel ontstaan, houden dezelfde keuze.</li></ol>
<p>Een vrouw bestaat daardoor uit twee soorten cellen, kriskras door elkaar.</p>`,
    meer: `<p>Het uitzetten begint bij een gen op het X-chromosoom zelf. Dat gen levert geen eiwit, maar een lang RNA.</p>
<ol><li>Op het chromosoom dat uit moet, gaat dit gen aan.</li>
<li>Het RNA bedekt het chromosoom waar het vandaan komt, van begin tot eind.</li>
<li>Het RNA trekt enzymen aan. Die halen acetylgroepen weg en zetten methylgroepen.</li>
<li>Het chromosoom rolt strak op.</li></ol>
<p>De regel is: alle X-chromosomen op één na gaan uit. Iemand met drie X-chromosomen heeft dus twee lichaampjes van Barr. Een man met XXY heeft er één.</p>
<p>Een klein deel van de genen op het opgerolde chromosoom ontsnapt en blijft toch werken.</p>`
  },
  'e-kat': {
    snap: `<p>Volg één poes van embryo tot vacht.</p>
<ol><li>De poes heeft twee X-chromosomen. Op het ene ligt het allel voor rood, op het andere het allel voor zwart.</li>
<li>Vroeg in het embryo zet elke cel één van de twee uit, door toeval.</li>
<li>Elke cel deelt verder. Alle dochtercellen houden dezelfde keuze.</li>
<li>Een groep dochtercellen komt op één plek in de huid terecht.</li></ol>
<p>Zo’n groep maakt samen één vlek: helemaal rood of helemaal zwart.</p>
<p>De grens tussen twee vlekken is dus een grens tussen de nakomelingen van twee cellen uit het embryo.</p>`,
    meer: `<p>Een lapjeskat is bijna altijd een poes. Een kater heeft XY: één X-chromosoom, dus één allel voor de kleur. Hij is rood of zwart, niet allebei.</p>
<p>Heel soms is er toch een lapjeskater. Die heeft XXY. Hij heeft dus twee X-chromosomen, en ook bij hem gaat er in elke cel één uit. Zo’n kater is bijna altijd onvruchtbaar.</p>
<p>Hoe vroeg de keuze valt, bepaalt de grootte van de vlekken. Kiezen de cellen vroeg, als het embryo nog uit weinig cellen bestaat, dan worden de vlekken groot. Kiezen ze later, dan zijn er meer en kleinere vlekken.</p>`,
    voorkennis: [{ stap: 'e-barr', tekst: 'Stap: Eén X-chromosoom uit', waarom: 'Daar staat waarom en hoe een cel één X-chromosoom uitzet.' }]
  },

  /* ---------- RNA-interferentie en onderzoek ---------- */
  'r-mirna': {
    snap: `<p>Niet elk gen levert een eiwit. Bij sommige genen is het RNA zelf het eindproduct. miRNA is daar een voorbeeld van. De <i>mi</i> staat voor micro: het is heel kort.</p>
<p>Hoe vouwt één streng dubbel? De eerste helft is complementair aan de tweede helft, in omgekeerde richting. Een voorbeeld:</p>
<p class="uh-som">5' GGAUC … GAUCC 3'</p>
<p>Buig de streng in het midden om. Dan komt G tegenover C, G tegenover C, A tegenover U, enzovoort. De twee helften paren met elkaar. In de bocht blijft een lusje over.</p>
<p>Dat geheel lijkt op een haarspeld: twee benen met een bocht.</p>`,
    meer: `<p>miRNA is laat ontdekt. In 1993 vonden onderzoekers bij een wormpje een gen dat geen eiwit opleverde, maar een RNA van 22 basen. Dat RNA remde een ander gen. Lang dacht men dat het een curiositeit van wormen was.</p>
<p>Nu zijn er bij de mens meer dan duizend miRNA’s bekend. Eén miRNA kan de mRNA’s van honderden genen remmen. Samen beïnvloeden ze waarschijnlijk meer dan de helft van onze genen.</p>
<p>In 2024 kregen Victor Ambros en Gary Ruvkun voor de ontdekking de Nobelprijs.</p>`
  },
  'r-dicer': {
    snap: `<p>Van haarspeld tot werkend complex gaat in drie stappen.</p>
<ol><li><b>Knippen.</b> Dicer knipt de bocht van de haarspeld. Er blijft een kort stukje dubbelstrengs RNA over, van ruim twintig basenparen.</li>
<li><b>Laden.</b> Het stukje komt in een eiwitcomplex.</li>
<li><b>Kiezen.</b> Het complex houdt één streng vast. De andere streng wordt afgebroken.</li></ol>
<p>Het resultaat is RISC: eiwit met één korte RNA-streng erin.</p>
<p>Verdeel de taken zo: het <b>RNA</b> is het adres. Het bepaalt op welk mRNA het complex gaat zitten. Het <b>eiwit</b> doet het werk.</p>`,
    meer: `<p>Een eiwit dat een stukje RNA als gids gebruikt: dat principe komt vaker voor.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>RISC</th><th>Cas9</th></tr></thead><tbody>
<tr><td>komt voor in</td><td>cellen met een kern</td><td>bacteriën</td></tr>
<tr><td>gids</td><td>kort RNA</td><td>kort RNA</td></tr>
<tr><td>doelwit</td><td>RNA</td><td>DNA</td></tr>
<tr><td>oorspronkelijke taak</td><td>genen regelen, virussen afweren</td><td>virussen afweren</td></tr></tbody></table></div>
<p>Het voordeel is in beide gevallen hetzelfde. Voor een nieuw doelwit hoeft de cel geen nieuw eiwit te ontwerpen. Een ander stukje RNA is genoeg.</p>
<p>Hoe onderzoekers Cas9 gebruiken, zie je in het lab DNA veranderen en veredelen.</p>`
  },
  'r-stop': {
    snap: `<p>RISC zoekt met zijn stukje RNA naar een mRNA waarop het past. Passen betekent hier: basen die tegenover elkaar kunnen paren.</p>
<ul><li>De plek waar het bindt, ligt meestal in het stuk van het mRNA ná het stopcodon.</li>
<li>Het hoeft niet over de hele lengte te passen. Een stuk van zeven of acht basen aan het begin is het belangrijkst.</li></ul>
<p>Zit RISC op het mRNA, dan gebeuren er twee dingen. Ribosomen kunnen slechter beginnen. En de staart van het mRNA wordt sneller korter, zodat het mRNA eerder wordt afgebroken.</p>
<p>Dit is regeling <b>na</b> de transcriptie. Aan het gen zelf verandert niets.</p>`,
    meer: `<p>miRNA werkt meestal als fijnregeling. Het zet een gen zelden helemaal uit. Het haalt de hoeveelheid eiwit een stuk omlaag.</p>
<p>Dat is nuttig voor een cel. Transcriptie gaat in vlagen: soms veel mRNA, soms weinig. miRNA dempt die pieken, zodat de hoeveelheid eiwit gelijkmatiger blijft.</p>
<p>Op één mRNA kunnen plekken zitten voor verschillende miRNA’s. Hun effecten tellen op, net als bij enhancers en silencers.</p>
<p>Past het korte RNA wél precies over de hele lengte, dan knipt RISC het mRNA doormidden. Dat gebeurt bij siRNA, in de volgende stap.</p>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je hoe een ribosoom een mRNA leest en wat de poly-A-staart doet.' }]
  },
  'r-virus': {
    snap: `<p>Het RNA van je eigen cellen is enkelstrengs, met hooguit korte dubbele stukjes. Lang dubbelstrengs RNA is voor een cel een alarmsignaal. Veel virussen maken het als ze hun RNA kopiëren.</p>
<ol><li>Dicer knipt het lange dubbelstrengs RNA in korte stukjes: <b>siRNA</b>.</li>
<li>Eén streng van zo’n stukje komt in RISC.</li>
<li>RISC vindt daarmee ander RNA van het virus. Het past precies.</li>
<li>RISC knipt dat RNA door.</li></ol>
<p>Het virus levert dus zelf het opsporingsbericht waarmee het wordt gevonden.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>miRNA</th><th>siRNA</th></tr></thead><tbody>
<tr><td>past op het doelwit</td><td>voor een deel</td><td>precies</td></tr>
<tr><td>gevolg</td><td>translatie geremd</td><td>RNA doorgeknipt</td></tr></tbody></table></div>`,
    meer: `<p>Voor planten, insecten en wormen is RNA-interferentie een belangrijke afweer tegen virussen. Een plant heeft geen antistoffen en geen witte bloedcellen.</p>
<p>In een plant gaat het siRNA zelfs op reis. Het verspreidt zich via de verbindingen tussen cellen en via de vaten. Bladeren die het virus nog niet hebben gezien, zijn zo al voorbereid.</p>
<p>Virussen hebben een antwoord. Veel plantenvirussen maken een eiwit dat siRNA wegvangt of dicer remt.</p>
<p>Zoogdieren vertrouwen bij virussen vooral op een ander systeem. Dubbelstrengs RNA laat daar de cel signaalstoffen afgeven die buurcellen waarschuwen.</p>`,
    voorkennis: [{ stap: 'r-dicer', tekst: 'Stap: Dicer en RISC', waarom: 'Daar staat hoe een kort stukje RNA in het eiwitcomplex RISC komt.' }]
  },
  'r-lab': {
    snap: `<p>Wil je weten wat een onderdeel doet, haal het dan weg en kijk wat er misgaat. Zo werkt dit onderzoek ook.</p>
<ol><li>Kies het gen dat je wilt onderzoeken.</li>
<li>Laat een kort dubbelstrengs RNA maken dat past op het mRNA van dat gen.</li>
<li>Breng het in de cellen.</li>
<li>RISC breekt het mRNA van dat ene gen af. Het eiwit wordt bijna niet meer gemaakt.</li>
<li>Vergelijk de cellen met cellen die niet zijn behandeld.</li></ol>
<p>Het gen zelf blijft heel. Alleen zijn boodschap wordt onderschept.</p>
<p>In de foto zie je het resultaat. Vergelijk de hoeveelheid paars links en rechts.</p>`,
    meer: `<p>Een goede proef heeft een controle nodig. Het inbrengen van RNA is zelf al een ingreep. Cellen kunnen daarop reageren, wat er ook in het RNA staat.</p>
<p>Onderzoekers behandelen daarom een tweede groep cellen met siRNA dat nergens op past: dezelfde basen in een willekeurige volgorde. Verschilt de eerste groep van deze controle, dan komt dat door het uitschakelen van het gen.</p>
<p>Er is nog een valkuil. Een siRNA kan voor een deel ook passen op het mRNA van een ander gen. Daarom herhaalt men de proef met een tweede siRNA voor een ander stuk van hetzelfde mRNA. Geeft dat hetzelfde resultaat, dan is de conclusie veel sterker.</p>`
  },
  'r-array': {
    snap: `<p>Een microarray is een glasplaatje met duizenden kleine plekjes. Op elk plekje zit enkelstrengs DNA van één gen. Zo werkt de proef.</p>
<ol><li>Haal het mRNA uit weefsel 1 en uit weefsel 2.</li>
<li>Maak van elk mRNA een kopie van DNA: <b>cDNA</b>. Geef het cDNA van weefsel 1 een groene kleurstof en dat van weefsel 2 een rode.</li>
<li>Meng de twee en giet het over het plaatje.</li>
<li>Elk cDNA hecht aan het plekje met het passende gen, door basenparing.</li>
<li>Spoel de rest weg en meet de kleur van elk plekje.</li></ol>
<p>Waarom eerst cDNA maken? RNA wordt snel afgebroken. DNA is veel steviger.</p>`,
    meer: `<p>Een microarray kan alleen genen meten die vooraf op het plaatje zijn gezet. Je vindt dus alleen waar je naar zoekt.</p>
<p>Tegenwoordig gebruikt men vaker een andere methode. Men bepaalt van al het cDNA uit een weefsel de basenvolgorde, miljoenen stukjes tegelijk. Daarna telt een computer hoe vaak elk gen voorkomt.</p>
<ul><li>Je hoeft vooraf niet te weten welke genen er zijn.</li>
<li>Je ziet ook welke exons zijn gebruikt.</li>
<li>Het kan zelfs met het mRNA van één enkele cel.</li></ul>
<p>Zo ontdekken onderzoekers celtypen die er onder de microscoop hetzelfde uitzien, maar andere genen gebruiken.</p>`,
    voorkennis: [{ stap: 'g-expressie', tekst: 'Stap: Andere genen aan', waarom: 'Daar staat wat genexpressie is en waarom mRNA laat zien welke genen aanstaan.' }]
  },
  'r-uitslag': {
    snap: `<p>De kleur van een plekje is een mengsel van twee soorten licht. Gekleurd licht mengt anders dan verf: groen licht en rood licht samen zie je als geel.</p>
<p>Lees een plekje in twee stappen.</p>
<ol><li><b>Welke kleurstof zit erop?</b> Groen hoort bij weefsel 1, rood bij weefsel 2.</li>
<li><b>Hoe fel is het?</b> Hoe meer cDNA, hoe feller.</li></ol>
<p>Tussenkleuren bestaan ook. Oranje betekent: van beide kleuren wat, maar meer rood. Geelgroen betekent: van beide wat, maar meer groen.</p>
<p>Elk plekje gaat over één gen. Je vergelijkt dus per gen de twee weefsels. Je vergelijkt niet het ene gen met het andere.</p>`,
    meer: `<p>Een toepassing uit Nederland. Bij het Nederlands Kanker Instituut in Amsterdam vergeleken onderzoekers rond 2002 de genexpressie in tumoren van vrouwen met borstkanker.</p>
<p>Ze vonden een groep van zeventig genen waarvan het patroon samenhing met het verdere verloop. Bij het ene patroon kwam de ziekte vaak terug, bij het andere zelden.</p>
<p>Daaruit is een test ontwikkeld. Die helpt bij een lastige keuze na de operatie: heeft deze patiënt ook chemotherapie nodig? Bij een gunstig patroon kan die soms achterwege blijven.</p>
<p>Twee tumoren die er onder de microscoop hetzelfde uitzien, kunnen zich dus heel anders gedragen. Het verschil zit in welke genen aanstaan.</p>`
  },

  /* ---------- Merken wissen en zetten ---------- */
  'm-omkeerbaar': {
    snap: `<p>Een methylgroep op het DNA zit stevig vast, maar niet voor altijd. Er zijn twee manieren om hem kwijt te raken.</p>
<ul><li><b>Actief.</b> Enzymen bouwen de methylgroep om en halen hem weg. Dat kan in een cel die niet deelt.</li>
<li><b>Passief.</b> Na een celdeling zet het enzym de methylgroep niet op de nieuwe streng. Na een paar delingen is het merk verdund tot bijna niets.</li></ul>
<p>Dit is een groot verschil met een mutatie. Een veranderde base blijft veranderd. Een merk kan erop en eraf.</p>
<p>Een cel kan zo een gen voor lange tijd uitzetten en het later toch weer gebruiken.</p>`,
    meer: `<p>Het actieve weghalen gaat met een omweg. Er bestaat geen enzym dat de methylgroep er in één keer af knipt.</p>
<ol><li>Enzymen veranderen de methylgroep in stappen, door er zuurstof aan te koppelen.</li>
<li>De veranderde base lijkt niet meer op een gewone cytosine. Een herstelenzym ziet haar aan voor schade.</li>
<li>Het herstelenzym haalt de base weg.</li>
<li>Er komt een nieuwe, gewone cytosine voor in de plaats.</li></ol>
<p>De cel gebruikt hier dus haar systeem voor het herstel van DNA om een merk te wissen. De basenvolgorde is na afloop precies gelijk.</p>`,
    voorkennis: [{ stap: 'e-methyl', tekst: 'Stap: Methylgroepen', waarom: 'Daar staat hoe een methylgroep op de promotor een gen uitzet.' }]
  },
  'm-reset1': {
    snap: `<p>De cellen van een volwassene zitten vol merken. Die horen bij het leven van die cellen. Een kind moet schoon kunnen beginnen. Daarom wordt er gewist.</p>
<p>De eerste keer gebeurt dat in de cellen waaruit later eicellen of zaadcellen ontstaan.</p>
<ol><li>Het embryo zet al vroeg een groepje cellen apart: de voorlopers van de geslachtscellen.</li>
<li>In die cellen verdwijnen bijna alle methylgroepen van het DNA.</li>
<li>Daarna komt er een nieuw patroon. Bij een man is dat het patroon van een zaadcel, bij een vrouw dat van een eicel.</li></ol>
<p>Het nieuwe patroon hangt dus af van het geslacht van degene die de geslachtscel maakt.</p>`,
    meer: `<p>Het tijdstip is opvallend vroeg. Het wissen gebeurt als het embryo nog maar een paar weken oud is.</p>
<p>Denk dat door voor een vrouw. Haar voorlopers van eicellen zijn gewist toen zij zelf nog een embryo was, in de baarmoeder van háár moeder. In een zwangere vrouw die een dochter draagt, zitten dus al de cellen waaruit later de kleinkinderen kunnen ontstaan.</p>
<p>Het nieuwe patroon komt niet bij beide geslachten op hetzelfde moment.</p>
<ul><li>Bij een man wordt het al vóór zijn geboorte gezet. Vanaf de puberteit delen die cellen steeds verder tot zaadcellen. Het patroon wordt daarbij meegekopieerd.</li>
<li>Bij een vrouw komt het veel later: pas als een eicel uitgroeit, in de weken voor de eisprong.</li></ul>`
  },
  'm-bevruchting': {
    snap: `<p>De zaadcel en de eicel hebben elk een eigen patroon van merken. Dat patroon hoort bij een geslachtscel. Een embryo heeft er niets aan. Het moet alle celtypen nog kunnen maken.</p>
<p>Daarom wordt er kort na de bevruchting opnieuw gewist. Dat gaat niet voor beide helften gelijk.</p>
<div class="tabelvak"><table><thead><tr><th>DNA van</th><th>hoe</th><th>tempo</th></tr></thead><tbody>
<tr><td>de vader</td><td>enzymen halen de merken weg</td><td>binnen uren</td></tr>
<tr><td>de moeder</td><td>merken worden bij elke deling niet meegekopieerd</td><td>over een paar dagen</td></tr></tbody></table></div>
<p>Daarna begint het embryo opnieuw met merken zetten, celtype voor celtype.</p>`,
    meer: `<p>Deze reset verklaart waarom klonen zo moeilijk is.</p>
<p>Bij klonen zet men de kern van een lichaamscel in een eicel zonder kern. Die kern zit vol merken van, zeg, een huidcel. De eicel moet ze allemaal wissen. Ze is daarvoor toegerust, maar niet voor zó veel merken, en ze heeft er maar een paar uur voor.</p>
<p>Vaak lukt het wissen maar half. Het embryo sterft dan vroeg of groeit niet goed. Voor het schaap Dolly waren 277 pogingen nodig.</p>
<p>Het DNA in zo’n kern is in orde. Het zijn de merken die het laten mislukken.</p>`,
    voorkennis: [{ stap: 'm-omkeerbaar', tekst: 'Stap: Merken zijn omkeerbaar', waarom: 'Daar staan de twee manieren waarop een cel methylgroepen kwijtraakt.' }]
  },
  'm-inprenting': {
    snap: `<p>Bij de tweede reset blijven een paar merken staan. Het embryo slaat ze over bij het wissen.</p>
<p>Zo’n merk is in de eicel of de zaadcel gezet. Het werkt daardoor als een etiket: <i>dit allel komt van moeder</i> of <i>dit allel komt van vader</i>.</p>
<ul><li><b>Inprenting</b> zegt iets over de herkomst van een allel.</li>
<li>Het zegt niets over de basenvolgorde. Die kan bij beide allelen precies gelijk zijn.</li></ul>
<p>Voor de meeste genen maakt het niet uit van welke ouder een allel komt. Voor deze kleine groep wel.</p>`,
    meer: `<p>Waarom bestaat inprenting? Daar is een verklaring voor die veel onderzoekers aannemelijk vinden. Bewezen is ze niet.</p>
<p>Veel ingeprente genen hebben te maken met de groei van het embryo en de placenta.</p>
<ul><li>Genen die de groei <b>aanjagen</b>, werken vaak alleen op het allel van de vader.</li>
<li>Genen die de groei <b>afremmen</b>, werken vaak alleen op het allel van de moeder.</li></ul>
<p>De gedachte is: voor de genen van de vader is een groot, sterk kind gunstig. De moeder moet haar voorraden verdelen over deze zwangerschap en latere. Voor haar genen is een kind dat niet te veel vraagt gunstiger.</p>
<p>Inprenting komt alleen voor bij zoogdieren en bij bloemplanten: groepen waar de moeder het embryo voedt.</p>`
  },
  'm-eenallel': {
    snap: `<p>Normaal heb je van elk gen twee werkende allelen: één van je vader en één van je moeder. Bij een ingeprent gen is dat anders.</p>
<p>Neem een gen waarbij het merk op het allel van de vader zit. Dat allel staat uit.</p>
<div class="tabelvak"><table><thead><tr><th>allel</th><th>merk</th><th>werkt het?</th></tr></thead><tbody>
<tr><td>van vader</td><td>ja</td><td>nee</td></tr>
<tr><td>van moeder</td><td>nee</td><td>ja</td></tr></tbody></table></div>
<p>Het kind maakt dit eiwit dus alleen met het allel van moeder.</p>
<p>Voor zo’n gen gelden de gewone regels van dominant en recessief niet. Het gaat er niet om welk allel sterker is. Het gaat erom van wie je het hebt gekregen.</p>`,
    meer: `<p>Twee erfelijke aandoeningen laten zien wat dit betekent. Bij beide ontbreekt precies hetzelfde stuk van chromosoom 15.</p>
<div class="tabelvak"><table><thead><tr><th>het stuk ontbreekt op chromosoom 15 van</th><th>aandoening</th></tr></thead><tbody>
<tr><td>de vader</td><td>syndroom van Prader-Willi</td></tr>
<tr><td>de moeder</td><td>syndroom van Angelman</td></tr></tbody></table></div>
<p>De twee aandoeningen lijken niet op elkaar. In dat stuk liggen namelijk genen met een merk van de vader én genen met een merk van de moeder. Welke groep geen werkend allel overhoudt, hangt af van de ouder van wie het beschadigde chromosoom komt.</p>
<p>Dezelfde verandering in het DNA geeft zo twee verschillende ziektebeelden.</p>`,
    voorkennis: [{ stap: 'm-inprenting', tekst: 'Stap: Niet alles gewist', waarom: 'Daar staat wat genomische inprenting is.' }]
  },
  'm-generaties': {
    snap: `<p>Volg één allel door drie generaties. De regel voor dit gen is: het allel dat je van je moeder krijgt, staat uit.</p>
<ol><li><b>Oma</b> geeft het allel door aan haar zoon. In haar eicel krijgt het een vrouwelijk merk.</li>
<li>Bij de <b>zoon</b> komt het allel van zijn moeder. Het staat uit.</li>
<li>De zoon maakt zaadcellen. Daarin wordt het oude merk gewist. Er komt een mannelijk merk voor in de plaats.</li>
<li>Zijn <b>kind</b> krijgt het allel van de vader. Nu staat het aan.</li></ol>
<p>Het is steeds hetzelfde allel, met dezelfde basen. Of het werkt, hangt af van de laatste ouder die het doorgaf.</p>
<p>Speel het na bij <i>Vrij proberen</i> en wissel het geslacht van de ouder.</p>`,
    meer: `<p>Voor een stamboom heeft dit een vreemd gevolg. Een kapot allel van een ingeprent gen kan generaties lang onopgemerkt blijven en dan ineens een aandoening geven.</p>
<p>Zolang het kapotte allel wordt doorgegeven door de ouder bij wie het merk <i>uit</i> betekent, merkt niemand iets. Het allel stond toch al uit. Wordt het daarna doorgegeven door een ouder van het andere geslacht, dan zou het bij het kind aan moeten staan. Dan pas blijkt dat het niet werkt.</p>
<p>Zo’n aandoening lijkt in een stamboom generaties over te slaan. Ze volgt de regels van Mendel niet. Een arts die dat patroon ziet, denkt daarom aan een ingeprent gen.</p>`,
    voorkennis: [{ stap: 'm-reset1', tekst: 'Stap: Eerste reset', waarom: 'Daar staat hoe de merken in de geslachtscellen worden gewist en opnieuw gezet.' }]
  },

  vervolg: [
    { naar: '../dna-veranderen/index.html', tekst: 'DNA veranderen en veredelen', waarom: 'Daar zie je hoe onderzoekers zelf een gen uitschakelen of aanpassen.' },
    { naar: '../eiwitten-in-de-cel/index.html', tekst: 'Eiwitten in de cel', waarom: 'Daar gaat de regeling verder: wat gebeurt er met een eiwit nadat het is gemaakt?' },
    { naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je de signalen die in doelwitcellen genen aan- en uitzetten.' }
  ]
};
