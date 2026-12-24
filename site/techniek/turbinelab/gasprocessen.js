const gasConstant = 8.314462618;
const gamma = 1.4;
const cv = gasConstant / (gamma - 1);
const startVolume = 10; // L, één mol ideaal tweeatomig gas
const state = (v, t, work, heat, entropy, name) => ({
  v, t, p: gasConstant * t / v, work, heat, entropy, name
});

export function idealProcess(settings, progress) {
  const {proces, temp, verhouding} = settings;
  const ratio = verhouding / 100;
  const factor = 1 + (ratio - 1) * progress;
  const v = proces === 'Isochoor' ? startVolume : startVolume * factor;
  const t = proces === 'Isotherm' ? temp
    : proces === 'Adiabaat' ? temp * factor ** (1 - gamma) : temp * factor;
  const deltaU = cv * (t - temp);
  const work = proces === 'Isotherm' ? gasConstant * temp * Math.log(factor)
    : proces === 'Isobaar' ? gasConstant * (t - temp) : proces === 'Adiabaat' ? -deltaU : 0;
  const heat = deltaU + work;
  const entropy = cv * Math.log(t / temp) + gasConstant * Math.log(v / startVolume);
  return {...state(v, t, work, heat, entropy, proces), deltaU};
}

export function carnot(settings, progress) {
  const th = settings.warm + 273.15;
  const tc = settings.koud + 273.15;
  const ratio = settings.expansie / 100;
  const factor = (th / tc) ** (1 / (gamma - 1));
  const points = [startVolume, startVolume * ratio, startVolume * ratio * factor, startVolume * factor];
  const phase = Math.min(3, Math.floor(4 * progress));
  const f = 4 * progress - phase;
  const v = points[phase] * (points[(phase + 1) % 4] / points[phase]) ** f;
  const t = phase === 0 ? th : phase === 2 ? tc : (phase === 1 ? th : tc) * (v / points[phase]) ** (1 - gamma);
  const ds = gasConstant * Math.log(ratio);
  const entropy = phase === 0 ? f * ds : phase === 2 ? (1 - f) * ds : phase === 1 ? ds : 0;
  const qIn = th * ds;
  const qOut = tc * ds;
  const heat = phase === 0 ? f * qIn : phase === 1 ? qIn : qIn - qOut * (phase === 2 ? f : 1);
  const deltaU = cv * (t - th);
  const work = heat - deltaU;
  return {...state(v, t, work, heat, entropy,
    ['Isotherme expansie','Adiabatische expansie','Isotherme compressie','Adiabatische compressie'][phase]),
    deltaU, phase, qIn, qOut, cycleWork: qIn - qOut, efficiency: 1 - tc / th};
}
