import { chainEfficiency, convertEnergy, efficiency } from '../../scheikunde/elektrochemielab/energiekern.js';

export const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const sum = values => values.reduce((total, x) => total + x, 0);

// Richting van het dak: afwijking van het zuiden in graden.
export const RICHTING = { zuid: 0, zuidoost: 45, zuidwest: 45, oost: 90, west: 90, noordoost: 135, noordwest: 135, noord: 180 };
// Jaaropbrengst per kWp bij de beste stand (zuid, ongeveer 35°). Afgerond op het CBS-kengetal voor zuid (888 kWh/kWp).
export const JAAR_PER_KWP = 900;
// Richtingsfactor: benadering van de jaarlijkse instraling op een schuin vlak in Nederland, als deel van de beste stand.
// Ijkpunten: plat 0,87, zuid 35° 1,00, zuid 90° 0,73 (Leefmilieu Brussel); oost of west ≈ 0,85 en zuidoost ≈ 0,94 (CBS,
// bij gangbare daken). Een steile gevel op het noorden krijgt bijna alleen diffuus licht (≈ 0,35). Onderwijsbenadering, geen PVGIS.
export function orientationFactor(tilt, facing) {
  const b = tilt * Math.PI / 180;
  const g = (RICHTING[facing] ?? 0) * Math.PI / 180;
  const steil = 0.14 + 0.38 * ((1 - Math.cos(g)) / 2) ** 2;
  return 0.87 + 0.1874 * Math.sin(2 * b) * Math.cos(g) - steil * Math.sin(b) ** 2;
}

// G is irradiance in the plane of the modules. Temperature is cell temperature.
export function solar({ sun, temperature, shade, area, hours, tilt = 35, facing = 'zuid' }) {
  const incident = sun * area;
  const exposed = incident * (1 - shade / 100);
  const eta = 0.21 * (1 - 0.0038 * (temperature - 25));
  const power = exposed * eta;
  const peak = area * 0.21; // kWp: vermogen bij 1000 W/m² en 25 °C
  const factor = orientationFactor(tilt, facing);
  return { incident, exposed, eta, power, energy: power * hours / 1000,
    shadeLoss: incident - exposed, conversionLoss: exposed - power,
    peak, factor, yearly: peak * JAAR_PER_KWP * factor * (1 - shade / 100) };
}

export const PV_GROUPS = 3;
export const INVERTER_LIMIT = 800;
const bypassDrop = 0.5;
const pvExponent = 14;

function openVoltage(group, temperature) {
  if (group === 0) return 0;
  return Math.max(0, 13 * (1 - 0.0028 * (temperature - 25)) + 0.8 * Math.log(group));
}

function groupVoltage(current, light, temperature, bypass) {
  const shortCurrent = 11 * light;
  const open = openVoltage(light, temperature);
  if (current <= shortCurrent && shortCurrent > 0) {
    return open * (1 - current / shortCurrent) ** (1 / pvExponent);
  }
  if (!bypass) return 0; // String search is limited to the weakest group's short-circuit current.
  // Continuous approximation of the reverse knee down to a conducting diode.
  return -bypassDrop * clamp((current - shortCurrent) / 0.06, 0, 1);
}

function makeString(groups, temperature, bypass) {
  const limit = 11 * (bypass ? Math.max(...groups) + 0.006 : Math.min(...groups));
  const voltage = current => sum(groups.map(g => groupVoltage(current, g, temperature, bypass)));
  return { groups, limit, voltage, open: voltage(0) };
}

function stringCurrent(string, voltage) {
  if (voltage >= string.open) return 0; // No reverse current between strings in this model.
  if (voltage <= string.voltage(string.limit)) return string.limit;
  let low = 0;
  let high = string.limit;
  for (let step = 0; step < 26; step++) {
    const mid = (low + high) / 2;
    if (string.voltage(mid) > voltage) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

export function pv({ sun, temperature, shade, wiring, bypass, tracking, voltage }) {
  const light = sun / 1000;
  const first = [light * (1 - shade / 100), light, light];
  const second = Array(PV_GROUPS).fill(light);
  const enabled = bypass === 'aan';
  const strings = (wiring === 'serie' ? [[...first, ...second]] : [first, second])
    .map(groups => makeString(groups, temperature, enabled));
  const open = Math.max(...strings.map(s => s.open));
  const point = v => {
    const current = sum(strings.map(s => stringCurrent(s, v)));
    return { x: v, current, power: v * current };
  };
  const curve = Array.from({ length: 161 }, (_, i) => point(open * i / 160));
  // Refine all sampled local peaks. Partial shade can create more than one peak.
  let peak = curve[0];
  for (let i = 1; i < curve.length - 1; i++) {
    if (curve[i].power <= 0 || curve[i].power < curve[i - 1].power || curve[i].power < curve[i + 1].power) continue;
    let left = curve[i - 1].x;
    let right = curve[i + 1].x;
    for (let step = 0; step < 23; step++) {
      const a = (2 * left + right) / 3;
      const b = (left + 2 * right) / 3;
      if (point(a).power < point(b).power) left = a;
      else right = b;
    }
    const candidate = point((left + right) / 2);
    if (candidate.power > peak.power) peak = candidate;
  }
  const work = tracking === 'mppt' ? peak : point(voltage);
  const ac = Math.min(INVERTER_LIMIT, work.power * 0.96);
  const currents = strings.map(s => stringCurrent(s, work.x));
  return { curve, peak, work, open, ac, mismatch: Math.max(0, peak.power - work.power),
    inverterLoss: work.power * 0.04, clipping: Math.max(0, work.power * 0.96 - ac),
    currents, diode: enabled && groupVoltage(currents[0], first[0], temperature, true) < 0 && work.power > 0 };
}

export const WIND_RATED_SPEED = 12;
export const WIND_DENSITY = 1.225;
const WIND_ELECTRIC = 0.92;
export function wind({ speed, diameter, pitch }) {
  const area = Math.PI * (diameter / 2) ** 2;
  const air = v => WIND_DENSITY * area * v ** 3 / 2000;
  const available = air(speed);
  const rated = air(WIND_RATED_SPEED) * 0.44 * WIND_ELECTRIC;
  const running = speed >= 3 && speed < 25;
  const setCp = 0.44 * Math.cos(pitch * Math.PI / 180) ** 3;
  const cp = running ? Math.min(setCp, rated / (available * WIND_ELECTRIC)) : 0;
  const shaft = available * cp;
  const power = shaft * WIND_ELECTRIC;
  const bladeAngle = running ? Math.acos(Math.cbrt(cp / 0.44)) * 180 / Math.PI
    : 85;
  return { area, available, rated, cp, shaft, power, bladeAngle, efficiency: cp * WIND_ELECTRIC,
    rpm: running ? 60 * Math.min(speed, WIND_RATED_SPEED) * 7 / (Math.PI * diameter) : 0,
    state: speed < 3 ? 'Onder startgrens' : speed >= 25 ? 'Veiligheidsstop'
      : power >= rated - 1e-8 ? 'Op vermogenslimiet' : 'In bedrijf' };
}

export const FARADAY = 96485.33212;
const MOLAR_H2 = 0.002016;
const MOLAR_O2 = 0.031998;
const MOLAR_WATER = 0.018015;
export const H2_LHV = convertEnergy(120, 'MJ', 'kWh'); // kWh/kg, lower heating value.
export const STACK_CELLS = 20;
export function electrolysis({ current, faradaic, hours }) {
  const cellVoltage = 1.52 + 0.0035 * current;
  const dc = STACK_CELLS * cellVoltage * current / 1000;
  const input = dc / 0.95;
  const molPerHour = STACK_CELLS * current * 3600 * faradaic / (100 * 2 * FARADAY);
  const hydrogenRate = molPerHour * MOLAR_H2;
  const hydrogenPower = hydrogenRate * H2_LHV;
  return { cellVoltage, dc, input, hydrogenRate, hydrogen: hydrogenRate * hours,
    oxygen: molPerHour / 2 * MOLAR_O2 * hours, water: molPerHour * MOLAR_WATER * hours,
    hydrogenPower, eta: input ? efficiency({ useful: hydrogenPower, input, unit: 'kWh' }) : 0,
    sourceLoss: input - dc, stackLoss: dc - hydrogenPower, energy: input * hours };
}

export const STORE = {
  accu: { label: 'Accu', charge: 0.95, discharge: 0.95, retention: 0.999, form: 'chemisch', output: 'elektriciteit' },
  waterstof: { label: 'Waterstof', charge: chainEfficiency([0.68, 0.92]), discharge: 0.52, retention: 0.9995, form: 'H₂ (onderwaarde)', output: 'elektriciteit' },
  warmte: { label: 'Warmtevat', charge: 0.98, discharge: 0.9, retention: 0.97, form: 'warmte', output: 'warmte' },
  pomp: { label: 'Pompaccumulatie', charge: 0.87, discharge: 0.86, retention: 0.998, form: 'zwaarte-energie', output: 'elektriciteit' },
};

export function storage({ technology, input, hours, head, temperatureLift }) {
  const spec = STORE[technology];
  const charged = input * spec.charge;
  const stored = charged * spec.retention ** (hours / 24);
  const useful = stored * spec.discharge;
  const waterVolume = technology === 'pomp' ? charged * 3.6e6 / (1000 * 9.81 * head)
    : technology === 'warmte' ? charged * 3.6e6 / (1000 * 4186 * temperatureLift) : null;
  return { spec, charged, stored, useful, waterVolume, hydrogen: technology === 'waterstof' ? stored / H2_LHV : null,
    chargeLoss: input - charged, idleLoss: charged - stored, dischargeLoss: stored - useful,
    eta: useful ? efficiency({ useful, input, unit: 'kWh' }) : 0 };
}

export const DAYS = {
  helder: { light: 1, wind: 0.42, gust: 0.25 },
  bewolkt: { light: 0.38, wind: 0.66, gust: 0.24 },
  windstil: { light: 0.6, wind: 0.07, gust: 0.06 },
};

export function system({ day, pvSize, windSize, load, peak, capacity, limit, initial, technology }) {
  const weather = DAYS[day];
  const spec = STORE[technology];
  if (spec.output !== 'elektriciteit') throw new RangeError('Kies een opslagroute met elektrische uitvoer.');
  const start = capacity * initial / 100;
  let soc = start;
  const rows = Array.from({ length: 24 }, (_, hour) => {
    const sun = pvSize * weather.light * Math.max(0, Math.sin(Math.PI * (hour + 0.5 - 6) / 12));
    const turbine = windSize * (weather.wind + weather.gust * Math.cos((hour - 3) * Math.PI / 12));
    const demand = load * (0.62 + 0.28 * Math.exp(-((hour - 8) ** 2) / 5)
      + peak / 100 * Math.exp(-((hour - 19) ** 2) / 7));
    const generation = sun + turbine;
    const surplus = generation - demand;
    const before = soc;
    const idleLoss = soc * (1 - spec.retention ** (1 / 24));
    soc -= idleLoss;
    // Each interval lasts one hour: kW at the bus × 1 h gives kWh.
    const charge = Math.min(Math.max(0, surplus), limit, (capacity - soc) / spec.charge);
    const discharge = Math.min(Math.max(0, -surplus), limit, soc * spec.discharge);
    const conversionLoss = charge * (1 - spec.charge) + discharge * (1 / spec.discharge - 1);
    soc = clamp(soc + charge * spec.charge - discharge / spec.discharge, 0, capacity);
    return { hour, sun, turbine, generation, demand, charge, discharge, before, soc, idleLoss, conversionLoss,
      excess: Math.max(0, surplus - charge), shortage: Math.max(0, -surplus - discharge) };
  });
  const total = Object.fromEntries(['sun', 'turbine', 'generation', 'demand', 'excess', 'shortage', 'idleLoss', 'conversionLoss']
    .map(key => [key, sum(rows.map(row => row[key]))]));
  return { rows, total, start, end: soc, delivered: total.demand - total.shortage };
}
