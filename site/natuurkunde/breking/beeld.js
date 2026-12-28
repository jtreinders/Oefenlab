/* Breking – het beeld. Geen DOM. Elke hoek komt uit kern.js. De streepjes in een straal lopen in een stof langzamer dan in lucht. */
import {komma as k, STOF, KLEUR, breek, grens, terug, prisma, breekpunt} from './kern.js';
import {INKT, VAK, BLAUW, GRIJS, GROEN, LUCHT, ZACHT, TAU, f, klem, tx, lijn, stip, bol, pijl, maat} from '../../gedeeld/tekenbouw.js';
const G = Math.PI / 180, reeks = (n, fn) => Array.from({length: n}, (_, i) => fn(i));
const TINT = {lucht: '#fff', water: '#d6eaf8', perspex: '#e6eef2', glas: '#dcefe9', diamant: '#e9e6f7'};
/** Lichtstraal met lopende streepjes; v is de snelheid ten opzichte van lucht. */
const straal = (p, t, v = 1, c = VAK, b = 5, o = 1) => lijn(p, c, b, `opacity="${f(o * 10) / 10}"`) + lijn(p, '#fff', Math.max(1.4, b * .36), `stroke-dasharray="9 17" stroke-dashoffset="${f(-(t * 60 * v) % 26)}" opacity="${o < .3 ? 0 : 1}"`);
/** Punt op afstand R vanaf (x, y) in een richting: hoek h vanaf de normaal, zij = −1 links of 1 rechts, op = −1 omhoog of 1 omlaag. */
const punt = (x, y, R, h, zij, op) => [x + zij * R * Math.sin(h * G), y + op * R * Math.cos(h * G)];
/** Boogje tussen twee hoeken met de normaal. */
const boog = (x, y, R, h1, h2, zij, op, c = INKT) => lijn(reeks(13, i => punt(x, y, R, h1 + (h2 - h1) * i / 12, zij, op)), c, 2.4);
/** Lengte van een straal tot de rand van het beeld. */
const totRand = (h, B = 226, H = 148) => Math.min(H / Math.max(.02, Math.cos(h * G)), B / Math.max(.02, Math.sin(h * G)));
const oog = (x, y) => `<path d="M${x - 15} ${y}Q${x} ${y - 13} ${x + 15} ${y}Q${x} ${y + 13} ${x - 15} ${y}Z" fill="#fff" stroke="${INKT}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5.5" fill="${INKT}"/>`;
const vis = (x, y, o = 1) => `<g opacity="${o}"><path d="M${f(x - 20)} ${f(y)}q16 -13 32 0q-16 13 -32 0z" fill="#f2c14e" stroke="${INKT}" stroke-width="2"/><path d="M${f(x + 11)} ${f(y)}l11 -8v16z" fill="#f2c14e" stroke="${INKT}" stroke-width="2"/><circle cx="${f(x - 11)}" cy="${f(y - 2)}" r="2" fill="${INKT}"/></g>`;
const ding = (wat, x, y, o) => wat === 'vis' ? vis(x, y, o) : wat === 'munt' ? `<ellipse cx="${f(x)}" cy="${f(y)}" rx="17" ry="6" fill="#e0a526" stroke="${INKT}" stroke-width="2" opacity="${o}"/>` : `<path d="M${f(x - 17)} ${f(y + 6)}q2 -14 14 -14q17 0 20 14z" fill="${GRIJS}" stroke="${INKT}" stroke-width="2" opacity="${o}"/>`;

const S = {
  vlak(B) {
    const n1 = B.n1 ?? STOF[B.van].n, n2 = STOF[B.naar].n, i = B.i, op = n1 > n2 ? -1 : 1, X = 240, Y = 165, r = breek(i, n1, n2), tot = Number.isNaN(r), g = grens(n1, n2), R = terug(i, n1, n2), weet = !B.geheim;
    const n1naam = B.naam1 || B.van, boven = op > 0 ? [B.van, n1naam, n1] : [B.naar, B.naar, n2], onder = op > 0 ? [B.naar, B.naar, n2] : [B.van, n1naam, n1], onb = q => B.onbekend && q[0] !== 'lucht';
    const a = punt(X, Y, totRand(i), i, -1, -op), b = tot ? null : punt(X, Y, totRand(r), r, 1, op), t2 = punt(X, Y, totRand(i), i, 1, -op);
    const naam = (q, y) => tx(12, y, onb(q) ? 'onbekende stof' : q[1], 'start', 17) + (B.zonderN || onb(q) ? '' : tx(12, y + 19, `n = ${k(q[2])}`, 'start', 14, ZACHT));
    const kand = B.kandidaten ? [[breek(i, n1, n2) < i ? r : Math.max(4, i * .5), 'A'], [i, 'B'], [r > i ? r : Math.min(80, i * 1.5), 'C']].map(([h, l]) => { const e = punt(X, Y, Math.min(135, totRand(h) - 16), h, 1, op); return lijn([[X, Y], e], GRIJS, 3, stip); }).join('') : '';
    const br = 40, hoeken = B.letters ? boog(X, Y, br, 0, i, -1, -op, VAK) + boog(X, Y, br + 10, i, 90, -1, -op, GRIJS) + boog(X, Y, br, 0, r, 1, op, BLAUW) + boog(X, Y, br + 10, r, 90, 1, op, GRIJS)
        + [[i / 2, -1, -op, 'A', 60], [(i + 90) / 2, -1, -op, 'B', 72], [r / 2, 1, op, 'C', 64], [(r + 90) / 2, 1, op, 'D', 74]].map(([h, z, o, l, d]) => { const p = punt(X, Y, d, h, z, o); return tx(p[0], p[1] + 6, l, 'middle', 18); }).join('')
      : (i ? (B.vlakhoek ? boog(X, Y, br + 12, i, 90, -1, -op, GRIJS) + (() => { const p = punt(X, Y, 82, (i + 90) / 2, -1, -op); return tx(p[0], p[1] + 5, `${90 - i}°`, 'middle', 16); })() : '') + (B.vlakhoek && !B.klaar ? boog(X, Y, br, 0, i, -1, -op, VAK) + tx(...(p => [p[0], p[1] + 6])(punt(X, Y, 60, i / 2, -1, -op)), '?', 'middle', 18, VAK)
        : boog(X, Y, br, 0, i, -1, -op, VAK) + tx(X + 9, Y - op * 86 + 6, `i = ${k(i)}°`, 'start', 16, VAK)) : '')
        + (weet && !tot && i && !B.zonderR ? boog(X, Y, br, 0, r, 1, op, BLAUW) + tx(X - 9, Y + op * 86 + 6, `r = ${k(r)}°`, 'end', 16, BLAUW) : '');
    const fr = B.fronten, lam = 26, W = 34, F = 1.1, veld = (t, van) => { const n = van ? 1 : n2 / n1, h = van ? i : r, o = van ? 1 : op * 1, d = [Math.sin(h * G), op * Math.cos(h * G)], q = [Math.cos(h * G), -op * Math.sin(h * G)], L = lam / n, w = W * (van ? 1 : Math.cos(r * G) / Math.cos(i * G)); return reeks(30, m => { const s = (m - 15 + (F * t) % 1) * L, c = [X + s * d[0], Y + s * d[1]]; return lijn([[c[0] - w * q[0], c[1] - w * q[1]], [c[0] + w * q[0], c[1] + w * q[1]]], van ? VAK : BLAUW, 3); }).join(''); };
    const clip = `<defs><clipPath id="kb"><rect x="2" y="4" width="476" height="${Y - 4}"/></clipPath><clipPath id="ko"><rect x="2" y="${Y}" width="476" height="${322 - Y}"/></clipPath></defs>`;
    return {vast: clip + `<rect x="2" y="4" width="476" height="${Y - 4}" fill="${TINT[boven[0]]}"/><rect x="2" y="${Y}" width="476" height="${322 - Y}" fill="${onb(onder) ? '#eee' : TINT[onder[0]]}"/>` + lijn([[2, Y], [478, Y]], INKT, 2.4) + lijn([[X, 14], [X, 312]], ZACHT, 1.8, stip) + naam(boven, 28) + naam(onder, 294) + tx(X + 6, op > 0 ? 24 : 24, 'normaal', 'start', 13, ZACHT),
      los: t => (fr ? `<g clip-path="url(#k${op > 0 ? 'b' : 'o'})">${veld(t, true)}</g><g clip-path="url(#k${op > 0 ? 'o' : 'b'})">${veld(t, false)}</g>` : '')
        + kand + (weet && !fr && R > .02 && i && !B.zonderR ? straal([[X, Y], t2], t, 1 / n1, VAK, tot ? 5 : 3, tot ? 1 : klem(.18 + R, .2, .9)) : '')
        + (fr ? lijn([a, [X, Y]], INKT, 1.6) + lijn([[X, Y], b], INKT, 1.6) : straal([a, [X, Y]], t, 1 / n1) + (weet && !tot && !B.zonderR ? straal([[X, Y], b], t, 1 / n2, VAK, 5, klem(1.05 - R, .3, 1)) : ''))
        + hoeken + (!weet && !B.kandidaten ? tx(X + 70, Y + op * 78 + 6, '?', 'middle', 30, ZACHT) : ''),
      eind: .3, label: `Een lichtstraal gaat van ${onb([B.van]) ? 'een onbekende stof' : n1naam} naar ${onb([B.naar]) ? 'een onbekende stof' : B.naar}.${B.letters || B.vlakhoek && !B.klaar ? '' : ` De hoek van inval is ${k(i)} graden.`}${!weet || B.zonderR ? '' : tot ? ' Al het licht kaatst terug.' : ` De hoek van breking is ${k(r)} graden.`}${B.letters ? ' A ligt tussen de invallende straal en de normaal, B tussen die straal en het oppervlak. C ligt tussen de gebroken straal en de normaal, D tussen die straal en het oppervlak.' : ''}`,
      legenda: fr ? [[VAK, `golven in ${n1naam}`], [BLAUW, `golven in ${B.naar}`]] : weet && !B.zonderR && Number.isFinite(g) ? [[VAK, `grenshoek ${k(g)}°`]] : []};
  },
  plaat(B) {
    const n = STOF[B.stof].n, i = B.i, r = breek(i, 1, n), X = 170, y1 = 105, d = B.d, y2 = y1 + d, x2 = X + d * Math.tan(r * G), a = punt(X, y1, Math.min(totRand(i, 164, 96)), i, -1, -1), e = punt(x2, y2, Math.min((312 - y2) / Math.cos(i * G), (470 - x2) / Math.sin(Math.max(1, i) * G)), i, 1, 1), z = punt(X, y1, Math.min((312 - y1) / Math.cos(i * G), (470 - X) / Math.sin(Math.max(1, i) * G)), i, 1, 1);
    return {vast: `<rect x="60" y="${y1}" width="360" height="${d}" fill="${TINT[B.stof]}" stroke="${INKT}" stroke-width="2.4"/>` + tx(410, y1 + 22, B.stof, 'end', 16) + tx(12, 28, 'lucht', 'start', 16) + [[X, y1], [x2, y2]].map(([x, y]) => lijn([[x, y - 46], [x, y + 46]], ZACHT, 1.6, stip)).join('') + lijn([[X, y1], z], GRIJS, 2.4, stip),
      los: t => straal([a, [X, y1]], t) + straal([[X, y1], [x2, y2]], t, 1 / n) + straal([[x2, y2], e], t), eind: .3,
      label: `Een lichtstraal gaat door een plaat ${B.stof}. Hij breekt twee keer en komt er evenwijdig weer uit.`, legenda: [[GRIJS, 'zonder breking']]};
  },
  prisma(B) {
    const A = 60, z = 190, h = z * Math.sin(A * G), T = [215, 52], L = [T[0] - z / 2, T[1] + h], Rr = [T[0] + z / 2, T[1] + h], u = .52, P = [T[0] + (L[0] - T[0]) * u, T[1] + (L[1] - T[1]) * u], i1 = B.i, Sx = 408;
    // richting van een straal als hoek met de horizontaal, omlaag positief; de linkerzijde heeft een normaal die 30° omlaag wijst (naar binnen)
    const nIn = 30, d0 = nIn - i1, pad = n => { const p = prisma(i1, n, A), d1 = nIn - p.r1, vr = [Math.cos(d1 * G), Math.sin(d1 * G)], w = [Rr[0] - T[0], Rr[1] - T[1]], q = [P[0] - T[0], P[1] - T[1]], det = -vr[0] * w[1] + vr[1] * w[0], s = (q[0] * w[1] - q[1] * w[0]) / det, U = [P[0] + s * vr[0], P[1] + s * vr[1]], d2 = d0 + p.afb, e = (Sx - U[0]) / Math.cos(d2 * G); return {U, d2, E: [Sx, U[1] + e * Math.sin(d2 * G)]}; };
    const K = KLEUR.filter(q => !B.alleen || q[0] === B.alleen).map(q => [...q, pad(q[2])]), beginL = (P[0] - 10) / Math.cos(d0 * G), a = [P[0] - beginL * Math.cos(d0 * G), P[1] - beginL * Math.sin(d0 * G)], een = B.alleen && K[0][1], weet = !B.geheim;
    return {vast: `<rect x="2" y="4" width="476" height="318" fill="#f4f5f8"/><path d="M${T.map(f)}L${L.map(f)}L${Rr.map(f)}Z" fill="${TINT.glas}" stroke="${INKT}" stroke-width="2.4" stroke-linejoin="round"/><rect x="${Sx}" y="30" width="9" height="280" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + tx(Sx + 5, 22, 'scherm', 'middle', 14, ZACHT) + tx(T[0], L[1] - 12, 'prisma', 'middle', 15, ZACHT) + tx(12, 300, een ? `${B.alleen} laserlicht` : 'wit licht', 'start', 15) + (weet ? '' : tx(350, 190, '?', 'middle', 34, ZACHT)),
      los: t => (een ? straal([a, P], t, 1, een, 6) : lijn([a, P], INKT, 9) + lijn([a, P], '#fff', 6) + lijn([a, P], GRIJS, 2, `stroke-dasharray="9 17" stroke-dashoffset="${f(-(t * 60) % 26)}"`)) + (weet ? K.map(([, c, n, q]) => straal([P, q.U], t, 1 / n, c, 3) + straal([q.U, q.E], t, 1, c, 4) + `<rect x="${Sx}" y="${f(q.E[1] - 5)}" width="9" height="10" fill="${c}"/>`).join('') + K.filter((_, j) => een || j === 0 || j === 5).map(([nm, c, , q], j) => tx(Sx + 15, q.E[1] + 5, nm, 'start', 15, c)).join('') : ''), eind: .3,
      label: weet ? een ? `Een ${B.alleen}e laserstraal breekt in het prisma en blijft één kleur.` : 'Wit licht valt in een prisma uiteen in kleuren. Rood breekt het minst, violet het sterkst.' : 'Een lichtstraal valt op een prisma. Wat komt er op het scherm?', legenda: []};
  },
  water(B) {
    const Y = 128, ox = 92, h = 78, d = B.d, dx = B.x ?? 300, x = ox + dx, wy = Y + d, bx = ox + breekpunt(dx, h, d, 1.33), sn = (Y - (Y - h)) / (bx - ox), diep = klem((x - bx) * sn, 0, d), weet = !B.geheim, wat = B.wat || 'munt';
    return {vast: `<rect x="14" y="${Y}" width="452" height="${f(Math.max(150, d + 42))}" fill="${TINT.water}"/>` + lijn([[14, Y], [466, Y]], BLAUW, 2.6) + lijn([[14, Y - 26], [14, 292], [466, 292], [466, Y - 26]], INKT, 3.4) + tx(26, 280, 'water', 'start', 15, ZACHT) + tx(26, 24, 'lucht', 'start', 15, ZACHT) + ding(wat, x, wy, 1) + tx(x, wy + 28, 'echt', 'middle', 14) + (weet ? lijn([[bx, Y], [x, Y + diep]], GRIJS, 2.6, stip) + ding(wat, x, Y + diep, .5) + tx(x + 26, Y + diep - 4, 'lijkt', 'start', 14, ZACHT) + lijn([[bx, Y - 40], [bx, Y + 40]], ZACHT, 1.5, stip) : tx(x, Y + 30, '?', 'middle', 28, ZACHT)),
      los: t => (weet ? straal([[x, wy - 5], [bx, Y]], t, .75) + straal([[bx, Y], [ox + 13, Y - h + 9]], t) : '') + oog(ox, Y - h), eind: .3,
      label: weet ? 'Licht van een voorwerp onder water breekt bij het oppervlak en gaat naar het oog. Het voorwerp lijkt daardoor hoger te liggen.' : 'Een oog kijkt schuin in het water naar een voorwerp op de bodem.', legenda: weet ? [[VAK, 'licht'], [GRIJS, 'zo denkt je oog het']] : []};
  },
  vezel(B) {
    const n = STOF.glas.n, i = B.i, g = grens(n), y1 = 120, y2 = 200, D = y2 - y1, st = D * Math.tan(i * G), tot = i > g, P = [[30, 160]], x1 = 30 + 40 * Math.tan(i * G); let x = x1, y = y2; const lek = [];
    while (x < 452) { P.push([x, y]); if (!tot) lek.push([x, y]); x += st; y = y === y2 ? y1 : y2; }
    { const [px, py] = P.at(-1), e = 452, fr = (e - px) / st; P.push([e, py + (y - py) * fr]); }
    const r = breek(i, n, 1), T = terug(i, n, 1);
    return {vast: `<rect x="30" y="${y1}" width="422" height="${D}" fill="${TINT.glas}" stroke="${INKT}" stroke-width="2.4"/>` + tx(40, y1 - 12, 'lucht', 'start', 15, ZACHT) + tx(444, y1 - 12, 'glasvezel', 'end', 15) + lijn([[P[1][0], y2 - 56], [P[1][0], y2 + 40]], ZACHT, 1.6, stip) + tx(12, 316, `i = ${k(i)}°`, 'start', 16, VAK) + tx(468, 316, `grenshoek van glas: ${k(g)}°`, 'end', 15),
      los: t => { let o = 1, uit = ''; for (let j = 0; j < P.length - 1; j++) { uit += straal([P[j], P[j + 1]], t, 1 / n, VAK, 5, Math.max(.12, o)); if (!tot && lek[j]) { const [lx, ly] = lek[j], op = ly === y2 ? 1 : -1; uit += straal([[lx, ly], punt(lx, ly, Math.min(80, totRand(r, 440 - lx > 20 ? 440 - lx : 20, 90)), r, 1, op)], t, 1, VAK, 4, Math.max(.12, o * (1 - T))); o *= T; } } return uit + boog(P[1][0], y2, 34, 0, i, -1, -1, VAK); }, eind: .3,
      label: tot ? 'Een lichtstraal kaatst in een glasvezel steeds volledig terug en blijft binnen.' : 'De hoek van inval is kleiner dan de grenshoek. Het licht lekt uit de glasvezel.', legenda: []};
  }
};
export const teken = B => S[B.scene](B);
