/* Wet van Gauss – het beeld. Geen DOM. Velden en ladingen komen uit kern.js. Oranje is positief, blauw is negatief, groen is het veld. */
import {bolveld, lijnveld, tweeVlakken, holte, flux, staafN, staaf, puntveld} from './kern.js';
import {min as k, KE, INKT, VAK, BLAUW, GRIJS, GROEN, LICHT, LUCHT, ZACHT, TAU, f, klem, lijn, stip, pijl, maat, reeks, tk, kop, lading, rond, blok, vak, volg, veldlijn, glad, veeg} from '../elektromagnetisme.js';
const opp = '#7a3fa0', A = [150, 165], Bq = [330, 165];
/** Veld van puntladingen in beeldcoördinaten: [[x, y, q], …]. */
const som = L => (x, y) => { let u = 0, v = 0; for (const [a, b, q] of L) { const X = x - a, Y = y - b, r3 = (X * X + Y * Y + 4) ** 1.5; u += q * X / r3; v += q * Y / r3; } return [u, v]; };
const veldpijl = (x, y, u, v, l, c = GROEN, b = 3) => { const g = Math.hypot(u, v); return g ? pijl(x, y, u / g * l, v / g * l, c, b) : ''; };

const S = {
  /* Twee ladingen loodrecht ten opzichte van P. */
  twee(B) {
    const P = [300, 120], s = 20, q1 = [P[0] - B.a * s, P[1]], q2 = [P[0], P[1] + B.b * s], e1 = Math.abs(puntveld(B.q1, B.a)), e2 = Math.abs(puntveld(B.q2, B.b)), m = 92 / Math.max(e1, e2), v1 = [Math.sign(B.q1) * e1 * m, 0], v2 = [0, -Math.sign(B.q2) * e2 * m], t = !B.dicht;
    const vast = lijn([q1, P, q2], GRIJS, 1.8, stip) + lading(...q1, B.q1, 14) + lading(...q2, B.q2, 14) + tk(q1[0], q1[1] - 22, `${k(B.q1)} nC`) + tk(q2[0] + 24, q2[1] + 6, `${k(B.q2)} nC`, 'start') + tk((q1[0] + P[0]) / 2, P[1] + 22, `${B.a} cm`, 'middle', 15, ZACHT) + tk(P[0] - 10, (P[1] + q2[1]) / 2 + 6, `${B.b} cm`, 'end', 15, ZACHT)
      + (t || B.wijs >= 1 ? pijl(...P, ...v1, LICHT, 5) + tk(P[0] + v1[0] * 1.1 + Math.sign(v1[0]) * 10, P[1] + 5, 'E_1', 'middle', 16, '#9a4a1c') : '') + (t || B.wijs >= 2 ? pijl(...P, ...v2, LICHT, 5) + tk(P[0] + 16, P[1] + v2[1] * .9, 'E_2', 'start', 16, '#9a4a1c') : '')
      + (t ? lijn([[P[0] + v1[0], P[1]], [P[0] + v1[0], P[1] + v2[1]], [P[0], P[1] + v2[1]]], GRIJS, 1.5, stip) + pijl(...P, v1[0], v2[1], GROEN, 5) + tk(P[0] + v1[0] * 1.15, P[1] + v2[1] * 1.15 + 5, 'E', 'middle', 18, GROEN) : '') + rond(...P, 5, INKT, 2, INKT) + tk(P[0] - 12, P[1] - 10, 'P', 'end', 18);
    return {vast, label: `Twee ladingen en een punt P. De afstanden staan loodrecht op elkaar.${t ? ' Het totale veld is de schuine som van twee pijlen.' : ''}`, legenda: [[VAK, 'positief'], [BLAUW, 'negatief'], ...(t ? [[GROEN, 'totaal veld']] : [])]};
  },
  /* Geladen staaf in N stukjes; de bijdragen worden kop aan staart gelegd. */
  staaf(B) {
    const N = B.N, L = B.L ?? 20, d = B.d ?? 8, s = 11, x0 = 70, cy = 165, P = [x0 + d * s, cy], ys = reeks(N, i => cy + ((i + .5) / N - .5) * L * s), tot = staafN(1, L, d, N), ex = staaf(1, L, d), sch = 205 / Math.max(ex, tot, staaf(1, L, d) * 1.02);
    const E = ys.map(y => { const a = (cy - y) / s, r = Math.hypot(a, d), e = 1 / N / r ** 2 * KE * sch; return [e * d / r, -e * a / r]; });
    const dik = klem(L * s / N * .42, 4, 13), vast = blok(x0 - 8, cy - L * s / 2, 16, L * s, '#fdf0e8', VAK) + ys.map(y => lading(x0, y, 1, dik)).join('') + rond(...P, 5, INKT, 2, INKT) + tk(P[0] - 2, cy + 24, 'P', 'middle', 17) + maat(x0, cy + L * s / 2 + 18, P[0], cy + L * s / 2 + 18) + tk((x0 + P[0]) / 2, cy + L * s / 2 + 36, `${k(d)} cm`, 'middle', 14);
    const los = t => { const u = t % (N * .25 + 4), n = Math.min(N, Math.floor(u / .25) + 1), klaar = n >= N; let x = P[0], y = P[1], o = ''; for (let i = 0; i < n; i++) { const q = i % 2 ? N - 1 - (i - 1) / 2 : i / 2, j = Math.round(q), [a, b] = E[j]; if (i === n - 1 && !klaar) o += lijn([[x0, ys[j]], P], GRIJS, 1.5, stip) + rond(x0, ys[j], dik + 3, INKT, 2.5); o += N <= 14 ? pijl(x, y, a, b, LICHT, 3) || lijn([[x, y], [x + a, y + b]], LICHT, 3) : lijn([[x, y], [x + a, y + b]], LICHT, 3); x += a; y += b; } return o + (klaar ? pijl(...P, x - P[0], 0, GROEN, 6) + tk(x + 12, cy - 12, 'E', 'middle', 19, GROEN) : '') + tk(470, 28, klaar ? 'alle stukjes opgeteld' : `stukje ${n} van ${N}`, 'end', 15, ZACHT); };
    return {vast, los, eind: N * .25 + 1, label: `Een geladen staaf, verdeeld in ${N} stukjes. Elk stukje geeft in P een klein veld. Samen wijst het veld recht van de staaf af.`, legenda: [[LICHT, 'veld van één stukje'], [GROEN, 'totaal veld']]};
  },
  /* Vlak in een homogeen veld, van opzij. */
  vlakflux(B) {
    const h = B.hoek * Math.PI / 180, cx = 210, cy = 160, L = 92, vast = reeks(9, i => { const y = cy - 104 + i * 26, door = Math.abs(y - cy) < L * Math.cos(h) - .5; return pijl(40, y, 330, 0, door ? GROEN : '#b9c3d2', door ? 3 : 2); }).join('') + lijn([[cx + L * Math.sin(h), cy + L * Math.cos(h)], [cx - L * Math.sin(h), cy - L * Math.cos(h)]], opp, 8) + pijl(cx, cy, 78 * Math.cos(h), -78 * Math.sin(h), INKT, 4) + tk(cx + 92 * Math.cos(h) + 4, cy - 92 * Math.sin(h) - (B.hoek < 20 ? 8 : 0), 'normaal', 'start', 15) + (B.hoek > 8 ? lijn(reeks(20, i => [cx + 44 * Math.cos(h * i / 19), cy - 44 * Math.sin(h * i / 19)]), INKT, 1.8) + tk(cx + 60 * Math.cos(h / 2), cy - 60 * Math.sin(h / 2) + 6, 'α', 'middle', 17) : '') + tk(384, 64, 'veld E', 'start', 15, GROEN) + tk(8, 312, `α = ${B.hoek}° · cos α = ${k(B.hoek === 90 ? 0 : Math.cos(h))}`, 'start', 15);
    return {vast, label: `Een vlak van opzij in een homogeen veld. De hoek tussen de normaal en het veld is ${B.hoek} graden.`, legenda: [[opp, 'vlak, van opzij'], [GROEN, 'veldlijn door het vlak']]};
  },
  /* Twee ladingen en een gesloten oppervlak dat je kunt verschuiven. leeg = homogeen veld zonder lading. */
  flux(B) {
    const Q = [[...A, B.qa], [...Bq, B.qb]].filter(q => q[2]), fn = B.leeg || !Q.length ? () => [1, 0] : som(Q), R = B.R, mx = B.mx, my = B.my ?? 165, a = !B.dicht;
    let vast = ''; if (!Q.length) vast += reeks(11, i => veldlijn([[10, 15 + i * 30], [120, 15 + i * 30], [240, 15 + i * 30], [470, 15 + i * 30]], 1, '#b9c3d2', 1.8, .3)).join('');
    else { const bron = Q.length === 2 && Math.sign(Q[0][2]) !== Math.sign(Q[1][2]) ? [Math.abs(Q[0][2]) >= Math.abs(Q[1][2]) ? Q[0] : Q[1]] : Q; for (const [x, y, q] of bron) { const n = Math.round(4 * Math.abs(q)), ri = Math.sign(q); for (let i = 0; i < n; i++) { const h = TAU * (i + .5) / n; vast += veldlijn(volg(fn, x + 13 * Math.cos(h), y + 13 * Math.sin(h), ri, {stop: (u, v, j) => j > 4 && Q.some(c => Math.hypot(u - c[0], v - c[1]) < 11)}), ri, '#b9c3d2', 1.8, .35); } } }
    vast += rond(mx, my, R, opp, 3, 'rgba(122,63,160,.07)', 'stroke-dasharray="9 6"');
    const pl = reeks(20, i => { const h = TAU * (i + .5) / 20, n = [Math.cos(h), Math.sin(h)], p = [mx + R * n[0], my + R * n[1]], [u, v] = fn(...p); return {p, n, u, v, g: Math.hypot(u, v), uit: u * n[0] + v * n[1]}; }), gm = Math.max(...pl.map(q => q.g));
    if (a) vast += pl.map(q => { const l = klem(44 * Math.sqrt(q.g / gm), 13, 44); return veldpijl(...q.p, q.u, q.v, l, q.uit > 0 ? GROEN : '#b3261e', 3); }).join('');
    vast += Q.map(([x, y, q]) => lading(x, y, q, 13) + tk(x, y + 32, `${k(q)} nC`, 'middle', 14)).join('');
    const Qo = Q.filter(([x, y]) => Math.hypot(x - mx, y - my) < R).reduce((s, q) => s + q[2], 0), boven = B.vrij ? `<g data-sleep="vlak"><circle cx="${f(mx)}" cy="${f(my - R)}" r="22" fill="transparent"/><circle cx="${f(mx)}" cy="${f(my - R)}" r="9" fill="#fff" stroke="${opp}" stroke-width="3"/></g>` : '';
    return {vast: vast + (a && !B.leeg ? tk(470, 318, `omsloten: ${k(Qo)} nC`, 'end', 15, opp) : ''), boven, label: `Een gesloten oppervlak${Q.length ? ' bij twee ladingen' : ' in een homogeen veld zonder lading'}.${a && !B.leeg ? ` De omsloten lading is ${k(Qo)} nanocoulomb.` : ''}`, legenda: [[opp, 'gesloten oppervlak'], ...(a ? [[GROEN, 'veld naar buiten'], ['#b3261e', 'veld naar binnen']] : [])]};
  },
  /* Geladen bol met een bolvormig oppervlak op straal r, en de grafiek E(r). */
  bol(B) {
    const cx = 112, cy = 150, s = 11, Rb = B.R * s * .72, a = !B.dicht, rm = 15, Em = bolveld(B.Q * 1e-9, B.R / 100, B.R / 100, true) / 1000, ym = bolveld(5e-9, .03, .03, true) / 1000 * (B.vast ? 1 : 0) || Em * 1.1, G = vak({x0: 262, y0: 256, b: 200, h: 190, xm: rm, ym, xn: 'r (cm)', yn: 'E (kN/C)'}), E = r => bolveld(B.Q * 1e-9, B.R / 100, Math.max(r, .01) / 100, B.vol) / 1000;
    const q = B.vol ? reeks(19, i => { const d = Rb * .9 * Math.sqrt(i / 18), h = i * 2.4; return [cx + d * Math.cos(h), cy + d * Math.sin(h)]; }) : reeks(14, i => [cx + Rb * Math.cos(TAU * i / 14), cy + Rb * Math.sin(TAU * i / 14)]);
    const vast = rond(cx, cy, Rb, VAK, 2, '#fdf0e8') + q.map(p => lading(...p, 1, 6)).join('') + tk(cx, 318, B.vol ? 'lading in de hele bol' : 'lading alleen op de rand', 'middle', 15) + (a ? G.assen + G.merk(B.R, 'R') + G.lijn(E, '#e3c4b2', 3) + G.hoog(Em, k(Em)) : tk(362, 150, 'Hoe sterk is het veld?', 'middle', 16, ZACHT));
    const opv = r => { const d = r * s * .72, e = E(r), l = a ? klem(e / ym * 60, 0, 60) : 0; return rond(cx, cy, d, opp, 3, 'none', 'stroke-dasharray="9 6"') + (l > 5 ? reeks(8, i => pijl(cx + d * Math.cos(TAU * i / 8 + .2), cy + d * Math.sin(TAU * i / 8 + .2), l * Math.cos(TAU * i / 8 + .2), l * Math.sin(TAU * i / 8 + .2), GROEN, 3.5)).join('') : '') + (a ? G.lijn(E, VAK, 3.5, r) + G.stip(r, e, GROEN) : ''); };
    const uit = {label: `Een bol met lading ${B.vol ? 'in het hele volume' : 'op de buitenkant'}, met een bolvormig oppervlak eromheen of erin.${a ? ` Binnen de bol ${B.vol ? 'neemt het veld gelijkmatig toe' : 'is het veld nul'}, daarbuiten neemt het af.` : ''}`, legenda: [[opp, 'gekozen oppervlak'], ...(a ? [[GROEN, 'veld']] : [])]};
    return B.veeg ? {...uit, vast, los: t => opv(veeg(t, .4, 13.5, 9)), eind: 4} : {...uit, vast: vast + opv(B.r)};
  },
  /* Lange draad met een cilinder eromheen, en E(r). */
  lijn(B) {
    const y = 95, a = !B.dicht, s = 7.2, E = r => lijnveld(B.la * 1e-9, r / 100) / 1000, G = vak({x0: 275, y0: 262, b: 188, h: 200, xm: 10, ym: lijnveld(B.la * 1e-9, .008) / 1000, xn: 'r (cm)', yn: 'E (kN/C)'});
    const vast = lijn([[8, y + 55], [240, y + 55]], VAK, 6) + reeks(9, i => lading(20 + i * 26, y + 55, 1, 7)).join('') + (a ? G.assen + G.lijn(E, '#e3c4b2', 3, 10, .8) : tk(366, 150, 'Welk oppervlak past?', 'middle', 16, ZACHT));
    const cil = r => { const h = r * s, x1 = 58, x2 = 196, c = y + 55, e = a ? klem(E(r) / E(.8) * 190, 9, 62) : 0, el = (x, o) => `<ellipse cx="${x}" cy="${c}" rx="${f(Math.max(3, h * .28))}" ry="${f(h)}" fill="${o ? 'rgba(122,63,160,.10)' : 'none'}" stroke="${opp}" stroke-width="2.6" ${o ? '' : 'stroke-dasharray="6 5"'}/>`; return el(x1, 0) + lijn([[x1, c - h], [x2, c - h]], opp, 2.6) + lijn([[x1, c + h], [x2, c + h]], opp, 2.6) + (a ? reeks(4, i => pijl(78 + i * 33, c - h, 0, -e, GROEN, 3.5) + pijl(78 + i * 33, c + h, 0, e, GROEN, 3.5)).join('') : '') + el(x2, 1) + (a ? G.lijn(E, VAK, 3.5, r, .8) + G.stip(r, E(r), GROEN) : ''); };
    const uit = {label: `Een lange geladen draad met een cilinder eromheen.${a ? ' Het veld gaat alleen door de mantel en neemt af met 1 gedeeld door r.' : ''}`, legenda: [[opp, 'gekozen oppervlak'], ...(a ? [[GROEN, 'veld']] : [])]};
    if (!a) return {...uit, vast};
    return B.veeg ? {...uit, vast, los: t => cil(veeg(t, 1, 9, 9)), eind: 2} : {...uit, vast: vast + cil(B.r)};
  },
  /* Twee grote vlakken van opzij. */
  vlakken(B) {
    const a = !B.dicht, x1 = 170, x2 = 310, mid = [[88, 0], [240, 1], [392, 2]], W = tweeVlakken(B.s1 * 1e-9, B.s2 * 1e-9).map(e => e / 1000), m = 64 / Math.max(.1, ...[B.s1, B.s2].map(Math.abs)) , pl = (x, s) => blok(x - 7, 20, 14, 250, s > 0 ? '#fdf0e8' : s < 0 ? '#e8effd' : '#f2f4f7', s > 0 ? VAK : s < 0 ? BLAUW : GRIJS) + (s ? reeks(Math.round(klem(Math.abs(s) / 8, 2, 10)), (i) => { const n = Math.round(klem(Math.abs(s) / 8, 2, 10)); return lading(x, 20 + 250 * (i + .5) / n, s, 7); }).join('') : '');
    const e1 = [-1, 1, 1].map(z => z * B.s1), e2 = [-1, -1, 1].map(z => z * B.s2), rij = (x, y, v, c, b) => pijl(x - v * m / 2, y, v * m, 0, c, b) || rond(x, y, 3, c, 2, c);
    const vast = pl(x1, B.s1) + pl(x2, B.s2) + (a ? mid.map(([x, i]) => (B.s1 ? rij(x, 70, e1[i], '#c98a66', 4) : '') + (B.s2 ? rij(x, 110, e2[i], '#7d9be6', 4) : '') + lijn([[x - 50, 136], [x + 50, 136]], GRIJS, 1.4) + [175, 215].map(y => Math.abs(W[i]) < 1e-9 ? '' : pijl(x - Math.sign(W[i]) * Math.min(62, Math.abs(e1[i] + e2[i]) * m / 2), y, Math.sign(W[i]) * Math.min(124, Math.abs(e1[i] + e2[i]) * m), 0, GROEN, 6)).join('') + (Math.abs(W[i]) < 1e-9 ? tk(x, 200, 'E = 0', 'middle', 17, GROEN) : '') + tk(x, 300, `${k(Math.abs(W[i]))} kN/C`, 'middle', 15, GROEN)).join('') : tk(240, 300, 'Teken zelf de pijlen van elke plaat.', 'middle', 15, ZACHT)) + (a ? '' : tk(240, 150, 'tussen', 'middle', 15, ZACHT) + tk(80, 150, 'buiten', 'middle', 15, ZACHT) + tk(400, 150, 'buiten', 'middle', 15, ZACHT));
    return {vast, label: `Twee grote platen van opzij.${a ? ` Tussen de platen is het veld ${k(Math.abs(W[1]))} kilonewton per coulomb, erbuiten ${k(Math.abs(W[2]))}.` : ''}`, legenda: a ? [['#c98a66', 'veld van de linker plaat'], ['#7d9be6', 'veld van de rechter plaat'], [GROEN, 'samen']] : []};
  },
  /* Holle geleider: de lading verplaatst zich tot het veld in het metaal nul is. */
  geleider(B) {
    const cx = 240, cy = 158, Rb = 112, Ri = 52, h = holte(B.Q, B.q), a = !B.dicht, n = x => Math.round(klem(Math.abs(x) * 2, x ? 2 : 0, 20)), nb = n(h.buiten), ni = n(h.binnen), wil = i => ((Math.sin(i * 127.1 + 3.1) * 43758.5453) % 1 + 1) % 1;
    const vast = (a && h.buiten ? reeks(nb, i => { const g = TAU * (i + .5) / nb, c = Math.cos(g), s = Math.sin(g), z = h.buiten > 0; return z ? pijl(cx + (Rb + 9) * c, cy + (Rb + 9) * s, 36 * c, 36 * s, GROEN, 3.5) : pijl(cx + (Rb + 45) * c, cy + (Rb + 45) * s, -34 * c, -34 * s, GROEN, 3.5); }).join('') : '') + rond(cx, cy, Rb, INKT, 2.4, '#e3e7ee') + rond(cx, cy, Ri, INKT, 2.4, '#fff') + (a && B.q ? reeks(n(B.q), i => { const g = TAU * i / n(B.q) + .3, c = Math.cos(g), s = Math.sin(g); return B.q > 0 ? pijl(cx + 15 * c, cy + 15 * s, 22 * c, 22 * s, GROEN, 3) : pijl(cx + 40 * c, cy + 40 * s, -22 * c, -22 * s, GROEN, 3); }).join('') : '') + (B.q ? lading(cx, cy, B.q, 13) : tk(cx, cy + 5, 'E = 0', 'middle', 15, ZACHT)) + tk(cx, cy - 76, 'E = 0', 'middle', 15, ZACHT) + (B.q ? tk(14, 30, `in de holte: ${k(B.q)} nC`, 'start', 15) : '') + tk(14, B.q ? 52 : 30, `geleider: ${k(B.Q)} nC`, 'start', 15) + (a && B.q ? tk(466, 300, `binnenkant: ${k(h.binnen)} nC`, 'end', 15, h.binnen > 0 ? '#9a3412' : BLAUW) : '') + (a ? tk(466, 320, `buitenkant: ${k(h.buiten)} nC`, 'end', 15, h.buiten > 0 ? '#9a3412' : BLAUW) : '');
    const los = t => { const u = glad((t % 9 - .8) / 2.4), plaats = (i, nn, R, q, o) => { const g = TAU * (i + .5) / nn, d0 = Ri + 12 + (Rb - Ri - 24) * wil(i + o), g0 = TAU * wil(i * 3 + o + 9), dg = Math.atan2(Math.sin(g - g0), Math.cos(g - g0)); const d = d0 + (R - d0) * u, gg = g0 + dg * u; return lading(cx + d * Math.cos(gg), cy + d * Math.sin(gg), q, 7); }; return reeks(ni, i => plaats(i, ni, Ri + 9, h.binnen, 0)).join('') + reeks(nb, i => plaats(i, nb, Rb - 9, h.buiten, 50)).join(''); };
    return {vast, ...(a ? {los, eind: 5} : {}), label: `Een holle geleider met een nettolading van ${k(B.Q)} nanocoulomb.${B.q ? ` In de holte zit ${k(B.q)} nanocoulomb.` : ''}${a ? ' De lading gaat naar de randen van het metaal. In het metaal is het veld nul.' : ''}`, legenda: [[VAK, 'positief'], [BLAUW, 'negatief'], ...(a ? [[GROEN, 'veld']] : [])]};
  },
  /* Metalen cilinder in een homogeen veld: E = E₀ + dipoolveld, binnenin nul. */
  kooi(B) {
    const cx = 240, cy = 165, R = 74, veld = g => (x, y) => { const X = x - cx, Y = y - cy, r2 = X * X + Y * Y; return r2 < R * R ? [1 - g, 0] : [1 + g * R * R * (X * X - Y * Y) / r2 ** 2, g * R * R * 2 * X * Y / r2 ** 2]; };
    const los = t => { const g = B.g ?? glad((t % 8 - 1.5) / 2.5), n = 9; let o = ''; for (let i = 0; i < 11; i++) { const y = 20 + i * 29, p = volg(veld(Math.min(g, .995)), 4, y, 1, {ds: 6, n: 100}), L = p.filter(q => q[0] < cx && Math.hypot(q[0] - cx, q[1] - cy) >= R || q[0] < cx && g < .97), M = p.filter(q => q[0] >= cx && (Math.hypot(q[0] - cx, q[1] - cy) >= R || g < .97)); o += veldlijn(L, 1, GROEN, 1.8, .35) + veldlijn(M, 1, GROEN, 1.8, .7); }
      o += rond(cx, cy, R, INKT, 7, g > .97 ? '#fff' : 'none') + rond(cx, cy, R, '#cfd6e0', 3.5);
      if (g > .05) o += reeks(n, i => { const h = (i - (n - 1) / 2) * .27 , d = R; return lading(cx + d * Math.cos(h), cy + d * Math.sin(h), 1, 3 + 5 * g * Math.cos(h)) + lading(cx - d * Math.cos(h), cy + d * Math.sin(h), -1, 3 + 5 * g * Math.cos(h)); }).join('');
      return o + (g > .97 ? tk(cx, cy + 6, 'E = 0', 'middle', 16) : ''); };
    return {vast: '', los, eind: 6, label: 'Een metalen kooi in een veld van buiten. De elektronen verschuiven tot het veld in de kooi nul is.', legenda: [[GROEN, 'veld'], [BLAUW, 'te veel elektronen'], [VAK, 'te weinig elektronen']]};
  }
};
export const teken = B => S[B.scene](B);
