/* Digitale techniek (niveau 3 van Logische schakelingen) — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK[3] in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js.
   Niveau 1 en 2 (systeembord en Booleaanse algebra) staan in uitleghulp-basis.js.
   De voorbeelden gebruiken eigen getallen, een eigen tabel en een eigen toestandsmachine: Oefenen kiest zijn opgaven willekeurig. */
import { latchAnimatie } from './latch-flipflop.js';
import './hulpanimaties.js';

/* Animatie bij Latch en flipflop. Het rekenmodel en de tekening staan in latch-flipflop.js; vastgelegd in bronnen/tests/latch-flipflop.test.mjs. */
latchAnimatie('latch-flipflop');

export const HULP = {
  'dt-talstelsels': {
    snap: `<p>Reken één getal helemaal uit. Neem 0101 1100.</p>
      <div data-uh-anim="log-lampen"></div>
<p><b>Naar decimaal.</b> Zet onder elke bit zijn waarde. Tel de waarden op waar een 1 staat.</p>
<div class="tabelvak"><table><tbody>
<tr><th>bit</th><td>0</td><td>1</td><td>0</td><td>1</td></tr>
<tr><th>waarde</th><td>128</td><td>64</td><td>32</td><td>16</td></tr></tbody></table></div>
<div class="tabelvak"><table><tbody>
<tr><th>bit</th><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><th>waarde</th><td>8</td><td>4</td><td>2</td><td>1</td></tr></tbody></table></div>
<p class="uh-som">64 + 16 + 8 + 4 = 92</p>
<p><b>Naar hexadecimaal.</b> Verdeel de bits vanaf rechts in groepjes van vier. Elk groepje is één cijfer.</p>
<p class="uh-som">0101 = 5 en 1100 = 8 + 4 = 12 = C → 5C</p>
<p>Na 9 gaan de hexadecimale cijfers verder met letters: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.</p>
<p>Controle: 5 × 16 + 12 = 92. Klopt.</p>`,
    meer: `<p><b>Waarom hexadecimaal?</b> Eén hexadecimaal cijfer is precies vier bits. Omrekenen kan dus per cijfer, zonder te rekenen met het hele getal. Bij decimaal lukt dat niet, omdat 10 geen macht van 2 is.</p>
      <div data-uh-anim="log-kleur"></div>
<p>Je komt het tegen bij kleuren op een website. Op deze site heeft het vak natuurkunde de kleur oranje: #c2410c. Dat zijn drie bytes, voor rood, groen en blauw:</p>
<p class="uh-som">c2 = 12 × 16 + 2 = 194 · 41 = 4 × 16 + 1 = 65 · 0c = 12</p>
<p>Veel rood, een beetje groen en bijna geen blauw.</p>
<p>Met n bits maak je 2ⁿ verschillende waarden. Eén byte (8 bits) loopt daarom van 0 tot en met 255, en twee hexadecimale cijfers ook: van 00 tot FF.</p>`
  },
  'dt-minterm': { voorkennis: [{ naar: '../../wiskunde/logica-bewijzen.html', tekst: 'Logica, verzamelingen en bewijzen', waarom: 'Daar oefen je met beweringen die waar of niet waar zijn.' }],
    snap: `<p>Een minterm is een product dat bij <b>precies één rij</b> van de tabel 1 wordt, en bij alle andere rijen 0.</p>
<p>Zo maak je hem: staat er in de rij een 1 onder een letter, schrijf dan de letter. Staat er een 0, schrijf dan ¬ voor de letter.</p>
<p>Voorbeeld met twee ingangen:</p>
<div class="tabelvak"><table><thead><tr><th>A</th><th>B</th><th>Q</th><th>Minterm</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>0</td><td></td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>¬A·B</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>A·¬B</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td></td></tr></tbody></table></div>
<p class="uh-som">Q = ¬A·B + A·¬B</p>
<p>Controleer één rij. A = 0 en B = 1: de eerste term is ¬0·1 = 1·1 = 1, dus Q = 1. Klopt met de tabel.</p>
<p>Rijen met Q = 0 sla je over. Die worden vanzelf 0, omdat geen enkele minterm erbij past.</p>`,
    meer: `<p><b>Het kan ook andersom.</b> Zijn er weinig nullen in de tabel, dan is het korter om de rijen met Q = 0 te beschrijven. Per rij maak je een som die alleen bij die rij 0 wordt, en die sommen vermenigvuldig je. Dat heet een <b>product van sommen</b>.</p>
<p><b>Wat dit bewijst.</b> Elke waarheidstabel kun je zo omzetten in een formule met alleen EN, OF en NIET. Met die drie poorten kun je dus elke schakeling zonder geheugen bouwen.</p>
<p><b>Hoeveel tabellen zijn er?</b> Met n ingangen heeft de tabel 2ⁿ rijen, en in elke rij kan Q 0 of 1 zijn. Bij twee ingangen zijn er 2⁴ = 16 verschillende tabellen, bij drie ingangen al 2⁸ = 256.</p>`
  },
  'dt-karnaugh': {
    snap: `<p>Waarom die vreemde volgorde 00, 01, 11, 10? Omdat je wilt dat twee vakjes naast elkaar maar in <b>één</b> letter verschillen. Dan kun je ze samen nemen.</p>
<p>Kijk wat er gebeurt met twee minterms die alleen in C verschillen:</p>
<p class="uh-som">A·B·C + A·B·¬C = A·B·(C + ¬C) = A·B</p>
<p>C valt weg, want Q is 1 bij C = 1 én bij C = 0. In het diagram liggen die twee vakjes naast elkaar. Bij de gewone telvolgorde 00, 01, 10, 11 zou de stap van 01 naar 10 twee bits tegelijk veranderen. Dan werkt dit niet.</p>
<p><b>Een vakje aflezen.</b> Neem de rij AB = 11 en de kolom CD = 10. Dan is A = 1, B = 1, C = 1 en D = 0. Achter elkaar: 1110. Dat is 8 + 4 + 2 = 14, het rijnummer in dat vakje.</p>`,
    meer: `<p><b>Gray-code in het echt.</b> De volgorde waarin steeds één bit verandert, wordt ook gebruikt in sensoren die een draaihoek meten. Een schijf met een patroon van lichte en donkere banen draait langs een rij lichtsensoren. Bij gewoon binair tellen veranderen soms meer bits tegelijk. Op de grens leest de sensor dan even een heel verkeerd getal. Met Gray-code kan dat niet: er verandert er maar één.</p>
      <div data-uh-anim="log-rol"></div>
<p><b>De randen horen bij elkaar.</b> Kolom 10 en kolom 00 verschillen ook maar één bit. Het diagram is eigenlijk opgerold: links sluit aan op rechts, boven op onder.</p>
<p><b>De grens.</b> Met vier letters past alles op een plat vlak. Met vijf of zes wordt het onoverzichtelijk. Ontwerpsoftware gebruikt daarom een rekenmethode die hetzelfde doet zonder tekening.</p>`,
    voorkennis: [{ stap: 'dt-minterm', tekst: 'Van tabel naar formule', waarom: 'Elk vakje met een 1 is één minterm uit die stap.' }]
  },
  'dt-groepen': {
    snap: `<p>Elke keer dat een groep <b>twee keer zo groot</b> wordt, valt er <b>één letter</b> weg. Daarom mag een groep alleen 1, 2, 4 of 8 vakjes hebben.</p>
<div class="tabelvak"><table><thead><tr><th>Groep van</th><th>Letters die wegvallen</th></tr></thead><tbody>
<tr><td>1</td><td>geen</td></tr><tr><td>2</td><td>1</td></tr><tr><td>4</td><td>2</td></tr><tr><td>8</td><td>3</td></tr></tbody></table></div>
<p>Voorbeeld met drie letters. Q is 1 in de rijen 1, 3, 5 en 7. Dat zijn 001, 011, 101 en 111.</p>
<ul><li>A is soms 0 en soms 1: A valt weg.</li>
<li>B is soms 0 en soms 1: B valt weg.</li>
<li>C is in alle vier 1: C blijft.</li></ul>
<p class="uh-som">Q = C</p>
<p>Vier minterms van drie letters worden zo één letter. Een groep van drie vakjes kan niet. Valt er één letter weg, dan beschrijf je 2 vakjes. Vallen er twee weg, dan 4. Drie zit daar niet tussen.</p>`,
    meer: `<p><b>Het beeld bij deze stap.</b> De vier hoeken vormen één groep, want de randen lopen door. In alle vier is B = 0 en D = 0: dat geeft ¬B·¬D. De vier vakjes in het midden geven B·D. Samen:</p>
<p class="uh-som">Q = B·D + ¬B·¬D</p>
<p>Q is dus 1 als B en D gelijk zijn. A en C doen er helemaal niet toe. Acht minterms van vier letters zijn twee korte termen geworden.</p>
<p><b>Groepen mogen overlappen.</b> Een vakje mag in twee groepen zitten. Dat kan, omdat A + A = A: een 1 twee keer meetellen verandert niets. Vaak wordt een groep daardoor groter, en de formule korter.</p>
<p><b>Waarom zo kort mogelijk?</b> Elke term is een EN-poort en elke letter een ingang. Minder en kortere termen betekent minder poorten, minder stroom en een snellere schakeling.</p>`,
    voorkennis: [{ stap: 'dt-karnaugh', tekst: 'Het Karnaugh-diagram', waarom: 'Daar staat waarom twee vakjes naast elkaar één letter laten wegvallen.' }]
  },
  'dt-latch-flipflop': {
    snap: `<p>Het verschil zit in <b>wanneer</b> de schakeling naar de ingang D kijkt.</p>
<ul><li>Een <b>latch</b> kijkt de hele tijd dat de klok (de enable) hoog is. Verandert D in die tijd, dan verandert de uitgang meteen mee.</li>
<li>Een <b>flipflop</b> kijkt op één moment: als de klok van 0 naar 1 gaat. Wat D daarvoor of daarna doet, maakt niet uit.</li></ul>
<div data-uh-anim="latch-flipflop"></div>
<p>Let in het beeld op twee plekken. Waar D verandert terwijl de klok hoog is, gaat de latch mee en de flipflop niet. En waar een korte puls op D tussen twee flanken valt, ziet de flipflop die nooit.</p>
<p>Is de klok laag, dan doen ze allebei hetzelfde: onthouden.</p>`,
    meer: `<p><b>Waarom is dat ene moment zo belangrijk?</b> In een teller of een toestandsmachine gaat de uitgang via poorten terug naar de eigen ingang. Met een latch zou de nieuwe waarde nog tijdens dezelfde hoge klok weer naar binnen lopen, en daarna nog een keer. Met een flipflop gebeurt er per flank precies één stap.</p>
      <div data-uh-anim="log-sluis"></div>
<p><b>Hoe maak je een flipflop?</b> Met twee latches achter elkaar. De eerste is open als de klok laag is, de tweede als de klok hoog is. Ze zijn nooit tegelijk open. Op de flank gaat de eerste dicht en geeft de tweede door wat de eerste op dat moment vasthield.</p>
<p><b>Twee kanttekeningen.</b> Er bestaan ook flipflops die reageren als de klok van 1 naar 0 gaat. En D moet vlak voor en vlak na de flank stil staan, anders weet de flipflop niet wat hij moet kiezen.</p>`
  },
  'dt-flipflops': {
    snap: `<p>Lees de regels zo: de ingangen zeggen wat er <b>op de volgende flank</b> met Q gebeurt. Tussen twee flanken verandert er niets, wat je ook met de ingangen doet.</p>
<p>Volg een JK-flipflop over vier flanken. Hij begint met Q = 0.</p>
<div class="tabelvak"><table><thead><tr><th>Flank</th><th>J</th><th>K</th><th>Wat gebeurt er</th><th>Q daarna</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td>0</td><td>zetten</td><td>1</td></tr>
<tr><td>2</td><td>0</td><td>0</td><td>blijven</td><td>1</td></tr>
<tr><td>3</td><td>1</td><td>1</td><td>omklappen</td><td>0</td></tr>
<tr><td>4</td><td>0</td><td>1</td><td>wissen</td><td>0</td></tr></tbody></table></div>
<p>Bij flank 4 was Q al 0. Wissen verandert dan niets.</p>
<p>Je hebt steeds twee dingen nodig: de ingangen én de oude Q. Bij <i>blijven</i> en <i>omklappen</i> hangt de uitkomst van de oude Q af. Bij <i>zetten</i> en <i>wissen</i> niet.</p>`,
    meer: `<p><b>Waarom mag S = R = 1 niet?</b> Een SR-latch bestaat uit twee poorten die elkaars uitgang als ingang hebben. De ene uitgang is Q, de andere ¬Q. Maak je S en R allebei 1, dan krijgen beide uitgangen dezelfde waarde. Q en ¬Q zijn dan niet meer elkaars omgekeerde. Laat je S en R daarna tegelijk los, dan hangt het van kleine verschillen tussen de poorten af waar de latch terechtkomt. Dat is niet te voorspellen.</p>
<p><b>De JK-flipflop lost dat op.</b> De vierde combinatie krijgt daar gewoon een nuttige betekenis: omklappen.</p>
<p><b>Ze zijn familie.</b> Verbind J en K met elkaar en je hebt een T-flipflop. Geef K steeds het omgekeerde van J en je hebt een D-flipflop: J = 1 zet, J = 0 wist. Q wordt dan gelijk aan J.</p>`,
    voorkennis: [{ stap: 'dt-latch-flipflop', tekst: 'Latch en flipflop', waarom: 'Daar zie je wat een klokflank is en waarom Q alleen dan verandert.' }]
  },
  'dt-tellers': {
    snap: `<p>Denk aan een kilometerteller. Het volgende cijfer springt pas als alle cijfers rechts ervan op hun hoogste stand staan. Binair is de hoogste stand een 1.</p>
      <div data-uh-anim="log-kilometers"></div>
<ul><li><b>QA</b> klapt altijd om: T = 1.</li><li><b>QB</b> klapt alleen om als QA nu 1 is: T = QA.</li><li><b>QC</b> klapt alleen om als QA en QB nu allebei 1 zijn: T = QA·QB.</li></ul>
<p>Loop één puls na vanaf 011 (QC = 0, QB = 1, QA = 1). QA klapt om naar 0. QB krijgt T = 1 en klapt om naar 0. QC krijgt T = 1·1 = 1 en klapt om naar 1. De nieuwe stand is 100. Alle drie kijken naar de <b>oude</b> waarden en veranderen tegelijk.</p>`,
    meer: `<p>Dit heet een <b>synchrone</b> teller: alle flipflops hangen aan dezelfde klok. Er bestaat ook een <b>asynchrone</b> teller. Daar krijgt alleen de eerste flipflop de klok. Elke volgende gebruikt de uitgang van de vorige als klok. Dat scheelt poorten.</p>
<p>Het heeft twee nadelen. De uitgangen veranderen na elkaar, als een rimpeling door de rij. Heel even staat er dus een verkeerde stand. En de richting hangt af van hoe je doorverbindt. Reageren de flipflops op de stijgende flank en hang je de klok van QB aan QA, dan telt de schakeling <b>af</b>: 000, 111, 110, … Wil je optellen, dan hang je de klok aan ¬QA.</p>`,
    voorkennis: [{ stap: 'dt-flipflops', tekst: 'D, T en JK', waarom: 'Daar zie je wat een T-flipflop doet bij T = 0 en T = 1.' }]
  },
  'dt-toestandsmachine': {
    snap: `<p>Volg een machine stap voor stap, met een tabel. Dit voorbeeld is een andere machine dan in het beeld. Hij geeft 1 als hij een 0 ziet met direct daarna een 1.</p>
      <div data-uh-anim="log-bord"></div>
<div class="tabelvak"><table><thead><tr><th>Nu in</th><th>Invoer 0</th><th>Invoer 1</th><th>Uitvoer</th></tr></thead><tbody>
<tr><td>S0</td><td>naar S1</td><td>naar S0</td><td>0</td></tr>
<tr><td>S1</td><td>naar S1</td><td>naar S2</td><td>0</td></tr>
<tr><td>S2</td><td>naar S1</td><td>naar S0</td><td>1</td></tr></tbody></table></div>
<p>Begin in S0 en geef de invoer 0, 0, 1, 1, 0, 1. Lees bij elke bit één regel af:</p>
<p class="uh-som">S0 → S1 → S1 → S2 → S0 → S1 → S2</p>
<p>De uitvoer is 1 in S2. Dat gebeurt na de derde en na de zesde bit: precies de twee keren dat er 0, 1 langskwam.</p>
<p>Een toestand is dus het geheugen van de machine. S1 betekent: de laatste bit was een 0.</p>`,
    meer: `<p><b>Hoe bouw je zo'n machine?</b> Met de onderdelen uit de vorige stappen.</p>
<ol><li>Geef elke toestand een binair nummer. Voor drie toestanden heb je twee bits nodig, dus twee flipflops. Voor vijf toestanden drie.</li>
<li>Maak een waarheidstabel: de ingangen zijn de huidige toestand en de invoer, de uitgangen zijn de volgende toestand.</li>
<li>Vereenvoudig elke uitgang met een Karnaugh-diagram en bouw de poorten.</li>
<li>Sluit de poorten aan op de D-ingangen van de flipflops. Bij elke flank springt de machine naar de volgende toestand.</li></ol>
<p><b>Twee soorten.</b> In dit lab hangt de uitvoer alleen van de toestand af. Dat heet een Moore-machine. Bij een Mealy-machine hangt de uitvoer ook van de invoer af. Die heeft vaak een toestand minder nodig, maar de uitvoer kan dan ook tussen twee flanken veranderen.</p>`,
    voorkennis: [{ stap: 'dt-flipflops', tekst: 'D, T en JK', waarom: 'De flipflops onthouden in welke toestand de machine is.' }]
  },
  vervolg: [
    { naar: '../../natuurkunde/energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Poorten zijn gemaakt van transistors. Daar zie je waarom een halfgeleider kan schakelen.' },
    { naar: '../plclab/index.html', tekst: 'Besturen met een PLC', waarom: 'Dezelfde logica met EN, OF, geheugen en tellers, maar dan in de besturing van een machine.' }
  ]
};
