/* Redoxreacties — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { vingerAnimatie } from './vingers.js';
import { weegAnimatie } from './weegschalen.js';

/* Animaties (issue #2266). Dezelfde verzonnen tabel en dezelfde halfreactie als in de hulpteksten hieronder. */
vingerAnimatie('twee-vingers', { tabel: [['A²⁺', 'A'], ['B²⁺', 'B'], ['C²⁺', 'C'], ['D²⁺', 'D']], aanwezig: ['B²⁺', 'C²⁺', 'A', 'C'] });
weegAnimatie('weegschalen');

export const HULP = {
  'r-overdracht': {
    snap: `<p>Kijk naar de <b>lading</b>. Wordt een deeltje positiever, dan is het elektronen kwijt. Een elektron is immers negatief.</p>
<p>Een voorbeeld: nikkel in een oplossing met Ag⁺.</p>
<ul><li>Ni wordt Ni²⁺. De lading gaat van 0 naar 2+. Nikkel stond 2 elektronen af: de reductor.</li><li>Ag⁺ wordt Ag. De lading gaat van 1+ naar 0. Elk zilverion nam 1 elektron op: de oxidator.</li></ul>
<p>Het is net als bij een lening. Wie geeft, kan dat alleen als een ander neemt. Een oxidator en een reductor heb je dus altijd samen.</p>`,
    meer: `<p>Een zuur-basereactie werkt net zo, maar dan met een ander deeltje. Een zuur geeft H⁺ aan een base. Een reductor geeft e⁻ aan een oxidator.</p>
<p>Het woord oxidator komt van zuurstof (oxygenium). Vroeger noemde men alleen reacties met zuurstof een oxidatie. Verbrand je magnesium, dan wordt Mg omgezet in Mg²⁺ en O₂ in O²⁻. Er gaan dus elektronen van magnesium naar zuurstof.</p>
<p>Later bleek dat chloor met magnesium precies hetzelfde doet. Toen kreeg het woord een ruimere betekenis: elektronen opnemen, met of zonder zuurstof.</p>`,
    voorkennis: [{ naar: '../bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar staat hoe een atoom een ion wordt.' }]
  },
  'r-half': {
    snap: `<p>Een halfreactie controleer je met twee tellingen: atomen en lading. Een voorbeeld met kobalt.</p>
<p class="uh-som">Co → Co²⁺ + 2 e⁻</p>
<ol><li>Atomen: links 1 Co, rechts 1 Co.</li><li>Lading links: 0.</li><li>Lading rechts: 2+ en 2 keer 1−. Samen ook 0.</li></ol>
<p>Zet je de elektronen per ongeluk links, dan is de lading links 2− en rechts 2+. Dat klopt niet. De ladingstelling verraadt dus ook een elektron aan de verkeerde kant.</p>
<p>Nog een: Au³⁺ + 3 e⁻ → Au. Links 3+ en 3−, samen 0. Rechts 0.</p>`,
    meer: `<p>Halfreacties bestaan niet los van elkaar. In een bekerglas zwemmen geen vrije elektronen rond. Zodra een reductor een elektron afstaat, neemt een oxidator het op. Je schrijft ze apart op om het overzicht te houden, net als inkomsten en uitgaven op twee lijstjes.</p>
<p>Toch kun je ze ook echt scheiden. Zet je de reductor en de oxidator in twee bekerglazen met een draad ertussen, dan moeten de elektronen door de draad. Zo maak je van een redoxreactie een batterij.</p>`,
    voorkennis: [{ stap: 'r-overdracht', tekst: 'Stap: Elektronenoverdracht', waarom: 'Daar staat wie elektronen geeft en wie ze neemt.' }]
  },
  'r-tabel': {
    snap: `<p>Eén regel in de tabel lees je op twee manieren. Een voorbeeld met kobalt:</p>
<div class="tabelvak"><table><thead><tr><th>lees</th><th>halfreactie</th><th>rol</th></tr></thead><tbody>
<tr><td>van links naar rechts</td><td>Co²⁺ + 2 e⁻ → Co</td><td>Co²⁺ is oxidator</td></tr>
<tr><td>van rechts naar links</td><td>Co → Co²⁺ + 2 e⁻</td><td>Co is reductor</td></tr></tbody></table></div>
<p>Het getal V₀ hoort bij de hele regel. Het zegt hoe graag het linkerdeeltje elektronen opneemt. Hoe hoger V₀, hoe liever.</p>
<p>Neemt het linkerdeeltje ze graag op, dan geeft het rechterdeeltje ze niet graag weer af. Een sterke oxidator staat dus altijd naast een zwakke reductor.</p>`,
    meer: `<p>De letter z hoort bij één leesrichting. Neem deze regel, die niet in de tabel van het lab staat:</p>
<p class="uh-som">ClO₃⁻ + 6 H⁺ + 6 e⁻ → Cl⁻ + 3 H₂O</p>
<p>Als oxidator heeft ClO₃⁻ dus H⁺ nodig. Lees je de regel andersom, dan staat H⁺ na de pijl. Het <b>ontstaat</b>. Voor de reductor hoeft er dan geen zuur bij.</p>
<p>V₀ geldt bij 1 mol/L van alle opgeloste deeltjes, dus ook van H⁺. Bij een andere pH schuift een regel met H⁺ omhoog of omlaag. Regels zonder H⁺ of OH⁻ hebben daar geen last van.</p>`,
    voorkennis: [{ stap: 'r-half', tekst: 'Stap: Halfreacties', waarom: 'Daar staat hoe je de elektronen links of rechts zet.' }]
  },
  'r-deeltjes': {
    snap: `<p>Vraag per stof: waar bestaat dit uit als het in het bekerglas zit?</p>
<ul><li><b>Opgelost zout:</b> losse ionen. Kobalt(II)chloride-oplossing: Co²⁺ en Cl⁻.</li><li><b>Metaal:</b> atomen. Cadmium: Cd.</li><li><b>Moleculaire stof:</b> hele moleculen.</li><li><b>Aangezuurd:</b> er is een sterk zuur bij gedaan. Schrijf er H⁺ bij, en meestal SO₄²⁻.</li></ul>
<p>Een voorbeeld: een aangezuurde natriumchloraatoplossing. Je noteert Na⁺, ClO₃⁻, H⁺, SO₄²⁻ en H₂O.</p>
<p>Schrijf ook de deeltjes op die waarschijnlijk niets doen. Pas in de tabel zie je of dat zo is.</p>`,
    meer: `<p>Waarom zuurt men aan met zwavelzuur en niet met zoutzuur? In zoutzuur zit Cl⁻. Dat kan zelf reductor zijn. Een sterke oxidator zou er giftig chloorgas van maken. Salpeterzuur is ook geen goede keuze: NO₃⁻ is met H⁺ zelf een oxidator. Met verdund zwavelzuur voeg je H⁺ toe en heb je van het andere ion geen last.</p>
<p>Zo zie je waarom het helpt om alle deeltjes op te schrijven. Een ion dat je vergeet, kan net de sterkste zijn. Hetzelfde geldt voor water, dat er in elke oplossing bij zit.</p>`,
    voorkennis: [{ naar: '../zouten/index.html', tekst: 'Zouten', waarom: 'Daar oefen je welke ionen er in een zoutoplossing zitten.' }]
  },
  'r-sterkste': {
    snap: `<p>Gebruik twee vingers.</p>
<ol><li>Zet je linkervinger <b>bovenaan</b> in de linkerkolom. Ga omlaag tot het eerste deeltje dat je hebt.</li><li>Zet je rechtervinger <b>onderaan</b> in de rechterkolom. Ga omhoog tot het eerste deeltje dat je hebt.</li></ol>
<p>Oefen het met een verzonnen tabel. Aanwezig zijn B²⁺, C²⁺, A en C.</p>
<div class="tabelvak"><table><thead><tr><th>oxidator</th><th>reductor</th></tr></thead><tbody>
<tr><td>A²⁺</td><td>A</td></tr><tr><td>B²⁺</td><td>B</td></tr><tr><td>C²⁺</td><td>C</td></tr><tr><td>D²⁺</td><td>D</td></tr></tbody></table></div>
<p>Links kom je A²⁺ tegen: niet aanwezig. Dan B²⁺: raak. Rechts kom je D tegen: niet aanwezig. Dan C: raak.</p>
<div data-uh-anim="twee-vingers"></div>`,
    meer: `<p>Waarom alleen de sterkste twee? In een mengsel botsen alle deeltjes met elkaar. Het paar met het grootste verschil in V₀ heeft de sterkste drijfkracht. Is een van de twee op, dan komt de volgende aan de beurt. Bij een overmaat oxidator kun je zo eerst de ene en daarna de andere reductor zien verdwijnen.</p>
<p>De tabel geldt voor oplossingen van 1 mol/L. Is de oplossing veel verdunder, dan schuiven de waarden een beetje. Liggen twee deeltjes vlak bij elkaar in de tabel, dan kan de volgorde zelfs omdraaien.</p>`,
    voorkennis: [{ stap: 'r-deeltjes', tekst: 'Stap: Welke deeltjes zijn er?', waarom: 'Zonder complete lijst zoek je de verkeerde.' }]
  },
  'r-verloopt': {
    snap: `<p>Teken in gedachten een pijl van de reductor (rechts) naar de oxidator (links). Loopt de pijl <b>omhoog</b>, dan verloopt de reactie. Loopt hij omlaag, dan niet.</p>
<p>Twee voorbeelden met tin (−0,14 V) en kobalt (−0,28 V):</p>
<ul><li>Een staaf kobalt in een oplossing met Sn²⁺. De oxidator Sn²⁺ staat op −0,14 V, de reductor Co lager, op −0,28 V. De pijl gaat omhoog: ja.</li><li>Een staaf tin in een oplossing met Co²⁺. Nu staat de oxidator lager dan de reductor. De pijl gaat omlaag: nee.</li></ul>
<p>Let op bij negatieve getallen: −0,14 is hoger dan −0,28.</p>`,
    meer: `<p>De tabel vertelt of een reactie <i>kan</i> verlopen. Hij vertelt niet hoe snel. Aluminium staat ver onder koper. Toch gebeurt er in een kopersulfaatoplossing eerst bijna niets. Op het aluminium zit een dun, dicht laagje oxide dat het metaal beschermt. Doe je er wat keukenzout bij, dan wordt het laagje aangetast en gaat de reactie opeens hard.</p>
<p>Is het verschil in V₀ heel klein, dan loopt de reactie niet af. Er stelt zich een evenwicht in met duidelijk aanwezige hoeveelheden van alle deeltjes.</p>`,
    voorkennis: [{ stap: 'r-sterkste', tekst: 'Stap: Sterkste oxidator en reductor', waarom: 'Die twee vergelijk je hier.' }]
  },
  'r-elektronen': {
    snap: `<p>Zoek het kleinste getal dat in beide aantallen past. Een voorbeeld: chroom geeft er 3, een kobaltion neemt er 2.</p>
<ol><li>Het kleinste getal waar 3 en 2 in passen, is 6.</li><li>Cr → Cr³⁺ + 3 e⁻ doe je dus × 2.</li><li>Co²⁺ + 2 e⁻ → Co doe je × 3.</li><li>Tel op. Links en rechts staan 6 e⁻: streep ze weg.</li></ol>
<p class="uh-som">2 Cr + 3 Co²⁺ → 2 Cr³⁺ + 3 Co</p>
<p>Controleer de lading: links 3 × 2+ = 6+, rechts 2 × 3+ = 6+. Klopt.</p>
<p>Vermenigvuldig altijd de <b>hele</b> halfreactie, niet alleen de elektronen.</p>`,
    meer: `<p>De getallen in de totaalreactie zijn meer dan boekhouding. Ze geven de molverhouding. In het voorbeeld reageert 2 mol chroom met 3 mol kobaltionen. Weet je hoeveel mol je van het ene hebt, dan kun je het andere uitrekenen.</p>
<p>Daarop berust de redoxtitratie. Je voegt een oplossing met een bekende concentratie toe tot de reductor op is. Uit het volume en de molverhouding volgt hoeveel er in je monster zat. Zo meet men bijvoorbeeld hoeveel ijzer er in een staaltablet zit.</p>`,
    voorkennis: [{ stap: 'r-half', tekst: 'Stap: Halfreacties', waarom: 'Daar controleer je een halfreactie op atomen en lading.' }]
  },
  'r-zuur': {
    snap: `<p>Waarom is er H⁺ nodig? In een ion als ClO₃⁻ zitten O-atomen. Als het ion elektronen opneemt, moeten die O-atomen ergens heen. Elk O-atoom pakt <b>twee</b> H⁺ en wordt water.</p>
<p class="uh-som">ClO₃⁻ + 6 H⁺ + 6 e⁻ → Cl⁻ + 3 H₂O</p>
<p>Drie O-atomen: drie H₂O, dus zes H⁺. Reageert dit met kobalt, dan is de reductor Co → Co²⁺ + 2 e⁻, drie keer:</p>
<p class="uh-som">ClO₃⁻ + 6 H⁺ + 3 Co → Cl⁻ + 3 H₂O + 3 Co²⁺</p>
<p>Lading links: 1− en 6+ is 5+. Rechts: 1− en 6+ is ook 5+.</p>`,
    meer: `<p>Permanganaat is handig bij een titratie, omdat het zijn eigen indicator is. MnO₄⁻ is diep paars, Mn²⁺ bijna kleurloos. Elke druppel verliest zijn kleur zolang er reductor is. Blijft de oplossing lichtroze, dan is de reductor op.</p>
<p>De oplossing moet dan wel zuur genoeg zijn. Is er te weinig H⁺, dan stopt de reactie halverwege. Er ontstaat vast, bruin MnO₂ en de oplossing wordt troebel. Dezelfde bruine vlekken krijg je op je vingers als je permanganaat morst: je huid is de reductor.</p>`,
    voorkennis: [{ stap: 'r-elektronen', tekst: 'Stap: Elektronen gelijk maken', waarom: 'Dat doe je hier ook, met grotere getallen.' }]
  },
  'r-metalen': {
    snap: `<p>Je hoeft geen lijst edele metalen te leren. Gebruik de regel hoog en laag.</p>
<ol><li>In een zuur is H⁺ de oxidator, op 0,00 V.</li><li>Staat het metaal lager, dan reageert het. Kobalt (−0,28 V) wel: Co + 2 H⁺ → Co²⁺ + H₂.</li><li>Staat het hoger, dan niet. Goud (+1,50 V) dus niet.</li></ol>
<p>Bij salpeterzuur zijn er <b>twee</b> oxidatoren: H⁺ en NO₃⁻ met H⁺. Je neemt de sterkste, en die staat op +0,96 V. Elk metaal dat daaronder staat, kan reageren. Goud staat er nog boven. Een gouden ring blijft ook in salpeterzuur heel.</p>`,
    meer: `<p>Goud lost wel op in koningswater, een mengsel van geconcentreerd salpeterzuur en zoutzuur. Het salpeterzuur maakt een heel klein beetje Au³⁺. De Cl⁻-ionen vangen dat meteen op in AuCl₄⁻. Zo blijft er bijna geen Au³⁺ over en gaat de reactie door.</p>
<p>Soms zegt de tabel ja en zie je toch niets. Aluminium en chroom hebben een dicht laagje oxide. Lood krijgt in zwavelzuur een laagje slecht oplosbaar PbSO₄. Zo'n laagje sluit het metaal af. Roestvrij staal werkt dankzij het chroom op dezelfde manier.</p>`,
    voorkennis: [{ naar: '../metalen/index.html', tekst: 'Metalen', waarom: 'Daar zie je de proeven met edele en onedele metalen.' }]
  },
  'r-water': {
    snap: `<p>Water kan twee kanten op. Kijk welke stof de ander is.</p>
<ul><li><b>Bij een heel sterke reductor</b> neemt water elektronen op. De H-atomen worden H₂. Er blijft OH⁻ over.</li><li><b>Bij een heel sterke oxidator</b>, zoals fluor, staat water elektronen af. De O-atomen worden O₂. Er blijft H⁺ over.</li></ul>
<p>Een voorbeeld van het eerste: calcium (−2,87 V).</p>
<p class="uh-som">Ca + 2 H₂O → Ca²⁺ + 2 OH⁻ + H₂</p>
<p>Je ziet gasbelletjes, en een indicator laat zien dat de oplossing basisch wordt. In een gewone opgave wint meestal een ander deeltje. Schrijf water toch altijd op.</p>`,
    meer: `<p>Magnesium staat ook ver onder water in de tabel. Toch kun je een strookje magnesium rustig in koud water leggen. Er vormt zich een laagje slecht oplosbaar Mg(OH)₂ dat het metaal afschermt. In heet water gaat het sneller. Brandend magnesium reageert zelfs heftig met water. Daarom mag je een magnesiumbrand nooit met water blussen: er ontstaat waterstof, die mee gaat branden.</p>
<p>Bij elektrolyse van water verlopen beide reacties tegelijk, elk aan een eigen elektrode. Een spanningsbron levert de energie die daarvoor nodig is.</p>`
  },
  'r-opstellen': {
    snap: `<p>Werk altijd in dezelfde volgorde: <b>hoofdatoom, O, H, lading</b>. Een voorbeeld: IO₃⁻ → I₂.</p>
<ol><li>Hoofdatoom: rechts 2 I, dus links 2 IO₃⁻.</li><li>O: links 6 O, dus rechts 6 H₂O.</li><li>H: rechts 12 H, dus links 12 H⁺.</li><li>Lading: links 2− en 12+ is 10+. Rechts 0. Zet links 10 e⁻ erbij.</li></ol>
<p class="uh-som">2 IO₃⁻ + 12 H⁺ + 10 e⁻ → I₂ + 6 H₂O</p>
<div data-uh-anim="weegschalen"></div>
<p>Sla je stap 1 over, dan klopt alles daarna niet meer. De elektronen zet je er altijd als laatste bij, aan de kant die te positief is.</p>`,
    meer: `<p>In basisch milieu is er geen H⁺. Je maakt de halfreactie eerst alsof het zuur is. Daarna werk je H⁺ weg. Een voorbeeld met het hypochlorietion uit bleekwater:</p>
<ol><li>Zuur: ClO⁻ + 2 H⁺ + 2 e⁻ → Cl⁻ + H₂O.</li><li>Tel links en rechts 2 OH⁻ op.</li><li>Links wordt 2 H⁺ met 2 OH⁻ samen 2 H₂O.</li><li>Streep één H₂O weg, want die staat aan beide kanten.</li></ol>
<p class="uh-som">ClO⁻ + H₂O + 2 e⁻ → Cl⁻ + 2 OH⁻</p>
<p>Controleer de lading: links 1− en 2− is 3−, rechts 1− en 2− is ook 3−.</p>`,
    voorkennis: [{ stap: 'r-zuur', tekst: 'Stap: Halfreacties met H⁺ en H₂O', waarom: 'Daar staat waarom elk O-atoom twee H⁺ nodig heeft.' }]
  },
  'r-bron': {
    snap: `<p>De bronspanning is de afstand tussen twee punten op een getallenlijn. Denk aan een lift: hoeveel verdiepingen zitten er tussen?</p>
<ul><li>Goud (+1,50 V) en kobalt (−0,28 V). Van de kelder naar nul is 0,28. Van nul naar boven is 1,50. Samen 1,78 V.</li><li>Kobalt (−0,28 V) en cadmium (−0,40 V). Beide zitten in de kelder. De afstand is 0,12 V.</li></ul>
<p class="uh-som">1,50 − (−0,28) = 1,78 V<br>−0,28 − (−0,40) = 0,12 V</p>
<p>Een afstand is nooit negatief. Komt er een minteken uit, dan heb je de twee omgewisseld.</p>`,
    meer: `<p>Moet je V₀ ook vermenigvuldigen als je een halfreactie × 2 doet? Nee. Spanning is energie <b>per hoeveelheid lading</b>. Gaan er twee keer zoveel elektronen door de draad, dan is er ook twee keer zoveel energie. Per elektron blijft het gelijk.</p>
<p>Eén losse halfcel kun je niet meten. Een voltmeter meet altijd het verschil tussen twee. Daarom heeft men afgesproken dat de waterstofelektrode op 0,00 V staat. Alle andere waarden in de tabel zijn het verschil met die elektrode. Kies je een ander nulpunt, dan schuift de hele tabel, maar de bronspanningen blijven gelijk.</p>`,
    voorkennis: [{ stap: 'r-verloopt', tekst: 'Stap: Verloopt de reactie?', waarom: 'Daar vergelijk je dezelfde twee waarden.' }]
  },

  vervolg: [
    { naar: '../elektrochemielab/index.html', tekst: 'Elektrochemie', waarom: 'Daar bouw je met twee halfreacties een cel die stroom levert.' },
    { naar: '../metalen/index.html', tekst: 'Metalen', waarom: 'Daar zie je redoxreacties van metalen, zoals roesten.' }
  ]
};
