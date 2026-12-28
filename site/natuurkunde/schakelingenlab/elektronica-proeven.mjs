import { mazen, stap, rlc, opamp, filter, junctie, bjt, mosfet, emc } from './elektronica-model.mjs';
import { onbalans } from '../elektriciteitsnetlab/onbalans.mjs';

const formatter = new Intl.NumberFormat('nl-NL', { maximumSignificantDigits: 4 });
export const getal = value => formatter.format(Math.abs(value) < 1e-14 ? 0 : value);
const series = (label, unit, value) => ({ label, unit, value });
const range = (key, label, unit, min, max, step, initial) => ({ key, label, unit, min, max, step, initial });
const select = (key, label, initial, options) => ({ key, label, initial, options });
const sweep = (label, unit, min, max, lines, log = false) => ({ label, unit, min, max, lines, log });
const degrees = r => r * 180 / Math.PI;
const voltage = range('voltage', 'Bronspanning', 'V', 1, 12, 1, 6);
const action = select('action', 'Schakelstand', 'op', [['op', 'Bron aansluiten'], ['af', 'Bron vervangen door kortsluitpad']]);
const meter = (label, value, unit) => [label, value, unit];

function transients(type) {
  const rc = type === 'rc';
  return {
    title: rc ? 'RC · Condensator laden en ontladen' : 'RL · Zelfinductie in een spoel',
    intro: rc ? 'Volg de spanning, laadstroom en energie in het veld tussen de platen.' : 'Volg hoe de stroom en het magnetisch veld opbouwen en afnemen.',
    fields: [action, voltage, range('resistance', 'Weerstand', 'Ω', 10, 1000, 10, 100),
      range('component', rc ? 'Capaciteit' : 'Zelfinductie', rc ? 'µF' : 'mH', 10, 1000, 10, 100)],
    timing: 'stap', details: [rc ? 'Condensator' : 'Spoel'],
    solve: (a, f) => {
      const first = stap(type, a, 0), duration = 5 * first.tau;
      const t = duration * f, s = stap(type, a, t);
      return { ...s, t, cursor: t * 1000, currents: [s.i], readings: [
        meter('Tijd', t * 1000, 'ms'), meter('Tijdconstante τ', s.tau * 1000, 'ms'),
        meter(rc ? 'Condensatorspanning' : 'Spoelspanning', s.u, 'V'),
        meter('Kringstroom', s.i * 1000, 'mA'), meter('Componentvermogen', s.p * 1000, 'mW'),
        meter('Veldenergie', s.energy * 1000, 'mJ'), meter('Warmte in R per seconde', s.heat, 'W'),
      ], graphs: [sweep('Tijd', 'ms', 0, duration * 1000, [
        series('U(t)', 'V', x => stap(type, a, x / 1000).u),
        series('I(t)', 'mA', x => stap(type, a, x / 1000).i * 1000),
        series('p(t)', 'mW', x => stap(type, a, x / 1000).p * 1000),
      ])] };
    },
    steps: rc ? [
      ['Sluit de bron aan', 'Bij t = 0 is de condensator leeg. De stroom is meteen Ubron/R en neemt af naarmate de condensatorspanning stijgt.', { action: 'op' }, 0],
      ['Lees één tijdconstante af', 'Na één τ = RC is ongeveer 63% van de eindspanning bereikt. De veldenergie groeit met het kwadraat van de spanning.', { action: 'op' }, .2],
      ['Sluit de ontlaadkring', 'De opgeladen condensator stuurt de stroom in omgekeerde richting. De opgeslagen veldenergie gaat als warmte naar de weerstand.', { action: 'af' }, .15],
    ] : [
      ['Sluit de bron aan', 'De spoelspanning is eerst gelijk aan de bronspanning. De stroom kan bij inschakelen niet springen.', { action: 'op' }, 0],
      ['Lees één tijdconstante af', 'Na τ = L/R loopt ongeveer 63% van de eindstroom. Het magnetisch veld en de energie bouwen op.', { action: 'op' }, .2],
      ['Sluit het afbouwpad', 'De spoelspanning keert om terwijl de stroom in dezelfde richting doorloopt. Het veld levert energie aan de weerstand.', { action: 'af' }, .15],
    ],
  };
}

function resonance(type) {
  const seriesCircuit = type === 'rlc-serie';
  return {
    title: seriesCircuit ? 'RLC-seriekring' : 'RLC-parallelkring',
    intro: 'Zoek de resonantie. Vergelijk bronstroom, fase en energie in beide velden.',
    fields: [voltage, range('resistance', 'Weerstand', 'Ω', seriesCircuit ? 2 : 20, seriesCircuit ? 100 : 1000, seriesCircuit ? 1 : 10, seriesCircuit ? 10 : 200),
      range('inductance', 'Zelfinductie', 'mH', 10, 150, 5, 50), range('capacitance', 'Capaciteit', 'µF', 1, 150, 1, 20),
      range('frequency', 'Frequentie', 'Hz', 10, 2000, 1, 159)],
    timing: 'periode', details: ['Condensator', 'Spoel'],
    solve(a, f) {
      const r = rlc(type, a), s = r.sample(f);
      return { ...s, ...r, cursor: a.frequency, currents: seriesCircuit ? [s.i] : [s.iR, s.iL, s.iC, s.i],
        readings: [meter('Resonantiefrequentie', r.f0, 'Hz'), meter('Impedantie |Z|', r.z, 'Ω'), meter('Kwaliteitsfactor Q', r.q, ''),
          meter('Stroomfase t.o.v. bron', degrees(r.angle), '°'), ...(seriesCircuit ? [meter('Kringstroom', r.ir, 'A eff.')] :
            [meter('R-tak', r.ir, 'A eff.'), meter('L-tak', r.il, 'A eff.'), meter('C-tak', r.ic, 'A eff.')]),
          meter('Bronstroom nu', s.i, 'A'), meter('Bronvermogen nu', s.p, 'W'),
          meter('Elektrische veldenergie', s.electric * 1000, 'mJ'), meter('Magnetische veldenergie', s.magnetic * 1000, 'mJ')],
        graphs: [sweep('Frequentie', 'Hz', Math.min(10, r.f0 / 4), Math.max(2000, r.f0 * 4), [
          series('Bronstroom', 'A eff.', x => a.voltage / rlc(type, { ...a, frequency: x }).z),
          series('Impedantie', 'Ω', x => rlc(type, { ...a, frequency: x }).z),
        ], true), { ...sweep('Tijd', 'ms', 0, 1000 / a.frequency, [
          series('U(t)', 'V', x => r.sample(x * a.frequency / 1000).u),
          series('I(t)', 'A', x => r.sample(x * a.frequency / 1000).i),
          series('p(t)', 'W', x => r.sample(x * a.frequency / 1000).p),
        ]), cursor: 1000 * f / a.frequency }],
      };
    },
    steps: [
      ['Onder resonantie', seriesCircuit ? 'De capacitieve reactantie overheerst. De stroom loopt voor op de bronspanning.' : 'De spoeltak trekt meer blindstroom dan de condensatortak. De totale stroom loopt achter.', { frequency: 70 }, .12],
      ['Rond resonantie', seriesCircuit ? 'L en C hebben tegengestelde spanningen met vrijwel gelijke amplitudes. De bron ziet bijna alleen R.' : 'De spoel- en condensatorstromen heffen elkaar bijna op. De bron levert vooral aan de weerstand.', { frequency: 159 }, .22],
      ['Boven resonantie', seriesCircuit ? 'De inductieve reactantie overheerst. De stroom loopt achter.' : 'De condensatortak trekt meer blindstroom dan de spoeltak. De totale stroom loopt voor.', { frequency: 350 }, .35],
    ],
  };
}

function diode(isLed) {
  return {
    title: isLed ? 'Led · Van recombinatie naar licht' : 'Diode · De pn-overgang',
    intro: 'Keer de bronspanning om en zie de junctie en het werkpunt veranderen.',
    fields: [range('voltage', 'Bronspanning', 'V', -5, 5, .1, isLed ? 3.5 : 1.5),
      range('temp', 'Junctietemperatuur', '°C', -20, 85, 5, 25),
      ...(isLed ? [select('colour', 'Ledkleur', 'rood', [['rood', 'Rood'], ['groen', 'Groen'], ['blauw', 'Blauw']])] : [])],
    timing: 'stroom', details: [isLed ? 'Ledchip' : 'Pn-overgang'],
    solve(a) {
      const s = junctie(a);
      return { ...s, currents: [s.i], cursor: s.u,
        readings: [meter('Junctiespanning', s.u, 'V'), meter('Kringstroom', s.i * 1000, 'mA'),
          meter('Bandafstand', s.gap, 'eV'), ...(isLed ? [meter('Schatting golflengte', s.wavelength, 'nm')] : [])],
        graphs: [sweep('Junctiespanning', 'V', Math.min(-1, a.voltage), Math.max(s.u + .035, .5), [
          series('Diodekarakteristiek', 'mA', x => 1000 * s.current(x)),
          series('Belastingslijn', 'mA', x => 1000 * (a.voltage - x) / 330),
        ])] };
    },
    steps: [
      ['Sperrichting', 'De ruimteladingslaag wordt breder. De zeer kleine lekstroom is in de schematische stroompijlen weggelaten.', { voltage: -2 }, 0],
      ['Voorwaartse richting', isLed ? 'Elektronen en gaten recombineren rond de junctie. Een deel van die overgangen levert fotonen.' : 'De ruimteladingslaag versmalt. Elektronen en gaten bereiken de overgang gemakkelijker.', { voltage: isLed ? 3.5 : 1.5 }, .25],
      ['Vergelijk het werkpunt', isLed ? 'Bij een grotere bandafstand hoort een kortere golflengte. Vergelijk de waarde voor blauw met die voor rood.' : 'Bij hogere temperatuur is voor dezelfde voorwaartse stroom minder junctiespanning nodig.', isLed ? { colour: 'blauw', voltage: 4.5 } : { temp: 70, voltage: 1.5 }, .45],
    ],
  };
}

export const proeven = {
  mazen: {
    title: 'Kirchhoff · Twee mazen',
    intro: 'Verander de bronnen. Vergelijk maasstromen met de knooppuntmethode.',
    fields: [range('e1', 'Linker bron E₁', 'V', 0, 20, 1, 12), range('e2', 'Rechter bron E₂', 'V', 0, 20, 1, 6),
      ...[['r1', 'Linker weerstand R₁'], ['r2', 'Rechter weerstand R₂'], ['shared', 'Gedeelde weerstand Rₘ']].map(([key, label]) => range(key, label, 'Ω', 10, 150, 5, 30))],
    timing: 'stroom', details: [],
    solve(a) {
      const r = mazen(a);
      return { ...r, currents: [r.i1, r.i2, r.shared], readings: [
        meter('Maas I₁', r.i1, 'A'), meter('Maas I₂', r.i2, 'A'), meter('Gedeelde tak I₁ − I₂', r.shared, 'A'),
        meter('Knoopspanning', r.u, 'V'), ...r.nodal.map((i, n) => meter(['Knoopmethode links', 'Knoopmethode rechts', 'Knoopmethode midden'][n], i, 'A')),
      ], graphs: [] };
    },
    steps: [
      ['Teken beide mazen', 'Kies voor beide maasstromen de klokwijzerzin. In de gedeelde tak lopen de twee bijdragen tegengesteld.', {}, 0],
      ['Schrijf twee luswetten', 'Links geldt (R₁ + Rₘ) I₁ − Rₘ I₂ = E₁. Rechts geldt −Rₘ I₁ + (R₂ + Rₘ) I₂ = −E₂.', {}, .3],
      ['Los op met één knoop', 'Via de knoopspanning bereken je de drie takstromen opnieuw. Een negatieve stroom betekent dat de gekozen referentierichting omkeert.', { e2: 16, e1: 2 }, .6],
    ],
  },
  rc: transients('rc'),
  rl: transients('rl'),
  'rlc-serie': resonance('rlc-serie'),
  'rlc-parallel': resonance('rlc-parallel'),
  opamp: {
    title: 'Operationele versterker',
    intro: 'Kies de terugkoppeling en volg de uitgang tot aan de voedingsgrenzen.',
    fields: [select('kind', 'Schakeling', 'inv', [['inv', 'Inverterend'], ['niet', 'Niet-inverterend'], ['volg', 'Spanningsvolger'], ['comp', 'Comparator']]),
      range('input', 'Ingangsspanning', 'V', -8, 8, .1, 1), range('reference', 'Comparatorreferentie', 'V', -5, 5, .1, 0),
      range('ratio', 'Verhouding Rf/Rin', '', 1, 10, 1, 2), range('rail', 'Uitgangsgrens ±', 'V', 3, 15, 1, 5)],
    details: [], timing: 'stroom',
    solve(a) {
      const r = opamp(a);
      return { ...r, currents: [a.kind === 'inv' ? (a.input - r.minus) / 10000 : a.kind === 'niet' ? r.minus / 10000 : 0],
        cursor: a.input, readings: [meter('Plus-ingang', r.plus, 'V'), meter('Min-ingang', r.minus, 'V'), meter('Uitgang', r.out, 'V'),
          meter('Bedrijf', r.saturated ? 'Op de grens' : 'Lineair', '')],
        graphs: [sweep('Ingangsspanning', 'V', -8, 8, [series('Uitgang', 'V', x => opamp({ ...a, input: x }).out)])] };
    },
    steps: [
      ['Inverterend', 'Via Rf koppelt de uitgang terug naar de min-ingang. In het lineaire gebied is de versterking −Rf/Rin.', { kind: 'inv' }, 0],
      ['Niet-inverterend', 'De ingang staat op plus. De weerstanden voeren een deel van de uitgang terug naar min. De versterking is 1 + Rf/Rin.', { kind: 'niet' }, .15],
      ['Volger', 'De uitgang meet zichzelf aan de min-ingang. Binnen de rails volgt de uitgang de ingang.', { kind: 'volg', input: 2 }, .2],
      ['Vergelijk zonder terugkoppeling', 'Boven de referentie slaat de uitgang van de comparator bijna meteen naar de positieve grens.', { kind: 'comp', input: 3, reference: 1 }, .4],
    ],
  },
  filters: {
    title: 'Elektronische filters',
    intro: 'Kies een RC-filter. Vergelijk de ingang met de gefilterde uitgang in tijd en frequentie.',
    fields: [select('kind', 'Filter', 'laag', [['laag', 'Laagdoorlaat'], ['hoog', 'Hoogdoorlaat'], ['band', 'Banddoorlaat']]),
      range('cutoff', 'Referentiefrequentie', 'Hz', 50, 2000, 10, 500), range('frequency', 'Signaalfrequentie', 'Hz', 10, 10000, 10, 500)],
    timing: 'periode', details: [],
    solve(a, f) {
      const r = filter(a);
      const vin = Math.sin(2 * Math.PI * f), out = r.gain * Math.sin(2 * Math.PI * f + r.angle);
      const high = filter({ ...a, kind: 'hoog', cutoff: a.cutoff / 3 });
      const stage = high.gain * Math.sin(2 * Math.PI * f + high.angle);
      const currents = a.kind === 'band' ? [stage / 1000, (stage - out) / 1000] :
        [a.kind === 'laag' ? (vin - out) / 1000 : out / 1000];
      return { ...r, vin, out, cursor: a.frequency, currents,
        readings: [meter('Ingang nu', vin, 'V'), meter('Uitgang nu', out, 'V'), meter('Verhouding', r.gain, ''),
          meter('Versterking', 20 * Math.log10(r.gain), 'dB'), meter('Fase', degrees(r.angle), '°')],
        graphs: [sweep('Frequentie', 'Hz', 10, 10000, [
          series('Amplitude', 'dB', x => 20 * Math.log10(r.response(x).gain)), series('Fase', '°', x => degrees(r.response(x).angle)),
        ], true), { ...sweep('Tijd', 'ms', 0, 1000 / a.frequency, [
          series('Ingang', 'V', x => Math.sin(2 * Math.PI * x * a.frequency / 1000)),
          series('Uitgang', 'V', x => r.gain * Math.sin(2 * Math.PI * x * a.frequency / 1000 + r.angle)),
        ]), cursor: 1000 * f / a.frequency }],
      };
    },
    steps: [
      ['Laagdoorlaat', 'Meet over C. Lage frequenties komen vrijwel ongewijzigd door.', { kind: 'laag', frequency: 50 }, .25],
      ['Hoogdoorlaat', 'Wissel R en C om. Meet over R. Hoge frequenties komen vrijwel ongewijzigd door.', { kind: 'hoog', frequency: 4500 }, .25],
      ['Banddoorlaat', 'Buffer de hoogdoorlaat vóór de laagdoorlaat. Dan belast de tweede trap de eerste niet in dit model.', { kind: 'band', frequency: 500 }, .25],
    ],
  },
  bjt: {
    title: 'Bipolaire transistor · NPN',
    intro: 'Verhoog de basisstroom en volg afsnijding, versterking en verzadiging.',
    fields: [range('base', 'Basisspanning vóór 10 kΩ', 'V', 0, 6, .1, 1.6), range('supply', 'Voedingsspanning', 'V', 3, 12, 1, 5),
      range('resistance', 'Collectorweerstand', 'Ω', 100, 1000, 20, 220), range('beta', 'Stroomversterking β', '', 30, 200, 10, 100)],
    timing: 'stroom', details: ['NPN-doorsnede'],
    solve(a) {
      const r = bjt(a);
      return { ...r, currents: [r.ic, r.ib, r.ie], cursor: a.base,
        readings: [meter('Gebied', r.state, ''), meter('Basisstroom', r.ib * 1000, 'mA'), meter('Collectorstroom', r.ic * 1000, 'mA'),
          meter('Emitterstroom', r.ie * 1000, 'mA'), meter('Uce', r.u, 'V')],
        graphs: [sweep('Basisspanning vóór basisweerstand', 'V', 0, 6, [
          series('Collectorstroom', 'mA', x => bjt({ ...a, base: x }).ic * 1000),
          series('Uce', 'V', x => bjt({ ...a, base: x }).u),
        ])] };
    },
    steps: [
      ['Afsnijding', 'In het model geleidt de basis-emitterovergang bij minder dan 0,7 V nog niet.', { base: 0 }, 0],
      ['Actief gebied', 'De emitter injecteert elektronen in de dunne basis. De meeste worden door de collector ingevangen. Een klein deel recombineert in de basis.', { base: 1.6 }, .3],
      ['Verzadiging', 'De voedingsspanning en collectorweerstand begrenzen de collectorstroom. Extra basisstroom verhoogt de collectorstroom vrijwel niet meer.', { base: 5 }, .6],
    ],
  },
  mosfet: {
    title: 'MOSFET · Gate, veld en kanaal',
    intro: 'Laad de gate op. Volg het elektrisch veld, de kanaalvorming en de drainstroom.',
    fields: [action, range('gate', 'Aangelegde gatespanning', 'V', 0, 10, .1, 5), range('resistance', 'Gateweerstand', 'Ω', 100, 1000, 20, 220),
      range('capacitance', 'Gatecapaciteit', 'nF', 1, 100, 1, 10), range('threshold', 'Drempelspanning', 'V', 1, 4, .1, 2)],
    timing: 'stap', details: ['NMOS-doorsnede'],
    solve(a, f) {
      const s = mosfet(a, 0), duration = 5 * s.tau, r = mosfet(a, duration * f);
      return { ...r, currents: [r.id, r.gateCurrent], cursor: duration * f * 1e6,
        readings: [meter('Ugs', r.vgs, 'V'), meter('Gate­stroom', r.gateCurrent * 1000, 'mA'), meter('Drainstroom', r.id * 1000, 'mA'),
          meter('Uds', r.vds, 'V'), meter('Gatelading', r.charge * 1e9, 'nC'), meter('Gateveldenergie', r.energy * 1e9, 'nJ')],
        graphs: [sweep('Tijd', 'µs', 0, duration * 1e6, [
          series('Ugs', 'V', x => mosfet(a, x / 1e6).vgs), series('Gate­stroom', 'mA', x => mosfet(a, x / 1e6).gateCurrent * 1000),
          series('Drainstroom', 'mA', x => mosfet(a, x / 1e6).id * 1000),
        ])] };
    },
    steps: [
      ['Laad de gate', 'Door de gateweerstand loopt tijdelijk laadstroom. Het oxide scheidt de gate elektrisch van het kanaal.', { action: 'op' }, .07],
      ['Boven de drempel', 'Het elektrisch veld trekt elektronen naar het oppervlak. Er ontstaat een geleidend kanaal tussen source en drain.', { action: 'op' }, .43],
      ['Ontlaad de gate', 'De gatestroom keert om langs de gateweerstand. Als de spanning onder de drempel komt, verdwijnt het kanaal.', { action: 'af' }, .6],
    ],
  },
  diode: diode(false),
  led: diode(true),
  emc: {
    title: 'EMC · Elektromagnetische storing',
    intro: 'Vergelijk drie koppelpaden en lees het resterende stoorspectrum af.',
    fields: [select('kind', 'Koppelpad', 'cap', [['cap', 'Capacitief'], ['ind', 'Inductief'], ['geleid', 'Geleid']]),
      select('shield', 'Maatregel aan het koppelpad', 'geen', [['geen', 'Geen'], ['maatregel', 'Scherm / kleiner lusoppervlak']]),
      range('frequency', 'Grondfrequentie stoorbron', 'Hz', 100, 20000, 100, 3000),
      select('cutoff', 'Filter bij de ingang', 0, [[0, 'Zonder filter'], [1000, 'Laagdoorlaat 1 kHz']])],
    timing: 'periode', details: [],
    solve(a, f) {
      const r = emc(a);
      const signal = Math.sin(2 * Math.PI * f);
      return { ...r, signal, currents: [0], readings: [meter('Storing nu', r.sample(f) * 1000, 'mV'),
        ...r.spectrum.map(([hz, u]) => meter(`Storing op ${getal(hz)} Hz`, u * 1000, 'mV piek'))],
        graphs: [{ label: 'Frequentie', unit: 'Hz', min: 0, max: a.frequency * 8, spectrum: r.spectrum.map(([hz, u]) => [hz, 1000 * u]), lines: [] },
          { ...sweep('Tijd', 'ms', 0, 1000 / a.frequency, [
            series('Storing aan de ingang', 'mV', x => r.sample(x * a.frequency / 1000) * 1000),
          ]), cursor: 1000 * f / a.frequency }] };
    },
    steps: [
      ['Capacitief', 'Een veranderende spanning koppelt via een elektrisch veld tussen geleiders. Een geaard scherm verkleint die koppeling.', { kind: 'cap', shield: 'geen' }, .25],
      ['Inductief', 'Een veranderende stroom wekt een magnetisch veld. Een kleiner lusoppervlak van de ontvangende leiding verkleint de gekoppelde flux.', { kind: 'ind', shield: 'maatregel' }, .25],
      ['Geleid', 'Geleide storing komt via een gemeenschappelijke verbinding binnen. Een laagdoorlaat onderdrukt vooral de hogere harmonischen.', { kind: 'geleid', cutoff: 1000 }, .25],
    ],
  },
  onbalans: {
    title: 'Driefasen · Onbalans en nulleider',
    intro: 'Maak de drie ohmse stertakken ongelijk. Vergelijk het vaste en zwevende sterpunt.',
    fields: [select('neutral', 'Nulleider', 'vast', [['vast', 'Aangesloten'], ['los', 'Onderbroken']]),
      range('voltage', 'Lijnspanning', 'V eff.', 230, 690, 10, 400),
      ...[1, 2, 3].map(n => range(`r${n}`, `Weerstand L${n} (0 = uit)`, 'Ω', 0, 160, 10, 80))],
    timing: 'periode', details: [],
    solve(a, f) {
      const r = onbalans(a), s = r.sample(f);
      return { ...r, ...s, currents: [...s.i, s.neutral],
        readings: [meter('Nulstroom', r.iN, 'A eff.'), meter('Sterpuntverschuiving', r.shift ?? 'Ongedefinieerd', r.shift === null ? '' : 'V eff.'),
          ...r.currents.map((i, n) => meter(`L${n + 1} · effectief`, i, 'A')), ...s.u.map((u, n) => meter(`L${n + 1} · takspanning nu`, u ?? 'Ongedefinieerd', u === null ? '' : 'V'))],
        graphs: [{ ...sweep('Tijd', 'ms', 0, 20, [
          ...[0, 1, 2].map(n => series(`L${n + 1}`, 'A', x => r.sample(x / 20).i[n])),
          series('Nulleider', 'A', x => r.sample(x / 20).neutral),
        ]), cursor: 20 * f }] };
    },
    steps: [
      ['Symmetrische ster', 'Drie gelijke stromen staan 120° uit elkaar. Hun som is op ieder moment nul.', {}, .2],
      ['Eén tak verandert', 'De nulleider voert de momentane som van de drie fasestromen terug naar de bron.', { r1: 40 }, .2],
      ['Open de nulleider', 'De takstromen tellen nu zelf tot nul op. Het sterpunt verschuift en de spanningen over de toestellen worden ongelijk.', { r1: 40, neutral: 'los' }, .2],
    ],
  },
};
