/* Afweer — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { verdubbelAnimatie } from '../verdubbelen.js';
import './bloedtest.js';   // registreert de animatie blauwe-plek bij Eerst IgM, dan IgG

/* Animatie bij De eerste keer: een paar passende cellen delen zich tot het er duizenden zijn (zie ../verdubbelen.js). Eigen getallen, niet die van de oefenvragen. */
verdubbelAnimatie('eerste-keer');

export const HULP = {
  /* ---------- Eerste linie: buiten houden ---------- */
  'e-huid': {
    snap: `<p>De huid is een muur. Waarom komt er bijna niets doorheen?</p>
<ul><li>Een <b>virus</b> kan zich alleen vermeerderen in een levende cel. De hoornlaag bestaat uit dode cellen. Daar kan een virus dus niets beginnen.</li>
<li>Voor <b>bacteriën</b> is de huid droog en een beetje zuur. Bovendien schilferen de buitenste cellen steeds af, met de bacteriën erop.</li></ul>
<p>De eerste linie maakt geen onderscheid. Ze houdt alles op dezelfde manier tegen, of het nu een bekende of een nieuwe ziekteverwekker is. Dat heet <b>aspecifiek</b>.</p>`,
    meer: `<p>Op je huid leven miljarden bacteriën die daar thuishoren. Ze doen geen kwaad en ze helpen zelfs. Ze bezetten de ruimte en gebruiken het voedsel. Een ziekteverwekker die erbij wil komen, vindt geen plek.</p>
<p>Hoe belangrijk de huid is, zie je bij grote brandwonden. De afweercellen in het lichaam werken dan nog gewoon. Toch zijn infecties het grootste gevaar, omdat de muur weg is.</p>`
  },
  'e-kiemlaag': {
    snap: `<p>Vergelijk het met een roltrap die nooit stopt. Onderaan stappen steeds nieuwe cellen op. Ze worden door de volgende cellen omhooggeduwd.</p>
<ol><li>Onderaan: een ronde, levende cel met een kern.</li><li>Halverwege: de cel vult zich met keratine, hetzelfde soort eiwit als in je nagels en haren.</li><li>Bovenaan: alleen een plat, dood schubje is over.</li></ol>
<p>Een stamcel deelt zich zo dat er één dochtercel in de kiemlaag blijft. Daardoor raakt de voorraad niet op.</p>`,
    meer: `<p>De kiemlaag past zijn tempo aan. Loop je veel op blote voeten, dan delen de cellen sneller en wordt de hoornlaag dikker: eelt.</p>
<p>De opperhuid heeft zelf geen bloedvaten. Zuurstof en glucose komen door diffusie uit de lederhuid eronder. De kiemlaag krijgt dus het meest. Hoe hoger een cel komt, hoe minder er bij hem aankomt.</p>
<p>Bij een ondiepe schaafwond blijft een deel van de kiemlaag over. De huid geneest dan meestal zonder litteken.</p>`
  },
  'e-pigment': {
    snap: `<p>Denk aan een parasol. De straling komt van boven, dus de cel zet zijn parasol <b>boven</b> de kern en niet eronder.</p>
<p>De huidcel kan die korrels niet zelf maken. Hij krijgt ze van een pigmentcel. Eén pigmentcel heeft lange armen en bedient tientallen huidcellen tegelijk.</p>`,
    meer: `<p>Uv-straling kan twee bouwstenen in het DNA aan elkaar laten plakken. De cel leest of kopieert dat stuk dan verkeerd. Enzymen herstellen bijna alle schade. Blijft er toch een fout zitten, dan is dat een mutatie. Sommige mutaties leiden na jaren tot huidkanker.</p>
<p>Bruin worden is een reactie op schade: de pigmentcellen gaan harder werken. Mensen met een lichte en een donkere huid hebben ongeveer evenveel pigmentcellen. Het verschil zit in de hoeveelheid en het soort melanine, en in hoe de korrels verdeeld zijn.</p>`
  },
  'e-pigmentfoto': { geen: 'Kijkopdracht bij een foto. Wat melanine doet, staat in de stap ervoor.' },
  'e-slijmvlies': {
    snap: `<p>Een <b>slijmvlies</b> is de natte binnenbekleding van neus, luchtwegen, darm en ogen. Het is dun, want er moeten stoffen doorheen kunnen. Dat maakt het een zwakke plek. Daarom heeft elke plek een eigen wapen.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>wapen</th><th>hoe het werkt</th></tr></thead><tbody>
<tr><td>luchtwegen</td><td>slijm en trilharen</td><td>vuil plakt vast en wordt naar de keel gebracht; je slikt het door</td></tr>
<tr><td>maag</td><td>maagzuur</td><td>de lage pH doodt de meeste bacteriën</td></tr>
<tr><td>ogen</td><td>lysozym in traanvocht</td><td>een enzym dat de celwand van bacteriën afbreekt</td></tr></tbody></table></div>`,
    meer: `<p>Lysozym knipt bindingen door in de celwand van een bacterie. De wand wordt zwak. In de bacterie zitten meer opgeloste stoffen dan erbuiten, dus er stroomt door osmose water naar binnen. Zonder stevige wand barst de bacterie.</p>
<p>Lysozym zit ook in speeksel, in neusslijm en in het wit van een ei. Daar beschermt het het kuiken. Je eigen cellen hebben geen celwand, dus lysozym doet ze niets.</p>`
  },
  'e-trilharen': { geen: 'Kijkopdracht bij een foto. Wat trilharen doen, staat in de stap ervoor.' },
  'e-planten': {
    meer: `<p>Een plant heeft geen bloed en dus geen afweercellen die rondreizen. Elke plantencel moet zichzelf verdedigen.</p>
<ul><li>Wordt een blad aangevreten, dan maakt de plant signaalstoffen. Andere bladeren gaan dan alvast gifstoffen maken.</li>
<li>Veel bekende stoffen zijn zulke gifstoffen. Nicotine en cafeïne zijn voor insecten giftig.</li>
<li>Sommige planten geven bij vraat geurstoffen af. Die lokken sluipwespen, die hun eitjes in de rupsen leggen.</li></ul>`
  },

  /* ---------- Hoe ziekteverwekkers je ziek maken ---------- */
  'z-bacterie': {
    snap: `<p>De bacterie zelf doet de cel weinig. Het gaat om wat zijn gif ín de cel aanzet. Zet de stappen op een rij:</p>
<ol><li>Het gif houdt een schakelaar in de cel op <b>aan</b>.</li><li>Zoutionen lekken naar de darm.</li><li>In de darm zitten nu meer opgeloste deeltjes.</li><li>Water gaat door <b>osmose</b> naar de kant met de meeste opgeloste deeltjes.</li></ol>`,
    meer: `<p>De schakelaar is een G-eiwit dat de aanmaak van cAMP regelt. Normaal gaat het na korte tijd vanzelf uit. Het gif zet het vast.</p>
<p>Iemand kan zo liters vocht per dag verliezen. De behandeling is verrassend simpel: water met zout én glucose. Een ander transporteiwit in de darmcel neemt Na⁺ en glucose samen op, en dat werkt nog wel. Water volgt.</p>
<p>Ook andere bacteriën werken met gif. Sommige blauwalgen in zwemwater maken stoffen die de lever of de zenuwen beschadigen.</p>`
  },
  'z-virus': {
    snap: `<p>Zie een virus als een recept in een doosje. Het recept doet niets, tot het in een keuken ligt. De keuken is jouw cel: die heeft de ribosomen, de bouwstenen en de energie.</p>
<div class="tabelvak"><table><thead><tr><th>van het virus</th><th>van de cel</th></tr></thead><tbody><tr><td>het recept: DNA of RNA</td><td>ribosomen</td></tr><tr><td>de eiwitmantel</td><td>aminozuren en nucleotiden</td></tr><tr><td>soms een eigen enzym</td><td>ATP</td></tr></tbody></table></div>`,
    meer: `<p>Waarom geeft een griepvirus vooral klachten in je luchtwegen? Een virus komt alleen een cel in als zijn eiwit op een receptor past. Welke cellen die receptor hebben, bepaalt welk orgaan ziek wordt.</p>
<p>Het kopieerenzym van veel RNA-virussen maakt fouten en verbetert die nauwelijks. Daardoor ontstaan snel varianten. Coronavirussen hebben wel een controle-enzym en veranderen daarom langzamer dan griepvirussen.</p>`
  },
  'z-retro': {
    snap: `<p>Normaal gaat de informatie van DNA naar RNA naar eiwit. Een retrovirus begint een stap terug.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>coronavirus</th><th>hiv</th></tr></thead><tbody><tr><td>erfelijk materiaal</td><td>RNA</td><td>RNA</td></tr><tr><td>maakt DNA?</td><td>nee</td><td>ja</td></tr><tr><td>komt in de kern?</td><td>nee</td><td>ja</td></tr><tr><td>blijft in de cel?</td><td>nee</td><td>ja, zolang de cel leeft</td></tr></tbody></table></div>`,
    meer: `<p>Een besmette cel kan jarenlang rustig blijven. Het virus-DNA ligt er dan ongelezen in. De afweer merkt niets, want er komt geen viruseiwit op MHC-I. Medicijnen remmen reverse transcriptase, integrase of andere stappen. Ze houden het virus tegen, maar halen het ingebouwde DNA er niet uit. Daarom moet iemand ze blijven slikken.</p>
<p>Ongeveer 8% van het DNA van de mens lijkt op resten van oude retrovirussen. Ze zijn ooit in geslachtscellen terechtgekomen en daarna doorgegeven.</p>`
  },
  'z-parasiet': {
    snap: `<p>De cyclus lijkt lang, maar bestaat uit twee helften:</p>
<ul><li><b>In de mens</b> maakt de parasiet kopieën van zichzelf, zonder bevruchting: eerst in de lever, dan in het bloed. Dit is <b>ongeslachtelijk</b>.</li><li><b>In de mug</b> versmelten een mannelijke en een vrouwelijke cel. Dit is <b>geslachtelijk</b>.</li></ul>
<p>De mug is dus geen vliegende injectiespuit. Zonder de mug kan de cyclus niet verder.</p>`,
    meer: `<p>De koorts komt in golven. Bij sommige soorten malaria duurt een ronde in de rode bloedcellen 48 uur, bij een andere soort 72 uur. Doordat de parasieten gelijk oplopen, komen ze ook samen vrij, met afvalstoffen waarop de afweer reageert.</p>
<p>Door de vele rondes gaan er veel rode bloedcellen kapot. Zo ontstaat bloedarmoede. De parasiet verandert steeds de eiwitten op de buitenkant van de besmette bloedcel. Daardoor passen de antistoffen van vorige week niet meer.</p>`
  },
  'z-mug': { geen: 'Kijkopdracht bij een foto. De rol van de mug staat in de stap ervoor.' },
  'z-bloed': { geen: 'Kijkopdracht bij een foto. Wat er in de bloedcel gebeurt, staat twee stappen eerder.' },
  'z-schimmel': {
    snap: `<p>De hoornlaag is een goede muur, maar voor deze schimmel is de muur eetbaar. Hij heeft een enzym dat keratine kan knippen. De meeste bacteriën en andere schimmels hebben dat niet.</p>
<p>Dieper dan de hoornlaag komt hij meestal niet. Daar zijn levende cellen en afweercellen.</p>`,
    meer: `<p>Een schimmel is familie van een paddenstoel. Zijn cellen hebben, net als die van jou, een kern en mitochondriën. Dat maakt een medicijn lastig: wat de schimmel raakt, kan ook jouw cellen raken. Schimmelmiddelen richten zich daarom vaak op het celmembraan. Daarin zit bij schimmels een andere stof dan het cholesterol in jouw membranen.</p>
<p>Antibiotica tegen bacteriën helpen hier niet. Ze kunnen een schimmelinfectie zelfs uitlokken, omdat de bacteriën verdwijnen die de plek bezet hielden.</p>`
  },

  /* ---------- Tweede linie: aangeboren afweer ---------- */
  'a-macrofaag': {
    snap: `<p><b>Fagocytose</b> betekent letterlijk: cel-eten. Het gaat in stappen.</p>
<ol><li>De macrofaag herkent iets vreemds. Hij let op kenmerken die bij heel veel bacteriën voorkomen.</li>
<li>Zijn celmembraan stulpt om de indringer heen.</li>
<li>De indringer zit nu in een blaasje in de cel.</li>
<li>Een <b>lysosoom</b>, een blaasje met enzymen, versmelt ermee.</li>
<li>De enzymen breken de indringer af.</li></ol>
<p>Ook dit is aspecifiek: de macrofaag eet elke bacterie op dezelfde manier. Daarom werkt de tweede linie meteen, ook bij een ziekteverwekker die je nooit eerder had.</p>`,
    meer: `<p>Een macrofaag die een indringer vindt, geeft signaalstoffen af. Daardoor ontstaat een <b>ontsteking</b>.</p>
<ul><li>Bloedvaatjes worden wijder: de plek wordt <b>rood</b> en <b>warm</b>.</li>
<li>De wand van de vaatjes wordt lek. Er komt vocht in het weefsel: de plek <b>zwelt</b>.</li>
<li>Door de lekke wand kunnen meer afweercellen naar de plek toe.</li></ul>
<p>Een ontsteking is dus geen schade door de bacterie, maar een reactie van je eigen afweer. Pus bestaat vooral uit dode granulocyten.</p>`
  },
  'a-opgegeten': { geen: 'Kijkopdracht bij een foto. Fagocytose is in de stap ervoor uitgelegd.' },
  'a-complement': {
    snap: `<p>Het <b>complement</b> is een groep eiwitten die altijd in je bloed zit. Ze doen niets, tot ze een bacterie tegenkomen. Dan zet het ene eiwit het volgende aan: een kettingreactie.</p>
<p>Dat heeft drie gevolgen.</p>
<div class="tabelvak"><table><thead><tr><th>wat</th><th>effect</th></tr></thead><tbody>
<tr><td>merken</td><td>eiwitten blijven op de bacterie zitten; een fagocyt pakt hem dan makkelijker vast</td></tr>
<tr><td>lokken</td><td>losse stukjes eiwit trekken fagocyten aan</td></tr>
<tr><td>gaten maken</td><td>een ring van eiwitten vormt een gat in het membraan</td></tr></tbody></table></div>
<p>Waarom barst de bacterie door zo'n gat? In de bacterie zijn meer stoffen opgelost dan erbuiten. Door osmose stroomt er water naar binnen.</p>`
  },
  'a-nk': {
    snap: `<p>NK staat voor <i>natural killer</i>. Let op het verschil met een macrofaag.</p>
<ul><li>Een macrofaag eet <b>indringers</b> op.</li>
<li>Een NK-cel doodt <b>eigen cellen</b> waar iets mis mee is.</li></ul>
<p>Waarom zou je eigen cellen doden? Een virus vermeerdert zich in een cel. Die cel is een virusfabriek geworden. Gaat de cel dood, dan stopt de fabriek.</p>
<p>De NK-cel heeft twee manieren.</p>
<ul><li><b>Perforine</b> maakt gaatjes in het membraan van de cel.</li>
<li>Een signaal voor <b>apoptose</b> laat de cel zichzelf netjes afbreken.</li></ul>`,
    meer: `<p>Bij <b>apoptose</b> ruimt een cel zichzelf op. Hij knipt zijn DNA en eiwitten in stukken en verpakt alles in blaasjes. Macrofagen eten die blaasjes op. Er lekt niets naar buiten, dus er komt geen ontsteking.</p>
<p>Apoptose is geen ongeluk, maar een programma dat in elke cel klaarligt. Je lichaam gebruikt het ook buiten de afweer. Bij een embryo zitten de vingers eerst aan elkaar vast. De cellen ertussen verdwijnen door apoptose.</p>`
  },

  /* ---------- Eigen of vreemd ---------- */
  'v-antigeen': {
    snap: `<p>Een antigeen is niet hetzelfde als een ziekteverwekker. Het is een <b>molecuul</b>, meestal een eiwit, waar de afweer op kan reageren. Eén bacterie heeft aan zijn buitenkant veel verschillende antigenen.</p>
<p>MHC-I werkt als een etalage. Elke cel met een kern maakt de hele dag eiwitten. Van die eiwitten zet hij steeds kleine stukjes in de etalage, aan de buitenkant van zijn membraan.</p>
<p>Afweercellen komen langs en bekijken de etalage. Zien ze alleen stukjes van eigen eiwitten, dan gebeurt er niets. De cel is gezond.</p>`,
    meer: `<p>De genen voor MHC-eiwitten hebben heel veel varianten. Bijna niemand heeft precies dezelfde combinatie, behalve een eeneiige tweeling.</p>
<p>Daarom is transplantatie lastig. De afweer van de ontvanger ziet de MHC-eiwitten op het nieuwe orgaan als vreemd en valt het aan: <b>afstoting</b>. Artsen zoeken een donor met MHC-eiwitten die er zoveel mogelijk op lijken, en geven medicijnen die de afweer remmen.</p>`
  },
  'v-virus': {
    snap: `<p>Een virus is geen cel. Het heeft geen ribosomen, geen stofwisseling en kan zelf niets maken. Het is een stukje erfelijk materiaal in een verpakking.</p>
<p>Om zich te vermeerderen moet het een cel binnengaan. Daar gebruikt het de ribosomen, de bouwstoffen en de energie van die cel.</p>
<p>Dat heeft twee gevolgen die je verderop nodig hebt.</p>
<ul><li>Zit het virus eenmaal in een cel, dan is het van buitenaf niet te zien. De afweer heeft een manier nodig om in cellen te 'kijken'.</li>
<li>Een virus heeft geen celwand en geen eigen ribosomen. Een antibioticum heeft dus niets om aan te pakken.</li></ul>`
  },
  'v-besmet': {
    snap: `<p>Het probleem: het virus zit binnen in de cel. Antistoffen en macrofagen komen daar niet.</p>
<p>De oplossing is de etalage van MHC-I.</p>
<ol><li>Het virus laat de cel viruseiwitten maken, met de ribosomen van de cel zelf.</li>
<li>De cel zet van <b>alles</b> wat hij maakt stukjes in de etalage. Dus ook van het viruseiwit.</li>
<li>Een afweercel die langskomt, ziet een stukje dat niet eigen is.</li></ol>
<p>De cel verraadt zo zelf dat hij besmet is. Hij kan er niets aan doen: het tonen gaat automatisch.</p>`
  },
  'v-vlag': {
    snap: `<p>Volg één eiwit van binnen naar de etalage.</p>
<ol><li>In het cytoplasma knipt de cel een deel van zijn eiwitten in korte stukjes.</li>
<li>De stukjes worden naar het endoplasmatisch reticulum (ER) gebracht.</li>
<li>Daar wordt elk stukje in een MHC-I-eiwit gelegd.</li>
<li>Een blaasje brengt het MHC-I met het stukje naar het celmembraan.</li></ol>
<p>De cel kiest niet welke eiwitten hij toont. Hij neemt een steekproef van alles wat er op dat moment gemaakt wordt. Maakt de cel viruseiwit, dan zit dat er vanzelf tussen.</p>`,
    voorkennis: [{ naar: '../eiwitten-in-de-cel/index.html', tekst: 'Eiwitten in de cel', waarom: 'Daar zie je de weg van een eiwit via het ER en blaasjes naar het celmembraan.' }]
  },
  'v-apc': {
    snap: `<p>Er zijn twee soorten etalages. Ze geven een andere boodschap.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>MHC-I</th><th>MHC-II</th></tr></thead><tbody>
<tr><td>op welke cellen</td><td>bijna alle cellen</td><td>alleen bepaalde afweercellen</td></tr>
<tr><td>toont stukjes van</td><td>wat de cel zelf <b>maakt</b></td><td>wat de cel heeft <b>opgegeten</b></td></tr>
<tr><td>boodschap</td><td>zo zie ik er vanbinnen uit</td><td>dit heb ik gevonden</td></tr></tbody></table></div>
<p>Een macrofaag of dendritische cel die een bacterie heeft opgegeten, is zelf niet ziek. Hij laat op MHC-II zien wat hij te pakken heeft. <b>Presenteren</b> betekent: laten zien.</p>`
  },

  /* ---------- Derde linie: verworven afweer ---------- */
  'd-keten': {
    snap: `<p>Geef elke cel in het schema een rol. Dan is de keten makkelijker te volgen.</p>
<div class="tabelvak"><table><thead><tr><th>cel</th><th>rol</th></tr></thead><tbody>
<tr><td>dendritische cel</td><td>de verkenner: vindt de indringer en brengt het bewijs</td></tr>
<tr><td>T-helpercel</td><td>de commandant: zet de anderen aan</td></tr>
<tr><td>B-cel</td><td>wordt na hulp een fabriek</td></tr>
<tr><td>plasmacel</td><td>de fabriek: maakt antistoffen</td></tr>
<tr><td>cytotoxische T-cel</td><td>de doder: ruimt besmette cellen op</td></tr>
<tr><td>geheugencel</td><td>het archief: onthoudt de indringer</td></tr></tbody></table></div>
<p>Het verschil met de eerste twee linies: deze afweer is <b>specifiek</b>. Elke T- en B-cel past op maar één antigeen.</p>`
  },
  'd-dendriet': {
    snap: `<p>Waarom reist de dendritische cel naar een lymfeknoop? Waarom wacht hij niet in de wond?</p>
<p>Van elke T-cel met een bepaalde receptor heb je er maar heel weinig. De kans dat precies de passende T-cel toevallig in je vinger is, is erg klein.</p>
<p>Een lymfeknoop is een ontmoetingsplaats. Er stromen voortdurend miljoenen T- en B-cellen doorheen. De dendritische cel gaat daar zitten met het antigeen op MHC-II. Vroeg of laat komt de passende T-cel langs.</p>
<p>Ben je ziek, dan delen daar veel afweercellen. Daarom voel je dan soms dikke 'klieren' in je hals.</p>`
  },
  'd-helper': {
    snap: `<p>Het werkt als sleutel en slot.</p>
<ul><li>Elke T-helpercel heeft één soort receptor. Die is door toeval ontstaan.</li>
<li>Samen hebben je T-cellen miljoenen verschillende receptoren. Voor bijna elk antigeen is er wel een die past.</li>
<li>Alleen de cel die past, wordt actief. De rest doet niets.</li></ul>
<p>De passende cel deelt zich vele malen. Zo ontstaat uit één cel een grote groep gelijke cellen.</p>
<p><b>Cytokinen</b> zijn signaalstoffen tussen afweercellen. Een T-helpercel doodt zelf niets. Hij geeft met cytokinen het startsein aan B-cellen en cytotoxische T-cellen.</p>`
  },
  'd-bcel': {
    snap: `<p>Een B-cel heeft antistoffen in zijn membraan zitten, als receptor. Daarmee bindt hij een antigeen dat los rondzweeft.</p>
<p>Een B-cel heeft <b>twee</b> signalen nodig voordat hij actief wordt.</p>
<ol><li>Het antigeen past op zijn receptor.</li>
<li>Een T-helpercel die hetzelfde antigeen herkent, geeft hem cytokinen.</li></ol>
<p>Die dubbele controle voorkomt dat B-cellen zomaar antistoffen gaan maken.</p>
<p><b>Kloonvorming</b>: de cel deelt zich vele malen. Alle dochtercellen zijn gelijk en maken dezelfde antistof.</p>
<p><b>Humoraal</b> komt van <i>humor</i>, vocht. De antistoffen werken in bloed en weefselvocht, dus tegen indringers <b>buiten</b> de cellen.</p>`
  },
  'd-plasma': {
    snap: `<p>Een plasmacel is een B-cel die is omgebouwd tot fabriek. Hij maakt duizenden antistoffen per seconde.</p>
<p>Antistoffen zijn eiwitten die de cel uit moeten. Zulke eiwitten worden gemaakt op de ribosomen van het <b>ruw ER</b>. Daarna gaan ze via het Golgi-systeem in blaasjes naar het membraan en verlaten de cel door exocytose.</p>
<p>Een cel die veel eiwit uitvoert, heeft dus veel ruw ER nodig. De bouw van de cel past bij zijn taak.</p>
<p>De meeste plasmacellen leven maar een paar dagen.</p>`,
    voorkennis: [{ naar: '../eiwitten-in-de-cel/index.html', tekst: 'Eiwitten in de cel', waarom: 'Daar zie je hoe een eiwit via ruw ER en Golgi-systeem de cel verlaat.' }]
  },
  'd-killer': {
    snap: `<p>De verworven afweer heeft twee takken.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>humorale respons</th><th>cellulaire respons</th></tr></thead><tbody>
<tr><td>uitgevoerd door</td><td>plasmacellen</td><td>cytotoxische T-cellen</td></tr>
<tr><td>wapen</td><td>antistoffen</td><td>direct contact met de cel</td></tr>
<tr><td>werkt tegen</td><td>indringers buiten cellen</td><td>cellen die besmet of afwijkend zijn</td></tr></tbody></table></div>
<p>Een cytotoxische T-cel herkent één bepaald vreemd stukje op MHC-I. Hij doodt de cel op dezelfde manier als een NK-cel: met perforine of een signaal voor apoptose.</p>
<p>Het verschil met de NK-cel: de cytotoxische T-cel is specifiek. Hij reageert op één antigeen.</p>`,
    voorkennis: [{ stap: 'v-besmet', tekst: 'Stap: Besmet', waarom: 'Daar staat hoe een besmette cel op MHC-I laat zien dat er een virus in zit.' }]
  },
  'd-geheugen': {
    snap: `<p>Als de indringer is opgeruimd, gaan de meeste actieve afweercellen dood. Een klein deel blijft over: de geheugencellen. Die leven jaren.</p>
<p>Wat is er bij een tweede besmetting anders?</p>
<ul><li>Er zijn nu <b>veel</b> cellen die op dit antigeen passen, niet maar een paar.</li>
<li>Ze worden <b>sneller</b> actief.</li></ul>
<p>De reactie komt daardoor in één of twee dagen op gang in plaats van na een week. De ziekteverwekker is weg voordat je er iets van merkt.</p>
<p>'Vaak' en niet 'altijd': sommige virussen, zoals het griepvirus, veranderen hun antigenen. De geheugencellen passen dan niet meer.</p>`
  },
  'd-hiv': {
    snap: `<p>Kijk in het schema wat er wegvalt als de T-helpercel ontbreekt.</p>
<ul><li>B-cellen krijgen hun tweede signaal niet. Er komen bijna geen antistoffen.</li>
<li>Cytotoxische T-cellen worden niet goed aangezet.</li></ul>
<p>De commandant is weg, dus beide takken vallen stil. De eerste en tweede linie werken nog wel, maar dat is niet genoeg.</p>
<p>Iemand met aids wordt ziek van schimmels en bacteriën waar een gezond lichaam geen last van heeft.</p>
<p>Houd de woorden uit elkaar: <b>hiv</b> is het virus. <b>Aids</b> is de ziekte die ontstaat als er te weinig T-helpercellen over zijn.</p>`,
    meer: `<p>Hiv-remmers blokkeren enzymen die het virus nodig heeft om zich te vermeerderen. Met een combinatie van middelen daalt de hoeveelheid virus in het bloed tot onder de meetgrens. Het aantal T-helpercellen herstelt. Iemand is dan ook niet meer besmettelijk voor anderen.</p>
<p>Genezen doet het niet. Het erfelijk materiaal van het virus zit ingebouwd in het DNA van een aantal cellen en kan daar jaren stil blijven. Stopt iemand met de medicijnen, dan komt het virus terug.</p>`
  },
  'd-hiv-foto': {
    snap: `<p>In een cel loopt de informatie normaal van DNA naar RNA naar eiwit.</p>
<p><b>Retro</b> betekent terug. Een retrovirus doet één stap omgekeerd.</p>
<ol><li>Het virus brengt RNA de cel in, samen met een eigen enzym.</li>
<li>Dat enzym maakt van het RNA een stuk DNA.</li>
<li>Het DNA wordt ingebouwd in het DNA van de cel.</li>
<li>De cel leest het af alsof het een eigen gen is, en maakt nieuwe virusdeeltjes.</li></ol>
<p>Het virus-DNA blijft in de cel zitten zolang die leeft. Een griepvirus bouwt niets in. Is de griep voorbij, dan is het virus weg.</p>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je de gewone richting: van DNA via RNA naar eiwit.' }]
  },

  /* ---------- Antistoffen en immuniteit ---------- */
  'i-antistof': {
    snap: `<p>Een antistof heeft de vorm van een Y. Aan elk van de twee armen zit dezelfde bindingsplaats. Eén antistof kan dus twee antigenen tegelijk vasthouden. Zo plakken bacteriën aan elkaar tot een klont.</p>
<p>Een antistof <b>doodt zelf niets</b>. Hij doet drie andere dingen.</p>
<ul><li><b>Blokkeren:</b> een virus dat vol antistoffen zit, kan niet meer aan een cel hechten.</li>
<li><b>Klonteren:</b> een klont is voor een fagocyt makkelijk op te eten.</li>
<li><b>Merken:</b> fagocyten en complement herkennen de steel van de Y en vallen aan.</li></ul>
<p>Het opruimen doet dus de tweede linie. De antistof wijst het doelwit aan.</p>`,
    meer: `<p>Er bestaan verschillende klassen antistoffen. De armen bepalen op welk antigeen ze passen. De steel bepaalt wat er daarna gebeurt.</p>
<div class="tabelvak"><table><thead><tr><th>klasse</th><th>waar</th><th>bijzonder</th></tr></thead><tbody>
<tr><td>IgM</td><td>bloed</td><td>de eerste die verschijnt</td></tr>
<tr><td>IgG</td><td>bloed en weefselvocht</td><td>de meeste; gaat door de placenta</td></tr>
<tr><td>IgA</td><td>slijm, tranen, moedermelk</td><td>beschermt de slijmvliezen</td></tr>
<tr><td>IgE</td><td>op mestcellen</td><td>speelt een rol bij allergie</td></tr></tbody></table></div>`
  },
  'i-eerste': {
    snap: `<p>Waarom duurt het dagen? Zet de stappen op een tijdlijn.</p>
<ol><li>Een dendritische cel neemt de indringer op en reist naar een lymfeknoop.</li>
<li>Daar moet de ene passende T-helpercel langskomen, en de ene passende B-cel.</li>
<li>Die paar cellen moeten zich delen tot het er duizenden zijn.</li>
<li>Pas dan zijn er genoeg plasmacellen om veel antistoffen te maken.</li></ol>
<p>Kijk bij stap 3 hoe weinig cellen er de eerste dagen zijn. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="eerste-keer"></div>
<p>In die tijd vermeerdert de ziekteverwekker zich gewoon door. Je wordt ziek.</p>
<p>Let bij de grafiek met de antistoffen op de verticale as. Elke stap omhoog is tien keer zoveel. Een lijn die twee stappen stijgt, betekent dus honderd keer zoveel antistoffen.</p>`
  },
  'i-tweede': {
    snap: `<p>Vergelijk de twee lijnen in de grafiek.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>eerste keer</th><th>tweede keer</th></tr></thead><tbody>
<tr><td>antistoffen stijgen na</td><td>ongeveer een week</td><td>één of twee dagen</td></tr>
<tr><td>hoeveelheid</td><td>weinig</td><td>veel meer</td></tr>
<tr><td>ziek</td><td>ja</td><td>meestal niet</td></tr></tbody></table></div>
<p>De naam bestaat uit twee delen.</p>
<ul><li><b>Natuurlijk:</b> het kwam door een echte besmetting.</li>
<li><b>Actief:</b> je lichaam heeft de antistoffen en geheugencellen zelf gemaakt.</li></ul>`,
    voorkennis: [{ stap: 'd-geheugen', tekst: 'Stap: Geheugencellen', waarom: 'Daar staat waarom geheugencellen sneller en met meer zijn.' }]
  },
  'i-vaccin': {
    snap: `<p>Een vaccin is een oefenwedstrijd. De afweer reageert op <b>antigenen</b>. Of die aan een gevaarlijke ziekteverwekker vastzitten of niet, maakt voor de afweer niets uit.</p>
<ol><li>Het vaccin brengt antigenen in je lichaam, zonder de ziekte.</li>
<li>Je afweer doorloopt de hele eerste reactie.</li>
<li>Er blijven geheugencellen over.</li>
<li>Komt later de echte ziekteverwekker, dan is dat voor je afweer 'de tweede keer'.</li></ol>
<p>Bij een vaccin met alleen de <b>code</b> maken je eigen cellen een tijdje één eiwit van de ziekteverwekker. Op dat eiwit reageert je afweer.</p>
<p><b>Kunstmatig:</b> toegediend door mensen. <b>Actief:</b> je maakt zelf de geheugencellen.</p>`,
    meer: `<p>Een vaccin beschermt ook mensen die het niet hebben gehad. Een ziekteverwekker moet van mens op mens springen. Zijn bijna alle mensen om een zieke heen immuun, dan vindt de ziekteverwekker geen nieuwe gastheer. De ziekte dooft uit.</p>
<p>Dat heet <b>groepsimmuniteit</b>. Het beschermt bijvoorbeeld baby's die nog te jong zijn voor een vaccin. Hoe besmettelijker de ziekte, hoe meer mensen immuun moeten zijn. Bij mazelen is dat ongeveer 95%.</p>`
  },
  'i-antiserum': {
    snap: `<p><b>Passief</b> betekent: je krijgt de antistoffen, je maakt ze niet zelf.</p>
<p>Dat heeft een voordeel en een nadeel.</p>
<ul><li><b>Voordeel:</b> de antistoffen werken meteen. Je hoeft geen week te wachten.</li>
<li><b>Nadeel:</b> je eigen B-cellen zijn niet actief geworden. Er zijn geen plasmacellen en geen geheugencellen. Antistoffen zijn eiwitten en worden in een paar weken afgebroken. Dan is de bescherming weg.</li></ul>
<p>Een antiserum is nuttig als er geen tijd is, bijvoorbeeld na een slangenbeet. Een baby krijgt antistoffen via de placenta en de moedermelk. Die beschermen hem in de eerste maanden, terwijl zijn eigen afweer nog op gang komt.</p>`
  },

  /* ---------- Een bloedtest lezen ---------- */
  'b-virus': {
    snap: `<p>Het bijzondere aan dit virus is <b>welke</b> cellen het kiest: B-cellen. Dat zijn zelf afweercellen.</p>
<ol><li>Het virus gaat een B-cel in.</li>
<li>De besmette B-cel toont viruseiwit op MHC-I.</li>
<li>Cytotoxische T-cellen herkennen dat en delen zich massaal.</li>
<li>Ze doden de besmette B-cellen.</li></ol>
<p>De grote lymfocyten op de foto zijn vooral zulke actieve T-cellen. Lymfeknopen zwellen op, omdat daar veel cellen delen.</p>`,
    meer: `<p>De meeste volwassenen hebben het virus ooit gehad. Vaak gebeurt dat als klein kind, met weinig klachten. Word je pas als puber of volwassene besmet, dan krijg je vaker de ziekte van Pfeiffer.</p>
<p>Het virus hoort bij de <b>herpesvirussen</b>. Die blijven na de infectie in rust in het lichaam. Bij dit virus ligt het DNA los in de kern van een paar B-cellen. Dat is anders dan bij hiv, dat zijn DNA in dat van de cel inbouwt.</p>`,
    voorkennis: [{ stap: 'd-killer', tekst: 'Stap: De cytotoxische T-cel', waarom: 'Daar zie je hoe een besmette cel wordt gedood.' }]
  },
  'b-verloop': {
    snap: `<p>Denk aan een val. Eerst heb je een blauwe plek én een wondje. De blauwe plek verdwijnt. Het litteken blijft.</p>
<div data-uh-anim="blauwe-plek"></div>
<p><b>IgM</b> lijkt op de blauwe plek: zie je het, dan is het kort geleden. <b>IgG</b> lijkt op het litteken: het zegt dat het gebeurd is, maar niet wanneer.</p>`,
    meer: `<p>Een B-cel maakt eerst altijd IgM. Dat bestaat uit <b>vijf</b> Y-vormen aan elkaar. Met hulp van een T-helpercel stapt de B-cel daarna over op IgG. De armen blijven gelijk, dus het past op hetzelfde antigeen. Alleen de steel verandert.</p>
<p>Omdat de steel verschilt, kan een laboratorium IgM en IgG apart meten.</p>`
  },
  'b-elisa': {
    snap: `<p>De truc is het <b>spoelen</b>. Na elke stap blijft alleen over wat vastzit.</p>
<ol><li>Het antigeen zit vast aan het putje.</li>
<li>De antistof uit het bloed zit vast aan het antigeen.</li>
<li>De tweede antistof zit vast aan de eerste.</li>
<li>Het enzym zit vast aan de tweede antistof.</li></ol>
<p>Ontbreekt schakel 2, dan kan ook de rest niet blijven zitten. Er is dan geen enzym en dus geen kleur.</p>`,
    meer: `<p>Deze test heet <b>ELISA</b>. Eén enzym kan steeds opnieuw een molecuul omzetten. Zo geeft een klein beetje antistof toch een zichtbare kleur: het signaal wordt versterkt.</p>
<p>Kies je een tweede antistof die alleen op de steel van IgM past, dan meet je IgM. Past hij op de steel van IgG, dan meet je IgG. Met een ander antigeen op de bodem test je op een andere ziekte.</p>`
  },
  'b-plaat': { geen: 'Foto bij de stap ervoor; daar staan de hulpteksten.' },
  'b-ebna': {
    snap: `<p>Waarom komen deze antistoffen zo laat? Een antistof ontstaat pas als de afweer het antigeen te zien krijgt.</p>
<ul><li>Het eiwit van de <b>mantel</b> zit aan de buitenkant van het virus. Dat ziet de afweer meteen.</li>
<li><b>EBNA</b> zit in de kern van besmette B-cellen. Het komt pas vrij als veel van die cellen dood zijn.</li></ul>
<p>Antistoffen tegen EBNA betekenen dus: de infectie is al een paar maanden oud.</p>`
  },
  'b-lezen': {
    snap: `<p>Lees de drie putjes in een vaste volgorde.</p>
<ol><li><b>IgG tegen de mantel.</b> Negatief? Dan is er waarschijnlijk nooit een infectie geweest.</li>
<li><b>EBNA.</b> Positief? Dan was de infectie maanden of jaren geleden.</li>
<li><b>IgM.</b> Positief, en EBNA negatief? Dan is de infectie van nu of kort geleden.</li></ol>
<p>Past het patroon nergens bij, dan is de uitslag onduidelijk. Zet bij Vrij proberen de schuif maar eens op week 8.</p>`
  },
  'b-grenzen': {
    snap: `<p>Een test meet <b>antistoffen</b>, niet het virus en niet hoe ziek je bent. Vergelijk:</p>
<div class="tabelvak"><table><thead><tr><th>de test zegt</th><th>de test zegt niet</th></tr></thead><tbody>
<tr><td>Er zijn antistoffen.</td><td>Hoe ziek iemand is.</td></tr>
<tr><td>Het patroon past bij nu of vroeger.</td><td>Of deze klachten door dit virus komen.</td></tr>
<tr><td>Er is niets gevonden.</td><td>Dat er over twee weken ook niets is.</td></tr></tbody></table></div>`,
    meer: `<p>Een test kan zich op twee manieren vergissen.</p>
<ul><li><b>Vals-positief:</b> wel kleur, maar geen infectie. Bijvoorbeeld als een antistof tegen een ander virus ook een beetje past.</li>
<li><b>Vals-negatief:</b> geen kleur, maar wel een infectie. Bijvoorbeeld als het bloed te vroeg is afgenomen.</li></ul>
<p>Door drie antistoffen tegelijk te meten, vallen zulke fouten eerder op.</p>`
  },

  /* ---------- Resistentie en allergie ---------- */
  'r-antibiotica': {
    snap: `<p>Een antibioticum pakt iets aan dat een bacterie <b>wel</b> heeft en een menselijke cel <b>niet</b>. Daarom doodt het de bacterie en niet jou.</p>
<div class="tabelvak"><table><thead><tr><th>doelwit</th><th>bacterie</th><th>menselijke cel</th><th>virus</th></tr></thead><tbody>
<tr><td>celwand</td><td>ja</td><td>nee</td><td>nee</td></tr>
<tr><td>eigen ribosomen</td><td>ja, met een andere bouw dan de onze</td><td>ja</td><td>nee</td></tr></tbody></table></div>
<p>Een virus heeft geen celwand en geen eigen ribosomen. Het gebruikt die van jouw cellen. Er is dus niets waar het antibioticum op kan werken.</p>
<p>Verkoudheid en griep komen door virussen. Een antibioticum helpt daar niet tegen.</p>`,
    meer: `<p>In 1928 zag Alexander Fleming dat rond een schimmel op zijn kweekplaat geen bacteriën groeiden. De schimmel maakte een stof die bacteriën doodt: penicilline.</p>
<p>Penicilline remt het enzym waarmee een bacterie zijn celwand opbouwt. Bij het delen krijgt de bacterie een zwakke wand. Door osmose stroomt er water naar binnen en de bacterie barst.</p>
<p>Een antibioticum doodt ook nuttige bacteriën in je darm. Daarom krijg je er soms diarree van.</p>`
  },
  'r-resistentie': {
    snap: `<p>Een veelgemaakte denkfout: 'de bacterie went aan het antibioticum'. Dat klopt niet. Een bacterie wordt niet resistent <b>door</b> het antibioticum. De resistente bacterie was er al.</p>
<ol><li>In een groep van miljoenen bacteriën is er door een toevallige mutatie één resistent.</li>
<li>Het antibioticum doodt alle gevoelige bacteriën.</li>
<li>De resistente bacterie heeft nu alle ruimte en al het voedsel. Hij deelt zich.</li>
<li>Na een tijd is de hele groep resistent.</li></ol>
<p>Het antibioticum <b>selecteert</b>. Dit is natuurlijke selectie, in een paar dagen.</p>
<p>Niet de mens wordt resistent, maar de bacterie.</p>`,
    meer: `<p>Een <b>plasmide</b> is een klein ringetje DNA, los van het gewone DNA van de bacterie. Er kan een gen voor resistentie op liggen.</p>
<p>Een bacterie kan een kopie van een plasmide doorgeven aan een andere bacterie, zelfs aan een andere soort. Resistentie hoeft dus niet steeds opnieuw door mutatie te ontstaan. Ze kan zich ook van bacterie naar bacterie verspreiden.</p>
<p>Daarom zijn artsen zuinig met antibiotica. Hoe vaker een middel wordt gebruikt, hoe vaker resistente bacteriën een voordeel krijgen.</p>`
  },
  'r-pollen': { geen: 'Kijkopdracht bij een foto. Wat een allergeen in het lichaam doet, staat in de twee stappen erna.' },
  'r-eerste': {
    snap: `<p>Een allergie is een afweerreactie op iets <b>onschuldigs</b>, zoals stuifmeel.</p>
<p>Het eerste contact is alleen voorbereiding.</p>
<ol><li>B-cellen reageren op het allergeen alsof het een ziekteverwekker is.</li>
<li>Plasmacellen maken een bijzondere klasse antistoffen: IgE.</li>
<li>Het IgE gaat met zijn steel op <b>mestcellen</b> zitten. Die liggen in je huid en slijmvliezen.</li></ol>
<p>De mestcellen staan nu op scherp, met de armen van het IgE naar buiten. Maar er gebeurt nog niets.</p>
<p>Daarom krijg je nooit een allergische reactie bij het allereerste contact met een stof.</p>`
  },
  'r-tweede': {
    snap: `<p>Bij het tweede contact gaat het snel.</p>
<ol><li>Het allergeen bindt aan het IgE dat al op de mestcel zat.</li>
<li>De mestcel leegt in één keer zijn blaasjes met <b>histamine</b>: exocytose.</li>
<li>Histamine werkt op de cellen in de buurt.</li></ol>
<div class="tabelvak"><table><thead><tr><th>histamine zorgt voor</th><th>je merkt</th></tr></thead><tbody>
<tr><td>wijdere, lekke bloedvaatjes</td><td>roodheid en zwelling</td></tr>
<tr><td>meer slijm</td><td>een loopneus, tranende ogen</td></tr>
<tr><td>prikkeling van zenuwuiteinden</td><td>jeuk</td></tr></tbody></table></div>
<p>Het is eigenlijk een ontsteking op de verkeerde plek, tegen iets dat geen gevaar is.</p>`,
    meer: `<p>Een tablet tegen hooikoorts bevat een <b>antihistaminicum</b>. Die stof bezet de receptoren voor histamine. Histamine komt nog wel vrij, maar kan niet meer binden.</p>
<p>Soms reageren mestcellen in het hele lichaam tegelijk, bijvoorbeeld na een wespensteek of het eten van pinda's. Overal worden bloedvaten wijd en lek. De bloeddruk daalt sterk en de keel kan opzwellen. Dat is levensgevaarlijk. Een injectie met adrenaline maakt de bloedvaten nauwer en de luchtwegen wijder.</p>`,
    voorkennis: [{ stap: 'r-eerste', tekst: 'Stap: Eerste contact', waarom: 'Daar staat hoe het IgE op de mestcellen terecht is gekomen.' }]
  },

  /* ---------- Auto-immuunziekten en kanker ---------- */
  'k-leren': {
    snap: `<p>Receptoren ontstaan door toeval. Dat is handig, want zo is er voor elk antigeen wel een. Maar er ontstaan ook receptoren die op een <b>eigen</b> eiwit passen. Die zijn gevaarlijk.</p>
<p>Daarom doen jonge afweercellen eerst 'examen'.</p>
<ol><li>Jonge T-cellen rijpen in de thymus, jonge B-cellen in het beenmerg.</li>
<li>Daar krijgen ze eigen eiwitten te zien.</li>
<li>Reageert een cel sterk op een eigen eiwit, dan krijgt hij het signaal voor apoptose.</li>
<li>Alleen cellen die niet op eigen eiwit reageren, mogen het bloed in.</li></ol>
<p>De <b>thymus</b> is een orgaan achter je borstbeen. Bij kinderen is hij groot, bij volwassenen wordt hij kleiner.</p>`,
    meer: `<p>De selectie in de thymus is streng. Van alle jonge T-cellen haalt maar een paar procent het einde.</p>
<p>Er zijn twee toetsen. Een T-cel moet de MHC-eiwitten van het eigen lichaam kunnen herkennen, anders kan hij nooit een antigeen 'lezen'. Maar hij mag niet reageren op een eigen stukje eiwit in dat MHC. Te zwak en te sterk worden dus allebei afgekeurd.</p>`
  },
  'k-auto': {
    snap: `<p><b>Auto</b> betekent zelf. Bij een auto-immuunziekte valt de afweer een eigen eiwit aan alsof het vreemd is.</p>
<p>Welke ziekte ontstaat, hangt af van de cellen waar dat eiwit op zit.</p>
<div class="tabelvak"><table><thead><tr><th>aangevallen</th><th>ziekte</th></tr></thead><tbody>
<tr><td>bètacellen in de alvleesklier</td><td>diabetes type 1</td></tr>
<tr><td>myeline om zenuwcellen</td><td>multiple sclerose (MS)</td></tr>
<tr><td>weefsel in de gewrichten</td><td>reuma</td></tr></tbody></table></div>
<p>Een auto-immuunziekte is niet besmettelijk: er is geen ziekteverwekker. Medicijnen remmen vaak de hele afweer. De patiënt wordt daardoor wel vatbaarder voor infecties.</p>`,
    voorkennis: [{ naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je wat er met de glucose in het bloed gebeurt als de bètacellen weg zijn.' }]
  },
  'k-kanker-foto': {
    snap: `<p>Een kankercel is een eigen cel. Hoe kan de afweer hem dan herkennen?</p>
<ol><li>Een kankercel heeft mutaties in zijn DNA.</li>
<li>Door die mutaties maakt hij eiwitten die iets anders zijn dan normaal.</li>
<li>Stukjes van die eiwitten komen op MHC-I, net als bij elk ander eiwit.</li>
<li>Voor een cytotoxische T-cel ziet zo'n stukje er vreemd uit. Hij valt aan.</li></ol>
<p>Je afweer ruimt op deze manier waarschijnlijk regelmatig afwijkende cellen op. Een tumor ontstaat pas als cellen een manier vinden om aan de afweer te ontsnappen.</p>`,
    voorkennis: [{ stap: 'v-besmet', tekst: 'Stap: Besmet', waarom: 'Daar staat hoe een cel op MHC-I laat zien welke eiwitten hij maakt.' }]
  },
  'k-rem': {
    snap: `<p>Een T-cel heeft een eiwit in zijn membraan dat als <b>rem</b> werkt. Drukt een passend eiwit van een andere cel erop, dan stopt de T-cel met aanvallen.</p>
<p>Dat is nuttig. Zo stopt een afweerreactie als het werk gedaan is, en blijven gezonde cellen gespaard.</p>
<p>Sommige kankercellen zetten zelf het eiwit dat op de rem drukt in hun membraan. Een T-cel die wil aanvallen, valt stil.</p>
<p>Het medicijn is een antistof die op de rem past en hem afdekt. De kankercel kan er niet meer bij. De T-cel blijft actief.</p>
<p>Het medicijn doodt de kankercel dus niet zelf. Het laat de eigen afweer weer zijn werk doen.</p>`,
    meer: `<p>De rem is er niet voor niets. Dek je hem af, dan remmen T-cellen ook niet meer bij gezonde cellen. Patiënten kunnen daardoor ontstekingen krijgen in de darm, de huid of de lever. Die lijken op een auto-immuunziekte.</p>
<p>De ontdekkers van deze remmen, James Allison en Tasuku Honjo, kregen in 2018 de Nobelprijs. De behandeling werkt goed bij een deel van de patiënten, onder meer bij sommige vormen van huidkanker en longkanker.</p>`
  },
  'k-aanpassen': {
    snap: `<p>Volg de T-cellen door het lab.</p>
<ol><li>Er wordt bloed afgenomen. De T-cellen worden eruit gehaald.</li>
<li>In het lab krijgen ze een nieuw gen. Een onschadelijk gemaakt virus brengt dat gen de cel in.</li>
<li>Het gen bevat de code voor een receptor die past op een eiwit van de kankercel.</li>
<li>De T-cel leest het gen af, maakt de receptor en zet hem in zijn membraan.</li>
<li>De cellen delen tot er honderden miljoenen zijn.</li></ol>
<p>Het zijn de eigen cellen van de patiënt. Ze worden daarom niet afgestoten.</p>`,
    voorkennis: [{ naar: '../dna-veranderen/index.html', tekst: 'DNA veranderen en veredelen', waarom: 'Daar zie je hoe je een gen in een cel kunt brengen.' }]
  },
  'k-terug': {
    snap: `<p>De aangepaste T-cellen zijn een <b>levend medicijn</b>. Een gewoon medicijn wordt afgebroken en is dan weg. Deze cellen binden aan kankercellen, doden ze en delen zich daarna verder in het lichaam.</p>
<p>Dat is ook het risico. Zijn er heel veel T-cellen tegelijk actief, dan geven ze samen een enorme hoeveelheid cytokinen af. De patiënt kan hoge koorts krijgen en de bloeddruk kan sterk dalen. Daarom blijft hij na de behandeling in het ziekenhuis.</p>
<p>De behandeling werkt vooral bij sommige vormen van bloedkanker. Bij een vaste tumor komen T-cellen er moeilijker in. Ook is het lastig een eiwit te vinden dat alleen op de kankercellen zit.</p>`
  },

  vervolg: [
    { naar: '../bloedgroepen/index.html', tekst: 'Bloedgroepen en transplantatie', waarom: 'Daar pas je antigenen en antistoffen toe op bloedtransfusie en afstoting.' },
    { naar: '../haarvaten/index.html', tekst: 'Haarvaten, lymfe en stolling', waarom: 'Daar zie je hoe lymfe ontstaat en langs de lymfeknopen stroomt.' }
  ]
};
