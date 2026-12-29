// Oefenvragen voor Oefenen op het model (zie ../oefenen/LEESMIJ.md en ../oefenen/adapter-werkbank.js).
// Namen in gewone taal: velden = schuiven en keuzes, namen = meetwaarden (alleen in Oefenen).
import {keuzeStap, fmt} from '../oefenen/motor.js';

const eigen = (id, stap, params, vraag, groot, goed, fout, extra = {}) => ({
  id, stap, soort: stap === 'kijk' ? 'begrip-model' : 'voorspel', niveau: extra.niveau ?? 0,
  maak: (rng, ctx) => ({tag: extra.tag ?? (stap === 'kijk' ? 'kijk en leg uit' : 'voorspel'), vraag, groot, params: {...ctx.standaard, ...params}, dek: extra.dek ?? [],
    na: extra.na && {...extra.na, params: {...ctx.standaard, ...params, ...extra.na.params}}, stappen: [keuzeStap(extra.titel ?? 'Kies het goede antwoord', extra.instructie ?? 'Kijk naar het beeld en kies één antwoord.', goed, fout,
      {hint: extra.hint, goedTekst: extra.uitleg})]})
});

export const oefenvragen = {
  'elektrische-tractie': {
    velden: {command: 'Gas geven (+) of elektrisch remmen (−)', speed: 'Snelheid', adhesion: 'Grip tussen wiel en spoor', accept: 'Deel van de remenergie dat het net opneemt'},
    namen: {'Trekkracht (+) / remkracht (−)': 'Trek- of remkracht', 'Netvermogen (+ opname)': 'Vermogen uit de bovenleiding', 'Teruggeleverd': 'Vermogen terug naar het net'},
    metingen: ['Trekkracht (+) / remkracht (−)', 'Vermogen aan het wiel', 'Netvermogen (+ opname)', 'Teruggeleverd'],
    waarom: {'adhesion:Trek- of remkracht': 'Met weinig grip gaan de wielen slippen. De trein kan dan minder hard trekken.',
      'speed:Vermogen aan het wiel': 'Vermogen is kracht keer snelheid. Bij dezelfde kracht en een hogere snelheid levert de motor meer vermogen.'},
    reken: [{
      id: 'wielvermogen', niveau: 1, doel: 'Vermogen aan het wiel', eenheid: 'kW', digits: 0,
      gegeven: ['Trek- of remkracht', 'speed'],
      vraag: () => 'Bereken het vermogen aan het wiel. Reken de snelheid eerst om naar m/s. kN × m/s geeft kW.',
      formule: {juist: 'P = F × v', fout: [['P = F ÷ v', 'Sneller rijden met dezelfde kracht kost meer vermogen. Vermenigvuldig dus.'], ['P = F × v²', 'Vermogen is kracht keer snelheid, zonder kwadraat.']]},
      bereken: g => Math.abs(g['Trek- of remkracht']) * g.speed / 3.6,
      invullen: g => `${fmt(Math.abs(g['Trek- of remkracht']), 1)} × ${fmt(g.speed, 0)} ÷ 3,6`,
      fouten: [[g => Math.abs(g['Trek- of remkracht']) * g.speed, 'Je rekent met km/h. Deel de snelheid eerst door 3,6.']],
      tol: 0.03, absTol: 5, geldig: (g, p, a) => g.speed >= 10 && a > 50
    }],
    vragen: [
      eigen('tractie-stil', 'kijk', {speed: 0, command: 100}, 'De trein staat stil. De machinist geeft vol gas.', 'Hoeveel vermogen gaat er naar de wielen?',
        'Nul: de trein beweegt nog niet', [['Het maximale vermogen', 'De motor duwt wel hard, maar zonder beweging wordt er geen arbeid verricht.'], ['De helft van het maximum', 'Bij stilstand is de snelheid nul. Kracht keer nul is nul.']],
        {hint: 'Vermogen aan het wiel = kracht × snelheid. Hoe groot is de snelheid nu?', uitleg: 'Bij het wegrijden is de kracht groot, maar het vermogen begint bij nul.'}),
      eigen('tractie-remmen', 'kijk', {speed: 100, command: -80}, 'De trein remt elektrisch. De motoren werken nu als dynamo.', 'Waar gaat de energie heen?',
        'Terug de bovenleiding in, of naar een remweerstand', [['Naar de remblokken', 'Bij elektrisch remmen raken de remblokken het wiel niet. De motor remt.'], ['Nergens heen, de energie verdwijnt', 'Energie verdwijnt nooit. Ze wordt omgezet in elektrische energie of warmte.']],
        {hint: 'Een motor die wordt rondgedraaid, werkt als dynamo.', uitleg: 'Zo kan een trein energie terugwinnen bij het remmen.'})
    ]
  },
  'diesel-elektrisch': {
    velden: {load: 'Gevraagd vermogen', power: 'Vermogen van de dieselmotor', speed: 'Snelheid'},
    namen: {'Generator levert': 'Vermogen uit de generator', 'Tank naar wiel': 'Rendement van tank tot wiel'},
    metingen: ['Generator levert', 'Trekkracht', 'Dieselverbruik', 'Tank naar wiel'],
    waarom: {'load:Dieselverbruik': 'Meer vermogen vragen betekent meer brandstof verbranden.'},
    vragen: [
      eigen('diesel-keten', 'kijk', {}, 'Volg de energie in het beeld van de tank naar het wiel.', 'Welke volgorde klopt?',
        'Dieselmotor → generator → tractiemotor → wiel', [['Dieselmotor → wiel → generator', 'De dieselmotor drijft de wielen niet zelf aan. Hij draait een generator.'], ['Generator → dieselmotor → wiel', 'De generator maakt stroom. Hij moet eerst aangedreven worden door de dieselmotor.']],
        {hint: 'De dieselmotor zit niet met een as aan de wielen vast. Wat zit er tussen?', uitleg: 'Bij een diesel-elektrische locomotief zit er elektriciteit tussen motor en wiel.'})
    ]
  },
  spoorvoeding: {
    velden: {trains: 'Aantal treinen', system: 'Soort spanning', length: 'Afstand tot het onderstation', demand: 'Vermogen per trein'},
    namen: {'Totale stroom': 'Stroom door de bovenleiding', 'Verlies in aanvoer en retour': 'Vermogen dat verloren gaat in de draden'},
    metingen: ['Spanning bij de trein', 'Spanningsverlies', 'Totale stroom', 'Verlies in aanvoer en retour'],
    waarom: {'length:Spanningsverlies': 'Een langere draad heeft meer weerstand. Daardoor gaat er meer spanning verloren.',
      'trains:Stroom door de bovenleiding': 'Elke trein vraagt stroom. Met meer treinen loopt er meer stroom door de draad.'},
    reken: [{
      id: 'verlies', niveau: 0, doel: 'Spanningsverlies', eenheid: 'V', digits: 0,
      gegeven: ['Spanning bij de trein'], kies: (rng, p) => ({...p, system: '1,5 kV DC · hoofdrailnet'}),
      vraag: () => 'Het onderstation levert 1500 V. Bereken hoeveel spanning onderweg verloren gaat.',
      formule: {juist: 'verlies = 1500 V − spanning bij de trein', fout: [['verlies = spanning bij de trein − 1500 V', 'Dan krijg je een negatief getal. De trein krijgt minder spanning dan het onderstation levert.'], ['verlies = 1500 V + spanning bij de trein', 'Het verlies is het verschil, dus een min-som.']]},
      bereken: g => 1500 - g['Spanning bij de trein'],
      invullen: g => `1500 − ${fmt(g['Spanning bij de trein'], 0)}`,
      tol: 0.01, absTol: 2, geldig: (g, p, a) => a > 5
    }]
  },
  luchtrem: {
    tijd: 20, start: {mode: 1},
    velden: {mode: 'Stand van de remkraan', length: 'Lengte van de trein', diameter: 'Diameter van de remcilinder'},
    namen: {'Leidingdruk voor': 'Luchtdruk in de leiding voorin', 'Leidingdruk achter': 'Luchtdruk in de leiding achterin', 'Cilinderdruk achter': 'Druk in de remcilinder achterin',
      'Reservoir achter': 'Druk in het reservoir achterin', 'Zuigerkracht achter': 'Kracht van de remzuiger achterin'},
    wijs: ['Compressor', 'Hoofdreservoir', 'Doorgaande remleiding', 'Verdeelklep', 'Remcilinder'],
    waarom: {'mode:Druk in de remcilinder achterin': 'Bij deze rem betekent minder druk in de leiding: harder remmen. De verdeelklep laat dan lucht uit het reservoir naar de remcilinder.',
      'diameter:Kracht van de remzuiger achterin': 'Een grotere zuiger heeft meer oppervlak. Dezelfde druk geeft dan meer kracht.'},
    reken: [{
      id: 'zuigerkracht', niveau: 1, doel: 'Kracht van de remzuiger achterin', eenheid: 'kN', digits: 1,
      gegeven: ['Druk in de remcilinder achterin', 'diameter'], kies: (rng, p) => ({...p, mode: 'Noodremmen'}),
      vraag: () => 'Bereken de kracht van de remzuiger. 1 bar = 10 N per cm². Reken de diameter om naar cm.',
      formule: {juist: 'F = p × A', fout: [['F = p ÷ A', 'Een grotere zuiger geeft meer kracht. Vermenigvuldig druk en oppervlak.'], ['F = p × d', 'Gebruik het oppervlak van de zuiger, niet de diameter.']]},
      bereken: g => g['Druk in de remcilinder achterin'] * 10 * Math.PI / 4 * (g.diameter / 10) ** 2 / 1000,
      invullen: g => `${fmt(g['Druk in de remcilinder achterin'], 2)} × 10 × π/4 × (${fmt(g.diameter / 10, 1)})² ÷ 1000`,
      fouten: [[g => g['Druk in de remcilinder achterin'] * 10 * Math.PI * (g.diameter / 10) ** 2 / 1000, 'Je rekent met de diameter als straal. A = π/4 × d², of π × r² met r = d ÷ 2.']],
      tol: 0.03, geldig: (g, p, a) => a > 1
    }],
    vragen: [
      eigen('luchtrem-veilig', 'kijk', {mode: 'Lossen'}, 'Stel: de remleiding breekt en de lucht ontsnapt.', 'Wat doet de trein?',
        'Hij remt vanzelf', [['Hij rijdt gewoon door', 'Bij deze rem betekent lage druk in de leiding: remmen. Een lek zorgt dus voor remmen.'], ['De remmen gaan los', 'Lossen gebeurt juist als de leiding vol lucht staat.']],
        {hint: 'Remt de trein bij hoge of bij lage druk in de leiding?', uitleg: 'Zo is de luchtrem veilig: bij een breuk staat de trein stil.'})
    ]
  },
  'wiel-rail': {
    velden: {offset: 'Zijwaartse verschuiving van het wielstel', conicity: 'Schuinte van het wielprofiel', radius: 'Straal van de bocht', surface: 'Toestand van het spoor',
      sand: 'Zand strooien', force: 'Gevraagde trekkracht per as', axle: 'Gewicht per as'},
    namen: {'Adhesiegrens': 'Grootste trekkracht zonder slippen', 'Vraag boven adhesiegrens': 'Trekkracht die doorslipt', 'Rolstraal rechts − links': 'Verschil in rolstraal rechts en links'},
    metingen: ['Adhesiegrens', 'Vraag boven adhesiegrens', 'Rolstraal rechts − links'],
    wijs: ['Wielprofiel', 'Spoorstaaf', 'Zand'],
    waarom: {'surface:Grootste trekkracht zonder slippen': 'Op een glad of nat spoor is er minder grip. De wielen slippen dan al bij een kleinere kracht.',
      'sand:Grootste trekkracht zonder slippen': 'Zand tussen wiel en spoor geeft meer grip.',
      'axle:Grootste trekkracht zonder slippen': 'Hoe zwaarder het wiel op de rail drukt, hoe meer grip.'},
    hints: {surface: 'Denk aan fietsen op natte bladeren in de herfst.'},
    vragen: [
      eigen('herfst', 'voorspel', {surface: 'Glad', sand: 'Uit', force: 40}, 'Het is herfst. Er ligt een laagje blad op het spoor. De trein moet optrekken.', 'Wat helpt het meest tegen slippen?',
        'Zand tussen wiel en spoor strooien', [['Harder gas geven', 'Meer kracht vragen dan de grip toelaat, laat de wielen juist harder slippen.'], ['De trein lichter maken', 'Een lichtere trein drukt minder hard op de rail. Dan is er nog minder grip.']],
        {hint: 'Zoek in het beeld het onderdeel dat de grip groter maakt.', uitleg: 'Treinen hebben daarom zandstrooiers voor de wielen.'}),
      eigen('wiel-bocht', 'kijk', {offset: 4}, 'In een bocht schuift het wielstel naar buiten. De wielen zijn een beetje schuin (conisch).', 'Wat gebeurt er met het buitenste wiel?',
        'Het rolt op een grotere straal en legt meer afstand af', [['Het draait sneller rond dan het binnenste wiel', 'Beide wielen zitten vast aan één as. Ze draaien even snel rond.'], ['Het komt los van de rail', 'Het wiel blijft op de rail. Alleen het contactpunt verschuift.']],
        {hint: 'Beide wielen zitten aan dezelfde as. Wat verandert er dan wel?', uitleg: 'Zo kan een star wielstel door een bocht zonder te slippen.'})
    ]
  },
  draaistel: {
    tijd: 0,
    velden: {speed: 'Snelheid', rough: 'Hoogte van de hobbels in het spoor', load: 'Massa van de bak op het draaistel', damping: 'Sterkte van de schokdemper'},
    namen: {'Prikkelfrequentie': 'Aantal hobbels per seconde'},
    metingen: ['Prikkelfrequentie'],
    wijs: ['Wielstel', 'Primaire vering', 'Secundaire vering', 'Schokdemper'],
    reken: [{
      id: 'hobbels', niveau: 1, doel: 'Aantal hobbels per seconde', eenheid: 'Hz', digits: 2,
      gegeven: ['speed'],
      vraag: () => 'Om de 18 meter zit er een hobbel in het spoor. Bereken hoeveel hobbels de trein per seconde raakt. Reken de snelheid eerst om naar m/s.',
      formule: {juist: 'hobbels per s = v ÷ 18 m', fout: [['hobbels per s = v × 18 m', 'Hoe verder de hobbels uit elkaar liggen, hoe minder je er per seconde raakt. Deel dus.'], ['hobbels per s = 18 m ÷ v', 'Dat is de tijd tussen twee hobbels, niet het aantal per seconde.']]},
      bereken: g => g.speed / 3.6 / 18,
      invullen: g => `${fmt(g.speed, 0)} ÷ 3,6 ÷ 18`,
      fouten: [[g => g.speed / 18, 'Je rekent met km/h. Deel de snelheid eerst door 3,6.']],
      tol: 0.02, absTol: 0.02, geldig: g => g.speed >= 10
    }],
    vragen: [
      eigen('vering-trap', 'kijk', {}, 'Een draaistel heeft twee lagen vering. Kijk in het beeld.', 'Waar zit de primaire vering?',
        'Tussen het wielstel en het frame van het draaistel', [['Tussen het draaistel en de bak', 'Daar zit de secundaire vering: de tweede laag.'], ['In de wielen zelf', 'Treinwielen zijn van staal en veren niet.']],
        {hint: 'Primair betekent: eerste. Begin te tellen bij het spoor.', uitleg: 'De primaire vering vangt de eerste schokken van het spoor op.'}),
      eigen('demper', 'kijk', {}, 'Een veer alleen blijft na een hobbel lang op en neer gaan.', 'Wat doet de schokdemper?',
        'Hij remt het op en neer bewegen af', [['Hij maakt de bak hoger', 'De schokdemper draagt geen gewicht. Dat doen de veren.'], ['Hij duwt de wielen tegen de rail', 'Het gewicht van de trein drukt de wielen op de rail, niet de demper.']],
        {hint: 'Denk aan een auto zonder schokdempers: die blijft na een drempel deinen.', uitleg: 'De demper zet bewegingsenergie om in warmte.'}),
      eigen('vlak-spoor', 'voorspel', {rough: 0}, 'Het spoor is helemaal vlak, zonder hobbels.', 'Wat doet de bak?',
        'Hij beweegt niet op en neer', [['Hij blijft zacht deinen', 'Zonder hobbels krijgt de vering geen duwtje. Dan is er geen beweging.'], ['Hij trilt snel', 'Trillen ontstaat door hobbels of oneffenheden. Die zijn er nu niet.']],
        {hint: 'Waar komt het op en neer bewegen vandaan?', uitleg: 'Zonder oneffenheden in het spoor staat de vering stil.'}),
      eigen('zware-bak', 'voorspel', {}, 'Je zet veel meer passagiers in de bak. De veren blijven hetzelfde.', 'Wat gebeurt er met de bak?',
        'Hij zakt verder in op de veren', [['Hij komt hoger te staan', 'Meer gewicht duwt de veren juist in.'], ['Er verandert niets', 'Een veer geeft mee als het gewicht groter wordt.']],
        {hint: 'Wat doet een veer als je er meer gewicht op legt?', uitleg: 'Daarom hebben veel treinen luchtvering die de hoogte bijregelt.'}),
      eigen('hoge-hobbels', 'voorspel', {rough: 18}, 'De hobbels in het spoor worden twee keer zo hoog. De snelheid blijft gelijk.', 'Wat doet de bak?',
        'Hij beweegt meer op en neer', [['Hij beweegt minder', 'Grotere hobbels geven de vering een grotere duw.'], ['Hij beweegt precies hetzelfde', 'De vering dempt de hobbels, maar haalt ze niet helemaal weg.']],
        {hint: 'Wat gebeurt er als je met de fiets over een hogere drempel rijdt?', uitleg: 'De vering maakt de beweging kleiner, maar hogere hobbels blijven meer beweging geven.'})
    ]
  },
  wissels: {
    velden: {route: 'Gevraagde stand', direction: 'Rijrichting', speed: 'Snelheid door de wissel'},
    namen: {'Positiedetectie': 'Stand van de tongen', 'Passagetijd in model': 'Tijd om door het beeld te rijden'},
    metingen: ['Positiedetectie', 'Passagetijd in model'],
    wijs: ['Wisseltongen', 'Puntstuk en strijkregel', 'Eindstand bevestigd'],
    reken: [{
      id: 'passage', niveau: 0, doel: 'Tijd om door het beeld te rijden', eenheid: 's', digits: 1,
      gegeven: ['speed'],
      vraag: () => 'Het stuk spoor in het beeld is 110 m lang. Bereken hoe lang de trein erover doet. Reken de snelheid eerst om naar m/s.',
      formule: {juist: 't = afstand ÷ snelheid', fout: [['t = snelheid ÷ afstand', 'Je deelt andersom. Hoe sneller, hoe korter de tijd.'], ['t = afstand × snelheid', 'Sneller rijden maakt de tijd korter. Je moet delen.']]},
      bereken: g => 110 / (g.speed / 3.6),
      invullen: g => `110 ÷ (${fmt(g.speed, 0)} ÷ 3,6)`,
      fouten: [[g => 110 / g.speed, 'Je rekent met km/h. Deel de snelheid eerst door 3,6.']],
      tol: 0.02
    }],
    vragen: [
      eigen('wissel-tong', 'kijk', {route: 'Afbuigend'}, 'De wissel staat op afbuigend. Kijk naar de tongen.', 'Wat bepaalt welke kant de trein op gaat?',
        'Welke tong tegen de spoorstaaf ligt', [['Hoe hard de trein rijdt', 'De snelheid kiest de route niet. De wissel doet dat.'], ['Waar de machinist stuurt', 'Een trein heeft geen stuur. De wissel leidt de wielen.']],
        {hint: 'Een trein kan niet sturen. Welk onderdeel duwt de wielflens de goede kant op?', uitleg: 'De tong die tegen de spoorstaaf ligt, leidt de wielflens naar de gekozen route.'}),
      eigen('wissel-bezet', 'kijk', {}, 'Er rijdt een trein over de wissel.', 'Mag de wissel nu omgezet worden?',
        'Nee, pas als het spoor weer vrij is', [['Ja, als het snel gaat', 'Omzetten onder een trein kan hem laten ontsporen.'], ['Ja, de tongen zijn sterk genoeg', 'Het gaat niet om sterkte. De wielen zouden twee kanten op gaan.']],
        {hint: 'Wat gebeurt er met de wielen als de tongen halverwege de trein verschuiven?', uitleg: 'De beveiliging blokkeert de wissel zolang het spoor bezet is.'}),
      eigen('wissel-bevestigd', 'kijk', {route: 'Rechtdoor'}, 'De wissel moet eerst helemaal in zijn eindstand staan.', 'Waarom wacht de trein daarop?',
        'Een tong die half open staat, kan de trein laten ontsporen', [['Omdat de wissel anders niet stroomt', 'Een wissel geleidt geen stroom voor de trein. Het gaat om de stand van de tongen.'], ['Omdat de trein anders te snel gaat', 'De eindstand heeft niets met de snelheid te maken.']],
        {hint: 'Stel je een wielflens voor die tussen een half open tong en de spoorstaaf terechtkomt.', uitleg: 'Daarom meldt een detector pas veilig als de eindstand bevestigd is.'}),
      eigen('wissel-strijkregel', 'kijk', {}, 'Bij het puntstuk kruisen twee spoorstaven. Daar is een gat in de rail.', 'Wat houdt het wiel daar op het goede spoor?',
        'De strijkregel trekt aan het andere wiel van de as', [['De wisseltongen', 'De tongen zitten aan het begin van de wissel, niet bij het puntstuk.'], ['Het gewicht van de trein', 'Gewicht drukt het wiel omlaag, maar houdt het niet op koers.']],
        {hint: 'Zoek in het beeld de extra rail naast de gewone spoorstaaf.', uitleg: 'De strijkregel geleidt de achterkant van de wielflens aan de andere kant.'}),
      eigen('wissel-snelheid', 'voorspel', {route: 'Afbuigend'}, 'De trein buigt af door een korte bocht in de wissel.', 'Waarom rijdt de trein hier langzamer?',
        'In een scherpe bocht worden de zijwaartse krachten anders te groot', [['Om de tongen te sparen', 'De snelheid gaat omlaag voor de bocht, niet voor de tongen.'], ['Omdat de wissel anders niet om kan', 'De wissel staat al om voordat de trein komt.']],
        {hint: 'Denk aan fietsen door een scherpe bocht.', uitleg: 'Hoe scherper de bocht, hoe lager de toegestane snelheid.'}),
      eigen('wissel-aandrijving', 'kijk', {route: 'Rechtdoor'}, 'De treindienstleider kiest een andere route.', 'Wat doet de wisselaandrijving?',
        'Hij schuift de tongen naar de andere kant', [['Hij tilt de trein naar het andere spoor', 'De trein wordt niet opgetild. De tongen leiden de wielen.'], ['Hij draait het puntstuk om', 'Het puntstuk ligt vast. Alleen de tongen bewegen.']],
        {hint: 'Kijk welk onderdeel in het beeld beweegt als je de gevraagde stand verandert.', uitleg: 'De aandrijving zet de tongen om en houdt ze vast in de eindstand.'})
    ]
  },
  treinbeveiliging: {
    velden: {speed: 'Hoogste snelheid', block: 'Lengte van een blok', decel: 'Hoe hard de trein kan remmen', count: 'Aantal treinen', system: 'Soort beveiliging'},
    namen: {'Remweg vanaf maximumsnelheid': 'Remweg', 'Geschatte afstand voor opvolging': 'Afstand tussen twee treinen', 'Theoretische capaciteit': 'Treinen per uur'},
    metingen: ['Remweg vanaf maximumsnelheid', 'Geschatte afstand voor opvolging', 'Theoretische capaciteit'],
    waarom: {'speed:Remweg': 'De remweg hangt af van de snelheid in het kwadraat. Twee keer zo snel geeft vier keer zo ver remmen.',
      'decel:Remweg': 'Kan de trein harder remmen, dan staat hij eerder stil.'},
    reken: [{
      id: 'remweg', niveau: 1, doel: 'Remweg', eenheid: 'm', digits: 0,
      gegeven: ['speed', 'decel'],
      vraag: () => 'Bereken de remweg van de trein. Reken de snelheid eerst om naar m/s.',
      formule: {juist: 's = v² ÷ (2 × a)', fout: [['s = v ÷ a', 'Dat is de remtijd in seconden, niet de afstand.'], ['s = v² × 2 × a', 'Harder remmen geeft een kortere remweg. Je moet delen door 2a.']]},
      bereken: g => (g.speed / 3.6) ** 2 / (2 * g.decel),
      invullen: g => `(${fmt(g.speed, 0)} ÷ 3,6)² ÷ (2 × ${fmt(g.decel, 2)})`,
      fouten: [[g => g.speed ** 2 / (2 * g.decel), 'Je rekent met km/h. Deel de snelheid eerst door 3,6.']],
      tol: 0.03
    }],
    vragen: [
      eigen('blok-rood', 'kijk', {system: 'Vaste blokken'}, 'Het spoor is verdeeld in blokken. In elk blok mag maar één trein.', 'Wat ziet de volgende trein bij een bezet blok?',
        'Een rood sein aan het begin van dat blok', [['Een groen sein', 'Groen betekent: het blok is vrij.'], ['Niets, de machinist moet zelf kijken', 'Een machinist kan niet ver genoeg vooruit kijken om op tijd te remmen. Daarom zijn er seinen.']],
        {hint: 'Een trein heeft een remweg van honderden meters. Hoe weet de machinist dat hij moet stoppen?', uitleg: 'Het sein beschermt het bezette blok.'})
    ]
  },
  remweg: {
    tijd: 1.5,
    velden: {speed: 'Snelheid bij het begin', demand: 'Gevraagde vertraging', surface: 'Spoor', wsp: 'Glijbeveiliging', build: 'Tijd om de remmen aan te zetten', grade: 'Helling (min = bergaf)', mass: 'Massa van de trein'},
    metingen: ['Remweg', 'Remweg auto op droog asfalt', 'Adhesiegrens nu'],
    namen: {'Adhesiegrens nu': 'Grootste kracht die de rail kan geven'},
    waarom: {'speed:Remweg': 'Bij een hogere snelheid duurt het remmen langer en leg je per seconde meer af. Daarom groeit de remweg zo snel.',
      'surface:Remweg': 'Glad spoor kan minder remkracht geven. De trein remt dan minder hard.',
      'build:Remweg': 'Tijdens het aanzetten remt de trein nog niet op volle kracht. Hij rijdt dan bijna op volle snelheid door.',
      'grade:Remweg': 'Bergop helpt de zwaartekracht met remmen. Bergaf werkt hij juist tegen.',
      'mass:Remweg': 'Meer massa vraagt meer remkracht. De remmen en het gewicht op de rail groeien in dit model even hard mee.'},
    reken: [{
      id: 'verhouding', niveau: 0, doel: 'Hoeveel keer zo lang', eenheid: 'keer', digits: 1,
      gegeven: ['Remweg', 'Remweg auto op droog asfalt'],
      vraag: () => 'Hoeveel keer zo lang is de remweg van de trein als die van de auto?',
      formule: {juist: 'remweg trein ÷ remweg auto', fout: [['remweg auto ÷ remweg trein', 'Je deelt andersom. De trein heeft de langste remweg, dus het antwoord is groter dan 1.'], ['remweg trein − remweg auto', 'Dat is het verschil in meter. Hoeveel keer zo lang vind je door te delen.']]},
      bereken: g => g.Remweg / g['Remweg auto op droog asfalt'],
      invullen: g => `${fmt(g.Remweg, 0)} ÷ ${fmt(g['Remweg auto op droog asfalt'], 0)}`,
      fouten: [[g => g['Remweg auto op droog asfalt'] / g.Remweg, 'Je deelt andersom. Deel de lange remweg door de korte.']],
      dek: [], geldig: (g, p, a) => Number.isFinite(a) && a > 1.2 && a < 60, tol: 0.03, absTol: 0.1
    }],
    vragen: [
      eigen('rem-staal', 'kijk', {}, 'Een trein en een auto remmen vanaf dezelfde snelheid.', 'Waarom staat de auto veel eerder stil?',
        'Rubber op asfalt geeft meer grip dan staal op staal', [['De trein is zwaarder', 'Een zware trein drukt ook harder op de rail. Het gaat om de grip per kilogram.'], ['De trein heeft geen remmen op elk wiel', 'In dit model remmen alle wielen mee. Toch blijft de remweg lang.']],
        {hint: 'Kijk naar het materiaal van het wiel en van de ondergrond.', uitleg: 'Daarom krijgt een machinist al lang van tevoren een sein.'}),
      eigen('rem-glijden', 'voorspel', {surface: 'Bladeren op het spoor', wsp: 'Uit'}, 'Er liggen bladeren op het spoor. De wielen glijden. Je zet de glijbeveiliging aan.', 'Wat gebeurt er met de remweg?',
        'Die wordt korter', [['Die wordt langer', 'De beveiliging laat wel even remkracht los, maar een draaiend wiel heeft meer grip dan een glijdend wiel.'], ['Die blijft gelijk', 'Een glijdend wiel geeft minder remkracht dan een wiel dat net niet glijdt.']],
        {hint: 'Denk aan ABS bij een auto op nat asfalt.', uitleg: 'Ook voorkomt de beveiliging vlakke plekken op de wielen.', na: {params: {wsp: 'Aan'}, t: 1.5, tekst: 'Getest met het model: vergelijk de remweg.', markeer: 'Remweg'}})
    ]
  }
};
