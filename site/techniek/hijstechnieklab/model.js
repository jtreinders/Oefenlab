// Overbrengingsformules (dezelfde als in Overbrengingen), hier lokaal zodat dit lab niet van een andere labmap afhangt.
const toerental = (n1, i) => n1 / i;                        // n₂ = n₁ / i
const koppel = (M1, i, eta = 1) => M1 * i * eta;            // M₂ = M₁ · i · η
const vermogen = (n, M) => 2 * Math.PI * n / 60 * M;        // P = 2π · n/60 · M
const hoeksnelheid = n => 2 * Math.PI * n / 60;             // ω in rad/s bij n in omw/min

export const G = 9.81;
export const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const rad = degrees => degrees * Math.PI / 180;
const kN = tonnes => tonnes * G;

function supports(parts, halfSpan) {
  const weight = parts.reduce((sum, part) => sum + part.weight, 0);
  const moment = parts.reduce((sum, part) => sum + part.weight * part.x, 0);
  const center = moment / weight;
  const right = (weight + moment / halfSpan) / 2;
  const left = weight - right;
  // Positive reserves mean gravity pulls back toward the support base.
  const rightReserve = weight * halfSpan - moment;
  const leftReserve = weight * halfSpan + moment;
  return { weight, center, left, right, rightReserve, leftReserve, stable: left >= 0 && right >= 0 };
}

export function crane(kind, settings) {
  const tower = kind === 'tower';
  const reach = tower ? settings.reach : settings.length * Math.cos(rad(settings.angle));
  const halfSpan = tower ? 3 : settings.span / 2;
  const fixed = tower
    ? [{ x: 0, weight: kN(20) }, { x: 9, weight: kN(4.5) }, { x: -7, weight: kN(settings.ballast) }]
    : [{ x: -1.7, weight: kN(24) }, { x: reach / 2, weight: kN(5) }];
  const payload = { x: reach, weight: kN(settings.mass) };
  const empty = supports(fixed, halfSpan);
  const balance = supports([...fixed, payload], halfSpan);
  const loadArm = reach - halfSpan;
  const tippingMass = loadArm > 0 ? empty.rightReserve / kN(loadArm) : Infinity;
  // Fictional bending cap for the payload moment about the mast/slew axis.
  const bendingMass = (tower ? 780 : 440) / kN(reach);
  const limit = Math.max(0, Math.min(tippingMass, bendingMass));
  return {
    ...balance, fixed, payload, reach, halfSpan, tippingMass, bendingMass, limit,
    payloadMoment: payload.weight * reach, loadArm,
    tippingMoment: payload.weight * loadArm,
    emptyReserve: empty.rightReserve,
    limiting: tippingMass < bendingMass ? 'Kantelen' : 'Buiggrens',
    overloaded: !balance.stable || settings.mass > limit,
  };
}

export function hoist({ mass, parts, efficiency, height = 0 }) {
  const weight = mass * G;
  const ideal = weight / parts;
  const pull = ideal / efficiency;
  const rope = parts * height;
  const output = weight * height;
  return { weight, ideal, pull, rope, output, input: pull * rope, advantage: parts * efficiency };
}

export function winch({ mass, ratio, radius, layer, rpm, efficiency, torque, height = 0 }) {
  const effective = radius + (layer - 1) * 0.02;
  const weight = mass * G;
  const drumTorque = weight * effective;
  const motorTorque = drumTorque / koppel(1, ratio, efficiency);
  const drumOmega = hoeksnelheid(toerental(rpm, ratio));
  const speed = drumOmega * effective;
  return {
    effective, weight, drumTorque, motorTorque, drumOmega, speed,
    maxPull: koppel(torque, ratio, efficiency) / effective,
    power: vermogen(rpm, motorTorque),
    turns: height / (2 * Math.PI * effective),
    blocked: motorTorque > torque,
  };
}

export const FLOOR = 3;
export const CABIN = { rack: 600, traction: 800 };

export function lift(settings, from, to, elapsed = 0) {
  const { drive, mass, counter, speed, efficiency, regen } = settings;
  const traction = drive === 'traction';
  const moving = CABIN[drive] + mass;
  const counterMass = traction ? counter : 0;
  const deltaMass = moving - counterMass;
  const signedDistance = (to - from) * FLOOR;
  const direction = Math.sign(signedDistance);
  const distance = Math.abs(signedDistance);
  // A symmetric velocity profile with a triangular limit for short trips.
  const accel = 0.8;
  const peak = Math.min(speed, Math.sqrt(distance * accel));
  const ramp = peak / accel;
  const cruise = distance > 0 ? Math.max(0, (distance - peak * ramp) / peak) : 0;
  const duration = 2 * ramp + cruise;
  const t = clamp(elapsed, 0, duration);
  let progress;
  let velocity;
  let acceleration;
  if (t < ramp) {
    progress = accel * t ** 2 / 2;
    velocity = accel * t;
    acceleration = accel;
  } else if (t < ramp + cruise) {
    progress = peak * (t - ramp / 2);
    velocity = peak;
    acceleration = 0;
  } else {
    progress = distance - accel * (duration - t) ** 2 / 2;
    velocity = accel * (duration - t);
    acceleration = t < duration ? -accel : 0;
  }
  const totalMass = moving + counterMass;
  const potential = deltaMass * G * direction * progress;
  const kinetic = totalMass * velocity ** 2 / 2;
  const work = potential + kinetic;
  const force = deltaMass * G + direction * totalMass * acceleration;
  const mechanicalPower = force * direction * velocity;

  // Per phase force is constant. Account separately for positive and braking work,
  // even when kinetic energy changes the sign relative to gravity.
  const rampDistance = peak * ramp / 2;
  const pieces = [
    [(deltaMass * G * direction + totalMass * accel), Math.min(progress, rampDistance)],
    [deltaMass * G * direction, clamp(progress - rampDistance, 0, peak * cruise)],
    [(deltaMass * G * direction - totalMass * accel), Math.max(0, progress - distance + rampDistance)],
  ];
  let drawn = 0;
  let returned = 0;
  let heat = 0;
  for (const [phaseForce, displacement] of pieces) {
    const phaseWork = phaseForce * displacement;
    if (phaseWork >= 0) {
      drawn += phaseWork / efficiency;
      heat += phaseWork * (1 / efficiency - 1);
    } else {
      const recovered = traction && regen ? -phaseWork * efficiency : 0;
      returned += recovered;
      heat += -phaseWork - recovered;
    }
  }
  return {
    distance, duration, peak, moving, counterMass, deltaMass,
    height: from * FLOOR + direction * progress, velocity: direction * velocity,
    force, mechanicalPower, potential, kinetic, work, drawn, returned, heat,
  };
}
