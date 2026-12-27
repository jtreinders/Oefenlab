/* Energie bij reacties — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { omwegAnimatie } from './omweg.js';
/* Animatie (issue #2266, ronde 6) */
omwegAnimatie('omweg');

export const HULP = {
  'b-effect': {
    snap: `<p>Veel leerlingen denken dat er bij het <b>breken</b> van een binding energie vrijkomt. Het is andersom. Twee magneten uit elkaar trekken kost moeite. Laat je ze naar elkaar toe klikken, dan komt er energie vrij.</p>
<p>Een voorbeeld: H₂ + Cl₂ → 2 HCl.</p>
<p class="uh-som">verbreken: H–H 436 kJ en Cl–Cl 242 kJ → kost 678 kJ<br>vormen: 2 × H–Cl 431 kJ → levert 862 kJ<br>verschil: 862 − 678 = 184 kJ blijft over</p>
<p>Er komt meer uit dan erin ging. Deze reactie geeft dus warmte. Is het verbreken duurder dan het vormen oplevert, dan moet je energie blijven toevoeren.</p>`,
    meer: `<p>De getallen in het voorbeeld heten <b>bindingsenergieën</b>. Voor veel bindingen staan ze in Binas. Je kunt er een reactiewarmte mee schatten.</p>
<p>Schatten, want voor bijvoorbeeld C–H is het een gemiddelde. Een C–H-binding in methaan is niet precies even sterk als die in ethanol. Ook gelden de getallen alleen voor gassen: bij een vloeistof moet je eerst nog de moleculen van elkaar losmaken.</p>
<p>Voor een nauwkeurig antwoord gebruik je daarom vormingswarmten. Die zijn voor elke stof apart bepaald.</p>`
  },
  'b-exo': {
    snap: `<p>Waarom is ΔE <b>negatief</b> als er juist warmte bij komt? Het hangt af van wiens portemonnee je bekijkt.</p>
<ul><li>ΔE gaat over de <b>stoffen</b>. Zij raken energie kwijt: min.</li>
<li>De <b>omgeving</b> krijgt die energie. Daar stijgt de temperatuur.</li></ul>
<p>In een diagram lees je het zo. Begin links bij de beginstoffen en ga naar rechts. Kom je lager uit, dan is er onderweg energie afgegeven.</p>
<p class="uh-som">ΔE = eind − begin, bijvoorbeeld 40 − 100 = −60 kJ</p>
<p><b>Exo</b> betekent naar buiten, zoals in het Engelse exit.</p>`,
    meer: `<p>Exotherm is niet hetzelfde als heftig. Een handwarmer bevat ijzerpoeder dat met zuurstof reageert. Dat gaat urenlang en geeft een prettige warmte. Verbrand je hetzelfde ijzer als staalwol in zuivere zuurstof, dan vliegen de vonken eraf.</p>
<p>Per gram ijzer komt er ongeveer evenveel energie vrij. Het verschil zit in de <b>snelheid</b>. ΔE zegt hoeveel energie er vrijkomt, niet hoe snel.</p>
<p>Ook vergelijken per kilogram is nuttig. Voor een brandstof die je moet meedragen, telt vooral hoeveel energie er in een kilo zit.</p>`
  },
  'b-endo': {
    snap: `<p><b>Endo</b> betekent naar binnen. De stoffen nemen energie op, dus hun eigen energie stijgt.</p>
<p class="uh-som">ΔE = eind − begin, bijvoorbeeld 130 − 50 = +80 kJ</p>
<p>Waar komt die energie vandaan? Uit de omgeving. Dat kan een oven zijn, licht of elektrische stroom.</p>
<p>Een voorbeeld uit de keuken: zuiveringszout in een cake. In de warme oven ontleedt het en ontstaat er CO₂, dat het deeg laat rijzen. Haal je de cake uit de oven, dan stopt de ontleding. Zo herken je een endotherme reactie vaak: stopt de toevoer van energie, dan stopt de reactie.</p>`,
    meer: `<p>Er zijn endotherme reacties die toch vanzelf gaan bij kamertemperatuur. Doe een schep zuiveringszout in een oplossing van citroenzuur. Het bruist hard, en de beker wordt <b>koud</b>. De stoffen halen de energie uit het water zelf.</p>
<p>Hoe kan dat, als de producten hoger in energie liggen? Er ontstaat een gas, dat zich door de hele kamer verspreidt. Energie is dus niet het enige dat bepaalt of iets vanzelf gaat. De spreiding van deeltjes en energie telt ook mee. In het hoger onderwijs heet dat <b>entropie</b>.</p>`,
    voorkennis: [{ stap: 'b-exo', tekst: 'Stap: Exotherm', waarom: 'Daar staat hoe je het teken van ΔE bepaalt.' }]
  },
  'b-activering': {
    snap: `<p>Je wilt een bal van een hoge vallei naar een lage vallei rollen. Er ligt een heuvel tussen. Je moet de bal eerst omhoog duwen. Daarna rolt hij vanzelf en komt er meer energie vrij dan je erin stopte.</p>
<ul><li>De duw is de <b>activeringsenergie</b>.</li>
<li>De top van de heuvel is de <b>geactiveerde toestand</b>. De oude bindingen zijn half los, de nieuwe half gevormd.</li>
<li>Het hoogteverschil tussen de valleien is ΔE.</li></ul>
<p>Waarom gaat het daarna vanzelf door? De energie die de eerste moleculen afgeven, duwt de volgende over de heuvel.</p>`,
    meer: `<p>Niet elk molecuul heeft evenveel energie. In een gas bewegen sommige langzaam en andere heel snel. Alleen de snelste komen over de heuvel.</p>
<p>Verwarm je het mengsel, dan verschuift die verdeling. Het deel dat genoeg energie heeft, groeit veel harder dan de temperatuur zelf. Vaak verdubbelt de reactiesnelheid al bij tien graden erbij.</p>
<p>Een hoge heuvel is soms een geluk. Hout, benzine en ook jijzelf zouden volgens het energiediagram met zuurstof tot CO₂ en water moeten reageren. Dat gebeurt bij kamertemperatuur niet, omdat de activeringsenergie te hoog is.</p>`,
    voorkennis: [{ naar: '../reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar zie je botsende deeltjes en wat temperatuur daarmee doet.' }]
  },
  'b-kat': {
    snap: `<p>Terug naar de bal en de heuvel. Een katalysator duwt niet harder. Hij graaft een <b>tunnel</b>.</p>
<ul><li>De beginvallei ligt nog op dezelfde hoogte.</li><li>De eindvallei ook.</li><li>Alleen de weg ertussen is lager.</li></ul>
<p>Er komen nu veel meer moleculen aan de overkant, dus de reactie gaat sneller. Maar elk molecuul levert precies evenveel energie op als zonder katalysator.</p>
<p>De katalysator doet onderweg wel mee: de stoffen hechten eraan of vormen er even een tussenproduct mee. Aan het eind is hij weer vrij. Daarom staat hij niet in de reactievergelijking.</p>`,
    meer: `<p>De lagere weg is er in <b>beide</b> richtingen. Bij een evenwichtsreactie versnelt een katalysator dus de heenreactie en de teruggaande reactie even sterk. Het evenwicht wordt eerder bereikt, maar ligt op dezelfde plek. Meer product krijg je er niet door.</p>
<p>Toch is een katalysator in een fabriek veel waard. De temperatuur kan omlaag. Dat scheelt brandstof, en bij een exotherme evenwichtsreactie geeft een lagere temperatuur ook nog meer product.</p>
<p>In je lichaam doen enzymen dit werk. Sommige versnellen een reactie meer dan een miljoen keer.</p>`,
    voorkennis: [{ stap: 'b-activering', tekst: 'Stap: Activeringsenergie', waarom: 'Daar staat wat de heuvel in het diagram betekent.' }]
  },
  'w-vorming': {
    snap: `<p>Bij elke vormingswarmte hoort één vaste reactie: <b>uit de elementen</b>, en precies <b>1 mol</b> van de stof.</p>
<p>Voor methanol is dat:</p>
<p class="uh-som">C(s) + 2 H₂(g) + ½ O₂(g) → CH₃OH(l)<br>Ef = −2,39 × 10⁵ J mol⁻¹</p>
<p>Er mag dus een ½ voor O₂ staan. Rechts moet 1 staan.</p>
<p>Waarom is Ef van een element 0? "Zuurstof maken uit zuurstof" is geen reactie. Er verandert niets. Zie het als zeeniveau op een kaart: een afgesproken nulpunt van waaruit je alle hoogten meet.</p>`,
    meer: `<p>De meeste vormingswarmten zijn negatief: de stof ligt lager dan de losse elementen. Er zijn uitzonderingen.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>Ef (× 10⁵ J mol⁻¹)</th></tr></thead><tbody>
<tr><td>ethyn, C₂H₂(g)</td><td>+2,27</td></tr><tr><td>ozon, O₃(g)</td><td>+1,43</td></tr></tbody></table></div>
<p>Zulke stoffen zitten vol energie en kunnen heftig uiteenvallen. Een gasfles met ethyn moet daarom voorzichtig worden behandeld.</p>
<p>Ozon bestaat uit één element en toch is Ef niet 0. De afspraak geldt alleen voor de <b>stabielste vorm</b> van een element. Voor zuurstof is dat O₂, voor koolstof grafiet en niet diamant.</p>`
  },
  'w-hess': {
    snap: `<p>Je loopt van een dorp op 300 m naar een dorp op 100 m. Of je nu direct gaat of eerst via zeeniveau: je eindigt 200 m lager.</p>
<p>Bij een reactie zijn de elementen het zeeniveau.</p>
<ol><li><b>Beginstoffen → elementen.</b> Dit is vormen in de omgekeerde richting. Het teken draait om: −Ef.</li>
<li><b>Elementen → producten.</b> Dit is gewoon vormen: +Ef.</li></ol>
<div data-uh-anim="omweg"></div>
<p>Tel je die twee op, dan krijg je: Ef van de producten min Ef van de beginstoffen. De min in de formule komt dus van stap 1.</p>
<p>Ef geldt per mol. Staat er een 3 voor een stof, dan telt zijn Ef drie keer.</p>`,
    meer: `<p>De wet is handig als je een reactie niet kunt meten. Probeer maar eens ethanol te maken uit grafiet, waterstof en zuurstof. Dat lukt niet in één stap. Toch staat de vormingswarmte in Binas.</p>
<p>Men verbrandt ethanol in een calorimeter en meet de warmte. De vormingswarmten van CO₂ en H₂O zijn bekend. Er is dan nog één onbekende in de vergelijking, en die reken je uit.</p>
<p>Waarom móet de wet kloppen? Stel dat de ene route meer energie opleverde dan de andere. Dan kon je rondjes blijven lopen: heen langs de ene weg, terug langs de andere, en elke ronde energie overhouden. Dat is in strijd met behoud van energie.</p>`,
    voorkennis: [{ stap: 'w-vorming', tekst: 'Stap: Vormingswarmte', waarom: 'Daar staat wat Ef betekent en waarom elementen 0 zijn.' }]
  },
  'w-voorbeeld': {
    snap: `<p>Nog een keer, met een andere reactie en in kleinere stappen: de verbranding van methanol.</p>
<p class="uh-som">2 CH₃OH(l) + 3 O₂(g) → 2 CO₂(g) + 4 H₂O(l)</p>
<ol><li><b>Producten</b> (alles × 10⁵): 2 × −3,935 + 4 × −2,86 = −7,87 − 11,44 = −19,31.</li>
<li><b>Beginstoffen</b>: 2 × −2,39 + 3 × 0 = −4,78.</li>
<li><b>Verschil</b>: −19,31 − (−4,78) = −19,31 + 4,78 = −14,53.</li>
<li><b>Per mol</b>: dit was voor 2 mol methanol. −14,53 / 2 = −7,27.</li></ol>
<p>Dus −7,27 × 10⁵ J per mol methanol. Zet het getal van de beginstoffen altijd tussen haakjes. Min een negatief getal wordt plus.</p>`,
    voorkennis: [{ stap: 'w-hess', tekst: 'Stap: De wet van Hess', waarom: 'Daar staat waarom je de beginstoffen eraf trekt.' }]
  },
  'w-water': {
    snap: `<p>Stoom en water van 100 °C zijn even heet. Toch geeft stoom een veel ergere brandwond. Op je huid wordt stoom eerst water, en daarbij komt extra energie vrij.</p>
<p>Zo is het ook bij een verbranding. Eindigt het water als vloeistof, dan is die extra energie ook afgegeven. ΔE is dan negatiever.</p>
<p>Welke moet je kiezen? Lees de vraag.</p>
<ul><li>Staat er (l) of (g) in de vergelijking? Neem die.</li>
<li>Gaat het om de verbrandingswarmte uit een tabel, dan is het water vloeibaar.</li>
<li>Gaat het om hete uitlaatgassen, dan is het water damp.</li></ul>`,
    meer: `<p>Een moderne cv-ketel gebruikt dit. In een oude ketel verdween de waterdamp met de hete rook door de schoorsteen. In een <b>HR-ketel</b> stromen de rookgassen langs het koude water dat terugkomt uit de radiatoren. De damp condenseert en geeft zijn warmte af. Daarom heeft zo'n ketel een afvoerslang voor water.</p>
<p>Op zo'n ketel staat soms een rendement van 107%. Dat kan natuurlijk niet. Men deelt dan door de energie waarbij het water als damp ontstaat. Reken je met vloeibaar water, dan kom je onder de 100% uit.</p>`,
    voorkennis: [{ stap: 'w-hess', tekst: 'Stap: De wet van Hess', waarom: 'Daar staat hoe Ef van water in de berekening meetelt.' }]
  },
  'w-co2': {
    snap: `<p>Het gaat om de prijs in CO₂ voor elke MJ warmte. Je hebt twee getallen nodig, allebei voor <b>1 mol brandstof</b>.</p>
<ol><li>Hoeveel gram CO₂ ontstaat er? Tel de C-atomen in de brandstof en vermenigvuldig met 44,01.</li>
<li>Hoeveel MJ komt er vrij? Deel de joules door 10⁶ en laat het minteken weg.</li>
<li>Deel gram door MJ.</li></ol>
<p>Een voorbeeld: methanol, CH₃OH, met −7,27 × 10⁵ J per mol.</p>
<p class="uh-som">CO₂: 1 × 44,01 = 44,01 g<br>energie: 0,727 MJ<br>44,01 / 0,727 = 60,5 g per MJ</p>`,
    meer: `<p>Waarom verschilt het per brandstof? Een brandstof bevat C en H. Beide leveren energie, maar alleen C geeft CO₂. H wordt water. Hoe meer H per C, hoe gunstiger.</p>
<p>Zuivere koolstof, ongeveer wat steenkool is, heeft helemaal geen H:</p>
<p class="uh-som">44,01 g / 0,3935 MJ = 112 g per MJ</p>
<p>Dat is meer dan twee keer zoveel als aardgas. Bij methanol uit het voorbeeld hierboven zit al een O in het molecuul. Een deel van de verbranding is dan als het ware al gebeurd. Daardoor levert het minder energie bij evenveel CO₂.</p>`
  },
  'w-calorimeter': {
    snap: `<p>Er zijn twee rekenstappen, met twee verschillende massa's. Daar gaat het vaak mis.</p>
<ul><li>In Q = c·m·ΔT is m de massa van het <b>water</b>, in kg.</li>
<li>Voor het aantal mol gebruik je de massa van de <b>stof</b>, in gram.</li></ul>
<p>Een voorbeeld met eigen getallen: 1,20 g van een stof (M = 60,0 g/mol) reageert. 200 g water wordt 3,5 °C warmer.</p>
<p class="uh-som">Q = 4,18 × 10³ × 0,200 × 3,5 = 2,93 × 10³ J<br>n = 1,20 / 60,0 = 0,0200 mol<br>2,93 × 10³ / 0,0200 = 1,46 × 10⁵ J per mol</p>
<p>Het water werd warmer, dus de stof gaf energie af: ΔE = −1,46 × 10⁵ J mol⁻¹.</p>`,
    meer: `<p>De energie op een voedingsetiket is ook zo gemeten, al reken je tegenwoordig met vaste gemiddelden. Het voedsel wordt gedroogd en in een stalen vat met zuivere zuurstof verbrand: een <b>bomcalorimeter</b>. Het vat staat in water.</p>
<p>Niet alleen het water wordt warm, ook het vat zelf. Daarom verbrandt men eerst een stof waarvan de verbrandingswarmte precies bekend is. Daaruit volgt hoeveel joule nodig is om het hele apparaat 1 °C op te warmen: de warmtecapaciteit.</p>
<p>De calorie komt hiervandaan: 1 calorie is de warmte die 1 gram water 1 °C warmer maakt, 4,18 J.</p>`
  },
  'w-rendement': {
    snap: `<p>Het rendement zegt welk deel nuttig is. Teken een balk voor alle energie die erin gaat en kleur het nuttige deel.</p>
<p><b>Rendement gevraagd:</b> er gaat 500 J in, 320 J is nuttig.</p>
<p class="uh-som">320 / 500 × 100% = 64%</p>
<p><b>Terugrekenen:</b> je hebt 2,0 MJ nuttig nodig en het rendement is 25%.</p>
<p class="uh-som">2,0 / 0,25 = 8,0 MJ moet erin</p>
<p>Controleer altijd de richting: wat erin gaat, is méér dan wat er nuttig uitkomt. Kom je bij terugrekenen lager uit, dan heb je vermenigvuldigd in plaats van gedeeld.</p>`,
    meer: `<p>Vaak zitten er meer omzettingen achter elkaar. Dan vermenigvuldig je de rendementen. Neem een elektrische fiets die je oplaadt met stroom uit een gascentrale.</p>
<div class="tabelvak"><table><thead><tr><th>stap</th><th>rendement</th></tr></thead><tbody>
<tr><td>centrale</td><td>50%</td></tr><tr><td>elektriciteitsnet</td><td>95%</td></tr><tr><td>opladen en accu</td><td>85%</td></tr><tr><td>motor</td><td>80%</td></tr></tbody></table></div>
<p class="uh-som">0,50 × 0,95 × 0,85 × 0,80 = 0,32 → 32%</p>
<p>De zwakste schakel telt het zwaarst. Restwarmte is niet altijd verloren: sommige centrales verwarmen er huizen mee. De warmte wordt dan een tweede nuttige opbrengst.</p>`
  },
  'h-enthalpie': {
    snap: `<p>Stel dat een reactie een gas maakt in een cilinder met een losse zuiger. Het gas duwt de zuiger omhoog. Daar gaat energie in zitten. Die energie komt niet als warmte vrij.</p>
<ul><li>De <b>inwendige energie</b> ΔU telt alles: warmte en dat duwen.</li>
<li>De <b>enthalpie</b> ΔH telt alleen de warmte, als de druk gelijk blijft.</li></ul>
<p>Bijna alles in een lab gebeurt in een open beker, bij de druk van de lucht. Wat je dan met een thermometer meet, is ΔH. Daarom staan in tabellen enthalpieën.</p>
<p>Ontstaat of verdwijnt er geen gas, dan wordt er niet geduwd en zijn de twee bijna gelijk.</p>`,
    meer: `<p>Het verschil is uit te rekenen. Voor gassen geldt:</p>
<p class="uh-som">ΔH = ΔU + Δn<sub>gas</sub>·R·T</p>
<p>Bij 298 K is R·T = 8,314 × 298 = 2,48 kJ per mol gas.</p>
<p>Neem de verbranding van methanol: CH₃OH(l) + 1½ O₂(g) → CO₂(g) + 2 H₂O(l). Er gaat 1½ mol gas in en er komt 1 mol uit. Δn = −½.</p>
<p class="uh-som">verschil: −½ × 2,48 = −1,24 kJ, op een totaal van −727 kJ</p>
<p>Dat is nog geen 0,2%. In een gesloten bomcalorimeter kan het gas niet duwen. Daar meet je ΔU, en met deze formule reken je om naar ΔH.</p>`,
    voorkennis: [{ stap: 'w-vorming', tekst: 'Stap: Vormingswarmte', waarom: 'De rekenwijze met ΔfH° is dezelfde als met Ef.' }]
  },
  'h-entropie': {
    snap: `<p>Een reactie gaat vanzelf als ΔG° negatief is. Twee dingen helpen daarbij: warmte afgeven (ΔH° negatief) en meer spreiding (ΔS° positief). De temperatuur bepaalt hoe zwaar ΔS° telt.</p>
<div class="tabelvak"><table><thead><tr><th>ΔH°</th><th>ΔS°</th><th>vanzelf</th></tr></thead><tbody>
<tr><td>−</td><td>+</td><td>altijd</td></tr><tr><td>+</td><td>−</td><td>nooit</td></tr>
<tr><td>+</td><td>+</td><td>bij hoge T</td></tr><tr><td>−</td><td>−</td><td>bij lage T</td></tr></tbody></table></div>
<p>Het omslagpunt ligt waar ΔG° = 0, dus T = ΔH° / ΔS°. Met verzonnen getallen, +50 kJ en +125 J/K:</p>
<p class="uh-som">T = 50 000 / 125 = 400 K</p>
<p>Zet ΔH° en ΔS° in dezelfde eenheid. De ene staat vaak in kJ, de andere in J.</p>`,
    meer: `<p>De formule geldt ook voor smelten. Voor ijs is ΔH° = 6,01 kJ/mol en ΔS° = 22,0 J/(mol·K).</p>
<p class="uh-som">T = 6010 / 22,0 = 273 K = 0 °C</p>
<p>Het smeltpunt is dus precies de temperatuur waarbij de winst aan spreiding opweegt tegen de energie die het kost.</p>
<p>Wat is entropie? Het is een maat voor het aantal manieren waarop deeltjes en energie verdeeld kunnen zijn. Een gas heeft er veel meer dan een vaste stof. Tel daarom eerst de gasdeeltjes: komen er bij, dan is ΔS° bijna altijd positief.</p>
<p>ΔG° zegt niets over snelheid. Een reactie met een negatieve ΔG° kan toch jaren stilliggen door een hoge activeringsenergie.</p>`,
    voorkennis: [{ stap: 'b-endo', tekst: 'Stap: Endotherm', waarom: 'Onder Leg me meer uit staat daar een endotherme reactie die toch vanzelf gaat.' }]
  },

  vervolg: [
    { naar: '../reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar zie je wat de activeringsenergie en een katalysator met de snelheid doen.' },
    { naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar gebruik je exotherm en endotherm om te voorspellen wat verwarmen doet.' },
    { naar: '../elektrochemielab/index.html', tekst: 'Elektrochemie', waarom: 'Daar wordt chemische energie elektrische energie, zonder omweg via warmte.' }
  ]
};
