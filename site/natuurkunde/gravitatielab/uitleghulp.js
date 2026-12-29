/* Gravitatie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import './hulpbeelden.js';
import '../../gedeeld/uitleghulp.js';
import { valAnimatie } from './vallen-en-wegbuigen.js';
import { overgangAnimatie } from './overgangsbaan.js';
import { perkAnimatie } from './perken.js';
import { tijdstapAnimatie } from './tijdstap.js';
import { treinAnimatie } from './bal-en-trein.js';

export const HULP = {
  /* ---------- Gravitatiekracht ---------- */
  'gk-alles': {
    snap: `<p>Gravitatie werkt niet alleen tussen de aarde en jou. Ze werkt tussen <b>alle</b> voorwerpen met massa: ook tussen jou en je stoel. Alleen merk je daar niets van, want de kracht is heel klein.</p>
<p>Een voorbeeld: twee bowlingballen van 7,0 kg, met de middelpunten 0,50 m uit elkaar.</p>
<p class="uh-som">F<sub>g</sub> = 6,67 × 10⁻¹¹ × 7,0 × 7,0 / 0,50² = 1,3 × 10⁻⁸ N</p>
<p>Dat is minder dan het gewicht van een stofje. De gravitatieconstante G is een heel klein getal. Je merkt gravitatie pas als minstens één van de massa's enorm is, zoals een planeet.</p>
<p>Let op r: dat is de afstand tussen de <b>middelpunten</b>, niet tussen de oppervlakken.</p>
<div data-uh-anim="gv-bowling"></div>`,
    meer: `<p>Hoe meet je zo'n kleine kracht? Dat lukte Henry Cavendish in 1798 als eerste.</p>
<p>Hij hing een staaf met twee kleine loden bollen aan een dunne draad. Daarnaast zette hij twee zware loden bollen. De kleine bollen werden een heel klein beetje aangetrokken. Daardoor draaide de staaf en de draad kreeg een lichte torsie (verdraaiing). Uit de hoek berekende hij de kracht.</p>
<p>Met die meting kon voor het eerst de massa van de aarde worden uitgerekend. Daarom heet de proef ook wel "het wegen van de aarde".</p>
<p>G is nog steeds de natuurconstante die we het minst nauwkeurig kennen: ongeveer vier cijfers.</p>
<div data-uh-anim="gv-cavendish"></div>`
  },
  'gk-derde-wet': {
    snap: `<p>Veel mensen denken: de aarde is zwaarder, dus de aarde trekt harder. Dat klopt niet. Kijk naar de formule: m en M staan er allebei in, als een product. Wissel je ze om, dan komt er hetzelfde uit.</p>
<p>Neem een appel van 0,10 kg die valt.</p>
<ul><li>De aarde trekt aan de appel met 1,0 N.</li>
<li>De appel trekt aan de aarde met 1,0 N.</li></ul>
<p>De krachten zijn gelijk. Het <b>gevolg</b> is verschillend, want a = F/m:</p>
<div class="tabelvak"><table><thead><tr><th>Voorwerp</th><th>Massa (kg)</th><th>a (m/s²)</th></tr></thead><tbody>
<tr><td>appel</td><td>0,10</td><td>9,8</td></tr>
<tr><td>aarde</td><td>6,0&nbsp;×&nbsp;10²⁴</td><td>1,6&nbsp;×&nbsp;10⁻²⁵</td></tr></tbody></table></div>
<p>De aarde beweegt dus ook naar de appel toe, maar onmeetbaar weinig.</p>
<div data-uh-anim="gv-appel"></div>`,
    meer: `<p>Bij twee hemellichamen met massa's die minder verschillen, zie je de beweging van allebei.</p>
<p>De aarde en de maan draaien samen om één punt: hun gemeenschappelijke zwaartepunt. Dat punt ligt ongeveer 4700 km van het middelpunt van de aarde. Dat is nog binnen de aarde. De aarde maakt daardoor elke maand een kleine "wiebel".</p>
<p>Sterrenkundigen gebruiken dit om planeten bij andere sterren te vinden. Een planeet zelf is te zwak om te zien. Maar de planeet trekt even hard aan de ster als de ster aan de planeet. De ster wiebelt daardoor een beetje. Die wiebel is te meten in het licht van de ster.</p>
<div data-uh-anim="gv-wiebel"></div>`
  },
  'gk-kwadraat': {
    snap: `<p>"In het kwadraat onder de deelstreep" betekent: je deelt door r × r. Wordt r groter, dan wordt de uitkomst snel kleiner.</p>
<div class="tabelvak"><table><thead><tr><th>Afstand</th><th>Kracht</th></tr></thead><tbody>
<tr><td>3 keer zo groot</td><td>3² = 9 keer zo klein</td></tr>
<tr><td>10 keer zo groot</td><td>10² = 100 keer zo klein</td></tr>
<tr><td>2 keer zo klein</td><td>2² = 4 keer zo groot</td></tr></tbody></table></div>
<p>Stappenplan voor zulke vragen:</p>
<ol><li>Schrijf op met welke factor r verandert.</li>
<li>Neem het kwadraat van die factor.</li>
<li>Wordt r groter, dan wordt F zoveel keer zo klein. Wordt r kleiner, dan zoveel keer zo groot.</li></ol>
<p>Verandert ook een massa, dan vermenigvuldig je daar gewoon mee: de massa's staan boven de deelstreep, zonder kwadraat.</p>
<div data-uh-anim="gv-factor"></div>`,
    meer: `<p>Waarom juist het kwadraat? Denk aan een lamp.</p>
<p>Het licht van een lamp verspreidt zich in alle richtingen. Op afstand r is het verdeeld over een bol met oppervlakte 4πr². Ga je twee keer zo ver weg staan, dan is die bol vier keer zo groot. Op elk stukje valt dan vier keer zo weinig licht.</p>
<p>Gravitatie "verdunt" op dezelfde manier met de afstand. Dat heet een <b>kwadratenwet</b>. De elektrische kracht tussen twee ladingen volgt precies dezelfde regel.</p>
<p>De kracht wordt nooit helemaal nul. Ook op een miljard kilometer trekt de zon nog aan een planeet. Daarom blijft Neptunus, dertig keer zo ver van de zon als de aarde, toch in zijn baan.</p>
<div data-uh-anim="gv-lamp"></div>`,
    voorkennis: [{ stap: 'gk-alles', tekst: 'Alles trekt aan alles', waarom: 'Daar staat de formule voor de gravitatiekracht.' }]
  },
  'gk-g': {
    snap: `<p>Je kent twee formules voor de kracht op een voorwerp aan het oppervlak:</p>
<ul><li>F<sub>z</sub> = m·g (uit de onderbouw)</li>
<li>F<sub>g</sub> = G·m·M/R² (nieuw)</li></ul>
<p>Het is dezelfde kracht. Zet ze dus aan elkaar gelijk. De massa m van het voorwerp staat aan beide kanten en valt weg:</p>
<p class="uh-som">m·g = G·m·M/R² &nbsp;→&nbsp; g = G·M/R²</p>
<p>g hangt dus alleen af van de planeet: zijn massa M en zijn straal R. Daarom valt alles even snel, zwaar of licht.</p>
<p>Voor een verzonnen planeet met M = 3,0 × 10²⁴ kg en R = 5,0 × 10⁶ m:</p>
<p class="uh-som">g = 6,67 × 10⁻¹¹ × 3,0 × 10²⁴ / (5,0 × 10⁶)² = 8,0 m/s²</p>
<p>Voor een punt op hoogte h vul je R + h in. Je meet altijd vanaf het middelpunt.</p>
<div data-uh-anim="gv-valversnelling"></div>`,
    meer: `<p>De waarde 9,8 m/s² is een gemiddelde. Op aarde verschilt g een beetje van plaats tot plaats.</p>
<ul><li>Aan de polen is g ongeveer 9,83 m/s², aan de evenaar 9,78 m/s². De aarde is iets afgeplat: aan de polen sta je dichter bij het middelpunt. Bovendien draai je aan de evenaar het hardst mee.</li>
<li>Boven zwaar gesteente is g iets groter dan boven licht gesteente of een holte.</li></ul>
<p>Die kleine verschillen zijn nuttig. Met een gevoelige g-meter zoekt men naar olie, gas en erts in de bodem. Satellieten meten zo ook hoeveel ijs er op Groenland verdwijnt: minder ijs betekent minder massa en dus een iets kleinere g.</p>
<div data-uh-anim="gv-afgeplat"></div>`
  },
  'gk-energie': {
    snap: `<p>Een negatieve energie lijkt vreemd. Het is een keuze voor waar je de nul legt.</p>
<p>Vergelijk het met een put in de grond. Noem de hoogte van het maaiveld 0. Dan is de bodem van de put −10 m. Er is niets "negatiefs" aan de put: het getal zegt alleen dat je 10 m moet klimmen om eruit te komen.</p>
<p>Bij gravitatie is afgesproken: E<sub>g</sub> = 0 als de voorwerpen oneindig ver uit elkaar zijn. Dichter bij de planeet zit je in de put: de energie is lager dan nul.</p>
<p>Een voorbeeld voor 1,0 kg op het aardoppervlak:</p>
<p class="uh-som">E<sub>g</sub> = −6,67 × 10⁻¹¹ × 1,0 × 5,97 × 10²⁴ / 6,37 × 10⁶ = −6,3 × 10⁷ J</p>
<p>Je moet er dus 63 miljoen joule in stoppen om die kilogram helemaal van de aarde los te maken.</p>
<div data-uh-anim="gv-put"></div>`,
    meer: `<p>Hoe past dit bij E<sub>z</sub> = m·g·h uit de onderbouw? Die formule is een benadering voor kleine hoogtes.</p>
<p>Bij m·g·h neem je aan dat de zwaartekracht onderweg even groot blijft. Dicht bij de grond klopt dat. Til je iets 100 m op, dan verandert g nog geen duizendste procent.</p>
<p>Ga je honderden kilometers omhoog, dan wordt de kracht onderweg merkbaar kleiner. Je hebt dan minder energie nodig dan m·g·h voorspelt. De formule met −G·m·M/r houdt daar rekening mee.</p>
<p>Belangrijk is dat alleen <b>verschillen</b> in energie betekenis hebben. Bij m·g·h ligt de nul op de grond, bij −G·m·M/r in het oneindige. Het verschil tussen twee hoogtes komt bij beide (dicht bij de grond) op hetzelfde uit.</p>
<div data-uh-anim="gv-mgh"></div>`
  },

  /* ---------- Newtons kanon ---------- */
  'nk-langzaam': {
    snap: `<p>De kogel doet twee dingen tegelijk:</p>
<ul><li>hij gaat <b>vooruit</b> met de snelheid die het kanon hem gaf;</li>
<li>hij <b>valt</b> omlaag door de gravitatie.</li></ul>
<p>Het is een horizontale worp, net als een bal die van een tafel rolt. Hoe harder de bal rolt, hoe verder van de tafel hij neerkomt. Maar hij valt altijd.</p>
<p>Dit is een gedachte-experiment van Isaac Newton. Zo'n berg en zo'n kanon bestaan niet, en lucht zou de kogel afremmen. Het gaat om het idee: wat gebeurt er als je steeds harder schiet?</p>
<div data-uh-anim="gv-worp"></div>`,
    meer: `<p>Newton tekende dit kanon rond 1687. Hij wilde laten zien dat een vallende appel en de maan in haar baan hetzelfde doen.</p>
<p>Vóór Newton dacht men dat er op aarde andere natuurwetten golden dan aan de hemel. Dingen op aarde vallen, hemellichamen draaien in cirkels: twee verschillende soorten beweging.</p>
<p>Het kanon verbindt die twee. Schiet langzaam: de kogel valt als een appel. Schiet snel genoeg: de kogel draait als de maan. Ertussen zit geen grens, alleen een hogere snelheid. Eén wet beschrijft dus allebei. Dat was een van de grote stappen in de natuurkunde.</p>
<div data-uh-anim="gv-appelmaan"></div>`
  },
  'nk-sneller': {
    snap: `<p>Op een plat vlak zou de kogel gewoon iets verder komen. Maar de aarde is een bol. Het oppervlak loopt van je weg naar beneden.</p>
<p>Terwijl de kogel valt, zakt ook de grond onder hem. De kogel moet daardoor verder vallen voordat hij iets raakt. Hij is langer onderweg en komt veel verder.</p>
<p>Vergelijk het met een bal die je van een heuvel af gooit, in de richting van de helling. De grond loopt met de bal mee omlaag. De bal komt verder dan op een vlak veld.</p>
<p>Hoe sneller de kogel, hoe meer hij van die kromming "profiteert".</p>
<div data-uh-anim="gv-kromming"></div>`
  },
  'nk-cirkel': {
    snap: `<p>Een satelliet in een baan <b>valt</b> de hele tijd. Hij komt alleen nooit dichterbij.</p>
<p>Reken het na op 400 km hoogte. Daar is g ongeveer 8,7 m/s². In één seconde valt de kogel dan ruim 4 m. In diezelfde seconde gaat hij 7,7 km vooruit. Over 7,7 km buigt een cirkel met de straal van die baan ook ruim 4 m omlaag.</p>
<div data-uh-anim="vallen-en-wegbuigen"></div>
<p>De kogel valt dus precies evenveel als de grond onder hem wegbuigt. Zijn hoogte blijft gelijk. Na een rondje is hij terug bij het kanon.</p>
<p>In de formule v = √(G·M/r) staat de massa van de kogel niet. Een bout en een ruimtestation hebben op dezelfde hoogte dezelfde snelheid.</p>`,
    meer: `<p>De snelheid volgt uit twee formules die je aan elkaar gelijk zet. De gravitatiekracht is de enige kracht, en die moet precies de middelpuntzoekende kracht leveren.</p>
<p class="uh-som">G·m·M/r² = m·v²/r &nbsp;→&nbsp; v² = G·M/r</p>
<p>Er valt nog iets op: r staat onder de deelstreep. Een satelliet in een <b>hogere</b> baan gaat dus <b>langzamer</b>. Het ISS (400 km) haalt 7,7 km/s. De maan, op 384 000 km, doet het met 1,0 km/s.</p>
<p>Is de snelheid niet precies goed voor een cirkel, dan valt de satelliet niet meteen neer. De baan wordt dan een ellips. Dat is een uitgerekte cirkel.</p>
<div data-uh-anim="gv-hogebaan"></div>`,
    voorkennis: [{ stap: 'cb-fmpz', tekst: 'Een kracht naar het midden', waarom: 'Daar staat wat de middelpuntzoekende kracht is.' }]
  },
  'nk-ellips': {
    snap: `<p>De kogel heeft nu meer snelheid dan nodig voor een cirkel. Volg hem een rondje:</p>
<ol><li>Hij gaat te snel om op dezelfde hoogte te blijven. Hij klimt weg van de aarde.</li>
<li>Tijdens het klimmen remt de gravitatie hem af, zoals een bal die omhoog gaat.</li>
<li>Aan de overkant is hij het verst weg en het langzaamst. Nu gaat hij te traag voor een cirkel op die hoogte.</li>
<li>Hij valt terug en wint weer snelheid.</li>
<li>Hij komt terug bij het kanon, met dezelfde snelheid als bij de start.</li></ol>
<p>De baan is een uitgerekte cirkel: een ellips. Het kanon is het punt dat het dichtst bij de aarde ligt.</p>
<div data-uh-anim="gv-uitgerekt"></div>`,
    meer: `<p>Ruimtevaartorganisaties gebruiken dit om een satelliet naar een hogere baan te brengen.</p>
<ol><li>De satelliet draait in een lage cirkelbaan. De motor geeft een korte stoot vooruit.</li>
<li>De baan wordt een ellips. Het punt van de stoot blijft het laagste punt. De overkant komt hoger te liggen.</li>
<li>Op het hoogste punt geeft de motor een tweede stoot. De baan wordt weer een cirkel, nu op de grote hoogte.</li></ol>
<div data-uh-anim="overgangsbaan"></div>
<p>Een stoot verandert dus vooral de <b>andere kant</b> van de baan. Wil een astronaut een voorwerp inhalen dat vóór hem in dezelfde baan vliegt, dan helpt gas geven niet: hij komt dan in een hogere, tragere baan en raakt juist achterop.</p>`,
    voorkennis: [{ stap: 'nk-cirkel', tekst: 'Precies snel genoeg: een cirkelbaan', waarom: 'Daar staat welke snelheid precies een cirkel geeft.' }]
  },
  'nk-ontsnappen': {
    snap: `<p>Bij een ellips keert de kogel steeds terug. Maak je de beginsnelheid groter, dan komt het verste punt steeds verder weg. Er is een snelheid waarbij dat punt oneindig ver ligt. De kogel blijft dan altijd afremmen, maar staat nooit stil en keert nooit om.</p>
<p>Vergelijk de twee formules:</p>
<p class="uh-som">cirkel: v = √(G·M/r) &nbsp;&nbsp; ontsnappen: v = √(2·G·M/r)</p>
<p>Het enige verschil is de 2 onder de wortel. De ontsnappingssnelheid is dus altijd √2 ≈ 1,41 keer de snelheid van een cirkelbaan op die plek.</p>
<p>E<sub>k</sub> + E<sub>g</sub> ≥ 0 betekent: de kogel heeft genoeg bewegingsenergie om helemaal uit de "put" van de aarde te klimmen.</p>
<div data-uh-anim="gv-ontsnappen"></div>`,
    meer: `<p>De ontsnappingssnelheid geldt in elke richting. Het maakt niet uit of je recht omhoog schiet of schuin. Het is een voorwaarde voor de energie, en energie heeft geen richting. (Je moet natuurlijk niet tegen de grond schieten.)</p>
<p>Een raket hoeft die snelheid niet in één keer te hebben. De ontsnappingssnelheid geldt voor een voorwerp dat na de start niet meer wordt aangedreven, zoals een kogel. Een raket heeft een motor die blijft duwen. Hij kan in principe ook langzaam ontsnappen, zolang de motor blijft werken.</p>
<p>Ontsnapt aan de aarde is nog niet ontsnapt aan de zon. Om vanaf de baan van de aarde het zonnestelsel te verlaten heb je ongeveer 42 km/s nodig, gemeten ten opzichte van de zon.</p>
<div data-uh-anim="gv-richting"></div>`
  },

  /* ---------- Energie in een baan ---------- */
  'eb-cirkel': {
    snap: `<p>Kijk naar de drie energieën apart:</p>
<div class="tabelvak"><table><thead><tr><th>Energie</th><th>+⁠/⁠−</th><th>Waarom</th></tr></thead><tbody>
<tr><td>E<sub>k</sub></td><td>+</td><td>de satelliet beweegt</td></tr>
<tr><td>E<sub>g</sub></td><td>−</td><td>hij zit in de "put" van de aarde</td></tr>
<tr><td>E<sub>tot</sub></td><td>−</td><td>de put is dieper dan E<sub>k</sub> groot is</td></tr></tbody></table></div>
<p>In een cirkelbaan veranderen de afstand en de snelheid niet. Daarom staan alle drie de staven stil.</p>
<p><b>Gebonden</b> betekent: de satelliet heeft te weinig energie om weg te komen. Daarvoor zou E<sub>tot</sub> minstens nul moeten zijn. Het tekort is precies de energie die je er nog bij moet doen om hem te laten ontsnappen.</p>
<div data-uh-anim="gv-drie-staven"></div>`,
    meer: `<p>In een cirkelbaan is er een vaste verhouding tussen de energieën. Uit v² = G·M/r volgt:</p>
<p class="uh-som">E<sub>k</sub> = ½·m·v² = ½·G·m·M/r</p>
<p>Dat is precies de helft van de grootte van E<sub>g</sub>. Dus:</p>
<p class="uh-som">E<sub>tot</sub> = E<sub>k</sub> + E<sub>g</sub> = −½·G·m·M/r = −E<sub>k</sub></p>
<p>Hier zit iets opvallends in. Wil je een satelliet naar een hogere baan brengen, dan moet je energie <b>toevoegen</b>: E<sub>tot</sub> wordt minder negatief. Toch gaat hij daar <b>langzamer</b>. De toegevoegde energie en een deel van de bewegingsenergie zijn samen omgezet in gravitatie-energie.</p>
<p>Omgekeerd: een satelliet die door een beetje lucht wordt afgeremd, zakt en gaat daardoor juist sneller.</p>
<div data-uh-anim="gv-hoger-trager"></div>`,
    voorkennis: [{ stap: 'gk-energie', tekst: 'Gravitatie-energie', waarom: 'Daar staat waarom de gravitatie-energie negatief is.' }]
  },
  'eb-ellips': {
    snap: `<p>Denk aan een schommel. Bovenaan sta je bijna stil en heb je veel hoogte-energie. Onderaan ga je het hardst en is de hoogte-energie het kleinst. Onderweg wordt de ene soort steeds omgezet in de andere. De som verandert niet.</p>
<p>Een satelliet in een ellips doet hetzelfde, in het groot:</p>
<ul><li><b>Ver weg:</b> E<sub>g</sub> is hoog (dicht bij nul), E<sub>k</sub> is klein. De satelliet gaat langzaam.</li>
<li><b>Dichtbij:</b> E<sub>g</sub> is laag (sterk negatief), E<sub>k</sub> is groot. De satelliet gaat snel.</li></ul>
<p>In het diagram zie je de staven van E<sub>k</sub> en E<sub>g</sub> op en neer gaan. De staaf van E<sub>tot</sub> staat stil. Er is geen wrijving, dus er gaat geen energie verloren.</p>
<div data-uh-anim="gv-schommel"></div>`,
    meer: `<p>De totale energie van een baan hangt alleen af van de <b>halve lange as</b> a: de helft van de langste doorsnede van de ellips.</p>
<p class="uh-som">E<sub>tot</sub> = −G·m·M/(2a)</p>
<p>Voor een cirkel is a gelijk aan de straal r. Dan staat hier dezelfde formule als bij de cirkelbaan.</p>
<p>Dat betekent: een smalle, langgerekte ellips en een cirkel met dezelfde a hebben dezelfde totale energie. De vorm maakt voor de energie niet uit, alleen de lengte.</p>
<p>In de derde wet van Kepler komt dezelfde a terug. Banen met dezelfde a hebben ook dezelfde omlooptijd.</p>
<div data-uh-anim="gv-halve-as"></div>`,
    voorkennis: [{ stap: 'nk-ellips', tekst: 'Nog sneller: een ellips', waarom: 'Daar volg je de satelliet een rondje door de ellips.' }]
  },
  'eb-omhoog': {
    snap: `<p>Dit is een bal die je recht omhoog gooit, maar dan veel harder.</p>
<ol><li>Bij de start heeft de raket veel bewegingsenergie.</li>
<li>Onderweg omhoog wordt E<sub>k</sub> omgezet in E<sub>g</sub>. De raket remt af.</li>
<li>Op het hoogste punt is alle bewegingsenergie op: E<sub>k</sub> = 0. Alle energie is dan gravitatie-energie: E<sub>g</sub> = E<sub>tot</sub>.</li>
<li>De raket valt terug.</li></ol>
<p>In het diagram is E<sub>tot</sub> een horizontale lijn en E<sub>g</sub> een kromme die naar rechts omhoog loopt. Waar de twee elkaar snijden, keert de raket om. Verder kan hij niet komen: daar zou E<sub>k</sub> negatief moeten zijn, en dat bestaat niet.</p>
<div data-uh-anim="gv-omkeerpunt"></div>`,
    meer: `<p>Reken het hoogste punt eens op twee manieren uit.</p>
<p>Met de formule uit de onderbouw (½·m·v² = m·g·h, met g = 9,8 m/s²) kom je op een hoogte van ongeveer 3300 km.</p>
<p>Met de gravitatie-energie (½·m·v² − G·m·M/R = −G·m·M/r) kom je op ongeveer 6700 km boven het oppervlak. Dat is twee keer zo hoog.</p>
<p>Het verschil komt doordat de gravitatiekracht onderweg afneemt. Hoog boven de aarde remt de raket veel minder af dan vlak bij de grond. De formule m·g·h rekent met de volle 9,8 m/s² over de hele weg, en schat de hoogte daardoor veel te laag.</p>
<p>Vuistregel: is de hoogte niet meer klein ten opzichte van de straal van de planeet, gebruik dan −G·m·M/r.</p>
<div data-uh-anim="gv-tweekeer"></div>`,
    voorkennis: [{ stap: 'gk-energie', tekst: 'Gravitatie-energie', waarom: 'Daar staat het verschil tussen m·g·h en −G·m·M/r.' }]
  },
  'eb-ontsnappen': {
    snap: `<p>Bij de vorige stap sneed de lijn van E<sub>tot</sub> de kromme van E<sub>g</sub>. Daar keerde de raket om.</p>
<p>De kromme van E<sub>g</sub> loopt naar rechts steeds dichter naar nul, maar komt er nooit bovenuit. Leg je de lijn van E<sub>tot</sub> precies op nul, dan snijden ze elkaar nergens meer. Er is geen omkeerpunt. De raket komt niet terug.</p>
<p>E<sub>tot</sub> = 0 betekent: de bewegingsenergie bij de start is precies even groot als de diepte van de put.</p>
<p class="uh-som">½·m·v² = G·m·M/R</p>
<p>De massa m staat aan beide kanten en valt weg. De ontsnappingssnelheid is dus voor een kiezel en voor een raket hetzelfde. Ze hangt alleen af van de planeet.</p>
<div data-uh-anim="gv-optnul"></div>`,
    meer: `<p>De ontsnappingssnelheid bepaalt of een hemellichaam een dampkring kan vasthouden.</p>
<p>Gasmoleculen bewegen door elkaar. Hoe warmer het gas en hoe lichter de moleculen, hoe sneller ze gaan. Sommige moleculen gaan veel sneller dan gemiddeld. Halen die de ontsnappingssnelheid, dan verdwijnen ze in de ruimte.</p>
<ul><li>De <b>maan</b> heeft een lage ontsnappingssnelheid. Alle gassen zijn in de loop van de tijd ontsnapt.</li>
<li>De <b>aarde</b> houdt stikstof en zuurstof vast, maar de lichtste gassen niet: waterstof en helium lekken weg.</li>
<li><b>Jupiter</b> heeft een heel hoge ontsnappingssnelheid en houdt alles vast, ook waterstof.</li></ul>
<div data-uh-anim="gv-dampkring"></div>`,
    voorkennis: [{ stap: 'eb-omhoog', tekst: 'Te langzaam omhoog', waarom: 'Daar zie je het omkeerpunt in het energiediagram.' }]
  },

  /* ---------- Cirkelbeweging ---------- */
  'cb-eenparig': {
    snap: `<p><b>Eenparig</b> betekent: steeds even snel. De steen legt elke seconde evenveel meter af.</p>
<p>De afstand van één rondje is de omtrek van de cirkel: 2π·r. De tijd voor één rondje is de omlooptijd T. Snelheid is afstand gedeeld door tijd:</p>
<p class="uh-som">v = 2π·r / T</p>
<p>Voorbeeld: een steen aan een touw van 0,80 m draait in 0,50 s rond.</p>
<p class="uh-som">v = 2π × 0,80 / 0,50 = 10 m/s</p>
<p>Let op het verschil tussen snelheid en richting. De <b>grootte</b> van de snelheid blijft 10 m/s. De <b>richting</b> verandert de hele tijd: de pijl wijst steeds langs de raaklijn, de lijn die de cirkel op dat punt net raakt.</p>
<div data-uh-anim="gv-omtrek"></div>`
  },
  'cb-fmpz': {
    snap: `<p>Zonder kracht gaat een voorwerp rechtdoor (eerste wet van Newton). Een bocht maken is dus al een verandering van de beweging, ook als je even hard blijft gaan. Voor elke verandering is een kracht nodig.</p>
<p>"Geen extra kracht" is het belangrijkste hier. <b>Middelpuntzoekend</b> is een rol, geen soort kracht. Je vraagt steeds: welke echte kracht wijst naar het midden? Hier is dat de spankracht in het touw.</p>
<p>In een krachtentekening teken je dus het touw. F<sub>mpz</sub> teken je er niet nog eens naast.</p>
<p>Voorbeeld: een steen van 0,20 kg, met 10 m/s, aan een touw van 0,80 m.</p>
<p class="uh-som">F<sub>mpz</sub> = 0,20 × 10² / 0,80 = 25 N</p>
<p>Het touw moet dus met 25 N aan de steen trekken.</p>
<div data-uh-anim="gv-spankracht"></div>`,
    meer: `<p>In een auto die een bocht naar links maakt, voel je je naar rechts geduwd. Dat lijkt een kracht naar buiten. Mensen noemen die wel de middelpuntvliedende kracht. Die kracht bestaat niet.</p>
<p>Wat er echt gebeurt: je lichaam wil rechtdoor (eerste wet). De auto draait onder je weg naar links. De deur komt naar je toe en duwt je de bocht in. Jij voelt de deur tegen je schouder en denkt dat je naar buiten wordt geduwd.</p>
<p>Van bovenaf gezien is er maar één kracht in het spel: de deur duwt jou naar <b>binnen</b>. Dat is de middelpuntzoekende kracht.</p>
<p>Een centrifuge werkt ook zo. Het water wordt niet uit de was "geslingerd". De trommel dwingt de was de bocht in, en het water gaat door de gaatjes rechtdoor.</p>
<div data-uh-anim="gv-deur"></div>`,
    voorkennis: [{ naar: '../kracht-en-beweging/', tekst: 'Kracht, beweging en energie', waarom: 'Daar herhaal je de wetten van Newton.' }]
  },
  'cb-breekt': {
    snap: `<p>Zolang het touw heel is, trekt het de steen steeds de bocht in. Breekt het touw, dan is er in het horizontale vlak geen kracht meer. Zonder kracht gaat een voorwerp rechtdoor, met de snelheid die het op dat moment had.</p>
<p>Die snelheid wees langs de raaklijn. Dus die kant gaat de steen op.</p>
<p>Waarom niet naar buiten? Daarvoor zou er een kracht naar buiten nodig zijn. Die is er niet. Het touw trok alleen naar binnen.</p>
<p>Van opzij gezien valt de steen daarna wel omlaag, door de zwaartekracht. Van bovenaf zie je een rechte lijn.</p>
<div data-uh-anim="gv-touwbreekt"></div>`,
    meer: `<p>Je ziet dit op veel plekken terug:</p>
<ul><li><b>Vonken van een slijpschijf</b> vliegen in rechte lijnen weg, langs de raaklijn van de schijf.</li>
<li><b>Modder van een fietsband</b> spat schuin omhoog naar achteren. Daar zit het spatbord.</li>
<li>Een <b>kogelslingeraar</b> moet de kogel loslaten ruim voordat hij in de richting van het veld wijst. Laat hij te laat los, dan vliegt de kogel het net in.</li></ul>
<p>Voor het loslaten geldt dus: kijk naar de raaklijn op het moment van loslaten, niet naar de lijn vanuit het middelpunt.</p>
<div data-uh-anim="gv-vonken"></div>`
  },
  'cb-auto': {
    snap: `<p>Bij de steen trok het touw naar het midden. Een auto heeft geen touw. Het enige dat de auto opzij kan duwen, is de weg. Dat doet de weg via de wrijving met de banden.</p>
<p>De wrijving heeft een maximum. Hoe groot de kracht moet zijn, volgt uit F<sub>mpz</sub> = m·v²/r. Let op het kwadraat van de snelheid.</p>
<p>Een auto van 1200 kg in een bocht met een straal van 50 m:</p>
<div class="tabelvak"><table><thead><tr><th>Snelheid</th><th>Nodige kracht</th></tr></thead><tbody>
<tr><td>10 m/s (36 km/h)</td><td>2400 N</td></tr>
<tr><td>20 m/s (72 km/h)</td><td>9600 N</td></tr></tbody></table></div>
<p>Twee keer zo hard vraagt vier keer zoveel wrijving. Kan de weg dat niet leveren, dan maakt de auto een ruimere bocht dan de weg: hij schuift naar de buitenkant.</p>
<div data-uh-anim="gv-bocht"></div>`,
    meer: `<p>Ook de straal telt: r staat onder de deelstreep. Een scherpe bocht (kleine r) vraagt bij dezelfde snelheid meer kracht dan een flauwe bocht. Daarom staat er bij een scherpe bocht een lagere adviessnelheid.</p>
<p>Wegenbouwers helpen de wrijving een handje. Op een wielerbaan en in sommige snelwegbochten ligt het wegdek schuin: een <b>kombocht</b>. De normaalkracht van de weg staat dan niet meer recht omhoog, maar wijst een beetje naar het midden van de bocht. Een deel van de normaalkracht werkt dan mee als middelpuntzoekende kracht.</p>
<p>Bij precies de goede snelheid is er in zo'n bocht helemaal geen wrijving opzij nodig. Dan kom je er zelfs op ijs doorheen.</p>
<div data-uh-anim="gv-kombocht"></div>`,
    voorkennis: [{ stap: 'cb-fmpz', tekst: 'Een kracht naar het midden', waarom: 'Daar staat de formule voor de middelpuntzoekende kracht.' }]
  },
  'cb-satelliet': {
    snap: `<p>De afleiding gaat in drie stappen. Schrijf ze zelf een keer over.</p>
<ol><li><b>Begin:</b> de gravitatiekracht levert de middelpuntzoekende kracht.
<p class="uh-som">G·m·M/r² = m·v²/r</p></li>
<li><b>Vereenvoudig:</b> deel beide kanten door m en vermenigvuldig met r.
<p class="uh-som">G·M/r = v²</p></li>
<li><b>Vul in:</b> v = 2π·r/T, dus v² = 4π²·r²/T².
<p class="uh-som">G·M/r = 4π²·r²/T² &nbsp;→&nbsp; r³/T² = G·M/4π²</p></li></ol>
<p>Rechts staan alleen vaste getallen en de massa M van het hemellichaam in het midden. De massa van de satelliet is weggevallen.</p>
<p>Gevolg: ken je de afstand r, dan ligt de omlooptijd T vast. En omgekeerd.</p>
<div data-uh-anim="gv-baan-tijd"></div>`,
    meer: `<p>Een voorbeeld met het ISS, op 410 km hoogte. Dan is r = 6,371 × 10⁶ + 0,410 × 10⁶ = 6,781 × 10⁶ m.</p>
<p class="uh-som">T = 2π·√(r³/(G·M)) = 5,6 × 10³ s ≈ 93 minuten</p>
<p>De astronauten zien daardoor ongeveer zestien keer per dag de zon opkomen.</p>
<p>Je kunt een satelliet dus niet op een willekeurige hoogte een willekeurig tempo laten vliegen. Een satelliet die vaker per dag over hetzelfde gebied moet komen, moet lager vliegen. Een satelliet die lang boven één gebied moet blijven, moet hoger. Bij het ontwerp van een missie is de hoogte daarom de eerste keuze.</p>
<div data-uh-anim="gv-iss"></div>`,
    voorkennis: [{ stap: 'cb-eenparig', tekst: 'Eenparige cirkelbeweging', waarom: 'Daar staat v = 2π·r/T.' }]
  },
  'cb-satelliet-havo': {
    snap: `<p>Je rekent in twee stappen. Schrijf ze zelf een keer over.</p>
<ol><li><b>Baansnelheid:</b> de gravitatiekracht levert de middelpuntzoekende kracht.
<p class="uh-som">G·m·M/r² = m·v²/r &nbsp;→&nbsp; v = √(G·M/r)</p></li>
<li><b>Omlooptijd:</b> in één rondje legt de satelliet de omtrek 2π·r af.
<p class="uh-som">v = 2π·r/T &nbsp;→&nbsp; T = 2π·r/v</p></li></ol>
<p>De massa m van de satelliet staat aan beide kanten en valt weg. Zwaar of licht: op dezelfde afstand gaan ze even snel.</p>
<p>Verder weg gaat een satelliet langzamer, en het rondje is ook langer. De omlooptijd groeit dus om twee redenen.</p>
<div data-uh-anim="gv-baan-tijd"></div>`,
    meer: `<p>Een voorbeeld met het ISS, op 410 km hoogte. Dan is r = 6,371 × 10⁶ + 0,410 × 10⁶ = 6,781 × 10⁶ m.</p>
<p class="uh-som">v = √(6,674 × 10⁻¹¹ × 5,972 × 10²⁴ / 6,781 × 10⁶) = 7,67 × 10³ m/s</p>
<p class="uh-som">T = 2π × 6,781 × 10⁶ / 7,67 × 10³ = 5,6 × 10³ s ≈ 93 minuten</p>
<p>De astronauten zien daardoor ongeveer zestien keer per dag de zon opkomen.</p>
<div data-uh-anim="gv-iss"></div>`,
    voorkennis: [{ stap: 'cb-eenparig', tekst: 'Eenparige cirkelbeweging', waarom: 'Daar staat v = 2π·r/T.' }]
  },
  'cb-geo-havo': {
    snap: `<p>De aarde draait in 24 uur om haar as. Een satelliet die ook in 24 uur ronddraait, in dezelfde richting, draait precies met de grond mee. Vanaf de grond lijkt hij stil te hangen.</p>
<p>Waarom maar op één hoogte? Lager is de gravitatiekracht groter. De satelliet gaat dan sneller rond dan de aarde draait. Hoger is de kracht kleiner en gaat hij te langzaam.</p>
<p>Waarom boven de evenaar? Het middelpunt van elke baan is het middelpunt van de aarde. Een baan die schuin staat, komt afwisselend boven het noordelijk en het zuidelijk halfrond.</p>
<div data-uh-anim="gv-stil"></div>`,
    meer: `<p>Controleer het met een berekening. De baanstraal is r = 6,37 × 10⁶ + 3,58 × 10⁷ = 4,22 × 10⁷ m. De omlooptijd is 24 × 3600 = 86 400 s.</p>
<p class="uh-som">v = 2π·r/T = 2π × 4,22 × 10⁷ / 86 400 = 3,07 × 10³ m/s</p>
<p class="uh-som">v = √(G·M/r) = √(6,674 × 10⁻¹¹ × 5,972 × 10²⁴ / 4,22 × 10⁷) = 3,07 × 10³ m/s</p>
<p>De twee snelheden zijn gelijk. De gravitatiekracht houdt de satelliet dus precies in deze baan.</p>
<p>Zo'n satelliet staat stil aan de hemel. Daarom hoef je een schotelantenne nooit te verzetten.</p>
<div data-uh-anim="gv-schotel"></div>`,
    voorkennis: [{ stap: 'cb-satelliet-havo', tekst: 'Een satelliet', waarom: 'Daar staan de formules voor de baansnelheid en de omlooptijd.' }]
  },
  'cb-geo': {
    snap: `<p>De aarde draait in 24 uur om haar as. Een satelliet die ook in 24 uur ronddraait, in dezelfde richting, draait precies met de grond mee. Vanaf de grond lijkt hij stil te hangen.</p>
<p>Waarom maar op één hoogte? Bij elke afstand r hoort precies één omlooptijd T (derde wet van Kepler). Lager gaat een satelliet sneller rond dan de aarde draait, hoger langzamer. Alleen op die ene hoogte is T precies 24 uur.</p>
<p>Waarom boven de evenaar? Het middelpunt van elke baan is het middelpunt van de aarde. Een baan die schuin staat, komt de helft van de tijd boven het noordelijk en de helft boven het zuidelijk halfrond. Alleen een baan recht boven de evenaar blijft boven één punt.</p>
<div data-uh-anim="gv-stil"></div>`,
    meer: `<p>Omdat zo'n satelliet stilstaat aan de hemel, kun je er een schotelantenne op richten en die nooit meer verzetten. Daarom staan alle schotels voor satelliet-tv in een land dezelfde kant op.</p>
<p>De grote afstand heeft een nadeel. Een signaal doet over 36 000 km ongeveer 0,12 s. Heen en terug is dat bijna een kwart seconde. Bij een live-interview via de satelliet zie je de verslaggever daarom even wachten voordat hij antwoordt.</p>
<p>Internet via satellieten gebruikt daarom liever veel satellieten in een lage baan, op een paar honderd kilometer. Die staan niet stil aan de hemel: er komt steeds een andere over.</p>
<div data-uh-anim="gv-schotel"></div>`,
    voorkennis: [{ stap: 'cb-satelliet', tekst: 'Een satelliet', waarom: 'Daar leid je af dat bij elke baanstraal één omlooptijd hoort.' }]
  },

  /* ---------- Ellipsen en Kepler ---------- */
  'ke-ellips': {
    snap: `<p>Een ellips teken je zo: prik twee punaises in een vel papier. Leg er een lus van touw omheen. Trek de lus strak met een potlood en ga rond. De twee punaises zijn de <b>brandpunten</b>.</p>
<p>Zet je de punaises dicht bij elkaar, dan krijg je bijna een cirkel. Zet je ze ver uit elkaar, dan wordt de ellips langgerekt.</p>
<p>De zon staat in één brandpunt. In het andere brandpunt staat niets. Daardoor is de planeet niet het hele jaar even ver van de zon.</p>
<p>De banen van de planeten zijn bijna cirkels. De aarde staat in het perihelium 147 miljoen km van de zon en in het aphelium 152 miljoen km. Banen van kometen zijn vaak wel sterk uitgerekt.</p>
<div data-uh-anim="gv-punaises"></div>`,
    meer: `<p>De aarde staat begin januari het dichtst bij de zon. Dan is het op het noordelijk halfrond winter. De seizoenen komen dus <b>niet</b> door de afstand tot de zon.</p>
<p>De seizoenen komen door de schuine stand van de aardas. In juni is het noordelijk halfrond naar de zon toe gekanteld. De zon staat dan hoger aan de hemel en de dagen zijn langer.</p>
<p>Johannes Kepler vond de ellipsbaan in 1609, uit de metingen van Tycho Brahe aan de planeet Mars. Hij probeerde eerst jarenlang een cirkel passend te krijgen. Het verschil met de metingen was klein, maar groter dan de meetfout. Daarom gaf hij de cirkel op.</p>
<div data-uh-anim="gv-seizoenen"></div>`,
    voorkennis: [{ naar: '../heelallab/index.html', tekst: 'Zon, maan en sterren', waarom: 'Daar zie je hoe de seizoenen ontstaan door de stand van de aardas.' }]
  },
  'ke-perken': {
    snap: `<p>Een <b>perk</b> is hier een taartpunt: het vlak tussen de zon, de plek van de komeet aan het begin en de plek aan het eind van een vaste tijd.</p>
<p>Vergelijk twee taartpunten van bijvoorbeeld elk tien dagen:</p>
<ul><li><b>Ver van de zon</b> is de taartpunt lang. Om dezelfde oppervlakte te krijgen moet hij smal zijn. De komeet legt een klein stukje baan af: hij gaat langzaam.</li>
<li><b>Dicht bij de zon</b> is de taartpunt kort. Hij moet dus breed zijn. De komeet legt een groot stuk baan af: hij gaat snel.</li></ul>
<p>Kijk hoe de twee taartpunten tegelijk groeien.</p>
<div data-uh-anim="perken"></div>
<p>De wet zegt niet waaróm de komeet versnelt. Dat weet je uit de vorige reeks: dicht bij de zon is gravitatie-energie omgezet in bewegingsenergie.</p>`,
    meer: `<p>Achter de perkenwet zit een behoudswet. In het perihelium en het aphelium staat de snelheid loodrecht op de lijn naar de zon. Voor die twee punten geldt dan een eenvoudige regel:</p>
<p class="uh-som">r<sub>P</sub> · v<sub>P</sub> = r<sub>A</sub> · v<sub>A</sub></p>
<p>Voor de komeet Halley: in het perihelium is r = 0,59 AE en v = 54,5 km/s. In het aphelium is r = 35 AE. De snelheid is daar dan 0,59 × 54,5 / 35 ≈ 0,9 km/s.</p>
<p>Een kunstschaatsster die haar armen intrekt, gaat om dezelfde reden sneller draaien. Wordt de afstand tot het midden kleiner, dan wordt de snelheid groter. De grootheid die behouden blijft heet <b>impulsmoment</b>.</p>
<p>Let op: de regel geldt in deze vorm alleen in het perihelium en het aphelium.</p>
<div data-uh-anim="gv-armen"></div>`
  },
  'ke-energie': {
    snap: `<p>Dit is hetzelfde als bij de satelliet in een ellips om de aarde. Alleen staat nu de zon in het midden.</p>
<p>Lees het diagram zo:</p>
<ul><li>De staaf van E<sub>tot</sub> verandert niet. Hij is negatief: de komeet zit vast aan de zon.</li>
<li>Gaat de komeet naar de zon toe, dan zakt E<sub>g</sub>. Omdat de som gelijk blijft, moet E<sub>k</sub> evenveel stijgen.</li>
<li>Gaat de komeet van de zon af, dan gebeurt het omgekeerde.</li></ul>
<p>Het is een weegschaal: wat E<sub>g</sub> verliest, wint E<sub>k</sub>.</p>
<div data-uh-anim="gv-weegschaal"></div>`,
    voorkennis: [{ stap: 'eb-ellips', tekst: 'Ellipsbaan', waarom: 'Daar staat dezelfde uitwisseling van energie, met een schommel als voorbeeld.' }]
  },
  'ke-derde': {
    snap: `<p>De wet zegt: deel a³ door T². Voor elke planeet van de zon komt daar hetzelfde getal uit.</p>
<p>Handig is om te rekenen in de eenheden van de aarde: a in AE (de afstand aarde–zon) en T in jaren. Voor de aarde is a = 1 en T = 1, dus a³/T² = 1. Dan geldt voor elke planeet van de zon:</p>
<p class="uh-som">a³ = T²</p>
<p>Voorbeeld: Mars staat op a = 1,52 AE.</p>
<p class="uh-som">T² = 1,52³ = 3,51 &nbsp;→&nbsp; T = √3,51 = 1,87 jaar</p>
<p>Een planeet verder van de zon doet dus langer over een rondje. Dat komt door twee dingen: de baan is langer, én de planeet gaat langzamer.</p>
<div data-uh-anim="gv-marsjaar"></div>`,
    meer: `<p>Het getal a³/T² is niet overal hetzelfde. Het hoort bij het hemellichaam in het <b>midden</b>. In de reeks Cirkelbeweging zag je waarom: a³/T² = G·M/4π², met M de massa van dat middelste lichaam.</p>
<ul><li>Voor alles wat om de zon draait, geldt één waarde.</li>
<li>Voor de manen van Jupiter geldt een andere, kleinere waarde.</li>
<li>Voor satellieten en de maan om de aarde geldt weer een andere.</li></ul>
<p>Je mag dus alleen banen om hetzelfde lichaam met elkaar vergelijken.</p>
<p>Kepler vond deze wet in 1619 door te zoeken in tabellen met getallen. Hij wist niet waarom ze gold. De verklaring kwam bijna zeventig jaar later van Newton.</p>
<div data-uh-anim="gv-zelfde-midden"></div>`,
    voorkennis: [{ stap: 'cb-satelliet', tekst: 'Een satelliet', waarom: 'Daar leid je deze wet af voor een cirkelbaan.' }]
  },
  'ke-model': {
    snap: `<p>Een model rekent de baan uit zoals een film is opgebouwd: beeldje voor beeldje. De tijd tussen twee beeldjes is dt.</p>
<p>Voor elk beeldje doet de computer hetzelfde lijstje:</p>
<ol><li>Hoe ver is de satelliet nu van de aarde? Reken daarmee F<sub>g</sub> uit.</li>
<li>Reken de versnelling uit: a = F/m.</li>
<li>Pas de snelheid aan: de nieuwe snelheid is de oude plus a·dt.</li>
<li>Pas de plaats aan: de nieuwe plaats is de oude plus v·dt.</li>
<li>Zet de tijd dt verder en begin opnieuw.</li></ol>
<p>In elk stapje doet het model alsof de kracht even niet verandert. Dat is niet precies waar, maar als dt klein is, is de fout klein.</p>
<p>Alles gebeurt twee keer: één keer voor de x-richting en één keer voor de y-richting.</p>
<div data-uh-anim="gv-beeldje"></div>`,
    meer: `<p>Waarom een model, als er formules zijn? De formules van Kepler gelden voor twee lichamen: één planeet en één zon.</p>
<p>Een sonde naar Jupiter voelt de zon, de aarde, Jupiter en nog meer planeten tegelijk. Voor drie of meer lichamen die aan elkaar trekken, bestaat geen formule die de baan geeft. Dat staat bekend als het <b>drielichamenprobleem</b>.</p>
<p>Een model heeft daar geen moeite mee. Je telt in stap 1 gewoon de krachten van alle hemellichamen bij elkaar op. De rest van het lijstje blijft hetzelfde.</p>
<p>Zo worden echte ruimtevluchten gepland. Ook weersverwachtingen en klimaatmodellen werken met dit idee: in kleine tijdstappen vooruit rekenen.</p>
<div data-uh-anim="gv-veel-lichamen"></div>`,
    voorkennis: [{ naar: '../natuurwetten-modellen/index.html', tekst: 'Natuurwetten en modellen', waarom: 'Daar oefen je met modellen die in kleine stapjes rekenen.' }]
  },
  'ke-tijdstap': {
    snap: `<p>Teken een cirkel met twaalf rechte lijntjes. Je krijgt een twaalfhoek. Hij lijkt op een cirkel, maar hij is het niet. Met honderd lijntjes zie je het verschil niet meer.</p>
<p>Het model doet iets vergelijkbaars. Binnen één tijdstap gaat de satelliet rechtdoor, met een vaste snelheid. Pas aan het eind van de stap wordt de richting bijgestuurd.</p>
<p>Bij een grote dt is dat bijsturen steeds te laat. De satelliet is al een flink stuk rechtdoor gevlogen. Die fout wordt niet hersteld: het volgende stapje begint op de verkeerde plek. Zo stapelen de fouten zich op en schuift de baan weg.</p>
<p>Hier is dezelfde baan drie keer doorgerekend, met steeds meer stappen.</p>
<div data-uh-anim="tijdstap"></div>
<p>Het is dus geen fout in de natuurkunde, maar een fout in het rekenen.</p>`,
    meer: `<p>Hoe weet je of dt klein genoeg is? Twee controles die je altijd kunt doen:</p>
<ul><li><b>Halveer dt</b> en reken opnieuw. Verandert de uitkomst niet meer merkbaar, dan was dt klein genoeg. Verandert ze wel, halveer dan nog eens.</li>
<li><b>Controleer een behoudswet.</b> In een baan zonder wrijving moet E<sub>tot</sub> gelijk blijven. Laat het model E<sub>k</sub> + E<sub>g</sub> uitrekenen. Loopt die som langzaam op of af, dan is dt te groot.</li></ul>
<p>Een kleinere dt kost meer rekentijd. Er is dus een afweging. Slimme rekenmethodes kiezen dt onderweg zelf: klein waar de kracht snel verandert (dicht bij een planeet) en groot waar weinig gebeurt.</p>
<div data-uh-anim="gv-halveer"></div>`,
    voorkennis: [{ stap: 'ke-model', tekst: 'Het computermodel', waarom: 'Daar staat wat het model in elke tijdstap doet.' }]
  },

  /* ---------- Zwaartekrachtslinger ---------- */
  'zs-jupiter': {
    snap: `<p>Ga in gedachten op Jupiter staan en kijk naar de sonde.</p>
<p>Denk aan een skater in een kom. Hij rijdt de kom in en wint snelheid. Aan de overkant rijdt hij omhoog en verliest die snelheid weer. Op de rand heeft hij dezelfde snelheid als waarmee hij begon. Alleen zijn richting is anders.</p>
<p>De sonde doet hetzelfde in de "kom" van Jupiters gravitatie:</p>
<ul><li>naar Jupiter toe: gravitatie-energie wordt bewegingsenergie;</li>
<li>van Jupiter af: bewegingsenergie wordt weer gravitatie-energie.</li></ul>
<p>Op dezelfde afstand van Jupiter, vóór en na, is de snelheid even groot. Gezien vanaf Jupiter levert de passage dus geen snelheid op. De winst zit ergens anders: zie de volgende stap.</p>
<div data-uh-anim="gv-skater"></div>`
  },
  'zs-zon': {
    snap: `<p>Denk aan een tennisbal die tegen de voorkant van een rijdende trein botst.</p>
<p>De bal komt aan met 10 m/s. De trein rijdt de bal tegemoet met 20 m/s.</p>
<ol><li><b>Vanuit de trein gezien</b> komt de bal aan met 10 + 20 = 30 m/s. Hij kaatst terug met ook 30 m/s.</li>
<li><b>Vanaf het perron gezien</b> tel je de snelheid van de trein er weer bij: 30 + 20 = 50 m/s.</li></ol>
<div data-uh-anim="bal-en-trein"></div>
<p>Voor de machinist is er niets bijzonders gebeurd. Voor iemand op het perron is de bal veel sneller geworden.</p>
<p>Jupiter is de trein, de sonde is de bal, en de zon is het perron. De sonde raakt Jupiter niet aan: de gravitatie doet het werk van de botsing.</p>`,
    meer: `<p>Zonder deze truc zouden de buitenste planeten bijna onbereikbaar zijn. Een raket kan niet genoeg brandstof meenemen.</p>
<p>De sonde Voyager 2 (gelanceerd in 1977) gebruikte vier planeten achter elkaar: Jupiter, Saturnus, Uranus en Neptunus. Elke passage gaf extra snelheid en boog de baan naar de volgende planeet. De reis naar Neptunus duurde daardoor twaalf jaar in plaats van ongeveer dertig.</p>
<p>Zo'n stand van de planeten komt maar eens in de ongeveer 175 jaar voor. De lancering moest dus in die jaren.</p>
<p>Hoeveel de sonde wint, hangt af van de hoek waarover zijn baan wordt omgebogen. Hoe dichter hij langs de planeet gaat, hoe sterker de bocht.</p>
<div data-uh-anim="gv-voyager"></div>`,
    voorkennis: [{ stap: 'zs-jupiter', tekst: 'Gezien vanaf Jupiter', waarom: 'Daar staat wat er gebeurt als je met Jupiter meekijkt.' }]
  },
  'zs-energie': {
    snap: `<p>Energie komt nooit uit het niets. Als de sonde bewegingsenergie wint, moet iets anders die verliezen. Dat is Jupiter.</p>
<p>Waarom zie je daar niets van? Vergelijk de massa's:</p>
<div class="tabelvak"><table><thead><tr><th>Voorwerp</th><th>Massa</th></tr></thead><tbody>
<tr><td>sonde</td><td>ongeveer 800 kg</td></tr>
<tr><td>Jupiter</td><td>1,9 × 10²⁷ kg</td></tr></tbody></table></div>
<p>De sonde trekt even hard aan Jupiter als Jupiter aan de sonde (derde wet). Maar Jupiter is meer dan een biljoen biljoen keer zo zwaar. Zijn snelheid verandert dus zoveel keer minder.</p>
<p>Het is de tennisbal en de trein: de trein remt door de botsing een heel klein beetje af. Niemand in de trein merkt dat.</p>
<div data-uh-anim="gv-trein"></div>`,
    meer: `<p>De truc werkt ook andersom. Het hangt ervan af aan welke kant de sonde de planeet passeert.</p>
<ul><li>Gaat de sonde <b>achter</b> de planeet langs, dan wordt hij meegetrokken in de bewegingsrichting van de planeet. Hij wint snelheid.</li>
<li>Gaat de sonde <b>vóór</b> de planeet langs, dan wordt hij tegen die richting in getrokken. Hij verliest snelheid.</li></ul>
<p>Afremmen is nodig voor een reis naar binnen, richting de zon. Een sonde die van de aarde komt, heeft de baansnelheid van de aarde: 30 km/s. Die moet hij kwijt om dichter bij de zon te komen. De sonde BepiColombo naar Mercurius remde daarom af bij de aarde, bij Venus en zes keer bij Mercurius zelf.</p>
<div data-uh-anim="gv-voorofachter"></div>`,
    voorkennis: [{ stap: 'gk-derde-wet', tekst: 'Even groot, tegengesteld', waarom: 'Daar staat waarom de zwaarste van de twee het minst versnelt.' }]
  },

  vervolg: [
    { naar: '../impuls-botsingen/index.html', tekst: 'Impuls en botsingen', waarom: 'De zwaartekrachtslinger is eigenlijk een botsing zonder aanraking. Daar reken je met impuls.' },
    { naar: '../schaal-universum/index.html', tekst: 'Schaal van het universum', waarom: 'Daar zie je hoe groot de afstanden in het zonnestelsel en daarbuiten zijn.' },
    { naar: '../relativiteit/index.html', tekst: 'Relativiteit', waarom: 'Daar zie je waar de wetten van Newton niet meer genoeg zijn.' }
  ]
};

/* Verklarende animaties bij de hulpknoppen (issue #2266, ronde 5). Elk bestand heeft een rekenmodel zonder DOM, gebouwd op
   model.js van dit lab; de getallen zijn vastgelegd in bronnen/tests/gravitatie-animaties.test.mjs.
   Getallen die ook in de hulptekst staan (7,7 km en ruim 4 m; 10, 20, 30 en 50 m/s) bewaakt de test. */
valAnimatie('vallen-en-wegbuigen');
overgangAnimatie('overgangsbaan');
perkAnimatie('perken');
tijdstapAnimatie('tijdstap');
treinAnimatie('bal-en-trein');
