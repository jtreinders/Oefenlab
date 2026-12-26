// Rekenmodel van het stroomnet per uur. Eenheden: land GW en GWh, stad MW en MWh, huis kW en kWh.
import { WEEK } from './weken.js';
export const WEKEN = {
  zon: { naam: 'Zonnige week', kort: 'juni', dagen: ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'], wat: '15 tot en met 21 juni 2025', buren: 1, warm: .25 },
  wind: { naam: 'Week met veel wind', kort: 'december', dagen: ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'], wat: '16 tot en met 22 december 2024', buren: 1, warm: 1 },
  donker: { naam: 'Donker en windstil', kort: 'januari', dagen: ['wo', 'do', 'vr', 'za', 'zo', 'ma', 'di'], wat: '15 tot en met 21 januari 2025', buren: .6, warm: 1.5 }
};
export const CO2 = { gas: .4, kolen: .85 };   // kg per kWh, alleen het verbranden
export const HERKOMST = { water: ['waterkracht', 0], kern: ['kernenergie', 0], kolen: ['kolen', .85] };
// Kosten van nieuwbouw in miljard euro per GW (batterij: per GWh)
export const KOSTEN = { zon: .65, land: 1, zee: 2.7, kern: 8, gas: 1, kolen: 0, batterij: .18, h2: 3 };
const HUIS = [.3, .2, .2, .2, .2, .25, .5, .8, .7, .5, .4, .4, .5, .4, .35, .4, .6, 1, 1.2, 1.1, 1, .9, .7, .4]; // gewoon verbruik per uur, kW
export const STAD = 240 / 18000; // een stad met 240 000 inwoners, zo groot als Groningen

export function vraag(schaal, c, wk) {
  const w = WEEK[wk];
  if (schaal === 'land') return w.vraag.map(v => v * c.vraag / 100);
  if (schaal === 'stad') return w.vraag.map(v => v * 1000 * STAD);
  return w.vraag.map((_, i) => { const u = i % 24; return HUIS[u] * .62 + (c.pomp === 'ja' ? .75 * WEKEN[wk].warm * (u > 5 && u < 23 ? 1.15 : .7) : 0) + (c.auto === 'ja' && u >= 18 && u < 22 ? 1.5 : 0); });
}
/* Eén week doorrekenen. c: vermogens; volgorde: eerst zon, wind en kern, dan opslag, dan buitenland, dan gas en kolen. */
export function reken(schaal, c, wk) {
  const w = WEEK[wk], m = WEKEN[wk]; let v = vraag(schaal, c, wk);
  const groen = i => (c.zon || 0) * w.zon[i] + (c.land || 0) * w.land[i] + (c.zee || 0) * w.zee[i] + (c.kern || 0);
  if (c.slim === 'ja') { // 8% van het gebruik schuift binnen een dag van krappe naar ruime uren
    v = [...v]; for (let d = 0; d < 7; d++) { const u = [...Array(24).keys()].map(i => i + 24 * d).sort((a, b) => (v[b] - groen(b)) - (v[a] - groen(a))); let pot = 0; u.slice(0, 12).forEach(i => { const x = v[i] * .12; v[i] -= x; pot += x; }); u.slice(12).forEach(i => { v[i] += pot / 12; }); }
  }
  const E = c.batterij || 0, P = E / 4; let vol = E / 2; const H = c.h2 || 0, Hmax = H * 168; let hvol = Hmax * .7;
  const uit = []; let tekort = 0, uren = 0, co2 = 0, over = 0;
  for (let i = 0; i < 168; i++) {
    const r = { vraag: v[i], zon: (c.zon || 0) * w.zon[i], land: (c.land || 0) * w.land[i], zee: (c.zee || 0) * w.zee[i], kern: c.kern || 0, batterij: 0, h2: 0, buiten: 0, gas: 0, kolen: 0, tekort: 0, over: 0 };
    let n = r.zon + r.land + r.zee + r.kern - v[i];
    if (n > 0) { let x = Math.min(n, P, (E - vol) / .9); vol += x * .9; n -= x; x = Math.min(n, H, (Hmax - hvol) / .35); hvol += x * .35; n -= x; r.over = n; }
    else { n = -n; const pak = (k, max) => { const x = Math.max(0, Math.min(n, max)); r[k] = x; n -= x; };
      pak('batterij', Math.min(P, vol)); vol -= r.batterij; const bron = [['buiten', (c.buiten || 0) * (schaal === 'land' ? m.buren : 1)], ['gas', c.gas || 0], ['kolen', c.kolen || 0]];
      for (const [k, max] of bron) pak(k, max); pak('h2', Math.min(H, hvol)); hvol -= r.h2; r.tekort = n > .005 * v[i] ? n : 0; }
    r.vol = E ? vol / E : 0; r.hvol = Hmax ? hvol / Hmax : 0;
    tekort += r.tekort; if (r.tekort) uren++; over += r.over; co2 += r.gas * CO2.gas + r.kolen * CO2.kolen + r.buiten * (schaal === 'land' ? HERKOMST[c.vanwaar][1] : .25); uit.push(r);
  }
  return { uur: uit, uren, tekort, over, co2 };
}
export const kosten = (c, nu) => Object.keys(KOSTEN).reduce((s, k) => s + Math.max(0, (c[k] || 0) - (nu[k] || 0)) * KOSTEN[k], 0);
