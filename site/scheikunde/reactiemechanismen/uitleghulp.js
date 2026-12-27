/* Reactiemechanismen (vwo) — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { estafetteAnimatie } from './estafette.js';
import { kassaAnimatie } from './kassa.js';
/* Animaties (issue #2266, ronde 6) */
estafetteAnimatie('estafette');
kassaAnimatie('kassa');

export const HULP = {
  'm-wat': {
    snap: `<p>Een reactievergelijking is een foto van het begin en een foto van het eind. Het mechanisme is de <b>film</b> ertussen.</p>
<p>Een vergelijking met schaken: de vergelijking zegt welke stukken er aan het begin en aan het eind staan. Het mechanisme noemt alle zetten.</p>
<p>In elke zet gebeurt er iets met elektronenparen. Een binding is een paar, dus:</p>
<ul><li>een paar dat weggaat, is een binding die <b>breekt</b>;</li><li>een paar dat ergens aankomt, is een binding die <b>ontstaat</b>.</li></ul>
<p>Daarom heb je lewisstructuren nodig. In een gewone structuurformule zie je de vrije paren niet, en juist die doen vaak de eerste zet.</p>`,
    meer: `<p>Niemand kan de zetten rechtstreeks zien. Hoe weet men dan wat het mechanisme is? Met aanwijzingen, zoals een rechercheur.</p>
<ul><li><b>Snelheid.</b> Maakt het uit hoeveel van een stof er is? Zo niet, dan doet die stof niet mee in de langzaamste stap.</li>
<li><b>Vangen.</b> Voeg een andere stof toe die met een tussenproduct kan reageren. Vind je het nieuwe product, dan bestond dat tussenproduct echt.</li>
<li><b>Merken.</b> Vervang een atoom door een zwaardere isotoop en kijk waar het eindigt.</li></ul>
<p>Een mechanisme kun je weerleggen, maar nooit helemaal bewijzen. Het is het beste verhaal dat bij alle metingen past.</p>`,
    voorkennis: [{ naar: '../bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar leer je lewisstructuren tekenen, met de vrije elektronenparen.' }]
  },
  'm-pijlen': {
    snap: `<p>De pijl volgt de <b>elektronen</b>, niet het atoom. Begin dus nooit bij een pluslading: daar zijn juist te weinig elektronen.</p>
<p>Een voorbeeld: NH₃ + H⁺ → NH₄⁺.</p>
<ul><li><b>Fout:</b> een pijl van H⁺ naar N, omdat H⁺ daarheen gaat.</li>
<li><b>Goed:</b> een pijl van het vrije paar op N naar H⁺. N levert de elektronen.</li></ul>
<p>Controleer elke pijl met twee vragen.</p>
<ol><li>Staat er bij het begin een paar: puntjes of een streepje?</li>
<li>Krijgt het atoom aan het eind niet te veel? Heeft het al een octet, dan moet er tegelijk een ander paar weg, met een tweede pijl.</li></ol>`,
    meer: `<p>Met de pijlen reken je de ladingen na. In het voorbeeld had N het vrije paar eerst helemaal voor zich. Nu deelt het dat paar. N raakt dus één elektron kwijt en krijgt formele lading +1. H⁺ krijgt er één bij en wordt neutraal.</p>
<p>De totale lading blijft bij elke stap gelijk: voor de pijl +1, na de pijl +1. Klopt dat niet, dan is er een pijl vergeten of te veel.</p>
<p>De hele pijl verplaatst twee elektronen, de <b>vishaak</b> één. Bij vishaken komen er dus altijd twee samen om één nieuwe binding te maken.</p>`,
    voorkennis: [{ stap: 'm-wat', tekst: 'Stap: Wat is een reactiemechanisme?', waarom: 'Daar staat wat er met elektronenparen gebeurt als een binding breekt of ontstaat.' }]
  },
  'm-splitsing': {
    snap: `<p>Een binding is twee elektronen. Als die breekt, moeten de twee worden verdeeld. Er zijn maar twee manieren.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>homolytisch</th><th>heterolytisch</th></tr></thead><tbody>
<tr><td>verdeling</td><td>1 en 1</td><td>2 en 0</td></tr><tr><td>er ontstaan</td><td>radicalen</td><td>ionen</td></tr>
<tr><td>pijl</td><td>twee vishaken</td><td>één hele pijl</td></tr></tbody></table></div>
<p>Een voorbeeld: HBr kan op beide manieren breken.</p>
<p class="uh-som">homolytisch: H–Br → H· + Br·<br>heterolytisch: H–Br → H⁺ + Br⁻</p>
<p><b>Homo</b> is gelijk, <b>hetero</b> is verschillend. Dat gaat over de verdeling, niet over de atomen.</p>`,
    meer: `<p>Welke van de twee gebeurt, hangt af van de binding en van de omgeving.</p>
<ul><li>In een gas of een apolair oplosmiddel, met licht of hitte, breekt een binding meestal homolytisch. Ionen uit elkaar trekken zou daar veel te veel energie kosten.</li>
<li>In een polair oplosmiddel zoals water gaat het vaak heterolytisch. De watermoleculen draaien hun δ−-kant naar het positieve ion en hun δ+-kant naar het negatieve. Dat levert zoveel energie op dat de splitsing lukt.</li></ul>
<p>Is de binding al polair, dan ligt vast wie het paar krijgt: het atoom met de grootste elektronegativiteit.</p>`
  },
  'r-initiatie': {
    snap: `<p><b>Initiatie</b> betekent begin. Vooraf zijn er geen radicalen, daarna wel. Dat is het kenmerk van deze fase: van nul naar twee.</p>
<p>Waarom is een radicaal zo reactief? Elektronen zitten het liefst in paren. Het ongepaarde elektron zoekt een partner en trekt die desnoods uit een ander molecuul.</p>
<p>Een radicaal is iets anders dan een ion. Een chloorradicaal heeft 7 valentie-elektronen, net als een gewoon chlooratoom. Er is dus geen lading. De punt in Cl· is het ene losse elektron. De andere zes teken je er vaak niet bij.</p>`,
    meer: `<p>Waarom breekt het licht wel het halogeenmolecuul en niet het alkaan? Vergelijk de bindingsenergie met de energie van licht.</p>
<div class="tabelvak"><table><thead><tr><th>binding</th><th>kJ/mol</th><th>licht nodig</th></tr></thead><tbody>
<tr><td>Cl–Cl</td><td>242</td><td>tot 494&nbsp;nm: blauw</td></tr><tr><td>C–H</td><td>413</td><td>tot 290&nbsp;nm: uv</td></tr></tbody></table></div>
<p>Gewoon daglicht bevat genoeg blauw om Cl–Cl te splitsen. Voor C–H is uv-licht nodig dat de ozonlaag vrijwel tegenhoudt.</p>
<p>Er hoeven maar weinig moleculen te worden gesplitst. Elk radicaal zet een lange reeks reacties in gang.</p>`,
    voorkennis: [{ stap: 'm-splitsing', tekst: 'Stap: Homolytisch en heterolytisch', waarom: 'Daar staat hoe een binding in twee radicalen breekt.' }]
  },
  'r-propagatie': {
    snap: `<p>Zie het als een estafette. De loper wisselt, maar er is altijd precies één stokje: het ongepaarde elektron.</p>
<p>Een voorbeeld: propaan met broom.</p>
<ol><li>C₃H₈ + Br· → C₃H₇· + HBr</li><li>C₃H₇· + Br₂ → C₃H₇Br + Br·</li></ol>
<p>Tel de radicalen: in elke stap één erin en één eruit. In stap 2 komt Br· terug, en dat kan weer aan stap 1 beginnen.</p>
<div data-uh-anim="estafette"></div>
<p>Tel de twee stappen bij elkaar op en streep weg wat links en rechts staat. Je houdt de gewone vergelijking over:</p>
<p class="uh-som">C₃H₈ + Br₂ → C₃H₇Br + HBr</p>`,
    meer: `<p>Een kettingreactie kan heel lang doorgaan. Eén chloorradicaal kan zo duizenden moleculen omzetten.</p>
<p>In de ozonlaag was dat een ramp. Uit cfk's, vroeger gebruikt in spuitbussen en koelkasten, maakt uv-licht chloorradicalen los.</p>
<p class="uh-som">Cl· + O₃ → ClO· + O₂<br>ClO· + O → Cl· + O₂</p>
<p>Het chloorradicaal komt er weer uit en begint opnieuw. Het werkt dus als katalysator. In 1987 spraken landen af om cfk's te verbieden. De ozonlaag herstelt zich sindsdien langzaam.</p>`,
    voorkennis: [{ stap: 'r-initiatie', tekst: 'Stap: Radicaalreactie: initiatie', waarom: 'Daar staat waar het eerste radicaal vandaan komt.' }]
  },
  'r-terminatie': {
    snap: `<p><b>Terminatie</b> betekent einde. Twee radicalen vinden elkaar en vormen samen een paar. Van twee radicalen naar nul.</p>
<p>Je herkent de drie fasen door te tellen.</p>
<div class="tabelvak"><table><thead><tr><th>radicalen voor → na</th><th>fase</th></tr></thead><tbody>
<tr><td>0 → 2</td><td>initiatie</td></tr><tr><td>1 → 1</td><td>propagatie</td></tr><tr><td>2 → 0</td><td>terminatie</td></tr></tbody></table></div>
<p>Bij het voorbeeld met propaan en broom kunnen twee propylradicalen elkaar treffen:</p>
<p class="uh-som">C₃H₇· + C₃H₇· → C₆H₁₄</p>
<p>Zo ontstaat een langere keten dan je had. Een spoor daarvan in het mengsel wijst erop dat er radicalen waren.</p>`,
    meer: `<p>Waarom stopt de reactie niet meteen, als twee radicalen zo graag samengaan? Er zijn er heel weinig. Een radicaal botst miljoenen keren tegen een gewoon molecuul voordat het een ander radicaal tegenkomt.</p>
<p>Je kunt de keten ook met opzet stoppen. Een <b>antioxidant</b> geeft een H-atoom aan een radicaal en wordt zelf een radicaal dat bijna niet reageert. De estafette stopt.</p>
<p>In boter en olie gaat vet zo ranzig: een kettingreactie met zuurstof uit de lucht. Vitamine E remt dat, ook in de membranen van je eigen cellen.</p>`,
    voorkennis: [{ stap: 'r-propagatie', tekst: 'Stap: Propagatie', waarom: 'Daar staat hoe de keten doorloopt.' }]
  },
  'i-nucleofiel': {
    snap: `<p>Het tweede deel, <b>-fiel</b>, betekent: houdt van.</p>
<ul><li><b>Nucleo</b>fiel: houdt van kernen, dus van plus. Het heeft zelf elektronen te geven.</li>
<li><b>Elektro</b>fiel: houdt van elektronen. Het heeft er zelf te weinig.</li></ul>
<p>Een voorbeeld: NH₃ met CH₃Br.</p>
<ol><li>Wie heeft een vrij elektronenpaar te geven? N in NH₃: het nucleofiel.</li>
<li>Waar is een tekort? Br trekt aan de elektronen van de C–Br-binding. C is δ+: het elektrofiel.</li>
<li>De pijl loopt van N naar C.</li></ol>
<p>Ook Br in CH₃Br heeft vrije paren. Maar Br is niet het atoom waar de nieuwe binding komt.</p>`,
    meer: `<p>Een zuur-basereactie past in hetzelfde schema. Een base geeft een elektronenpaar aan H⁺. De base is dan het nucleofiel en H⁺ het elektrofiel. Veel goede basen zijn dus ook goede nucleofielen.</p>
<p>Er is wel een verschil. Bij een base gaat het om H⁺, bij een nucleofiel meestal om een C-atoom. Een groot deeltje kan makkelijk bij een H aan de buitenkant komen, maar niet bij een C-atoom dat midden tussen andere groepen zit. Zo'n deeltje is een goede base en een slecht nucleofiel.</p>
<p>Je lichaam zit vol met deze reacties. In veel enzymen zit een nucleofiel dat een binding in je voedsel aanvalt.</p>`,
    voorkennis: [{ stap: 'm-pijlen', tekst: 'Stap: Elektronenpijlen', waarom: 'Daar staat waar een pijl begint en eindigt.' }]
  },
  'i-stap1': {
    snap: `<p>Br₂ bestaat uit twee gelijke atomen en is apolair. Waar komt dan de plus vandaan?</p>
<ol><li>In C=C zitten twee elektronenparen dicht bij elkaar. Dat is een plek met veel negatieve lading.</li>
<li>Komt een Br₂-molecuul in de buurt, dan worden zijn elektronen weggeduwd. De voorste Br wordt δ+, de achterste δ−.</li>
<li>Een paar uit C=C valt de voorste Br aan. Er ontstaat een C–Br-binding.</li>
<li>Tegelijk krijgt de achterste Br het hele paar van Br–Br en vertrekt als Br⁻.</li></ol>
<p>Het andere C-atoom van C=C is nu zijn deel van het paar kwijt. Het heeft nog maar drie bindingen en is positief: het carbokation.</p>`,
    meer: `<p>De werkelijkheid is iets ingewikkelder. Het broomatoom dat net gebonden is, heeft zelf vrije elektronenparen en zit vlak naast de plus. Het deelt een paar met het positieve C-atoom. Er ontstaat een ring van drie: twee C-atomen en één Br. Dat heet een <b>bromoniumion</b>.</p>
<p>Hoe weet men dat? Br⁻ kan in stap 2 alleen nog van de andere kant bij het C-atoom komen, want aan de ene kant zit het eerste Br in de weg. Bij een alkeen in een ring zitten de twee Br-atomen in het product dan ook altijd aan verschillende kanten. Bij een los carbokation zou je beide vormen verwachten.</p>
<p>Op school teken je het carbokation. Dat is hier genoeg om het product te voorspellen.</p>`,
    voorkennis: [{ stap: 'i-nucleofiel', tekst: 'Stap: Nucleofiel en elektrofiel', waarom: 'Daar staat waarom C=C als nucleofiel werkt.' }]
  },
  'i-stap2': {
    snap: `<p>Na stap 1 is er een positief C-atoom. Dat neemt een elektronenpaar aan van <b>iedereen</b> die er een te geven heeft. Het kiest niet, het neemt wie er het eerst is.</p>
<p>Zo werk je een mengsel uit.</p>
<ol><li>Stap 1 ligt vast: de eerste C krijgt een Br.</li>
<li>Schrijf alle nucleofielen op die in de oplossing zitten.</li>
<li>Teken voor elk een product.</li></ol>
<p>Een voorbeeld: etheen met broom, opgelost in methanol, CH₃OH. Nucleofielen zijn Br⁻ en methanol, met vrije paren op O.</p>
<ul><li>Br⁻ geeft BrCH₂–CH₂Br.</li><li>Methanol geeft, na afstaan van H⁺, BrCH₂–CH₂–OCH₃.</li></ul>`,
    meer: `<p>Een product zoals BrCH₂–CH₂–OCH₃ is een sterke aanwijzing voor twee stappen. Zou Br₂ er in één keer op gaan, met beide atomen tegelijk, dan kwam er nooit iets anders aan de tweede C.</p>
<p>Welk product je het meest krijgt, hangt af van twee dingen: hoeveel er van elk nucleofiel is en hoe goed het aanvalt. Een oplosmiddel is een matig nucleofiel, maar er is zoveel van dat het vaak wint.</p>
<p>Wil je alleen het product met twee broomatomen, dan kies je dus een oplosmiddel zonder vrije paren die kunnen aanvallen, zoals hexaan.</p>`,
    voorkennis: [{ stap: 'i-stap1', tekst: 'Stap: Ionaire additie: stap 1', waarom: 'Daar staat hoe het carbokation ontstaat.' }]
  },
  'i-14': {
    snap: `<p>Teken het ion na stap 1 en nummer de C-atomen. Br zit op C1, de plus op C2. Daarnaast ligt C3=C4.</p>
<ol><li>C2 komt elektronen tekort. Het paar van C3=C4 ligt vlakbij en schuift op naar C2–C3.</li>
<li>Nu is er een dubbele binding tussen C2 en C3.</li>
<li>C4 is dat paar kwijt en is positief.</li></ol>
<p>De plus kan op C2 of op C4 zitten, nooit op C3. C3 houdt steeds een dubbele binding, eerst naar rechts en dan naar links.</p>
<p>De getallen in 1,2 en 1,4 zijn de plekken van de twee nieuwe atomen. Ze hebben niets te maken met de plek van de dubbele binding.</p>`,
    meer: `<p>Welk product krijg je het meest? Dat hangt af van de temperatuur. Metingen bij de additie van HBr aan hetzelfde dieen laten dat mooi zien.</p>
<div class="tabelvak"><table><thead><tr><th>temperatuur</th><th>1,2</th><th>1,4</th></tr></thead><tbody>
<tr><td>−80 °C</td><td>80%</td><td>20%</td></tr><tr><td>40 °C</td><td>20%</td><td>80%</td></tr></tbody></table></div>
<p>Bij lage temperatuur wint wat het <b>snelst</b> ontstaat: Br⁻ is nog dicht bij C2. Bij hogere temperatuur kan de laatste stap ook terug. Dan wint wat het <b>stabielst</b> is: het product met de dubbele binding in het midden.</p>
<p>De natuur gebruikt ook 1,4-koppeling. Rubber bestaat uit dieenmoleculen die op C1 en C4 aan elkaar zitten.</p>`,
    voorkennis: [{ naar: '../bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar staat bij Mesomerie dat één deeltje met meer grensstructuren getekend wordt.' }]
  },
  's-substitutie': {
    snap: `<p>Denk aan een rij bij een kassa. Pakken gaat snel, betalen gaat langzaam. Extra mensen die pakken helpen niet. Alleen een snellere kassa helpt. De kassa is de <b>snelheidsbepalende stap</b>.</p>
<div data-uh-anim="kassa"></div>
<p>Pas dat toe op de twee routes van een substitutie.</p>
<div class="tabelvak"><table><thead><tr><th>route</th><th>in de langzaamste stap</th></tr></thead><tbody>
<tr><td>één stap</td><td>halogeenalkaan én nucleofiel</td></tr>
<tr><td>via een carbokation</td><td>alleen het halogeenalkaan</td></tr></tbody></table></div>
<p>Bij de eerste route versnelt elk van de twee stoffen de reactie als je er meer van toevoegt. Bij de tweede route moet het halogeenatoom eerst uit zichzelf vertrekken. Het nucleofiel staat dan nog te wachten.</p>`,
    meer: `<p>Wanneer gaat het in één stap en wanneer via een carbokation? Kijk naar het C-atoom met het halogeen.</p>
<ul><li>Zitten er vooral <b>H-atomen</b> aan, dan is er ruimte. Het nucleofiel kan er van achteren bij: één stap.</li>
<li>Zitten er <b>drie C-atomen</b> aan, dan is de weg geblokkeerd. Maar die C-atomen schuiven wel een beetje elektronen naar de plus. Het carbokation is daardoor stabieler: twee stappen.</li></ul>
<p>Bij een aanval van achteren klapt het molecuul om, zoals een paraplu in de wind. Dat is te meten bij een asymmetrisch C-atoom: het product is dan het spiegelbeeld van wat je anders zou verwachten.</p>
<p>In het hoger onderwijs heten de routes SN2 en SN1. Het cijfer is het aantal deeltjes in de langzaamste stap.</p>`,
    voorkennis: [{ naar: '../reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar zie je wat de concentratie met de snelheid doet.' }]
  },

  vervolg: [
    { naar: '../../hoger-onderwijs/reactiemechanismen/index.html', tekst: 'Substitutie en eliminatie (SN1, SN2, E1, E2)', waarom: 'Daar ga je op hbo- en wo-niveau verder met de twee routes van een substitutie.' },
    { naar: '../../hoger-onderwijs/additie/index.html', tekst: 'Additie aan alkenen', waarom: 'Daar zie je het bromoniumion en andere addities.' },
    { naar: '../polymeren/index.html', tekst: 'Polymeren', waarom: 'Daar bouwen radicalen met initiatie, propagatie en terminatie een kunststof op.' }
  ]
};
