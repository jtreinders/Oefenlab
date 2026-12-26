/* =====================================================================
   Heelallab – plusstof in 2D
   'komeet'    : de baan van de komeet Halley om de zon (echte maten in AE),
                 met een staart die van de zon af wijst als de komeet dichtbij komt.
   'meteoor'   : een meteoroïde valt door de dampkring: meteoor of meteoriet.
   'satelliet' : een satelliet om de aarde; lage banen vallen na verloop van
                 tijd terug en de satelliet verbrandt.
   'exoplaneet': een planeet schuift voor een ster langs; de grafiek van de
                 helderheid laat een dipje zien.
   ===================================================================== */
const GM = 398600, RE = 6371;                                   // km³/s², km
export const omloopMin = h => 2 * Math.PI * Math.sqrt(Math.pow(RE + h, 3) / GM) / 60;
export const snelheid = h => Math.sqrt(GM / (RE + h));
/* levensduur (jaar) van een satelliet zonder bijsturen, ruwe waarden zoals in lesboeken */
export const levensduur = h => h <= 300 ? .25 : h <= 400 ? 1 : h <= 800 ? 300 : 1e5;
/* Halley: a = 17,8 AE, e = 0,967, omlooptijd 75,5 jaar, door het punt het dichtst bij de zon in februari 1986 */
export const HALLEY = {a: 17.8, e: .967, T: 75.5, t0: 1986.11};
const PLANEETBANEN = [['Mercurius', .39], ['Venus', .72], ['aarde', 1], ['Mars', 1.52], ['Jupiter', 5.2], ['Saturnus', 9.6], ['Uranus', 19.2], ['Neptunus', 30]];
export const EXO = {aarde: {naam: 'zo groot als de aarde', r: .0092}, neptunus: {naam: 'zo groot als Neptunus', r: .036}, jupiter: {naam: 'zo groot als Jupiter', r: .10}};

/* ---------- de aarde als 2D-bol, gemaakt van dezelfde foto als in het 3D-beeld ---------- */
function laadPixels(src) {
  return new Promise(ok => { const im = new Image(); im.onload = () => { try { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(im, 0, 0); ok({w: im.width, h: im.height, d: x.getImageData(0, 0, im.width, im.height).data}); } catch (e) { ok(null); } };
    im.onerror = () => ok(null); im.src = src; });
}
/* gezien van boven de noordpool; de zon staat links (in het vlak van de evenaar); lon0 = lengte die naar rechts wijst */
function tekenBol(T, Wk, R, lon0) {
  const n = Math.max(2, Math.round(2 * R)), c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d'), img = x.createImageData(n, n), d = img.data, A = T.aarde, Wl = T.wolken;
  const Lx = -.96, Lz = .28;                                     // richting naar de zon
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const nx = (i + .5) / n * 2 - 1, ny = 1 - (j + .5) / n * 2, rr = nx * nx + ny * ny; if (rr > 1) continue;
    const nz = Math.sqrt(1 - rr), lat = Math.asin(nz), lon = lon0 + Math.atan2(ny, nx);
    let u = (lon / (2 * Math.PI) + .5) % 1; if (u < 0) u += 1; const v = .5 - lat / Math.PI;
    const ai = (Math.min(A.h - 1, Math.floor(v * A.h)) * A.w + Math.floor(u * A.w)) * 4;
    let r = A.d[ai], g2 = A.d[ai + 1], b = A.d[ai + 2];
    if (Wl) { const wi = (Math.min(Wl.h - 1, Math.floor(v * Wl.h)) * Wl.w + Math.floor(u * Wl.w)) * 4, w = Wl.d[wi] / 255 * .85; r += (255 - r) * w; g2 += (255 - g2) * w; b += (255 - b) * w; }
    const licht = Math.max(0, nx * Lx + nz * Lz), f = .07 + .93 * Math.min(1, licht * 1.25), rand = .75 + .25 * nz;
    const k = (j * n + i) * 4; d[k] = r * f * rand; d[k + 1] = g2 * f * rand; d[k + 2] = b * f * rand; d[k + 3] = rr > .985 ? 255 * (1 - (rr - .985) / .015) : 255;
  }
  x.putImageData(img, 0, 0); return c;
}

export function maakPlus(houder, opties = {}) {
  const map = opties.map || '../schaal-universum/texturen/';
  const T = {aarde: null, wolken: null}, bol2 = {c: null, R: 0, lon: 0, t: 0};
  Promise.all([laadPixels(map + 'aarde.jpg'), laadPixels(map + 'aarde-wolken.jpg')]).then(([a, w]) => { T.aarde = a; T.wolken = w; bol2.c = null; });
  const canvas = document.createElement('canvas'); canvas.className = 'cv3d'; canvas.setAttribute('role', 'img'); houder.append(canvas);
  const g = canvas.getContext('2d');
  const S = {modus: 'komeet', speelt: false, actief: false, namen: true,
    komeet: {jaar: 1986, zoom: 'heel'},
    meteoor: {soort: 'korrel', t: 0},
    satelliet: {h0: 400, t: 0, hoek: Math.PI / 2, jaren: 0, lon: 0.35},
    exo: {planeet: 'jupiter', P: 4, t: 0, punten: [], inzoom: false, vast: null}};
  let W = 1, H = 1, dpr = 1;
  function maat() { const r = houder.getBoundingClientRect(); W = Math.max(10, r.width); H = Math.max(10, r.height); dpr = Math.min(2, window.devicePixelRatio || 1); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  new ResizeObserver(maat).observe(houder); maat();
  function tekst(t, x, y, kleur = '#e7ecf7', grootte = 12, vet = false, uitlijn = 'left') {
    g.font = `${vet ? 700 : 600} ${grootte}px "Atkinson Hyperlegible", system-ui, sans-serif`; g.textAlign = uitlijn;
    g.lineWidth = 3; g.strokeStyle = 'rgba(5,7,15,.85)'; g.strokeText(t, x, y); g.fillStyle = kleur; g.fillText(t, x, y);
  }
  function bol(x, y, r, kleur, gloed = 0) {
    if (gloed) { const gr = g.createRadialGradient(x, y, r * .5, x, y, r * gloed); gr.addColorStop(0, kleur); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * gloed, 0, 7); g.fill(); }
    g.fillStyle = kleur; g.beginPath(); g.arc(x, y, Math.max(.8, r), 0, 7); g.fill();
  }

  /* ---------- komeet ---------- */
  function komeetPos(jaar) {
    const {a, e, T, t0} = HALLEY, M = 2 * Math.PI * (((jaar - t0) / T) % 1 + 1) % (2 * Math.PI);
    let E = M + e * Math.sin(M); for (let k = 0; k < 30; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    return {x: a * (Math.cos(E) - e), y: a * Math.sqrt(1 - e * e) * Math.sin(E), r: a * (1 - e * Math.cos(E))};
  }
  function tekenKomeet() {
    g.fillStyle = '#05070f'; g.fillRect(0, 0, W, H);
    const K = S.komeet, {a, e} = HALLEY, heel = K.zoom === 'heel';
    const bereik = heel ? a * (1 + e) * 1.06 : 3.2;                              // AE van de zon tot de rand
    const k = heel ? Math.min(W * .8 / (a * 2 * 1.02), H * .42 / (a * Math.sqrt(1 - e * e) * 1.15)) : Math.min(W, H) * .45 / bereik;
    const cx = heel ? W * .92 - a * (1 - e) * k : W / 2, cy = H / 2;
    const P = (x, y) => [cx + x * k, cy - y * k];
    /* planeetbanen */
    for (const [n, r] of PLANEETBANEN) { if (r * k < 3) continue; g.strokeStyle = n === 'aarde' ? 'rgba(127,178,255,.8)' : 'rgba(150,165,200,.35)'; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, r * k, 0, 7); g.stroke();
      if (S.namen && r * k > 14) tekst(n, cx + r * k * .707 + 3, cy - r * k * .707 - 3, n === 'aarde' ? '#9fc2ff' : '#9aa6c4', 11); }
    /* baan van de komeet */
    g.strokeStyle = 'rgba(255,214,140,.55)'; g.setLineDash([4, 4]); g.beginPath();
    for (let i = 0; i <= 360; i++) { const E = i / 180 * Math.PI, xy = P(a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)); i ? g.lineTo(...xy) : g.moveTo(...xy); }
    g.stroke(); g.setLineDash([]);
    bol(cx, cy, Math.max(4, .00465 * k * 30), '#fff3c4', 3); if (S.namen) tekst('zon', cx + 8, cy + 18, '#ffd479', 12, true);
    /* komeet met staart van de zon af */
    const p = komeetPos(K.jaar), [x, y] = P(p.x, p.y);
    const sterk = Math.max(0, Math.min(1, (3 - p.r) / 2.4));
    if (sterk > 0) {
      const ux = (x - cx) / Math.hypot(x - cx, y - cy), uy = (y - cy) / Math.hypot(x - cx, y - cy), L = (heel ? 30 : 160) * sterk + 6;
      const gr = g.createLinearGradient(x, y, x + ux * L, y + uy * L); gr.addColorStop(0, 'rgba(190,220,255,.85)'); gr.addColorStop(1, 'rgba(190,220,255,0)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(x - uy * 3, y + ux * 3); g.lineTo(x + ux * L - uy * L * .18, y + uy * L + ux * L * .18); g.lineTo(x + ux * L + uy * L * .18, y + uy * L - ux * L * .18); g.lineTo(x + uy * 3, y - ux * 3); g.fill();
    }
    bol(x, y, 2.6, '#dff0ff', 2 + 3 * sterk);
    if (S.namen) tekst('komeet Halley', x + 8, y - 8, '#dff0ff', 12, true);
    tekst(`jaar ${Math.floor(K.jaar)}`, 12, 22, '#ffd479', 14, true);
    tekst(`afstand tot de zon: ${p.r.toFixed(1).replace('.', ',')} AE`, 12, 40, '#e7ecf7', 12);
    S._komeet = p;
  }
  /* ---------- meteoor ---------- */
  const METEOOR = {korrel: {naam: 'een zandkorrel', r0: 2, eind: 85}, kiezel: {naam: 'een kiezelsteen', r0: 3, eind: 45}, rots: {naam: 'een rotsblok', r0: 5, eind: 0}};
  function tekenMeteoor() {
    const M = S.meteoor, m = METEOOR[M.soort], top = 160, grondY = H - 40, kmPx = (grondY - 30) / top;
    /* lucht: hoe lager, hoe dichter de lucht */
    const gr = g.createLinearGradient(0, 0, 0, grondY); gr.addColorStop(0, '#05070f'); gr.addColorStop(.45, '#0b1430'); gr.addColorStop(1, '#2b5a9a'); g.fillStyle = gr; g.fillRect(0, 0, W, grondY);
    g.fillStyle = '#1d3a24'; g.fillRect(0, grondY, W, H - grondY); g.strokeStyle = '#3e5a46'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, grondY); g.lineTo(W, grondY); g.stroke();
    for (const hkm of [120, 80, 40]) { const y = grondY - hkm * kmPx; g.strokeStyle = 'rgba(160,180,230,.18)'; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); g.setLineDash([]); tekst(hkm + ' km', 6, y - 4, '#9fb2d6', 11); }
    tekst('ruimte', 6, 18, '#9fb2d6', 12); tekst('dampkring', 6, grondY - 100 * kmPx + 18, '#9fb2d6', 12);
    /* baan: schuin van rechtsboven naar links */
    const t = M.t, h = top - t * (top + 5), x0 = W * .85, x = x0 - t * W * .55;
    const hEind = m.eind, op = h > hEind ? h : hEind;
    const y = grondY - Math.max(0, op) * kmPx, xs = x0 - ((top - op) / (top + 5)) * W * .55;
    const gloeit = op < 120 && h > hEind;
    if (gloeit || op < 120) {   // lichtspoor
      const y1 = grondY - 120 * kmPx, x1 = x0 - ((top - 120) / (top + 5)) * W * .55;
      const sg = g.createLinearGradient(x1, y1, xs, y); sg.addColorStop(0, 'rgba(255,220,150,0)'); sg.addColorStop(1, gloeit ? 'rgba(255,230,170,.9)' : 'rgba(255,200,120,.25)');
      g.strokeStyle = sg; g.lineWidth = gloeit ? 3 : 1.5; g.beginPath(); g.moveTo(x1, y1); g.lineTo(xs, y); g.stroke();
    }
    let naam = 'meteoroïde', kleur = '#c9b8a6';
    if (h <= hEind) { if (M.soort === 'rots') { naam = 'meteoriet'; kleur = '#8a7a6a'; g.fillStyle = '#122617'; g.beginPath(); g.ellipse(xs, grondY + 2, 22, 7, 0, 0, 7); g.fill(); } else naam = 'opgebrand'; }
    else if (gloeit) { naam = 'meteoor ("vallende ster")'; kleur = '#fff2c8'; }
    const r = h <= hEind ? (M.soort === 'rots' ? 3.5 : 0) : m.r0 * (gloeit ? 1 - .5 * (120 - op) / 120 : 1);
    if (r > 0) bol(xs, y, r, kleur, gloeit ? 5 : 0);
    if (S.namen && naam !== 'opgebrand') tekst(naam, xs + 10, y - 10, gloeit ? '#ffe6a6' : '#e7ecf7', 13, true);
    if (naam === 'opgebrand' && S.namen) tekst('helemaal verdampt', xs + 10, y - 10, '#e7ecf7', 12);
    S._meteoor = naam;
  }
  /* ---------- satelliet ---------- */
  function satHoogte() {
    const s = S.satelliet, L = levensduur(s.h0);
    if (L > 1e4) return s.h0;
    const f = Math.min(1, s.jaren / L); return 90 + (s.h0 - 90) * Math.sqrt(1 - f);
  }
  function tekenSatelliet() {
    g.fillStyle = '#05070f'; g.fillRect(0, 0, W, H);
    const s = S.satelliet, cx = W / 2, cy = H / 2, Rp = Math.min(W, H) * .24;
    /* niet op schaal: tot 100 km zoals het is (dunne dampkring), daarboven ingekort zodat ook 36 000 km past */
    const hPx = h => h <= 100 ? Rp * .03 * h / 100 : Rp * (.03 + .92 * Math.log10(h / 100) / Math.log10(360));
    /* dunne dampkring */
    const ag = g.createRadialGradient(cx, cy, Rp * .97, cx, cy, Rp + hPx(100) + Rp * .03); ag.addColorStop(0, 'rgba(120,180,255,.55)'); ag.addColorStop(1, 'rgba(120,180,255,0)');
    g.fillStyle = ag; g.beginPath(); g.arc(cx, cy, Rp + hPx(100) + Rp * .03, 0, 7); g.fill();
    /* de aarde: foto op een bol, draait mee met de tijd */
    if (T.aarde) {
      const nu = performance.now(), Rd = Math.round(Rp * dpr);
      if (!bol2.c || bol2.R !== Rd || (Math.abs(bol2.lon - s.lon) > .01 && nu - bol2.t > 90)) { bol2.c = tekenBol(T, W, Rd, s.lon); bol2.R = Rd; bol2.lon = s.lon; bol2.t = nu; }
      g.drawImage(bol2.c, cx - Rp, cy - Rp, 2 * Rp, 2 * Rp);
    } else { const eg = g.createRadialGradient(cx - Rp * .3, cy - Rp * .3, Rp * .1, cx, cy, Rp); eg.addColorStop(0, '#5aa0e6'); eg.addColorStop(1, '#1d4f8a'); g.fillStyle = eg; g.beginPath(); g.arc(cx, cy, Rp, 0, 7); g.fill(); }
    if (S.namen) { tekst('aarde', cx, cy + Rp + 18, '#e7ecf7', 13, true, 'center'); tekst('noordpool', cx, cy - 6, '#ffffff', 11, false, 'center'); }
    if (s.h0 > 30000) { g.strokeStyle = 'rgba(160,180,230,.25)'; g.setLineDash([3, 5]); g.beginPath(); g.arc(cx, cy, Rp + hPx(36000), 0, 7); g.stroke(); g.setLineDash([]); }
    const h = satHoogte(), r = Rp + hPx(h);
    g.strokeStyle = 'rgba(255,214,140,.45)'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
    const x = cx + r * Math.cos(s.hoek), y = cy - r * Math.sin(s.hoek);
    const brandt = h < 120;
    if (h > 92) { bol(x, y, brandt ? 3 : 3.5, brandt ? '#ffcf7a' : '#e7ecf7', brandt ? 5 : 0); g.fillStyle = '#9fb2d6'; if (!brandt) { g.fillRect(x - 9, y - 1.5, 6, 3); g.fillRect(x + 3, y - 1.5, 6, 3); } }
    if (S.namen) tekst(h <= 92 ? 'verbrand in de dampkring' : brandt ? 'verbrandt!' : 'satelliet', x + 10, y - 10, brandt || h <= 92 ? '#ffcf7a' : '#e7ecf7', 12, true);
    tekst('gezien van boven de noordpool · hoogtes niet op schaal', W - 10, H - 10, '#9fb2d6', 11, false, 'right');
    if (S.namen) tekst('← zon', 10, cy + 4, '#ffd479', 12, true);
    S._sat = {h, brandt, op: h <= 92};
  }
  /* ---------- exoplaneet ---------- */
  function exoFase(t) { return 2 * Math.PI * (t / S.exo.P); }
  function exoLicht(t) {
    const E = S.exo, p = EXO[E.planeet], f = exoFase(t), voor = Math.sin(f) > 0;
    const xRel = Math.cos(f) * 6;                                // afstand tot het midden, in sterstralen (van de zijkant gezien)
    if (!voor || Math.abs(xRel) > 1 + p.r) return 100;
    const d = Math.abs(xRel), r = p.r;
    let bedekt;
    if (d <= 1 - r) bedekt = r * r;
    else { const a1 = r * r * Math.acos((d * d + r * r - 1) / (2 * d * r)), a2 = Math.acos((d * d + 1 - r * r) / (2 * d)), a3 = .5 * Math.sqrt(Math.max(0, (-d + r + 1) * (d + r - 1) * (d - r + 1) * (d + r + 1))); bedekt = (a1 + a2 - a3) / Math.PI; }
    return 100 * (1 - bedekt);
  }
  function tekenExo() {
    g.fillStyle = '#05070f'; g.fillRect(0, 0, W, H);
    const E = S.exo, p = EXO[E.planeet], boven = H * .5, Rs = Math.min(W * .074, boven * .36), cx = W / 2, cy = boven * .55;
    /* ster met planeet, van de zijkant gezien: de planeet draait op 6 sterstralen afstand */
    const f = exoFase(E.t), voor = Math.sin(f) > 0, rp = Math.max(1.5, p.r * Rs);
    const pxEcht = cx + Math.cos(f) * 6 * Rs;
    g.strokeStyle = 'rgba(160,180,230,.25)'; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(cx - 6 * Rs, cy); g.lineTo(cx + 6 * Rs, cy); g.stroke(); g.setLineDash([]);
    if (!voor) { g.fillStyle = '#3a3f52'; g.beginPath(); g.arc(pxEcht, cy, rp, 0, 7); g.fill(); }
    const sg = g.createRadialGradient(cx, cy, Rs * .2, cx, cy, Rs * 1.6); sg.addColorStop(0, '#fff8e0'); sg.addColorStop(.6, '#ffe2a0'); sg.addColorStop(.62, 'rgba(255,200,120,.3)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = sg; g.beginPath(); g.arc(cx, cy, Rs * 1.6, 0, 7); g.fill();
    g.fillStyle = '#ffeec0'; g.beginPath(); g.arc(cx, cy, Rs, 0, 7); g.fill();
    if (voor) { g.fillStyle = Math.abs(pxEcht - cx) < Rs + rp ? '#0d0f17' : '#3a3f52'; g.beginPath(); g.arc(pxEcht, cy, rp, 0, 7); g.fill(); }
    if (S.namen) { tekst('ster', cx, cy + Rs + 20, '#ffd479', 12, true, 'center'); tekst('planeet', pxEcht, cy - Math.max(rp, 4) - 8, '#c9d2e6', 12, true, 'center'); }
    if (S.namen) tekst('van opzij gezien; de planeet is vergroot getekend als hij klein is', 10, 18, '#9fb2d6', 11);
    /* grafiek */
    const gx = 46, gy = boven + 18, gw = W - gx - 14, gh = H - gy - 34;
    const yMin = E.inzoom ? 100 - Math.max(.015, p.r * p.r * 100 * 1.5) : 98.6, yMax = E.inzoom ? 100 + Math.max(.003, p.r * p.r * 100 * .3) : 100.2, tMax = E.P * 3.2;
    g.fillStyle = '#f4f6fb'; g.fillRect(gx, gy, gw, gh); g.strokeStyle = '#1f2937'; g.lineWidth = 1; g.strokeRect(gx + .5, gy + .5, gw, gh);
    const Y = v => gy + gh - (v - yMin) / (yMax - yMin) * gh, X = t => gx + t / tMax * gw;
    g.fillStyle = '#c9d2e6'; g.font = '600 11px "Atkinson Hyperlegible", system-ui, sans-serif'; g.textAlign = 'right';
    const stap = (yMax - yMin) > 1 ? .5 : (yMax - yMin) > .2 ? .05 : .005;
    for (let v = Math.ceil(yMin / stap) * stap; v <= yMax + 1e-9; v += stap) { const yy = Y(v); g.strokeStyle = 'rgba(31,41,55,.12)'; g.beginPath(); g.moveTo(gx, yy); g.lineTo(gx + gw, yy); g.stroke(); g.fillText((Math.round(v * 1000) / 1000).toString().replace('.', ','), gx - 4, yy + 4); }
    g.textAlign = 'center'; for (let d = 0; d <= tMax; d += tMax > 12 ? 2 : 1) { const xx = X(d); g.fillText(String(d), xx, gy + gh + 14); }
    g.textAlign = 'left'; g.fillText('helderheid ster (%)', gx, gy - 4); g.textAlign = 'right'; g.fillText('tijd (dagen) →', gx + gw, gy + gh + 28);
    g.strokeStyle = '#c2410c'; g.lineWidth = 2; g.beginPath();
    const tot = E.vast !== null ? tMax : Math.min(E.t, tMax);
    for (let t = 0, i = 0; t <= tot; t += tMax / 600, i++) { const v = Math.max(yMin, exoLicht(t)); i ? g.lineTo(X(t), Y(v)) : g.moveTo(X(t), Y(v)); }
    g.stroke();
  }

  function teken() { if (!S.actief) return; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    ({komeet: tekenKomeet, meteoor: tekenMeteoor, satelliet: tekenSatelliet, exoplaneet: tekenExo})[S.modus](); }
  let vorige = performance.now();
  function lus(nu) {
    requestAnimationFrame(lus);
    const dt = Math.min(.1, (nu - vorige) / 1000); vorige = nu;
    if (!S.actief || document.hidden) return;
    if (S.speelt) {
      if (S.modus === 'komeet') { const p = komeetPos(S.komeet.jaar); S.komeet.jaar += dt * (S.komeet.zoom === 'heel' ? 3 : .25) * Math.min(1, .25 + p.r / 8); }
      else if (S.modus === 'meteoor') { S.meteoor.t = Math.min(1.05, S.meteoor.t + dt / 4); if (S.meteoor.t >= 1.05) api.speel(false); }
      else if (S.modus === 'satelliet') { const s = S.satelliet, h = satHoogte(); s.hoek += dt * 2 * Math.PI / (omloopMin(h) / 46); s.lon -= dt * 2 * Math.PI * 46 / 1436; if (s.versnel) s.jaren += dt * levensduur(s.h0) / 10; if (h <= 92) { s.versnel = false; } }
      else if (S.modus === 'exoplaneet') { S.exo.t += dt * S.exo.P / 3.5; if (S.exo.t > S.exo.P * 3.2) S.exo.t = S.exo.P * 3.2, api.speel(false); }
      opties.opTik && opties.opTik();
    }
    teken();
  }
  requestAnimationFrame(lus);
  const LABEL = {komeet: 'De baan van de komeet Halley om de zon. De staart wijst van de zon af.', meteoor: 'Een meteoroïde valt door de dampkring van de aarde.',
    satelliet: 'Een satelliet draait om de aarde. Niet op schaal.', exoplaneet: 'Een planeet schuift voor een ster langs. De grafiek laat de helderheid van de ster zien.'};
  const api = {
    S, modus(m) { S.modus = m; canvas.setAttribute('aria-label', LABEL[m]); },
    speel(aan) { S.speelt = !!aan; opties.opSpeel && opties.opSpeel(S.speelt); },
    actief(aan) { S.actief = aan; if (aan) maat(); },
    namen(aan) { S.namen = aan; },
    komeetPos, satHoogte, exoLicht,
    teken
  };
  return api;
}
