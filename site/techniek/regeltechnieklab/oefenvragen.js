// Oefenen op het model voor Regeltechniek (zie ../oefenen/LEESMIJ.md).
// Elk onderdeel krijgt schuiven (inputs), een model dat 60 s regelkring doorrekent en meetwaarden.
// De gedeelde motor maakt daar zelf voorspel- en instelvragen van; hier staan de reken- en eigen vragen.
import {range, choice, metric} from '../machines/gegevens.js';
import {keuzeStap, schud, kies, fmt as f} from '../oefenen/motor.js';
import {defaults, initial, step, dt, targetUnit, targetFor, rpm, response, frequency, margins} from './model.js';

export const EIND = 60;
const KIND = {'Open kring': 'Open', 'Aan-uitregeling': 'Aan-uit', 'P-regeling': 'P', 'PI-regeling': 'PI', 'PID-regeling': 'PID'};
const AANUIT = {Aan: true, Uit: false};
const DIGITS = {heat: 1, tank: 2, motor: 0, second: 2};
const EIND_NAAM = {heat: 'Eindtemperatuur', tank: 'Eindpeil', motor: 'Eindtoerental', second: 'Eindwaarde'};

// Rekent de regelkring door tot `tot` seconden. Geeft de eindtoestand, grafiekrijen en kengetallen.
export function simuleer(p, tot = EIND) {
  const s = initial(p), rows = [];
  const y0 = s.y;
  let hoog = -Infinity, laag = Infinity, bereikt = null;
  const record = () => {
    const [P, I, D, F] = s.terms;
    rows.push({x: s.t, y: s.y, goal: p.target, measure: s.measured ?? s.y, u: s.u, P, I, D, F});
  };
  record();
  const n = Math.round(tot / dt);
  for (let i = 0; i < n; i++) {
    step(p, s);
    if (s.t >= tot / 2) { hoog = Math.max(hoog, s.y); laag = Math.min(laag, s.y); }
    if (bereikt === null && (p.target >= y0 ? s.y >= p.target : s.y <= p.target)) bereikt = s.t;
    if (s.n % 5 === 0) record();
  }
  return {s, rows, hoog, laag, bereikt};
}

// Schuifwaarden (met leesbare keuzes) → parameters van model.js.
export function naarModel(module, params) {
  const p = {...defaults, ...(module.params ?? {}), ...params};
  if (params.kind) p.kind = KIND[params.kind] ?? params.kind;
  for (const k of ['anti', 'feed']) if (typeof params[k] === 'string') p[k] = AANUIT[params[k]];
  if (!params.target && module.params?.plant && !module.params.target) p.target = targetFor[p.plant];
  return p;
}

// ---------- schuiven ----------
const R = {
  target: plant => ({heat: range('target', 'Gewenste temperatuur', '°C', 25, 15, 30, .5), tank: range('target', 'Gewenst peil', 'm', .78, .4, 1.1, .02),
    motor: range('target', 'Gewenst toerental', 'omw/min', 135, 60, 220, 5), second: range('target', 'Gewenste waarde', '', .65, .3, 1, .05)})[plant],
  kp: v => range('kp', 'Versterking Kp', '', v, v / 4, v * 3, v / 20),
  ki: v => range('ki', 'Integratiefactor Ki', 'per s', v, 0, v * 4, v / 20),
  kd: v => range('kd', 'Differentiaaltijd Kd', 's', v, 0, v * 4, v / 20),
  ambient: v => range('ambient', 'Omgevingstemperatuur', '°C', v, 0, 20, .5),
  power: v => range('power', 'Maximaal vermogen', 'W', v, 2000, 6000, 100),
  loss: v => range('loss', 'Warmteverlies per kelvin', 'W/K', v, 70, 220, 5),
  capacity: v => range('capacity', 'Thermische massa', 'J/K', v, 1000, 6000, 100),
  hysteresis: v => range('hysteresis', 'Schakelband', 'K', v, .2, 4, .1),
  disturbance: v => range('disturbance', 'Verstoring vanaf 12 s', '', v, 0, 2, .1),
  noise: v => range('noise', 'Meetruis', '', v, 0, .3, .01),
  open: v => range('open', 'Vaste regelactie', '', v, .1, 1, .05),
  area: v => range('area', 'Tankoppervlak', 'm²', v, .2, 1.2, .02),
  inflow: v => range('inflow', 'Maximale toevoer', 'm³/s', v, .05, .12, .002),
  outlet: v => range('outlet', 'Afvoeropening', 'm²', v, .006, .018, .0005),
  load: v => range('load', 'Belastingskoppel', 'Nm', v, 0, 4, .1),
  maxTorque: v => range('maxTorque', 'Maximaal motorkoppel', 'Nm', v, 4, 14, .2),
  inertia: v => range('inertia', 'Traagheidsmoment', 'kg·m²', v, .1, .8, .02),
  omega: v => range('omega', 'Eigenfrequentie', 'rad/s', v, .4, 2, .05),
  damping: v => range('damping', 'Dempingsfactor', '', v, .15, 1.2, .05),
  filter: v => range('filter', 'Filtertijdconstante', 's', v, 0, 1.5, .05),
  period: v => range('period', 'Sampletijd', 's', v, .04, 1, .02),
  quant: v => range('quant', 'Kwantisatiestap', '', v, 0, .2, .01)
};
const kind = (waarden, standaard) => choice('kind', 'Soort regeling', waarden, standaard);

// ---------- meetwaarden ----------
function basisMeting(r, p, {afwijking = true, overshoot = true, energie = false, schommel = false} = {}) {
  const u = targetUnit[p.plant], d = DIGITS[p.plant];
  const lijst = [metric(EIND_NAAM[p.plant], r.s.y, u, d)];
  if (afwijking) lijst.push(metric('Blijvende afwijking', p.target - r.s.y, u, d));
  if (overshoot) lijst.push(metric('Overshoot', Math.max(0, 100 * r.s.peak), '%', 0));
  if (schommel) lijst.push(metric('Hoogste waarde na 30 s', r.hoog, u, d), metric('Laagste waarde na 30 s', r.laag, u, d));
  if (energie) lijst.push(metric('Energie', r.s.energy / 1000, 'kJ', 0));
  return lijst;
}
const verlies = p => p.loss * (p.target - p.ambient);
const haalbaar = p => p.ambient + p.power / p.loss;

// ---------- rekensjablonen ----------
const rekenInschakel = {
  id: 'inschakel', niveau: 0, doel: 'Kachel gaat aan onder', eenheid: '°C', digits: 2, gegeven: ['target', 'hysteresis'],
  vraag: () => 'Bij welke temperatuur gaat de kachel aan?',
  formule: {juist: 'aan = gewenst − band : 2', fout: [['aan = gewenst − band', 'Denkfout: je haalt de hele band eraf. De band ligt voor de helft onder en voor de helft boven het doel.'],
    ['aan = gewenst + band : 2', 'Denkfout: dat is het punt waarop de kachel uitgaat. Aan gaat hij onder het doel.']]},
  bereken: g => g.target - g.hysteresis / 2,
  invullen: g => `aan = ${f(g.target, 2)} − ${f(g.hysteresis, 2)} : 2`,
  fouten: [[g => g.target - g.hysteresis, 'Je haalt de hele band eraf. Alleen de helft van de band ligt onder het doel.'],
    [g => g.target + g.hysteresis / 2, 'Dit is de temperatuur waarop de kachel uitgaat. Aan gaat hij onder het doel.']],
  tol: .001, absTol: .02
};
const rekenUitschakel = {
  id: 'uitschakel', niveau: 0, doel: 'Kachel gaat uit boven', eenheid: '°C', digits: 2, gegeven: ['target', 'hysteresis'],
  vraag: () => 'Bij welke temperatuur gaat de kachel uit?',
  formule: {juist: 'uit = gewenst + band : 2', fout: [['uit = gewenst + band', 'Denkfout: je telt de hele band erbij. Alleen de helft van de band ligt boven het doel.'],
    ['uit = gewenst − band : 2', 'Denkfout: dat is het punt waarop de kachel aangaat.']]},
  bereken: g => g.target + g.hysteresis / 2,
  invullen: g => `uit = ${f(g.target, 2)} + ${f(g.hysteresis, 2)} : 2`,
  fouten: [[g => g.target + g.hysteresis, 'Je telt de hele band erbij. Alleen de helft van de band ligt boven het doel.'],
    [g => g.target - g.hysteresis / 2, 'Dit is de temperatuur waarop de kachel aangaat.']],
  tol: .001, absTol: .02
};
const rekenVerlies = {
  id: 'verlies', niveau: 1, doel: 'Warmteverlies bij doel', eenheid: 'W', digits: 0, gegeven: ['loss', 'target', 'ambient'],
  vraag: () => 'Hoeveel warmte stroomt per seconde naar buiten als de kamer op de gewenste temperatuur is?',
  formule: {juist: 'P = verlies × (T_binnen − T_buiten)', fout: [['P = verlies × T_binnen', 'Denkfout: warmte stroomt weg door het verschil met buiten, niet door de temperatuur zelf.'],
    ['P = verlies : (T_binnen − T_buiten)', 'Denkfout: een groter temperatuurverschil geeft méér verlies. Je moet dus vermenigvuldigen.']]},
  bereken: g => g.loss * (g.target - g.ambient),
  invullen: g => `P = ${f(g.loss, 0)} × (${f(g.target, 1)} − ${f(g.ambient, 1)})`,
  fouten: [[g => g.loss * g.target, 'Je vergeet de buitentemperatuur. Het verlies hangt af van het verschil tussen binnen en buiten.'],
    [g => g.loss * (g.target + g.ambient), 'Je telt de temperaturen op. Trek de buitentemperatuur af van de binnentemperatuur.']],
  geldig: g => g.target > g.ambient + 1, tol: .01, absTol: 2
};
const rekenHaalbaar = {
  id: 'haalbaar', niveau: 2, doel: 'Hoogst haalbare temperatuur', eenheid: '°C', digits: 1, gegeven: ['ambient', 'power', 'loss'],
  vraag: () => 'De kachel staat de hele tijd vol aan. Hoe warm wordt de kamer dan uiteindelijk?',
  formule: {juist: 'T = T_buiten + P : verlies', fout: [['T = P : verlies', 'Denkfout: P : verlies is het verschil met buiten. Tel de buitentemperatuur erbij.'],
    ['T = T_buiten + P × verlies', 'Denkfout: meer verlies maakt de kamer kouder. Je moet dus delen door het verlies.']]},
  bereken: g => g.ambient + g.power / g.loss,
  invullen: g => `T = ${f(g.ambient, 1)} + ${f(g.power, 0)} : ${f(g.loss, 0)}`,
  fouten: [[g => g.power / g.loss, 'Dit is het verschil met buiten. Tel de buitentemperatuur er nog bij.']],
  tol: .01, absTol: .1
};
const rekenTau = {
  id: 'tijdconstante', niveau: 1, doel: 'Tijdconstante', eenheid: 's', digits: 1, gegeven: ['capacity', 'loss'],
  vraag: () => 'Bereken de tijdconstante τ van de ruimte. Na één τ is de temperatuur 63 % van de weg naar de eindwaarde.',
  formule: {juist: 'τ = C : H', fout: [['τ = H : C', 'Denkfout: een grotere thermische massa maakt de ruimte trager. C moet dus boven de deelstreep.'],
    ['τ = C × H', 'Denkfout: meer warmteverlies maakt de ruimte juist sneller. Deel door H.']]},
  bereken: g => g.capacity / g.loss,
  invullen: g => `τ = ${f(g.capacity, 0)} : ${f(g.loss, 0)}`,
  fouten: [[g => g.loss / g.capacity, 'Je deelt andersom. De thermische massa C staat boven de deelstreep.']],
  tol: .01, absTol: .05
};

// ---------- eigen vragen ----------
// Vmbo-instap: onderdelen van de regelkring in de kamer.
const ROLLEN = [
  ['sensor', 'Welk deel van de kamer is de sensor?', 'De temperatuurvoeler', 'De sensor meet. In de thermostaat zit een voeler die de temperatuur meet.'],
  ['actuator', 'Welk deel van de kamer is de actuator?', 'De kachel', 'De actuator doet iets met het proces. De kachel warmt de kamer op.'],
  ['regelaar', 'Welk deel van de kamer is de regelaar?', 'De thermostaat', 'De regelaar vergelijkt meting en doel en beslist: kachel aan of uit.'],
  ['proces', 'Wat is het proces dat geregeld wordt?', 'De temperatuur van de kamer', 'Het proces is de grootheid die je op het doel wilt houden: hier de kamertemperatuur.']
];
const ROLFOUT = {
  'De temperatuurvoeler': 'De voeler meet alleen. Hij verandert zelf niets aan de temperatuur.',
  'De kachel': 'De kachel voert alleen uit. Hij meet niets en beslist niets.',
  'De thermostaat': 'De thermostaat beslist. Hij meet niet zelf de warmte in en voert die ook niet toe.',
  'De temperatuur van de kamer': 'De kamertemperatuur is wat je regelt. Het is geen apparaat.'
};
const rolVragen = ROLLEN.map(([id, vraag, goed, uitleg]) => ({
  id: 'rol-' + id, stap: 'kijk', niveau: 0, tag: 'regelkring',
  maak: (rng, ctx) => ({
    vraag: 'Een thermostaat houdt de kamer warm. Kijk naar de tekening.', groot: vraag,
    params: {...ctx.standaard}, dek: [],
    stappen: [keuzeStap('Kies het onderdeel', 'Kies één antwoord.', goed,
      Object.keys(ROLFOUT).filter(t => t !== goed).slice(0, 3).map(t => [t, ROLFOUT[t]]),
      {hint: 'Meten, beslissen, uitvoeren: welk deel doet wat?', goedTekst: uitleg})]
  })
}));
// Gaat de kachel aan, uit, of blijft hij zoals hij was?
const kachelVraag = (wasAan) => ({
  id: wasAan ? 'kachel-was-aan' : 'kachel-was-uit', stap: 'voorspel', niveau: 0, tag: 'voorspel',
  maak: (rng, ctx) => {
    const p = {...ctx.standaard};
    const band = kies(rng, [1, 1.5, 2]);
    p.hysteresis = band;
    const zone = kies(rng, ['onder', 'in', 'boven']);
    const aan = p.target - band / 2, uit = p.target + band / 2;
    const T = zone === 'onder' ? aan - kies(rng, [.5, 1]) : zone === 'boven' ? uit + kies(rng, [.5, 1]) : p.target + kies(rng, [-.25, .25]) * band;
    const nuAan = zone === 'onder' ? true : zone === 'boven' ? false : wasAan;
    const goed = nuAan ? 'De kachel is aan' : 'De kachel is uit';
    const fout = nuAan ? 'De kachel is uit' : 'De kachel is aan';
    const reden = zone === 'in'
      ? `${f(T, 2)} °C ligt binnen de band (${f(aan, 2)} tot ${f(uit, 2)} °C). Daar verandert de thermostaat niets: de kachel blijft ${wasAan ? 'aan' : 'uit'}.`
      : zone === 'onder' ? `${f(T, 2)} °C is lager dan ${f(aan, 2)} °C. Dan gaat de kachel aan.` : `${f(T, 2)} °C is hoger dan ${f(uit, 2)} °C. Dan gaat de kachel uit.`;
    return {
      vraag: `Gewenst: <b>${f(p.target, 1)} °C</b>, schakelband <b>${f(band, 1)} K</b>. De kachel was net <b>${wasAan ? 'aan' : 'uit'}</b>. Nu meet de thermostaat <b>${f(T, 2)} °C</b>.`,
      groot: 'Is de kachel nu aan of uit?', params: p, dek: [],
      na: {params: p, tekst: 'Zo werkt de thermostaat: ' + reden},
      stappen: [
        keuzeStap('Reken de grenzen uit', 'Waar gaat de kachel aan en waar gaat hij uit?', `aan onder ${f(aan, 2)} °C, uit boven ${f(uit, 2)} °C`,
          [[`aan onder ${f(p.target - band, 2)} °C, uit boven ${f(p.target + band, 2)} °C`, 'Je gebruikt de hele band aan elke kant. De band wordt verdeeld: de helft onder en de helft boven het doel.'],
            [`aan onder ${f(p.target, 2)} °C, uit boven ${f(p.target, 2)} °C`, 'Dan zou er geen band zijn. De kachel zou dan steeds aan en uit klikken.']],
          {minHulp: 2, hint: 'Deel de band door 2. Haal dat van het doel af en tel het erbij op.', goedTekst: 'Goed. Tussen die twee grenzen ligt de band.'}),
        keuzeStap('Voorspel', 'Kies wat de thermostaat doet.', goed, [[fout, zone === 'in'
          ? 'Binnen de band verandert de thermostaat niets. Hij laat de kachel zoals hij was.'
          : 'Kijk of de temperatuur onder de aan-grens of boven de uit-grens ligt.']],
        {hint: 'Ligt de meting onder de band, in de band of boven de band?', goedTekst: reden})
      ]
    };
  }
});
const waaromSchommel = {
  id: 'waarom-schommel', stap: 'kijk', niveau: 0, tag: 'begrijp de grafiek',
  maak: (rng, ctx) => {
    const p = {...ctx.standaard, hysteresis: kies(rng, [1, 1.5, 2])};
    return {
      vraag: `De thermostaat staat op ${f(p.target, 1)} °C. Kijk naar de grafiek: de temperatuur gaat steeds een beetje op en neer.`,
      groot: `Waarom wordt het niet precies ${f(p.target, 1)} °C?`, params: p, dek: [],
      stappen: [keuzeStap('Kies de beste uitleg', 'Kies één antwoord.', 'De kachel gaat pas aan onder de band en pas uit boven de band',
        [['De temperatuurvoeler meet verkeerd', 'De voeler meet goed. Het schommelen komt door de manier van schakelen.'],
          ['De kachel is te zwak voor de kamer', 'De kachel haalt het doel wel: de temperatuur komt er steeds boven. Hij kan alleen aan of uit.']],
        {hint: 'Kijk waar de lijn omkeert. Wat doet de kachel op die momenten?', goedTekst: 'Een kachel die alleen aan of uit kan, laat de temperatuur altijd schommelen. De band bepaalt hoe groot de schommeling is.'})]
    };
  }
};
const regelkringRol = {
  id: 'negatieve-terugkoppeling', stap: 'kijk', niveau: 1, tag: 'regelkring',
  maak: (rng, ctx) => {
    const te = kies(rng, ['hoog', 'laag']);
    return {
      vraag: `De gemeten waarde is te ${te}. De regelaar gebruikt de afwijking e = gewenst − gemeten.`,
      groot: 'Wat doet de regelaar?', params: {...ctx.standaard}, dek: [],
      stappen: [keuzeStap('Kies', 'Kies één antwoord.', te === 'laag' ? 'Hij stuurt harder bij, want e is positief' : 'Hij stuurt minder bij, want e is negatief',
        [[te === 'laag' ? 'Hij stuurt minder bij, want e is negatief' : 'Hij stuurt harder bij, want e is positief', 'Kijk naar het teken: gewenst min gemeten. Is gemeten groter, dan is e negatief.'],
          ['Hij doet niets, want de sensor meet', 'Juist omdat de sensor meet, kan de regelaar reageren. Zo werkt terugkoppeling.']],
        {hint: 'Reken e uit met een voorbeeld: gewenst 20, gemeten 18. En gemeten 22?', goedTekst: 'De regelaar werkt de afwijking tegen. Dat heet negatieve terugkoppeling.'})]
    };
  }
};

// ---------- onderdelen ----------
const thermostaatInputs = [range('target', 'Gewenste temperatuur', '°C', 20, 16, 24, .5), range('hysteresis', 'Schakelband', 'K', 1, .4, 3, .1),
  range('ambient', 'Buitentemperatuur', '°C', 8, 0, 14, .5), range('power', 'Vermogen van de kachel', 'W', 3000, 2400, 6000, 100),
  range('loss', 'Warmteverlies van de kamer', 'W/K', 140, 90, 180, 5)];

export const oefenvragen = {
  thermostaat: {
    inputs: thermostaatInputs,
    metrics: (r, p) => [metric('Keer geschakeld', r.s.switches, '', 0), metric('Hoogste temperatuur na 30 s', r.hoog, '°C', 1),
      metric('Laagste temperatuur na 30 s', r.laag, '°C', 1), metric('Kachel gaat aan onder', p.target - p.hysteresis / 2, '°C', 2),
      metric('Kachel gaat uit boven', p.target + p.hysteresis / 2, '°C', 2), metric('Warmteverlies bij doel', verlies(p), 'W', 0),
      metric('Hoogst haalbare temperatuur', haalbaar(p), '°C', 1),
      metric('Opwarmtijd', r.bereikt ?? 'niet binnen 60 s', r.bereikt === null ? '' : 's', 1)],
    cfg: {vast: ['target'], uitsluiten: ['target', 'Kachel gaat aan onder', 'Kachel gaat uit boven'],
      waarom: {'hysteresis:Keer geschakeld': 'Bij een bredere band moet de temperatuur verder stijgen en dalen. Dat duurt langer, dus de kachel schakelt minder vaak.',
        'power:Opwarmtijd': 'Een sterkere kachel brengt per seconde meer warmte in de kamer. Dan is het doel sneller bereikt.'},
      hints: {hysteresis: 'Denk aan de grenzen: aan onder gewenst − band : 2, uit boven gewenst + band : 2. Wat gebeurt er met die grenzen?'},
      reken: [rekenInschakel, rekenUitschakel, rekenVerlies, rekenHaalbaar],
      vragen: [...rolVragen, kachelVraag(true), kachelVraag(false), waaromSchommel]}
  },
  regelkring: {
    inputs: [kind(['Open kring', 'P-regeling', 'PI-regeling'], 'Open kring'), R.open(.35), R.kp(2), R.ki(.5), R.disturbance(1)],
    metrics: (r, p) => [...basisMeting(r, p), metric('Hoogste waarde', Math.max(...r.rows.map(x => x.y)), '', 2)],
    cfg: {vragen: [regelkringRol], waarom: {'disturbance:Blijvende afwijking': 'Bij een open kring merkt niets de verstoring op. Met een regelaar wordt een deel of alles weggewerkt.'}}
  },
  'aan-uit': {
    inputs: [R.target('heat'), R.hysteresis(1), R.ambient(19), R.power(3000), R.loss(140), R.capacity(2100), R.noise(0)],
    metrics: (r, p) => [metric('Keer geschakeld', r.s.switches, '', 0), metric('Hoogste waarde na 30 s', r.hoog, '°C', 1),
      metric('Laagste waarde na 30 s', r.laag, '°C', 1), metric('Energie', r.s.energy / 1000, 'kJ', 0),
      metric('Kachel gaat aan onder', p.target - p.hysteresis / 2, '°C', 2), metric('Warmteverlies bij doel', verlies(p), 'W', 0),
      metric('Tijdconstante', p.capacity / p.loss, 's', 1)],
    cfg: {vast: ['target'], uitsluiten: ['target', 'Kachel gaat aan onder'], reken: [rekenInschakel, {...rekenVerlies, niveau: 0}, rekenTau]}
  },
  p: {
    inputs: [R.target('heat'), R.kp(.23), R.ambient(19), R.power(3000), R.loss(140), R.capacity(2100), R.disturbance(0)],
    metrics: (r, p) => [...basisMeting(r, p, {energie: true}),
      metric('Regelactie bij de start', 100 * Math.max(-1, Math.min(1, p.kp * (p.target - p.ambient))), '%', 0)],
    cfg: {vast: ['target'], uitsluiten: ['target'], reken: [{
      id: 'p-actie', niveau: 0, doel: 'Regelactie bij de start', eenheid: '%', digits: 0, gegeven: ['kp', 'target', 'ambient'],
      vraag: () => 'Bij de start is de ruimte even warm als de omgeving. Hoe groot is de regelactie van de P-regelaar? Geef het antwoord in procent van het maximum.',
      formule: {juist: 'u = Kp × e', fout: [['u = Kp : e', 'Denkfout: een grotere afwijking geeft bij P juist een grotere actie. Vermenigvuldig.'], ['u = Kp + e', 'Denkfout: P betekent evenredig. De actie is Kp keer de afwijking.']]},
      bereken: g => 100 * g.kp * (g.target - g.ambient),
      invullen: g => `u = ${f(g.kp, 3)} × (${f(g.target, 1)} − ${f(g.ambient, 1)}) = … × 100 %`,
      fouten: [[g => g.kp * (g.target - g.ambient), 'Je vergeet om te rekenen naar procent. Vermenigvuldig met 100.'], [g => 100 * g.kp * g.target, 'De afwijking is gewenst min gemeten. Bij de start is gemeten gelijk aan de omgevingstemperatuur.']],
      geldig: (g) => g.kp * (g.target - g.ambient) > .05 && g.kp * (g.target - g.ambient) < .98, tol: .02, absTol: 1
    }], waarom: {'kp:Blijvende afwijking': 'Met een grotere Kp is er minder afwijking nodig voor hetzelfde vermogen. De blijvende afwijking wordt kleiner, maar verdwijnt niet.'}}
  },
  pi: {
    inputs: [R.kp(.23), R.ki(.035), R.power(3000), R.loss(140), R.capacity(2100), R.disturbance(0), choice('anti', 'Anti-windup', ['Aan', 'Uit'])],
    metrics: (r, p) => basisMeting(r, p, {energie: true}),
    cfg: {waarom: {'ki:Overshoot': 'Een grotere Ki bouwt sneller een I-bijdrage op. Die werkt nog door als het doel bereikt is: meer doorschieten.'}}
  },
  pid: {
    inputs: [R.kp(2), R.ki(.5), R.kd(.5), R.omega(.8), R.damping(.37), R.disturbance(1), R.noise(0), R.filter(0)],
    metrics: (r, p) => [...basisMeting(r, p), metric('Hoogste waarde', Math.max(...r.rows.map(x => x.y)), '', 2)],
    cfg: {metingen: ['Eindwaarde', 'Overshoot', 'Blijvende afwijking']}
  },
  niveau: {
    inputs: [kind(['Open kring', 'P-regeling', 'PI-regeling', 'PID-regeling'], 'PI-regeling'), R.target('tank'), R.area(.45), R.inflow(.075), R.outlet(.013), R.kp(3), R.ki(.4), R.disturbance(.15)],
    metrics: (r, p) => [...basisMeting(r, p), metric('Afvoer bij gewenst peil', p.outlet * Math.sqrt(2 * 9.81 * p.target) * 1000, 'L/s', 1)],
    cfg: {vast: ['target'], uitsluiten: ['target'], reken: [{
      id: 'afvoer', niveau: 2, doel: 'Afvoer bij gewenst peil', eenheid: 'L/s', digits: 1, gegeven: ['outlet', 'target'],
      vraag: () => 'Bereken hoeveel water er wegloopt als het peil op de gewenste hoogte staat. Gebruik v = √(2·g·h) en g = 9,81 m/s².',
      formule: {juist: 'Q = A × √(2·g·h)', fout: [['Q = A × 2·g·h', 'Denkfout: de uitstroomsnelheid is de wortel uit 2·g·h.'], ['Q = A : √(2·g·h)', 'Denkfout: een grotere snelheid geeft meer afvoer. Vermenigvuldig.']]},
      bereken: g => g.outlet * Math.sqrt(2 * 9.81 * g.target) * 1000,
      invullen: g => `Q = ${f(g.outlet, 4)} × √(2 × 9,81 × ${f(g.target, 2)}) m³/s`,
      fouten: [[g => g.outlet * 2 * 9.81 * g.target * 1000, 'Je vergeet de wortel. De snelheid is √(2·g·h).']],
      tol: .02, absTol: .1
    }]}
  },
  temperatuur: {
    inputs: [kind(['Open kring', 'Aan-uitregeling', 'P-regeling', 'PI-regeling', 'PID-regeling'], 'PI-regeling'), R.target('heat'), R.ambient(19), R.power(3000), R.loss(140), R.capacity(2100), R.kp(.23), R.ki(.035)],
    metrics: (r, p) => [...basisMeting(r, p, {energie: true}), metric('Tijdconstante', p.capacity / p.loss, 's', 1),
      metric('Warmteverlies bij doel', verlies(p), 'W', 0), metric('Hoogst haalbare temperatuur', haalbaar(p), '°C', 1)],
    cfg: {vast: ['target'], uitsluiten: ['target'], reken: [rekenTau, {...rekenVerlies, niveau: 0}, rekenHaalbaar]}
  },
  toerental: {
    inputs: [kind(['Open kring', 'P-regeling', 'PI-regeling', 'PID-regeling'], 'PI-regeling'), R.target('motor'), R.load(1.5), R.disturbance(1), R.maxTorque(7), R.inertia(.28), R.kp(.03), R.ki(.007)],
    metrics: (r, p) => [...basisMeting(r, p), metric('Nodig koppel bij doel', p.load + p.disturbance + p.friction * p.target / rpm, 'Nm', 2),
      metric('Asvermogen bij doel', (p.load + p.disturbance + p.friction * p.target / rpm) * p.target / rpm, 'W', 0)],
    cfg: {vast: ['target'], uitsluiten: ['target'], reken: [{
      id: 'asvermogen', niveau: 1, doel: 'Asvermogen bij doel', eenheid: 'W', digits: 0, gegeven: ['Nodig koppel bij doel', 'target'],
      vraag: () => 'Bereken het mechanische vermogen dat de motor op het gewenste toerental aan de as levert.',
      formule: {juist: 'P = M × ω', fout: [['P = M × n', 'Denkfout: gebruik de hoeksnelheid in rad/s, niet het toerental in omw/min.'], ['P = M : ω', 'Denkfout: meer koppel en meer snelheid geven allebei meer vermogen. Vermenigvuldig.']]},
      bereken: g => g['Nodig koppel bij doel'] * g.target / rpm,
      invullen: g => `ω = ${f(g.target, 0)} × 2π : 60 rad/s; P = ${f(g['Nodig koppel bij doel'], 2)} × ω`,
      fouten: [[g => g['Nodig koppel bij doel'] * g.target, 'Je rekent met omw/min. Zet het toerental eerst om naar rad/s: × 2π : 60.']],
      tol: .03, absTol: 1
    }]}
  },
  digitaal: {
    inputs: [R.period(.1), R.quant(0), R.filter(0), R.noise(.05), R.kp(2)],
    metrics: (r, p) => [...basisMeting(r, p), metric('Samplefrequentie', 1 / p.period, 'Hz', 1)],
    cfg: {reken: [{
      id: 'samplefrequentie', niveau: 1, doel: 'Samplefrequentie', eenheid: 'Hz', digits: 1, gegeven: ['period'],
      vraag: () => 'Hoeveel metingen per seconde doet de regelaar?',
      formule: {juist: 'f = 1 : T', fout: [['f = T', 'Denkfout: de sampletijd is de tijd tussen twee metingen, niet het aantal metingen.'], ['f = 60 : T', 'Denkfout: per seconde, niet per minuut.']]},
      bereken: g => 1 / g.period, invullen: g => `f = 1 : ${f(g.period, 2)}`,
      fouten: [[g => g.period, 'Je geeft de sampletijd. Het aantal metingen per seconde is 1 gedeeld door die tijd.']],
      tol: .01, absTol: .05
    }]}
  },
  tuners: {
    inputs: [kind(['P-regeling', 'PI-regeling', 'PID-regeling'], 'PI-regeling'), R.kp(.23), R.ki(.035), R.kd(.02), R.disturbance(1), choice('feed', 'Feedforward', ['Aan', 'Uit']), choice('anti', 'Anti-windup', ['Aan', 'Uit'])],
    metrics: (r, p) => [...basisMeting(r, p, {energie: true}), metric('Gemiddelde afwijking', r.s.absError / EIND, '°C', 2)],
    cfg: {}
  }
};

// Staprespons en Bode hebben een eigen model (geen regelkring in de tijd).
function stapMeting(p) {
  const end = p.delay + (p.order === '1' ? 7 * p.tau : Math.min(180, 8 / Math.min(p.damping, 1 / p.damping) / p.omega));
  const data = Array.from({length: 1001}, (_, i) => { const x = end * i / 1000; return {x, y: response(x, p)}; });
  const last = data.findLastIndex(r => Math.abs(r.y - 1) > .02);
  const t63 = data.find(r => r.y >= .632)?.x ?? end;
  return {data, insteltijd: data[last + 1]?.x ?? end, t63, top: Math.max(...data.map(r => r.y))};
}
const ORDE = {'Eerste orde': '1', 'Tweede orde': '2'};
oefenvragen.staprespons = {
  inputs: [choice('order', 'Systeemorde', ['Tweede orde', 'Eerste orde']), range('tau', 'Tijdconstante', 's', 4, 1, 10, .5),
    R.omega(.8), range('damping', 'Dempingsfactor', '', .37, .15, 1.2, .05), range('delay', 'Dode tijd', 's', 0, 0, 6, .5)],
  model: params => { const p = {...params, order: ORDE[params.order] ?? params.order}; return {p, ...stapMeting(p)}; },
  metrics: r => [metric('Overshoot', 100 * Math.max(0, r.top - 1), '%', 0), metric('Insteltijd ±2 %', r.insteltijd, 's', 1),
    metric('Tijd tot 63,2 %', r.t63, 's', 1), metric('Hoogste waarde', r.top, '', 2)],
  cfg: {reken: [{
    id: 't63', niveau: 1, doel: 'Tijd tot 63,2 %', eenheid: 's', digits: 1, gegeven: ['delay', 'tau'],
    kies: (rng, p) => ({...p, order: 'Eerste orde'}),
    vraag: () => 'Een eerste-ordesysteem krijgt een stap. Wanneer bereikt de uitgang 63,2 % van de eindwaarde?',
    formule: {juist: 't = dode tijd + τ', fout: [['t = τ', 'Denkfout: de dode tijd schuift de hele reactie naar later. Tel hem erbij.'], ['t = 2 × τ', 'Denkfout: na één tijdconstante is 63,2 % bereikt, niet na twee.']]},
    bereken: g => g.delay + g.tau, invullen: g => `t = ${f(g.delay, 1)} + ${f(g.tau, 1)}`,
    fouten: [[g => g.tau, 'Je vergeet de dode tijd. In die tijd gebeurt er nog niets.']], tol: .02, absTol: .1
  }]}
};
oefenvragen.bode = {
  inputs: [range('w', 'Ingangsfrequentie', 'rad/s', 1.2, .1, 10, .1), range('tau', 'Grootste tijdconstante', 's', 1.5, .3, 4, .1),
    range('gain', 'Lusversterking', '', 3, .5, 10, .1), range('delay', 'Dode tijd', 's', .35, 0, 1, .05)],
  model: params => ({p: params, f: frequency(params.w, params), m: margins(params)}),
  metrics: r => [metric('Amplitudeverhouding', r.f.gain, '', 2), metric('Versterking in dB', r.f.db, 'dB', 1),
    metric('Faseverschil', r.f.degrees, '°', 0), metric('Periodetijd', 2 * Math.PI / r.p.w, 's', 2),
    metric('Fasemarge', r.m.phase ?? 'geen 0 dB-kruising', r.m.phase === null ? '' : '°', 0)],
  cfg: {reken: [{
    id: 'db', niveau: 1, doel: 'Versterking in dB', eenheid: 'dB', digits: 1, gegeven: ['Amplitudeverhouding'],
    vraag: () => 'Reken de amplitudeverhouding om naar decibel.',
    formule: {juist: 'G = 20 × log(A)', fout: [['G = 10 × log(A)', 'Denkfout: voor een amplitudeverhouding gebruik je 20 × log, niet 10 × log.'], ['G = 20 × A', 'Denkfout: decibel is een logaritmische maat. Neem eerst de log.']]},
    bereken: g => 20 * Math.log10(g.Amplitudeverhouding), invullen: g => `G = 20 × log(${f(g.Amplitudeverhouding, 2)})`,
    fouten: [[g => 10 * Math.log10(g.Amplitudeverhouding), 'Je gebruikt 10 × log. Bij amplitudes is het 20 × log.']],
    geldig: g => Math.abs(Math.log10(g.Amplitudeverhouding)) > .05, tol: .03, absTol: .15
  }, {
    id: 'periode', niveau: 1, doel: 'Periodetijd', eenheid: 's', digits: 2, gegeven: ['w'],
    vraag: () => 'Hoe lang duurt één trilling van de ingangssinus?',
    formule: {juist: 'T = 2π : ω', fout: [['T = 1 : ω', 'Denkfout: ω is in rad/s. Eén trilling is 2π radialen.'], ['T = ω : 2π', 'Denkfout: dat is de frequentie in Hz, niet de periodetijd.']]},
    bereken: g => 2 * Math.PI / g.w, invullen: g => `T = 2π : ${f(g.w, 1)}`,
    fouten: [[g => 1 / g.w, 'Je vergeet de 2π. Eén volledige trilling is 2π rad.'], [g => g.w / (2 * Math.PI), 'Dit is de frequentie in Hz. De periodetijd is 1 gedeeld door de frequentie.']],
    tol: .02, absTol: .01
  }]}
};

// Voeg de oefendefinitie toe aan een onderdeel uit lessen.js.
export function koppel(module) {
  const def = oefenvragen[module.id];
  if (!def) return module;
  const model = def.model ?? ((params, t = EIND) => simuleer(naarModel(module, params), Math.min(EIND, Math.max(1, t))));
  const metrics = def.model ? def.metrics : (r, params) => def.metrics(r, naarModel(module, params));
  return Object.assign(module, {inputs: def.inputs, model, metrics, oefenen: {tijd: EIND, ...def.cfg}});
}
