import {aanloop} from '../elektromotorlab/aanloop.js';
import {gateProef} from './gate.js';
import {format} from './scope.js';

export const aanloopLes = {
  id: 'aanloop', title: 'Relais, contactors en ster-driehoekaanloop', short: 'Ster-driehoekaanloop',
  level: 'vmbo · havo/vwo · mbo · hbo', model: aanloop,
  intro: 'Volg een stuurrelais, bewegende ankers en vermogenscontacten. Vergelijk de steraanloop met direct starten.',
  legenda: 'Blauw: stuurstroom · oranje: vermogensstroom. De stippellijn is een mechanische koppeling.',
  detail: 'Spoel, kern, terugstelveer en drie gekoppelde contacten. De rotor volgt het berekende toerental.',
  moment: f => `Toerental ${format(f.speed,0)} omw/min · slip ${format(100 * f.slip,1)}% · koppel ${format(f.torque,2)} N·m · wikkeling ${format(f.windingVoltage,0)} V`,
  controls: [
    {id: 'keuze', label: 'Aanloop', value: 'star', options: [['star', 'Via ster'], ['direct', 'Direct in driehoek']]},
    {id: 'stertijd', label: 'Omschakeltijd', unit: 's', value: 3, min: 1, max: 5, step: 0.25},
    {id: 'last', label: 'Lastkoppel', unit: 'N·m', value: 0.15, min: 0, max: 0.7, step: 0.05}
  ],
  metrics: [
    {label:'Aanloopstroom', unit:'× referentiestroom', digits:2},
    {label:'Aanloopkoppel', unit:'N·m', digits:2},
    {label:'Hoogste toerental', unit:'omw/min', digits:0},
    {label:'Piek stroom', unit:'× referentiestroom', digits:2}
  ],
  traces: [['omw/min', {id:'speed',label:'Rotor'}], ['N·m', {id:'torque',label:'Motorkoppel'}],
    ['p.u.', {id:'current',label:'Lijnstroom'}, {id:'slip',label:'Slip'}], ['V', {id:'windingVoltage',label:'Wikkelspanning (RMS)'}]],
  phases: {off:'Stuurkring uit', star:'Vermogenskring in ster', open:'Vermogenskring onderbroken', delta:'Vermogenskring in driehoek'},
  stapIds: ['aanloop-spoel','aanloop-ster','aanloop-overgang','aanloop-driehoek','aanloop-vergelijking'],
  steps: [
    ['Spoel en veer', 'Het stuurrelais geeft de contactors vrij. Zonder stroom door een contactorspoel brengt de veer het anker terug. Dan staan de drie hoofdstroomcontacten open.', 'off', {}, null, 'doorsnede'],
    ['Start in ster', 'De stercontactor verbindt U2, V2 en W2 met elkaar. Elke wikkeling krijgt de lijnspanning gedeeld door √3.', 'star'],
    ['Open overgang', 'De stercontactor opent eerst. Tijdens de onderbreking is het motorkoppel nul. De rotor draait door.', 'open'],
    ['Verder in driehoek', 'De driehoekcontactor sluit daarna. Elke wikkeling krijgt de volle lijnspanning. Het koppel kan stijgen.', 'delta'],
    ['Direct vergelijken', 'Bij dezelfde stilstaande motor is het aanloopkoppel in ster een derde van dat in driehoek. De lijnstroom is in ster ook een derde.', 'delta', {keuze:'direct'}]
  ],
  limit: 'Virtuele installatie met een genormaliseerde lijnstroom, benaderde koppel-slipkromme, vaste schakeltijden en een starre rotor. Stroom en koppel springen naar de quasi-stationaire waarde. Geen piek door restflux, vlambogen of omschakeltransiënt binnen een netperiode.',
  exercises: [
    ['Toon de motor in ster.', 'Zoek de fase met één gemeenschappelijk punt voor U2, V2 en W2.', 'De drie wikkelingen delen één zwevend sterpunt.', (_, f) => f.phase === 'star'],
    ['Vind een onderbroken overgang terwijl de rotor draait.', 'Kijk direct nadat de stercontactor opent.', 'De rotor draait nog door op zijn bewegingsenergie.', (_, f) => f.phase === 'open' && f.speed > 50],
    ['Toon de motor in driehoek.', 'Ga voorbij de omschakelpauze.', 'De drie wikkelingen staan nu elk tussen twee lijnen.', (_, f) => f.phase === 'delta'],
    ['Kies direct starten en vergelijk het aanloopkoppel.', 'Gebruik het keuzeveld Aanloop.', 'Direct in driehoek is het aanloopkoppel driemaal zo groot.', (m, _, p) => p.keuze === 'direct' && m.metrics[1] > 1],
    ['Kies een last waarbij de motor tijdens de sterfase niet op gang komt.', 'Een last boven het aanloopkoppel kan de rotor tegenhouden.', 'De motor blijft in ster staan als het aanloopkoppel te klein is.', (_, f) => f.phase === 'star' && f.t > 1 && f.speed === 0],
    ['Zet de tijdwijzer na uitschakelen terwijl de rotor nog draait.', 'Ga naar iets meer dan zeven seconden.', 'De voeding is uit. Last en wrijving remmen de motor.', (_, f) => f.t > 7.07 && f.phase === 'off' && f.speed > 0]
  ]
};

export const gateLes = {
  id: 'gatelading', title: 'MOSFET-gatelading, verliezen en koeling', short: 'Gatelading en koeling',
  level: 'mbo · hbo', model: gateProef,
  intro: 'Volg de lading op de geïsoleerde gate, meet de verliezen en vergelijk de stationaire temperatuur met en zonder koellichaam.',
  legenda: 'Blauw: gate-aansturing · oranje: belastingsstroom.',
  detail: 'Gate boven het kanaal. Oranje pijlen in het koellichaam tonen warmteoverdracht.',
  moment: f => `Gatelading ${format(f.charge,1)} nC · drainspanning ${format(f.drain,1)} V`,
  controls: [
    {id:'voltage', label:'Busspanning', unit:'V', value:24, min:12, max:48, step:2},
    {id:'current', label:'Belastingsstroom', unit:'A', value:4, min:1, max:8, step:1},
    {id:'gateR', label:'Gateweerstand', unit:'Ω', value:39, min:10, max:100, step:1},
    {id:'frequency', label:'Schakelfrequentie', unit:'Hz', value:20000, min:5000, max:40000, step:1000},
    {id:'cooling', label:'Koeling', value:'sink', options:[['sink','Met koellichaam'],['air','Zonder koellichaam']]},
    {id:'losses', label:'Verliesmodel', value:'real', options:[['real','Met verliezen'],['ideal','Ideale referentie']]}
  ],
  metrics: [
    {label:'Totale gatelading', unit:'nC', digits:0},
    {label:'Gemiddeld schakelverlies', unit:'W', digits:3},
    {label:'Gemiddeld geleidingsverlies', unit:'W', digits:3},
    {label:'Berekende junctietemperatuur', unit:'°C', digits:1},
    {label:'Vermogensrendement van de schakeltrap', unit:'%', digits:2}
  ],
  traces: [['V',{id:'gate',label:'Gate–source'},{id:'drain',label:'Drain–source'}],
    ['A',{id:'current',label:'Drainstroom'}], ['nC',{id:'charge',label:'Gate'}], ['W',{id:'watts',label:'Direct verliesvermogen'}]],
  phases: {charge:'Gate laadt · stroom neemt over', miller:'Millerplateau · drainspanning daalt',
    enhance:'Kanaal verder opensturen', on:'Kanaal geleidt', release:'Gate ontlaadt',
    millerOff:'Millerplateau · drainspanning stijgt', off:'Stroom commuteren naar vrijloopdiode'},
  stapIds: ['gate-opladen','gate-miller','gate-geleiding','gate-uitschakelen','gate-koeling'],
  steps: [
    ['De gate opladen', 'Een korte laadstroom bouwt lading op aan de geïsoleerde gate. De MOSFET neemt steeds meer wikkelstroom over van de vrijloopdiode.', 'charge'],
    ['Millerplateau', 'De gate ontvangt nog lading, maar de gatespanning blijft ongeveer gelijk. De drainspanning daalt terwijl de stroom hoog blijft. Dat geeft schakelverlies.', 'miller'],
    ['Volledig geleiden', 'De gate is geladen en er loopt geen blijvende gatestroom. De stroom door de kanaalweerstand veroorzaakt geleidingsverlies.', 'on'],
    ['Afschakelen', 'De gate staat tijdelijk weer op het plateau terwijl de drainspanning stijgt. Daarna neemt de diode de wikkelstroom over.', 'millerOff'],
    ['Verliezen worden warmte', 'Het koellichaam voert dezelfde gemiddelde verlieswarmte bij een kleiner temperatuurverschil af. De temperatuurwaarde beschrijft de eindtoestand na opwarming.', 'on', {}, null, 'doorsnede']
  ],
  limit: 'Stukgewijze benadering voor één MOSFET met inductieve belasting, ideale vrijloopdiode en 50% dutycycle. De tijdas toont de overgangen met ingekorte aantijd. Het gemiddelde verlies gebruikt de ingestelde schakelfrequentie. Geen gate-driververliezen, temperatuurafhankelijke RDS(on), diodeherstel, thermische massa of overspanningsbegrenzing. De ideale referentie rekent met nul verlies; de lading en overgangsvormen dienen ook daar als vergelijking.',
  exercises: [
    ['Zoek het plateau bij inschakelen.', 'De drainspanning daalt terwijl de gatespanning gelijk blijft.', 'De toegevoerde lading verandert vooral de drainspanning.', (_,f) => f.phase === 'miller'],
    ['Toon het plateau bij uitschakelen.', 'Zoek nu stijgende drainspanning.', 'De gate verliest lading terwijl de drainspanning stijgt.', (_,f) => f.phase === 'millerOff'],
    ['Kies het moment zonder gatelaadstroom terwijl het kanaal geleidt.', 'De gate moet volledig geladen zijn.', 'Een geïsoleerde gate voert geen blijvende stroom.', (_,f) => f.phase === 'on'],
    ['Verlaag het gemiddelde schakelverlies door de frequentie te verlagen tot 10.000 Hz of lager.', 'Het energieverlies per puls verandert daarbij niet.', 'Minder overgangen per seconde geven minder gemiddeld verlies.', (_,f,p) => p.frequency <= 10000],
    ['Vergelijk de ideale schakelaar met de niet-ideale. Laat de meter 100% rendement aangeven.', 'Kies de ideale referentie.', 'Zonder verlies is uitgangsvermogen gelijk aan ingangsvermogen.', m => m.metrics[4] === 100],
    ['Kies koeling en houd de berekende junctietemperatuur bij minstens 4 A onder 45 °C.', 'Een koellichaam verlaagt de thermische weerstand. Een kleiner verlies helpt ook.', 'Temperatuurstijging is gemiddeld verliesvermogen maal thermische weerstand.', (m,_,p) => p.current >= 4 && p.cooling === 'sink' && p.losses === 'real' && m.metrics[3] < 45]
  ]
};

for (const lesson of [aanloopLes, gateLes]) {
  lesson.exercises = lesson.exercises.map(([question, hint, feedback, target]) => ({question, hint, feedback, target}));
}
