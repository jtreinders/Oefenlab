import { primaireStroom, secundaireSpanning } from '../magnetismelab/kern.js';

export const ROOT3 = Math.sqrt(3);
export const STEP_HOURS = 0.25;
export const DAY_STEPS = 24 / STEP_HOURS;
const clamp = (x, min, max) => Math.min(Math.max(x, min), max);

export function transformer({ primary, secondary, voltage, load, losses }) {
  const ratio = secondary / primary;
  const r1 = losses ? 0.8 : 0;
  const r2 = losses ? 0.4 : 0;
  const coreLoss = losses ? 2 * (voltage / 230) ** 2 : 0;
  const i2 = load > 0 ? secundaireSpanning(voltage, primary, secondary) / (load + r2 + r1 * ratio ** 2) : 0;
  const windingCurrent = primaireStroom(i2, primary, secondary);
  const inducedPrimary = voltage - r1 * windingCurrent;
  const u2 = secundaireSpanning(inducedPrimary, primary, secondary) - r2 * i2;
  const copperLoss = r1 * windingCurrent ** 2 + r2 * i2 ** 2;
  const output = u2 * i2;
  const input = output + copperLoss + coreLoss;
  return {
    ratio, u2, i2, i1: input / voltage, copperLoss, coreLoss, output, input,
    efficiency: input > 0 ? output / input : null,
    flux: inducedPrimary / (2 * Math.PI * 50 * primary / Math.SQRT2),
  };
}

export function transport({ voltage, power, distance, factor }) {
  // Receiving-end line voltage in kV, demanded real power in MW.
  const current = power * 1000 / (ROOT3 * voltage * factor);
  const resistance = 0.08 * distance;
  const loss = 3 * current ** 2 * resistance / 1e6;
  const reactive = power * Math.tan(Math.acos(factor));
  return {
    current, resistance, loss, supply: power + loss,
    sendingVoltage: 1000 * Math.hypot(power + loss, reactive) / (ROOT3 * current),
  };
}

export function threePhase({ voltage, connection, resistance }) {
  const windingVoltage = connection === 'ster' ? voltage / ROOT3 : voltage;
  const windingCurrent = windingVoltage / resistance;
  const lineCurrent = connection === 'ster' ? windingCurrent : ROOT3 * windingCurrent;
  return { windingVoltage, windingCurrent, lineCurrent, power: 3 * windingVoltage * windingCurrent };
}

export function phaseInstant(ms, lineVoltage) {
  const peak = lineVoltage * Math.SQRT2 / ROOT3;
  const angle = 2 * Math.PI * ms / 20;
  return [0, 1, 2].map(phase => peak * Math.sin(angle - phase * 2 * Math.PI / 3));
}

export function charging({ phases, amps, cars, limit, energy, efficiency }) {
  const requested = phases * 230 * amps / 1000;
  // Same phase for all single-phase cars. The limit is per line.
  const sharedAmps = Math.min(amps, limit / cars);
  const perCar = phases * 230 * sharedAmps / 1000;
  return {
    requested, perCar, total: cars * perCar, hours: energy / (perCar * efficiency),
    lineCurrent: cars * sharedAmps, loss: cars * perCar * (1 - efficiency),
  };
}

function storageStep(wanted, stored, capacity, rate, efficiency) {
  // Positive power is delivered to the grid. Efficiency applies each way.
  const power = clamp(wanted, -Math.min(rate, (capacity - stored) / (STEP_HOURS * efficiency)),
    Math.min(rate, stored * efficiency / STEP_HOURS));
  const change = power >= 0 ? -power / efficiency : -power * efficiency;
  return {
    power, stored: clamp(stored + change * STEP_HOURS, 0, capacity),
    loss: -power - change,
  };
}

const peak = (hour, center, width) => Math.exp(-((hour - center) ** 2) / width ** 2);
const daylight = hour => Math.max(0, Math.sin(Math.PI * (hour - 6) / 12)) * Number(hour <= 18);

export function balancingDay({ base, variable, demand, capacity, exchange, response, weather }) {
  let stored = capacity / 2;
  return Array.from({ length: DAY_STEPS }, (_, step) => {
    const hour = step * STEP_HOURS;
    const weatherFactor = weather === 'wisselend' ? 0.72 + 0.28 * Math.cos(hour * 2.2) : 1;
    const production = base + variable * daylight(hour) * weatherFactor;
    const load = demand * (0.62 + 0.18 * peak(hour, 8, 2) + 0.38 * peak(hour, 19, 3));
    const gap = load - production;
    const storage = storageStep(response * gap, stored, capacity, 25, 0.95);
    stored = storage.stored;
    const transfer = clamp(gap - storage.power, -exchange, exchange);
    return { production, load, gap, storage, transfer, residual: gap - storage.power - transfer };
  });
}

export function congestionDay({ homes, solar, pumps, cars, limit, smart, capacity }) {
  // The selected local day starts 12:00. All EVs arrive at 17:00 and leave at 07:00.
  const powerLimit = ROOT3 * 400 * limit / 1000;
  let stored = 0;
  let remaining = cars * 24;
  const samples = Array.from({ length: DAY_STEPS }, (_, step) => {
    const elapsed = step * STEP_HOURS;
    const hour = (elapsed + 12) % 24;
    const housePower = homes * (0.4 + 0.45 * peak(hour, 19, 2.5) + 0.2 * peak(hour, 7, 2));
    const heat = pumps * (0.65 + 0.65 * peak(hour, 7, 3) + 0.75 * peak(hour, 19, 3));
    const sun = solar * 3 * daylight(hour);
    const base = housePower + heat - sun;
    const available = elapsed >= 5 && elapsed < 19;
    const fullCharge = available ? Math.min(cars * 11, remaining / STEP_HOURS) : 0;
    const carPower = smart ? Math.min(fullCharge, Math.max(0, powerLimit - base)) : fullCharge;
    remaining = Math.max(0, remaining - carPower * STEP_HOURS);
    const raw = base + carPower;
    // Fill with PV surplus. Discharge only when the import limit is exceeded.
    const wanted = raw < 0 ? raw : Math.max(0, raw - powerLimit);
    const storage = storageStep(wanted, stored, capacity, 40, 0.95);
    stored = storage.stored;
    const grid = raw - storage.power;
    return { housePower, heat, sun, carPower, raw, grid, storage, current: 1000 * Math.abs(grid) / (ROOT3 * 400) };
  });
  return { samples, remaining, powerLimit, peak: Math.max(...samples.map(s => Math.abs(s.grid))),
    overloadHours: STEP_HOURS * samples.filter(s => s.current - limit > 1e-8).length };
}
