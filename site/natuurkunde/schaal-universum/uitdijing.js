/* Uitdijing: licht van een ver stelsel reist naar ons terwijl de ruimte groeit.
   Alle plaatsen volgen uit kosmologie.js: a(t) voor de ruimte en de meebewegende afstand die het licht nog moet afleggen.
   De golf is niet op schaal met de afstanden; de verhouding tussen de golflengtes is wel echt. */
import { kosmologie } from './kosmologie.js';
export const ZMAX = 10;
const N = 240, klem = (x, a, b) => Math.max(a, Math.min(b, x));

/** Reis van het licht vanaf roodverschuiving z: gelijke stappen in tijd, van uitzending (q = 0) tot nu (q = 1). */
export function lichtreis(z) {
  z = klem(z, .001, ZMAX);
  const rij = Array.from({ length: N + 1 }, (_, i) => { const k = kosmologie(Math.expm1(Math.log1p(z) * (1 - i / N))); return { a: k.a, tijd: k.ageThen, rest: k.currentDistance }; });
  const begin = rij[0], eind = rij[N], D = begin.rest;
  return {
    z, D, op(q) {
      const tijd = begin.tijd + klem(q, 0, 1) * (eind.tijd - begin.tijd); let i = 0; while (i < N - 1 && rij[i + 1].tijd < tijd) i++;
      const f = klem((tijd - rij[i].tijd) / (rij[i + 1].tijd - rij[i].tijd || 1), 0, 1), tussen = k => rij[i][k] + (rij[i + 1][k] - rij[i][k]) * f, a = tussen('a');
      // afstanden als deel van de afstand nu; golflengte in nm
      return { tijd, a, stelsel: a, licht: a * tussen('rest') / D, golflengte: 500 * a / begin.a };
    }
  };
}
const kleur = l => { const s = [[500, [70, 190, 215]], [560, [60, 160, 70]], [590, [225, 165, 20]], [650, [214, 60, 35]], [900, [190, 60, 70]]]; if (l >= 900) return 'rgb(190,60,70)'; const i = Math.max(0, s.findIndex(x => x[0] > l) - 1), f = Math.max(0, l - s[i][0]) / (s[i + 1][0] - s[i][0]); return `rgb(${s[i][1].map((v, k) => Math.round(v + (s[i + 1][1][k] - v) * f)).join()})`; };
function stelsel(g, x, y, r, k, hoek) { g.save(); g.translate(x, y); g.rotate(hoek); g.fillStyle = k + '55'; g.beginPath(); g.ellipse(0, 0, r, r * .45, 0, 0, 7); g.fill(); g.strokeStyle = k; g.lineWidth = 1.6; g.beginPath(); g.ellipse(0, 0, r * .8, r * .3, 0, .4, 4); g.stroke(); g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(0, 0, r * .22, 0, 7); g.fill(); g.restore(); }

export function tekenUitdijing(canvas, reis, q, getal) {
  const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w || !h) return;
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
  const g = canvas.getContext('2d'), s = reis.op(q), x0 = 34, L = w - 34 - x0, y = 118; g.setTransform(d, 0, 0, d, 0, 0);
  g.fillStyle = '#101927'; g.fillRect(0, 0, w, h);
  // andere stelsels bewegen mee met de ruimte en worden zelf niet groter
  for (let i = 0; i < 26; i++) { const cx = (i * .3819 % 1) * 2.4, cy = ((i * i * .2718 + i * .57) % 1 - .5) * 2.2, x = x0 + cx * s.a * L, yy = y + cy * s.a * 92; if (Math.abs(yy - y) < 24 || x > w + 10 || yy < 50 || yy > h - 48) continue; stelsel(g, x, yy, 7, '#8fb6d8', i); }
  const xs = x0 + s.stelsel * L, xl = x0 + s.licht * L, lam = 44 * s.golflengte / (500 * (1 + reis.z)), k = kleur(s.golflengte);
  g.strokeStyle = '#4a6079'; g.lineWidth = 1; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(x0, y); g.lineTo(xs, y); g.stroke(); g.setLineDash([]);
  // de golf: vier perioden achter de voorkant van het licht
  g.strokeStyle = k; g.lineWidth = 3; g.beginPath(); const lang = 4 * lam; for (let u = 0; u <= lang; u += 1) { const xx = xl + u, yy = y - Math.sin(u / lam * 2 * Math.PI) * 13 * Math.sin(Math.PI * u / lang) ** .5; u ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
  stelsel(g, x0, y, 15, '#7bd5ff', -.3); stelsel(g, xs, y, 15, '#ffbf80', .5);
  g.font = "700 14px 'Atkinson Hyperlegible', system-ui, sans-serif"; g.fillStyle = '#7bd5ff'; g.textAlign = 'left'; g.strokeStyle = '#101927'; g.lineWidth = 5; const naam = (t, x, yy) => { g.strokeText(t, x, yy); g.fillText(t, x, yy); }; naam('Melkweg', 6, y + 34); g.fillStyle = '#ffbf80'; g.textAlign = 'right'; naam('ver stelsel', Math.max(150, Math.min(w - 6, xs + 34)), y - 26);
  g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillText(`${getal(s.tijd, 1)} miljard jaar na de oerknal`, 10, 22);
  g.fillText(`golflengte ${getal(s.golflengte, 0)} nm${s.golflengte > 750 ? ' (infrarood)' : ''}`, 10, h - 14); g.textAlign = 'right'; g.fillText(`afstand ${getal(s.stelsel * reis.D * .00326156378, 1)} miljard lj`, w - 10, w < 460 ? h - 34 : h - 14);
}

/** Koppelt de knop en de schuif; zet(z) kiest een andere roodverschuiving. */
export function maakUitdijing({ canvas, knop, schuif, uitleg, getal }) {
  let reis = lichtreis(1), q = 0, loopt = false, id = 0, vorig = 0;
  const teken = () => { tekenUitdijing(canvas, reis, q, getal); schuif.value = q * 100; schuif.setAttribute('aria-valuetext', `${getal(reis.op(q).golflengte, 0)} nanometer`); };
  const pauze = () => { loopt = false; cancelAnimationFrame(id); knop.textContent = 'Laat het licht reizen'; knop.setAttribute('aria-pressed', 'false'); };
  const lus = nu => { if (!loopt) return; if (!canvas.clientWidth) return pauze(); q = Math.min(1, q + Math.max(0, Math.min(.06, (nu - vorig) / 1000)) / 9); vorig = nu; teken(); if (q >= 1) pauze(); else id = requestAnimationFrame(lus); };
  knop.onclick = () => { if (loopt) return pauze(); if (q >= 1) q = 0; loopt = true; vorig = performance.now(); knop.textContent = 'Pauzeren'; knop.setAttribute('aria-pressed', 'true'); id = requestAnimationFrame(lus); };
  schuif.oninput = () => { pauze(); q = schuif.value / 100; teken(); };
  return { pauze, teken, zet(z) { const n = klem(z, .001, ZMAX); if (n !== reis.z) { reis = lichtreis(z); if (!loopt) q = 0; } uitleg.textContent = z > ZMAX ? 'Het beeld begint bij z = 10. Bij een grotere z was alles nog dichter bij elkaar.' : 'De ruimte tussen de stelsels groeit, de stelsels zelf niet. De golf wordt onderweg mee uitgerekt.'; teken(); } };
}
