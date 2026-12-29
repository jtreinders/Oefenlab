/* Zenuwcellen en impulsen — hulpteksten bij de uitlegstappen (proef, issue #2233).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { summatieAnimatie } from './summatie-animatie.js';

/* Animatie bij Samen over de drempel: EPSP's die optellen in de tijd en in plaats (zie ./summatie-animatie.js). Eigen getallen, niet die van het lab. */
summatieAnimatie('epsp-optellen');

export const HULP = {
  /* ---------- Neuron en zenuw ---------- */
  'z-neuron': { voorkennis: [{ naar: '../cellen/cellenlab.html', tekst: 'Cellen', waarom: 'Daar zie je eerst hoe een gewone dierlijke cel is gebouwd.' }],
    snap: `<p>Vier nieuwe woorden in één keer is veel. Onthoud de <b>richting</b> van het signaal, dan volgt de rest.</p>
<ol><li><b>Dendrieten</b>: de ontvangers. Hier komen signalen binnen.</li>
<li><b>Cellichaam</b>: hier zit de celkern. De signalen komen hier samen.</li>
<li><b>Axon</b>: de lange kabel. De impuls gaat hierdoor weg van het cellichaam.</li>
<li><b>Synapsen</b>: de uiteinden. Hier gaat het signaal over op een volgende cel.</li></ol>
<p>Volg het gele bolletje in het beeld: het loopt altijd in deze volgorde, nooit terug.</p>`
  },
  'z-neuron-foto': { geen: 'Kijkopdracht bij een foto. De onderdelen zijn in de stap ervoor uitgelegd.' },
  'z-cajal': {
    meer: `<p>Cajal gebruikte een kleurmethode van de Italiaan Camillo Golgi. Die methode kleurt maar een paar van de duizenden cellen, en die dan helemaal. Zo kun je één cel met al zijn uitlopers volgen.</p>
<p>De twee waren het niet eens over wat ze zagen. Golgi dacht dat alle zenuwcellen aan elkaar vastzaten, als één groot net. Cajal zag losse cellen met een spleetje ertussen. In 1906 kregen ze samen de Nobelprijs. Pas met de elektronenmicroscoop werd de synapsspleet echt zichtbaar: Cajal had gelijk.</p>`
  },
  'z-drie-typen': {
    snap: `<p>Volg één signaal. Je trapt met je blote voet op een punaise.</p>
<ol><li><b>Sensorisch neuron</b>: van de huid van je voet naar je ruggenmerg. Het brengt informatie naar binnen. Denk aan een <i>sensor</i>.</li>
<li><b>Schakelneuron</b>: in het ruggenmerg. Het geeft het signaal door aan de volgende cel.</li>
<li><b>Motorisch neuron</b>: van het ruggenmerg naar een spier in je been. Het zet iets in beweging. Denk aan een <i>motor</i>.</li></ol>
<p>Je been trekt terug. Het type hangt dus af van de <b>richting</b>: naar het centrale zenuwstelsel toe, erbinnen, of ervan af.</p>`
  },
  'z-sensorisch-foto': { geen: 'Kijkopdracht bij een foto. Het type neuron is in de stap ervoor uitgelegd.' },
  'z-zenuw-bundel': {
    snap: `<p>Een <b>zenuw</b> en een <b>zenuwcel</b> worden vaak door elkaar gehaald.</p>
<p>Vergelijk een zenuw met een dikke stroomkabel. Snijd je die door, dan zie je honderden dunne draadjes, elk met een eigen laagje isolatie. Eén draadje is één uitloper van één zenuwcel. De hele kabel is de zenuw.</p>
<p>Elk draadje geleidt zijn eigen signaal. In een gemengde zenuw lopen er draadjes naar het ruggenmerg toe (sensorisch) en draadjes ervan af (motorisch), vlak naast elkaar. De signalen storen elkaar niet.</p>`
  },
  'z-zenuw-foto': { geen: 'Kijkopdracht bij een foto. Wat myeline doet, staat bij het onderwerp Geleiding.' },

  /* ---------- De actiepotentiaal ---------- */
  'a-rust': { voorkennis: [{ naar: '../../scheikunde/deeltjeslab.html', tekst: 'Atomen en ionen', waarom: 'Daar zie je wat een ion is en hoe het aan zijn lading komt.' }],
    snap: `<p>Waarom is de binnenkant negatief? Bouw het op in stappen.</p>
<ol><li>De pomp zorgt voor een <b>ongelijke verdeling</b>: veel K⁺ binnen, veel Na⁺ buiten.</li>
<li>In rust staan er bijna alleen lekkanalen voor <b>K⁺</b> open.</li>
<li>K⁺ gaat naar buiten, want daar is er minder van. Elk K⁺ neemt een plus-lading mee.</li>
<li>De negatieve deeltjes in de cel, zoals eiwitten, kunnen niet mee. Binnen blijft dus een tekort aan plus: de binnenkant wordt negatief.</li>
<li>Die negatieve binnenkant trekt K⁺ terug. Bij ongeveer −70 mV is het in balans.</li></ol>
<p>−70 mV betekent: de binnenkant vergeleken met de buitenkant.</p>`,
    meer: `<p>Als alleen K⁺ door het membraan kon, zou de potentiaal uitkomen op ongeveer −90 mV. Bij die waarde houden de uitstroom door het concentratieverschil en de aantrekking door de lading elkaar precies in evenwicht.</p>
<p>De rustpotentiaal is iets minder negatief. Er lekt namelijk ook een klein beetje Na⁺ naar binnen. Zonder de pomp zouden de verschillen in concentratie daardoor langzaam verdwijnen. De pomp maakt de rustpotentiaal dus niet direct, maar houdt hem in stand.</p>
<p>De concentraties binnen en buiten de cel staan in Binas 88D.</p>`
  },
  'a-drempel': {
    snap: `<p>De drempel is het punt waarop het proces zichzelf versterkt.</p>
<ol><li>Er gaat een beetje Na⁺ naar binnen. De binnenkant wordt iets minder negatief.</li>
<li>Daardoor gaan er meer Na⁺-poorten open.</li>
<li>Er gaat nog meer Na⁺ naar binnen. De binnenkant wordt nog minder negatief.</li>
<li>Daardoor gaan er nóg meer poorten open, enzovoort.</li></ol>
<p>Onder de drempel wint het weglekken van K⁺: de potentiaal zakt terug naar −70 mV. Boven de drempel wint de instroom van Na⁺ en is het niet meer te stoppen. Vergelijk het met een rij dominostenen: duw je te zacht, dan valt er niets. Duw je hard genoeg, dan valt de hele rij.</p>`,
    meer: `<p>Deze poorten heten <b>spanningsafhankelijk</b>. Het poorteiwit heeft geladen delen. Verandert de spanning over het membraan, dan verschuiven die delen en verandert het eiwit van vorm: de poort gaat open.</p>
<p>Dit is een voorbeeld van <b>positieve terugkoppeling</b>: het gevolg versterkt de oorzaak. In het lichaam is dat zeldzaam. De meeste regelkringen werken met negatieve terugkoppeling, die een verandering juist afremt.</p>`
  },
  'a-depolarisatie': {
    snap: `<p>Na⁺ wordt door twee dingen tegelijk naar binnen gedreven.</p>
<ul><li><b>Het concentratieverschil.</b> Buiten is veel meer Na⁺ dan binnen.</li>
<li><b>De lading.</b> De binnenkant is negatief en trekt het positieve Na⁺ aan.</li></ul>
<p>Zodra de poorten open zijn, stroomt Na⁺ dus heel snel naar binnen.</p>
<p>Een veelgemaakte denkfout: 'alle Na⁺ gaat de cel in'. Dat is niet zo. Er steekt maar een heel klein deel van de ionen over. De <b>concentraties</b> binnen en buiten veranderen bijna niet. De <b>spanning</b> verandert wel sterk, omdat daar maar weinig lading voor nodig is.</p>`,
    meer: `<p>Waarom stopt de stijging bij ongeveer +30 mV? Daar zijn twee redenen voor.</p>
<ul><li>De binnenkant is nu positief en stoot Na⁺ af. De drijvende kracht wordt kleiner. Bij ongeveer +60 mV zou de instroom helemaal stoppen.</li>
<li>Voordat het zover is, blokkeren de Na⁺-poorten zichzelf, en gaan de K⁺-poorten open.</li></ul>
<p>De top van de actiepotentiaal ligt daarom onder die +60 mV.</p>`
  },
  'a-repolarisatie': {
    snap: `<p>Het draait om twee soorten poorten met een verschillend tempo.</p>
<div class="tabelvak"><table><thead><tr><th>poort</th><th>gaat open</th><th>daarna</th></tr></thead><tbody>
<tr><td>Na⁺</td><td>snel</td><td>blokkeert vanzelf na ongeveer 1 ms</td></tr>
<tr><td>K⁺</td><td>traag</td><td>sluit ook traag</td></tr></tbody></table></div>
<p>Op het moment dat de Na⁺-poorten blokkeren, staan de K⁺-poorten net open. De binnenkant is dan positief en er zit veel K⁺ binnen. K⁺ stroomt naar buiten en neemt plus-lading mee. De binnenkant wordt weer negatief.</p>
<p>Let op: de <b>pomp</b> doet dit niet. De pomp is hiervoor veel te langzaam.</p>`
  },
  'a-hyperpolarisatie': {
    snap: `<p>De K⁺-poorten zijn traag. Dat zag je bij het openen, en het geldt ook voor het sluiten.</p>
<ol><li>De potentiaal is terug op −70 mV.</li>
<li>De K⁺-poorten staan nog even open. Er lekt dus meer K⁺ naar buiten dan in rust.</li>
<li>De binnenkant wordt daardoor negatiever dan in rust: ongeveer −80 mV.</li>
<li>De poorten sluiten. De potentiaal gaat terug naar −70 mV.</li></ol>
<p>Daarna herstelt de pomp, veel langzamer, de kleine verschuiving in de verdeling van Na⁺ en K⁺.</p>`
  },
  'a-verloop': { geen: 'Herhaling van de vijf stappen ervoor in één doorlopend beeld; het overzicht staat in de tabel Op een rij.' },

  /* ---------- Alles of niets ---------- */
  'n-te-zwak': {
    snap: `<p>Een zwakke prikkel opent maar een paar Na⁺-poorten. Er komt een beetje Na⁺ binnen en de potentiaal stijgt iets, bijvoorbeeld van −70 naar −62 mV.</p>
<p>Dat is niet genoeg om de kettingreactie te starten. K⁺ lekt naar buiten en trekt de potentiaal terug naar −70 mV. Er loopt niets over het axon.</p>
<p>Vergelijk het met de knop van een wc. Duw je hem een klein stukje in, dan gebeurt er niets. Pas voorbij een bepaald punt spoelt de wc door.</p>`,
    voorkennis: [{ stap: 'a-drempel', tekst: 'Stap: De drempel', waarom: 'Daar zie je waarom het proces pas boven een bepaalde waarde zichzelf versterkt.' }]
  },
  'n-sterk': {
    snap: `<p>Ga verder met de wc. Duw je de knop hard of heel hard in: er spoelt steeds evenveel water door. De hoeveelheid hangt af van de stortbak, niet van je duim.</p>
<p>Bij een neuron is het net zo. Hoe hoog de impuls wordt, hangt af van de ionen binnen en buiten de cel en van de poorten. Die zijn steeds hetzelfde. De prikkel bepaalt alleen <b>of</b> het begint.</p>
<p>Een impuls is er dus helemaal, of helemaal niet. Halve impulsen bestaan niet.</p>`
  },
  'n-frequentie': {
    snap: `<p>Als elke impuls even groot is, hoe weet je brein dan of iets zacht of hard is? Door te <b>tellen</b>.</p>
<p>Bij een zachte aanraking vuurt een neuron bijvoorbeeld 5 impulsen per seconde. Bij een harde duw 50 per seconde. De informatie zit in het aantal impulsen per seconde: de <b>impulsfrequentie</b>.</p>
<p>Vergelijk het met kloppen op een deur. Je kunt niet harder kloppen, wel vaker.</p>
<p>Er is nog een tweede manier: bij een sterke prikkel doen er ook meer neuronen mee.</p>`,
    meer: `<p>De frequentie kan niet eindeloos omhoog. Na elke impuls is het membraan even niet te prikkelen. Een nieuwe impuls kan pas als de Na⁺-poorten hersteld zijn.</p>
<p>Daardoor ligt de grens bij enkele honderden impulsen per seconde. Is een prikkel nog sterker, dan kan het neuron dat niet meer doorgeven.</p>`,
    voorkennis: [{ stap: 'n-refractair', tekst: 'Stap: Even niet bereikbaar', waarom: 'Daar staat waarom een neuron na een impuls even niet kan vuren.' }]
  },
  'n-huid': {
    snap: `<p>Tot nu toe ging een poort open door een verandering van de <b>spanning</b>. In een drukzintuig zitten poorten die opengaan door <b>rek</b>.</p>
<ol><li>Je drukt op de huid. Het membraan van het zenuwuiteinde rekt uit.</li>
<li>De rek trekt poorten open. Er stroomt Na⁺ naar binnen.</li>
<li>Harder drukken geeft meer open poorten en dus een grotere verandering.</li>
<li>Is de drempel bereikt, dan ontstaat er een impuls in het axon.</li></ol>
<p>De verandering in het zintuig zelf kan dus klein of groot zijn. De impuls die daarna vertrekt, is alles of niets.</p>`,
    meer: `<p>Je voelt je kleren als je ze aantrekt, maar na een minuut niet meer. Dat heet <b>adaptatie</b> of gewenning. Blijft de prikkel gelijk, dan maakt het drukzintuig steeds minder impulsen.</p>
<p>Dat is nuttig. Je zenuwstelsel reageert vooral op <b>veranderingen</b>, want die zijn meestal belangrijker dan iets wat al een tijd hetzelfde is.</p>`
  },
  'n-refractair': {
    snap: `<p>Waarom loopt een impuls maar één kant op? Bekijk drie stukjes axon naast elkaar.</p>
<ol><li>Het middelste stukje heeft nu een impuls. Er komt plus-lading binnen, en die verspreidt zich naar links en naar rechts.</li>
<li>Het stukje <b>vóór</b> de impuls is in rust. Het komt boven de drempel en vuurt.</li>
<li>Het stukje <b>achter</b> de impuls heeft net gevuurd. Zijn Na⁺-poorten zijn nog geblokkeerd. Het kan niet opnieuw vuren.</li></ol>
<p>De impuls kan dus alleen vooruit. Denk aan een lont: het stuk dat al is opgebrand, kan niet nog een keer branden.</p>`,
    meer: `<p>De refractaire periode heeft twee delen.</p>
<ul><li><b>Absoluut.</b> De Na⁺-poorten zijn geblokkeerd. Geen enkele prikkel geeft een nieuwe impuls, hoe sterk ook.</li>
<li><b>Relatief.</b> Een deel van de poorten is hersteld, maar het membraan is nog gehyperpolariseerd. Alleen een extra sterke prikkel haalt nu de drempel.</li></ul>
<p>Daardoor kan een sterke prikkel de impulsen dichter op elkaar laten volgen dan een zwakke.</p>`
  },

  /* ---------- Geleiding ---------- */
  'g-stukje': {
    snap: `<p>Wat reist er eigenlijk over het axon? <b>Niet</b> de ionen. Die gaan alleen dwars door het membraan: naar binnen en naar buiten.</p>
<p>Wat zich verplaatst, is de <b>verandering</b>. Vergelijk het met de wave in een stadion. Iedereen gaat op zijn eigen plek staan en weer zitten. Toch loopt er een golf door het hele stadion.</p>
<ol><li>Op één plek stroomt Na⁺ naar binnen.</li>
<li>Die plus-lading verspreidt zich binnen in het axon een klein stukje verder.</li>
<li>Daar komt het membraan boven de drempel en gaan de poorten open.</li></ol>`,
    meer: `<p>Een dikker axon geleidt sneller. De lading verspreidt zich binnen in een dik axon makkelijker, net zoals stroom makkelijker door een dikke draad gaat.</p>
<p>Inktvissen hebben daarom een <b>reuzenaxon</b> van bijna een millimeter dik, voor hun vluchtreactie. Dat axon is zo groot dat je er een elektrode in kunt steken. Hodgkin en Huxley maten zo rond 1950 voor het eerst hoe een actiepotentiaal ontstaat.</p>
<p>Gewervelde dieren hebben een andere oplossing: myeline. Daarmee kan een dun axon toch snel geleiden.</p>`
  },
  'g-springen': {
    snap: `<p>Myeline werkt als de isolatie om een stroomdraad.</p>
<ol><li>Bij een insnoering ontstaat een actiepotentiaal. Er komt plus-lading het axon in.</li>
<li>Onder de myeline kan die lading niet weglekken. Ze verspreidt zich binnen in het axon snel naar de volgende insnoering.</li>
<li>Daar zitten weer poorten. Het membraan komt boven de drempel en er ontstaat een nieuwe actiepotentiaal.</li></ol>
<p><b>Sneller</b>, omdat poorten openen de langzame stap is, en dat nu op veel minder plekken hoeft. <b>Zuiniger</b>, omdat er minder ionen oversteken. De pomp hoeft er dus minder terug te brengen en gebruikt minder ATP.</p>`,
    meer: `<p>Myeline is geen stof die het axon zelf maakt. Het zijn aparte cellen die zich vele keren om het axon wikkelen. Buiten hersenen en ruggenmerg zijn dat de <b>cellen van Schwann</b>.</p>
<p>Het verschil in snelheid is groot. Een dun axon zonder myeline geleidt met ongeveer 1 meter per seconde. Een dik axon met myeline haalt meer dan 100 meter per seconde.</p>`
  },
  'g-wedstrijd': { geen: 'De stap vergelijkt de twee vorige stappen in één beeld en voegt geen nieuwe leerstof toe.' },
  'g-myeline-weg': {
    snap: `<p>Waarom gaat het mis als de myeline weg is? Gebruik wat je van de vorige stap weet.</p>
<ul><li>Zonder isolatie lekt de lading onderweg weg door het membraan. Er komt te weinig aan bij de volgende insnoering.</li>
<li>Tussen de insnoeringen zitten maar weinig Na⁺-poorten. Het kale stuk kan de impuls dus niet goed zelf doorgeven.</li></ul>
<p>Het gevolg: de impuls komt later aan, of haalt de drempel niet en dooft uit. Welke klachten iemand krijgt, hangt af van de plek waar de myeline is beschadigd.</p>`,
    voorkennis: [{ stap: 'g-springen', tekst: 'Stap: Springen', waarom: 'Daar staat wat myeline en de insnoeringen doen bij een gezond axon.' }]
  },

  /* ---------- De synaps ---------- */
  's-overdracht': {
    snap: `<p>Zet de overdracht in een vaste volgorde.</p>
<ol><li>De impuls komt aan in het uiteinde van het axon.</li>
<li>Ca²⁺-poorten gaan open. Ca²⁺ stroomt naar binnen.</li>
<li>Blaasjes versmelten met het membraan. De neurotransmitter komt in de synapsspleet.</li>
<li>De neurotransmitter steekt de spleet over door diffusie.</li>
<li>Hij bindt aan receptoren op de volgende cel. Daar gaan poorten open.</li></ol>
<p>Dit kan maar <b>één kant</b> op. De blaasjes zitten alleen vóór de spleet, de receptoren alleen erachter.</p>`,
    meer: `<p>Het signaal moet ook weer <b>stoppen</b>. Bleef de neurotransmitter in de spleet zitten, dan bleven de poorten in de volgende cel open.</p>
<p>Daarom wordt de neurotransmitter snel opgeruimd. Dat gaat op twee manieren. Een enzym in de spleet breekt hem af. Of de eerste cel neemt hem weer op en gebruikt hem opnieuw.</p>
<p>Voor acetylcholine staat de aanmaak en de afbraak in Binas 88H.</p>`
  },
  's-blaasjes-foto': { geen: 'Kijkopdracht bij een foto. De overdracht is in de stap ervoor uitgelegd.' },
  's-spier': {
    meer: `<p>Eén motorisch neuron vertakt zich aan het einde en stuurt meerdere spiervezels tegelijk aan. Samen heten ze een <b>motorische eenheid</b>.</p>
<p>In een oogspier stuurt één neuron maar een paar vezels aan. Zo kun je je oog heel precies bewegen. In een bovenbeenspier zijn het er honderden: minder precies, maar veel kracht.</p>
<p>Wil je meer kracht zetten, dan schakelt je zenuwstelsel meer motorische eenheden in.</p>`
  },
  's-remmen': {
    snap: `<p>Reken met de getallen. De rustpotentiaal is −70 mV, de drempel ligt bij −50 mV.</p>
<ul><li><b>Stimulerend.</b> Er gaan Na⁺-poorten open. Plus-lading stroomt naar binnen. De potentiaal gaat bijvoorbeeld naar −65 mV: dichter bij de drempel.</li>
<li><b>Remmend.</b> Er gaat K⁺ naar buiten of Cl⁻ naar binnen. In beide gevallen wordt de binnenkant negatiever, bijvoorbeeld −75 mV: verder van de drempel.</li></ul>
<p>Of een synaps stimuleert of remt, hangt af van de <b>poorten</b> die bij de receptor horen.</p>`,
    meer: `<p>In de hersenen is <b>glutamaat</b> de belangrijkste stimulerende neurotransmitter. <b>GABA</b> is de belangrijkste remmende.</p>
<p>Remming is net zo belangrijk als stimulering. Zonder remming zouden neuronen elkaar steeds verder opjagen. Meer neurotransmitters vind je in Binas 88I.</p>`
  },
  's-ingrijpen': {
    snap: `<p>Volg wat botox doet, stap voor stap.</p>
<ol><li>Botox zorgt dat de blaasjes niet meer met het membraan versmelten.</li>
<li>Er komt geen acetylcholine in de spleet.</li>
<li>In de spiervezel gaan geen poorten open.</li>
<li>De spiervezel krijgt geen impuls en trekt niet samen.</li></ol>
<p>De impuls in de zenuwcel is er dus nog wel. Hij komt alleen niet meer over de spleet.</p>`,
    meer: `<p>Een stof kan op drie plekken ingrijpen. Het gevolg verschilt per plek.</p>
<div class="tabelvak"><table><thead><tr><th>de stof</th><th>voorbeeld</th><th>gevolg voor de spier</th></tr></thead><tbody>
<tr><td>stopt het vrijkomen</td><td>botox</td><td>blijft slap</td></tr>
<tr><td>bezet de receptor zonder de poort te openen</td><td>curare, een pijlgif</td><td>blijft slap</td></tr>
<tr><td>remt het enzym dat opruimt</td><td>sommige insectengiffen</td><td>blijft aangespannen</td></tr></tbody></table></div>
<p>In het derde geval blijft de neurotransmitter in de spleet en blijven de poorten open.</p>`
  },

  /* ---------- Summatie ---------- */
  'u-epsp': {
    snap: `<p><b>EPSP</b> betekent: exciterende postsynaptische potentiaal. In gewone woorden: een kleine, stimulerende verandering in de cel <b>na</b> de synaps.</p>
<p>Eén EPSP is klein. De potentiaal gaat bijvoorbeeld van −70 naar −68 mV en zakt binnen een paar milliseconden weer terug. De drempel ligt bij −50 mV. Dat is dus nog 18 mV te gaan.</p>
<p>Een EPSP is geen actiepotentiaal. Hij is niet alles of niets: hij kan groter of kleiner zijn, en hij dooft uit.</p>`
  },
  'u-summatie': {
    snap: `<p>Maak er een optelsom van. De rustpotentiaal is −70 mV, de drempel −50 mV.</p>
<p class="uh-som">vier synapsen tegelijk, elk +5 mV: −70 + 20 = −50 mV</p>
<p>Nu is de drempel bereikt en ontstaat er een impuls.</p>
<p>De beslissing valt op één plek: waar het axon begint. Een signaal van een synaps ver weg op een dendriet dooft onderweg voor een deel uit. Er komt dan minder dan 5 mV aan. Een synaps dichtbij telt daarom zwaarder.</p>`,
    meer: `<p>Optellen kan op twee manieren.</p>
<ul><li><b>Summatie in tijd.</b> Eén synaps vuurt snel achter elkaar. De volgende EPSP komt al voordat de vorige is uitgedoofd, en ze stapelen op.</li>
<li><b>Summatie in plaats.</b> Verschillende synapsen zijn tegelijk actief.</li></ul>
<p>Volg in de animatie de dikke lijn: dat is de som bij het begin van het axon. Twee EPSP's geven de ene keer geen impuls en de andere keer wel. Het verschil is alleen het moment waarop ze komen. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="epsp-optellen"></div>
<p>Een neuron in de hersenen heeft vaak duizenden synapsen. Het telt voortdurend op wat er binnenkomt.</p>`
  },
  'u-ipsp': {
    snap: `<p><b>IPSP</b> betekent: inhiberende (remmende) postsynaptische potentiaal. Het is het omgekeerde van een EPSP.</p>
<p>Neem de som van de vorige stap en voeg een remmende synaps toe.</p>
<p class="uh-som">vier keer +5 mV en één keer −5 mV: −70 + 20 − 5 = −55 mV</p>
<p>De drempel van −50 mV wordt nu niet gehaald. Er komt geen impuls.</p>
<p>Een voorbeeld: je pakt een hete schaal die je niet wilt laten vallen. De reflex zegt 'loslaten'. Je hersenen sturen remmende signalen naar de motorische neuronen, en je houdt de schaal toch vast.</p>`
  },

  vervolg: [
    { naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar zie je hoe neuronen samenwerken in een reflexboog en in de hersenen.' },
    { naar: '../zintuigen/index.html', tekst: 'Zintuigen', waarom: 'Daar ga je verder met hoe een prikkel in een zintuigcel een impuls wordt.' },
    { naar: '../spieren/index.html', tekst: 'Spieren', waarom: 'Daar zie je wat er in de spiervezel gebeurt nadat de impuls is aangekomen.' }
  ]
};
