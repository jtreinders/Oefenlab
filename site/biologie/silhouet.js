/* =====================================================================
   silhouet.js – diersilhouetten in het canvas en in de hulpbeelden.
   De vormen staan in silhouet-data.js (PhyloPic, CC0 of publiek domein).
     sil(g, 'kat', x, y, hoogte, { kleur, breed, spiegel, hoek, rand })
       x, y = het midden van de onderkant. `breed` begrenst de breedte.
     silMaat('kat', hoogte, breed) → { w, h, s }
     silSvg('kat', x, y, hoogte, { kleur, breed, spiegel }) → svg-tekst
     SILLIJST(namen) → regels voor de bronnenlijst
   ===================================================================== */
import { SIL, SILBRON } from './silhouet-data.js';

const PAD = {};
export const heeftSil = n => !!SIL[n];
export function silMaat(n, hoog, breed = 1e9) { const q = SIL[n], s = Math.min(hoog / q.h, breed / q.w); return { w: q.w * s, h: q.h * s, s }; }
export function sil(g, n, x, y, hoog, o = {}) {
  const q = SIL[n]; if (!q) throw new Error(`Geen silhouet: ${n}`);
  const { s, w, h } = silMaat(n, hoog, o.breed), c = g.ctx, kleur = o.kleur || '#33475b';
  if (typeof Path2D === 'undefined') return { w, h };
  c.save(); c.translate(x, y - h / 2); if (o.hoek) c.rotate(o.hoek); c.scale(o.spiegel ? -s : s, s); c.translate(-q.w / 2, -q.h / 2);
  const p = PAD[n] ??= new Path2D(q.d); c.fillStyle = kleur; c.fill(p, 'evenodd');
  if (o.rand) { c.strokeStyle = o.rand; c.lineWidth = (o.dik || 1.6) / s; c.lineJoin = 'round'; c.stroke(p); }
  c.restore(); return { w, h };
}
export function silSvg(n, x, y, hoog, o = {}) {
  const q = SIL[n], { s, w } = silMaat(n, hoog, o.breed), r = v => +v.toFixed(3), sx = o.spiegel ? -s : s;
  return `<path transform="translate(${r(x + (o.spiegel ? w / 2 : -w / 2))} ${r(y - q.h * s)}) scale(${r(sx)} ${r(s)})" d="${q.d}" fill="${o.kleur || '#33475b'}" fill-rule="evenodd"${o.v !== undefined ? ` opacity="${r(o.v)}"` : ''}/>`;
}
const URLS = { CC0: 'https://creativecommons.org/publicdomain/zero/1.0/', 'publiek domein': 'https://creativecommons.org/publicdomain/mark/1.0/' };
export const SILLIJST = namen => Object.fromEntries(namen.map(n => { const [soort, maker, lic, id] = SILBRON[n]; return [`sil_${n}`, { titel: `Silhouet ${soort}`, maker: `${maker}, PhyloPic`, licentie: lic, licentieUrl: URLS[lic], bron: `https://www.phylopic.org/images/${id}`, bewerking: 'nagetrokken, verkleind en gekleurd' }]; }));
