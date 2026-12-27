import { DC, dsKoppel, nSync } from '../elektromotorlab/model.js';

const TAU = 2 * Math.PI;
const diode = 0.7;
const sourceR = 1;
const windingK = DC.K;
export const OUTPUT_FILTER = {resistance:1200, capacitance:1e-6};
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

export function rectifier({voltage, frequency, resistance, capacitance, topology = 'bridge'}) {
  const count = 720;
  const dt = 1 / (frequency * count);
  const c = capacitance * 1e-6;
  const three = topology === 'three';
  const center = topology === 'center';
  let output = 0;
  function sample(k) {
    const t = k * dt;
    const theta = TAU * frequency * t;
    const input = voltage * Math.sin(theta);
    const lines = [input, voltage * Math.sin(theta - TAU / 3), voltage * Math.sin(theta + TAU / 3)];
    const high = three ? lines.indexOf(Math.max(...lines)) : input >= 0 ? 0 : 1;
    const low = three ? lines.indexOf(Math.min(...lines)) : 1 - high;
    const source = Math.max(0, (three ? lines[high] - lines[low] : Math.abs(input)) - (center ? diode : 2 * diode));
    if (!c) output = source * resistance / (sourceR + resistance);
    const charging = Math.max(0, (source - output) / sourceR);
    const load = output / resistance;
    const capacitor = c ? charging - load : 0;
    const phase = charging > 1e-8 ? three ? 'pair' + high + low : input > 0 ? 'positive' : 'negative'
      : c ? 'discharge' : 'blocked';
    const frame = {t, input, output, charging, load, capacitor, phase, lines, high, low};
    if (c) output = Math.max(0, output + dt * capacitor / c);
    return frame;
  }
  for (let k = -12 * count; k < 0; k++) sample(k);
  const frames = series(count * 2, sample);
  return result(frames, [mean(frames, 'output'), span(frames, 'output'), Math.max(...frames.map(f => f.charging)),
    (three ? 6 : 2) * frequency]);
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

export function converter({voltage, frequency, duty, inductance, capacitance, resistance, topology, losses = 'ideal'}) {
  const d = duty / 100;
  const buck = topology === 'buck';
  const boost = topology === 'boost';
  const negative = topology === 'inverting';
  const combine = !buck && !boost;
  const polarity = negative ? -1 : 1;
  const l = inductance * 1e-3;
  const c = capacitance * 1e-6;
  const count = 480;
  const dt = 1 / (frequency * count);
  const frames = [];
  const settle = Math.max(0.06, 16 * resistance * c, 32 * l / resistance);
  const warmup = Math.ceil(settle * frequency);
  const edge = Math.round(d * count);
  const pathR = losses === 'ideal' ? 0 : 0.18;
  const diodeDrop = losses === 'ideal' || topology === 'noninverting' ? 0 : 0.45;
  let current = 0;
  let output = boost ? voltage : 0;
  for (let cycle = -warmup; cycle < 2; cycle++) {
    for (let k = 0; k < count; k++) {
      const on = k < edge;
      const transfer = !on && current > 1e-10;
      const supplies = on || (boost && transfer);
      const feedsLoad = buck ? on || transfer : transfer;
      const pathDrop = transfer ? diodeDrop : 0;
      const phase = on ? 'store' : transfer ? 'transfer' : 'idle';
      const sourceVoltage = supplies ? voltage : 0;
      const coupled = feedsLoad ? 1 : 0;
      // Implicit midpoint for the coupled L/C step. The same midpoint
      // current and voltage are used in both energy equations.
      function midpoint(duration) {
        const a = duration / (2 * l);
        const b = duration / (2 * c);
        const denominator = 1 + b / resistance;
        const middleI = (current + a * (sourceVoltage - pathDrop - coupled * output / denominator)) /
          (1 + a * pathR + a * b * coupled / denominator);
        return [middleI, (output + b * coupled * middleI) / denominator];
      }
      let duration = dt;
      let [middleI, middleV] = phase === 'idle' ? [0, output / (1 + dt / (2 * c * resistance))] : midpoint(dt);
      if (transfer && 2 * middleI < current) {
        let low = 0;
        let high = dt;
        for (let split = 0; split < 18; split++) {
          const tentative = (low + high) / 2;
          if (2 * midpoint(tentative)[0] > current) low = tentative;
          else high = tentative;
        }
        duration = (low + high) / 2;
        [middleI,middleV] = midpoint(duration);
      }
      const next = 2 * middleV - output;
      const endVoltage = next * Math.exp(-(dt - duration) / (resistance * c));
      const activeFraction = duration / dt;
      if (cycle >= 0) frames.push({t: (cycle * count + k) * dt, current, output: polarity * output,
        winding: phase === 'idle' ? 0 : sourceVoltage - coupled * output - current * pathR - pathDrop,
        capacitor: coupled * current - output / resistance, phase,
        energy: 500 * l * current ** 2, electric: 500 * c * output ** 2,
        inputPower: supplies ? voltage * middleI * activeFraction : 0,
        outputPower: middleV ** 2 / resistance * activeFraction + c * (next ** 2 - endVoltage ** 2) / (2 * dt),
        loss: middleI * (pathR * middleI + pathDrop) * activeFraction});
      current = duration < dt ? 0 : Math.max(0, 2 * middleI - current);
      output = endVoltage;
    }
  }
  const inputPower = mean(frames, 'inputPower');
  const outputPower = mean(frames, 'outputPower');
  const loss = mean(frames, 'loss');
  return result(frames, [mean(frames, 'output'), span(frames, 'output') * 1000, span(frames, 'current'),
    polarity * voltage * (buck ? d : combine ? d / (1 - d) : 1 / (1 - d)),
    100 * frames.filter(f => f.phase === 'idle').length / frames.length,
    inputPower, outputPower, loss, outputPower ? 100 * outputPower / (outputPower + loss) : 0]);
}

export function inverter({voltage, frequency, carrier, modulation, capacitance, resistance, sequence, poles, waveform = 'pwm', machine = 'rl', shaftLoad = 5}) {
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
  let rotorSpeed = 0;
  let rotorAngle = 0;
  let field = 0;
  let filtered = 0;
  const sync = omega / poles;
  const motor = machine === 'motor';
  const {resistance:filterResistance, capacitance:filterCapacitance} = OUTPUT_FILTER;
  const filterAlpha = -Math.expm1(-dt / (filterResistance * filterCapacitance));
  for (let k = -Math.ceil(settle / dt); k < Math.ceil(recorded / dt); k++) {
    const t = k * dt;
    const input = voltage * Math.sin(TAU * 50 * t);
    const rectified = bridgeCurrent(input, bus);
    const saw = ((k % count) + count) % count / count;
    const triangle = 4 * Math.abs(saw - 0.5) - 1;
    const references = phases.map(offset => m * Math.sin(omega * t + offset));
    const upper = references.map(value => value >= (waveform === 'block' ? 0 : triangle) ? 1 : 0);
    const neutral = (upper[0] + upper[1] + upper[2]) / 3;
    const line = (upper[0] - upper[1]) * bus;
    const slip = 1 - rotorSpeed / sync;
    const active = neutral > 0 && neutral < 1 && bus > 3;
    const torque = motor && active ? 0.04 * dsKoppel(slip, 3, field) : 0;
    const airGap = torque * sync;
    const shaftPower = torque * rotorSpeed;
    // The simplified torque branch draws real power during active vectors.
    // Its balanced current vector accounts for this power at the DC bus.
    const voltageVector = upper.map(bit => (bit - neutral) * bus);
    const vectorSquared = voltageVector.reduce((sum, v) => sum + v ** 2, 0);
    const motorCurrent = vectorSquared > 4 ? voltageVector.map(v => airGap * v / vectorSquared) : [0, 0, 0];
    const actual = currents.map((i, index) => i + motorCurrent[index]);
    const busCurrent = upper.reduce((sum, bit, index) => sum + bit * actual[index], 0);
    const filterCurrent = (line - filtered) / filterResistance;
    if (k >= 0 && k % 2 === 0) {
      frames.push({t, input, rectified, bus, line, busCurrent, triangle, ref: references[0],
        a: actual[0], b: actual[1], c: actual[2], filtered, filterCurrent, voltagePhase: (upper[0] - neutral) * bus,
        upper, angle: order * omega * t / poles, rotorAngle: order * rotorAngle,
        speed: order * rotorSpeed * 60 / TAU, synchronous: order * nSync(frequency, poles),
        slip: motor ? slip * 100 : 0, torque: order * torque * 1000,
        shaftPower, rotorLoss: airGap - shaftPower, airGap, front: rectified <= 1e-8 ? 'discharge' : input > 0 ? 'positive' : 'negative',
        phase: upper.join('')});
    }
    filtered += filterAlpha * (line - filtered);
    bus = Math.max(0, bus + dt * (rectified - busCurrent) / cap);
    if (motor) {
      const targetField = Math.min(1.2, bus * (waveform === 'block' ? 4 / Math.PI : m) / 18 * 40 / frequency);
      field += -Math.expm1(-dt / 0.08) * (targetField - field);
      rotorSpeed = Math.max(0, rotorSpeed + dt * (torque - shaftLoad * 0.001 - 0.000025 * rotorSpeed) / 0.00004);
      rotorAngle += rotorSpeed * dt;
    }
    currents = currents.map((i, index) => i + dt * ((upper[index] - neutral) * bus - resistance * i) / inductance);
  }
  const last = frames.at(-1).t;
  const cycle = frames.filter(f => f.t > last - 1 / frequency);
  const recentBus = frames.filter(f => f.t > last - 0.02);
  const sin = cycles => cycles.reduce((sum, f) => sum + f.line * Math.sin(omega * f.t), 0);
  const cos = cycles => cycles.reduce((sum, f) => sum + f.line * Math.cos(omega * f.t), 0);
  const fundamental = Math.SQRT2 * Math.hypot(sin(cycle), cos(cycle)) / cycle.length;
  return result(frames, [mean(recentBus, 'bus'), span(recentBus, 'bus'), fundamental, order * nSync(frequency, poles),
    mean(cycle, 'speed'), mean(cycle, 'slip'), mean(cycle, 'torque'), mean(cycle, 'rotorLoss')],
    {Netperiode: [last - 0.02, last], 'Motorperiode': [last - 1 / frequency, last],
      'Drie PWM-perioden': [last - 3 / carrier, last]});
}
