/* Schakelingen berekenen – het beeld: schema met stromende lading, draad, batterij en condensator.
   teken(B, nv) geeft {vast, los(t), label, legenda} voor gedeeld/stappenlab.js. Geen DOM. */
import {verdeel, routes, routeVan, Rv, komma as k, STOFFEN, rhoTekst, Rdraad, RV} from './kern.js';
import {svgIndex} from '../../gedeeld/letterindex.js';
const INKT = '#16233b', LADING = '#f4b03c', f = x => (+x).toFixed(1);
const tx = (x, y, t, a = 'middle', m = 16, e = '') => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${INKT}"${e}>${svgIndex(t)}</text>`;
const lijn = (...p) => `<path d="M${p.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;

/* ---------- schema ---------- */
const BL = 126, HL = 74, RAIL = 12;   // breedte en hoogte van één weerstand met tekst; rail links en rechts van een parallelblok
const maat = b => b.t === 'R' ? [BL, HL] : b.t === 'serie' ? b.d.map(maat).reduce(([x, y], [p, q]) => [x + p, Math.max(y, q)], [0, 0])
  : b.d.map(maat).reduce(([x, y], [p, q]) => [Math.max(x, p + 2 * RAIL), y + q], [0, 0]);
/** Zet elke weerstand op zijn plek. Geeft de tekening en per route de punten waar de lading langs gaat. */
function leg(b, x, y, br, blad) {
  if (b.t === 'R') { const m = x + br / 2; return {svg: lijn([x, y], [m - 28, y]) + lijn([m + 28, y], [x + br, y]) + blad(b, m, y), paden: {[b.n]: [[x, y], [x + br, y]]}}; }
  const M = b.d.map(maat); let svg = '', paden = {};
  if (b.t === 'serie') { const extra = (br - M.reduce((s, m) => s + m[0], 0)) / b.d.length; b.d.forEach((c, i) => { const q = leg(c, x, y, M[i][0] + extra, blad); svg += q.svg; paden = {...paden, ...q.paden}; x += M[i][0] + extra; }); return {svg, paden}; }
  const hoog = M.reduce((s, m) => s + m[1], 0); let yy = y - hoog / 2; const ys = [];
  b.d.forEach((c, i) => { const cy = yy + M[i][1] / 2; ys.push(cy); yy += M[i][1]; const q = leg(c, x + RAIL, cy, br - 2 * RAIL, blad); svg += q.svg;
    for (const [n, p] of Object.entries(q.paden)) paden[n] = p; });
  svg += lijn([x, y], [x + RAIL, y]) + lijn([x + br - RAIL, y], [x + br, y]) + lijn([x + RAIL, ys[0]], [x + RAIL, ys.at(-1)]) + lijn([x + br - RAIL, ys[0]], [x + br - RAIL, ys.at(-1)]);
  for (const yk of [x + RAIL, x + br - RAIL]) svg += `<circle cx="${f(yk)}" cy="${f(y)}" r="4.5" fill="${INKT}"/>`;
  return {svg, paden};
}
const X0 = 22, X1 = 458, YN = 122, YB = 286, SNEL = 90;
function schema(B, nv) {
  const toon = v => B.vrij || !B.open || B[v], weg = n => B.open && (B.weg || []).includes(n), D = verdeel(B.boom, B.U), R = Rv(B.boom), I = Number.isFinite(R) ? B.U / R : 0;
  const blad = (b, m, y) => { const d = D[b.n], los = !Number.isFinite(b.R);
    return (los ? lijn([m - 28, y], [m - 12, y]) + lijn([m - 12, y], [m + 9, y - 13]) + lijn([m + 14, y], [m + 28, y]) : `<rect x="${f(m - 28)}" y="${f(y - 11)}" width="56" height="22" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>`)
      + tx(m, y - 18, `R_${b.n} ${los ? 'los' : weg('R' + b.n) ? '= ?' : `= ${k(b.R)} Ω`}`) + (toon('zT') ? tx(m, y + 27, `${k(d.U)} V · ${k(d.I)} A`) : ''); };
  const [br] = maat(B.boom), bx = (X0 + X1) / 2 - Math.max(br, 200) / 2, L = leg(B.boom, bx, YN, Math.max(br, 200), blad), mx = (X0 + X1) / 2;
  const vast = lijn([mx - 6, YB], [X0, YB], [X0, YN], [bx, YN]) + lijn([X1 - (X1 - bx - Math.max(br, 200)), YN], [X1, YN], [X1, YB], [mx + 6, YB]) + L.svg
    + `<path d="M${mx - 6} ${YB - 20}V${YB + 20}" stroke="${INKT}" stroke-width="2.5"/><path d="M${mx + 6} ${YB - 10}V${YB + 10}" stroke="${INKT}" stroke-width="6"/>`
    + tx(mx - 20, YB - 8, '+', 'middle', 18) + tx(mx + 22, YB - 8, '−', 'middle', 18) + tx(mx, YB + 38, weg('U') ? 'U = ?' : `U = ${k(B.U)} V`)
    + (toon('zI') ? tx(X0 + 12, YB - 12, `I = ${k(I)} A`, 'start') : '') + (toon('zRv') && B.boom.t !== 'R' ? tx(X1 - 12, YB - 12, `${RV(nv)} = ${k(R)} Ω`, 'end') : '');
  const RT = routes(B.boom).map(r => { const p = [[mx - 8, YB], [X0, YB], [X0, YN], [bx, YN]];
    for (const n of r.via) { const [a, b] = L.paden[n], v = p.at(-1); if (Math.hypot(v[0] - a[0], v[1] - a[1]) > .5) p.push([v[0], YN], [a[0], YN]);   // langs de rail terug naar het knooppunt en naar de volgende tak
      p.push(a, b); }
    const v = p.at(-1), xr = bx + Math.max(br, 200); if (Math.abs(v[1] - YN) > .5) p.push([v[0], YN]); p.push([xr, YN], [X1, YN], [X1, YB], [mx + 8, YB]);
    const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return {...r, p, s, lang: s.at(-1)}; });
  const los = I > 0 ? t => { const dt = 1 / ((B.open ? 2.4 : 3 * I)), T = t + 60 * 1e3, vers = Math.floor(T / dt), max = Math.max(...RT.map(r => r.lang)) / SNEL; let uit = '';
    for (let n = vers; T - n * dt < max; n--) { const r = routeVan(RT, n), d = (T - n * dt) * SNEL; if (d >= r.lang) continue; let i = 1; while (r.s[i] < d) i++; const u = (d - r.s[i - 1]) / (r.s[i] - r.s[i - 1] || 1);
      uit += `<circle cx="${f(r.p[i - 1][0] + (r.p[i][0] - r.p[i - 1][0]) * u)}" cy="${f(r.p[i - 1][1] + (r.p[i][1] - r.p[i - 1][1]) * u)}" r="4" fill="${LADING}" stroke="${INKT}" stroke-width="1"/>`; } return uit; } : null;
  const zin = b => b.t === 'R' ? `R_${b.n}${weg('R' + b.n) || !Number.isFinite(b.R) ? '' : ` van ${k(b.R)} ohm`}` : `${b.d.map(zin).join(b.t === 'serie' ? ' in serie met ' : ' parallel met ')}`;
  return {vast, los, label: `Schakeling: ${zin(B.boom)}, op een batterij${weg('U') ? '' : ` van ${k(B.U)} volt`}. ${toon('zI') ? (I ? `De batterij levert ${k(I)} ampère.` : 'Er loopt geen stroom.') : ''}`,
    legenda: [[LADING, B.open ? 'lading: beweegt van + naar −' : 'lading: meer bolletjes per seconde = meer stroom']]};
}

/* ---------- draad ---------- */
const METAAL = {koper: '#d98c5f', aluminium: '#cfd6de', ijzer: '#9aa5b1', nikkel: '#bdb79f', constantaan: '#d9c08a'};
/** Hoe snel de elektronen opschuiven bij dezelfde spanning: v evenredig met 1/(ρ·l). Getekend als wortel daarvan, anders is het verschil te groot voor het scherm. */
export const driftsnelheid = (stof, l) => Math.min(70, Math.max(3, 26 * Math.sqrt(.017 * 25 / (STOFFEN[stof] * l))));
function draad(B, nv) {
  const weg = n => B.open && (B.weg || []).includes(n), l = weg('l') ? 25 : B.l, A = weg('A') ? 1 : B.A, br = 40 + 330 * Math.min(1, l / 50), h = Math.max(4, 34 * Math.sqrt(A / 2.5)), x = 240 - br / 2, c = METAAL[B.stof], r = h * 1.25;
  const vast = tx(240, 34, `draad van ${B.stof}`, 'middle', 17)
    + `<rect x="${f(x)}" y="${f(95 - h / 2)}" width="${f(br)}" height="${f(h)}" rx="${f(h / 5)}" fill="${c}" stroke="${INKT}" stroke-width="2"/>`
    + `<path d="M${f(x)} 128h${f(br)}M${f(x)} 121v14M${f(x + br)} 121v14" stroke="${INKT}" stroke-width="1.6"/>` + tx(240, 152, weg('l') ? 'l = ?' : `l = ${k(B.l)} m`)
    + `<circle cx="100" cy="232" r="${f(r)}" fill="${c}" stroke="${INKT}" stroke-width="2"/>` + tx(100, 298, weg('A') ? 'A = ?' : `A = ${k(B.A)} mm²`) + tx(100, 318, 'doorsnede', 'middle', 16)
    + tx(200, 218, `ρ = ${rhoTekst(B.stof, nv)}`, 'start') + tx(200, 252, weg('R') ? 'R = ?' : B.open && weg('l') ? '' : `R = ${k(Rdraad(STOFFEN[B.stof], B.l, B.A))} Ω`, 'start', 20);
  // elektronen in de draad: een dikkere draad heeft er meer naast elkaar; in het vergrootglas botsen ze tegen de trillende atomen
  const v = B.open ? 20 : driftsnelheid(B.stof, B.l), rij = Math.max(1, Math.floor(h / 9)), eb = Math.min(3.2, h * .32), X = 418, Y = 232, RR = 52, id = `dr${f(X)}`;
  const bol = (cx, cy, r) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#1d4fd8" stroke="#fff" stroke-width=".8"/>`;
  const los = t => { let u = '';
    for (let j = 0; j < rij; j++) for (let s = (t * v + j * 9) % 22; s < br - 4; s += 22) u += bol(x + br - 2 - s, 95 + (j - (rij - 1) / 2) * h / rij, eb);
    u += `<clipPath id="${id}"><circle cx="${X}" cy="${Y}" r="${RR}"/></clipPath><circle cx="${X}" cy="${Y}" r="${RR}" fill="#fbf4ee"/><g clip-path="url(#${id})">`;
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) u += `<circle cx="${f(X + i * 28 + (j % 2 ? 14 : 0) + 1.3 * Math.sin(t * 9 + i * 2 + j))}" cy="${f(Y + j * 25 + 1.3 * Math.cos(t * 8 + i + j * 3))}" r="8" fill="${c}" stroke="${INKT}" stroke-width="1"/>`;
    for (let q = 0; q < 4; q++) { const s = (t * v * 1.6 + q * 37) % 148, z = Math.abs((s / 14) % 2 - 1) * 2 - 1; u += bol(X + 74 - s, Y - 37 + q * 25 + z * 5, 4); }   // zigzag: botsen en weer verder
    return u + `</g><circle cx="${X}" cy="${Y}" r="${RR}" fill="none" stroke="${INKT}" stroke-width="2.5"/>` + tx(X, 304, 'in het metaal', 'middle', 16); };
  return {vast, los, label: `Draad van ${B.stof}${weg('l') ? '' : `, ${k(B.l)} meter lang`}${weg('A') ? '' : `, doorsnede ${k(B.A)} vierkante millimeter`}. Elektronen schuiven door het metaal en botsen tegen de atomen.`, legenda: [['#1d4fd8', B.open ? 'elektron' : 'elektron: sneller = meer stroom bij dezelfde spanning'], [c, 'metaalatoom']]};
}

/* ---------- batterij (capaciteit) ---------- */
function batterij(B, nv) {
  const weg = n => B.open && (B.weg || []).includes(n), t = B.C / (B.I * 1000), C = B.eenheid === 'C' || (B.vrij && nv === 'hv');
  const stand = u => `<rect x="54" y="${f(94 + 170 * (1 - u))}" width="92" height="${f(170 * u)}" fill="#bfdcf5"/>`;
  const vast = `<rect x="80" y="70" width="40" height="16" fill="#e5e8ee" stroke="${INKT}" stroke-width="2.5"/><rect x="50" y="86" width="100" height="182" rx="8" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>`
    + lijn([120, 78], [330, 78], [330, 130]) + lijn([330, 190], [330, 292], [100, 292], [100, 268]) + `<circle cx="330" cy="160" r="30" fill="#fff5d6" stroke="${INKT}" stroke-width="2.5"/>` + lijn([309, 139], [351, 181]) + lijn([351, 139], [309, 181])
    + tx(100, 52, weg('C') ? (C ? 'Q = ?' : 'C = ?') : C ? `Q = ${k(B.C * 3.6)} C` : `C = ${k(B.C)} mAh`) + tx(344, 100, weg('I') ? 'I = ?' : `I = ${k(B.I)} A`, 'start')
    + (B.open ? '' : tx(344, 240, C ? `t = ${k(t * 3600)} s` : `t = ${k(t)} uur`, 'start'));
  const los = B.open ? null : s => { const u = 1 - (s % 10) / 10; return stand(u) + tx(100, 184, `${Math.round(u * 100)}%`); };
  return {vast: vast + (B.open ? stand(1) : ''), los, label: `Batterij met een lamp. ${B.open ? '' : `De batterij is leeg na ${C ? k(t * 3600) + ' seconden' : k(t) + ' uur'}.`}`, legenda: [['#bfdcf5', B.open ? 'volle batterij' : 'wat er nog in zit (versneld)']]};
}

/* ---------- condensator ---------- */
function condensator(B) {
  const weg = n => B.open && (B.weg || []).includes(n), C = B.C * 1e-6, Q = C * B.U, n = B.open ? 6 : Math.max(1, Math.round(12 * Math.min(1, B.C * B.U / 24000) ** .5)), xs = Array.from({length: n}, (_, i) => 240 + (i - (n - 1) / 2) * (190 / 12));
  const vast = `<rect x="140" y="96" width="200" height="14" fill="#e5e8ee" stroke="${INKT}" stroke-width="2"/><rect x="140" y="176" width="200" height="14" fill="#e5e8ee" stroke="${INKT}" stroke-width="2"/>` + lijn([240, 96], [240, 44], [50, 44], [50, 126]) + lijn([240, 190], [240, 240], [50, 240], [50, 140])
    + `<path d="M30 126h40" stroke="${INKT}" stroke-width="2.5"/><path d="M39 140h22" stroke="${INKT}" stroke-width="6"/>` + tx(78, 120, '+', 'middle', 18) + tx(84, 162, `${k(B.U)} V`)
    + xs.map(x => tx(x, 126, '+', 'middle', 17) + tx(x, 171, '−', 'middle', 17)).join('') + tx(352, 148, `C = ${k(B.C)} μF`, 'start')
    + tx(120, 285, weg('Q') ? 'Q = ?' : `Q = ${k(Q)} C`, 'middle', 17) + tx(350, 285, weg('E') ? 'E = ?' : `E = ${k(.5 * C * B.U ** 2)} J`, 'middle', 17);
  return {vast, label: `Condensator van ${k(B.C)} microfarad op ${k(B.U)} volt. Op de ene plaat zit positieve lading, op de andere evenveel negatieve lading.`, legenda: []};
}
const SOORT = {schema, draad, batterij, condensator};
export const teken = (B, nv) => SOORT[B.scene](B, nv);
