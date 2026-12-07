/* Zouten (scheikunde, vmbo-TL leerjaar 4).
   Leerdoelen: dezelfde id's en teksten als de Toetslab-bank zouten.
   De bewegende beelden komen uit het lab Zouten (scheikunde/zouten/); geen kopieën
   van tabellen of animaties. Gegevens (oplosbaarheid, vlamkleuren, waterzuivering)
   volgen scheikunde/zouten/kern.js. */
(function () {
'use strict';
var LAB = '../scheikunde/zouten/index.html';
var UITLEG = [LAB + '?tab=uitleg', 'Uitleg bij Zouten'];
var OEFEN = [LAB + '?tab=oefen', 'Oefen dit bij Zouten'];
var dias = [];
function dia(ld, titel, inhoud) { dias.push(Object.assign({ld: ld, titel: titel}, inhoud)); }
function vraag(ld, titel, q, a) { dia(ld, titel, {vraag: [q, a]}); }
/* Het lab Zouten live op de dia, zonder kop, docentenblok en "Over dit onderdeel". */
function live(ld, titel, tekst, tab) {
  var url = LAB + '?tab=' + tab;
  dia(ld, titel, {tekst: tekst, live: {
    src: url, open: url, titel: titel + ' bij Zouten', h: 640, breed: true,
    kaal: 'header.top,details.docent,details.over-onderdeel'
  }});
}
/* pijl voor de tekening van het blokschema */
function pijl(x1, y1, x2, y2) {
  var a = Math.atan2(y2 - y1, x2 - x1), l = 14, b = 0.45;
  var p = [[x2, y2], [x2 - l * Math.cos(a - b), y2 - l * Math.sin(a - b)], [x2 - l * Math.cos(a + b), y2 - l * Math.sin(a + b)]];
  return '<line class="lijn" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>' +
    '<polygon points="' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" style="fill:var(--ol-ink)"/>';
}
function blok(x, y, t) {
  return '<rect class="vlak" x="' + x + '" y="' + y + '" width="140" height="50" rx="6"/>' +
    '<text x="' + (x + 70) + '" y="' + (y + 32) + '" text-anchor="middle">' + t + '</text>';
}
var BLOKSCHEMA = blok(240, 20, 'mengen') + blok(240, 130, 'filtreren') + blok(460, 130, 'indampen') +
  '<text class="klein" x="10" y="28">zilvernitraatoplossing</text>' + pijl(10, 36, 238, 36) +
  '<text class="klein" x="10" y="58">natriumchloride-oplossing</text>' + pijl(10, 64, 238, 64) +
  pijl(310, 70, 310, 128) + '<text class="klein" x="320" y="104">suspensie</text>' +
  pijl(310, 180, 310, 238) + '<text class="klein" x="310" y="262" text-anchor="middle">residu: zilverchloride</text>' +
  pijl(380, 155, 458, 155) + '<text class="klein" x="420" y="146" text-anchor="middle">filtraat</text>' +
  pijl(530, 130, 530, 82) + '<text class="klein" x="530" y="72" text-anchor="middle">waterdamp</text>' +
  pijl(530, 180, 530, 238) + '<text class="klein" x="530" y="262" text-anchor="middle">natriumnitraat</text>';

/* ---------- eigenschappen ---------- */
dia('eig', 'Wat is een zout?', {stap: true, punten: [
  'Een zout bestaat uit <b>positieve en negatieve ionen</b>.',
  'De ionen zitten vast in een <b>ionrooster</b>. Daardoor is een zout bij kamertemperatuur vast.',
  'Zouten ruiken niet.',
  'Een zout geleidt stroom als het <b>opgelost of gesmolten</b> is. Als vaste stof geleidt het niet.'
]});
live('eig', 'Kijk naar de ionen', 'Klik op Volgende bij stap 1 en 2. Laat de klas zeggen wat er met het rooster gebeurt als het zout oplost.', 'uitleg');
vraag('eig', 'Denk – overleg – deel', 'Vast keukenzout geleidt geen stroom. Zout water wel. Hoe kan dat?', 'In vast zout zitten de ionen vast in een rooster. In zout water bewegen de ionen vrij. Vrij bewegende geladen deeltjes geleiden stroom.');

/* ---------- oplosbaarheidstabel ---------- */
dia('tabel', 'De oplosbaarheidstabel', {punten: [
  'Zoek de <b>rij</b> van het positieve ion.',
  'Zoek de <b>kolom</b> van het negatieve ion.',
  'Waar ze elkaar kruisen staat: <b>g</b> = goed, <b>m</b> = matig, <b>s</b> = slecht oplosbaar. Een streepje: bestaat niet.'
], tabel: {kop: ['', 'Cl⁻', 'SO₄²⁻', 'CO₃²⁻', 'OH⁻'], rijen: [
  ['Na⁺', 'g', 'g', 'g', 'g'],
  ['Ag⁺', 's', 'm', 's', 's'],
  ['Ba²⁺', 'g', 's', 's', 'g'],
  ['Ca²⁺', 'g', 'm', 's', 'm'],
  ['Cu²⁺', 'g', 'g', 's', 's']
]}, na: 'Een stukje uit de tabel. De hele tabel staat in Binas.'});
vraag('tabel', 'Zoek het op', 'Lost bariumsulfaat goed op in water? En calciumcarbonaat (kalksteen)?', 'Ba²⁺ + SO₄²⁻: s. Bariumsulfaat lost slecht op. Ca²⁺ + CO₃²⁻: s. Kalksteen lost ook slecht op.');
vraag('tabel', 'Voorspel wat je ziet', 'Je schudt koper(II)carbonaat met water. Krijg je een blauwe oplossing?', 'Nee. Cu²⁺ + CO₃²⁻ is slecht oplosbaar. Het zout blijft (bijna) helemaal op de bodem liggen. Het water blijft vrijwel kleurloos.');

/* ---------- oplosbaarheidsregel ---------- */
dia('regel', 'Altijd goed oplosbaar', {regel: 'Zouten met Na⁺, K⁺, NH₄⁺ of NO₃⁻ lossen altijd goed op.',
  stap: true, punten: [
    'Natriumzouten, kaliumzouten en ammoniumzouten lossen altijd goed op.',
    'Nitraten lossen altijd goed op.',
    'Je hoeft deze zouten dus niet op te zoeken in Binas.'
  ], na: 'Handig: deze ionen zijn bij een neerslagreactie bijna altijd tribune-ionen.'});
vraag('regel', 'Welke zeker?', 'Welk zout lost zeker goed op: zilverchloride, kaliumcarbonaat of calciumcarbonaat? Waarom weet je dat zonder Binas?', 'Kaliumcarbonaat. Het bevat K⁺, en zouten met K⁺ lossen altijd goed op.');

/* ---------- oplos- en indampvergelijking ---------- */
dia('oplverg', 'Een oplosvergelijking', {stap: true, som: [
  ['CaCl₂(s)', '', 'Links het vaste zout, met (s).'],
  ['→ Ca²⁺(aq) + Cl⁻(aq)', '', 'Rechts de losse ionen in water, met (aq).'],
  ['→ Ca²⁺(aq) + 2 Cl⁻(aq)', '', 'Kloppend maken: in CaCl₂ zitten 1 Ca²⁺ en 2 Cl⁻.']
], na: 'Een slecht oplosbaar zout lost niet op. Daarvan schrijf je geen oplosvergelijking.'});
dia('oplverg', 'Een indampvergelijking', {stap: true, som: [
  ['Cu²⁺(aq) + SO₄²⁻(aq)', '', 'Links de ionen in de oplossing.'],
  ['→ CuSO₄(s)', '', 'Rechts het vaste zout dat overblijft.']
], regel: 'De indampvergelijking is de oplosvergelijking andersom.'});
vraag('oplverg', 'Schrijf op je wisbordje', 'Geef de oplosvergelijking van natriumsulfaat, Na₂SO₄.', 'Na₂SO₄(s) → 2 Na⁺(aq) + SO₄²⁻(aq)');
vraag('oplverg', 'En deze?', 'Geef de indampvergelijking van een aluminiumchloride-oplossing.', 'Al³⁺(aq) + 3 Cl⁻(aq) → AlCl₃(s)');

/* ---------- twee oplossingen samenvoegen ---------- */
dia('samen', 'Twee oplossingen bij elkaar', {stap: true, punten: [
  'In het mengsel zitten nu <b>vier soorten ionen</b>.',
  'Kijk naar de <b>nieuwe combinaties</b> van een positief en een negatief ion.',
  'Lossen alle combinaties goed op? Dan blijft het mengsel <b>helder</b>.',
  'Is een combinatie slecht oplosbaar? Dan ontstaat een <b>neerslag</b>: het mengsel wordt troebel (een suspensie).'
]});
live('samen', 'Voorspel en giet samen', 'Kies zilvernitraatoplossing en natriumchloride-oplossing. Laat de klas eerst voorspellen: helder of neerslag? Klik dan op Giet samen. Wissel rechts naar Deeltjes.', 'vrij');
vraag('samen', 'Helder of troebel?', 'Je giet een kaliumnitraatoplossing bij een natriumchloride-oplossing. Wat zie je?', 'Het mengsel blijft helder. De nieuwe combinaties zijn kaliumchloride en natriumnitraat. Die lossen allebei goed op.');

/* ---------- neerslagvergelijking ---------- */
dia('neerverg', 'Stappenplan neerslagvergelijking', {stap: true, som: [
  ['Ag⁺ NO₃⁻ + Na⁺ Cl⁻', '', '1. Schrijf alle ionen op.'],
  ['AgCl: s · NaNO₃: g', '', '2. Zoek de nieuwe combinaties op in de tabel.'],
  ['Ag⁺(aq) + Cl⁻(aq) → AgCl(s)', '', '3. Schrijf alleen de ionen op die neerslaan.']
]});
dia('neerverg', 'Let op de ladingen', {stap: true, som: [
  ['Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)', '', '2+ en 2−: één van elk.'],
  ['Cu²⁺(aq) + 2 OH⁻(aq) → Cu(OH)₂(s)', '', '2+ en 1−: twee OH⁻ nodig.'],
  ['3 Mg²⁺(aq) + 2 PO₄³⁻(aq) → Mg₃(PO₄)₂(s)', '', '3 × 2+ = 6+ en 2 × 3− = 6−.']
], regel: 'Een zout is neutraal: plus- en minladingen zijn samen nul.'});
vraag('neerverg', 'Schrijf op je wisbordje', 'Je giet natronloog (Na⁺ en OH⁻) bij een kopersulfaatoplossing. Er ontstaat een lichtblauwe neerslag. Geef de neerslagvergelijking.', 'Cu²⁺(aq) + 2 OH⁻(aq) → Cu(OH)₂(s). Natriumsulfaat lost goed op; Na⁺ en SO₄²⁻ blijven opgelost.');

/* ---------- tribune-ionen ---------- */
dia('tribune', 'Tribune-ionen', {regel: 'Tribune-ionen doen niet mee. Ze blijven opgelost en staan niet in de neerslagvergelijking.',
  tekst: 'Ze kijken als het ware vanaf de tribune toe. Bij zilvernitraat + natriumchloride zijn Na⁺ en NO₃⁻ de tribune-ionen.'});
vraag('tribune', 'Wie zit op de tribune?', 'Bariumchloride-oplossing + natriumsulfaatoplossing. Geef de neerslagvergelijking en de tribune-ionen.', 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). Tribune-ionen: Na⁺ en Cl⁻.');

/* ---------- een slecht oplosbaar zout maken ---------- */
dia('maken', 'Zelf een zout maken', {stap: true, punten: [
  'Zoek het positieve en het negatieve ion van het zout dat je wilt maken.',
  'Kies een <b>goed oplosbaar</b> zout met het positieve ion.',
  'Kies een <b>goed oplosbaar</b> zout met het negatieve ion. Gebruik de oplosbaarheidsregel: een natrium-, kalium- of nitraatzout.',
  'Giet de twee oplossingen bij elkaar.'
], na: 'Voorbeeld: zilverchloride maak je van zilvernitraatoplossing en natriumchloride-oplossing.'});
vraag('maken', 'Kies twee oplossingen', 'Je wilt calciumcarbonaat maken. Welke twee oplossingen kies je?', 'Bijvoorbeeld calciumchloride-oplossing en natriumcarbonaatoplossing. Beide lossen goed op. Calciumcarbonaat lost slecht op en slaat neer.');

/* ---------- het zout eruit halen ---------- */
dia('afscheiden', 'De neerslag eruit halen', {stap: true, punten: [
  '<b>Filtreren:</b> de neerslag blijft in het filter. Dat is het <b>residu</b>.',
  'De vloeistof die erdoor loopt is het <b>filtraat</b>. Daarin zitten de tribune-ionen.',
  'Spoel het residu na met water en laat het drogen.',
  'Of: laat de neerslag <b>bezinken</b> en schenk de vloeistof af.'
]});
live('afscheiden', 'Filtreer en damp in', 'Giet zilvernitraat en natriumchloride samen. Klik op Filtreer. Wat blijft er over als je het filtraat indampt? Klik daarna op Damp in.', 'vrij');
vraag('afscheiden', 'Wat zit in het filtraat?', 'Zilvernitraatoplossing + natriumchloride-oplossing, daarna filtreren. Wat krijg je als je het filtraat indampt?', 'Natriumnitraat. In het filtraat zitten de tribune-ionen Na⁺ en NO₃⁻. Bij indampen vormen ze weer een vast zout.');

/* ---------- blokschema ---------- */
dia('blok', 'Een blokschema lezen', {stap: true, punten: [
  'In een <b>blok</b> staat een proces.',
  'Pijlen <b>naar</b> een blok: de beginstoffen.',
  'Pijlen <b>uit</b> een blok: de producten.'
], figuur: {viewBox: '0 0 640 280', svg: BLOKSCHEMA, groot: true,
  alt: 'Blokschema. Zilvernitraatoplossing en natriumchloride-oplossing gaan naar mengen. De suspensie gaat naar filtreren. Uit filtreren komt het residu zilverchloride en het filtraat. Het filtraat gaat naar indampen. Uit indampen komen waterdamp en natriumnitraat.'}});
vraag('blok', 'Lees het schema', 'Welke stof komt als gas uit het blok indampen? En welke vaste stof komt uit het blok filtreren?', 'Uit indampen komt waterdamp. Uit filtreren komt het residu: zilverchloride.');

/* ---------- zware metalen ---------- */
dia('zwaar', 'Zware metalen', {stap: true, punten: [
  'Voorbeelden: <b>lood</b> (Pb²⁺), <b>kwik</b> (Hg²⁺) en <b>cadmium</b> (Cd²⁺).',
  'Ionen van zware metalen zijn al in kleine hoeveelheden giftig.',
  'Ze mogen daarom niet in het afvalwater of het drinkwater terechtkomen.'
]});
vraag('zwaar', 'Noem ze', 'Noem drie ionen van zware metalen. Schrijf ook de lading op.', 'Pb²⁺ (lood), Hg²⁺ (kwik) en Cd²⁺ (cadmium).');

/* ---------- een ion verwijderen ---------- */
dia('verwijder', 'Lood-ionen uit water halen', {stap: true, som: [
  ['Pb²⁺', '', '1. Welk ion wil je verwijderen?'],
  ['Pb²⁺ + I⁻: s', '', '2. Zoek een ion dat er een slecht oplosbaar zout mee vormt.'],
  ['kaliumjodide-oplossing', '', '3. Kies een goed oplosbaar zout met dat ion (oplosbaarheidsregel).'],
  ['Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s)', '', '4. Er ontstaat geel lood(II)jodide. Filtreer het af.']
], regel: 'Alleen het ongewenste ion mag neerslaan. Het ion dat je toevoegt, moet verder goed oplosbaar blijven.'});
vraag('verwijder', 'Kies een oplossing', 'Je wilt Ba²⁺-ionen uit een oplossing verwijderen. Welke oplossing voeg je toe? Geef de neerslagvergelijking.', 'Bijvoorbeeld natriumsulfaatoplossing: Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). Natriumcarbonaatoplossing kan ook. Na⁺ blijft opgelost.');

/* ---------- drinkwater uit grondwater ---------- */
dia('grondwater', 'Drinkwater uit grondwater', {stap: true, punten: [
  'Grondwater oppompen.',
  'Beluchten: er komt lucht bij het water.',
  'Filtreren (filter 1 en 2).',
  'Opslaan in de reinwaterkelder.',
  'Naar de huishoudens pompen.'
], na: 'Grondwater is door de bodem al voor een groot deel gefilterd. Daarom zijn er weinig stappen nodig.', lab: UITLEG});

/* ---------- drinkwater uit oppervlaktewater ---------- */
dia('opperwater', 'Drinkwater uit oppervlaktewater', {stap: true, punten: [
  'Water uit het spaarbekken.',
  'Zeven.',
  'Hulpstoffen toevoegen en roeren.',
  'Slib laten bezinken.',
  'Desinfecteren met ozon, chloor of uv.',
  'Filtreren.',
  'Actiefkoolfilter.',
  'Drinkwater.'
], lab: UITLEG});
vraag('opperwater', 'Vergelijk', 'Waarom zijn er meer stappen nodig om drinkwater te maken van oppervlaktewater dan van grondwater?', 'Oppervlaktewater is niet door de bodem gefilterd. Er zitten meer vuil, slib en ziekteverwekkers in. Daarom zijn er extra stappen nodig, zoals bezinken en desinfecteren.');

/* ---------- ontharden ---------- */
dia('ontharden', 'Hard water', {stap: true, punten: [
  'Hard water bevat veel <b>Ca²⁺</b>- en <b>Mg²⁺</b>-ionen.',
  'Je krijgt kalkaanslag, bijvoorbeeld in een waterkoker.',
  'Ontharden betekent: Ca²⁺ en Mg²⁺ uit het water halen.'
]});
dia('ontharden', 'Vier manieren om te ontharden', {tabel: {kop: ['Manier', 'Hoe werkt het?'], rijen: [
  ['Vooraf verhitten', 'Je kookt het water. Er ontstaat kalkaanslag, maar het water wordt zachter.'],
  ['Ontharder toevoegen', 'Een negatief ion vormt met Ca²⁺ een slecht oplosbaar zout. Die neerslag filtreer je af.'],
  ['Ionenwisselaar', 'Ca²⁺-ionen worden omgewisseld tegen Na⁺-ionen.'],
  ['Groene zeep', 'Ca²⁺ vormt met de zeep-ionen kalkzeep (een neerslag). Weinig gebruikt: kalkzeep is vettig.']
]}});
vraag('ontharden', 'Waarom natrium?', 'Een ionenwisselaar wisselt Ca²⁺ om tegen Na⁺. Waarom geeft dat geen kalkaanslag meer?', 'Natriumzouten lossen altijd goed op. Er ontstaat dus geen vaste stof als het water warm wordt of verdampt.');

/* ---------- MAC-waarde ---------- */
dia('mac', 'De MAC-waarde', {regel: 'MAC = maximaal aanvaardbare concentratie: zoveel mag er hoogstens van een stof in drinkwater zitten.',
  tabel: {kop: ['Stof in drinkwater', 'MAC-waarde'], rijen: [
    ['natrium-ionen', '150 mg per liter'],
    ['bestrijdingsmiddelen', '0,0001 mg per liter']
  ]}, na: 'Hoe giftiger een stof, hoe lager de MAC-waarde.'});
vraag('mac', 'Leg uit', 'Waarom is de MAC-waarde van lood veel lager dan die van natrium?', 'Lood is al in kleine hoeveelheden giftig. Natrium is in deze hoeveelheden niet schadelijk. Hoe giftiger een stof, hoe lager de toegestane concentratie.');

/* ---------- een zout herkennen ---------- */
dia('herkennen', 'Een zout herkennen', {stap: true, punten: [
  'Onderzoek de <b>oplosbaarheid</b> in water.',
  'Kijk naar de <b>kleur</b> van de oplossing: Cu²⁺ blauw, Fe²⁺ lichtgroen, Fe³⁺ bruingeel.',
  'Doe een <b>neerslagreactie</b> met een bekende oplossing.',
  'Doe eventueel een <b>vlamkleuring</b>.'
], lab: OEFEN});
vraag('herkennen', 'Wie ben ik?', 'Een wit zout lost goed op. De oplossing is kleurloos. Met zilvernitraatoplossing ontstaat een witte neerslag. In de vlam kleurt het zout geel. Welk zout is het?', 'Natriumchloride. Geel in de vlam: Na⁺. Witte neerslag met Ag⁺: zilverchloride, dus Cl⁻.');

/* ---------- vlamkleuren ---------- */
dia('vlam', 'Vlamkleuren', {punten: [
  'Doop een schoon magnesiastaafje in het zout.',
  'Houd het in de kleurloze vlam van een brander.',
  'Kijk welke kleur de vlam krijgt en zoek die op in Binas.'
], tabel: {kop: ['Ion', 'Vlamkleur'], rijen: [
  ['Na⁺', 'geel'], ['K⁺', 'violet (paarsblauw)'], ['Li⁺', 'rood'], ['Sr²⁺', 'rood'],
  ['Ca²⁺', 'oranjerood'], ['Ba²⁺', 'geelgroen'], ['Cu²⁺', 'groen']
]}});
live('vlam', 'Houd het in de vlam', 'Kies onder Vlamkleur een zout en klik op In de vlam. Laat de klas eerst de kleur voorspellen met de tabel.', 'vrij');
vraag('vlam', 'Allebei rood', 'Lithiumchloride en strontiumnitraat kleuren de vlam allebei rood. Hoe kun je ze toch uit elkaar houden?', 'Doe een neerslagreactie met zilvernitraatoplossing. Lithiumchloride geeft een witte neerslag (zilverchloride). Strontiumnitraat geeft geen neerslag.');

PRESENTATIELAB.add({
  id: 'zouten', vak: 'scheikunde', titel: 'Zouten', jaren: [4],
  omschrijving: 'Oplosbaarheid, oplos- en indampvergelijkingen, neerslagreacties en tribune-ionen, een zout maken en ionen verwijderen, drinkwater en ontharden, een zout herkennen en vlamkleuren. Met het lab Zouten live op het bord.',
  toets: 'zouten',
  leerdoelen: [
    {id:'eig',t:'Je kunt de belangrijkste eigenschappen van zouten noemen.',lab:UITLEG},
    {id:'tabel',t:'Je kunt een oplosbaarheidstabel begrijpen en aflezen.',lab:UITLEG},
    {id:'regel',t:'Je kunt benoemen bij welke ionen een zout altijd goed oplosbaar is.',lab:UITLEG},
    {id:'oplverg',t:'Je kunt een oplosvergelijking en een indampvergelijking opstellen.',lab:OEFEN},
    {id:'samen',t:'Je kunt beschrijven wat er gebeurt als je twee zoutoplossingen bij elkaar voegt.',lab:OEFEN},
    {id:'neerverg',t:'Je kunt een neerslagvergelijking opstellen als twee zoutoplossingen samen een slecht oplosbaar zout vormen.',lab:OEFEN},
    {id:'tribune',t:'Je kunt de tribune-ionen aangeven bij een neerslagvergelijking.',lab:OEFEN},
    {id:'maken',t:'Je kunt benoemen welke twee zoutoplossingen je kunt kiezen om een slecht oplosbaar zout te bereiden.',lab:OEFEN},
    {id:'afscheiden',t:'Je kunt beschrijven hoe je een slecht oplosbaar zout uit een mengsel kunt halen.',lab:OEFEN},
    {id:'blok',t:'Je kunt de processen uitleggen die in een blokschema staan.',lab:UITLEG},
    {id:'zwaar',t:'Je kunt een aantal ionen van zware metalen noemen.',lab:OEFEN},
    {id:'verwijder',t:'Je kunt een geschikte oplossing kiezen om één specifieke ionsoort uit een oplossing te verwijderen.',lab:OEFEN},
    {id:'grondwater',t:'Je kunt het proces voor productie en distributie van drinkwater uit grondwater beschrijven.',lab:UITLEG},
    {id:'opperwater',t:'Je kunt het proces voor productie en distributie van drinkwater uit oppervlaktewater beschrijven.',lab:UITLEG},
    {id:'ontharden',t:'Je kunt vier manieren beschrijven om water te ontharden.',lab:UITLEG},
    {id:'mac',t:'Je kunt uitleggen waarom de toegestane concentratie in drinkwater per stof verschilt.',lab:UITLEG},
    {id:'herkennen',t:'Je kunt een zout herkennen door onderzoek te doen naar het verschil in stofeigenschappen.',lab:OEFEN},
    {id:'vlam',t:'Je kunt van een aantal ionen opzoeken wat de bijbehorende vlamkleuring is.',lab:OEFEN}
  ],
  dias: dias
});
})();
