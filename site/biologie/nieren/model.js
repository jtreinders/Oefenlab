/* =====================================================================
   Nieren – rekenmodellen (geen DOM). Onderwijsmodellen: de verhoudingen
   kloppen, de getallen zijn geen medische waarden.
   Getest met: node --test bronnen/tests/nieren.test.mjs
   ===================================================================== */
const klem = (x, a, b) => Math.max(a, Math.min(b, x));

/** Eén dag in beide nieren samen.
    adh, aldo: 0 (geen) tot 1 (maximaal), 0,5 is gewoon; druk: 1 is gewoon; glucose in mmol/L; lek: filter laat eiwit door;
    pil: plaspil remt het zouttransport in de lis van Henle. Volume in liter, osmolariteit in mosmol/L. */
export function nier({ adh = .5, aldo = .5, druk = 1, glucose = 5, lek = false, pil = false } = {}) {
  const voor = 180 * klem((druk - .4) / .6, 0, 1.5);
  const gFilter = voor * glucose, gUit = Math.max(0, gFilter - 1800);              // mmol per dag; terugresorptie is maximaal 1800
  const zout = voor > 0 ? (pil ? 900 : 300) * (1.6 - 1.2 * aldo) * Math.min(1.3, voor / 180) : 0, ureum = voor > 0 ? 300 * Math.min(1, voor / 90) : 0;
  const top = pil ? 400 : 1200, osm = 60 + (top - 60) * Math.pow(klem(adh, 0, 1), 1.25), stof = zout + ureum + gUit, urine = stof / osm;
  const p = voor > 0 ? urine / voor * 100 : 0, dist = Math.max(5, p * 1.15), lis = Math.max(15, dist * 1.1);
  return {
    voor, urine, osm, zout, ureum, glucose: gUit, stof, top, eiwit: lek ? 10 : 0,
    volume: [100, 33 + (lis > 20 ? lis - 15 : 0) * .8, lis, lis, dist, p],          // % na kapsel, 1e buisje, dalend, stijgend, 2e buisje, verzamelbuisje
    osmo: [300, 300, top, pil ? 280 : 100, pil ? 290 : 100, osm]
  };
}
/** Filter: netto druk in kPa = bloeddruk in de glomerulus − druk in het kapsel − colloïd-osmotische druk. */
export const mpa = osm => osm * .00258;   // osmotische waarde in 10⁶ Pa bij 37 °C (Binas 85C: schors 0,8 en diepste merg 3,1)
export const filter = ({ bloed = 7.3, kapsel = 2, cod = 3.3 } = {}) => bloed - kapsel - cod;

/** Uitwisseling tussen twee stromen. mee = zelfde richting. Geeft {x, a, b} met a van 100 omlaag en b van 0 omhoog. */
export function stroom(mee, k = 5, n = 60) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = i / n; if (mee) { const e = Math.exp(-2 * k * x); return { x, a: 50 + 50 * e, b: 50 - 50 * e }; }
    const a = 100 * (1 - k * x / (1 + k)); return { x, a, b: a - 100 / (1 + k) };
  });
}
