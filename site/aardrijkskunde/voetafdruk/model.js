import { LANDEN, WERELD, MENU } from './data.js';
export const NU = WERELD.find(w => w[0] === 2023);
// Hoeveel aardes zijn er nodig als iedereen zo leeft? Voetafdruk per persoon gedeeld door wat de aarde per persoon levert.
export const aardes = ef => ef / NU[2];
export const totaal = l => l[1] * l[3];               // miljoen globale hectare
export const saldo = l => l[2] - l[1];                // plus = reserve, min = tekort
export function opdag([, ef, bc]) {                    // dag waarop het jaarbudget op is, of null als het niet opraakt
  if (ef <= bc) return null;
  const d = new Date(Date.UTC(2023, 0, Math.floor(365 * bc / ef)));
  return d;
}
export function bord(keuze) {
  let water = 0, land = 0; const delen = [];
  for (const k of ['hoofd', 'bij', 'drink']) { const [naam, kg, w, m] = MENU[k][keuze[k]]; water += kg * w; land += kg * m; delen.push([naam, kg * w, kg * m]); }
  return { water, land, delen };
}
