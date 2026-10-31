// A4c — sneeuwvoorraad per maand met de graaddagenmethode (Hock 2003, Journal of Hydrology 282, 104–115).
// Puur rekenmodel: één punt, maandstappen, geen straling, wind of bos. Invoer: maandgemiddelde
// temperatuur en neerslag (klimaatgemiddelden). Uitvoer: sneeuwval, regen, smelt en voorraad in mm water.
export const DAGEN = Object.freeze([31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]);
export const MAANDNAMEN = Object.freeze(['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']);
export const SNEEUW_STANDAARD = Object.freeze({
  ddf: 3,          // mm water per °C per dag; literatuur voor sneeuw ca. 2–6 (Hock 2003)
  sneeuwOnder: -2, // °C: onder dit maandgemiddelde valt alle neerslag als sneeuw
  regenBoven: 4,   // °C: boven dit maandgemiddelde valt alles als regen; daartussen lineair
  verschil: 0,     // °C bij elke maand opgeteld: "wat als het warmer of kouder is?"
  startMaand: 9    // oktober (0 = januari): begin van het hydrologische jaar
});
const begrens = (v, a, b) => Math.min(b, Math.max(a, v));

/** Deel van de neerslag dat als sneeuw valt bij maandgemiddelde t. */
export function sneeuwdeel(t, o = SNEEUW_STANDAARD) { return begrens((o.regenBoven - t) / (o.regenBoven - o.sneeuwOnder), 0, 1); }

/**
 * Rekent twaalf maanden vanaf startMaand. Twee rondes: de tweede begint met de voorraad
 * aan het eind van de eerste. Zo blijft sneeuw die de zomer overleeft (bij een koud klimaat) staan.
 */
export function simuleerJaar(temperatuur, neerslag, opties = {}) {
  const o = {...SNEEUW_STANDAARD, ...opties};
  if (temperatuur.length !== 12 || neerslag.length !== 12) throw new RangeError('twaalf maanden nodig');
  if (!(o.ddf >= 0) || !(o.regenBoven > o.sneeuwOnder)) throw new RangeError('ongeldige instelling');
  let voorraad = 0, maanden = [];
  for (let ronde = 0; ronde < 2; ronde++) {
    maanden = [];
    for (let k = 0; k < 12; k++) {
      const m = (o.startMaand + k) % 12, t = temperatuur[m] + o.verschil, p = Math.max(0, neerslag[m]);
      const sneeuwval = p * sneeuwdeel(t, o), regen = p - sneeuwval;
      const begin = voorraad + sneeuwval;
      const smelt = Math.min(begin, o.ddf * Math.max(0, t) * DAGEN[m]);
      voorraad = begin - smelt;
      maanden.push({maand: m, naam: MAANDNAMEN[m], temperatuur: t, neerslag: p, sneeuwval, regen, smelt, voorraad, water: regen + smelt});
    }
  }
  const piek = maanden.reduce((a, b) => b.voorraad > a.voorraad ? b : a);
  const metSneeuw = maanden.filter(m => m.voorraad > 1);
  return {maanden, opties: o, samenvatting: {
    piek: piek.voorraad, piekMaand: piek.maand,
    sneeuwmaanden: metSneeuw.length,
    blijvend: maanden.every(m => m.voorraad > 1),
    smeltPiekMaand: maanden.reduce((a, b) => b.smelt > a.smelt ? b : a).maand,
    sneeuwJaar: maanden.reduce((s, m) => s + m.sneeuwval, 0),
    smeltJaar: maanden.reduce((s, m) => s + m.smelt, 0)
  }};
}
