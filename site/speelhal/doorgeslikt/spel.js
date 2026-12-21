/* Doorgeslikt — verborgen arcadespel in de Speelhal van Oefenlab.
   Stand 'hap': jij bent een hap voedsel (koolhydraat K, eiwit E, vet V en een vezel) en reist door het spijsverteringskanaal.
   Stand 'stelsel': jij bent de spijsvertering en zet op de goede plek het goede middel in.
   Alleen localStorage (prefix doorgeslikt_ en via speelhal.js). Niets naar een server. */
(function () {
  'use strict';
  const D = window.DG, SH = window.Speelhal, VRAGEN = window.DG_VRAGEN || [];
  const W = 960, H = 540, MID = 280;           // spelruimte; MID = midden van de buis (onder de balk)
  const DELEN = ['K', 'E', 'V'];
  const c = document.getElementById('c'), HOOFD = c.getContext('2d');
  let g = HOOFD;                                   // tekencontext: het echte doek, of het kleine doek voor Retro
  const laag = document.createElement('canvas'); laag.width = 384; laag.height = 216;   // Retro: 40 % en grof opgeschaald
  const LG = laag.getContext('2d');
  const $ = id => document.getElementById(id);
  const RUSTIG_BEELD = SH.minderBeweging();

  /* ---------- instellingen ---------- */
  const OPSLAG = 'doorgeslikt_instellingen';
  const inst = Object.assign({ stand: 'normaal', niveau: 'eenvoudig', look: 'modern', modus: 'hap' }, SH.lees(OPSLAG, {}));
  const retro = () => inst.look === 'retro';
  const F = (px, dik) => retro() ? Math.round(px * 0.8) + 'px "Press Start 2P", monospace' : (dik === false ? '' : '700 ') + (px + 3) + 'px "Atkinson Hyperlegible", sans-serif';
  const hash = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const bewaarInst = () => SH.bewaar(OPSLAG, inst);
  const stelsel = () => !!S && S.modus === 'stelsel';
  const recordSleutel = () => inst.modus === 'stelsel' ? 'doorgeslikt_stelsel' : 'doorgeslikt';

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
      banner: null, herkansing: false, gal: 0, verloren: [], schudden: 0, modus: inst.modus === 'stelsel' ? 'stelsel' : 'hap'
    };
    // Voor de docent: ?start=maag begint bij dat orgaan (handig om in de les één deel te laten zien).
    const startZone = ZONES.findIndex(z => z.id === new URLSearchParams(location.search).get('start'));
    if (startZone > 0) { S.cam = ZONES[startZone].begin - 200; S.oefenstart = true; }
    if (S.modus === 'stelsel') { if (startZone > 0) S.cam = ZONES[startZone].begin - W / 2; nieuwStelsel(); return; }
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
    if (S.modus === 'stelsel') return updateStelsel(dt);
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
    const el = $('info');
    const tip = stelsel() ? z.opdracht : z.tip;
    el.innerHTML = '<b>' + z.naam.toUpperCase() + '</b>' + tekst + '<span class="tip">▶ ' + tip + '</span>';
    pas(); el.classList.remove('weg'); clearTimeout(nieuweZone.klok); nieuweZone.klok = setTimeout(() => el.classList.add('weg'), 7000);
    if (z.id === 'maag') S.ent.forEach(e => { if (e.enz === 'amylase') e.dood = true; });
    meld(z.naam + '. ' + tekst + ' ' + tip);
  }

  /* ---------- tekenen ----------
     Modern: volle resolutie met verlopen, glans en diepte. Retro: de wereld op een klein doek, grof opgeschaald (echte pixels).
     Tekst (namen, letters, balk) komt altijd scherp op het grote doek. */
  function teken() {
    const r = retro(), sch = r ? 0.4 : 1;
    let dx = 0, dy = 0; if (S.schudden > 0) { dx = rnd(-4, 4); dy = rnd(-4, 4); }
    const zi = zoneVan(S.cam + (stelsel() ? W / 2 : S.p.x));
    g = r ? LG : HOOFD;
    g.setTransform(sch, 0, 0, sch, dx * sch, dy * sch);
    tekenWereld(r);
    g = HOOFD;
    if (r) { g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(laag, 0, 0, W, H); g.imageSmoothingEnabled = true; }
    else {
      g.setTransform(1, 0, 0, 1, 0, 0);
      const v = g.createRadialGradient(S.p.x, S.p.y, 120, W / 2, H / 2, W * 0.75);
      v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)');
      g.fillStyle = v; g.fillRect(0, 0, W, H);
    }
    g.setTransform(1, 0, 0, 1, dx, dy);
    tekenLabels(r);
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (S.p.flits > 0) { g.fillStyle = 'rgba(255,60,60,' + (S.p.flits * 0.5) + ')'; g.fillRect(0, 0, W, H); }
    if (stelsel()) tekenBalkStelsel(zi); else tekenBalk(zi);
    if (S.banner) tekenBanner();
  }

  // Alleen beeld: de binnenrand komt uit dezelfde punten als de bestaande
  // buis. Textuur zit uitsluitend buiten de botsingsgrens en schuift mee in wereldcoördinaten.
  function tekenSlokdarmwand(punten) {
    const z = ZONES.find(z => z.id === 'slokdarm');
    if (!z || S.cam >= z.eind || S.cam + W <= z.begin + 75) return;
    const klem = n => Math.max(0, Math.min(1, n));
    const glooi = n => { n=klem(n); return n*n*(3-2*n); };
    const dek = wx => glooi((wx-z.begin-75)/220) * glooi((z.eind-wx)/185);
    const knijp = w => klem((1-w/z.breed)/.44);
    const diepte = (w,wx) => dek(wx)*(50+13*knijp(w));
    for (const kant of [-1,1]) {
      const curve = (x,m,w,f) => m+kant*(w+f*diepte(w,S.cam+x));
      g.save();
      g.beginPath();
      punten.forEach(([x,m,w],i)=>{if(i) g.lineTo(x,curve(x,m,w,0)); else g.moveTo(x,curve(x,m,w,0));});
      for (let i=punten.length-1;i>=0;i--) {
        const [x,m,w]=punten[i]; g.lineTo(x,curve(x,m,w,1.8));
      }
      g.closePath(); g.clip();
      const kleuren=['#41132c','#4f1733','#60233e','#79304b','#833651','#943a53','#a0465f','#b5536d','#cd6078','#ec8294'];
      for (let j=0;j<kleuren.length;j++) {
        const f=1.8*(1-j/kleuren.length);
        g.beginPath();
        punten.forEach(([x,m,w],i)=>{if(i) g.lineTo(x,curve(x,m,w,0)); else g.moveTo(x,curve(x,m,w,0));});
        for (let i=punten.length-1;i>=0;i--) {
          const [x,m,w]=punten[i]; g.lineTo(x,curve(x,m,w,f));
        }
        g.closePath(); g.fillStyle=kleuren[j]; g.fill();
      }
      // Repeterende vezels bewegen met de buis; geen valse obstakels in de holte.
      for (let n=Math.floor(S.cam/12)-2;n*12<S.cam+W+45;n++) {
        const wx=n*12+hash(n+63)*4, x=wx-S.cam, a=dek(wx);
        if (a<.01) continue;
        const {m,w}=buis(wx,S.t), q=knijp(w), d=diepte(w,wx);
        for (let j=0;j<2;j++) {
          const shift=j*2.7;
          g.beginPath();
          g.moveTo(x+shift, m+kant*(w+3));
          g.bezierCurveTo(x-3+shift,m+kant*(w+d*.32), x+21+shift,m+kant*(w+d*.68), x+12+shift,m+kant*(w+d*1.35));
          g.lineWidth=j?1.2:3.2;
          g.strokeStyle=j?'rgba(255,168,173,'+((.14+q*.17)*a)+')':'rgba(44,7,30,'+((.20+q*.37)*a)+')';
          g.stroke();
        }
      }
      g.restore();
    }
  }

  // Maagplooien: breed, golvend en pruimpaars, anders dan de roze-rode slokdarm.
  // Volgt dezelfde wanden als het spel; verandert geen enkele botsing.
  function tekenMaagwand(punten) {
    const z=ZONES.find(zone=>zone.id==='maag');
    if (!z || S.cam+W+8<=z.begin || S.cam-8>=z.eind) return;
    const clamp=n=>Math.max(0,Math.min(1,n));
    const diepte=(w,wx)=> (34+24*clamp((1-w/z.breed)/.16)) *
      Math.min(clamp((wx-z.begin)/320),clamp((z.eind-wx)/190));
    const palet=['#65417c','#55346d','#472b62','#402451','#4b2a62','#60377b','#774a91','#8d5ba9','#a875bf','#c798d8'];
    for (const kant of [-1,1]) {
      const curve=(x,m,w,f)=>m+kant*(w+diepte(w,S.cam+x)*f);
      const zoomBand=f=>{
        g.beginPath();
        punten.forEach(([x,m,w],i)=>{if(i)g.lineTo(x,curve(x,m,w,0));else g.moveTo(x,curve(x,m,w,0));});
        for(let i=punten.length-1;i>=0;i--){
          const [x,m,w]=punten[i];g.lineTo(x,curve(x,m,w,f));
        }
        g.closePath();
      };
      g.save(); zoomBand(1.7); g.clip();
      for(let j=0;j<palet.length;j++){
        zoomBand(1.7*(1-j/palet.length));g.fillStyle=palet[j];g.fill();
      }
      // Bij het kneden worden de plooien dieper als de wand meer samenknijpt.
      for(let n=Math.floor((S.cam-90)/51);n*51<S.cam+W+90;n++){
        const wx=n*51+hash(n+279)*13, x=wx-S.cam;
        const {m,w}=buis(wx,S.t),d=diepte(w,wx);
        if(d<3)continue;
        const q=clamp((1-w/z.breed)/.16), y=m+kant*w, richting=kant;
        const uit=(9+hash(n+22)*7+q*3)*richting;
        const lengte=d*(.87+.22*hash(n+42));
        const boog=(delta,stroke,breed)=>{
          g.beginPath();g.moveTo(x+delta,y+kant*2);
          g.bezierCurveTo(x-uit*.33+delta,y+kant*lengte*.22,
                          x+uit*1.1+delta,y+kant*lengte*.56,
                          x+uit*.88+delta,y+kant*lengte);
          g.lineWidth=breed;g.lineCap='round';g.strokeStyle=stroke;g.stroke();
        };
        boog(0,'rgba(32,13,57,.67)',10+q*9);
        boog(5,'rgba(201,157,228,.55)',4+q*2);
        boog(8,'rgba(232,193,248,.26)',1.3);
      }
      g.restore();
    }
  }

  function tekenDarmvlok(x,m,w,k,golf) {
    // Dezelfde voet, top en lengte als de originele lijn. Het kanaal blijft vrij.
    const y=m+k*w, top=y-k*20, tx=x-k*golf;
    g.save();
    g.beginPath();
    g.moveTo(x-7,y);
    g.bezierCurveTo(x-5,y-k*6,tx-6,top-k*1,tx,top-k*1.5);
    g.bezierCurveTo(tx+6,top-k*1, x+5,y-k*6,x+7,y);
    g.closePath();
    const gl=g.createLinearGradient(x-7,y,tx+4,top);
    gl.addColorStop(0,'#547ca2');gl.addColorStop(.52,'#d58d79');gl.addColorStop(1,'#ffb998');
    g.fillStyle=gl;g.fill();g.clip();g.lineCap='round';
    g.strokeStyle='#8c344c';g.lineWidth=1.6;
    g.beginPath();g.moveTo(x-2.6,y);g.quadraticCurveTo(tx-3,y-k*12,tx-2,top+k*4);
    g.quadraticCurveTo(tx+3,top+k*1,tx+2,top+k*8);g.lineTo(x+2.7,y);g.stroke();
    g.strokeStyle='#d5fff1';g.lineWidth=1.6;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(tx+.7,y-k*9,tx+.3,top+k*7);g.stroke();
    g.restore();
  }

  function tekenDarmwand(punten) {
    // De dunne lijnen in de wand zijn een schematische weergave van bloed en lymfe.
    g.save();
    for(const kant of [-1,1]) {
      for(const [afstand,dikte,kleur] of [[12,13,'rgba(9,43,59,.38)'],[10,2.4,'rgba(255,144,148,.33)'],[22,2,'rgba(167,237,221,.25)']]) {
        g.beginPath();let teken=false;
        for(const [x,m,w,z] of punten){
          if(!ZONES[z].vlokken){teken=false;continue;}
          const boog=3*Math.sin((x+S.cam)*.048);
          const y=m+kant*(w+afstand+boog);
          if(teken)g.lineTo(x,y);else g.moveTo(x,y);
          teken=true;
        }
        g.strokeStyle=kleur;g.lineWidth=dikte;g.stroke();
      }
    }
    g.restore();
  }

  function tekenDikkeDarmwand(punten) {
    // Brede buitenplooien. Anders dan bij de dunne darm steekt er niets in het speelveld.
    const z=ZONES.find(zone=>zone.id==='dikkedarm');
    if (!z || S.cam+W+8<=z.begin || S.cam-8>=z.eind) return;
    const clamp=n=>Math.min(1,Math.max(0,n));
    const diep=x=>{
      const w=S.cam+x, f=clamp((w-z.begin)/230)*clamp((z.eind+120-w)/140);
      return f*(25+30*Math.pow(.5+.5*Math.cos((w-z.begin)*Math.PI*2/128),.72));
    };
    for(const kant of [-1,1]) {
      const band=f=>{
        g.beginPath();
        punten.forEach(([x,m,w],i)=>{if(i)g.lineTo(x,m+kant*w);else g.moveTo(x,m+kant*w);});
        for(let i=punten.length-1;i>=0;i--){
          const [x,m,w]=punten[i];g.lineTo(x,m+kant*(w+f*diep(x)));
        }
        g.closePath();
      };
      g.save();band(1.45);g.clip();
      const p=['#765039','#533321','#64402a','#825334','#986441','#ac774f','#c08a60','#d7a47a'];
      p.forEach((kl,i)=>{band(1.45*(1-i/p.length));g.fillStyle=kl;g.fill();});
      for(let n=Math.floor((S.cam-z.begin)/128)-1;z.begin+(n+.5)*128<S.cam+W+75;n++){
        const wx=z.begin+(n+.5)*128,x=wx-S.cam,d=diep(x);
        if(d<5)continue;
        const {m,w}=buis(wx,S.t),y=m+kant*w;
        for(const [j,l,kleur] of [[0,7,'rgba(73,35,20,.60)'],[5,2,'rgba(243,182,129,.45)']]){
          g.beginPath();g.moveTo(x+j,y+kant*2);
          g.quadraticCurveTo(x+j+9,y+kant*d*.46,x+j+5,y+kant*d*1.35);
          g.lineWidth=l;g.strokeStyle=kleur;g.stroke();
        }
      }
      g.restore();
    }
  }

  function tekenWaterDikkeDarm(x,y) {
    g.save();
    const gl=g.createLinearGradient(x-7,y-14,x+7,y+11);
    gl.addColorStop(0,'#e1fcff');gl.addColorStop(.38,'#56e0fd');gl.addColorStop(1,'#2979e2');
    g.fillStyle=gl;druppel(x,y,11);
    g.strokeStyle='#c1f5ff';g.lineWidth=1.35;g.stroke();
    g.beginPath();g.ellipse(x-4,y-2,1.9,4,-.17,0,Math.PI*2);
    g.fillStyle='#edfeff';g.fill();g.restore();
  }

  function tekenDarmbacterie(x,y,t) {
    g.save();g.translate(x,y);g.rotate(Math.sin(t)*.5);
    const gl=g.createLinearGradient(-7,-8,7,8);
    gl.addColorStop(0,'#ffe3ad');gl.addColorStop(.4,'#e9ad61');gl.addColorStop(1,'#b55b31');
    g.beginPath();g.ellipse(0,0,14,7,0,0,Math.PI*2);
    g.fillStyle=gl;g.fill();g.lineWidth=1.3;g.strokeStyle='#ffe0a2';g.stroke();
    g.beginPath(); g.moveTo(-8,-1);g.bezierCurveTo(-3,-6,1,6,7,1);
    g.strokeStyle='#903e28';g.lineWidth=1.55;g.stroke();
    g.fillStyle='#fff0c1';
    for (const [px,py] of [[-8,2],[-2,-3],[6,-2],[9,1]]) {
      g.beginPath();g.arc(px,py,1,0,Math.PI*2);g.fill();
    }
    g.restore();
  }

  function tekenMondwand(punten) {
    for(const kant of [-1,1]){
      g.save();
      for(const [a,d,kl] of [[17,22,'rgba(100,27,62,.27)'],[9,17,'rgba(255,131,150,.22)'],[3,5,'rgba(255,179,187,.20)']]){
        g.beginPath(); let bezig=false;
        for(const [x,m,w,z] of punten){
          if(ZONES[z].id!=='mond'){bezig=false;continue;}
          const y=m+kant*(w+a);
          if(bezig)g.lineTo(x,y);else g.moveTo(x,y);
          bezig=true;
        }
        g.strokeStyle=kl;g.lineWidth=d;g.stroke();
      }
      g.restore();
    }
  }

  function tekenKiezen(x,b,w,l) {
    // De volledige oorspronkelijke omtrek blijft de buitenkant van elke kies,
    // inclusief de vlakke rand op de werkelijke grens van de kauwbeweging.
    for(const k of [1,-1]){
      const basis=b.m-k*b.w;
      g.save();g.translate(x,basis);g.scale(1,k);
      g.beginPath();g.roundRect(-w/2,-20,w,l+20,[0,0,14,14]);g.clip();
      const email=g.createLinearGradient(-w/2,0,w/2,0);
      [[0,'#a69b98'],[.16,'#e1d4ba'],[.43,'#fff9e6'],[.62,'#f8ecd0'],[.83,'#d7c6a9'],[1,'#a99787']].forEach(([f,c])=>email.addColorStop(f,c));
      g.fillStyle=email;g.fillRect(-w/2,-20,w,l+20);
      // Bij ver uitschuiven lijkt alleen het uiteinde op glazuur; daarboven
      // blijft de gum zichtbaar als één bewegend obstakel met dezelfde omvang.
      if(l>20){
        const hals=Math.max(-7,l-37);
        const gum=g.createLinearGradient(-w/2,0,w/2,0);
        gum.addColorStop(0,'#982e50');gum.addColorStop(.38,'#d2657e');gum.addColorStop(.73,'#af375b');gum.addColorStop(1,'#812444');
        g.fillStyle=gum;
        g.beginPath();g.moveTo(-w/2,-20);g.lineTo(w/2,-20);g.lineTo(w/2,hals+5);
        g.bezierCurveTo(w*.18,hals-3,-w*.22,hals-7,-w/2,hals+4);
        g.closePath();g.fill();
        g.strokeStyle='rgba(255,172,168,.62)';g.lineWidth=1.5;
        g.beginPath();g.moveTo(-w/2,hals+4);g.bezierCurveTo(-w*.22,hals-7,w*.18,hals-3,w/2,hals+5);g.stroke();
      }
      // Drie kauwknobbels en de donkerdere groeven lezen ook op een kleine telefoon.
      const kuil=Math.min(13,(l+20)*.4);
      const diepte=g.createLinearGradient(0,l-kuil*1.6,0,l);
      diepte.addColorStop(0,'rgba(101,77,66,0)');diepte.addColorStop(1,'rgba(101,77,66,.46)');
      g.fillStyle=diepte;g.fillRect(-w/2,l-kuil*1.6,w,kuil*1.6);
      g.beginPath();g.moveTo(-w*.36,l-4);
      g.bezierCurveTo(-w*.28,l-2,-w*.22,l-2,-w*.16,l-kuil*.8);
      g.bezierCurveTo(-w*.09,l-3,w*.06,l-2,w*.12,l-kuil*.9);
      g.bezierCurveTo(w*.18,l-2,w*.31,l-2,w*.36,l-5);
      g.strokeStyle='#ae9279';g.lineWidth=1.6;g.stroke();
      g.beginPath();g.ellipse(-w*.17,l-kuil*1.52,5,Math.min(11,kuil*.64),-.08,0,7);
      g.fillStyle='rgba(255,255,255,.62)';g.fill();
      g.beginPath();g.moveTo(-w/2,-9);
      g.bezierCurveTo(-w*.25,0,w*.13,2,w/2,-8);
      g.lineTo(w/2,-21);g.lineTo(-w/2,-21);g.closePath();
      const tandvlees=g.createLinearGradient(0,-20,0,1);
      tandvlees.addColorStop(0,'#a94e71');tandvlees.addColorStop(1,'#d57f92');
      g.fillStyle=tandvlees;g.fill();
      g.restore();
      g.save();g.translate(x,basis);g.scale(1,k);
      const rand=g.createLinearGradient(0,-7,0,Math.max(1,l));
      rand.addColorStop(0,'rgba(223,131,150,0)');
      rand.addColorStop(Math.max(.02,1-Math.min(.85,34/(l+7))),'#d9829a');
      rand.addColorStop(1,'#e7d9bb');
      g.beginPath();g.roundRect(-w/2,-20,w,l+20,[0,0,14,14]);g.lineWidth=2;g.strokeStyle=rand;g.stroke();g.restore();
    }
    // Zelfde canvasstatus als bij de oorspronkelijke tandtekening.
    g.fillStyle='#f6f1e4';g.strokeStyle='#bdb39c';g.lineWidth=2;
  }

  function tekenTwaalfwand(punten) {
    const z=ZONES.find(zone=>zone.id==='twaalfvinger');
    if(!z || S.cam+W+8<=z.begin || S.cam-8>=z.eind) return;
    const clamp=n=>Math.min(1,Math.max(0,n));
    const breedte=x=>{
      const wx=S.cam+x, f=clamp((wx-z.begin)/150)*clamp((z.eind-wx)/150);
      return (34+6*Math.cos(wx*.073)+3*Math.cos(wx*.15))*f;
    };
    for(const kant of [-1,1]){
      const band=f=>{
        g.beginPath();
        punten.forEach(([x,m,w],i)=>{if(i)g.lineTo(x,m+kant*w);else g.moveTo(x,m+kant*w);});
        for(let i=punten.length-1;i>=0;i--){
          const [x,m,w]=punten[i];g.lineTo(x,m+kant*(w+f*breedte(x)));
        }
        g.closePath();
      };
      g.save();band(1.35);g.clip();
      const p=['#a56146','#93513a','#a75239','#bc6040','#ca7049','#d88254','#ec9b6b','#ffc086'];
      p.forEach((kl,i)=>{band(1.35*(1-i/p.length));g.fillStyle=kl;g.fill();});
      for(let n=Math.floor(S.cam/45)-2;n*45<S.cam+W+55;n++){
        const wx=n*45+hash(n+435)*12,x=wx-S.cam,d=breedte(x);
        if(d<5)continue;
        const {m,w}=buis(wx,S.t),y=m+kant*w;
        for(const [j,l,kleur] of [[0,5,'rgba(118,48,37,.45)'],[3.5,1.8,'rgba(255,209,161,.45)']]){
          g.beginPath();g.moveTo(x+j,y+kant*1);
          g.bezierCurveTo(x+j-6,y+kant*d*.36,x+j+12,y+kant*d*.64,x+j+3,y+kant*d*1.17);
          g.lineWidth=l;g.strokeStyle=kleur;g.stroke();
        }
      }
      g.restore();
    }
  }

  function tekenGalDruppel(x,y) {
    g.save();
    const gl=g.createLinearGradient(x-6,y-12,x+6,y+9);
    gl.addColorStop(0,'#e1ffbf');gl.addColorStop(.4,'#a8e949');gl.addColorStop(1,'#426d23');
    g.fillStyle=gl;druppel(x,y,9);
    g.strokeStyle='#c9f49c';g.lineWidth=1.35;g.stroke();
    g.beginPath();g.ellipse(x-3,y-1,1.7,3.4,.15,0,Math.PI*2);
    g.fillStyle='#f0ffd7';g.fill();g.restore();
  }

  function tekenEnzymMarkering(x,y,doel){
    if(!DELEN.includes(doel))return;
    g.save();g.fillStyle='#141020';g.strokeStyle='#141020';g.lineWidth=1.4;g.lineCap='round';
    g.translate(x+5,y+3);
    if(doel==='K'){
      g.beginPath();
      for(let i=0;i<6;i++)g.lineTo(3.2*Math.cos(i*Math.PI/3),3.2*Math.sin(i*Math.PI/3));
      g.closePath();g.stroke();
    }else if(doel==='E'){
      for(const [u,v] of [[0,-2],[-2,1.5],[2,1.5]]){g.beginPath();g.arc(u,v,1.15,0,Math.PI*2);g.fill();}
    }else{
      g.beginPath();g.moveTo(-2,-2.5);g.lineTo(-2,2.5);g.moveTo(2,-2.5);g.lineTo(2,2.5);g.stroke();
    }
    g.restore();
  }

  function tekenTwaalfNamen(items) {
    const vakken=[];
    g.save();
    for(const {e,sx} of items.sort((a,b)=>b.e.y-a.e.y || a.sx-b.sx)){
      if(sx<0 || sx>W)continue;
      const naam=naamEnzym(e.enz), half=g.measureText(naam).width/2+4;
      const x=Math.max(half,Math.min(W-half,sx)), basis=Math.max(61,e.y-21);
      const vrij=y=>vakken.every(k=>Math.abs(k.y-y)>=15 || Math.abs(k.x-x)>=k.half+half);
      const boven=[basis,basis-15,basis-30,basis-45].filter(y=>y>=61);
      const onder=[e.y+24,e.y+39,e.y+54].filter(y=>y<=H-9);
      const y=[...boven,...onder].find(vrij);
      if(y===undefined)continue; // De kleur en het symbool blijven zichtbaar als het te druk wordt.
      vakken.push({x,y,half});
      if(Math.abs(y-(e.y-21))>8){
        g.strokeStyle='rgba(255,235,219,.6)';g.lineWidth=1;
        g.beginPath();g.moveTo(x,y+(y<e.y?3:-12));g.lineTo(sx,e.y+(y<e.y?-14:15));g.stroke();
      }
      g.strokeStyle='#251322';g.lineWidth=3;g.strokeText(naam,x,y);
      g.fillStyle='#fff';g.fillText(naam,x,y);
    }
    g.restore();
  }

  function tekenWereld(r) {
    g.fillStyle = '#12040a'; g.fillRect(-10, -10, W + 20, H + 20);
    const stap = 8, punten = [];
    for (let sx = -stap; sx <= W + stap; sx += stap) { const b = buis(S.cam + sx, S.t); punten.push([sx, b.m, b.w, zoneVan(S.cam + sx)]); }
    for (let i = 0; i < punten.length - 1; i++) {
      const [x, m, w, z] = punten[i], [x2, m2, w2] = punten[i + 1], zo = ZONES[z];
      const paarseMaag = !r && zo.id === 'maag';
      const blauweDarm = !r && zo.id === 'dunnedarm';
      g.fillStyle = paarseMaag ? '#302043' : blauweDarm ? '#133847' : !r && zo.id === 'dikkedarm' ? '#422b24' : !r && zo.id === 'twaalfvinger' ? '#572a28' : zo.kleur;
      g.beginPath(); g.moveTo(x, m - w); g.lineTo(x2 + 3, m2 - w2); g.lineTo(x2 + 3, m2 + w2); g.lineTo(x, m + w); g.fill();
      g.fillStyle = paarseMaag ? '#65417c' : blauweDarm ? '#426d80' : !r && zo.id === 'dikkedarm' ? '#765039' : !r && zo.id === 'twaalfvinger' ? '#a56146' : zo.wand;
      g.fillRect(x, -10, stap + 3, m - w + 10);
      g.fillRect(x, m + w, stap + 3, H - (m + w) + 10);
    }
    if (!r) {
      // weefsel: zachte celletjes in de wand en zwevende deeltjes in de holte (diepte)
      const b0 = Math.floor(S.cam / 36);
      for (let n = b0; n < b0 + W / 36 + 2; n++) {
        const x = n * 36 - S.cam + hash(n) * 20, bb = buis(n * 36, S.t);
        g.fillStyle = 'rgba(255,255,255,.07)';
        g.beginPath(); g.arc(x, bb.m - bb.w - 14 - hash(n + 3) * 60, 6 + hash(n + 1) * 9, 0, 7); g.fill();
        g.beginPath(); g.arc(x + 12, bb.m + bb.w + 14 + hash(n + 7) * 60, 6 + hash(n + 2) * 9, 0, 7); g.fill();
      }
      const p0 = Math.floor(S.cam * 0.6 / 50);
      g.fillStyle = 'rgba(255,230,240,.10)';
      for (let n = p0; n < p0 + W / 50 + 2; n++) {
        const x = n * 50 - S.cam * 0.6, bb = buis(S.cam + x, S.t);
        g.beginPath(); g.arc(x, bb.m + (hash(n + 11) - 0.5) * bb.w * 1.6, 2 + hash(n + 5) * 3, 0, 7); g.fill();
      }
      tekenMondwand(punten); tekenSlokdarmwand(punten); tekenMaagwand(punten); tekenTwaalfwand(punten); tekenDarmwand(punten); tekenDikkeDarmwand(punten);
      // binnenrand: glans
      g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = 14;
      ['-', '+'].forEach(k => { g.beginPath(); punten.forEach(([x, m, w], i) => { const y = k === '-' ? m - w : m + w; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); });
    }
    g.strokeStyle = r ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.4)'; g.lineWidth = r ? 4 : 2.5;
    ['-', '+'].forEach(k => { g.beginPath(); punten.forEach(([x, m, w], i) => { const y = k === '-' ? m - w : m + w; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); });
    // darmvlokken
    punten.forEach(([x, m, w, z], i) => {
      if (!ZONES[z].vlokken || i % 3) return;
      const golf = Math.sin(S.t * 2 + x * 0.05) * 3;
      if (!r) {
        tekenDarmvlok(x,m,w,-1,golf);
        tekenDarmvlok(x,m,w,1,golf);
        g.lineCap = "round"; g.lineWidth = 2; g.strokeStyle = "#c0182b";
        return;
      }
      g.strokeStyle = '#f39aac'; g.lineWidth = 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, m - w); g.lineTo(x + golf, m - w + 20); g.stroke();
      g.beginPath(); g.moveTo(x, m + w); g.lineTo(x - golf, m + w - 20); g.stroke();
      g.strokeStyle = '#c0182b'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, m - w); g.lineTo(x + golf, m - w + 15); g.stroke();
      g.beginPath(); g.moveTo(x, m + w); g.lineTo(x - golf, m + w - 15); g.stroke();
    });
    for (const e of S.ent) {
      const sx = e.x - S.cam;
      if (sx > W + 60) continue;
      if (e.soort === 'tanden') tekenTanden(e, sx);
      else if (e.soort === 'enzym') tekenEnzym(e, sx, r);
      else if (e.soort === 'zuur') { g.fillStyle = '#d6ff3f'; druppel(sx, e.y, 8); }
      else if (e.soort === 'gal') { if (!r) tekenGalDruppel(sx,e.y); else { g.fillStyle = '#7bc043'; druppel(sx, e.y, 9); } }
      else if (e.soort === 'slijm') { g.fillStyle = 'rgba(157,255,157,.85)'; g.beginPath(); g.arc(sx, e.y, 13, 0, 7); g.fill(); }
      else if (e.soort === 'water') { if (!r) tekenWaterDikkeDarm(sx,e.y); else { g.fillStyle = '#8fd3ff'; druppel(sx, e.y, 11); } }
      else if (e.soort === 'bacterie') { if (!r) { tekenDarmbacterie(sx,e.y,e.t); continue; } g.fillStyle = '#c9a46b'; g.beginPath(); g.ellipse(sx, e.y, 14, 7, Math.sin(e.t) * 0.5, 0, 7); g.fill(); }
    }
    for (const k of S.bits) {
      g.fillStyle = D.delen[k.deel].kleur;
      if (k.deel === 'K') { zeshoek(k.x, k.y, 5); }
      else if (k.deel === 'E') { g.beginPath(); g.arc(k.x, k.y, 4, 0, 7); g.fill(); }
      else g.fillRect(k.x - 6, k.y - 1.5, 12, 3);
    }
    if (stelsel()) tekenBrokken(r); else tekenSpeler(r);
  }

  /* Alle tekst scherp op het grote doek. */
  function tekenLabels(r) {
    const twaalfNamen = [];
    g.textAlign = 'center';
    g.font = r ? '8px "Press Start 2P", monospace' : '700 13px "Atkinson Hyperlegible", sans-serif';
    for (const e of S.ent) {
      const sx = e.x - S.cam; if (sx > W + 60 || sx < -40) continue;
      if (e.soort === 'enzym' && !r && ZONES[zoneVan(e.x)].id === 'twaalfvinger') twaalfNamen.push({e,sx});
      else if (e.soort === 'enzym') { g.fillStyle = '#fff'; g.fillText(naamEnzym(e.enz), sx, e.y - 21); }
      else if (e.soort === 'slijm') { g.fillStyle = '#12040a'; g.fillText('slijm', sx, e.y + 4); }
      else if (e.soort === 'zuur') { g.fillStyle = '#12040a'; g.fillText('H⁺', sx, e.y + 6); }
    }
    if (twaalfNamen.length) tekenTwaalfNamen(twaalfNamen);
    const p = S.p, hoek = { K: -Math.PI / 2, E: Math.PI * 5 / 6, V: Math.PI / 6 };
    g.font = r ? '9px "Press Start 2P", monospace' : '700 12px "Atkinson Hyperlegible", sans-serif';
    if (stelsel()) tekenBrokLabels(r);
    else DELEN.forEach(d => { if (p.hp[d] <= 0) return; g.fillStyle = '#12040a'; g.fillText(d, p.x + Math.cos(hoek[d]) * 19, p.y + Math.sin(hoek[d]) * 19 + 4); });
    g.textAlign = 'center';
    g.font = r ? '11px "Press Start 2P", monospace' : '700 16px "Atkinson Hyperlegible", sans-serif';
    for (const t of S.tekst) {
      g.globalAlpha = Math.min(1, t.t); const x = Math.min(W - 170, Math.max(170, t.x));
      if (!r) { g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.8)'; g.strokeText(t.tekst, x, t.y); }
      g.fillStyle = t.kleur; g.fillText(t.tekst, x, t.y);
    }
    g.globalAlpha = 1;
  }

  function druppel(x, y, r) { g.beginPath(); g.moveTo(x, y - r * 1.8); g.quadraticCurveTo(x + r, y - r * 0.3, x + r, y + r * 0.2); g.arc(x, y + r * 0.2, r, 0, Math.PI); g.quadraticCurveTo(x - r, y - r * 0.3, x, y - r * 1.8); g.fill(); }
  function zeshoek(x, y, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); g.fill(); }

  function tekenTanden(e, sx) {
    const bb = buis(e.x, S.t), l = e.lang || 0;
    if (!retro()) { tekenKiezen(sx,bb,e.breed,l); return; }
    g.fillStyle = '#f6f1e4'; g.strokeStyle = '#bdb39c'; g.lineWidth = 2;
    const bovenY = bb.m - bb.w, onderY = bb.m + bb.w;
    g.beginPath(); g.roundRect(sx - e.breed / 2, bovenY - 20, e.breed, l + 20, [0, 0, 14, 14]); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(sx - e.breed / 2, onderY - l, e.breed, l + 20, [14, 14, 0, 0]); g.fill(); g.stroke();
  }
  function tekenEnzym(e, sx, r) {
    const doel = D.enzymen[e.enz].doel, kleur = doel === '*' ? '#ffffff' : D.delen[doel].kleur;
    const bek = 0.35 + 0.2 * Math.sin(e.t * 8);
    if (r) g.fillStyle = kleur;
    else {
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(sx + 3, e.y + 12, 13, 4, 0, 0, 7); g.fill();
      const gr = g.createRadialGradient(sx - 5, e.y - 6, 2, sx, e.y, 16);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, kleur); gr.addColorStop(1, 'rgba(0,0,0,.55)');
      g.fillStyle = kleur; g.beginPath(); g.moveTo(sx, e.y); g.arc(sx, e.y, 14, Math.PI + bek, Math.PI - bek + 2 * Math.PI, false); g.closePath(); g.fill();
      g.fillStyle = gr;
    }
    g.beginPath(); g.moveTo(sx, e.y); g.arc(sx, e.y, 14, Math.PI + bek, Math.PI - bek + 2 * Math.PI, false); g.closePath(); g.fill();
    g.fillStyle = '#12040a'; g.beginPath(); g.arc(sx + 3, e.y - 7, 2.2, 0, 7); g.fill();
    if (!r && ZONES[zoneVan(e.x)].id === 'twaalfvinger') tekenEnzymMarkering(sx,e.y,doel);
  }

  function tekenSpeler(r) {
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
      const x = p.x + Math.cos(hoek[d]) * 19, y = p.y + Math.sin(hoek[d]) * 19, r0 = h => 5 + 8 * h / p.max, rr = r0(hp);
      if (r) g.fillStyle = D.delen[d].kleur;
      else { const gr = g.createRadialGradient(x - r0(hp) * 0.4, y - r0(hp) * 0.4, 1, x, y, r0(hp) + 2); gr.addColorStop(0, '#fff'); gr.addColorStop(0.3, D.delen[d].kleur); gr.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = gr; }
      if (d === 'V' && p.emul) { for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(x + Math.cos(i * 1.6) * rr * 0.6, y + Math.sin(i * 1.6) * rr * 0.6, rr * 0.45, 0, 7); g.fill(); } }
      else { g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }
      if (p.schild.includes(d)) {
        g.strokeStyle = '#fff'; g.lineWidth = 3;
        if (!r) { g.shadowColor = D.delen[d].kleur; g.shadowBlur = 14; }
        g.beginPath(); g.arc(x, y, rr + 5, 0, 7); g.stroke(); g.shadowBlur = 0;
      }
    });
    g.globalAlpha = 1;
  }

  function tekenBalk(zi) {
    const p = S.p;
    g.fillStyle = 'rgba(7,6,15,.86)'; g.fillRect(0, 0, W, 46);
    g.textAlign = 'left'; g.font = F(14); g.fillStyle = '#ffe14d';
    g.fillText(retro() ? ZONES[zi].naam.toUpperCase() : ZONES[zi].naam, 12, 29);
    // voortgang
    const bx = 330, bw = 300, f = Math.min(1, (S.cam + p.x) / LENGTE);
    ZONES.forEach(z => { g.fillStyle = z.wand; g.fillRect(bx + bw * z.begin / LENGTE, 18, bw * z.lengte / LENGTE - 2, 10); });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(bx + bw * f, 23, 7, 0, 7); g.fill();
    // onderdelen
    g.font = F(13);
    DELEN.forEach((d, i) => {
      const x = 660 + i * 70;
      g.fillStyle = D.delen[d].kleur; g.fillText(d, x, 28);
      for (let k = 0; k < p.max; k++) { g.fillStyle = k < p.hp[d] ? D.delen[d].kleur : '#3a3160'; g.fillRect(x + 16 + k * 9, 17, 7, 13); }
    });
    g.textAlign = 'right'; g.fillStyle = '#ecf3ff'; g.font = F(13);
    g.fillText(String(Math.round(S.score)).padStart(6, '0'), W - 10, 42);
    if (p.droog > 0.02) { g.textAlign = 'left'; g.fillStyle = '#8fd3ff'; g.font = '14px "Share Tech Mono", monospace'; g.fillText('uitgedroogd ' + Math.round(p.droog * 100) + '%', 12, H - 12); }
    g.textAlign = 'center';
  }

  function tekenBanner() {
    const b = S.banner;
    g.globalAlpha = Math.min(1, b.t);
    g.textAlign = 'center'; g.font = retro() ? '28px "Press Start 2P", monospace' : '700 44px "Atkinson Hyperlegible", sans-serif';
    g.lineWidth = 6; g.strokeStyle = '#07060f'; g.strokeText(b.naam.toUpperCase(), W / 2, 110);
    g.fillStyle = '#ffe14d'; g.fillText(b.naam.toUpperCase(), W / 2, 110);
    g.globalAlpha = 1;
  }

  /* ---------- lus ---------- */
  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && !SH.draaiActief()) update(dt);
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
    document.body.classList.toggle('speelt', naam === 'spel' || naam === 'pauze');
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    $('bediening').style.visibility = naam === 'spel' || naam === 'pauze' ? 'visible' : 'hidden';
    if (naam === 'spel') c.focus();
    else { const f = $(naam).querySelector('.groot, button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }

  function vulMenu() {
    document.querySelectorAll('[data-stand]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stand === inst.stand)));
    document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === inst.niveau)));
    document.querySelectorAll('[data-look]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.look === inst.look)));
    document.querySelectorAll('[data-modus]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modus === inst.modus)));
    document.querySelectorAll('[data-uitleg]').forEach(el => { el.hidden = el.dataset.uitleg !== inst.modus; });
    const r = SH.ranglijst(recordSleutel());
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
  }

  function start() {
    SH.groot(); $('info').innerHTML = ''; nieuwSpel();
    const st = stelsel();
    document.querySelectorAll('.schild').forEach(b => { b.hidden = st; });
    document.querySelectorAll('.middel').forEach(b => { b.hidden = !st; });
    c.setAttribute('aria-label', st
      ? 'Doorgeslikt, jij bent de spijsvertering. Speelveld. Pijltjes kiezen een andere hap. 1 kauwen, 2 speeksel, 3 maagsap, 4 gal, 5 alvleessap. P is pauze.'
      : 'Doorgeslikt. Speelveld. Pijltjes of WASD om te bewegen. 1, 2 en 3 zetten de schilden voor koolhydraat, eiwit en vet aan of uit. P is pauze.');
    pas(); toon('spel');
  }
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
    $('eindBeeld').innerHTML = gehaald ? finishBeeld() : '';
    $('eindTitel').textContent = gehaald ? 'JE BENT ERUIT!' : 'HELEMAAL VERTEERD';
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindTekst').textContent = gehaald
      ? `Je haalde de uitgang met ${totaal} van de ${3 * p.max} stukjes. Score: ${score}. ${sterren}/3 sterren.`
      : `Al je koolhydraten, eiwitten en vetten zijn afgebroken. Precies wat voedsel hoort te doen… maar jij wilde heel blijven! Score: ${score}.`;
    $('eindOpname').textContent = `Opgenomen: ${S.opgenomen.bloed} bouwstenen in het bloed (glucose en aminozuren), ${S.opgenomen.lymfe} in de lymfe (vetzuren).`;
    if (S.oefenstart) $('eindOpname').textContent += ' Je begon halverwege: deze score telt niet mee voor records.';
    const sb = SH.lees('doorgeslikt_sterren', 0);
    if (!S.oefenstart && sterren > sb) SH.bewaar('doorgeslikt_sterren', sterren);
    $('eindRecord').hidden = S.oefenstart || !SH.isRecord(recordSleutel(), score);
    $('bewaar').disabled = false; $('letters').value = '';
    S.eindScore = score;
    toon('eind');
    meld($('eindTitel').textContent + '. ' + $('eindTekst').textContent);
  }

  function finishBeeld() {
    // De mascotte kijkt toe vanaf de zijlijn; geen onderdeel van het lichaam of resultaat.
    return retro() ? FINISH : FINISH.replace('</svg>', OLIFANT_FINISH + '</svg>');
  }
  const OLIFANT_FINISH = `<g transform="translate(13 163) scale(1.05)" aria-hidden="true"><g stroke="#16253f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path fill="none" d="M5 18Q0 21 2 25"/><path fill="#fff5e3" d="M4 23Q2 12 16 11Q18 4 25 6Q30 7 31 14Q33 21 37 15Q39 12 37 9L40 8Q44 13 40 20Q37 24 31 22L30 28H26L25 24H16L14 28H10L11 24L8 28H5Z"/><path fill="#70dacf" d="M22 11Q15 9 16 16Q17 24 22 20Q25 16 22 11Z"/><circle cx="27" cy="12" r="1.25" fill="#16253f" stroke="none"/></g></g>`;

  /* Eindbeeld: jij als drol in de wc, met finishvlag. */
  const FINISH = `<svg viewBox="0 0 320 230" role="img" aria-label="Finish: een drol in de wc">
    <rect x="0" y="0" width="320" height="230" rx="14" fill="#1b1538"/>
    <g fill="#2a2346">${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 40}" y="150" width="20" height="80"/>`).join('')}</g>
    <rect x="70" y="40" width="150" height="60" rx="10" fill="#e9eef7" stroke="#9aa6c2" stroke-width="3"/>
    <rect x="128" y="50" width="34" height="9" rx="4" fill="#9aa6c2"/>
    <path d="M58 112 H232 Q232 190 160 200 Q88 190 58 112 Z" fill="#f4f7fc" stroke="#9aa6c2" stroke-width="3"/>
    <rect x="120" y="196" width="80" height="26" rx="6" fill="#e2e8f3" stroke="#9aa6c2" stroke-width="3"/>
    <ellipse cx="145" cy="112" rx="92" ry="16" fill="#cfd8ea" stroke="#9aa6c2" stroke-width="3"/>
    <ellipse cx="145" cy="113" rx="72" ry="10" fill="#7fc8f2"/>
    <g class="drol">
      <ellipse cx="160" cy="112" rx="44" ry="13" fill="#7a4a21"/>
      <ellipse cx="160" cy="98" rx="34" ry="12" fill="#8b5a2b"/>
      <ellipse cx="160" cy="85" rx="24" ry="10" fill="#9a6633"/>
      <path d="M152 77 Q160 58 170 70 Q164 72 166 78 Z" fill="#9a6633"/>
      <circle cx="151" cy="95" r="6" fill="#fff"/><circle cx="169" cy="95" r="6" fill="#fff"/>
      <circle cx="152" cy="96" r="3" fill="#12040a"/><circle cx="170" cy="96" r="3" fill="#12040a"/>
      <path d="M150 106 Q160 114 170 106" fill="none" stroke="#12040a" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M112 104 l-8 -6 M208 104 l8 -6" stroke="#7fc8f2" stroke-width="4" stroke-linecap="round"/>
    </g>
    <rect x="258" y="38" width="5" height="150" fill="#b9c3dd"/>
    <g class="vlag">${Array.from({ length: 12 }, (_, i) => `<rect x="${263 + (i % 4) * 11}" y="${40 + Math.floor(i / 4) * 11}" width="11" height="11" fill="${(i + Math.floor(i / 4)) % 2 ? '#12040a' : '#fff'}"/>`).join('')}</g>
    <text x="160" y="32" text-anchor="middle" font-family="'Press Start 2P', monospace" font-size="26" fill="#ffe14d" stroke="#ff4fd8" stroke-width="1">FINISH</text>
  </svg>`;


  /* ================= Stand 2: Jij bent de spijsvertering =================
     Happen (brokken) met K, E en V trekken mee door het kanaal. De speler kiest een hap en zet een middel in.
     Elke hap zit in zijn eigen orgaan (op zijn eigen plek in beeld): rechts gaat eerder de volgende zone in. */
  const MIDDELEN = D.middelen;
  const havo = () => inst.niveau === 'havo';
  const NAAR = { K: 'glucose', E: 'aminozuren', V: 'vetzuren en glycerol' };

  function nieuwStelsel() {
    S.brokken = []; S.kies = -1; S.wacht = 0.4; S.teMaken = S.st.brokken; S.koel = 0;
    S.totaal = 0; S.opg = 0; S.onverteerd = 0; S.uitleg = null; S.fouten = 0; S.bactDood = 0; S.bactLeeft = 0;
    S.p.x = W / 2;
    if (S.oefenstart) while (S.teMaken > 0) maakBrok(true);
  }

  function maakBrok(direct) {
    const n = S.st.brokken, i = n - S.teMaken; S.teMaken--;
    const v = pak(D.voedsel), plek = W - 150 - (n > 1 ? i * (W - 300) / (n - 1) : 0);
    const b = {
      naam: v.naam, vezel: !!v.vezel, hoev: { K: v.K, E: v.E, V: v.V }, st: { K: 0, E: 0, V: 0 }, alv: {},
      emul: false, fijn: false, bact: Math.random() < 0.35, gehad: {}, rest: 0,
      x: direct ? plek : -40, doelX: plek, off: (i % 2 ? 0.45 : -0.45) + rnd(-0.15, 0.15), t: rnd(0, 6),
      zone: -1, opnTimer: 0.3, droog: 0, uit: false, groot: false
    };
    S.totaal += v.K + v.E + v.V;
    S.brokken.push(b);
    if (S.kies < 0) S.kies = 0;
  }

  function brokY(b) { const bb = buis(S.cam + b.x, S.t); return bb.m + b.off * Math.max(10, bb.w - 36); }
  const kiesbaar = () => S.brokken.filter(b => !b.uit && b.x > 0);
  function gekozen() {
    let b = S.brokken[S.kies];
    if (!b || b.uit || b.x <= 0) {
      const k = kiesbaar(); if (!k.length) return null;
      b = k.reduce((a, c) => c.x > a.x ? c : a); S.kies = S.brokken.indexOf(b);   // de meest rechtse is het meest dringend
    }
    return b;
  }
  function kiesVolgende(richting) {
    const k = kiesbaar().sort((a, c) => a.x - c.x); if (!k.length) return;
    const nu = gekozen(), i = k.indexOf(nu);
    S.kies = S.brokken.indexOf(k[(i + richting + k.length) % k.length]);
  }
  function kiesBij(x, y) {
    let best = null, afst = 70;
    for (const b of kiesbaar()) { const d = Math.hypot(b.x - x, brokY(b) - y); if (d < afst) { afst = d; best = b; } }
    if (best) S.kies = S.brokken.indexOf(best);
    return !!best;
  }

  /* Waarom werkt dit middel hier niet? null = het werkt wel. */
  function waaromNiet(m, z, b) {
    const H = havo();
    if (m.id === 'kauwen') {
      if (z.id !== 'mond') return 'Kauwen kan alleen in de mond. Daar zitten je tanden.';
      if (b.fijn) return 'Deze hap is al fijngekauwd.';
      return null;
    }
    if (z.id !== m.plek) {
      if (m.id === 'speeksel') return z.id === 'maag'
        ? (H ? 'Amylase uit speeksel werkt niet in de zure maag. Speeksel hoort bij de mond.' : 'Het enzym uit speeksel werkt niet in de zure maag. Speeksel hoort bij de mond.')
        : 'Speeksel maak je in de mond. Hier komt geen speeksel.';
      if (m.id === 'maagsap') return (H ? 'Pepsine en zoutzuur maak je' : 'Maagsap maak je') + ' alleen in de maag.';
      if (m.id === 'gal') return 'Gal komt pas in de twaalfvingerige darm. Het komt uit de galblaas.';
      return 'Alvleessap komt pas in de twaalfvingerige darm. Het komt uit de alvleesklier.';
    }
    if (m.id === 'speeksel') {
      if (!b.hoev.K) return (H ? 'Amylase breekt zetmeel af.' : 'Speeksel breekt zetmeel af.') + ' In ' + b.naam + ' zit geen zetmeel.';
      if (!b.fijn) return 'Eerst kauwen (1)! Dan komt het speeksel overal bij.';
      if (b.gehad.speeksel) return 'Deze hap heeft al speeksel gehad.';
    }
    if (m.id === 'maagsap') {
      if (b.gehad.maagsap) return 'Deze hap heeft al maagsap gehad.';
      if (!b.hoev.E && !b.bact) return (H ? 'Pepsine' : 'Het enzym in maagsap') + ' werkt op eiwit, niet op ' + (b.hoev.V ? 'vet' : 'zetmeel') + '. In ' + b.naam + ' zit geen eiwit.';
    }
    if (m.id === 'gal') {
      if (!b.hoev.V) return 'Gal werkt alleen op vet. In ' + b.naam + ' zit geen vet.';
      if (b.emul) return 'Het vet van deze hap is al in kleine druppeltjes.';
    }
    if (m.id === 'alvleessap') {
      const nog = DELEN.filter(d => b.hoev[d] > 0 && !b.alv[d]);
      if (!nog.length) return 'Deze hap heeft al alvleessap gehad.';
      if (nog.length === 1 && nog[0] === 'V' && !b.emul)
        return (H ? 'Lipase' : 'Het vet-enzym') + ' kan niet bij de grote vetdruppels. Geef eerst gal (4).';
    }
    return null;
  }

  function zetIn(i) {
    if (!S || fase !== 'spel' || S.modus !== 'stelsel') return;
    const m = MIDDELEN[i], b = gekozen(); if (!m || !b) return;
    if (S.koel > 0) return; S.koel = 0.18;
    const z = ZONES[zoneVan(S.cam + b.x)], y = brokY(b);
    const fout = waaromNiet(m, z, b);
    if (fout) { S.combo = 0; S.fouten++; S.uitleg = { tekst: '✗ ' + m.naam + ': ' + fout, kleur: '#ff9a9a', t: 4 }; zweef('✗', b.x, y - 44, '#ff8a8a'); meld(fout); return; }
    const H = havo(); let tekst = '';
    if (m.id === 'kauwen') { b.fijn = true; tekst = 'Kauwen maakt de hap klein: mechanische vertering. Nu kan speeksel er beter bij.'; zweef('fijngekauwd', b.x, y - 44, '#f6f1e4'); }
    else if (m.id === 'speeksel') { b.gehad.speeksel = true; b.st.K = 1; tekst = H ? 'Amylase breekt zetmeel af tot kleinere suikers.' : 'Speeksel breekt zetmeel af tot kleinere stukjes.'; zweef('K half', b.x, y - 44, D.delen.K.kleur); }
    else if (m.id === 'maagsap') {
      b.gehad.maagsap = true; const delen = [];
      if (b.hoev.E) { b.st.E = 1; delen.push(H ? 'Pepsine breekt eiwit af tot kleinere stukken.' : 'Het enzym breekt eiwit af tot kleinere stukken.'); zweef('E half', b.x, y - 44, D.delen.E.kleur); }
      if (b.bact) { b.bact = false; S.bactDood++; delen.push('Het zoutzuur doodt de bacterie.'); zweef('bacterie dood', b.x, y - 64, '#b5e655'); }
      tekst = delen.join(' ');
    } else if (m.id === 'gal') { b.emul = true; tekst = 'Gal maakt het vet tot kleine druppeltjes: emulgeren. Gal is geen enzym.'; zweef('vet in druppels', b.x, y - 44, D.delen.V.kleur); }
    else {
      const klaar = [];
      DELEN.forEach(d => {
        if (!b.hoev[d] || b.alv[d] || (d === 'V' && !b.emul)) return;
        b.alv[d] = true; b.st[d] = d === 'V' ? 2 : Math.min(2, b.st[d] + 1); klaar.push(d);
      });
      tekst = (H ? 'Amylase, trypsine en lipase uit alvleessap werken op ' : 'Alvleessap werkt op ') + klaar.join(', ') + '.';
      if (b.hoev.V && !b.emul) tekst += ' Het vet nog niet: dat heeft eerst gal nodig.';
      zweef(klaar.join(' ') + ' afgebroken', b.x, y - 44, '#ffffff');
    }
    S.combo++;
    S.uitleg = { tekst: '✓ ' + tekst, kleur: '#9dffb8', t: 3.5 };
    meld(tekst);
    // Niets meer te doen voor deze hap hier? Kies dan vanzelf de volgende die nog iets nodig heeft.
    const nuttig = h => MIDDELEN.some(mm => !waaromNiet(mm, ZONES[zoneVan(S.cam + h.x)], h));
    if (!nuttig(b)) {
      const k = kiesbaar().sort((a, c) => c.x - a.x).find(h => h !== b && nuttig(h));
      if (k) S.kies = S.brokken.indexOf(k);
    }
  }

  function brokNaarZone(b, zi) {
    b.zone = zi; const z = ZONES[zi], y = brokY(b);
    if (z.id === 'twaalfvinger' && b.bact) {
      b.bact = false; S.bactLeeft++; S.score = Math.max(0, S.score - 20);
      zweef('Bacterie overleeft! −20', b.x, y - 44, '#ff8a8a');
      S.uitleg = { tekst: '! Een bacterie kwam levend door de maag. Het zoutzuur in maagsap had hem gedood.', kleur: '#ffd27a', t: 4 };
    }
    if (z.id === 'dunnedarm') {
      // darmsap maakt half afgebroken zetmeel en eiwit nog voor een deel af
      ['K', 'E'].forEach(d => {
        if (b.hoev[d] > 0 && b.st[d] === 1) { const kwijt = Math.ceil(b.hoev[d] / 2); b.hoev[d] -= kwijt; b.rest += kwijt; b.st[d] = 2; }
      });
    }
    if (z.id === 'dikkedarm') {
      const over = DELEN.reduce((a, d) => a + b.hoev[d], 0) + b.rest;
      DELEN.forEach(d => { b.hoev[d] = 0; });
      S.onverteerd += over;
      if (over) zweef(b.naam + ': ' + over + ' niet opgenomen', b.x, y - 44, '#ffb38a');
      else if (b.vezel) zweef('alleen vezels over', b.x, y - 44, '#a5e6a7');
    }
  }

  function neemOp(b, y) {
    const d = DELEN.find(k => b.hoev[k] > 0 && b.st[k] >= 2);
    if (!d) {
      if (!b.groot && DELEN.some(k => b.hoev[k] > 0)) {
        b.groot = true; zweef('te groot om op te nemen', b.x, y - 44, '#b9c3dd');
        S.uitleg = { tekst: '! Niet afgebroken stoffen zijn te groot. Ze gaan niet door de wand van de darmvlokken.', kleur: '#ffd27a', t: 4 };
      }
      return;
    }
    b.hoev[d]--; S.opg++; S.score += 10;
    const naar = D.delen[d].naar; S.opgenomen[naar]++;
    const bk = buis(S.cam + b.x, S.t), boven = y < bk.m;
    S.bits.push({ deel: d, x: b.x, y, vx: -30, vy: boven ? -240 : 240, weg: true, t: 0.7 });
    zweef('+10 ' + NAAR[d], b.x, y - 44, D.delen[d].kleur);
  }

  function updateStelsel(dt) {
    S.t += dt; S.koel = Math.max(0, S.koel - dt);
    const zi = zoneVan(S.cam + W / 2), z0 = ZONES[zi];
    if (zi !== S.zone) nieuweZone(zi);
    S.cam += 120 * S.st.stelsel * (z0.snel || 1) * dt;
    if (S.teMaken > 0) { S.wacht -= dt; if (S.wacht <= 0) { maakBrok(false); S.wacht = S.st.tussen; } }
    for (const b of S.brokken) {
      b.t += dt;
      if (b.uit) { b.x += 260 * dt; continue; }
      if (b.x < b.doelX) b.x = Math.min(b.doelX, b.x + 300 * dt);
      const wx = S.cam + b.x;
      if (wx >= LENGTE - 20) { b.uit = true; continue; }
      const bz = zoneVan(wx);
      if (bz !== b.zone) brokNaarZone(b, bz);
      const z = ZONES[bz];
      if (z.kneden && !b.fijn) { b.fijn = true; zweef('maag kneedt hem fijn', b.x, brokY(b) - 44, '#f6f1e4'); }
      if (z.vlokken) { b.opnTimer -= dt; if (b.opnTimer <= 0) { b.opnTimer = 0.4; neemOp(b, brokY(b)); } }
      if (z.water) b.droog = Math.min(1, b.droog + dt * 0.12);
    }
    for (const k of S.bits) { k.x += k.vx * dt; k.y += k.vy * dt; k.t -= dt; }
    S.bits = S.bits.filter(k => k.t > 0);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 24 * dt; });
    S.tekst = S.tekst.filter(t => t.t > 0);
    if (S.banner) { S.banner.t -= dt; if (S.banner.t <= 0) S.banner = null; }
    if (S.uitleg) { S.uitleg.t -= dt; if (S.uitleg.t <= 0) S.uitleg = null; }
    if (S.teMaken === 0 && S.brokken.every(b => b.uit && b.x > W + 40)) eindeStelsel();
  }

  /* ---------- tekenen: brokken ---------- */
  function mixHex(a, b, f) {
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const A = p(a), B = p(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * f)).join(',') + ')';
  }
  const HOEK = { K: -Math.PI / 2, E: Math.PI * 5 / 6, V: Math.PI / 6 };
  function tekenBrokken(r) {
    const sel = gekozen();
    for (const b of S.brokken) {
      if (b.x < -60 || b.x > W + 60) continue;
      const x = b.x, y = brokY(b) + Math.sin(b.t * 2) * 2, R = b.fijn ? 26 : 32;
      const kleur = mixHex('#d8b07a', '#6b4423', b.droog);
      if (!r) { g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(x + 4, y + R * 0.8, R, 6, 0, 0, 7); g.fill(); }
      g.fillStyle = kleur;
      if (b.fijn) { for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(x + Math.cos(i * 1.05 + 0.4) * R * 0.5, y + Math.sin(i * 1.05 + 0.4) * R * 0.5, R * 0.48, 0, 7); g.fill(); } }
      else { g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); }
      if (!r) { g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(x - R * 0.35, y - R * 0.35, R * 0.35, 0, 7); g.fill(); }
      if (b.vezel) {
        g.strokeStyle = '#2e7d32'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(x - 10, y + 4); g.quadraticCurveTo(x, y - 6, x + 10, y + 6); g.stroke();
      }
      DELEN.forEach(d => {
        const n = b.hoev[d]; if (n <= 0) return;
        const px = x + Math.cos(HOEK[d]) * 16, py = y + Math.sin(HOEK[d]) * 16, kl = D.delen[d].kleur;
        g.fillStyle = kl;
        if (b.st[d] >= 2) {
          for (let i = 0; i < n + 1; i++) {
            const qx = px + Math.cos(i * 2.3) * 6, qy = py + Math.sin(i * 2.3) * 6;
            if (d === 'K') zeshoek(qx, qy, 3.5); else if (d === 'E') { g.beginPath(); g.arc(qx, qy, 3, 0, 7); g.fill(); } else g.fillRect(qx - 5, qy - 1.5, 10, 3);
          }
        } else if (b.st[d] === 1 || (d === 'V' && b.emul)) {
          for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(px + Math.cos(i * 2.1) * 5, py + Math.sin(i * 2.1) * 5, 2.5 + n, 0, 7); g.fill(); }
        } else { g.beginPath(); g.arc(px, py, 5 + 2 * n, 0, 7); g.fill(); }
      });
      if (b.bact) { g.fillStyle = '#b5e655'; g.strokeStyle = '#12040a'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x + R * 0.9, y + R * 0.5, 9, 5, 0.6, 0, 7); g.fill(); g.stroke(); }
      if (b === sel) {
        g.strokeStyle = '#fff'; g.lineWidth = r ? 4 : 3;
        if (!r) { g.shadowColor = '#3ee8ff'; g.shadowBlur = 14; }
        g.beginPath(); g.arc(x, y, R + 9, 0, 7); g.stroke(); g.shadowBlur = 0;
      }
    }
    // uitgang
    const ux = LENGTE - S.cam;
    if (ux < W + 20) {
      const bb = buis(LENGTE, S.t);
      for (let k = 0; k * 14 < bb.w * 2; k++) for (let j = 0; j < 2; j++) {
        g.fillStyle = (k + j) % 2 ? '#12040a' : '#fff'; g.fillRect(ux + j * 14, bb.m - bb.w + k * 14, 14, Math.min(14, bb.m + bb.w - (bb.m - bb.w + k * 14)));
      }
    }
  }
  function tekenBrokLabels(r) {
    const sel = gekozen();
    g.textAlign = 'center';
    for (const b of S.brokken) {
      if (b.x < -60 || b.x > W + 60) continue;
      const y = brokY(b), R = b.fijn ? 26 : 32;
      g.font = r ? '8px "Press Start 2P", monospace' : '700 14px "Atkinson Hyperlegible", sans-serif';
      if (!r) { g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.85)'; g.strokeText(b.naam, b.x, y - R - 12); }
      g.fillStyle = b === sel ? '#ffe14d' : '#ecf3ff'; g.fillText((b === sel ? '▼ ' : '') + b.naam, b.x, y - R - 12);
      g.font = r ? '7px "Press Start 2P", monospace' : '700 11px "Atkinson Hyperlegible", sans-serif';
      DELEN.forEach(d => { if (b.hoev[d] > 0 && b.st[d] === 0 && !(d === 'V' && b.emul)) { g.fillStyle = '#12040a'; g.fillText(d, b.x + Math.cos(HOEK[d]) * 16, y + Math.sin(HOEK[d]) * 16 + 4); } });
    }
  }
  function tekenBalkStelsel(zi) {
    g.fillStyle = 'rgba(7,6,15,.86)'; g.fillRect(0, 0, W, 46);
    g.textAlign = 'left'; g.font = F(14); g.fillStyle = '#ffe14d';
    g.fillText(retro() ? ZONES[zi].naam.toUpperCase() : ZONES[zi].naam, 12, 29);
    const bx = 330, bw = 300, f = Math.min(1, (S.cam + W / 2) / LENGTE);
    ZONES.forEach(z => { g.fillStyle = z.wand; g.fillRect(bx + bw * z.begin / LENGTE, 18, bw * z.lengte / LENGTE - 2, 10); });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(bx + bw * f, 23, 7, 0, 7); g.fill();
    g.font = F(13); g.fillStyle = '#9dffb8';
    g.fillText('opgenomen ' + S.opg + '/' + S.totaal, 660, 29);
    g.textAlign = 'right'; g.fillStyle = '#ecf3ff';
    g.fillText(String(Math.round(S.score)).padStart(6, '0'), W - 10, 42);
    if (S.uitleg) {
      g.globalAlpha = Math.min(1, S.uitleg.t * 2);
      g.fillStyle = 'rgba(7,6,15,.88)'; g.fillRect(0, 46, W, 36);   // onder de balk: onderaan staan op een telefoon de knoppen
      g.textAlign = 'center'; g.fillStyle = S.uitleg.kleur; g.font = F(retro() ? 11 : 14);
      g.fillText(S.uitleg.tekst, W / 2, 70, W - 20);
      g.globalAlpha = 1;
    }
    g.textAlign = 'center';
  }

  function eindeStelsel() {
    if (fase !== 'spel') return;
    const score = Math.round(S.score), pct = S.totaal ? S.opg / S.totaal : 0;
    const sterren = pct >= 0.85 ? 3 : pct >= 0.65 ? 2 : pct >= 0.4 ? 1 : 0;
    $('eindBeeld').innerHTML = finishBeeld();
    $('eindTitel').textContent = 'MAALTIJD VERTEERD!';
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindTekst').textContent = `Je nam ${S.opg} van de ${S.totaal} voedingsstoffen op (${Math.round(pct * 100)}%). Score: ${score}. ${sterren}/3 sterren.`;
    $('eindOpname').textContent = `In het bloed: ${S.opgenomen.bloed} (glucose en aminozuren). In de lymfe: ${S.opgenomen.lymfe} (vetzuren en glycerol). ` +
      `Niet opgenomen: ${S.onverteerd}; dat werd samen met de vezels ontlasting. Bacteriën gedood: ${S.bactDood}.`;
    if (S.oefenstart) $('eindOpname').textContent += ' Je begon halverwege: deze score telt niet mee voor records.';
    const sb = SH.lees('doorgeslikt_sterren', 0);
    if (!S.oefenstart && sterren > sb) SH.bewaar('doorgeslikt_sterren', sterren);
    $('eindRecord').hidden = S.oefenstart || !SH.isRecord(recordSleutel(), score);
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
    if (fase === 'spel' && stelsel()) {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(k)) e.preventDefault();
      if (!e.repeat) {
        if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'a' || k === 'w') kiesVolgende(-1);
        if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'd' || k === 's') kiesVolgende(1);
        if (/^[1-5]$/.test(k)) zetIn(+k - 1);
      }
      if (k === 'Enter' && S.banner) S.banner.t = Math.min(S.banner.t, 0.4);
    } else if (fase === 'spel') {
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
  c.addEventListener('pointerdown', e => {
    if (fase !== 'spel') return;
    if (stelsel()) { const q = naarSpel(e); kiesBij(q.x, q.y); return; }
    c.setPointerCapture(e.pointerId); aanraak = naarSpel(e);
  });
  c.addEventListener('pointermove', e => { if (aanraak) aanraak = naarSpel(e); });
  ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { aanraak = null; }));

  document.querySelectorAll('.schild').forEach(b => b.addEventListener('click', () => schakel(b.dataset.deel)));
  document.querySelectorAll('.middel').forEach(b => b.addEventListener('click', () => { zetIn(+b.dataset.m); c.focus(); }));
  document.querySelectorAll('[data-modus]').forEach(b => b.onclick = () => { inst.modus = b.dataset.modus; bewaarInst(); vulMenu(); });
  $('knopPauze').onclick = pauze;
  $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('start').onclick = start;
  $('opnieuw').onclick = start;
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('vraagSla').onclick = () => einde(false);
  $('bewaar').onclick = () => {
    SH.voegToe(recordSleutel(), $('letters').value || 'AAA', S.eindScore);
    $('bewaar').disabled = true; $('eindRecord').hidden = true; meld('Record bewaard.');
  };
  document.querySelectorAll('[data-stand]').forEach(b => b.onclick = () => { inst.stand = b.dataset.stand; bewaarInst(); vulMenu(); });
  document.querySelectorAll('[data-look]').forEach(b => b.onclick = () => { inst.look = b.dataset.look; bewaarInst(); vulMenu(); });
  document.querySelectorAll('[data-niveau]').forEach(b => b.onclick = () => { inst.niveau = b.dataset.niveau; bewaarInst(); vulMenu(); });

  /* ---------- schermgrootte ---------- */
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }

  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
