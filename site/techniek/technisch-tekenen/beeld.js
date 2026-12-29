/* Technisch tekenen – het beeld. Alles geeft svg-tekst terug; de geometrie komt uit kern.js, zodat model, aanzicht en antwoord altijd kloppen. */
import * as K from './kern.js';

import {INKT, ROOD, f, tekst, lijn, vlak, klem, tussen, pijlkop, arceer} from '../onderbouw/teken.js';
export {INKT, ROOD, tekst, lijn, vlak, tussen, arceer};
export const KLEUR = {voor: '#94a3b8', links: '#f4b03c', boven: '#e39bc4', achter: '#dfe4ea', rechts: '#dfe4ea', onder: '#dfe4ea', snede: '#ffffff'};

/* ---------- camera ---------- */
export const CAM = {az: 32, el: 26};
export const cameraKnoppen = [['⟲', () => { CAM.az = (CAM.az + 15 + 360) % 360; }, 'Draai naar links'], ['⟳', () => { CAM.az = (CAM.az - 15 + 360) % 360; }, 'Draai naar rechts'], ['▲', () => { CAM.el = Math.min(80, CAM.el + 10); }, 'Kijk meer van boven'], ['▼', () => { CAM.el = Math.max(8, CAM.el - 10); }, 'Kijk meer van voren'], ['Beginstand', () => { CAM.az = 32; CAM.el = 26; }]];
export const draai = (dx, dy) => { CAM.az = (CAM.az + dx * .6 + 360) % 360; CAM.el = klem(CAM.el + dy * .5, 8, 80); };

/** Model in een vak met midden (cx, cy) en schaal z (pixels per blokje). */
export function model(m, {az = CAM.az, el = CAM.el, cx = 240, cy = 165, z = 44, pijlen = false, plat = false, snede = null, grijs = false} = {}) {
  const C = K.camera(az, el), mid = C.plat([m.nx / 2, m.ny / 2, m.nz / 2]), P = q => [cx + (q[0] - mid[0]) * z, cy + (q[1] - mid[1]) * z];
  const pt = p => p.map(q => P(q).map(f).join(' ')).join('L');
  let s = '';
  // grondvlak: laat zien wat voor is
  const g = [[-.35, -.35, 0], [m.nx + .35, -.35, 0], [m.nx + .35, m.ny + .35, 0], [-.35, m.ny + .35, 0]].map(C.plat);
  if (!plat && el > 3) s += `<path d="M${pt(g)}Z" fill="#f3f6fb" stroke="#c9d3e0" stroke-width="1.5"/>`;
  for (const v of K.vlakken(m, az, el)) {
    const opSnede = snede !== null && v.soort === 'voor' && v.y === snede;
    s += `<path d="M${pt(v.p)}Z" fill="${opSnede ? '#fff' : grijs ? '#dfe4ea' : KLEUR[v.soort]}" stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round"/>`;
    if (opSnede) { const p = v.p.map(P), n = 4; let d = ''; for (let i = 1; i < 2 * n; i++) { const u = i / n, A = u <= 1 ? [0, u] : [u - 1, 1], B = u <= 1 ? [u, 0] : [1, u - 1], w = ([a, b]) => [0, 1].map(q => p[0][q] + (p[1][q] - p[0][q]) * a + (p[3][q] - p[0][q]) * b); d += `M${w(A).map(f).join(' ')}L${w(B).map(f).join(' ')}`; } s += `<path d="${d}" stroke="${ROOD}" stroke-width="1.6"/>`; }
  }
  if (pijlen) for (const [w, van, naar] of [['voor', [m.nx / 2, -1.55, 0], [m.nx / 2, -.5, 0]], ['links', [-1.55, m.ny / 2, 0], [-.5, m.ny / 2, 0]], ['boven', [m.nx / 2, m.ny / 2, m.nz + 1.25], [m.nx / 2, m.ny / 2, m.nz + .3]]]) {
    const a = P(C.plat(van)), b = P(C.plat(naar)); if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 12) continue;
    const h = Math.atan2(b[1] - a[1], b[0] - a[0]), krap = Math.cos(h) > .5 && a[0] < 54; s += lijn(a[0], a[1], b[0] - 7 * Math.cos(h), b[1] - 7 * Math.sin(h), INKT, 3) + pijlkop(b[0], b[1], h, INKT, 9) + tekst(Math.max(krap ? 42 : 0, a[0] - 12 * Math.cos(h)), a[1] - 12 * Math.sin(h) + (krap ? 24 : 5), w, {b: 1, a: Math.cos(h) > .5 ? 'end' : Math.cos(h) < -.5 ? 'start' : 'middle'});
  }
  return s;
}
/** Schaal waarbij het model in elke stand in een vak van b × h past. */
export const passend = (m, b, h) => Math.min(b, h * 1.15) / Math.hypot(m.nx + .7, m.ny + .7, m.nz * .8);

/** Aanzicht als plat raster met zichtbare randen: een dikke lijn waar de diepte verspringt. */
export function platBeeld(a, x, y, z, k, {leeg = true, u = 1, arceren = false} = {}) {
  const R = a.length, C = a[0].length, vol = (r, c) => (a[r]?.[c] ?? -1) === true || (typeof a[r]?.[c] === 'number' && a[r][c] >= 0), id = (r, c) => vol(r, c) ? a[r][c] : 'leeg'; let s = '';
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { if (!vol(r, c) && !leeg) continue; s += vlak(x + c * z, y + r * z, z, z, vol(r, c) ? k : '#fff', 1, '#c9d3e0', u < 1 && vol(r, c) ? ` fill-opacity="${f(u)}"` : ''); if (arceren && vol(r, c)) s += arceer(x + c * z, y + r * z, z, z, z / 3.2); }
  for (let r = 0; r <= R; r++) for (let c = 0; c <= C; c++) {
    if (r <= R && c < C && id(r - 1, c) !== id(r, c)) s += lijn(x + c * z, y + r * z, x + (c + 1) * z, y + r * z, INKT, 2.6);
    if (c <= C && r < R && id(r, c - 1) !== id(r, c)) s += lijn(x + c * z, y + r * z, x + c * z, y + (r + 1) * z, INKT, 2.6);
  }
  return s;
}
/** Het blad met drie aanzichten (Europese methode). u: per aanzicht 0 tot 1 hoe zichtbaar. */
export function blad(m, x, y, z, {namen = true, toon = K.AANZICHTEN} = {}) {
  const gat = z * .9, X2 = x + m.nx * z + gat, Y2 = y + m.nz * z + gat, plek = {voor: [x, y], links: [X2, y], boven: [x, Y2]}; let s = '';
  if (toon.length === 3) s += lijn(x - 6, Y2 - gat / 2, X2 + m.ny * z + 6, Y2 - gat / 2, '#c9d3e0', 1.5, ' stroke-dasharray="5 5"') + lijn(X2 - gat / 2, y - 6, X2 - gat / 2, Y2 + m.ny * z + 6, '#c9d3e0', 1.5, ' stroke-dasharray="5 5"');
  for (const w of toon) { const [px, py] = plek[w], a = K.aanzicht(m, w); s += platBeeld(a, px, py, z, KLEUR[w]); if (namen) s += tekst(px + a[0].length * z / 2, w === 'boven' ? py + a.length * z + 17 : py - 8, w, {s: 14, b: 1}); }
  return s;
}
/* klein plaatje voor een keuzeknop */
export function optie(a, w) {
  if (w === 'rond') return `<svg viewBox="0 0 120 110" aria-hidden="true">${rondSnede(a, 60, 8, 1)}</svg>`;
  if (typeof w === 'string' && w.startsWith('maat-')) return `<svg viewBox="0 0 200 150" role="img" aria-label="Plaat met één maat: ${{goed: 'maatlijn onder de tekening met hulplijnen, getal erboven', eenheid: 'maatlijn onder de tekening, met mm achter het getal', binnen: 'maatlijn midden door de plaat', hulplijn: 'maatlijn onder de tekening zonder hulplijnen'}[w.slice(5)]}">${foutMaat(a, w.slice(5))}</svg>`;
  const z = Math.min(34, 130 / a[0].length, 108 / a.length), b = a[0].length * z, h = a.length * z;
  return `<svg viewBox="0 0 150 120" role="img" aria-label="${beschrijf(a)}">${platBeeld(a, 75 - b / 2, 60 - h / 2, z, KLEUR[w] || '#94a3b8')}</svg>`;
}
/** Beschrijving voor de schermlezer: hoe het raster gevuld is, zonder te zeggen of het goed is. */
export const beschrijf = a => 'Raster. ' + a.map((r, i) => `Rij ${i + 1}: ${r.map(d => d === true || d >= 0 ? 'vol' : 'leeg').join(', ')}`).join('. ') + '.';

/* ---------- maatlijnen ---------- */
function maatlijn(x1, y1, x2, y2, uit, t, {hulp = true, k = INKT, s = 15} = {}) {
  // uit: afstand van het voorwerp tot de maatlijn; bij een horizontale maat naar onder, bij een verticale naar links
  const hor = y1 === y2, [ax, ay, bx, by] = hor ? [x1, y1 + uit, x2, y2 + uit] : [x1 - uit, y1, x2 - uit, y2];
  let q = lijn(ax, ay, bx, by, k, 1.3) + (hor ? pijlkop(ax, ay, Math.PI, k) + pijlkop(bx, by, 0, k) : pijlkop(ax, Math.min(ay, by), -Math.PI / 2, k) + pijlkop(ax, Math.max(ay, by), Math.PI / 2, k));
  if (hulp) q += hor ? lijn(x1, y1 + 3, x1, ay + 5, k, 1) + lijn(x2, y1 + 3, x2, ay + 5, k, 1) : lijn(x1 - 3, y1, ax - 5, y1, k, 1) + lijn(x1 - 3, y2, ax - 5, y2, k, 1);
  const mx = (ax + bx) / 2, my = (ay + by) / 2;
  return q + (hor ? tekst(mx, my - 5, t, {b: 1, s, k}) : `<g transform="translate(${f(mx - 5)} ${f(my)}) rotate(-90)">${tekst(0, 0, t, {b: 1, s, k})}</g>`);
}
export function plaatTekening(p, maten, {gat = false, z = null, x0 = 110, y0 = 34, u = 1} = {}) {
  z ||= Math.min(2.7, 270 / p.B, 165 / p.H); const B = p.B * z, H = p.H * z, b = p.b * z, h = p.h * z, y1 = y0 + H;
  let s = `<path d="M${x0} ${f(y1)}V${f(y1 - h)}H${f(x0 + b)}V${f(y0)}H${f(x0 + B)}V${f(y1)}Z" fill="#dbe3ec" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
  if (gat) { const gx = x0 + (B + b) / 2, gy = y0 + H * .42, r = p.d * z / 2; s += `<circle cx="${f(gx)}" cy="${f(gy)}" r="${f(r)}" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>` + lijn(gx - r - 8, gy, gx + r + 8, gy, INKT, 1, ' stroke-dasharray="9 3 2 3"') + lijn(gx, gy - r - 8, gx, gy + r + 8, INKT, 1, ' stroke-dasharray="9 3 2 3"') + lijn(gx + r * .7, gy - r * .7, x0 + B + 12, y0 - 14, INKT, 1.3) + pijlkop(gx + r * .7, gy - r * .7, Math.atan2(gy - r * .7 - y0 + 14, gx + r * .7 - x0 - B - 12)) + tekst(x0 + B + 14, y0 - 16, `Ø ${p.d}`, {b: 1, a: 'start'}); }
  const M = {B: () => maatlijn(x0, y1, x0 + B, y1, 58, p.B), b: () => maatlijn(x0, y1, x0 + b, y1, 30, p.b), '?b': () => maatlijn(x0 + b, y1, x0 + B, y1, 30, '?', {k: ROOD}), H: () => maatlijn(x0, y0, x0, y1, 70, p.H), h: () => maatlijn(x0, y1 - h, x0, y1, 36, p.h), '?h': () => maatlijn(x0, y0, x0, y1 - h, 36, '?', {k: ROOD})};
  if (maten.includes('H') || maten.includes('?h')) s += lijn(x0 - 3, y0, x0 + b - 3, y0, INKT, 1);
  maten.forEach((k, i) => { const v = klem(u * maten.length - i); if (v > 0) s += v < 1 ? `<g opacity="${v.toFixed(2)}">${M[k]()}</g>` : M[k](); });
  return s;
}
function foutMaat(p, soort) {
  const z = Math.min(1.5, 130 / p.B), B = p.B * z, H = p.H * z, h = p.h * z, b = p.b * z, x0 = 100 - B / 2, y1 = 14 + H;
  let s = `<path d="M${f(x0)} ${f(y1)}V${f(y1 - h)}H${f(x0 + b)}V14H${f(x0 + B)}V${f(y1)}Z" fill="#dbe3ec" stroke="${INKT}" stroke-width="2.5"/>`;
  return s + (soort === 'binnen' ? maatlijn(x0, y1 - h / 2 - 4, x0 + B, y1 - h / 2 - 4, 8, p.B, {hulp: false}) : maatlijn(x0, y1, x0 + B, y1, 34, soort === 'eenheid' ? p.B + ' mm' : p.B, {hulp: soort !== 'hulplijn'}));
}

/* ---------- schaal ---------- het voorwerp als eenvoudige vorm op ware papierlengte, met een liniaal */
const VORM = {
  kast: (x, y, L) => vlak(x, y - 70, L, 70, '#dbe3ec') + lijn(x + L / 2, y - 70, x + L / 2, y) + lijn(x + L / 2 - 6, y - 40, x + L / 2 - 6, y - 28, INKT, 3) + lijn(x + L / 2 + 6, y - 40, x + L / 2 + 6, y - 28, INKT, 3),
  tafel: (x, y, L) => vlak(x, y - 60, L, 10, '#dbe3ec') + vlak(x + 6, y - 50, 8, 50, '#dbe3ec') + vlak(x + L - 14, y - 50, 8, 50, '#dbe3ec'),
  deur: (x, y, L) => vlak(x, y - 70, L, 70, '#dbe3ec') + `<circle cx="${f(x + L * .45)}" cy="${y - 10}" r="4" fill="${INKT}"/>` + tekst(x + L * .75, y - 30, 'liggend', {s: 14}),
  schuurtje: (x, y, L) => vlak(x, y - 45, L, 45, '#dbe3ec') + `<path d="M${x} ${y - 45}L${f(x + L / 2)} ${y - 80}L${f(x + L)} ${y - 45}Z" fill="#c9d3e0" stroke="${INKT}" stroke-width="2"/>`,
  fiets: (x, y, L) => { const r = L * .19; return `<g fill="none" stroke="${INKT}" stroke-width="3"><circle cx="${f(x + r)}" cy="${f(y - r)}" r="${f(r)}"/><circle cx="${f(x + L - r)}" cy="${f(y - r)}" r="${f(r)}"/><path d="M${f(x + r)} ${f(y - r)}L${f(x + L * .42)} ${f(y - r)}L${f(x + L * .7)} ${f(y - r * 2.6)}L${f(x + L * .34)} ${f(y - r * 2.6)}ZM${f(x + L * .34)} ${f(y - r * 3)}L${f(x + L * .42)} ${f(y - r)}M${f(x + L * .68)} ${f(y - r * 3.1)}L${f(x + L - r)} ${f(y - r)}"/></g>`; },
  moer: (x, y, L) => `<path d="M${f(x)} ${y - 36}L${f(x + L * .25)} ${y - 68}H${f(x + L * .75)}L${f(x + L)} ${y - 36}L${f(x + L * .75)} ${y - 4}H${f(x + L * .25)}Z" fill="#dbe3ec" stroke="${INKT}" stroke-width="2.5"/><circle cx="${f(x + L / 2)}" cy="${y - 36}" r="17" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>`,
  schroefje: (x, y, L) => { let s = `<path d="M${f(x)} ${y - 52}L${f(x + 16)} ${y - 40}V${y - 24}L${f(x)} ${y - 12}Z" fill="#94a3b8" stroke="${INKT}" stroke-width="2"/><path d="M${f(x + 16)} ${y - 40}H${f(x + L - 22)}L${f(x + L)} ${y - 32}L${f(x + L - 22)} ${y - 24}H${f(x + 16)}Z" fill="#dbe3ec" stroke="${INKT}" stroke-width="2"/>`; for (let q = x + 40; q < x + L - 16; q += 11) s += lijn(q, y - 45, q + 7, y - 19, INKT, 2); return s; },
  horlogewijzer: (x, y, L) => `<path d="M${f(x)} ${y - 40}L${f(x + L)} ${y - 32}L${f(x)} ${y - 24}Z" fill="#94a3b8" stroke="${INKT}" stroke-width="2"/><circle cx="${f(x + 14)}" cy="${y - 32}" r="5" fill="#fff" stroke="${INKT}" stroke-width="2"/>`,
  boekenplank: (x, y, L) => vlak(x, y - 24, L, 12, '#dbe3ec') + lijn(x + 24, y - 12, x + 24, y, INKT, 4) + lijn(x + L - 24, y - 12, x + L - 24, y, INKT, 4)
};
const CM = 23;
function schaalBeeld(B) {
  const x = 32, y = 150, L = (B.papier || 0) * CM, vorm = VORM[B.ding.split(' ').at(-1)]; let s = tekst(240, 26, B.geenSchaal && B.open ? 'schaal ?' : 'schaal ' + K.schaalNaam(B.n), {b: 1, s: 18});
  s += vlak(12, 44, 456, 160, '#fbfcfe', 1.5, '#c9d3e0');
  if (B.papier) s += vorm(x, y, L); else s += tekst(240, 110, '?', {s: 40, b: 1, k: '#94a3b8'});
  s += vlak(x - 12, 158, 18.95 * CM, 34, '#fff3d6', 1.5); for (let c = 0; c <= 18 * 2; c++) s += lijn(x + c * CM / 2, 158, x + c * CM / 2, 158 + (c % 2 ? 6 : 11), INKT, 1.3) + (c % 2 ? '' : tekst(x + c * CM / 2, 184, c / 2, {s: 14}));
  s += tekst(24, 236, 'op papier (cm)', {a: 'start'}) + tekst(24, 272, 'in het echt (cm)', {a: 'start'});
  const getal = (v, yy, k) => vlak(170, yy - 21, 96, 30, k, 2) + tekst(218, yy, v === null || v === undefined ? '?' : String(v).replace('.', ','), {b: 1, s: 17});
  s += getal(B.scene === 'schaal' && B.open && B.echt === undefined ? null : B.papier, 236, '#dbe3ec') + getal(B.echt, 272, '#f9dba0');
  const w = K.schaalNaam(B.n).split(' : '); s += `<path d="M276 230 q34 18 0 36" fill="none" stroke="${INKT}" stroke-width="2"/>` + pijlkop(276, 266, Math.PI * .82) + tekst(302, 253, B.geenSchaal && B.open ? '× ?' : +w[1] > 1 || w[0] === w[1] ? '× ' + w[1] : ': ' + w[0], {a: 'start', b: 1});
  return s;
}

/* ---------- ronde voorwerpen ---------- */
function rondSnede(id, cx, y, z = 1) {
  const b = 70 * z, h = 92 * z, w = 13 * z, x = cx - b / 2, r = (dx, dy, bb, hh) => vlak(x + dx, y + dy, bb, hh, '#fff', 0) + arceer(x + dx, y + dy, bb, hh, 8);
  const rand = d => `<path d="${d}" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`, X = q => f(x + q), Y = q => f(y + q);
  if (id === 'as') return r(0, 0, b, h) + rand(`M${X(0)} ${Y(0)}H${X(b)}V${Y(h)}H${X(0)}Z`);
  if (id === 'buis') return r(0, 0, w, h) + r(b - w, 0, w, h) + rand(`M${X(0)} ${Y(0)}H${X(b)}V${Y(h)}H${X(0)}ZM${X(w)} ${Y(0)}V${Y(h)}M${X(b - w)} ${Y(0)}V${Y(h)}`);
  if (id === 'beker') return r(0, 0, w, h - w) + r(b - w, 0, w, h - w) + r(0, h - w, b, w) + rand(`M${X(0)} ${Y(0)}H${X(b)}V${Y(h)}H${X(0)}ZM${X(w)} ${Y(0)}V${Y(h - w)}H${X(b - w)}V${Y(0)}`);
  return r(0, 0, b / 2 - w, h / 2) + r(b / 2 + w, 0, b / 2 - w, h / 2) + r(0, h / 2, b, h / 2) + rand(`M${X(0)} ${Y(0)}H${X(b)}V${Y(h)}H${X(0)}ZM${X(b / 2 - w)} ${Y(0)}V${Y(h / 2)}H${X(b / 2 + w)}V${Y(0)}`);
}
function rondBeeld(B) {
  const cx = B.open2 ? 130 : 240, R = 70, r = {buis: 45, beker: 45, as: 0, blindas: 24}[B.id], y = 80, h = 170, e = (rr, yy, k, extra = '') => `<ellipse cx="${cx}" cy="${yy}" rx="${rr}" ry="${f(rr * .32)}" fill="${k}" stroke="${INKT}" stroke-width="2.5"${extra}/>`;
  let s = `<path d="M${cx - R} ${y}V${y + h}A${R} ${f(R * .32)} 0 0 0 ${cx + R} ${y + h}V${y}" fill="#dbe3ec" stroke="${INKT}" stroke-width="2.5"/>` + e(R, y, '#eef2f7') + (r ? e(r, y, '#64748b') : '');
  s += lijn(cx - R - 26, y, cx + R + 26, y, ROOD, 2, ' stroke-dasharray="10 4 3 4"') + tekst(cx - R - 36, y + 5, 'A', {b: 1, k: ROOD}) + tekst(cx + R + 36, y + 5, 'A', {b: 1, k: ROOD});
  if (B.open2) s += rondSnede(B.id, 360, 80, 1.75) + tekst(360, 62, 'doorsnede A–A', {b: 1});
  return s;
}

/* ---------- isometrisch rooster ---------- */
export const ISOZ = 34;
export const isoPlek = ([i, j], z = ISOZ, x0 = 150, y0 = 296) => [x0 + (i - j) * z * Math.sqrt(3) / 2, y0 - (i + j) * z / 2];
export const isoStippen = (n = 7) => { const L = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (Math.abs(i - j) <= 4 && i + j <= 14) L.push([i, j]); return L; };
export const isoLijn = (set, k = INKT, d = 3.5, plek = isoPlek) => [...set].map(e => { const [a, b] = e.split('|').map(q => plek(q.split(',').map(Number))); return lijn(a[0], a[1], b[0], b[1], k, d); }).join('');

/* ---------- scènes ---------- */
const kleurLegenda = [[KLEUR.voor, 'voorkant'], [KLEUR.links, 'linkerkant'], [KLEUR.boven, 'bovenkant']];
export function teken(B) {
  if (B.scene === 'model') {
    const m = K.stapel(B.h), los = B.los || null, toon = B.toonA || [], breed = los || toon.length ? 150 : 240;
    let s = model(m, {cx: breed, cy: los || toon.length ? 165 : 172, z: passend(m, los || toon.length ? 235 : 300, 250), pijlen: !B.geenPijl, ...(B.vast ? K.ISO : {})});
    if (los) { const a = K.aanzicht(m, los), z = Math.min(44, 130 / a[0].length, 150 / a.length); s += platBeeld(a, 385 - a[0].length * z / 2, 170 - a.length * z / 2, z, B.open ? '#cbd5e1' : KLEUR[los]) + tekst(385, 170 + a.length * z / 2 + 24, B.open ? 'welk aanzicht?' : K.NAAM[los], {b: 1}); }
    else if (toon.length) { const z = Math.min(26, 170 / (m.nx + m.ny + 1), 190 / (m.nz + m.ny + 1)); s += blad(m, 300, 70, z, {toon}); }
    return {vast: s, label: `Model van ${K.aantal(m)} blokjes. ${los && !B.open ? 'Ernaast staat het ' + K.NAAM[los] + '.' : ''} Hoogte per plek, van voor naar achter: ${B.h.map(r => r.join(' ')).join(' / ')}.`, legenda: kleurLegenda, draai: !B.vast};
  }
  if (B.scene === 'bouwblad') {
    const m = K.stapel(B.h), eigen = K.stapel(B.eigen), z = Math.min(38, 190 / (m.nx + m.ny + 1), 230 / (m.nz + m.ny + 1)), leeg = !B.eigen.flat().some(Boolean);
    return {vast: blad(m, 26, 48, z) + tekst(370, 100, 'jouw model', {b: 1}) + vlak(268, 110, 204, 196, '#fbfcfe', 1.5, '#c9d3e0') + model(leeg ? {...eigen, nz: 1} : eigen, {cx: 370, cy: 208, z: passend(m, 165, 150)}), label: `Drie aanzichten. ${K.AANZICHTEN.map(w => K.NAAM[w] + ': ' + beschrijf(K.aanzicht(m, w))).join(' ')} Jouw model, van voor naar achter: ${B.eigen.map(r => r.join(' ')).join(' / ')}.`, legenda: kleurLegenda, draai: true};
  }
  if (B.scene === 'kantel') { // het model draait van schuin naar recht van voren (of links, boven) en wordt dan plat
    const m = K.stapel(B.h), naar = B.naar, D = 4, doel = {voor: [0, 0], links: [90, 0], boven: [0, 90]};
    const los = t => { const n = naar.length, i = Math.min(n - 1, Math.floor(t / D)), u = tussen(t - i * D, .6, 2.6), [a, e] = doel[naar[i]], klaar = u >= 1;
      const z = passend(m, 215, 210); let s = model(m, {az: 40 + (a - 40) * u, el: 28 + (e - 28) * u, cx: 130, cy: 172, z, plat: u > .5, pijlen: u < .02});
      naar.forEach((w, j) => { if (j < i || (j === i && klaar)) s += blad(m, 280, 62, Math.min(30, 170 / (m.nx + m.ny + 1), 190 / (m.nz + m.ny + 1)), {toon: [w]}); });
      return s + tekst(130, 316, klaar ? `recht ${K.RICHTING[naar[i]]}` : 'draaien …', {b: 1}); };
    return {vast: '', los, eind: naar.length * D, label: `Het model draait tot je recht ${naar.map(w => K.RICHTING[w]).join(', dan ')} kijkt. Zo ontstaat het aanzicht.`, legenda: kleurLegenda};
  }
  if (B.scene === 'blad') { const m = K.stapel(B.h); return {vast: model(m, {cx: 118, cy: 180, z: passend(m, 190, 190), pijlen: true}) + blad(m, 260, 56, Math.min(32, 180 / (m.nx + m.ny + 1), 210 / (m.nz + m.ny + 1))), label: 'Links het model, rechts het blad met het vooraanzicht, het linkerzijaanzicht rechts daarvan en het bovenaanzicht eronder.', legenda: kleurLegenda, draai: true}; }
  if (B.scene === 'iso') {
    const m = K.stapel(B.h), L = [...K.isolijnen(m)], volg = L.sort((a, b) => { const s = e => e.split('|').flatMap(q => q.split(',').map(Number)).reduce((x, y) => x + y, 0); return s(a) - s(b); }), pl = p => isoPlek(p, 36, 350, 292);
    const st = isoStippen(7).filter(([i, j]) => i + j <= 12 && Math.abs(i - j) <= 3).map(p => { const [x, y] = pl(p); return `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="#94a3b8"/>`; }).join('');
    return {vast: model(m, {...K.ISO, cx: 110, cy: 170, z: passend(m, 170, 180), pijlen: false}) + st, los: t => isoLijn(new Set(volg.slice(0, Math.floor(t * 3))), INKT, 4, pl), eind: volg.length / 3 + 1, label: 'Links het model van linksvoor en boven. Rechts wordt het lijn voor lijn op stippenpapier getekend, van onder naar boven.', legenda: kleurLegenda};
  }
  if (B.scene === 'maten') { const p = B.p, een = B.een; return een ? {vast: plaatTekening(p, [], {gat: B.gat}), los: t => plaatTekening(p, B.maten, {gat: B.gat, u: klem(t / (B.maten.length * 1.2))}), eind: 9, label: `Plaat met een trede. De maten verschijnen één voor één: ${B.maten.map(k => p[k]).join(', ')} millimeter.`} : {vast: plaatTekening(p, B.maten, {gat: B.gat}), label: `Plaat met een trede. ${B.maten.map(k => k[0] === '?' ? 'Een onbekende maat.' : {B: 'Hele breedte', b: 'Breedte lage deel', H: 'Hele hoogte', h: 'Hoogte lage deel'}[k] + ' ' + p[k] + '.').join(' ')}`}; }
  if (B.scene === 'schaal') return {vast: schaalBeeld(B), label: `Tekening van ${B.ding} naast een liniaal.${B.papier ? ` De tekening loopt van 0 tot ${String(B.papier).replace('.', ',')} centimeter.` : ''}${B.geenSchaal && B.open ? '' : ' Schaal ' + K.schaalNaam(B.n) + '.'}`};
  if (B.scene === 'rond') return {vast: rondBeeld(B), label: K.ROND.find(x => x.id === B.id).vraag + (B.open2 ? ' Ernaast de doorsnede.' : ' De lijn A–A loopt door het midden.')};
  // snede: het vlak schuift door het blok
  const x = K.HOL.find(q => q.id === B.id), m = x.m, z = passend(m, 215, 230), y = B.y;
  const beeld = (yy, nog) => { const g = K.gesneden(m, yy); let s = model(g, {cx: B.toonSnede || B.speel || B.vrij ? 140 : 240, cy: 175, z: B.toonSnede || B.speel || B.vrij ? z : z * 1.2, snede: yy > 0 || B.vrij ? yy : null, pijlen: false});
    if (B.toonSnede || B.speel || B.vrij) { const a = K.doorsnede(m, yy), q = 34; s += platBeeld(a, 385 - a[0].length * q / 2, 175 - a.length * q / 2, q, '#fff', {arceren: true}) + tekst(385, 175 - a.length * q / 2 - 12, nog || 'doorsnede A–A', {b: 1}); }
    return s; };
  const lijnAA = () => { const C = K.camera(CAM.az, CAM.el), mid = C.plat([m.nx / 2, m.ny / 2, m.nz / 2]), P = p => { const a = C.plat(p); return [240 + (a[0] - mid[0]) * z * 1.2, 175 + (a[1] - mid[1]) * z * 1.2]; }, a = P([-1, K.MIDDEN + .5, m.nz]), b = P([m.nx + .6, K.MIDDEN + .5, m.nz]); return lijn(...a, ...b, ROOD, 3, ' stroke-dasharray="11 5 3 5"') + `<g stroke="#fff" stroke-width="6" paint-order="stroke">${tekst(a[0] - 12, a[1] + 6, 'A', {b: 1, k: ROOD, s: 20})}${tekst(b[0] + 12, b[1] - 6, 'A', {b: 1, k: ROOD, s: 20})}</g>`; };
  if (B.speel) return {vast: '', los: t => beeld(Math.min(K.MIDDEN, Math.floor(t / 1.6)), t < 3.2 ? 'zagen …' : 'doorsnede A–A'), eind: 6, label: `${x.naam}: de voorste helft gaat weg. Je ziet het zaagvlak en de doorsnede.`, legenda: [[ROOD, 'arcering: doorgezaagd materiaal']]};
  return {vast: beeld(y) + (B.lijn ? lijnAA() : ''), label: `Dit is ${x.naam}.${B.lijn ? ' Lijn A–A loopt over het midden, van links naar rechts.' : ` Doorgezaagd na ${y} van de ${m.ny} rijen.`}`, legenda: B.toonSnede || B.vrij ? [[ROOD, 'arcering: doorgezaagd materiaal']] : kleurLegenda, draai: true};
}
