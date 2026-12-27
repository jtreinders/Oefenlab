// Tekeningen bij Gesteentekringloop. Alles is schematisch; hoogtes en dieptes zijn niet op schaal.
import { INKT, WATER, stip, toeval, tekst, boom } from '../beweging.js';
import { STAAT, klem, BERG, daling, hoogteNa, wortel } from './model.js';
const glad = x => { x = klem(x); return x * x * (3 - 2 * x); }, f1 = v => v.toFixed(1);
export const KLEUR = { magma: '#e8552b', stolling: '#c98f86', los: '#e2c27a', sediment: '#c9a05c', metamorf: '#8a7fa3' };

/* ---------- doorsnede van het landschap: zee, gebergte, vulkaan, duikende plaat ---------- */
export function landschap(t, { van, naar, sinds = 9, plekken = null, gekozen = null, goed = null } = {}) {
  let s = `<rect width="900" height="450" fill="#dcebf5"/><path d="M0 172H305V262H0Z" fill="${WATER}"/>`;
  s += `<path d="M0 262H330Q520 280 640 450H0Z" fill="#b9574a"/><path d="M0 262H330Q520 280 640 450H900V130Z" fill="#b06a55" opacity=".35"/>`; // mantel
  s += `<path d="M0 252H300Q440 262 590 450H520Q400 300 300 286H0Z" fill="#4b4745" stroke="${INKT}" stroke-width="2"/>`; // oceaankorst
  s += `<path d="M0 224H250L330 262Q200 256 0 254Z" fill="#c9a05c" stroke="${INKT}" stroke-width="1.5"/><path d="M0 214H262L292 236Q150 226 0 226Z" fill="#e2c27a"/>`; // sediment
  const berg = 'M262 214L305 172L380 160L440 128L488 92L524 108L556 130L596 122L624 58H656L690 122L740 146L800 142L900 136';
  s += `<path d="${berg}V450H596Q470 290 330 262Z" fill="#cbb79a" stroke="${INKT}" stroke-width="2.5"/>`;
  s += `<path d="M330 262L372 172L452 134L470 178L420 270Q400 274 380 274Z" fill="#d9b878"/><path d="M344 236L462 158M352 214L456 146M340 252L452 184" stroke="#a37b3c" stroke-width="3" fill="none"/>`; // opgeheven lagen
  s += `<path d="M392 278Q420 200 478 176Q540 200 552 268Q566 350 560 392Q480 290 392 278Z" fill="#8a7fa3"/>`; for (let i = 0; i < 7; i++) s += `<path d="M${416 + i * 6} ${276 - i * 12}q32 -${20 - i} 62 2t${58 - i * 6} ${12 + i * 5}" stroke="#574e70" stroke-width="3" fill="none"/>`;
  s += `<path d="M752 392Q742 268 812 262Q884 268 880 392Q820 420 752 392Z" fill="#dfa79b"/>`; for (let i = 0; i < 46; i++) s += `<rect x="${f1(766 + toeval(i, 1) * 96)}" y="${f1(280 + toeval(i, 2) * 106)}" width="6" height="6" fill="${['#fff', INKT, '#8b8f94'][i % 3]}" transform="rotate(${i * 31} ${f1(766 + toeval(i, 1) * 96)} ${f1(280 + toeval(i, 2) * 106)})"/>`;
  s += `<path d="M628 60Q634 190 628 280H654Q646 190 652 60Z" fill="${KLEUR.magma}"/><ellipse cx="640" cy="318" rx="62" ry="46" fill="${KLEUR.magma}" stroke="${INKT}" stroke-width="2"/>`;
  s += `<path d="M596 122L624 58H656L690 122L720 138H574Z" fill="#6f6a68" stroke="${INKT}" stroke-width="2"/><path d="M650 58Q672 90 704 126L716 136H700Q664 104 644 58Z" fill="#3f3b39"/>`;
  for (let i = 0; i < 9; i++) { const u = (t * .12 + i / 9) % 1; s += stip(640 + Math.sin(i * 2 + t) * 5, 300 - u * 236, 4, '#ffd23f'); }
  for (let i = 0; i < 6; i++) { const u = (t * .1 + i / 6) % 1; s += `<circle cx="${f1(640 + u * 60 + Math.sin(i + t) * 6)}" cy="${f1(52 - u * 44)}" r="${f1(8 + u * 16)}" fill="#8d8a88" opacity="${f1(.7 - u * .6)}"/>`; }
  s += `<path d="M488 94Q452 140 400 158T304 174" fill="none" stroke="#2f7da6" stroke-width="5"/>`; for (let i = 0; i < 7; i++) { const u = (t * .09 + i / 7) % 1; s += stip(488 - u * 184, 96 + 78 * Math.sqrt(u) + 2, 3.5, '#e2c27a'); }
  for (let i = 0; i < 10; i++) { const u = (t * .3 + toeval(i, 3)) % 1; s += `<path d="M${f1(400 + i * 11 - u * 8)} ${f1(46 + u * 46)}l-3 11" stroke="#2f7da6" stroke-width="2.5"/>`; } s += `<ellipse cx="450" cy="34" rx="66" ry="18" fill="#8d99a8"/><ellipse cx="424" cy="26" rx="32" ry="17" fill="#8d99a8"/>`;
  s += boom(360, 162, .5) + boom(770, 146, .55) + boom(870, 140, .55) + `<path d="M196 274l44 6m-14 -11l14 11l-16 7" stroke="#fff" stroke-width="5" fill="none"/>`;
  const l = (x, y, q, a = 'middle') => tekst(x, y, q, { a, m: 21 });
  if (!plekken) s += l(140, 200, 'zee') + l(640, 400, 'magma') + l(820, 440, 'intrusie') + l(120, 328, 'duikende plaat') + l(486, 420, 'hitte en druk');
  if (naar) { const [bx, by] = STAAT[naar].plek, [ax, ay] = van ? STAAT[van].plek : [bx, by], u = glad(sinds / 1.6), x = ax + (bx - ax) * u, y = ay + (by - ay) * u - (van ? Math.sin(Math.PI * u) * 26 : 0), p = 15 + Math.sin(t * 4) * 2;
    if (van && u < 1) s += `<path d="M${ax} ${ay}Q${(ax + bx) / 2} ${(ay + by) / 2 - 52} ${bx} ${by}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 9"/>`;
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(p + 6)}" fill="none" stroke="#fff" stroke-width="5"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(p)}" fill="${KLEUR[STAAT[naar].groep]}" stroke="${INKT}" stroke-width="4"/>`; }
  for (const [k, [x, y]] of Object.entries(plekken || {})) s += `<g data-plek="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="24" fill="${goed && k === goed ? '#2f7d3a' : gekozen === k ? '#b3261e' : '#fff'}" stroke="${INKT}" stroke-width="4"/><text x="${x}" y="${y + 9}" text-anchor="middle" style="font-size:27px;font-weight:800;fill:${(goed && k === goed) || gekozen === k ? '#fff' : INKT}">${k}</text></g>`;
  return s;
}

/* ---------- kristallen: vlakken rond kernen, die groeien tot ze elkaar raken ---------- */
const bewaard = {};
function cellen(n, w, h, plat = 1) { // Voronoi met halfvlakken; plat > 1 geeft uitgerekte cellen
  const id = [n, w, h, plat].join(); if (bewaard[id]) return bewaard[id]; const H = h * plat, k = [...Array(n)].map((_, i) => { const z = Math.ceil(Math.sqrt(n * w / H)), r = Math.ceil(n / z); return [((i % z) + .5 + (toeval(i, 1) - .5) * .95) * w / z, (Math.floor(i / z) + .5 + (toeval(i, 2) - .5) * .95) * H / r]; });
  return bewaard[id] = k.map(([x, y], i) => { let p = [[0, 0], [w, 0], [w, H], [0, H]]; const R = 3.2 * Math.sqrt(w * H / n);
    for (let j = 0; j < n; j++) { if (j === i) continue; const [a, b] = k[j], dx = a - x, dy = b - y; if (Math.abs(dx) > R || Math.abs(dy) > R) continue; const c = (a * a + b * b - x * x - y * y) / 2, q = []; for (let m = 0; m < p.length; m++) { const A = p[m], B = p[(m + 1) % p.length], da = A[0] * dx + A[1] * dy - c, db = B[0] * dx + B[1] * dy - c; if (da <= 0) q.push(A); if ((da < 0) !== (db < 0) && da !== db) { const u = da / (da - db); q.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]); } } p = q; if (!p.length) break; }
    return { x, y: y / plat, p: p.map(([a, b]) => [a, b / plat]) }; });
}
export const PALET = { zuur: ['#e7b3a6', '#f3ece4', '#a9adb1', '#e7b3a6', '#f3ece4', '#3a3736'], basisch: ['#4b4f52', '#2f3234', '#6b7072', '#3d4a3c', '#55595b'], kalk: ['#fbfbf8', '#f0efea', '#e4e4de', '#f7f5ef'], kwarts: ['#e6c0ae', '#efd3c4', '#dcae9a', '#f2ddd2'], glimmer: ['#5d6b66', '#8d9b94', '#3c4643', '#aab5ad', '#6f7d76'], band: ['#efece6', '#d9d5cf', '#4a4d52', '#33363a', '#f5f2ec'] };
export function kristallen(n, kleuren, { w = 420, h = 360, plat = 1, groei = 1, rand = 1.4 } = {}) {
  return cellen(n, w, h, plat).map((c, i) => { const g = klem(groei * (1.25 + toeval(i, 5) * .5) - toeval(i, 6) * .35, 0, 1); return g < .02 ? '' : `<path d="M${c.p.map(([a, b]) => f1(c.x + (a - c.x) * g) + ' ' + f1(c.y + (b - c.y) * g)).join('L')}Z" fill="${kleuren[Math.floor(toeval(i, 7) * kleuren.length)]}" stroke="${INKT}" stroke-opacity=".45" stroke-width="${rand}"/>`; }).join('');
}
export function stolling(k, soort, porfier, t, begin = 0) { // links het vergrootglas, rechts waar het afkoelt
  const u = klem((t - begin) / 7), pal = PALET[soort], glas = k.n === 0, vast = u >= 1; let s = `<rect width="900" height="430" fill="#eef2ee"/><defs><clipPath id="loepk"><circle cx="225" cy="214" r="182"/></clipPath></defs><g clip-path="url(#loepk)"><rect x="40" y="30" width="370" height="370" fill="${glas ? `rgb(${Math.round(232 - 200 * u)} ${Math.round(85 - 55 * u)} ${Math.round(43 - 5 * u)})` : KLEUR.magma}"/>`;
  if (glas) s += u > .5 ? `<path d="M60 150Q200 60 390 130M90 300Q230 190 400 290" stroke="#8b9296" stroke-width="7" fill="none" opacity="${f1((u - .5) * 1.4)}"/>` : '';
  else s += `<g transform="translate(15 34)">${kristallen(k.n, pal, { groei: porfier ? klem((u - .55) / .45) : u })}</g>`;
  if (porfier) for (let i = 0; i < 6; i++) { const g = glad(u / .5) * (34 + toeval(i, 8) * 16), x = 110 + (i % 3) * 112 + toeval(i, 9) * 26, y = 130 + Math.floor(i / 3) * 150 + toeval(i, 4) * 30; if (g > 1) s += `<path d="M${[0, 1, 2, 3, 4, 5].map(q => f1(x + Math.cos(q * 1.05 + i) * g) + ' ' + f1(y + Math.sin(q * 1.05 + i) * g * .72)).join('L')}Z" fill="${soort === 'zuur' ? '#fbf6ef' : '#8fa37a'}" stroke="${INKT}" stroke-width="2.5"/>`; }
  s += `</g><circle cx="225" cy="214" r="182" fill="none" stroke="${INKT}" stroke-width="8"/><path d="M360 338L424 402" stroke="${INKT}" stroke-width="22" stroke-linecap="round"/>`;
  s += `<path d="M470 120H880V400H470Z" fill="#cbb79a" stroke="${INKT}" stroke-width="3"/><path d="M470 120H880V60H470Z" fill="#dcebf5"/>`;
  const y = [96, 116, 190, 330][k.id], c = `rgb(${Math.round(232 - (232 - (soort === 'zuur' ? 214 : 75)) * u)} ${Math.round(85 + ((soort === 'zuur' ? 160 : 72) - 85) * u)} ${Math.round(43 + ((soort === 'zuur' ? 148 : 70) - 43) * u)})`;
  if (k.id === 0) s += `<path d="M640 120H880V60H640Z" fill="${WATER}"/><path d="M500 118Q590 84 700 104Q742 112 750 120H500Z" fill="${c}" stroke="${INKT}" stroke-width="3"/>`; else if (k.id === 1) s += `<path d="M560 60L520 120H800Q770 100 700 98Q640 92 620 60Z" fill="${c}" stroke="${INKT}" stroke-width="3"/>`; else if (k.id === 2) s += `<path d="M470 250L880 176V204L470 280Z" fill="${c}" stroke="${INKT}" stroke-width="3"/>`; else s += `<ellipse cx="675" cy="318" rx="150" ry="62" fill="${c}" stroke="${INKT}" stroke-width="3"/>`;
  if (!vast) for (let i = 0; i < 7; i++) { const v = (t * .5 + i / 7) % 1; s += `<path d="M${f1(590 + i * 30)} ${f1(y - 14 - v * 40)}q6 -8 0 -16t0 -16" stroke="#c8452b" stroke-width="4" fill="none" opacity="${f1(1 - v)}"/>`; }
  return s + tekst(675, 44, k.tijd, { a: 'middle', m: 21 }) + tekst(225, 24, vast ? (glas ? 'gestold: glas' : 'gestold') : 'bezig met stollen', { a: 'middle', m: 21 });
}

/* ---------- druk en temperatuur ---------- */
export function pers(soort, r, km, T, t) {
  let s = '<rect width="900" height="430" fill="#eef2ee"/><g transform="translate(0 0)">'; const X = v => 70 + v / 1000 * 340, Y = d => 40 + d / 50 * 330;
  const vak = soort === 'klei' ? [[0, 200, '#e6d3a8', 'schalie'], [200, 350, '#c9c5d6', 'leisteen'], [350, 550, '#a9a0c2', 'schist'], [550, 700, '#8a7fa3', 'gneis'], [700, 1000, '#f0a58d', 'magma']] : soort === 'kalk' ? [[0, 300, '#e6d3a8', 'kalksteen'], [300, 900, '#c9c5d6', 'marmer'], [900, 1000, '#f0a58d', '']] : [[0, 300, '#e6d3a8', 'zandsteen'], [300, 850, '#c9c5d6', 'kwartsiet'], [850, 1000, '#f0a58d', '']];
  vak.forEach(([a, b, k, n]) => { s += `<rect x="${X(a)}" y="40" width="${X(b) - X(a)}" height="330" fill="${k}" stroke="#fff" stroke-width="2"/>` + (n ? `<text transform="translate(${X((a + b) / 2) + 7} 356) rotate(-90)" style="font-size:calc(var(--bs,1)*21px);font-weight:700;fill:${INKT}">${n}</text>` : ''); });
  s += `<path d="M70 40V370H410" fill="none" stroke="${INKT}" stroke-width="3"/>` + [0, 500, 1000].map(v => tekst(X(v), 392, v, { a: v === 1000 ? 'end' : 'middle', m: 20 })).join('') + tekst(240, 418, 'temperatuur (°C)', { a: 'middle', m: 20 }) + [0, 25, 50].map(d => tekst(62, Y(d) + 7, d, { a: 'end', m: 20 })).join('') + `<text transform="translate(26 210) rotate(-90)" text-anchor="middle" style="font-size:calc(var(--bs,1)*20px);font-weight:700;fill:${INKT}">diepte (km)</text>`;
  s += `<circle cx="${f1(X(klem(T, 0, 1000)))}" cy="${f1(Y(km))}" r="${f1(11 + Math.sin(t * 4))}" fill="#b3261e" stroke="#fff" stroke-width="4"/></g>`;
  s += `<defs><clipPath id="loepp"><rect x="500" y="110" width="330" height="230" rx="10"/></clipPath></defs><g clip-path="url(#loepp)"><rect x="500" y="110" width="330" height="230" fill="${r.groep === 'magma' ? KLEUR.magma : '#d8c7a0'}"/><g transform="translate(500 110)">`;
  const o = { w: 330, h: 230 };
  if (r.groep === 'magma') for (let i = 0; i < 26; i++) s += stip((toeval(i, 1) * 330 + t * 14) % 330, toeval(i, 2) * 230 + Math.sin(t + i) * 6, 6 + toeval(i, 3) * 9, '#f58a4b');
  else if (soort === 'klei') s += r.graad === 0 ? klei(r.groep === 'los' ? 0 : klem(km / 5, .35, 1)) : r.graad === 1 ? kristallen(420, ['#5c6266', '#6d7377', '#4b5054', '#7c8286'], { ...o, plat: 6, rand: .5 }) : r.graad === 2 ? kristallen(170, PALET.glimmer, { ...o, plat: 5, rand: .8 }) + granaat() : banden();
  else if (soort === 'kalk') s += r.graad === 0 ? schelpen(r.groep === 'los' ? 0 : 1) : kristallen(r.graad === 2 ? 130 : 45, PALET.kalk, o);
  else s += r.graad === 0 ? korrels(r.groep === 'los' ? 0 : 1) : kristallen(r.graad === 2 ? 120 : 55, PALET.kwarts, o);
  s += `</g></g><rect x="500" y="110" width="330" height="230" rx="10" fill="none" stroke="${INKT}" stroke-width="5"/>`;
  const p = klem(km / 50), q = 5 + Math.sin(t * 3) * 4 * p; if (km > .5) for (const x of [560, 665, 770]) s += `<path d="M${x} ${f1(52 - p * 10 + q)}V${f1(98 + q * .4)}m-13 -15l13 15l13 -15M${x} ${f1(398 + p * 10 - q)}V${f1(352 - q * .4)}m-13 15l13 -15l13 15" stroke="#b3261e" stroke-width="${f1(4 + p * 6)}" fill="none"/>`;
  return s + tekst(665, 30, r.naam, { a: 'middle', m: 26 });
}
const klei = d => { let s = ''; for (let i = 0; i < 150; i++) { const x = toeval(i, 1) * 330, y = toeval(i, 2) * 230, h = (toeval(i, 3) - .5) * 170 * (1 - d); s += `<rect x="${f1(x - 13)}" y="${f1(y - 2)}" width="26" height="4.5" fill="${i % 3 ? '#8b7a5c' : '#6b5f49'}" transform="rotate(${f1(h)} ${f1(x)} ${f1(y)})"/>`; } return s; };
const korrels = d => { let s = `<rect width="330" height="230" fill="${d ? '#b98f62' : '#9fc7dc'}"/>`; for (let y = 0; y < 9; y++) for (let x = 0; x < 12; x++) s += `<circle cx="${x * 30 + (y % 2) * 15}" cy="${y * 27 + 6}" r="${f1(12.5 + toeval(x + y * 12, 1) * 3)}" fill="#e2c27a" stroke="${INKT}" stroke-width="1.5"/>`; return s; };
const schelpen = d => { let s = `<rect width="330" height="230" fill="${d ? '#d9d2bf' : '#9fc7dc'}"/>`; for (let i = 0; i < 46; i++) { const x = toeval(i, 1) * 330, y = toeval(i, 2) * 230, r = 12 + toeval(i, 3) * 12; s += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(toeval(i, 4) * (d ? 50 : 360))}) scale(1 ${d ? .6 : 1})"><path d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0Q0 ${r * .6} ${-r} 0Z" fill="#f7f2e6" stroke="${INKT}" stroke-width="1.5"/><path d="M0 ${r * .25}V${-r}M0 ${r * .25}L${-r * .6} ${-r * .75}M0 ${r * .25}L${r * .6} ${-r * .75}" stroke="#9a917d" stroke-width="1.5"/></g>`; } return s; };
const granaat = () => [[80, 70], [210, 130], [120, 180], [270, 50]].map(([x, y]) => `<path d="M${[0, 1, 2, 3, 4, 5].map(q => f1(x + Math.cos(q * 1.047) * 17) + ' ' + f1(y + Math.sin(q * 1.047) * 17)).join('L')}Z" fill="#8c2f39" stroke="${INKT}" stroke-width="2"/>`).join('');
const banden = () => [...Array(11)].map((_, i) => `<path d="M-5 ${i * 23 - 8}Q80 ${i * 23 - 26} 165 ${i * 23 - 4}T335 ${i * 23 - 10}V${i * 23 + 14}Q250 ${i * 23 + 34} 165 ${i * 23 + 14}T-5 ${i * 23 + 14}Z" fill="${i % 2 ? '#4a4d52' : '#efece6'}"/>`).join('') + [...Array(120)].map((_, i) => `<circle cx="${f1(toeval(i, 1) * 330)}" cy="${f1(toeval(i, 2) * 230)}" r="2.5" fill="${i % 2 ? '#8b8f94' : '#fff'}"/>`).join('');

/* ---------- opveren van een gebergte ---------- */
export function veer(weg, t) {
  const h = hoogteNa(weg), w = wortel(h), K = 5, b = x => Math.exp(-(((x - 450) / 190) ** 2)), S = x => 118 - h * 15 * b(x), M = x => 118 + 35 * K + w * K * b(x) * .78, xs = [...Array(46)].map((_, i) => i * 20);
  const totaal = 35 + BERG + wortel(BERG), lijn = f => xs.map(x => `${x} ${f1(f(x))}`).join('L');
  let s = `<rect width="900" height="440" fill="#dcebf5"/><path d="M0 118H900V440H0Z" fill="#c96a4a"/><path d="M${lijn(S)}L${[...xs].reverse().map(x => `${x} ${f1(M(x))}`).join('L')}Z" fill="#cbb79a" stroke="${INKT}" stroke-width="3"/>`;
  const L = [[0, '#d9b878'], [10, '#c9a05c'], [20, '#b7a0b0'], [32, '#9c90b0'], [46, '#8a7fa3']]; // lagen op hun beginplek in de dikke korst
  L.forEach(([d, kl], i) => { const e = L[i + 1]?.[0] ?? totaal, A = klem((d - weg) / (totaal - weg)), Z = klem((e - weg) / (totaal - weg)); if (Z <= 0) return; const y = f => x => S(x) + (M(x) - S(x)) * (f * b(x) + (1 - b(x)) * (d === 0 && f === 0 ? 0 : i === 0 ? f : f)); s += `<path d="M${lijn(y(A))}L${[...xs].reverse().map(x => `${x} ${f1(y(Z)(x))}`).join('L')}Z" fill="${kl}" opacity=".9"/>`; });
  const gd = 24 - weg; if (gd > -5) { const y = Math.max(S(450) + 2, S(450) + (M(450) - S(450)) * gd / (totaal - weg)); s += `<path d="M396 ${f1(y + 20)}Q400 ${f1(y - 14)} 450 ${f1(y - 16)}Q500 ${f1(y - 14)} 504 ${f1(y + 20)}Q450 ${f1(y + 40)} 396 ${f1(y + 20)}Z" fill="#dfa79b" stroke="${INKT}" stroke-width="3"/>` + tekst(516, y + 14, 'graniet', { m: 21 }); }
  s += `<path d="M${lijn(S)}" fill="none" stroke="${INKT}" stroke-width="4"/>`;
  if (weg < 30) { for (let i = 0; i < 12; i++) { const u = (t * .22 + i / 12) % 1, k = i % 2 ? 1 : -1, x = 450 + k * (30 + u * 380); s += stip(x, S(x) - 5, 4.5, '#e2c27a'); } for (const x of [450]) s += `<path d="M${x} ${f1(M(x) + 34 + Math.sin(t * 3) * 4)}v-24m-13 13l13 -13l13 13" stroke="#fff" stroke-width="7" fill="none"/>`; }
  return s + `<path d="M0 118H900" stroke="#2f7da6" stroke-width="2.5" stroke-dasharray="9 8"/>` + tekst(14, 108, 'zeeniveau', { m: 21 }) + tekst(14, 422, 'mantel', { m: 21 }) + tekst(14, 270, 'korst', { m: 21 });
}
export { daling };
