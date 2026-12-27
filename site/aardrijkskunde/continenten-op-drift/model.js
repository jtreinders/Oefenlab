// Rekenmodel bij Continenten op drift. Bewegingen: Merdith e.a. (2021); de rest zijn eenvoudige verbanden voor de les. Zie Voor de docent.
import { DRAAI, PUNT } from './aarde.js';
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), RAD = Math.PI / 180, MAX = 320;
export const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
export const pol = ([x, y, z]) => [Math.atan2(y, x) / RAD, Math.asin(klem(z, -1, 1)) / RAD];
/** Draaiing van een plaat op tijd t (miljoen jaar geleden) als 3x3-matrix; tussen twee tijden wordt vloeiend overgegaan. */
export function matrix(plaat, t) {
  const R = DRAAI[plaat]; if (!R) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
  const i = Math.min(R.length - 2, Math.floor(t / 10)), f = t / 10 - i, a = R[i]; let b = R[i + 1]; if (a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0) b = b.map(v => -v);
  let q = a.map((v, k) => v + (b[k] - v) * f); const n = Math.hypot(...q), [w, x, y, z] = q.map(v => v / n);
  return [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y), 2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x), 2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)];
}
export const maal = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z];
export const plekOp = (id, t) => { const [lon, lat, p] = PUNT[id]; return pol(maal(matrix(p, t), vec(lon, lat))); };  // [lengte, breedte] toen
export function afstand(a, b) { const [u, v] = [vec(...a), vec(...b)]; return 6371 * Math.acos(klem(u[0] * v[0] + u[1] * v[1] + u[2] * v[2], -1, 1)); }
export const snelheid = (id, t) => { const a = Math.max(0, Math.min(MAX - 20, t - 10)); return afstand(plekOp(id, a), plekOp(id, a + 20)) / 200; }; // cm per jaar, gemiddeld over 20 miljoen jaar
export const zone = b => { const a = Math.abs(b); return a < 10 ? ['bij de evenaar', 'warm en nat'] : a < 20 ? ['in de tropen', 'warm, vaak met een droge tijd'] : a < 35 ? ['in de subtropen', 'warm en vaak droog'] : a < 60 ? ['in de gematigde zone', 'zachter, met seizoenen'] : ['in de poolstreek', 'koud']; };
export const tijdperk = t => t < 2.6 ? 'Kwartair' : t < 23 ? 'Neogeen' : t < 66 ? 'Paleogeen' : t < 145 ? 'Krijt' : t < 201 ? 'Jura' : t < 252 ? 'Trias' : t < 299 ? 'Perm' : 'Carboon';
/* ---------- wat trekt en duwt aan een plaat? ---------- */
export const tempo = (slab, oud) => 1.5 + (slab / 100) * (3 + oud / 25);   // cm per jaar; slab = deel van de rand dat wegduikt (%), oud = ouderdom bij de trog in miljoen jaar
/* ---------- binnenin: diepte (km), temperatuur (°C), dichtheid (g/cm³), P-golf en S-golf (km/s, PREM) ---------- */
const TEMP = [[0, 15], [35, 550], [100, 1300], [660, 1650], [2700, 2700], [2891, 3700], [5150, 5100], [6371, 5400]];
export const LAAG = [
  { tot: 35, ch: 'aardkorst', fy: 'lithosfeer', st: 'vast', d: [2.7, 2.9], p: [5.8, 6.8], s: [3.2, 3.9], t: 'Vast gesteente. Onder continenten is de korst gemiddeld zo’n 35 tot 40 kilometer dik, onder oceanen ongeveer 7 kilometer.' },
  { tot: 100, ch: 'aardmantel', fy: 'lithosfeer', st: 'vast en stijf', d: [3.3, 3.4], p: [8.1, 8.1], s: [4.5, 4.5], t: 'Dit is al mantel, maar nog koel en stijf. Het zit vast aan de korst erboven. Samen vormen ze een plaat.' },
  { tot: 350, ch: 'aardmantel', fy: 'asthenosfeer', st: 'vast, maar vervormbaar', d: [3.4, 3.5], p: [8, 8.7], s: [4.4, 4.8], t: 'Het gesteente zit dicht bij zijn smeltpunt. Een heel klein deel is gesmolten. Het vervormt langzaam, zodat platen erover kunnen bewegen.' },
  { tot: 2891, ch: 'aardmantel', fy: 'mesosfeer', st: 'vast, vloeit heel traag', d: [3.6, 5.6], p: [9, 13.7], s: [4.9, 7.3], t: 'Door de hoge druk is dit gesteente vast. Toch beweegt het, een paar centimeter per jaar. Zo komt warmte naar boven.' },
  { tot: 5150, ch: 'aardkern', fy: 'buitenkern', st: 'vloeibaar', d: [9.9, 12.2], p: [8.1, 10.4], s: [0, 0], t: 'Vloeibaar ijzer en nikkel. S-golven kunnen hier niet doorheen. De stroming wekt het magnetisch veld van de aarde op.' },
  { tot: 6371, ch: 'aardkern', fy: 'binnenkern', st: 'vast', d: [12.8, 13.1], p: [11, 11.3], s: [3.5, 3.7], t: 'Nog heter, maar toch vast. De druk is hier ruim 3 miljoen keer zo hoog als aan de oppervlakte.' }
];
export function binnenin(km) {
  const i = LAAG.findIndex(l => km <= l.tot), l = LAAG[i], van = i ? LAAG[i - 1].tot : 0, f = (km - van) / (l.tot - van), m = ([a, b]) => a + (b - a) * f, k = Math.max(1, TEMP.findIndex(x => km <= x[0])), [a, b] = [TEMP[k - 1], TEMP[k]];
  return { ...l, i, T: Math.round((a[1] + (b[1] - a[1]) * (km - a[0]) / (b[0] - a[0])) / 10) * 10, dichtheid: m(l.d), P: m(l.p), S: m(l.s) };
}
