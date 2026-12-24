import { LANDEN, WERELD, HDI, MENU, TEST, VAST } from './data.js';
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

/* ---------- Voetafdruktest ----------
   De uitstoot van een gemiddelde Nederlander hoort bij de voetafdruk van Nederland (6,02 gha, dat is 4 aardes).
   Vereenvoudiging: de voetafdruk groeit en krimpt gelijk op met de uitstoot. */
export function test(antw) {
  const kies = v => v.keuzes[antw[v.id] ?? v.gem][1], delen = {};
  let factor = 1;
  for (const v of TEST) if (v.factor) factor = kies(v);
  for (const v of TEST) if (!v.factor) delen[v.kort] = kies(v) * (v.id === 'huis' ? factor : 1);
  delen['wat je niet zelf kiest'] = VAST;
  return { delen, kg: Object.values(delen).reduce((a, b) => a + b, 0) };
}
const GEM = test({}).kg;
export const naarAardes = kg => kg / GEM * aardes(LANDEN.NLD[1]);

/* ---------- Land opblazen ---------- */
export const nodig = l => l[1] / l[2];                 // zoveel keer de eigen natuur
const r = Math.PI / 180;
// Kaartprojectie die oppervlakten eerlijk houdt (Lambert), met [lon0, lat0] in het midden. Uitkomst in aardstralen.
export function lambert([lon0, lat0]) {
  const s0 = Math.sin(lat0 * r), c0 = Math.cos(lat0 * r);
  return ([lon, lat]) => { const s = Math.sin(lat * r), c = Math.cos(lat * r), d = (lon - lon0) * r, cd = Math.cos(d), k = Math.sqrt(2 / Math.max(1e-6, 1 + s0 * s + c0 * c * cd)); return [k * c * Math.sin(d), -k * (c0 * s - s0 * c * cd)]; };
}
// Oppervlakte en zwaartepunt van een ring in platte punten
export function ring(p) {
  let a = 0, x = 0, y = 0;
  p.forEach(([x1, y1], i) => { const [x2, y2] = p[(i + 1) % p.length], q = x1 * y2 - x2 * y1; a += q; x += (x1 + x2) * q; y += (y1 + y2) * q; });
  return { opp: Math.abs(a / 2), mid: [x / (3 * a), y / (3 * a)] };
}

/* ---------- Duurzame ontwikkeling ----------
   Twee eisen tegelijk: goed leven (HDI vanaf 0,7, 'hoog' volgens de VN) en binnen wat de aarde per persoon levert. */
export const GOED = .7;
export const vakVan = c => (HDI[c] >= GOED ? 'goed' : 'arm') + (LANDEN[c][1] <= NU[2] ? '-binnen' : '-boven');
