/* Videometen – rekenen met gemeten punten. Geen DOM; getest in bronnen/tests/videometen.test.mjs.
   Een punt is {i: beeldje, x, y} in pixels; y loopt in beeld omlaag, in de uitkomst omhoog. */
export const afstand = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
/** Punten in seconden en meters, gerekend vanaf het eerste punt. pxm = pixels per meter. */
export function naarMeter(punten, pxm, fps) {
  const p = [...punten].sort((a, b) => a.i - b.i); if (!p.length || !(pxm > 0) || !(fps > 0)) return [];
  const o = p[0], uit = p.map(q => ({i: q.i, t: (q.i - o.i) / fps, x: (q.x - o.x) / pxm, y: (o.y - q.y) / pxm}));
  uit.forEach((q, n) => { const a = uit[n - 1], b = uit[n + 1]; if (a && b) { q.vx = (b.x - a.x) / (b.t - a.t); q.vy = (b.y - a.y) / (b.t - a.t); } });   // snelheid uit het punt ervoor en het punt erna
  return uit;
}
/** Beste rechte lijn door punten [t, waarde]: {a: steilheid, b: beginwaarde}. */
export function rechte(p) {
  const n = p.length; if (n < 2) return null;
  const mt = p.reduce((s, q) => s + q[0], 0) / n, my = p.reduce((s, q) => s + q[1], 0) / n, d = p.reduce((s, q) => s + (q[0] - mt) ** 2, 0); if (!d) return null;
  const a = p.reduce((s, q) => s + (q[0] - mt) * (q[1] - my), 0) / d; return {a, b: my - a * mt};
}
/** Voorbeeldfilms: plaats van de bal in meters (y omhoog) op tijd t. 200 pixels is 1 meter. */
export const FILMS = {
  worp: {naam: 'Een bal rolt van een tafel', fps: 25, n: 15, pxm: 200, plaats: t => ({x: .35 + 2.4 * t, y: 1.62 - .5 * 9.81 * t * t})},
  kar: {naam: 'Een karretje trekt op', fps: 25, n: 51, pxm: 200, plaats: t => ({x: .3 + .5 * 1.2 * t * t, y: .32})}
};
