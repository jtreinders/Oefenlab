/* Procentenlab – het beeld: procentenstrook, procentbalken, lijndiagram en staafdiagram als SVG.
   Tekent alleen wat in de beschrijving staat. Een onbekende waarde wordt een gestippelde strook met een vraagteken. */
(function (root) {
'use strict';
const K = root.ProcentenKern, fmt = K.fmt;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const W = 520, INK = 'var(--ol-ink)', LIJN = 'var(--ol-line)', VAK = 'var(--vak)', ZACHT = 'var(--vak-soft)', GEEL = '#f3df7a', SOFT = 'var(--ol-soft)';
const tekst = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 15}" font-weight="${o.w || 400}" fill="${o.f || INK}" text-anchor="${o.a || 'start'}">${esc(t)}</text>`;
const svg = (h, alt, inhoud) => `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(alt)}" font-family="inherit">${inhoud}</svg>`;

/* ---- procentenstrook: de eerste rij is 100%. Bij twee veranderingen geeft `stappen` de factor per pijl; `factor` staat dan eronder als totaal. ---- */
function strook(s) {
  const rijen = s.rijen, x0 = 128, maxB = 340, rijH = 62, y0 = 46, bekend = rijen.filter(r => r.waarde !== null && r.waarde !== undefined);
  const max = Math.max(...bekend.map(r => r.waarde), 1e-9), ref = rijen[s.ref || 0], h = y0 + rijen.length * rijH + 44;
  const lengte = v => Math.max(4, v / max * maxB);
  const pijlen = s.stappen || (s.factor ? [s.factor] : []);
  let uit = '', alt = [];
  rijen.forEach((r, i) => {
    const y = y0 + i * rijH, onbekend = r.waarde === null || r.waarde === undefined;
    uit += tekst(x0 - 10, y + 27, r.naam, { a: 'end', w: 700, s: 14 });
    if (onbekend) {
      uit += `<rect x="${x0}" y="${y}" width="${maxB}" height="40" rx="6" fill="none" stroke="${SOFT}" stroke-width="2" stroke-dasharray="7 6"/>` + tekst(x0 + 14, y + 27, '?', { w: 700, s: 20, f: SOFT });
      alt.push(`${r.naam}: onbekend`);
    } else {
      const l = lengte(r.waarde), refL = ref && ref.waarde != null ? lengte(ref.waarde) : null;
      if (i !== (s.ref || 0) && refL !== null && l > refL + 1) {
        uit += `<rect x="${x0}" y="${y}" width="${refL}" height="40" fill="${ZACHT}" stroke="${VAK}" stroke-width="2"/><rect x="${x0 + refL}" y="${y}" width="${l - refL}" height="40" fill="${GEEL}" stroke="${INK}" stroke-width="2"/>`;
      } else {
        uit += `<rect x="${x0}" y="${y}" width="${l}" height="40" rx="${i === (s.ref || 0) ? 6 : 0}" fill="${ZACHT}" stroke="${VAK}" stroke-width="2"/>`;
        if (i !== (s.ref || 0) && refL !== null && l < refL - 1) uit += `<rect x="${x0 + l}" y="${y}" width="${refL - l}" height="40" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
      }
      const label = r.tekst || fmt(r.waarde), binnen = l > label.length * 9 + 20;
      uit += tekst(binnen ? x0 + 10 : x0 + Math.max(l, refL || 0) + 8, y + 26, label, { w: 700, s: 15 });
      alt.push(`${r.naam}: ${label}`);
    }
    if (i < rijen.length - 1 && pijlen[i]) {
      uit += `<path d="M ${x0 - 86} ${y + 34} q -16 ${rijH / 2} 0 ${rijH - 6}" fill="none" stroke="#b3261e" stroke-width="2" marker-end="url(#pijl)"/>`;
      uit += tekst(x0 - 80, y + 57, pijlen[i], { w: 700, f: '#b3261e' }); alt.push(`van ${r.naam} naar ${rijen[i + 1].naam}: ${pijlen[i]}`);
    }
  });
  if (ref && ref.waarde != null && s.refNaam !== false) {
    const xr = x0 + lengte(ref.waarde), yb = y0 + rijen.length * rijH - 14;
    uit += `<line x1="${xr}" y1="${y0 - 8}" x2="${xr}" y2="${yb}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="2 4"/>` + tekst(xr, y0 - 14, s.refTekst || '100%', { a: 'middle', s: 13, w: 700 });
  }
  let yv = y0 + rijen.length * rijH + 6;
  if (s.stappen && s.factor) { uit += tekst(x0, yv + 11, 'samen: ' + s.factor, { w: 700, f: '#b3261e' }); alt.push(`samen ${s.factor}`); yv += 26; }
  /* het blokje ziet eruit als het verschil in de strook: geel bij een toename, gestippeld bij een afname */
  if (s.verschil) { uit += `<rect x="${x0}" y="${yv - 4}" width="18" height="18" fill="${/^[−-]/.test(s.verschil) ? 'none' : GEEL}" stroke="${INK}" stroke-width="1.5"${/^[−-]/.test(s.verschil) ? ' stroke-dasharray="4 4"' : ''}/>` + tekst(x0 + 26, yv + 11, 'verschil: ' + s.verschil, { w: 700 }); alt.push(`verschil ${s.verschil}`); yv += 26; }
  if (s.noot) { uit += tekst(x0, yv + 11, s.noot, { f: VAK, s: 14 }); alt.push(s.noot); }
  return svg(h, 'Procentenstrook. ' + alt.join('; '),
    `<defs><marker id="pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b3261e"/></marker></defs>` + uit);
}

/* ---- twee percentages op dezelfde schaal (procentpunt) ---- */
function pp(s) {
  const x0 = 78, b = 410, max = Math.max(20, Math.ceil(Math.max(...s.rijen.map(r => r.pct)) / 10) * 10), sch = p => p / max * b;
  let uit = '';
  for (let p = 0; p <= max; p += max > 50 ? 20 : 10) uit += `<line x1="${x0 + sch(p)}" y1="34" x2="${x0 + sch(p)}" y2="170" stroke="${LIJN}"/>` + tekst(x0 + sch(p), 188, p + '%', { a: 'middle', s: 12, f: SOFT });
  s.rijen.forEach((r, i) => {
    const y = 48 + i * 62;
    uit += tekst(x0 - 8, y + 26, r.naam, { a: 'end', w: 700, s: 14 }) + `<rect x="${x0}" y="${y}" width="${sch(r.pct)}" height="40" fill="${ZACHT}" stroke="${VAK}" stroke-width="2"/>` + tekst(x0 + sch(r.pct) + 8, y + 26, K.pctTekst(r.pct), { w: 700 });
  });
  const [a, c] = s.rijen.map(r => x0 + sch(r.pct)), l = Math.min(a, c), r2 = Math.max(a, c);
  uit += `<path d="M ${l} 204 v 8 h ${r2 - l} v -8" fill="none" stroke="${INK}" stroke-width="2"/>` + tekst((l + r2) / 2, 232, 'verschil: ' + s.verschil, { a: 'middle', w: 700 });
  return svg(246, `Twee percentages op één schaal: ${s.rijen.map(r => r.naam + ' ' + K.pctTekst(r.pct)).join(', ')}. Verschil: ${s.verschil}.`, uit);
}

/* ---- lijndiagram met tabel (interpoleren en extrapoleren) ---- */
function lijn(s) {
  const P = s.punten, jaren = P.map(p => p[0]).concat(s.doel ? [s.doel] : []), waarden = P.map(p => p[1]).concat(s.schatting != null ? [s.schatting] : []);
  const j0 = Math.min(...jaren) - 1, j1 = Math.max(...jaren) + 1, vmin = Math.min(...waarden), vmax = Math.max(...waarden), marge = (vmax - vmin || 1) * 0.18;
  const lo = vmin - marge, hi = vmax + marge, X = j => 56 + (j - j0) / (j1 - j0) * 440, Y = v => 250 - (v - lo) / (hi - lo) * 190;
  let uit = tekst(10, 20, s.titel || '', { w: 700, s: 14 });
  /* tabel */
  const kol = Math.min(84, 440 / P.length);
  P.forEach((p, i) => { const x = 70 + i * kol; uit += `<rect x="${x}" y="30" width="${kol}" height="22" fill="${ZACHT}" stroke="${LIJN}"/><rect x="${x}" y="52" width="${kol}" height="22" fill="#fff" stroke="${LIJN}"/>` + tekst(x + kol / 2, 46, p[0], { a: 'middle', s: 13, w: 700 }) + tekst(x + kol / 2, 68, fmt(p[1], s.dec), { a: 'middle', s: 13 }); });
  uit += tekst(64, 46, 'jaar', { a: 'end', s: 12, f: SOFT }) + tekst(64, 68, 'waarde', { a: 'end', s: 12, f: SOFT });
  const dy = 40;
  uit += `<g transform="translate(0 ${dy})"><line x1="56" y1="250" x2="500" y2="250" stroke="${INK}" stroke-width="1.5"/><line x1="56" y1="56" x2="56" y2="250" stroke="${INK}" stroke-width="1.5"/>`;
  uit += tekst(52, 254, fmt(lo, s.dec), { a: 'end', s: 11, f: SOFT }) + tekst(52, 64, fmt(hi, s.dec), { a: 'end', s: 11, f: SOFT }) + `<path d="M 50 236 l 12 -5 l -12 -5 l 12 -5" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
  uit += `<polyline points="${P.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="none" stroke="${VAK}" stroke-width="2"/>`;
  if (s.paar) {
    const [a, b] = s.paar.map(i => P[i]);
    uit += `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="#b3261e" stroke-width="4"/>`;
    if (s.schatting != null && (s.doel > b[0] || s.doel < a[0])) uit += `<line x1="${X(b[0])}" y1="${Y(b[1])}" x2="${X(s.doel)}" y2="${Y(s.schatting)}" stroke="#b3261e" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  }
  P.forEach(p => { uit += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="${VAK}" stroke="${INK}" stroke-width="1.3"/>` + tekst(X(p[0]), 268, p[0], { a: 'middle', s: 12, f: SOFT }); });
  if (s.doel) {
    uit += `<line x1="${X(s.doel)}" y1="60" x2="${X(s.doel)}" y2="250" stroke="${INK}" stroke-width="1.5" stroke-dasharray="3 5"/>` + tekst(X(s.doel), 286, s.doel, { a: 'middle', s: 13, w: 700 });
    if (s.schatting != null) uit += `<circle cx="${X(s.doel)}" cy="${Y(s.schatting)}" r="7" fill="${GEEL}" stroke="${INK}" stroke-width="2"/>` + tekst(X(s.doel) + (X(s.doel) > 420 ? -12 : 12), Y(s.schatting) - 10, '≈ ' + fmt(s.schatting, s.dec), { w: 700, a: X(s.doel) > 420 ? 'end' : 'start' });
    else uit += tekst(X(s.doel) + 8, 80, '?', { w: 700, s: 22, f: SOFT });
  }
  uit += '</g>';
  return svg(336, `${s.titel}. Tabel en lijndiagram: ${P.map(p => p[0] + ': ' + fmt(p[1], s.dec)).join(', ')}.` + (s.doel ? ` Gevraagd jaar: ${s.doel}.` : '') + (s.schatting != null ? ` Schatting: ${fmt(s.schatting, s.dec)}.` : ''), uit);
}

/* ---- staafdiagram waarvan de as niet bij 0 hoeft te beginnen ---- */
function staafVak(s, x, b, start, metTitel) {
  const max = Math.max(...s.staven.map(t => t.waarde)), top = start + (max - start) * 1.18, Y = v => 240 - (v - start) / (top - start) * 180, n = s.staven.length, bw = Math.min(70, (b - 60) / n - 16);
  let uit = `<line x1="${x + 46}" y1="240" x2="${x + b}" y2="240" stroke="${INK}" stroke-width="1.5"/><line x1="${x + 46}" y1="50" x2="${x + 46}" y2="240" stroke="${INK}" stroke-width="1.5"/>`;
  const stap = (top - start) / 4;
  for (let i = 0; i <= 4; i++) { const v = start + i * stap; uit += `<line x1="${x + 42}" y1="${Y(v)}" x2="${x + b}" y2="${Y(v)}" stroke="${LIJN}"/>` + tekst(x + 40, Y(v) + 4, fmt(Math.round(v)), { a: 'end', s: 11, f: i === 0 ? INK : SOFT, w: i === 0 ? 700 : 400 }); }
  s.staven.forEach((t, i) => { const cx = x + 46 + (b - 46) * (i + 0.5) / n;
    uit += `<rect x="${cx - bw / 2}" y="${Y(t.waarde)}" width="${bw}" height="${240 - Y(t.waarde)}" fill="${i ? GEEL : ZACHT}" stroke="${INK}" stroke-width="1.5"/>` + tekst(cx, Y(t.waarde) - 6, fmt(t.waarde), { a: 'middle', w: 700, s: 14 }) + tekst(cx, 258, t.naam, { a: 'middle', s: 12 }); });
  if (metTitel) uit += tekst(x + 46, 40, metTitel, { s: 12, f: SOFT });
  return uit;
}
function staaf(s) {
  let uit = tekst(10, 20, s.titel || '', { w: 700, s: 14 });
  if (s.toonNul) uit += staafVak(s, 0, 250, s.start, `as vanaf ${fmt(s.start)}`) + staafVak(s, 262, 250, 0, 'as vanaf 0');
  else uit += staafVak(s, 60, 400, s.start, `de as begint bij ${fmt(s.start)}`);
  return svg(270, `${s.titel}. Staafdiagram, de verticale as begint bij ${fmt(s.start)}. ${s.staven.map(t => t.naam + ': ' + fmt(t.waarde)).join(', ')}.` + (s.toonNul ? ' Ernaast hetzelfde diagram met een as vanaf 0.' : ''), uit);
}

root.ProcentenBeeld = { teken: s => ({ strook, pp, lijn, staaf })[s.type](s) };
})(globalThis);
