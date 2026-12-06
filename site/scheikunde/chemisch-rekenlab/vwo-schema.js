/* =====================================================================
   Chemisch rekenen (havo/vwo) – tekenen in SVG
   schema(el, o): het blokschema V ⇄ m ⇄ n ⇄ N met [A] onder n; o.waarden, o.pad (rij van vakken), o.stof
   reactieBeeld(el, o): reactievergelijking met per stof een staaf voor de chemische hoeveelheid (mol)
   ===================================================================== */
import * as M from './vwo-model.js';

const NS = 'http://www.w3.org/2000/svg';
const mk = (tag, attr = {}, tekst) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v); if (tekst != null) e.textContent = tekst; return e; };

/* vakken en pijlen van het blokschema */
export const VAKKEN = {
  V: {x: 95, y: 120, kop: 'volume', sym: 'V'},
  m: {x: 325, y: 120, kop: 'massa', sym: 'm'},
  n: {x: 555, y: 120, kop: 'chem. hoeveelheid', sym: 'n'},
  N: {x: 785, y: 120, kop: 'aantal deeltjes', sym: 'N'},
  c: {x: 555, y: 300, kop: 'molariteit', sym: '[A]'},
};
const PIJLEN = [
  ['V', 'm', '× ρ', ': ρ'],
  ['m', 'n', ': M', '× M'],
  ['n', 'N', '× Nₐ', ': Nₐ'],
  ['n', 'c', ': V(oplossing)', '× V(oplossing)'],
];
export function schema(el, o = {}) {
  const svg = mk('svg', {viewBox: '0 0 880 360', class: 'rs-svg', role: 'img', 'aria-label': o.label || 'Rekenschema: volume, massa, chemische hoeveelheid, aantal deeltjes en molariteit'});
  svg.append(mk('defs')); svg.firstChild.innerHTML = '<marker id="rs-kop" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker>';
  const pad = o.pad || [], opPad = (a, b) => { const i = pad.indexOf(a), j = pad.indexOf(b); return i >= 0 && j >= 0 && Math.abs(i - j) === 1 ? (j > i ? 1 : -1) : 0; };
  // pijlen: heen (boven of rechts) en terug (onder of links)
  for (const [a, b, heen, terug] of PIJLEN) {
    const A = VAKKEN[a], B = VAKKEN[b], vert = A.x === B.x, r = opPad(a, b);
    if (vert) {
      for (const [dx, label, richting] of [[-22, heen, 1], [22, terug, -1]]) {
        const actief = r === richting, g = mk('g', {class: 'rs-pijl' + (actief ? ' actief' : '')});
        const y1 = richting > 0 ? A.y + 44 : B.y - 44, y2 = richting > 0 ? B.y - 44 : A.y + 44;
        g.append(mk('line', {x1: A.x + dx, y1, x2: A.x + dx, y2, 'marker-end': 'url(#rs-kop)'}), mk('text', {x: A.x + dx + (dx < 0 ? -8 : 8), y: (A.y + B.y) / 2 + 5, 'text-anchor': dx < 0 ? 'end' : 'start'}, label));
        svg.append(g);
      }
    } else {
      for (const [dy, label, richting] of [[-16, heen, 1], [16, terug, -1]]) {
        const actief = r === richting, g = mk('g', {class: 'rs-pijl' + (actief ? ' actief' : '')});
        const x1 = richting > 0 ? A.x + 77 : B.x - 77, x2 = richting > 0 ? B.x - 77 : A.x + 77;
        g.append(mk('line', {x1, y1: A.y + dy, x2, y2: A.y + dy, 'marker-end': 'url(#rs-kop)'}), mk('text', {x: (A.x + B.x) / 2, y: A.y + dy + (dy < 0 ? -8 : 20), 'text-anchor': 'middle'}, label));
        svg.append(g);
      }
    }
  }
  for (const [k, v] of Object.entries(VAKKEN)) {
    const w = o.waarden?.[k], inPad = pad.includes(k), g = mk('g', {class: 'rs-vak' + (inPad ? ' actief' : '') + (k === pad[0] ? ' start' : '') + (k === pad.at(-1) && pad.length > 1 ? ' doel' : '')});
    g.append(mk('rect', {x: v.x - 75, y: v.y - 44, width: 150, height: 88, rx: 12}));
    g.append(mk('text', {x: v.x, y: v.y - 18, class: 'rs-kop', 'text-anchor': 'middle'}, v.kop));
    g.append(mk('text', {x: v.x, y: v.y + 8, class: 'rs-sym', 'text-anchor': 'middle'}, v.sym));
    g.append(mk('text', {x: v.x, y: v.y + 32, class: 'rs-w', 'text-anchor': 'middle'}, w ?? (k === pad.at(-1) && pad.length > 1 ? '?' : '')));
    svg.append(g);
  }
  if (o.stof) svg.append(mk('text', {x: 24, y: 36, class: 'rs-titel'}, o.stof));
  if (o.notities) o.notities.forEach((t, i) => svg.append(mk('text', {x: 24, y: 250 + i * 28, class: 'rs-noot'}, t)));
  el.replaceChildren(svg);
}

/* reactie: per stof een staaf met de chemische hoeveelheid; bij overmaat een gestreept deel dat overblijft */
export function reactieBeeld(el, o) {
  const r = o.r, alle = M.alleStoffen(r), W = Math.max(700, alle.length * 150 + 60), svg = mk('svg', {viewBox: `0 0 ${W} 380`, class: 'rs-svg', role: 'img', 'aria-label': o.label || `Reactie: ${vergelijking(r)}`});
  const nMax = Math.max(...alle.map(([, id]) => (o.n?.[id] ?? 0) + (o.over?.[id] ?? 0)), 1e-12), stap = (W - 60) / alle.length;
  alle.forEach(([c, id], i) => {
    const x = 30 + stap * (i + .5), s = M.stof(id), n = o.n?.[id], over = o.over?.[id] || 0, hoog = 190;
    if (i === r.links.length) svg.append(mk('text', {x: 30 + stap * i, y: 58, class: 'rs-pijltje', 'text-anchor': 'middle'}, '→'));
    else if (i > 0) svg.append(mk('text', {x: 30 + stap * i, y: 58, class: 'rs-plus', 'text-anchor': 'middle'}, '+'));
    svg.append(mk('text', {x, y: 58, class: 'rs-formule', 'text-anchor': 'middle'}, `${c > 1 ? c + ' ' : ''}${s.f}`));
    svg.append(mk('text', {x, y: 84, class: 'rs-noot', 'text-anchor': 'middle'}, `molverhouding ${c}`));
    const basis = 330;
    svg.append(mk('line', {x1: x - 42, x2: x + 42, y1: basis, y2: basis, class: 'rs-as'}));
    if (n != null && Number.isFinite(n)) {
      const h = n / nMax * hoog, ho = over / nMax * hoog, rol = o.gegeven === id ? ' gegeven' : o.gevraagd === id ? ' gevraagd' : '';
      svg.append(mk('rect', {x: x - 30, y: basis - h, width: 60, height: Math.max(h, 1), class: 'rs-staaf' + (i < r.links.length ? ' links' : ' rechts') + rol}));
      if (ho > 0) svg.append(mk('rect', {x: x - 30, y: basis - h - ho, width: 60, height: ho, class: 'rs-staaf over'}));
      svg.append(mk('text', {x, y: basis - h - ho - 10, class: 'rs-w', 'text-anchor': 'middle'}, o.label_n?.[id] ?? `${M.sig(n + over, 3)} mol`));
    }
    if (o.gegeven === id || o.gevraagd === id) svg.append(mk('text', {x, y: basis + 24, class: 'rs-rol', 'text-anchor': 'middle'}, o.gegeven === id ? 'gegeven' : 'gevraagd'));
    if (over > 0) svg.append(mk('text', {x, y: basis + 24, class: 'rs-rol over', 'text-anchor': 'middle'}, 'overmaat'));
  });
  el.replaceChildren(svg);
}
export const vergelijking = r => `${r.links.map(([c, id]) => (c > 1 ? c + ' ' : '') + M.stof(id).f).join(' + ')} → ${r.rechts.map(([c, id]) => (c > 1 ? c + ' ' : '') + M.stof(id).f).join(' + ')}`;
