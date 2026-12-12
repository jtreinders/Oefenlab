/* Bloedbaan-Pac — verborgen arcadespel in de Speelhal van Oefenlab.
   Jij bent een rode bloedcel. Haal zuurstof op in de longen en breng die naar de organen die erom vragen.
   Bacteriën zitten achter je aan; een witte bloedcel laat je ze opruimen (afweer).
   Alleen localStorage (prefix bloedbaanpac_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, VRAGEN = window.BP_VRAGEN || [];
  const W = 960, H = 540, VAK = 40, OX = 60, OY = 50;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const RUSTIG_BEELD = SH.minderBeweging();
  const OPSLAG = 'bloedbaanpac_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {} }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);

  /* # wand · . voedingsstof · o witte bloedcel · L longen · H hart (start) · G bacteriën · B hersenen · N nieren · S spieren · D darmen */
  const KAART = [
    '#####################',
    '#B.......#L#.......N#',
    '#.##.###.#L#.###.##.#',
    '#o##.###.....###.##o#',
    '#....#...###...#....#',
    '####.#.##GGG##.#.####',
    '    ...#.....#...    ',
    '####.#.#######.#.####',
    '#........#H#........#',
    '#o##.###.#.#.###.##o#',
    '#S.................D#',
    '#####################'
  ];
  const KOL = KAART[0].length, RIJ = KAART.length;
  const ORGANEN = {
    B: { naam: 'hersenen', kleur: '#f5a3c7', weetje: 'De hersenen gebruiken veel zuurstof: ongeveer een vijfde van alles wat je inademt.' },
    N: { naam: 'nieren', kleur: '#c26a5a', weetje: 'De nieren filteren je bloed. Ook daarvoor is zuurstof nodig.' },
    S: { naam: 'spieren', kleur: '#e0565b', weetje: 'Spieren gebruiken zuurstof voor de verbranding van glucose. Bij sporten nog meer!' },
    D: { naam: 'darmen', kleur: '#e7a35c', weetje: 'In de darmen nemen bloedvaten voedingsstoffen op. De darmwand heeft zelf ook zuurstof nodig.' }
  };
  const LEVELS = [
    { naam: 'Rustig bloed', bacterien: 2, v: 4.6, vb: 3.4, doel: 6 },
    { naam: 'Infectie', bacterien: 3, v: 4.8, vb: 3.9, doel: 8 },
    { naam: 'Koorts', bacterien: 4, v: 5.0, vb: 4.5, doel: 10 }
  ];
  const RICHT = { links: [-1, 0], rechts: [1, 0], boven: [0, -1], onder: [0, 1] };
  const tegel = (x, y) => (KAART[y] || '')[((x % KOL) + KOL) % KOL] || '#';
  const vrij = (x, y, spook) => { const t = tegel(x, y); return t !== '#' && (spook || t !== 'G'); };

  let S = null, fase = 'menu';

  function nieuwLevel(i) {
    const L = LEVELS[i], stippen = new Set(), witte = new Set();
    let start = null; const huis = [];
    KAART.forEach((r, y) => [...r].forEach((t, x) => {
      if (t === '.') stippen.add(x + ',' + y); if (t === 'o') witte.add(x + ',' + y);
      if (t === 'H') start = [x, y]; if (t === 'G') huis.push([x, y]);
    }));
    S = { i, L, stippen, witte, start, huis, t: 0, score: 0, levens: 3, geleverd: 0, zuurstof: 0, bang: 0, herkansing: false, tekst: [], klaar: false,
      vraag: {}, vraagKlok: 0, p: null, bact: [] };
    plaats();
    ['B', 'S'].forEach(o => S.vraag[o] = true);
    info(L.naam, 'Haal zuurstof in de longen (bovenin, midden). Breng het naar een orgaan met een knipperend O₂-teken.', 'Zuurstofrijk bloed is felrood, zuurstofarm bloed donkerrood.');
  }
  function plaats() {
    S.p = { x: S.start[0], y: S.start[1], fx: S.start[0], fy: S.start[1], r: [0, 0], wil: [0, 1], v: S.L.v };
    S.bact = [];
    for (let k = 0; k < S.L.bacterien; k++) {
      const [x, y] = S.huis[k % S.huis.length];
      S.bact.push({ x, y, fx: x, fy: y, r: [0, 1], v: S.L.vb, wacht: 1 + k * 2.5, kleur: ['#7bd88f', '#a3e635', '#5eead4', '#bef264'][k], slim: k });
    }
  }

  /* ---------- beweging op het raster ---------- */
  function stapVoor(o, dt, kies) {
    // o.fx/fy = echte plek; o.x/o.y = vak waar we naartoe gaan
    const dx = o.x - o.fx, dy = o.y - o.fy, d = Math.hypot(dx, dy), stap = o.v * dt;
    if (d > stap) { o.fx += dx / d * stap; o.fy += dy / d * stap; return; }
    o.fx = o.x; o.fy = o.y;
    if (o.x < 0) { o.x = KOL - 1; o.fx = KOL - 1; } else if (o.x >= KOL) { o.x = 0; o.fx = 0; }
    const r = kies(o);
    if (r) { o.r = r; o.x += r[0]; o.y += r[1]; }
  }
  function kiesSpeler(o) {
    if (o.wil && vrij(o.x + o.wil[0], o.y + o.wil[1])) return o.wil;
    if (vrij(o.x + o.r[0], o.y + o.r[1])) return o.r;
    return null;
  }
  function kiesBacterie(b) {
    const p = S.p, opties = Object.values(RICHT).filter(r => vrij(b.x + r[0], b.y + r[1], true) && !(r[0] === -b.r[0] && r[1] === -b.r[1]));
    if (!opties.length) return [-b.r[0], -b.r[1]];
    const inHuis = tegel(b.x, b.y) === 'G';
    let doel = [p.x, p.y];
    if (inHuis) doel = [10, 6];
    else if (S.bang > 0) return opties[(Math.random() * opties.length) | 0];
    else if (b.slim === 1) doel = [p.x + p.r[0] * 4, p.y + p.r[1] * 4];
    else if (b.slim >= 2 && Math.random() < 0.35) return opties[(Math.random() * opties.length) | 0];
    opties.sort((a, c2) => Math.hypot(b.x + a[0] - doel[0], b.y + a[1] - doel[1]) - Math.hypot(b.x + c2[0] - doel[0], b.y + c2[1] - doel[1]));
    return opties[0];
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    const p = S.p;
    stapVoor(p, dt, kiesSpeler);
    const k = Math.round(p.fx) + ',' + Math.round(p.fy), t = tegel(Math.round(p.fx), Math.round(p.fy));
    if (S.stippen.delete(k)) S.score += 10;
    if (S.witte.delete(k)) { S.bang = 7; S.score += 50; zweef('Witte bloedcel! Ruim de bacteriën op', p.fx, p.fy, '#ffffff'); meldt('Witte bloedcellen ruimen bacteriën op: dat is je afweer.'); }
    if (t === 'L' && S.zuurstof < 3) { S.zuurstof = 3; zweef('O₂ opgenomen: zuurstofrijk!', p.fx, p.fy, '#ff6b6b'); meldt('In de longen neemt het hemoglobine in je rode bloedcel zuurstof op.'); }
    if (ORGANEN[t] && S.vraag[t] && S.zuurstof > 0) {
      S.zuurstof--; S.vraag[t] = false; S.geleverd++; S.score += 200;
      zweef('O₂ afgeleverd bij de ' + ORGANEN[t].naam + '! +200', p.fx, p.fy, '#ffe14d');
      info(ORGANEN[t].naam, ORGANEN[t].weetje, S.zuurstof ? 'Je hebt nog ' + S.zuurstof + '× zuurstof.' : 'Je bent nu zuurstofarm (donkerrood): terug naar de longen!');
      S.vraagKlok = 2.5;
      if (S.geleverd >= S.L.doel) return levelKlaar();
    }
    S.vraagKlok -= dt;
    const open = Object.keys(ORGANEN).filter(o => S.vraag[o]);
    if (S.vraagKlok <= 0 && open.length < 2) {
      const kandidaten = Object.keys(ORGANEN).filter(o => !S.vraag[o]);
      S.vraag[kandidaten[(Math.random() * kandidaten.length) | 0]] = true; S.vraagKlok = 4;
    }
    if (!S.stippen.size) { S.score += 1000; zweef('Alle voedingsstoffen opgehaald! +1000', 10, 6, '#5dff8f'); KAART.forEach((r, y) => [...r].forEach((tt, x) => { if (tt === '.') S.stippen.add(x + ',' + y); })); }
    S.bang = Math.max(0, S.bang - dt);
    for (const b of S.bact) {
      if (b.wacht > 0) { b.wacht -= dt; continue; }
      b.v = S.bang > 0 ? S.L.vb * 0.55 : S.L.vb;
      stapVoor(b, dt, kiesBacterie);
      if (Math.hypot(b.fx - p.fx, b.fy - p.fy) < 0.6) {
        if (S.bang > 0) { S.score += 300; zweef('Opgeruimd! +300', b.fx, b.fy, '#ffffff'); const [hx, hy] = S.huis[1]; Object.assign(b, { x: hx, y: hy, fx: hx, fy: hy, wacht: 3 }); }
        else return geraakt();
      }
    }
    S.tekst.forEach(t2 => { t2.t -= dt; t2.y -= 0.6 * dt; }); S.tekst = S.tekst.filter(t2 => t2.t > 0);
  }
  function geraakt() {
    S.levens--;
    if (S.levens <= 0) return gameOver();
    zweef('Geïnfecteerd! Nog ' + S.levens + ' levens', S.p.fx, S.p.fy, '#ff8a8a');
    plaats();
  }
  const zweef = (tekst, x, y, kleur) => S.tekst.push({ tekst, x, y, kleur, t: 2 });
  const meldt = t => { $('melding').textContent = t; };

  /* ---------- tekenen ---------- */
  const px = x => OX + x * VAK + VAK / 2, py = y => OY + y * VAK + VAK / 2;
  function teken() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#1a0710'; g.fillRect(0, 0, W, H);
    // bloedvaten: holte met een gloeiende wand
    for (let y = 0; y < RIJ; y++) for (let x = 0; x < KOL; x++) {
      if (tegel(x, y) === '#') continue;
      g.fillStyle = y < 6 ? '#5a1426' : '#3b1d4f';       // boven: rijker aan zuurstof, onder: armer
      g.fillRect(OX + x * VAK, OY + y * VAK, VAK, VAK);
    }
    g.strokeStyle = '#ff4f6d'; g.lineWidth = 2;
    for (let y = 0; y < RIJ; y++) for (let x = 0; x < KOL; x++) {
      if (tegel(x, y) === '#') continue;
      const X = OX + x * VAK, Y = OY + y * VAK;
      if (tegel(x, y - 1) === '#') { g.beginPath(); g.moveTo(X, Y); g.lineTo(X + VAK, Y); g.stroke(); }
      if (tegel(x, y + 1) === '#') { g.beginPath(); g.moveTo(X, Y + VAK); g.lineTo(X + VAK, Y + VAK); g.stroke(); }
      if (tegel(x - 1, y) === '#' && x > 0) { g.beginPath(); g.moveTo(X, Y); g.lineTo(X, Y + VAK); g.stroke(); }
      if (tegel(x + 1, y) === '#' && x < KOL - 1) { g.beginPath(); g.moveTo(X + VAK, Y); g.lineTo(X + VAK, Y + VAK); g.stroke(); }
    }
    // longen, hart en organen
    g.textAlign = 'center';
    KAART.forEach((r, y) => [...r].forEach((t, x) => {
      if (t === 'L' && y === 1) { g.fillStyle = '#7fb8ff'; g.beginPath(); g.ellipse(px(x) - 34, py(y) + 18, 22, 32, 0.2, 0, 7); g.ellipse(px(x) + 34, py(y) + 18, 22, 32, -0.2, 0, 7); g.fill(); label('longen', px(x), py(y) - 26, '#bfe0ff'); }
      if (t === 'L') { g.fillStyle = 'rgba(160,210,255,.8)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(px(x) - 8 + k * 8, py(y) + Math.sin(S.t * 3 + k) * 5, 4, 0, 7); g.fill(); } }
      if (t === 'H') { g.fillStyle = '#c8102e'; hart(px(x), py(y) + 2, 13); label('hart', px(x), py(y) + 34, '#ffb3c0'); }
      if (ORGANEN[t]) {
        const O = ORGANEN[t]; g.fillStyle = O.kleur; g.beginPath(); g.roundRect(px(x) - 17, py(y) - 17, 34, 34, 9); g.fill();
        label(O.naam, px(x) + (x < 10 ? 34 : -34), py(y) + (y < 6 ? -24 : 34), '#fff');
        if (S.vraag[t]) {
          const knip = RUSTIG_BEELD ? 1 : 0.6 + 0.4 * Math.sin(S.t * 4);
          g.globalAlpha = knip; g.fillStyle = '#ffe14d'; g.font = '700 15px "Atkinson Hyperlegible", sans-serif'; g.fillText('O₂?', px(x), py(y) + 5); g.globalAlpha = 1;
        }
      }
    }));
    // voedingsstoffen en witte bloedcellen
    g.fillStyle = '#ffd23f';
    S.stippen.forEach(k => { const [x, y] = k.split(',').map(Number); g.beginPath(); g.arc(px(x), py(y), 3, 0, 7); g.fill(); });
    S.witte.forEach(k => { const [x, y] = k.split(',').map(Number); g.fillStyle = '#f5f5ff'; g.beginPath(); g.arc(px(x), py(y), 10, 0, 7); g.fill(); g.fillStyle = '#9a8fd6'; g.beginPath(); g.arc(px(x) - 2, py(y) - 1, 4, 0, 7); g.fill(); });
    // bacteriën
    for (const b of S.bact) {
      const X = OX + b.fx * VAK + VAK / 2, Y = OY + b.fy * VAK + VAK / 2;
      g.fillStyle = S.bang > 0 ? '#4b6bff' : b.kleur;
      g.beginPath(); g.roundRect(X - 15, Y - 10, 30, 20, 10); g.fill();
      g.strokeStyle = S.bang > 0 ? '#a9b8ff' : '#2f6b3a'; g.lineWidth = 2;
      for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(X + k * 8, Y + 10); g.lineTo(X + k * 8 + Math.sin(S.t * 8 + k) * 3, Y + 17); g.stroke(); }
      g.fillStyle = '#fff'; g.beginPath(); g.arc(X - 5, Y - 2, 4, 0, 7); g.arc(X + 5, Y - 2, 4, 0, 7); g.fill();
      g.fillStyle = '#07060f'; g.beginPath(); g.arc(X - 5 + b.r[0] * 2, Y - 2 + b.r[1] * 2, 2, 0, 7); g.arc(X + 5 + b.r[0] * 2, Y - 2 + b.r[1] * 2, 2, 0, 7); g.fill();
    }
    // speler: rode bloedcel (in het midden lichter: dubbelholle schijf)
    const p = S.p, X = OX + p.fx * VAK + VAK / 2, Y = OY + p.fy * VAK + VAK / 2, rijk = S.zuurstof > 0;
    g.fillStyle = rijk ? '#ff2d3d' : '#7a1a33'; g.beginPath(); g.arc(X, Y, 15, 0, 7); g.fill();
    g.fillStyle = rijk ? '#ff8a8f' : '#a8455d'; g.beginPath(); g.arc(X, Y, 7, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 18, 0, 7); g.stroke();
    for (let k = 0; k < S.zuurstof; k++) { g.fillStyle = '#bfe0ff'; g.beginPath(); g.arc(X - 12 + k * 12, Y - 24, 5, 0, 7); g.fill(); }
    // teksten en balk
    g.font = '700 16px "Atkinson Hyperlegible", sans-serif';
    for (const t of S.tekst) { const x = Math.min(W - 170, Math.max(170, px(t.x))); g.globalAlpha = Math.min(1, t.t); g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(t.tekst, x, py(t.y) - 22); g.fillStyle = t.kleur; g.fillText(t.tekst, x, py(t.y) - 22); }
    g.globalAlpha = 1;
    g.fillStyle = 'rgba(7,6,15,.9)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace';
    g.fillStyle = '#ffe14d'; g.fillText(S.L.naam.toUpperCase(), 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 270, 26);
    g.fillStyle = '#ff6b9a'; g.fillText('♥ ' + S.levens, 430, 26);
    g.fillStyle = '#bfe0ff'; g.fillText('O₂ ' + S.geleverd + '/' + S.L.doel, 530, 26);
    g.fillStyle = rijk ? '#ff6b6b' : '#a8455d'; g.textAlign = 'right'; g.fillText(rijk ? 'ZUURSTOFRIJK' : 'ZUURSTOFARM', W - 12, 26);
  }
  function label(t, x, y, kleur) { g.font = '700 13px "Atkinson Hyperlegible", sans-serif'; g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kleur; g.fillText(t, x, y); }
  function hart(x, y, r) { g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.6, y - r * 1.4, x, y - r * 0.5); g.bezierCurveTo(x + r * 0.6, y - r * 1.4, x + r * 1.6, y - r * 0.2, x, y + r); g.fill(); }

  /* ---------- einde ---------- */
  function levelKlaar() {
    S.klaar = true;
    const sterren = 1 + (S.levens === 3 ? 1 : 0) + (S.t < 90 ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    eind('ORGANEN VOORZIEN!', `Je bracht ${S.geleverd}× zuurstof naar de organen in ${Math.round(S.t)} s. Score: ${S.score}.`, sterren, true);
  }
  function gameOver() {
    if (!S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('GEÏNFECTEERD', `De bacteriën waren te snel. Je bracht ${S.geleverd}× zuurstof weg. Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekst, sterren, gehaald) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekst;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = 'Sterren: level gehaald · geen leven kwijt · binnen 90 seconden.';
    $('volgende').hidden = !(gehaald && S.i + 1 < LEVELS.length);
    S.eindScore = S.score; $('eindRecord').hidden = !SH.isRecord('bloedbaan-pac', S.score);
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); $('melding').textContent = titel + '. ' + tekst;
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
        if (i === v.a) { $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || ''); setTimeout(() => { S.levens = 1; plaats(); toon('spel'); }, 1600); }
        else { $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || ''); $('vraagSla').textContent = 'Verder'; }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('GEÏNFECTEERD', `De bacteriën waren te snel. Score: ${S.score}.`, 0, false); };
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
  function info(kop, tekst, tip) {
    $('info').innerHTML = '<b>' + kop.toUpperCase() + '</b>' + tekst + (tip ? '<span class="tip">▶ ' + tip + '</span>' : '');
    $('melding').textContent = kop + '. ' + tekst + (tip ? ' ' + tip : ''); pas();
  }
  function vulMenu() {
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('bloedbaan-pac');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
  }
  function start(i) { SH.groot(); vg.level = i; bewaarVg(); nieuwLevel(i); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  const wil = r => { if (S && fase === 'spel') S.p.wil = RICHT[r]; };
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    const r = { ArrowLeft: 'links', ArrowRight: 'rechts', ArrowUp: 'boven', ArrowDown: 'onder', a: 'links', d: 'rechts', w: 'boven', s: 'onder' }[e.key];
    if (r && fase === 'spel') { e.preventDefault(); wil(r); }
    if (e.key === 'p' || e.key === 'P') pauze();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  document.querySelectorAll('[data-richting]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); wil(b.dataset.richting); }));
  let veeg = null;
  c.addEventListener('pointerdown', e => { veeg = { x: e.clientX, y: e.clientY }; });
  c.addEventListener('pointerup', e => {
    if (!veeg) return; const dx = e.clientX - veeg.x, dy = e.clientY - veeg.y; veeg = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    wil(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'rechts' : 'links') : (dy > 0 ? 'onder' : 'boven'));
  });
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('bloedbaan-pac', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(); else { g.fillStyle = '#1a0710'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
