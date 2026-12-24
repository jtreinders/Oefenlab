// Bewegende tekeningen bij Hoogwater: een helling met rivier, en de rivier van boven met stad en dorp. Alles volgt model.js.
import { INKT, WATER, DIEP, lijnpad, opLijn, lengte, stip, toeval, tekst, huisje, boom, wolk } from '../beweging.js';
import { LAND, RUIMTE, DUUR, BASIS } from './model.js';
const nl = x => Math.round(x).toLocaleString('nl-NL');
export const uurNu = (t, t0) => Math.min(DUUR, ((t - t0) * 6) % (DUUR + 14)); // 72 uur in 12 seconden, daarna even wachten
const op = (reeks, uur) => { const i = Math.min(reeks.length - 1, uur * 4), a = Math.floor(i), b = Math.min(reeks.length - 1, a + 1); return reeks[a] + (reeks[b] - reeks[a]) * (i - a); };

/* ---------- de helling: wat stroomt er meteen weg, wat zakt er in? ---------- */
const HELLING = [[0, 130], [200, 172], [420, 222], [610, 268]], hoogOp = x => { for (let i = 1; i < HELLING.length; i++) if (x <= HELLING[i][0]) { const [a, b] = HELLING[i - 1], [c, d] = HELLING[i]; return b + (d - b) * (x - a) / (c - a); } return 268; };
export function helling(land, mm, nat, r, uur, t) {
  const deel = Math.min(.95, LAND[land].snel + (nat ? .2 : 0)), q = r && uur !== null ? op(r.stad, uur) : BASIS, regent = r && uur !== null && uur < 6, vol = q > RUIMTE.stad;
  const y = 372 - Math.min(q, RUIMTE.stad) / RUIMTE.stad * 96, plas = r && uur !== null ? op(r.plasStad, uur) / 1.2e6 : 0, over = Math.min(34, plas * 60);
  const stroomt = r && uur !== null ? Math.max(0, Math.min(1, (q - BASIS) / 90)) : 0;
  let s = `<rect width="900" height="430" fill="${regent ? '#bccad6' : '#dcebf5'}"/><path d="${lijnpad(HELLING)}L640 384H770L800 268H900V430H0Z" fill="#a5814f" stroke="${INKT}" stroke-width="2"/><path d="M0 250L610 356V430H0Z" fill="${nat ? '#5f86a0' : '#8c6b40'}" opacity=".75"/>`;
  s += `<path d="${lijnpad(HELLING)}" fill="none" stroke="${{ bos: '#4f8f3d', akker: '#a9a04a', stad: '#7b8188' }[land]}" stroke-width="${land === 'stad' ? 14 : 9}"/>`;
  if (land === 'bos') for (let i = 0; i < 12; i++) { const x = 24 + i * 49; s += boom(x, hoogOp(x) + 2, .95 + (i % 3) * .12); }
  if (land === 'akker') for (let i = 0; i < 30; i++) { const x = 14 + i * 20; s += `<path d="M${x} ${hoogOp(x)}v-15M${x - 5} ${hoogOp(x) - 10}l5 5l5 -5" stroke="#6b7a2c" stroke-width="3" fill="none"/>`; }
  if (land === 'stad') for (let i = 0; i < 8; i++) { const x = 45 + i * 72; s += huisje(x, hoogOp(x) - 5, 1, ['#d9a583', '#b9c2cc', '#c9a27a'][i % 3]); }
  s += `<path d="M${640 - (y < 384 ? (384 - y) * .26 : 0)} ${y}H${770 + (384 - y) * .26}L770 384H640Z" fill="${WATER}"/><path d="M596 268L612 262H622L634 290Z M776 290L790 262H806L824 268Z" fill="#6f8f4b" stroke="${INKT}" stroke-width="2"/>${over > 1 ? `${vol ? `<path d="M632 268L640 ${268 - over * .3}H806V268L780 278H636Z" fill="${WATER}"/>` : ''}<rect x="800" y="${268 - over}" width="100" height="${over}" fill="${WATER}"/>` : ''}${huisje(860, 268, 1.1)}${over > 1 ? `<rect x="806" y="${268 - over}" width="94" height="${over}" fill="${WATER}" opacity=".7"/>` : ''}`;
  if (regent) for (let i = 0; i < mm * .9; i++) { const x = toeval(i, 1) * 620, k = (t * 1.3 + toeval(i, 2)) % 1, y1 = 60 + k * (hoogOp(x) - 70); s += `<path d="M${x.toFixed(1)} ${y1.toFixed(1)}l-3 13" stroke="${DIEP}" stroke-width="3" stroke-linecap="round"/>`; }
  // tijdens de bui: van elke tien druppels gaat het deel uit het model over de grond, de rest zakt weg
  if (regent) for (let i = 0; i < 46; i++) if ((i * .618) % 1 >= deel) { const x = 10 + toeval(i, 3) * 580, k = (t * .45 + toeval(i, 4)) % 1; s += stip(x, hoogOp(x) + 6 + k * 95, 5, '#7a3f98'); }
  const baan = [...HELLING.map(p => [p[0], p[1] - 7]), [640, y + 6], [705, y + 10]], n = regent ? Math.round(46 * deel) : Math.round(40 * stroomt), L = lengte(baan);
  for (let i = 0; i < n; i++) { const [a, b] = opLijn(baan, ((toeval(i, 5) + t * .22) % 1) * L); s += stip(a, b, 5, '#1f6f8b'); }
  s += wolk(180, 50, 1.25, r && uur !== null && uur < 7 ? '#77838f' : '#d6dde3') + wolk(420, 44, 1.1, r && uur !== null && uur < 7 ? '#77838f' : '#d6dde3');
  return s + tekst(705, 416, `${nl(q)} m³ per seconde`, { a: 'middle', m: 22, k: vol ? '#b3261e' : INKT }) + tekst(886, 36, uur === null || !r ? 'Voor de bui' : `Na ${Math.floor(uur)} uur`, { a: 'end', m: 26 }) + (vol || over > 1 ? tekst(886, 212, 'Overstroming!', { a: 'end', m: 24, k: '#b3261e' }) : '');
}

/* ---------- van boven: maatregelen langs de rivier ---------- */
const LOOP = [[0, 84], [130, 104], [270, 168], [400, 196], [560, 200], [700, 214], [800, 236], [900, 252]];
export function kaart(m, r, uur, t) {
  const qs = op(r.stad, uur), qd = op(r.dorp, uur), bak = op(r.bak, uur) / 1.2e6, ps = op(r.plasStad, uur), pd = op(r.plasDorp, uur), br = q => 8 + Math.min(q, 110) * .3, regent = uur < 6;
  const boven = LOOP.slice(0, 4), midden = LOOP.slice(3, 5), onder = LOOP.slice(4), inlaat = [[270, 170], [270, 262]], geul = [[424, 200], [450, 150], [530, 146], [560, 200]];
  const lijn = (l, b, k = WATER) => `<path d="${lijnpad(l)}" fill="none" stroke="${INKT}" stroke-width="${b + 4}" stroke-linecap="round"/><path d="${lijnpad(l)}" fill="none" stroke="${k}" stroke-width="${b}" stroke-linecap="round"/>`;
  let s = `<rect width="900" height="420" fill="#b9cf95"/><path d="M0 0H330L240 120L0 60ZM0 110L190 160L230 420H0Z" fill="${m.vasthouden ? '#6fa45a' : '#d2c176'}"/>`;
  for (let i = 0; i < 26; i++) { const links = i % 2, x = 14 + toeval(i, 1) * (links ? 165 : 215), y = links ? 200 + toeval(i, 2) * 190 : 14 + toeval(i, 2) * 44; if (m.vasthouden) s += `<circle cx="${x}" cy="${y}" r="13" fill="#3f8a3c" stroke="${INKT}" stroke-width="1.5"/>`; else s += `<path d="M${x - 14} ${y}h28M${x - 14} ${y + 7}h28" stroke="#a8954a" stroke-width="3"/>`; }
  if (m.bergen) s += `<rect x="238" y="262" width="150" height="110" rx="10" fill="#d8caa0" stroke="#7a5a12" stroke-width="6"/><rect x="241" y="${265 + 104 * (1 - bak)}" width="144" height="${104 * bak}" rx="8" fill="${WATER}"/>${lijn(inlaat, bak > .01 ? 9 : 5, bak > .01 ? WATER : '#d8caa0')}`;
  const blauw = (x, y, v, breed) => v > 2000 ? `<ellipse cx="${x}" cy="${y}" rx="${Math.min(breed, 40 + Math.sqrt(v) * .07).toFixed(0)}" ry="${Math.min(78, 24 + Math.sqrt(v) * .045).toFixed(0)}" fill="${WATER}" opacity=".85" stroke="#fff" stroke-width="2"/>` : '';
  s += blauw(490, 202, ps, 120) + blauw(790, 236, pd, 90);
  if (m.ruimte) s += lijn(geul, 5 + br(qs) * .45);
  s += lijn(boven, br(qs)) + lijn(midden, br(Math.min(qs, r.past))) + lijn(onder, br(qd));
  const dijk = (y, h) => `<path d="M418 ${y}H566" stroke="${INKT}" stroke-width="${h + 4}" stroke-linecap="round"/><path d="M418 ${y}H566" stroke="#8a6a3a" stroke-width="${h}" stroke-linecap="round"/>`;
  s += dijk(228, m.dijk ? 13 : 5) + dijk(m.ruimte ? 122 : 168, m.dijk ? 13 : 5);
  for (const [x, y] of [[430, 292], [474, 296], [518, 292], [560, 298], [452, 336], [496, 338], [540, 336], [440, m.ruimte ? 108 : 150], [484, m.ruimte ? 106 : 150], [528, m.ruimte ? 108 : 150]]) s += huisje(x, y, .8, '#c9a27a');
  for (const [x, y] of [[752, 300], [794, 306], [836, 312], [780, 200], [822, 208]]) s += huisje(x, y, .8, '#e0b48e');
  const alles = [...LOOP], L = lengte(alles); for (let i = 0; i < 18 + qs * .3; i++) { const d = ((toeval(i, 6) + t * .1) % 1) * L, [x, y] = opLijn(alles, d); s += stip(x, y + (toeval(i, 7) - .5) * 6, 4, '#fff'); }
  if (regent) for (let i = 0; i < 40; i++) { const x = toeval(i, 8) * 330, k = (t * 1.4 + toeval(i, 9)) % 1; s += `<path d="M${x.toFixed(0)} ${(k * 400).toFixed(0)}l-4 14" stroke="${DIEP}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`; }
  const over = v => v > 2000;
  return s + tekst(886, 34, `Na ${Math.floor(uur)} uur`, { a: 'end', m: 26 }) + tekst(492, 384, `stad: ${nl(qs)}`, { a: 'middle', k: over(ps) ? '#b3261e' : INKT }) + tekst(800, 356, `dorp: ${nl(qd)}`, { a: 'middle', k: over(pd) ? '#b3261e' : INKT }) + (m.bergen ? tekst(313, 402, 'berging', { a: 'middle' }) : '') + tekst(14, 408, m.vasthouden ? 'bos en beken' : 'akkers', {}) + (over(ps) ? tekst(492, 70, 'stad onder water', { a: 'middle', k: '#b3261e' }) : '') + (over(pd) ? tekst(800, 160, 'dorp onder water', { a: 'middle', k: '#b3261e' }) : '');
}
