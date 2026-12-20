/* Scheidingsfabriek — verborgen arcadespel in de Speelhal van Oefenlab.
   Over een lopende band komen flessen met een mengsel. Stuur elk mengsel naar de juiste
   scheidingsmachine (cijfertoets, tikken of slepen). Goed = zuiver product en punten,
   fout = vervuild product met uitleg. Sommige mengsels moeten twee keer door de fabriek:
   het filtraat komt terug op de band. Gegevens staan in data.js.
   Alleen localStorage (prefix scheidingsfabriek_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.SF_VRAGEN || [];
  const { MACHINES, MENGSELS, LEVELS } = window.SF_DATA;
  const W = 960, H = 540, BAND_Y = 206, BAND_EIND = 900, MY = 262, MH = 268;
  const SPEL = 'scheidingsfabriek';
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'scheidingsfabriek_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false, vragen: false }, SH.lees(OPSLAG, {}));
  /* Scheidingsdoel bij mengsels met meer dan één goede machine: wat wil je overhouden? Elke machine die dat doel haalt is goed. */
  const DOEL = {
    zoutwater: [{ naam: 'het zout', m: ['indamp', 'destil'] }, { naam: 'zuiver water', m: ['destil'] }],
    suikerwater: [{ naam: 'de suiker', m: ['indamp', 'destil'] }, { naam: 'zuiver water', m: ['destil'] }],
    zeewater: [{ naam: 'het zout', m: ['indamp', 'destil'] }, { naam: 'drinkwater', m: ['destil'] }]
  };
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);
  const FONT = '"Atkinson Hyperlegible", sans-serif';
  const test = /test/.test(location.hash);
  let tempo = 1;

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud();
  const rnd = (seed, k) => { const x = Math.sin(seed * 997.13 + k * 12.9898) * 43758.5453; return x - Math.floor(x); };

  /* ---------- level ---------- */
  function nieuwLevel(i) {
    const L = LEVELS[i], n = L.machines.length, gap = 10, mw = (W - 24 - gap * (n - 1)) / n;
    S = { i, L, t: 0, score: 0, levens: 3, combo: 0, maxCombo: 0, flessen: [], wachtrij: [], gespawned: 0, klok: 0.6,
      sel: null, sleep: null, tekst: [], goed: 0, fout: 0, gevallen: 0, zuiver: 0, leer: new Map(), gezien: new Set(),
      herkansing: false, klaar: false, hover: -1, bandOff: 0,
      machines: L.machines.map((id, k) => ({ id, x: 12 + k * (mw + gap), w: mw, anim: 0, prod: null, kl: null, goed: true, toon: 0, gloei: 0 })) };
    info(L.naam, L.uitleg, `Kies een fles met ← → of tik erop. Stuur hem met 1–${n} of tik op een machine.`);
  }
  // de eerste twee flessen gaan langzaam: dan kun je rustig kijken. Daarna het gewone tempo.
  const bandSnelheid = () => S.L.band * (vg.rustig ? 0.55 : 1) * (S.goed + S.fout + S.gevallen < 2 ? 0.6 : 1);

  function spawn(id, stap2) {
    const f = { id, x: -40, st: 'band', ph: Math.random() * 100, stap2: !!stap2, t: 0 };
    const opties = (DOEL[id] || []).map(d => ({ naam: d.naam, m: d.m.filter(x => S.L.machines.includes(x)) })).filter(d => d.m.length);
    if (opties.length) f.doel = opties[(Math.random() * opties.length) | 0];
    S.flessen.push(f);
    if (stap2) { zweef('↺ ' + MENGSELS[id].naam, 90, BAND_Y - 120, '#5dff8f', 16); deel.knal(20, BAND_Y - 30, '#5dff8f', 14, 120, 0.6, 2.5); }
    return f;
  }
  const opBand = () => S.flessen.filter(f => f.st === 'band');
  function kiesVoorste() {
    const b = opBand(); if (!b.length) { S.sel = null; return; }
    S.sel = b.reduce((a, f) => f.x > a.x ? f : a);
  }
  function geldigeSel() { if (!S.sel || S.sel.st !== 'band') kiesVoorste(); return S.sel; }
  function wissel(r) {
    const b = opBand().sort((a, z) => a.x - z.x); if (!b.length) return;
    const k = b.indexOf(geldigeSel());
    S.sel = b[Math.max(0, Math.min(b.length - 1, k + r))];
    meldSel();
  }
  function beschrijf(T) {
    if (T.droog) return 'droge korrels' + (T.vlokken ? ' met donkere vlokjes' : '');
    const d = [];
    if (T.lagen) d.push('twee lagen'); else if (T.fijn) d.push('troebel'); else if (T.a > 0.85) d.push('ondoorzichtig'); else d.push('helder');
    if (T.korrels) d.push('met korrels'); if (T.vlokken) d.push('met donkere vlokjes'); if (T.blaadjes) d.push('met blaadjes');
    return d.join(', ');
  }
  function meldSel() { const f = S.sel; if (f) $('melding').textContent = 'Gekozen: ' + MENGSELS[f.id].naam + ' (' + beschrijf(MENGSELS[f.id].teken) + ').'; }

  /* ---------- sturen en verwerken ---------- */
  function stuur(mi, vanX, vanY) {
    if (!S || fase !== 'spel' || S.klaar) return;
    const f = geldigeSel(), m = S.machines[mi]; if (!f || !m) return;
    f.st = 'vlieg'; f.t = 0; f.mi = mi;
    f.sx = vanX == null ? f.x : vanX; f.sy = vanY == null ? BAND_Y : vanY;
    f.tx = m.x + m.w / 2; f.ty = MY + 120;
    S.sel = null; kiesVoorste();
  }
  function verwerk(f) {
    const m = S.machines[f.mi], mach = MACHINES[m.id], Mg = MENGSELS[f.id], doelMis = f.doel && Mg.routes[m.id] && !f.doel.m.includes(m.id), r = doelMis ? null : Mg.routes[m.id];
    f.st = 'weg';
    m.anim = 1.8; m.toon = 5; m.gloei = 1;
    if (r) {
      S.goed++; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      const mult = Math.min(5, 1 + Math.floor((S.combo - 1) / 3)), punten = (100 + (f.stap2 ? 50 : 0)) * mult;
      S.score += punten; SH.klank(mult > 1 ? 'raak' : 'goed', mult * 3);
      m.prod = r.p; m.kl = r.kl; m.goed = true; m.mg = f.id;
      deel.knal(m.x + m.w / 2, MY + 60, mach.kleur, 26, 180, 0.8, 3);
      zweef('+' + punten + (mult > 1 ? '  x' + mult : ''), m.x + m.w / 2, MY - 10, '#ffe14d', 20);
      if (r.terug) { S.wachtrij.push({ id: r.terug, wacht: 1.3, stap2: true }); zweef('filtraat terug op de band', m.x + m.w / 2, MY + 14, '#5dff8f', 15); }
      else S.zuiver++;
      const noot = r.noot && !S.gezien.has(f.id + m.id) ? r.noot : '';
      S.gezien.add(f.id + m.id);
      info('Zuiver! ' + Mg.naam + ' → ' + mach.naam, r.p.join(' · ') + '.', noot);
    } else {
      S.fout++; S.combo = 0; SH.klank('fout');
      const uitleg = doelMis ? `${mach.naam} scheidt dit wel, maar het doel was ${f.doel.naam}. Dat krijg je met ${f.doel.m.map(x => MACHINES[x].naam).join(' of ')}.`
        : (Mg.fout && Mg.fout[m.id] || mach.nietVoor) + ' ' + Mg.tip;
      S.leer.set(f.id + '|' + m.id, { mengsel: Mg.naam, machine: mach.naam, uitleg });
      m.prod = [doelMis ? 'ander doel' : 'vervuild', Mg.naam]; m.kl = ['#7a6a55', '#7a6a55']; m.goed = false; m.mg = f.id;
      schud.start(7, 0.3); deel.knal(m.x + m.w / 2, MY + 100, '#ff6b6b', 20, 160, 0.7, 3);
      zweef(doelMis ? 'NIET HET DOEL' : 'VERVUILD', m.x + m.w / 2, MY - 10, '#ff8a8a', 22);
      info((doelMis ? 'Niet het doel: ' : 'Vervuild: ') + Mg.naam + ' → ' + mach.naam, uitleg, vg.rustig ? 'Rustige instap: de fles komt terug op de band. Probeer het nog eens.' : '');
      if (vg.rustig) S.wachtrij.unshift({ id: f.id, wacht: 0.8, stap2: f.stap2 });
      else { S.levens--; if (S.levens <= 0) return gameOver(); }
    }
  }
  function valAf(f) {
    f.st = 'val'; f.vy = 0; f.t = 0;
    const Mg = MENGSELS[f.id]; S.gevallen++; S.combo = 0;
    const route = Object.keys(Mg.routes).filter(id => S.L.machines.includes(id)).map(id => MACHINES[id].naam).join(' of ');
    S.leer.set(f.id + '|val', { mengsel: Mg.naam, machine: 'van de band gevallen', uitleg: 'Dit had naar ' + route + ' gemoeten. ' + Mg.tip });
    zweef('VAN DE BAND!', BAND_EIND - 40, BAND_Y - 120, '#ff8a8a', 18);
    info('Van de band gevallen: ' + Mg.naam, 'Dit had naar ' + route + ' gemoeten.', Mg.tip);
    if (vg.rustig) S.wachtrij.push({ id: f.id, wacht: 1.5, stap2: f.stap2 });
    else { S.levens--; schud.start(6, 0.3); if (S.levens <= 0) gameOver(); }
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    deel.update(dt);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 16 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    const v = bandSnelheid();
    S.bandOff = (S.bandOff + v * dt) % 40;
    // nieuwe flessen: eerst wat terugkomt, dan nieuwe mengsels
    S.wachtrij.forEach(w => { w.wacht -= dt; });
    S.klok -= dt;
    const links = S.flessen.filter(f => f.st === 'band' || f.st === 'sleep').reduce((a, f) => Math.min(a, f.x), 1e9);
    if (links > 110) {
      const w = S.wachtrij.find(x => x.wacht <= 0);
      if (w) { S.wachtrij.splice(S.wachtrij.indexOf(w), 1); spawn(w.id, w.stap2); }
      else if (S.klok <= 0 && S.gespawned < S.L.aantal) {
        const pool = S.L.mengsels; let id;
        do { id = pool[(Math.random() * pool.length) | 0]; } while (pool.length > 1 && id === S.vorigeId);
        S.vorigeId = id; spawn(id); S.gespawned++;
        const ritme = S.gespawned <= 2 ? 1.5 : [0.65, 0.8, 1.55][S.gespawned % 3];
        S.klok = S.L.tussen * (vg.rustig ? 1.6 : 1) * ritme;
      }
    }
    for (const f of S.flessen) {
      f.t += dt;
      if (f.st === 'band') { f.x += v * dt; if (f.x > BAND_EIND) { valAf(f); if (S.klaar || fase !== 'spel') return; } }
      else if (f.st === 'vlieg') { if (f.t >= 0.45) { verwerk(f); if (S.klaar || fase !== 'spel') return; } }
      else if (f.st === 'val') { f.vy += 900 * dt; f.y = (f.y || BAND_Y) + f.vy * dt; if (f.t > 1) f.st = 'weg'; }
    }
    S.flessen = S.flessen.filter(f => f.st !== 'weg');
    // machines: stoom, druppels, bubbels
    for (const m of S.machines) {
      m.toon = Math.max(0, m.toon - dt); m.gloei = Math.max(0, m.gloei - dt * 1.5);
      if (m.anim > 0) {
        m.anim = Math.max(0, m.anim - dt);
        const cx = m.x + m.w / 2;
        if (m.goed && m.id === 'indamp' && Math.random() < 0.5) deel.knal(cx + (Math.random() - 0.5) * 40, MY + 112, '#cfd8e6', 1, 30, 1.2, 4, -70);
        if (m.goed && m.id === 'destil' && Math.random() < 0.25) deel.knal(cx - m.w * 0.15, MY + 130, '#ffffff', 1, 20, 0.5, 1.6, -40);
      }
    }
    if (S.sel && S.sel.st !== 'band') S.sel = null;
    if (!S.sel) kiesVoorste();
    // klaar?
    if (S.gespawned >= S.L.aantal && !S.wachtrij.length && !S.flessen.some(f => f.st === 'band' || f.st === 'vlieg' || f.st === 'sleep')
        && S.machines.every(m => m.anim < 0.6)) levelKlaar();
  }

  /* ---------- tekenen: flessen ---------- */
  function glas(pad) {
    if (!M.isRetro()) { g.fillStyle = 'rgba(190,225,255,.10)'; g.fill(pad); }
    g.strokeStyle = 'rgba(225,240,255,.85)'; g.lineWidth = 2; g.stroke(pad);
  }
  function alfa(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
  function fles(f, x, yb, sel) {
    const Mg = MENGSELS[f.id], T = Mg.teken, seed = f.ph;
    if (sel) M.gloed(g, x, yb - 36, 70, '#ffe14d', 0.35);
    g.save();
    if (T.droog) {
      // open bak met korrels
      const bak = new Path2D(); bak.moveTo(x - 30, yb - 34); bak.lineTo(x - 24, yb); bak.lineTo(x + 24, yb); bak.lineTo(x + 30, yb - 34);
      g.fillStyle = '#3a4258'; g.fill(bak);
      for (let k = 0; k < 46; k++) {
        const rx = (rnd(seed, k) - 0.5) * 48, ry = yb - 4 - rnd(seed, k + 50) * 18 * (1 - Math.abs(rx) / 30);
        if (T.vlokken && k % 3 === 0) { g.strokeStyle = T.vlokken; g.lineWidth = 2; g.beginPath(); g.moveTo(x + rx - 3, ry); g.lineTo(x + rx + 3, ry - 2); g.stroke(); }
        else { g.fillStyle = T.korrels; g.beginPath(); g.arc(x + rx, ry, 2.2, 0, 7); g.fill(); }
      }
      g.strokeStyle = 'rgba(225,240,255,.85)'; g.lineWidth = 2; g.stroke(bak);
      g.restore(); return;
    }
    const lijf = new Path2D();
    lijf.roundRect(x - 24, yb - 62, 48, 62, 9);
    const hals = new Path2D(); hals.rect(x - 9, yb - 78, 18, 17);
    // vloeistof
    g.save(); g.clip(lijf);
    const top = yb - 52;
    if (T.lagen) {
      g.fillStyle = alfa(T.lagen[0], 0.85); g.fillRect(x - 24, top, 48, 20);
      g.fillStyle = alfa(T.lagen[1], 0.6); g.fillRect(x - 24, top + 20, 48, 32);
      g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 24, top + 20); g.lineTo(x + 24, top + 20); g.stroke();
    } else { g.fillStyle = alfa(T.vl, T.a); g.fillRect(x - 24, top, 48, 52); }
    if (T.fijn) for (let k = 0; k < 7; k++) { g.fillStyle = alfa(T.fijn, 0.35); g.beginPath(); g.arc(x + (rnd(seed, k) - 0.5) * 44, top + 6 + rnd(seed, k + 9) * 42, 7 + rnd(seed, k + 3) * 6, 0, 7); g.fill(); }
    if (T.korrels) for (let k = 0; k < 18; k++) {
      const zak = k < 7, kx = x + (rnd(seed, k + 20) - 0.5) * 42;
      const ky = zak ? yb - 3 - rnd(seed, k + 40) * 6 : top + 6 + ((rnd(seed, k + 30) * 40 + Math.sin(S.t * 1.3 + k) * 2) % 42);
      g.fillStyle = T.korrels; g.beginPath(); g.arc(kx, ky, 2.4, 0, 7); g.fill();
    }
    if (T.vlokken) for (let k = 0; k < 9; k++) {
      const kx = x + (rnd(seed, k + 60) - 0.5) * 40, ky = yb - 4 - rnd(seed, k + 70) * 12;
      g.strokeStyle = T.vlokken; g.lineWidth = 2.2; g.beginPath(); g.moveTo(kx - 3, ky); g.lineTo(kx + 3, ky - 2); g.stroke();
    }
    if (T.blaadjes) for (let k = 0; k < 6; k++) {
      const kx = x + (rnd(seed, k + 80) - 0.5) * 36, ky = yb - 6 - rnd(seed, k + 90) * 30;
      g.fillStyle = T.blaadjes; g.beginPath(); g.ellipse(kx, ky, 6, 3, rnd(seed, k) * 3, 0, 7); g.fill();
    }
    g.restore();
    glas(lijf); glas(hals);
    g.fillStyle = '#c94f4f'; g.fillRect(x - 11, yb - 84, 22, 7);
    if (!M.isRetro()) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x - 18, yb - 56, 5, 46); }
    if (sel) { const r = new Path2D(); r.roundRect(x - 32, yb - 92, 64, 96, 10); M.neon(g, r, '#ffe14d', 3); }
    g.restore();
  }
  function naamRegels(t) {
    const w = t.split(' '), r = []; let cur = '';
    for (const x of w) { if ((cur + ' ' + x).trim().length > 13 && cur) { r.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }
    if (cur) r.push(cur); return r;
  }
  function naam(f, x, yb, sel) {
    const r = naamRegels(MENGSELS[f.id].naam);
    if (x < 20) return;
    x = Math.max(58, x);
    g.font = '700 15px ' + FONT; g.textAlign = 'center';
    r.forEach((t, k) => {
      const y = yb - 98 - (r.length - 1 - k) * 17;
      g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.92)'; g.strokeText(t, x, y);
      g.fillStyle = sel ? '#ffe14d' : '#ecf3ff'; g.fillText(t, x, y);
    });
    if (f.doel) { const y = yb - 98 - r.length * 17; g.font = '700 13px ' + FONT; g.lineWidth = 4; g.strokeText('doel: ' + f.doel.naam, x, y); g.fillStyle = '#5dff8f'; g.fillText('doel: ' + f.doel.naam, x, y); }
  }

  /* ---------- tekenen: machines ---------- */
  function lijn(pts, kleur, dik) { g.strokeStyle = kleur; g.lineWidth = dik || 2; g.beginPath(); pts.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
  function vlam(x, y, s, aan) {
    if (!aan) { g.fillStyle = '#3a6bff'; g.beginPath(); g.ellipse(x, y, 3, 5, 0, 0, 7); g.fill(); return; }
    const h = s * (0.9 + 0.1 * Math.sin(S.t * 9));
    M.gloed(g, x, y - h / 2, h, '#ff9b3d', 0.4);
    g.fillStyle = '#ff9b3d'; g.beginPath(); g.moveTo(x - 7, y); g.quadraticCurveTo(x, y - h * 1.6, x + 7, y); g.fill();
    g.fillStyle = '#5aa0ff'; g.beginPath(); g.moveTo(x - 4, y); g.quadraticCurveTo(x, y - h * 0.8, x + 4, y); g.fill();
  }
  function beker(x, y, w, h, vul, kleur) {   // x,y = linksboven
    const p = new Path2D(); p.moveTo(x, y); p.lineTo(x, y + h); p.lineTo(x + w, y + h); p.lineTo(x + w, y);
    if (vul > 0) { g.fillStyle = alfa(kleur, 0.8); g.fillRect(x + 1, y + h - h * vul, w - 2, h * vul); }
    g.strokeStyle = 'rgba(225,240,255,.85)'; g.lineWidth = 2; g.stroke(p);
  }
  function apparaat(m, cx, ay, s, p) {
    const kl = m.kl || ['#8fc7ff', '#8fc7ff'], bezig = m.anim > 0, pp = m.prod ? p : 0, eind = m.prod ? Math.min(1, p) : 0;
    const mengKl = m.mg ? (MENGSELS[m.mg].teken.vl || (MENGSELS[m.mg].teken.lagen || ['#8fc7ff'])[1]) : '#8fc7ff';
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    switch (m.id) {
      case 'filter': {
        const tw = s * 0.62, ty = ay + 4;
        const tr = new Path2D(); tr.moveTo(cx - tw / 2, ty); tr.lineTo(cx - 5, ty + s * 0.4); tr.lineTo(cx - 5, ty + s * 0.56); tr.moveTo(cx + 5, ty + s * 0.56); tr.lineTo(cx + 5, ty + s * 0.4); tr.lineTo(cx + tw / 2, ty);
        const papier = new Path2D(); papier.moveTo(cx - tw / 2 + 6, ty + 3); papier.lineTo(cx, ty + s * 0.38); papier.lineTo(cx + tw / 2 - 6, ty + 3); papier.closePath();
        g.fillStyle = 'rgba(245,245,240,.85)'; g.fill(papier);
        if (m.prod) { // residu in de punt
          const h = s * 0.18 * eind; g.fillStyle = kl[0]; g.beginPath(); g.moveTo(cx, ty + s * 0.38); g.lineTo(cx - h * 0.75, ty + s * 0.38 - h); g.lineTo(cx + h * 0.75, ty + s * 0.38 - h); g.fill();
          if (bezig && p < 0.4) { g.fillStyle = alfa(mengKl, 0.7); g.fillRect(cx - tw / 2 + 14, ty + 6, tw - 28, 8); }
        }
        g.strokeStyle = 'rgba(225,240,255,.9)'; g.lineWidth = 2.5; g.stroke(tr);
        const ky = ty + s * 0.62, kh = s * 0.36;
        const kolf = new Path2D(); kolf.moveTo(cx - 8, ky); kolf.lineTo(cx - 8, ky + kh * 0.3); kolf.lineTo(cx - s * 0.26, ky + kh); kolf.lineTo(cx + s * 0.26, ky + kh); kolf.lineTo(cx + 8, ky + kh * 0.3); kolf.lineTo(cx + 8, ky);
        if (m.prod) { g.save(); g.clip(kolf); g.fillStyle = alfa(kl[1], 0.75); g.fillRect(cx - s * 0.3, ky + kh - kh * 0.6 * eind, s * 0.6, kh); g.restore(); }
        glas(kolf);
        if (bezig && p < 0.85) for (let k = 0; k < 2; k++) { const dy = ((S.t * 2 + k * 0.5) % 1) * (s * 0.1); g.fillStyle = kl[1]; g.beginPath(); g.arc(cx, ty + s * 0.57 + dy, 2.5, 0, 7); g.fill(); }
        break;
      }
      case 'indamp': {
        const dy = ay + s * 0.42;
        lijn([[cx - s * 0.3, ay + s * 0.95], [cx - s * 0.22, dy + 6]], '#8a90a2', 3); lijn([[cx + s * 0.3, ay + s * 0.95], [cx + s * 0.22, dy + 6]], '#8a90a2', 3);
        lijn([[cx - s * 0.3, dy + 6], [cx + s * 0.3, dy + 6]], '#8a90a2', 3);
        vlam(cx, ay + s * 0.85, s * 0.18, bezig && m.goed);
        lijn([[cx - 8, ay + s * 0.97], [cx + 8, ay + s * 0.97]], '#6a7080', 6);
        const schaal = new Path2D(); schaal.moveTo(cx - s * 0.32, dy - 10); schaal.quadraticCurveTo(cx, dy + 18, cx + s * 0.32, dy - 10);
        if (m.prod) {
          const nog = m.goed ? 1 - eind : 0.6;
          if (nog > 0.02) { g.fillStyle = alfa(m.goed ? mengKl : '#7a6a55', 0.75); g.beginPath(); g.ellipse(cx, dy - 1, s * 0.27 * (0.5 + nog / 2), 3 + 5 * nog, 0, 0, 7); g.fill(); }
          if (m.goed && eind > 0.35) for (let k = 0; k < 12; k++) { if (rnd(3, k) < (eind - 0.35) * 1.6) { g.fillStyle = kl[1]; g.fillRect(cx + (rnd(7, k) - 0.5) * s * 0.4, dy - 2 + rnd(9, k) * 4, 4, 4); } }
        }
        g.strokeStyle = '#e8ecf5'; g.lineWidth = 3; g.stroke(schaal);
        break;
      }
      case 'bezink': {
        const bw = s * 0.36, bh = s * 0.5, bx = cx - s * 0.42, by = ay + s * 0.2;
        const kant = m.prod && p > 0.5 ? Math.min(1, (p - 0.5) * 3) : 0;
        g.save(); g.translate(bx + bw, by); g.rotate(-kant * 0.9 * -1); g.translate(-(bx + bw), -by);
        const bk = new Path2D(); bk.moveTo(bx, by); bk.lineTo(bx, by + bh); bk.lineTo(bx + bw, by + bh); bk.lineTo(bx + bw, by);
        if (m.prod) {
          g.fillStyle = alfa(m.goed ? kl[1] : '#7a6a55', 0.6); g.fillRect(bx + 1, by + bh * (0.25 + 0.5 * kant), bw - 2, bh * (0.75 - 0.5 * kant));
          const zak = Math.min(1, p * 2.2);
          for (let k = 0; k < 16; k++) { const yy = by + bh * 0.3 + rnd(5, k) * bh * 0.6; g.fillStyle = kl[0]; g.beginPath(); g.arc(bx + 5 + rnd(4, k) * (bw - 10), yy + (by + bh - 4 - yy) * zak, 2.3, 0, 7); g.fill(); }
        }
        g.strokeStyle = 'rgba(225,240,255,.85)'; g.lineWidth = 2; g.stroke(bk);
        g.restore();
        if (kant > 0.3 && kant < 1 && bezig) { g.strokeStyle = alfa(kl[1], 0.8); g.lineWidth = 3; g.beginPath(); g.moveTo(bx + bw + 2, by); g.quadraticCurveTo(cx + s * 0.12, by + 6, cx + s * 0.14, ay + s * 0.62); g.stroke(); }
        beker(cx + s * 0.05, ay + s * 0.5, s * 0.34, s * 0.42, m.prod && m.goed ? 0.55 * kant : 0, kl[1]);
        break;
      }
      case 'destil': {
        const fx = cx - s * 0.22, fy = ay + s * 0.55, fr = s * 0.17;
        vlam(fx, ay + s * 0.97, s * 0.16, bezig && m.goed);
        const kolf = new Path2D(); kolf.arc(fx, fy, fr, -Math.PI / 2 + 0.35, Math.PI * 1.5 - 0.35); kolf.lineTo(fx - 6, ay + s * 0.12); kolf.lineTo(fx + 6, ay + s * 0.12); kolf.closePath();
        g.save(); g.clip(kolf);
        g.fillStyle = alfa(m.prod ? (m.goed ? (eind > 0.8 ? kl[1] : mengKl) : '#7a6a55') : '#8fc7ff', m.prod ? 0.75 : 0.2);
        g.fillRect(fx - fr, fy - fr * (m.prod ? 0.3 - eind * 0.4 : 0), fr * 2, fr * 2);
        if (bezig && m.goed) for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(fx + (rnd(2, k) - 0.5) * fr, fy + fr * 0.8 - ((S.t * 1.5 + rnd(6, k)) % 1) * fr, 2, 0, 7); g.fill(); }
        g.restore(); glas(kolf);
        // koeler
        const k0 = [fx + 6, ay + s * 0.16], k1 = [cx + s * 0.32, ay + s * 0.5];
        lijn([k0, k1], 'rgba(62,232,255,.35)', 12); lijn([k0, k1], 'rgba(225,240,255,.9)', 3);
        beker(cx + s * 0.2, ay + s * 0.6, s * 0.26, s * 0.34, m.prod && m.goed ? 0.7 * eind : 0, kl[0]);
        if (bezig && m.goed) { const dy = ((S.t * 2.2) % 1) * s * 0.12; g.fillStyle = kl[0]; g.beginPath(); g.arc(k1[0], k1[1] + 4 + dy, 3, 0, 7); g.fill(); }
        break;
      }
      case 'centri': {
        const ry = ay + s * 0.52, rr = s * 0.36, sp = bezig ? Math.pow(Math.max(0, 1 - p), 1.5) : 0;
        m.hoek = (m.hoek || 0) + sp * 0.5;
        g.fillStyle = '#2a3150'; g.beginPath(); g.arc(cx, ry, rr + 6, 0, 7); g.fill();
        g.strokeStyle = '#8a90a2'; g.lineWidth = 3; g.stroke();
        for (let k = 0; k < 4; k++) {
          const a = m.hoek + k * Math.PI / 2;
          g.save(); g.translate(cx, ry); g.rotate(a);
          g.fillStyle = alfa(mengKl, 0.85);
          if (m.prod && p > 0.4) { g.fillStyle = m.goed ? kl[1] : '#7a6a55'; g.fillRect(rr * 0.25, -5, rr * 0.4, 10); g.fillStyle = m.goed ? kl[0] : '#7a6a55'; g.fillRect(rr * 0.65, -5, rr * 0.3, 10); }
          else if (m.prod) g.fillRect(rr * 0.25, -5, rr * 0.7, 10);
          g.strokeStyle = 'rgba(225,240,255,.85)'; g.lineWidth = 2; g.strokeRect(rr * 0.25, -5, rr * 0.7, 10);
          g.restore();
        }
        M.bol(g, cx, ry, 7, '#c9ced8');
        break;
      }
      case 'magneet': {
        const my = ay + s * 0.08, mw = s * 0.4;
        g.lineCap = 'butt';
        g.strokeStyle = '#d83a3a'; g.lineWidth = 14; g.beginPath(); g.arc(cx, my + 22, mw / 2, Math.PI, 0, false); g.stroke();
        lijn([[cx - mw / 2, my + 22], [cx - mw / 2, my + 38]], '#d83a3a', 14); lijn([[cx + mw / 2, my + 22], [cx + mw / 2, my + 38]], '#d83a3a', 14);
        lijn([[cx - mw / 2, my + 38], [cx - mw / 2, my + 48]], '#c9ced8', 14); lijn([[cx + mw / 2, my + 38], [cx + mw / 2, my + 48]], '#c9ced8', 14);
        g.lineCap = 'round';
        const sy = ay + s * 0.9;
        const bak = new Path2D(); bak.moveTo(cx - s * 0.35, sy - 18); bak.lineTo(cx - s * 0.3, sy); bak.lineTo(cx + s * 0.3, sy); bak.lineTo(cx + s * 0.35, sy - 18);
        if (m.prod) {
          for (let k = 0; k < 22; k++) { g.fillStyle = m.goed ? kl[1] : '#7a6a55'; g.beginPath(); g.arc(cx + (rnd(1, k) - 0.5) * s * 0.55, sy - 4 - rnd(2, k) * 9, 2.3, 0, 7); g.fill(); }
          for (let k = 0; k < 12; k++) {
            const pool = k % 2 ? 1 : -1, x0 = cx + (rnd(8, k) - 0.5) * s * 0.5, y0 = sy - 6 - rnd(9, k) * 8;
            const tt = m.goed ? Math.min(1, eind * 1.5 + rnd(4, k) * 0.2) : 0, x1 = cx + pool * mw / 2 + (rnd(5, k) - 0.5) * 10, y1 = my + 54;
            g.strokeStyle = m.goed ? kl[0] : '#4a4f5a'; g.lineWidth = 2.5; const xx = x0 + (x1 - x0) * tt, yy = y0 + (y1 - y0) * tt;
            g.beginPath(); g.moveTo(xx - 3, yy); g.lineTo(xx + 3, yy - 2); g.stroke();
          }
        }
        g.strokeStyle = 'rgba(225,240,255,.85)'; g.lineWidth = 2; g.stroke(bak);
        break;
      }
      case 'kool': {
        const kx = cx - 14, ky = ay + s * 0.08, kh = s * 0.55;
        g.fillStyle = '#1b1e24'; g.fillRect(kx, ky + kh * 0.25, 28, kh * 0.75);
        for (let k = 0; k < 26; k++) { g.fillStyle = k % 2 ? '#2b2f36' : '#3b404a'; g.beginPath(); g.arc(kx + 4 + rnd(1, k) * 20, ky + kh * 0.28 + rnd(2, k) * kh * 0.7, 3, 0, 7); g.fill(); }
        if (m.prod) {
          if (p < 0.6 || !m.goed) { g.fillStyle = alfa(m.goed ? mengKl : '#7a6a55', 0.8); g.fillRect(kx + 1, ky + 2, 26, kh * 0.22 * (m.goed ? 1 - p / 0.6 : 1)); }
          if (m.goed) for (let k = 0; k < 8; k++) { g.fillStyle = alfa(mengKl, 0.6 * eind); g.beginPath(); g.arc(kx + 4 + rnd(3, k) * 20, ky + kh * 0.3 + rnd(4, k) * kh * 0.3, 2.5, 0, 7); g.fill(); }
        }
        g.strokeStyle = 'rgba(225,240,255,.85)'; g.lineWidth = 2; g.strokeRect(kx, ky, 28, kh);
        lijn([[cx, ky + kh], [cx, ky + kh + 10]], 'rgba(225,240,255,.85)', 3);
        if (bezig && p < 0.9) { const dy = ((S.t * 2) % 1) * 14; g.fillStyle = m.goed ? kl[1] : '#7a6a55'; g.beginPath(); g.arc(cx, ky + kh + 12 + dy, 2.5, 0, 7); g.fill(); }
        beker(cx - s * 0.16, ay + s * 0.72, s * 0.32, s * 0.26, m.prod ? 0.7 * eind : 0, m.goed ? kl[1] : '#7a6a55');
        break;
      }
      case 'extract': {
        const bx = cx - s * 0.26, by = ay + s * 0.18, bw = s * 0.52, bh = s * 0.72;
        if (m.prod) {
          g.fillStyle = alfa('#f2dca0', 0.3); g.fillRect(bx + 1, by + bh * 0.2, bw - 2, bh * 0.8);
          g.fillStyle = alfa(m.goed ? kl[0] : '#7a6a55', 0.85 * eind); g.fillRect(bx + 1, by + bh * 0.2, bw - 2, bh * 0.8);
          for (let k = 0; k < 7; k++) { g.fillStyle = m.goed ? kl[1] : '#4f6b2a'; g.beginPath(); g.ellipse(bx + 8 + rnd(1, k) * (bw - 16), by + bh - 6 - rnd(2, k) * 10, 7, 3.5, rnd(3, k) * 3, 0, 7); g.fill(); }
          if (bezig && m.goed) for (let k = 0; k < 4; k++) { const t = (S.t * 0.6 + k / 4) % 1; g.strokeStyle = alfa(kl[0], 0.8 * (1 - t)); g.lineWidth = 3; g.beginPath(); g.arc(bx + bw * (0.25 + k * 0.17), by + bh - 14 - t * bh * 0.5, 4 + t * 6, 0, 7); g.stroke(); }
        }
        beker(bx, by, bw, bh, 0);
        vlam(cx, ay + s * 1.0, s * 0.1, false);
        break;
      }
      case 'trechter': {
        const ty = ay + s * 0.04, tw = s * 0.42, th = s * 0.5;
        const tr = new Path2D(); tr.moveTo(cx - 5, ty); tr.lineTo(cx - 5, ty + 8); tr.quadraticCurveTo(cx - tw / 2 - 10, ty + th * 0.35, cx - 5, ty + th); tr.lineTo(cx - 3, ty + th + 14);
        tr.lineTo(cx + 3, ty + th + 14); tr.lineTo(cx + 5, ty + th); tr.quadraticCurveTo(cx + tw / 2 + 10, ty + th * 0.35, cx + 5, ty + 8); tr.lineTo(cx + 5, ty);
        g.save(); g.clip(tr);
        if (m.prod) {
          const onder = m.goed ? 1 - eind : 1, grens = ty + th - th * 0.45 * onder;
          g.fillStyle = alfa(m.goed ? kl[1] : '#7a6a55', 0.85); g.fillRect(cx - tw, grens - th * 0.32, tw * 2, th * 0.32);
          g.fillStyle = alfa(m.goed ? kl[0] : '#7a6a55', 0.7); g.fillRect(cx - tw, grens, tw * 2, th);
        }
        g.restore(); glas(tr);
        lijn([[cx - 10, ty + th + 6], [cx + 10, ty + th + 6]], '#ffe14d', 4);   // kraan
        if (bezig && m.goed && p < 0.9) { const dy = ((S.t * 2.5) % 1) * 18; g.fillStyle = kl[0]; g.beginPath(); g.arc(cx, ty + th + 18 + dy, 2.5, 0, 7); g.fill(); }
        beker(cx - s * 0.18, ay + s * 0.72, s * 0.36, s * 0.26, m.prod && m.goed ? 0.7 * eind : 0, kl[0]);
        break;
      }
      case 'chroma': {
        const bx = cx - s * 0.24, by = ay + s * 0.1, bw = s * 0.48, bh = s * 0.85;
        g.fillStyle = alfa('#8fc7ff', 0.5); g.fillRect(bx + 1, by + bh * 0.85, bw - 2, bh * 0.15);
        const px = cx - 12, ph = bh * 0.92;
        g.fillStyle = '#f4f1e8'; g.fillRect(px, by + 4, 24, ph);
        const start = by + bh * 0.75, front = m.prod ? start - (start - by - 14) * eind : start;
        if (m.prod) { g.fillStyle = 'rgba(143,199,255,.35)'; g.fillRect(px, front, 24, by + 4 + ph - front); }
        lijn([[px - 2, start + 8], [px + 26, start + 8]], 'rgba(120,120,120,.6)', 1);
        if (m.prod && m.goed) {
          [[kl[0], 0.45], [kl[1], 0.7], ['#ffd23f', 0.95]].forEach(([k, f]) => { g.fillStyle = k; g.beginPath(); g.ellipse(cx, start - (start - by - 14) * f * eind * 0.95, 6, 4, 0, 0, 7); g.fill(); });
        } else { g.fillStyle = m.prod ? '#3a3a3a' : '#1d2440'; g.beginPath(); g.arc(cx, start, 5, 0, 7); g.fill(); }
        beker(bx, by, bw, bh, 0);
        break;
      }
    }
    g.restore();
  }
  /* ---------- Modern met beelden (goedgekeurde beeldronde #1901) ----------
     Losse onderdelen uit de ontwerpplaten (beelden/). Het glas is binnenin doorzichtig; elk vat heeft een masker.
     Het spel tekent vloeistof, lagen, korrels, vlam, druppels, rotor en papier zelf, in het masker of erbovenop.
     Ontbreekt een beeld (of staat Retro aan), dan tekent apparaat() alles zoals eerder. */
  const SB = window.SF_BEELDEN || null, beeldCache = {};
  function beeldVan(b) {
    if (!beeldCache[b]) { const im = new Image(); im.onerror = () => { im.fout = true; }; im.src = 'beelden/' + b + '.webp'; beeldCache[b] = im; }
    const im = beeldCache[b];
    return im.complete && !im.fout && im.naturalWidth > 0 ? im : null;
  }
  if (SB) Object.values(SB).forEach(st => { st.delen.forEach(d => beeldVan(d.b)); Object.values(st.vaten || {}).forEach(v => beeldVan(v.b)); });
  const werk = document.createElement('canvas'), wg = werk.getContext('2d');
  function beeldApparaat(m, cx, ay, s, p, bw) {
    const st = SB && SB[m.id];
    if (!st || M.isRetro()) return false;
    const vaten = st.vaten || {};
    if (st.delen.some(d => !beeldVan(d.b)) || Object.values(vaten).some(v => !beeldVan(v.b))) return false;
    const [vx, vy, vw, vh] = st.vak, k = Math.min(bw / vw, s / vh), ox = cx - vw * k / 2, oy = ay + s - vh * k;
    const X = px => ox + (px - vx) * k, Y = py => oy + (py - vy) * k, P = st.punten;
    const deel = b => { const d = st.delen.find(x => x.b === b); g.drawImage(beeldVan(d.b), X(d.x), Y(d.y), d.w * k, d.h * k); };
    // teken(c, v) tekent in plaatpixels; het resultaat komt alleen binnen het masker van het vat
    const inVat = (naam, teken) => {
      const v = vaten[naam], w = Math.ceil(v.w * k), h = Math.ceil(v.h * k);
      if (w < 1 || h < 1) return;
      if (werk.width < w || werk.height < h) { werk.width = Math.max(werk.width, w); werk.height = Math.max(werk.height, h); }
      wg.setTransform(1, 0, 0, 1, 0, 0); wg.globalCompositeOperation = 'source-over'; wg.clearRect(0, 0, werk.width, werk.height);
      wg.setTransform(k, 0, 0, k, -v.x * k, -v.y * k); teken(wg, v);
      wg.setTransform(1, 0, 0, 1, 0, 0); wg.globalCompositeOperation = 'destination-in'; wg.drawImage(beeldVan(v.b), 0, 0, v.w * k, v.h * k);
      wg.globalCompositeOperation = 'source-over';
      g.drawImage(werk, 0, 0, w, h, X(v.x), Y(v.y), w, h);
    };
    const vul = (c, v, frac, kleur, a) => { if (frac <= 0) return; const hh = (v.bodem - v.top) * Math.min(1, frac); c.fillStyle = alfa(kleur, a == null ? 0.8 : a); c.fillRect(v.links - 4, v.bodem - hh, v.rechts - v.links + 8, hh + 4); };
    const korrels = (c, v, n, kleur, zaad, zak, r) => { for (let j = 0; j < n; j++) { const x = v.links + 8 + rnd(zaad, j) * (v.rechts - v.links - 16), y0 = v.top + (v.bodem - v.top) * (0.35 + rnd(zaad + 1, j) * 0.5); c.fillStyle = kleur; c.beginPath(); c.arc(x, y0 + (v.bodem - (r || 9) - y0) * (zak || 0), r || 9, 0, 7); c.fill(); } };
    const druppel = (x0, y0, y1, kleur) => { for (let j = 0; j < 2; j++) { const t = (S.t * 2 + j * 0.5) % 1; g.fillStyle = kleur; g.beginPath(); g.arc(X(x0), Y(y0 + (y1 - y0) * t), Math.max(2, 9 * k), 0, 7); g.fill(); } };
    const kl = m.kl || ['#8fc7ff', '#8fc7ff'], bezig = m.anim > 0, eind = m.prod ? Math.min(1, p) : 0, goed = m.goed;
    const mengKl = m.mg ? (MENGSELS[m.mg].teken.vl || (MENGSELS[m.mg].teken.lagen || ['#8fc7ff'])[1]) : '#8fc7ff', vuil = '#7a6a55';
    switch (m.id) {
      case 'filter': {
        if (m.prod) inVat('kolf', (c, v) => vul(c, v, 0.55 * eind, goed ? kl[1] : vuil, 0.75));
        deel('filter');
        if (m.prod) inVat('papier', (c, v) => {
          const hh = (v.bodem - v.top) * 0.45 * eind; c.fillStyle = goed ? kl[0] : vuil; c.fillRect(v.links, v.bodem - hh, v.rechts - v.links, hh);
          if (bezig && p < 0.4) { c.fillStyle = alfa(mengKl, 0.7); c.fillRect(v.links, v.top, v.rechts - v.links, (v.bodem - v.top) * 0.22); }
        });
        if (bezig && p < 0.85) druppel(P.tip[0], P.tip[1] + 6, P.kolfmond[1] + 30, goed ? kl[1] : vuil);
        break;
      }
      case 'indamp': {
        deel('indamp');
        if (m.prod) inVat('schaal', (c, v) => {
          const nog = goed ? 1 - eind : 0.6, mx = (v.links + v.rechts) / 2, my = (v.top + v.bodem) / 2;
          if (nog > 0.02) { c.fillStyle = alfa(goed ? mengKl : vuil, 0.8); c.beginPath(); c.ellipse(mx, my, (v.rechts - v.links) / 2 * (0.45 + nog / 2), (v.bodem - v.top) / 2 * (0.5 + nog / 2), 0, 0, 7); c.fill(); }
          if (goed && eind > 0.35) for (let j = 0; j < 18; j++) if (rnd(3, j) < (eind - 0.35) * 1.6) { c.fillStyle = kl[1]; c.fillRect(mx + (rnd(7, j) - 0.5) * (v.rechts - v.links) * 0.7, my + (rnd(9, j) - 0.5) * (v.bodem - v.top) * 0.6, 12, 12); }
        });
        vlam(X(P.vlam[0]), Y(P.vlam[1]), s * 0.18, bezig && goed);
        break;
      }
      case 'bezink': {
        const kant = m.prod && p > 0.5 ? Math.min(1, (p - 0.5) * 3) : 0, zak = Math.min(1, p * 2.2);
        g.save(); g.translate(X(P.tuit[0]), Y(P.tuit[1])); g.rotate(kant * 0.9); g.translate(-X(P.tuit[0]), -Y(P.tuit[1]));
        if (m.prod) inVat('groot', (c, v) => { vul(c, v, 0.75 - 0.5 * kant, goed ? kl[1] : vuil, 0.6); korrels(c, v, 18, kl[0], 5, zak, 10); });
        deel('bezink-groot');
        g.restore();
        if (kant > 0.3 && kant < 1 && bezig) { g.strokeStyle = alfa(kl[1], 0.8); g.lineWidth = 3; g.beginPath(); g.moveTo(X(P.tuit[0]) + 2, Y(P.tuit[1])); g.quadraticCurveTo(X(P.kleinmond[0]) - 6, Y(P.tuit[1]), X(P.kleinmond[0]), Y(P.kleinmond[1]) + 10); g.stroke(); }
        if (m.prod && goed) inVat('klein', (c, v) => vul(c, v, 0.55 * kant, kl[1], 0.8));
        deel('bezink-klein');
        break;
      }
      case 'destil': {
        const aan = bezig && goed;
        if (aan) { M.gloed(g, X(P.plaat[0]), Y(P.plaat[1]), 60 * k * 3, '#ff6a2a', 0.5); }
        inVat('kolf', (c, v) => {
          vul(c, v, m.prod ? 0.62 - 0.42 * eind : 0.45, m.prod ? (goed ? (eind > 0.8 ? kl[1] : mengKl) : vuil) : '#8fc7ff', m.prod ? 0.75 : 0.25);
          if (aan) for (let j = 0; j < 6; j++) { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(v.links + 15 + rnd(2, j) * (v.rechts - v.links - 30), v.bodem - 10 - ((S.t * 1.5 + rnd(6, j)) % 1) * (v.bodem - v.top) * 0.45, 7, 0, 7); c.fill(); }
        });
        if (m.prod && goed) inVat('ontvanger', (c, v) => vul(c, v, 0.6 * eind, kl[0], 0.8));
        deel('destil');
        if (aan) { M.gloed(g, X(P.lampje[0]), Y(P.lampje[1]), 30 * k * 3, '#ffb347', 0.9); druppel(P.koeleruit[0], P.koeleruit[1], P.koeleruit[1] + 90, kl[0]); }
        break;
      }
      case 'centri': {
        const draait = bezig && p < 0.8, sp = draait ? Math.pow(Math.max(0, 1 - p), 1.5) : 0;
        m.hoek = (m.hoek || 0) + sp * 0.5;
        if (!draait) deel('centri-deksel');
        if (m.prod) inVat('buis', (c, v) => {
          if (p < 0.8) vul(c, v, 0.85, goed ? mengKl : vuil, 0.85);
          else { vul(c, v, 0.85, goed ? kl[1] : vuil, 0.85); vul(c, v, 0.4, goed ? kl[0] : vuil, 1); }
        });
        deel('centri');
        if (draait) {   // deksel dicht tijdens het draaien; door het venster zie je de rotor
          const [ex, ey, erx, ery] = P.opening, x = X(ex), y = Y(ey), rx = erx * k, ry = ery * k;
          const gr = g.createLinearGradient(0, y - ry, 0, y + ry); gr.addColorStop(0, '#e4e8f0'); gr.addColorStop(1, '#9aa1b2');
          g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
          g.strokeStyle = '#1a1d2e'; g.lineWidth = 2; g.stroke();
          g.fillStyle = '#2a3150'; g.beginPath(); g.ellipse(x, y, rx * 0.42, ry * 0.42, 0, 0, 7); g.fill();
          g.save(); g.beginPath(); g.ellipse(x, y, rx * 0.42, ry * 0.42, 0, 0, 7); g.clip();
          for (let j = 0; j < 4; j++) { const a = m.hoek + j * Math.PI / 2; g.fillStyle = '#3a7bd5'; g.beginPath(); g.ellipse(x + Math.cos(a) * rx * 0.26, y + Math.sin(a) * ry * 0.26, 4, 3, 0, 0, 7); g.fill(); }
          g.restore();
          g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, rx * 0.42, ry * 0.42, 0, Math.PI, Math.PI * 1.6); g.stroke();
          M.gloed(g, X(P.lampje[0]), Y(P.lampje[1]), 30 * k * 3, '#5dff8f', 0.8);
        }
        break;
      }
      case 'magneet': {
        deel('magneet');
        const [r0x, ry0, r1x] = P.rand;
        inVat('bak', (c, v) => {
          vul(c, v, 0.55, m.prod ? (goed ? kl[1] : vuil) : '#e0b25e', 0.95);
          korrels(c, v, 30, m.prod && goed ? '#c79a4a' : '#b8893e', 2, 0.8, 7);
        });
        deel('magneet-bak');
        g.strokeStyle = '#cfefff'; g.lineWidth = Math.max(2, 9 * k); g.beginPath(); g.moveTo(X(r0x), Y(ry0)); g.lineTo(X(r1x), Y(ry0)); g.stroke();
        if (m.prod) for (let j = 0; j < 16; j++) {   // ijzervijlsel: uit de bak naar de polen
          const pool = j % 2 ? P.pool2 : P.pool1, x0 = r0x + 60 + rnd(8, j) * (r1x - r0x - 120), y0 = ry0 + 40 + rnd(9, j) * 60;
          const tt = goed ? Math.min(1, eind * 1.5 + rnd(4, j) * 0.2) : 0, x1 = pool[0] + (rnd(5, j) - 0.5) * 50, y1 = pool[1] + 8 + rnd(6, j) * 20;
          const xx = X(x0 + (x1 - x0) * tt), yy = Y(y0 + (y1 - y0) * tt);
          g.strokeStyle = goed ? kl[0] : '#4a4f5a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(xx - 3, yy); g.lineTo(xx + 2, yy - 4); g.stroke();
        }
        break;
      }
      case 'kool': {
        if (m.prod && (p < 0.6 || !goed)) inVat('kolom', (c, v) => vul(c, v, goed ? 1 - p / 0.6 : 1, goed ? mengKl : vuil, 0.85));
        if (m.prod) inVat('beker', (c, v) => vul(c, v, 0.7 * eind, goed ? kl[1] : vuil, 0.8));
        deel('kool');
        if (bezig && p < 0.9) druppel(P.tip[0], P.tip[1] + 4, P.tip[1] + 45, goed ? kl[1] : vuil);
        break;
      }
      case 'extract': {
        if (m.prod) inVat('beker', (c, v) => {
          vul(c, v, 0.82, '#f2dca0', 0.3); vul(c, v, 0.82, goed ? kl[0] : vuil, 0.85 * eind);
          if (bezig && goed) for (let j = 0; j < 4; j++) { const t = (S.t * 0.6 + j / 4) % 1; c.strokeStyle = alfa(kl[0], 0.8 * (1 - t)); c.lineWidth = 10; c.beginPath(); c.arc(P.ei[0] + (j - 1.5) * 40, P.ei[1] + 60 + t * 80, 12 + t * 20, 0, 7); c.stroke(); }
        });
        deel('extract');
        if (m.prod) deel('extract-ei');
        break;
      }
      case 'trechter': {
        if (m.prod) inVat('trechter', (c, v) => {
          const H2 = v.bodem - v.top, onder = goed ? 1 - eind : 1, grens = v.bodem - H2 * 0.62 * onder;
          c.fillStyle = alfa(goed ? kl[1] : vuil, 0.85); c.fillRect(v.links - 4, grens - H2 * 0.3, v.rechts - v.links + 8, H2 * 0.3);
          c.fillStyle = alfa(goed ? kl[0] : vuil, 0.75); c.fillRect(v.links - 4, grens, v.rechts - v.links + 8, v.bodem - grens + 4);
        });
        if (m.prod && goed) inVat('beker', (c, v) => vul(c, v, 0.7 * eind, kl[0], 0.8));
        deel('trechter');
        if (bezig && goed && p < 0.9) druppel(P.tip[0], P.tip[1] + 4, P.tip[1] + 60, kl[0]);
        break;
      }
      case 'chroma': {
        const [px0, py0, px1] = P.papier;
        inVat('pot', (c, v) => {
          const vloei = v.bodem - (v.bodem - v.top) * 0.1, py1 = v.bodem - 8, start = vloei - 22;
          c.fillStyle = alfa('#8fc7ff', 0.55); c.fillRect(v.links - 4, vloei, v.rechts - v.links + 8, v.bodem - vloei + 4);
          c.fillStyle = '#f4f1e8'; c.fillRect(px0, py0, px1 - px0, py1 - py0);
          const front = m.prod ? start - (start - py0 - 20) * eind : start;
          if (m.prod) { c.fillStyle = 'rgba(143,199,255,.4)'; c.fillRect(px0, front, px1 - px0, py1 - front); }
          c.fillStyle = 'rgba(60,60,60,.7)'; c.fillRect(px0 - 4, start + 12, px1 - px0 + 8, 3);   // startlijn, boven het oplosmiddel
          const mx = (px0 + px1) / 2;
          if (m.prod && goed) [[kl[0], 0.45], [kl[1], 0.7], ['#ffd23f', 0.95]].forEach(([kk, f]) => { c.fillStyle = kk; c.beginPath(); c.ellipse(mx, start - (start - py0 - 20) * f * eind * 0.95, 14, 10, 0, 0, 7); c.fill(); });
          else { c.fillStyle = m.prod ? '#3a3a3a' : '#1d2440'; c.beginPath(); c.arc(mx, start, 12, 0, 7); c.fill(); }
        });
        deel('chroma');
        break;
      }
      default: return false;
    }
    return true;
  }
  function vervuildTeken(m, cx, ay, s) {
    if (m.prod && !m.goed && m.toon > 0) {   // vervuild-teken (geen kleur alleen: ook een kruis en tekst)
      g.strokeStyle = '#ff6b6b'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 22, ay + s * 0.3); g.lineTo(cx + 22, ay + s * 0.3 + 44); g.moveTo(cx + 22, ay + s * 0.3); g.lineTo(cx - 22, ay + s * 0.3 + 44); g.stroke();
    }
  }
  function pasTekst(t, max, px, gewicht) {
    let p = px; g.font = gewicht + ' ' + p + 'px ' + FONT;
    while (g.measureText(t).width > max && p > 11) { p--; g.font = gewicht + ' ' + p + 'px ' + FONT; }
  }
  function machine(m, k) {
    const mach = MACHINES[m.id], cx = m.x + m.w / 2, actief = S.hover === k || (S.sleep && S.sleep.over === k);
    M.gloed(g, cx, MY + MH / 2, m.w * 0.8, mach.kleur, 0.12 + m.gloei * 0.25 + (actief ? 0.15 : 0));
    M.blok(g, m.x, MY, m.w, MH, '#1c2340', 12);
    g.fillStyle = 'rgba(7,8,22,.78)'; g.beginPath(); g.roundRect(m.x + 3, MY + 3, m.w - 6, 50, 10); g.fill();
    const rand = new Path2D(); rand.roundRect(m.x + 1, MY + 1, m.w - 2, MH - 2, 12);
    g.globalAlpha = actief ? 1 : 0.55; M.neon(g, rand, mach.kleur, actief ? 3 : 2); g.globalAlpha = 1;
    if (actief) {   // gekozen station: witte hoekhaken (herkenbaar zonder kleur)
      const L = 18, x0 = m.x - 3, y0 = MY - 3, x1 = m.x + m.w + 3, y1 = MY + MH + 3;
      g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.lineCap = 'square'; g.beginPath();
      [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(([x, y, a, b]) => { g.moveTo(x + a * L, y); g.lineTo(x, y); g.lineTo(x, y + b * L); });
      g.stroke(); g.lineCap = 'round';
    }
    // inloop vanaf de band
    g.fillStyle = '#2c3456'; g.fillRect(cx - 16, BAND_Y + 22, 32, MY - BAND_Y - 22);
    // nummer + naam
    M.bol(g, m.x + 20, MY + 20, 13, mach.kleur);
    g.fillStyle = '#07060f'; g.font = '700 16px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(k + 1), m.x + 20, MY + 21);
    g.textBaseline = 'alphabetic';
    g.fillStyle = '#ffffff'; pasTekst(mach.naam, m.w - 44, 16, '700'); g.textAlign = 'left'; g.fillText(mach.naam, m.x + 38, MY + 22);
    g.fillStyle = '#c3cbe2'; pasTekst(mach.wat, m.w - 16, 13, '400'); g.textAlign = 'center'; g.fillText(mach.wat, cx, MY + 44);
    const s = Math.min(m.w - 24, 130), p = m.prod ? 1 - m.anim / 1.8 : 0;
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    if (!beeldApparaat(m, cx, MY + 54, s, p, Math.min(m.w - 16, s * 1.3))) apparaat(m, cx, MY + 54, s, p);
    vervuildTeken(m, cx, MY + 54, s);
    g.restore();
    // producten
    if (m.prod && m.toon > 0) {
      g.globalAlpha = Math.min(1, m.toon);
      const y0 = MY + 54 + s + 14;
      if (m.goed) {
        m.prod.forEach((t, j) => {
          const [kop, wat] = t.includes(': ') ? t.split(': ') : ['', t];
          g.fillStyle = '#c3cbe2'; pasTekst(kop, m.w - 12, 13, '400'); g.fillText(kop, cx, y0 + j * 34);
          g.fillStyle = j ? '#9fe7ff' : '#ffe9a8'; pasTekst(wat, m.w - 12, 15, '700'); g.fillText(wat, cx, y0 + 16 + j * 34);
        });
      } else {
        const kop = m.prod[0] === 'ander doel' ? '✗ NIET HET DOEL' : '✗ VERVUILD';
        g.fillStyle = '#ff8a8a'; pasTekst(kop, m.w - 12, 16, '700'); g.fillText(kop, cx, y0 + 10);
        g.fillStyle = '#ecf3ff'; pasTekst(m.prod[1], m.w - 12, 14, '700'); g.fillText(m.prod[1], cx, y0 + 32);
      }
      g.globalAlpha = 1;
    }
  }
  function band() {
    // poten en band
    g.fillStyle = '#20263f'; for (let x = 40; x < BAND_EIND; x += 140) g.fillRect(x, BAND_Y + 18, 8, 26);
    M.blok(g, -10, BAND_Y, BAND_EIND + 20, 20, '#3a4366', 6);
    g.save(); g.beginPath(); g.rect(0, BAND_Y + 3, BAND_EIND, 14); g.clip();
    g.strokeStyle = 'rgba(10,12,24,.55)'; g.lineWidth = 3;
    for (let x = -40 + S.bandOff; x < BAND_EIND + 40; x += 40) { g.beginPath(); g.moveTo(x, BAND_Y + 3); g.lineTo(x - 10, BAND_Y + 17); g.stroke(); }
    g.restore();
    for (let x = 10; x < BAND_EIND; x += 70) M.bol(g, x, BAND_Y + 10, 5, '#8a90a2');
    // afvalbak aan het eind
    g.fillStyle = '#3a1a24'; g.fillRect(BAND_EIND + 8, BAND_Y + 8, 46, 40);
    g.strokeStyle = '#ff6b6b'; g.lineWidth = 2; g.strokeRect(BAND_EIND + 8, BAND_Y + 8, 46, 40);
    g.fillStyle = '#ff9a9a'; g.font = '700 12px ' + FONT; g.textAlign = 'center'; g.fillText('AFVAL', BAND_EIND + 31, BAND_Y + 33);
  }
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    M.achtergrond(g, W, H, S.t, '#0b1030', '#05030f', '#3ee8ff');
    S.machines.forEach(machine);
    band();
    const sel = S.sel;
    for (const f of S.flessen) {
      if (f.st === 'band') { fles(f, f.x, BAND_Y, f === sel); naam(f, f.x, BAND_Y, f === sel); }
      else if (f.st === 'val') { g.globalAlpha = Math.max(0, 1 - f.t); fles(f, BAND_EIND + 30, f.y, false); g.globalAlpha = 1; }
    }
    for (const f of S.flessen) {
      if (f.st === 'vlieg') {
        const t = Math.min(1, f.t / 0.45), x = f.sx + (f.tx - f.sx) * t, y = f.sy + (f.ty - f.sy) * t - Math.sin(t * Math.PI) * 60;
        g.save(); g.translate(x, y); g.scale(1 - t * 0.4, 1 - t * 0.4); fles(f, 0, 0, false); g.restore();
      } else if (f.st === 'sleep') { fles(f, S.sleep.x, S.sleep.y + 40, true); naam(f, S.sleep.x, S.sleep.y + 40, true); }
    }
    deel.teken(g);
    for (const tx of S.tekst) { g.globalAlpha = Math.min(1, tx.t * 1.5); tekst(tx.tekst, Math.max(120, Math.min(W - 120, tx.x)), tx.y, tx.kleur, tx.px); }
    g.globalAlpha = 1;
    M.vignet(g, W, H, 0.4);
    g.restore();
    // balk
    g.fillStyle = 'rgba(7,6,15,.92)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(`${S.i + 1}. ${S.L.naam.toUpperCase()}`, 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 440, 26);
    const mult = Math.min(5, 1 + Math.floor(Math.max(0, S.combo - 1) / 3));
    g.fillStyle = mult > 1 ? '#5dff8f' : '#8f9ab5'; g.fillText('x' + mult, 560, 26);
    g.fillStyle = '#ff6b9a'; g.fillText(vg.rustig ? 'RUSTIG' : '♥ ' + S.levens, 620, 26);
    g.textAlign = 'right'; g.fillStyle = '#9fe7ff';
    g.fillText(`${Math.min(S.gespawned, S.L.aantal)}/${S.L.aantal}  ${zuiverheid()}%`, W - 12, 26);
    M.naTeken(c);
  }
  const zuiverheid = () => S.goed + S.fout ? Math.round(100 * S.goed / (S.goed + S.fout)) : 100;
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px ' + FONT;
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }
  const zweef = (t, x, y, kl, px) => S.tekst.push({ tekst: t, x, y, kleur: kl, px: px || 16, t: 1.8 });

  /* ---------- einde ---------- */
  function levelKlaar() {
    S.klaar = true;
    const zv = zuiverheid(), opbrengst = Math.round(100 * Math.min(1, S.zuiver / S.L.aantal));
    S.score += zv * 5 + opbrengst * 5;
    const sterren = vg.rustig ? 1 : 1 + (zv >= 90 ? 1 : 0) + (S.gevallen === 0 ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    eind('LEVEL GEHAALD!', `Zuiverheid ${zv} %. Opbrengst ${opbrengst} %. ${S.gevallen} van de band gevallen. Langste reeks: ${S.maxCombo}. Score: ${S.score}.`, sterren, true);
  }
  function gameOver() {
    if (vg.vragen && !S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('FABRIEK DICHT', `Te veel vervuilde producten. Zuiverheid ${zuiverheid()} %. Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekstE, sterren, gehaald) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = vg.rustig ? 'Rustige instap: maximaal 1 ster.' : 'Sterren: level gehaald · zuiverheid minstens 90 % · geen fles van de band gevallen.';
    const lp = [...S.leer.values()];
    $('eindLeer').hidden = !lp.length;
    $('leerpunten').innerHTML = '';
    lp.slice(0, 8).forEach(x => {
      const li = document.createElement('li'), b = document.createElement('b');
      b.textContent = x.mengsel + ' → ' + x.machine + ': '; li.appendChild(b); li.appendChild(document.createTextNode(x.uitleg));
      $('leerpunten').appendChild(li);
    });
    $('volgende').hidden = !(gehaald && S.i + 1 < LEVELS.length);
    S.eindScore = S.score; $('eindRecord').hidden = !(S.score > 0 && SH.isRecord(SPEL, S.score));
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); $('melding').textContent = titel + '. ' + tekstE + (lp.length ? ' Er zijn ' + lp.length + ' leerpunten.' : '');
  }
  function stelVraag() {
    S.herkansing = true;
    const v = VRAGEN[(Math.random() * VRAGEN.length) | 0], volgorde = v.o.map((_, i) => i).sort(() => Math.random() - 0.5);
    $('vraagTekst').textContent = v.q; $('vraagUitleg').textContent = '';
    const box = $('antwoorden'); box.innerHTML = '';
    volgorde.forEach(i => {
      const b = document.createElement('button'); b.textContent = v.o[i];
      b.onclick = () => {
        box.querySelectorAll('button').forEach(x => x.disabled = true);
        const u = $('vraagUitleg'); u.textContent = '';
        const sp = document.createElement('span');
        if (i === v.a) { sp.className = 'goed'; sp.textContent = '✓ Goed! '; u.append(sp, v.u || ''); setTimeout(() => { S.levens = 3; toon('spel'); }, 1600); }
        else {
          sp.className = 'fout'; sp.textContent = '✗ Helaas. '; const b2 = document.createElement('b'); b2.textContent = v.o[v.a];
          u.append(sp, 'Het goede antwoord is: ', b2, '. ' + (v.u || '')); $('vraagSla').textContent = 'Verder';
        }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('FABRIEK DICHT', `Score: ${S.score}.`, 0, false); };
    toon('vraag');
  }

  /* ---------- schermen en invoer ---------- */
  const schermen = ['menu', 'pauze', 'vraag', 'eind'];
  function toon(naam) {
    fase = naam;
    document.body.classList.toggle('speelt', naam === 'spel' || naam === 'pauze');
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    $('bediening').style.visibility = naam === 'spel' || naam === 'pauze' ? 'visible' : 'hidden';
    if (naam === 'spel') c.focus();
    else { const f = naam === 'menu' ? $('start') : naam === 'eind' ? (!$('eindRecord').hidden ? $('letters') : !$('volgende').hidden ? $('volgende') : $('opnieuw')) : $(naam).querySelector('.groot:not([hidden]), button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }
  function info(kop, tekstI, tip) {
    const el = $('info'); el.textContent = '';
    const b = document.createElement('b'); b.textContent = kop.toUpperCase(); el.append(b, tekstI);
    if (tip) { const t = document.createElement('span'); t.className = 'tip'; t.textContent = '▶ ' + tip; el.appendChild(t); }
    $('melding').textContent = kop + '. ' + tekstI + (tip ? ' ' + tip : ''); pas();
  }
  function vulMenu() {
    $('rustig').setAttribute('aria-pressed', String(vg.rustig)); $('vragen').setAttribute('aria-pressed', String(!!vg.vragen));
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst(SPEL);
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.klank('start'); SH.groot(); vg.level = Math.max(0, Math.min(i, vg.open - 1, LEVELS.length - 1)); bewaarVg(); nieuwLevel(vg.level); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    if (fase === 'spel' && S) {
      if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); wissel(-1); }
      if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); wissel(1); }
      if (/^[1-9]$/.test(e.key) && +e.key <= S.machines.length) { e.preventDefault(); stuur(+e.key - 1); }
      if (e.key === 'Escape') pauze();
    }
    if (e.key === 'p' || e.key === 'P') pauze();
    if ((e.key === 'r' || e.key === 'R') && fase === 'eind' && S && e.target !== $('letters')) start(S.i);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  function punt(e) { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
  const machineBij = (x, y) => y >= MY - 20 ? S.machines.findIndex(m => x >= m.x && x <= m.x + m.w) : -1;
  const flesBij = (x, y) => opBand().find(f => Math.abs(f.x - x) < 34 && y > BAND_Y - 135 && y < BAND_Y + 10);
  c.addEventListener('pointerdown', e => {
    if (!S || fase !== 'spel') return;
    const p = punt(e), f = flesBij(p.x, p.y);
    if (f) {
      S.sel = f; meldSel(); f.st = 'sleep';
      S.sleep = { f, x0: p.x, y0: p.y, x: f.x, y: BAND_Y - 40, dx: f.x - p.x, dy: BAND_Y - 40 - p.y, bewogen: false, over: -1 };
      try { c.setPointerCapture(e.pointerId); } catch (er) {}
      return;
    }
    const mi = machineBij(p.x, p.y); if (mi >= 0) stuur(mi);
  });
  c.addEventListener('pointermove', e => {
    if (!S || fase !== 'spel') return;
    const p = punt(e);
    if (S.sleep) {
      S.sleep.x = p.x + S.sleep.dx; S.sleep.y = p.y + S.sleep.dy;
      if (Math.hypot(p.x - S.sleep.x0, p.y - S.sleep.y0) > 10) S.sleep.bewogen = true;
      S.sleep.over = machineBij(p.x, p.y);
    } else S.hover = machineBij(p.x, p.y);
  });
  function laatLos() {
    if (!S || !S.sleep) return;
    const sl = S.sleep; S.sleep = null;
    if (sl.f.st !== 'sleep') return;
    sl.f.st = 'band'; S.sel = sl.f;
    if (sl.bewogen && sl.over >= 0 && fase === 'spel') stuur(sl.over, sl.x, sl.y + 40);
  }
  c.addEventListener('pointerup', laatLos); c.addEventListener('pointercancel', laatLos);
  c.addEventListener('pointerleave', () => { if (S) S.hover = -1; });
  $('knopLinks').addEventListener('click', () => wissel(-1));
  $('knopRechts').addEventListener('click', () => wissel(1));
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('vragen').onclick = () => { vg.vragen = !vg.vragen; bewaarVg(); vulMenu(); };
  SH.geluidKnop($('geluid'));
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe(SPEL, $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt * tempo);
    if (S) teken(dt); else { g.fillStyle = '#05030f'; g.fillRect(0, 0, W, H); M.naTeken(c); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
  if (test) window.__SF = {
    S: () => S, fase: () => fase, zetTempo: t => { tempo = t; },
    juist: () => { const f = S && geldigeSel(); if (!f) return -1; const r = MENGSELS[f.id].routes; return S.machines.findIndex(m => r[m.id] && (!f.doel || f.doel.m.includes(m.id))); },
    fout: () => { const f = S && geldigeSel(); if (!f) return -1; const r = MENGSELS[f.id].routes; return S.machines.findIndex(m => !r[m.id]); },
    doelMis: () => { const f = S && geldigeSel(); if (!f || !f.doel) return -1; const r = MENGSELS[f.id].routes; return S.machines.findIndex(m => r[m.id] && !f.doel.m.includes(m.id)); }
  };
})();
