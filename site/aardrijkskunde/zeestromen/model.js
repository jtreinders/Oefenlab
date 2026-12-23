// Dichtheid van zeewater aan het oppervlak (kg/m³): Millero en Poisson, 1981. T in °C, S in gram zout per kg.
export function dichtheid(T, S) {
  const w = 999.842594 + 6.793952e-2 * T - 9.09529e-3 * T ** 2 + 1.001685e-4 * T ** 3 - 1.120083e-6 * T ** 4 + 6.536332e-9 * T ** 5;
  const a = .824493 - 4.0899e-3 * T + 7.6438e-5 * T ** 2 - 8.2467e-7 * T ** 3 + 5.3875e-9 * T ** 4;
  const b = -5.72466e-3 + 1.0227e-4 * T - 1.6546e-6 * T ** 2;
  return w + a * S + b * S ** 1.5 + 4.8314e-4 * S * S;
}
export const OMGEVING = { T: 8, S: 35 };
