/* =====================================================================
   Gravitatielab – tekenveld voor een constructie met krachten.
   De leerling tekent één kracht (pijlpunt slepen of met toetsen), meet
   daarna met de geodriehoek. Geodriehoek en vergrootglas zijn overgenomen
   uit natuurkunde/krachten/krachten-tekenen.html (zelfde schaal: 32 per cm,
   nul midden op de lange kant, vergrootglas 2,2×).
   ===================================================================== */
const NS = 'http://www.w3.org/2000/svg', U = 32, rad = a => a * Math.PI / 180, norm = a => (a % 360 + 360) % 360, r1 = x => Math.round(x * 10) / 10;
const fmt = (x, d = 0) => Number(x.toFixed(d)).toLocaleString('nl-NL', { maximumFractionDigits: d, useGrouping: false });
function el(n, a = {}, p) { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }

const CSS = `.tk{display:grid;gap:8px}
.tk .tkvenster{overflow-x:auto;border-radius:10px}
.tk svg{display:block;width:100%;min-width:560px;height:auto;background:#fbfcfe;border:1px solid var(--line);border-radius:10px;user-select:none;-webkit-user-select:none;touch-action:none}
.tk .tkknop{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.tk .tkuitleg{font-size:.88rem;color:var(--muted)}
.tk .gegeven{stroke:#16233b;fill:#16233b}
.tk .eigen{stroke:#c2410c;fill:#c2410c}
.tk .res{stroke:#0f766e;fill:#0f766e}
.tk .hulp{stroke:#5b6578;stroke-dasharray:6 5;fill:none}
.tk .lbl{font:700 16px "Atkinson Hyperlegible",system-ui,sans-serif;paint-order:stroke;stroke:#fbfcfe;stroke-width:5px}
.tk .klein{font:400 13px "Atkinson Hyperlegible",system-ui,sans-serif;fill:#5b6578}
.tk .hit{stroke:transparent;fill:transparent;cursor:grab}
.tk .hit:focus{outline:none}
.tk .focus{fill:none;stroke:#16233b;stroke-width:3}
.tk .g-body{fill:#8fa3b3;fill-opacity:.2;stroke:#17324a;stroke-width:1.2;stroke-linejoin:round;cursor:alias}
.tk #tkGeo:focus{outline:none}.tk #tkGeo:focus-visible .g-body{stroke-width:3}`;
let cssKlaar = false;

/** Geodriehoek-schaal (zelfde opbouw als in Krachten tekenen). */
function geoSchaal() {
  const H = 250, CM = H / 8, pt = (a, r) => ({ x: r * Math.cos(rad(a)), y: r * Math.sin(rad(a)) }), f = n => n.toFixed(2);
  let t = '', d = '', i, a, len;
  for (i = -70; i <= 70; i++) { const x = i * CM / 10; len = i % 10 === 0 ? 11 : (i % 5 === 0 ? 8 : 5); d += 'M' + f(x) + ' 0V' + len; }
  t += `<path d="${d}" stroke="#17324a" stroke-width=".6" fill="none"/>`;
  for (i = -7; i <= 7; i++) t += `<text x="${i * CM}" y="19.5" text-anchor="middle" font-size="9" fill="#17324a">${Math.abs(i)}</text>`;
  d = 'M0 30V124M0 178V' + (H - 3);
  for (a = 10; a <= 170; a += 10) { if (a === 90) continue; const edge = H / (Math.abs(Math.cos(rad(a))) + Math.sin(rad(a))) - 4; if (edge < 186) continue; const s1 = pt(a, 178), e1 = pt(a, edge); d += 'M' + f(s1.x) + ' ' + f(s1.y) + 'L' + f(e1.x) + ' ' + f(e1.y); }
  t += `<path d="${d}" stroke="#1565a8" stroke-width=".8" fill="none" opacity=".8"/>`;
  [45, 135].forEach(a => { const s1 = pt(a, 30), e1 = pt(a, 126); t += `<line x1="${f(s1.x)}" y1="${f(s1.y)}" x2="${f(e1.x)}" y2="${f(e1.y)}" stroke="#1565a8" stroke-width=".8" stroke-dasharray="12 7" opacity=".8"/>`; });
  const b1 = pt(8.5, 166), b2 = pt(171.5, 166);
  t += `<path d="M${f(b1.x)} ${f(b1.y)}A166 166 0 0 1 ${f(b2.x)} ${f(b2.y)}" fill="none" stroke="#ffe84a" stroke-width="15" opacity=".9"/>`;
  d = '';
  for (a = 5; a <= 175; a++) { len = a % 10 === 0 ? 11 : (a % 5 === 0 ? 8 : 5); const s2 = pt(a, 131), e2 = pt(a, 131 + len); d += 'M' + f(s2.x) + ' ' + f(s2.y) + 'L' + f(e2.x) + ' ' + f(e2.y); }
  t += `<path d="${d}" stroke="#1565a8" stroke-width=".7" fill="none"/>`;
  for (a = 10; a <= 170; a += 10) { const pi = pt(a, 151), po = pt(a, 166);
    t += `<text y="3.4" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1565a8" transform="translate(${f(pi.x)} ${f(pi.y)}) rotate(${a - 90})">${a}</text>`;
    t += `<text y="3.2" text-anchor="middle" font-size="9" font-weight="600" fill="#17324a" transform="translate(${f(po.x)} ${f(po.y)}) rotate(${a - 90})">${180 - a}</text>`; }
  t += '<circle r="2.6" fill="#d1124e"/>';
  [[-H + 34, 13], [H - 34, 13], [0, H - 36]].forEach(c => { t += `<circle cx="${c[0]}" cy="${c[1]}" r="9" fill="#17324a" opacity=".85"/><text x="${c[0]}" y="${c[1] + 4.5}" text-anchor="middle" font-size="13" fill="#fff">↻</text>`; });
  return t;
}

function pijlPunten(x, y, hoek, L) {
  const dx = Math.cos(rad(hoek)), dy = -Math.sin(rad(hoek)), tx = x + dx * L, ty = y + dy * L, hl = Math.min(15, L * 0.6), bx = tx - dx * hl, by = ty - dy * hl, w = 6;
  return { tx, ty, bx, by, dx, dy, kop: `${r1(tx)},${r1(ty)} ${r1(bx - dy * w)},${r1(by + dx * w)} ${r1(bx + dy * w)},${r1(by - dx * w)}` };
}
function tekenPijl(g, x, y, hoek, L, klasse, label, labelKant = 1) {
  g.innerHTML = '';
  if (L < 1) return;
  const v = pijlPunten(x, y, hoek, L);
  el('line', { x1: r1(x), y1: r1(y), x2: r1(v.bx), y2: r1(v.by), class: klasse, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  el('polygon', { points: v.kop, class: klasse, stroke: 'none' }, g);
  el('circle', { cx: r1(x), cy: r1(y), r: 4.5, class: klasse }, g);
  if (label) { const nx = -v.dy * labelKant, ny = v.dx * labelKant, t = el('text', { x: r1((x + v.tx) / 2 + nx * 22), y: r1((y + v.ty) / 2 + ny * 22 + 6), class: 'lbl ' + klasse, 'text-anchor': 'middle', stroke: '#fbfcfe' }, g); t.innerHTML = label; }
}

/**
 * Maakt het tekenveld. stap: { context:'zweef'|'motor', alfa, Fz, schaal, naam }
 * opties.toonWaarde: toon de grootte bij de eigen pijl (meer hulp).
 * Geeft { el, controleer() → {ok, melding}, toonConstructie(), zetWaarde(bool) }.
 */
export function maakTekenveld(stap, opties = {}) {
  if (!cssKlaar) { const st = document.createElement('style'); st.textContent = CSS; document.head.append(st); cssKlaar = true; }
  const W = 640, Hh = 440, motor = stap.context === 'motor', A = motor ? { x: 400, y: 215 } : { x: 440, y: 215 };
  const Lz = stap.Fz / stap.schaal * U, doelHoek = 90 + stap.alfa;
  const P = { hoek: 90, L: 2 * U }, G = { x: 150, y: 330, r: 0 }, Q = { x: 540, y: 110 };
  let toonWaarde = !!opties.toonWaarde, klaar = false;
  const wrap = document.createElement('div'); wrap.className = 'tk';
  const venster = document.createElement('div'); venster.className = 'tkvenster'; venster.tabIndex = 0; venster.setAttribute('aria-label', 'Tekenveld; schuif opzij als het niet past'); wrap.appendChild(venster);
  const svg = el('svg', { viewBox: `0 0 ${W} ${Hh}`, role: 'group', 'aria-label': 'Tekenveld voor de constructie' }, venster);
  const alles = el('g', { id: 'tkAlles' }, svg);
  const decor = el('g', {}, alles);
  // ondergrond / context
  if (motor) {
    const beta = 90 - stap.alfa, dx = (Hh - 60 - A.y) / Math.tan(rad(beta)), C = { x: A.x + dx, y: Hh - 60 };
    el('line', { x1: 0, y1: C.y, x2: W, y2: C.y, stroke: '#9aa3ad', 'stroke-width': 3 }, decor);
    for (let x = 6; x < W; x += 18) el('line', { x1: x, y1: C.y + 2, x2: x - 10, y2: C.y + 14, stroke: '#c9d4e5', 'stroke-width': 1.5 }, decor);
    el('line', { x1: C.x, y1: C.y, x2: A.x - (C.x - A.x) * 0.35, y2: A.y - (C.y - A.y) * 0.35, stroke: '#9aa3ad', 'stroke-width': 2, 'stroke-dasharray': '3 5' }, decor);
    el('circle', { cx: C.x, cy: C.y - 2, r: 5, fill: '#16233b' }, decor);
    el('text', { x: C.x + 10, y: C.y - 8, class: 'klein' }, decor).textContent = 'contactpunt';
    el('text', { x: A.x + 12, y: A.y - 10, class: 'klein' }, decor).textContent = 'zwaartepunt Z';
    el('text', { x: 14, y: 30, class: 'klein' }, decor).textContent = '← naar het midden van de bocht';
  } else {
    const L = 175, Pv = { x: A.x - L * Math.sin(rad(stap.alfa)), y: A.y - L * Math.cos(rad(stap.alfa)) };
    el('line', { x1: 70, y1: 20, x2: 70, y2: Hh - 20, stroke: '#9aa3ad', 'stroke-width': 8 }, decor);
    el('line', { x1: 70, y1: Pv.y, x2: Pv.x, y2: Pv.y, stroke: '#9aa3ad', 'stroke-width': 4 }, decor);
    el('line', { x1: Pv.x, y1: Pv.y, x2: A.x, y2: A.y, stroke: '#7a8492', 'stroke-width': 2.5 }, decor);
    el('line', { x1: A.x, y1: A.y, x2: A.x + (A.x - Pv.x) * 0.3, y2: A.y + (A.y - Pv.y) * 0.3, stroke: '#9aa3ad', 'stroke-width': 2, 'stroke-dasharray': '3 5' }, decor);
    el('rect', { x: A.x - 18, y: A.y + 6, width: 36, height: 8, rx: 3, fill: '#e3c08d', stroke: '#16233b', 'stroke-width': 1.2 }, decor);
    el('text', { x: 80, y: Hh - 26, class: 'klein' }, decor).textContent = 'as';
    el('text', { x: Pv.x + 8, y: Pv.y - 8, class: 'klein' }, decor).textContent = 'ketting';
  }
  el('line', { x1: 20, y1: A.y, x2: W - 20, y2: A.y, stroke: '#e3e8f0', 'stroke-width': 1 }, decor);
  // krachtenschaal: een vast lijntje van 1 cm met het aantal newton (zoals in Krachten tekenen)
  el('path', { d: `M500 414v12m0 -6h${U}m0 -6v12`, fill: 'none', stroke: '#16233b', 'stroke-width': 2 }, decor);
  el('text', { x: 508 + U, y: 425, class: 'klein' }, decor).textContent = `1 cm ≙ ${fmt(stap.schaal)} N`;
  const gz = el('g', {}, alles), gres = el('g', {}, alles), geigen = el('g', {}, alles);
  tekenPijl(gz, A.x, A.y, 270, Lz, 'gegeven', 'F<tspan baseline-shift="sub" font-size="11">z</tspan>', -1);
  // geodriehoek
  const geo = el('g', { id: 'tkGeo', tabindex: 0, role: 'group', 'aria-label': 'Geodriehoek. Pijltjestoetsen verplaatsen; A en D draaien één graad.' }, alles);
  geo.hidden = true; geo.style.display = 'none';
  const gs = el('g', { transform: 'scale(1.024)' }, geo);
  const gBody = el('polygon', { class: 'g-body', points: '-250,0 250,0 0,250' }, gs);
  const gMove = el('path', { d: 'M-177 0A177 177 0 0 0 177 0Z', fill: '#000', 'fill-opacity': 0, style: 'cursor:move' }, gs);
  const gSchaal = el('g', { 'pointer-events': 'none' }, gs); gSchaal.innerHTML = geoSchaal();
  // eigen pijl en greep
  const focusKop = el('circle', { r: 17, class: 'focus' }, svg); focusKop.style.display = 'none';
  const kopHit = el('circle', { r: 22, class: 'hit', tabindex: 0, role: 'button', 'aria-label': 'Pijlpunt van je kracht. Links en rechts draaien, omhoog en omlaag langer of korter.' }, svg);
  // vergrootglas
  const lens = el('g', {}, svg); lens.style.display = 'none';
  const cp = el('clipPath', { id: 'tkLensClip' }, lens); el('circle', { r: 80 }, cp);
  const lg = el('g', { 'clip-path': 'url(#tkLensClip)', 'pointer-events': 'none' }, lens); el('circle', { r: 80, fill: '#fbfcfe' }, lg);
  const use = el('use', { href: '#tkAlles' }, lg);
  el('circle', { r: 80, fill: 'none', stroke: '#16233b', 'stroke-width': 4 }, lens);
  const lensHit = el('circle', { r: 82, fill: '#000', 'fill-opacity': 0, tabindex: 0, role: 'group', 'aria-label': 'Vergrootglas. Verplaats met de pijltjestoetsen.', style: 'cursor:move' }, lens);

  const knoppen = document.createElement('div'); knoppen.className = 'tkknop';
  knoppen.innerHTML = `<button type="button" class="chipbtn" data-tk="geo" aria-pressed="false">Geodriehoek</button><button type="button" class="chipbtn" data-tk="lens" aria-pressed="false">Vergrootglas</button><span class="tkuitleg">Sleep de punt van je pijl. Toetsen: ← → draaien, ↑ ↓ langer/korter (Shift: grotere stap). Geodriehoek: sleep het midden om te schuiven en de rand om te draaien; toetsen A en D draaien.</span>`;
  wrap.appendChild(knoppen);

  function teken() {
    tekenPijl(geigen, A.x, A.y, P.hoek, P.L, 'eigen', toonWaarde ? `${fmt(P.L / U * stap.schaal)} N` : stap.naam.includes('w') ? 'F<tspan baseline-shift="sub" font-size="11">w</tspan>' : 'F<tspan baseline-shift="sub" font-size="11">s</tspan>');
    const v = pijlPunten(A.x, A.y, P.hoek, P.L);
    kopHit.setAttribute('cx', r1(v.tx)); kopHit.setAttribute('cy', r1(v.ty)); focusKop.setAttribute('cx', r1(v.tx)); focusKop.setAttribute('cy', r1(v.ty));
    kopHit.setAttribute('aria-valuetext', `${fmt(P.L / U, 1)} cm, ${fmt(norm(P.hoek))} graden`);
  }
  function zetGeo() { geo.setAttribute('transform', `translate(${r1(G.x)} ${r1(G.y)}) rotate(${r1(G.r)})`); }
  function zetLens() { lens.setAttribute('transform', `translate(${r1(Q.x)} ${r1(Q.y)})`); use.setAttribute('transform', `scale(2.2) translate(${r1(-Q.x)} ${r1(-Q.y)})`); }
  const pt = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return { x: p.x, y: p.y }; };
  function sleep(doel, start) {
    doel.addEventListener('pointerdown', e => {
      if (e.button !== 0) return; e.preventDefault(); const mv = start(pt(e)); if (!mv) return; doel.focus({ preventScroll: true });
      const move = ev => { if (ev.pointerId === e.pointerId) { ev.preventDefault(); mv(pt(ev)); } };
      const up = ev => { if (ev.pointerId !== e.pointerId) return; doel.removeEventListener('pointermove', move); ['pointerup', 'pointercancel'].forEach(t => doel.removeEventListener(t, up)); };
      doel.addEventListener('pointermove', move); ['pointerup', 'pointercancel'].forEach(t => doel.addEventListener(t, up));
      try { doel.setPointerCapture(e.pointerId); } catch (x) { }
    });
  }
  function richt(hoek, L) { P.hoek = norm(Math.round(hoek)); P.L = Math.max(U * 0.5, Math.min(U * 8, Math.round(L / U * 20) / 20 * U)); teken(); }
  sleep(kopHit, p => { if (klaar) return null; const v = pijlPunten(A.x, A.y, P.hoek, P.L), ox = v.tx - p.x, oy = v.ty - p.y; return q => { const vx = q.x + ox - A.x, vy = q.y + oy - A.y; richt(Math.atan2(-vy, vx) * 180 / Math.PI, Math.hypot(vx, vy)); }; });
  kopHit.addEventListener('keydown', e => {
    if (klaar) return; const s = e.shiftKey ? 5 : 1;
    if (e.key === 'ArrowLeft') { e.preventDefault(); richt(P.hoek + s, P.L); } else if (e.key === 'ArrowRight') { e.preventDefault(); richt(P.hoek - s, P.L); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); richt(P.hoek, P.L + U * 0.05 * s * 2); } else if (e.key === 'ArrowDown') { e.preventDefault(); richt(P.hoek, P.L - U * 0.05 * s * 2); }
  });
  kopHit.addEventListener('focus', () => { let z = true; try { z = kopHit.matches(':focus-visible'); } catch (x) { } focusKop.style.display = z ? '' : 'none'; });
  kopHit.addEventListener('blur', () => { focusKop.style.display = 'none'; });
  sleep(gMove, p => { const ox = G.x - p.x, oy = G.y - p.y; return q => { G.x = Math.max(10, Math.min(W - 10, q.x + ox)); G.y = Math.max(10, Math.min(Hh - 10, q.y + oy)); if (Math.hypot(G.x - A.x, G.y - A.y) < 8) { G.x = A.x; G.y = A.y; } zetGeo(); }; });
  sleep(gBody, p => { const off = Math.atan2(p.y - G.y, p.x - G.x) * 180 / Math.PI - G.r; return q => { let r = norm(Math.atan2(q.y - G.y, q.x - G.x) * 180 / Math.PI - off); for (const k of [0, 90, 180, 270, 360]) if (Math.abs(r - k) < 2) { r = k % 360; break; } G.r = r; zetGeo(); }; });
  geo.addEventListener('keydown', e => { const s = e.shiftKey ? 8 : 1, d = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key], k = e.key.toLowerCase();
    if (d) { e.preventDefault(); G.x += d[0]; G.y += d[1]; zetGeo(); } else if (k === 'a' || k === 'd') { e.preventDefault(); G.r = norm(G.r + (k === 'a' ? -1 : 1)); zetGeo(); } });
  sleep(lensHit, p => { const ox = Q.x - p.x, oy = Q.y - p.y; return q => { Q.x = q.x + ox; Q.y = q.y + oy; zetLens(); }; });
  lensHit.addEventListener('keydown', e => { const s = e.shiftKey ? 8 : 1, d = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; if (d) { e.preventDefault(); Q.x += d[0]; Q.y += d[1]; zetLens(); } });
  knoppen.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => {
    const aan = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(aan));
    if (b.dataset.tk === 'geo') { geo.hidden = !aan; geo.style.display = aan ? '' : 'none'; } else { lens.style.display = aan ? '' : 'none'; zetLens(); }
  });
  teken(); zetGeo(); zetLens();

  return {
    el: wrap,
    centreer() { requestAnimationFrame(() => { const b = svg.getBoundingClientRect().width; if (b > venster.clientWidth + 2) venster.scrollLeft = (A.x - 60) / W * b - venster.clientWidth / 2; }); },
    zetWaarde(b) { toonWaarde = b; teken(); },
    controleer() {
      const dh = Math.abs(((P.hoek - doelHoek) % 360 + 540) % 360 - 180), Lcm = P.L / U, vert = Lcm * Math.sin(rad(P.hoek)), Lzcm = stap.Fz / stap.schaal;
      if (dh > 3) return { ok: false, melding: `De richting klopt niet. ${stap.naam} werkt langs de ${motor ? 'lijn van het contactpunt naar het zwaartepunt' : 'ketting'}, schuin omhoog naar ${motor ? 'Z toe' : 'het ophangpunt'}.` };
      if (Math.abs(vert - Lzcm) > 0.12) return { ok: false, melding: `De richting is goed, de lengte nog niet. Het verticale deel van je pijl moet even groot zijn als F<sub>z</sub> (${fmt(Lzcm, 1)} cm). Je pijl is nu ${vert > Lzcm ? 'te lang' : 'te kort'}.` };
      return { ok: true };
    },
    toonConstructie(animeer = true) {
      klaar = true; P.hoek = doelHoek; P.L = stap.Fs / stap.schaal * U; teken();
      const v = pijlPunten(A.x, A.y, P.hoek, P.L), Lm = (stap.Fs * Math.sin(rad(stap.alfa))) / stap.schaal * U;
      const hulp = el('g', {}, gres);
      const kopie = el('g', {}, hulp);
      const res = el('g', {}, gres);
      const stappen = [
        () => tekenPijl(kopie, v.tx, v.ty, 270, Lz, 'gegeven hulp', ''),
        () => { el('line', { x1: r1(A.x - Lm), y1: r1(A.y), x2: r1(v.tx), y2: r1(v.ty), class: 'hulp' }, hulp); },
        () => tekenPijl(res, A.x, A.y, 180, Lm, 'res', 'F<tspan baseline-shift="sub" font-size="11">mpz</tspan>', 1)
      ];
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!animeer || reduced) stappen.forEach(f => f()); else stappen.forEach((f, i) => setTimeout(f, 500 + i * 700));
    }
  };
}
