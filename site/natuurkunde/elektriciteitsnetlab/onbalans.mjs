import { phaseInstant } from './model.js';

const TAU = 2 * Math.PI;

export function onbalans({ voltage, r1, r2, r3, neutral }) {
  const phase = [0, -TAU / 3, TAU / 3];
  const g = [r1, r2, r3].map(r => r > 0 ? 1 / r : 0);
  const rms = voltage / Math.sqrt(3);
  const gx = g.reduce((sum, value, n) => sum + value * Math.cos(phase[n]), 0);
  const gy = g.reduce((sum, value, n) => sum + value * Math.sin(phase[n]), 0);
  const total = g.reduce((sum, value) => sum + value, 0);
  const floating = neutral === 'los' && total === 0;
  const shift = neutral === 'los' && !floating ? [rms * gx / total, rms * gy / total] : [0, 0];
  const iN = neutral === 'vast' ? rms * Math.hypot(gx, gy) : 0;
  function sample(cycle) {
    const a = TAU * cycle;
    const wave = (x, y) => Math.SQRT2 * (x * Math.sin(a) + y * Math.cos(a));
    const star = floating ? null : wave(...shift);
    const u = floating ? [null, null, null] : phaseInstant(20 * cycle, voltage).map(v => v - star);
    const i = u.map((value, n) => value === null ? 0 : value * g[n]);
    return { u, i, star, neutral: neutral === 'vast' ? i.reduce((sum, value) => sum + value, 0) : 0 };
  }
  const phasors = phase.map((p, n) => [
    g[n] * (rms * Math.cos(p) - shift[0]),
    g[n] * (rms * Math.sin(p) - shift[1]),
  ]);
  const returnPhasor = neutral === 'vast' ? [rms * gx, rms * gy] : [0, 0];
  return { iN, shift: floating ? null : Math.hypot(...shift), sample, phasors, returnPhasor,
    currents: phasors.map(point => Math.hypot(...point)) };
}
