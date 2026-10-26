/** Canvas-primitieven in logische coördinaten. Elke publieke bouwsteen bewaart de context. */
export const palet = Object.freeze({
  water: "#267ca8",
  vegetatie: "#367a54",
  energie: "#cf8134",
  lucht: "#a8cedc",
  terrein: "#879477",
  grond: "#897c69",
  inkt: "#17383b",
});
export function random(seed = 1) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}
export function lokaal(c, { x = 0, y = 0, schaal = 1 } = {}, teken) {
  c.save();
  try {
    c.translate(x, y);
    c.scale(schaal, schaal);
    teken();
  } finally {
    c.restore();
  }
}
export function pad(c, p, kleur, breedte = 0) {
  if (!p.length) return;
  c.beginPath();
  p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (breedte) {
    c.strokeStyle = kleur;
    c.lineWidth = breedte;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.stroke();
  } else {
    c.closePath();
    c.fillStyle = kleur;
    c.fill();
  }
}
export function ovaal(c, x, y, rx, ry, kleur) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = kleur;
  c.fill();
}
export function verloop(c, x, y, xx, yy, stops) {
  const g = c.createLinearGradient(x, y, xx, yy);
  stops.forEach(([t, k]) => g.addColorStop(t, k));
  return g;
}
export function canvasKader(canvas, w, h) {
  const c = canvas.getContext("2d");
  if (!c) return null;
  const d = Math.min(globalThis.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * d);
  canvas.height = Math.round(h * d);
  c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
  return c;
}
