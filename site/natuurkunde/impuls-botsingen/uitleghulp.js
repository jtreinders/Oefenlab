/* Impuls en botsingen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import './hulpbeelden.js';
import '../../gedeeld/uitleghulp.js';
import { overboekAnimatie } from './overboeking.js';
import { strijkAnimatie, rekAnimatie } from './stootvlak.js';
import { vectorAnimatie } from './kop-aan-staart.js';

export const HULP = {
  /* ---------- Impuls ---------- */
  'im-mv': {
    snap: `<p>Impuls zegt hoe moeilijk het is om iets tegen te houden. Daar tellen twee dingen voor: hoe zwaar het is en hoe snel het gaat.</p>
<p>Vergelijk een volle winkelwagen met een kogel uit een luchtbuks:</p>
<div class="tabelvak"><table><thead><tr><th>Voorwerp</th><th>m × v</th><th>p</th></tr></thead><tbody>
<tr><td>winkelwagen</td><td>20&nbsp;×&nbsp;1,5</td><td>30</td></tr>
<tr><td>kogeltje</td><td>0,0005&nbsp;×&nbsp;200</td><td>0,10</td></tr></tbody></table></div>
<p>De massa m staat in kg, de snelheid v in m/s en de impuls p in kg m/s.</p>
<p>Het kogeltje is veel sneller, maar de winkelwagen heeft driehonderd keer zoveel impuls. Je houdt het kogeltje met een stuk karton tegen. De winkelwagen niet.</p>
<p>Reken altijd met kilogram en meter per seconde. Gram en km/h zet je eerst om.</p>
<div data-uh-anim="im-winkelwagen"></div>`,
    meer: `<p>Impuls en bewegingsenergie lijken op elkaar: in allebei zitten m en v. Toch zijn het verschillende dingen.</p>
<p class="uh-som">p = m·v &nbsp;&nbsp; E<sub>k</sub> = ½·m·v²</p>
<p>Twee voorwerpen kunnen dezelfde impuls hebben en toch een heel andere energie:</p>
<ul><li>2 kg met 3 m/s: p = 6 kg m/s en E<sub>k</sub> = 9 J</li>
<li>6 kg met 1 m/s: p = 6 kg m/s en E<sub>k</sub> = 3 J</li></ul>
<p>Het lichte, snelle voorwerp heeft de meeste energie. Dat komt door het kwadraat van de snelheid.</p>
<p>Nog een verschil: energie is een getal zonder richting. Impuls heeft een richting. Dat maakt impuls zo bruikbaar bij botsingen, zoals je in de volgende stappen ziet.</p>
<div data-uh-anim="im-zelfdeimpuls"></div>`
  },
  'im-richting': {
    snap: `<p>Denk aan een getallenlijn die langs de baan ligt. Rechts van nul staan de positieve getallen, links de negatieve.</p>
<p>Een snelheid naar rechts schrijf je met een plus. Een snelheid naar links met een min. De massa is altijd positief. Dus:</p>
<ul><li>2 kg naar rechts met 3 m/s: p = 2 × (+3) = +6 kg m/s</li>
<li>2 kg naar links met 3 m/s: p = 2 × (−3) = −6 kg m/s</li></ul>
<p>De min betekent niet "weinig" of "minder dan niets". Hij betekent alleen: de andere kant op.</p>
<p>Welke kant je positief noemt, mag je zelf kiezen. Schrijf je keuze op en houd je er de hele opgave aan. Bij het antwoord vertaal je het teken terug naar een richting.</p>
<div data-uh-anim="im-getallenlijn"></div>`
  },
  'im-totaal': {
    snap: `<p>Bij het optellen neem je de tekens mee. Twee impulsen in tegengestelde richting werken elkaar tegen, zoals twee ploegen bij touwtrekken.</p>
<p>Een voorbeeld met andere getallen. Naar rechts is positief.</p>
<ul><li>Karretje A: 3 kg, 2 m/s naar rechts. p = +6 kg m/s</li>
<li>Karretje B: 1 kg, 4 m/s naar links. p = −4 kg m/s</li></ul>
<p class="uh-som">p<sub>tot</sub> = (+6) + (−4) = +2 kg m/s</p>
<p>Samen hebben ze dus een beetje impuls naar rechts.</p>
<p>In het beeld van het lab zijn de twee impulsen precies even groot en tegengesteld. Dan is de som nul. Dat betekent niet dat er niets beweegt. Het betekent dat de bewegingen elkaar precies in evenwicht houden.</p>
<div data-uh-anim="im-touwtrekken"></div>`,
    meer: `<p>De totale impuls zegt hoe het <b>zwaartepunt</b> van de twee karretjes samen beweegt. Het zwaartepunt is het punt waar je de twee in evenwicht zou kunnen houden als ze op een plank stonden.</p>
<p class="uh-som">v<sub>zwaartepunt</sub> = p<sub>tot</sub> / (m<sub>A</sub> + m<sub>B</sub>)</p>
<p>In het voorbeeld hierboven: 2 / (3 + 1) = 0,5 m/s naar rechts.</p>
<p>Is de totale impuls nul, dan staat het zwaartepunt stil, hoe hard de karretjes ook rijden.</p>
<p>Het bijzondere: bij een botsing verandert de snelheid van het zwaartepunt niet. De karretjes kunnen terugkaatsen of aan elkaar blijven zitten, het zwaartepunt schuift rustig door met dezelfde snelheid.</p>
<div data-uh-anim="im-zwaartepunt"></div>`,
    voorkennis: [{ stap: 'im-richting', tekst: 'Impuls heeft een richting', waarom: 'Daar staat hoe je met plus en min een richting aangeeft.' }]
  },

  /* ---------- Botsen ---------- */
  'bo-behoud': {
    snap: `<p>Zie impuls als geld en de botsing als een overboeking. Wat van de ene rekening af gaat, komt er op de andere bij. Het totaal op de twee rekeningen samen blijft gelijk.</p>
<p>Kijk hoe dat gaat. Elk blokje is een beetje impuls.</p>
<div data-uh-anim="overboeking"></div>
<p>Waarom is dat zo? Tijdens de botsing duwen A en B op elkaar.</p>
<ul><li>De krachten zijn <b>even groot</b> en tegengesteld (derde wet van Newton).</li>
<li>Ze duren <b>even lang</b>: zolang de karretjes elkaar raken.</li></ul>
<p>Een kracht die een tijd werkt, verandert de impuls. Even groot en even lang betekent: de impuls van A en van B verandert evenveel, maar in tegengestelde richting. De ene verandering is de plus, de andere de min. In de som vallen ze tegen elkaar weg.</p>`,
    meer: `<p>Impulsbehoud geldt alleen als er geen kracht <b>van buiten</b> op de twee voorwerpen werkt. Krachten die ze op elkaar uitoefenen, mogen wel: die heffen elkaar in de som op.</p>
<p>Op een tafel werkt er wrijving. Dat is een kracht van buiten. Na een tijdje staan de karretjes stil en is de impuls weg. Is de wet dan fout? Nee: de impuls is doorgegeven aan de tafel en de aarde.</p>
<p>Toch mag je bij een botsing bijna altijd met impulsbehoud rekenen. Een botsing duurt heel kort. In die korte tijd kan de wrijving de impuls nauwelijks veranderen. Je vergelijkt daarom altijd het moment <b>vlak vóór</b> met het moment <b>vlak na</b> de botsing.</p>
<div data-uh-anim="im-wrijving"></div>`,
    voorkennis: [{ stap: 'st-ft', tekst: 'Kracht maal tijd', waarom: 'Daar staat hoe een kracht de impuls verandert.' }]
  },
  'bo-samen': {
    snap: `<p>Blijven de karretjes aan elkaar zitten, dan is het na de botsing één voorwerp. Het heeft één massa (de som) en één snelheid (u).</p>
<p>Stappenplan, met een voorbeeld: A is 3 kg en rijdt 4 m/s. B is 1 kg en staat stil.</p>
<ol><li>Impuls vóór: 3 × 4 + 1 × 0 = 12 kg m/s.</li>
<li>Impuls na: (3 + 1) × u.</li>
<li>Die twee zijn gelijk: 4 × u = 12, dus u = 3 m/s.</li></ol>
<p>Controleer of het logisch is: er komt massa bij, dus de snelheid moet lager worden. Dat klopt.</p>
<p>Hoe zwaarder het stilstaande karretje, hoe meer de snelheid zakt.</p>
<div data-uh-anim="im-samen"></div>`,
    meer: `<p>Rijden de karretjes vóór de botsing naar elkaar toe, dan reken je net zo. Je let alleen op de tekens.</p>
<p>Voorbeeld: A is 2 kg en rijdt 3 m/s naar rechts. B is 1 kg en rijdt 6 m/s naar links.</p>
<p class="uh-som">p<sub>tot</sub> = 2 × 3 + 1 × (−6) = 0 &nbsp;→&nbsp; u = 0 m/s</p>
<p>Na de botsing staan ze stil. Alle bewegingsenergie is dan omgezet in warmte en vervorming.</p>
<p>Dit is de reden dat een frontale botsing tussen twee auto's zo zwaar is. Bij een botsing tegen een stilstaande auto rijden de wrakken samen nog door: een deel van de bewegingsenergie blijft bewegingsenergie. Bij een frontale botsing met gelijke impulsen moet alles in de vervorming gaan zitten.</p>
<div data-uh-anim="im-frontaal"></div>`,
    voorkennis: [{ stap: 'bo-behoud', tekst: 'Impulsbehoud', waarom: 'Daar staat waarom de totale impuls bij een botsing gelijk blijft.' }]
  },
  'bo-veer': {
    snap: `<p><b>Elastisch</b> betekent veerkrachtig. De veer wordt bij de botsing ingedrukt en veert daarna helemaal terug. Alle energie die er even in zat, komt er weer uit als beweging.</p>
<p>Er gelden nu <b>twee</b> regels tegelijk:</p>
<ul><li>de totale impuls blijft gelijk (zoals bij elke botsing);</li>
<li>de totale bewegingsenergie blijft ook gelijk (alleen bij deze soort).</li></ul>
<p>Bij twee gelijke karretjes is er maar één uitkomst die aan allebei voldoet: ze ruilen van snelheid. A geeft alles door aan B.</p>
<p>Controleer het met A van 2 kg en 3 m/s tegen een stilstaande B van 2 kg. Vóór: p = 6 kg m/s en E<sub>k</sub> = 9 J. Na (A stil, B 3 m/s): p = 6 kg m/s en E<sub>k</sub> = 9 J. Allebei kloppen.</p>
<div data-uh-anim="im-ruilen"></div>`,
    meer: `<p>Voor elke volkomen elastische botsing op een rechte lijn geldt een handige regel:</p>
<p><b>De snelheid waarmee de voorwerpen elkaar naderen is gelijk aan de snelheid waarmee ze uit elkaar gaan.</b></p>
<p>Bij de gelijke karretjes: vóór de botsing komt A met 3 m/s dichterbij. Na de botsing gaat B met 3 m/s bij A weg. Klopt.</p>
<p>De regel geldt ook bij ongelijke massa's. Je kunt er een antwoord snel mee controleren: trek de twee snelheden na de botsing van elkaar af. Komt daar hetzelfde uit als vóór de botsing, dan is de botsing elastisch.</p>
<p>Bij samen verder gaan is de snelheid waarmee ze uit elkaar gaan nul. Dat is het andere uiterste.</p>
<div data-uh-anim="im-naderen"></div>`,
    voorkennis: [{ stap: 'en-elastisch', tekst: 'Volkomen elastisch', waarom: 'Daar staat meer over de bewegingsenergie bij deze botsing.' }]
  },
  'bo-licht-zwaar': {
    snap: `<p>Dit lijkt in strijd met impulsbehoud: hoe kan B meer impuls krijgen dan A had? Reken het na met de getallen uit het beeld. Naar rechts is positief.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>Vóór</th><th>Na</th></tr></thead><tbody>
<tr><td>A (1 kg)</td><td>1 × 2 = +2</td><td>1 × (−1) = −1</td></tr>
<tr><td>B (3 kg)</td><td>0</td><td>3 × 1 = +3</td></tr>
<tr><td>samen</td><td>+2</td><td>+2</td></tr></tbody></table></div>
<p>De som is gelijk gebleven. B heeft +3 gekregen. Dat kan doordat A op −1 is uitgekomen.</p>
<p>In de vergelijking met geld: A had 2 euro en staat nu 1 euro rood. B heeft 3 euro. Samen is het nog steeds 2 euro.</p>
<p>A is van +2 naar −1 gegaan: een verandering van 3. Dat is precies wat B erbij kreeg.</p>
<div data-uh-anim="im-rood"></div>`,
    meer: `<p>Maak het verschil in massa steeds groter. Dan zie je twee uitersten.</p>
<p><b>Heel licht tegen heel zwaar.</b> Een stuiterbal tegen een muur. De bal komt terug met bijna dezelfde snelheid. De muur krijgt een impuls van twee keer m·v, maar beweegt niet merkbaar, want hij zit vast aan de aarde.</p>
<p><b>Heel zwaar tegen heel licht.</b> Een golfclub tegen een bal. De club merkt de bal nauwelijks en gaat bijna even snel door. De bal schiet weg met bijna twee keer de snelheid van de club. Sneller dan dat kan niet bij een elastische botsing tegen iets dat stilstaat.</p>
<p>Daarom slaat een zware knuppel niet eindeloos veel harder dan een lichte: het maximum is twee keer de snelheid van de knuppel.</p>
<div data-uh-anim="im-uitersten"></div>`,
    voorkennis: [{ stap: 'im-totaal', tekst: 'De totale impuls', waarom: 'Daar oefen je met optellen van positieve en negatieve impulsen.' }]
  },

  /* ---------- Uit elkaar ---------- */
  'ue-stilstand': {
    snap: `<p>Dit is een botsing die achteruit wordt afgespeeld. Bij "samen verder" worden twee voorwerpen één. Hier wordt één stilstaand geheel twee bewegende voorwerpen.</p>
<p>De regel blijft dezelfde: de totale impuls verandert niet. Vóór het loslaten stond alles stil, dus de totale impuls was 0. Na het loslaten moet de som nog steeds 0 zijn:</p>
<p class="uh-som">p<sub>A</sub> + p<sub>B</sub> = 0</p>
<p>Dat kan alleen als de twee impulsen even groot zijn en een tegengesteld teken hebben. Gaat A met +12 kg m/s naar rechts, dan gaat B met −12 kg m/s naar links.</p>
<p>Het minteken in de formule van de uitleg zegt precies dat: tegengestelde richting.</p>
<div data-uh-anim="im-achteruit"></div>`,
    meer: `<p>De impuls blijft nul, maar de bewegingsenergie niet. Vóór het loslaten was E<sub>k</sub> nul. Daarna bewegen beide karretjes en is er dus bewegingsenergie.</p>
<p>Die energie komt uit de veer. In de ingedrukte veer zat veerenergie. Bij een explosie komt de energie uit de chemische energie van de springstof. Bij twee mensen die zich afzetten uit hun spieren.</p>
<p>Hier zie je goed het verschil tussen de twee grootheden:</p>
<ul><li><b>Impuls</b> heeft een richting. Twee tegengestelde impulsen tellen op tot nul.</li>
<li><b>Bewegingsenergie</b> heeft geen richting en is nooit negatief. De energieën van A en B tellen gewoon op.</li></ul>
<div data-uh-anim="im-veerenergie"></div>`,
    voorkennis: [{ stap: 'im-totaal', tekst: 'De totale impuls', waarom: 'Daar zie je dat twee bewegende karretjes samen een impuls van nul kunnen hebben.' }]
  },
  'ue-ongelijk': {
    snap: `<p>De impulsen moeten even groot zijn. Impuls is massa maal snelheid. Is de massa groter, dan moet de snelheid kleiner zijn om op hetzelfde uit te komen.</p>
<p>Voorbeeld: twee mensen op skateboards zetten zich tegen elkaar af. A (60 kg) rijdt weg met 2,0 m/s. B is 120 kg.</p>
<ol><li>Impuls van A: 60 × 2,0 = 120 kg m/s.</li>
<li>B moet dezelfde impuls krijgen, de andere kant op: 120 × v<sub>B</sub> = 120.</li>
<li>Dus v<sub>B</sub> = 1,0 m/s.</li></ol>
<p>Onthoud het als een wip: massa aan de ene kant, snelheid aan de andere. Twee keer zo zwaar, twee keer zo langzaam.</p>
<div data-uh-anim="im-skateboards"></div>`,
    meer: `<p>De impuls wordt eerlijk verdeeld: allebei evenveel. De <b>energie</b> wordt niet eerlijk verdeeld.</p>
<p>Reken het na voor de twee skaters:</p>
<ul><li>A (60 kg, 2,0 m/s): E<sub>k</sub> = ½ × 60 × 2,0² = 120 J</li>
<li>B (120 kg, 1,0 m/s): E<sub>k</sub> = ½ × 120 × 1,0² = 60 J</li></ul>
<p>De lichtste krijgt de meeste energie. Hoe groter het verschil in massa, hoe schever de verdeling.</p>
<p>Daarom is een geweer bruikbaar. De kogel en het geweer krijgen dezelfde impuls. Maar de kogel is honderden keren lichter en krijgt daardoor bijna alle energie van het kruit. Zou de energie gelijk verdeeld worden, dan was schieten voor de schutter even gevaarlijk als voor het doel.</p>
<div data-uh-anim="im-verdeling"></div>`,
    voorkennis: [{ stap: 'ue-stilstand', tekst: 'Vanuit stilstand', waarom: 'Daar staat waarom de twee impulsen even groot en tegengesteld zijn.' }]
  },
  'ue-terugslag': {
    snap: `<p>Het is steeds dezelfde gedachte: alles staat eerst stil, dus de totale impuls is nul en blijft nul.</p>
<p>Gaat er iets naar voren, dan moet er iets anders naar achteren, met dezelfde impuls.</p>
<div class="tabelvak"><table><thead><tr><th>Wat gaat de ene kant op?</th><th>Wat gaat de andere kant op?</th></tr></thead><tbody>
<tr><td>kogel</td><td>kanon</td></tr>
<tr><td>uitlaatgas</td><td>raket</td></tr>
<tr><td>water uit een tuinslang</td><td>de slang (hij slaat achteruit)</td></tr>
<tr><td>jij, als je uit een bootje stapt</td><td>het bootje</td></tr></tbody></table></div>
<p>Het lichte deel gaat snel, het zware deel langzaam. Daarom rolt een kanon maar een klein stukje terug.</p>
<div data-uh-anim="im-bootje"></div>`,
    meer: `<p>Een veelgehoorde gedachte is dat een raket zich afzet tegen de lucht of tegen de grond. Dat is niet zo. Een raket werkt ook in de lege ruimte, waar niets is om tegen af te zetten.</p>
<p>De raket zet zich af tegen zijn <b>eigen uitlaatgas</b>. Hij gooit elke seconde een hoeveelheid gas met grote snelheid naar achteren. Dat gas krijgt impuls naar achteren. De raket krijgt evenveel impuls naar voren.</p>
<p>Anders dan een kanon doet een raket dit voortdurend. Daarbij wordt hij steeds lichter, want de brandstof raakt op. Dezelfde stoot geeft een lichte raket meer snelheid. Een raket versnelt daarom aan het eind van de brandtijd het sterkst.</p>
<p>Het nadeel: alles wat je naar achteren wilt gooien, moet je eerst meenemen. Daarom bestaat een raket bij de start voor het grootste deel uit brandstof.</p>
<div data-uh-anim="im-raket"></div>`,
    voorkennis: [{ stap: 'ue-ongelijk', tekst: 'Ongelijke massa’s', waarom: 'Daar reken je uit hoe de snelheid afhangt van de massa.' }]
  },

  /* ---------- Stoot ---------- */
  'st-ft': {
    snap: `<p>De formule is de tweede wet van Newton, anders opgeschreven. Kijk:</p>
<ol><li>F = m·a</li>
<li>De versnelling is a = Δv/Δt. Dus F = m·Δv/Δt.</li>
<li>Vermenigvuldig beide kanten met Δt: F·Δt = m·Δv.</li>
<li>m·Δv is de verandering van de impuls: Δp.</li></ol>
<p>In woorden: een kracht verandert de impuls. Hoe groter de kracht en hoe langer hij werkt, hoe meer.</p>
<p>Voorbeeld: een tennisbal van 0,058 kg ligt stil en wordt weggeslagen met 50 m/s. Het racket raakt de bal 0,0050 s.</p>
<p class="uh-som">Δp = 0,058 × 50 = 2,9 kg m/s &nbsp;→&nbsp; F = 2,9 / 0,0050 = 580 N</p>
<div data-uh-anim="im-racket"></div>`,
    meer: `<p>Dezelfde verandering van impuls kun je op twee manieren bereiken: een grote kracht kort, of een kleine kracht lang.</p>
<p>Sporters gebruiken dat. Bij tennis, golf en hockey leer je <b>doorzwaaien</b>: het racket of de stick blijft zo lang mogelijk contact houden met de bal. De kracht van je arm is beperkt, maar door de contacttijd te rekken geef je de bal toch meer impuls.</p>
<p>Een kogelstoter doet hetzelfde. Hij begint achter in de ring en duwt over een zo lang mogelijke weg, en dus een zo lang mogelijke tijd, tegen de kogel.</p>
<p>Het omgekeerde gebruik je bij vangen. Je beweegt je handen mee met de bal. De tijd wordt langer en de kracht op je handen kleiner.</p>
<div data-uh-anim="im-doorzwaaien"></div>`
  },
  'st-oppervlakte': {
    snap: `<p>Begin bij een kracht die constant is. De grafiek is dan een horizontale lijn. Onder die lijn ligt een rechthoek:</p>
<ul><li>de hoogte is de kracht F;</li>
<li>de breedte is de tijd Δt.</li></ul>
<p>De oppervlakte van een rechthoek is hoogte maal breedte: F·Δt. Dat is de stoot. Voorbeeld: 200 N gedurende 0,010 s geeft 200 × 0,010 = 2,0 N s.</p>
<p>Bij een echte botsing is de kracht niet constant. Hij loopt op tot een top en zakt weer. De grafiek is een bult. De regel blijft hetzelfde: de oppervlakte onder de bult is de stoot.</p>
<p>Kijk wat er gebeurt als je de bult platstrijkt.</p>
<div data-uh-anim="platstrijken"></div>
<p>De <b>gemiddelde kracht</b> is de hoogte van de rechthoek die even breed is als de bult en dezelfde oppervlakte heeft. De top van de bult steekt daarbovenuit.</p>`,
    meer: `<p>Je kent dit idee al van een ander diagram. In een (v,t)-diagram is de oppervlakte onder de grafiek de afgelegde afstand. Snelheid maal tijd is afstand.</p>
<p>Hier is het: kracht maal tijd is verandering van impuls.</p>
<p>Het is steeds dezelfde gedachte. Staat er op de verticale as "iets per seconde" en op de horizontale as de tijd, dan geeft de oppervlakte het totaal. Een kracht is te lezen als "impuls per seconde".</p>
<p>In de praktijk meet een krachtsensor de kracht duizenden keren per seconde. Een computer telt alle smalle strookjes onder de grafiek bij elkaar op. Zo test men helmen en autogordels: niet alleen de stoot telt, ook de hoogte van de top. Die bepaalt of er iets breekt.</p>
<div data-uh-anim="im-oppervlakte"></div>`,
    voorkennis: [{ naar: '../bewegingslab/', tekst: 'Bewegingsdiagrammen', waarom: 'Daar oefen je met de oppervlakte onder een (v,t)-diagram.' }]
  },
  'st-terugkaatsen': {
    snap: `<p>De fout die vaak gemaakt wordt: de snelheden van elkaar aftrekken. Bij terugkaatsen tel je ze op. Dat zie je als je de tekens goed zet.</p>
<p>Voorbeeld: een bal van 0,20 kg komt met 6 m/s op een muur af en kaatst terug met 4 m/s. Noem de richting naar de muur positief.</p>
<ul><li>Snelheid vóór: +6 m/s</li>
<li>Snelheid na: −4 m/s</li></ul>
<p class="uh-som">Δv = (−4) − (+6) = −10 m/s &nbsp;→&nbsp; Δp = 0,20 × (−10) = −2,0 kg m/s</p>
<p>Zou de bal alleen stoppen, dan was Δv = 0 − 6 = −6 m/s en Δp = −1,2 kg m/s.</p>
<p>De muur moet de bal eerst stoppen en hem daarna nog de andere kant op duwen. Dat zijn twee klussen. Daarom is de stoot groter.</p>
<div data-uh-anim="im-stoppen-terug"></div>`,
    meer: `<p>Dit verklaart waar de druk van een gas vandaan komt.</p>
<p>Een gas bestaat uit moleculen die alle kanten op vliegen. Ze botsen de hele tijd tegen de wand en kaatsen terug. Elke botsing geeft de wand een klein stootje. De impuls van het molecuul verandert daarbij met twee keer m·v, omdat het terugkaatst.</p>
<p>Eén stootje merk je niet. Maar er botsen elke seconde ontelbaar veel moleculen. Al die stootjes samen voelen als een gelijkmatige kracht op de wand. Kracht per oppervlakte is druk.</p>
<p>Maak je het gas warmer, dan gaan de moleculen sneller. Ze botsen harder én vaker. De druk stijgt.</p>
<div data-uh-anim="im-gasdruk"></div>`,
    voorkennis: [{ stap: 'im-richting', tekst: 'Impuls heeft een richting', waarom: 'Daar staat hoe je een richting aangeeft met plus en min.' }]
  },
  'st-airbag': {
    snap: `<p>Bij een botsing moet je hoofd van een bepaalde snelheid naar stilstand. De verandering van impuls ligt daarmee vast. Die kun je niet kleiner maken.</p>
<p>Wat je wel kunt kiezen, is de tijd waarin dat gebeurt. Kracht maal tijd is steeds hetzelfde getal. Wordt de tijd langer, dan wordt de kracht kleiner.</p>
<p>Voorbeeld: iemand moet 600 kg m/s aan impuls kwijt.</p>
<div class="tabelvak"><table><thead><tr><th>Remtijd</th><th>Kracht</th></tr></thead><tbody>
<tr><td>0,010 s (hard)</td><td>60 000 N</td></tr>
<tr><td>0,10 s (zacht)</td><td>6000 N</td></tr></tbody></table></div>
<p>De kracht is hier de gemiddelde kracht. Tien keer zo lang betekent tien keer zo weinig kracht.</p>
<p>In de grafiek: de oppervlakte moet gelijk blijven. Maak je de bult breder, dan moet hij lager worden.</p>
<div data-uh-anim="breder-en-lager"></div>`,
    meer: `<p>Dit idee zit in bijna alles wat met veiligheid te maken heeft:</p>
<ul><li>een <b>kreukelzone</b> vouwt in en geeft de auto meer tijd om te stoppen;</li>
<li>een <b>fietshelm</b> heeft schuim dat indeukt;</li>
<li>een <b>valmat</b> en een <b>klimtouw</b> rekken mee;</li>
<li>je <b>buigt je knieën</b> als je van een muurtje springt.</li></ul>
<p>Een airbag doet nog iets tweeds. Hij verdeelt de kracht over je hele gezicht en borst, in plaats van over de rand van het stuur. Dezelfde kracht op een groter oppervlak geeft een kleinere druk. Dat is een ander effect dan de langere tijd, maar het werkt mee.</p>
<p>Daarom is een helm na één val niet meer veilig: het schuim is ingedeukt en kan de tijd niet nog eens verlengen.</p>
<div data-uh-anim="im-meertijd"></div>`,
    voorkennis: [{ stap: 'st-oppervlakte', tekst: 'Oppervlakte onder de grafiek', waarom: 'Daar staat waarom de oppervlakte onder het (F,t)-diagram de stoot is.' }]
  },

  /* ---------- Energie bij botsingen ---------- */
  'en-elastisch': {
    snap: `<p>Bij elke botsing worden de voorwerpen even ingedrukt. Bewegingsenergie wordt dan omgezet in veerenergie. De vraag is wat er daarna gebeurt.</p>
<ul><li>Veert alles volledig terug, dan komt alle energie terug als beweging. Dat is <b>volkomen elastisch</b>.</li>
<li>Blijft er een deuk achter, of wordt iets warm, dan is een deel van de energie niet teruggekomen.</li></ul>
<p>"De bewegingsenergie blijft gelijk" gaat over het <b>totaal</b> van de twee voorwerpen samen. De energie van elk voorwerp apart mag wel veranderen. Het ene kan energie doorgeven aan het andere.</p>
<p>Tijdens de botsing zelf is de bewegingsenergie even lager: een deel zit dan in de ingedrukte veer. Je vergelijkt daarom het moment vóór met het moment na de botsing.</p>
<div data-uh-anim="im-indrukken"></div>`,
    meer: `<p>Een volkomen elastische botsing tussen gewone voorwerpen bestaat niet echt. Je <b>hoort</b> twee stalen kogels tegen elkaar tikken. Geluid is energie. Die is dus uit de beweging verdwenen. Ook worden de kogels een heel klein beetje warm.</p>
<p>Laat een stuiterbal vallen: hij komt elke keer iets minder hoog. Bij elke stuit gaat een paar procent van de energie verloren.</p>
<p>Op de schaal van atomen bestaan volkomen elastische botsingen wel. Moleculen in een gas botsen miljarden keren per seconde tegen elkaar. Zou daarbij telkens bewegingsenergie verdwijnen, dan zou het gas vanzelf afkoelen en stilvallen. Dat gebeurt niet.</p>
<div data-uh-anim="im-stuiterbal"></div>`
  },
  'en-niet-elastisch': {
    snap: `<p>De bewegingsenergie die verdwijnt, is niet weg. Ze zit ergens anders:</p>
<ul><li>in <b>warmte</b>: de voorwerpen worden iets warmer;</li>
<li>in <b>vervorming</b>: een deuk die blijft;</li>
<li>in <b>geluid</b>: de klap die je hoort.</li></ul>
<p>Waarom kan energie zo "weglekken" en impuls niet? Energie kan van vorm veranderen. Impuls heeft maar één vorm: massa maal snelheid. De krachten bij de botsing werken tussen A en B. Wat A verliest, krijgt B. Er is geen derde partij waar de impuls heen kan.</p>
<p>Voorbeeld: A (2 kg, 3 m/s) botst op een stilstaande B (2 kg) en ze gaan samen verder met 1,5 m/s.</p>
<p class="uh-som">E<sub>k</sub> vóór = ½ × 2 × 3² = 9 J &nbsp;&nbsp; E<sub>k</sub> na = ½ × 4 × 1,5² = 4,5 J</p>
<p>De helft van de bewegingsenergie is omgezet.</p>
<div data-uh-anim="im-lekken"></div>`,
    meer: `<p>Waarom gaat bij samen verder niet <b>alle</b> bewegingsenergie verloren? Omdat de impuls dat verbiedt.</p>
<p>Na de botsing moet de totale impuls dezelfde zijn als ervoor. Is die niet nul, dan moeten de voorwerpen na de botsing nog bewegen. En wat beweegt, heeft bewegingsenergie. Die energie kan dus niet verdwijnen.</p>
<p>"Samen verder" is de botsing waarbij precies het maximum verloren gaat dat de impuls toelaat. De voorwerpen bewegen daarna niet meer ten opzichte van elkaar. Wat overblijft, is alleen de beweging van het geheel.</p>
<p>Alleen als de totale impuls nul is, kan alle bewegingsenergie verdwijnen. Dan staat na de botsing alles stil.</p>
<div data-uh-anim="im-verbod"></div>`,
    voorkennis: [{ stap: 'bo-samen', tekst: 'Samen verder', waarom: 'Daar reken je de snelheid na zo’n botsing uit.' }]
  },
  'en-slinger': {
    snap: `<p>De truc is dat je het in twee delen knipt. In elk deel geldt een andere behoudswet.</p>
<div class="tabelvak"><table><thead><tr><th>Deel</th><th>Wat geldt</th></tr></thead><tbody>
<tr><td>1. Inslag</td><td>impulsbehoud</td></tr>
<tr><td>2. Zwaaien</td><td>energiebehoud</td></tr></tbody></table></div>
<p>Bij de inslag mag je geen energiebehoud gebruiken: daar gaat veel bewegingsenergie verloren. Bij het zwaaien mag je geen impulsbehoud gebruiken: het touw trekt aan het blok.</p>
<p>Je rekent van achter naar voren. Een voorbeeld: een kogel van 0,010 kg, een blok van 0,99 kg, en het blok komt 0,20 m omhoog.</p>
<ol><li>Zwaaien: ½·v² = g·h, dus de snelheid vlak na de inslag is √(2 × 9,81 × 0,20) = 2,0 m/s.</li>
<li>Inslag: 0,010 × v<sub>kogel</sub> = (0,010 + 0,99) × 2,0, dus v<sub>kogel</sub> = 200 m/s.</li></ol>
<div data-uh-anim="im-ballistisch"></div>`,
    meer: `<p>Hoeveel energie gaat er bij de inslag verloren? Reken het uit voor het voorbeeld.</p>
<ul><li>Kogel vóór de inslag: ½ × 0,010 × 200² = 200 J</li>
<li>Blok met kogel vlak erna: ½ × 1,00 × 2,0² = 2,0 J</li></ul>
<p>Er is 99% van de bewegingsenergie omgezet in warmte en vervorming. Dat komt doordat het blok zoveel zwaarder is dan de kogel.</p>
<p>Zou je voor de hele proef energiebehoud gebruiken, dan vind je een snelheid van maar 20 m/s voor de kogel: tien keer te weinig.</p>
<p>De ballistische slinger is bedacht in 1742. Tot er snelle elektronica bestond, was het de enige manier om de snelheid van een kogel te meten. Het apparaat maakt van een snelle beweging die je niet kunt volgen een langzame die je met een liniaal kunt meten.</p>
<div data-uh-anim="im-negenennegentig"></div>`,
    voorkennis: [{ stap: 'bo-samen', tekst: 'Samen verder', waarom: 'De inslag van de kogel in het blok is een botsing waarbij ze samen verder gaan.' }]
  },
  'en-wieg': {
    snap: `<p>Reken het na. Elke kogel heeft massa m. Je laat twee kogels los. Ze komen aan met snelheid v. Vóór de klap is de impuls 2·m·v en de bewegingsenergie 2 × ½·m·v² = m·v².</p>
<p>Vergelijk twee mogelijke uitkomsten: er schieten twee kogels weg met snelheid v, of er schiet één kogel weg met 2·v.</p>
<div class="tabelvak"><table><thead><tr><th>Weg</th><th>Impuls</th><th>Energie</th></tr></thead><tbody>
<tr><td>2 met v</td><td>2·m·v</td><td>m·v²</td></tr>
<tr><td>1 met 2·v</td><td>2·m·v</td><td>2·m·v²</td></tr></tbody></table></div>
<p>De impuls klopt bij allebei. Bij één snelle kogel zou de energie verdubbelen. Dat kan niet: er komt nergens energie bij.</p>
<p>Het verschil komt door het kwadraat. In de impuls telt de snelheid één keer mee, in de energie twee keer. Een dubbele snelheid geeft een dubbele impuls, maar een viervoudige energie.</p>
<div data-uh-anim="im-tweekogels"></div>`,
    meer: `<p>Waarom schieten er precies evenveel kogels weg? De twee behoudswetten leggen dat niet helemaal vast. Bij vijf kogels zijn er meer uitkomsten te bedenken waarbij impuls en energie allebei kloppen.</p>
<p>Het echte antwoord zit in hoe de klap door de rij gaat. De kogels hangen net niet strak tegen elkaar. De klap is daardoor een reeks losse botsingen, steeds tussen twee gelijke kogels. Bij zo'n botsing ruilen de twee van snelheid: de ene staat stil, de andere gaat verder.</p>
<ol><li>De losgelaten kogel raakt de eerste stilstaande kogel en staat zelf stil.</li>
<li>Die geeft de snelheid door aan de volgende, en zo verder door de rij.</li>
<li>De laatste kogel heeft geen buurman meer en zwaait weg.</li></ol>
<p>Laat je twee kogels los, dan komen er vlak na elkaar twee van zulke klappen door de rij. Er zwaaien er dan ook twee weg.</p>
<p>Na een tijd bewegen alle kogels een beetje mee. De botsingen zijn niet volkomen elastisch.</p>
<div data-uh-anim="im-doorgeven"></div>`,
    voorkennis: [{ stap: 'bo-veer', tekst: 'Met een veer', waarom: 'Daar staat waarom twee gelijke voorwerpen bij een elastische botsing van snelheid ruilen.' }]
  },

  /* ---------- Twee dimensies ---------- */
  'td-recht': {
    snap: `<p>Dit is dezelfde botsing als die van de twee gelijke karretjes met een veer. Biljartballen zijn hard en veerkrachtig: de botsing is bijna volkomen elastisch.</p>
<p>Bij gelijke massa's en een elastische botsing ruilen de voorwerpen van snelheid. De witte bal geeft alles door. De gele bal gaat weg met de snelheid die de witte had.</p>
<p>"Precies in het midden" betekent: de witte bal beweegt langs de lijn die de twee middelpunten verbindt. De kracht bij de botsing werkt ook langs die lijn. Er is dan niets dat een bal opzij duwt. Alles blijft op één rechte lijn.</p>
<p>In de volgende stap raakt de witte bal de gele niet in het midden. Dan komt er een richting bij.</p>
<div data-uh-anim="im-vol"></div>`,
    voorkennis: [{ stap: 'bo-veer', tekst: 'Met een veer', waarom: 'Daar staat waarom twee gelijke voorwerpen bij een elastische botsing van snelheid ruilen.' }]
  },
  'td-schuin': {
    snap: `<p>Twee gladde ballen kunnen maar op één manier op elkaar duwen: loodrecht op het raakpunt. Die richting is de lijn door de twee middelpunten.</p>
<p>De gele bal lag stil. Hij krijgt een kracht langs die lijn. Hij kan dus alleen in die richting wegrollen. De richting waarin de witte bal aankwam, doet er voor de gele bal niet toe. Alleen de plek waar hij geraakt wordt telt.</p>
<p>De witte bal krijgt een even grote kracht de andere kant op. Die duwt hem opzij, weg van de gele bal. Zijn snelheid langs de lijn door de middelpunten geeft hij af. Zijn snelheid dwars daarop houdt hij.</p>
<p>Hoe schuiner je raakt, hoe minder de gele bal meekrijgt en hoe meer de witte bal doorloopt.</p>
<div data-uh-anim="im-schuin"></div>`,
    meer: `<p>Biljarters en poolspelers gebruiken dit om te mikken. Ze richten niet op de bal zelf, maar op een denkbeeldige bal.</p>
<ol><li>Trek in gedachten een lijn van het doel (de pocket) door het midden van de bal die je wilt raken.</li>
<li>Leg op die lijn, tegen de achterkant van die bal aan, een denkbeeldige bal.</li>
<li>Speel de witte bal zo dat hij precies op de plek van de denkbeeldige bal uitkomt.</li></ol>
<p>Op het moment van raken ligt de lijn door de middelpunten dan precies in de richting van het doel. En langs die lijn rolt de geraakte bal weg.</p>
<p>In het echt speelt ook de draaiing van de bal mee. Daarmee kan een speler de baan van de witte bal na de botsing veranderen.</p>
<div data-uh-anim="im-mikken"></div>`
  },
  'td-vector': {
    snap: `<p>Een vector is een pijl: hij heeft een grootte en een richting. Pijlen tel je op door ze <b>kop aan staart</b> te leggen. De pijl van het begin van de eerste naar de punt van de laatste is de som.</p>
<p>Impulsbehoud in twee richtingen betekent: leg de pijlen p₁ en p₂ van na de botsing kop aan staart. Je komt dan precies uit bij de punt van de pijl van vóór de botsing. De drie pijlen vormen een driehoek.</p>
<div data-uh-anim="kop-aan-staart"></div>
<p>Let op: je mag de <b>groottes</b> niet zomaar optellen. Stel dat de impuls vóór de botsing 3,0 kg m/s is. Na de botsing kunnen de twee impulsen 2,4 en 1,8 kg m/s zijn. Samen is dat 4,2: meer dan 3,0. Toch klopt het, omdat ze in verschillende richtingen wijzen.</p>`,
    meer: `<p>Waarom staan de twee pijlen loodrecht op elkaar? Dat volgt uit de twee behoudswetten samen.</p>
<ol><li><b>Impulsbehoud:</b> de pijlen p₁ en p₂ vormen met de pijl van vóór de botsing een driehoek.</li>
<li><b>Energiebehoud:</b> bij gelijke massa's geldt v₀² = v₁² + v₂². Voor de impulsen betekent dat: p² = p₁² + p₂².</li></ol>
<p>De tweede regel is de stelling van Pythagoras. Die geldt alleen in een driehoek met een rechte hoek. De hoek tussen p₁ en p₂ is dus 90°.</p>
<p>Controleer het met de getallen hierboven: 2,4² + 1,8² = 5,76 + 3,24 = 9,0 = 3,0².</p>
<p>Natuurkundigen gebruiken dit bij botsingen tussen deeltjes. Vliegen twee deeltjes na een botsing onder 90° uit elkaar, dan waren ze even zwaar.</p>
<div data-uh-anim="im-negentig"></div>`,
    voorkennis: [{ naar: '../krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Daar oefen je met het optellen van pijlen. Voor impulsen werkt het hetzelfde.' }]
  },

  vervolg: [
    { naar: '../gravitatielab/index.html', tekst: 'Gravitatie', waarom: 'Bij de zwaartekrachtslinger wisselen een sonde en een planeet impuls uit, zonder elkaar te raken.' },
    { naar: '../kern-deeltjesprocessen/index.html', tekst: 'Kern- en deeltjesprocessen', waarom: 'Daar gebruik je behoudswetten om te bepalen welke processen tussen deeltjes mogelijk zijn.' },
    { naar: '../gaslab.html', tekst: 'Gassen en druk', waarom: 'De druk van een gas komt door moleculen die tegen de wand botsen.' },
    { naar: '../../hoger-onderwijs/rotatie/index.html', tekst: 'Draaien van starre lichamen', waarom: 'Hoger onderwijs: ook bij draaien blijft er een soort impuls behouden.' }
  ]
};

/* Verklarende animaties bij de hulpknoppen (issue #2266, ronde 5). Elk bestand heeft een rekenmodel zonder DOM;
   de getallen zijn vastgelegd in bronnen/tests/impuls-animaties.test.mjs.
   Getallen die ook in de hulptekst staan (600 kg m/s, 3,0 en 2,4 en 1,8 kg m/s) bewaakt de test. */
overboekAnimatie('overboeking');
strijkAnimatie('platstrijken');
rekAnimatie('breder-en-lager');
vectorAnimatie('kop-aan-staart');
