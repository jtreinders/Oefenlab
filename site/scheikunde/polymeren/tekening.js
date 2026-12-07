/* =====================================================================
   Polymeren – structuurformules als rijen tekenen (SVG als tekst)
   Een rij is een keten van eenheden (C, O, N of een label) met groepen
   erboven en eronder. Ontbrekende H-atomen tekent de functie zelf.
   Opties per rij: openL/openR (bindingen naar de rest van het polymeer),
   haak [i, j] (herhalingseenheid tussen haken met n), groep/weg per eenheid.
   ===================================================================== */
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const tx = (x, y, t, cls, anker = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anker}" dominant-baseline="central">${esc(t).replace(/[₀-₉]/g, c => `<tspan class="pg-sub">${SUBS.indexOf(c)}</tspan>`)}</text>`;
const tekstBreed = t => t.replace(/[₀-₉]/g, '').length * 10.5 + t.replace(/[^₀-₉]/g, '').length * 7;
const VAL = {C: 4, N: 3, O: 2};
const waarde = g => g === 'O' ? 2 : 1;
const OPEN = 30, HOOG = 150;

function breedte(u) { return u.t === 'label' ? Math.max(26, tekstBreed(u.l) + 12) : 52; }
export function rijBreedte(r) { return r.units.reduce((t, u) => t + breedte(u), 0) + (r.openL ? OPEN : 0) + (r.openR ? OPEN : 0) + (r.haak ? 26 : 0); }
const heeftHoogte = r => r.units.some(u => u.up || u.down || u.t === 'C' || u.t === 'N');

/* één rij tekenen met het midden van de keten op hoogte y, beginnend op x0 */
function rij(r, x0, y) {
  const n = r.units.length, xs = [];
  let x = x0 + (r.openL ? OPEN : 0) + (r.haak ? 13 : 0);
  r.units.forEach(u => { const w = breedte(u); xs.push(x + w / 2); x += w; });
  let achter = '', s = '';
  const half = u => u.t === 'label' ? breedte(u) / 2 - 4 : 9;
  // markeringen (groep: ester/amide, weg: atomen die samen water vormen)
  for (const soort of ['groep', 'weg']) {
    let i = 0;
    while (i < n) {
      if (!r.units[i][soort]) { i++; continue; }
      let j = i; while (j + 1 < n && r.units[j + 1][soort]) j++;
      const L = xs[i] - breedte(r.units[i]) / 2 + 3, R = xs[j] + breedte(r.units[j]) / 2 - 3;
      const boven = r.units.slice(i, j + 1).some(u => u.up), onder = r.units.slice(i, j + 1).some(u => u.down);
      achter += `<rect class="pg-${soort}" x="${L}" y="${y - (boven ? 60 : 20)}" width="${R - L}" height="${(boven ? 60 : 20) + (onder ? 60 : 20)}" rx="10"/>`;
      i = j + 1;
    }
  }
  // bindingen in de keten
  for (let i = 1; i < n; i++) {
    const a = r.units[i - 1], b = r.units[i], o = b.b ?? 1;
    if (!o) continue;
    const x1 = xs[i - 1] + half(a), x2 = xs[i] - half(b);
    if (o === 1) s += `<line class="pg-b" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
    else for (const d of o === 2 ? [-3, 3] : [-5, 0, 5]) s += `<line class="pg-b" x1="${x1}" y1="${y + d}" x2="${x2}" y2="${y + d}"/>`;
  }
  if (r.openL) s += `<line class="pg-b" x1="${x0}" y1="${y}" x2="${xs[0] - half(r.units[0])}" y2="${y}"/>`;
  if (r.openR) s += `<line class="pg-b" x1="${xs[n - 1] + half(r.units[n - 1])}" y1="${y}" x2="${x + (r.haak ? 13 : 0) + OPEN}" y2="${y}"/>`;
  // atomen, groepen en H-atomen
  r.units.forEach((u, i) => {
    const cx = xs[i];
    if (u.t === 'label') { s += tx(cx, y, u.l, u.l === 'H' ? 'pg-h' : 'pg-c'); return; }
    s += tx(cx, y, u.t, u.t === 'C' ? 'pg-c' : 'pg-x');
    const links = i > 0 ? (r.units[i].b ?? 1) : r.openL ? 1 : 0, rechts = i < n - 1 ? (r.units[i + 1].b ?? 1) : r.openR ? 1 : 0;
    let nodig = VAL[u.t] - links - rechts - (u.up ? waarde(u.up) : 0) - (u.down ? waarde(u.down) : 0);
    const plek = {up: u.up, down: u.down};
    for (const k of u.t === 'N' ? ['down', 'up'] : ['up', 'down']) if (nodig > 0 && !plek[k]) { plek[k] = 'H'; nodig--; }
    for (const [k, dy] of [['up', -1], ['down', 1]]) {
      const g = plek[k]; if (!g) continue;
      const ly = y + dy * 44;
      if (g === 'O' && u.t === 'C') { for (const d of [-3, 3]) s += `<line class="pg-b" x1="${cx + d}" y1="${y + dy * 12}" x2="${cx + d}" y2="${ly - dy * 12}"/>`; }
      else s += `<line class="pg-b" x1="${cx}" y1="${y + dy * 12}" x2="${cx}" y2="${ly - dy * 12}"/>`;
      s += tx(cx, ly, g, g === 'H' ? 'pg-h' : /^C/.test(g) ? 'pg-c' : 'pg-x');
    }
    if (nodig > 0) { // een H naar buiten aan het eind van de rij
      const naarLinks = i === 0 && !r.openL, hx = naarLinks ? cx - 40 : cx + 40;
      s += `<line class="pg-b" x1="${naarLinks ? hx + 9 : cx + 9}" y1="${y}" x2="${naarLinks ? cx - 9 : hx - 9}" y2="${y}"/>` + tx(hx, y, 'H', 'pg-h');
    }
  });
  if (r.haak) {
    const [i, j] = r.haak, L = xs[i] - breedte(r.units[i]) / 2 - 8, R = xs[j] + breedte(r.units[j]) / 2 + 8;
    s += `<path class="pg-haak" d="M${L + 7} ${y - 62} H${L} V${y + 62} H${L + 7}"/><path class="pg-haak" d="M${R - 7} ${y - 62} H${R} V${y + 62} H${R - 7}"/>` + tx(R + 9, y + 60, 'n', 'pg-n', 'start');
  }
  return achter + s;
}

/* regels: [[item, item, …], …]; item = {rij} of {tekst, cls} */
export function teken(regels, o = {}) {
  const GAP = 18;
  const maat = it => it.rij ? rijBreedte(it.rij) + (it.rij.openR ? 0 : 30) : tekstBreed(it.tekst) + 16;
  const hoog = regel => regel.some(it => it.rij && heeftHoogte(it.rij)) ? HOOG : 56;
  const W = Math.max(...regels.map(rg => rg.reduce((t, it) => t + maat(it), 0) + GAP * (rg.length - 1))) + 40;
  let y = 0, s = '';
  regels.forEach(rg => {
    const h = hoog(rg), my = y + h / 2, totaal = rg.reduce((t, it) => t + maat(it), 0) + GAP * (rg.length - 1);
    let x = (W - totaal) / 2;
    rg.forEach(it => {
      if (it.rij) s += rij(it.rij, x + (it.rij.openL ? 0 : 30) / 2, my);
      else s += tx(x + maat(it) / 2, my, it.tekst, it.cls || 'pg-tekst');
      x += maat(it) + GAP;
    });
    y += h;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${y}" class="pg-svg${o.klein ? ' klein' : ''}" role="img" aria-label="${esc(o.label || 'structuurformules')}"${o.klein ? '' : ` style="max-height:${Math.min(520, y * 1.15)}px"`}>${s}</svg>`;
}
