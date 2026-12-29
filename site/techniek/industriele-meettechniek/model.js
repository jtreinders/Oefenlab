import {telegram} from '../mechatronica/embedded-model.js';
import { response } from '../regeltechnieklab/model.js';
import { c, scan } from '../plclab/kern.js';

export const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
export const g = 9.81;
export const tau = 2 * Math.PI;
export const wrap = (x, cycle) => ((x % cycle) + cycle) % cycle;
export const defaults = {
  speed: 1440, valve: 72, level: 1.16, temp: 46, density: 995, atmosphere: 101.3,
  load: 12, position: 25, direction: 1, setpoint: 1.4, automatic: false
};
export const disturbances = {
  noise: 0.3, lag: 1, offset: 0, drift: 0, hysteresis: 0, resolution: 1, fault: 'ok'
};

export function plant(p, valve = p.valve) {
  // Opvoerdruk = afsluitdruk − pompverliezen = leiding- en klepverliezen.
  const rpm = p.speed * p.direction;
  const shutoff = 190 * (p.speed / 1800) ** 2 * p.density / 1000;
  const resistance = valve > 0 ? 16 + 44 * (100 / valve - 1) ** 2 : Infinity;
  const flow = Math.sqrt(shutoff / (resistance + 10));
  const suction = p.density * g * p.level / 1000 - 1.3 * flow ** 2;
  return { ...p, rpm, flow, suction, discharge: suction + shutoff - 10 * flow ** 2, opening: valve };
}

export function regulate(p, opening, measured, dt) {
  const target = !p.automatic ? p.valve : measured == null ? 0
    : clamp(opening + 18 * (p.setpoint - measured), 0, 100);
  return opening + (target - opening) * response(dt, { order: '1', tau: 0.65, delay: 0 });
}

export function pressure(p, reference, port) {
  const high = p[port];
  if (reference === 'absolute') return high + p.atmosphere;
  if (reference === 'difference') return port === 'discharge' ? high - p.suction : high - p.discharge;
  return high;
}

export function temperature(sensor, p, k) {
  const t = p.temp;
  if (sensor === 'tc') {
    const mv = 0.041 * (t - k.ambient);
    return { value: mv / 0.041 + (k.compensate ? k.ambient : 0), raw: [mv, 'mV', 'Thermospanning'] };
  }
  if (sensor === 'pt') {
    const a = 3.9083e-3, b = -5.775e-7;
    const r = 100 * (1 + a * t + b * t ** 2) + (k.compensate ? 0 : 2 * k.leads);
    return { value: (-a + Math.sqrt(a * a - 4 * b * (1 - r / 100))) / (2 * b), raw: [r, 'Ω', 'Weerstand'] };
  }
  if (sensor === 'ntc') {
    const r = 10000 * Math.exp(3950 * (1 / (t + 273.15) - 1 / 298.15));
    return { value: t, raw: [r, 'Ω', 'Weerstand'] };
  }
  const ambient = (k.ambient + 273.15) ** 4;
  const radiance = k.emissivity * ((t + 273.15) ** 4 - ambient) + ambient;
  return {
    value: Math.max(0, (radiance - ambient) / k.irSetting + ambient) ** 0.25 - 273.15,
    raw: [radiance * 5.670374419e-8, 'W/m²', 'Straling']
  };
}

export function flow(sensor, p, k) {
  const pipe = 0.002, throat = 0.001;
  const volume = p.flow / 1000;
  const dp = p.density / 2 * (1 / throat ** 2 - 1 / pipe ** 2) * volume ** 2;
  if (sensor === 'venturi' || sensor === 'flange') {
    const cd = sensor === 'venturi' ? 0.98 : 0.62;
    return {
      value: p.flow * Math.sqrt(p.density / k.rhoSet),
      raw: [dp / cd ** 2 / 1000, 'kPa', 'Drukverschil']
    };
  }
  if (sensor === 'rota') {
    const float = p.flow * Math.sqrt(p.density / k.rhoSet * (7800 - k.rhoSet) / (7800 - p.density));
    return { value: float, raw: [float * 28, 'mm', 'Vlotterhoogte'] };
  }
  if (sensor === 'mag') {
    return { value: k.conductivity < 5 ? null : p.flow, raw: [0.2 * 0.05 * volume / pipe * 1000, 'mV', 'Elektrodespanning'] };
  }
  return { value: volume * p.density / k.rhoSet * 1000, raw: [volume * p.density, 'kg/s', 'Massadebiet'] };
}

export function level(sensor, p, k) {
  const spacing = 2 - p.level;
  if (sensor === 'float') return { value: p.level, raw: [p.level, 'm', 'Vlotterhoogte'] };
  if (sensor === 'hydro') {
    const dp = p.density * g * p.level;
    return { value: dp / (k.rhoSet * g), raw: [dp / 1000, 'kPa', 'Bodemdruk'] };
  }
  const sound = t => 331.3 + 0.606 * t;
  if (sensor === 'ultra') {
    const time = 2 * spacing / sound(p.temp);
    return { value: spacing < 0.2 ? null : 2 - time * sound(k.ambient) / 2, raw: [time * 1000, 'ms', 'Echotijd'] };
  }
  return { value: spacing < 0.08 ? null : p.level, raw: [2 * spacing / 299792458 * 1e9, 'ns', 'Echotijd'] };
}

export function bridge(p, k, sensor) {
  // Vier actieve rekstrookjes, met twee trek- en twee drukarmen.
  const strain = p.load * g * 0.000004;
  const factor = 2.05;
  const mv = k.excite * factor * strain * 1000;
  return { value: p.load * g, raw: sensor === 'strain' ? [strain * 1e6, 'µm/m', 'Rek']
    : sensor === 'cell' ? [1000 * factor * strain, 'mV/V', 'Bruggevoeligheid']
      : [mv, 'mV', 'Brugspanning'] };
}

export function position(sensor, p, k) {
  const x = p.position;
  if (sensor === 'pot') return { value: x, raw: [k.excite * x / 100, 'V', 'Loperspanning'] };
  const strength = { inductive: k.targetMaterial === 'metaal' ? 1 : 0,
    capacitive: { metaal: 1, kunststof: 0.42, magneet: 1 }[k.targetMaterial],
    reflective: { metaal: .85, kunststof: .5, magneet: .22 }[k.targetMaterial],
    hall: k.targetMaterial === 'magneet' ? 1 : 0 }[sensor];
  const field = sensor === 'reflective' ? strength / (1 + (x / 20) ** 2)
    : strength * Math.exp(-x / (sensor === 'capacitive' ? 32 : 20));
  return { value: field > 0.05 ? x : null, raw: [field >= k.threshold / 100 ? 1 : 0, '', 'Schakeluitgang'],
    extra: [field * 100, '%', 'Veldsignaal'] };
}

export function encoder(angle, rpm, lines, mode) {
  const turns = angle / 360;
  const step = Math.floor(turns * lines * 4);
  const channel = [[0, 0], [1, 0], [1, 1], [0, 1]][wrap(step, 4)];
  const index = Math.floor(wrap(turns, 1) * lines);
  return {
    value: mode === 'absolute' ? index * 360 / lines : step * 360 / (4 * lines),
    raw: mode === 'absolute' ? [index, '', 'Positiecode'] : [step, '', 'Nettoflanken ×4'],
    gray: (index ^ (index >> 1)).toString(2).padStart(Math.ceil(Math.log2(lines)), '0'),
    channel, pulses: Math.abs(rpm) / 60 * lines, rpm, index: wrap(step, lines * 4) === 0 ? 1 : 0
  };
}

export function magneticAngle(angle, rpm, gap, sectors) {
  const magnitude = 50 / (1 + (gap / 2) ** 3);
  const a = angle * tau / 360;
  const bx = magnitude * Math.cos(a), by = magnitude * Math.sin(a);
  const phase = wrap(Math.atan2(by,bx) * 360 / tau,360);
  return {value:magnitude >= 5 ? Math.floor((phase+1e-10)*sectors/360)%sectors*360/sectors : null,
    bx,by,rpm,raw:[magnitude,'mT','Veldsterkte op chip'],extra:[360/sectors,'°','Sectorresolutie']};
}

export function vibration(p, k) {
  const f = Math.abs(p.rpm) / 60;
  const ratio = f / k.natural;
  const gain = 1 / Math.hypot(1 - ratio ** 2, 2 * k.damping * ratio);
  const peak = k.unbalance * ratio ** 2 * gain;
  return { f, peak, harmonic: peak * k.harmonic / 100 };
}

export function spectrum(samples, fs) {
  return Array.from({ length: Math.floor(samples.length / 2) + 1 }, (_, bin) => {
    let re = 0, im = 0;
    for (let i = 0; i < samples.length; i++) {
      const arg = tau * bin * i / samples.length;
      re += samples[i] * Math.cos(arg);
      im -= samples[i] * Math.sin(arg);
    }
    const scale = bin === 0 || bin * 2 === samples.length ? 1 : 2;
    return [bin * fs / samples.length, scale * Math.hypot(re, im) / samples.length];
  });
}

export function uartLevels(data) {
  return telegram('UART',data).frames.map(frame => frame.lines[0]);
}

const uartDefault = uartLevels(0x53);
export function wave(shape, cycles, levels = uartDefault) {
  const x = wrap(cycles, 1);
  if (shape === 'uart') return levels[Math.floor(x * levels.length)];
  if (shape === 'block') return x < 0.5 ? 1 : -1;
  if (shape === 'triangle') return 1 - 4 * Math.abs(wrap(x + 0.25, 1) - 0.5);
  if (shape === 'saw') return 2 * x - 1;
  return Math.sin(tau * x);
}

export function trigger(k, measuredAmplitude = k.amplitude) {
  const amplitude = k.triggerChannel === 'b' ? k.amplitude * 0.7 : measuredAmplitude;
  if (amplitude <= 0) return null;
  const phase = k.triggerChannel === 'b' ? k.phase / 360 : 0;
  const v = k.triggerLevel / amplitude;
  if (k.shape === 'uart') {
    if (v<=0 || v>=1) return null;
    const levels = uartLevels(k.uartByte ?? 0x53);
    const i = levels.findIndex((bit,j) => bit===+!k.falling && levels[(j-1+levels.length)%levels.length]!==bit);
    return i < 0 ? null : wrap(i/levels.length-phase,1);
  }
  if (Math.abs(v) >= 1) return null;
  let crossing;
  if (k.shape === 'block') crossing = k.falling ? 0.5 : 0;
  else if (k.shape === 'saw') crossing = k.falling ? 0 : (v + 1) / 2;
  else if (k.shape === 'triangle') crossing = k.falling ? 0.5 - v / 4 : v / 4;
  else crossing = k.falling ? 0.5 - Math.asin(v) / tau : Math.asin(v) / tau;
  return wrap(crossing - phase, 1);
}

const ladder = { sporten: [{ pad: c('I0.0'), uit: 'Q0.0' }] };
export function transmitter(sensor, value, k) {
  const span = k.high - k.low;
  const fraction = span > 0 ? clamp((value - k.low) / span, 0, 1) : null;
  if (fraction === null) return { value: null };
  if (sensor === 'digital') {
    const mem = scan(ladder, {}, { 'I0.0': fraction >= k.threshold / 100 }, 0.02);
    return { value: Number(mem['I0.0']), fraction, raw: [Number(mem['I0.0']), '', 'PLC-uitgang Q0.0'] };
  }
  const current = sensor === 'ma' || sensor === 'convert';
  const loop = current ? 4 + 16 * fraction : 10 * fraction;
  const volts = loop * k.shunt / 1000;
  return { value: sensor === 'convert' ? volts : loop, fraction,
    raw: sensor === 'convert' ? [loop, 'mA', 'Lusstroom'] : [k.low + span * fraction, 'm', 'Teruggerekend niveau'] };
}

export function imperfections(state, ideal, range, config, dt, random = Math.random) {
  state.age += dt;
  if (ideal == null || config.fault === 'open') return null;
  if (state.previous != null && ideal !== state.previous) state.direction = Math.sign(ideal - state.previous);
  state.previous = ideal;
  state.lagged ??= ideal;
  const weight = config.lag > 0 ? response(dt, { order: '1', tau: config.lag, delay: 0 }) : 1;
  state.lagged += (ideal - state.lagged) * weight;
  // Benader witte normaalverdeelde ruis met de som van zes uniforme waarden.
  const z = (Array.from({ length: 6 }, random).reduce((a, b) => a + b, 0) - 3) * Math.SQRT2;
  const shifted = state.lagged + range / 100 * (config.offset + config.drift * state.age / 60
    - state.direction * config.hysteresis / 2 + config.noise * z);
  const rounded = config.resolution > 0 ? Math.round(shifted / config.resolution) * config.resolution : shifted;
  const output = config.fault === 'low' ? 0 : config.fault === 'stuck' ? state.last ?? rounded : rounded;
  state.last = output;
  return output;
}

export const newProbe = () => ({ age: 0, direction: 0, previous: null, lagged: null, last: null });

export function calibration(points, resolution) {
  if (!points.length) return null;
  const errors = points.map(p => p.indicated - p.reference);
  const bias = errors.reduce((a, b) => a + b, 0) / errors.length;
  const groups = Map.groupBy(points, p => p.reference);
  let squares = 0, degrees = 0, hysteresis = null;
  const mean = group => group.reduce((a, p) => a + p.indicated, 0) / group.length;
  for (const group of groups.values()) {
    const directions = Map.groupBy(group, p => p.direction ?? 0);
    for (const values of directions.values()) {
      const centre = mean(values);
      squares += values.reduce((a, p) => a + (p.indicated - centre) ** 2, 0);
      degrees += values.length - 1;
    }
    const up = directions.get(1), down = directions.get(-1);
    if (up && down) hysteresis = Math.max(hysteresis ?? 0, Math.abs(mean(up) - mean(down)));
  }
  const repeat = degrees ? Math.sqrt(squares / degrees) : null;
  return {
    bias, accuracy: Math.max(...errors.map(Math.abs)), repeat, hysteresis,
    expanded: repeat == null ? null : 2 * Math.hypot(repeat, resolution / Math.sqrt(12))
  };
}

export function analysis(sensor, k) {
  if (sensor === 'spectro') {
    const absorbance = k.concentration * k.path * 0.07 * Math.exp(-((k.wavelength - 540) ** 2) / 7200);
    return { value: absorbance, raw: [100 * 10 ** -absorbance, '%', 'Transmissie'] };
  }
  if (sensor === 'ph') return { value: k.ph, raw: [(7 - k.ph) * 0.19842 * (k.sampleTemp + 273.15), 'mV', 'Elektrodespanning'] };
  if (sensor === 'ec') {
    const actual = k.conductivity * (1 + 0.02 * (k.sampleTemp - 25));
    return { value: k.compensate ? k.conductivity : actual, raw: [actual / 1000, 'mS', 'Geleiding bij K = 1 cm⁻¹'] };
  }
  return { value: k.distance, raw: [2 * k.distance / 299792458 * 1e9, 'ns', 'Lichtlooptijd'] };
}
