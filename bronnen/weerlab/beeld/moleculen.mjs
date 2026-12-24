// A5 — tekent de toestand uit kern/moleculen.mjs op een canvas. Verandert niets aan het model.
// Tekenstijl van het watermolecuul zoals in gedeeld/deeltjes.js: rood (zuurstof) met twee witte bolletjes (waterstof).
import { B, H, OPPERVLAK, PROCESSEN, bindingen } from '../kern/moleculen.mjs';

export const LAAGNAAM = { gas: 'lucht met waterdamp', vloeibaar: 'vloeibaar water', vast: 'ijs' };

export function maakDoek(canvas) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = B * dpr; canvas.height = H * dpr;
  const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
  return ctx;
}

function water(ctx, m, vervaagd) {
  ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.a);
  ctx.globalAlpha = vervaagd ? 0.85 : 1;
  for (const h of [-0.91, 0.91]) {                       // twee H'tjes, ongeveer 104° uit elkaar
    ctx.beginPath(); ctx.arc(Math.cos(h) * 7.5, Math.sin(h) * 7.5, 3.6, 0, 6.283);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = '#475569'; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, 6.283); ctx.fillStyle = '#d63a31'; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = '#7f1d1d'; ctx.stroke();
  ctx.restore();
}

export function tekenMoleculen(ctx, t) {
  const p = PROCESSEN[t.proces];
  ctx.clearRect(0, 0, B, H);
  // bovenlaag
  ctx.fillStyle = p.boven === 'gas' ? '#f3f8fc' : '#d3e8f6'; ctx.fillRect(0, 0, B, H);
  // onderlaag
  if (p.onder === 'vloeibaar') {
    ctx.fillStyle = '#c3def2'; ctx.fillRect(0, OPPERVLAK, B, H - OPPERVLAK);
    ctx.strokeStyle = '#5b8fb9'; ctx.lineWidth = 2; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(0, OPPERVLAK); ctx.lineTo(B, OPPERVLAK); ctx.stroke();
  } else {
    // Alleen kleuren waar echt moleculen vastzitten.
    ctx.fillStyle = p.boven === 'gas' ? '#d9e8f3' : '#f4f9fc';
    for (const s of t.plekken) if (s.m && s.m.fase === 'vast') ctx.fillRect(s.x - 16.5, s.y - 12.5, 33, s.rij === 0 ? H - s.y + 12.5 : 25);
    ctx.strokeStyle = '#8fb4d0'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 4]);
    for (const [a, b] of bindingen(t)) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    ctx.setLineDash([]);
  }
  for (const m of t.M) water(ctx, m, m.fase === 'gas');
}
