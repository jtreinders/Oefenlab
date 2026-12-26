/* Grafiekpiloot — verborgen arcadespel in de Speelhal van Oefenlab.
   Je vliegroute is je grafiek: stel de getallen in de formule in zodat de grafiek door alle poorten gaat.
   Werelden: lijnen (y = ax + b), parabolen (y = a(x − p)² + q), exponentieel (y = b · gˣ).
   Alleen localStorage (prefix grafiekpiloot_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.GP_VRAGEN || [];
  const W = 960, H = 540, PX0 = 90, PX1 = 900, PY0 = 70, PY1 = 470, XMIN = 0, XMAX = 10, YMIN = -2, YMAX = 8, MARGE = 0.45, RONDES = 5, TIJD = 25;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'grafiekpiloot_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false, vragen: false }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);
  const komma = x => (Math.round(x * 100) / 100).toString().replace('.', ',');
  const kies = a => a[(Math.random() * a.length) | 0];
  const reeks = (van, tot, stap) => { const u = []; for (let v = van; v <= tot + 1e-9; v += stap) u.push(Math.round(v * 100) / 100); return u; };

  const WERELDEN = [
    { naam: 'Lijnen', uitleg: 'y = a·x + b. a is de helling: hoeveel de lijn stijgt per stap naar rechts. b is het startgetal: waar de lijn de y-as snijdt.',
      params: [{ n: 'a', stap: 0.5, min: -3, max: 3, start: 1 }, { n: 'b', stap: 0.5, min: -2, max: 8, start: 0 }],
      f: ([a, b], x) => a * x + b, formule: v => ['y = ', v[0], ' · x + ', v[1]], poorten: [2, 4, 6, 8],
      doel() { for (;;) { const a = kies([-1, -0.5, 0.5, 1]), b = kies(reeks(-1, 7, 0.5)), ok = [0, 10].every(x => a * x + b >= YMIN + 0.3 && a * x + b <= YMAX - 0.3); if (ok) return [a, b]; } } },
    { naam: 'Parabolen', uitleg: 'y = a·(x − p)² + q. De top ligt bij (p, q). Is a positief, dan is de parabool een dal; is a negatief, dan een berg. Hoe groter a, hoe smaller.',
      params: [{ n: 'a', stap: 0.25, min: -1, max: 1, start: 0.25 }, { n: 'p', stap: 0.5, min: 0, max: 10, start: 5 }, { n: 'q', stap: 0.5, min: -2, max: 8, start: 0 }],
      f: ([a, p, q], x) => a * (x - p) * (x - p) + q, formule: v => ['y = ', v[0], ' · (x − ', v[1], ')² + ', v[2]], poorten: [1.5, 3.5, 5, 6.5, 8.5],
      doel() { for (;;) { const a = kies([-0.5, -0.25, 0.25, 0.5]), p = kies(reeks(3, 7, 0.5)), q = a > 0 ? kies(reeks(-1, 2, 0.5)) : kies(reeks(4, 7.5, 0.5)); const ok = [1.5, 8.5].every(x => { const y = a * (x - p) ** 2 + q; return y >= YMIN && y <= YMAX; }); if (ok) return [a, p, q]; } } },
    { naam: 'Exponentieel', uitleg: 'y = b · gˣ. b is de beginwaarde (bij x = 0). g is de groeifactor: groter dan 1 is groei, kleiner dan 1 is afname.',
      params: [{ n: 'b', stap: 0.5, min: 0.5, max: 8, start: 1 }, { n: 'g', stap: 0.1, min: 0.5, max: 1.5, start: 1 }],
      f: ([b, gr], x) => b * Math.pow(gr, x), formule: v => ['y = ', v[0], ' · ', v[1], 'ˣ'], poorten: [2, 4, 6, 8],
      doel() { for (;;) { const b = kies(reeks(0.5, 7, 0.5)), gr = kies([0.7, 0.8, 0.9, 1.1, 1.2]), y = b * Math.pow(gr, 10); if (y <= YMAX - 0.3 && y >= 0.2 && Math.abs(y - b) > 1.5) return [b, gr]; } } }
  ];

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud();
  const sx = x => PX0 + (x - XMIN) / (XMAX - XMIN) * (PX1 - PX0), sy = y => PY1 - (y - YMIN) / (YMAX - YMIN) * (PY1 - PY0);

  function nieuweWereld(i) {
    const Wd = WERELDEN[i];
    S = { i, Wd, ronde: 0, levens: 3, score: 0, herkansing: false, klaar: false, tekst: [], gehaald: 0 };
    info(Wd.naam, Wd.uitleg, 'Kies een getal met ◀ ▶ en verander het met + en −. Druk dan op VLIEG.');
    nieuweRonde();
  }
  function nieuweRonde() {
    S.ronde++; S.doel = S.Wd.doel(); S.v = S.Wd.params.map(p => p.start); S.sel = 0; S.klok = TIJD;
    S.vlucht = null; S.poorten = S.Wd.poorten.map(x => ({ x, y: S.Wd.f(S.doel, x), status: null }));
  }
  function verander(d) {
    if (!S || S.vlucht) return;
    const p = S.Wd.params[S.sel];
    S.v[S.sel] = Math.round(Math.max(p.min, Math.min(p.max, S.v[S.sel] + d * p.stap)) * 100) / 100;
  }
  function vlieg(zonderVoorspelling) {
    if (!S || S.vlucht || S.klaar) return;
    if (vg.vragen && !zonderVoorspelling) { toon('voorspel'); return; }
    S.voorspelling = null;
    S.vlucht = { x: XMIN, t: 0, gemist: false };
    $('melding').textContent = 'Je vliegt.';
  }
  function voorspel(ja) {
    S.voorspelling = ja; toon('spel');
    S.vlucht = { x: XMIN, t: 0, gemist: false };
  }

  /* ---------- update ---------- */
  function update(dt) {
    deel.update(dt);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 20 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    if (!S.vlucht) { if (!vg.rustig) { S.klok -= dt; if (S.klok <= 0) vlieg(true); } return; }
    const V = S.vlucht;
    if (V.einde) { V.einde -= dt; if (V.einde <= 0) rondeKlaar(); return; }
    V.x += dt * 2.6;
    for (const p of S.poorten) {
      if (p.status || V.x < p.x) continue;
      const y = S.Wd.f(S.v, p.x);
      p.status = Math.abs(y - p.y) <= MARGE ? 'door' : 'mis';
      if (p.status === 'door') { S.score += 100; zweef('+100', sx(p.x), sy(y) - 20, '#5dff8f'); deel.knal(sx(p.x), sy(y), '#5dff8f', 22, 200, 0.7, 3); }
      else { V.gemist = true; V.crash = { x: p.x, y }; schud.start(10, 0.4); deel.knal(sx(p.x), sy(Math.max(YMIN, Math.min(YMAX, y))), '#ff9b3d', 40, 260, 1, 4, 80); zweef('Mis! Poort op y ≈ ' + komma(p.y), sx(p.x), sy(Math.max(YMIN, Math.min(YMAX, y))) - 20, '#ff8a8a'); V.einde = 1.6; return; }
    }
    if (V.x >= XMAX) V.einde = 0.8;
  }
  function rondeKlaar() {
    const V = S.vlucht;
    let vtekst = '';
    if (S.voorspelling != null) {
      const goed = S.voorspelling === !V.gemist;
      if (goed) S.score += 100;
      vtekst = goed ? ' Je voorspelling klopte: +100.' : ' Je voorspelling klopte niet.';
    }
    if (V.gemist) {
      S.levens--;
      info('Bijna', `De goede formule was: ${tekstFormule(S.doel)}. Jij had: ${tekstFormule(S.v)}.${vtekst}`, 'Kijk waar de poorten staan en wat elk getal doet.');
      if (S.levens <= 0) return gameOver();
    } else {
      const bonus = vg.rustig ? 0 : Math.round(S.klok) * 20; S.score += bonus; S.gehaald++;
      info('Doorgevlogen!', `${tekstFormule(S.v)} gaat door alle poorten.${vg.rustig ? '' : ' Tijdbonus: ' + bonus + '.'}${vtekst}`, S.Wd.uitleg);
    }
    if (S.ronde >= RONDES) return wereldKlaar();
    nieuweRonde();
  }
  const tekstFormule = v => S.Wd.formule(v).map(d => typeof d === 'number' ? komma(d) : d).join('').replace(/\+ -/g, '− ').replace(/− -/g, '+ ');
  const zweef = (tekst, x, y, kleur) => S.tekst.push({ tekst, x, y, kleur, t: 1.6 });

  /* ---------- tekenen ---------- */
  function modernePoort(X, top, bot, status, kleur) {
    g.save();
    g.beginPath(); g.rect(PX0, PY0, PX1 - PX0, PY1 - PY0); g.clip();
    // Gescheiden, donkere masten laten de echte doorgang vrij.
    for (const [van, tot] of [[PY0, top], [bot, PY1]]) {
      if (tot <= van) continue;
      g.fillStyle = '#0a1422'; g.fillRect(X - 9, van, 18, tot - van);
      g.fillStyle = '#2c4056'; g.fillRect(X - 6, van, 12, tot - van);
      g.fillStyle = '#7590a9'; g.fillRect(X - 5, van, 2, tot - van);
      g.fillStyle = '#132536';
      for (let y = van + 8; y + 3 < tot; y += 14) g.fillRect(X - 3, y, 7, 3);
    }
    for (const y of [top, bot]) {
      g.fillStyle = '#060b15'; g.fillRect(X - 15, y - 4, 30, 8);
      g.fillStyle = kleur; g.fillRect(X - 12, y - 2, 24, 4);
    }
    if (status) {
      const cy = (top + bot) / 2;
      g.fillStyle = '#091221'; g.fillRect(X - 10, cy - 10, 20, 20);
      g.strokeStyle = kleur; g.lineWidth = 3; g.beginPath();
      if (status === 'door') { g.moveTo(X - 5, cy); g.lineTo(X - 1, cy + 4); g.lineTo(X + 6, cy - 5); }
      else { g.moveTo(X - 5, cy - 5); g.lineTo(X + 5, cy + 5); g.moveTo(X - 5, cy + 5); g.lineTo(X + 5, cy - 5); }
      g.stroke();
    }
    g.restore();
  }

  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    M.achtergrond(g, W, H, (S.ronde * 7 + performance.now() / 1000), '#0b1d3a', '#173454', '#3ee8ff');
    const modern = !M.isRetro();
    if (modern) {
      g.fillStyle = '#0b182c'; g.fillRect(PX0, PY0, PX1 - PX0, PY1 - PY0);
      g.strokeStyle = '#344663'; g.lineWidth = 1; g.strokeRect(PX0, PY0, PX1 - PX0, PY1 - PY0);
    }
    // raster en assen
    g.lineWidth = 1; g.font = '700 14px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center';
    for (let x = XMIN; x <= XMAX; x++) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(sx(x), PY0); g.lineTo(sx(x), PY1); g.stroke(); g.fillStyle = '#b9c3dd'; g.fillText(x, sx(x), sy(0) + 16); }
    for (let y = YMIN; y <= YMAX; y++) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(PX0, sy(y)); g.lineTo(PX1, sy(y)); g.stroke(); g.fillStyle = '#b9c3dd'; g.textAlign = 'right'; g.fillText(y, PX0 - 6, sy(y) + 4); g.textAlign = 'center'; }
    g.strokeStyle = '#ecf3ff'; g.lineWidth = 2; g.beginPath(); g.moveTo(PX0, sy(0)); g.lineTo(PX1, sy(0)); g.moveTo(sx(0), PY0); g.lineTo(sx(0), PY1); g.stroke();
    // poorten
    for (const p of S.poorten) {
      const X = sx(p.x), top = sy(p.y + MARGE), bot = sy(p.y - MARGE);
      const kl = p.status === 'door' ? '#5dff8f' : p.status === 'mis' ? '#ff6b6b' : '#ffd23f';
      if (modern) { modernePoort(X, top, bot, p.status, kl); continue; }
      if (top - PY0 > 1) M.blok(g, X - 7, PY0, 14, top - PY0, kl, 4);
      if (PY1 - bot > 1) M.blok(g, X - 7, bot, 14, PY1 - bot, kl, 4);
      M.gloed(g, X, top, 18, kl, 0.6); M.gloed(g, X, bot, 18, kl, 0.6);
      g.fillStyle = 'rgba(255,210,63,.15)'; g.fillRect(X - 6, top, 12, bot - top);
    }
    // getallen op de x-as boven de poorten, zodat ze leesbaar blijven
    g.font = '700 14px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center';
    for (let x = XMIN; x <= XMAX; x++) { g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(x, sx(x), sy(0) + 18); g.fillStyle = '#dbe3f5'; g.fillText(x, sx(x), sy(0) + 18); }
    // jouw grafiek: gestippeld zolang je instelt
    g.strokeStyle = S.vlucht ? '#3ee8ff' : 'rgba(62,232,255,.8)'; g.lineWidth = 3; g.setLineDash(S.vlucht ? [] : [8, 6]);
    g.beginPath(); let begon = false;
    const tot = S.vlucht ? S.vlucht.x : XMAX;
    for (let x = XMIN; x <= tot + 1e-9; x += 0.05) {
      const y = S.Wd.f(S.v, x); if (y < YMIN - 1 || y > YMAX + 1) { begon = false; continue; }
      begon ? g.lineTo(sx(x), sy(y)) : g.moveTo(sx(x), sy(y)); begon = true;
    }
    if (S.vlucht) { const pad = new Path2D(); let b2 = false; for (let x = XMIN; x <= tot + 1e-9; x += 0.05) { const y = S.Wd.f(S.v, x); if (y < YMIN - 1 || y > YMAX + 1) { b2 = false; continue; } b2 ? pad.lineTo(sx(x), sy(y)) : pad.moveTo(sx(x), sy(y)); b2 = true; } M.neon(g, pad, '#3ee8ff', 3); }
    else g.stroke();
    g.setLineDash([]);
    if (modern && S.vlucht?.crash) {
      const p = S.poorten.find(p => p.status === 'mis');
      if (p) {
        const X = sx(p.x), start = sy(p.y), end = sy(Math.max(YMIN, Math.min(YMAX, S.vlucht.crash.y)));
        g.save(); g.strokeStyle = '#ff8b89'; g.lineWidth = 2; g.setLineDash([4, 4]);
        g.beginPath(); g.moveTo(X + 17, start); g.lineTo(X + 17, end); g.stroke();
        g.setLineDash([]); g.beginPath(); g.moveTo(X + 12, end); g.lineTo(X + 22, end); g.stroke(); g.restore();
      }
    }
    // vliegtuig
    if (S.vlucht) {
      const x = Math.min(S.vlucht.x, XMAX), y = S.Wd.f(S.v, x), y2 = S.Wd.f(S.v, x + 0.05);
      const a = Math.atan2(sy(y2) - sy(y), sx(x + 0.05) - sx(x));
      if (S.vlucht.crash) { M.gloed(g, sx(S.vlucht.crash.x), sy(Math.max(YMIN, Math.min(YMAX, S.vlucht.crash.y))), 60, '#ff9b3d', 0.7); }
      else vliegtuig(sx(x), sy(Math.max(YMIN - 0.5, Math.min(YMAX + 0.5, y))), a);
    } else vliegtuig(sx(XMIN) - 10, sy(Math.max(YMIN, Math.min(YMAX, S.Wd.f(S.v, XMIN)))), 0);
    deel.teken(g);
    M.vignet(g, W, H, 0.4);
    g.restore();
    // formule
    g.fillStyle = 'rgba(7,6,15,.85)'; g.fillRect(0, 0, W, 48);
    const delen = S.Wd.formule(S.v); let x = 20; let pi = 0;
    g.textAlign = 'left'; g.font = '700 26px "Atkinson Hyperlegible", sans-serif';
    for (const d of delen) {
      if (typeof d === 'number') {
        const t = komma(d), w = g.measureText(t).width, actief = pi === S.sel && !S.vlucht;
        g.fillStyle = actief ? '#ffe14d' : '#3ee8ff';
        if (actief) { g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.strokeRect(x - 4, 8, w + 8, 34); }
        g.fillText(t, x, 35); x += w + 6; pi++;
      } else { g.fillStyle = '#ecf3ff'; g.fillText(d, x, 35); x += g.measureText(d).width + 4; }
    }
    g.font = '12px "Press Start 2P", monospace'; g.textAlign = 'right';
    g.fillStyle = '#ffe14d'; g.fillText(`RONDE ${S.ronde}/${RONDES}`, W - 260, 30);
    g.fillStyle = '#ff6b9a'; g.fillText('♥ ' + S.levens, W - 180, 30);
    g.fillStyle = S.klok < 6 ? '#ff6b6b' : '#ecf3ff'; g.fillText(S.vlucht || vg.rustig ? String(S.score).padStart(5, '0') : Math.ceil(S.klok) + ' s', W - 16, 30);
    g.textAlign = 'center'; g.font = '700 16px "Atkinson Hyperlegible", sans-serif';
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(t.tekst, t.x, t.y); g.fillStyle = t.kleur; g.fillText(t.tekst, t.x, t.y); }
    g.globalAlpha = 1;
    M.naTeken(c);
  }
  function vliegtuig(x, y, a) {
    M.gloed(g, x - Math.cos(a) * 16, y - Math.sin(a) * 16, 22, '#ff9b3d', 0.7);
    if (S.vlucht && !S.vlucht.crash && Math.random() < 0.8) deel.spoor(x - Math.cos(a) * 16, y - Math.sin(a) * 16, '#ffb35a', 2.5);
    g.save(); g.translate(x, y); g.rotate(a);
    if (!M.isRetro()) {
      g.scale(1.13, 1.13); g.lineJoin = 'round';
      const romp = new Path2D('M 23 0 L 12 6 L -10 8 L -18 4 L -18 -4 L -10 -8 L 12 -6 Z');
      const vleugels = new Path2D('M 5 -4 L -7 -19 L -15 -19 L -10 -4 M 5 4 L -7 19 L -15 19 L -10 4');
      g.strokeStyle = '#081423'; g.lineWidth = 5; g.stroke(vleugels); g.stroke(romp);
      g.fillStyle = '#ff676b'; g.fill(vleugels);
      g.fillStyle = '#e8faff'; g.fill(romp);
      g.fillStyle = '#19495e'; g.beginPath(); g.ellipse(6, 0, 7, 3.6, 0, 0, 2 * Math.PI); g.fill();
      g.fillStyle = '#ffb86b'; g.fillRect(-21, -2.5, 6, 5);
      g.restore(); return;
    }
    g.fillStyle = '#ecf3ff'; g.beginPath(); g.moveTo(18, 0); g.lineTo(-14, -7); g.lineTo(-14, 7); g.closePath(); g.fill();
    g.fillStyle = '#ff4fd8'; g.fillRect(-6, -16, 8, 32); g.fillRect(-16, -8, 5, 16);
    g.restore();
  }

  /* ---------- einde ---------- */
  function wereldKlaar() {
    S.klaar = true;
    const sterren = vg.rustig ? (S.gehaald >= 3 ? 1 : 0) : S.gehaald >= 3 ? 1 + (S.gehaald === RONDES ? 1 : 0) + (S.levens === 3 && S.score >= RONDES * 500 ? 1 : 0) : 0;
    if (sterren) { vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(WERELDEN.length, S.i + 2)); bewaarVg(); }
    eind(sterren ? 'WERELD GEHAALD!' : 'NOG EEN KEER', `${S.gehaald} van de ${RONDES} vluchten foutloos. Score: ${S.score}.`, sterren, sterren > 0);
  }
  function gameOver() {
    if (vg.vragen && !S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('NEERGESTORT', `Geen levens meer. Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekstE, sterren, gehaald) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = 'Sterren: minstens 3 vluchten goed · alle 5 goed · zonder leven kwijt en snel.';
    $('volgende').hidden = !(gehaald && S.i + 1 < WERELDEN.length);
    S.eindScore = S.score; $('eindRecord').hidden = !(S.score > 0 && SH.isRecord('grafiekpiloot', S.score));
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
        if (i === v.a) { $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || ''); setTimeout(() => { S.levens = 1; if (S.ronde >= RONDES) wereldKlaar(); else { nieuweRonde(); toon('spel'); } }, 1600); }
        else { $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || ''); $('vraagSla').textContent = 'Verder'; }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('NEERGESTORT', `Score: ${S.score}.`, 0, false); };
    toon('vraag');
  }

  /* ---------- schermen en invoer ---------- */
  const schermen = ['menu', 'pauze', 'vraag', 'eind', 'voorspel'];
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
    $('vragenAan').setAttribute('aria-pressed', String(vg.vragen));
    const box = $('levelknoppen');
    box.innerHTML = WERELDEN.map((Wd, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${Wd.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('grafiekpiloot');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.groot(); vg.level = i; bewaarVg(); nieuweWereld(i); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  function actie(a) {
    if (fase !== 'spel' || !S) return;
    const n = S.Wd.params.length;
    if (a === 'vorige') S.sel = (S.sel + n - 1) % n; else if (a === 'volgende') S.sel = (S.sel + 1) % n;
    else if (a === 'plus') verander(1); else if (a === 'min') verander(-1); else if (a === 'vlieg') vlieg();
  }
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    const a = { ArrowLeft: 'vorige', ArrowRight: 'volgende', ArrowUp: 'plus', ArrowDown: 'min', Enter: 'vlieg', ' ': 'vlieg' }[e.key];
    if (a && fase === 'spel' && e.target === c) { e.preventDefault(); actie(a); }
    if (e.key === 'p' || e.key === 'P') pauze();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  document.querySelectorAll('[data-knop]').forEach(b => b.addEventListener('click', () => actie(b.dataset.knop)));
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('vragenAan').onclick = () => { vg.vragen = !vg.vragen; bewaarVg(); vulMenu(); };
  $('voorspelJa').onclick = () => voorspel(true); $('voorspelNee').onclick = () => voorspel(false);
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('grafiekpiloot', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(dt); else { g.fillStyle = '#0b1d3a'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
