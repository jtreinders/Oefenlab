// Oefenvragen voor Oefenen op het model (zie ../oefenen/LEESMIJ.md en ../oefenen/adapter-werkbank.js).
// Namen in gewone taal: velden = schuiven en keuzes, namen = meetwaarden, onderdelen = punten in de tekening.
// metingen = welke meetwaarden in vragen meedoen (de namen uit lessen.js). Dit bestand hoort bij dit lab
// en wordt niet door bronnen/scheepvaart-luchtvaarttechniek/bouw.py overschreven.
import {keuzeStap, fmt} from '../oefenen/motor.js';

const dichtheid = p => typeof p.rho === 'number' ? p.rho : p.rho.startsWith('Zout') ? 1025 : 1000;
const eigen = (id, stap, params, vraag, groot, goed, fout, extra = {}) => ({
  id, stap, soort: stap === 'kijk' ? 'begrip-model' : 'voorspel', niveau: extra.niveau ?? 0,
  maak: (rng, ctx) => ({tag: extra.tag ?? (stap === 'kijk' ? 'kijk en leg uit' : 'voorspel'), vraag, groot, params: {...ctx.standaard, ...params}, dek: extra.dek ?? [],
    na: extra.na && {...extra.na, params: {...ctx.standaard, ...params, ...extra.na.params}}, stappen: [keuzeStap(extra.titel ?? 'Kies het goede antwoord', extra.instructie ?? 'Kijk naar het beeld en kies één antwoord.', goed, fout,
      {hint: extra.hint, goedTekst: extra.uitleg})]})
});

export const oefenvragen = {
  drijfvermogen: {
    keuzes: {rho: {'Zoet water (1000 kg/m³)': 1000, 'Zout water (1025 kg/m³)': 1025}},
    velden: {type: 'Soort schip', ship: 'Massa van het lege schip', cargo: 'Lading', volume: 'Volume van de romp tot het dek', rho: 'Dichtheid van het water'},
    namen: {'Waterverplaatsing': 'Verplaatst water', 'Massamarge tot dek': 'Lading die er nog bij kan'},
    waarom: {'rho:Diepgang': 'Zout water is zwaarder dan zoet water. Het schip hoeft dan minder water opzij te duwen om te blijven drijven.',
      'cargo:Diepgang': 'Meer lading maakt het schip zwaarder. Het zakt dieper tot het genoeg water opzij duwt.',
      'cargo:Opwaartse kracht': 'Een drijvend schip krijgt precies zoveel opwaartse kracht als het weegt.'},
    reken: [{
      id: 'verplaatst', niveau: 0, doel: 'Verplaatst water', eenheid: 'm³', digits: 0,
      gegeven: ['ship', 'cargo'],
      vraag: (g, p) => `Het schip vaart in ${p.rho.split(' (')[0].toLowerCase()}: ρ = ${dichtheid(p)} kg/m³. Een drijvend schip duwt zijn eigen massa aan water opzij. Bereken hoeveel m³ water het schip verplaatst. Reken de massa eerst om naar kg (1 t = 1000 kg).`,
      formule: {juist: 'V = m ÷ ρ', fout: [['V = m × ρ', 'Bij zwaarder water hoeft het schip minder volume opzij te duwen. Je moet delen.'], ['V = ρ ÷ m', 'Je deelt andersom. Massa gedeeld door dichtheid geeft volume.']]},
      bereken: (g, p) => (g.ship + g.cargo) * 1000 / dichtheid(p),
      invullen: g => `(${fmt(g.ship, 0)} + ${fmt(g.cargo, 0)}) × 1000 ÷ ρ`,
      fouten: [[(g, p) => (g.ship + g.cargo) / dichtheid(p), 'Je rekent met ton. Reken eerst om naar kg: keer 1000.'], [(g, p) => g.cargo * 1000 / dichtheid(p), 'Je vergeet het lege schip. Tel de massa van het schip en de lading op.']],
      tol: 0.02, geldig: (g, p, a) => a < p.volume * 0.95
    }, {
      id: 'opwaarts', niveau: 1, doel: 'Opwaartse kracht', eenheid: 'MN', digits: 2,
      gegeven: ['ship', 'cargo'],
      vraag: () => 'Het schip drijft. Bereken de opwaartse kracht in meganewton (1 MN = 1.000.000 N). Gebruik g = 9,81 N/kg.',
      formule: {juist: 'F = m × g', fout: [['F = m ÷ g', 'Een zwaarder schip krijgt meer opwaartse kracht. Vermenigvuldig met g.'], ['F = m × ρ', 'De dichtheid heb je hier niet nodig. Bij drijven is de opwaartse kracht gelijk aan het gewicht.']]},
      bereken: g => (g.ship + g.cargo) * 1000 * 9.81 / 1e6,
      invullen: g => `(${fmt(g.ship, 0)} + ${fmt(g.cargo, 0)}) × 1000 × 9,81 ÷ 1.000.000`,
      tol: 0.02, geldig: (g, p) => (g.ship + g.cargo) * 1000 / dichtheid(p) < p.volume * 0.95
    }],
    vragen: [
      eigen('zoet-zout', 'voorspel', {rho: 'Zoet water (1000 kg/m³)'}, 'Het schip vaart van een rivier (zoet water) de zee op (zout water). De lading blijft gelijk.', 'Wat doet de diepgang?',
        'Het schip komt iets hoger te liggen', [['Het schip zakt dieper', 'Zout water is juist zwaarder. Het schip hoeft dan minder water opzij te duwen.'], ['Er verandert niets', 'De dichtheid van het water verandert. Dan verandert ook hoeveel water het schip opzij moet duwen.']],
        {hint: 'Waarin blijf je makkelijker drijven: in een zwembad of in de zee?', uitleg: 'Daarom hebben schepen merktekens voor zoet en zout water.', na: {params: {rho: 'Zout water (1025 kg/m³)'}, tekst: 'Getest met het model: in zout water is de diepgang kleiner.', markeer: 'Diepgang'}})
    ]
  },
  stabiliteit: {
    velden: {cargo: 'Lading', height: 'Hoogte van de lading', offset: 'Lading naar rechts (stuurboord)', fill: 'Vulling van de tank', heel: 'Scheefstand van het schip'},
    namen: {'Zwaartepunthoogte KG': 'Hoogte van zwaartepunt G', 'Drukkingspunthoogte KB': 'Hoogte van drukkingspunt B', 'Effectieve GM': 'Stabiliteit (afstand G tot M)',
      'Oprichtende arm GZ': 'Arm die het schip rechtop duwt'},
    metingen: ['Zwaartepunthoogte KG', 'Drukkingspunthoogte KB', 'Effectieve GM', 'Oprichtende arm GZ'],
    onderdelen: {'Zwaartepunt G': 'Zwaartepunt G (waar het gewicht aangrijpt)', 'Drukkingspunt B': 'Drukkingspunt B (waar de opwaartse kracht aangrijpt)', 'Metacentrum M': 'Metacentrum M', 'Vrije vloeistof': 'Water dat vrij kan klotsen'},
    waarom: {'height:Hoogte van zwaartepunt G': 'Hoge lading tilt het zwaartepunt omhoog. Het schip wordt topzwaar.',
      'height:Stabiliteit (afstand G tot M)': 'Hoe hoger G, hoe kleiner de afstand tot M. Het schip duwt zichzelf dan minder goed terug.',
      'fill:Stabiliteit (afstand G tot M)': 'Water in een halfvolle tank klotst naar de lage kant. Dat werkt tegen het rechtop komen.'},
    vragen: [
      eigen('hoog-laag', 'kijk', {height: 13}, 'Je zet zware containers hoog op het dek in plaats van laag in het ruim.', 'Wat gebeurt er met het schip?',
        'Het wordt minder stabiel en kan makkelijker omslaan', [['Het wordt stabieler', 'Hoge lading tilt het zwaartepunt op. Dan wordt het schip juist topzwaar.'], ['Er verandert niets', 'De plek van de lading verandert de plek van het zwaartepunt G.']],
        {hint: 'Kijk in het beeld waar punt G heen gaat.', uitleg: 'Daarom laad je zware lading zo laag mogelijk.'}),
      eigen('klotsen', 'kijk', {fill: 50, heel: 14}, 'Een tank is half vol. Het schip helt over.', 'Wat doet het water in de tank?',
        'Het stroomt naar de lage kant en maakt het schip minder stabiel', [['Het blijft op zijn plek', 'Water is vloeibaar. Het oppervlak blijft altijd horizontaal en stroomt dus naar de lage kant.'], ['Het duwt het schip terug', 'Het water stroomt naar de lage kant. Dat duwt het schip juist verder scheef.']],
        {hint: 'Kijk naar het blauwe water in de tank in het beeld.', uitleg: 'Daarom houdt een bemanning tanks liever helemaal vol of helemaal leeg.'})
    ]
  },
  ballast: {
    tijd: 30,
    velden: {mode: 'Bediening', cargo: 'Lading', offset: 'Lading naar voren', pump: 'Pompsnelheid', fore: 'Klep voortank (− leeg / + vol)', aft: 'Klep achtertank (− leeg / + vol)', target: 'Gewenste vulling van de tanks'},
    namen: {'Ballastmassa': 'Water in de ballasttanks', 'Gemiddelde diepgang': 'Diepgang', 'Extra diepgang aan de boeg': 'Hoeveel dieper de voorkant ligt'},
    metingen: ['Ballastmassa', 'Gemiddelde diepgang', 'Extra diepgang aan de boeg'],
    waarom: {'fore:Hoeveel dieper de voorkant ligt': 'Meer water in de voortank maakt de voorkant zwaarder. De voorkant zakt dieper.',
      'aft:Hoeveel dieper de voorkant ligt': 'Meer water achterin maakt de achterkant zwaarder. De voorkant komt dan omhoog.'},
    vragen: [
      eigen('boeg-diep', 'kijk', {cargo: 7000, offset: 6}, 'De lading staat voorin. De voorkant (boeg) ligt te diep.', 'Wat doe je met de ballasttanks?',
        'Water in de achtertank pompen', [['Water in de voortank pompen', 'Dan wordt de voorkant nog zwaarder en zakt hij verder.'], ['Beide tanks evenveel vullen', 'Dan zakt het hele schip, maar blijft de voorkant te diep.']],
        {hint: 'Je wilt de achterkant zwaarder maken dan nu.', uitleg: 'Ballast achterin werkt tegen het gewicht van de lading voorin.'})
    ]
  },
  scheepsschroef: {
    velden: {pitchMode: 'Soort schroef', direction: 'Vaarrichting', pitch: 'Hoek van de bladen', rpm: 'Toerental', diameter: 'Diameter van de schroef', speed: 'Vaarsnelheid'},
    namen: {'Koppelgrootte': 'Draaikracht op de as', 'Asvermogen': 'Vermogen van de as', 'Voortstuwingsrendement': 'Rendement'},
    metingen: ['Stuwkracht', 'Koppelgrootte', 'Asvermogen', 'Voortstuwingsrendement'],
    onderdelen: {'Naaf': 'Naaf (midden van de schroef)'},
    waarom: {'rpm:Stuwkracht': 'Een snellere schroef duwt per seconde meer water naar achteren. Dat geeft meer stuwkracht.',
      'diameter:Stuwkracht': 'Een grotere schroef pakt meer water tegelijk.'},
    reken: [{
      id: 'asvermogen', niveau: 1, doel: 'Vermogen van de as', eenheid: 'kW', digits: 0,
      gegeven: ['Draaikracht op de as', 'rpm'],
      vraag: () => 'Bereken het vermogen van de as. De hoeksnelheid is ω = 2π × toerental ÷ 60. kN·m × rad/s geeft kW.',
      formule: {juist: 'P = M × ω', fout: [['P = M ÷ ω', 'Sneller draaien met dezelfde draaikracht kost meer vermogen. Vermenigvuldig.'], ['P = M × toerental', 'Reken het toerental eerst om naar hoeksnelheid: ω = 2π × n ÷ 60.']]},
      bereken: g => g['Draaikracht op de as'] * 2 * Math.PI * g.rpm / 60,
      invullen: g => `${fmt(g['Draaikracht op de as'], 1)} × 2π × ${fmt(g.rpm, 0)} ÷ 60`,
      fouten: [[g => g['Draaikracht op de as'] * g.rpm, 'Je gebruikt het toerental. Reken eerst om: ω = 2π × n ÷ 60.']],
      tol: 0.03, geldig: (g, p, a) => a > 10
    }]
  },
  cavitatie: {
    velden: {rpm: 'Toerental', diameter: 'Diameter van de schroef', pressure: 'Waterdruk rond de schroef', temp: 'Watertemperatuur'},
    namen: {'Geschat drukminimum (eenfasig)': 'Laagste druk op het blad', 'Dampdruk': 'Druk waarbij water gaat koken', 'Tip­snelheid': 'Snelheid van de bladpunt', 'Trillings- en geluidsindex': 'Trilling en lawaai'},
    metingen: ['Geschat drukminimum (eenfasig)', 'Dampdruk', 'Tip­snelheid', 'Trillings- en geluidsindex'],
    onderdelen: {'Zuigzijde': 'Zuigkant van het blad'},
    waarom: {'temp:Druk waarbij water gaat koken': 'Warm water kookt al bij een lagere onderdruk. Dan ontstaan er sneller dampbellen.',
      'rpm:Laagste druk op het blad': 'Een snellere schroef zuigt harder aan het water. De druk op de zuigkant zakt verder.'},
    reken: [{
      id: 'tip', niveau: 1, doel: 'Snelheid van de bladpunt', eenheid: 'm/s', digits: 1,
      gegeven: ['diameter', 'rpm'],
      vraag: () => 'De punt van het blad maakt elk rondje een cirkel. Bereken de snelheid van de bladpunt.',
      formule: {juist: 'v = π × D × n ÷ 60', fout: [['v = π × D × n', 'Het toerental is per minuut. Deel door 60 voor per seconde.'], ['v = D × n ÷ 60', 'De omtrek van een cirkel is π × D, niet D.']]},
      bereken: g => Math.PI * g.diameter * g.rpm / 60,
      invullen: g => `π × ${fmt(g.diameter, 1)} × ${fmt(g.rpm, 0)} ÷ 60`,
      tol: 0.02
    }],
    vragen: [
      eigen('dampbel', 'kijk', {rpm: 160}, 'Op de zuigkant van het blad wordt de druk heel laag. Er ontstaan belletjes.', 'Wat zit er in die belletjes?',
        'Waterdamp: het water kookt door de lage druk', [['Lucht uit de buitenlucht', 'De schroef zit diep onder water. De bellen ontstaan uit het water zelf.'], ['Uitlaatgas van de motor', 'Het uitlaatgas gaat via de schoorsteen naar buiten, niet langs de schroef.']],
        {hint: 'Water kan ook koken zonder dat het heet is. Wat is daarvoor nodig?', uitleg: 'Dat heet cavitatie: koken door onderdruk.'}),
      eigen('implosie', 'kijk', {rpm: 160}, 'De dampbellen worden meegevoerd naar een plek met hogere druk.', 'Wat gebeurt er dan?',
        'Ze klappen in en beschadigen het metaal', [['Ze lossen rustig op', 'Het inklappen gaat heel snel en hard. Dat geeft kleine klappen op het blad.'], ['Ze drijven naar de oppervlakte', 'De bellen bestaan uit damp. Bij hogere druk wordt die meteen weer water.']],
        {hint: 'Kijk in het beeld naar het punt Implosie.', uitleg: 'Dat geeft lawaai, trillingen en putjes in de schroef.'})
    ]
  },
  roeren: {
    tijd: 0,
    velden: {mode: 'Besturing', speed: 'Snelheid bij het begin', rudder: 'Roerhoek (− links / + rechts)', bow: 'Boegschroef (− links / + rechts)', brake: 'Remopdracht'},
    namen: {'Dwarskracht door roer': 'Zijwaartse kracht van het roer', 'Dwarskracht boegschroef': 'Zijwaartse kracht van de boegschroef', 'Geschatte draaidiameter': 'Diameter van de draaicirkel',
      'Resterende stopafstand': 'Afstand tot stilstand'},
    metingen: ['Dwarskracht door roer', 'Dwarskracht boegschroef', 'Geschatte draaidiameter', 'Resterende stopafstand'],
    onderdelen: {'Vaarspoor': 'Spoor dat het schip heeft gevaren'},
    waarom: {'speed:Zijwaartse kracht van het roer': 'Een roer werkt alleen als er water langs stroomt. Hoe sneller, hoe meer kracht.',
      'rudder:Diameter van de draaicirkel': 'Een grotere roerhoek laat het schip scherper draaien.'},
    vragen: [
      eigen('stil-roer', 'kijk', {speed: 0, bow: 0}, 'Het schip ligt stil in de haven. Je draait het roer helemaal om.', 'Wat gebeurt er?',
        'Bijna niets: zonder stroming werkt het roer niet', [['Het schip draait snel om', 'Een roer heeft water nodig dat erlangs stroomt. Stilliggend gebeurt er niets.'], ['Het schip vaart achteruit', 'Een roer duwt niet vooruit of achteruit.']],
        {hint: 'Hoe krijgt een roer zijn kracht?', uitleg: 'Daarom gebruiken schepen in de haven een boegschroef.'})
    ]
  },
  scheepsaandrijving: {
    velden: {type: 'Soort aandrijving', input: 'Vermogen van de bron', load: 'Gevraagd deel van het vermogen', battery: 'Deel uit de accu (hybride)', prop: 'Rendement van de schroef'},
    namen: {'Schroefasvermogen': 'Vermogen op de schroefas', 'Nuttig vermogen': 'Vermogen dat het schip voortduwt', 'Ketenrendement': 'Rendement van de hele keten', 'Verliezen': 'Vermogen dat verloren gaat'},
    metingen: ['Schroefasvermogen', 'Nuttig vermogen', 'Verliezen', 'Ketenrendement'],
    onderdelen: {'Prime mover': 'Motor (de bron)', 'Overdracht': 'Overbrenging naar de schroef'},
    reken: [{
      id: 'nuttig', niveau: 0, doel: 'Vermogen dat het schip voortduwt', eenheid: 'MW', digits: 2,
      gegeven: ['Vermogen op de schroefas', 'prop'],
      vraag: () => 'Bereken hoeveel vermogen de schroef omzet in voortduwen.',
      formule: {juist: 'P nuttig = P as × rendement ÷ 100%', fout: [['P nuttig = P as ÷ rendement', 'Het nuttig vermogen is altijd kleiner dan wat erin gaat. Vermenigvuldig met het rendement.'], ['P nuttig = P as − rendement', 'Een rendement is een percentage. Je rekent er een keer-som mee.']]},
      bereken: g => g['Vermogen op de schroefas'] * g.prop / 100,
      invullen: g => `${fmt(g['Vermogen op de schroefas'], 2)} × ${fmt(g.prop, 0)} ÷ 100`,
      fouten: [[g => g['Vermogen op de schroefas'] * g.prop, 'Je vergeet te delen door 100. Een rendement van 68% is 0,68.']],
      tol: 0.03, geldig: (g, p, a) => a > 0.2
    }]
  },
  scheepsweerstand: {
    velden: {type: 'Soort romp', bulb: 'Bulb (bolle neus onder water)', speed: 'Vaarsnelheid', length: 'Lengte van het schip', load: 'Belading'},
    namen: {'Wrijvingsweerstand': 'Wrijving met het water', 'Golfvormingsweerstand': 'Weerstand door golven maken', 'Sleepvermogen': 'Vermogen om het schip voort te trekken'},
    metingen: ['Wrijvingsweerstand', 'Golfvormingsweerstand', 'Totale weerstand', 'Sleepvermogen'],
    onderdelen: {'Bulbsteven': 'Bulb (bolle neus onder water)'},
    waarom: {'speed:Totale weerstand': 'Sneller varen geeft meer wrijving en grotere golven. De weerstand groeit hard.'},
    reken: [{
      id: 'sleep', niveau: 1, doel: 'Vermogen om het schip voort te trekken', eenheid: 'kW', digits: 0,
      gegeven: ['Totale weerstand', 'speed'],
      vraag: () => 'Bereken het vermogen dat nodig is om het schip voort te trekken. kN × m/s geeft kW.',
      formule: {juist: 'P = F × v', fout: [['P = F ÷ v', 'Sneller varen kost meer vermogen. Vermenigvuldig kracht en snelheid.'], ['P = F × v²', 'Vermogen is kracht keer snelheid, zonder kwadraat.']]},
      bereken: g => g['Totale weerstand'] * g.speed,
      invullen: g => `${fmt(g['Totale weerstand'], 1)} × ${fmt(g.speed, 1)}`,
      tol: 0.03, geldig: (g, p, a) => a > 5
    }, {
      id: 'totaal', niveau: 0, doel: 'Totale weerstand', eenheid: 'kN', digits: 1,
      gegeven: ['Wrijving met het water', 'Weerstand door golven maken'],
      vraag: () => 'Het water remt het schip op twee manieren af. Bereken de totale weerstand.',
      formule: {juist: 'F totaal = F wrijving + F golven', fout: [['F totaal = F wrijving × F golven', 'Krachten in dezelfde richting tel je op.'], ['F totaal = F golven − F wrijving', 'Beide krachten remmen het schip. Ze werken dezelfde kant op: optellen.']]},
      bereken: g => g['Wrijving met het water'] + g['Weerstand door golven maken'],
      invullen: g => `${fmt(g['Wrijving met het water'], 1)} + ${fmt(g['Weerstand door golven maken'], 1)}`,
      tol: 0.01, absTol: 0.3
    }]
  },
  onderzeeers: {
    tijd: 30,
    velden: {ballast: 'Water in de hoofdtanks (doel)', trim: 'Water in de trimtank', speed: 'Snelheid', plane: 'Duikroer (− omlaag / + omhoog)'},
    namen: {'Absolute buitenwaterdruk': 'Waterdruk buiten', 'Netto drijfkracht (omhoog +)': 'Kracht omhoog (+) of omlaag (−)', 'Water in hoofdtanks': 'Water in de hoofdtanks'},
    metingen: ['Diepte', 'Absolute buitenwaterdruk', 'Netto drijfkracht (omhoog +)', 'Water in hoofdtanks'],
    onderdelen: {'Drukromp': 'Drukromp (binnenste, sterke romp)', 'Buitenromp en hoofdtank': 'Hoofdtank tussen de rompen'},
    reken: [{
      id: 'druk', niveau: 1, doel: 'Absolute buitenwaterdruk', eenheid: 'kPa', digits: 0,
      gegeven: ['Diepte'],
      vraag: () => 'Bereken de waterdruk op deze diepte. Aan het wateroppervlak is de luchtdruk 101 kPa. Zeewater: ρ = 1025 kg/m³, g = 9,81 N/kg.',
      formule: {juist: 'p = 101 kPa + ρ × g × h ÷ 1000', fout: [['p = ρ × g × h ÷ 1000', 'Je vergeet de luchtdruk die op het water drukt.'], ['p = 101 kPa + ρ × h', 'Je vergeet g. De druk komt van het gewicht van het water.']]},
      bereken: g => 101.325 + 1025 * 9.81 * g.Diepte / 1000,
      invullen: g => `101 + 1025 × 9,81 × ${fmt(g.Diepte, 0)} ÷ 1000`,
      fouten: [[g => 1025 * 9.81 * g.Diepte / 1000, 'Je vergeet de luchtdruk van 101 kPa boven het water.']],
      tol: 0.02, geldig: g => g.Diepte > 2
    }],
    vragen: [
      eigen('duiken', 'kijk', {}, 'De onderzeeër wil duiken.', 'Wat moet er met de hoofdtanks gebeuren?',
        'Er moet water in, zodat de onderzeeër zwaarder wordt', [['Er moet lucht in', 'Met lucht in de tanks wordt de onderzeeër lichter en blijft hij drijven.'], ['Niets, de schroef duwt hem omlaag', 'De duikroeren helpen bij het sturen, maar het gewicht bepaalt of hij zinkt of drijft.']],
        {hint: 'Wanneer zinkt iets in water: als het lichter of zwaarder is dan het water dat het opzij duwt?', uitleg: 'Om weer boven te komen, blaast de onderzeeër het water met perslucht uit de tanks.'})
    ]
  },
  roerdoorsnede: {
    tijd: 0,
    velden: {rudder: 'Roerhoek (− links / + rechts)', speed: 'Vaarsnelheid', prop: 'Schroef', area: 'Oppervlakte van het roer', arm: 'Afstand van roer tot draaipunt'},
    metingen: ['Dwarskracht van het roer', 'Weerstand van het roer', 'Draaimoment op het schip', 'Watersnelheid bij het roer'],
    onderdelen: {'Roerkoning': 'As waar het roer om draait'},
    waarom: {'speed:Dwarskracht van het roer': 'De kracht groeit met het kwadraat van de watersnelheid.',
      'arm:Dwarskracht van het roer': 'De afstand verandert alleen het draaimoment. De kracht op het roer blijft gelijk.',
      'arm:Draaimoment op het schip': 'Moment is kracht keer arm. Een langere arm geeft een groter moment.',
      'area:Dwarskracht van het roer': 'Een groter blad buigt meer water af.'},
    reken: [{
      id: 'moment', niveau: 0, doel: 'Draaimoment op het schip', eenheid: 'MN·m', digits: 1,
      gegeven: ['Dwarskracht van het roer', 'arm'],
      vraag: () => 'Bereken het draaimoment in MN·m. 1 MN·m = 1000 kN·m.',
      formule: {juist: 'M = F × arm ÷ 1000', fout: [['M = F ÷ arm', 'Een langere arm geeft juist meer moment. Vermenigvuldig.'], ['M = F + arm', 'Een kracht en een afstand kun je niet optellen.']]},
      bereken: g => g['Dwarskracht van het roer'] * g.arm / 1000,
      invullen: g => `${fmt(g['Dwarskracht van het roer'], 0)} × ${fmt(g.arm, 0)} ÷ 1000`,
      fouten: [[g => g['Dwarskracht van het roer'] * g.arm, 'Dit is in kN·m. Deel nog door 1000.']],
      kies: (rng, p) => ({...p, rudder: 10 + Math.round(rng() * 20)}),
      geldig: (g, p, a) => a > 2, tol: 0.03
    }],
    vragen: [
      eigen('roer-hek', 'kijk', {rudder: 20}, 'De schipper draait het roer naar stuurboord (rechts).', 'Wat gebeurt er eerst met het schip?',
        'Het hek wordt naar links geduwd', [['De boeg wordt naar rechts getrokken', 'Er werkt geen kracht op de boeg. De roerkracht werkt achter.'], ['Het hele schip schuift naar rechts', 'De kracht op het roer wijst naar links.']],
        {hint: 'Waar zit het roer? En welke kant wijst de kracht op het blad?', uitleg: 'Daarom zwaait het achterschip uit in een bocht. Een schipper houdt daar rekening mee.'}),
      eigen('roer-ver', 'voorspel', {rudder: 30, speed: 12}, 'Het roer staat op 30°. De schipper draait het door naar 45°.', 'Wat doet de dwarskracht?',
        'Die wordt kleiner', [['Die wordt groter', 'Bij een grote hoek laat het water los van het blad. Het roer remt dan vooral.'], ['Die blijft gelijk', 'De stroming verandert sterk: aan één kant ontstaan wervels.']],
        {hint: 'Een vliegtuigvleugel overtrekt bij een te grote hoek. Geldt dat ook in water?', uitleg: 'Meer roer is dus niet altijd beter.', na: {params: {rudder: 45}, t: 0, tekst: 'Getest met het model: kijk naar de wervels en de dwarskracht.', markeer: 'Dwarskracht van het roer'}})
    ]
  }
};
