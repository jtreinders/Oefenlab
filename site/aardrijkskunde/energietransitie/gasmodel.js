import { INVOER } from './gasdata.js';
export const STERK = 9.5, BASIS = 30;   // gewone gasprijs in euro per MWh; bij 10% tekort wordt de prijs ongeveer 2,6 keer zo hoog
export const LNGWERELD = 560;            // wereldhandel in LNG, miljard m³ per jaar
/* Heel eenvoudig jaarmodel. k: jaar, rus, hormuz, vs, kou (aan of uit), sparen (%), bod (miljard m³ extra LNG), voorraad (% vol op 1 oktober). */
export function markt(k) {
  const b = INVOER[k.jaar], weg = {};
  if (k.rus === 'ja') weg.Rusland = b.rus;
  if (k.hormuz === 'ja') weg['LNG door Hormuz'] = Math.max(b.qatar, .2 * (b.vs + b.qatar + 45)); // Europa voelt het via de wereldmarkt, ook zonder eigen contract
  if (k.vs === 'ja') weg['LNG uit de VS'] = b.vs / 2;
  if (k.kou === 'ja') weg['strenge winter'] = .06 * b.vraag;
  const bij = { besparen: b.vraag * k.sparen / 100, 'LNG wegkopen': k.bod, voorraad: (k.voorraad - 90) * 1 };
  const som = o => Object.values(o).reduce((s, v) => s + v, 0), tekort = som(weg) - som(bij), deel = tekort / b.vraag;
  const gas = Math.min(250, BASIS * Math.exp(STERK * Math.max(-.08, deel))); // hoger rekent het model niet: dan wordt gas verdeeld
 
  return { weg, bij, tekort, deel, gas, stroom: gas / .5 + 28 }; // gascentrale: 50% rendement, plus 28 euro voor CO2-rechten
}
