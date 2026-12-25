/* Fotosynthese van dichtbij — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
export const HULP = {
  /* ---------- De chloroplast ---------- */
  'c-vergelijking': {
    snap: `<p>De vergelijking lijkt lastig door de 12 H₂O links en de 6 H₂O rechts. Lees haar eerst in woorden:</p>
<p class="uh-som">koolstofdioxide + water → glucose + zuurstof (met energie uit licht)</p>
<p>Tel daarna de atomen in de netto vergelijking: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.</p>
<ul><li>C: links 6, rechts 6.</li>
<li>H: links 12, rechts 12.</li>
<li>O: links 12 + 6 = 18, rechts 6 + 12 = 18.</li></ul>
<p>Waarom dan toch 12 H₂O? De plant gebruikt echt twaalf watermoleculen. Onderweg maakt hij er zes nieuwe. Dat zijn andere moleculen dan de moleculen die erin gingen. In de volgende onderwerpen zie je waar dat gebeurt.</p>`,
    meer: `<p>Glucose bevat meer chemische energie dan CO₂ en water samen. Dat verschil komt uit het licht: ongeveer 2800 kJ per mol glucose.</p>
<p>Bij de verbranding van glucose in een cel loopt de reactie de andere kant op. Dan komt dezelfde hoeveelheid energie weer vrij. Fotosynthese en dissimilatie zijn elkaars spiegelbeeld.</p>
<p>Scheikundig is fotosynthese een redoxreactie. Koolstof krijgt er elektronen bij: CO₂ wordt gereduceerd tot een suiker. Die elektronen komen van water. Het licht levert de energie om ze over te dragen, want uit zichzelf staat water zijn elektronen niet af.</p>`,
    voorkennis: [{ naar: '../fotosynthese/fotosyntheselab.html', tekst: 'Fotosynthese', waarom: 'Daar oefen je eerst met wat een blad opneemt en afgeeft, zonder de details in de chloroplast.' }]
  },
  'c-blad': {
    snap: `<p>Een blad is van boven naar beneden opgebouwd uit lagen.</p>
<div class="tabelvak"><table><thead><tr><th>laag</th><th>zo herken je hem</th></tr></thead><tbody>
<tr><td>bovenste opperhuid</td><td>platte, doorzichtige cellen</td></tr>
<tr><td>palissade­parenchym</td><td>lange cellen die rechtop staan, dicht tegen elkaar</td></tr>
<tr><td>spons­parenchym</td><td>losse, ronde cellen met lucht ertussen</td></tr>
<tr><td>onderste opperhuid</td><td>platte cellen met huidmondjes</td></tr></tbody></table></div>
<p>Een palissade is een hek van palen die naast elkaar staan. Zo ziet deze laag eruit: rijen smalle cellen naast elkaar.</p>
<p>Bedenk zelf: uit welke richting komt het licht, en waarom is deze plek dan handig voor de meeste chloroplasten?</p>`,
    meer: `<p>Een blad past zich aan het licht aan.</p>
<p><b>Zonneblad en schaduwblad.</b> Boven in een beuk zijn de bladeren klein en dik, vaak met twee lagen palissadeparenchym. Onder in de kroon zijn ze groter en dunner, met één laag. Het is dezelfde boom met hetzelfde DNA.</p>
<p><b>Chloroplasten verplaatsen zich.</b> Bij zwak licht liggen ze plat tegen de boven- en onderwand van de cel. Zo vangen ze zo veel mogelijk licht. Bij heel fel licht schuiven ze naar de zijwanden. Dan staan ze in elkaars schaduw. Dat beschermt ze tegen schade door te veel licht.</p>`
  },
  'c-cellen': {
    snap: `<p>Chlorofyl is groen. Waarom zie je het hier dan rood?</p>
<p>Onder deze microscoop valt er blauw licht op het blad. Chlorofyl neemt dat licht op. Een deel van de energie straalt het meteen weer uit, als rood licht. Dat heet <b>fluorescentie</b>.</p>
<p>De rest van de cel doet dat niet en blijft donker. Zo valt het chlorofyl extra goed op.</p>
<p>Elke rode stip is één chloroplast. Kijk naar één cel en tel hoeveel stippen je ziet. Je kijkt dan nog maar naar één laag van de cel: in het echt liggen er ook chloroplasten boven en onder.</p>`,
    meer: `<p>De energie van opgenomen licht kan drie kanten op:</p>
<ol><li>naar de fotosynthese;</li>
<li>weg als warmte;</li>
<li>weg als rood licht (fluorescentie).</li></ol>
<p>Loopt de fotosynthese goed, dan gaat de meeste energie daarheen. Loopt ze slecht, bijvoorbeeld door droogte of kou, dan blijft er energie over. Het blad fluoresceert dan sterker.</p>
<p>Onderzoekers gebruiken dat. Ze meten de fluorescentie van een blad en zien zo of de plant het moeilijk heeft, nog voordat het blad verkleurt. Satellieten meten op dezelfde manier hoe actief de plantengroei op aarde is.</p>`
  },
  'c-binnen': {
    snap: `<p>Vier woorden tegelijk is veel. Denk aan stapels munten in een zak met water.</p>
<div class="tabelvak"><table><thead><tr><th>woord</th><th>wat het is</th></tr></thead><tbody>
<tr><td>thylakoïde</td><td>één plat blaasje (één munt)</td></tr>
<tr><td>granum</td><td>een stapel thylakoïden</td></tr>
<tr><td>lumen</td><td>de holte binnen in een thylakoïde</td></tr>
<tr><td>stroma</td><td>de vloeistof om de stapels heen</td></tr></tbody></table></div>
<p>Er zijn dus twee ruimten met vloeistof: het lumen en het stroma. Het membraan van de thylakoïde ligt ertussen.</p>
<p>Onthoud dat. In het volgende onderwerp zie je dat de plant aan de twee kanten van dat membraan een verschil opbouwt.</p>`,
    meer: `<p>Een chloroplast heeft dingen die je bij een organel niet verwacht.</p>
<ul><li>Hij heeft eigen DNA, in een ring.</li>
<li>Hij heeft eigen ribosomen, kleiner dan die in de rest van de cel.</li>
<li>Hij heeft twee membranen om zich heen.</li>
<li>Hij ontstaat alleen door deling van een andere chloroplast.</li></ul>
<p>Dat lijkt allemaal op een bacterie. De verklaring is de <b>endosymbiosetheorie</b>. Heel lang geleden nam een cel een bacterie op die aan fotosynthese deed. De bacterie werd niet verteerd, maar bleef in de cel leven. Uit die bacterie zijn de chloroplasten ontstaan.</p>`
  },
  'c-echt': { geen: 'Kijkopdracht bij een foto: de stap wijst alleen aan wat je ziet.' },
  'c-kleuren': {
    snap: `<p>Wit licht bestaat uit alle kleuren samen. Een voorwerp heeft de kleur die het <b>niet</b> opneemt.</p>
<p>Een rode trui neemt bijna alle kleuren op, behalve rood. Rood licht kaatst terug en komt in je oog.</p>
<p>Bij een blad gaat het net zo:</p>
<ol><li>Wit zonlicht valt op het blad.</li>
<li>De pigmenten nemen blauw en rood licht op.</li>
<li>Groen licht blijft over. Het kaatst terug of gaat door het blad heen.</li></ol>
<p>Groen is dus de kleur waar een blad het minst mee doet. Dat voelt omgekeerd, maar zo werkt kleur altijd.</p>`,
    meer: `<p>Hoe weet je welk licht een plant echt gebruikt? In 1882 bedacht Engelmann daar een proef voor.</p>
<ol><li>Hij legde een lange draadalg onder de microscoop.</li>
<li>Met een prisma liet hij een spectrum op de alg vallen: aan het ene eind violet, aan het andere eind rood.</li>
<li>Hij deed bacteriën bij de alg die naar zuurstof toe zwemmen.</li></ol>
<p>De bacteriën hoopten zich op twee plekken op: bij het blauwe en bij het rode licht. Daar maakte de alg dus de meeste zuurstof.</p>
<p>Zo’n meting van wat licht <b>doet</b> heet een actiespectrum. Wat een pigment <b>opneemt</b> heet een absorptiespectrum. De twee lijken sterk op elkaar.</p>`
  },

  /* ---------- De lichtreactie ---------- */
  'l-vangen': {
    snap: `<p>Een antennecomplex werkt als een trechter voor licht.</p>
<ol><li>Honderden pigmentmoleculen liggen naast elkaar in het membraan.</li>
<li>Een van die moleculen vangt een beetje licht op.</li>
<li>Het geeft de <b>energie</b> door aan zijn buurman. Die geeft haar weer door.</li>
<li>Zo komt de energie bij één bijzonder chlorofylmolecuul in het midden.</li>
<li>Alleen daar verlaat een elektron zijn molecuul.</li></ol>
<p>Let op het verschil. In de antenne schuift er alleen energie door. Er verhuist nog geen elektron.</p>
<p>Zonder antenne zou dat ene molecuul in het midden maar af en toe geraakt worden. Met de antenne werkt het de hele tijd.</p>`,
    meer: `<p>Waarom loopt de energie naar het midden en niet terug?</p>
<p>De pigmenten aan de rand nemen licht op met een iets kortere golflengte. Dat licht heeft iets meer energie. Hoe dichter bij het midden, hoe minder energie een pigment nodig heeft. Bij elke stap gaat er een klein beetje verloren als warmte. De energie kan daardoor alleen “bergaf”, naar het midden.</p>
<p>Het doorgeven gaat razendsnel en bijna zonder verlies.</p>
<p>Het chlorofyl in het midden heeft een eigen naam. In fotosysteem II heet het P680 en in fotosysteem I P700. Het getal is de golflengte in nanometer die het het best opneemt.</p>`
  },
  'l-water': {
    snap: `<p>Deze stap gaat sneller dan je kunt lezen. In vier kleine stappen:</p>
<ol><li>Licht slaat een elektron weg uit het chlorofyl van fotosysteem II.</li>
<li>Dat chlorofyl mist nu een elektron. Het trekt heel hard aan elektronen in de buurt.</li>
<li>Het haalt een elektron uit een watermolecuul.</li>
<li>Het water valt daardoor uit elkaar. Wat overblijft, zijn H⁺ en zuurstof.</li></ol>
<p>Voor de plant gaat het om de elektronen. Het zuurstof is hier afval: de plant laat het ontsnappen.</p>
<p>Zonder licht gebeurt stap 1 niet. Dan wordt er ook geen water gesplitst.</p>`,
    meer: `<p>Water is een heel stabiel molecuul. Elektronen eruit trekken is moeilijk. Fotosysteem II is het enige enzym in de natuur dat het kan.</p>
<p>Het doet dat met een klein groepje atomen: vier mangaanatomen en één calciumatoom. Dat groepje spaart stap voor stap lading op. Pas als het genoeg heeft opgespaard, splitst het water.</p>
<p>Deze uitvinding veranderde de aarde. De eerste bacteriën met fotosynthese gebruikten geen water, en maakten dus geen zuurstof. Ongeveer 2,4 miljard jaar geleden begonnen cyanobacteriën water te splitsen. Bijna al het zuurstof in de lucht is zo ontstaan.</p>`
  },
  'l-keten': {
    snap: `<p>Denk aan water dat van een berg stroomt en onderweg een waterrad laat draaien.</p>
<ol><li>Het elektron begint met veel energie. Die kreeg het van het licht.</li>
<li>Het gaat van de ene drager naar de volgende. Bij elke stap raakt het een beetje energie kwijt.</li>
<li>Het cytochroom gebruikt die energie. Het duwt er H⁺ mee door het membraan, van het stroma naar het lumen.</li></ol>
<p>Het elektron is dus het stromende water. Het cytochroom is het waterrad. Het werk dat het rad doet, is H⁺ verplaatsen.</p>
<p>Daardoor komt er in het lumen steeds meer H⁺ bij. Dat verschil gebruikt de plant even verderop.</p>`,
    meer: `<p>Hoe pompt zo’n keten nu echt? De sleutel is <b>plastochinon</b>, een kleine drager die los door het membraan beweegt.</p>
<ol><li>Aan de kant van het stroma neemt plastochinon elektronen op. Het neemt daar ook H⁺ op.</li>
<li>Het schuift door het membraan naar het cytochroom.</li>
<li>Daar geeft het de elektronen af aan het cytochroom. De H⁺ laat het los aan de kant van het lumen.</li></ol>
<p>De H⁺ lift dus mee met de elektronen, van de ene kant van het membraan naar de andere.</p>
<p>Na het cytochroom neemt <b>plastocyanine</b> de elektronen over. Dat is een klein eiwit met een koperatoom. Het zwemt door het lumen naar fotosysteem I.</p>`
  },
  'l-fs1': {
    snap: `<p>Wat is NADPH eigenlijk? Zie het als een taxi voor elektronen.</p>
<div class="tabelvak"><table><thead><tr><th>vorm</th><th>toestand</th></tr></thead><tbody>
<tr><td>NADP⁺</td><td>lege taxi</td></tr>
<tr><td>NADPH</td><td>volle taxi: elektronen en een H⁺ aan boord</td></tr></tbody></table></div>
<p>De volle taxi rijdt het stroma in. Daar levert hij zijn elektronen af bij de calvincyclus. Leeg komt hij terug.</p>
<p>Verwar NADPH niet met ATP. ATP levert alleen energie. NADPH levert elektronen, met de energie die daarbij hoort.</p>
<p>In het beeld zie je dat het elektron in fotosysteem I weer omhoog gaat. Pas daarna stapt het in.</p>`,
    meer: `<p>Zet de energie van het elektron uit tegen de weg die het aflegt. Je krijgt dan een figuur die op een Z op zijn kant lijkt. Daarom heet deze route ook het <b>Z-schema</b>.</p>
<ol><li>In fotosysteem II gaat de energie omhoog.</li>
<li>In de keten van dragers zakt ze schuin omlaag.</li>
<li>In fotosysteem I gaat ze opnieuw omhoog.</li></ol>
<p>Na fotosysteem I komen er nog twee eiwitten. <b>Ferredoxine</b> neemt het elektron over. Het enzym <b>NADP-reductase</b> zet het daarna op NADP⁺. Dat enzym zit aan de kant van het stroma. Het NADPH komt dus meteen op de plek waar het nodig is.</p>`
  },
  'l-atp': {
    snap: `<p>Vergelijk het met een stuwmeer.</p>
<div class="tabelvak"><table><thead><tr><th>stuwmeer</th><th>chloroplast</th></tr></thead><tbody>
<tr><td>het volle meer</td><td>het lumen met veel H⁺</td></tr>
<tr><td>de dam</td><td>het membraan van de thylakoïde</td></tr>
<tr><td>de turbine in de dam</td><td>ATP-synthase</td></tr>
<tr><td>stroom uit de turbine</td><td>ATP</td></tr></tbody></table></div>
<p>H⁺ kan niet zomaar door het membraan. Er is maar één doorgang: ATP-synthase. Stroomt H⁺ daar doorheen, dan gaat het enzym draaien. Met die beweging zet het ADP en fosfaat aan elkaar.</p>
<p>Het licht maakt dus niet zelf ATP. Het licht vult het meer.</p>`,
    meer: `<p>ATP-synthase draait echt. Het is een van de kleinste motoren die we kennen.</p>
<ul><li>In het membraan zit een ring. Elke H⁺ die erdoor gaat, duwt de ring een stukje rond.</li>
<li>Aan de ring zit een as. Die draait mee.</li>
<li>De as steekt in een kop die stilstaat. Door het draaien verandert de kop steeds van vorm. Daarbij worden ADP en fosfaat tegen elkaar gedrukt.</li></ul>
<p>Eén hele omwenteling levert drie ATP. De motor haalt ruim honderd omwentelingen per seconde.</p>
<p>Hetzelfde enzym zit in mitochondriën en in bacteriën. Het idee dat een verschil in H⁺ de vorming van ATP aandrijft, heet chemiosmose.</p>`,
    voorkennis: [{ naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je hetzelfde enzym aan het werk in een mitochondrium.' }]
  },
  'l-cyclisch': {
    snap: `<p>“Cyclisch” betekent: in een rondje. Volg het elektron in het beeld en beantwoord drie vragen.</p>
<ol><li>Komt het elektron langs het cytochroom? Dan wordt er H⁺ gepompt.</li>
<li>Komt het elektron bij NADP⁺ terecht?</li>
<li>Doet fotosysteem II mee? Alleen daar wordt water gesplitst.</li></ol>
<p>Met die drie antwoorden weet je wat deze route wel en niet oplevert.</p>
<p>Het rondje is een soort kortere weg. Het elektron verlaat fotosysteem I, maakt een omweg langs het cytochroom en komt terug bij fotosysteem I. Daar krijgt het opnieuw energie van licht.</p>`,
    meer: `<p>Wanneer kiest een chloroplast voor het rondje? Daar zit geen schakelaar op. Het regelt zichzelf.</p>
<p>Ferredoxine heeft een elektron en moet het kwijt. Is er een lege NADP⁺ in de buurt, dan gaat het elektron daarheen. Is er geen lege NADP⁺, dan geeft ferredoxine het elektron terug aan de keten.</p>
<p>Hoe meer NADPH er dus al klaarligt, hoe vaker elektronen het rondje nemen.</p>
<p>De cyclische route heeft nog een tweede nut. Bij heel fel licht komt er meer energie binnen dan de plant kan gebruiken. Het rondje voert een deel van die energie veilig af. Dat beschermt de fotosystemen tegen schade.</p>`
  },

  /* ---------- De calvincyclus ---------- */
  'k-binden': {
    snap: `<p>Er staan drie moeilijke woorden in deze stap.</p>
<ul><li><b>Assimilatie</b>: van kleine moleculen een grotere, organische stof maken.</li>
<li><b>Koolstofassimilatie</b>: het koolstofatoom uit CO₂ in een organische stof inbouwen.</li>
<li><b>Rubisco</b>: het enzym dat dit doet.</li></ul>
<p>Wat gebeurt er? De plant heeft al een keten van vijf C-atomen klaarliggen. Rubisco zet daar één CO₂ aan vast.</p>
<p class="uh-som">5 C-atomen + 1 C-atoom = 6 C-atomen</p>
<p>Het CO₂ zweeft nu niet meer los rond. Het koolstofatoom zit vast in een grotere stof. In het beeld is dat het oranje bolletje.</p>`,
    meer: `<p>Rubisco is een traag enzym. Het bindt maar een paar moleculen CO₂ per seconde. Veel andere enzymen doen duizenden reacties per seconde.</p>
<p>Een plant lost dat op door er heel veel van te maken. In een blad kan rubisco de helft zijn van al het eiwit dat in water oplost. Het is waarschijnlijk het eiwit waar op aarde het meest van bestaat.</p>
<p>De volledige naam is ribulose-1,5-bisfosfaat-carboxylase/oxygenase. <b>Carboxylase</b> betekent: het bindt CO₂. Het woord <b>oxygenase</b> erachter wijst op iets anders wat het enzym ook kan. Dat komt terug in het onderwerp CO₂ en water.</p>`
  },
  'k-c3': {
    snap: `<p>De stof met zes C-atomen bestaat maar heel even. Hij is zo instabiel dat hij meteen doormidden breekt.</p>
<p class="uh-som">6 C-atomen → 3 C-atomen + 3 C-atomen</p>
<p>Na het binden van één CO₂ heb je dus twee moleculen met elk drie C-atomen. Zo’n molecuul korten we af tot <b>C3</b>.</p>
<p>Kijk in het beeld waar het oranje C-atoom blijft. Het zit in één van de twee helften. De andere helft bestaat alleen uit C-atomen die er al waren.</p>
<p>Deze C3-stof is nog geen suiker. Het is een zuur met weinig energie. De volgende stap maakt er een suiker van.</p>`,
    meer: `<p>De C3-stof heet 3-fosfoglyceraat. Je kunt hem ook tegenkomen bij de dissimilatie, in de glycolyse. Daar ontstaat hij bij de afbraak van glucose.</p>
<p>De volgende stappen van de calvincyclus lijken dan ook op een stukje glycolyse dat achteruit loopt.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>glycolyse</th><th>calvincyclus</th></tr></thead><tbody>
<tr><td>richting</td><td>van suiker naar C3-zuur</td><td>van C3-zuur naar suiker</td></tr>
<tr><td>energie</td><td>komt vrij</td><td>moet erbij</td></tr></tbody></table></div>
<p>Cellen gebruiken vaak dezelfde tussenstoffen voor opbouw en afbraak. Welke kant het op gaat, hangt af van de enzymen en van de energie die beschikbaar is.</p>`,
    voorkennis: [{ naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je de glycolyse, waarin dezelfde C3-stof voorkomt.' }]
  },
  'k-reductie': {
    snap: `<p>In deze stap helpen twee stoffen uit de lichtreactie. Ze hebben elk een eigen taak.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>levert</th><th>wordt daarna</th></tr></thead><tbody>
<tr><td>ATP</td><td>energie</td><td>ADP en fosfaat</td></tr>
<tr><td>NADPH</td><td>elektronen</td><td>NADP⁺</td></tr></tbody></table></div>
<p><b>Reductie</b> betekent: een stof neemt elektronen op. Het C3-zuur krijgt elektronen erbij en wordt zo een suiker. In die suiker zit meer energie dan in het zuur.</p>
<p>ADP, fosfaat en NADP⁺ zijn niet weg. Ze gaan terug naar de thylakoïden. Daar worden ze met licht weer opgeladen. De twee delen van de fotosynthese houden elkaar zo aan het werk.</p>`,
    meer: `<p>De C3-suiker glyceraldehyde-3-fosfaat is het echte eindproduct van de fotosynthese. Glucose is één van de dingen die de plant er daarna van maakt.</p>
<p>Vanuit deze C3-suiker gaat het twee kanten op.</p>
<ul><li><b>In de chloroplast</b> wordt hij omgezet in zetmeel. Dat is een tijdelijke voorraad. Overdag groeien de zetmeelkorrels in een chloroplast. ’s Nachts worden ze weer afgebroken.</li>
<li><b>Buiten de chloroplast</b>, in het grondplasma, wordt hij omgezet in sacharose. In die vorm gaat de suiker naar de rest van de plant.</li></ul>
<p>Hoe die sacharose bij de wortels en de vruchten komt, zie je bij Transport in planten.</p>`
  },
  'k-sluiten': {
    snap: `<p>Deze stap is een boekhouding van C-atomen. Reken het na met kleinere getallen: drie CO₂ in plaats van zes.</p>
<div class="tabelvak"><table><thead><tr><th>moment</th><th>C-atomen</th></tr></thead><tbody>
<tr><td>begin: 3 moleculen met 5 C</td><td>15</td></tr>
<tr><td>erbij: 3 CO₂</td><td>3</td></tr>
<tr><td>samen: 6 moleculen C3</td><td>18</td></tr>
<tr><td>eruit: 1 molecuul C3</td><td>3</td></tr>
<tr><td>blijft: 5 moleculen C3</td><td>15</td></tr></tbody></table></div>
<p>Uit die 15 C-atomen ontstaan weer drie moleculen met vijf C-atomen. De cyclus staat dan precies bij het begin.</p>
<p>Er gaat dus evenveel koolstof uit als er binnenkwam. De rest draait rond. Reken zelf hetzelfde na met de getallen uit de stap.</p>`,
    meer: `<p>Van C3-suikers weer moleculen met vijf C-atomen maken, gaat niet in één stap. De plant schuift stukjes van twee of drie C-atomen van het ene molecuul naar het andere.</p>
<p>Onderweg ontstaan suikers met vier, vijf, zes en zeven C-atomen. Aan het eind kost het nog één ATP om het molecuul klaar te maken voor een nieuwe CO₂.</p>
<p>Die tussenstoffen zijn zelf ook nuttig. Een suiker met vijf C-atomen is de grondstof voor ribose. Ribose zit in RNA, in ATP en in NADPH. De calvincyclus levert dus niet alleen suiker voor energie, maar ook bouwstenen voor andere moleculen.</p>`
  },
  'k-tellen': {
    snap: `<p>Waar komen de getallen in deze stap vandaan? Reken per CO₂.</p>
<ol><li>Eén CO₂ geeft twee moleculen C3.</li>
<li>Elk molecuul C3 heeft bij de reductie één ATP en één NADPH nodig. Dat is samen 2 ATP en 2 NADPH.</li>
<li>Het sluiten van de cyclus kost per CO₂ nog 1 ATP.</li></ol>
<p class="uh-som">per CO₂: 3 ATP en 2 NADPH</p>
<p>Daarmee reken je elk aantal uit. Een voorbeeld: voor 4 CO₂ zijn 4 × 3 = 12 ATP en 4 × 2 = 8 NADPH nodig.</p>
<p>Controleer nu zelf de getallen uit de stap. Zoek ze daarna op in Binas 69C.</p>`,
    meer: `<p>Hoeveel van het zonlicht komt uiteindelijk in de plant terecht? Minder dan je denkt. Bij de meeste gewassen is het één tot twee procent van de energie die op het veld valt.</p>
<p>Onderweg gaat er op veel plekken energie verloren.</p>
<ul><li>Meer dan de helft van het zonlicht heeft een golflengte die de pigmenten niet opnemen.</li>
<li>Een deel kaatst terug of valt naast de bladeren op de grond.</li>
<li>In de lichtreactie en de calvincyclus komt bij elke stap warmte vrij.</li>
<li>De plant verbruikt zelf een deel van de suiker.</li></ul>
<p>Toch is dit genoeg om bijna al het leven op aarde van energie te voorzien.</p>`
  },
  'k-donker': {
    snap: `<p>De calvincyclus heet soms de “donkerreactie”. Die naam zet je op het verkeerde been. De cyclus loopt in een plant alleen als het licht is.</p>
<p>Vergelijk het met een bakker en een meelfabriek.</p>
<ul><li>De meelfabriek is de lichtreactie. Ze werkt alleen met licht en levert ATP en NADPH.</li>
<li>De bakker is de calvincyclus. Hij heeft zelf geen licht nodig, maar wel meel.</li></ul>
<p>Stopt de fabriek, dan bakt de bakker nog heel even door met wat er ligt. Daarna staat hij ook stil.</p>
<p>“Gebruikt zelf geen licht” betekent dus iets anders dan “werkt ook in het donker”.</p>`,
    meer: `<p>Het opraken van ATP en NADPH is niet het hele verhaal. Licht zet de calvincyclus ook op een andere manier aan.</p>
<p>Enkele enzymen van de cyclus werken alleen in het licht. Dat gaat zo:</p>
<ol><li>In het licht geeft fotosysteem I elektronen aan ferredoxine.</li>
<li>Een deel van die elektronen gaat via een klein eiwit naar enzymen van de calvincyclus.</li>
<li>Die enzymen veranderen daardoor van vorm en worden actief.</li></ol>
<p>In het donker gaat die schakelaar weer uit.</p>
<p>Dat is nuttig. ’s Nachts maakt de plant ATP met de dissimilatie. Zou de calvincyclus dan doorlopen, dan verbruikt hij ATP om suiker te maken, terwijl de plant juist suiker afbreekt.</p>`
  },

  /* ---------- Bouwen met glucose ---------- */
  'b-voortgezet': {
    snap: `<p>Assimilatie gaat in twee trappen.</p>
<ol><li><b>Koolstofassimilatie</b>: van CO₂ en water maakt de plant glucose. Dat is de fotosynthese.</li>
<li><b>Voortgezette assimilatie</b>: van glucose maakt de plant al zijn andere organische stoffen.</li></ol>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>waarvoor</th></tr></thead><tbody>
<tr><td>zetmeel</td><td>voorraad</td></tr>
<tr><td>cellulose</td><td>celwanden</td></tr>
<tr><td>vetten</td><td>voorraad in zaden, membranen</td></tr>
<tr><td>eiwitten</td><td>enzymen en bouwstof</td></tr></tbody></table></div>
<p>Dat ombouwen kost energie. Die haalt de plant uit ATP. Het ATP komt hier uit de dissimilatie: de plant verbrandt een deel van zijn glucose om de rest te kunnen ombouwen.</p>`,
    meer: `<p>Zetmeel en cellulose bestaan allebei alleen uit glucose. Toch kun je een aardappel eten en een stuk hout niet. Het verschil zit in de manier waarop de glucosemoleculen aan elkaar zitten.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>zetmeel</th><th>cellulose</th></tr></thead><tbody>
<tr><td>vorm van de keten</td><td>een spiraal</td><td>een rechte draad</td></tr>
<tr><td>ketens onderling</td><td>liggen los</td><td>zitten stevig aan elkaar vast</td></tr>
<tr><td>af te breken door</td><td>enzymen van plant en dier</td><td>bijna alleen bacteriën en schimmels</td></tr></tbody></table></div>
<p>Een spiraal is makkelijk open te maken. Dat past bij een voorraad. Rechte draden die aan elkaar plakken, vormen sterke vezels. Dat past bij een celwand.</p>`
  },
  'b-stikstof': {
    snap: `<p>Glucose bestaat uit C, H en O. In een aminozuur zit ook N. Dat stikstof moet van buiten komen.</p>
<ol><li>De wortels nemen nitraat (NO₃⁻) op uit de bodem.</li>
<li>Enzymen halen de O-atomen eraf. Daarvoor zijn elektronen nodig. Er ontstaat ammonium (NH₄⁺).</li>
<li>De plant koppelt het ammonium aan een koolstofketen die uit glucose is gemaakt. Dat is het eerste aminozuur.</li></ol>
<p>De lucht bestaat voor bijna vier vijfde uit stikstofgas (N₂). Toch kan een plant daar niets mee. De twee N-atomen zitten zo sterk aan elkaar vast dat een plant ze niet los krijgt.</p>`,
    meer: `<p>Sommige bacteriën kunnen N₂ wel losmaken. Zij zetten stikstofgas om in ammonium. Dat heet stikstofbinding.</p>
<p>Planten zoals klaver, bonen en erwten werken met zulke bacteriën samen. De bacteriën wonen in knolletjes aan de wortels. Ze krijgen suiker van de plant en geven stikstofverbindingen terug.</p>
<p>Boeren gebruiken dat al eeuwen. Na een jaar klaver is de grond rijker aan stikstof.</p>
<p>Sinds ongeveer honderd jaar kan de mens het ook. In een fabriek wordt N₂ onder hoge druk omgezet in ammoniak, de grondstof voor kunstmest. Dat proces kost wel veel energie.</p>`,
    voorkennis: [{ naar: '../kringlopen/index.html', tekst: 'Kringlopen en omslagpunten', waarom: 'Daar zie je waar het nitraat in de bodem vandaan komt.' }]
  },
  'b-macro-micro': {
    snap: `<p>Macro en micro zeggen iets over de <b>hoeveelheid</b>. Ze zeggen niets over hoe belangrijk een element is. Zonder een micronutriënt gaat een plant net zo goed dood.</p>
<p>Het verschil komt door wat de plant ermee doet.</p>
<ul><li>Een macronutriënt is een bouwsteen. Het zit in grote moleculen die in elke cel voorkomen.</li>
<li>Een micronutriënt is een hulpje van een enzym. Eén atoom per enzym is genoeg, en het enzym gaat lang mee.</li></ul>
<div class="tabelvak"><table><thead><tr><th>element</th><th>zit in of helpt bij</th></tr></thead><tbody>
<tr><td>N (macro)</td><td>eiwitten en DNA</td></tr>
<tr><td>P (macro)</td><td>DNA, ATP en membranen</td></tr>
<tr><td>K (macro)</td><td>osmose in cellen</td></tr>
<tr><td>Fe (micro)</td><td>dragers van elektronen</td></tr></tbody></table></div>
<p>Een <b>cofactor</b> is een klein deeltje dat een enzym nodig heeft om te werken.</p>`,
    meer: `<p>Hoe weet je welke elementen een plant echt nodig heeft? In de grond zit van alles. Daar kom je er niet achter.</p>
<p>Rond 1860 bedachten plantkundigen een oplossing. Ze lieten planten groeien zonder grond, met de wortels in water. In dat water losten ze precies afgewogen zouten op.</p>
<ol><li>Eerst zochten ze een mengsel waarin de plant goed groeide.</li>
<li>Daarna lieten ze telkens één element weg.</li>
<li>Groeide de plant slecht, dan was dat element onmisbaar.</li></ol>
<p>Voor micronutriënten was dit lastig. Een spoortje in het water of in het glas was al genoeg. Pas met heel zuivere stoffen zijn die elementen gevonden.</p>
<p>Bij Vrij proberen doe je bij <i>Welk element ontbreekt?</i> dezelfde proef.</p>`
  },
  'b-kleurstoffen': {
    snap: `<p>De twee kleurstoffen verschillen op drie punten.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>anthocyaan</th><th>caroteen</th></tr></thead><tbody>
<tr><td>plek in de cel</td><td>in de vacuole</td><td>in chromoplasten</td></tr>
<tr><td>lost op in</td><td>water</td><td>vet</td></tr>
<tr><td>kleur</td><td>rood, paars of blauw</td><td>geel tot oranje</td></tr>
<tr><td>voorbeeld</td><td>rode kool, blauwe bes</td><td>wortel, paprika</td></tr></tbody></table></div>
<p>Een <b>chromoplast</b> is familie van de chloroplast. Het is hetzelfde soort organel, maar zonder chlorofyl en vol met gele en oranje kleurstof.</p>
<p>Zie je een bloem, dan kun je vaak al raden welke kleurstof erin zit. Kijk daarvoor naar de kleur.</p>`,
    meer: `<p>Kleurstoffen maken kost een plant suiker en energie. Wat levert het op?</p>
<ul><li><b>Lokken.</b> Gekleurde bloemen trekken bestuivers aan. Gekleurde vruchten trekken dieren aan die de zaden verspreiden.</li>
<li><b>Beschermen.</b> Jonge blaadjes zijn vaak rood. Het anthocyaan werkt als een zonnescherm, zolang het blad zelf nog weinig chlorofyl heeft.</li>
<li><b>Licht vangen.</b> Caroteen in een blad geeft opgevangen energie door aan chlorofyl. Het vangt ook energie weg als er te veel licht is.</li></ul>
<p>Ook voor jou is caroteen nuttig. In je lichaam wordt het gesplitst tot vitamine A. Dat heb je nodig voor de lichtgevoelige stof in je netvlies.</p>`
  },
  'b-longkruid': {
    meer: `<p>Roze en blauw zijn hier dezelfde kleurstof. Hoe dat kan, probeer je zelf uit bij Vrij proberen, bij <i>Kleur een bloem</i>.</p>
<p>Voor de plant is de kleurverandering een signaal aan insecten.</p>
<ol><li>Een jonge bloem is roze. Hij heeft veel nectar en is nog niet bestoven.</li>
<li>Een oudere bloem is blauw. Hij is vaak al bestoven en heeft weinig nectar meer.</li>
<li>Hommels leren dat verschil snel. Ze vliegen vooral naar de roze bloemen.</li></ol>
<p>De plant heeft daar voordeel van: het stuifmeel komt bij bloemen die het nog nodig hebben. De hommel ook: hij verspilt geen tijd aan lege bloemen. De blauwe bloemen blijven wel zitten. Samen met de roze maken ze de plant van ver beter zichtbaar.</p>`
  },

  /* ---------- Productie en beperkende factoren ---------- */
  'p-beperkend': {
    snap: `<p>Denk aan pannenkoeken bakken. Je hebt tien eieren, een liter melk en maar een klein beetje meel. Hoeveel pannenkoeken worden het? Dat bepaalt het meel. Meer eieren kopen helpt niet.</p>
<p>Bij fotosynthese gaat het net zo. Er zijn licht, CO₂ en een goede temperatuur nodig. Wat er het minst is, bepaalt het tempo.</p>
<p>In een grafiek herken je het zo:</p>
<ul><li>Geef je meer licht en <b>stijgt</b> de lijn? Dan was licht de beperkende factor.</li>
<li>Geef je meer licht en blijft de lijn <b>vlak</b>? Dan houdt iets anders de fotosynthese tegen.</li></ul>
<p>Er is altijd maar één factor tegelijk die echt tegenhoudt.</p>`,
    meer: `<p>Niet elke plant heeft bij dezelfde hoeveelheid licht genoeg. Het punt waarop de lijn vlak wordt, heet het <b>verzadigingspunt</b>.</p>
<p>Vergelijk een plant van de schaduw met een plant van de volle zon.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>schaduw</th><th>zon</th></tr></thead><tbody>
<tr><td>lijn wordt vlak bij</td><td>weinig licht</td><td>veel licht</td></tr>
<tr><td>hoogste snelheid</td><td>laag</td><td>hoog</td></tr>
<tr><td>voorbeeld</td><td>varen, klimop</td><td>mais, zonnebloem</td></tr></tbody></table></div>
<p>Een schaduwplant maakt weinig enzymen voor de calvincyclus. Dat is zuinig, maar bij fel licht kan hij de extra energie niet gebruiken. Een zonplant maakt er veel. Dat kost meer, maar levert in de volle zon ook meer op.</p>`
  },
  'p-co2': {
    snap: `<p>In het beeld staan twee lijnen. Lees ze in twee stukken.</p>
<ol><li><b>Links, bij weinig licht.</b> De lijnen lopen over elkaar heen. Extra CO₂ maakt hier niets uit. Er is te weinig licht.</li>
<li><b>Rechts, bij veel licht.</b> De lijnen gaan uit elkaar. De lijn met meer CO₂ ligt hoger.</li></ol>
<p>Rechts is er licht genoeg. Daar bepaalt iets anders het tempo.</p>
<p>Bedenk ook hoe weinig CO₂ er in de lucht zit: ongeveer 0,04 procent. Van elke 2500 moleculen in de lucht is er maar één CO₂. Een blad in de volle zon heeft dat snel opgebruikt.</p>`,
    meer: `<p>In een kas kan de lucht niet zomaar ververst worden. Op een zonnige dag met de ramen dicht gebruiken de planten het CO₂ sneller op dan er bijkomt. Het gehalte kan dan ver onder dat van de buitenlucht zakken.</p>
<p>Een tuinder voegt daarom CO₂ toe, vaak tot twee keer het gehalte van buiten. Waar komt dat vandaan?</p>
<ul><li>Uit de schoongemaakte rookgassen van de eigen verwarming.</li>
<li>Uit de industrie, via een pijpleiding. Het CO₂ van een fabriek wordt dan nog een keer gebruikt.</li></ul>
<p>Steeds meer toevoegen heeft geen zin. Op een bepaald moment houdt weer een andere factor de groei tegen.</p>`
  },
  'p-bruto-netto': {
    snap: `<p>Vergelijk het met een loon.</p>
<ul><li><b>Bruto</b> is alles wat je verdient.</li>
<li>Daar gaan vaste kosten af.</li>
<li><b>Netto</b> is wat je overhoudt.</li></ul>
<p>Voor een plant zijn de vaste kosten zijn eigen dissimilatie. Elke cel heeft energie nodig, dag en nacht. Ook de wortels, die zelf geen glucose maken.</p>
<p>Een voorbeeld met verzonnen getallen. Een plant maakt op een dag 50 gram glucose. Hij verbruikt er zelf 20 gram van.</p>
<p class="uh-som">NPP = BPP − dissimilatie = 50 − 20 = 30 gram</p>
<p>Alleen van die 30 gram kan de plant groeien.</p>`,
    meer: `<p>De netto primaire productie is belangrijk voor een heel ecosysteem. Alleen dat deel is beschikbaar voor de dieren, schimmels en bacteriën die van planten leven.</p>
<p>Een hoge bruto productie betekent niet vanzelf een hoge netto productie.</p>
<ul><li>In een tropisch regenwoud is het altijd warm. De planten maken veel glucose, maar verbruiken zelf ook veel.</li>
<li>Een jong bos groeit snel. Bijna alles is blad, en er is weinig hout dat onderhouden moet worden.</li>
<li>In een oud bos staat heel veel levend hout. Dat verbruikt glucose en maakt zelf niets. De netto productie is er laag.</li></ul>`,
    voorkennis: [{ naar: '../kringlopen/index.html', tekst: 'Kringlopen en omslagpunten', waarom: 'Daar volg je de koolstof verder door een ecosysteem.' }]
  },
  'p-compensatie': {
    snap: `<p>Een plant doet twee dingen tegelijk. In de chloroplasten maakt hij glucose. In de mitochondriën verbruikt hij glucose. Dat laatste stopt nooit.</p>
<p>Vergelijk het met een bankrekening. Er komt geld binnen en er gaat geld uit. Is dat even veel, dan blijft het saldo gelijk.</p>
<p>Let op de valkuil. “Netto nul” betekent niet dat de plant niets doet. Beide processen lopen gewoon door. Ze heffen elkaar alleen precies op.</p>
<p>Zoek het punt in het beeld. Kijk wat er links en rechts van dat punt met de netto productie gebeurt.</p>`,
    meer: `<p>Op het compensatiepunt houdt een plant het vol, maar hij groeit niet. Krijgt hij langere tijd nog minder licht, dan teert hij in op zijn voorraad en gaat hij dood.</p>
<p>Waar het compensatiepunt ligt, verschilt per soort.</p>
<ul><li>Een schaduwplant verbruikt zelf weinig. Hij heeft dus weinig licht nodig om quitte te spelen. Zo kan een varen leven op een donkere bosbodem.</li>
<li>Een zonplant verbruikt veel. Op dezelfde plek komt hij te kort.</li></ul>
<p>Dat merk je thuis. Een kamerplant die bij het raam goed groeit, kan achter in de kamer langzaam doodgaan. Voor jouw ogen is het daar licht genoeg. Voor de plant ligt het onder zijn compensatiepunt.</p>`
  },

  /* ---------- CO₂ en water ---------- */
  'w-huidmondjes': {
    snap: `<p>Waarom gaat er een gat open als twee cellen opzwellen? Je zou verwachten dat ze elkaar dan juist dichtdrukken.</p>
<p>Het ligt aan de celwand van een sluitcel. Die is niet overal even dik.</p>
<ul><li>Aan de kant van de opening is de wand dik en stug.</li>
<li>Aan de buitenkant is de wand dun en rekbaar.</li></ul>
<p>Zwelt de cel op, dan rekt de dunne kant meer uit dan de dikke. De cel wordt krom, als een banaan. Twee kromme cellen tegenover elkaar laten in het midden een opening over.</p>
<p>Probeer het met een lange ballon. Plak aan één kant een strook plakband en blaas hem op. Hij trekt krom, met het plakband aan de binnenkant van de bocht.</p>`,
    meer: `<p>Een sluitcel reageert op meer dan één signaal.</p>
<div class="tabelvak"><table><thead><tr><th>signaal</th><th>gevolg</th></tr></thead><tbody>
<tr><td>blauw licht in de ochtend</td><td>pompen gaan aan, het huidmondje gaat open</td></tr>
<tr><td>weinig CO₂ in het blad</td><td>verder open</td></tr>
<tr><td>het hormoon abscisinezuur</td><td>dicht</td></tr></tbody></table></div>
<p><b>Abscisinezuur</b> is het droogtesignaal van de plant. Wortels in droge grond maken het aan. Het gaat met het water mee omhoog naar de bladeren.</p>
<p>In de sluitcellen gaan daardoor kanalen open waar ionen door naar buiten stromen. De plant sluit zijn huidmondjes dus al voordat de bladeren zelf te weinig water hebben.</p>`
  },
  'w-open-dicht': {
    snap: `<p>Een plant heeft maar één soort opening voor twee dingen. CO₂ moet erin. Waterdamp gaat er vanzelf door naar buiten. Het ene kan niet zonder het andere.</p>
<div class="tabelvak"><table><thead><tr><th>stand</th><th>voordeel</th><th>nadeel</th></tr></thead><tbody>
<tr><td>open</td><td>CO₂ komt binnen</td><td>de plant verliest water</td></tr>
<tr><td>dicht</td><td>de plant houdt water vast</td><td>er komt geen CO₂ binnen</td></tr></tbody></table></div>
<p>Kijk in de foto naar de opening tussen de twee sluitcellen. Door dat ene gaatje gaat alles.</p>
<p>Een plant kan dus niet allebei tegelijk hebben. De rest van dit onderwerp gaat over manieren waarop planten met dat probleem omgaan.</p>`,
    meer: `<p>De ruil is ongelijk. Voor elk molecuul CO₂ dat een blad binnenkrijgt, verliest het honderden moleculen water.</p>
<p>Dat komt door het verschil in concentratie.</p>
<ul><li>In het blad is de lucht bijna verzadigd met waterdamp. Buiten is de lucht veel droger. Dat verschil is groot.</li>
<li>Van CO₂ zit er buiten maar 0,04 procent in de lucht. Het verschil met de lucht in het blad is dus altijd klein.</li></ul>
<p>Hoe groter het verschil, hoe sneller de diffusie.</p>
<p>Verdampen is niet alleen verlies. Het koelt het blad. En het trekt water met opgeloste zouten uit de wortels omhoog. Dat zie je bij Transport in planten.</p>`
  },
  'w-fotorespiratie': {
    snap: `<p>Rubisco is niet kieskeurig genoeg. CO₂ en O₂ zijn allebei kleine moleculen. Ze passen allebei op dezelfde plek in het enzym.</p>
<p>Welke van de twee het wordt, is een kwestie van kans. Het hangt af van hoeveel er van elk in de buurt is.</p>
<div class="tabelvak"><table><thead><tr><th>rubisco bindt</th><th>gevolg</th></tr></thead><tbody>
<tr><td>CO₂</td><td>twee moleculen C3: winst</td></tr>
<tr><td>O₂</td><td>een deel van de koolstof gaat verloren en het herstel kost ATP</td></tr></tbody></table></div>
<p>Fotorespiratie levert de plant dus niets op. Het is een fout die energie kost.</p>
<p>Wanneer is er weinig CO₂ in een blad? Bedenk dat met de vorige stap: wat gebeurt er in het blad als de huidmondjes dicht zijn en het licht blijft schijnen?</p>`,
    meer: `<p>Waarom heeft de evolutie zo’n onhandig enzym niet verbeterd?</p>
<p>Rubisco ontstond meer dan drie miljard jaar geleden. In de lucht zat toen bijna geen O₂ en heel veel CO₂. Het enzym hoefde het verschil niet te maken. Pas later kwam het zuurstof, dat de fotosynthese zelf maakte.</p>
<p>Er lijkt ook een grens te zitten aan wat kan. Vormen van rubisco die CO₂ en O₂ beter uit elkaar houden, werken trager.</p>
<p>Warmte maakt het erger. Bij een hogere temperatuur maakt rubisco vaker de fout. Bovendien lost CO₂ dan slechter op in het vocht van de cel dan O₂.</p>
<p>Onderzoekers proberen gewassen te maken met minder fotorespiratie. Dat zou de opbrengst flink kunnen verhogen.</p>`
  },
  'w-c4': {
    snap: `<p>Een C4-plant doet het vastleggen van CO₂ in twee stappen, op twee plekken.</p>
<ol><li><b>In de buitenste cellen van het blad.</b> Het enzym PEP-carboxylase bindt CO₂ aan een stof met drie C-atomen. Er ontstaat een stof met vier C-atomen. Vandaar de naam C4. Dit enzym bindt geen O₂.</li>
<li><b>In de cellen rond de nerf.</b> De C4-stof gaat daarheen en laat het CO₂ weer los. In deze cellen zit rubisco, en hier draait de calvincyclus.</li></ol>
<p>De eerste stap werkt als een pomp. Ze brengt steeds CO₂ naar de plek waar rubisco zit. Rubisco heeft daar zo veel CO₂ om zich heen dat O₂ weinig kans krijgt.</p>`,
    meer: `<p>Je kunt een C4-plant onder de microscoop herkennen. Rond elke nerf ligt een krans van grote cellen, vol chloroplasten. Daaromheen liggen de gewone bladcellen. Deze bouw heet krans-anatomie.</p>
<p>De wanden van de kranscellen laten weinig gas door. Het CO₂ dat erin wordt gepompt, blijft daardoor binnen.</p>
<p>Maar ongeveer drie procent van de plantensoorten is een C4-plant. Toch zijn ze belangrijk. Mais, suikerriet en gierst horen erbij, en veel grassen van warme graslanden.</p>
<p>De C4-route is in de evolutie tientallen keren los van elkaar ontstaan. Onderzoekers proberen haar nu in te bouwen in rijst, een C3-plant.</p>`
  },
  'w-mais': { geen: 'Kijkopdracht bij een foto: de stap wijst alleen aan wat je ziet.' },
  'w-cam': {
    snap: `<p>Een CAM-plant verdeelt het werk over de nacht en de dag.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>nacht</th><th>dag</th></tr></thead><tbody>
<tr><td>huidmondjes</td><td>open</td><td>dicht</td></tr>
<tr><td>CO₂</td><td>komt binnen en wordt bewaard als appelzuur</td><td>komt vrij uit het appelzuur</td></tr>
<tr><td>calvincyclus</td><td>staat stil: er is geen licht</td><td>draait: er is licht</td></tr></tbody></table></div>
<p>’s Nachts is het koeler en is de lucht vochtiger. Met open huidmondjes verliest de plant dan veel minder water dan overdag.</p>
<p>De plant kan het CO₂ ’s nachts niet meteen gebruiken. Voor de calvincyclus is licht nodig. Daarom bewaart hij het.</p>`,
    meer: `<p>CAM is een afkorting van <i>Crassulacean Acid Metabolism</i>. De route is het eerst gevonden bij de vetplantenfamilie.</p>
<p>Ze komt bij veel meer planten voor: cactussen, agaves, de ananas en veel orchideeën die hoog op een boomtak groeien. Zo’n orchidee staat in een regenwoud, maar zijn wortels hangen in de lucht. Voor hem is het daar droog.</p>
<p>Sommige planten kunnen wisselen. Het ijskruid is bij genoeg water een gewone C3-plant. Wordt de grond droog of zout, dan schakelt het over op CAM. De genen voor beide routes zijn er dus. De omstandigheden bepalen welke aan staan.</p>`
  },
  'w-vetplant': { geen: 'Kijkopdracht bij een foto: de stap wijst alleen aan wat je ziet.' },

  vervolg: [
    { naar: '../transport-in-planten/index.html', tekst: 'Transport in planten', waarom: 'Daar zie je hoe water bij het blad komt en hoe de suiker het blad verlaat.' },
    { naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je hoe een cel de energie uit glucose weer vrijmaakt.' },
    { naar: '../kringlopen/index.html', tekst: 'Kringlopen en omslagpunten', waarom: 'Daar volg je de koolstof uit de fotosynthese door een ecosysteem.' }
  ]
};
