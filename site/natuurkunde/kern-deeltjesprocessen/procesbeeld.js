/* Kern- en deeltjesprocessen: een kern opbouwen uit losse nucleonen, en een proces dat echt gebeurt.
   De eerste functies rekenen alleen; teken… zet de stand op het canvas. */
export const BOUW = 2.6;     // seconden om een kern op te bouwen
export const PROCES = 5;     // seconden per herhaling van een proces
const GULDEN = Math.PI * (3 - Math.sqrt(5)), zacht = x => x * x * (3 - 2 * x), klem = x => Math.max(0, Math.min(1, x));
/** Nucleonen op tijd t. Plaats in straal van de kern: |p| ≤ 1 is in de kern. f = welk deel al gebonden is. */
export function kernOpbouw(Z, A, t) {
  const n = [];
  for (let i = 0; i < A; i++) { const r = Math.sqrt((i + 0.5) / A), h = i * GULDEN, u = zacht(klem((t / BOUW) * 1.6 - 0.6 * i / A)), los = 1.5 + 0.9 * ((i * 7) % 11) / 11;
    n.push({ proton: Math.floor((i + 1) * Z / A) > Math.floor(i * Z / A), x: Math.cos(h) * (los + (r - los) * u), y: Math.sin(h) * (los + (r - los) * u), u }); }
  return { n, f: n.reduce((s, q) => s + q.u, 0) / A };
}
/** Deeltjes van een proces op tijd t. x loopt van −1 (links) via 0 (het knooppunt) naar 1. Een verboden proces gaat niet verder dan het knooppunt. */
export function procesStand(L, R, ok, t, massa) {
  const s = t % PROCES, uit = [], waaier = (i, n) => n === 1 ? 0 : (i / (n - 1) - 0.5) * 2;
  if (s < 1.7 || !ok) L.forEach((id, i) => { const u = klem(s / 1.7); uit.push({ id, x: -(1 - u) * 0.95, y: waaier(i, L.length) * 0.6 * (1 - u), in: true }); });
  if (s >= 1.7 && ok) R.forEach((id, i) => { const u = klem((s - 1.7) / 2.4) * (massa(id) > 100 ? 0.45 : 0.95); uit.push({ id, x: u, y: waaier(i, R.length) * 0.85 * u, in: false }); });
  return { deeltjes: uit, flits: s >= 1.7 && s < 2.2 ? (s - 1.7) / 0.5 : null, stop: !ok && s >= 1.7 };
}
export function tekenKernOpbouw(ctx, vak, b, t, { tekst, fmt, K }) {
  const { n, f } = kernOpbouw(b.Z, b.A, t), hk = vak.h - 44, cx = vak.x + vak.w / 2, cy = vak.y + hk / 2, r = Math.max(1.6, Math.min(9, Math.min(hk, vak.w) * 0.19 / Math.sqrt(b.A))), R = r * Math.sqrt(b.A) * 1.08;
  ctx.save(); ctx.beginPath(); ctx.rect(vak.x, vak.y, vak.w, vak.h); ctx.fillStyle = '#f8fafc'; ctx.fill(); ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1; ctx.stroke(); ctx.clip();
  if (f > 0.55 && f < 1) for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.arc(cx, cy, R * (1 + (f - 0.55) * 4 + k * 0.5), 0, 7); ctx.strokeStyle = `rgba(234,179,8,${((1 - f) * 1.8).toFixed(2)})`; ctx.lineWidth = 4; ctx.stroke(); }   // de energie die vrijkomt
  for (const q of n) { ctx.beginPath(); ctx.arc(cx + q.x * R, cy + q.y * R, r, 0, 7); ctx.fillStyle = q.proton ? '#dc2626' : '#94a3b8'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.8; ctx.stroke(); }
  ctx.restore();
  tekst(f < 1 ? `losse deeltjes: ${fmt(b.mLos, 6)} u` : `kern: ${fmt(b.mKern, 6)} u`, cx, vak.y + vak.h - 26, { uitlijn: 'center', grootte: 14 });
  tekst(f < 1 ? 'ze binden: er komt energie vrij' : `${fmt(b.dm, 4)} u lichter dan los`, cx, vak.y + vak.h - 8, { uitlijn: 'center', grootte: 13, kleur: K.vak });
}
export function tekenProces(ctx, vak, d, t, { tekst, K, sym, massa }) {
  const s = procesStand(d.L, d.R, d.ok, t, massa), cx = vak.x + vak.w / 2, cy = vak.y + vak.h / 2, kx = vak.w / 2 - 20, ky = vak.h / 2 - 20;
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(vak.x, vak.y, vak.w, vak.h); ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1; ctx.strokeRect(vak.x, vak.y, vak.w, vak.h);
  if (s.flits != null) { ctx.beginPath(); ctx.arc(cx, cy, 10 + s.flits * 34, 0, 7); ctx.strokeStyle = d.ok ? `rgba(234,179,8,${1 - s.flits})` : `rgba(179,38,30,${1 - s.flits})`; ctx.lineWidth = 5; ctx.stroke(); }
  for (const q of s.deeltjes) { const x = cx + q.x * kx, y = cy + q.y * ky, m = massa(q.id), r = m > 100 ? 16 : 13;
    if (!q.in) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.setLineDash(m === 0 ? [4, 4] : []); ctx.stroke(); ctx.setLineDash([]); }
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = m > 100 ? '#fdba74' : m === 0 ? '#fde68a' : '#93c5fd'; ctx.fill(); ctx.strokeStyle = K.ink; ctx.lineWidth = 1.4; ctx.stroke();
    if (!(s.stop && d.L.length > 1)) tekst(sym(q.id), x, y + 5, { uitlijn: 'center', grootte: 14 }); }
  if (s.stop) { ctx.strokeStyle = K.rood; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 22, cy - 22); ctx.lineTo(cx + 22, cy + 22); ctx.moveTo(cx + 22, cy - 22); ctx.lineTo(cx - 22, cy + 22); ctx.stroke(); ctx.lineCap = 'butt'; tekst('gebeurt niet', cx + 34, cy + 5, { grootte: 14, kleur: K.rood }); }
}
