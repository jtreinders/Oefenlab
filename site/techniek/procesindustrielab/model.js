import { centrifugal, vaporPressure } from '../pompenlab/model.js';
import { exchanger, CP } from '../installatietechnieklab/model.js';
import { defaults, initial, step, flows, dt } from '../regeltechnieklab/model.js';

const clamp = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
const sum = list => list.reduce((total, x) => total + x, 0);
const samples = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const pct = n => 100 * n;
const reading = (label, value, unit) => ({ label, value, unit });
const stream = (label, mass) => ({ label, mass });
const percent = (label, fraction) => reading(label, pct(fraction), '%');
const curve = (label, unit, values) => ({ label, unit, values });
const chart = (axis, x, ...series) => ({ axis, x, series });
const energy = (input, useful, rest, usefulLabel = 'Nuttige overdracht', restLabel = 'Afvoer en verlies', unit = 'kW') => (
  { input, useful, rest, usefulLabel, restLabel, unit }
);
const metrics = (recoveryLabel, recovery, purityLabel, purity) => [
  percent(recoveryLabel, recovery), percent(purityLabel, purity)
];

function column(p, fault) {
  const { feed, light, trays, reflux, split } = p;
  const z = light / 100;
  const d = split / 100;
  const r = reflux * (fault === 'koeling' ? 0.22 : 1);
  const alpha = 2.2;
  const separation = alpha ** (0.32 * trays * r / (1 + r));
  const equilibrium = (x, factor = alpha) => factor * x / (1 + (factor - 1) * x);

  // Find a bottom composition that satisfies both the enrichment relation and the component balance.
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 48; i++) {
    const x = (lo + hi) / 2;
    if (d * equilibrium(x, separation) + (1 - d) * x < z) lo = x;
    else hi = x;
  }
  const bottom = (lo + hi) / 2;
  const top = equilibrium(bottom, separation);
  const x = samples(trays + 2, i => equilibrium(bottom, separation ** (i / (trays + 1))));
  const temperature = x.map(xi => 106 - 30 * xi);
  const vapor = d * feed * (1 + r);
  const duty = 420 * vapor / 3600;
  return {
    input: [stream('Voeding', feed)],
    output: [stream('Destillaat', feed * d), stream('Bodemproduct', feed * (1 - d))],
    readings: [...metrics('Terugwinning lichte stof', d * top / z, 'Lichte stof in destillaat', top),
      percent('Lichte stof in bodemproduct', bottom), reading('Toptemperatuur', temperature.at(-1), '°C'),
      reading('Bodemtemperatuur', temperature[0], '°C'), reading('Refluxdebiet', d * feed * r, 'kg/h'),
      reading('Kolomdruk', 101.3, 'kPa abs'), reading('Ketelwarmte', duty, 'kW')],
    energy: energy(duty, 0.8 * duty, 0.2 * duty, 'Afgevoerde condensorwarmte'),
    charts: [chart('Hoogtepositie (0 = bodem)', x.map((_, i) => i), curve('Temperatuur', '°C', temperature),
      curve('Lichte stof in vloeistof', '%', x.map(pct)), curve('Lichte stof in evenwichtsdamp', '%', x.map(xi => pct(equilibrium(xi))))),
    chart('Lichte stof in vloeistof (%)', samples(21, i => 5 * i),
      curve('Lichte stof in evenwichtsdamp', '%', samples(21, i => pct(equilibrium(i / 20)))))],
    view: { trays, x, temperature, flow: feed / 140, reflux: r }
  };
}

// Didactische, fictieve oliesamenstelling. De grenzen zijn geen BINAS-tabel
// en geen bedrijfsinstellingen voor een werkelijke raffinaderij.
const fractions = [
  { id: 'gas', name: 'Raffinaderijgas', min: -40, max: 40, share: 0.06 },
  { id: 'benzine', name: 'Benzinefractie', min: 30, max: 110, share: 0.11 },
  { id: 'nafta', name: 'Nafta', min: 80, max: 175, share: 0.21 },
  { id: 'kerosine', name: 'Kerosine', min: 155, max: 250, share: 0.22 },
  { id: 'gasolie', name: 'Gasolie', min: 230, max: 355, share: 0.24 },
  { id: 'zwaar', name: 'Zware destillaten', min: 320, max: 400, share: 0.10 },
  { id: 'residu', name: 'Residu', min: 395, max: 480, share: 0.06 }
];
function refinery(p, fault) {
  const heater = p.heater - (fault === 'oven' ? 70 : 0);
  const cuts = [-40, 35, 95, 175, p.cut, 325, 405];
  const cumulative = (fraction, t) => clamp((Math.min(t, heater) - fraction.min) / (fraction.max - fraction.min));
  const rows = cuts.slice(1).map((end, i) => {
    const portions = fractions.map(f => f.share * (cumulative(f, end) - cumulative(f, cuts[i])));
    return { ...fractions[i], mass: p.feed * sum(portions), portions };
  });
  const remainder = fractions.map((f, index) => Math.max(0, f.share - sum(rows.map(r => r.portions[index]))));
  const residue = { ...fractions.at(-1), portions: remainder, mass: p.feed * sum(remainder) };
  const products = [...rows, residue];
  const kerIndex = fractions.findIndex(f => f.id === 'kerosine');
  const kerosene = products[kerIndex];
  const distilled = p.feed - residue.mass;
  const sensible = p.feed * 2.1 * (heater - 25) / 3600;
  const latent = distilled * 245 / 3600;
  const load = sensible + latent;
  const recovered = sensible * p.recovery / 100;
  const fuel = (load - recovered) / (fault === 'oven' ? 0.72 : 0.88);
  const temps = samples(27, i => -40 + 20 * i);
  return {
    input: [stream('Ruwe olie', p.feed)],
    output: products.map(({ name, mass }) => stream(name, mass)),
    readings: [...metrics('Terugwinning kerosinefamilie', kerosene.portions[kerIndex] / fractions[kerIndex].share,
      'Kerosinefamilie in kerosinefractie', kerosene.mass ? kerosene.portions[kerIndex] * p.feed / kerosene.mass : 0),
      percent('Nuttig deel ovenwarmte', (load - recovered) / fuel), reading('Ovenuitlaat', heater, '°C'),
      reading('Warmteterugwinning', recovered, 'kW'), reading('Kolomdruk', 101.3, 'kPa abs')],
    energy: energy(fuel, load - recovered, fuel - (load - recovered), 'Netto warmte naar olie', 'Ovenverlies'),
    charts: [chart('Kooktemperatuur (°C)', temps,
      curve('Cumulatief verdampt', '%', temps.map(t => pct(sum(fractions.map(f => f.share * cumulative(f, t))))))),
      chart('Productstroom (1 = gas, 7 = residu)', products.map((_, i) => i + 1),
      curve('Productdebiet', 'kg/h', products.map(row => row.mass)))],
    ranges: fractions,
    view: { trays: 10, temperature: samples(11, i => heater - (heater - 62) * i / 10),
      ovenTemperature: heater, products, flow: p.feed / 800, distilled: distilled / p.feed }
  };
}

const kinetic = temperature => 0.09 * Math.exp(3600 * (1 / 313.15 - 1 / (temperature + 273.15)));
function stirred(p, fault) {
  const rpm = p.rpm * (fault === 'roerder' ? 0.22 : 1);
  const mixing = rpm / (rpm + 125);
  const tau = p.volume / p.flow;
  const k = mixing * kinetic(p.temp);
  const concentration = p.concentration / (1 + k * tau);
  const conversion = 1 - concentration / p.concentration;
  const power = 0.45 * (rpm / 500) ** 3;
  const heating = CP * p.flow * (p.temp - 20) / 60;
  const heat = heating + power;
  const mass = 60 * p.flow;
  return {
    input: [stream('Voeding', mass)], output: [stream('Reactormengsel', mass)],
    readings: [...metrics('Omzetting A', conversion, 'B in opgeloste stoffen (mol)', conversion),
      reading('Verblijftijd', tau, 'min'), reading('Concentratie A uit', concentration, 'mol/L'),
      reading('Reactiesnelheid', k * concentration, 'mol/(L·min)'), reading('Vattemperatuur', p.temp, '°C'),
      reading('Afvoerdebiet', p.flow, 'L/min')],
    energy: energy(heat, heating, power, 'Opwarming voeding', 'Roerarbeid naar vloeistof'),
    charts: [chart('Tijd na start met voeding (min)', samples(21, i => i * tau / 5),
      curve('Concentratie A in vat', 'mol/L',
        samples(21, i => concentration + (p.concentration - concentration) * Math.exp(-(1 + k * tau) * i / 5))))],
    view: { rpm, conversion, temp: p.temp, level: p.volume / 240, flow: p.flow / 30 }
  };
}

function tubular(p, fault) {
  const length = p.length;
  const volume = 2.5 * length;
  const tJacket = p.jacket - (fault === 'verwarming' ? 25 : 0);
  const tau = volume / p.flow;
  const temperatureAt = x => tJacket - (tJacket - 25) * Math.exp(-0.9 * tau * x);
  const temperature = samples(25, i => temperatureAt(i / 24));
  const c = [p.concentration];
  for (let i = 1; i < temperature.length; i++) {
    c.push(c.at(-1) * Math.exp(-kinetic(temperatureAt((i - 0.5) / 24)) * tau / 24));
  }
  const conversion = 1 - c.at(-1) / p.concentration;
  const heat = CP * p.flow * (temperature.at(-1) - 25) / 60;
  return {
    input: [stream('Voeding', 60 * p.flow)], output: [stream('Reactormengsel', 60 * p.flow)],
    readings: [...metrics('Omzetting A', conversion, 'B in opgeloste stoffen (mol)', conversion),
      reading('Verblijftijd', tau, 'min'), reading('Concentratie A uit', c.at(-1), 'mol/L'),
      reading('Uitlaattemperatuur', temperature.at(-1), '°C')],
    energy: energy(heat, heat, 0, 'Opwarming reactormengsel'),
    charts: [chart('Buislengte vanaf inlaat (m)', samples(25, i => length * i / 24),
      curve('Concentratie A', 'mol/L', c), curve('Temperatuur', '°C', temperature))],
    view: { c: c.map(value => value / p.concentration), temperature, flow: p.flow / 22 }
  };
}

const phases = ['Vullen', 'Verwarmen', 'Reageren', 'Koelen', 'Legen'];
function batch(p, fault, time = 0) {
  const duration = [4, 8, p.hold, 8, 4];
  const end = duration.map((_, i) => sum(duration.slice(0, i + 1)));
  const total = end.at(-1);
  const target = p.temp - (fault === 'verwarming' ? 22 : 0);
  const snapshot = t => {
    const warm = clamp((t - end[0]) / duration[1]);
    const cool = clamp((t - end[2]) / duration[3]);
    const temperature = 20 + (target - 20) * (warm - cool);
    const feed = p.load * clamp(t / duration[0]);
    const drain = p.load * clamp((t - end[3]) / duration[4]);
    return { temperature, feed, drain, level: feed - drain, warm, cool };
  };
  const ticks = samples(total * 4 + 1, i => i / 4);
  const conversion = [0];
  for (let i = 1; i < ticks.length; i++) {
    const middle = ticks[i] - 0.125;
    // The simplified recipe enables reaction during the hold only.
    const dose = middle >= end[1] && middle < end[2] ? 0.25 * kinetic(target) : 0;
    conversion.push(1 - (1 - conversion.at(-1)) * Math.exp(-dose));
  }
  const t = clamp(time, 0, total);
  const s = snapshot(t);
  const phase = phases[end.findIndex(value => t < value)] ?? 'Afgerond';
  const x = conversion[Math.round(t * 4)];
  const heat = p.load * CP * (target - 20) / 1000;
  return {
    input: [stream('Ingevuld', s.feed)], output: [stream('Afgetapt product', s.drain)],
    storage: s.level, massUnit: 'kg',
    readings: [...metrics('Omzetting A', x, 'B in opgeloste stoffen (mol)', x),
      reading('Temperatuur', s.temperature, '°C'), reading('Vatinhoud', s.level, 'kg'),
      reading('Volle batches in 8 uur zonder omsteltijd', Math.floor(480 / total), 'stuks'),
      reading('Resterende tijd na die batches', 480 % total, 'min'),
      reading('Product B in afvoer (A+B)', p.concentration * s.drain * x, 'mol')],
    energy: energy(heat * s.warm, heat * (s.warm - s.cool), heat * s.cool, 'Warmte in batch', 'Koelwarmte afgevoerd', 'MJ'),
    charts: [chart('Batchtijd (min)', ticks, curve('Temperatuur', '°C', ticks.map(ti => snapshot(ti).temperature)),
      curve('Omzetting A', '%', conversion.map(pct)), curve('Vatinhoud', 'kg', ticks.map(ti => snapshot(ti).level)))],
    time: { value: t, max: total, unit: 'min', phase, phases, end },
    view: { rpm: s.level > 0 ? 380 : 0, conversion: x, temp: s.temperature,
      level: s.level / 240, flow: ['Vullen', 'Legen'].includes(phase) ? p.load / 240 : 0, phase }
  };
}

function centrifuge(p, fault) {
  const rpm = p.rpm * (fault === 'aandrijving' ? 0.58 : 1);
  const a = (2 * Math.PI * rpm / 60) ** 2 * 0.12;
  const tau = 28 / p.feed * 3600;
  const speed = d => p.density * (d * 1e-6) ** 2 * a / (18 * 0.004);
  const capture = d => -Math.expm1(-speed(d) * tau / 0.025);
  const efficiency = capture(p.particle);
  const solids = p.feed * p.solids / 100;
  const cake = solids * efficiency / 0.45;
  const watts = 1100 * (rpm / 3000) ** 2;
  return {
    input: [stream('Suspensie', p.feed)],
    output: [stream('Natte vaste fractie', cake), stream('Centraat', p.feed - cake)],
    readings: [...metrics('Afvang vaste stof', efficiency, 'Vaste stof in natte fractie', 0.45),
      percent('Vaste stof in centraat', (1 - efficiency) * solids / (p.feed - cake)),
      reading('Versnelling', a / 9.81, 'g'), reading('Werkelijk toerental', rpm, 'omw/min'),
      reading('Radiale snelheidschatting', 1000 * speed(p.particle), 'mm/s')],
    energy: energy(watts / 1000, watts * 0.74 / 1000, watts * 0.26 / 1000, 'Asvermogen', 'Motorverlies'),
    charts: [chart('Deeltjesdiameter (µm)', samples(21, i => i * 2),
      curve('Afvang', '%', samples(21, i => pct(capture(i * 2)))) )],
    view: { rpm, capture: efficiency, flow: p.feed / 900, solids: p.solids / 10 }
  };
}

function filter(p, fault) {
  const bed = p.type === 'Filterbed';
  const area = bed ? 0.75 : 1.8;
  const resistance = (bed ? 5e10 : 9e10) * (fault === 'verstopping' ? 4 : 1);
  const alpha = bed ? 1.3e10 : 3.8e10;
  const viscosity = 0.001;
  const dp = p.pressure * 1000;
  const capture = bed ? 0.87 : 0.99;
  // Concentration is in kg of incoming solids per m³ of recovered water.
  const a = alpha * p.solids * capture / area;
  const volume = minutes => {
    const b = dp * area * minutes * 60 / viscosity;
    return 2 * b / (resistance + Math.sqrt(resistance ** 2 + 2 * a * b));
  };
  const v = volume(p.time);
  const rate = minutes => dp * area / (viscosity * (resistance + a * volume(minutes)));
  const cake = p.solids * capture * v;
  const contaminated = p.solids * (1 - capture) * v;
  const filtrate = 1000 * v + contaminated;
  const useful = dp * v / 1000;
  return {
    input: [stream('Verwerkte suspensie', filtrate + cake)], output: [stream('Filtraat', filtrate)],
    storage: cake, massUnit: 'kg',
    readings: [...metrics('Afvang vaste stof', capture, 'Water in filtraat', 1000 * v / filtrate),
      reading('Filterkoek', cake, 'kg droog'), reading('Drukverschil', p.pressure, 'kPa'),
      reading('Actueel filtraatdebiet', rate(p.time) * 60000, 'L/min')],
    energy: energy(useful / 0.72, useful, useful / 0.72 - useful, 'Drukarbeid door filter', 'Pompverlies', 'kJ'),
    charts: [chart('Filtertijd (min)', samples(21, i => i * p.time / 20),
      curve('Filtraatdebiet', 'L/min', samples(21, i => rate(i * p.time / 20) * 60000)),
      curve('Verzameld filtraatwater', 'L', samples(21, i => volume(i * p.time / 20) * 1000)))],
    view: { bed, cake: clamp(cake / 35), flow: clamp(rate(p.time) * 1500), dp: p.pressure }
  };
}

function crystal(p, fault) {
  const water = 100;
  const solubility = t => 0.16 + 0.0038 * t;
  const target = Math.min(60, p.cool + (fault === 'koeling' ? 24 : 0));
  const temperature = t => target + (65 - target) * Math.exp(-t / 14);
  const dissolved = [p.solute];
  const time = samples(121, i => i);
  for (let i = 1; i < time.length; i++) {
    const excess = Math.max(0, dissolved.at(-1) - water * solubility(temperature(i - 0.5)));
    dissolved.push(dissolved.at(-1) - excess * (1 - Math.exp(-0.024 * p.seed)));
  }
  const grown = p.solute - dissolved[p.time];
  const pure = p.seed + grown;
  const retained = 0.08 * pure;
  const mother = water + dissolved[p.time];
  const carry = retained * dissolved[p.time] / mother;
  const saturation = dissolved[p.time] / (water * solubility(temperature(p.time)));
  const heat = (water + p.solute + p.seed) * 3.6 * (65 - temperature(p.time)) / 1000;
  return {
    input: [stream('Oplossing', water + p.solute), stream('Entkristallen', p.seed)],
    output: [stream('Natte kristallen', pure + retained), stream('Moederloog', mother - retained)], massUnit: 'kg',
    readings: [...metrics('Nieuwe kristallen uit opgeloste stof', grown / p.solute, 'Doelstof in nat kristalproduct', (pure + carry) / (pure + retained)),
      reading('Nieuwe kristallen', grown, 'kg'), reading('Temperatuur', temperature(p.time), '°C'),
      reading('Verzadigingsverhouding', saturation, ''),
      reading('Groei op dit moment', Math.max(0, dissolved[p.time] - water * solubility(temperature(p.time))) * 0.024 * p.seed, 'kg/min')],
    energy: energy(heat, heat, 0, 'Warmte uit de oplossing', 'Overige warmtestromen', 'MJ'),
    charts: [chart('Koeltijd (min)', time, curve('Opgeloste stof per 100 kg water', 'kg', dissolved),
      curve('Oplosbaar bij actuele temperatuur', 'kg', time.map(t => 100 * solubility(temperature(t)))),
      curve('Temperatuur', '°C', time.map(temperature)))],
    view: { solids: clamp(pure / 24), temp: temperature(p.time), level: 0.68, rpm: 220, flow: 0.42 }
  };
}

function evaporation(p, fault) {
  const dry = p.feed * p.solids / 100;
  const water = p.feed - dry;
  const boiling = samples(300, i => 1 + i * 99 / 299).find(t => vaporPressure(t) >= p.pressure) ?? 100;
  const surface = p.ua * (fault === 'aanslag' ? 0.36 : 1);
  const sensible = p.feed * 3.8 * (boiling - 20) / 3600;
  const heat = Math.min(surface * (125 - 20), Math.max(sensible, surface * (125 - boiling)));
  const bulkRise = Math.min(sensible, heat);
  const evaporated = Math.min(Math.max(0, water - 0.6 * dry), (heat - bulkRise) * 3600 / 2300);
  const available = water - evaporated;
  const drying = Math.min(Math.max(0, available - 0.035 * dry), p.dryer * 0.63 * 3600 / 2400);
  const product = p.feed - evaporated - drying;
  const latent = (evaporated * 2300 + drying * 2400) / 3600;
  const input = heat + p.dryer;
  return {
    input: [stream('Natte voeding', p.feed)],
    output: [stream('Concentraat of droog product', product), stream('Waterdamp verdamper', evaporated), stream('Waterdamp droger', drying)],
    readings: [...metrics('Verwijderd voedingswater', (evaporated + drying) / water, 'Droge stof in product', dry / product),
      percent('Productvocht (natte basis)', (available - drying) / product), percent('Latent aandeel warmte', latent / input),
      reading('Kooktemperatuur water', boiling, '°C'), reading('Absolute druk verdamper', p.pressure, 'kPa abs'),
      reading('Naar voelbare opwarming', bulkRise, 'kW')],
    energy: energy(input, latent, input - latent, 'Faseovergang water', 'Opwarming en overige afvoer'),
    charts: [chart('Processtap (0 = voeding, 1 = indamper, 2 = droger)', [0, 1, 2],
      curve('Vochtgehalte op natte basis', '%', [pct(water / p.feed), pct(available / (dry + available)), pct((available - drying) / product)]),
      curve('Waterdebiet in product', 'kg/h', [water, available, available - drying]))],
    view: { flow: p.feed / 400, evaporation: evaporated / water, drying: drying / water, temp: boiling,
      heatFlow: heat / 180, airFlow: p.dryer / 95,
      concentrateFlow: (p.feed - evaporated) / 400, productFlow: product / 400,
      concentrateMoisture: available / (dry + available), productMoisture: (available - drying) / product }
  };
}

function scrubber(p, fault) {
  const contact = fault === 'verdeling' ? 0.40 : 1;
  const carrier = p.gas;
  const liquid = p.liquid;
  const solute = carrier * p.load / 1000;
  const slope = 0.55 / contact;
  const a = liquid / (slope * carrier);
  const n = p.stages;
  // Countercurrent balances with fresh solvent and linear equilibrium. All ratios use solute-free mass.
  const denominator = sum(samples(n + 1, i => a ** i));
  const gasProfile = samples(n + 1, j => solute * sum(samples(n + 1 - j, i => a ** i)) / denominator);
  const remaining = gasProfile.at(-1);
  const caught = solute - remaining;
  const power = 0.8 + (0.16 * gasProfile.length * carrier + 2.7 * liquid) / 3600;
  return {
    input: [stream('Vuil gas', carrier + solute), stream('Wasvloeistof', liquid)],
    output: [stream('Gewassen gas', carrier + remaining), stream('Beladen wasvloeistof', liquid + caught)],
    readings: [...metrics('Afvang gascomponent', caught / solute, 'Dragergas in schoon gas', carrier / (carrier + remaining)),
      reading('Uitlaatconcentratie', remaining / carrier * 1000, 'g/kg dragergas'),
      reading('Belading vloeistof uit', caught / liquid * 1000, 'g/kg water'),
      reading('Absorptiefactor', a, ''), reading('Drukverlies over pakking', 0.16 * n * (carrier / 300) ** 2, 'kPa')],
    energy: energy(power, 0.8 * power, 0.2 * power, 'Ventilator en vloeistofpomp', 'Aandrijfverlies'),
    charts: [chart('Contacttrap (0 = gasinlaat onder)', gasProfile.map((_, i) => i),
      curve('Gasconcentratie', 'g/kg dragergas', gasProfile.map(v => 1000 * v / carrier)),
      curve('Vloeistofbelading', 'g/kg water', gasProfile.map(v => 1000 * (v - remaining) / liquid)))],
    view: { stages: n, contact, flow: carrier / 420, liquid: liquid / 550, concentration: gasProfile.map(v => v / solute) }
  };
}

function extraction(p, fault) {
  const coefficients = { 'Oplosmiddel A': 0.7, 'Oplosmiddel B': 2.2, 'Oplosmiddel C': 4.2 };
  const k = coefficients[p.solventType] * (fault === 'contact' ? 0.32 : 1);
  const perStage = p.solvent / p.stages;
  const retained = p.feed / (p.feed + k * perStage);
  const target = p.feed * p.load / 1000;
  const contents = samples(p.stages + 1, i => target * retained ** i);
  const extracted = target - contents.at(-1);
  const power = (p.feed + p.solvent) * 3.5 / 3600 + p.stages * 0.1;
  return {
    input: [stream('Voeding', p.feed + target), stream('Vers oplosmiddel', p.solvent)],
    output: [stream('Raffinaat', p.feed + contents.at(-1)), stream('Samengevoegd extract', p.solvent + extracted)],
    readings: [...metrics('Terugwinning doelstof', extracted / target, 'Doelstof in extract', extracted / (extracted + p.solvent)),
      reading('Verdelingscoëfficiënt effectief', k, ''), reading('Vers oplosmiddel per trap', perStage, 'kg/h'),
      reading('Raffinaatconcentratie', 1000 * contents.at(-1) / p.feed, 'g/kg drager')],
    energy: energy(power, 0.78 * power, 0.22 * power, 'Mengen en verpompen', 'Aandrijfverlies'),
    charts: [chart('Contacttrap (0 = voeding)', contents.map((_, i) => i),
      curve('Doelstof in raffinaat', 'g/kg drager', contents.map(v => 1000 * v / p.feed)),
      curve('Doelstof in apart afgevoerd extract', 'g/kg oplosmiddel', contents.map((v, i) => i ? 1000 * (contents[i - 1] - v) / perStage : null)))],
    view: { stages: p.stages, flow: p.feed / 450, capture: extracted / target, solvent: p.solvent / 420 }
  };
}

function factory(p, fault, t = 0) {
  const disturbance = { afvoer: 0.34, 'zware-afvoer': 0.85 }[fault] ?? 0;
  const settings = { ...defaults, kind: p.mode, plant: 'tank', target: p.level, kp: p.gain,
    ki: 0.85, open: 0.57, disturbance };
  const state = initial(settings);
  const time = samples(61, i => i);
  const history = [];
  let feed = 0;
  let drain = 0;
  const beginning = state.y * settings.area;
  for (const second of time) {
    while (state.t < second) {
      const before = { t: state.t, y: state.y };
      step(settings, state);
      const [inlet, outlet] = flows(settings, { ...before, u: state.u });
      drain += outlet * dt;
      feed += inlet * dt;
    }
    history.push({ y: state.y, u: state.u, feed, drain });
  }
  const s = history[t];
  const productionPump = centrifugal({ n: p.rpm, k: 0.036 + (fault === 'filter' ? 0.10 : 0) });
  const [requestedIn, out] = flows(settings, { t, u: s.u, y: s.y });
  const [vol] = flows(settings, { t, u: 1, y: s.y });
  const inventory = 1000 * settings.area * s.y;
  // The receiving vat decouples this measured level loop from the production pump.
  const m = productionPump.q * 1000;
  const bypass = p.route === 'Omloop om warmtewisselaar';
  const vessel = exchanger({ hotFlow: 4.3, coldFlow: m / 3600, hot: 88, cold: 22,
    ua: bypass ? 0 : p.ua, kind: 'counter' }, {}, 0, fault === 'wisselaar' ? 'fouling' : '');
  const solids = m * p.solids / 100;
  const capture = fault === 'filter' ? 0.95 : 0.89;
  const cake = solids * capture * 1.35;
  const shaft = productionPump.shaft / 1000;
  const electrical = 0.15 * s.u + shaft;
  const productSolids = solids * (1 - capture);
  return {
    input: [stream('Van ontvangstvat naar productielijn', m)],
    output: [stream('Helder product', m - cake), stream('Natte filterkoek', cake)],
    readings: [...metrics('Vloeistof naar product', (m - cake) / m, 'Vloeistof in helder product', 1 - productSolids / (m - cake)),
      percent('Warmtewisselaareffectiviteit', vessel.effect / 100), percent('Pomprendement', productionPump.efficiency),
      reading('Temperatuur na wisselaar', vessel.coldOut, '°C'),
      reading('Drukstijging productiepomp', productionPump.dp, 'kPa'), reading('Niveau ontvangstsysteem', s.y, 'm'),
      reading('Klepstand', pct(s.u), '%'), reading('Aanvoer ontvangstsysteem', 1000 * requestedIn, 'L/s'),
      reading('Afvoer ontvangstsysteem', 1000 * out, 'L/s'), reading('Tankinhoud', inventory, 'kg')],
    tank: { start: 1000 * beginning, in: 1000 * s.feed, out: 1000 * s.drain, inventory,
      error: 1000 * (beginning + s.feed - s.drain) - inventory },
    energy: energy(vessel.heat + electrical, vessel.heat, electrical, 'Naar productstroom', 'Pomp- en regelarbeid naar circuit'),
    charts: [chart('Tijd (s)', time, curve('Gemeten tankniveau', 'm', history.map(r => r.y)),
      curve('Ingesteld tankniveau', 'm', time.map(() => p.level)), curve('Klepstand', '%', history.map(r => pct(r.u)))),
    chart('Positie in wisselaar (%)', vessel.profile.map((_, i) => 100 * i / 16),
      curve('Temperatuur productstroom (tegenstroom)', '°C', vessel.profile.map(r => r.cold)),
      curve('Temperatuur warmtestroom', '°C', vessel.profile.map(r => r.hot)))],
    time: { value: t, max: 60, unit: 's', phase: disturbance && t >= 12 ? 'Afvoerklep verder open' : 'Niveauregeling actief' },
    view: { level: s.y / 1.4, temp: vessel.coldOut, pressure: productionPump.dp,
      flow: productionPump.q / 26, bypass, inlet: requestedIn / vol, outlet: out / vol, rpm: p.rpm, solids: cake / m }
  };
}

function food(p, fault) {
  const pulp = p.feed * p.fruit / 100;
  const removal = fault === 'zeef' ? 0.99 : 0.93;
  const pressCake = pulp * removal * 1.6;
  const juice = p.feed - pressCake;
  const remainingPulp = pulp * (1 - removal);
  const washWater = 0.18 * p.feed;
  const flow = juice / 3600;
  const heating = flow * CP * (p.target - 16);
  const regenerative = exchanger({ hotFlow: flow, coldFlow: flow, hot: p.target, cold: 16,
    ua: p.ua, kind: 'plate' }, {}, 0, fault === 'wisselaar' ? 'fouling' : '');
  const recovered = regenerative.heat;
  const supplied = (heating - recovered) / 0.90;
  const wash = 0.4;
  return {
    input: [stream('Appelmoes voor de pers', p.feed), stream('Spoelwater voor de lijn', washWater)],
    output: [stream('Gezeefd appelsap', juice), stream('Natte pulp', pressCake), stream('Afgevoerd spoelwater', washWater)],
    readings: [...metrics('Massafractie naar sap', juice / p.feed, 'Sap zonder grove pulp', 1 - remainingPulp / juice),
      percent('Teruggewonnen opwarmwarmte', recovered / heating), reading('Na voorverwarming', regenerative.coldOut, '°C'),
      reading('Uit regeneratieve koeling', regenerative.hotOut, '°C'), reading('Intern teruggewonnen warmte', recovered, 'kW')],
    energy: energy(supplied + wash, heating - recovered, supplied + wash - (heating - recovered),
      'Netto warmte in sap', 'Verlies en spoelpomp'),
    charts: [chart('Positie langs de saplijn', [0, 1, 2, 3], curve('Saptemperatuur vóór platen, na voorwarmte, na verwarmer en na koeling',
      '°C', [16, regenerative.coldOut, p.target, regenerative.hotOut])),
    chart('Positie in plaatpakket (%)', regenerative.profile.map((_, i) => i * 100 / 16),
      curve('Warme sapstroom', '°C', regenerative.profile.map(row => row.hot)),
      curve('Koude sapstroom', '°C', regenerative.profile.map(row => row.cold)))],
    view: { flow: p.feed / 800, temp: p.target, solids: pulp / p.feed, cake: pressCake / p.feed }
  };
}

const models = { destillatie: column, raffinage: refinery, mengreactor: stirred, buisreactor: tubular,
  batchreactor: batch, centrifuge, filtratie: filter, kristallisatie: crystal, indampen: evaporation,
  gaswassing: scrubber, extractie: extraction, fabriek: factory, appelsap: food };

export function simulate(id, parameters, fault = '', time = 0) {
  const r = models[id](parameters, fault, time);
  r.massUnit ??= 'kg/h';
  r.massIn = sum(r.input.map(item => item.mass));
  r.massOut = sum(r.output.map(item => item.mass));
  r.massError = r.massIn - r.massOut - (r.storage ?? 0);
  r.energyError = r.energy.input - r.energy.useful - r.energy.rest;
  return r;
}
