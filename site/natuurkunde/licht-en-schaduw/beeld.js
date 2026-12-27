/* Licht en schaduw – het beeld. Geen DOM. Alle stralen komen uit de meetkunde van kern.js. */
import {door, schaduw, stukken, spiegelbeeld, raakpunt, zietVia, komma as k} from './kern.js';
const INKT = '#16233b', LICHT = '#f4b03c', STRAAL = '#b45309', DONKER = '#4a5568', HALF = '#aab4c2', f = x => (+x).toFixed(1);
const tx = (x, y, t, a = 'middle', m = 16, c = INKT) => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${c}">${t}</text>`;
const lijn = (p, c = STRAAL, b = 2, e = '') => `<path d="M${p.map(q => q.map(f).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const stip = 'stroke-dasharray="6 6"';
const lamp = ([x, y], naam = '', e = '') => `<g transform="translate(${f(x)} ${f(y)})" ${e}><circle r="17" fill="transparent"/><path d="M0 -19v-5M0 19v5M-19 0h-5M-13 -13l-4 -4M-13 13l-4 4" stroke="${INKT}" stroke-width="2" stroke-linecap="round"/><circle r="11" fill="#ffd54a" stroke="${INKT}" stroke-width="2"/>${naam ? tx(0, 6, naam) : ''}</g>`;
/** Oog dat naar links (-1) of rechts (1) kijkt, of omhoog. */
const oog = ([x, y], hoek = 0, e = '') => `<g transform="translate(${f(x)} ${f(y)}) rotate(${hoek})" ${e}><circle r="20" fill="transparent"/><path d="M-13 -11L13 0L-13 11Q-6 0 -13 -11Z" fill="#fff" stroke="${INKT}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="2" r="4" fill="${INKT}"/></g>`;
/** Lichtdeeltjes die langs een straal van a via … naar het eind lopen. */
function licht(p, t, n = .9, v = 150) {
  const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = t + 500, lang = s.at(-1); let uit = '';
  for (let j = Math.floor(T * n); (T - j / n) * v < lang; j--) { const d = Math.max(0, (T - j / n) * v); let i = 1; while (i < s.length - 1 && s[i] < d) i++; const u = (d - s[i - 1]) / (s[i] - s[i - 1] || 1); uit += `<circle cx="${f(p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u)}" cy="${f(p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u)}" r="3.5" fill="${LICHT}" stroke="${INKT}" stroke-width=".8"/>`; }
  return uit;
}
const S = 440, B0 = 24, B1 = 262;
const klem = y => Math.max(B0, Math.min(B1, y));
/** Straal van een lamp naar hoogte y op het scherm; stopt bij het voorwerp als dat ertussen zit. */
const naar = (l, v, y) => { const h = door(l, [S, y], v.x); return h > v.boven && h < v.onder ? [l, [v.x, h]] : [l, [S, y]]; };
const schermvak = (A, toon) => A.map(([a, b, s]) => `<rect x="${S}" y="${f(a)}" width="16" height="${f(b - a)}" fill="${toon ? {licht: '#fff1b8', halfschaduw: HALF, kernschaduw: DONKER}[s] : '#fff'}"/>`).join('') + `<rect x="${S}" y="${B0}" width="16" height="${B1 - B0}" fill="none" stroke="${INKT}" stroke-width="2"/>`;
const veelhoek = (l, v) => { const [a, b] = schaduw(l, v, S); return `<path d="M${v.x} ${f(v.boven)}L${S} ${f(a)}V${f(b)}L${v.x} ${f(v.onder)}Z" fill="${INKT}" opacity=".2"/>`; };
const balk = (v, e = '') => `<rect x="${f(v.x - 6)}" y="${f(v.boven)}" width="12" height="${f(v.onder - v.boven)}" rx="2" fill="#9cc2ea" stroke="${INKT}" stroke-width="2" ${e}/>`;
const clip = `<clipPath id="kader"><rect x="0" y="${B0}" width="${S}" height="${B1 - B0}"/></clipPath>`;
const sleep = n => `data-sleep="${n}"`;
const voet = (l, v) => tx(l, 288, 'lamp') + tx(Math.max(l + 72, Math.min(S - 70, v)), 288, 'voorwerp') + tx(S + 6, 288, 'scherm', 'middle');

function schaduwbeeld(B) {
  const v = {x: B.vx, boven: 143 - B.h / 2, onder: 143 + B.h / 2}, l = [B.lx, B.ly], [a, b] = schaduw(l, v, S), toon = !B.open || B.klaar !== false, Z = stukken([l], v, S, B0, B1);
  const vast = `<defs>${clip}</defs><g clip-path="url(#kader)">${veelhoek(l, v)}${lijn([l, [S, a]])}${lijn([l, [S, b]])}</g>` + schermvak(Z, toon) + balk(v, sleep('voorwerp')) + lamp(l, '', sleep('lamp')) + voet(B.lx, B.vx)
    + (B.vrij ? tx(240, 316, `voorwerp ${k((B.h / 6).toFixed(1))} cm · schaduw ${k(((b - a) / 6).toFixed(1))} cm`) : '');
  return {vast, los: t => Array.from({length: 9}, (_, i) => licht(naar(l, v, B0 + 8 + i * (B1 - B0 - 16) / 8), t + i * .37, .7)).join(''), label: `Lamp, voorwerp en scherm. De schaduw op het scherm is ${k((b - a) / B.h)} keer zo hoog als het voorwerp.`, legenda: [[LICHT, 'licht'], [DONKER, 'schaduw']]};
}
function half(B) {
  const v = {x: B.vx, boven: (B.vy ?? 143) - B.h / 2, onder: (B.vy ?? 143) + B.h / 2}, L = [[44, B.l1], [44, B.l2]], toon = !B.open || B.klaar, Z = stukken(L, v, S, B0, B1, B.groot);
  let vast = `<defs>${clip}</defs>` + (toon ? `<g clip-path="url(#kader)">${L.map(l => veelhoek(l, v) + schaduw(l, v, S).map(y => lijn([l, [S, y]])).join('')).join('')}</g>` : '') + schermvak(Z, toon) + balk(v, sleep('voorwerp'));
  vast += B.groot ? `<rect x="32" y="${f(B.l1)}" width="24" height="${f(B.l2 - B.l1)}" rx="10" fill="#ffd54a" stroke="${INKT}" stroke-width="2.5"/>` : lamp(L[0], B.open ? '1' : '') + lamp(L[1], B.open ? '2' : '');
  if (B.P != null) { if (B.lijnen) vast += L.map(l => lijn([[S, B.P], ...naar(l, v, B.P).slice().reverse().slice(0, 1)], '#1d4fd8', 2.5, stip)).join(''); vast += `<circle cx="${S}" cy="${f(B.P)}" r="6" fill="#1d4fd8" stroke="#fff" stroke-width="2"/>` + tx(S - 14, B.P + 6, 'P', 'end', 18); }
  vast += tx(44, 288, B.groot ? 'grote lamp' : 'lampen') + tx(B.vx, 288, 'voorwerp') + tx(S + 6, 288, 'scherm');
  const bronnen = B.groot ? [B.l1 + 4, (B.l1 + B.l2) / 2, B.l2 - 4].map(y => [44, y]) : L;
  return {vast, los: t => bronnen.map((l, j) => Array.from({length: 6}, (_, i) => licht(naar(l, v, B0 + 12 + i * (B1 - B0 - 24) / 5), t + i * .31 + j * .5, .5)).join('')).join(''), label: `Twee lichtpunten, een voorwerp en een scherm.${toon ? ' Op het scherm van boven naar beneden: ' + Z.map(z => z[2]).join(', ') + '.' : ''}`, legenda: toon ? [['#fff1b8', 'volle licht'], [HALF, 'halfschaduw'], [DONKER, 'kernschaduw']] : [[LICHT, 'licht']]};
}
function grootte(B) {
  const x0 = 40, vx = x0 + (S - x0) / B.fac, hs = 190, h = hs / B.fac, v = {x: vx, boven: 130 - h / 2, onder: 130 + h / 2}, l = [x0, 130], w = n => B.open && B.weg === n;
  const vast = `<defs>${clip}</defs><g clip-path="url(#kader)">${veelhoek(l, v)}${lijn([l, [S, 35]])}${lijn([l, [S, 225]])}</g>` + schermvak(stukken([l], v, S, B0, 236), true) + balk(v) + lamp(l)
    + tx(vx + 12, 136, w('h') ? '?' : `${k(B.h)} cm`, 'start') + tx(S - 8, 136, w('S') ? '?' : `${k(B.S)} cm`, 'end')
    + lijn([[x0, 262], [vx, 262]], INKT, 1.6) + lijn([[x0, 256], [x0, 268]], INKT, 1.6) + lijn([[vx, 256], [vx, 268]], INKT, 1.6) + tx((x0 + vx) / 2, 254, `${k(B.a)} cm`)
    + lijn([[x0, 298], [S, 298]], INKT, 1.6) + lijn([[x0, 292], [x0, 304]], INKT, 1.6) + lijn([[S, 292], [S, 304]], INKT, 1.6) + tx((x0 + S) / 2, 290, `${k(B.b)} cm`);
  return {vast, los: t => [35, 225].map(y => licht([l, [S, y]], t, .8)).join(''), label: `Lampje op ${k(B.a)} cm van het voorwerp en ${k(B.b)} cm van het scherm.`, legenda: [[DONKER, 'schaduw']]};
}
function spiegel(B) {
  const M = [240, 262], r = 205, i = B.i * Math.PI / 180, A = [240 - r * Math.sin(i), 262 - r * Math.cos(i)], C = [240 + r * Math.sin(i), 262 - r * Math.cos(i)], alles = !B.open, uit = alles || B.klaar, geg = B.geg;
  const boog = (h0, h1, R) => { const p = h => [240 + R * Math.sin(h * Math.PI / 180), 262 - R * Math.cos(h * Math.PI / 180)]; return `<path d="M${p(h0).map(f).join(' ')}A${R} ${R} 0 0 1 ${p(h1).map(f).join(' ')}" fill="none" stroke="${INKT}" stroke-width="2.5"/>`; };
  const bij = (h, R, t) => tx(240 + R * Math.sin(h * Math.PI / 180), 268 - R * Math.cos(h * Math.PI / 180), t);
  let vast = Array.from({length: 19}, (_, j) => { const h = (j * 10 - 90) * Math.PI / 180, R = j % 3 ? 92 : 86; return lijn([[240 + R * Math.sin(h), 262 - R * Math.cos(h)], [240 + 98 * Math.sin(h), 262 - 98 * Math.cos(h)]], '#8b95a5', 1.3); }).join('')
    + lijn([[50, 264], [430, 264]], INKT, 5) + Array.from({length: 24}, (_, j) => lijn([[56 + 16 * j, 276], [66 + 16 * j, 267]], '#8b95a5', 1.5)).join('') + lijn([[240, 262], [240, 26]], INKT, 1.8, stip) + tx(240, 20, 'normaal') + tx(240, 304, 'spiegel')
    + lijn([A, M], STRAAL, 3) + (uit ? lijn([M, C], STRAAL, 3) : '') + lamp(A, '', sleep('straal'));
  const smal = B.i < 36, R = smal ? 150 : 124;
  if (alles || geg === 'i') vast += boog(-B.i, 0, 60) + bij(smal ? -B.i - 16 : -B.i / 2, smal ? 118 : R, `i = ${B.i}°`);
  if (geg === 's' && !alles) vast += boog(-90, -B.i, 60) + bij(-90 + Math.max(16, (90 - B.i) / 2), 142, `${90 - B.i}°`);
  if (geg === 'samen' && !alles) vast += boog(-B.i, B.i, 60) + tx(268, 130, `${2 * B.i}°`, 'start');
  if (alles || uit && geg === 'i') vast += boog(0, B.i, 60) + bij(smal ? B.i + 16 : B.i / 2, smal ? 118 : R, alles ? `t = ${B.i}°` : 't');
  else if (geg === 'i') vast += '';
  return {vast, los: t => licht(uit ? [A, M, C] : [A, M], t, 1.3), label: `Een lichtstraal valt op een spiegel.${alles ? ` Hoek van inval en hoek van terugkaatsing zijn allebei ${B.i} graden.` : ''}`, legenda: [[LICHT, 'licht']]};
}
const vlag = ([x, y], m = 1, o = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${m} 1)" opacity="${o}"><path d="M0 30V-30H22L16 -20L22 -10H0" fill="#f0a27c" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
function spiegelbeeldBeeld(B) {
  const m = 250, L = [B.lx, B.ly], E = [B.ex, B.ey], b = spiegelbeeld(L, m), R = raakpunt(L, E, m), d = (m - B.lx) / 80;
  const vast = `<rect x="${m + 4}" y="14" width="226" height="270" fill="#eef1f5"/>` + lijn([[m + 2, 14], [m + 2, 284]], INKT, 5) + vlag(L, 1, 1) + vlag(b, -1, .5) + lijn([L, R], STRAAL, 3) + lijn([R, E], STRAAL, 3) + lijn([R, b], STRAAL, 2, stip) + `<circle cx="${f(b[0])}" cy="${f(b[1])}" r="4" fill="${STRAAL}"/><circle cx="${f(L[0])}" cy="${f(L[1])}" r="4" fill="${STRAAL}"/>`
    + `<rect x="${f(L[0] - 14)}" y="${f(L[1] - 34)}" width="44" height="68" fill="transparent" ${sleep('vlag')}/>` + oog(E, Math.atan2(R[1] - E[1], R[0] - E[0]) * 180 / Math.PI, sleep('oog'))
    + tx((L[0] + m) / 2, 306, `${k(d)} m`) + tx((b[0] + m) / 2, 306, `${k(d)} m`) + tx(m, 326, 'spiegel') + tx(364, 32, 'spiegelbeeld');
  return {vast, los: t => licht([L, R, E], t, 1.2), label: `Een vlag staat ${k(d)} meter voor de spiegel. Het spiegelbeeld is ${k(d)} meter achter de spiegel. Het licht gaat van de vlag via de spiegel naar het oog.`, legenda: [[LICHT, 'licht'], [STRAAL, 'stippellijn: hier loopt geen licht']]};
}
const pop = (x, y, o = 1) => `<g transform="translate(${f(x)} ${f(y)})" opacity="${o}" fill="#f0a27c" stroke="${INKT}" stroke-width="2.2"><circle cy="-52" r="11"/><path d="M-13 0V-24Q-13 -38 0 -38Q13 -38 13 -24V0Z"/></g>`;
function afstand(B) {
  const m = 240, e = B.e || 0, sch = 190 / Math.max(.5, B.d + e), x = m - B.d * sch, X = x - e * sch, toonB = !B.open || B.beeld || B.klaar, rij = (a, b, y, t) => lijn([[a, y], [b, y]], INKT, 1.6) + lijn([[a, y - 6], [a, y + 6]], INKT, 1.6) + lijn([[b, y - 6], [b, y + 6]], INKT, 1.6) + tx((a + b) / 2, y - 9, t), klok = (q, o = 1) => `<g opacity="${o}"><circle cx="${f(q)}" cy="110" r="17" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>${lijn([[q, 100], [q, 110], [q + 8, 110]], INKT, 2)}</g>`;
  const vast = `<rect x="${m + 3}" y="40" width="234" height="170" fill="#eef1f5"/>` + lijn([[m, 40], [m, 210]], INKT, 5) + tx(m, 30, 'spiegel') + pop(x, 210) + (e ? klok(X) : '') + (toonB ? pop(2 * m - x, 210, .5) + (e ? klok(2 * m - X, .5) : '') : '') + rij(x, m, 244, `${k(B.d)} m`) + (e ? rij(X, x, 244, `${k(e)} m`) : '')
    + (toonB && !e && (B.beeld || !B.open) ? rij(m, 2 * m - x, 244, `${k(B.d)} m`) : '') + (!B.open || B.klaar ? rij(x, e ? 2 * m - X : 2 * m - x, 286, `${k(2 * B.d + e)} m`) : '');
  return {vast, label: `Iemand staat ${k(B.d)} meter voor een spiegel.`, legenda: []};
}
function veld(B) {
  const s = 60, {a, b, oog: E} = B, toon = !B.open || B.klaar, rand = q => { const [ex, ey] = spiegelbeeld(E, s, 'h'); return ex + (q - ex) * (322 - ey) / (s - ey); }, namen = 'ABC';
  let vast = `<defs><clipPath id="kamer"><rect x="6" y="${s}" width="468" height="262"/></clipPath></defs><rect x="6" y="${s}" width="468" height="262" fill="#fff" stroke="#b8c2d0" stroke-width="1.5"/>`;
  if (toon) vast += `<g clip-path="url(#kamer)"><path d="M${f(a)} ${s}L${f(rand(a))} 322H${f(rand(b))}L${f(b)} ${s}Z" fill="#fff1b8"/>${lijn([E, [a, s], [rand(a), 322]], STRAAL, 2)}${lijn([E, [b, s], [rand(b), 322]], STRAAL, 2)}</g>`;
  vast += lijn([[6, s], [474, s]], '#8b95a5', 3) + `<rect x="${f(a)}" y="${s - 5}" width="${f(b - a)}" height="8" fill="${INKT}"/>` + tx(a < 90 ? b + 12 : a - 8, s - 14, 'spiegel', a < 90 ? 'start' : 'end');
  const paden = [];
  B.P.forEach((p, i) => { const z = zietVia(E, p, s, a, b), R = raakpunt(p, E, s, 'h'), q = spiegelbeeld(p, s, 'h'), naam = namen[i];
    if (B.open && (B.beeld || B.klaar)) { const u = Math.max(0, (16 - q[1]) / (s - q[1])), top = [p[0], 14]; vast += lijn([p, top], '#8b95a5', 1.6, stip); }
    if (toon && (z || B.open)) { vast += lijn(z ? [p, R, E] : [[R[0], s], E], z ? '#1d4fd8' : '#b3261e', 2.5, z ? '' : stip); if (z) paden.push([p, R, E]); }
    vast += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="14" fill="${toon && z ? '#9cc2ea' : '#e5e8ee'}" stroke="${INKT}" stroke-width="2"/>` + tx(p[0], p[1] + 6, naam); });
  vast += oog(E, -90, sleep('oog'));
  if (B.open && B.beeld) vast += tx(240, 344 - 22, '');
  return {vast, los: paden.length ? t => paden.map((p, i) => licht(p, t + i * .4, .9)).join('') : null, label: `Bovenaanzicht van een kamer met een spiegel aan de muur en een oog.${toon ? ' Zichtbaar via de spiegel: ' + (B.P.map((p, i) => zietVia(E, p, s, a, b) ? namen[i] : '').filter(Boolean).join(', ') || 'niemand') + '.' : ''}`, legenda: toon ? [['#fff1b8', 'gezichtsveld'], ['#1d4fd8', 'licht dat in je oog komt']] : []};
}
function zien(B) {
  const L = [70, 60], T = [240, 230], E = [420, 120], plank = B.plank, aan = B.aan !== false, blok = [[150, 100], [118, 150]];
  if (B.leeg) return {vast: tx(240, 150, 'Hoe komt het licht', 'middle', 20) + tx(240, 178, 'in je oog?', 'middle', 20) + oog(E, 180) + lamp(L), los: null, label: 'Een lamp en een oog. Hoe komt het licht in het oog?', legenda: []};
  if (B.bron) return {vast: lamp([90, 160]) + oog([390, 160], 180) + lijn([[108, 160], [368, 160]], STRAAL, 3) + tx(90, 210, 'lichtbron') + tx(390, 210, 'oog'), los: t => licht([[104, 160], [370, 160]], t, 1.3), label: 'Licht gaat van de lichtbron rechtstreeks naar het oog.', legenda: [[LICHT, 'licht']]};
  const zie = aan && !plank, m = [L[0] + (T[0] - L[0]) * .42, L[1] + (T[1] - L[1]) * .42], pad = aan ? plank ? [L, m] : [L, T, E] : null;
  const vast = `<rect x="4" y="4" width="472" height="322" rx="8" fill="${aan ? '#fff' : '#d5dae2'}"/>` + (aan ? lijn(plank ? [L, m] : [L, T], STRAAL, 3) : '') + (zie ? lijn([T, E], STRAAL, 3) + [[-70, -90], [-20, -110], [40, -100]].map(d => lijn([T, [T[0] + d[0], T[1] + d[1]]], '#d8a35e', 1.6, stip)).join('') : '')
    + (aan ? lamp(L) : `<circle cx="${L[0]}" cy="${L[1]}" r="11" fill="#fff" stroke="${INKT}" stroke-width="2"/>`) + (plank ? lijn([[m[0] + 32, m[1] - 32], [m[0] - 32, m[1] + 32]], '#7a5a12', 9) : '')
    + (B.ding ? `<circle cx="240" cy="246" r="19" fill="#9cc2ea" stroke="${INKT}" stroke-width="2.2"/>` : `<path d="M196 236Q218 226 240 238Q262 226 284 236V256Q262 246 240 258Q218 246 196 256Z" fill="${zie ? '#fff' : '#b8c2d0'}" stroke="${INKT}" stroke-width="2.2"/>`) + oog(E, 155) + tx(L[0], 108, aan ? 'lamp aan' : 'lamp uit') + tx(240, 284, B.ding ? 'voorwerp' : 'boek') + tx(E[0], 158, 'oog') + tx(240, 314, B.ding ? '' : zie ? 'je ziet het boek' : 'je ziet het boek niet');
  return {vast, los: pad ? t => licht(pad, t, 1.2) : null, label: `Lamp ${aan ? 'aan' : 'uit'}${plank ? ', met een plank voor het licht' : ''}. ${zie ? `Licht kaatst van het ${B.ding ? 'voorwerp' : 'boek'} naar het oog.` : 'Er komt geen licht van het boek in het oog. Je ziet het boek niet.'}`, legenda: [[LICHT, 'licht']]};
}
const SOORT = {schaduw: schaduwbeeld, half, grootte, spiegel, spiegelbeeld: spiegelbeeldBeeld, afstand, veld, zien};
export const teken = B => SOORT[B.scene](B);
