// Afstand over de bol tussen twee punten [lengtegraad, breedtegraad], in kilometer.
const rad = g => g * Math.PI / 180;
export function afstand([a, b], [c, d]) { const h = Math.sin(rad(d - b) / 2) ** 2 + Math.cos(rad(b)) * Math.cos(rad(d)) * Math.sin(rad(c - a) / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(h)); }
export const lengte = route => route.slice(1).reduce((s, p, i) => s + afstand(route[i], p), 0);

// Een stad met 1000 telefoons in gebruik. Eén telefoon kost 1 portie metaal.
// Per jaar gaan 1000 / levensduur telefoons kapot. Een deel wordt ingezameld; daarvan komt 90% van het metaal terug.
export const TERUG = .9;
export function kring({ jaren, inzamel }) {
  const nodig = 1000 / jaren, terug = nodig * inzamel / 100 * TERUG;
  return { nodig, terug, mijn: nodig - terug, weg: nodig - terug };
}
