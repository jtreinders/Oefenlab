/* Rekenmodel van een wankelmotor met één rotor (geen DOM). Getest in bronnen/techniek-c1/model.test.mjs.
 * Maten in mm: R = afstand rotorhart–topveer, e = excentriciteit, B = breedte van de rotor. Het huis is een epitrochoïde.
 * Hoek θ = stand van de excentrische as in graden. De rotor draait drie keer zo langzaam.
 * c = hoek in de cyclus van één kamer (0–1080°): 0–270 inlaat, 270–540 compressie, 540–810 arbeid, 810–1080 uitlaat.
 */
export const W = {R: 105, e: 15, B: 80, flank: 73, eps: 9.5};
export const KAMERS = ['A', 'B', 'C'];
const RAD = Math.PI / 180, mod = (a, n) => ((a % n) + n) % n;
/** Punt van de huiswand bij rotorhoek a (rad). */
export const huis = (a, extra = 0) => [W.e * Math.cos(3 * a) + (W.R + extra) * Math.cos(a), W.e * Math.sin(3 * a) + (W.R + extra) * Math.sin(a)];
export const SLAG = 3 * Math.sqrt(3) * W.R * W.e * W.B / 1000;      // cm³ per kamer
export const RUST = SLAG / (W.eps - 1);
export const volume = c => RUST + SLAG / 2 * (1 - Math.cos(2 * c / 3 * RAD));
export const kamerhoek = (theta, k) => mod(theta - 90 + 360 * k, 1080);
/** Hart van de kamer als rotorhoek (rad): 90° is bij de poorten, 270° bij de bougies. */
export const kamerhart = c => (90 + c / 3) * RAD;
export const FASEN = ['Inlaat', 'Compressie', 'Arbeid', 'Uitlaat'];
export const fase = c => FASEN[Math.floor(mod(c, 1080) / 270)];
// De topveren openen en sluiten de poorten in de huiswand. Plaats als rotorhoek in graden.
export const POORT = {inlaat: 130, uitlaat: 50};
export const poortOpen = (naam, c) => { const v = mod(POORT[naam] - (90 + c / 3) + 180, 360) - 180; return Math.abs(v) < 60; };
const INLAAT_DICHT = 300, UITLAAT_OPEN = 750, N = 1.32;
const brand = c => { const t = Math.min(1, Math.max(0, (c - 515) / 90)); return t * t * (3 - 2 * t); };
/** Kamerdruk in bar (absoluut). gas = gaspedaal in %, lek = 0–1. */
export function druk(c, gas, lek = 0) {
  const vul = .3 + .7 * gas / 100, V1 = volume(INLAAT_DICHT);
  const poly = K => vul * K * (V1 / volume(c)) ** N;
  let p;
  if (c < INLAAT_DICHT) p = vul;
  else if (c < UITLAAT_OPEN) p = poly(1) + brand(c) * (poly(3.5) - poly(1));
  else { const eind = vul * 3.5 * (V1 / volume(UITLAAT_OPEN)) ** N, t = Math.min(1, (c - UITLAAT_OPEN) / 70); p = 1.05 + (eind - 1.05) * (1 - t) ** 2; }
  return p > 1 ? 1 + (p - 1) * (1 - lek) : p;
}
/** Koppel (Nm) van één kamer op de excentrische as: (p − 1 bar) × dV/dθ. */
export const kamerkoppel = (c, gas, lek) => (druk(c, gas, lek) - 1) * 1e5 * SLAG / 3 * Math.sin(2 * c / 3 * RAD) * 1e-6;
export function wankel(p, t = 0) {
  const theta = mod(t * 360, 1080), lek = p.veren === 'Versleten' ? .35 : 0;
  const kamers = KAMERS.map((naam, k) => { const c = kamerhoek(theta, k); return {naam, c, fase: fase(c), V: volume(c), p: druk(c, p.gas, lek), brand: brand(c) > 0 && brand(c) < 1 ? brand(c) : 0}; });
  const koppel = th => KAMERS.reduce((s, _, k) => s + kamerkoppel(kamerhoek(th, k), p.gas, lek), 0);
  let som = 0; for (let i = 0; i < 180; i++) som += koppel(i * 2);
  const gemiddeld = som / 180;
  return {theta, lek, kamers, volg: kamers[KAMERS.indexOf(p.kamer)], koppelNu: koppel(theta), gemiddeld, koppel,
    vermogen: gemiddeld * p.rpm * 2 * Math.PI / 60000, rotor: p.rpm / 3};
}
