export const g = 9.81;
export const rhoWater = 998;
export const area = diameter => Math.PI * diameter ** 2 / 4;

export function venturiGeometry(x, ratio, rise) {
  const shape = Math.sin(Math.PI * x) ** 4;
  return {diameter: 0.1 * (1 - (1 - ratio) * shape), z: rise * shape};
}

// Druk in Pa t.o.v. de atmosfeer. Verlies K is betrokken op de keelsnelheid.
export function bernoulli(p) {
  const q = p.debiet / 1000;
  const throat = q / area(p.ratio * 0.1);
  const energy = p.inlaat * 1000 + rhoWater * (q / area(0.1)) ** 2 / 2;
  const at = x => {
    const {diameter, z} = venturiGeometry(x, p.ratio, p.hoogte);
    const a = area(diameter);
    const v = q / a;
    const dynamic = rhoWater * v ** 2 / 2;
    const elevation = rhoWater * g * z;
    const loss = p.verlies * rhoWater * throat ** 2 / 2 * x;
    const pressure = energy - dynamic - elevation - loss;
    return {a, v, pressure, dynamic, elevation, loss, z, total: pressure + dynamic + elevation};
  };
  return {q, energy, at};
}

// Afgeronde referentiewaarden per medium. Lineaire interpolatie tussen tabelpunten.
export const fluids = {
  Water: [[10, 999.7, 1.307], [20, 998.2, 1.002], [40, 992.2, 0.653], [60, 983.2, 0.466]],
  Lucht: [[10, 1.247, 0.0176], [20, 1.204, 0.0181], [40, 1.127, 0.0191], [60, 1.060, 0.0201]],
  'Eigen waarden': null
};

export function reynolds(p) {
  const table = fluids[p.medium];
  let rho = p.rho;
  let mu = p.mu;
  if (table) {
    const i = table.findIndex(([temperature]) => temperature >= p.temp);
    const [t1, r1, m1] = table[Math.max(0, i - 1)];
    const [t2, r2, m2] = table[i];
    const f = t2 === t1 ? 0 : (p.temp - t1) / (t2 - t1);
    rho = r1 + f * (r2 - r1);
    mu = m1 + f * (m2 - m1);
  }
  const re = rho * p.snelheid * p.diameter / mu; // mm en mPa·s vallen tegen elkaar weg.
  const blend = Math.min(1, Math.max(0, (re - 2300) / 1700));
  return {rho, mu, re, blend, regime: re < 2300 ? 'Laminair' : re < 4000 ? 'Overgang' : 'Turbulent'};
}

// Machtswet 1/7 voor turbulente buis; factoren normaliseren het oppervlaktegemiddelde.
export function profile(radius, blend) {
  const r = Math.min(1, Math.abs(radius));
  return (1 - blend) * 2 * (1 - r ** 2) + blend * (60 / 49) * (1 - r) ** (1 / 7);
}

export function friction(re, relativeRoughness) {
  if (re === 0) return 0;
  const laminar = 64 / re;
  if (re < 2300) return laminar;
  const turbulent = 0.25 / Math.log10(relativeRoughness / 3.7 + 5.74 / re ** 0.9) ** 2;
  const blend = Math.min(1, (re - 2300) / 1700);
  return laminar * (1 - blend) + turbulent * blend;
}

export function lineLoss(p) {
  const q = p.debiet / 1000;
  const d = p.diameter / 1000;
  const v = q / area(d);
  const re = rhoWater * v * d / 0.001002;
  const f = friction(re, p.ruwheid / p.diameter);
  const dynamic = rhoWater * v ** 2 / 2;
  const narrowD = d * p.vernauwing;
  const narrowV = q / area(narrowD);
  const narrowDynamic = rhoWater * narrowV ** 2 / 2;
  const narrowRe = rhoWater * narrowV * narrowD / .001002;
  const narrowF = friction(narrowRe, p.ruwheid / (p.diameter * p.vernauwing));
  const wideLoss = f * p.lengte / d * dynamic;
  const narrowLoss = narrowF * p.lengte / narrowD * narrowDynamic;
  const straight = .8 * wideLoss + .2 * narrowLoss;
  const bend = .9 * dynamic;
  const valve = p.klep * dynamic;
  const contraction = .5 * (1 - p.vernauwing ** 2) * narrowDynamic;
  const expansion = rhoWater * (narrowV - v) ** 2 / 2;
  const total = straight + bend + contraction + expansion + valve;
  const taps = [
    [0, 0, dynamic], [.35, .35 * wideLoss, dynamic], [.35, .35 * wideLoss + bend, dynamic],
    [.45, .45 * wideLoss + bend, dynamic], [.45, .45 * wideLoss + bend + contraction, narrowDynamic],
    [.65, .45 * wideLoss + .2 * narrowLoss + bend + contraction, narrowDynamic],
    [.65, .45 * wideLoss + .2 * narrowLoss + bend + contraction + expansion, dynamic],
    [.75, .55 * wideLoss + .2 * narrowLoss + bend + contraction + expansion, dynamic],
    [.75, .55 * wideLoss + .2 * narrowLoss + bend + contraction + expansion + valve, dynamic],
    [1, straight + bend + contraction + expansion + valve, dynamic]
  ].map(([x, loss, localDynamic]) => ({x, loss, pressure: p.uitlaat * 1000 + total + dynamic - localDynamic - loss}));
  return {v, narrowV, re, f, straight, bend, valve, contraction, expansion, taps, total};
}

export const pumpHeadCurve = rpm => ({shutoff:26 * (rpm / 1500) ** 2, curvature:.016});

export function parallelNetwork(p) {
  const ra = p.takA;
  const rb = p.takB;
  const ca = 1 / Math.sqrt(ra);
  const cb = p.klep === 'Open' && p.schakeling === 'Parallel' ? 1 / Math.sqrt(rb) : 0;
  const equivalent = p.schakeling === 'Serie' ? ra + rb : 1 / (ca + cb) ** 2;
  const {shutoff, curvature} = pumpHeadCurve(p.toeren);
  const q = Math.sqrt(Math.max(0, (shutoff - p.hoogte) / (curvature + p.aanvoer + equivalent)));
  const qa = p.schakeling === 'Serie' ? q : q * ca / (ca + cb);
  const qb = p.schakeling === 'Serie' ? q : q * cb / (ca + cb);
  const head = shutoff - curvature * q ** 2;
  const supply = p.aanvoer * q ** 2;
  return {q, qa, qb, head, supply, dropA: ra * qa ** 2, dropB: rb * qb ** 2,
    open: Boolean(q), residual: p.schakeling === 'Serie' ? q - qa : q - qa - qb};
}

// Lineaire, dempingsloze golf. x loopt van reservoir (0) naar klep (L).
export const waveSpeed = 1000;
export function waterHammer(p, seconds, x) {
  const a = waveSpeed;
  const L = p.lengte;
  const arrival = (L - x) / a;
  const reflected = (L + x) / a;
  const closure = t => Math.max(0, Math.min(1, t / p.sluit));
  let pressure = 0;
  let deceleration = 0;
  for (let delay = 0, sign = 1; delay <= seconds; delay += 2 * L / a, sign *= -1) {
    const outgoing = closure(seconds - arrival - delay);
    const returning = closure(seconds - reflected - delay);
    pressure += sign * (outgoing - returning);
    deceleration += sign * (outgoing + returning);
  }
  return {dp: rhoWater * a * p.snelheid * pressure, v: p.snelheid * (1 - deceleration),
    opening: 1 - closure(seconds), period: 4 * L / a};
}

export function reservoirDischarge(p) {
  const d = p.diameter / 1000;
  const ideal = Math.sqrt(2 * g * p.valhoogte / (1 + p.verlies));
  const siphon = p.type === 'Sifon';
  const inletLoss = siphon ? .35 * p.verlies : 0;
  const crestPressure = 101325 - rhoWater * g * p.kruin - rhoWater * ideal ** 2 / 2 * (1 + inletLoss);
  const primed = p.vulling === 'Gevuld';
  const breaks = siphon && crestPressure <= 2340; // verzadigingsdruk van water rond 20 °C
  const speed = siphon && (!primed || breaks) ? 0 : ideal;
  return {speed, q: speed * area(d), crestPressure, breaks, siphon, primed};
}
