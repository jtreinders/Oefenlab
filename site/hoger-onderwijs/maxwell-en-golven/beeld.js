/* Maxwell en elektromagnetische golven – het beeld. Geen DOM. Getallen komen uit kern.js. Oranje is het elektrische veld, blauw het magnetische. */
import {laadB, malus, druk, ZON} from './kern.js';
import {min as k, INKT, VAK, BLAUW, GRIJS, GROEN, LICHT, LUCHT, ZACHT, TAU, f, klem, lijn, stip, pijl, maat, reeks, tk, pk, kop, lading, rond, blok, vak, contour} from '../elektromagnetisme.js';
const {sin, cos, PI, abs, sign, max, min, hypot, sqrt} = Math, paars = '#7a3fa0', rad = g => g * PI / 180, LB = '#8fb0f2';
const ellips = (x, y, a, b, c, d = 3, e = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="none" stroke="${c}" stroke-width="${d}" ${e}/>`;
/** Halve ellips achter (boven) gestippeld, voor (onder) vol, met pijlpunten. om = 1: voorkant naar rechts. */
const kring = (x, y, a, b, c, om = 1, m = 9) => `<path d="M${f(x - a)} ${f(y)}A${f(a)} ${f(b)} 0 0 1 ${f(x + a)} ${f(y)}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 4"/><path d="M${f(x - a)} ${f(y)}A${f(a)} ${f(b)} 0 0 0 ${f(x + a)} ${f(y)}" fill="none" stroke="${c}" stroke-width="3.2"/>` + kop(x, y + b, om, 0, c, m);

/** Vier kleine tafereeltjes rond (x, y), in de tijd t. */
const MINI = {
  ge: (x, y) => reeks(8, i => { const h = TAU * i / 8; return pijl(x + 17 * cos(h), y + 17 * sin(h), 34 * cos(h), 34 * sin(h), VAK, 3); }).join('') + lading(x, y, 1, 13),
  gb: (x, y) => [1, -1].map(s => ellips(x, y + s * 31, 54, 22, LB, 2.4) + kop(x, y + s * 53, -1, 0, BLAUW, 7)).join('') + `<rect x="${x - 34}" y="${y - 10}" width="34" height="20" fill="${BLAUW}" stroke="${INKT}"/><rect x="${x}" y="${y - 10}" width="34" height="20" fill="${VAK}" stroke="${INKT}"/>` + `<text x="${x - 17}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">Z</text><text x="${x + 17}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">N</text>`,
  fa: (x, y, t) => { const u = (t % 3) / 3; return [-16, 0, 16].map(d => pijl(x + d, y + 40, 0, -26 - 50 * u, BLAUW, 2 + 2 * u)).join('') + kring(x, y + 12, 54, 15, VAK, -1); },
  am: (x, y, t) => { const u = (t % 3) / 3; return blok(x - 40, y - 44, 80, 6, LUCHT, INKT, 1.5) + blok(x - 40, y + 40, 80, 6, LICHT, INKT, 1.5) + [-22, 0, 22].map(d => pijl(x + d, y + 36, 0, -24 - 46 * u, VAK, 2 + 2 * u)).join('') + kring(x, y + 4, 58, 15, BLAUW, 1); }
};
const NAAM = {ge: 'Gauss voor E', gb: 'Gauss voor B', fa: 'Faraday', am: 'Ampère-Maxwell'}, ZIN = {ge: 'lading geeft veldlijnen', gb: 'geen losse polen', fa: 'B verandert: E in een kring', am: 'E verandert: B in een kring'};

const S = {
  /* Ronde condensator die laadt; kring met straal r om de as; B(r) ernaast. */
  cond(B) {
    const a = !B.dicht, s = 92 / max(B.R, B.r, B.R * 1.6), cy = 165, xa = 98, xb = 158, h = B.R * s, r = B.r * s, xm = (xa + xb) / 2, G = vak({x0: 290, y0: 276, b: 168, h: 200, xm: B.R * 3, ym: 1.12, yn: 'B'}), top = laadB(1, B.R, B.R), fn = x => laadB(1, B.R, x) / top;
    const vast = lijn([[14, cy], [xa, cy]], INKT, 4) + lijn([[xb, cy], [244, cy]], INKT, 4) + pijl(24, cy - 16, 44, 0, GROEN, 4) + tk(46, cy - 26, 'I', 'middle', 17, GROEN) + blok(xa - 8, cy - h, 8, 2 * h, LICHT, INKT, 1.6) + blok(xb, cy - h, 8, 2 * h, LUCHT, INKT, 1.6) + G.assen + G.merk(B.R, 'R') + tk(464, 314, 'r', 'end', 15, ZACHT) + (a ? G.lijn(fn, BLAUW) + G.stip(B.r, fn(B.r), BLAUW) : tk(376, 130, 'Hoe sterk is B hier?', 'middle', 14, ZACHT));
    const los = t => { const u = (t % 5) / 5; return reeks(7, i => { const y = cy + (i - 3) * h * .29; return pijl(xa + 3, y, xb - xa - 6, 0, VAK, 1 + 3.4 * u); }).join('') + reeks(Math.round(2 + 8 * u), i => { const y = cy + (i % 2 ? 1 : -1) * (Math.floor(i / 2) + .5) * h * .19; return lading(xa - 15, y, 1, 4.5) + lading(xb + 15, y, -1, 4.5); }).join('') + ellips(xm, cy, 11, r, paars, 3, 'stroke-dasharray="6 4"') + (a ? pk(xm, cy - r, 1, 9, BLAUW) + pk(xm, cy + r, -1, 9, BLAUW) : rond(xm, cy - r, 5, paars, 2, '#fff')) + tk(xm, cy + max(h, r) + 30, `r = ${k(B.r)} cm`, 'middle', 15, paars); };
    return {vast, ...(a ? {los, eind: 2.5} : {boven: los(2)}), label: `Een condensator met ronde platen wordt geladen. Het elektrische veld tussen de platen groeit.${a ? ' Rond de as ontstaat een magnetisch veld, net als rond een draad.' : ''}`, legenda: [[VAK, 'elektrisch veld'], [paars, 'kring met straal r'], ...(a ? [[BLAUW, 'magnetisch veld']] : []), [GROEN, 'stroom']]};
  },
  vier(B) {
    const P = {ge: [122, 86], gb: [362, 86], fa: [122, 240], am: [362, 240]}, ids = Object.keys(P), uit = id => B.kies && B.kies !== id;
    return {vast: ids.map(id => { const [x, y] = P[id]; return blok(x - 114, y - 78, 228, 146, uit(id) ? '#f4f6f9' : '#fff', !B.dicht && B.kies === id ? VAK : '#d5dbe4', !B.dicht && B.kies === id ? 4 : 1.5, 'rx="8"'); }).join(''), los: t => ids.map(id => { const [x, y] = P[id]; return `<g opacity="${uit(id) ? .22 : 1}"><g transform="translate(${f(x - 44)} ${f(y + 8)}) scale(.82)">${MINI[id](0, 0, t)}</g></g>` + (uit(id) ? '' : tk(x - 104, y - 58, NAAM[id], 'start', 14) + reeksTekst(x + 20, y - 4, ZIN[id])); }).join(''), eind: 2, label: `Vier tafereeltjes, één voor elke wet van Maxwell.${B.kies ? ` Uitgelicht: ${NAAM[B.kies]}.` : ''}`, legenda: [[VAK, 'elektrisch veld'], [BLAUW, 'magnetisch veld']]};
  },
  /* Lopende golf: E omhoog, B schuin naar voren. */
  golf(B) {
    const x0 = 26, x1 = 440, y = 168, la = B.la ?? 190, A = B.A ?? 92, v = 44, n = 30, a = !B.dicht, g = rad(B.pol ?? 0), dwars = [-.46, .36], ev = cos(g), eb = sin(g), Ex = [dwars[0] * eb, -ev + dwars[1] * eb], Bx = [dwars[0] * ev, dwars[1] * ev + eb];
    const vast = lijn([[x0 - 10, y], [x1 + 24, y]], GRIJS, 2) + kop(x1 + 28, y, 1, 0, GRIJS, 10) + (a ? tk(x1 + 28, y + 24, 'c', 'middle', 18, ZACHT) : '');
    const los = t => { const fa = x => sin(TAU * ((x - x0) - v * t) / la), pt = ([p, q], x) => [x + p * A * fa(x), y + q * A * fa(x)], xs = reeks(104, i => x0 + i * 4), deel = (R, c) => reeks(n, i => { const x = x0 + i * 14, [p, q] = pt(R, x); return hypot(p - x, q - y) < 5 ? '' : pijl(x, y, p - x, q - y, c, 2.2); }).join('') + lijn(xs.map(x => pt(R, x)), c, 3);
      const q = (v * t + la * .25) % la, xt = x0 + q + (q < 60 ? la : 0);
      return (a ? deel(Bx, BLAUW) : '') + deel(Ex, VAK) + (a && !B.pol ? tk(xt, y - A - 10, 'E', 'middle', 19, VAK) + tk(xt - .46 * A - 14, y + .36 * A + 18, 'B', 'middle', 19, BLAUW) : ''); };
    return {vast: vast + (a && B.maat ? maat(x0, 306, x0 + la, 306) + tk(x0 + la / 2, 298, 'λ', 'middle', 18) : ''), los, eind: 1, label: `Een elektromagnetische golf gaat naar rechts. Het elektrische veld trilt omhoog en omlaag.${a ? ' Het magnetische veld trilt loodrecht daarop, in de maat met het elektrische veld.' : ''}`, legenda: [[VAK, 'elektrisch veld E'], ...(a ? [[BLAUW, 'magnetisch veld B']] : [])]};
  },
  /* Veldlijnen van een trillende dipool. */
  zender() {
    const c = [240, 165], K = TAU / 92;
    return {vast: '', los: t => { const w = TAU * t / 4, psi = (x, y) => { const X = x - c[0], Y = y - c[1], r = max(14, hypot(X, Y)), s2 = X * X / (r * r), q = K * r; return s2 * (cos(q - w) + sin(q - w) / q); }; return contour(psi, [-.75, -.45, -.15, .15, .45, .75], n => [n > 0 ? VAK : LICHT, 2], 6) + lijn([[c[0], c[1] - 30], [c[0], c[1] - 4]], INKT, 6) + lijn([[c[0], c[1] + 4], [c[0], c[1] + 30]], INKT, 6) + lading(c[0], c[1] - 17 * cos(w), 1, 7) + lading(c[0], c[1] + 17 * cos(w), -1, 7); }, eind: 2, label: 'Een antenne van opzij. De lading trilt op en neer. De elektrische veldlijnen laten los en gaan als gesloten lussen naar buiten. Recht boven en onder de antenne is er geen golf.', legenda: [[VAK, 'veldlijnen, ene richting'], [LICHT, 'veldlijnen, andere richting']]};
  },
  /* Bron die naar alle kanten straalt, met meetvlak. */
  bol(B) {
    const c = [110, 165], a = !B.dicht;
    return {vast: blok(338, 128, 10, 74, '#dfe5ee', INKT, 2) + tk(343, 226, '1 m²', 'middle', 15) + maat(c[0], 292, 343, 292) + tk(226, 284, 'r', 'middle', 17) + tk(400, 170, a ? 'I' : 'E = ?', 'middle', 18, a ? GROEN : ZACHT), los: t => reeks(7, i => { const r = 20 + ((t * 40 + i * 46) % 322); return rond(c[0], c[1], r, VAK, max(.8, 5 - r / 60), 'none', `opacity="${f(max(.15, 1 - r / 380))}"`); }).join('') + rond(...c, 13, INKT, 2, '#ffe28a') + blok(338, 128, 10, 74, '#dfe5ee', INKT, 2), eind: 1, label: 'Een bron straalt naar alle kanten. Het vermogen verdeelt zich over steeds grotere bollen.', legenda: [[VAK, 'golffronten']]};
  },
  /* Zeil met licht dat wordt opgenomen of teruggekaatst. */
  zeil(B) {
    const a = !B.dicht, w = B.w, x = 300, F = klem(34 * (1 + w) * (B.q ?? 1) ** .5, 14, 150);
    return {vast: reeks(7, i => lijn([[20, 54 + i * 37], [x, 54 + i * 37]], '#f6dca8', 1.5)).join('') + lijn([[x + 4, 34], [x + 4, 296]], w ? '#aab4c2' : INKT, 8) + lijn([[x + 8, 40], [x + 70, 165], [x + 8, 290]], GRIJS, 2) + blok(x + 62, 150, 30, 30, '#dfe5ee', INKT, 2), los: t => reeks(21, i => { const y = 54 + (i % 7) * 37, u = ((t * 60 + i * 97) % 560), heen = u < 280; if (!heen && !w) return ''; const X = heen ? 20 + u : 300 - (u - 280), d = heen ? 1 : -1, yy = y + (heen ? 0 : 10); return pijl(X - d * 14, yy, d * 28, 0, heen ? '#c98500' : '#e0b050', 3); }).join('') + (a ? pijl(x + 98, 165, F, 0, VAK, 7) + tk(min(462, x + 104 + F / 2), 144, 'F', 'middle', 19, VAK) : ''), eind: 1, label: `Zonlicht valt op een zeil. Het licht wordt ${w ? 'teruggekaatst' : 'opgenomen'}.${a ? ' Het licht duwt het zeil vooruit.' : ''}`, legenda: [['#c98500', 'licht van de zon'], ...(w ? [['#e0b050', 'teruggekaatst licht']] : []), ...(a ? [[VAK, 'kracht op het zeil']] : [])]};
  },
  /* Golf van vacuüm een stof in. */
  medium(B) {
    const xg = 220, la = 92, n = B.n, tr = 2 / (1 + n), A = 62, y = 150, a = !B.dicht, w = TAU / 2.6;
    return {vast: blok(xg, 40, 244, 220, '#e6effb', 'none', 0) + lijn([[xg, 40], [xg, 260]], INKT, 2.5) + tk(112, 34, 'vacuüm', 'middle', 15) + tk(342, 34, `stof met n = ${k(n)}`, 'middle', 15) + lijn([[16, y], [464, y]], GRIJS, 1.5) + maat(40, 282, 40 + la, 282) + tk(40 + la / 2, 304, 'λ', 'middle', 16) + (a ? maat(xg + 30, 282, xg + 30 + la / n, 282) + tk(xg + 30 + la / n / 2, 304, 'λ/n', 'middle', 16) : ''), los: t => { const E = x => x < xg ? A * sin(TAU * (x - xg) / la - w * t) : A * tr * sin(TAU * (x - xg) * (a ? n : 1) / la - w * t) * (a ? 1 : 0), p = reeks(a ? 225 : 103, i => 16 + i * 2); return lijn(p.filter(x => x <= xg).map(x => [x, y - E(x)]), VAK, 3.2) + (a ? lijn(p.filter(x => x >= xg).map(x => [x, y - E(x)]), VAK, 3.2) : '') + reeks(9, j => { const u = t * w / TAU + j - 5, x = u < 0 ? xg + u * la : xg + u * la / n; return x > 20 && x < 460 && (a || x < xg) ? lijn([[x, 62], [x, 238]], GRIJS, 1.4, stip) : ''; }).join(''); }, eind: 1, label: `Een golf gaat van vacuüm een stof in met brekingsindex ${k(n)}.${a ? ' In de stof liggen de golffronten dichter op elkaar. De frequentie blijft gelijk.' : ''}`, legenda: [[VAK, 'elektrisch veld'], [GRIJS, 'golffronten']]};
  },
  /* Gepolariseerd licht door een filter onder hoek g. */
  malus(B) {
    const g = B.g, cx = 118, cy = 165, R = 86, h = rad(g), c = cos(h), G = vak({x0: 268, y0: 272, b: 190, h: 190, xm: 180, ym: 1.08, yn: 'I/I₀'});
    return {vast: rond(cx, cy, R + 10, INKT, 2, '#eef2f7') + reeks(7, i => { const q = (i - 3) * 24, l = sqrt(max(0, (R + 8) ** 2 - q * q)); return lijn([[cx + q * cos(h) - l * sin(h), cy + q * sin(h) + l * cos(h)], [cx + q * cos(h) + l * sin(h), cy + q * sin(h) - l * cos(h)]], '#b9c3d2', 2); }).join('') + G.assen + G.lijn(x => malus(x), GROEN) + G.stip(g, malus(g), GROEN) + [90, 180].map(x => tk(G.X(x), 290, `${x}°`, 'middle', 14, ZACHT)).join('') + tk(460, 312, 'hoek θ', 'end', 14, ZACHT), los: t => { const s = sin(TAU * t / 2.4), y = R * s, d = c * y; return lijn([[cx, cy - R], [cx, cy + R]], LICHT, 1.5, stip) + pijl(cx, cy, 0, -y, LICHT, 5) + pijl(cx, cy, d * sin(h), -d * cos(h), VAK, 6) + lijn([[cx, cy - y], [cx + d * sin(h), cy - d * cos(h)]], GRIJS, 1.4, stip); }, eind: .6, label: `Gepolariseerd licht valt op een filter dat ${g} graden gedraaid is. Er komt ${k(malus(g) * 100)} procent door.`, legenda: [[LICHT, 'veld voor het filter'], [VAK, 'veld na het filter'], [GROEN, 'doorgelaten intensiteit']]};
  }
};
function reeksTekst(x, y, zin) { const w = zin.split(' '), r = ['']; for (const q of w) (r.at(-1) + ' ' + q).trim().length > 12 ? r.push(q) : r.push((r.pop() + ' ' + q).trim()); return r.filter(Boolean).map((q, i) => tk(x, y - 14 + i * 17, q, 'start', 13, ZACHT)).join(''); }
export const teken = B => S[B.scene](B);
