/* Detail achter de spleten: golven uit beide spleten en het verschil in weglengte naar een gekozen punt.
   Het beeld toont de kansgolf (het reële deel op tijd t), niet de baan van een deeltje.
   De verhouding λ : d is schematisch, het verschil in weglengte in golflengtes is echt. */
import { kleuren, lijn, tekenvlak, tekst, getal } from './beeld.js';

export const LPX = 9, AFSTAND = 78;            // golflengte en spleetafstand in het beeld bij λ = 500 nm en d = 0,5 mm
/** Verschil in weglengte in golflengtes op plaats y (mm), voor een scherm ver weg. */
export const wegverschil = (y, p) => p.d * y / (p.L * 1000) / (p.lambda * 1e-6);
/** Golflengte en spleetafstand in beeldpunten. */
export const maten = p => ({ l: LPX * p.lambda / 500, d: AFSTAND * (.45 + .55 * p.d / .5) });
/** Hoogte op het scherm (px boven het midden) waar het wegverschil m golflengtes is; null als dat buiten het beeld valt. */
export function hoogteBij(m, { l, d }, X, half) {
  const verschil = y => (Math.hypot(X, y + d / 2) - Math.hypot(X, y - d / 2)) / l;
  if (Math.abs(m) > verschil(half)) return null;
  let a = -half, b = half;
  for (let i = 0; i < 40; i++) { const c = (a + b) / 2; if (verschil(c) < m) a = c; else b = c; }
  return (a + b) / 2;
}
export function oordeel(m) {
  const rest = Math.abs(m - Math.round(m));
  return rest < .12 ? 'versterken elkaar' : rest > .38 ? 'doven elkaar uit' : 'versterken elkaar deels';
}

export function maakGolfbeeld(node) {
  let buffer, bctx, beeld, sleutel, r1, r2, demp1, demp2;
  return function teken(p, t, y) {
    const vlak = tekenvlak(node, 196);
    if (!vlak) return;
    const { ctx, w, h } = vlak, H = h - 44, x0 = 34, X = w - 34 - x0, mid = H / 2 + 20, half = H / 2, M = maten(p), stap = 2;
    const bw = Math.floor(X / stap), bh = Math.floor(H / stap), nieuw = [bw, bh, M.l, M.d, p.modus].join();
    const een = p.modus === 'een', pad = p.modus === 'pad', d = een ? 0 : M.d;
    if (nieuw !== sleutel) {
      sleutel = nieuw; buffer = document.createElement('canvas'); buffer.width = bw; buffer.height = bh; bctx = buffer.getContext('2d'); beeld = bctx.createImageData(bw, bh);
      [r1, r2, demp1, demp2] = [0, 0, 0, 0].map(() => new Float32Array(bw * bh));
      for (let j = 0, i = 0; j < bh; j++) for (let k = 0; k < bw; k++, i++) {
        const x = (k + .5) * stap, v = half - (j + .5) * stap;
        r1[i] = Math.hypot(x, v - d / 2); r2[i] = Math.hypot(x, v + d / 2); demp1[i] = Math.min(1, 3.4 / Math.sqrt(r1[i] / 4 + 1)); demp2[i] = Math.min(1, 3.4 / Math.sqrt(r2[i] / 4 + 1));
      }
    }
    const k = 2 * Math.PI / M.l, w0 = 2 * Math.PI * t * .9, D = beeld.data;
    for (let i = 0, q = 0; i < r1.length; i++, q += 4) {
      const a = Math.cos(k * r1[i] - w0) * demp1[i], b = een ? 0 : Math.cos(k * r2[i] - w0) * demp2[i];
      // padinformatie: twee losse kansgolven, dus geen optelling
      if (pad) { const A = Math.max(0, a), B = Math.max(0, b); D[q] = 247 - 210 * B; D[q + 1] = 250 - 90 * A - 100 * B; D[q + 2] = 255 - 200 * A - 40 * B; }
      else { const s = een ? a : (a + b) / 2, z = Math.min(1, Math.abs(s)); if (s > 0) { D[q] = 247 - 216 * z; D[q + 1] = 250 - 155 * z; D[q + 2] = 255 - 119 * z; } else { D[q] = 247 - 10 * z; D[q + 1] = 250 - 150 * z; D[q + 2] = 255 - 215 * z; } }
      D[q + 3] = 255;
    }
    bctx.putImageData(beeld, 0, 0); ctx.drawImage(buffer, x0, 20, X, H);
    ctx.fillStyle = kleuren.inkt; ctx.fillRect(x0 - 6, 20, 6, H); ctx.fillRect(x0 + X, 20, 4, H);
    ctx.fillStyle = kleuren.achtergrond; for (const z of een ? [0] : [-1, 1]) ctx.fillRect(x0 - 6, mid + z * d / 2 - 4, 6, 8);
    if (pad) { ctx.fillStyle = kleuren.groen; for (const z of [-1, 1]) ctx.fillRect(x0 + 2, mid + z * d / 2 - 3, 6, 6); }
    ctx.font = '700 14px "Atkinson Hyperlegible", sans-serif';
    tekst(ctx, een ? 'Kansgolf uit één spleet' : 'Kansgolven uit twee spleten', x0 - 6, 9);
    const regel = h - 11;
    if (een) { tekst(ctx, 'Eén golf: er is niets om mee op te tellen.', x0 - 6, regel); return; }
    if (pad) { tekst(ctx, 'Bekend pad: je telt de kansen op, niet de golven.', x0 - 6, regel); return; }
    const m = wegverschil(y, p), v = hoogteBij(m, M, X, half - 4);
    if (v === null) { tekst(ctx, 'Dit punt valt buiten beeld. Kies dichter bij 0.', x0 - 6, regel); return; }
    const py = mid - v;
    for (const [z, kl] of [[-1, kleuren.oranje], [1, kleuren.paars]]) { ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x0, mid + z * d / 2); ctx.lineTo(x0 + X, py); ctx.stroke(); lijn(ctx, x0, mid + z * d / 2, x0 + X, py, kl, 2.4); }
    ctx.fillStyle = kleuren.groen; ctx.beginPath(); ctx.arc(x0 + X + 2, py, 7, 0, 2 * Math.PI); ctx.fill();
    tekst(ctx, `Wegverschil ${getal(Math.abs(m))} λ: ze ${oordeel(m)}.`, x0 - 6, regel);
  };
}
