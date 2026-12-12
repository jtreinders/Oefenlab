/* Kwantumsprong — verborgen arcadespel in de Speelhal van Oefenlab.
   Jij bent het elektron in een waterstofatoom (Bohr: E_n = −13,6 eV / n²).
   Vang alleen fotonen met precies het energieverschil naar een hoger niveau. Val terug en zend zelf
   een foton uit: λ (nm) = 1240 / E (eV). Maak de gevraagde spectraallijnen.
   Alleen localStorage (prefix kwantumsprong_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, VRAGEN = window.KS_VRAGEN || [];
  const W = 960, H = 540, NMAX = 6, AX = 380, AY = 300;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const RUSTIG_BEELD = SH.minderBeweging();
  const OPSLAG = 'kwantumsprong_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {} }, SH.lees(OPSLAG, {}));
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
      if (S.L.doel.soort === 'hoog' && m >= S.L.doel.n && S.sprongen >= 0) {
        S.gedaan.add('hoog' + S.gedaan.size);
        if (S.gedaan.size >= S.L.doel.keer) return levelKlaar();
        zweef(`Niveau ${S.L.doel.n} bereikt! (${S.gedaan.size}/${S.L.doel.keer})`, AX, AY - 160, '#ffe14d');
      }
    } else {
      S.levens--; S.flits = 0.4;
      const past = []; for (let k = S.n + 1; k <= NMAX; k++) past.push(komma(dE(S.n, k), 2));
      zweef(`${komma(f.e, 2)} eV past niet! Vanaf n=${S.n}: ${past.slice(0, 3).join(' / ')} eV`, AX, AY - 130, '#ff8a8a');
      if (S.levens <= 0) gameOver();
    }
  }
  function val(naar, vanzelf) {
    if (!S || fase !== 'spel' || naar >= S.n || naar < 1) return;
    const van = S.n, e = dE(van, naar), nm = lambda(e);
    S.uit.push({ e, nm, x: AX, y: AY, van, naar });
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
    if (S.klok <= 0) { nieuwFoton(); S.klok = S.L.tempo * (0.8 + Math.random() * 0.5); }
    const v = 150 + S.i * 20;
    for (const f of S.fotonen) f.x -= v * dt;
    S.fotonen = S.fotonen.filter(f => f.x > -60);
    for (const u of S.uit) { u.x += 420 * dt; u.y -= 260 * dt; }
    S.uit = S.uit.filter(u => u.y > 0);
    // aangeslagen toestanden blijven niet lang: na een tijdje val je vanzelf terug
    if (S.n > 1) { S.verval -= dt; if (S.verval <= 0) val(1 + ((Math.random() * (S.n - 1)) | 0), true); }
    S.flits = Math.max(0, S.flits - dt);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 14 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
  }
  const zweef = (tekst, x, y, kl) => S.tekst.push({ tekst, x, y, kleur: kl, t: 2.6 });

  /* ---------- tekenen ---------- */
  const niveauY = n => 500 - (E(n) + 13.6) / 13.6 * 400;   // energiediagram: n=1 onderaan
  const baan = n => 18 + n * n * 3.4;                     // straal van de Bohrbaan (∝ n²)
  function teken() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#05040f'; g.fillRect(0, 0, W, H);
    // spectrumbalk met de doellijnen
    const sx = 500, sw = 390, sy = 54;
    for (let k = 0; k < sw; k++) { g.fillStyle = kleur(380 + k / sw * 370); g.globalAlpha = 0.25; g.fillRect(sx + k, sy, 1, 26); }
    g.globalAlpha = 1; g.strokeStyle = '#3a3160'; g.strokeRect(sx, sy, sw, 26);
    tekst('UV', sx - 26, sy + 19, '#c9a7ff', 13); tekst('IR', sx + sw + 22, sy + 19, '#ff8a66', 13);
    tekst('380 nm', sx, sy + 42, '#b9c3dd', 11); tekst('750 nm', sx + sw, sy + 42, '#b9c3dd', 11);
    if (S.L.doel.soort === 'lijnen') S.L.doel.lijnen.forEach(([a, b], k) => {
      const nm = lambda(dE(a, b)), klaar = S.gedaan.has(a + '-' + b);
      const x = nm < 380 ? sx - 26 : nm > 750 ? sx + sw + 22 : sx + (nm - 380) / 370 * sw;
      const y = nm < 380 || nm > 750 ? sy - 14 - (k % 2) * 14 : sy;
      g.fillStyle = klaar ? kleur(nm) : 'rgba(255,255,255,.25)'; g.fillRect(x - 2, y, 4, nm < 380 || nm > 750 ? 10 : 26);
      tekst(`${a}→${b}${klaar ? ' ✓' : ''}`, x, sy + 64 + (k % 2) * 16, klaar ? '#5dff8f' : '#b9c3dd', 12);
    });
    else tekst(`Doel: spring ${S.L.doel.keer}× naar n = ${S.L.doel.n} of hoger (${S.gedaan.size}/${S.L.doel.keer})`, sx + sw / 2, sy + 19, '#ffe14d', 15);
    // energiediagram
    g.textAlign = 'left';
    for (let n = 1; n <= NMAX; n++) {
      const y = niveauY(n);
      g.strokeStyle = n === S.n ? '#ffe14d' : '#6f7a92'; g.lineWidth = n === S.n ? 3 : 1.5;
      g.beginPath(); g.moveTo(40, y); g.lineTo(190, y); g.stroke();
      g.font = '700 13px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = n === S.n ? '#ffe14d' : '#b9c3dd';
      if (n <= 4 || n === NMAX) g.fillText(`n=${n}  ${komma(E(n), 2)} eV`, 198, y + 4);
    }
    g.fillStyle = '#ffe14d'; g.beginPath(); g.arc(115, niveauY(S.n), 7, 0, 7); g.fill();
    tekst('↑ energie', 80, 78, '#b9c3dd', 13);
    // atoom
    for (let n = 1; n <= NMAX; n++) { g.strokeStyle = 'rgba(179,140,255,' + (n === S.n ? 0.8 : 0.18) + ')'; g.lineWidth = n === S.n ? 2 : 1; g.beginPath(); g.arc(AX, AY, baan(n), 0, 7); g.stroke(); }
    g.fillStyle = '#ff6b6b'; g.beginPath(); g.arc(AX, AY, 8, 0, 7); g.fill();
    const a = S.t * (3 / S.n), ex = AX + Math.cos(a) * baan(S.n), ey = AY + Math.sin(a) * baan(S.n);
    if (!RUSTIG_BEELD) { g.shadowColor = '#3ee8ff'; g.shadowBlur = 12; }
    g.fillStyle = '#3ee8ff'; g.beginPath(); g.arc(ex, ey, 7, 0, 7); g.fill(); g.shadowBlur = 0;
    // vangcirkel
    g.strokeStyle = 'rgba(255,225,77,.35)'; g.setLineDash([6, 6]); g.beginPath(); g.arc(AX, AY, 70, 0, 7); g.stroke(); g.setLineDash([]);
    // inkomende fotonen (golfpakketjes)
    for (const f of S.fotonen) {
      const nm = lambda(f.e), kl = kleur(nm);
      g.strokeStyle = kl; g.lineWidth = 3; g.beginPath();
      for (let k = -30; k <= 30; k += 2) { const y = f.y + Math.sin(k * 0.45 + f.fase + S.t * 8) * 10 * Math.exp(-(k * k) / 400); k === -30 ? g.moveTo(f.x + k, y) : g.lineTo(f.x + k, y); }
      g.stroke();
      tekst(komma(f.e, 2) + ' eV', f.x, f.y - 22, kl, 15);
      if (soortLicht(nm) !== 'zichtbaar') tekst(soortLicht(nm), f.x, f.y + 30, kl, 12);
    }
    // uitgezonden fotonen
    for (const u of S.uit) { g.strokeStyle = kleur(u.nm); g.lineWidth = 3; g.beginPath(); g.moveTo(u.x - 20, u.y + 12); g.lineTo(u.x, u.y); g.stroke(); }
    // balk
    g.fillStyle = 'rgba(7,6,15,.9)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d'; g.fillText(S.L.naam.toUpperCase(), 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 330, 26);
    g.fillStyle = '#ff6b9a'; g.fillText('♥ ' + S.levens, 480, 26);
    if (S.n > 1) { g.fillStyle = '#ff9b3d'; g.textAlign = 'right'; g.fillText('AANGESLAGEN ' + Math.ceil(S.verval) + ' s', W - 12, 26); }
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); tekst(t.tekst, Math.min(W - 230, Math.max(520, t.x + 160)), t.y, t.kleur, 16); }
    g.globalAlpha = 1;
    if (S.flits > 0) { g.fillStyle = `rgba(255,60,60,${S.flits * 0.4})`; g.fillRect(0, 0, W, H); }
  }
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px "Atkinson Hyperlegible", sans-serif';
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }

  /* ---------- einde ---------- */
  function levelKlaar() {
    S.klaar = true;
    const sterren = 1 + (S.levens === 3 ? 1 : 0) + (S.t < 75 ? 1 : 0);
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
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('kwantumsprong');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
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
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('kwantumsprong', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(); else { g.fillStyle = '#05040f'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
