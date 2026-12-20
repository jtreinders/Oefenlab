/* Vervoegingsinvasie — verborgen arcadespel in de Speelhal van Oefenlab (naar Space Invaders).
   Rijen invallers zakken naar beneden. Elke invaller draagt een onderwerp en een werkwoord.
   De speler typt de juiste vorm; het kanon schiet op de laagste invaller waarbij die vorm hoort.
   Fout: het kanon hapert even en de goede vorm verschijnt als hint. De vormen staan in data.js.
   Alleen localStorage (prefix vervoegingsinvasie_ en via speelhal.js).
   Staand spelen op een telefoon is hier juist goed (je typt): daarom zet dit spel body.speelt niet
   en roept het Speelhal.draaiScherm() niet aan. */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VI = window.VI, VRAGEN = window.VI_VRAGEN || [];
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const inp = $('invoer');
  const SPEL = 'vervoegingsinvasie', OPSLAG = 'vervoegingsinvasie_voortgang';
  const TALEN = Object.keys(VI.TALEN);
  const vg = Object.assign({ taal: 'frans', wijze: 'typen', level: {}, open: {}, sterren: {}, sterrenK: {}, rustig: false }, SH.lees(OPSLAG, {}));
  TALEN.forEach(t => { vg.level[t] = vg.level[t] || 0; vg.open[t] = vg.open[t] || 1; vg.sterren[t] = vg.sterren[t] || {}; vg.sterrenK[t] = vg.sterrenK[t] || {}; });
  if (vg.wijze !== 'kiezen') vg.wijze = 'typen';
  /* Sterren en records apart per invoerwijze. */
  const sterrenVan = (w, t) => (w === 'kiezen' ? vg.sterrenK : vg.sterren)[t];
  const spelId = w => w === 'kiezen' ? SPEL + '-kiezen' : SPEL;
  if (!VI.TALEN[vg.taal]) vg.taal = 'frans';
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);
  const zacht = () => SH.minderBeweging();

  const RIJKLEUR = ['#3ee8ff', '#ff4fd8', '#5dff8f', '#ffe14d'];
  const GOLVEN = [8, 10, 12];
  const TIJD = [52, 48, 44, 42];   // seconden tot de onderste rij de grond haalt (eerste golf)
  const FONT = '"Atkinson Hyperlegible", sans-serif';

  let W = 960, H = 540, lay = null, S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud();

  /* ---------- opbouw ---------- */
  function maakLayout() {
    const vw = (window.visualViewport && visualViewport.width) || innerWidth;
    const smal = vw < 700;
    W = smal ? 420 : 960; H = smal ? 520 : 540;
    c.width = W; c.height = H;
    const cols = smal ? 3 : 5, bw = smal ? 124 : 162, bh = 50, gap = smal ? 10 : 14;
    const formW = cols * bw + (cols - 1) * gap;
    return { smal, cols, bw, bh, gap, formW, x0: (W - formW) / 2, rowH: smal ? 58 : 60, top: 96,
      grond: H - 52, schildY: H - 128, amp: Math.max(0, (W - formW) / 2 - 10), kanonY: H - 14 };
  }
  function maakSchilden() {
    const n = 3, cel = 8, kol = lay.smal ? 8 : 11, rijen = 4, lijst = [];
    for (let k = 0; k < n; k++) {
      const breed = kol * cel, x = W * (k + 1) / (n + 1) - breed / 2, cellen = new Uint8Array(kol * rijen).fill(1);
      // klassieke vorm: hoeken boven weg, boogje onder
      cellen[0] = cellen[kol - 1] = 0;
      for (let cI = Math.floor(kol / 2) - 1; cI <= Math.ceil(kol / 2); cI++) if (cI > 0 && cI < kol - 1) cellen[(rijen - 1) * kol + cI] = 0;
      lijst.push({ x, y: lay.schildY, kol, rijen, cel, cellen });
    }
    return lijst;
  }
  function schud_(a) { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function nieuwLevel(i) {
    lay = maakLayout();
    const taal = vg.taal, T = VI.TALEN[taal], L = T.levels[i];
    const items = VI.maakItems(taal, i);
    // nadruk: personen met de lastige vorm komen vaker
    const pool = items.concat(L.nadruk ? items.filter(x => L.nadruk.includes(x.p)) : []);
    S = { wijze: vg.wijze, opties: [], keuzeSleutel: null, keuzeDoel: null, taal, T, L, i, pool, stapel: [], ufoPool: schud_(VI.maakUfo(taal, i)), golf: -1, inv: [], ufo: null, schoten: [], bommen: [],
      schilden: maakSchilden(), kanon: { x: W / 2, doel: W / 2, hapert: 0 }, score: 0, levens: 3, levensKwijt: 0, combo: 0, maxCombo: 0,
      eersteGoed: 0, totaal: 0, fouten: new Map(), tekst: [], toast: null, banner: null, t: 0, flits: 0, klaar: false, herkansing: false,
      wacht: false, golfPauze: 0, ufoKlok: 14 + Math.random() * 6, bomKlok: 4, fx: 0, fy: 0 };
    zetTekens(); zetWijze();
    inp.lang = T.lang; inp.value = '';
    info(`${T.naam} ${i + 1}: ${L.naam}`, S.wijze === 'kiezen' ? L.uitleg.replace(/Typ alleen de vorm van het werkwoord\. ?/, '').replace(/ Bij je · avoir typ je ai \(j’ai mag ook\)\./, '') : L.uitleg, `Tijd: ${L.tijd}. ` + (S.wijze === 'kiezen' ? 'Kies de goede vorm met een knop of de cijfertoetsen 1–4.' : 'Typ de vorm en druk op Enter.'));
    volgendeGolf();
  }
  function trekItem(gebruikt) {
    for (let poging = 0; poging < 50; poging++) {
      if (!S.stapel.length) S.stapel = schud_(S.pool.slice());
      const it = S.stapel.pop(), k = it.o + '|' + it.w;
      if (!gebruikt.has(k)) { gebruikt.add(k); return it; }
    }
    return S.pool[(Math.random() * S.pool.length) | 0];
  }
  function volgendeGolf() {
    S.golf++; S.wacht = false; S.golfPauze = 0;
    const n = GOLVEN[S.golf], cols = lay.cols, rijen = Math.ceil(n / cols), gebruikt = new Set();
    S.inv = [];
    for (let k = 0; k < n; k++) {
      const r = Math.floor(k / cols), inRij = Math.min(cols, n - r * cols), col = k % cols;
      const cx = (cols - inRij) / 2 + col;   // een korte rij staat in het midden
      S.inv.push({ it: trekItem(gebruikt), r, cx, x: 0, y: 0, hint: 0, fout: false, doel: false, dood: false });
    }
    S.rijen = rijen; S.fy = 0; S.totaal += n; S.golfTot = n;
    const reis = lay.grond - (lay.top + (rijen - 1) * lay.rowH + lay.bh);
    S.v = reis / ((TIJD[S.i] - S.golf * 4) * (vg.rustig ? 1.8 : 1));
    S.banner = { tekst: `GOLF ${S.golf + 1}/${GOLVEN.length}`, t: 1.6 };
    plaats();
    beschrijf();
    melding(`Golf ${S.golf + 1}. ${n} invallers.`);
  }
  function plaats() {
    for (const v of S.inv) {
      v.x = lay.x0 + v.cx * (lay.bw + lay.gap) + S.fx;
      v.y = lay.top + v.r * lay.rowH + S.fy;
    }
  }
  const levend = () => S.inv.filter(v => !v.dood);

  /* ---------- schieten en nakijken ---------- */
  function vuur() {
    if (fase !== 'spel' || !S || S.klaar) return;
    if (S.wacht) { inp.value = ''; return volgendeGolf(); }
    const tekst = inp.value;
    if (!tekst.trim()) return;
    if (S.golfPauze > 0) return;
    if (S.kanon.hapert > 0) { toast('Het kanon hapert nog even…', '#ffb35a'); return; }
    const kand = levend().filter(v => !v.doel).sort((a, b) => b.y - a.y);
    for (const v of kand) {
      const r = VI.vergelijk(tekst, v.it, S.taal);
      if (r.ok) return raak(v, r, tekst);
    }
    if (S.ufo && !S.ufo.doel) {
      const r = VI.vergelijk(tekst, S.ufo.it, S.taal);
      if (r.ok) return raak(S.ufo, r, tekst);
    }
    mis(tekst, kand);
  }
  function raak(doel, r, tekst) {
    inp.value = '';
    doel.doel = true;
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
    if (!doel.ufo && !doel.fout) S.eersteGoed++;
    S.schoten.push({ x: S.kanon.x, y: lay.kanonY - 34, doel });
    S.kanon.doel = midden(doel).x;
    const zin = `${doel.it.o} ${doel.it.a.find(a => VI.normaliseer(tekst, S.taal) === a.toLowerCase()) || doel.it.a[0]}`;
    if (r.ss) { toast(`Goed! Schrijf wel ß: ${r.ss}`, '#5dff8f'); melding(`Goed: ${zin}. Let op: in het Duits schrijf je hier ß: ${r.ss}.`); }
    else melding(`Goed: ${zin}.`);
  }
  function mis(tekst, kand, vast) {
    const t = VI.normaliseer(tekst, S.taal);
    let doel = null, accent = null;
    if (vast && !vast.dood) { doel = vast; const r = VI.vergelijk(tekst, vast.it, S.taal); if (r.accent !== undefined) accent = r; }
    if (!doel) for (const v of kand) { const r = VI.vergelijk(tekst, v.it, S.taal); if (r.accent !== undefined) { doel = v; accent = r; break; } }
    if (!doel && !vast) {
      let best = null, bd = 1e9;
      for (const v of kand) for (const a of v.it.a) { const d = VI.afstand(t, a.toLowerCase()); if (d < bd) { bd = d; best = v; } }
      if (best && bd <= Math.max(1, Math.floor(t.length / 3))) doel = best;
    }
    if (!doel) doel = kand[0] || null;
    S.combo = 0;
    S.kanon.hapert = vg.rustig ? 0.5 : 0.9;
    schud.start(3, 0.2);
    deel.knal(S.kanon.x, lay.kanonY - 30, '#ff6b6b', 10, 120, 0.4, 2.5);
    if (S.wijze === 'typen') inp.select();
    if (!doel) { toast('✗ Geen invaller met deze vorm.', '#ff8a8a'); melding('Niet goed: geen invaller met deze vorm.'); return; }
    doel.fout = true; doel.hint = vg.rustig ? Infinity : 2.6;
    noteerFout(doel.it, tekst.trim());
    const goed = doel.it.a[0];
    if (accent) {
      const woord = S.taal === 'duits' ? 'de umlaut' : 'het accent';
      toast(`Bijna: let op ${woord}${accent.accent ? ' (' + accent.accent + ')' : ''}.`, '#ffe14d');
      melding(`Bijna: let op ${woord}${accent.accent ? ' ' + accent.accent : ''}. ${doel.it.o} · ${doel.it.w} is ${doel.it.o} ${goed}.`);
    } else {
      toast(`✗ Niet goed. Hint: ${doel.it.o} ${goed}`, '#ff8a8a');
      melding(`Niet goed. ${doel.it.o} · ${doel.it.w} is ${doel.it.o} ${goed}. Het kanon hapert even.`);
    }
  }
  function noteerFout(it, getypt) {
    const k = it.o + '|' + it.w;
    const oud = S.fouten.get(k);
    S.fouten.set(k, { it, getypt: getypt || (oud && oud.getypt) || '' });
  }
  const midden = v => v.ufo ? { x: v.x, y: v.y } : { x: v.x + lay.bw / 2, y: v.y + lay.bh / 2 };

  function treffer(doel) {
    const m = midden(doel), mult = 1 + Math.min(4, Math.floor(S.combo / 3));
    if (doel.ufo) {
      const p = 500 * mult; S.score += p; S.ufo = null; S.ufoKlok = 20 + Math.random() * 8;
      deel.knal(m.x, m.y, '#ff4fd8', 50, 300, 1.1, 4); deel.knal(m.x, m.y, '#ffe14d', 30, 200, 0.9, 3);
      zweef(`UFO! +${p}`, m.x, m.y + 30, '#ff4fd8', 22); schud.start(5, 0.25);
      return;
    }
    doel.dood = true;
    const hoogte = Math.max(0, Math.round((lay.grond - doel.y - lay.bh) / 4));
    const p = (100 + hoogte) * mult; S.score += p;
    const kl = RIJKLEUR[doel.r % 4];
    deel.knal(m.x, m.y, kl, 28, 240, 0.8, 3.2); deel.knal(m.x, m.y, '#ffffff', 10, 140, 0.5, 2);
    zweef(`+${p}${mult > 1 ? ' ×' + mult : ''}`, m.x, m.y, kl, 18);
    beschrijf();
    if (!levend().length) golfKlaar();
  }
  function golfKlaar() {
    S.score += 200 * (S.golf + 1);
    S.bommen = []; S.ufo = null;
    if (S.golf + 1 >= GOLVEN.length) { S.golfPauze = 1.2; S.einde = true; return; }
    if (vg.rustig) {
      S.wacht = true;
      S.banner = { tekst: 'GOLF GEHAALD!', sub: 'Druk op Enter voor de volgende golf.', t: Infinity };
      melding('Golf gehaald. Druk op Enter voor de volgende golf.');
    } else {
      S.golfPauze = 2.4;
      S.banner = { tekst: 'GOLF GEHAALD!', sub: `+${200 * (S.golf + 1)}`, t: 1.4 };
    }
  }
  function grondGeraakt(v) {
    v.dood = true;
    S.levens--; S.levensKwijt++; S.combo = 0;
    noteerFout(v.it, '');
    const m = midden(v);
    deel.knal(m.x, lay.grond, '#ff4a4a', 40, 260, 0.9, 3.5);
    schud.start(10, 0.45); S.flits = 0.35;
    toast(`Te laat! ${v.it.o} ${v.it.a[0]}`, '#ff8a8a');
    melding(`Een invaller haalde de grond. ${v.it.o} · ${v.it.w} is ${v.it.o} ${v.it.a[0]}. Nog ${Math.max(0, S.levens)} levens.`);
    beschrijf();
    if (S.levens <= 0) return gameOver();
    if (!levend().length) golfKlaar();
  }

  /* ---------- kiezen ---------- */
  function kies(k) {
    if (fase !== 'spel' || !S || S.klaar || S.wijze !== 'kiezen') return;
    if (S.wacht) return volgendeGolf();
    if (S.golfPauze > 0 || S.einde) return;
    const o = S.opties[k];
    if (!o || o.uit) return;
    if (S.kanon.hapert > 0) { toast('Het kanon hapert nog even…', '#ffb35a'); return; }
    const kand = levend().filter(v => !v.doel).sort((a, b) => b.y - a.y);
    for (const v of kand) if (VI.vergelijk(o.v, v.it, S.taal).ok) { raak(v, { ok: true }, o.v); return verversKeuzes(); }
    if (S.ufo && !S.ufo.doel && VI.vergelijk(o.v, S.ufo.it, S.taal).ok) { raak(S.ufo, { ok: true }, o.v); return verversKeuzes(); }
    o.uit = true; tekenKeuzes();
    mis(o.v, kand, S.keuzeDoel);
  }
  /* Knoppen: de goede vorm van de laagste invaller + 2 of 3 geloofwaardige foute vormen (en bij een UFO zijn vorm). */
  function verversKeuzes() {
    if (!S || S.wijze !== 'kiezen') return;
    if (S.wacht) {
      if (S.keuzeSleutel !== 'wacht') { S.keuzeSleutel = 'wacht'; S.opties = [{ v: 'Volgende golf ▶', golf: true }]; tekenKeuzes(); }
      return;
    }
    const doel = levend().filter(v => !v.doel).sort((a, b) => b.y - a.y)[0];
    const ufoNu = S.ufo && !S.ufo.doel ? S.ufo : null;
    const sleutel = doel ? S.golf + '|' + S.inv.indexOf(doel) + (ufoNu ? '|u' : '') : 'leeg';
    if (sleutel === S.keuzeSleutel) return;
    S.keuzeSleutel = sleutel; S.keuzeDoel = doel || null;
    if (!doel) { S.opties = []; tekenKeuzes(); return; }
    const goed = doel.it.a[(Math.random() * doel.it.a.length) | 0];
    const anderGoed = f => levend().some(v => v !== doel && VI.vergelijk(f.v, v.it, S.taal).ok) ? 1 : 0;
    const fout = schud_(VI.foutVormen(S.taal, S.i, doel.it)).sort((a, b) => anderGoed(a) - anderGoed(b));
    const gekozen = [], soorten = new Set();
    for (const f of fout) if (gekozen.length < 3 && !soorten.has(f.soort)) { gekozen.push(f); soorten.add(f.soort); }
    for (const f of fout) if (gekozen.length < 3 && !gekozen.includes(f)) gekozen.push(f);
    if (ufoNu && !gekozen.some(f => VI.vergelijk(f.v, ufoNu.it, S.taal).ok)) { if (gekozen.length >= 3) gekozen.pop(); gekozen.push({ v: ufoNu.it.a[0] }); }
    S.opties = schud_([{ v: goed }].concat(gekozen)).map(o => ({ v: o.v }));
    tekenKeuzes();
  }
  function tekenKeuzes() {
    const knoppen = $('keuzes').querySelectorAll('button');
    knoppen.forEach((b, k) => {
      const o = S && S.opties[k];
      b.hidden = !o;
      if (!o) return;
      b.querySelector('.nr').textContent = o.golf ? '⏎' : String(k + 1);
      const v = b.querySelector('.vorm'); v.textContent = o.v; v.lang = o.golf ? 'nl' : S.T.lang;
      b.setAttribute('aria-disabled', String(!!o.uit));
      b.setAttribute('aria-label', o.golf ? 'Volgende golf' : `${k + 1}: ${o.v}${o.uit ? ' (fout)' : ''}`);
    });
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    deel.update(dt);
    S.flits = Math.max(0, S.flits - dt);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 18 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    if (S.toast) { S.toast.t -= dt; if (S.toast.t <= 0) S.toast = null; }
    if (S.banner && S.banner.t !== Infinity) { S.banner.t -= dt; if (S.banner.t <= 0) S.banner = null; }
    const K = S.kanon;
    K.hapert = Math.max(0, K.hapert - dt);
    K.x += (K.doel - K.x) * Math.min(1, dt * 14);
    // schoten
    for (const s of S.schoten) {
      const d = s.doel, m = midden(d), dx = m.x - s.x, dy = m.y - s.y, l = Math.hypot(dx, dy) || 1, stap = 1500 * dt;
      if (zacht()) { s.x = m.x; s.y = m.y; } else if (l <= stap) { s.x = m.x; s.y = m.y; } else { s.x += dx / l * stap; s.y += dy / l * stap; deel.spoor(s.x, s.y, '#bff6ff', 2.5); }
      if (Math.abs(s.x - m.x) < 2 && Math.abs(s.y - m.y) < 2) { s.weg = true; if (!d.dood && (d.ufo ? S.ufo === d : true)) treffer(d); }
    }
    S.schoten = S.schoten.filter(s => !s.weg);
    verversKeuzes();
    if (S.einde) { S.golfPauze -= dt; if (S.golfPauze <= 0) levelKlaar(); return; }
    if (S.wacht) return;
    if (S.golfPauze > 0) { S.golfPauze -= dt; if (S.golfPauze <= 0) volgendeGolf(); return; }
    // formatie
    const lev = levend();
    const sneller = 1 + 0.5 * (1 - lev.length / S.golfTot);
    S.fy += S.v * sneller * dt;
    S.fx = lay.amp * Math.sin(S.t * 0.5);
    plaats();
    for (const v of lev) {
      if (v.hint !== Infinity) v.hint = Math.max(0, v.hint - dt);
      if (v.y + lay.bh > lay.schildY) vreetSchild(v.x, v.y + lay.bh - 6, lay.bw, 8);
      if (v.y + lay.bh >= lay.grond) { grondGeraakt(v); if (S.klaar || fase !== 'spel') return; }
    }
    // UFO
    if (S.ufo) {
      const u = S.ufo; u.x += u.v * dt;
      if (u.x < -120 || u.x > W + 120) { S.ufo = null; S.ufoKlok = 18 + Math.random() * 8; }
    } else if (S.ufoPool.length) {
      S.ufoKlok -= dt;
      if (S.ufoKlok <= 0) {
        const it = S.ufoPool.shift(); S.ufoPool.push(it);
        const links = Math.random() < 0.5;
        S.ufo = { ufo: true, it, x: links ? -100 : W + 100, y: 64, v: (links ? 1 : -1) * W / (vg.rustig ? 22 : 15), doel: false };
        melding(`Een UFO! ${it.o} · ${it.w}${it.t ? ' (' + it.t + ')' : ''}. Raak hem voor extra punten.`);
      }
    }
    // bommen (niet in de rustige stand)
    if (!vg.rustig) {
      S.bomKlok -= dt;
      if (S.bomKlok <= 0 && lev.length) {
        S.bomKlok = Math.max(2.2, 5.2 - S.i * 0.6 - S.golf * 0.4) * (0.8 + Math.random() * 0.4);
        const onder = {}; lev.forEach(v => { if (!onder[v.cx] || onder[v.cx].y < v.y) onder[v.cx] = v; });
        const kies = Object.values(onder), v = kies[(Math.random() * kies.length) | 0];
        S.bommen.push({ x: v.x + lay.bw / 2, y: v.y + lay.bh, v: 110 + 18 * S.i });
      }
    }
    for (const b of S.bommen) {
      b.y += b.v * dt;
      if (vreetSchild(b.x - 3, b.y - 6, 6, 8, true)) { b.weg = true; deel.knal(b.x, b.y, '#5dff8f', 8, 90, 0.4, 2); continue; }
      if (b.y >= lay.kanonY - 30 && b.y < lay.kanonY && Math.abs(b.x - K.x) < 30) {
        b.weg = true; K.hapert = Math.max(K.hapert, 1.0); schud.start(6, 0.3);
        deel.knal(b.x, b.y, '#ffb35a', 18, 160, 0.6, 3);
        toast('Geraakt! Het kanon hapert even.', '#ffb35a');
      }
      if (b.y > H) b.weg = true;
    }
    S.bommen = S.bommen.filter(b => !b.weg);
  }
  /* Haal schildcellen weg in een rechthoek. 'een' = stop na de eerste geraakte cel (bom) en brokkel eromheen af. */
  function vreetSchild(x, y, w, h, een) {
    for (const s of S.schilden) {
      if (x + w < s.x || x > s.x + s.kol * s.cel || y + h < s.y || y > s.y + s.rijen * s.cel) continue;
      for (let r = 0; r < s.rijen; r++) for (let k = 0; k < s.kol; k++) {
        const i = r * s.kol + k; if (!s.cellen[i]) continue;
        const cx = s.x + k * s.cel, cy = s.y + r * s.cel;
        if (cx + s.cel > x && cx < x + w && cy + s.cel > y && cy < y + h) {
          s.cellen[i] = 0;
          if (een) {
            for (let dr = -1; dr <= 1; dr++) for (let dk = -1; dk <= 1; dk++) {
              const rr = r + dr, kk = k + dk;
              if (rr >= 0 && rr < s.rijen && kk >= 0 && kk < s.kol && Math.random() < 0.45) s.cellen[rr * s.kol + kk] = 0;
            }
            return true;
          }
        }
      }
    }
    return false;
  }

  /* ---------- tekenen ---------- */
  function pasTekst(t, max, px, gewicht) {
    let p = px; g.font = `${gewicht} ${p}px ${FONT}`;
    while (p > 10 && g.measureText(t).width > max) { p--; g.font = `${gewicht} ${p}px ${FONT}`; }
    return p;
  }
  // De Modern-tekenlaag gebruikt de bestaande spelcoördinaten.
  function modernInvaller(v, kleur) {
    const { x, y } = v, { bw, bh } = lay;
    g.save();
    g.translate(x, y);
    const romp = new Path2D();
    romp.moveTo(6, 1); romp.lineTo(bw - 6, 1); romp.lineTo(bw - 1, 7);
    romp.lineTo(bw - 1, bh - 8); romp.lineTo(bw - 8, bh - 1);
    romp.lineTo(8, bh - 1); romp.lineTo(1, bh - 8); romp.lineTo(1, 7); romp.closePath();
    g.fillStyle = '#090f22'; g.fill(romp);
    g.strokeStyle = v.doel ? '#fff' : kleur; g.lineWidth = v.doel ? 2.5 : 1.6; g.stroke(romp);
    g.fillStyle = '#1c2844'; g.fillRect(4, 5, bw - 8, 18);
    g.fillStyle = '#0c162b'; g.fillRect(4, 24, bw - 8, bh - 29);
    g.strokeStyle = '#fff2'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(8, 23.5); g.lineTo(bw - 8, 23.5); g.stroke();
    // Twee diagonaal geplaatste lichten om het geselecteerde schip zonder kleur te herkennen.
    g.fillStyle = v.doel ? '#fff' : kleur;
    for (const z of [8, bw - 15]) {
      g.fillRect(z, 8, 7, v.doel ? 4 : 2);
      g.fillRect(z + 2, bh - 6, 3, 2);
    }
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    pasTekst(v.it.o, bw - 36, 16, 700); g.fillStyle = '#d9e7ff'; g.fillText(v.it.o, bw / 2, 19);
    pasTekst(v.it.w, bw - 16, 22, 700); g.fillStyle = '#fff'; g.fillText(v.it.w, bw / 2, 42);
    g.restore();
  }

  function modernSector() {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#111834'); bg.addColorStop(.56, '#080d1e'); bg.addColorStop(1, '#101e32');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = '#c9e6ff55';
    for (let i = 0; i < (lay.smal ? 22 : 43); i++) {
      const px = (271 + i * 143) % W, py = 60 + (i * 43 + i * i * 9) % (H - 136);
      g.fillRect(px, py, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
    }
    g.strokeStyle = '#b2bdff35'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(8, 60.5); g.lineTo(W - 8, 60.5); g.stroke();
    // De bestaande grens ligt nog steeds op lay.grond, niet op het dek.
    g.fillStyle = '#1b2941'; g.fillRect(0, lay.grond + 13, W, H - lay.grond - 13);
    g.fillStyle = '#0d162a'; g.fillRect(0, lay.grond + 18, W, H - lay.grond - 18);
    g.fillStyle = '#ced9fc29';
    for (let x = 10; x < W; x += 34) g.fillRect(x, H - 11, 19, 3);
  }

  function invaller(v) {
    const kl = RIJKLEUR[v.r % 4], x = v.x, y = v.y, bw = lay.bw, bh = lay.bh, retro = M.isRetro();
    if (!retro) return modernInvaller(v, kl);
    M.gloed(g, x + bw / 2, y + bh / 2, bw * 0.62, kl, v.doel ? 0.35 : 0.16);
    // pootjes en voelsprieten (wisselen 2× per seconde, niet bij minder beweging)
    const stand = zacht() ? 0 : Math.floor(S.t * 2) % 2;
    g.strokeStyle = kl; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x + 24, y); g.lineTo(x + 16, y - 9); g.moveTo(x + bw - 24, y); g.lineTo(x + bw - 16, y - 9);
    const pk = stand ? 6 : -6;
    g.moveTo(x + 18, y + bh); g.lineTo(x + 18 + pk, y + bh + 7); g.moveTo(x + bw - 18, y + bh); g.lineTo(x + bw - 18 - pk, y + bh + 7);
    g.stroke();
    if (retro) { g.fillStyle = kl; g.fillRect(x + 13, y - 12, 6, 6); g.fillRect(x + bw - 19, y - 12, 6, 6); }
    else { M.bol(g, x + 16, y - 9, 4, kl); M.bol(g, x + bw - 16, y - 9, 4, kl); }
    const pad = new Path2D(); pad.roundRect(x + 1, y + 1, bw - 2, bh - 2, 10);
    g.fillStyle = retro ? '#1d2b53' : 'rgba(18,14,48,.94)'; g.fill(pad);
    M.neon(g, pad, v.doel ? '#ffffff' : kl, 2);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    pasTekst(v.it.o, bw - 12, 15, 700); g.fillStyle = kl; g.fillText(v.it.o, x + bw / 2, y + 19);
    pasTekst(v.it.w, bw - 12, 19, 700); g.fillStyle = '#ffffff'; g.fillText(v.it.w, x + bw / 2, y + 41);
  }
  function hint(v) {
    const t = '= ' + v.it.a[0];
    const px = pasTekst(t, W - 20, 17, 700), tw = g.measureText(t).width + 16;
    let hx = v.x + lay.bw / 2; hx = Math.max(tw / 2 + 4, Math.min(W - tw / 2 - 4, hx));
    const hy = v.y + lay.bh + 12;
    g.globalAlpha = v.hint === Infinity ? 1 : Math.min(1, v.hint * 2);
    g.fillStyle = M.isRetro() ? '#000000' : 'rgba(5,4,15,.92)'; g.beginPath(); g.roundRect(hx - tw / 2, hy, tw, px + 12, 6); g.fill();
    g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.stroke();
    g.fillStyle = '#ffe14d'; g.textAlign = 'center'; g.fillText(t, hx, hy + px + 4);
    g.globalAlpha = 1;
  }
  function ufo(u) {
    const x = u.x, y = u.y;
    M.gloed(g, x, y, 70, '#ff4fd8', 0.3);
    if (!M.isRetro()) M.bol(g, x, y - 8, 14, '#9ff3ff'); else { g.fillStyle = '#29adff'; g.beginPath(); g.arc(x, y - 8, 14, Math.PI, 0); g.fill(); }
    g.fillStyle = M.isRetro() ? '#ff004d' : '#c2187f';
    g.beginPath(); g.ellipse(x, y, 46, 12, 0, 0, Math.PI * 2); g.fill();
    const rand = new Path2D(); rand.ellipse(x, y, 46, 12, 0, 0, Math.PI * 2); M.neon(g, rand, '#ff4fd8', 2);
    for (let k = -2; k <= 2; k++) { g.fillStyle = (Math.floor(S.t * 2) + k) % 2 && !zacht() ? '#ffe14d' : '#fff1e8'; g.fillRect(x + k * 16 - 2, y - 2, 4, 4); }
    const t = `★ ${u.it.o} · ${u.it.w}`;
    const px = pasTekst(t, 260, 16, 700);
    g.textAlign = 'center';
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y + 30); g.fillStyle = '#ffd0f4'; g.fillText(t, x, y + 30);
    if (u.it.t) { g.font = `700 13px ${FONT}`; g.strokeText(u.it.t, x, y + 30 + px); g.fillStyle = '#ffe14d'; g.fillText(u.it.t, x, y + 30 + px); }
  }
  function kanon() {
    const K = S.kanon, haper = K.hapert > 0, x = K.x + (haper && !zacht() ? (Math.random() - 0.5) * 6 : 0), y = lay.kanonY;
    const kl = haper ? '#ff6b6b' : '#3ee8ff';
    M.gloed(g, x, y - 14, 70, kl, haper ? 0.45 : 0.35);
    const p = new Path2D();
    p.moveTo(x - 30, y); p.lineTo(x - 30, y - 12); p.lineTo(x - 10, y - 18); p.lineTo(x - 5, y - 34); p.lineTo(x + 5, y - 34); p.lineTo(x + 10, y - 18); p.lineTo(x + 30, y - 12); p.lineTo(x + 30, y); p.closePath();
    g.fillStyle = M.isRetro() ? '#1d2b53' : 'rgba(62,232,255,.18)'; g.fill(p);
    M.neon(g, p, haper ? '#ffb3b3' : '#bff6ff', 2.5);
  }
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    const modern = !M.isRetro();
    if (modern) modernSector();
    else M.achtergrond(g, W, H, S.t, '#0b0820', '#04030c', '#3ee8ff');
    // grond
    const grond = new Path2D(); grond.moveTo(8, H - 6); grond.lineTo(W - 8, H - 6);
    M.neon(g, grond, '#5dff8f', 2);
    const gl = new Path2D(); gl.moveTo(8, lay.grond); gl.lineTo(W - 8, lay.grond);
    g.save(); g.setLineDash([6, 10]); g.strokeStyle = modern ? '#ff8b89' : 'rgba(255,90,90,.45)'; g.lineWidth = modern ? 1.5 : 1; g.stroke(gl); g.restore();
    // schilden
    for (const s of S.schilden) for (let r = 0; r < s.rijen; r++) for (let k = 0; k < s.kol; k++) {
      if (!s.cellen[r * s.kol + k]) continue;
      const x = s.x + k * s.cel, y = s.y + r * s.cel, d = s.cel - 1;
      g.fillStyle = modern ? '#247b64' : '#00e436'; g.fillRect(x, y, d, d);
      if (modern) {
        g.fillStyle = '#83e7b5'; g.fillRect(x, y, d, 1);
        g.fillStyle = '#144437'; g.fillRect(x + d - 1, y + 1, 1, d - 1);
      }
    }
    for (const s of S.schilden) M.gloed(g, s.x + s.kol * s.cel / 2, s.y + 16, s.kol * s.cel * 0.6, '#5dff8f', modern ? 0.06 : 0.12);
    // invallers
    const lev = levend();
    lev.forEach(invaller);
    if (S.ufo) ufo(S.ufo);
    // bommen
    for (const b of S.bommen) { M.gloed(g, b.x, b.y, 14, '#ff6b6b', 0.5); g.fillStyle = '#ff9a9a'; g.fillRect(b.x - 2, b.y - 8, 4, 10); }
    // schoten
    for (const s of S.schoten) { M.gloed(g, s.x, s.y, 18, '#bff6ff', 0.7); g.fillStyle = '#ffffff'; g.fillRect(s.x - 2, s.y - 8, 4, 14); }
    kanon();
    deel.teken(g);
    lev.filter(v => v.hint > 0).forEach(hint);
    for (const tx of S.tekst) { g.globalAlpha = Math.min(1, tx.t * 1.5); tekst(tx.tekst, Math.max(80, Math.min(W - 80, tx.x)), tx.y, tx.kleur, tx.px); }
    g.globalAlpha = 1;
    if (S.toast) {
      const px = pasTekst(S.toast.tekst, W - 40, 18, 700), tw = g.measureText(S.toast.tekst).width + 24, ty = lay.schildY - 22;
      g.globalAlpha = Math.min(1, S.toast.t * 2);
      g.fillStyle = M.isRetro() ? '#000000' : 'rgba(5,4,15,.9)'; g.beginPath(); g.roundRect(W / 2 - tw / 2, ty - px - 6, tw, px + 16, 8); g.fill();
      g.strokeStyle = S.toast.kleur; g.lineWidth = 2; g.stroke();
      g.fillStyle = S.toast.kleur; g.textAlign = 'center'; g.fillText(S.toast.tekst, W / 2, ty + 2);
      g.globalAlpha = 1;
    }
    if (S.banner) {
      g.textAlign = 'center';
      g.font = `${lay.smal ? 16 : 22}px "Press Start 2P", monospace`;
      const by = H * 0.42;
      g.lineWidth = 5; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(S.banner.tekst, W / 2, by);
      g.fillStyle = '#ffe14d'; g.fillText(S.banner.tekst, W / 2, by);
      M.gloed(g, W / 2, by - 8, 160, '#ffe14d', 0.18);
      if (S.banner.sub) { const px = pasTekst(S.banner.sub, W - 30, 18, 700); g.strokeText(S.banner.sub, W / 2, by + px + 14); g.fillStyle = '#ecf3ff'; g.fillText(S.banner.sub, W / 2, by + px + 14); }
    }
    M.vignet(g, W, H, modern ? 0.23 : 0.45);
    g.restore();
    if (S.flits > 0) { g.fillStyle = `rgba(255,60,60,${S.flits * 0.5})`; g.fillRect(0, 0, W, H); }
    // balk
    g.fillStyle = 'rgba(7,6,15,.92)'; g.fillRect(0, 0, W, 36);
    const f = lay.smal ? 10 : 12;
    g.font = `${f}px "Press Start 2P", monospace`; g.textBaseline = 'alphabetic';
    g.textAlign = 'left'; g.fillStyle = '#ffe14d';
    g.fillText(`${S.T.naam.toUpperCase()} ${S.i + 1} · ${Math.min(S.golf + 1, GOLVEN.length)}/${GOLVEN.length}`, 10, 24);
    g.textAlign = 'center'; g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), W * (lay.smal ? 0.6 : 0.5), 24);
    g.textAlign = 'right'; g.fillStyle = '#ff6b9a'; g.fillText('♥' + Math.max(0, S.levens), W - 10, 24);
    // tijd en combo onder de balk
    g.font = `700 14px ${FONT}`; g.textAlign = 'left'; g.fillStyle = '#9fe9ff';
    g.fillText(S.L.tijd + (vg.rustig ? ' · rustig' : ''), 10, 54);
    if (S.combo >= 2) {
      const mult = 1 + Math.min(4, Math.floor(S.combo / 3));
      g.textAlign = 'right'; g.fillStyle = '#5dff8f'; g.fillText(`COMBO ${S.combo}${mult > 1 ? ' · ×' + mult : ''}`, W - 10, 54);
    }
    M.naTeken(c);
  }
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = `700 ${px}px ${FONT}`;
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }
  const zweef = (t, x, y, kl, px) => S.tekst.push({ tekst: t, x, y, kleur: kl, px: px || 16, t: 1.4 });
  const toast = (t, kl) => { if (S) S.toast = { tekst: t, kleur: kl, t: 2.4 }; };

  /* ---------- einde ---------- */
  function levelKlaar() {
    S.klaar = true;
    const pct = S.totaal ? S.eersteGoed / S.totaal : 0;
    const sterren = vg.rustig ? 1 : 1 + (S.levensKwijt === 0 ? 1 : 0) + (pct >= 0.9 ? 1 : 0);
    const t = S.taal;
    const st = sterrenVan(S.wijze, t); st[S.i] = Math.max(st[S.i] || 0, sterren);
    vg.open[t] = Math.max(vg.open[t], Math.min(S.T.levels.length, S.i + 2)); bewaarVg();
    eind('LEVEL GEHAALD!', `Alle golven verslagen. Score: ${S.score}. Langste combo: ${S.maxCombo}.`, sterren, true);
  }
  function gameOver() {
    const lijst = VRAGEN.filter(v => v.b === S.taal);
    if (!S.herkansing && (lijst.length || VRAGEN.length)) return stelVraag(lijst.length ? lijst : VRAGEN);
    S.klaar = true; eind('DE INVALLERS WONNEN', `Je kwam tot golf ${S.golf + 1}. Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekstE, sterren, gehaald) {
    const pct = S.totaal ? Math.round(100 * S.eersteGoed / S.totaal) : 0;
    $('eindTitel').textContent = titel;
    $('eindTekst').textContent = `${tekstE} In één keer goed: ${S.eersteGoed} van ${S.totaal} (${pct} %).`;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = (S.wijze === 'kiezen' ? 'Invoer: Kiezen. ' : 'Invoer: Typen. ') + (vg.rustig ? 'Rustige instap: maximaal 1 ster.' : 'Sterren: level gehaald · geen leven kwijt · minstens 90 % in één keer goed.');
    $('volgende').hidden = !(gehaald && S.i + 1 < S.T.levels.length);
    S.eindScore = S.score; $('eindRecord').hidden = !(S.score > 0 && SH.isRecord(spelId(S.wijze), S.score));
    $('bewaar').disabled = false; $('letters').value = '';
    const lijst = [...S.fouten.values()];
    $('eindFoutBlok').hidden = !lijst.length;
    const ul = $('eindFouten'); ul.innerHTML = '';
    lijst.slice(0, 16).forEach(({ it, getypt }) => {
      const li = document.createElement('li');
      const wie = document.createElement('span'); wie.lang = S.T.lang; wie.textContent = `${it.o} · ${it.w}${it.t ? ' (' + it.t + ')' : ''} → `;
      const b = document.createElement('b'); b.lang = S.T.lang; b.textContent = `${it.o} ${it.a.join(' / ')}`;
      li.append(wie, b);
      if (getypt) { const s = document.createElement('span'); s.className = 'klein'; s.append(' (jij typte: '); const x = document.createElement('s'); x.lang = S.T.lang; x.textContent = getypt; s.append(x, ')'); li.append(s); }
      ul.append(li);
    });
    if (lijst.length > 16) { const li = document.createElement('li'); li.className = 'klein'; li.textContent = `… en nog ${lijst.length - 16}.`; ul.append(li); }
    $('labLevel').href = S.L.labPad; $('labLevel').textContent = `Oefen ${S.L.naam} in het lab`;
    $('labTaal').href = S.T.lab; $('labTaal').textContent = S.T.labNaam;
    toon('eind'); melding(titel + '. ' + $('eindTekst').textContent + (lijst.length ? ` ${lijst.length} vormen gingen fout; ze staan in de lijst.` : ''));
  }
  function stelVraag(lijst) {
    S.herkansing = true;
    const v = lijst[(Math.random() * lijst.length) | 0], volgorde = v.o.map((_, i) => i).sort(() => Math.random() - 0.5);
    $('vraagTekst').textContent = v.q; $('vraagUitleg').textContent = '';
    const box = $('antwoorden'); box.innerHTML = '';
    volgorde.forEach(i => {
      const b = document.createElement('button'); b.textContent = v.o[i];
      b.onclick = () => {
        box.querySelectorAll('button').forEach(x => x.disabled = true);
        if (i === v.a) {
          $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ';
          $('vraagUitleg').append(v.u || '');
          setTimeout(() => { S.levens = 3; S.fy = Math.max(-lay.rowH * 2, S.fy - lay.rowH * 1.5); S.bommen = []; toon('spel'); }, 1600);
        } else {
          $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: ';
          const b2 = document.createElement('b'); b2.textContent = v.o[v.a]; $('vraagUitleg').append(b2, '. ' + (v.u || ''));
          $('vraagSla').textContent = 'Verder'; $('vraagSla').focus();
        }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('DE INVALLERS WONNEN', `Je kwam tot golf ${S.golf + 1}. Score: ${S.score}.`, 0, false); };
    toon('vraag');
  }

  /* ---------- schermen en invoer ---------- */
  const schermen = ['menu', 'pauze', 'vraag', 'eind'];
  function toon(naam) {
    fase = naam;
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    const speelt = naam === 'spel';
    inp.disabled = !speelt; $('vuur').disabled = !speelt;
    $('keuzes').querySelectorAll('button').forEach(b => { b.disabled = !speelt; });
    document.querySelectorAll('#tekens button').forEach(b => { b.disabled = !speelt; });
    if (speelt) { setTimeout(() => { if (S && S.wijze === 'kiezen') { const b = $('keuzes').querySelector('button:not([hidden])'); if (b) b.focus(); } else inp.focus(); pas(); }, 30); }
    else { const f = $(naam).querySelector('.groot:not([hidden]), button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
    pas();
  }
  function info(kop, tekstI, tip) {
    const el = $('info'); el.textContent = '';
    const b = document.createElement('b'); b.textContent = kop.toUpperCase(); el.append(b, tekstI);
    if (tip) { const s = document.createElement('span'); s.className = 'tip'; s.textContent = '▶ ' + tip; el.append(s); }
    melding(kop + '. ' + tekstI);
  }
  function melding(t) { $('melding').textContent = t; }
  /* Voor schermlezers: de laagste invallers staan in de beschrijving van het invoerveld. */
  function beschrijf() {
    if (!S) return;
    const lev = levend().sort((a, b) => b.y - a.y).slice(0, 4);
    $('doelen').textContent = lev.length ? 'Laagste invallers: ' + lev.map(v => `${v.it.o} · ${v.it.w}`).join('; ') + '.' : '';
  }
  function zetTekens() {
    const box = $('tekens'), lijst = VI.TALEN[vg.taal].tekens;
    box.innerHTML = '';
    box.hidden = !lijst.length || vg.wijze === 'kiezen';
    lijst.forEach(ch => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = ch; b.setAttribute('aria-label', 'Voeg ' + ch + ' in');
      b.addEventListener('pointerdown', e => e.preventDefault());   // focus blijft in het invoerveld (telefoontoetsenbord blijft open)
      b.addEventListener('click', () => {
        const s = inp.selectionStart != null ? inp.selectionStart : inp.value.length, e = inp.selectionEnd != null ? inp.selectionEnd : s;
        inp.setRangeText(ch, s, e, 'end'); inp.focus();
      });
      box.append(b);
    });
  }
  function zetWijze() {
    const kiezen = S && S.wijze === 'kiezen';
    inp.hidden = kiezen; $('vuur').hidden = kiezen; $('keuzes').hidden = !kiezen;
    if (kiezen) $('tekens').hidden = true;
    if (kiezen) { S.keuzeSleutel = null; } else { S && (S.opties = []); }
    if (S) tekenKeuzes();
    pas();
  }
  function vulMenu() {
    $('rustig').setAttribute('aria-pressed', String(vg.rustig));
    const tb = $('talen');
    tb.innerHTML = TALEN.map(t => `<button class="keuze" data-taal="${t}" aria-pressed="${t === vg.taal}">${VI.TALEN[t].naam}</button>`).join('');
    tb.querySelectorAll('[data-taal]').forEach(b => b.onclick = () => { vg.taal = b.dataset.taal; bewaarVg(); vulMenu(); b2focus('[data-taal="' + vg.taal + '"]'); });
    const wb = $('wijzen');
    wb.innerHTML = [['typen', 'Typen'], ['kiezen', 'Kiezen (makkelijker)']].map(([w, n]) => `<button class="keuze" data-wijze="${w}" aria-pressed="${w === vg.wijze}">${n}</button>`).join('');
    wb.querySelectorAll('[data-wijze]').forEach(b => b.onclick = () => { vg.wijze = b.dataset.wijze; bewaarVg(); vulMenu(); b2focus('[data-wijze="' + vg.wijze + '"]'); });
    $('wijzeUitleg').textContent = vg.wijze === 'kiezen' ? 'Kiezen: klik op de goede vorm of druk op 1, 2, 3 of 4. Geen toetsenbord nodig.' : 'Typen: typ de vorm en druk op Enter.';
    const T = VI.TALEN[vg.taal], box = $('levelknoppen'), open = vg.open[vg.taal], st = sterrenVan(vg.wijze, vg.taal);
    box.innerHTML = T.levels.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level[vg.taal]}" ${i >= open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(st[i] || 0)}${i >= open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level[vg.taal] = +b.dataset.level; bewaarVg(); vulMenu(); b2focus('[data-level="' + b.dataset.level + '"]'); });
    const r = SH.ranglijst(spelId(vg.wijze));
    $('records').innerHTML = r.length ? `<caption class="klein">Records op dit apparaat (${vg.wijze === 'kiezen' ? 'Kiezen' : 'Typen'})</caption>` +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  const b2focus = sel => { const b = document.querySelector(sel); if (b) b.focus(); };
  function start(i) {
    vg.level[vg.taal] = Math.max(0, Math.min(i, VI.TALEN[vg.taal].levels.length - 1)); bewaarVg();
    S = null; toon('spel'); nieuwLevel(vg.level[vg.taal]); pas();
  }
  function pauze() {
    if (fase === 'spel') { $('pauzeTip').textContent = S ? S.L.uitleg : ''; toon('pauze'); }
    else if (fase === 'pauze') toon('spel');
  }
  $('invoerRij').addEventListener('submit', e => { e.preventDefault(); vuur(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && (fase === 'spel' || fase === 'pauze')) { e.preventDefault(); pauze(); }
    if (fase === 'spel' && S && S.wijze === 'kiezen' && !e.ctrlKey && !e.altKey && !e.metaKey) {
      if (/^[1-4]$/.test(e.key)) { e.preventDefault(); kies(+e.key - 1); }
      else if (e.key === 'Enter' && S.wacht) { e.preventDefault(); kies(0); }
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  c.addEventListener('pointerdown', e => { if (fase === 'spel') { e.preventDefault(); if (S && S.wacht) { if (S.wijze === 'kiezen') kies(0); else vuur(); } if (S && S.wijze === 'typen') inp.focus(); } });
  $('keuzes').querySelectorAll('button').forEach((b, k) => b.addEventListener('click', () => kies(k)));
  $('knopPauze').addEventListener('pointerdown', e => e.preventDefault());
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('vuur').addEventListener('pointerdown', e => e.preventDefault());
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('start').onclick = () => start(vg.level[vg.taal]);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe(spelId(S.wijze), $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !S.klaar) update(dt);
    if (S && lay) teken(dt); else { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#05030f'; g.fillRect(0, 0, c.width, c.height); }
    requestAnimationFrame(lus);
  }
  /* Grootte: speelveld + invoerveld (+ tekenknoppen) passen samen boven het schermtoetsenbord. */
  function pas() {
    const vv = window.visualViewport, vw = (vv && vv.width) || document.documentElement.clientWidth, vh = (vv && vv.height) || innerHeight;
    const rij = $('invoerRij').offsetHeight || 60, tek = $('tekens').hidden ? 0 : ($('tekens').offsetHeight || 50);
    const breed = vw >= 700 && vh >= 640, inf = breed ? ($('info').offsetHeight || 60) : 0;
    $('info').style.display = breed ? '' : 'none';
    const s = Math.max(0.3, Math.min((vw - 8) / c.width, (vh - rij - tek - inf - 12) / c.height));
    const cw = Math.floor(c.width * s);
    c.style.width = cw + 'px'; c.style.height = Math.floor(c.height * s) + 'px';
    const rw = Math.max(cw, Math.min(vw - 8, 480)) + 'px';
    $('invoerRij').style.maxWidth = rw; $('tekens').style.maxWidth = rw; $('info').style.maxWidth = rw;
  }
  addEventListener('resize', pas); addEventListener('load', pas);
  if (window.visualViewport) visualViewport.addEventListener('resize', () => { pas(); if (fase === 'spel') window.scrollTo(0, 0); });
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
  if (location.hash === '#test') window.__VI = { S: () => S, fase: () => fase };
})();
