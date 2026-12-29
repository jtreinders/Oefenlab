// Oefenvragen voor Oefenen op het model (zie ../oefenen/LEESMIJ.md en ../oefenen/adapter-werkbank.js).
// Namen in gewone taal: velden = schuiven en keuzes, namen = meetwaarden (alleen in Oefenen).
// metingen = welke meetwaarden in vragen meedoen (de oude namen uit proeven.js).
import {keuzeStap, fmt} from '../oefenen/motor.js';

// Een eigen vraag met een vaste situatie in het beeld.
const eigen = (id, stap, params, vraag, groot, goed, fout, extra = {}) => ({
  id, stap, soort: stap === 'kijk' ? 'begrip-model' : 'voorspel', niveau: extra.niveau ?? 0,
  maak: (rng, ctx) => ({tag: extra.tag ?? (stap === 'kijk' ? 'kijk en leg uit' : 'voorspel'), vraag, groot, params: {...ctx.standaard, ...params}, dek: extra.dek ?? [],
    na: extra.na && {...extra.na, params: {...ctx.standaard, ...params, ...extra.na.params}}, stappen: [keuzeStap(extra.titel ?? 'Kies het goede antwoord', extra.instructie ?? 'Kijk naar het beeld en kies één antwoord.', goed, fout,
      {hint: extra.hint, goedTekst: extra.uitleg})]})
});

export const oefenvragen = {
  derailleur: {
    velden: {rear: 'Aantal tanden achter', front: 'Aantal tanden voor', rpm: 'Trapsnelheid', pedal: 'Kracht op het pedaal'},
    namen: {'Wielomwentelingen per trapomwenteling': 'Rondjes van het wiel per traprondje', 'Wielkoppel': 'Draaikracht op het wiel',
      'Aandrijfkracht': 'Duwkracht van de band op de weg', 'Verschil kettingspanning': 'Trekkracht in de ketting'},
    wijs: ['Cassette', 'Voorblad', 'Derailleur', 'Kooi', 'Retourzijde', 'Trekzijde'],
    waarom: {'rear:Draaikracht op het wiel': 'Een groter tandwiel achter is een grotere hefboom. De ketting draait het wiel dan met meer kracht rond.',
      'rear:Snelheid': 'Met meer tanden achter draait het wiel minder rondjes per traprondje. Je gaat dus langzamer.',
      'front:Snelheid': 'Met meer tanden voor trek je per traprondje meer ketting rond. Het wiel draait dan meer rondjes.'},
    hints: {rear: 'Tel in gedachten: hoeveel tanden schuift de ketting voor per traprondje? En hoeveel rondjes maakt het achterste tandwiel dan?'},
    reken: [{
      id: 'verzet', niveau: 0, doel: 'Rondjes van het wiel per traprondje', eenheid: 'rondjes', digits: 2,
      gegeven: ['front', 'rear'],
      vraag: () => 'Hoeveel rondjes maakt het wiel als je één keer rondtrapt?',
      formule: {juist: 'rondjes wiel = tanden voor ÷ tanden achter', fout: [
        ['rondjes wiel = tanden achter ÷ tanden voor', 'Je deelt andersom. Het voorblad heeft meer tanden en trekt het kleinere tandwiel achter meer dan één keer rond.'],
        ['rondjes wiel = tanden voor × tanden achter', 'Vermenigvuldigen geeft een veel te groot getal. Je vergelijkt de twee tandwielen: dat is delen.']]},
      bereken: g => g.front / g.rear,
      invullen: g => `${fmt(g.front, 0)} ÷ ${fmt(g.rear, 0)}`,
      fouten: [[g => g.rear / g.front, 'Je deelt andersom. Deel de tanden voor door de tanden achter.']],
      tol: 0.02, absTol: 0.02
    }, {
      id: 'duwkracht', niveau: 1, doel: 'Duwkracht van de band op de weg', eenheid: 'N', digits: 0,
      gegeven: ['Draaikracht op het wiel', 'diameter'],
      vraag: () => 'Bereken hoe hard de band tegen de weg duwt.',
      formule: {juist: 'F = draaikracht ÷ straal', fout: [
        ['F = draaikracht × straal', 'Bij een groter wiel is de kracht op de weg kleiner, niet groter. Je moet delen door de straal.'],
        ['F = draaikracht ÷ diameter', 'Je gebruikt de diameter. De draaikracht werkt op de straal: de halve diameter.']]},
      bereken: g => g['Draaikracht op het wiel'] / (g.diameter / 2),
      invullen: g => `${fmt(g['Draaikracht op het wiel'], 1)} ÷ (${fmt(g.diameter, 2)} ÷ 2)`,
      fouten: [[g => g['Draaikracht op het wiel'] / g.diameter, 'Je deelt door de diameter. Deel door de straal: de helft van de diameter.']],
      tol: 0.03
    }]
  },
  ketting: {
    velden: {lube: 'Smering van de ketting', wear: 'Slijtage van de ketting', angle: 'Scheefstand van de ketting', rpm: 'Trapsnelheid', pedal: 'Kracht op het pedaal'},
    namen: {'Verliesvermogen': 'Vermogen dat verloren gaat', 'Uitgaand vermogen': 'Vermogen naar het achterwiel', 'Spanning trekzijde': 'Trekkracht in de strakke kant'},
    metingen: ['Rendement', 'Verliesvermogen', 'Uitgaand vermogen', 'Spanning trekzijde'],
    waarom: {'lube:Rendement': 'Een gesmeerde ketting wrijft minder. Er gaat minder energie verloren als warmte.',
      'wear:Rendement': 'Een versleten ketting past slechter op de tandwielen. Dat geeft meer wrijving.'},
    reken: [{
      id: 'rendement', niveau: 1, doel: 'Rendement', eenheid: '%', digits: 1,
      gegeven: ['Vermogen naar het achterwiel', 'Vermogen dat verloren gaat'],
      vraag: () => 'Bereken het rendement van de ketting. Het vermogen dat erin gaat, is het vermogen naar het wiel plus het verlies.',
      formule: {juist: 'rendement = P eruit ÷ P erin × 100%', fout: [
        ['rendement = P erin ÷ P eruit × 100%', 'Dan kom je boven 100%. Een ketting kan nooit meer vermogen leveren dan erin gaat.'],
        ['rendement = P verlies ÷ P erin × 100%', 'Dat is het deel dat verloren gaat, niet het nuttige deel.']]},
      bereken: g => 100 * g['Vermogen naar het achterwiel'] / (g['Vermogen naar het achterwiel'] + g['Vermogen dat verloren gaat']),
      invullen: g => `${fmt(g['Vermogen naar het achterwiel'], 1)} ÷ (${fmt(g['Vermogen naar het achterwiel'], 1)} + ${fmt(g['Vermogen dat verloren gaat'], 1)}) × 100%`,
      fouten: [[g => 100 * g['Vermogen naar het achterwiel'] / g['Vermogen dat verloren gaat'], 'Je deelt door het verlies. Deel door het vermogen dat erin gaat: eruit plus verlies.']],
      tol: 0.01, absTol: 0.3, geldig: (g, p, a) => a > 0 && a <= 100
    }]
  },
  naaf: {
    velden: {mode: 'Versnelling', rpm: 'Toerental erin', torque: 'Draaikracht erin'},
    namen: {'Uitgaand toerental': 'Toerental eruit', 'Uitgaand koppel': 'Draaikracht eruit'},
    metingen: ['Uitgaand toerental', 'Uitgaand koppel'],
    wijs: ['Ringwiel', 'Planeetdrager', 'Planeetwielen'],
    waarom: {'mode:Toerental eruit': 'In de stand Hoog draait de uitgang sneller dan de ingang. In Laag draait hij langzamer.',
      'mode:Draaikracht eruit': 'Wat je wint aan toerental, verlies je aan draaikracht. Het vermogen blijft bijna gelijk.'},
    reken: [{
      id: 'hoog', niveau: 0, doel: 'Toerental eruit', eenheid: 'omw/min', digits: 0,
      gegeven: ['rpm'], kies: (rng, p) => ({...p, mode: 'Hoog'}),
      vraag: () => 'De naaf staat in de stand <b>Hoog</b>. De uitgang draait dan 4/3 keer zo snel als de ingang. Bereken het toerental eruit.',
      formule: {juist: 'n eruit = n erin × 4/3', fout: [['n eruit = n erin × 3/4', 'Dat is de stand Laag. In Hoog draait de uitgang sneller.'], ['n eruit = n erin + 4/3', 'Een verhouding is een keer-som, geen plus-som.']]},
      bereken: g => g.rpm * 4 / 3,
      invullen: g => `${fmt(g.rpm, 0)} × 4 ÷ 3`,
      fouten: [[g => g.rpm * 3 / 4, 'Dat is de stand Laag. In Hoog vermenigvuldig je met 4/3.']],
      tol: 0.01, absTol: 1, geldig: (g, p, a) => a > 10
    }, {
      id: 'laag', niveau: 0, doel: 'Toerental eruit', eenheid: 'omw/min', digits: 0,
      gegeven: ['rpm'], kies: (rng, p) => ({...p, mode: 'Laag'}),
      vraag: () => 'De naaf staat in de stand <b>Laag</b>. De uitgang draait dan 3/4 keer zo snel als de ingang. Bereken het toerental eruit.',
      formule: {juist: 'n eruit = n erin × 3/4', fout: [['n eruit = n erin × 4/3', 'Dat is de stand Hoog. In Laag draait de uitgang langzamer.'], ['n eruit = n erin − 3/4', 'Een verhouding is een keer-som, geen min-som.']]},
      bereken: g => g.rpm * 0.75,
      invullen: g => `${fmt(g.rpm, 0)} × 3 ÷ 4`,
      fouten: [[g => g.rpm * 4 / 3, 'Dat is de stand Hoog. In Laag vermenigvuldig je met 3/4.']],
      tol: 0.01, absTol: 1, geldig: (g, p, a) => a > 10
    }],
    vragen: [
      eigen('naaf-direct', 'kijk', {mode: 'Direct'}, 'De naaf staat in de stand <b>Direct</b>. Kijk naar de tandwielen in het beeld.', 'Wat doen de tandwielen?',
        'Ze draaien allemaal samen rond, als één blok', [['Het zonnewiel draait het snelst', 'In Direct koppelt de naaf alles aan elkaar. Niets draait sneller dan de rest.'], ['Alleen het ringwiel draait', 'In Direct draaien ook de drager en de planeetwielen mee.']],
        {hint: 'Direct betekent: de naaf geeft het toerental onveranderd door.', uitleg: 'In Direct is erin en eruit even snel.'}),
      eigen('naaf-zon', 'kijk', {mode: 'Laag'}, 'In de standen Laag en Hoog staat één tandwiel stil.', 'Welk tandwiel staat stil?',
        'Het zonnewiel in het midden', [['Het ringwiel aan de buitenkant', 'Het ringwiel draait juist mee; het is in- of uitgang.'], ['De planeetdrager', 'De drager draait mee; hij is in- of uitgang.']],
        {hint: 'Zoek het tandwiel dat in het midden zit.', uitleg: 'Het vaste zonnewiel zorgt ervoor dat de planeetwielen eromheen rollen.'})
    ]
  },
  vrijloop: {
    velden: {mode: 'Wat de fietser doet', type: 'Soort mechanisme', engagement: 'Aantal pakpunten per rondje', rpm: 'Toerental'},
    namen: {'Maximale vrije slag': 'Grootste speling voordat de pallen pakken', 'Relatief toerental': 'Snelheidsverschil tussen wiel en cassette', 'Klikken per seconde': 'Aantal klikjes per seconde'},
    wijs: ['Ratelring', 'Vrijlooplichaam', 'Geveerde pallen'],
    reken: [{
      id: 'speling', niveau: 0, doel: 'Grootste speling voordat de pallen pakken', eenheid: '°', digits: 1,
      gegeven: ['engagement'],
      vraag: () => 'Een rondje is 360°. Bereken hoe ver je de pedalen hooguit kunt draaien voordat de pallen weer pakken.',
      formule: {juist: 'speling = 360° ÷ aantal pakpunten', fout: [['speling = 360° × aantal pakpunten', 'Meer pakpunten geeft juist minder speling. Je moet delen.'], ['speling = aantal pakpunten ÷ 360°', 'Je deelt andersom. Verdeel het hele rondje over de pakpunten.']]},
      bereken: g => 360 / g.engagement,
      invullen: g => `360 ÷ ${fmt(g.engagement, 0)}`,
      tol: 0.02, absTol: 0.1
    }, {
      id: 'klikjes', niveau: 1, doel: 'Aantal klikjes per seconde', eenheid: 'Hz', digits: 1,
      gegeven: ['engagement', 'rpm'], kies: (rng, p) => ({...p, mode: 'Uitrollen'}),
      vraag: () => 'Je rolt uit: het wiel draait, je trapt niet. Elk pakpunt geeft één klikje. Bereken het aantal klikjes per seconde.',
      formule: {juist: 'klikjes per s = pakpunten × toerental ÷ 60', fout: [['klikjes per s = pakpunten × toerental', 'Het toerental is per minuut. Deel door 60 voor per seconde.'], ['klikjes per s = toerental ÷ pakpunten', 'Elk rondje geeft zoveel klikjes als er pakpunten zijn. Vermenigvuldig dus.']]},
      bereken: g => g.engagement * g.rpm / 60,
      invullen: g => `${fmt(g.engagement, 0)} × ${fmt(g.rpm, 0)} ÷ 60`,
      tol: 0.02, absTol: 0.1
    }],
    vragen: [
      eigen('vrij-uitrollen', 'kijk', {mode: 'Uitrollen'}, 'Je stopt met trappen, maar de fiets rijdt nog. Kijk naar de pallen.', 'Wat doen de pallen?',
        'Ze glijden over de schuine kant van de tanden', [['Ze zitten vast tegen de steile kant', 'Dat gebeurt als je trapt. Dan nemen de pallen het wiel mee.'], ['Ze klappen uit de naaf', 'De pallen blijven in de naaf. Een veertje duwt ze steeds terug.']],
        {hint: 'Luister naar een fiets die uitrolt. Waar komt het tikken vandaan?', uitleg: 'Het tikken bij uitrollen komt van de pallen die over de tanden springen.'}),
      eigen('vrij-trappen', 'kijk', {mode: 'Aandrijven'}, 'Je trapt de fiets vooruit.', 'Hoeveel klikjes hoor je?',
        'Geen: de pallen nemen het wiel mee', [['Veel: de pallen springen over de tanden', 'Dat is bij uitrollen. Bij trappen staan de pallen vast.'], ['Eén klik per traprondje', 'Bij trappen draaien cassette en wiel samen. Er glijdt niets.']],
        {hint: 'Draaien de cassette en het wiel bij trappen even snel of niet?', uitleg: 'Bij aandrijven draaien cassette en naaf even snel.'}),
      eigen('vrij-achteruit', 'voorspel', {mode: 'Achteruit trappen'}, 'Je trapt achteruit terwijl je stilstaat met het wiel van de grond.', 'Draait het wiel mee achteruit?',
        'Nee, de pallen glijden en het wiel blijft staan', [['Ja, het wiel draait mee achteruit', 'Een vrijloop pakt maar in één richting. Achteruit glijden de pallen weg.'], ['Ja, maar langzamer', 'Er is achteruit geen verbinding tussen cassette en wiel.']],
        {hint: 'Een vrijloop werkt als een ratel: in één richting pakt hij, in de andere niet.', uitleg: 'Daarom kun je bij een fiets met vrijloop achteruit trappen zonder dat de fiets achteruit gaat.'})
    ]
  },
  remmen: {
    velden: {lever: 'Kracht van je hand op de remgreep', type: 'Soort rem', wet: 'Weg', speed: 'Snelheid bij het begin', mass: 'Massa van fiets en fietser', share: 'Deel van de remkracht op het voorwiel'},
    namen: {'Gewicht op voorwiel': 'Deel van het gewicht op het voorwiel', 'Remkracht werkelijk': 'Remkracht'},
    metingen: ['Vertraging', 'Remweg', 'Gewicht op voorwiel', 'Remkracht werkelijk'],
    wijs: ['Velgflank', 'Remschijf', 'Remblok', 'Remkabel', 'Vloeistofdruk'],
    waarom: {'wet:Remweg': 'Op een natte weg glijden band en remblok makkelijker. Je remt minder hard, dus de remweg wordt langer.',
      'speed:Remweg': 'Twee keer zo snel geeft vier keer zo veel bewegingsenergie. De remweg groeit dus sterk.',
      'lever:Vertraging': 'Meer handkracht duwt de remblokken harder aan. Je remt sneller af, tot de band gaat slippen.'},
    hints: {speed: 'Denk aan de bewegingsenergie. Die hangt af van de snelheid in het kwadraat.'},
    reken: [{
      id: 'remkracht', niveau: 0, doel: 'Remkracht', eenheid: 'N', digits: 0,
      gegeven: ['mass', 'Vertraging'],
      vraag: () => 'Bereken de remkracht. Vertraging is hoeveel m/s je snelheid elke seconde afneemt.',
      formule: {juist: 'F = m × a', fout: [['F = m ÷ a', 'Een grotere vertraging vraagt meer kracht, niet minder. Vermenigvuldig massa en vertraging.'], ['F = m × g', 'Dat is het gewicht van fiets en fietser, niet de remkracht.']]},
      bereken: g => g.mass * g.Vertraging,
      invullen: g => `${fmt(g.mass, 0)} × ${fmt(g.Vertraging, 1)}`,
      fouten: [[g => g.mass * 9.81, 'Dat is het gewicht (m × g). Voor de remkracht gebruik je de vertraging.']],
      tol: 0.03, geldig: (g, p, a) => a > 20
    }, {
      id: 'remweg', niveau: 1, doel: 'Remweg', eenheid: 'm', digits: 1,
      gegeven: ['speed', 'Vertraging'],
      vraag: () => 'Bereken de remweg. Reken de snelheid eerst om naar m/s.',
      formule: {juist: 's = v² ÷ (2 × a)', fout: [['s = v ÷ a', 'Dat geeft de remtijd in seconden, niet de afstand.'], ['s = v² × 2 × a', 'Een grotere vertraging geeft een kortere remweg. Je moet delen door 2a.']]},
      bereken: g => (g.speed / 3.6) ** 2 / (2 * g.Vertraging),
      invullen: g => `(${fmt(g.speed, 0)} ÷ 3,6)² ÷ (2 × ${fmt(g.Vertraging, 1)})`,
      fouten: [[g => g.speed ** 2 / (2 * g.Vertraging), 'Je rekent met km/h. Deel de snelheid eerst door 3,6.'],
        [g => (g.speed / 3.6) / g.Vertraging, 'Dat is de remtijd. Voor de afstand gebruik je v² ÷ (2a).']],
      tol: 0.04, geldig: (g, p, a) => g.Vertraging > 0.5
    }]
  },
  'elektrische-fiets': {
    velden: {assist: 'Ondersteuningsstand', motor: 'Plek van de motor', sensor: 'Soort sensor', pedal: 'Draaikracht van je benen', rpm: 'Trapsnelheid', speed: 'Snelheid', battery: 'Accu-inhoud', grade: 'Helling van de weg'},
    namen: {'Accuvermogen': 'Vermogen uit de accu', 'Vermogen nodig': 'Vermogen nodig om te rijden', 'Rekenbereik bij deze instelling': 'Afstand op een volle accu'},
    metingen: ['Motorvermogen', 'Accuvermogen', 'Vermogen nodig', 'Rekenbereik bij deze instelling'],
    wijs: ['Accu', 'Regelaar', 'Middenmotor', 'Naafmotor', 'Koppelsensor', 'Rotatiesensor'],
    waarom: {'grade:Vermogen nodig om te rijden': 'Bergop til je jezelf en de fiets omhoog. Dat kost extra vermogen.',
      'battery:Afstand op een volle accu': 'Een grotere accu bevat meer energie. Bij hetzelfde verbruik kom je verder.'},
    reken: [{
      id: 'bereik', niveau: 1, doel: 'Afstand op een volle accu', eenheid: 'km', digits: 0,
      gegeven: ['speed', 'battery', 'Vermogen uit de accu'],
      vraag: () => 'Hoe ver kom je met een volle accu? Deel eerst de accu-inhoud door het vermogen: dan weet je hoeveel uur je kunt rijden.',
      formule: {juist: 'afstand = snelheid × accu-inhoud ÷ vermogen', fout: [['afstand = accu-inhoud ÷ vermogen', 'Dat is de rijtijd in uren. Vermenigvuldig nog met de snelheid.'], ['afstand = snelheid × vermogen ÷ accu-inhoud', 'Meer vermogen uit de accu geeft juist een kortere afstand. Je deelt andersom.']]},
      bereken: g => g.speed * g.battery / g['Vermogen uit de accu'],
      invullen: g => `${fmt(g.speed, 0)} × ${fmt(g.battery, 0)} ÷ ${fmt(g['Vermogen uit de accu'], 0)}`,
      fouten: [[g => g.battery / g['Vermogen uit de accu'], 'Dat is de rijtijd in uren. Vermenigvuldig met de snelheid.']],
      tol: 0.04, absTol: 1, geldig: (g, p, a) => g['Vermogen uit de accu'] > 20 && g.speed > 3 && a < 400
    }]
  },
  dynamica: {
    velden: {speed: 'Snelheid', radius: 'Straal van de bocht', mass: 'Massa van fiets en fietser', height: 'Hoogte van het zwaartepunt', wet: 'Weg', trail: 'Naloop van het voorwiel'},
    namen: {'Helling': 'Schuine stand van de fiets', 'Middelpuntzoekende kracht': 'Zijwaartse kracht van de band', 'Benutting bandengrip': 'Deel van de grip dat je gebruikt'},
    metingen: ['Helling', 'Middelpuntzoekende kracht', 'Benutting bandengrip'],
    waarom: {'speed:Schuine stand van de fiets': 'Sneller door dezelfde bocht vraagt meer zijwaartse kracht. Je moet dan schuiner hangen.',
      'radius:Schuine stand van de fiets': 'Een ruimere bocht is minder scherp. Je hoeft minder schuin te hangen.',
      'wet:Deel van de grip dat je gebruikt': 'Op een natte weg heeft de band minder grip. Dezelfde bocht gebruikt dan een groter deel van de grip.'},
    reken: [{
      id: 'zijkracht', niveau: 1, doel: 'Zijwaartse kracht van de band', eenheid: 'N', digits: 0,
      gegeven: ['mass', 'speed', 'radius'],
      vraag: () => 'Bereken de zijwaartse kracht die de band op de fiets geeft in deze bocht. Reken de snelheid eerst om naar m/s.',
      formule: {juist: 'F = m × v² ÷ r', fout: [['F = m × v ÷ r', 'De snelheid staat in het kwadraat: twee keer zo snel vraagt vier keer zoveel kracht.'], ['F = m × v² × r', 'Een ruimere bocht vraagt minder kracht. Je moet delen door de straal.']]},
      bereken: g => g.mass * (g.speed / 3.6) ** 2 / g.radius,
      invullen: g => `${fmt(g.mass, 0)} × (${fmt(g.speed, 0)} ÷ 3,6)² ÷ ${fmt(g.radius, 0)}`,
      fouten: [[g => g.mass * g.speed ** 2 / g.radius, 'Je rekent met km/h. Deel de snelheid eerst door 3,6.']],
      tol: 0.03, geldig: (g, p, a) => a > 5
    }],
    vragen: [
      eigen('bocht-massa', 'voorspel', {}, 'Een zware en een lichte fietser rijden even snel door dezelfde bocht.', 'Wie hangt het schuinst?',
        'Ze hangen allebei even schuin', [['De zware fietser', 'De zware fietser heeft meer zijwaartse kracht nodig, maar wordt ook harder omlaag getrokken. Dat heft elkaar op.'], ['De lichte fietser', 'Een lichte fietser heeft minder kracht nodig, maar ook minder gewicht. De verhouding blijft gelijk.']],
        {hint: 'Zowel de zijwaartse kracht als het gewicht hangen af van de massa. Wat gebeurt er met hun verhouding?', uitleg: 'De schuine stand hangt alleen af van snelheid en straal van de bocht.'})
    ]
  },
  rijweerstand: {
    tijd: 0,
    velden: {wind: 'Tegenwind (min = meewind)', speed: 'Snelheid', mass: 'Massa van fiets en fietser', posture: 'Houding', height: 'Hoogte van de heuvel'},
    namen: {'Hellingsweerstand': 'Kracht door de helling', 'Trapvermogen nodig': 'Vermogen dat je moet trappen'},
    metingen: ['Luchtweerstand', 'Rolweerstand', 'Hellingsweerstand', 'Trapvermogen nodig'],
    waarom: {'posture:Luchtweerstand': 'Als je dieper buigt, raakt minder lucht je voorkant. De luchtweerstand wordt kleiner.',
      'wind:Luchtweerstand': 'Tegenwind voelt als harder fietsen: de lucht botst sneller tegen je aan.',
      'mass:Rolweerstand': 'Een zwaardere fiets drukt de banden meer in. Dat geeft meer rolweerstand.'},
    reken: [{
      id: 'vermogen', niveau: 1, doel: 'Vermogen dat je moet trappen', eenheid: 'W', digits: 0,
      gegeven: ['Luchtweerstand', 'Rolweerstand', 'Kracht door de helling', 'speed'],
      vraag: () => 'Tel de drie weerstanden op. Bereken dan het vermogen dat je moet trappen. Reken de snelheid om naar m/s.',
      formule: {juist: 'P = F totaal × v', fout: [['P = F totaal ÷ v', 'Sneller fietsen kost meer vermogen, niet minder. Vermenigvuldig kracht en snelheid.'], ['P = F totaal × v²', 'Vermogen is kracht keer snelheid, zonder kwadraat.']]},
      bereken: g => (g.Luchtweerstand + g.Rolweerstand + g['Kracht door de helling']) * g.speed / 3.6,
      invullen: g => `(${fmt(g.Luchtweerstand, 1)} + ${fmt(g.Rolweerstand, 1)} + ${fmt(g['Kracht door de helling'], 1)}) × ${fmt(g.speed, 0)} ÷ 3,6`,
      fouten: [[g => (g.Luchtweerstand + g.Rolweerstand + g['Kracht door de helling']) * g.speed, 'Je rekent met km/h. Deel de snelheid eerst door 3,6.']],
      tol: 0.04, absTol: 3, geldig: (g, p, a) => a > 10
    }],
    vragen: [
      eigen('rij-meewind', 'kijk', {wind: -30, speed: 15}, 'Je fietst 15 km/h met 30 km/h wind in je rug.', 'Wat doet de lucht met je fiets?',
        'De lucht duwt je vooruit', [['De lucht remt je af', 'De wind gaat sneller dan jij. Hij duwt dus van achteren.'], ['De lucht doet niets', 'Er is wel een luchtkracht: de wind is sneller dan jij.']],
        {hint: 'Vergelijk de snelheid van de wind met jouw snelheid.', uitleg: 'Bij sterke meewind wordt de luchtweerstand negatief: een duw in je rug.'}),
      eigen('rij-snel', 'kijk', {wind: 0, speed: 45, height: 0, posture: 'Rechtop'}, 'Je fietst rechtop 45 km/h op een vlakke weg zonder wind.', 'Welke weerstand is het grootst?',
        'De luchtweerstand', [['De rolweerstand', 'De rolweerstand hangt bijna niet van de snelheid af. Bij hoge snelheid is hij klein vergeleken met de lucht.'], ['De kracht door de helling', 'De weg is vlak. Dan is er geen kracht door de helling.']],
        {hint: 'Welke weerstand groeit het hardst als je sneller gaat?', uitleg: 'De luchtweerstand groeit met de snelheid in het kwadraat. Bij hoge snelheid is hij veruit het grootst.'})
    ]
  },
  trapfrequentie: {
    tijd: 0.3,
    velden: {front: 'Aantal tanden voor', rear: 'Aantal tanden achter', speed: 'Snelheid', grade: 'Helling', mass: 'Massa van fiets en fietser', crank: 'Lengte van de trapper'},
    namen: {'Verzet': 'Afstand per traprondje (verzet)', 'Trapvermogen': 'Vermogen dat je moet trappen', 'Gemiddelde pedaalkracht': 'Gemiddelde kracht op het pedaal'},
    metingen: ['Trapfrequentie', 'Verzet', 'Trapvermogen', 'Gemiddelde pedaalkracht'],
    waarom: {'rear:Trapfrequentie': 'Met meer tanden achter kom je per traprondje minder ver. Voor dezelfde snelheid moet je dus sneller rondtrappen.',
      'front:Trapfrequentie': 'Met meer tanden voor kom je per traprondje verder. Voor dezelfde snelheid hoef je minder snel rond te trappen.',
      'rear:Vermogen dat je moet trappen': 'De snelheid en de weerstand veranderen niet. Het vermogen dus ook niet.',
      'crank:Gemiddelde kracht op het pedaal': 'Een langere trapper is een langere hefboom. Je hebt dan minder kracht nodig.'},
    hints: {rear: 'De snelheid blijft gelijk. Hoe ver kom je nu per traprondje?', front: 'De snelheid blijft gelijk. Hoe ver kom je nu per traprondje?'},
    reken: [{
      id: 'verzet', niveau: 0, doel: 'Afstand per traprondje (verzet)', eenheid: 'm', digits: 2,
      gegeven: ['front', 'rear'],
      vraag: () => 'Hoeveel meter kom je vooruit in één traprondje? De omtrek van het wiel is 2,1 m.',
      formule: {juist: 'verzet = tanden voor ÷ tanden achter × omtrek', fout: [
        ['verzet = tanden achter ÷ tanden voor × omtrek', 'Je deelt andersom. Een groot voorblad brengt je juist verder.'],
        ['verzet = tanden voor ÷ tanden achter', 'Dat zijn de rondjes van het wiel. Vermenigvuldig nog met de omtrek.']]},
      bereken: g => g.front / g.rear * 2.1,
      invullen: g => `${fmt(g.front, 0)} ÷ ${fmt(g.rear, 0)} × 2,1`,
      fouten: [[g => g.front / g.rear, 'Dit is het aantal rondjes van het wiel. Doe dit nog keer de omtrek van 2,1 m.']],
      tol: 0.02, absTol: 0.03
    }, {
      id: 'cadans', niveau: 1, doel: 'Trapfrequentie', eenheid: 'omw/min', digits: 0,
      gegeven: ['speed', 'Afstand per traprondje (verzet)'],
      vraag: () => 'Bereken hoeveel traprondjes je per minuut maakt. Reken de snelheid eerst om naar meter per minuut.',
      formule: {juist: 'trapfrequentie = meter per minuut ÷ verzet', fout: [
        ['trapfrequentie = meter per minuut × verzet', 'Met een groot verzet hoef je juist minder vaak rond. Je moet delen.'],
        ['trapfrequentie = verzet ÷ meter per minuut', 'Je deelt andersom. Hoe vaak past het verzet in de afstand van één minuut?']]},
      bereken: g => g.speed * 1000 / 60 / g['Afstand per traprondje (verzet)'],
      invullen: g => `(${fmt(g.speed, 0)} × 1000 ÷ 60) ÷ ${fmt(g['Afstand per traprondje (verzet)'], 2)}`,
      fouten: [[g => g.speed / 3.6 / g['Afstand per traprondje (verzet)'], 'Dit is het aantal rondjes per seconde. Vermenigvuldig met 60.']],
      tol: 0.03, absTol: 1
    }],
    vragen: [
      eigen('trap-boven', 'kijk', {}, 'Je trapper staat precies boven in de cirkel. Je duwt recht omlaag.', 'Hoeveel draaikracht levert dat op?',
        'Bijna niets', [['De meeste draaikracht', 'De kracht wijst dan recht naar de trapas. Zo draait er niets.'], ['Evenveel als halverwege', 'Halverwege staat de trapper vlak naar voren. Dan werkt je kracht op de volle hefboom.']],
        {hint: 'Welke kant moet de trapper boven in de cirkel op? En welke kant duw jij op?', uitleg: 'Halverwege de slag naar beneden levert dezelfde duw de meeste draaikracht.'}),
      eigen('trap-klim', 'voorspel', {grade: 6, speed: 12, front: 44, rear: 14}, 'Je fietst met een zwaar verzet een steile helling op. Je snelheid blijft gelijk en je schakelt naar een groter tandwiel achter.', 'Wat merk je?',
        'Je trapt sneller, met minder kracht', [['Je trapt langzamer, met minder kracht', 'Bij dezelfde snelheid kom je nu per rondje minder ver. Je moet dus vaker rond.'], ['Je trapt sneller, met meer kracht', 'Het vermogen blijft gelijk. Vaker rond betekent dan minder kracht per rondje.']],
        {hint: 'Vermogen = draaikracht × draaisnelheid. Het vermogen blijft gelijk.', uitleg: 'Je ruilt kracht voor draaisnelheid.', na: {params: {rear: 30}, t: 0.3, tekst: 'Getest met het model: vergelijk de trapfrequentie en de kracht op het pedaal.'}})
    ]
  }
};
