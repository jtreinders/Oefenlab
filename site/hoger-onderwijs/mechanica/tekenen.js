/* Bouwstenen voor de mechanicalabs in hoger-onderwijs/ (met gedeeld/stappenlab.js en gedeeld/tekenbouw.js). Geen DOM.
   Hier staat wat alle mechanicalabs delen: grond, grafieken, draaipijlen, gedraaide vormen en een oplosser voor bewegingsvergelijkingen. */
import * as B from '../../gedeeld/tekenbouw.js';
import {svgIndex} from '../../gedeeld/letterindex.js';
import {komma} from '../../gedeeld/vraagbouw.js';
export {INKT, VAK, BLAUW, GRIJS, GROEN, LICHT, LUCHT, ZACHT, TAU, f, klem, lijn, stip, bol, pijl, maat, stap} from '../../gedeeld/tekenbouw.js';
const {INKT, VAK, GRIJS, ZACHT, TAU, f, klem, lijn, stip, bol, stap} = B;
export const PAARS = '#6d28d9', WIT = '#fff', BEIGE = '#e5e8ee', ZAND = '#efe3cf', kort = komma;
/** Tekst; F_z wordt een F met een lage z. */
export const tx = (x, y, t, ...r) => B.tx(x, y, svgIndex(t), ...r);
/** Gevulde veelhoek. */
export const vlak = (p, vul = WIT, c = INKT, b = 2, e = '') => `<path d="M${p.map(q => q.map(f).join(' ')).join('L')}Z" fill="${vul}" stroke="${c}" stroke-width="${b}" stroke-linejoin="round" ${e}/>`;
/** Cirkel met een eigen vulling en rand. */
export const ring = (x, y, r, vul = 'none', c = INKT, b = 2, e = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${vul}" stroke="${c}" stroke-width="${b}" ${e}/>`;
/** Rechthoek b × h met het midden op (x, y), gedraaid over hoek h (graden, met de klok mee). */
export const doos = (x, y, b, h, vul = B.LICHT, hoek = 0, rond = 3) => `<rect x="${f(x - b / 2)}" y="${f(y - h / 2)}" width="${f(b)}" height="${f(h)}" rx="${rond}" fill="${vul}" stroke="${INKT}" stroke-width="2.2"${hoek ? ` transform="rotate(${f(hoek)} ${f(x)} ${f(y)})"` : ''}/>`;
/** Groep die gedraaid en verschoven is (hoek in graden, met de klok mee). */
export const groep = (x, y, hoek, h) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${(+hoek).toFixed(2)})">${h}</g>`;
/** Vaste ondergrond van (x0, y0) naar (x1, y1) met arcering aan de rechterkant van de looprichting. */
export function grond(x0, y0, x1, y1, d = 9) {
  const L = Math.hypot(x1 - x0, y1 - y0), u = (x1 - x0) / L, v = (y1 - y0) / L, n = Math.floor(L / 12);
  return lijn([[x0, y0], [x1, y1]], INKT, 3) + `<path d="${Array.from({length: n}, (_, i) => { const s = 8 + i * 12; return `M${f(x0 + u * s)} ${f(y0 + v * s)}L${f(x0 + u * (s - 7) - v * d)} ${f(y0 + v * (s - 7) + u * d)}`; }).join('')}" stroke="${GRIJS}" stroke-width="1.5" fill="none"/>`;
}
/** Pijl langs een cirkelboog van hoek a naar hoek b (radialen, tegen de klok in is positief). */
export function draai(x, y, r, a, b, c = VAK, d = 4) {
  if (Math.abs(b - a) * r < 6) return '';
  const n = Math.max(4, Math.ceil(Math.abs(b - a) * 12)), s = Math.sign(b - a), P = h => [x + r * Math.cos(h), y - r * Math.sin(h)], eind = b - s * Math.min(.9 * Math.abs(b - a), 9 / r);
  const [X, Y] = P(b), tx1 = -s * Math.sin(b), ty1 = -s * Math.cos(b), nx = Math.cos(b), ny = -Math.sin(b);
  return lijn(Array.from({length: n + 1}, (_, i) => P(a + (eind - a) * i / n)), c, d) + `<path d="M${f(X + 3 * tx1)} ${f(Y + 3 * ty1)}L${f(X - 10 * tx1 + 7 * nx)} ${f(Y - 10 * ty1 + 7 * ny)}L${f(X - 10 * tx1 - 7 * nx)} ${f(Y - 10 * ty1 - 7 * ny)}Z" fill="${c}"/>`;
}
/** Veer van punt p naar punt q. */
export function veer(p, q, b = 9, n = 10, d = 2.2) {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, u = (q[0] - p[0]) / L, v = (q[1] - p[1]) / L, e = Math.min(9, L * .12), uit = [p, [p[0] + u * e, p[1] + v * e]];
  for (let i = 0; i < n; i++) { const s = e + (L - 2 * e) * (i + .5) / n, k = i % 2 ? -b : b; uit.push([p[0] + u * s - v * k, p[1] + v * s + u * k]); }
  return lijn([...uit, [q[0] - u * e, q[1] - v * e], q], INKT, d);
}
/** Grafiek in het vak met linksonder (x, y), breed b en hoog h. lijnen: {fn of p, k, d, streep, van, tot}. Geeft {svg, X, Y}. */
export function grafiek({x, y, b, h, x0 = 0, x1, y0 = 0, y1, nx = '', ny = '', lijnen = [], tikx, tiky, nul = true, nn = 5}) {
  const X = s => x + b * (s - x0) / (x1 - x0), Y = s => y - h * (s - y0) / (y1 - y0), as = nul ? Y(klem(0, y0, y1)) : y, ax = X(klem(0, x0, x1)), sx = tikx === undefined ? stap(x1 - x0, nn) : tikx, sy = tiky === undefined ? stap(y1 - y0, 4) : tiky;
  const tik = (van, tot, s) => { const uit = []; for (let i = Math.ceil(van / s - 1e-9); i * s <= tot + 1e-9 * s; i++) if (i) uit.push(+(i * s).toPrecision(6)); return uit; }, nr = q => komma(q).replace('-', '−');
  let svg = lijn([[ax, y + (ax > x ? 0 : 0)], [ax, y - h - 8]], INKT, 2) + lijn([[x, as], [x + b + 8, as]], INKT, 2) + tx(ax + 8, y - h - 4, ny, 'start', 14) + (nx ? tx(x + b + 8, Math.min(as + 36, 326), nx, 'end', 14) : '');
  if (sx) svg += tik(x0, x1, sx).map(q => lijn([[X(q), as - 4], [X(q), as + 4]], INKT, 1.6) + tx(X(q), as + 19, nr(q), 'middle', 14, ZACHT)).join('');
  if (sy) svg += tik(y0, y1, sy).filter(q => Y(q) > y - h + 8 || ax > x).map(q => lijn([[ax - 4, Y(q)], [ax + 4, Y(q)]], INKT, 1.6) + tx(ax - 7, Y(q) + 5, nr(q), 'end', 14, ZACHT)).join('');
  for (const l of lijnen) svg += kromme(l, {X, Y, x0, x1, y0, y1});
  return {svg, X, Y, as, ax};
}
/** Eén lijn in een grafiek; stukken buiten het vak vallen weg. */
export function kromme({fn, p, k = VAK, d = 3, streep = false, van, tot, n = 140}, {X, Y, x0, x1, y0, y1}) {
  const a = van ?? x0, z = tot ?? x1, P = p || Array.from({length: n + 1}, (_, i) => { const s = a + (z - a) * i / n; return [s, fn(s)]; }), stuk = [[]], marge = .02 * (y1 - y0);
  for (const [s, w] of P) if (Number.isFinite(w) && w >= y0 - marge && w <= y1 + marge) stuk.at(-1).push([X(s), Y(w)]); else if (stuk.at(-1).length) stuk.push([]);
  return stuk.filter(q => q.length > 1).map(q => lijn(q, k, d, streep ? stip : '')).join('');
}
/** Horizontale verdeling van een balk, onder of boven een vlak. */
export const staafje = (x, y, b, h, c, naam = '') => `<rect x="${f(x - b / 2)}" y="${f(h < 0 ? y : y - h)}" width="${f(b)}" height="${f(Math.abs(h))}" fill="${c}"/>` + (naam ? tx(x, y + 18, naam, 'middle', 14, c) : '');
/** Tijd die na W seconden even stilstaat en dan opnieuw begint. */
export const lus = (t, W, rust = 1) => Math.min(t % (W + rust), W);
/** Runge-Kutta: lijst toestanden met tijdstap dt. stop(y) mag de berekening eerder beëindigen. */
export function rk4(fn, y0, dt, n, stop) {
  const uit = [y0], plus = (a, b, s) => a.map((q, i) => q + b[i] * s); let y = y0;
  for (let i = 0; i < n; i++) { const t = i * dt, a = fn(y, t), b = fn(plus(y, a, dt / 2), t + dt / 2), c = fn(plus(y, b, dt / 2), t + dt / 2), d = fn(plus(y, c, dt), t + dt); y = y.map((q, j) => q + dt * (a[j] + 2 * b[j] + 2 * c[j] + d[j]) / 6); uit.push(y); if (stop?.(y)) break; }
  return uit;
}
/** Toestand op tijdstip t uit een lijst van rk4. */
export const op = (L, t, dt) => { const i = klem(t / dt, 0, L.length - 1), a = Math.floor(i), b = Math.min(a + 1, L.length - 1), u = i - a; return L[a].map((q, j) => q + (L[b][j] - q) * u); };
/** Vrijlichaamsschema: pijlen met een naam. krachten: [dx, dy, kleur, naam, plek]; plek = 'start' of 'end' zet de naam rechts of links van de punt. */
export const krachten = (x, y, L) => L.map(([dx, dy, c, naam, plek = dx < -4 ? 'end' : 'start', ox = 0, oy = 0]) => B.pijl(x + ox, y + oy, dx, dy, c, 4.5) + (naam && Math.hypot(dx, dy) > 5 ? tx(x + ox + dx + (plek === 'end' ? -8 : plek === 'middle' ? 0 : 8), y + oy + dy + (dy > 20 ? 6 : 2), naam, plek, 16, c) : '')).join('');
export const graden = Math.PI / 180;
export {TAU as T2, bol as stipje};
