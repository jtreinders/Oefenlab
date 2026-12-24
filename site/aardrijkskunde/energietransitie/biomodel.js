/* Biobrandstof: rekenen zonder scherm. Bronnen: besparing = typische waarden uit EU-richtlijn 2018/2001, bijlage V (zonder verandering van landgebruik);
   liter per hectare: FAO (2008); energie per liter: bijlage III van dezelfde richtlijn. */
export const FOSSIEL = 94;                      // gram CO2 per MJ brandstof uit aardolie, over de hele keten (zelfde richtlijn)
export const RIT = { km: 15000, mj: 2 };        // aanname: gewone auto, 15 000 km per jaar, 2 MJ per km (ongeveer 6 liter benzine per 100 km)
export const ZONKM = { kwh: .18, perHa: 900000 }; // aanname elektrische auto; zonnepark volgens het plan in dit lab: 1 MW per hectare, 900 kWh per kW
export const BIO = {
  aardolie: { naam: 'Diesel uit aardolie', gen: 0, spaart: 0 },
  koolzaad: { naam: 'Koolzaad', wordt: 'biodiesel', gen: 1, spaart: 52, liter: 1200, mj: 33, voedsel: true },
  biet: { naam: 'Suikerbiet', wordt: 'bio-ethanol', gen: 1, spaart: 67, liter: 5060, mj: 21, voedsel: true },
  vet: { naam: 'Gebruikt frituurvet', wordt: 'biodiesel', gen: 2, spaart: 88 },
  alg: { naam: 'Algen', wordt: 'biodiesel', gen: 3, spaart: null }
};
export const energie = RIT.km * RIT.mj;                                      // MJ per jaar
export const hectare = b => b.liter ? energie / (b.liter * b.mj) : 0;       // akker voor een jaar rijden
export const zonHectare = RIT.km * ZONKM.kwh / ZONKM.perHa;
export const uitstoot = b => b.spaart === null ? null : energie * FOSSIEL * (1 - b.spaart / 100) / 1e6; // ton CO2 per jaar
export const BOS = 250;                                                     // aanname: ton CO2 die vrijkomt als 1 hectare bos akker wordt
export const terugverdien = b => BOS * hectare(b) / (uitstoot(BIO.aardolie) - uitstoot(b)); // jaar
