/* Substitutie en eliminatie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. Eigen voorbeelden komen niet uit SUBSTRATEN, HALOGENIDEN of ZAITSEV in kern.js.
   R en S zijn nagerekend met RDKit (bronnen/stereolab/controleer-hulpteksten.py). */
import { parapluAnimatie } from './paraplu.js';
import { poortAnimatie } from './poortjes.js';

parapluAnimatie('paraplu');
poortAnimatie('poortjes');
const SN = n => `<span class="mn">S<sub>N</sub>${n}</span>`;

export const HULP = {
  'rm-kiezen': {
    snap: `<p>Vraag: <b>waar</b> valt het deeltje aan? Dat maakt het hele verschil.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>substitutie</th><th>eliminatie</th></tr></thead><tbody>
<tr><th>aanval op</th><td>het C-atoom met X</td><td>een H op het C-atoom ernaast</td></tr><tr><th>rol</th><td>nucleofiel</td><td>base</td></tr><tr><th>resultaat</th><td>iets anders op de plek van X</td><td>een C=C</td></tr></tbody></table></div>
<p>Neem 1-joodpropaan, CH₃CH₂CH₂I, met SH⁻:</p>
<ul><li>substitutie: CH₃CH₂CH₂SH + I⁻</li><li>eliminatie: CH₃CH=CH₂ + H₂S + I⁻</li></ul>
<p>In allebei de gevallen vertrekt I⁻, met het elektronenpaar van de C–I-binding.</p>`,
    meer: `<p>Base en nucleofiel lijken op elkaar: beide geven een elektronenpaar. Toch meet je iets anders.</p>
<ul><li><b>Basesterkte</b> gaat over een evenwicht: hoe graag houdt het deeltje een H⁺ vast?</li><li><b>Nucleofiele kracht</b> gaat over snelheid: hoe snel valt het een C-atoom aan?</li></ul>
<p>Die twee lopen niet altijd gelijk op. SH⁻ is een zwakkere base dan OH⁻, maar een beter nucleofiel. Zwavel is groter en zijn elektronen vervormen makkelijker. Daardoor vormt het al op grotere afstand een begin van een binding. Met SH⁻ krijg je dus vooral substitutie.</p>`,
    voorkennis: [{ naar: '../../scheikunde/reactiemechanismen/index.html', tekst: 'Reactiemechanismen', waarom: 'Daar staat hoe je de pijlen van elektronenparen leest.' }]
  },
  'rm-sn2': {
    snap: `<p>Alles gebeurt in één botsing. Daarvoor moeten RX en Nu⁻ op hetzelfde moment op dezelfde plek zijn. Meer van het ene óf van het andere geeft dus meer botsingen.</p>
<p>Reken het na met v = k[RX][Nu⁻]:</p>
<ul><li>[RX] 5 keer zo groot: v wordt 5 keer zo groot.</li><li>[RX] en [Nu⁻] allebei 5 keer zo groot: v wordt 5 × 5 = 25 keer zo groot.</li></ul>
<p>De botsing lukt alleen van de achterkant. Zitten daar kleine H-atomen, dan is er ruimte. Zitten er drie C-groepen, dan is de weg versperd. Dat is de reden van de volgorde methyl, primair, secundair.</p>`,
    meer: `<p>Hoe groot is dat verschil? McMurry geeft relatieve snelheden: secundair 500, primair 40&nbsp;000, methyl 2&nbsp;000&nbsp;000. Elke extra groep kost dus een factor van ongeveer 50 tot 80.</p>
<p>Ook een groep een plek verderop kan in de weg zitten. Neem 1-broom-2,2-dimethylpropaan, (CH₃)₃CCH₂Br. Dat is primair, maar op dezelfde schaal is de snelheid 1. De drie CH₃-groepen op het C-atoom ernaast dekken de achterkant af. Tel dus niet alleen de groepen aan C–X. Kijk ook hoe dik ze zijn.</p>`,
    voorkennis: [{ naar: '../../scheikunde/reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar staat hoe concentratie en botsingen samenhangen.' }]
  },
  'rm-inversie': {
    snap: `<p>Volg alleen de drie groepen die blijven zitten.</p>
<div data-uh-anim="paraplu"></div>
<p>Eerst wijzen ze van X af, naar de kant waar Nu vandaan komt. Nu duwt ze opzij. Aan het eind wijzen ze van Nu af.</p>
<p>Bepaal pas daarna R of S. Doe dat in twee losse stappen: teken eerst het omgeklapte product, en geef dan de vier groepen opnieuw een nummer. Omklappen is iets wat gebeurt, R of S is alleen de naam.</p>`,
    meer: `<p>Hier is een voorbeeld waarbij de letter niet verandert. Methyl-2-broompropanoaat heeft aan het centrum Br, COOCH₃, CH₃ en H. Laat CN⁻ het broom vervangen.</p>
<div class="tabelvak"><table><thead><tr><th>prioriteit</th><th>vóór</th><th>na</th></tr></thead><tbody>
<tr><td>1</td><td>Br</td><td>COOCH₃</td></tr><tr><td>2</td><td>COOCH₃</td><td>CN</td></tr><tr><td>3</td><td>CH₃</td><td>CH₃</td></tr></tbody></table></div>
<p>De nieuwe groep heeft een lager nummer dan Br had. Twee nummers wisselen: dat draait de letter om. De omklap draait haar nog een keer om. Uit (R) ontstaat dus (R), terwijl het centrum toch is omgeklapt.</p>`,
    voorkennis: [{ naar: '../stereolab/index.html', tekst: 'Stereochemie', waarom: 'Daar oefen je prioriteiten en R of S.' }]
  },
  'rm-sn1': {
    snap: `<p>Het gaat in twee stappen, en de eerste is veel langzamer. Vergelijk het met twee poortjes achter elkaar.</p>
<div data-uh-anim="poortjes"></div>
<p>Het traagste poortje bepaalt hoeveel mensen eruit komen. In dat eerste poortje doet het nucleofiel nog niet mee. Daarom staat [Nu⁻] niet in de formule.</p>
<p>En de ruimtelijke bouw? In C⁺ liggen de drie groepen in één vlak. Het nucleofiel kan van boven komen of van onder. Zijn de drie groepen verschillend, dan geeft de ene kant R en de andere S. Beide kanten zijn ongeveer even bereikbaar, dus je krijgt een mengsel.</p>`,
    meer: `<p>Waarom vaak iets meer inversie? X⁻ is nog niet meteen weg. Het blijft even naast het kation hangen, als een <b>ionenpaar</b>. Die kant is dan een beetje afgedekt. Het nucleofiel komt daardoor iets vaker van de andere kant, net als bij ${SN(2)}.</p>
<p>Waarom is een tertiair kation stabieler? De C⁺ mist elektronen. De C–H- en C–C-bindingen op de C-atomen ernaast delen een beetje van hun elektronen met de lege p-orbitaal (<i>hyperconjugatie</i>). Hoe meer groepen eromheen, hoe meer hulp. Bij een allylisch of benzylisch kation wordt de lading zelfs over een paar atomen verdeeld.</p>`,
    voorkennis: [{ naar: '../../scheikunde/reactiesnelheid/index.html', tekst: 'Reactiesnelheid', waarom: 'Daar staat hoe je een snelheidsvergelijking gebruikt.' }]
  },
  'rm-energie': {
    snap: `<p>Lees het diagram van links naar rechts en benoem elk punt:</p>
<ul><li><b>Top (‡):</b> een overgangstoestand. Bindingen zijn half gevormd en half gebroken. Dit kun je nooit in een potje doen.</li><li><b>Dal ertussen:</b> een tussenproduct. Het bestaat even echt, hier het carbokation.</li></ul>
<p>Tel de toppen en je weet het aantal stappen.</p>
<p>Welke stap is het langzaamst? Zoek het hoogste punt van de hele route. De stap die daar overheen gaat, bepaalt de snelheid. Bij ${SN(1)} is dat de eerste.</p>`,
    meer: `<p>Een overgangstoestand kun je niet bekijken. Toch kun je er iets over zeggen, met het <b>postulaat van Hammond</b>: een overgangstoestand lijkt het meest op de stof die er in energie het dichtst bij ligt.</p>
<p>Bij de eerste stap van ${SN(1)} ligt de top vlak bij het carbokation. De overgangstoestand lijkt dus al veel op dat kation. Alles wat het kation stabieler maakt, zoals extra groepen of een benzeenring ernaast, verlaagt daarom ook de top. Zo kun je uit de stabiliteit van een tussenproduct een snelheid voorspellen.</p>`,
    voorkennis: [{ naar: '../../scheikunde/energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar staat hoe je een energiediagram leest.' }]
  },
  'rm-oplosmiddel': {
    snap: `<p>Kijk steeds welk deeltje het oplosmiddel vasthoudt.</p>
<div class="tabelvak"><table><thead><tr><th>oplosmiddel</th><th>houdt vast</th><th>gevolg</th></tr></thead><tbody>
<tr><td>protisch (methanol)</td><td>Nu⁻ én het kation</td><td>nucleofiel is ingepakt; kation is stabieler</td></tr><tr><td>polair aprotisch (DMF)</td><td>vooral het positieve ion van het zout</td><td>nucleofiel is vrij</td></tr></tbody></table></div>
<p>Protisch betekent: met H aan O of N. Die H is een beetje positief en trekt negatieve ionen aan.</p>
<p>De vertrekkende groep neemt een elektronenpaar mee en wordt meestal negatief. Een groep die daar goed tegen kan, gaat makkelijk weg. Dat is precies wat een zwakke base is.</p>`,
    meer: `<p>Het effect is groot. De reactie van een bromide met azide (N₃⁻) gaat in DMSO ruim duizend keer zo snel als in methanol.</p>
<p>OH⁻ is een sterke base en dus een heel slechte vertrekkende groep. Een alcohol reageert daarom niet zomaar. Er zijn twee trucs:</p>
<ul><li>Voeg een sterk zuur toe. De OH-groep neemt H⁺ op en vertrekt als <b>water</b>. Dat is een zwakke base.</li><li>Maak er eerst een tosylaat van. In het vrijgekomen ion is de min verdeeld over drie O-atomen, en dat maakt het stabiel.</li></ul>`,
    voorkennis: [{ stap: 'rm-sn1', tekst: 'Stap: SN1: via een carbokation', waarom: 'Daar staat waarom een stabiel kation helpt.' }, { naar: '../../scheikunde/bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar staat hoe een waterstofbrug ontstaat.' }]
  },
  'rm-e2': {
    snap: `<p>Drie dingen gebeuren tegelijk:</p>
<ol><li>De base pakt een H van het C-atoom naast C–X.</li><li>De elektronen van die C–H-binding schuiven tussen de twee C-atomen: C=C.</li><li>X vertrekt met zijn elektronenpaar.</li></ol>
<p>Dat lukt goed als H en X aan tegenovergestelde kanten staan, met alles in één vlak. In een Newman-projectie is dat 180°.</p>
<p>Welk alkeen? Neem 2-joodhexaan. Haal je H weg van C3, dan ontstaat hex-2-een, met twee C-groepen aan de C=C. Haal je H weg van C1, dan ontstaat hex-1-een, met één. Volgens Zaitsev overheerst hex-2-een.</p>`,
    meer: `<p>Zaitsev geldt niet altijd. Een heel dikke base kan slecht bij een H midden in de keten. Zij pakt liever een H aan de buitenkant. Dan ontstaat juist vooral het <b>minder</b> gesubstitueerde alkeen (de regel van Hofmann).</p>
<p>In een ring kan het molecuul niet vrij draaien. H en X staan dan alleen goed als ze <b>allebei axiaal</b> zijn, de ene boven en de andere onder. Zit X in de stabiele stoel equatoriaal, dan moet de ring eerst omklappen. Is er geen passende axiale H, dan gaat E2 daar heel traag, of ontstaat er een ander alkeen dan Zaitsev voorspelt.</p>`,
    voorkennis: [{ naar: '../conformaties/index.html', tekst: 'Conformaties', waarom: 'Daar staan de Newman-projectie en axiaal en equatoriaal.' }]
  },
  'rm-e1': {
    snap: `<p>${SN(1)} en E1 beginnen precies hetzelfde. Pas bij het kation splitst de weg.</p>
<p>Neem 3-chloor-3-methylpentaan in methanol. Cl⁻ vertrekt en er ontstaat een tertiair kation. Dan kan methanol twee dingen doen:</p>
<div class="tabelvak"><table><thead><tr><th>methanol</th><th>product</th><th>heet</th></tr></thead><tbody>
<tr><td>bindt aan C⁺</td><td>een ether</td><td>${SN(1)}</td></tr><tr><td>neemt een H⁺ weg naast C⁺</td><td>een alkeen</td><td>E1</td></tr></tbody></table></div>
<p>Beide gebeuren, dus je krijgt een mengsel. De snelheid is voor allebei v = k[RX], want de langzame stap is dezelfde.</p>`,
    meer: `<p>Verwarm je het mengsel, dan ontstaat er naar verhouding meer alkeen. Bij eliminatie ontstaan er meer losse deeltjes, dus meer wanorde (entropie). Hoe hoger de temperatuur, hoe zwaarder dat meetelt.</p>
<p>Een carbokation kan ook <b>omleggen</b>. Zit er naast C⁺ een C-atoom dat een stabieler kation zou geven, dan schuift er een H met zijn elektronenpaar op. De lading verhuist naar de betere plek. Daarna pas volgt substitutie of eliminatie. Zie je een product met de groep op een onverwachte plek, dan is er waarschijnlijk een kation geweest. Bij ${SN(2)} en E2 gebeurt dit niet.</p>`,
    voorkennis: [{ stap: 'rm-sn1', tekst: 'Stap: SN1: via een carbokation', waarom: 'De eerste stap is dezelfde.' }]
  },
  'rm-overzicht': {
    snap: `<p>Stel de vragen altijd in dezelfde volgorde:</p>
<ol><li><b>Substraat:</b> methyl, primair, secundair of tertiair? Allylisch of benzylisch?</li><li><b>Reagens:</b> sterke base? Zo ja, ook nog dik?</li><li><b>Oplosmiddel:</b> protisch of aprotisch? Dit is vooral belangrijk bij secundair.</li></ol>
<p>Twee voorbeelden:</p>
<ul><li>1-joodpropaan met NaSH in DMF. Primair, goed nucleofiel, zwakke base: ${SN(2)}.</li><li>3-chloor-3-methylpentaan met NaOCH₃. Tertiair, dus geen ${SN(2)}. Sterke base: E2.</li></ul>
<p>Vaak streep je met vraag 1 al de helft weg.</p>`,
    meer: `<p>In McMurry staat nog een vijfde route: <b>E1cB</b>. Daar gaat de H⁺ er eerst af en vertrekt X pas daarna. Tussendoor bestaat er een carb<b>anion</b>, met een min op C.</p>
<p>Dat gebeurt als X een slechte vertrekkende groep is, zoals OH⁻, en als een C=O in de buurt de min kan opvangen. In je lichaam is dat een gewone route. Enzymen verwijderen zo water uit een molecuul, bijvoorbeeld bij de afbraak van glucose.</p>
<p>E1, E2 en E1cB verschillen dus in één ding: wat gaat er eerst, X, de H⁺ of allebei tegelijk?</p>`,
    voorkennis: [{ stap: 'rm-kiezen', tekst: 'Stap: Substitutie of eliminatie', waarom: 'Daar staat het verschil tussen nucleofiel en base.' }]
  },
  vervolg: [
    { naar: '../additie/index.html', tekst: 'Additie aan alkenen', waarom: 'Wat je met het alkeen uit een eliminatie kunt doen.' },
    { naar: '../aromatische-substitutie/index.html', tekst: 'Aromatische substitutie', waarom: 'Ook een substitutie, maar met een heel ander mechanisme.' }
  ]
};
