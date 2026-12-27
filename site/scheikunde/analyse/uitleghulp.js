/* Analysetechnieken — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js.
   De voorbeelden gebruiken met opzet andere stoffen en getallen dan de oefenvragen. */
import '../../gedeeld/uitleghulp.js';
import { buigAnimatie } from './afbuigen.js';
import { straatAnimatie } from './winkelstraat.js';
import { wisselAnimatie } from './wisselgeld.js';

/* Animaties (issue #2266). Wisselgeld gebruikt dezelfde getallen als de hulptekst eronder. */
buigAnimatie('afbuigen');
straatAnimatie('winkelstraat');
wisselAnimatie('wisselgeld');

export const HULP = {
  'ms-apparaat': {
    snap: `<p>Een massaspectrometer is een weegschaal voor losse moleculen. Hij doet vier dingen achter elkaar:</p>
<ol><li><b>Laden.</b> Een snel elektron slaat een elektron uit het molecuul. Het molecuul is nu een positief ion.</li>
<li><b>Breken.</b> Door de klap vallen veel ionen in stukken uiteen.</li>
<li><b>Sorteren.</b> Het apparaat sorteert alle positieve ionen op massa.</li>
<li><b>Tellen.</b> Een detector telt hoeveel ionen er van elke massa zijn.</li></ol>
<p>Het spectrum is een staafdiagram. Op de horizontale as staat de massa van het ion, op de verticale as hoe vaak dat ion voorkomt.</p>
<p>m/z betekent: massa gedeeld door lading. De lading is bijna altijd 1+. Dan is m/z gewoon de massa van het ion in u.</p>`,
    meer: `<p>Hoe sorteer je ionen op massa? Met een magneetveld.</p>
<p>De ionen worden eerst versneld en vliegen dan door een magneetveld. Dat veld buigt hun baan af. Een licht ion wordt sterk afgebogen, een zwaar ion weinig. Vergelijk het met de wind: een pingpongbal waait verder uit koers dan een voetbal.</p>
<div data-uh-anim="afbuigen"></div>
<p>Elke massa komt dus op een andere plek uit. Door het veld langzaam te veranderen komen de massa's één voor één bij de detector.</p>
<p>Belangrijk voor het lezen van een spectrum: het apparaat ziet alleen <b>geladen</b> deeltjes. Breekt een ion in twee stukken, dan houdt één stuk de lading. Het andere stuk is neutraal en onzichtbaar. Je ziet het alleen terug als een verschil in massa.</p>`,
    voorkennis: [{ naar: '../deeltjeslab.html', tekst: 'Atomen en ionen', waarom: 'Daar herhaal je wat een ion is en hoe een atoom een lading krijgt.' }]
  },
  'ms-molecuulpiek': {
    snap: `<p>Twee pieken hebben een naam. Ze worden vaak door elkaar gehaald.</p>
<div class="tabelvak"><table><thead><tr><th>Naam</th><th>Plaats</th><th>Betekenis</th></tr></thead><tbody>
<tr><td>molecuulpiek</td><td>meest rechts</td><td>massa van het hele molecuul</td></tr>
<tr><td>basispiek</td><td>de hoogste</td><td>het ion dat het meest voorkomt</td></tr></tbody></table></div>
<p>De molecuulpiek staat rechts, omdat een brokstuk nooit zwaarder kan zijn dan het hele molecuul.</p>
<p>Voorbeeld met methanol, CH₃OH. De molecuulmassa is 12 + 4 × 1 + 16 = 32 u. De molecuulpiek staat dus bij m/z = 32. De hoogste piek staat bij 31: dat is het molecuul dat één H-atoom kwijt is.</p>
<p>De molecuulpiek is vaak laag. Veel moleculen breken meteen. Kijk dus niet naar de hoogte, maar naar de plaats.</p>`,
    meer: `<p>Vlak rechts van de molecuulpiek staat vaak nog een heel klein piekje, één massa-eenheid hoger. Dat is geen vervuiling.</p>
<p>Ongeveer 1,1% van alle koolstofatomen is koolstof-13 in plaats van koolstof-12. Een molecuul met zo'n atoom is 1 u zwaarder.</p>
<p>Hoe meer C-atomen in het molecuul, hoe groter de kans dat er één koolstof-13 bij zit. Een molecuul met zes C-atomen geeft een piekje van ongeveer 6 × 1,1% ≈ 7% van de molecuulpiek. Uit de hoogte van dat piekje kun je dus schatten hoeveel C-atomen het molecuul heeft.</p>
<p>Bij het aflezen van de molecuulmassa negeer je dit piekje. Je neemt de piek die bij de meest voorkomende isotopen hoort.</p>`
  },
  'ms-fragmenten': {
    snap: `<p>Je ziet in het spectrum alleen het stuk dat de lading houdt. Het stuk dat is afgebroken, vind je met een aftreksom.</p>
<p class="uh-som">massa afgebroken stuk = molecuulpiek − piek van het fragment</p>
<p>Daarna zoek je welk groepje atomen die massa heeft. Dat reken je zelf uit met C = 12, H = 1 en O = 16:</p>
<ul><li>CH₃ = 12 + 3 = 15</li>
<li>OH = 16 + 1 = 17</li>
<li>C₂H₅ = 24 + 5 = 29</li></ul>
<p>Voorbeeld: pentaan, C₅H₁₂, heeft de molecuulpiek bij 72. Er is een piek bij 57. Het verschil is 72 − 57 = 15: er is een CH₃-groep afgebroken. Er is ook een piek bij 43. Het verschil is 29: daar is een C₂H₅-groep afgebroken.</p>`,
    meer: `<p>Een molecuul breekt niet op een willekeurige plek. Het breekt het vaakst daar waar een stabiel ion ontstaat. Daarom heeft elke stof zijn eigen vaste patroon.</p>
<p>Zo kun je isomeren uit elkaar houden. Neem pentaan-2-on en pentaan-3-on. Allebei C₅H₁₀O, allebei een molecuulpiek bij 86.</p>
<ul><li>Pentaan-2-on is CH₃–CO–C₃H₇. Het breekt naast de C=O en geeft CH₃CO⁺ bij m/z = 43.</li>
<li>Pentaan-3-on is C₂H₅–CO–C₂H₅. Het geeft C₂H₅CO⁺ bij m/z = 57.</li></ul>
<p>De hoogste piek verraadt dus waar de C=O-groep zit.</p>
<p>In een laboratorium vergelijkt een computer het gemeten patroon met een bibliotheek van honderdduizenden spectra.</p>`,
    voorkennis: [{ stap: 'ms-molecuulpiek', tekst: 'Molecuulpiek en basispiek', waarom: 'Daar staat hoe je de molecuulpiek vindt.' }]
  },
  'ms-halogenen': {
    snap: `<p>In het periodiek systeem staat bij chloor de massa 35,5 u. Toch zie je in een massaspectrum nooit een piek die bij 35,5 hoort.</p>
<p>Dat komt doordat 35,5 een <b>gemiddelde</b> is. Geen enkel chlooratoom weegt 35,5 u. Elk atoom is óf chloor-35 óf chloor-37. Een massaspectrometer weegt de moleculen één voor één. Hij ziet dus twee soorten moleculen: lichte en zware.</p>
<p>Van elke vier chlooratomen zijn er ongeveer drie chloor-35 en één chloor-37. De lichte piek is daarom drie keer zo hoog.</p>
<p>Voorbeeld: chloorbenzeen, C₆H₅Cl. Met chloor-35 is de massa 112, met chloor-37 is ze 114. Je ziet pieken bij 112 en 114, in de verhouding 3 : 1.</p>
<p>Zo'n tweeling van pieken, 2 uit elkaar, is de vingerafdruk van chloor of broom.</p>`,
    meer: `<p>Zitten er <b>twee</b> chlooratomen in een molecuul, dan zijn er drie mogelijkheden. Je vindt de verhouding met kansrekening. De kans op chloor-35 is ¾, op chloor-37 is ¼.</p>
<div class="tabelvak"><table><thead><tr><th>Combinatie</th><th>Extra massa</th><th>Kans</th></tr></thead><tbody>
<tr><td>35 en 35</td><td>0</td><td>9/16</td></tr>
<tr><td>35 en 37</td><td>+2</td><td>6/16</td></tr>
<tr><td>37 en 37</td><td>+4</td><td>1/16</td></tr></tbody></table></div>
<p>Zo reken je: twee keer chloor-35 is ¾ × ¾ = 9/16. Twee keer chloor-37 is ¼ × ¼ = 1/16. Eén van elk kan op twee manieren: 2 × ¾ × ¼ = 6/16.</p>
<p>Je ziet dus drie pieken, steeds 2 uit elkaar, in de verhouding 9 : 6 : 1.</p>
<p>Bij twee broomatomen is de kans op elke isotoop ongeveer ½. Dan wordt de verhouding 1 : 2 : 1. Uit het patroon lees je dus af welk halogeen het is én hoeveel atomen ervan in het molecuul zitten.</p>`,
    voorkennis: [{ naar: '../periodiek-systeem/index.html', tekst: 'Periodiek systeem: ontstaan en grenzen', waarom: 'Bij Isotopen en atoommassa zie je hoe de gemiddelde massa van chloor ontstaat.' }]
  },
  'ir-spectrum': {
    snap: `<p>Zie een binding tussen twee atomen als een veertje met aan elke kant een balletje. Zo'n veertje trilt in zijn eigen tempo, zoals een stemvork zijn eigen toon heeft.</p>
<p>Infrarood licht dat precies hetzelfde tempo heeft, wordt door de binding opgenomen. Ander infrarood licht gaat er gewoon doorheen.</p>
<p>Zo lees je het spectrum:</p>
<ul><li>De <b>verticale as</b> zegt hoeveel licht erdoor komt. Bovenaan: alles. Een <b>dal</b> betekent: hier is licht opgenomen.</li>
<li>De <b>horizontale as</b> is het golfgetal in cm⁻¹. Let op: de getallen lopen van hoog (links) naar laag (rechts).</li></ul>
<p>Je zoekt dus niet naar pieken, maar naar dalen. Bij elk dal lees je het golfgetal af en zoek je in Binas welke binding daarbij hoort.</p>`,
    meer: `<p>Het golfgetal is het aantal golven dat in één centimeter past. Een hoog golfgetal betekent een korte golflengte en veel energie.</p>
<p>Waarom trilt de ene binding sneller dan de andere? Twee dingen bepalen dat, net als bij een echte veer:</p>
<ul><li><b>De sterkte van de binding.</b> Een stijve veer trilt sneller. Een dubbele binding is stijver dan een enkele. Daarom ligt C=O (rond 1700 cm⁻¹) hoger dan C–O (rond 1100 cm⁻¹).</li>
<li><b>De massa van de atomen.</b> Lichte balletjes trillen sneller. Bindingen met het lichte H-atoom (C–H, O–H, N–H) liggen daarom het hoogst, rond 3000 cm⁻¹ en hoger.</li></ul>
<p>Het gebied onder ongeveer 1500 cm⁻¹ staat vol dalen van trillingen van het hele molecuul. Dat deel is voor elke stof anders en heet het vingerafdrukgebied.</p>`
  },
  'ir-groepen': {
    snap: `<p>Je hoeft maar twee vragen te stellen. Kijk steeds eerst op dezelfde twee plekken in het spectrum.</p>
<ol><li>Staat er een scherp, diep dal rond 1700 cm⁻¹? Dan is er een C=O.</li>
<li>Staat er een breed dal boven 2500 cm⁻¹? Dan is er een O–H.</li></ol>
<div class="tabelvak"><table><thead><tr><th>C=O?</th><th>O–H?</th><th>Soort stof</th></tr></thead><tbody>
<tr><td>nee</td><td>ja</td><td>alcohol</td></tr>
<tr><td>ja</td><td>nee</td><td>keton of ester</td></tr>
<tr><td>ja</td><td>ja, heel breed</td><td>carbonzuur</td></tr></tbody></table></div>
<p>Het dal van C–H rond 2900 cm⁻¹ staat in bijna elk spectrum. Daar heb je voor deze vraag niets aan.</p>
<p><b>Scherp</b> is een smal dal, als een inkeping. <b>Breed</b> is een dal dat honderden cm⁻¹ beslaat, als een kom.</p>`,
    meer: `<p>Waarom is het dal van O–H zo breed en dat van C=O zo scherp?</p>
<p>Dat komt door <b>waterstofbruggen</b>. Een O–H-groep trekt aan de O-atomen van moleculen in de buurt. Dat maakt de O–H-binding zelf een beetje zwakker, en de trilling dus een beetje trager.</p>
<p>In een vloeistof zit niet elk molecuul even stevig aan zijn buren vast. Elk molecuul trilt daardoor op een net ander golfgetal. Al die dalen naast elkaar vormen samen één brede kom.</p>
<p>Carbonzuren gaan nog verder. Twee zuurmoleculen binden als paar aan elkaar met twee sterke waterstofbruggen. De O–H-trilling zakt daardoor zo ver, dat het dal over dat van C–H heen valt.</p>
<p>Een C=O-groep heeft geen H om zo'n brug mee te vormen. Die trilt in elk molecuul bijna gelijk: een scherp dal.</p>`,
    voorkennis: [{ stap: 'ir-spectrum', tekst: 'Infraroodspectroscopie', waarom: 'Daar staat hoe je een dal in een IR-spectrum afleest.' }]
  },
  'colorimetrie': {
    snap: `<p>Thee die lang heeft getrokken is donkerder dan slappe thee. Hoe meer gekleurde stof, hoe minder licht erdoor komt. Een colorimeter meet dat met een getal: de extinctie E.</p>
<p>Je werkt in twee rondes.</p>
<ol><li><b>IJken.</b> Je maakt zelf een paar oplossingen waarvan je de concentratie weet. Van elke oplossing meet je E. Je zet de punten in een grafiek en trekt er een rechte lijn door: de ijklijn.</li>
<li><b>Meten.</b> Je meet E van het monster. Je zoekt die waarde op de verticale as, gaat naar rechts tot de lijn en dan recht omlaag. Daar lees je de concentratie af.</li></ol>
<p>Voorbeeld: op de ijklijn hoort bij E = 0,10 een concentratie van 2,0 mg/L. De lijn gaat door de oorsprong. Meet je bij een monster E = 0,30, dan is de concentratie drie keer zo groot: 6,0 mg/L.</p>`,
    meer: `<p>Drie dingen waar een analist op let.</p>
<p><b>De kleur van het licht.</b> Een oplossing ziet er blauw uit omdat ze oranje licht opneemt en de rest doorlaat. Je meet dus met oranje licht: de kleur die de stof het sterkst opneemt. Dan is de meting het gevoeligst.</p>
<p><b>De blanco.</b> Het glas en het oplosmiddel nemen zelf ook een beetje licht op. Daarom meet je eerst een buisje zonder de gekleurde stof en stel je het apparaat daarmee op nul.</p>
<p><b>Het bereik.</b> De rechte lijn geldt alleen bij lage concentraties. Is een monster donkerder dan de sterkste ijkoplossing, dan mag je de lijn niet zomaar doortrekken. Je verdunt het monster, meet opnieuw en rekent daarna terug.</p>`
  },
  'titratie-gehalte': {
    snap: `<p>De berekening is een ketting van vier schakels. Schrijf ze altijd in deze volgorde op.</p>
<ol><li><b>mL → mmol titrant:</b> volume × molariteit.</li>
<li><b>mmol titrant → mmol stof:</b> met de molverhouding uit de reactievergelijking.</li>
<li><b>mmol → mg:</b> maal de molaire massa.</li>
<li><b>mg → gehalte:</b> delen door de hoeveelheid monster.</li></ol>
<p>Voorbeeld: 25,00 mL ontkalker met melkzuur (90,08 g/mol). Er is 12,50 mL natronloog van 0,200 M nodig. Melkzuur en OH⁻ reageren 1 : 1.</p>
<p class="uh-som">12,50 × 0,200 = 2,50 mmol OH⁻ &nbsp;→&nbsp; 2,50 mmol melkzuur</p>
<p class="uh-som">2,50 × 90,08 = 225 mg in 25,00 mL &nbsp;→&nbsp; 9,01 g/L</p>
<p>mL maal mol/L geeft mmol. Zo hoef je niet om te rekenen naar liter.</p>`,
    meer: `<p>Schakel 2 gaat het vaakst mis. De molverhouding is niet altijd 1 : 1. Lees haar af uit de reactievergelijking.</p>
<p>Voorbeeld: zwavelzuur staat per molecuul twee H⁺ af. Met natronloog reageert het als:</p>
<p class="uh-som">H₂SO₄ + 2 OH⁻ → SO₄²⁻ + 2 H₂O</p>
<p>Heb je 6,00 mmol OH⁻ nodig, dan zat er maar 6,00 : 2 = 3,00 mmol zwavelzuur in het monster. Wie hier 1 : 1 neemt, komt twee keer te hoog uit.</p>
<p>Vraag jezelf steeds af: van welke stof heb ik er per reactie meer nodig? Daarvan is het aantal mmol het grootst.</p>
<p>Een titratie doe je minstens twee keer (in duplo). Liggen de twee volumes dicht bij elkaar, dan neem je het gemiddelde.</p>`,
    voorkennis: [{ naar: '../titreerlab.html', tekst: 'Titreren', waarom: 'Daar oefen je de titratie zelf: buret aflezen en het omslagpunt vinden.' },
      { naar: '../chemisch-rekenlab/', tekst: 'Chemisch rekenen', waarom: 'Daar oefen je met mol, molaire massa en molverhouding.' }]
  },
  'chromatografie': {
    snap: `<p>Zie het als een wandeltocht langs een straat vol winkels. Het loopmiddel is de groep die doorloopt. Het papier is de rij winkels.</p>
<ul><li>Iemand die van winkelen houdt, blijft steeds hangen. Die komt niet ver.</li>
<li>Iemand die niets met winkels heeft, loopt mee met de groep. Die komt ver.</li></ul>
<p>Een stof doet hetzelfde. Hecht ze sterk aan het papier, dan blijft ze achter. Lost ze liever op in het loopmiddel, dan gaat ze mee omhoog. Elke stof heeft zijn eigen voorkeur. Daardoor komen de stoffen van een mengsel op verschillende hoogtes uit.</p>
<div data-uh-anim="winkelstraat"></div>
<p>Waarom referenties? Een vlek op een bepaalde hoogte zegt op zichzelf niets. Zet je een bekende stof op hetzelfde papier ernaast, dan kun je de hoogtes vergelijken.</p>`,
    meer: `<p>Wat bepaalt of een stof aan het papier blijft hangen? Vooral of de stof <b>polair</b> is.</p>
<p>Papier bestaat uit cellulose. Dat zit vol OH-groepen en houdt altijd een laagje water vast. Het papier is dus sterk polair. Een polaire stof, die waterstofbruggen kan vormen, hecht daar goed aan. Een apolaire stof nauwelijks.</p>
<p>Het loopmiddel kies je zelf. Daarmee stuur je de scheiding:</p>
<ul><li>Blijven alle vlekken onderaan staan, dan trekt het loopmiddel te weinig. Kies een polairder loopmiddel.</li>
<li>Lopen alle vlekken mee met het front, dan trekt het te hard. Kies een minder polair loopmiddel.</li></ul>
<p>Twee stoffen met dezelfde kleur kunnen zo toch worden gescheiden. De kleur zegt niets over hoe polair een stof is.</p>`,
    voorkennis: [{ naar: '../scheidingslab.html', tekst: 'Scheidingsmethoden', waarom: 'Daar staat chromatografie tussen de andere scheidingsmethoden.' }]
  },
  'rf-waarde': {
    snap: `<p>Waarom een verhouding, en niet gewoon de afstand van de vlek? Omdat de afstand afhangt van hoe lang je de proef laat lopen. Stop je eerder, dan zijn alle vlekken minder ver gekomen. De verhouding blijft gelijk.</p>
<p>Zo meet je, met een voorbeeld:</p>
<ol><li>Meet van de startlijn tot het <b>midden</b> van de vlek: 2,0 cm.</li>
<li>Meet van de startlijn tot het <b>front</b> (waar het loopmiddel is gekomen): 8,0 cm.</li>
<li>Deel: 2,0 : 8,0 = 0,25.</li></ol>
<p>Een Rf-waarde heeft geen eenheid: je deelt centimeters door centimeters.</p>
<p>De vlek kan nooit verder komen dan het loopmiddel zelf. Daarom is de uitkomst nooit groter dan 1. Krijg je meer dan 1, dan heb je de twee afstanden omgedraaid.</p>`,
    meer: `<p>De Rf-waarde is alleen een vast getal zolang <b>alle omstandigheden</b> gelijk zijn. Ze verandert als je een ander loopmiddel neemt, maar ook bij een andere soort papier of plaat, en een beetje met de temperatuur.</p>
<p>Daarom vergelijk je in de praktijk liever niet met een getal uit een tabel. Je zet de referentie op hetzelfde papier, naast het monster. Dan zijn de omstandigheden vanzelf gelijk.</p>
<p>Ook dan is er geen volledige zekerheid. Twee verschillende stoffen kunnen toevallig dezelfde Rf-waarde hebben. Daarom staat er in de uitleg "waarschijnlijk dezelfde stof".</p>
<p>Wil je zekerder zijn, dan herhaal je de proef met een ander loopmiddel. Liggen de vlekken dan weer op gelijke hoogte, dan wordt toeval heel onwaarschijnlijk.</p>`,
    voorkennis: [{ stap: 'chromatografie', tekst: 'Chromatografie', waarom: 'Daar staat hoe de vlekken op verschillende hoogtes terechtkomen.' }]
  },
  'gc': {
    snap: `<p>Gaschromatografie werkt volgens hetzelfde idee als chromatografie op papier. Alleen de onderdelen zijn anders.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>Papier</th><th>GC</th></tr></thead><tbody>
<tr><td>Wat beweegt?</td><td>loopmiddel</td><td>draaggas</td></tr>
<tr><td>Wat staat stil?</td><td>papier</td><td>laagje in de kolom</td></tr>
<tr><td>Wat meet je?</td><td>afstand (Rf)</td><td>tijd</td></tr></tbody></table></div>
<p>GC is de afkorting van gaschromatografie. De tijd die je meet heet de retentietijd.</p>
<p>De kolom is een heel lange, dunne buis in een oven. Aan de binnenkant zit een dun laagje vloeistof. Elke stof blijft onderweg een beetje hangen aan de wand. De ene stof meer dan de andere. Wie weinig blijft hangen, is er het eerst.</p>
<p>Het chromatogram is een grafiek met pieken. Elke piek is één stof die bij de detector aankomt. De plaats op de tijdas is de retentietijd.</p>`,
    meer: `<p>Welke stof komt het eerst? Twee dingen bepalen dat.</p>
<ul><li><b>Het kookpunt.</b> Een stof met een laag kookpunt is graag gas. Ze zit het grootste deel van de tijd in het draaggas en gaat snel door de kolom.</li>
<li><b>De aantrekking tot de kolom.</b> In een kolom met een polaire laag blijven polaire stoffen langer hangen.</li></ul>
<p>Maak je de oven warmer, dan gaan alle stoffen sneller. Daarom mag je retentietijden alleen vergelijken bij dezelfde kolom én dezelfde temperatuur.</p>
<p>Een retentietijd bewijst niet welke stof het is: twee stoffen kunnen even lang onderweg zijn. In laboratoria zet men daarom vaak een massaspectrometer achter de kolom. De kolom scheidt de stoffen, de massaspectrometer zegt van elke piek welke stof het is. Die combinatie heet GC-MS.</p>`,
    voorkennis: [{ stap: 'chromatografie', tekst: 'Chromatografie', waarom: 'Daar staat het principe: de ene stof blijft langer hangen dan de andere.' }]
  },
  'gc-oppervlak': {
    snap: `<p>De <b>plaats</b> van een piek zegt welke stof het is. De <b>grootte</b> van een piek zegt hoeveel ervan is.</p>
<p>Voor de grootte neem je de oppervlakte, niet de hoogte. Een stof die laat uit de kolom komt, geeft een lage, brede piek. Die kan toch veel stof bevatten. De oppervlakte telt hoogte en breedte samen mee.</p>
<p>Het percentage reken je uit als een deel van het geheel.</p>
<div class="tabelvak"><table><thead><tr><th>Stof</th><th>Oppervlak</th><th>Deel</th></tr></thead><tbody>
<tr><td>A</td><td>150</td><td>30&nbsp;%</td></tr>
<tr><td>B</td><td>250</td><td>50&nbsp;%</td></tr>
<tr><td>C</td><td>100</td><td>20&nbsp;%</td></tr></tbody></table></div>
<p>Voor stof A: 150 : 500 × 100 % = 30 %. De andere twee gaan net zo.</p>
<p>Tel eerst alle oppervlakken op (hier 500). Controleer aan het eind of de percentages samen 100 % zijn.</p>`,
    meer: `<p>De som hierboven klopt alleen als de detector op elke stof even sterk reageert. Dat is vaak niet zo.</p>
<p>Een veelgebruikte detector verbrandt de stoffen in een vlammetje en meet de ionen die daarbij ontstaan. Een stof met veel C–H-bindingen geeft dan een sterker signaal dan een stof met veel zuurstof erin. Eén gram van de ene stof geeft dus een grotere piek dan één gram van de andere.</p>
<p>De oplossing is dezelfde als bij colorimetrie: een <b>ijklijn</b>. Je spuit een paar mengsels in waarvan je de samenstelling kent, en zet het piekoppervlak uit tegen de hoeveelheid. Dat doe je voor elke stof apart.</p>
<p>Zo meet men bijvoorbeeld het alcoholgehalte in bloed.</p>`,
    voorkennis: [{ stap: 'colorimetrie', tekst: 'Colorimetrie en ijklijn', waarom: 'Daar staat hoe je een ijklijn maakt en gebruikt.' }]
  },
  'verdunnen': {
    snap: `<p>Het struikelpunt: je titreert niet het hele monster, maar een deel ervan. Aan het eind moet je terugrekenen naar het geheel.</p>
<p>Volg het monster stap voor stap, met andere getallen dan in de uitleg:</p>
<ol><li>Je pipetteert 5,00 mL schoonmaakazijn in een maatkolf.</li>
<li>Je vult aan met water tot 250,0 mL. Al het zuur uit de 5,00 mL zit nu verdeeld over 250,0 mL.</li>
<li>Je neemt daar 25,00 mL uit. Dat is 25,00 van de 250,0: een tiende deel. Er zit dus een tiende van het zuur in.</li>
<li>Je titreert dat tiende deel.</li></ol>
<p>Wat je vindt, vermenigvuldig je met 250,0 : 25,00 = 10. Dan weet je hoeveel zuur er in de 5,00 mL azijn zat.</p>
<p>Water toevoegen verandert het aantal mmol zuur niet. Alleen het volume wordt groter.</p>`,
    meer: `<p>Waarom zou je verdunnen? Een buret is 50 mL. Het nauwkeurigst meet je als je daar ongeveer 10 tot 25 mL van gebruikt.</p>
<ul><li>Is het monster te sterk, dan is de buret leeg voordat het omslagpunt is bereikt.</li>
<li>Maak je de titrant dan maar sterker, dan heb je nog maar een paar druppels nodig. Eén druppel te veel is dan al een grote fout.</li></ul>
<p>Door te verdunnen kom je met een gewone titrant in het goede gebied uit.</p>
<p>Het glaswerk doet ertoe. De maatkolf en de volumepipet zijn gemaakt om één volume heel precies af te meten. Daarom staan de volumes met vier cijfers geschreven: 250,0 mL en 25,00 mL. Een maatcilinder is daarvoor niet nauwkeurig genoeg.</p>`,
    voorkennis: [{ stap: 'titratie-gehalte', tekst: 'Gehalte uit een titratie', waarom: 'Daar staat de berekening zonder verdunning.' }]
  },
  'terugtitratie': {
    snap: `<p>Vergelijk het met betalen in een winkel. Je geeft een briefje van 20 euro en krijgt 8 euro terug. Wat kostte de boodschap? 20 − 8 = 12 euro. Je hebt de prijs niet gezien, maar wel uitgerekend.</p>
<p>Een terugtitratie werkt net zo:</p>
<ol><li>Je doet een <b>bekende, te grote</b> hoeveelheid zuur bij de stof (het briefje van 20).</li>
<li>De stof reageert met een deel van het zuur.</li>
<li>Je titreert het zuur dat <b>over</b> is (het wisselgeld).</li>
<li>Het verschil heeft met de stof gereageerd.</li></ol>
<p>Voorbeeld: toegevoegd 20,0 mmol H₃O⁺. Bij de titratie blijkt er 8,0 mmol over. Dan heeft 12,0 mmol gereageerd met de stof.</p>
<p>Daarna gebruik je de molverhouding. Reageert de stof 1 : 2 met H₃O⁺, zoals magnesiumhydroxide, dan was er 12,0 : 2 = 6,0 mmol stof.</p>
<div data-uh-anim="wisselgeld"></div>`,
    meer: `<p>Wanneer kies je voor deze omweg? Als een gewone titratie niet goed gaat.</p>
<ul><li><b>De stof lost slecht op.</b> Kalk in een tablet of in een eierschaal lost niet op in water. Je kunt er geen heldere oplossing van maken om te titreren.</li>
<li><b>De reactie is traag.</b> Bij een titratie moet de reactie na elke druppel meteen klaar zijn. Anders zie je het omslagpunt te vroeg. Met een overmaat geef je de reactie alle tijd, en kun je zelfs verwarmen.</li>
<li><b>Er ontsnapt een gas.</b> Bij kalk met zuur ontstaat CO₂. Dat moet eerst weg zijn, anders stoort het bij de titratie.</li></ul>
<p>De prijs is een extra aftreksom. Zijn de twee getallen bijna gelijk, dan is het verschil klein en onnauwkeurig. Daarom neem je de overmaat niet groter dan nodig.</p>`,
    voorkennis: [{ stap: 'titratie-gehalte', tekst: 'Gehalte uit een titratie', waarom: 'Daar staat de gewone berekening, die je hier voor het overgebleven zuur gebruikt.' }]
  },

  vervolg: [
    { naar: '../titreerlab.html', tekst: 'Titreren', waarom: 'Daar voer je een titratie zelf uit, met buret en indicator.' },
    { naar: '../../hoger-onderwijs/spectroscopie/', tekst: 'Spectroscopie', waarom: 'Daar ga je verder met IR- en massaspectra en komt NMR erbij (niveau hoger onderwijs).' },
    { naar: '../naamgeving/', tekst: 'Organische naamgeving', waarom: 'Daar oefen je met de namen en groepen van de stoffen die je in de spectra tegenkomt.' }
  ]
};
