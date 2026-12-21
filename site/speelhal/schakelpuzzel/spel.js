/* Schakelpuzzel — verborgen arcadespel in de Speelhal van Oefenlab.
   Puzzelkamers (zoals Sokoban): loop over het rooster en duw losse onderdelen op hun plek.
   De deur gaat pas open als de schakeling klopt. Het doorrekenen gebeurt in model.js.
   Alleen localStorage (prefix schakelpuzzel_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, MD = window.SchakelModel, VRAGEN = window.SP_VRAGEN || [];
  const KAMERS = MD.KAMERS;
  const W = 960, H = 540, VELD = { x: 10, y: 48, w: 690, h: 484 }, PX = 712;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'schakelpuzzel_voortgang';
  const geladen = SH.lees(OPSLAG, null);
  const vg = Object.assign({ kamer: 0, open: 1, sterren: {}, rustig: false, vragen: false, v: 2 }, geladen || {});
  // versie 2: kamer 'De hoek' is tussen kamer 1 en 2 gekomen. Schuif opgeslagen kamernummers op, zodat niemand voortgang kwijtraakt.
  if (geladen && !geladen.v) { if (vg.open >= 2) vg.open++; if (vg.kamer >= 1) vg.kamer++; vg.v = 2; SH.bewaar(OPSLAG, vg); }
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);
  const zacht = () => SH.minderBeweging();

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud();

  /* ---------- kamers ---------- */
  function nieuweRun(i) { S = { score: 0, levens: 3, herkansing: false, t: 0, tekst: [] }; laadKamer(i); }
  function laadKamer(i) {
    const k = KAMERS[i];
    Object.assign(S, { i, k, st: MD.laad(k), hist: [], hint: false, alarm: 0, uit: 0, klaar: false, runKlaar: false, kijk: 'S', vonk: 0,
      limiet: vg.rustig ? Infinity : k.par * 2 + 10 });
    S.st.comps.forEach(o => { o.vx = o.x; o.vy = o.y; });
    S.pv = { x: S.st.speler.x, y: S.st.speler.y };
    S.vorig = toestand();
    toonInfo();
    $('melding').textContent = `Kamer ${i + 1}: ${k.naam}. ${k.uitleg} ${k.doel}`;
  }
  function toonInfo(kop, tekst, tip) {
    const k = S.k;
    if (kop) return info(kop, tekst, tip);
    const metHint = vg.rustig || S.hint;
    info(`Kamer ${S.i + 1} · ${k.naam}`, k.uitleg + ' Doel: ' + k.doel,
      metHint ? 'Hint: ' + k.hint : 'Vast? Druk op H of ? voor een hint (dan geen ster "zonder hint").');
  }
  function toestand() {
    const st = S.st, doel = st.comps.filter(o => o.t === 'lamp' && o.doel);
    return { open: st.open, kort: st.kort, lampen: doel.map(l => l.I >= MD.FEL ? 2 : l.I >= MD.AAN ? 1 : 0) };
  }

  /* ---------- zetten ---------- */
  function beweeg(r) {
    if (!S || fase !== 'spel' || S.alarm > 0 || S.uit > 0 || S.klaar) return;
    S.kijk = r;
    const st = S.st, f = MD.foto(st), res = MD.stap(st, r);
    if (res.actie === 'muur') return;
    if (res.actie === 'dicht') { zweef('De deur zit dicht', st.deur.x, st.deur.y, '#ff8a8a'); $('melding').textContent = 'De deur zit dicht. Eerst moet de schakeling kloppen.'; return; }
    if (res.actie === 'vast') { $('melding').textContent = 'Dit onderdeel zit vast. Alleen onderdelen op een tegel kun je duwen.'; return; }
    if (res.actie === 'klem') { $('melding').textContent = 'Daar kun je dit onderdeel niet heen duwen.'; return; }
    S.hist.push(f);
    if (res.actie === 'duw' || res.actie === 'schakel') SH.klank('tik');
    if (res.actie === 'uit') { S.uit = zacht() ? 0.2 : 0.7; return; }
    if (res.actie === 'schakel') {
      const o = res.c, aan = o.t === 'in' ? o.aan : o.dicht;
      deel.knal(...midden(o.x, o.y), aan ? '#5dff8f' : '#ffe14d', 8, 90, 0.4, 2);
      $('melding').textContent = o.t === 'in' ? `Schakelaar ${o.naam} staat ${aan ? 'aan (1)' : 'uit (0)'}.` : `Schakelaar ${aan ? 'dicht' : 'open'}.`;
    }
    if (st.kort) return kortsluiting();
    if (st.zetten > S.limiet) return teVeel();
    meld();
  }
  /* Vertel wat er veranderd is: lampjes, kring en deur. */
  function meld() {
    const nu = toestand(), oud = S.vorig, st = S.st; S.vorig = nu;
    const zinnen = [];
    nu.lampen.forEach((l, k) => { if (l !== oud.lampen[k]) zinnen.push(`Het lampje bij de deur ${l === 2 ? 'brandt fel' : l === 1 ? 'brandt zwak' : 'is uit'}.`); });
    if (nu.open && !oud.open) {
      zinnen.push('De deur is open!');
      deel.knal(...midden(st.deur.x, st.deur.y), '#5dff8f', 30, 200, 0.9, 3);
      zweef('DEUR OPEN!', st.deur.x, st.deur.y, '#5dff8f'); SH.klank('goed');
    }
    if (!nu.open && oud.open) zinnen.push('De deur is weer dicht.');
    if (zinnen.length) $('melding').textContent = zinnen.join(' ');
  }
  function ongedaan() {
    if (!S || fase !== 'spel' || !S.hist.length || S.uit > 0) return;
    MD.herstel(S.st, S.hist.pop()); S.alarm = 0;
    $('melding').textContent = 'Zet teruggedraaid.'; meld();
  }
  function opnieuw() {
    if (!S || fase !== 'spel' || !S.hist.length || S.uit > 0) return;
    MD.herstel(S.st, S.hist[0]); S.hist = []; S.alarm = 0;
    S.st.comps.forEach(o => { o.vx = o.x; o.vy = o.y; }); S.pv = { x: S.st.speler.x, y: S.st.speler.y };
    $('melding').textContent = 'De kamer begint opnieuw.'; meld();
  }
  function hint() {
    if (!S || fase !== 'spel') return;
    S.hint = true; toonInfo(); $('melding').textContent = 'Hint: ' + S.k.hint;
  }
  function kortsluiting() {
    S.alarm = zacht() ? 3 : 2.4; schud.start(9, 0.5); SH.klank('fout');
    if (!vg.rustig) S.levens--;
    toonInfo('Kortsluiting!', 'De stroom gaat van + naar − alleen door draad, zonder lampje. Dan wordt de stroom heel groot en worden de draden heet. Er moet altijd een lampje (of ander apparaat) in de kring zitten.',
      vg.rustig ? 'Je zet wordt zo teruggedraaid.' : 'Je bent een leven kwijt. Je zet wordt zo teruggedraaid.');
  }
  function naAlarm() {
    MD.herstel(S.st, S.hist.pop()); S.vorig = toestand(); toonInfo();
    if (S.levens <= 0) return gameOver();
  }
  function teVeel() {
    S.levens--; schud.start(6, 0.3);
    MD.herstel(S.st, S.hist[0]); S.hist = []; S.vorig = toestand();
    S.st.comps.forEach(o => { o.vx = o.x; o.vy = o.y; }); S.pv = { x: S.st.speler.x, y: S.st.speler.y };
    toonInfo('Te veel zetten', `Je mag in deze kamer ${S.limiet} zetten doen. De kamer begint opnieuw. Je bent een leven kwijt.`, 'Kies de rustige stand in het menu als je zonder limiet wilt puzzelen.');
    if (S.levens <= 0) gameOver();
  }

  /* ---------- einde van een kamer ---------- */
  const weinig = k => k.par + Math.max(2, Math.round(k.par * 0.25));
  function kamerKlaar() {
    S.klaar = true;
    const k = S.k, z = S.st.zetten;
    const sterren = vg.rustig ? 1 : 1 + (z <= weinig(k) ? 1 : 0) + (S.hint ? 0 : 1);
    const punten = vg.rustig ? 300 : 1000 + Math.max(0, S.limiet - z) * 10 + (S.hint ? 0 : 300);
    S.score += punten; SH.klank('record');
    vg.sterren[k.id] = Math.max(vg.sterren[k.id] || 0, sterren);
    vg.open = Math.max(vg.open, Math.min(KAMERS.length, S.i + 2)); vg.kamer = Math.min(KAMERS.length - 1, S.i + 1); bewaarVg();
    const volgende = KAMERS[S.i + 1], wereldKlaar = !volgende || volgende.wereld !== k.wereld;
    eind(wereldKlaar ? 'WERELD ' + k.wereld + ' KLAAR!' : 'KAMER OPGELOST!',
      `${k.naam}: ${z} zetten (weinig = ${weinig(k)} of minder). +${punten} punten. Score: ${S.score}.`, sterren, true, wereldKlaar);
  }
  function gameOver() {
    if (vg.vragen && !S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('GAME OVER', `Je kwam tot kamer ${S.i + 1}. Score: ${S.score}.`, 0, false, true);
  }
  function eind(titel, tekstE, sterren, gehaald, runKlaar) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = vg.rustig ? 'Rustige stand: maximaal 1 ster.' : 'Sterren: kamer opgelost · weinig zetten · zonder hint.';
    const er = S.i + 1 < KAMERS.length && gehaald;
    $('volgende').hidden = !er;
    $('volgende').textContent = er && runKlaar ? 'VOLGENDE WERELD ▶' : 'VOLGENDE KAMER ▶';
    S.runKlaar = runKlaar;
    S.eindScore = S.score; $('eindRecord').hidden = !(runKlaar && S.score > 0 && SH.isRecord('schakelpuzzel', S.score));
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
        box.querySelectorAll('button').forEach(x => { x.disabled = true; });
        if (i === v.a) { $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || ''); setTimeout(() => { S.levens = 3; toon('spel'); toonInfo(); }, 1600); }
        else { $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || ''); $('vraagSla').textContent = 'Verder'; }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('GAME OVER', `Score: ${S.score}.`, 0, false, true); };
    toon('vraag');
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    deel.update(dt);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 16 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    const snel = zacht() ? 1 : Math.min(1, dt * 18);
    S.st.comps.forEach(o => { o.vx += (o.x - o.vx) * snel; o.vy += (o.y - o.vy) * snel; });
    S.pv.x += (S.st.speler.x - S.pv.x) * snel; S.pv.y += (S.st.speler.y - S.pv.y) * snel;
    if (S.alarm > 0) {
      S.vonk -= dt;
      if (S.vonk <= 0) {   // vonken bij kortsluiting: rustige uitbarstingen, geen flitsend scherm
        S.vonk = zacht() ? 0.6 : 0.16;
        const kort = S.st.comps.filter(o => o.kort);
        if (kort.length) { const o = kort[(Math.random() * kort.length) | 0]; deel.knal(...midden(o.x, o.y), Math.random() < 0.5 ? '#ffe14d' : '#ff7a3d', 10, 180, 0.5, 2.2, 300); }
      }
      S.alarm -= dt; if (S.alarm <= 0) { S.alarm = 0; naAlarm(); }
    }
    if (S.uit > 0) { S.uit -= dt; if (S.uit <= 0) kamerKlaar(); }
    // gloeiende draden: af en toe een vonkje waar veel stroom loopt
    if (!zacht() && !S.k.logica && Math.random() < dt * 3) {
      const lamp = S.st.comps.filter(o => o.t === 'lamp' && o.I >= MD.FEL);
      if (lamp.length) { const o = lamp[(Math.random() * lamp.length) | 0]; deel.spoor(...midden(o.x, o.y), '#ffe9a8', 2); }
    }
  }

  /* ---------- tekenen ---------- */
  let T = 48, OX = 0, OY = 0;
  function maat() {
    const st = S.st; T = Math.floor(Math.min(VELD.w / st.w, VELD.h / st.h, 72));
    OX = VELD.x + Math.floor((VELD.w - st.w * T) / 2); OY = VELD.y + Math.floor((VELD.h - st.h * T) / 2);
  }
  const midden = (x, y) => [OX + (x + 0.5) * T, OY + (y + 0.5) * T];
  const RICHT = MD.RICHT;
  const isRetro = () => M.isRetro();

  /* ---------- Modern met beelden (goedgekeurde beeldronde #1901) ----------
     Vloer, muur, batterij, lamp met fitting, schroefblokjes, monteur en rolluik komen uit beelden/.
     Draden (koper), stroom, open uiteinden, schakelaarstand, lamp aan/uit, deur open/dicht en tekst tekent het spel.
     Ontbreekt een beeld of staat Retro aan, dan tekent het spel alles zoals eerder. */
  const SPB = window.SP_BEELDEN || null, spCache = {};
  const BEELDEN = ['vloer', 'muur', 'batterij', 'lamp', 'blok', 'monteur', 'rolluik'];
  function spBeeld(b) {
    if (!spCache[b]) { const im = new Image(); im.onerror = () => { im.fout = true; }; im.src = 'beelden/' + b + '.webp'; spCache[b] = im; }
    const im = spCache[b]; return im.complete && !im.fout && im.naturalWidth > 0 ? im : null;
  }
  if (SPB) BEELDEN.forEach(spBeeld);
  const metBeelden = () => !!SPB && !isRetro() && BEELDEN.every(spBeeld);
  const TEGEN = { N: 'S', S: 'N', E: 'W', W: 'E' }, HOEK = { E: 0, S: Math.PI / 2, W: Math.PI, N: -Math.PI / 2 };
  function koper(x1, y1, x2, y2, kl) {
    const aan = kl !== '#56608a';
    g.lineCap = 'round';
    if (aan) { g.save(); g.globalAlpha = 0.5; g.strokeStyle = kl; g.lineWidth = T * 0.3; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
    g.strokeStyle = '#1a0f0a'; g.lineWidth = T * 0.19; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.strokeStyle = kl === '#ff4a4a' ? '#d8443a' : '#c8743a'; g.lineWidth = T * 0.12; g.stroke();
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l * T * 0.025, ny = dx / l * T * 0.025;
    g.strokeStyle = '#f6c08a'; g.lineWidth = Math.max(1, T * 0.03); g.beginPath(); g.moveTo(x1 - nx, y1 - ny); g.lineTo(x2 - nx, y2 - ny); g.stroke();
  }
  function verbonden(o, a) {
    const [dx, dy] = RICHT[a], n = S.st.comps.find(c => c !== o && c.x === o.x + dx && c.y === o.y + dy);
    return !!(n && n.arms.includes(TEGEN[a]));
  }
  function openEind(x, y, a) {   // open uiteinde: koperen dop en gele haken eromheen (vorm én kleur)
    M.bol(g, x, y, T * 0.08, '#e08a48');
    const r = T * 0.2, l = T * 0.08; g.strokeStyle = '#ffe14d'; g.lineWidth = Math.max(2, T * 0.035); g.lineCap = 'butt'; g.beginPath();
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { g.moveTo(x + sx * r, y + sy * (r - l)); g.lineTo(x + sx * r, y + sy * r); g.lineTo(x + sx * (r - l), y + sy * r); });
    g.stroke();
  }
  function blokje(x, y, z) { const im = spBeeld('blok'), s = T * (z || 0.3); g.drawImage(im, x - s / 2, y - s / 2 * im.height / im.width, s, s * im.height / im.width); }
  function onderdeelBeeld(o) {
    const px = OX + o.vx * T, py = OY + o.vy * T, cx = px + T / 2, cy = py + T / 2;
    const rust = o.x === o.vx && o.y === o.vy;
    if (o.los) {   // duwbaar draadstuk: verhoogde plaat met schaduw, koper op schroefblokjes
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(px + T * 0.1, py + T * 0.14, T * 0.86, T * 0.86);
      g.drawImage(spBeeld('vloer'), px + T * 0.04, py + T * 0.02, T * 0.9, T * 0.9);
      g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(px + T * 0.04, py + T * 0.02, T * 0.9, T * 0.9);
      g.strokeStyle = '#ffe14d'; g.lineWidth = Math.max(2, T * 0.03); g.setLineDash([T * 0.1, T * 0.07]); g.strokeRect(px + T * 0.06, py + T * 0.04, T * 0.86, T * 0.86); g.setLineDash([]);
    }
    const body = { draad: 0, bat: 0.42, lamp: 0, sch: 0.28, in: 0.3, poort: 0.3 }[o.t] * T;
    o.arms.forEach(a => {
      const [dx, dy] = RICHT[a], kl = armKleur(o, a);
      let van = body;
      if (o.t === 'lamp') van = SPB.lamp.aansluiting / SPB.lamp.h * T * 0.92;
      koper(cx + dx * van, cy + dy * van, cx + dx * T / 2, cy + dy * T / 2, kl);
      if (o.los && o.t === 'draad') blokje(cx + dx * T * 0.3, cy + dy * T * 0.3, 0.26);
      stippen(o, a, cx, cy, body);
      if (rust && !verbonden(o, a)) openEind(cx + dx * T * 0.44, cy + dy * T * 0.44, a);
    });
    if (o.t === 'draad') M.bol(g, cx, cy, Math.max(3, T * 0.085), '#c8743a');
    if (o.t === 'bat') {
      const im = spBeeld('batterij'), w = T * 0.86, h = w * im.height / im.width;
      g.save(); g.translate(cx, cy); g.rotate(HOEK[o.plus]); g.drawImage(im, -w / 2, -h / 2, w, h); g.restore();
      const [mx, my] = RICHT[TEGEN[o.plus]];
      g.font = `700 ${Math.round(T * 0.26)}px "Atkinson Hyperlegible", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#fff'; g.fillText('−', cx + mx * w * 0.2, cy + my * w * 0.2); g.textBaseline = 'alphabetic';
    }
    if (o.t === 'lamp') lampBeeld(o, cx, cy);
    if (o.t === 'sch') {
      const lig = o.arms.includes('E'), [ax, ay] = lig ? [1, 0] : [0, 1], s = T * 0.28;
      const x1 = cx - ax * s, y1 = cy - ay * s, x2 = cx + ax * s, y2 = cy + ay * s, kl = o.dicht && o.I > 0.01 ? '#7df9ff' : '#56608a';
      if (o.dicht) koper(x1, y1, x2, y2, kl);
      else { const h = 0.6, ex = x1 + (ax * Math.cos(h) + ay * Math.sin(h)) * 2 * s, ey = y1 + (ay * Math.cos(h) - ax * Math.sin(h)) * 2 * s; koper(x1, y1, ex, ey, kl); }
      blokje(x1, y1); blokje(x2, y2);
      g.fillStyle = o.dicht ? '#5dff8f' : '#ffb35a'; g.font = `700 ${Math.round(T * 0.19)}px "Atkinson Hyperlegible", sans-serif`; g.textAlign = 'center';
      g.lineWidth = 3; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(o.dicht ? 'DICHT' : 'OPEN', cx, cy + T * 0.46); g.fillText(o.dicht ? 'DICHT' : 'OPEN', cx, cy + T * 0.46);
    }
    if (o.t === 'in') ingang(o, cx, cy);
    if (o.t === 'poort') poort(o, cx, cy);
  }
  function lampBeeld(o, cx, cy) {
    const L = SPB.lamp, im = spBeeld('lamp'), k = T * 0.92 / L.h, aan = o.I >= MD.AAN, b = Math.min(1, o.I);
    const fx = (L.fitting[0] - L.x) * k, fy = (L.fitting[1] - L.y) * k, bolY = (336 - L.fitting[1]) * k, r = 45 * k;
    g.save(); g.translate(cx, cy); if (o.arms.includes('N')) g.rotate(Math.PI / 2);
    if (o.doel) { g.strokeStyle = S.st.open ? '#5dff8f' : '#ffe14d'; g.lineWidth = 2; g.setLineDash([4, 3]); g.beginPath(); g.arc(0, bolY, r + T * 0.08, 0, 7); g.stroke(); g.setLineDash([]); }
    if (aan) M.gloed(g, 0, bolY, T * (0.6 + 0.9 * b), '#ffd84a', 0.35 + 0.5 * b);
    g.drawImage(im, -fx, -fy, L.w * k, L.h * k);
    // twee aansluitingen op de fitting (links en rechts), niet door de bol
    [-1, 1].forEach(z => M.bol(g, z * L.aansluiting * k, 0, Math.max(2.5, T * 0.05), '#d9b35a'));
    if (aan) { g.fillStyle = `rgba(255,${b >= MD.FEL ? 230 : 200},90,${0.35 + 0.4 * b})`; g.beginPath(); g.ellipse(0, bolY, r * 0.92, r * 0.92, 0, 0, 7); g.fill(); }
    if (o.kapot) { g.strokeStyle = '#ff8a8a'; g.lineWidth = Math.max(2, T * 0.03); g.beginPath(); g.moveTo(-r * 0.5, bolY - r * 0.4); g.lineTo(-r * 0.1, bolY); g.lineTo(-r * 0.35, bolY + r * 0.15); g.lineTo(r * 0.1, bolY + r * 0.5); g.stroke(); }
    g.restore();
    if (o.kapot) { g.fillStyle = '#ff8a8a'; g.font = `700 ${Math.round(T * 0.2)}px "Atkinson Hyperlegible", sans-serif`; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText('KAPOT', cx, cy + T * 0.45); g.fillText('KAPOT', cx, cy + T * 0.45); }
  }
  function deurBeeld(x, y) {
    const px = OX + x * T, py = OY + y * T, [cx, cy] = midden(x, y), open = S.st.open, im = spBeeld('rolluik');
    g.drawImage(spBeeld('muur'), px, py, T, T);
    const ix = px + T * 0.12, iy = py + T * 0.08, iw = T * 0.76, ih = T * 0.84;
    g.fillStyle = '#05040f'; g.fillRect(ix, iy, iw, ih);
    if (open) {   // rolluik opgerold: alleen een strook bovenin, daaronder de doorgang
      M.gloed(g, cx, cy, T * 1.1, '#5dff8f', 0.45); g.fillStyle = '#0d3a22'; g.fillRect(ix, iy + ih * 0.2, iw, ih * 0.8);
      g.drawImage(im, 0, im.height * 0.8, im.width, im.height * 0.2, ix, iy, iw, ih * 0.2);
      g.fillStyle = '#5dff8f'; g.font = `700 ${Math.round(T * 0.4)}px "Atkinson Hyperlegible", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('➜', cx, cy + T * 0.08); g.textBaseline = 'alphabetic';
    } else {
      g.drawImage(im, ix, iy, iw, ih);
      g.fillStyle = '#1a1d2e'; g.fillRect(cx - T * 0.1, iy + ih * 0.78, T * 0.2, T * 0.06);   // handgreep
    }
    g.strokeStyle = open ? '#5dff8f' : '#ff6b6b'; g.lineWidth = 3; g.strokeRect(ix, iy, iw, ih);
  }
  function spelerBeeld() {
    const [cx, cy] = midden(S.pv.x, S.pv.y), M2 = SPB.monteur, im = spBeeld('monteur'), k = T * 1.02 / M2.h;
    const fx = (M2.voeten[0] - M2.x) * k, fy = (M2.voeten[1] - M2.y) * k, voet = cy + T * 0.36;
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(cx, voet, T * 0.24, T * 0.07, 0, 0, 7); g.fill();
    g.drawImage(im, cx - fx, voet - fy, M2.w * k, M2.h * k);
    // kijkrichting: een pijltje bij de voeten (het ontwerp heeft alleen een achteraanzicht)
    const [kx, ky] = RICHT[S.kijk], ax = cx + kx * T * 0.34, ay = voet - T * 0.04 + ky * T * 0.14;
    g.fillStyle = '#ffe14d'; g.strokeStyle = '#07060f'; g.lineWidth = 2; g.beginPath();
    g.moveTo(ax + kx * T * 0.09, ay + ky * T * 0.09); g.lineTo(ax - ky * T * 0.07 - kx * T * 0.03, ay + kx * T * 0.07 - ky * T * 0.03); g.lineTo(ax + ky * T * 0.07 - kx * T * 0.03, ay - kx * T * 0.07 - ky * T * 0.03); g.closePath(); g.stroke(); g.fill();
  }


  // Static cabinet light in the unused space of the score bar.
  // st.open means the room's goal was reached, not merely that any current flows.
  function olifantLamp(aan) {
    g.save();
    g.translate(386, 4);
    g.scale(0.52, 0.52);
    g.lineJoin = 'round';
    g.lineCap = 'round';
    if (aan) {
      const licht = g.createRadialGradient(41, 28, 12, 41, 28, 41);
      licht.addColorStop(0, '#3ee8ff55'); licht.addColorStop(1, '#3ee8ff00');
      g.fillStyle = licht; g.fillRect(-6, -7, 94, 70);
    }
    g.fillStyle = aan ? '#fff5e3' : '#1c273f';
    g.strokeStyle = aan ? '#16253f' : '#537089'; g.lineWidth = 3.8;
    g.beginPath();
    g.moveTo(12, 52); g.quadraticCurveTo(8, 41, 14, 33);
    g.quadraticCurveTo(24, 21, 37, 24);
    g.bezierCurveTo(42, 14, 53, 12, 61, 20);
    g.quadraticCurveTo(64, 23, 67, 29);
    g.quadraticCurveTo(78, 35, 77, 20); g.lineTo(83, 18);
    g.quadraticCurveTo(87, 38, 70, 40);
    g.quadraticCurveTo(64, 44, 58, 42);
    g.quadraticCurveTo(55, 47, 61, 53); g.lineTo(62, 57);
    g.lineTo(52, 57); g.lineTo(47, 49); g.lineTo(43, 48);
    g.lineTo(38, 56); g.lineTo(30, 56); g.lineTo(33, 48);
    g.quadraticCurveTo(25, 50, 20, 49); g.lineTo(18, 56); g.lineTo(11, 56);
    g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(13, 37); g.quadraticCurveTo(9, 45, 5, 47); g.stroke();
    g.fillStyle = aan ? '#70dacf' : '#27394c';
    g.beginPath(); g.moveTo(53, 25);
    g.bezierCurveTo(44, 16, 36, 24, 37, 35);
    g.bezierCurveTo(39, 43, 49, 45, 52, 37);
    g.fill(); g.stroke();
    g.fillStyle = aan ? '#16253f' : '#7790a4';
    g.beginPath(); g.arc(58, 28, 2.2, 0, Math.PI * 2); g.fill();
    g.lineWidth = 2; g.beginPath(); g.moveTo(65, 38); g.lineTo(69, 40); g.stroke();
    if (aan) {
      g.fillStyle = '#9bfff2';
      g.fillRect(72, 10, 4, 4); g.fillRect(80, 5, 4, 4); g.fillRect(87, 12, 4, 4);
    }
    g.restore();
  }

  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    M.achtergrond(g, W, H, S.t, '#0b0a24', '#05030f', '#3ee8ff');
    maat();
    const st = S.st, beeld = metBeelden();
    // vloer en muren
    for (let y = 0; y < st.h; y++) for (let x = 0; x < st.w; x++) {
      const i = y * st.w + x, px = OX + x * T, py = OY + y * T;
      if (st.leeg[i]) continue;
      if (beeld) { g.drawImage(spBeeld(st.muur[i] ? 'muur' : 'vloer'), px, py, T, T); continue; }
      if (st.muur[i]) { M.blok(g, px + 1, py + 1, T - 2, T - 2, '#2c2360', 5); continue; }
      g.fillStyle = (x + y) % 2 ? '#141133' : '#17143b'; g.fillRect(px, py, T, T);
    }
    if (st.deur) (beeld ? deurBeeld : deur)(st.deur.x, st.deur.y);
    // onderdelen: eerst vaste, dan losse (die liggen op een tegel)
    const teken1 = beeld ? onderdeelBeeld : onderdeel;
    st.comps.filter(o => !o.los).forEach(teken1);
    st.comps.filter(o => o.los).forEach(teken1);
    (beeld ? spelerBeeld : speler)();
    deel.teken(g);
    for (const tx of S.tekst) { g.globalAlpha = Math.min(1, tx.t * 1.5); tekst(tx.tekst, tx.x, tx.y, tx.kleur, 18); }
    g.globalAlpha = 1;
    M.vignet(g, W, H, 0.4);
    g.restore();
    if (S.alarm > 0) {   // rustig pulserende rode rand (1 keer per seconde), geen flitsen
      const a = zacht() ? 0.5 : 0.35 + 0.25 * Math.sin(S.t * Math.PI * 2);
      g.strokeStyle = `rgba(255,60,60,${a})`; g.lineWidth = 10; g.strokeRect(5, 45, PX - 10, H - 50);
      tekst('KORTSLUITING!', VELD.x + VELD.w / 2, VELD.y + 34, '#ff6b6b', 30);
    }
    paneel();
    // balk
    g.fillStyle = 'rgba(7,6,15,.92)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(`WERELD ${S.k.wereld} · KAMER ${S.i + 1}/${KAMERS.length}`, 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 470, 26);
    g.fillStyle = '#ff6b9a'; g.fillText(vg.rustig ? 'RUSTIG' : '♥ ' + S.levens, 610, 26);
    g.textAlign = 'right'; g.fillStyle = S.st.zetten > S.limiet - 6 ? '#ff6b6b' : '#5dff8f';
    g.fillText('ZETTEN ' + S.st.zetten + (vg.rustig ? '' : '/' + S.limiet), W - 12, 26);
    if (!isRetro()) olifantLamp(st.open && !st.kort);
    M.naTeken(c);
  }

  function deur(x, y) {
    const px = OX + x * T, py = OY + y * T, [cx, cy] = midden(x, y), open = S.st.open;
    g.fillStyle = '#05040f'; g.fillRect(px, py, T, T);
    if (open) { M.gloed(g, cx, cy, T * 1.1, '#5dff8f', 0.5); g.fillStyle = '#0d3a22'; g.fillRect(px + T * 0.15, py + T * 0.08, T * 0.7, T * 0.84); }
    g.strokeStyle = open ? '#5dff8f' : '#ff6b6b'; g.lineWidth = 3; g.strokeRect(px + T * 0.15, py + T * 0.08, T * 0.7, T * 0.84);
    if (!open) {
      g.lineWidth = 3; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(px + T * (0.15 + k * 0.175), py + T * 0.08); g.lineTo(px + T * (0.15 + k * 0.175), py + T * 0.92); g.stroke(); }
    } else { g.fillStyle = '#5dff8f'; g.font = `700 ${Math.round(T * 0.4)}px "Atkinson Hyperlegible", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('➜', cx, cy); g.textBaseline = 'alphabetic'; }
  }

  /* Kleur van een aansluiting: stroom (cyaan), signaal 1 (groen), kortsluiting (rood) of niets (grijsblauw). */
  function armKleur(o, a) {
    if (o.kort && S.alarm > 0) return '#ff4a4a';
    if (S.k.logica) return o.sig && o.sig[a] ? '#5dff8f' : '#56608a';
    const f = Math.abs(o.flow[a] || 0);
    return f > 0.01 ? '#7df9ff' : '#56608a';
  }
  function onderdeel(o) {
    const px = OX + o.vx * T, py = OY + o.vy * T, cx = px + T / 2, cy = py + T / 2;
    if (o.los) {   // losse onderdelen liggen op een tegel die je kunt duwen
      M.blok(g, px + 3, py + 3, T - 6, T - 6, '#3d356e', 7);
      g.fillStyle = 'rgba(255,255,255,.35)';
      [[0.16, 0.16], [0.84, 0.16], [0.16, 0.84], [0.84, 0.84]].forEach(([a, b]) => { g.beginPath(); g.arc(px + a * T, py + b * T, Math.max(1.5, T * 0.03), 0, 7); g.fill(); });
    }
    const body = { draad: 0, bat: 0.3, lamp: 0.26, sch: 0.24, in: 0.3, poort: 0.3 }[o.t] * T;
    // aansluitingen
    o.arms.forEach(a => {
      const [dx, dy] = RICHT[a], p = new Path2D();
      p.moveTo(cx + dx * body, cy + dy * body); p.lineTo(cx + dx * T / 2, cy + dy * T / 2);
      const kl = armKleur(o, a), aan = kl !== '#56608a';
      M.neon(g, p, kl, aan ? Math.max(3, T * 0.09) : Math.max(2, T * 0.07));
      stippen(o, a, cx, cy, body);
    });
    if (o.t === 'draad') { const kl = armKleur(o, o.arms[0]); M.bol(g, cx, cy, Math.max(2.5, T * 0.06), kl); }
    if (o.t === 'bat') batterij(o, cx, cy);
    if (o.t === 'lamp') lamp(o, cx, cy);
    if (o.t === 'sch') schakelaar(o, cx, cy);
    if (o.t === 'in') ingang(o, cx, cy);
    if (o.t === 'poort') poort(o, cx, cy);
  }
  /* Bewegende stippen in de stroomrichting (van + naar −), of in de richting van het signaal. */
  function stippen(o, a, cx, cy, body) {
    const f = o.flow[a] || 0; if (Math.abs(f) < 0.01 || (o.kort && S.alarm > 0)) return;
    const [dx, dy] = RICHT[a], lengte = T / 2 - body, tussen = T / 4;
    const v = S.k.logica ? 55 : 25 + 75 * Math.min(1, Math.abs(f)), fase0 = zacht() ? tussen / 2 : (S.t * v) % tussen;
    g.fillStyle = S.k.logica ? '#d8ffe4' : '#fff6b0';
    for (let e = f > 0 ? (tussen - fase0) % tussen : fase0; e < lengte; e += tussen) {   // e = afstand vanaf de rand van het vak
      const d = T / 2 - e, x = cx + dx * d, y = cy + dy * d;
      M.gloed(g, x, y, T * 0.12, S.k.logica ? '#5dff8f' : '#ffe14d', 0.5);
      g.beginPath(); g.arc(x, y, Math.max(1.6, T * 0.035), 0, 7); g.fill();
    }
  }
  function batterij(o, cx, cy) {
    const lig = o.arms.includes('E'), l = T * 0.62, d = T * 0.34;
    const bw = lig ? l : d, bh = lig ? d : l;
    M.blok(g, cx - bw / 2, cy - bh / 2, bw, bh, '#3a3f55', 5);
    // pluskant rood
    const [px, py] = RICHT[o.plus];
    const kx = px > 0 ? cx + bw / 2 - bw * 0.3 : px < 0 ? cx - bw / 2 : cx - bw / 2, ky = py > 0 ? cy + bh / 2 - bh * 0.3 : py < 0 ? cy - bh / 2 : cy - bh / 2;
    M.blok(g, kx, ky, lig ? bw * 0.3 : bw, lig ? bh : bh * 0.3, '#d9363e', 4);
    g.font = `700 ${Math.round(T * 0.26)}px "Atkinson Hyperlegible", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#fff';
    g.fillText('+', cx + px * (lig ? bw : bh) * 0.35, cy + py * bh * 0.35);
    g.fillText('−', cx - px * (lig ? bw : bh) * 0.35, cy - py * bh * 0.35);
    g.textBaseline = 'alphabetic';
  }
  function lamp(o, cx, cy) {
    const r = T * 0.26, aan = o.I >= MD.AAN, b = Math.min(1, o.I);
    if (o.doel) { g.strokeStyle = S.st.open ? '#5dff8f' : '#ffe14d'; g.lineWidth = 2; g.setLineDash([4, 3]); g.beginPath(); g.arc(cx, cy, r + T * 0.09, 0, 7); g.stroke(); g.setLineDash([]); }
    if (aan) {
      M.gloed(g, cx, cy, T * (0.6 + 0.9 * b), '#ffd84a', 0.35 + 0.5 * b);
      M.bol(g, cx, cy, r, b >= MD.FEL ? '#ffe14d' : '#c9a22a');
    } else M.bol(g, cx, cy, r, o.kapot ? '#3a3340' : '#3b4160');
    // gloeidraad
    g.strokeStyle = aan ? '#fff8d0' : o.kapot ? '#8a7f8f' : '#9aa3c0'; g.lineWidth = Math.max(1.5, T * 0.035);
    g.beginPath();
    if (o.kapot) { g.moveTo(cx - r * 0.6, cy + r * 0.2); g.lineTo(cx - r * 0.15, cy - r * 0.25); g.moveTo(cx + r * 0.15, cy + r * 0.25); g.lineTo(cx + r * 0.6, cy - r * 0.2); }
    else { g.moveTo(cx - r * 0.6, cy); for (let k = 0; k < 4; k++) g.lineTo(cx - r * 0.45 + k * r * 0.3, cy + (k % 2 ? r * 0.25 : -r * 0.25)); g.lineTo(cx + r * 0.6, cy); }
    g.stroke();
    if (o.kapot) { g.fillStyle = '#ff8a8a'; g.font = `700 ${Math.round(T * 0.2)}px "Atkinson Hyperlegible", sans-serif`; g.textAlign = 'center'; g.fillText('KAPOT', cx, cy + r + T * 0.17); }
  }
  function schakelaar(o, cx, cy) {
    const lig = o.arms.includes('E'), s = T * 0.24, [ax, ay] = lig ? [1, 0] : [0, 1];
    const x1 = cx - ax * s, y1 = cy - ay * s, x2 = cx + ax * s, y2 = cy + ay * s;
    const kl = o.dicht && o.I > 0.01 ? '#7df9ff' : '#c9d3e2';
    g.strokeStyle = kl; g.lineWidth = Math.max(3, T * 0.07); g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1);
    if (o.dicht) g.lineTo(x2, y2);
    else { const h = 0.65; g.lineTo(x1 + (ax * Math.cos(h) + ay * Math.sin(h)) * 2 * s, y1 + (ay * Math.cos(h) - ax * Math.sin(h)) * 2 * s); }
    g.stroke();
    M.bol(g, x1, y1, T * 0.06, '#ffe14d'); M.bol(g, x2, y2, T * 0.06, '#ffe14d');
    g.fillStyle = o.dicht ? '#5dff8f' : '#ffb35a'; g.font = `700 ${Math.round(T * 0.19)}px "Atkinson Hyperlegible", sans-serif`; g.textAlign = 'center';
    g.fillText(o.dicht ? 'DICHT' : 'OPEN', cx, cy + T * 0.44);
  }
  function ingang(o, cx, cy) {
    const s = T * 0.6;
    M.blok(g, cx - s / 2, cy - s / 2, s, s, o.aan ? '#1d6b3c' : '#3a3f55', 6);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#fff'; g.font = `700 ${Math.round(T * 0.26)}px "Atkinson Hyperlegible", sans-serif`; g.fillText(o.naam, cx, cy - T * 0.08);
    g.fillStyle = o.aan ? '#5dff8f' : '#b9c3dd'; g.font = `700 ${Math.round(T * 0.18)}px "Atkinson Hyperlegible", sans-serif`; g.fillText(o.aan ? 'AAN 1' : 'UIT 0', cx, cy + T * 0.17);
    g.textBaseline = 'alphabetic';
    if (o.aan) M.gloed(g, cx, cy, T * 0.6, '#5dff8f', 0.3);
  }
  function poort(o, cx, cy) {
    const bw = T * 0.56, bh = T * 0.6;
    M.blok(g, cx - bw / 2, cy - bh / 2, bw, bh, '#2f3b6e', 5);
    g.strokeStyle = o.uitwaarde ? '#5dff8f' : '#9aa3c0'; g.lineWidth = 2; g.strokeRect(cx - bw / 2 + 1, cy - bh / 2 + 1, bw - 2, bh - 2);
    if (o.soort === 'NIET') { g.fillStyle = '#05040f'; g.strokeStyle = o.uitwaarde ? '#5dff8f' : '#9aa3c0'; g.beginPath(); g.arc(cx + bw / 2 + T * 0.05, cy, T * 0.05, 0, 7); g.fill(); g.stroke(); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    g.font = `700 ${Math.round(T * 0.26)}px "Atkinson Hyperlegible", sans-serif`;
    g.fillText(o.soort === 'EN' ? '&' : o.soort === 'OF' ? '≥1' : '1', cx, cy - T * 0.07);
    g.font = `700 ${Math.round(T * 0.15)}px "Atkinson Hyperlegible", sans-serif`; g.fillStyle = '#ffe14d';
    g.fillText(o.soort, cx, cy + T * 0.17);
    g.textBaseline = 'alphabetic';
  }
  function speler() {
    const [cx, cy] = midden(S.pv.x, S.pv.y), [kx, ky] = RICHT[S.kijk];
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(cx, cy + T * 0.3, T * 0.24, T * 0.08, 0, 0, 7); g.fill();
    M.gloed(g, cx, cy, T * 0.7, '#3ee8ff', 0.25);
    M.blok(g, cx - T * 0.2, cy - T * 0.02, T * 0.4, T * 0.32, '#e8702a', 6);        // overall
    M.bol(g, cx, cy - T * 0.14, T * 0.17, '#f2c9a0');                               // hoofd
    g.fillStyle = '#ffe14d'; g.beginPath(); g.arc(cx, cy - T * 0.17, T * 0.18, Math.PI, 0); g.fill();   // helm
    g.fillRect(cx - T * 0.22, cy - T * 0.18, T * 0.44, T * 0.04);
    g.fillStyle = '#111';
    if (S.kijk !== 'N') { [-1, 1].forEach(z => { g.beginPath(); g.arc(cx + kx * T * 0.07 + z * T * 0.06, cy - T * 0.1 + ky * T * 0.02, Math.max(1.5, T * 0.025), 0, 7); g.fill(); }); }
  }
  function paneel() {
    const st = S.st, k = S.k, x = PX, w = W - PX - 10;
    g.fillStyle = isRetro() ? '#1d2b53' : 'rgba(15,12,40,.88)'; g.beginPath(); g.roundRect(x, 48, w, 484, 12); g.fill();
    g.strokeStyle = st.open ? '#5dff8f' : 'rgba(179,140,255,.6)'; g.lineWidth = 2; g.stroke();
    let y = 76;
    g.textAlign = 'left'; g.font = '11px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText('DOEL', x + 14, y); y += 22;
    g.font = '16px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#ecf3ff';
    y = wrap(k.doel, x + 14, y, w - 28, 21) + 14;
    g.font = '11px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d'; g.fillText(k.logica ? 'TABEL' : 'KRING', x + 14, y); y += 24;
    g.font = '700 16px "Atkinson Hyperlegible", sans-serif';
    if (k.logica && st.tabel) {
      const kol = [x + 24, x + 64, x + 116, x + 170];
      g.fillStyle = '#b9c3dd'; ['A', 'B', 'moet', 'is'].forEach((t, i) => g.fillText(t, kol[i], y)); y += 22;
      st.tabel.forEach(r => {
        const ok = r.wil === r.is;
        g.fillStyle = '#ecf3ff'; g.fillText(r.inn[0], kol[0], y); g.fillText(r.inn[1], kol[1], y); g.fillText(r.wil ? 'aan' : 'uit', kol[2], y);
        g.fillStyle = ok ? '#5dff8f' : '#ff8a8a'; g.fillText((r.is ? 'aan' : 'uit') + (ok ? ' ✓' : ' ✗'), kol[3], y);
        y += 22;
      });
      y += 4; g.fillStyle = '#b9c3dd'; g.font = '15px "Atkinson Hyperlegible", sans-serif';
      y = wrap('De deur test alle standen van A en B.', x + 14, y, w - 28, 19) + 10;
    } else {
      let regel, kl;
      if (st.kort) { regel = 'Kortsluiting! + en − zijn direct verbonden.'; kl = '#ff6b6b'; }
      else if (st.stroom > 0.01) { regel = 'Gesloten: er loopt stroom.'; kl = '#7df9ff'; }
      else { regel = 'Open: er loopt geen stroom.'; kl = '#ffb35a'; }
      g.fillStyle = kl; y = wrap(regel, x + 14, y, w - 28, 20) + 6;
      g.font = '15px "Atkinson Hyperlegible", sans-serif';
      st.comps.filter(o => o.t === 'lamp').forEach((o, i) => {
        if (i > 3) return;
        const s = o.kapot ? 'kapot' : o.I >= MD.FEL ? 'fel' : o.I >= MD.AAN ? 'zwak' : 'uit';
        g.fillStyle = o.kapot ? '#ff8a8a' : s === 'uit' ? '#b9c3dd' : '#ffe14d';
        g.fillText(`${o.doel ? 'Lampje bij de deur' : 'Lampje'}: ${s}`, x + 14, y); y += 20;
      });
      if (k.fel) { g.fillStyle = '#b9c3dd'; y = wrap('Let op: fel branden is nodig.', x + 14, y + 4, w - 28, 19); }
      y += 10;
    }
    g.font = '11px "Press Start 2P", monospace'; g.fillStyle = st.open ? '#5dff8f' : '#ff8a8a';
    g.fillText(st.open ? 'DEUR OPEN ▶' : 'DEUR DICHT', x + 14, y + 8); y += 34;
    g.font = '15px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#b9c3dd';
    g.fillText(`Weinig zetten: ${weinig(k)} of minder`, x + 14, y); y += 20;
    g.fillText(metBeelden() ? 'Gele stippelrand = duwbaar' : 'Tegel met stipjes = duwbaar', x + 14, y); y += 20;
    g.fillText('Z = terug · R = opnieuw', x + 14, y); y += 20;
    g.fillText('H = hint · P = pauze', x + 14, y);
  }
  function wrap(t, x, y, mw, lh) {
    let regel = '';
    for (const woord of t.split(' ')) {
      const test = regel ? regel + ' ' + woord : woord;
      if (g.measureText(test).width > mw && regel) { g.fillText(regel, x, y); y += lh; regel = woord; } else regel = test;
    }
    if (regel) { g.fillText(regel, x, y); y += lh; }
    return y;
  }
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px "Atkinson Hyperlegible", sans-serif';
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }
  const zweef = (t, x, y, kl) => { const [px, py] = midden(x, y); S.tekst.push({ tekst: t, x: Math.max(90, Math.min(PX - 90, px)), y: py - T * 0.6, kleur: kl, t: 1.6 }); };

  /* ---------- schermen en invoer ---------- */
  const schermen = ['menu', 'pauze', 'vraag', 'eind'];
  function toon(naam) {
    fase = naam;
    document.body.classList.toggle('speelt', naam === 'spel' || naam === 'pauze');
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    $('bediening').style.visibility = naam === 'spel' || naam === 'pauze' ? 'visible' : 'hidden';
    if (naam === 'spel') c.focus();
    else { const f = naam === 'menu' ? $('start') : naam === 'eind' ? (!$('eindRecord').hidden ? $('letters') : !$('volgende').hidden ? $('volgende') : $('opnieuw')) : $(naam).querySelector('.groot:not([hidden]), button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }
  function info(kop, tekstI, tip) {
    $('info').innerHTML = '<b>' + kop.toUpperCase() + '</b>' + tekstI + (tip ? '<span class="tip">▶ ' + tip + '</span>' : '');
    $('melding').textContent = kop + '. ' + tekstI.replace(/<[^>]+>/g, ''); pas();
  }
  function vulMenu() {
    $('rustig').setAttribute('aria-pressed', String(vg.rustig)); $('vragen').setAttribute('aria-pressed', String(!!vg.vragen));
    vg.kamer = Math.min(vg.kamer, vg.open - 1);
    const box = $('kamerknoppen');
    box.innerHTML = MD.WERELDEN.map((naam, w) => `<p class="wereld">WERELD ${w + 1}: ${naam.toUpperCase()}</p><div class="rij" role="group" aria-label="Wereld ${w + 1}: ${naam}">` +
      KAMERS.map((k, i) => k.wereld !== w + 1 ? '' : `<button class="keuze" data-kamer="${i}" aria-pressed="${i === vg.kamer}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${k.naam} ${'★'.repeat(vg.sterren[k.id] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('') + '</div>').join('');
    box.querySelectorAll('[data-kamer]').forEach(b => { b.onclick = () => { vg.kamer = +b.dataset.kamer; bewaarVg(); vulMenu(); $('kamerknoppen').querySelector(`[data-kamer="${vg.kamer}"]`).focus(); }; });
    const r = SH.ranglijst('schakelpuzzel');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.klank('start'); SH.groot(); vg.kamer = Math.max(0, Math.min(i, vg.open - 1, KAMERS.length - 1)); bewaarVg(); nieuweRun(vg.kamer); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  const TOETS = { ArrowUp: 'N', ArrowDown: 'S', ArrowLeft: 'W', ArrowRight: 'E', w: 'N', s: 'S', a: 'W', d: 'E', W: 'N', S: 'S', A: 'W', D: 'E' };
  let laatste = 0;
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    if (fase === 'spel') {
      const r = TOETS[e.key];
      if (r) { e.preventDefault(); const nu = performance.now(); if (e.repeat && nu - laatste < 120) return; laatste = nu; return beweeg(r); }
      if (e.key === 'z' || e.key === 'Z' || e.key === 'Backspace') { e.preventDefault(); return ongedaan(); }
      if (e.key === 'r' || e.key === 'R') { e.preventDefault(); return opnieuw(); }
      if (e.key === 'h' || e.key === 'H') { e.preventDefault(); return hint(); }
    }
    if (e.key === 'p' || e.key === 'P' || (e.key === 'Escape' && fase === 'spel')) pauze();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  // tikken op het veld: één stap in de richting van de tik
  c.addEventListener('pointerdown', e => {
    if (!S || fase !== 'spel') return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (x > PX) return;
    const [px, py] = midden(S.st.speler.x, S.st.speler.y), dx = x - px, dy = y - py;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < T * 0.5) return;
    beweeg(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'E' : 'W') : (dy > 0 ? 'S' : 'N'));
  });
  [['knopL', 'W'], ['knopU', 'N'], ['knopD', 'S'], ['knopR', 'E']].forEach(([id, r]) => { $(id).onclick = () => beweeg(r); });
  $('knopTerug').onclick = ongedaan; $('knopOpnieuw').onclick = opnieuw; $('knopHint').onclick = hint;
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('vragen').onclick = () => { vg.vragen = !vg.vragen; bewaarVg(); vulMenu(); };
  SH.geluidKnop($('geluid'));
  $('start').onclick = () => start(vg.kamer);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => {
    if (S.runKlaar) return start(S.i + 1);
    laadKamer(S.i + 1); toon('spel');
  };
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('schakelpuzzel', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (S && fase === 'spel' && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(dt); else { g.fillStyle = '#05030f'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
  if (location.hash === '#test') window.__SP = { S: () => S, beweeg, ongedaan, opnieuw, hint, fase: () => fase, MD };
})();
