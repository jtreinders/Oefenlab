/* =====================================================================
   Materialen – tekeningen (SVG): materiaalkaart, opbouw per klasse en
   een composiet met vezels.
   ===================================================================== */
import * as M from './model.js';

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const K = M.komma;

/* Materiaalkaart: dichtheid (x, log) tegen elasticiteitsmodulus (y, log).
   o.markeer = id's die oplichten; o.klasse = alleen deze klasse sterk; o.extra = {naam, rho, E}; o.labels */
export function kaart(o = {}) {
  const X0 = 90, X1 = 690, Y0 = 330, Y1 = 30, lx = r => X0 + (X1 - X0) * (Math.log10(r) - Math.log10(0.5)) / (Math.log10(10) - Math.log10(0.5));
  const ly = e => Y0 - (Y0 - Y1) * (Math.log10(e) + 2.5) / (Math.log10(1000) + 2.5);
  let h = `<svg class="ma-svg" viewBox="0 0 720 410" role="img" aria-label="Materiaalkaart: dichtheid tegen elasticiteitsmodulus${o.markeer ? ', gemarkeerd: ' + o.markeer.map(i => M.mat(i)?.naam).join(', ') : ''}">`;
  for (const e of [0.01, 0.1, 1, 10, 100, 1000]) h += `<line x1="${X0}" y1="${ly(e)}" x2="${X1}" y2="${ly(e)}" class="ma-raster"/><text x="${X0 - 8}" y="${ly(e) + 5}" text-anchor="end" class="ma-as">${K(e, e < 1 ? (e < 0.1 ? 2 : 1) : 0)}</text>`;
  for (const r of [0.5, 1, 2, 5, 10]) h += `<line x1="${lx(r)}" y1="${Y0}" x2="${lx(r)}" y2="${Y1}" class="ma-raster"/><text x="${lx(r)}" y="${Y0 + 22}" text-anchor="middle" class="ma-as">${K(r, r < 1 ? 1 : 0)}</text>`;
  h += `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" class="ma-ax"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" class="ma-ax"/>`;
  h += `<text x="${(X0 + X1) / 2}" y="${Y0 + 50}" text-anchor="middle" class="ma-at">dichtheid (g/cm³)</text><text x="24" y="${(Y0 + Y1) / 2}" transform="rotate(-90 24 ${(Y0 + Y1) / 2})" text-anchor="middle" class="ma-at">stijfheid E (GPa)</text>`;
  const bezet = [];
  for (const m of M.MATERIALEN) {
    const k = M.KLASSEN[m.klasse], x = lx(m.rho), y = ly(m.E), on = o.markeer?.includes(m.id), zwak = (o.klasse && o.klasse !== m.klasse) || (o.markeer && !on);
    h += `<circle cx="${x}" cy="${y}" r="${on ? 10 : 7}" fill="${k.kleur}" class="ma-punt${zwak ? ' zwak' : ''}${on ? ' on' : ''}"/>`;
    if (o.labels !== false && (!zwak || on)) {
      let yy = y - 12; const w = m.naam.length * 7.5;
      while (bezet.some(b => Math.abs(b.x - x) < (b.w + w) / 2 && Math.abs(b.y - yy) < 16)) yy -= 16;
      bezet.push({x, y: yy, w});
      h += `<text x="${x}" y="${yy}" text-anchor="middle" class="ma-lab${on ? ' on' : ''}">${esc(m.naam.replace(/ \(.*\)/, ''))}</text>`;
    }
  }
  if (o.extra) { const x = lx(o.extra.rho), y = ly(o.extra.E); h += `<path d="M${x},${y - 12} L${x + 11},${y + 8} L${x - 11},${y + 8} Z" class="ma-extra"/><text x="${x + 14}" y="${y + 5}" class="ma-lab on">${esc(o.extra.naam)}</text>`; }
  // legenda
  let lx0 = 40; Object.values(M.KLASSEN).forEach(k => { h += `<circle cx="${lx0 + 6}" cy="${Y0 + 76}" r="6" fill="${k.kleur}"/><text x="${lx0 + 16}" y="${Y0 + 81}" class="ma-leg">${k.naam}</text>`; lx0 += k.naam.length * 7.4 + 26; });
  return h + '</svg>';
}

/* Opbouw van een klasse, schematisch */
export function opbouw(klasse, o = {}) {
  const k = M.KLASSEN[klasse];
  let h = `<svg class="ma-svg" viewBox="0 0 720 400" role="img" aria-label="Opbouw van een ${esc(k.naam)}: ${esc(k.bouw)}">`;
  h += `<rect x="60" y="40" width="600" height="280" rx="16" class="ma-kader"/>`;
  if (klasse === 'metaal') {
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const x = 110 + c * 62, y = 80 + r * 52; h += `<circle cx="${x}" cy="${y}" r="20" class="ma-kern"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="ma-q">+</text>`; }
    for (let i = 0; i < 34; i++) { const x = 130 + (i * 97) % 520, y = 100 + (i * 53) % 210; h += `<circle cx="${x}" cy="${y}" r="5" class="ma-elek"/>`; }
  } else if (klasse === 'keramiek') {
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const x = 110 + c * 62 + (o.schuif && r === 2 ? 62 : 0) - (o.schuif && r > 2 ? 0 : 0), y = 80 + r * 52, pos = (r + c) % 2 === 0; if (x > 620) continue;
      h += `<circle cx="${x}" cy="${y}" r="${pos ? 16 : 22}" class="${pos ? 'ma-pos' : 'ma-neg'}"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="ma-q">${pos ? '+' : '−'}</text>`; }
    if (o.schuif) h += `<text x="360" y="352" text-anchor="middle" class="ma-noot">verschuift een laag, dan komen gelijke ladingen naast elkaar: afstoting, het kristal breekt</text>`;
  } else if (klasse === 'composiet') {
    h += `<rect x="62" y="42" width="596" height="276" rx="14" class="ma-matrix"/>`;
    for (let r = 0; r < 7; r++) h += `<rect x="80" y="${62 + r * 36}" width="560" height="14" rx="7" class="ma-vezel"/>`;
    h += `<text x="360" y="352" text-anchor="middle" class="ma-noot">vezels (donker) in een bindmiddel (licht): de vezels dragen de trekkracht</text>`;
  } else {
    const n = klasse === 'thermoplast' ? 0 : klasse === 'elastomeer' ? 4 : 14;
    const ketens = [];
    for (let r = 0; r < 6; r++) { let d = '', pts = []; for (let i = 0; i <= 24; i++) { const x = 80 + i * 23, y = 70 + r * 42 + Math.sin(i * 0.9 + r * 1.7) * 14 + (klasse === 'thermoplast' ? Math.sin(i * 0.37 + r) * 8 : 0); pts.push([x, y]); d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); } ketens.push(pts); h += `<path d="${d}" class="ma-keten"/>`; }
    for (let i = 0; i < n; i++) { const r = i % 5, j = 2 + (i * 7) % 21, a = ketens[r][j], b = ketens[r + 1][j]; h += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="ma-dwars"/>`; }
    h += `<text x="360" y="352" text-anchor="middle" class="ma-noot">${klasse === 'thermoplast' ? 'losse ketens: bij verwarmen glijden ze langs elkaar' : klasse === 'elastomeer' ? 'een paar dwarsverbindingen (rood): rekbaar, maar veert terug' : 'veel dwarsverbindingen (rood): één groot netwerk'}</text>`;
  }
  h += `<text x="360" y="385" text-anchor="middle" class="ma-titel">${esc(k.naam)}</text>`;
  return h + '</svg>';
}

/* Composiet: blokje met vezels en staafjes E en ρ. */
export function composiet(v, m, f, o = {}) {
  const Ec = M.Elangs(v, m, f), Ed = M.Edwars(v, m, f), rc = M.rhoC(v, m, f), nV = Math.round(f * 12);
  let h = `<svg class="ma-svg" viewBox="0 0 720 400" role="img" aria-label="Composiet van ${esc(v.naam)} in ${esc(m.naam)}, ${K(f * 100, 0)} % vezel">`;
  h += `<rect x="40" y="50" width="300" height="250" rx="10" class="ma-matrix"/>`;
  for (let i = 0; i < nV; i++) h += `<rect x="52" y="${62 + (i + 0.5) * (226 / nV) - 6}" width="276" height="12" rx="6" class="ma-vezel"/>`;
  h += `<text x="190" y="330" text-anchor="middle" class="ma-noot">${K(f * 100, 0)} % ${esc(v.naam)}, ${K(100 - f * 100, 0)} % ${esc(m.naam)}</text>`;
  const bar = (y, kop, w, waarde) => `<text x="380" y="${y - 8}" class="ma-lab">${kop}</text><rect x="380" y="${y}" width="${Math.max(2, w)}" height="22" rx="4" class="ma-staaf"/><text x="${388 + Math.max(2, w)}" y="${y + 17}" class="ma-lab">${waarde}</text>`;
  const sc = 220 / v.E;
  h += bar(80, 'E langs de vezels', Ec * sc, o.verberg ? '?' : `${K(Ec, 1)} GPa`);
  h += bar(150, 'E dwars op de vezels', Ed * sc, `${K(Ed, 1)} GPa`);
  h += bar(220, 'dichtheid', rc * 80, o.verberg ? '?' : `${K(rc, 2)} g/cm³`);
  h += `<text x="380" y="300" class="ma-noot">vezel: E = ${K(v.E, 0)} GPa, ρ = ${K(v.rho, 2)}</text><text x="380" y="322" class="ma-noot">matrix: E = ${K(m.E, 1)} GPa, ρ = ${K(m.rho, 2)}</text>`;
  return h + '</svg>';
}
