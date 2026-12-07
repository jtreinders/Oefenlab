/* =====================================================================
   Chemie van het leven – tekeningen (SVG als tekst)
   Een vet (glycerol met drie vetzuurstaarten, cis-knikken bij C=C),
   suikers als ringen, een stukje DNA als ladder, en de eiwitstructuren.
   ===================================================================== */
import {vetzuur, mono, PAAR, BRUG, BASE} from './model.js';

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const tx = (x, y, t, cls, anker = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anker}" dominant-baseline="central">${esc(t).replace(/[₀-₉]/g, c => `<tspan class="bc-sub">${SUBS.indexOf(c)}</tspan>`)}</text>`;
const svg = (w, h, inhoud, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" class="bc-svg" role="img" aria-label="${esc(label)}">${inhoud}</svg>`;

/* ---------- vet ---------- */
function staart(x0, y0, v) {
  // skeletformule: zigzag; bij elke cis-dubbele binding knikt de keten
  let s = '', x = x0, y = y0, hoek = 0;
  const L = 22, pts = [[x, y]];
  for (let i = 1; i < v.C; i++) {           // C2 .. Cn (C1 is de C=O)
    const z = (i % 2 ? -1 : 1) * Math.PI / 6;
    if (v.plek.includes(i)) hoek += Math.PI / 7;            // knik na de cis-binding
    x += L * Math.cos(hoek + z); y += L * Math.sin(hoek + z); pts.push([x, y]);
  }
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1], pts[i]];
    s += `<line class="bc-b" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
    if (v.plek.includes(i)) { // tweede lijn van de dubbele binding, iets naar binnen
      const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy), ox = -dy / n * 4.5, oy = dx / n * 4.5;
      s += `<line class="bc-b bc-cc" x1="${(a[0] + ox + dx * .15).toFixed(1)}" y1="${(a[1] + oy + dy * .15).toFixed(1)}" x2="${(b[0] + ox - dx * .15).toFixed(1)}" y2="${(b[1] + oy - dy * .15).toFixed(1)}"/>`;
    }
  }
  return {s, eind: pts.at(-1)};
}
export function vetSvg(ids, o = {}) {
  let s = '';
  const ys = [80, 215, 350];
  s += `<rect class="bc-glyc" x="14" y="50" width="74" height="330" rx="12"/>` + tx(51, 398, 'glycerol', 'bc-lbl');
  ys.forEach((y, i) => {
    const v = vetzuur(ids[i]);
    s += tx(50, y, i === 1 ? 'CH' : 'CH₂', 'bc-c');
    if (i < 2) s += `<line class="bc-b" x1="50" y1="${y + 14}" x2="50" y2="${ys[i + 1] - 14}"/>`;
    s += `<line class="bc-b" x1="72" y1="${y}" x2="98" y2="${y}"/>` + tx(108, y, 'O', 'bc-x');
    s += `<rect class="bc-ester" x="96" y="${y - 42}" width="58" height="56" rx="10"/>`;
    s += `<line class="bc-b" x1="118" y1="${y}" x2="138" y2="${y}"/>` + tx(146, y, 'C', 'bc-c');
    s += `<line class="bc-b" x1="143" y1="${y - 10}" x2="143" y2="${y - 26}"/><line class="bc-b" x1="149" y1="${y - 10}" x2="149" y2="${y - 26}"/>` + tx(146, y - 34, 'O', 'bc-x');
    const st = staart(156, y, v);
    s += st.s + tx(172, y - 34, `${v.naam}${v.cc ? ` (${v.cc} C=C, cis)` : ' (verzadigd)'}`, 'bc-lbl', 'start');
  });
  if (o.verzeping) s += tx(400, 420, 'Verzepen: de drie esterbindingen splitsen met OH⁻', 'bc-noot');
  return svg(720, 440, s, o.label || 'triglyceride: glycerol met drie vetzuren');
}

/* ---------- suikers ---------- */
function ring(cx, cy, m, naam, cls) {
  const R = 42, pts = [];
  for (let i = 0; i < m.ring; i++) { const a = -Math.PI / 2 + 2 * Math.PI * i / m.ring + (m.ring === 5 ? 0 : Math.PI / 6); pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
  let s = `<polygon class="bc-ring ${cls}" points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}"/>`;
  s += tx(pts[0][0], pts[0][1], 'O', 'bc-xk');
  s += tx(cx, cy + 64, naam, 'bc-lbl');
  return {s, links: [cx - R, cy], rechts: [cx + R, cy]};
}
export function suikerSvg(a, b, o = {}) {
  let s = '';
  if (!b) { const r = ring(160, 110, mono(a), mono(a).naam, mono(a).kleur); s = r.s + tx(160, 40, 'C₆H₁₂O₆', 'bc-c'); return svg(320, 200, s, mono(a).naam); }
  if (o.los) {
    const r1 = ring(110, 110, mono(a), mono(a).naam, mono(a).kleur), r2 = ring(330, 110, mono(b), mono(b).naam, mono(b).kleur);
    s = r1.s + r2.s + tx(220, 110, '+', 'bc-plus') + tx(220, 40, 'C₆H₁₂O₆ + C₆H₁₂O₆', 'bc-c');
    s += tx(470, 110, '→', 'bc-plus');
    const r3 = ring(560, 110, mono(a), '', mono(a).kleur), r4 = ring(690, 110, mono(b), '', mono(b).kleur);
    s += r3.s + r4.s + `<line class="bc-b" x1="${r3.rechts[0]}" y1="110" x2="612" y2="110"/>` + tx(625, 110, 'O', 'bc-xk') + `<line class="bc-b" x1="638" y1="110" x2="${r4.links[0]}" y2="110"/>`;
    s += tx(625, 170, 'C₁₂H₂₂O₁₁ + H₂O', 'bc-c');
    return svg(780, 210, s, `${mono(a).naam} en ${mono(b).naam} vormen een disacharide`);
  }
  return svg(320, 200, s, 'suikers');
}
export function polySvg(n = 5, o = {}) {
  let s = '', x = 70;
  for (let i = 0; i < n; i++) {
    const r = ring(x, 100, mono('glc'), '', 'a');
    s += r.s;
    if (i < n - 1) s += `<line class="bc-b" x1="${x + 34}" y1="100" x2="${x + 52}" y2="100"/>` + tx(x + 62, 100, 'O', 'bc-xk') + `<line class="bc-b" x1="${x + 72}" y1="100" x2="${x + 90}" y2="100"/>`;
    x += 124;
  }
  s += tx(x - 40, 100, '…', 'bc-plus') + tx((x - 70) / 2 + 20, 170, o.tekst || 'zetmeel: een lange keten van glucose-eenheden', 'bc-lbl');
  return svg(x + 10, 200, s, o.tekst || 'polysacharide');
}

/* ---------- DNA ---------- */
export function dnaSvg(streng, o = {}) {
  const n = streng.length, RY = 44, H = 80 + n * RY;
  let s = `<line class="bc-ruggen" x1="120" y1="40" x2="120" y2="${H - 30}"/><line class="bc-ruggen" x1="520" y1="40" x2="520" y2="${H - 30}"/>`;
  s += tx(120, 22, o.rna ? 'DNA-streng' : 'streng 1', 'bc-lbl') + tx(520, 22, o.rna ? 'RNA' : 'streng 2 (complementair)', 'bc-lbl');
  [...streng].forEach((b, i) => {
    const y = 60 + i * RY, p = o.rna ? (PAAR[b] === 'T' ? 'U' : PAAR[b]) : PAAR[b], toon = o.verberg ? '?' : p;
    s += `<circle class="bc-fosfaat" cx="120" cy="${y}" r="7"/><circle class="bc-fosfaat" cx="520" cy="${y}" r="7"/>`;
    s += `<rect class="bc-base b${b}" x="130" y="${y - 15}" width="150" height="30" rx="6"/>` + tx(205, y, `${b}  ${BASE[b]}`, 'bc-bt');
    s += `<rect class="bc-base b${o.verberg ? 'q' : p === 'U' ? 'U' : p}" x="360" y="${y - 15}" width="150" height="30" rx="6"/>` + tx(435, y, o.verberg ? '?' : `${toon}  ${BASE[toon]}`, 'bc-bt');
    const k = BRUG[b];
    for (let j = 0; j < k; j++) { const yy = y + (j - (k - 1) / 2) * 8; s += `<line class="bc-hb" x1="284" y1="${yy}" x2="356" y2="${yy}"/>`; }
  });
  s += tx(320, H - 10, o.verberg ? 'De stippellijnen zijn waterstofbruggen.' : `${[...streng].reduce((t, b) => t + BRUG[b], 0)} waterstofbruggen (A–T: 2, G–C: 3)`, 'bc-noot');
  return svg(640, H + 10, s, o.label || `DNA met de basen ${streng}`);
}

/* ---------- eiwitstructuren ---------- */
export function eiwitSvg(niveau) {
  let s = '';
  if (niveau === 'primair') {
    const aa = ['Gly', 'Ala', 'Ser', 'Cys', 'Val', 'Leu', 'Lys', 'Glu'];
    aa.forEach((a, i) => { const x = 60 + i * 72; s += `<circle class="bc-aa" cx="${x}" cy="110" r="27"/>` + tx(x, 110, a, 'bc-bt'); if (i) s += `<line class="bc-b" x1="${x - 45}" y1="110" x2="${x - 27}" y2="110"/>`; });
    s += tx(310, 175, 'peptidebindingen tussen de aminozuren', 'bc-lbl');
  } else if (niveau === 'secundair') {
    let d = 'M40 110'; for (let i = 0; i < 9; i++) d += ` c 20 -70, 50 -70, 60 0 s 0 70, -30 70`;
    s += `<path class="bc-helix" d="M40 110 ${Array.from({length: 9}, (_, i) => `C ${70 + i * 60} 30, ${90 + i * 60} 190, ${100 + i * 60} 110`).join(' ')}"/>`;
    for (let i = 0; i < 8; i++) s += `<line class="bc-hb" x1="${85 + i * 60}" y1="70" x2="${85 + i * 60}" y2="150"/>`;
    s += tx(320, 185, 'α-helix: waterstofbruggen (stippels) houden de spiraal in vorm', 'bc-lbl');
    void d;
  } else if (niveau === 'tertiair') {
    s += `<path class="bc-helix" d="M80 150 C 40 60, 160 30, 200 90 S 300 170, 340 90 S 470 30, 520 100 S 430 190, 330 160 S 160 200, 140 120"/>`;
    s += `<line class="bc-hb" x1="200" y1="90" x2="330" y2="160"/><line class="bc-hb" x1="340" y1="90" x2="140" y2="120"/>` + tx(270, 116, 'S–S', 'bc-c') ;
    s += tx(300, 205, 'de hele keten vouwt; zijgroepen binden aan elkaar', 'bc-lbl');
  } else {
    s += `<path class="bc-helix" d="M70 140 C 40 60, 170 40, 200 100 S 120 190, 90 150"/><path class="bc-helix b2" d="M260 140 C 230 60, 360 40, 390 100 S 310 190, 280 150"/><path class="bc-helix" d="M450 140 C 420 60, 550 40, 580 100 S 500 190, 470 150"/>`;
    s += tx(320, 205, 'meer ketens vormen samen één eiwit', 'bc-lbl');
  }
  return svg(640, 225, s, `eiwit: ${niveau}e structuur`);
}
