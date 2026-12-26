// Een land op ware vorm, met daaroverheen hetzelfde land zoals het zou moeten zijn om genoeg natuur te hebben.
import { VORM } from './vormen.js';
import { lambert, ring } from './model.js';
const EUROPA = ['BEL', 'DEU', 'FRA', 'GRC', 'ITA', 'NLD', 'NOR', 'POL', 'ROU', 'ESP', 'GBR', 'SWE', 'CHE', 'TUR'];
const klaar = {};
export async function laad(code) {
  if (klaar[code]) return klaar[code];
  const m = EUROPA.includes(code) ? await import('../topografie/data-europa.js') : await import('../topografie/data-wereld.js');
  const ringen = VORM[code] || m.items.find(i => i.id === 'ld-' + code.toLowerCase()).geo.flat();
  const groot = ringen.reduce((a, b) => b.length > a.length ? b : a), l0 = groot.map(p => p[0]).reduce((a, b) => a + b) / groot.length, b0 = groot.map(p => p[1]).reduce((a, b) => a + b) / groot.length;
  // eerst grof, daarna precies rond het zwaartepunt van het hele land
  let P = lambert([l0, b0]);
  const delen = ringen.map(q => ring(q.map(P))), som = delen.reduce((s, d) => s + d.opp, 0), mid = [0, 1].map(i => delen.reduce((s, d) => s + d.mid[i] * d.opp, 0) / som);
  const T = p => { const [x, y] = P(p); return [(x - mid[0]) * 6371, (y - mid[1]) * 6371]; };
  const vorm = ringen.map(q => q.map(T)), straal = Math.max(...vorm.flat().map(([x, y]) => Math.max(Math.abs(x) * .66, Math.abs(y))));
  const dichtbij = straal * 6;
  const land = m.land.flat().map(q => q.map(T)).filter(q => q.some(([x, y]) => Math.hypot(x, y) < dichtbij) || q.length > 400);
  const grens = m.grenzen.map(q => q.map(T)).filter(q => q.some(([x, y]) => Math.hypot(x, y) < dichtbij));
  return klaar[code] = { vorm, straal, land, grens, km2: som * 6371 ** 2 };
}
const d = (rs, dicht = true) => rs.map(q => 'M' + q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + (dicht ? 'Z' : '')).join('');
// keer: zoveel keer de oppervlakte; schat: de schatting van de leerling, als stippellijn
export function teken(k, { keer = null, schat = null, ruim = 1, naam }) {
  const h = k.straal * Math.sqrt(Math.max(1.6, ruim)) * 1.12, w = h * 1.5, lijn = h / 170, v = d(k.vorm);
  const kopie = (f, stijl) => `<path d="${v}" transform="scale(${Math.sqrt(f).toFixed(3)})" vector-effect="non-scaling-stroke" ${stijl}/>`;
  return `<svg class="landkaart" viewBox="${-w} ${-h} ${2 * w} ${2 * h}" role="img" aria-label="${naam}"><rect x="${-w}" y="${-h}" width="${2 * w}" height="${2 * h}" fill="#cfe0e8"/>
    <path d="${d(k.land)}" fill="#ece6d6" fill-rule="evenodd"/><path d="${d(k.grens, false)}" fill="none" stroke="#a99f8a" stroke-width="${lijn}"/>
    ${keer && keer >= 1 ? `<g class="groei">${kopie(keer, 'fill="#b3261e" fill-opacity=".3" stroke="#b3261e" stroke-width="2.5"')}</g>` : ''}<path d="${v}" fill="#7a5a12" stroke="#fff" stroke-width="${lijn}"/>
    ${keer && keer < 1 ? `<g class="groei">${kopie(keer, 'fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="2.5"')}</g>` : ''}${schat ? kopie(schat, 'fill="none" stroke="#111" stroke-width="2.5" stroke-dasharray="7 6"') : ''}</svg>`;
}
