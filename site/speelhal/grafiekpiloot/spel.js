/* Grafiekpiloot — verborgen arcadespel in de Speelhal van Oefenlab.
   Je vliegroute is je grafiek: stel de getallen in de formule in zodat de grafiek door alle poorten gaat.
   Werelden: lijnen (y = ax + b), parabolen (y = a(x − p)² + q), exponentieel (y = b · gˣ).
   Alleen localStorage (prefix grafiekpiloot_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, VRAGEN = window.GP_VRAGEN || [];
  const W = 960, H = 540, PX0 = 90, PX1 = 900, PY0 = 70, PY1 = 470, XMIN = 0, XMAX = 10, YMIN = -2, YMAX = 8, MARGE = 0.45, RONDES = 5, TIJD = 25;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'grafiekpiloot_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {} }, SH.lees(OPSLAG, {}));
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
  function vlieg() { if (S && !S.vlucht && !S.klaar) S.vlucht = { x: XMIN, t: 0, gemist: false }; }

  /* ---------- update ---------- */
  function update(dt) {
    S.tekst.forEach(t => { t.t -= dt; t.y -= 20 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    if (!S.vlucht) { S.klok -= dt; if (S.klok <= 0) vlieg(); return; }
    const V = S.vlucht;
    if (V.einde) { V.einde -= dt; if (V.einde <= 0) rondeKlaar(); return; }
    V.x += dt * 2.6;
    for (const p of S.poorten) {
      if (p.status || V.x < p.x) continue;
      const y = S.Wd.f(S.v, p.x);
      p.status = Math.abs(y - p.y) <= MARGE ? 'door' : 'mis';
      if (p.status === 'door') { S.score += 100; zweef('+100', sx(p.x), sy(y) - 20, '#5dff8f'); }
      else { V.gemist = true; V.crash = { x: p.x, y }; zweef('Mis! Poort op y ≈ ' + komma(p.y), sx(p.x), sy(Math.max(YMIN, Math.min(YMAX, y))) - 20, '#ff8a8a'); V.einde = 1.6; return; }
    }
    if (V.x >= XMAX) V.einde = 0.8;
  }
  function rondeKlaar() {
    const V = S.vlucht;
    if (V.gemist) {
      S.levens--;
      info('Bijna', `De goede formule was: ${tekstFormule(S.doel)}. Jij had: ${tekstFormule(S.v)}.`, 'Kijk waar de poorten staan en wat elk getal doet.');
      if (S.levens <= 0) return gameOver();
    } else {
      const bonus = Math.round(S.klok) * 20; S.score += bonus; S.gehaald++;
      info('Doorgevlogen!', `${tekstFormule(S.v)} gaat door alle poorten. Tijdbonus: ${bonus}.`, S.Wd.uitleg);
    }
    if (S.ronde >= RONDES) return wereldKlaar();
    nieuweRonde();
  }
  const tekstFormule = v => S.Wd.formule(v).map(d => typeof d === 'number' ? komma(d) : d).join('');
  const zweef = (tekst, x, y, kleur) => S.tekst.push({ tekst, x, y, kleur, t: 1.6 });

  /* ---------- tekenen ---------- */
  function teken() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    const lucht = g.createLinearGradient(0, 0, 0, H); lucht.addColorStop(0, '#0b1d3a'); lucht.addColorStop(1, '#1c3a5c');
    g.fillStyle = lucht; g.fillRect(0, 0, W, H);
    // raster en assen
    g.lineWidth = 1; g.font = '700 12px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center';
    for (let x = XMIN; x <= XMAX; x++) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(sx(x), PY0); g.lineTo(sx(x), PY1); g.stroke(); g.fillStyle = '#b9c3dd'; g.fillText(x, sx(x), sy(0) + 16); }
    for (let y = YMIN; y <= YMAX; y++) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(PX0, sy(y)); g.lineTo(PX1, sy(y)); g.stroke(); g.fillStyle = '#b9c3dd'; g.textAlign = 'right'; g.fillText(y, PX0 - 6, sy(y) + 4); g.textAlign = 'center'; }
    g.strokeStyle = '#ecf3ff'; g.lineWidth = 2; g.beginPath(); g.moveTo(PX0, sy(0)); g.lineTo(PX1, sy(0)); g.moveTo(sx(0), PY0); g.lineTo(sx(0), PY1); g.stroke();
    // poorten
    for (const p of S.poorten) {
      const X = sx(p.x), top = sy(p.y + MARGE), bot = sy(p.y - MARGE);
      const kl = p.status === 'door' ? '#5dff8f' : p.status === 'mis' ? '#ff6b6b' : '#ffd23f';
      g.fillStyle = kl;
      g.fillRect(X - 6, PY0, 12, Math.max(0, top - PY0)); g.fillRect(X - 6, bot, 12, Math.max(0, PY1 - bot));
      g.fillStyle = 'rgba(255,210,63,.15)'; g.fillRect(X - 6, top, 12, bot - top);
    }
    // jouw grafiek: gestippeld zolang je instelt
    g.strokeStyle = S.vlucht ? '#3ee8ff' : 'rgba(62,232,255,.8)'; g.lineWidth = 3; g.setLineDash(S.vlucht ? [] : [8, 6]);
    g.beginPath(); let begon = false;
    const tot = S.vlucht ? S.vlucht.x : XMAX;
    for (let x = XMIN; x <= tot + 1e-9; x += 0.05) {
      const y = S.Wd.f(S.v, x); if (y < YMIN - 1 || y > YMAX + 1) { begon = false; continue; }
      begon ? g.lineTo(sx(x), sy(y)) : g.moveTo(sx(x), sy(y)); begon = true;
    }
    g.stroke(); g.setLineDash([]);
    // vliegtuig
    if (S.vlucht) {
      const x = Math.min(S.vlucht.x, XMAX), y = S.Wd.f(S.v, x), y2 = S.Wd.f(S.v, x + 0.05);
      const a = Math.atan2(sy(y2) - sy(y), sx(x + 0.05) - sx(x));
      if (S.vlucht.crash) { g.fillStyle = '#ff9b3d'; for (let k = 0; k < 10; k++) { g.beginPath(); g.arc(sx(S.vlucht.crash.x) + Math.cos(k) * 14, sy(Math.max(YMIN, Math.min(YMAX, S.vlucht.crash.y))) + Math.sin(k * 2) * 14, 6, 0, 7); g.fill(); } }
      else vliegtuig(sx(x), sy(Math.max(YMIN - 0.5, Math.min(YMAX + 0.5, y))), a);
    } else vliegtuig(sx(XMIN) - 10, sy(Math.max(YMIN, Math.min(YMAX, S.Wd.f(S.v, XMIN)))), 0);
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
    g.fillStyle = S.klok < 6 ? '#ff6b6b' : '#ecf3ff'; g.fillText(S.vlucht ? String(S.score).padStart(5, '0') : Math.ceil(S.klok) + ' s', W - 16, 30);
    g.textAlign = 'center'; g.font = '700 16px "Atkinson Hyperlegible", sans-serif';
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(t.tekst, t.x, t.y); g.fillStyle = t.kleur; g.fillText(t.tekst, t.x, t.y); }
    g.globalAlpha = 1;
  }
  function vliegtuig(x, y, a) {
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = '#ecf3ff'; g.beginPath(); g.moveTo(18, 0); g.lineTo(-14, -7); g.lineTo(-14, 7); g.closePath(); g.fill();
    g.fillStyle = '#ff4fd8'; g.fillRect(-6, -16, 8, 32); g.fillRect(-16, -8, 5, 16);
    g.restore();
  }

  /* ---------- einde ---------- */
  function wereldKlaar() {
    S.klaar = true;
    const sterren = S.gehaald >= 3 ? 1 + (S.gehaald === RONDES ? 1 : 0) + (S.levens === 3 && S.score >= RONDES * 500 ? 1 : 0) : 0;
    if (sterren) { vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(WERELDEN.length, S.i + 2)); bewaarVg(); }
    eind(sterren ? 'WERELD GEHAALD!' : 'NOG EEN KEER', `${S.gehaald} van de ${RONDES} vluchten foutloos. Score: ${S.score}.`, sterren, sterren > 0);
  }
  function gameOver() {
    if (!S.herkansing && VRAGEN.length) return stelVraag();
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
    const box = $('levelknoppen');
    box.innerHTML = WERELDEN.map((Wd, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${Wd.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('grafiekpiloot');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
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
    const a = { ArrowLeft: 'vorige', ArrowRight: 'volgende', ArrowUp: 'plus', ArrowDown: 'min', Enter: 'vlieg', ' ': 'vlieg', Tab: 'volgende' }[e.key];
    if (a && fase === 'spel') { e.preventDefault(); actie(a); }
    if (e.key === 'p' || e.key === 'P') pauze();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  document.querySelectorAll('[data-knop]').forEach(b => b.addEventListener('click', () => actie(b.dataset.knop)));
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('grafiekpiloot', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(); else { g.fillStyle = '#0b1d3a'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
