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
export function sneeuwdeel(t, o = SNEEUW_STANDAARD) {
  if(!Number.isFinite(t)||!o||!Number.isFinite(o.regenBoven)||!Number.isFinite(o.sneeuwOnder)||o.regenBoven<=o.sneeuwOnder)throw new RangeError('ongeldige sneeuwtemperatuur of drempels');
  return begrens((o.regenBoven - t) / (o.regenBoven - o.sneeuwOnder), 0, 1); }

/**
 * Rekent twaalf maanden vanaf startMaand. Twee rondes: de tweede begint met de voorraad
 * aan het eind van de eerste. Zo blijft sneeuw die de zomer overleeft (bij een koud klimaat) staan.
 */
export function simuleerJaar(temperatuur, neerslag, opties = {}) {
  if(!opties||typeof opties!=='object'||Array.isArray(opties))throw new TypeError('instellingen moeten een object zijn');
  for(const k of Object.keys(opties))if(!Object.hasOwn(SNEEUW_STANDAARD,k))throw new RangeError('onbekende instelling: '+k);
  const o = {...SNEEUW_STANDAARD, ...opties};
  if (!Array.isArray(temperatuur)||!Array.isArray(neerslag)||temperatuur.length !== 12 || neerslag.length !== 12) throw new RangeError('twaalf maanden nodig');
  if(!temperatuur.every(Number.isFinite)||!neerslag.every(p=>Number.isFinite(p)&&p>=0))throw new RangeError('ongeldige maandgegevens');
  if (!Number.isInteger(o.startMaand)||o.startMaand<0||o.startMaand>11||![o.ddf,o.regenBoven,o.sneeuwOnder,o.verschil].every(Number.isFinite)||!(o.ddf >= 0) || !(o.regenBoven > o.sneeuwOnder)) throw new RangeError('ongeldige instelling');
  let voorraad = 0, maanden = [];
  for (let ronde = 0; ronde < 2; ronde++) {
    maanden = [];
    for (let k = 0; k < 12; k++) {
      const m = (o.startMaand + k) % 12, t = temperatuur[m] + o.verschil, p = Math.max(0, neerslag[m]);
      const beginvoorraad=voorraad;
      const sneeuwval = p * sneeuwdeel(t, o), regen = p - sneeuwval;
      const begin = voorraad + sneeuwval;
      const smelt = Math.min(begin, o.ddf * Math.max(0, t) * DAGEN[m]);
      voorraad = begin - smelt;
      if(!Number.isFinite(voorraad)||!Number.isFinite(smelt))throw new RangeError('maandgegevens te groot voor het model');
      maanden.push({beginvoorraad,maand: m, naam: MAANDNAMEN[m], temperatuur: t, neerslag: p, sneeuwval, regen, smelt, voorraad, water: regen + smelt});
    }
  }
  const piek = maanden.reduce((a, b) => b.voorraad > a.voorraad ? b : a);
  const metSneeuw = maanden.filter(m => m.voorraad > 1);
  const neerslagSom=maanden.reduce((s,m)=>s+m.neerslag,0),waterSom=maanden.reduce((s,m)=>s+m.water,0),opslag=maanden.at(-1).voorraad-maanden[0].beginvoorraad;
  if(![neerslagSom,waterSom,opslag].every(Number.isFinite))throw new RangeError('maandgegevens te groot voor het model');
  return {maanden, opties: o, balans:{neerslag:neerslagSom,water:waterSom,opslag,residu:neerslagSom-waterSom-opslag}, samenvatting: {
    piek: piek.voorraad, piekMaand: piek.maand,
    sneeuwmaanden: metSneeuw.length,
    blijvend: maanden.every(m => m.voorraad > 1),
    smeltPiekMaand: maanden.reduce((a, b) => b.smelt > a.smelt ? b : a).maand,
    sneeuwJaar: maanden.reduce((s, m) => s + m.sneeuwval, 0),
    smeltJaar: maanden.reduce((s, m) => s + m.smelt, 0)
  }};
}
