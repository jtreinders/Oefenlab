/* Breukenbouwer — verborgen arcadespel in de Speelhal van Oefenlab.
   Tetris met breuken: er vallen blokken met een breuk. De breedte van een blok is evenredig met de waarde.
   Liggen blokken in een rij tegen elkaar en zijn ze samen precies 1, dan verdwijnen ze.
   Het bord is 2 helen breed. Rekenregels staan in data.js (exact, met gehele getallen).
   Alleen localStorage (prefix breukenbouwer_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, D = window.BB_DATA, VRAGEN = window.BB_VRAGEN || [];
  const LEVELS = D.LEVELS;
  const W = 960, H = 540, BX = 30, BY = 60, BW = 600, RH = 36, RIJEN = 12, BH = RIJEN * RH;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'breukenbouwer_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false, vragen: false }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);
  const FONT = '"Atkinson Hyperlegible", sans-serif';

  /* Kleur per waarde: gelijke waarden (2/4 en ½, 0,25 en 25%) hebben dezelfde kleur. */
  const KLEUR = { '1/2': '#ff5fd8', '1/4': '#3ee8ff', '3/4': '#4aa8ff', '1/8': '#ffe14d', '3/8': '#ffaa3a', '1/3': '#5dff8f',
    '2/3': '#2fd18a', '1/6': '#c39cff', '5/6': '#9f7bff', '1/5': '#ff9a6b', '2/5': '#ff6b8a', '3/5': '#f0739f', '1/10': '#d7e0ee' };
  const kleur = b => { const [t, n] = D.vereenvoudig(b.t, b.n); return KLEUR[t + '/' + n] || '#c9d3e2'; };

  let S = null, fase = 'menu', volgId = 1;
  const deel = new M.Deeltjes(), schud = new M.Schud();

  function nieuwLevel(i) {
    const L = LEVELS[i];
    S = { i, L, N: L.N, u: BW / (2 * L.N), t: 0, score: 0, blokken: [], P: null, volgend: null, val: 0, groepen: 0, groot: 0,
      keten: 0, wis: null, herkansing: false, klaar: false, laatste: null, doelX: null, rep: 0, stapT: 0,
      cue: null, klik: null, uitdaging: null, uitdagingN: 0, uitdagingen: 0 };
    S.volgend = kies();
    info(L.naam, L.uitleg, L.tip);
    spawn();
  }
  function kies() {
    const L = S.L;
    // hulp: soms precies het blok dat een stuk aanvult tot 1
    if (Math.random() < (vg.rustig ? 0.55 : 0.35)) {
      const nodig = new Set();
      for (let r = RIJEN - 1; r >= 0; r--) {
        const rij = S.blokken.filter(b => b.row === r);
        if (!rij.length) break;
        D.nodig(rij, S.N).forEach(w => nodig.add(w));
      }
      const pas = L.blokken.filter(it => nodig.has(D.breedte(L, it[0], it[1])));
      if (pas.length) return D.maak(L, pas[(Math.random() * pas.length) | 0]);
    }
    const tot = L.blokken.reduce((s, it) => s + it[2], 0);
    let r = Math.random() * tot, k = 0;
    while ((r -= L.blokken[k][2]) > 0) k++;
    return D.maak(L, L.blokken[Math.min(k, L.blokken.length - 1)]);
  }
  function spawn() {
    const P = S.volgend; S.volgend = kies();
    P.id = volgId++; P.x = Math.floor((2 * S.N - P.w) / 2); P.row = 0; P.vy = -0.8;
    S.P = P; S.val = 0; S.doelX = null;
    if (!vrij(0, P.x, P.w)) { S.P = null; return gameOver(); }
    $('melding').textContent = 'Nieuw blok: ' + D.tekst(P) + '.';
  }
  function vrij(row, x, w) {
    if (row >= RIJEN || x < 0 || x + w > 2 * S.N) return false;
    return !S.blokken.some(b => b.row === row && b.x < x + w && x < b.x + b.w);
  }
  function landing() { let r = S.P.row; while (vrij(r + 1, S.P.x, S.P.w)) r++; return r; }
  /* Magneet: een gat dat kleiner is dan het kleinste blok kan nooit meer gevuld worden.
     Daarom schuift een blok bij het neerleggen tegen de buurman (of de rand) aan. */
  function magneet(row, x, w) {
    const rij = S.blokken.filter(b => b.row === row), B = 2 * S.N;
    const minW = Math.min(...S.L.blokken.map(it => D.breedte(S.L, it[0], it[1])));
    const eindL = Math.max(0, ...rij.filter(b => b.x + b.w <= x).map(b => b.x + b.w));
    const beginR = Math.min(B, ...rij.filter(b => b.x >= x + w).map(b => b.x));
    const gL = x - eindL, gR = beginR - (x + w);
    if (gL > 0 && gL < minW) return x - gL;
    if (gR > 0 && gR < minW) return x + gR;
    return x;
  }
  function beweeg(d) {
    if (!S || fase !== 'spel' || !S.P || S.wis) return false;
    if (vrij(S.P.row, S.P.x + d, S.P.w)) { S.P.x += d; return true; }
    return false;
  }
  function stap(zacht) {
    const P = S.P;
    if (vrij(P.row + 1, P.x, P.w)) { P.row++; if (zacht) S.score += 1; }
    else vastzetten();
  }
  function laatVallen() {
    if (!S || fase !== 'spel' || !S.P || S.wis) return;
    while (vrij(S.P.row + 1, S.P.x, S.P.w)) { S.P.row++; S.score += 2; }
    vastzetten();
  }
  function vastzetten() {
    const P = S.P; S.P = null;
    const nx = magneet(P.row, P.x, P.w);
    P.x = nx;
    S.blokken.push(P);
    zwaartekracht();
    deel.knal(BX + (P.x + P.w / 2) * S.u, BY + (P.row + 1) * RH, '#bff6ff', 8, 90, 0.4, 2);
    SH.klank('tik'); S.klik = { b: P, t: 0.18 };
    if (!D.zoekGroep(S.blokken.filter(b => b.row === P.row), S.N)) bijna(P);
    controleer();
  }
  /* Zoek een groep van precies 1 (onderaan eerst). Daarna kettingreacties na het zakken. */
  function controleer() {
    for (let r = RIJEN - 1; r >= 0; r--) {
      const groep = D.zoekGroep(S.blokken.filter(b => b.row === r), S.N);
      if (groep) return startWis(groep);
    }
    S.keten = 0;
    if (S.groepen >= S.L.doel) return levelKlaar();
    spawn();
  }
  /* Kleine combo-uitdagingen na de eerste twee sommen. Zelfde blokken en regels; alleen een extra doel met bonus. */
  const UITDAGINGEN = [
    { tekst: 'Maak een som met 3 blokken', kort: '3 blokken', test: (gr, k) => gr.length >= 3 },
    { tekst: 'Maak een ketting: twee sommen achter elkaar', kort: 'ketting ×2', test: (gr, k) => k >= 2 },
    { tekst: 'Maak een som met 4 blokken', kort: '4 blokken', test: (gr, k) => gr.length >= 4 },
    { tekst: 'Maak een som met twee verschillende noemers', kort: '2 noemers', test: gr => new Set(gr.map(b => D.vereenvoudig(b.t, b.n)[1])).size >= 2 }
  ];
  function nieuweUitdaging() { S.uitdaging = UITDAGINGEN[S.uitdagingN % UITDAGINGEN.length]; S.uitdagingN++; $('melding').textContent = 'Uitdaging: ' + S.uitdaging.tekst + '.'; }
  /* Bijna: het stuk waar je blok in landde mist nog een klein beetje tot 1. Zeg wat er nog nodig is. */
  function bijna(P) {
    const st = D.stukken(S.blokken.filter(b => b.row === P.row)).find(x => x.includes(P)); if (!st) return;
    const i = st.indexOf(P); let beste = 0;
    for (let a = 0; a <= i; a++) { let som = 0; for (let b = a; b < st.length; b++) { som += st[b].w; if (b >= i && som < S.N) beste = Math.max(beste, som); if (som >= S.N) break; } }
    const rest = S.N - beste;
    if (beste > 0 && rest > 0 && rest <= S.N / 4) {
      const [t, n] = D.vereenvoudig(rest, S.N);
      S.cue = { x: BX + (P.x + P.w / 2) * S.u, y: BY + P.row * RH - 4, tekst: 'BIJNA · NOG ' + D.tekst({ t, n, vorm: 'b' }), t: 1.4 };
      SH.klank('bijna'); $('melding').textContent = 'Bijna 1: er mist nog ' + t + '/' + n + '.';
    }
  }
  function somTekst(groep) { return groep.map(D.tekst).join(' + ') + ' = 1'; }
  function startWis(groep) {
    const [p, q] = D.som(groep);
    if (p !== q) throw new Error('rekenfout');   // kan niet: zoekGroep gebruikt exacte breedtes
    const keten = S.keten + 1, vormen = new Set(groep.map(b => b.vorm));
    const onvereenvoudigd = groep.filter(b => D.ggd(b.t, b.n) > 1);
    let punten = 100 * groep.length * keten + 50 * onvereenvoudigd.length + (vormen.size > 1 ? 100 * (vormen.size - 1) : 0);
    S.score += punten; S.groepen++; if (groep.length >= 3) S.groot++;
    let bonus = '';
    if (S.uitdaging && S.uitdaging.test(groep, keten)) { S.score += 300; S.uitdagingen++; bonus = '  UITDAGING +300'; S.uitdaging = null; SH.klank('record'); }
    else SH.klank('goed');
    if (!S.uitdaging && S.groepen >= 2) nieuweUitdaging();
    // eerste som: groot in beeld met de som; daarna kort en klein, zodat je meteen verder speelt
    const eerste = S.groepen === 1, duur = vg.rustig ? 1.4 : eerste ? 1.1 : 0.5;
    S.wis = { groep, t: duur, t0: duur, keten, groot: eerste || vg.rustig };
    S.laatste = groep.map(b => ({ t: b.t, n: b.n, vorm: b.vorm }));
    S.wis.punten = '+' + punten + (keten > 1 ? '  ×' + keten : '') + bonus;
    schud.start(4 + 2 * keten, 0.25);
    // uitleg: vereenvoudigen of gelijkwaardige schrijfwijzen
    let tip = groep.length >= 3 ? 'Mooi: een som met ' + groep.length + ' blokken.' : 'Probeer ook sommen met 3 of meer blokken.';
    if (onvereenvoudigd.length) tip = onvereenvoudigd.map(b => { const [t, n] = D.vereenvoudig(b.t, b.n); return b.t + '/' + b.n + ' = ' + D.tekst({ t, n, vorm: 'b' }); }).join(' · ') + ' (vereenvoudigd).';
    else if (groep.some(b => b.vorm !== 'b')) tip = [...new Map(groep.map(b => [b.t * 1000 / b.n, b])).values()]
      .map(b => [D.tekst({ t: b.t, n: b.n, vorm: 'b' }), D.komma(b.t, b.n), D.procent(b.t, b.n)].join(' = ')).join(' · ');
    info(keten > 1 ? 'Ketting ×' + keten + '!' : 'Precies 1!', somTekst(groep) + '.', tip);
  }
  function eindWis() {
    const groep = S.wis.groep;
    for (const b of groep) {
      const x = BX + (b.x + b.w / 2) * S.u, y = BY + (b.row + 0.5) * RH;
      deel.knal(x, y, kleur(b), 16, 200, 0.8, 3);
    }
    S.blokken = S.blokken.filter(b => !groep.includes(b));
    S.keten = S.wis.keten; S.wis = null;
    zwaartekracht();
    controleer();
  }
  /* Elk blok zakt los omlaag tot het op iets ligt. */
  function zwaartekracht() {
    let bewogen = true;
    while (bewogen) {
      bewogen = false;
      S.blokken.sort((a, b) => b.row - a.row);
      for (const b of S.blokken) {
        const andere = S.blokken.filter(o => o !== b && o.row === b.row + 1 && o.x < b.x + b.w && b.x < o.x + o.w);
        if (b.row + 1 < RIJEN && !andere.length) { b.row++; bewogen = true; }
      }
    }
  }

  /* ---------- update ---------- */
  function tikTijd() {
    const basis = S.L.tik * (vg.rustig ? 1.8 : 1) * Math.max(0.6, 1 - S.groepen * 0.03);
    return toets.d ? Math.min(0.05, basis) : basis;
  }
  function update(dt) {
    S.t += dt;
    deel.update(dt);
    if (S.cue) { S.cue.t -= dt; if (S.cue.t <= 0) S.cue = null; }
    if (S.klik) { S.klik.t -= dt; if (S.klik.t <= 0) S.klik = null; }
    const glij = Math.min(1, dt * 16);
    for (const b of S.blokken) { if (b.vy == null) b.vy = b.row; b.vy += (b.row - b.vy) * glij; }
    if (S.P) S.P.vy += (S.P.row - S.P.vy) * Math.min(1, dt * 22);
    if (S.wis) { S.wis.t -= dt; if (S.wis.t <= 0) eindWis(); return; }
    if (!S.P) return;
    // vasthouden van ← →
    if (toets.l || toets.r) {
      S.rep -= dt;
      while (S.rep <= 0) { beweeg(toets.l ? -1 : 1); S.rep += 0.05; }
    }
    // aanraken/slepen: schuif stap voor stap naar de plek van de vinger
    if (S.doelX != null && S.doelX !== S.P.x) {
      S.stapT -= dt;
      while (S.stapT <= 0 && S.doelX !== S.P.x) { if (!beweeg(Math.sign(S.doelX - S.P.x))) { S.doelX = null; break; } S.stapT += 0.025; }
    }
    S.val += dt;
    const tt = tikTijd();
    if (S.val >= tt) { S.val = 0; stap(toets.d); }
  }

  /* ---------- tekenen ---------- */
  /* Label van een blok: breuk als teller boven noemer, anders kommagetal of procent. */
  function label(b, cx, cy, maxW, px, kl) {
    g.fillStyle = kl; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (b.vorm === 'b') {
      const f = Math.round(px * 0.78);
      g.font = `700 ${f}px ${FONT}`;
      const lw = Math.max(g.measureText(String(b.t)).width, g.measureText(String(b.n)).width) + 6;
      g.fillText(String(b.t), cx, cy - f * 0.56);
      g.fillText(String(b.n), cx, cy + f * 0.62);
      g.fillRect(cx - lw / 2, cy - 1, lw, 2);
      return lw;
    }
    const s = D.tekst(b); let f = px;
    g.font = `700 ${f}px ${FONT}`;
    while (f > 10 && g.measureText(s).width > maxW) { f--; g.font = `700 ${f}px ${FONT}`; }
    g.fillText(s, cx, cy + 1);
    return g.measureText(s).width;
  }
  // Render only: dimensions and all group/landing tests remain untouched.
  function bouwProef() { return !M.isRetro(); }
  function bouwBlok(b, x,y,w,h,kl) {
    if (w < 4 || h < 4) return;
    g.save();
    const rad=Math.min(4, (w-2)/2, (h-2)/2);
    const v=g.createLinearGradient(0,y,0,y+h);
    v.addColorStop(0,M.mix(kl,.24));v.addColorStop(.24,kl);
    v.addColorStop(.80,M.mix(kl,-.06));v.addColorStop(1,M.mix(kl,-.40));
    g.fillStyle=v;g.strokeStyle=M.mix(kl,-.52);g.lineWidth=1;
    g.beginPath();g.roundRect(x+1,y+1,w-2,h-2,rad);g.fill();g.stroke();
    if(h>=14 && w>=15) {
      // Highlights are inset. Nothing protrudes beyond the measured block width.
      g.beginPath();g.moveTo(x+4,y+h-5);g.lineTo(x+4,y+4);g.lineTo(x+w-4,y+4);
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.35;g.stroke();
      g.beginPath();g.moveTo(x+4,y+h-4);g.lineTo(x+w-4,y+h-4);g.lineTo(x+w-4,y+5);
      g.strokeStyle='rgba(5,9,24,.29)';g.lineWidth=1.4;g.stroke();
    }
    const px=Math.min(21,Math.floor(h*.55),b.vorm==='b'?Math.floor((w-6)*.92):99);
    if(px>=9) label(b,x+w/2,y+h/2,w-8,px,'#090d24');
    g.restore();
  }
  function bouwBord() {
    const frame=g.createLinearGradient(0,BY-9,0,BY+BH+10);
    frame.addColorStop(0,'#506389');frame.addColorStop(.22,'#1c2948');frame.addColorStop(1,'#3b5277');
    g.fillStyle=frame;g.beginPath();g.roundRect(BX-8,BY-8,BW+16,BH+16,12);g.fill();
    g.fillStyle='#111f38';g.fillRect(BX,BY,BW,BH);
    for(let i=0;i<RIJEN;i++){
      const y=BY+i*RH;
      g.fillStyle=i%2?'#101e38':'#12223e';g.fillRect(BX,y,BW,RH);
    }
    g.fillStyle='#060b1480';g.fillRect(BX,BY,BW,3);g.fillRect(BX,BY,3,BH);
    g.strokeStyle='#7793bd88';g.lineWidth=1;g.strokeRect(BX-.5,BY-.5,BW+1,BH+1);
    g.strokeStyle='#a1bedb50';g.beginPath();g.moveTo(BX-5,BY+BH+4);g.lineTo(BX+BW+5,BY+BH+4);g.stroke();
  }
  function bouwLiniaal(ly){
    g.fillStyle='#1b2944';g.beginPath();g.roundRect(BX-7,ly-3,BW+14,31,5);g.fill();
    g.strokeStyle='#647cab88';g.lineWidth=1;g.stroke();
  }

  function tekenBlok(b, x, y, w, h, extra) {
    const kl = kleur(b);
    if (extra && extra.gloed) M.gloed(g, x + w / 2, y + h / 2, Math.max(w, h) * 0.9, kl, extra.gloed);
    const bouw=bouwProef();
    if(bouw) bouwBlok(b,x,y,w,h,kl);
    else M.blok(g, x + 1, y + 1, w - 2, h - 2, kl, 7);
    if ((!bouw || (w>=4 && h>=4)) && extra && extra.rand) { g.strokeStyle = extra.rand; g.lineWidth = 3; g.beginPath(); g.roundRect(x + 1, y + 1, w - 2, h - 2, 7); g.stroke(); }
    if(!bouw) label(b, x + w / 2, y + h / 2, w - 8, 18, '#0a0820');
  }
  /* Som met gestapelde breuken, gecentreerd rond cx. */
  function tekenSom(lijst, cx, cy, px) {
    const delen = [];
    lijst.forEach((b, k) => { if (k) delen.push('+'); delen.push(b); });
    delen.push('='); delen.push('1');
    g.font = `700 ${px}px ${FONT}`;
    const br = d => typeof d === 'string' ? g.measureText(d).width + 16 :
      (d.vorm === 'b' ? Math.max(g.measureText(String(d.t)).width, g.measureText(String(d.n)).width) * 0.8 + 12 : g.measureText(D.tekst(d)).width + 6);
    let x = cx - delen.reduce((s, d) => s + br(d), 0) / 2;
    for (const d of delen) {
      const w = br(d);
      g.font = `700 ${px}px ${FONT}`;
      if (typeof d === 'string') { g.fillStyle = d === '1' ? '#ffe14d' : '#b9c3dd'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(d, x + w / 2, cy + 1); }
      else label(d, x + w / 2, cy, 999, px, kleur(d));
      x += w;
    }
  }
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    M.achtergrond(g, W, H, S.t, '#0b0f2a', '#05030f', '#3ee8ff');
    // bord
    const bouw=bouwProef();
    if(bouw) bouwBord(); else {
    g.fillStyle = M.isRetro() ? '#1d2b53' : 'rgba(10,12,38,.88)'; g.beginPath(); g.roundRect(BX - 6, BY - 6, BW + 12, BH + 12, 10); g.fill();
    g.strokeStyle = 'rgba(62,232,255,.55)'; g.lineWidth = 2; g.stroke();
    }
    g.strokeStyle = bouw ? '#9eb6df28' : 'rgba(185,195,221,.08)'; g.lineWidth = 1;
    for (let r = 1; r < RIJEN; r++) { g.beginPath(); g.moveTo(BX, BY + r * RH + 0.5); g.lineTo(BX + BW, BY + r * RH + 0.5); g.stroke(); }
    // lijnen bij elke halve en hele
    for (let k = 1; k < 4; k++) {
      const x = BX + k * BW / 4;
      g.strokeStyle = k === 2 ? (bouw ? '#ffe14d91' : 'rgba(255,225,77,.35)') : 'rgba(185,195,221,.14)'; g.setLineDash(k === 2 ? [] : [6, 6]);
      g.beginPath(); g.moveTo(x + 0.5, BY); g.lineTo(x + 0.5, BY + BH); g.stroke();
    }
    g.setLineDash([]);
    // liniaal
    const ly = BY + BH + 12;
    if(bouw) bouwLiniaal(ly);
    g.strokeStyle = '#b9c3dd'; g.lineWidth = 2; g.beginPath(); g.moveTo(BX, ly); g.lineTo(BX + BW, ly); g.stroke();
    const stapU = S.u >= 14 ? 1 : 3;   // bij heel smalle eenheden: streepjes per achtste
    for (let k = 0; k <= 2 * S.N; k += stapU) {
      const x = BX + k * S.u, heel = k % S.N === 0, half = (2 * k) % S.N === 0;
      g.lineWidth = heel ? 2 : 1; g.strokeStyle = heel ? '#ecf3ff' : half ? '#b9c3dd' : 'rgba(185,195,221,.5)';
      g.beginPath(); g.moveTo(x, ly); g.lineTo(x, ly + (heel ? 14 : half ? 10 : 5)); g.stroke();
    }
    g.font = `700 15px ${FONT}`; g.fillStyle = '#ecf3ff'; g.textAlign = 'center'; g.textBaseline = 'top';
    ['0', '1', '2'].forEach((s, k) => {if(bouw) g.fillStyle=k===1?'#ffe14d':'#ecf3ff';g.fillText(s, Math.min(BX + BW - 6, Math.max(BX + 6, BX + k * BW / 2)), ly + 16);});
    g.fillStyle = '#b9c3dd'; g.fillText('½', BX + BW / 4, ly + 16); g.fillText('1½', BX + 3 * BW / 4, ly + 16);
    // blokken
    const wis = S.wis, puls = wis ? 0.5 + 0.5 * Math.sin((wis.t0 - wis.t) * 6) : 0;
    for (const b of S.blokken) {
      const inWis = wis && wis.groep.includes(b);
      let x = BX + b.x * S.u, y = BY + (b.vy == null ? b.row : b.vy) * RH, w = b.w * S.u, h = RH;
      if (inWis && !wis.groot) { const k = Math.max(0, wis.t / wis.t0); x += w * (1 - k) / 2; y += h * (1 - k) / 2; w *= k; h *= k; if (w < 6) continue; }
      if (S.klik && S.klik.b === b) { y += 3 * S.klik.t / 0.18; }
      tekenBlok(b, x, y, w, h, inWis ? { gloed: 0.3 + 0.4 * puls, rand: '#ffffff' } : null);
    }
    // spookblok en vallend blok
    if (S.P) {
      const P = S.P, lr = landing(), gx = magneet(lr, P.x, P.w);
      g.fillStyle = kleur(P); g.globalAlpha = 0.22; g.beginPath(); g.roundRect(BX + gx * S.u + 2, BY + lr * RH + 2, P.w * S.u - 4, RH - 4, 7); g.fill(); g.globalAlpha = 1;
      g.setLineDash([5, 5]); g.strokeStyle = 'rgba(236,243,255,.75)'; g.lineWidth = 2; g.stroke(); g.setLineDash([]);
      // past dit blok daar precies tot 1? Dan een groen randje: dan weet je het vóór je loslaat
      const proef = S.blokken.filter(b => b.row === lr).concat([{ x: gx, w: P.w, row: lr }]);
      const gr = D.zoekGroep(proef, S.N);
      if (gr && gr.some(b => b.row === lr && b.x === gx && b.w === P.w && !b.t)) { g.strokeStyle = '#5dff8f'; g.lineWidth = 3; g.beginPath(); g.roundRect(BX + gx * S.u + 2, BY + lr * RH + 2, P.w * S.u - 4, RH - 4, 7); g.stroke(); }
      tekenBlok(P, BX + P.x * S.u, BY + Math.max(-1, P.vy) * RH, P.w * S.u, RH, { gloed: 0.35 });
    }
    // som bij wegvallen
    if (wis && !wis.groot) {
      const cy = BY + wis.groep[0].row * RH + RH / 2, lijn = Math.min(...wis.groep.map(b => b.x)) * S.u + BX, eind = Math.max(...wis.groep.map(b => b.x + b.w)) * S.u + BX;
      g.strokeStyle = '#ffe14d'; g.lineWidth = 3; g.beginPath(); g.moveTo(lijn, cy); g.lineTo(lijn + (eind - lijn) * (1 - wis.t / wis.t0), cy); g.stroke();
      g.font = '12px "Press Start 2P", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)';
      g.strokeText('= 1  ' + wis.punten, (lijn + eind) / 2, cy - RH * 0.75); g.fillStyle = '#5dff8f'; g.fillText('= 1  ' + wis.punten, (lijn + eind) / 2, cy - RH * 0.75);
    }
    if (S.cue) {
      g.globalAlpha = Math.min(1, S.cue.t * 2); g.font = `700 16px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      const tw = g.measureText(S.cue.tekst).width + 16, cx = Math.max(BX + tw / 2, Math.min(BX + BW - tw / 2, S.cue.x));
      g.fillStyle = 'rgba(7,6,15,.88)'; g.beginPath(); g.roundRect(cx - tw / 2, S.cue.y - 32, tw, 22, 6); g.fill(); g.fillStyle = '#ffe14d'; g.fillText(S.cue.tekst, cx, S.cue.y - 21); g.globalAlpha = 1;
    }
    if (wis && wis.groot) {
      const y = BY + wis.groep[0].row * RH - 34, cy = Math.max(BY + 30, y);
      g.fillStyle = 'rgba(7,6,15,.85)'; g.beginPath(); g.roundRect(BX + 20, cy - 30, BW - 40, 60, 12); g.fill();
      g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.stroke();
      tekenSom(wis.groep, BX + BW / 2 - 40, cy, 24);
      g.font = '12px "Press Start 2P", monospace'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillStyle = '#5dff8f';
      g.fillText(wis.punten, BX + BW - 34, cy + 1);
    }
    deel.teken(g);
    // zijpaneel
    const px0 = BX + BW + 30, pw = W - px0 - 20;
    g.fillStyle = M.isRetro() ? '#1d2b53' : 'rgba(10,12,38,.8)'; g.beginPath(); g.roundRect(px0, BY - 6, pw, BH + 12, 10); g.fill();
    g.strokeStyle = 'rgba(179,140,255,.5)'; g.lineWidth = 2; g.stroke();
    g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '11px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText('VOLGENDE', px0 + 14, BY + 20);
    if (S.volgend) {
      const v = S.volgend, vw = Math.min(pw - 28, v.w * S.u);
      tekenBlok(v, px0 + (pw - vw) / 2, BY + 34, vw, RH);
    }
    g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '11px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText('SOMMEN', px0 + 14, BY + 104);
    g.font = `700 26px ${FONT}`; g.fillStyle = '#ecf3ff'; g.fillText(`${S.groepen} / ${S.L.doel}`, px0 + 14, BY + 136);
    // voortgangsbalk
    g.fillStyle = 'rgba(185,195,221,.2)'; g.fillRect(px0 + 14, BY + 148, pw - 28, 8);
    g.fillStyle = '#5dff8f'; g.fillRect(px0 + 14, BY + 148, (pw - 28) * Math.min(1, S.groepen / S.L.doel), 8);
    if (S.uitdaging) {
      g.fillStyle = 'rgba(255,225,77,.14)'; g.fillRect(px0 + 8, BY + 162, pw - 16, 22); g.font = `700 14px ${FONT}`; g.fillStyle = '#ffe14d'; g.textAlign = 'left';
      g.fillText('Uitdaging: ' + S.uitdaging.kort + ' (+300)', px0 + 14, BY + 178);
    }
    g.font = '11px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d'; g.fillText('LAATSTE SOM', px0 + 14, BY + 202);
    if (S.laatste) {
      let px = 22; g.font = `700 ${px}px ${FONT}`;
      while (px > 12 && S.laatste.length * (px * 2.2) + px * 2 > pw - 10) px--;
      tekenSom(S.laatste, px0 + pw / 2, BY + 236, px);
    } else { g.font = `16px ${FONT}`; g.fillStyle = '#b9c3dd'; g.textAlign = 'left'; g.fillText('Nog geen som.', px0 + 14, BY + 236); }
    // spiekbriefje: gelijke waarden (alleen level 3 en 4)
    if (S.i >= 2) {
      g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '11px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
      g.fillText('GELIJK', px0 + 14, BY + 282);
      g.font = `700 16px ${FONT}`; g.fillStyle = '#ecf3ff';
      const regels = S.i === 2 ? ['½ = 2/4 = 3/6 = 4/8', '⅓ = 2/6    ⅔ = 4/6', '¼ = 2/8    ¾ = 6/8'] : ['½ = 0,5 = 50%', '¼ = 0,25 = 25%', '¾ = 0,75 = 75%', '⅕ = 0,2 = 20%', '⅒ = 0,1 = 10%'];
      regels.forEach((r, k) => g.fillText(r, px0 + 14, BY + 308 + k * 24));
    }
    M.vignet(g, W, H, 0.4);
    g.restore();
    // balk
    g.fillStyle = 'rgba(7,6,15,.92)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(`${S.i + 1}. ${S.L.naam.toUpperCase()}`, 12, 26);
    g.textAlign = 'right'; g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), W - 140, 26);
    if (vg.rustig) { g.fillStyle = '#5dff8f'; g.fillText('RUSTIG', W - 12, 26); }
    M.naTeken(c);
  }

  /* ---------- einde ---------- */
  const minGroot = () => Math.ceil(S.L.doel / 3);
  function levelKlaar() {
    S.klaar = true;
    const sterren = vg.rustig ? 1 : 1 + (S.herkansing ? 0 : 1) + (S.groot >= minGroot() ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    SH.klank('record'); eind('LEVEL GEHAALD!', `${S.groepen} sommen van precies 1 gemaakt, waarvan ${S.groot} met 3 of meer blokken. ${S.uitdagingen} uitdaging(en) gehaald. Score: ${S.score}.`, sterren, true);
  }
  function gameOver() {
    if (vg.vragen && !S.herkansing && VRAGEN.length) return stelVraag();
    SH.klank('fout');
    S.klaar = true; eind('BORD VOL', `Je maakte ${S.groepen} sommen van precies 1 en haalde ${S.uitdagingen} uitdaging(en). Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekstE, sterren, gehaald) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = vg.rustig ? 'Rustige stand: maximaal 1 ster.' : `Sterren: gehaald · zonder herkansing · minstens ${minGroot()} sommen met 3 of meer blokken.`;
    $('volgende').hidden = !(gehaald && S.i + 1 < LEVELS.length);
    S.eindScore = S.score; $('eindRecord').hidden = !(S.score > 0 && SH.isRecord('breukenbouwer', S.score));
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); $('melding').textContent = titel + '. ' + tekstE;
  }
  function herstel() {
    // bovenste helft leeg; daarna verder spelen
    S.blokken = S.blokken.filter(b => b.row >= RIJEN / 2);
    info('Verder!', 'De bovenste helft van het bord is leeg.', 'Zoek blokken die samen precies 1 zijn.');
    spawn(); toon('spel');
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
        if (i === v.a) { $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> '; $('vraagUitleg').append(v.u || ''); setTimeout(herstel, 1600); }
        else { $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b></b>. '; $('vraagUitleg').querySelector('b').textContent = v.o[v.a]; $('vraagUitleg').append(v.u || ''); $('vraagSla').textContent = 'Verder'; }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('BORD VOL', `Je maakte ${S.groepen} sommen van precies 1. Score: ${S.score}.`, 0, false); };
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
    else { const f = naam === 'menu' ? $('start') : naam === 'eind' && $('eindRecord').hidden && $('volgende').hidden ? $('opnieuw') : $(naam).querySelector('.groot:not([hidden]), button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }
  function info(kop, tekstI, tip) {
    const el = $('info'); el.textContent = '';
    const b = document.createElement('b'); b.textContent = kop.toUpperCase(); el.append(b, tekstI);
    if (tip) { const s = document.createElement('span'); s.className = 'tip'; s.textContent = '▶ ' + tip; el.append(s); }
    $('melding').textContent = kop + '. ' + tekstI; pas();
  }
  function vulMenu() {
    $('rustig').setAttribute('aria-pressed', String(vg.rustig)); $('vragen').setAttribute('aria-pressed', String(!!vg.vragen));
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('breukenbouwer');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${String(x.naam).replace(/[^A-Z0-9]/g, '')}</td><td>${Math.round(x.score)}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.groot(); vg.level = Math.min(i, LEVELS.length - 1); bewaarVg(); nieuwLevel(vg.level); toon('spel'); SH.klank('start'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  const toets = { l: false, r: false, d: false };
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    if (fase === 'spel' && !(e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter'))) {
      const k = e.key;
      if (k === 'ArrowLeft' || k === 'a') { e.preventDefault(); if (!e.repeat) { beweeg(-1); toets.l = true; toets.r = false; S && (S.rep = 0.17, S.doelX = null); } }
      if (k === 'ArrowRight' || k === 'd') { e.preventDefault(); if (!e.repeat) { beweeg(1); toets.r = true; toets.l = false; S && (S.rep = 0.17, S.doelX = null); } }
      if (k === 'ArrowDown' || k === 's') { e.preventDefault(); toets.d = true; }
      if (k === ' ' || k === 'Spacebar' || k === 'ArrowUp' || k === 'w') { e.preventDefault(); if (!e.repeat) laatVallen(); }
    }
    if ((e.key === 'r' || e.key === 'R') && fase === 'eind' && S) { start(S.i); return; }
    if (e.key === 'p' || e.key === 'P' || (e.key === 'Escape' && (fase === 'spel' || fase === 'pauze'))) pauze();
  });
  addEventListener('keyup', e => {
    if (e.key === 'ArrowLeft' || e.key === 'a') toets.l = false;
    if (e.key === 'ArrowRight' || e.key === 'd') toets.r = false;
    if (e.key === 'ArrowDown' || e.key === 's') toets.d = false;
  });
  addEventListener('blur', () => { toets.l = toets.r = toets.d = false; });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  /* Aanraken of muis ingedrukt: het blok schuift naar de plek van de vinger. */
  function volg(e) {
    if (!S || fase !== 'spel' || !S.P) return;
    if (e.type === 'pointermove' && !e.buttons && e.pointerType === 'mouse') return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W;
    const u = (x - BX) / S.u;
    S.doelX = Math.max(0, Math.min(2 * S.N - S.P.w, Math.round(u - S.P.w / 2)));
    S.stapT = 0;
  }
  c.addEventListener('pointerdown', volg); c.addEventListener('pointermove', volg);
  const vasthouden = (knop, k, eerst) => {
    knop.addEventListener('pointerdown', e => { e.preventDefault(); toets[k] = true; if (S) { S.doelX = null; S.rep = 0.17; } if (eerst) eerst(); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => knop.addEventListener(t, () => { toets[k] = false; }));
    knop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (eerst) eerst(); } });
  };
  vasthouden($('knopLinks'), 'l', () => beweeg(-1)); vasthouden($('knopRechts'), 'r', () => beweeg(1));
  vasthouden($('knopOmlaag'), 'd', () => { if (S && S.P && fase === 'spel' && !S.wis) stap(true); });
  $('knopVal').addEventListener('click', laatVallen);
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('vragen').onclick = () => { vg.vragen = !vg.vragen; bewaarVg(); vulMenu(); };
  SH.geluidKnop($('geluid'));
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('breukenbouwer', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(dt); else { g.fillStyle = '#05030f'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
  if (location.hash === '#test') window.__BB = { S: () => S, laatVallen, beweeg, controleer: () => controleer(), fase: () => fase, D, gameOver: () => gameOver() };
})();
