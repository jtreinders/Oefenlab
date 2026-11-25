/* =====================================================================
   gedeeld/grafiek.js — assenstelsel met grafieken voor de wiskundelabs.

   Gewoon script (geen module). Laden met:
     <script src="../gedeeld/grafiek.js"></script>
   Daarna is window.OefenGrafiek beschikbaar.

   OefenGrafiek.grafiek(g) geeft {svg, alt, vb, omzet} terug. Zet svg in een
   <svg viewBox="0 0 560 520">. omzet(sx, sy) rekent een punt in de svg om naar
   coördinaten (x, y); dat gebruik je bij slepen.

   g = {
     v:        venster {x0, x1, y0, y1}; maak er een met venster(punten) of gebruik VAST
     titel:    tekst bovenin (meestal de formule)
     f:        [{f: x => y, cls: 'g-f'|'g-f2'|'g-f3'|'g-spook', van, tot}]
     punten:   [{x, y, t: 'label', cls: 'top', plaats: 'onder', open: true}]
     symas:    x van een verticale stippellijn (symmetrieas)
     vlijn:    [{x, t}] verticale stippellijnen;  hlijn: [{y, t}] horizontale
     band:     [{van, tot}] lichte verticale band (bijv. waar f > g)
     xinterval:[{van, tot, openL, openR}] dikke lijn op de x-as (oplossing)
     segment:  [{x1, y1, x2, y2, cls, t}] lijnstukken (bijv. een driehoek)
     letters:  [{x, y, t, kleur}] grote letters bij grafieken (A, B, C)
     handles:  [{k, x, y, naam}] sleepbare punten (klasse .handle, met toetsenbord)
     leeg:     tekst in een leeg assenstelsel
     alt:      beschrijving voor schermlezers
   }
   Kleuren en lijnen staan in de stijl die dit script één keer toevoegt.
   Alles in de vakkleur (--vak), zonder externe bestanden.
   ===================================================================== */
(function () {
  'use strict';
  if (window.OefenGrafiek) return;
  const W = 560, H = 520, L = 40, R = 22, T = 18, B = 34;
  const CSS = `
.g-grid{stroke:var(--ol-line,#d6dde8);stroke-width:1}
.g-as{stroke:var(--ol-ink,#16233b);stroke-width:2}
.g-num{font-size:13px;fill:var(--ol-soft,#4b5563)}
.g-asnaam{font-size:16px;font-style:italic;font-weight:700;fill:var(--ol-ink,#16233b)}
.g-titel{font-size:20px;font-weight:700;fill:var(--ol-ink,#16233b);paint-order:stroke;stroke:#fff;stroke-width:5px}
.g-f{fill:none;stroke:var(--vak,#1d4fd8);stroke-width:3.5;stroke-linejoin:round}
.g-f2{fill:none;stroke:#b45309;stroke-width:3;stroke-dasharray:10 6}
.g-f3{fill:none;stroke:#7c3aed;stroke-width:3;stroke-dasharray:3 5;stroke-linecap:round}
.g-spook{fill:none;stroke:var(--ol-soft,#4b5563);stroke-width:2;stroke-dasharray:6 6}
.g-symas,.g-hulp{stroke:var(--ol-ink,#16233b);stroke-width:1.5;stroke-dasharray:6 6}
.g-band{fill:var(--vak-soft,#e0e8ff);opacity:.75}
.g-int{stroke:var(--vak,#1d4fd8);stroke-width:7;stroke-linecap:butt}
.g-seg{stroke:var(--ol-ink,#16233b);stroke-width:3}
.g-seg2{stroke:#b45309;stroke-width:3;stroke-dasharray:8 5}
.g-pt{fill:var(--ol-ink,#16233b);stroke:#fff;stroke-width:2}
.g-pt.top{fill:var(--vak,#1d4fd8)}
.g-pt.open{fill:#fff;stroke:var(--vak,#1d4fd8);stroke-width:3}
.g-ptt{font-size:15px;font-weight:700;fill:var(--ol-ink,#16233b);paint-order:stroke;stroke:#fff;stroke-width:5px}
.g-letter{font-size:22px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:6px}
.g-leeg{font-size:20px;fill:var(--ol-soft,#4b5563)}
svg .handle{fill:var(--vak,#1d4fd8);stroke:#fff;stroke-width:3;cursor:grab;touch-action:none}
svg .handle:focus-visible{outline:3px solid var(--ol-ink,#16233b);outline-offset:2px}`;
  function stijl() {
    if (document.getElementById('oefengrafiek-stijl')) return;
    const s = document.createElement('style'); s.id = 'oefengrafiek-stijl'; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  stijl();

  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nl = n => { const r = Math.round(n * 1000) / 1000; return (Object.is(r, -0) ? '0' : String(r)).replace('.', ',').replace('-', '−'); };
  const klem = (x, a, b) => Math.max(a, Math.min(b, x));
  const f1 = n => +n.toFixed(1);
  const stapVoor = r => r <= 18 ? 1 : r <= 36 ? 2 : r <= 90 ? 5 : r <= 180 ? 10 : r <= 360 ? 20 : r <= 900 ? 50 : r <= 1800 ? 100 : Math.pow(10, Math.ceil(Math.log10(r / 18)));
  const VAST = { x0: -10, x1: 10, y0: -10, y1: 10 }, GROOT = { x0: -20, x1: 20, y0: -25, y1: 25 };

  // Een venster dat alle punten bevat, met de oorsprong erin.
  function venster(pts, minHalf = 6) {
    const xs = [0, ...pts.map(p => p[0])], ys = [0, ...pts.map(p => p[1])];
    const maak = (v, extra) => { const lo = Math.min(...v), hi = Math.max(...v), m = (lo + hi) / 2, h = Math.max(minHalf, (hi - lo) / 2 + extra); return [Math.floor(m - h), Math.ceil(m + h)]; };
    const [x0, x1] = maak(xs, 2), [y0, y1] = maak(ys, Math.max(2, (Math.max(...ys) - Math.min(...ys)) * .12));
    return { x0, x1, y0, y1 };
  }
  const X = (v, x) => L + (x - v.x0) / (v.x1 - v.x0) * (W - L - R);
  const Y = (v, y) => T + (v.y1 - y) / (v.y1 - v.y0) * (H - T - B);
  const tx = (x, y, t, c, a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
  const getal = n => String(Math.round(n * 1000) / 1000).replace('.', ',').replace('-', '−');

  function assen(v) {
    const sx = v.sx || stapVoor(v.x1 - v.x0), sy = v.sy || stapVoor(v.y1 - v.y0), ox = klem(X(v, 0), L, W - R), oy = klem(Y(v, 0), T, H - B); let o = '';
    for (let x = Math.ceil(v.x0 / sx) * sx; x <= v.x1 + 1e-9; x += sx) { o += `<line class="g-grid" x1="${f1(X(v, x))}" y1="${T}" x2="${f1(X(v, x))}" y2="${H - B}"/>`; if (Math.abs(x) > 1e-9 && x !== v.x0 && x !== v.x1) o += tx(X(v, x), klem(oy + 17, T + 14, H - B + 20), getal(x), 'g-num'); }
    for (let y = Math.ceil(v.y0 / sy) * sy; y <= v.y1 + 1e-9; y += sy) { o += `<line class="g-grid" x1="${L}" y1="${f1(Y(v, y))}" x2="${W - R}" y2="${f1(Y(v, y))}"/>`; if (Math.abs(y) > 1e-9 && y !== v.y0 && y !== v.y1) o += tx(klem(ox - 6, L - 4, W - R - 6), Y(v, y) + 4, getal(y), 'g-num', 'end'); }
    o += `<line class="g-as" x1="${L}" y1="${f1(oy)}" x2="${W - R + 8}" y2="${f1(oy)}"/><path d="M${W - R + 12} ${f1(oy)} l-10 -5 v10z" fill="var(--ol-ink,#16233b)"/>`;
    o += `<line class="g-as" x1="${f1(ox)}" y1="${H - B}" x2="${f1(ox)}" y2="${T - 6}"/><path d="M${f1(ox)} ${T - 10} l-5 10 h10z" fill="var(--ol-ink,#16233b)"/>`;
    o += tx(W - R + 4, oy - 9, v.xnaam || 'x', 'g-asnaam', 'end') + tx(ox + 10, T + 8, v.ynaam || 'y', 'g-asnaam', 'start') + tx(ox - 6, oy + 17, '0', 'g-num', 'end');
    return o;
  }
  function kromme(v, k) {
    let d = '', aan = false; const n = 320, ylo = v.y0 - (v.y1 - v.y0), yhi = v.y1 + (v.y1 - v.y0);
    const van = k.van ?? v.x0, tot = k.tot ?? v.x1;
    for (let i = 0; i <= n; i++) { const x = van + (tot - van) * i / n, y = k.f(x); if (!Number.isFinite(y) || y < ylo || y > yhi) { aan = false; continue; } d += (aan ? 'L' : 'M') + f1(X(v, x)) + ' ' + f1(Y(v, y)); aan = true; }
    return `<path class="${k.cls || 'g-f'}" clip-path="url(#oefengrafiek-knip)" d="${d}"/>`;
  }
  function binnen(v, x, y) { return x >= v.x0 - 1e-9 && x <= v.x1 + 1e-9 && y >= v.y0 - 1e-9 && y <= v.y1 + 1e-9; }

  function grafiek(g) {
    const v = g.v || VAST;
    let o = `<defs><clipPath id="oefengrafiek-knip"><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}"/></clipPath></defs>`;
    (g.band || []).forEach(b => { const a = klem(X(v, Math.max(b.van ?? v.x0, v.x0)), L, W - R), z = klem(X(v, Math.min(b.tot ?? v.x1, v.x1)), L, W - R); if (z > a) o += `<rect class="g-band" x="${f1(a)}" y="${T}" width="${f1(z - a)}" height="${H - T - B}"/>`; });
    o += assen(v);
    if (g.symas != null && g.symas >= v.x0 && g.symas <= v.x1) o += `<line class="g-symas" x1="${f1(X(v, g.symas))}" y1="${T}" x2="${f1(X(v, g.symas))}" y2="${H - B}"/>`;
    (g.vlijn || []).forEach(l => { if (l.x < v.x0 || l.x > v.x1) return; o += `<line class="g-hulp" x1="${f1(X(v, l.x))}" y1="${T}" x2="${f1(X(v, l.x))}" y2="${H - B}"/>`; if (l.t) o += tx(X(v, l.x) + 6, T + 40, l.t, 'g-ptt', 'start'); });
    (g.hlijn || []).forEach(l => { if (l.y < v.y0 || l.y > v.y1) return; o += `<line class="g-hulp" x1="${L}" y1="${f1(Y(v, l.y))}" x2="${W - R}" y2="${f1(Y(v, l.y))}"/>`; if (l.t) o += tx(W - R - 6, Y(v, l.y) - 8, l.t, 'g-ptt', 'end'); });
    (g.f || []).forEach(k => o += kromme(v, k));
    (g.segment || []).forEach(s => { o += `<line class="${s.cls || 'g-seg'}" clip-path="url(#oefengrafiek-knip)" x1="${f1(X(v, s.x1))}" y1="${f1(Y(v, s.y1))}" x2="${f1(X(v, s.x2))}" y2="${f1(Y(v, s.y2))}"/>`; if (s.t) o += tx((X(v, s.x1) + X(v, s.x2)) / 2 + 8, (Y(v, s.y1) + Y(v, s.y2)) / 2 - 8, s.t, 'g-ptt', 'start'); });
    const oy = klem(Y(v, 0), T, H - B);
    (g.xinterval || []).forEach(s => {
      const a = klem(X(v, s.van ?? v.x0), L, W - R), z = klem(X(v, s.tot ?? v.x1), L, W - R);
      o += `<line class="g-int" x1="${f1(a)}" y1="${f1(oy)}" x2="${f1(z)}" y2="${f1(oy)}"/>`;
      if (s.van != null && s.van >= v.x0) o += `<circle class="g-pt ${s.openL ? 'open' : 'top'}" cx="${f1(a)}" cy="${f1(oy)}" r="7"/>`;
      if (s.tot != null && s.tot <= v.x1) o += `<circle class="g-pt ${s.openR ? 'open' : 'top'}" cx="${f1(z)}" cy="${f1(oy)}" r="7"/>`;
    });
    (g.punten || []).forEach(p => {
      if (!binnen(v, p.x, p.y)) return; const px = X(v, p.x), py = Y(v, p.y);
      if (!p.zonderStip) o += `<circle class="g-pt ${p.cls || ''}${p.open ? ' open' : ''}" cx="${f1(px)}" cy="${f1(py)}" r="7"/>`;
      if (p.t) { const rechts = px < W - 150, boven = p.plaats === 'onder' ? false : py > T + 30; o += tx(px + (rechts ? 11 : -11), py + (boven ? -11 : p.plaats === 'onder' ? 38 : 22), p.t, 'g-ptt', rechts ? 'start' : 'end'); }
    });
    (g.letters || []).forEach(l => o += `<text x="${f1(X(v, l.x))}" y="${f1(Y(v, l.y))}" text-anchor="middle" class="g-letter" fill="${l.kleur}">${esc(l.t)}</text>`);
    (g.handles || []).forEach(h => { const pt = `(${nl(h.x)}, ${nl(h.y)})`; o += `<circle class="handle" data-k="${esc(h.k)}" cx="${f1(X(v, h.x))}" cy="${f1(Y(v, h.y))}" r="13" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-valuenow="${h.x}" aria-valuetext="${esc(h.naam)} ${pt}" aria-label="${esc(h.naam)}, nu ${pt}. Verplaats met de pijltjes."/>`; });
    if (g.titel) o += tx(W / 2, T + 22, g.titel, 'g-titel');
    if (g.leeg) o += tx((L + W - R) / 2, (T + H - B) / 2 + 44, g.leeg, 'g-leeg');
    return {
      svg: o, vb: `0 0 ${W} ${H}`, alt: g.alt || (g.titel ? 'Grafiek van ' + g.titel : 'Assenstelsel'), venster: v,
      omzet: (sx, sy) => [v.x0 + (sx - L) / (W - L - R) * (v.x1 - v.x0), v.y1 - (sy - T) / (H - T - B) * (v.y1 - v.y0)]
    };
  }

  window.OefenGrafiek = { grafiek, venster, VAST, GROOT, nl, stapVoor, X, Y, BREED: W, HOOG: H };
})();
