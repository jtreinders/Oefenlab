/* Energiebanden en halfgeleiders — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import './hulpbeelden.js';
import '../../gedeeld/uitleghulp.js';
import { niveausAnimatie } from './niveaus-erbij.js';

export const HULP = {
  /* ---------- Banden ontstaan ---------- */
  'bn-een-atoom': {
    snap: `<p>Vergelijk een helling met een trap. Op een helling kun je op elke hoogte staan. Op een trap alleen op de treden, niet ertussen.</p>
<p>De energie van een elektron in een atoom werkt als een trap. Het elektron heeft de energie van trede 1, of die van trede 2, en nooit iets ertussenin. Dat bedoelen we met <b>discreet</b>: losse waarden. Het getal n is het nummer van de trede.</p>
<p>Wat is een <b>energieput</b>? De kern trekt aan het elektron. Het elektron zit daardoor vast, zoals een knikker in een kuil. Je moet er energie in stoppen om het eruit te krijgen. In het beeld is de put de kuil rechts. De streepjes links zijn de treden.</p>
<div data-uh-anim="en-trap"></div>`,
    meer: `<p>Waarom zijn er alleen losse waarden? Dat komt doordat een elektron zich ook als een golf gedraagt.</p>
<p>Denk aan een gitaarsnaar. Hij zit aan twee kanten vast. Daardoor kan hij alleen trillen in patronen die precies tussen de uiteinden passen: één buik, twee buiken, drie buiken. Iets ertussenin kan niet.</p>
<p>Een elektron in een put zit ook opgesloten. Er passen alleen golfpatronen in die bij de put horen. Elk patroon heeft zijn eigen energie. Zo ontstaan de niveaus n = 1, n = 2 en verder.</p>
<p>Hoe nauwer de put, hoe korter de golven moeten zijn en hoe verder de niveaus uit elkaar liggen.</p>
<div data-uh-anim="en-snaar"></div>`,
    voorkennis: [{ naar: '../quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Daar zie je waarom een opgesloten deeltje alleen bepaalde energieën kan hebben.' }]
  },
  'bn-twee-atomen': {
    snap: `<p><b>Tunnelen</b> betekent: door een wand heen gaan zonder genoeg energie om eroverheen te komen. Voor een knikker kan dat niet. Voor een elektron wel, als de wand dun genoeg is.</p>
<p>Staan twee putjes dicht bij elkaar, dan hoort het elektron niet meer bij één atoom. Het zit een beetje in allebei.</p>
<p>Vergelijk het met twee gelijke slingers die met een veertje aan elkaar zitten. Los van elkaar slingeren ze precies even snel. Aan elkaar gekoppeld kunnen ze samen op twee manieren bewegen: gelijk op, of tegen elkaar in. Die twee manieren hebben een iets andere frequentie.</p>
<p>Bij atomen gaat het net zo. Uit één niveau worden er twee, met bijna dezelfde energie.</p>
<div data-uh-anim="en-slingers"></div>`,
    meer: `<p>Dit splitsen is de reden dat atomen aan elkaar blijven zitten. Het is een atoombinding, bekeken met energieniveaus.</p>
<p>Neem twee waterstofatomen. Elk heeft één elektron op n = 1. Breng je ze dicht bij elkaar, dan splitst dat niveau in tweeën.</p>
<ul><li>Het ene nieuwe niveau ligt iets <b>lager</b> dan het oude.</li>
<li>Het andere ligt iets <b>hoger</b>.</li></ul>
<p>In elk niveau passen twee elektronen. De twee elektronen gaan dus allebei in het lage niveau zitten. Samen hebben ze nu minder energie dan toen de atomen los waren.</p>
<p>Om de atomen weer uit elkaar te halen moet je die energie terugbetalen. Daarom is H₂ een stabiel molecuul.</p>
<div data-uh-anim="en-binding"></div>`
  },
  'bn-veel-atomen': {
    snap: `<p>De regel is eenvoudig: zoveel atomen, zoveel toestanden per niveau.</p>
<div class="tabelvak"><table><thead><tr><th>aantal atomen</th><th>toestanden uit één niveau</th></tr></thead><tbody>
<tr><td>1</td><td>1</td></tr>
<tr><td>2</td><td>2</td></tr>
<tr><td>5</td><td>5</td></tr>
<tr><td>heel veel</td><td>even veel</td></tr></tbody></table></div>
<p>Let op wat er <b>niet</b> gebeurt. De strook wordt niet steeds breder als er atomen bij komen. De nieuwe toestanden komen <b>tussen</b> de oude in. Ze liggen dus steeds dichter op elkaar.</p>
<p>Kijk hoe dat gaat. Rechts komt er steeds één atoom bij. Links zie je de toestanden: elke streep is een energieniveau.</p>
<div data-uh-anim="niveaus-erbij"></div>
<p>Denk aan een piano waar je steeds meer toetsen tussen zet, zonder hem breder te maken. Op het laatst kun je de toetsen niet meer los van elkaar zien. Dat is een band.</p>
<p>De <b>band-gap</b> is het stuk tussen twee banden. Daar is geen enkele toestand.</p>`,
    meer: `<p>Hoeveel elektronen passen er in een band? Daar is een regel voor: in één toestand passen hoogstens <b>twee</b> elektronen. Dat is het uitsluitingsprincipe van Pauli.</p>
<p>Een band die uit N atomen is ontstaan, heeft N toestanden. Er is dus plaats voor 2N elektronen.</p>
<p>Daarmee kun je voorspellen of een band vol is.</p>
<ul><li>Levert elk atoom één elektron aan de band, dan zijn er N elektronen voor 2N plaatsen. De band is half vol.</li>
<li>Levert elk atoom er twee, dan zijn er 2N elektronen voor 2N plaatsen. De band is vol.</li></ul>
<p>Of een band vol is of niet, bepaalt of de stof stroom geleidt. Dat zie je in het volgende onderwerp.</p>
<div data-uh-anim="en-vol"></div>`
  },
  'bn-dichter': {
    snap: `<p>Waarom worden de banden breder? Volg de redenering.</p>
<ol><li>Staan de atomen dichter bij elkaar, dan is de wand tussen twee putjes dunner.</li>
<li>Een elektron tunnelt dan makkelijker van het ene atoom naar het andere.</li>
<li>De atomen beïnvloeden elkaar dus sterker.</li>
<li>Hoe sterker ze elkaar beïnvloeden, hoe verder de toestanden uit elkaar schuiven.</li></ol>
<p>De band wordt dus breder: de onderkant zakt en de bovenkant stijgt.</p>
<p>Ligt er een andere band vlak boven, dan gebeurt daar hetzelfde. De gap ertussen wordt van twee kanten kleiner. Schuiven de banden over elkaar heen, dan is de gap weg.</p>
<div data-uh-anim="en-breder"></div>`,
    meer: `<p>Kun je atomen dichter bij elkaar brengen? Ja, door er heel hard op te drukken.</p>
<p>Onder hoge druk verandert het gedrag van een stof. Een stof die gewoon een isolator is, kan dan een geleider worden. De banden worden zo breed dat ze gaan overlappen.</p>
<p>Het bekendste voorbeeld is waterstof. Op aarde is het een gas dat niet geleidt. Diep in Jupiter is de druk miljoenen keren zo hoog als hier. Daar gedraagt waterstof zich als een vloeibaar metaal. De stromen in die laag wekken het sterke magneetveld van de planeet op.</p>
<p>In het klein speelt het ook. Een vaste stof zet uit als hij warm wordt. De gap verandert dan een beetje mee.</p>
<div data-uh-anim="en-jupiter"></div>`
  },

  /* ---------- Geleider, halfgeleider, isolator ---------- */
  'gh-geleider': {
    snap: `<p>Een spanning geeft elk elektron een heel klein beetje extra energie. Het elektron kan die alleen aannemen als er een <b>lege toestand</b> is met net iets meer energie. Is die er niet, dan gebeurt er niets.</p>
<p>Vergelijk het met een zaal met stoelen.</p>
<ul><li>In een half gevulde zaal kan iedereen een stoel opschuiven. Er is beweging.</li>
<li>In een volle zaal kan niemand opschuiven, hoe hard je ook duwt.</li></ul>
<p>Bij natrium is de band half vol. Vlak boven elk elektron liggen lege toestanden. Een kleine spanning is genoeg om de elektronen te laten opschuiven. Bewegende elektronen zijn een stroom.</p>
<div data-uh-anim="en-stoelen"></div>`,
    meer: `<p>Een metaal geleidt goed, maar niet perfect. De elektronen botsen onderweg. Ze botsen tegen atomen die niet netjes op hun plaats zitten.</p>
<p>Wordt een metaal warmer, dan trillen de atomen heftiger. De elektronen worden vaker uit hun baan gestoten. De weerstand van een metaal <b>stijgt</b> dus met de temperatuur.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>bij verwarmen</th><th>oorzaak</th></tr></thead><tbody>
<tr><td>metaal</td><td>weerstand stijgt</td><td>meer botsingen</td></tr>
<tr><td>halfgeleider</td><td>weerstand daalt</td><td>meer vrije elektronen</td></tr></tbody></table></div>
<p>Bij een halfgeleider speelt het botsen ook mee. Het effect van de extra elektronen is alleen veel groter. Je ziet dat in het onderwerp NTC en LDR.</p>
<div data-uh-anim="en-trillen"></div>`
  },
  'gh-isolator': {
    snap: `<p>Denk weer aan de zaal met stoelen. Bij diamant is de zaal beneden helemaal vol. Niemand kan opschuiven. Er is wel een leeg balkon, maar dat ligt heel hoog en er is geen trap.</p>
<p>Het balkon is de geleidingsband. De hoogte ernaartoe is de gap: 5,3 eV.</p>
<p>Is dat veel? Vergelijk het met wat er beschikbaar is.</p>
<div class="tabelvak"><table><thead><tr><th>bron van energie</th><th>energie per elektron</th></tr></thead><tbody>
<tr><td>warmte bij kamertemperatuur, gemiddeld</td><td>ongeveer 0,03 eV</td></tr>
<tr><td>nodig bij diamant</td><td>5,3 eV in één keer</td></tr></tbody></table></div>
<p>Een elektron kan de energie niet opsparen. Het moet de sprong in één keer maken. Dat lukt bijna nooit.</p>
<div data-uh-anim="en-balkon"></div>`,
    meer: `<p>De grote gap verklaart ook waarom een diamant doorzichtig is.</p>
<p>Licht bestaat uit fotonen. Een foton van zichtbaar licht heeft een energie tussen ongeveer 1,7 en 3,3 eV. Dat is minder dan de gap van diamant.</p>
<p>Zo’n foton kan geen elektron naar de geleidingsband brengen. Het wordt dus niet opgenomen en gaat er gewoon doorheen.</p>
<p>Voor ultraviolet licht met een korte golflengte ligt dat anders. Die fotonen hebben meer dan 5,3 eV. Daarvoor is diamant ondoorzichtig.</p>
<p>Bij een metaal is het precies omgekeerd. Daar zijn overal lege toestanden vlakbij. Elk foton kan worden opgenomen. Een metaal laat daarom geen licht door.</p>
<div data-uh-anim="en-diamantlicht"></div>`
  },
  'gh-halfgeleider': {
    snap: `<p>Een halfgeleider heeft hetzelfde plaatje als een isolator: een volle band, een gap en daarboven een lege band. Het enige verschil is de grootte van de gap.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>gap</th><th>geleidt?</th></tr></thead><tbody>
<tr><td>natrium</td><td>geen</td><td>goed</td></tr>
<tr><td>silicium</td><td>1,1 eV</td><td>een beetje</td></tr>
<tr><td>diamant</td><td>5,3 eV</td><td>bijna niet</td></tr></tbody></table></div>
<p>Warmte verdeelt haar energie niet eerlijk. De meeste elektronen krijgen heel weinig. Een enkel elektron krijgt toevallig veel.</p>
<p>Bij silicium is 1,1 eV af en toe haalbaar. Er zijn zo veel elektronen dat het toch geregeld lukt. Bij diamant is de sprong vijf keer zo groot. Dat lukt zo zelden dat je er niets van merkt.</p>
<div data-uh-anim="en-driegaps"></div>`,
    meer: `<p>Springt een elektron naar de geleidingsband, dan laat het in de valentieband een lege plek achter. Die lege plek heet een <b>gat</b>.</p>
<p>Een buurelektron kan in het gat schuiven. Dan zit het gat een plaats verder. Het gat verplaatst zich zo door het materiaal, tegen de elektronen in. Het gedraagt zich als een positieve lading.</p>
<p>Een halfgeleider heeft dus twee soorten ladingdragers: elektronen in de geleidingsband en gaten in de valentieband.</p>
<p>Je kunt het aantal dragers sterk vergroten door een heel klein beetje van een andere stof toe te voegen. Fosfor in silicium geeft extra elektronen. Boor geeft extra gaten. Dat heet <b>doteren</b>. Alle chips en diodes zijn zo gemaakt.</p>
<div data-uh-anim="en-gat"></div>`
  },
  'gh-overlap': {
    snap: `<p>Tel eerst de plaatsen. Een band van N atomen heeft plaats voor 2N elektronen.</p>
<ol><li>Elk magnesiumatoom levert twee valentie-elektronen. Dat zijn er samen 2N.</li>
<li>Er zijn 2N elektronen voor 2N plaatsen. De band is precies vol.</li>
<li>Een volle band geleidt niet. Magnesium zou dus een isolator moeten zijn.</li></ol>
<p>Toch is magnesium een metaal. De oplossing zit in de volgende band. Die begint <b>lager</b> dan waar de valentieband ophoudt. De twee banden liggen deels op dezelfde hoogte.</p>
<p>Samen vormen ze één brede band met veel meer plaatsen dan elektronen. Vlak boven de bezette toestanden zijn er dus toch lege. Dat is genoeg om te geleiden.</p>
<div data-uh-anim="en-magnesium"></div>`,
    meer: `<p>Er zijn dus twee manieren waarop een stof een geleider kan zijn.</p>
<div class="tabelvak"><table><thead><tr><th>manier</th><th>voorbeeld</th></tr></thead><tbody>
<tr><td>de bovenste band is maar half vol</td><td>natrium, koper</td></tr>
<tr><td>een volle band overlapt met een lege</td><td>magnesium, calcium</td></tr></tbody></table></div>
<p>Soms is de overlap heel klein. Dan zijn er maar weinig elektronen die kunnen bewegen. Zo’n stof geleidt wel, maar veel slechter dan een gewoon metaal. Grafiet is daar een voorbeeld van.</p>
<p>Het aantal valentie-elektronen alleen zegt dus niet genoeg. Je moet ook weten hoe de banden ten opzichte van elkaar liggen.</p>
<div data-uh-anim="en-tweemanieren"></div>`,
    voorkennis: [{ stap: 'bn-dichter', tekst: 'Stap: Dichter bij elkaar', waarom: 'Daar zie je hoe banden breder worden en over elkaar heen kunnen schuiven.' }]
  },

  /* ---------- NTC en LDR ---------- */
  'nl-ntc-koud': {
    snap: `<p>Een NTC is een weerstand waarvan de waarde afhangt van de temperatuur.</p>
<p>Waarom is de weerstand groot als het koud is? Volg de keten.</p>
<ol><li>Het is koud. De elektronen krijgen weinig energie van de warmte.</li>
<li>Bijna geen elektron haalt de sprong over de gap.</li>
<li>Er zijn dus weinig elektronen die kunnen bewegen.</li>
<li>Bij dezelfde spanning loopt er een kleine stroom.</li>
<li>Een kleine stroom bij dezelfde spanning betekent een grote weerstand: R = U/I.</li></ol>
<p>De weerstand zegt hier dus iets over het <b>aantal</b> elektronen dat mee kan doen. Kijk in het beeld hoeveel bolletjes er in de bovenste band zitten.</p>
<div data-uh-anim="en-koud"></div>`
  },
  'nl-ntc-warm': {
    snap: `<p>NTC is een afkorting. Pak hem uit:</p>
<ul><li><b>N</b>egatieve</li>
<li><b>T</b>emperatuur-</li>
<li><b>C</b>oëfficiënt</li></ul>
<p>“Negatief” betekent hier: de twee gaan tegen elkaar in. De temperatuur gaat omhoog, de weerstand gaat omlaag.</p>
<p>Een voorbeeld met een gewone NTC uit een practicumdoos:</p>
<div class="tabelvak"><table><thead><tr><th>temperatuur</th><th>weerstand</th></tr></thead><tbody>
<tr><td>20 °C</td><td>ongeveer 12 kΩ</td></tr>
<tr><td>80 °C</td><td>ongeveer 1,6 kΩ</td></tr></tbody></table></div>
<p>De weerstand daalt dus niet een beetje, maar sterk. Het aantal elektronen dat over de gap komt, groeit heel snel als de temperatuur stijgt.</p>
<div data-uh-anim="en-ntc"></div>`,
    meer: `<p>Een NTC wordt gebruikt als temperatuursensor. Je kunt een weerstand niet rechtstreeks aflezen. Daarom zet je de NTC in serie met een vaste weerstand: een spanningsdeler.</p>
<ol><li>De bronspanning verdeelt zich over de twee weerstanden. De grootste weerstand krijgt het grootste deel.</li>
<li>Wordt het warmer, dan daalt de weerstand van de NTC.</li>
<li>De NTC krijgt een kleiner deel van de spanning. De vaste weerstand krijgt een groter deel.</li></ol>
<p>De spanning over de vaste weerstand stijgt dus met de temperatuur. Die spanning kan een meter of een computer wel lezen.</p>
<p>Zo werken een digitale koortsthermometer en de temperatuurmeter van een automotor.</p>
<div data-uh-anim="en-deler"></div>`
  },
  'nl-ldr-donker': {
    snap: `<p>LDR betekent <i>light dependent resistor</i>: een weerstand die van het licht afhangt.</p>
<p>Het idee is hetzelfde als bij de NTC. Alleen de bron van de energie is anders.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>NTC</th><th>LDR</th></tr></thead><tbody>
<tr><td>energie uit</td><td>warmte</td><td>licht</td></tr>
<tr><td>R is groot bij</td><td>kou</td><td>donker</td></tr></tbody></table></div>
<p>In het donker vallen er geen fotonen op de LDR. Er is dus niets dat elektronen over de gap helpt. De geleidingsband blijft bijna leeg. Weinig elektronen die kunnen bewegen betekent een grote weerstand.</p>
<div data-uh-anim="en-donker"></div>`,
    meer: `<p>Waarom helpt de warmte van de kamer hier niet, zoals bij een NTC?</p>
<p>Dat ligt aan het materiaal. Een LDR is vaak gemaakt van cadmiumsulfide. Die stof heeft een gap van ongeveer 2,4 eV. Dat is ruim twee keer zo groot als bij silicium.</p>
<p>Bij kamertemperatuur komt er dan bijna geen elektron door warmte overheen. In het donker is de weerstand daardoor heel groot: vaak meer dan een miljoen ohm.</p>
<p>Voor een lichtsensor is dat precies goed. Je wilt dat de weerstand op licht reageert en niet op de temperatuur van de kamer.</p>
<div data-uh-anim="en-cds"></div>`
  },
  'nl-ldr-licht': {
    snap: `<p>Licht komt in pakketjes: fotonen. Elk foton kan één elektron over de gap helpen, als het foton genoeg energie heeft.</p>
<ol><li>Meer licht betekent meer fotonen per seconde.</li>
<li>Meer fotonen brengen meer elektronen naar de geleidingsband.</li>
<li>Meer elektronen die kunnen bewegen geven een grotere stroom.</li>
<li>Een grotere stroom bij dezelfde spanning betekent een kleinere weerstand.</li></ol>
<p>Een elektron blijft niet boven. Na korte tijd valt het terug. Bij constant licht is er een evenwicht: er gaan er per seconde evenveel omhoog als omlaag.</p>
<p>Gaat het licht uit, dan vallen de elektronen terug en komt er niets meer bij. De weerstand wordt weer groot.</p>
<div data-uh-anim="en-evenwicht"></div>`,
    meer: `<p>Niet elk licht werkt. Het gaat om de energie van één foton.</p>
<ul><li>Heeft een foton meer energie dan de gap, dan kan het een elektron omhoog brengen.</li>
<li>Heeft het minder, dan gebeurt er niets. Meer van zulke fotonen helpt ook niet.</li></ul>
<p>Een LDR van cadmiumsulfide reageert goed op groen en blauw licht. Op infrarood reageert hij niet, hoe sterk de lamp ook is. Voor een afstandsbediening is dus een ander materiaal nodig, met een kleinere gap.</p>
<p>Een bekende toepassing is de schemerschakelaar. Een LDR meet het daglicht. Wordt het donker, dan stijgt de weerstand en schakelt een elektronische schakeling de lamp aan.</p>
<div data-uh-anim="en-kleurkeuze"></div>`
  },

  /* ---------- Doteren ---------- */
  'dt-gat': {
    snap: `<p>Een gat is geen deeltje. Het is een plek waar een elektron <b>hoort te zitten</b>, maar ontbreekt.</p>
<p>Denk aan een rij stoelen met één lege stoel. Schuift de buurman op, dan is zijn stoel leeg. De lege plek is een stoel opgeschoven, terwijl de mensen de andere kant op gingen.</p>
<p>Volg in het beeld één gat. Het verspringt steeds doordat een elektron uit een buurbinding erin springt.</p>
<div data-uh-anim="en-gat"></div>`,
    voorkennis: [{ stap: 'gh-halfgeleider', tekst: 'Stap: Halfgeleider', waarom: 'Daar zie je waarom warmte bij silicium af en toe een elektron losmaakt.' }]
  },
  'dt-fosfor': {
    snap: `<p>Tel de elektronen. Elk atoom in het rooster heeft vier buren en dus vier bindingen. In elke binding levert het één elektron.</p>
<div class="tabelvak"><table><thead><tr><th>atoom</th><th>valentie-elektronen</th><th>over of te weinig</th></tr></thead><tbody>
<tr><td>silicium</td><td>4</td><td>past precies</td></tr>
<tr><td>fosfor</td><td>5</td><td>1 over</td></tr>
<tr><td>boor</td><td>3</td><td>1 te weinig</td></tr></tbody></table></div>
<p>Het elektron dat over is, zit heel los. Bij kamertemperatuur is het al vrij.</p>
<div data-uh-anim="dt-vijfde"></div>`,
    meer: `<p>In het bandschema krijgt fosfor een eigen niveau, vlak <b>onder</b> de geleidingsband. De sprong is maar ongeveer 0,045 eV. Dat is veel kleiner dan de gap van 1,1 eV. Warmte is daarom genoeg.</p>
<p>Hoe weinig is er nodig? In zuiver silicium zijn bij kamertemperatuur ongeveer 10¹⁰ vrije elektronen per cm³. Vervang je 1 op de miljoen atomen door fosfor, dan zijn het er ongeveer 5 × 10¹⁶. Dat is vijf miljoen keer zo veel.</p>
<p>Het hele kristal blijft neutraal. Bij elk vrij elektron hoort een fosforion met lading +.</p>`
  },
  'dt-boor': {
    snap: `<p>Boor heeft drie elektronen voor vier bindingen. In één binding blijft dus een plek leeg. Dat is een gat.</p>
<ol><li>Eerst zit het gat bij het booratoom. Alles is daar neutraal.</li>
<li>Een buurelektron springt in het gat. Boor heeft nu een elektron te veel: lading −.</li>
<li>Het gat zit nu bij de buur en kan verder schuiven.</li></ol>
<p>De boorionen blijven op hun plek. Alleen de gaten verplaatsen zich.</p>
<div data-uh-anim="en-gat"></div>`,
    meer: `<p>De namen komen van de vrije ladingdragers die erbij komen. <b>n</b> is van negatief: elektronen. <b>p</b> is van positief: gaten.</p>
<p>Let op: p-type silicium is als geheel <b>niet</b> positief geladen. Bij elk gat hoort een boorion met lading −. Ook n-type is als geheel neutraal.</p>
<p>In het bandschema ligt het niveau van boor vlak <b>boven</b> de valentieband. Een elektron uit de valentieband kan daar makkelijk heen. Het laat een gat achter.</p>`
  },
  'dt-stroom': {
    snap: `<p>Kijk naar één elektron. Het springt naar het gat dat dichter bij de pluspool zit. Een elektron is negatief en gaat dus naar de plus.</p>
<p>Kijk daarna naar het gat. Dat zit na elke sprong een plek dichter bij de <b>minpool</b>.</p>
<p>Elektronen en gaten gaan dus tegengesteld. Voor de stroom komt het op hetzelfde neer: min naar plus is hetzelfde als plus naar min.</p>`,
    meer: `<p>Een elektron in een vrije baan beweegt makkelijker dan een gat, want bij een gat moeten steeds andere elektronen springen. In silicium bewegen vrije elektronen bij dezelfde spanning ongeveer drie keer zo snel als gaten.</p>
<p>In snelle chips gebruik je daarom liever onderdelen waarin elektronen de stroom dragen.</p>`
  },
  /* ---------- De pn-overgang ---------- */
  'pn-los': {
    snap: `<p>Er zijn hier vier soorten ladingen. Twee bewegen, twee zitten vast.</p>
<div class="tabelvak"><table><thead><tr><th>kant</th><th>beweegt</th><th>zit vast</th></tr></thead><tbody>
<tr><td>p-type</td><td>gaten (+)</td><td>boorionen (−)</td></tr>
<tr><td>n-type</td><td>elektronen (−)</td><td>fosforionen (+)</td></tr></tbody></table></div>
<p>Aan elke kant zijn het er evenveel. Daarom is elke kant neutraal.</p>`,
    voorkennis: [{ stap: 'dt-fosfor', tekst: 'Stap: n-type, fosfor erbij', waarom: 'Daar zie je waar de vrije elektronen vandaan komen.' }]
  },
  'pn-grenslaag': {
    snap: `<ol><li>Rechts zijn veel vrije elektronen, links bijna geen. Door hun beweging komen er een paar over de grens.</li>
<li>Daar vullen ze een gat. Elektron en gat zijn dan allebei weg als vrij deeltje.</li>
<li>Rechts blijft een fosforion over met lading +. Links blijft een boorion over met lading −.</li>
<li>Het volgende elektron wordt door de − links afgestoten en door de + rechts aangetrokken. Het komt er moeilijker door.</li></ol>
<p>Hoe meer er zijn overgestoken, hoe sterker het veld. Uiteindelijk komt er niets meer bij.</p>
<div data-uh-anim="pn-kruiend"></div>`,
    meer: `<p>In het bandschema zie je dit als een helling. Voor een elektron ligt de geleidingsband aan de p-kant hoger. Dat verschil heet de <b>drempel</b>. Bij silicium is die ongeveer 0,7 eV.</p>
<p>In echt materiaal staat het oversteken nooit helemaal stil. Af en toe komt er een elektron met veel energie over de drempel. Er gaan er dan evenveel terug. Netto verandert er niets. Dat heet evenwicht.</p>
<p>De grenslaag is erg dun: vaak minder dan een duizendste millimeter. Daardoor is het veld er heel sterk.</p>`
  },
  'pn-doorlaat': {
    snap: `<p>Zie de grenslaag als een heuvel waar de elektronen overheen moeten. De bron maakt de heuvel lager.</p>
<ul><li>Bij 0,2 V is de heuvel iets lager. Bijna niemand komt eroverheen.</li>
<li>Bij 0,7 V is de heuvel bijna weg. Elektronen stromen erover.</li></ul>
<p>Elk elektron dat oversteekt, vult een gat. De bron levert rechts een nieuw elektron en haalt er links een weg. Zo komt daar weer een gat bij. Daarom blijft de stroom lopen.</p>
<div data-uh-anim="pn-heuvel"></div>`,
    meer: `<p>De stroom groeit heel snel met de spanning. Een klein beetje extra spanning geeft al veel meer stroom. Een diode gehoorzaamt dus niet aan de wet van Ohm.</p>
<p>Daarom zet je altijd een <b>weerstand</b> in serie met een diode of led. Zonder weerstand wordt de stroom te groot en gaat hij stuk.</p>`
  },
  'pn-sper': {
    snap: `<p>De p-kant zit nu aan de min en de n-kant aan de plus.</p>
<ul><li>De plus trekt de elektronen naar rechts, weg van de grens.</li>
<li>De min trekt de gaten naar links, weg van de grens.</li></ul>
<p>In het midden ontstaat een breed gebied zonder vrije deeltjes. Dat geleidt niet. De heuvel is nu juist hoger.</p>
<p>Bij het omdraaien schuiven de elektronen in de draad heel even op. Daarna staan ze stil.</p>
<div data-uh-anim="pn-heuvel"></div>`,
    meer: `<p>Wisselstroom verandert steeds van richting. Een diode laat alleen de ene helft door. Met vier diodes kun je beide helften dezelfde kant op sturen. Zo maakt een oplader gelijkstroom uit het stopcontact.</p>
<p>In het echt loopt er in sperrichting een heel klein lekstroompje. En bij een te hoge spanning slaat de diode door. Het model hiernaast laat dat weg.</p>`
  },
  'pn-led': {
    snap: `<p>Een elektron in de geleidingsband heeft meer energie dan een elektron in de valentieband. Een gat is een lege plek in de valentieband.</p>
<ol><li>Het elektron steekt over.</li><li>Het valt in een gat.</li><li>De energie van de gap komt vrij als één foton.</li></ol>
<p>Kijk in het bandschema: het elektron zakt van de bovenste naar de onderste band en dan vertrekt er een foton.</p>`,
    meer: `<p>Niet elke keer komt er een foton uit. Soms wordt de energie warmte: de atomen gaan harder trillen. Bij silicium gebeurt dat bijna altijd. Daarom maak je leds van andere stoffen, zoals galliumnitride voor blauw.</p>
<p>Een witte led is meestal een blauwe led met een geel poeder erop. Het poeder zet een deel van het blauwe licht om. Blauw en geel samen zien we als wit.</p>`
  },
  'pn-zonnecel': {
    snap: `<p>Een foton maakt een elektron los. Daar is nog geen stroom mee: het elektron kan zo terugvallen in het gat.</p>
<p>In de grenslaag is een elektrisch veld. Dat werkt als een helling. Het elektron gaat naar de n-kant, het gat naar de p-kant. Ze kunnen niet meer bij elkaar komen.</p>
<p>Er is maar één weg terug: buitenom, door de draad en de lamp.</p>
<div data-uh-anim="pn-scheiden"></div>`,
    meer: `<p>Let in het beeld op fotonen die ver van de grenslaag vallen. Daar is geen veld. Het elektron en het gat vallen weer samen en je houdt alleen warmte over. Makers van zonnecellen zorgen daarom dat elektronen de grenslaag makkelijk kunnen bereiken.</p>
<p>Een led en een zonnecel zijn dezelfde schakeling, maar dan omgekeerd. Bij een led gaat er stroom in en komt er licht uit. Bij een zonnecel gaat er licht in en komt er stroom uit.</p>`
  },

  /* ---------- Zonnecel en led ---------- */
  'zl-te-weinig': {
    snap: `<p>De gap werkt als een drempel. Het is alles of niets.</p>
<ul><li>Een foton kan zijn energie niet in stukjes afgeven.</li>
<li>Twee fotonen kunnen hun energie niet bij elkaar leggen.</li>
<li>Een elektron kan niet halverwege de gap blijven hangen. Daar zijn geen toestanden.</li></ul>
<p>Heeft een foton te weinig energie, dan is er geen plek waar het elektron heen kan. Het foton gaat door het materiaal alsof het glas is.</p>
<p>Onthoud het verband: een <b>grote</b> golflengte hoort bij een <b>kleine</b> energie.</p>
<p>Een voorbeeld. Een foton van 1500 nm heeft 0,83 eV. Dat is minder dan de 1,1 eV van silicium. Het gaat er dus doorheen.</p>
<div data-uh-anim="en-drempel"></div>`,
    meer: `<p>De energie van een foton in elektronvolt kun je snel schatten. Vul de constanten in en je krijgt:</p>
<p class="uh-som">E (in eV) ≈ 1240 : λ (in nm)</p>
<p>Controleer het met een bekend getal. Oranjerood licht van 620 nm: 1240 : 620 = 2,0 eV. Dat klopt.</p>
<p>De regel werkt ook andersom: de golflengte is 1240 gedeeld door de energie.</p>
<p>Voor een zonnecel is deze stap een verlies. Een flink deel van het zonlicht is infrarood met een golflengte die voor silicium te groot is. Van de energie die op de cel valt, gaat zo ongeveer een vijfde ongebruikt verloren.</p>
<p>Op een toets reken je met de formule uit Binas. De vuistregel is voor de controle.</p>
<div data-uh-anim="en-1240"></div>`
  },
  'zl-genoeg': {
    snap: `<p>Een foton met meer energie dan de gap wordt wel opgenomen. Maar de cel kan niet alles gebruiken.</p>
<p>Een voorbeeld met een ander foton. Een blauw foton van 2,8 eV valt op silicium, met een gap van 1,1 eV.</p>
<ol><li>Het elektron krijgt 2,8 eV en komt hoog in de geleidingsband.</li>
<li>Het botst daar tegen de atomen en zakt naar de onderkant van de band. Dat gaat heel snel.</li>
<li>Het verschil wordt warmte: 2,8 − 1,1 = 1,7 eV.</li>
<li>Bruikbaar blijft 1,1 eV.</li></ol>
<p>Elk foton levert dus hoogstens de energie van de gap, hoe veel energie het ook had. Een blauw foton levert in silicium evenveel bruikbare energie als een rood foton.</p>
<div data-uh-anim="en-zakken"></div>`,
    meer: `<p>Een elektron in de geleidingsband is nog geen stroom. Het kan ook gewoon terugvallen in het gat dat het achterliet. Dan is de energie alsnog weg.</p>
<p>Een zonnecel voorkomt dat met twee lagen silicium.</p>
<ul><li>De ene laag is gedoteerd met een stof die extra elektronen geeft.</li>
<li>De andere laag is gedoteerd met een stof die extra gaten geeft.</li></ul>
<p>Op de grens tussen de lagen ontstaat een elektrisch veld. Dat veld trekt een losgemaakt elektron de ene kant op en het gat de andere kant op. Ze komen elkaar niet meer tegen.</p>
<p>Het elektron kan alleen terug via de draad buitenom. Onderweg levert het zijn energie af aan een lamp of een accu.</p>
<div data-uh-anim="en-tweelagen"></div>`
  },
  'zl-stapelen': {
    snap: `<p>Vergelijk het met zeven boven elkaar: de grofste boven, de fijnste onder.</p>
<p>De bovenste laag heeft een grote gap. Alleen fotonen met veel energie worden daar opgenomen. De rest valt erdoorheen naar de volgende laag.</p>
<p>Wat levert dat op? Neem een foton van 3,0 eV.</p>
<div class="tabelvak"><table><thead><tr><th>het foton komt in</th><th>bruikbaar</th><th>warmte</th></tr></thead><tbody>
<tr><td>alleen silicium (1,1 eV)</td><td>1,1 eV</td><td>1,9 eV</td></tr>
<tr><td>een toplaag met een gap van 2,7 eV</td><td>2,7 eV</td><td>0,3 eV</td></tr></tbody></table></div>
<p>Elke laag vangt de fotonen die er net bij passen. Zo gaat er per foton veel minder verloren als warmte.</p>
<div data-uh-anim="en-zeven"></div>`,
    meer: `<p>Zulke gestapelde cellen heten tandemcellen. Ze bestaan echt.</p>
<ul><li>Satellieten en ruimtesondes gebruiken cellen met drie of meer lagen. Daar telt elk grammetje en mag het wat kosten.</li>
<li>Voor daken werken fabrikanten aan een dunne laag perovskiet op gewoon silicium. In het lab halen zulke cellen een rendement van ruim dertig procent.</li></ul>
<p>Het lastige is de bouw. De lagen moeten precies op elkaar passen. En door alle lagen loopt dezelfde stroom, zoals bij batterijen in serie. De laag die de kleinste stroom levert, beperkt de rest. De dikte van elke laag moet daar dus goed op afgestemd zijn.</p>
<div data-uh-anim="en-tandem"></div>`
  },
  'zl-zonnebrand': {
    snap: `<p>De formule geeft een grens. Het woord “onder” is hier verwarrend: het gaat om golflengten die <b>korter</b> zijn dan die grens.</p>
<p>Een voorbeeld met een verzonnen stof met een gap van 4,0 eV.</p>
<ol><li>Elk foton met meer dan 4,0 eV wordt opgenomen.</li>
<li>Meer energie betekent een kortere golflengte.</li>
<li>De grens ligt bij λ = h·c/E. Voor 4,0 eV geeft dat 310 nm.</li>
<li>Alles korter dan 310 nm wordt tegengehouden. Alles langer gaat erdoorheen.</li></ol>
<p>Leg dat naast het spectrum: uv-B loopt van 280 tot 320 nm, zichtbaar licht van 380 tot 750 nm. Deze stof houdt dus maar een deel van het uv-B tegen.</p>
<p>Doe nu hetzelfde voor de stof uit de stap.</p>
<div data-uh-anim="en-grens"></div>`,
    meer: `<p>Vroeger gaf zonnebrandcrème met titaandioxide een witte laag op je huid. Nu vaak niet meer. Het is nog steeds dezelfde stof.</p>
<p>Het verschil zit in de grootte van de korreltjes.</p>
<ul><li>Grote korrels verstrooien zichtbaar licht alle kanten op. Dat zie je als wit. Witte verf werkt ook zo.</li>
<li>Korrels die veel kleiner zijn dan de golflengte van zichtbaar licht verstrooien dat licht nauwelijks. De crème is dan doorzichtig.</li></ul>
<p>Het opnemen van uv hangt van de gap af. Dat blijft bij kleine korrels werken.</p>
<p>Niet alle zonnefilters werken met een gap. Veel crèmes bevatten moleculen die uv opnemen en de energie afgeven als warmte.</p>
<div data-uh-anim="en-korrels"></div>`
  },
  'zl-led': {
    snap: `<p>Een led is een zonnecel die andersom werkt.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>zonnecel</th><th>led</th></tr></thead><tbody>
<tr><td>erin</td><td>licht</td><td>elektrische energie</td></tr>
<tr><td>het elektron gaat</td><td>omhoog over de gap</td><td>omlaag over de gap</td></tr>
<tr><td>eruit</td><td>elektrische energie</td><td>licht</td></tr></tbody></table></div>
<p>Valt een elektron over de gap omlaag, dan raakt het precies de energie van de gap kwijt. Die energie gaat mee met één foton.</p>
<p>Een voorbeeld: bij een gap van 1,9 eV geeft λ = h·c/E een golflengte van ongeveer 650 nm. Dat is rood licht.</p>
<p>Een grotere gap geeft fotonen met meer energie. De kleur schuift dan naar blauw.</p>
<div data-uh-anim="en-andersom"></div>`,
    meer: `<p>Rode leds bestaan al sinds de jaren zestig. Een goede blauwe led kwam er pas rond 1993. Voor blauw licht is een grote gap nodig, en het lukte lang niet om van zo’n materiaal goede kristallen te maken. De onderzoekers die het met galliumnitride voor elkaar kregen, ontvingen in 2014 de Nobelprijs.</p>
<p>Dankzij de blauwe led bestaat de witte ledlamp. Daarin zit een blauwe led met een laagje poeder eroverheen. Dat poeder neemt een deel van het blauwe licht op en zendt geel licht uit. Blauw en geel samen zie je als wit.</p>
<p>Silicium is ongeschikt voor leds. Daar komt de energie van een terugvallend elektron bijna altijd vrij als warmte.</p>
<div data-uh-anim="en-witteled"></div>`
  },

  /* ---------- Fotonen tellen en h bepalen ---------- */
  'fh-fotonen': {
    snap: `<p>Reken het na in twee stappen. Een voorbeeld: een groene laser van 5,0 mW met een golflengte van 532 nm.</p>
<p><b>Stap 1: de energie van één foton.</b></p>
<p class="uh-som">E = h·c/λ = 6,626 × 10⁻³⁴ × 2,998 × 10⁸ : (532 × 10⁻⁹) = 3,73 × 10⁻¹⁹ J</p>
<p><b>Stap 2: het aantal per seconde.</b> Een vermogen van 5,0 mW betekent 0,0050 joule per seconde.</p>
<p class="uh-som">N = P/E = 0,0050 : (3,73 × 10⁻¹⁹) = 1,3 × 10¹⁶ per seconde</p>
<p>Let op twee dingen: reken nanometer om naar meter, en milliwatt naar watt.</p>
<p>Dat zijn tien miljoen miljard fotonen per seconde, uit een klein lasertje.</p>
<div data-uh-anim="en-laser"></div>`,
    meer: `<p>Wanneer merk je wel dat licht uit losse fotonen bestaat? Als er heel weinig zijn.</p>
<ul><li>Een gevoelige lichtmeter in een laboratorium geeft bij heel zwak licht geen gelijkmatig signaal. Hij geeft losse tikken: één tik per foton.</li>
<li>Een foto bij weinig licht is korrelig. Elke pixel vangt maar een handvol fotonen. Toevallig krijgt de ene pixel er iets meer dan zijn buurman. Dat zie je als ruis.</li>
<li>De staafjes in je netvlies reageren al op één enkel foton. Je hersenen melden pas iets als er een paar tegelijk binnenkomen.</li></ul>
<p>Bij gewoon daglicht zijn het er zo veel dat je alleen het gemiddelde merkt.</p>
<div data-uh-anim="en-ruis"></div>`
  },
  'fh-kniespanning': {
    snap: `<p>Spanning is energie per lading. Gaat een elektron door een spanning U, dan krijgt het een energie e·U.</p>
<p>In elektronvolt is dat heel makkelijk: een elektron dat door 2,0 V gaat, krijgt 2,0 eV.</p>
<p>Een led maakt van de energie van één elektron één foton. Dat lukt pas als het elektron minstens zoveel energie heeft als het foton nodig heeft.</p>
<div class="tabelvak"><table><thead><tr><th>led</th><th>energie van één foton</th><th>licht vanaf ongeveer</th></tr></thead><tbody>
<tr><td>rood</td><td>1,9 eV</td><td>1,9 V</td></tr>
<tr><td>blauw</td><td>2,8 eV</td><td>2,8 V</td></tr></tbody></table></div>
<p>Daarom blijft een blauwe led donker op een spanning waarbij een rode al brandt.</p>
<div data-uh-anim="en-knie"></div>`,
    meer: `<p>In een echte meting is de knie niet scherp. Een led gaat niet plotseling aan. Hij begint heel zwak te gloeien en wordt geleidelijk feller. Er zijn twee oorzaken.</p>
<ul><li>De elektronen hebben door de warmte al een beetje energie. Een paar halen de sprong net onder de kniespanning.</li>
<li>Je oog, of je meter, bepaalt wanneer je vindt dat de led “aan” is.</li></ul>
<p>Je moet dus een afspraak maken. Bijvoorbeeld: de kniespanning is de spanning waarbij er 1 mA loopt. Of: je trekt het rechte stuk van de grafiek door tot de as.</p>
<p>Zolang je voor alle leds dezelfde afspraak gebruikt, krijg je een bruikbare lijn.</p>
<div data-uh-anim="en-zachteknie"></div>`
  },
  'fh-planck': {
    snap: `<p>Begin bij de formule uit de vorige stap en schrijf haar om.</p>
<p class="uh-som">e·U<sub>k</sub> = h·f → U<sub>k</sub> = (h/e)·f</p>
<p>Vergelijk dat met een rechte lijn door de oorsprong: y = a·x.</p>
<ul><li>y is de kniespanning.</li>
<li>x is de frequentie.</li>
<li>a, de richtingscoëfficiënt, is h/e.</li></ul>
<p>Een voorbeeld. De lijn gaat door het punt (5,0 × 10¹⁴ Hz ; 2,05 V).</p>
<p class="uh-som">rc = 2,05 : (5,0 × 10¹⁴) = 4,1 × 10⁻¹⁵ V·s</p>
<p class="uh-som">h = rc · e = 4,1 × 10⁻¹⁵ × 1,602 × 10⁻¹⁹ = 6,6 × 10⁻³⁴ J·s</p>
<p>Lees het punt af op de <b>lijn</b>, niet bij een los meetpunt.</p>
<div data-uh-anim="en-lijn"></div>`,
    meer: `<p>Waarom meet je meer leds, als één led al een waarde voor h geeft?</p>
<p>Elke meting heeft een fout. Bij één led zit die fout volledig in je antwoord. Een lijn door zes punten middelt de fouten uit. Je ziet bovendien of de punten echt op een rechte lijn liggen. Zo test je meteen de theorie.</p>
<p>Dit is een voorbeeld van een algemene methode: zet de grootheden zo uit dat de theorie een rechte lijn voorspelt, en haal de constante uit de richtingscoëfficiënt.</p>
<p>Rond 1915 bepaalde Millikan de constante van Planck op een vergelijkbare manier. Hij mat de energie van elektronen die door licht uit een metaal werden losgemaakt, en zette die uit tegen de frequentie.</p>
<div data-uh-anim="en-middelen"></div>`,
    voorkennis: [{ naar: '../natuurwetten-modellen/index.html', tekst: 'Natuurwetten en modellen', waarom: 'Daar oefen je bij Grafiek rechtmaken met het bepalen van een constante uit een rechte lijn.' }]
  },

  vervolg: [
    { naar: '../spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Daar zie je de losse energieniveaus van één atoom en het licht dat bij een sprong hoort.' },
    { naar: '../quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Daar ga je verder met golven, opgesloten deeltjes en tunnelen.' },
    { naar: '../natuurwetten-modellen/index.html', tekst: 'Natuurwetten en modellen', waarom: 'Daar komt de zonnecel terug als voorbeeld van een model met een optimum.' }
  ]
};

/* De animatie bij Heel veel atomen: bij elk atoom komt er een niveau tussen, de strook blijft even breed.
   Het rekenmodel en de tekening staan in niveaus-erbij.js; de plekken zijn vastgelegd in bronnen/tests/niveaus-erbij.test.mjs. */
niveausAnimatie('niveaus-erbij');
