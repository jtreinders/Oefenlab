/* Rekenmodel bij Foto-elektrisch effect en Golflengte van een deeltje. Geen DOM; getest in bronnen/quantummechanicalab/deeltjes.test.mjs. */
export const HC = 1239.842;                 // h·c in eV·nm
export const H_EV = 4.135668;               // h in eV per 10¹⁵ Hz
/** Uittree-energie in eV, typische waarden (OpenStax University Physics 3, tabel 6.1). */
export const METALEN = { natrium: 2.46, zink: 4.31, koper: 4.70, platina: 6.35 };
export const fotonEnergie = nm => HC / nm;
export const frequentie = nm => 299.792 / nm;                 // 10¹⁵ Hz
export const grensgolflengte = metaal => HC / METALEN[metaal];
/** Energie van de snelste elektronen in eV; negatief betekent: er komt niets los. */
export const kinetisch = (nm, metaal) => fotonEnergie(nm) - METALEN[metaal];
/** Golflengte in nm na versnellen vanuit stilstand met spanning U (V); massa in elektronmassa's. Niet-relativistisch. */
export const deBroglie = (U, massa = 1) => 1.226426 / Math.sqrt(U * massa);
/** Snelheid in km/s. */
export const eindsnelheid = (U, massa = 1) => 593.097 * Math.sqrt(U / massa);
/** Vlakafstanden in grafiet (nm) en afstand van folie tot scherm (cm). */
export const VLAKKEN = [.213, .123], SCHERM = 13.5, PROTON = 1836.15;
/** Straal van een ring op het scherm in cm: 2d·sin θ = λ, het licht buigt over 2θ. */
export const ringstraal = (golflengte, d) => SCHERM * Math.tan(2 * Math.asin(Math.min(1, golflengte / 2 / d)));
/** Vast ‘toevalsgetal’ van 0 tot 1 bij nummer i. */
export const trek = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
/** Plaats (cm) van detectie i: middenvlek of een van de twee ringen. */
export function detectie(i, golflengte) {
  const u = trek(i * 3), hoek = 2 * Math.PI * trek(i * 3 + 1), ruis = .07 * Math.sqrt(-2 * Math.log(1 - .999 * trek(i * 3 + 2))) * Math.cos(2 * Math.PI * trek(i * 5 + 77));
  const r = u < .3 ? 1.6 * Math.abs(ruis) : ringstraal(golflengte, VLAKKEN[u < .68 ? 0 : 1]) + ruis;
  return [r * Math.cos(hoek), r * Math.sin(hoek)];
}
/** Plaats van een elektron tussen de platen, 0 tot 1, bij energie E en remspanning U (eV en V); null als het terug of aangekomen is. */
export function vlucht(t, E, U) {
  const v = .42 * Math.sqrt(E), a = .42 ** 2 * U / 2, x = v * t - a * t * t / 2;
  return t < 0 || x < 0 || (a && E <= U && t > 2 * v / a) || (E > U && t > aankomst(E, U)) ? null : x;
}
/** Tijd tot de overkant; oneindig als het elektron omkeert. */
export function aankomst(E, U) { if (E <= U) return Infinity; const v = .42 * Math.sqrt(E), a = .42 ** 2 * U / 2; return a ? (v - Math.sqrt(v * v - 2 * a)) / a : 1 / v; }
