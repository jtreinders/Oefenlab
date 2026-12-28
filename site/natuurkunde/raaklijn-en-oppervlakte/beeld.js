/* Raaklijn en oppervlakte – het beeld. Geen DOM. Alle waarden komen uit kern.js; de lijnen zijn dus echt berekend. */
import {komma as k, V, A, S, eind, G} from './kern.js';
import {INKT, VAK, BLAUW, GRIJS, GROEN, LICHT, ZACHT, f, klem, tx, lijn, stip, bol, maat, stap} from '../../gedeeld/tekenbouw.js';
import {voertuigDefs, teken as voertuig, wielHoek, MATEN} from '../../gedeeld/voertuigen.js';
const reeks = (n, fn) => Array.from({length: n}, (_, i) => fn(i));
/** Assenstelsel met rooster. Geeft de tekst en de omrekening naar punten in beeld. */
function assen({x0 = 62, x1 = 462, y0, y1, T, M, ny = 6, nx = 8, naam, kleur = INKT, t = true}) {
  const dt = stap(T, nx), dy = stap(M, ny), H = Math.ceil(M / dy - 1e-9) * dy, X = q => x0 + (x1 - x0) * q / T, Y = q => y1 - (y1 - y0) * q / H;
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#fff"/>`;
  for (let i = 0; i * dt <= T + 1e-9; i++) s += lijn([[X(i * dt), y0], [X(i * dt), y1]], '#dfe5ee', 1) + (t ? tx(X(i * dt), y1 + 17, k(i * dt), 'middle', 13, ZACHT) : '');
  for (let i = 0; i * dy <= H + 1e-9; i++) s += lijn([[x0, Y(i * dy)], [x1, Y(i * dy)]], '#dfe5ee', 1) + tx(x0 - 7, Y(i * dy) + 5, k(i * dy), 'end', 13, ZACHT);
  return {s: s + lijn([[x0, y0 - 6], [x0, y1], [x1 + 6, y1]], INKT, 2) + tx(6, y0 - 9, naam, 'start', 14, kleur) + (t ? tx(x1 + 8, y1 + 34, 't (s)', 'end', 14) : ''), X, Y, H, x0, x1, y0, y1};
}
const kromme = (g, fn, a, b, c = VAK, w = 3.5) => { const n = Math.max(2, Math.round(90 * (b - a) / (b || 1))); return lijn(reeks(n + 1, i => { const t = a + (b - a) * i / n; return [g.X(t), g.Y(fn(t))]; }), c, w); };
const vlak = (g, m, a, b, c = LICHT) => { if (b - a < 1e-6) return ''; const n = 60, p = reeks(n + 1, i => { const t = a + (b - a) * i / n; return `${f(g.X(t))} ${f(g.Y(V(m, t)))}`; }); return `<path d="M${f(g.X(a))} ${f(g.Y(0))}L${p.join('L')}L${f(g.X(b))} ${f(g.Y(0))}Z" fill="${c}" opacity=".6"/>`; };
/** Rechte door (t0, y0) met steilheid a, afgeknipt op het assenstelsel. */
function recht(g, t0, y0, a, T) { let t1 = 0, t2 = T; if (Math.abs(a) > 1e-9) { const u = [(0 - y0) / a + t0, (g.H - y0) / a + t0].sort((p, q) => p - q); t1 = Math.max(t1, u[0]); t2 = Math.min(t2, u[1]); } return [[t1, y0 + a * (t1 - t0)], [t2, y0 + a * (t2 - t0)]]; }
/** Weg met een auto; q is het deel van de rit dat al is afgelegd (0 tot 1). De weg is niet op de schaal van de auto. */
const weg = (q, s, y = 46) => { const x = 74 + 360 * klem(q, 0, 1); return lijn([[20, y], [468, y]], GRIJS, 3) + voertuig('auto', {x, y, schaal: .42, wiel: wielHoek(s, MATEN.auto?.wiel || .3)}); };
const trede = (g, a, b, sa, sb, dt, ds) => lijn([[g.X(a), g.Y(sa)], [g.X(b), g.Y(sa)], [g.X(b), g.Y(sb)]], GROEN, 2.5) + tx(g.X(a) * .35 + g.X(b) * .65, g.Y(sa) - 8, dt, 'middle', 14, GROEN) + tx(g.X(b) + (g.X(b) > 400 ? -8 : 8), (g.Y(sa) + g.Y(sb)) / 2 + 5, ds, g.X(b) > 400 ? 'end' : 'start', 14, GROEN);

const Sc = {
  /* Eén diagram met een snijlijn (snij) of raaklijn (P). */
  raak(B) {
    const {m} = B, T = B.T || eind(m), st = B.g === 'st', fn = st ? t => S(m, t) : t => V(m, t), M = Math.max(...reeks(60, i => fn(T * (i + 1) / 60)), .1), g = assen({y0: 78, y1: 282, T, M, naam: st ? 's (m)' : 'v (m/s)'}), af = !B.open || B.klaar, u1 = st ? 'm' : 'm/s', toon = !B.dicht;
    let vast = voertuigDefs() + g.s + kromme(g, fn, 0, T);
    if (B.delen) vast += [1, 2].map(i => lijn([[g.X(3 * i), g.y0], [g.X(3 * i), g.y1]], INKT, 1.6, stip)).join('') + ['A', 'B', 'C'].map((q, i) => tx(g.X(3 * i + 1.5), g.y0 - 5, q, 'middle', 17, BLAUW)).join('');
    if (B.snij) { const [a, b] = B.snij, sa = fn(a), sb = fn(b); if (toon) { const [p, q] = recht(g, a, sa, (sb - sa) / (b - a), T); vast += lijn([[g.X(p[0]), g.Y(p[1])], [g.X(q[0]), g.Y(q[1])]], BLAUW, 2.5) + trede(g, a, b, sa, sb, `${k(b - a)} s`, af ? `${k(Math.abs(sb - sa))} ${u1}` : '?'); } vast += bol(g.X(a), g.Y(sa), 5, BLAUW) + bol(g.X(b), g.Y(sb), 5, BLAUW); }
    const raaklijn = (P, met) => { const a = st ? V(m, P) : A(m, P), [p, q] = recht(g, P, fn(P), a, T); return lijn([[g.X(p[0]), g.Y(p[1])], [g.X(q[0]), g.Y(q[1])]], BLAUW, 2.8) + (met && Math.abs(q[1] - p[1]) > .02 * g.H ? trede(g, p[0], q[0], p[1], q[1], `${k(q[0] - p[0])} s`, `${k(Math.abs(q[1] - p[1]))} ${u1}`) : ''); };
    if (B.P != null) { if (toon) vast += raaklijn(B.P, af); vast += lijn([[g.X(B.P), g.y1], [g.X(B.P), g.Y(fn(B.P))]], INKT, 1.6, stip) + bol(g.X(B.P), g.Y(fn(B.P)), 5.5, BLAUW); }
    if (B.rond) { const los = t => { const u = t % (T + 1.5) * 1, q = Math.min(u * T / (T || 1), T); return weg(S(m, q) / (S(m, T) || 1), S(m, q)) + raaklijn(q) + bol(g.X(q), g.Y(fn(q)), 5.5, BLAUW) + tx(466, 72, `${st ? 'v' : 'a'} = ${k(Math.round((st ? V(m, q) : A(m, q)) * 10) / 10)} ${st ? 'm/s' : 'm/s²'}`, 'end', 16, BLAUW); }; return {vast, los, eind: T * .55, label: `Het (${B.g[0]},t)-diagram. De raaklijn draait mee met de beweging.`, legenda: [[VAK, `(${B.g[0]},t)-lijn`], [BLAUW, 'raaklijn']]}; }
    const los = t => { const q = Math.min(t % (T + 1.5), T); return weg(S(m, q) / (S(m, T) || 1), S(m, q)) + `<circle cx="${f(g.X(q))}" cy="${f(g.Y(fn(q)))}" r="5" fill="#fff" stroke="${VAK}" stroke-width="3"/>`; };
    return {vast, los, eind: 0, label: `Het (${B.g[0]},t)-diagram van een beweging van ${k(T)} seconden.${B.P != null ? ` Punt op t = ${k(B.P)} s${toon ? ' met de raaklijn' : ''}.` : ''}`, legenda: [[VAK, `(${B.g[0]},t)-lijn`], ...(toon && B.snij ? [[BLAUW, 'snijlijn']] : toon && B.P != null ? [[BLAUW, 'raaklijn']] : [])]};
  },
  /* (v,t)-diagram met de oppervlakte, die meegroeit met de rit. */
  opp(B) {
    const {m} = B, T = eind(m), M = Math.max(...reeks(60, i => V(m, T * i / 59))), g = assen({y0: 78, y1: 282, T, M, naam: 'v (m/s)'}), K = m.k || [], af = !B.open || !B.dicht, val = Math.abs((V(m, T) - V(m, 0)) / T - G) < 1e-6;
    let vast = voertuigDefs() + g.s, na = kromme(g, t => V(m, t), 0, T); if (B.deel && !af) vast += vlak(g, m, 0, K[1][0]);
    if (af) { vast += vlak(g, m, 0, T, '#fbe3d6'); K.slice(1).forEach(([b, w], i) => { const [a, v] = K[i], o = (v + w) / 2 * (b - a); if (i) na += lijn([[g.X(a), g.y1], [g.X(a), g.Y(v)]], VAK, 1.8, stip); if (g.X(b) - g.X(a) > 40) na += tx(g.X(v < w ? a + (b - a) * .64 : v > w ? a + (b - a) * .36 : (a + b) / 2), g.Y(Math.max(v, w) * .3) + 5, `${k(o)} m`, 'middle', 15); }); }
    vast += na;
    if (B.dicht) return {vast: vast + (val ? '' : weg(0, 0)), label: `Het (v,t)-diagram van een beweging van ${k(T)} seconden.`, legenda: [[VAK, '(v,t)-lijn']]};
    const steen = q => { const y = 14 + 46 * S(m, q) / S(m, T); return bol(240, y, 7, GRIJS) + lijn([[190, 68], [290, 68]], GRIJS, 3); };
    const los = t => { const q = Math.min(t % (T + 1.5), T); return (val ? steen(q) : weg(S(m, q) / S(m, T), S(m, q))) + `<g style="mix-blend-mode:multiply">${vlak(g, m, 0, q)}</g>` + bol(g.X(q), g.Y(V(m, q)), 5.5, VAK) + tx(466, 72, `s = ${k(Math.round(S(m, q) * 10) / 10)} m`, 'end', 16); };
    return {vast, los, eind: T, label: `Het (v,t)-diagram. De oppervlakte onder de lijn is ${k(S(m, T))} meter.`, legenda: [[VAK, '(v,t)-lijn'], [LICHT, 'oppervlakte = afstand']]};
  },
  /* Beide diagrammen onder elkaar. */
  koppel(B) {
    const {m} = B, T = eind(m), g1 = assen({y0: 24, y1: 146, T, M: Math.max(S(m, T), 1), naam: 's (m)', ny: 4, t: false}), g2 = assen({y0: 182, y1: 290, T, M: Math.max(...reeks(40, i => V(m, T * i / 39)), 1), naam: 'v (m/s)', ny: 4});
    const vast = g1.s + kromme(g1, t => S(m, t), 0, T) + g2.s + kromme(g2, t => V(m, t), 0, T, BLAUW);
    const los = t => { const q = Math.min(t % (T + 1.5), T), [p, r] = recht(g1, q, S(m, q), V(m, q), T), d = T * .13, a = Math.max(p[0], q - d), b = Math.min(r[0], q + d), y = u => S(m, q) + V(m, q) * (u - q); return vlak(g2, m, 0, q) + lijn([[g1.X(q), g1.y0], [g1.X(q), g2.y1]], ZACHT, 1.4, stip) + lijn([[g1.X(a), g1.Y(y(a))], [g1.X(b), g1.Y(y(b))]], BLAUW, 5) + bol(g1.X(q), g1.Y(S(m, q)), 5, VAK) + bol(g2.X(q), g2.Y(V(m, q)), 5, BLAUW) + tx(466, 18, `s = ${k(Math.round(S(m, q)))} m`, 'end', 15, VAK) + tx(466, 174, `v = ${k(Math.round(V(m, q) * 10) / 10)} m/s`, 'end', 15, BLAUW); };
    return {vast, los, eind: T * .6, label: 'Boven het (s,t)-diagram, onder het (v,t)-diagram van dezelfde beweging. De steilheid boven is de hoogte onder.', legenda: [[VAK, '(s,t)-lijn'], [BLAUW, '(v,t)-lijn en steilheid'], [LICHT, 'oppervlakte = afstand']]};
  },
  /* Beeldjes uit een film met een meterstok. */
  film(B) {
    const sch = 1.45, x0 = 78, d = B.d * sch, px = B.px * sch, y = 158, af = !B.open || !B.dicht, n = B.n;
    let vast = `<rect x="30" y="30" width="420" height="232" rx="8" fill="#eef4fb" stroke="${INKT}" stroke-width="3"/>` + reeks(12, i => `<rect x="${40 + i * 34}" y="${36}" width="18" height="9" rx="2" fill="${INKT}"/><rect x="${40 + i * 34}" y="247" width="18" height="9" rx="2" fill="${INKT}"/>`).join('') + `<path d="M34 ${y + 14}H446V240H34Z" fill="#dfe8d8"/>` + `<rect x="${x0}" y="${y + 30}" width="${f(px)}" height="13" fill="#f6d77a" stroke="${INKT}" stroke-width="1.6"/>` + reeks(9, i => lijn([[x0 + px * (i + 1) / 10, y + 30], [x0 + px * (i + 1) / 10, y + 36]], INKT, 1.2)).join('') + tx(x0 + px / 2, y + 62, `1,00 m = ${B.px} px`, 'middle', 15);
    vast += maat(x0, 118, x0 + d, 118) + tx(x0 + d / 2, 106, `${B.d} px`, 'middle', 15, VAK) + tx(40, 288, `${B.fps} beeldjes per seconde`, 'start', 15) + (af ? tx(466, 312, `v = ${k(B.d / B.px / (B.n / B.fps))} m/s`, 'end', 16, VAK) : '');
    const los = t => { const b = Math.floor(t * 2) % (n + 3), i = Math.min(b, n); return reeks(i, j => `<circle cx="${f(x0 + d * j / n)}" cy="${y}" r="13" fill="${LICHT}" opacity=".45"/>`).join('') + `<circle cx="${f(x0 + d * i / n)}" cy="${y}" r="13" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + lijn([[x0 + d * i / n - 5, y], [x0 + d * i / n + 5, y]], '#fff', 2) + lijn([[x0 + d * i / n, y - 5], [x0 + d * i / n, y + 5]], '#fff', 2) + tx(436, 70, `beeldje ${i}`, 'end', 15); };
    return {vast, los, eind: n / 2 + .1, label: `Beeldjes uit een film. Een meterstok is ${B.px} pixels lang. De bal schuift ${B.d} pixels op in ${n} beeldjes.`, legenda: [[VAK, 'bal']]};
  }
};
export const SCENES = Object.keys(Sc);
export const teken = B => Sc[B.scene](B);
