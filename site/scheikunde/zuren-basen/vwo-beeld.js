/* =====================================================================
   Zuren en basen (havo/vwo) – tekenen in SVG
   phSchaal(el, o): pH-schaal 0–14 met de kleuren van universeel indicatorpapier en het rekenschema [H₃O⁺] ⇄ pH ⇄ pOH ⇄ [OH⁻]
   tabel(el, o): zuur-basetabel; aanwezige deeltjes gemarkeerd, sterkste zuur en sterkste base met een pijl verbonden
   ===================================================================== */
import * as M from './vwo-model.js';
import {UNIVERSEEL} from '../../gedeeld/indicatoren.js';

const NS = 'http://www.w3.org/2000/svg';
const mk = (tag, attr = {}, tekst) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v); if (tekst != null) e.textContent = tekst; return e; };
const mark = id => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker>`;

export function phSchaal(el, o = {}) {
  const svg = mk('svg', {viewBox: '0 0 880 410', class: 'zb-svg', role: 'img', 'aria-label': o.label || 'pH-schaal van 0 tot 14'});
  const defs = mk('defs'); defs.innerHTML = mark('zb-kop') + `<linearGradient id="zb-univ" x1="0" x2="1">${UNIVERSEEL.map((c, i) => `<stop offset="${i / 14}" stop-color="${c}"/>`).join('')}</linearGradient>`; svg.append(defs);
  const x0 = 60, x1 = 820, X = p => x0 + (x1 - x0) * p / 14, y = 108;
  svg.append(mk('rect', {x: x0, y, width: x1 - x0, height: 34, rx: 6, fill: 'url(#zb-univ)', stroke: '#1b1b1b', 'stroke-width': 1}));
  for (let p = 0; p <= 14; p++) { svg.append(mk('line', {x1: X(p), x2: X(p), y1: y + 34, y2: y + 42, class: 'zb-as'})); svg.append(mk('text', {x: X(p), y: y + 60, class: 'zb-tick', 'text-anchor': 'middle'}, String(p))); }
  svg.append(mk('text', {x: X(3), y: y + 84, class: 'zb-zone', 'text-anchor': 'middle'}, 'zuur'), mk('text', {x: X(7), y: y + 84, class: 'zb-zone', 'text-anchor': 'middle'}, 'neutraal'), mk('text', {x: X(11), y: y + 84, class: 'zb-zone', 'text-anchor': 'middle'}, 'basisch'));
  if (o.pH != null && Number.isFinite(o.pH)) {
    const p = Math.max(-0.5, Math.min(14.5, o.pH)), xp = X(Math.max(0, Math.min(14, p)));
    svg.append(mk('path', {d: `M${xp},${y - 4} l-10,-16 h20 z`, class: 'zb-wijzer'}));
    svg.append(mk('text', {x: xp, y: y - 26, class: 'zb-wijzertekst', 'text-anchor': 'middle'}, `pH ${o.pHT ?? M.komma(o.pH, 2)}`));
  }
  // rekenschema
  const vak = [['h', '[H₃O⁺]', 130], ['ph', 'pH', 350], ['poh', 'pOH', 570], ['oh', '[OH⁻]', 790]], yv = 290, pad = o.pad || [];
  const pijl = [['h', 'ph', '−log', '10⁻ᵖᴴ'], ['ph', 'poh', '14 − pH', '14 − pOH'], ['poh', 'oh', '10⁻ᵖᴼᴴ', '−log']];
  const xs = Object.fromEntries(vak.map(([k, , x]) => [k, x]));
  for (const [a, b, heen, terug] of pijl) {
    for (const [dy, label, r] of [[-16, heen, 1], [16, terug, -1]]) {
      const i = pad.indexOf(a), j = pad.indexOf(b), actief = i >= 0 && j >= 0 && (j - i) === r, g = mk('g', {class: 'zb-pijl' + (actief ? ' actief' : '')});
      const xa = r > 0 ? xs[a] + 64 : xs[b] - 64, xb = r > 0 ? xs[b] - 64 : xs[a] + 64;
      g.append(mk('line', {x1: xa, x2: xb, y1: yv + dy, y2: yv + dy, 'marker-end': 'url(#zb-kop)'}), mk('text', {x: (xs[a] + xs[b]) / 2, y: yv + dy + (dy < 0 ? -8 : 22), 'text-anchor': 'middle'}, label));
      svg.append(g);
    }
  }
  for (const [k, kop, x] of vak) {
    const g = mk('g', {class: 'zb-vak' + (pad.includes(k) ? ' actief' : '') + (k === pad.at(-1) && pad.length > 1 ? ' doel' : '')});
    g.append(mk('rect', {x: x - 62, y: yv - 44, width: 124, height: 88, rx: 12}), mk('text', {x, y: yv - 12, class: 'zb-sym', 'text-anchor': 'middle'}, kop), mk('text', {x, y: yv + 22, class: 'zb-w', 'text-anchor': 'middle'}, o.waarden?.[k] ?? (k === pad.at(-1) && pad.length > 1 ? '?' : '')));
    svg.append(g);
  }
  if (o.titel) svg.append(mk('text', {x: 24, y: 30, class: 'zb-titel'}, o.titel));
  if (o.noot) svg.append(mk('text', {x: 440, y: 396, class: 'zb-noot', 'text-anchor': 'middle'}, o.noot));
  el.replaceChildren(svg);
}

/* zuur-basetabel: links zuren van sterk (boven) naar zwak, rechts de geconjugeerde basen */
export function tabel(el, o = {}) {
  const rij = 23, top = 62, n = M.KOPPELS.length, H = top + n * rij + 40;
  const svg = mk('svg', {viewBox: `0 0 680 ${H}`, class: 'zb-svg', role: 'img', 'aria-label': o.label || 'Zuur-basetabel'});
  const defs = mk('defs'); defs.innerHTML = mark('zb-kop2'); svg.append(defs);
  const aanwezig = new Set(o.deeltjes || []), xz = 150, xkz = 290, xb = 450, xkb = 590;
  svg.append(mk('text', {x: xz, y: 26, class: 'zb-kolkop', 'text-anchor': 'middle'}, 'zuur'), mk('text', {x: xkz, y: 26, class: 'zb-kolkop', 'text-anchor': 'middle'}, 'Kz'),
    mk('text', {x: xb, y: 26, class: 'zb-kolkop', 'text-anchor': 'middle'}, 'base'), mk('text', {x: xkb, y: 26, class: 'zb-kolkop', 'text-anchor': 'middle'}, 'Kb'));
  svg.append(mk('text', {x: 16, y: top - 14, class: 'zb-noot'}, 'sterker zuur ↑'), mk('text', {x: 664, y: H - 14, class: 'zb-noot', 'text-anchor': 'end'}, 'sterkere base ↓'));
  const yIdx = i => top + i * rij + rij / 2, iH3O = M.KOPPELS.findIndex(p => p.zuur === 'H₃O⁺'), iH2O = M.KOPPELS.findIndex(p => p.zuur === 'H₂O');
  // zones: sterk / zwak / zeer zwak
  svg.append(mk('rect', {x: 40, y: top, width: 600, height: iH3O * rij, class: 'zb-zone-sterk'}), mk('rect', {x: 40, y: yIdx(iH2O) + rij / 2, width: 600, height: (n - iH2O - 1) * rij, class: 'zb-zone-sterk'}));
  M.KOPPELS.forEach((p, i) => {
    const y = yIdx(i), zz = aanwezig.has(p.zuur), bb = aanwezig.has(p.base), szuur = o.zuur === p, sbase = o.base === p;
    if (p.grens) svg.append(mk('line', {x1: 40, x2: 640, y1: y + (p.grens === 'boven' ? rij / 2 : -rij / 2), y2: y + (p.grens === 'boven' ? rij / 2 : -rij / 2), class: 'zb-grens'}));
    const kz = p.kz >= 1 ? (p.zuur === 'H₃O⁺' ? '' : '≫ 1') : p.kz < 1e-14 ? '≪ 10⁻¹⁴' : M.wet(p.kz, 2), kbv = M.kb(p), kbT = kbv >= 1 ? (p.base === 'OH⁻' ? '' : '≫ 1') : kbv < 1e-14 ? '≪ 10⁻¹⁴' : M.wet(kbv, 2);
    svg.append(mk('text', {x: xz, y: y + 5, class: 'zb-f' + (zz ? ' aanwezig' : '') + (szuur ? ' sterkste' : ''), 'text-anchor': 'middle'}, p.zuur));
    svg.append(mk('text', {x: xkz, y: y + 5, class: 'zb-k', 'text-anchor': 'middle'}, kz));
    svg.append(mk('text', {x: xb, y: y + 5, class: 'zb-f' + (bb ? ' aanwezig' : '') + (sbase ? ' sterkste' : ''), 'text-anchor': 'middle'}, p.base));
    svg.append(mk('text', {x: xkb, y: y + 5, class: 'zb-k', 'text-anchor': 'middle'}, kbT));
    if (szuur) svg.append(mk('rect', {x: xz - 78, y: y - rij / 2 + 1, width: 156, height: rij - 2, rx: 6, class: 'zb-kader'}));
    if (sbase) svg.append(mk('rect', {x: xb - 92, y: y - rij / 2 + 1, width: 184, height: rij - 2, rx: 6, class: 'zb-kader'}));
  });
  if (o.zuur && o.base && o.zuur !== o.base) {
    const ia = M.KOPPELS.indexOf(o.zuur), ib = M.KOPPELS.indexOf(o.base), g = mk('g', {class: 'zb-pijl actief'});
    g.append(mk('path', {d: `M${xz + 80},${yIdx(ia)} C ${xz + 150},${yIdx(ia)} ${xb - 160},${yIdx(ib)} ${xb - 94},${yIdx(ib)}`, fill: 'none', 'marker-end': 'url(#zb-kop2)'}));
    g.append(mk('text', {x: xz + 96, y: yIdx(ia) - 8, 'text-anchor': 'start', class: 'zb-hplus'}, 'H⁺'));
    svg.append(g);
  }
  el.replaceChildren(svg);
}
