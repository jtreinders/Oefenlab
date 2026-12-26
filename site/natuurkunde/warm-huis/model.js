// Het warme huis: rekenregels. Bedragen en besparingen: Milieu Centraal, gemiddelde hoekwoning, prijspeil 2026 (afgerond).
export const GASPRIJS = 1.37, START = 1900, WINTERS = 6, BEGIN = 2500, SPAAR = 2000, STOOK = 2600;
export const M = {
  dak: { naam: 'Dakisolatie', kort: 'Dak', prijs: 6500, gas: 340, sub: 900, u: [2.5, .25], waar: 'het dak' },
  muur: { naam: 'Vulling voor de spouw', kort: 'Muren', prijs: 1800, gas: 400, sub: 450, u: [1.6, .45], waar: 'de muren' },
  glas: { naam: 'HR++ glas', kort: 'Ramen', prijs: 4700, gas: 260, sub: 550, u: [5.7, 1.2], waar: 'de ramen' },
  vloer: { naam: 'Vloerisolatie', kort: 'Vloer', prijs: 2240, gas: 130, sub: 275, u: [2.3, .27], waar: 'de vloer' },
  kier: { naam: 'Tochtstrips', kort: 'Kieren', prijs: 380, gas: 50, sub: 0, u: null, waar: 'de kieren van de voordeur' }
};
export const IDS = Object.keys(M);
export const nieuw = () => ({ jaar: 1, pot: BEGIN, heeft: {}, ditjaar: [], totaal: 0, log: [] });
export const gas = h => START - IDS.reduce((a, i) => a + (h[i] ? M[i].gas : 0), 0);
export const binnen = h => 16.5 + 4 * (START - gas(h)) / 1180; // hoe warm het voelt: spelgetal
export function koop(s, i) { if (s.heeft[i] || s.pot < M[i].prijs) return false; s.pot -= M[i].prijs; s.heeft[i] = s.jaar; s.ditjaar.push(i); return true; }
export function terug(s, i) { if (!s.ditjaar.includes(i)) return; s.pot += M[i].prijs; delete s.heeft[i]; s.ditjaar = s.ditjaar.filter(q => q !== i); }
export const subsidie = l => { const som = l.reduce((a, i) => a + M[i].sub, 0); return l.filter(i => M[i].sub).length > 1 ? som * 2 : som; };
export function winter(s, hv) { const g = gas(s.heeft), euro = Math.round(g * GASPRIJS), sub = hv ? subsidie(s.ditjaar) : 0, over = STOOK - euro; s.log.push({ jaar: s.jaar, g, euro, sub, over, nieuw: s.ditjaar }); s.totaal += g; s.pot += SPAAR + over + sub; s.ditjaar = []; s.jaar++; return s.log.at(-1); }
const cache = {};
export function beste(hv) { // slimste plan: alle volgordes proberen
  if (cache[hv]) return cache[hv]; let top = { totaal: 1e9 };
  const z = s => { if (s.jaar > WINTERS) { if (s.totaal < top.totaal) top = s; return; } const over = IDS.filter(i => !s.heeft[i]); for (let m = 0; m < 1 << over.length; m++) { const n = structuredClone(s); if (over.every((i, k) => !(m >> k & 1) || koop(n, i))) { winter(n, hv); z(n); } } };
  z(nieuw()); return cache[hv] = { totaal: top.totaal, plan: top.log.map(l => l.nieuw) };
}
/* Van dichtbij: warmteweerstand per laag in m²·K/W, zo gekozen dat 1/som de U-waarde uit de tabel geeft. */
export const LAGEN = {
  muur: { zonder: [['lucht', .13], ['steen', .12], ['spouw', .215], ['steen', .12], ['lucht', .04]], met: [['lucht', .13], ['steen', .12], ['spouw', 1.812], ['steen', .12], ['lucht', .04]] },
  glas: { zonder: [['lucht', .13], ['glas', .0054], ['lucht', .04]], met: [['lucht', .13], ['glas', .005], ['gas', .6533], ['glas', .005], ['lucht', .04]] }
};
export function doorsnede(deel, hoe, binnenT = 20, buitenT = 0) { // temperatuur na elke laag en de warmtestroom in watt per m²
  const l = LAGEN[deel][hoe], R = l.reduce((a, q) => a + q[1], 0), flux = (binnenT - buitenT) / R; let t = binnenT; return { u: 1 / R, flux, t: [binnenT, ...l.map(q => t -= flux * q[1])] };
}
