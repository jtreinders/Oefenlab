/* Periodiek systeem: ontstaan en grenzen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit ONDERDELEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js.
   De voorbeelden gebruiken met opzet andere elementen en getallen dan de oefenvragen. */
import '../../gedeeld/uitleghulp.js';
import { stapelAnimatie } from './stapelen.js';
import { parenAnimatie } from './paren.js';
import { halveerAnimatie } from './halveren.js';
import { optelAnimatie } from './optellen.js';

/* Animaties (issue #2266). Halveren gebruikt de halveringstijd uit de hulptekst eronder. */
stapelAnimatie('stapelen');
parenAnimatie('buren-en-paren');
halveerAnimatie('halveren');
optelAnimatie('optellen-kernkaart');

export const HULP = {
  /* ---------- 1. Ordenen als Mendelejev ---------- */
  'me-volgorde': {
    snap: `<p>Stel je voor dat je 63 kaartjes hebt, één per element. Op elk kaartje staat wat scheikundigen in 1869 wisten: hoe het element eruitziet, waarmee het reageert en hoe zwaar zijn atomen zijn.</p>
<p>Waarom sorteerde Mendelejev op massa? Omdat dat het enige <b>getal</b> was dat elk element had. Van protonen en elektronen wist nog niemand iets. Die zijn pas tientallen jaren later ontdekt.</p>
<p>De massa van één atoom kon men ook niet wegen. Men wist wel hoeveel keer zo zwaar een atoom was als een waterstofatoom. Zuurstof ongeveer 16 keer, zwavel ongeveer 32 keer. Die verhouding is de <b>atoommassa</b>.</p>
<p>Een rij van licht naar zwaar is dus het simpelste wat je met de kaartjes kunt doen. Het bijzondere komt in de volgende stap.</p>`,
    meer: `<p>Mendelejev was niet de eerste die een patroon zocht.</p>
<ul><li>In 1829 zag de Duitser Johann Döbereiner groepjes van drie elementen die op elkaar lijken, zoals calcium, strontium en barium. De massa van de middelste lag steeds midden tussen de andere twee.</li>
<li>In 1864 merkte de Engelsman John Newlands dat eigenschappen om de acht elementen terugkomen. Hij vergeleek het met het octaaf in de muziek. Hij werd erom uitgelachen.</li>
<li>De Duitser Lothar Meyer maakte rond dezelfde tijd als Mendelejev een tabel die er sterk op leek.</li></ul>
<p>Dat Mendelejev de eer kreeg, komt door wat hij met zijn tabel <b>deed</b>: hij durfde plekken leeg te laten en te voorspellen wat daar hoorde.</p>`
  },
  'me-patroon': {
    snap: `<p>Denk aan een kalender. Schrijf je alle dagen van een maand achter elkaar op één lange rij, dan komt er om de zeven dagen een maandag voorbij. Knip je de rij in stukken van zeven en leg je die onder elkaar, dan staan alle maandagen in één kolom.</p>
<p>Dat deed Mendelejev met de elementen. In de lange rij kwam steeds na een vast aantal stappen een element terug dat op een eerder element leek. Door de rij op de goede plekken af te breken kwamen de elementen die op elkaar lijken onder elkaar.</p>
<div data-uh-anim="stapelen"></div>
<p><b>Periodiek</b> betekent: het komt met regelmaat terug. Daar komt de naam van het systeem vandaan.</p>
<p>De kolommen (groepen) zijn de "weekdagen": families met vergelijkbaar gedrag. Hoe verder je in een kolom omlaag gaat, hoe zwaarder het element.</p>`,
    meer: `<p>In de tabel van nu komt het patroon in de eerste rijen niet na zeven, maar na <b>acht</b> elementen terug. Wat is er veranderd?</p>
<p>In 1869 ontbrak een hele familie: de edelgassen. Die reageren bijna nergens mee. Daardoor zaten ze in geen enkel mineraal en had niemand ze opgemerkt.</p>
<p>In 1894 vonden Lord Rayleigh en William Ramsay argon in gewone lucht. Kort daarna volgden helium, neon, krypton en xenon.</p>
<p>Er was geen plek voor in de tabel. De oplossing was eenvoudig: er kwam een hele kolom bij. De rest van het systeem hoefde niet te veranderen. Dat een heel nieuwe familie er zo in paste, maakte het vertrouwen in het systeem alleen maar groter.</p>`,
    voorkennis: [{ stap: 'me-volgorde', tekst: 'Een volgorde zoeken', waarom: 'Daar staat hoe de rij van licht naar zwaar is gemaakt.' }]
  },
  'me-lege-vakjes': {
    snap: `<p>Mendelejev had twee regels. Meestal gaven ze hetzelfde antwoord, maar soms botsten ze.</p>
<ol><li>Zet de elementen op volgorde van massa.</li>
<li>Zet elementen die op elkaar lijken onder elkaar.</li></ol>
<p>Bij arseen botsten ze. Volgens regel 1 kwam arseen direct na zink. Dan kwam het in een kolom terecht waar het niet in past.</p>
<p>Mendelejev koos voor regel 2. Hij vond de eigenschappen belangrijker dan een rij zonder gaten. Arseen ging naar de kolom waar het hoort. De vakjes die daardoor overbleven, liet hij open.</p>
<p>Vergelijk het met een legpuzzel waarvan stukjes ontbreken. Je legt de stukjes die je hebt op de goede plek. Aan de gaten zie je hoeveel stukjes er nog zoek zijn, en ook welke vorm ze moeten hebben.</p>`,
    meer: `<p>Mendelejev gaf de ontbrekende elementen een voorlopige naam. Hij zette <b>eka</b> voor de naam van het element erboven. Eka is Sanskriet voor "één": één plek verder.</p>
<p>Hij beschreef er drie heel precies. Alle drie zijn binnen vijftien jaar gevonden:</p>
<div class="tabelvak"><table><thead><tr><th>Voorspeld als</th><th>Gevonden als</th><th>Jaar</th></tr></thead><tbody>
<tr><td>eka-aluminium</td><td>gallium</td><td>1875</td></tr>
<tr><td>eka-boor</td><td>scandium</td><td>1879</td></tr>
<tr><td>eka-silicium</td><td>germanium</td><td>1886</td></tr></tbody></table></div>
<p>De drie ontdekkers vernoemden hun element naar hun eigen land of streek: Frankrijk (Gallia), Scandinavië en Duitsland (Germania).</p>`
  },
  'me-voorspelling': {
    snap: `<p>Hoe voorspel je iets over een element dat niemand ooit heeft gezien? Door naar de buren te kijken.</p>
<p>In het systeem veranderen eigenschappen geleidelijk. Van boven naar beneden in een kolom worden atomen zwaarder. Van links naar rechts in een rij ook. Een onbekend element moet dus ergens tussen zijn buren in zitten.</p>
<p>Voor eka-aluminium keek Mendelejev naar het element erboven, het element eronder en de elementen links en rechts. Van die buren nam hij het midden.</p>
<p>Het spannende deel is de dichtheid. De eerste meting aan gallium klopte niet met de voorspelling. Mendelejev had het metaal nooit in handen gehad. Toch schreef hij aan de ontdekker dat de meting fout moest zijn. Hij kreeg gelijk.</p>`,
    meer: `<p>Dit verhaal laat zien wat een goede theorie is. Een theorie die alleen beschrijft wat je al weet, is een handig overzicht. Een theorie die iets voorspelt dat ook mis had kunnen gaan, is veel sterker. Komt de voorspelling uit, dan is dat een echte test.</p>
<p>Daarbij hoort een eerlijke kanttekening. Niet alles wat Mendelejev voorspelde, kwam uit. Hij voorspelde ook elementen die lichter zouden zijn dan waterstof. Die bestaan niet. En bij een paar elementen hield hij vast aan een atoommassa die later fout bleek.</p>
<p>Een theorie hoeft dus niet in alles gelijk te hebben om waardevol te zijn. Wat telt is dat de kern standhoudt: eigenschappen komen periodiek terug.</p>`,
    voorkennis: [{ stap: 'me-lege-vakjes', tekst: 'Lege vakjes', waarom: 'Daar staat waarom er open plekken in de tabel kwamen.' }]
  },
  'me-germanium': {
    snap: `<p>Eén goede voorspelling kan toeval zijn. Bij germanium klopte een hele lijst. Mendelejev deed de voorspelling in 1871. Het element werd vijftien jaar later gevonden.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>Voorspeld</th><th>Gevonden</th></tr></thead><tbody>
<tr><td>kleur</td><td>grijs</td><td>grijswit</td></tr>
<tr><td>dichtheid</td><td>5,5</td><td>5,35</td></tr>
<tr><td>oxide</td><td>XO₂</td><td>GeO₂</td></tr>
<tr><td>kookpunt</td><td>&lt;&nbsp;100&nbsp;°C</td><td>86&nbsp;°C</td></tr></tbody></table></div>
<p>De dichtheid staat in g/cm³. Het kookpunt is dat van het chloride, een vloeistof.</p>
<p>Zoveel treffers bij één element kunnen geen geluk zijn. En het was al de derde keer dat een leeg vakje werd gevuld met een element dat paste.</p>
<p>Het verschil tussen "een handig lijstje" en "een ontdekking": een lijstje ordent wat je hebt. Een ontdekking zegt iets over de natuur zelf, ook over het deel dat je nog niet kent.</p>`,
    meer: `<p>Clemens Winkler vond germanium bij toeval. Hij onderzocht een nieuw zilvererts uit een mijn bij Freiberg, in Duitsland. Hij bepaalde hoeveel er van elk element in zat. De percentages kwamen samen maar op 93 uit. Er ontbrak 7%.</p>
<p>Na maanden werk lukte het hem om de ontbrekende stof af te zonderen. Het was een onbekend element.</p>
<p>Winkler dacht eerst dat het in een ander leeg vakje hoorde. Mendelejev zelf twijfelde ook. Pas toen de eigenschappen nauwkeurig waren gemeten, bleek het precies eka-silicium te zijn.</p>
<p>Germanium bleef lang een curiositeit zonder toepassing. In 1947 werd er de eerste transistor van gemaakt. Dat was het begin van de moderne elektronica.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Daar zie je waarom silicium en germanium zo bruikbaar zijn in elektronica.' }]
  },

  /* ---------- 2. Het atoomnummer ---------- */
  'an-massa': {
    snap: `<p>Dit is weer de botsing tussen de twee regels van Mendelejev: op massa ordenen, of op eigenschappen.</p>
<p>Volgens de massa hoort jood vóór telluur. Dan komt jood onder zwavel en seleen te staan, en telluur onder chloor en broom. Dat klopt van geen kant: jood is een halogeen, net als chloor en broom.</p>
<p>Mendelejev draaide de twee om. Hij dacht dat de massa van telluur verkeerd gemeten was. Dat was niet zo. De metingen waren goed.</p>
<p>Er was dus iets mis met het uitgangspunt. Blijkbaar is massa niet de eigenschap die de plek van een element bepaalt. Er moest iets anders zijn dat van element tot element steeds één stap oploopt. Wat dat was, wist in 1869 nog niemand.</p>`,
    meer: `<p>Telluur en jood zijn niet het enige paar dat "verkeerd om" staat. Argon (39,9 u) staat vóór kalium (39,1 u). Kobalt (58,9 u) staat vóór nikkel (58,7 u).</p>
<p>Hoe kan een element met minder protonen toch zwaarder zijn? Door de neutronen.</p>
<p>De atoommassa is een gemiddelde over alle isotopen van een element. Telluur heeft acht isotopen, en de zwaarste komen het meest voor. Jood heeft er maar één. Gemiddeld heeft een telluuratoom daardoor meer neutronen dan een joodatoom. Dat weegt zwaarder dan het ene proton verschil.</p>
<p>De massa loopt dus <b>meestal</b> op met het atoomnummer, maar niet altijd. Het atoomnummer loopt altijd op.</p>`,
    voorkennis: [{ stap: 'me-lege-vakjes', tekst: 'Lege vakjes', waarom: 'Daar koos Mendelejev ook voor de eigenschappen in plaats van de massa.' }]
  },
  'an-moseley': {
    snap: `<p>Tot 1913 was het nummer van een element alleen een rangnummer: de plek in de rij. Het was geen meting. Niemand kon controleren of er ergens een element was overgeslagen.</p>
<p>Moseley vond een manier om dat nummer te <b>meten</b>.</p>
<ol><li>Hij schoot snelle elektronen op een stukje metaal.</li>
<li>Het metaal zond röntgenstraling uit. Elk element geeft straling met een eigen, vaste frequentie.</li>
<li>Hij zette de elementen op een rij en keek naar die frequenties. Ze liepen op als de treden van een trap: van elk element naar het volgende even ver omhoog.</li></ol>
<p>Ontbrak er een trede, dan ontbrak er een element. Zo kon hij tellen hoeveel elementen er nog gevonden moesten worden. Giswerk was niet meer nodig.</p>`,
    meer: `<p>Moseley vond een eenvoudig verband: de wortel uit de frequentie van de röntgenstraling stijgt in gelijke stappen met het atoomnummer.</p>
<p>Daar zit een verklaring achter. Het elektron dat de straling uitzendt, valt naar een plek vlak bij de kern. Hoe meer lading de kern heeft, hoe harder hij trekt en hoe meer energie er vrijkomt. De straling meet dus de <b>lading van de kern</b>.</p>
<p>Zijn metingen losten ook de omgekeerde paren op. De röntgenstraling liet zien dat kobalt echt vóór nikkel hoort, ook al is het zwaarder.</p>
<p>Moseley deed dit werk toen hij midden twintig was. Twee jaar later sneuvelde hij als soldaat in de Eerste Wereldoorlog. Veel natuurkundigen denken dat hij anders de Nobelprijs had gekregen.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Daar zie je hoe een elektron straling uitzendt als het naar een lager niveau valt.' }]
  },
  'an-protonen': {
    snap: `<p>Het atoomnummer is het paspoort van een element. Het zegt welk element het is.</p>
<p>Een atoom heeft drie soorten deeltjes. Twee daarvan kunnen veranderen zonder dat het element verandert:</p>
<div class="tabelvak"><table><thead><tr><th>Wat verandert?</th><th>Wat krijg je?</th></tr></thead><tbody>
<tr><td>aantal elektronen</td><td>een ion van dit element</td></tr>
<tr><td>aantal neutronen</td><td>een isotoop van dit element</td></tr>
<tr><td>aantal protonen</td><td>een ander element</td></tr></tbody></table></div>
<p>Voorbeeld: een kern met 11 protonen is altijd natrium. Heeft hij 12 neutronen, dan heet hij natrium-23, want 11 + 12 = 23. Het getal achter de naam is het totaal van protonen en neutronen.</p>
<p>Komt er één proton bij, dan is het geen natrium meer, maar magnesium.</p>`,
    meer: `<p>Waarom bepalen juist de protonen het chemische gedrag? Reacties gaan toch over elektronen?</p>
<p>Dat klopt. Maar de protonen bepalen hoeveel elektronen er zijn. Een atoom is neutraal. Het heeft dus evenveel elektronen als protonen. En het aantal elektronen bepaalt hoe de schillen gevuld zijn, en daarmee hoe het atoom reageert.</p>
<p>Neutronen hebben geen lading. Ze trekken geen elektronen aan en stoten ze ook niet af. Voor het chemische gedrag doen ze er bijna niet toe.</p>
<p>Dit verklaart waarom de rij van Mendelejev bijna goed was. Een kern met meer protonen heeft meestal ook meer neutronen. De massa stijgt dus meestal mee met het aantal protonen. Massa was een goede, maar geen perfecte, vervanger voor het echte kenmerk.</p>`,
    voorkennis: [{ naar: '../deeltjeslab.html', tekst: 'Atomen en ionen', waarom: 'Daar oefen je met protonen, neutronen en elektronen in een atoom.' }]
  },
  'an-gat-43': {
    snap: `<p>Dankzij Moseley wist men zeker dat er tussen molybdeen en ruthenium een element ontbrak. De plek was bekend. Zelfs de eigenschappen waren te voorspellen. Toch vond niemand het.</p>
<p>Scheikundigen zochten jarenlang in ertsen. Dat is de gewone manier: je neemt gesteente en haalt er alle elementen uit. Element 43 zat er niet in.</p>
<p>Het is uiteindelijk niet gevonden, maar <b>gemaakt</b>. In een deeltjesversneller werden kernen van een buurelement beschoten. Daarbij veranderde een deel in element 43.</p>
<p>Dat de ene groep het niet kon herhalen en de andere wel, is hier belangrijk. In de wetenschap telt een ontdekking pas als anderen dezelfde proef kunnen doen en hetzelfde vinden.</p>`,
    meer: `<p>Het verhaal van 1925 is minder simpel dan "ze hadden het mis". Het Duitse team bestond uit Ida Tacke, Walter Noddack en Otto Berg. Ze meldden in dat jaar twee nieuwe elementen: 43 en 75. Element 75 bleek echt te zijn. Dat is rhenium, het laatste stabiele element dat is ontdekt.</p>
<p>Voor 43 was hun bewijs te zwak, en niemand kon het bevestigen.</p>
<p>Emilio Segrè kreeg zijn molybdeen bijna als afval. Hij had het laboratorium van Ernest Lawrence in Californië bezocht. Daar stond de eerste grote cyclotron. Onderdelen daarvan werden door de bundel radioactief. Segrè vroeg of hij zulke afgedankte onderdelen mocht hebben. Lawrence stuurde hem per post een stuk folie naar Italië.</p>`
  },
  'an-technetium': {
    snap: `<p>Waarom is technetium op aarde bijna niet te vinden, als het toch een gewoon vakje in het systeem heeft? Het antwoord zit in het woord <b>radioactief</b>.</p>
<p>Een radioactieve kern valt na verloop van tijd uit elkaar en wordt een ander element. Hoe snel dat gaat, zegt de halveringstijd: de tijd waarin de helft verdwijnt.</p>
<p>De langstlevende vorm van technetium heeft een halveringstijd van ongeveer vier miljoen jaar. Dat lijkt lang. Maar de aarde is 4,5 miljard jaar oud. Dat is meer dan duizend halveringstijden. Na elke halveringstijd is er nog maar de helft over. Na duizend keer halveren is er niets meer.</p>
<p>Technetium dat bij het ontstaan van de aarde aanwezig was, is dus allang verdwenen.</p>`,
    meer: `<p>Technetium is nu het meest gebruikte radioactieve element in ziekenhuizen. Per jaar gaat het om tientallen miljoenen onderzoeken.</p>
<p>Artsen spuiten een kleine hoeveelheid in. De stof gaat naar een orgaan, bijvoorbeeld de botten of het hart. Daar zendt ze gammastraling uit. Een camera buiten het lichaam maakt daar een beeld van. De gebruikte vorm vervalt snel: na een dag is bijna alles weg.</p>
<p>Technetium bestaat ook buiten de aarde. In 1952 zag de sterrenkundige Paul Merrill het in het licht van bepaalde sterren. Die sterren zijn miljarden jaren oud, terwijl technetium binnen een paar miljoen jaar vervalt. Het moest dus in die sterren zelf zijn gemaakt. Dat was het eerste directe bewijs dat sterren nieuwe elementen maken.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar oefen je met verval en halveringstijd.' }]
  },

  /* ---------- 8. Isotopen en atoommassa ---------- */
  'is-isotopen': {
    snap: `<p>Het woord isotoop betekent "zelfde plaats". Isotopen staan in <b>hetzelfde vakje</b> van het periodiek systeem. Het is hetzelfde element, in een lichtere of zwaardere uitvoering.</p>
<p>Voorbeeld: neon. Elk neonatoom heeft 10 protonen. Anders was het geen neon.</p>
<div class="tabelvak"><table><thead><tr><th>Isotoop</th><th>Protonen</th><th>Neutronen</th></tr></thead><tbody>
<tr><td>neon-20</td><td>10</td><td>10</td></tr>
<tr><td>neon-22</td><td>10</td><td>12</td></tr></tbody></table></div>
<p>Het getal achter de naam is het <b>massagetal</b>: protonen en neutronen bij elkaar opgeteld. Het aantal neutronen vind je dus door het aantal protonen van het massagetal af te trekken.</p>
<p>De twee isotopen hebben evenveel elektronen. Ze reageren daarom op dezelfde manier.</p>`,
    meer: `<p>"Bijna hetzelfde" is niet precies hetzelfde. Hoe lichter het element, hoe meer een extra neutron uitmaakt.</p>
<p>Bij waterstof is het verschil het grootst. Gewone waterstof heeft alleen een proton. De isotoop deuterium heeft er een neutron bij en is daardoor twee keer zo zwaar. Water dat van deuterium is gemaakt, heet <b>zwaar water</b>. Het kookt bij 101,4 °C. Een ijsblokje van zwaar water zinkt in gewoon water.</p>
<p>Isotopen zijn nuttig als merkteken. Een onderzoeker kan in een stof één atoom vervangen door een zwaardere isotoop en daarna volgen waar dat atoom in een reactie terechtkomt. Zo is bijvoorbeeld ontdekt dat de zuurstof die planten afgeven uit water komt, en niet uit koolstofdioxide.</p>`,
    voorkennis: [{ stap: 'an-protonen', tekst: 'Atoomnummer = aantal protonen', waarom: 'Daar staat dat alleen het aantal protonen bepaalt welk element het is.' }]
  },
  'is-gemiddelde': {
    snap: `<p>Een <b>gewogen gemiddelde</b> ken je van je rapport. Een toets die drie keer telt, weegt zwaarder dan een toets die één keer telt.</p>
<p>Bij atomen is het gewicht van een isotoop het deel dat ervan voorkomt. Een isotoop die vaak voorkomt, trekt het gemiddelde naar zich toe.</p>
<p>Voorbeeld: magnesium bestaat uit 79% magnesium-24, 10% magnesium-25 en 11% magnesium-26.</p>
<p class="uh-som">0,79 × 24 + 0,10 × 25 + 0,11 × 26 = 18,96 + 2,50 + 2,86 = 24,3 u</p>
<p>Schrijf de percentages eerst als kommagetal: 79% is 0,79. Samen moeten ze 1 zijn.</p>
<p>Controleer of je antwoord logisch is. Het gemiddelde ligt tussen de lichtste en de zwaarste isotoop, het dichtst bij de isotoop die het meest voorkomt.</p>
<p>Geen enkel magnesiumatoom weegt 24,3 u. Het is het gemiddelde van een grote groep.</p>`,
    meer: `<p>Je zou verwachten dat de atoommassa van een element een vast getal is. Dat is niet helemaal waar.</p>
<p>De verhouding tussen de isotopen is niet overal op aarde precies gelijk. Bij het verdampen van water gaan lichte moleculen iets gemakkelijker de lucht in dan zware. Regenwater bevat daardoor iets minder zware isotopen dan zeewater. Zulke kleine verschuivingen komen bij veel elementen voor.</p>
<p>Voor een aantal elementen, zoals waterstof, lithium en zwavel, geeft de internationale organisatie voor scheikunde daarom geen enkel getal meer, maar een <b>interval</b>: een laagste en een hoogste waarde.</p>
<p>Onderzoekers maken er gebruik van. Uit de verhouding van isotopen in een ijskern leiden ze af hoe warm het duizenden jaren geleden was. En ze kunnen nagaan uit welke streek een voedingsmiddel komt.</p>`,
    voorkennis: [{ stap: 'is-isotopen', tekst: 'Isotopen', waarom: 'Daar staat wat isotopen zijn en wat het massagetal betekent.' }]
  },
  'is-spectrometer': {
    snap: `<p>De percentages uit de vorige stap komen uit een meting. Het apparaat daarvoor is de massaspectrometer.</p>
<p>Zo lees je het beeld:</p>
<ul><li>Op de <b>horizontale as</b> staat de massa. Elke isotoop staat op zijn eigen plek.</li>
<li>De <b>hoogte</b> van een piek zegt hoe vaak die isotoop voorkomt.</li></ul>
<p>Twee pieken betekent dus: twee isotopen. Is de linker piek hoger dan de rechter, dan komt de lichte isotoop het meest voor. Het gewogen gemiddelde ligt dan dichter bij de linker piek.</p>
<p>Het apparaat weegt de atomen één voor één. Daarom zie je losse pieken bij hele getallen, en geen piek bij het gemiddelde.</p>`,
    meer: `<p>De massaspectrometer is ontwikkeld door de Engelse natuurkundige Francis Aston. In 1919 mat hij er neon mee.</p>
<p>Neon had een atoommassa van 20,2 u. Dat was een raadsel: waarom geen heel getal? Aston zag twee pieken, bij 20 en bij 22. Neon bleek een mengsel te zijn van twee soorten atomen. Het getal 20,2 was alleen het gemiddelde.</p>
<p>Daarna mat hij het ene element na het andere. In de jaren die volgden vond hij meer dan tweehonderd isotopen. Hij kreeg er in 1922 de Nobelprijs voor.</p>
<p>Zijn werk liet ook zien dat de massa van elke isotoop bijna een heel getal is. Dat was een sterke aanwijzing dat kernen zijn opgebouwd uit gelijke bouwstenen.</p>`,
    voorkennis: [{ naar: '../analyse/', tekst: 'Analysetechnieken', waarom: 'Daar zie je hoe een massaspectrometer werkt en hoe je een massaspectrum van een molecuul leest.' }]
  },
  'is-aantal': {
    snap: `<p>Kijk in het periodiek systeem naar de atoommassa's. Sommige zijn bijna een heel getal, andere niet. Nu weet je waarom.</p>
<ul><li><b>Eén isotoop.</b> Alle atomen zijn even zwaar. Er valt niets te middelen. De atoommassa is de massa van die ene isotoop: bijna een heel getal. Fluor: 19,00 u.</li>
<li><b>Meer isotopen.</b> De atoommassa is een gemiddelde van verschillende hele getallen. Daar komt meestal een kommagetal uit.</li></ul>
<p>Je kunt het dus omdraaien. Zie je een atoommassa die ver van een heel getal af ligt, dan weet je zeker dat het element meer dan één isotoop heeft, in flinke hoeveelheden.</p>
<p>Andersom mag je niet redeneren. Een bijna heel getal kan ook toeval zijn, of komen doordat één isotoop sterk overheerst.</p>`,
    meer: `<p>Waarom heeft juist tin zoveel stabiele isotopen? Tin heeft 50 protonen. Dat is een van de <b>magische getallen</b>: aantallen waarbij een kern extra stevig is. Een kern met 50 protonen blijft stabiel bij veel verschillende aantallen neutronen.</p>
<p>In het onderdeel over het eiland van stabiliteit komen die magische getallen terug.</p>
<p>Er is nog een regel. Kernen met een <b>even</b> aantal protonen hebben meestal meer stabiele isotopen dan kernen met een oneven aantal. Protonen vormen in de kern paren, en een paar is steviger dan een los deeltje. De elementen met maar één stabiele isotoop, zoals fluor (9), natrium (11) en goud (79), hebben bijna allemaal een oneven atoomnummer.</p>`,
    voorkennis: [{ stap: 'ei-schillen', tekst: 'Schillen in de kern', waarom: 'Daar staat wat magische getallen zijn.' }]
  },

  /* ---------- 3. De bouw van het systeem ---------- */
  'bw-perioden': {
    snap: `<p>Twee woorden om te onthouden:</p>
<ul><li>een <b>periode</b> is een rij, van links naar rechts. Er zijn er zeven.</li>
<li>een <b>groep</b> is een kolom, van boven naar beneden. Er zijn er achttien.</li></ul>
<p>De plek van een element is dus een adres met twee getallen, zoals bij zeeslag: de groep en de periode.</p>
<p>De groep zegt het meest over het gedrag. Elementen in één groep hebben hetzelfde aantal elektronen in de buitenste schil. Met die elektronen reageren ze. Daarom lijken ze op elkaar.</p>
<p>Een paar groepen hebben een eigen naam:</p>
<div class="tabelvak"><table><thead><tr><th>Groep</th><th>Naam</th></tr></thead><tbody>
<tr><td>1</td><td>alkalimetalen</td></tr>
<tr><td>2</td><td>aardalkalimetalen</td></tr>
<tr><td>17</td><td>halogenen</td></tr>
<tr><td>18</td><td>edelgassen</td></tr></tbody></table></div>`,
    meer: `<p>De periode heeft ook een betekenis. Het nummer van de periode is het aantal schillen dat in gebruik is.</p>
<p>Een element in periode 2 heeft elektronen in twee schillen. Een element in periode 5 in vijf schillen. Ga je in een groep één vakje omlaag, dan komt er dus een schil bij. De buitenste elektronen zijn dan met evenveel, maar ze zitten verder van de kern.</p>
<p>Daardoor lijken elementen in een groep op elkaar, zonder gelijk te zijn. De alkalimetalen reageren allemaal met water. Maar lithium bruist rustig, natrium sist en schiet over het water, en kalium vat vlam. Hoe verder omlaag, hoe losser het buitenste elektron zit en hoe heftiger de reactie.</p>`,
    voorkennis: [{ stap: 'me-patroon', tekst: 'Een patroon', waarom: 'Daar zie je hoe de groepen zijn ontstaan door de rij te stapelen.' }]
  },
  'bw-blokken': {
    snap: `<p>De getallen 2, 6, 10 en 14 zijn geen toeval. Ze komen uit één regel: in elk orbitaal passen twee elektronen. Een orbitaal is een gebied rond de kern waar een elektron kan zijn.</p>
<p>Er zijn verschillende soorten orbitalen. Van elke soort is er een vast aantal:</p>
<div class="tabelvak"><table><thead><tr><th>Soort</th><th>Orbitalen</th><th>Elektronen</th></tr></thead><tbody>
<tr><td>s</td><td>1</td><td>1 × 2 = 2</td></tr>
<tr><td>p</td><td>3</td><td>3 × 2 = 6</td></tr>
<tr><td>d</td><td>5</td><td>5 × 2 = 10</td></tr>
<tr><td>f</td><td>7</td><td>7 × 2 = 14</td></tr></tbody></table></div>
<p>Elk vakje in het systeem is één elektron erbij. Een blok is dus precies zo breed als het aantal elektronen dat in die soort orbitalen past.</p>
<p>De lengte van een periode is de som van de blokken die in die rij meedoen. Periode 2 heeft een s-blok en een p-blok: 2 + 6 = 8.</p>`,
    meer: `<p>Waarom zijn er twee perioden van 8 en twee van 18? Je zou verwachten dat elke periode langer is dan de vorige.</p>
<p>Het komt door de volgorde waarin de orbitalen gevuld worden. Elektronen kiezen steeds de plek met de laagste energie. Die volgorde loopt niet netjes schil voor schil.</p>
<p>De derde schil heeft s-, p- en d-orbitalen: plaats voor 18 elektronen. Maar de d-orbitalen van schil 3 hebben een hogere energie dan het s-orbitaal van schil 4. Dus wordt eerst 4s gevuld. Daarmee begint een nieuwe periode. Pas daarna komen de tien d-elektronen van schil 3.</p>
<p>Periode 3 heeft daardoor maar 8 elementen. Het d-blok verschijnt een rij later dan je zou denken. Bij het f-blok gebeurt hetzelfde, nog een rij later.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Bij Quantumgetallen en energieniveaus zie je waar de aantallen 1, 3, 5 en 7 orbitalen vandaan komen.' }]
  },
  'bw-seaborg': {
    snap: `<p>De plek van een element in het systeem is een voorspelling. Staat een element onder wolfraam, dan verwacht je dat het zich gedraagt als wolfraam.</p>
<p>Vóór 1944 stonden de zwaarste elementen in de hoofdtabel. De nieuwe elementen 93 en 94 kwamen dan onder rhenium en osmium terecht. Ze zouden daar dus op moeten lijken. Dat deden ze niet. Ze leken vooral op uraan en op elkaar.</p>
<p>Seaborg herkende dat patroon. Er was al een rij elementen die allemaal op elkaar lijken: de lanthaniden, die apart onder de tabel staan. Hij stelde voor dat de zware elementen een tweede rij van die soort vormen.</p>
<p>Met de nieuwe plek veranderde de voorspelling. Men ging met andere chemische methoden zoeken naar 95 en 96, en vond ze.</p>`,
    meer: `<p>Waarom lijken de elementen in zo'n onderste rij zo sterk op elkaar? Omdat het elektron dat er steeds bij komt, niet in de buitenste schil terechtkomt.</p>
<p>Bij de lanthaniden en de actiniden worden f-orbitalen gevuld. Die liggen diep in het atoom, twee schillen onder de buitenste. De buitenste elektronen, waarmee een atoom reageert, blijven van element tot element bijna gelijk. Van buitenaf gezien verandert er dus weinig.</p>
<p>Glenn Seaborg was betrokken bij de ontdekking van tien elementen, waaronder plutonium. Hij kreeg in 1951 de Nobelprijs voor scheikunde. Element 106 heet naar hem: seaborgium. Hij zei zelf dat hij een brief kon ontvangen die geadresseerd was in alleen symbolen van elementen.</p>`,
    voorkennis: [{ stap: 'bw-blokken', tekst: 'Blokken', waarom: 'Daar staat wat het f-blok is.' }]
  },
  'bw-schillen': {
    snap: `<p>In deze stap staan twee modellen van hetzelfde atoom. Geen van de twee is een foto.</p>
<ul><li>Het <b>schillenmodel</b> is een boekhouding. Het telt hoeveel elektronen er op elk energieniveau zitten. Handig om mee te rekenen.</li>
<li>De <b>wolk</b> laat zien waar een elektron waarschijnlijk is. Dat beeld ligt dichter bij wat natuurkundigen nu weten.</li></ul>
<p>Het aantal elektronen dat in een schil past is 2 × n², met n het nummer van de schil: 2, 8, 18, 32.</p>
<p>Let op: een schil hoeft niet vol te zijn voordat de volgende begint. Calcium heeft 20 elektronen, verdeeld als 2, 8, 8, 2. De derde schil heeft er 8, terwijl er 18 in passen. Toch zitten er al twee elektronen in de vierde.</p>
<p>Neem de verdeling daarom over uit Binas. Je kunt haar niet altijd zelf afleiden uit de getallen 2, 8, 18, 32.</p>`,
    meer: `<p>Het schillenmodel is van Niels Bohr, uit 1913. Hij liet elektronen in vaste banen om de kern draaien, als planeten om de zon. Dat verklaarde de kleuren van het licht dat waterstof uitzendt.</p>
<p>Voor atomen met meer elektronen klopte het niet. Rond 1926 kwam er een nieuwe theorie: de quantummechanica. Daarin heeft een elektron geen baan. Er is alleen een kans om het op een bepaalde plek aan te treffen.</p>
<p>De schillen zijn daarmee niet verdwenen. Ze zijn nu energieniveaus in plaats van banen. Binnen een schil zijn er de s-, p-, d- en f-orbitalen uit de vorige stappen, elk met een eigen vorm.</p>
<p>Scheikundigen gebruiken de twee beelden naast elkaar: schillen om snel te tellen, orbitalen om bindingen te begrijpen.</p>`,
    voorkennis: [{ naar: '../../hoger-onderwijs/orbitallab/', tekst: 'Orbitalen en elektronenconfiguratie', waarom: 'Daar zie je de vormen van de orbitalen en de volgorde waarin ze worden gevuld (niveau hoger onderwijs).' }]
  },

  /* ---------- 9. Trends in het systeem ---------- */
  'tr-straal': {
    snap: `<p>Er spelen twee dingen. Welke van de twee wint, hangt af van de richting waarin je door het systeem loopt.</p>
<div class="tabelvak"><table><thead><tr><th>Richting</th><th>Oorzaak</th><th>Atoom</th></tr></thead><tbody>
<tr><td>omlaag in een groep</td><td>een schil erbij</td><td>groter</td></tr>
<tr><td>naar rechts in een periode</td><td>een proton erbij, zelfde schil</td><td>kleiner</td></tr></tbody></table></div>
<p>Het tweede voelt vreemd: er komen deeltjes bij en het atoom krimpt. Bedenk dat de grootte van een atoom wordt bepaald door de buitenste elektronen. Die zitten in dezelfde schil als bij het element links ervan. Maar de kern is sterker geworden. Hij trekt de hele schil strakker naar zich toe.</p>
<p>Zie de kern als een magneet en de elektronen als spijkers op vaste afstand. Een sterkere magneet trekt dezelfde spijkers dichterbij.</p>`,
    meer: `<p>De grootte verandert sterk als een atoom een ion wordt.</p>
<p><b>Positieve ionen zijn kleiner dan het atoom.</b> Een natriumatoom heeft drie schillen, met in de buitenste één elektron. Staat het dat elektron af, dan is de derde schil leeg. Het ion heeft nog maar twee schillen. De straal wordt bijna gehalveerd.</p>
<p><b>Negatieve ionen zijn groter dan het atoom.</b> Een chlooratoom neemt een elektron op in zijn buitenste schil. De kern is niet sterker geworden, maar moet nu een elektron meer vasthouden. De elektronen stoten elkaar ook meer af. De schil zet uit.</p>
<p>In keukenzout zijn de chloride-ionen daardoor veel groter dan de natriumionen, terwijl het bij de losse atomen andersom is.</p>`,
    voorkennis: [{ stap: 'bw-perioden', tekst: 'Perioden en groepen', waarom: 'Daar staat dat er in een groep naar beneden steeds een schil bij komt.' }]
  },
  'tr-grafiek': {
    snap: `<p>De tabel en de grafiek tonen dezelfde gegevens. In de grafiek staan alle elementen op één lijn, op volgorde van atoomnummer.</p>
<p>Zo lees je een zaagtand:</p>
<ol><li><b>De top.</b> Een nieuwe periode begint. Er is een schil bij gekomen. Het atoom is ineens veel groter.</li>
<li><b>De helling omlaag.</b> Je loopt door de periode naar rechts. Elk element heeft een proton meer. De schil wordt steeds strakker aangetrokken.</li>
<li><b>Het dal.</b> Het einde van de periode.</li>
<li><b>De sprong omhoog.</b> De volgende periode begint.</li></ol>
<p>Elke zaagtand is dus één rij van het periodiek systeem. Tel de tanden en je telt de perioden.</p>
<p>Dat de grafiek zich herhaalt, is precies wat "periodiek" betekent. Mendelejev zag die herhaling in het gedrag van stoffen. Hier zie je haar in een getal.</p>`,
    meer: `<p>In de lange perioden is de zaagtand niet overal even steil. In het midden, bij de overgangsmetalen, loopt de lijn bijna vlak.</p>
<p>Dat komt doordat daar d-orbitalen worden gevuld. Die liggen onder de buitenste schil. Een elektron dat daar bij komt, schermt de buitenste elektronen af van het extra proton. De twee effecten heffen elkaar bijna op. Daarom zijn ijzer, kobalt, nikkel en koper bijna even groot.</p>
<p>Bij het f-blok gebeurt dat veertien keer achter elkaar, en daar is de afscherming minder goed. De atomen krimpen over de hele rij een flink stuk. Dat heet de <b>lanthanidencontractie</b>.</p>
<p>Het gevolg zie je in de rij daarna. Die elementen zijn niet groter dan de elementen recht boven hen, zoals je in een groep zou verwachten. Zirkonium en het element eronder zijn zo goed als even groot en daardoor chemisch bijna niet van elkaar te scheiden.</p>`,
    voorkennis: [{ stap: 'tr-straal', tekst: 'Atoomstraal', waarom: 'Daar staan de twee regels die de vorm van de zaagtand verklaren.' }]
  },
  'tr-ionisatie': {
    snap: `<p>De ionisatie-energie is de "prijs" van het buitenste elektron: de energie die je moet betalen om het los te maken. Wat overblijft is een positief ion. Daar komt de naam vandaan.</p>
<p>Twee dingen bepalen de prijs:</p>
<ul><li><b>De afstand tot de kern.</b> Ver weg trekt de kern minder hard. Het elektron is goedkoop.</li>
<li><b>De lading van de kern.</b> Meer protonen trekken harder. Het elektron is duur.</li></ul>
<p>Een alkalimetaal staat aan het begin van een periode. Het heeft net een nieuwe schil gekregen, met daarin één elektron ver van de kern. Dat is het goedkoopste elektron van de hele rij.</p>
<p>Een edelgas staat aan het eind. De schil is klein en de kern heeft de meeste protonen van de periode. Dat is het duurste.</p>
<p>De grafiek is dus het spiegelbeeld van die van de atoomstraal: groot atoom, lage prijs.</p>`,
    meer: `<p>Je kunt ook een tweede en een derde elektron weghalen. Elk volgend elektron kost meer, want je trekt het weg van een ion dat steeds positiever is.</p>
<p>Soms maakt de prijs een enorme sprong. Kijk naar magnesium, met de energie in kJ per mol:</p>
<div class="tabelvak"><table><thead><tr><th>Elektron</th><th>Energie</th></tr></thead><tbody>
<tr><td>eerste</td><td>738</td></tr>
<tr><td>tweede</td><td>1451</td></tr>
<tr><td>derde</td><td>7733</td></tr></tbody></table></div>
<p>De eerste twee komen uit de buitenste schil. Het derde moet uit de schil daaronder komen. Die zit veel dichter bij de kern.</p>
<p>Zulke sprongen waren een van de eerste bewijzen dat elektronen in schillen zitten. Ze verklaren ook waarom magnesium altijd een ion van 2+ vormt en nooit van 3+: het derde elektron is te duur.</p>`,
    voorkennis: [{ stap: 'tr-straal', tekst: 'Atoomstraal', waarom: 'Daar staat hoe de grootte van een atoom verandert in een groep en in een periode.' }]
  },
  'tr-en': {
    snap: `<p>Twee atomen in een molecuul delen een paar elektronen. Dat delen gaat niet altijd eerlijk. Zie het als touwtrekken om het elektronenpaar.</p>
<p>De elektronegativiteit is een cijfer voor hoe hard een atoom trekt. Het is een getal zonder eenheid, tussen ongeveer 0,7 en 4,0.</p>
<p>Voorbeeld: waterstofchloride, HCl. Waterstof heeft 2,1 en chloor 3,2. Chloor trekt harder. Het elektronenpaar zit daardoor dichter bij het chlooratoom. Die kant van het molecuul is een beetje negatief, de kant van waterstof een beetje positief.</p>
<p>Verwar het niet met de ionisatie-energie. Die gaat over een los atoom dat een elektron <b>kwijtraakt</b>. Elektronegativiteit gaat over een atoom <b>in een binding</b> dat aan gedeelde elektronen trekt. De twee lopen wel dezelfde kant op: wie zijn eigen elektronen stevig vasthoudt, trekt ook hard aan gedeelde elektronen.</p>`,
    meer: `<p>Met het <b>verschil</b> in elektronegativiteit tussen twee atomen voorspel je wat voor binding ze vormen. Een veelgebruikte vuistregel:</p>
<div class="tabelvak"><table><thead><tr><th>Verschil</th><th>Soort binding</th></tr></thead><tbody>
<tr><td>kleiner dan 0,4</td><td>apolaire atoombinding</td></tr>
<tr><td>0,4 tot 1,7</td><td>polaire atoombinding</td></tr>
<tr><td>groter dan 1,7</td><td>ionbinding</td></tr></tbody></table></div>
<p>Bij een groot verschil wint één atoom het touwtrekken helemaal. Het elektronenpaar gaat volledig naar dat atoom. Er zijn dan twee ionen ontstaan.</p>
<p>Natrium (0,9) en chloor (3,2) verschillen 2,3. Daarom is keukenzout een zout, opgebouwd uit ionen.</p>
<p>De grenzen zijn vuistregels, geen harde wetten. De schaal is bedacht door de Amerikaanse scheikundige Linus Pauling.</p>`,
    voorkennis: [{ naar: '../bindingen/', tekst: 'Bindingen en roosters', waarom: 'Daar oefen je met atoombindingen, polaire bindingen en ionbindingen.' }]
  },
  'tr-metalen': {
    snap: `<p>Deze stap voegt de drie trends samen. Ze zeggen eigenlijk hetzelfde.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>Links onder</th><th>Rechts boven</th></tr></thead><tbody>
<tr><td>atoom</td><td>groot</td><td>klein</td></tr>
<tr><td>ionisatie-energie</td><td>laag</td><td>hoog</td></tr>
<tr><td>elektro&shy;negativiteit</td><td>laag</td><td>hoog</td></tr>
<tr><td>soort</td><td>metaal</td><td>niet-metaal</td></tr></tbody></table></div>
<p>Een metaal is dus een element dat zijn buitenste elektronen gemakkelijk loslaat. Daarom vormen metalen positieve ionen. En daarom geleiden ze stroom: de losgelaten elektronen kunnen bewegen.</p>
<p>Een niet-metaal houdt zijn elektronen vast en neemt er graag bij. Het vormt negatieve ionen, of deelt elektronen in een molecuul.</p>
<p>De grens loopt als een trap schuin door het p-blok, van boor naar beneden rechts.</p>`,
    meer: `<p>Op de trap tussen metalen en niet-metalen staan de <b>halfmetalen</b>, zoals silicium en germanium. Ze houden hun elektronen niet stevig vast, maar laten ze ook niet zomaar los.</p>
<p>Dat geeft een bijzondere eigenschap: ze geleiden stroom een beetje, en hoe goed hangt af van de omstandigheden. Bij een hogere temperatuur of in het licht geleiden ze beter. Met een heel kleine hoeveelheid van een ander element erin verandert de geleiding sterk. Zulke stoffen heten <b>halfgeleiders</b>.</p>
<p>Daarmee kun je schakelaars maken zonder bewegende delen: transistors. In een computerchip zitten er miljarden.</p>
<p>De indeling is niet zwart-wit. Koolstof is een niet-metaal, maar in de vorm van grafiet geleidt het stroom. Tin is een metaal, maar verandert bij lange, strenge kou in een bros grijs poeder.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Daar zie je waarom een halfgeleider soms wel en soms niet geleidt.' }]
  },

  /* ---------- 4. De kern: trekken en duwen ---------- */
  'kn-krachten': {
    snap: `<p>In een kern zitten protonen heel dicht op elkaar. Ze zijn allemaal positief en stoten elkaar dus af. Waarom vliegt de kern niet uit elkaar? Er moet een tweede kracht zijn die sterker is. Dat is de sterke kracht.</p>
<ul><li>De <b>sterke kracht</b> trekt. Hij werkt tussen alle kerndeeltjes, maar alleen tussen directe buren.</li>
<li>De <b>elektrische kracht</b> duwt. Hij werkt alleen tussen protonen, maar wel door de hele kern heen.</li></ul>
<p>Vergelijk de sterke kracht met klittenband. Het houdt heel stevig vast, maar alleen waar de twee kanten elkaar raken. Een millimeter ertussen en het doet niets meer.</p>
<p>De elektrische afstoting is als twee magneten met gelijke polen. De kracht is zwakker, maar je voelt hem ook op afstand.</p>`,
    meer: `<p>De natuurkunde kent vier fundamentele krachten: de zwaartekracht, de elektromagnetische kracht, de sterke kracht en de zwakke kracht. De eerste twee merk je elke dag. De andere twee werken alleen binnen een atoomkern.</p>
<p>Daarom is de sterke kracht pas in de twintigste eeuw ontdekt, ook al is hij de sterkste van de vier. Op de afstand tussen twee buren in een kern is hij ongeveer honderd keer zo sterk als de elektrische afstoting.</p>
<p>Protonen en neutronen zijn zelf ook opgebouwd uit kleinere deeltjes: quarks. De sterke kracht houdt eigenlijk de quarks bij elkaar. Wat je tussen kerndeeltjes merkt, is een restje daarvan dat naar buiten lekt. Dat verklaart waarom het bereik zo kort is.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/kern-deeltjesprocessen/index.html', tekst: 'Kern- en deeltjesprocessen', waarom: 'Daar ga je dieper in op de deeltjes en de krachten in de kern.' }]
  },
  'kn-neutronen': {
    snap: `<p>Een neutron is de ideale bouwsteen voor een kern. Het doet mee aan het trekken (sterke kracht), maar niet aan het duwen (het heeft geen lading).</p>
<p>Neutronen helpen op twee manieren:</p>
<ul><li>ze voegen aantrekking toe, zonder afstoting toe te voegen;</li>
<li>ze zitten tussen de protonen in. De protonen komen daardoor iets verder uit elkaar te zitten en duwen minder hard op elkaar.</li></ul>
<p>Een lichte kern heeft weinig protonen en dus weinig afstoting. Daar is één neutron per proton genoeg. Calcium-40 heeft 20 protonen en 20 neutronen.</p>
<p>In een zware kern is de afstoting veel groter. Er is dan meer "lijm" nodig. Bij de zwaarste stabiele kernen zijn er ongeveer anderhalf keer zoveel neutronen als protonen.</p>`,
    meer: `<p>Als neutronen zo goed helpen, waarom bestaat er dan geen kern van alleen neutronen? Of een kern met een enorme overmaat?</p>
<p>Protonen en neutronen zitten in de kern op energieniveaus, net als elektronen in een atoom. Er zijn aparte niveaus voor protonen en voor neutronen. Op elk niveau passen er maar een paar.</p>
<p>Stop je er steeds neutronen bij, dan moeten die naar steeds hogere niveaus. Op een bepaald moment is er een lager niveau vrij aan de kant van de protonen. Dan is het gunstiger als een neutron verandert in een proton. Dat gebeurt ook echt: het heet bètaverval.</p>
<p>Een kern is dus alleen stabiel als protonen en neutronen in evenwicht zijn. Te veel van de ene soort en de kern corrigeert zichzelf door verval.</p>`,
    voorkennis: [{ stap: 'kn-krachten', tekst: 'Twee krachten', waarom: 'Daar staat welke kracht trekt en welke duwt.' }]
  },
  'kn-lood': {
    snap: `<p>Waarom verliest de sterke kracht het bij grote kernen? Door de manier waarop de twee krachten meegroeien.</p>
<p><b>Trekken.</b> Elk deeltje trekt alleen aan zijn directe buren. Komt er een deeltje bij, dan komen er een paar bindingen bij. De aantrekking groeit gelijk op met het aantal deeltjes.</p>
<p><b>Duwen.</b> Elk proton duwt tegen <b>alle</b> andere protonen. Tel het aantal paren:</p>
<div class="tabelvak"><table><thead><tr><th>Protonen</th><th>Paren die elkaar afstoten</th></tr></thead><tbody>
<tr><td>10</td><td>45</td></tr>
<tr><td>40</td><td>780</td></tr>
<tr><td>82</td><td>3321</td></tr></tbody></table></div>
<div data-uh-anim="buren-en-paren"></div>
<p>Acht keer zoveel protonen geeft ruim zeventig keer zoveel afstoting. De afstoting groeit dus veel sneller dan de aantrekking. Er komt een punt waarop extra neutronen het niet meer goedmaken. Dat punt ligt bij lood.</p>`,
    meer: `<p>Lood is niet alleen de grens. Het is ook het <b>eindstation</b> voor zwaardere kernen.</p>
<p>Een kern die te zwaar is, valt niet in één keer uit elkaar. Hij zendt een klein brokje uit en wordt een iets lichtere kern. Die is meestal ook niet stabiel en vervalt weer. Zo ontstaat een keten van tien of meer stappen. De keten stopt pas bij een stabiele kern. Dat is bijna altijd een isotoop van lood.</p>
<p>Uraan in gesteente verandert zo heel langzaam in lood. Geologen gebruiken dat als klok. Ze meten hoeveel uraan en hoeveel lood er in een kristal zit. Hoe meer lood, hoe ouder het gesteente. Op die manier is de leeftijd van de aarde bepaald: ongeveer 4,5 miljard jaar.</p>`,
    voorkennis: [{ stap: 'kn-neutronen', tekst: 'Neutronen helpen', waarom: 'Daar staat hoe neutronen de afstoting tussen protonen compenseren.' }]
  },
  'kn-bismut': {
    snap: `<p>Een halveringstijd van 2·10¹⁹ jaar is een 2 met negentien nullen. Dat is moeilijk voor te stellen. Het helpt om terug te rekenen naar iets wat je kunt tellen.</p>
<p>In één gram bismut zitten ongeveer 3·10²¹ atomen. Daarvan vervallen er ongeveer honderd per <b>jaar</b>. Dat is één atoom per drie of vier dagen.</p>
<p>Vergelijk dat met een gewone radioactieve bron uit een natuurkundelokaal. Daarin vervallen duizenden kernen per seconde.</p>
<p>Radioactief en stabiel zijn dus geen zwart en wit. Het is een schaal. Bismut zit zo ver aan de stabiele kant dat het verschil er in de praktijk niet toe doet. Voor de natuurkunde is het wel belangrijk: het laat zien dat de grens echt bij lood ligt, en niet één element verder.</p>`,
    meer: `<p>Hoe meet je één verval per paar dagen? Een gewone stralingsmeter tikt alleen al door straling uit de omgeving vaker.</p>
<p>Het Franse team gebruikte een kristal waar bismut in zit. Ze koelden het af tot een paar honderdste graad boven het absolute nulpunt. Bij die temperatuur zit er bijna geen warmte meer in het kristal.</p>
<p>Vervalt er een bismutkern, dan komt er een klein beetje energie vrij. Het kristal wordt daar een fractie warmer van. Dat warmtepulsje was te meten. De grootte van de puls klopte precies met de energie die de theorie voorspelde.</p>
<p>Het team zocht eigenlijk naar iets anders: deeltjes van donkere materie. Het signaal van bismut was eerst een storing in hun metingen.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar oefen je met de halveringstijd.' }]
  },
  'kn-korter': {
    snap: `<p>De halveringstijd zegt hoe lang het duurt tot de helft van de kernen weg is. Daarna is de helft van de rest weg, en zo verder.</p>
<p>Voorbeeld: een stof met een halveringstijd van 10 minuten. Je begint met 100%.</p>
<p class="uh-som">100% → 50% → 25% → 12,5% → 6,25% → 3,1%</p>
<p>Elke pijl is 10 minuten. Na 50 minuten is er nog ongeveer 3% over.</p>
<div data-uh-anim="halveren"></div>
<p>Een <b>korte</b> halveringstijd betekent dus: een instabiele kern die snel verdwijnt. Een <b>lange</b> halveringstijd: een bijna stabiele kern.</p>
<p>In het beeld staan de halveringstijden op een schaal met machten van tien. Elke stap op de as is tien keer zo lang of zo kort. Dat is nodig omdat de waarden lopen van minder dan een milliseconde tot veel langer dan de leeftijd van het heelal.</p>`,
    meer: `<p>De halveringstijd zegt niets over één kern. Een kern met een halveringstijd van een uur kan na een seconde vervallen, of na een week. Wanneer het gebeurt is toeval. Alleen bij grote aantallen komt de regel van de helft netjes uit.</p>
<p>Een kern "veroudert" ook niet. Een kern die al een miljard jaar bestaat, heeft het komende uur precies dezelfde kans om te vervallen als een kern die net is ontstaan.</p>
<p>Een paar zware elementen hebben een halveringstijd die toevallig in de buurt ligt van de leeftijd van de aarde. Daarom zijn uraan en thorium nog in de bodem te vinden. De warmte die bij hun verval vrijkomt, levert een groot deel van de warmte in het binnenste van de aarde. Die warmte drijft vulkanen en de beweging van de aardplaten aan.</p>`,
    voorkennis: [{ stap: 'kn-bismut', tekst: 'Bismut: bijna stabiel', waarom: 'Daar zie je wat een heel lange halveringstijd in de praktijk betekent.' }]
  },

  /* ---------- 5. Een nieuw element maken ---------- */
  'nw-fusie': {
    snap: `<p>Het recept is een optelsom. Smelten twee kernen samen, dan zitten alle protonen van allebei in de nieuwe kern. Het aantal protonen bepaalt welk element het is.</p>
<p>Voorbeeld: een bundel chroom (24 protonen) op een trefplaat van lood (82 protonen).</p>
<p class="uh-som">24 + 82 = 106 &nbsp;→&nbsp; element 106, seaborgium</p>
<p>Waarom lukt het maar heel soms? Beide kernen zijn positief. Ze stoten elkaar af. De snelheid moet precies goed zijn:</p>
<ul><li><b>Te langzaam:</b> de kernen komen niet dicht genoeg bij elkaar. Ze ketsen af.</li>
<li><b>Te snel:</b> de nieuwe kern krijgt zoveel energie mee dat hij meteen weer uit elkaar valt.</li></ul>
<p>Daartussen zit een smal gebied waarin de kernen elkaar raken en de sterke kracht ze kan vastpakken.</p>`,
    meer: `<p>"Heel soms" is letterlijk bedoeld. Een versneller schiet elke seconde ongeveer een biljoen kernen op de trefplaat, weken achter elkaar. De oogst van zo'n experiment is vaak een handvol atomen. Van oganesson zijn er in al die jaren bij elkaar maar een paar gezien.</p>
<p>De keuze van de bundel is belangrijk. Calcium-48 is bijzonder: het heeft 20 protonen en 28 neutronen. Dat zijn allebei magische getallen. De kern is heel stevig en heeft veel neutronen voor zijn gewicht. Daardoor "overleeft" de nieuwe kern het samensmelten vaker.</p>
<p>Calcium-48 is zeldzaam: van elke vijfhonderd calciumatomen in de natuur is er ongeveer één van deze soort. Het moet uit gewoon calcium worden gehaald. Dat maakt het een van de duurste stoffen ter wereld.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/kernsplijting-kernfusie/index.html', tekst: 'Kernsplijting en kernfusie', waarom: 'Daar zie je hoe lichte kernen samensmelten en waarom dat moeilijk is.' }]
  },
  'nw-keten': {
    snap: `<p>Je kunt het nieuwe atoom niet bekijken of wegen. Wat je wel kunt meten, zijn de deeltjes die het uitzendt als het vervalt.</p>
<p>Een zware kern vervalt meestal door een <b>alfadeeltje</b> uit te zenden: 2 protonen en 2 neutronen. De kern die overblijft, heeft dus 2 protonen minder en een massagetal dat 4 lager is.</p>
<p>Voorbeeld: thorium-232 (90 protonen) zendt een alfadeeltje uit.</p>
<p class="uh-som">90 − 2 = 88 protonen en 232 − 4 = 228 &nbsp;→&nbsp; radium-228</p>
<p>Een superzware kern doet dit een aantal keren achter elkaar. Dat is de keten.</p>
<p>Terugrekenen werkt als voetsporen in de sneeuw volgen. De keten eindigt bij een kern die men al kent. Elk alfadeeltje daarvóór was een stap van 2 protonen. Tel je de stappen terug, dan weet je waar de keten begon.</p>`,
    meer: `<p>Hoe weet de detector dat een aantal alfadeeltjes bij dezelfde keten horen, en niet toevallig na elkaar komen?</p>
<p>Het nieuwe atoom vliegt een plak silicium in en blijft daar steken. De detector legt drie dingen vast: de <b>plek</b> waar het atoom binnenkomt, het <b>tijdstip</b> en de <b>energie</b>.</p>
<p>Daarna komt er van precies dezelfde plek een alfadeeltje. Even later nog een, weer van dezelfde plek. De energie van elk alfadeeltje is een vingerafdruk van de kern die vervalt.</p>
<p>Lastig wordt het als de keten eindigt bij een kern die nog niemand kende. Dan is er geen bekend eindpunt om vanaf terug te rekenen. Daarom duurt het erkennen van een element soms lang. Element 113 werd in 2004 voor het eerst gemeld en pas eind 2015 officieel erkend.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar oefen je met alfaverval en vervalvergelijkingen.' }]
  },
  'nw-labs': {
    snap: `<p>Er zijn op de wereld maar een paar plekken waar dit kan. Je hebt een zware versneller nodig, zeldzame trefplaten en jaren geduld.</p>
<div class="tabelvak"><table><thead><tr><th>Lab</th><th>Nr.</th></tr></thead><tbody>
<tr><td>Darmstadt, Duitsland (GSI)</td><td>107⁠–⁠112</td></tr>
<tr><td>Dubna, Rusland (JINR)</td><td>114⁠–⁠118</td></tr>
<tr><td>Wako, Japan (RIKEN)</td><td>113</td></tr></tbody></table></div>
<p>In de tweede kolom staan de atoomnummers van de elementen die het lab als eerste maakte.</p>
<p>De oudere zware elementen, tot ongeveer 106, komen vooral uit Berkeley in de Verenigde Staten.</p>
<p>De labs zijn concurrenten, maar hebben elkaar ook nodig. Voor de laatste elementen leverden Amerikaanse labs de trefplaten en deed Dubna het experiment. En een ontdekking telt pas als een ander lab haar kan herhalen.</p>`,
    meer: `<p>Wie een element ontdekt, mag een naam voorstellen. De internationale organisatie voor scheikunde beslist. Er zijn regels. Een element mag heten naar:</p>
<ul><li>een plaats of streek: darmstadtium, dubnium, nihonium (Nihon is Japans voor Japan), tennessine (de staat Tennessee);</li>
<li>een wetenschapper: einsteinium, curium, mendelevium;</li>
<li>een figuur uit de mythologie, een mineraal of een eigenschap.</li></ul>
<p>De uitgang ligt ook vast. Bijna alle nieuwe elementen eindigen op -ium. In groep 17 is het -ine, zoals bij chlorine in het Engels. In groep 18 is het -on, zoals bij neon en argon. Daarom heet element 118 oganesson en niet oganessium.</p>
<p>Over sommige namen is jaren ruzie gemaakt. Voor de elementen 104 tot en met 109 gebruikten Amerikaanse en Russische onderzoekers lange tijd verschillende namen.</p>`
  },
  'nw-119': {
    snap: `<p>Het begint weer met de optelsom: de protonen van de bundel en van de trefplaat moeten samen 119 zijn. Er zijn een paar manieren om dat te bereiken. Elke manier heeft een eigen probleem.</p>
<div class="tabelvak"><table><thead><tr><th>Bundel en trefplaat</th><th>Probleem</th></tr></thead><tbody>
<tr><td>calcium (20) en einsteinium (99)</td><td>de trefplaat is bijna niet te maken</td></tr>
<tr><td>titaan (22) en berkelium (97)</td><td>de trefplaat is na een jaar half vervallen</td></tr>
<tr><td>vanadium (23) en curium (96)</td><td>de kernen smelten heel zelden samen</td></tr></tbody></table></div>
<p>De trefplaat is zelf een kunstmatig element. Het wordt in een kernreactor gemaakt, een paar milligram per keer. Hoe zwaarder de trefplaat, hoe moeilijker dat is.</p>
<p>Een lichtere trefplaat is beter te krijgen. Maar dan moet de bundel zwaarder zijn, en dat maakt het samensmelten lastiger.</p>`,
    meer: `<p>Waarom is een zwaardere bundel zo'n nadeel? Calcium-48 is een bijzondere kern: stevig en rijk aan neutronen. Titaan en vanadium hebben dat voordeel niet. Bovendien stoten bundel en trefplaat elkaar sterker af naarmate de bundel meer protonen heeft.</p>
<p>Onderzoekers schatten dat de kans op een geslaagde botsing met titaan tientallen keren kleiner is dan met calcium. Een experiment dat vroeger weken duurde, duurt dan jaren.</p>
<p>Dat het met titaan in principe kan, is wel aangetoond. In 2024 maakte een team in Berkeley met een bundel titaan twee atomen van element 116. Dat element was al bekend. De proef was een oefening voor het echte werk.</p>
<p>Naast het experiment in de uitleg zoekt RIKEN in Japan al sinds 2018 naar element 119, met vanadium en curium.</p>`,
    voorkennis: [{ stap: 'nw-fusie', tekst: 'Botsen en samensmelten', waarom: 'Daar staat hoe je de protonen van bundel en trefplaat optelt.' }]
  },

  /* ---------- 6. Het eiland van stabiliteit ---------- */
  'ei-schillen': {
    snap: `<p>Dit idee ken je al van de elektronen. Een atoom met een volle buitenste schil is extra stabiel: een edelgas. Dat gebeurt bij 2, 10, 18, 36, 54 en 86 elektronen.</p>
<p>In de kern is iets vergelijkbaars aan de hand. Ook protonen en neutronen zitten op energieniveaus, en die niveaus vormen groepen. Is een groep precies vol, dan is de kern extra stevig.</p>
<p>De aantallen zijn anders dan bij elektronen, omdat de krachten in de kern anders zijn. Protonen en neutronen hebben elk hun eigen schillen. Ze worden apart geteld.</p>
<p>Een kern kan dus magisch zijn in zijn protonen, in zijn neutronen, of in allebei. Dat laatste heet <b>dubbel magisch</b>. Helium-4 is het eenvoudigste voorbeeld: 2 protonen en 2 neutronen. Zulke kernen zijn de stevigste die er zijn.</p>`,
    meer: `<p>Hoe weet je dat een kern "extra stevig" is? Dat zie je aan een paar dingen.</p>
<ul><li>Elementen met een magisch aantal protonen hebben opvallend veel stabiele isotopen.</li>
<li>Magische kernen komen in het heelal vaker voor dan hun buren.</li>
<li>Het kost extra veel energie om er een proton of neutron uit te halen.</li></ul>
<p>Natuurkundigen zagen die patronen al in de jaren dertig, maar konden ze niet verklaren. In 1949 lukte dat Maria Goeppert Mayer en, onafhankelijk van haar, Hans Jensen. Ze lieten zien dat de kerndeeltjes zich in banen in de kern gedragen als elektronen in een atoom, met één extra effect dat de volgorde van de niveaus verandert.</p>
<p>Ze kregen er in 1963 de Nobelprijs voor. Goeppert Mayer was de tweede vrouw die de Nobelprijs voor natuurkunde kreeg, zestig jaar na Marie Curie.</p>`,
    voorkennis: [{ stap: 'bw-schillen', tekst: 'Schillen en wolk', waarom: 'Daar staan de schillen van de elektronen, waar dit idee op lijkt.' }]
  },
  'ei-eiland': {
    snap: `<p>Het eiland is geen plaats op aarde. Het is een gebied op een <b>kaart van kernen</b>.</p>
<p>Op die kaart staat het aantal neutronen horizontaal en het aantal protonen verticaal. Elk vakje is één soort kern. De stabiele kernen vormen een smalle strook, schuin van linksonder naar rechtsboven. Daaromheen liggen kernen die steeds sneller vervallen.</p>
<p>Zie de stabiele strook als land en de rest als zee. Het land houdt op bij lood. Daarna is er alleen nog zee: kernen die snel verdwijnen.</p>
<p>De voorspelling is dat er verderop, bij een volle neutronenschil, weer een stuk "ondiep water" ligt. Kernen daar houden het langer vol dan de kernen eromheen.</p>
<p>Let op het woord stabiliteit. Het betekent hier: langer dan de buren. Niet: voor altijd.</p>`,
    meer: `<p>Waar ligt het eiland precies? Daarover zijn de theorieën het niet eens.</p>
<p>Over de neutronen is er redelijke overeenstemming: de volgende volle schil ligt bij 184. Over de protonen niet. Het ene model zegt 114, het andere 120, een derde 126. De modellen zijn afgesteld op kernen die we kennen. Zo ver daarbuiten lopen hun voorspellingen uit elkaar.</p>
<p>Lange tijd dacht men dat element 114 het midden van het eiland was. Dat element is gemaakt en heet flerovium. Het leeft niet opvallend lang. Maar de gemaakte kernen hebben ook veel minder dan 184 neutronen. De proef heeft de vraag dus niet beslist.</p>
<p>Dit is een onderdeel van de natuurkunde waar het antwoord nog niet in de boeken staat.</p>`,
    voorkennis: [{ stap: 'ei-schillen', tekst: 'Schillen in de kern', waarom: 'Daar staat waarom een volle schil een kern steviger maakt.' }]
  },
  'ei-bewijs': {
    snap: `<p>Het eiland zelf heeft nog niemand bereikt. Hoe kan er dan bewijs zijn? Door te kijken of kernen langer leven naarmate ze er dichter bij komen.</p>
<p>Daarvoor heb je een eerlijke vergelijking nodig. De twee kernen in deze stap zijn van hetzelfde element. Ze hebben dus evenveel protonen. Het enige verschil is het aantal neutronen.</p>
<p>Zo werkt een goed experiment: je verandert één ding en houdt de rest gelijk. Verandert de uitkomst, dan weet je waar het aan ligt.</p>
<p>De kern met meer neutronen leeft tienduizenden keren zo lang. Hij ligt ook dichter bij het voorspelde eiland. Dat past bij de theorie.</p>
<p>Eén vergelijking is nog geen bewijs. Maar bij andere superzware elementen zie je hetzelfde: de isotopen met de meeste neutronen leven het langst.</p>`,
    meer: `<p>Er bestaat al een kleiner "eilandje" dat wél is bereikt. Het laat zien dat het idee van schillen ook bij superzware kernen werkt.</p>
<p>Theoretici voorspelden dat kernen met 108 protonen en 162 neutronen extra stevig zouden zijn. Niet doordat een ronde schil vol is, maar doordat een kern die een beetje is uitgerekt, als een rugbybal, daar een gunstige indeling heeft.</p>
<p>Die kernen zijn gemaakt, en de voorspelling klopt. Kernen in die buurt leven seconden, terwijl ze volgens een eenvoudig model zonder schillen in een fractie van een microseconde uit elkaar hadden moeten vallen.</p>
<p>Zonder schileffecten zou geen enkel element boven ongeveer 104 lang genoeg bestaan om te meten. Dat we ze kunnen maken, is op zichzelf al bewijs.</p>`,
    voorkennis: [{ stap: 'is-isotopen', tekst: 'Isotopen', waarom: 'Daar staat dat isotopen evenveel protonen hebben en verschillen in het aantal neutronen.' }]
  },
  'ei-lastig': {
    snap: `<p>Het probleem zit in de ingrediënten. Je maakt een superzware kern door twee lichtere kernen samen te voegen. Maar lichtere kernen hebben in verhouding minder neutronen dan zware.</p>
<ul><li>Een lichte stabiele kern heeft ongeveer evenveel neutronen als protonen.</li>
<li>Een zware kern heeft ongeveer anderhalf keer zoveel neutronen als protonen.</li>
<li>Voor het eiland zijn er nog meer nodig.</li></ul>
<p>Tel je een lichte en een zware kern bij elkaar op, dan kom je met de protonen goed uit, maar met de neutronen te laag. Er is geen combinatie van bestaande kernen die genoeg neutronen meebrengt.</p>
<div data-uh-anim="optellen-kernkaart"></div>
<p>Daar komt het afkoelen bij. De nieuwe kern heeft te veel energie. Die raakt hij kwijt door een paar neutronen weg te schieten. Juist de deeltjes waar hij er al te weinig van had.</p>`,
    meer: `<p>Onderzoekers proberen andere routes naar het eiland.</p>
<ul><li><b>Radioactieve bundels.</b> In plaats van een stabiele kern schiet je een instabiele kern met extra neutronen af. Zulke bundels zijn nog veel te zwak: er zitten te weinig kernen in.</li>
<li><b>Schampen in plaats van samensmelten.</b> Twee zware kernen raken elkaar kort en wisselen daarbij protonen en neutronen uit. Soms blijft één van de twee achter met veel extra neutronen.</li></ul>
<p>Misschien maakt de natuur ze zelf. Als twee neutronensterren op elkaar botsen, komt er een enorme stroom neutronen vrij. Daarin ontstaan de zwaarste elementen die we kennen, zoals goud en uraan. Het is denkbaar dat daar ook superzware kernen ontstaan. Er is gezocht naar sporen daarvan in gesteente en in straling uit de ruimte. Tot nu toe is er niets overtuigends gevonden.</p>`,
    voorkennis: [{ stap: 'kn-neutronen', tekst: 'Neutronen helpen', waarom: 'Daar staat waarom zware kernen meer neutronen dan protonen nodig hebben.' }]
  },
  'ei-regel': {
    snap: `<p>Waarom is er een regel nodig? Bij een botsing in een versneller ontstaan allerlei kluwens van protonen en neutronen die meteen weer uit elkaar vallen. Je moet ergens een grens trekken tussen "even samengeklonterd" en "een echte kern van een element".</p>
<p>De grens is gekozen met een reden. Een element is meer dan een kern. Het is een <b>atoom</b>: een kern met elektronen eromheen. Die elektronen bepalen het chemische gedrag. Zonder elektronen is er geen scheikunde.</p>
<p>Een kale kern heeft een korte tijd nodig om elektronen in te vangen. Bestaat de kern korter dan dat, dan is er nooit een atoom geweest.</p>
<p>Hoe kort is 10⁻¹⁴ seconde? Licht legt in die tijd drie duizendste millimeter af. Dat is minder dan de dikte van een haar.</p>`,
    meer: `<p>De kernen die tot nu toe zijn gemaakt, bestaan veel langer dan die grens: milliseconden tot seconden. Lang genoeg om er echte scheikunde mee te doen, met één atoom tegelijk.</p>
<p>Dat gaat zo. Het nieuwe atoom wordt met een gasstroom door een buis geblazen. De wand van de buis is bedekt met goud en wordt naar het eind toe steeds kouder. Een atoom dat zich gedraagt als een metaal, hecht meteen aan het goud, nog in het warme deel. Een atoom dat zich gedraagt als een edelgas, vliegt door tot het heel koud is.</p>
<p>De plek waar het atoom vervalt, verraadt dus hoe het zich gedraagt. Zo is gemeten dat copernicium (112) veel vluchtiger is dan je zou verwachten van een metaal onder kwik. Elk resultaat is gebaseerd op een handvol atomen.</p>`,
    voorkennis: [{ stap: 'an-protonen', tekst: 'Atoomnummer = aantal protonen', waarom: 'Daar staat hoe protonen en elektronen samen het gedrag van een element bepalen.' }]
  },

  /* ---------- 7. Elektronen en relativiteit ---------- */
  're-snel': {
    snap: `<p>Een vuistregel voor de snelheid van de binnenste elektronen: deel het atoomnummer door 137. De uitkomst is de snelheid als deel van de lichtsnelheid.</p>
<p>Voor tin (atoomnummer 50) is dat 50 : 137 ≈ 0,36. De binnenste elektronen gaan daar met ruim een derde van de lichtsnelheid.</p>
<p>Wat heeft dat met kleur te maken? De redenering gaat in stappen:</p>
<ol><li>Volgens de relativiteitstheorie wordt iets dat heel snel gaat, moeilijker te versnellen. Het gedraagt zich alsof het zwaarder is.</li>
<li>Zwaardere elektronen zitten dichter bij de kern. Hun energie zakt.</li>
<li>Daardoor verschuiven ook de energieën van de buitenste elektronen.</li>
<li>De buitenste elektronen bepalen welk licht een metaal opneemt.</li></ol>
<p>Goud neemt door die verschuiving blauw licht op. Wat terugkaatst is de rest: geel.</p>`,
    meer: `<p>Goud is niet het enige voorbeeld. Twee andere die je kent:</p>
<p><b>Kwik is vloeibaar.</b> Kwik staat naast goud. Zijn twee buitenste elektronen zitten door hetzelfde effect extra dicht bij de kern. Ze doen daardoor nauwelijks mee aan de binding met andere kwikatomen. De atomen houden elkaar zo zwak vast, dat kwik al bij −39 °C smelt. Cadmium en zink, erboven in dezelfde groep, zijn gewone vaste metalen.</p>
<p><b>De accu van een auto.</b> Een loodaccu geeft ongeveer 2 volt per cel. Berekeningen laten zien dat het grootste deel daarvan uit relativistische effecten in lood komt. Zonder relativiteit zou de accu de startmotor niet kunnen laten draaien.</p>
<p>Relativiteit is dus niet alleen iets voor raketten en sterren. Ze zit in een trouwring en onder de motorkap.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/relativiteit/index.html', tekst: 'Relativiteit', waarom: 'Daar zie je wat er verandert als iets bijna met de lichtsnelheid beweegt.' }]
  },
  're-137': {
    snap: `<p>Het getal komt uit de vuistregel van de vorige stap: snelheid ≈ atoomnummer : 137, als deel van de lichtsnelheid.</p>
<p>Vul 137 in en er komt 1 uit. De binnenste elektronen zouden dan met de lichtsnelheid moeten bewegen. Bij een nog hoger atoomnummer zelfs sneller. Dat kan niet. Daar komt het idee vandaan dat het systeem bij 137 stopt.</p>
<p>De fout zit in een aanname. De berekening doet alsof de kern een <b>punt</b> is, zonder afmeting. Een elektron zou dan oneindig dicht bij alle lading kunnen komen.</p>
<p>Een echte kern is een bolletje. Komt het elektron binnen dat bolletje, dan heeft het een deel van de lading achter zich. De aantrekking loopt niet meer eindeloos op. Het elektron hoeft dan niet zo snel te gaan.</p>
<p>Met een kern van echte grootte verschuift de grens naar ongeveer 170.</p>`,
    meer: `<p>Het getal 137 is geen toeval. Het hoort bij een van de bekendste natuurconstanten: de <b>fijnstructuurconstante</b>. Die is ongeveer 1/137 en zegt hoe sterk de elektrische kracht is tussen geladen deeltjes. Het is een getal zonder eenheid. Niemand weet waarom het juist deze waarde heeft.</p>
<p>Wat gebeurt er voorbij de echte grens, rond 170? Daar zakt de energie van het binnenste elektron zo diep, dat de theorie iets vreemds voorspelt. Het zou dan gunstig zijn als er uit het niets een elektron en zijn antideeltje, een positron, ontstaan. Het elektron blijft bij de kern, het positron vliegt weg.</p>
<p>Niemand heeft dat ooit gezien. Kernen met zoveel protonen kunnen we niet maken. Het is een voorspelling op de rand van wat de theorie aankan.</p>`,
    voorkennis: [{ stap: 're-snel', tekst: 'Snelle elektronen', waarom: 'Daar staat de vuistregel met het getal 137.' }]
  },
  're-oganesson': {
    snap: `<p>Het periodiek systeem is gebouwd op één belofte: elementen in dezelfde kolom gedragen zich op dezelfde manier. Daarmee voorspelde Mendelejev gallium en germanium.</p>
<p>Die belofte geldt zolang de elektronen zich in elke rij op dezelfde manier over de schillen verdelen. Bij de allerzwaarste elementen is dat niet meer zo. De kern heeft zoveel lading dat de relativiteit de energieniveaus door elkaar schuift.</p>
<p>Bij oganesson is de buitenste schil volgens de telling vol, net als bij een edelgas. Maar de elektronen zitten er niet in als een stevig, afgesloten pakket. Ze zijn losser en gemakkelijker te verstoren. Daardoor trekken de atomen elkaar sterker aan dan bij een edelgas, en kunnen ze wel reageren.</p>
<p>Het woord "berekeningen" is belangrijk. Niemand heeft oganesson als stof gezien. Er zijn maar een paar atomen gemaakt, die binnen een milliseconde verdwenen.</p>`,
    meer: `<p>Oganesson staat niet alleen. Bij de buren zijn er wel metingen, met losse atomen.</p>
<p>Flerovium (114) staat onder lood. Je zou een zwaar, gewoon metaal verwachten. In experimenten gedraagt het zich veel vluchtiger en minder reactief dan lood. Het zit ergens tussen een metaal en een edelgas in.</p>
<p>Het lijkt er dus op dat de periodiciteit aan het eind van het systeem langzaam vervaagt. De kolommen voorspellen het gedrag steeds minder goed.</p>
<p>Dat maakt het systeem niet fout. Voor de eerste honderd elementen, waar alle scheikunde in het dagelijks leven over gaat, werkt het uitstekend. Het laat wel zien dat het periodiek systeem een model is. Elk model heeft een gebied waar het geldt, en een rand waar het begint te schuren.</p>`,
    voorkennis: [{ stap: 'bw-perioden', tekst: 'Perioden en groepen', waarom: 'Daar staat waarom elementen in één groep op elkaar lijken.' }]
  },
  're-achtste': {
    snap: `<p>De breedte van de blokken volgt een patroon. Elke nieuwe soort orbitalen heeft twee orbitalen meer dan de vorige. In elk orbitaal passen twee elektronen. De breedte gaat dus steeds met 4 omhoog:</p>
<p class="uh-som">2 → 6 → 10 → 14 → …</p>
<p>Het volgende getal in de rij hoort bij een nieuwe soort orbitalen, na s, p, d en f. Die krijgt de volgende letter: g.</p>
<p>De tijdelijke namen zijn een code. Elk cijfer van het atoomnummer heeft een eigen lettergreep:</p>
<div class="tabelvak"><table><thead><tr><th>Cijfer</th><th>Lettergreep</th></tr></thead><tbody>
<tr><td>0</td><td>nil</td></tr>
<tr><td>1</td><td>un</td></tr>
<tr><td>2</td><td>bi</td></tr>
<tr><td>6</td><td>hex</td></tr>
<tr><td>9</td><td>enn</td></tr></tbody></table></div>
<p>Je plakt de lettergrepen achter elkaar en zet er -ium achter. Element 126 heet dus un-bi-hex-ium.</p>`,
    meer: `<p>Hoe het systeem na 118 verdergaat, is een open vraag. Het patroon van 2, 6, 10 en 14 gaat uit van orbitalen die netjes na elkaar worden gevuld. Bij zulke zware atomen liggen de energieniveaus zo dicht op elkaar, en verschuift de relativiteit ze zo sterk, dat de volgorde niet meer vastligt.</p>
<p>Berekeningen laten zien dat verschillende soorten orbitalen daar door elkaar gevuld worden. Het is dan niet meer duidelijk in welk blok een element hoort, of onder welk element het moet staan. Daarom bestaan er verschillende voorstellen voor de achtste periode naast elkaar.</p>
<p>Welk voorstel klopt, kan alleen een experiment beslissen. Daarvoor moeten de elementen eerst gemaakt worden, en lang genoeg bestaan om hun gedrag te meten. Het antwoord op de vraag van dit lab, hoeveel elementen er kunnen bestaan, is dus: dat weten we nog niet.</p>`,
    voorkennis: [{ stap: 'bw-blokken', tekst: 'Blokken', waarom: 'Daar staat waar de breedtes 2, 6, 10 en 14 vandaan komen.' }]
  },

  vervolg: [
    { naar: '../../hoger-onderwijs/orbitallab/', tekst: 'Orbitalen en elektronenconfiguratie', waarom: 'Daar zie je de vormen van de s-, p-, d- en f-orbitalen en de volgorde waarin ze worden gevuld.' },
    { naar: '../../natuurkunde/radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar reken je met verval en halveringstijd, die in dit lab steeds terugkwamen.' },
    { naar: '../bindingen/', tekst: 'Bindingen en roosters', waarom: 'Daar gebruik je de plek in het periodiek systeem om te voorspellen welke binding twee elementen vormen.' }
  ]
};
