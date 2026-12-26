/* Brug onder vuur — verborgen arcadespel in de Speelhal van Oefenlab.
   Bouw een brug en houd hem overeind terwijl het verkeer steeds zwaarder wordt.
   Natuurkunde: trek en druk, driehoeken zijn stevig, kabels nemen alleen trek op, materiaalkeuze.
   Alleen localStorage (prefix brugondervuur_ en via speelhal.js). */
(function () {
  'use strict';
  const D = window.BR, F = window.BrugFysica, SH = window.Speelhal, M = window.Mooi, VRAGEN = window.BR_VRAGEN || [];
  const TEST = location.hash === '#test';
  const W = 960, H = 540, RASTER = 40, WATER = 470;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const RUSTIG_BEELD = SH.minderBeweging();
  const OPSLAG = 'brugondervuur_voortgang';
  const oud = SH.lees(OPSLAG, null);
  // nieuwe spelers beginnen met de proefklus (level -1); bestaande voortgang blijft zoals hij was
  const vg = Object.assign({ stand: 'normaal', level: oud ? 0 : -1, open: 1, sterren: {}, vragen: false }, oud || {});
  const lvl = i => (i < 0 ? D.proef : D.levels[i]);
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);

  let S = null, fase = 'menu';

  /* ---------- beelden voor de Modern-stand (Retro tekent alles zelf) ---------- */
  const BEELD = new Map();
  function beeld(naam) {
    // De Modern-tekenfuncties vragen alleen de beelden op die ze echt gebruiken.
    // Een ontbrekend beeld houdt geen andere laag of een ander level tegen.
    if (!BEELD.has(naam)) {
      const im = new Image();
      const bestand = /^(bg|tex)-/.test(naam) ? naam + '.jpg' : naam + '.webp';
      BEELD.set(naam, im);
      im.src = 'beelden/' + bestand;
    }
    const im = BEELD.get(naam);
    return im.complete && im.naturalWidth > 0 ? im : null;
  }
  /* Per level: achtergrond, middenlaag, oever en de hoogte (in beeldpunten van het origineel) waar de waterband begint. */
  const DECOR = [
    { bg: 'bg-beek', mid: 'mid-beek', tex: 'tex-gras-aarde', gras: true, band: 622 },
    { bg: 'bg-rivier', mid: 'mid-rivier', tex: 'tex-kademuur', gras: false, band: 640 },
    { bg: 'bg-kloof', mid: 'mid-kloof', tex: 'tex-rots', gras: false, band: 613 }
  ];
  const patroon = {};
  function pat(naam, schaal) {
    const k = naam + schaal; if (patroon[k]) return patroon[k];
    const im = beeld(naam), p = im && g.createPattern(im, 'repeat');
    if (!p) return null;
    p.setTransform(new DOMMatrix().scale(schaal)); return (patroon[k] = p);
  }
  const AUTO_BEELD = { fiets: 'voertuig-fiets', auto: 'voertuig-auto', bus: 'voertuig-bus', vracht: 'voertuig-vrachtwagen', tank: 'voertuig-zwaar' };
  const BALK = { weg: ['balk-wegdek', 20], hout: ['balk-hout', 11], staal: ['balk-staal', 13], kabel: ['balk-kabel', 5] };
  let hulp = null;   // { beeld, tekst, t }
  const zegHulp = (beeld, tekst, t) => { hulp = { beeld, tekst, t: t || 4 }; };
  let banier = 0;
  const deel = new M.Deeltjes(), schud = new M.Schud(), ringen = [];
  /* Rustige stand: meer geld, geen bouwtijd, meer tijd tussen voertuigen en het verkeer wordt langzaam zwaarder. */
  const RUSTIG = { budget: 1.5, wacht: 1.5 };
  const rustig = () => vg.stand === 'rustig';
  let mat = 'weg', sloop = false, krachten = false;
  let sleep = null, tikKnoop = null;
  let cursor = { x: 480, y: 320, van: null };   // toetsenbordbediening
  function wisAanwijzer() { sleep = null; tikKnoop = null; cursor.van = null; }

  /* ---------- level opzetten ---------- */
  function nieuwLevel(i) {
    const L = lvl(i), W0 = F.nieuw(), r = rustig();
    // rustig: lichtste voertuigen eerst (stabiel gesorteerd), zodat het verkeer stap voor stap zwaarder wordt
    const golf = r ? L.golf.map((v, k) => [v, k]).sort((a, b) => D.voertuigen[a[0]].last - D.voertuigen[b[0]].last || a[1] - b[1]).map(x => x[0]) : L.golf.slice();
    const budget = r ? Math.round(L.budget * RUSTIG.budget / 10) * 10 : L.budget;
    S = { i, L, w: W0, fase: 'bouw', t: 0, bouwklok: r ? Infinity : L.bouwtijd, geld: budget, budget, rustig: r,
      wacht: L.wacht * (r ? RUSTIG.wacht : 1),
      levens: 3, verloren: 0, over: 0, golf, golfStart: golf.slice(), spawnKlok: 1, auto: [], tekst: [],
      geschiedenis: [], herkansing: false, ingestort: false, klokLoopt: false, snap: null, eersteBreuk: null, markeer: null, pogingen: 1 };
    deel.l.length = 0; ringen.length = 0; banier = 2.6;
    zegHulp('hulp-wijst', L.uitleg.split('. ')[0] + '.', 6);
    S.ankers = L.ankers.map(([x, y]) => F.knoop(W0, x, y, true));
    wisAanwijzer();
    cursor = { x: L.links, y: L.dek, van: null };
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
  function leg(van, x, y, bereik) {
    if (!S || (S.fase !== 'bouw' && S.fase !== 'verkeer')) return;
    if (!S.w.knopen.includes(van)) return;
    let naar = knoopBij(x, y, bereik);
    if (!naar) { x = snap(x); y = snap(y); naar = knoopBij(x, y, 4); }
    const nx = naar ? naar.x : x, ny = naar ? naar.y : y, L = Math.hypot(nx - van.x, ny - van.y);
    if (naar === van || L < 20) return;
    if (L > F.MAT[mat].max + 0.5) { zweef('Te lang voor ' + F.MAT[mat].naam.toLowerCase(), nx, ny - 14, '#ff8a8a'); return; }
    if (!naar && (inGrond(nx, ny) || ny > WATER - 10 || ny < 20)) { zweef('Daar kun je niet bouwen', nx, ny - 14, '#ff8a8a'); return; }
    if (naar && S.w.staven.some(s => !s.kapot && ((s.a === van && s.b === naar) || (s.b === van && s.a === naar)))) return;
    const kost = prijs(mat, L);
    if (kost > S.geld) { zweef('Te weinig geld', nx, ny - 14, '#ff8a8a'); return; }
    if (!naar) naar = F.knoop(S.w, nx, ny, false);
    const st = F.staaf(S.w, van, naar, mat);
    S.geld -= kost;
    if (S.fase === 'bouw') S.geschiedenis.push({ st, kost });
    if (!S.klokLoopt && S.fase === 'bouw') { S.klokLoopt = true; if (isFinite(S.bouwklok)) zweef('De bouwklok loopt!', 480, 90, '#3ee8ff'); }
    SH.klank('tik');
    meld(F.MAT[mat].naam + ' gelegd, € ' + kost + '. Nog € ' + S.geld + '.');
  }
  function sloopBij(x, y, bereik = 10) {
    if (!S || (S.fase !== 'bouw' && S.fase !== 'verkeer')) return;
    let best = null, bd = bereik;
    for (const s of S.w.staven) {
      if (s.kapot) continue;
      const d = afstandTotLijn(x, y, s.a.x, s.a.y, s.b.x, s.b.y); if (d < bd) { bd = d; best = s; }
    }
    if (!best) return;
    const terug = S.fase === 'bouw' ? prijs(best.mat, best.L0) : Math.floor(prijs(best.mat, best.L0) / 2);
    if (S.fase === 'bouw') S.geschiedenis.push({ st: best, kost: terug, gesloopt: true });
    F.weg(S.w, best); S.geld += terug; opruimen(); SH.klank('tik');
    meld('Staaf gesloopt, € ' + terug + ' terug.');
  }
  function ongedaan() {
    if (!S || S.fase !== 'bouw') return;
    const h = S.geschiedenis.pop(); if (!h) return;
    if (h.gesloopt) {
      for (const n of [h.st.a, h.st.b]) if (!S.w.knopen.includes(n)) S.w.knopen.push(n);
      F.herplaats(S.w, h.st);
      S.geld -= h.kost;
    } else {
      F.weg(S.w, h.st);
      S.geld += h.kost;
    }
    opruimen();
    meld('Ongedaan. Nog € ' + S.geld + '.');
  }
  function opruimen() {   // losse knopen zonder staaf weg (alleen tijdens bouwen)
    if (S.fase !== 'bouw') return;
    S.w.knopen = S.w.knopen.filter(n => n.vast || S.w.staven.some(s => s.a === n || s.b === n));
    if (cursor.van && !S.w.knopen.includes(cursor.van)) cursor.van = null;
    if (tikKnoop && !S.w.knopen.includes(tikKnoop)) tikKnoop = null;
  }
  function afstandTotLijn(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }

  /* ---------- verkeer ---------- */
  function startVerkeer() {
    if (!S || S.fase !== 'bouw') return;
    wisAanwijzer();
    S.fase = 'verkeer'; S.spawnKlok = 1.5; S.snap = momentopname(); S.eersteBreuk = null; S.markeer = null; SH.klank('start');
    zweef('Daar komt het verkeer!', 480, 120, '#ffe14d');
    zegHulp('hulp-duim', 'Daar komt het verkeer! Let op de kleuren: blauw = trek, rood = druk.', 4);
    meld('Het verkeer start. Je kunt nog bijbouwen met het geld dat je verdient.');
  }
  /* ---------- Pas je brug aan: terug naar het ontwerp van vlak vóór het verkeer ---------- */
  function momentopname() {
    const knopen = S.w.knopen.filter(n => !n.kapotWeg);
    const idx = new Map(knopen.map((n, k) => [n, k]));
    const staven = S.w.staven.filter(st => !st.kapot);
    staven.forEach((st, k) => { st.snapIdx = k; });
    return { knopen: knopen.map(n => ({ x: n.x, y: n.y, vast: n.vast, anker: S.ankers.includes(n) })),
      staven: staven.map(st => ({ a: idx.get(st.a), b: idx.get(st.b), mat: st.mat })), geld: S.geld, mat, sloop, krachten };
  }
  function pasAan() {
    if (!S || !S.snap) return;
    const sn = S.snap, W0 = F.nieuw();
    wisAanwijzer();
    ({ mat, sloop, krachten } = sn);
    const kn = sn.knopen.map(k => F.knoop(W0, k.x, k.y, k.vast));
    S.ankers = kn.filter((n, k) => sn.knopen[k].anker);
    const staven = sn.staven.map(st => F.staaf(W0, kn[st.a], kn[st.b], st.mat));
    S.w = W0; S.geld = sn.geld; S.fase = 'bouw'; S.auto = []; S.golf = S.golfStart.slice(); S.levens = 3; S.verloren = 0; S.over = 0;
    S.spawnKlok = 1; S.geschiedenis = []; S.herkansing = false; S.klokLoopt = false; S.pogingen++;
    S.bouwklok = S.rustig ? Infinity : S.L.bouwtijd;
    const eb = S.eersteBreuk;
    S.markeer = eb && staven[eb.idx] ? { staaf: staven[eb.idx], trek: eb.trek } : null;
    deel.l.length = 0; ringen.length = 0; S.tekst = []; matGezien = null;
    const zin = S.markeer ? (S.markeer.trek ? 'De gemarkeerde balk brak als eerste: te veel trek. Maak hem sterker of geef hem steun.' : 'De gemarkeerde balk knikte als eerste: te veel druk. Maak hem korter, sterker of zet er een schoor bij.')
      : 'Je brug staat er weer, met je geld. Waar viel het verkeer in het water? Maak daar het wegdek heel of steviger.';
    zegHulp('hulp-wijst', zin, 6); meld('Pas je brug aan. ' + zin);
    toon('spel'); toonMat();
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
      S.spawnKlok = S.wacht;
      if (soort === 'tank') zweef('Zwaar transport! Houd vast!', 480, 120, '#b38cff');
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
    S.levens--; S.verloren++; SH.klank('bijna');
    zweef('Plons! ' + a.V.naam + ' in het water', a.x, WATER - 30, '#ff8a8a');
    spat(a.x, a.V.last);
    if (S.levens <= 0) gameOver();
  }

  /* Plons: waterdruppels omhoog, een kring op het water en een kleine schok (zwaarder voertuig = grotere plons). */
  function spat(x, last) {
    const n = Math.round(16 + Math.min(30, last / 25)) / (SH.minderBeweging() ? 3 : 1);
    for (let i = 0; i < n; i++) {
      const v = 120 + Math.random() * 200, hoek = -Math.PI / 2 + (Math.random() - 0.5) * 1.3;
      deel.l.push({ x: x + (Math.random() - 0.5) * 30, y: WATER, vx: Math.cos(hoek) * v, vy: Math.sin(hoek) * v, t: 0.9 + Math.random() * 0.4, t0: 1.2, r: 2 + Math.random() * 2.5, kleur: Math.random() < 0.5 ? '#bfe8ff' : '#ffffff', zw: 520 });
    }
    ringen.push({ x, r: 8, t: 1 });
    schud.start(3 + Math.min(4, last / 200), 0.25);
  }
  /* Breuk: vonken (staal, kabel) of splinters (hout, wegdek), in de kleur van trek of druk erbij. */
  function breuk(st, mx, my) {
    const vonk = st.mat === 'staal' || st.mat === 'kabel';
    deel.knal(mx, my, vonk ? '#ffd23f' : (st.mat === 'hout' ? '#d39a5a' : '#a9afbd'), 18, vonk ? 260 : 170, vonk ? 0.5 : 0.9, vonk ? 2 : 3.2, vonk ? 120 : 420);
    deel.knal(mx, my, st.F > 0 ? '#60a5fa' : '#ff6b6b', 8, 140, 0.6, 3);
    schud.start(5, 0.3);
  }

  /* ---------- update ---------- */
  function update(dt) {
    if (hulp) { hulp.t -= dt; if (hulp.t <= 0) hulp = null; }
    banier = Math.max(0, banier - dt);
    S.t += dt;
    if (S.fase === 'bouw') {
      if (S.klokLoopt) S.bouwklok -= dt;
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
          if (!S.eersteBreuk && s.snapIdx != null) S.eersteBreuk = { idx: s.snapIdx, trek: s.F > 0 };
          SH.klank('fout');
          zweef(s.F > 0 ? 'Gebroken op trek!' : 'Geknikt op druk!', mx, my - 10, s.F > 0 ? '#60a5fa' : '#ff6b6b');
          breuk(s, mx, my);
          zegHulp('hulp-schrik', s.F > 0 ? 'Die staaf is uitgerekt tot hij brak: te veel trek!' : 'Die staaf is geknikt: te veel druk!', 3);
        }
      }
      // knopen die in het water vallen, laten we liggen
      for (const n of S.w.knopen) if (n.y > WATER + 60) { n.vast = true; n.y = WATER + 60; }
    }
    deel.update(dt);
    for (const r of ringen) { r.t -= dt; r.r += 70 * dt; }
    for (let k = ringen.length - 1; k >= 0; k--) if (ringen[k].t <= 0) ringen.splice(k, 1);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 20 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
  }

  /* ---------- tekenen ---------- */
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    const L = S.L, retro = M.isRetro();
    const modern = !retro;
    if (modern) tekenDecorModern(L);
    else {
      // Retro: verloop van nacht naar avondrood.
      const lucht = g.createLinearGradient(0, 0, 0, H);
      lucht.addColorStop(0, '#120a2e'); lucht.addColorStop(0.6, '#3b1d5e'); lucht.addColorStop(1, '#ff7a59');
      g.fillStyle = lucht; g.fillRect(-10, -10, W + 20, H + 20);
      // neonraster op de achtergrond
      g.strokeStyle = 'rgba(255,79,216,.10)'; g.lineWidth = 1;
      for (let x = 0; x <= W; x += RASTER) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, WATER); g.stroke(); }
      for (let y = 0; y <= WATER; y += RASTER) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      // water (modern: verloop, glinsteringen en de weerspiegeling van de avondlucht)
      tekenWater();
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
    }
        // bouwraster
    if (S.fase === 'bouw' || sleep || krachten) {
      g.fillStyle = 'rgba(255,255,255,.25)';
      for (let x = 0; x <= W; x += RASTER) for (let y = RASTER; y < WATER; y += RASTER) if (!inGrond(x, y)) g.fillRect(x - 1, y - 1, 2, 2);
    }
    // gloed onder staven die bijna breken (blauw = trek, rood = druk)
    // De gloed volgt de belasting met wat vertraging, zodat een trillende brug niet gaat flikkeren.
    for (const s of S.w.staven) {
      const doel = S.fase !== 'verkeer' || s.kapot ? 0 : Math.max(0, Math.min(1, ((s.belast || 0) - 0.6) / 0.4));
      const v = s.gloedV || 0; s.gloedV = v + (doel - v) * Math.min(1, (dt || 0) * (doel > v ? 5 : 1.2));
      if (doel > 0) s.gloedTeken = s.F > 0 ? '#3c8cff' : '#ff4646';
    }
    if (!retro) for (const s of S.w.staven) {
      if (s.kapot || !(s.gloedV > 0.03)) continue;
      const f = s.gloedV, kl = s.gloedTeken || '#3c8cff';
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.75 * f; g.strokeStyle = kl; g.lineCap = 'round';
      g.lineWidth = F.MAT[s.mat].dik + 6 + 8 * f; g.beginPath(); g.moveTo(s.a.x, s.a.y); g.lineTo(s.b.x, s.b.y); g.stroke(); g.restore();
      M.gloed(g, (s.a.x + s.b.x) / 2, (s.a.y + s.b.y) / 2, 18 + 22 * f, kl, 0.7 * f);
    }
    // staven
    for (const s of S.w.staven) {
      if (s.kapot) continue;
      const Mt = F.MAT[s.mat];
      const balkbeeld = modern && beeld(BALK[s.mat][0]);
      if (balkbeeld) tekenStaafModern(s, balkbeeld);
      else {
      g.lineCap = 'round'; g.lineWidth = Mt.dik; g.strokeStyle = kleurStaaf(s);
      g.beginPath(); g.moveTo(s.a.x, s.a.y); g.lineTo(s.b.x, s.b.y); g.stroke();
      }
      if (!balkbeeld && s.mat === 'weg') { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(s.a.x, s.a.y); g.lineTo(s.b.x, s.b.y); g.stroke(); g.setLineDash([]); }
      if (krachten && s.belast > 0.05) {
        g.font = '700 12px "Share Tech Mono", monospace'; g.textAlign = 'center'; g.fillStyle = '#fff';
        g.fillText((s.F > 0 ? 'T ' : 'D ') + Math.round(s.belast * 100) + '%', (s.a.x + s.b.x) / 2, (s.a.y + s.b.y) / 2 - 6);
      }
    }
    // de balk die bij de vorige poging als eerste brak
    if (S.markeer && S.w.staven.includes(S.markeer.staaf) && S.fase === 'bouw') {
      const st = S.markeer.staaf, kl = S.markeer.trek ? '#60a5fa' : '#ff6b6b', mx = (st.a.x + st.b.x) / 2, my = (st.a.y + st.b.y) / 2;
      const puls = SH.minderBeweging() ? 1 : 0.75 + 0.25 * Math.sin(S.t * 5);
      g.save(); g.globalAlpha = puls; g.strokeStyle = kl; g.lineWidth = F.MAT[st.mat].dik + 10; g.lineCap = 'round'; g.setLineDash([10, 8]);
      g.beginPath(); g.moveTo(st.a.x, st.a.y); g.lineTo(st.b.x, st.b.y); g.stroke(); g.restore();
      g.font = '700 15px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)';
      const t = S.markeer.trek ? 'brak hier: te veel trek' : 'knikte hier: te veel druk';
      g.strokeText(t, mx, my - 16); g.fillStyle = kl; g.fillText(t, mx, my - 16);
    }
    // knopen
    for (const n of S.w.knopen) {
      if (modern) {
        if (n.vast && S.ankers.includes(n)) {
          const los = S.fase === 'bouw' && !S.w.staven.some(st => st.a === n || st.b === n);
          if (los) { const a = SH.minderBeweging() ? 0.6 : 0.45 + 0.25 * Math.sin(S.t * 3); M.gloed(g, n.x, n.y, 26, '#ffe14d', a); }
          g.fillStyle = '#07060f'; g.fillRect(n.x - 11, n.y - 11, 22, 22);
          M.blok(g, n.x - 9, n.y - 9, 18, 18, '#ffd23f', 3); M.bol(g, n.x, n.y, 4, '#5a4300');
        }
        else { g.fillStyle = '#2a0d0d'; g.beginPath(); g.arc(n.x, n.y, 7, 0, 7); g.fill(); M.bol(g, n.x, n.y, 5.5, '#e2332f'); }
        continue;
      }
      g.fillStyle = n.vast ? '#ff4fd8' : '#ecf3ff';
      if (n.vast && S.ankers.includes(n)) { g.fillRect(n.x - 7, n.y - 7, 14, 14); g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(n.x - 7, n.y - 7, 14, 14); }
      else { g.beginPath(); g.arc(n.x, n.y, 5, 0, 7); g.fill(); }
    }
    // sleeplijn
    if (sleep) tekenVoorbeeld(sleep.van, sleep.x, sleep.y);
    if (cursor.van) tekenVoorbeeld(cursor.van, cursor.x, cursor.y);
    if (tikKnoop) {
      g.strokeStyle = '#07060f'; g.lineWidth = 6; g.strokeRect(tikKnoop.x - 15, tikKnoop.y - 15, 30, 30);
      g.strokeStyle = '#ffe14d'; g.lineWidth = 3; g.strokeRect(tikKnoop.x - 15, tikKnoop.y - 15, 30, 30);
    }
    if (S.toetsen) { g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.strokeRect(cursor.x - 9, cursor.y - 9, 18, 18); }
    // voertuigen
    for (const a of S.auto) tekenVoertuig(a);
    deel.teken(g);
    g.globalAlpha = 1;
    g.font = '700 16px "Share Tech Mono", monospace'; g.textAlign = 'center';
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.85)'; g.strokeText(t.tekst, t.x, t.y); g.fillStyle = t.kleur; g.fillText(t.tekst, t.x, t.y); }
    g.globalAlpha = 1;
    if (modern) tekenHulp();
    M.vignet(g, W, H, 0.4);
    g.restore();
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (banier > 0) tekenBanier();
    tekenBalk();
    M.naTeken(c);
  }
  /* ---------- Modern: beelden ---------- */
  function tekenDecorModern(L) {
    const dc = DECOR[S.i] || DECOR[0], bg = beeld(dc.bg);
    // Dek ook bij schudden de canvasranden af. De achtergrond zelf vervangt dit zodra ze klaar is.
    const lucht = g.createLinearGradient(0, 0, 0, WATER);
    lucht.addColorStop(0, '#578caf'); lucht.addColorStop(1, '#edc08e');
    g.fillStyle = lucht; g.fillRect(-10, -10, W + 20, WATER + 10);
    if (bg) {
      const sc = WATER / dc.band, bw = bg.width * sc;
      g.drawImage(bg, (W - bw) / 2, 0, bw, bg.height * sc);
    }
    // middenlaag: iets kleiner en lichtjes waziger dan de voorgrond (diepte)
    const mid = beeld(dc.mid);
    if (mid) {
      const ms = 0.5, mw = mid.width * ms, mh = mid.height * ms;
      g.globalAlpha = 0.95; g.drawImage(mid, (W - mw) / 2, WATER - mh + 4, mw, mh); g.globalAlpha = 1;
    }
    // een lichte waas, zodat de brug duidelijk blijft
    g.fillStyle = 'rgba(12,20,40,.18)'; g.fillRect(-10, -10, W + 20, WATER + 10);
    tekenWater();
    // oevers met textuur
    const oever = (pad) => {
      g.save(); g.fillStyle = pat(dc.tex, 0.5) || (S.i === 2 ? '#a6573c' : '#796753'); g.fill(pad);
      const sch = g.createLinearGradient(0, L.dek, 0, H); sch.addColorStop(0, 'rgba(0,0,0,0)'); sch.addColorStop(1, 'rgba(0,0,0,.45)');
      g.fillStyle = sch; g.fill(pad);
      g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2; g.stroke(pad); g.restore();
    };
    const pl = new Path2D(); pl.moveTo(-10, L.dek); pl.lineTo(L.links, L.dek); pl.lineTo(L.links - 30, H + 10); pl.lineTo(-10, H + 10); pl.closePath();
    const pr = new Path2D(); pr.moveTo(W + 10, L.dek); pr.lineTo(L.rechts, L.dek); pr.lineTo(L.rechts + 30, H + 10); pr.lineTo(W + 10, H + 10); pr.closePath();
    oever(pl); oever(pr);
    // betonnen landhoofd aan de rand van elke oever
    const beton = pat('tex-beton', 0.35) || '#8e9198';
    const hoofd = (x0, x1) => { g.fillStyle = beton; g.fillRect(x0, L.dek, x1 - x0, 46); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x0, L.dek + 42, x1 - x0, 4); };
    hoofd(L.links - 34, L.links); hoofd(L.rechts, L.rechts + 34);
    // masten op de rotsen (kloof) en de rotspijler (rivier)
    for (const [x, y] of L.ankers) if (y < L.dek) {
      const x0 = x - (x < 480 ? 26 : 0); g.fillStyle = beton; g.fillRect(x0, y, 26, L.dek - y);
      g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x0 + (x < 480 ? 20 : 0), y, 6, L.dek - y);
    }
    for (const [x, y] of L.ankers) if (y > L.dek + 100 && x > L.links + 1 && x < L.rechts - 1) {   // alleen een pijler midden in het water
      const im = beeld('pijlerrots');
      if (im) {
        const w = 120, h = w * im.height / im.width;
        g.drawImage(im, x - w / 2, y - 14, w, Math.max(h, H - y + 14));
      } else {
        g.fillStyle = '#6e6662'; g.beginPath(); g.moveTo(x - 50, H); g.lineTo(x - 18, y);
        g.lineTo(x + 18, y); g.lineTo(x + 50, H); g.closePath(); g.fill();
      }
    }
    // weg op de oevers
    const wg = beeld('balk-wegdek'), wh = 16;
    for (const [x0, x1] of [[-10, L.links], [L.rechts, W + 10]]) {
      if (wg) {
        for (let x = x0; x < x1; x += 256) g.drawImage(wg, 0, 0, Math.min(wg.width, (x1 - x) * wg.width / 256), wg.height, x, L.dek - wh / 2, Math.min(256, x1 - x), wh);
      } else {
        g.fillStyle = '#4b4f5c'; g.fillRect(x0, L.dek - 4, x1 - x0, 8);
      }
    }
    const gr = dc.gras && beeld('rand-gras');
    if (gr) {
      for (const [x0, x1] of [[-10, L.links - 34], [L.rechts + 34, W + 10]]) for (let x = x0; x < x1; x += 200) g.drawImage(gr, 0, 0, Math.min(gr.width, (x1 - x) * gr.width / 200), gr.height, x, L.dek + 6, Math.min(200, x1 - x), 18);
    }
  }
  /* Een staaf als echte balk: de textuur wordt langs de staaf herhaald. Belasting kleurt hem blauw (trek) of rood (druk). */
  function tekenStaafModern(s, im) {
    const [, dik] = BALK[s.mat];
    const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, L = Math.hypot(dx, dy);
    g.save(); g.translate(s.a.x, s.a.y); g.rotate(Math.atan2(dy, dx));
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(-1, -dik / 2 - 1.5, L + 2, dik + 3);
    const stuk = dik * im.width / im.height;   // lengte van één herhaling bij deze dikte
    for (let x = 0; x < L; x += stuk) { const w = Math.min(stuk, L - x); g.drawImage(im, 0, 0, im.width * w / stuk, im.height, x, -dik / 2, w, dik); }
    const b = Math.min(1, s.belast || 0);
    if (S.fase !== 'bouw' && b > 0.05) { g.globalAlpha = Math.min(0.85, 0.25 + b * 0.7); g.fillStyle = s.F > 0 ? '#3c8cff' : '#ff4646'; g.fillRect(0, -dik / 2, L, dik); g.globalAlpha = 1; }
    g.restore();
  }
  function tekenHulp() {
    if (!hulp || S.fase === 'eind') return;
    const im = beeld(hulp.beeld);
    const a = Math.min(1, hulp.t * 2, (6 - hulp.t + 0.4) * 3), h = 120, w = im ? h * im.width / im.height : 0, x = 8, y = 46;   // linksboven: op een telefoon liggen de knoppen onderin
    g.globalAlpha = Math.max(0, Math.min(1, a));
    if (im) g.drawImage(im, x, y, w, h);
    // tekstwolkje
    g.font = '700 15px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'left';
    const woorden = hulp.tekst.split(' '), regels = []; let r = '';
    for (const wd of woorden) { if (g.measureText(r + ' ' + wd).width > 300 && r) { regels.push(r); r = wd; } else r = r ? r + ' ' + wd : wd; }
    regels.push(r);
    const bx = x + w + 6, bh = regels.length * 19 + 14, by = y + 10;
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.roundRect(bx, by, 324, bh, 10); g.fill();
    if (im) { g.beginPath(); g.moveTo(bx, by + 20); g.lineTo(bx - 10, by + 28); g.lineTo(bx, by + 32); g.fill(); }
    g.fillStyle = '#14223a'; regels.forEach((t, k) => g.fillText(t, bx + 12, by + 23 + k * 19));
    g.globalAlpha = 1;
  }
  /* Levelbanier met waarschuwingsstrepen bij de start. */
  function tekenBanier() {
    const a = Math.min(1, banier * 2, (2.6 - banier) * 4), y = 190, h = 90;
    g.save(); g.globalAlpha = Math.max(0, a);
    g.fillStyle = '#16120a'; g.fillRect(0, y, W, h);
    g.save(); g.beginPath(); g.rect(0, y, W, 12); g.rect(0, y + h - 12, W, 12); g.clip();
    for (let x = -40; x < W + 40; x += 28) { g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x + 14, y + h); g.lineTo(x + 14 + h, y); g.lineTo(x + h, y); g.fill(); }
    g.restore();
    g.textAlign = 'center'; g.fillStyle = '#ffd23f'; g.font = '22px "Press Start 2P", monospace';
    g.fillText((S.i < 0 ? 'PROEFKLUS' : 'LEVEL ' + (S.i + 1)) + ': ' + S.L.naam.toUpperCase(), W / 2, y + 52);
    g.font = '700 16px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#ecf3ff';
    g.fillText('Budget € ' + S.geld + (isFinite(S.bouwklok) ? ' · bouwtijd ' + Math.ceil(S.bouwklok) + ' s, start bij je eerste balk' : ' · geen klok'), W / 2, y + 76);
    g.restore();
  }
  function tekenWater() {
    const retro = M.isRetro(), stil = SH.minderBeweging();
    if (retro) { g.fillStyle = '#0b4d7a'; g.fillRect(-10, WATER, W + 20, H - WATER + 10); }
    else tekenWaterModern(stil);
    if (retro) {
      g.strokeStyle = 'rgba(160,220,255,.5)'; g.lineWidth = 2;
      for (let x = 0; x < W; x += 24) { const y = WATER + 6 + Math.sin(S.t * 2 + x * 0.05) * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 12, y); g.stroke(); }
    }
    // kringen van een plons
    for (const r of ringen) {
      g.globalAlpha = Math.max(0, r.t) * 0.8; g.strokeStyle = '#d8f1ff'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(r.x, WATER + 4, r.r, r.r * 0.22, 0, 0, 7); g.stroke();
    }
    g.globalAlpha = 1;
  }
  // Subtle surface detail below the gameplay. Slow drift respects reduced motion.
  function tekenWaterModern(stil) {
    const t = stil ? 0 : S.t, diep = H - WATER;
    const wg = g.createLinearGradient(0, WATER, 0, H);
    wg.addColorStop(0, '#377e9a'); wg.addColorStop(0.35, '#21536e'); wg.addColorStop(1, '#102f49');
    g.fillStyle = wg; g.fillRect(-10, WATER, W + 20, diep + 10);
    g.save();
    g.beginPath(); g.rect(-10, WATER, W + 20, diep + 10); g.clip();
    const licht = g.createRadialGradient(W * 0.56, WATER - 15, 2, W * 0.56, WATER + 8, W * 0.27);
    licht.addColorStop(0, 'rgba(255,195,132,.3)'); licht.addColorStop(1, 'rgba(255,195,132,0)');
    g.fillStyle = licht; g.fillRect(0, WATER, W, diep);
    for (let k = 0; k < 48; k++) {
      const d = ((k * 53) % 97) / 97;
      const x = ((k * 137 + t * (4 + d * 9)) % (W + 140)) - 70;
      const y = WATER + 5 + d * (diep - 6);
      const len = 8 + d * 55 + (k % 5) * 3;
      g.strokeStyle = k % 5 === 0 ? 'rgba(253,190,126,.23)' : k % 2 ? 'rgba(143,216,224,.22)' : 'rgba(13,49,78,.32)';
      g.lineWidth = 0.9 + d; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, y);
      g.quadraticCurveTo(x + len * 0.52, y - 2 - d * 1.6, x + len, y - 0.6); g.stroke();
    }
    g.strokeStyle = 'rgba(221,235,230,.34)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, WATER + 0.65); g.lineTo(W, WATER + 0.65); g.stroke();
    g.restore();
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
    // donkere rand onder de stippellijn: leesbaar op elk decor
    g.strokeStyle = 'rgba(7,6,15,.85)'; g.lineWidth = F.MAT[mat].dik + 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(van.x, van.y); g.lineTo(nx, ny); g.stroke();
    g.strokeStyle = ok ? '#ffffff' : '#ff6b6b'; g.lineWidth = F.MAT[mat].dik; g.setLineDash([8, 6]);
    g.beginPath(); g.moveTo(van.x, van.y); g.lineTo(nx, ny); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#07060f'; g.beginPath(); g.arc(nx, ny, 8, 0, 7); g.fill();
    g.strokeStyle = ok ? '#ffe14d' : '#ff6b6b'; g.lineWidth = 3; g.beginPath(); g.arc(nx, ny, 7, 0, 7); g.stroke();
    g.font = '700 14px "Share Tech Mono", monospace'; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)';
    g.strokeText(ok ? '€ ' + prijs(mat, L) : 'te lang', nx, ny - 14);
    g.font = '700 14px "Share Tech Mono", monospace'; g.textAlign = 'center'; g.fillStyle = ok ? '#ffe14d' : '#ff8a8a';
    g.fillText(ok ? '€ ' + prijs(mat, L) : 'te lang', nx, ny - 14);
  }
  function tekenVoertuig(a) {
    const V = a.V, l = V.lengte;
    g.save(); g.translate(a.x, a.y); if (a.hoek) g.rotate(a.hoek);
    const bn = AUTO_BEELD[a.soort], im = !M.isRetro() && bn && beeld(bn);
    if (im) {
      const w = l * (a.soort === 'fiets' ? 1.5 : 1.35), h = w * im.height / im.width;
      g.drawImage(im, -w / 2, -h + 1, w, h); g.restore(); return;
    }
    g.fillStyle = V.kleur; g.strokeStyle = '#07060f'; g.lineWidth = 2;
    if (a.soort === 'fiets') {
      g.beginPath(); g.arc(-8, -6, 6, 0, 7); g.arc(8, -6, 6, 0, 7); g.stroke();
      g.beginPath(); g.moveTo(-8, -6); g.lineTo(0, -16); g.lineTo(8, -6); g.strokeStyle = V.kleur; g.stroke();
    } else if (a.soort === 'tank') {
      // Civiel zwaar transport: oplegger met rupsgraafmachine, trekker naar rechts.
      // 'tank' is alleen de bestaande interne sleutel voor golven en gewicht.
      g.save(); g.scale(l / 100, l / 100);
      g.fillStyle = '#51729d'; g.fillRect(-50, -12, 73, 5); g.strokeRect(-50, -12, 73, 5);
      g.fillStyle = '#d37b36'; g.beginPath(); g.moveTo(20, -8); g.lineTo(20, -29);
      g.lineTo(39, -29); g.lineTo(47, -21); g.lineTo(50, -20); g.lineTo(50, -8); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#9dd2e9'; g.fillRect(25, -25, 12, 8);
      for (const x of [-43, -30, 21, 43]) { g.beginPath(); g.arc(x, -6, 6, 0, 2 * Math.PI); g.fillStyle = '#07060f'; g.fill(); g.beginPath(); g.arc(x, -6, 2, 0, 2 * Math.PI); g.fillStyle = '#a4aaba'; g.fill(); }
      g.fillStyle = '#303847'; g.beginPath(); g.roundRect(-42, -20, 40, 8, 4); g.fill();
      g.fillStyle = '#efb63d'; g.fillRect(-40, -29, 34, 9); g.fillRect(-24, -45, 16, 16);
      g.fillStyle = '#abd8db'; g.fillRect(-21, -42, 10, 10);
      g.strokeStyle = '#efb63d'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath();
      g.moveTo(-7, -27); g.lineTo(5, -46); g.lineTo(12, -23); g.stroke();
      g.fillStyle = '#efb63d'; g.beginPath(); g.moveTo(8, -24); g.lineTo(16, -24);
      g.lineTo(15, -16); g.lineTo(4, -16); g.closePath(); g.fill();
      g.restore();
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
      g.fillText(isFinite(S.bouwklok) ? 'BOUWEN ' + Math.ceil(S.bouwklok) + ' s' + (S.klokLoopt ? '' : ' ⏸') : 'BOUWEN', W - 12, 26);
    } else { g.fillStyle = '#ff9b3d'; g.fillText('VERKEER', W - 12, 26); }
  }

  /* ---------- einde ---------- */
  // Alleen een felicitatie in de uitslag; geen voertuig, gewicht of fysicastap.
  function olifantOverBrug() {
    const { links, rechts, dek } = S.L;
    const marge = 30, x0 = links - marge, breedte = rechts - links + 2 * marge;
    const y0 = dek - 66, hoogte = 120, schaal = 320 / breedte;
    const h = Math.round(hoogte * schaal);
    const punten = [[8, (dek - y0) * schaal]];
    let vorigY = dek;
    for (let i = 0; i <= 96; i++) {
      const weg = wegOp(links + (rechts - links) * i / 96);
      if (!weg || weg.y > WATER - 8 || Math.abs(weg.y - vorigY) > 22) return '';
      punten.push([(marge + (rechts - links) * i / 96) * schaal, (weg.y - y0) * schaal]);
      vorigY = weg.y;
    }
    punten.push([312, (dek - y0) * schaal]);
    // Neem het bestaande speelveld over, met exact de werkelijk gebouwde brug.
    const uitsnede = document.createElement('canvas');
    uitsnede.width = 640; uitsnede.height = 2 * h;
    let beeldUrl;
    try {
      uitsnede.getContext('2d').drawImage(c, x0, y0, breedte, hoogte, 0, 0, 640, 2 * h);
      beeldUrl = uitsnede.toDataURL();
    } catch { return ''; } // Een onbeschikbaar beeld mag de uitslag nooit vertragen.
    const eindY = punten[punten.length - 1][1];
    const route = 'M' + punten.map(([x, y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' L');
    const wandel = !SH.minderBeweging();
    return `<svg width="320" height="${h}" viewBox="0 0 320 ${h}" style="display:block;max-width:100%;margin:auto" aria-hidden="true">
      <image href="${beeldUrl}" width="320" height="${h}"/>
      <g transform="${wandel ? '' : `translate(310 ${eindY})`}">${wandel ? `<animateMotion path="${route}" dur="3.1s" fill="freeze"/>` : ''}
        <g transform="translate(-14 -18) scale(.65)"><g stroke="#16253f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path fill="none" d="M5 18Q0 21 2 25"/><path fill="#fff5e3" d="M4 23Q2 12 16 11Q18 4 25 6Q30 7 31 14Q33 21 37 15Q39 12 37 9L40 8Q44 13 40 20Q37 24 31 22L30 28H26L25 24H16L14 28H10L11 24L8 28H5Z"/><path fill="#70dacf" d="M22 11Q15 9 16 16Q17 24 22 20Q25 16 22 11Z"/><circle cx="27" cy="12" r="1.25" fill="#16253f" stroke="none"/></g>
          ${wandel ? '<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur=".34s" repeatCount="9" additive="sum"/>' : ''}
        </g>
      </g>
    </svg>`;
  }

  function klaar() {
    if (S.fase === 'einde') return;
    S.fase = 'einde';
    const gehaald = S.levens > 0;
    const sterren = !gehaald ? 0 : S.rustig ? 1 : 1 + (S.verloren === 0 ? 1 : 0) + (S.geld >= S.L.budget * 0.3 ? 1 : 0);
    if (gehaald && S.i < 0) { vg.proefKlaar = true; if (vg.level < 0) vg.level = 0; bewaarVg(); }
    else if (gehaald) {
      vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren);
      vg.open = Math.max(vg.open, Math.min(D.levels.length, S.i + 2)); bewaarVg();
    }
    // het extra startgeld van de rustige stand telt niet mee voor de score
    const score = gehaald ? S.over * 100 + Math.max(0, S.geld - (S.budget - S.L.budget)) + sterren * 500 : 0;
    const deels = S.i < 0 && gehaald && S.verloren > 0;
    $('eindTitel').textContent = deels ? 'NIET ALLES KWAM OVER' : gehaald ? 'DE BRUG HOUDT!' : 'INGESTORT';
    $('eindOlifant').innerHTML = gehaald && !M.isRetro() ? olifantOverBrug() : '';
    $('eindSterren').textContent = S.i < 0 ? '' : '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    const eb = S.eersteBreuk;
    $('eindTekst').textContent = gehaald
      ? `${S.over === 1 ? '1 voertuig kwam' : S.over + ' voertuigen kwamen'} over, ${S.verloren} in het water. Je houdt € ${S.geld} over.` + (deels ? ' Geef het wegdek steun en probeer het opnieuw.' : S.i < 0 ? ` Gelukt${S.pogingen > 1 ? ' in ' + S.pogingen + ' pogingen' : ' in één keer'}!` : ` Score: ${score}.`)
      : `Drie voertuigen in het water.` + (eb ? (eb.trek ? ' Eén balk brak als eerste op trek.' : ' Eén balk knikte als eerste op druk.') : '') + ' Je brug staat nog klaar: pas hem aan en test opnieuw.';
    $('eindOpname').textContent = S.i < 0 ? 'Tip: een driehoek kan niet scheef worden geduwd. Daarom zijn schoren zo sterk.'
      : S.rustig ? 'Rustige stand: maximaal 1 ster. Kies Normaal voor 3 sterren.' : 'Sterren: level gehaald · niemand in het water · minstens 30 % van het budget over.';
    $('volgende').hidden = !(gehaald && S.i + 1 < D.levels.length);
    $('aanpassen').hidden = !(S.snap && (!gehaald || S.verloren > 0));
    $('aanpassen').classList.toggle('groot', !gehaald);
    S.eindScore = score;
    $('eindRecord').hidden = !(gehaald && S.i >= 0 && SH.isRecord('brug-onder-vuur', score));
    SH.klank(gehaald ? 'goed' : 'fout');
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); meld($('eindTitel').textContent + '. ' + $('eindTekst').textContent);
  }
  function gameOver() {
    if (!S.herkansing && vg.vragen && VRAGEN.length) return stelVraag();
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
    M.lookKnoppen();
    const box = $('levelknoppen');
    box.innerHTML = `<button class="keuze" data-level="-1" aria-pressed="${vg.level < 0}">Proefklus: ${D.proef.naam}${vg.proefKlaar ? ' ✓' : ''}</button>` +
      D.levels.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' 🔒' : ''}</button>`).join('');
    $('speelWat').textContent = vg.level < 0 ? 'Proefklus: één kleine brug, zonder klok.' : 'Level ' + (vg.level + 1) + ': ' + lvl(vg.level).naam + '.';
    $('vragenAan').setAttribute('aria-pressed', String(vg.vragen));
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    document.querySelectorAll('[data-stand]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stand === vg.stand)));
    const r = SH.ranglijst('brug-onder-vuur');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
  }
  function start(i) { SH.groot(); vg.level = i; bewaarVg(); nieuwLevel(i); toonMat(); toon('spel'); }
  function pauze() { if (fase === 'spel') { wisAanwijzer(); toon('pauze'); } else if (fase === 'pauze') toon('spel'); }
  function toonMat() {
    document.querySelectorAll('.mat').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mat === mat)));
    $('knopSloop').setAttribute('aria-pressed', String(sloop)); $('knopKracht').setAttribute('aria-pressed', String(krachten));
    $('knopStart').disabled = !S || S.fase !== 'bouw'; $('knopTerug').disabled = !S || S.fase !== 'bouw' || !S.geschiedenis.length;
    $('knopStart').hidden = !!(S && S.fase === 'verkeer' && S.snap); $('knopAanpassen').hidden = !(S && S.fase === 'verkeer' && S.snap);
  }

  /* ---------- invoer ---------- */
  function naarSpel(e) { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  const aanraakBereik = () => Math.min(34, 14 * W / c.getBoundingClientRect().width);
  c.addEventListener('pointerdown', e => {
    if (fase !== 'spel' || !S || !e.isPrimary || e.button !== 0 || SH.draaiActief()) return;
    const p = naarSpel(e); S.toetsen = false;
    const aanraken = e.pointerType !== 'mouse', bereik = aanraken ? aanraakBereik() : 22;
    if (sloop) { sloopBij(p.x, p.y, aanraken ? bereik : 10); toonMat(); return; }
    cursor.van = null;
    const van = tikKnoop || knoopBij(p.x, p.y, bereik);
    if (van) { sleep = { van, id: e.pointerId, x: p.x, y: p.y, startX: e.clientX, startY: e.clientY, aanraken, bereik }; c.setPointerCapture(e.pointerId); }
  });
  c.addEventListener('pointermove', e => {
    if (sleep?.id === e.pointerId) { const p = naarSpel(e); sleep.x = p.x; sleep.y = p.y; }
  });
  c.addEventListener('pointerup', e => {
    if (sleep?.id !== e.pointerId) return;
    const { van, startX, startY, aanraken, bereik } = sleep;
    sleep = null;
    const p = naarSpel(e), tik = aanraken && Math.hypot(e.clientX - startX, e.clientY - startY) < 8;
    if (tik && !tikKnoop) {
      tikKnoop = van;
      meld('Startpunt gekozen. Tik op het eindpunt.');
    } else {
      tikKnoop = null;
      leg(van, p.x, p.y, aanraken ? bereik : undefined);
      toonMat();
    }
  });
  c.addEventListener('lostpointercapture', e => { if (sleep?.id === e.pointerId) sleep = null; });

  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    const k = e.key;
    if (fase === 'spel' && S && e.target === c) {
      const stap = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
      if (stap) { e.preventDefault(); S.toetsen = true; cursor.x = Math.max(0, Math.min(W, snap(cursor.x) + stap[0] * RASTER)); cursor.y = Math.max(RASTER, Math.min(WATER, snap(cursor.y) + stap[1] * RASTER)); }
      if (k === 'Enter' && !e.repeat) {
        S.toetsen = true; tikKnoop = null;
        if (!cursor.van) { cursor.van = knoopBij(cursor.x, cursor.y, 22); if (!cursor.van) meld('Hier is geen knoop. Ga naar een anker of knoop.'); }
        else { leg(cursor.van, cursor.x, cursor.y); cursor.van = null; toonMat(); }
      }
      if (k === 'Escape') wisAanwijzer();
      if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); sloopBij(cursor.x, cursor.y); toonMat(); }
      if ('1234'.includes(k) && k.length === 1) { mat = ['weg', 'hout', 'staal', 'kabel'][+k - 1]; sloop = false; toonMat(); }
      if (k === ' ') { e.preventDefault(); startVerkeer(); toonMat(); }
      if ((k === 'z' || k === 'Z') && !e.altKey) { e.preventDefault(); ongedaan(); toonMat(); }
    }
    if (k === 'p' || k === 'P') pauze();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });

  document.querySelectorAll('.mat').forEach(b => b.onclick = () => { mat = b.dataset.mat; sloop = false; toonMat(); });
  $('knopSloop').onclick = () => { wisAanwijzer(); sloop = !sloop; toonMat(); };
  $('knopKracht').onclick = () => { krachten = !krachten; toonMat(); };
  $('knopTerug').onclick = () => { ongedaan(); toonMat(); };
  $('knopStart').onclick = () => { startVerkeer(); toonMat(); };
  $('knopAanpassen').onclick = pasAan;
  $('aanpassen').onclick = pasAan;
  $('vragenAan').onclick = () => { vg.vragen = !vg.vragen; bewaarVg(); vulMenu(); };
  SH.geluidKnop($('geluid'));
  $('speel').onclick = () => start(vg.level);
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
    document.body.classList.toggle('modern', !M.isRetro());
    if (S) teken(dt); else { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#120a2e'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  let matGezien = null;
  function toonMatEens() { if (matGezien !== S.fase) { matGezien = S.fase; toonMat(); } }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
  if (TEST) window.__BR = { S: () => S, leg: (a, x, y, m) => { mat = m || mat; leg(a, x, y); }, startVerkeer, pasAan, start, vg };
})();
