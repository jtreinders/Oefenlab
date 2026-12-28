/* Hulpveld — animaties op een stuk veld, van boven gezien, voor de hulpknoppen in de zes sportlabs (#2276).
   Bouwt voort op gedeeld/scenebeeld.js. Plekken staan in meter: x van links naar rechts, y van boven naar beneden.
     maakVeld('voetbal')('naam', { naam, kader: [x0, y0, x1, y1], scenes: [['Zin.', { A6: [60, 30], B4: [80, 30], bal: 'A6' }]], extra })
   In een scène: A1… (blauw) en B1… (oranje) zijn spelers, bal: een plek of een speler ('A6'). Alleen voor die ene scène:
   pijl: [[van, naar, kleur?]], ring: { A9: 'goed' | 'fout' | 'let' }, tekst: [[x, y, 'woord']]. Getallen met een eigen naam gaan naar `extra`. */
import '../gedeeld/uitleghulp.js';
import '../gedeeld/scenebeeld.js';
const S = window.SceneBeeld, { T, C, G, pijl, n1, INKT, BLAUW, ORANJE, GOED, FOUT } = S;
const KLEUR = { goed: GOED, fout: FOUT, let: '#ffd24d' };

const vak = (x, y, b, h) => `M${x} ${y}h${b}v${h}h${-b}z`;
const rond = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
/* Beide kanten: f(x-functie, richting). */
const twee = (L, f) => f(d => d, 1) + f(d => L - d, -1);
const halfrond = (X, s, my, half, r) => { const h = Math.min(r, my - half), dx = Math.sqrt(r * r - h * h); return `M${X(dx)} ${my - half - h}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${X(r)} ${my - half}V${my + half}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${X(dx)} ${my + half + h}`; };
export const VELDEN = {
  voetbal: { L: 105, W: 68, gras: 1, lijnen: vak(0, 0, 105, 68) + 'M52.5 0V68' + rond(52.5, 34, 9.15) + rond(52.5, 34, .3) + twee(105, (X, s) => vak(X(0), 13.84, 16.5 * s, 40.32) + vak(X(0), 24.84, 5.5 * s, 18.32) + rond(X(11), 34, .3) + `M${X(16.5)} 26.69A9.15 9.15 0 0 ${s > 0 ? 1 : 0} ${X(16.5)} 41.31`), doel: [3.66, 2] },
  volleybal: { L: 18, W: 9, lijnen: vak(0, 0, 18, 9) + 'M6 0V9M12 0V9', net: 9 },
  basketbal: { L: 28, W: 15, lijnen: vak(0, 0, 28, 15) + 'M14 0V15' + rond(14, 7.5, 1.8) + twee(28, (X, s) => vak(X(0), 5.05, 5.8 * s, 4.9) + `M${X(5.8)} 5.7A1.8 1.8 0 0 ${s > 0 ? 1 : 0} ${X(5.8)} 9.3` + `M${X(0)} .9H${X(2.99)}A6.75 6.75 0 0 ${s > 0 ? 1 : 0} ${X(2.99)} 14.1H${X(0)}` + `M${X(1.2)} 6.6V8.4`), ring: 1.575 },
  handbal: { L: 40, W: 20, lijnen: vak(0, 0, 40, 20) + 'M20 0V20' + rond(20, 10, 2) + twee(40, (X, s) => halfrond(X, s, 10, 1.5, 6) + `M${X(7)} 9.5V10.5M${X(4)} 9.7V10.3`), stippel: twee(40, (X, s) => halfrond(X, s, 10, 1.5, 9)), doel: [1.5, 1] },
  hockey: { L: 91.4, W: 55, gras: 1, lijnen: vak(0, 0, 91.4, 55) + 'M45.7 0V55' + twee(91.4, (X, s) => halfrond(X, s, 27.5, 1.83, 14.63) + `M${X(22.9)} 0V55` + rond(X(6.4), 27.5, .2)), doel: [1.83, 1.2] },
  korfbal: { L: 40, W: 20, lijnen: vak(0, 0, 40, 20) + 'M20 0V20' + twee(40, X => rond(X(40 / 6 + 2.5), 10, .12)), stippel: twee(40, X => rond(X(40 / 6 + 2.5), 10, 2.5)), paal: 40 / 6 }
};

export const maakVeld = sport => {
  const F = VELDEN[sport], my = F.W / 2, lijn = F.gras ? '#fff' : '#395169';
  return (sleutel, { naam, kader, scenes, extra, duur, straal = 12, achter }) => {
    const [x0, y0, x1, y1] = kader, sc = 360 / (x1 - x0), h = Math.round((y1 - y0) * sc), X = x => (x - x0) * sc, Y = y => (y - y0) * sc;
    const strook = (d, r, dik, s) => `<path d="${d}" fill="none" stroke="${r}" stroke-width="${dik}" vector-effect="non-scaling-stroke"${s ? ` stroke-dasharray="${s}"` : ''}/>`;
    const grond = `<rect width="360" height="${h}" fill="${F.gras ? '#d5e8dc' : '#e6edf2'}"/><g transform="translate(${n1(-x0 * sc)} ${n1(-y0 * sc)}) scale(${sc.toFixed(4)})"><rect width="${F.L}" height="${F.W}" fill="${F.gras ? '#3d8265' : sport === 'volleybal' ? '#f0c3a8' : '#f0d6ae'}"/>${strook(F.lijnen, lijn, 2)}${F.stippel ? strook(F.stippel, lijn, 2, '7 6') : ''}`
      + (F.doel ? twee(F.L, (Q, s) => strook(vak(Q(0), my - F.doel[0], -F.doel[1] * s, 2 * F.doel[0]), INKT, 3)) : '') + (F.ring ? twee(F.L, Q => strook(rond(Q(F.ring), my, .3), '#c2410c', 4)) : '')
      + (F.paal ? twee(F.L, Q => `<circle cx="${Q(F.paal)}" cy="${my}" r=".34" fill="#ecc34a" stroke="#6b5420" stroke-width="2" vector-effect="non-scaling-stroke"/>`) : '') + (F.net ? strook(`M9 -.6V9.6`, INKT, 5) + strook('M9 -.6V9.6', '#fff', 1.6, '4 3') : '') + '</g>';
    /* 'bal bij A6' wordt een plek: vlak naast het shirt. */
    let staat = {}; const klaar = scenes.map(([z, s = {}]) => {
      staat = { ...staat, ...s }; const uit = { ...s };
      if (typeof staat.bal === 'string') uit.bal = [staat[staat.bal][0] + 11 / sc, staat[staat.bal][1] + 11 / sc];
      if (s.pijl) uit.pijl = undefined; delete uit.pijl; delete uit.ring; delete uit.tekst;
      return [z, { ...uit, nr: undefined }];
    });
    const kies = i => scenes[i][1] || {};
    window.SceneBeeld.maak(sleutel, { naam, h, duur, scenes: klaar, model: { scenes, kader }, teken: (s, nu) => {
      const e = kies(nu.fase), bij = p => typeof p === 'string' ? s[p] : p, u = nu.fase ? nu.u : 1;
      const shirt = id => { const [x, y] = s[id], r = e.ring?.[id]; return (r ? C(X(x), Y(y), straal + 5.5, { k: 'none', r: KLEUR[r], d: 4, v: u }) : '') + C(X(x), Y(y), straal, { k: id[0] === 'A' ? BLAUW : ORANJE, r: '#fff' }) + T(X(x), Y(y) + 5, id.slice(1), { m: 14, k: '#fff', halo: false }); };
      const pijlen = (e.pijl || []).map(([a, b, k]) => { const p = bij(a), q = bij(b), l = Math.hypot(X(q[0]) - X(p[0]), Y(q[1]) - Y(p[1])) || 1, g = typeof a === 'string' ? (straal + 3) / l : 0, w = typeof b === 'string' ? 1 - (straal + 5) / l : 1; const m = f => [X(p[0]) + (X(q[0]) - X(p[0])) * f, Y(p[1]) + (Y(q[1]) - Y(p[1])) * f]; return l < 34 ? '' : pijl(...m(g), ...m(w), { r: KLEUR[k] || INKT, d: 3.5, groei: u }); }).join('');
      return grond + (achter ? achter(s, { X, Y, sc, u, fase: nu.fase }) : '') + pijlen + Object.keys(s).filter(k => /^[AB]\d+$/.test(k) && s[k]).map(shirt).join('')
        + (Array.isArray(s.bal) ? C(X(s.bal[0]), Y(s.bal[1]), 6, { k: '#ffd24d', r: INKT }) : '') + (extra ? extra(s, { X, Y, sc, u, fase: nu.fase }) : '') + (e.tekst || []).map(([x, y, t]) => T(X(x), Y(y), t, { v: u })).join('');
    } });
  };
};
export const hulp = S.tekst;

/* Van opzij gezien: vloer, bal en voetafdrukken. */
export const vloer = (y, h, k = '#e9cfa6') => S.R(0, y, 360, h - y, {k, r: false, rx: 0});
export const bol = (x, y, r = 8, k = '#e58a2e', v) => C(x, y, r, {k, v});
/* Een voetafdruk van boven; hoek 0 wijst naar rechts, k = kleur. */
export const voet = (x, y, hoek = 0, k = INKT, v = 1, m = 1) => G(v, `<ellipse cx="6" cy="0" rx="13" ry="7.5" fill="${k}"/><ellipse cx="-13" cy="0" rx="7" ry="6" fill="${k}"/>`, `translate(${n1(x)} ${n1(y)}) rotate(${n1(hoek)}) scale(${m})`);
/* Loopbenen: slinger met de afgelegde weg, zodat de benen bewegen zolang iemand verplaatst. */
export const loopt = (x, wijd = 24, pas = 30) => { const h = wijd * Math.sin(x / pas * Math.PI); return [-h, h]; };
/* Een boog (worp, stuit) van a naar b: hoogte = hoeveel hij boven de rechte lijn uitkomt. */
export const boog = (a, b, u, hoogte) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 4 * hoogte * u * (1 - u)];
