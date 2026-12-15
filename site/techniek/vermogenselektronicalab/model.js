import { DC, nSync } from '../elektromotorlab/model.js';

const TAU = 2 * Math.PI;
const diode = 0.7;
const sourceR = 1;
const windingK = DC.K;
const inertia = 0.00006;
const friction = 0.000015;
const series = (length, sample) => Array.from({length}, (_, index) => sample(index));
const mean = (frames, key) => frames.reduce((sum, f) => sum + f[key], 0) / frames.length;
const span = (frames, key) => Math.max(...frames.map(f => f[key])) - Math.min(...frames.map(f => f[key]));
const result = (frames, metrics, windows = {}) => ({frames, metrics, windows});

export function halfWave({voltage, frequency, resistance, direction}) {
  const count = 600;
  const frames = series(count, k => {
    const t = k / (count * frequency);
    const input = voltage * Math.sin(TAU * frequency * t);
    const output = direction * Math.max(0, direction * input - diode);
    return {t, input, output, current: output / resistance, junction: direction * (input - output),
      phase: output ? 'conduct' : direction * input < 0 ? 'reverse' : 'threshold'};
  });
  return result(frames, [mean(frames, 'output'), direction * (voltage - diode), mean(frames, 'current') * 1000]);
}

// Forward-only, fixed-drop bridge with a series source resistance.
function bridgeCurrent(input, dc) {
  return Math.max(0, (Math.abs(input) - 2 * diode - dc) / sourceR);
}

export function rectifier({voltage, frequency, resistance, capacitance}) {
  const count = 720;
  const dt = 1 / (frequency * count);
  const c = capacitance * 1e-6;
  let output = 0;
  function sample(k) {
    const t = k * dt;
    const input = voltage * Math.sin(TAU * frequency * t);
    if (!c) output = Math.max(0, Math.abs(input) - 2 * diode) * resistance / (sourceR + resistance);
    const charging = bridgeCurrent(input, output);
    const load = output / resistance;
    const capacitor = c ? charging - load : 0;
    const phase = charging > 1e-8 ? input > 0 ? 'positive' : 'negative' : c ? 'discharge' : 'blocked';
    const frame = {t, input, output, charging, load, capacitor, phase};
    if (c) output = Math.max(0, output + dt * capacitor / c);
    return frame;
  }
  for (let k = -12 * count; k < 0; k++) sample(k);
  const frames = series(count * 2, sample);
  return result(frames, [mean(frames, 'output'), span(frames, 'output'), Math.max(...frames.map(f => f.charging)), 2 * frequency]);
}

export function transistor({voltage, drive, resistance, device}) {
  const count = 600;
  const frames = series(count, k => {
    const x = k / count;
    const gate = drive * Math.max(0, Math.min(1, (x - 0.1) / 0.09, (0.75 - x) / 0.09));
    const bjt = device === 'npn';
    const base = bjt ? Math.max(0, (gate - 0.7) / 1000) : 0;
    const ohms = 0.27 / Math.max(1e-9, gate - 2.5);
    const current = bjt ? Math.min(80 * base, (voltage - 0.2) / resistance)
      : gate <= 2.5 ? 0 : voltage / (resistance + ohms);
    const drop = voltage - current * resistance;
    const phase = !current ? 'blocked' : bjt ? drop > 0.20001 ? 'limited' : 'saturated'
      : gate < 4.5 ? 'channel' : 'enhanced';
    return {t: x * 0.01, gate, base, current, drop, loss: drop * current, phase};
  });
  const plateau = frames[count / 2];
  return result(frames, [plateau.current, plateau.drop, plateau.loss, plateau.base * 1000]);
}

const motorVoltage = (current, speed, voltage, inductance, dt) => {
  const equilibrium = (voltage - windingK * speed) / DC.R;
  return equilibrium + (current - equilibrium) * Math.exp(-DC.R * dt / inductance);
};

export function pwm({voltage, frequency, duty, inductance, load}) {
  const d = duty / 100;
  const period = 1 / frequency;
  const l = inductance * 1e-3;
  function cycle(speed, collect = false) {
    const ea = Math.exp(-DC.R * period * d / l);
    const eb = Math.exp(-DC.R * period * (1 - d) / l);
    const on = (voltage - windingK * speed) / DC.R;
    const off = -windingK * speed / DC.R;
    const bottom = Math.max(0, (off * (1 - eb) + on * (1 - ea) * eb) / (1 - ea * eb));
    const top = motorVoltage(bottom, speed, voltage, l, period * d);
    const count = collect ? 480 : 160;
    const frames = series(count, k => {
      const t = period * k / count;
      const active = t < d * period;
      const current = Math.max(0, active ? motorVoltage(bottom, speed, voltage, l, t)
        : motorVoltage(top, speed, 0, l, t - d * period));
      const phase = active ? 'on' : current > 1e-8 ? 'flyback' : 'idle';
      const terminal = active ? voltage : phase === 'flyback' ? 0 : windingK * speed;
      return {t, current, terminal, pulse: active ? voltage : 0, phase, speed};
    });
    return collect ? frames : mean(frames, 'current');
  }
  let low = 0;
  let high = voltage / windingK;
  for (let step = 0; step < 26; step++) {
    const speed = (low + high) / 2;
    if (windingK * cycle(speed) > load * 1e-3 + friction * speed) low = speed;
    else high = speed;
  }
  const speed = (low + high) / 2;
  const frames = cycle(speed, true);
  return result(frames, [voltage * d, mean(frames, 'current'), span(frames, 'current'), speed * 60 / TAU]);
}

export function hBridge({voltage, command, initial, load}) {
  const duration = 0.65;
  const count = 13000;
  const dt = duration / count;
  const commandAt = 0.05;
  const l = 0.008;
  const start = initial === 'reverse' ? -1 : 1;
  const drag = speed => friction * speed + load * 1e-3 * Math.tanh(speed / 5);
  // Start close to the driven operating point before issuing the command.
  let speed = start * Math.max(0, (windingK * voltage / DC.R - load * 1e-3) /
    (friction + windingK ** 2 / DC.R));
  let current = (start * voltage - windingK * speed) / DC.R;
  let angle = 0;
  const frames = [];
  for (let k = 0; k < count; k++) {
    const t = k * dt;
    const mode = t < commandAt ? initial : command;
    const phase = mode === 'coast' ? Math.abs(current) > 1e-8 ? 'return' : 'coast' : mode;
    const terminal = {forward: voltage, reverse: -voltage, brake: 0,
      return: -Math.sign(current) * voltage, coast: windingK * speed}[phase];
    if (k % 8 === 0) frames.push({t, current, terminal, speed: speed * 60 / TAU, angle, phase});
    const next = motorVoltage(current, speed, terminal, l, dt);
    current = phase === 'return' && Math.sign(next) !== Math.sign(current) ? 0 : phase === 'coast' ? 0 : next;
    speed += (windingK * current - drag(speed)) / inertia * dt;
    angle += speed * dt;
  }
  return result(frames, [frames[0].speed, frames.at(-1).speed,
    Math.max(...frames.map(f => Math.abs(f.current))), commandAt * 1000], {Schakelovergang: [0.048, 0.065]});
}

export function converter({voltage, frequency, duty, inductance, capacitance, resistance, topology}) {
  const d = duty / 100;
  const boost = topology === 'boost';
  const l = inductance * 1e-3;
  const c = capacitance * 1e-6;
  const count = 480;
  const dt = 1 / (frequency * count);
  const frames = [];
  const settle = Math.max(0.06, 16 * resistance * c, 32 * l / resistance);
  const warmup = Math.ceil(settle * frequency);
  const edge = Math.round(d * count);
  let current = 0;
  let output = boost ? voltage : 0;
  for (let cycle = -warmup; cycle < 2; cycle++) {
    for (let k = 0; k < count; k++) {
      const on = k < edge;
      const diodeOn = !on && current > 1e-10;
      const winding = on ? voltage - (boost ? 0 : output) : diodeOn ? (boost ? voltage : 0) - output : 0;
      const capacitor = (boost && !diodeOn ? 0 : current) - output / resistance;
      const phase = on ? 'store' : diodeOn ? 'transfer' : 'idle';
      if (cycle >= 0) frames.push({t: (cycle * count + k) * dt, current, output,
        winding, capacitor, phase, energy: 500 * l * current ** 2, electric: 500 * c * output ** 2});
      current = Math.max(0, current + dt * winding / l);
      output = Math.max(0, output + dt * capacitor / c);
    }
  }
  return result(frames, [mean(frames, 'output'), span(frames, 'output') * 1000, span(frames, 'current'),
    boost ? voltage / (1 - d) : voltage * d, 100 * frames.filter(f => f.phase === 'idle').length / frames.length]);
}

export function inverter({voltage, frequency, carrier, modulation, capacitance, resistance, sequence, poles}) {
  const cap = capacitance * 1e-6;
  const omega = TAU * frequency;
  const count = 80;
  const dt = 1 / (carrier * count);
  const inductance = 0.022;
  const m = modulation / 100;
  const order = sequence === 'reverse' ? -1 : 1;
  const phases = [0, -order * TAU / 3, order * TAU / 3];
  const frames = [];
  const recorded = Math.max(2 / frequency, 0.04);
  const settle = 0.4;
  let currents = [0, 0, 0];
  let bus = 0;
  for (let k = -Math.ceil(settle / dt); k < Math.ceil(recorded / dt); k++) {
    const t = k * dt;
    const input = voltage * Math.sin(TAU * 50 * t);
    const rectified = bridgeCurrent(input, bus);
    const saw = ((k % count) + count) % count / count;
    const triangle = 4 * Math.abs(saw - 0.5) - 1;
    const references = phases.map(offset => m * Math.sin(omega * t + offset));
    const upper = references.map(value => value >= triangle ? 1 : 0);
    const neutral = (upper[0] + upper[1] + upper[2]) / 3;
    const line = (upper[0] - upper[1]) * bus;
    const busCurrent = upper.reduce((sum, bit, index) => sum + bit * currents[index], 0);
    if (k >= 0 && k % 2 === 0) {
      frames.push({t, input, rectified, bus, line, busCurrent, triangle, ref: references[0],
        a: currents[0], b: currents[1], c: currents[2], voltagePhase: (upper[0] - neutral) * bus,
        upper, angle: order * omega * t, front: rectified <= 1e-8 ? 'discharge' : input > 0 ? 'positive' : 'negative',
        phase: upper.join('')});
    }
    bus = Math.max(0, bus + dt * (rectified - busCurrent) / cap);
    currents = currents.map((i, index) => i + dt * ((upper[index] - neutral) * bus - resistance * i) / inductance);
  }
  const last = frames.at(-1).t;
  const cycle = frames.filter(f => f.t > last - 1 / frequency);
  const recentBus = frames.filter(f => f.t > last - 0.02);
  const sin = cycles => cycles.reduce((sum, f) => sum + f.line * Math.sin(omega * f.t), 0);
  const cos = cycles => cycles.reduce((sum, f) => sum + f.line * Math.cos(omega * f.t), 0);
  const fundamental = Math.SQRT2 * Math.hypot(sin(cycle), cos(cycle)) / cycle.length;
  return result(frames, [mean(recentBus, 'bus'), span(recentBus, 'bus'), fundamental, order * nSync(frequency, poles)],
    {Netperiode: [last - 0.02, last], 'Motorperiode': [last - 1 / frequency, last],
      'Drie PWM-perioden': [last - 3 / carrier, last]});
}
