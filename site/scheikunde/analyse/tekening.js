/* =====================================================================
   Analysetechnieken – tekeningen (SVG)
   ===================================================================== */
import * as M from './model.js';

/* Op een smal scherm zijn de letters in de tekening groter (zie de CSS in index.html).
   Dan rekenen de labels met meer ruimte. */
const schaal = () => (typeof matchMedia !== 'undefined' && matchMedia('(max-width:520px)').matches) ? 1.6 : 1;

/* Labels plaatsen zonder overlap: schuif omhoog (of omlaag) tot er plek is. */
function plaats(bezet, x, y, w, stap = -20) {
  let yy = y; stap *= schaal();
  while (bezet.some(b => Math.abs(b.x - x) < (b.w + w) / 2 + 4 && Math.abs(b.y - yy) < 18 * schaal())) yy += stap;
  bezet.push({x, y: yy, w}); return yy;
}
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

/* Massaspectrum: staafjes. o.markeer = m/z die oplicht; o.labels = ionen tonen;
   o.verbergNaam = geen stofnaam in de titel. */
export function massaspectrum(s, o = {}) {
  const X0 = 70, X1 = 690, Y0 = 330, Y1 = 80, max = Math.ceil((Math.max(...s.pieken.map(p => p[0])) + 8) / 10) * 10;
  const x = mz => X0 + (X1 - X0) * mz / max, y = i => Y0 - (Y0 - Y1) * i / 100;
  let h = `<svg class="an-svg" viewBox="0 0 720 400" role="img" aria-label="Massaspectrum${o.verbergNaam ? '' : ' van ' + esc(s.naam)}: pieken bij ${s.pieken.map(p => `m/z ${p[0]} (${p[1]} %)`).join(', ')}">`;
  for (let i = 0; i <= 100; i += 20) h += `<line x1="${X0}" y1="${y(i)}" x2="${X1}" y2="${y(i)}" class="an-raster"/><text x="${X0 - 8}" y="${y(i) + 5}" text-anchor="end" class="an-as">${i}</text>`;
  for (let m = 0; m <= max; m += 10) h += `<line x1="${x(m)}" y1="${Y0}" x2="${x(m)}" y2="${Y0 + 6}" class="an-ax"/><text x="${x(m)}" y="${Y0 + 24}" text-anchor="middle" class="an-as">${m}</text>`;
  h += `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" class="an-ax"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 10}" class="an-ax"/>`;
  h += `<text x="${(X0 + X1) / 2}" y="${Y0 + 52}" text-anchor="middle" class="an-at">m/z</text><text x="22" y="${(Y0 + Y1) / 2}" transform="rotate(-90 22 ${(Y0 + Y1) / 2})" text-anchor="middle" class="an-at">relatieve intensiteit (%)</text>`;
  const bezet = [];
  for (const [mz, i] of s.pieken) h += `<rect x="${x(mz) - 3}" y="${y(i)}" width="6" height="${Y0 - y(i)}" class="an-staaf${o.markeer === mz ? ' on' : ''}"/>`;
  for (const [mz, i, f] of [...s.pieken].sort((a, b) => b[1] - a[1])) {
    const m = o.markeer === mz, lab = o.labels && schaal() === 1 ? `${mz}: ${M.ion(f)}` : `${mz}`, w = lab.length * 8.5 * schaal();
    const yy = plaats(bezet, x(mz), y(i) - 8, w);
    if (yy < y(i) - 20) h += `<line x1="${x(mz)}" y1="${y(i) - 2}" x2="${x(mz)}" y2="${yy + 4}" class="an-leider"/>`;
    h += `<text x="${x(mz)}" y="${yy}" text-anchor="middle" class="an-pl${m ? ' on' : ''}">${esc(lab)}</text>`;
  }
  h += `<text x="${X1}" y="24" text-anchor="end" class="an-titel">${o.verbergNaam ? 'onbekende stof' : esc(s.naam) + ' (' + M.mooi(s.formule) + ')'}</text>`;
  return h + '</svg>';
}

/* IR-spectrum: transmissie tegen golfgetal (4000 → 500). o.markeer = band-id; o.labels = namen bij de dalen */
export function irspectrum(s, o = {}) {
  const X0 = 70, X1 = 690, Y0 = 320, Y1 = 50, x = g => X0 + (X1 - X0) * (4000 - g) / 3500, y = t => Y0 - (Y0 - Y1) * t / 100;
  let d = '';
  for (let g = 4000; g >= 500; g -= 5) d += `${g === 4000 ? 'M' : 'L'}${x(g).toFixed(1)},${y(M.transmissie(s, g)).toFixed(1)}`;
  let h = `<svg class="an-svg" viewBox="0 0 720 400" role="img" aria-label="IR-spectrum${o.verbergNaam ? '' : ' van ' + esc(s.naam)}: absorptie bij ${s.banden.map(b => `${M.BANDEN[b].van}–${M.BANDEN[b].tot} cm⁻¹`).join(', ')}">`;
  for (let t = 0; t <= 100; t += 20) h += `<line x1="${X0}" y1="${y(t)}" x2="${X1}" y2="${y(t)}" class="an-raster"/><text x="${X0 - 8}" y="${y(t) + 5}" text-anchor="end" class="an-as">${t}</text>`;
  for (let g = 4000; g >= 500; g -= 500) h += `<line x1="${x(g)}" y1="${Y0}" x2="${x(g)}" y2="${Y0 + 6}" class="an-ax"/><text x="${x(g)}" y="${Y0 + 24}" text-anchor="middle" class="an-as">${g}</text>`;
  if (o.markeer) { const B = M.BANDEN[o.markeer]; h += `<rect x="${x(B.tot)}" y="${Y1}" width="${x(B.van) - x(B.tot)}" height="${Y0 - Y1}" class="an-band"/>`; }
  h += `<rect x="${x(1500)}" y="${Y1}" width="${X1 - x(1500)}" height="${Y0 - Y1}" class="an-vinger"/><text x="${(x(1500) + X1) / 2}" y="${Y0 - 8}" text-anchor="middle" class="an-noot">vingerafdrukgebied</text>`;
  h += `<path d="${d}" class="an-lijn"/>`;
  h += `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" class="an-ax"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 10}" class="an-ax"/>`;
  h += `<text x="${(X0 + X1) / 2}" y="${Y0 + 52}" text-anchor="middle" class="an-at">golfgetal (cm⁻¹)</text><text x="22" y="${(Y0 + Y1) / 2}" transform="rotate(-90 22 ${(Y0 + Y1) / 2})" text-anchor="middle" class="an-at">transmissie (%)</text>`;
  if (o.labels) { const bezet = []; s.banden.forEach(b => { const B = M.BANDEN[b], t = M.transmissie(s, B.midden), n = B.naam.replace(/ \(.*\)/, ''), yy = plaats(bezet, x(B.midden), Math.min(Y0 - 30, y(t) + 22), n.length * 9 * schaal(), 20); h += `<text x="${x(B.midden)}" y="${yy}" text-anchor="middle" class="an-pl">${esc(n)}</text>`; }); }
  h += `<text x="${X1}" y="34" text-anchor="end" class="an-titel">${o.verbergNaam ? 'onbekende stof' : esc(s.naam)}</text>`;
  return h + '</svg>';
}

/* Ijklijn: extinctie tegen concentratie. o.E = extinctie van het monster; o.toon = aflezing tonen */
export function ijklijn(t, o = {}) {
  const P = M.ijkpunten(t), cMax = P.at(-1)[0], EMax = Math.ceil(P.at(-1)[1] * 10 + 1) / 10;
  const X0 = 80, X1 = 680, Y0 = 320, Y1 = 50, x = c => X0 + (X1 - X0) * c / (cMax * 1.1), y = E => Y0 - (Y0 - Y1) * E / EMax;
  let h = `<svg class="an-svg" viewBox="0 0 720 400" role="img" aria-label="Ijklijn voor ${esc(t.naam)}">`;
  const stapE = EMax > 0.6 ? 0.1 : 0.05;
  for (let E = 0; E <= EMax + 1e-9; E += stapE) h += `<line x1="${X0}" y1="${y(E)}" x2="${X1}" y2="${y(E)}" class="an-raster"/><text x="${X0 - 8}" y="${y(E) + 5}" text-anchor="end" class="an-as">${M.komma(E, 2)}</text>`;
  for (const [c] of P) h += `<line x1="${x(c)}" y1="${Y0}" x2="${x(c)}" y2="${Y1}" class="an-raster"/><text x="${x(c)}" y="${Y0 + 24}" text-anchor="middle" class="an-as">${M.komma(c, t.stap < 1 ? 1 : 0)}</text>`;
  h += `<line x1="${x(0)}" y1="${y(0)}" x2="${x(cMax * 1.08)}" y2="${y(cMax * 1.08 * t.k)}" class="an-ijk"/>`;
  for (const [c, E] of P) h += `<circle cx="${x(c)}" cy="${y(E)}" r="6" class="an-punt"/>`;
  if (o.E != null) {
    const c = o.E / t.k;
    h += `<line x1="${X0}" y1="${y(o.E)}" x2="${o.toon ? x(c) : X1}" y2="${y(o.E)}" class="an-mon"/>`;
    h += `<text x="${X0 + 8}" y="${y(o.E) - 8}" class="an-pl on">monster: E = ${M.komma(o.E, 3)}</text>`;
    if (o.toon) h += `<line x1="${x(c)}" y1="${y(o.E)}" x2="${x(c)}" y2="${Y0}" class="an-mon"/><circle cx="${x(c)}" cy="${y(o.E)}" r="7" class="an-mpunt"/><text x="${x(c) + 8}" y="${Y0 - 10}" class="an-pl on">${M.komma(c, 2)} ${esc(t.eenheid)}</text>`;
  }
  h += `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" class="an-ax"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 10}" class="an-ax"/>`;
  h += `<text x="${(X0 + X1) / 2}" y="${Y0 + 52}" text-anchor="middle" class="an-at">concentratie ${esc(t.stof)} (${esc(t.eenheid)})</text><text x="24" y="${(Y0 + Y1) / 2}" transform="rotate(-90 24 ${(Y0 + Y1) / 2})" text-anchor="middle" class="an-at">extinctie E</text>`;
  return h + '</svg>';
}

/* Rekenschema voor een titratie: buret links, dan de stappen in vakjes.
   stappen: [{kop, waarde}] ; o.tot = aantal vakjes dat al een waarde toont */
export function rekenschema(r, stappen, o = {}) {
  const tot = o.tot ?? stappen.length;
  let h = `<svg class="an-svg" viewBox="0 0 720 400" role="img" aria-label="Rekenschema van de titratie">`;
  // buret
  const niv = 40 + Math.min(45, r.Vt) * 5.2;
  h += `<rect x="40" y="30" width="26" height="250" rx="4" class="an-buret"/><rect x="42" y="${niv}" width="22" height="${278 - niv}" class="an-vloei"/>`;
  for (let v = 0; v <= 40; v += 10) h += `<line x1="66" y1="${40 + v * 5.2}" x2="76" y2="${40 + v * 5.2}" class="an-ax"/><text x="80" y="${45 + v * 5.2}" class="an-as">${v}</text>`;
  h += `<line x1="53" y1="280" x2="53" y2="300" class="an-ax"/><path d="M28,330 L46,302 L60,302 L78,330 Q80,372 53,372 Q26,372 28,330 Z" class="an-erl"/>`;
  h += `<text x="53" y="396" text-anchor="middle" class="an-as">${M.komma(r.Vt, 2)} mL</text>`;
  // vakjes
  const n = stappen.length, slot = 350 / n;
  stappen.forEach((s, i) => {
    const yy = 25 + i * slot, hh = slot - 16;
    h += `<rect x="140" y="${yy}" width="560" height="${hh}" rx="8" class="an-vak${i < tot ? '' : ' leeg'}"/>`;
    h += `<text x="156" y="${yy + hh / 2 + 6}" class="an-vk">${esc(s.kop)}</text>`;
    h += `<text x="684" y="${yy + hh / 2 + 6}" text-anchor="end" class="an-vw">${i < tot ? esc(s.waarde) : '?'}</text>`;
    if (i < n - 1) h += `<text x="420" y="${yy + hh + 14}" text-anchor="middle" class="an-pijl">↓</text>`;
  });
  return h + '</svg>';
}

/* Chromatogram op papier of een dunnelaagplaat, met liniaal (cm).
   o.front = afstand loopmiddelfront (cm); o.banen = [{label, stoffen:[kleurstof-id]}];
   o.voortgang (0–1) = hoe ver het loopmiddel al is; o.meet = {baan, stof} toont de afstanden. */
export function plaat(o) {
  const CM = 32, START = 340, X0 = 150, X1 = 610, f = o.front * (o.voortgang ?? 1), y = d => START - d * CM, n = o.banen.length, bx = i => X0 + (X1 - X0) * (i + 0.5) / n;
  const besch = o.banen.map(b => `${b.label}: ${b.stoffen.length} vlek${b.stoffen.length === 1 ? '' : 'ken'}`).join('; ');
  let h = `<svg class="an-svg" viewBox="0 0 720 400" role="img" aria-label="Chromatogram op papier met een liniaal in cm. Loopmiddelfront op ${M.komma(f, 1)} cm. ${esc(besch)}">`;
  h += `<rect x="${X0 - 20}" y="${y(9.2)}" width="${X1 - X0 + 40}" height="${START + 1.3 * CM - y(9.2)}" rx="4" class="an-papier"/>`;
  // liniaal
  h += `<rect x="40" y="${y(9.2)}" width="70" height="${START + 0.6 * CM - y(9.2)}" rx="4" class="an-liniaal"/>`;
  for (let d = 0; d <= 9; d += 0.5) h += `<line x1="${d % 1 ? 96 : 88}" y1="${y(d)}" x2="110" y2="${y(d)}" class="an-ax"/>${d % 1 ? '' : `<text x="82" y="${y(d) + 6}" text-anchor="end" class="an-as">${d}</text>`}`;
  for (let d = 0.1; d < 9; d += 0.1) if (Math.round(d * 10) % 5) h += `<line x1="102" y1="${y(d).toFixed(1)}" x2="110" y2="${y(d).toFixed(1)}" class="an-tik"/>`;
  h += `<text x="75" y="${y(9.2) - 8}" text-anchor="middle" class="an-noot">cm</text>`;
  // startlijn en front
  h += `<line x1="${X0 - 20}" y1="${START}" x2="${X1 + 20}" y2="${START}" class="an-start"/><text x="${X1 + 24}" y="${START + 5}" class="an-noot">startlijn</text>`;
  if (f > 0.05) h += `<rect x="${X0 - 19}" y="${y(f)}" width="${X1 - X0 + 38}" height="${START + 1.3 * CM - y(f) - 1}" class="an-nat"/><line x1="${X0 - 20}" y1="${y(f)}" x2="${X1 + 20}" y2="${y(f)}" class="an-front"/><text x="${X1 + 24}" y="${y(f) + 5}" class="an-noot">front</text>`;
  // vlekken
  o.banen.forEach((b, i) => {
    for (const id of b.stoffen) { const k = M.kleurstof(id), d = k.rf * f; h += `<ellipse cx="${bx(i)}" cy="${y(d)}" rx="15" ry="9" fill="${k.kleur}" class="an-vlek"/>`; }
    h += `<text x="${bx(i)}" y="${START + 30}" text-anchor="middle" class="an-pl">${esc(b.label)}</text>`;
  });
  if (o.meet) {
    const i = o.meet.baan, k = M.kleurstof(o.meet.stof), d = M.rond(k.rf * o.front, 1), xa = bx(i) + 30, xb = bx(i) + 62;
    h += `<line x1="${xa}" y1="${START}" x2="${xa}" y2="${y(d)}" class="an-maat"/><text x="${xa + 5}" y="${(START + y(d)) / 2 + 6}" class="an-pl on">${M.komma(d, 1)}</text>`;
    h += `<line x1="${xb}" y1="${START}" x2="${xb}" y2="${y(o.front)}" class="an-maat"/><text x="${xb + 5}" y="${(START + y(o.front)) / 2 - 14}" class="an-pl on">${M.komma(o.front, 1)}</text>`;
  }
  return h + '</svg>';
}

/* Gaschromatogram. pieken = [[stof-id, oppervlak]]; o.markeer = stof-id;
   o.tijden = retentietijd boven de pieken; o.opp = oppervlak tonen; o.namen = stofnamen tonen. */
export function gaschromatogram(pieken, o = {}) {
  const X0 = 70, X1 = 690, Y0 = 320, Y1 = 60, T = 7, x = t => X0 + (X1 - X0) * t / T;
  let max = 0; for (let t = 0; t <= T; t += 0.01) max = Math.max(max, M.gcSignaal(pieken, t));
  const y = s => Y0 - (Y0 - Y1) * s / (max * 1.05);
  let d = ''; for (let t = 0; t <= T + 1e-9; t += 0.01) d += `${t ? 'L' : 'M'}${x(t).toFixed(1)},${y(M.gcSignaal(pieken, t)).toFixed(1)}`;
  let h = `<svg class="an-svg" viewBox="0 0 720 400" role="img" aria-label="Gaschromatogram met ${pieken.length} pieken${o.tijden ? ': ' + pieken.map(p => `${M.komma(M.gcStof(p[0]).tr, 1)} min`).join(', ') : ''}">`;
  for (let t = 0; t <= T; t += 0.5) h += `<line x1="${x(t)}" y1="${Y0}" x2="${x(t)}" y2="${Y1}" class="an-raster"/>`;
  for (let t = 0; t <= T; t += 1) h += `<line x1="${x(t)}" y1="${Y0}" x2="${x(t)}" y2="${Y0 + 6}" class="an-ax"/><text x="${x(t)}" y="${Y0 + 24}" text-anchor="middle" class="an-as">${t}</text>`;
  if (o.markeer) { const s = M.gcStof(o.markeer), w = 3 * M.gcSigma(s.tr); h += `<rect x="${x(s.tr - w)}" y="${Y1}" width="${x(s.tr + w) - x(s.tr - w)}" height="${Y0 - Y1}" class="an-band"/>`; }
  h += `<path d="${d}" class="an-lijn"/>`;
  h += `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" class="an-ax"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 10}" class="an-ax"/>`;
  h += `<text x="${(X0 + X1) / 2}" y="${Y0 + 52}" text-anchor="middle" class="an-at">tijd (min)</text><text x="30" y="${(Y0 + Y1) / 2}" transform="rotate(-90 30 ${(Y0 + Y1) / 2})" text-anchor="middle" class="an-at">detectorsignaal</text>`;
  const bezet = [];
  for (const [id, A] of [...pieken].sort((a, b) => b[1] - a[1])) {
    const s = M.gcStof(id), top = y(M.gcSignaal(pieken, s.tr)), regels = [o.namen ? s.naam : '', o.tijden ? `${M.komma(s.tr, 1)} min` : '', o.opp ? `opp. ${A}` : ''].filter(Boolean);
    if (!regels.length) continue;
    const lab = regels.join(' · '), w = lab.length * 8.5 * schaal(), yy = Math.max(30, plaats(bezet, x(s.tr), top - 10, w));
    h += `<text x="${Math.min(X1 - w / 2, Math.max(X0 + w / 2, x(s.tr)))}" y="${yy}" text-anchor="middle" class="an-pl${o.markeer === id ? ' on' : ''}">${esc(lab)}</text>`;
  }
  return h + '</svg>';
}
