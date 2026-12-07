/* =====================================================================
   Organische naamgeving – structuurformules tekenen (SVG als tekst)
   Hoofdketen met alle H-atomen; zijtakken verkort (CH₂, CH₃).
   De atoomnummers lopen gelijk met graaf() in model.js.
   ===================================================================== */
import {ALKYL, ESTER, HALOGEEN} from './model.js';

const S = 66, D = 40, SUBS = '₀₁₂₃₄₅₆₇₈₉';
const RICHTING = {up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0]};
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

export function layout(spec) {
  const n = spec.n, atomen = [], labels = [], lijnen = [];
  for (let i = 0; i < n; i++) atomen.push({x: i * S, y: 0, t: 'C', keten: true});
  const per = Array.from({length: n}, () => []);
  (spec.groepen || []).forEach(x => per[x.p - 1].push(x.g));
  // branch-atomen in dezelfde volgorde als graaf()
  const takAtomen = [];
  (spec.groepen || []).forEach(x => { if (ALKYL[x.g]) takAtomen.push(x); });
  let volgende = n;
  const bindingen = spec.bindingen || {};
  for (let i = 1; i < n; i++) lijnen.push({a: atomen[i - 1], b: atomen[i], o: bindingen[i] || 1});
  const takPlek = new Map();
  for (const x of takAtomen) { const ids = []; for (let k = 0; k < ALKYL[x.g]; k++) ids.push(volgende++); takPlek.set(x, ids); }
  for (let i = 0; i < n; i++) {
    const c = atomen[i], vrij = n === 1 ? ['up', 'down', 'right', 'left'] : i === 0 ? ['up', 'down', 'left'] : i === n - 1 ? ['up', 'down', 'right'] : ['up', 'down'];
    const neem = voorkeur => { const r = voorkeur.find(v => vrij.includes(v)) || vrij[0]; vrij.splice(vrij.indexOf(r), 1); return r; };
    const uit = i === 0 && n > 1 ? 'left' : 'right';
    const gr = (spec.groepen || []).filter(x => x.p === i + 1);
    const volgorde = [...gr].sort((a, b) => (a.g === 'O' ? 0 : ESTER[a.g] || a.g === 'OH' && gr.some(y => y.g === 'O') ? 1 : 2) - (b.g === 'O' ? 0 : ESTER[b.g] || b.g === 'OH' && gr.some(y => y.g === 'O') ? 1 : 2));
    let bezet = (i > 0 ? (bindingen[i] || 1) : 0) + (i < n - 1 ? (bindingen[i + 1] || 1) : 0);
    for (const x of volgorde) {
      const g = x.g;
      if (g === 'O') {
        const r = neem(['up', uit, 'down']), [dx, dy] = RICHTING[r], o = {x: c.x + dx * D, y: c.y + dy * D};
        labels.push({...o, t: 'O', hetero: true}); lijnen.push({a: c, b: o, o: 2}); bezet += 2; continue;
      }
      bezet++;
      if (ALKYL[g]) {
        const r = neem(['up', 'down', uit]), [dx, dy] = RICHTING[r], ids = takPlek.get(x);
        let vorige = c;
        ids.forEach((id, k) => {
          const p = {x: c.x + dx * (D + 6 + k * 40) , y: c.y + dy * (D + 6 + k * 40), t: k === ids.length - 1 ? 'CH₃' : 'CH₂', id};
          atomen[id] = p; labels.push(p); lijnen.push({a: vorige, b: p, o: 1}); vorige = p;
        });
        continue;
      }
      if (ESTER[g]) {
        const r = neem([uit, 'down', 'up']), [dx, dy] = RICHTING[r], o = {x: c.x + dx * D, y: c.y + dy * D};
        labels.push({...o, t: 'O', hetero: true}); lijnen.push({a: c, b: o, o: 1});
        let vorige = o;
        for (let k = 0; k < ESTER[g]; k++) {
          const p = {x: o.x + dx * (46 + k * 46), y: o.y + dy * (46 + k * 46), t: k === ESTER[g] - 1 ? 'CH₃' : 'CH₂'};
          labels.push(p); lijnen.push({a: vorige, b: p, o: 1}); vorige = p;
        }
        continue;
      }
      const r = neem(g === 'OH' && gr.some(y => y.g === 'O') ? [uit, 'down', 'up'] : ['down', 'up', uit]), [dx, dy] = RICHTING[r];
      const o = {x: c.x + dx * D * (g === 'NH2' || g === 'OH' ? 1.05 : 1), y: c.y + dy * D, hetero: true, kant: r};
      o.t = g === 'OH' ? (r === 'left' ? 'HO' : 'OH') : g === 'NH2' ? (r === 'left' ? 'H₂N' : 'NH₂') : g;
      labels.push(o); lijnen.push({a: c, b: o, o: 1});
    }
    // H-atomen op de vrije plekken
    let h = 4 - bezet;
    const lineair = (i > 0 && (bindingen[i] || 1) === 3) || (i < n - 1 && (bindingen[i + 1] || 1) === 3);
    for (const r of lineair ? [uit, ...vrij] : ['up', 'down', uit, ...vrij]) {
      if (h <= 0 || !vrij.includes(r)) continue;
      vrij.splice(vrij.indexOf(r), 1);
      const [dx, dy] = RICHTING[r], o = {x: c.x + dx * D, y: c.y + dy * D, t: 'H'};
      labels.push(o); lijnen.push({a: c, b: o, o: 1}); h--;
    }
  }
  return {atomen, labels, lijnen};
}

const breedte = t => t.length <= 1 ? 7 : t.replace(/[₀-₉]/g, '').length * 7 + 4;
export function svg(spec, o = {}) {
  const {atomen, labels, lijnen} = layout(spec), alle = [...atomen.filter(Boolean), ...labels];
  const xs = alle.map(p => p.x), ys = alle.map(p => p.y), pad = 26;
  const x0 = Math.min(...xs) - pad - 10, x1 = Math.max(...xs) + pad + 10, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
  const W = x1 - x0, H = y1 - y0;
  const krimp = (a, b) => {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, ra = a.t && a.t !== 'C' ? (Math.abs(dx) > Math.abs(dy) ? breedte(a.t) : 10) : 10, rb = b.t && b.t !== 'C' ? (Math.abs(dx) > Math.abs(dy) ? breedte(b.t) : 10) : 10;
    return [a.x + dx / L * ra, a.y + dy / L * ra, b.x - dx / L * rb, b.y - dy / L * rb, -dy / L, dx / L];
  };
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${W} ${H}" class="ng-svg${o.klein ? ' klein' : ''}" role="img" aria-label="${esc(o.label || 'structuurformule')}"${o.klein ? '' : ` style="max-height:${Math.min(460, H * 1.25)}px"`}>`;
  if (o.keten) {
    const pt = o.keten.map(id => atomen[id]).filter(Boolean);
    s += `<polyline class="ng-keten" points="${pt.map(p => `${p.x},${p.y}`).join(' ')}"/>`;
    if (pt.length === 1) s += `<circle class="ng-keten1" cx="${pt[0].x}" cy="${pt[0].y}" r="16"/>`;
  }
  for (const l of lijnen) {
    const [ax, ay, bx, by, nx, ny] = krimp(l.a, l.b);
    if (l.o === 1) s += `<line class="ng-b" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}"/>`;
    else for (const k of l.o === 2 ? [-2.6, 2.6] : [-4.5, 0, 4.5]) s += `<line class="ng-b" x1="${ax + nx * k}" y1="${ay + ny * k}" x2="${bx + nx * k}" y2="${by + ny * k}"/>`;
  }
  const tekst = (p, cls) => `<text class="${cls}" x="${p.x}" y="${p.y}" text-anchor="middle" dominant-baseline="central">${esc(p.t).replace(/[₀-₉]/g, c => `<tspan class="ng-sub" dy="0">${SUBS.indexOf(c)}</tspan>`)}</text>`;
  atomen.forEach(p => { if (p && p.t === 'C') s += tekst(p, 'ng-c'); });
  for (const p of labels) s += tekst(p, p.t === 'H' ? 'ng-h' : p.hetero ? 'ng-x' : 'ng-c');
  if (o.sterren) o.sterren.forEach(id => { const p = atomen[id]; if (p) s += `<text class="ng-ster" x="${p.x + (p.t === 'C' ? 10 : 22)}" y="${p.y - (p.t === 'C' ? 10 : 8)}" text-anchor="middle">*</text>`; });
  if (o.keten) o.keten.forEach((id, i) => { const p = atomen[id]; if (p) s += `<text class="ng-nr" x="${p.x + (p.t === 'C' ? 13 : 24)}" y="${p.y + (p.t === 'C' ? 17 : 4)}">${i + 1}</text>`; });
  return s + '</svg>';
}

/* ringen: regelmatige veelhoek, hoekpunten zijn C-atomen (skeletnotatie met de C-atomen erbij) */
export function ringSvg(ring, o = {}) {
  const m = ring.m, R = m === 3 ? 34 : m === 4 ? 38 : m === 5 ? 42 : 46, pts = [];
  for (let i = 0; i < m; i++) { const a = -Math.PI / 2 + 2 * Math.PI * i / m; pts.push({x: R * Math.cos(a), y: R * Math.sin(a), a}); }
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -100 220 200" class="ng-svg${o.klein ? ' klein' : ''}" role="img" aria-label="${esc(o.label || 'ringstructuur')}">`;
  for (let i = 0; i < m; i++) {
    const a = pts[i], b = pts[(i + 1) % m], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), k = 11 / L;
    s += `<line class="ng-b" x1="${a.x + dx * k}" y1="${a.y + dy * k}" x2="${b.x - dx * k}" y2="${b.y - dy * k}"/>`;
    if (ring.een && i === 0) { const f = .74, a2 = {x: a.x * f, y: a.y * f}, b2 = {x: b.x * f, y: b.y * f}, d2x = b2.x - a2.x, d2y = b2.y - a2.y; s += `<line class="ng-b" x1="${a2.x + d2x * .2}" y1="${a2.y + d2y * .2}" x2="${b2.x - d2x * .2}" y2="${b2.y - d2y * .2}"/>`; }
  }
  pts.forEach(p => { s += `<text class="ng-c" x="${p.x}" y="${p.y}" text-anchor="middle" dominant-baseline="central">C</text>`; });
  for (const [plek, t] of ring.sub || []) {
    const p = pts[plek - 1], ux = Math.cos(p.a), uy = Math.sin(p.a), q = {x: p.x + ux * 44, y: p.y + uy * 40};
    s += `<line class="ng-b" x1="${p.x + ux * 11}" y1="${p.y + uy * 11}" x2="${q.x - ux * 14}" y2="${q.y - uy * 12}"/><text class="${/C/.test(t) ? 'ng-c' : 'ng-x'}" x="${q.x}" y="${q.y}" text-anchor="middle" dominant-baseline="central">${esc(t).replace(/[₀-₉]/g, c => `<tspan class="ng-sub">${SUBS.indexOf(c)}</tspan>`)}</text>`;
  }
  return s + '<text class="ng-noot" x="0" y="92" text-anchor="middle">H-atomen aan de ring niet getekend</text></svg>';
}
void HALOGEEN;
