/* =====================================================================
   Bindingen en roosters – lewisstructuren tekenen (SVG)
   teken(el, d, ord, lp, opties): bindingen (enkel, dubbel, drievoudig), vrije elektronenparen als twee puntjes,
   formele ladingen omcirkeld. Met opties.klikAtoom / opties.klikBinding wordt het een tekenaar.
   ===================================================================== */
import * as M from './model.js';

const NS = 'http://www.w3.org/2000/svg', SCHAAL = 92, MARGE = 64;
const mk = (tag, attr = {}, kind = []) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v); kind.forEach(c => e.append(c)); return e; };
const hoekVerschil = (p, q) => { const d = Math.abs(p - q) % 360; return d > 180 ? 360 - d : d; };
const ladTekst = x => x === 0 ? '' : `${Math.abs(x) > 1 ? Math.abs(x) : ''}${x > 0 ? '+' : '−'}`;

export function teken(el, d, ord, lp, o = {}) {
  const P = d.atomen.map(([, x, y]) => [x * SCHAAL, y * SCHAAL]);
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const x0 = Math.min(...xs) - MARGE, y0 = Math.min(...ys) - MARGE, w = Math.max(...xs) - x0 + MARGE, h = Math.max(...ys) - y0 + MARGE;
  const svg = mk('svg', {viewBox: `${x0} ${y0} ${w} ${h}`, class: 'lewis-svg', role: 'group', 'aria-label': o.label || `Lewisstructuur van ${d.f}`});
  const c = M.lewisCheck(d, ord, lp);
  // bindingen
  d.bindingen.forEach(([i, j], k) => {
    const [ax, ay] = P[i], [bx, by] = P[j], L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy, ny = ux, kort = 21;
    const g = mk('g', {class: 'lb'});
    const n = ord[k], tussen = n === 1 ? [0] : n === 2 ? [-5, 5] : [-8, 0, 8];
    for (const s of tussen) g.append(mk('line', {x1: ax + ux * kort + nx * s, y1: ay + uy * kort + ny * s, x2: bx - ux * kort + nx * s, y2: by - uy * kort + ny * s, class: 'streep'}));
    if (o.klikBinding) {
      const pt = (x, y, s) => `${x + nx * s},${y + ny * s}`, ex1 = ax + ux * kort, ey1 = ay + uy * kort, ex2 = bx - ux * kort, ey2 = by - uy * kort;
      g.prepend(mk('polygon', {points: [pt(ex1, ey1, -14), pt(ex2, ey2, -14), pt(ex2, ey2, 14), pt(ex1, ey1, 14)].join(' '), class: 'raak'}));
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('data-b', k);
      g.setAttribute('aria-label', `Binding ${sym(d, i)}–${sym(d, j)}: ${['', 'enkel', 'dubbel', 'drievoudig'][n]}. Klik om te veranderen.`);
      activeer(g, () => o.klikBinding(k));
    }
    svg.append(g);
  });
  // atomen, vrije paren en formele ladingen
  d.atomen.forEach(([t], i) => {
    const [x, y] = P[i], g = mk('g', {class: 'la' + (o.markeer === i ? ' markeer' : '') + (o.toonOktet && !c.oktet[i] ? ' geenoktet' : '')});
    g.append(mk('circle', {cx: x, cy: y, r: 22, class: 'achter'}));
    const txt = mk('text', {x, y: y + 1, class: 'sym', 'text-anchor': 'middle', 'dominant-baseline': 'central'}); txt.textContent = sym(d, i); g.append(txt);
    // richtingen van de bindingen; vrije paren zo ver mogelijk daarvandaan
    const bind = d.bindingen.flatMap(([p, q]) => p === i ? [q] : q === i ? [p] : []).map(j => Math.atan2(P[j][1] - y, P[j][0] - x) * 180 / Math.PI);
    const kandidaat = [-90, 90, 180, 0, -45, -135, 45, 135], gekozen = [];
    for (let k = 0; k < lp[i]; k++) {
      let best = null, bestAfst = -1;
      for (const h of kandidaat) { if (gekozen.includes(h)) continue; const afst = Math.min(...[...bind, ...gekozen].map(b => hoekVerschil(b, h)), 360); if (afst > bestAfst + 1e-6) { bestAfst = afst; best = h; } }
      gekozen.push(best);
      const r = best * Math.PI / 180, cx = x + Math.cos(r) * 27, cy = y + Math.sin(r) * 27, nx = -Math.sin(r) * 5.5, ny = Math.cos(r) * 5.5;
      g.append(mk('circle', {cx: cx + nx, cy: cy + ny, r: 3.4, class: 'punt'}), mk('circle', {cx: cx - nx, cy: cy - ny, r: 3.4, class: 'punt'}));
    }
    if (o.toonLading && c.fc[i]) {
      const vrij = [-45, -135, 45, 135, -90, 90, 0, 180].find(h => Math.min(...[...bind, ...gekozen].map(b => hoekVerschil(b, h)), 360) > 40) ?? -45;
      const r = vrij * Math.PI / 180, lx = x + Math.cos(r) * 33, ly = y + Math.sin(r) * 33;
      const t2 = mk('text', {x: lx, y: ly + .5, class: 'fl', 'text-anchor': 'middle', 'dominant-baseline': 'central'}); t2.textContent = ladTekst(c.fc[i]);
      g.append(mk('circle', {cx: lx, cy: ly, r: 11, class: 'flc' + (c.fc[i] < 0 ? ' min' : ' plus')}), t2);
    }
    if (o.klikAtoom && t !== 'h') {
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('data-a', i);
      g.setAttribute('aria-label', `${M.SYMBOOL[t]}-atoom: ${lp[i]} vrije elektronenparen, ${c.rond[i]} elektronen eromheen${o.toonLading ? `, formele lading ${c.fc[i] ? ladTekst(c.fc[i]) : '0'}` : ''}. Klik voor een vrij paar meer.`);
      activeer(g, () => o.klikAtoom(i));
    }
    svg.append(g);
  });
  if (d.lading) {   // lading van het hele deeltje, rechtsboven
    const t = mk('text', {x: x0 + w - 14, y: y0 + 26, class: 'dlad', 'text-anchor': 'end'}); t.textContent = ladTekst(d.lading); svg.append(t);
  }
  el.replaceChildren(svg);
  return c;
}
const sym = (d, i) => M.SYMBOOL[d.atomen[i][0]];
function activeer(g, f) {
  g.addEventListener('click', f);
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } });
}
/* beginstand van de tekenaar: alle bindingen enkel, geen vrije paren (stap 1 van het stappenplan: daarna zelf aanpassen) */
export const leeg = d => ({ord: d.bindingen.map(() => 1), lp: d.atomen.map(() => 0)});
/* stap 2 van het stappenplan: vul elk atoom aan tot een oktet (H: twee elektronen) */
export function vulAan(d, ord) {
  const som = d.atomen.map(() => 0); d.bindingen.forEach(([i, j], k) => { som[i] += ord[k]; som[j] += ord[k]; });
  return d.atomen.map(([t], i) => Math.max(0, (t === 'h' ? 1 : 4) - som[i]));
}
