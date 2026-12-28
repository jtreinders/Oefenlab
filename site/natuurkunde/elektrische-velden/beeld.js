/* Elektrische velden – het beeld. Geen DOM. Krachten, velden en banen komen uit kern.js.
   Plus is oranje, min is blauw; het teken staat er altijd bij. Snelle bewegingen zijn vertraagd. */
import {komma as k, macht, coulomb, veld, vNa, hangend, afbuiging, QE, ME, MP} from './kern.js';
import {INKT, VAK, BLAUW, GRIJS, GROEN, LICHT, LUCHT, ZACHT, TAU, f, klem, tx, lijn, stip, bol, pijl, maat} from '../../gedeeld/tekenbouw.js';
const reeks = (n, fn) => Array.from({length: n}, (_, i) => fn(i)), glad = x => { x = klem(x, 0, 1); return x * x * (3 - 2 * x); };
/** Lading: rondje met plus of min. */
const lad = (x, y, s, r = 8) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${s < 0 ? BLAUW : VAK}" stroke="#fff" stroke-width="1.2"/><path d="M${f(x - r * .55)} ${f(y)}h${f(r * 1.1)}${s < 0 ? '' : `M${f(x)} ${f(y - r * .55)}v${f(r * 1.1)}`}" stroke="#fff" stroke-width="2"/>`;
const vak = (x, y, b, h, c, rx = 6, e = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(b)}" height="${f(h)}" rx="${rx}" fill="${c}" stroke="${INKT}" stroke-width="2.4" ${e}/>`;
const PM = [[VAK, '+ positieve lading'], [BLAUW, '− elektron']];
const teken1 = s => s < 0 ? 'negatief' : 'positief';

const S = {
  /* Zes atomen in elk voorwerp: plus vast, min beweegt mee. Drie elektronen steken over tijdens het wrijven. */
  wrijven(B) {
    const D = 9, naarA = B.teken < 0, N = 8, over = 3, ax = 130, ay = 165, bx0 = 330;
    const atA = i => [ax - 45 + (i % 4) * 30, ay - 34 + Math.floor(i / 4) * 62], atB = i => [(i % 4) * 24 - 36, Math.floor(i / 4) * 62 - 32];
    const los = t => { const u = B.dicht ? 0 : t % D, w = u > .6 && u < 5 ? 1 : 0, bij = glad((u - .3) / .6) * (1 - glad((u - 5) / 1)), bx = bx0 - 112 * bij, by = ay + 26 * Math.sin(TAU * 1.1 * u) * w * bij;
      const A = [], Bq = []; let o = '';
      for (let i = 0; i < N; i++) { const [x, y] = atA(i); A.push([x, y]); const [p, q] = atB(i); Bq.push([bx + p, by + q]); }
      const plussen = A.map(([x, y]) => lad(x, y, 1)).join('') + Bq.map(([x, y]) => lad(x, y, 1)).join('');
      const rust = ([x, y]) => [x + 9, y + 14]; let e = '';
      for (let i = 0; i < N; i++) for (const kant of [0, 1]) { const van = rust(kant ? Bq[i] : A[i]); const weg = kant === (naarA ? 1 : 0) && i % 3 === 0; let [x, y] = van; if (weg) { const j = i / 3, g = glad((u - 1.3 - j * 1.1) / .7), doel = kant ? [ax + 52, ay - 40 + j * 40] : [bx - 52, by - 34 + j * 34]; x += (doel[0] - x) * g; y += (doel[1] - y) * g; } e += lad(x, y, -1, 6.5); }
      const na = u > 5, tek = s => s < 0 ? '−' : '+';
      o = `<ellipse cx="${ax}" cy="${ay}" rx="78" ry="88" fill="${LICHT}" opacity=".55" stroke="${INKT}" stroke-width="2.4"/>` + vak(bx - 62, by - 66, 124, 132, LUCHT, 14, 'fill-opacity=".55"') + plussen + e + (na ? tx(ax, 60, `${over} ${naarA ? 'te veel' : 'te weinig'}: ${teken1(B.teken)}`, 'middle', 15, naarA ? BLAUW : VAK) + tx(bx, 74, `${over} ${naarA ? 'te weinig' : 'te veel'}: ${teken1(-B.teken)}`, 'middle', 15, naarA ? VAK : BLAUW) : '');
      return o; };
    return {vast: tx(ax, 284, B.a, 'middle', 15) + tx(bx0, 284, B.b, 'middle', 15), ...(B.dicht ? {} : {los, eind: 7}), ...(B.dicht ? {vast: tx(ax, 284, B.a, 'middle', 15) + tx(bx0, 284, B.b, 'middle', 15) + los(0)} : {}),
      label: B.dicht ? `Een ${B.a} en ${B.b}, allebei neutraal.` : `Bij het wrijven gaan elektronen van ${naarA ? B.b : B.a} naar ${naarA ? B.a : B.b}. ${B.a} wordt ${teken1(B.teken)}.`, legenda: PM};
  },
  influentie(B) {
    const s = B.teken, stap = B.dicht ? 0 : B.open ? B.stap || 2 : 3, D = 8;
    const los = t => { const u = stap === 3 ? t % D : 99, ry = 40 + 40 * glad((u - .5) / 1.5) * (stap === 0 ? 0 : 1), sch = stap === 0 ? 0 : glad((u - 1) / 1.6), op = stap >= 2 ? glad((u - 3.6) / 1) : 0, py = 252 - 92 * op;
      let o = vak(90, ry - 16, 300, 32, s < 0 ? LUCHT : LICHT, 16) + reeks(8, i => lad(116 + i * 35, ry, s)).join('');
      o += `<g transform="translate(0 ${f(py)})">` + vak(170, -30, 140, 60, '#f7f4ea', 3) + reeks(5, i => lad(188 + i * 26, -2, 1, 7)).join('') + reeks(5, i => lad(197 + i * 26, -2 - s * 18 * sch, -1, 6)).join('') + '</g>';
      if (stap >= 2 && op < .2) o += pijl(150, 240, 0, -44, GROEN, 5); return o; };
    const vast = lijn([[30, 286], [450, 286]], INKT, 3) + tx(456, 45, 'staaf', 'end', 14, ZACHT) + tx(40, 308, 'neutraal voorwerp: evenveel + als −', 'start', 14, ZACHT);
    return {vast: stap === 3 ? vast : vast + los(0), ...(stap === 3 ? {los, eind: 3} : {}), label: `Een ${teken1(s)} geladen staaf boven een neutraal voorwerp.${stap ? ` De elektronen in het voorwerp schuiven ${s < 0 ? 'van de staaf af' : 'naar de staaf toe'}.` : ''}`, legenda: PM};
  },
  aarden(B) {
    const s = B.teken, D = 7, n = 6, cx = 140, cy = 120, pad = [[190, 120], [330, 120], [330, 238]], P = u => { u = klem(u, 0, 1) * 258; return u < 140 ? [190 + u, 120] : [330, 120 + u - 140]; };
    const plek = i => { const h = i / n * TAU + .3; return [cx + 34 * Math.cos(h), cy + 34 * Math.sin(h)]; };
    const los = t => { const u = B.dicht ? 0 : t % D; let o = ''; for (let i = 0; i < n; i++) { const g = (u - .8 - i * .55) / 1.2, [x, y] = plek(i);
        if (s < 0) { if (g <= 0) o += lad(x, y, -1); else if (g < 1) { const a = P(g); o += lad(...a, -1, 7); } }
        else { o += lad(x, y, 1); if (g > 0 && g < 1) o += lad(...P(1 - g), -1, 7); else if (g >= 1) o += lad(x + 9, y + 11, -1, 6.5); } }
      return o + (u > 5.5 ? tx(cx, 206, 'neutraal', 'middle', 16, GROEN) : ''); };
    const vast = `<circle cx="${cx}" cy="${cy}" r="56" fill="#e1e6ee" stroke="${INKT}" stroke-width="3"/>` + lijn(pad, GRIJS, 6) + lijn([[200, 240], [460, 240]], INKT, 4) + reeks(12, i => lijn([[212 + i * 21, 244], [202 + i * 21, 256]], GRIJS, 1.6)).join('') + tx(330, 284, 'aarde', 'middle', 16) + tx(cx, 46, 'metalen bol', 'middle', 15, ZACHT) + (B.dicht ? los(0) : '');
    return {vast, ...(B.dicht ? {} : {los, eind: 2.6}), label: `Een ${teken1(s)} geladen bol is met een draad met de aarde verbonden.${B.dicht ? '' : ` Elektronen gaan ${s < 0 ? 'van de bol naar de aarde' : 'van de aarde naar de bol'}.`}`, legenda: s < 0 ? [[BLAUW, '− te veel elektronen']] : PM};
  },
  hang(B) {
    const a = B.a ?? .3, px = 380, {hoek, r} = hangend(B.q1 * 1e-9, B.q2 * 1e-9, {a}), x1 = 240 - a / 2 * px, x2 = 240 + a / 2 * px, y0 = 24, L = .5 * px, F = Math.abs(coulomb(B.q1 * 1e-9, B.q2 * 1e-9, r)) * 1000, R = .06 * px, D = 9;
    const los = t => { const u = B.dicht ? 0 : t % D, h = hoek * (u < .6 ? 0 : 1 - Math.exp(-1.1 * (u - .6)) * Math.cos(4.4 * (u - .6))), pl = Math.min(80, 14 + F * 9) * (B.q1 * B.q2 < 0 ? -1 : 1);
      return [[x1, -1, B.q1], [x2, 1, B.q2]].map(([x, z, q]) => { const X = x + z * L * Math.sin(h), Y = y0 + L * Math.cos(h), n = klem(Math.round(Math.abs(q) / 40), 1, 5); return lijn([[x, y0], [X, Y - R]], INKT, 1.8) + `<ellipse cx="${f(X)}" cy="${f(Y + 4)}" rx="${R}" ry="${R * 1.2}" fill="${q < 0 ? LUCHT : LICHT}" stroke="${INKT}" stroke-width="2.2"/>` + (q ? reeks(n, i => lad(X + (n === 1 ? 0 : 12 * Math.cos(i / n * TAU)), Y + 4 + (n === 1 ? 0 : 13 * Math.sin(i / n * TAU)), q, 6)).join('') : '') + (!B.dicht && u > .6 && F > .02 ? (pl > 0 ? pijl(X + z * (R + 4), Y + 4, z * pl, 0, GROEN, 5) : pijl(X + z * R, Y + R * 1.2 + 16, -z * Math.min(-pl, R + r * px / 2 - 4), 0, GROEN, 5)) : ''); }).join(''); };
    const vast = lijn([[x1 - 40, y0], [x2 + 40, y0]], INKT, 4) + (B.dicht ? los(0) : tx(240, 296, `afstand ${k(r * 100)} cm · kracht ${k(F)} mN op allebei`, 'middle', 15));
    return {vast, ...(B.dicht ? {} : {los, eind: 8}), label: `Twee geladen ballonnen aan een draad.${B.dicht ? '' : B.q1 * B.q2 < 0 ? ' Ze trekken elkaar aan.' : ' Ze stoten elkaar af.'}`, legenda: B.dicht ? [] : [[GROEN, 'elektrische kracht']]};
  },
  coulomb(B) {
    const F = Math.abs(coulomb(B.q1 * 1e-9, B.q2 * 1e-9, B.cm / 100)) * 1e6, px = 26, x1 = 240 - B.cm * px / 2, x2 = 240 + B.cm * px / 2, y = 78, z = B.q1 * B.q2 < 0 ? 1 : -1, pl = Math.min(z > 0 ? B.cm * px / 2 - 18 : 90, 12 + 9 * Math.log2(1 + F / 8)), n = q => `${q < 0 ? '−' : '+'}${k(Math.abs(q))} nC`;
    const gx = 70, gy = 300, W = 360, H = 128, Fm = 1.15 * Math.abs(coulomb(B.q1 * 1e-9, B.q2 * 1e-9, .02)) * 1e6, X = c => gx + W * c / 12, Y = q => gy - H * Math.min(1.02, q / Fm), Fq = c => Math.abs(coulomb(B.q1 * 1e-9, B.q2 * 1e-9, c / 100)) * 1e6, a = !B.dicht;
    const vast = [[x1, B.q1], [x2, B.q2]].map(([x, q], i) => (a ? pijl(x + z * (i ? -1 : 1) * 16, y, z * (i ? -1 : 1) * (pl - 4), 0, GROEN, 6) : '') + lad(x, y, q, 15) + tx(x, y - 26, n(q), 'middle', 15)).join('') + maat(x1, y + 36, x2, y + 36) + tx(240, y + 58, `r = ${k(B.cm)} cm`, 'middle', 15) + (a ? lijn([[gx, gy - H - 8], [gx, gy], [gx + W + 10, gy]], INKT, 2) + tx(gx - 6, gy - H + 4, 'F', 'end', 15) + tx(gx + W + 8, gy + 20, 'r (cm)', 'end', 14) + [2, 4, 6, 8, 10].map(c => lijn([[X(c), gy], [X(c), gy + 5]], INKT, 1.6) + tx(X(c), gy + 20, String(c), 'middle', 13, ZACHT)).join('') + lijn(reeks(80, i => { const c = 1.9 + i / 79 * 10; return [X(c), Y(Fq(c))]; }), VAK, 3) + lijn([[X(B.cm), gy], [X(B.cm), Y(Fq(B.cm))]], GRIJS, 1.5, stip) + bol(X(B.cm), Y(Fq(B.cm)), 6, GROEN) + (B.open && !B.klaar ? '' : tx(X(B.cm) + 14, Y(Fq(B.cm)) - 8, `${k(F)} µN`, 'start', 15, GROEN)) : '');
    return {vast, label: `Ladingen van ${n(B.q1)} en ${n(B.q2)} op ${k(B.cm)} centimeter.${a ? z > 0 ? ' Ze trekken elkaar aan.' : ' Ze stoten elkaar af.' : ''}`, legenda: a ? [[GROEN, 'kracht'], [VAK, 'kracht bij elke afstand']] : []};
  },
  veld(B) {
    const s = 100, X = x => 240 + s * x, Y = y => 165 - s * y, Lq = B.L.filter(l => l.q), a = !B.dicht, dt = .02; let vast = '';
    const loop = (x, y, ri, max = 900, h = .014) => { const p = [[x, y]]; for (let i = 0; i < max; i++) { const [ex, ey] = veld(Lq, x, y), n = Math.hypot(ex, ey); if (!n) break; x += ri * ex / n * h; y += ri * ey / n * h; p.push([x, y]); if (Math.abs(x) > 2.5 || Math.abs(y) > 1.7 || Lq.some(l => l.q * ri < 0 && Math.hypot(x - l.x, y - l.y) < .13)) break; } return p; };
    if (a && Lq.length) { const plus = Lq.filter(l => l.q > 0), min = Lq.filter(l => l.q < 0), bron = plus.length && plus.reduce((q, l) => q + l.q, 0) >= -min.reduce((q, l) => q + l.q, 0) ? plus : min, ri = bron === plus ? 1 : -1;
      for (const l of bron) { const n = Math.round(10 * Math.abs(l.q)) + 2; for (let i = 0; i < n; i++) { const h = (i + .5) / n * TAU, p = loop(l.x + .14 * Math.cos(h), l.y + .14 * Math.sin(h), ri); if (p.length < 12) continue; vast += lijn(p.filter((_, j) => j % 3 === 0 || j === p.length - 1).map(([x, y]) => [X(x), Y(y)]), GRIJS, 1.7); const m = Math.min(Math.floor(p.length / 2), 45), [x, y] = p[m], [ex, ey] = veld(Lq, x, y), g = Math.hypot(ex, ey), ux = ex / g, uy = -ey / g; vast += `<path d="M${f(X(x) + ux * 7)} ${f(Y(y) + uy * 7)}L${f(X(x) - ux * 5 - uy * 5)} ${f(Y(y) - uy * 5 + ux * 5)}L${f(X(x) - ux * 5 + uy * 5)} ${f(Y(y) - uy * 5 - ux * 5)}Z" fill="${ZACHT}"/>`; } } }
    vast += B.L.map(l => l.q ? lad(X(l.x), Y(l.y), l.q, 11 + 4 * Math.abs(l.q)) : '').join('');
    const [px, py] = B.P || [9, 9], [ex, ey] = veld(Lq, px, py), g = Math.hypot(ex, ey) || 1, q = B.proef || 1, sterk = g / 8.99e9, pl = B.vastePijl ? 46 : klem(46 * sterk, 14, 80), toonF = !B.open || B.klaar;
    if (B.P) vast += lijn([[X(px) - 6, Y(py) - 6], [X(px) + 6, Y(py) + 6]], INKT, 2) + lijn([[X(px) - 6, Y(py) + 6], [X(px) + 6, Y(py) - 6]], INKT, 2) + tx(X(px) + 12, Y(py) + 24, 'P', 'start', 17) + (a ? pijl(X(px), Y(py), ex / g * pl, -ey / g * pl, INKT, 5) + tx(X(px) + ex / g * (pl + 14), Y(py) - ey / g * (pl + 14) + 5, 'E', 'middle', 16) : '');
    /* Proeflading: gaat vanuit P met de kracht mee (stroperig: snelheid evenredig met de kracht). */
    const baan = []; if (a && toonF && B.P) { let x = px, y = py; for (let i = 0; i < 260; i++) { baan.push([x, y]); const [u, v] = veld(Lq, x, y), n = Math.hypot(u, v), w = klem(n / 8.99e9, .15, 1.6) * .55 * dt; if (!n || Lq.some(l => Math.hypot(x - l.x, y - l.y) < .2 && l.q * q < 0) || Math.abs(x) > 2.35 || Math.abs(y) > 1.58) break; x += q * u / n * w; y += q * v / n * w; } }
    const duur = baan.length * dt + 1.2, los = t => { const u = t % duur, i = Math.min(baan.length - 1, Math.floor(u / dt)), [x, y] = baan[i], [u1, v1] = veld(Lq, x, y), n = Math.hypot(u1, v1) || 1, L = klem(40 * n / 8.99e9, 14, 60); return pijl(X(x), Y(y), q * u1 / n * L, -q * v1 / n * L, GROEN, 5) + lad(X(x), Y(y), q, 7); };
    return {vast, ...(baan.length > 3 ? {los, eind: .3} : {}), label: `${a ? 'Veldlijnen lopen van positieve naar negatieve lading.' : 'Een lading en punt P.'}`, legenda: a ? [[ZACHT, 'veldlijnen'], ...(baan.length > 3 ? [[GROEN, `kracht op een ${q < 0 ? 'negatieve' : 'positieve'} lading`]] : [])] : []};
  },
  platen(B) {
    const px = 28, x0 = 240 - B.cm * px / 2, x1 = 240 + B.cm * px / 2, ya = 40, yb = 196, a = !B.dicht, neg = B.wie === 'elektron', n = B.wie === 'alfadeeltje' ? 2 : 1, E = B.U / B.cm * 100, D = 3.6, T = 2.4, m = neg ? ME : B.wie === 'proton' ? MP : 6.645e-27, v = vNa(n * QE, B.U, m), rij = 7, toonE = a || B.E;
    const r = neg ? 6 : 9, van = neg ? x1 - 8 - r : x0 + 8 + r, naar = neg ? x0 + 8 + r : x1 - 8 - r, half = neg ? 1 : 1;
    let vast = vak(x0 - 8, ya, 16, yb - ya, LICHT, 2) + vak(x1 - 8, ya, 16, yb - ya, LUCHT, 2) + reeks(rij, i => lad(x0, ya + 14 + i * 21.5, 1, 6) + lad(x1, ya + 14 + i * 21.5, -1, 6)).join('') + (toonE ? reeks(rij - 1, i => { const y = ya + 25 + i * 21.5; return y > 105 && y < 131 ? '' : pijl(x0 + 12, y, x1 - x0 - 24, 0, GRIJS, 1.8); }).join('') : '');
    vast += lijn([[x0, ya], [x0, 18], [222, 18]], INKT, 2) + lijn([[x1, ya], [x1, 18], [258, 18]], INKT, 2) + tx(240, 24, `${B.U} V`, 'middle', 15) + maat(x0, 216, x1, 216) + tx(240, 236, `${k(B.cm)} cm`, 'middle', 15) + (toonE && (!B.open || B.klaar || B.E) ? tx(474, 250, `E = ${E >= 1e5 ? macht(E) : k(E)} V/m`, 'end', 14, ZACHT) : '');
    const balk = 150, by = 270; vast += tx(balk - 10, by + 14, 'kinetische energie', 'end', 14) + vak(balk, by, 220, 18, '#fff', 2) + tx(balk + 230, by + 14, a && (!B.open || B.klaar) ? `${k(n * B.U)} eV` : `max`, 'start', 14) + (a && (!B.open || B.klaar) ? tx(balk, by + 42, `eindsnelheid ${macht(v)} m/s`, 'start', 14) : '');
    const los = t => { const u = a ? Math.min(1, t % D / T) : 0, s = u * u, x = van + (naar - van) * s, ri = Math.sign(naar - van); return `<rect x="${balk + 1.5}" y="${by + 1.5}" width="${f(217 * s)}" height="15" fill="${GROEN}"/>` + (a ? pijl(x, 118, ri * 44, 0, GROEN, 5) + (u > .06 ? pijl(x, 140, ri * 62 * u, 0, BLAUW, 4) : '') : '') + lad(x, 118, neg ? -1 : 1, r); };
    return {vast: a ? vast : vast + los(0), ...(a ? {los, eind: 1.7} : {}), label: `Een ${B.wie} tussen twee geladen platen met ${B.U} volt.${a ? ` Het versnelt naar de ${neg ? 'positieve' : 'negatieve'} plaat.` : ''}`, legenda: a ? [[GROEN, 'kracht (blijft gelijk)'], [BLAUW, 'snelheid']] : []};
  },
  buis(B) {
    const cm = 25, y0 = 150, xk = 46, xa = 150, p0 = 190, Lp = 4, d = 2.8, p1 = p0 + Lp * cm, sx = 440, v = Math.sqrt(B.U / 2000), knik = 2 * afbuiging(Lp / 100, B.U, B.Ua, d / 100) / Lp * 100, yEind = afbuiging(Lp / 100, B.U, B.Ua, d / 100) * 100, raak = Math.abs(yEind) >= d / 2;
    const y = x => x <= p0 ? 0 : x <= p1 ? afbuiging((x - p0) / cm / 100, B.U, B.Ua, d / 100) * 100 : yEind + knik * (x - p1) / cm;
    const xm = raak ? p0 + Lp * cm * Math.sqrt(d / 2 / Math.abs(yEind)) : sx, ys = klem(y0 - cm * y(xm), 24, 276), ta = 2 * (xa - xk) / (190 * v), plaats = u => u < ta ? xk + (xa - xk) * (u / ta) ** 2 : xa + 190 * v * (u - ta), totaal = ta + (xm - xa) / (190 * v), stil = .42;
    const vast = vak(xk - 14, 118, 10, 64, LUCHT, 2) + lijn([[xk - 4, 134], [xk + 4, 142], [xk - 4, 150], [xk + 4, 158], [xk - 4, 166]], VAK, 3) + vak(xa - 5, 96, 10, 44, LICHT, 2) + vak(xa - 5, 160, 10, 44, LICHT, 2) + lad(xk - 9, 104, -1, 7) + lad(xa, 84, 1, 7) + tx((xk + xa) / 2, 232, `${B.U} V`, 'middle', 15) + maat(xk, 212, xa, 212)
      + vak(p0, y0 - d * cm / 2 - 8, Lp * cm, 8, B.Ua >= 0 ? LICHT : LUCHT, 1) + vak(p0, y0 + d * cm / 2, Lp * cm, 8, B.Ua >= 0 ? LUCHT : LICHT, 1) + (B.Ua ? lad(p0 + 50, y0 - d * cm / 2 - 22, B.Ua, 7) + lad(p0 + 50, y0 + d * cm / 2 + 22, -B.Ua, 7) : '') + tx(p0 + 50, 232, `${k(Math.abs(B.Ua))} V`, 'middle', 15) + lijn([[sx, 20], [sx, 280]], INKT, 5) + tx(sx, 304, 'scherm', 'middle', 14, ZACHT)
      + lijn(reeks(61, i => { const x = xa + (xm - xa) * i / 60; return [x, y0 - cm * y(x)]; }), GROEN, 1.5, stip) + (raak ? '' : bol(sx, ys, 6, '#f2c14e')) + tx(6, 304, `v = ${macht(vNa(QE, B.U, ME))} m/s`, 'start', 14);
    return {vast, los: t => reeks(12, i => { const u = t % stil + i * stil; if (u > totaal) return ''; const x = plaats(u); return lad(x, y0 - cm * y(x), -1, 5.5); }).join(''), eind: .3, label: `Elektronen worden versneld door ${B.U} volt en buigen af tussen twee platen met ${Math.abs(B.Ua)} volt.${raak ? ' Ze raken een plaat.' : ''}`, legenda: [[GROEN, 'baan van de elektronen']]};
  }
};
export const SCENES = Object.keys(S);
export const teken = B => S[B.scene](B);
