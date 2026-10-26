/* Presentatie Voeding en vertering (biologie).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/voeding-en-vertering.vragen.js).
   Het Spijsverteringslab draait live op een paar dia's. Uitleg over de opbouw: LEESMIJ.txt. */
(function () {
var LABPAD = '../biologie/spijsvertering/spijsverteringslab.html';
var LAB = [LABPAD, 'Oefen in het Spijsverteringslab'];
/* Het Spijsverteringslab heeft geen kale weergave: dit verbergt de kop, de knoppen onderaan en de bronregel op de dia. */
var KAAL = 'header,nav.pnav,footer,.wrap>a,.subnav';
var KG = 'kgh', GT = 'gh';

function fig(w, h, svg, alt, breed) { return { viewBox: '0 0 ' + w + ' ' + h, svg: svg, alt: alt, breed: !!breed }; }
function t(x, y, s, anker, cls) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'start') + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + s + '</text>'; }
function wijs(x1, y1, x2, y2) { return '<line class="lijn" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/><circle cx="' + x2 + '" cy="' + y2 + '" r="4" style="fill:var(--ol-ink)"/>'; }

/* ---------- tekeningen ---------- */
var F = {};
F.kies = fig(560, 420,
  '<rect x="40" y="226" width="300" height="180" rx="6" style="fill:#ece5d4;stroke:var(--ol-ink);stroke-width:2"/>' +
  '<path d="M95 150 C85 90 100 45 125 40 C145 36 155 55 175 55 C195 55 205 36 225 40 C250 45 265 90 255 150 L250 210 C245 280 235 360 220 380 C210 392 200 380 197 360 L185 250 L165 250 L153 360 C150 380 140 392 130 380 C115 360 105 280 100 210 Z" style="fill:#f1e3bd;stroke:var(--ol-ink);stroke-width:2.5"/>' +
  '<path d="M95 165 C85 90 100 45 125 40 C145 36 155 55 175 55 C195 55 205 36 225 40 C250 45 265 90 255 165 L241 165 C249 98 237 60 223 56 C207 52 197 70 175 70 C153 70 143 52 127 56 C113 60 101 98 109 165 Z" style="fill:#fdfcf7;stroke:var(--ol-ink);stroke-width:2.5"/>' +
  '<path d="M145 95 C155 85 195 85 205 95 L210 200 L200 330 C197 345 191 345 190 330 L183 240 L167 240 L160 330 C159 345 153 345 150 330 L140 200 Z" style="fill:#e7a1a1;stroke:var(--ol-ink);stroke-width:2"/>' +
  '<path d="M40 182 C70 164 88 164 99 172 L104 240 L40 240 Z M340 182 C310 164 292 164 251 172 L246 240 L340 240 Z" style="fill:#f2b8be;stroke:var(--ol-ink);stroke-width:2"/>' +
  wijs(360, 70, 244, 110) + t(368, 77, 'glazuur') +
  wijs(360, 130, 228, 150) + t(368, 137, 'tandbeen') +
  wijs(360, 190, 196, 170) + t(368, 197, 'tandholte') + t(368, 222, 'met zenuw en bloedvaten', 'start', 'klein') +
  wijs(360, 262, 300, 200) + t(368, 269, 'tandvlees') +
  wijs(360, 330, 300, 330) + t(368, 337, 'kaakbeen') +
  '<path class="teken" d="M28 40 H18 V165 H28 M28 175 H18 V385 H28"/>' + t(10, 108, 'kroon', 'end') + t(10, 285, 'wortel', 'end'),
  'Doorsnede van een kies. De kroon steekt boven het tandvlees uit en heeft een buitenlaag van glazuur. Daaronder zit tandbeen. In het midden zit de tandholte met zenuw en bloedvaten. De wortels zitten in het kaakbeen.');
F.kies.viewBox = '-80 20 720 400';
F.kies.groot = true;

F.peristaltiek = fig(560, 240,
  '<path class="dik" style="stroke:var(--ol-ink)" d="M20 50 H110 C130 50 130 78 150 78 C170 78 170 50 190 50 C230 50 240 28 280 28 C320 28 330 50 370 50 H540"/>' +
  '<path class="dik" style="stroke:var(--ol-ink)" d="M20 150 H110 C130 150 130 122 150 122 C170 122 170 150 190 150 C230 150 240 172 280 172 C320 172 330 150 370 150 H540"/>' +
  '<circle cx="280" cy="100" r="40" style="fill:#e6c34a;stroke:var(--ol-ink);stroke-width:2"/>' + t(280, 108, 'hap', 'middle', 'klein') +
  wijs(150, 20, 150, 78) + t(160, 20, 'kringspieren knijpen samen', 'start', 'klein') +
  '<path class="teken" d="M220 210 H360 M345 200 L360 210 L345 220"/>' + t(380, 217, 'zo gaat de hap', 'start', 'klein'),
  'De slokdarm als buis. Achter de hap knijpen de kringspieren de buis dicht. Zo wordt de hap naar rechts geduwd.');
F.vlok = fig(620, 380,
  '<path d="M20 270 H150 V120 A60 60 0 0 1 270 120 V270 H540 V330 H20 Z" style="fill:#f6dccd;stroke:var(--ol-ink);stroke-width:2.5"/>' +
  '<path d="M60 300 H185 V130 A25 25 0 0 1 235 130 V300 H500" style="fill:none;stroke:#b3261e;stroke-width:6"/>' +
  '<path d="M110 290 L126 300 L110 310 M440 290 L456 300 L440 310" style="fill:none;stroke:#b3261e;stroke-width:4"/>' +
  [[110, 190], [100, 130], [310, 150], [320, 230], [330, 70], [380, 110]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" style="fill:var(--vak)"/>'; }).join('') +
  t(20, 40, 'darmholte met verteerd voedsel', 'start', 'klein') +
  wijs(380, 170, 235, 170) + t(388, 176, 'haarvat in de darmvlok', 'start', 'klein') +
  t(40, 364, 'bloed erin', 'start', 'klein') + t(540, 364, 'bloed eruit, met voedingsstoffen', 'end', 'klein'),
  'Een darmvlok steekt uit de darmwand in de darmholte. Kleine voedingsstoffen, de stipjes, gaan de vlok in. In de vlok loopt een haarvat. Het bloed neemt de voedingsstoffen mee.');
F.buizen = fig(460, 360,
  '<path d="M90 120 V250 A40 40 0 0 0 170 250 V120 Z" style="fill:#262347"/>' +
  '<path d="M290 120 V250 A40 40 0 0 0 370 250 V120 Z" style="fill:#c9a25a"/>' +
  '<path d="M90 30 V250 A40 40 0 0 0 170 250 V30 M290 30 V250 A40 40 0 0 0 370 250 V30" style="fill:none;stroke:var(--ol-ink);stroke-width:3"/>' +
  t(130, 22, 'A', 'middle') + t(330, 22, 'B', 'middle') +
  t(130, 325, 'zonder speeksel', 'middle', 'klein') + t(130, 350, 'blauwzwart', 'middle') +
  t(330, 325, 'met speeksel', 'middle', 'klein') + t(330, 350, 'veel lichter', 'middle'),
  'Twee reageerbuizen met brood en jodium. Buis A zonder speeksel kleurt blauwzwart. Buis B met speeksel blijft veel lichter.');
F.plaat = (function () {
  var s = '<image href="../biologie/spijsvertering/spijsvertering-plaat.jpg" x="0" y="0" width="1410" height="2000"/>';
  /* [nummer, punt x, punt y, kant] */
  [[1, 700, 315, 'R'], [2, 735, 780, 'R'], [3, 880, 1100, 'R'], [4, 520, 1110, 'L'], [5, 880, 1235, 'R'], [6, 470, 1520, 'L'], [7, 760, 1560, 'R'], [8, 715, 1850, 'R']].forEach(function (n) {
    var cx = n[3] === 'R' ? 1150 : 310;
    s += '<line x1="' + (n[3] === 'R' ? cx - 62 : cx + 62) + '" y1="' + n[2] + '" x2="' + n[1] + '" y2="' + n[2] + '" style="stroke:var(--ol-ink);stroke-width:6"/><circle cx="' + n[1] + '" cy="' + n[2] + '" r="12" style="fill:var(--ol-ink)"/>' +
      '<circle cx="' + cx + '" cy="' + n[2] + '" r="62" style="fill:#fff;stroke:var(--ol-ink);stroke-width:6"/><text x="' + cx + '" y="' + (n[2] + 30) + '" text-anchor="middle" style="font-size:88px">' + n[0] + '</text>';
  });
  return { viewBox: '230 150 990 1810', svg: s, alt: 'Tekening van het verteringsstelsel met de nummers 1 tot en met 8 bij verschillende organen.' };
})();

PRESENTATIELAB.add({
  id: 'voeding-en-vertering', vak: 'biologie', titel: 'Voeding en vertering', jaren: [2],
  omschrijving: 'Voedingsstoffen, energie, gezond eten, voedsel bewaren, het gebit en het verteringsstelsel. Met het Spijsverteringslab live op het bord.',
  niveaus: [['b', 'vmbo basis'], ['k', 'vmbo kader'], ['g', 'vmbo GT/TL'], ['h', 'havo']],
  toets: 'voeding-en-vertering',
  leerdoelen: [
    { id: 'vstof',     t: 'Je kunt de voedingsstoffen noemen en vertellen waarvoor je ze nodig hebt.' },
    { id: 'energie',   t: 'Je kunt uitleggen en uitrekenen hoeveel energie er in voedsel zit.' },
    { id: 'gezond',    t: 'Je kunt uitleggen wat gezond en duurzaam eten is (Schijf van Vijf, Nutri-Score).' },
    { id: 'bewaren',   t: 'Je kunt uitleggen hoe je voedsel bewaart en bederf voorkomt.' },
    { id: 'gebit',     t: 'Je kunt de soorten tanden en de delen van een kies noemen, en uitleggen hoe gaatjes ontstaan.' },
    { id: 'stelsel',   t: 'Je kunt de organen van het verteringsstelsel en hun taken noemen.', lab: LAB },
    { id: 'vertering', t: 'Je kunt uitleggen hoe voedsel verteerd en in het bloed opgenomen wordt.', lab: LAB },
    { id: 'dieren',    t: 'Je kunt uitleggen hoe het gebit en de darmen van een dier passen bij zijn voedsel.' }
  ],
  dias: [

    /* ---------- 1. voedingsstoffen ---------- */
    { ld: 'vstof', titel: 'Voedingsmiddelen en voedingsstoffen', stap: true,
      punten: ['Een <b>voedingsmiddel</b> is wat je eet of drinkt: brood, melk, een appel.', 'In voedingsmiddelen zitten <b>voedingsstoffen</b>.', 'De voedingsstoffen zijn: eiwitten, koolhydraten, vetten, vitamines, mineralen, water en vezels.'],
      na: '<b>Voorbeeld:</b> melk is een voedingsmiddel. Het eiwit in melk is een voedingsstof.' },
    { ld: 'vstof', titel: 'Waarvoor heb je ze nodig?', stap: true,
      tekst: 'Je lichaam gebruikt voedingsstoffen als <b>bouwstof</b> (groeien en herstellen), als <b>brandstof</b> (energie) of als <b>beschermende stof</b> (je lichaam goed laten werken).',
      tabel: { kop: ['voedingsstof', 'nodig als', 'zit veel in'], rijen: [
        ['eiwitten', 'bouwstof', 'vlees, vis, ei, zuivel, peulvruchten'],
        ['koolhydraten', 'brandstof', 'brood, aardappelen, pasta, rijst'],
        ['vetten', 'brandstof en reservestof', 'boter, olie, kaas, noten'],
        ['vitamines', 'beschermende stof', 'groente, fruit'],
        ['mineralen', 'bouwstof en beschermende stof', 'melk en kaas (calcium), vlees (ijzer)'],
        ['vezels', 'goede werking van de darmen', 'groente, fruit, volkorenbrood'],
        ['water', 'oplossen en vervoeren van stoffen', 'drinken, groente, fruit']] } },
    { ld: 'vstof', titel: 'Wie heeft wat nodig?', stap: true,
      punten: ['Iedereen heeft bouwstoffen nodig om het lichaam te herstellen. Wie nog groeit, heeft er extra veel nodig.', 'Wie veel beweegt, heeft meer brandstof nodig.', 'Teveel brandstof slaat je lichaam op als vet: dat is je reserve.'] },
    { ld: 'vstof', titel: 'Welke voedingsstof?',
      vraag: ['Je wilt sterkere spieren. Welke voedingsstof heb je daar vooral voor nodig?', 'Eiwitten. Dat zijn bouwstoffen. Ze zitten veel in vlees, vis, ei, zuivel en peulvruchten.'] },
    { ld: 'vstof', titel: 'Voedingsmiddel of voedingsstof?',
      vraag: ['Zijn kaas, vet, brood en calcium voedingsmiddelen of voedingsstoffen?', 'Kaas en brood zijn voedingsmiddelen. Vet en calcium zijn voedingsstoffen.'] },
    { ld: 'vstof', lv: KG, titel: 'Sterke botten',
      vraag: ['Welk mineraal heb je nodig voor sterke botten en tanden? En waar zit het veel in?', 'Calcium. Het zit veel in melk, kaas en yoghurt.'] },

    /* ---------- 2. energie ---------- */
    { ld: 'energie', titel: 'Energie uit voedsel', stap: true,
      punten: ['Je lichaam heeft altijd energie nodig: om te bewegen, te groeien en warm te blijven. Ook als je slaapt.', 'Die energie komt uit de brandstoffen: vooral koolhydraten en vetten.', 'Op een etiket staat de energie in <b>kilojoule (kJ)</b> en in <b>kilocalorie (kcal)</b>.'],
      na: '<b>1 kcal = 4,2 kJ</b>' },
    { ld: 'energie', titel: 'Rekenen met een etiket', stap: true,
      tekst: 'Op een bakje kwark staat: <b>per 100 gram 300 kJ</b>. Het bakje weegt 150 gram. Hoeveel energie zit erin?',
      som: [['150 : 100 = 1,5', '', 'Het bakje is anderhalf keer 100 gram.'], ['1,5 × 300 = 450 kJ', '', 'Dus ook anderhalf keer zoveel energie.']] },
    { ld: 'energie', titel: 'Van kcal naar kJ', stap: true,
      som: [['1 kcal = 4,2 kJ', '', ''], ['200 kcal = 200 × 4,2', '', ''], ['= 840 kJ', '', '']],
      na: 'Andersom deel je door 4,2.' },
    { ld: 'energie', titel: 'Energie erin, energie eruit', stap: true,
      punten: ['Eet je net zoveel energie als je verbruikt? Dan blijf je even zwaar.', 'Eet je langere tijd meer dan je verbruikt? Dan slaat je lichaam het over als vet op. Je wordt zwaarder.', 'Eet je minder dan je verbruikt? Dan gebruikt je lichaam de reserve. Je valt af.'] },
    { ld: 'energie', lv: KG, titel: 'Overgewicht',
      punten: ['Ernstig overgewicht heet <b>obesitas</b>.', 'Het geeft meer kans op hart- en vaatziekten en op suikerziekte (diabetes).', 'Meer bewegen en minder snacken en frisdrank helpen.'] },
    { ld: 'energie', lv: GT, titel: 'Vet: de meeste energie per gram',
      tabel: { kop: ['voedingsstof', 'energie per gram'], rijen: [['vetten', 'ongeveer 37 kJ'], ['koolhydraten', 'ongeveer 17 kJ'], ['eiwitten', 'ongeveer 17 kJ']] },
      na: 'Vet levert per gram ongeveer twee keer zoveel energie als koolhydraten of eiwitten.' },
    { ld: 'energie', titel: 'Reken uit',
      vraag: ['Een reep levert 250 kcal. Hoeveel kJ is dat?', '250 × 4,2 = 1050 kJ.'] },
    { ld: 'energie', lv: KG, titel: 'Reken uit',
      vraag: ['Een banaan levert 100 kcal. Bij wandelen verbruik je ongeveer 5 kcal per minuut. Hoe lang moet je wandelen om die energie te verbruiken?', '100 : 5 = 20 minuten.'] },

    /* ---------- 3. gezond en duurzaam ---------- */
    { ld: 'gezond', titel: 'De Schijf van Vijf', stap: true,
      tekst: 'De Schijf van Vijf van het Voedingscentrum laat zien wat gezond eten is. Hij heeft vijf vakken:',
      punten: ['groente en fruit', 'smeer- en bereidingsvetten', 'vis, peulvruchten, vlees, ei, noten en zuivel', 'brood, graanproducten en aardappelen', 'dranken: vooral water, thee en koffie'],
      na: 'Eet gevarieerd: elke dag iets uit elk vak. Snoep, chips en frisdrank staan er niet in. Die neem je af en toe.' },
    { ld: 'gezond', titel: 'Wat haal je uit welk vak?', stap: true,
      tabel: { kop: ['vak', 'vooral'], rijen: [
        ['groente en fruit', 'vitamines, mineralen en vezels'],
        ['brood, graanproducten en aardappelen', 'koolhydraten en vezels (volkoren)'],
        ['vis, peulvruchten, vlees, ei, noten en zuivel', 'eiwitten, mineralen (calcium, ijzer)'],
        ['smeer- en bereidingsvetten', 'vetten en vitamines'],
        ['dranken', 'water']] } },
    { ld: 'gezond', titel: 'De Nutri-Score', stap: true,
      punten: ['Op veel verpakkingen staat een letter: van <b>A</b> (groen) tot <b>E</b> (rood).', 'A is de gezondste keuze binnen dezelfde soort producten. Je vergelijkt dus ontbijtgranen met ontbijtgranen.', 'Pluspunten: veel vezels, eiwit, groente, fruit of peulvruchten.', 'Minpunten: veel suiker, zout, verzadigd vet of energie.'] },
    { ld: 'gezond', titel: 'Duurzaam eten', stap: true,
      tekst: 'Duurzaam eten is beter voor het milieu. Zo doe je dat:',
      punten: ['Eet meer plantaardig en minder vlees.', 'Kies groente en fruit van het seizoen en uit de buurt.', 'Gooi geen eten weg.'],
      na: 'Meer plantaardig eten is vaak ook gezonder.' },
    { ld: 'gezond', titel: 'Welke kies je?',
      vraag: ['Cornflakes hebben Nutri-Score C, muesli zonder suiker heeft A. Wat betekent dat?', 'Muesli is de gezondere keuze van deze twee ontbijtgranen. De letter vergelijkt alleen producten van dezelfde soort.'] },
    { ld: 'gezond', titel: 'Wat mist er?',
      vraag: ['Jesse eet een boterham met boter en kaas en drinkt een glas water. Uit welk vak van de Schijf van Vijf mist er iets?', 'Groente en fruit. Brood, boter, kaas en water zitten in de andere vier vakken.'] },

    /* ---------- 4. bewaren ---------- */
    { ld: 'bewaren', titel: 'Waarom bederft voedsel?', stap: true,
      punten: ['Voedsel bederft vooral door <b>bacteriën en schimmels</b>.', 'Ze groeien goed bij voedsel, vocht (water) en een warme temperatuur.', 'Haal één van die dingen weg, en ze groeien niet of veel langzamer.'] },
    { ld: 'bewaren', titel: 'Zo bewaar je voedsel', stap: true,
      tabel: { kop: ['manier', 'waarom het werkt'], rijen: [
        ['koelen in de koelkast', 'bij kou groeien bacteriën langzaam'],
        ['invriezen', 'nog kouder: bacteriën groeien bijna niet'],
        ['drogen', 'zonder water groeien ze niet'],
        ['inmaken met suiker of zout', 'bacteriën kunnen het water dan niet gebruiken'],
        ['luchtdicht verpakken', 'er kunnen geen nieuwe bacteriën bij'],
        ['verhitten', 'hitte doodt bacteriën']] } },
    { ld: 'bewaren', lv: KG, titel: 'THT of TGT?', stap: true,
      punten: ['<b>THT</b>, ten minste houdbaar tot: na die datum is het vaak nog goed. Kijk, ruik en proef eerst.', '<b>TGT</b>, te gebruiken tot: na die datum niet meer eten. Dat staat op bederfelijke producten, zoals vlees en vis.', 'De datum klopt alleen als je het bewaart zoals op de verpakking staat, bijvoorbeeld gekoeld.'] },
    { ld: 'bewaren', titel: 'Waarom?',
      vraag: ['Waarom bederft melk buiten de koelkast sneller?', 'Bij een hogere temperatuur groeien bacteriën sneller.'] },
    { ld: 'bewaren', titel: 'Waarom?',
      vraag: ['Gedroogde abrikozen blijven heel lang goed. Hoe komt dat?', 'Er zit bijna geen water meer in. Zonder water kunnen bacteriën en schimmels niet groeien.'] },

    /* ---------- 5. gebit ---------- */
    { ld: 'gebit', titel: 'Tanden en kiezen', stap: true,
      punten: ['<b>Snijtanden</b>: voedsel afbijten.', '<b>Hoektanden</b>: voedsel vasthouden en scheuren.', '<b>Kiezen</b>: voedsel fijnmalen.', 'Een melkgebit heeft 20 tanden en kiezen. Een blijvend gebit heeft er 32, met de verstandskiezen.'] },
    { ld: 'gebit', titel: 'De bouw van een kies', stap: true,
      punten: ['<b>Glazuur</b>: de harde buitenlaag. Het is de hardste stof in je lichaam.', '<b>Tandbeen</b>: de laag onder het glazuur.', '<b>Tandholte</b>: met een zenuw en bloedvaten.', 'Het <b>tandvlees</b> zit om de hals van de kies. De wortels zitten in het kaakbeen.'],
      figuur: F.kies },
    { ld: 'gebit', titel: 'Hoe ontstaat een gaatje?', stap: true,
      punten: ['Op je tanden zit <b>tandplak</b>. Daarin leven bacteriën.', 'De bacteriën maken van suiker <b>zuren</b>.', 'Zuur tast het glazuur aan. Zo ontstaat een gaatje.'],
      na: 'Wat helpt: twee keer per dag poetsen, tandpasta met <b>fluoride</b> (dat maakt het glazuur harder), niet te vaak snoepen en naar de tandarts gaan.' },
    { ld: 'gebit', titel: 'Waarom?',
      vraag: ['Waarom kun je beter één keer per dag iets zoets eten dan vijf keer?', 'Elke keer dat je iets zoets eet, maken de bacteriën een tijdje zuur. Hoe vaker, hoe vaker het glazuur wordt aangetast.'] },
    { ld: 'gebit', lv: KG, titel: 'Een gezond gebit',
      vraag: ['Leg uit waarom een gezond gebit belangrijk is voor de vertering.', 'Met je tanden en kiezen maak je het voedsel klein. Kleine stukjes hebben samen een groter oppervlak. Daardoor kunnen de verteringssappen het voedsel beter verteren.'] },

    /* ---------- 6. verteringsstelsel ---------- */
    { ld: 'stelsel', titel: 'Het verteringsstelsel', stap: true,
      punten: ['Het voedsel gaat door het <b>verteringskanaal</b>: mond, slokdarm, maag, twaalfvingerige darm, dunne darm, dikke darm, endeldarm en anus.', 'Lever, galblaas en alvleesklier zijn <b>hulporganen</b>. Daar gaat geen voedsel doorheen.', 'Klik op een orgaan om in te zoomen. Of laat een hapje reizen.'],
      live: { src: LABPAD + '#vrij', kaal: KAAL, klik: '.subnav button:nth-child(1)', titel: 'Spijsverteringslab: het verteringsstelsel', h: 640, open: LABPAD + '#vrij', breed: true } },
    { ld: 'stelsel', titel: 'Wat doet elk orgaan?', stap: true,
      tabel: { kop: ['orgaan', 'taak'], rijen: [
        ['mond', 'kauwen, speeksel erbij'],
        ['slokdarm', 'vervoert de hap naar de maag'],
        ['maag', 'kneedt het voedsel, maagsap erbij'],
        ['twaalfvingerige darm', 'gal en alvleessap komen erbij'],
        ['dunne darm', 'vertering afmaken, voedingsstoffen gaan het bloed in'],
        ['dikke darm', 'water opnemen, de brij wordt dikker'],
        ['endeldarm', 'bewaart de ontlasting'],
        ['lever', 'maakt gal'], ['galblaas', 'bewaart gal'], ['alvleesklier', 'maakt alvleessap']] } },
    { ld: 'stelsel', lv: KG, titel: 'Slikken en peristaltiek', stap: true,
      punten: ['Bij het slikken sluit de <b>huig</b> je neusholte af.', 'Het <b>strotklepje</b> sluit je luchtpijp af.', 'In de wand van de slokdarm zitten kringspieren. Ze knijpen achter de hap samen en duwen hem verder. Dat heet <b>peristaltiek</b>.', 'Daarom komt je eten ook in je maag als je op je kop staat.'],
      figuur: F.peristaltiek },
    { ld: 'stelsel', titel: 'Benoem de organen',
      tekst: 'Welk orgaan hoort bij elk nummer?',
      vraag: ['Noem de organen 1 tot en met 8.', '1 speekselklier, 2 slokdarm, 3 maag, 4 lever, 5 alvleesklier, 6 dikke darm, 7 dunne darm, 8 endeldarm.'],
      na: '<span class="ol-muted">Tekening: Mariana Ruiz (Wikimedia Commons, publiek domein).</span>',
      figuur: F.plaat },
    { ld: 'stelsel', titel: 'Waar gebeurt het?',
      vraag: ['In welk deel wordt water uit de voedselbrij opgenomen?', 'In de dikke darm. Daardoor wordt de brij dikker.'] },
    { ld: 'stelsel', lv: KG, titel: 'Verslikken',
      vraag: ['Soms verslik je je. Wat is er dan misgegaan?', 'Het strotklepje sloot de luchtpijp niet op tijd af. Er kwam eten of drinken in je luchtpijp.'] },

    /* ---------- 7. vertering en opname ---------- */
    { ld: 'vertering', titel: 'Wat is vertering?', stap: true,
      regel: 'Vertering is voedsel afbreken tot stoffen die zo klein zijn dat ze in je bloed kunnen komen.',
      punten: ['<b>Mechanische vertering</b>: kleiner maken, door kauwen en kneden.', '<b>Chemische vertering</b>: afbreken met verteringssappen. Daarin zitten enzymen.', 'Vitamines, mineralen en water zijn al klein genoeg. Die worden niet verteerd.', 'Vezels kan je lichaam niet verteren.'] },
    { ld: 'vertering', titel: 'De reis van je eten',
      tekst: 'Volg de hap stap voor stap. Let op: wat is mechanisch en wat is chemisch?',
      live: { src: LABPAD + '#uitleg', kaal: KAAL + ',#p-uitleg>:not(#svsCard)', titel: 'Spijsverteringslab: de reis van je eten', h: 720, open: LABPAD + '#uitleg', breed: true } },
    { ld: 'vertering', titel: 'Verteringssappen', stap: true,
      tabel: { kop: ['sap', 'gemaakt door', 'wat het doet'], rijen: [
        ['speeksel', 'speekselklieren', 'begint de vertering van zetmeel'],
        ['maagsap', 'maag', 'begint de vertering van eiwitten'],
        ['gal', 'lever (bewaard in de galblaas)', 'verdeelt vet in kleine druppeltjes'],
        ['alvleessap', 'alvleesklier', 'verteert koolhydraten, eiwitten en vetten'],
        ['darmsap', 'dunne darm', 'maakt de vertering af']] },
      na: 'In maagsap zit zoutzuur. Dat doodt bacteriën.' },
    { ld: 'vertering', titel: 'Proef: speeksel en zetmeel', stap: true,
      punten: ['Jodium is geelbruin. Bij zetmeel wordt het <b>blauwzwart</b>. Zo kun je zetmeel aantonen.', 'Buis A: brood zonder speeksel. Buis B: brood met speeksel.', 'In buis B is het zetmeel afgebroken. Daarom wordt die buis veel lichter.', 'Daarom wordt brood zoet als je er lang op kauwt.'],
      figuur: F.buizen },
    { ld: 'vertering', lv: GT, titel: 'Enzymen: slot en sleutel',
      tekst: 'Kies een enzym en een voedingsstof. Past de stof in het enzym?',
      live: { src: LABPAD + '#vrij', kaal: KAAL, klik: '.subnav button:nth-child(2)', titel: 'Spijsverteringslab: enzymlab', h: 700, open: LABPAD + '#vrij', breed: true } },
    { ld: 'vertering', titel: 'Opname in het bloed', stap: true,
      punten: ['In de <b>dunne darm</b> gaan de voedingsstoffen het bloed in.', 'De binnenkant zit vol <b>darmvlokken</b>. Zo is het oppervlak heel groot.', 'In elke vlok lopen haarvaten. Het bloed neemt de voedingsstoffen mee door je lichaam.'],
      figuur: F.vlok },
    { ld: 'vertering', titel: 'Waar begint het?',
      vraag: ['Welke voedingsstof begint te verteren in de maag?', 'Eiwitten. Maagsap begint de vertering van eiwitten.'] },
    { ld: 'vertering', titel: 'Verteren of niet?',
      vraag: ['Moet glucose (druivensuiker) nog verteerd worden voordat het in je bloed komt?', 'Nee. Glucose is al klein genoeg. Het gaat zo het bloed in.'] },

    /* ---------- 8. dieren ---------- */
    { ld: 'dieren', lv: KG, titel: 'Gebit en voedsel', stap: true,
      tabel: { kop: ['soort', 'gebit', 'voorbeeld'], rijen: [
        ['vleeseter', 'grote, scherpe hoektanden en scherpe kiezen', 'kat, hond'],
        ['planteneter', 'brede kiezen met ribbels om te malen, geen of kleine hoektanden', 'konijn, koe, paard'],
        ['alleseter', 'scherpe en brede tanden en kiezen door elkaar', 'mens, varken']] } },
    { ld: 'dieren', lv: KG, titel: 'Darmen en voedsel', stap: true,
      punten: ['Plantaardig voedsel is moeilijk te verteren. Planteneters hebben daarom lange darmen.', 'Vlees is makkelijk te verteren. Vleeseters hebben korte darmen.', 'Een koe kauwt haar voedsel later nog een keer. Dat heet <b>herkauwen</b>.'] },
    { ld: 'dieren', lv: KG, titel: 'Waarom?',
      vraag: ['Een hond heeft veel kortere darmen dan een koe van hetzelfde gewicht. Hoe komt dat?', 'Een hond eet vooral vlees, en dat is makkelijk te verteren. Een koe eet planten. Die zijn moeilijk te verteren, dus daar zijn lange darmen voor nodig.'] }
  ]
});
})();
