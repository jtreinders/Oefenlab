/* Kinetische gastheorie – het beeld. Geen DOM. Snelheden en weglengtes komen uit kern.js. */
import {GAS, R, vrms, vgem, vtop, dichtheid, snelheden, weglengte, komma} from './kern.js';
import {INKT, VAK, BLAUW, GRIJS, LICHT, LUCHT, ZACHT, GEEL, GLAS, f, klem, tx, lijn, stip, bol, pijl, vlak, krom, vul, gas, reeks, toeval, kaats} from '../thermobeeld.js';
const k = x => komma(Math.round(x)), FASE = 1 / 420;   // een molecuul van 420 m/s legt in 1 s ongeveer 110 px af
const S = {
  vat(B) {
    const {gas: g, T, V = 20, tweede} = B, n = 32, h = 190, b = klem(V / (V > 30 ? 40 : 30), .2, 1) * 200, x = 24, y = 60, v = snelheden(g, T, n), v2 = tweede && snelheden(tweede, T, n), a = !B.dicht || !B.open, maxv = 2600, r = tweede ? 3.5 : 4, G = GAS[g];
    const lijst = tweede ? [[g, v.filter((_, i) => i % 2), G.c], [tweede, v2.filter((_, i) => i % 2), GAS[tweede].c]] : [[g, v, G.c]];
    let vast = `<rect x="${x}" y="${y}" width="${f(b)}" height="${h}" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + tx(x, 40, `${G.s}${tweede ? ' en ' + GAS[tweede].s : ''}, ${k(T)} K`, 'start', 16) + tx(x + b / 2, y + h + 24, `${komma(V)} L`, 'middle', 14);
    if (a) {
      const top = Math.max(...lijst.map(([q]) => vtop(q, T))), X = top * 2.9, Y = Math.max(...lijst.map(([q]) => dichtheid(q, T, vtop(q, T)))) * 1000 * 1.12, d = vlak({x0: 276, x1: 462, y0: 70, y1: 250, X: [0, X], Y: [0, Y], nx: 3, ny: 3, naamx: 'snelheid (m/s)', naamy: 'kansdichtheid (10⁻³ s/m)'});
      vast += d.s;
      for (const [q, L, c] of lijst) { const w = X / 14; vast += reeks(14, i => { const m = L.filter(s => s >= i * w && s < (i + 1) * w).length / L.length / w * 1000; return m ? `<rect x="${f(d.px(i * w) + 1)}" y="${f(d.py(Math.min(m, Y)))}" width="${f(d.px(w) - d.x0 - 2)}" height="${f(d.y1 - d.py(Math.min(m, Y)))}" fill="${c}" opacity=".55" stroke="${GRIJS}"/>` : ''; }).join('') + lijn(krom(d, s => dichtheid(q, T, s) * 1000, 0, X), tweede && q === tweede ? BLAUW : VAK, 2.6, tweede && q === tweede ? stip : ''); }
    }
    return {vast, los: t => lijst.map(([q, L, c], j) => gas(L.length, x + 2, y + 2, b - 4, h - 4, t * FASE, {r: r + (tweede && j ? 1.5 : 0), c, snel: i => L[i], id: j * 200})).join(''), label: `Moleculen ${G.n}${tweede ? ` en ${GAS[tweede].n}` : ''} bij ${k(T)} kelvin botsen in een vat.${a ? ' Rechts staat hoe vaak elke snelheid voorkomt.' : ''}`, legenda: lijst.map(([q, , c]) => [c, GAS[q].n])};
  },
  botsing(B) {
    const x = 60, b = 330, y = 70, h = 150, T = 3.2;
    const vast = `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="#fff" stroke="${INKT}" stroke-width="3"/><rect x="${x + b}" y="${y}" width="12" height="${h}" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/>` + lijn([[x, y + h + 20], [x + b, y + h + 20]], INKT, 1.8) + lijn([[x, y + h + 14], [x, y + h + 26]], INKT, 1.8) + lijn([[x + b, y + h + 14], [x + b, y + h + 26]], INKT, 1.8) + tx(x + b / 2, y + h + 40, 'L', 'middle', 16) + tx(x, 40, 'Eén molecuul tussen twee wanden', 'start', 16) + tx(240, 306, 'kracht = 2·m·v : (2·L/v) = m·v²/L', 'middle', 17);
    const los = t => { const u = (t % T) / T * 2, q = u < 1 ? u : 2 - u, X = x + 14 + (b - 28) * q, na = t % T - T / 2; return bol(X, y + 75, 12, LUCHT) + pijl(X, y + 75, u < 1 ? 56 : -56, 0, VAK, 5) + tx(X, y + 48, u < 1 ? 'm·v' : '−m·v', 'middle', 15, VAK) + (na >= 0 && na < .9 ? pijl(x + b + 12, y + 75, 52, 0, BLAUW, 6) + tx(x + b + 44, y + 52, '2·m·v', 'middle', 15, BLAUW) : ''); };
    return {vast, los, eind: T / 2 + .1, label: 'Een molecuul botst tegen de rechterwand en keert om. De impuls verandert met twee keer m keer v.', legenda: [[VAK, 'impuls van het molecuul'], [BLAUW, 'stoot op de wand']]};
  },
  verdeling(B) {
    const {gas: g, T, tweede: w} = B, L = [[g, T, VAK, ''], ...(w ? [[w.gas, w.T, BLAUW, stip]] : [])], merk = B.merk || (B.open ? [] : ['top', 'gem', 'rms']), X = Math.max(...L.map(([q, t]) => vtop(q, t))) * 2.7, Y = Math.max(...L.map(([q, t]) => dichtheid(q, t, vtop(q, t)))) * 1000 * 1.15, d = vlak({x0: 60, x1: 460, y0: 40, y1: 268, X: [0, X], Y: [0, Y], nx: 6, ny: 5, naamx: 'snelheid (m/s)', naamy: 'kansdichtheid (10⁻³ s/m)'}), fn = (q, t) => s => dichtheid(q, t, s) * 1000;
    let vast = d.s;
    if (B.grens) { const p = krom(d, fn(g, T), Math.min(B.grens, X), X); vast += vul([[d.px(Math.min(B.grens, X)), d.y1], ...p, [d.x1, d.y1]], LICHT); }
    L.forEach(([q, t, c, e], i) => { vast += lijn(krom(d, fn(q, t), 0, X, 140), c, 3.2, e); const v = vtop(q, t), nm = B.open && !B.namen ? 'AB'[i] : `${GAS[q].s}, ${k(t)} K`; if (!w && !B.open) vast += tx(460, 24, nm, 'end', 15, c); else if (w) vast += tx(d.px(v * 1.3) + 8, d.py(fn(q, t)(v * 1.3)) - 6, nm, 'start', 14, c); });
    if (!w) [['top', vtop, 'v_top', 0], ['gem', vgem, 'v_gem', 1], ['rms', vrms, 'v_rms', 2]].filter(m => merk.includes(m[0])).forEach(([, fv, n, i]) => { const v = fv(g, T), yt = d.y1 - 24 - i * 22; vast += lijn([[d.px(v), d.y1], [d.px(v), d.py(fn(g, T)(v))]], INKT, 2, i ? stip : '') + tx(d.px(X * .62), d.y0 + 20 + i * 20, `${n} = ${k(v)} m/s`, 'start', 14); });
    return {vast, label: `Snelheidsverdeling van ${L.map(([q, t]) => B.open && w && !B.namen ? 'een gas' : `${GAS[q].n} bij ${k(t)} kelvin`).join(' en ')}.`, legenda: w ? [] : [[VAK, 'verdeling'], ...(B.grens ? [[LICHT, `sneller dan ${k(B.grens)} m/s`]] : [])]};
  },
  vrij(B) {
    const {soort, T} = B, a = !B.dicht || !B.open, tr = B.tril || 0, E = .5 * 1.380649e-23 * T * 1e21, x = 120, y = 150, Lb = ['x', 'y', 'z', ...(soort > 1 ? ['draai 1', 'draai 2'] : [])], tempo = Math.sqrt(T / 300);
    const vast = `<rect x="20" y="44" width="200" height="212" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>` + tx(20, 32, soort > 1 ? 'twee atomen' : 'één atoom', 'start', 16) + (a ? tx(250, 32, 'gemiddelde energie (10⁻²¹ J)', 'start', 14) + Lb.map((n, i) => { const Y = 56 + i * 36, w = klem(E / 7, 0, 1) * 130; return tx(312, Y + 15, n, 'end', 14) + `<rect x="320" y="${Y}" width="${f(w)}" height="20" fill="${i < 3 ? LICHT : LUCHT}" stroke="${INKT}" stroke-width="1.5"/>` + tx(326 + w, Y + 15, komma(E), 'start', 13); }).join('') + tx(250, 262, `samen ${Lb.length} × ½·k·T`, 'start', 15) : '') + (a ? tx(250, 288, `C_V = ${Lb.length}/2·R = ${komma(Lb.length / 2 * R)} J/(mol·K)`, 'start', 14) : '');
    const los = t => { const s = t * tempo, X = 50 + 140 * kaats(.3 + s * .31), Y = 78 + 144 * kaats(.5 + s * .23), h = s * 1.9, kip = .45 + .55 * Math.abs(Math.cos(s * .8)), d = 17 * kip; if (soort === 1) return bol(X, Y, 15, LICHT); const dx = d * Math.cos(h), dy = d * Math.sin(h); return lijn([[X - dx, Y - dy], [X + dx, Y + dy]], INKT, 6) + bol(X - dx, Y - dy, 12, LICHT) + bol(X + dx, Y + dy, 12, LICHT); };
    return {vast, los, eind: 1, label: `${soort > 1 ? 'Een molecuul met twee atomen beweegt en draait' : 'Eén atoom beweegt'} in een vak.${a ? ` Elke vrijheidsgraad heeft gemiddeld ${komma(E)} maal tien tot de macht min 21 joule.` : ''}`, legenda: a ? [[LICHT, 'bewegen'], ...(soort > 1 ? [[LUCHT, 'draaien']] : [])] : []};
  },
  weg(B) {
    const {gas: g, T, p} = B, l = weglengte(GAS[g].d, T, p * 1e5) * 1e9, a = !B.dicht || !B.open, gem = klem(l * .55, 13, 190), x0 = 20, y0 = 48, b = 440, h = 216;
    /* Een vast toevallig pad: stukken met een exponentiële verdeling, gemiddeld gem px. Binnen het vak door te spiegelen. */
    const P = [[240, 150]], Q = []; let hoek = .7; for (let i = 0; i < 60; i++) { const s = Math.min(3.2, -Math.log(1 - .97 * toeval(i * 3 + 5))) * gem + 6, [X, Y] = P.at(-1); let j = 0, nx, ny; do { hoek += 1 + 4.2 * toeval(i * 7 + 2 + j * 13); nx = X + s * Math.cos(hoek); ny = Y + s * Math.sin(hoek); } while ((nx < x0 + 22 || nx > x0 + b - 22 || ny < y0 + 22 || ny > y0 + h - 22) && ++j < 40); P.push([klem(nx, x0 + 22, x0 + b - 22), klem(ny, y0 + 22, y0 + h - 22)]); const u = Math.hypot(P.at(-1)[0] - X, P.at(-1)[1] - Y) || 1; Q.push([P.at(-1)[0] + 14 * (P.at(-1)[0] - X) / u, P.at(-1)[1] + 14 * (P.at(-1)[1] - Y) / u]); }
    const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const vast = `<rect x="${x0}" y="${y0}" width="${b}" height="${h}" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + tx(x0, 34, `${GAS[g].s}, ${k(T)} K, ${komma(p)} bar`, 'start', 16) + (a ? tx(460, 34, `λ = ${komma(l)} nm`, 'end', 17, VAK) + tx(240, 300, 'De stukken zijn gemiddeld even lang als λ.', 'middle', 14) : '');
    const v = 95, duur = Math.min(cum.at(-1) / v, 14), los = t => { const s = (t % (duur + 1)) * v; let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; const u = klem((s - cum[i - 1]) / (cum[i] - cum[i - 1]), 0, 1), nu = [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]; return Q.slice(Math.max(0, i - 7), Math.min(Q.length, i + 2)).map(([X, Y]) => `<circle cx="${f(X)}" cy="${f(Y)}" r="7" fill="#dfe5ee" stroke="${GRIJS}" stroke-width="1.5"/>`).join('') + lijn([...P.slice(Math.max(0, i - 7), i), nu], LICHT, 2.5) + P.slice(Math.max(0, i - 7), i).map(q => `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="2.6" fill="${INKT}"/>`).join('') + bol(...nu, 7, VAK); };
    return {vast, los, eind: 4, label: `Eén molecuul botst steeds tegen andere moleculen en verandert van richting.${a ? ` De gemiddelde vrije weglengte is ${komma(l)} nanometer.` : ''}`, legenda: [[VAK, 'het gevolgde molecuul'], ['#dfe5ee', 'moleculen waar het tegen botst']]};
  }
};
export const SCENES = Object.keys(S);
export const teken = B => S[B.scene](B);
