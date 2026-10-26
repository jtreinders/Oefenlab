import { palet } from "./basis.mjs";
const stijlen = {
  water: [palet.water, ""],
  vegetatie: [palet.vegetatie, "9 4"],
  energie: [palet.energie, "2 7"],
  lucht: ["#466f80", "14 5 2 5"],
};
/** Scherpe SVG-laag. Dikte blijft in CSS-pixels; naam verplicht als tekst buiten SVG. */
export function procesPijl({
  soort = "water",
  punten = [],
  id = "pijl",
  breedte = 3,
} = {}) {
  if (!stijlen[soort]) throw new RangeError("Onbekend proces");
  if (!/^[a-z][a-z0-9-]*$/i.test(id)) throw new TypeError("Ongeldig marker-id");
  if (punten.some((p) => p.length !== 2 || p.some((n) => !Number.isFinite(n))))
    throw new TypeError("Ongeldige punten");
  const [kleur, dash] = stijlen[soort],
    d = punten.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${kleur}"/></marker></defs><path d="${d}" fill="none" stroke="${kleur}" stroke-width="${breedte}" stroke-dasharray="${dash}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" marker-end="url(#${id})"/>`;
}
