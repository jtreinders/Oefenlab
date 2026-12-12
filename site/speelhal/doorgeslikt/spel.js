/* Doorgeslikt — verborgen arcadespel in de Speelhal van Oefenlab.
   Jij bent een hap voedsel (koolhydraat K, eiwit E, vet V en een vezel) en reist door het spijsverteringskanaal.
   Alleen localStorage (prefix doorgeslikt_ en via speelhal.js). Niets naar een server. */
(function () {
  'use strict';
  const D = window.DG, SH = window.Speelhal, VRAGEN = window.DG_VRAGEN || [];
  const W = 960, H = 540, MID = 280;           // spelruimte; MID = midden van de buis (onder de balk)
  const DELEN = ['K', 'E', 'V'];
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const RUSTIG_BEELD = SH.minderBeweging();

  /* ---------- instellingen ---------- */
  const OPSLAG = 'doorgeslikt_instellingen';
  const inst = Object.assign({ stand: 'normaal', niveau: 'eenvoudig' }, SH.lees(OPSLAG, {}));
  const bewaarInst = () => SH.bewaar(OPSLAG, inst);

  /* ---------- zones: begin- en eindpunten ---------- */
  let pos = 0;
  const ZONES = D.zones.map(z => { const o = Object.assign({}, z, { begin: pos }); pos += z.lengte; o.eind = pos; return o; });
  const LENGTE = pos;
  const zoneVan = x => { for (let i = ZONES.length - 1; i >= 0; i--) if (x >= ZONES[i].begin) return i; return 0; };

  /* Vorm van de buis op wereldplek x: midden (m) en halve breedte (w). Overgangen lopen 350 px vloeiend in elkaar over. */
  function buisRuw(z, x, t) {
    let w = z.breed, m = MID + z.golf[0] * Math.sin(x * z.golf[1]);
    if (z.peristaltiek) w *= 0.78 + 0.22 * Math.sin(x * 0.012 - t * 4);
    if (z.kneden) w *= 1 + 0.13 * Math.sin(t * 2.1 + x * 0.004);
    return { m, w };
  }
  function buis(x, t) {
    const i = zoneVan(x), z = ZONES[i], a = buisRuw(z, x, t);
    const d = x - z.begin;
    if (i > 0 && d < 350) {
      const b = buisRuw(ZONES[i - 1], x, t), f = d / 350, s = f * f * (3 - 2 * f);
      return { m: b.m + (a.m - b.m) * s, w: b.w + (a.w - b.w) * s };
    }
    return a;
  }

  /* ---------- spelstaat ---------- */
  let S = null, fase = 'menu', vorigeFase = 'menu';
  const toetsen = {};
  let aanraak = null;   // doelpunt van vinger/muis

  function nieuwSpel() {
    const st = D.standen[inst.stand];
    S = {
      st, cam: 0, t: 0, zone: -1, score: 0, combo: 0,
      p: { x: 200, y: MID, r: 26, hp: { K: st.hp, E: st.hp, V: st.hp }, max: st.hp, schild: [], emul: false,
           onkw: 0, slijm: 0, droog: 0, stoot: 0, flits: 0 },
      ent: [], bits: [], tekst: [], opgenomen: { bloed: 0, lymfe: 0 }, timers: {},
      banner: null, herkansing: false, gal: 0, verloren: [], schudden: 0
    };
    // Voor de docent: ?start=maag begint bij dat orgaan (handig om in de les één deel te laten zien).
    const startZone = ZONES.findIndex(z => z.id === new URLSearchParams(location.search).get('start'));
    if (startZone > 0) { S.cam = ZONES[startZone].begin - 200; S.oefenstart = true; }
    // Tanden staan op vaste plekken in de mond.
    const mond = ZONES[0];
    for (let x = mond.begin + 700; x < mond.eind - 300; x += 620)
      S.ent.push({ soort: 'tanden', x, fase: Math.random() * 6, breed: 46 });
    toonSchilden();
  }

  /* ---------- hulpjes ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pak = a => a[(Math.random() * a.length) | 0];
  const naamEnzym = soort => D.enzymen[soort][inst.niveau === 'havo' ? 'havo' : 'eenvoudig'];
  function zweef(tekst, x, y, kleur) { S.tekst.push({ tekst, x, y, kleur: kleur || '#fff', t: 1.4 }); }
  function meld(t) { $('melding').textContent = t; }
  const levend = () => DELEN.filter(d => S.p.hp[d] > 0);

  function schade(deel, hoeveel, oorzaak) {
    const p = S.p;
    if (p.hp[deel] <= 0) return;
    p.hp[deel] = Math.max(0, p.hp[deel] - hoeveel);
    p.onkw = 0.6; p.flits = 0.3; S.combo = 0;
    if (!RUSTIG_BEELD) S.schudden = 0.25;
    const info = D.delen[deel];
    for (let i = 0; i < 2 + hoeveel; i++)
      S.bits.push({ deel, x: p.x + rnd(-10, 10), y: p.y + rnd(-10, 10), vx: rnd(-60, -20), vy: rnd(-40, 40), weg: false });
    zweef(oorzaak + ': ' + info.naam + ' −' + hoeveel, p.x, p.y - 40, info.kleur);
    if (p.hp[deel] === 0) {
      S.verloren.push(deel);
      zweef(info.naam + ' helemaal afgebroken!', p.x, p.y - 64, '#ff8a8a');
      meld('Je ' + info.naam + ' is helemaal afgebroken.');
      p.schild = p.schild.filter(d => d !== deel); toonSchilden();
    }
    if (!levend().length) gameOver();
  }

  /* ---------- schilden: maximaal twee tegelijk ---------- */
  function schakel(deel) {
    if (!S || fase !== 'spel') return;
    const p = S.p;
    if (p.hp[deel] <= 0) return;
    const i = p.schild.indexOf(deel);
    if (i >= 0) p.schild.splice(i, 1);
    else { p.schild.push(deel); if (p.schild.length > 2) p.schild.shift(); }
    toonSchilden();
  }
  function toonSchilden() {
    document.querySelectorAll('.schild').forEach(b => {
      const d = b.dataset.deel, aan = !!(S && S.p.schild.includes(d));
      b.setAttribute('aria-pressed', String(aan));
      b.disabled = !!(S && S.p.hp[d] <= 0);
    });
  }

  /* ---------- nieuwe dingen in de buis ---------- */
  function maak(soort, extra) {
    const x = S.cam + W + 40, b = buis(x, S.t);
    const y = b.m + rnd(-b.w + 30, b.w - 30);
    S.ent.push(Object.assign({ soort, x, y, vx: 0, vy: 0, t: 0 }, extra));
  }
  function spawn(dt) {
    const x = S.cam + W, z = ZONES[zoneVan(x)], f = S.st.enzym;
    if (x > LENGTE - 300) return;
    const kans = (naam, snelheid) => {
      S.timers[naam] = (S.timers[naam] || 0) + dt * snelheid;
      if (S.timers[naam] >= 1) { S.timers[naam] -= 1 + rnd(-0.3, 0.3); return true; }
      return false;
    };
    for (const [enz, n] of Object.entries(z.enzymen || {}))
      if (kans(enz, n * f)) maak('enzym', { enz, vx: -rnd(40, 90), wiebel: rnd(0, 6) });
    if (z.zuur && kans('zuur', z.zuur * f)) {
      const b = buis(x, S.t);
      S.ent.push({ soort: 'zuur', x: S.cam + rnd(W * 0.45, W + 20), y: b.m - b.w + 8, vx: 0, vy: rnd(110, 160), t: 0 });
    }
    if (z.slijm && kans('slijm', z.slijm)) maak('slijm', { vx: -20 });
    if (z.gal && kans('gal', z.gal * f)) {
      const b = buis(x, S.t);
      S.ent.push({ soort: 'gal', x: S.cam + rnd(W * 0.5, W + 20), y: b.m - b.w + 6, vx: -30, vy: rnd(90, 140), t: 0 });
    }
    if (z.water && kans('water', 0.5)) maak('water', { vx: -15 });
    if (z.water && kans('bacterie', 0.8)) maak('bacterie', { vx: rnd(-50, 10), vy: rnd(-30, 30) });
  }

  /* ---------- update ---------- */
  function update(dt) {
    const p = S.p;
    S.t += dt;
    const zi = zoneVan(S.cam + p.x), z = ZONES[zi];
    if (zi !== S.zone) nieuweZone(zi);

    // vooruit
    const tempo = 120 * S.st.tempo * (z.snel || 1) * (1 - 0.45 * p.droog);
    S.cam += tempo * dt;
    if (S.cam + p.x >= LENGTE - 40) return gewonnen();

    // besturing
    let ax = 0, ay = 0;
    if (toetsen.ArrowLeft || toetsen.a) ax -= 1;
    if (toetsen.ArrowRight || toetsen.d) ax += 1;
    if (toetsen.ArrowUp || toetsen.w) ay -= 1;
    if (toetsen.ArrowDown || toetsen.s) ay += 1;
    const v = 280 * (1 - 0.4 * p.droog);
    if (aanraak) {
      const dx = aanraak.x - p.x, dy = aanraak.y - p.y, d = Math.hypot(dx, dy);
      if (d > 6) { ax = dx / Math.max(d, 40); ay = dy / Math.max(d, 40); }
    }
    p.x += ax * v * dt; p.y += ay * v * dt;

    // darmvlokken trekken je naar de wand
    const wx = S.cam + p.x, b = buis(wx, S.t);
    if (z.vlokken) {
      const boven = (p.y - p.r) - (b.m - b.w), onder = (b.m + b.w) - (p.y + p.r);
      if (boven < 50) p.y -= (1 - boven / 50) * 70 * dt;
      if (onder < 50) p.y += (1 - onder / 50) * 70 * dt;
    }
    p.x = Math.max(60, Math.min(W * 0.72, p.x));
    const min = b.m - b.w + p.r, max = b.m + b.w - p.r;
    let wand = false;
    if (p.y < min) { p.y = min; wand = true; }
    if (p.y > max) { p.y = max; wand = true; }

    p.onkw = Math.max(0, p.onkw - dt); p.flits = Math.max(0, p.flits - dt);
    p.slijm = Math.max(0, p.slijm - dt); S.schudden = Math.max(0, S.schudden - dt);

    // wand raken
    if (wand && p.onkw <= 0) {
      if (z.kneden) { const d = pak(levend()); if (d) schade(d, 1, 'Maagwand kneedt'); }
      if (z.vlokken) {
        const zwak = levend().filter(d => p.hp[d] <= 1 && !p.schild.includes(d));
        if (zwak.length) {
          const d = zwak[0], naar = D.delen[d].naar;
          S.opgenomen[naar] += p.hp[d] * 3; schade(d, p.hp[d], 'Opgenomen in ' + (naar === 'bloed' ? 'het bloed' : 'de lymfe'));
        }
      }
    }
    if (z.water) p.droog = Math.min(1, p.droog + dt * 0.07);

    spawn(dt);

    // dingen bewegen en botsen
    for (const e of S.ent) {
      e.t += dt;
      if (e.soort === 'enzym') {
        e.x += e.vx * dt;
        const ey = e.y + Math.sin(e.t * 3 + e.wiebel) * 22 * dt;
        e.y = ey + (p.y - e.y) * (inst.stand === 'rustig' ? 0.15 : 0.45) * dt;
        if (z.id === 'maag' && e.enz === 'amylase') e.dood = true;   // amylase werkt niet in zuur
      } else if (e.soort === 'zuur' || e.soort === 'gal') { e.x += e.vx * dt; e.y += e.vy * dt; }
      else if (e.soort === 'bacterie') { e.x += e.vx * dt; e.y += Math.sin(e.t * 2) * 20 * dt; }
      else if (e.soort !== 'tanden') e.x += (e.vx || 0) * dt;
      const sx = e.x - S.cam;
      if (sx < -80 || e.dood) { e.dood = true; continue; }
      if (e.soort === 'tanden') { botsTanden(e, sx); continue; }
      const bb = buis(e.x, S.t);
      if (e.soort !== 'zuur' && e.soort !== 'gal') e.y = Math.max(bb.m - bb.w + 14, Math.min(bb.m + bb.w - 14, e.y));
      else if (e.y > bb.m + bb.w) e.dood = true;
      if (Math.hypot(sx - p.x, e.y - p.y) < p.r + 14) raak(e);
    }
    S.ent = S.ent.filter(e => !e.dood);

    // losse stukjes (bouwstenen)
    for (const k of S.bits) {
      if (k.weg) { k.x += k.vx * dt; k.y += k.vy * dt; k.t -= dt; continue; }
      k.vx += ((p.x - 50) - k.x) * 1.5 * dt; k.vy += (p.y - k.y) * 1.5 * dt;
      k.vx *= 0.96; k.vy *= 0.96;
      k.x += k.vx * dt; k.y += k.vy * dt;
      if (z.vlokken && Math.random() < dt * 0.6) {      // opname door de darmvlokken
        const bk = buis(S.cam + k.x, S.t), naarBoven = k.y < bk.m;
        k.weg = true; k.t = 0.6; k.vx = -40; k.vy = naarBoven ? -260 : 260;
        const naar = D.delen[k.deel].naar; S.opgenomen[naar]++; S.score += 5;
      }
    }
    S.bits = S.bits.filter(k => !k.weg || k.t > 0);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 24 * dt; });
    S.tekst = S.tekst.filter(t => t.t > 0);
    if (S.banner) { S.banner.t -= dt; if (S.banner.t <= 0) S.banner = null; }
    S.score += tempo * dt * 0.1;
  }

  function botsTanden(e, sx) {
    const p = S.p, bb = buis(e.x, S.t);
    const open = 0.5 + 0.5 * Math.sin(S.t * 2.4 + e.fase);
    e.lang = bb.w * (1 - open) * 0.92;
    if (Math.abs(sx - p.x) < e.breed / 2 + p.r * 0.8 && p.onkw <= 0) {
      if (p.y - p.r < bb.m - bb.w + e.lang || p.y + p.r > bb.m + bb.w - e.lang) {
        const d = levend().sort((a, b) => p.hp[b] - p.hp[a])[0];   // tanden maken het grootste deel kleiner
        if (d) schade(d, 1, 'Tanden kauwen');
      }
    }
  }

  function raak(e) {
    const p = S.p;
    if (e.soort === 'enzym') {
      e.dood = true;
      let doel = D.enzymen[e.enz].doel;
      if (doel === '*') doel = pak(levend()) || 'K';
      if (p.hp[doel] <= 0) { zweef('niets meer te verteren', p.x, p.y - 40, '#b9c3dd'); return; }
      if (p.schild.includes(doel)) {
        S.combo++; const punten = 25 * Math.min(S.combo, 8); S.score += punten;
        zweef('Geblokt! +' + punten, p.x, p.y - 40, D.delen[doel].kleur);
      } else if (p.onkw <= 0) schade(doel, doel === 'V' && p.emul ? 2 : 1, naamEnzym(e.enz));
    } else if (e.soort === 'zuur') {
      e.dood = true;
      if (p.slijm > 0) { zweef('Slijmlaag beschermt', p.x, p.y - 40, '#9dff9d'); S.score += 10; }
      else if (p.onkw <= 0) { const d = pak(levend()); if (d) schade(d, 1, 'Zoutzuur'); }
    } else if (e.soort === 'gal') {
      e.dood = true;
      if (p.hp.V > 0 && !p.emul) { p.emul = true; zweef('Gal: vet in druppeltjes! Lipase doet nu dubbele schade', p.x, p.y - 40, '#9be15d'); S.gal++; }
    } else if (e.soort === 'slijm') {
      e.dood = true; p.slijm = 7; zweef('Slijmlaag: 7 s beschermd tegen zuur', p.x, p.y - 40, '#9dff9d');
    } else if (e.soort === 'water') {
      e.dood = true; p.droog = Math.max(0, p.droog - 0.35); zweef('Water!', p.x, p.y - 40, '#8fd3ff'); S.score += 10;
    } else if (e.soort === 'bacterie') {
      e.dood = true; zweef('Darmbacterie knabbelt aan je vezel', p.x, p.y - 40, '#c9a46b');
    }
  }

  function nieuweZone(i) {
    S.zone = i;
    const z = ZONES[i], tekst = z.weetje[inst.niveau === 'havo' ? 'havo' : 'eenvoudig'];
    S.banner = { naam: z.naam, t: 2.5 };
    $('info').innerHTML = '<b>' + z.naam.toUpperCase() + '</b>' + tekst + '<span class="tip">▶ ' + z.tip + '</span>';
    pas();
    if (z.id === 'maag') S.ent.forEach(e => { if (e.enz === 'amylase') e.dood = true; });
    meld(z.naam + '. ' + tekst + ' ' + z.tip);
  }

  /* ---------- tekenen ---------- */
  function teken() {
    g.save();
    if (S.schudden > 0) g.translate(rnd(-4, 4), rnd(-4, 4));
    const zi = zoneVan(S.cam + W / 2);
    g.fillStyle = '#12040a'; g.fillRect(-10, -10, W + 20, H + 20);

    // buis: binnenkant en wanden
    const stap = 8, punten = [];
    for (let sx = -stap; sx <= W + stap; sx += stap) { const b = buis(S.cam + sx, S.t); punten.push([sx, b.m, b.w, zoneVan(S.cam + sx)]); }
    for (let i = 0; i < punten.length - 1; i++) {
      const [x, m, w, z] = punten[i], [x2, m2, w2] = punten[i + 1], zo = ZONES[z];
      g.fillStyle = zo.kleur;
      g.beginPath(); g.moveTo(x, m - w); g.lineTo(x2 + 1, m2 - w2); g.lineTo(x2 + 1, m2 + w2); g.lineTo(x, m + w); g.fill();
      g.fillStyle = zo.wand;
      g.fillRect(x, -10, stap + 1, m - w + 10);
      g.fillRect(x, m + w, stap + 1, H - (m + w) + 10);
    }
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3;
    ['-', '+'].forEach(k => {
      g.beginPath();
      punten.forEach(([x, m, w], i) => { const y = k === '-' ? m - w : m + w; i ? g.lineTo(x, y) : g.moveTo(x, y); });
      g.stroke();
    });
    // darmvlokken
    punten.forEach(([x, m, w, z], i) => {
      if (!ZONES[z].vlokken || i % 3) return;
      const golf = Math.sin(S.t * 2 + x * 0.05) * 3;
      g.strokeStyle = '#f39aac'; g.lineWidth = 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, m - w); g.lineTo(x + golf, m - w + 20); g.stroke();
      g.beginPath(); g.moveTo(x, m + w); g.lineTo(x - golf, m + w - 20); g.stroke();
      g.strokeStyle = '#c0182b'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, m - w); g.lineTo(x + golf, m - w + 15); g.stroke();
      g.beginPath(); g.moveTo(x, m + w); g.lineTo(x - golf, m + w - 15); g.stroke();
    });

    // dingen
    g.textAlign = 'center';
    for (const e of S.ent) {
      const sx = e.x - S.cam;
      if (sx > W + 60) continue;
      if (e.soort === 'tanden') tekenTanden(e, sx);
      else if (e.soort === 'enzym') tekenEnzym(e, sx);
      else if (e.soort === 'zuur') { g.fillStyle = '#d6ff3f'; druppel(sx, e.y, 8); g.fillStyle = '#12040a'; g.font = '10px "Share Tech Mono", monospace'; g.fillText('H⁺', sx, e.y + 6); }
      else if (e.soort === 'gal') { g.fillStyle = '#7bc043'; druppel(sx, e.y, 9); }
      else if (e.soort === 'slijm') { g.fillStyle = 'rgba(157,255,157,.85)'; g.beginPath(); g.arc(sx, e.y, 13, 0, 7); g.fill(); g.fillStyle = '#12040a'; g.font = '11px "Share Tech Mono", monospace'; g.fillText('slijm', sx, e.y + 4); }
      else if (e.soort === 'water') { g.fillStyle = '#8fd3ff'; druppel(sx, e.y, 11); }
      else if (e.soort === 'bacterie') { g.fillStyle = '#c9a46b'; g.beginPath(); g.ellipse(sx, e.y, 14, 7, Math.sin(e.t) * 0.5, 0, 7); g.fill(); }
    }

    // losse stukjes
    for (const k of S.bits) {
      g.fillStyle = D.delen[k.deel].kleur;
      if (k.deel === 'K') { zeshoek(k.x, k.y, 5); }
      else if (k.deel === 'E') { g.beginPath(); g.arc(k.x, k.y, 4, 0, 7); g.fill(); }
      else g.fillRect(k.x - 6, k.y - 1.5, 12, 3);
    }

    tekenSpeler();

    // zwevende teksten
    g.font = '15px "Share Tech Mono", monospace';
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); g.fillStyle = t.kleur; g.fillText(t.tekst, Math.min(W - 160, Math.max(160, t.x)), t.y); }
    g.globalAlpha = 1;
    g.restore();

    if (S.p.flits > 0) { g.fillStyle = 'rgba(255,60,60,' + (S.p.flits * 0.5) + ')'; g.fillRect(0, 0, W, H); }
    tekenBalk(zi);
    if (S.banner) tekenBanner();
  }

  function druppel(x, y, r) { g.beginPath(); g.moveTo(x, y - r * 1.8); g.quadraticCurveTo(x + r, y - r * 0.3, x + r, y + r * 0.2); g.arc(x, y + r * 0.2, r, 0, Math.PI); g.quadraticCurveTo(x - r, y - r * 0.3, x, y - r * 1.8); g.fill(); }
  function zeshoek(x, y, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); g.fill(); }

  function tekenTanden(e, sx) {
    const bb = buis(e.x, S.t), l = e.lang || 0;
    g.fillStyle = '#f6f1e4'; g.strokeStyle = '#bdb39c'; g.lineWidth = 2;
    const bovenY = bb.m - bb.w, onderY = bb.m + bb.w;
    g.beginPath(); g.roundRect(sx - e.breed / 2, bovenY - 20, e.breed, l + 20, [0, 0, 14, 14]); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(sx - e.breed / 2, onderY - l, e.breed, l + 20, [14, 14, 0, 0]); g.fill(); g.stroke();
  }
  function tekenEnzym(e, sx) {
    const doel = D.enzymen[e.enz].doel, kleur = doel === '*' ? '#ffffff' : D.delen[doel].kleur;
    const bek = 0.35 + 0.2 * Math.sin(e.t * 8);
    g.fillStyle = kleur;
    g.beginPath(); g.moveTo(sx, e.y); g.arc(sx, e.y, 14, Math.PI + bek, Math.PI - bek + 2 * Math.PI, false); g.closePath(); g.fill();
    g.fillStyle = '#12040a'; g.beginPath(); g.arc(sx + 3, e.y - 7, 2.2, 0, 7); g.fill();
    g.font = '12px "Share Tech Mono", monospace'; g.fillStyle = '#fff';
    g.fillText(naamEnzym(e.enz), sx, e.y - 20);
  }

  function tekenSpeler() {
    const p = S.p;
    if (p.onkw > 0 && !RUSTIG_BEELD && ((p.onkw * 10) | 0) % 2) g.globalAlpha = 0.6;
    if (p.slijm > 0) { g.fillStyle = 'rgba(157,255,157,.25)'; g.beginPath(); g.arc(p.x, p.y, p.r + 12, 0, 7); g.fill(); }
    // vezel in het midden
    g.fillStyle = '#4caf50'; g.beginPath(); g.arc(p.x, p.y, 11, 0, 7); g.fill();
    g.strokeStyle = '#a5e6a7'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(p.x - 8, p.y - 4); g.lineTo(p.x + 8, p.y + 4); g.moveTo(p.x - 8, p.y + 3); g.lineTo(p.x + 8, p.y - 5); g.stroke();
    const hoek = { K: -Math.PI / 2, E: Math.PI * 5 / 6, V: Math.PI / 6 };
    DELEN.forEach(d => {
      const hp = p.hp[d]; if (hp <= 0) return;
      const x = p.x + Math.cos(hoek[d]) * 19, y = p.y + Math.sin(hoek[d]) * 19, r = 5 + 8 * hp / p.max;
      g.fillStyle = D.delen[d].kleur;
      if (d === 'V' && p.emul) { for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(x + Math.cos(i * 1.6) * r * 0.6, y + Math.sin(i * 1.6) * r * 0.6, r * 0.45, 0, 7); g.fill(); } }
      else { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      g.fillStyle = '#12040a'; g.font = '11px "Press Start 2P", monospace'; g.fillText(d, x, y + 5);
      if (p.schild.includes(d)) { g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r + 5, 0, 7); g.stroke(); }
    });
    g.globalAlpha = 1;
  }

  function tekenBalk(zi) {
    const p = S.p;
    g.fillStyle = 'rgba(7,6,15,.86)'; g.fillRect(0, 0, W, 46);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(ZONES[zi].naam.toUpperCase(), 12, 28);
    // voortgang
    const bx = 330, bw = 300, f = Math.min(1, (S.cam + p.x) / LENGTE);
    ZONES.forEach(z => { g.fillStyle = z.wand; g.fillRect(bx + bw * z.begin / LENGTE, 18, bw * z.lengte / LENGTE - 2, 10); });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(bx + bw * f, 23, 7, 0, 7); g.fill();
    // onderdelen
    g.font = '11px "Press Start 2P", monospace';
    DELEN.forEach((d, i) => {
      const x = 660 + i * 70;
      g.fillStyle = D.delen[d].kleur; g.fillText(d, x, 28);
      for (let k = 0; k < p.max; k++) { g.fillStyle = k < p.hp[d] ? D.delen[d].kleur : '#3a3160'; g.fillRect(x + 16 + k * 9, 17, 7, 13); }
    });
    g.textAlign = 'right'; g.fillStyle = '#ecf3ff'; g.font = '11px "Press Start 2P", monospace';
    g.fillText(String(Math.round(S.score)).padStart(6, '0'), W - 10, 42);
    if (p.droog > 0.02) { g.textAlign = 'left'; g.fillStyle = '#8fd3ff'; g.font = '14px "Share Tech Mono", monospace'; g.fillText('uitgedroogd ' + Math.round(p.droog * 100) + '%', 12, H - 12); }
    g.textAlign = 'center';
  }

  function tekenBanner() {
    const b = S.banner;
    g.globalAlpha = Math.min(1, b.t);
    g.textAlign = 'center'; g.font = '28px "Press Start 2P", monospace';
    g.lineWidth = 6; g.strokeStyle = '#07060f'; g.strokeText(b.naam.toUpperCase(), W / 2, 110);
    g.fillStyle = '#ffe14d'; g.fillText(b.naam.toUpperCase(), W / 2, 110);
    g.globalAlpha = 1;
  }

  /* ---------- lus ---------- */
  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel') update(dt);
    if (S) teken(); else tekenStil();
    requestAnimationFrame(lus);
  }
  function tekenStil() {
    g.fillStyle = '#1a0710'; g.fillRect(0, 0, W, H);
  }

  /* ---------- schermen ---------- */
  const schermen = ['menu', 'pauze', 'vraag', 'eind'];
  function toon(naam) {
    vorigeFase = fase; fase = naam;
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    $('bediening').style.visibility = naam === 'spel' || naam === 'pauze' ? 'visible' : 'hidden';
    if (naam === 'spel') c.focus();
    else { const f = $(naam).querySelector('.groot, button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }

  function vulMenu() {
    document.querySelectorAll('[data-stand]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stand === inst.stand)));
    document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === inst.niveau)));
    const r = SH.ranglijst('doorgeslikt');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
  }

  function start() { $('info').innerHTML = ''; nieuwSpel(); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }

  function gameOver() {
    if (fase !== 'spel') return;
    if (!S.herkansing && VRAGEN.length) return stelVraag();
    einde(false);
  }
  function gewonnen() { einde(true); }

  function stelVraag() {
    S.herkansing = true;
    const v = pak(VRAGEN), volgorde = v.o.map((_, i) => i).sort(() => Math.random() - 0.5);
    $('vraagTekst').textContent = v.q; $('vraagUitleg').textContent = '';
    const box = $('antwoorden'); box.innerHTML = '';
    volgorde.forEach(i => {
      const b = document.createElement('button'); b.textContent = v.o[i];
      b.onclick = () => {
        box.querySelectorAll('button').forEach(x => x.disabled = true);
        if (i === v.a) {
          $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || '');
          setTimeout(() => { DELEN.forEach(d => { S.p.hp[d] = Math.max(S.p.hp[d], 2); }); S.p.onkw = 2; S.verloren = []; toonSchilden(); toon('spel'); }, 1600);
        } else {
          $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || '');
          $('vraagSla').textContent = 'Verder';
        }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    toon('vraag');
  }

  function einde(gehaald) {
    const p = S.p, totaal = DELEN.reduce((a, d) => a + p.hp[d], 0);
    if (gehaald) S.score += totaal * 200;
    const score = Math.round(S.score);
    // ster 1: uitgang gehaald · ster 2: minstens de helft heel · ster 3: geen onderdeel helemaal kwijt
    const sterren = gehaald ? 1 + (totaal >= 1.5 * p.max ? 1 : 0) + (DELEN.every(d => p.hp[d] > 0) ? 1 : 0) : 0;
    $('eindTitel').textContent = gehaald ? 'JE BENT ERUIT!' : 'HELEMAAL VERTEERD';
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindTekst').textContent = gehaald
      ? `Je haalde de uitgang met ${totaal} van de ${3 * p.max} stukjes. Score: ${score}. ${sterren}/3 sterren.`
      : `Al je koolhydraten, eiwitten en vetten zijn afgebroken. Precies wat voedsel hoort te doen… maar jij wilde heel blijven! Score: ${score}.`;
    $('eindOpname').textContent = `Opgenomen: ${S.opgenomen.bloed} bouwstenen in het bloed (glucose en aminozuren), ${S.opgenomen.lymfe} in de lymfe (vetzuren).`;
    if (S.oefenstart) $('eindOpname').textContent += ' Je begon halverwege: deze score telt niet mee voor records.';
    const sb = SH.lees('doorgeslikt_sterren', 0);
    if (!S.oefenstart && sterren > sb) SH.bewaar('doorgeslikt_sterren', sterren);
    $('eindRecord').hidden = S.oefenstart || !SH.isRecord('doorgeslikt', score);
    $('bewaar').disabled = false; $('letters').value = '';
    S.eindScore = score;
    toon('eind');
    meld($('eindTitel').textContent + '. ' + $('eindTekst').textContent);
  }

  /* ---------- invoer ---------- */
  const SCHILDTOETS = { '1': 'K', '2': 'E', '3': 'V', j: 'K', k: 'E', l: 'V' };
  addEventListener('keydown', e => {
    if (fase === 'eind' && e.target === $('letters')) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (fase === 'spel') {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(k)) e.preventDefault();
      if (SCHILDTOETS[k]) schakel(SCHILDTOETS[k]);
      if (k === 'Enter' && S.banner) S.banner.t = Math.min(S.banner.t, 0.4);
    }
    if (k === 'p' || (k === 'Escape' && (fase === 'spel' || fase === 'pauze'))) pauze();
    toetsen[k] = true;
  });
  addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; toetsen[k] = false; });
  addEventListener('blur', () => { Object.keys(toetsen).forEach(k => toetsen[k] = false); if (fase === 'spel') pauze(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });

  function naarSpel(e) {
    const r = c.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  c.addEventListener('pointerdown', e => { if (fase !== 'spel') return; c.setPointerCapture(e.pointerId); aanraak = naarSpel(e); });
  c.addEventListener('pointermove', e => { if (aanraak) aanraak = naarSpel(e); });
  ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { aanraak = null; }));

  document.querySelectorAll('.schild').forEach(b => b.addEventListener('click', () => schakel(b.dataset.deel)));
  $('knopPauze').onclick = pauze;
  $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('start').onclick = start;
  $('opnieuw').onclick = start;
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('vraagSla').onclick = () => einde(false);
  $('bewaar').onclick = () => {
    SH.voegToe('doorgeslikt', $('letters').value || 'AAA', S.eindScore);
    $('bewaar').disabled = true; $('eindRecord').hidden = true; meld('Record bewaard.');
  };
  document.querySelectorAll('[data-stand]').forEach(b => b.onclick = () => { inst.stand = b.dataset.stand; bewaarInst(); vulMenu(); });
  document.querySelectorAll('[data-niveau]').forEach(b => b.onclick = () => { inst.niveau = b.dataset.niveau; bewaarInst(); vulMenu(); });

  /* ---------- schermgrootte ---------- */
  function pas() {
    const bh = ($('bediening').offsetHeight || 60) + ($('info').offsetHeight || 70);
    const s = Math.min(innerWidth / W, (innerHeight - bh - 8) / H);
    c.style.width = Math.floor(W * s) + 'px'; c.style.height = Math.floor(H * s) + 'px';
  }
  addEventListener('resize', pas);
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
