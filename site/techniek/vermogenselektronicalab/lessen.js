import {aanloopLes, gateLes} from './uitbreiding.js';
import { halfWave, rectifier, transistor, pwm, hBridge, converter, inverter } from './model.js';

const range = (id, label, unit, value, min, max, step = 1) => ({id, label, unit, value, min, max, step});
const select = (id, label, value, options) => ({id, label, value, options});
const peak = value => range('voltage', 'Bronspanning (piek)', 'V', value, 4, 24);
const supply = value => range('voltage', 'Voedingsspanning', 'V', value, 4, 24);
const lineFrequency = range('frequency', 'Bronfrequentie', 'Hz', 50, 25, 100, 5);
const duty = range('duty', 'Dutycycle', '%', 40, 5, 85, 5);
const inductance = range('inductance', 'Inductantie L', 'mH', 15, 2, 35, 1);
const load = range('load', 'Lastkoppel', 'mN·m', 10, 0, 40, 2);
const measurement = (label, unit, digits = 2) => ({label, unit, digits});
const trace = (id, label) => ({id, label});
const task = (question, hint, feedback, target) => ({question, hint, feedback, target});
const reading = (question, hint, feedback, unit, tolerance, evaluate) =>
  ({question, hint, feedback, unit, tolerance, evaluate});

export const modules = [
  {
    id: 'diode', title: 'Diode en enkelzijdige gelijkrichting', short: 'Diode', level: 'vmbo · mbo', model: halfWave,
    intro: 'Keer de diode om en volg welke halve golf bij de weerstand aankomt.',
    controls: [peak(12), lineFrequency, range('resistance', 'Belasting R', 'Ω', 100, 50, 500, 10),
      select('direction', 'Richting diode', 1, [[1, 'Positieve helft'], [-1, 'Negatieve helft']])],
    metrics: [measurement('Gemiddelde uitgang', 'V'), measurement('Uitgangspiek met teken', 'V'),
      measurement('Gemiddelde stroom', 'mA')],
    traces: [['V', trace('input', 'Bron'), trace('output', 'Uitgang'), trace('junction', 'Anode − kathode')],
      ['A', trace('current', 'Belasting')]],
    phases: {conduct: 'Diode geleidt', reverse: 'Diode spert', threshold: 'Onder doorlaatspanning'},
    stapIds: ['diode-voorwaarts','diode-sper','diode-nuldoorgang'],
    steps: [
      ['Voorwaarts', 'De anode is positiever dan de kathode. Boven 0,7 V gaat de diode in dit model geleiden. De weerstand krijgt de bronspanning min de spanningsval.', 'conduct'],
      ['In sperrichting', 'Het elektrisch veld maakt de verarmingslaag breder. De diode onderbreekt de stroomkring en over de weerstand staat 0 V.', 'reverse'],
      ['Bij de nuldoorgang', 'Vlak na de nuldoorgang kan de diode al voorwaarts gepolariseerd zijn, terwijl de spanning nog te laag is voor geleiding in dit model.', 'threshold']
    ],
    limit: 'De siliciumdiode heeft een vaste doorlaatspanning van 0,7 V. Lekstroom, doorslag, temperatuur en het geleidelijke begin van geleiding zijn buiten het model.',
    exercises: [
      task('Laat alleen een negatieve uitgangsgolf over.', 'Draai de diode om en bekijk het teken bij de uitgangspiek.',
        'De omgekeerde diode geleidt tijdens de negatieve bronhelft. De stroom door de weerstand keert om.', f => f.metrics[1] < 0),
      reading('Hoe groot is de uitgangspiek met teken bij deze bron?', 'Trek eerst 0,7 V af van de bronpiek en kijk naar de stand van de diode.',
        'Het teken volgt uit de halve golf die de diode doorlaat.', 'V', 0.06, f => f.metrics[1]),
      task('Zet de tijdwijzer in de sperfase.', 'Zoek een halve golf waarin de uitgang nul is en de bron de diode in sperrichting zet.',
        'De kathode is positiever dan de anode. Er loopt geen stroom door de belasting.', (_, f) => f.phase === 'reverse')
    ]
  },
  {
    id: 'brug', title: 'Gelijkrichters en afvlakcondensator', short: 'Bruggelijkrichter', level: 'vmbo · mbo · hbo', model: rectifier,
    intro: 'Vergelijk een pulserende uitgang met een afgevlakte uitgang en meet het effect van de belasting.',
    controls: [select('topology','Gelijkrichter','bridge', [['bridge','Graetzbrug'], ['center','Middenaftakking'], ['three','Driefasenbrug']]),
      {...peak(16), label:'Fasespanning / halve wikkeling (piek)'}, lineFrequency, range('resistance', 'Belasting R', 'Ω', 100, 25, 300, 5),
      select('capacitance', 'Afvlakcondensator', 470, [[0, 'Geen condensator'], ...[100, 220, 470, 1000, 2200].map(v => [v, v + ' µF'])])],
    metrics: [measurement('Gemiddelde uitgang', 'V'), measurement('Rimpel top–top', 'V'),
      measurement('Piek laadstroom', 'A'), measurement('Herhaalfrequentie', 'Hz', 0)],
    traces: [['V', trace('input', 'Bron'), trace('output', 'Uitgang')],
      ['A', trace('charging', 'Brug'), trace('load', 'Belasting'), trace('capacitor', 'Condensator')]],
    phases: {positive: 'Positief diodepaar', negative: 'Negatief diodepaar', discharge: 'Condensator voedt de belasting',
      blocked: 'Geen geleidend diodepaar',
      pair01:'L1 naar plus · L2 naar min', pair02:'L1 naar plus · L3 naar min',
      pair10:'L2 naar plus · L1 naar min', pair12:'L2 naar plus · L3 naar min',
      pair20:'L3 naar plus · L1 naar min', pair21:'L3 naar plus · L2 naar min'},
    stapIds: ['gelijkrichting-positief','gelijkrichting-negatief','gelijkrichting-buffer','gelijkrichting-midden','gelijkrichting-drie'],
    steps: [
      ['Positieve bronhelft', 'Het eerste diodepaar voert stroom naar de positieve uitgang. Over twee diodes gaat telkens ongeveer 1,4 V verloren.', 'positive'],
      ['Negatieve bronhelft', 'Het andere paar geleidt. Door de belasting blijft de stroom in dezelfde richting lopen.', 'negative'],
      ['Tussen de toppen', 'Als de bron onder de condensatorspanning plus twee diodedalingen komt, stopt de brugstroom. De condensator voedt de belasting en de spanning daalt.', 'discharge'],
      ['Met middenaftakking', 'De twee halve secundaire wikkelingen zijn tegengesteld. Per halve periode geleidt één diode; de middenaftakking is de retour.', 'positive', {topology:'center', capacitance:0}],
      ['Met drie fasen', 'De hoogste fase voedt plus. De laagste fase vormt de retour. Zes verschillende paren volgen elkaar per netperiode op.', 'pair02', {topology:'three', capacitance:0}]
    ],
    lessonSettings: {capacitance: 470},
    limit: 'Een weerstand van 1 Ω in serie met de bron beperkt de laadpieken. De condensator is ideaal. De scoop toont twee perioden na het inschakelverschijnsel.',
    exercises: [
      task('Krijg bij 16 V, 50 Hz en 100 Ω minder dan 2 V rimpel. Verander alleen de condensator.',
        'Een grotere capaciteit verliest per milliseconde minder spanning bij dezelfde stroom.',
        'Het spanningsverschil tussen dieptepunt en top is kleiner dan 2 V.', (f, _, p) =>
          p.voltage === 16 && p.frequency === 50 && p.resistance === 100 && f.metrics[1] < 2),
      reading('Hoe vaak per seconde herhaalt de gelijkgerichte golf zich?', 'Tel de toppen binnen één bronperiode.',
        'Een eenfasebrug of middenaftakking levert twee toppen. Een driefasenbrug levert er zes.', 'Hz', 0.1, f => f.metrics[3]),
      task('Zet de tijdwijzer zo dat de condensator de belasting voedt zonder stroom uit de bron.',
        'Zoek een plaats tussen de laadpulsen op het onderste scherm.',
        'Bij nul brugstroom levert de condensator alle belastingstroom.', (_, frame) => frame.phase === 'discharge'),
      task('Kies een schakeling met middenaftakking en laat de bron geleiden.', 'Kies de schakeling met twee diodes.', 'Eén diode en één halve wikkeling voeren stroom.', (_,f,p) => p.topology === 'center' && f.charging > 0),
      task('Maak een driefasengelijkrichter met 300 Hz rimpel.', 'Kies zes pulsen per periode bij 50 Hz.', 'Zes paren per periode geven 300 pulsen per seconde.', (m,_,p) => p.topology === 'three' && m.metrics[3] === 300),
      task('Zoek het driefasenpaar met L3 aan plus en L2 aan min.', 'Pauzeer en bekijk de fasekeuze.', 'L3 is hier het hoogst en L2 het laagst.', (_,f) => f.phase === 'pair21')
    ]
  },
  {
    id: 'schakelaar', title: 'Transistor en MOSFET als schakelaar', short: 'Transistor en MOSFET', level: 'vmbo · mbo · hbo', model: transistor,
    intro: 'Vergelijk basisstroom met gatespanning. Onderzoek wat er gebeurt als het stuursignaal te klein is.',
    controls: [select('device', 'Halfgeleider', 'npn', [['npn', 'NPN-transistor'], ['mos', 'N-kanaal-MOSFET']]),
      supply(12), range('drive', 'Top stuursignaal', 'V', 5, 0, 12, 0.1),
      range('resistance', 'Belasting R', 'Ω', 47, 15, 120)],
    metrics: [measurement('Stroom tijdens puls', 'A', 3), measurement('Spanning over schakelaar', 'V', 3),
      measurement('Geleidingsverlies tijdens puls', 'W', 3), measurement('Basisstroom tijdens puls', 'mA', 2)],
    traces: [['V', trace('gate', 'Stuursignaal'), trace('drop', 'Schakelaarspanning')],
      ['A', trace('current', 'Belasting'), trace('base', 'Basis')]],
    phases: {blocked: 'Geblokkeerd', limited: 'NPN in actief gebied', saturated: 'NPN in verzadiging',
      channel: 'MOSFET zwak aangestuurd', enhanced: 'MOSFET geleidende toestand'},
    stapIds: ['schakelaar-uit','schakelaar-zwak','schakelaar-verzadiging','schakelaar-mosfet'],
    steps: [
      ['Uit', 'De belastingsstroom is nul. Bij een open schakelaar staat vrijwel de hele voeding over de schakelaar zelf.', 'blocked'],
      ['NPN zwak aansturen', 'De basisstroom bepaalt hoeveel collectorstroom mogelijk is. Bij weinig basisstroom blijft er veel spanning over de transistor staan. De transistor kan dan relatief veel vermogen dissiperen.', 'limited', {device: 'npn', drive: 2}],
      ['NPN in verzadiging', 'Bij voldoende basisstroom begrenst de belasting de collectorstroom. In verzadiging valt er nog ongeveer 0,2 V over de transistor.', 'saturated', {device: 'npn'}],
      ['MOSFET aansturen', 'Een elektrisch veld onder de geïsoleerde gate vormt een geleidend kanaal. Net boven de drempel kan de kanaalweerstand nog hoog zijn.', 'enhanced', {device: 'mos', drive: 8}]
    ],
    limit: 'NPN met 1 kΩ basisweerstand, vaste β = 80 en UCEsat = 0,2 V. De MOSFET heeft een vereenvoudigde spanningsafhankelijke kanaalweerstand. Gatecapaciteit, temperatuur en schakelverliezen ontbreken.',
    exercises: [
      task('Stuur een NPN aan zodat hij tijdens de puls verzadigt en er minstens 0,2 A loopt.',
        'Vergroot de basisstroom via de stuurspanning. Controleer of de belasting minstens 0,2 A toestaat.',
        'De collectorstroom wordt nu door de belasting begrensd. Over de transistor staat 0,2 V.',
        (f, _, p) => p.device === 'npn' && f.metrics[0] >= 0.2 && f.metrics[1] < 0.201),
      task('Schakel minstens 0,2 A met een MOSFET en 0 mA basisstroom.',
        'Een MOSFET gebruikt gatespanning. Houd die voldoende boven de drempel.',
        'De gate vormt een kanaal zonder stationaire basisstroom.', (f, _, p) => p.device === 'mos' && f.metrics[0] >= 0.2),
      reading('Bereken het geleidingsverlies tijdens de puls in watt.', 'Vermenigvuldig de schakelaarspanning met de belastingsstroom.',
        'De schakelaar dissipeert vermogen zolang er tegelijk spanning over en stroom door staat.', 'W', 0.015, f => f.metrics[2])
    ]
  },
  {
    id: 'pwm', title: 'PWM en motorregeling', short: 'PWM', level: 'vmbo · mbo · hbo', model: pwm,
    intro: 'Verander de pulsbreedte en de schakelfrequentie. Volg de motorspoel tijdens de uit-tijd.',
    controls: [supply(12), duty, range('frequency', 'Schakelfrequentie', 'Hz', 400, 100, 1200, 50), inductance, load],
    metrics: [measurement('Gemiddelde PWM-puls', 'V'), measurement('Gemiddelde motorstroom', 'A'),
      measurement('Stroomrimpel top–top', 'A'), measurement('Stationair toerental', 'omw/min', 0)],
    traces: [['V', trace('pulse', 'PWM-puls'), trace('terminal', 'Motorklemmen')], ['A', trace('current', 'Wikkeling')]],
    phases: {on: 'Schakelaar aan', flyback: 'Uit · vrijloopdiode geleidt', idle: 'Uit · stroom nul'},
    stapIds: ['pwm-aan','pwm-uit','pwm-nul'],
    steps: [
      ['Aan-tijd', 'De voeding staat over de motorklemmen. De wikkeling heeft zelfinductie, dus de stroom springt niet in één keer omhoog.', 'on'],
      ['Uit-tijd', 'De spoel houdt de stroom in dezelfde richting op gang. De ideale vrijloopdiode sluit de stroomkring tot de stroom nul wordt.', 'flyback'],
      ['Stroom kan stoppen', 'Bij een kleine dutycycle en weinig inductantie kan de stroom vóór de volgende puls nul zijn. Dan staat alleen de tegenspanning op de motorklemmen.',
        'idle', {duty: 15, frequency: 100, inductance: 2, load: 0}]
    ],
    limit: 'Periodieke R–L-wikkeling en een gemiddelde koppelbalans met tegen-EMK. Ideale vrijloopdiode. Het toerental geldt na uitregelen, zonder commutatierimpel of opwarming. Bij stroom nul verschilt de motorklemspanning van de afgebeelde 0 V van het commandopulsmodel.',
    exercises: [
      task('Maak een gemiddelde PWM-puls van 6 V bij een voedingsspanning van 12 V.',
        'De dutycycle is het deel van de periode dat de schakelaar aan staat.',
        'De puls staat de helft van de tijd aan. 0,50 × 12 V = 6 V.', (f, _, p) => p.voltage === 12 && f.metrics[0] === 6),
      task('Vind de vrijloopfase waarin er stroom loopt terwijl de schakelaar uit staat.',
        'Zet de tijdwijzer vlak na de dalende pulsflank en kijk naar de wikkelstroom.',
        'De diode geleidt. De opgeslagen magnetische energie houdt de stroom nog even op gang.', (_, f) => f.phase === 'flyback'),
      reading('Hoeveel volt is de gemiddelde commandopuls bij de huidige instellingen?',
        'Gebruik de dutycycle als fractie, bijvoorbeeld 25% = 0,25.',
        'Het oppervlak onder de puls, gedeeld door de periodetijd, levert D × Uvoeding.', 'V', 0.06, f => f.metrics[0])
    ]
  },
  {
    id: 'h-brug', title: 'H-brug, remmen en vrijloop', short: 'H-brug', level: 'mbo · hbo', model: hBridge,
    intro: 'Geef een commando aan een draaiende motor. Vergelijk ompolen, kortsluitremmen en uitrollen.',
    controls: [supply(12), select('initial', 'Begintoestand', 'forward', [['forward', 'Rechtsom'], ['reverse', 'Linksom']]),
      select('command', 'Commando na 50 ms', 'brake', [['forward', 'Rechtsom'], ['reverse', 'Linksom'],
        ['brake', 'Elektrisch remmen'], ['coast', 'Uitrollen']]), load],
    metrics: [measurement('Starttoerental', 'omw/min', 0), measurement('Eindtoerental na 0,65 s', 'omw/min', 0),
      measurement('Hoogste absolute stroom', 'A'), measurement('Tijdstip commando', 'ms', 0)],
    traces: [['V', trace('terminal', 'Motor A − B')], ['A', trace('current', 'Stroom A → B')], ['omw/min', trace('speed', 'Toerental')]],
    phases: {forward: 'Rechtsom aangestuurd', reverse: 'Linksom aangestuurd', brake: 'Motor kortgesloten',
      return: 'Wikkelenergie terug via diodes', coast: 'Alle schakelaars open · motor rolt uit'},
    stapIds: ['hbrug-diagonaal','hbrug-remmen','hbrug-vrijloop','hbrug-uitrollen'],
    steps: [
      ['Diagonale paren', 'Bij rechtsom staat A aan plus en B aan min. De andere diagonaal keert deze polariteit om. De stroom en daarna het toerental veranderen van teken.', 'reverse', {command: 'reverse'}],
      ['Dynamisch remmen', 'De onderste schakelaars verbinden beide motorklemmen met min. De draaiende motor maakt een tegenspanning. Die drijft een remstroom door de gesloten kring.', 'brake'],
      ['Vrijloop via de diodes', 'Alle schakelaars staan open. De spoelstroom kan nog even via de diodes terug naar de ideale voeding. Zoom in rond 50 ms om de korte fase te zien.', 'return', {command: 'coast'}],
      ['Uitrollen', 'Zodra de spoelstroom nul is, onderbreken de diodes het pad. De motor vertraagt nu alleen door wrijving en de mechanische last.', 'coast', {command: 'coast'}]
    ],
    limit: 'Een gemiddelde DC-motor met 8 mH wikkeling en constante voeding die kort energie kan opnemen. Ideale schakelaars en bodydiodes. Geen gevaarlijke boven- en onderschakelaar tegelijk in één tak, dode tijd, overstroombeveiliging of spanningsstijging van de bus.',
    exercises: [
      task('Laat de motor eerst rechtsom lopen en aan het eind linksom draaien.',
        'Kies de andere diagonaal als commando. Het toerental volgt trager dan de spanning.',
        'De aangelegde spanning wisselt van teken. Het toerental kruist daarna nul.', f => f.metrics[0] > 0 && f.metrics[1] < 0),
      task('Vind na het commando de fase waarin de draaiende motor stroom levert bij 0 V aan de klemmen.',
        'Sluit de motorklemmen kort via de onderste schakelaars en ga voorbij de eerste stroomomkering.',
        'De tegenspanning drijft nu een tegengestelde stroom. Het koppel werkt tegen de beweging.',
        (_, f) => f.phase === 'brake' && f.current * f.speed < -0.5),
      task('Laat de motor uitrollen zonder elektrische stroom, terwijl hij nog draait.',
        'Kies uitrollen. Kijk iets later dan de korte vrijlooppuls via de diodes.',
        'Na de vrijloop via de diodes is de stroom nul en neemt het toerental alleen door mechanische belasting af.',
        (_, f) => f.phase === 'coast' && Math.abs(f.speed) > 10)
    ]
  },
  {
    id: 'converters', title: 'Buck, boost en buck-boost', short: 'Converters', level: 'mbo · hbo', model: converter,
    intro: 'Schakel tussen verlagen en verhogen. Meet hoe spoel en condensator energie opslaan en afgeven.',
    controls: [select('topology', 'Converter', 'buck', [['buck', 'Buck · verlagen'], ['boost', 'Boost · verhogen'],
      ['inverting','Buck-boost · inverterend'], ['noninverting','Buck-boost · niet-inverterend']]),
      select('losses','Verliesmodel','ideal',[['ideal','Ideaal'],['real','Met weerstand en diodedaling']]),
      supply(12), {...duty, max: 65}, range('frequency', 'Schakelfrequentie', 'Hz', 2000, 500, 4000, 250),
      inductance, range('capacitance', 'Uitgangscondensator', 'µF', 100, 22, 470, 1),
      range('resistance', 'Belasting R', 'Ω', 30, 12, 68)],
    metrics: [measurement('Gemiddelde uitgang', 'V'), measurement('Spanningsrimpel top–top', 'mV', 1),
      measurement('Spoelstroomrimpel top–top', 'A', 3), measurement('Ideale uitgang bij continue geleiding', 'V'),
      measurement('Tijd zonder spoelstroom', '%', 1), measurement('Ingangsvermogen','W'),
      measurement('Uitgangsvermogen','W'), measurement('Verliesvermogen','W'), measurement('Rendement','%')],
    traces: [['V', trace('output', 'Uitgang'), trace('winding', 'Spoel')], ['A', trace('current', 'Spoel'), trace('capacitor', 'Condensator')],
      ['mJ', trace('energy', 'Magnetisch · spoel'), trace('electric', 'Elektrisch · condensator')],
      ['W',trace('inputPower','Ingang'),trace('outputPower','Uitgang'),trace('loss','Verlies')]],
    phases: {store: 'Aan · energie in de spoel', transfer: 'Uit · spoel levert energie', idle: 'Uit · spoelstroom is nul'},
    stapIds: ['buck-aan','buck-uit','boost-aan','boost-uit','converter-nulstroom','buckboost-inverterend','buckboost-vier-schakelaars'],
    steps: [
      ['Buck aan', 'De bron levert aan de belasting én bouwt magnetische energie in de spoel op. De uitgang ligt onder de ingang.', 'store', {topology: 'buck'}],
      ['Buck uit', 'De diode sluit een kring via spoel en belasting. De spoelspanning wisselt van teken en de stroom daalt.', 'transfer', {topology: 'buck'}],
      ['Boost aan', 'De schakelaar verbindt de spoel met min. De diode spert. De belasting krijgt stroom uit de condensator.', 'store', {topology: 'boost'}],
      ['Boost uit', 'De bron en spoel leveren samen aan de belasting en de condensator. Daardoor kan de uitgang boven de ingang liggen.', 'transfer', {topology: 'boost'}],
      ['Spoelstroom wordt nul', 'Bij lage frequentie, kleine inductantie en een lichte belasting raakt de spoel haar energie al vóór de volgende puls kwijt. De condensator voedt de belasting en de continue-formule wijkt af.',
        'idle', {topology: 'buck', inductance: 2, frequency: 500, resistance: 68}],
      ['Inverterende buck-boost', 'De spoel laadt vanuit de bron. In de uitfase geeft de spoel haar energie af via de diode. De uitgang wordt negatief ten opzichte van de gemeenschappelijke rail.', 'transfer', {topology:'inverting'}],
      ['Niet-inverterende buck-boost', 'S1 en S4 laden de spoel. Daarna verbinden S2 en S3 de spoel met de uitgang. De uitgang blijft positief.', 'transfer', {topology:'noninverting'}]
    ],
    limit: 'Ideaal of met vaste doorlaatspanning en serieweerstand. Geen spoelverzadiging, ESR, schakelverliezen of terugkoppeling. De vier-schakelaarvariant gebruikt twee diagonale fasen en blokkeert terugstroom. Bij discontinue geleiding (DCM) valt de spoelstroom een deel van de periode stil. Dan geldt de eenvoudige dutycycleformule voor continue geleiding niet.',
    exercises: [
      task('Bouw een boostproef met 12 V ingang en een uitgang tussen 19 en 21 V in continue geleiding.',
        'Start rond 40% dutycycle. Kijk of de tijd zonder spoelstroom 0% bedraagt.',
        'De spoel blijft doorgeleiden. Uuit ligt dicht bij 12 / (1 − 0,40) = 20 V.',
        (f, _, p) => p.topology === 'boost' && p.voltage === 12 && f.metrics[0] >= 19 && f.metrics[0] <= 21 && f.metrics[4] === 0),
      task('Maak discontinue geleiding en zet de tijdwijzer in de fase met nul spoelstroom.',
        'Verlaag L en de schakelfrequentie, of gebruik een grotere belastingsweerstand.',
        'De diode blokkeert zodra de spoelstroom nul wordt. De condensator draagt de belasting.', (_, f) => f.phase === 'idle'),
      reading('Bereken de ideale uitgangsspanning volgens de continue-geleidingsformule.',
        'Buck: D × Uin. Boost: Uin / (1 − D). Buck-boost: ±Uin × D / (1 − D). Gebruik D als fractie.',
        'Vergelijk je berekening met de gemeten uitgang. Alleen bij continue geleiding vallen beide vrijwel samen.', 'V', 0.12, f => f.metrics[3]),
      task('Maak een negatieve uitgang.', 'Kies de inverterende buck-boost.', 'Tijdens de overdracht laadt de spoel de condensator met omgekeerde polariteit.', m => m.metrics[0] < 0),
      task('Verhoog de spanning met een niet-inverterende buck-boost.', 'Stel D groter dan 50% in.', 'Bij D > 0,5 is D / (1 − D) groter dan 1.', (m,_,p) => p.topology === 'noninverting' && m.metrics[0] > p.voltage),
      task('Meet verlies en een rendement onder 99%.', 'Kies het niet-ideale verliesmodel.', 'Spanningsval over de diode en weerstand zetten energie om in warmte.', m => m.metrics[7] > 0 && m.metrics[8] < 99)
    ]
  },
  {
    id: 'frequentieregelaar', title: 'Frequentieregelaar', short: 'Frequentieregelaar', level: 'mbo · hbo', model: inverter,
    intro: 'Volg de energie van de ingang via de tussenkring naar drie geschakelde uitgangen.',
    controls: [select('machine','Belasting','motor',[['motor','Asynchrone motor'],['rl','Symmetrische R–L-last']]),
      select('waveform','Schakelwijze','pwm',[['pwm','Sinus-PWM'],['block','Driefasenblokgolf']]),
      range('shaftLoad','Mechanisch lastkoppel','mN·m',5,0,38,1),
      peak(24), range('frequency', 'Motorfrequentie', 'Hz', 40, 10, 70, 5),
      select('carrier', 'PWM-draaggolf', 1200, [[600, '600 Hz'], [1200, '1.200 Hz'], [1800, '1.800 Hz']]),
      range('modulation', 'Modulatiegraad', '%', 80, 10, 100, 5),
      select('capacitance', 'Tussenkringcondensator', 470, [[100, '100 µF'], [220, '220 µF'], [470, '470 µF'], [1000, '1.000 µF']]),
      range('resistance', 'Faseweerstand R', 'Ω', 16, 8, 24),
      select('sequence', 'Fasevolgorde', 'forward', [['forward', 'U–V–W'], ['reverse', 'U–W–V']]),
      range('poles', 'Aantal poolparen', '', 2, 1, 4)],
    metrics: [measurement('Gemiddelde tussenkring', 'V'), measurement('Rimpel tussenkring', 'V'),
      measurement('Grondgolf lijnspanning RMS', 'V'), {...measurement('Synchroon toerental met richting', 'omw/min', 0), bottom:true}, measurement('Rotortoerental','omw/min',0),
      measurement('Slip','%'), measurement('Motorkoppel','mN·m'), measurement('Rotorverlies','W',3)],
    traces: [['V', trace('input', 'Bron · 50 Hz'), trace('bus', 'Tussenkring'), trace('line', 'Lijn U − V'),trace('filtered','U − V na meetfilter')],
      ['A', trace('a', 'Fase U'), trace('b', 'Fase V'), trace('c', 'Fase W')],
      ['p.u.', trace('triangle', 'Driehoekdraaggolf'), trace('ref', 'Sinusreferentie U')],
      ['omw/min',trace('speed','Rotor'),trace('synchronous','Draaiveld')],['%',trace('slip','Slip')], ['mN·m',trace('torque','Koppel')]],
    phases: {'000': 'Nulvector · alle onderste schakelaars', '111': 'Nulvector · alle bovenste schakelaars',
      '001': 'Actieve vector · alleen W boven', '010': 'Actieve vector · alleen V boven', '011': 'Actieve vector · V en W boven',
      '100': 'Actieve vector · alleen U boven', '101': 'Actieve vector · U en W boven', '110': 'Actieve vector · U en V boven'},
    stapIds: ['vfd-gelijkrichten','vfd-buffer','vfd-actief','vfd-nul','vfd-slip','vfd-filter'],
    steps: [
      ['Van AC naar DC', 'De ingang is een virtuele 50 Hz-bron. De diodebrug laadt de tussenkring bij de toppen van beide helften.',
        'positive', {}, 'front'],
      ['Tussenkring als buffer', 'De condensator levert energie wanneer de brug spert. De ingang blijft 50 Hz, ook als je de motorfrequentie wijzigt.',
        'discharge', {}, 'front'],
      ['Actieve invertervector', 'Elke fase vergelijkt zijn sinusreferentie met dezelfde draaggolf. Via de drie takken brengt de inverter spanningspulsen tussen de fasen aan.', '100', {}, 'output'],
      ['Nulvector', 'Met alle fasen op dezelfde rail is de lijnspanning nul. Door de inductantie kan er toch fasestroom lopen.', '000', {}, 'output'],
      ['Draaiveld en slip', 'De rotor loopt achter op het veld. Bij gelijke snelheid zou het inductiekoppel verdwijnen. Vergelijk toerental en slip in de grafieken.', '100', {}, 'output', 'doorsnede'],
      ['Blokgolf en filter', 'De zesstapsblokgolf gebruikt geen draaggolf. Het meetfilter laat snelle veranderingen minder goed door. Vergelijk de ruwe en gefilterde lijnspanning.', '100', {waveform:'block'}, 'filter']
    ],
    limit: 'Eenfase-ingang, ideale inverter en R–L-last of een vereenvoudigde asynchrone motor. Die gebruikt een Kloss-kromme en een afgevlakte V/f-flux. De motor neemt extra actief vermogen op tijdens de actieve schakelfasen. Geen volledig dq-model, schakelverliezen of stroomregeling. De RC-meettak benadert een uitgangsfilter van circa 130 Hz. Het rekenmodel verwaarloost zijn kleine stroom in de inverterbalans. RMS geldt voor de grondgolf van U−V.',
    exercises: [
      task('Stel het draaiveld in op −900 omw/min bij twee poolparen.',
        'n = 60 × f / poolparen. Draai de fasevolgorde om voor een minteken.',
        '30 Hz bij twee poolparen geeft 900 omw/min. U–W–V draait het veld om.', (f, _, p) => p.poles === 2 && f.metrics[3] === -900),
      task('Zet de tijdwijzer in een nulvector terwijl er nog fasestroom loopt.',
        'Bekijk de inverter en kies een nulvector. Vergelijk lijnspanning en fasestroom in de grafiek.',
        'Alle drie de motorklemmen zitten aan dezelfde rail. De spoelen kunnen ondertussen stroom blijven voeren.',
        (_, f) => f.line === 0 && Math.max(Math.abs(f.a), Math.abs(f.b), Math.abs(f.c)) > 0.05),
      reading('Bereken het synchrone toerental met teken.',
        'Vermenigvuldig de motorfrequentie met 60 en deel door het aantal poolparen. Gebruik de fasevolgorde voor het teken.',
        'Dit toerental hoort bij het draaiveld. Een belaste asynchrone motor draait iets langzamer.', 'omw/min', 1, f => f.metrics[3]),
      task('Maak positieve slip met een draaiende rotor onder last.', 'Kies de motor en stel een kleine mechanische last in.', 'De rotor draait iets langzamer dan het veld en levert koppel.', m => m.metrics[4] > 0 && m.metrics[5] > 0 && m.metrics[5] < 100),
      task('Laat de rotor omgekeerd draaien.', 'Wissel twee fasen en gebruik de motorlast.', 'De fasevolgorde keert het draaiveld en daarna de rotor om.', m => m.metrics[4] < 0),
      task('Kies de driefasenblokgolf en controleer dat de ruwe lijnspanning pulst.', 'Wissel schakelwijze en bekijk U − V.', 'Zes actieve toestanden geven samen een driefasige blokgolf.', (m,_,p) => p.waveform === 'block' && m.metrics[2] > 0)
    ]
  }, aanloopLes, gateLes
];

const onderzoek = {
  brug: {
    vraag: 'Hoe beïnvloedt de afvlakcondensator de spanningsrimpel bij dezelfde belasting?',
    invoer: 'capacitance', uitvoer: 1, punten: [0, 100, 220, 470, 1000, 2200],
    constant: 'De bron blijft 16 V piek bij 50 Hz. Dezelfde belasting van 100 Ω blijft aangesloten.'
  },
  pwm: {
    vraag: 'Hoe verandert de gemiddelde spanning van de PWM-puls als die langer aan staat?',
    invoer: 'duty', uitvoer: 0, punten: [10, 25, 40, 60, 80],
    constant: 'Voedingsspanning 12 V. Schakelfrequentie, motor en belasting blijven gelijk.'
  },
  converters: {
    vraag: 'Hoe beïnvloedt de schakelfrequentie de stroomrimpel van de spoel in de buckconverter?',
    invoer: 'frequency', uitvoer: 2, punten: [500, 1000, 1750, 2500, 4000],
    constant: 'Houd de buckschakeling, voedingsspanning, dutycycle, spoel, condensator en belasting gelijk.',
    digits: 3
  }
};
for (const module of modules) {
  if (onderzoek[module.id]) module.onderzoek = onderzoek[module.id];
}
