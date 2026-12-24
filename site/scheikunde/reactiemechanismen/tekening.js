/* =====================================================================
   Reactiemechanismen – tekeningen (SVG) en animatie
   Een stap = rij 'voor' (met elektronenpijlen) boven, rij 'na' onder.
   De animatie laat elektronen langs de pijlen bewegen.
   ===================================================================== */
import * as M from './model.js';

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const rad = h => h * Math.PI / 180;
const straal = l => (l.replace(/[₀-₉]/g, '').length) * 6.5 + 7;     // halve breedte van een atoomlabel
const LP = 21;                                                     // afstand vrij elektronenpaar

/* Zet deeltjes (namen uit M.DEELTJES) naast elkaar; geeft per deeltje de verschuiving terug */
function rij(namen, y, o = {}) {
  const items = [];
  namen.forEach((n, i) => { if (i) items.push({teken: o.resonantie ? '↔' : '+'}); items.push({d: M.DEELTJES[n]}); });
  let x = 0;
  for (const it of items) {
    if (it.teken) { const g = o.ruim ? 76 : 44; it.x = x + g / 2; x += g; continue; }
    const xs = it.d.atomen.flatMap(a => [a.x - straal(a.l) - (a.rad != null && Math.cos(rad(a.rad)) < -0.5 ? 17 : a.lp?.some(h => Math.cos(rad(h)) < -0.5) ? 12 : 0), a.x + straal(a.l) + (a.lp?.some(h => Math.cos(rad(h)) > 0.5) || (a.rad != null && Math.cos(rad(a.rad)) >= -0.5) ? 17 : 0)]);
    const min = Math.min(...xs), max = Math.max(...xs);
    it.dx = x - min; x += max - min; it.w = max - min;
  }
  const schaal = Math.min(1.45, 660 / x), start = (720 - x * schaal) / 2;
  return {items, schaal, start, y, breed: x};
}
const pos = (R, di, id) => { const it = R.items.filter(i => i.d)[di], a = it.d.atomen.find(q => q.id === id); return {x: a.x + it.dx, y: a.y, a}; };

function tekenRij(R, o = {}) {
  let h = `<g transform="translate(${R.start},${R.y}) scale(${R.schaal})">`;
  for (const it of R.items) {
    if (it.teken) { h += `<text x="${it.x}" y="8" text-anchor="middle" class="rm-plus">${it.teken}</text>`; continue; }
    const d = it.d, A = id => d.atomen.find(a => a.id === id);
    for (const [p, q, orde] of d.bindingen) {
      const a = A(p), b = A(q), dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      const ra = straal(a.l) * (Math.abs(ux) > 0.5 ? 1 : 0.45) + 2, rb = straal(b.l) * (Math.abs(ux) > 0.5 ? 1 : 0.45) + 2;
      const x1 = a.x + it.dx + ux * ra, y1 = a.y + uy * ra, x2 = b.x + it.dx - ux * rb, y2 = b.y - uy * rb;
      if (orde === 2) { const nx = -uy * 4, ny = ux * 4; h += `<line x1="${x1 + nx}" y1="${y1 + ny}" x2="${x2 + nx}" y2="${y2 + ny}" class="rm-bind"/><line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x2 - nx}" y2="${y2 - ny}" class="rm-bind"/>`; }
      else h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="rm-bind"/>`;
    }
    for (const a of d.atomen) {
      const x = a.x + it.dx, y = a.y;
      h += `<text x="${x}" y="${y + 7}" text-anchor="middle" class="rm-atoom${/^(Br|Cl|O)$/.test(a.l) ? ' het' : ''}">${esc(a.l)}</text>`;
      for (const hk of a.lp || []) { const cx = x + Math.cos(rad(hk)) * LP, cy = y - Math.sin(rad(hk)) * LP, px = -Math.sin(rad(hk)) * 4.5, py = -Math.cos(rad(hk)) * 4.5; h += `<circle cx="${cx + px}" cy="${cy + py}" r="2.6" class="rm-e"/><circle cx="${cx - px}" cy="${cy - py}" r="2.6" class="rm-e"/>`; }
      if (a.rad != null) h += `<circle cx="${x + Math.cos(rad(a.rad)) * (straal(a.l) + 6)}" cy="${y - Math.sin(rad(a.rad)) * (straal(a.l) + 6)}" r="3.4" class="rm-e rm-rad"/>`;
      if (a.q) h += `<text x="${x + straal(a.l) - 2}" y="${y - 16}" class="rm-q">${a.q}</text>`;
    }
  }
  if (o.pijlen) for (const [i, p] of o.pijlen.entries()) h += `<path d="${pijlpad(R, p)}" class="rm-pijl${p.half ? ' half' : ''}" marker-end="url(#${p.half ? 'rm-haak' : 'rm-kop'})" data-pijl="${i}"/>`;
  return h + '</g>';
}

/* Pad van een elektronenpijl, in de coördinaten van de rij */
export function pijlpad(R, p) {
  let s, e;
  const [vs, vd, v1, v2] = p.van;
  if (vs === 'bind') { const a = pos(R, vd, v1), b = pos(R, vd, v2); s = {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - (p.laag ? -6 : 6)}; }
  else if (vs === 'rad') { const a = pos(R, vd, v1), r = straal(a.a.l) + 6, h = rad(a.a.rad); s = {x: a.x + Math.cos(h) * r, y: a.y - Math.sin(h) * r - 6}; } /* vanaf het losse elektron */
  else if (vs === 'lp') { const a = pos(R, vd, v1); s = {x: a.x + Math.cos(rad(v2)) * (LP + 4), y: a.y - Math.sin(rad(v2)) * (LP + 4)}; }
  else { const a = pos(R, vd, v1); s = {x: a.x, y: a.y - 10}; }
  let [ns, nd, n1, nd2, n2] = p.naar;
  /* dubbele binding valt een ander deeltje aan: de punt wijst naar het atoom dat aangevallen wordt (H of Br) */
  if (vs === 'bind' && !p.half && ns === 'tussen' && nd === vd && nd2 !== vd) [ns, nd, n1] = ['atoom', nd2, n2];
  /* binding splitst naar één van de eigen atomen: duidelijke boog over het atoom heen */
  if (vs === 'bind' && ns === 'atoom' && nd === vd && (n1 === v1 || n1 === v2)) {
    const a = pos(R, vd, v1), b = pos(R, vd, v2), d = n1 === v1 ? a : b, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const sx = mx, sy = my - 8, ex = d.x + (d.x - mx) * 0.35, ey = d.y - 24, cx = (sx + ex) / 2, cy = Math.min(sy, ey) - 34;
    return `M${sx.toFixed(1)},${sy.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
  }
  if (ns === 'atoom') { const a = pos(R, nd, n1); const dx = s.x - a.x, dy = s.y - a.y, L = Math.hypot(dx, dy) || 1; const r = straal(a.a.l) + 8; e = {x: a.x + dx / L * r, y: a.y + dy / L * Math.min(r, 18) - (Math.abs(dy) < 8 ? 14 : 0)}; }
  else { const a = pos(R, nd, n1), b = pos(R, nd2, n2); e = {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 12}; }
  const mx = (s.x + e.x) / 2, my = (s.y + e.y) / 2, L = Math.hypot(e.x - s.x, e.y - s.y), buig = (p.buig ?? 1) * Math.max(28, L * 0.45);
  const cy = p.laag ? my + Math.abs(buig) : my - buig;
  return `M${s.x.toFixed(1)},${s.y.toFixed(1)} Q${mx.toFixed(1)},${cy.toFixed(1)} ${e.x.toFixed(1)},${e.y.toFixed(1)}`;
}

const DEFS = `<defs><marker id="rm-kop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="rm-kopvul"/></marker>
  <marker id="rm-haak" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L2,5 z" class="rm-kopvul"/></marker></defs>`;

/* Eén stap: voor (met pijlen) boven, na onder. o.zonderPijlen, o.zonderNa */
export function stap(st, o = {}) {
  /* vishaakpijlen tussen twee deeltjes (propagatie, terminatie): wat meer ruimte rond het plusteken */
  const ruim = st.pijlen.some(p => p.half && p.naar[0] === 'tussen' && p.naar[1] !== p.naar[3]);
  const V = rij(st.voor, 120, {ruim}), N = rij(st.na, 335, {resonantie: st.resonantie});
  const naam = n => M.DEELTJES[n].naam;
  let h = `<svg class="rm-svg" viewBox="0 0 720 430" role="img" aria-label="${esc(st.fase)}: ${esc(st.voor.map(naam).join(' + '))} ${st.resonantie ? 'grensstructuur' : 'wordt'} ${o.zonderNa ? 'onbekend' : esc(st.na.map(naam).join(' + '))}">${DEFS}`;
  h += `<text x="20" y="34" class="rm-fase">${esc(st.fase)}</text>`;
  h += tekenRij(V, {pijlen: o.zonderPijlen ? null : st.pijlen});
  h += `<text x="360" y="${st.boven ? 236 : 240}" text-anchor="middle" class="rm-groot">${st.resonantie ? '↕' : '↓'}</text>${st.boven ? `<text x="384" y="232" class="rm-noot">${esc(st.boven)}</text>` : ''}${st.langzaam ? '<text x="384" y="232" class="rm-noot">langzaam</text>' : ''}`;
  if (o.zonderNa) h += `<text x="360" y="345" text-anchor="middle" class="rm-groot">?</text>`;
  else h += tekenRij(N);
  return h + '</svg>';
}

/* Animatie: bolletjes (elektronen) langs elke pijl. Geeft een stopfunctie terug. */
export function animeer(svg, klaar) {
  const paden = [...svg.querySelectorAll('path[data-pijl]')];
  if (!paden.length || matchMedia('(prefers-reduced-motion: reduce)').matches) { klaar?.(); return () => {}; }
  const ns = 'http://www.w3.org/2000/svg', bollen = paden.map(p => {
    const g = p.parentNode, n = p.classList.contains('half') ? 1 : 2;
    return Array.from({length: n}, () => { const c = document.createElementNS(ns, 'circle'); c.setAttribute('r', '4.5'); c.setAttribute('class', 'rm-bewegend'); g.appendChild(c); return c; });
  });
  const duur = 1600; let t0 = null, id, gestopt = false;
  function frame(t) {
    if (gestopt) return;
    t0 ??= t; const f = Math.min(1, (t - t0) / duur);
    paden.forEach((p, i) => { const L = p.getTotalLength(); bollen[i].forEach((c, k) => { const pt = p.getPointAtLength(L * Math.max(0, f - k * 0.06)); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); }); });
    if (f < 1) id = requestAnimationFrame(frame); else { bollen.flat().forEach(c => c.remove()); klaar?.(); }
  }
  id = requestAnimationFrame(frame);
  return () => { gestopt = true; cancelAnimationFrame(id); bollen.flat().forEach(c => c.remove()); };
}
