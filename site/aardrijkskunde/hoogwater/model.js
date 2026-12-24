// Rekenmodel van Hoogwater: een verzonnen stroomgebied van 100 km² met lineaire reservoirs.
// Elke druppel telt mee: neerslag = afvoer + wat nog in de bodem, de berging of het overstroomde gebied zit.
export const OPP = 100e6;          // m²
export const DT = .25;             // uur
export const DUUR = 72;            // uur
export const BUIDUUR = 6;          // uur
export const BASIS = 5;            // m³/s, gewone afvoer
export const RUIMTE = { stad: 60, dorp: 65 }; // m³/s die binnen de dijken past
export const LAND = {
  bos: { naam: 'bos', snel: .15, k: 9, rivier: 5 },
  akker: { naam: 'akkers', snel: .35, k: 5, rivier: 2.5 },
  stad: { naam: 'stad', snel: .75, k: 2, rivier: .7 }
};
const leeg = (voorraad, k) => voorraad * (1 - Math.exp(-DT / k));

export function bui({ land = 'akker', mm = 60, nat = false, vasthouden = false, bergen = false, ruimte = false, dijk = false } = {}) {
  const L = LAND[land], SEC = DT * 3600;
  const deel = Math.min(.95, L.snel + (nat ? .2 : 0)) * (vasthouden ? .7 : 1), k = L.k * (vasthouden ? 1.6 : 1);
  const past = RUIMTE.stad * (1 + (ruimte ? .35 : 0) + (dijk ? .6 : 0));
  let snel = 0, beken = 0, bodem = 0, bak = 0, plas = 0, onderweg = 0, plas2 = 0, regen = 0, uit = 0, natStad = 0, natDorp = 0;
  const uren = [], stad = [], dorp = [], bakken = [], plasStad = [], plasDorp = [];
  for (let i = 0; i <= DUUR / DT; i++) {
    const t = i * DT, p = t < BUIDUUR ? mm / 1000 * OPP * DT / BUIDUUR : 0;
    regen += p; snel += p * deel; bodem += p * (1 - deel);
    const a = leeg(snel, k), b = leeg(bodem, 150); snel -= a; bodem -= b;
    beken += a; const c = leeg(beken, L.rivier); beken -= c;
    let q = c + b;
    if (bergen) {                    // laat water boven 45 m³/s in een bak van 1,2 miljoen m³ lopen
      const teveel = Math.min(Math.max(0, q + BASIS * SEC - 45 * SEC), 1.2e6 - bak); bak += teveel; q -= teveel;
      if (!teveel && t > BUIDUUR) { const terug = Math.min(leeg(bak, 20), Math.max(0, 40 * SEC - q - BASIS * SEC)); bak -= terug; q += terug; }
    }
    const over = Math.max(0, q + BASIS * SEC - past * SEC); plas += over; natStad += over;
    const terug = over ? 0 : Math.min(leeg(plas, 12), Math.max(0, past * SEC - q - BASIS * SEC)); plas -= terug;
    const doorStad = q - over + terug; onderweg += doorStad;
    const naar = leeg(onderweg, 2); onderweg -= naar;
    const over2 = Math.max(0, naar + BASIS * SEC - RUIMTE.dorp * SEC); plas2 += over2; natDorp += over2;
    const terug2 = over2 ? 0 : Math.min(leeg(plas2, 12), Math.max(0, RUIMTE.dorp * SEC - naar - BASIS * SEC)); plas2 -= terug2;
    uit += naar - over2 + terug2;
    uren.push(t); stad.push(q / SEC + BASIS); dorp.push(naar / SEC + BASIS); bakken.push(bak); plasStad.push(plas); plasDorp.push(plas2);
  }
  const piek = Math.max(...stad), piekDorp = Math.max(...dorp);
  return { uren, stad, dorp, bak: bakken, plasStad, plasDorp, piek, piekDorp, uurPiek: uren[stad.indexOf(piek)], past, natStad, natDorp,
    balans: { regen, uit, rest: snel + beken + bodem + bak + plas + onderweg + plas2 } };
}
