/* Gaswisseling en hemoglobine — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js).
   Links zijn relatief vanaf de pagina: biologie/ademhaling/ademhaling-vwo.html. */
import { stroomAnimatie } from '../tegenstroom.js';
import { doodAnimatie } from './dode-ruimte.js';

/* Animatie bij Tegenstroom: dezelfde als in Nieren, met water en bloed als namen bij de buizen (zie ../tegenstroom.js).
   Gespiegeld, zodat het water net als in het beeld van het kieuwplaatje van rechts naar links stroomt. */
stroomAnimatie('stromen-kieuw', { buizen: [{ naam: 'water', lid: 'het' }, { naam: 'bloed', lid: 'het' }], stof: 'O₂', spiegel: true });
/* Animatie bij Dode ruimte: één teug lucht als kolom die naar binnen en weer naar buiten schuift (zie ./dode-ruimte.js).
   Eigen getallen: een teug van 0,80 L, zoals in de som eronder. De oefenvragen rekenen met andere teugen. */
doodAnimatie('dode-ruimte');

export const HULP = {
  /* ---------- Ventilatie ---------- */
  'v-weg': {
    snap: `<p>Zie de luchtwegen als een boom die op zijn kop staat.</p>
<ol><li>De stam is de <b>luchtpijp</b>.</li>
<li>De twee dikke takken zijn de <b>bronchiën</b>: één naar elke long.</li>
<li>De dunne twijgjes zijn de <b>bronchiolen</b>.</li>
<li>De blaadjes zijn de <b>longblaasjes</b>.</li></ol>
<p>Alleen in de blaadjes gaat zuurstof naar het bloed. Alles ervoor is aanvoer: de lucht stroomt er alleen doorheen. Dat verschil heb je later nodig bij de dode ruimte.</p>`,
    meer: `<p>De luchtpijp en de bronchiën hebben ringen van <b>kraakbeen</b>. Die houden de buis open, ook als de druk erin laag is.</p>
<p>Bronchiolen hebben geen kraakbeen. Om hun wand ligt glad spierweefsel. Daarmee kan je lichaam ze wijder en nauwer maken. Dat is handig bij inspanning, maar het is ook de reden dat juist de bronchiolen bij een astma-aanval dichtknijpen.</p>`
  },
  'v-in': {
    snap: `<p>Een long kan zelf niets: er zit geen spier in. De long volgt de borstkas. Zet de oorzaken en gevolgen op een rij.</p>
<ol><li>De ademspieren trekken samen.</li>
<li>De borstkas wordt groter. De long zit eraan vast en rekt mee.</li>
<li>Dezelfde hoeveelheid lucht zit nu in een grotere ruimte. De druk daalt.</li>
<li>Buiten is de druk nu hoger dan binnen. Lucht stroomt van hoge naar lage druk: naar binnen.</li></ol>
<p>Het werkt als een injectiespuit. Trek je de zuiger uit, dan stroomt er vanzelf lucht in.</p>`,
    meer: `<p>Het middenrif is in rust een koepel. Trekken de spieren samen, dan wordt de koepel platter. Hij duwt de organen in je buik omlaag. Daarom komt je buik naar voren als je inademt.</p>
<p>Het drukverschil is klein: minder dan 1% van de luchtdruk. Dat is genoeg, want de luchtwegen zijn wijd en geven weinig weerstand. Worden ze nauwer, zoals bij astma, dan moeten de spieren veel harder werken voor dezelfde luchtstroom.</p>`
  },
  'v-uit': {
    snap: `<p>Rustig uitademen kost geen spierkracht. Het gaat vanzelf, net als een ballon die leegloopt als je hem loslaat.</p>
<ol><li>De ademspieren ontspannen.</li>
<li>Het middenrif bolt weer omhoog en de ribben zakken.</li>
<li>Het uitgerekte longweefsel veert terug, zoals een elastiek.</li>
<li>De ruimte wordt kleiner, dus de druk in de longen stijgt tot boven de druk buiten.</li>
<li>Lucht stroomt naar buiten.</li></ol>
<p>Inademen is dus actief (spieren werken) en rustig uitademen is passief.</p>`,
    meer: `<p>De long veert om twee redenen terug. In het weefsel zitten <b>elastische vezels</b>. En in elk longblaasje ligt een laagje vocht dat het blaasje kleiner wil trekken, zoals een waterdruppel bol trekt.</p>
<p>Die tweede kracht is zo sterk dat de blaasjes zouden dichtklappen. Cellen in de wand maken daarom een zeepachtige stof: <b>surfactant</b>. Die maakt de kracht van het vochtlaagje kleiner. Te vroeg geboren baby's maken er nog te weinig van en hebben daardoor moeite met ademen.</p>`
  },
  'v-diep': {
    snap: `<p>Zet de vier situaties in een tabel.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>rustig</th><th>diep</th></tr></thead><tbody>
<tr><td>inademen</td><td>middenrif en buitenste tussenribspieren</td><td>dezelfde, plus nekspieren en borstspieren</td></tr>
<tr><td>uitademen</td><td>geen spieren: passief</td><td>buikspieren en binnenste tussenribspieren</td></tr></tbody></table></div>
<p>De buikspieren duwen de organen in je buik tegen het middenrif. Dat gaat daardoor verder omhoog. De binnenste tussenribspieren trekken de ribben omlaag.</p>
<p>Een ezelsbruggetje: <b>bui</b>tenste tussenribspieren maken de borstkas wijder (naar buiten), <b>bin</b>nenste maken hem kleiner (naar binnen).</p>`
  },
  'v-vliezen': {
    snap: `<p>Leg twee natte glasplaatjes op elkaar. Je kunt ze makkelijk langs elkaar schuiven, maar je trekt ze bijna niet van elkaar los.</p>
<p>Zo zitten het longvlies (om de long) en het borstvlies (tegen de borstkas) aan elkaar. De long kan schuiven bij het ademen, maar moet de borstkas wel volgen.</p>
<p>Komt er door een gat lucht tussen de vliezen, dan laten ze los. De long is elastisch en veert in elkaar: een klaplong. De borstkas beweegt nog wel, maar de long gaat niet meer mee.</p>
<p>Elke long heeft zijn eigen vliezen. De andere long blijft dus werken.</p>`
  },

  /* ---------- Longvolumes ---------- */
  'l-respirogram': {
    snap: `<p>Zo lees je een respirogram.</p>
<ul><li>Horizontaal staat de <b>tijd</b>.</li>
<li>Verticaal staat het <b>volume</b> lucht in de longen.</li>
<li>Gaat de lijn omhoog, dan adem je in. Gaat hij omlaag, dan adem je uit.</li></ul>
<p>Het <b>ademvolume</b> is het hoogteverschil tussen een top en het dal ernaast bij gewoon ademen. Het is dus een verschil, niet de hoogte van de top zelf.</p>
<p>Tel je de golven in één minuut, dan heb je de ademfrequentie. Samen geven ze hoeveel lucht je per minuut ververst:</p>
<p class="uh-som">10 keer per minuut × 0,5 L = 5 L per minuut</p>`
  },
  'l-vitaal': {
    snap: `<p>De vitale capaciteit bestaat uit drie stukken die je optelt.</p>
<ol><li>Het gewone <b>ademvolume</b>.</li>
<li>Wat je daarna nog extra kunt <b>in</b>ademen.</li>
<li>Wat je na een gewone uitademing nog extra kunt <b>uit</b>ademen.</li></ol>
<p class="uh-som">bijvoorbeeld: 0,5 + 2,6 + 1,2 = 4,3 L</p>
<p>In de grafiek is het de afstand van de hoogste top tot het diepste dal.</p>`,
    meer: `<p>De vitale capaciteit verschilt per persoon. Lange mensen hebben een grotere borstkas en dus een grotere vitale capaciteit. Bij het ouder worden wordt hij kleiner, doordat het longweefsel minder elastisch wordt.</p>
<p>Training maakt de longen zelf nauwelijks groter. Wel worden de ademspieren sterker, zodat je iets dieper kunt in- en uitademen. Gemiddelde waarden staan in Binas 83B.</p>`
  },
  'l-rest': {
    snap: `<p>Het restvolume kun je niet uitademen, hoe hard je ook perst. Een spirometer meet alleen lucht die naar buiten komt. Het restvolume staat dus niet in een gewoon respirogram.</p>
<p class="uh-som">totale longcapaciteit = vitale capaciteit + restvolume, bijvoorbeeld 4,3 + 1,0 = 5,3 L</p>
<p>Waarom is die lucht nuttig? Tussen twee ademhalingen stroomt het bloed gewoon door. Dankzij de lucht die achterblijft, gaat de gaswisseling ook dan door.</p>`,
    meer: `<p>Verse lucht mengt bij elke ademhaling met de lucht die was achtergebleven. Daardoor verandert de lucht in de longblaasjes maar weinig.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>O₂</th><th>CO₂</th></tr></thead><tbody>
<tr><td>buitenlucht</td><td>21%</td><td>0,04%</td></tr>
<tr><td>lucht in de longblaasjes</td><td>ongeveer 14%</td><td>ongeveer 5,5%</td></tr></tbody></table></div>
<p>Het bloed dat langs de longblaasjes stroomt, heeft zo steeds bijna dezelfde omgeving. Dat maakt de samenstelling van je bloed stabiel.</p>`
  },
  'l-hutchinson': { geen: 'Historische foto. De werking van een spirometer staat in de eerste stap van dit onderwerp.' },
  'l-nu': {
    meer: `<p>De arts laat je zo diep mogelijk inademen en daarna zo hard mogelijk uitblazen. Een gezond persoon blaast in de eerste seconde ongeveer 80% van zijn vitale capaciteit uit.</p>
<p>Zijn de luchtwegen nauwer, dan is de weerstand groter. De lucht komt er wel uit, maar trager. Het deel in de eerste seconde is dan kleiner.</p>
<p>Met dezelfde test ziet een arts ook het verschil tussen astma en COPD. Na een puf die de luchtwegen wijder maakt, wordt de uitslag bij astma duidelijk beter. Bij COPD verandert er weinig.</p>`
  },
  'l-dode': {
    snap: `<p>Aan het eind van een uitademing zitten je luchtwegen nog vol <b>gebruikte</b> lucht. Volg in de animatie één teug van 0,8 L. Elk stukje van de balk is even veel lucht.</p>
<div data-uh-anim="dode-ruimte"></div>
<p>De gebruikte lucht gaat als eerste terug naar de longblaasjes. Pas daarna komt er verse lucht achteraan. Het laatste stuk van de teug blijft in de luchtwegen staan en gaat ongebruikt weer naar buiten.</p>
<p class="uh-som">teug van 0,8 L: 0,8 − 0,15 = 0,65 L verse lucht in de longblaasjes</p>
<p>De dode ruimte gaat er bij <b>elke</b> ademteug af, hoe groot of klein die teug ook is.</p>
<p>In je longen blijft altijd veel lucht achter. Daarvan is maar een klein stuk getekend.</p>`,
    meer: `<p>Daarom is langzaam en diep ademen beter dan snel en oppervlakkig. Vergelijk twee manieren om 6 L per minuut te ademen.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>per teug vers</th><th>per minuut vers</th></tr></thead><tbody>
<tr><td>30 keer 0,2 L</td><td>0,2 − 0,15 = 0,05 L</td><td>30 × 0,05 = 1,5 L</td></tr>
<tr><td>10 keer 0,6 L</td><td>0,6 − 0,15 = 0,45 L</td><td>10 × 0,45 = 4,5 L</td></tr></tbody></table></div>
<p>Evenveel lucht door je mond, maar drie keer zoveel verse lucht in de longblaasjes.</p>`
  },
  'l-snorkel': {
    snap: `<p>Een snorkel is een verlengstuk van je luchtwegen. Ook daarin blijft na het uitademen gebruikte lucht staan. De inhoud van de snorkel tel je bij de dode ruimte op.</p>
<p class="uh-som">dode ruimte: 0,15 + 0,25 = 0,40 L<br>verse lucht per teug van 0,5 L: 0,5 − 0,40 = 0,10 L</p>
<p>Je borstkas beweegt gewoon en het voelt als ademen. Toch komt er bijna geen verse lucht in de longblaasjes.</p>`,
    meer: `<p>Er is nog een reden dat een lange snorkel niet werkt. Onder water drukt het water op je borstkas. Op 1 meter diepte is dat al 10 kPa extra. De lucht in de snorkel heeft de gewone luchtdruk.</p>
<p>Om in te ademen moeten je ademspieren je borstkas tegen die waterdruk in groter maken. Dat lukt ze al op ongeveer een halve meter diepte niet goed meer. Duikers ademen daarom lucht uit een fles, onder dezelfde druk als het water om hen heen.</p>`
  },

  /* ---------- Gaswisseling ---------- */
  'g-blaasjes': {
    meer: `<p>70 m² is ongeveer een derde van een tennisveld. Hoe past dat in je borstkas?</p>
<p>Verdeel je een ruimte in heel veel kleine bolletjes, dan krijg je veel meer wand bij hetzelfde volume. Eén grote zak met de inhoud van je longen zou minder dan een halve vierkante meter wand hebben. Honderden miljoenen blaasjes geven honderden keren zoveel.</p>
<p>Je ziet dit principe vaker in de biologie: darmvlokken in de dunne darm, haarvaten in een spier en kieuwplaatjes bij een vis.</p>`
  },
  'g-wand': {
    snap: `<p>Volg één O₂-molecuul.</p>
<ol><li>Het lost op in het vochtlaagje aan de binnenkant van het longblaasje.</li>
<li>Het gaat door de wand van het longblaasje: één laag platte cellen.</li>
<li>Het gaat door de wand van het haarvat: ook één laag platte cellen.</li>
<li>Het komt in het bloedplasma en gaat een rode bloedcel in.</li></ol>
<p>Samen is dat minder dan een duizendste millimeter.</p>
<p>Er is geen pomp en er is geen ATP nodig. O₂ gaat door <b>diffusie</b> van de plek waar er veel is (de lucht) naar de plek waar er weinig is (het bloed). Voor CO₂ is het precies andersom: veel in het bloed, weinig in de lucht.</p>`,
    meer: `<p>Bij gassen reken je met de <b>partiële druk</b>: het deel van de totale druk dat door één gas komt.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>pO₂</th><th>pCO₂</th></tr></thead><tbody>
<tr><td>lucht in het longblaasje</td><td>13,3 kPa</td><td>5,3 kPa</td></tr>
<tr><td>bloed dat aankomt</td><td>5,3 kPa</td><td>6,1 kPa</td></tr></tbody></table></div>
<p>Het verschil voor CO₂ is veel kleiner dan voor O₂. Toch gaat CO₂ net zo vlot over. Het lost namelijk ongeveer twintig keer zo goed op in water en komt daardoor makkelijker door het vochtlaagje en de cellen.</p>`
  },
  'g-fick': {
    snap: `<p>Lees de formule als een breuk. Wat boven de streep staat, maakt het transport sneller. Wat eronder staat, maakt het trager.</p>
<p>Vergelijk het met een volle zaal die leegloopt.</p>
<div class="tabelvak"><table><thead><tr><th>letter</th><th>in de zaal</th><th>in de long</th></tr></thead><tbody>
<tr><td>A</td><td>het aantal deuren</td><td>het oppervlak van alle longblaasjes samen</td></tr>
<tr><td>Δc</td><td>hoeveel voller het binnen is dan buiten</td><td>het verschil tussen lucht en bloed</td></tr>
<tr><td>Δx</td><td>de lengte van de gang</td><td>de dikte van vocht en wanden</td></tr></tbody></table></div>
<p>D is een vast getal dat bij de stof en het materiaal hoort. n is hoeveel er per seconde overgaat.</p>`,
    meer: `<p>De formule laat ook zien <b>hoeveel</b> iets uitmaakt.</p>
<ul><li>Wordt A twee keer zo klein, dan wordt n twee keer zo klein.</li>
<li>Wordt Δx twee keer zo groot, dan wordt n ook twee keer zo klein.</li>
<li>Gebeurt het allebei, dan blijft er een kwart over.</li></ul>
<p>Je lichaam kan Δc zelf bijsturen. Adem je dieper en sneller, dan wordt de lucht in de longblaasjes beter ververst. De O₂-concentratie daar stijgt en Δc wordt groter. A en Δx liggen vast door de bouw van de long. Bij longziekten veranderen juist die.</p>`
  },
  'g-tijd': {
    snap: `<p>Het gaat hier om reserve.</p>
<p class="uh-som">beschikbaar: 0,75 s · nodig: ongeveer 0,3 s</p>
<p>In rust is het bloed dus al vol als het nog niet halverwege het haarvat is. De rest van de tijd is over.</p>
<p>Bij inspanning stroomt het bloed sneller. Een rode bloedcel is dan maar ongeveer 0,25 s bij het longblaasje. In een gezonde long is dat net genoeg.</p>
<p>Is de wand dikker of het oppervlak kleiner, dan duurt het vullen langer. In rust merk je daar weinig van, want er is reserve. Bij inspanning is de tijd te kort. Daarom krijgen mensen met een longziekte het vaak eerst benauwd bij inspanning.</p>`
  },
  'g-kieuw': {
    meer: `<p>Ademen in water is lastiger dan ademen in lucht. In een liter water zit ongeveer dertig keer zo weinig O₂ als in een liter lucht. Water is bovendien zwaar en stroperig.</p>
<p>Een vis pompt het water daarom niet heen en weer, zoals wij met lucht doen. Het water stroomt in één richting: door de bek naar binnen, langs de kieuwen en onder het kieuwdeksel naar buiten. Zo hoeft de vis het zware water niet steeds af te remmen en om te keren. Er is ook geen dode ruimte.</p>`
  },
  'g-kieuwplaatjes': { geen: 'Kijkopdracht bij een foto. Het oppervlak is in de stap ervoor uitgelegd, de stroomrichting volgt in de stap erna.' },
  'g-tegenstroom': {
    snap: `<p>Bekijk het met getallen. 100 betekent: verzadigd met O₂. Het water stroomt al een tijd langs het kieuwplaatje.</p>
<div data-uh-anim="stromen-kieuw"></div>
<p><b>Meestroom.</b> Het water raakt O₂ kwijt en het bloed krijgt erbij. Ze komen samen uit op het gemiddelde. Hoger kan het bloed dan niet komen.</p>
<p><b>Tegenstroom.</b> Het bloed komt binnen waar het water weggaat. Dat water is al veel O₂ kwijt, maar het bloed heeft daar nog minder. Verderop is het bloed rijker aan O₂, en het water ernaast ook. Het water heeft dus overal iets meer O₂ dan het bloed ernaast.</p>
<p>Een kieuw werkt met tegenstroom.</p>`
  },

  /* ---------- Astma en COPD ---------- */
  'z-trilharen': {
    meer: `<p>Sigarettenrook verlamt de trilharen en maakt ze op den duur kapot. Tegelijk gaan de slijmcellen door de prikkeling meer slijm maken.</p>
<p>Er is dus meer slijm en minder afvoer. Het slijm blijft in de luchtwegen liggen, met de bacteriën en het stof erin. Hoesten is dan de enige manier om het weg te krijgen: de rokershoest.</p>
<p>'s Nachts, als iemand niet rookt, herstellen de trilharen een beetje en schuiven ze slijm omhoog. Daarom hoesten rokers vaak het meest in de ochtend.</p>`
  },
  'z-astma': {
    snap: `<p>Houd twee dingen uit elkaar.</p>
<ul><li><b>Altijd aanwezig:</b> het slijmvlies is ontstoken, wat gezwollen en overgevoelig.</li>
<li><b>Bij een aanval:</b> een prikkel zoals stuifmeel, rook, koude lucht of inspanning laat de spiertjes om de bronchiolen samentrekken. De buisjes worden dan nog veel nauwer.</li></ul>
<p>Welke factor van Fick verandert? De longblaasjes zelf zijn gezond: oppervlak en wand zijn normaal. Maar er komt minder verse lucht aan. De lucht in de longblaasjes bevat daardoor minder O₂. Het verschil met het bloed, Δc, wordt kleiner.</p>`,
    meer: `<p>Bij astma horen twee soorten medicijnen, en ze passen bij de twee dingen die misgaan.</p>
<ul><li>Een <b>luchtwegverwijder</b> laat de spiertjes ontspannen. Hij werkt binnen een paar minuten en is voor een aanval.</li>
<li>Een <b>ontstekingsremmer</b> maakt het slijmvlies rustiger. Hij werkt langzaam en wordt elke dag gebruikt.</li></ul>
<p>Uitademen gaat bij een aanval moeilijker dan inademen. Bij het inademen wordt de borstkas groter en trekt hij de luchtwegen iets open. Bij het uitademen worden ze juist samengedrukt. Dat geeft het piepende geluid.</p>`
  },
  'z-bronchus': { geen: 'Kijkopdracht bij een foto. De ontsteking is in de stap ervoor uitgelegd.' },
  'z-bronchitis': {
    snap: `<p>Het verschil met astma: dit komt niet in aanvallen, maar is er altijd.</p>
<p>Door jarenlange prikkeling, meestal door rook, zijn er meer slijmcellen gekomen en zijn de trilharen beschadigd. Er is meer slijm en het wordt slechter afgevoerd.</p>
<p>Dat slijm heeft twee gevolgen.</p>
<ol><li>De luchtwegen zijn nauwer. Er komt minder verse lucht in de longblaasjes: Δc wordt kleiner.</li>
<li>Waar slijm op het weefsel ligt, moet O₂ door een extra laag: Δx wordt groter.</li></ol>
<p>Het oppervlak van de longblaasjes blijft bij deze ziekte gelijk.</p>`
  },
  'z-emfyseem': {
    snap: `<p>Gezond longweefsel lijkt op een tros druiven: heel veel kleine bolletjes. Bij longemfyseem gaan de tussenwanden kapot. Uit veel kleine blaasjes ontstaat één grote holte.</p>
<p>In die holte past evenveel lucht. Maar er is veel minder wand, en gaswisseling gebeurt alleen aan de wand. Het oppervlak A wordt dus kleiner.</p>
<p>Er gaat nog meer verloren. Met de wanden verdwijnen ook de haarvaten die erin liepen, en de elastische vezels. De long veert slechter terug. Uitademen kost dan moeite en er blijft veel gebruikte lucht achter.</p>
<p>Kapotte longblaasjes groeien niet terug.</p>`,
    meer: `<p>Hoe maakt rook de wanden kapot? De rook trekt afweercellen aan. Die geven enzymen af die eiwitten afbreken, ook de elastische vezels van de long zelf.</p>
<p>Normaal beschermt een eiwit uit de lever de long tegen deze enzymen. Bij rokers is er zoveel enzym dat de bescherming tekortschiet.</p>
<p>Een klein aantal mensen maakt door een erfelijke afwijking te weinig van dit beschermende eiwit. Zij kunnen al jong longemfyseem krijgen, ook zonder te roken. Dat laat zien dat het om een balans gaat tussen afbraak en bescherming.</p>`
  },
  'z-emfyseem-foto': { geen: 'Kijkopdracht bij een foto. Wat er bij longemfyseem verandert, staat in de stap ervoor.' },

  /* ---------- Hemoglobine en myoglobine ---------- */
  'h-binden': {
    snap: `<p>Tel het uit.</p>
<ul><li>Eén hemoglobine bestaat uit vier eiwitketens.</li>
<li>Elke keten heeft één heemgroep met één ijzer-ion.</li>
<li>Elk ijzer-ion bindt één O₂-molecuul.</li></ul>
<p>Eén hemoglobine vervoert dus hoogstens vier O₂-moleculen.</p>
<p>De vier ketens zitten aan elkaar vast. Bindt de eerste keten O₂, dan verandert hij een beetje van vorm. Hij trekt de andere drie mee. Hun bindingsplaats komt daardoor beter open te liggen. De eerste O₂ is dus het moeilijkst, de volgende gaan steeds makkelijker.</p>
<p>Loslaten werkt net zo: is de eerste eraf, dan volgen de andere makkelijker.</p>`,
    meer: `<p>O₂ wordt aan het ijzer <b>gebonden</b>, maar het ijzer roest niet. Het blijft Fe²⁺. De binding is zwak genoeg om weer los te laten.</p>
<p>Koolstofmonoxide (CO) bindt op dezelfde plek, maar ruim tweehonderd keer zo sterk. Een klein beetje CO in de lucht bezet daardoor al een groot deel van de heemgroepen. Er is dan geen plaats meer voor O₂. Zo ontstaat een koolmonoxidevergiftiging bij een slecht werkende kachel of geiser.</p>`
  },
  'h-s-vorm': {
    snap: `<p>Lees de kromme op twee plekken af en trek de waarden van elkaar af.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>pO₂</th><th>verzadiging</th></tr></thead><tbody>
<tr><td>longen</td><td>13,3 kPa</td><td>ongeveer 97%</td></tr>
<tr><td>weefsel in rust</td><td>5,3 kPa</td><td>ongeveer 75%</td></tr></tbody></table></div>
<p class="uh-som">afgifte: 97 − 75 = 22% van alle bindingsplaatsen</p>
<p>De S-vorm heeft twee voordelen.</p>
<ul><li><b>Boven is de kromme vlak.</b> Daalt de pO₂ in de longen een beetje, bijvoorbeeld in de bergen, dan raakt hemoglobine toch bijna vol.</li>
<li><b>In het midden is hij steil.</b> Daalt de pO₂ in een weefsel een beetje, dan komt er meteen veel O₂ los.</li></ul>`,
    voorkennis: [{ stap: 'h-binden', tekst: 'Stap: Vier plaatsen voor O₂', waarom: 'Daar staat waarom het binden steeds makkelijker gaat. Dat geeft de kromme zijn S-vorm.' }]
  },
  'h-bohr': {
    snap: `<p>'Naar rechts' is verwarrend. Kijk liever verticaal: kies één pO₂ en vergelijk de twee krommen. De rechter kromme ligt daar <b>lager</b>.</p>
<p>Lager betekent: hemoglobine houdt bij dezelfde pO₂ minder O₂ vast. Het heeft dus meer afgegeven.</p>
<p>Waar is de pCO₂ hoog, de pH laag en de temperatuur hoog? In een spier die hard werkt. Die maakt veel CO₂, zuur en warmte. Precies daar laat hemoglobine extra O₂ los.</p>
<p>In de longen is het andersom. CO₂ verdwijnt naar de lucht. De kromme schuift terug naar links en hemoglobine laadt weer goed vol.</p>`,
    meer: `<p>H⁺ en CO₂ binden niet aan het ijzer, maar aan aminozuren van de eiwitketens. Daardoor verandert de vorm van het hele molecuul een beetje. In die vorm past O₂ minder goed.</p>
<p>Dit is een voorbeeld van een regel die je bij eiwitten vaak tegenkomt: een stof die op de ene plek bindt, verandert wat er op een andere plek gebeurt. Bij enzymen heet dat allosterische regeling.</p>`
  },
  'h-myo': {
    snap: `<p>Onthoud het verschil in taak.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>hemoglobine</th><th>myoglobine</th></tr></thead><tbody>
<tr><td>plek</td><td>rode bloedcel</td><td>spiercel</td></tr>
<tr><td>taak</td><td>O₂ vervoeren</td><td>O₂ opslaan</td></tr>
<tr><td>bouw</td><td>vier ketens, vier heemgroepen</td><td>één keten, één heemgroep</td></tr></tbody></table></div>
<p>Myoglobine bindt O₂ sterker. In de spier stapt O₂ daarom over van hemoglobine naar myoglobine.</p>
<p>Myoglobine houdt het O₂ vast zolang er genoeg aanvoer is. Pas als de pO₂ in de spier heel laag wordt, bij zware inspanning, laat het los. Het is een reservetank.</p>
<p>Met maar één keten is er geen samenwerking tussen ketens. Daarom heeft de kromme geen S-vorm.</p>`,
    meer: `<p>Myoglobine is rood, net als hemoglobine. Spieren met veel myoglobine zijn donkerrood. Vergelijk de borst van een kip (licht, weinig myoglobine, korte inspanning) met die van een eend die lang vliegt (donker).</p>
<p>Zeehonden en walvissen hebben tot tien keer zoveel myoglobine in hun spieren als landdieren. Hun spieren zijn bijna zwart. Met die voorraad O₂ kunnen ze lang onder water blijven zonder adem te halen.</p>`
  },
  'h-krommen': {
    snap: `<p>Zo vergelijk je krommen. Trek een verticale lijn bij één pO₂. De kromme die daar het <b>hoogst</b> ligt, bindt O₂ het sterkst. Een kromme die meer naar links ligt, ligt ook hoger.</p>
<p>In de placenta stromen het bloed van de moeder en van het kind vlak langs elkaar. Ze mengen niet. De pO₂ is er voor beide ongeveer gelijk.</p>
<p>Bij die pO₂ is het hemoglobine van het kind sterker verzadigd dan dat van de moeder. Het kind 'trekt harder' aan O₂. De moeder geeft af, het kind neemt op.</p>
<p>Dezelfde redenering geldt voor myoglobine tegenover hemoglobine in een spier.</p>`,
    meer: `<p>Hemoglobine van een ongeboren kind heeft twee andere eiwitketens dan dat van een volwassene. Daardoor bindt het sterker.</p>
<p>Voor de ketens zijn er aparte genen. Rond de geboorte gaat het ene gen uit en het andere aan. In de eerste maanden wordt het hemoglobine stap voor stap vervangen door de volwassen vorm. Die geeft O₂ makkelijker af aan de weefsels, en dat past beter bij ademen met longen.</p>`
  },

  /* ---------- CO₂ en de regeling ---------- */
  'c-in': {
    snap: `<p>CO₂ reist op drie manieren mee.</p>
<div class="tabelvak"><table><thead><tr><th>manier</th><th>deel</th><th>waar</th></tr></thead><tbody>
<tr><td>als HCO₃⁻</td><td>ongeveer 70%</td><td>gemaakt in de rode bloedcel, vervoerd in het plasma</td></tr>
<tr><td>gebonden aan hemoglobine</td><td>ongeveer 25%</td><td>in de rode bloedcel</td></tr>
<tr><td>opgelost</td><td>ongeveer 5%</td><td>in het plasma</td></tr></tbody></table></div>
<p>De omzetting gaat zo:</p>
<p class="uh-som">CO₂ + H₂O → H⁺ + HCO₃⁻</p>
<p>Zonder enzym gaat deze reactie te traag: het bloed is maar kort in het haarvat. Koolzuuranhydrase zit in de rode bloedcel. Daarom gebeurt de omzetting daar, ook al reist het HCO₃⁻ daarna verder in het plasma.</p>`,
    meer: `<p>Bij de reactie ontstaat ook H⁺. Als dat vrij zou blijven, werd het bloed te zuur. Het H⁺ bindt daarom aan hemoglobine.</p>
<p>Dat heeft een mooi gevolg. Hemoglobine met H⁺ eraan laat O₂ makkelijker los: het Bohr-effect. Waar veel CO₂ het bloed in komt, komt dus vanzelf veel O₂ vrij.</p>
<p>Het HCO₃⁻ verlaat de rode bloedcel. Om de lading gelijk te houden, gaat er voor elk HCO₃⁻ een Cl⁻-ion naar binnen.</p>`,
    voorkennis: [{ stap: 'h-bohr', tekst: 'Stap: Het Bohr-effect', waarom: 'Daar staat wat CO₂ en H⁺ doen met de binding van O₂ aan hemoglobine.' }]
  },
  'c-uit': {
    snap: `<p>Het is één reactie die twee kanten op kan.</p>
<p class="uh-som">CO₂ + H₂O ⇄ H⁺ + HCO₃⁻</p>
<ul><li><b>In het weefsel</b> komt er steeds CO₂ bij. De reactie loopt naar rechts.</li>
<li><b>In de longen</b> verdwijnt CO₂ naar de lucht in het longblaasje. Er is links dus steeds te weinig. De reactie loopt naar links en maakt nieuw CO₂.</li></ul>
<p>Hetzelfde enzym, koolzuuranhydrase, versnelt beide richtingen. Welke kant het op gaat, hangt alleen af van waar CO₂ bijkomt of weggaat.</p>
<p>Hemoglobine helpt mee. In de longen bindt het O₂ en laat het daarbij H⁺ los. Dat H⁺ is nodig voor de reactie naar links.</p>`,
    voorkennis: [{ naar: '../../scheikunde/evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar zie je waarom een reactie de andere kant op loopt als je een stof weghaalt.' }]
  },
  'c-kring': {
    snap: `<p>Vul de regelkring in voor de ademhaling.</p>
<div class="tabelvak"><table><thead><tr><th>onderdeel</th><th>hier</th></tr></thead><tbody>
<tr><td>wat wordt bewaakt</td><td>vooral de pCO₂ van het bloed</td></tr>
<tr><td>receptor</td><td>chemoreceptoren</td></tr>
<tr><td>regelcentrum</td><td>ademcentrum in de hersenstam</td></tr>
<tr><td>effector</td><td>ademhalingsspieren</td></tr></tbody></table></div>
<p>Stijgt de pCO₂, dan ga je sneller en dieper ademen. Je ademt meer CO₂ uit, de pCO₂ daalt en het signaal wordt zwakker. Het gevolg remt de oorzaak: negatieve terugkoppeling.</p>
<p>Waarom telt O₂ minder zwaar? Hemoglobine is ook bij een wat lagere pO₂ nog bijna vol. Een kleine daling is dus niet erg. CO₂ maakt het bloed meteen zuurder, en dat is wel direct schadelijk.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar wordt een regelkring stap voor stap opgebouwd, met receptor, regelcentrum en effector.' }]
  },
  'c-receptor': {
    snap: `<p>De receptor meet eigenlijk geen CO₂, maar H⁺. Dat komt op hetzelfde neer:</p>
<p class="uh-som">CO₂ + H₂O → H⁺ + HCO₃⁻</p>
<p>Meer CO₂ betekent meer H⁺, dus een lagere pH.</p>
<p>De receptorcel geeft dat door met impulsen. Een impuls is altijd even sterk. De cel kan dus niet 'harder' vuren. Hij vuurt <b>vaker</b>: meer impulsen per seconde betekent meer CO₂.</p>`,
    meer: `<p>In het echt meet je lichaam op twee plekken.</p>
<ul><li>In de wand van de halsslagaders en de aortaboog. Deze receptoren reageren op pCO₂ en pH, en als enige ook op een sterk gedaalde pO₂.</li>
<li>In de hersenstam zelf. Deze cellen meten de pH van het hersenvocht. Zij geven de meeste aandrijving voor de ademhaling.</li></ul>
<p>Het lab tekent alleen de receptor bij de halsslagader, om de kring overzichtelijk te houden.</p>`,
    voorkennis: [{ naar: '../zenuwcellen/index.html', tekst: 'Zenuwcellen en impulsen', waarom: 'Daar staat waarom een impuls altijd even sterk is en hoe de sterkte van een prikkel in de frequentie zit.' }]
  },
  'c-centrum': {
    snap: `<p>Ademen gaat vanzelf, ook als je slaapt. Dat ritme komt uit het ademcentrum in de hersenstam.</p>
<ol><li>Het ademcentrum stuurt een reeks impulsen naar de ademspieren: je ademt in.</li>
<li>De impulsen stoppen. De spieren ontspannen: je ademt uit.</li>
<li>Daarna begint het opnieuw.</li></ol>
<p>De rekreceptoren zijn een beveiliging. Is de long ver uitgerekt, dan remmen zij het ademcentrum. De inademing stopt voordat de long te ver uitrekt.</p>
<p>Je kunt zelf ingrijpen, bijvoorbeeld je adem inhouden. Dat doen je grote hersenen. Het lukt maar even: de pCO₂ stijgt, en dan wint het ademcentrum.</p>`
  },
  'c-hyper': {
    snap: `<p>Volg de redenering in stappen.</p>
<ol><li>De drang om adem te halen komt van <b>CO₂</b>, niet van een tekort aan O₂.</li>
<li>Door vooraf diep en snel te ademen, daalt de pCO₂ sterk. Er komt bijna geen O₂ bij: hemoglobine was al voor 97% vol.</li>
<li>Onder water daalt de O₂ en stijgt de CO₂. Maar de CO₂ begint nu op een veel lagere waarde.</li>
<li>De O₂ wordt te laag voor de hersenen <b>voordat</b> de CO₂ hoog genoeg is om ademdrang te geven.</li></ol>
<p>De duiker raakt bewusteloos zonder dat hij het voelt aankomen. Dat gebeurt onder water, en dus is het levensgevaarlijk. Probeer dit nooit uit.</p>`,
    voorkennis: [{ stap: 'c-kring', tekst: 'Stap: De regelkring', waarom: 'Daar staat waarom de pCO₂ zwaarder telt dan de pO₂.' }]
  },

  vervolg: [
    { naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je waar de cel het O₂ voor gebruikt en waar het CO₂ vandaan komt.' },
    { naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar ga je verder met de pomp die het bloed langs de longblaasjes stuurt.' }
  ]
};
