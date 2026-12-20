/* Kwantumsprong — verborgen arcadespel in de Speelhal van Oefenlab.
   Jij bent het elektron in een waterstofatoom (Bohr: E_n = −13,6 eV / n²).
   Vang alleen fotonen met precies het energieverschil naar een hoger niveau. Val terug en zend zelf
   een foton uit: λ (nm) = 1240 / E (eV). Maak de gevraagde spectraallijnen.
   Alleen localStorage (prefix kwantumsprong_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.KS_VRAGEN || [];
  const W = 960, H = 540, NMAX = 6, AX = 380, AY = 300;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'kwantumsprong_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);

  const E = n => -13.6 / (n * n);
  const dE = (a, b) => Math.abs(E(a) - E(b));
  const lambda = e => 1240 / e;
  const r2 = x => Math.round(x * 100) / 100;
  const komma = (x, d) => x.toFixed(d).replace('.', ',');

  /* Doellijnen per level: [van, naar]. */
  const LEVELS = [
    { naam: 'Omhoog springen', uitleg: 'Vang alleen een foton met precies het energieverschil tussen jouw niveau en een hoger niveau. Kijk naar het energiediagram links.',
      doel: { soort: 'hoog', n: 4, keer: 3 }, tempo: 2.0 },
    { naam: 'Balmerreeks', uitleg: 'Val terug naar n = 2: dan zend je zichtbaar licht uit. Maak de vier lijnen van de Balmerreeks: rood, cyaan, blauw en violet.',
      doel: { soort: 'lijnen', lijnen: [[3, 2], [4, 2], [5, 2], [6, 2]] }, tempo: 1.8 },
    { naam: 'UV en infrarood', uitleg: 'Een val naar n = 1 geeft ultraviolet (Lymanreeks). Een val naar n = 3 geeft infrarood (Paschenreeks). Die zie je niet, maar ze bestaan wel!',
      doel: { soort: 'lijnen', lijnen: [[2, 1], [3, 1], [4, 3], [5, 3]] }, tempo: 1.6 }
  ];

  /* Kleur bij een golflengte (benadering voor het scherm). */
  function kleur(nm) {
    if (nm < 380) return '#c9a7ff';
    if (nm > 750) return '#ff8a66';
    let r = 0, gr = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { gr = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { gr = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; gr = 1; }
    else if (nm < 645) { r = 1; gr = (645 - nm) / 65; } else r = 1;
    return `rgb(${Math.round(255 * r)},${Math.round(255 * gr)},${Math.round(255 * b)})`;
  }
  const soortLicht = nm => nm < 380 ? 'UV' : nm > 750 ? 'IR' : 'zichtbaar';

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud(), ringen = [];

  function nieuwLevel(i) {
    const L = LEVELS[i];
    S = { i, L, n: 1, t: 0, score: 0, levens: 3, fotonen: [], uit: [], tekst: [], klok: 0.5, verval: 0, sprongen: 0,
      gedaan: new Set(), herkansing: false, klaar: false, flits: 0 };
    info(L.naam, L.uitleg, 'Spatie of VANG als het foton in de cirkel rond het atoom is. 1–4: terugvallen.');
  }

  /* Nieuw foton: ongeveer de helft past precies bij een sprong vanaf jouw niveau. */
  function nieuwFoton() {
    let e;
    const hoger = []; for (let m = S.n + 1; m <= NMAX; m++) hoger.push(m);
    if (hoger.length && Math.random() < 0.55) {
      // bij de lijnen-levels vooral fotonen die je naar een handig niveau brengen
      const m = hoger[(Math.random() * hoger.length) | 0]; e = dE(S.n, m);
    } else {
      const a = 1 + ((Math.random() * NMAX) | 0), b = 1 + ((Math.random() * NMAX) | 0);
      e = a === b ? 1.2 + Math.random() * 10 : dE(a, b) * (Math.random() < 0.5 ? 1 : 1.07);
    }
    S.fotonen.push({ e: r2(e), x: W + 30, y: AY, fase: Math.random() * 6 });
  }

  function vang() {
    if (!S || fase !== 'spel') return;
    const f = S.fotonen.find(p => Math.abs(p.x - AX) < 70);
    if (!f) { zweef('Geen foton bij het atoom', AX, AY - 120, '#b9c3dd'); return; }
    S.fotonen.splice(S.fotonen.indexOf(f), 1);
    let m = 0; for (let k = S.n + 1; k <= NMAX; k++) if (Math.abs(dE(S.n, k) - f.e) < 0.02) m = k;
    if (m) {
      zweef(`Opgenomen: ${komma(f.e, 2)} eV → sprong n=${S.n} naar n=${m}`, AX, AY - 130, '#5dff8f');
      S.n = m; S.verval = 7; S.score += 100; S.sprongen++;
      const kl = kleur(lambda(f.e)); deel.knal(AX, AY, kl, 26, 220, 0.8, 3); ringen.push({ x: AX, y: AY, r: 10, t: 0.6, kleur: kl });
      if (S.L.doel.soort === 'hoog' && m >= S.L.doel.n && S.sprongen >= 0) {
        S.gedaan.add('hoog' + S.gedaan.size);
        if (S.gedaan.size >= S.L.doel.keer) return levelKlaar();
        zweef(`Niveau ${S.L.doel.n} bereikt! (${S.gedaan.size}/${S.L.doel.keer})`, AX, AY - 160, '#ffe14d');
      }
    } else {
      if (!vg.rustig) S.levens--; S.flits = 0.25; schud.start(7, 0.3); deel.knal(f.x, f.y, '#ff5a6e', 20, 200, 0.6, 3);
      const past = []; for (let k = S.n + 1; k <= NMAX; k++) past.push(komma(dE(S.n, k), 2));
      zweef(`${komma(f.e, 2)} eV past niet! Vanaf n=${S.n}: ${past.slice(0, 3).join(' / ')} eV`, AX, AY - 130, '#ff8a8a');
      if (S.levens <= 0) gameOver();
    }
  }
  function val(naar, vanzelf) {
    if (!S || fase !== 'spel' || naar >= S.n || naar < 1) return;
    const van = S.n, e = dE(van, naar), nm = lambda(e);
    S.uit.push({ e, nm, x: AX, y: AY, van, naar });
    deel.knal(AX, AY, kleur(nm), 14, 160, 0.6, 2.5); ringen.push({ x: AX, y: AY, r: baan(van), t: 0.5, kleur: kleur(nm) });
    S.n = naar; S.verval = naar > 1 ? 7 : 0;
    const sleutel = van + '-' + naar;
    const tekstLijn = `${vanzelf ? 'Vanzelf terug' : 'Terugval'}: n=${van} → n=${naar}, ${komma(e, 2)} eV, λ = ${Math.round(nm)} nm (${soortLicht(nm)})`;
    zweef(tekstLijn, AX, AY + 150, kleur(nm));
    $('melding').textContent = tekstLijn;
    if (S.L.doel.soort === 'lijnen' && S.L.doel.lijnen.some(([a, b]) => a + '-' + b === sleutel) && !S.gedaan.has(sleutel)) {
      S.gedaan.add(sleutel); S.score += 300;
      if (S.gedaan.size >= S.L.doel.lijnen.length) return levelKlaar();
    } else S.score += 20;
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    S.klok -= dt;
    if (S.klok <= 0) { nieuwFoton(); S.klok = S.L.tempo * (vg.rustig ? 1.6 : 1) * (0.8 + Math.random() * 0.5); }
    const v = (150 + S.i * 20) * (vg.rustig ? 0.6 : 1);
    for (const f of S.fotonen) f.x -= v * dt;
    S.fotonen = S.fotonen.filter(f => f.x > -60);
    for (const u of S.uit) { u.x += 420 * dt; u.y -= 260 * dt; }
    S.uit = S.uit.filter(u => u.y > 0);
    // aangeslagen toestanden blijven niet lang: na een tijdje val je vanzelf terug
    if (S.n > 1) { S.verval -= dt; if (S.verval <= 0) val(1 + ((Math.random() * (S.n - 1)) | 0), true); }
    S.flits = Math.max(0, S.flits - dt);
    deel.update(dt); ringen.forEach(r => { r.t -= dt; r.r += 260 * dt; }); for (let k = ringen.length - 1; k >= 0; k--) if (ringen[k].t <= 0) ringen.splice(k, 1);
    for (const u of S.uit) if (Math.random() < 0.6) deel.spoor(u.x, u.y, kleur(u.nm), 2.5);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 14 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
  }
  const zweef = (tekst, x, y, kl) => S.tekst.push({ tekst, x, y, kleur: kl, t: 2.6 });

  /* ---------- tekenen ---------- */
  const niveauY = n => 500 - (E(n) + 13.6) / 13.6 * 400;   // energiediagram: n=1 onderaan
  const baan = n => 18 + n * n * 3.4;                     // straal van de Bohrbaan (∝ n²)
  function doelchips(x, y, w) {
    const doel = S.L.doel;
    const doelen = doel.soort === 'hoog'
      ? Array.from({ length: doel.keer }, (_, k) => ({ tekst: `n ≥ ${doel.n}`, klaar: k < S.gedaan.size }))
      : doel.lijnen.map(([a, b]) => ({ tekst: `${a} → ${b}`, klaar: S.gedaan.has(a + '-' + b) }));
    const stap = w / doelen.length;
    doelen.forEach(({ tekst: label, klaar }, k) => {
      const px = x + k * stap;
      g.fillStyle = klaar ? '#154135' : '#171d39'; g.fillRect(px + 2, y, stap - 4, 25);
      g.strokeStyle = klaar ? '#73efa7' : '#a9a9dc'; g.lineWidth = 1.5; g.strokeRect(px + 2.5, y + 0.5, stap - 5, 24);
      tekst((klaar ? '✓ ' : '') + label, px + stap / 2, y + 18, klaar ? '#8affbb' : '#f1efff', 16);
    });
  }

  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    M.achtergrond(g, W, H, S.t, '#0a0820', '#03020a', '#b38cff');
    M.gloed(g, AX, AY, 260, '#6b4dff', 0.25);
    const modern = !M.isRetro();
    if (modern) {
      // Rustig vlak achter de energiewaarden; de banden zijn nog exact op energieschaal.
      g.fillStyle = '#0d1226'; g.fillRect(25, 59, 312, 452);
      g.strokeStyle = '#41496f'; g.lineWidth = 1; g.strokeRect(25.5, 59.5, 311, 451);
    }
    // spectrumbalk met de doellijnen
    const sx = 500, sw = 390, sy = 54;
    for (let k = 0; k < sw; k++) { g.fillStyle = kleur(380 + k / sw * 370); g.globalAlpha = M.isRetro() ? 0.8 : 0.4; g.fillRect(sx + k, sy, 1, 26); }
    g.globalAlpha = 1; g.strokeStyle = '#3a3160'; g.strokeRect(sx, sy, sw, 26);
    tekst('UV', sx - 26, sy + 19, '#c9a7ff', 13); tekst('IR', sx + sw + 22, sy + 19, '#ff8a66', 13);
    tekst('380 nm', sx, sy + 42, '#b9c3dd', 11); tekst('750 nm', sx + sw, sy + 42, '#b9c3dd', 11);
    if (S.L.doel.soort === 'lijnen') S.L.doel.lijnen.forEach(([a, b], k) => {
      const nm = lambda(dE(a, b)), klaar = S.gedaan.has(a + '-' + b);
      const x = nm < 380 ? sx - 26 : nm > 750 ? sx + sw + 22 : sx + (nm - 380) / 370 * sw;
      const y = nm < 380 || nm > 750 ? sy - 14 - (k % 2) * 14 : sy;
      g.fillStyle = klaar ? kleur(nm) : 'rgba(255,255,255,.25)'; g.fillRect(x - 2, y, 4, nm < 380 || nm > 750 ? 10 : 26);
      if (klaar) M.gloed(g, x, y + 13, 22, kleur(nm), 0.8);
      if (!modern) tekst(`${a}→${b}${klaar ? ' ✓' : ''}`, x, sy + 64 + (k % 2) * 16, klaar ? '#5dff8f' : '#b9c3dd', 12);
    });
    else if (!modern) tekst(`Doel: spring ${S.L.doel.keer}× naar n = ${S.L.doel.n} of hoger (${S.gedaan.size}/${S.L.doel.keer})`, sx + sw / 2, sy + 19, '#ffe14d', 15);
    if (modern) {
      tekst(S.L.doel.soort === 'hoog' ? 'SPRONGEN' : 'DOELLIJNEN', sx - 48, 114, '#d7daf1', 13);
      doelchips(sx, 97, sw);
    }
    // energiediagram
    g.textAlign = 'left';
    for (let n = 1; n <= NMAX; n++) {
      const y = niveauY(n);
      const pad = new Path2D(); pad.moveTo(40, y); pad.lineTo(190, y);
      if (n === S.n) M.neon(g, pad, '#ffe14d', 3);
      else if (modern && S.L.doel.soort === 'hoog' && n >= S.L.doel.n) {
        g.setLineDash([6, 4]); g.strokeStyle = '#91b5fe'; g.lineWidth = 1.8; g.stroke(pad); g.setLineDash([]);
      } else { g.strokeStyle = '#6f7a92'; g.lineWidth = 1.5; g.stroke(pad); }
      g.font = '700 13px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = n === S.n ? '#ffe14d' : '#b9c3dd';
      const ly = n === 4 ? y + 9 : n === 5 ? y + 1 : n === 6 ? y - 8 : y + 4;
      if (ly !== y + 4) { g.strokeStyle = 'rgba(185,195,221,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(190, y); g.lineTo(196, ly - 4); g.stroke(); }
      g.fillText(`n=${n}  ${komma(E(n), 2)} eV`, 198, ly);
    }
    M.gloed(g, 115, niveauY(S.n), 22, '#ffe14d', 0.7); M.bol(g, 115, niveauY(S.n), 7, '#ffe14d');
    tekst('↑ energie', 80, 78, '#b9c3dd', 13);
    // atoom
    for (let n = 1; n <= NMAX; n++) {
      const pad = new Path2D(); pad.arc(AX, AY, baan(n), 0, 7);
      if (n === S.n) M.neon(g, pad, '#b38cff', 2); else { g.strokeStyle = 'rgba(179,140,255,.18)'; g.lineWidth = 1; g.stroke(pad); }
    }
    for (const r of ringen) { g.globalAlpha = Math.max(0, r.t * 1.6); g.strokeStyle = r.kleur; g.lineWidth = 3; g.beginPath(); g.arc(r.x, r.y, r.r, 0, 7); g.stroke(); }
    g.globalAlpha = 1;
    M.gloed(g, AX, AY, 34, '#ff6b6b', 0.6); M.bol(g, AX, AY, 9, '#ff6b6b');
    const a = S.t * (3 / S.n), ex = AX + Math.cos(a) * baan(S.n), ey = AY + Math.sin(a) * baan(S.n);
    if (!M.isRetro()) for (let k = 1; k <= 8; k++) { const ak = a - k * 0.06 * (3 / S.n); g.globalAlpha = 0.3 * (1 - k / 9); g.fillStyle = '#3ee8ff'; g.beginPath(); g.arc(AX + Math.cos(ak) * baan(S.n), AY + Math.sin(ak) * baan(S.n), 6 - k * 0.5, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    M.gloed(g, ex, ey, 30, '#3ee8ff', 0.8); M.bol(g, ex, ey, 7, '#3ee8ff');
    // vangcirkel
    if (modern) {
      const bijAtoom = S.fotonen.some(p => Math.abs(p.x - AX) < 70);
      g.strokeStyle = bijAtoom ? '#ffeb87' : '#a79657'; g.lineWidth = bijAtoom ? 3 : 1.5;
      g.setLineDash(bijAtoom ? [] : [7, 5]); g.beginPath(); g.arc(AX, AY, 70, 0, 2 * Math.PI); g.stroke(); g.setLineDash([]);
      if (bijAtoom) tekst('VANGVENSTER', AX, AY + 91, '#ffeb87', 15);
    } else {
      g.strokeStyle = 'rgba(255,225,77,.35)'; g.setLineDash([6, 6]); g.beginPath(); g.arc(AX, AY, 70, 0, 7); g.stroke(); g.setLineDash([]);
    }
    // inkomende fotonen (golfpakketjes)
    for (const f of S.fotonen) {
      const nm = lambda(f.e), kl = kleur(nm);
      M.gloed(g, f.x, f.y, 40, kl, modern ? 0.22 : 0.45);
      if (modern) {
        g.fillStyle = '#12162b';
        g.fillRect(f.x - 39, f.y - 42, 78, 26);
        g.strokeStyle = kl; g.lineWidth = 1.5; g.strokeRect(f.x - 38.5, f.y - 41.5, 77, 25);
      }
      g.strokeStyle = kl; g.lineWidth = 3; g.beginPath();
      for (let k = -30; k <= 30; k += 2) { const y = f.y + Math.sin(k * 0.45 + f.fase + S.t * 8) * 10 * Math.exp(-(k * k) / 400); k === -30 ? g.moveTo(f.x + k, y) : g.lineTo(f.x + k, y); }
      g.stroke();
      tekst(komma(f.e, 2) + ' eV', f.x, f.y - 22, modern ? '#f5f0ff' : nm >= 380 && nm < 480 ? '#a9b6ff' : kl, 15);   // donkerblauw is slecht leesbaar op zwart
      if (soortLicht(nm) !== 'zichtbaar') tekst(soortLicht(nm), f.x, f.y + 30, kl, 12);
    }
    // uitgezonden fotonen
    for (const u of S.uit) { const pad = new Path2D(); pad.moveTo(u.x - 28, u.y + 17); pad.lineTo(u.x, u.y); M.neon(g, pad, kleur(u.nm), 3); M.gloed(g, u.x, u.y, 18, kleur(u.nm), 0.8); }
    deel.teken(g);
    M.vignet(g, W, H, 0.5);
    g.restore();
    // balk
    g.fillStyle = 'rgba(7,6,15,.9)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d'; g.fillText(S.L.naam.toUpperCase(), 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 330, 26);
    g.fillStyle = '#ff6b9a'; g.fillText('♥ ' + S.levens, 480, 26);
    { // welke fotonen passen nu? (energieverschil naar elk hoger niveau)
      const past = []; for (let k = S.n + 1; k <= NMAX; k++) past.push(`n=${k}: ${komma(dE(S.n, k), 2)}`);
      if (past.length) tekst('Past nu (eV) → ' + past.slice(0, 4).join(' · '), 700, modern ? 142 : 128, '#5dff8f', 14);
    }
    if (S.n > 1) { g.fillStyle = '#ff9b3d'; g.textAlign = 'right'; g.fillText('AANGESLAGEN ' + Math.ceil(S.verval) + ' s', W - 12, 26); }
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); tekst(t.tekst, Math.min(W - 230, Math.max(520, t.x + 160)), t.y, t.kleur, 16); }
    g.globalAlpha = 1;
    if (S.flits > 0) { g.fillStyle = `rgba(255,60,60,${S.flits * 0.5})`; g.fillRect(0, 0, W, H); }
    M.naTeken(c);
  }
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px "Atkinson Hyperlegible", sans-serif';
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }

  /* ---------- einde ---------- */
  function levelKlaar() {
    S.klaar = true;
    const sterren = vg.rustig ? 1 : 1 + (S.levens === 3 ? 1 : 0) + (S.t < 75 ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    eind('GEHAALD!', `Klaar in ${Math.round(S.t)} s. Score: ${S.score}.`, sterren, true);
  }
  function gameOver() {
    if (!S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('GEEN ENERGIE MEER', `Drie fotonen pasten niet. Tip: reken het energieverschil uit met het diagram links. Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekstE, sterren, gehaald) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = 'Sterren: gehaald · geen leven kwijt · binnen 75 seconden. E_n = −13,6 eV / n² en λ (nm) = 1240 / E (eV).';
    $('volgende').hidden = !(gehaald && S.i + 1 < LEVELS.length);
    S.eindScore = S.score; $('eindRecord').hidden = !(gehaald && SH.isRecord('kwantumsprong', S.score));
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
        if (i === v.a) { $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || ''); setTimeout(() => { S.levens = 3; toon('spel'); }, 1600); }
        else { $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || ''); $('vraagSla').textContent = 'Verder'; }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('GEEN ENERGIE MEER', `Score: ${S.score}.`, 0, false); };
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
    const r = SH.ranglijst('kwantumsprong');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.groot(); vg.level = i; bewaarVg(); nieuwLevel(i); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    if (fase === 'spel') {
      if (e.key === ' ') { e.preventDefault(); vang(); }
      if ('12345'.includes(e.key) && e.key.length === 1) val(+e.key);
    }
    if (e.key === 'p' || e.key === 'P') pauze();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  $('knopVang').addEventListener('pointerdown', e => { e.preventDefault(); vang(); });
  $('knopVang').addEventListener('keydown', e => { if (e.key === 'Enter') vang(); });
  document.querySelectorAll('[data-val]').forEach(b => b.onclick = () => val(+b.dataset.val));
  c.addEventListener('pointerdown', () => vang());
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('kwantumsprong', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(dt); else { g.fillStyle = '#05040f'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
