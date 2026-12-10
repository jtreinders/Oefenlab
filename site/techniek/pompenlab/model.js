import {G} from '../hydraulieklab/kern.js';
import {zuigerweg, slagvolume} from '../motorenlab/kern.js';

export function centrifugal(p, suctionLoss = 0) {
  const ratio = p.n / 1500;
  const diameter = (p.d ?? 180) / 180;
  const series = p.arrangement === 'Serie' ? 2 : 1;
  const parallel = p.arrangement === 'Parallel' ? 2 : 1;
  const shutoff = 26 * ratio ** 2 * diameter ** 2 * series;
  const curvature = 0.016 / (diameter ** 2 * parallel ** 2);
  const resistance = p.k + suctionLoss;
  const q = Math.sqrt(shutoff / (curvature + resistance));
  const head = resistance * q ** 2;
  const rho = p.rho ?? 998;
  const power = rho * G * head * q / 3600;
  const bep = 24 * ratio * diameter * parallel;
  const relative = bep > 0 ? q / bep : 0;
  const efficiency = Math.max(0, 0.79 * (1 - (relative - 1) ** 2));
  return {q, head, dp: rho * G * head / 1000, power, efficiency,
    shaft: efficiency ? power / efficiency : 0,
    shutoff, curvature, resistance, free: Math.sqrt(shutoff / curvature)};
}

export function gear(p) {
  const theoretical = p.n * p.v / 1000;
  const slip = Math.min(theoretical, p.leak * p.back);
  const q = theoretical - slip;
  return {q, theoretical, slip, power: p.back * 1e5 * q / 60000,
    efficiency: theoretical ? q / theoretical : 0};
}

export function reciprocating(p, phase, diaphragm = false) {
  const volume = slagvolume(p.d, p.s) * (diaphragm ? 0.5 : 1);
  const theta = 360 * (phase % 1);
  const travel = zuigerweg(theta, p.s, 2 * p.s);
  const rad = theta * Math.PI / 180;
  const rate = Math.sin(rad) * (1 + Math.cos(rad) / Math.sqrt(16 - Math.sin(rad) ** 2));
  const q = volume * p.n / 1000;
  const instant = Math.max(0, -Math.PI * q * rate);
  return {volume, travel, q, instant, intake: p.n > 0 && rate > 1e-8,
    delivery: p.n > 0 && rate < -1e-8, power: p.back * 1e5 * q / 60000};
}

export function vaporPressure(t) {
  // Antoine-coëfficiënten voor vloeibaar water, 1–100 °C (mmHg → kPa).
  return 0.133322 * 10 ** (8.07131 - 1730.63 / (233.426 + t));
}

export function cavitation(p) {
  const base = centrifugal({n: p.n, k: 0.034}, p.k);
  const vapor = vaporPressure(p.temp);
  // p.suction is de totale absolute druk vóór de zuigleiding, op pomphoogte.
  const available = (p.suction - vapor) * 1000 / (998 * G) - p.k * base.q ** 2;
  const required = 2.8 * (p.n / 1500) ** 2 * (base.q / Math.max(1, 24 * p.n / 1500)) ** 2;
  const eye = Math.max(0, vapor + (available - required) * 998 * G / 1000);
  const severity = p.n > 0 ? Math.min(1, Math.max(0, (vapor - eye) / 22)) : 0;
  // Illustratieve degradatie van de opvoerhoogtecurve. Herbereken het werkpunt.
  const factor = 1 - 0.5 * severity;
  const bulkBoiling = p.suction <= vapor;
  const q = bulkBoiling ? 0 : Math.sqrt(base.shutoff * factor / (base.curvature + base.resistance));
  return {q, head: base.resistance * q ** 2, vapor, available, required, eye, severity, bulkBoiling};
}
