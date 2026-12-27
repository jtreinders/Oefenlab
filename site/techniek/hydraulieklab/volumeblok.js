/* Eén blok vloeistof door een buis die wijder of nauwer wordt. Gebruikt door Hydrauliek (krik) en Pompen (continuïteit).
   Hoogte in beeld = doorsnede, lengte in beeld = lengte. De getekende oppervlakte is dus het volume, en die blijft gelijk. */
import { INKT, VAK, DONKER, f1, komma, tekst, maat, maak } from '../mechanismenlab/animatiebasis.js';

/** a1, a2 in cm²; l1 in cm. De lengte na de overgang wordt niet ingevuld: ze volgt uit het gelijke volume. */
export const lengteNa = ({ a1, l1, a2 }) => a1 * l1 / a2;
export function volumeblok({ a1, l1, a2, perCm2, perCm, kleur, naam, teksten, eenheid = l => `${komma(l, 0)} cm` }) {
  const l2 = lengteNa({ a1, l1, a2 }), J = l1 > l2 ? 40 + l1 * perCm + 30 : 46 + l1 * perCm + 20, y = 92;
  return Object.assign(maak({
    hoogte: 196, naam, teksten,
    teken(p, k) {
      const u = k(1), h1 = a1 * perCm2, h2 = a2 * perCm2, b1 = l1 * perCm * (1 - u), b2 = l2 * perCm * u;
      let s = `<g data-blok><rect x="${f1(J - b1)}" y="${f1(y - h1 / 2)}" width="${f1(b1)}" height="${f1(h1)}" fill="${kleur}"/><rect x="${f1(J)}" y="${f1(y - h2 / 2)}" width="${f1(b2)}" height="${f1(h2)}" fill="${kleur}"/></g>`;
      s += `<path d="M8 ${f1(y - h1 / 2)}H${f1(J)}V${f1(y - h2 / 2)}H352M8 ${f1(y + h1 / 2)}H${f1(J)}V${f1(y + h2 / 2)}H352" fill="none" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
      s += tekst(10, y - Math.max(h1, h2) / 2 - 12, `${a1} cm²`, { a: 'start', b: 1, k: VAK }) + tekst(350, y - Math.max(h1, h2) / 2 - 12, `${a2} cm²`, { a: 'end', b: 1, k: VAK });
      const yy = y + Math.max(h1, h2) / 2 + 16;
      if (u < .02) s += maat(J - l1 * perCm, J, yy, eenheid(l1), true, DONKER);
      if (u > .98) s += maat(J, J + l2 * perCm, yy, eenheid(l2), true, DONKER);
      return s;
    }
  }), { l2, volume: a1 * l1 });
}
