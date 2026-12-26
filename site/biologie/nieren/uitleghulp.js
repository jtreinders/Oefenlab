/* Nieren — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { stroomAnimatie } from '../tegenstroom.js';

/* Animatie bij Tegenstroom en Meestroom: dezelfde als in Gaswisseling, met andere namen bij de buizen (zie ../tegenstroom.js). */
stroomAnimatie('stromen-stof', { buizen: [{ naam: 'bovenste stroom', lid: 'de' }, { naam: 'onderste stroom', lid: 'de' }], stof: 'de stof' });

export const HULP = {
  /* ---------- Bouw van de nier ---------- */
  'b-nier': {
    snap: `<p>Snijd een nier doormidden. Van buiten naar binnen zie je drie delen.</p>
<ol><li>De <b>nierschors</b>: de buitenste laag.</li>
<li>Het <b>niermerg</b>: de laag daaronder.</li>
<li>Het <b>nierbekken</b>: een trechter in het midden die de urine opvangt.</li></ol>
<p>Er lopen drie buizen naar de nier.</p>
<ul><li>De nierslagader brengt bloed met afvalstoffen.</li>
<li>De nierader voert het gezuiverde bloed af. Dit is het schoonste bloed van je lichaam.</li>
<li>De urineleider voert de urine af uit het nierbekken.</li></ul>`
  },
  'b-nefron': {
    snap: `<p>Een niereenheid is één lang buisje met een filter aan het begin. Volg de voorurine.</p>
<ol><li><b>Kapsel van Bowman</b>, om het filter heen.</li>
<li><b>Eerste gekronkelde nierbuisje</b>.</li>
<li><b>Lis van Henle</b>: een lange lus, omlaag en weer omhoog.</li>
<li><b>Tweede gekronkelde nierbuisje</b>.</li>
<li><b>Verzamelbuisje</b>.</li></ol>
<p>Het filter en de gekronkelde buisjes liggen in de schors. De lis en het verzamelbuisje steken het merg in. Dat is geen toeval: het merg is zout, en dat heb je later nodig om water terug te halen.</p>`,
    meer: `<p>Om het hele buisje ligt een net van haarvaten. Alles wat de cellen van het buisje terughalen, gaat daar het bloed weer in.</p>
<p>Het bloed gaat in de nier dus door <b>twee</b> netten van haarvaten achter elkaar: eerst de glomerulus, waar gefilterd wordt, en dan het net om het buisje, waar stoffen terugkomen. Dat is bijzonder. Op de meeste plekken in je lichaam gaat bloed maar door één net.</p>
<p>Eén verzamelbuisje vangt de vloeistof op van veel niereenheden.</p>`
  },
  'b-buiten': {
    snap: `<p>Twee woorden die vaak worden verwisseld.</p>
<ul><li>De <b>urineleider</b> loopt van een nier naar de blaas. Je hebt er twee.</li>
<li>De <b>urinebuis</b> loopt van de blaas naar buiten. Je hebt er één.</li></ul>
<p>Na het verzamelbuisje verandert de samenstelling niet meer. Wat in het nierbekken komt, is urine. De blaas is alleen een opslag.</p>`
  },

  /* ---------- Het filter ---------- */
  'f-ultra': {
    snap: `<p>Het werkt als een koffiefilter onder druk. Wat klein genoeg is, gaat erdoor. Wat te groot is, blijft achter.</p>
<div class="tabelvak"><table><thead><tr><th>gaat door het filter</th><th>blijft in het bloed</th></tr></thead><tbody>
<tr><td>water, glucose, aminozuren, zouten, ureum</td><td>bloedcellen, grote eiwitten</td></tr></tbody></table></div>
<p>Het filter kijkt alleen naar <b>grootte</b>. Het maakt geen verschil tussen nuttig en afval. Glucose gaat er net zo makkelijk door als ureum. Daarom moet er daarna zoveel terug.</p>
<p>Je hebt ongeveer 3 liter bloedplasma. Bij 180 liter voorurine per dag wordt dat plasma dus zo'n zestig keer per dag gefilterd. Bijna alles gaat terug: je plast ongeveer anderhalve liter.</p>`,
    meer: `<p>Waarom is de bloeddruk in de glomerulus zo hoog? Het slagadertje dat het bloed afvoert, is nauwer dan het slagadertje dat het aanvoert. Het bloed stuwt daardoor op in de kluwen.</p>
<p>De nier kan die twee slagadertjes wijder en nauwer maken. Zo blijft de filtratie ongeveer gelijk, ook als je bloeddruk schommelt.</p>
<p>Het filter heeft drie lagen: gaatjes in de wand van het haarvat, een dun vlies eromheen en spleetjes tussen de uitlopers van de cellen van het kapsel.</p>`
  },
  'f-glomerulus': { geen: 'Kijkopdracht bij een foto. De werking van het filter staat in de stap ervoor.' },
  'f-kluwen': { geen: 'Kijkopdracht bij een foto. De werking van het filter staat in de eerste stap van dit onderwerp.' },
  'f-achter': {
    snap: `<p>In de glomerulus werken twee krachten tegen elkaar in.</p>
<ul><li>De <b>bloeddruk</b> duwt water het haarvat uit.</li>
<li>De <b>eiwitten</b> in het bloed trekken water aan door osmose. Zij willen het water juist in het haarvat houden.</li></ul>
<p>De eiwitten kunnen niet door het filter. Hoe meer water er uit het bloed verdwijnt, hoe geconcentreerder ze worden, en hoe harder ze trekken.</p>
<p>Er ontstaat voorurine zolang de bloeddruk groter is dan de krachten die tegenwerken. Daalt de bloeddruk sterk, bijvoorbeeld na veel bloedverlies, dan stopt de filtratie.</p>`,
    meer: `<p>In gezonde urine zit bijna geen eiwit. Vindt een arts er wel eiwit in, dan lekt het filter. Dat gebeurt bijvoorbeeld na jaren van hoge bloeddruk of slecht geregelde diabetes: de wand van de glomerulus raakt beschadigd.</p>
<p>Met een teststrookje is eiwit in urine snel aan te tonen. Het is een van de eerste tekenen van nierschade, vaak lang voordat iemand klachten heeft.</p>`,
    voorkennis: [{ naar: '../osmose/osmoselab.html', tekst: 'Osmose', waarom: 'Daar zie je hoe opgeloste deeltjes die niet door een membraan kunnen, water aantrekken.' }]
  },

  /* ---------- Terug naar het bloed ---------- */
  't-resorptie': {
    snap: `<p><b>Resorptie</b> betekent opnemen. <b>Terug</b>resorptie: opnemen uit de voorurine, terug naar het bloed.</p>
<p>De weg is steeds: voorurine → cel van het nierbuisje → bloed in het haarvat ernaast.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>gaat terug</th><th>hoe</th></tr></thead><tbody>
<tr><td>glucose, aminozuren</td><td>alles</td><td>actief, met transporteiwitten</td></tr>
<tr><td>zouten</td><td>het grootste deel</td><td>actief</td></tr>
<tr><td>water</td><td>het grootste deel</td><td>passief: osmose</td></tr>
<tr><td>ureum</td><td>een deel</td><td>passief: diffusie</td></tr></tbody></table></div>
<p>Water wordt niet gepompt. Het volgt de opgeloste stoffen. Waar die heen gaan, wordt de osmotische waarde hoger, en daar gaat het water naartoe.</p>`
  },
  't-buisje': {
    meer: `<p>De cellen van het eerste gekronkelde nierbuisje zijn gebouwd voor transport. Dat zie je met een sterkere microscoop.</p>
<ul><li>Aan de kant van de voorurine heeft elke cel duizenden kleine uitstulpingen. Het membraan is daardoor veel groter. Er passen meer transporteiwitten in.</li>
<li>In de cel liggen heel veel mitochondriën. Die maken het ATP voor de pompen.</li></ul>
<p>De nieren wegen samen nog geen half procent van je lichaam, maar gebruiken ongeveer een tiende van alle zuurstof in rust. Bijna al die energie gaat naar terugresorptie.</p>`
  },
  't-symport': {
    snap: `<p>De cel heeft twee kanten: de kant van de voorurine en de kant van het bloed. Op elke kant zit een ander eiwit.</p>
<ol><li><b>Kant van het bloed:</b> de Na⁺-K⁺-pomp gooit Na⁺ de cel uit. Dat kost ATP. In de cel is daardoor weinig Na⁺.</li>
<li><b>Kant van de voorurine:</b> daar is veel Na⁺. Het wil de cel in, van veel naar weinig.</li>
<li>De symporter laat Na⁺ alleen binnen als er een glucosemolecuul meegaat. Glucose lift mee, ook als er in de cel al meer glucose is dan buiten.</li>
<li>Glucose verlaat de cel aan de kant van het bloed, door een poortje.</li></ol>
<p>Vergelijk het met een waterrad: water dat omlaag stroomt (Na⁺), tilt een emmer omhoog (glucose). Het ATP is één stap eerder gebruikt, door de pomp. Daarom heet het <b>secundair</b> actief.</p>`,
    meer: `<p>De cellen van de dunne darm nemen glucose op dezelfde manier op: samen met Na⁺.</p>
<p>Daarvan wordt gebruikgemaakt bij ernstige diarree. Een patiënt verliest dan veel water. Alleen water drinken helpt weinig, want de darm neemt het slecht op. Een oplossing met de juiste hoeveelheid zout <b>en</b> suiker werkt veel beter. Na⁺ en glucose worden samen opgenomen en water volgt door osmose. Dit eenvoudige middel heeft miljoenen levens gered.</p>`
  },
  't-maximum': {
    snap: `<p>Denk aan de kassa's in een supermarkt. Elke kassa helpt een vast aantal klanten per minuut. Komen er meer klanten dan alle kassa's samen aankunnen, dan loopt de rest door.</p>
<p>De transporteiwitten zijn de kassa's. Normaal zit er zo weinig glucose in de voorurine dat ze het makkelijk aankunnen. Alles gaat terug.</p>
<p>Is de glucose in het bloed heel hoog, dan zit er ook veel in de voorurine. De eiwitten werken op hun snelst en kunnen niet harder. Wat overblijft, gaat mee naar de urine.</p>
<p>Die glucose is een opgeloste stof en houdt door osmose water vast. Er komt dus ook meer urine.</p>`,
    meer: `<p>Er bestaan medicijnen bij diabetes type 2 die de symporter voor glucose in het nierbuisje blokkeren. Dat klinkt vreemd, maar het werkt: de nier haalt minder glucose terug, de patiënt plast glucose uit en de glucose in het bloed daalt.</p>
<p>Een bijwerking volgt uit dezelfde redenering. Glucose in de urine is voedsel voor bacteriën en schimmels. Blaasontstekingen komen bij deze medicijnen daarom vaker voor.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar staat waardoor de glucose in het bloed bij diabetes zo hoog wordt.' }]
  },

  /* ---------- Lis van Henle en tegenstroom ---------- */
  'l-gradient': {
    snap: `<p>De lis van Henle maakt zelf geen geconcentreerde urine. Hij heeft één doel: het <b>merg zout maken</b>. Dat zoute merg kan later water uit het verzamelbuisje trekken.</p>
<p>De twee benen doen elk iets anders.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>dalende been</th><th>stijgende been</th></tr></thead><tbody>
<tr><td>laat water door</td><td>ja</td><td>nee</td></tr>
<tr><td>zout</td><td>blijft binnen</td><td>wordt naar het merg gebracht</td></tr>
<tr><td>vloeistof in het buisje wordt</td><td>geconcentreerder</td><td>verdunder</td></tr></tbody></table></div>
<p>Het stijgende been maakt het merg zout. Daardoor verliest het dalende been ernaast water. De vloeistof komt zo geconcentreerd onderin aan, en het stijgende been kan daar nog meer zout afgeven. Het effect stapelt zich op: hoe dieper in het merg, hoe zouter.</p>`,
    meer: `<p>Hoe langer de lis, hoe groter het verschil tussen de bovenkant en de onderkant van het merg. En hoe zouter het merg, hoe geconcentreerder de urine kan worden.</p>
<p>Dieren in droge gebieden hebben daarom heel lange lissen. Een woestijnrat maakt urine die ongeveer vier keer zo geconcentreerd is als de sterkste urine van een mens. Het dier hoeft bijna niet te drinken. Een bever, die altijd water in de buurt heeft, heeft juist korte lissen.</p>`
  },
  'l-tegenstroom': {
    snap: `<p>Bekijk het met getallen. Twee stromen lopen langs een wand die een stof doorlaat. Elk getal is de concentratie van die stof op die plek. De stroming loopt al een tijd.</p>
<div data-uh-anim="stromen-stof"></div>
<p>Let op het tweede deel. De bovenste stroom raakt onderweg steeds meer stof kwijt. Maar de stroom ernaast heeft daar ook minder, want die is op die plek nog maar net binnen. Zo blijft er overal een verschil, en gaat er overal stof over.</p>
<p>Voor warmte werkt het net zo. Lees dan temperatuur waar concentratie staat: het warme bloed is overal iets warmer dan het koude bloed ernaast.</p>`
  },
  'l-meestroom': {
    snap: `<p>Bij meestroom beginnen de twee stromen aan dezelfde kant. Dat is het eerste deel van de animatie.</p>
<div data-uh-anim="stromen-stof"></div>
<p>In het begin is het verschil groot en gaat er veel over. Maar de ene stroom zakt en de andere stijgt. Ze kruipen naar elkaar toe. Zijn ze gelijk, dan stopt het, ook al is de buis nog niet ten einde.</p>
<p>Ze komen uit op het gemiddelde van de twee begingetallen:</p>
<p class="uh-som">(100 + 10) : 2 = 55</p>
<p>Hoger kan de onderste stroom bij meestroom niet komen. Bij tegenstroom, in het tweede deel, komt hij veel hoger uit.</p>`,
    voorkennis: [{ stap: 'l-tegenstroom', tekst: 'Stap: Tegenstroom', waarom: 'Daar staat waarom er bij tegenstroom wel overal een verschil blijft.' }]
  },
  'l-eend': {
    snap: `<p>In de poot van de eend liggen de slagader en de ader tegen elkaar aan. Het bloed stroomt er in tegengestelde richting doorheen.</p>
<ol><li>Warm bloed uit het lichaam stroomt door de slagader naar de voet.</li>
<li>Onderweg geeft het warmte af aan het koude bloed in de ader ernaast.</li>
<li>Dat aderbloed stroomt terug naar het lichaam en neemt de warmte mee.</li>
<li>Het slagaderbloed komt koud in de voet aan.</li></ol>
<p>De warmte keert dus om voordat hij de voet bereikt. Een koude voet verschilt weinig in temperatuur met het ijs en verliest daardoor bijna geen warmte.</p>`
  },

  /* ---------- Hormonen ---------- */
  'h-weinig-adh': {
    snap: `<p>ADH staat voor <b>antidiuretisch hormoon</b>. Diurese is het maken van urine. Anti betekent tegen. ADH remt dus het plassen. Weinig ADH: veel urine.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>veel gedronken</th><th>weinig gedronken</th></tr></thead><tbody>
<tr><td>je bloed is</td><td>verdund</td><td>geconcentreerd</td></tr>
<tr><td>ADH</td><td>weinig</td><td>veel</td></tr>
<tr><td>water terug naar het bloed</td><td>weinig</td><td>veel</td></tr>
<tr><td>urine</td><td>veel en licht</td><td>weinig en donker</td></tr></tbody></table></div>
<p>De hoeveelheid afvalstoffen is in beide gevallen ongeveer gelijk. Alleen de hoeveelheid water waarin ze zijn opgelost verschilt. Daardoor is de kleur anders.</p>`
  },
  'h-veel-adh': {
    snap: `<p>Het verzamelbuisje loopt dwars door het zoute merg. Water wil door osmose naar het zout toe. Maar de wand van het buisje laat van zichzelf bijna geen water door.</p>
<ol><li>ADH bindt aan een receptor op de cellen van het verzamelbuisje.</li>
<li>Blaasjes met <b>waterkanalen</b> versmelten met het membraan.</li>
<li>Nu kan water door de wand. Het stroomt naar het zoute merg en van daar naar het bloed.</li></ol>
<p>Er zijn dus twee dingen nodig om water terug te halen: een zout merg (dat regelt de lis van Henle) en waterkanalen (dat regelt ADH).</p>
<p>Insuline gebruikt dezelfde truc met glucosepoortjes: eiwitten die klaarliggen in blaasjes en bij een signaal in het membraan komen.</p>`,
    meer: `<p>Alcohol remt de afgifte van ADH. Er komen minder waterkanalen in het verzamelbuisje en je plast meer dan je drinkt. Dat is een deel van de verklaring voor de dorst en hoofdpijn de volgende ochtend.</p>
<p>Bij een zeldzame ziekte maakt het lichaam geen ADH, of reageren de nieren er niet op. Zo iemand kan meer dan tien liter urine per dag maken en moet evenveel drinken.</p>`,
    voorkennis: [{ stap: 'l-gradient', tekst: 'Stap: Een zout merg', waarom: 'Daar staat hoe het merg zo zout wordt dat het water kan aantrekken.' }]
  },
  'h-kring': {
    snap: `<p>De <b>osmotische waarde</b> zegt hoeveel deeltjes er in je bloed zijn opgelost. Een hoge waarde betekent: weinig water in verhouding tot zout. Dat krijg je door zweten, weinig drinken of zout eten.</p>
<div class="tabelvak"><table><thead><tr><th>onderdeel</th><th>hier</th></tr></thead><tbody>
<tr><td>receptor</td><td>osmoreceptoren in de hypothalamus</td></tr>
<tr><td>hormoon</td><td>ADH, afgegeven door de achterkwab van de hypofyse</td></tr>
<tr><td>effector</td><td>het verzamelbuisje</td></tr>
<tr><td>resultaat</td><td>meer water terug naar het bloed</td></tr></tbody></table></div>
<p>De nier kan alleen water <b>besparen</b>. Hij kan geen water maken. Daarom geeft de hypothalamus tegelijk een tweede signaal: dorst. Drinken vult het tekort echt aan.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar wordt een regelkring opgebouwd en zie je hoe de achterkwab van de hypofyse werkt.' }]
  },
  'h-aldosteron': {
    snap: `<p>Houd de twee hormonen van de nier uit elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>ADH</th><th>aldosteron</th></tr></thead><tbody>
<tr><td>reageert op</td><td>te geconcentreerd bloed</td><td>te lage bloeddruk</td></tr>
<tr><td>haalt terug</td><td>alleen water</td><td>Na⁺, en water volgt</td></tr>
<tr><td>regelt</td><td>de concentratie van het bloed</td><td>het volume van het bloed</td></tr></tbody></table></div>
<p>De keten in het kort:</p>
<p class="uh-som">lage bloeddruk → renine → angiotensine II → aldosteron → Na⁺ en water terug → meer bloed → hogere bloeddruk</p>
<p>Meer vloeistof in dezelfde vaten geeft meer druk. De volgende vier stappen laten elke schakel van dichtbij zien.</p>`
  },
  'h-renine': {
    snap: `<p>Renine is een <b>enzym</b>, geen hormoon. Een hormoon bindt aan een receptor en geeft een signaal. Renine knipt een ander eiwit in stukken.</p>
<p>De cellen die renine maken, liggen in de wand van het slagadertje vlak voor het filter. Ze voelen hoe strak die wand staat.</p>
<ul><li>Hoge bloeddruk: de wand staat strak. Weinig renine.</li>
<li>Lage bloeddruk: de wand staat slapper. Meer renine.</li></ul>
<p>De nier meet zo zelf de druk waarmee hij moet filteren.</p>`
  },
  'h-angiotensine': {
    snap: `<p>De namen lijken op elkaar. Zet ze op volgorde.</p>
<ol><li><b>Angiotensinogeen</b>: een eiwit uit de lever. Het zit altijd in het bloed en doet niets. De uitgang -ogeen betekent: voorloper.</li>
<li>Renine knipt er een stuk af. Dat stuk heet angiotensine I. Het werkt nog nauwelijks.</li>
<li>Het enzym ACE knipt er nog een klein stukje af. Nu is het <b>angiotensine II</b>: de actieve vorm.</li></ol>
<p>Angiotensine II doet twee dingen.</p>
<ul><li>Het maakt bloedvaten nauwer. De bloeddruk stijgt meteen.</li>
<li>Het zet de bijnierschors aan om aldosteron te maken. Dat werkt later, maar langer.</li></ul>`,
    meer: `<p>Veel mensen met een hoge bloeddruk slikken een <b>ACE-remmer</b>. Dat medicijn blokkeert het tweede enzym. Er ontstaat minder angiotensine II.</p>
<p>Daardoor blijven de bloedvaten wijder en komt er minder aldosteron. De nieren houden minder Na⁺ en water vast. De bloeddruk daalt langs twee wegen tegelijk.</p>
<p>ACE zit vooral in de wand van de haarvaten in de longen. Al het bloed komt daar langs, dus de omzetting gaat snel.</p>`
  },
  'h-schors': {
    snap: `<p>Aldosteron is een steroïdhormoon, net als cortisol. Beide komen uit de bijnierschors en beide worden gemaakt uit cholesterol.</p>
<p>Voor een steroïdhormoon geldt: het ligt niet klaar in blaasjes. De cel maakt het pas na het signaal, hier angiotensine II. Daarna gaat het vanzelf door het membraan naar het bloed.</p>
<p>Dat verklaart waarom aldosteron trager werkt dan het vernauwen van de bloedvaten.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar staat hoe steroïdhormonen worden gemaakt en hoe ze in een cel werken.' }]
  },
  'h-nierbuisje': {
    snap: `<p>Aldosteron gaat door het membraan en zet in de kern genen aan. De cel maakt twee soorten nieuwe eiwitten.</p>
<ul><li><b>Na⁺-poorten</b> aan de kant van de voorurine. Na⁺ stroomt de cel in.</li>
<li><b>Na⁺-K⁺-pompen</b> aan de kant van het bloed. Zij pompen Na⁺ door naar het bloed.</li></ul>
<p>Samen verplaatsen ze Na⁺ van de voorurine naar het bloed. Water volgt door osmose.</p>
<p>De pomp ruilt: Na⁺ de cel uit, K⁺ de cel in. Dat K⁺ lekt aan de andere kant naar de voorurine. Daarom verlies je door aldosteron K⁺ met de urine.</p>
<p>Eiwitten maken kost tijd. Aldosteron werkt pas na ongeveer een uur.</p>`,
    meer: `<p>In zoethout, de grondstof van drop, zit een stof die in de nier hetzelfde effect heeft als extra aldosteron. Wie elke dag veel drop of zoethoutthee neemt, houdt meer Na⁺ en water vast en verliest K⁺.</p>
<p>De bloeddruk kan daardoor stijgen. Een tekort aan K⁺ kan de hartslag onregelmatig maken. Stoppen met drop is genoeg om het effect te laten verdwijnen.</p>`
  },
  'h-zuur': {
    snap: `<p>Bij je stofwisseling ontstaat steeds zuur: H⁺. De pH van je bloed moet toch dicht bij 7,4 blijven. De nier helpt op twee manieren.</p>
<ul><li>Hij brengt <b>H⁺</b> naar de voorurine. Dat zuur plas je uit.</li>
<li>Hij haalt <b>HCO₃⁻</b> terug naar het bloed. HCO₃⁻ is een base: het kan H⁺ binden.</li></ul>
<p>Er is een grens. Urine mag niet te zuur worden, anders beschadigt ze de cellen. Daarom maakt het nierbuisje NH₃. Dat vangt H⁺ weg:</p>
<p class="uh-som">NH₃ + H⁺ → NH₄⁺</p>
<p>Het H⁺ zit nu 'verpakt'. De urine wordt er niet zuurder van, en de nier kan nog meer H⁺ kwijt.</p>`,
    meer: `<p>Je lichaam heeft twee organen om de pH te regelen.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>longen</th><th>nieren</th></tr></thead><tbody>
<tr><td>verwijderen</td><td>CO₂</td><td>H⁺</td></tr>
<tr><td>tempo</td><td>binnen minuten</td><td>uren tot dagen</td></tr></tbody></table></div>
<p>Ze vullen elkaar aan. Kan iemand door een longziekte te weinig CO₂ uitademen, dan wordt het bloed zuurder. De nieren scheiden dan dagenlang extra H⁺ uit en houden meer HCO₃⁻ vast.</p>`,
    voorkennis: [{ naar: '../ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar staat hoe CO₂ in het bloed H⁺ en HCO₃⁻ vormt.' }]
  },

  /* ---------- Als het misgaat ---------- */
  'm-stenen': {
    snap: `<p>Roer suiker door thee. Tot een bepaalde hoeveelheid lost alles op. Doe je er meer bij, dan blijven er korrels liggen. Elke stof heeft zo'n grens.</p>
<p>Voor de zouten in urine geldt hetzelfde.</p>
<ol><li>Je drinkt weinig.</li>
<li>Er komt veel ADH. De nieren halen veel water terug.</li>
<li>Dezelfde hoeveelheid zouten zit in minder water.</li>
<li>De grens wordt overschreden. Er vormen zich kristallen, die kunnen aangroeien tot een steen.</li></ol>
<p>Het belangrijkste advies bij nierstenen is daarom: veel drinken. Dan blijft de urine verdund.</p>`,
    voorkennis: [{ stap: 'h-veel-adh', tekst: 'Stap: Veel ADH', waarom: 'Daar staat hoe urine geconcentreerd wordt als je weinig drinkt.' }]
  },
  'm-plaspil': {
    snap: `<p>Volg de gevolgen één voor één.</p>
<ol><li>De pil remt het zouttransport in het stijgende been.</li>
<li>Er komt minder zout in het merg. Het merg wordt minder zout.</li>
<li>Een minder zout merg trekt minder water uit het verzamelbuisje, ook als er genoeg ADH is.</li>
<li>Er blijft meer water in de urine. Je plast meer.</li>
<li>Het volume van het bloed daalt, en daarmee de bloeddruk.</li></ol>
<p>Dit laat zien dat ADH het niet alleen kan. Zonder zout merg helpen waterkanalen weinig.</p>`,
    meer: `<p>Artsen geven zulke plaspillen bij een te hoge bloeddruk en bij hartfalen. Bij hartfalen pompt het hart te zwak. Er blijft dan vocht achter in de benen en de longen. Een plaspil voert dat vocht af.</p>
<p>Er is een bijwerking. Er stroomt meer Na⁺ door naar het laatste deel van het nierbuisje. Daar wordt het geruild tegen K⁺. De patiënt verliest dus K⁺. De arts controleert daarom regelmatig het bloed.</p>`,
    voorkennis: [{ stap: 'l-gradient', tekst: 'Stap: Een zout merg', waarom: 'Daar staat wat het stijgende been doet en waarom het merg zout is.' }]
  },
  'm-dialyse': {
    snap: `<p>Het membraan in het apparaat lijkt op het filter in de nier. Kleine deeltjes gaan erdoor, bloedcellen en eiwitten niet.</p>
<p>Het geheim zit in de samenstelling van de spoelvloeistof.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>in de spoelvloeistof</th><th>gevolg</th></tr></thead><tbody>
<tr><td>ureum</td><td>geen</td><td>diffundeert uit het bloed weg</td></tr>
<tr><td>glucose, zouten</td><td>evenveel als in gezond bloed</td><td>blijven in het bloed</td></tr></tbody></table></div>
<p>Een stof gaat alleen over als er een verschil in concentratie is. Voor ureum is dat verschil groot, voor glucose is het er niet.</p>
<p>Het apparaat doet alles met diffusie. Het kan niet, zoals een echte nier, stoffen actief terughalen.</p>`,
    meer: `<p>Een patiënt ligt meestal drie keer per week ongeveer vier uur aan het apparaat. Een gezonde nier werkt dag en nacht. Tussen twee behandelingen hopen afvalstoffen en vocht zich dus op. De patiënt mag daarom maar weinig drinken en moet letten op zout en kalium.</p>
<p>De nier doet ook meer dan filteren. Hij maakt epo, het hormoon voor de aanmaak van rode bloedcellen. Dat neemt het apparaat niet over. Dialysepatiënten krijgen daarom vaak epo als medicijn. Een transplantatie vervangt wel alle taken.</p>`
  },
  'm-tegenstroom': {
    snap: `<p>Pas de tegenstroom toe op ureum.</p>
<ul><li>Waar het bloed <b>binnenkomt</b>, zit er veel ureum in. De spoelvloeistof is daar al bijna aan het eind en bevat ook wat ureum, maar minder dan het bloed. Er gaat ureum over.</li>
<li>Waar het bloed <b>weggaat</b>, is het al bijna schoon. Daar komt net verse spoelvloeistof binnen, zonder ureum. Ook hier is er nog een verschil.</li></ul>
<p>Bij meestroom zou het bloed halverwege evenveel ureum bevatten als de spoelvloeistof. Dan stopt het, en blijft ongeveer de helft in het bloed achter.</p>`,
    voorkennis: [{ stap: 'l-tegenstroom', tekst: 'Stap: Tegenstroom', waarom: 'Daar zie je met getallen waarom er bij tegenstroom overal een verschil blijft.' }]
  },

  vervolg: [
    { naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar ga je verder met de bloeddruk die de nier nodig heeft om te filteren.' },
    { naar: '../haarvaten/index.html', tekst: 'Haarvaten, lymfe en stolling', waarom: 'Daar zie je dezelfde twee krachten, bloeddruk en eiwitten, in de haarvaten van de rest van je lichaam.' }
  ]
};
