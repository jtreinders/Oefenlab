/* Sportmotor voor de arcadesportspellen in de Speelhal (Korfkoorts, later handbal, basketbal en voetbal).
   Gedeeld: camera (schuin van opzij), spelers tekenen, bal met zwaartekracht, besturing (toetsen, joystick op het scherm,
   knoppen) en geluid. Alles wordt in code getekend en gespeeld: niets van buiten. */
window.Sport = (() => {
  'use strict';
  const W = 480, H = 270, G = 9.81;   // meer pixels dan de oudere speelhalspellen: ruimte voor detail, nog steeds pixelstijl

  /* ---------- camera: een vak van L × B meter, schuin van opzij gezien ---------- */
  function camera(c) {
    // c: {lengte, breedte, midx, cx, y0, px, pz, ph, zoom, zij, volgAs, volgMin, volgMax}
    // Gewone stand: schuin van achteren (x = breedte, z = diepte). volgAs 'x' of 'z': de camera schuift mee in die richting.
    // Zijstand (zij: true): van opzij gezien; z loopt naar rechts (naar het doel of de basket), x is de diepte.
    const cam = { ...c, zoom: c.zoom || 1, focus: c.zij ? (c.volgMin + c.volgMax) / 2 : (c.volgAs ? c.volgMin : 0) };
    cam.punt = (x, z, h) => {
      if (c.zij) { const s = 0.86 + 0.28 * (x / c.breedte); return { x: c.cx + (c.lengte - z - cam.focus) * c.px * s, y: c.y0 + x * c.pz - (h || 0) * c.ph * s, s }; }
      const s = 0.84 + 0.32 * (z / c.breedte), mx = c.volgAs === 'x' ? cam.focus : c.midx, zz = c.volgAs === 'z' ? z - cam.focus : z;
      return { x: c.cx + (x - mx) * c.px * s, y: c.y0 + zz * c.pz - (h || 0) * c.ph * s, s };
    };
    // van het scherm naar het veld (voor de joystick)
    cam.richting = (sx, sy) => c.zij ? { dx: sy, dz: -sx } : { dx: sx, dz: sy };
    // de camera schuift rustig mee met een punt in het veld (v = x of z, afhankelijk van de stand)
    cam.volg = (v, dt) => { if (!c.zij && !c.volgAs) return; const doel = Math.max(c.volgMin, Math.min(c.volgMax, c.zij ? c.lengte - v : v)); cam.focus += (doel - cam.focus) * Math.min(1, dt * 3.2); };
    return cam;
  }

  /* ---------- bal ---------- */
  function nieuweBal() { return { x: 0, z: 0, h: 1, vx: 0, vz: 0, vh: 0, los: true, houder: null, t: 0 }; }
  function balStap(b, dt, geluid) {
    if (b.houder) return;
    b.t += dt;
    b.vh -= G * dt; b.x += b.vx * dt; b.z += b.vz * dt; b.h += b.vh * dt;
    if (b.h < 0.11) {
      b.h = 0.11;
      if (b.vh < -1.2) { b.vh = -b.vh * 0.55; b.vx *= 0.8; b.vz *= 0.8; geluid && geluid.stuit(Math.min(1, -b.vh / 6)); }
      else { b.vh = 0; const f = Math.max(0, 1 - dt * 1.6); b.vx *= f; b.vz *= f; }
    }
  }
  // beginsnelheid voor een worp onder hoek θ naar een punt op afstand d en hoogteverschil dh
  function worpSnelheid(d, dh, theta) {
    const c = Math.cos(theta), t = Math.tan(theta), n = 2 * c * c * (d * t - dh);
    return n > 0 ? Math.sqrt(G * d * d / n) : null;
  }

  /* ---------- spelers tekenen ---------- */
  function tekenSpeler(g, p, cam, o) { // o: {shirt, broek, huid, haar, staart, kapsel, armOp, nr, label, rand, nrKleur, labelKleur, schoen}
    const q = cam.punt(p.x, p.z, 0), s = q.s, R = v => Math.round(v), zoom = cam.zoom || 1;
    const u = 2.1 * s * zoom;                            // één "pixel" van de figuur
    const v2 = Math.hypot(p.vx || 0, p.vz || 0), loop = v2 > 0.6, f = loop ? Math.sin((p.stap || 0) * 2) : 0;
    const zij = cam.zij ? -(p.vz || 0) : (p.vx || 0), spiegel = (zij < -0.3 || (Math.abs(zij) <= 0.3 && (cam.zij ? -(p.kijkZ || 0) : (p.kijkX || 0)) < 0)) ? -1 : 1;
    const x0 = q.x, y0 = q.y, blok = (dx, dy, w, h, k) => { g.fillStyle = k; const xx = spiegel > 0 ? dx : -dx - w; g.fillRect(R(x0 + xx * u), R(y0 - dy * u), Math.max(1, R(w * u)), Math.max(1, R(h * u))); };
    const tint = (k, f2) => { const n = parseInt(k.slice(1), 16); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f2)))).map(v => v.toString(16).padStart(2, '0')).join(''); };
    const donker = k => tint(k, 0.72), licht = k => tint(k, 1.18);
    // schaduw en markering
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x0, y0, 6.5 * u, 2.2 * u, 0, 0, 7); g.fill();
    if (o.rand) { g.strokeStyle = o.rand; g.lineWidth = Math.max(1.5, u * 0.6); g.beginPath(); g.ellipse(x0, y0, 8.5 * u, 3 * u, 0, 0, 7); g.stroke(); }
    const lucht = (p.h || 0) > 0.05, knie = lucht ? 1.2 : 0;
    // benen: dij en scheen met knie, schoenen
    const l1 = lucht ? 1 : f * 1.7, l2 = lucht ? -0.6 : -f * 1.7, schoen = o.schoen || '#f4f4f4';
    blok(-3.1 + l1, 1.1, 3, 1.1, schoen); blok(0.4 + l2, 1.1 + knie, 3, 1.1, schoen);
    blok(-3.1 + l1, 1.1, 3, 0.4, donker(schoen)); blok(0.4 + l2, 1.1 + knie, 3, 0.4, donker(schoen));
    blok(-2.6 + l1, 2.4, 2, 1.3, '#ffffff'); blok(0.8 + l2, 2.4 + knie, 2, 1.3, '#ffffff');
    blok(-2.6 + l1 * 0.6, 8, 2, 5.6, o.huid); blok(0.8 + l2 * 0.6, 8 + knie, 2, 5.6 - knie, o.huid);
    blok(-2.6 + l1 * 0.6, 8, 0.6, 5.6, donker(o.huid)); blok(0.8 + l2 * 0.6, 8 + knie, 0.6, 5.6 - knie, donker(o.huid));
    // broek met bies
    blok(-3.8, 11.5, 7.6, 3.6, o.broek); blok(-3.8, 11.5, 7.6, 0.8, donker(o.broek)); blok(-3.8, 9.3, 0.8, 1.4, licht(o.broek)); blok(3, 9.3, 0.8, 1.4, licht(o.broek));
    // shirt: schouders, zijbanen, glans
    blok(-4, 19, 8, 8, o.shirt); blok(-4, 19, 1.3, 8, donker(o.shirt)); blok(2.7, 19, 1.3, 8, donker(o.shirt)); blok(-2.4, 18.4, 1, 5, licht(o.shirt));
    blok(-1.2, 19, 2.4, 1, '#ffffff');
    // armen met handen
    if (o.armOp) { blok(-5.6, 26, 1.8, 7.5, o.huid); blok(3.8, 26, 1.8, 7.5, o.huid); blok(-5.8, 26.8, 2.2, 1.2, licht(o.huid)); blok(3.6, 26.8, 2.2, 1.2, licht(o.huid)); blok(-5.6, 19.4, 1.8, 1.8, o.shirt); blok(3.8, 19.4, 1.8, 1.8, o.shirt); }
    else { const a1 = f * 0.9; blok(-5.6, 18.8 - a1, 1.8, 2.4, o.shirt); blok(3.8, 18.8 + a1, 1.8, 2.4, o.shirt); blok(-5.6, 16.4 - a1, 1.8, 4.6, o.huid); blok(3.8, 16.4 + a1, 1.8, 4.6, o.huid); blok(-5.8, 12.2 - a1, 2.2, 1.6, donker(o.huid)); blok(3.6, 12.2 + a1, 2.2, 1.6, donker(o.huid)); }
    // nek, hoofd, oor, gezicht
    blok(-1, 20, 2, 1, o.huid);
    blok(-2.6, 25, 5.2, 5.2, o.huid); blok(-2.6, 25, 0.8, 5.2, donker(o.huid)); blok(-3.2, 22.6, 0.7, 1.4, donker(o.huid));
    blok(0.4, 23.1, 0.9, 0.9, '#1a1a22'); blok(1.8, 23.1, 0.9, 0.9, '#1a1a22'); blok(0.9, 21, 1.6, 0.5, donker(o.huid));
    // haar
    const kap = o.kapsel || (o.staart ? 'staart' : 'kort');
    if (kap === 'afro') { blok(-3.4, 27.6, 6.8, 3.4, o.haar); blok(-3.4, 25, 1.4, 2.8, o.haar); }
    else if (kap === 'knot') { blok(-2.8, 26, 5.6, 1.8, o.haar); blok(-2.8, 24.6, 1.4, 1.8, o.haar); blok(-1, 28, 2.4, 2, o.haar); }
    else { blok(-2.8, 26, 5.6, 1.8, o.haar); blok(-2.8, 24.6, 1.2, 1.8, o.haar); }
    if (kap === 'staart') { blok(-4.2, 25.4, 1.5, 4.8, o.haar); blok(-4.2, 25.6, 1.5, 0.7, '#ff4fd8'); }
    // rugnummer
    if (o.nr) { g.font = '700 ' + R(4.6 * u) + 'px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = o.nrKleur || '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.nr, x0, y0 - 15 * u); }
    if (o.label) { const ly = y0 - 31 * u; g.fillStyle = 'rgba(8,10,24,.78)'; g.fillRect(R(x0 - 5), R(ly - 5), 10, 10); g.font = '700 8px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = o.labelKleur || '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.label, x0, ly + 0.5); }
    return { x: q.x, y: q.y, s, u, top: y0 - 28 * u };
  }
  function tekenBal(g, b, cam, retro) {
    const grond = cam.punt(b.x, b.z, 0), q = cam.punt(b.x, b.z, b.h), r = 3.6 * q.s * (cam.zoom || 1);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(grond.x, grond.y, r * 1.2, r * 0.45, 0, 0, 7); g.fill();
    if (retro) { g.fillStyle = '#ffd23f'; g.fillRect(Math.round(q.x - r), Math.round(q.y - r), Math.round(r * 2), Math.round(r * 2)); }
    else { const gr = g.createRadialGradient(q.x - r * 0.4, q.y - r * 0.4, 0.3, q.x, q.y, r); gr.addColorStop(0, '#fff6b0'); gr.addColorStop(1, '#e0a800'); g.fillStyle = gr; g.beginPath(); g.arc(q.x, q.y, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,70,0,.6)'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(q.x - r, q.y); g.lineTo(q.x + r, q.y); g.stroke(); }
    return q;
  }

  /* ---------- besturing: toetsen, joystick op het canvas en knoppen ---------- */
  function invoer(cv, kaart) { // kaart: {toets: actie}
    const st = { x: 0, z: 0, knop: {}, stick: null };
    const keys = {};
    const zet = () => {
      let x = (keys.rechts ? 1 : 0) - (keys.links ? 1 : 0), z = (keys.omlaag ? 1 : 0) - (keys.omhoog ? 1 : 0);
      if (st.stick) { x = st.stick.dx; z = st.stick.dy; }
      const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; }
      st.x = x; st.z = z;
    };
    const RICHT = { arrowleft: 'links', a: 'links', arrowright: 'rechts', d: 'rechts', arrowup: 'omhoog', w: 'omhoog', arrowdown: 'omlaag', s: 'omlaag' };
    window.addEventListener('keydown', e => {
      if (e.target && e.target.tagName === 'INPUT') return;
      const k = e.key.toLowerCase();
      if (RICHT[k]) { keys[RICHT[k]] = true; zet(); if (st.actief) e.preventDefault(); }
      if (kaart[k] && st.actief) { if (!st.knop[kaart[k]]) st.knop[kaart[k] + '_in'] = true; st.knop[kaart[k]] = true; e.preventDefault(); }
    });
    window.addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (RICHT[k]) { keys[RICHT[k]] = false; zet(); } if (kaart[k]) { if (st.knop[kaart[k]]) st.knop[kaart[k] + '_uit'] = true; st.knop[kaart[k]] = false; } });
    window.addEventListener('blur', () => { Object.keys(keys).forEach(k => keys[k] = false); Object.keys(st.knop).forEach(k => st.knop[k] = false); st.stick = null; zet(); });
    // joystick: sleep met je vinger of muis over het speelveld
    cv.addEventListener('pointerdown', e => { if (!st.actief) return; const r = cv.getBoundingClientRect(); st.stick = { id: e.pointerId, ox: e.clientX, oy: e.clientY, dx: 0, dy: 0, sx: (e.clientX - r.left) / r.width * W, sy: (e.clientY - r.top) / r.height * H }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); zet(); });
    cv.addEventListener('pointermove', e => { if (!st.stick || e.pointerId !== st.stick.id) return; const r = cv.getBoundingClientRect().width * 0.09; st.stick.dx = Math.max(-1, Math.min(1, (e.clientX - st.stick.ox) / r)); st.stick.dy = Math.max(-1, Math.min(1, (e.clientY - st.stick.oy) / r)); zet(); });
    ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, e => { if (st.stick && e.pointerId === st.stick.id) { st.stick = null; zet(); } }));
    // knoppen onder het veld (data-knop)
    document.querySelectorAll('[data-knop]').forEach(b => {
      const k = b.dataset.knop;
      const aan = e => { e.preventDefault(); if (!st.knop[k]) st.knop[k + '_in'] = true; st.knop[k] = true; b.classList.add('in'); };
      const uit = () => { if (st.knop[k]) st.knop[k + '_uit'] = true; st.knop[k] = false; b.classList.remove('in'); };
      b.addEventListener('pointerdown', aan); b.addEventListener('pointerup', uit); b.addEventListener('pointerleave', uit); b.addEventListener('pointercancel', uit);
      b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') aan(e); }); b.addEventListener('keyup', uit);
    });
    st.isIn = k => { const v = st.knop[k + '_in']; st.knop[k + '_in'] = false; return !!v; };
    st.isUit = k => { const v = st.knop[k + '_uit']; st.knop[k + '_uit'] = false; return !!v; };
    st.leeg = () => { Object.keys(st.knop).forEach(k => st.knop[k] = false); };
    return st;
  }
  function tekenStick(g, st) {
    if (!st.stick) return;
    const { sx, sy, dx, dy } = st.stick;
    g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2; g.beginPath(); g.arc(sx, sy, 24, 0, 7); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(sx + dx * 18, sy + dy * 18, 9, 0, 7); g.fill();
  }

  /* ---------- geluid (standaard uit, volgt de Speelhal-instelling) ---------- */
  function geluid(SH) {
    let ac = null, m = null;
    const a = () => {
      if (!SH.instellingen.geluid) return null;
      try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); m = ac.createGain(); m.gain.value = 0.25; m.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); } catch (e) { return null; }
      return ac;
    };
    const toon = (f1, f2, dur, vol, type, t0) => { const c = a(); if (!c) return; const t = (t0 || 0) + c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(m); o.start(t); o.stop(t + dur + 0.02); };
    const ruis = (dur, vol, freq, type, t0) => { const c = a(); if (!c) return; const t = (t0 || 0) + c.currentTime, n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = buf; f.type = type || 'bandpass'; f.frequency.value = freq; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(m); s.start(t); };
    return {
      fluit: (lang) => { const c = a(); if (!c) return; const t = c.currentTime, o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 2900; l.frequency.value = 32; lg.gain.value = 140; l.connect(lg); lg.connect(o.frequency); const d = lang ? 0.9 : 0.45; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.18, t + 0.03); g.gain.setValueAtTime(0.18, t + d - 0.05); g.gain.linearRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(m); o.start(t); l.start(t); o.stop(t + d + 0.05); l.stop(t + d + 0.05); },
      stuit: (k) => { toon(140, 60, 0.12, 0.25 * (k || 1), 'sine'); },
      net: () => { ruis(0.35, 0.25, 3200, 'highpass'); },
      rand: () => { toon(520, 480, 0.15, 0.08, 'triangle'); toon(980, 900, 0.1, 0.04, 'triangle'); },
      pass: () => { ruis(0.08, 0.12, 900); },
      juich: () => { ruis(1.6, 0.22, 1300); ruis(1.4, 0.12, 2600, 'bandpass', 0.1); },
      zoem: () => { toon(220, 210, 0.8, 0.12, 'sawtooth'); },
      goed: () => { toon(880, 880, 0.1, 0.07); toon(1320, 1320, 0.16, 0.07, 'square', 0.1); },
      fout: () => toon(300, 150, 0.35, 0.07),
      piep: () => toon(1046, 1046, 0.06, 0.05)
    };
  }

  /* ---------- tekst ---------- */
  function pix(g, t, x, y, px, kleur, align) { g.font = px + 'px "Press Start 2P", monospace'; g.textAlign = align || 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(t, x + 0.8, y + 0.8); g.fillStyle = kleur; g.fillText(t, x, y); }
  function tekst(g, t, x, y, px, kleur, align, gewicht) { g.font = (gewicht || 700) + ' ' + px + 'px "Atkinson Hyperlegible", sans-serif'; g.textAlign = align || 'center'; g.textBaseline = 'middle'; g.fillStyle = kleur; g.fillText(t, x, y); }
  function afbreken(g, t, maxW) { const w = t.split(' '), r = []; let regel = ''; w.forEach(x => { const p = regel ? regel + ' ' + x : x; if (g.measureText(p).width > maxW && regel) { r.push(regel); regel = x; } else regel = p; }); if (regel) r.push(regel); return r; }

  const afstand = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  return { W, H, G, camera, nieuweBal, balStap, worpSnelheid, tekenSpeler, tekenBal, invoer, tekenStick, geluid, pix, tekst, afbreken, afstand };
})();
