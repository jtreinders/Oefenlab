/* Kringlopen en omslagpunten — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { badAnimatie } from '../badkuip.js';

/* Animatie bij Voorraden en Uit balans: een bad met een kraan en een afvoer, daarna met een extra kraantje (zie ../badkuip.js).
   Eigen getallen in liters en minuten, niet die van het lab of van de oefenvragen. */
badAnimatie('badkuip');

export const HULP = {
  /* ---------- Koolstof ---------- */
  'k-voorraden': {
    snap: `<p>Vergelijk een voorraad met een badkuip. Er loopt water in uit de kraan en er loopt water weg door de afvoer.</p>
<ul><li>Komt er meer in dan er uit gaat, dan stijgt het peil. De voorraad groeit: een <b>sink</b>.</li>
<li>Gaat er meer uit dan er in komt, dan zakt het peil. De voorraad geeft af: een <b>source</b>.</li></ul>
<p>Kijk naar het bad. Eerst komt er evenveel in als er uit gaat. Daarna gaat er een extra kraantje open. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="badkuip"></div>
<p>Dezelfde plek kan wisselen. Een jong bos dat groeit, legt koolstof vast: een sink. Brandt hetzelfde bos af, dan komt die koolstof vrij: een source.</p>
<p>Koolstofatomen verdwijnen nooit. Ze verhuizen alleen van de ene voorraad naar de andere.</p>`,
    meer: `<p>De voorraden verschillen enorm in grootte. In gesteente zit verreweg de meeste koolstof. Daarna volgt de diepe oceaan. De lucht is een van de kleinste voorraden: in de oceaan zit ongeveer veertig keer zoveel.</p>
<p>Dat verklaart waarom de lucht zo gevoelig is. Een hoeveelheid koolstof die voor de oceaan of het gesteente bijna niets voorstelt, is voor de lucht een grote verandering.</p>`
  },
  'k-plant': {
    snap: `<p>Volg één koolstofatoom.</p>
<ol><li>Het zit in een CO₂-molecuul in de lucht.</li>
<li>Het gaat door een huidmondje een blad in.</li>
<li>In een bladgroenkorrel wordt het met water en lichtenergie ingebouwd in <b>glucose</b>.</li>
<li>De plant bouwt met glucose verder: cellulose voor celwanden, zetmeel als opslag, en met stikstof erbij eiwitten.</li></ol>
<p class="uh-som">6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</p>
<p>Een boom haalt zijn koolstof dus uit de lucht, niet uit de grond. Het hout van een boom is voor een groot deel 'vastgelegde lucht'.</p>`,
    voorkennis: [{ naar: '../fotosynthese-vwo/index.html', tekst: 'Fotosynthese van dichtbij', waarom: 'Daar zie je stap voor stap hoe CO₂ in een bladgroenkorrel wordt ingebouwd.' }]
  },
  'k-lucht': {
    snap: `<p>Dissimilatie is het omgekeerde van fotosynthese.</p>
<p class="uh-som">C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energie</p>
<p>Alle organismen doen dit, dag en nacht. Ook planten zelf.</p>
<p>Het koolstofatoom uit de plant kan twee wegen gaan.</p>
<ul><li>Een dier eet de plant en verbrandt de glucose. Het atoom wordt uitgeademd als CO₂.</li>
<li>Het blad valt af. <b>Reducenten</b>, bacteriën en schimmels, breken het af. Ook dan komt het atoom vrij als CO₂.</li></ul>
<p>'Snel' betekent hier: het atoom is binnen jaren tot tientallen jaren weer terug in de lucht.</p>`,
    voorkennis: [{ naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je hoe een cel glucose afbreekt en waar het CO₂ precies vrijkomt.' }]
  },
  'k-zee': {
    snap: `<p>CO₂ lost op in water en reageert ermee.</p>
<p class="uh-som">CO₂ + H₂O ⇄ H⁺ + HCO₃⁻</p>
<p>Dat heeft een goede en een slechte kant.</p>
<ul><li><b>Goed:</b> de zee haalt CO₂ uit de lucht. Zonder de zee zou de lucht nog veel meer CO₂ bevatten.</li>
<li><b>Slecht:</b> bij de reactie ontstaat H⁺. Meer H⁺ betekent een lagere pH.</li></ul>
<p>'Zuurder' betekent niet dat de zee zuur is. Zeewater is licht basisch, met een pH van ongeveer 8,1. Het schuift wel de zure kant op.</p>`,
    meer: `<p>Schelpdieren en koralen bouwen hun skelet van kalk. Daarvoor halen ze carbonaat-ionen uit het water. Het extra H⁺ bindt aan die carbonaat-ionen. Er blijft minder over om kalk mee te bouwen.</p>
<p>De pH van de oceaan is sinds 1750 gedaald van ongeveer 8,2 naar 8,1. Dat lijkt weinig. Maar de pH-schaal is geen gewone schaal: elke hele stap is tien keer zoveel H⁺. Een daling van 0,1 betekent ongeveer 30% meer H⁺.</p>`
  },
  'k-kalk': {
    snap: `<p>Kalk is calciumcarbonaat: CaCO₃. De C in die formule is koolstof die ooit als CO₂ in de lucht zat.</p>
<ol><li>CO₂ lost op in zee en wordt HCO₃⁻.</li>
<li>Een schelpdier of alg bouwt daarmee een schelp of skelet van kalk.</li>
<li>Het organisme sterft. De kalk zinkt naar de bodem.</li>
<li>Laag op laag hoopt zich op en wordt in miljoenen jaren kalksteen.</li></ol>
<div class="tabelvak"><table><thead><tr><th></th><th>snelle kringloop</th><th>langzame kringloop</th></tr></thead><tbody>
<tr><td>processen</td><td>fotosynthese, dissimilatie</td><td>kalk en fossiele brandstof vormen</td></tr>
<tr><td>tijd</td><td>jaren</td><td>miljoenen jaren</td></tr></tbody></table></div>`
  },
  'k-krijt': { geen: 'Kijkopdracht bij een foto. Hoe kalksteen ontstaat, staat in de stap ervoor.' },
  'k-fossiel': {
    snap: `<p>Normaal breken reducenten elke dode plant af. De koolstof gaat dan als CO₂ terug naar de lucht.</p>
<p>Soms lukt dat niet. In een moeras of op de zeebodem is geen zuurstof. De reducenten kunnen hun werk niet afmaken en de resten stapelen zich op.</p>
<ol><li>De resten raken bedolven onder zand en klei.</li>
<li>Druk en warmte nemen toe.</li>
<li>In miljoenen jaren ontstaat <b>steenkool</b> (uit moerasplanten) of <b>aardolie en aardgas</b> (uit plankton in zee).</li></ol>
<p>De koolstof in benzine is dus ooit door fotosynthese uit de lucht gehaald. Fossiele brandstof is zonne-energie van heel lang geleden.</p>`
  },
  'k-verbranden': {
    snap: `<p>Verbranden is chemisch bijna hetzelfde als dissimilatie: een stof met koolstof reageert met zuurstof en er ontstaat CO₂ en water. Alleen gaat het in een vlam, snel en heet.</p>
<p>Het gaat om het verschil in <b>tijd</b>.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>duur</th></tr></thead><tbody>
<tr><td>koolstof vastleggen in aardolie</td><td>miljoenen jaren</td></tr>
<tr><td>dezelfde koolstof weer vrijmaken</td><td>een paar honderd jaar</td></tr></tbody></table></div>
<p>Vergelijk het met hout stoken. De koolstof in hout zat een paar tientallen jaren geleden nog in de lucht. Die hoort bij de snelle kringloop. Bij aardolie komt er koolstof bij die al heel lang niet meer meedeed.</p>`
  },
  'k-balans': {
    snap: `<p>Terug naar de badkuip, nu met de lucht als bad. Bekijk eerst het bad. Lees daarna wat de kranen en de afvoer in het echt zijn.</p>
<div data-uh-anim="badkuip"></div>
<ul><li><b>De kraan en de afvoer</b> zijn de natuurlijke stromen. Die zijn groot: dissimilatie brengt elk jaar veel CO₂ in de lucht en fotosynthese haalt er ongeveer evenveel uit. Het peil blijft gelijk.</li>
<li><b>Het extra kraantje</b> is de mens. Dat kraantje is klein vergeleken met de natuurlijke stromen. Maar er hoort geen extra afvoer bij. Het peil stijgt dus, elk jaar een beetje.</li></ul>
<p>Op één punt klopt het bad niet. In het bad blijft al het extra water staan. De zee en de planten nemen ongeveer de helft van het extra CO₂ op. De andere helft blijft in de lucht.</p>`,
    meer: `<p>Hoe weten onderzoekers dat het extra CO₂ van fossiele brandstof komt en niet uit een natuurlijke bron?</p>
<ul><li>Koolstof uit levende planten bevat een klein beetje van een radioactieve soort koolstof. In fossiele brandstof is die na miljoenen jaren helemaal vervallen. Het CO₂ in de lucht bevat er steeds minder van. Er komt dus 'oude' koolstof bij.</li>
<li>Bij verbranding wordt zuurstof verbruikt. De hoeveelheid O₂ in de lucht daalt precies zoveel als bij de gemeten uitstoot past.</li></ul>`
  },

  /* ---------- Broeikasgassen ---------- */
  'b-effect': {
    snap: `<p>Broeikasgassen werken als een deken. Een deken maakt zelf geen warmte. Hij houdt warmte vast die anders zou ontsnappen.</p>
<ol><li>Zonlicht gaat grotendeels door de lucht heen en verwarmt het aardoppervlak.</li>
<li>De warme aarde zendt zelf straling uit. Dat is geen zichtbaar licht, maar <b>infrarood</b>: warmtestraling.</li>
<li>Broeikasgassen laten zichtbaar licht door, maar nemen infrarood op.</li>
<li>Ze zenden het weer uit, in alle richtingen. Een deel gaat dus terug naar beneden.</li></ol>
<p>Dit natuurlijke broeikaseffect is nodig. Het scheelt ruim dertig graden: gemiddeld +15 °C in plaats van −18 °C.</p>`,
    meer: `<p>Lucht bestaat bijna helemaal uit N₂ en O₂. Waarom zijn dat geen broeikasgassen?</p>
<p>Een molecuul neemt infrarood op als het daardoor op een bepaalde manier kan gaan trillen. Dat lukt bij moleculen van drie of meer atomen, zoals CO₂, H₂O en CH₄. Een molecuul van twee gelijke atomen, zoals N₂ of O₂, kan dat niet.</p>
<p>Daarom hebben gassen waar maar heel weinig van in de lucht zit, toch een groot effect. Waterdamp is het belangrijkste natuurlijke broeikasgas.</p>`
  },
  'b-versterkt': {
    snap: `<p>Houd twee woorden uit elkaar.</p>
<ul><li>Het <b>natuurlijke</b> broeikaseffect is er altijd geweest en maakt de aarde leefbaar.</li>
<li>Het <b>versterkte</b> broeikaseffect is het extra effect door gassen die mensen erbij brengen. De deken wordt dikker.</li></ul>
<div class="tabelvak"><table><thead><tr><th>gas</th><th>belangrijke bronnen door mensen</th></tr></thead><tbody>
<tr><td>CO₂</td><td>verbranden van fossiele brandstof, ontbossing</td></tr>
<tr><td>CH₄</td><td>koeien en andere herkauwers, natte rijstvelden, lekken van aardgas</td></tr>
<tr><td>N₂O</td><td>bodembacteriën op bemest land</td></tr></tbody></table></div>`,
    voorkennis: [{ stap: 'b-effect', tekst: 'Stap: Het broeikaseffect', waarom: 'Daar staat hoe broeikasgassen warmtestraling vasthouden.' }]
  },
  'b-gwp': {
    snap: `<p>GWP is een vergelijkingsgetal. Het zegt hoeveel kilogram CO₂ dezelfde opwarming geeft als 1 kilogram van het andere gas.</p>
<p class="uh-som">3 kg CH₄ × 28 = 84 kg CO₂ met hetzelfde effect</p>
<p>Zo kun je verschillende gassen bij elkaar optellen.</p>
<p>Als methaan zoveel sterker is, waarom gaat het dan meestal over CO₂?</p>
<ul><li>Er komt veel meer CO₂ in de lucht dan methaan.</li>
<li>CO₂ blijft eeuwen in de lucht. Methaan wordt in ongeveer twaalf jaar afgebroken.</li></ul>`,
    meer: `<p>Let op de woorden 'over honderd jaar gerekend'. Methaan werkt vooral in de eerste jaren en is daarna grotendeels weg. Reken je over twintig jaar in plaats van honderd, dan is methaan ongeveer tachtig keer zo sterk als CO₂.</p>
<p>Welke periode je kiest, hangt af van je vraag. Wil je de opwarming in de komende tientallen jaren afremmen, dan helpt minder methaan snel. Voor de lange termijn telt vooral CO₂.</p>`
  },
  'b-ijskern': {
    snap: `<p>Hoe komt oude lucht in ijs?</p>
<ol><li>Op Antarctica en Groenland valt elk jaar sneeuw. Die smelt niet.</li>
<li>Tussen de sneeuwvlokken zit lucht.</li>
<li>Nieuwe lagen persen de oude sneeuw samen tot ijs. De lucht wordt opgesloten in belletjes.</li></ol>
<p>Elk belletje is een monster van de lucht uit de tijd dat de sneeuw viel. Hoe dieper je boort, hoe ouder het ijs.</p>
<p><b>ppm</b> betekent: deeltjes per miljoen. 423 ppm wil zeggen dat van elke miljoen moleculen in de lucht er 423 CO₂ zijn.</p>
<p class="uh-som">stijging: 423 − 280 = 143 ppm, ruim de helft erbij</p>`
  },

  /* ---------- Stikstof ---------- */
  'n-onbruikbaar': {
    snap: `<p>In een N₂-molecuul zitten de twee stikstofatomen heel stevig aan elkaar vast, met een drievoudige binding. Bijna geen organisme kan die binding verbreken.</p>
<p>Een plant kan stikstof alleen opnemen als ion, opgelost in bodemwater:</p>
<ul><li>nitraat: NO₃⁻</li>
<li>ammonium: NH₄⁺</li></ul>
<p>Een plant staat dus midden in de stikstof en kan er niets mee. Vergelijk het met dorst hebben op zee: overal water, maar niet om te drinken.</p>
<p>De stikstofkringloop gaat steeds over dezelfde vraag: in welke <b>vorm</b> zit de stikstof, en wie kan die vorm omzetten?</p>`
  },
  'n-binding': {
    snap: `<p>Dit is een ruil tussen twee soorten.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>geeft</th><th>krijgt</th></tr></thead><tbody>
<tr><td>bacterie</td><td>NH₄⁺, gemaakt uit N₂</td><td>suiker en een plek om te wonen</td></tr>
<tr><td>plant</td><td>suiker uit fotosynthese</td><td>bruikbare stikstof</td></tr></tbody></table></div>
<p>Het losmaken van N₂ kost veel energie. De bacterie haalt die uit de suiker van de plant. Alleen kan hij het niet betalen, samen wel.</p>
<p><b>Mutualisme</b> betekent: twee soorten leven samen en hebben er allebei voordeel van. <b>Nitrogenase</b> is het enzym dat de binding in N₂ verbreekt.</p>`,
    meer: `<p>Nitrogenase gaat kapot als er zuurstof bij komt. Maar de bacterie heeft zuurstof nodig om genoeg ATP te maken. Hoe lost het knolletje dat op?</p>
<p>In het knolletje zit een eiwit dat sterk lijkt op ons hemoglobine. Het bindt zuurstof en geeft het rechtstreeks af aan de bacteriën. Er is zo genoeg aanvoer, terwijl er bijna geen los zuurstof rondzweeft.</p>
<p>Snijd je een werkend knolletje door, dan is het vanbinnen roze. Dat is de kleur van dat eiwit.</p>`
  },
  'n-knolletjes': {
    snap: `<p>Een <b>groenbemester</b> is een gewas dat een boer niet oogst, maar gebruikt om de grond te verbeteren.</p>
<ol><li>De boer zaait klaver.</li>
<li>De bacteriën in de wortelknolletjes binden stikstof uit de lucht. Die komt in de plant terecht.</li>
<li>De boer ploegt de klaver onder.</li>
<li>Reducenten breken de planten af. De stikstof komt vrij in de bodem.</li>
<li>Het volgende gewas, bijvoorbeeld tarwe, kan die stikstof opnemen.</li></ol>
<p>Zo komt er stikstof uit de lucht op de akker, zonder kunstmest.</p>`
  },
  'n-ammonificatie': {
    snap: `<p>In dode planten, dode dieren en mest zit veel stikstof. Maar die zit vast in grote moleculen, vooral eiwitten. Een plant kan geen eiwit opnemen.</p>
<ol><li>Reducenten knippen de eiwitten in aminozuren.</li>
<li>Van elk aminozuur halen ze het deel met de stikstof af. Dat komt vrij als NH₃, ammoniak.</li>
<li>In vochtige grond bindt NH₃ een H⁺ en wordt het NH₄⁺, ammonium.</li></ol>
<p>Je kent dit proces van de geur. Een stal of een mesthoop ruikt naar ammoniak.</p>
<p>De naam zegt wat er gebeurt: ammonificatie is het maken van ammonium.</p>`
  },
  'n-nitrificatie': {
    snap: `<p>Het zijn twee stappen, door twee groepen bacteriën.</p>
<p class="uh-som">NH₄⁺ → NO₂⁻ (nitriet) → NO₃⁻ (nitraat)</p>
<p>De namen: nitr<b>iet</b> heeft twee zuurstofatomen, nitr<b>aat</b> heeft er drie.</p>
<p>In elke stap komt er zuurstof bij de stikstof. Daarom is er O₂ nodig. In natte, dichtgeslagen grond zit geen lucht en stopt het proces.</p>
<p>De bacteriën doen dit niet om de plant te helpen. Bij deze reacties komt energie vrij, en daar leven ze van. Dat de plant het nitraat goed kan opnemen, is voor de plant een gelukkig gevolg.</p>`,
    meer: `<p>Planten gebruiken lichtenergie om van CO₂ glucose te maken. Nitrificerende bacteriën doen iets vergelijkbaars zonder licht. Ze gebruiken de energie uit de reactie van ammonium met zuurstof om CO₂ vast te leggen.</p>
<p>Dat heet <b>chemosynthese</b>. Deze bacteriën zijn dus autotroof, net als planten: ze maken hun eigen organische stoffen uit anorganische stoffen. Alleen is hun energiebron een chemische reactie in plaats van licht.</p>`
  },
  'n-opname': {
    snap: `<p>Nitraat en ammonium zijn opgelost in het water in de bodem. De wortelharen nemen ze op.</p>
<p>In de wortelcel zijn al meer van deze ionen dan in het bodemwater. Ze moeten dus tegen het concentratieverschil in. Dat gaat niet vanzelf: het kost ATP. Dat is <b>actief transport</b>.</p>
<p>Daarna volgt de <b>assimilatie</b>. De plant koppelt de stikstof aan een stuk van een glucosemolecuul. Zo ontstaat een aminozuur. Van aminozuren maakt de plant eiwitten.</p>
<p>Dieren kunnen dit niet. Zij krijgen hun stikstof alleen binnen door planten of andere dieren te eten.</p>`
  },
  'n-denitrificatie': {
    snap: `<p>In natte grond zonder lucht leven bacteriën die nitraat gebruiken in plaats van zuurstof. Ze halen de zuurstofatomen van het nitraat af. Wat overblijft is N₂, en dat ontsnapt naar de lucht.</p>
<p>Twee processen met namen die op elkaar lijken:</p>
<div class="tabelvak"><table><thead><tr><th></th><th>nitrificatie</th><th>denitrificatie</th></tr></thead><tbody>
<tr><td>wat gebeurt er</td><td>nitraat wordt gemaakt</td><td>nitraat wordt afgebroken</td></tr>
<tr><td>zuurstof</td><td>nodig</td><td>juist afwezig</td></tr>
<tr><td>voor de boer</td><td>gunstig</td><td>verlies van stikstof</td></tr></tbody></table></div>
<p><b>De-</b> betekent: weg. Denitrificatie haalt het nitraat weg.</p>`,
    meer: `<p>De omzetting van nitraat naar N₂ gaat in tussenstappen. Een van de tussenproducten is N₂O, lachgas. Een deel daarvan ontsnapt voordat het verder is omgezet.</p>
<p>N₂O is een sterk broeikasgas. Zo hangen de stikstofkringloop en het klimaat samen: hoe meer mest op natte grond, hoe meer N₂O.</p>
<p>In een rioolwaterzuivering is denitrificatie juist gewenst. Daar laten ze bacteriën met opzet zonder zuurstof werken, om nitraat uit het water te halen.</p>`,
    voorkennis: [{ stap: 'n-nitrificatie', tekst: 'Stap: Nitrificatie', waarom: 'Daar staat hoe het nitraat is ontstaan dat hier weer wordt afgebroken.' }]
  },

  /* ---------- Te veel stikstof ---------- */
  't-kunstmest': {
    snap: `<p>Een kunstmestfabriek doet wat de bacteriën in wortelknolletjes doen: N₂ uit de lucht omzetten in een vorm die planten kunnen opnemen.</p>
<p class="uh-som">N₂ + 3 H₂ → 2 NH₃</p>
<p>De binding in N₂ is zo sterk dat dit alleen lukt bij een hoge druk en een hoge temperatuur. Dat kost veel energie, meestal uit aardgas.</p>
<p>Het gevolg is groot. Er komt nu ongeveer twee keer zoveel bruikbare stikstof in omloop als vroeger. Dat geeft veel hogere oogsten. Maar wat de gewassen niet opnemen, komt ergens anders terecht.</p>`,
    meer: `<p>Dit proces is rond 1910 bedacht door de Duitse scheikundigen Fritz Haber en Carl Bosch. Vóór die tijd waren boeren afhankelijk van dierlijke mest, klaver en gedolven meststoffen.</p>
<p>Onderzoekers schatten dat ongeveer de helft van de wereldbevolking nu eet van gewassen die met kunstmest zijn geteeld. Het is daarmee een van de uitvindingen met de grootste gevolgen, zowel voor de voedselvoorziening als voor het milieu.</p>`,
    voorkennis: [{ stap: 'n-binding', tekst: 'Stap: Stikstofbinding', waarom: 'Daar staat hoe bacteriën hetzelfde doen, bij gewone druk en temperatuur.' }]
  },
  't-verlies': {
    snap: `<p>Een plant kan maar een bepaalde hoeveelheid stikstof gebruiken. Geef je meer, dan groeit de opname steeds minder mee. Reken het na met een verzonnen akker.</p>
<div class="tabelvak"><table><thead><tr><th>gegeven (kg per hectare)</th><th>opgenomen</th><th>verlies</th></tr></thead><tbody>
<tr><td>100</td><td>70</td><td>30</td></tr>
<tr><td>200</td><td>120</td><td>80</td></tr>
<tr><td>300</td><td>140</td><td>160</td></tr></tbody></table></div>
<p>Van de eerste 100 kg gaat 30 kg verloren. Van de laatste 100 kg gaat 80 kg verloren.</p>
<p>Het verlies gaat twee kanten op: naar beneden met het water (nitraat) en omhoog naar de lucht (NH₃, N₂ en N₂O).</p>`
  },
  't-uitspoeling': {
    snap: `<p>Het draait om lading. Tegengestelde ladingen trekken elkaar aan, gelijke ladingen stoten elkaar af.</p>
<p>Kleideeltjes en humus in de bodem zijn <b>negatief</b> geladen.</p>
<div class="tabelvak"><table><thead><tr><th>ion</th><th>lading</th><th>in de bodem</th></tr></thead><tbody>
<tr><td>ammonium, NH₄⁺</td><td>positief</td><td>blijft aan de bodemdeeltjes plakken</td></tr>
<tr><td>nitraat, NO₃⁻</td><td>negatief</td><td>wordt afgestoten en blijft los in het water</td></tr></tbody></table></div>
<p>Valt er regen, dan zakt het water naar beneden en neemt het nitraat mee, tot onder de wortels. Daar kan geen plant er meer bij. Het komt in het grondwater en in sloten terecht.</p>`,
    meer: `<p>Grondwater is op veel plekken de bron van ons drinkwater. Voor nitraat in drinkwater geldt in Europa een grens van 50 milligram per liter.</p>
<p>Uitspoeling is het grootst op zandgrond en in de winter. Zand houdt weinig water vast, en in de winter staan er geen gewassen die nitraat opnemen. Daarom mogen boeren in de winter geen mest uitrijden, en zaaien ze na de oogst vaak een gewas dat de overgebleven stikstof opneemt.</p>`
  },
  't-verzuring': {
    snap: `<p>Er zijn twee stoffen, uit twee bronnen.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>komt vooral van</th></tr></thead><tbody>
<tr><td>NH₃ (ammoniak)</td><td>mest van vee</td></tr>
<tr><td>NOₓ (stikstofoxiden)</td><td>verbranding in motoren en fabrieken</td></tr></tbody></table></div>
<p><b>Depositie</b> betekent: neerkomen op de bodem of op planten.</p>
<p>In de bodem ontstaat uit beide stoffen H⁺. Dat heeft twee gevolgen.</p>
<ol><li>H⁺ verdringt voedingsstoffen zoals calcium, kalium en magnesium van de bodemdeeltjes. Die spoelen weg. Planten krijgen een tekort.</li>
<li>Bij een lage pH lost aluminium op. Dat is giftig voor wortels.</li></ol>`,
    meer: `<p>Verzuring werkt door in de hele voedselketen. Een voorbeeld uit onderzoek in Nederlandse bossen op zandgrond.</p>
<p>In een verzuurde bodem zit weinig calcium. Er leven daardoor minder slakken, want die hebben calcium nodig voor hun huisje. Koolmezen eten slakkenhuisjes om kalk binnen te krijgen voor hun eieren. Zonder slakken leggen ze eieren met een dunne schaal, en hun jongen krijgen zwakke botten.</p>`
  },
  't-heide': { geen: 'Kijkopdracht bij een foto. Wat extra stikstof met de heide doet, staat in de stap erna.' },
  't-vergrassing': {
    snap: `<p>Meer voedsel is niet voor elke plant goed nieuws. Het verandert wie er wint.</p>
<ul><li>Op arme grond is stikstof schaars. Hei groeit langzaam en is zuinig. Snelle grassen komen niet op gang. Hei wint.</li>
<li>Komt er extra stikstof, dan kunnen grassen wel snel groeien. Ze worden hoog en nemen het licht weg. Hei verliest.</li></ul>
<p>Met de hei verdwijnen ook de insecten en vogels die erbij horen.</p>
<p>Houd twee woorden uit elkaar. <b>Vermesting</b> is te veel voedingsstoffen. <b>Verzuring</b> is een dalende pH. Stikstof uit de lucht veroorzaakt allebei.</p>`
  },
  't-terug': {
    snap: `<p>Denk weer aan de badkuip. Tientallen jaren liep er stikstof in de bodem. Draai je nu de kraan dicht, dan is het bad nog steeds vol.</p>
<p>Grassen blijven dus winnen, ook als er minder stikstof uit de lucht komt.</p>
<p><b>Plaggen</b> is het afgraven van de bovenste laag van de bodem. Daarin zit de opgehoopte stikstof. Wat overblijft is arme grond, en daarop kan hei het weer winnen van gras.</p>
<p>Er zijn dus twee dingen nodig: de aanvoer verlagen <b>en</b> de voorraad weghalen. Het ene zonder het andere werkt niet lang.</p>`
  },

  /* ---------- Water en plastic ---------- */
  'w-eutro': {
    snap: `<p>De zes stappen achter elkaar.</p>
<ol><li>Nitraat en fosfaat spoelen van het land in het water.</li>
<li>Algen groeien explosief: <b>algenbloei</b>.</li>
<li>Het water wordt troebel. Waterplanten op de bodem krijgen geen licht en sterven.</li>
<li>De algen leven kort. Ze sterven en zinken.</li>
<li>Reducenten breken al dat dode materiaal af. Daarbij gebruiken ze zuurstof.</li>
<li>Het zuurstof raakt op. Vissen en andere dieren sterven.</li></ol>
<p>Een logische vraag: algen maken toch juist zuurstof? Ja, overdag en bovenin. Maar de afbraak van dode algen kost meer zuurstof dan de levende algen maken, vooral 's nachts en bij de bodem.</p>`
  },
  'w-algenbloei': { geen: 'Kijkopdracht bij een foto. De gevolgen staan in de stap ervoor.' },
  'w-dodezone': {
    snap: `<p>In zee gebeurt hetzelfde als in een meer, met één ding erbij: het water ligt in lagen.</p>
<ol><li>Rivierwater is zoet en in de zomer warm. Het is lichter dan zout, koud zeewater en blijft bovenop liggen.</li>
<li>De lagen mengen bijna niet. Zuurstof uit de lucht komt niet bij de bodem.</li>
<li>Dode algen zinken wel naar de bodem.</li>
<li>Reducenten breken ze daar af en gebruiken het zuurstof op.</li></ol>
<p>Vissen kunnen wegzwemmen. Dieren die op de bodem leven, zoals schelpdieren en wormen, kunnen dat niet en sterven.</p>
<p>In de herfst mengen stormen het water weer. Een dode zone komt daarom vaak elk jaar in de zomer terug.</p>`,
    voorkennis: [{ stap: 'w-eutro', tekst: 'Stap: Eutrofiëring', waarom: 'Daar staan de stappen van mest tot zuurstofgebrek.' }]
  },
  'w-mississippi': {
    meer: `<p>Waarom is de dode zone het ene jaar twee keer zo groot als het andere? De hoeveelheid mest op het land verandert niet zo snel.</p>
<p>Het verschil zit vooral in de regen. Na een nat voorjaar voert de rivier veel water af, en met dat water veel nitraat. In een droog jaar blijft meer stikstof op het land achter.</p>
<p>Ook stormen spelen mee. Een orkaan vlak voor de meting mengt de waterlagen. De zone is dan tijdelijk kleiner, zonder dat er minder mest in zee is gekomen.</p>`
  },
  'w-plastic': {
    snap: `<p><b>Persistent</b> betekent: het blijft bestaan.</p>
<p>Reducenten breken natuurlijke stoffen af met enzymen. Voor de meeste soorten plastic bestaan zulke enzymen niet. De moleculen zijn door mensen bedacht en bestaan nog maar kort.</p>
<p>Wat wel gebeurt: zonlicht maakt plastic bros en golven breken het in stukjes. Die stukjes worden steeds kleiner. Maar het blijft plastic.</p>
<div class="tabelvak"><table><thead><tr><th>naam</th><th>grootte</th></tr></thead><tbody>
<tr><td>microplastics</td><td>kleiner dan 5 mm</td></tr>
<tr><td>nanoplastics</td><td>kleiner dan een duizendste millimeter</td></tr></tbody></table></div>
<p>Uiteenvallen is dus iets anders dan afbreken. Bij afbreken ontstaan CO₂ en water. Bij uiteenvallen ontstaat kleiner plastic.</p>`
  },
  'w-micro': { geen: 'Kijkopdracht bij een foto. Wat microplastics zijn, staat in de stap ervoor.' },

  /* ---------- Omslagpunten ---------- */
  'o-veerkracht': {
    snap: `<p>Lees het beeld zo.</p>
<ul><li>De <b>bal</b> is de toestand van het ecosysteem.</li>
<li>Het <b>dal</b> is een stabiele toestand.</li>
<li>Een <b>duw</b> is een verstoring: een droge zomer, een storm, een ziekte.</li></ul>
<p>In een diep dal rolt de bal na een duw vanzelf terug.</p>
<p>Wat 'duwt de bal terug' in een echt meer? Waterplanten nemen voedingsstoffen op en houden de bodem vast. Daardoor blijft het water helder. In helder water krijgen de planten licht en groeien ze goed. Het systeem houdt zichzelf in stand.</p>
<p>Bij een hoge biodiversiteit zijn er meer soorten met dezelfde taak. Valt er één weg, dan neemt een andere het over.</p>`
  },
  'o-ondiep': {
    snap: `<p>Het gevaarlijke van deze fase is dat je er weinig van ziet.</p>
<p>Er komt meer mest in het meer. De waterplanten staan er nog en het water is nog helder. Aan de buitenkant lijkt alles in orde.</p>
<p>Maar het dal is ondieper geworden. Dat merk je aan twee dingen.</p>
<ul><li>Een kleine verstoring, die vroeger geen probleem was, kan de bal nu over de rand duwen.</li>
<li>Na een verstoring duurt het langer voordat het meer weer is hersteld.</li></ul>
<p>Dat trage herstel is voor onderzoekers een waarschuwing. Het laat zien dat een systeem zijn veerkracht verliest, nog voordat het omslaat.</p>`
  },
  'o-t1': {
    snap: `<p>Volg de gele bol langs de blauwe lijn terwijl de aanvoer stijgt. Eerst verandert er weinig. Bij T1 houdt de blauwe lijn op. De bol valt in één keer naar de groene lijn.</p>
<p>Het is dus een sprong, geen geleidelijke overgang. Waarom gaat het zo plotseling?</p>
<p class="uh-som">minder waterplanten → troebeler water → minder licht → nog minder waterplanten</p>
<p>Elke stap versterkt de vorige. Dat is positieve terugkoppeling. Is die eenmaal op gang, dan stopt ze pas als de planten weg zijn.</p>
<p>Vergelijk het met achteroverleunen op een stoel. Lange tijd gaat het goed. Voorbij één punt val je, en dat gaat snel.</p>`
  },
  'o-terug': {
    snap: `<p>Je zou verwachten: breng de aanvoer terug tot net onder T1, en het meer wordt weer helder. Dat gebeurt niet.</p>
<p>Volg de bol nu langs de <b>groene</b> lijn naar links. Het meer blijft troebel, ook bij een aanvoer waarbij het vroeger helder was.</p>
<p>De troebele toestand houdt zichzelf namelijk ook in stand. Algen houden het licht tegen. Waterplanten kunnen daardoor niet terugkomen, ook niet als er minder mest is.</p>
<p>Pas bij T2, een veel lagere aanvoer, krijgen de algen het zo moeilijk dat het water opklaart.</p>
<p>Tussen T2 en T1 kan het meer dus helder <b>of</b> troebel zijn. Welke van de twee hangt af van waar het vandaan komt. Dat is <b>hysterese</b>.</p>`,
    meer: `<p>Beheerders hoeven niet altijd te wachten tot de aanvoer onder T2 is. Ligt de aanvoer tussen T2 en T1, dan kunnen ze het meer een duw geven.</p>
<p>In troebele meren leeft vaak veel brasem. Die vis woelt de bodem om en houdt het water troebel. Vangt men een groot deel van de brasem weg, dan wordt het water tijdelijk helder. Waterplanten krijgen licht en komen terug. Daarna houden zij het water zelf helder.</p>
<p>De bal is zo over de heuvel naar het andere dal geduwd.</p>`,
    voorkennis: [{ stap: 'o-t1', tekst: 'Stap: Omslagpunt T1', waarom: 'Daar zie je de weg heen, van helder naar troebel.' }]
  },
  'o-koraal': {
    snap: `<p>Een koraal is een dier: een kolonie van kleine poliepen met een skelet van kalk. In de cellen van het koraal leven algen.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>geeft</th><th>krijgt</th></tr></thead><tbody>
<tr><td>alg</td><td>suikers uit fotosynthese</td><td>een beschermde plek, CO₂ en voedingsstoffen</td></tr>
<tr><td>koraal</td><td>een beschermde plek</td><td>het grootste deel van zijn voedsel</td></tr></tbody></table></div>
<p>Dit is mutualisme. De algen geven het koraal ook zijn kleur.</p>
<p>In te warm water gaat de fotosynthese van de algen mis en maken ze schadelijke stoffen. Het koraal stoot ze uit. Dan zie je het witte kalkskelet door het weefsel heen: het koraal is <b>verbleekt</b>.</p>
<p>Koelt het water snel af, dan komen de algen terug. Duurt de hitte te lang, dan verhongert het koraal.</p>`
  },
  'o-verbleekt': { geen: 'Kijkopdracht bij een foto. Hoe verbleking ontstaat, staat in de stap ervoor.' },
  'o-toendra': {
    snap: `<p><b>Permafrost</b> is bodem die het hele jaar bevroren is. Er zitten plantenresten in van duizenden jaren oud. Ze zijn nooit afgebroken, zoals eten in een vriezer.</p>
<p>Nu gaat de stekker eruit.</p>
<p class="uh-som">warmer → permafrost ontdooit → bacteriën breken de resten af → CO₂ en CH₄ → sterker broeikaseffect → warmer</p>
<p>Het rondje komt uit waar het begon, maar dan sterker. Nergens keert de richting om. Dat is positieve terugkoppeling.</p>
<p>Waar de ontdooide bodem nat is en geen zuurstof bevat, maken bacteriën methaan in plaats van CO₂.</p>`,
    voorkennis: [{ stap: 'b-gwp', tekst: 'Stap: Het ene gas is het andere niet', waarom: 'Daar staat hoeveel sterker methaan de aarde opwarmt dan CO₂.' }]
  },
  'o-dooi': { geen: 'Kijkopdracht bij een foto. Wat er bij dooi gebeurt, staat in de stap ervoor.' },
  'o-methaan': { geen: 'Kijkopdracht bij een foto. Waar het methaan vandaan komt, staat bij de stap Toendra.' },
  'o-amazone': {
    snap: `<p>Een regenwoud gebruikt hetzelfde water meerdere keren.</p>
<ol><li>Wind brengt vochtige lucht van de oceaan. Het regent boven het bos.</li>
<li>Bomen nemen het water op met hun wortels en verdampen het via hun bladeren.</li>
<li>De waterdamp vormt nieuwe wolken. De wind neemt ze verder het land in.</li>
<li>Daar regent het opnieuw.</li></ol>
<p>Het bos verderop krijgt dus regen dankzij het bos ervoor.</p>
<p class="uh-som">minder bos → minder verdamping → minder regen verderop → bos verdroogt en brandt → nog minder bos</p>
<p>Ook dit is positieve terugkoppeling. Voorbij een bepaald punt kan het bos zichzelf niet meer nat houden.</p>`
  },
  'o-ontbossing': { geen: 'Kijkopdracht bij een foto. Het gevolg van ontbossing staat in de stap ervoor.' },

  /* ---------- Herstel en duurzaam gebruik ---------- */
  'h-successie': {
    snap: `<p><b>Successie</b> betekent opvolging. Elke groep planten maakt de plek geschikter voor de volgende groep, en minder geschikt voor zichzelf.</p>
<ol><li><b>Pioniers</b> kunnen tegen kaal zand, droogte en weinig voedsel.</li>
<li>Ze sterven en worden afgebroken. Er ontstaat <b>humus</b>. Dat houdt water en voedingsstoffen vast.</li>
<li>Nu kunnen grassen en kruiden groeien. Zij maken nog meer humus.</li>
<li>Struiken en daarna bomen komen op. Zij nemen het licht weg.</li>
<li>De pioniers, die veel licht nodig hebben, verdwijnen.</li></ol>
<p>De <b>climax</b> is het stadium dat blijft als er niets meer verandert. In Nederland is dat op de meeste plekken bos.</p>`,
    meer: `<p>Er zijn twee soorten successie.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>begint op</th><th>tempo</th></tr></thead><tbody>
<tr><td>primaire successie</td><td>een plek zonder bodem: kaal zand, gestolde lava, kale rots</td><td>traag: eerst moet er bodem ontstaan</td></tr>
<tr><td>secundaire successie</td><td>een plek waar de begroeiing weg is, maar de bodem er nog ligt: na brand of kap</td><td>veel sneller</td></tr></tbody></table></div>
<p>Na een bosbrand liggen er nog zaden, wortels en humus in de grond. Binnen een paar jaar is het weer groen.</p>`
  },
  'h-subclimax': {
    snap: `<p>Heide, bloemrijk grasland en rietland zijn in Nederland geen eindstadium. Laat je ze met rust, dan komen er boompjes op en wordt het bos.</p>
<p>Beheer houdt dat tegen.</p>
<ul><li><b>Grazen</b> en <b>maaien</b> halen jonge boompjes weg, en voedingsstoffen.</li>
<li><b>Plaggen</b> haalt de voedselrijke bovenlaag weg.</li></ul>
<p>De successie blijft zo steken in een eerder stadium. Dat heet een subclimax.</p>
<p>Waarom zou je dat willen? Veel planten, insecten en vogels leven alleen in zulke open landschappen. Zou alles bos worden, dan verdwijnen die soorten.</p>`,
    voorkennis: [{ stap: 'h-successie', tekst: 'Stap: Successie', waarom: 'Daar staat welke stadia elkaar opvolgen als er niets wordt tegengehouden.' }]
  },
  'h-buiten': {
    snap: `<p>Maak voor het bedrijf een balans, zoals bij de badkuip: wat komt erin, wat gaat eruit?</p>
<p>Een voorbeeld met verzonnen getallen, in kilogram stikstof per hectare per jaar.</p>
<div class="tabelvak"><table><thead><tr><th>erin</th><th></th><th>eruit</th><th></th></tr></thead><tbody>
<tr><td>veevoer</td><td>150</td><td>melk en vlees</td><td>70</td></tr>
<tr><td>kunstmest</td><td>100</td><td>verkochte oogst</td><td>20</td></tr>
<tr><td><b>samen</b></td><td><b>250</b></td><td><b>samen</b></td><td><b>90</b></td></tr></tbody></table></div>
<p class="uh-som">overschot: 250 − 90 = 160 kg</p>
<p>Dat overschot verdwijnt niet. Het gaat naar de lucht, naar het water of het hoopt zich op in de bodem.</p>`
  },
  'h-kringloop': {
    snap: `<p>In een gesloten kringloop gaat de stikstof op het bedrijf zelf rond.</p>
<p class="uh-som">mest van eigen vee → eigen land → gewas → voer voor eigen vee → mest</p>
<p>Er hoeft weinig veevoer en kunstmest van buiten te komen. Er komt dus minder stikstof het bedrijf op, en het overschot is kleiner.</p>
<p>Waarom 'bijna' gesloten?</p>
<ul><li>Met de melk en het vlees die de boer verkoopt, gaat stikstof van het bedrijf af.</li>
<li>Er lekt altijd een beetje weg naar lucht en water.</li></ul>
<p>Dat verlies vult de boer aan, bijvoorbeeld met klaver. Het bedrijf kan zo wel minder dieren per hectare houden.</p>`,
    voorkennis: [{ stap: 'n-knolletjes', tekst: 'Stap: Knolletjes in het echt', waarom: 'Daar staat hoe klaver stikstof uit de lucht op het land brengt.' }]
  },
  'h-sluipwesp': {
    snap: `<p>Bij <b>biologische bestrijding</b> zet een teler een natuurlijke vijand van een plaag in.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>gif</th><th>natuurlijke vijand</th></tr></thead><tbody>
<tr><td>werkt op</td><td>vaak veel soorten, ook nuttige</td><td>alleen de plaag</td></tr>
<tr><td>resten op het gewas</td><td>mogelijk</td><td>nee</td></tr>
<tr><td>resistentie</td><td>ontstaat vaak</td><td>bijna niet</td></tr>
<tr><td>tempo</td><td>snel</td><td>trager</td></tr></tbody></table></div>
<p>De plaag verdwijnt niet helemaal. Zijn bijna alle bladluizen op, dan vinden de sluipwespen geen gastheer meer en neemt hun aantal ook af. Er ontstaat een evenwicht op een laag niveau.</p>`
  },
  'h-vis': {
    snap: `<p>Vergelijk een vispopulatie met een spaarrekening. Elk jaar komt er rente bij: de jonge vis.</p>
<ul><li>Neem je alleen de rente op, dan blijft het bedrag gelijk.</li>
<li>Neem je meer op, dan wordt het bedrag kleiner. Het jaar erna is de rente ook kleiner.</li></ul>
<p>Een voorbeeld met verzonnen getallen: 1000 ton vis, met 10% aanwas per jaar. De vissers vangen elk jaar 150 ton.</p>
<div class="tabelvak"><table><thead><tr><th>jaar</th><th>begin</th><th>aanwas</th><th>vangst</th><th>eind</th></tr></thead><tbody>
<tr><td>1</td><td>1000</td><td>+100</td><td>−150</td><td>950</td></tr>
<tr><td>2</td><td>950</td><td>+95</td><td>−150</td><td>895</td></tr>
<tr><td>3</td><td>895</td><td>+90</td><td>−150</td><td>835</td></tr></tbody></table></div>
<p>Het tekort wordt elk jaar groter. Het gaat dus steeds sneller.</p>`,
    meer: `<p>Bij welke grootte van de populatie kun je het meest vangen zonder dat ze krimpt?</p>
<p>Niet bij de grootste populatie. Dan is er weinig voedsel en ruimte per vis, en komen er weinig jongen bij. Ook niet bij een heel kleine populatie: dan zijn er te weinig ouders.</p>
<p>De aanwas is het grootst ergens halverwege. Daar ligt de grootste vangst die je elk jaar kunt volhouden. Onderzoekers schatten die waarde per vissoort. Op basis daarvan worden vangstquota afgesproken.</p>`
  },

  'w-hormoon': {
    snap: `<p>Denk aan een sleutel en een slot. Het hormoon is de sleutel, de receptor is het slot. Een stof uit plastic is een namaaksleutel die toevallig past.</p>
<ol><li>De stof komt in de cel.</li>
<li>Hij bindt aan de receptor van het hormoon.</li>
<li>Het gen gaat aan, zonder dat het lichaam daarom vroeg.</li></ol>
<p>Het omgekeerde kan ook. Dan past de namaaksleutel wel, maar draait hij niet. Het echte hormoon kan er dan niet meer bij.</p>`,
    meer: `<p>Dieren in het water zijn extra kwetsbaar. Zij nemen zulke stoffen dag en nacht op via hun kieuwen en hun voedsel.</p>
<p>Niet al deze stoffen komen uit plastic. In afvalwater zitten ook hormonen uit urine en resten van medicijnen. Die komen via de rioolzuivering in de rivier.</p>
<p>Hoe een gewoon steroïdhormoon een gen aanzet, zie je in het lab <a href="../hormonen/index.html">Hormonen en regelkringen</a>.</p>`
  },
  'h-gradient': {
    snap: `<p>Vergelijk het met een trap en een helling. Bij een trap is er alleen boven of beneden. Op een helling vind je elke hoogte.</p>
<ul><li>Harde grens: alleen vol licht of diepe schaduw.</li>
<li>Brede overgang: ook halflicht, halfschaduw en alles ertussen.</li></ul>
<p>Elke soort heeft een eigen <b>tolerantiegebied</b>. Hoe meer verschillende plekken, hoe meer soorten er passen.</p>`,
    meer: `<p>Licht is maar één voorbeeld. Langs een beek loopt een gradiënt van nat naar droog. In de duinen loopt er één van kalkrijk naar kalkarm.</p>
<p>Een brede rand kost wel ruimte. Is een natuurgebied klein, dan kan de rand zo groot worden dat er voor echte bossoorten te weinig over is. Zet de schuif helemaal naar rechts en let op de onderste balken.</p>`
  },
  'h-bio': {
    snap: `<p>Twee begrippen lijken op elkaar:</p>
<ul><li><b>Biologisch</b> gaat over <b>middelen</b>: geen kunstmest en geen chemische bestrijding.</li>
<li><b>Kringlooplandbouw</b> gaat over <b>stromen</b>: wat van het land gaat, komt er ook weer op terug.</li></ul>
<p>Een bedrijf kan het ene zijn, het andere, of allebei.</p>`,
    meer: `<p>Onderzoekers vergeleken bijna honderd studies. Op biologische bedrijven leefden gemiddeld ongeveer 30% meer soorten. In andere overzichten was de opbrengst ongeveer 19 tot 25% lager.</p>
<p>Daardoor is de vergelijking lastig. Per hectare is biologisch vaak beter voor de natuur. Voor dezelfde hoeveelheid voedsel is wel meer land nodig.</p>`
  },
  'h-quotum': {
    snap: `<p>Een vispopulatie is als een spaarrekening. De aanwas is de rente.</p>
<ul><li><b>Quotum</b>: je spreekt af dat je niet meer opneemt dan de rente.</li>
<li><b>Reservaat</b>: je zet een deel van het geld vast. Dat blijft groeien.</li></ul>
<p>Zonder regels neemt iedereen zoveel mogelijk op. De eerste jaren gaat dat goed, daarna is de rekening leeg.</p>`,
    meer: `<p>Uit onderzoek blijkt dat er in goed beschermde reservaten meer vis zwemt dan erbuiten. Hoeveel de visserij in de buurt daarvan merkt, verschilt per gebied. Dat hangt af van de grootte van het reservaat en van hoe ver een soort zwemt.</p>
<p>Een tonijn trekt duizenden kilometers. Voor zo’n soort helpt een klein reservaat weinig. Dan zijn afspraken tussen landen nodig.</p>`
  },

  vervolg: [
    { naar: '../../scheikunde/broeikaseffect/index.html', tekst: 'Broeikaseffect', waarom: 'Daar zie je wat extra CO₂ in de lucht met de temperatuur doet.' },
    { naar: '../../aardrijkskunde/energietransitie/index.html', tekst: 'Energietransitie', waarom: 'Daar zie je hoe een land minder fossiele brandstoffen kan gebruiken.' }
  ]
};
