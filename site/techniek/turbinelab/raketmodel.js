/* Rekenmodel van een raketmotor met vloeibare brandstof (geen DOM). Getest in bronnen/techniek-c1/model.test.mjs.
 * Ideale eendimensionale straalpijpstroming van een ideaal gas met vaste gamma (NASA Glenn, Isentropic Flow / Rocket Thrust).
 * Gasgegevens zijn afgeronde waarden voor een gebruikelijke mengverhouding. T in K, M in g/mol, of = kg zuurstof per kg brandstof.
 */
export const STUWSTOF = {
  'Waterstof en zuurstof': {T: 3500, M: 13.5, g: 1.2, of: 6, naam: 'waterstof'},
  'Kerosine en zuurstof': {T: 3650, M: 22.5, g: 1.2, of: 2.5, naam: 'kerosine'}
};
export const KEEL = .24;                          // keeldiameter in m
const LUCHT = [[0, 101.3], [5, 54], [10, 26.5], [15, 12.1], [20, 5.5], [30, 1.2], [40, .29], [50, .08], [60, .02]];
/** Luchtdruk in kPa (standaardatmosfeer, logaritmisch tussen de punten). */
export function luchtdruk(km) {
  const i = Math.min(LUCHT.length - 1, Math.max(1, LUCHT.findIndex(q => q[0] >= km))), [a, b] = [LUCHT[i - 1], LUCHT[i]];
  return a[1] * (b[1] / a[1]) ** ((km - a[0]) / (b[0] - a[0]));
}
/** Oppervlak ten opzichte van de keel bij machgetal M. */
export const vlak = (M, g) => 1 / M * (2 / (g + 1) * (1 + (g - 1) / 2 * M * M)) ** ((g + 1) / (2 * (g - 1)));
/** Machgetal bij een oppervlakteverhouding; voor of na de keel. */
export function mach(verhouding, g, na = true) {
  let a = na ? 1 : 1e-4, b = na ? 12 : 1;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if ((vlak(m, g) > verhouding) === na) b = m; else a = m; }
  return (a + b) / 2;
}
export function toestand(M, s, pc) {
  const R = 8314.5 / s.M, T = s.T / (1 + (s.g - 1) / 2 * M * M);
  return {M, T, p: pc * (T / s.T) ** (s.g / (s.g - 1)), v: M * Math.sqrt(s.g * R * T)};
}
export function raket(p) {
  const s = STUWSTOF[p.stof], R = 8314.5 / s.M, At = Math.PI / 4 * KEEL * KEEL, pc = p.pc * 1e5;
  const massa = p.klep / 100 * pc * At * Math.sqrt(s.g / (R * s.T)) * (2 / (s.g + 1)) ** ((s.g + 1) / (2 * (s.g - 1)));
  const uit = toestand(mach(p.eps, s.g), s, pc * p.klep / 100), pa = luchtdruk(p.hoogte) * 1000, Ae = At * p.eps;
  const impuls = massa * uit.v, drukdeel = (uit.p - pa) * Ae, kracht = impuls + drukdeel;
  const q = uit.p / pa, straal = q < .35 ? 'Laat los van de wand' : q < .8 ? 'Wordt samengedrukt' : q <= 1.25 ? 'Past precies' : 'Zet buiten verder uit';
  return {s, massa, uit, pa, pe: uit.p, Ae, impuls, drukdeel, kracht, straal, los: q < .35, q, isp: kracht / massa / 9.81, brandstof: massa / (1 + s.of), zuurstof: massa * s.of / (1 + s.of), pc: p.pc * p.klep / 100};
}
