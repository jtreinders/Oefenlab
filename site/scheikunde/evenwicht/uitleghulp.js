/* Chemisch evenwicht — hulpteksten bij de uitlegstappen (proef, issue #2233).
   Sleutel = `uid` van de stap in WALK (app.js). `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { spuitAnimatie } from './spuit.js';

/* Animatie bij Volume kleiner: de afgesloten spuit met NO₂ (zie ./spuit.js). Dezelfde getallen als het rekenvoorbeeld in die stap. */
spuitAnimatie('spuit-no2');

export const HULP = {
  'ev-omkeerbaar': {
    snap: `<p>Het verschil zit in de pijl.</p>
<ul><li><b>Aflopend</b> (één pijl →): de reactie kan maar één kant op. Verbrand je aardgas, dan krijg je CO₂ en water. Die worden niet vanzelf weer aardgas. De reactie stopt als het gas of de zuurstof op is.</li>
<li><b>Omkeerbaar</b> (dubbele pijl ⇌): de producten kunnen weer terug reageren tot de beginstoffen. Hier: 2 NO₂ ⇌ N₂O₄.</li></ul>
<p>In het vat zie je dat aan de gele kringetjes: soms plakken twee bruine moleculen aan elkaar, soms valt een dubbel molecuul weer uit elkaar.</p>`
  },
  'ev-terug': {
    snap: `<p>Het lijkt vreemd dat je vanaf twee kanten bij hetzelfde mengsel uitkomt. Tel de atomen.</p>
<p>Begin je met 100 moleculen NO₂, of met 50 moleculen N₂O₄? In beide gevallen zitten er 100 N-atomen en 200 O-atomen in het vat. De 'ingrediënten' zijn precies gelijk.</p>
<p>Bij dezelfde temperatuur en in hetzelfde vat verdelen die atomen zich uiteindelijk op dezelfde manier over NO₂ en N₂O₄. Het maakt niet uit met welke stof je begon.</p>`
  },
  'ev-evenwicht': {
    snap: `<p>Twee denkfouten komen hier vaak voor.</p>
<ul><li><b>'De reactie is gestopt.'</b> Nee. Vergelijk het met een winkel waar elke minuut evenveel mensen binnenkomen als weggaan. Het aantal mensen binnen blijft gelijk, maar het zijn steeds andere mensen.</li>
<li><b>'Er is van beide stoffen evenveel.'</b> Nee. De concentraties zijn <b>constant</b>, niet <b>gelijk</b>. In dit vat is er bij evenwicht meer N₂O₄ dan NO₂.</li></ul>
<p>Wat wél gelijk is: het aantal deeltjes dat per seconde heen reageert en het aantal dat terug reageert.</p>`,
    meer: `<p>Hoe weet je dat de reacties doorgaan, als je buiten niets ziet veranderen? Dat is aangetoond met gemerkte atomen.</p>
<p>Neem een verzadigde oplossing van een slecht oplosbaar zout, met vast zout op de bodem. Voeg een klein beetje van hetzelfde zout toe waarin radioactieve atomen zitten. Na een tijd vind je die atomen zowel in de oplossing als in de vaste stof. De hoeveelheid opgelost zout is niet veranderd. Er lossen dus steeds deeltjes op, en er slaan er evenveel neer.</p>`
  },
  'ev-snelheden': {
    snap: `<p>Waarom daalt de ene lijn en stijgt de andere?</p>
<ol><li>In het begin is er veel NO₂. Er zijn veel botsingen tussen NO₂-moleculen: s→ is groot.</li>
<li>Er is nog geen N₂O₄. Er kan dus niets uit elkaar vallen: s← is nul.</li>
<li>Er verdwijnt NO₂: minder botsingen, s→ daalt. Er komt N₂O₄ bij: s← stijgt.</li>
<li>Waar de lijnen samenkomen, lopen ze horizontaal verder. Dat is het evenwicht.</li></ol>
<p>Let op: dit is een ander diagram dan het concentratie-tijddiagram. Daar worden de lijnen ook horizontaal, maar ze hoeven <b>niet</b> samen te komen.</p>`,
    voorkennis: [{ naar: '../reactiesnelheid/', tekst: 'Reactiesnelheid', waarom: 'Daar zie je waarom een hogere concentratie meer botsingen en dus een snellere reactie geeft.' }]
  },
  'ev-voorwaarde': {
    snap: `<p>Stel de breuk in vaste stappen op. Een ander voorbeeld: 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g).</p>
<ol><li>Boven de streep komt wat <b>rechts</b> van de pijl staat: [SO₃].</li>
<li>Onder de streep komt wat <b>links</b> staat: [SO₂] en [O₂]. Die vermenigvuldig je.</li>
<li>Elke coëfficiënt wordt een <b>macht</b>.</li></ol>
<p class="uh-som">K = [SO₃]² / ([SO₂]² · [O₂])</p>
<p>Veelgemaakte fout: 2·[SO₃] schrijven in plaats van [SO₃]².</p>
<p><b>Q of K?</b> Het is dezelfde breuk. Q mag je op elk moment uitrekenen. K is de waarde die de breuk heeft als er evenwicht is.</p>`,
    meer: `<p>Waarom wordt de coëfficiënt een macht? Voor de heenreactie moeten twee NO₂-moleculen elkaar raken. De kans daarop hangt af van [NO₂] × [NO₂]. Voor deze eenvoudige reactie geldt daarom:</p>
<p class="uh-som">s→ = k→ · [NO₂]²  en  s← = k← · [N₂O₄]</p>
<p>Bij evenwicht zijn de snelheden gelijk: k→ · [NO₂]² = k← · [N₂O₄]. Schrijf dat om en je krijgt [N₂O₄] / [NO₂]² = k→ / k←. Die verhouding van twee constanten is K.</p>`
  },
  'ev-ligging': {
    snap: `<p>K = 170 betekent <b>niet</b> dat er 170 keer zoveel N₂O₄ is als NO₂. K is de waarde van de hele breuk, en daarin staat [NO₂] in het kwadraat.</p>
<p>Een voorbeeld: is [NO₂] = 0,010 mol/L, dan hoort daar [N₂O₄] = 0,017 mol/L bij.</p>
<p class="uh-som">0,017 / 0,010² = 0,017 / 0,00010 = 170</p>
<p>Onthoud het zo: een grote K betekent een grote teller, dus veel van de stoffen rechts van de pijl. Een kleine K betekent veel van de stoffen links.</p>`,
    meer: `<p>K zegt waar het evenwicht ligt, niet hoe snel je er komt.</p>
<p>Een mengsel van waterstof en zuurstof heeft een enorm grote K voor de vorming van water. Toch gebeurt er bij kamertemperatuur niets: het mengsel kan jaren blijven staan. De activeringsenergie is te hoog. Pas met een vonk of een katalysator gaat de reactie lopen.</p>
<p>De ligging hangt af van het energieverschil tussen links en rechts. De insteltijd hangt af van de 'berg' ertussen.</p>`
  },
  'ev-concentratie': {
    snap: `<p>Reken het na met getallen. Er is evenwicht met [NO₂] = 0,010 mol/L en [N₂O₄] = 0,017 mol/L. Dan is Q = K = 170.</p>
<p>Je voegt NO₂ toe tot [NO₂] = 0,020 mol/L.</p>
<p class="uh-som">Q = 0,017 / 0,020² = 0,017 / 0,00040 = 42,5</p>
<p>Q is nu kleiner dan K. De breuk moet weer groter worden: de teller [N₂O₄] moet omhoog en de noemer [NO₂] omlaag. Dat gebeurt als er meer NO₂ heen reageert. Het evenwicht verschuift naar rechts.</p>
<p>Niet alle toegevoegde NO₂ verdwijnt. Er blijft meer NO₂ over dan vóór het toevoegen.</p>`
  },
  'ev-volume': {
    snap: `<p>Reken het na. Er is evenwicht met [NO₂] = 0,010 mol/L en [N₂O₄] = 0,017 mol/L. Het volume halveert, dus beide concentraties verdubbelen.</p>
<p class="uh-som">Q = 0,034 / 0,020² = 0,034 / 0,00040 = 85</p>
<p>De teller is 2 keer zo groot geworden, de noemer 4 keer zo groot. Q is gehalveerd en dus kleiner dan K = 170. Het evenwicht verschuift naar rechts.</p>
<p>Rechts staat 1 gasdeeltje, links staan er 2. Vandaar de regel: bij een kleiner volume verschuift het evenwicht naar de kant met de minste gasdeeltjes. K zelf verandert niet.</p>`,
    meer: `<p>Je kunt dit zien in een afgesloten spuit met het bruine mengsel. Druk je de zuiger snel in, dan gebeuren er twee dingen na elkaar. Kijk naar de kleur en naar [NO₂].</p>
<div data-uh-anim="spuit-no2"></div>
<ol><li>Het gas wordt meteen <b>donkerder</b>. Alle moleculen zitten dichter op elkaar, ook de bruine NO₂.</li>
<li>Daarna wordt het weer iets <b>lichter</b>. Het evenwicht verschuift naar het kleurloze N₂O₄.</li></ol>
<p>Het mengsel blijft wel donkerder dan aan het begin. De verschuiving werkt de verandering voor een deel tegen, niet helemaal.</p>
<p>De getallen zijn die van het rekenvoorbeeld bij <i>Ik snap het nog niet</i>. Elk getekend molecuul staat voor heel veel moleculen.</p>`
  },
  'ev-edelgas': {
    snap: `<p>De druk in het vat stijgt, dus je verwacht een verschuiving. Toch gebeurt er niets. Kijk naar wat er in de breuk staat.</p>
<p>In Q staan <b>concentraties</b>: het aantal mol van een stof per liter. Er is evenveel NO₂ als eerst, in hetzelfde volume. [NO₂] is dus gelijk gebleven. Voor N₂O₄ geldt hetzelfde. Neon staat niet in de breuk.</p>
<p>De totale druk is iets anders dan de concentratie van één stof. Alleen als de concentraties in de breuk veranderen, verandert Q.</p>`,
    meer: `<p>Er is een uitzondering. Zit het gas onder een zuiger die vrij kan bewegen, dan blijft de <b>druk</b> gelijk en niet het volume.</p>
<p>Voeg je dan een edelgas toe, dan schuift de zuiger omhoog. Het volume wordt groter en de concentraties van NO₂ en N₂O₄ dalen. Nu verandert Q wel. Het evenwicht verschuift naar de kant met de meeste gasdeeltjes: links.</p>
<p>Lees in een opgave dus altijd of het volume of de druk gelijk blijft.</p>`
  },
  'ev-temperatuur': { voorkennis: [{ naar: '../energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar leer je het verschil tussen exotherm en endotherm.' }],
    snap: `<p>Bij alle andere verstoringen verandert Q en blijft K gelijk. Hier is het andersom: <b>K verandert</b>.</p>
<p>Een ezelsbruggetje: schrijf de warmte als deelnemer in de vergelijking.</p>
<p class="uh-som">2 NO₂ ⇌ N₂O₄ + warmte</p>
<p>Verwarm je, dan voeg je als het ware 'warmte' toe aan de rechterkant. Het evenwicht verschuift dan naar links, de kant waar warmte wordt opgenomen. Dat is de endotherme kant.</p>
<p>Koel je af, dan gaat het de andere kant op: het mengsel wordt lichter van kleur.</p>`,
    meer: `<p>Waarom verandert K? Een hogere temperatuur maakt beide reacties sneller, maar niet even veel.</p>
<p>De endotherme reactie heeft de hoogste activeringsenergie: de deeltjes moeten daar over de hoogste 'berg'. Zo'n reactie is het gevoeligst voor de temperatuur. Bij verwarmen wint de endotherme reactie het dus even van de exotherme, tot er een nieuw evenwicht is.</p>
<p>De verhouding k→ / k← is daarna anders, en die verhouding is K.</p>`
  },
  'ev-katalysator': {
    snap: `<p>Een katalysator verlaagt de activeringsenergie. Vergelijk het met een tunnel door een berg tussen twee dorpen. De tunnel maakt de weg korter, in <b>beide</b> richtingen.</p>
<p>De heenreactie en de terugreactie gaan dus allebei sneller, en even veel. Bij evenwicht waren ze gelijk, en dat blijven ze.</p>
<p>Wat je met een katalysator wint, is tijd. Je krijgt niet meer product, maar je hebt het eerder.</p>`,
    meer: `<p>In de industrie is dit heel belangrijk. Bij de productie van ammoniak ligt het evenwicht bij een lage temperatuur gunstig, maar dan gaat de reactie veel te langzaam.</p>
<p>Met een katalysator van ijzer gaat de reactie bij een minder hoge temperatuur toch snel genoeg. De fabriek kiest zo een temperatuur waarbij de opbrengst en de snelheid allebei aanvaardbaar zijn.</p>`
  },
  'ev-evenveel': {
    snap: `<p>Reken met de breuk. Voor H₂ + I₂ ⇌ 2 HI geldt:</p>
<p class="uh-som">Q = [HI]² / ([H₂] · [I₂])</p>
<p>Halveer het volume: alle concentraties worden 2 keer zo groot.</p>
<ul><li>Boven de streep: 2² = 4 keer zo groot.</li><li>Onder de streep: 2 × 2 = 4 keer zo groot.</li></ul>
<p>De breuk blijft dus gelijk. Q is nog steeds K en er verschuift niets. Dat komt doordat er links en rechts evenveel gasdeeltjes staan: twee tegen twee.</p>`
  },
  'ev-verdunnen': {
    snap: `<p>Hier gaat het om Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺. Alleen FeSCN²⁺ is rood.</p>
<p class="uh-som">Q = [FeSCN²⁺] / ([Fe³⁺] · [SCN⁻])</p>
<p>Verdun je tot vijf keer het volume, dan wordt elke concentratie 5 keer zo klein.</p>
<ul><li>Boven de streep: 5 keer zo klein.</li><li>Onder de streep: 5 × 5 = 25 keer zo klein.</li></ul>
<p>De breuk wordt 5 keer zo groot. Q is groter dan K, dus het evenwicht verschuift naar links. Er verdwijnt rood FeSCN²⁺. Daarom wordt de kleur lichter dan je door het verdunnen alleen zou verwachten.</p>`
  },
  'ev-weghalen': {
    snap: `<p>[Fe³⁺] staat onder de streep. Wordt die kleiner, dan wordt de breuk groter: Q is groter dan K.</p>
<p>De breuk moet weer kleiner worden. Dat gebeurt als FeSCN²⁺ uit elkaar valt in Fe³⁺ en SCN⁻. Het evenwicht verschuift naar links: het vult een deel van de verdwenen Fe³⁺ weer aan. De oplossing wordt lichter.</p>
<p><b>Aflopend worden:</b> haal je een stof steeds helemaal weg, dan kan Q nooit meer gelijk worden aan K. De reactie blijft naar die kant doorgaan tot een beginstof op is.</p>`,
    meer: `<p>Fabrieken gebruiken dit om meer product te krijgen. Bij de productie van ammoniak reageert in de reactor maar een deel van de stikstof en de waterstof.</p>
<p>Het mengsel wordt daarna afgekoeld. Ammoniak wordt dan vloeibaar en wordt afgetapt. De stikstof en waterstof die over zijn, gaan terug naar de reactor. Doordat het product steeds wordt weggehaald, reageert uiteindelijk bijna alles.</p>`
  },
  'ev-delta-g': {
    snap: `<p>Het teken van ΔG vertelt welke kant de reactie op gaat. Dat teken volgt uit de breuk Q/K.</p>
<table><thead><tr><th>Q/K</th><th>ln(Q/K)</th><th>ΔG</th><th>richting</th></tr></thead><tbody>
<tr><td>kleiner dan 1</td><td>negatief</td><td>&lt; 0</td><td>naar rechts</td></tr>
<tr><td>gelijk aan 1</td><td>0</td><td>0</td><td>evenwicht</td></tr>
<tr><td>groter dan 1</td><td>positief</td><td>&gt; 0</td><td>naar links</td></tr></tbody></table>
<p>Een voorbeeld bij 298 K: is Q tien keer zo klein als K, dan is ΔG = 8,314 × 298 × ln(0,1) = −5,7 kJ/mol.</p>`
  },
  'ev-delta-g0': {
    snap: `<p>ΔG en ΔG° lijken op elkaar, maar zijn niet hetzelfde.</p>
<ul><li><b>ΔG°</b> is een vaste waarde voor een reactie bij een temperatuur. Hij geldt voor de standaardtoestand, waarin elke stof een druk van 1 bar heeft.</li>
<li><b>ΔG</b> hoort bij het mengsel van dit moment. Hij verandert tijdens de reactie en is 0 bij evenwicht.</li></ul>
<p>Een voorbeeld bij 298 K. Is K = 1, dan is ΔG° = 0. Is K = 10, dan is ΔG° = −8,314 × 298 × ln 10 = −5,7 kJ/mol. Elke factor 10 in K scheelt 5,7 kJ/mol.</p>`
  },
  'ev-vant-hoff': {
    snap: `<p>De meeste fouten zitten in de tekens en in de temperatuur. Reken altijd in <b>kelvin</b>.</p>
<ol><li>Je verwarmt: T₂ is groter dan T₁. Dan is 1/T₂ kleiner dan 1/T₁. Het stuk (1/T₂ − 1/T₁) is dus <b>negatief</b>.</li>
<li>De reactie is exotherm: ΔH° is negatief. Dan is −ΔH°/R <b>positief</b>.</li>
<li>Positief keer negatief is negatief: ln(K₂/K₁) &lt; 0.</li>
<li>Dus K₂/K₁ is kleiner dan 1: K wordt kleiner.</li></ol>
<p>Dat klopt met de regel: bij verwarmen verschuift een exotherm evenwicht naar links.</p>`,
    meer: `<p>De formule gaat ervan uit dat ΔH° niet verandert met de temperatuur. Voor een klein temperatuurgebied klopt dat goed.</p>
<p>Je kunt de formule ook andersom gebruiken. Meet K bij een paar temperaturen en zet ln K uit tegen 1/T. Je krijgt een rechte lijn met een helling van −ΔH°/R. Zo bepaal je de reactiewarmte zonder een warmtemeting.</p>`
  },

  vervolg: [
    { naar: '../buffers/', tekst: 'Buffers', waarom: 'Een buffer is een evenwicht tussen een zwak zuur en zijn base. Je gebruikt daar dezelfde redenering met een constante.' },
    { naar: '../industriele-chemie/', tekst: 'Industriële chemie', waarom: 'Daar zie je hoe een fabriek temperatuur, druk en katalysator kiest bij een evenwichtsreactie.' }
  ]
};
