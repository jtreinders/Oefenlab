/* Brug onder vuur — verborgen arcadespel in de Speelhal van Oefenlab.
   Bouw een brug en houd hem overeind terwijl het verkeer steeds zwaarder wordt.
   Natuurkunde: trek en druk, driehoeken zijn stevig, kabels nemen alleen trek op, materiaalkeuze.
   Alleen localStorage (prefix brugondervuur_ en via speelhal.js). */
(function () {
  'use strict';
  const D = window.BR, F = window.BrugFysica, SH = window.Speelhal, VRAGEN = window.BR_VRAGEN || [];
  const W = 960, H = 540, RASTER = 40, WATER = 470;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const RUSTIG_BEELD = SH.minderBeweging();
  const OPSLAG = 'brugondervuur_voortgang';
  const vg = Object.assign({ stand: 'normaal', level: 0, open: 1, sterren: {} }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);

  let S = null, fase = 'menu';
  let mat = 'weg', sloop = false, krachten = false;
  let sleep = null;              // { van: knoop, x, y } tijdens het slepen
  let cursor = { x: 480, y: 320, van: null };   // toetsenbordbediening

  /* ---------- level opzetten ---------- */
  function nieuwLevel(i) {
    const L = D.levels[i], W0 = F.nieuw();
    S = { i, L, w: W0, fase: 'bouw', t: 0, bouwklok: vg.stand === 'rustig' ? Infinity : L.bouwtijd, geld: L.budget,
      levens: 3, verloren: 0, over: 0, golf: L.golf.slice(), spawnKlok: 1, auto: [], deeltjes: [], tekst: [],
      geschiedenis: [], herkansing: false, ingestort: false, schudden: 0 };
    S.ankers = L.ankers.map(([x, y]) => F.knoop(W0, x, y, true));
    $('info').innerHTML = '<b>' + L.naam.toUpperCase() + '</b>' + L.uitleg + '<span class="tip">▶ ' + L.tip + '</span>';
    meld(L.naam + '. ' + L.uitleg + ' ' + L.tip);
    pas();
  }
  const meld = t => { $('melding').textContent = t; };
  const zweef = (tekst, x, y, kleur) => S.tekst.push({ tekst, x, y, kleur: kleur || '#fff', t: 1.8 });
  const snap = v => Math.round(v / RASTER) * RASTER;
  const knoopBij = (x, y, r) => { let best = null, bd = r || 16; for (const n of S.w.knopen) { const d = Math.hypot(n.x - x, n.y - y); if (d < bd) { bd = d; best = n; } } return best; };
  const prijs = (m, L) => Math.ceil(F.MAT[m].prijs * L / 10) * 10;
  function inGrond(x, y) {   // binnen de rots van een oever?
    const L = S.L; return y > L.dek + 2 && (x < L.links - 1 || x > L.rechts + 1);
  }

  /* ---------- bouwen ---------- */
  function leg(van, x, y) {
    if (!S || (S.fase !== 'bouw' && S.fase !== 'verkeer')) return;
    let naar = knoopBij(x, y);
    if (!naar) { x = snap(x); y = snap(y); naar = knoopBij(x, y, 4); }
    const nx = naar ? naar.x : x, ny = naar ? naar.y : y, L = Math.hypot(nx - van.x, ny - van.y);
    if (naar === van || L < 20) return;
    if (L > F.MAT[mat].max + 0.5) { zweef('Te lang voor ' + F.MAT[mat].naam.toLowerCase(), nx, ny - 14, '#ff8a8a'); return; }
    if (!naar && (inGrond(nx, ny) || ny > WATER - 10 || ny < 20)) { zweef('Daar kun je niet bouwen', nx, ny - 14, '#ff8a8a'); return; }
    if (naar && S.w.staven.some(s => !s.kapot && ((s.a === van && s.b === naar) || (s.b === van && s.a === naar)))) return;
    const kost = prijs(mat, L);
    if (kost > S.geld) { zweef('Te weinig geld', nx, ny - 14, '#ff8a8a'); return; }
    const nieuweKnoop = !naar;
    if (!naar) naar = F.knoop(S.w, nx, ny, false);
    const st = F.staaf(S.w, van, naar, mat);
    S.geld -= kost;
    S.geschiedenis.push({ st, kost, nieuweKnoop: nieuweKnoop ? naar : null });
    meld(F.MAT[mat].naam + ' gelegd, € ' + kost + '. Nog € ' + S.geld + '.');
  }
  function sloopBij(x, y) {
    let best = null, bd = 10;
    for (const s of S.w.staven) {
      if (s.kapot) continue;
      const d = afstandTotLijn(x, y, s.a.x, s.a.y, s.b.x, s.b.y); if (d < bd) { bd = d; best = s; }
    }
    if (!best) return;
    const terug = S.fase === 'bouw' ? prijs(best.mat, best.L0) : Math.floor(prijs(best.mat, best.L0) / 2);
    F.weg(S.w, best); S.geld += terug; opruimen();
    meld('Staaf gesloopt, € ' + terug + ' terug.');
  }
  function ongedaan() {
    if (!S || S.fase !== 'bouw') return;
    const h = S.geschiedenis.pop(); if (!h) return;
    // alleen geld terug als de staaf er nog ligt; was hij al gesloopt, dan kreeg je het geld al terug
    if (S.w.staven.includes(h.st) && !h.st.kapot) { F.weg(S.w, h.st); S.geld += h.kost; }
    opruimen();
  }
  function opruimen() {   // losse knopen zonder staaf weg (alleen tijdens bouwen)
    if (S.fase !== 'bouw') return;
    S.w.knopen = S.w.knopen.filter(n => n.vast || S.w.staven.some(s => s.a === n || s.b === n));
  }
  function afstandTotLijn(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }

  /* ---------- verkeer ---------- */
  function startVerkeer() {
    if (!S || S.fase !== 'bouw') return;
    S.fase = 'verkeer'; S.spawnKlok = 1.5;
    zweef('Daar komt het verkeer!', 480, 120, '#ffe14d');
    meld('Het verkeer start. Je kunt nog bijbouwen met het geld dat je verdient.');
  }
  /* Hoogte van de weg op plek x, en welke staaf (met welk deel) het voertuig draagt. */
  function wegOp(x) {
    const L = S.L;
    if (x <= L.links || x >= L.rechts) return { y: L.dek, staaf: null };
    let best = null;
    for (const s of S.w.staven) {
      if (s.kapot || s.mat !== 'weg') continue;
      const x1 = Math.min(s.a.x, s.b.x), x2 = Math.max(s.a.x, s.b.x);
      if (x < x1 - 1 || x > x2 + 1 || x2 - x1 < 5) continue;
      const t = (x - s.a.x) / (s.b.x - s.a.x), y = s.a.y + (s.b.y - s.a.y) * t;
      if (!best || y < best.y) best = { y, staaf: s, t };
    }
    return best;
  }
  function updateVerkeer(dt) {
    S.spawnKlok -= dt;
    if (S.spawnKlok <= 0 && S.golf.length) {
      const soort = S.golf.shift(), V = D.voertuigen[soort];
      S.auto.push({ soort, V, x: -V.lengte, y: S.L.dek, vy: 0, valt: false });
      S.spawnKlok = S.L.wacht;
      if (soort === 'tank') zweef('Een TANK! Houd vast!', 480, 120, '#b38cff');
    }
    for (const a of S.auto) {
      if (a.klaar) continue;
      if (a.valt) {
        a.vy += F.G * dt; a.y += a.vy * dt; a.x += a.V.v * 0.3 * dt; a.hoek = (a.hoek || 0) + dt * 2;
        if (a.y > WATER + 10) { a.klaar = true; plons(a); }
        continue;
      }
      a.x += a.V.v * dt;
      const w = wegOp(a.x);
      if (!w) { a.valt = true; a.vy = 0; continue; }
      if (w.y > a.y + 30) { a.valt = true; a.vy = 0; continue; }   // gat in de weg
      a.y = w.y;
      if (w.staaf) { w.staaf.a.last += a.V.last * (1 - w.t); w.staaf.b.last += a.V.last * w.t; }
      if (w.y > WATER - 8) { a.valt = true; }
      if (a.x > W + a.V.lengte) {
        a.klaar = true; S.over++; S.geld += a.V.geld;
        zweef('+€ ' + a.V.geld, W - 80, S.L.dek - 30, '#5dff8f');
      }
    }
    S.auto = S.auto.filter(a => !a.klaar);
    if (!S.golf.length && !S.auto.length && S.fase === 'verkeer') klaar(true);
  }
  function plons(a) {
    S.levens--; S.verloren++;
    zweef('Plons! ' + a.V.naam + ' in het water', a.x, WATER - 30, '#ff8a8a');
    for (let i = 0; i < 18; i++) S.deeltjes.push({ x: a.x, y: WATER, vx: (Math.random() - 0.5) * 160, vy: -Math.random() * 220, t: 1 });
    if (S.levens <= 0) gameOver();
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    if (S.fase === 'bouw') {
      S.bouwklok -= dt;
      if (S.bouwklok <= 0) startVerkeer();
    } else if (S.fase === 'verkeer') {
      const sub = 10, h = dt / sub;
      for (let k = 0; k < sub; k++) {
        for (const n of S.w.knopen) n.last = 0;
        updateVerkeer(h);
        if (S.fase !== 'verkeer') break;
        const gebroken = F.stap(S.w, h);
        for (const s of gebroken) {
          const mx = (s.a.x + s.b.x) / 2, my = (s.a.y + s.b.y) / 2;
          zweef(s.F > 0 ? 'Gebroken op trek!' : 'Geknikt op druk!', mx, my - 10, s.F > 0 ? '#60a5fa' : '#ff6b6b');
          for (let i = 0; i < 8; i++) S.deeltjes.push({ x: mx, y: my, vx: (Math.random() - 0.5) * 120, vy: -Math.random() * 120, t: 0.8 });
          if (!RUSTIG_BEELD) S.schudden = 0.25;
        }
      }
      // knopen die in het water vallen, laten we liggen
      for (const n of S.w.knopen) if (n.y > WATER + 60) { n.vast = true; n.y = WATER + 60; }
    }
    for (const d of S.deeltjes) { d.vy += 300 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.t -= dt; }
    S.deeltjes = S.deeltjes.filter(d => d.t > 0);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 20 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    S.schudden = Math.max(0, S.schudden - dt);
  }

  /* ---------- tekenen ---------- */
  function teken() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (S.schudden > 0) g.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    const L = S.L;
    // lucht
    const lucht = g.createLinearGradient(0, 0, 0, H);
    lucht.addColorStop(0, '#120a2e'); lucht.addColorStop(0.6, '#3b1d5e'); lucht.addColorStop(1, '#ff7a59');
    g.fillStyle = lucht; g.fillRect(-10, -10, W + 20, H + 20);
    // neonraster op de achtergrond
    g.strokeStyle = 'rgba(255,79,216,.10)'; g.lineWidth = 1;
    for (let x = 0; x <= W; x += RASTER) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, WATER); g.stroke(); }
    for (let y = 0; y <= WATER; y += RASTER) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // water
    g.fillStyle = '#0b4d7a'; g.fillRect(0, WATER, W, H - WATER);
    g.strokeStyle = 'rgba(160,220,255,.5)'; g.lineWidth = 2;
    for (let x = 0; x < W; x += 24) { const y = WATER + 6 + Math.sin(S.t * 2 + x * 0.05) * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 12, y); g.stroke(); }
    // oevers en rots
    g.fillStyle = '#2b2440'; g.strokeStyle = '#ff9b3d'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, L.dek); g.lineTo(L.links, L.dek); g.lineTo(L.links - 30, H); g.lineTo(0, H); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(W, L.dek); g.lineTo(L.rechts, L.dek); g.lineTo(L.rechts + 30, H); g.lineTo(W, H); g.closePath(); g.fill(); g.stroke();
    if (L.ankers.some(a => a[1] < L.dek)) {    // masten op de rotsen
      for (const [x, y] of L.ankers) if (y < L.dek) { g.fillStyle = '#3a3160'; g.fillRect(x - (x < 480 ? 26 : 0), y, 26, L.dek - y); }
    }
    for (const [x, y] of L.ankers) if (y > L.dek + 100) { g.fillStyle = '#2b2440'; g.beginPath(); g.moveTo(x - 50, H); g.lineTo(x - 18, y); g.lineTo(x + 18, y); g.lineTo(x + 50, H); g.fill(); g.stroke(); }
    // weg op de oevers
    g.fillStyle = '#4b4f5c'; g.fillRect(0, L.dek - 4, L.links, 8); g.fillRect(L.rechts, L.dek - 4, W - L.rechts, 8);
    // bouwraster
    if (S.fase === 'bouw' || sleep || krachten) {
      g.fillStyle = 'rgba(255,255,255,.25)';
      for (let x = 0; x <= W; x += RASTER) for (let y = RASTER; y < WATER; y += RASTER) if (!inGrond(x, y)) g.fillRect(x - 1, y - 1, 2, 2);
    }
    // staven
    for (const s of S.w.staven) {
      if (s.kapot) continue;
      const M = F.MAT[s.mat];
      g.lineCap = 'round'; g.lineWidth = M.dik; g.strokeStyle = kleurStaaf(s);
      g.beginPath(); g.moveTo(s.a.x, s.a.y); g.lineTo(s.b.x, s.b.y); g.stroke();
      if (s.mat === 'weg') { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(s.a.x, s.a.y); g.lineTo(s.b.x, s.b.y); g.stroke(); g.setLineDash([]); }
      if (krachten && s.belast > 0.05) {
        g.font = '700 12px "Share Tech Mono", monospace'; g.textAlign = 'center'; g.fillStyle = '#fff';
        g.fillText((s.F > 0 ? 'T ' : 'D ') + Math.round(s.belast * 100) + '%', (s.a.x + s.b.x) / 2, (s.a.y + s.b.y) / 2 - 6);
      }
    }
    // knopen
    for (const n of S.w.knopen) {
      g.fillStyle = n.vast ? '#ff4fd8' : '#ecf3ff';
      if (n.vast && S.ankers.includes(n)) { g.fillRect(n.x - 7, n.y - 7, 14, 14); g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(n.x - 7, n.y - 7, 14, 14); }
      else { g.beginPath(); g.arc(n.x, n.y, 5, 0, 7); g.fill(); }
    }
    // sleeplijn
    if (sleep) tekenVoorbeeld(sleep.van, sleep.x, sleep.y);
    if (cursor.van) tekenVoorbeeld(cursor.van, cursor.x, cursor.y);
    if (S.toetsen) { g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.strokeRect(cursor.x - 9, cursor.y - 9, 18, 18); }
    // voertuigen
    for (const a of S.auto) tekenVoertuig(a);
    for (const d of S.deeltjes) { g.globalAlpha = Math.max(0, d.t); g.fillStyle = '#bfe8ff'; g.fillRect(d.x, d.y, 4, 4); }
    g.globalAlpha = 1;
    g.font = '700 16px "Share Tech Mono", monospace'; g.textAlign = 'center';
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.85)'; g.strokeText(t.tekst, t.x, t.y); g.fillStyle = t.kleur; g.fillText(t.tekst, t.x, t.y); }
    g.globalAlpha = 1;
    g.setTransform(1, 0, 0, 1, 0, 0);
    tekenBalk();
  }
  /* Kleur: materiaalkleur zonder last, naar blauw (trek) of rood (druk) als de belasting stijgt. */
  function kleurStaaf(s) {
    const b = Math.min(1, s.belast || 0);
    if (S.fase === 'bouw' || b < 0.05) return F.MAT[s.mat].kleur;
    const [r0, g0, b0] = hex(F.MAT[s.mat].kleur), [r1, g1, b1] = s.F > 0 ? [56, 140, 255] : [255, 70, 70];
    const f = Math.min(1, 0.25 + b);
    return `rgb(${Math.round(r0 + (r1 - r0) * f)},${Math.round(g0 + (g1 - g0) * f)},${Math.round(b0 + (b1 - b0) * f)})`;
  }
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  function tekenVoorbeeld(van, x, y) {
    let naar = knoopBij(x, y); const nx = naar ? naar.x : snap(x), ny = naar ? naar.y : snap(y);
    const L = Math.hypot(nx - van.x, ny - van.y), ok = L <= F.MAT[mat].max + 0.5;
    g.strokeStyle = ok ? 'rgba(255,255,255,.8)' : 'rgba(255,90,90,.9)'; g.lineWidth = F.MAT[mat].dik; g.setLineDash([8, 6]);
    g.beginPath(); g.moveTo(van.x, van.y); g.lineTo(nx, ny); g.stroke(); g.setLineDash([]);
    g.font = '700 14px "Share Tech Mono", monospace'; g.textAlign = 'center'; g.fillStyle = ok ? '#ffe14d' : '#ff8a8a';
    g.fillText(ok ? '€ ' + prijs(mat, L) : 'te lang', nx, ny - 14);
  }
  function tekenVoertuig(a) {
    const V = a.V, l = V.lengte;
    g.save(); g.translate(a.x, a.y); if (a.hoek) g.rotate(a.hoek);
    g.fillStyle = V.kleur; g.strokeStyle = '#07060f'; g.lineWidth = 2;
    if (a.soort === 'fiets') {
      g.beginPath(); g.arc(-8, -6, 6, 0, 7); g.arc(8, -6, 6, 0, 7); g.stroke();
      g.beginPath(); g.moveTo(-8, -6); g.lineTo(0, -16); g.lineTo(8, -6); g.strokeStyle = V.kleur; g.stroke();
    } else if (a.soort === 'tank') {
      g.fillRect(-l / 2, -20, l, 16); g.strokeRect(-l / 2, -20, l, 16);
      g.fillRect(-14, -32, 28, 12); g.fillRect(10, -28, 34, 5);
      g.fillStyle = '#3a3160'; g.fillRect(-l / 2, -6, l, 6);
    } else {
      const h = a.soort === 'auto' ? 14 : 24;
      g.fillRect(-l / 2, -h - 6, l, h); g.strokeRect(-l / 2, -h - 6, l, h);
      g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(l / 2 - 12, -h - 2, 8, 6);
      g.fillStyle = '#07060f'; g.beginPath(); g.arc(-l / 2 + 9, -5, 5, 0, 7); g.arc(l / 2 - 9, -5, 5, 0, 7); g.fill();
    }
    g.restore();
  }
  function tekenBalk() {
    g.fillStyle = 'rgba(7,6,15,.85)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(S.L.naam.toUpperCase(), 12, 26);
    g.fillStyle = '#5dff8f'; g.fillText('€ ' + S.geld, 250, 26);
    g.fillStyle = '#ff6b9a'; g.fillText('♥'.repeat(Math.max(0, S.levens)) + '♡'.repeat(Math.max(0, 3 - S.levens)), 400, 26);
    g.fillStyle = '#ecf3ff'; g.fillText('OVER ' + S.over + '/' + S.L.golf.length, 520, 26);
    g.textAlign = 'right';
    if (S.fase === 'bouw') {
      g.fillStyle = '#3ee8ff';
      g.fillText(isFinite(S.bouwklok) ? 'BOUWEN ' + Math.ceil(S.bouwklok) + ' s' : 'BOUWEN', W - 12, 26);
    } else { g.fillStyle = '#ff9b3d'; g.fillText('VERKEER', W - 12, 26); }
  }

  /* ---------- einde ---------- */
  function klaar() {
    if (S.fase === 'einde') return;
    S.fase = 'einde';
    const gehaald = S.levens > 0;
    const sterren = gehaald ? 1 + (S.verloren === 0 ? 1 : 0) + (S.geld >= S.L.budget * 0.3 ? 1 : 0) : 0;
    if (gehaald) {
      vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren);
      vg.open = Math.max(vg.open, Math.min(D.levels.length, S.i + 2)); bewaarVg();
    }
    const score = gehaald ? S.over * 100 + S.geld + sterren * 500 : 0;
    $('eindTitel').textContent = gehaald ? 'DE BRUG HOUDT!' : 'INGESTORT';
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindTekst').textContent = gehaald
      ? `${S.over} voertuigen kwamen over, ${S.verloren} in het water. Je houdt € ${S.geld} over. Score: ${score}.`
      : `Drie voertuigen in het water. Kijk welke staven rood (druk) of blauw (trek) kleurden, en versterk ze.`;
    $('eindOpname').textContent = 'Sterren: level gehaald · niemand in het water · minstens 30 % van het budget over.';
    $('volgende').hidden = !(gehaald && S.i + 1 < D.levels.length);
    S.eindScore = score;
    $('eindRecord').hidden = !(gehaald && SH.isRecord('brug-onder-vuur', score));
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); meld($('eindTitel').textContent + '. ' + $('eindTekst').textContent);
  }
  function gameOver() {
    if (!S.herkansing && VRAGEN.length) return stelVraag();
    klaar();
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
        if (i === v.a) {
          $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || '');
          setTimeout(() => { S.levens = 1; S.geld += 500; toon('spel'); }, 1600);
        } else {
          $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || '');
          $('vraagSla').textContent = 'Verder';
        }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { toon('spel'); klaar(); };
    toon('vraag');
  }

  /* ---------- schermen ---------- */
  const schermen = ['menu', 'pauze', 'vraag', 'eind'];
  function toon(naam) {
    fase = naam;
    document.body.classList.toggle('speelt', naam === 'spel' || naam === 'pauze');
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    $('bediening').style.visibility = naam === 'spel' || naam === 'pauze' ? 'visible' : 'hidden';
    if (naam === 'spel') c.focus();
    else { const f = $(naam).querySelector('.groot:not([hidden]), button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }
  function vulMenu() {
    const box = $('levelknoppen');
    box.innerHTML = D.levels.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' 🔒' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    document.querySelectorAll('[data-stand]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stand === vg.stand)));
    const r = SH.ranglijst('brug-onder-vuur');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
  }
  function start(i) { SH.groot(); vg.level = i; bewaarVg(); nieuwLevel(i); toonMat(); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  function toonMat() {
    document.querySelectorAll('.mat').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mat === mat)));
    $('knopSloop').setAttribute('aria-pressed', String(sloop)); $('knopKracht').setAttribute('aria-pressed', String(krachten));
    $('knopStart').disabled = !S || S.fase !== 'bouw'; $('knopTerug').disabled = !S || S.fase !== 'bouw';
  }

  /* ---------- invoer ---------- */
  function naarSpel(e) { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  c.addEventListener('pointerdown', e => {
    if (fase !== 'spel' || !S) return;
    const p = naarSpel(e); S.toetsen = false;
    if (sloop) return sloopBij(p.x, p.y);
    const van = knoopBij(p.x, p.y, 22);
    if (van) { sleep = { van, x: p.x, y: p.y }; c.setPointerCapture(e.pointerId); }
  });
  c.addEventListener('pointermove', e => { if (sleep) { const p = naarSpel(e); sleep.x = p.x; sleep.y = p.y; } });
  c.addEventListener('pointerup', () => { if (sleep) { leg(sleep.van, sleep.x, sleep.y); sleep = null; } });
  c.addEventListener('pointercancel', () => { sleep = null; });

  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    const k = e.key;
    if (fase === 'spel' && S) {
      const stap = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
      if (stap) { e.preventDefault(); S.toetsen = true; cursor.x = Math.max(0, Math.min(W, snap(cursor.x) + stap[0] * RASTER)); cursor.y = Math.max(RASTER, Math.min(WATER, snap(cursor.y) + stap[1] * RASTER)); }
      if (k === 'Enter' && e.target === c) {
        S.toetsen = true;
        if (!cursor.van) { cursor.van = knoopBij(cursor.x, cursor.y, 22); if (!cursor.van) meld('Hier is geen knoop. Ga naar een anker of knoop.'); }
        else { leg(cursor.van, cursor.x, cursor.y); cursor.van = null; }
      }
      if (k === 'Escape') cursor.van = null;
      if (k === 'Delete' || k === 'Backspace') sloopBij(cursor.x, cursor.y);
      if ('1234'.includes(k) && k.length === 1) { mat = ['weg', 'hout', 'staal', 'kabel'][+k - 1]; sloop = false; toonMat(); }
      if (k === ' ') { e.preventDefault(); startVerkeer(); toonMat(); }
    }
    if (k === 'p' || k === 'P') pauze();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });

  document.querySelectorAll('.mat').forEach(b => b.onclick = () => { mat = b.dataset.mat; sloop = false; toonMat(); });
  $('knopSloop').onclick = () => { sloop = !sloop; toonMat(); };
  $('knopKracht').onclick = () => { krachten = !krachten; toonMat(); };
  $('knopTerug').onclick = () => { ongedaan(); };
  $('knopStart').onclick = () => { startVerkeer(); toonMat(); };
  $('knopPauze').onclick = pauze;
  $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('brug-onder-vuur', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; meld('Record bewaard.'); };
  document.querySelectorAll('[data-stand]').forEach(b => b.onclick = () => { vg.stand = b.dataset.stand; bewaarVg(); vulMenu(); });

  /* ---------- lus ---------- */
  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.033, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !SH.draaiActief()) { update(dt); if (S.fase === 'verkeer') toonMatEens(); }
    if (S) teken(); else { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#120a2e'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  let matGezien = null;
  function toonMatEens() { if (matGezien !== S.fase) { matGezien = S.fase; toonMat(); } }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
