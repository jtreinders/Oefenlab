import { WANDEN } from '../../natuurkunde/warmtelab/kern.js';

const rhoAir = 1.2;
const airHeat = rhoAir * 1005;
const outdoorCO2 = 420;
const personCO2 = 18; // liter per uur, zittende volwassene (scenario)
const g = 9.81;
const rInside = 0.13;
const rOutside = 0.04;

export const materials = {
  steenwol: { name: 'Steenwol', k: 0.037 },
  eps: { name: 'EPS', k: WANDEN.piepschuim.lw },
  houtvezel: { name: 'Houtvezel', k: 0.045 }
};

export function roomCO2({ people, volume, start }, flow, hours) {
  const source = 1000 * personCO2 * people; // ppm × m³/h
  const exchanges = flow / volume * hours;
  return outdoorCO2 + (start - outdoorCO2) * Math.exp(-exchanges)
    + (flow === 0 ? source / volume * hours : source / flow * -Math.expm1(-exchanges));
}

export function ventilation(p) {
  // Twee openingen: p_laag - p_hoog. Windcoëfficiënt met teken.
  const stack = rhoAir * g * 4 * (p.inside - p.outside) / (p.inside + 273.15);
  const wind = 0.5 * rhoAir * 0.65 * (p.wind / 3.6) * Math.abs(p.wind / 3.6);
  const pressure = stack + wind;
  const natural = 3600 * 0.62 * p.opening / (1e4 * Math.SQRT2)
    * Math.sign(pressure) * Math.sqrt(2 * Math.abs(pressure) / rhoAir);
  const signedFlow = p.system === 'natural' ? natural : p.fan;
  const flow = Math.abs(signedFlow);
  const power = airHeat * flow / 3600 * (p.inside - p.outside);
  return { flow, signedFlow, pressure, stack, wind, ach: flow / p.volume, power,
    co2: hours => roomCO2(p, flow, hours) };
}

export function recovery(p) {
  const efficiency = p.bypass ? 0 : p.efficiency / 100;
  const delta = p.inside - p.outside;
  const supply = p.outside + efficiency * delta;
  const exhaust = p.inside - efficiency * delta;
  const capacityRate = airHeat * p.flow / 3600;
  const fanPower = p.flow === 0 ? 0 : 6 + 30 * (p.flow / 150) ** 3;
  return { supply, exhaust, fanPower, recovered: capacityRate * (supply - p.outside),
    loss: capacityRate * (p.inside - supply), ach: p.flow / p.volume,
    co2: hours => roomCO2(p, p.flow, hours) };
}

function section(diameter, depth) {
  const radius = diameter / 2;
  const angle = 2 * Math.acos(1 - depth / radius);
  const area = radius ** 2 * (angle - Math.sin(angle)) / 2;
  return { area, radiusHydraulic: angle === 0 ? 0 : area / (radius * angle) };
}

export function capacity(diameter, depth, slope, roughness) {
  const { area, radiusHydraulic } = section(diameter, depth);
  return 1000 * area * radiusHydraulic ** (2 / 3) * Math.sqrt(slope) / roughness;
}

export function drainage(p) {
  const diameter = p.diameter / 1000;
  const slope = p.slope / 100;
  const roughness = p.pipe === 'smooth' ? 0.011 : 0.015;
  // Halfvol is de gekozen grens van dit deelmodel.
  const limit = capacity(diameter, diameter / 2, slope, roughness);
  const flow = Math.min(limit, p.inflow);
  let low = 0;
  let high = diameter / 2;
  if (flow > 0) {
    for (let i = 0; i < 32; i++) {
      const mid = (low + high) / 2;
      if (capacity(diameter, mid, slope, roughness) < flow) low = mid;
      else high = mid;
    }
  }
  const depth = flow > 0 ? (low + high) / 2 : 0;
  const velocity = depth ? flow / (1000 * section(diameter, depth).area) : 0;

  // Apart drukmodel. Na een lozingspuls ontstaat een tijdelijk luchttekort.
  // C dp/dt = -q_lucht - G p. Na het stoppen valt q_lucht terug naar nul.
  const pulseSeconds = 4;
  const conductance = { open: 0.09, narrow: 0.018, blocked: 0.0025 }[p.vent];
  const compliance = 0.013; // L/Pa, effectieve luchtbuffer
  const displaced = 0.55 * p.inflow; // L/s, didactische koppelfactor
  const tau = compliance / conductance;
  const peak = -displaced / conductance * -Math.expm1(-pulseSeconds / tau);
  const pressure = seconds => seconds <= pulseSeconds
    ? -displaced / conductance * -Math.expm1(-seconds / tau)
    : peak * Math.exp(-(seconds - pulseSeconds) / tau);
  return { flow, depth, velocity, limit, pulseSeconds, peak, pressure,
    queued: (p.inflow - flow) * pulseSeconds };
}

export function waterColumn(pressure) {
  return pressure / g; // Pa / (1000 kg/m³ × g) × 1000 mm/m
}

export function trap(p) {
  const remaining = days => Math.max(0, p.seal - p.evaporation * days);
  const depth = remaining(p.days);
  const limit = g * depth;
  const broken = depth === 0 || Math.abs(p.pressure) >= limit;
  const displacement = Math.max(-depth / 2, Math.min(depth / 2, waterColumn(p.pressure) / 2));
  return { depth, limit, broken, remaining, roomSide: depth + displacement,
    sewerSide: depth - displacement, dryAfter: p.evaporation === 0 ? Infinity : p.seal / p.evaporation };
}

export const layerResistance = layer => layer.d / layer.k;

export function wall(p) {
  const layers = [
    { name: 'Pleister', d: 0.012, k: 0.35 },
    { name: 'Baksteen', d: 0.19, k: WANDEN.baksteen.lw },
    { name: materials[p.material].name, d: p.thickness / 1000, k: materials[p.material].k },
    { name: 'Gevelsteen', d: 0.09, k: 0.77 }
  ];
  const resistance = layers.reduce((sum, layer) => sum + layerResistance(layer), rInside + rOutside);
  const u = 1 / resistance;
  const flux = u * (p.inside - p.outside);
  const power = flux * p.area;
  let x = 0;
  let temp = p.inside - flux * rInside;
  const profile = [[x, temp]];
  for (const layer of layers) {
    x += layer.d;
    temp -= flux * layerResistance(layer);
    if (layer.d > 0) profile.push([1000 * x, temp]);
  }
  return { resistance, u, power, flux, layers, profile, energy: power * p.hours / 1000 };
}

// Magnus-benadering boven een vloeibaar wateroppervlak.
export function dewPoint(temp, rh) {
  const alpha = Math.log(rh / 100) + 17.625 * temp / (243.04 + temp);
  return 243.04 * alpha / (17.625 - alpha);
}

export function thermalField(p) {
  // Celcentra; conductantie tussen cellen volgt uit weerstanden in serie.
  // Warmtestroom per meter onzichtbare gevelbreedte. Boven/onder adiabatisch.
  const nx = 20;
  const ny = 31;
  const dx = 0.02;
  const dy = 0.04;
  const mid = Math.floor(ny / 2);
  const band = j => Math.abs(j - mid) <= 2;
  const sizes = [dx, dy];
  const faces = [dy, dx];
  const deltas = [[-1, 0, 0], [1, 0, 0], [0, -1, 1], [0, 1, 1]];

  const k = Array.from({ length: nx * ny }, (_, n) => {
    const i = n % nx;
    const j = Math.floor(n / nx);
    if (band(j) && p.detail === 'through' && i < 16) return 1.8;
    if (band(j) && p.detail === 'break' && i < 16) return i >= 10 ? 0.12 : 1.8;
    if (band(j) && p.detail === 'wrapped' && i < 10) return 1.8;
    if (i < 10) return WANDEN.baksteen.lw;
    return i < 16 ? materials.steenwol.k : 0.77;
  });
  const network = k.map((conductivity, n) => {
    const i = n % nx;
    const j = Math.floor(n / nx);
    return deltas.flatMap(([di, dj, axis]) => {
      const col = i + di;
      const row = j + dj;
      if (row < 0 || row >= ny) return [];
      const half = sizes[axis] / (2 * conductivity);
      if (col < 0) return [[-1, faces[axis] / (half + rInside), p.inside]];
      if (col >= nx) return [[-1, faces[axis] / (half + rOutside), p.outside]];
      const m = row * nx + col;
      return [[m, faces[axis] / (half + sizes[axis] / (2 * k[m])), 0]];
    });
  });
  const t = k.map((_, n) => p.inside + (p.outside - p.inside) * ((n % nx) + 0.5) / nx);
  let correction = Infinity;
  for (let sweep = 0; sweep < 1800 && correction > 0.000002; sweep++) {
    correction = 0;
    for (let n = 0; n < t.length; n++) {
      let sum = 0;
      let total = 0;
      for (const [m, weight, boundary] of network[n]) {
        sum += weight * (m < 0 ? boundary : t[m]);
        total += weight;
      }
      const change = 1.65 * (sum / total - t[n]);
      t[n] += change;
      correction = Math.max(correction, Math.abs(change));
    }
  }
  const innerFlux = Array.from({ length: ny }, (_, j) => {
    const n = j * nx;
    return (p.inside - t[n]) / (rInside + dx / (2 * k[n]));
  });
  const surface = innerFlux.map(q => p.inside - rInside * q);
  const min = Math.min(...surface);
  const dew = dewPoint(p.inside, p.humidity);
  const ref = rInside + 0.2 / WANDEN.baksteen.lw + 0.12 / materials.steenwol.k + 0.08 / 0.77 + rOutside;
  const loss = dy * innerFlux.reduce((sum, q) => sum + q, 0);
  const outsideLoss = dy * surface.reduce((sum, _, j) => {
    const n = j * nx + nx - 1;
    return sum + (t[n] - p.outside) / (rOutside + dx / (2 * k[n]));
  }, 0);
  return { nx, ny, dx, dy, t, surface, min, dew, margin: min - dew,
    loss, outsideLoss, correction, extra: loss - (p.inside - p.outside) / ref * ny * dy };
}
