// Eenvoudig model van de koolstofkringloop. Alles in miljard ton koolstof (GtC); 1 GtC = 3,664 miljard ton CO2; 1 ppm = 2,124 GtC.
export const STROOM = { nu: ['zoals nu', 13.8], kolen: ['alles uit kolen', 29], gas: ['alles uit gas', 12.5], kern: ['alles uit kernenergie', 0], groen: ['alles uit zon en wind', 0] };
export const GEBRUIK = { thuis: 11, fabriek: 13 };          // miljard ton CO2 per jaar: auto's, vliegtuigen, schepen en huizen; fabrieken en cement
export const KAP = 1.3, BOS = 100, GROEI = 30;               // netto ontbossing per jaar; nieuw bos kan hooguit 100 GtC vasthouden en is na zo'n 60 jaar bijna vol
export const START = { jaar: 2025, ppm: 425 };
const A = [.2173, .224, .2824, .2763], TAU = [Infinity, 394.4, 36.54, 4.304];  // Joos e.a. (2013)
export function begin() { return { jaar: START.jaar, vak: [126, 100, 70, 13.5], basis: START.ppm * 2.124 - 309.5, fossiel: 0, zee: 0, land: 0, bos: 0, brand: 0 }; }
export const lucht = s => s.basis + s.vak.reduce((a, b) => a + b, 0);
export const ppm = s => lucht(s) / 2.124;
export const uitstoot = k => ({ stroom: STROOM[k.stroom][1] / 3.664, thuis: GEBRUIK.thuis * k.thuis / 100 / 3.664, fabriek: GEBRUIK.fabriek * k.fabriek / 100 / 3.664 });
// Eén jaar verder. k: keuzes; geeft de stromen van dat jaar terug.
export function stap(s, k) {
  const u = uitstoot(k), fos = u.stroom + u.thuis + u.fabriek;
  let bos = k.bos === 'kap' ? -KAP : k.bos === 'plant' ? (BOS - s.bos) / GROEI : 0, brand = 0;
  if (k.bos === 'plant') s.bos += bos; if (s.brand > 0) { brand = Math.min(s.bos, s.brand); s.bos -= brand; if (s.bos < .5) s.brand = 0; }
  const erbij = fos - bos + brand; let op = 0;
  s.vak = s.vak.map((v, i) => { const weg = v * (1 - Math.exp(-1 / TAU[i])); op += weg; return v - weg + A[i] * erbij; });
  s.fossiel += fos; s.zee += op * .55; s.land += op * .45 + bos - brand; s.jaar++;
  return { ...u, fos, bos, brand, zee: op * .55, land: op * .45 };
}
