import { ventilation, recovery, drainage, trap, wall, thermalField, waterColumn, materials } from './model.js';

export const fmt = (n, digits = 1) => new Intl.NumberFormat('nl-NL', { maximumFractionDigits: digits }).format(n);
const range = (key, label, unit, min, max, step = 1) => ({ key, label, unit, min, max, step });
const choice = (key, label, options) => ({ key, label, options });
// [naam, getoonde tekst, eenheid, waarde, decimalen]; de laatste twee gebruikt Oefenen op het model.
const metric = (name, value, unit, digits = 1) => [name, fmt(value, digits), unit, value, digits];
const samples = (end, f, steps = 24) => Array.from({ length: steps + 1 }, (_, i) => {
  const x = end * i / steps;
  return [x, f(x)];
});
const graph = (title, x, y, points, guides = [], discrete = false) => ({ title, x, y, points, guides, discrete });
const defaultRoom = { inside: 20, outside: 2, people: 3, volume: 95, start: 850 };
const roomControls = [
  range('people', 'Aanwezige personen', '', 0, 6), range('volume', 'Luchtvolume', 'm³', 40, 200, 5),
  range('start', 'CO₂ bij aanvang', 'ppm', 420, 1600, 10)
];
const climate = [
  range('inside', 'Binnenlucht', '°C', 16, 26), range('outside', 'Buitenlucht', '°C', -10, 30)
];
const co2Graph = m => graph('CO₂ gedurende vier uur', 'Tijd (uur)', 'CO₂ (ppm)', samples(4, m.co2),
  [[420, 'Buitenlucht'], [1200, 'Vergelijklijn 1.200 ppm']]);

export const modules = {
  ventilatie: {
    title: 'Natuurlijke en mechanische ventilatie', layer: 'air',
    intro: 'Onderzoek wat open roosters of een afzuigventilator doen met CO₂ en warmteverlies.',
    investigation: 'Bewaar een meting met drie personen. Breng CO₂ na vier uur onder 1.200 ppm met zo weinig mogelijk warmteverlies. Houd het aantal personen gelijk.',
    defaults: { ...defaultRoom, system: 'natural', opening: 100, wind: 6, fan: 90 },
    presets: [['Winteropstelling', {}], ['Wind tegen het schoorsteeneffect', { wind: -14 }], ['Mechanische afvoer', { system: 'fan' }]],
    controls: [
      choice('system', 'Systeem', { natural: 'Twee natuurlijke openingen', fan: 'Mechanische afvoer met toevoerrooster' }),
      range('opening', 'Oppervlak per opening', 'cm²', 0, 300, 10),
      range('wind', 'Wind mee (+) of tegen (−)', 'km/u', -30, 30),
      range('fan', 'Geregeld afzuigdebiet', 'm³/h', 0, 200, 5), ...roomControls, ...climate
    ],
    visible: (key, p) => key === 'fan' ? p.system === 'fan' : !['opening', 'wind'].includes(key) || p.system === 'natural',
    solve: ventilation,
    metrics: (m, p) => [
      metric('Luchtdebiet', m.flow, 'm³/h'), metric('Ventilatievoud', m.ach, 'h⁻¹', 2),
      metric('Gehalte CO₂ na 4 uur', m.co2(4), 'ppm', 0),
      metric('Netto warmte naar buiten', m.power, 'W', 0), metric('Warmte naar buiten in 4 uur', m.power * 4 / 1000, 'kWh', 2),
      ...(p.system === 'natural' ? [metric('Netto drijvende druk', m.pressure, 'Pa', 2),
        metric('Temperatuurbijdrage', m.stack, 'Pa', 2), metric('Windbijdrage', m.wind, 'Pa', 2)] : [])
    ],
    graphs: m => [co2Graph(m)],
    caption: (m, p) => !m.flow ? 'De lucht in huis wordt niet ververst.' :
      (p.system === 'fan' ? 'De ventilator voert lucht af. Evenveel buitenlucht komt door het lage rooster binnen.' :
        m.signedFlow > 0 ? 'Lucht komt laag binnen en gaat via de hoge opening naar buiten.' :
          'De netto druk werkt omgekeerd. Lucht komt hoog binnen en gaat laag naar buiten.'),
    stapIds: ['vent-luchtweg', 'vent-wind', 'vent-voud', 'vent-co2'],
    steps: [
      ['Volg de lucht', 'Twee openingen vormen samen een luchtweg. Bij koud weer is de binnenlucht lichter en kan die boven wegstromen. Bekijk de onderste opening.', 0],
      ['Keer de wind om', 'Wind kan de stroming door het temperatuurverschil versterken of omkeren. Een negatieve drijvende druk geeft hier toevoer boven.', 1],
      ['Meet het ventilatievoud', 'De afzuigventilator houdt in deze opstelling het ingestelde debiet vast. Deel 90 m³/h door 95 m³ om ongeveer 0,95 luchtwisselingen per uur te vinden.', 2],
      ['Volg CO₂ en energie', 'Mensen ademen CO₂ uit. Verse lucht voert die af. Meer verversing verlaagt op den duur de CO₂, maar voert bij koud weer ook meer warmte af.', 2]
    ],
    formula: 'n = Q/V. C(t) = Cb + (C₀ − Cb)e⁻ⁿᵗ + (1000·G/Q)(1 − e⁻ⁿᵗ), met G in L/h, Q in m³/h en t in uren. Bij Q = 0 stijgt C lineair.',
    limit: 'Eén goed gemengde ruimte, 420 ppm buiten en 18 L CO₂ per persoon per uur. Natuurlijke ventilatie gebruikt twee gelijke gaten op 4 m hoogteverschil. De afzuiging veronderstelt genoeg toevoer. De vergelijklijn is een onderzoeksdoel.',
    questions: [
      ['Welke route volgt lucht bij positieve drijvende druk?', 'Laag naar binnen, hoog naar buiten', ['Hoog naar binnen, laag naar buiten', 'Door beide roosters naar buiten'], 'De netto druk over beide roosters bepaalt de route.'],
      ['Wat gebeurt er met CO₂ in een bezette ruimte zonder luchtverversing?', 'Het stijgt lineair in dit model', ['Het blijft op het startniveau', 'Het zakt richting buitenlucht'], 'Iedere persoon voegt elk uur evenveel CO₂ toe.'],
      ['Wat doet extra buitenlucht op een koude dag bij gelijke binnentemperatuur?', 'Het warmteverlies neemt toe', ['Het warmteverlies neemt af', 'Het warmteverlies blijft gelijk'], 'Elke extra kubieke meter lucht moet worden opgewarmd.']
    ],
    calculation: variant => {
      const flow = 60 + 15 * variant;
      const volume = 90 + 10 * (variant % 4);
      return [`Het debiet is ${flow} m³/h bij een luchtvolume van ${volume} m³. Bereken het ventilatievoud.`, flow / volume, 'h⁻¹', 'Deel het debiet door het luchtvolume.', ['Debiet ÷ volume', 'Volume ÷ debiet', 'Debiet × volume']];
    }
  },
  wtw: {
    title: 'Balansventilatie met warmteterugwinning', layer: 'air',
    intro: 'Meet vier luchttemperaturen rond het platenpakket. Onderzoek luchtkwaliteit, teruggewonnen warmte en stroomgebruik.',
    investigation: 'Bewaar een meting met de bypass open. Sluit hem en vergelijk de toevoertemperatuur, CO₂ en het ventilatieverlies bij hetzelfde debiet.',
    defaults: { ...defaultRoom, flow: 110, efficiency: 80, bypass: false },
    presets: [['Winter, via platenpakket', {}], ['Winter, bypass open', { bypass: true }], ['Zomeravond, bypass open', { inside: 26, outside: 17, bypass: true }]],
    controls: [
      range('flow', 'Toevoer én afvoer', 'm³/h', 0, 250, 5),
      range('efficiency', 'Temperatuurrendement', '%', 0, 95, 5),
      choice('bypass', 'Luchtroute', { false: 'Via wisselaar', true: 'Via bypass' }), ...climate, ...roomControls
    ],
    visible: (key, p) => key !== 'efficiency' || !p.bypass,
    solve: recovery,
    metrics: (m, p) => [
      ...(p.flow ? [metric('Toevoer naar woning', m.supply, '°C'), metric('Afvoer naar buiten', m.exhaust, '°C')] : []),
      metric('Teruggewonnen vermogen', m.recovered, 'W', 0), metric('Netto ventilatieverlies', m.loss, 'W', 0),
      metric('Netto ventilatieverlies in 4 uur', m.loss * 4 / 1000, 'kWh', 2),
      metric('Ventilatorstroom in 4 uur', m.fanPower * 4 / 1000, 'kWh', 3),
      metric('Ventilatievoud', m.ach, 'h⁻¹', 2), metric('Gehalte CO₂ na 4 uur', m.co2(4), 'ppm', 0)
    ],
    graphs: (m, p) => [
      ...(p.flow ? [graph('Vier meetpunten in de luchtunit', 'Meetpunt', 'Temperatuur (°C)',
        [[1, p.outside], [2, m.supply], [3, p.inside], [4, m.exhaust]], [], true)] : []), co2Graph(m)
    ],
    graphNote: 'Bij de temperatuurpunten geldt 1 = buitenlucht, 2 = toevoer woning, 3 = retour uit woning, 4 = afvoer buiten.',
    caption: (m, p) => !p.flow ? 'Beide ventilatoren staan stil.' :
      p.bypass ? 'De lucht gaat om het platenpakket heen. Beide luchtstromen houden hun eigen temperatuur.' :
        'De twee luchtstromen lopen gescheiden langs de platen. Warmte kan door de platen heen.',
    stapIds: ['wtw-luchtwegen', 'wtw-rendement', 'wtw-bypass', 'wtw-zomer'],
    steps: [
      ['Volg twee aparte luchtwegen', 'De toevoerventilator blaast verse lucht naar woon- en slaapkamers. De andere ventilator zuigt lucht af uit keuken en badkamer.', 0],
      ['Meet vóór en na de platen', 'Bij 80% rendement overbrugt de verse lucht 80% van het verschil tussen buiten- en binnentemperatuur. De afvoerlucht koelt evenveel af bij gelijke debieten.', 0],
      ['Open de bypass', 'De lucht passeert het platenpakket niet meer. Het debiet bepaalt nog steeds de luchtverversing, dus de CO₂-grafiek blijft gelijk.', 1],
      ['Onderzoek een zomeravond', 'Als het buiten koeler is en je het huis wilt afkoelen, kun je de koele lucht direct toevoeren. Vergelijk daarvoor de toevoertemperaturen.', 2]
    ],
    formula: 'Ttoe = Tbuiten + η(Tbinnen − Tbuiten). P = ρcₚQΔT/3600. Bij balans is de overgedragen warmte aan toevoer én afvoer even groot.',
    limit: 'Gelijke volumestromen, constante luchteigenschappen, droog en voelbaar warmtetransport. Vorstbeveiliging, lekstromen, filters en vochtterugwinning zijn buiten dit model. Het ventilatorverbruik volgt een voorbeeldcurve.',
    questions: [
      ['Wat gaat in een goed werkende platenwisselaar door de plaat?', 'Warmte', ['Afvoerlucht', 'Toevoerlucht'], 'De platen geleiden warmte en houden de luchtstromen gescheiden.'],
      ['Wat verandert bij een open bypass en gelijk debiet?', 'De warmteterugwinning stopt', ['De CO₂ stijgt door de bypass', 'De afzuiging stopt'], 'De bypass leidt beide stromen langs de wisselaar heen.'],
      ['Wanneer helpt een open bypass om met buitenlucht te koelen?', 'Buiten is koeler dan binnen', ['Buiten en binnen zijn even warm', 'Buiten is warmer dan binnen'], 'Koude buitenlucht komt dan zonder voorverwarming binnen.']
    ],
    calculation: variant => {
      const outside = 2 + variant % 5;
      const efficiency = 60 + 5 * (variant % 7);
      return [`Buiten is het ${outside} °C, binnen 20 °C. Bereken de toevoertemperatuur bij ${efficiency}% rendement.`,
        outside + efficiency / 100 * (20 - outside), '°C', 'Tel bij de buitentemperatuur het aangegeven deel van het temperatuurverschil op.', ['Buitentemperatuur + rendement × verschil', 'Binnentemperatuur + rendement × verschil', 'Rendement × buitentemperatuur']];
    }
  },
  riolering: {
    title: 'Riolering', layer: 'water',
    intro: 'Loos water in de standleiding en bekijk de liggende buis. Meet afvoercapaciteit, waterdiepte en onderdruk.',
    investigation: 'Vergelijk een vernauwde beluchting met een open dakbeluchting. Houd de buis en lozing gelijk. Welke meter verandert? Vergroot daarna alleen het afschot.',
    defaults: { diameter: 110, slope: 1, pipe: 'smooth', inflow: 2, vent: 'open' },
    presets: [['Vrije afvoer', {}], ['Beluchting verstopt', { vent: 'blocked' }], ['Kleine, vlakke buis', { diameter: 75, slope: 0.3, inflow: 3 }]],
    controls: [
      range('diameter', 'Binnendiameter', 'mm', 50, 160, 5), range('slope', 'Afschot', '%', 0, 5, 0.1),
      choice('pipe', 'Binnenwand', { smooth: 'Glad', rough: 'Ruw' }),
      range('inflow', 'Lozing (vier seconden)', 'L/s', 0, 5, 0.1),
      choice('vent', 'Dakbeluchting', { open: 'Vrij', narrow: 'Vernauwd', blocked: 'Verstopt, alleen luchtlekken' })
    ],
    solve: drainage,
    metrics: m => [
      metric('Afvoer tijdens puls', m.flow, 'L/s', 2), metric('Capaciteit bij halfvol', m.limit, 'L/s', 2),
      metric('Waterdiepte', m.depth * 1000, 'mm'), metric('Gemiddelde watersnelheid', m.velocity, 'm/s', 2),
      metric('Niet doorgevoerd in 4 s', m.queued, 'L', 2), metric('Piekdruk t.o.v. kamer', m.peak, 'Pa', 0),
      metric('Gelijkwaardige waterkolom', Math.abs(waterColumn(m.peak)), 'mm')
    ],
    graphs: m => [graph('Luchtdruk in de standleiding', 'Tijd (s)', 'Relatieve druk (Pa)', samples(16, m.pressure, 64),
      [[0, 'Kamerdruk']])],
    caption: (m, p) => {
      if (!p.inflow) return 'Zonder lozing stroomt er geen water en blijft de luchtdruk gelijk.';
      return (m.flow ? 'De eerste vier seconden stroomt er water onderin de liggende buis. ' : 'Het model voert geen water af bij nul afschot. ')
        + (m.queued > 0.00001 ? 'De lozing overschrijdt de halfvol-capaciteit. ' : '')
        + (p.vent === 'blocked' ? 'De dakbeluchting is afgesloten.' : 'Via het dak stroomt lucht de standleiding in. Daarna herstelt de druk zich.');
    },
    stapIds: ['riool-lozing', 'riool-afschot', 'riool-beluchting', 'riool-herstel'],
    steps: [
      ['Volg de lozing', 'Water valt door de standleiding en stroomt daarna onderin de afvoerbuis. Boven het water blijft ruimte voor lucht.', 0],
      ['Vergelijk afschot en diameter', 'Afschot is het hoogteverschil per meter. Bij 1% loopt de buis één centimeter per meter omlaag. De halfvol-capaciteit neemt toe met diameter en afschot.', 2],
      ['Sluit de dakbeluchting af', 'De vallende lozing neemt lucht mee. Met weinig aanvoer van verse lucht ontstaat een grotere onderdruk bij de aansluiting.', 1],
      ['Bekijk het herstel', 'Na vier seconden stopt de lozing. Via de dakbeluchting en eventuele lekken wordt het drukverschil kleiner. Een hogere onderdruk kan aan een waterslot trekken.', 1]
    ],
    formula: 'Manning: Q = A·Rh²ᐟ³·√S/n, met Rh = nat oppervlak/natte omtrek. Voor de drukpuls gebruiken we C·dp/dt = −q − Gp.',
    limit: 'Eenparige stroming in een rechte cirkelbuis tot halfvol. Daarna telt de proef niet-doorgevoerd volume tijdens de puls. Geen volle buis, terugstuwing of bochtverliezen. De drukpuls is een apart voorbeeldmodel zonder golven en overdruk.',
    questions: [
      ['Wat betekent 1% afschot?', '1 cm daling per meter', ['1 mm daling per meter', '1 graad hoek'], 'Eén procent is één honderdste van de horizontale lengte.'],
      ['Wat doet een vrije dakbeluchting tijdens een afvoerpuls?', 'Ze beperkt onderdruk door lucht toe te voeren', ['Ze duwt met water tegen de lozing', 'Ze verkleint de binnendiameter'], 'Lucht kan het tekort bij de vallende stroom aanvullen.'],
      ['Wat kun je doen als een afvoer bij gelijke lozing de halfvol-grens bereikt?', 'De diameter vergroten', ['Het afschot verkleinen', 'Een ruwere buis plaatsen'], 'Een grotere buis heeft meer natte doorsnede bij dezelfde relatieve vulling.']
    ],
    calculation: variant => {
      const length = 2 + variant;
      const slope = 1 + variant % 3;
      return [`Een buis is ${length} m lang en ligt onder ${slope}% afschot. Hoeveel daalt het uiteinde?`, length * slope, 'cm', 'Bij 1% daalt de buis 1 cm per meter.', ['Lengte in m × afschot in %', 'Lengte in m ÷ afschot in %', 'Lengte in m + afschot in %']];
    }
  },
  sifon: {
    title: 'Sifon en waterslot', layer: 'water',
    intro: 'Verander de druk aan de rioolzijde of laat dagen verstrijken. Meet hoeveel water nodig is om rioollucht tegen te houden.',
    investigation: 'Bewaar een verse sifon als vergelijking. Zoek na hoeveel ongebruikte dagen een onderdruk van 100 Pa voor het eerst lucht laat passeren.',
    defaults: { seal: 50, days: 0, evaporation: 1.5, pressure: -100 },
    presets: [['Vers gevuld', {}], ['Lang ongebruikt', { days: 27 }], ['Sterke onderdruk', { pressure: -520 }]],
    controls: [
      range('seal', 'Diepte direct na vullen', 'mm', 25, 80), range('days', 'Dagen zonder gebruik', 'dagen', 0, 60),
      range('evaporation', 'Verdamping per dag', 'mm/dag', 0, 3, 0.1),
      range('pressure', 'Druk riool t.o.v. kamer', 'Pa', -800, 800, 10)
    ],
    solve: trap,
    metrics: (m, p) => [
      metric('Resterend waterslot', m.depth, 'mm'), metric('Druk bij doorslag', m.limit, 'Pa', 0),
      metric('Gevraagd peilverschil (vóór doorslag)', waterColumn(p.pressure), 'mm'),
      ['Gasbarrière', m.broken ? 'Doorbroken' : 'Gesloten', ''],
      ['Droog na', Number.isFinite(m.dryAfter) ? fmt(m.dryAfter) : 'Geen verdamping', Number.isFinite(m.dryAfter) ? 'dagen' : '']
    ],
    graphs: (m, p) => [graph('Waterslot bij ongebruik', 'Tijd (dagen)', 'Diepte (mm)', samples(60, m.remaining, 30),
      [[Math.abs(waterColumn(p.pressure)), 'Nodig bij deze druk']])],
    caption: (m, p) => !m.depth ? 'Het waterslot is droog. De open buis verbindt kamer en riool.' :
      m.broken ? (p.pressure < 0 ? 'Door de onderdruk kan kamerlucht de sifon passeren naar het riool.' :
        'Door de overdruk kan rioollucht de sifon passeren naar de kamer.') :
        'Het water sluit de buis af. Een drukverschil maakt de twee waterpeilen ongelijk.',
    stapIds: ['sifon-waterslot', 'sifon-peilen', 'sifon-verdampen', 'sifon-doorslag'],
    steps: [
      ['Vind het waterslot', 'Na gebruik blijft er water in de bocht staan. Dat water onderbreekt de open weg van riool naar kamer.', 0],
      ['Lees beide peilen', 'De hoogste druk duwt het water omlaag aan die kant. Daardoor komt aan de andere kant het peil hoger te staan.', 0],
      ['Laat water verdampen', 'Bij lang ongebruik zakt het waterpeil. Het waterslot kan al lucht doorlaten vóór al het water verdampt is.', 1],
      ['Test doorslag', 'Bij voldoende drukverschil kan lucht langs de afsluiting. Herstel een droog waterslot door opnieuw water in de afvoer te laten lopen.', 2]
    ],
    formula: 'Δp = ρgΔh. In dit voorbeeld is de kritische |Δh| gelijk aan de resterende diepte van het waterslot.',
    limit: 'Symmetrisch profiel vóór doorslag. Constante verdamping zonder bijvulling. Het model bepaalt of gas kan passeren bij de ingestelde druk. Het simuleert geen blijvende leegzuiging, borrelturbulentie of overloop.',
    questions: [
      ['Wat sluit rioollucht af?', 'Water dat in de bocht blijft staan', ['Het hoogteverschil van het dak', 'De diameter van het rooster'], 'Over de volle doorsnede staat op één plek water.'],
      ['Welke kant heeft het hoogste waterpeil bij onderdruk in het riool?', 'De rioolzijde', ['De kamerzijde', 'Beide peilen blijven altijd gelijk'], 'Aan de kamerzijde drukt de hogere luchtdruk het water omlaag.'],
      ['Kan een ondiep waterslot vóór droogvallen al gas doorlaten?', 'Ja, als het drukverschil groot genoeg is', ['Nee, zolang er ergens water staat', 'Alleen als de kamertemperatuur onder nul komt'], 'De druk kan het water opzij duwen en een gasweg openen.']
    ],
    calculation: variant => {
      const start = 35 + (variant % 6) * 5;
      const days = 4 + variant;
      return [`Het verse waterslot is ${start} mm diep. Elke dag verdwijnt 1,5 mm. Hoe diep is het nog na ${days} dagen?`,
        start - 1.5 * days, 'mm', 'Trek het verlies per dag maal het aantal dagen af van de begindiepte.', ['Begindiepte − (verlies per dag × dagen)', 'Begindiepte + (verlies per dag × dagen)', 'Begindiepte − verlies per dag']];
    }
  },
  isolatie: {
    title: 'Gebouwisolatie', layer: 'heat',
    intro: 'Bouw een gevel op uit lagen. Meet de U-waarde en volg het temperatuurverloop van binnen naar buiten.',
    investigation: 'Bewaar een gevel zonder isolatie. Zoek hoeveel steenwol nodig is om bij hetzelfde weer het warmteverlies tot minder dan een derde terug te brengen. Probeer daarna houtvezel.',
    defaults: { inside: 20, outside: 2, material: 'steenwol', thickness: 100, area: 35, hours: 24 },
    presets: [['Steenwol in de gevel', {}], ['Zonder isolatie', { thickness: 0 }], ['Dikkere houtvezellaag', { thickness: 180, material: 'houtvezel' }]],
    controls: [
      choice('material', 'Isolatiemateriaal', Object.fromEntries(Object.entries(materials).map(([id, m]) => [id, m.name]))),
      range('thickness', 'Isolatiedikte', 'mm', 0, 240, 5), range('area', 'Oppervlak van de gevel', 'm²', 5, 100),
      range('hours', 'Duur bij dit weer', 'uur', 1, 72), ...climate
    ],
    solve: wall,
    metrics: m => [
      metric('Totale R-waarde', m.resistance, 'm²K/W', 2), metric('Warmtedoorgang (U-waarde)', m.u, 'W/(m²K)', 3),
      metric('Warmtestroom per m²', m.flux, 'W/m²'), metric('Warmtestroom gevel', m.power, 'W'),
      metric('Warmte door gevel in gekozen tijd', m.energy, 'kWh', 2)
    ],
    graphs: (m, p) => [graph('Temperatuur tussen de gevellagen', 'Vanaf binnenoppervlak (mm)', 'Temperatuur (°C)', m.profile,
      [[p.inside, 'Binnenlucht'], [p.outside, 'Buitenlucht']])],
    caption: (m, p) => (m.flux === 0 ? 'Binnen en buiten zijn even warm. Er is geen netto warmtestroom.' :
      'Warmte stroomt van ' + (m.flux > 0 ? 'binnen naar buiten.' : 'buiten naar binnen.'))
      + (p.thickness ? ' De doorsnede toont de isolatielaag tussen binnen- en buitenblad.' : ' In deze gevel zit geen isolatielaag.'),
    stapIds: ['iso-lagen', 'iso-weerstand', 'iso-u-waarde', 'iso-kwh'],
    steps: [
      ['Herken de lagen', 'Van binnen naar buiten zie je pleister, baksteen, isolatie en gevelsteen. Volg de meetpunten aan de grenzen tussen de lagen.', 0],
      ['Meet de weerstand', 'Warmte gaat moeilijker door een dikke laag of een materiaal met lage warmtegeleiding. De laagweerstand is de dikte gedeeld door λ.', 2],
      ['Zet R om in U', 'Tel de weerstanden van de lagen en beide luchtfilms op. De U-waarde is één gedeeld door die totale weerstand.', 0],
      ['Van watts naar kWh', 'Vermenigvuldig U met het oppervlak en met het temperatuurverschil. Vermenigvuldig het vermogen in kW met het aantal uren om het warmteverlies in kWh te vinden.', 1]
    ],
    formula: 'R = Rsi + Σ(d/λ) + Rse. U = 1/R. P = UA(Tbinnen − Tbuiten). Negatieve P geeft warmtetoetreding.',
    limit: 'Stationaire 1D-geleiding, vaste luchtovergangsweerstanden, droge materialen en een homogeen gevelvlak. Geen zon, infiltratie of naden. Vermogen en energie gelden alleen voor dit gevelvlak.',
    questions: [
      ['Wat doet dikkere isolatie met de U-waarde?', 'De U-waarde daalt', ['De U-waarde stijgt', 'De U-waarde blijft gelijk'], 'Een dikkere laag vergroot de weerstand. U is één gedeeld door R.'],
      ['Welke laag heeft de grootste temperatuurdaling bij dezelfde warmtestroom?', 'De laag met de grootste weerstand', ['De laag met de kleinste weerstand', 'Elke laag heeft dezelfde daling'], 'De temperatuurdaling per laag is warmtestroom maal laagweerstand.'],
      ['Wat gebeurt met het vermogen als je het geveloppervlak verdubbelt?', 'Het verdubbelt', ['Het halveert', 'Het blijft gelijk'], 'Door elke vierkante meter gaat evenveel warmte als vóór de vergroting.']
    ],
    calculation: variant => {
      const r = 2 + variant * 0.5;
      return [`De totale warmteweerstand is ${fmt(r)} m²K/W. Bereken de U-waarde.`, 1 / r, 'W/(m²K)', 'Neem het omgekeerde van de totale weerstand. Geef minstens twee decimalen.', ['1 ÷ totale weerstand', 'Totale weerstand × 100', 'Totale weerstand × totale weerstand']];
    }
  },
  koudebruggen: {
    title: 'Koudebruggen en condensatie', layer: 'heat',
    intro: 'Bekijk het temperatuurveld rond een betonnen vloerrand. Vergelijk de binnenoppervlaktetemperatuur met het dauwpunt.',
    investigation: 'Bewaar beton door de isolatie bij 75% vochtigheid. Vergelijk een isolerende onderbreking en isolatie langs de vloerrand. Zoek bij elk detail wanneer het dauwpunt wordt bereikt.',
    defaults: { inside: 20, outside: -5, humidity: 75, detail: 'through' },
    presets: [['Beton door de isolatie', {}], ['Isolerende onderbreking', { detail: 'break' }], ['Doorlopende buitenisolatie', { detail: 'wrapped' }]],
    controls: [
      choice('detail', 'Constructiedetail', { through: 'Beton door de isolatielaag', break: 'Isolerende onderbreking', wrapped: 'Isolatie langs de vloerrand', plain: 'Gevel zonder vloerrand' }),
      range('humidity', 'Relatieve vochtigheid binnen', '%', 25, 95), ...climate
    ],
    solve: thermalField,
    metrics: m => [
      metric('Koudste binnenoppervlak', m.min, '°C'), metric('Dauwpunt van de binnenlucht', m.dew, '°C'),
      metric('Oppervlak boven (+) of onder (−) dauwpunt', m.margin, 'K', 2), metric('Warmte door detailstrook', m.loss, 'W/m'),
      metric('Extra warmte t.o.v. gewone gevel', m.extra, 'W/m', 2),
      ['Oppervlaktecondensatie', m.margin <= 0 ? 'Mogelijk' : 'Geen volgens dauwpunt', '']
    ],
    graphs: m => [graph('Temperatuur langs het binnenoppervlak', 'Hoogte boven onderrand (m)', 'Temperatuur (°C)',
      m.surface.map((temp, j) => [(m.ny - j - 0.5) * m.dy, temp]).reverse(), [[m.dew, 'Dauwpunt']])],
    caption: (m, p) => {
      const location = p.detail === 'plain' ? 'De gevel heeft geen betonnen vloerrand.' :
        'De gekleurde doorsnede toont hoe de vloerrand het temperatuurveld verandert.';
      return location + (m.margin <= 0 ? ' Een deel van het binnenoppervlak bereikt het dauwpunt.' :
        ' Het binnenoppervlak blijft boven het dauwpunt.');
    },
    stapIds: ['brug-vloerrand', 'brug-dauwpunt', 'brug-onderbreking', 'brug-doorlopen'],
    steps: [
      ['Volg de vloerrand', 'Waar beton de isolatie onderbreekt, kan lokaal meer warmte naar buiten. Aan de binnenkant kan het oppervlak daar kouder zijn.', 0],
      ['Vergelijk met het dauwpunt', 'Koelt lucht bij een oppervlak af tot het dauwpunt, dan kan waterdamp daar condenseren. Meer vocht geeft bij dezelfde luchttemperatuur een hoger dauwpunt.', 0],
      ['Onderbreek het betonpad', 'Een isolerende onderbreking maakt de snelle warmteweg minder geleidend. Kijk in de grafiek of de koudste plek warmer wordt.', 1],
      ['Laat isolatie doorlopen', 'Als isolatie de rand bedekt, moet warmte ook daar door de isolatielaag. Vergelijk de condensatiemarge en het extra warmteverlies.', 2]
    ],
    formula: 'Stationaire 2D-balans per cel: ΣGᵢⱼ(Tⱼ − Tᵢ) = 0. De materiaalgrenzen gebruiken twee halve laagweerstanden in serie. Het dauwpunt volgt uit de Magnus-benadering.',
    limit: 'Een 2D-strook per meter gevellengte, vaste oppervlakteweerstanden en rechte adiabatische boven- en onderrand. Geen vochttransport, schimmelberekening, bevestigers of normberekening van ψ. Dit onderzoekt oppervlakterisico.',
    questions: [
      ['Waarom koelt de binnenzijde bij een koudebrug in de winter verder af?', 'De warmte kan lokaal makkelijker naar buiten', ['De buitenlucht wordt binnen kouder dan buiten', 'Lucht kan altijd door beton stromen'], 'Een doorgaande geleider vormt een route met minder warmteweerstand.'],
      ['Wanneer kan hier oppervlaktecondensatie ontstaan?', 'Het oppervlak is op of onder het dauwpunt', ['De buitentemperatuur is hoger dan het dauwpunt', 'Het oppervlak is warmer dan de binnenlucht'], 'De lucht kan bij een voldoende koud oppervlak verzadigd raken.'],
      ['Wat helpt direct tegen de extra warmtestroom via beton?', 'Isolatie langs de betonnen rand laten doorlopen', ['De binnenlucht vochtiger maken', 'De isolatie ter plekke weghalen'], 'De warmte moet dan ook bij het beton eerst door een isolatielaag.']
    ],
    calculation: variant => {
      const surface = 10 + variant % 6;
      const dew = 12.5 + (variant % 3) * 0.5;
      return [`Het oppervlak is ${surface} °C. Het dauwpunt is ${fmt(dew)} °C. Bereken de condensatiemarge (oppervlak min dauwpunt).`,
        surface - dew, 'K', 'Trek het dauwpunt af van de oppervlaktetemperatuur. Een negatieve waarde wijst op kans op condensatie.', ['Oppervlaktetemperatuur − dauwpunt', 'Dauwpunt − oppervlaktetemperatuur', 'Oppervlaktetemperatuur + dauwpunt']];
    }
  }
};
