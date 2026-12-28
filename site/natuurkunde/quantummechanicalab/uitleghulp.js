/* Quantummechanica — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID: het vierde veld van elke stap in `stappen` in lesstof.js.
   `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom een stap geen knop heeft.
   De knoppen komen uit gedeeld/uitleghulp.js. Links zijn relatief vanaf de pagina natuurkunde/quantummechanicalab.html. */
import './hulpbeelden.js';
import '../../gedeeld/uitleghulp.js';
import { golvenAnimatie } from './twee-golven.js';
import { lopersAnimatie } from './hardlopers.js';
import { schilAnimatie } from './bolschil.js';

export const HULP = {
  /* ---------- Foto-elektrisch effect ---------- */
  'fe-los': {
    snap: `<p>Een bal ligt in een kuil. Hij komt er niet vanzelf uit. Je moet hem een schop geven die hard genoeg is. Zo zit een elektron vast in het metaal. De diepte van de kuil is de <b>uittree-energie</b>.</p>
<div data-uh-anim="qu-kuil"></div>`,
    meer: `<p>Heinrich Hertz zag het effect in 1887, per ongeluk. Vonken sprongen makkelijker over als er ultraviolet licht op het metaal viel.</p>
<p>Elk metaal heeft een eigen uittree-energie. Bij natrium is die klein. Daar is violet licht al genoeg. Bij platina heb je ver ultraviolet nodig.</p>`
  },
  'fe-drempel': {
    snap: `<p>Een automaat neemt alleen munten van 2 euro. Gooi je er een munt van 50 cent in, dan rolt die er weer uit. Ook honderd losse munten van 50 cent helpen niet. De automaat telt ze niet op.</p>
<p>Een elektron is net zo. Het neemt één foton tegelijk. Is dat te klein, dan gebeurt er niets.</p>
<div data-uh-anim="qu-automaat"></div>`,
    meer: `<p>Volgens het golfmodel zou zwak licht na een tijdje genoeg energie moeten brengen. Je zou dan moeten wachten. Dat zie je nooit: elektronen komen meteen los, of helemaal niet.</p>
<p>Albert Einstein legde dit in 1905 uit met lichtpakketjes. Daar kreeg hij de Nobelprijs voor, niet voor de relativiteitstheorie.</p>`
  },
  'fe-rest': {
    snap: `<p>Je hebt 5 euro. De toegang kost 3 euro. Je houdt 2 euro over. Zo rekent een elektron ook: energie van het foton, min de uittree-energie, is wat overblijft om te bewegen.</p>
<p>Reken eerst de energie van het foton uit. In eV gaat dat snel: E = 1240/λ, met λ in nm. Voor 300 nm is dat 1240/300 = 4,13 eV.</p>`,
    meer: `<p>Niet elk elektron krijgt 1,67 eV mee. Zit het dieper in het metaal, dan verliest het onderweg nog energie. Daarom gaat de formule over de <b>snelste</b> elektronen.</p>
<p>De grafiek van Eₖ tegen f is een rechte lijn. De helling is h. Robert Millikan mat zo in 1916 de constante van Planck.</p>`
  },
  'fe-rem': {
    snap: `<p>Rol een bal een helling op. Hoe harder je rolt, hoe hoger hij komt. Maak de helling steeds hoger, tot de snelste bal het net niet meer haalt. Dan weet je hoeveel energie hij had.</p>
<p>De remspanning is die helling. Eén volt remt een elektron precies 1 eV af.</p>
<div data-uh-anim="qu-helling"></div>`,
    meer: `<p>De eenheid eV is hier handig: 1 eV = 1,602 × 10⁻¹⁹ J. Het is de energie die een elektron wint of verliest bij 1 volt.</p>
<p>Zonnecellen en de beeldchip in een camera gebruiken een verwant effect. Daar komt het elektron niet uit het materiaal, maar kan het er wel vrij in bewegen.</p>`,
    voorkennis: [{ stap: 'fe-rest', tekst: 'Wat blijft er over?', waarom: 'Daar staat hoe je de energie van het elektron berekent.' }]
  },
  /* ---------- Golflengte van een deeltje ---------- */
  'mg-golf': {
    snap: `<p>Impuls is massa keer snelheid. Veel impuls hoort bij een korte golf, weinig impuls bij een lange golf. Maak je de impuls 2 keer zo groot, dan wordt de golf 2 keer zo kort.</p>
<div data-uh-anim="qu-impulsgolf"></div>`,
    meer: `<p>Reken het na voor een elektron van 1,0 × 10⁶ m/s: p = 9,11 × 10⁻³¹ × 1,0 × 10⁶ = 9,1 × 10⁻²⁵ kg·m/s. Dan is λ = 6,63 × 10⁻³⁴ / 9,1 × 10⁻²⁵ = 7,3 × 10⁻¹⁰ m.</p>
<p>Dat is ongeveer de afmeting van een paar atomen. Daarom merk je de golf pas als er iets op atoomschaal in de weg zit.</p>`
  },
  'mg-ring': {
    snap: `<p>Kijk door een dun gordijn naar een straatlamp. Je ziet extra lichtvlekken naast de lamp. Dat komt doordat de draden een regelmatig rooster vormen. Atomen in grafiet vormen ook zo’n rooster, maar dan voor elektronen.</p>
<p>Het grafiet bestaat uit heel veel kleine korrels, die alle kanten op liggen. Alle vlekken samen vormen een ring.</p>
<div data-uh-anim="qu-korrels"></div>`,
    meer: `<p>In 1927 zagen Clinton Davisson en Lester Germer dit bij nikkel. George Thomson zag het bij dunne folies. Zijn vader J.J. Thomson had laten zien dat het elektron een deeltje is. De zoon liet zien dat het ook een golf is.</p>`,
    voorkennis: [{ stap: 'sp-stip', tekst: 'Van stip naar patroon', waarom: 'Daar zie je hoe losse stippen samen een patroon vormen.' }]
  },
  'mg-sneller': {
    snap: `<p>Volg de pijlen: hogere spanning, meer snelheid, meer impuls, kortere golf, minder afbuiging, kleinere ringen.</p>
<p>Pas op met de wortel. De energie wordt 4 keer zo groot als U 4 keer zo groot wordt. De snelheid wordt dan maar 2 keer zo groot, want in ½mv² staat een kwadraat.</p>`,
    meer: `<p>Een kleine golflengte is nuttig. Met een golf kun je geen details zien die veel kleiner zijn dan de golflengte. Zichtbaar licht heeft een golflengte van 400 tot 700 nm. Elektronen halen 0,004 nm.</p>
<p>Daarom ziet een <b>elektronenmicroscoop</b> veel kleinere dingen dan een gewone microscoop.</p>
<div data-uh-anim="qu-detail"></div>`
  },
  'mg-zwaar': {
    snap: `<p>Een zwaar ding heeft al bij een kleine snelheid veel impuls. Dan is λ = h/p extreem klein. Je ziet buiging alleen als de opening ongeveer zo groot is als de golflengte. Voor een voetbal bestaat zo’n kleine opening niet.</p>`,
    meer: `<p>Voor een voetbal van 0,43 kg met 20 m/s is p = 8,6 kg·m/s. Dan is λ = 6,63 × 10⁻³⁴ / 8,6 = 7,7 × 10⁻³⁵ m. Dat is veel kleiner dan een atoomkern (10⁻¹⁵ m).</p>
<p>Met grote moleculen lukt het nog wel. In 1999 zagen onderzoekers in Wenen interferentie bij bolvormige moleculen van 60 koolstofatomen.</p>`
  },
  /* ---------- Dubbelespleetexperiment ---------- */
  'sp-stip': {
    snap: `<p>Vergelijk het met een dobbelsteen. Je weet niet wat de volgende worp wordt. Toch weet je zeker dat na 6000 worpen elk getal ongeveer 1000 keer is gevallen.</p>
<p>Hier gaat het net zo, maar met plaatsen op het scherm in plaats van ogen op een dobbelsteen:</p>
<ul><li><b>Eén deeltje</b> geeft één stip. Waar die komt, kan niemand voorspellen.</li>
<li><b>Veel deeltjes</b> geven een patroon. Dat patroon is elke keer hetzelfde.</li></ul>
<p>De natuurkunde voorspelt dus niet de plek van één stip. Ze voorspelt de <b>kans</b> op elke plek. Bij een dobbelsteen is elke uitkomst even waarschijnlijk. Hier niet: op sommige plekken is de kans groot, op andere bijna nul.</p>
<div data-uh-anim="qu-stippen"></div>`,
    meer: `<p>Dit is geen gedachte-experiment. In 1989 stuurde de Japanse natuurkundige Akira Tonomura elektronen één voor één door een opstelling die werkt als een dubbele spleet. Er was steeds maar één elektron onderweg.</p>
<p>Na tien elektronen stonden er tien losse stippen, zonder herkenbaar patroon. Na tienduizenden elektronen stonden er duidelijke strepen.</p>
<p>Dat is het vreemde: de strepen ontstaan ook als de deeltjes elkaar nooit tegenkomen. Elk deeltje lijkt het patroon al te "kennen". In de volgende stappen zie je hoe een golf dat verklaart.</p>
<div data-uh-anim="qu-een"></div>`
  },
  'sp-twee': {
    snap: `<p>Denk aan twee stenen die je tegelijk in een vijver gooit. Vanuit elke plons loopt een golf weg. Waar de golven elkaar tegenkomen, gebeurt een van deze twee dingen:</p>
<ul><li><b>Berg op berg</b> (of dal op dal): de golven versterken elkaar. Het water gaat daar extra hoog en laag.</li>
<li><b>Berg op dal</b>: de golven heffen elkaar op. Het water blijft daar vlak.</li></ul>
<p>Wat het wordt, hangt af van de afstand tot de twee plonzen. Is de ene weg precies een hele golflengte langer dan de andere, dan komt berg weer op berg. Is hij een halve golflengte langer, dan komt berg op dal.</p>
<div data-uh-anim="twee-golven"></div>
<p>De twee spleten zijn de twee plonzen. Het scherm laat zien waar de golven elkaar versterken en waar ze uitdoven.</p>`,
    meer: `<p>Welke golf is dit eigenlijk? Geen watergolf en geen geluidsgolf. Het is de <b>golffunctie</b> Ψ van het deeltje.</p>
<p>Belangrijk is de volgorde van rekenen:</p>
<ol><li>Tel eerst de twee golven bij elkaar op.</li>
<li>Neem daarna het kwadraat. Dat geeft de kans.</li></ol>
<p>Daardoor kan de kans met twee open spleten <b>kleiner</b> zijn dan met één open spleet. Op een donkere plek heffen de golven elkaar op: som nul, dus kans nul. Met kansen zelf kan dat nooit, want kansen zijn niet negatief. Met golven wel.</p>
<p>In het onderdeel Golfpakket zie je hoe Ψ en de kans samenhangen.</p>
<div data-uh-anim="qu-optellen"></div>`,
    voorkennis: [{ stap: 'gp-vorm', tekst: 'De vorm van het pakket', waarom: 'Daar staat wat Ψ en |Ψ|² betekenen.' }]
  },
  'sp-breedte': {
    snap: `<p>De formule Δy ≈ λL/d heeft vier letters. Zo lees je ze:</p>
<div class="tabelvak"><table><thead><tr><th>Letter</th><th>Betekenis</th></tr></thead><tbody>
<tr><td>Δy</td><td>afstand tussen twee lichte strepen op het scherm</td></tr>
<tr><td>λ</td><td>golflengte</td></tr>
<tr><td>L</td><td>afstand van de spleten tot het scherm</td></tr>
<tr><td>d</td><td>afstand tussen de twee spleten</td></tr></tbody></table></div>
<p>Een voorbeeld met eigen getallen: λ = 600 nm, L = 1,5 m en d = 0,30 mm.</p>
<p class="uh-som">Δy ≈ 600 × 10⁻⁹ × 1,5 / (0,30 × 10⁻³) = 3,0 × 10⁻³ m = 3,0 mm</p>
<p>Let op de eenheden: zet alles eerst om naar meter.</p>
<p>Er zijn hier <b>twee</b> breedtes. d is de afstand tussen de spleten: die bepaalt de smalle strepen. a is de breedte van één spleet: die bepaalt de grote vlek waar de strepen in liggen.</p>
<div data-uh-anim="qu-afstand"></div>`,
    meer: `<p>Waar komt Δy ≈ λL/d vandaan? Uit het verschil in weglengte.</p>
<p>Kijk naar een punt op het scherm onder een hoek θ. De weg vanaf de ene spleet is dan d·sin θ langer dan de weg vanaf de andere. Is dat verschil precies één golflengte, dan komt berg op berg: het eerste maximum naast het midden.</p>
<p class="uh-som">d·sin θ = λ &nbsp;en&nbsp; y = L·tan θ</p>
<p>Bij een kleine hoek zijn sin θ en tan θ bijna gelijk. Dan volgt y ≈ λL/d.</p>
<p>Het patroon dat je ziet is een <b>product</b> van twee patronen: de smalle strepen van twee spleten, maal de brede vlek van één spleet. Daarom worden de strepen naar de rand toe zwakker.</p>
<div data-uh-anim="qu-weg"></div>`
  },
  'sp-pad': {
    snap: `<p>Strepen ontstaan alleen als elk deeltje <b>twee mogelijkheden tegelijk</b> heeft: links of rechts, zonder dat vastligt welke.</p>
<p>Zodra je meet door welke spleet een deeltje gaat, is er nog maar één mogelijkheid over. Er is dan geen tweede golf meer om mee te versterken of uit te doven.</p>
<div class="tabelvak"><table><thead><tr><th>Pad</th><th>Je telt op</th><th>Op het scherm</th></tr></thead><tbody>
<tr><td>onbekend</td><td>golven</td><td>smalle strepen</td></tr>
<tr><td>bekend</td><td>kansen</td><td>één brede vlek</td></tr></tbody></table></div>
<p>Bij een onbekend pad tel je eerst de golven op en neem je daarna het kwadraat. Bij een bekend pad tel je de kansen van de twee spleten gewoon op.</p>
<p>De brede vlek blijft, want die komt door buiging bij elke spleet apart. Daar is geen tweede spleet voor nodig.</p>
<div data-uh-anim="qu-pad"></div>`,
    meer: `<p>Het gaat niet om de vraag of een mens kijkt. Het gaat om de vraag of de informatie <b>bestaat</b>.</p>
<p>Stel dat elk deeltje bij de spleet een spoor achterlaat, bijvoorbeeld doordat het daar een foton verstrooit. Dan zijn de strepen weg, ook als niemand dat foton ooit opvangt.</p>
<p>Het kan ook half. Is het spoor vaag, zodat je de spleet maar met 70% zekerheid kunt aanwijzen, dan zie je vage strepen. Hoe beter de padinformatie, hoe zwakker de strepen.</p>
<p>Dit is aangetoond met elektronen, atomen en zelfs moleculen van honderden atomen. Bij grote voorwerpen lekt er altijd padinformatie weg naar de omgeving. Daarom zie je bij een voetbal nooit interferentie.</p>
<div data-uh-anim="qu-vaag"></div>`
  },

  /* ---------- Onbepaaldheid ---------- */
  'ob-klap': {
    snap: `<p>Wat is toonhoogte? Het aantal trillingen per seconde. Om dat te bepalen moet je trillingen <b>tellen</b>.</p>
<ul><li>Een lange toon geeft je honderden trillingen om te tellen. De toonhoogte ligt dan heel precies vast. Maar "wanneer was de toon?" heeft geen scherp antwoord: hij duurde lang.</li>
<li>Een klap is in een oogwenk voorbij. Het tijdstip is scherp. Maar er is nog niet één hele trilling om te tellen. Een toonhoogte is er niet.</li></ul>
<p>Het is dus geen kwestie van slecht luisteren. Een korte klank <b>heeft</b> geen scherpe toonhoogte.</p>
<div data-uh-anim="qu-klap"></div>`,
    meer: `<p>Elk geluid is te schrijven als een som van zuivere tonen. Een zuivere toon is een sinus die eindeloos doorgaat.</p>
<p>Een kort geluid moet vóór en na het geluid stil zijn. Dat lukt alleen als je veel zuivere tonen met net andere frequenties optelt. In het midden versterken ze elkaar, daarbuiten heffen ze elkaar op.</p>
<p>Je merkt dit in de muziek. Een heel korte, lage basnoot klinkt als een tik: er passen te weinig trillingen in om een toon te horen. En een stemapparaat heeft even tijd nodig voordat het de toonhoogte kan aangeven.</p>
<p>Dit verband tussen duur en frequentie geldt voor <b>elke</b> golf. In de volgende stap gebruik je het voor de golf van een elektron.</p>
<div data-uh-anim="qu-som"></div>`
  },
  'ob-piek': {
    snap: `<p>Dit is hetzelfde idee als bij de klap, met twee woorden vervangen:</p>
<div class="tabelvak"><table><thead><tr><th>Geluid</th><th>Elektron</th></tr></thead><tbody>
<tr><td>tijdstip</td><td>plaats</td></tr>
<tr><td>toonhoogte (frequentie)</td><td>golflengte, en dus impuls</td></tr>
<tr><td>korte klap: veel frequenties</td><td>smalle piek: veel golflengtes</td></tr></tbody></table></div>
<p>Eén golf met één golflengte gaat overal door. Wil je een piek op één plek, dan moet je golven met verschillende golflengtes optellen. Bij de piek versterken ze elkaar, verderop doven ze elkaar uit.</p>
<p>Volgens De Broglie hoort bij elke golflengte een impuls. Veel golflengtes betekent dus: veel mogelijke impulsen.</p>
<div data-uh-anim="qu-piek"></div>`,
    meer: `<p>De formule p = h/λ koppelt een golfeigenschap (λ) aan een deeltjeseigenschap (p). Een korte golflengte hoort bij een grote impuls.</p>
<p>Een voorbeeld: een elektron dat is versneld met 100 V heeft een golflengte van ongeveer 0,12 nm. Dat is ongeveer de afstand tussen atomen in een kristal. Daarom buigen elektronen af aan een kristal, net als röntgenstraling. Zo is het golfkarakter van elektronen in 1927 aangetoond.</p>
<p>In het beeld tel je een beperkt aantal golven op. Daardoor komt de piek steeds terug. Tel je oneindig veel golven op, met golflengtes vlak naast elkaar, dan blijft er één piek over.</p>
<div data-uh-anim="qu-kristal"></div>`
  },
  'ob-meetfout': {
    snap: `<p>Een bekende misvatting is: "door te meten geef je het elektron een duw, en daarom weet je de impuls niet meer." Deze proef laat zien dat dat niet de reden is.</p>
<p>Je maakt duizend elektronen op precies dezelfde manier.</p>
<ol><li>Bij de eerste vijfhonderd meet je alleen de plaats. De uitkomsten liggen dicht bij elkaar: kleine Δx.</li>
<li>Bij de andere vijfhonderd meet je alleen de impuls. Die uitkomsten liggen ver uit elkaar: grote Δp.</li></ol>
<p>Geen elektron is twee keer gemeten. Geen meting kan dus een andere meting hebben verstoord. Toch is de spreiding er.</p>
<p>De spreiding zat al in de elektronen voordat je mat. Ze hoort bij hoe ze gemaakt zijn: bij hun <b>toestand</b>.</p>
<div data-uh-anim="qu-tweegroepen"></div>`,
    meer: `<p>Δx en Δp zijn <b>standaardafwijkingen</b>. Dat is een maat voor hoe ver meetwaarden gemiddeld van het gemiddelde af liggen. Ze zeggen iets over een hele reeks metingen, niet over één meting.</p>
<p>Eén losse meting kan heel nauwkeurig zijn. Je kunt de plaats van één elektron op een fractie van een nanometer bepalen. De onbepaaldheidsrelatie verbiedt dat niet.</p>
<p>Wat ze wel zegt: je kunt geen toestand maken waarin een reeks plaatsmetingen én een reeks impulsmetingen allebei weinig spreiding geven.</p>
<p>Werner Heisenberg legde het in 1927 zelf nog uit met een microscoop die het elektron verstoort. Later bleek de relatie dieper te zitten: ze volgt uit het golfkarakter zelf.</p>
<div data-uh-anim="qu-spreiding"></div>`
  },
  'ob-voetbal': {
    snap: `<p>De grens voor Δp is voor elk deeltje hetzelfde. Het verschil zit in de stap van impuls naar snelheid: Δv = Δp/m. Je deelt door de massa.</p>
<p>Neem voor allebei een kleinste Δp van 5 × 10⁻²⁶ kg·m/s.</p>
<div class="tabelvak"><table><thead><tr><th>Deeltje</th><th>Massa (kg)</th><th>Δv</th></tr></thead><tbody>
<tr><td>elektron</td><td>9,1&nbsp;×&nbsp;10⁻³¹</td><td>55&nbsp;km/s</td></tr>
<tr><td>voetbal</td><td>0,43</td><td>10⁻²⁵&nbsp;m/s</td></tr></tbody></table></div>
<p>De waarden zijn afgerond. Bij het elektron is de onzekerheid in de snelheid enorm. Bij de voetbal is ze veel kleiner dan wat je ooit kunt meten: in de leeftijd van het heelal zou de bal er nog geen duizendste millimeter door opschuiven.</p>
<div data-uh-anim="qu-voetbal"></div>`,
    meer: `<p>Door de onbepaaldheid kan een opgesloten deeltje nooit stilstaan.</p>
<p>Sluit een elektron op in een atoom. Dan is Δx klein: ongeveer 0,1 nm. Daar hoort een flinke Δp bij. Het elektron heeft dus altijd impuls, en daarmee bewegingsenergie. Dat heet <b>nulpuntsenergie</b>.</p>
<p>Dit verklaart waarom een atoom niet in elkaar klapt. Zou het elektron naar de kern vallen, dan wordt Δx veel kleiner en Δp veel groter. De bewegingsenergie stijgt dan sneller dan de elektrische energie daalt. Er is een afstand waarbij de totale energie het laagst is. Dat is ongeveer de grootte van het atoom.</p>
<p>In het onderdeel Deeltje in een potentiaalput zie je dezelfde nulpuntsenergie terug.</p>
<div data-uh-anim="qu-atoom"></div>`,
    voorkennis: [{ stap: 'ob-piek', tekst: 'Een piek uit golven', waarom: 'Daar staat waarom een scherpe plaats een grote spreiding in impuls geeft.' }]
  },

  /* ---------- Golfpakket en kansdichtheid ---------- */
  'gp-vorm': {
    snap: `<p>Begin bij het einde: |Ψ|² is wat je kunt meten. Het is een grafiek die zegt waar je het deeltje waarschijnlijk vindt.</p>
<p>De kans lees je af als <b>oppervlakte</b>, niet als hoogte. Een voorbeeld: ligt 30% van de totale oppervlakte tussen x = 2 nm en x = 3 nm, dan vind je het deeltje in 30 van de 100 metingen in dat stuk.</p>
<p>De hele oppervlakte onder de grafiek is altijd 1 (100%). Het deeltje is immers ergens.</p>
<p>Re Ψ en Im Ψ zijn de twee bouwstenen waaruit je |Ψ|² uitrekent. Ze kunnen positief en negatief zijn. Los van elkaar kun je ze niet meten.</p>
<p class="uh-som">|Ψ|² = (Re Ψ)² + (Im Ψ)²</p>
<div data-uh-anim="qu-oppervlak"></div>`,
    meer: `<p>Waarom twee delen? Omdat één golvende lijn niet genoeg is.</p>
<p>Een gewone sinus gaat steeds door nul. Zou Ψ alleen uit zo'n sinus bestaan, dan was de kans op die plekken nul. Een deeltje dat vrij beweegt zou je dan op regelmatige plekken nooit kunnen vinden. Dat klopt niet met metingen.</p>
<p>Met twee delen lost dat op. Waar Re Ψ nul is, is Im Ψ juist maximaal, en omgekeerd. De som van de kwadraten blijft glad.</p>
<p>Je kunt Ψ zien als een wijzer die ronddraait, zoals de wijzer van een klok. Re Ψ en Im Ψ zijn de horizontale en de verticale afstand van de punt. De <b>lengte</b> van de wijzer in het kwadraat is de kansdichtheid. De <b>stand</b> van de wijzer heet de fase.</p>
<div data-uh-anim="qu-wijzer"></div>`,
    voorkennis: [{ naar: '../wiskunde/complexe-getallen.html', tekst: 'Rekenen met complexe getallen', waarom: 'Daar oefen je met een reëel en een imaginair deel en met de lengte van een complex getal.' }]
  },
  'gp-midden': {
    snap: `<p>Kijk naar twee dingen apart:</p>
<ul><li>de <b>omhullende</b>: de bult van |Ψ|². Die laat zien waar het deeltje waarschijnlijk is.</li>
<li>de <b>rimpels</b> binnen de bult: het golven van Re Ψ en Im Ψ.</li></ul>
<p>De bult als geheel schuift op. Het midden van de bult gaat met de snelheid die je van een gewoon deeltje verwacht: v = p₀/m.</p>
<p>Een voorbeeld: een elektron met p₀ = 9,1 × 10⁻²⁵ kg·m/s heeft v = 9,1 × 10⁻²⁵ / 9,1 × 10⁻³¹ = 1,0 × 10⁶ m/s.</p>
<p>Het teken van p₀ geeft de richting. Positief is naar rechts, negatief naar links.</p>
<div data-uh-anim="qu-bult"></div>`,
    meer: `<p>Een golfpakket heeft twee snelheden.</p>
<ul><li>De <b>groepssnelheid</b> is de snelheid van de bult. Die is p₀/m.</li>
<li>De <b>fasesnelheid</b> is de snelheid van de rimpels. Voor een vrij deeltje is die half zo groot.</li></ul>
<p>Kijk goed in het beeld: de rimpels lopen langzamer dan de bult. Aan de voorkant ontstaan steeds nieuwe rimpels en aan de achterkant verdwijnen ze.</p>
<p>Alleen de groepssnelheid heeft een meetbare betekenis: daarmee verplaatst de kans zich. Zo sluit de quantummechanica aan op de gewone mechanica. Gemiddeld beweegt een quantumdeeltje precies zoals Newton voorspelt.</p>
<div data-uh-anim="qu-rimpels"></div>`
  },
  'gp-breder': {
    snap: `<p>Denk aan een groep hardlopers die tegelijk start. Niet iedereen loopt even hard. Bij de start staan ze dicht bij elkaar. Na een uur is de groep lang uitgerekt: de snelsten voorop, de langzaamsten achteraan.</p>
<p>Een golfpakket is zo'n groep. Het bestaat uit golven met verschillende impulsen, en dus verschillende snelheden. Het pakket rekt daardoor uit.</p>
<p>Nu de verrassing. Een pakket dat <b>smal</b> begint, heeft veel verschillende impulsen nodig (zie Onbepaaldheid). De snelheden lopen dus ver uiteen. Zo'n pakket loopt juist het snelst uit elkaar.</p>
<div data-uh-anim="hardlopers"></div>
<p>De oppervlakte onder |Ψ|² blijft daarbij 1. Het pakket wordt breder en daardoor lager.</p>`,
    meer: `<p>Het breder worden betekent niet dat het deeltje zelf uitsmeert. Bij een meting vind je altijd één heel deeltje op één plek. Wat breder wordt, is het gebied waarin je het kunt vinden.</p>
<p>Hoe snel gaat dat? Twee voorbeelden:</p>
<ul><li>Een elektron dat begint in een gebied van 0,1 nm (een atoom) is binnen 10⁻¹⁵ s al een paar keer zo breed.</li>
<li>Een stofkorrel van 10⁻¹² kg die begint in een gebied van 1 µm, heeft honderden jaren nodig om merkbaar breder te worden.</li></ul>
<p>Daarom merk je bij gewone voorwerpen niets van dit effect.</p>
<p>In glasvezels gebeurt iets vergelijkbaars met lichtpulsen: kleuren lopen in glas niet even snel, dus een korte puls wordt onderweg langer. Dat heet dispersie.</p>
<div data-uh-anim="qu-heel"></div>`,
    voorkennis: [{ stap: 'ob-piek', tekst: 'Een piek uit golven', waarom: 'Daar zie je dat een smalle piek uit veel golflengtes bestaat.' }]
  },
  'gp-grens': {
    snap: `<p>Zie het als een wip. Gaat de ene kant omlaag, dan gaat de andere omhoog.</p>
<ul><li>Maak je een toestand met een kleine Δx, dan is Δp groot.</li>
<li>Maak je een toestand met een kleine Δp, dan is Δx groot.</li></ul>
<p>Het product van de twee kan niet onder ℏ/2 komen. ℏ (h-streep) is h/(2π), ongeveer 1,05 × 10⁻³⁴ J·s.</p>
<p>Let op het teken ≥. Groter mag altijd. In het beeld is het product bij t = 0 precies ℏ/2. Daarna wordt Δx groter terwijl Δp gelijk blijft: het product stijgt.</p>
<p>ℏ/2 is hetzelfde als h/(4π) uit het onderdeel Onbepaaldheid. Het is dezelfde wet, anders opgeschreven.</p>
<div data-uh-anim="qu-wip"></div>`,
    meer: `<p>De grens geldt voor paren van grootheden die bij elkaar horen. Plaats en impuls in dezelfde richting zijn zo'n paar.</p>
<p>Voor andere combinaties geldt de grens niet. De plaats in de x-richting en de impuls in de y-richting kun je wel allebei scherp hebben.</p>
<p>Er is ook een relatie tussen energie en tijd. Een toestand die maar kort bestaat, heeft geen scherpe energie. Je ziet dat in spectra: een aangeslagen toestand die snel vervalt, geeft een bredere spectraallijn dan een toestand die lang leeft. Uit de breedte van een lijn kun je zo de levensduur bepalen.</p>
<div data-uh-anim="qu-lijnbreedte"></div>`,
    voorkennis: [{ stap: 'ob-meetfout', tekst: 'Geen meetfout', waarom: 'Daar staat de proef die laat zien dat de spreiding bij de toestand hoort.' }]
  },

  /* ---------- Quantumtunneling ---------- */
  'tu-klassiek': {
    snap: `<p>Denk aan een bal die je tegen een heuvel op rolt.</p>
<ul><li>Heeft de bal te weinig vaart, dan komt hij niet boven. Hij rolt terug. Altijd.</li>
<li>Heeft de bal genoeg vaart, dan komt hij over de top. Altijd.</li></ul>
<p>In de natuurkunde zeg je: de bewegingsenergie wordt omgezet in zwaarte-energie. Is alle bewegingsenergie op vóór de top, dan keert de bal om.</p>
<p>De barrière in het beeld is zo'n heuvel, maar dan van energie. V₀ is de hoogte van de heuvel. E is de energie van het deeltje.</p>
<p>Voor een klassiek deeltje is er geen kans: het is ja of nee. Onthoud dat, want in de volgende stap is dat anders.</p>
<div data-uh-anim="qu-heuvel"></div>`
  },
  'tu-golf': {
    snap: `<p>Schijn met een zaklamp door een stapel dunne blaadjes papier. Door één blaadje komt nog aardig wat licht. Door twee minder. Elk blaadje houdt een vast deel tegen. Na tien blaadjes zie je niets meer.</p>
<p>De golf van een deeltje doet in de barrière iets vergelijkbaars. Hij stopt niet plotseling bij de rand. Hij wordt elke stap naar binnen een vast deel zwakker.</p>
<ul><li><b>Dikke barrière:</b> de golf is uitgedoofd voordat hij de andere kant bereikt.</li>
<li><b>Dunne barrière:</b> er is aan de andere kant nog een klein beetje golf over.</li></ul>
<p>Een klein beetje golf betekent: een kleine kans om het deeltje daar te vinden. Het deeltje "graaft" geen tunnel en verliest geen energie. Het woord tunneling is alleen een beeld.</p>
<div data-uh-anim="qu-papier"></div>`,
    meer: `<p>Tunneling is geen zeldzaam verschijnsel. Drie voorbeelden:</p>
<ul><li><b>De zon.</b> Protonen stoten elkaar af. In de kern van de zon is het te koud om die afstoting klassiek te overwinnen. Door tunneling smelten ze toch samen. Zonder tunneling zou de zon niet schijnen.</li>
<li><b>Alfaverval.</b> Een alfadeeltje zit in de kern achter een energiebarrière. Het tunnelt er af en toe doorheen. Een klein verschil in de barrière geeft een enorm verschil in halveringstijd.</li>
<li><b>De tunnelmicroscoop.</b> Een scherpe naald hangt vlak boven een oppervlak. Elektronen tunnelen door de spleet. De stroom hangt zo sterk af van de afstand, dat je losse atomen in beeld krijgt.</li></ul>
<div data-uh-anim="qu-stm"></div>`,
    voorkennis: [{ stap: 'tu-klassiek', tekst: 'Een klassiek deeltje', waarom: 'Daar staat wat een barrière is en wat E en V₀ betekenen.' }]
  },
  'tu-rt': {
    snap: `<p>R en T zijn <b>kansen</b>. Ze liggen tussen 0 en 1.</p>
<p>Een voorbeeld: T = 0,10. Stuur je duizend deeltjes op de barrière af, dan komen er ongeveer honderd doorheen. De andere negenhonderd kaatsen terug: R = 0,90.</p>
<p class="uh-som">R + T = 0,90 + 0,10 = 1</p>
<p>Er zijn maar twee mogelijkheden: terug of erdoor. Er blijft niets in de barrière achter en er verdwijnt niets. Daarom is de som 1.</p>
<p>Let op: één deeltje gaat niet "voor 10% erdoor". Elk deeltje komt in zijn geheel links of rechts terecht. Welke van de twee, kun je niet voorspellen. Alleen de kans ligt vast.</p>
<div data-uh-anim="qu-duizend"></div>`,
    meer: `<p>Licht doet iets vergelijkbaars bij een ruit. Het meeste licht gaat erdoor, maar ongeveer 4% kaatst terug aan het oppervlak. Daardoor zie je 's avonds jezelf in het raam.</p>
<p>Een golf kaatst gedeeltelijk terug op elke plek waar de omstandigheden plotseling veranderen. Bij licht is dat de overgang van lucht naar glas. Bij een deeltje is dat de rand van de barrière, waar de golflengte plotseling anders wordt.</p>
<p>Bij een dunne laag kaatst de golf aan de voorkant én aan de achterkant. Die twee teruggekaatste golven kunnen elkaar uitdoven. Dat gebruikt men bij de antireflectielaag op brillenglazen. Voor deeltjes bestaat hetzelfde effect: bij bepaalde energieën gaat bijna alles door.</p>
<div data-uh-anim="qu-ruit"></div>`
  },
  'tu-pakket': {
    snap: `<p>In de vorige stap had het deeltje één precieze energie. Daar hoort één R en één T bij. Een echt deeltje is een golfpakket: het heeft een beetje spreiding in energie.</p>
<p>Zo kijk je naar de animatie:</p>
<ol><li><b>Vóór de botsing:</b> alle kans ligt links. Het pakket loopt naar de barrière.</li>
<li><b>Tijdens de botsing:</b> het pakket wordt grillig. Een deel van de kans zit even in de barrière.</li>
<li><b>Na de botsing:</b> er zijn twee pakketten. Eén loopt terug naar links, één gaat verder naar rechts.</li></ol>
<p>De oppervlakte van het rechterpakket is de kans dat het deeltje erdoor is gekomen. De oppervlakte van het linkerpakket is de kans dat het is teruggekaatst. Samen blijven ze 1.</p>
<div data-uh-anim="qu-botsing"></div>`,
    meer: `<p>Na de botsing bestaat de golf uit twee stukken die steeds verder uit elkaar lopen. Toch is er maar één deeltje.</p>
<p>Zet je links en rechts een detector, dan gaat er altijd precies één af. Nooit allebei, nooit geen van beide. Zodra de rechter detector afgaat, is de kans links nul geworden.</p>
<p>Wat er bij die meting precies met de golf gebeurt, is een van de open vragen van de quantummechanica. Natuurkundigen zijn het eens over de berekening en over de uitkomsten van metingen. Over de uitleg erachter bestaan verschillende opvattingen.</p>
<div data-uh-anim="qu-detector"></div>`,
    voorkennis: [{ stap: 'gp-vorm', tekst: 'De vorm van het pakket', waarom: 'Daar staat hoe je een kans afleest als oppervlakte onder |Ψ|².' }]
  },

  /* ---------- Deeltje in een potentiaalput ---------- */
  'put-wanden': {
    snap: `<p>Denk aan een gitaarsnaar. Hij zit aan twee kanten vast. Op die plekken kan hij niet bewegen. Daartussen kan hij alleen trillen in patronen die precies passen:</p>
<ul><li>één boog over de hele snaar,</li>
<li>twee bogen,</li>
<li>drie bogen, en zo verder.</li></ul>
<p>Anderhalve boog kan niet: dan zou de snaar aan één kant niet vastzitten.</p>
<p>Eén boog is een halve golflengte. De regel is dus: er past een <b>geheel aantal halve golflengtes</b> in de put.</p>
<p class="uh-som">L = n · ½λ &nbsp;met n = 1, 2, 3, …</p>
<p>Voorbeeld: in een put van 1,2 nm heeft de toestand met vier bogen een golflengte van 2 × 1,2 / 4 = 0,60 nm.</p>
<div data-uh-anim="qu-snaar"></div>`,
    meer: `<p>Waarom is Ψ nul op de wand? In dit model is de wand oneindig hoog. Het deeltje kan er op geen enkele manier in. De kans om het in de wand te vinden is nul, dus Ψ is daar nul. En Ψ maakt geen sprongen: vlak vóór de wand moet hij dus ook naar nul gaan.</p>
<p>Echte wanden zijn nooit oneindig hoog. Dan lekt de golf een klein stukje de wand in, net als bij tunneling. De golflengtes worden daardoor iets langer en de energieën iets lager dan in dit model.</p>
<p>Een echte "put" is bijvoorbeeld een quantumdot: een kristalletje van een paar nanometer waarin een elektron opgesloten zit. De kleur van het licht dat zo'n kristalletje uitzendt, hangt af van zijn grootte. Dat gebruikt men in beeldschermen.</p>
<div data-uh-anim="qu-lek"></div>`,
    voorkennis: [{ naar: 'energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Daar begint de uitleg ook met één elektron in een energieput.' }]
  },
  'put-niveaus': {
    snap: `<p>Een deeltje in de put kan niet elke energie hebben. Alleen de waarden die bij een passend golfpatroon horen. Het is een trap, geen helling.</p>
<p>De formule lijkt ingewikkeld, maar h, m en L zijn voor één put vaste getallen. Samen geven ze één vaste waarde: E₁, de energie van de laagste trede. Dan blijft over:</p>
<p class="uh-som">Eₙ = n² · E₁</p>
<p>Stel E₁ = 0,50 eV. Dan is E₄ = 4² × 0,50 = 8,0 eV en E₅ = 5² × 0,50 = 12,5 eV.</p>
<p>Je ziet dat de treden naar boven steeds verder uit elkaar liggen. Dat komt door het kwadraat.</p>
<div data-uh-anim="qu-trap"></div>`,
    meer: `<p>De formule volgt in drie regels uit dingen die je al kent.</p>
<ol><li>Er passen n halve golflengtes in de put: λ = 2L/n.</li>
<li>De Broglie: p = h/λ = n·h/(2L).</li>
<li>In de put is er alleen bewegingsenergie: E = p²/(2m).</li></ol>
<p class="uh-som">E = (n·h/2L)² / (2m) = n²h²/(8mL²)</p>
<p>Het kwadraat van n komt dus uit het kwadraat van de impuls.</p>
<p>Valt een deeltje van een hoge naar een lage trede, dan komt het verschil in energie vrij als een foton. Zo kun je de kleur van een stof schatten. In lange moleculen, zoals de kleurstof in wortels, bewegen elektronen vrij over de hele lengte van het molecuul: een put van ruim een nanometer.</p>
<div data-uh-anim="qu-sprong"></div>`,
    voorkennis: [{ stap: 'put-wanden', tekst: 'Vaste wanden', waarom: 'Daar staat waarom alleen een geheel aantal halve golflengtes past.' }]
  },
  'put-knopen': {
    snap: `<p>Twee woorden uit de leer van golven:</p>
<ul><li>een <b>knoop</b> is een plek waar de golf altijd nul is;</li>
<li>een <b>buik</b> is een plek waar de golf het sterkst is.</li></ul>
<p>Tel de bogen in het beeld. Elke boog is een buik. Tussen twee bogen in ligt een knoop.</p>
<p>Een voorbeeld: bij n = 4 zie je vier bogen. Daartussen liggen drie knopen. De twee wanden tellen niet mee: daar is Ψ altijd nul, bij elke n.</p>
<p>Wat betekent een knoop? Op die plek is de kans om het deeltje te vinden nul. Het deeltje kan links en rechts van de knoop zijn, maar je vindt het nooit precies daar.</p>
<div data-uh-anim="qu-knopen"></div>`,
    meer: `<p>Het klinkt vreemd: het deeltje kan links en rechts van een knoop zijn, maar nooit op de knoop. Hoe komt het dan aan de andere kant?</p>
<p>Die vraag gaat uit van een deeltje dat een baan volgt, zoals een knikker. Dat beeld klopt hier niet. In deze toestand heeft het deeltje geen baan. Er is alleen een kansverdeling.</p>
<p>Voor grote n liggen de buiken heel dicht op elkaar. Een meetinstrument ziet de losse buiken dan niet meer en meet overal ongeveer dezelfde kans. Dat is wat je van een gewoon balletje verwacht dat heen en weer stuitert: het is overal even vaak. Zo gaat de quantummechanica bij grote quantumgetallen over in de gewone mechanica.</p>
<div data-uh-anim="qu-buiken"></div>`
  },
  'put-breder': {
    snap: `<p>Ga terug naar de gitaarsnaar. Een lange snaar geeft een lage toon, een korte snaar een hoge toon. Op een korte snaar passen alleen korte golven.</p>
<p>In de put gaat het net zo:</p>
<ol><li>Smalle put: alleen korte golflengtes passen.</li>
<li>Korte golflengte betekent grote impuls (p = h/λ).</li>
<li>Grote impuls betekent veel bewegingsenergie.</li></ol>
<p>Een smalle put geeft dus hoge energieën, die ver uit elkaar liggen. Een brede put geeft lage energieën, dicht bij elkaar.</p>
<p>In de formule staat L in het kwadraat onder de deelstreep. Maak je de put drie keer zo breed, dan worden alle energieën 3² = 9 keer zo klein.</p>
<div data-uh-anim="qu-breed"></div>`,
    meer: `<p>Maak de put steeds breder. De treden komen steeds dichter bij elkaar. Bij een put van een millimeter is het verschil tussen twee treden zo klein, dat je het niet meer kunt meten. De trap is dan een helling geworden: elke energie lijkt mogelijk.</p>
<p>Daarom merk je in het dagelijks leven niets van energieniveaus.</p>
<p>Het omgekeerde zie je in de kern van een atoom. Die is honderdduizend keer zo klein als het atoom zelf. Deeltjes die daar opgesloten zitten, hebben niveaus die miljoenen elektronvolt uit elkaar liggen. Daarom komt er bij kernreacties zoveel meer energie vrij dan bij chemische reacties.</p>
<div data-uh-anim="qu-helling"></div>`
  },

  /* ---------- Atomaire orbitalen ---------- */
  'orb-wolk': {
    snap: `<p>De wolk is geen foto van het atoom. Het elektron is ook niet "uitgesmeerd" tot een wolk.</p>
<p>Zo is het beeld gemaakt: stel dat je de plaats van het elektron meet en een stip zet. Daarna maak je het atoom opnieuw, precies zo, en meet je weer. Dat doe je duizenden keren. Alle stippen samen geven de wolk.</p>
<p>Vergelijk het met een dartbord na een avond gooien. Elk gaatje is één worp. Rond de roos zitten de meeste gaatjes. Het bord laat zien waar de kans groot was.</p>
<p>De wolk is in drie richtingen uitgestrekt, maar je scherm is plat. Stippen vóór en achter de kern vallen over elkaar. Draai het beeld om dat verschil te zien.</p>
<div data-uh-anim="qu-dart"></div>`,
    meer: `<p>Op school teken je een atoom vaak met elektronen in cirkels om de kern. Dat is het model van Bohr uit 1913. Het geeft de juiste energieën voor waterstof, maar het beeld van een baan klopt niet.</p>
<p>Een elektron in een baan zou op elk moment een bepaalde plaats én een bepaalde snelheid hebben. Dat kan volgens de onbepaaldheidsrelatie niet.</p>
<p>Er is nog een verschil. In het model van Bohr draait het elektron in de laagste toestand rond. In het echte 1s-orbitaal heeft het elektron helemaal geen draaiing om de kern. De wolk is een bol, zonder voorkeursrichting.</p>
<p>Het woord <b>orbitaal</b> is bedacht om het verschil met een baan (in het Engels: orbit) aan te geven.</p>
<div data-uh-anim="qu-bohr"></div>`,
    voorkennis: [{ naar: 'spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Daar werk je met de energieniveaus van waterstof en het model van Bohr.' }]
  },
  'orb-hoek': {
    snap: `<p>Bij de put had je knopen: punten waar Ψ nul is. Een atoom heeft drie richtingen. Een knoop is daar geen punt, maar een heel <b>oppervlak</b>.</p>
<p>Een p-orbitaal lijkt op een halter: twee lobben met de kern ertussen. Het knoopvlak is het platte vlak precies tussen de lobben, door de kern heen. Op dat vlak vind je het elektron nooit.</p>
<p>Plus en min zijn hier <b>geen ladingen</b>. Het elektron is overal negatief geladen. Het teken hoort bij Ψ, zoals een golf een berg en een dal heeft. De ene lob is de berg, de andere het dal.</p>
<p>Voor de kans maakt het teken niet uit: je neemt het kwadraat. In beide lobben is de kans even groot.</p>
<div data-uh-anim="qu-halter"></div>`,
    meer: `<p>Het teken van Ψ lijkt dan onbelangrijk, maar het bepaalt hoe atomen aan elkaar binden.</p>
<p>Komen twee atomen dicht bij elkaar, dan overlappen hun orbitalen. De golven tellen op, net als bij de dubbele spleet.</p>
<ul><li><b>Zelfde teken:</b> de golven versterken elkaar. Tussen de kernen komt extra kans om het elektron te vinden. Dat trekt de kernen naar elkaar toe: een binding.</li>
<li><b>Tegengesteld teken:</b> de golven doven elkaar uit. Tussen de kernen ontstaat een knoop. Dat geeft geen binding.</li></ul>
<p>De drie p-orbitalen staan loodrecht op elkaar, langs de x-, y- en z-as. Daar komt de ruimtelijke vorm van moleculen vandaan.</p>
<div data-uh-anim="qu-binding"></div>`,
    voorkennis: [{ stap: 'put-knopen', tekst: 'Knopen en buiken', waarom: 'Daar zie je knopen eerst in één richting.' }]
  },
  'orb-radiaal': {
    snap: `<p>Er zijn twee soorten knopen in een atoom:</p>
<div class="tabelvak"><table><thead><tr><th>Soort</th><th>Vorm</th><th>Aantal</th></tr></thead><tbody>
<tr><td>hoekknoop</td><td>vlak door de kern</td><td>l</td></tr>
<tr><td>radiale knoop</td><td>bol om de kern</td><td>n&nbsp;−&nbsp;l&nbsp;−&nbsp;1</td></tr></tbody></table></div>
<p>Een radiale knoop is een bolschil op een vaste afstand van de kern. Binnen die bol heeft Ψ het ene teken, erbuiten het andere. Op de bol zelf is Ψ nul.</p>
<p>Zie een 2s-orbitaal als een ui met twee lagen: een kleine bol in het midden en een dikkere schil eromheen. Daartussen zit een lege laag.</p>
<p>Voorbeelden van tellen: een 3s-orbitaal heeft 3 − 0 − 1 = 2 radiale knopen. Een 3d-orbitaal heeft er 3 − 2 − 1 = 0, en wel 2 hoekknopen.</p>
<div data-uh-anim="qu-ui"></div>`,
    meer: `<p>Tel de twee soorten knopen bij elkaar op: l + (n − l − 1) = n − 1. Het totaal hangt alleen af van n.</p>
<p>Dat is hetzelfde patroon als in de put: de toestand met nummer n heeft n − 1 knopen. Meer knopen betekent een korter golvende Ψ, en dus meer energie.</p>
<p>Het verklaart ook iets bijzonders aan waterstof. Een 3s-, een 3p- en een 3d-orbitaal zien er heel verschillend uit, maar ze hebben allemaal twee knopen. In waterstof hebben ze dezelfde energie.</p>
<p>De afstand a₀ in de uitleg is de <b>bohrstraal</b>: 0,053 nm. Dat is de natuurlijke lengtemaat van een atoom.</p>
<div data-uh-anim="qu-tweeknopen"></div>`,
    voorkennis: [{ stap: 'orb-hoek', tekst: 'Hoekknopen', waarom: 'Daar staat wat een knoopvlak is en wat het teken van Ψ betekent.' }]
  },
  'orb-afstand': {
    snap: `<p>Er zijn twee vragen die op elkaar lijken, maar een ander antwoord hebben.</p>
<ol><li>"Wat is de kans in een klein blokje ruimte op deze plek?" Dat is |Ψ|².</li>
<li>"Wat is de kans op deze <b>afstand</b> van de kern, in welke richting dan ook?" Dat is P(r).</li></ol>
<p>Voor de tweede vraag tel je alle blokjes op dezelfde afstand bij elkaar op. Die blokjes vormen samen een dunne bolschil.</p>
<p>Vergelijk het met een stad. In het centrum wonen de meeste mensen per straat. Toch wonen er meer mensen in de ring op 5 km van het centrum, want die ring is veel groter.</p>
<p>Dicht bij de kern is de bolschil heel klein. Ver weg is de schil groot, maar daar is |Ψ|² bijna nul. Ertussenin ligt een top.</p>
<p>Kijk wat er gebeurt als de schil groter wordt.</p>
<div data-uh-anim="bolschil"></div>`,
    meer: `<p>Voor het 1s-orbitaal van waterstof ligt de top van P(r) precies bij r = a₀, de bohrstraal van 0,053 nm.</p>
<p>Dat is dezelfde afstand als de straal van de binnenste baan in het oude model van Bohr. Bohr had dus de goede afstand, maar een verkeerd beeld. Het elektron draait niet op die afstand rond. Het is de afstand waarop je het elektron het <b>vaakst</b> vindt. Het kan ook dichterbij of verder weg zijn.</p>
<p>De factor r² komt van de oppervlakte van een bol: 4πr². Een schil met een twee keer zo grote straal heeft een vier keer zo grote oppervlakte, en dus vier keer zoveel ruimte.</p>
<div data-uh-anim="qu-schil"></div>`
  },

  /* ---------- Quantumgetallen en energieniveaus ---------- */
  'qg-schil': {
    snap: `<p>Zie de quantumgetallen als een adres. n is de verdieping van een flat. l is het soort kamer op die verdieping.</p>
<p>De regel is: hoe hoger de verdieping, hoe meer soorten kamers. Op verdieping n zijn er n soorten, genummerd vanaf 0.</p>
<div class="tabelvak"><table><thead><tr><th>n</th><th>l mag zijn</th><th>Letters</th></tr></thead><tbody>
<tr><td>1</td><td>0</td><td>1s</td></tr>
<tr><td>2</td><td>0, 1</td><td>2s, 2p</td></tr>
<tr><td>4</td><td>0, 1, 2, 3</td><td>4s, 4p, 4d, 4f</td></tr></tbody></table></div>
<p>De naam van een orbitaal is het getal n met de letter van l erachter. Een 4d-orbitaal heeft dus n = 4 en l = 2.</p>
<p>Een 2d-orbitaal bestaat niet: bij n = 2 is l hoogstens 1.</p>
<div data-uh-anim="qu-flat"></div>`,
    meer: `<p>Waarom mag l niet groter zijn dan n − 1? Dat volgt uit het tellen van knopen.</p>
<p>Een orbitaal met hoofdquantumgetal n heeft in totaal n − 1 knopen. Daarvan zijn er l hoekknopen. Je kunt niet meer hoekknopen hebben dan het totaal. Dus is l hoogstens n − 1.</p>
<p>Wat stelt l voor? Het zegt hoeveel draaiing het elektron om de kern heeft: het <b>baanimpulsmoment</b>. Bij l = 0 is dat nul.</p>
<p>De letters komen uit het begin van de spectroscopie. Onderzoekers noemden reeksen spectraallijnen <i>sharp</i>, <i>principal</i>, <i>diffuse</i> en <i>fundamental</i>. Pas later bleek dat die reeksen bij l = 0, 1, 2 en 3 horen. De letters zijn gebleven.</p>
<div data-uh-anim="qu-knopentellen"></div>`,
    voorkennis: [{ stap: 'orb-radiaal', tekst: 'Radiale knopen', waarom: 'Daar tel je hoekknopen en radiale knopen.' }]
  },
  'qg-richting': {
    snap: `<p>Het adres is nog niet af. Na de verdieping (n) en het soort kamer (l) komen nog twee getallen.</p>
<p><b>mₗ</b> zegt welke kamer van dat soort. De kamers verschillen alleen in richting. mₗ loopt van −l tot en met +l, in hele stappen.</p>
<p class="uh-som">l = 1 &nbsp;→&nbsp; mₗ = −1, 0 of +1 &nbsp;(drie p-orbitalen)</p>
<p><b>mₛ</b> zegt welke van de twee plekken in die kamer: +½ of −½. Vaak getekend als pijltje omhoog of omlaag.</p>
<p>Tel je voor l = 1 alles op, dan kom je op 3 × 2 = 6 plekken. Daarom is het p-blok in het periodiek systeem zes kolommen breed.</p>
<p>Een voorbeeld van een geldig adres: (4, 3, −3, +½). Niet geldig: (2, 1, 2, −½), want bij l = 1 kan mₗ niet 2 zijn.</p>
<div data-uh-anim="qu-kamers"></div>`,
    meer: `<p>Spin wordt vaak uitgelegd als "het elektron draait om zijn as". Dat is een beeld, en het klopt niet letterlijk. Een elektron heeft voor zover bekend geen afmeting, dus er is niets dat kan ronddraaien. Spin is een eigenschap die het elektron gewoon heeft, net als lading.</p>
<p>Spin is wel te meten. In 1922 stuurden Otto Stern en Walther Gerlach zilveratomen door een ongelijkmatig magneetveld. De bundel splitste in precies twee delen. Niet in een brede veeg, zoals je van kleine magneetjes in willekeurige richtingen zou verwachten.</p>
<p>Het belang van de vier getallen: twee elektronen in één atoom kunnen nooit hetzelfde adres hebben. Dat is het <b>uitsluitingsprincipe van Pauli</b>. Daardoor vullen elektronen de schillen één voor één op.</p>
<div data-uh-anim="qu-stern"></div>`,
    voorkennis: [{ naar: '../scheikunde/periodiek-systeem/index.html', tekst: 'Periodiek systeem: ontstaan en grenzen', waarom: 'Daar zie je bij De bouw van het systeem de blokken van 2, 6, 10 en 14 kolommen.' }]
  },
  'qg-een': {
    snap: `<p>Twee dingen in de formule vragen uitleg: het minteken en het kwadraat.</p>
<p><b>Het minteken.</b> De nul is gekozen bij een elektron dat net los is van de kern en stilstaat. Een gebonden elektron heeft minder energie dan dat. Dus een negatief getal. Hoe negatiever, hoe steviger het elektron vastzit.</p>
<p><b>Het kwadraat.</b> n² staat onder de deelstreep. Bij grotere n ligt de energie dichter bij nul.</p>
<p>Voor waterstof (Z = 1), afgerond:</p>
<p class="uh-som">E₄ ≈ −13,6 / 4² = −0,85 eV &nbsp;en&nbsp; E₅ ≈ −13,6 / 5² = −0,54 eV</p>
<p>De niveaus kruipen naar boven steeds dichter tegen elkaar aan. Dat is anders dan in de put, waar ze juist verder uit elkaar gaan.</p>
<div data-uh-anim="qu-kruipen"></div>`,
    meer: `<p>De factor Z² maakt de formule ook bruikbaar voor ionen met nog maar één elektron, zoals He⁺ (Z = 2) en Li²⁺ (Z = 3).</p>
<p>Voor He⁺ zijn alle energieën 2² = 4 keer zo groot als voor waterstof. Het elektron zit vier keer zo stevig vast. Om het helemaal los te maken uit de laagste toestand heb je 4 × 13,6 = 54,4 eV nodig. Dat klopt met de meting.</p>
<p>Dat de energie bij één elektron niet van l afhangt, is een bijzonderheid van de elektrische kracht, die precies met 1/r² afneemt. Zodra er iets verandert aan die kracht, zoals door een tweede elektron, verdwijnt die bijzonderheid.</p>
<div data-uh-anim="qu-helium"></div>`,
    voorkennis: [{ naar: 'spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Daar reken je met deze energieniveaus en met het licht bij een sprong.' }]
  },
  'qg-meer': {
    snap: `<p>Bij één elektron is er maar één kracht: de aantrekking door de kern. Bij twee elektronen komt er een tweede bij: de elektronen stoten elkaar af.</p>
<p>Neem helium met één elektron in 1s en één in de tweede schil. Het binnenste elektron zit tussen de kern en het buitenste elektron in. Het schermt een deel van de kernlading af. Het buitenste elektron "voelt" daardoor minder dan de volle lading van de kern.</p>
<p>Hoeveel minder, hangt af van de vorm van het orbitaal:</p>
<ul><li>een <b>s-orbitaal</b> heeft ook kans vlak bij de kern, binnen het afschermende elektron;</li>
<li>een <b>p-orbitaal</b> heeft een knoop op de kern en blijft er meer buiten.</li></ul>
<p>Die twee voelen dus een andere aantrekking. Daardoor verschilt hun energie.</p>
<div data-uh-anim="qu-scherm"></div>`,
    meer: `<p>Voor atomen met meer dan één elektron bestaat geen exacte formule meer. De energieën komen uit benaderingen en uit metingen.</p>
<p>De <b>opbouwregel</b> zegt in welke volgorde de orbitalen meestal gevuld worden: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, enzovoort. Opvallend: 4s komt vóór 3d.</p>
<p>Het is een vuistregel. Er zijn uitzonderingen. Chroom en koper hebben bijvoorbeeld maar één elektron in 4s, omdat een half of helemaal gevulde d-schil gunstig is.</p>
<p>Deze volgorde bepaalt de vorm van het periodiek systeem: welke blokken er zijn en hoe lang de perioden zijn.</p>
<div data-uh-anim="qu-vullen"></div>`,
    voorkennis: [{ stap: 'qg-een', tekst: 'Eén elektron', waarom: 'Daar staat de formule die geldt zolang er maar één elektron is.' }]
  },

  vervolg: [
    { naar: 'spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Daar gebruik je de energieniveaus om de kleuren van het licht van waterstof uit te rekenen.' },
    { naar: 'energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Daar zie je wat er met energieniveaus gebeurt als heel veel atomen bij elkaar zitten.' },
    { naar: '../scheikunde/periodiek-systeem/index.html', tekst: 'Periodiek systeem: ontstaan en grenzen', waarom: 'Daar zie je hoe de quantumgetallen de vorm van het periodiek systeem bepalen.' }
  ]
};

/* Verklarende animaties bij de hulpknoppen (issue #2266, ronde 5). Elk bestand heeft een rekenmodel zonder DOM, gebouwd op
   model.js en orbitaalmodel.js van dit lab; de getallen zijn vastgelegd in bronnen/tests/quantum-animaties.test.mjs.
   Bij Een piek uit golven (ob-piek) staat geen animatie: het labbeeld telt de golven daar al op, met een eigen schuif. */
golvenAnimatie('twee-golven');
lopersAnimatie('hardlopers');
schilAnimatie('bolschil');
