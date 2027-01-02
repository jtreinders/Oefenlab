/* Presentatie Kracht en beweging (natuurkunde, vwo 3). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit de krachtenlabs.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var maak = function (lab, niveau) { return function (stap, alt, hulp, niv) { return { lab: '../natuurkunde/' + lab, stap: stap, alt: alt, hulp: hulp, niveau: niv || niveau }; }; };
var b = maak('kracht-en-beweging/index.html', 'vwo');
var vk = maak('krachten/veren-krachtmeters.html', 'vwo');
var rv = maak('verkeerslab.html', 'vwo');
var kt = maak('krachten/krachten-tekenen.html', 'vwo3');     /* alleen de extra animaties: dit lab heeft geen uitlegstappen */
var ks = maak('krachten/krachten-samenstellen.html', 'vwo3');
/* een foto uit de krachtenlabs met krachtpijlen erop */
var pijl = function (x, y, y2, t, tx) {
  var s = y2 > y ? 1 : -1;
  return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y2 - 16 * s) + '" style="stroke:#1d4fd8;stroke-width:6"/><polygon points="' + x + ',' + y2 + ' ' + (x - 11) + ',' + (y2 - 20 * s) + ' ' + (x + 11) + ',' + (y2 - 20 * s) + '" style="fill:#1d4fd8"/><circle cx="' + x + '" cy="' + y + '" r="6" style="fill:#1d4fd8"/>' +
    '<text x="' + (tx || x + 18) + '" y="' + ((y + y2) / 2 + 8) + '" style="font-size:24px;font-weight:700;fill:#1d4fd8;stroke:#fff;stroke-width:5;paint-order:stroke">' + t + '</text>';
};
var beeldBron = 'Beeld: afbeeldingenbank van Oefenlab';
var metPijl = function (bestand, alt, erop) { return { groot: true, viewBox: '0 0 579 385', alt: alt, bron: beeldBron, svg: '<image href="../natuurkunde/krachten/beeld/' + bestand + '" width="579" height="385"/>' + erop }; };
var bal = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="20" style="fill:#f4b183;stroke:#1c2433;stroke-width:3"/>'; };
var vorm = function (d) { return '<path d="' + d + '" style="fill:none;stroke:#1c2433;stroke-width:5"/>'; };
var naam = function (x, t) { return '<text x="' + x + '" y="215" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#1c2433">' + t + '</text>'; };
PRESENTATIELAB.add({
  id: 'krachten-vwo3', vak: 'natuurkunde', titel: 'Kracht en beweging (vwo 3)', jaren: [3], bank: 'krachten-vwo3', toets: 'krachten-vwo3',
  lab: ['../natuurkunde/kracht-en-beweging/index.html?niveau=vwo&tab=oefen', 'Oefen bij Kracht en beweging'],
  omschrijving: 'Krachten tekenen en meten, veren, resulterende kracht, gewicht, evenwicht, F = m · a, vallen, actie en reactie en botsen. Kies de leerdoelen die je nodig hebt. Met de bewegende beelden uit de krachtenlabs.',
  niveaus: [['vwo', 'vwo 3', 'havo']],
  leerdoelen: [{ id: 'soort' }, { id: 'fz' }, { id: 'pijl' }, { id: 'zwaartepunt' }, { id: 'meten' }, { id: 'veer' }, { id: 'fres' }, { id: 'gewicht' }, { id: 'evenwicht' }, { id: 'fma' }, { id: 'weerstand' }, { id: 'val' }, { id: 'paren' }, { id: 'stop' }, { id: 'botsing' }, { id: 'druk' }],
  dias: [
    { ld: 'soort', titel: 'Wat doet een kracht?', stap: true, punten: ['Een kracht verandert de <b>vorm</b>, de <b>snelheid</b> of de <b>richting</b>.', 'Je ziet de kracht niet, wel het gevolg.', 'De eenheid is <b>newton</b> (N).'],
      beeld: kt('herkennen', 'Een boek drukt een matras in. De veren duwen terug omhoog.', 'kt-matras') },
    { ld: 'soort', titel: 'Een lamp aan een snoer', stap: true, punten: ['<b>Zwaartekracht</b>: de aarde trekt, ook zonder contact.', '<b>Spankracht</b>: het snoer trekt terug.', 'Andere krachten: veerkracht, normaalkracht, wrijving.'],
      figuur: metPijl('kracht-lamp.webp', 'Een hanglamp met de spankracht omhoog en de zwaartekracht omlaag.', pijl(290, 175, 70, 'spankracht') + pijl(290, 265, 370, 'zwaartekracht', 405)) },
    { ld: 'soort', bankvraag: 'kv105' },

    { ld: 'fz', titel: 'Zwaartekracht berekenen', stap: true, punten: ['<b>F<sub>z</sub> = m · g</b>', 'm in kg en g = 9,8 N/kg op aarde.', 'Reken gram eerst om naar <b>kilogram</b>.'],
      beeld: vk('zwaartekracht-vwo', 'Een voorwerp hangt aan een krachtmeter. De zwaartekracht hoort bij de massa.') },
    { ld: 'fz', titel: 'Op de maan', stap: true, punten: ['Je <b>massa</b> blijft gelijk.', 'Op de maan is g maar 1,6 N/kg.', 'De <b>zwaartekracht</b> op je is daar dus kleiner.'],
      beeld: vk('elders', 'Een zak met twaalf knikkers op aarde en op de maan. Op de maan is de pijl van de zwaartekracht veel korter.', 'vk-knikkers', 'tl') },
    { ld: 'fz', bankvraag: 'kv07' },

    { ld: 'pijl', titel: 'Een kracht is een pijl', stap: true, punten: ['<b>Begin</b>: waar de kracht aangrijpt.', '<b>Richting</b>: waarheen hij duwt of trekt.', '<b>Lengte</b>: hoe groot hij is.'],
      beeld: kt('pijl', 'Een kist krijgt een duw. Eerst een stip, dan een korte pijl, dan een langere pijl.', 'kt-duw') },
    { ld: 'pijl', titel: 'De krachtenschaal', stap: true, punten: ['1 cm ≙ 25 N betekent: elke centimeter is 25 N.', 'Lengte = <b>kracht : schaal</b>.', '100 N wordt dus 100 : 25 = 4 cm.'],
      beeld: kt('rekenen', 'Stukken van 25 newton, elk 1 centimeter lang, liggen achter elkaar langs een liniaal.', 'kt-schaal') },
    { ld: 'pijl', bankvraag: 'kv10' },

    { ld: 'zwaartepunt', titel: 'Alle kleine beetjes samen', stap: true, punten: ['De aarde trekt aan elk stukje van een voorwerp.', 'Samen is dat één kracht in het <b>zwaartepunt</b> Z.', 'Homogene balk of plaat: Z ligt in het midden.'],
      beeld: kt('beginpunt', 'Een balk in acht stukjes. De kleine pijltjes worden samen een lange pijl uit het midden.', 'kt-stukjes') },
    { ld: 'zwaartepunt', titel: 'Het zwaartepunt zoeken', stap: true, punten: ['Hang het voorwerp op en teken de lijn recht omlaag.', 'Doe dat nog een keer, vanaf een <b>ander</b> punt.', 'Z ligt op het <b>snijpunt</b>.', 'Bij een bezem kan het met twee vingers.'],
      beeld: kt('beginpunt', 'Een bezem rust op twee vingers. De vingers schuiven naar elkaar toe en ontmoeten elkaar onder het zwaartepunt.', 'kt-vingers') },
    { ld: 'zwaartepunt', bankvraag: 'kv14' },

    { ld: 'meten', titel: 'De krachtmeter', stap: true, punten: ['<b>Bereik</b>: de grootste kracht die hij kan meten.', '<b>Schaaldeel</b>: de waarde van één streepje.', 'Kijk eerst of hij zonder last op <b>nul</b> staat.'],
      beeld: vk('krachtmeter', 'Een krachtmeter met een schaal. De wijzer wijst de kracht aan.') },
    { ld: 'meten', titel: 'Kies de goede meter', stap: true, punten: ['Schat eerst de kracht.', 'Kies het <b>kleinste</b> bereik dat nog past.', 'Dan telt een afleesfout het minst.'],
      beeld: vk('kies-meter-vwo', 'Een afleesfout van 1 newton op 5 newton is een groot deel. Op 50 newton is het een klein deel.', 'vk-fout') },
    { ld: 'meten', bankvraag: 'kv17' },

    { ld: 'veer', titel: 'De veerconstante', stap: true, punten: ['<b>F<sub>v</sub> = C · u</b>', 'u is de <b>uitrekking</b> in meter, niet de lengte.', 'C is de veerconstante in N/m.', 'Grote C: een <b>stugge</b> veer.'],
      beeld: vk('veerconstante', 'Een veer met een gewicht eraan. De uitrekking is aangegeven.') },
    { ld: 'veer', titel: 'Het (F,u)-diagram', stap: true, punten: ['Een rechte lijn door de <b>oorsprong</b>.', 'Kies een punt ver weg en reken <b>C = F : u</b>.', 'Stuggere veer: <b>steilere</b> lijn.'],
      beeld: vk('stug-slap', 'Een diagram van kracht en uitrekking met een steile en een minder steile lijn.') },
    { ld: 'veer', bankvraag: 'kv22' },

    { ld: 'fres', titel: 'Tel de krachten op', stap: true, punten: ['Zelfde richting: <b>optellen</b>.', 'Tegengesteld: <b>aftrekken</b>.', 'Wat overblijft, heet de <b>resulterende kracht</b>.'],
      beeld: ks('lijn', 'Vier mensen trekken een touw naar links, drie naar rechts. Er blijft één persoon links over.', 'ks-touw') },
    { ld: 'fres', titel: 'Evenwicht', stap: true, punten: ['F<sub>res</sub> = 0 N: de krachten zijn in <b>evenwicht</b>.', 'Het voorwerp staat stil …', '… of beweegt met <b>constante snelheid</b> rechtdoor.'],
      beeld: b('nettokracht', 'Een auto met een aandrijfkracht en wrijving. Als ze even groot zijn, blijft de snelheid gelijk.') },
    { ld: 'fres', bankvraag: 'kv24' },

    { ld: 'gewicht', titel: 'Zwaartekracht of gewicht?', stap: true, punten: ['<b>Zwaartekracht</b>: de aarde trekt aan de tas.', '<b>Gewicht</b>: de tas trekt aan je hand.', 'Laat je los? Dan is het gewicht weg, de zwaartekracht niet.'],
      beeld: ks('gewicht', 'Een tas hangt aan een hand. De zwaartekracht werkt op de tas, het gewicht op de hand.', 'ks-dragen') },
    { ld: 'gewicht', titel: 'In een lift', stap: true, punten: ['Stil of constante snelheid: <b>gewoon</b> gewicht.', 'Versnelt hij omhoog: <b>meer</b> gewicht.', 'Vrije val: <b>gewichtloos</b>.'],
      beeld: b('gewicht', 'Een persoon in een lift. De zwaartekracht blijft gelijk, de kracht van de vloer verandert.', 'kb-lift', 'havo') },
    { ld: 'gewicht', bankvraag: 'kv175' },

    { ld: 'evenwicht', titel: 'Drie soorten evenwicht', stap: true, punten: ['<b>Stabiel</b>: hij komt terug na een duwtje.', '<b>Labiel</b>: hij rolt of valt weg.', '<b>Indifferent</b>: hij blijft in de nieuwe stand.'],
      figuur: { viewBox: '0 0 600 230', alt: 'Een bal in een kom is stabiel, een bal op een heuvel is labiel en een bal op een vlakke grond is indifferent.',
        svg: vorm('M20,70 Q105,250 190,70') + bal(105, 137) + vorm('M215,160 Q300,0 385,160') + bal(300, 57) + vorm('M410,140 H590') + bal(500, 118) + naam(105, 'stabiel') + naam(300, 'labiel') + naam(500, 'indifferent') } },
    { ld: 'evenwicht', titel: 'Wanneer val je om?', stap: true, punten: ['Je valt om als Z niet meer boven het <b>steunvlak</b> ligt.', 'Stabieler: een <b>breed</b> steunvlak.', 'Stabieler: een <b>laag</b> zwaartepunt.'],
      figuur: { viewBox: '0 0 600 260', alt: 'Links een kist die een beetje gekanteld is: het zwaartepunt ligt nog boven het steunvlak. Rechts een kist die verder gekanteld is: het zwaartepunt ligt naast het kantelpunt.',
        svg: vorm('M20,200 H580') + '<g transform="rotate(12 200 200)"><rect x="110" y="60" width="90" height="140" style="fill:#f8dcc8;stroke:#1c2433;stroke-width:4"/></g><g transform="rotate(45 440 200)"><rect x="350" y="60" width="90" height="140" style="fill:#f8dcc8;stroke:#1c2433;stroke-width:4"/></g>' +
          '<line x1="170.5" y1="122" x2="170.5" y2="200" style="stroke:#1d4fd8;stroke-width:4;stroke-dasharray:8 6"/><circle cx="170.5" cy="122" r="7" style="fill:#1d4fd8"/><line x1="457.7" y1="118.7" x2="457.7" y2="200" style="stroke:#1d4fd8;stroke-width:4;stroke-dasharray:8 6"/><circle cx="457.7" cy="118.7" r="7" style="fill:#1d4fd8"/>' +
          '<text x="160" y="240" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#1c2433">komt terug</text><text x="450" y="240" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#1c2433">valt om</text>' } },
    { ld: 'evenwicht', bankvraag: 'kv185' },

    { ld: 'fma', titel: 'Kracht geeft versnelling', stap: true, punten: ['<b>F<sub>res</sub> = m · a</b>', '<b>a = Δv : Δt</b>, in m/s².', 'Grote massa: veel kracht nodig.'],
      beeld: b('fma', 'Een auto en een vrachtwagen remmen met dezelfde kracht. De vrachtwagen rolt langer door.') },
    { ld: 'fma', titel: 'Zo reken je', stap: true, tekst: 'Een scooter met rijder (160 kg) trekt op van 0 tot 36 km/h in 4,0 s. Hoe groot is de resulterende kracht?', som: [['36 km/h = 10 m/s', '', 'Deel door 3,6.'], ['a = Δv : Δt = 10 : 4,0 = 2,5 m/s²', '', ''], ['F = m · a = 160 · 2,5 = 400 N', '', '']] },
    { ld: 'fma', bankvraag: 'kv38' },

    { ld: 'weerstand', titel: 'Rolweerstand', stap: true, punten: ['Banden en weg <b>vervormen</b> een beetje.', 'De rolweerstand hangt bijna <b>niet</b> van de snelheid af.', 'Harde banden helpen.'],
      beeld: b('rolwrijving', 'Een auto rijdt over de weg. De pijl van de rolwrijving wijst naar achteren.', undefined, 'tl') },
    { ld: 'weerstand', titel: 'Luchtweerstand', stap: true, punten: ['Je duwt de lucht opzij.', '2 × zo snel: ongeveer <b>4 ×</b> zoveel luchtweerstand.', '3 × zo snel: ongeveer 9 ×.'],
      beeld: b('luchtwrijving', 'Een fietser met de luchtwrijving naar achteren. Hoe sneller, hoe langer de pijl.', undefined, 'tl') },
    { ld: 'weerstand', bankvraag: 'kv201' },

    { ld: 'val', titel: 'Vallen zonder lucht', stap: true, punten: ['Alles valt met dezelfde versnelling: <b>a = g</b>.', 'Zwaar: meer zwaartekracht, maar ook meer massa.', '<b>v = g · t</b> vanuit stilstand.'],
      beeld: b('vrije-val', 'Twee ballen vallen. Ze gaan steeds sneller.') },
    { ld: 'val', titel: 'Vallen met lucht', stap: true, punten: ['Sneller vallen geeft meer luchtweerstand.', 'De versnelling wordt dus <b>kleiner</b>.', 'Even groot als F<sub>z</sub>? Dan blijft de snelheid <b>gelijk</b>.'],
      figuur: metPijl('kracht-parachutist.webp', 'Een parachutist daalt met constante snelheid. De luchtweerstand omhoog is even groot als de zwaartekracht omlaag.', pijl(290, 100, 10, 'luchtweerstand', 30) + pijl(290, 250, 340, 'zwaartekracht', 345)) },
    { ld: 'val', bankvraag: 'kv213' },

    { ld: 'paren', titel: 'Actie en reactie', stap: true, punten: ['Duwt A op B? Dan duwt B <b>even hard</b> terug op A.', 'De krachten wijzen <b>tegengesteld</b>.', 'De lichtste krijgt de grootste versnelling.'],
      beeld: b('newton3', 'Twee mensen in twee bootjes. A duwt tegen B en allebei gaan ze achteruit.', 'kb-bootjes') },
    { ld: 'paren', titel: 'Waarom heffen ze elkaar niet op?', stap: true, punten: ['Ze werken op <b>twee verschillende</b> voorwerpen.', 'Je telt alleen krachten op <b>hetzelfde</b> voorwerp op.', 'Lopen: jij duwt de grond naar achteren, de grond duwt jou naar voren.'],
      beeld: b('newton3', 'Een bewegend voorwerp met de krachten erop.') },
    { ld: 'paren', bankvraag: 'kv45' },

    { ld: 'stop', titel: 'Stoppen kost tijd', stap: true, punten: ['<b>Reactieafstand</b> = v · reactietijd.', '<b>Stopafstand</b> = reactieafstand + remweg.', 'Moe of afgeleid? Dan rijd je langer door.'],
      beeld: rv('reactieafstand', 'Een auto rijdt tijdens de reactietijd met constante snelheid door.') },
    { ld: 'stop', titel: 'Twee keer zo snel', stap: true, punten: ['Reactieafstand: <b>2 ×</b> zo lang.', 'Remweg: <b>4 ×</b> zo lang.', 'De remweg is de driehoek onder de grafiek.'],
      beeld: rv('stop-snelheid', 'Een driehoek in een snelheid-tijddiagram. Bij de dubbele snelheid passen er vier kleine driehoeken in.', 'rv-vier') },
    { ld: 'stop', bankvraag: 'kv232' },

    { ld: 'botsing', titel: 'Langer botsen, minder kracht', stap: true, punten: ['<b>F = m · Δv : Δt</b>', 'm en Δv liggen vast.', 'Maak Δt <b>groter</b>: de kracht wordt kleiner.'],
      beeld: rv('botsingstijd', 'Twee rechthoeken met even groot oppervlak. Een lange botsing geeft een lage kracht.', 'rv-uitsmeren') },
    { ld: 'botsing', titel: 'De kreukelzone', stap: true, punten: ['De voorkant vervormt: de botsing duurt <b>langer</b>.', 'De kooi om de mensen vervormt juist <b>niet</b>.', 'Ook een airbag en een vangnet geven tijd.'],
      beeld: rv('kreukelzone', 'Een botsproef in slow motion. De voorkant van de auto kreukelt.') },
    { ld: 'botsing', bankvraag: 'kv53' },

    { ld: 'druk', titel: 'Hoe werkt een helm?', stap: true, punten: ['Het schuim wordt ingedrukt: <b>langere</b> remtijd.', 'De schaal verdeelt de kracht: <b>groter</b> oppervlak.', 'Dus een kleinere kracht én een kleinere druk.'],
      beeld: rv('kreukelzone', 'Twee mensen springen van een muurtje. De een landt met stijve benen, de ander zakt door de knieën en remt over een grotere afstand af.', 'rv-springen') },
    { ld: 'druk', titel: 'Zo reken je', stap: true, tekst: 'Een kracht van 800 N werkt op 40 cm² van je hoofd. Hoe groot is de druk?', som: [['40 cm² = 0,0040 m²', '', 'Deel door 10 000.'], ['p = F : A = 800 : 0,0040', '', ''], ['p = 200 000 Pa', '', '1 Pa = 1 N/m²']] },
    { ld: 'druk', bankvraag: 'kv235' },
  ]
});
})();
