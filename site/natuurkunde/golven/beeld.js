/* Golven – het beeld. Geen DOM. Elke beweging komt uit kern.js. Snelle golven zijn vertraagd getekend; dat staat bij "Voor de docent". */
import {komma as k, golf, kant, lamToon, vorm, knopen, plek, tralieHoek, lamDoppler} from './kern.js';
import {INKT, VAK, BLAUW, GRIJS, GROEN, LICHT, LUCHT, ZACHT, TAU, f, klem, tx, lijn, stip, bol, pijl, maat} from '../../gedeeld/tekenbouw.js';
const reeks = (n, fn) => Array.from({length: n}, (_, i) => fn(i)), krom = (n, fn, c, b, e) => lijn(reeks(n + 1, i => fn(i / n)), c, b, e);
const deel = (x, y, r = 3.4, c = LUCHT) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" stroke="${INKT}" stroke-width="1"/>`;
const liniaal = (x0, x1, y, W, naam = 'm') => lijn([[x0, y], [x1, y]], INKT, 2) + reeks(W * 5 + 1, i => { const x = x0 + (x1 - x0) * i / 5 / W, g = i % 5 === 0; return lijn([[x, y], [x, y + (g ? 10 : 6)]], INKT, 1.5) + (g ? tx(x, y + 26, `${i / 5}${i / 5 === W ? ' ' + naam : ''}`, i / 5 === W ? 'end' : 'middle', 14, ZACHT) : ''); }).join('');
/** Kleur van zichtbaar licht, ongeveer. */
export const kleur = nm => `hsl(${f(nm < 440 ? 265 : nm < 490 ? 265 - (nm - 440) * .9 : nm < 580 ? 220 - (nm - 490) * 1.78 : nm < 645 ? 60 - (nm - 580) * .92 : 0)} 85% 42%)`;

const S = {
  golf(B) {
    const x0 = 40, x1 = 456, W = 4, s = (x1 - x0) / W, y = 118, A = 46, ri = B.ri || 1, P = B.P, Q = B.Q, long = B.soort === 'long', a = !B.open, toonL = a && B.P === undefined || B.maat || B.klaar && Q === undefined, hoog = B.P === undefined ? 0 : 22, t0 = B.stil ? 0 : null, N = 53, u = (x, t) => golf(x, t, long ? Math.min(B.lam * .11, .16) : A, B.lam, B.f, ri), merk = B.merk ?? 1.6;
    const doe = t => { let uit = '';
      if (long) { for (const [rij, yy] of [70, 94, 118, 142, 166].entries()) uit += reeks(N, i => { const x = W * i / (N - 1); return deel(x0 + s * klem(x + u(x, t), -.05, W + .05), yy + (i % 2) * 4 * (rij % 2 ? 1 : -1)); }).join(''); uit += bol(x0 + s * (merk + u(merk, t)), 118, 7); }
      else { uit += krom(160, q => [x0 + (x1 - x0) * q, y - u(W * q, t)], INKT, 2) + reeks(N, i => deel(x0 + s * W * i / (N - 1), y - u(W * i / (N - 1), t))).join(''); if (P === undefined) uit += bol(x0 + s * merk, y - u(merk, t), 7); }
      if (P !== undefined) { const top = (x, n, c) => lijn([[x0 + s * x, y - A - 12], [x0 + s * x, y + A + 12]], GRIJS, 1.3, stip) + bol(x0 + s * x, y - u(x, t), 7, c) + tx(x0 + s * x + 11, y - A - 14, n, 'start', 18, c);
        uit += top(P, 'P', VAK) + (Q !== undefined ? top(Q, 'Q', BLAUW) : '');
        if (B.straks || a && Q === undefined && B.stil) uit = krom(160, q => [x0 + (x1 - x0) * q, y - u(W * q, t + .09 / B.f)], VAK, 2, stip) + uit + pijl(x0 + s * P + 18, y - u(P, t), 0, -40 * kant(P, t, B.lam, B.f, ri), VAK, 6); }
      if (toonL) { const top = ((ri * (B.f * t - (long ? 0 : .25)) * B.lam) % B.lam + B.lam) % B.lam, xa = x0 + s * top; if (top + B.lam <= W + .01) uit += maat(xa, long ? 46 : y - A - 16 - hoog, xa + s * B.lam, long ? 46 : y - A - 16 - hoog) + tx(xa + s * B.lam / 2, long ? 38 : y - A - 24 - hoog, 'λ', 'middle', 19); }
      return uit; };
    const v = B.lam * B.f, onder = pijl(ri > 0 ? 150 : 330, 212, ri * 180, 0, BLAUW, 5) + tx(ri > 0 ? 140 : 340, 218, 'golf', ri > 0 ? 'end' : 'start', 16, BLAUW);
    let vast = onder + (B.zonder && Q === undefined ? '' : liniaal(x0, x1, 238, W)) + (Q !== undefined && !B.zonderMaat ? maat(x0 + s * P, 190, x0 + s * Q, 190) + tx(x0 + s * (P + Q) / 2, 184, `${k(Q - P)} m`, 'middle', 15) : '');
    const T = 1 / B.f, zin = B.zonder ? (Q !== undefined ? `λ = ${k(B.lam)} m` : '') : `λ = ${toonL ? k(B.lam) + ' m' : '?'} · T = ${k(T)} s${!B.open || B.klaar ? ` · v = ${k(v)} m/s` : ''}`; vast += tx(40, 312, zin, 'start', 15);
    const L = {label: `${long ? 'Een longitudinale golf in lucht: de deeltjes gaan heen en weer in de richting van de golf.' : 'Een transversale golf in een touw: de deeltjes gaan op en neer.'} De golf loopt naar ${ri > 0 ? 'rechts' : 'links'}.${toonL && !B.zonder ? ` De golflengte is ${k(B.lam)} meter.` : ''}`, legenda: []};
    if (B.dicht) return {vast: tx(240, 130, 'Denk eerst na.', 'middle', 16, ZACHT), label: 'Het beeld verschijnt na je antwoord.', legenda: []};
    return B.stil ? {vast: doe(t0) + vast, ...L} : {vast, los: doe, eind: .3 * T, ...L};
  },
  terug(B) {
    const x0 = 40, x1 = 456, n = B.n || 3, lam = 2 / n, F = .35, A = 22, X = q => x0 + (x1 - x0) * q, r = (q, t) => golf(q, t, A, lam, F, 1), l = (q, t) => golf(q, t, A, lam, F, -1);
    return {vast: tx(x0, 28, 'golf naar rechts', 'start', 15, BLAUW) + tx(x0, 112, 'golf naar links', 'start', 15, VAK) + tx(x0, 200, 'samen: een staande golf', 'start', 15) + [60, 144, 254].map(y => lijn([[x0, y], [x1, y]], GRIJS, 1.2, stip)).join('') + pijl(180, 23, 50, 0, BLAUW, 4) + pijl(220, 107, -50, 0, VAK, 4),
      los: t => krom(160, q => [X(q), 60 - r(q, t)], BLAUW, 3) + krom(160, q => [X(q), 144 - l(q, t)], VAK, 3) + krom(160, q => [X(q), 254 - r(q, t) - l(q, t)], INKT, 3.5) + reeks(2 * n + 1, i => i % 2 ? '' : bol(X(i / 2 / n), 254, 5, '#fff')).join(''), eind: .9,
      label: 'Een golf naar rechts en een even grote golf naar links. Samen geven ze een staande golf met knopen die op hun plaats blijven.', legenda: [[INKT, 'som van de twee golven']]};
  },
  snaar(B) {
    const x0 = 50, x1 = 430, y = 118, A = 62, X = q => x0 + (x1 - x0) * q / B.L, {K, B: U} = knopen('snaar', B.n, B.L), a = !B.open || B.klaar || B.maat, lam = lamToon('snaar', B.n, B.L), w = q => vorm('snaar', B.n, B.L, q * B.L);
    if (B.dicht) return {vast: lijn([[x0, y], [x1, y]], INKT, 3) + [x0, x1].map(x => `<rect x="${x - 6}" y="${y - 24}" width="12" height="48" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/>`).join('') + tx(240, y + 60, 'Hoeveel buiken komen er?', 'middle', 16, ZACHT), label: 'Een snaar in rust.', legenda: []};
    return {vast: [1, -1].map(s => krom(120, q => [x0 + (x1 - x0) * q, y - s * A * w(q)], GRIJS, 1.4, stip)).join('') + [x0, x1].map(x => `<rect x="${x - 6}" y="${y - 24}" width="12" height="48" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/>`).join('') + (a ? K.map(q => tx(X(q), y + 88, 'K', 'middle', 16, BLAUW)).join('') + U.map(q => tx(X(q), y - A - 10, 'B', 'middle', 16, VAK)).join('') : '') + maat(x0, 236, x1, 236) + tx(240, 258, `${k(B.L)} m`, 'middle', 15) + (a ? maat(x0, 284, X(lam / 2), 284) + tx(X(lam / 4), 306, '½λ', 'middle', 17) + tx(464, 312, `λ = ${k(lam)} m`, 'end', 15) : ''),
      los: t => { const c = Math.sin(TAU * .55 * t); return krom(120, q => [x0 + (x1 - x0) * q, y - c * A * w(q)], INKT, 4) + K.map(q => bol(X(q), y, 5, '#fff')).join(''); }, eind: .42,
      label: `Een snaar trilt met ${B.n} ${B.n === 1 ? 'buik' : 'buiken'}. De knopen staan stil.`, legenda: a ? [[BLAUW, 'K = knoop'], [VAK, 'B = buik']] : []};
  },
  buis(B) {
    const x0 = 46, x1 = 426, ya = 52, yb = 132, X = q => x0 + (x1 - x0) * q / B.L, {K, B: U} = knopen(B.soort, B.n, B.L), lam = lamToon(B.soort, B.n, B.L), w = q => vorm(B.soort, B.n, B.L, q * B.L), kwart = X(lam / 4) - x0, dA = Math.min(15, kwart * .42), a = !B.dicht, m = B.maat || B.klaar || !B.open, yg = 205, N = 39;
    const wand = lijn([[x0, ya], [x1, ya]], INKT, 4) + lijn([[x0, yb], [x1, yb]], INKT, 4) + (B.soort === 'dicht' ? lijn([[x0, ya], [x0, yb]], INKT, 7) : '');
    const lucht = c => [68, 84, 100, 116].map((y, r) => reeks(N, i => { const q = (i + .5 + (r % 2) * .4) / N; return q > 1 ? '' : deel(x0 + 5 + (x1 - x0 - 5) * q + c * dA * w(q), y, 3.2); }).join('')).join('');
    const vast = wand + tx(B.soort === 'dicht' ? x0 : x0 - 4, 34, B.soort === 'dicht' ? 'dicht' : 'open', 'start', 15, ZACHT) + tx(x1 + 6, 34, 'open', 'end', 15, ZACHT) + maat(x0, 270, x1, 270) + tx((x0 + x1) / 2, 292, `${k(B.L)} m`, 'middle', 15);
    if (!a) return {vast: vast + lucht(0) + tx(236, yg + 6, 'Waar komen de knopen en de buiken?', 'middle', 16, ZACHT), label: `Een buis die ${B.soort === 'dicht' ? 'aan één kant gesloten' : 'aan twee kanten open'} is.`, legenda: []};
    return {vast: vast + lijn([[x0, yg], [x1, yg]], GRIJS, 1.3, stip) + [1, -1].map(s => krom(120, q => [x0 + (x1 - x0) * q, yg - s * 38 * w(q)], GRIJS, 1.5, stip)).join('') + K.map(q => bol(X(q), yg, 5, '#fff') + tx(X(q), yg + 58, 'K', 'middle', 16, BLAUW)).join('') + U.map(q => tx(X(q), yg + 58, 'B', 'middle', 16, VAK)).join('') + (m ? tx(6, 318, `λ = ${k(lam)} m · f = 343/${k(lam)} = ${k(343 / lam)} Hz`, 'start', 15) : ''),
      los: t => { const c = Math.sin(TAU * .5 * t); return lucht(c) + krom(120, q => [x0 + (x1 - x0) * q, yg - c * 38 * w(q)], VAK, 3) + pijl(x0 + (x1 - x0) * (U[U.length - 1] / B.L) - 20 * Math.cos(TAU * .5 * t), 150, 40 * Math.cos(TAU * .5 * t), 0, VAK, 4); }, eind: .5,
      label: `Lucht trilt heen en weer in een buis. Bij de buiken beweegt de lucht het meest, bij de knopen niet.${m ? ` De golflengte is ${k(lam)} meter.` : ''}`, legenda: [[BLAUW, 'K = knoop'], [VAK, 'B = buik, uitwijking']]};
  },
  interferentie(B) {
    const p = B.a ? plek(B.a, B.b, B.D) : {x: B.px, y: B.py}, a = Math.hypot(p.x, p.y - B.D / 2), b = Math.hypot(p.x, p.y + B.D / 2), H = 300, s = B.a ? Math.min(52, 270 / p.x, 130 / Math.max(1.2, Math.abs(p.y))) : 54, ox = 34, oy = 160, lam = B.lam, Y = y => oy - y * s, X = x => ox + x * s, px = lam * s, F = 40 / px, d = Math.abs(b - a), rest = d / lam, a1 = B.dicht, uit = `clip-path="url(#ig)"`;
    const bron = [B.D / 2, -B.D / 2], hyper = () => { let o = ''; for (let m = -9; m <= 9; m++) { const e = m * lam / 2 / (B.D / 2); if (Math.abs(e) >= .995) continue; const A = m * lam / 2, bb = Math.sqrt(B.D * B.D / 4 - A * A); o += lijn(reeks(25, i => { const h = i / 24 * 3.2; return [X(bb * Math.sinh(h)), Y(A * Math.cosh(h))]; }).filter(([x]) => x < 420), GROEN, 2, stip); } return o; };
    const Gx = 352, klein = (y, t, fase, A, c, naam) => tx(Gx, y - 24, naam, 'start', 13, c) + lijn([[Gx, y], [474, y]], GRIJS, 1, stip) + krom(60, q => [Gx + 122 * q, y - A * Math.sin(TAU * (F * t - fase - 1.6 * (1 - q)))], c, 2.6) + bol(474, y - A * Math.sin(TAU * (F * t - fase)), 4, c);
    const samen = Math.abs(2 * Math.cos(Math.PI * rest)), soort = Math.abs(rest - Math.round(rest)) < .04 ? 'maximum' : Math.abs(Math.abs(rest % 1) - .5) < .04 ? 'minimum' : '';
    return {vast: `<defs><clipPath id="ig"><rect x="${ox}" y="6" width="306" height="${H}"/></clipPath></defs>` + (a1 ? '' : `<g ${uit}>${hyper()}</g>`) + (a1 ? tx(Gx, 60, 'Reken eerst.', 'start', 14, ZACHT) : tx(Gx, 262, `verschil`, 'start', 14) + tx(Gx, 282, `${k(d)} m = ${k(rest)}·λ`, 'start', 14) + tx(Gx, 306, soort, 'start', 17, soort === 'maximum' ? GROEN : VAK)),
      los: t => { let o = ''; for (const [i, y] of bron.entries()) for (let r = (F * t % 1) * px; r < 470; r += px) if (r > 3) o += `<circle cx="${ox}" cy="${f(Y(y))}" r="${f(r)}" fill="none" stroke="${i ? VAK : BLAUW}" stroke-width="1.8" opacity=".55"/>`;
        return `<g ${uit}>${o}</g>` + bron.map((y, i) => lijn([[X(0), Y(y)], [X(p.x), Y(p.y)]], i ? VAK : BLAUW, 2.6) + bol(ox, Y(y), 9, i ? LICHT : LUCHT)).join('') + bol(X(p.x), Y(p.y), 7, '#fff') + tx(X(p.x), Y(p.y) - 13, 'P', 'middle', 18) + (a1 ? '' : klein(50, t, a / lam, 11, BLAUW, 'golf 1 in P') + klein(118, t, b / lam, 11, VAK, 'golf 2 in P') + klein(198, t, (a + b) / 2 / lam + (Math.cos(Math.PI * rest) < 0 ? .5 : 0), 11 * samen, INKT, 'samen')); }, eind: 1.2,
      label: `Twee bronnen zenden dezelfde golf uit. Punt P is ${k(a)} en ${k(b)} meter van de bronnen.${a1 ? '' : ` Het wegverschil is ${k(rest)} golflengte${soort ? `: een ${soort}` : ''}.`}`, legenda: a1 ? [] : [[GROEN, 'maxima']]};
  },
  tralie(B) {
    const d = 1000 / B.N, al = tralieHoek(B.N, B.nm, B.n), h = al * Math.PI / 180, dicht = B.dicht, c = B.geheim ? INKT : kleur(B.nm), Sx = 78, dp = 84, y1 = 112, y2 = y1 + dp, weg = dp * Math.sin(h), lp = B.n ? weg / B.n : dp * B.nm / 1000 / d, co = Math.cos(h), si = Math.sin(h), Lr = Math.min(170, 98 / Math.max(.05, si)), F = 30 / lp;
    const spl = [y1 - dp, y1, y2, y2 + dp].map((y, i, q) => lijn([[Sx, y + 7], [Sx, (q[i + 1] ?? y + 34) - 7]], INKT, 6)).join('') + lijn([[Sx, 10], [Sx, y1 - dp - 7]], INKT, 6);
    const straal = (y, t) => { const n = Math.ceil(Lr * 1.2), g = i => { const q = Lr * i / n, u = 5 * Math.sin(TAU * (F * t - q / lp)); return [Sx + q * co + u * si, y - q * si + u * co]; }; return lijn(reeks(n + 1, g), c, 2.2); };
    const inval = t => reeks(4, i => { const x = Sx - 4 - ((-F * t % 1 + 1) % 1 + i) * lp; return x > 8 ? lijn([[x, 26], [x, 300]], c, 1.6, 'opacity=".5"') : ''; }).join('');
    const Tx = 290, Px = 440, L = Px - Tx, ords = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(n => [n, tralieHoek(B.N, B.nm, n)]).filter(([, a]) => Number.isFinite(a)).map(([n, a]) => [n, 160 - L * Math.tan(a * Math.PI / 180)]).filter(([, y]) => y > 14 && y < 306);
    const rechts = lijn([[238, 160], [Tx, 160]], c, 4) + `<rect x="${Tx - 4}" y="130" width="8" height="60" fill="${LUCHT}" stroke="${INKT}" stroke-width="2"/>` + lijn([[Px, 10], [Px, 310]], INKT, 4) + tx(Tx, 212, 'tralie', 'middle', 14, ZACHT) + (dicht ? tx(364, 120, 'Waar komt', 'middle', 15, ZACHT) + tx(364, 140, 'de stip?', 'middle', 15, ZACHT) : ords.map(([n, y]) => lijn([[Tx + 4, 160], [Px, y]], c, n === B.n ? 3 : 1.2, n === B.n ? '' : 'opacity=".55"') + `<ellipse cx="${Px}" cy="${f(y)}" rx="4" ry="7" fill="${c}"/>` + tx(Px + 12, y + 5, String(Math.abs(n)), 'start', 15, n === B.n ? INKT : ZACHT)).join('') + (B.n ? tx(Tx + 62, 160 - 31 * Math.tan(h) + 6, 'α', 'middle', 16) : ''));
    const drie = dicht || !B.n ? '' : lijn([[Sx, y1], [Sx + weg * co, y2 - weg * si]], INKT, 1.8, stip) + lijn([[Sx, y2], [Sx + weg * co, y2 - weg * si]], VAK, 7, 'opacity=".45"') + tx(Sx + weg * co / 2 + 12, y2 - weg * si / 2 + 26, `${B.n === 1 ? '' : B.n}λ`, 'start', 18, VAK);
    return {vast: spl + maat(Sx - 22, y1, Sx - 22, y2) + tx(Sx - 32, (y1 + y2) / 2 + 6, 'd', 'end', 18) + rechts + tx(Sx + 12, 22, 'sterk vergroot', 'start', 13, ZACHT) + tx(6, 324, dicht || B.geheim ? `${B.N} lijnen per mm` : `d = ${k(d)} µm · λ = ${Math.round(B.nm)} nm`, 'start', 14) + (dicht ? '' : tx(474, 324, `α = ${k(al)}°`, 'end', 14)),
      los: t => inval(t) + drie + (dicht ? '' : straal(y1, t) + straal(y2, t)), eind: .5,
      label: `Licht valt op een tralie met ${B.N} lijnen per millimeter.${dicht ? '' : ` Orde ${B.n} zit onder een hoek van ${k(al)} graden. Het wegverschil is dan ${B.n} golflengte.`}`, legenda: dicht || !B.n ? [] : [[VAK, 'wegverschil d·sin α']]};
  },
  doppler(B) {
    const c = 62, T = .42, vb = B.rel * c, y = B.ster ? 100 : 150, H = B.ster ? 200 : 300, D = 6, x0 = 230 - vb * D / 2, a = !B.dicht, l = lamDoppler(1, B.rel), naam = B.ster ? 'ster' : 'bron';
    const oor = (x, t) => bol(x, y, 9, '#f3d3b3') + tx(x, y + 28, t, 'middle', 14, ZACHT), X = nm => 240 + (nm - B.l0) / Math.max(.2, Math.abs(B.dl)) * 90;
    const spec = B.ster ? tx(8, 226, 'op aarde', 'start', 14, ZACHT) + tx(8, 278, 'van de ster', 'start', 14, ZACHT) + [232, 284].map((yy, i) => `<rect x="110" y="${yy - 18}" width="350" height="26" fill="hsl(${B.l0 > 640 ? 0 : B.l0 > 580 ? 45 : 200} 75% 78%)" stroke="${INKT}" stroke-width="1.5"/>` + lijn([[X(B.l0 + i * B.dl), yy - 17], [X(B.l0 + i * B.dl), yy + 7]], INKT, 4)).join('') + tx(460, 322, 'langere golflengte →', 'end', 14, ZACHT) + lijn([[X(B.l0), 242], [X(B.l0), 264]], GRIJS, 1.5, stip) : '';
    const bw = (t) => { const u = t % D, o = []; for (let i = Math.floor((u + 6) / T); i >= 0; i--) { const te = i * T - 6, r = c * (u - te); if (r > 2 && r < 480 && te <= u) o.push(`<circle cx="${f(x0 + vb * te)}" cy="${y}" r="${f(r)}" fill="none" stroke="${BLAUW}" stroke-width="2" opacity=".6"/>`); } const xb = x0 + vb * u; return `<g clip-path="url(#dg)">${o.join('')}</g>` + bol(xb, y, 12, B.ster ? '#f2c14e' : LICHT) + (Math.abs(vb) > 2 && a ? pijl(xb, y - 22, Math.sign(vb) * 44, 0, VAK, 5) : ''); };
    return {vast: `<defs><clipPath id="dg"><rect x="4" y="6" width="472" height="${H}"/></clipPath></defs>` + spec + (B.ster ? '' : tx(8, 322, `links λ = ${k(l)}·λ₀`, 'start', 15) + tx(472, 322, `rechts λ = ${k(lamDoppler(1, -B.rel))}·λ₀`, 'end', 15)),
      los: t => (a ? bw(t) : bol(230, y, 12, '#f2c14e')) + (B.ster ? oor(26, 'aarde') : oor(26, '') + oor(454, '')), eind: 3,
      label: a ? `Een ${naam} ${B.rel === 0 ? 'staat stil. De golven zijn naar alle kanten even lang' : `beweegt naar ${B.rel > 0 ? 'rechts' : 'links'}. Voor de ${naam} liggen de golven dichter bij elkaar, erachter verder uit elkaar`}.` : `Een spectraallijn op aarde en dezelfde lijn van de ster, met een ${B.dl > 0 ? 'langere' : 'kortere'} golflengte.`, legenda: []};
  }
};
export const SCENES = Object.keys(S);
export const teken = B => S[B.scene](B);
