/* Lichtpong — verborgen arcadespel in de Speelhal van Oefenlab.
   Pong met een lichtstraal. De batjes zijn kantelbare spiegels: de straal volgt de spiegelwet
   (hoek van inval = hoek van terugkaatsing). Level 3: een glasblok waarin de straal breekt (wet van Snellius).
   Alleen localStorage (prefix lichtpong_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi;
  const W = 960, H = 540, BOVEN = 60, ONDER = 520, LENGTE = 110, MAXKANT = 0.55, WINST = 5;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'lichtpong_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, modus: 1, rustig: false, besteRally: 0 }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);
  const graden = r => Math.round(r * 180 / Math.PI);

  const LEVELS = [
    { naam: 'Vlakke spiegels', uitleg: 'Kantel je spiegel (A/D of ⟲ ⟳). De straal kaatst terug met dezelfde hoek als waarmee hij aankomt, gemeten vanaf de normaal.' },
    { naam: 'Draaiende spiegel', uitleg: 'In het midden draait een tweezijdige spiegel. Ook daar geldt: hoek van inval = hoek van terugkaatsing.', draai: true },
    { naam: 'Glasblok', uitleg: 'In het midden ligt glas. Licht gaat in glas langzamer en breekt naar de normaal toe. Bij het uittreden breekt het van de normaal af. Te schuin? Dan kaatst het binnen het glas terug (totale terugkaatsing).', glas: true }
  ];

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud();
  const toets = {};
  const knop = { omhoog: false, omlaag: false, links: false, rechts: false, omhoog2: false, omlaag2: false, links2: false, rechts2: false };

  function nieuwLevel(i) {
    S = { i, L: LEVELS[i], t: 0, links: spiegel(70, 1), rechts: spiegel(W - 70, -1), punten: [0, 0], straal: null, inslag: [], spoor: [],
      wissels: 0, klaar: false, draai: 0, wacht: 1.2, rally: 0, langste: 0, bijna: null, net: null };
    nieuweStraal(Math.random() < 0.5 ? 1 : -1);
    info(S.L.naam, S.L.uitleg, 'De stippellijn is de normaal: loodrecht op de spiegel.');
  }
  function spiegel(x, kant) { return { x, y: (BOVEN + ONDER) / 2, a: 0, kant, v: 0 }; }
  function nieuweStraal(richting) {
    const hoek = (Math.random() - 0.5) * 0.9;
    // in level 3 start de straal in de lucht naast het glas (niet erin), zodat de eerste breking klopt
    const x0 = S.L.glas ? (richting > 0 ? GLAS.x2 + 14 : GLAS.x1 - 14) : W / 2;
    S.straal = { x: x0, y: (BOVEN + ONDER) / 2, dx: Math.cos(hoek) * richting, dy: Math.sin(hoek), v: vg.rustig ? 240 : 360, inGlas: false };
    S.spoor = [{ x: S.straal.x, y: S.straal.y }]; S.wacht = 1;
  }
  /* Uiteinden van een spiegel: hij draait om zijn midden; a = 0 is rechtop. */
  function uiteinden(m) {
    const tx = Math.sin(m.a), ty = Math.cos(m.a);
    return [[m.x - tx * LENGTE / 2, m.y - ty * LENGTE / 2], [m.x + tx * LENGTE / 2, m.y + ty * LENGTE / 2]];
  }
  function snijpunt(p, q, a, b) {   // lijnstuk p→q met lijnstuk a→b
    const r = [q[0] - p[0], q[1] - p[1]], s = [b[0] - a[0], b[1] - a[1]], d = r[0] * s[1] - r[1] * s[0];
    if (Math.abs(d) < 1e-9) return null;
    const t = ((a[0] - p[0]) * s[1] - (a[1] - p[1]) * s[0]) / d, u = ((a[0] - p[0]) * r[1] - (a[1] - p[1]) * r[0]) / d;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? { t, x: p[0] + r[0] * t, y: p[1] + r[1] * t } : null;
  }
  /* Spiegelwet: d' = d − 2 (d·n) n. Bewaar de hoeken voor in beeld. */
  function kaats(st, nx, ny, x, y) {
    const dn = st.dx * nx + st.dy * ny;
    if (dn > 0) { nx = -nx; ny = -ny; }
    const dn2 = st.dx * nx + st.dy * ny;
    const i = Math.acos(Math.min(1, Math.abs(dn2)));
    st.dx -= 2 * dn2 * nx; st.dy -= 2 * dn2 * ny;
    S.inslag.push({ x, y, nx, ny, i, r: i, t: 1.6, soort: 'kaats' });
    deel.knal(x, y, '#ff6b5a', 10, 140, 0.45, 2.5);
    S.spoor.push({ x, y });
  }
  /* Breking (Snellius): n1 sin i = n2 sin r. */
  function breek(st, nx, ny, n1, n2, x, y) {
    let cosi = -(st.dx * nx + st.dy * ny);
    if (cosi < 0) { nx = -nx; ny = -ny; cosi = -cosi; }
    const k = n1 / n2, sin2r = k * k * (1 - cosi * cosi);
    const i = Math.acos(Math.min(1, cosi));
    if (sin2r > 1) { kaats(st, nx, ny, x, y); S.inslag[S.inslag.length - 1].soort = 'totaal'; return false; }
    const cosr = Math.sqrt(1 - sin2r);
    st.dx = k * st.dx + (k * cosi - cosr) * nx; st.dy = k * st.dy + (k * cosi - cosr) * ny;
    const l = Math.hypot(st.dx, st.dy); st.dx /= l; st.dy /= l;
    S.inslag.push({ x, y, nx: -nx, ny: -ny, i, r: Math.asin(Math.sqrt(sin2r)), t: 1.6, soort: 'breek', n1, n2 });
    deel.knal(x, y, '#9fe9ff', 8, 100, 0.4, 2);
    S.spoor.push({ x, y });
    return true;
  }
  const GLAS = { x1: 400, y1: 210, x2: 560, y2: 330, n: 1.5 };
  const inGlas = (x, y) => x > GLAS.x1 && x < GLAS.x2 && y > GLAS.y1 && y < GLAS.y2;

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt; deel.update(dt);
    if (S.straal && Math.random() < 0.7) deel.spoor(S.straal.x, S.straal.y, '#ff4a3d', 2);
    stuurSpiegel(S.links, dt, links());
    if (vg.modus === 2) stuurSpiegel(S.rechts, dt, rechts()); else computer(dt);
    if (S.L.draai) S.draai += dt * 0.8;
    if (S.net) { S.net.t -= dt; if (S.net.t <= 0) S.net = null; }
    if (S.rallyFlits) S.rallyFlits = Math.max(0, S.rallyFlits - dt);
    S.inslag.forEach(x => x.t -= dt); S.inslag = S.inslag.filter(x => x.t > 0);
    if (S.wacht > 0) { S.wacht -= dt; return; }
    const st = S.straal, sub = 4;
    for (let k = 0; k < sub; k++) {
      const v = st.v / (st.inGlas ? GLAS.n : 1) * dt / sub;
      const p = [st.x, st.y], q = [st.x + st.dx * v, st.y + st.dy * v];
      // spiegels links en rechts
      for (const m of [S.links, S.rechts]) {
        const [a, b] = uiteinden(m), hit = snijpunt(p, q, a, b);
        if (hit && st.dx * m.kant < 0) {
          const tx = Math.sin(m.a), ty = Math.cos(m.a);
          kaats(st, ty, -tx, hit.x, hit.y); st.x = hit.x + st.dx; st.y = hit.y + st.dy;
          st.v = Math.min(vg.rustig ? 420 : 900, st.v * (vg.rustig ? 1.02 : 1.05)); S.wissels++;
          S.bijna = null; S.rally++; S.langste = Math.max(S.langste, S.rally); SH.klank('raak', Math.min(12, S.rally));
          if (S.wissels <= 2) S.inslag[S.inslag.length - 1].t = 2.8;   // eerste kaatsen: normaal en hoeken langer in beeld
          if (S.rally >= 4 && S.rally % 2 === 0) S.rallyFlits = 1;
          return;
        }
      }
      // draaiende spiegel in het midden
      if (S.L.draai) {
        const L2 = 140, tx = Math.sin(S.draai), ty = Math.cos(S.draai);
        const a = [W / 2 - tx * L2 / 2, (BOVEN + ONDER) / 2 - ty * L2 / 2], b = [W / 2 + tx * L2 / 2, (BOVEN + ONDER) / 2 + ty * L2 / 2];
        const hit = snijpunt(p, q, a, b);
        if (hit && Math.hypot(hit.x - st.x, hit.y - st.y) > 0.5) { kaats(st, ty, -tx, hit.x, hit.y); st.x = hit.x + st.dx; st.y = hit.y + st.dy; return; }
      }
      // glasblok
      if (S.L.glas) {
        const binnen = inGlas(q[0], q[1]);
        if (binnen !== st.inGlas) {
          const randen = [[[GLAS.x1, GLAS.y1], [GLAS.x2, GLAS.y1], 0, -1], [[GLAS.x1, GLAS.y2], [GLAS.x2, GLAS.y2], 0, 1], [[GLAS.x1, GLAS.y1], [GLAS.x1, GLAS.y2], -1, 0], [[GLAS.x2, GLAS.y1], [GLAS.x2, GLAS.y2], 1, 0]];
          for (const [a, b, nx, ny] of randen) {
            const hit = snijpunt(p, q, a, b);
            if (!hit) continue;
            const doorgelaten = st.inGlas ? breek(st, nx, ny, GLAS.n, 1, hit.x, hit.y) : breek(st, nx, ny, 1, GLAS.n, hit.x, hit.y);
            if (doorgelaten) st.inGlas = !st.inGlas;
            st.x = hit.x + st.dx; st.y = hit.y + st.dy;
            return;
          }
        }
      }
      for (const m of [S.links, S.rechts]) if ((p[0] - m.x) * m.kant >= 0 && (q[0] - m.x) * m.kant < 0) {
        const [a, b] = uiteinden(m), d = Math.min(Math.abs(q[1] - a[1]), Math.abs(q[1] - b[1]));
        S.bijna = { m, d, y: q[1] };
      }
      st.x = q[0]; st.y = q[1];
      if (st.y < BOVEN) { st.y = BOVEN; kaats(st, 0, 1, st.x, BOVEN); }
      if (st.y > ONDER) { st.y = ONDER; kaats(st, 0, -1, st.x, ONDER); }
    }
    if (S.spoor.length > 12) S.spoor.shift();
    if (st.x < 0) punt(1); else if (st.x > W) punt(0);
  }
  function punt(wie) {
    S.punten[wie]++; S.rally = 0;
    const mis = wie === 1 ? S.links : S.rechts, b = S.bijna && S.bijna.m === mis ? S.bijna : null;
    S.net = b ? { x: mis.x, y: Math.max(BOVEN + 20, Math.min(ONDER - 10, b.y)), t: 1.4, tekst: b.d < 28 ? 'NET MIS' : 'MIS', kant: mis.kant } : null;
    SH.klank(b && b.d < 28 ? 'bijna' : (vg.modus === 1 && wie === 0) ? 'goed' : 'fout'); S.bijna = null;
    schud.start(9, 0.35); deel.knal(wie === 1 ? 8 : W - 8, Math.max(BOVEN, Math.min(ONDER, S.straal.y)), wie === 1 ? '#ff4fd8' : '#3ee8ff', 40, 300, 0.9, 3.5);
    if (S.punten[wie] >= WINST) return einde();
    nieuweStraal(wie === 0 ? 1 : -1);
  }
  function stuurSpiegel(m, dt, s) {
    m.y = Math.max(BOVEN + LENGTE / 2 - 20, Math.min(ONDER - LENGTE / 2 + 20, m.y + s.dy * 360 * dt));
    m.a = Math.max(-MAXKANT, Math.min(MAXKANT, m.a + s.da * 1.6 * dt));
  }
  const links = () => ({ dy: ((toets.s || knop.omlaag || (vg.modus === 1 && toets.ArrowDown)) ? 1 : 0) - ((toets.w || knop.omhoog || (vg.modus === 1 && toets.ArrowUp)) ? 1 : 0),
    da: ((toets.d || knop.rechts || (vg.modus === 1 && toets.ArrowRight)) ? 1 : 0) - ((toets.a || knop.links || (vg.modus === 1 && toets.ArrowLeft)) ? 1 : 0) });
  const rechts = () => ({ dy: (toets.ArrowDown || knop.omlaag2 ? 1 : 0) - (toets.ArrowUp || knop.omhoog2 ? 1 : 0), da: (toets.ArrowRight || knop.rechts2 ? 1 : 0) - (toets.ArrowLeft || knop.links2 ? 1 : 0) });
  function computer(dt) {
    const m = S.rechts, st = S.straal, komt = st.dx > 0;
    const doelY = komt ? st.y + st.dy / Math.max(0.2, st.dx) * (m.x - st.x) * 0.6 : (BOVEN + ONDER) / 2;
    const fout = vg.rustig ? 60 : 18 + S.i * -4;
    m.y += Math.max(-300 * dt, Math.min(300 * dt, (doelY + Math.sin(S.t) * fout) - m.y));
    m.y = Math.max(BOVEN + LENGTE / 2 - 20, Math.min(ONDER - LENGTE / 2 + 20, m.y));
    m.a += ((Math.sin(S.t * 0.7) * 0.25) - m.a) * dt;
  }

  // Modern materials only. Collision tests continue to use uiteinden(), GLAS, BOVEN and ONDER.
  function optiekNieuw() { return !M.isRetro(); }
  function lpLijn(x1,y1,x2,y2,kl,w) {
    g.strokeStyle=kl;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
  }
  function lpHal() {
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#090d1c');bg.addColorStop(.47,'#181d35');bg.addColorStop(1,'#080d1a');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(const [x,kl] of [[0,'#3ee8ff'],[W,'#ff4fd8']]) M.gloed(g,x,290,300,kl,.13);
    g.save();
    g.beginPath();g.rect(0,BOVEN,W,ONDER-BOVEN);g.clip();
    for(let x=0;x<=W;x+=40) lpLijn(x,BOVEN,x,ONDER,'#95c5f00d',1);
    for(let y=BOVEN+20;y<ONDER;y+=40) lpLijn(0,y,W,y,'#95c5f010',1);
    for(const [x,k] of [[70,1],[W-70,-1]]) {
      g.fillStyle=k===1?'#41dcff09':'#ff70cd0a';g.fillRect(k===1?0:x,BOVEN,70,ONDER-BOVEN);
      lpLijn(x,BOVEN,x,ONDER,k===1?'#57e5ff45':'#ff85d94a',1);
      for(let y=BOVEN+30;y<ONDER;y+=28) lpLijn(x-k*6,y,x-k*14,y,k===1?'#80eaff55':'#f991dc55',1);
    }
    const mid=(BOVEN+ONDER)/2;
    g.strokeStyle='#97c8ea23';g.lineWidth=1;g.beginPath();g.arc(W/2,mid,53,0,Math.PI*2);g.stroke();
    g.restore();
    for(const [y,side] of [[BOVEN,-1],[ONDER,1]]) {
      g.fillStyle='#252f4c';g.fillRect(0, y+(side<0?-13:0),W,13);
      lpLijn(0,y+side*7,W,y+side*7,'#46536e',2);
      for(let x=20;x<W;x+=48) lpLijn(x,y+side*7,x+12,y+side*7,'#89a5c467',2);
      lpLijn(0,y,W,y,'#a5caf0',2);
    }
  }
  function lpBat(ax,ay,bx,by,achter,kl,beide) {
    const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy);
    g.save();g.translate(ax,ay);
    // Local y runs along the real reflective segment. The housing casts no new collision.
    g.transform(dy/L,-dx/L,dx/L,dy/L,0,0);
    const s=achter, left=beide?-5:Math.min(0,s*13), wide=beide?10:13;
    let grad=g.createLinearGradient(left,0,left+wide,0);
    grad.addColorStop(0,'#38445e');grad.addColorStop(.44,'#1a2340');grad.addColorStop(1,'#697d9d');
    g.fillStyle=grad;g.fillRect(left,0,wide,L);
    if(!beide) {
      lpLijn(s*10,3,s*10,L-3,kl,2);
      for(const y of [6,L-6]) lpLijn(s*5,y,s*9,y,'#eaedf6',2);
      for(let y=18;y<L-12;y+=18) lpLijn(s*5,y,s*8,y,'#95b0ce',1);
    } else {
      lpLijn(-4,1,-4,L-1,'#a5c3df66',1);
      lpLijn(4,1,4,L-1,'#a5c3df66',1);
    }
    // Bright hairline marks the exact plane that reflects the ray.
    g.lineCap='butt';
    lpLijn(0,0,0,L,kl,6);
    grad=g.createLinearGradient(0,0,0,L);
    grad.addColorStop(0,'#98b7cf');grad.addColorStop(.28,'#fff');grad.addColorStop(.55,'#cee7ff');grad.addColorStop(.85,'#fff');grad.addColorStop(1,'#98b7cf');
    lpLijn(0,0,0,L,grad,2.4);
    g.restore();
  }
  function lpGlas(gw,gh) {
    const x=GLAS.x1,y=GLAS.y1;
    g.save();g.beginPath();g.rect(x,y,gw,gh);g.clip();
    const gr=g.createLinearGradient(x,y,x+gw,y+gh);
    gr.addColorStop(0,'#8bdcff40');gr.addColorStop(.52,'#60bad820');gr.addColorStop(1,'#66cfff49');
    g.fillStyle=gr;g.fillRect(x,y,gw,gh);
    g.fillStyle='#dbf6ff1b';g.beginPath();g.moveTo(x+gw*.52,y);g.lineTo(x+gw*.64,y);
    g.lineTo(x+gw*.22,y+gh);g.lineTo(x+gw*.10,y+gh);g.closePath();g.fill();
    g.strokeStyle='#ddf8ff66';g.lineWidth=2;g.strokeRect(x+6,y+6,gw-12,gh-12);
    g.restore();
  }

  /* ---------- tekenen ---------- */
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    if (optiekNieuw()) lpHal(); else {
    M.achtergrond(g, W, H, S.t, '#08071c', '#020208', '#3ee8ff');
    M.gloed(g, 0, (BOVEN + ONDER) / 2, 220, '#3ee8ff', 0.18); M.gloed(g, W, (BOVEN + ONDER) / 2, 220, '#ff4fd8', 0.18);
    g.strokeStyle = 'rgba(62,232,255,.25)'; g.setLineDash([8, 10]); g.lineWidth = 2;
    g.beginPath(); g.moveTo(W / 2, BOVEN); g.lineTo(W / 2, ONDER); g.stroke(); g.setLineDash([]);
    { const pad = new Path2D(); pad.moveTo(0, BOVEN); pad.lineTo(W, BOVEN); pad.moveTo(0, ONDER); pad.lineTo(W, ONDER); M.neon(g, pad, '#8fa6d8', 3); }
    }
    if (S.L.glas) {
      const gw = GLAS.x2 - GLAS.x1, gh = GLAS.y2 - GLAS.y1;
      if (optiekNieuw()) lpGlas(gw, gh);
      else if (M.isRetro()) { g.fillStyle = 'rgba(140,220,255,.25)'; g.fillRect(GLAS.x1, GLAS.y1, gw, gh); }
      else {
        const gg = g.createLinearGradient(GLAS.x1, GLAS.y1, GLAS.x2, GLAS.y2);
        gg.addColorStop(0, 'rgba(190,240,255,.32)'); gg.addColorStop(0.5, 'rgba(120,200,255,.12)'); gg.addColorStop(1, 'rgba(190,240,255,.26)');
        g.fillStyle = gg; g.beginPath(); g.roundRect(GLAS.x1, GLAS.y1, gw, gh, 6); g.fill();
        g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(GLAS.x1 + 10, GLAS.y1 + 4); g.lineTo(GLAS.x1 + 50, GLAS.y1 + 4); g.lineTo(GLAS.x1 + 18, GLAS.y2 - 4); g.lineTo(GLAS.x1 + 6, GLAS.y2 - 4); g.fill();
      }
      const pad = new Path2D(); pad.rect(GLAS.x1, GLAS.y1, gw, gh); M.neon(g, pad, '#a8e6ff', 2);
      tekst('glas (n = 1,5)', (GLAS.x1 + GLAS.x2) / 2, GLAS.y2 + 20, '#bfe8ff', 14);
    }
    if (S.L.draai) {
      const L2 = 140, tx = Math.sin(S.draai), ty = Math.cos(S.draai);
      const pad = new Path2D(); pad.moveTo(W / 2 - tx * L2 / 2, (BOVEN + ONDER) / 2 - ty * L2 / 2); pad.lineTo(W / 2 + tx * L2 / 2, (BOVEN + ONDER) / 2 + ty * L2 / 2);
      if (optiekNieuw()) lpBat(W/2-tx*L2/2,(BOVEN+ONDER)/2-ty*L2/2,W/2+tx*L2/2,(BOVEN+ONDER)/2+ty*L2/2,1,'#8bb2dd',true);
      else M.neon(g, pad, '#dfe7f5', 6);
      M.gloed(g, W / 2, (BOVEN + ONDER) / 2, 18, '#ffe14d', 0.6);
    }
    for (const m of [S.links, S.rechts]) tekenSpiegel(m);
    tekenVoorspelling();
    // lichtstraal met spoor
    const st = S.straal, pts = S.spoor.concat([{ x: st.x, y: st.y }]);
    g.lineCap = 'round';
    for (let k = 1; k < pts.length; k++) {
      const a = 0.25 + 0.75 * k / pts.length, pad = new Path2D(); pad.moveTo(pts[k - 1].x, pts[k - 1].y); pad.lineTo(pts[k].x, pts[k].y);
      g.globalAlpha = a; M.neon(g, pad, '#ff4a3d', 3);
      if (optiekNieuw()) { g.strokeStyle='#ffe2c9'; g.lineWidth=1.5;g.stroke(pad); }
      g.globalAlpha = 1;
    }
    deel.teken(g);
    M.gloed(g, st.x, st.y, 34, '#ff4a3d', 0.8); M.bol(g, st.x, st.y, 5, '#ffffff');
    // normaal en hoeken bij de laatste inslagen
    for (const x of S.inslag) {
      g.globalAlpha = Math.min(1, x.t);
      g.strokeStyle = '#ffe14d'; g.setLineDash([5, 5]); g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x.x - x.nx * 45, x.y - x.ny * 45); g.lineTo(x.x + x.nx * 45, x.y + x.ny * 45); g.stroke(); g.setLineDash([]);
      const t = x.soort === 'breek' ? `i = ${graden(x.i)}°  r = ${graden(x.r)}°` : x.soort === 'totaal' ? `totale terugkaatsing (i = ${graden(x.i)}°)` : `i = ${graden(x.i)}° = r`;
      tekst(t, Math.min(W - 110, Math.max(110, x.x + x.nx * 70)), Math.min(ONDER - 10, Math.max(BOVEN + 20, x.y + x.ny * 30)), '#ffe14d', 15);
      g.globalAlpha = 1;
    }
    // stand
    g.textAlign = 'center'; g.font = '30px "Press Start 2P", monospace'; g.fillStyle = '#3ee8ff';
    g.fillText(S.punten[0] + '  ' + S.punten[1], W / 2, 45);
    g.font = '11px "Press Start 2P", monospace'; g.fillStyle = '#b9c3dd';
    g.textAlign = 'left'; g.fillText(vg.modus === 2 ? 'SPELER 1' : 'JIJ', 20, 40);
    g.textAlign = 'right'; g.fillText(vg.modus === 2 ? 'SPELER 2' : 'COMPUTER', W - 20, 40);
    if (S.wacht > 0) tekst('KLAAR?', W / 2, H / 2 - 40, '#ffe14d', 22);
    if (S.rally >= 3) { g.globalAlpha = 0.6 + 0.4 * (S.rallyFlits || 0); g.textAlign = 'center'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d'; g.fillText('RALLY ' + S.rally, W / 2, BOVEN + 22); g.globalAlpha = 1; }
    if (S.net) { g.globalAlpha = Math.min(1, S.net.t * 2); tekst(S.net.tekst, S.net.x + S.net.kant * 70, S.net.y, S.net.tekst === 'NET MIS' ? '#ffe14d' : '#ff8a8a', 18); g.globalAlpha = 1; }
    M.vignet(g, W, H, 0.45);
    g.restore();
    M.naTeken(c);
  }
  /* Bij de eerste twee kaatsen tegen jouw spiegel: de normaal en een kort stukje van de teruggekaatste straal.
     Zo zie je vóór de treffer wat kantelen doet. Daarna niet meer: dan moet je het zelf voorspellen. */
  function tekenVoorspelling() {
    const st = S.straal; if (!st || S.wissels > 1 || S.L.glas) return;
    const mijn = [S.links].concat(vg.modus === 2 ? [S.rechts] : []);
    for (const m of mijn) {
      if (st.dx * m.kant >= 0) continue;
      const [a, b] = uiteinden(m), hit = snijpunt([st.x, st.y], [st.x + st.dx * 2000, st.y + st.dy * 2000], a, b);
      if (!hit) continue;
      const tx = Math.sin(m.a), ty = Math.cos(m.a); let nx = ty, ny = -tx; const dn = st.dx * nx + st.dy * ny; if (dn > 0) { nx = -nx; ny = -ny; }
      const d2 = st.dx * nx + st.dy * ny, ux = st.dx - 2 * d2 * nx, uy = st.dy - 2 * d2 * ny;
      g.save(); g.globalAlpha = 0.85;
      g.strokeStyle = '#ffe14d'; g.setLineDash([5, 5]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(hit.x - nx * 40, hit.y - ny * 40); g.lineTo(hit.x + nx * 40, hit.y + ny * 40); g.stroke();
      g.strokeStyle = '#ff8a7a'; g.setLineDash([3, 7]); g.lineWidth = 3; g.beginPath(); g.moveTo(hit.x, hit.y); g.lineTo(hit.x + ux * 190, hit.y + uy * 190); g.stroke(); g.setLineDash([]);
      g.restore();
      tekst('kantel = andere richting', hit.x + ux * 120, hit.y + uy * 120 - 14, '#ffd0c8', 13);
    }
  }
  function tekenSpiegel(m) {
    const [a, b] = uiteinden(m), tx = Math.sin(m.a), ty = Math.cos(m.a);
    const kl = m.kant > 0 ? '#3ee8ff' : '#ff4fd8';
    if (optiekNieuw()) {
      lpBat(a[0],a[1],b[0],b[1],-m.kant,kl,false);
      if (Math.abs(m.a)>0.02) tekst(graden(m.a)+'°',m.x+m.kant*30,m.y-LENGTE/2-8,'#d7e5f7',12);
      return;
    }
    M.gloed(g, m.x, m.y, LENGTE * 0.8, kl, 0.25);
    const pad = new Path2D(); pad.moveTo(a[0], a[1]); pad.lineTo(b[0], b[1]);
    M.neon(g, pad, kl, 4);
    g.strokeStyle = '#f4f8ff'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(pad);
    // achterkant (arcering) aan de buitenkant
    g.strokeStyle = '#6f7a92'; g.lineWidth = 2;
    for (let k = -4; k <= 4; k++) {
      const x = m.x + tx * k * 12, y = m.y + ty * k * 12;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x - m.kant * ty * 10 - tx * 6, y + m.kant * tx * 10 - ty * 6); g.stroke();
    }
    if (Math.abs(m.a) > 0.02) tekst(graden(m.a) + '°', m.x + m.kant * 30, m.y - LENGTE / 2 - 8, '#b9c3dd', 12);
  }
  function tekst(t, x, y, kleur, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px "Atkinson Hyperlegible", sans-serif';
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,5,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kleur; g.fillText(t, x, y);
  }

  /* ---------- einde ---------- */
  function einde() {
    S.klaar = true;
    const [a, b] = S.punten, jijWint = a > b, rallyRecord = S.langste >= 3 && S.langste > (vg.besteRally || 0);
    if (rallyRecord) { vg.besteRally = S.langste; bewaarVg(); }
    let titel, tekstE, sterren = 0, score = 0;
    if (vg.modus === 2) { titel = (jijWint ? 'SPELER 1' : 'SPELER 2') + ' WINT!'; tekstE = `Eindstand ${a} – ${b}. De straal kaatste ${S.wissels} keer tegen een spiegel.`; }
    else if (jijWint) {
      sterren = vg.rustig ? 1 : 1 + (b <= 2 ? 1 : 0) + (b === 0 ? 1 : 0); score = a * 200 + S.wissels * 20 - b * 100;
      vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
      titel = 'GEWONNEN!'; tekstE = `Eindstand ${a} – ${b}. De straal kaatste ${S.wissels} keer tegen een spiegel. Score: ${score}.`;
    } else { titel = 'VERLOREN'; tekstE = `Eindstand ${a} – ${b}. Tip: kantel je spiegel om de straal schuin weg te sturen.`; }
    tekstE += ` Langste rally: ${S.langste}${rallyRecord ? ' (nieuw record!)' : ' (record ' + (vg.besteRally || 0) + ')'}.`;
    $('opnieuw').textContent = vg.modus === 2 ? 'REMATCH ▶' : 'OPNIEUW ▶'; SH.klank(rallyRecord || (vg.modus === 1 && jijWint) ? 'record' : 'fout');
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = vg.modus === 1 ? 'Sterren: gewonnen · tegenstander hooguit 2 punten · tegenstander 0 punten.' : '';
    $('volgende').hidden = !(vg.modus === 1 && jijWint && S.i + 1 < LEVELS.length);
    S.eindScore = score; $('eindRecord').hidden = !(score > 0 && SH.isRecord('lichtpong', score));
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); $('melding').textContent = titel + '. ' + tekstE;
  }

  /* ---------- schermen en invoer ---------- */
  const schermen = ['menu', 'pauze', 'vraag', 'eind'];
  function toon(naam) {
    fase = naam;
    document.body.classList.toggle('speelt', naam === 'spel' || naam === 'pauze');
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    $('bediening').style.visibility = naam === 'spel' || naam === 'pauze' ? 'visible' : 'hidden';
    if (naam === 'spel') c.focus();
    else { const f = naam === 'menu' ? $('start') : naam === 'eind' && $('volgende').hidden ? $('opnieuw') : $(naam).querySelector('.groot:not([hidden]), button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }
  function info(kop, tekstI, tip) {
    $('info').innerHTML = '<b>' + kop.toUpperCase() + '</b>' + tekstI + (tip ? '<span class="tip">▶ ' + tip + '</span>' : '');
    $('melding').textContent = kop + '. ' + tekstI; pas();
  }
  function vulMenu() {
    $('rustig').setAttribute('aria-pressed', String(vg.rustig));
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}">${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot; met 2 spelers wel open)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    document.querySelectorAll('[data-modus]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.modus === vg.modus)));
    document.querySelectorAll('.p2').forEach(b => { b.hidden = vg.modus !== 2; });
    const r = SH.ranglijst('lichtpong');
    $('records').innerHTML = (r.length || vg.besteRally) ? '<caption class="klein">Records op dit apparaat</caption>' +
      (vg.besteRally ? `<tr><td colspan="2">Langste rally</td><td>${vg.besteRally}</td></tr>` : '') + r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.groot(); vg.level = i; bewaarVg(); nieuwLevel(i); toon('spel'); SH.klank('start'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (fase === 'spel' && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(k)) e.preventDefault();
    toets[k] = true;
    if (k === 'p') pauze();
    if (k === 'r' && fase === 'eind' && S) start(S.i);
  });
  addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; toets[k] = false; });
  addEventListener('blur', () => { Object.keys(toets).forEach(k => toets[k] = false); if (fase === 'spel') pauze(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  document.querySelectorAll('[data-knop]').forEach(b => {
    b.addEventListener('pointerdown', e => { e.preventDefault(); knop[b.dataset.knop] = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, () => { knop[b.dataset.knop] = false; }));
  });
  // slepen op je eigen helft verplaatst je spiegel
  const vingers = new Map();
  function naarSpel(e) { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  c.addEventListener('pointerdown', e => { if (fase === 'spel') { c.setPointerCapture(e.pointerId); vingers.set(e.pointerId, naarSpel(e)); } });
  c.addEventListener('pointermove', e => {
    if (!vingers.has(e.pointerId) || !S) return;
    const p = naarSpel(e), m = p.x < W / 2 ? S.links : (vg.modus === 2 ? S.rechts : null);
    if (m) m.y = Math.max(BOVEN + LENGTE / 2 - 20, Math.min(ONDER - LENGTE / 2 + 20, p.y));
  });
  ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, e => vingers.delete(e.pointerId)));
  document.querySelectorAll('[data-modus]').forEach(b => b.onclick = () => { vg.modus = +b.dataset.modus; bewaarVg(); vulMenu(); });
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('start').onclick = () => { vg.modus = 1; bewaarVg(); vulMenu(); start(Math.min(vg.level, vg.open - 1)); };
  $('start2').onclick = () => { vg.modus = 2; bewaarVg(); vulMenu(); start(vg.level); };
  SH.geluidKnop($('geluid'));
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('lichtpong', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(dt); else { g.fillStyle = '#05050f'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  if (location.hash === '#test') window.__lp = { get S() { return S; }, get fase() { return fase; }, vg, start, punt: w => punt(w) };
  requestAnimationFrame(lus);
})();
