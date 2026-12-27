/* Bindingen en roosters — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID `uid` uit WALK in app.js (`id` is daar al de stof in beeld). `snap` = Ik snap het nog niet,
   `meer` = Leg me meer uit, `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { duwAnimatie } from './zelfde-duw.js';
import { deelAnimatie } from './eerlijk-delen.js';
import { pijlAnimatie } from './kop-aan-staart.js';
/* Animaties (issue #2266, ronde 6). Dezelfde duw staat bij twee stappen: Metalen zijn vervormbaar en Zouten zijn bros. */
duwAnimatie('zelfde-duw');
deelAnimatie('eerlijk-delen');
pijlAnimatie('kop-aan-staart');

export const HULP = {
  /* ---------- Soorten stoffen en lewisstructuren ---------- */
  's-soorten': {
    snap: `<p>Je hebt alleen de <b>formule</b> nodig. Stel twee vragen.</p>
<ol><li>Zit er een metaalatoom in?</li><li>Zo ja: zit er ook een niet-metaal in?</li></ol>
<div class="tabelvak"><table><thead><tr><th>in de formule</th><th>soort stof</th></tr></thead><tbody>
<tr><td>alleen metaal, zoals Pb</td><td>metaal</td></tr>
<tr><td>metaal én niet-metaal, zoals CaF₂</td><td>zout</td></tr>
<tr><td>alleen niet-metaal, zoals PCl₃</td><td>moleculaire stof</td></tr></tbody></table></div>
<p>Weet je niet of een atoom een metaal is? Kijk in het periodiek systeem. Metalen staan links en in het midden, niet-metalen rechtsboven. Waterstof is een niet-metaal, ook al staat het links.</p>`,
    meer: `<p>Waarom hoort bij elke combinatie een eigen binding? Dat hangt af van wat de atomen met hun buitenste elektronen doen.</p>
<ul><li>Een <b>metaalatoom</b> houdt ze zwak vast en staat ze makkelijk af.</li>
<li>Een <b>niet-metaalatoom</b> trekt er juist hard aan.</li></ul>
<p>Twee metalen: beide laten los, dus de elektronen worden van iedereen. Metaal met niet-metaal: de een geeft, de ander neemt, en er ontstaan ionen. Twee niet-metalen: geen van beide laat los, dus ze delen.</p>
<p>De regel met de formule is een vuistregel. Er zijn zouten zonder metaal en verbindingen op de grens, zoals AlCl₃.</p>`
  },
  's-atoombinding': {
    snap: `<p>Een atoombinding is <b>delen</b>. Twee atomen leggen elk één elektron in. Samen is dat een paar, en dat paar houdt beide atomen vast.</p>
<p>De covalentie is het aantal keren dat een atoom moet delen. Zie het als handen: H heeft één hand, O twee, N drie, C vier. Alle handen moeten vast zitten.</p>
<p>Een voorbeeld: N met H-atomen en een C, zoals in CH₃NH₂.</p>
<ul><li>C: drie handen aan H, één aan N. Samen 4.</li><li>N: één hand aan C, twee aan H. Samen 3.</li></ul>
<p>Komt een atoom handen tekort, dan pakken twee atomen elkaar met twee of drie handen vast: een dubbele of drievoudige binding.</p>`,
    meer: `<p>Waarom houdt een gedeeld paar de atomen bij elkaar? De twee kernen zijn positief en stoten elkaar af. Het elektronenpaar zit vooral <b>tussen</b> de kernen en is negatief. Beide kernen worden naar dat paar toe getrokken.</p>
<p>Er is een afstand waarbij aantrekken en afstoten precies in evenwicht zijn: de <b>bindingslengte</b>.</p>
<p>Meer gedeelde paren trekken harder. De binding wordt korter en sterker.</p>
<div class="tabelvak"><table><thead><tr><th>binding</th><th>lengte</th></tr></thead><tbody>
<tr><td>C–C</td><td>154 pm</td></tr><tr><td>C=C</td><td>134 pm</td></tr><tr><td>C≡C</td><td>120 pm</td></tr></tbody></table></div>`
  },
  'l-structuur': {
    snap: `<p>In een structuurformule zie je alleen de elektronen die <b>gedeeld</b> worden. Een lewisstructuur laat ook de rest van de buitenste elektronen zien.</p>
<p>Een voorbeeld: H₂S.</p>
<ol><li>S heeft 6 valentie-elektronen, elke H heeft er 1. Samen 8, dus <b>4 paren</b>.</li>
<li>Twee paren zijn nodig voor de bindingen S–H.</li>
<li>Er blijven twee paren over. Die zet je als puntjes bij S.</li></ol>
<p>Controleer het oktet van S: 2 streepjes en 2 vrije paren zijn samen 4 paren, dus 8 elektronen. Een streepje telt bij <b>beide</b> atomen mee, want het paar is van allebei.</p>`,
    meer: `<p>Waarom juist acht? De buitenste schil van een edelgas bevat acht elektronen (bij helium twee). Zo'n volle schil is heel stabiel. Door te delen komen atomen op hetzelfde aantal.</p>
<p>De regel geldt streng voor C, N, O en F. Er zijn uitzonderingen.</p>
<ul><li>Boor heeft vaak genoeg aan zes elektronen.</li>
<li>Atomen uit de derde periode en lager, zoals S en P, kunnen er meer dan acht om zich heen hebben. In SF₆ zijn het er twaalf.</li>
<li>Een deeltje met een oneven aantal elektronen, zoals NO, kan nooit overal een oktet hebben. Het is een radicaal.</li></ul>`
  },
  'l-stappenplan': {
    snap: `<p>Loop de stappen na met een ander molecuul: HOCl.</p>
<ol><li><b>Structuurformule.</b> H heeft covalentie 1, O 2 en Cl 1. O moet dus in het midden: H–O–Cl.</li>
<li><b>Aanvullen tot een oktet.</b> O heeft 2 streepjes, dus nog 2 vrije paren. Cl heeft 1 streepje, dus nog 3 vrije paren. H is klaar met 1 streepje.</li>
<li><b>Controle.</b> Tel de elektronen: 2 bindingen en 5 vrije paren zijn 7 paren, dus 14 elektronen. De atomen brengen mee: 1 + 6 + 7 = 14. Het klopt.</li></ol>
<p>Die laatste telling is je beste controle. Kom je te hoog of te laag uit, dan staat er ergens een streepje of een vrij paar fout.</p>`,
    meer: `<p>Bij een ion verandert het totaal. Een minlading betekent een extra elektron, een pluslading een elektron minder.</p>
<p>Je kunt ook vooraf uitrekenen hoeveel bindingen er moeten zijn. Een voorbeeld: NOCl, met N in het midden.</p>
<ol><li>Nodig voor drie oktetten: 3 × 8 = 24.</li><li>Beschikbaar: 5 + 6 + 7 = 18.</li>
<li>Het tekort wordt opgelost door te delen: 24 − 18 = 6 elektronen, dus <b>3 bindingen</b>.</li></ol>
<p>Drie bindingen over twee plekken: één dubbele en één enkele. Met O=N–Cl zijn er geen formele ladingen.</p>`,
    voorkennis: [{ stap: 'l-structuur', tekst: 'Stap: Lewisstructuur', waarom: 'Daar staat wat een vrij elektronenpaar en een oktet zijn.' }]
  },
  'l-formeel': {
    snap: `<p>Er zijn twee manieren van tellen. Die worden vaak verward.</p>
<ul><li>Voor het <b>oktet</b> tel je een binding als twee elektronen.</li>
<li>Voor de <b>formele lading</b> verdeel je de binding eerlijk: elk atoom krijgt er één.</li></ul>
<p>Een voorbeeld: het amide-ion NH₂⁻. N heeft 2 vrije paren en 2 bindingen.</p>
<p class="uh-som">op N: 2 × 2 + 2 = 6 elektronen<br>N heeft normaal 5 valentie-elektronen<br>formele lading: 5 − 6 = −1</p>
<div data-uh-anim="eerlijk-delen"></div>
<p>Eén elektron te veel geeft −1. Dat voelt omgekeerd, maar elektronen zijn negatief.</p>`,
    meer: `<p>Met wat oefening zie je de lading aan het aantal bindingen. Heeft het atoom een oktet, dan geldt:</p>
<ul><li>net zoveel bindingen als zijn covalentie: lading 0;</li>
<li>één binding te veel: +1;</li><li>één binding te weinig: −1.</li></ul>
<p>Waarom? Een extra binding ontstaat doordat het atoom een eigen vrij paar gaat delen. Het raakt daarbij één elektron kwijt. Bij een binding te weinig heeft het juist een paar helemaal voor zich.</p>
<p>Voor C werkt de regel ook, maar alleen met een oktet. Een C-atoom met drie bindingen en geen vrij paar heeft zes elektronen om zich heen en lading +1.</p>`,
    voorkennis: [{ stap: 'l-stappenplan', tekst: 'Stap: Stappenplan', waarom: 'Daar staat hoe je eerst de vrije elektronenparen vindt.' }]
  },
  'l-molecuul': {
    snap: `<p>Een molecuul is neutraal als de formele ladingen <b>samen</b> nul zijn. Elk atoom apart hoeft dat niet te zijn.</p>
<p>Een voorbeeld: lachgas, N₂O. Een van de structuren is N≡N–O.</p>
<div class="tabelvak"><table><thead><tr><th>atoom</th><th>elektronen</th><th>lading</th></tr></thead><tbody>
<tr><td>linker N</td><td>2 + 3 = 5</td><td>0</td></tr>
<tr><td>middelste N</td><td>0 + 4 = 4</td><td>+1</td></tr>
<tr><td>O</td><td>6 + 1 = 7</td><td>−1</td></tr></tbody></table></div>
<p>In de tweede kolom staan eerst de elektronen van de vrije paren, dan één elektron per binding. Samen: 0 + 1 − 1 = 0. Dat hoort bij een neutraal molecuul.</p>`,
    meer: `<p>Formele en partiële lading beantwoorden een andere vraag.</p>
<div class="tabelvak"><table><thead><tr><th>formele lading</th><th>partiële lading (δ)</th></tr></thead><tbody>
<tr><td>boekhouding: elk paar eerlijk verdeeld</td><td>werkelijkheid: het paar ligt dichter bij één atoom</td></tr>
<tr><td>altijd een heel getal</td><td>een klein deel van een lading</td></tr>
<tr><td>volgt uit tellen</td><td>volgt uit de elektronegativiteit</td></tr></tbody></table></div>
<p>Ze kunnen elkaar zelfs tegenwerken. Bij koolstofmonoxide wijzen de formele ladingen de ene kant op en trekt O de elektronen de andere kant op. Ze heffen elkaar bijna op: het molecuul is maar een heel zwakke dipool.</p>`,
    voorkennis: [{ stap: 'l-formeel', tekst: 'Stap: Formele lading', waarom: 'Daar staat hoe je de formele lading van één atoom uitrekent.' }]
  },
  'l-stabielst': {
    snap: `<p>Vergelijk de structuren in twee rondes. Ronde 2 heb je alleen nodig als ronde 1 gelijk eindigt.</p>
<ol><li>Welke structuur heeft de <b>minste</b> formele ladingen?</li>
<li>Gelijk? Kijk dan waar de minlading zit. Die hoort op het atoom dat het hardst aan elektronen trekt.</li></ol>
<p>Een voorbeeld: het cyanaation OCN⁻.</p>
<ul><li>⁻O–C≡N: één minlading, op O.</li><li>O=C=N⁻: één minlading, op N.</li></ul>
<p>Ronde 1 is gelijk. Ronde 2: O heeft EN 3,5 en N heeft 3,0. De eerste structuur is dus het stabielst.</p>`,
    meer: `<p>Waarom zijn formele ladingen ongunstig? Tegengestelde ladingen uit elkaar houden kost energie. En gelijke ladingen naast elkaar stoten elkaar af. Een structuur waarin twee buuratomen allebei + zijn, mag je daarom meteen wegstrepen.</p>
<p>De minder stabiele structuur is niet onzin. Het echte ion is een mengsel, waarin de stabielste het zwaarst meetelt. Bij OCN⁻ zit er dus ook op N een deel van de negatieve lading. Daarom kan het ion met O én met N aan een ander deeltje vastgaan.</p>`,
    voorkennis: [{ stap: 'l-formeel', tekst: 'Stap: Formele lading', waarom: 'Daar staat hoe je de ladingen vindt die je hier vergelijkt.' }]
  },
  'l-mesomerie': {
    snap: `<p>Het misverstand: het deeltje springt <b>niet</b> heen en weer tussen de tekeningen. Er is één deeltje. Onze manier van tekenen schiet tekort, omdat een streepje altijd tussen twee atomen moet staan.</p>
<p>Vergelijk het met een muildier. Je kunt het beschrijven als een beetje paard en een beetje ezel. Het is nooit het ene moment een paard en het volgende een ezel.</p>
<p>Een voorbeeld: het methanoaation HCOO⁻. De dubbele binding kan bij de ene O of bij de andere O staan. In het echt zijn beide C–O-bindingen gelijk: elk "anderhalf". Op elke O zit een halve minlading.</p>`,
    meer: `<p>Het bewijs komt uit metingen van bindingslengten. Bij benzeen, C₆H₆, teken je om en om enkele en dubbele bindingen. Dan zou je twee lengten verwachten.</p>
<div class="tabelvak"><table><thead><tr><th>binding</th><th>lengte</th></tr></thead><tbody>
<tr><td>C–C</td><td>154 pm</td></tr><tr><td>C=C</td><td>134 pm</td></tr><tr><td>benzeen, alle zes</td><td>139 pm</td></tr></tbody></table></div>
<p>Waarom maakt mesomerie stabieler? De elektronen zijn over meer atomen verspreid. Een lading die is uitgesmeerd, kost minder energie dan een lading op één plek. Daarom staat een zuur als ethaanzuur zijn H⁺ makkelijker af dan ethanol: het ion dat overblijft, kan zijn lading over twee O-atomen verdelen.</p>`
  },

  /* ---------- Polair en ruimtelijk ---------- */
  'r-en': {
    snap: `<p>Denk aan touwtrekken om een elektronenpaar. De elektronegativiteit is de kracht van elk atoom.</p>
<ul><li>Even sterk: het paar blijft in het midden. De binding is apolair.</li>
<li>Eén is sterker: het paar schuift naar die kant. Daar komt een beetje extra negatieve lading: δ−. De ander komt tekort: δ+.</li></ul>
<p>Een voorbeeld: de binding C–F.</p>
<p class="uh-som">ΔEN = 4,0 − 2,5 = 1,5 → groter dan 0,4 → polair<br>F trekt het hardst: F is δ−, C is δ+</p>
<p>δ (delta) betekent hier "een beetje". Het paar blijft gedeeld. Er ontstaan geen ionen.</p>`,
    meer: `<p>In het periodiek systeem zit een patroon. De elektronegativiteit stijgt van links naar rechts en daalt van boven naar beneden.</p>
<ul><li>Naar rechts krijgt de kern meer protonen, terwijl de buitenste schil dezelfde blijft. De kern trekt harder.</li>
<li>Naar beneden komt er een schil bij. Het gedeelde paar zit verder van de kern en wordt door de binnenste elektronen afgeschermd.</li></ul>
<p>Fluor staat rechtsboven en trekt het hardst. Linksonder staan de metalen die elektronen bijna vanzelf afstaan. Polaire atoombinding en ionbinding zijn dus geen losse hokjes: hoe groter ΔEN, hoe meer het delen op geven gaat lijken.</p>`,
    voorkennis: [{ stap: 's-atoombinding', tekst: 'Stap: De atoombinding', waarom: 'Daar staat wat een gemeenschappelijk elektronenpaar is.' }]
  },
  'r-bouw': {
    snap: `<p>Bind een paar ballonnen met de knoopjes aan elkaar. Ze duwen elkaar weg tot ze zo ver mogelijk uit elkaar staan.</p>
<ul><li>2 ballonnen: recht tegenover elkaar.</li><li>3 ballonnen: een platte driehoek.</li><li>4 ballonnen: niet plat, maar een tetraëder.</li></ul>
<p>Elke ballon is een plek met elektronen rond het centrale atoom: een gebonden atoom of een vrij paar. Een dubbele binding wijst maar één kant op en is dus één ballon.</p>
<p>Een voorbeeld: COCl₂, met C in het midden. C zit vast aan O (dubbel) en aan twee Cl, zonder vrije paren. Omringingsgetal 3: een vlakke driehoek.</p>`,
    meer: `<p>Waarom is het bij vier groepen 109,5° en niet 90°? Op papier teken je een kruis, met hoeken van 90°. In de ruimte kan het beter. Klap twee van de vier naar voren en twee naar achteren, dan komt er tussen elk paar meer ruimte. De grootste hoek die voor alle vier tegelijk lukt, is 109,5°.</p>
<p>Er bestaan ook hogere omringingsgetallen.</p>
<ul><li>5, zoals in PCl₅: drie in een driehoek, één erboven en één eronder.</li>
<li>6, zoals in SF₆: een achtvlak, met hoeken van 90°.</li></ul>
<p>De theorie voorspelt de vorm goed, maar zegt niets over hoe sterk een binding is.</p>`
  },
  'r-vrij': {
    snap: `<p>Er zijn twee vragen, met elk een eigen antwoord.</p>
<ol><li>Hoe staan de <b>elektronenparen</b>? Daarbij tel je de vrije paren mee.</li>
<li>Hoe ziet het <b>molecuul</b> eruit? Daarbij kijk je alleen naar de atomen.</li></ol>
<p>Een voorbeeld: NF₃. N heeft 5 valentie-elektronen. Drie zijn er nodig voor de bindingen met F. Er blijven er twee over: 1 vrij paar.</p>
<p class="uh-som">omringingsgetal: 3 + 1 = 4 → de paren vormen een tetraëder</p>
<p>Denk nu het vrije paar weg. Je ziet N met drie F-atomen eronder: een piramide. Het vrije paar is onzichtbaar, maar duwt wel.</p>`,
    meer: `<p>Waarom duwt een vrij paar harder? Een bindend paar wordt door twee kernen aangetrokken. Het zit uitgerekt tussen de atomen en is smal. Een vrij paar heeft maar één kern. Het blijft dicht bij dat atoom en neemt daar meer ruimte in.</p>
<p>De bindende paren worden daardoor iets naar elkaar toe geduwd. Hoe meer vrije paren, hoe kleiner de hoek.</p>
<p>Bij grotere centrale atomen is het effect sterker dan je zou denken. In H₂S is de hoek maar ongeveer 92°. De bindingen zijn langer, dus de H-atomen zitten elkaar minder in de weg.</p>`,
    voorkennis: [{ stap: 'r-bouw', tekst: 'Stap: Ruimtelijke bouw', waarom: 'Daar staat wat het omringingsgetal is.' }]
  },
  'r-dipool': {
    snap: `<p><b>Di-pool</b> betekent twee polen. Het molecuul heeft een positieve en een negatieve kant, een beetje zoals een magneet twee kanten heeft.</p>
<p>Een voorbeeld: CH₃Cl.</p>
<ol><li>De binding C–Cl is polair. Cl trekt harder: δ−.</li>
<li>De drie C–H-bindingen zijn apolair en tellen niet mee.</li>
<li>De negatieve kant zit dus bij Cl. De andere kant is een beetje positief.</li></ol>
<p>Zulke moleculen draaien zo dat een δ+-kant naast een δ−-kant ligt. Ze plakken daardoor iets sterker aan elkaar. Om te koken moet je ze losmaken, en dat kost meer energie.</p>`,
    meer: `<p>Je kunt het zien. Wrijf een ballon op met een wollen trui en houd hem naast een dun straaltje water. De straal buigt naar de ballon toe. De watermoleculen draaien zich met de aangetrokken kant naar de lading. Bij een straaltje wasbenzine gebeurt er bijna niets.</p>
<p>Een magnetron werkt met dipolen. De golven wisselen een paar miljard keer per seconde van richting. De watermoleculen proberen mee te draaien en botsen daarbij tegen hun buren. Zo ontstaat warmte. Daarom wordt eten met veel water snel heet.</p>`,
    voorkennis: [{ stap: 'r-en', tekst: 'Stap: Elektronegativiteit', waarom: 'Daar staat hoe je bepaalt welk atoom δ− is.' }]
  },
  'r-geen-dipool': {
    snap: `<p>Zie elke polaire binding als iemand die aan een touw trekt. Het centrale atoom staat in het midden.</p>
<ul><li>Trekken alle touwen even hard en <b>gelijk verdeeld</b> rondom, dan komt het midden niet van zijn plaats. Geen dipool.</li>
<li>Trekt één kant harder, of ontbreekt er een touw aan één kant, dan is er wel een kant δ− en een kant δ+.</li></ul>
<p>Twee voorbeelden met een tetraëder:</p>
<ul><li>CF₄: vier gelijke C–F-bindingen, rondom verdeeld. Geen dipool.</li>
<li>CH₃F: één F trekt, de drie H-atomen niet. Wel een dipool.</li></ul>
<p>In de animatie is elk touw een pijl. Liggen de pijlen achter elkaar en kom je terug bij het begin, dan heffen ze elkaar op.</p>
<div data-uh-anim="kop-aan-staart"></div>
<p>Teken dus altijd eerst de ruimtelijke bouw. Op plat papier vergis je je snel.</p>`,
    meer: `<p>CO₂ is geen dipool. Toch is het een broeikasgas, en broeikasgassen nemen infrarode straling op doordat er een wisselende dipool ontstaat. Hoe kan dat?</p>
<p>De atomen in een molecuul staan niet stil. Ze trillen. Bij één van die trillingen wordt de ene C=O-binding langer terwijl de andere korter wordt. Op dat moment zijn de twee kanten niet gelijk en is het molecuul even wél een dipool. Een halve trilling later is het andersom.</p>
<p>N₂ en O₂ bestaan uit twee gelijke atomen. Hoe ze ook trillen, er ontstaat nooit een dipool. Daarom zijn het geen broeikasgassen, al is de lucht er vol van.</p>`,
    voorkennis: [{ stap: 'r-bouw', tekst: 'Stap: Ruimtelijke bouw', waarom: 'Daar staat hoe je de vorm van een molecuul vindt.' }]
  },

  /* ---------- Moleculaire stoffen ---------- */
  'm-rooster': {
    snap: `<p>In een moleculaire stof zijn er <b>twee</b> soorten bindingen. Houd ze uit elkaar.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>binding</th></tr></thead><tbody>
<tr><td>in een molecuul</td><td>atoombinding, sterk</td></tr>
<tr><td>tussen moleculen</td><td>vanderwaalsbinding, zwak</td></tr></tbody></table></div>
<p>Vergelijk het met een stapel dozen met plakband ertussen. De dozen zelf zijn stevig. Het plakband trek je zo los.</p>
<p>Een zwaarder molecuul heeft meer elektronen en vaak een groter oppervlak. Dat is een langer stuk plakband.</p>`,
    meer: `<p>Waar komt die aantrekking vandaan, als de moleculen neutraal zijn? De elektronen bewegen voortdurend. Heel even zitten er aan één kant iets meer. Dat molecuul is dan een kleine, tijdelijke dipool. Het duwt de elektronen van zijn buurman opzij, en ook die wordt even een dipool. De twee trekken elkaar aan. Een moment later is het patroon anders, maar de aantrekking blijft.</p>
<p>De vorm telt ook mee. Pentaan is een lang molecuul en kookt bij 36 °C. Dimethylpropaan heeft dezelfde formule, C₅H₁₂, maar is bijna een bolletje. Bolletjes raken elkaar op één punt. Het kookt al bij ongeveer 10 °C.</p>`
  },
  'm-smelten': {
    snap: `<p>Kijk wat er in de damp zit. Kook je wasbenzine, dan komt er damp van wasbenzine af. Koel je die af, dan heb je weer wasbenzine. De moleculen zijn dus nooit kapotgegaan. Ze zijn alleen van elkaar losgeraakt.</p>
<ul><li><b>Vast</b>: elk molecuul heeft een vaste plek.</li>
<li><b>Vloeibaar</b>: ze glijden langs elkaar.</li>
<li><b>Gas</b>: ze zijn helemaal los.</li></ul>
<p>Gaan de atoombindingen wel kapot, dan ontstaat er een andere stof. Dat is geen smelten of koken meer, maar een reactie.</p>`,
    meer: `<p>Het verschil in energie is enorm. Neem 1 mol methaan.</p>
<div class="tabelvak"><table><thead><tr><th>wat je doet</th><th>ongeveer</th></tr></thead><tbody>
<tr><td>vloeibaar methaan verdampen</td><td>8 kJ</td></tr>
<tr><td>alle C–H-bindingen verbreken</td><td>1660 kJ</td></tr></tbody></table></div>
<p>Dat is een factor 200. Lang voordat de moleculen zelf breken, is de stof dus al een gas.</p>
<p>Bij heel grote moleculen kan het andersom zijn. Er zijn dan zoveel contactplekken tussen de moleculen dat de atoombindingen eerder breken. Hout en veel eiwitten smelten daarom niet, maar verkolen.</p>`,
    voorkennis: [{ stap: 'm-rooster', tekst: 'Stap: Het molecuulrooster', waarom: 'Daar staat het verschil tussen de binding in en tussen moleculen.' }]
  },
  'm-hbrug': {
    snap: `<p>De naam misleidt: een waterstofbrug is geen atoombinding in een molecuul. Het is een extra sterke aantrekking <b>tussen</b> moleculen.</p>
<p>Er zijn twee dingen nodig.</p>
<ol><li>Een H-atoom dat <b>vastzit aan</b> O of N. Dat H is flink δ+.</li>
<li>Een O of N in een ander molecuul, met een vrij elektronenpaar.</li></ol>
<p>Kijk dus waar de H-atomen aan vastzitten, niet alleen of er een O of N in de formule staat.</p>
<ul><li>N₂H₄: de H-atomen zitten aan N. Wel waterstofbruggen.</li>
<li>CH₃Cl: de H-atomen zitten aan C. Geen waterstofbruggen.</li></ul>`,
    meer: `<p>Waarom juist H? Een H-atoom heeft maar één elektron. Trekt O dat naar zich toe, dan blijft er aan de buitenkant bijna een kale kern over. Een ander molecuul kan daar heel dichtbij komen. Bij een groter atoom zitten er altijd binnenste elektronen in de weg.</p>
<p>Een waterstofbrug is ongeveer tien tot twintig keer zo zwak als een atoombinding. Eén brug laat makkelijk los. Veel bruggen samen zijn sterk.</p>
<p>Je lichaam gebruikt dat. De twee strengen van DNA zitten met waterstofbruggen aan elkaar. Stevig genoeg om de informatie te bewaren, zwak genoeg om open te ritsen als het DNA gekopieerd wordt.</p>`
  },
  'm-ijs': {
    snap: `<p>Waar komt het getal vier vandaan? Kijk naar één watermolecuul.</p>
<ul><li>Het heeft twee H-atomen. Elk kan één brug maken naar een O van een ander molecuul.</li>
<li>Het O-atoom heeft twee vrije elektronenparen. Elk kan één H van een ander molecuul vasthouden.</li></ul>
<p class="uh-som">2 bruggen via H + 2 bruggen via O = 4</p>
<p>Die vier wijzen naar de hoeken van een tetraëder. Om dat voor elk molecuul te laten kloppen, moeten er gaten in het rooster zitten. Bij smelten breekt een deel van de bruggen. Losse moleculen vallen in de gaten. Hetzelfde aantal moleculen neemt nu minder ruimte in: water is zwaarder per liter dan ijs.</p>`,
    meer: `<p>Water is het zwaarst per liter bij <b>4 °C</b>. Van 0 tot 4 °C storten er nog steeds stukjes open structuur in. Daarboven wint het gewone uitzetten.</p>
<p>In een vijver is dat van levensbelang. In de herfst koelt het bovenste water af en zakt, tot alles 4 °C is. Koelt de bovenlaag verder af, dan wordt die lichter en blijft boven. Daar ontstaat ijs, en dat ijs isoleert. Onderin blijft het 4 °C en overleven de vissen.</p>
<p>Bij bijna elke andere stof is het vaste deel zwaarder. Zou water zo werken, dan vroor een vijver van onder naar boven dicht.</p>`,
    voorkennis: [{ stap: 'm-hbrug', tekst: 'Stap: De waterstofbrug', waarom: 'Daar staat tussen welke atomen een waterstofbrug ontstaat.' }]
  },
  'm-hydrofiel': {
    snap: `<p><b>Hydro</b> is water, <b>fiel</b> is houden van, <b>foob</b> is bang voor.</p>
<p>Water houdt zichzelf stevig vast met waterstofbruggen. Een vreemd molecuul mag er alleen tussen als het zelf ook bruggen aanbiedt.</p>
<ul><li>Ureum heeft twee NH₂-groepen. Het past zo in het netwerk van water: hydrofiel.</li>
<li>Kaarsvet bestaat uit lange ketens van C en H. Het biedt niets aan. Het water sluit zich weer en duwt het vet eruit: hydrofoob.</li></ul>
<p>Vuistregel: <b>soort zoekt soort</b>. Hydrofiele stoffen mengen met water, hydrofobe stoffen mengen met elkaar.</p>`,
    meer: `<p>Veel moleculen hebben een hydrofiel én een hydrofoob deel. Dan gaat het om de verhouding. Een klein alkanol mengt in elke verhouding met water. Bij pentaan-1-ol, met vijf C-atomen, lost er nog maar ongeveer 2 gram op in 100 gram water. De OH-groep is dezelfde, maar de staart is te lang.</p>
<p>Zeep maakt daar gebruik van. Een zeepdeeltje heeft een lange hydrofobe staart en een geladen, hydrofiele kop. De staarten steken in het vet, de koppen in het water. Zo wordt een vetdruppel verpakt en kan hij met het water mee.</p>`,
    voorkennis: [{ stap: 'm-hbrug', tekst: 'Stap: De waterstofbrug', waarom: 'Daar staat welke groepen waterstofbruggen vormen.' }]
  },

  /* ---------- Metalen ---------- */
  't-binding': {
    snap: `<p>Neem calcium. Elk atoom heeft twee valentie-elektronen.</p>
<ol><li>In het metaal laten alle atomen hun twee buitenste elektronen los.</li>
<li>Van elk atoom blijft een Ca²⁺-rest over, op een vaste plek.</li>
<li>De losse elektronen horen bij niemand. Ze bewegen door het hele stuk metaal.</li></ol>
<p>De positieve resten zouden elkaar wegduwen. De negatieve elektronen ertussen werken als lijm.</p>
<p>Let op het woord <b>atoomrest</b>. Het is een positief deeltje, maar we noemen het geen ion van een zout: het metaal als geheel is neutraal, want de elektronen zijn er nog.</p>`,
    meer: `<p>Met de vrije elektronen verklaar je bijna alle eigenschappen van een metaal.</p>
<ul><li><b>Stroom:</b> sluit je een batterij aan, dan schuiven de elektronen allemaal een kant op.</li>
<li><b>Warmte:</b> snelle elektronen botsen verderop tegen atoomresten en geven zo energie door.</li>
<li><b>Glans:</b> ze nemen licht op en zenden het meteen weer uit.</li></ul>
<p>Warm je een metaal op, dan geleidt het <b>slechter</b>. De atoomresten trillen harder en zitten de elektronen in de weg. Bij een zout dat smelt, is het net andersom: daar komen de geladen deeltjes juist pas vrij door te verwarmen.</p>`
  },
  't-vervorm': {
    snap: `<p>Denk aan een stapel vellen papier met een laagje honing ertussen. Je kunt de vellen verschuiven. De honing blijft ze vasthouden, waar ze ook liggen.</p>
<ol><li>De hamer duwt een laag atoomresten opzij.</li>
<li>Elke atoomrest krijgt nieuwe buren. Maar alle buren zijn gelijk: positieve resten.</li>
<li>De vrije elektronen stromen mee en zitten er meteen weer tussen.</li></ol>
<p>Kijk in de animatie naar het bovenste rooster. Het onderste is een zout, ter vergelijking.</p>
<div data-uh-anim="zelfde-duw"></div>
<p>Na het schuiven is de situatie dus hetzelfde als ervoor. Er is geen reden om te breken. Daarom kun je van koper een dunne draad trekken en van aluminium folie walsen.</p>`,
    meer: `<p>In het echt schuift een laag niet in één keer. Dat zou heel veel kracht kosten. Vergelijk het met een zwaar tapijt. Het hele tapijt verschuiven lukt niet. Maak je er een plooi in en duw je die plooi naar de overkant, dan gaat het makkelijk.</p>
<p>In een metaalkristal zitten zulke plooien al: foutjes in de stapeling, <b>dislocaties</b>. Bij buigen lopen die door het kristal.</p>
<p>Buig een paperclip een paar keer heen en weer. Hij wordt eerst stugger en breekt dan. Er zijn zoveel dislocaties bij gekomen dat ze elkaar blokkeren. Een smid maakt het metaal weer zacht door het te gloeien.</p>`
  },
  't-legering': {
    snap: `<p>Leg een laag even grote knikkers in een bak en schuif er een tweede laag overheen. Dat gaat soepel. Leg nu tussen de onderste knikkers een paar grotere. De bovenste laag blijft daarachter haken.</p>
<p>In een legering is dat ook zo.</p>
<ul><li>Zuiver metaal: alle atomen zijn even groot. De lagen zijn glad en schuiven makkelijk.</li>
<li>Legering: hier en daar zit een groter of kleiner atoom. De lagen zijn hobbelig.</li></ul>
<p>De binding is nog steeds een metaalbinding, met vrije elektronen. Een legering geleidt dus ook stroom. Er is geen nieuwe stof met een vaste formule ontstaan: het blijft een mengsel.</p>`,
    meer: `<p>De andere atomen kunnen op twee manieren in het rooster zitten.</p>
<ul><li><b>Op de plek</b> van een gewoon atoom, als ze ongeveer even groot zijn. Zo zit tin in brons.</li>
<li><b>In de gaten</b> tussen de atomen, als ze veel kleiner zijn. Zo zit koolstof in staal. Minder dan 1% koolstof maakt ijzer al veel harder.</li></ul>
<p>Mengen verandert meer dan de hardheid. Het smeltpunt ligt vaak lager: soldeer smelt makkelijker dan de metalen waar het uit bestaat. En chroom in roestvast staal vormt een dun oxidelaagje dat het ijzer beschermt.</p>`,
    voorkennis: [{ stap: 't-vervorm', tekst: 'Stap: Metalen zijn vervormbaar', waarom: 'Daar staat waarom lagen in een zuiver metaal makkelijk schuiven.' }]
  },

  /* ---------- Zouten en netwerken ---------- */
  'z-binding': {
    snap: `<p>Plus en min trekken elkaar aan. Hoe hard, hangt af van twee dingen.</p>
<div class="tabelvak"><table><thead><tr><th>wat verandert</th><th>de ionbinding wordt</th></tr></thead><tbody>
<tr><td>grotere ladingen</td><td>sterker</td></tr><tr><td>grotere ionen, dus meer afstand</td><td>zwakker</td></tr></tbody></table></div>
<p>Het effect van de afstand zie je als je alleen het negatieve ion groter maakt:</p>
<p class="uh-som">NaCl 801 °C → NaBr 747 °C → NaI 661 °C</p>
<p>Het effect van de lading is veel groter. Van 1+ met 1− naar 2+ met 2− maakt de aantrekking ongeveer vier keer zo sterk (2 × 2). Kijk daarom eerst naar de lading en pas daarna naar de grootte.</p>`,
    meer: `<p>Een ion hoort niet bij één ander ion. In keukenzout heeft elk Na⁺ zes Cl⁻ als buren, en elk Cl⁻ zes Na⁺. Er bestaan in het kristal geen losse NaCl-moleculen. De formule geeft alleen de <b>verhouding</b>.</p>
<p>Gelijke ladingen stoten elkaar ook af. Toch wint de aantrekking, want de tegengestelde buren zitten het dichtst bij.</p>
<p>Hoe de ionen stapelen, hangt af van hun grootte. Cesium is veel groter dan natrium. Er passen acht Cl⁻-ionen omheen in plaats van zes, en CsCl heeft dan ook een ander rooster dan NaCl.</p>`
  },
  'z-bros': {
    snap: `<p>Teken een schaakbord. Wit is +, zwart is −. Elk vakje heeft alleen buren van de andere kleur. Alles trekt elkaar aan.</p>
<ol><li>Schuif nu de bovenste helft één vakje opzij.</li>
<li>Langs de naad ligt wit tegen wit en zwart tegen zwart.</li>
<li>Over de hele naad stoten de ionen elkaar af.</li>
<li>De helften springen uit elkaar.</li></ol>
<p>Bij een metaal is het bord maar één kleur. Daar maakt schuiven niets uit.</p>
<p>Kijk in de animatie naar het onderste rooster. Het bovenste is een metaal, ter vergelijking.</p>
<div data-uh-anim="zelfde-duw"></div>
<p><b>Bros</b> is iets anders dan zwak. Een zoutkristal is hard: het kost moeite om er een kras in te maken. Maar als het bezwijkt, breekt het ineens.</p>`,
    meer: `<p>Een kristal breekt niet willekeurig. Het <b>splijt</b> langs vlakken waar de ionen netjes naast elkaar liggen. Sla een blokje keukenzout stuk en je krijgt kleinere blokjes, weer met rechte hoeken. Bekijk ze met een loep. De vorm van het rooster is dus met het blote oog te zien.</p>
<p>Je botten en tanden bestaan voor een groot deel uit een zout van calcium en fosfaat. Alleen dat zout zou veel te bros zijn. In bot zit er een netwerk van taaie eiwitvezels doorheen. Het zout geeft de hardheid, de vezels voorkomen dat een scheur doorloopt.</p>`,
    voorkennis: [{ stap: 't-vervorm', tekst: 'Stap: Metalen zijn vervormbaar', waarom: 'Vergelijk wat er bij een metaal gebeurt als je een laag verschuift.' }]
  },
  'z-geleiden': {
    snap: `<p>Voor stroom heb je twee dingen nodig: deeltjes <b>met een lading</b>, en die deeltjes moeten <b>vrij kunnen bewegen</b>. Eén van de twee is niet genoeg.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>geladen?</th><th>vrij?</th></tr></thead><tbody>
<tr><td>vast zout</td><td>ja, ionen</td><td>nee</td></tr>
<tr><td>gesmolten zout</td><td>ja, ionen</td><td>ja</td></tr>
<tr><td>moleculaire stof</td><td>nee</td><td>–</td></tr>
<tr><td>metaal</td><td>ja, elektronen</td><td>ja</td></tr></tbody></table></div>
<p>Alleen met twee keer ja geleidt de stof. Bij een metaal bewegen elektronen, bij een zout de ionen zelf.</p>`,
    meer: `<p>Als ionen stroom geleiden, gebeurt er nog iets. De positieve ionen gaan naar de minpool en de negatieve naar de pluspool. Daar kunnen ze niet verder de draad in. Ze nemen elektronen op of staan ze af, en worden een andere stof.</p>
<p>Zo wordt aluminium gemaakt. Aluminiumoxide wordt opgelost in een gesmolten zout en er gaat een heel grote stroom doorheen. Aan de minpool ontstaat vloeibaar aluminium.</p>
<p>Een metaaldraad verandert niet door stroom. Een zoutoplossing dus wel. Dat heet elektrolyse.</p>`,
    voorkennis: [{ stap: 'z-binding', tekst: 'Stap: De ionbinding', waarom: 'Daar staat hoe de ionen in een vast zout zitten.' }]
  },
  'n-atoomrooster': {
    snap: `<p>Bij een moleculaire stof is er een plek waar het molecuul ophoudt. Daar zit een zwakke binding, en daar begint het smelten. In een atoomrooster is zo'n plek er niet. Het hele kristal is één stuk.</p>
<ul><li>Methaan: C met vier H. H heeft maar één binding, dus het molecuul is af. Methaan is een gas.</li>
<li>Diamant: C met vier C. Elk van die C-atomen gaat weer verder met drie andere. Het houdt nooit op.</li></ul>
<p>Beide hebben sterke atoombindingen. Alleen bij diamant moet je die ook echt verbreken om de stof te laten smelten.</p>
<p>Bij zand is SiO₂ dus geen molecuul, maar de verhouding: twee O op elke Si.</p>`,
    meer: `<p>Grafiet bestaat ook alleen uit C-atomen. Toch is het zacht genoeg om mee te schrijven. Elk C-atoom zit daar vast aan <b>drie</b> andere, in platte lagen van zeshoeken.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>diamant</th><th>grafiet</th></tr></thead><tbody>
<tr><td>bindingen per C</td><td>4</td><td>3</td></tr><tr><td>hardheid</td><td>heel hard</td><td>zacht</td></tr>
<tr><td>stroom</td><td>nee</td><td>ja</td></tr></tbody></table></div>
<p>Tussen de lagen werkt alleen een zwakke vanderwaalsbinding. De lagen glijden daardoor makkelijk over elkaar. Het vierde valentie-elektron van elk C-atoom is over en kan door de laag bewegen. Daarom geleidt grafiet. Eén losse laag heet grafeen.</p>`
  },
  'n-overzicht': {
    snap: `<p>Stel twee vragen, in deze volgorde.</p>
<ol><li><b>Ontstaat er een nieuwe stof?</b> Zo nee, dan is het smelten, koken of oplossen. Zo ja, dan is het een reactie.</li><li><b>Wat voor stof is het?</b> Een moleculaire stof, een zout, een metaal of een atoomrooster.</li></ol>
<div class="tabelvak"><table><thead><tr><th>gebeurtenis</th><th>nieuwe stof?</th><th>verbroken</th></tr></thead><tbody>
<tr><td>kaarsvet smelt</td><td>nee</td><td>binding tussen moleculen</td></tr>
<tr><td>lood smelt</td><td>nee</td><td>deel van de metaalbinding</td></tr>
<tr><td>kaliumbromide smelt</td><td>nee</td><td>ionbinding</td></tr>
<tr><td>waterstof verbrandt</td><td>ja</td><td>atoombindingen in H₂ en O₂</td></tr></tbody></table></div>
<p>De fout die het vaakst voorkomt: denken dat een molecuul bij koken uit elkaar valt.</p>`,
    meer: `<p>Ook een metaal kan reageren. Neem natrium in chloorgas:</p>
<p class="uh-som">2 Na + Cl₂ → 2 NaCl</p>
<ul><li>In natrium verdwijnt het metaalrooster: de <b>metaalbinding</b> wordt verbroken.</li><li>In Cl₂ breekt de <b>atoombinding</b>.</li><li>In het zout ontstaan <b>ionbindingen</b>.</li></ul>
<p>Bindingen verbreken kost altijd energie. Bindingen vormen levert energie op. Hier levert het vormen van het ionrooster veel meer op dan het verbreken kost. Daarom komt er warmte en licht vrij.</p>`,
    voorkennis: [{ stap: 'm-smelten', tekst: 'Stap: Smelten en koken', waarom: 'Daar zie je dat moleculen heel blijven.' }, { stap: 't-binding', tekst: 'Stap: De metaalbinding', waarom: 'Daar staat wat een metaal bij elkaar houdt.' }]
  },

  /* ---------- hbo/wo ---------- */
  'h-cel': {
    snap: `<p>Een eenheidscel is een denkbeeldig doosje. De atomen op de rand worden gedeeld met de doosjes ernaast. Je telt alleen het deel dat binnen valt.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>gedeeld door</th><th>telt voor</th></tr></thead><tbody>
<tr><td>hoekpunt</td><td>8 cellen</td><td>⅛</td></tr><tr><td>ribbe</td><td>4 cellen</td><td>¼</td></tr>
<tr><td>vlak</td><td>2 cellen</td><td>½</td></tr><tr><td>binnenin</td><td>1 cel</td><td>1</td></tr></tbody></table></div>
<p>Een voorbeeld: CsCl. Op de hoekpunten zit Cl⁻, in het midden Cs⁺.</p>
<p class="uh-som">Cl⁻: 8 × ⅛ = 1 · Cs⁺: 1 × 1 = 1</p>
<p>Per cel is er dus één formule-eenheid CsCl. Controleer altijd of de verhouding klopt met de formule.</p>`,
    meer: `<p>Hoeveel van de ruimte is echt gevuld? Neem de atomen als bollen die elkaar raken.</p>
<p>In een fcc-cel raken ze elkaar langs de diagonaal van een vlak. Daar liggen vier stralen op een rij.</p>
<p class="uh-som">4r = a√2, dus r = 0,354·a<br>vulling = 4 × (4/3)πr³ / a³ = 0,74</p>
<p>74% is het hoogste dat met gelijke bollen kan. Een groenteboer die sinaasappels stapelt, komt op hetzelfde uit. Bij een bcc-cel is het 68%. Dat de meeste metalen een van deze stapelingen hebben, is logisch: de metaalbinding heeft geen richting, dus elk atoom wil zoveel mogelijk buren.</p>`
  },
  'h-dichtheid': {
    snap: `<p>Dichtheid is massa gedeeld door volume. Dat doe je hier voor één cel.</p>
<ol><li><b>Massa van de cel:</b> Z atomen, elk met massa M / N<sub>A</sub>.</li><li><b>Volume van de cel:</b> a³.</li></ol>
<p>Een voorbeeld: lood. fcc, dus Z = 4. M = 207,2 g/mol en a = 495,1 pm.</p>
<p class="uh-som">a = 495,1 × 10⁻¹⁰ cm = 4,951 × 10⁻⁸ cm<br>a³ = 1,214 × 10⁻²² cm³<br>massa = 4 × 207,2 / 6,022 × 10²³ = 1,376 × 10⁻²¹ g<br>ρ = 1,376 × 10⁻²¹ / 1,214 × 10⁻²² = 11,3 g/cm³</p>
<p>De meeste fouten zitten in de eenheid. 1 pm = 10⁻¹⁰ cm, en die macht gaat bij a³ ook tot de derde.</p>`,
    meer: `<p>Hoe meet je a? Met röntgenstraling. De golflengte is ongeveer even groot als de afstand tussen de lagen atomen. Bij bepaalde hoeken versterken de teruggekaatste golven elkaar. Uit die hoeken volgt de afstand.</p>
<p>Je kunt de formule ook omdraaien. Meet je ρ, M en a heel nauwkeurig, dan vind je het getal van Avogadro. Daarvoor is een bijna volmaakte bol van zuiver silicium gemaakt. Mede door die metingen kon N<sub>A</sub> in 2019 op een vaste waarde worden gezet, als nieuwe basis voor de mol.</p>`,
    voorkennis: [{ stap: 'h-cel', tekst: 'Stap: De eenheidscel', waarom: 'Daar staat hoe je Z telt.' }]
  },
  'h-rooster': {
    snap: `<p>De formule heeft een teller (ladingen) en een noemer (afstand). Reken een vergelijkingsgetal uit; de eenheid is niet van belang.</p>
<p>Een voorbeeld: SrO en NaI. Stralen in pm: Sr²⁺ 118, O²⁻ 140, Na⁺ 102, I⁻ 220.</p>
<p class="uh-som">SrO: 2 × 2 / (118 + 140) = 0,0155<br>NaI: 1 × 1 / (102 + 220) = 0,0031</p>
<p>SrO komt vijf keer zo hoog uit. Gemeten is het ongeveer 4,6 keer. De schatting is dus goed genoeg om te vergelijken.</p>
<p>De teller verandert in sprongen: 1, 2, 4, 6, 9. De noemer verandert maar een beetje. Begin daarom altijd bij de ladingen.</p>`,
    meer: `<p>Je kunt de roosterenergie niet rechtstreeks meten. Verhit je een zout, dan krijg je geen gas van losse ionen. Je berekent haar via een omweg: de <b>Born-Haberkringloop</b>.</p>
<ol><li>Begin bij het zout en ontleed het in de elementen.</li>
<li>Maak van het metaal losse atomen, en van het niet-metaal ook.</li>
<li>Haal elektronen van het metaalatoom af (ionisatie-energie).</li>
<li>Geef ze aan het niet-metaalatoom (elektronenaffiniteit).</li></ol>
<p>Je eindigt bij losse ionen in de gasfase. Volgens de wet van Hess is de som van deze stappen gelijk aan de roosterenergie.</p>`,
    voorkennis: [{ naar: '../energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar staat de wet van Hess: de route maakt voor het verschil in energie niet uit.' }]
  },

  vervolg: [
    { naar: '../zouten/index.html', tekst: 'Zouten', waarom: 'Daar ga je verder met wat er met de ionen gebeurt als een zout oplost.' },
    { naar: '../reactiemechanismen/index.html', tekst: 'Reactiemechanismen', waarom: 'Daar gebruik je lewisstructuren en δ+ en δ− om te zien hoe een reactie verloopt.' },
    { naar: '../materialen/index.html', tekst: 'Materialen', waarom: 'Daar zie je hoe de bindingen de eigenschappen van echte materialen bepalen.' }
  ]
};
