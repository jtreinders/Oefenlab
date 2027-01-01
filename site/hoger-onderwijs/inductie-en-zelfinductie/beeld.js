/* Inductie en zelfinductie – het beeld. Geen DOM. Getallen komen uit kern.js. Groen is het magnetische veld, oranje is de stroom, een punt is naar je toe. */
import {rails, wervelE, VORM, rlAan, rlUit} from './kern.js';
import {min as k, INKT, VAK, BLAUW, GRIJS, GROEN, LICHT, ZACHT, TAU, f, klem, lijn, stip, pijl, maat, reeks, tk, pk, kop, lading, rond, blok, vak, duo, spoelteken, glad} from '../elektromagnetisme.js';
const {sin, cos, PI, abs, sign, max, min, exp} = Math, LG = '#7fb896', paars = '#7a3fa0';
/** Veldteken: sterkte b van −1 (van je af) tot 1 (naar je toe). */
const vt = (x, y, b, m = 9) => abs(b) < .04 ? rond(x, y, 1.6, LG, 1, LG) : pk(x, y, b, 2.5 + (m - 2.5) * abs(b), GROEN);
/** Ring met stroom: i van −1 tot 1, positief is tegen de klok in. */
const stroomring = (x, y, R, i) => rond(x, y, R, '#c9a07f', 9) + (abs(i) < .03 ? '' : reeks(4, j => { const h = TAU * (j + .5) / 4, s = sign(i); return kop(x + R * cos(h), y - R * sin(h), -s * sin(h), -s * cos(h), VAK, 8 + 7 * min(1, abs(i))); }).join(''));
const rooster = (x, y, R, b, d = 34) => reeks(49, i => { const a = (i % 7 - 3) * d, c = (Math.floor(i / 7) - 3) * d; return a * a + c * c < R * R ? vt(x + a, y + c, b) : ''; }).join('');
const driehoek = u => { u = (u % 4 + 4) % 4; return u < 2 ? u - 1 : 3 - u; };

const S = {
  /* Ring in een veld dat verandert, met B(t) en U(t). */
  flux(B) {
    const V = VORM[B.vorm], N = 161, dm = max(...reeks(N, i => abs(V.fn(8 * i / (N - 1))[1]))), G = duo(8, {naam: 'B', fn: t => V.fn(t)[0], kleur: GROEN}, {naam: 'U', fn: t => -V.fn(t)[1] / dm, kleur: VAK}, {xn: 't (s)'}), c = [118, 165], R = 92;
    if (B.kaal) return {vast: rooster(...c, R - 12, .7) + stroomring(...c, R, 0) + tk(365, 150, 'Hoe snel verandert', 'middle', 16, ZACHT) + tk(365, 172, 'de flux?', 'middle', 16, ZACHT), label: 'Een winding in een magnetisch veld dat verandert.', legenda: [[GROEN, 'veld naar je toe']]};
    return {vast: G.vast, los: t => { const u = t % 8, [b, d] = V.fn(u); return rooster(...c, R - 12, b) + stroomring(...c, R, -d / dm) + G.los(u); }, eind: 1.2, label: 'Een ring in een veld dat verandert. Alleen als het veld verandert, loopt er stroom.', legenda: [[GROEN, 'veld B'], [VAK, 'spanning U en stroom']]};
  },
  ring(B) {
    const c = [240, 165], e = B.toe ? -B.z : B.z, a = !B.dicht;
    return {vast: rooster(...c, 132, B.z * .62, 46) + stroomring(...c, 84, a ? e : 0) + (a ? blok(200, 146, 80, 38, '#fff', paars, 2) + pk(220, 165, e, 10, paars) + tk(238, 171, 'ring', 'start', 15, paars) : '') + tk(470, 24, `het veld door de ring wordt ${B.toe ? 'sterker' : 'zwakker'}`, 'end', 15), label: `Een ring in een veld dat ${B.z > 0 ? 'naar je toe' : 'van je af'} wijst. De flux neemt ${B.toe ? 'toe' : 'af'}.${a ? ` De stroom loopt ${e > 0 ? 'tegen de klok in' : 'met de klok mee'}.` : ''}`, legenda: [[GROEN, 'veld van buiten'], ...(a ? [[VAK, 'stroom in de ring'], [paars, 'veld van de ring zelf']] : [])]};
  },
  /* Staaf op rails. Veld van je af, staaf naar rechts. */
  rails(B) {
    const a = !B.dicht, h = klem(B.l * 4.4, 46, 220), y1 = 165 - h / 2, y2 = 165 + h / 2, q = rails(B.B, B.l / 100, B.v, B.R), sn = klem(B.v * 14, 0, 130), xa = 150, W = 250, p = klem(14 * Math.log10(1 + q.F * 1e3) + 8, 14, 80), lv = klem(B.v * 9, 16, 80);
    const vast = reeks(8 * 5, i => pk(92 + (i % 8) * 50, 45 + Math.floor(i / 8) * 60, -1, 4 + 5 * klem(B.B / 1.2, 0, 1), LG)).join('') + lijn([[60, y1], [460, y1]], INKT, 5) + lijn([[60, y2], [460, y2]], INKT, 5) + lijn([[60, y1], [60, y2]], INKT, 3) + blok(50, 165 - 24, 20, 48, '#fff', INKT, 2.5) + tk(36, 171, 'R', 'middle', 17);
    const los = t => { const x = xa + (sn ? (t * sn) % W : W / 2); return `<rect x="62" y="${f(y1 + 3)}" width="${f(x - 62)}" height="${f(h - 6)}" fill="${LICHT}" opacity=".22"/>` + lijn([[x, y1 - 8], [x, y2 + 8]], '#8d5a34', 11) + (sn ? pijl(x + 8, 165, lv, 0, INKT, 5) + tk(x + 14 + lv, 171, 'v', 'start', 18) : '') + (a && sn ? kop(x, 165 - h * .22, 0, -1, VAK, 10) + kop((60 + x) / 2, y1, -1, 0, VAK, 11) + kop((60 + x) / 2, y2, 1, 0, VAK, 11) + tk((60 + x) / 2, y1 - 12, 'I', 'middle', 18, VAK) + pijl(x - 8, 165, -p, 0, BLAUW, 5) + tk(x - 14 - p, 171, 'F', 'end', 18, BLAUW) : ''); };
    return {vast, ...(a ? {los, eind: 1.2} : {boven: los(0.6)}), label: `Een staaf beweegt naar rechts over twee rails, in een veld dat van je af wijst.${a ? ' De stroom loopt tegen de klok in. De lorentzkracht remt de staaf.' : ''}`, legenda: [[LG, 'veld van je af'], ...(a ? [[VAK, 'stroom'], [BLAUW, 'remkracht']] : [])]};
  },
  /* Draaiende spoel van opzij met Φ(t) en U(t). */
  generator(B) {
    const c = [118, 165], L = 72, T = 6, G = duo(T * 1.5, {naam: 'Φ', fn: t => cos(TAU * t / T), kleur: GROEN}, {naam: 'U', fn: t => sin(TAU * t / T), kleur: VAK}), a = !B.dicht, sp = (h, i) => { const p = [c[0] - L * sin(h), c[1] - L * cos(h)], q = [c[0] + L * sin(h), c[1] + L * cos(h)]; return lijn([p, q], '#c9a07f', 7) + pijl(...c, 50 * cos(h), -50 * sin(h), paars, 4) + (abs(i) < .05 ? rond(...p, 9, INKT, 2, '#fff') + rond(...q, 9, INKT, 2, '#fff') : pk(...p, i, 5 + 6 * abs(i), VAK) + pk(...q, -i, 5 + 6 * abs(i), VAK)); };
    const vast = reeks(7, i => pijl(14, 66 + i * 33, 212, 0, '#a9d1b8', 2.5)).join('') + tk(225, 52, 'B', 'middle', 18, GROEN);
    return {vast: vast + (a ? G.vast : tk(360, 168, 'Hoe groot wordt U?', 'middle', 16, ZACHT)), ...(a ? {los: t => { const u = t % (T * 1.5), h = TAU * u / T; return sp(h, sin(h)) + G.los(u); }, eind: 1.1} : {boven: sp(.7, 0)}), label: 'Een spoel draait rond in een homogeen veld.' + (a ? ' De spanning is het grootst als de flux nul is.' : ''), legenda: [[paars, 'normaal van de spoel'], ...(a ? [[GROEN, 'flux Φ'], [VAK, 'spanning U']] : [])]};
  },
  /* Elektrisch wervelveld om een cilinder met veranderend B. */
  wervel(B) {
    const c = [118, 160], s = 11, R = B.R ?? 4, G = vak({x0: 268, y0: 276, b: 190, h: 200, xm: 10, ym: 1.1, xn: 'r (cm)', yn: 'E'}), top = wervelE(1, 4, 4) * (B.R ? R / 4 : 1), m = wervelE(1, 7, 7), fn = r => wervelE(B.dB ?? 1, R, r) / (B.dB ? m * 1 : top), r = B.r ?? 6, ri = -1, n = reeks(3, i => R * (i + 1) * .5);
    return {vast: rond(...c, R * s, LG, 2, '#eef4f0') + reeks(37, i => { const a = (i % 7 - 3) * 22, b = (Math.floor(i / 7) - 3) * 22; return a * a + b * b < (R * s - 8) ** 2 ? pk(c[0] + a, c[1] + b, 1, 6, LG) : ''; }).join('') + rond(...c, r * s, VAK, 3) + reeks(6, i => { const h = TAU * (i + .25) / 6, l = klem(fn(r), .15, 1); return kop(c[0] + r * s * cos(h), c[1] - r * s * sin(h), sin(h), cos(h), VAK, 6 + 9 * l); }).join('') + tk(c[0], 312, 'B naar je toe, wordt sterker', 'middle', 14, GROEN) + G.assen + G.lijn(fn) + G.merk(R, 'R') + G.stip(r, fn(r)), label: `Een rond gebied met een veld dat sterker wordt. Daaromheen loopt een elektrisch veld in kringen. Op ${k(r)} centimeter van het midden is het te zien in de grafiek.`, legenda: [[LG, 'magnetisch veld'], [VAK, 'elektrisch wervelveld']]};
  },
  /* Spoel met stroom die verandert; spanning over de spoel. */
  zelf(B) {
    const fn = t => t < 1 ? 0 : t < 3 ? (t - 1) / 2 : t < 5 ? 1 : t < 5.5 ? 1 - (t - 5) * 2 : 0, u = t => t >= 1 && t < 3 ? .25 : t >= 5 && t < 5.5 ? -1 : 0, G = duo(8, {naam: 'I', fn, kleur: VAK}, {naam: 'U = L·dI/dt', fn: u, kleur: BLAUW}), sp = i => reeks(5, j => pijl(28, 130 + j * 18, 40 + 150 * i, 0, GROEN, 1 + 2 * i)).filter(() => i > .05).join('') + reeks(9, j => `<ellipse cx="${46 + j * 18}" cy="165" rx="7" ry="52" fill="none" stroke="${VAK}" stroke-width="4"/>`).join('') + lijn([[39, 165], [18, 165], [18, 270]], INKT, 2.5) + lijn([[197, 165], [222, 165], [222, 270]], INKT, 2.5);
    if (B.stil || B.dicht) return {vast: sp(.8) + maat(40, 240, 196, 240) + tk(118, 262, 'ℓ', 'middle', 18) + tk(360, 150, B.stil ? 'Hoe groot is L?' : 'De stroom daalt.', 'middle', 16, ZACHT) + (B.stil ? '' : tk(360, 174, 'Hoe groot is U?', 'middle', 16, ZACHT)), label: 'Een spoel met stroom en het veld erin.', legenda: [[VAK, 'windingen'], [GROEN, 'veld in de spoel']]};
    return {vast: G.vast, los: t => { const v = t % 8; return sp(fn(v)) + G.los(v); }, eind: 5.25, label: 'De stroom in een spoel stijgt langzaam en daalt snel. Bij de snelle daling is de spanning het grootst.', legenda: [[VAK, 'stroom'], [GROEN, 'veld in de spoel'], [BLAUW, 'spanning over de spoel']]};
  },
  /* RL-kring met I(t) over 5τ. */
  rl(B) {
    const a = !B.dicht, aan = B.aan !== false, G = vak({x0: 262, y0: 275, b: 195, h: 200, xm: 5, ym: 1.1, xn: '', yn: 'I'}), fn = t => aan ? rlAan(1, 1, 1, t) : rlUit(1, 1, 1, t), T = 5 * 1.3;
    const vast = lijn([[40, 150], [40, 60], [90, 60]], INKT, 2.5) + blok(90, 50, 56, 20, '#fff', INKT, 2.5) + tk(118, 42, `R${B.R ? ` = ${k(B.R)} Ω` : ''}`, 'middle', 15) + lijn([[146, 60], [200, 60], [200, 120]], INKT, 2.5) + spoelteken(200, 120, 96, {c: VAK, b: 3.5}) + tk(184, 174, 'L', 'end', 17) + (B.L ? tk(190, 250, `${k(B.L)} mH`, 'end', 15) : '') + lijn([[200, 216], [200, 276], [40, 276], [40, 164]], INKT, 2.5) + (aan ? lijn([[18, 150], [62, 150]], INKT, 3) + lijn([[29, 164], [51, 164]], INKT, 6) + tk(66, 146, '+', 'start', 17) + tk(58, 184, B.U ? `${k(B.U)} V` : 'U', 'start', 15) : lijn([[40, 148], [40, 166]], INKT, 2.5)) + G.assen + [1, 2, 3, 4].map(x => tk(G.X(x), 293, x === 1 ? 'τ' : `${x}τ`, 'middle', 14, ZACHT)).join('') + tk(466, 312, 't', 'end', 15) + (aan ? lijn([[G.X(0), G.Y(1)], [G.X(5), G.Y(1)]], GRIJS, 1.5, stip) : '') + tk(G.X(0) - 8, G.Y(1) + 5, 'U/R', 'end', 14, ZACHT);
    const uit = t => { const i = fn(t); return G.lijn(fn, VAK, 3.5, t) + G.stip(t, i) + (i > .02 ? kop(72, 60, 1, 0, VAK, 5 + 8 * i) + kop(176, 60, 1, 0, VAK, 5 + 8 * i) + kop(118, 276, -1, 0, VAK, 5 + 8 * i) + reeks(3, j => pijl(214 + j * 10, 126, 0, 84 * i, GROEN, 1 + 2 * i)).join('') : ''); };
    const extra = G.merk(1, '') + lijn([[G.X(0), G.Y(fn(1))], [G.X(1), G.Y(fn(1))]], GRIJS, 1.4, stip) + tk(G.X(1) + 8, G.Y(fn(1)) + (aan ? 20 : -8), aan ? '63 %' : '37 %', 'start', 14, ZACHT);
    return {vast: vast + (a ? extra : ''), ...(a ? B.n ? {boven: uit(B.n)} : {los: t => uit(min(5, (t % T) * 1)), eind: 5} : {}), label: `Een spoel en een weerstand in serie. ${aan ? 'Na inschakelen stijgt de stroom eerst snel en dan steeds langzamer.' : 'De bron is vervangen door een draad. De stroom zakt langzaam weg.'}`, legenda: [[VAK, 'stroom'], ...(a ? [[GROEN, 'veld in de spoel']] : [])]};
  },
  /* Opbouw van het veld: energie is het oppervlak onder (I, N·Φ). */
  bouw(B) {
    const G = vak({x0: 60, y0: 280, b: 190, h: 200, xm: 1, ym: 1.15, yn: 'N·Φ = L·I'}), x0 = 300, sp = u => reeks(4, i => u > .05 ? pijl(x0 - 14, 138 + i * 18, 30 + 150 * u, 0, GROEN, 1 + 2.4 * u) : '').join('') + reeks(8, j => `<ellipse cx="${x0 + 8 + j * 18}" cy="165" rx="7" ry="46" fill="none" stroke="${VAK}" stroke-width="4"/>`).join('');
    if (B.stil) return {vast: `<rect x="120" y="96" width="240" height="138" fill="#eef4f0"/>` + reeks(6, i => pijl(90, 112 + i * 21, 300, 0, GROEN, 3)).join('') + reeks(12, j => `<ellipse cx="${130 + j * 20}" cy="165" rx="8" ry="72" fill="none" stroke="${VAK}" stroke-width="4"/>`).join('') + tk(240, 276, 'De energie zit in het veld.', 'middle', 16, ZACHT), label: 'Een spoel met een magnetisch veld erin.', legenda: [[GROEN, 'veld'], [VAK, 'windingen']]};
    return {vast: G.assen + lijn([[G.X(0), G.Y(1)], [G.X(1), G.Y(1)], [G.X(1), G.Y(0)]], GRIJS, 1.5, stip) + tk(G.X(1), 300, 'I', 'middle', 16), los: t => { const u = klem((t % 8) / 5.5, 0, 1); return `<path d="M${f(G.X(0))} ${f(G.Y(0))}L${f(G.X(u))} ${f(G.Y(u))}L${f(G.X(u))} ${f(G.Y(0))}Z" fill="${LICHT}" opacity=".55"/>` + G.lijn(x => x, VAK, 3.5, u) + G.stip(u, u) + sp(u) + (u >= 1 ? tk(G.X(.66), G.Y(.22), '½·L·I²', 'middle', 18) : ''); }, eind: 6, label: 'De stroom in een spoel wordt opgebouwd. De energie is het oppervlak van de driehoek.', legenda: [[LICHT, 'energie tot nu toe'], [GROEN, 'veld']]};
  },
  /* Twee spoelen op één kern. */
  koppel(B) {
    const a = !B.dicht, T = 8, n2 = B.N2 ?? 4, i1 = t => driehoek(t), u2 = t => (t % 4 < 2 ? -1 : 1) * klem(n2 / 10, .1, 1), G = duo(T, {naam: 'I_1', fn: i1, kleur: VAK}, {naam: 'U_2', fn: u2, kleur: BLAUW});
    const wik = (x, n, c) => reeks(n, j => { const y = 165 + (j - (n - 1) / 2) * min(20, 110 / n); return lijn([[x - 20, y + 3], [x + 20, y - 3]], c, 4); }).join('');
    const kern = `<path d="M52 78H188V252H52zM84 110V220H156V110z" fill="#cfd5dd" stroke="${INKT}" stroke-width="2" fill-rule="evenodd"/>`, los = t => { const u = t % T, i = i1(u); return (abs(i) > .06 ? reeks(4, j => { const p = [[120, 94], [172, 165], [120, 236], [68, 165]][j], d = [[1, 0], [0, 1], [-1, 0], [0, -1]][j], s = sign(i); return kop(...p, d[0] * s, d[1] * s, GROEN, 6 + 8 * abs(i)); }).join('') : '') + wik(68, 6, VAK) + wik(172, n2, BLAUW) + (a ? G.los(u) : ''); };
    return {vast: kern + tk(28, 60, 'spoel 1', 'start', 15, VAK) + tk(214, 60, 'spoel 2', 'end', 15, BLAUW) + (a ? tk(120, 290, `${n2} windingen getekend`, 'middle', 14, ZACHT) : '') + (a ? G.vast : tk(360, 168, 'Hoe groot is U_2?', 'middle', 16, ZACHT)), ...(a ? {los, eind: 1.2} : {boven: los(1.6)}), label: 'Twee spoelen op een kern. ' + (a ? 'De stroom in de eerste spoel verandert in rechte stukken. De spanning in de tweede spoel springt tussen twee waarden.' : ''), legenda: [[VAK, 'spoel 1'], [BLAUW, 'spoel 2'], [GROEN, 'veld in de kern']]};
  },
  /* LC-kring: energie heen en weer. */
  lc(B) {
    const T = 5, dem = B.R ? klem(B.R / 20, 0, 1) * .5 : 0, e = t => exp(-dem * t), q = t => e(t) * cos(TAU * t / T), i = t => -e(t) * sin(TAU * t / T), G = duo(T * 2, {naam: 'Q', fn: q, kleur: VAK}, {naam: 'I', fn: i, kleur: GROEN});
    const vast = lijn([[60, 118], [60, 62], [190, 62], [190, 100]], INKT, 2.5) + lijn([[60, 146], [60, 232], [190, 232], [190, 196]], INKT, 2.5) + lijn([[32, 118], [88, 118]], INKT, 5) + lijn([[32, 146], [88, 146]], INKT, 5) + spoelteken(190, 100, 96, {c: INKT, b: 3}) + tk(22, 138, 'C', 'end', 17) + tk(216, 154, 'L', 'start', 17);
    return {vast: vast + G.vast, los: t => { const u = t % (T * 2), Q = q(u), I = i(u), Ec = Q * Q, El = I * I; return reeks(5, j => abs(Q) > .1 ? lading(38 + j * 11, Q > 0 ? 106 : 158, 1, 2 + 3.6 * abs(Q)) + lading(38 + j * 11, Q > 0 ? 158 : 106, -1, 2 + 3.6 * abs(Q)) : '').join('') + (abs(I) > .08 ? kop(125, 62, -sign(I), 0, VAK, 6 + 8 * abs(I)) + kop(125, 232, sign(I), 0, VAK, 6 + 8 * abs(I)) + reeks(2, j => pijl(176 - j * 12, I < 0 ? 104 : 192, 0, (I < 0 ? 1 : -1) * 88, GROEN, 1 + 3 * abs(I))).join('') : '') + blok(34, 262, 166 * Ec, 16, LICHT, INKT, 1.5) + blok(34 + 166 * Ec, 262, 166 * El, 16, LG, INKT, 1.5) + tk(34, 300, 'energie: veld in C', 'start', 13, '#9a4a1c') + tk(200, 300, 'in L', 'end', 13, GROEN) + G.los(u); }, eind: .6, label: 'Een condensator en een spoel in een kring. De energie gaat heen en weer tussen het elektrische en het magnetische veld.', legenda: [[VAK, 'lading'], [GROEN, 'stroom en magnetisch veld']]};
  }
};
export const teken = B => S[B.scene](B);
