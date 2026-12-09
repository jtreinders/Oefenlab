// ===== OPDRACHTEN VAN HET PRACTICUM =====
// Dit bestand bevat alle levels. Een level toevoegen = een blok kopiëren en aanpassen.
//
// Velden:
//   id          unieke korte code (wordt gebruikt om de voortgang te bewaren)
//   niveau      groep in het overzicht: Beginner, Basis, Gevorderd, Expert, Master, Eindopdracht
//   titel       naam van de opdracht
//   soort       'bouwen' (na volgens schema), 'ontwerpen' (volgens eisen), 'meten', 'echt' (met echte onderdelen)
//   doel        leerdoel ("Ik kan ...")
//   opdracht    opdrachttekst (mag eenvoudige HTML bevatten, bijvoorbeeld <b>vet</b>)
//   onderdelen  welke onderdelen in de gereedschapskist staan (draad komt er altijd bij)
//   meters      true = stroom- en spanningsmeters in de kist
//   omgeving    true = schuifjes voor licht en temperatuur tonen
//   presets     standaardwaarden voor nieuwe onderdelen, bijv. { lamp: { kind: 2 } }
//   schema      de doelschakeling (onderdelen met positie + welke aansluitingen verbonden zijn);
//               de app tekent hier zelf het schakelschema van en vergelijkt de schakeling van de leerling ermee
//   scenario    eisen: welke schakelaars (invoer) en lampjes (uitvoer), en per stap wat er moet branden
//   meten       welke lampjes gemeten moeten worden en welke grootheden (I, U, P, R)
//   hints       hulp die de leerling stap voor stap kan opvragen
//
// Aansluitingen in 'schema.nets': 'naam.nummer'. Batterij: 0 = min, 1 = plus. Lamp/schakelaar: 0 = links, 1 = rechts.
// Relais: 0 = +, 1 = −, 2 = NO, 3 = NC, 4 = COM.

const STANDAARD = { batterij: { E: 6, r: 0.5 }, voeding: { V: 6 }, lamp: { kind: 3 } };   // 6 V-batterij, lampje 6 V – 0,5 A

const LEVELS = [
  // ---------------- BEGINNER ----------------
  {
    id: 'b1', niveau: 'Beginner', titel: 'Beginner 1', soort: 'bouwen',
    doel: 'Ik kan een eenvoudige schakeling bouwen op basis van een schakelschema.',
    opdracht: 'Hieronder zie je een schakelschema met 3 verschillende onderdelen: een <b>lampje</b>, <b>snoeren</b> en een <b>spanningsbron</b> (batterij). Bouw deze schakeling na. Ken je de symbolen nog niet? Klik dan op <i>Voorbeeld</i>.',
    onderdelen: ['batterij', 'lamp'], voorbeeld: true,
    schema: { parts: [['B', 'batterij', 0, 80], ['L', 'lamp', 0, -100]], nets: [['B.1', 'L.1'], ['B.0', 'L.0']] },
    hints: [
      'Sleep een batterij en een gloeilamp uit de kist links naar het werkblad.',
      'Sleep een draad naar het werkblad en zet de uiteinden op de aansluitingen. Een zwart gestreept rondje betekent: verbonden. Rood betekent: los.',
      'Je hebt twee draden nodig: één van de plus van de batterij naar het lampje, en één van het lampje terug naar de min.',
    ],
  },
  {
    id: 'b2', niveau: 'Beginner', titel: 'Beginner 2', soort: 'bouwen',
    doel: 'Ik kan een eenvoudige schakeling bouwen op basis van een schakelschema.',
    opdracht: 'Bouw deze schakeling. De drie lampjes staan achter elkaar: dit heet een <b>serieschakeling</b>.',
    onderdelen: ['batterij', 'lamp'],
    schema: { parts: [['B', 'batterij', 0, -120], ['L1', 'lamp', -150, 80], ['L2', 'lamp', 0, 80], ['L3', 'lamp', 150, 80]],
      nets: [['B.1', 'L3.1'], ['L3.0', 'L2.1'], ['L2.0', 'L1.1'], ['L1.0', 'B.0']] },
    hints: [
      'Je hebt 1 batterij en 3 gloeilampjes nodig.',
      'Bij een serieschakeling is er maar één weg voor de stroom: van de batterij door lampje 1, dan lampje 2, dan lampje 3 en terug.',
      'Verbind steeds de rechteraansluiting van het ene lampje met de linkeraansluiting van het volgende.',
    ],
  },
  {
    id: 'b3', niveau: 'Beginner', titel: 'Beginner 3', soort: 'bouwen',
    doel: 'Ik kan een eenvoudige schakeling bouwen op basis van een schakelschema.',
    opdracht: 'Bouw deze schakeling met een lampje, een schakelaar en een batterij. Zet daarna de schakelaar aan en uit: klik op het kastje.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    schema: { parts: [['L', 'lamp', 0, -100], ['S', 'schakelaar', -110, 90], ['B', 'batterij', 110, 90, 2]],
      nets: [['L.0', 'S.0'], ['S.1', 'B.1'], ['B.0', 'L.1']] },
    hints: [
      'De schakelaar staat in serie met het lampje: de stroom gaat door de schakelaar heen.',
      'Volgorde in de kring: plus van de batterij → schakelaar → lampje → min van de batterij.',
      'Klik op de schakelaar om hem dicht te doen. Brandt het lampje? Dan is de kring gesloten.',
    ],
  },
  {
    id: 'b4', niveau: 'Beginner', titel: 'Beginner 4', soort: 'bouwen',
    doel: 'Ik kan een eenvoudige schakeling bouwen op basis van een schakelschema.',
    opdracht: 'Bouw deze schakeling. De lampjes staan naast elkaar: dit heet een <b>parallelschakeling</b>.',
    onderdelen: ['batterij', 'lamp'],
    schema: { parts: [['B', 'batterij', 0, -170], ['L1', 'lamp', 0, -40], ['L2', 'lamp', 0, 70], ['L3', 'lamp', 0, 180]],
      nets: [['B.0', 'L1.0', 'L2.0', 'L3.0'], ['B.1', 'L1.1', 'L2.1', 'L3.1']] },
    hints: [
      'Bij een parallelschakeling heeft elk lampje een eigen weg naar de batterij.',
      'Alle linkeraansluitingen van de lampjes horen aan de min van de batterij, alle rechteraansluitingen aan de plus.',
      'Je mag meerdere draden op dezelfde aansluiting zetten. Een hoekpunt van twee draden mag ook gewoon los op het werkblad liggen.',
    ],
  },
  {
    id: 'b5', niveau: 'Beginner', titel: 'Beginner 5 · Geleider of isolator?', soort: 'onderzoeken',
    doel: 'Ik kan met een stroomkring onderzoeken of een voorwerp een geleider of een isolator is.',
    opdracht: 'Bouw een stroomkring met een batterij en een lampje. Laat één draad open en zet een <b>voorwerp</b> in het gat. Brandt het lampje <b>fel</b>, <b>zwak</b> of <b>niet</b>? Test zo alle voorwerpen. Kies daarna bij elk voorwerp wat het is.',
    onderdelen: ['batterij', 'lamp', 'v_munt', 'v_paperclip', 'v_folie', 'v_stift', 'v_gum', 'v_liniaal'],
    sorteren: {
      keuzes: ['goede geleider', 'matige geleider', 'isolator'],
      voorwerpen: { v_munt: 'goede geleider', v_paperclip: 'goede geleider', v_folie: 'goede geleider', v_stift: 'matige geleider', v_gum: 'isolator', v_liniaal: 'isolator' },
    },
    hints: [
      'Bouw eerst de kring: plus van de batterij → lampje → voorwerp → min van de batterij. Het voorwerp zit dus in serie met het lampje.',
      'Een <b>geleider</b> laat de stroom goed door: het lampje brandt fel. Een <b>isolator</b> laat (bijna) geen stroom door: het lampje blijft uit.',
      'Brandt het lampje wel, maar zwak? Dan geleidt het voorwerp matig. Wissel steeds alleen het voorwerp: sleep het oude terug naar de kist en zet een nieuw voorwerp in het gat.',
    ],
  },
  // ---------------- BASIS ----------------
  {
    id: 'ba1', niveau: 'Basis', titel: 'Basisniveau 1', soort: 'bouwen',
    doel: 'Ik kan een schakeling bouwen op basis van een schakelschema (iets minder eenvoudig).',
    opdracht: 'Bouw deze schakeling na. Probeer daarna de schakelaar: welke lampjes reageren?',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    schema: { parts: [['B', 'batterij', 0, -170], ['L1', 'lamp', -90, -20], ['L2', 'lamp', 90, -20], ['L3', 'lamp', -90, 130], ['S', 'schakelaar', 90, 130]],
      nets: [['B.0', 'L1.0', 'L3.0'], ['L1.1', 'L2.0'], ['L2.1', 'B.1', 'S.1'], ['L3.1', 'S.0']] },
    hints: [
      'Er zijn twee takken naast elkaar (parallel) aan de batterij: een tak met 2 lampjes, en een tak met 1 lampje en een schakelaar.',
      'In de bovenste tak staan de 2 lampjes in serie. In de onderste tak staan het lampje en de schakelaar in serie.',
      'Bouw eerst één tak helemaal af en laat die branden. Voeg daarna de tweede tak toe.',
    ],
  },
  {
    id: 'ba2', niveau: 'Basis', titel: 'Basisniveau 2', soort: 'bouwen',
    doel: 'Ik kan een schakeling bouwen op basis van een schakelschema (iets minder eenvoudig).',
    opdracht: 'Bouw deze schakeling na. Let goed op waar de batterij zit.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    schema: { parts: [['S', 'schakelaar', 0, -170], ['L1', 'lamp', 190, -60], ['B', 'batterij', 0, 20], ['L2', 'lamp', -90, 170], ['L3', 'lamp', 90, 170]],
      nets: [['S.0', 'B.0', 'L2.0'], ['S.1', 'L1.0'], ['L1.1', 'B.1', 'L3.1'], ['L2.1', 'L3.0']] },
    hints: [
      'De batterij zit in het midden. Links en rechts van de batterij zitten twee punten waar alles samenkomt.',
      'Bovenlangs loopt een tak met de schakelaar en 1 lampje. Onderlangs een tak met 2 lampjes in serie.',
      'Beide takken lopen van de linkerkant van de batterij naar de rechterkant: ze staan parallel aan de batterij.',
    ],
  },
  {
    id: 'ba3', niveau: 'Basis', titel: 'Basisniveau 3', soort: 'bouwen',
    doel: 'Ik kan een schakeling bouwen op basis van een schakelschema (iets minder eenvoudig).',
    opdracht: 'Bouw deze schakeling na en probeer beide schakelaars uit.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    schema: { parts: [['B', 'batterij', 0, -180], ['L1', 'lamp', 200, -90], ['L2', 'lamp', -90, 30], ['S1', 'schakelaar', 90, 30], ['L3', 'lamp', -90, 170], ['S2', 'schakelaar', 90, 170]],
      nets: [['B.0', 'L2.0', 'L3.0'], ['B.1', 'L1.0'], ['L1.1', 'S1.1', 'S2.1'], ['L2.1', 'S1.0'], ['L3.1', 'S2.0']] },
    hints: [
      'Lampje 1 (rechts) staat in serie met de rest: alle stroom gaat erdoorheen.',
      'Daarna splitst de stroom in twee takken. Elke tak heeft een lampje en een schakelaar in serie.',
      'Zet eerst de batterij, het lampje rechts en één tak neer. Test of het werkt en bouw dan de tweede tak.',
    ],
  },
  {
    id: 'ba4', niveau: 'Basis', titel: 'Basisniveau 4', soort: 'bouwen',
    doel: 'Ik kan een schakeling bouwen op basis van een schakelschema (iets minder eenvoudig).',
    opdracht: 'Bouw deze schakeling na. Probeer alle schakelaars. Gaat elk lampje aan? Kun je verklaren waarom wel of niet?',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    schema: { parts: [['B', 'batterij', -150, -170], ['L1', 'lamp', -280, -30], ['S1', 'schakelaar', -170, 120], ['L2', 'lamp', -20, 120], ['L3', 'lamp', 230, -30], ['S2', 'schakelaar', 200, 120]],
      nets: [['B.0', 'L1.0'], ['L1.1', 'S1.0'], ['S1.1', 'L2.0'], ['L2.1', 'B.1', 'L3.0', 'S2.1'], ['L3.1', 'S2.0']] },
    hints: [
      'In het schema loopt er een draad recht naar beneden in het midden. Die verbindt de plus van de batterij direct met het punt onder het middelste lampje.',
      'Links is één lange serie: batterij → lampje → schakelaar → lampje → terug naar het midden.',
      'Rechts zitten een lampje en een schakelaar die met beide uiteinden aan hetzelfde punt hangen. Zal daar ooit stroom door lopen?',
    ],
  },
  {
    id: 'ba5', niveau: 'Basis', titel: 'Basisniveau 5', soort: 'ontwerpen',
    doel: 'Ik kan een simpele schakeling bouwen op basis van een tekst.',
    opdracht: 'Ontwerp een schakeling waarbij <b>2 lampjes</b> door <b>1 schakelaar</b> tegelijk aan en uit gedaan kunnen worden.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    scenario: {
      invoer: { A: 'schakelaar' }, uitvoer: { 1: 'lamp', 2: 'lamp' }, exact: { lamp: 2, schakelaar: 1 },
      stappen: [{ zet: { A: 0 }, verwacht: { 1: 0, 2: 0 } }, { zet: { A: 1 }, verwacht: { 1: 1, 2: 1 } }],
    },
    hints: [
      'Er zijn meerdere goede oplossingen: de lampjes mogen in serie of parallel staan.',
      'De schakelaar moet zo zitten dat alle stroom erdoorheen gaat, dus direct bij de batterij.',
      'Voorbeeld: plus → schakelaar → (twee lampjes) → min.',
    ],
  },
  // ---------------- GEVORDERD ----------------
  {
    id: 'g1', niveau: 'Gevorderd', titel: 'Gevorderd niveau 1', soort: 'ontwerpen',
    doel: 'Ik kan complexere schakelingen maken op basis van gegeven eisen.',
    opdracht: 'Ontwerp een schakeling waarbij <b>lampje 1 en 2</b> door <b>schakelaar A</b> tegelijk aan en uit gedaan kunnen worden. Met <b>schakelaar B</b> doe je <b>lampje 3</b> aan en uit. Lampje 3 moet onafhankelijk van lampje 1 en 2 kunnen branden.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    scenario: {
      invoer: { A: 'schakelaar', B: 'schakelaar' }, uitvoer: { 1: 'lamp', 2: 'lamp', 3: 'lamp' }, exact: { lamp: 3, schakelaar: 2 },
      stappen: [
        { zet: { A: 0, B: 0 }, verwacht: { 1: 0, 2: 0, 3: 0 } }, { zet: { A: 1, B: 0 }, verwacht: { 1: 1, 2: 1, 3: 0 } },
        { zet: { A: 0, B: 1 }, verwacht: { 1: 0, 2: 0, 3: 1 } }, { zet: { A: 1, B: 1 }, verwacht: { 1: 1, 2: 1, 3: 1 } },
      ],
    },
    hints: [
      '"Onafhankelijk" betekent: elk deel heeft een eigen tak aan de batterij. Denk aan een parallelschakeling.',
      'Tak 1: schakelaar A met lampje 1 en 2. Tak 2: schakelaar B met lampje 3.',
      'Test alle vier de combinaties van A en B, voordat je op Controleer klikt.',
    ],
  },
  {
    id: 'g2', niveau: 'Gevorderd', titel: 'Gevorderd niveau 2', soort: 'ontwerpen',
    doel: 'Ik kan complexere schakelingen maken op basis van gegeven eisen.',
    opdracht: 'Ontwerp een schakeling waarbij <b>lampje 1 en 2</b> alleen aan kunnen als <b>lampje 3</b> al aan staat. Is lamp 3 uit, dan zijn lamp 1 en 2 ook uit. Lamp 3 schakel je met <b>schakelaar A</b>, lamp 1 en 2 met <b>schakelaar B</b>.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    scenario: {
      invoer: { A: 'schakelaar', B: 'schakelaar' }, uitvoer: { 1: 'lamp', 2: 'lamp', 3: 'lamp' }, exact: { lamp: 3, schakelaar: 2 },
      stappen: [
        { zet: { A: 0, B: 0 }, verwacht: { 1: 0, 2: 0, 3: 0 } }, { zet: { A: 1, B: 0 }, verwacht: { 1: 0, 2: 0, 3: 1 } },
        { zet: { A: 0, B: 1 }, verwacht: { 1: 0, 2: 0, 3: 0 } }, { zet: { A: 1, B: 1 }, verwacht: { 1: 1, 2: 1, 3: 1 } },
      ],
    },
    hints: [
      'Schakelaar A moet de stroom voor álle lampjes kunnen onderbreken. Waar zet je hem dan?',
      'Zet schakelaar A direct na de batterij. Daarna splitst de stroom: één tak naar lampje 3, één tak met schakelaar B naar lampje 1 en 2.',
      'Lampje 3 hangt dus achter A, maar niet achter B.',
    ],
  },
  {
    id: 'g3', niveau: 'Gevorderd', titel: 'Gevorderd niveau 3', soort: 'meten',
    doel: 'Ik kan metingen verrichten aan eenvoudige schakelingen.',
    opdracht: '<i>Voorkennis: uitleg over stroom en spanning en over stroommeters en spanningsmeters.</i><br>Bouw deze schakeling. Meet de <b>stroomsterkte door</b> het lampje en de <b>spanning over</b> het lampje. Vul je metingen in.',
    onderdelen: ['batterij', 'lamp'], meters: true,
    schema: { parts: [['B', 'batterij', 0, 80], ['L', 'lamp', 0, -100]], nets: [['B.1', 'L.1'], ['B.0', 'L.0']] },
    meten: { lampen: ['1'], velden: ['I', 'U'] },
    hints: [
      'Een stroommeter zet je in serie: haal één draad weg en zet de stroommeter in het gat.',
      'Een spanningsmeter zet je parallel: de twee draadjes van de meter komen op de twee aansluitingen van het lampje.',
      'Bij de analoge meter: gebruik busje 0 en een bereik. Kies een bereik dat groter is dan wat je verwacht, en lees de juiste schaal af.',
    ],
  },
  {
    id: 'g4', niveau: 'Gevorderd', titel: 'Gevorderd niveau 4', soort: 'meten',
    doel: 'Ik kan metingen verrichten aan eenvoudige schakelingen.',
    opdracht: 'Ontwerp een schakeling met <b>2 lampjes</b>: <b>lampje 1</b> kan aan en uit met een schakelaar, <b>lampje 2</b> blijft altijd branden. Zet daarna de schakelaar dicht en meet bij elk lampje de stroomsterkte en de spanning.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'], meters: true,
    scenario: {
      invoer: { A: 'schakelaar' }, uitvoer: { 1: 'lamp', 2: 'lamp' }, exact: { lamp: 2, schakelaar: 1 },
      stappen: [{ zet: { A: 0 }, verwacht: { 1: 0, 2: 1 } }, { zet: { A: 1 }, verwacht: { 1: 1, 2: 1 } }],
    },
    meten: { lampen: ['1', '2'], velden: ['I', 'U'], alles: true },
    hints: [
      'Lampje 2 moet altijd branden: dat lampje mag niet achter de schakelaar zitten.',
      'Maak twee takken parallel aan de batterij: tak 1 met schakelaar en lampje 1, tak 2 met alleen lampje 2.',
      'Meet per lampje: stroommeter in serie met dát lampje, spanningsmeter over dát lampje.',
    ],
  },
  {
    id: 'g5', niveau: 'Gevorderd', titel: 'Gevorderd niveau 5', soort: 'meten',
    doel: 'Ik kan metingen verrichten aan eenvoudige schakelingen.',
    opdracht: 'Ontwerp een schakeling waarbij <b>lampje 1 en 2</b> alleen aan kunnen als <b>lampje 3</b> al aan staat. Lamp 3 schakel je met <b>schakelaar A</b>, lamp 1 en 2 met <b>schakelaar B</b>. Zet daarna beide schakelaars dicht en meet bij elk lampje de stroomsterkte en de spanning.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'], meters: true,
    scenario: {
      invoer: { A: 'schakelaar', B: 'schakelaar' }, uitvoer: { 1: 'lamp', 2: 'lamp', 3: 'lamp' }, exact: { lamp: 3, schakelaar: 2 },
      stappen: [
        { zet: { A: 0, B: 0 }, verwacht: { 1: 0, 2: 0, 3: 0 } }, { zet: { A: 1, B: 0 }, verwacht: { 1: 0, 2: 0, 3: 1 } },
        { zet: { A: 0, B: 1 }, verwacht: { 1: 0, 2: 0, 3: 0 } }, { zet: { A: 1, B: 1 }, verwacht: { 1: 1, 2: 1, 3: 1 } },
      ],
    },
    meten: { lampen: ['1', '2', '3'], velden: ['I', 'U'], alles: true },
    hints: [
      'Dit is dezelfde schakeling als bij Gevorderd niveau 2. Heb je die al gemaakt? Bouw hem opnieuw.',
      'Je kunt ook één stroommeter en één spanningsmeter gebruiken en die steeds verplaatsen.',
      'Staan lampje 1 en 2 in serie of parallel? Dat zie je terug in je metingen: in serie is de stroom gelijk, parallel de spanning.',
    ],
  },
  // ---------------- EXPERT ----------------
  {
    id: 'e1', niveau: 'Expert', titel: 'Expert niveau 1 · Auto mistlamp', soort: 'ontwerpen',
    doel: 'Ik kan complexere schakelingen maken, waarbij ik zelf de eisen kan opstellen.',
    opdracht: 'Ontwerp een schakeling waarbij je de <b>mistlamp</b> van een auto aan kunt zetten. De mistlamp kan pas aan als de <b>voor- en achterlamp</b> branden. De mistlamp moet je wel onafhankelijk van de voor- en achterlamp aan kunnen zetten. Gebruik voor de voor- en achterlampen 2 lampjes. Schakelaar <b>A</b> = verlichting, schakelaar <b>B</b> = mistlamp.',
    onderdelen: ['batterij', 'lamp', 'schakelaar'],
    scenario: {
      invoer: { A: 'schakelaar', B: 'schakelaar' }, uitvoer: { voorlamp: 'lamp', achterlamp: 'lamp', mistlamp: 'lamp' }, exact: { lamp: 3, schakelaar: 2 },
      stappen: [
        { zet: { A: 0, B: 0 }, verwacht: { voorlamp: 0, achterlamp: 0, mistlamp: 0 } }, { zet: { A: 1, B: 0 }, verwacht: { voorlamp: 1, achterlamp: 1, mistlamp: 0 } },
        { zet: { A: 0, B: 1 }, verwacht: { voorlamp: 0, achterlamp: 0, mistlamp: 0 } }, { zet: { A: 1, B: 1 }, verwacht: { voorlamp: 1, achterlamp: 1, mistlamp: 1 } },
      ],
    },
    hints: [
      'Schrijf eerst voor jezelf op: wanneer moet welke lamp branden? Maak een tabel met A en B aan/uit.',
      'De mistlamp mag alleen stroom krijgen als schakelaar A én schakelaar B dicht zijn.',
      'Lijkt deze opdracht op een eerdere? Vergelijk met Gevorderd niveau 2. Let op: hier hangen twee lampjes (voor en achter) achter schakelaar A en één lampje achter A én B.',
    ],
  },
  {
    id: 'e2', niveau: 'Expert', titel: 'Expert niveau 2', soort: 'meten',
    doel: 'Ik kan metingen verrichten en het vermogen en de weerstand berekenen.',
    opdracht: 'Ontwerp een schakeling waarbij <b>lampje 1 en 2</b> alleen aan kunnen als <b>lampje 3</b> al aan staat (A schakelt lamp 3, B schakelt lamp 1 en 2). Zet beide schakelaars dicht en meet bij elk lampje I en U. <b>Bereken</b> daarna van elk lampje het vermogen (P = U × I) en de weerstand (R = U / I).',
    onderdelen: ['batterij', 'lamp', 'schakelaar'], meters: true,
    scenario: {
      invoer: { A: 'schakelaar', B: 'schakelaar' }, uitvoer: { 1: 'lamp', 2: 'lamp', 3: 'lamp' }, exact: { lamp: 3, schakelaar: 2 },
      stappen: [
        { zet: { A: 0, B: 0 }, verwacht: { 1: 0, 2: 0, 3: 0 } }, { zet: { A: 1, B: 0 }, verwacht: { 1: 0, 2: 0, 3: 1 } },
        { zet: { A: 0, B: 1 }, verwacht: { 1: 0, 2: 0, 3: 0 } }, { zet: { A: 1, B: 1 }, verwacht: { 1: 1, 2: 1, 3: 1 } },
      ],
    },
    meten: { lampen: ['1', '2', '3'], velden: ['I', 'U', 'P', 'R'], alles: true },
    hints: [
      'Het vermogen in watt: P = U × I. Bijvoorbeeld 3 V × 0,2 A = 0,6 W.',
      'De weerstand in ohm: R = U / I. Bijvoorbeeld 3 V / 0,2 A = 15 Ω.',
      'Gebruik je eigen gemeten waarden en reken netjes met de komma.',
    ],
  },
  {
    id: 'e3', niveau: 'Expert', titel: 'Expert niveau 3 · Controleren weerstand', soort: 'meten',
    doel: 'Ik kan complexere schakelingen maken, waarbij ik zelf de eisen kan opstellen.',
    opdracht: 'Je krijgt een weerstand waarvan de waarde <b>geheim</b> is (voor iedereen anders). Ontwerp een schakeling waarmee je kunt <b>berekenen</b> hoe groot deze weerstand is. Meet, reken en vul de weerstand in.',
    onderdelen: ['batterij', 'voeding', 'weerstand', 'schakelaar'], meters: true, geheim: true,
    hints: [
      'Je hebt twee meetwaarden nodig om een weerstand te berekenen. Welke?',
      'Meet de spanning over de weerstand en de stroom door de weerstand.',
      'Bereken R = U / I. Let op: werk je met mA, reken dan eerst om naar A.',
    ],
  },
  // ---------------- MASTER ----------------
  {
    id: 'm1', niveau: 'Master', titel: 'Master niveau 1 · Benzinetank', soort: 'echt',
    doel: 'Ik kan zelfstandig een schakeling ontwerpen die voldoet aan de gewenste situatie. Ik kan zelf bedenken welke componenten ik hierbij nodig heb.',
    opdracht: 'Ontwerp een schakeling waarmee je kunt meten of de benzine in de tank bijna op is.<br><br><b>Deze opdracht maak je met echte onderdelen.</b> Je mag je ontwerp hier eerst uitproberen. Laat je echte schakeling zien aan je docent.',
    onderdelen: ['batterij', 'voeding', 'lamp', 'weerstand', 'schuifweerstand', 'schakelaar', 'zoemer', 'led'], meters: true,
    hints: [
      'In een tank zit een vlotter die met het benzineniveau op en neer gaat.',
      'Een vlotter kan een schuifweerstand verschuiven. Wat gebeurt er met de stroom als de weerstand verandert?',
      'Je kunt de stroom laten zien met een meter, of een lampje of zoemer laten waarschuwen.',
    ],
  },
  {
    id: 'm2', niveau: 'Master', titel: 'Master niveau 2 · Nachtlampje', soort: 'ontwerpen',
    doel: 'Ik kan zelfstandig een schakeling ontwerpen die voldoet aan de gewenste situatie. Ik kan zelf bedenken welke componenten ik hierbij nodig heb.',
    opdracht: 'Ontwerp een <b>nachtlampje</b> met een <b>relais</b>: als het donker is, gaat het lampje aan. Als het licht is (daglicht), is het lampje uit. Gebruik een <b>LDR</b> als lichtsensor en de <b>spanningsbron van 12 V</b>. Test met het schuifje <i>Licht</i> rechts.',
    onderdelen: ['voeding', 'lamp', 'ldr', 'relais', 'weerstand', 'schakelaar'], meters: true, omgeving: true,
    presets: { voeding: { V: 12 }, lamp: { kind: 4 } },
    scenario: {
      invoer: {}, uitvoer: { lamp: 'lamp' }, min: { ldr: 1, relais: 1 }, exact: { lamp: 1 },
      stappen: [{ licht: 1, verwacht: { lamp: 1 } }, { licht: 10000, verwacht: { lamp: 0 } }, { licht: 1, verwacht: { lamp: 1 } }],
    },
    hints: [
      'Een LDR heeft in het donker een grote weerstand en in het licht een kleine weerstand.',
      'Zet de LDR in serie met de spoel van het relais (rood + en zwart −). In het licht loopt er dan genoeg stroom om het relais aan te trekken.',
      'Het lampje moet juist branden als het relais níet aangetrokken is. Welk contact gebruik je dan: NO of NC?',
    ],
  },
  {
    id: 'm3', niveau: 'Master', titel: 'Master niveau 3 · Nachtlampje 2', soort: 'ontwerpen',
    doel: 'Ik kan zelfstandig een schakeling ontwerpen die voldoet aan de gewenste situatie. Ik kan zelf bedenken welke componenten ik hierbij nodig heb.',
    opdracht: 'Ontwerp een <b>nachtlampje</b> met een <b>transistor</b>: als het donker is, gaat het lampje aan; als het licht is, is het uit. Gebruik een <b>LDR</b> als lichtsensor. Test met het schuifje <i>Licht</i> rechts.',
    onderdelen: ['batterij', 'voeding', 'lamp', 'ldr', 'transistor', 'weerstand', 'schuifweerstand'], meters: true, omgeving: true,
    presets: { lamp: { kind: 2 } },
    scenario: {
      invoer: {}, uitvoer: { lamp: 'lamp' }, min: { ldr: 1, transistor: 1 }, exact: { lamp: 1 },
      stappen: [{ licht: 1, verwacht: { lamp: 1 } }, { licht: 10000, verwacht: { lamp: 0 } }, { licht: 1, verwacht: { lamp: 1 } }],
    },
    hints: [
      'Een transistor schakelt een grote stroom (collector → emitter) met een kleine stroom in de basis.',
      'Maak een spanningsdeler van een vaste weerstand en de LDR. Het punt ertussen gaat naar de basis (B).',
      'In het donker is de LDR groot. Zet de LDR tussen de basis en de plus, of tussen de basis en de min? Probeer het uit met het lichtschuifje.',
    ],
  },
  // ---------------- EINDOPDRACHT ----------------
  {
    id: 'x1', niveau: 'Eindopdracht', titel: 'Stoplampje in de bus', soort: 'ontwerpen',
    doel: 'Ik kan zelfstandig een schakeling ontwerpen die voldoet aan de gewenste situatie. Ik kan zelf bedenken welke componenten ik hierbij nodig heb.',
    opdracht: 'Ontwerp een schakeling waarbij je met een <b>drukknop</b> een lampje aan kunt zetten. Laat je de drukknop los, dan <b>blijft het lampje branden</b>. Doet de chauffeur de <b>deur</b> open, dan gaat het lampje weer uit.<br><br>Gebruik <b>2 relais</b>. De deur is een <b>schakelaar</b>: schakelaar dicht = deur dicht, schakelaar open = deur open.',
    onderdelen: ['batterij', 'voeding', 'lamp', 'drukknop', 'schakelaar', 'relais', 'diode'],
    scenario: {
      invoer: { knop: 'drukknop', deur: 'schakelaar' }, uitvoer: { lamp: 'lamp' }, exact: { relais: 2, lamp: 1, drukknop: 1, schakelaar: 1 },
      stappen: [
        { zet: { knop: 0, deur: 1 }, verwacht: { lamp: 0 }, tekst: 'Deur dicht, niemand heeft gedrukt' },
        { zet: { knop: 1, deur: 1 }, verwacht: { lamp: 1 }, tekst: 'Iemand drukt op de knop' },
        { zet: { knop: 0, deur: 1 }, verwacht: { lamp: 1 }, tekst: 'De knop wordt losgelaten' },
        { zet: { knop: 0, deur: 0 }, verwacht: { lamp: 0 }, tekst: 'De chauffeur doet de deur open' },
        { zet: { knop: 0, deur: 1 }, verwacht: { lamp: 0 }, tekst: 'De deur gaat weer dicht' },
        { zet: { knop: 1, deur: 1 }, verwacht: { lamp: 1 }, tekst: 'Er wordt opnieuw gedrukt' },
        { zet: { knop: 0, deur: 1 }, verwacht: { lamp: 1 }, tekst: 'De knop wordt weer losgelaten' },
      ],
    },
    hints: [
      'Het lampje moet "onthouden" dat er gedrukt is. Een relais dat zichzelf aan houdt, heet een <b>zelfhoudschakeling</b>.',
      'Relais 1: de drukknop zet stroom op de spoel. Een contact van relais 1 (COM–NO) staat parallel aan de drukknop, zodat de spoel stroom houdt als je loslaat. Het lampje hangt parallel aan de spoel.',
      'Relais 2 hoort bij de deur: de deurschakelaar bedient de spoel van relais 2, en een contact van relais 2 zit in de "houdweg" van relais 1. Gaat de deur open, dan wordt de houdweg onderbroken.',
    ],
  },
];
