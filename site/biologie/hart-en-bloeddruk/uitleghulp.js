/* Hart en bloeddruk — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { klepAnimatie } from '../klepregel.js';
import { manchetAnimatie } from '../manchetdruk.js';

/* Animatie bij Diastole: twee drukmeters aan weerszijden van één klep (zie ../klepregel.js). Eigen getallen, niet die van het lab. */
klepAnimatie('klepregel');
/* Animatie bij Kloppen: de manchetdruk zakt door de drukgolf heen (zie ../manchetdruk.js). Eigen getallen, niet die van het lab. */
manchetAnimatie('manchetdruk');

export const HULP = {
  /* ---------- De hartslag ---------- */
  's-pompen': {
    snap: `<p>De twee helften staan <b>achter elkaar</b> in één rondje: rechterhelft → longen → linkerhelft → lichaam → rechterhelft.</p>
<p>Daarom moeten ze evenveel pompen. Stel dat rechts per slag iets meer wegpompt dan links. Dan komt er in de longen steeds meer bloed bij dan er weggaat. Het bloed hoopt zich daar op.</p>
<p>Het <b>volume</b> is dus gelijk, maar de <b>druk</b> niet.</p>
<ul><li>De longen liggen dichtbij en geven weinig weerstand. Weinig druk is genoeg.</li>
<li>De linkerkamer moet het bloed door het hele lichaam persen, van je hoofd tot je tenen. Dat vraagt veel meer druk, en dus een dikkere spierwand.</li></ul>`,
    meer: `<p>Wat er gebeurt als één helft te zwak pompt, volgt uit het rondje.</p>
<ul><li>Pompt de <b>linker</b>helft te zwak, dan stuwt het bloed op in de longen. Er komt vocht in de longblaasjes. De patiënt is kortademig, vooral als hij ligt.</li>
<li>Pompt de <b>rechter</b>helft te zwak, dan stuwt het bloed op in de aders van het lichaam. Er komt vocht in de enkels en benen.</li></ul>
<p>Een arts kan zo aan de klachten al zien welke helft het meest is aangedaan.</p>`
  },
  's-diastole': {
    snap: `<p>Voor alle kleppen in het hart geldt één regel. Onthoud die, dan kun je elke fase afleiden.</p>
<p class="uh-som">Een klep gaat open als de druk ervóór hoger is dan de druk erachter. Anders is hij dicht.</p>
<p>Er is geen spier die een klep opentrekt. Het bloed doet het. Kijk naar de twee drukmeters: de klep klapt om zodra de wijzers elkaar passeren. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="klepregel"></div>
<p>Pas de regel toe op de diastole. De kamers zijn ontspannen, dus de druk in de kamers is heel laag.</p>
<ul><li>Druk in de boezem is hoger dan in de kamer: de <b>hartkleppen</b> staan open.</li>
<li>Druk in de slagader is hoger dan in de kamer: de <b>slagaderkleppen</b> zijn dicht.</li></ul>
<p>In deze fase stroomt het grootste deel van het bloed al vanzelf de kamers in.</p>`
  },
  's-boezems': {
    snap: `<p>De kamers zijn op dit moment al voor ongeveer driekwart gevuld. Dat ging vanzelf, tijdens de diastole. De boezems persen er alleen het laatste deel bij.</p>
<p>De boezems hebben daarom maar een dunne spierwand. Hun werk is licht.</p>
<p>De kleppen staan nog net zo als in de diastole: hartkleppen open, slagaderkleppen dicht.</p>
<p>Dit verklaart iets wat je later tegenkomt. Iemand bij wie de boezems niet goed samentrekken, kan daar toch mee leven. De kamers raken ook zonder hulp van de boezems grotendeels gevuld.</p>`
  },
  's-kamers': {
    snap: `<p>Volg de druk in de kamer en pas steeds de klepregel toe.</p>
<ol><li>De kamerspier trekt samen. De druk in de kamer stijgt.</li>
<li>De druk in de kamer wordt hoger dan in de boezem. De hartkleppen slaan dicht: <b>harttoon 1</b>.</li>
<li>Even zijn alle kleppen dicht. Er kan geen bloed weg, dus de druk loopt snel op.</li>
<li>De druk in de kamer wordt hoger dan in de slagader. De slagaderkleppen gaan open en het bloed stroomt eruit.</li></ol>
<p>Een harttoon is het geluid van kleppen die dichtslaan. Het is niet het geluid van de spier.</p>`,
    meer: `<p>De druk in de kamer is tijdens de systole veel hoger dan in de boezem. Waarom klappen de hartkleppen dan niet door naar de boezem?</p>
<p>Aan de randen van de hartkleppen zitten dunne <b>peesdraden</b>. Die zitten vast aan spiertjes in de wand van de kamer. Trekt de kamer samen, dan trekken die spiertjes mee. De draden houden de klep op zijn plaats, zoals de touwen van een parachute.</p>
<p>Sluit een klep niet goed, dan lekt er bloed terug. Een arts hoort dat als een ruis tussen de harttonen.</p>`,
    voorkennis: [{ stap: 's-diastole', tekst: 'Stap: Diastole', waarom: 'Daar staat de regel waarmee je bepaalt of een klep open of dicht is.' }]
  },
  's-rust': {
    snap: `<p>Ga verder waar de vorige stap ophield. De slagaderkleppen zijn open en de kamer perst bloed weg.</p>
<ol><li>De kamerspier ontspant. De druk in de kamer daalt.</li>
<li>De druk in de kamer wordt lager dan in de slagader. Het bloed wil terugstromen en duwt de slagaderkleppen dicht: <b>harttoon 2</b>.</li>
<li>Weer zijn even alle kleppen dicht. De druk in de kamer zakt snel.</li>
<li>De druk in de kamer wordt lager dan in de boezem. De hartkleppen gaan open en de kamer vult zich opnieuw.</li></ol>
<p>In één hartslag zijn er dus twee korte momenten waarop alle kleppen dicht zijn: vlak na harttoon 1 en vlak na harttoon 2.</p>`,
    voorkennis: [{ stap: 's-kamers', tekst: 'Stap: De kamers persen', waarom: 'Daar staat de eerste helft van deze reeks, met harttoon 1.' }]
  },
  's-krans': {
    snap: `<p>Het hart zit vol bloed. Toch kan de hartspier daar zijn zuurstof niet uit halen: de wand is veel te dik. De spier heeft eigen bloedvaten nodig.</p>
<p>De kransslagaders takken af van de aorta, vlak boven de slagaderkleppen. Ze liggen als een krans om het hart en vertakken tot in de spier.</p>
<p>De hartspier werkt je hele leven zonder pauze en gebruikt veel zuurstof. Raakt een kransslagader verstopt, dan krijgt het stuk spier erachter niets meer. Die cellen sterven binnen korte tijd.</p>
<p>Hartspiercellen delen bijna niet. Er komt een litteken, en dat pompt niet mee.</p>`,
    meer: `<p>Een kransslagader raakt meestal niet in één keer verstopt. In de wand hoopt zich jarenlang vet en kalk op. Het vat wordt nauwer. Scheurt zo'n plek open, dan vormt zich er een bloedstolsel op. Dat sluit het vat plotseling af.</p>
<p>Bij een hartinfarct maakt een arts het vat zo snel mogelijk weer open. Via een slagader in de pols of lies schuift hij een ballonnetje naar de vernauwing en blaast het op. Een buisje van gaas, een stent, houdt het vat daarna open.</p>`
  },

  /* ---------- De drukgrafiek ---------- */
  'd-kruispunten': {
    snap: `<p>In de grafiek staan drie druklijnen. Een klep schakelt precies op het moment dat twee lijnen elkaar kruisen. Dat volgt uit de klepregel.</p>
<ul><li>De lijn van de kamer kruist die van de <b>boezem</b>: de <b>hartkleppen</b> schakelen.</li>
<li>De lijn van de kamer kruist die van de <b>slagader</b>: de <b>slagaderkleppen</b> schakelen.</li></ul>
<p>Kijk daarna of de kamerlijn stijgt of daalt.</p>
<ul><li>Stijgt hij voorbij de boezemlijn, dan sluiten de hartkleppen. Stijgt hij voorbij de slagaderlijn, dan openen de slagaderkleppen.</li>
<li>Bij het dalen gaat het omgekeerd, in de omgekeerde volgorde.</li></ul>`,
    voorkennis: [{ stap: 's-diastole', tekst: 'Stap: Diastole', waarom: 'Daar staat de klepregel die je hier in de grafiek toepast.' }]
  },
  'd-volume': {
    snap: `<p>Het slagvolume is een <b>verschil</b>. Lees twee punten af op de volumelijn.</p>
<ul><li>Het hoogste punt: de kamer is op zijn volst, vlak voor het persen.</li>
<li>Het laagste punt: de kamer is op zijn leegst, vlak na het persen.</li></ul>
<p class="uh-som">bijvoorbeeld: 120 mL − 45 mL = 75 mL per slag</p>
<p>Controleer jezelf met de kleppen. Het volume kan alleen dalen als de slagaderkleppen open zijn. Het kan alleen stijgen als de hartkleppen open zijn. Zijn alle kleppen dicht, dan loopt de volumelijn vlak.</p>`,
    meer: `<p>Artsen rekenen uit welk deel van het bloed in de kamer per slag wordt weggepompt.</p>
<p class="uh-som">75 mL van de 120 mL = ongeveer 63%</p>
<p>Bij een gezond hart is dat ruim de helft. Is de hartspier verzwakt, bijvoorbeeld na een hartinfarct, dan is het minder. Met een echo kan een arts het volume van de kamer in beeld brengen en dit percentage bepalen.</p>
<p>Het bloed dat achterblijft, is een reserve. Bij inspanning trekt de kamer krachtiger samen en perst hij er een groter deel uit.</p>`
  },
  'd-aorta': {
    snap: `<p>Het hart pompt in stoten. Toch stroomt je bloed de hele tijd door. Hoe kan dat?</p>
<p>De wand van de aorta is elastisch, zoals een ballon.</p>
<ol><li>Tijdens de systole perst de kamer bloed de aorta in. De wand rekt uit en vangt een deel van het bloed op.</li>
<li>Tijdens de diastole pompt de kamer niet. De wand veert terug en duwt het opgevangen bloed verder.</li></ol>
<p>De slagaderkleppen zijn dan dicht. Het bloed kan dus alleen vooruit.</p>
<p>Daarom zakt de druk in de kamer in de grafiek bijna naar nul, maar die in de slagader niet.</p>`,
    meer: `<p>Bij het ouder worden wordt de wand van de aorta stijver. Hij rekt minder uit en vangt minder bloed op.</p>
<p>Dat heeft twee gevolgen. Tijdens de systole kan het bloed minder goed 'weg', dus de bovendruk stijgt. Tijdens de diastole veert de wand minder terug, dus de onderdruk blijft gelijk of daalt. Bij ouderen is daarom vaak vooral de bovendruk te hoog.</p>`
  },
  'd-rechts': {
    snap: `<p>De twee grafieken lijken op het eerste gezicht even hoog. Lees daarom altijd eerst de <b>as</b>.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>linkerkamer</th><th>rechterkamer</th></tr></thead><tbody>
<tr><td>hoogste druk</td><td>ongeveer 16 kPa</td><td>ongeveer 4 kPa</td></tr>
<tr><td>volume per slag</td><td colspan="2">gelijk</td></tr></tbody></table></div>
<p>De kleppen schakelen in dezelfde volgorde en om dezelfde reden. Alleen de getallen zijn anders.</p>
<p>De lage druk rechts is geen zwakte. De haarvaten in de longen hebben een heel dunne wand, voor de gaswisseling. Bij een hoge druk zou er vocht in de longblaasjes worden geperst.</p>`
  },
  'd-kunstklep': { geen: 'Kijkopdracht bij een foto. De klep werkt volgens de regel uit de stappen ervoor: het drukverschil duwt hem open en dicht.' },

  /* ---------- De prikkel en het ecg ---------- */
  'p-cel': {
    snap: `<p>Een gewone spiercel of zenuwcel heeft een vaste rustpotentiaal. Hij wacht tot er een prikkel komt.</p>
<p>Een cel van de sinusknoop heeft geen vaste rust.</p>
<ol><li>Er lekt steeds een beetje Na⁺ naar binnen.</li>
<li>De binnenkant wordt langzaam minder negatief.</li>
<li>Bij de drempel ontstaat een actiepotentiaal.</li>
<li>De cel herstelt, en het lekken begint opnieuw.</li></ol>
<p>Vergelijk het met een kraan die druppelt in een bakje dat omkiept als het vol is. Dat gaat vanzelf, steeds opnieuw. Hoe sneller de kraan druppelt, hoe vaker het bakje kiept: hoe hoger de hartslag.</p>`,
    meer: `<p>Zenuwen laten het hart niet kloppen, maar ze veranderen wel het tempo. Ze regelen hoe snel de cellen van de sinusknoop lekken.</p>
<ul><li>Het orthosympatische zenuwstelsel maakt het lek groter. De drempel wordt eerder bereikt: de hartslag stijgt.</li>
<li>Het parasympatische zenuwstelsel maakt het lek kleiner: de hartslag daalt.</li></ul>
<p>Zonder zenuwen zou de sinusknoop ongeveer honderd keer per minuut vuren. In rust wordt hij dus voortdurend afgeremd.</p>`,
    voorkennis: [{ naar: '../zenuwcellen/index.html', tekst: 'Zenuwcellen en impulsen', waarom: 'Daar staat wat een rustpotentiaal, een drempel en een actiepotentiaal zijn.' }]
  },
  'p-sinus': {
    snap: `<p>Volg de prikkel.</p>
<ol><li>Hij ontstaat in de <b>sinusknoop</b>, boven in de rechterboezem.</li>
<li>Hij verspreidt zich over beide boezems. Die trekken samen.</li>
<li>Hij komt bij de <b>AV-knoop</b>, tussen boezems en kamers.</li></ol>
<p>Tussen de boezems en de kamers ligt een laag bindweefsel die geen prikkel doorlaat. De AV-knoop is de enige doorgang.</p>
<p>Waarom wacht de AV-knoop even? De boezems moeten eerst hun bloed in de kamers persen. Zouden de kamers tegelijk samentrekken, dan sloegen de hartkleppen dicht voordat de kamers vol waren.</p>`
  },
  'p-onderaf': {
    snap: `<p>Knijp een tube tandpasta leeg. Je begint onderaan en knijpt naar de opening toe.</p>
<p>De uitgangen van de kamers, de slagaders, zitten aan de <b>bovenkant</b>. De kamers moeten dus van onder naar boven samentrekken.</p>
<ol><li>De <b>bundel van His</b> loopt door het tussenschot naar de hartpunt. Hij geleidt de prikkel snel en prikkelt de spier onderweg niet.</li>
<li>In de hartpunt gaan de <b>purkinjevezels</b> de wand van de kamers in, omhoog.</li>
<li>De spiercellen onderin krijgen de prikkel het eerst.</li></ol>
<p>Zou de prikkel van boven naar beneden door de spier lopen, dan werd het bloed naar de punt geperst, weg van de uitgang.</p>`
  },
  'p-spiercel': {
    snap: `<p>In deze stap gebeuren twee dingen.</p>
<p><b>Doorgeven.</b> Hartspiercellen zijn met elkaar verbonden door kanaaltjes: <b>gap junctions</b>. Ionen stromen daardoor van de ene cel naar de volgende. Die cel bereikt dan ook de drempel. Zo gaat de prikkel razendsnel van cel naar cel. Het hele hart gedraagt zich als één grote cel.</p>
<p><b>Samentrekken.</b> De prikkel laat in elke cel Ca²⁺ vrijkomen. Daardoor kunnen de eiwitdraden aan elkaar haken en in elkaar schuiven. De cel wordt korter.</p>
<p>Een skeletspier werkt anders. Daar krijgt elke spiervezel zijn eigen signaal van een zenuw.</p>`,
    voorkennis: [{ naar: '../spieren/index.html', tekst: 'Spieren', waarom: 'Daar zie je van dichtbij hoe Ca²⁺ de eiwitdraden in elkaar laat schuiven.' }]
  },
  'p-ecg': {
    snap: `<p>Een ecg meet <b>elektrische</b> activiteit. Het meet geen druk en geen beweging. De spier trekt steeds vlak ná het elektrische signaal samen.</p>
<div class="tabelvak"><table><thead><tr><th>in het ecg</th><th>elektrisch</th><th>daarna</th></tr></thead><tbody>
<tr><td>P-top</td><td>prikkel over de boezems</td><td>boezems trekken samen</td></tr>
<tr><td>QRS-complex</td><td>prikkel over de kamers</td><td>kamers trekken samen</td></tr>
<tr><td>T-top</td><td>kamers herstellen</td><td>kamers ontspannen</td></tr></tbody></table></div>
<p>Het QRS-complex is veel groter dan de P-top. De kamers hebben veel meer spier dan de boezems, dus een sterker signaal.</p>
<p>Het vlakke stukje tussen P en QRS is de vertraging in de AV-knoop.</p>`,
    meer: `<p>Uit een ecg kun je de hartslag berekenen. Meet de tijd tussen twee toppen van opeenvolgende QRS-complexen. Kijk dan hoe vaak die tijd in een minuut past.</p>
<p class="uh-som">1,2 s tussen twee toppen: 60 : 1,2 = 50 slagen per minuut</p>
<p>Waar is het herstel van de boezems? Dat valt samen met het QRS-complex. Het signaal van de kamers is zoveel sterker dat je het herstel van de boezems niet ziet.</p>`
  },
  'p-ritmes': {
    snap: `<p>Kijk bij elk ritme welke toppen er nog zijn.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>boezemfibrilleren</th><th>kamerfibrilleren</th></tr></thead><tbody>
<tr><td>wat trilt</td><td>de boezems</td><td>de kamers</td></tr>
<tr><td>in het ecg</td><td>geen P-toppen, wel QRS-complexen</td><td>geen QRS-complexen, alleen golfjes</td></tr>
<tr><td>pompt het hart</td><td>ja, onregelmatig</td><td>nee</td></tr></tbody></table></div>
<p>Bij boezemfibrilleren geven de boezems de prikkel rommelig door aan de AV-knoop. De kamers trekken wel samen, maar onregelmatig. Ze vullen zich nog steeds grotendeels vanzelf.</p>
<p>Bij kamerfibrilleren trekken de spiercellen van de kamers door elkaar samen. Er wordt niets weggepompt. De hersenen krijgen geen zuurstof. Zonder hulp is dat binnen een paar minuten dodelijk.</p>`,
    meer: `<p>Een <b>AED</b> geeft bij kamerfibrilleren een sterke stroomstoot door het hart. Die stoot start het hart niet. Hij laat juist alle hartspiercellen tegelijk vuren. Daarna zijn ze allemaal even onprikkelbaar. De chaos is weg.</p>
<p>Nu kan de sinusknoop, die uit zichzelf prikkels maakt, het ritme weer overnemen.</p>
<p>Tot de AED er is, neemt hartmassage het pompen over. Door op de borstkas te drukken wordt het hart samengeperst en stroomt er bloed naar de hersenen.</p>`,
    voorkennis: [{ stap: 's-boezems', tekst: 'Stap: De boezems persen', waarom: 'Daar staat hoe klein de bijdrage van de boezems aan het vullen van de kamers is.' }]
  },
  'p-pacemaker': {
    snap: `<p>Een pacemaker neemt het werk van de sinusknoop over als dat nodig is.</p>
<ol><li>Het kastje meet via de draad of het hart zelf een prikkel maakt.</li>
<li>Blijft de prikkel te lang weg, dan geeft het kastje een kleine stroomstoot.</li>
<li>De hartspiercellen bij het uiteinde van de draad bereiken de drempel.</li>
<li>Via de gap junctions verspreidt de prikkel zich over de rest van de spier.</li></ol>
<p>Eén klein stroomstootje op één plek is dus genoeg. De hartspier geeft het zelf door.</p>`
  },

  /* ---------- Bloeddruk ---------- */
  'b-golf': {
    snap: `<p>Met 'bloeddruk' bedoelen we de druk in de <b>slagaders</b>, niet in het hart.</p>
<ul><li><b>Bovendruk:</b> de hoogste waarde. De kamer perst op dat moment bloed de slagaders in.</li>
<li><b>Onderdruk:</b> de laagste waarde, vlak voor de volgende slag.</li></ul>
<p>In de kamer zelf zakt de druk tijdens de diastole bijna naar nul. In de slagader gebeurt dat niet. De slagaderkleppen zijn dicht, en de elastische wand van de aorta blijft op het bloed drukken.</p>`,
    voorkennis: [{ stap: 'd-aorta', tekst: 'Stap: De aorta rekt mee', waarom: 'Daar staat waarom de druk in de slagaders tussen twee slagen hoog blijft.' }]
  },
  'b-manchet': { geen: 'Kijkopdracht bij een foto. Waarom de hoogte van de meetplek ertoe doet, staat bij het onderwerp De giraffe.' },
  'b-dicht': {
    snap: `<p>Knijp een tuinslang dicht. Zolang jij harder knijpt dan het water duwt, komt er niets door.</p>
<p>De manchet knijpt van buiten op de slagader. De bloeddruk duwt van binnen. De slagader is open als de bloeddruk hoger is dan de druk in de manchet.</p>
<p>Hier is de manchetdruk hoger dan de bovendruk. Zelfs op het hoogste punt van de golf wint de manchet. De slagader blijft de hele tijd dicht. Er stroomt niets, dus er is ook niets te horen.</p>`
  },
  'b-kloppen': {
    snap: `<p>De arts laat de manchet langzaam leeglopen en luistert. Er zijn drie situaties.</p>
<div class="tabelvak"><table><thead><tr><th>druk in de manchet</th><th>slagader</th><th>geluid</th></tr></thead><tbody>
<tr><td>hoger dan de bovendruk</td><td>steeds dicht</td><td>stil</td></tr>
<tr><td>tussen bovendruk en onderdruk</td><td>alleen open rond de top van de golf</td><td>kloppen</td></tr>
<tr><td>lager dan de onderdruk</td><td>steeds open</td><td>stil</td></tr></tbody></table></div>
<p>Het kloppen ontstaat doordat het bloed bij elke slag door een nauwe opening schiet en daarna weer wordt afgeknepen. Stroomt het bloed gewoon door, dan hoor je niets.</p>
<p>Kijk hoe de manchetdruk door de golf heen zakt. Waar de golf boven de lijn uitkomt, is de slagader open: dat stuk licht op. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="manchetdruk"></div>
<p>De arts leest de meter af op twee momenten: als het kloppen begint en als het ophoudt.</p>`,
    voorkennis: [{ stap: 'b-dicht', tekst: 'Stap: Dichtgedrukt', waarom: 'Daar staat wanneer de manchet de slagader dichtdrukt.' }]
  },
  'b-meter': {
    snap: `<p>Er zijn twee eenheden in gebruik. Artsen gebruiken <b>mmHg</b>, Binas en je examen gebruiken <b>kPa</b>.</p>
<p class="uh-som">1 kPa = 7,5 mmHg</p>
<ul><li>Van mmHg naar kPa: <b>delen</b> door 7,5. Bijvoorbeeld: 90 mmHg : 7,5 = 12 kPa.</li>
<li>Van kPa naar mmHg: <b>vermenigvuldigen</b> met 7,5. Bijvoorbeeld: 20 kPa × 7,5 = 150 mmHg.</li></ul>
<p>mmHg betekent millimeter kwik. Vroeger duwde de druk een kolom kwik omhoog in een glazen buis. De hoogte van die kolom was de uitslag.</p>`
  },
  'b-vaten': {
    snap: `<p>Houd twee dingen uit elkaar: de <b>druk</b> en de <b>snelheid</b>.</p>
<p><b>Druk.</b> Die daalt waar de weerstand groot is. De slagadertjes zijn nauw en hebben een spierwand. Ze werken als kranen. Daar gaat de meeste druk verloren.</p>
<p><b>Snelheid.</b> Een haarvat is nog veel nauwer. Toch stroomt het bloed er langzaam. Dat komt doordat er miljarden haarvaten naast elkaar liggen. Het gaat om de doorsnede van alle haarvaten <b>samen</b>, en die is veel groter dan die van de aorta.</p>
<p>Denk aan een rivier die uitwaaiert in een brede delta. Er komt evenveel water langs, maar het stroomt veel trager.</p>
<p>Dat trage stromen is nuttig: er is tijd om stoffen uit te wisselen.</p>`,
    meer: `<p>In de aorta stroomt het bloed met ongeveer 30 centimeter per seconde. In een haarvat is dat minder dan een millimeter per seconde.</p>
<p>In de aders is de druk bijna op. Het bloed moet vanuit je benen toch omhoog naar het hart. Twee dingen helpen.</p>
<ul><li>Aders hebben <b>kleppen</b>. Het bloed kan alleen richting het hart.</li>
<li>Beenspieren die samentrekken, knijpen de aders ertussen leeg: de spierpomp.</li></ul>`
  },

  /* ---------- Inspanning ---------- */
  'i-hmv': {
    snap: `<p>Schrijf de eenheden erbij, dan zie je wat je uitrekent.</p>
<p class="uh-som">slagen per minuut × mL per slag = mL per minuut</p>
<p>Een voorbeeld met andere getallen:</p>
<p class="uh-som">60 × 80 mL = 4800 mL = 4,8 L per minuut</p>
<p>Deel door 1000 om van mL naar L te gaan.</p>
<p>Een volwassene heeft ongeveer 5 liter bloed. In rust pompt het hart dus al je bloed in ongeveer één minuut rond.</p>`
  },
  'i-meer': {
    snap: `<p>Het hart heeft twee 'knoppen' om meer bloed rond te pompen: vaker slaan en meer per slag.</p>
<p class="uh-som">bij zware inspanning bijvoorbeeld: 150 × 120 mL = 18.000 mL = 18 L per minuut</p>
<p>Hoe wordt het slagvolume groter?</p>
<ul><li>Adrenaline laat de hartspier krachtiger samentrekken. De kamer perst een groter deel van zijn inhoud weg.</li>
<li>Werkende spieren knijpen de aders leeg. Er stroomt meer bloed terug naar het hart, dus de kamer vult zich beter.</li></ul>`,
    meer: `<p>Door duurtraining wordt de hartspier sterker en de kamer iets groter. Het slagvolume neemt toe.</p>
<p>In rust is het hartminuutvolume bij iedereen ongeveer gelijk. Een getraind hart haalt dat met minder slagen.</p>
<p class="uh-som">ongetraind: 75 × 64 mL = 4,8 L · getraind: 50 × 96 mL = 4,8 L</p>
<p>Daarom hebben duursporters een lage hartslag in rust. Bij inspanning is hun maximale hartslag niet hoger, maar per slag pompen ze veel meer.</p>`
  },
  'i-verdeeld': {
    snap: `<p>Je hebt maar ongeveer 5 liter bloed. Dat kan niet overal tegelijk in grote hoeveelheden zijn. Je lichaam moet kiezen.</p>
<p>Een <b>kringspiertje</b> is een ringetje spier om een slagadertje, vlak voor een net van haarvaten. Het werkt als een kraan.</p>
<ul><li>Spiertje ontspannen: kraan open, veel bloed door de haarvaten.</li>
<li>Spiertje samengetrokken: kraan bijna dicht, weinig bloed.</li></ul>
<p>Bij inspanning gaan de kranen in de werkende spieren open. In de darmen en nieren gaan ze verder dicht. De hersenen krijgen steeds ongeveer evenveel.</p>`
  },
  'i-kringspier': {
    snap: `<p>Kringspiertjes worden op twee manieren gestuurd.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>ter plekke</th><th>vanuit de hersenen</th></tr></thead><tbody>
<tr><td>signaal</td><td>stoffen uit het weefsel zelf, zoals CO₂</td><td>impulsen van zenuwen</td></tr>
<tr><td>effect</td><td>spiertje ontspant</td><td>spiertje trekt samen</td></tr>
<tr><td>waar bij inspanning</td><td>in de werkende spier</td><td>bij darm en nieren</td></tr></tbody></table></div>
<p>De sturing ter plekke is slim. Een spier die hard werkt, maakt veel CO₂. Dat CO₂ zet zelf de kraan open. Het weefsel regelt zo zijn eigen aanvoer, precies naar behoefte.</p>`
  },

  /* ---------- Voor en na de geboorte ---------- */
  'g-placenta': {
    snap: `<p>De longen van een ongeboren kind zijn gevuld met vocht. Ze nemen geen zuurstof op. De placenta doet het werk van de longen, de darm en de nieren.</p>
<p>In de placenta stroomt het bloed van de moeder vlak langs dat van het kind. Het mengt niet. Stoffen gaan door een dunne wand.</p>
<p>Let op de naam navelstreng<b>ader</b>. Een ader is een vat dat bloed <b>naar het hart toe</b> brengt. Dat zegt niets over de zuurstof. Dit vat komt van de placenta en bevat juist het zuurstofrijkste bloed van het kind.</p>
<p>Dat bloed mengt daarna met zuurstofarm bloed uit het lichaam. Het bloed van een ongeboren kind is dus nergens zo zuurstofrijk als bij jou.</p>`,
    voorkennis: [{ naar: '../ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar zie je hoe het hemoglobine van een ongeboren kind toch genoeg zuurstof bindt.' }]
  },
  'g-doorgangen': {
    snap: `<p>De longen doen nog niets en geven veel weerstand. Het bloed neemt daarom twee sluiproutes.</p>
<div class="tabelvak"><table><thead><tr><th>sluiproute</th><th>van</th><th>naar</th></tr></thead><tbody>
<tr><td>foramen ovale</td><td>rechterboezem</td><td>linkerboezem</td></tr>
<tr><td>ductus Botalli</td><td>longslagader</td><td>aorta</td></tr></tbody></table></div>
<p>Volg het bloed dat in de rechterboezem aankomt.</p>
<ul><li>Een deel gaat door het foramen ovale meteen naar links.</li>
<li>De rest gaat naar de rechterkamer en de longslagader in. Het meeste daarvan gaat via de ductus Botalli door naar de aorta.</li></ul>
<p>Er gaat maar een klein beetje bloed door de longen zelf. Dat is genoeg om ze te laten groeien.</p>`
  },
  'g-adem': {
    snap: `<p>Bloed kiest de weg met de minste weerstand.</p>
<p><b>Voor de geboorte:</b> de longen zitten vol vocht en de vaatjes zijn samengeknepen. De weerstand is hoog. De sluiproutes zijn makkelijker.</p>
<p><b>Bij de eerste ademteug:</b></p>
<ol><li>Er komt lucht in de longblaasjes. Ze ontplooien zich.</li>
<li>Zuurstof laat de spiertjes in de wand van de longvaatjes ontspannen. De vaatjes worden wijder.</li>
<li>De weerstand in de longen daalt sterk.</li></ol>
<p>Nu is de weg door de longen juist de makkelijkste. Het bloed uit de rechterkamer stroomt de longen in.</p>`
  },
  'g-klepje': {
    snap: `<p>Het foramen ovale is een gat met een flapje aan de <b>linker</b>kant. Het werkt als een deur die maar één kant op open kan. Ook hier geldt de klepregel: het drukverschil bepaalt of hij open of dicht is.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>druk</th><th>flapje</th></tr></thead><tbody>
<tr><td>voor de geboorte</td><td>rechts hoger dan links</td><td>wordt opengeduwd</td></tr>
<tr><td>na de eerste ademhaling</td><td>links hoger dan rechts</td><td>wordt dichtgedrukt</td></tr></tbody></table></div>
<p>Waarom wordt de druk links hoger? Er komt nu veel meer bloed uit de longen terug in de linkerboezem.</p>
<p>In de maanden daarna groeit het flapje vast aan de wand.</p>`,
    meer: `<p>Bij ongeveer een kwart van de mensen groeit het flapje niet helemaal vast. Het blijft wel dicht, doordat de druk links hoger is. De meeste mensen merken er hun hele leven niets van.</p>
<p>Alleen als de druk rechts even hoger wordt, bijvoorbeeld bij hard persen, kan er een beetje bloed van rechts naar links gaan zonder langs de longen te komen.</p>`,
    voorkennis: [{ stap: 's-diastole', tekst: 'Stap: Diastole', waarom: 'Daar staat de regel voor kleppen: het drukverschil duwt ze open of dicht.' }]
  },
  'g-ductus': {
    snap: `<p>De ductus Botalli is geen klep, maar een kort vaatje met een spierwand. Hij sluit op een andere manier dan het foramen ovale.</p>
<ol><li>Het kind ademt. Het bloed bevat meer zuurstof dan voor de geboorte.</li>
<li>De gladde spiercellen in de wand van de ductus reageren op die zuurstof. Ze trekken samen.</li>
<li>Het vaatje wordt dichtgeknepen.</li>
<li>In de weken daarna groeit het dicht tot een streng bindweefsel.</li></ol>
<p>Nu zijn beide sluiproutes dicht. Al het bloed uit de rechterkamer moet door de longen.</p>`,
    meer: `<p>Soms blijft de ductus Botalli open, vooral bij kinderen die te vroeg geboren zijn.</p>
<p>Na de geboorte is de druk in de aorta hoger dan in de longslagader. Het bloed stroomt dan door de open ductus de <b>andere</b> kant op: van de aorta naar de longslagader. Een deel van het zuurstofrijke bloed gaat zo voor de tweede keer door de longen. Het hart moet harder werken.</p>
<p>Vaak sluit de ductus alsnog met een medicijn. Anders sluit een arts hem met een kleine ingreep.</p>`
  },
  'g-na': {
    snap: `<p>Zet voor en na naast elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>voor de geboorte</th><th>na de geboorte</th></tr></thead><tbody>
<tr><td>zuurstof komt van</td><td>de placenta</td><td>de longen</td></tr>
<tr><td>bloed door de longen</td><td>heel weinig</td><td>alles</td></tr>
<tr><td>foramen ovale</td><td>open</td><td>dicht</td></tr>
<tr><td>ductus Botalli</td><td>open</td><td>dicht</td></tr></tbody></table></div>
<p>Na de geboorte is er een <b>dubbele bloedsomloop</b>: het bloed gaat bij elk rondje twee keer door het hart. Eerst via rechts naar de longen, dan via links naar het lichaam.</p>`
  },

  /* ---------- De giraffe ---------- */
  'h-omhoog': {
    snap: `<p>Duik je in een zwembad, dan voel je de druk op je oren toenemen. Hoe dieper, hoe meer water er boven je staat. Voor bloed in een bloedvat geldt hetzelfde.</p>
<ul><li>Meet je <b>boven</b> het hart, dan is de druk lager dan bij het hart.</li>
<li>Meet je <b>onder</b> het hart, dan is de druk hoger.</li></ul>
<p>Een voorbeeld onder het hart. De voeten van iemand die staat, liggen ongeveer 1,2 meter lager dan het hart.</p>
<p class="uh-som">1,2 × 10 = 12 kPa extra druk in de voeten</p>
<p>Daarom krijg je dikke voeten als je lang stilstaat: de hoge druk perst vocht uit de haarvaten. En daarom meet een arts de bloeddruk op de hoogte van het hart.</p>`
  },
  'h-giraf': {
    snap: `<p>Redeneer terug vanaf de hersenen.</p>
<ol><li>De hersenen hebben een bepaalde druk nodig, bij elk zoogdier ongeveer dezelfde.</li>
<li>Onderweg omhoog gaat druk verloren. Hoe groter het hoogteverschil, hoe meer.</li>
<li>Het hart moet dus leveren: de druk die de hersenen nodig hebben <b>plus</b> het verlies onderweg.</li></ol>
<p>Een voorbeeld met een verzonnen dier. De hersenen liggen 1,5 meter boven het hart. Het verlies is 1,5 × 10 = 15 kPa. Zijn er in de hersenen 10 kPa nodig, dan moet het hart 25 kPa leveren.</p>
<p>Bij een mens is het hoogteverschil klein. Het hart hoeft daarom veel minder druk te maken.</p>`,
    meer: `<p>Zo'n hoge bloeddruk vraagt om aanpassingen.</p>
<ul><li>De wand van de linkerkamer is heel dik.</li>
<li>De slagaders hebben dikke, stevige wanden.</li>
<li>Onder in de poten is de druk het hoogst: de druk van het hart plus twee meter bloed erboven. De huid zit daar heel strak om de poot. Dat werkt als een steunkous en voorkomt dat er vocht uit de haarvaten wordt geperst.</li></ul>`,
    voorkennis: [{ stap: 'h-omhoog', tekst: 'Stap: Omhoog kost druk', waarom: 'Daar staat hoeveel druk er per meter hoogte bijkomt of afgaat.' }]
  },
  'h-drinken': {
    snap: `<p>Nu is alles omgekeerd. De kop ligt een paar meter <b>onder</b> het hart.</p>
<p>De druk in de kop is nu: de druk van het hart <b>plus</b> de druk van de kolom bloed erboven. En het hart van een giraffe maakt al een heel hoge druk.</p>
<p>Zonder bescherming zouden de dunne vaatjes in de hersenen kunnen knappen. Daarom past het lichaam zich aan zodra de kop zakt: het hart gaat langzamer slaan en de vaten naar de hersenen worden nauwer.</p>
<p>Komt de giraffe weer omhoog, dan valt die extra druk in één keer weg. Mensen kennen dat in het klein: sta je snel op, dan word je soms even duizelig.</p>`,
    voorkennis: [{ stap: 'h-omhoog', tekst: 'Stap: Omhoog kost druk', waarom: 'Daar staat waarom de druk onder het hart hoger is dan bij het hart.' }]
  },
  'h-okapi': { geen: 'Kijkopdracht bij een foto. De redenering staat in de stappen ervoor.' },

  vervolg: [
    { naar: '../haarvaten/index.html', tekst: 'Haarvaten, lymfe en stolling', waarom: 'Daar zie je wat er met het bloed gebeurt als het in de haarvaten is aangekomen.' },
    { naar: '../ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar ga je verder met het zuurstof dat het bloed in de longen opneemt.' }
  ]
};
