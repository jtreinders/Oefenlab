/* De Grote Race — verborgen arcadespel in de Speelhal van Oefenlab.
   Jij bent een zaadcel en racet tegen zeven andere zaadcellen van de bijbal naar de eicel.
   De route volgt de echte doorsnede (zie data.js). Alleen localStorage (prefix degroterace_ en via speelhal.js). */
(function () {
  'use strict';
  const D = window.GR, SH = window.Speelhal, M = window.Mooi, VRAGEN = window.GR_VRAGEN || [];
  const deel = new M.Deeltjes(), schud = new M.Schud();
  const W = 960, H = 540, ZOOM = 0.8;
  let zoom = ZOOM;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pak = a => a[(Math.random() * a.length) | 0];
  const RUSTIG_BEELD = SH.minderBeweging();

  const OPSLAG = 'degroterace_instellingen';
  const aanraakscherm = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  const inst = Object.assign({ stand: 'normaal', autoZwem: aanraakscherm, autoStuur: aanraakscherm }, SH.lees(OPSLAG, {}));

  /* ---------- parcours ---------- */
  const K = D.SCHAAL, DX = D.VROUW_DX;
  const omzet = (pt, dx) => pt.map(p => [(p[0] + dx) * K, p[1] * K, p[2], p[3]]);
  const spiegel = pt => pt.map(p => [1110 - p[0], p[1], p[2], p[3]]);
  function bouwPad(pt) {
    const uit = [];
    for (let i = 0; i < pt.length - 1; i++) {
      const p0 = pt[Math.max(0, i - 1)], p1 = pt[i], p2 = pt[i + 1], p3 = pt[Math.min(pt.length - 1, i + 2)];
      const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 18));
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        const f = (a, b, cc, d) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t2 + (-a + 3 * b - 3 * cc + d) * t3);
        uit.push({ x: f(p0[0], p1[0], p2[0], p3[0]), y: f(p0[1], p1[1], p2[1], p3[1]), w: p1[2] + (p2[2] - p1[2]) * t, zone: t < 0.5 ? p1[3] : p2[3] });
      }
    }
    const l = pt[pt.length - 1]; uit.push({ x: l[0], y: l[1], w: l[2], zone: l[3] });
    let s = 0; uit.forEach((p, i) => { if (i) s += Math.hypot(p.x - uit[i - 1].x, p.y - uit[i - 1].y); p.s = s; });
    return uit;
  }
  const deel2 = omzet(D.deel2, DX), e2 = deel2[deel2.length - 1], eind2 = [e2[0], e2[1], 70, 'eileider'];
  const PAD = {
    P1: bouwPad(omzet(D.deel1, 0)), P2: bouwPad(deel2),
    PL: bouwPad([eind2].concat(omzet(D.links, DX))), PR: bouwPad([eind2].concat(omzet(spiegel(D.links), DX)))
  };
  const PENIS = bouwPad(D.penis.map(p => [p[0] * K, p[1] * K, 40, 'urinebuis']));
  const L1 = PAD.P1[PAD.P1.length - 1].s, L2 = PAD.P2[PAD.P2.length - 1].s;
  const laatste = pad => PAD[pad][PAD[pad].length - 1];
  const ampullaIdx = k => Math.round((PAD[k].length - 1) * D.ampulla);
  const voortgang = r => r.pad === 'P1' ? PAD.P1[r.idx].s : r.pad === 'P2' ? L1 + PAD.P2[r.idx].s : L1 + L2 + PAD[r.pad][r.idx].s;
  const MOND = PAD.P2.findIndex(p => p.zone === 'baarmoedermond');
  /* Overzichtsbeelden voor de openingsshot: de hele man en de hele vrouw. */
  const OVERZICHT = {
    man: { x: 600 * K, y: 1180 * K, z: Math.min(W / (1250 * K), H / (1350 * K)) },
    vrouw: { x: (555 + DX) * K, y: 1320 * K, z: Math.min(W / (1200 * K), H / (1000 * K)) }
  };

  /* ---------- staat ---------- */
  let S = null, fase = 'menu';
  const toetsen = {};
  let aanraak = null, knopStuur = 0;

  function nieuweRace() {
    const st = D.standen[inst.stand];
    const eicel = Math.random() < 0.75 ? (Math.random() < 0.5 ? 'PL' : 'PR') : null;   // 1 op de 4: nog geen eisprong
    S = {
      st, t: 0, eicel, eicelPos: eicel ? PAD[eicel][ampullaIdx(eicel)] : null, eicelReis: null,
      eisprongOp: null, wachtStart: null, geenEisprong: !eicel && Math.random() < 0.15,
      racers: [], dingen: [], kistjes: [], fructose: [], wbc: [], menigte: [], tekst: [],
      zone: null, splash: null, herkansing: false, gezien: {}, kantKeuze: null, condoom: null, pech: [], pechKlok: 0,
      lozing: null, eersteAankomst: null, slijmAf: 0, intro: { t: 0, duur: 4.5, deel: 'man' },
      sterren: { nooitWbc: true, goedeKant: null }, cam: { x: 0, y: 0 }
    };
    for (let i = 0; i < 8; i++) {
      const b = PAD.P1[2 + (i % 4) * 2];
      S.racers.push({ id: i, naam: D.namen[i], kleur: D.kleuren[i], mens: i === 0, pad: 'P1', idx: 2 + (i % 4) * 2,
        x: b.x + (i < 4 ? -18 : 18), y: b.y, hoek: 1.0, v: 0,
        energie: 100, kramp: 0, sprint: 0, laatsteSlag: -9, item: null, af: false,
        skill: i === 0 ? 1 : st.ai * rnd(0.9, 1.08), kant: null, terug: false, itemKlok: rnd(2, 6), onkw: 0, wacht: false });
    }
    S.ik = S.racers[0];
    ['P1', 'P2'].forEach(p => { for (let i = 30; i < PAD[p].length - 10; i += 34) S.kistjes.push({ x: PAD[p][i].x + rnd(-15, 15), y: PAD[p][i].y + rnd(-15, 15), weg: 0 }); });
    PAD.P1.forEach((p, i) => { if ((p.zone === 'zaadblaasje' || p.zone === 'prostaat') && i % 4 === 0) S.fructose.push({ x: p.x + rnd(-p.w * 0.5, p.w * 0.5), y: p.y + rnd(-p.w * 0.5, p.w * 0.5), weg: 0 }); });
    $('info').innerHTML = ''; toonItem();
  }

  /* ---------- hulp ---------- */
  function zweef(tekst, x, y, kleur) { S.tekst.push({ tekst, x, y, kleur: kleur || '#fff', t: 1.8 }); }
  function meld(t) { $('melding').textContent = t; }
  function info(kop, tekst, tip) {
    $('info').innerHTML = '<b>' + kop.toUpperCase() + '</b>' + tekst + (tip ? '<span class="tip">▶ ' + tip + '</span>' : '');
    meld(kop + '. ' + tekst + (tip ? ' ' + tip : '')); pas();
  }
  const ITEMNAAM = { slijm: 'slijmbom', fructose: 'fructose', sprint: 'sprint' };
  function toonItem() { $('knopItem').textContent = 'Voorwerp: ' + (S && S.ik.item ? ITEMNAAM[S.ik.item] : '–'); }
  const hoekNaar = (r, x, y) => { let dh = Math.atan2(y - r.y, x - r.x) - r.hoek; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI; return dh; };

  /* Zoek het dichtstbijzijnde punt op het pad, wissel van pad bij de splitsing en blijf binnen de wand. */
  function volg(r) {
    let pad = PAD[r.pad], best = r.idx, bd = 1e9;
    for (let i = Math.max(0, r.idx - 8); i < Math.min(pad.length, r.idx + 12); i++) {
      const d = (pad[i].x - r.x) ** 2 + (pad[i].y - r.y) ** 2; if (d < bd) { bd = d; best = i; }
    }
    r.idx = best;
    if (r.pad === 'P1' && r.idx >= pad.length - 2) aanBasis(r);
    if (r.pad === 'P2' && r.idx >= pad.length - 3) {
      // in de bovenhoek van de baarmoeder: zit je in het begin van een eileider?
      let keus = null, ki = 0, kd = 1e9;
      for (const k of ['PL', 'PR']) for (let i = 8; i < Math.min(45, PAD[k].length); i++) {
        const q = PAD[k][i], d = Math.hypot(q.x - r.x, q.y - r.y); if (d < q.w && d < kd) { kd = d; keus = k; ki = i; }
      }
      if (keus) {
        r.pad = keus; r.idx = ki;
        if (r.mens && S.sterren.goedeKant === null && S.eicel) S.sterren.goedeKant = r.pad === S.eicel;
        if (!S.wachtStart && !S.eicel) { S.wachtStart = S.t; if (r.mens) info('Geen eicel', D.weetjes.wachten, 'Ontwijk de witte bloedcellen en houd energie over.'); }
      }
    } else if ((r.pad === 'PL' || r.pad === 'PR') && r.idx <= 1) {
      const e = laatste('P2');
      if (Math.hypot(e.x - r.x, e.y - r.y) < 60) { r.pad = 'P2'; r.idx = PAD.P2.length - 4; }
    }
    pad = PAD[r.pad];
    const p = pad[r.idx], d = Math.hypot(p.x - r.x, p.y - r.y), max = p.w - 9;
    if (d > max) { const f = (d - max) / d; r.x += (p.x - r.x) * f; r.y += (p.y - r.y) * f; r.v *= 0.9; }
  }

  /* ---------- zaadlozing: alle zaadcellen tegelijk door de penis ---------- */
  function aanBasis(r) {
    if (S.lozing) return;
    if (S.eersteAankomst === null) S.eersteAankomst = S.t;
    if (r.mens) return startLozing();
    r.wacht = true; r.v = 0;
  }
  /* Vlak voor de zaadlozing: met of zonder condoom? */
  function startLozing() {
    if (S.lozing) return;
    if (S.condoom === null) { toon('keuze'); return; }
    const rij = S.racers.filter(r => !r.af).sort((a, b) => voortgang(b) - voortgang(a));
    rij.forEach((r, i) => { r.rang = i; r.wacht = false; });
    S.lozing = { t: 0, duur: 2.4 };
    S.splash = { tekst: 'ZAADLOZING!', t: 2.4 };
    schud.start(6, 0.5);
    if (S.condoom) info('Zaadlozing', D.weetjes.condoomLozing, 'Kijk waar de zaadcellen blijven.');
    else info('Zaadlozing', D.weetjes.zaadlozing, 'Even niets doen: je schiet vanzelf de vagina in.');
  }
  function kiesCondoom(met) {
    if (!S || S.lozing) return;
    S.condoom = met; toon('spel'); startLozing();
  }
  /* Het topje van het condoom, vlak voor de eikel (plaatcoördinaten → wereld). */
  const TOPJE = { x: -28 * K, y: 1050 * K, rx: 34 * K, ry: 28 * K };
  function updateLozing(dt) {
    const L = S.lozing; L.t += dt;
    const lengte = PENIS[PENIS.length - 1].s, f = Math.min(1, L.t / L.duur);
    for (const r of S.racers) {
      if (r.af) continue;
      const s = Math.max(0, Math.min(lengte, (f * 1.25 - r.rang * 0.03) * lengte));
      const i = Math.max(0, PENIS.findIndex(p => p.s >= s)), p = PENIS[i], q = PENIS[Math.min(PENIS.length - 1, i + 1)];
      r.x = p.x + Math.sin(S.t * 9 + r.id) * 10; r.y = p.y + Math.cos(S.t * 7 + r.id) * 8; r.hoek = Math.atan2(q.y - p.y, q.x - p.x);
    }
    if (S.condoom) {
      // alle zaadcellen blijven in het topje van het condoom
      if (f >= 0.8) {
        const k = Math.min(1, (f - 0.8) / 0.2 + (L.t - L.duur) / 0.6);
        for (const r of S.racers) {
          if (r.af) continue;
          const a = r.id * 0.8 + S.t * 0.6, dx = Math.cos(a) * TOPJE.rx * 0.5, dy = Math.sin(a * 1.3) * TOPJE.ry * 0.5;
          r.x += (TOPJE.x + dx - r.x) * Math.min(1, k); r.y += (TOPJE.y + dy - r.y) * Math.min(1, k); r.hoek = a + Math.PI / 2;
        }
        if (!L.vol) {
          L.vol = true; deel.knal(TOPJE.x, TOPJE.y, '#ffffff', 30, 160, 0.9, 3);
          for (let i = 0; i < 60; i++) S.menigte.push({ x: TOPJE.x + rnd(-1, 1) * TOPJE.rx * 0.7, y: TOPJE.y + rnd(-1, 1) * TOPJE.ry * 0.7, hoek: rnd(0, 7), v: 0, leef: 99, dood: false, vast: true, door: false, idx: 0, condoom: true });
        }
      }
      for (const m of S.menigte) if (m.condoom) m.hoek += dt * 0.8;
      if (L.t >= L.duur + 2.6) return einde('condoom');
      return;
    }
    if (L.t >= L.duur) aankomstVagina();
  }
  function aankomstVagina() {
    S.lozing = null;
    for (const r of S.racers) {
      if (r.af) continue;
      const i = Math.max(0, MOND - 8 - Math.floor(r.rang / 2) * 3), b = PAD.P2[i];
      r.pad = 'P2'; r.idx = i; r.x = b.x + rnd(-b.w * 0.6, b.w * 0.6); r.y = b.y + rnd(-10, 25); r.hoek = -Math.PI / 2; r.v = 60; r.wacht = false;
    }
    const s = PAD.P2[Math.max(0, MOND - 14)];
    for (let i = 0; i < 90; i++) S.menigte.push({ x: s.x + rnd(-110, 110), y: s.y + rnd(-50, 90), hoek: -Math.PI / 2 + rnd(-1.2, 1.2), v: rnd(30, 70), leef: rnd(5, 18), dood: false, vast: false, door: false, idx: 0 });
    S.intro = { t: 0, duur: 3.2, deel: 'vrouw' };
  }

  /* ---------- zweepslag en voorwerpen ---------- */
  function slag(r) {
    if (r.af || S.lozing || S.intro || r.wacht) return;
    const dt = S.t - r.laatsteSlag; r.laatsteSlag = S.t;
    if (r.kramp > 0) return;
    let q;
    if (dt < 0.18) { q = 0; r.kramp = 0.6; if (r.mens) zweef('Kramp! Rustiger tikken', r.x, r.y - 34, '#ff8a8a'); }
    else if (dt < 0.3) q = 0.55; else if (dt <= 0.62) q = 1; else if (dt <= 1.0) q = 0.7; else q = 0.5;
    if (r.energie <= 0) q *= 0.3;
    r.v = Math.min(r.sprint > 0 ? 460 : 300, r.v + 95 * q * (r.mens ? 1 : r.skill));
    if (r.mens) r.energie = Math.max(0, r.energie - 0.35);
  }
  function gebruik(r) {
    if (!r.item || r.af || S.lozing) return;
    const it = r.item; r.item = null; if (r.mens) toonItem();
    const achter = { x: r.x - Math.cos(r.hoek) * 34, y: r.y - Math.sin(r.hoek) * 34 };
    if (it === 'slijm') S.dingen.push({ soort: 'slijm', x: achter.x, y: achter.y, eigen: r.id, t: 0, leef: 5 });
    else if (it === 'fructose') { r.energie = Math.min(100, r.energie + 50); if (r.mens) zweef('+50 energie', r.x, r.y - 34, '#ffd23f'); }
    else if (it === 'sprint') { r.sprint = 1.6; r.v = 440; if (r.mens) zweef('Sprint!', r.x, r.y - 34, '#3ee8ff'); }
  }
  function geefItem(r) {
    const it = pak(['slijm', 'fructose', 'sprint']);
    r.item = it;
    if (r.mens) { toonItem(); zweef('Je hebt: ' + ITEMNAAM[it] + ' (X)', r.x, r.y - 40, '#ffe14d'); deel.knal(r.x, r.y, '#ffe14d', 14, 120, 0.5, 2.5); }
  }
  function af(r, reden) {
    if (r.af) return;
    if (r.mens) {
      if (!S.herkansing && VRAGEN.length) return stelVraag(reden);
      r.af = true; return einde('af', reden);
    }
    r.af = true; r.v = 0;
    deel.knal(r.x, r.y, r.kleur, 18, 140, 0.7, 2.5);
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt; deel.update(dt);
    if (S.splash) { S.splash.t -= dt; if (S.splash.t <= 0) S.splash = null; }
    S.tekst.forEach(t => { t.t -= dt; t.y -= 22 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    if (S.intro) { S.intro.t += dt; if (S.intro.t >= S.intro.duur) S.intro = null; return; }
    if (S.lozing) { updateLozing(dt); return; }
    const ik = S.ik;
    let stuur = 0;
    if (toetsen.ArrowLeft || toetsen.a || knopStuur === -1) stuur -= 1;
    if (toetsen.ArrowRight || toetsen.d || knopStuur === 1) stuur += 1;
    if (aanraak) stuur = Math.max(-1, Math.min(1, hoekNaar(ik, aanraak.x, aanraak.y) * 3));
    ik.hoek += stuur * 3.3 * dt;
    if (!ik.af) {
      if (inst.autoStuur && !stuur) autoStuur(ik, dt);
      if (inst.autoStuur && stuur && ik.pad === 'P2' && ik.idx > PAD.P2.length - 30) S.kantKeuze = (aanraak ? aanraak.x < ik.x : stuur < 0) ? 'PL' : 'PR';
      if (inst.autoZwem && S.t - ik.laatsteSlag >= 0.46 && ik.kramp <= 0) slag(ik);
    }
    for (const r of S.racers) beweeg(r, dt);
    if (S.lozing) return;
    // wachten de anderen al te lang bij de penis? Dan komt de zaadlozing toch.
    if (S.eersteAankomst !== null && S.ik.pad === 'P1' && S.t - S.eersteAankomst > 6) return startLozing();
    for (const r of S.racers) if (!r.mens && !r.af && !r.wacht) denk(r, dt);

    // eisprong later: de eicel schuift vanuit de eierstok de eileider in
    if (S.wachtStart && !S.eicel) {
      const w = S.t - S.wachtStart;
      if (!S.eisprongOp) S.eisprongOp = S.geenEisprong ? 1e9 : rnd(12, 22);
      if (w > S.eisprongOp) {
        S.eicel = Math.random() < 0.5 ? 'PL' : 'PR'; S.eicelReis = { t: 0 };
        info('Eisprong', D.weetjes.eisprong, 'Snel! Welke eileider?'); S.splash = { tekst: 'EISPRONG!', t: 2 };
      } else if (w > 38) return einde('geen', D.weetjes.geenEisprong);
    }
    if (S.eicelReis) {
      S.eicelReis.t += dt;
      const pad = PAD[S.eicel], a = pad.length - 1, b = ampullaIdx(S.eicel), f = Math.min(1, S.eicelReis.t / 6);
      S.eicelPos = pad[Math.round(a + (b - a) * f)];
      if (f >= 1) S.eicelReis = null;
    }

    // slijmbommen op de baan
    for (const d of S.dingen) {
      d.t += dt;
      for (const r of S.racers) {
        if (r.af || (r.id === d.eigen && d.t < 1.2)) continue;
        if (d.soort === 'slijm' && Math.hypot(r.x - d.x, r.y - d.y) < 40) r.v *= Math.pow(0.15, dt);
      }
    }
    S.dingen = S.dingen.filter(d => d.t < d.leef);

    for (const k of S.kistjes) {
      if (k.weg > 0) { k.weg -= dt; continue; }
      for (const r of S.racers) if (!r.af && !r.item && Math.hypot(r.x - k.x, r.y - k.y) < 28) { geefItem(r); k.weg = 4; break; }
    }
    for (const f of S.fructose) {
      if (f.weg > 0) { f.weg -= dt; continue; }
      if (Math.hypot(ik.x - f.x, ik.y - f.y) < 28) { ik.energie = Math.min(100, ik.energie + 30); f.weg = 6; zweef('Fructose +30', ik.x, ik.y - 30, '#ffd23f'); deel.knal(f.x, f.y, '#ffd23f', 12, 110, 0.5, 2.5); }
    }

    // witte bloedcellen in baarmoeder en eileiders
    const nWbc = Math.round(3 * S.st.wbc);
    if (S.wbc.length < nWbc && S.racers.some(r => !r.af && r.pad !== 'P1' && (r.pad !== 'P2' || r.idx > MOND))) {
      const bron = Math.random() < 0.6 ? pak(PAD.P2.filter((p, i) => p.zone === 'baarmoeder' && i > MOND + 12)) : pak(PAD[pak(['PL', 'PR'])].slice(4));
      const nb = { x: bron.x + rnd(-40, 40), y: bron.y + rnd(-30, 30), t: 0 };
      if (Math.hypot(nb.x - ik.x, nb.y - ik.y) > 260) S.wbc.push(nb);
    }
    for (const b of S.wbc) {
      b.t += dt;
      let doel = null, bd = 380;
      for (const r of S.racers) { if (r.af) continue; const d = Math.hypot(r.x - b.x, r.y - b.y); if (d < bd) { bd = d; doel = r; } }
      if (doel) { const a = Math.atan2(doel.y - b.y, doel.x - b.x); b.x += Math.cos(a) * 44 * dt; b.y += Math.sin(a) * 44 * dt; }
      for (const r of S.racers) {
        if (r.af || Math.hypot(r.x - b.x, r.y - b.y) > 30) continue;
        if (r.mens) {
          if (r.onkw > 0) continue;
          S.sterren.nooitWbc = false;
          if (r.energie < 12 && inst.stand !== 'rustig') return af(r, 'Een witte bloedcel heeft je opgeruimd.');
          r.energie = Math.max(0, r.energie - S.st.schade); r.onkw = 1.6; r.v = -170; zweef('Witte bloedcel! −' + S.st.schade + ' energie', r.x, r.y - 34, '#ff8a8a');
          schud.start(5, 0.3); deel.knal(r.x, r.y, '#f5f5ff', 16, 150, 0.6, 3);
        } else if (Math.random() < 0.3) { af(r); zweef(r.naam + ' opgeruimd', r.x, r.y - 30, '#b9c3dd'); } else r.v = -150;
      }
    }

    // de menigte: sterft door het zuur, of blijft steken in het slijm van de baarmoedermond
    const mond = PAD.P2[MOND], kansDoor = S.eicel ? 0.35 : 0.1;
    for (const m of S.menigte) {
      if (m.dood || m.vast) continue;
      if (!m.door) {
        m.leef -= dt; if (m.leef <= 0) { m.dood = true; continue; }
        const a = Math.atan2(mond.y - m.y, mond.x - m.x); m.hoek += (a - m.hoek) * 0.6 * dt + rnd(-1.5, 1.5) * dt;
        if (Math.hypot(mond.x - m.x, mond.y - m.y) < 34) { if (Math.random() < kansDoor) { m.door = true; m.idx = MOND; } else m.vast = true; }
      } else {
        m.idx = Math.min(PAD.P2.length - 1, m.idx + dt * 6); const p = PAD.P2[Math.floor(m.idx)];
        m.hoek = Math.atan2(p.y - m.y, p.x - m.x) + rnd(-0.5, 0.5);
        if (m.idx >= PAD.P2.length - 2) { m.leef -= dt * 0.3; if (m.leef <= 0) m.dood = true; }
      }
      m.x += Math.cos(m.hoek) * m.v * dt; m.y += Math.sin(m.hoek) * m.v * dt;
    }

    // pech: de koploper (als die vóór jou ligt) kan uitvallen door slijm of een witte bloedcel
    S.pechKlok += dt;
    if (S.pechKlok >= 1) {
      S.pechKlok -= 1;
      const ikV = voortgang(ik), kop = S.racers.filter(r => !r.af && !r.mens && r.pad !== 'P1').sort((a, b) => voortgang(b) - voortgang(a))[0];
      if (kop && voortgang(kop) > ikV && S.pech.length < 2 && Math.random() < S.st.pech) {
        const slijmig = PAD[kop.pad][kop.idx].zone === 'baarmoeder' ? Math.random() < 0.5 : Math.random() < 0.3;
        S.pech.push(kop.naam); af(kop);
        zweef(kop.naam + ' ' + (slijmig ? D.weetjes.pechSlijm : D.weetjes.pechWbc), kop.x, kop.y - 30, '#ffe14d');
        meld(kop.naam + ' ' + (slijmig ? D.weetjes.pechSlijm : D.weetjes.pechWbc));
        if (!slijmig) S.dingen.push({ soort: 'wbcFlits', x: kop.x, y: kop.y, eigen: -1, t: 0, leef: 1.2 });
        else S.dingen.push({ soort: 'slijm', x: kop.x, y: kop.y, eigen: -1, t: 0, leef: 2.5 });
      }
    }

    // eicel bereikt?
    if (S.eicel && !S.eicelReis) {
      const e = S.eicelPos;
      for (const r of S.racers) if (!r.af && r.pad === S.eicel && Math.hypot(r.x - e.x, r.y - e.y) < 50) { deel.knal(e.x, e.y, '#fff4d6', 40, 200, 1, 3.5); return einde(r.mens ? 'win' : 'verloren', r); }
    }

    // zone-info
    const z = PAD[ik.pad][ik.idx].zone;
    if (z !== S.zone) {
      S.zone = z; const zz = D.zones[z];
      let tip = zz.tip;
      if (z === 'baarmoedermond') tip = (S.eicel ? 'Het slijm is dun: de eisprong is dichtbij!' : 'Het slijm is taai: er is nu waarschijnlijk geen eisprong.') + ' ' + zz.tip;
      info(zz.naam, zz.weetje, tip);
    }
    if ((ik.pad === 'PL' || ik.pad === 'PR') && ik.pad !== S.eicel && ik.idx > PAD[ik.pad].length - 12 && !S.gezien[ik.pad]) { S.gezien[ik.pad] = 1; zweef(D.weetjes.geenEicel, ik.x, ik.y - 44, '#ffe14d'); }
  }

  function beweeg(r, dt) {
    if (r.af || r.wacht) return;
    r.kramp = Math.max(0, r.kramp - dt); r.sprint = Math.max(0, r.sprint - dt); r.onkw = Math.max(0, r.onkw - dt);
    r.v -= r.v * 1.15 * dt;
    const zone = PAD[r.pad][r.idx].zone;
    if (zone === 'baarmoedermond') {
      if (!S.eicel) r.v = Math.min(r.v, 95);   // taai slijm
      if (!r.mens && !r.mondGezien) {           // een deel komt niet voorbij de baarmoedermond
        r.mondGezien = true;
        if (S.slijmAf < 2 && Math.random() < (S.eicel ? 0.12 : 0.35)) { S.slijmAf++; af(r); zweef(r.naam + ' ' + D.weetjes.slijm, r.x, r.y - 30, '#e9f0c8'); return; }
      }
    }
    if (zone === 'vagina' && r.mens) r.energie = Math.max(0, r.energie - 2.5 * dt);
    if ((r.pad === 'PL' || r.pad === 'PR') && r.mens && !S.eicel) r.energie = Math.max(0, r.energie - 0.8 * dt);
    r.x += Math.cos(r.hoek) * r.v * dt; r.y += Math.sin(r.hoek) * r.v * dt;
    volg(r);
  }

  /* De andere zaadcellen volgen het pad, tikken in een eigen ritme en kiezen bij de splitsing een eileider. */
  function denk(r, dt) {
    const pad = PAD[r.pad];
    let doelIdx = r.terug ? r.idx - 6 : r.idx + 7;
    if (r.pad === 'P2' && r.idx > pad.length - 10) {
      if (!r.kant) r.kant = S.eicel ? (Math.random() < 0.6 ? S.eicel : (S.eicel === 'PL' ? 'PR' : 'PL')) : pak(['PL', 'PR']);
      if (r.terug) { r.terug = false; r.kant = r.kant === 'PL' ? 'PR' : 'PL'; }
      const t = PAD[r.kant][30]; return stuurNaar(r, t.x, t.y, dt);
    }
    if (r.pad === 'PL' || r.pad === 'PR') {
      if (S.eicel && r.pad !== S.eicel && r.idx > pad.length - 6) r.terug = true;
      if (!S.eicel && r.idx > pad.length - 8) doelIdx = r.idx;
      if (r.terug && r.idx <= 3) { const e = laatste('P2'); return stuurNaar(r, e.x, e.y + 40, dt); }
    }
    doelIdx = Math.max(0, Math.min(pad.length - 1, doelIdx));
    stuurNaar(r, pad[doelIdx].x, pad[doelIdx].y, dt);
    r.itemKlok -= dt;
    if (r.item && r.itemKlok <= 0) {
      const achter = S.racers.some(o => o !== r && !o.af && Math.hypot(o.x - r.x, o.y - r.y) < 160 && voortgang(o) < voortgang(r));
      if (r.item !== 'slijm' || achter) { gebruik(r); r.itemKlok = rnd(3, 7); }
    }
  }
  /* Hulp voor de speler: volgt het pad. Bij de splitsing kies jij met ◀ of ▶ (anders kiest het toeval). */
  function autoStuur(r, dt) {
    const pad = PAD[r.pad]; let t;
    if (r.pad === 'P2' && r.idx > PAD.P2.length - 30 && !S.kantKeuze && !S.kantGevraagd) {
      S.kantGevraagd = true; zweef('Kies een eileider: ◀ links of rechts ▶', r.x, r.y - 50, '#ffe14d');
    }
    if (r.pad === 'P2' && r.idx > pad.length - 10) { if (!S.kantKeuze) S.kantKeuze = pak(['PL', 'PR']); t = PAD[S.kantKeuze][30]; }
    else if ((r.pad === 'PL' || r.pad === 'PR') && S.eicel && r.pad !== S.eicel && r.idx > pad.length - 6) { S.autoTerug = true; t = pad[Math.max(0, r.idx - 6)]; }
    else if ((r.pad === 'PL' || r.pad === 'PR') && S.autoTerug) {
      if (r.idx <= 3) { S.autoTerug = false; S.kantKeuze = r.pad === 'PL' ? 'PR' : 'PL'; const e = laatste('P2'); t = { x: e.x, y: e.y + 40 }; }
      else t = pad[Math.max(0, r.idx - 6)];
    } else t = pad[Math.min(pad.length - 1, r.idx + 7)];
    r.hoek += Math.max(-1, Math.min(1, hoekNaar(r, t.x, t.y) * 4)) * 3.4 * dt;
  }
  function stuurNaar(r, x, y, dt) {
    const dh = hoekNaar(r, x, y);
    r.hoek += Math.max(-1, Math.min(1, dh * 4)) * 3.6 * dt;
    if (S.t - r.laatsteSlag > 0.45 / r.skill + rnd(-0.04, 0.04) && Math.abs(dh) < 1.2) { r.laatsteSlag = S.t - 0.45; slag(r); }
  }

  /* ---------- tekenen ---------- */
  const P = (x, y, dx) => [(x + (dx || 0)) * K, y * K];
  function ellips(x, y, rx, ry, rot, vul, rand, dx) {
    const [a, b] = P(x, y, dx); g.beginPath(); g.ellipse(a, b, rx * K, ry * K, rot || 0, 0, 7);
    g.fillStyle = vul; g.fill(); if (rand) { g.strokeStyle = rand; g.lineWidth = 2.5 * K; g.stroke(); }
  }
  function label(tekst, x, y, dx) {
    const [a, b] = P(x, y, dx);
    const px = Math.max(9 * K, 15 / zoom);   // in het overzicht blijven de namen leesbaar
    g.font = '700 ' + Math.round(px) + 'px "Share Tech Mono", monospace'; g.textAlign = 'center';
    g.lineWidth = px / 3.5; g.strokeStyle = 'rgba(255,255,255,.75)'; g.strokeText(tekst, a, b); g.fillStyle = '#3a2418'; g.fillText(tekst, a, b);
  }
  function lijn(punten, breed, kleur, dx) {
    g.beginPath(); punten.forEach((p, i) => { const [a, b] = P(p[0], p[1], dx); i ? g.lineTo(a, b) : g.moveTo(a, b); });
    g.strokeStyle = kleur; g.lineWidth = breed; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
  }
  /* De organen rond het parcours, naar de platen uit Voortplanting. */
  function tekenOrganen() {
    // man (zijaanzicht, penis naar links)
    lijn([[1060, 640], [1085, 820], [1060, 1000], [1010, 1200], [960, 1380]], 55 * K, '#a77f68');
    label('endeldarm', 1150, 1160);
    ellips(450, 1065, 55, 112, -0.45, '#fff1cf', '#c9a66e'); label('schaambeen', 360, 940);
    ellips(765, 840, 185, 160, 0, '#f6d56b', '#c9962e'); label('blaas', 765, 850);
    lijn([[775, 990], [775, 1180]], 16 * K, '#e8cf63');
    ellips(1006, 950, 32, 72, -0.35, '#eaa57c', '#a8653f'); label('zaadblaasje', 1120, 930);
    ellips(780, 1122, 100, 76, 0, '#c79bd3', '#7d4f8c'); label('prostaat', 700, 1060);
    ellips(762, 1625, 175, 180, 0, '#e3ad8a', '#a0603e'); label('balzak', 1000, 1760);
    ellips(745, 1615, 92, 118, 0.15, '#dcd6f2', '#7d72b8'); label('teelbal', 700, 1625);
    lijn(D.penis, 110 * K, '#efc6a4'); lijn(D.penis, 92 * K, '#f3d2b6');
    lijn(D.penis.slice(1, -1).map(p => [p[0] + 10, p[1] - 22]), 40 * K, '#b8304a');
    lijn(D.penis, 22 * K, '#e8cf63');
    ellips(70, 1060, 62, 52, -0.4, '#d98aa0', '#9c4f66'); label('eikel', 70, 975); label('penis', 420, 1300);
    // vrouw (vooraanzicht)
    ellips(555, 1110, 200, 190, 0, '#eaa5b0', '#b04a62', DX);
    g.fillStyle = '#eaa5b0'; { const [a, b] = P(455, 1250, DX); g.fillRect(a, b, 200 * K, 260 * K); }
    { const [a, b] = P(430, 1470, DX); g.fillRect(a, b, 250 * K, 330 * K); }
    label('baarmoeder', 800, 1110, DX); label('baarmoedermond', 800, 1420, DX); label('vagina', 760, 1640, DX);
    ellips(185, 1180, 92, 62, 0.1, '#f1cfac', '#b07a4f', DX); ellips(925, 1180, 92, 62, -0.1, '#f1cfac', '#b07a4f', DX);
    label('eierstok', 185, 1290, DX); label('eierstok', 925, 1290, DX);
    for (const [x, y] of [[76, 1100], [1034, 1100]]) for (let i = -2; i <= 2; i++) lijn([[x, y], [x + i * 14, y + 45]], 7 * K, '#de8fa0', DX);
  }

  function teken(dtTeken) {
    const ik = S.ik;
    let fx = ik.x, fy = ik.y;
    if (S.lozing) { const r = S.racers.filter(q => !q.af).sort((a, b) => a.rang - b.rang)[0] || ik; fx = r.x; fy = r.y; }
    if (S.intro) {
      // openingsshot: eerst het hele lichaam, dan inzoomen op jouw zaadcel
      const o = OVERZICHT[S.intro.deel], f = Math.max(0, Math.min(1, (S.intro.t - 1.4) / (S.intro.duur - 1.6))), e = f * f * (3 - 2 * f);
      zoom = Math.exp(Math.log(o.z) + (Math.log(ZOOM) - Math.log(o.z)) * e);
      S.cam.x = o.x + (fx - o.x) * e; S.cam.y = o.y + (fy - o.y) * e;
    } else {
      zoom += (ZOOM - zoom) * 0.2;
      S.cam.x += (fx - S.cam.x) * (S.lozing ? 0.35 : 0.2); S.cam.y += (fy - S.cam.y) * (S.lozing ? 0.35 : 0.2);
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#f0cfa8'; g.fillRect(0, 0, W, H);
    g.setTransform(zoom, 0, 0, zoom, W / 2 - S.cam.x * zoom, H / 2 + 30 - S.cam.y * zoom);
    schud.toepassen(g, dtTeken);
    const zicht = p => Math.abs(p.x - S.cam.x) < W / zoom / 2 + 300 && Math.abs(p.y - S.cam.y) < H / zoom / 2 + 300;
    tekenOrganen();
    // buizen: gekleurde wand per orgaan, donkere holte en namen langs de wand
    for (const naam of ['P1', 'P2', 'PL', 'PR']) {
      const pad = PAD[naam];
      for (const p of pad) if (zicht(p)) { g.fillStyle = D.zones[p.zone].wand; g.beginPath(); g.arc(p.x, p.y, p.w + 12, 0, 7); g.fill(); }
      for (const p of pad) if (zicht(p)) { g.fillStyle = D.zones[p.zone].holte; g.beginPath(); g.arc(p.x, p.y, p.w, 0, 7); g.fill(); }
      g.font = '700 15px "Share Tech Mono", monospace'; g.textAlign = 'center';
      for (let i = 12; i < pad.length - 2; i += 28) {
        const p = pad[i]; if (!zicht(p)) continue;
        const q = pad[i + 1], a = Math.atan2(q.y - p.y, q.x - p.x), nx = -Math.sin(a), ny = Math.cos(a);
        g.save(); g.translate(p.x + nx * (p.w + 24), p.y + ny * (p.w + 24)); g.rotate(Math.abs(a) > Math.PI / 2 ? a + Math.PI : a);
        g.fillStyle = 'rgba(40,20,20,.75)'; g.fillText(D.zones[p.zone].naam.toLowerCase(), 0, 5); g.restore();
      }
    }
    PAD.P2.forEach((p, i) => {
      if (p.zone !== 'baarmoedermond' || !zicht(p)) return;
      g.strokeStyle = S.eicel ? 'rgba(220,240,255,.3)' : 'rgba(235,245,205,.7)'; g.lineWidth = S.eicel ? 1.5 : 4;
      for (let k = 0; k < (S.eicel ? 2 : 5); k++) { g.beginPath(); g.moveTo(p.x - p.w, p.y + k * 4); g.quadraticCurveTo(p.x, p.y + 8 + k * 3 + Math.sin(S.t + i) * 3, p.x + p.w, p.y + k * 4); g.stroke(); }
    });
    if (S.eicel && S.eicelPos) {
      const e = S.eicelPos, puls = RUSTIG_BEELD ? 0 : Math.sin(S.t * 2) * 2;
      M.gloed(g, e.x, e.y, 110, '#ffe9b0', 0.35);
      g.fillStyle = 'rgba(255,240,200,.4)'; g.beginPath(); g.arc(e.x, e.y, 46 + puls, 0, 7); g.fill();
      g.fillStyle = '#fff4d6'; g.beginPath(); g.arc(e.x, e.y, 36, 0, 7); g.fill();
      g.fillStyle = '#e8b04a'; g.beginPath(); g.arc(e.x + 6, e.y - 4, 11, 0, 7); g.fill();
    }
    g.textAlign = 'center';
    for (const f of S.fructose) if (f.weg <= 0 && zicht(f)) { g.fillStyle = '#ffd23f'; zeshoek(f.x, f.y, 10); g.fillStyle = '#12040a'; g.font = '700 11px "Share Tech Mono", monospace'; g.fillText('F', f.x, f.y + 4); }
    for (const k of S.kistjes) if (k.weg <= 0 && zicht(k)) {
      g.fillStyle = 'rgba(255,225,77,.3)'; g.beginPath(); g.arc(k.x, k.y, 16, 0, 7); g.fill();
      g.strokeStyle = '#ffe14d'; g.lineWidth = 2.5; g.stroke();
      g.fillStyle = '#ffe14d'; g.font = '15px "Press Start 2P", monospace'; g.fillText('?', k.x + 1, k.y + 7);
    }
    for (const d of S.dingen) {
      if (d.soort === 'wbcFlits') {   // witte bloedcel die een koploper opruimt
        const a = Math.max(0, 1 - d.t / d.leef);
        g.globalAlpha = a; g.fillStyle = 'rgba(245,245,255,.95)'; g.beginPath(); g.arc(d.x, d.y, 30, 0, 7); g.fill();
        g.fillStyle = '#9a8fd6'; g.beginPath(); g.arc(d.x - 4, d.y - 2, 10, 0, 7); g.fill(); g.globalAlpha = 1;
      } else { g.fillStyle = 'rgba(200,230,140,.5)'; g.beginPath(); g.ellipse(d.x, d.y, 40, 28, 0, 0, 7); g.fill(); }
    }
    if (S.condoom && S.lozing) tekenCondoom(false);
    for (const m of S.menigte) if (zicht(m)) tekenZaadcel(m.x, m.y, m.hoek, m.dood ? '#7d7690' : m.condoom ? 'rgba(255,255,255,.75)' : m.vast ? 'rgba(235,245,205,.8)' : 'rgba(255,255,255,.6)', 0.55, m.dood || (m.vast && !m.condoom) ? 0 : S.t * 6 + m.x);
    for (const b of S.wbc) if (zicht(b)) {
      g.fillStyle = 'rgba(245,245,255,.95)'; g.beginPath();
      for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2, rr = 26 + Math.sin(a * 3 + b.t * 3) * 4; i ? g.lineTo(b.x + Math.cos(a) * rr, b.y + Math.sin(a) * rr) : g.moveTo(b.x + rr, b.y); }
      g.fill(); g.fillStyle = '#9a8fd6'; g.beginPath(); g.arc(b.x - 4, b.y - 2, 9, 0, 7); g.fill();
    }
    for (const r of S.racers) {
      if (r.af) continue;
      if (r.mens) M.gloed(g, r.x, r.y, 46, '#ffffff', 0.3);
      if (r.mens && r.onkw > 0 && !RUSTIG_BEELD && ((r.onkw * 8) | 0) % 2) g.globalAlpha = 0.5;
      tekenZaadcel(r.x, r.y, r.hoek, r.kleur, 1, S.t * (6 + r.v / 30) + r.id, true);
      g.globalAlpha = 1;
      if (r.mens) {
        g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(r.x, r.y, 26, 0, 7); g.stroke();
        if (!inst.autoZwem && !S.lozing) {
          const dt = S.t - r.laatsteSlag, goed = dt >= 0.3 && dt <= 0.62;
          g.strokeStyle = r.kramp > 0 ? '#ff4a4a' : goed ? '#18c45a' : 'rgba(255,255,255,.4)'; g.lineWidth = 4;
          g.beginPath(); g.arc(r.x, r.y, 32, -Math.PI / 2, -Math.PI / 2 + Math.min(1, dt / 0.62) * Math.PI * 2); g.stroke();
        }
      } else if (!S.lozing) { g.font = '700 13px "Share Tech Mono", monospace'; g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeText(r.naam, r.x, r.y - 20); g.fillStyle = r.kleur; g.fillText(r.naam, r.x, r.y - 20); }
    }
    if (S.condoom && S.lozing) tekenCondoom(true);
    deel.teken(g);
    g.font = '700 17px "Share Tech Mono", monospace';
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); g.lineWidth = 5; g.strokeStyle = 'rgba(7,6,15,.85)'; g.strokeText(t.tekst, t.x, t.y); g.fillStyle = t.kleur; g.fillText(t.tekst, t.x, t.y); }
    g.globalAlpha = 1;
    if (S.intro) {
      const ik2 = S.ik, s2 = 1 / zoom;
      g.strokeStyle = '#ff4fd8'; g.lineWidth = 5 * s2; g.beginPath(); g.arc(ik2.x, ik2.y, 34 * s2, 0, 7); g.stroke();
      g.font = '700 ' + Math.round(22 * s2) + 'px "Share Tech Mono", monospace'; g.textAlign = 'center';
      g.lineWidth = 6 * s2; g.strokeStyle = '#07060f'; g.strokeText('JIJ', ik2.x, ik2.y - 46 * s2); g.fillStyle = '#ff4fd8'; g.fillText('JIJ', ik2.x, ik2.y - 46 * s2);
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    M.vignet(g, W, H, 0.3);
    tekenBalk(); tekenKaart();
    if (S.intro && S.intro.deel === 'man') {
      const rest = Math.ceil(S.intro.duur - S.intro.t);
      g.textAlign = 'center'; g.font = '40px "Press Start 2P", monospace'; g.lineWidth = 8; g.strokeStyle = '#07060f';
      const tk = rest > 3 ? 'KLAAR?' : rest > 0 ? String(rest) : 'START!';
      g.strokeText(tk, W / 2, H - 70); g.fillStyle = '#ffe14d'; g.fillText(tk, W / 2, H - 70);
    }
    if (S.splash) {
      g.globalAlpha = Math.min(1, S.splash.t); g.textAlign = 'center'; g.font = '30px "Press Start 2P", monospace';
      g.lineWidth = 7; g.strokeStyle = '#07060f'; g.strokeText(S.splash.tekst, W / 2, 140); g.fillStyle = '#ff4fd8'; g.fillText(S.splash.tekst, W / 2, 140);
      g.globalAlpha = 1;
    }
    M.naTeken(c);   // pas na het terugzetten van de camera: leest de hele canvas
  }
  /* Condoom over de penis, met het topje (reservoir) vóór de eikel. */
  function tekenCondoom(rand) {
    const pad = new Path2D();
    D.penis.forEach((p, i) => i ? pad.lineTo(p[0] * K, p[1] * K) : pad.moveTo(p[0] * K, p[1] * K));
    pad.lineTo(TOPJE.x, TOPJE.y);
    if (!rand) {
      g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(235,240,255,.28)'; g.lineWidth = 122 * K; g.stroke(pad);
      g.fillStyle = 'rgba(235,240,255,.35)'; g.beginPath(); g.ellipse(TOPJE.x, TOPJE.y, TOPJE.rx, TOPJE.ry, 0, 0, 7); g.fill();
      return;
    }
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3 / zoom;
    g.beginPath(); g.ellipse(TOPJE.x, TOPJE.y, TOPJE.rx, TOPJE.ry, 0, 0, 7); g.stroke();
    if (S.lozing.t > S.lozing.duur) {
      const s2 = 1 / zoom; g.font = '700 ' + Math.round(20 * s2) + 'px "Share Tech Mono", monospace'; g.textAlign = 'center';
      g.lineWidth = 6 * s2; g.strokeStyle = '#07060f'; g.strokeText('condoom', TOPJE.x, TOPJE.y - TOPJE.ry - 14 * s2);
      g.fillStyle = '#ffffff'; g.fillText('condoom', TOPJE.x, TOPJE.y - TOPJE.ry - 14 * s2);
    }
  }
  function zeshoek(x, y, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); g.fill(); }
  function tekenZaadcel(x, y, hoek, kleur, schaal, f, rand) {
    g.save(); g.translate(x, y); g.rotate(hoek); g.scale(schaal, schaal);
    g.strokeStyle = kleur; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-8, 0);
    for (let i = 1; i <= 10; i++) g.lineTo(-8 - i * 4, Math.sin(f - i * 0.8) * (2 + i * 0.6));
    g.stroke();
    g.fillStyle = kleur; g.beginPath(); g.ellipse(0, 0, 10, 7, 0, 0, 7); g.fill();
    if (rand) { g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 1.5; g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(4, 0, 4, 4, 0, 0, 7); g.fill();
    g.restore();
  }
  function plek() {
    const lijst = S.racers.filter(r => !r.af).sort((a, b) => voortgang(b) - voortgang(a));
    return [lijst.indexOf(S.ik) + 1, lijst.length];
  }
  function tekenBalk() {
    const ik = S.ik;
    g.fillStyle = 'rgba(7,6,15,.88)'; g.fillRect(0, 0, W, 46);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(S.lozing ? 'PENIS' : D.zones[PAD[ik.pad][ik.idx].zone].naam.toUpperCase(), 12, 28);
    const [p, n] = plek();
    g.fillStyle = '#fff'; g.fillText('PLEK ' + p + '/' + n, 330, 28);
    g.fillStyle = '#b9c3dd'; g.font = '13px "Share Tech Mono", monospace'; g.fillText('energie', 480, 27);
    g.fillStyle = '#3a3160'; g.fillRect(550, 16, 140, 14);
    g.fillStyle = ik.energie > 30 ? '#ffd23f' : '#ff6b6b'; g.fillRect(550, 16, 140 * ik.energie / 100, 14);
    g.fillStyle = '#ecf3ff'; g.fillText('voorwerp: ' + (ik.item ? ITEMNAAM[ik.item] : '–'), 552, 42);
    if (S.wachtStart && !S.eicel) { g.fillStyle = '#ff9b3d'; g.fillText('wachten op eisprong… ' + Math.round(S.t - S.wachtStart) + ' s', 12, 42); }
  }
  function tekenKaart() {
    const kx = W - 196, ky = 54, kw = 186, kh = 110;
    g.fillStyle = 'rgba(7,6,15,.75)'; g.fillRect(kx, ky, kw, kh);
    const delen = [[['P1', 'PEN'], kx + 2, 92], [['P2', 'PL', 'PR'], kx + 96, 88]];
    const pd = n => n === 'PEN' ? PENIS : PAD[n];
    for (const [paden, x0, bw] of delen) {
      let x1 = 1e9, x2 = -1e9, y1 = 1e9, y2 = -1e9;
      paden.forEach(n => pd(n).forEach(p => { x1 = Math.min(x1, p.x); x2 = Math.max(x2, p.x); y1 = Math.min(y1, p.y); y2 = Math.max(y2, p.y); }));
      const s = Math.min((bw - 8) / (x2 - x1), (kh - 10) / (y2 - y1));
      const tx = x => x0 + 4 + (x - x1) * s, ty = y => ky + 5 + (y - y1) * s;
      g.lineWidth = 3;
      paden.forEach(n => { g.strokeStyle = n === 'PEN' ? 'rgba(232,207,99,.6)' : 'rgba(255,255,255,.45)'; g.beginPath(); pd(n).forEach((p, i) => i ? g.lineTo(tx(p.x), ty(p.y)) : g.moveTo(tx(p.x), ty(p.y))); g.stroke(); });
      for (const r of S.racers) {
        if (r.af) continue;
        if (!(S.lozing ? paden.includes('PEN') : paden.includes(r.pad))) continue;
        g.fillStyle = r.kleur; g.beginPath(); g.arc(tx(r.x), ty(r.y), r.mens ? 4 : 2.5, 0, 7); g.fill();
      }
    }
  }

  /* ---------- lus en schermen ---------- */
  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && !SH.draaiActief()) update(dt);
    if (S) teken(fase === 'spel' ? dt : 0); else { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2a0f22'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  const schermen = ['menu', 'pauze', 'keuze', 'vraag', 'eind'];
  function toon(naam) {
    fase = naam;
    document.body.classList.toggle('speelt', naam === 'spel' || naam === 'pauze');
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    $('bediening').style.visibility = naam === 'spel' || naam === 'pauze' ? 'visible' : 'hidden';
    if (naam === 'spel') c.focus();
    else { const f = $(naam).querySelector('.groot:not([hidden]), button:not([disabled]):not([hidden]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }
  function vulMenu() {
    document.querySelectorAll('[data-stand]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stand === inst.stand)));
    $('autoZwem').checked = !!inst.autoZwem; $('autoStuur').checked = !!inst.autoStuur;
    const r = SH.ranglijst('de-grote-race');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start() { SH.groot(); nieuweRace(); S.cam = { x: OVERZICHT.man.x, y: OVERZICHT.man.y }; zoom = OVERZICHT.man.z; info('Start', 'Hier begin je: in de bijbal, naast de teelbal. Volg de route langs de zaadleider, over de blaas, naar de prostaat.', 'Kijk goed waar je bent!'); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }

  function stelVraag(reden) {
    S.herkansing = true;
    const v = pak(VRAGEN), volgorde = v.o.map((_, i) => i).sort(() => Math.random() - 0.5);
    $('vraagTekst').textContent = reden + ' ' + v.q; $('vraagUitleg').textContent = '';
    const box = $('antwoorden'); box.innerHTML = '';
    volgorde.forEach(i => {
      const b = document.createElement('button'); b.textContent = v.o[i];
      b.onclick = () => {
        box.querySelectorAll('button').forEach(x => x.disabled = true);
        if (i === v.a) {
          $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || '');
          setTimeout(() => { const ik = S.ik; ik.energie = 100; ik.onkw = 2.5; S.wbc = S.wbc.filter(b => Math.hypot(b.x - ik.x, b.y - ik.y) > 200); toon('spel'); }, 1600);
        } else {
          $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || '');
          $('vraagSla').textContent = 'Verder';
        }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.ik.af = true; einde('af', reden); };
    toon('vraag');
  }

  function einde(soort, info2) {
    if (fase === 'eind') return;
    const ik = S.ik, tijd = S.t, rustig = inst.stand === 'rustig';
    let titel, tekst, sterren = 0, score = 0, geluk = D.weetjes.geluk;
    const pech = S.pech.length ? ' Onderweg vielen ' + S.pech.join(' en ') + ' vooraan uit door pech.' : '';
    const kant = S.sterren.goedeKant === false ? ' Jij koos eerst de verkeerde eileider.' : '';
    if (soort === 'condoom') {
      titel = 'GEEN BEVRUCHTING';
      tekst = D.weetjes.condoom;
      geluk = 'Wil je de race naar de eicel zien? Speel zonder condoom.';
    } else if (soort === 'win') {
      titel = 'BEVRUCHTING!';
      score = Math.max(500, Math.round(12000 - tijd * 60 + ik.energie * 20));
      sterren = 1 + (S.sterren.nooitWbc ? 1 : 0) + (S.sterren.goedeKant !== false ? 1 : 0);
      if (rustig) sterren = Math.min(1, sterren);
      tekst = `Jij was als eerste bij de eicel, na ${Math.round(tijd)} seconden. ${D.weetjes.bevruchting} Score: ${score}.`;
      geluk = 'Goed gezwommen, maar je had ook geluk.' + pech + ' ' + D.weetjes.geluk;
    } else if (soort === 'verloren') {
      titel = 'NET NIET…';
      tekst = `${info2.naam} was eerder bij de eicel. ${D.weetjes.bevruchting} Jij werd ${plek()[0]}e.`;
      geluk = 'Pech hoort erbij.' + kant + pech + ' ' + D.weetjes.geluk;
    } else if (soort === 'geen') {
      titel = 'GEEN EISPRONG'; tekst = info2 + ' Grap van de natuur: deze keer wint niemand.';
      geluk = 'Hoe snel je ook zwemt: zonder eisprong op het goede moment is er geen bevruchting. ' + D.weetjes.geluk;
    } else { titel = 'AF!'; tekst = info2 + ' De meeste zaadcellen halen de eicel nooit.'; geluk = D.weetjes.geluk; }
    $('eindTitel').textContent = titel;
    $('eindSterren').textContent = soort === 'condoom' ? '' : '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindTekst').textContent = tekst;
    $('eindGeluk').textContent = geluk;
    $('eindOpname').textContent = soort === 'condoom' ? ''
      : soort === 'win'
      ? 'Sterren: eicel als eerste bereikt' + (S.sterren.nooitWbc ? ' · nooit geraakt door een witte bloedcel' : '') + (S.sterren.goedeKant !== false ? ' · meteen de goede eileider' : '') + '.' + (rustig ? ' In de rustige stand haal je hoogstens 1 ster.' : '')
      : 'Tip: kijk bij de baarmoedermond naar het slijm, en ontwijk de witte bloedcellen.';
    $('nuZonder').hidden = soort !== 'condoom';
    S.eindScore = score;
    if (soort === 'win' && sterren > SH.lees('degroterace_sterren', 0)) SH.bewaar('degroterace_sterren', sterren);
    $('eindRecord').hidden = !(soort === 'win' && SH.isRecord('de-grote-race', score));
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); meld(titel + '. ' + tekst + ' ' + geluk);
  }
  /* Na het condoom: dezelfde race, nu zonder condoom vanaf de zaadlozing. */
  function nuZonder() {
    if (!S) return start();
    S.condoom = false; S.lozing = null; S.menigte = []; S.splash = null;
    for (const r of S.racers) { r.af = false; r.v = 0; }
    toon('spel'); startLozing();
  }

  /* ---------- invoer ---------- */
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (fase === 'spel') {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(k)) e.preventDefault();
      if ((k === ' ' || k === 'ArrowUp' || k === 'w') && !e.repeat) slag(S.ik);
      if (k === 'x' || k === 'Shift') gebruik(S.ik);
    }
    if (k === 'p' || (k === 'Escape' && (fase === 'spel' || fase === 'pauze'))) pauze();
    toetsen[k] = true;
  });
  addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; toetsen[k] = false; });
  addEventListener('blur', () => { Object.keys(toetsen).forEach(k => toetsen[k] = false); if (fase === 'spel') pauze(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });

  function naarWereld(e) {
    const r = c.getBoundingClientRect(), sx = (e.clientX - r.left) * W / r.width, sy = (e.clientY - r.top) * H / r.height;
    return { x: (sx - W / 2) / zoom + S.cam.x, y: (sy - (H / 2 + 30)) / zoom + S.cam.y };
  }
  c.addEventListener('pointerdown', e => { if (fase !== 'spel') return; c.setPointerCapture(e.pointerId); aanraak = naarWereld(e); if (!inst.autoZwem) slag(S.ik); });
  c.addEventListener('pointermove', e => { if (aanraak) aanraak = naarWereld(e); });
  ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { aanraak = null; }));
  document.querySelectorAll('[data-stuur]').forEach(b => {
    b.addEventListener('pointerdown', () => { knopStuur = +b.dataset.stuur; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, () => { knopStuur = 0; }));
  });
  $('knopSlag').addEventListener('pointerdown', e => { e.preventDefault(); if (fase === 'spel') slag(S.ik); });
  $('knopSlag').addEventListener('keydown', e => { if (e.key === 'Enter' && fase === 'spel') slag(S.ik); });
  $('knopItem').onclick = () => { if (fase === 'spel') gebruik(S.ik); };
  $('knopPauze').onclick = pauze;
  $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('start').onclick = start;
  $('metCondoom').onclick = () => kiesCondoom(true);
  $('zonderCondoom').onclick = () => kiesCondoom(false);
  $('nuZonder').onclick = nuZonder;
  $('opnieuw').onclick = start;
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('de-grote-race', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; meld('Record bewaard.'); };
  $('autoZwem').onchange = e => { inst.autoZwem = e.target.checked; SH.bewaar(OPSLAG, inst); };
  $('autoStuur').onchange = e => { inst.autoStuur = e.target.checked; SH.bewaar(OPSLAG, inst); };
  document.querySelectorAll('[data-stand]').forEach(b => b.onclick = () => { inst.stand = b.dataset.stand; SH.bewaar(OPSLAG, inst); vulMenu(); });

  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
