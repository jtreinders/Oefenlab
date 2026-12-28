/* Spectrum van waterstof — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import './hulpbeelden.js';
import '../../gedeeld/uitleghulp.js';

export const HULP = {
  'golf': {
    snap: `<p>Denk aan golven op het water bij een steiger.</p>
<ul><li>De <b>golflengte</b> λ is de afstand van de ene top tot de volgende.</li>
<li>De <b>frequentie</b> f is het aantal toppen dat per seconde langskomt.</li></ul>
<p>Alle kleuren licht gaan even snel: de lichtsnelheid c. Zijn de golven kort, dan komen er per seconde meer langs. Een korte golflengte hoort dus bij een hoge frequentie.</p>
<p>Een voorbeeld: oranje licht van 600 nm.</p>
<p class="uh-som">f = c/λ = 2,998 × 10⁸ : (600 × 10⁻⁹) = 5,00 × 10¹⁴ Hz</p>
<p>Reken de golflengte altijd eerst om naar meter: 1 nm = 10⁻⁹ m.</p>
<div data-uh-anim="sp-steiger"></div>`,
    meer: `<p>Zichtbaar licht is maar een smal stukje van een veel groter geheel: het elektromagnetisch spectrum.</p>
<div class="tabelvak"><table><thead><tr><th>soort straling</th><th>golflengte ongeveer</th></tr></thead><tbody>
<tr><td>radiogolven</td><td>meters tot kilometers</td></tr>
<tr><td>microgolven</td><td>centimeters</td></tr>
<tr><td>infrarood</td><td>750 nm tot 1 mm</td></tr>
<tr><td>zichtbaar licht</td><td>380 tot 750 nm</td></tr>
<tr><td>ultraviolet</td><td>10 tot 380 nm</td></tr>
<tr><td>röntgen- en gammastraling</td><td>korter dan 10 nm</td></tr></tbody></table></div>
<p>Het is allemaal dezelfde soort golf. Alles gaat met de lichtsnelheid, en voor alles geldt c = λ · f. Alleen de golflengte verschilt. Onze ogen zijn toevallig gevoelig voor het stukje van 380 tot 750 nm.</p>
<div data-uh-anim="sp-spectrum"></div>`
  },
  'fotonen': {
    snap: `<p>Licht kun je alleen per stuk krijgen, zoals eieren. Een half foton bestaat niet.</p>
<p>Hoeveel energie er in één pakketje zit, hangt af van de <b>kleur</b>. Het hangt niet af van hoe fel de lamp is.</p>
<ul><li>Fel rood licht: heel veel kleine pakketjes.</li>
<li>Zwak blauw licht: weinig pakketjes, maar elk pakketje is groter.</li></ul>
<p>Een voorbeeld: licht met een frequentie van 5,00 × 10¹⁴ Hz.</p>
<p class="uh-som">E = h · f = 6,626 × 10⁻³⁴ × 5,00 × 10¹⁴ = 3,31 × 10⁻¹⁹ J</p>
<p>Dat is een heel klein getal. Daarom rekenen we vaak in elektronvolt. Deel door 1,602 × 10⁻¹⁹ en je krijgt 2,07 eV.</p>
<div data-uh-anim="sp-eieren"></div>`,
    meer: `<p>Dat de energie per foton telt, heeft gevolgen die je kent.</p>
<p>Een chemische binding breken kost een paar elektronvolt. Dat moet in één keer gebeuren, door één foton. Twee fotonen kunnen hun energie niet bij elkaar leggen.</p>
<div class="tabelvak"><table><thead><tr><th>licht</th><th>energie per foton</th><th>kan het bindingen breken?</th></tr></thead><tbody>
<tr><td>rood</td><td>ongeveer 1,8 eV</td><td>meestal niet</td></tr>
<tr><td>ultraviolet</td><td>meer dan 3,3 eV</td><td>ja</td></tr></tbody></table></div>
<p>Daarom verbrand je niet onder een rode warmtelamp, hoe fel hij ook is. In de zon verbrand je wel. Het uv-licht beschadigt moleculen in je huidcellen, waaronder DNA.</p>
<p>Een elektronvolt is de energie die een elektron krijgt als het door een spanning van 1 volt gaat.</p>
<div data-uh-anim="sp-huid"></div>`
  },
  'niveaus': {
    snap: `<p>Waarom staat er een minteken voor de energie? Dat komt door de keuze van het nulpunt.</p>
<p>De energie is nul voor een elektron dat net los is van de kern. Een elektron dat vastzit, heeft minder energie dan dat. Minder dan nul is negatief.</p>
<p>Vergelijk het met een kuil. De rand is hoogte 0. De bodem ligt op −13,6. Hoe dieper het elektron zit, hoe meer energie je nodig hebt om het eruit te krijgen.</p>
<div class="tabelvak"><table><thead><tr><th>n</th><th>berekening</th><th>energie</th></tr></thead><tbody>
<tr><td>1</td><td>−13,6 : 1</td><td>−13,6 eV</td></tr>
<tr><td>10</td><td>−13,6 : 100</td><td>−0,136 eV</td></tr>
<tr><td>20</td><td>−13,6 : 400</td><td>−0,034 eV</td></tr></tbody></table></div>
<p>Je deelt door n in het kwadraat. De niveaus liggen daardoor naar boven toe steeds dichter bij elkaar, vlak onder 0.</p>
<div data-uh-anim="sp-kuil"></div>`,
    meer: `<p>Waar komt die n² vandaan? Bohr stelde in 1913 de regel dat alleen bepaalde banen zijn toegestaan. Waarom, wist hij niet.</p>
<p>Tien jaar later kwam De Broglie met een verklaring. Een elektron gedraagt zich ook als een golf. Op een baan rond de kern moet die golf op zichzelf aansluiten. Dat lukt alleen als er precies een heel aantal golflengten op de omtrek past: één, twee, drie, enzovoort.</p>
<p>Dat hele aantal is n.</p>
<p>Reken je daarmee verder, dan volgt dat de straal van de baan groeit met n², en dat de energie gelijk is aan een constante gedeeld door n². Die constante komt voor waterstof uit op 13,6 eV.</p>
<div data-uh-anim="sp-debroglie"></div>`,
    voorkennis: [{ naar: '../quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Daar zie je hoe een elektron zich als golf gedraagt en waarom dat vaste energieën geeft.' }]
  },
  'terugvallen': {
    snap: `<p>Energie verdwijnt niet. Wat het elektron bij de sprong verliest, krijgt het foton mee.</p>
<p>Reken het in drie stappen. Om niets te verklappen, een voorbeeld met een <b>verzonnen</b> atoom. Het heeft niveaus bij −8,0 eV en −5,5 eV.</p>
<ol><li><b>Het verschil.</b> −5,5 − (−8,0) = 2,5 eV. Let op de mintekens: het verschil is positief.</li>
<li><b>Naar joule.</b> 2,5 × 1,602 × 10⁻¹⁹ = 4,0 × 10⁻¹⁹ J.</li>
<li><b>De golflengte.</b> λ = h · c / E = 6,626 × 10⁻³⁴ × 2,998 × 10⁸ : (4,0 × 10⁻¹⁹) = 5,0 × 10⁻⁷ m. Dat is 500 nm.</li></ol>
<p>Een grote sprong geeft een foton met veel energie, en dus een korte golflengte.</p>
<div data-uh-anim="sp-sprong"></div>`,
    meer: `<p>Hoe komt een elektron op een hoger niveau terecht? Niet vanzelf. Er moet energie bij.</p>
<ul><li>In een gasontladingsbuis botsen snelle elektronen tegen de atomen.</li>
<li>In een vlam of in een ster botsen de atomen hard tegen elkaar.</li>
<li>Een atoom kan ook een foton opnemen dat precies past.</li></ul>
<p>Een atoom blijft maar heel kort in zo’n aangeslagen toestand: ongeveer een honderdmiljoenste seconde. Dan valt het elektron terug.</p>
<p>Dat hoeft niet in één keer. Het kan ook in stappen, via tussenliggende niveaus. Bij elke stap komt er een eigen foton vrij.</p>
<p>Het foton vliegt weg in een willekeurige richting. Daarom straalt een lamp met gloeiend gas naar alle kanten.</p>
<div data-uh-anim="sp-cascade"></div>`
  },
  'reeksen': {
    snap: `<p>Waarom ligt de ene reeks in het uv en de andere in het infrarood? Kijk naar de grootte van de sprongen.</p>
<p>De niveaus liggen niet op gelijke afstanden. Tussen n = 1 en n = 2 zit een groot gat. Daarboven liggen ze steeds dichter op elkaar.</p>
<div class="tabelvak"><table><thead><tr><th>de sprong eindigt op</th><th>grootte van de sprong</th><th>het licht is</th></tr></thead><tbody>
<tr><td>n = 1</td><td>altijd groot</td><td>uv</td></tr>
<tr><td>n = 2</td><td>middelmatig</td><td>zichtbaar</td></tr>
<tr><td>n = 3</td><td>klein</td><td>infrarood</td></tr></tbody></table></div>
<p>Een grote sprong geeft een foton met veel energie. Veel energie betekent een korte golflengte.</p>
<p>Kijk naar het energieschema. Je ziet meteen dat elke pijl naar n = 1 langer is dan elke pijl naar n = 2.</p>
<div data-uh-anim="sp-reeksen"></div>`,
    meer: `<p>De lijnen van waterstof waren al bekend lang voordat iemand ze kon verklaren.</p>
<p>In 1885 zocht Johann Balmer, een Zwitserse leraar wiskunde, naar een regelmaat in de vier lijnen die toen gemeten waren. Hij vond een formule waarmee hij ze alle vier kon uitrekenen. Waarom die formule werkte, wist hij niet. Hij had geen idee hoe een atoom eruitzag.</p>
<p>Zijn formule voorspelde ook lijnen die nog niet gevonden waren. Die werden later gemeten, precies op de voorspelde plek.</p>
<p>Pas 28 jaar later gaf Bohr de verklaring met zijn energieniveaus. De formule van Balmer volgde daar vanzelf uit.</p>
<p>Zo gaat het vaker in de natuurkunde: eerst het patroon in de metingen, dan pas het model.</p>
<div data-uh-anim="sp-balmer"></div>`
  },
  'absorptie': {
    snap: `<p>Absorptie is emissie in spiegelbeeld. Bij emissie valt het elektron omlaag en komt er een foton uit. Bij absorptie komt er een foton in en springt het elektron omhoog.</p>
<p>Het atoom is kieskeurig. Vergelijk het met een automaat die alleen gepast geld aanneemt. Een foton met te weinig energie wordt niet opgenomen. Een foton met te veel energie ook niet. Alleen een foton met precies het verschil tussen twee niveaus.</p>
<p>Een voorbeeld met een verzonnen atoom. De niveaus liggen op 0 eV, 2,0 eV en 3,0 eV boven de grondtoestand. Vanuit het laagste niveau neemt dit atoom alleen fotonen van 2,0 eV en 3,0 eV op. Een foton van 2,5 eV vliegt er gewoon doorheen.</p>
<p>De verschillen tussen de niveaus zijn omhoog en omlaag gelijk. Daarom staan de donkere lijnen op dezelfde plekken als de heldere lijnen van het emissiespectrum.</p>
<div data-uh-anim="sp-gepast"></div>`,
    meer: `<p>Waarom is de lijn donker? Het atoom zendt het opgenomen foton toch weer uit?</p>
<p>Dat klopt. Maar het nieuwe foton gaat in een willekeurige richting weg. Het licht dat rechtdoor naar jou onderweg was, is voor het grootste deel opzij gegaan. In jouw richting ontbreekt die kleur dus.</p>
<p>Welke lijnen een gas opneemt, hangt af van de temperatuur. In koud waterstof zitten bijna alle atomen in de grondtoestand (n = 1). Ze kunnen dan alleen uv opnemen. Donkere lijnen in het zichtbare deel beginnen bij n = 2. Die zie je alleen als het gas heet genoeg is om een deel van de atomen daar te brengen, zoals in de buitenste laag van een ster.</p>
<p>In het licht van de zon zitten honderden donkere lijnen. In 1868 vond men er een lijn die bij geen enkel bekend element paste. Het nieuwe element kreeg de naam helium, naar het Griekse woord voor zon. Pas 27 jaar later werd het op aarde gevonden.</p>
<div data-uh-anim="sp-opzij"></div>`,
    voorkennis: [{ stap: 'terugvallen', tekst: '4. Terugvallen geeft licht', waarom: 'Daar staat hoe de energie van het foton volgt uit het verschil tussen twee niveaus.' }]
  },
  'grenzen-bohr': {
    snap: `<p>Een model is een vereenvoudiging. Het hoeft niet in alles te kloppen. Het moet goed voorspellen waarvoor je het gebruikt.</p>
<div class="tabelvak"><table><thead><tr><th>het model van Bohr</th><th></th></tr></thead><tbody>
<tr><td>voorspelt goed</td><td>de lijnen van waterstof</td></tr>
<tr><td>voorspelt verkeerd</td><td>de lijnen van atomen met meer elektronen</td></tr>
<tr><td>geeft een verkeerd beeld</td><td>het elektron als een planeet op een baan</td></tr>
<tr><td>blijft kloppen</td><td>vaste energieniveaus, en een foton bij elke sprong</td></tr></tbody></table></div>
<p>Een <b>orbitaal</b> is geen baan. Het is een gebied rond de kern waar je het elektron waarschijnlijk aantreft. Je kunt het zien als een wolk: waar de wolk dicht is, is de kans groot.</p>
<div data-uh-anim="sp-wolk"></div>`,
    meer: `<p>Waarom kan een elektron niet op een baan rondgaan, zoals een planeet?</p>
<p>Bij een baan weet je op elk moment precies waar het deeltje is en hoe snel het gaat. Voor een planeet kan dat. Voor een elektron niet. Volgens de quantummechanica kun je van een deeltje nooit tegelijk precies de plaats en de snelheid weten. Hoe beter je de ene kent, hoe vager de andere wordt.</p>
<p>Voor een groot voorwerp merk je daar niets van. Voor iets zo kleins als een elektron in een atoom is die vaagheid net zo groot als het atoom zelf. Het begrip baan heeft daar geen betekenis meer.</p>
<p>Wat overblijft, is de kans om het elektron ergens aan te treffen. Dat is de orbitaal.</p>
<div data-uh-anim="sp-vaag"></div>`
  },
  'andere-elementen': {
    snap: `<p>Vergelijk een spectrum met een streepjescode.</p>
<ol><li>Elk element heeft een ander aantal protonen in de kern en een ander aantal elektronen.</li>
<li>Daardoor heeft elk element zijn eigen energieniveaus.</li>
<li>Andere niveaus geven andere sprongen.</li>
<li>Andere sprongen geven lijnen op andere plekken.</li></ol>
<p>Geen twee elementen hebben dezelfde set lijnen.</p>
<p>Je kent dat uit het dagelijks leven. Natrium geeft geel licht: denk aan oude straatlantaarns. Neon geeft oranjerood licht. In vuurwerk zorgt strontium voor rood en koper voor blauwgroen.</p>
<p>Een onbekend gas herken je door zijn lijnen te vergelijken met de lijnen van bekende elementen. Kijk in het beeld naar de gemeten spectra.</p>
<div data-uh-anim="sp-streepjescode"></div>`,
    meer: `<p>Met spectra kun je dingen onderzoeken waar je nooit bij kunt komen.</p>
<p>In 1868 zagen sterrenkundigen in het licht van de zon een gele lijn die bij geen enkel bekend element paste. Ze besloten dat er op de zon een onbekend element moest zijn. Ze noemden het helium, naar <i>helios</i>, het Griekse woord voor zon. Pas 27 jaar later werd helium op aarde gevonden.</p>
<p>Spectra vertellen nog meer.</p>
<ul><li>Beweegt een ster van ons af, dan zijn al zijn lijnen een beetje naar het rood verschoven. Uit de verschuiving volgt de snelheid.</li>
<li>Welke lijnen sterk zijn, hangt af van de temperatuur van het gas.</li></ul>
<p>Bijna alles wat we over sterren weten, komt uit hun spectrum.</p>
<div data-uh-anim="sp-zon"></div>`
  },

  vervolg: [
    { naar: '../energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Daar zie je wat er met de energieniveaus gebeurt als heel veel atomen dicht bij elkaar zitten.' },
    { naar: '../quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Daar ga je verder met het elektron als golf.' },
    { naar: '../../hoger-onderwijs/orbitallab/index.html', tekst: 'Orbitalen en elektronenconfiguratie', waarom: 'Daar zie je de orbitalen die het model van Bohr opvolgen. Dit lab gaat verder dan de vwo-stof.' }
  ]
};
