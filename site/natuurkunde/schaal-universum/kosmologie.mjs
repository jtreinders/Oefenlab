export const H0 = 67.4; // km/s/Mpc
export const C = 299792.458; // km/s
const SECONDS_GYR = 365.25 * 86400 * 1e9;
const KM_MPC = 3.08567758149e19;
const HUBBLE_TIME = KM_MPC / H0 / SECONDS_GYR;
const MATTER = .315;
const RADIATION = 9.2e-5;
const DARK_ENERGY = 1 - MATTER - RADIATION;

// Integratie in ln(a) voorkomt grote stappen tijdens het vroege, stralingsdominerende heelal.
const MIN = -22;
const STEP = 1 / 200;
const N = Math.round(-MIN / STEP);
const age = new Float64Array(N+1);
const distance = new Float64Array(N+1);
function rates(logA) {
  const a = Math.exp(logA);
  const inverseE = a*a / Math.sqrt(RADIATION + MATTER*a + DARK_ENERGY*a**4);
  return [HUBBLE_TIME*inverseE, C/H0*inverseE/a];
}
for (let i=1;i<=N;i++) {
  const logA = MIN+(i-.5)*STEP;
  const [dt,dc] = rates(logA);
  age[i] = age[i-1]+STEP*dt;
  distance[i] = distance[i-1]+STEP*dc;
}
export function kosmologie(z) {
  if (!Number.isFinite(z) || z<0) throw new RangeError('Kies een roodverschuiving vanaf nul.');
  const logA = -Math.log1p(z);
  const t = Math.min(N,Math.max(0,(logA-MIN)/STEP));
  const index = Math.min(N-1,Math.floor(t));
  const interpolate = values => values[index] + (values[index+1]-values[index])*(t-index);
  const ageThen = interpolate(age);
  const currentDistance = distance[N]-interpolate(distance);
  const a = 1/(1+z);
  return {
    a, ageThen, lookback: age[N]-ageThen, currentDistance,
    emissionDistance: a*currentDistance,
    hubbleApprox: H0*currentDistance,
  };
}
