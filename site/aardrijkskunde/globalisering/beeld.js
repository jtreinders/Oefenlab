// Tekeningen van het lab Globalisering. t is de tijd in seconden.
import LAND from '../../geschiedenis/land.js';
import { INKT, stip, tekst, toeval, opLijn, lengte, stroom } from '../beweging.js';
import { REIS, krimp, ROUTE, TIJD, LAND as PLEK } from './model.js';
const f = v => v.toFixed(1), M = { a: 'middle' }, klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const X = lon => (lon + 180) * 2.5, Y = lat => (82 - lat) * 2.75;
const ringen = LAND.flat().filter(r => Math.max(...r.map(p => p[1])) > -56).map(r => 'M' + r.map(p => `${f(X(p[0]))} ${f(Y(Math.max(-56, p[1])))}`).join('L') + 'Z').join('');
export const wereld = (binnen, h = 385) => `<rect width="900" height="${h}" fill="#cfe5f1"/><path d="${ringen}" fill="#d9cfb4" stroke="#8a7a5c" stroke-width=".8"/>${binnen}`;
const lijn = p => p.map(([a, b]) => [X(a), Y(b)]), pad = (l, k, b = 5, s = '') => `<path d="M${l.map(p => p.map(f).join(' ')).join('L')}" fill="none" stroke="${k}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round" ${s}/>`;
export const kist = (x, y, b = 30, h = 14, k = '#c4473a') => `<rect x="${f(x)}" y="${f(y)}" width="${b}" height="${h}" fill="${k}" stroke="${INKT}" stroke-width="1.5"/>`;
const KLEUR = ['#c4473a', '#2f6db0', '#e0a33a', '#4f8f3d', '#7d6aa8'];
export const schip = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-50 0H52L40 18H-40Z" fill="#33507a" stroke="${INKT}" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => kist(-38 + i * 14, -12, 13, 12, KLEUR[i])).join('')}<rect x="34" y="-24" width="12" height="24" fill="#fff" stroke="${INKT}" stroke-width="2"/></g>`;
const zeil = (x, y) => `<g transform="translate(${f(x)} ${f(y)})"><path d="M-34 0H36L26 16H-24Z" fill="#8a5a2b" stroke="${INKT}" stroke-width="2"/><path d="M0 0V-46M-20 0V-34" stroke="${INKT}" stroke-width="3"/><path d="M2 -44Q26 -26 2 -8ZM-18 -32Q0 -20 -18 -6Z" fill="#fff" stroke="${INKT}" stroke-width="2"/></g>`;
const stoom = (x, y, t) => `<g transform="translate(${f(x)} ${f(y)})"><path d="M-44 0H46L36 18H-36Z" fill="#2b2f36" stroke="${INKT}" stroke-width="2"/><rect x="-22" y="-14" width="46" height="14" fill="#fff" stroke="${INKT}" stroke-width="2"/><rect x="-6" y="-34" width="12" height="20" fill="#c4473a" stroke="${INKT}" stroke-width="2"/>${[0, 1, 2].map(i => { const u = (t * .6 + i / 3) % 1; return `<circle cx="${f(-u * 40)}" cy="${f(-40 - u * 22)}" r="${f(5 + u * 8)}" fill="#8d8a88" opacity="${f(1 - u)}"/>`; }).join('')}</g>`;
const vlieg = (x, y, s, prop) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-40 0Q-40 -9 -22 -9H26Q44 -7 46 0Q44 7 26 8H-22Q-40 8 -40 0Z" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="M-6 2L-22 30H-10L14 2ZM-34 -6L-46 -26H-36L-22 -8Z" fill="#7d93b8" stroke="${INKT}" stroke-width="2"/>${prop ? `<path d="M48 -14V14" stroke="${INKT}" stroke-width="4"/>` : ''}</g>`;
const TUIG = [(x, y) => zeil(x, y), stoom, (x, y) => vlieg(x, y, .8, true), (x, y) => vlieg(x, y, 1, false)];
/* 1. de wereldbol krimpt mee met de reistijd; onderaan reist het voertuig */
export function krimpbeeld(i, dorp, t) {
  const u = dorp ? 1 : krimp(i), r = Math.max(1.6, 128 * u), cx = 235, duur = dorp ? 6 : [12, 5, 3, 1.2][i], w = klem((t % (duur + 1.5)) / duur);
  let s = `<rect width="900" height="430" fill="#eaf2f7"/><circle cx="${cx}" cy="150" r="128" fill="none" stroke="#8a94a0" stroke-width="3" stroke-dasharray="9 8"/><g transform="translate(${cx} 150) scale(${f(r / 128 * 1000)}) scale(.001)"><circle r="128" fill="#8cc3de" stroke="${INKT}" stroke-width="${f(Math.min(26, 3 / Math.max(.1, u)))}"/><path d="M-96 -60Q-60 -104 -10 -96Q10 -70 -20 -50Q-10 -20 -40 0Q-60 -30 -96 -60ZM10 -40Q50 -70 96 -50Q104 -10 70 6Q50 60 26 50Q10 10 10 -40ZM-50 20Q-20 16 -22 50Q-36 90 -48 70Z" fill="#a9bd7f" stroke="${INKT}" stroke-width="2"/></g>`;
  s += tekst(cx, 306, 'stippellijn = 1650', { ...M, m: 21 }) + tekst(660, 70, dorp ? 'dorp zonder weg' : `${REIS[i].jaar}: ${REIS[i].naam}`, { ...M, m: 27 }) + tekst(660, 130, dorp ? '3 uur lopen' : REIS[i].tijd, { ...M, m: 36 }) + tekst(660, 180, dorp ? 'net als in 1650' : i ? `${Math.round(1 / u)} keer zo snel als in 1650` : 'zo groot voelde de wereld', { ...M, m: 23 });
  s += `<path d="M0 372H900V430H0Z" fill="${dorp ? '#d9c08a' : i < 2 ? '#5aa9cf' : '#dcebf5'}"/>` + tekst(20, 344, dorp ? 'dorp' : 'Amsterdam', { m: 22 }) + tekst(880, 344, dorp ? 'water' : 'Jakarta', { a: 'end', m: 22 });
  const x = 70 + w * 760; s += dorp ? `<g transform="translate(${f(x)} 384)"><path d="M-4 0L${f(-4 + Math.sin(t * 7) * 9)} 26M4 0L${f(4 - Math.sin(t * 7) * 9)} 26" stroke="${INKT}" stroke-width="6"/><path d="M-11 0V-26Q0 -38 11 -26V0Z" fill="#c4473a" stroke="${INKT}" stroke-width="2"/><circle cy="-44" r="10" fill="#8a5a3c" stroke="${INKT}" stroke-width="2"/><rect x="-10" y="-70" width="20" height="16" rx="3" fill="#f2c230" stroke="${INKT}" stroke-width="2"/></g>` : TUIG[i](x, i < 2 ? 372 : 392, t);
  return s;
}
/* 2. laden met de hand en met een kraan */
export function laden(t) {
  let s = `<rect width="900" height="430" fill="#dcebf5"/><path d="M450 0V430" stroke="#fff" stroke-width="8"/>`; const kade = x => `<path d="M${x} 330H${x + 200}V430H${x}Z" fill="#a89a88" stroke="${INKT}" stroke-width="3"/><path d="M${x + 200} 356H${x + 442}V430H${x + 200}Z" fill="#5aa9cf"/>`, romp = (x, y) => `<path d="M${x} ${y}H${x + 210}L${x + 190} 400H${x + 20}Z" fill="#33507a" stroke="${INKT}" stroke-width="3"/>`;
  const c = t % 14; s += kade(0) + kade(458) + romp(218, 330) + romp(676, 330);
  const n = Math.floor(c * 1.3); for (let i = 0; i < Math.min(18, n); i++) s += `<ellipse cx="${244 + i % 9 * 19}" cy="${322 - Math.floor(i / 9) * 13}" rx="10" ry="7" fill="#d9b98a" stroke="${INKT}" stroke-width="1.5"/>`;
  for (let i = 0; i < 6; i++) { const u = (c * .22 + i / 6) % 1, x = 20 + u * 250, y = u > .7 ? 330 - 6 : 330; s += `<g transform="translate(${f(x)} ${f(y)})"><path d="M-4 -26L${f(-4 + Math.sin(t * 8 + i) * 8)} 0M4 -26L${f(4 - Math.sin(t * 8 + i) * 8)} 0" stroke="${INKT}" stroke-width="5"/><path d="M-9 -26V-50H9V-26Z" fill="#7d93b8" stroke="${INKT}" stroke-width="2"/><circle cy="-58" r="8" fill="#e0ac85" stroke="${INKT}" stroke-width="2"/><ellipse cx="2" cy="-72" rx="15" ry="9" fill="#d9b98a" stroke="${INKT}" stroke-width="2"/></g>`; }
  s += '<path d="M190 334L236 322" stroke="#8a5a2b" stroke-width="8"/>';
  const stap = 1.75, k = Math.floor(c / stap), w = (c % stap) / stap, plek = i => [694 + i % 4 * 44, 306 - Math.floor(i / 4) * 24]; for (let i = 0; i < Math.min(8, k); i++) s += kist(...plek(i), 42, 23, KLEUR[i % 5]);
  s += `<path d="M560 330V110M620 330V110M530 110H890" stroke="#c4473a" stroke-width="13"/><path d="M590 110L590 70L880 106" stroke="#c4473a" stroke-width="5" fill="none"/>`; if (k < 8) { const [px, py] = plek(k), x = w < .25 ? 500 : 500 + (px - 500) * klem((w - .25) / .45), y = w < .25 ? 306 - w * 4 * 150 : w < .7 ? 156 : 156 + (py - 156) * klem((w - .7) / .3); s += `<path d="M${f(x + 21)} 116V${f(y)}" stroke="${INKT}" stroke-width="3"/>` + kist(x, y, 42, 23, KLEUR[k % 5]); }
  s += tekst(225, 44, 'vóór 1956', { ...M, m: 28 }) + tekst(675, 44, 'container', { ...M, m: 28 }) + tekst(110, 400, 'zak voor zak', { ...M, m: 22 }) + tekst(568, 400, 'kist voor kist', { ...M, m: 22 });
  return s;
}
/* vracht per stuk: een container met een stapel euro's per product */
export function vrachtbeeld(w, v, t) {
  const p = klem(v.deel), H = 210, y = 330; let s = `<rect width="900" height="430" fill="#eef4f8"/><path d="M0 366H520V430H0Z" fill="#5aa9cf"/>` + schip(250 + Math.sin(t * .5) * 24, 330 + Math.sin(t * 1.6) * 4, 3.4);
  s += `<rect x="640" y="${y - H}" width="130" height="${H}" fill="#cfe0b4" stroke="${INKT}" stroke-width="4"/><rect x="640" y="${f(y - H * p)}" width="130" height="${f(H * p)}" fill="#c4473a" stroke="${INKT}" stroke-width="3"/>` + tekst(705, 96, 'prijs per stuk', { ...M, m: 25 }) + tekst(705, 372, 'rood = vervoer', { ...M, m: 25 });
  return s;
}
/* 3. routes van Shenzhen naar Rotterdam */
const NOORD = [[-19, 20], [-11, 38], [-8, 46], [1, 51], [4, 52]];
export const LIJN = { suez: lijn([[114, 22], [110, 11], [104, 1], [98, 6], [80, 4], [58, 13], [46, 12], [38, 20], [33, 29], [31, 33], [24, 34], [11, 38], [-5.5, 36], [-10, 39], [-8, 46], [1, 51], [4, 52]]), kaap: lijn([[114, 22], [110, 11], [104, 1], [98, 6], [80, 1], [50, -28], [28, -36], [16, -34], [4, -10], [-18, 8], ...NOORD]), trein: lijn([[114, 22], [113, 34], [87, 44], [66, 49], [50, 54], [37, 56], [24, 52], [4, 52]]), vlieg: lijn([[114, 22], [90, 45], [60, 57], [30, 58], [4, 52]]) };
export function routekaart(kies, dicht, t) {
  let s = ''; for (const [k, l] of Object.entries(LIJN)) s += pad(l, k === kies ? '#b3261e' : '#fff', k === kies ? 6 : 3.5, k === kies ? '' : 'stroke-dasharray="8 8" opacity=".8"');
  const l = LIJN[kies], stop = kies === 'suez' && dicht, dag = ROUTE[kies].dagen, L = lengte(l), d = (t * 3.2) % (dag + 4), eind = stop ? .56 : 1, q = Math.min(eind, d / dag), [x, y] = opLijn(l, q * L);
  if (dicht) s += `<g transform="translate(${f(X(33))} ${f(Y(29))})"><circle r="17" fill="#b3261e" stroke="#fff" stroke-width="4"/><path d="M-10 0H10" stroke="#fff" stroke-width="6"/></g>`;
  s += stip(...LIJN.suez[0], 9, '#ffd23f') + stip(X(4), Y(52), 9, '#ffd23f') + (kies === 'vlieg' ? vlieg(x, y, -.7, false) : kies === 'trein' ? `<g transform="translate(${f(x)} ${f(y)})">${kist(-34, -10, 20, 14, KLEUR[1])}${kist(-12, -10, 20, 14, KLEUR[2])}${kist(10, -14, 18, 18, KLEUR[0])}</g>` : schip(x, y, .55));
  s += tekst(X(114) + 14, Y(22) + 24, 'Shenzhen', { m: 21 }) + tekst(X(4) - 14, Y(52) - 14, 'Rotterdam', { a: 'end', m: 21 }) + `<rect x="24" y="300" width="190" height="62" rx="10" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + tekst(119, 342, stop && q >= eind ? 'wachten…' : `dag ${Math.min(dag, Math.floor(d))}`, { ...M, m: 30 });
  return wereld(s);
}
/* 4. drie landen met kosten; de fabriek staat waar het goedkoop is */
export function fabrieken(r, beste, uit, t) {
  const Xs = { centrum: 170, semi: 450, peri: 730 }, mx = Math.max(12, ...Object.values(r).map(v => v.totaal)), K = [['loon', '#e0a33a'], ['machine', '#7d93b8'], ['vervoer', '#5aa9cf'], ['extra', '#8a94a0'], ['heffing', '#b3261e']]; let s = `<rect width="900" height="450" fill="#eef4e6"/><path d="M0 330H900V450H0Z" fill="#cfe0b4"/>`;
  for (const [k, v] of Object.entries(r)) { let y = 330; for (const [d, kl] of K) { const h = v[d] / mx * 220; if (h > .3) { y -= h; s += `<rect x="${Xs[k] - 88}" y="${f(y)}" width="58" height="${f(h)}" fill="${kl}" stroke="${INKT}" stroke-width="2"/>`; } }
    s += tekst(Xs[k] - 59, y - 10, '€ ' + Math.round(v.totaal), { ...M, m: 25 }) + tekst(Xs[k], 366, PLEK[k].naam, { ...M, m: 26 }) + tekst(Xs[k], 396, PLEK[k].soort, { ...M, m: 20 }); if (k !== beste) s += `<path d="M${Xs[k] - 14} 330V276H${Xs[k] + 84}V330" fill="none" stroke="#8a94a0" stroke-width="3" stroke-dasharray="8 7"/>`; }
  const u = klem(uit.u), x = Xs[uit.van] + (Xs[beste] - Xs[uit.van]) * u, y = 330 - Math.sin(Math.PI * u) * 90; s += `<g transform="translate(${f(x)} ${f(y)})"><path d="M-16 0V-56L10 -76V-56L36 -76V-56L62 -76V0Z" fill="#c98f6b" stroke="${INKT}" stroke-width="3"/><rect x="66" y="-96" width="18" height="96" fill="#8a5a3c" stroke="${INKT}" stroke-width="3"/><path d="M0 -14h14v-18h-14ZM26 -14h14v-18h-14Z" fill="#fff6d8" stroke="${INKT}" stroke-width="2"/>${[0, 1, 2].map(i => { const w = (t * .5 + i / 3) % 1; return `<circle cx="${f(75 + w * 26)}" cy="${f(-104 - w * 46)}" r="${f(6 + w * 9)}" fill="#8d8a88" opacity="${f(.8 - w * .8)}"/>`; }).join('')}</g>`;
  if (beste !== 'centrum') for (let i = 0; i < 4; i++) { const w = (t * .16 + i / 4) % 1; s += kist(Xs[beste] - 20 - w * (Xs[beste] - 150), 420, 30, 16, KLEUR[i]); }
  return s + tekst(450, 34, 'kosten per product', { ...M, m: 24 });
}
/* 5. zakken koffie tegenover een tractor */
export function ruil(n, branden, t) {
  let s = `<rect width="900" height="430" fill="#eef4e6"/><path d="M0 350H900V430H0Z" fill="#c9a873"/>`; const toon = Math.min(n, 240), kol = 20, b = 21; for (let i = 0; i < toon; i++) { const r = Math.floor(i / kol); s += `<ellipse cx="${f(46 + i % kol * b + (r % 2) * 6)}" cy="${f(340 - r * 17)}" rx="12" ry="9" fill="${branden ? '#6b3f22' : '#d9b98a'}" stroke="${INKT}" stroke-width="1.4"/>`; }
  s += `<g transform="translate(720 350)"><path d="M-60 -40V-86H-4L10 -56H76V-30H-60Z" fill="#c4473a" stroke="${INKT}" stroke-width="4"/><path d="M-52 -86V-132H-2V-86" fill="#dcebf5" stroke="${INKT}" stroke-width="4"/><path d="M52 -56V-92" stroke="${INKT}" stroke-width="7"/>${[[-34, 38], [60, 24]].map(([x, r]) => `<g transform="translate(${x} ${-r + 8})"><circle r="${r}" fill="#2b2f36"/><circle r="${r * .5}" fill="#f2c230"/><path transform="rotate(${f(t * 30)})" d="M0 ${-r * .5}V${r * .5}" stroke="${INKT}" stroke-width="4"/></g>`).join('')}</g>` + tekst(530, 290, '=', { ...M, m: 60 });
  return s + tekst(250, 398, `${n} zakken ${branden ? 'gebrande ' : ''}koffie`, { ...M, m: 28 }) + tekst(720, 398, '1 tractor', { ...M, m: 28 });
}
/* 6. machtscentra op de kaart */
export function macht(i, t) {
  const m = TIJD[i]; let s = m.lijn.map(l => { const p = lijn(l); return pad(p, '#1c5f82', 3, 'opacity=".55"') + stroom(p, Math.max(3, lengte(p) / 48), t, { v: 34 + i * 12, r: 4.5, kleur: '#ffd23f' }); }).join('');
  s += m.centra.map(([a, b, r], k) => `<circle cx="${f(X(a))}" cy="${f(Y(b))}" r="${f(r + Math.sin(t * 2 + k) * 2)}" fill="#b3261e" opacity=".5" stroke="#7a1712" stroke-width="3"/>`).join('');
  return wereld(s + `<rect x="24" y="306" width="160" height="58" rx="10" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + tekst(104, 346, m.jaar, { ...M, m: 32 }));
}
/* uitleg: stromen tussen drie kerngebieden */
export function kernen(t) {
  const K = [[-90, 39], [8, 49], [118, 32]], K0 = i => K[i], paar = [[K0(0), K0(1)], [K0(1), K0(2)], [[-179, 48], K0(0)], [K0(2), [179, 48]]]; let s = `<path d="M0 0"/>`; const bocht = (a, b) => { const p = [X(a[0]), Y(a[1])], q = [X(b[0]), Y(b[1])], r = []; for (let i = 0; i <= 14; i++) { const u = i / 14; r.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u - Math.sin(Math.PI * u) * (Math.abs(q[0] - p[0]) > 400 ? 92 : 50)]); } return r; };
  for (const [a, b] of paar) { const l = bocht(a, b); s += pad(l, '#1c5f82', 9, 'opacity=".45"') + stroom(l, lengte(l) / 26, t, { v: 70, r: 6, kleur: '#ffd23f', breed: 8 }) + stroom([...l].reverse(), lengte(l) / 34, t, { v: 60, r: 5, kleur: '#c4473a', breed: 8 }); }
  for (const [a, b] of [[[20, 0], K[1]], [[-60, -12], K[0]], [[135, -25], K[2]]]) { const l = bocht(a, b); s += pad(l, '#1c5f82', 2, 'opacity=".5"') + stroom(l, 3, t, { v: 26, r: 4, kleur: '#8a5a2b' }); }
  s += K.map(([a, b]) => `<circle cx="${f(X(a))}" cy="${f(Y(b))}" r="26" fill="#b3261e" opacity=".8" stroke="#fff" stroke-width="4"/>`).join('') + tekst(150, 176, 'Noord-Amerika', { ...M, m: 21 }) + tekst(452, 70, 'Europa', { ...M, m: 21 }) + tekst(790, 176, 'Oost-Azië', { ...M, m: 21 });
  return wereld(s);
}
/* uitleg: een productieketen over de wereld */
const KETEN = [[25, -5, 'erts'], [112, 34, 'metaal'], [122, 24, 'chip'], [106, 11, 'telefoon'], [4, 52, 'winkel']];
export function keten(t) {
  const c = (t * .55) % 6, i = Math.min(3, Math.floor(c)), w = klem((c - i) * 1.4); let s = ''; for (let k = 0; k < 4; k++) s += pad(lijn([KETEN[k], KETEN[k + 1]]), k < i || (k === i && w >= 1) ? '#b3261e' : '#fff', 5, 'stroke-dasharray="10 8"');
  const a = KETEN[i], b = KETEN[i + 1], x = X(a[0]) + (X(b[0]) - X(a[0])) * w, y = Y(a[1]) + (Y(b[1]) - Y(a[1])) * w - Math.sin(Math.PI * w) * 26; s += KETEN.map(([p, q], k) => stip(X(p), Y(q), 10, k <= i || (k === i + 1 && w >= 1) ? '#ffd23f' : '#fff')).join('') + kist(x - 17, y - 9, 34, 18, KLEUR[i]);
  s += `<rect x="24" y="300" width="260" height="62" rx="10" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + tekst(154, 341, `${i + 1}. ${['erts uit een mijn', 'metaal', 'chip', 'telefoon'][i]}`, { ...M, m: 25 }); return wereld(s);
}
