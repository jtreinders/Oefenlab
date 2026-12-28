/* Trillingen – het beeld. Geen DOM. Elke beweging komt uit kern.js; de tijd loopt gelijk met de klok.
   De massa en de stip in de grafiek staan steeds op dezelfde hoogte: links gebeurt het, rechts wordt het getekend. */
import {komma as k, Tveer, Tslinger, uitwijking, snelheid, gedempt, gedwongen, respons} from './kern.js';
const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', GRIJS = '#8b95a5', GROEN = '#17703f', LICHT = '#f0a27c', LUCHT = '#9cc2ea', TAU = 2 * Math.PI, f = x => (+x).toFixed(1);
const klem = (x, a, b) => Math.max(a, Math.min(b, x));
const tx = (x, y, t, a = 'middle', m = 16, c = INKT) => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${c}" paint-order="stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${t}</text>`;
const lijn = (p, c = INKT, b = 2, e = '') => `<path d="M${p.map(q => q.map(f).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const stip = 'stroke-dasharray="5 6"', bol = (x, y, r, c = VAK) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" stroke="${INKT}" stroke-width="2"/>`;
function pijl(x, y, dx, dy, c, b = 4) { const L = Math.hypot(dx, dy); if (L < 5) return ''; const ux = dx / L, uy = dy / L, p = Math.min(12, L * .6); return lijn([[x, y], [x + dx - ux * p * .8, y + dy - uy * p * .8]], c, b) + `<path d="M${f(x + dx)} ${f(y + dy)}L${f(x + dx - ux * p - uy * p * .55)} ${f(y + dy - uy * p + ux * p * .55)}L${f(x + dx - ux * p + uy * p * .55)} ${f(y + dy - uy * p - ux * p * .55)}Z" fill="${c}"/>`; }
const maat = (x1, y1, x2, y2) => { const v = x1 === x2; return lijn([[x1, y1], [x2, y2]], INKT, 1.8) + [[x1, y1], [x2, y2]].map(([x, y]) => v ? lijn([[x - 6, y], [x + 6, y]], INKT, 1.8) : lijn([[x, y - 6], [x, y + 6]], INKT, 1.8)).join(''); };
/** Trekveer van (x, y0) naar (x, y1); de windingen gaan mee uit elkaar. */
const veer = (x, y0, y1, b = 11, d = 2.4, n = 11) => { const a = y0 + 8, e = y1 - 6, p = [[x, y0], [x, a]]; for (let i = 0; i < n; i++) p.push([x + (i % 2 ? -b : b), a + (e - a) * (i + .5) / n]); p.push([x, e], [x, y1]); return lijn(p, INKT, d); };
const veerH = (y, x0, x1, b = 11, n = 11) => { const p = [[x0, y]]; for (let i = 0; i < n; i++) p.push([x0 + 8 + (x1 - x0 - 16) * (i + .5) / n, y + (i % 2 ? -b : b)]); p.push([x1, y]); return lijn(p, INKT, 2.4); };
const plafond = (x, y, b = 70) => lijn([[x - b / 2, y], [x + b / 2, y]], INKT, 4) + Array.from({length: Math.floor(b / 12)}, (_, i) => lijn([[x - b / 2 + 4 + i * 12, y - 9], [x - b / 2 + 11 + i * 12, y - 2]], GRIJS, 1.5)).join('');
const blok = (x, y, m, naam = '', c = LICHT) => { const s = 15 + 17 * Math.cbrt(m / 500); return `<rect x="${f(x - s)}" y="${f(y - s * .75)}" width="${f(2 * s)}" height="${f(1.5 * s)}" rx="4" fill="${c}" stroke="${INKT}" stroke-width="2.4"/>${naam ? tx(x, y + 6, naam, 'middle', 15) : ''}`; };
const blokTop = m => (15 + 17 * Math.cbrt(m / 500)) * .75;
const VENSTERS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20];
export const venster = T => VENSTERS.find(w => w >= 2.2 * T) || 20;
const GR = {x0: 178, x1: 466, y: 160};
/** Assen van een (u,t)-diagram. De getallen langs de tijdas staan in de bewegende laag, want het blad schuift door. */
const assen = (o = {}) => { const g = {...GR, h: 104, naam: 'u', ...o}; return lijn([[g.x0, g.y - g.h - 8], [g.x0, g.y + g.h]], INKT, 2) + lijn([[g.x0, g.y], [g.x1 + 6, g.y]], INKT, 2) + tx(g.x0 + 8, g.y - g.h - 2, g.naam, 'start', 14) + tx(g.x1 + 6, g.y - 8, 't (s)', 'end', 14); };
/** Lijn van fn(t) op het huidige blad van W seconden, tot nu; met de stip en de tijdschaal. */
function spoor(t, W, fn, sch, o = {}) {
  const g = {...GR, kleur: VAK, ...o}, bl = Math.floor(t / W + 1e-9), t0 = bl * W, u = t - t0, X = s => g.x0 + (g.x1 - g.x0) * s / W, n = Math.max(2, Math.ceil(150 * u / W)), p = [];
  for (let i = 0; i <= n; i++) p.push([X(u * i / n), g.y - sch * fn(t0 + u * i / n)]);
  const stap = W <= 3 ? .5 : W <= 6 ? 1 : W <= 12 ? 2 : 5, tik = o.tik === false ? '' : Array.from({length: Math.floor(W / stap)}, (_, i) => { const s = (i + 1) * stap; return lijn([[X(s), g.y - 4], [X(s), g.y + 4]], INKT, 1.6) + (i % (W / stap > 6 ? 2 : 1) ? '' : tx(X(s), g.y + (o.onder ?? 20), k(t0 + s), 'middle', 13, '#4a5568')); }).join('');
  return tik + lijn(p, g.kleur, 3) + bol(...p.at(-1), 5, g.kleur);
}
const koppel = (x, y, x2 = GR.x0) => lijn([[x, y], [x2, y]], GRIJS, 1.4, 'stroke-dasharray="2 5"');
const even = (x0, x1, y) => lijn([[x0, y], [x1, y]], GRIJS, 1.5, stip);
const FV = [[VAK, 'resulterende kracht'], [BLAUW, 'snelheid']];

const S = {
  veer(B) {
    const T = Tveer(B.m / 1000, B.C), W = venster(T), sch = Math.min(12, 88 / B.A), x = 78, y0 = 26, m = GR.y, top = blokTop(B.m), u = t => uitwijking(t, B.A, T, .25), W0 = TAU / T, w = n => B.open && B.weg === n;
    const F = B.toon === 'F' || B.toon === 'beide', v = B.toon === 'v' || B.toon === 'beide', toonT = !B.open || B.klaar;
    return {vast: plafond(x, y0) + even(28, GR.x0, m) + assen() + tx(6, 316, `m = ${w('m') ? '?' : k(B.m / 1000) + ' kg'} · C = ${w('C') ? '?' : k(B.C) + ' N/m'}`, 'start', 15) + (toonT ? tx(466, 316, `T = ${k(T)} s · f = ${k(1 / T)} Hz`, 'end', 15) : ''),
      los: t => { const y = m - sch * u(t); return koppel(x, y, GR.x0 + (GR.x1 - GR.x0) * (t % W) / W) + veer(x, y0, y - top, 11, 1.6 + B.C / 25) + blok(x, y, B.m) + (F ? pijl(x + 44, y, 0, sch * u(t) * .75, VAK, 5) : '') + (v ? pijl(x - 44, y, 0, -62 * snelheid(t, 1, T, .25) / W0, BLAUW, 5) : '') + spoor(t, W, u, sch); }, eind: W * .72,
      label: `Een massa van ${w('m') ? 'onbekende grootte' : k(B.m) + ' gram'} trilt aan een veer. Rechts het (u,t)-diagram.${toonT ? ` De trillingstijd is ${k(T)} seconde.` : ''}`, legenda: [...(F ? [FV[0]] : []), ...(v ? [FV[1]] : [])]};
  },
  diagram(B) {
    const x0 = 52, x1 = 462, y = 160, sch = 28, X = s => x0 + (x1 - x0) * s / B.W, n = 240, p = Array.from({length: n + 1}, (_, i) => [X(B.W * i / n), y - sch * uitwijking(B.W * i / n, B.A, B.T)]), stap = B.W <= 2 ? .1 : B.W <= 6 ? .2 : .5, g = B.W <= 1 ? .2 : B.W <= 3 ? .5 : B.W <= 6 ? 1 : 2, a = !B.open || B.klaar;
    let vast = Array.from({length: Math.round(B.W / stap) + 1}, (_, i) => lijn([[X(i * stap), y - 4.4 * sch], [X(i * stap), y + 4.4 * sch]], '#e1e6ee', 1)).join('') + Array.from({length: 17}, (_, i) => lijn([[x0, y + (i - 8) * sch / 2], [x1, y + (i - 8) * sch / 2]], '#e1e6ee', 1)).join('');
    vast += lijn([[x0, 30], [x0, 290]], INKT, 2) + lijn([[x0, y], [x1 + 8, y]], INKT, 2) + tx(x0 + 8, 26, 'u (cm)', 'start', 15) + tx(x1 + 8, 306, 't (s)', 'end', 15) + [-4, -2, 2, 4].map(q => tx(x0 - 8, y - q * sch + 5, String(q).replace('-', '−'), 'end', 14)).join('') + Array.from({length: Math.floor(B.W / g + 1e-9)}, (_, i) => lijn([[X((i + 1) * g), y - 4], [X((i + 1) * g), y + 4]], INKT, 1.6) + tx(X((i + 1) * g), y + 20, k((i + 1) * g), 'middle', 14)).join('') + lijn(p, VAK, 3.5);
    if (a || B.toonA) vast += pijl(X(B.T / 4), y, 0, -B.A * sch, BLAUW, 4) + tx(X(B.T / 4) + 14, y - B.A * sch / 2 + 6, 'A', 'start', 18, BLAUW);
    if (a || B.toonT) vast += maat(X(B.T / 4), y - B.A * sch - 12, X(B.T * 1.25), y - B.A * sch - 12) + tx(X(B.T * .75), y - B.A * sch - 18, 'T', 'middle', 18);
    return {vast, label: `Diagram van de uitwijking tegen de tijd.${a ? ` Amplitude ${k(B.A)} centimeter, trillingstijd ${k(B.T)} seconde.` : ` De tijdas loopt van 0 tot ${B.W} seconde.`}`, legenda: []};
  },
  stand(B) {
    const x = 240, m = 170, A = 78, u = uitwijking(B.fase, 1, 1), v = snelheid(B.fase, 1, 1) / TAU, y = m - A * u, a = !B.open;
    const vast = plafond(x, 26, 90) + even(90, 390, m) + tx(394, m + 5, 'evenwicht', 'start', 14, '#4a5568') + [1, -1].map(q => lijn([[190, m - A * q], [290, m - A * q]], '#c9d1dc', 1.5, stip)).join('') + tx(394, m - A + 5, 'hoogste', 'start', 14, '#4a5568') + tx(394, m + A + 5, 'laagste', 'start', 14, '#4a5568') + veer(x, 26, y - blokTop(250), 13, 2.6) + blok(x, y, 250)
      + (a || B.F ? Math.abs(u) > .05 ? pijl(x + 58, y, 0, A * u * .85, VAK, 6) + tx(x + 70, y + A * u * .5 + 6, 'F', 'start', 18, VAK) : tx(x + 50, y - 10, 'F = 0', 'start', 16, VAK) : '')
      + (Math.abs(v) > .05 ? pijl(x - 58, y, 0, -66 * v, BLAUW, 6) + tx(x - 70, y - 40 * v + 6, 'v', 'end', 18, BLAUW) : a || B.v ? tx(x - 50, y - 10, 'v = 0', 'end', 16, BLAUW) : '');
    return {vast, label: `Een massa aan een veer is ${Math.abs(u) < .05 ? 'in de evenwichtsstand' : u > 0 ? 'boven de evenwichtsstand' : 'onder de evenwichtsstand'}${Math.abs(v) < .05 ? '' : v > 0 ? ' en gaat omhoog' : ' en gaat omlaag'}.`, legenda: a || B.F ? FV : [FV[1]]};
  },
  duo(B) {
    const P = [[B.a, 58, LICHT, VAK], [B.b, 150, LUCHT, BLAUW]].map(([q, x, c, d]) => ({...q, x, c, d, T: Tveer(q.m / 1000, q.C)})), stil = B.open && !B.klaar, W = venster(Math.max(...P.map(q => q.T)) * .95), g = {x0: 222, x1: 466}, sch = 16, m = GR.y;
    const los = t => P.map(q => { const u = s => uitwijking(s, B.A, q.T, .25), y = m - sch * u(t); return veer(q.x, 26, y - blokTop(q.m), 9, 1.4 + q.C / 14) + blok(q.x, y, q.m, '', q.c) + (stil ? '' : spoor(t, W, u, sch, {...g, kleur: q.d, tik: q === P[0]})); }).join('');
    return {vast: P.map(q => plafond(q.x, 26, 60) + tx(q.x, 292, `${k(q.m)} g`, 'middle', 15) + tx(q.x, 312, `${k(q.C)} N/m`, 'middle', 15) + (stil ? '' : tx(q === P[0] ? 300 : 400, 312, `T = ${k(q.T)} s`, 'middle', 15, q.d))).join('') + even(22, g.x0, m) + (stil ? los(0) + tx(344, 150, 'Voorspel eerst.', 'middle', 16, '#4a5568') : assen(g)), ...(stil ? {} : {los, eind: W * .9}), label: `Twee massa’s aan een veer: ${k(P[0].m)} gram aan ${k(P[0].C)} newton per meter en ${k(P[1].m)} gram aan ${k(P[1].C)} newton per meter.${stil ? '' : ` Trillingstijden ${k(P[0].T)} en ${k(P[1].T)} seconde.`}`, legenda: []};
  },
  slinger(B) {
    const T = Tslinger(B.l, B.g), W = venster(T), x = 88, y0 = 30, L = 118 * B.l, h = B.hoek * Math.PI / 180, A = B.l * h * 100, sch = 84 / A, hoek = t => h * Math.cos(TAU * t / T), toonT = !B.open || B.klaar, w = n => B.open && B.weg === n;
    return {vast: plafond(x, y0) + even(x, x, 0).replace(/M.*?"/, `M${x} ${y0}L${x} ${f(Math.min(290, y0 + L + 26))}"`) + assen({naam: 'u langs de boog'}) + tx(6, 316, `ℓ = ${w('l') ? '?' : k(B.l) + ' m'} · g = ${w('g') ? '?' : k(B.g) + ' m/s²'}`, 'start', 15) + (toonT ? tx(466, 316, `T = ${k(T)} s`, 'end', 15) : ''),
      los: t => { const a = hoek(t), X = x + L * Math.sin(a), Y = y0 + L * Math.cos(a); return lijn([[x, y0], [X, Y]], INKT, 2.2) + bol(X, Y, B.r || 13, LICHT) + spoor(t, W, s => A * Math.cos(TAU * s / T), sch); }, eind: W * .72,
      label: `Een slinger${w('l') ? '' : ` van ${k(B.l)} meter`} met een uitwijking van ${k(B.hoek)} graden.${toonT ? ` De trillingstijd is ${k(T)} seconde.` : ''}`, legenda: []};
  },
  duoslinger(B) {
    const P = [[B.a, 66, LICHT, VAK], [B.b, 168, LUCHT, BLAUW]].map(([q, x, c, d]) => ({...q, x, c, d, T: Tslinger(q.l)})), stil = B.open && !B.klaar, W = venster(Math.max(...P.map(q => q.T))), g = {x0: 246, x1: 466}, y0 = 28;
    const los = t => P.map(q => { const h = q.hoek * Math.PI / 180, a = h * Math.cos(TAU * t / q.T), L = 112 * q.l, r = 9 + 5 * q.m; return lijn([[q.x, y0], [q.x + L * Math.sin(a), y0 + L * Math.cos(a)]], INKT, 2.2) + bol(q.x + L * Math.sin(a), y0 + L * Math.cos(a), r, q.c) + (stil ? '' : spoor(t, W, s => q.hoek * Math.cos(TAU * s / q.T), 9, {...g, kleur: q.d, tik: q === P[0]})); }).join('');
    return {vast: P.map(q => plafond(q.x, y0, 60) + tx(q.x, 292, `${k(q.l)} m · ${k(q.m)} kg`, 'middle', 14) + tx(q.x, 312, `hoek ${k(q.hoek)}°`, 'middle', 14) + (stil ? '' : tx(q === P[0] ? 305 : 415, 312, `T = ${k(q.T)} s`, 'middle', 15, q.d))).join('') + (stil ? los(0) + tx(356, 150, 'Voorspel eerst.', 'middle', 16, '#4a5568') : assen({...g, naam: 'hoek'})), ...(stil ? {} : {los, eind: W * .9}), label: `Twee slingers van ${k(P[0].l)} en ${k(P[1].l)} meter.${stil ? '' : ` Trillingstijden ${k(P[0].T)} en ${k(P[1].T)} seconde.`}`, legenda: []};
  },
  fase(B) {
    const W = venster(B.T), A = B.A || 4, sch = 20, m = GR.y, g = {x0: 214, x1: 466}, P = [[56, 0, LICHT, VAK, '1'], [142, -B.d, LUCHT, BLAUW, '2']], toon = !B.open || B.klaar, X = s => g.x0 + (g.x1 - g.x0) * s / W;
    return {vast: P.map(([x]) => plafond(x, 26, 56)).join('') + even(20, g.x0, m) + assen(g) + (toon ? tx(466, 316, `Δφ = ${k(B.d)}`, 'end', 16) + (B.d > .02 ? maat(X(B.T), 282, X(B.T * (1 + B.d)), 282) + lijn([[X(B.T), m], [X(B.T), 282]], GRIJS, 1.3, stip) + lijn([[X(B.T * (1 + B.d)), m], [X(B.T * (1 + B.d)), 282]], GRIJS, 1.3, stip) + tx(X(B.T * (1 + B.d)) + 10, 288, `Δt = ${k(B.d * B.T)} s`, 'start', 15) : '') : '') + tx(6, 316, `T = ${k(B.T)} s`, 'start', 15),
      los: t => P.map(([x, q, c, d, n], i) => { const u = s => uitwijking(s, A, B.T, q), y = m - sch * u(t); return veer(x, 26, y - blokTop(200), 9) + blok(x, y, 200, n, c) + spoor(t, W, u, sch, {...g, kleur: d, tik: !i}); }).join(''), eind: W * .95,
      label: `Twee massa’s trillen met een trillingstijd van ${k(B.T)} seconde.${toon ? ` Massa 2 loopt ${k(B.d)} trilling achter.` : ''}`, legenda: [[VAK, 'massa 1'], [BLAUW, 'massa 2']]};
  },
  cirkel(B) {
    const x = 98, m = GR.y, R = 70, mx = 198, g = {x0: 236, x1: 466}, W = venster(B.T), sch = R / (B.A || 4), wijs = !B.open || B.wijzer, massa = !B.open || B.klaar, nu = B.stil ? () => B.fase : t => t / B.T % 1;
    const punt = q => [x + R * Math.cos(TAU * q), m - R * Math.sin(TAU * q)], boog = q => { const n = Math.max(2, Math.ceil(q * 40)); return lijn(Array.from({length: n + 1}, (_, i) => [x + 26 * Math.cos(TAU * q * i / n), m - 26 * Math.sin(TAU * q * i / n)]), BLAUW, 4); };
    const teken_ = (q, t) => { const [X, Y] = punt(q); return (wijs ? boog(q) + lijn([[x, m], [X, Y]], BLAUW, 3) + bol(X, Y, 7, BLAUW) : '') + (massa ? lijn([[X, Y], [mx, Y]], GRIJS, 1.4, 'stroke-dasharray="2 5"') + blok(mx, Y, 100) : '') + (t == null ? '' : spoor(t, W, s => uitwijking(s, B.A || 4, B.T), sch, g)); };
    const vast = `<circle cx="${x}" cy="${m}" r="${R}" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + [[0, '0', 14, 5, 'start'], [.25, '¼', 0, -8, 'middle'], [.5, '½', -10, 5, 'end'], [.75, '¾', 0, 20, 'middle']].map(([q, t, dx, dy, a]) => { const [X, Y] = punt(q); return lijn([[X * .92 + x * .08, Y * .92 + m * .08], [X, Y]], INKT, 2) + tx(X + dx * .8, Y + dy, t, a, 16); }).join('') + even(mx - 34, g.x0, m) + (B.stil ? '' : assen(g)) + tx(6, 316, `T = ${k(B.T)} s`, 'start', 15);
    return {vast: vast + (B.stil ? teken_(B.fase) + (wijs ? tx(350, 130, `gereduceerde fase ${k(B.fase)}`, 'middle', 15, BLAUW) : tx(350, 160, 'Waar staat de wijzer?', 'middle', 16, '#4a5568')) : ''), ...(B.stil ? {} : {los: t => teken_(nu(t), t) + tx(466, 316, `gereduceerde fase ${k(Math.floor(nu(t) * 100) / 100)}`, 'end', 15, BLAUW), eind: W * .62}),
      label: `Een wijzer draait één ronde per trilling. De hoogte van de punt is de uitwijking van de massa.${B.stil && wijs ? ` De gereduceerde fase is ${k(B.fase)}.` : ''}`, legenda: [[BLAUW, 'fase']]};
  },
  energie(B) {
    const {T, A, d} = B, W = d ? 8 * Math.ceil(T) / 2 : venster(T), x0 = 60, xm = 250, sch = Math.min(12, 100 / A), y = 62, g = {x0: 178, x1: 466, y: 288}, w = TAU / T, u = t => gedempt(t, A, T, d), v = t => (u(t + 1e-4) - u(t - 1e-4)) / 2e-4 / w, pot = t => (u(t) / A) ** 2, kin = t => (v(t) / A) ** 2;
    return {vast: lijn([[x0, 30], [x0, 90]], INKT, 5) + lijn([[x0, 92], [466, 92]], INKT, 3) + lijn([[xm, 98], [xm, 108]], INKT, 2) + tx(xm, 124, 'evenwicht', 'middle', 14, '#4a5568') + lijn([[30, 288], [150, 288]], INKT, 2) + tx(60, 308, 'kinetisch', 'middle', 14, BLAUW) + tx(122, 308, 'veer', 'middle', 14, VAK) + lijn([[g.x0, 146], [g.x0, 288]], INKT, 2) + lijn([[g.x0, 288], [472, 288]], INKT, 2) + tx(g.x0 + 8, 146, 'E', 'start', 15) + tx(472, 281, 't (s)', 'end', 14),
      los: t => { const X = xm + sch * u(t), s = 1 / 118; return veerH(y, x0, X - 26) + `<rect x="${f(X - 26)}" y="36" width="52" height="54" rx="4" fill="${LICHT}" stroke="${INKT}" stroke-width="2.4"/>` + pijl(X, 24, 46 * v(t) / A, 0, BLAUW, 4) + [[60, kin(t), BLAUW], [122, pot(t), VAK]].map(([q, e, c]) => `<rect x="${q - 20}" y="${f(288 - 118 * e)}" width="40" height="${f(118 * e)}" fill="${c}"/>`).join('') + lijn([[34, 288 - 118 * (kin(t) + pot(t))], [148, 288 - 118 * (kin(t) + pot(t))]], GROEN, 3) + spoor(t, W, q => kin(q) + pot(q), 118, {...g, kleur: GROEN, onder: 20}) + spoor(t, W, kin, 118, {...g, kleur: BLAUW, tik: false}) + spoor(t, W, pot, 118, {...g, kleur: VAK, tik: false}); }, eind: W * .98,
      label: `Een blok trilt heen en weer aan een veer. De energie wisselt tussen kinetische energie en veerenergie.${d ? ' Door wrijving neemt de totale energie af.' : ' De som blijft gelijk.'}`, legenda: [[BLAUW, 'kinetische energie'], [VAK, 'veerenergie'], [GROEN, 'samen']]};
  },
  demping(B) {
    const {T, A, d} = B, W = 8, sch = 88 / A, x = 78, m = GR.y, u = t => gedempt(t % 16, A, T, d);
    return {vast: plafond(x, 26) + even(28, GR.x0, m) + assen() + tx(466, 316, `T = ${k(T)} s, steeds gelijk`, 'end', 15), los: t => { const y = m - sch * u(t); return koppel(x, y) + veer(x, 26, y - blokTop(250)) + blok(x, y, 250) + spoor(t % 16, W, u, sch); }, eind: 7.8, label: 'Een gedempte trilling: de amplitude wordt steeds kleiner, de trillingstijd blijft gelijk.', legenda: []};
  },
  resonantie(B) {
    const {f: fr, f0, d, a} = B, dicht = B.dicht && B.open, top = respons(f0, f0, d, a).A, sch = Math.min(10, 62 / top), x = 78, m = 176, y0 = 52, W = 10, g = {x0: 178, x1: 466, y: 100}, u = t => gedwongen(t % 40, fr, f0, d, a), hand = t => a * Math.sin(TAU * fr * t), kn = {x0: 178, x1: 466, y: 300}, X = q => kn.x0 + (kn.x1 - kn.x0) * q / (3 * f0), Y = A => kn.y - 88 * A / top;
    const greep = y => `<rect x="${x - 34}" y="${f(y - 9)}" width="68" height="12" rx="5" fill="${LUCHT}" stroke="${INKT}" stroke-width="2.2"/>`, mech = t => { const yh = y0 - sch * hand(t), y = m - sch * u(t); return greep(yh) + veer(x, yh + 3, y - blokTop(250)) + blok(x, y, 250); };
    const boven = lijn([[x + 48, y0 - 16], [x + 48, y0 + 16]], GRIJS, 2) + pijl(x + 48, y0, 0, -18, BLAUW, 2.5) + pijl(x + 48, y0, 0, 18, BLAUW, 2.5) + even(28, dicht ? 128 : g.x0, m) + tx(6, 300, `hand ${k(fr)} Hz`, 'start', 14) + tx(6, 320, `eigen ${k(f0)} Hz`, 'start', 14);
    if (dicht) return {vast: boven + mech(0) + tx(330, 160, 'Voorspel eerst.', 'middle', 16, '#4a5568'), label: `Een hand beweegt met ${k(fr)} hertz. De eigenfrequentie is ${k(f0)} hertz.`, legenda: [[BLAUW, 'beweging van de hand']]};
    const p = Array.from({length: 121}, (_, i) => 3 * f0 * i / 120).map(q => [X(q), Y(respons(q || .001, f0, d, a).A)]);
    return {vast: boven + assen({...g, h: 74, naam: 'u'}) + lijn([[kn.x0, 206], [kn.x0, kn.y], [kn.x1 + 6, kn.y]], INKT, 2) + tx(kn.x0 + 8, 214, 'amplitude', 'start', 14) + tx(kn.x1 + 6, 322, 'frequentie van de hand', 'end', 14) + lijn(p, VAK, 3) + lijn([[X(f0), 210], [X(f0), kn.y]], GRIJS, 1.5, stip) + tx(X(f0), 320, 'f₀', 'middle', 15) + bol(X(fr), Y(respons(fr, f0, d, a).A), 7, BLAUW),
      los: t => mech(t) + spoor(t % 40, W, hand, sch, {...g, kleur: BLAUW, onder: 18, tik: true}) + spoor(t % 40, W, u, sch, {...g, tik: false}), eind: 9.9,
      label: `Een hand beweegt met ${k(fr)} hertz. De massa krijgt een amplitude van ${k(respons(fr, f0, d, a).A)} centimeter. De eigenfrequentie is ${k(f0)} hertz.`, legenda: [[VAK, 'massa'], [BLAUW, 'hand']]};
  },
  ribbels(B) {
    const dicht = B.open && !B.klaar, afst = 120, rijdt = t => dicht ? 0 : (t * B.v / B.s) % 1, fr = B.v / B.s, a = 5, u = t => gedwongen(t % 30, fr, B.f0, 1.1, a), y = 232;
    const weg = o => { const p = []; for (let X = 0; X <= 480; X += 4) { const q = ((X + o * afst) % afst + afst) % afst - afst / 2; p.push([X, y - 11 * Math.exp(-((q / 11) ** 2))]); } return `<path d="M0 330L${p.map(q => q.map(f).join(' ')).join('L')}L480 330Z" fill="#e5e8ee" stroke="${INKT}" stroke-width="2.4"/>`; };
    const hoogte = (X, o) => { const q = ((X + o * afst) % afst + afst) % afst - afst / 2; return y - 11 * Math.exp(-((q / 11) ** 2)); };
    const auto = t => { const o = rijdt(t), yb = 176 - klem(dicht ? 0 : u(t), -26, 26), W = [180, 300]; return weg(o) + W.map(X => { const wy = hoogte(X, o) - 19; return veer(X, yb + 6, wy, 8, 2.2, 7) + `<circle cx="${X}" cy="${f(wy)}" r="19" fill="${INKT}"/><circle cx="${X}" cy="${f(wy)}" r="8" fill="#e5e8ee"/>`; }).join('') + `<path d="M134 ${f(yb + 8)}V${f(yb - 22)}Q136 ${f(yb - 30)} 146 ${f(yb - 31)}L178 ${f(yb - 34)}L206 ${f(yb - 66)}H278L304 ${f(yb - 33)}L338 ${f(yb - 28)}Q348 ${f(yb - 26)} 348 ${f(yb - 14)}V${f(yb + 8)}Z" fill="${LICHT}" stroke="${INKT}" stroke-width="2.6" stroke-linejoin="round"/><path d="M190 ${f(yb - 34)}L211 ${f(yb - 58)}H238V${f(yb - 34)}ZM246 ${f(yb - 34)}V${f(yb - 58)}H273L291 ${f(yb - 34)}Z" fill="#fff" stroke="${INKT}" stroke-width="2"/>`; };
    const maten = maat(180, 268, 300, 268) + tx(240, 290, `${k(B.s)} m`, 'middle', 16) + tx(10, 28, `eigenfrequentie ${k(B.f0)} Hz`, 'start', 15) + (dicht ? tx(470, 28, 'v = ?', 'end', 16) : tx(470, 28, `v = ${k(B.v)} m/s = ${k(3.6 * B.v)} km/h`, 'end', 15) + tx(470, 50, `${k(fr)} ribbels per seconde`, 'end', 15));
    return {vast: dicht ? auto(0) + maten : '', ...(dicht ? {} : {los: t => auto(t) + maten, eind: 4.2}), label: `Een auto rijdt over ribbels die ${k(B.s)} meter uit elkaar liggen.${dicht ? '' : ` Bij ${k(B.v)} meter per seconde zijn dat ${k(fr)} ribbels per seconde.`}`, legenda: []};
  }
};
export const teken = B => S[B.scene](B);
export const SCENES = Object.keys(S);
