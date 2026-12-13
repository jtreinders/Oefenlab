/* Elementenbreker — verborgen arcadespel in de Speelhal van Oefenlab (breakout in de stijl van Arkanoid).
   Level 1: het periodiek systeem (periode 1 t/m 5). Kleur per groep, edelgassen zijn hard (3 keer raken).
   Een hele groep leeg = bonus. Klassieke power-ups met een scheikundig jasje.
   Alleen localStorage (prefix elementenbreker_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.EB_VRAGEN || [];
  const W = 960, H = 540;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'elementenbreker_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);

  /* ---------- elementen (Z 1 t/m 54) ---------- */
  const SOORT = {
    alkali:   { naam: 'alkalimetaal',     groep: 'alkalimetalen',       kleur: '#ff5a6e' },
    aardalk:  { naam: 'aardalkalimetaal', groep: 'aardalkalimetalen',   kleur: '#ff9b3d' },
    overgang: { naam: 'overgangsmetaal',  groep: 'overgangsmetalen',    kleur: '#f2c94c' },
    metaal:   { naam: 'metaal',           groep: 'overige metalen',     kleur: '#9fb3c8' },
    halfmet:  { naam: 'halfmetaal',       groep: 'halfmetalen',         kleur: '#4fd1a5' },
    nietmet:  { naam: 'niet-metaal',      groep: 'niet-metalen',        kleur: '#3ee8ff' },
    halogeen: { naam: 'halogeen',         groep: 'halogenen',           kleur: '#b38cff' },
    edelgas:  { naam: 'edelgas',          groep: 'edelgassen',          kleur: '#ff4fd8' }
  };
  const EL = ('H waterstof nietmet|He helium edelgas|Li lithium alkali|Be beryllium aardalk|B boor halfmet|C koolstof nietmet|N stikstof nietmet|O zuurstof nietmet|F fluor halogeen|Ne neon edelgas|' +
    'Na natrium alkali|Mg magnesium aardalk|Al aluminium metaal|Si silicium halfmet|P fosfor nietmet|S zwavel nietmet|Cl chloor halogeen|Ar argon edelgas|' +
    'K kalium alkali|Ca calcium aardalk|Sc scandium overgang|Ti titaan overgang|V vanadium overgang|Cr chroom overgang|Mn mangaan overgang|Fe ijzer overgang|Co kobalt overgang|Ni nikkel overgang|Cu koper overgang|Zn zink overgang|Ga gallium metaal|Ge germanium halfmet|As arseen halfmet|Se seleen nietmet|Br broom halogeen|Kr krypton edelgas|' +
    'Rb rubidium alkali|Sr strontium aardalk|Y yttrium overgang|Zr zirkonium overgang|Nb niobium overgang|Mo molybdeen overgang|Tc technetium overgang|Ru ruthenium overgang|Rh rhodium overgang|Pd palladium overgang|Ag zilver overgang|Cd cadmium overgang|In indium metaal|Sn tin metaal|Sb antimoon halfmet|Te telluur halfmet|I jood halogeen|Xe xenon edelgas')
    .split('|').map((s, i) => { const [sym, naam, soort] = s.split(' '); return { z: i + 1, sym, naam, soort }; });
  /* Plaats in het periodiek systeem: [periode, groep]. */
  function plek(z) {
    if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
    if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8];
    if (z <= 18) return [3, z <= 12 ? z - 10 : z];
    if (z <= 36) return [4, z - 18];
    return [5, z - 36];
  }

  const VX = 30, BW = 50, BH = 34, VY = 64;   // veld: 18 kolommen van 50 px
  const LEVELS = [
    { naam: 'Periodiek systeem', uitleg: 'Breek alle elementen van periode 1 tot en met 5 weg. Kleur = soort element. Edelgassen zijn hard: drie keer raken.', snel: 360 }
  ];

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud();

  function nieuwLevel(i) {
    const L = LEVELS[i];
    const stenen = EL.map(e => {
      const [p, gr] = plek(e.z);
      return { e, x: VX + (gr - 1) * BW + 1, y: VY + (p - 1) * BH + 1, w: BW - 2, h: BH - 2, hp: e.soort === 'edelgas' ? 3 : 1, flits: 0, weg: false };
    });
    S = { i, L, t: 0, score: 0, levens: 3, stenen, ballen: [], caps: [], lasers: [], tekst: [], bat: { x: W / 2, w: vg.rustig ? 150 : 110, doel: W / 2 },
      macht: { plak: 0, laser: 0, breed: 0, koel: 0 }, groepKlaar: new Set(), klaar: false, verloren: false, herkansing: false,
      laatste: null, doorbraak: false, kogelKlok: 0, combo: 0 };
    nieuweBal(true);
    info(L.naam, L.uitleg, 'Spatie of LANCEER om de bal weg te schieten. Mik met de plek waar de bal je batje raakt.');
  }
  function nieuweBal(vast) {
    S.ballen = [{ x: S.bat.x, y: 488, vx: 0, vy: 0, vast: vast ? 0 : null, spoor: [] }];
  }
  const snelheid = () => (vg.rustig ? 260 : S.L.snel + Math.min(140, S.t * 1.2)) * (S.macht.koel > 0 ? 0.65 : 1);

  /* ---------- acties ---------- */
  function actie() {
    if (!S || fase !== 'spel') return;
    const vast = S.ballen.filter(b => b.vast != null);
    if (vast.length) { vast.forEach(b => { const a = -Math.PI / 2 + b.vast / (S.bat.w / 2) * 0.9 + (b.vast === 0 ? 0.25 : 0); b.vx = Math.cos(a); b.vy = Math.sin(a); b.vast = null; }); return; }
    if (S.macht.laser > 0 && S.kogelKlok <= 0) {
      S.lasers.push({ x: S.bat.x - S.bat.w / 2 + 10, y: 492 }, { x: S.bat.x + S.bat.w / 2 - 10, y: 492 }); S.kogelKlok = 0.28;
    }
  }

  const CAPS = [
    { k: 'U', naam: 'Uitzetten', uitleg: 'Warm metaal zet uit: je batje wordt breder.', kleur: '#5dff8f', kans: 5 },
    { k: 'P', naam: 'Plakken', uitleg: 'De bal plakt aan je batje. Spatie schiet hem weg.', kleur: '#3ee8ff', kans: 4 },
    { k: 'L', naam: 'Laser', uitleg: 'Fotonen! Spatie schiet laserstralen.', kleur: '#ff5a6e', kans: 3 },
    { k: 'S', naam: 'Splijting', uitleg: 'Kernsplijting: je bal splitst in drie.', kleur: '#ff9b3d', kans: 4 },
    { k: 'A', naam: 'Afkoelen', uitleg: 'Lagere temperatuur: deeltjes bewegen trager. De bal ook.', kleur: '#8fb3ff', kans: 4 },
    { k: '+', naam: 'Extra leven', uitleg: 'Een extra leven.', kleur: '#ff4fd8', kans: 1 },
    { k: 'D', naam: 'Doorbraak', uitleg: 'Rechts gaat een deur open. Rijd erdoor en het level is klaar.', kleur: '#ffe14d', kans: 1 }
  ];
  function misschienCapsule(st) {
    if (S.ballen.length > 1 || Math.random() > 0.2) return;
    let pool = CAPS.filter(cp => !(cp.k === 'D' && (S.doorbraak || over() > 0.4 * EL.length)));
    let som = pool.reduce((a, cp) => a + cp.kans, 0), r = Math.random() * som;
    const cp = pool.find(x => (r -= x.kans) < 0) || pool[0];
    S.caps.push({ cp, x: st.x + st.w / 2, y: st.y + st.h / 2, t: 0 });
  }
  function pakCapsule(cp) {
    zweef(cp.naam.toUpperCase() + '!', S.bat.x, 450, cp.kleur, 18);
    $('melding').textContent = cp.naam + '. ' + cp.uitleg;
    S.score += 100;
    if (cp.k !== 'P') S.macht.plak = 0;
    if (cp.k !== 'L') S.macht.laser = 0;
    if (cp.k === 'U') { S.macht.breed = 20; }
    if (cp.k === 'P') S.macht.plak = 20;
    if (cp.k === 'L') S.macht.laser = 15;
    if (cp.k === 'A') S.macht.koel = 12;
    if (cp.k === '+') S.levens = Math.min(6, S.levens + 1);
    if (cp.k === 'D') S.doorbraak = true;
    if (cp.k === 'S') {
      const b = S.ballen.find(x => x.vast == null) || S.ballen[0];
      if (b.vast != null) { b.vast = null; b.vx = 0.3; b.vy = -1; }
      const extra = [-0.5, 0.5].map(d => { const a = Math.atan2(b.vy, b.vx) + d; return { x: b.x, y: b.y, vx: Math.cos(a), vy: Math.sin(a), vast: null, spoor: [] }; });
      S.ballen.push(...extra);
    }
  }
  const over = () => S.stenen.filter(s => !s.weg).length;

  /* ---------- botsen ---------- */
  function raak(st, b) {
    st.hp--; st.flits = 0.25;
    const e = st.e, so = SOORT[e.soort];
    if (st.hp > 0) {
      zweef(`${e.sym}: edelgas, reageert bijna niet (${st.hp})`, st.x + st.w / 2, st.y + st.h + 14, so.kleur, 14);
      deel.knal(st.x + st.w / 2, st.y + st.h / 2, '#ffffff', 6, 90, 0.3, 2);
      S.score += 20; return;
    }
    st.weg = true; S.combo++;
    S.score += 50 + 10 * Math.min(10, S.combo) + (e.soort === 'edelgas' ? 100 : 0);
    S.laatste = { e, t: 3 };
    deel.knal(st.x + st.w / 2, st.y + st.h / 2, so.kleur, 18, 200, 0.7, 3, 120);
    schud.start(3, 0.12);
    zweef(e.naam, st.x + st.w / 2, st.y + st.h / 2, so.kleur, 15);
    $('melding').textContent = `${e.sym}, ${e.naam}, atoomnummer ${e.z}, ${so.naam}.`;
    misschienCapsule(st);
    // hele groep weg?
    if (!S.groepKlaar.has(e.soort) && S.stenen.every(s => s.e.soort !== e.soort || s.weg)) {
      S.groepKlaar.add(e.soort); S.score += 1000;
      zweef(`Alle ${so.groep} weg! +1000`, W / 2, 300, so.kleur, 24);
      $('melding').textContent = `Alle ${so.groep} weg. Bonus 1000 punten.`;
      deel.knal(W / 2, 300, so.kleur, 50, 320, 1.2, 4);
    }
    if (over() === 0) levelKlaar();
  }
  function botsSteen(b, r) {
    for (const st of S.stenen) {
      if (st.weg) continue;
      const nx = Math.max(st.x, Math.min(b.x, st.x + st.w)), ny = Math.max(st.y, Math.min(b.y, st.y + st.h));
      const dx = b.x - nx, dy = b.y - ny;
      if (dx * dx + dy * dy > r * r) continue;
      // terugkaatsen langs de as met de kleinste overlap
      const ox = Math.min(b.x + r - st.x, st.x + st.w - (b.x - r)), oy = Math.min(b.y + r - st.y, st.y + st.h - (b.y - r));
      if (ox < oy) { b.vx = b.x < st.x + st.w / 2 ? -Math.abs(b.vx) : Math.abs(b.vx); }
      else { b.vy = b.y < st.y + st.h / 2 ? -Math.abs(b.vy) : Math.abs(b.vy); }
      raak(st, b);
      return true;
    }
    return false;
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    for (const k in S.macht) S.macht[k] = Math.max(0, S.macht[k] - dt);
    S.kogelKlok -= dt;
    const bat = S.bat, doelW = S.macht.breed > 0 ? 190 : vg.rustig ? 150 : 110;
    bat.w += (doelW - bat.w) * Math.min(1, dt * 8);
    if (toets.l) bat.doel -= 620 * dt;
    if (toets.r) bat.doel += 620 * dt;
    const maxX = S.doorbraak ? W + bat.w / 2 : VX + 900 - bat.w / 2;
    bat.doel = Math.max(VX + bat.w / 2, Math.min(maxX, bat.doel));
    bat.x += (bat.doel - bat.x) * Math.min(1, dt * 18);
    if (S.doorbraak && bat.x - bat.w / 2 > VX + 900 - 20) { S.score += 2000; return levelKlaar(true); }

    const v = snelheid(), r = 8;
    for (const b of S.ballen) {
      if (b.vast != null) { b.x = bat.x + b.vast; b.y = 492 - r; continue; }
      const stappen = Math.ceil(v * dt / 4);
      for (let k = 0; k < stappen; k++) {
        b.x += b.vx * v * dt / stappen; b.y += b.vy * v * dt / stappen;
        if (b.x < VX + r) { b.x = VX + r; b.vx = Math.abs(b.vx); }
        if (b.x > VX + 900 - r) { b.x = VX + 900 - r; b.vx = -Math.abs(b.vx); }
        if (b.y < 48 + r) { b.y = 48 + r; b.vy = Math.abs(b.vy); }
        // batje
        if (b.vy > 0 && b.y + r >= 492 && b.y + r <= 506 && Math.abs(b.x - bat.x) <= bat.w / 2 + r) {
          const rel = Math.max(-1, Math.min(1, (b.x - bat.x) / (bat.w / 2)));
          const a = -Math.PI / 2 + rel * 1.05;
          b.vx = Math.cos(a); b.vy = Math.sin(a); b.y = 492 - r; S.combo = 0;
          deel.knal(b.x, 494, '#ecf3ff', 5, 80, 0.3, 2);
          if (S.macht.plak > 0) { b.vast = b.x - bat.x; break; }
        }
        if (botsSteen(b, r)) break;
      }
      // voorkom te vlakke banen
      // voorkom te vlakke en te steile banen (anders blijft de bal eindeloos in één kolom stuiteren)
      if (b.vast == null) {
        if (Math.abs(b.vy) < 0.3) b.vy = b.vy < 0 ? -0.3 : 0.3;
        if (Math.abs(b.vx) < 0.2) b.vx = b.vx < 0 ? -0.2 : 0.2;
        const n = Math.hypot(b.vx, b.vy); b.vx /= n; b.vy /= n;
      }
      b.spoor.push([b.x, b.y]); if (b.spoor.length > 10) b.spoor.shift();
    }
    const voor = S.ballen.length;
    S.ballen = S.ballen.filter(b => b.y < H + 20);
    if (!S.ballen.length && voor) balKwijt();
    if (S.klaar) return;
    // capsules
    for (const cp of S.caps) { cp.y += 140 * dt; cp.t += dt; }
    S.caps = S.caps.filter(cp => {
      if (cp.y > 482 && cp.y < 512 && Math.abs(cp.x - bat.x) < bat.w / 2 + 18) { pakCapsule(cp.cp); return false; }
      return cp.y < H + 20;
    });
    // laser
    for (const l of S.lasers) {
      l.y -= 700 * dt;
      const st = S.stenen.find(s => !s.weg && l.x > s.x && l.x < s.x + s.w && l.y > s.y && l.y < s.y + s.h);
      if (st) { raak(st); l.weg = true; }
    }
    S.lasers = S.lasers.filter(l => !l.weg && l.y > 40);
    for (const s of S.stenen) s.flits = Math.max(0, s.flits - dt);
    if (S.laatste) { S.laatste.t -= dt; if (S.laatste.t <= 0) S.laatste = null; }
    S.tekst.forEach(t => { t.t -= dt; t.y -= 18 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
  }
  function balKwijt() {
    S.levens--; schud.start(8, 0.35);
    deel.knal(S.bat.x, 500, '#ff5a6e', 30, 220, 0.8, 3);
    S.macht = { plak: 0, laser: 0, breed: 0, koel: 0 }; S.caps = []; S.lasers = [];
    if (S.levens <= 0) return gameOver();
    zweef('Bal kwijt!', W / 2, 400, '#ff8a8a', 22);
    $('melding').textContent = 'Bal kwijt. Nog ' + S.levens + ' levens.';
    nieuweBal(true);
  }
  const zweef = (tekst, x, y, kl, px) => S.tekst.push({ tekst, x, y, kleur: kl, px: px || 15, t: 1.6 });

  /* ---------- tekenen ---------- */
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save();
    schud.toepassen(g, dt);
    M.achtergrond(g, W, H, S.t, '#0b0a24', '#04030c', '#b38cff');
    // raster op de achtergrond (periodiek systeem-vakjes)
    if (!M.isRetro()) {
      g.strokeStyle = 'rgba(120,110,200,.08)'; g.lineWidth = 1;
      for (let x = VX; x <= VX + 900; x += BW) { g.beginPath(); g.moveTo(x, 48); g.lineTo(x, 500); g.stroke(); }
    }
    // zijmuren
    g.fillStyle = M.isRetro() ? '#5f574f' : '#1c1a3a'; g.fillRect(0, 40, VX, H); g.fillRect(VX + 900, 40, W - VX - 900, H);
    if (S.doorbraak) {
      const a = 0.5 + 0.5 * Math.sin(S.t * 6);
      g.fillStyle = `rgba(255,225,77,${0.4 + a * 0.4})`; g.fillRect(VX + 900, 470, W - VX - 900, 50);
      M.gloed(g, VX + 915, 495, 50, '#ffe14d', 0.6);
      tekst('UIT →', VX + 870, 462, '#ffe14d', 14);
    }
    // stenen
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const st of S.stenen) {
      if (st.weg) continue;
      const so = SOORT[st.e.soort];
      let kl = so.kleur;
      if (st.e.soort === 'edelgas' && st.hp < 3) kl = M.mix(kl, -0.25 * (3 - st.hp));
      M.blok(g, st.x, st.y, st.w, st.h, st.flits > 0 ? '#ffffff' : kl, 5);
      g.fillStyle = '#0b0a1e'; g.font = '700 17px "Atkinson Hyperlegible", sans-serif';
      g.fillText(st.e.sym, st.x + st.w / 2, st.y + st.h / 2 + 2);
      g.font = '700 9px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'left';
      g.fillText(st.e.z, st.x + 3, st.y + 7); g.textAlign = 'center';
      if (st.e.soort === 'edelgas') for (let k = 0; k < st.hp; k++) { g.fillRect(st.x + st.w - 6 - k * 5, st.y + 4, 3, 3); }
    }
    g.textBaseline = 'alphabetic';
    // legenda onder de stenen (alleen soorten die nog over zijn)
    g.font = '700 13px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'left';
    Object.entries(SOORT).forEach(([k, so], i) => {
      const x = VX + 2 * BW + 12 + (i % 3) * 166, y = VY + BH + 18 + Math.floor(i / 3) * 21;
      g.globalAlpha = S.groepKlaar.has(k) ? 0.35 : 0.9;
      g.fillStyle = so.kleur; g.fillRect(x, y - 9, 12, 12);
      g.fillStyle = '#d9def0'; g.fillText(so.groep + (S.groepKlaar.has(k) ? ' ✓' : ''), x + 18, y + 2);
    });
    g.globalAlpha = 1;
    // capsules
    for (const cp of S.caps) {
      M.gloed(g, cp.x, cp.y, 30, cp.cp.kleur, 0.5);
      M.blok(g, cp.x - 18, cp.y - 9, 36, 18, cp.cp.kleur, 9);
      g.fillStyle = '#07060f'; g.font = '700 14px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(cp.cp.k, cp.x, cp.y + 1); g.textBaseline = 'alphabetic';
    }
    // lasers
    for (const l of S.lasers) { M.gloed(g, l.x, l.y, 16, '#ff5a6e', 0.7); g.fillStyle = '#ffd0d6'; g.fillRect(l.x - 1.5, l.y - 10, 3, 14); }
    // batje
    const bat = S.bat, bk = S.macht.laser > 0 ? '#ff5a6e' : S.macht.plak > 0 ? '#3ee8ff' : '#c9d3e2';
    M.gloed(g, bat.x, 498, bat.w * 0.7, bk, 0.35);
    M.blok(g, bat.x - bat.w / 2, 492, bat.w, 14, bk, 7);
    g.fillStyle = '#ff5a6e'; g.fillRect(bat.x - bat.w / 2 + 4, 495, 6, 8); g.fillRect(bat.x + bat.w / 2 - 10, 495, 6, 8);
    // ballen met spoor
    for (const b of S.ballen) {
      if (!M.isRetro()) b.spoor.forEach(([x, y], k) => { g.globalAlpha = k / b.spoor.length * 0.35; g.fillStyle = '#9fe9ff'; g.beginPath(); g.arc(x, y, 2 + k * 0.5, 0, 7); g.fill(); });
      g.globalAlpha = 1;
      M.gloed(g, b.x, b.y, 26, S.macht.koel > 0 ? '#8fb3ff' : '#9fe9ff', 0.7);
      M.bol(g, b.x, b.y, 8, '#e9f6ff');
    }
    deel.teken(g);
    // zwevende teksten
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t * 1.5); tekst(t.tekst, Math.max(120, Math.min(W - 120, t.x)), t.y, t.kleur, t.px); }
    g.globalAlpha = 1;
    // kaartje van het laatst gebroken element (in het lege vak van periode 1)
    if (S.laatste) {
      const e = S.laatste.e, so = SOORT[e.soort], x = W / 2 - 220, y = VY + 2;
      g.globalAlpha = Math.min(1, S.laatste.t * 2);
      g.fillStyle = 'rgba(10,9,30,.9)'; g.beginPath(); g.roundRect(x, y, 440, BH - 4, 8); g.fill();
      g.strokeStyle = so.kleur; g.lineWidth = 2; g.stroke();
      g.textBaseline = 'middle'; g.textAlign = 'left';
      g.fillStyle = so.kleur; g.font = '700 22px "Atkinson Hyperlegible", sans-serif'; g.fillText(e.sym, x + 14, y + 16);
      g.fillStyle = '#ecf3ff'; g.font = '700 17px "Atkinson Hyperlegible", sans-serif'; g.fillText(e.naam, x + 64, y + 16);
      g.fillStyle = '#b9c3dd'; g.font = '15px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'right'; g.fillText(`Z = ${e.z} · ${so.naam}`, x + 426, y + 16);
      g.textBaseline = 'alphabetic'; g.globalAlpha = 1;
    }
    M.vignet(g, W, H, 0.45);
    g.restore();
    // balk bovenin
    g.fillStyle = 'rgba(7,6,15,.92)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d'; g.fillText(S.L.naam.toUpperCase(), 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 360, 26);
    g.fillStyle = '#ff6b9a'; g.fillText('♥ ' + S.levens, 500, 26);
    const actief = [['U', 'breed'], ['P', 'plak'], ['L', 'laser'], ['A', 'koel']].filter(([, k]) => S.macht[k] > 0).map(([l, k]) => l + Math.ceil(S.macht[k]));
    g.textAlign = 'right'; g.fillStyle = '#5dff8f'; g.fillText(actief.join(' ') + '  ' + over() + ' over', W - 12, 26);
    M.naTeken(c);
  }
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px "Atkinson Hyperlegible", sans-serif';
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }

  /* ---------- einde ---------- */
  function levelKlaar(viaDeur) {
    if (S.klaar) return;
    S.klaar = true;
    const sterren = vg.rustig ? 1 : 1 + (S.levens >= 3 ? 1 : 0) + (S.t < 180 ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    eind(viaDeur ? 'DOORBRAAK!' : 'ALLES AFGEBROKEN!', `Klaar in ${Math.round(S.t)} s. Score: ${S.score}. Hele groepen leeg: ${S.groepKlaar.size} van 8.`, sterren, true);
  }
  function gameOver() {
    if (!S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('GAME OVER', `Nog ${over()} elementen over. Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekstE, sterren, gehaald) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = 'Sterren: gehaald · nog minstens 3 levens · binnen 3 minuten.';
    $('volgende').hidden = !(gehaald && S.i + 1 < LEVELS.length);
    S.eindScore = S.score; $('eindRecord').hidden = !(S.score > 0 && SH.isRecord('elementenbreker', S.score));
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); $('melding').textContent = titel + '. ' + tekstE;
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
        if (i === v.a) { $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || ''); setTimeout(() => { S.levens = 3; nieuweBal(true); toon('spel'); }, 1600); }
        else { $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || ''); $('vraagSla').textContent = 'Verder'; }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('GAME OVER', `Nog ${over()} elementen over. Score: ${S.score}.`, 0, false); };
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
    else { const f = $(naam).querySelector('.groot:not([hidden]), button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }
  function info(kop, tekstI, tip) {
    $('info').innerHTML = '<b>' + kop.toUpperCase() + '</b>' + tekstI + (tip ? '<span class="tip">▶ ' + tip + '</span>' : '');
    $('melding').textContent = kop + '. ' + tekstI; pas();
  }
  function vulMenu() {
    $('rustig').setAttribute('aria-pressed', String(vg.rustig));
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('elementenbreker');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.groot(); vg.level = Math.min(i, LEVELS.length - 1); bewaarVg(); nieuwLevel(vg.level); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  const toets = { l: false, r: false };
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    if (fase === 'spel') {
      if (e.key === ' ') { e.preventDefault(); actie(); }
      if (e.key === 'ArrowLeft' || e.key === 'a') { toets.l = true; e.preventDefault(); }
      if (e.key === 'ArrowRight' || e.key === 'd') { toets.r = true; e.preventDefault(); }
    }
    if (e.key === 'p' || e.key === 'P') pauze();
  });
  addEventListener('keyup', e => {
    if (e.key === 'ArrowLeft' || e.key === 'a') toets.l = false;
    if (e.key === 'ArrowRight' || e.key === 'd') toets.r = false;
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  // muis en vinger: het batje volgt
  function volg(e) {
    if (!S || fase !== 'spel') return;
    const r = c.getBoundingClientRect(); S.bat.doel = (e.clientX - r.left) / r.width * W;
  }
  c.addEventListener('pointermove', volg);
  c.addEventListener('pointerdown', e => { volg(e); actie(); });
  const vasthouden = (knop, k) => {
    knop.addEventListener('pointerdown', e => { e.preventDefault(); toets[k] = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => knop.addEventListener(t, () => { toets[k] = false; }));
  };
  vasthouden($('knopLinks'), 'l'); vasthouden($('knopRechts'), 'r');
  $('knopActie').addEventListener('pointerdown', e => { e.preventDefault(); actie(); });
  $('knopActie').addEventListener('keydown', e => { if (e.key === 'Enter') actie(); });
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('elementenbreker', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.033, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) { update(dt); deel.update(dt); }
    if (S) teken(dt); else { g.fillStyle = '#05040f'; g.fillRect(0, 0, W, H); }
    if (S) $('knopActie').textContent = S.ballen.some(b => b.vast != null) ? 'LANCEER' : S.macht.laser > 0 ? 'LASER' : '—';
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
  if (location.hash === '#test') window.__EB = () => S;
})();
