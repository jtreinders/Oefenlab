import {les, metric as m, range as r, choice as k} from '../productietechniek/les.js';
import {keuzeStap} from '../oefenen/motor.js';
import {scroll, ventiel, FOUT} from './scrollmodel.js';
import {scrollView, ventielView} from './scrollbeeld.js';

const scrolloefenen = {
  reken: [
    {id: 'sc-verhouding', niveau: 0, doel: 'Nodige drukverhouding', eenheid: '', digits: 2, gegeven: ['Zuigdruk', 'Persdruk'],
      vraag: () => 'Bereken hoeveel keer hoger de persdruk is dan de zuigdruk.',
      formule: {juist: 'verhouding = p(pers) : p(zuig)', fout: [['verhouding = p(pers) − p(zuig)', 'Dit is een drukverschil, geen verhouding.'], ['verhouding = p(zuig) : p(pers)', 'Dan komt er een getal kleiner dan 1 uit. De persdruk is hoger.']]},
      bereken: g => g.Persdruk / g.Zuigdruk},
    {id: 'sc-debiet', niveau: 1, doel: 'Aangezogen gas', eenheid: 'L/s', digits: 2, gegeven: ['Volume per omwenteling', 'rpm'],
      vraag: () => 'Bereken hoeveel liter gas de compressor per seconde aanzuigt. 1 liter = 1000 cm³.',
      formule: {juist: 'qv = V × n : 60 : 1000', fout: [['qv = V × n : 1000', 'Dit is per minuut. Deel nog door 60.'], ['qv = V : n : 60', 'Meer omwentelingen geven meer gas.']]},
      bereken: g => g['Volume per omwenteling'] * g.rpm / 60000}
  ]
};
const ventieloefenen = {
  reken: [
    {id: 'tx-oververhitting', niveau: 0, doel: 'Oververhitting', eenheid: 'K', digits: 1, gegeven: ['Temperatuur zuigleiding', 'tv'], kies: (_, p) => ({...p, fout: FOUT[0]}),
      vraag: () => 'Bereken de oververhitting van de damp aan het eind van de verdamper.',
      formule: {juist: 'oververhitting = t(zuigleiding) − t(verdamping)', fout: [['oververhitting = t(zuigleiding) + t(verdamping)', 'Je zoekt hoeveel de damp warmer is geworden. Dat is een verschil.'], ['oververhitting = t(verdamping) − t(zuigleiding)', 'De zuigleiding is warmer dan de verdamping. Draai de volgorde om.']]},
      bereken: g => g['Temperatuur zuigleiding'] - g.tv},
    {id: 'tx-veer', niveau: 1, doel: 'Druk van de veer', eenheid: 'bar', digits: 2, gegeven: ['Druk van de voeler', 'Druk in de verdamper'], kies: (_, p) => ({...p, fout: FOUT[0]}),
      vraag: () => 'De klep staat stil: de krachten op het membraan zijn in evenwicht. Welk deel levert de veer?',
      formule: {juist: 'p(veer) = p(voeler) − p(verdamper)', fout: [['p(veer) = p(voeler) + p(verdamper)', 'De veer en de verdamper duwen aan dezelfde kant. Samen zijn ze gelijk aan de voelerdruk.'], ['p(veer) = p(verdamper) − p(voeler)', 'De voelerdruk is de grootste. Hij houdt de andere twee tegen.']]},
      bereken: g => g['Druk van de voeler'] - g['Druk in de verdamper']}
  ],
  vragen: [{
    id: 'tx-storing', stap: 'voorspel', soort: 'eigen', niveau: 1,
    maak: (_r, {module, standaard}) => {
      const goed = {...standaard, fout: FOUT[0]}, p = {...goed, fout: FOUT[1]}, teken = q => module.draw(q, module.model(q, .4), .4, {overlay: 'Doorsnede', flow: true, labels: false});
      return {tag: 'storing zoeken', vraag: 'Een warmtepomp maakt tikkende geluiden bij de compressor. De zuigleiding is ijskoud en nat. De oververhitting is 0 K.',
        groot: 'Wat is er aan de hand?', svg: teken(goed), params: p, t: .4, na: {svg: teken(p), tekst: 'De voeler hangt los in warme lucht. Daardoor staat de klep helemaal open.'},
        stappen: [
          keuzeStap('Wat betekent een oververhitting van 0 K?', 'De damp is aan het eind niet warmer geworden.', 'Er is nog vloeistof over aan het eind van de verdamper', [['De verdamper krijgt te weinig koudemiddel', 'Dan is alles juist vroeg verdampt en wordt de damp extra warm.'], ['De condensor is te koud', 'De oververhitting gaat over het eind van de verdamper.']], {hint: 'Zolang er vloeistof verdampt, stijgt de temperatuur niet.'}),
          keuzeStap('Welke oorzaak past daarbij?', 'De klep staat te ver open.', 'De voeler zit los en meet de warme lucht', [['De voeler is lekgeslagen', 'Dan valt de voelerdruk weg en gaat de klep juist dicht.'], ['De veer is te strak gedraaid', 'Een strakke veer houdt de klep juist verder dicht.']], {hint: 'Bij welke fout wordt de druk boven het membraan te hoog?'})]};
    }
  }]
};

export const lessen = [
  les({
    id: 'scroll', title: 'Scrollcompressor',
    summary: 'Twee spiralen sluiten samen gas op. De kamers schuiven naar het midden en worden steeds kleiner.',
    overlays: ['Doorsnede', 'Hele compressor', 'Druk in een kamer'], resetOnInput: false, speed: p => .12 + p.rpm / 18000,
    inputs: [r('koud', 'Verdampingstemperatuur', '°C', 0, -20, 15, 1), r('warm', 'Condensatietemperatuur', '°C', 45, 25, 65, 1), r('rpm', 'Toerental', 'omw/min', 3000, 1200, 6000, 100)],
    model: scroll,
    metrics: s => [m('Zuigdruk', s.pz, 'bar', 1), m('Persdruk', s.pp, 'bar', 1), m('Nodige drukverhouding', s.nodig, '', 2), m('Druk bij het openen', s.pi, 'bar', 1),
      m('Samenpersen', s.oordeel), m('Volume per omwenteling', s.volume, 'cm³', 1), m('Aangezogen gas', s.debiet, 'L/s', 2)],
    draw: scrollView, stapIds: ['sc-spiralen', 'sc-naar-binnen', 'sc-midden', 'sc-hele', 'sc-verhouding'],
    steps: [
      ['Twee spiralen', 'De ene spiraal zit <strong>vast</strong>. De andere spiraal <strong>beweegt</strong>. Hij draait niet om zijn as, maar schuift in een klein rondje. Buitenom stroomt koud gas de open kamers in.', .1, 'Doorsnede'],
      ['Kamers schuiven naar binnen', 'De spiralen raken elkaar op vaste plekken. Daartussen zit het gas opgesloten. Bij elke omwenteling schuiven die plekken verder naar binnen. De kamers worden kleiner en de druk stijgt.', .45, 'Doorsnede'],
      ['Eruit in het midden', 'In het midden gaan de twee kamers open naar het <strong>persgat</strong>. Tegelijk sluiten buitenom alweer twee nieuwe kamers. Zo stroomt het gas bijna gelijkmatig. De compressor trilt weinig en er zijn geen zuigkleppen nodig.', .8, 'Doorsnede'],
      ['De hele compressor', 'Alles zit in een gesloten ketel. De elektromotor draait een as rond met een <strong>kruktap</strong> die uit het midden zit. Die beweegt de spiraal. Olie gaat door de as omhoog naar de lagers. Een koppeling die je hier niet ziet, houdt de spiraal in dezelfde stand.', .3, 'Hele compressor'],
      ['Past de druk?', 'De spiralen persen het gas altijd evenveel samen. De druk die je nodig hebt, hangt af van de temperaturen. Is die hoger, dan stroomt bij het openen even gas terug. Dat kost energie. Stel een kleiner temperatuurverschil in en kijk wat er gebeurt.', .3, 'Druk in een kamer']
    ],
    oefenen: scrolloefenen,
    onderzoek: {vraag: 'Hoe verandert de nodige drukverhouding als het buiten kouder wordt?', invoer: 'koud', uitvoer: 'Nodige drukverhouding', punten: [-20, -10, 0, 5, 15], constant: 'Houd de condensatietemperatuur en het toerental gelijk.', tijd: .3}
  }, `
Hoe beweegt de bewegende spiraal?|In een klein rondje, zonder om zijn as te draaien|Hij draait snel om zijn as|Op en neer|Een koppeling houdt de stand van de spiraal vast. Alleen zijn plek verandert.
Waar gaat het koude gas naar binnen?|Aan de buitenkant van de spiralen|In het midden|Door de as|Buiten zijn de kamers het grootst. Daar worden ze gevuld en afgesloten.
Wat gebeurt er met een gesloten kamer?|Hij schuift naar het midden en wordt kleiner|Hij blijft op dezelfde plek|Hij wordt groter|Hetzelfde gas krijgt minder ruimte. De druk stijgt.
Waarom trilt een scrollcompressor minder dan een zuigercompressor met één cilinder?|Er worden steeds kamers gevuld en geleegd en er is geen zuiger die omkeert|Hij draait altijd langzamer|Er zit geen elektromotor in|De gasstroom is gelijkmatiger. Een contragewicht vangt de beweging van de spiraal op.
Een scrollcompressor zuigt 60 cm³ per omwenteling aan en draait 50 keer per seconde. Hoeveel liter is dat per seconde?|#3|L/s|0.02|60 × 50 = 3000 cm³ per seconde. Dat is 3 liter.
Waarom is er geen klep nodig bij de zuigkant?|De spiralen sluiten de kamer zelf af|Het gas staat stil|De druk is daar het hoogst|Zodra de wanden elkaar buitenom raken, is de kamer dicht.
De zuigdruk is 4 bar en de persdruk 14 bar. Bereken de drukverhouding.|#3.5||0.01|14 : 4 = 3,5.
Het wordt buiten veel kouder. Wat gebeurt er met de drukverhouding die nodig is?|Die wordt groter|Die wordt kleiner|Die blijft gelijk|De verdampingstemperatuur daalt en dus ook de zuigdruk. Het verschil met de persdruk groeit.
`),
  les({
    id: 'expansieventiel', title: 'Thermostatisch expansieventiel',
    summary: 'Het ventiel geeft de verdamper precies genoeg koudemiddel. Een voeler meet of alles verdampt is.',
    overlays: ['Doorsnede', 'Krachten op het membraan'], resetOnInput: false, speed: () => .5,
    inputs: [r('warmte', 'Warmte uit de lucht', '%', 60, 30, 100, 5), r('veer', 'Veerinstelling', 'K', 4, 2, 10, .5), r('tv', 'Verdampingstemperatuur', '°C', 0, -15, 10, 1), k('fout', 'Toestand van de voeler', FOUT)],
    model: ventiel,
    metrics: s => [m('Opening van de klep', s.open * 100, '%', 0), m('Oververhitting', s.sh, 'K', 1), m('Temperatuur zuigleiding', s.zuig, '°C', 1), m('Druk van de voeler', s.pv, 'bar', 2),
      m('Druk in de verdamper', s.pe, 'bar', 2), m('Druk van de veer', s.veer, 'bar', 2), m('Koelvermogen', s.vermogen, 'kW', 1), m('Wat de compressor krijgt', s.toestand)],
    draw: ventielView, stapIds: ['tx-smoren', 'tx-voeler', 'tx-membraan', 'tx-regelen', 'tx-fout'],
    steps: [
      ['Van hoge naar lage druk', 'Links komt vloeistof onder hoge druk binnen. Bij de <strong>naald</strong> is maar een kleine opening. Daarna is de druk laag. Een deel van de vloeistof verdampt meteen en de temperatuur daalt sterk.', .3, 'Doorsnede', {fout: FOUT[0]}],
      ['De voeler', 'In de verdamper neemt het koudemiddel warmte op en verdampt. Bij de rode streep is alles verdampt. Daarna wordt de damp warmer. Dat heet <strong>oververhitting</strong>. De <strong>voeler</strong> op de leiding meet de temperatuur.', .5, 'Doorsnede', {fout: FOUT[0]}],
      ['Duwen op het membraan', 'In de voeler zit ook koudemiddel. Wordt de leiding warmer, dan stijgt de druk in de voeler. Die duwt het <strong>membraan</strong> naar beneden en de klep gaat open. De verdamperdruk en de <strong>veer</strong> duwen de klep dicht.', .6, 'Krachten op het membraan', {fout: FOUT[0]}],
      ['Vanzelf in balans', 'Neemt de verdamper meer warmte op, dan is alles eerder verdampt. De oververhitting stijgt en de klep gaat verder open. Zo krijgt de verdamper meer koudemiddel. Verander de warmte en kijk naar de naald.', .8, 'Doorsnede', {fout: FOUT[0], warmte: 90}],
      ['Voeler los', 'Hangt de voeler los in warme lucht, dan gaat de klep helemaal open. Er komt te veel koudemiddel in de verdamper. Een deel blijft vloeibaar en stroomt naar de compressor. Vloeistof is niet samen te persen en spoelt de olie weg.', 1, 'Doorsnede', {fout: FOUT[1]}]
    ],
    oefenen: ventieloefenen,
    onderzoek: {vraag: 'Hoe verandert de opening van de klep als de verdamper meer warmte krijgt?', invoer: 'warmte', uitvoer: 'Opening van de klep', punten: [30, 45, 60, 80, 100], constant: 'Houd de veerinstelling en de verdampingstemperatuur gelijk. De voeler zit goed.', tijd: .4}
  }, `
Wat gebeurt er met de druk als de vloeistof langs de naald stroomt?|De druk daalt sterk|De druk stijgt|De druk blijft gelijk|De kleine opening scheidt de hoge druk van de lage druk.
Waar zit de voeler?|Op de leiding aan het eind van de verdamper|In de condensor|In de compressor|Daar meet hij of alle vloeistof verdampt is.
Wat is oververhitting?|De damp is warmer dan de temperatuur waarbij hij verdampte|De compressor is te heet|De lucht buiten is te warm|Pas als alle vloeistof weg is, stijgt de temperatuur van de damp.
Het koudemiddel verdampt bij −5 °C. De zuigleiding is 2 °C. Bereken de oververhitting.|#7|K|0.1|2 − (−5) = 7 K.
De verdamper krijgt minder warmte. Wat doet het ventiel?|Het gaat verder dicht|Het gaat verder open|Het blijft in dezelfde stand|De oververhitting daalt, dus de voelerdruk daalt ook. De veer duwt de klep verder dicht.
Je draait de veer strakker. Wat gebeurt er met de oververhitting?|Die wordt groter|Die wordt nul|Die verandert niet|Er is meer voelerdruk nodig om de klep te openen.
De voeler is lekgeslagen. Wat gebeurt er?|De klep gaat dicht en de verdamper krijgt geen koudemiddel|De klep gaat helemaal open|Er verandert niets|Zonder druk in de voeler winnen de veer en de verdamperdruk.
Waarom mag er geen vloeistof in de compressor komen?|Vloeistof is niet samen te persen en spoelt de olie weg|Vloeistof is te warm|Dan wordt de voeler te groot|De compressor kan stukgaan door te hoge krachten of te weinig smering.
`)];
