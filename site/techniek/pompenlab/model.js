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
  const availableAt = q => (p.suction - vapor) * 1000 / (998 * G) - p.k * q ** 2;
  const requiredAt = q => 2.8 * (p.n / 1500) ** 2 * (q / Math.max(1, 24 * p.n / 1500)) ** 2;
  const eyeAt = q => Math.max(0, vapor + (availableAt(q) - requiredAt(q)) * 998 * G / 1000);
  const severityAt = q => p.n > 0 ? Math.min(1, Math.max(0, (vapor - eyeAt(q)) / 22)) : 0;
  // Los het werkpunt en de NPSH-marge met hetzelfde debiet op. De geschatte
  // pomphoogte daalt bij meer cavitatie; de gevraagde hoogte stijgt met Q².
  const bulkBoiling = p.suction <= vapor;
  let low = 0;
  let high = bulkBoiling ? 0 : base.q;
  for (let i = 0; i < 36 && high > 0; i++) {
    const mid = (low + high) / 2;
    const availableHead = base.shutoff * (1 - 0.5 * severityAt(mid));
    const requestedHead = (base.curvature + base.resistance) * mid ** 2;
    if (availableHead >= requestedHead) low = mid;
    else high = mid;
  }
  const q = (low + high) / 2;
  return {q, head: base.resistance * q ** 2, vapor, available: availableAt(q), required: requiredAt(q),
    eye: eyeAt(q), severity: severityAt(q), bulkBoiling};
}
