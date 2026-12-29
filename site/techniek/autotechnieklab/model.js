// SI-eenheden in de rekenkern. Het tijdrooster staat los van de afspeelsnelheid.
export const sampleStep = 0.02;
const substeps = 10;
const dt = sampleStep / substeps;
const g = 9.81;
const rad = Math.PI / 180;
const wheelRadius = 0.30;
export const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const moveTo = (x, target, step) => x + clamp(target - x, -step, step);

export const surfaces = {
  droog: { name: 'Droog asfalt', peak: 0.95, locked: 0.73, peakSlip: 0.16 },
  nat: { name: 'Nat asfalt', peak: 0.58, locked: 0.36, peakSlip: 0.13 },
  grind: { name: 'Los grind', peak: 0.46, locked: 0.60, peakSlip: 0.20 },
  ijs: { name: 'Glad ijs', peak: 0.15, locked: 0.08, peakSlip: 0.10 },
};

function trace(seconds, state, step, read) {
  const frames = [read(state, 0)];
  for (let i = 1; i <= Math.round(seconds / sampleStep); i++) {
    for (let j = 0; j < substeps; j++) step(state, ((i - 1) * substeps + j) * dt);
    frames.push(read(state, i * sampleStep));
  }
  return frames;
}

export function brakeMechanism(kind, bar, diameter, friction) {
  const pistonForce = bar * 1e5 * Math.PI * (diameter / 2000) ** 2;
  if (kind === 'schijfrem') {
    // Zwevende klauw: één zuiger en een even grote reactiekracht op het buitenblok.
    const normal = 2 * pistonForce;
    return { pistonForce, normal, torque: friction * normal * 0.12 };
  }
  // Eenvoudig schoenenmodel: wrijving helpt de oplopende schoen
  // en werkt de aflopende schoen juist tegen (vooruit draaien).
  const leading = pistonForce / (1 - 0.8 * friction);
  const trailing = pistonForce / (1 + 0.8 * friction);
  return { pistonForce, leading, trailing, normal: leading + trailing,
    torque: friction * (leading + trailing) * 0.11 };
}

function pedal(t) {
  return Math.min(t / 0.5, 1) * clamp((3.75 - t) / 0.65, 0, 1);
}

export function brakeDemo(kind, { pressure, diameter, friction }) {
  const get = t => {
    const input = pedal(t);
    const bar = input * pressure;
    return { t, input, bar, ...brakeMechanism(kind, bar, diameter, friction) };
  };
  return trace(5, { angle: 0, omega: 19 }, (s, t) => {
    // Eén wiel op een testrol met kleine, constante aandrijving.
    s.omega = clamp(s.omega + (22 - get(t).torque) * dt / 7, 0, 19);
    s.angle += s.omega * dt;
  }, (s, t) => ({ ...s, ...get(t) }));
}

export function tireGrip(slip, surface) {
  const { peak, locked, peakSlip } = surface;
  if (slip <= peakSlip) return peak * clamp(slip / peakSlip, 0, 1);
  // Grind heeft extra weerstand bij blokkeren doordat materiaal zich ophoopt.
  if (surface === surfaces.grind) {
    return peak + (locked - peak) * clamp((slip - 0.72) / 0.28, 0, 1);
  }
  return peak + (locked - peak) * (slip - peakSlip) / (1 - peakSlip);
}

const slipOf = (v, omega) => v > 0 ? clamp((v - omega * wheelRadius) / v, 0, 1) : 0;

export function absRun({ speed, surface, pedal: pedalPercent }, enabled) {
  const road = surfaces[surface];
  const mass = 1300;
  const normal = mass * g / 4;
  const initialSpeed = speed / 3.6;
  const state = { v: initialSpeed, omega: initialSpeed / wheelRadius, x: 0, angle: 0,
    bar: 0, force: 0, valve: 'Opbouwen', nextCheck: 0, stopTime: null };
  return trace(42, state, (s, t) => {
    if (s.stopTime !== null) return;
    if (s.v === 0) {
      s.stopTime = t;
      return;
    }
    const slip = slipOf(s.v, s.omega);
    const demand = 110 * pedalPercent / 100;
    // In dit model krijgt de regelaar een voertuigsnelheidsschatting.
    // Een wiel draait sneller terug als de regelaar remdruk laat dalen.
    if (t + 1e-8 >= s.nextCheck) {
      s.nextCheck += 0.025;
      s.valve = !enabled || s.v < 1.4 || slip < 0.12 ? 'Opbouwen'
        : slip > 0.17 ? 'Afbouwen' : 'Vasthouden';
    }
    const target = s.valve === 'Afbouwen' ? 0 : s.valve === 'Vasthouden' ? s.bar : demand;
    s.bar = moveTo(s.bar, target, (target < s.bar ? 400 : 235) * dt);
    s.force = tireGrip(slip, road) * normal;
    const nextV = Math.max(0, s.v - 4 * s.force / mass * dt);
    s.x += (nextV + s.v) / 2 * dt;
    s.omega = clamp(s.omega + (s.force * wheelRadius - 16 * s.bar) / 2.2 * dt, 0, nextV / wheelRadius);
    s.angle += s.omega * dt;
    s.v = nextV;
    if (s.v === 0) {
      s.stopTime = t + dt;
      s.force = 0;
      s.valve = 'Stilstand';
    }
  }, (s, t) => ({ t, ...s, vraag: 110 * pedalPercent / 100, slip: slipOf(s.v, s.omega) }));
}

export function stoppingComparison(settings) {
  const withAbs = absRun(settings, true);
  const withoutAbs = absRun(settings, false);
  return withAbs.map((on, i) => ({ t: on.t, on, off: withoutAbs[i] }));
}

// Bochtmodel met voor- en achteras. Links (tegen de klok in) is positief.
export function espRun({ speed, grip, steer, balance }, enabled) {
  const L = 2.6;
  const a = 1.15;
  const b = L - a;
  const halfTrack = 0.77;
  const mass = 1300;
  const inertia = 2200;
  const initialSpeed = speed / 3.6;
  const frontMax = grip * mass * g * b / L * (balance === 'onderstuur' ? 0.58 : 1);
  const rearMax = grip * mass * g * a / L * (balance === 'overstuur' ? 0.74 : 1);
  const state = { x: 0, y: 0, refX: 0, refY: 0, heading: 0, refHeading: 0,
    v: initialSpeed, lateral: 0, yaw: 0, desired: 0, target: 0, angle: 0,
    brake: 0, wheel: '', front: 0, rear: 0, beta: 0 };
  return trace(5, state, (s, t) => {
    s.angle = steer * rad * clamp((t - 0.25) / 0.55, 0, 1) * clamp((3.8 - t) / 0.7, 0, 1);
    // Stuurwens bij vrije rol; intern begrenst ESP de doelwaarde op beschikbare grip.
    s.desired = s.v * Math.tan(s.angle) / L;
    s.target = clamp(s.desired, -grip * g / s.v, grip * g / s.v);
    s.beta = Math.atan2(s.lateral, s.v);
    const frontWanted = 59000 * (s.angle - Math.atan2(s.lateral + a * s.yaw, s.v));
    const rearWanted = -62000 * Math.atan2(s.lateral - b * s.yaw, s.v);
    const error = s.target - s.yaw;
    const yawMoment = enabled ? clamp(4800 * error + 4600 * s.beta, -2300, 2300) : 0;
    const onRear = yawMoment * (s.angle || steer) >= 0;
    const axleLimit = onRear ? rearMax : frontMax;
    s.brake = Math.min(Math.abs(yawMoment) / halfTrack, axleLimit * 0.4);
    s.wheel = s.brake < 40 ? '' : (yawMoment > 0 ? 'links' : 'rechts') + (onRear ? 'achter' : 'voor');
    if (!s.wheel) s.brake = 0;

    // Op de gekozen as deelt remkracht de bandengrip met dwarskracht.
    // Twee banden per as, waarvan slechts één actief remt.
    const remaining = axleLimit / 2 + Math.sqrt((axleLimit / 2) ** 2 - s.brake ** 2);
    const frontLimit = onRear ? frontMax : remaining;
    const rearLimit = onRear ? remaining : rearMax;
    s.front = clamp(frontWanted, -frontLimit, frontLimit);
    s.rear = clamp(rearWanted, -rearLimit, rearLimit);
    s.lateral += ((s.front + s.rear) / mass - s.v * s.yaw) * dt;
    s.yaw += (a * s.front - b * s.rear + Math.sign(yawMoment) * s.brake * halfTrack) / inertia * dt;
    s.v -= s.brake / mass * dt;
    s.heading += s.yaw * dt;
    s.x += (s.v * Math.cos(s.heading) - s.lateral * Math.sin(s.heading)) * dt;
    s.y += (s.v * Math.sin(s.heading) + s.lateral * Math.cos(s.heading)) * dt;
    s.refHeading += initialSpeed * Math.tan(s.angle) / L * dt;
    s.refX += initialSpeed * Math.cos(s.refHeading) * dt;
    s.refY += initialSpeed * Math.sin(s.refHeading) * dt;
  }, (s, t) => ({ t, ...s, actualDirection: s.heading + Math.atan2(s.lateral, s.v) }));
}

export function steeringRun({ type, speed, load, assist }) {
  return trace(5, {}, () => {}, (_, t) => {
    const position = Math.sin(t * Math.PI / 2.5);
    const demand = load * (0.32 + 0.68 / (1 + speed / 22)) * Math.abs(position);
    const gain = type === 'hydraulisch' ? 0.72 : type === 'elektrisch' ? 0.85 / (1 + speed / 80) : 0;
    const help = Math.min(demand * gain * assist / 100, type === 'hydraulisch' ? 3200 : 2800);
    const driver = demand - help;
    // Dezelfde gevraagde tandheugelslag: de bestuurder compenseert minder stuurhulp.
    return { t, position, demand, help, driver, handTorque: driver * 0.009,
      bar: type === 'hydraulisch' ? help / 0.00055 / 1e5 : 0,
      current: type === 'elektrisch' ? help / 65 : 0, type };
  });
}

export function roadHeight(t, { profile, amplitude, frequency }) {
  if (profile === 'vlak') return 0;
  const time = t - 0.45;
  if (time <= 0) return 0;
  if (profile === 'drempel') return time >= 0.55 ? 0 : amplitude * Math.sin(Math.PI * time / 0.55) ** 2;
  return amplitude * Math.min(time / 0.8, 1) * Math.sin(2 * Math.PI * frequency * time);
}

export function suspensionRun({ mass, spring, damping, profile, height, frequency }) {
  const unsprung = 42;
  const tire = 180000;
  const k = spring * 1000;
  const settings = { profile, amplitude: height / 1000, frequency };
  return trace(8, { body: 0, wheel: 0, bodyV: 0, wheelV: 0 }, (s, t) => {
    const force = k * (s.wheel - s.body) + damping * (s.wheelV - s.bodyV);
    s.bodyV += force / mass * dt;
    s.wheelV += (tire * (roadHeight(t, settings) - s.wheel) - force) / unsprung * dt;
    s.body += s.bodyV * dt;
    s.wheel += s.wheelV * dt;
  }, (s, t) => ({ t, ...s, road: roadHeight(t, settings),
    springForce: k * (s.wheel - s.body), damperForce: damping * (s.wheelV - s.bodyV),
    naturalHz: Math.sqrt(k / mass) / (2 * Math.PI) }));
}

// Voorprojectie van een dubbele draagarm in meters, x naar buiten, z omhoog.
export function linkage(travel, geometry) {
  const lowPivot = { x: 0.42, z: 0 };
  const topPivot = { x: geometry === 'kort' ? 0.57 : 0.42, z: 0.25 };
  const lowerLength = 0.34;
  const upperLength = 0.76 - topPivot.x;
  const upright = 0.25;
  const lower = { x: lowPivot.x + Math.sqrt(lowerLength ** 2 - travel ** 2), z: travel };
  const dx = lower.x - topPivot.x;
  const dz = lower.z - topPivot.z;
  const dist = Math.hypot(dx, dz);
  const along = (upperLength ** 2 + dist ** 2 - upright ** 2) / (2 * dist);
  const cross = Math.sqrt(Math.max(0, upperLength ** 2 - along ** 2));
  const upper = { x: topPivot.x + (along * dx - cross * dz) / dist,
    z: topPivot.z + (along * dz + cross * dx) / dist };
  return { lower, upper, topPivot, lowPivot,
    camber: Math.atan2(upper.x - lower.x, upper.z - lower.z) };
}

export function axleRun({ geometry, height, side, coupling }) {
  return trace(5, {}, () => {}, (_, t) => {
    const road = roadHeight(t, { profile: 'drempel', amplitude: height / 1000 });
    const leftRoad = side === 'rechts' ? 0 : road;
    const rightRoad = side === 'links' ? 0 : road;
    const body = coupling / 100 * (leftRoad + rightRoad) / 2;
    const roll = Math.atan2(coupling / 100 * (rightRoad - leftRoad), 1.52);
    const left = linkage(leftRoad - body + 0.76 * Math.tan(roll), geometry);
    const right = linkage(rightRoad - body - 0.76 * Math.tan(roll), geometry);
    return { t, left, right, leftRoad, rightRoad, body, roll,
      leftCamber: (left.camber + roll) / rad, rightCamber: (right.camber - roll) / rad };
  });
}

// Gewichtsverplaatsing, grip en stopafstand. Vooruit is positief; een bocht naar links is positief.
export const auto = { wielbasis: 2.6, voor: 1.15, spoor: 1.54 };

/** Lasten op assen en wielzijden bij een constante versnelling in de lengte (ax) en opzij (ay). */
export function wheelLoads({ mass, height }, ax, ay) {
  const h = height / 100, W = mass * g, L = auto.wielbasis;
  const front = W * (L - auto.voor) / L - mass * ax * h / L;
  const side = Math.min(mass * ay * h / auto.spoor, W / 2);
  return { front, rear: W - front, left: W / 2 - side, right: W / 2 + side };
}

/** Grootst haalbare versnelling. Remmen: alle wielen op de grens. Optrekken: alleen de voorwielen trekken.
 *  Bocht: glijden, of eerder de binnenste wielen los bij een hoog zwaartepunt. */
export function gripLimit({ manoeuvre, surface, height }) {
  const mu = surfaces[surface].peak, h = height / 100, L = auto.wielbasis;
  if (manoeuvre === 'optrekken') return mu * g * (L - auto.voor) / L / (1 + mu * h / L);
  return manoeuvre === 'bocht' ? Math.min(mu * g, g * auto.spoor / (2 * h)) : mu * g;
}

export function loadRun(settings) {
  const { manoeuvre, speed, demand, surface, reaction, mass } = settings;
  const v0 = speed / 3.6, limit = gripLimit(settings), size = Math.min(demand, limit);
  const mu = surfaces[surface].peak;
  const tipping = manoeuvre === 'bocht' && demand >= limit && limit < mu * g;
  const start = manoeuvre === 'remmen' ? reaction : 0.5;
  const reactionDistance = v0 * reaction, brakeDistance = v0 ** 2 / (2 * size);
  const stop = start + v0 / size;
  const duration = manoeuvre === 'remmen' ? stop + 0.6 : 5;
  // De beweging is met formules bekend. Alleen het duiken en overhellen loopt vertraagd na.
  return trace(duration, { lean: 0 }, (s, t) => {
    const busy = t >= start && (manoeuvre !== 'remmen' || t < stop);
    s.lean += ((busy ? size : 0) - s.lean) * dt / 0.12;
  }, (s, t) => {
    const u = Math.max(0, t - start);
    const busy = t >= start && (manoeuvre !== 'remmen' || t < stop);
    const ax = !busy || manoeuvre === 'bocht' ? 0 : manoeuvre === 'remmen' ? -size : size;
    const ay = busy && manoeuvre === 'bocht' ? size : 0;
    const v = manoeuvre === 'remmen' ? Math.max(0, v0 - size * u) : manoeuvre === 'optrekken' ? v0 + size * u : v0;
    const x = manoeuvre === 'remmen'
      ? v0 * Math.min(t, start) + (u >= v0 / size ? brakeDistance : v0 * u - size * u * u / 2)
      : v0 * t + (manoeuvre === 'optrekken' ? size * u * u / 2 : 0);
    return { t, manoeuvre, v, x, ax, ay, size: busy ? size : 0, demand, limit, busy, lean: s.lean,
      ...wheelLoads(settings, ax, ay), mu, mass, height: settings.height, radius: v0 ** 2 / size,
      used: busy ? 100 * size / limit : 0, short: demand > limit + 1e-9, tipping: tipping && busy,
      reactionDistance, brakeDistance, stopped: manoeuvre === 'remmen' && t >= stop };
  });
}
