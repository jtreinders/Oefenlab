/* DNA veranderen en veredelen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { stukkenAnimatie } from './stukken.js';

/* Animatie bij Hoeveel stukken?: een ring en een rechte streng krijgen dezelfde knippen, één voor één (zie ./stukken.js).
   Eigen aantallen: zes knippen, meer dan in de oefenvragen. */
stukkenAnimatie('stukken-tellen');

export const HULP = {
  /* ---------- Knippen en plakken ---------- */
  'k-schaar': {
    snap: `<p>Een restrictie-enzym is een eiwit dat langs het DNA schuift en zoekt naar één vast <i>woord</i> van vier tot acht basen.</p>
<ul><li>Vindt het enzym dat woord, dan knipt het beide strengen door.</li>
<li>Het knipt bij elk exemplaar van dat woord, en nergens anders.</li></ul>
<p>Elk enzym heeft zijn eigen woord. Daardoor kun je kiezen waar je knipt. Het woord heet de <b>herkenningsplaats</b>.</p>
<p>De naam van een enzym komt van de bacterie waaruit het is gehaald. EcoRI komt uit <i>Escherichia coli</i>. De letter en het cijfer erachter geven aan welke stam het was en het hoeveelste enzym.</p>`,
    meer: `<p>Een bacterie heeft zelf ook DNA met die herkenningsplaatsen erin. Waarom knipt ze haar eigen DNA niet stuk?</p>
<p>Bij elk restrictie-enzym hoort een tweede enzym. Dat zet een methylgroep op een base in elke herkenningsplaats van het eigen DNA. Het restrictie-enzym herkent een plaats met methylgroep niet meer.</p>
<p>DNA van een virus komt zonder methylgroepen binnen. Dat wordt wel geknipt.</p>
<p>De bacterie onderscheidt zo <i>eigen</i> van <i>vreemd</i> zonder de basenvolgorde te hoeven kennen. De ontdekking van deze enzymen leverde in 1978 een Nobelprijs op.</p>`,
    voorkennis: [{ naar: '../dna-kopieren/index.html', tekst: 'DNA kopiëren en lezen', waarom: 'Daar zie je hoe de twee strengen van DNA zijn opgebouwd en wat 5\' en 3\' betekenen.' }]
  },
  'k-palindroom': {
    snap: `<p>Een gewoon palindroom is een woord dat je van achter naar voren hetzelfde leest, zoals <i>lepel</i>. Bij DNA is het net iets anders. Je vergelijkt de twee <b>strengen</b>.</p>
<p>Neem de herkenningsplaats van een ander enzym, BamHI.</p>
<p class="uh-som">5' G G A T C C 3'<br>3' C C T A G G 5'</p>
<p>Lees de bovenste streng van 5' naar 3': GGATCC. Lees nu de onderste streng ook van 5' naar 3'. Dat is van rechts naar links: GGATCC. Dezelfde volgorde.</p>
<p>Zo controleer je het zelf: schrijf de tweede streng eronder en lees die achterstevoren.</p>`,
    meer: `<p>Waarom zijn herkenningsplaatsen palindromen? Dat komt door de bouw van het enzym.</p>
<p>Een restrictie-enzym bestaat uit twee gelijke helften. Ze zitten tegenover elkaar om het DNA, als twee handen om een touw.</p>
<ul><li>Elke helft herkent dezelfde volgorde.</li>
<li>De ene helft leest de bovenste streng, de andere de onderste.</li>
<li>Elke helft knipt zijn eigen streng.</li></ul>
<p>Twee gelijke helften die tegenover elkaar staan, passen alleen op een plek die er van beide kanten hetzelfde uitziet. Dat is precies wat een palindroom is.</p>`
  },
  'k-plak': {
    snap: `<p>Kijk waar EcoRI knipt. Het streepje geeft de knip aan.</p>
<p class="uh-som">5' G | A A T T C 3'<br>3' C T T A A | G 5'</p>
<p>De knippen liggen niet recht tegenover elkaar. Trek je de twee stukken uit elkaar, dan steekt aan elk stuk een eindje van één streng uit: vier losse basen.</p>
<p>Die losse basen hebben geen partner. Komen ze een passend eindje tegen, dan vormen ze basenparen. Daarom heten het <b>plak</b>uiteinden.</p>
<p>Er zijn ook enzymen die recht knippen. Dan steekt er niets uit. Zulke uiteinden heten stomp.</p>`,
    meer: `<p>Ook stompe uiteinden kun je aan elkaar zetten. Er zijn twee verschillen met plakuiteinden.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>plakuiteinden</th><th>stompe uiteinden</th></tr></thead><tbody>
<tr><td>houden elkaar even vast</td><td>ja, met basenparen</td><td>nee</td></tr>
<tr><td>het aan elkaar zetten lukt</td><td>vaak</td><td>zelden</td></tr>
<tr><td>passen op</td><td>alleen het juiste eindje</td><td>elk ander stomp eind</td></tr></tbody></table></div>
<p>Stompe uiteinden zijn dus minder kieskeurig. Dat is soms handig, bijvoorbeeld als er op de juiste plek geen geschikte herkenningsplaats ligt. Het kost wel meer moeite en meer pogingen.</p>`
  },
  'k-passen': {
    snap: `<p>Kijk alleen naar de losse basen. Waar het DNA vandaan komt, maakt niet uit: van een mens, een plant of een bacterie.</p>
<ul><li>EcoRI laat aan elk stuk de losse basen AATT achter.</li>
<li>Tegenover AATT past TTAA. Lees dat van 5' naar 3' en je krijgt weer AATT.</li></ul>
<p>Twee uiteinden van EcoRI passen dus altijd op elkaar.</p>
<p>Een ander enzym, HindIII, laat AGCT achter. Leg AATT tegenover AGCT: de tweede en derde base vormen geen paar. Dat houdt niet.</p>
<p>Knip daarom het gen en het plasmide met hetzelfde enzym. Dan weet je zeker dat de uiteinden passen.</p>`,
    meer: `<p>Soms passen uiteinden van twee verschillende enzymen toch.</p>
<div class="tabelvak"><table><thead><tr><th>enzym</th><th>herkenningsplaats</th><th>losse basen</th></tr></thead><tbody>
<tr><td>BamHI</td><td>G | GATCC</td><td>GATC</td></tr>
<tr><td>BglII</td><td>A | GATCT</td><td>GATC</td></tr></tbody></table></div>
<p>De herkenningsplaatsen verschillen, maar de losse basen zijn gelijk. Een stuk dat is geknipt met BamHI past dus op een stuk dat is geknipt met BglII.</p>
<p>Er is één gevolg. Op de las staat nu GGATCT. Dat is de plaats van geen van beide enzymen meer. Je kunt de las daarna niet opnieuw openknippen.</p>`,
    voorkennis: [{ stap: 'k-plak', tekst: 'Stap: Plakuiteinden', waarom: 'Daar staat hoe de losse basen aan een uiteinde ontstaan.' }]
  },
  'k-ligase': {
    snap: `<p>Het plakken gaat in twee stappen. Ze worden vaak door elkaar gehaald.</p>
<ol><li><b>Vasthouden.</b> De losse basen van twee uiteinden vormen waterstofbruggen. Dat is een zwakke binding, zoals klittenband. De stukken liggen nu op hun plek.</li>
<li><b>Vastzetten.</b> De ruggengraat van elke streng is nog onderbroken. Ligase maakt daar een stevige binding tussen de suiker van het ene nucleotide en het fosfaat van het volgende.</li></ol>
<p>Zonder ligase laten de stukken bij een beetje warmte weer los. Met ligase is het één doorlopend molecuul.</p>
<p><b>Recombinant</b> betekent: opnieuw gecombineerd. Het is DNA uit twee bronnen in één molecuul.</p>`,
    meer: `<p>Ligase is geen uitvinding van het laboratorium. Elke cel heeft het.</p>
<ul><li>Bij het kopiëren van DNA wordt één van de twee nieuwe strengen in losse stukken gemaakt. Ligase zet die stukken aan elkaar.</li>
<li>Bij het herstel van schade sluit ligase het laatste gaatje in de streng.</li></ul>
<p>Onderzoekers gebruiken dus gereedschap dat cellen zelf al hadden: restrictie-enzymen uit bacteriën om te knippen, ligase om te plakken.</p>
<p>In 1973 maakten Stanley Cohen en Herbert Boyer zo het eerste plasmide met een ingebouwd gen dat in een bacterie werkte. Dat geldt als het begin van de genetische modificatie.</p>`
  },
  'k-stukken': {
    snap: `<p>Vergelijk een stokbrood met een fietsband.</p>
<ul><li><b>Stokbrood</b> (rechte streng): elke snede geeft er een stuk bij. Drie sneden geven vier stukken.</li>
<li><b>Fietsband</b> (ring): de eerste knip maakt de ring alleen open. Je houdt één stuk. Pas daarna geeft elke knip er een stuk bij. Drie knippen geven drie stukken.</li></ul>
<p>Kijk hoe dat gaat. De ring en de rechte streng krijgen dezelfde knippen, op dezelfde plekken.</p>
<div data-uh-anim="stukken-tellen"></div>
<p>Tel dus eerst het aantal knipplaatsen. Kijk daarna of het DNA een ring is of recht.</p>
<p>Een plasmide is een ring. Een chromosoom van een mens is recht. Bij twee enzymen tel je de knipplaatsen van beide bij elkaar op.</p>`,
    meer: `<p>Met de lengte van de stukken kun je uitzoeken wáár de knipplaatsen liggen. Zo maak je een kaart van een plasmide.</p>
<p>Een voorbeeld met een plasmide van 5000 basenparen.</p>
<div class="tabelvak"><table><thead><tr><th>geknipt met</th><th>stukken</th><th>conclusie</th></tr></thead><tbody>
<tr><td>enzym A</td><td>5000</td><td>één plaats voor A</td></tr>
<tr><td>enzym B</td><td>5000</td><td>één plaats voor B</td></tr>
<tr><td>A en B samen</td><td>3500 en 1500</td><td>A en B liggen 1500 basenparen uit elkaar</td></tr></tbody></table></div>
<p>De lengtes meet je met gelelektroforese. Korte stukken lopen sneller door de gel dan lange.</p>
<p>Controleer altijd de som: de stukken samen moeten de lengte van het hele plasmide opleveren.</p>`
  },

  /* ---------- Genetische modificatie ---------- */
  'm-vector': {
    snap: `<p>Een bacterie heeft één groot, ringvormig chromosoom. Daarnaast heeft ze vaak een paar kleine losse ringen: plasmiden.</p>
<p>Een plasmide heeft drie eigenschappen die het bruikbaar maken.</p>
<ul><li>Het is klein. Je kunt het uit de bacterie halen en er weer in brengen.</li>
<li>Het kopieert zichzelf, los van het chromosoom.</li>
<li>Het gaat bij een deling mee naar de dochtercellen.</li></ul>
<p>Waarom niet gewoon het losse gen in de bacterie brengen? Een los stuk DNA wordt niet gekopieerd en wordt snel afgebroken. In een plasmide blijft het bestaan.</p>
<p><b>Vector</b> betekent drager. Het plasmide draagt het gen de cel in.</p>`,
    meer: `<p>Een plasmide voor het laboratorium is speciaal ontworpen. Er zitten vaste onderdelen op.</p>
<div class="tabelvak"><table><thead><tr><th>onderdeel</th><th>taak</th></tr></thead><tbody>
<tr><td>startpunt voor kopiëren</td><td>zorgt dat de bacterie het plasmide vermeerdert</td></tr>
<tr><td>markergen</td><td>laat zien welke bacteriën het plasmide hebben</td></tr>
<tr><td>inbouwplaats</td><td>veel knipplaatsen naast elkaar, elk maar één keer</td></tr>
<tr><td>promotor</td><td>zorgt dat de bacterie het ingebouwde gen afleest</td></tr></tbody></table></div>
<p>In de natuur geven bacteriën plasmiden ook aan elkaar door, zelfs tussen soorten. Op plasmiden liggen vaak genen voor resistentie tegen antibiotica. Zo kan resistentie zich snel verspreiden.</p>`
  },
  'm-selecteren': {
    snap: `<p>Het probleem: je mengt plasmiden met miljoenen bacteriën. Maar een klein deel neemt er één op. Aan de buitenkant zie je geen verschil.</p>
<p>De oplossing zit in het plasmide zelf. Naast het gewenste gen ligt een tweede gen: het <b>markergen</b>. Het maakt de bacterie ongevoelig voor één antibioticum.</p>
<ol><li>Smeer alle bacteriën uit op een voedingsbodem met dat antibioticum.</li>
<li>Bacteriën zonder plasmide gaan dood.</li>
<li>Bacteriën met plasmide groeien door.</li></ol>
<p>Je zoekt de goede bacteriën dus niet op. Je laat alleen de goede over.</p>
<p>Vergelijk in het beeld de plaat met en zonder antibioticum.</p>`,
    meer: `<p>Hoe komt een plasmide de bacterie in? DNA is groot en geladen. Het gaat niet vanzelf door een membraan.</p>
<p>Er zijn twee veelgebruikte manieren.</p>
<ul><li><b>Warmteschok.</b> De bacteriën liggen op ijs in een oplossing met calciumionen. Dan gaan ze kort naar 42 °C. In het membraan ontstaan even openingen.</li>
<li><b>Stroomstoot.</b> Een korte, hoge spanning maakt kleine gaatjes in het membraan. Die sluiten daarna vanzelf.</li></ul>
<p>Bij beide methoden overleeft een deel van de bacteriën het niet, en van de rest neemt maar een klein deel een plasmide op. Daarom is de stap met het markergen zo belangrijk.</p>`
  },
  'm-kloneren': {
    snap: `<p><b>Kloneren</b> betekent: genetisch gelijke kopieën maken.</p>
<ol><li>Eén bacterie met het plasmide deelt. Dat geeft twee bacteriën, dan vier, dan acht.</li>
<li>Bij elke deling wordt ook het plasmide gekopieerd.</li>
<li>Na een nacht zijn er miljoenen bacteriën, allemaal met het gen.</li></ol>
<p>Het gen is dus ook miljoenen keren gekopieerd. Daarom zeg je: het gen is gekloneerd.</p>
<p>De bacterie behandelt het nieuwe gen als een eigen gen. Ze schrijft het over en vertaalt het. Dat kan doordat de genetische code bij een bacterie hetzelfde werkt als bij een mens.</p>`,
    meer: `<p>Tot begin jaren tachtig kwam insuline voor mensen met diabetes uit de alvleesklier van slachtvee. Die insuline verschilt op een paar aminozuren van de menselijke. Sommige patiënten reageerden er slecht op. En er was veel slachtafval nodig voor weinig insuline.</p>
<p>In 1982 kwam de eerste insuline uit bacteriën op de markt. Het was het eerste medicijn dat met recombinant DNA was gemaakt.</p>
<p>Nu komen veel eiwitten zo uit bacteriën, gist of gekweekte cellen:</p>
<ul><li>groeihormoon;</li>
<li>stollingsfactoren voor mensen met hemofilie;</li>
<li>het eiwit in het vaccin tegen hepatitis B;</li>
<li>het stremsel voor de meeste kaas.</li></ul>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je hoe een cel van een gen een eiwit maakt.' }]
  },
  'm-coli': {
    snap: `<p>Twintig minuten per deling klinkt niet snel. Reken het uit.</p>
<ul><li>Elke twintig minuten verdubbelt het aantal. Dat is drie keer per uur.</li>
<li>Na één uur: 2 × 2 × 2 = 8 bacteriën.</li>
<li>Na twee uur: 8 × 8 = 64.</li>
<li>Na tien uur zijn er dertig verdubbelingen geweest. Dat geeft ruim een miljard bacteriën uit één cel.</li></ul>
<p>Dit heet exponentiële groei. Het werkt alleen zolang er genoeg voedsel en ruimte is. In een vat regelt men daarom de temperatuur, de toevoer van voedingsstoffen en van zuurstof.</p>`
  },
  'm-agro': {
    snap: `<p>Eerst wat deze bodembacterie in de natuur doet.</p>
<ol><li>Ze dringt een plant binnen via een wondje.</li>
<li>Ze brengt een stuk van haar plasmide in een plantencel.</li>
<li>Dat stuk komt in een chromosoom van de plant terecht.</li>
<li>De genen op dat stuk laten de plantencellen delen tot een gezwel, en voedsel maken voor de bacterie.</li></ol>
<p>De bacterie is dus zelf een genetisch modificeerder.</p>
<p>Onderzoekers gebruiken alleen het transport. Ze halen de genen voor het gezwel uit het stuk en zetten er het gewenste gen voor in de plaats. De bacterie levert het netjes af. De plant wordt er niet meer ziek van.</p>`,
    meer: `<p>Dat een bacterie DNA in een plant bouwt, is ouder dan de landbouw. In het DNA van de zoete aardappel zitten stukken DNA van <i>Agrobacterium</i>. Ze zitten in alle geteelde rassen. Een verre voorouder van de plant is dus ooit op deze manier veranderd, zonder mensen erbij.</p>
<p><i>Agrobacterium</i> werkt niet bij elke plant even goed. Bij granen gaat het moeizaam. Daar gebruikt men ook een andere techniek: heel kleine bolletjes goud met DNA erop worden met hoge snelheid in plantencellen geschoten. In een deel van de cellen komt het DNA in een chromosoom terecht.</p>`,
    voorkennis: [{ stap: 'm-vector', tekst: 'Stap: Het plasmide als vector', waarom: 'Daar staat wat een plasmide is en waarom het een gen kan vervoeren.' }]
  },
  'm-callus': {
    snap: `<p>Een plantencel kan iets wat de meeste dierlijke cellen niet kunnen. Ze kan haar specialisatie loslaten en opnieuw beginnen.</p>
<ol><li>Leg een stukje blad op een voedingsbodem met plantenhormonen.</li>
<li>De cellen gaan delen. Ze verliezen hun vorm en functie. Dat klompje is de callus.</li>
<li>Verander de verhouding van de hormonen.</li>
<li>In de callus ontstaan een stengeltje en wortels.</li>
<li>Het plantje kan de grond in.</li></ol>
<p>Het woord voor dit vermogen is <b>totipotent</b>: tot alles in staat. Uit één cel kan een hele plant groeien, met alle weefsels.</p>`,
    meer: `<p>Twee groepen plantenhormonen sturen de callus. Het gaat om de verhouding tussen die twee.</p>
<div class="tabelvak"><table><thead><tr><th>verhouding</th><th>wat er groeit</th></tr></thead><tbody>
<tr><td>veel auxine, weinig cytokinine</td><td>wortels</td></tr>
<tr><td>weinig auxine, veel cytokinine</td><td>stengels en bladeren</td></tr>
<tr><td>van beide ongeveer evenveel</td><td>de callus blijft een klompje</td></tr></tbody></table></div>
<p>Dat is in de jaren vijftig ontdekt met stukjes tabaksplant.</p>
<p>Weefselkweek wordt ook zonder genetische modificatie veel gebruikt. Orchideeën en aardbeiplanten uit de winkel zijn vaak zo vermeerderd. De planten zijn vrij van virussen en allemaal gelijk.</p>`
  },
  'm-transcis': {
    snap: `<p>De twee woorden zeggen waar het ingebouwde gen vandaan komt. <i>Trans</i> betekent: van de overkant. <i>Cis</i> betekent: van deze kant.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>transgeen</th><th>cisgeen</th></tr></thead><tbody>
<tr><td>het gen komt van</td><td>een andere soort</td><td>dezelfde of een kruisbare soort</td></tr>
<tr><td>kan het ook door kruisen?</td><td>nee</td><td>ja, maar het duurt veel langer</td></tr>
<tr><td>voorbeeld</td><td>maïs met een gen van een bacterie tegen insecten</td><td>appel met een resistentiegen uit een wilde appel</td></tr></tbody></table></div>
<p>De techniek is in beide gevallen dezelfde. Het verschil zit alleen in de herkomst van het gen.</p>`,
    meer: `<p>De planten op de foto maken delen van een antistof. Een plant heeft zelf geen antistoffen. Ze krijgt de genen ervoor en leest ze af als elk ander gen.</p>
<p>Waarom zou je een medicijn in een plant maken?</p>
<ul><li>Planten zijn goedkoop op grote schaal te telen.</li>
<li>Ze kunnen niet besmet raken met virussen die mensen ziek maken.</li>
<li>Anders dan bacteriën kunnen ze een eiwit afwerken met suikergroepen. Voor antistoffen is dat nodig.</li></ul>
<p>Tijdens de uitbraak van ebola in 2014 kregen enkele patiënten een middel met antistoffen die in tabaksplanten waren gemaakt.</p>`
  },

  /* ---------- CRISPR-Cas bij bacteriën ---------- */
  'c-faag': {
    snap: `<p>Een virus is geen cel. Het heeft geen eigen stofwisseling en kan zichzelf niet vermeerderen. Het heeft daarvoor een gastheercel nodig. De gastheer van een bacteriofaag is een bacterie.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>gemaakt van</th><th>taak</th></tr></thead><tbody>
<tr><td>kop</td><td>een mantel van eiwit</td><td>bewaart het DNA</td></tr>
<tr><td>staart</td><td>een holle buis van eiwit</td><td>brengt het DNA naar binnen</td></tr>
<tr><td>poten</td><td>eiwit</td><td>herkennen de juiste bacterie</td></tr></tbody></table></div>
<p>Een faag is ongeveer tien keer zo klein als de bacterie die hij besmet. Met een lichtmicroscoop zie je hem niet.</p>
<p><i>Faag</i> betekent: eter. De naam is ouder dan de eerste foto’s.</p>`,
    meer: `<p>Fagen zijn de talrijkste biologische deeltjes op aarde. In een milliliter zeewater zitten er miljoenen, ongeveer tien keer zo veel als bacteriën.</p>
<p>Ze hebben grote invloed. In de oceaan doden fagen elke dag een flink deel van alle bacteriën. De inhoud van die cellen komt vrij als voedsel voor andere organismen.</p>
<p>Fagen kunnen ook nuttig zijn voor mensen. Elke faag besmet maar een paar soorten bacteriën en laat menselijke cellen met rust. Artsen onderzoeken daarom of fagen kunnen helpen bij infecties met bacteriën waartegen antibiotica niet meer werken.</p>`
  },
  'c-landing': {
    snap: `<p>De tekening laat vier stappen zien.</p>
<ol><li><b>Landen.</b> De faag botst toevallig tegen een bacterie. Hij kan niet zwemmen.</li>
<li><b>Vasthechten.</b> De poten passen op een bepaald eiwit of suiker aan de buitenkant van de bacterie. Past het niet, dan gebeurt er niets.</li>
<li><b>Prikken.</b> De staart trekt samen en duwt een holle naald door de celwand.</li>
<li><b>Inspuiten.</b> Het DNA gaat door de naald naar binnen.</li></ol>
<p>Stap 2 verklaart waarom een faag kieskeurig is. Elke soort faag herkent maar een paar soorten bacteriën.</p>`,
    meer: `<p>Met fagen is in 1952 een beroemde proef gedaan. De vraag was: bestaat erfelijk materiaal uit eiwit of uit DNA?</p>
<p>Alfred Hershey en Martha Chase gaven fagen een radioactief merk. Bij de ene groep zat het merk in het eiwit, bij de andere in het DNA. Ze lieten de fagen bacteriën besmetten en schudden daarna de fagen van de bacteriën af.</p>
<div class="tabelvak"><table><thead><tr><th>gemerkt</th><th>radioactiviteit zat daarna</th></tr></thead><tbody>
<tr><td>eiwit</td><td>buiten de bacteriën</td></tr>
<tr><td>DNA</td><td>in de bacteriën</td></tr></tbody></table></div>
<p>De bacteriën maakten daarna nieuwe fagen. De informatie daarvoor zat dus in wat naar binnen was gegaan.</p>`
  },
  'c-lytisch': {
    snap: `<p>Na het inspuiten neemt de faag de bacterie over. Hij heeft zelf geen ribosomen of enzymen. Hij gebruikt die van de bacterie.</p>
<ol><li>De bacterie leest de genen van de faag af, alsof het haar eigen genen zijn.</li>
<li>Een van de eerste eiwitten breekt het DNA van de bacterie af.</li>
<li>De bacterie kopieert het faag-DNA en maakt koppen, staarten en poten.</li>
<li>De onderdelen zetten zichzelf in elkaar.</li>
<li>Een enzym van de faag breekt de celwand af. De cel barst.</li></ol>
<p>Er komen honderd of meer nieuwe fagen vrij. Dat duurt bij elkaar ongeveer een half uur.</p>
<p><i>Lysis</i> betekent: oplossen. Daar komt de naam vandaan.</p>`,
    meer: `<p>Eén faag levert honderd nieuwe. Die besmetten elk een bacterie in de buurt. Na twee rondes zijn er tienduizend, na drie een miljoen.</p>
<p>Daarmee kun je fagen tellen, ook al zie je ze niet.</p>
<ol><li>Giet een dunne, troebele laag bacteriën op een voedingsbodem.</li>
<li>Voeg een sterk verdunde oplossing met fagen toe.</li>
<li>Waar één faag terechtkomt, sterven na een paar rondes alle bacteriën eromheen.</li>
<li>Er ontstaat een helder rondje in de troebele laag.</li></ol>
<p>Elk rondje is begonnen met één faag. Tel de rondjes en reken terug met de verdunning.</p>`,
    voorkennis: [{ stap: 'c-landing', tekst: 'Stap: DNA naar binnen', waarom: 'Daar staat hoe het DNA van de faag in de bacterie komt.' }]
  },
  'c-lysogeen': {
    snap: `<p>Sommige fagen hebben twee mogelijkheden. Zet ze naast elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>lytische cyclus</th><th>lysogene cyclus</th></tr></thead><tbody>
<tr><td>faag-DNA</td><td>blijft los in de cel</td><td>zit in het chromosoom van de bacterie</td></tr>
<tr><td>genen van de faag</td><td>staan aan</td><td>staan bijna allemaal uit</td></tr>
<tr><td>nieuwe fagen</td><td>meteen</td><td>voorlopig niet</td></tr>
<tr><td>de bacterie</td><td>gaat dood</td><td>merkt er weinig van</td></tr></tbody></table></div>
<p>De lysogene cyclus is geen eindpunt. Krijgt de bacterie het zwaar, bijvoorbeeld door uv-straling, dan knipt het faag-DNA zichzelf los. De lytische cyclus begint alsnog.</p>
<p>De faag verlaat dus een schip dat zinkt.</p>`,
    meer: `<p>Ingebouwd faag-DNA kan de bacterie nieuwe eigenschappen geven. Soms liggen er op dat DNA genen die de bacterie zelf niet had.</p>
<p>Een paar gevaarlijke voorbeelden:</p>
<ul><li>De bacterie van cholera maakt haar gifstof met een gen dat van een faag komt.</li>
<li>Hetzelfde geldt voor de bacterie van difterie.</li>
<li>Een gewone darmbacterie wordt een ziekmakende stam als ze een faag draagt met het gen voor een bepaalde gifstof.</li></ul>
<p>Zonder de faag zijn deze bacteriën veel minder schadelijk. De ziekte komt dus eigenlijk van een virus in een bacterie.</p>`
  },
  'c-archief': {
    snap: `<p>Het CRISPR-gebied is een stuk van het DNA van de bacterie. Het heeft een vast patroon.</p>
<p class="uh-som">repeat – spacer 1 – repeat – spacer 2 – repeat – spacer 3 – repeat</p>
<ul><li>De <b>repeats</b> zijn allemaal gelijk. Het zijn de tussenschotten.</li>
<li>De <b>spacers</b> zijn allemaal verschillend. Elke spacer is een stukje DNA dat ooit uit een binnengedrongen faag is geknipt.</li></ul>
<p>Vergelijk het met een map vol opsporingsfoto’s, met steeds hetzelfde tabblad ertussen.</p>
<p>Een nieuwe spacer komt altijd vooraan. De volgorde laat dus zien welke faag het laatst langskwam.</p>`,
    meer: `<p>CRISPR is in stappen ontdekt, over twintig jaar.</p>
<ul><li><b>1987:</b> Japanse onderzoekers zien bij een darmbacterie een vreemd stuk DNA met herhalingen. Ze weten niet waar het voor dient.</li>
<li><b>2002:</b> de Utrechtse onderzoeker Ruud Jansen bedenkt met de Spanjaard Francisco Mojica de naam CRISPR.</li>
<li><b>2005:</b> Mojica ontdekt dat de spacers overeenkomen met DNA van fagen.</li>
<li><b>2007:</b> een bedrijf dat yoghurtbacteriën kweekt, levert het bewijs. Bacteriën die een aanval van fagen overleven, hebben er een spacer bij. Haal je die spacer weg, dan zijn ze weer vatbaar.</li></ul>
<p>De naam is een afkorting van een Engelse beschrijving van het patroon: gegroepeerde korte herhalingen met vaste tussenruimtes.</p>`
  },
  'c-knippen': {
    snap: `<p>Van archief naar afweer gaat in vier stappen.</p>
<ol><li>De bacterie schrijft het hele CRISPR-gebied over. Er ontstaat één lang RNA.</li>
<li>Dat RNA wordt in stukjes geknipt. Elk stukje bevat de kopie van één spacer: het <b>gids-RNA</b>.</li>
<li>Elk gids-RNA gaat in een Cas9-eiwit zitten.</li>
<li>Cas9 tast binnenkomend DNA af. Waar het gids-RNA basenparen kan vormen, knipt Cas9 beide strengen door.</li></ol>
<p>Geknipt faag-DNA wordt afgebroken. De aanval is gestopt.</p>
<p>Verdeel de taken zo: het <b>RNA</b> is het adres, het <b>eiwit</b> is de schaar.</p>`,
    meer: `<p>Een bacterie heeft dus twee scharen tegen fagen. Vergelijk ze.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>restrictie-enzym</th><th>Cas9</th></tr></thead><tbody>
<tr><td>herkent</td><td>een vast woord van 4 tot 8 basen</td><td>ongeveer 20 basen naar keuze</td></tr>
<tr><td>herkenning door</td><td>het eiwit zelf</td><td>het gids-RNA</td></tr>
<tr><td>werkt tegen</td><td>elk DNA met dat woord</td><td>alleen fagen uit het archief</td></tr>
<tr><td>nieuw doelwit</td><td>een ander enzym nodig</td><td>een ander stukje RNA nodig</td></tr></tbody></table></div>
<p>De laatste regel is waarom onderzoekers zo blij zijn met Cas9. Een nieuw eiwit ontwerpen kost maanden. Een nieuw stukje RNA bestellen kost dagen.</p>`,
    voorkennis: [{ stap: 'c-archief', tekst: 'Stap: Een archief van aanvallers', waarom: 'Daar staat wat spacers zijn en waar ze vandaan komen.' }]
  },

  /* ---------- CRISPR-Cas als techniek ---------- */
  't-gids': {
    snap: `<p>Een bacterie maakt haar gids-RNA van een spacer. Een onderzoeker slaat die stap over. Hij laat het gids-RNA gewoon maken, met de volgorde die hij zelf kiest.</p>
<p>Hij heeft twee dingen nodig.</p>
<ul><li><b>Cas9.</b> Altijd hetzelfde eiwit, voor elk doelwit.</li>
<li><b>Gids-RNA.</b> Ongeveer twintig basen die paren kunnen vormen met één streng van het gen dat hij wil treffen.</li></ul>
<p>Samen gaan ze de cel in. Cas9 zoekt het DNA af tot het gids-RNA past, en knipt daar.</p>
<p>Het werkt in bacteriën, planten, dieren en menselijke cellen. Cas9 zelf weet niets van het doelwit. Alles zit in die twintig basen.</p>`,
    meer: `<p>In 2012 lieten Jennifer Doudna en Emmanuelle Charpentier zien dat je Cas9 in een reageerbuis naar elk stuk DNA kunt sturen. Ze vereenvoudigden het systeem ook. De bacterie gebruikt twee losse stukjes RNA. Zij maakten daar één stuk van. In 2020 kregen ze de Nobelprijs voor scheikunde.</p>
<p>Er bestonden al eerder technieken om DNA op een gekozen plek te knippen. Daarbij moest de onderzoeker voor elk doelwit een nieuw eiwit ontwerpen dat die volgorde herkende. Dat kostte maanden en lukte niet altijd.</p>
<p>Met Cas9 verandert alleen het RNA. Daardoor kon bijna elk laboratorium het binnen een paar jaar gebruiken.</p>`,
    voorkennis: [{ stap: 'c-knippen', tekst: 'Stap: Herkennen en knippen', waarom: 'Daar staat hoe gids-RNA en Cas9 in een bacterie samenwerken.' }]
  },
  't-pam': {
    snap: `<p>De PAM is een heel kort stukje DNA in het <b>doelwit</b>, direct naast de plek waar het gids-RNA moet passen. Voor Cas9 zijn het drie basen: een willekeurige, en dan twee keer G.</p>
<p>Cas9 werkt in een vaste volgorde.</p>
<ol><li>Het zoekt eerst een PAM. Dat gaat snel.</li>
<li>Alleen naast een PAM maakt het de strengen van het DNA los.</li>
<li>Dan pas probeert het gids-RNA paren te vormen.</li>
<li>Past het, dan knipt Cas9.</li></ol>
<p>Er zijn dus twee voorwaarden: een PAM ernaast én een passend gids-RNA. De PAM zelf zit niet in het gids-RNA.</p>
<p>Een voorbeeld: TGG kan een PAM zijn. TGA niet.</p>`,
    meer: `<p>Voor een onderzoeker is de PAM een beperking. Hij kan niet overal knippen. Naast de gekozen plek moet toevallig twee keer G staan.</p>
<p>In de praktijk valt dat mee. Twee G’s achter elkaar komen in DNA heel vaak voor, zeker als je beide strengen meetelt. Er ligt bijna altijd een PAM binnen een paar basen van de plek die je wilt.</p>
<p>Voor de gevallen waarin het niet lukt, zijn er andere enzymen. Bacteriën hebben veel varianten van Cas, elk met een eigen PAM. Een bekende variant heeft een PAM met veel T’s nodig. Zo is er voor bijna elke plek wel een passende schaar.</p>`,
    voorkennis: [{ stap: 't-gids', tekst: 'Stap: Zelf een gids maken', waarom: 'Daar staat hoe gids-RNA Cas9 naar een gen stuurt.' }]
  },
  't-knockout': {
    snap: `<p>Na de knip zijn beide strengen door. Voor een cel is dat gevaarlijk. Ze repareert de breuk zo snel mogelijk, door de twee losse einden weer aan elkaar te zetten.</p>
<p>Dat herstel heeft geen voorbeeld om na te kijken. Vaak gaat het precies goed. Dan staat de oude volgorde er weer.</p>
<p>Maar dan past het gids-RNA ook weer. Cas9 knipt opnieuw. De cel repareert opnieuw. Dat gaat door tot het herstel een keer fout gaat: een paar basen weg, of een paar erbij.</p>
<p>Nu past het gids-RNA niet meer. Het knippen stopt. Het gen houdt een kleine beschadiging, precies op de gekozen plek.</p>
<p>Wat zo’n kleine fout met het eiwit kan doen, weet je uit het lab Van DNA naar eiwit.</p>`,
    meer: `<p>Een cel van een dier of plant heeft van elk gen twee exemplaren: één op elk chromosoom van een paar. Cas9 knipt meestal beide.</p>
<p>De twee breuken worden los van elkaar hersteld. De uitkomst kan per allel verschillen. Soms is één allel uitgeschakeld en het andere nog goed.</p>
<p>Onderzoekers controleren daarom na afloop de basenvolgorde van beide allelen.</p>
<p>Een dier waarin één gen bewust is uitgeschakeld, laat zien waar dat gen voor nodig is. Met Cas9 lukt zoiets in weken. Met oudere technieken duurde het ruim een jaar.</p>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je wat er met een eiwit gebeurt als er basen wegvallen of bijkomen.' }]
  },
  't-aanpassen': {
    snap: `<p>Een cel heeft twee manieren om een dubbele breuk te herstellen.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>einden aan elkaar zetten</th><th>herstellen met een voorbeeld</th></tr></thead><tbody>
<tr><td>voorbeeld nodig</td><td>nee</td><td>ja</td></tr>
<tr><td>nauwkeurig</td><td>vaak niet</td><td>ja</td></tr>
<tr><td>de onderzoeker krijgt</td><td>een uitgeschakeld gen</td><td>een aangepast gen</td></tr></tbody></table></div>
<p>Voor de tweede manier geeft de onderzoeker zelf het voorbeeld mee. Dat stuk DNA heeft drie delen:</p>
<p class="uh-som">gelijk aan links van de knip – de gewenste volgorde – gelijk aan rechts van de knip</p>
<p>De buitenste delen passen op het DNA aan weerszijden van de breuk. De cel gebruikt het stuk als mal en neemt het midden over.</p>`,
    meer: `<p>Herstellen met een voorbeeld lukt maar in een klein deel van de cellen, en bijna alleen in cellen die delen. Onderzoekers zoeken daarom naar manieren zonder dubbele breuk.</p>
<p>Bij één nieuwe techniek knipt Cas9 niet. Er zit een enzym aan vast dat op de gekozen plek één base ombouwt tot een andere.</p>
<p>Soms is aanpassen niet eens nodig. De eerste behandeling met CRISPR die is toegelaten, in 2023, is voor sikkelcelziekte. Het veranderde gen voor hemoglobine wordt daarbij niet hersteld. In stamcellen van het bloed wordt een schakelaar uitgeschakeld die een ander gen uit houdt: het gen voor het hemoglobine dat je vóór je geboorte maakte. Dat hemoglobine neemt het werk over.</p>`,
    voorkennis: [{ stap: 't-knockout', tekst: 'Stap: Uitschakelen', waarom: 'Daar staat wat er gebeurt als de cel de breuk zonder voorbeeld herstelt.' }]
  },
  't-gentherapie': {
    snap: `<p>Bij gentherapie wordt het kapotte gen meestal niet gerepareerd. De cel krijgt er een werkend exemplaar bij. Dat is genoeg als de ziekte komt doordat een eiwit ontbreekt.</p>
<p>Het gen moet in de juiste cellen komen. Daarvoor zijn twee routes.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>in het lichaam</th><th>buiten het lichaam</th></tr></thead><tbody>
<tr><td>hoe</td><td>het virus met het gen wordt ingespoten</td><td>cellen worden afgenomen, behandeld en teruggegeven</td></tr>
<tr><td>voorbeeld</td><td>onder het netvlies, of in het bloed naar de lever</td><td>stamcellen uit het beenmerg</td></tr></tbody></table></div>
<p>Het virus is alleen een verpakking. Zijn eigen genen om zich te vermeerderen zijn eruit gehaald.</p>`,
    meer: `<p>Gentherapie heeft een moeizame start gehad.</p>
<p>Rond 2000 werden kinderen behandeld die door een erfelijke fout geen werkende afweer hadden. De behandeling werkte: ze kregen een afweersysteem. Maar enkele kinderen kregen een paar jaar later leukemie.</p>
<p>De oorzaak was de plek waar het virus het gen had ingebouwd. Dat was toevallig vlak naast een gen dat de celdeling aanjaagt. Dat gen ging daardoor te hard werken.</p>
<p>Sindsdien gebruikt men virussen die hun lading op een veiligere manier afleveren. In 2017 werd de eerste gentherapie voor een erfelijke vorm van blindheid toegelaten.</p>`
  },
  't-grenzen': {
    snap: `<p>De stap noemt drie grenzen. Het zijn drie verschillende soorten problemen.</p>
<div class="tabelvak"><table><thead><tr><th>grens</th><th>soort probleem</th><th>vraag die erbij hoort</th></tr></thead><tbody>
<tr><td>genoeg cellen bereiken</td><td>technisch</td><td>Werkt het?</td></tr>
<tr><td>knippen op een verkeerde plek</td><td>veiligheid</td><td>Kan het kwaad?</td></tr>
<tr><td>verandering in geslachtscellen</td><td>ethisch</td><td>Mag het?</td></tr></tbody></table></div>
<p>Bij de derde grens is het verschil tussen twee soorten cellen belangrijk.</p>
<ul><li>Een verandering in <b>lichaamscellen</b> blijft bij de patiënt.</li>
<li>Een verandering in <b>geslachtscellen</b> of in een heel jong embryo komt in alle cellen van het kind.</li></ul>
<p>Het kind en zijn nakomelingen hebben daar zelf niet voor kunnen kiezen.</p>`,
    meer: `<p>In 2018 maakte de Chinese onderzoeker He Jiankui bekend dat er een tweeling was geboren van wie hij als embryo het DNA had veranderd. Hij had een gen willen uitschakelen dat hiv nodig heeft om een cel binnen te komen.</p>
<p>Wetenschappers over de hele wereld keurden het af. Daar waren meer redenen voor.</p>
<ul><li>Er was geen medische noodzaak. Er bestaan andere manieren om besmetting te voorkomen.</li>
<li>De verandering was niet in alle cellen gelijk.</li>
<li>Niemand weet wat het gevolg is voor de kinderen en hun nakomelingen.</li></ul>
<p>He kreeg in China een gevangenisstraf. In veel landen, ook in Nederland, is het bij wet verboden om een kind te laten ontstaan uit een embryo waarvan het DNA is veranderd.</p>`
  },

  /* ---------- Planten veredelen ---------- */
  'v-kruisen': {
    snap: `<p>Een kweker wil eigenschappen van twee planten in één ras. Bijvoorbeeld: de ene tomaat smaakt goed, de andere kan tegen een ziekte.</p>
<ol><li>Hij kiest de twee ouders.</li>
<li>Hij brengt stuifmeel van de ene plant op de stamper van de andere.</li>
<li>Er ontstaan zaden. Elk zaad heeft een eigen mengsel van allelen van beide ouders.</li>
<li>Hij zaait ze uit en zoekt de planten met beide eigenschappen.</li>
<li>Met die planten kruist hij verder.</li></ol>
<p><b>Geslachtelijk</b> betekent hier: er is een bevruchting. Een zaadcel uit het stuifmeel versmelt met een eicel. De nakomeling is daardoor genetisch nieuw.</p>`,
    meer: `<p>Klassiek veredelen duurt lang. Een nieuw ras van aardappel of appel kost al snel tien tot twintig jaar. Een kruising brengt niet alleen het gewenste gen mee, maar ook duizenden andere allelen. Die moeten er in latere generaties weer uit.</p>
<p>Bij veel groenten verkoopt de kweker zaad van een kruising tussen twee vaste ouderlijnen. Zulke planten heten F1-hybriden.</p>
<ul><li>Elke ouderlijn is door jaren van zelfbestuiving voor bijna alle genen homozygoot.</li>
<li>Alle nakomelingen van de kruising zijn daardoor aan elkaar gelijk.</li>
<li>Ze groeien vaak beter dan beide ouders.</li></ul>
<p>Zaai je zaad van die planten zelf weer uit, dan krijg je allerlei verschillende planten. Een teler koopt daarom elk jaar nieuw zaad.</p>`
  },
  'v-bloem': {
    snap: `<p>Een bloem heeft mannelijke en vrouwelijke delen.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>geslacht</th><th>wat erin zit</th></tr></thead><tbody>
<tr><td>meeldraad</td><td>mannelijk</td><td>stuifmeel, met daarin de zaadcellen</td></tr>
<tr><td>stamper</td><td>vrouwelijk</td><td>onderin de eicellen</td></tr></tbody></table></div>
<p>Houd twee woorden uit elkaar.</p>
<ul><li><b>Bestuiving</b>: stuifmeel komt op de stamper.</li>
<li><b>Bevruchting</b>: een zaadcel versmelt met een eicel.</li></ul>
<p>Daartussen zit nog een stap. Uit de stuifmeelkorrel groeit een buisje door de stamper naar beneden. Daardoor bereikt de zaadcel de eicel.</p>
<p>Een kweker regelt de bestuiving. De bevruchting gaat daarna vanzelf.</p>`,
    meer: `<p>Een wilde roos heeft vijf kroonbladen en veel meeldraden. Een tuinroos heeft tientallen kroonbladen en weinig of geen meeldraden. Zo’n bloem heet <i>gevuld</i>.</p>
<p>Het verschil komt door een verandering in een gen dat de aanleg van de bloem stuurt. Op de plek waar meeldraden horen, groeien kroonbladen.</p>
<p>In de natuur zou zo’n plant het slecht doen. Ze maakt weinig stuifmeel en bestuivers kunnen er moeilijk bij. In een tuin is het juist gewild. Kwekers hebben de eigenschap eeuwenlang uitgekozen en door stekken en enten behouden.</p>
<p>Een gevulde bloem is dus een mutatie die alleen dankzij mensen blijft bestaan.</p>`
  },
  'v-variatie': {
    snap: `<p>Twee ouders, honderden zaden, en geen twee planten gelijk. Dat komt door de meiose.</p>
<p>Een plant heeft van elk chromosoom er twee: één van elke ouder. Bij het maken van een geslachtscel gaat van elk paar er één mee. Welke van de twee, is toeval.</p>
<p>Neem een plant met zeven paren chromosomen.</p>
<p class="uh-som">2 × 2 × 2 × 2 × 2 × 2 × 2 = 128</p>
<p>Deze plant kan dus 128 verschillende geslachtscellen maken, alleen al door de chromosomen anders te verdelen. Crossing-over wisselt bovendien stukken uit binnen een paar. Dan zijn het er nog veel meer.</p>
<p>De andere ouder doet hetzelfde. Elke bevruchting is een nieuwe trekking.</p>`,
    meer: `<p>Soms is er te weinig variatie om uit te kiezen. Dan maken kwekers die zelf.</p>
<p>Ze behandelen zaden met straling of met een stof die mutaties veroorzaakt. Daarna zaaien ze duizenden planten uit en zoeken ze naar een bruikbare verandering. De meeste mutaties zijn nutteloos of schadelijk. Af en toe zit er een goede tussen.</p>
<p>Dit gebeurt sinds de jaren dertig. Er zijn zo duizenden rassen ontstaan, zoals een bekende grapefruit met rood vruchtvlees en veel rassen van gerst.</p>
<p>Het verschil met gericht knippen is groot. Bij straling ontstaan mutaties op willekeurige plekken, en niemand weet vooraf welke.</p>`
  },
  'v-klonen': {
    snap: `<p>Bij ongeslachtelijke voortplanting is er geen bevruchting en geen meiose. Er zijn alleen gewone celdelingen. Het DNA wordt telkens precies gekopieerd.</p>
<div class="tabelvak"><table><thead><tr><th>manier</th><th>wat je doet</th></tr></thead><tbody>
<tr><td>stekken</td><td>een afgesneden scheut laten wortelen</td></tr>
<tr><td>enten</td><td>een scheut vastzetten op de stam met wortels van een andere plant</td></tr>
<tr><td>weefselkweek</td><td>cellen op een voedingsbodem laten uitgroeien</td></tr></tbody></table></div>
<p>Waarom zou een kweker dit willen? Een goed ras is een toevallige, gunstige combinatie van allelen. Bij kruisen wordt die combinatie weer door elkaar gegooid. Bij klonen blijft ze heel.</p>`,
    meer: `<p>Enten heeft nog een voordeel. Je kunt de eigenschappen van twee planten gebruiken zonder ze te kruisen: de wortels van de ene, de vruchten van de andere.</p>
<ul><li><b>Druiven.</b> Rond 1870 vernietigde een luis uit Amerika bijna alle Europese wijngaarden. Het dier tast de wortels aan. Amerikaanse druiven kunnen ertegen. Sindsdien staan Europese druivenrassen op Amerikaanse wortels.</li>
<li><b>Appels.</b> De onderstam bepaalt hoe groot de boom wordt. Dankzij zwak groeiende onderstammen zijn appelbomen in een boomgaard laag genoeg om te plukken.</li></ul>
<p>Alle bomen van één appelras zijn één kloon. Elke Elstar stamt door enten af van één zaailing uit de jaren vijftig.</p>`
  },
  'v-kwetsbaar': {
    snap: `<p>Vergelijk twee velden waarin dezelfde schimmel opduikt. R is het allel dat resistent maakt.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>veld uit zaad van een kruising</th><th>veld met stekken van één plant</th></tr></thead><tbody>
<tr><td>de planten</td><td>verschillen: sommige hebben R, andere niet</td><td>zijn gelijk: allemaal R of allemaal niet</td></tr>
<tr><td>bij een ziekte</td><td>een deel wordt ziek</td><td>niets, of alles</td></tr></tbody></table></div>
<p>Variatie werkt als een verzekering. Je weet niet welke ziekte er komt, maar er is altijd wel een plant die ertegen kan.</p>
<p>Een kloon heeft die verzekering niet. Daar staat tegenover dat elke plant even goed is.</p>
<p>Bekijk het zelf bij <i>Vrij proberen</i>: laat de schimmel los op beide velden.</p>`,
    meer: `<p>Het bekendste voorbeeld is de Ierse hongersnood. Rond 1845 leefde een groot deel van de Ierse bevolking bijna alleen van aardappels. Die waren vrijwel allemaal van één ras, vermeerderd met pootaardappels. Dat is ook klonen.</p>
<p>Toen kwam de aardappelziekte uit Amerika aan. Het ras kon er niet tegen. In een paar weken verrotte de oogst van een heel land. Dat herhaalde zich meerdere jaren.</p>
<p>Ongeveer een miljoen mensen stierven. Nog eens ruim een miljoen verliet het land.</p>
<p>De veroorzaker bestaat nog steeds. Veredelaars zoeken daarom in wilde aardappels naar genen voor resistentie.</p>`,
    voorkennis: [{ stap: 'v-klonen', tekst: 'Stap: Klonen', waarom: 'Daar staat waarom alle planten van een kloon genetisch gelijk zijn.' }]
  },
  'v-schimmel': {
    snap: `<p>Een schimmel bestaat uit dunne draden. Samen vormen ze een netwerk dat door het voedsel groeit. Wat je met het blote oog ziet, is vaak alleen het deel met de sporen.</p>
<p><b>Haploïd</b> betekent: van elk chromosoom één exemplaar. Jouw cellen zijn diploïd: van elk twee.</p>
<p>Dat heeft een gevolg. Bij een diploïd organisme kan een recessief allel verborgen blijven achter een dominant allel. Bij een haploïd organisme kan dat niet. Elk allel komt meteen tot uiting.</p>
<p>Een gunstige mutatie, bijvoorbeeld een die ongevoelig maakt voor een bestrijdingsmiddel, werkt dus direct. Met miljoenen sporen per plant verspreidt ze zich snel. Daarom passen schimmels zich zo vlug aan.</p>`
  },
  'v-grauw': {
    meer: `<p>De grauwe schimmel is niet kieskeurig. Ze tast meer dan duizend soorten planten aan. Je kent haar als het grijze pluis op aardbeien die te lang hebben gelegen.</p>
<p>Ze dringt binnen via wondjes en via verwelkte bloemdelen, vooral als het vochtig is. Telers zorgen daarom voor droge lucht in de kas en halen aangetaste planten snel weg.</p>
<p>Eén toepassing is gewild. Op rijpe druiven maakt de schimmel in droog herfstweer kleine gaatjes in de schil. Er verdampt water uit de druif. Het sap wordt daardoor zoeter. Van zulke druiven maakt men dure, zoete witte wijn.</p>`
  },
  'v-markers': {
    snap: `<p>Het probleem: of een plant resistent is, zie je pas als ze volgroeid is en de ziekte langskomt. Bij duizenden zaailingen kost dat veel tijd en ruimte.</p>
<p>De oplossing: zoek niet naar de eigenschap, maar naar een stukje DNA dat ernaast ligt. Zie het als een vlaggetje naast een schat die je zelf niet kunt zien.</p>
<ol><li>Neem een stukje blad van een jong plantje.</li>
<li>Onderzoek het DNA op het vlaggetje: de marker.</li>
<li>Heeft het plantje de marker, dan heeft het bijna zeker ook het gen.</li>
<li>Kweek alleen die plantjes verder op.</li></ol>
<p>De plant zelf wordt hierbij niet veranderd. Het is een manier van kiezen, niet van modificeren.</p>`,
    meer: `<p>Markers helpen niet alleen bij het vinden van het gewenste gen. Ze helpen ook bij het kwijtraken van de rest.</p>
<p>Na een kruising met een wilde plant heeft een nakomeling veel wild DNA, verspreid over alle chromosomen. Dat geeft vaak slechte eigenschappen: kleine vruchten, een bittere smaak. De kweker kruist daarom steeds terug met zijn eigen ras.</p>
<p>Met een set markers over alle chromosomen kan hij bij elke zaailing zien hoeveel wild DNA er nog in zit. Hij kiest de plantjes met het gewenste gen én zo weinig mogelijk wild DNA.</p>
<p>Zo is hij in minder generaties klaar dan wanneer hij op het oog moet kiezen.</p>`,
    voorkennis: [{ stap: 'v-kruisen', tekst: 'Stap: Kruisen', waarom: 'Daar staat hoe een kweker eigenschappen van twee ouders combineert.' }]
  },

  vervolg: [
    { naar: '../genen-aan-uit/index.html', tekst: 'Genen aan en uit', waarom: 'Daar zie je hoe een cel zelf genen aan- en uitzet, ook met korte stukjes RNA als gids.' },
    { naar: '../afweer/index.html', tekst: 'Afweer', waarom: 'Daar zie je hoe jouw lichaam virussen herkent en onthoudt.' }
  ]
};
