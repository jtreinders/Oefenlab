/* Bloedbaan-Pac — verborgen arcadespel in de Speelhal van Oefenlab.
   Jij bent een rode bloedcel. Volg de bloedsomloop in de goede volgorde:
   rechterhart → longen → linkerhart → orgaan → rechterhart. Alleen een hele ronde levert de grote punten op.
   Bacteriën zitten achter je aan. Een witte bloedcel (power-up) roept witte bloedcellen op: die ruimen de bacteriën op.
   Alleen localStorage (prefix bloedbaanpac_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.BP_VRAGEN || [];
  const W = 960, H = 540, VAK = 40, OX = 60, OY = 50;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  // Modern-only sprite sheets. The original drawing remains the fallback.
  const spr = {}, sprData = {"r": ["cel-r.webp", 0, 0, 88, 73], "w": ["cel-w.webp", 0, 0, 88, 88], "b": ["cel-b.webp", 0, 0, 88, 46]};
  Object.entries(sprData).forEach(([k,[url,...box]])=>{
    const im=new Image(); spr[k]=[im,...box]; im.src=url;
  });
  function tekenCel(k,x,y,mw,mh,opt) {
    const item=spr[k];
    if(M.isRetro() || !item || !item[0].naturalWidth) return false;
    const [im,sx,sy,sw,sh]=item, f=Math.min(mw/sw,mh/sh), w=sw*f,h=sh*f;
    g.save();
    if(opt && opt.filter) g.filter=opt.filter;
    g.drawImage(im,sx,sy,sw,sh,x-w/2,y-h/2,w,h);
    g.restore();
    return true;
  }
  // Visual only: coordinates, occupied tiles and destination tests are unchanged.
  const organPaths = {};
  function orgVorm(d, top, bottom, rand='#341326', width=1.1) {
    const path = organPaths[d] ||= new Path2D(d);
    const tint = g.createLinearGradient(-10,-16,11,15);
    tint.addColorStop(0,top); tint.addColorStop(1,bottom);
    g.fillStyle=tint; g.fill(path);
    if(width){ g.lineJoin='round'; g.strokeStyle=rand; g.lineWidth=width; g.stroke(path); }
  }
  function orgLijn(d,kleur,w=1.2) {
    g.strokeStyle=kleur; g.lineWidth=w; g.lineCap='round'; g.lineJoin='round';
    g.stroke(organPaths[d] ||= new Path2D(d));
  }
  function tekenOrgaan(t,x,y) {
    if(M.isRetro()) return false;
    g.save(); g.translate(x,y);
    if(t==='B') {
      orgVorm('M-3 -13 Q2 -17 7 -13 Q12 -13 13 -8 Q17 -5 15 0 Q16 6 10 8 Q9 12 4 11 L4 14 L0 14 L-2 8 Q-9 12 -13 7 Q-17 4 -14 -1 Q-16 -5 -12 -8 Q-9 -14 -3 -13Z','#ffb9cf','#ae4779');
      orgLijn('M-10 -6 Q-9 -10 -4 -9 Q0 -8 -2 -5 M3 -10 Q7 -11 9 -7 M-11 0 Q-8 -3 -5 -1 Q-3 1 -4 5 M0 -2 Q4 -7 8 -4 Q12 -3 11 1 M1 5 Q4 2 7 5 M9 7 Q13 5 13 3','#863650',1.45);
      orgLijn('M-11 -7 Q-8 -11 -5 -10 M3 -12 Q7 -13 9 -10','#ffdce4',1.3);
    } else if(t==='N') {
      for(const side of [-1,1]){
        g.save();g.scale(side,1);
        orgVorm('M7 -13 C14 -14 17 -8 16 -1 C16 8 11 13 7 11 C3 10 2 6 6 3 C9 1 9 -1 6 -3 C1 -6 3 -12 7 -13Z','#f47d6d','#983242');
        orgLijn('M11 -10 Q15 -8 14 -3','#ffc4a0',1.35);
        orgLijn('M6 4 Q3 7 3 11 L3 15','#ffc07d',1.65);
      g.restore();}
    } else if(t==='S') {
      g.rotate(-0.49);
      orgVorm('M-15 -4 L-9 -4 C-3 -11 4 -11 10 -5 L16 -4 L16 4 L10 5 C4 11 -3 11 -9 4 L-15 4Z','#ffd4ad','#bf6762');
      orgVorm('M-10 0 C-5 -11 5 -11 11 0 C5 10 -5 10 -10 0Z','#fa897d','#a3284a');
      orgLijn('M-7 0 Q0 -5 7 -1 M-4 4 Q2 5 6 2 M-4 -5 Q1 -7 5 -4','#ffb8a0',1.25);
    } else if(t==='D') {
      orgVorm('M-13 9 L-14 -7 Q-14 -13 -8 -13 L9 -13 Q14 -13 14 -7 L14 4 Q15 10 8 12 L3 16 L0 13 L3 8 Q4 6 9 5 L9 -7 L-9 -7 L-8 9Z','#ffb37d','#b45455');
      orgLijn('M-6 -4 L4 -4 Q8 -4 6 -1 L-3 -1 Q-7 -1 -6 2 L4 2 Q7 2 5 5 L-3 5 Q-7 5 -5 8 L0 8','#ffd6b1',2.2);
      orgLijn('M-11 -8 L-10 -4 M-11 0 L-10 4 M-5 -9 L-4 -12 M1 -9 L2 -12 M7 -9 L8 -12 M11 -4 L14 -3 M11 2 L14 3','#a9474d',1.1);
    }
    g.restore();return true;
  }
  function tekenLongen(x,y) {
    if(M.isRetro()) return false;
    for(const side of [-1,1]){
      g.save();g.translate(x+side*32,y);g.scale(side,1);
      orgVorm('M-14 -26 C-8 -35 2 -32 10 -20 C17 -9 24 11 24 20 C22 31 0 34 -13 27 Q-22 23 -19 13 L-13 2 Q-13 -2 -18 -6 Q-19 -16 -14 -26Z','#f498a2','#994773','#532641',2);
      orgLijn('M-19 -7 Q-9 -9 -4 -2 Q5 1 12 13 M-5 -2 Q-3 -10 4 -14 M2 3 Q-3 9 1 18 M8 8 L17 8','#ffd3a6',2.6);
      orgLijn('M-12 -22 Q-6 -28 0 -21 M-13 22 Q1 26 12 20','#ffb4bc',1.9);
      g.restore();
    }
    return true;
  }
  function tekenHartModern(x,y) {
    if(M.isRetro()) return false;
    g.save();g.translate(x,y);
    orgVorm('M-7 -17 Q-13 -29 -6 -32 Q0 -33 2 -24 Q11 -32 17 -26 L15 -18 Q27 -13 27 1 C26 15 16 24 7 30 Q3 32 0 30 C-8 25 -17 17 -22 8 Q-33 -10 -18 -19 Q-11 -23 -7 -17Z','#ff9285','#a52342','#410c2a',2);
    g.save();g.beginPath();g.rect(-35,-36,35,72);g.clip();
    orgVorm('M-7 -17 Q-13 -29 -6 -32 Q0 -33 2 -24 Q11 -32 17 -26 L15 -18 Q27 -13 27 1 C26 15 16 24 7 30 Q3 32 0 30 C-8 25 -17 17 -22 8 Q-33 -10 -18 -19 Q-11 -23 -7 -17Z','#c57bc3','#683260','#410c2a',2);
    g.restore();
    orgLijn('M0 -21 Q-4 -14 -2 -5 Q1 8 1 26','#58213b',2.1);
    orgLijn('M-18 -14 Q-11 -19 -8 -13 M-15 -3 Q-12 8 -4 14','#e9a1d6',1.6);
    orgLijn('M14 -14 Q23 -8 21 -1 M15 -6 Q14 6 10 12 L5 17 M11 9 L17 7','#ffc0a8',1.6);
    g.restore();return true;
  }
  const RUSTIG_BEELD = SH.minderBeweging();
  const OPSLAG = 'bloedbaanpac_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);

  /* # wand · . voedingsstof · o witte bloedcel (power-up) · L longen · r rechterhart (start) · l linkerhart
     G huis van de bacteriën · B hersenen · N nieren · S spieren · D darmen.
     Het hart is van voren getekend: het rechterhart staat links in beeld. Het tussenschot (#) scheidt de helften. */
  const KAARTEN = [
    [
      '#####################',
      '#B.......#L#.......N#',
      '#.###.##.#L#.##.###.#',
      '#o#...............#o#',
      '#...#####.#.#####...#',
      '###.....#GGG#.....###',
      '#...###.......###...#',
      '#.###...##.##...###.#',
      '#........r#l........#',
      '#o###.###.#.###.###o#',
      '#S.................D#',
      '#####################'
    ],
    [
      '#####################',
      '#B.......#L#.......N#',
      '#.######.#L#.######.#',
      '#.###...........###.#',
      '#.....#########.....#',
      '#o###.###GGG###.###o#',
      '#.###...........###.#',
      '#.....#########.....#',
      '#.###....r#l....###.#',
      '#.###.###.#.###.###.#',
      '#S.................D#',
      '#####################'
    ],
    [
      '#####################',
      '#B.......#L#.......N#',
      '#.####.#.#L#.#.####.#',
      '#o#....#.....#....#o#',
      '#...#..##.#.##..#...#',
      '###.#..##GGG##..#.###',
      '    #...........#    ',
      '#.#.#.##.###.##.#.#.#',
      '#.#......r#l......#.#',
      '#o###.##.###.##.###o#',
      '#S.................D#',
      '#####################'
    ]
  ];
  let KAART = KAARTEN[0];
  const KOL = KAART[0].length, RIJ = KAART.length;
  const ORGANEN = {
    B: { naam: 'hersenen', kleur: '#f5a3c7', weetje: 'De hersenen gebruiken veel zuurstof: ongeveer een vijfde van alles wat je inademt.' },
    N: { naam: 'nieren', kleur: '#c26a5a', weetje: 'De nieren filteren je bloed. Ook daarvoor is zuurstof nodig.' },
    S: { naam: 'spieren', kleur: '#e0565b', weetje: 'Spieren gebruiken zuurstof voor de verbranding van glucose. Bij sporten nog meer!' },
    D: { naam: 'darmen', kleur: '#e7a35c', weetje: 'De darmen nemen voedingsstoffen op in het bloed. De darmwand heeft zelf ook zuurstof nodig.' }
  };
  /* De route: elke stap heeft een doel en het bloedvat waar je doorheen gaat. */
  const ROUTE = [
    { tegel: 'L', vat: 'via de longslagader. Die vervoert zuurstofarm bloed.' },
    { tegel: 'l', vat: 'via de longader. Die vervoert zuurstofrijk bloed.' },
    { tegel: 'orgaan', vat: 'via de aorta en de slagaders. Die vervoeren zuurstofrijk bloed.' },
    { tegel: 'r', vat: 'via de aders en de holle ader. Die vervoeren zuurstofarm bloed.' }
  ];
  const LEVELS = [
    { naam: 'Rustig bloed', bacterien: 2, v: 4.6, vb: 3.4, rondes: 3 },
    { naam: 'Infectie', bacterien: 3, v: 4.8, vb: 3.9, rondes: 4 },
    { naam: 'Koorts', bacterien: 4, v: 5.0, vb: 4.5, rondes: 5 }
  ];
  const RICHT = { links: [-1, 0], rechts: [1, 0], boven: [0, -1], onder: [0, 1] };
  const wrap = x => ((x % KOL) + KOL) % KOL;
  const tegel = (x, y) => (KAART[y] || '')[wrap(x)] || '#';
  const vrij = (x, y, spook) => { const t = tegel(x, y); return t !== '#' && (spook || t !== 'G'); };
  const deel = new M.Deeltjes(), schud = new M.Schud();

  let S = null, fase = 'menu';

  function nieuwLevel(i) {
    KAART = KAARTEN[i];
    const L = LEVELS[i], stippen = new Set(), witte = new Set();
    let start = null; const huis = [];
    KAART.forEach((r, y) => [...r].forEach((t, x) => {
      if (t === '.') stippen.add(x + ',' + y); if (t === 'o') witte.add(x + ',' + y);
      if (t === 'r') start = [x, y]; if (t === 'G') huis.push([x, y]);
    }));
    S = { i, L, stippen, witte, start, huis, t: 0, score: 0, levens: 3, rondes: 0, stap: 0, rijk: false, orgaan: null,
      bang: 0, wbc: [], herkansing: false, tekst: [], klaar: false, p: null, bact: [], vorige: '' };
    kiesOrgaan();
    plaats();
    info(L.naam, 'Je start in het rechterhart. Je bent zuurstofarm (donkerrood). Ga eerst naar de longen.',
      'Het hart zie je van voren. Daarom staat het rechterhart links in beeld.');
  }
  function kiesOrgaan() {
    const opties = Object.keys(ORGANEN).filter(o => o !== S.orgaan);
    S.orgaan = opties[(Math.random() * opties.length) | 0];
  }
  function plaats() {
    S.p = { x: S.start[0], y: S.start[1], fx: S.start[0], fy: S.start[1], r: [0, 0], wil: [-1, 0], v: S.L.v };
    S.vorige = 'r'; S.stap = 0; S.rijk = false; S.bang = 0; S.wbc = [];
    S.bact = [];
    for (let k = 0; k < S.L.bacterien; k++) {
      const [x, y] = S.huis[k % S.huis.length];
      S.bact.push({ x, y, fx: x, fy: y, r: [0, 1], v: S.L.vb, wacht: 1 + k * 2.5, kleur: ['#7bd88f', '#a3e635', '#5eead4', '#bef264'][k], slim: k });
    }
  }
  const snelBact = () => S.L.vb * (vg.rustig ? 0.7 : 1);
  const doelNaam = st => ['longen', 'linkerhart', ORGANEN[S.orgaan].naam, 'rechterhart'][st == null ? S.stap : st];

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
  const nietTerug = (o, r) => !(r[0] === -o.r[0] && r[1] === -o.r[1]);
  function kiesBacterie(b) {
    const p = S.p, opties = Object.values(RICHT).filter(r => vrij(b.x + r[0], b.y + r[1], true) && nietTerug(b, r));
    if (!opties.length) return [-b.r[0], -b.r[1]];
    const inHuis = tegel(b.x, b.y) === 'G';
    let doel = [p.x, p.y];
    if (inHuis) doel = [10, 6];
    else if (S.bang > 0) {
      // vluchten: zo ver mogelijk weg van de dichtstbijzijnde witte bloedcel
      const afstand = (x, y) => Math.min(99, ...S.wbc.map(w => Math.hypot(w.fx - x, w.fy - y)));
      opties.sort((a, c2) => afstand(b.x + c2[0], b.y + c2[1]) - afstand(b.x + a[0], b.y + a[1]));
      return Math.random() < 0.2 ? opties[(Math.random() * opties.length) | 0] : opties[0];
    }
    else if (b.slim === 1) doel = [p.x + p.r[0] * 4, p.y + p.r[1] * 4];
    else if (b.slim >= 2 && Math.random() < 0.35) return opties[(Math.random() * opties.length) | 0];
    opties.sort((a, c2) => Math.hypot(b.x + a[0] - doel[0], b.y + a[1] - doel[1]) - Math.hypot(b.x + c2[0] - doel[0], b.y + c2[1] - doel[1]));
    return opties[0];
  }
  /* Afstanden over het raster (BFS), voor de witte bloedcellen. Zij gaan niet het huis van de bacteriën in. */
  function afstanden(sx, sy) {
    const d = new Map(), rij = [[wrap(sx), sy]]; d.set(wrap(sx) + ',' + sy, 0);
    while (rij.length) {
      const [x, y] = rij.shift(), n = d.get(x + ',' + y);
      for (const r of Object.values(RICHT)) {
        const nx = wrap(x + r[0]), ny = y + r[1], k = nx + ',' + ny;
        if (!d.has(k) && vrij(nx, ny)) { d.set(k, n + 1); rij.push([nx, ny]); }
      }
    }
    return d;
  }
  function kiesWitte(w) {
    const opties = Object.values(RICHT).filter(r => vrij(w.x + r[0], w.y + r[1]));
    if (!opties.length) return null;
    const vanMij = afstanden(w.x, w.y);
    const doelen = S.bact.filter(b => b.wacht <= 0 && vanMij.has(wrap(b.x) + ',' + b.y));
    if (!doelen.length) { const vrije = opties.filter(r => nietTerug(w, r)); const l = vrije.length ? vrije : opties; return l[(Math.random() * l.length) | 0]; }
    doelen.sort((a, b) => vanMij.get(wrap(a.x) + ',' + a.y) - vanMij.get(wrap(b.x) + ',' + b.y));
    const naarDoel = afstanden(doelen[0].x, doelen[0].y);
    opties.sort((a, b) => (naarDoel.get(wrap(w.x + a[0]) + ',' + (w.y + a[1])) ?? 999) - (naarDoel.get(wrap(w.x + b[0]) + ',' + (w.y + b[1])) ?? 999));
    return opties[0];
  }

  /* ---------- de route door de bloedsomloop ---------- */
  function bezoek(t) {
    const p = S.p, X = px(p.fx), Y = py(p.fy);
    if (t === 'L') {
      if (S.stap === 0) {
        S.stap = 1; S.rijk = true;
        deel.knal(X, Y, '#ff2d3d', 26, 170, 0.9, 3); deel.knal(X, Y, '#9fd0ff', 14, 120, 0.9, 2.5);
        zweef('O₂ opgenomen: zuurstofrijk!', p.fx, p.fy, '#ff6b6b');
        return info('Longen', 'Je neemt zuurstof op. Het hemoglobine in je cel bindt de zuurstof. Je bent nu felrood.', 'Ga naar: linkerhart, ' + ROUTE[1].vat);
      }
      return fout(S.stap === 3 ? 'Eerst terug naar het rechterhart. Het rechterhart pompt het bloed naar de longen.'
        : 'Je hebt al zuurstof. Ga naar: ' + doelNaam() + '.');
    }
    if (t === 'l') {
      if (S.stap === 1) {
        S.stap = 2; deel.knal(X, Y, '#ff2d3d', 16, 140, 0.6, 3);
        zweef('Linkerhart: pomp!', p.fx, p.fy, '#ff8a8f'); schud.start(3, 0.15);
        return info('Linkerhart', 'Het linkerhart pompt zuurstofrijk bloed de aorta in. Dat is de grootste slagader.', 'Ga naar: ' + doelNaam() + ', ' + ROUTE[2].vat);
      }
      return fout(S.stap === 0 ? 'Eerst naar de longen: je hebt nog geen zuurstof.'
        : S.stap === 2 ? 'Je bent al door het linkerhart. Ga naar: ' + doelNaam() + '.'
        : 'Zuurstofarm bloed gaat terug naar het rechterhart, niet naar het linkerhart.');
    }
    if (ORGANEN[t]) {
      const O = ORGANEN[t];
      if (S.stap === 2 && t === S.orgaan) {
        S.stap = 3; S.rijk = false;
        deel.knal(X, Y, '#9fd0ff', 22, 150, 1, 3); deel.knal(X, Y, O.kleur, 14, 110, 0.8, 2.5);
        zweef('O₂ afgegeven bij de ' + O.naam + '!', p.fx, p.fy, '#ffe14d');
        return info(O.naam, O.weetje + ' Je geeft je zuurstof af. Nu ben je zuurstofarm (donkerrood).', 'Ga naar: rechterhart, ' + ROUTE[3].vat);
      }
      return fout(S.stap === 0 ? 'Eerst naar de longen: je hebt nog geen zuurstof.'
        : S.stap === 1 ? 'Eerst naar het linkerhart. Dat pompt het bloed naar de organen.'
        : S.stap === 2 ? 'De ' + O.naam + ' zijn nu niet aan de beurt. Ga naar: ' + doelNaam() + '.'
        : 'Je zuurstof is al afgegeven. Ga terug naar het rechterhart.');
    }
    if (t === 'r') {
      if (S.stap === 3) {
        S.rondes++; const bonus = 500 + 100 * S.i; S.score += bonus; S.stap = 0;
        deel.knal(X, Y, '#ffe14d', 34, 200, 1, 3); schud.start(4, 0.2);
        zweef('Ronde rond! +' + bonus, p.fx, p.fy, '#ffe14d');
        if (S.rondes >= S.L.rondes) return levelKlaar();
        kiesOrgaan();
        return info('Rechterhart', 'Hele ronde gemaakt! Nu vragen de ' + doelNaam(2) + ' om zuurstof.', 'Ga naar: longen, ' + ROUTE[0].vat);
      }
      if (S.stap === 0) return;
      return fout(S.stap === 1 ? 'Zuurstofrijk bloed uit de longen gaat naar het linkerhart.'
        : 'Eerst de zuurstof afgeven bij de ' + doelNaam() + '.');
    }
  }
  function fout(uitleg) {
    zweef('Verkeerde volgorde: geen punten', S.p.fx, S.p.fy, '#ff8a8a');
    info('Verkeerde volgorde', uitleg, 'Ga naar: ' + doelNaam() + ', ' + ROUTE[S.stap].vat);
  }
  function roepWitte() {
    S.bang = vg.rustig ? 10 : 8;
    const [x, y] = [Math.round(S.p.fx), Math.round(S.p.fy)], n = Math.min(3, S.L.bacterien);
    S.wbc = [];
    for (let k = 0; k < n; k++) S.wbc.push({ x, y, fx: x, fy: y, r: [0, 0], v: S.L.vb * 1.25 });
    deel.knal(px(x), py(y), '#ffffff', 24, 160, 0.8, 3);
    zweef('Witte bloedcellen komen eraan!', x, y, '#ffffff');
    info('Afweer', 'Witte bloedcellen jagen op de bacteriën en ruimen ze op. Jij kunt dat niet zelf.', 'De bacteriën vluchten nu. Ze zijn even niet gevaarlijk.');
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    const p = S.p;
    stapVoor(p, dt, kiesSpeler);
    const rx = Math.round(p.fx), ry = Math.round(p.fy), k = wrap(rx) + ',' + ry, t = tegel(rx, ry);
    if (S.stippen.delete(k)) S.score += 10;
    if (S.witte.delete(k)) { S.score += 50; roepWitte(); }
    if (t !== S.vorige) { S.vorige = t; if (t !== '.' && t !== ' ' && t !== 'o') bezoek(t); if (S.klaar) return; }
    if (S.rijk && !RUSTIG_BEELD && Math.random() < 0.3) deel.spoor(px(p.fx), py(p.fy), '#ff4f6d', 2);
    if (!S.stippen.size) { S.score += 1000; zweef('Alle voedingsstoffen opgehaald! +1000', 10, 6, '#5dff8f'); KAART.forEach((r, y) => [...r].forEach((tt, x) => { if (tt === '.') S.stippen.add(x + ',' + y); })); }
    const wasBang = S.bang > 0;
    S.bang = Math.max(0, S.bang - dt);
    if (wasBang && S.bang <= 0) { S.wbc.forEach(w => deel.knal(px(w.fx), py(w.fy), '#ffffff', 10, 90, 0.6, 2)); S.wbc = []; }
    for (const w of S.wbc) {
      stapVoor(w, dt, kiesWitte);
      for (const b of S.bact) if (b.wacht <= 0 && Math.hypot(b.fx - w.fx, b.fy - w.fy) < 0.6) {
        S.score += 300; zweef('Opgeruimd door een witte bloedcel! +300', b.fx, b.fy, '#ffffff');
        deel.knal(px(b.fx), py(b.fy), b.kleur, 20, 150, 0.7, 3);
        const [hx, hy] = S.huis[1]; Object.assign(b, { x: hx, y: hy, fx: hx, fy: hy, r: [0, 1], wacht: 3 });
      }
    }
    for (const b of S.bact) {
      if (b.wacht > 0) { b.wacht -= dt; continue; }
      b.v = S.bang > 0 ? snelBact() * 0.55 : snelBact();
      stapVoor(b, dt, kiesBacterie);
      if (S.bang <= 0 && Math.hypot(b.fx - p.fx, b.fy - p.fy) < 0.6) return geraakt();
    }
    S.tekst.forEach(t2 => { t2.t -= dt; t2.y -= 0.6 * dt; }); S.tekst = S.tekst.filter(t2 => t2.t > 0);
  }
  function geraakt() {
    schud.start(8, 0.35); deel.knal(px(S.p.fx), py(S.p.fy), '#7bd88f', 24, 180, 0.7, 3);
    if (vg.rustig) {
      // rustige stand: geen leven kwijt; de bacteriën gaan terug naar hun huis
      S.bact.forEach((b, k) => { const [hx, hy] = S.huis[k % S.huis.length]; Object.assign(b, { x: hx, y: hy, fx: hx, fy: hy, r: [0, 1], wacht: 2 + k }); });
      zweef('Geraakt! Rustige stand: geen leven kwijt', S.p.fx, S.p.fy, '#ff8a8a');
      return;
    }
    S.levens--;
    if (S.levens <= 0) return gameOver();
    zweef('Geïnfecteerd! Nog ' + S.levens + ' levens', S.start[0], S.start[1], '#ff8a8a');
    plaats();
    info('Geïnfecteerd', 'Een bacterie raakte je. Je begint de ronde opnieuw in het rechterhart.', 'Ga naar: longen, ' + ROUTE[0].vat);
  }
  const zweef = (tekst, x, y, kleur) => S.tekst.push({ tekst, x, y, kleur, t: 2 });

  /* ---------- tekenen ---------- */
  const px = x => OX + x * VAK + VAK / 2, py = y => OY + y * VAK + VAK / 2;
  const isDoel = t => t === (S.stap === 2 ? S.orgaan : ROUTE[S.stap].tegel);
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    M.achtergrond(g, W, H, S.t, '#2a0914', '#0d0308', '#ff4f6d');
    // bloedvaten: holte met een gloeiende wand
    for (let y = 0; y < RIJ; y++) for (let x = 0; x < KOL; x++) {
      if (tegel(x, y) === '#') continue;
      g.fillStyle = y < 6 ? 'rgba(122,24,48,.75)' : 'rgba(70,32,96,.75)';       // boven: rijker aan zuurstof, onder: armer
      g.fillRect(OX + x * VAK, OY + y * VAK, VAK, VAK);
    }
    const wand = new Path2D();
    for (let y = 0; y < RIJ; y++) for (let x = 0; x < KOL; x++) {
      if (tegel(x, y) === '#') continue;
      const X = OX + x * VAK, Y = OY + y * VAK;
      if (tegel(x, y - 1) === '#') { wand.moveTo(X, Y); wand.lineTo(X + VAK, Y); }
      if (tegel(x, y + 1) === '#') { wand.moveTo(X, Y + VAK); wand.lineTo(X + VAK, Y + VAK); }
      if (tegel(x - 1, y) === '#' && x > 0) { wand.moveTo(X, Y); wand.lineTo(X, Y + VAK); }
      if (tegel(x + 1, y) === '#' && x < KOL - 1) { wand.moveTo(X + VAK, Y); wand.lineTo(X + VAK, Y + VAK); }
    }
    M.neon(g, wand, '#ff4f6d', 2);
    // doel van de route: een rustige gloed
    const puls = RUSTIG_BEELD ? 0.8 : 0.6 + 0.3 * Math.sin(S.t * 3);
    KAART.forEach((r, y) => [...r].forEach((t, x) => {
      if (!isDoel(t) || (t === 'L' && y !== 1)) return;
      const Y = t === 'L' ? py(y) + 20 : py(y);
      M.gloed(g, px(x), Y, 46, '#ffe14d', 0.45 * puls);
      g.strokeStyle = '#ffe14d'; g.globalAlpha = puls; g.lineWidth = 3; g.setLineDash([6, 5]);
      g.beginPath(); g.arc(px(x), Y, t === 'L' ? 44 : 24, 0, 7); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    }));
    // longen, hart en organen
    g.textAlign = 'center';
    tekenHart();
    KAART.forEach((r, y) => [...r].forEach((t, x) => {
      if (t === 'L' && y === 1) {
        M.gloed(g, px(x), py(y) + 18, 70, '#7fb8ff', 0.35);
        if (!tekenLongen(px(x), py(y)+18)) { g.fillStyle = M.isRetro() ? '#7fb8ff' : 'rgba(127,184,255,.85)'; g.beginPath(); g.ellipse(px(x) - 34, py(y) + 18, 22, 32, 0.2, 0, 7); g.ellipse(px(x) + 34, py(y) + 18, 22, 32, -0.2, 0, 7); g.fill(); }
        label('longen', px(x), py(y) - 26, '#bfe0ff');
      }
      if (t === 'L') for (let k = 0; k < 3; k++) M.bol(g, px(x) - 8 + k * 8, py(y) + (RUSTIG_BEELD ? 0 : Math.sin(S.t * 3 + k) * 5), 4, '#a0d2ff');
      if (ORGANEN[t]) {
        const O = ORGANEN[t];
        M.gloed(g, px(x), py(y), 30, O.kleur, 0.4);
        const nieuwOrgaan = tekenOrgaan(t, px(x), py(y));
        if (!nieuwOrgaan) M.blok(g, px(x) - 17, py(y) - 17, 34, 34, O.kleur, 9);
        label(O.naam + (nieuwOrgaan && isDoel(t) ? ' · O₂?' : ''), px(x) + (x < 10 ? 34 : -34), py(y) + (y < 6 ? -24 : 34), '#fff');
        if (!nieuwOrgaan && t === S.orgaan) {
          const knip = RUSTIG_BEELD ? 1 : 0.7 + 0.3 * Math.sin(S.t * 4);
          g.globalAlpha = knip; g.font = '700 15px "Atkinson Hyperlegible", sans-serif'; g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)';
          g.strokeText('O₂?', px(x), py(y) + 5); g.fillStyle = '#ffe14d'; g.fillText('O₂?', px(x), py(y) + 5); g.globalAlpha = 1;
        }
      }
    }));
    // voedingsstoffen en power-ups (witte bloedcel)
    g.fillStyle = '#ffd23f';
    S.stippen.forEach(k => { const [x, y] = k.split(',').map(Number); g.beginPath(); g.arc(px(x), py(y), 3, 0, 7); g.fill(); });
    S.witte.forEach(k => { const [x, y] = k.split(',').map(Number); witteCel(px(x), py(y), 10); });
    // bacteriën
    for (const b of S.bact) {
      const X = px(b.fx), Y = py(b.fy), kl = S.bang > 0 ? '#4b6bff' : b.kleur;
      M.gloed(g, X, Y, 26, kl, 0.35);
      const proefB = tekenCel('b', X, Y, 30, 24, S.bang > 0 ? {filter:'grayscale(1) sepia(1) hue-rotate(174deg) saturate(4)'} : null);
      if (!proefB) M.blok(g, X - 15, Y - 10, 30, 20, kl, 10);
      g.strokeStyle = S.bang > 0 ? '#a9b8ff' : '#2f6b3a'; g.lineWidth = 2;
      for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(X + k * 8, Y + 10); g.lineTo(X + k * 8 + (RUSTIG_BEELD ? 0 : Math.sin(S.t * 8 + k) * 3), Y + 17); g.stroke(); }
      g.fillStyle = '#fff'; g.beginPath(); g.arc(X - 5, Y - 2, 4, 0, 7); g.arc(X + 5, Y - 2, 4, 0, 7); g.fill();
      const kijk = S.bang > 0 ? [-b.r[0], -b.r[1]] : b.r;
      g.fillStyle = '#07060f'; g.beginPath(); g.arc(X - 5 + kijk[0] * 2, Y - 2 + kijk[1] * 2, 2, 0, 7); g.arc(X + 5 + kijk[0] * 2, Y - 2 + kijk[1] * 2, 2, 0, 7); g.fill();
    }
    // witte bloedcellen die jagen
    for (const w of S.wbc) { M.gloed(g, px(w.fx), py(w.fy), 30, '#dfe6ff', 0.5); witteCel(px(w.fx), py(w.fy), 13); }
    // speler: rode bloedcel (in het midden lichter: dubbelholle schijf)
    const p = S.p, X = px(p.fx), Y = py(p.fy), rijk = S.rijk;
    const kern = rijk ? '#ff2d3d' : '#6b1f4a';
    M.gloed(g, X, Y, 34, kern, rijk ? 0.7 : 0.4);
    if (!tekenCel('r', X, Y, 30, 27, rijk ? null : {filter:'brightness(.67) saturate(.79) hue-rotate(-16deg)'})) {
      M.bol(g, X, Y, 15, kern);
      g.fillStyle = rijk ? 'rgba(255,150,155,.75)' : 'rgba(150,70,110,.75)'; g.beginPath(); g.arc(X, Y, 6.5, 0, 7); g.fill();
    }
    g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 18, 0, 7); g.stroke();
    if (rijk) for (let k = 0; k < 4; k++) M.bol(g, X - 15 + k * 10, Y - 25, 4, '#bfe0ff');   // vier O₂ per hemoglobine
    // teksten
    g.font = '700 16px "Atkinson Hyperlegible", sans-serif';
    for (const t of S.tekst) { const x = Math.min(W - 170, Math.max(170, px(t.x))); g.globalAlpha = Math.min(1, t.t); g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(t.tekst, x, py(t.y) - 22); g.fillStyle = t.kleur; g.fillText(t.tekst, x, py(t.y) - 22); }
    g.globalAlpha = 1;
    deel.teken(g);
    M.vignet(g, W, H, 0.4);
    g.restore();
    // balk bovenin
    g.fillStyle = 'rgba(7,6,15,.92)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace';
    g.fillStyle = '#ffe14d'; g.fillText(S.L.naam.toUpperCase(), 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 236, 26);
    g.fillStyle = '#ff6b9a'; g.fillText(vg.rustig ? '♥ ∞' : '♥ ' + S.levens, 334, 26);
    g.fillStyle = '#bfe0ff'; g.fillText('RONDE ' + S.rondes + '/' + S.L.rondes, 410, 26);
    g.textAlign = 'right'; g.fillStyle = rijk ? '#ff6b6b' : '#c48ab0';
    g.fillText('GA NAAR: ' + doelNaam().toUpperCase(), W - 12, 26);
  }
  function tekenHart() {
    // Het hart van voren gezien: rechterhart links in beeld (zuurstofarm), linkerhart rechts (zuurstofrijk).
    const x = px(10), y = py(8) + 4, r = 30;
    if (!tekenHartModern(x,y)) { for (const [kant, kleur] of [[-1, '#7a2050'], [1, '#d81e3a']]) {
      g.save(); g.beginPath(); g.rect(kant < 0 ? x - 60 : x, y - 50, 60, 100); g.clip();
      M.gloed(g, x + kant * 20, y, 50, kleur, 0.4);
      g.fillStyle = kleur; hart(x, y, r);
      g.restore();
    }
    g.strokeStyle = '#1a0710'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - r * 0.5); g.lineTo(x, y + r - 2); g.stroke();
    }
    label('rechterhart', px(9) - 12, py(9) + 6, '#d9a3ff');
    label('linkerhart', px(11) + 12, py(9) + 6, '#ffb3c0');
  }
  function witteCel(X, Y, r) {
    if (tekenCel('w', X, Y, r*2, r*2)) return;
    M.bol(g, X, Y, r, '#eef0ff');
    g.fillStyle = '#8f84d6'; g.beginPath(); g.arc(X - r * 0.25, Y - r * 0.1, r * 0.35, 0, 7); g.arc(X + r * 0.2, Y + r * 0.15, r * 0.3, 0, 7); g.fill();
  }
  function label(t, x, y, kleur) { g.font = '700 13px "Atkinson Hyperlegible", sans-serif'; g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kleur; g.fillText(t, x, y); }
  function hart(x, y, r) { g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.6, y - r * 1.4, x, y - r * 0.5); g.bezierCurveTo(x + r * 0.6, y - r * 1.4, x + r * 1.6, y - r * 0.2, x, y + r); g.fill(); }

  /* ---------- einde ---------- */
  function levelKlaar() {
    S.klaar = true;
    const grens = S.L.rondes * 25;
    const sterren = vg.rustig ? 1 : 1 + (S.levens === 3 ? 1 : 0) + (S.t < grens ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    eind('ORGANEN VOORZIEN!', `Je maakte ${S.rondes} hele rondes door de bloedsomloop in ${Math.round(S.t)} s. Score: ${S.score}.`, sterren, true,
      vg.rustig ? 'Rustige stand: maximaal 1 ster.' : `Sterren: level gehaald · geen leven kwijt · binnen ${grens} seconden.`);
  }
  function gameOver() {
    if (!S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('GEÏNFECTEERD', `De bacteriën waren te snel. Je maakte ${S.rondes} hele rondes. Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekst, sterren, gehaald, opname) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekst;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = opname || 'Sterren: level gehaald · geen leven kwijt · snel genoeg.';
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
        if (i === v.a) { $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || ''); setTimeout(() => { S.levens = 1; plaats(); info('Extra leven', 'Je begint opnieuw in het rechterhart.', 'Ga naar: longen, ' + ROUTE[0].vat); toon('spel'); }, 1600); }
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
    $('rustig').setAttribute('aria-pressed', String(vg.rustig));
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('bloedbaan-pac');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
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
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('bloedbaan-pac', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) { update(dt); deel.update(dt); }
    if (S) teken(fase === 'spel' ? dt : 0); else { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#1a0710'; g.fillRect(0, 0, W, H); }
    M.naTeken(c);
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
