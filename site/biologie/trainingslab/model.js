const cap = (x, a, b) => Math.min(b, Math.max(a, x));
const approach = (initial, target, time, tau) => target + (initial - target) * Math.exp(-time / tau);

export const profiles = {
  noor: {name:'Noor', rest:65, maximum:195, on:35, off:55, power:210},
  milan: {name:'Milan', rest:57, maximum:186, on:29, off:40, power:255},
  sam: {name:'Sam', rest:72, maximum:201, on:44, off:68, power:175}
};

export const protocols = {
  kracht: {name:'Kracht', gain:.046, fitnessTau:13, cost:.091, fatigueTau:2.1},
  snelheid: {name:'Snelheid', gain:.032, fitnessTau:10, cost:.076, fatigueTau:1.55},
  duur: {name:'Uithoudingsvermogen', gain:.043, fitnessTau:17, cost:.070, fatigueTau:1.8}
};

export function energy(t, intensity) {
  const relative = intensity / 100;
  const cp = (.27 + .86 * relative) * Math.exp(-t / (11 - 5 * relative));
  const anaerobic = (.11 + .82 * relative ** 2) * (.28 + (1 - Math.exp(-t / 5))) * Math.exp(-t / (28 + 44 * relative)) + .019;
  const aerobic = .12 + (.62 + .18 * (1 - relative)) * (1 - Math.exp(-t / (24 + 14 * relative)));
  const total = cp + anaerobic + aerobic;
  return {cp:100 * cp/total, glycolysis:100 * anaerobic/total, aerobic:100 * aerobic/total};
}

export function heart(t, {profile, intensity, duration}) {
  const p = profiles[profile];
  const target = p.rest + (p.maximum - p.rest) * intensity / 100;
  const peak = approach(p.rest, target, duration, p.on);
  const bpm = t <= duration ? approach(p.rest, target, t, p.on) : approach(peak, p.rest, t - duration, p.off);
  return {bpm, reserve:100 * (bpm - p.rest)/(p.maximum - p.rest), peak, target};
}

export function sessionDays(frequency, pattern) {
  return Array.from({length:frequency}, (_, i) => pattern === 'cluster' ? i : Math.floor(i * 7 / frequency));
}

export function load(t, config) {
  const {duration, intensity, frequency, pattern} = config;
  const one = duration * intensity / 100;
  const days = sessionDays(frequency, pattern);
  let cumulative = 0, residue = 0;
  for (const day of days) {
    if (t < day) continue;
    cumulative += one;
    residue += one * Math.exp(-(t - day) / 1.35);
  }
  return {one, total:one * frequency, cumulative, residue, sessions:days};
}

export function interval(t, config) {
  const {profile, intensity, work, rest, repeats, active} = config;
  const block = work + rest;
  const tEnd = repeats * block;
  const at = cap(t, 0, tEnd);
  const cycle = Math.min(repeats - 1, Math.floor(at / block));
  const phase = at - cycle * block;
  const high = profiles[profile].power * intensity / 100;
  const low = active ? profiles[profile].power * .22 : 0;
  const stress = .34 + .56 * intensity / 100;
  const recoveryFloor = active ? .06 : 0;
  const offRate = active ? 43 : 32;
  let fatigue = 0;
  for (let i = 0; i < cycle; i++) {
    fatigue = approach(fatigue, stress, work, 54);
    fatigue = approach(fatigue, recoveryFloor, rest, offRate);
  }
  const inWork = phase < work;
  fatigue = approach(fatigue, stress, Math.min(phase, work), 54);
  if (!inWork) fatigue = approach(fatigue, recoveryFloor, phase - work, offRate);
  const demand = inWork ? high : low;
  return {inWork, cycle:cycle + 1, fatigue:100 * fatigue, demand, power:inWork ? high * (1 - .34 * fatigue) : low};
}

export function adaptation(t, config) {
  const {type, load: dose, spacing, sessions} = config;
  const p = protocols[type];
  let gain = 0, fatigue = 0;
  for (let n = 0; n < sessions; n++) {
    const age = t - n * spacing;
    if (age < 0) break;
    gain += dose * p.gain * Math.exp(-age / p.fitnessTau);
    fatigue += dose * p.cost * Math.exp(-age / p.fatigueTau);
  }
  return {gain, fatigue, capacity:100 + gain - fatigue};
}

export function sample(model, config, end, changes = []) {
  const times = Array.from({length:181}, (_, i) => i * end / 180);
  for (const change of changes) if (change > 0 && change <= end) times.push(change - .00001, change);
  return [...new Set(times)].sort((a,b) => a-b).map(t => [t, model(t, config)]);
}
