/* =====================================================================
   Heelallab – de sterrenhemel vanaf Nederland (2D)
   - Twee weergaven:
     'hemel': je kijkt vanaf Nederland (52,1° N, 5,3° O) naar het noorden,
              oosten, zuiden of westen. Sterren draaien om de Poolster.
     'kaart': een stuk sterrenhemel met de baan van een planeet tussen de
              sterren (een paar maanden, met een punt per dag).
   - Sterren: ruim 60 heldere sterren met echte posities (J2000, afgerond).
   - Planeten: baangegevens JPL (Standish, geldig 1800–2050), dezelfde als
     in Schaal van het universum.
   ===================================================================== */
const D2R = Math.PI / 180, EPS = 23.4393 * D2R, J2000 = 2451545;
const LAT = 52.1 * D2R, LON = 5.3 * D2R;

/* naam, RA (uur), Dec (°), helderheid (magnitude), toon naam */
const STERREN = [
  ['Poolster', 2.530, 89.264, 2.0, 1], ['Kochab', 14.845, 74.156, 2.1], ['Pherkad', 15.345, 71.834, 3.0], ['', 17.537, 86.586, 4.4], ['', 16.766, 82.037, 4.2], ['', 15.734, 77.794, 4.3], ['', 16.292, 75.755, 5.0],
  ['Dubhe', 11.062, 61.751, 1.8], ['Merak', 11.031, 56.382, 2.4], ['Phecda', 11.897, 53.695, 2.4], ['Megrez', 12.257, 57.033, 3.3], ['Alioth', 12.900, 55.960, 1.8], ['Mizar', 13.399, 54.925, 2.2], ['Alkaid', 13.792, 49.313, 1.9],
  ['Caph', 0.153, 59.150, 2.3], ['Schedar', 0.675, 56.537, 2.2], ['', 0.945, 60.717, 2.2], ['Ruchbah', 1.430, 60.235, 2.7], ['Segin', 1.907, 63.670, 3.4],
  ['Betelgeuze', 5.919, 7.407, 0.5, 1], ['Rigel', 5.242, -8.202, 0.1, 1], ['Bellatrix', 5.419, 6.350, 1.6], ['Mintaka', 5.533, -0.299, 2.2], ['Alnilam', 5.604, -1.202, 1.7], ['Alnitak', 5.679, -1.943, 1.8], ['Saiph', 5.796, -9.670, 2.1],
  ['Sirius', 6.752, -16.716, -1.46, 1], ['Procyon', 7.655, 5.225, 0.4], ['Aldebaran', 4.599, 16.509, 0.9, 1], ['Elnath', 5.438, 28.608, 1.7], ['Zevengesternte', 3.791, 24.105, 2.9, 1], ['Capella', 5.278, 45.998, 0.1, 1],
  ['Castor', 7.577, 31.888, 1.6], ['Pollux', 7.755, 28.026, 1.1], ['Regulus', 10.140, 11.967, 1.4, 1], ['Denebola', 11.818, 14.572, 2.1], ['Algieba', 10.333, 19.842, 2.0], ['Zosma', 11.235, 20.524, 2.6],
  ['Arcturus', 14.261, 19.182, -0.05, 1], ['Spica', 13.420, -11.161, 1.0], ['Vega', 18.616, 38.784, 0.0, 1], ['Deneb', 20.690, 45.280, 1.25, 1], ['Altair', 19.846, 8.868, 0.8, 1],
  ['Sadr', 20.370, 40.257, 2.2], ['Albireo', 19.512, 27.960, 3.1], ['', 20.770, 33.970, 2.5], ['', 19.750, 45.131, 2.9], ['Antares', 16.490, -26.432, 1.0],
  ['Markab', 23.079, 15.205, 2.5], ['Scheat', 23.063, 28.083, 2.4], ['Algenib', 0.221, 15.184, 2.8], ['Alpheratz', 0.140, 29.091, 2.1], ['Mirach', 1.162, 35.621, 2.1], ['Almach', 2.065, 42.330, 2.1],
  ['Mirfak', 3.405, 49.861, 1.8], ['Algol', 3.136, 40.956, 2.1], ['Fomalhaut', 22.961, -29.622, 1.2], ['Hamal', 2.120, 23.463, 2.0],
  ['', 12.694, -1.449, 2.7], ['', 11.845, 1.765, 3.6], ['', 13.036, 10.959, 2.8], ['', 14.718, 27.074, 2.4]
].map(([naam, ra, dec, mag, toon]) => ({naam, ra: ra * 15 * D2R, dec: dec * D2R, mag, toon: !!toon}));
const S_ = n => STERREN.findIndex(s => s.naam === n);
/* sterrenbeelden: naam en lijnen (indexen in STERREN) */
const BEELDEN = [
  ['Grote Beer', [['Dubhe', 'Merak'], ['Merak', 'Phecda'], ['Phecda', 'Megrez'], ['Megrez', 'Dubhe'], ['Megrez', 'Alioth'], ['Alioth', 'Mizar'], ['Mizar', 'Alkaid']]],
  ['Kleine Beer', [[0, 3], [3, 4], [4, 5], [5, 6], [6, 2], [2, 1], [1, 5]]],
  ['Cassiopeia', [['Caph', 'Schedar'], ['Schedar', 16], [16, 'Ruchbah'], ['Ruchbah', 'Segin']]],
  ['Orion', [['Betelgeuze', 'Bellatrix'], ['Bellatrix', 'Mintaka'], ['Mintaka', 'Alnilam'], ['Alnilam', 'Alnitak'], ['Alnitak', 'Betelgeuze'], ['Mintaka', 'Rigel'], ['Alnitak', 'Saiph']]],
  ['Stier', [['Aldebaran', 'Elnath']]], ['Tweelingen', [['Castor', 'Pollux']]],
  ['Leeuw', [['Regulus', 'Algieba'], ['Algieba', 'Zosma'], ['Zosma', 'Denebola'], ['Denebola', 'Regulus']]],
  ['Zwaan', [['Deneb', 'Sadr'], ['Sadr', 'Albireo'], ['Sadr', 45], ['Sadr', 46]]],
  ['Pegasus', [['Markab', 'Scheat'], ['Scheat', 'Alpheratz'], ['Alpheratz', 'Algenib'], ['Algenib', 'Markab']]],
  ['Andromeda', [['Alpheratz', 'Mirach'], ['Mirach', 'Almach']]],
  ['Maagd', [['Spica', 58], [58, 59], [58, 60]]], ['Ossenhoeder', [['Arcturus', 61]]]
].map(([naam, l]) => ({naam, lijnen: l.map(p => p.map(x => typeof x === 'number' ? x : S_(x)))}));

/* sterren vergelijken: straal (× zon), temperatuur buitenkant (K), afstand (lichtjaar), kleur */
export const STERDATA = [
  {naam: 'Proxima Centauri', r: 0.15, t: 3000, lj: 4.2, kleur: 'rood'},
  {naam: 'zon', r: 1, t: 5800, lj: 0, kleur: 'geelwit'},
  {naam: 'Sirius', r: 1.7, t: 9900, lj: 8.6, kleur: 'wit'},
  {naam: 'Bellatrix', r: 5.8, t: 22000, lj: 250, kleur: 'blauwwit'},
  {naam: 'Poolster', r: 37, t: 6000, lj: 430, kleur: 'geelwit'},
  {naam: 'Aldebaran', r: 44, t: 3900, lj: 65, kleur: 'oranje'},
  {naam: 'Rigel', r: 79, t: 12000, lj: 860, kleur: 'blauwwit'},
  {naam: 'Suhail', r: 210, t: 4000, lj: 545, kleur: 'oranje'},
  {naam: 'Antares', r: 680, t: 3600, lj: 550, kleur: 'rood'},
  {naam: 'Betelgeuze', r: 750, t: 3600, lj: 550, kleur: 'rood'}
];
/* kleur bij een temperatuur (benadering van de kleur die je ziet) */
const TK = [[3000, [255, 170, 100]], [3600, [255, 190, 125]], [4000, [255, 205, 150]], [5000, [255, 228, 196]], [5800, [255, 243, 228]], [7000, [248, 247, 255]], [9500, [222, 231, 255]], [12000, [200, 215, 255]], [22000, [170, 192, 255]], [40000, [155, 180, 255]]];
export function sterKleur(t) {
  let i = 0; while (i < TK.length - 2 && t > TK[i + 1][0]) i++;
  const [t0, a] = TK[i], [t1, b] = TK[i + 1], f = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`;
}
/* galactische coördinaten → equatoriaal (voor de band van de Melkweg) */
const AG = 192.85948 * D2R, DG = 27.12825 * D2R, LNCP = 122.93192 * D2R;
export function galNaarEq(l, b) {
  const sd = Math.sin(b) * Math.sin(DG) + Math.cos(b) * Math.cos(DG) * Math.cos(LNCP - l);
  const ra = AG + Math.atan2(Math.cos(b) * Math.sin(LNCP - l), Math.sin(b) * Math.cos(DG) - Math.cos(b) * Math.sin(DG) * Math.cos(LNCP - l));
  return {ra: (ra + 4 * Math.PI) % (2 * Math.PI), dec: Math.asin(sd)};
}
const BAND = [];
for (let l = 0; l < 360; l += 2.5) for (const b of [-9, -5, -1.5, 1.5, 5, 9]) BAND.push({...galNaarEq(l * D2R, b * D2R), w: (.45 + .55 * Math.pow(Math.cos(l * D2R / 2), 2)) * (1 - Math.abs(b) / 14)});

/* planeten */
const ELEM = {
  mercurius: [0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593, 149472.67411175],
  venus:     [0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255, 58517.81538729],
  aarde:     [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0, 35999.37244981],
  mars:      [1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 19140.30268499],
  jupiter:   [5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, 3034.74612775],
  saturnus:  [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, 1222.49362201]
};
export const PLANEET = {mercurius: ['Mercurius', '#d9cbb8'], venus: ['Venus', '#fff6d8'], mars: ['Mars', '#ff9a6a'], jupiter: ['Jupiter', '#ffe6bf'], saturnus: ['Saturnus', '#f3dca2']};
function kepler(el, T) {
  const [a, e, Ig, L0, wb, Om, Ld] = el, I = Ig * D2R, O = Om * D2R, w = (wb - Om) * D2R;
  const M = ((L0 + Ld * T - wb) % 360) * D2R;
  let E = M + e * Math.sin(M);
  for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(I), sI = Math.sin(I);
  return [(cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp, (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp, (sw * sI) * xp + (cw * sI) * yp];
}
const eclNaarEq = ([x, y, z]) => { const ye = y * Math.cos(EPS) - z * Math.sin(EPS), ze = y * Math.sin(EPS) + z * Math.cos(EPS);
  return {ra: (Math.atan2(ye, x) + 2 * Math.PI) % (2 * Math.PI), dec: Math.atan2(ze, Math.hypot(x, ye))}; };
export function planeetRaDec(id, jd) {
  const T = (jd - J2000) / 36525, p = kepler(ELEM[id], T), e = kepler(ELEM.aarde, T);
  return eclNaarEq([p[0] - e[0], p[1] - e[1], p[2] - e[2]]);
}
const zonRaDec = jd => { const e = kepler(ELEM.aarde, (jd - J2000) / 36525); return eclNaarEq([-e[0], -e[1], -e[2]]); };
const lst = jd => (280.46061837 + 360.98564736629 * (jd - J2000)) * D2R + LON;
export function horizon(ra, dec, jd) {
  const H = lst(jd) - ra;
  const alt = Math.asin(Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.cos(dec) * Math.sin(H), Math.sin(dec) * Math.cos(LAT) - Math.cos(dec) * Math.cos(H) * Math.sin(LAT));
  return {alt, az: (az + 2 * Math.PI) % (2 * Math.PI)};
}
export const zonHoogte = jd => { const z = zonRaDec(jd); return horizon(z.ra, z.dec, jd).alt / D2R; };
const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

export function maakSterrenhemel(houder, opties = {}) {
  const canvas = document.createElement('canvas'); canvas.className = 'cv3d';
  canvas.setAttribute('role', 'img'); houder.append(canvas);
  const g = canvas.getContext('2d');
  const S = {modus: 'hemel', richting: 0, jd: 2461355, jdStart: null, sporen: false, namen: true, beelden: true, planeten: true,
    kaart: {planeet: 'mars', jd0: 2461355, dagen: 180, dag: 0, vast: null}, markeer: null, verberg: null, vuil: true, actief: true,
    melkweg: true, kaartMarkeer: null, verbergRichting: false, tot: 6, kaartMidden: {}};
  let W = 1, H = 1, dpr = 1;
  function maat() { const r = houder.getBoundingClientRect(); W = Math.max(10, r.width); H = Math.max(10, r.height); dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); S.vuil = true; }
  new ResizeObserver(maat).observe(houder); maat();

  const grootte = mag => Math.max(.9, 3.6 - mag * .75);
  function ster(x, y, r, kleur = '#fff', gloed = false) {
    if (gloed) { g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(x, y, r * 2.4, 0, 7); g.fill(); }
    g.fillStyle = kleur; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  function tekst(t, x, y, kleur = '#c9d2e6', grootte = 12, vet = false, uitlijn = 'left') {
    g.font = `${vet ? 700 : 600} ${grootte}px "Atkinson Hyperlegible", system-ui, sans-serif`; g.textAlign = uitlijn;
    g.lineWidth = 3; g.strokeStyle = 'rgba(5,7,15,.85)'; g.strokeText(t, x, y); g.fillStyle = kleur; g.fillText(t, x, y);
  }

  /* ---------- hemel vanaf Nederland ---------- */
  function hemelProj() {
    const horizonY = H - 34, k = Math.min(W / (150 * D2R), (horizonY - 14) / (92 * D2R));
    return {horizonY, k, cx: W / 2};
  }
  function naarScherm(alt, az, p) { return [p.cx + wrap(az - S.richting) * p.k, p.horizonY - alt * p.k]; }
  function tekenHemel() {
    const p = hemelProj(), zh = zonHoogte(S.jd);
    /* lucht: schemering als de zon minder dan 12° onder de horizon staat */
    const licht = Math.max(0, Math.min(1, (zh + 12) / 14));
    const bov = `rgb(${5 + 40 * licht},${8 + 70 * licht},${20 + 120 * licht})`, ond = `rgb(${12 + 90 * licht},${16 + 110 * licht},${36 + 150 * licht})`;
    const gr = g.createLinearGradient(0, 0, 0, p.horizonY); gr.addColorStop(0, bov); gr.addColorStop(1, ond); g.fillStyle = gr; g.fillRect(0, 0, W, p.horizonY);
    const zicht = 1 - Math.max(0, Math.min(1, (zh + 6) / 8));      // sterren verdwijnen in de schemering
    /* hoogtelijnen */
    g.strokeStyle = 'rgba(160,180,230,.16)'; g.lineWidth = 1;
    for (const a of [30, 60]) { const y = p.horizonY - a * D2R * p.k; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); g.setLineDash([]); tekst(a + '°', 6, y - 4, 'rgba(201,210,230,.7)', 11); }
    const pos = STERREN.map(s => horizon(s.ra, s.dec, S.jd));
    /* sporen: waar de sterren sinds het begin hebben gestaan */
    if (S.sporen && S.jdStart !== null && S.jd > S.jdStart) {
      g.lineWidth = 1.3;
      STERREN.forEach((s, i) => {
        if (s.mag > 3.4) return;
        g.lineWidth = 1.3; g.strokeStyle = `rgba(200,215,255,${.25 + .4 * Math.max(0, (2.5 - s.mag) / 3)})`; g.beginPath();
        let vorig = null;
        for (let t = S.jdStart; t <= S.jd + 1e-6; t += 1 / 288) {
          const h = horizon(s.ra, s.dec, t), [x, y] = naarScherm(h.alt, h.az, p);
          if (h.alt < 0 || (vorig && Math.abs(x - vorig) > W / 2)) { vorig = null; continue; }
          vorig === null ? g.moveTo(x, y) : g.lineTo(x, y); vorig = x;
        }
        g.stroke();
      });
    }
    /* sterrenbeelden */
    if (S.beelden && zicht > .05) {
      for (const b of BEELDEN) {
        g.strokeStyle = `rgba(150,180,255,${.45 * zicht})`; g.lineWidth = 1.2;
        let n = 0, sx = 0, sy = 0;
        for (const [i, j] of b.lijnen) {
          const a = pos[i], c = pos[j]; if (a.alt < 0 || c.alt < 0) continue;
          const [x1, y1] = naarScherm(a.alt, a.az, p), [x2, y2] = naarScherm(c.alt, c.az, p);
          if (Math.abs(x1 - x2) > W / 2) continue;
          g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); n++; sx += x1 + x2; sy += y1 + y2;
        }
        if (n && S.namen) tekst(b.naam, sx / (2 * n), sy / (2 * n) + 18, `rgba(165,190,255,${zicht})`, 12, false, 'center');
      }
    }
    /* sterren */
    STERREN.forEach((s, i) => {
      const h = pos[i]; if (h.alt < 0) return;
      const [x, y] = naarScherm(h.alt, h.az, p); if (x < -10 || x > W + 10) return;
      ster(x, y, grootte(s.mag), `rgba(255,255,255,${zicht})`, s.mag < 1);
      if (S.namen && s.toon && zicht > .3 && S.verberg !== s.naam) tekst(s.naam, x + 6, y - 6, '#e7ecf7', 12);
    });
    /* planeten */
    if (S.planeten) for (const id in PLANEET) {
      const q = planeetRaDec(id, S.jd), h = horizon(q.ra, q.dec, S.jd); if (h.alt < 0) continue;
      const [x, y] = naarScherm(h.alt, h.az, p); if (x < -10 || x > W + 10) continue;
      const helder = id === 'venus' || id === 'jupiter' ? 3.4 : 2.6;
      ster(x, y, helder, PLANEET[id][1], true);
      if (S.namen && zicht > .1 + (id === 'venus' ? -1 : 0)) tekst(PLANEET[id][0], x + 7, y + 14, PLANEET[id][1], 12, true);
    }
    /* grond en windrichtingen */
    g.fillStyle = '#0d1a12'; g.fillRect(0, p.horizonY, W, H - p.horizonY);
    g.strokeStyle = '#3e5a46'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, p.horizonY); g.lineTo(W, p.horizonY); g.stroke();
    const WR = [['N', 0], ['NO', 45], ['O', 90], ['ZO', 135], ['Z', 180], ['ZW', 225], ['W', 270], ['NW', 315]];
    for (const [t, a] of WR) { const x = p.cx + wrap(a * D2R - S.richting) * p.k; if (x < -20 || x > W + 20) continue;
      tekst(t, x, p.horizonY + 22, t.length === 1 ? '#ffd27a' : '#9fb2d6', t.length === 1 ? 15 : 12, t.length === 1, 'center'); }
    /* markering voor een vraag */
    if (S.markeer) { const s = STERREN[S_(S.markeer)], h = horizon(s.ra, s.dec, S.jd), [x, y] = naarScherm(h.alt, h.az, p);
      g.strokeStyle = '#ffd479'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 11, 0, 7); g.stroke(); }
  }

  /* ---------- kaart: planeet tussen de sterren ---------- */
  function kaartPunten() {
    const K = S.kaart, pts = [];
    for (let d = 0; d <= K.dagen; d++) pts.push(planeetRaDec(K.planeet, K.jd0 + d));
    return pts;
  }
  let kaartCache = null;
  function tekenKaart() {
    const K = S.kaart, sleutel = K.planeet + K.jd0 + K.dagen;
    if (!kaartCache || kaartCache.sleutel !== sleutel) {
      const pts = kaartPunten();
      /* midden van het pad */
      let sx = 0, sy = 0; for (const q of pts) { sx += Math.cos(q.ra); sy += Math.sin(q.ra); }
      const ra0 = Math.atan2(sy, sx), dec0 = pts.reduce((a, q) => a + q.dec, 0) / pts.length;
      let maxdx = 0, maxdy = 0; for (const q of pts) { maxdx = Math.max(maxdx, Math.abs(wrap(q.ra - ra0)) * Math.cos(dec0)); maxdy = Math.max(maxdy, Math.abs(q.dec - dec0)); }
      kaartCache = {sleutel, pts, ra0, dec0, bx: Math.max(maxdx * 1.35, 26 * D2R), by: Math.max(maxdy * 1.6, 19 * D2R)};
    }
    const C = kaartCache;
    g.fillStyle = '#060a17'; g.fillRect(0, 0, W, H);
    const k = Math.min(W / (2 * C.bx), H / (2 * C.by)), cx = W / 2, cy = H / 2;
    const P = (ra, dec) => [cx - wrap(ra - C.ra0) * Math.cos(C.dec0) * k, cy - (dec - C.dec0) * k];   // oosten links, zoals je naar het zuiden kijkt
    const binnen = ([x, y]) => x > -20 && x < W + 20 && y > -20 && y < H + 20;
    /* raster */
    g.strokeStyle = 'rgba(120,140,190,.12)'; g.lineWidth = 1;
    for (let d = -80; d <= 80; d += 10) { const y = cy - (d * D2R - C.dec0) * k; if (y > 0 && y < H) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } }
    /* ecliptica: de weg van de zon langs de hemel; planeten blijven daar dichtbij */
    g.strokeStyle = 'rgba(255,210,122,.35)'; g.setLineDash([6, 6]); g.beginPath(); let eerst = true;
    for (let l = 0; l <= 360; l += 1) { const q = eclNaarEq([Math.cos(l * D2R), Math.sin(l * D2R), 0]), xy = P(q.ra, q.dec);
      if (!binnen(xy)) { eerst = true; continue; } eerst ? g.moveTo(...xy) : g.lineTo(...xy); eerst = false; }
    g.stroke(); g.setLineDash([]);
    /* sterrenbeelden en sterren */
    if (S.beelden) {
      for (const b of BEELDEN) { g.strokeStyle = 'rgba(150,180,255,.45)'; g.lineWidth = 1.2; let n = 0, sx = 0, sy = 0;
        for (const [i, j] of b.lijnen) { const a = P(STERREN[i].ra, STERREN[i].dec), c = P(STERREN[j].ra, STERREN[j].dec);
          if (!binnen(a) && !binnen(c)) continue; g.beginPath(); g.moveTo(...a); g.lineTo(...c); g.stroke(); n++; sx += a[0] + c[0]; sy += a[1] + c[1]; }
        if (n && S.namen) tekst(b.naam, sx / (2 * n), sy / (2 * n) + 20, 'rgba(165,190,255,.95)', 12, false, 'center'); } }
    for (const s of STERREN) { const xy = P(s.ra, s.dec); if (!binnen(xy)) continue; ster(xy[0], xy[1], grootte(s.mag), '#fff', s.mag < 1);
      if (S.namen && s.naam && s.mag < 2) tekst(s.naam, xy[0] + 6, xy[1] - 6, '#e7ecf7', 12); }
    /* vaste momenten (vraag: drie foto's) */
    const kleur = PLANEET[K.planeet][1];
    if (K.vast) {
      K.vast.forEach(d => { const q = C.pts[d], xy = P(q.ra, q.dec); ster(xy[0], xy[1], grootte(1.6), '#fff', false); });   // wit: de kleur mag het antwoord niet verklappen
    } else {
      /* het pad met een punt per dag tot nu */
      g.fillStyle = kleur;
      for (let d = 0; d <= K.dag; d++) { const xy = P(C.pts[d].ra, C.pts[d].dec); g.globalAlpha = .55; g.beginPath(); g.arc(xy[0], xy[1], 1.6, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      /* maandlabels */
      let vorigeMaand = -1;
      for (let d = 0; d <= K.dag; d++) { const dt = new Date((K.jd0 + d - 2440587.5) * 864e5); if (dt.getUTCDate() === 1 && dt.getUTCMonth() !== vorigeMaand) { vorigeMaand = dt.getUTCMonth();
        const xy = P(C.pts[d].ra, C.pts[d].dec); g.fillStyle = kleur; g.beginPath(); g.arc(xy[0], xy[1], 3, 0, 7); g.fill();
        tekst('1 ' + dt.toLocaleDateString('nl-NL', {month: 'short', timeZone: 'UTC'}).replace('.', ''), xy[0], xy[1] + 18, '#e7ecf7', 11, false, 'center'); } }
      const q = C.pts[K.dag], xy = P(q.ra, q.dec);
      ster(xy[0], xy[1], 4.2, kleur, true);
      if (S.namen) tekst(PLANEET[K.planeet][0], xy[0] + 8, xy[1] - 8, kleur, 13, true);
    }
    /* letters bij een vraag */
    if (S.letters) for (const [t, ra, dec] of S.letters) { const xy = P(ra, dec); tekst(t, xy[0] - 14, xy[1] - 10, '#ffd479', 16, true, 'center'); }
    tekst('oost', 10, H - 10, '#9fb2d6', 12); tekst('west', W - 10, H - 10, '#9fb2d6', 12, false, 'right');
  }

  /* ---------- ronde sterrenkaart (zoals in een boek of app) ---------- */
  function tekenSterrenkaart() {
    g.fillStyle = '#f4f6fb'; g.fillRect(0, 0, W, H);
    const R = Math.max(5, Math.min(W / 2 - 50, H / 2 - 30)), cx = W / 2, cy = H / 2 + 2;
    const P = (alt, az) => { const r = R * (Math.PI / 2 - alt) / (Math.PI / 2); return [cx - r * Math.sin(az), cy - r * Math.cos(az)]; };   // noord boven, oost links
    g.fillStyle = '#0a1028'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip();
    if (S.melkweg) for (const p of BAND) { const h = horizon(p.ra, p.dec, S.jd); if (h.alt < -.1) continue; const [x, y] = P(h.alt, h.az);
      g.fillStyle = `rgba(190,205,255,${.07 * p.w})`; g.beginPath(); g.arc(x, y, R * .06, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(255,210,122,.45)'; g.setLineDash([5, 5]); g.lineWidth = 1.2; g.beginPath(); let eerst = true;
    for (let l = 0; l <= 360; l += 2) { const q = eclNaarEq([Math.cos(l * D2R), Math.sin(l * D2R), 0]), h = horizon(q.ra, q.dec, S.jd);
      if (h.alt < 0) { eerst = true; continue; } const xy = P(h.alt, h.az); eerst ? g.moveTo(...xy) : g.lineTo(...xy); eerst = false; }
    g.stroke(); g.setLineDash([]);
    const pos = STERREN.map(s => horizon(s.ra, s.dec, S.jd));
    const midden = {};
    for (const b of BEELDEN) { let n = 0, sx = 0, sy = 0;
      for (const [i, j] of b.lijnen) { const a = pos[i], c = pos[j]; if (a.alt < 0 || c.alt < 0) continue; const p1 = P(a.alt, a.az), p2 = P(c.alt, c.az);
        if (S.beelden) { g.strokeStyle = 'rgba(150,180,255,.55)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(...p1); g.lineTo(...p2); g.stroke(); }
        n++; sx += p1[0] + p2[0]; sy += p1[1] + p2[1]; }
      if (n) { midden[b.naam] = [sx / (2 * n), sy / (2 * n)]; if (S.namen && S.beelden) tekst(b.naam, sx / (2 * n), sy / (2 * n) + 16, 'rgba(175,198,255,1)', 12, false, 'center'); } }
    S.kaartMidden = midden;
    STERREN.forEach((s, i) => { const h = pos[i]; if (h.alt < 0) return; const [x, y] = P(h.alt, h.az);
      ster(x, y, grootte(s.mag) * .9, '#fff'); if (S.namen && s.toon && S.verberg !== s.naam) tekst(s.naam, x + 5, y - 5, '#e7ecf7', 11); });
    if (S.planeten) for (const id in PLANEET) { const q = planeetRaDec(id, S.jd), h = horizon(q.ra, q.dec, S.jd); if (h.alt < 0) continue; const [x, y] = P(h.alt, h.az);
      ster(x, y, 3, PLANEET[id][1], true); if (S.namen) tekst(PLANEET[id][0], x + 6, y + 13, PLANEET[id][1], 11, true); }
    if (S.kaartMarkeer) for (const [naam, letter] of S.kaartMarkeer) { const m = midden[naam]; if (!m) continue;
      g.strokeStyle = '#ffd479'; g.lineWidth = 2.5; g.setLineDash([6, 4]); g.beginPath(); g.arc(m[0], m[1], R * .17, 0, 7); g.stroke(); g.setLineDash([]);
      tekst(letter, m[0] + R * .17, m[1] - R * .15, '#ffd479', 18, true, 'center'); }
    g.restore();
    g.strokeStyle = '#1f2937'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
    const rand = (t, x, y) => { g.font = '700 14px "Atkinson Hyperlegible", system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#1f2937'; g.fillText(t, x, y); };
    if (!S.verbergRichting) { rand('NOORD', cx, cy - R - 10); rand('ZUID', cx, cy + R + 22); rand('OOST', Math.max(24, cx - R - 26), cy + 5); rand('WEST', Math.min(W - 24, cx + R + 26), cy + 5); }
  }
  /* ---------- sterren naast elkaar op schaal ---------- */
  function tekenSterren() {
    g.fillStyle = '#05070f'; g.fillRect(0, 0, W, H);
    const lijst = STERDATA.slice(0, S.tot + 1), grootst = lijst[lijst.length - 1].r;
    const gap = 14, basis = Math.max(40, H - 70), som = lijst.reduce((a, s) => a + 2 * Math.max(s.r, 0), 0);
    const k = Math.min((basis - 30) / (2 * grootst), (W - 50 - gap * (lijst.length - 1)) / som);
    let x = 30;
    lijst.forEach((s, i) => {
      const r = s.r * k, zicht = Math.max(r, 1.6), mx = x + Math.max(r, 2);
      const gr = g.createRadialGradient(mx - zicht * .25, basis - zicht - zicht * .25, zicht * .1, mx, basis - zicht, zicht);
      gr.addColorStop(0, '#fff'); gr.addColorStop(.6, sterKleur(s.t)); gr.addColorStop(1, sterKleur(s.t * .85));
      g.fillStyle = gr; g.beginPath(); g.arc(mx, basis - zicht, zicht, 0, 7); g.fill();
      const rij = r < 9 ? (i % 3) * 14 : 0;
      tekst(s.naam === 'Proxima Centauri' ? 'Proxima' : s.naam, mx, basis + 18 + rij, s.naam === 'zon' ? '#ffd479' : '#e7ecf7', 12, s.naam === 'zon', 'center');
      x = mx + Math.max(r, 2) + gap;
    });
    if (lijst.length > 1 && lijst[1].r * k < 1.5) tekst('De zon is hier kleiner dan één beeldpuntje.', 12, 22, '#ffd479', 13, true);
    g.strokeStyle = 'rgba(160,180,230,.25)'; g.beginPath(); g.moveTo(0, basis + .5); g.lineTo(W, basis + .5); g.stroke();
  }
  function teken() { if (!S.actief) return; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    ({hemel: tekenHemel, kaart: tekenKaart, sterrenkaart: tekenSterrenkaart, sterren: tekenSterren})[S.modus](); S.vuil = false; }
  function lus() { requestAnimationFrame(lus); if (S.vuil && !document.hidden) teken(); }
  requestAnimationFrame(lus);
  /* slepen = rondkijken */
  let sleep = null;
  canvas.addEventListener('pointerdown', e => { if (S.modus !== 'hemel') return; sleep = {x: e.clientX, r: S.richting}; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!sleep) return; const p = hemelProj(); S.richting = (sleep.r - (e.clientX - sleep.x) / p.k + 4 * Math.PI) % (2 * Math.PI); S.vuil = true; opties.opRichting && opties.opRichting(S.richting); });
  canvas.addEventListener('pointerup', () => { sleep = null; });
  houder.addEventListener('keydown', e => { if (S.modus !== 'hemel' || !S.actief) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { S.richting = (S.richting + (e.key === 'ArrowLeft' ? -10 : 10) * D2R + 2 * Math.PI) % (2 * Math.PI); S.vuil = true; opties.opRichting && opties.opRichting(S.richting); e.preventDefault(); } });

  const api = {
    S, STERREN,
    modus(m) { S.modus = m; canvas.setAttribute('aria-label', {hemel: 'De sterrenhemel vanaf Nederland. Sleep of gebruik de pijltjestoetsen om rond te kijken.', kaart: 'Een stuk sterrenhemel met de weg van een planeet tussen de sterren.',
      sterrenkaart: 'Een ronde sterrenkaart van de hemel boven Nederland. Noord boven, oost links.', sterren: 'Sterren naast elkaar op schaal, in hun eigen kleur.'}[m]); S.vuil = true; },
    melkweg(aan) { S.melkweg = aan; S.vuil = true; },
    kaartMarkeer(l) { S.kaartMarkeer = l; S.vuil = true; },
    zichtbareBeelden() { teken(); return Object.keys(S.kaartMidden); },
    verbergRichting(aan) { S.verbergRichting = aan; S.vuil = true; },
    tot(n) { S.tot = n; S.vuil = true; },
    BEELDEN,
    richting(graden) { S.richting = graden * D2R; S.vuil = true; },
    tijd(jd) { if (jd === undefined) return S.jd; S.jd = jd; S.vuil = true; },
    begin(jd) { S.jdStart = jd; S.vuil = true; },
    sporen(aan) { S.sporen = aan; S.vuil = true; },
    namen(aan) { S.namen = aan; S.vuil = true; },
    beelden(aan) { S.beelden = aan; S.vuil = true; },
    planeten(aan) { S.planeten = aan; S.vuil = true; },
    kaart(o) { Object.assign(S.kaart, o); S.kaart.dag = Math.max(0, Math.min(S.kaart.dagen, S.kaart.dag || 0)); S.vuil = true; },
    markeer(naam) { S.markeer = naam; S.vuil = true; },
    verberg(naam) { S.verberg = naam; S.vuil = true; },
    letters(l) { S.letters = l; S.vuil = true; },
    kaartPunt(d) { teken(); return kaartCache ? kaartCache.pts[d] : null; },
    actief(aan) { S.actief = aan; S.vuil = true; },
    teken
  };
  api.modus('hemel');
  return api;
}
