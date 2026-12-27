/* Haarvaten, lymfe en stolling — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { pompAnimatie, LYMFE } from './spierpomp.js';

/* Animatie bij Kleppen in aders en bij Vooruit: een vat met twee kleppen en een spier ernaast (zie ./spierpomp.js).
   Het is één animatie; het lymfevat is een instelling. Eigen getallen, niet die van het lab. */
pompAnimatie('spierpomp-ader');
pompAnimatie('spierpomp-lymfe', LYMFE);

export const HULP = {
  /* ---------- Bloedvaten ---------- */
  'b-soorten': {
    snap: `<p>De naam van een bloedvat zegt iets over de <b>richting</b>, niet over wat erin zit.</p>
<ul><li>Slagader: van het hart af.</li>
<li>Ader: naar het hart toe.</li></ul>
<p>Een slagader bevat dus niet altijd zuurstofrijk bloed. De longslagader gaat van het hart naar de longen en bevat zuurstofarm bloed.</p>
<p>De volgorde is altijd: hart → slagader → kleinere slagaders → haarvaten → kleine aders → ader → hart. Alleen in de haarvaten gaan stoffen de wand door. Slagaders en aders zijn aanvoer en afvoer.</p>`,
    meer: `<p>De drie soorten verschillen sterk in druk en in hoeveelheid bloed.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>slagaders</th><th>haarvaten</th><th>aders</th></tr></thead><tbody>
<tr><td>bloeddruk</td><td>hoog, met een polsslag</td><td>daalt sterk</td><td>laag</td></tr>
<tr><td>deel van het bloed</td><td>klein</td><td>klein</td><td>ruim de helft</td></tr></tbody></table></div>
<p>De aders zijn dus een voorraadvat. Trekken de spiertjes in hun wand samen, dan stroomt er meer bloed terug naar het hart. Dat gebeurt bij inspanning en na bloedverlies.</p>`,
    voorkennis: [{ naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar zie je hoe het hart de druk opbouwt die het bloed door de slagaders stuwt.' }]
  },
  'b-wand': {
    snap: `<p>Beide vaten hebben dezelfde drie lagen. Kijk wat elke laag doet.</p>
<div class="tabelvak"><table><thead><tr><th>laag</th><th>ligt</th><th>taak</th></tr></thead><tbody>
<tr><td>dekweefsel</td><td>binnen</td><td>glad oppervlak, het bloed stroomt er makkelijk langs</td></tr>
<tr><td>spieren en elastische vezels</td><td>midden</td><td>meerekken en terugveren, wijder en nauwer maken</td></tr>
<tr><td>bindweefsel</td><td>buiten</td><td>stevigheid, vastzetten aan de omgeving</td></tr></tbody></table></div>
<p>Elke hartslag stuwt een golf bloed de slagader in. De middelste laag rekt mee en veert terug. Dat voel je als je pols.</p>
<p>In een ader is de druk laag. Een dunne wand is daar genoeg. Een ader zonder bloed valt plat, een slagader blijft rond.</p>`,
    meer: `<p>Het terugveren heeft een functie. Het hart pompt met stoten. Tijdens de stoot rekt de aorta op en slaat een deel van het bloed even op. Tussen twee slagen veert de wand terug en duwt dat bloed door.</p>
<p>Zo stroomt het bloed ook door als het hart zich vult. De druk in je slagaders zakt daardoor nooit naar nul.</p>
<p>Met de leeftijd worden elastische vezels stugger. De slagaders vangen de stoot minder goed op. Daardoor stijgt bij veel ouderen de bovendruk.</p>`
  },
  'b-haarvat': {
    snap: `<p>Vergelijk de wand met die van een slagader. Daar waren het drie lagen. Hier blijft alleen de binnenste over.</p>
<ul><li>Eén laag platte cellen: het dekweefsel.</li>
<li>Daaromheen een dun vlies van eiwitten, als een kous: het basale membraan.</li></ul>
<p>Een haarvat is zo nauw dat rode bloedcellen er één voor één doorheen gaan. Ze schuiven langs de wand.</p>
<p>Dun en nauw horen bij de taak: uitwisselen. Stoffen hoeven maar een heel klein stukje af te leggen tussen bloed en weefsel.</p>
<p>Let op het woord: het basale <b>membraan</b> is geen celmembraan. Het is een laagje eiwitvezels buiten de cellen.</p>`
  },
  'b-netwerk': {
    snap: `<p>Diffusie gaat vanzelf, maar alleen over heel korte afstanden snel genoeg.</p>
<p>Een voorbeeld. O₂ doet over een honderdste millimeter een fractie van een seconde. Over een centimeter zou het uren duren.</p>
<p>Een cel die ver van een haarvat ligt, krijgt dus te laat O₂. Daarom ligt er overal een haarvat in de buurt, meestal op minder dan een paar cellen afstand.</p>
<p>Een weefsel dat veel energie gebruikt, heeft een dichter netwerk. Kijk naar het netvlies op de foto: dat is een van de meest actieve weefsels van je lichaam.</p>`,
    meer: `<p>Het netwerk ligt niet vast. Krijgt een weefsel lange tijd te weinig O₂, dan geven de cellen een groeifactor af. Dekweefselcellen van een haarvat in de buurt gaan delen en vormen een nieuwe zijtak.</p>
<p>Zo krijgt een getrainde spier meer haarvaten per spiervezel. Ook bij wondgenezing groeien er nieuwe haarvaten de wond in.</p>
<p>Een tumor gebruikt hetzelfde signaal. Zonder eigen bloedvaten wordt hij niet groter dan een speldenknop. Sommige medicijnen tegen kanker blokkeren daarom deze groeifactor.</p>`
  },
  'b-langzaam': {
    snap: `<p>Eén haarvat is veel nauwer dan een slagader. Toch stroomt het bloed er langzamer. Dat komt doordat er zo veel zijn.</p>
<p>Denk aan een rivier die uitkomt in een breed meer. Per seconde komt er evenveel water langs. In het meer is veel meer ruimte, dus het water kruipt.</p>
<p class="uh-som">hoeveelheid per seconde = doorsnede × snelheid</p>
<p>De hoeveelheid per seconde is overal gelijk: wat het hart wegpompt, moet ook door de haarvaten. Wordt de <b>totale</b> doorsnede groter, dan wordt de snelheid kleiner.</p>
<p>Tel dus alle haarvaten naast elkaar bij elkaar op. Kijk niet naar één vat.</p>`,
    meer: `<p>Met ronde getallen voor een volwassene in rust:</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>totale doorsnede</th><th>snelheid</th></tr></thead><tbody>
<tr><td>aorta</td><td>ongeveer 4 cm²</td><td>ongeveer 30 cm/s</td></tr>
<tr><td>alle haarvaten samen</td><td>ongeveer 3000 cm²</td><td>minder dan 1 mm/s</td></tr></tbody></table></div>
<p>De doorsnede wordt ruim 700 keer zo groot, de snelheid ruim 700 keer zo klein. Een rode bloedcel doet er ongeveer een seconde over om door een haarvat te gaan. Dat is genoeg om O₂ af te geven.</p>
<p>In de aders komen de vaten weer samen. De totale doorsnede wordt kleiner en het bloed versnelt.</p>`
  },
  'b-kringspier': {
    snap: `<p>Je hebt te weinig bloed om alle haarvaten tegelijk helemaal te vullen. Het lichaam verdeelt het bloed daarom steeds opnieuw.</p>
<ul><li>Kringspiertje <b>ontspannen</b>: het slagadertje is wijd. Er stroomt veel bloed naar de haarvaten erachter.</li>
<li>Kringspiertje <b>samengetrokken</b>: het slagadertje is nauw. Er stroomt weinig bloed door.</li></ul>
<p>Je ziet het aan je huid. In de kou trekken de kringspiertjes in je huid samen. Je vingers worden wit en je verliest minder warmte. Na het sporten gaan ze open. Je wordt rood en raakt warmte kwijt.</p>`,
    meer: `<p>Wie stuurt de kringspiertjes aan? Er zijn twee niveaus.</p>
<ul><li><b>Ter plekke.</b> Werkt een weefsel hard, dan stijgt daar de CO₂-concentratie en daalt de pH. De spiertjes in de buurt ontspannen daardoor vanzelf. Het weefsel regelt zo zijn eigen aanvoer.</li>
<li><b>Centraal.</b> Het autonome zenuwstelsel en hormonen zoals adrenaline verdelen het bloed over het hele lichaam.</li></ul>
<p>Trekken heel veel kringspiertjes tegelijk samen, dan stijgt de bloeddruk in de slagaders. Zo regelen ze niet alleen de verdeling, maar ook de bloeddruk.</p>`,
    voorkennis: [{ naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar zie je hoe het autonome zenuwstelsel schakelt tussen rust en actie.' }]
  },
  'b-kleppen': {
    snap: `<p>In een ader is de druk te laag om bloed uit je voeten omhoog te duwen. Twee dingen helpen samen.</p>
<ol><li>Een beenspier trekt samen en wordt dikker. Hij knijpt de ader ernaast dicht.</li>
<li>Het bloed wordt weggeperst, naar boven en naar beneden.</li>
<li>De klep <b>onder</b> die plek klapt dicht. Naar beneden kan het bloed niet.</li>
<li>De klep <b>boven</b> die plek gaat open. Het bloed schuift een stukje op.</li>
<li>De spier ontspant. De klep erboven valt dicht, zodat het bloed niet terugzakt.</li></ol>
<p>Kijk in de animatie naar de druk tussen de twee kleppen. Een klep gaat open als de druk eronder hoger is dan erboven. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="spierpomp-ader"></div>
<p>Elke stap die je zet, pompt zo een beetje bloed omhoog.</p>`,
    meer: `<p>Harvey deed een proef die je zelf kunt nadoen. Hij bond een arm licht af, zodat de aders opzwollen. Met een vinger streek hij een ader leeg, van de hand af. De ader vulde zich niet opnieuw vanaf de bovenkant: een klep hield het bloed tegen.</p>
<p>Hij rekende ook. Het hart pompt per uur veel meer bloed weg dan er in een heel lichaam zit. Dat bloed kan niet steeds nieuw gemaakt worden uit voedsel, zoals men toen dacht. Het moet dus rondgaan.</p>
<p>Haarvaten kon hij nog niet zien. Die werden pas later met een microscoop ontdekt.</p>`
  },

  /* ---------- Bloedstolling ---------- */
  's-prop': {
    snap: `<p>De eerste reactie op een wond gaat in seconden. Er zijn drie stappen.</p>
<ol><li><b>Vernauwen.</b> Het spierlaagje in de wand trekt samen. Er stroomt minder bloed naar de wond.</li>
<li><b>Hechten.</b> In een heel bloedvat raakt het bloed alleen het gladde dekweefsel. Bij een wond ligt het collageen eronder bloot. Daar blijven bloedplaatjes aan plakken.</li>
<li><b>Lokken.</b> De plaatjes die vastzitten, geven stoffen af. Die maken andere plaatjes ook plakkerig.</li></ol>
<p>Zo groeit een prop. Voor een klein gaatje is dat genoeg. De prop is nog los en kan wegspoelen. Daarom komt er daarna een net van draden overheen.</p>`,
    meer: `<p>Bloedplaatjes zijn geen hele cellen. Het zijn stukjes die afsnoeren van heel grote cellen in het beenmerg. Ze hebben geen kern en leven ongeveer tien dagen.</p>
<p>Het lokken is een voorbeeld van <b>positieve terugkoppeling</b>: het resultaat versterkt het proces. Meer plaatjes geven meer lokstof, en dat geeft nog meer plaatjes. Zo'n proces gaat vanzelf steeds sneller.</p>
<p>Het stopt aan de rand van de wond. Gezond dekweefsel geeft stoffen af die plaatjes juist rustig houden.</p>`
  },
  's-plaatjes': { geen: 'Kijkopdracht bij een foto. Wat een actief bloedplaatje doet, staat in de stap ervoor.' },
  's-cascade': {
    snap: `<p>Een cascade is een trap van watervallen. Hier is het een rij enzymen die elkaar aanzetten.</p>
<ol><li>De stollingsfactoren zitten altijd al in je bloed, in een vorm die nog niet werkt.</li>
<li>Bij een wond wordt de eerste factor aangezet.</li>
<li>Die is nu een enzym. Hij zet de tweede factor aan.</li>
<li>Die zet de derde aan, enzovoort.</li></ol>
<p>Eén enzym kan heel veel moleculen omzetten. Een voorbeeld met eigen getallen: stel dat elk enzym 50 moleculen van de volgende factor aanzet.</p>
<p class="uh-som">na stap 1: 50 · na stap 2: 50 × 50 = 2500</p>
<p>De laatste stap maakt <b>trombine</b> uit protrombine. Daarbij is Ca²⁺ nodig.</p>`,
    meer: `<p>Een proces dat zichzelf zo sterk versterkt, heeft een rem nodig. Anders zou één wondje al je bloed laten stollen.</p>
<ul><li>In het plasma zitten eiwitten die trombine vangen en uitschakelen zodra het wegdrijft van de wond.</li>
<li>Gezond dekweefsel naast de wond zet een eiwit aan dat stollingsfactoren afbreekt.</li>
<li>Het stromende bloed verdunt de actieve factoren.</li></ul>
<p>Het stolsel blijft daardoor op de plek van de wond. Staat het bloed lang stil, dan valt de derde rem weg.</p>`
  },
  's-fibrine': {
    snap: `<p>Let op de drie namen. Ze lijken op elkaar.</p>
<div class="tabelvak"><table><thead><tr><th>naam</th><th>wat is het</th></tr></thead><tbody>
<tr><td>trombine</td><td>het enzym, de schaar</td></tr>
<tr><td>fibrinogeen</td><td>los eiwit, opgelost in het plasma</td></tr>
<tr><td>fibrine</td><td>hetzelfde eiwit na de knip, lost niet op</td></tr></tbody></table></div>
<p>De uitgang <b>-ogeen</b> betekent: hieruit ontstaat. Uit fibrinogeen ontstaat fibrine.</p>
<p>Trombine knipt een klein stukje van fibrinogeen af. Daardoor komen plekken vrij waarmee de moleculen aan elkaar passen. Ze rijgen zich tot lange draden. De draden liggen kriskras over de plaatjesprop en houden die op zijn plaats.</p>`,
    meer: `<p>Het net is eerst nog slap. De draden liggen alleen tegen elkaar aan. Een volgende stollingsfactor, ook aangezet door trombine, legt stevige dwarsverbindingen tussen de draden.</p>
<p>Daarna trekken de bloedplaatjes in het net samen. Ze hebben dezelfde eiwitdraden als spiercellen. Het stolsel krimpt en trekt de randen van de wond naar elkaar toe. Daarbij wordt een heldere vloeistof uitgeperst.</p>
<p>Trombine doet dus drie dingen: fibrine maken, het net laten verstevigen en nog meer plaatjes aanzetten.</p>`,
    voorkennis: [{ stap: 's-cascade', tekst: 'Stap: De cascade', waarom: 'Daar staat hoe trombine ontstaat.' }]
  },
  's-stolsel': {
    snap: `<p>Een stolsel heeft drie onderdelen. Elk komt uit een eerdere stap.</p>
<ul><li>De <b>plaatjesprop</b>: de eerste, losse afsluiting.</li>
<li>Het <b>fibrinenet</b>: de draden die de prop vastleggen.</li>
<li><b>Rode bloedcellen</b> die toevallig langskwamen en in het net bleven hangen. Zij geven het stolsel zijn kleur.</li></ul>
<p>De rode bloedcellen doen zelf niets. Ze zitten vast, als vissen in een net.</p>
<p>Een korst is een stolsel dat aan de lucht is opgedroogd. In je lichaam, bijvoorbeeld bij een blauwe plek, droogt het niet uit. Daar blijft het zacht tot het wordt opgeruimd.</p>`
  },
  's-opruimen': {
    snap: `<p>Het stolsel is een tijdelijke pleister. Zit de vaatwand weer dicht, dan moet het weg. Anders blijft het vat vernauwd.</p>
<p>Het opruimen werkt net als het stollen: met een enzym dat eerst nog niet werkt.</p>
<ol><li>In het stolsel zit vanaf het begin <b>plasminogeen</b> ingebouwd. Dat doet nog niets.</li>
<li>Herstelde cellen van de vaatwand geven een stof af die plasminogeen aanzet.</li>
<li>Er ontstaat <b>plasmine</b>. Dat knipt de fibrinedraden in stukjes.</li>
<li>De stukjes lossen op en spoelen weg.</li></ol>
<p>Het lichaam bouwt het opruimmiddel dus al in tijdens het maken.</p>`,
    meer: `<p>De stof die plasminogeen aanzet, wordt ook als medicijn gebruikt. Bij een herseninfarct sluit een stolsel een slagader in de hersenen af. Krijgt de patiënt binnen een paar uur deze stof via een infuus, dan lost het stolsel soms op voordat het weefsel is afgestorven.</p>
<p>Het medicijn werkt op elk stolsel, ook op een nuttig stolsel. Een arts maakt daarom eerst een scan. Is er een bloeding in de hersenen, dan zou het middel die veel erger maken.</p>`,
    voorkennis: [{ stap: 's-fibrine', tekst: 'Stap: Fibrine', waarom: 'Daar staat hoe het net van fibrine ontstaat.' }]
  },
  's-misgaat': {
    snap: `<p>De stolling heeft twee delen. Ga na welk deel bij hemofilie werkt.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>nodig</th><th>bij hemofilie</th></tr></thead><tbody>
<tr><td>plaatjesprop</td><td>bloedplaatjes, collageen</td><td>werkt</td></tr>
<tr><td>fibrinenet</td><td>alle factoren van de cascade</td><td>werkt niet of te traag</td></tr></tbody></table></div>
<p>De cascade is een ketting. Mist er één schakel, dan komt er aan het eind te weinig trombine en dus te weinig fibrine.</p>
<p>Vitamine K is zelf geen stollingsfactor. De lever heeft het nodig als hulpstof om een paar factoren af te maken. Zonder vitamine K zijn die factoren er wel, maar ze werken niet.</p>`,
    meer: `<p>Het gen voor de factor die bij de meest voorkomende vorm ontbreekt, ligt op het X-chromosoom. Een jongen heeft één X-chromosoom. Is het gen daarop defect, dan heeft hij geen reserve. Daarom komt hemofilie bijna alleen bij jongens voor.</p>
<p>De behandeling was vroeger een factor uit bloed van donoren. Nu wordt de factor gemaakt door gekweekte cellen waarin het menselijke gen is gezet.</p>
<p>Sinds kort bestaat er gentherapie. Een onschadelijk virus brengt een werkend gen naar levercellen. Die maken daarna zelf de factor.</p>`,
    voorkennis: [{ naar: '../dna-veranderen/index.html', tekst: 'DNA veranderen en veredelen', waarom: 'Daar zie je hoe je een gen in een cel brengt.' }]
  },

  /* ---------- Weefselvloeistof ---------- */
  'w-soorten': {
    snap: `<p>De bouw van een haarvat past bij wat het orgaan doet.</p>
<div class="tabelvak"><table><thead><tr><th>wand</th><th>waar</th><th>taak van het orgaan</th></tr></thead><tbody>
<tr><td>bijna dicht</td><td>hersenen</td><td>zenuwcellen in een heel constant milieu houden</td></tr>
<tr><td>met poriën</td><td>nier, darm</td><td>snel veel water en kleine stoffen uitwisselen</td></tr>
<tr><td>grote openingen</td><td>lever</td><td>ook eiwitten opnemen en afgeven</td></tr></tbody></table></div>
<p>In de meeste andere weefsels, zoals spieren en huid, zit het ertussenin: kleine spleetjes tussen de cellen van de wand.</p>`,
    meer: `<p>In de hersenen zijn de dekweefselcellen aan elkaar geritst met eiwitten. Er zijn geen spleetjes. Een stof kan alleen nog <b>door</b> een cel heen.</p>
<ul><li>Kleine stoffen die in vet oplossen, zoals O₂ en CO₂, gaan door het membraan.</li>
<li>Glucose en aminozuren gaan door eigen transporteiwitten.</li>
<li>De rest wordt tegengehouden of teruggepompt.</li></ul>
<p>Steuncellen van de hersenen leggen hun uitlopers om de haarvaten en houden die afsluiting in stand.</p>`,
    voorkennis: [{ naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar zie je de afsluiting tussen bloed en hersenen van dichtbij.' }]
  },
  'w-doorheen': {
    snap: `<p>Er zijn twee wegen door de wand. Welke weg een stof neemt, hangt af van de stof.</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>eigenschap</th><th>weg</th></tr></thead><tbody>
<tr><td>O₂, CO₂</td><td>klein, lost op in vet</td><td>dwars door de cellen (door het membraan)</td></tr>
<tr><td>water, glucose, zouten</td><td>klein, lost op in water</td><td>door openingen tussen of in de cellen</td></tr>
<tr><td>plasma-eiwitten</td><td>groot</td><td>geen: ze blijven in het bloed</td></tr></tbody></table></div>
<p>De vloeistof die naar buiten komt, heet <b>weefselvloeistof</b>. Het is bloedplasma zonder de grote eiwitten. De cellen liggen erin en halen eruit wat ze nodig hebben.</p>`,
    meer: `<p>Niet alles gaat op dezelfde manier naar buiten.</p>
<ul><li><b>Diffusie</b>: O₂ en glucose gaan van veel naar weinig. De cellen gebruiken ze steeds, dus het verschil blijft bestaan.</li>
<li><b>Meestromen</b>: water wordt door de druk naar buiten geperst en neemt opgeloste stoffen mee.</li></ul>
<p>Sommige eiwitten moeten toch de wand door, zoals antistoffen en hormonen die aan een eiwit zijn gebonden. De cellen van de wand nemen ze aan de ene kant op in een blaasje en geven ze aan de andere kant weer af.</p>`
  },
  'w-krachten': {
    snap: `<p>Op het water in een haarvat werken twee krachten, in tegengestelde richting.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>bloeddruk</th><th>colloïd-osmotische druk</th></tr></thead><tbody>
<tr><td>komt door</td><td>het pompen van het hart</td><td>eiwitten die niet door de wand kunnen</td></tr>
<tr><td>richting</td><td>duwt water naar buiten</td><td>trekt water naar binnen</td></tr>
<tr><td>langs het haarvat</td><td>daalt</td><td>blijft ongeveer gelijk</td></tr></tbody></table></div>
<p>Het woord ontleed je zo: <b>colloïd</b> = grote opgeloste deeltjes, hier eiwitten. <b>Osmotisch</b> = water gaat naar de kant met de meeste opgeloste deeltjes.</p>
<p>Zouten en glucose tellen niet mee. Zij kunnen de wand door en zijn aan beide kanten gelijk verdeeld.</p>`,
    meer: `<p>Het belangrijkste eiwit voor deze kracht is <b>albumine</b>. De lever maakt het. Het is klein voor een eiwit en er is veel van. Daardoor levert het de meeste deeltjes.</p>
<p>Eigenlijk zijn er vier krachten. Ook in de weefselvloeistof is er een beetje druk en zit er een beetje eiwit. Die twee zijn klein. In berekeningen op school laat je ze meestal weg.</p>
<p>Je vindt dezelfde twee krachten in de nier, in het filter. Daar is de bloeddruk veel hoger, zodat er over de hele lengte vocht naar buiten gaat.</p>`,
    voorkennis: [{ naar: '../osmose/osmoselab.html', tekst: 'Osmose', waarom: 'Daar zie je hoe deeltjes die niet door een membraan kunnen, water aantrekken.' }]
  },
  'w-begin-eind': {
    snap: `<p>Trek steeds de kracht naar binnen af van de kracht naar buiten.</p>
<p class="uh-som">nettofiltratiedruk = bloeddruk − colloïd-osmotische druk</p>
<ul><li>Uitkomst <b>positief</b>: de bloeddruk wint. Er gaat vocht naar buiten.</li>
<li>Uitkomst <b>negatief</b>: de eiwitten winnen. Er gaat vocht naar binnen.</li></ul>
<p>Waarom verandert de uitkomst langs het haarvat? Het bloed wrijft langs de nauwe wand en verliest druk. De eiwitten blijven in het vat, dus hun zuigkracht verandert bijna niet.</p>
<p>Een tussenpunt met een eigen getal: stel dat de bloeddruk op een kwart van het haarvat 4,0 kPa is.</p>
<p class="uh-som">4,0 − 3,3 = 0,7 kPa, nog steeds naar buiten, maar minder sterk</p>`,
    meer: `<p>Dit schema is een vereenvoudiging uit de negentiende eeuw. Het staat nog in Binas en je moet ermee kunnen rekenen.</p>
<p>Nieuwere metingen laten zien dat er aan het eind van de meeste haarvaten weinig vocht terugkomt. Aan de binnenkant van de wand ligt een laagje van suikerketens. De eiwitconcentratie vlak achter dat laagje is lager dan in de rest van de weefselvloeistof, en dat verandert de krachten.</p>
<p>Volgens die metingen voert de lymfe een groter deel van het vocht af dan het klassieke schema zegt. Het principe blijft: twee krachten tegen elkaar in, en de lymfe voert het overschot af.</p>`,
    voorkennis: [{ stap: 'w-krachten', tekst: 'Stap: Twee krachten', waarom: 'Daar staat waar elk van de twee krachten vandaan komt.' }]
  },
  'w-balans': {
    snap: `<p>Wat aan het begin naar buiten gaat, is iets meer dan wat aan het eind terugkomt. Dat verschil mag niet in het weefsel blijven.</p>
<p>Vergelijk het met een zwembad waar de kraan iets harder loopt dan de afvoer. Zonder overloop stroomt het bad over. De lymfevaten zijn die overloop.</p>
<ul><li>Uit de haarvaten: het meeste.</li>
<li>Terug in de haarvaten: bijna alles.</li>
<li>Via de lymfe: de rest.</li></ul>
<p>De hoeveelheid weefselvloeistof blijft zo gelijk. Er is steeds nieuwe aanvoer en steeds afvoer. De cellen krijgen daardoor telkens verse vloeistof.</p>`,
    meer: `<p>De lymfe voert niet alleen water af. Er lekken per dag ook kleine beetjes eiwit uit de haarvaten. Die kunnen niet terug door de wand van het haarvat: dat zou tegen de concentratie in zijn.</p>
<p>De lymfevaten zijn de enige weg terug voor dat eiwit. Per dag gaat het om een flink deel van al het eiwit in je plasma.</p>
<p>Zou dat eiwit in het weefsel blijven, dan zou het daar water gaan vasthouden. De zuigkracht van het bloed zou dan steeds minder verschil maken.</p>`
  },

  /* ---------- Lymfe ---------- */
  'l-weg': {
    snap: `<p>Het bloedvatenstelsel is een <b>kring</b>: het bloed komt steeds terug bij het hart. Het lymfestelsel is een <b>eenrichtingsweg</b>.</p>
<ol><li>Het begint blind, tussen de cellen van een weefsel.</li>
<li>Kleine lymfevaten komen samen tot grotere.</li>
<li>Onderweg gaat de lymfe door lymfeknopen.</li>
<li>Bij het sleutelbeen stroomt ze een ader in.</li></ol>
<p>Dezelfde vloeistof heeft onderweg drie namen.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>naam</th></tr></thead><tbody>
<tr><td>in een bloedvat</td><td>bloedplasma</td></tr><tr><td>tussen de cellen</td><td>weefselvloeistof</td></tr><tr><td>in een lymfevat</td><td>lymfe</td></tr></tbody></table></div>`,
    meer: `<p>Het lymfestelsel heeft drie taken. Ze lijken los van elkaar te staan, maar ze gebruiken dezelfde vaten.</p>
<ul><li><b>Vocht en eiwit</b> uit het weefsel terugbrengen naar het bloed.</li>
<li><b>Afweer</b>: alles wat in een weefsel binnendringt, komt met de lymfe in een lymfeknoop.</li>
<li><b>Vet</b> uit de darm naar het bloed brengen.</li></ul>
<p>Bij het lymfestelsel horen ook organen: de milt, de thymus, de amandelen en het beenmerg. Daar ontstaan of rijpen de witte bloedcellen.</p>`
  },
  'l-begin': { geen: 'Kijkopdracht bij een tekening. Hoe het vocht naar binnen komt, staat in de volgende stap.' },
  'l-klepjes': {
    snap: `<p>De wand van een lymfehaarvat werkt als een rij klapdeurtjes die maar naar één kant open kunnen.</p>
<ol><li>De cellen van de wand liggen met hun randen over elkaar heen.</li>
<li>Is er veel vocht in het weefsel, dan is de druk buiten hoger dan binnen. De randen worden naar binnen geduwd. Er ontstaat een spleet en het vocht stroomt naar binnen.</li>
<li>Is het vat gevuld, dan is de druk binnen hoger. De randen worden tegen elkaar gedrukt. De spleet is dicht.</li></ol>
<p>Dunne draadjes zetten de cellen vast aan het weefsel eromheen. Zwelt het weefsel op, dan trekken ze de spleten extra open.</p>`,
    meer: `<p>De spleten zijn veel groter dan de openingen in een bloedhaarvat. Er kunnen eiwitten door, resten van dode cellen en zelfs hele cellen.</p>
<p>Dat is nodig voor de afweer. Een dendritische cel die in de huid een bacterie heeft opgenomen, kruipt zo een lymfevat in en reist naar de lymfeknoop.</p>
<p>Het heeft ook een nadeel. Ook kankercellen die loslaten uit een tumor, kunnen een lymfevat binnengaan.</p>`,
    voorkennis: [{ naar: '../afweer/index.html', tekst: 'Afweer', waarom: 'Daar volg je een dendritische cel van het weefsel naar de lymfeknoop.' }]
  },
  'l-vooruit': {
    snap: `<p>Dit werkt net als bij de aders in je benen.</p>
<ol><li>Een spier naast het lymfevat trekt samen en knijpt het vat dicht.</li>
<li>De lymfe wordt weggeperst.</li>
<li>De klep achter die plek klapt dicht. Terug kan niet.</li>
<li>De klep ervoor gaat open. De lymfe schuift een stukje op.</li></ol>
<p>In de animatie loopt het lymfevat omhoog, zoals in je been. De klep achter de plek is dan de onderste, de klep ervoor de bovenste. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="spierpomp-lymfe"></div>
<p>Ook ademen helpt. Bij inademen daalt de druk in je borstholte. Dat zuigt lymfe omhoog uit je buik.</p>
<p>Bewegen houdt de lymfe dus op gang. Zit of staat iemand lang stil, dan blijft er vocht in de benen staan.</p>`,
    meer: `<p>Grotere lymfevaten doen ook zelf iets. In hun wand zit glad spierweefsel. Elk stukje tussen twee kleppen trekt een paar keer per minuut samen, als het door de lymfe wordt opgerekt.</p>
<p>Elk stukje werkt zo als een heel klein pompje. De stukjes trekken na elkaar samen, zodat de lymfe wordt doorgegeven.</p>
<p>Na een operatie waarbij lymfeknopen zijn weggehaald, is de afvoer in dat lichaamsdeel soms blijvend slechter. Een fysiotherapeut kan de lymfe dan met een speciale massage in de goede richting helpen.</p>`,
    voorkennis: [{ stap: 'b-kleppen', tekst: 'Stap: Kleppen in aders', waarom: 'Daar staat hetzelfde principe, stap voor stap, voor het bloed in je benen.' }]
  },
  'l-knoop': {
    snap: `<p>Een lymfeknoop is een filter in de lymfebaan. Alle lymfe moet er minstens één keer doorheen voordat ze in het bloed komt.</p>
<ol><li>De lymfe stroomt de knoop in en sijpelt langzaam door een netwerk.</li>
<li><b>Macrofagen</b> in dat netwerk nemen bacteriën, virussen en celresten op.</li>
<li><b>Lymfocyten</b> (B- en T-cellen) liggen er dicht op elkaar. Past een antigeen op een van hen, dan gaat die cel delen.</li>
<li>De gezuiverde lymfe stroomt verder.</li></ol>
<p>Zo wordt een infectie meestal ontdekt in het gebied waar ze begon, voordat de ziekteverwekker in het bloed komt.</p>`,
    meer: `<p>Waarom is een lymfeknoop zo'n goede ontmoetingsplaats? Van elke soort lymfocyt, met zijn eigen receptor, heb je er maar een paar. De kans dat zo'n cel ergens in het lichaam toevallig zijn antigeen tegenkomt, is heel klein.</p>
<p>De lymfeknoop lost dat op. Antigenen uit een heel gebied komen er samen. Lymfocyten reizen de hele dag van knoop naar knoop: via het bloed erin, via de lymfe eruit.</p>
<p>Je hebt honderden lymfeknopen. Ze liggen in groepen, onder meer in je hals, oksels, liezen en rond je darmen.</p>`,
    voorkennis: [{ naar: '../afweer/index.html', tekst: 'Afweer', waarom: 'Daar zie je wat er in een lymfeknoop gebeurt als een T-cel zijn antigeen vindt.' }]
  },
  'l-terug': {
    snap: `<p>Alle lymfevaten komen samen in twee grote buizen. De grootste is de <b>borstbuis</b>. Die loopt langs je wervelkolom omhoog.</p>
<p>De lymfe komt uit in een ader vlak bij het hart. Dat is een logische plek: de druk in die ader is heel laag. De lymfe, die zelf ook weinig druk heeft, kan er makkelijk in.</p>
<p>Daarmee is de balans rond. Het vocht dat uit de haarvaten kwam en niet terugging, zit weer in het bloed.</p>`,
    meer: `<p>De twee grote lymfebuizen zijn niet even groot.</p>
<ul><li>De borstbuis voert de lymfe af van beide benen, de buik, de linkerarm en de linkerkant van borst en hoofd. Ze komt uit in de linker sleutelbeenader.</li>
<li>Een korte buis rechts voert de lymfe af van de rechterarm en de rechterkant van borst en hoofd.</li></ul>
<p>De lymfe uit de darm gaat dus via de borstbuis. Vet uit je eten komt daardoor in het bloed vlak voor het hart, en niet via de poortader in de lever.</p>`,
    voorkennis: [{ naar: '../vertering/index.html', tekst: 'Vertering, opname en lever', waarom: 'Daar zie je hoe vet in een darmcel wordt verpakt en in een lymfevat komt.' }]
  },

  /* ---------- Oedeem en atherosclerose ---------- */
  'o-oedeem': {
    snap: `<p>Oedeem is geen ziekte, maar een teken dat de balans van de weefselvloeistof niet klopt. Er zijn drie mogelijke oorzaken.</p>
<div class="tabelvak"><table><thead><tr><th>wat is er mis</th><th>welke kracht of weg</th></tr></thead><tbody>
<tr><td>er gaat te veel vocht uit</td><td>de bloeddruk in de haarvaten is te hoog, of de wand lekt</td></tr>
<tr><td>er komt te weinig terug</td><td>de zuigkracht van de eiwitten is te klein</td></tr>
<tr><td>de overloop werkt niet</td><td>de lymfevaten voeren te weinig af</td></tr></tbody></table></div>
<p>Het putje ontstaat doordat je met je vinger het vocht opzij duwt. Het duurt even voordat het terugstroomt.</p>`,
    meer: `<p>Oedeem zit meestal in de enkels en voeten. Dat komt door de zwaartekracht. In je voeten drukt het gewicht van de hele kolom bloed erboven op de haarvaten. De bloeddruk in die haarvaten is daardoor hoger dan in je hoofd.</p>
<p>Bij iemand die in bed ligt, zakt het vocht naar de rug.</p>
<p>Oedeem in de longen is gevaarlijk. Het vocht komt dan tussen de longblaasjes en het bloed te liggen. De diffusieafstand voor O₂ wordt groter en iemand wordt benauwd.</p>`,
    voorkennis: [{ stap: 'w-balans', tekst: 'Stap: De balans', waarom: 'Daar staat hoe uit, terug en lymfe normaal in evenwicht zijn.' }]
  },
  'o-eiwit': {
    snap: `<p>Reken het na met de formule. Neem de gewone waarden en maak alleen de zuigkracht van de eiwitten kleiner. Een voorbeeld met een eigen getal: 2,5 kPa in plaats van 3,3 kPa.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>gewoon</th><th>weinig eiwit</th></tr></thead><tbody>
<tr><td>begin</td><td>4,6 − 3,3 = 1,3 kPa uit</td><td>4,6 − 2,5 = 2,1 kPa uit</td></tr>
<tr><td>eind</td><td>2,3 − 3,3 = −1,0 kPa (in)</td><td>2,3 − 2,5 = −0,2 kPa (in)</td></tr></tbody></table></div>
<p>Er gebeuren twee dingen tegelijk: aan het begin gaat er <b>meer</b> uit, en aan het eind komt er <b>minder</b> terug. De lymfevaten kunnen dat extra vocht niet allemaal afvoeren.</p>`,
    meer: `<p>Wanneer heeft iemand te weinig plasma-eiwit?</p>
<ul><li><b>Te weinig aanmaak.</b> De lever maakt de plasma-eiwitten. Bij een zieke lever komt er te weinig.</li>
<li><b>Te weinig bouwstof.</b> Bij langdurige ondervoeding met weinig eiwit kan de lever ze niet maken. Kinderen met ernstige eiwitondervoeding hebben dunne armen en benen, maar een opgezette buik. Dat is vocht.</li>
<li><b>Verlies.</b> Bij grote brandwonden lekt er veel plasma weg door de beschadigde huid.</li></ul>`,
    voorkennis: [{ stap: 'w-begin-eind', tekst: 'Stap: Aan het begin en aan het eind', waarom: 'Daar staat de berekening met de gewone waarden.' }]
  },
  'o-lymfe': {
    snap: `<p>Hier is er niets mis met de twee krachten in het haarvat. Het vocht gaat er normaal uit en komt normaal terug. Het probleem zit in de afvoer van de rest.</p>
<ol><li>Een mug brengt larven over. De volwassen wormen gaan in de lymfevaten wonen.</li>
<li>Ze versperren de vaten en beschadigen de kleppen.</li>
<li>De lymfe kan niet meer weg.</li>
<li>Vocht en eiwit hopen zich op in het weefsel. Het eiwit houdt nog meer water vast.</li></ol>
<p>Omdat het jaren duurt, verandert ook het weefsel zelf. De huid wordt dik en hard.</p>`,
    meer: `<p>De ziekte komt voor in tropische gebieden. De wormen leven jaren in de lymfevaten en maken daar larven. Die komen 's nachts in het bloed, precies als de muggen steken. Zo komt de larve in een volgende mug en daarna in een volgend mens.</p>
<p>De Wereldgezondheidsorganisatie probeert de ziekte uit te roeien. In een heel gebied krijgt iedereen één keer per jaar een medicijn dat de larven in het bloed doodt. De muggen kunnen de ziekte dan niet meer doorgeven. In een aantal landen is dat al gelukt.</p>`
  },
  'o-plaque': {
    snap: `<p>De plaque zit niet óp de wand, als kalk in een waterleiding. Ze zit <b>in</b> de wand, onder het dekweefsel.</p>
<ol><li>Het dekweefsel raakt licht beschadigd, bijvoorbeeld door hoge bloeddruk of roken.</li>
<li>LDL dringt op die plek de wand in en blijft daar hangen.</li>
<li>Macrofagen komen erop af en eten het vet op. Ze raken er vol mee en blijven liggen.</li>
<li>Spiercellen uit de wand vormen er een stevige kap overheen.</li></ol>
<p>De wand wordt dikker, naar binnen toe. De ruimte voor het bloed wordt kleiner. Dit proces duurt tientallen jaren en begint al op jonge leeftijd.</p>`,
    meer: `<p>Een plaque is dus een <b>ontsteking</b> die niet overgaat. De macrofagen kunnen het cholesterol niet afbreken. Ze sterven, en hun inhoud blijft achter als een zachte, vette kern. Dat lokt weer nieuwe macrofagen.</p>
<p>Een slagader kan zich een tijd aanpassen: de hele wand rekt naar buiten op, zodat de doorgang gelijk blijft. Daardoor merkt iemand lang niets.</p>
<p>Klachten komen vaak eerst bij inspanning. Het hart heeft dan meer O₂ nodig dan de vernauwde kransslagader kan aanvoeren. Dat geeft pijn op de borst die in rust weer verdwijnt.</p>`,
    voorkennis: [{ naar: '../vertering/index.html', tekst: 'Vertering, opname en lever', waarom: 'Daar zie je wat LDL en HDL zijn en welke kant ze op gaan.' }]
  },
  'o-infarct': {
    snap: `<p>Een plaque kan jaren rustig blijven. Het gevaar komt als de kap scheurt.</p>
<ol><li>De vette kern komt in contact met het bloed.</li>
<li>Voor het bloed is dat hetzelfde als een wond: bloedplaatjes hechten en de cascade start.</li>
<li>Er groeit een stolsel, midden in de slagader.</li>
<li>Het stolsel sluit het vat af. Dat kan in minuten gebeuren.</li>
<li>Het weefsel erachter krijgt geen O₂ meer en sterft af.</li></ol>
<p>De naam hangt af van de plek. In een kransslagader: <b>hartinfarct</b>. In een slagader van de hersenen: <b>herseninfarct</b>.</p>`,
    meer: `<p>Niet de grootste plaque is het gevaarlijkst. Een plaque met een dikke, stevige kap vernauwt het vat, maar scheurt zelden. Een plaque met een dunne kap en een grote zachte kern scheurt makkelijk, ook als ze de doorgang nog weinig vernauwt.</p>
<p>Daarom kan iemand zonder klachten vooraf toch een infarct krijgen.</p>
<p>Bij een infarct telt elke minuut. Een arts kan het vat openmaken met een ballonnetje aan een slangetje, dat via de pols of de lies naar het hart wordt geschoven. Hoe eerder dat gebeurt, hoe meer weefsel blijft leven.</p>`,
    voorkennis: [{ stap: 's-prop', tekst: 'Stap: Eerst een prop', waarom: 'Daar staat hoe bloedplaatjes op een beschadigde wand reageren.' }]
  },

  'b-voorkeur': {
    snap: `<p>Vergelijk het met een snelweg langs een dorp. Zijn de afslagen dicht, dan rijdt al het verkeer rechtdoor.</p>
<ul><li>Afslagen open: bloed gaat door de haarvaten. De cellen krijgen O₂ en glucose.</li>
<li>Afslagen dicht: bloed gaat door het voorkeurskanaal. Er is weinig uitwisseling.</li></ul>`,
    meer: `<p>In je huid regelt dit ook je temperatuur. Heb je het koud, dan gaat er weinig bloed door de haarvaten vlak onder je huid. Je wordt bleek en verliest minder warmte.</p>
<p>Niet elk orgaan heeft zulke duidelijke voorkeurskanalen. Ze zijn vooral bekend van het darmvlies.</p>`
  },
  's-begin': {
    snap: `<p>Bloed en tromboplastine zijn normaal van elkaar gescheiden. De vaatwand zit ertussen.</p>
<ol><li>De wand gaat kapot. Bloed komt bij de weefselcellen.</li>
<li>Tromboplastine op die cellen zet de eerste stollingsfactor aan.</li>
<li>Bloedplaatjes plakken vast en leveren plaatjesfactor. Op hun membraan gaat de rest van de stappen veel sneller.</li></ol>
<p>Zo begint de stolling alleen op de plek van de wond.</p>`,
    meer: `<p>Tromboplastine heet in nieuwere boeken <b>weefselfactor</b> (<i>tissue factor</i>). Plaatjesfactor is geen eiwit, maar een vetachtig oppervlak op het membraan van actieve bloedplaatjes. Daar hechten de stollingsfactoren aan vast, met Ca²⁺ ertussen.</p>
<p>In een ziekenhuis meet men hoe snel plasma stolt na toevoegen van tromboplastine. Zo ziet een arts of een stollingsremmer goed is ingesteld.</p>`
  },
  'o-aneurysma': {
    snap: `<p>Denk aan een fietsband met een zwakke plek. De binnenband perst zich daar naar buiten en vormt een bult.</p>
<ol><li>Een deel van de elastische laag is verzwakt.</li>
<li>De bloeddruk rekt die plek steeds verder op.</li>
<li>Een wijder vat heeft een dunnere wand. Die rekt nog makkelijker uit.</li></ol>
<p>Het proces versterkt dus zichzelf.</p>`,
    meer: `<p>De spanning in de wand hangt af van de druk <b>en</b> van de straal. Bij dezelfde bloeddruk staat een wijd vat dus onder meer spanning dan een smal vat. Daarom groeit een groot aneurysma sneller.</p>
<p>Een chirurg kan een buisje van kunststof in het vat plaatsen. Het bloed stroomt dan door het buisje en duwt niet meer op de zwakke wand.</p>`
  },
  'o-aneurysma-foto': { geen: 'Foto bij de stap ervoor; daar staan de hulpteksten.' },

  vervolg: [
    { naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar zie je waar de bloeddruk vandaan komt en hoe je lichaam die regelt.' },
    { naar: '../nieren/index.html', tekst: 'Nieren', waarom: 'Daar werken dezelfde twee krachten in een haarvat dat is gebouwd om te filteren.' },
    { naar: '../afweer/index.html', tekst: 'Afweer', waarom: 'Daar ga je verder met wat er in een lymfeknoop gebeurt.' }
  ]
};
