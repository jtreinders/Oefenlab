/* Het contact tijdens een botsing, sterk vertraagd getoond.
   tau loopt van 0 (eerste aanraking) naar 1 (los van elkaar).
   De kracht is een halve sinus: eerst indrukken (tau < 0,5), daarna terugveren met een factor e.
   Zuivere functies: het beeld tekent wat hier wordt uitgerekend. */

const grens = (x, a, b) => Math.min(b, Math.max(a, x));

/** Welk deel van de stoot is al overgedragen? Loopt van 0 naar 1. */
export function deelStoot(tau, e = 1) {
  const c = Math.cos(Math.PI * grens(tau, 0, 1));
  return (1 - (c > 0 ? c : e * c)) / (1 + e);
}

/** Indrukking van de veer of het klittenband: 0 = vrij, 1 = het meest ingedrukt. Bij e < 1 blijft een deel over. */
export function indrukking(tau, e = 1) {
  const s = Math.sin(Math.PI * grens(tau, 0, 1));
  return tau < 0.5 ? s : 1 - e * (1 - s);
}

/** Terugkaatsfactor uit de snelheden vóór en na. */
export function restitutie(v1, v2, u1, u2) {
  return v1 === v2 ? 1 : grens((u2 - u1) / (v1 - v2), 0, 1);
}

/** Twee karretjes tijdens het contact: snelheden, impulsen en energie op tijdstip tau. */
export function botsing(m1, v1, m2, v2, u1, u2, tau) {
  const e = restitutie(v1, v2, u1, u2), s = deelStoot(tau, e);
  const w1 = v1 + (u1 - v1) * s, w2 = v2 + (u2 - v2) * s;
  const E0 = (m1 * v1 * v1 + m2 * v2 * v2) / 2, Ek = (m1 * w1 * w1 + m2 * w2 * w2) / 2;
  return { e, v1: w1, v2: w2, p1: m1 * w1, p2: m2 * w2, Ek, Eweg: Math.max(0, E0 - Ek), in: indrukking(tau, e) };
}

/** Een ingedrukte veer die twee karretjes uit elkaar duwt. v = deel van de eindsnelheid, in = indrukking. */
export function ontspannen(tau) {
  const h = Math.PI / 2 * grens(tau, 0, 1);
  return { v: Math.sin(h), in: Math.cos(h) };
}

/** Verplaatsing van de bal tijdens de stoot, als deel van de grootste indeuking (0 tot 1). */
export function indeuking(tau, vIn, vUit) {
  const plek = t => vIn * t - (vIn + vUit) * (t - Math.sin(Math.PI * t) / Math.PI) / 2;
  let max = 0;
  for (let k = 1; k <= 100; k++) max = Math.max(max, plek(k / 100));
  return max > 0 ? Math.max(0, plek(grens(tau, 0, 1)) / max) : 0;
}
