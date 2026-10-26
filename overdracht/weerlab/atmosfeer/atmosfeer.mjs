/** Weerlab 2b stap 4: uitsluitend decoratief atmosferisch perspectief.
 * Geen terrein, wolken, neerslag, sneeuwgrens of modelwaarden berekenen.
 * Teken vóór de modelgebonden lagen; alle invoer is visueel/schematisch.
 */
export function tekenAtmosfeer(ctx, {breedte = 960, hoogte = 520, zon = true, nevel = 0.22, horizon = 0.68} = {}) {
  if (!ctx || !Number.isFinite(breedte) || !Number.isFinite(hoogte) || breedte <= 0 || hoogte <= 0) throw new RangeError("Ongeldige canvasmaat");
  const mist = Math.max(0, Math.min(0.4, Number.isFinite(nevel) ? nevel : 0));
  const hy = hoogte * Math.max(0.45, Math.min(0.86, Number.isFinite(horizon) ? horizon : 0.68));
  ctx.save();
  try {
    const lucht = ctx.createLinearGradient(0, 0, 0, hy);
    lucht.addColorStop(0, "#82b8cf");
    lucht.addColorStop(0.52, "#c3dce0");
    lucht.addColorStop(1, "#eef0e5");
    ctx.fillStyle = lucht;
    ctx.fillRect(0, 0, breedte, hoogte);
    if (zon) {
      const sx = breedte * 0.18, sy = hoogte * 0.19, straal = Math.min(breedte, hoogte) * 0.09;
      const gloed = ctx.createRadialGradient(sx, sy, straal * 0.25, sx, sy, straal * 3.7);
      gloed.addColorStop(0, "#fff6d6b0");
      gloed.addColorStop(0.35, "#ffe9bd45");
      gloed.addColorStop(1, "#fff1ce00");
      ctx.fillStyle = gloed;
      ctx.beginPath(); ctx.arc(sx, sy, straal * 3.7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff5d6";
      ctx.beginPath(); ctx.arc(sx, sy, straal, 0, Math.PI * 2); ctx.fill();
    }
    // Alleen een diffuse horizon; geen extra bergprofiel dat het model tegenspreekt.
    const waas = ctx.createLinearGradient(0, hy - hoogte * 0.18, 0, hy + hoogte * 0.08);
    waas.addColorStop(0, "#f6f5e600");
    waas.addColorStop(0.7, `rgba(238,242,234,${mist})`);
    waas.addColorStop(1, "#eef2ea00");
    ctx.fillStyle = waas;
    ctx.fillRect(0, hy - hoogte * 0.18, breedte, hoogte * 0.26);
  } finally { ctx.restore(); }
}
