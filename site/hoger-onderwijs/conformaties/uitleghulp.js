/* Conformaties — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. `geen` = waarom een stap geen knop heeft.
   De getallen zijn nagerekend in bronnen/tests/uitleghulp-ronde-8.test.mjs. */
import { langsAnimatie } from './langs-de-binding.js';

langsAnimatie('langs-de-binding');

export const HULP = {
  'cf-draaien': {
    snap: `<p>Vraag bij twee tekeningen: wat moet ik doen om van de ene naar de andere te komen?</p>
<div class="tabelvak"><table><thead><tr><th>nodig</th><th>het zijn</th></tr></thead><tbody>
<tr><td>alleen draaien om een enkele binding</td><td>conformaties van één stof</td></tr><tr><td>een binding breken en opnieuw maken</td><td>twee verschillende stoffen</td></tr></tbody></table></div>
<p>Teken je pentaan recht of met een knik, dan is het dus dezelfde stof. De atomen zitten in dezelfde volgorde aan elkaar.</p>
<p>'Bijna vrij' betekent: draaien kost een beetje energie, maar bij kamertemperatuur is er ruim genoeg. Een molecuul wisselt voortdurend van stand.</p>`,
    meer: `<p>Niet elke conformatie is een conformeer. Onderweg komt een molecuul ook standen tegen met een hoge energie. Daar blijft het niet staan, het gaat er alleen doorheen. Een conformeer ligt in een dal, waar het molecuul even blijft.</p>
<p>IUPAC rekent conformeren tot de <b>stereo-isomeren</b>: de volgorde van de atomen is gelijk, de plaats in de ruimte niet. De grens met 'gewone' isomeren hangt af van de drempel. Zitten er dikke groepen in de weg, dan kan die boven 100 kJ/mol komen. Dan lukt draaien bij kamertemperatuur bijna niet meer en kun je de twee vormen wél apart bewaren.</p>`,
    voorkennis: [{ naar: '../stereolab/index.html', tekst: 'Stereochemie', waarom: 'Daar staan de isomeren die niet door draaien in elkaar overgaan.' }]
  },
  'cf-newman': {
    snap: `<p>Een Newman-projectie is gewoon een aanzicht: je kijkt recht langs de binding. Kijk hoe je daar komt.</p>
<div data-uh-anim="langs-de-binding"></div>
<p>Lees de tekening daarna in twee rondes:</p>
<ol><li>Volg de drie lijnen die in het <b>midden</b> beginnen. Die horen bij het voorste C-atoom.</li><li>Volg de drie lijnen die bij de <b>rand</b> beginnen. Die horen bij het achterste.</li></ol>
<p>De C–C-binding zelf zie je niet. Die wijst recht naar achteren.</p>`,
    meer: `<p>Elke C–C-binding in een molecuul heeft zijn eigen Newman-projectie. Zeg er daarom altijd bij langs welke binding je kijkt. Bij pentaan geeft C1–C2 een andere tekening dan C2–C3.</p>
<p>Een andere tekening voor hetzelfde is de <b>zaagbok</b> (<i>sawhorse</i>). Daar kijk je schuin langs de binding. Je ziet dan beide C-atomen, maar de hoeken zijn lastiger af te lezen.</p>
<p>Later is deze blik handig bij reacties. Bij een E2-eliminatie moeten twee groepen precies tegenover elkaar staan. In een Newman-projectie zie je dat in één oogopslag.</p>`,
    voorkennis: [{ naar: '../stereolab/index.html', tekst: 'Stereochemie', waarom: 'Daar oefen je het lezen van wiggen en strepen, een andere tekening van hetzelfde.' }]
  },
  'cf-ethaan': {
    snap: `<p>Draai de achterkant in gedachten één keer rond en schrijf op wat je tegenkomt.</p>
<div class="tabelvak"><table><thead><tr><th>φ</th><th>stand</th><th>kJ/mol</th></tr></thead><tbody>
<tr><td>0°, 120°, 240°</td><td>verduisterd</td><td>12</td></tr><tr><td>60°, 180°, 300°</td><td>gestaffeld</td><td>0</td></tr></tbody></table></div>
<p>De grafiek heeft dus drie gelijke toppen en drie gelijke dalen. Dat komt doordat alle groepen H zijn. Welke H achter welke staat, maakt niet uit.</p>
<p>Waarom delen door drie? In de verduisterde stand staan er drie paren H's achter elkaar. Samen 12, dus per paar 4,0 kJ/mol.</p>`,
    meer: `<p>Is 12 kJ/mol veel? Bij kamertemperatuur niet. Een ethaanmolecuul komt daar tientallen miljarden keren per seconde overheen. Tussen twee sprongen wiebelt het rond de gestaffelde stand.</p>
<p>Waar de torsiespanning precies vandaan komt, is lang onderwerp van discussie geweest. Er zijn twee verklaringen. De elektronen van de C–H-bindingen stoten elkaar af als ze achter elkaar staan. En in de gestaffelde stand kunnen de elektronen van de ene C–H-binding een beetje overlappen met een lege orbitaal van de binding ertegenover. Dat maakt die stand extra stabiel.</p>`,
    voorkennis: [{ stap: 'cf-newman', tekst: 'Stap: De Newman-projectie', waarom: 'Daarin zie je of groepen achter elkaar staan.' }]
  },
  'cf-propaan': {
    snap: `<p>Vervang één H van ethaan door CH₃. Schrijf in de verduisterde stand de drie paren op:</p>
<ul><li>H achter H: 4,0</li><li>H achter H: 4,0</li><li>H achter CH₃: onbekend, noem het x</li></ul>
<p>Uit een meting weet je het totaal: 14 kJ/mol. Dus:</p>
<p class="uh-som">4,0 + 4,0 + x = 14<br>x = 6,0 kJ/mol</p>
<p>Zo maak je de tabel: je trekt af wat je al kent. Daarna gebruik je de waarde andersom, om een nieuwe stand te voorspellen.</p>`,
    meer: `<p>Je kunt controleren of het optellen echt werkt. Neem 2-methylpropaan. Kijk langs één C–C-binding. Achter zit een C met twee CH₃-groepen en één H, voor een CH₃ met drie H's. Verduisterd geeft dat:</p>
<p class="uh-som">1 × 4,0 + 2 × 6,0 = 16 kJ/mol</p>
<p>De gemeten drempel ligt daar dichtbij. Voor kleine moleculen is de optelregel dus goed bruikbaar.</p>
<p>Bij grote groepen gaat het mis. Die duwen elkaar ook opzij, en dan veranderen de hoeken en de lengtes van de bindingen mee.</p>`,
    voorkennis: [{ stap: 'cf-ethaan', tekst: 'Stap: Ethaan: gestaffeld en verduisterd', waarom: 'Daar staat waar de 4,0 kJ/mol vandaan komt.' }]
  },
  'cf-anti': {
    snap: `<p>Beantwoord twee vragen na elkaar:</p>
<ol><li><b>Gestaffeld of verduisterd?</b> Kijk naar alle zes de groepen.</li><li><b>Alleen bij gestaffeld: waar zijn de twee CH₃-groepen?</b> Recht tegenover elkaar is anti. Naast elkaar is gauche.</li></ol>
<p>Anti en gauche zijn dus allebei gestaffeld. Er is geen torsiespanning, want er staat niets achter elkaar.</p>
<p>Toch kost gauche energie. De CH₃-groepen zijn dik. Bij 60° komen H-atomen van de ene groep te dicht bij die van de andere. Bij 180° is er alle ruimte.</p>`,
    meer: `<p>Hoeveel moleculen zijn anti? Er is één anti-stand en er zijn twee gauche-standen: CH₃ links of rechts. Bij 25 °C geldt per gauche-stand:</p>
<p class="uh-som">gauche : anti = e^(−3800 / (8,315 · 298)) ≈ 0,22</p>
<p>Twee gauche-standen samen is 0,43 tegen 1. Dus ongeveer 70 % is anti en 30 % is gauche.</p>
<p>Lange ketens in een kristal of een vetlaag liggen vooral in de anti-stand. Dat is de zigzagvorm die je altijd tekent. Elke gauche-stand geeft een knik in de keten.</p>`,
    voorkennis: [{ stap: 'cf-ethaan', tekst: 'Stap: Ethaan: gestaffeld en verduisterd', waarom: 'Daar staat het verschil tussen die twee standen.' }]
  },
  'cf-verduisterd': {
    snap: `<p>Schrijf op wat er achter elke voorste groep staat. Voor zit CH₃, H, H en achter ook.</p>
<div class="tabelvak"><table><thead><tr><th>voorste groep</th><th>erachter bij 0°</th><th>erachter bij 120°</th></tr></thead><tbody>
<tr><td>CH₃</td><td>CH₃</td><td>H</td></tr><tr><td>H</td><td>H</td><td>CH₃</td></tr><tr><td>H</td><td>H</td><td>H</td></tr></tbody></table></div>
<p>Bij 120° zie je dus twee keer een CH₃ met een H, en één keer H met H. Vergeet de tweede niet: ook de achterste CH₃ staat achter een H.</p>
<p>Zoek daarna bij elk paar de waarde in de tabel en tel op.</p>`,
    meer: `<p>De 11 kJ/mol voor CH₃ achter CH₃ is meer dan torsiespanning alleen. De groepen botsen ook echt tegen elkaar. Daarom is de stap van 6,0 naar 11 groter dan die van 4,0 naar 6,0.</p>
<p>Zelfs de hoogste top, 19 kJ/mol, is bij kamertemperatuur geen hindernis. Butaan komt er nog miljarden keren per seconde overheen. Je kunt anti- en gauche-butaan daarom niet apart in een fles doen.</p>
<p>Bij een dubbele binding is dat anders. Draaien kost daar meer dan 200 kJ/mol. Daarom bestaan cis- en trans-but-2-een wel als aparte stoffen.</p>`,
    voorkennis: [{ stap: 'cf-propaan', tekst: 'Stap: Propaan', waarom: 'Daar staat hoe je de waarde van een paar vindt.' }]
  },
  'cf-stoel': {
    snap: `<p>Een vlakke ring heeft twee problemen:</p>
<ol><li><b>De hoeken.</b> Een platte zeshoek heeft hoeken van 120°. Een C-atoom met vier bindingen wil ongeveer 109,5°.</li><li><b>De H-atomen.</b> Langs elke C–C-binding staan er twee paren H achter elkaar. In zes bindingen zijn dat 12 paren.</li></ol>
<p>Volgens de tabel van ethaan kost alleen het tweede punt al 12 × 4,0 = 48 kJ/mol.</p>
<p>De ring lost het op door te buigen. De C-atomen staan om en om hoog en laag: drie boven, drie onder. Dan zijn beide problemen bijna weg.</p>`,
    meer: `<p>Er is nog een vorm zonder hoekspanning: de <b>boot</b>. Daar wijzen twee C-atomen tegenover elkaar allebei omhoog. Toch is de boot ongeveer 29 kJ/mol minder stabiel dan de stoel. Er staan H-atomen verduisterd, en de twee H's op de boeg en de achtersteven zitten elkaar in de weg.</p>
<p>Draait de boot een beetje, dan ontstaat de <b>twistboot</b>, ongeveer 23 kJ/mol boven de stoel. Bij kamertemperatuur is bijna elk molecuul een stoel. Ruwweg 1 op de 10 000 is een twistboot.</p>`,
    voorkennis: [{ stap: 'cf-ethaan', tekst: 'Stap: Ethaan: gestaffeld en verduisterd', waarom: 'Kijk langs een C–C-binding van de ring en je ziet hetzelfde.' }]
  },
  'cf-axiaal': {
    snap: `<p>Loop de ring rond en kijk bij elk C-atoom of het hoog of laag staat.</p>
<div class="tabelvak"><table><thead><tr><th>C-atoom</th><th>axiaal wijst</th><th>equatoriaal wijst</th></tr></thead><tbody>
<tr><td>staat hoog</td><td>recht omhoog</td><td>naar buiten, iets omlaag</td></tr><tr><td>staat laag</td><td>recht omlaag</td><td>naar buiten, iets omhoog</td></tr></tbody></table></div>
<p>Elk C-atoom heeft er dus één van elk. En van die twee zit er altijd één aan de bovenkant en één aan de onderkant van de ring.</p>
<p>Axiaal is dus niet hetzelfde als boven. De helft van de axiale posities zit onder de ring.</p>`,
    meer: `<p>Een stoel netjes tekenen lukt met twee regels:</p>
<ol><li>Teken eerst de axiale lijnen: recht omhoog bij een hoog hoekpunt, recht omlaag bij een laag hoekpunt.</li><li>Een equatoriale lijn loopt <b>evenwijdig</b> aan de ringbindingen die één binding verder liggen.</li></ol>
<p>Klopt de tekening, dan zie je in de ring en de equatoriale lijnen samen maar drie richtingen. Lijkt een equatoriale lijn scheef, dan heb je meestal de verkeerde ringbinding als voorbeeld genomen.</p>`,
    voorkennis: [{ stap: 'cf-stoel', tekst: 'Stap: Cyclohexaan: de stoel', waarom: 'Daar staat waarom de C-atomen om en om hoog en laag staan.' }]
  },
  'cf-omklappen': {
    snap: `<p>Houd twee dingen uit elkaar.</p>
<div class="tabelvak"><table><thead><tr><th>bij omklappen</th><th></th></tr></thead><tbody>
<tr><td>axiaal of equatoriaal</td><td>wisselt altijd</td></tr><tr><td>boven of onder de ring</td><td>blijft altijd gelijk</td></tr></tbody></table></div>
<p>Hoe kan dat samen? Volg één C-atoom dat hoog staat, met een groep recht omhoog (axiaal). Bij het omklappen zakt dit C-atoom. Nu staat het laag. De groep zit nog aan de bovenkant, maar wijst schuin naar buiten: equatoriaal.</p>
<p>Om van boven naar onder te komen, moet er een binding breken. Dat gebeurt hier niet.</p>`,
    meer: `<p>Tussen de twee stoelen ligt een drempel van ongeveer 45 kJ/mol. Dat is meer dan bij ethaan, want de hele ring moet zich vervormen. Toch klapt een molecuul cyclohexaan bij kamertemperatuur ongeveer honderdduizend keer per seconde om.</p>
<p>Met een NMR-spectrum kun je dat zien. Bij kamertemperatuur gaat het zo snel dat je voor alle 12 H-atomen één gemiddeld signaal krijgt. Koel je af tot ongeveer −90 °C, dan gaat het omklappen langzaam en verschijnen er twee signalen: axiaal en equatoriaal.</p>`,
    voorkennis: [{ stap: 'cf-axiaal', tekst: 'Stap: Axiaal en equatoriaal', waarom: 'Daar staan de twee soorten posities.' }]
  },
  'cf-diaxiaal': {
    snap: `<p>De naam vertelt waar je moet kijken. Tel vanaf het C-atoom met de groep: 1, 2, <b>3</b>. Daar zit de volgende axiale positie aan <b>dezelfde</b> kant van de ring. De andere kant op kom je bij C5. Dus twee H-atomen.</p>
<p>Op C2 en C6 wijst axiaal juist de andere kant op. Die doen niet mee.</p>
<p>Neem een verzonnen groep Q met 3,0 kJ/mol per interactie:</p>
<p class="uh-som">2 × 3,0 = 6,0 kJ/mol</p>
<p>Equatoriaal Q is dus 6,0 kJ/mol stabieler. De tabel geeft de waarde per H. Het verdubbelen moet je zelf doen.</p>`,
    meer: `<p>Een klein verschil in energie geeft al een groot verschil in aantallen. Bij 25 °C:</p>
<div class="tabelvak"><table><thead><tr><th>verschil (kJ/mol)</th><th>equatoriaal</th></tr></thead><tbody>
<tr><td>0</td><td>50 %</td></tr><tr><td>2,0</td><td>69 %</td></tr><tr><td>4,0</td><td>83 %</td></tr><tr><td>6,0</td><td>92 %</td></tr></tbody></table></div>
<p>Per 5,7 kJ/mol wordt de verhouding 10 keer zo scheef.</p>
<p>Heel grote groepen zitten bijna nooit axiaal. Chemici gebruiken ze als anker: zet één grote groep aan de ring en de stoel ligt zo goed als vast. Omklappen kan nog wel, maar loont niet.</p>`,
    voorkennis: [{ stap: 'cf-anti', tekst: 'Stap: Butaan: anti en gauche', waarom: 'Een axiale CH₃ staat gauche ten opzichte van de ring.' }]
  },
  'cf-cistrans': {
    snap: `<p>Vertaal eerst cis en trans naar boven en onder. <b>Cis</b>: beide groepen aan dezelfde kant. <b>Trans</b>: één boven en één onder.</p>
<p>Zet dan de eerste groep axiaal en kijk naar de tweede. Een voorbeeld dat niet in de stap staat: <b>cis-1,3</b>.</p>
<ol><li>C1 staat hoog. De groep zit boven en is axiaal.</li><li>C3 staat ook hoog, want hoog en laag wisselen om en om.</li><li>Cis: de tweede groep zit ook boven. Op een hoog C-atoom is dat axiaal.</li></ol>
<p>Bij cis-1,3 zijn dus beide groepen axiaal, of na omklappen beide equatoriaal.</p>`,
    meer: `<p>Welke is stabieler, cis- of trans-1,3-dimethylcyclohexaan? Tel op voor de beste stoel van elk.</p>
<ul><li><b>Cis:</b> beide CH₃ equatoriaal. Ze staan te ver uit elkaar voor een gauche-interactie: 0 kJ/mol.</li><li><b>Trans:</b> altijd één axiaal en één equatoriaal: 2 × 3,8 = 7,6 kJ/mol.</li></ul>
<p>Hier wint dus cis. 'Trans is stabieler' is geen vaste regel. Bij 1,2 klopt het, bij 1,3 niet. Het hangt af van hoeveel C-atomen er tussen de groepen zitten. Teken dus altijd de stoel.</p>`,
    voorkennis: [{ stap: 'cf-axiaal', tekst: 'Stap: Axiaal en equatoriaal', waarom: 'Daar staat welke posities boven en onder zitten.' }]
  },
  vervolg: [
    { naar: '../reactiemechanismen/index.html', tekst: 'Substitutie en eliminatie', waarom: 'Bij E2 bepaalt de conformatie of de reactie kan.' },
    { naar: '../stereolab/index.html', tekst: 'Stereochemie', waarom: 'Daar gaat het om verschillen die blijven, ook als het molecuul draait.' }
  ]
};
