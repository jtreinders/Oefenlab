/* De Grote Race — verborgen arcadespel in de Speelhal van Oefenlab.
   Jij bent een zaadcel en racet tegen zeven andere zaadcellen van de bijbal naar de eicel.
   Alleen localStorage (prefix degroterace_ en via speelhal.js). Niets naar een server. */
(function () {
  'use strict';
  const D = window.GR, SH = window.Speelhal, VRAGEN = window.GR_VRAGEN || [];
  const W = 960, H = 540;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pak = a => a[(Math.random() * a.length) | 0];
  const RUSTIG_BEELD = SH.minderBeweging();

  const OPSLAG = 'degroterace_instellingen';
  const aanraakscherm = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  const inst = Object.assign({ stand: 'normaal', autoZwem: aanraakscherm, autoStuur: aanraakscherm }, SH.lees(OPSLAG, {}));

  /* ---------- parcours: vloeiende paden uit de steunpunten ---------- */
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
  const eind2 = D.deel2[D.deel2.length - 1];
  const PAD = { P1: bouwPad(D.deel1), P2: bouwPad(D.deel2), PL: bouwPad([eind2].concat(D.links)), PR: bouwPad([eind2].concat(D.rechts)) };
  const L1 = PAD.P1[PAD.P1.length - 1].s, L2 = PAD.P2[PAD.P2.length - 1].s;
  const laatste = pad => PAD[pad][PAD[pad].length - 1];
  const voortgang = r => r.pad === 'P1' ? PAD.P1[r.idx].s : r.pad === 'P2' ? L1 + PAD.P2[r.idx].s : L1 + L2 + PAD[r.pad][r.idx].s;

  /* ---------- staat ---------- */
  let S = null, fase = 'menu';
  const toetsen = {};
  let aanraak = null;

  function nieuweRace() {
    const st = D.standen[inst.stand];
    const kans = Math.random();
    const eicel = kans < 0.75 ? (Math.random() < 0.5 ? 'PL' : 'PR') : null;   // 1 op de 4: nog geen eisprong
    S = {
      st, t: 0, eicel, eisprongOp: null, wachtStart: null, geenEisprong: !eicel && Math.random() < 0.15,
      racers: [], dingen: [], kistjes: [], fructose: [], wbc: [], menigte: [], tekst: [],
      zone: null, splash: null, uitslag: null, herkansing: false, gezien: {}, kantGekozen: null,
      sterren: { nooitWbc: true, goedeKant: null }, cam: { x: 0, y: 0 }
    };
    for (let i = 0; i < 8; i++) {
      const r = { id: i, naam: D.namen[i], kleur: D.kleuren[i], mens: i === 0, pad: 'P1', idx: 2,
        x: PAD.P1[2].x - 40 - (i % 4) * 26, y: PAD.P1[2].y + ((i / 4) | 0 ? 24 : -24) + (i % 2) * 10, hoek: 0.6, v: 0,
        energie: 100, vast: 0, kramp: 0, sprint: 0, slagT: 0, laatsteSlag: -9, item: null, af: false, staart: 0,
        skill: i === 0 ? 1 : S.st.ai * rnd(0.9, 1.08), kant: null, terug: false, itemKlok: rnd(2, 6), onkw: 0 };
      S.racers.push(r);
    }
    S.ik = S.racers[0];
    // ?-kistjes en fructose langs het parcours
    ['P1', 'P2'].forEach(p => { for (let i = 40; i < PAD[p].length - 20; i += 34) S.kistjes.push({ pad: p, idx: i, x: PAD[p][i].x, y: PAD[p][i].y + rnd(-20, 20), weg: 0 }); });
    PAD.P1.forEach((p, i) => { if (p.zone === 'zaadblaasje' && i % 6 === 0) S.fructose.push({ x: p.x + rnd(-50, 50), y: p.y + rnd(-50, 50), weg: 0 }); });
    PAD.P2.forEach((p, i) => { if (p.zone === 'vagina' && i % 14 === 0) S.fructose.push({ x: p.x + rnd(-60, 60), y: p.y + rnd(-40, 40), weg: 0 }); });
    $('info').innerHTML = ''; toonItem();
  }

  /* ---------- hulp ---------- */
  function zweef(tekst, x, y, kleur) { S.tekst.push({ tekst, x, y, kleur: kleur || '#fff', t: 1.6 }); }
  function meld(t) { $('melding').textContent = t; }
  function info(kop, tekst, tip) {
    $('info').innerHTML = '<b>' + kop.toUpperCase() + '</b>' + tekst + (tip ? '<span class="tip">▶ ' + tip + '</span>' : '');
    meld(kop + '. ' + tekst + (tip ? ' ' + tip : '')); pas();
    const el = $('info'); el.classList.remove('weg'); clearTimeout(info.klok); info.klok = setTimeout(() => el.classList.add('weg'), 7000);
  }
  const ITEMNAAM = { condoom: 'condoom', slijm: 'slijmbom', fructose: 'fructose', sprint: 'sprint' };
  function toonItem() { $('knopItem').textContent = 'Voorwerp: ' + (S && S.ik.item ? ITEMNAAM[S.ik.item] : '–'); }

  /* Zoek het dichtstbijzijnde punt op het pad en wissel van pad bij de overgangen. */
  function volg(r) {
    let pad = PAD[r.pad], best = r.idx, bd = 1e9;
    for (let i = Math.max(0, r.idx - 8); i < Math.min(pad.length, r.idx + 12); i++) {
      const d = (pad[i].x - r.x) ** 2 + (pad[i].y - r.y) ** 2; if (d < bd) { bd = d; best = i; }
    }
    r.idx = best;
    if (r.pad === 'P1' && r.idx >= pad.length - 2) return zaadlozing(r);
    if (r.pad === 'P2' && r.idx >= pad.length - 2) {
      const dl = Math.hypot(PAD.PL[4].x - r.x, PAD.PL[4].y - r.y), dr = Math.hypot(PAD.PR[4].x - r.x, PAD.PR[4].y - r.y);
      if (Math.min(dl, dr) < 140) {
        r.pad = dl < dr ? 'PL' : 'PR'; r.idx = 1;
        if (r.mens && S.sterren.goedeKant === null && S.eicel) S.sterren.goedeKant = r.pad === S.eicel;
        if (!S.wachtStart && !S.eicel) { S.wachtStart = S.t; if (r.mens) info('Geen eicel', D.weetjes.wachten, 'Ontwijk de witte bloedcellen en houd energie over.'); }
      }
    } else if ((r.pad === 'PL' || r.pad === 'PR') && r.idx <= 1) {
      const e = laatste('P2');
      if (Math.hypot(e.x - r.x, e.y - r.y) < 40) { r.pad = 'P2'; r.idx = PAD.P2.length - 3; }
    }
    // binnen de wand blijven
    pad = PAD[r.pad];
    const p = pad[r.idx], d = Math.sqrt(bd), max = p.w - 9;
    if (d > max) {
      const f = (d - max) / d; r.x += (p.x - r.x) * f; r.y += (p.y - r.y) * f; r.v *= 0.9;
    }
  }

  function zaadlozing(r) {
    const s = PAD.P2[3];
    r.pad = 'P2'; r.idx = 3; r.x = s.x + rnd(-60, 60); r.y = s.y + rnd(0, 40); r.hoek = -Math.PI / 2; r.v = 120;
    if (r.mens) { S.splash = { tekst: 'ZAADLOZING!', t: 2.2 }; zweef(D.weetjes.zaadlozing, r.x, r.y - 50, '#ffe14d'); spawnMenigte(); }
  }
  function spawnMenigte() {
    const s = PAD.P2[3];
    for (let i = 0; i < 60; i++) S.menigte.push({ x: s.x + rnd(-110, 110), y: s.y + rnd(-60, 80), hoek: -Math.PI / 2 + rnd(-1, 1), v: rnd(30, 80), dood: false, leef: rnd(3, 14) });
  }

  /* ---------- zweepslag ---------- */
  function slag(r) {
    if (r.af || r.vast > 0) return;
    const dt = S.t - r.laatsteSlag; r.laatsteSlag = S.t;
    if (r.kramp > 0) return;
    let q;
    if (dt < 0.18) { q = 0; r.kramp = 0.6; if (r.mens) zweef('Kramp! Rustiger tikken', r.x, r.y - 34, '#ff8a8a'); }
    else if (dt < 0.3) q = 0.55;
    else if (dt <= 0.62) q = 1;
    else if (dt <= 1.0) q = 0.7;
    else q = 0.5;
    if (r.energie <= 0) q *= 0.3;
    r.v = Math.min(r.sprint > 0 ? 460 : 300, r.v + 95 * q * (r.mens ? 1 : r.skill));
    r.energie = Math.max(0, r.energie - (r.mens ? 0.6 : 0));
    r.staart = 1; r.slagQ = q;
  }

  function gebruik(r) {
    if (!r.item || r.af) return;
    const it = r.item; r.item = null; if (r.mens) toonItem();
    const achter = { x: r.x - Math.cos(r.hoek) * 34, y: r.y - Math.sin(r.hoek) * 34 };
    if (it === 'condoom') S.dingen.push({ soort: 'condoom', x: achter.x, y: achter.y, eigen: r.id, t: 0, leef: 14 });
    else if (it === 'slijm') S.dingen.push({ soort: 'slijm', x: achter.x, y: achter.y, eigen: r.id, t: 0, leef: 5 });
    else if (it === 'fructose') { r.energie = Math.min(100, r.energie + 50); if (r.mens) zweef('+50 energie', r.x, r.y - 34, '#ffd23f'); }
    else if (it === 'sprint') { r.sprint = 1.6; r.v = 440; if (r.mens) zweef('Sprint!', r.x, r.y - 34, '#3ee8ff'); }
  }
  function geefItem(r) {
    let it = pak(['condoom', 'slijm', 'fructose', 'sprint']);
    if (!r.mens && it === 'condoom' && Math.random() > S.st.condoomAi) it = 'sprint';
    r.item = it; if (r.mens) { toonItem(); zweef('Je hebt: ' + ITEMNAAM[it] + ' (X)', r.x, r.y - 34, '#ffe14d'); }
  }

  function af(r, reden) {
    if (r.af) return;
    if (r.mens) {
      if (!S.herkansing && VRAGEN.length) return stelVraag(reden);
      r.af = true; return einde('af', reden);
    }
    r.af = true; r.v = 0;
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    const ik = S.ik;
    // speler: sturen
    let stuur = 0;
    if (toetsen.ArrowLeft || toetsen.a || knopStuur === -1) stuur -= 1;
    if (toetsen.ArrowRight || toetsen.d || knopStuur === 1) stuur += 1;
    if (aanraak) {
      const doel = Math.atan2(aanraak.y - ik.y, aanraak.x - ik.x);
      let dh = doel - ik.hoek; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
      stuur = Math.max(-1, Math.min(1, dh * 3));
    }
    ik.hoek += stuur * 3.3 * dt;
    if (!ik.af && !ik.vast) {
      if (inst.autoStuur && !stuur) autoStuur(ik, dt);
      if (inst.autoStuur && stuur && ik.pad === 'P2' && ik.idx > PAD.P2.length - 30) S.kantKeuze = (aanraak ? aanraak.x < ik.x : stuur < 0) ? 'PL' : 'PR';
      if (inst.autoZwem && S.t - ik.laatsteSlag >= 0.46 && ik.kramp <= 0) slag(ik);
    }

    for (const r of S.racers) beweeg(r, dt);
    if (fase !== 'spel') return;

    // ai
    for (const r of S.racers) if (!r.mens && !r.af) denk(r, dt);

    // eisprong later
    if (S.wachtStart && !S.eicel) {
      const w = S.t - S.wachtStart;
      if (!S.eisprongOp) S.eisprongOp = S.geenEisprong ? 1e9 : rnd(12, 22);
      if (w > S.eisprongOp) { S.eicel = Math.random() < 0.5 ? 'PL' : 'PR'; info('Eisprong', D.weetjes.eisprong, 'Snel! Welke eileider?'); S.splash = { tekst: 'EISPRONG!', t: 2 }; }
      else if (w > 38) return einde('geen', D.weetjes.geenEisprong);
    }

    // dingen
    for (const d of S.dingen) {
      d.t += dt;
      for (const r of S.racers) {
        if (r.af || (r.id === d.eigen && d.t < 1.2)) continue;
        const dist = Math.hypot(r.x - d.x, r.y - d.y);
        if (d.soort === 'condoom' && dist < 24 && !d.vol) {
          d.vol = true; d.leef = d.t + 1.5;
          if (r.mens) {
            r.vast = 2.2; r.energie = Math.max(0, r.energie - 25); r.v = 0;
            zweef('Opgevangen in een condoom… je wurmt je er net uit!', r.x, r.y - 40, '#ff8a8a');
          } else if (Math.random() < 0.5) { r.vast = 1.5; d.vol = false; zweef(r.naam + ' ontwijkt net', r.x, r.y - 30, '#b9c3dd'); } else { af(r); if (!S.gezien.condoom) { S.gezien.condoom = 1; info('Condoom', D.weetjes.condoom); } zweef(r.naam + ' zit in een condoom: af!', r.x, r.y - 30, '#ff8a8a'); }
        }
        if (d.soort === 'slijm' && dist < 40) r.v *= Math.pow(0.15, dt);
      }
    }
    S.dingen = S.dingen.filter(d => d.t < d.leef);

    // kistjes en fructose
    for (const k of S.kistjes) {
      if (k.weg > 0) { k.weg -= dt; continue; }
      for (const r of S.racers) if (!r.af && !r.item && Math.hypot(r.x - k.x, r.y - k.y) < 26) { geefItem(r); k.weg = 4; break; }
    }
    for (const f of S.fructose) {
      if (f.weg > 0) { f.weg -= dt; continue; }
      if (Math.hypot(ik.x - f.x, ik.y - f.y) < 26) { ik.energie = Math.min(100, ik.energie + 30); f.weg = 6; zweef('Fructose +30', ik.x, ik.y - 30, '#ffd23f'); }
    }

    // witte bloedcellen in baarmoeder en eileiders
    const nWbc = Math.round(4 * S.st.wbc);
    if (S.wbc.length < nWbc && S.racers.some(r => !r.af && (r.pad !== 'P1') && PAD[r.pad][r.idx].zone !== 'vagina')) {
      const bron = Math.random() < 0.6 ? pak(PAD.P2.filter(p => p.zone === 'baarmoeder')) : pak(PAD[pak(['PL', 'PR'])].slice(3));
      const nb = { x: bron.x + rnd(-60, 60), y: bron.y + rnd(-40, 40), t: 0 };
      if (Math.hypot(nb.x - ik.x, nb.y - ik.y) > 260) S.wbc.push(nb);
    }
    for (const b of S.wbc) {
      b.t += dt;
      let doel = null, bd = 380;
      for (const r of S.racers) { if (r.af) continue; const d = Math.hypot(r.x - b.x, r.y - b.y); if (d < bd) { bd = d; doel = r; } }
      if (doel) { const a = Math.atan2(doel.y - b.y, doel.x - b.x); b.x += Math.cos(a) * 50 * dt; b.y += Math.sin(a) * 50 * dt; }
      for (const r of S.racers) {
        if (r.af || Math.hypot(r.x - b.x, r.y - b.y) > 30) continue;
        if (r.mens) {
          if (r.onkw > 0) continue;
          S.sterren.nooitWbc = false;
          if (r.energie < 12) return af(r, 'Een witte bloedcel heeft je opgeruimd.');
          r.energie = Math.max(0, r.energie - 30); r.onkw = 1.6; r.v = -170; zweef('Witte bloedcel! −30 energie', r.x, r.y - 34, '#ff8a8a');
        } else if (Math.random() < 0.5) { af(r); zweef(r.naam + ' opgeruimd', r.x, r.y - 30, '#b9c3dd'); } else { r.v = -150; }
      }
    }

    // menigte in de vagina sterft door het zuur
    for (const m of S.menigte) {
      if (m.dood) continue;
      m.leef -= dt; if (m.leef <= 0) { m.dood = true; continue; }
      m.hoek += rnd(-2, 2) * dt; m.x += Math.cos(m.hoek) * m.v * dt; m.y += Math.sin(m.hoek) * m.v * dt;
    }

    // eicel bereikt?
    if (S.eicel) {
      const e = laatste(S.eicel);
      for (const r of S.racers) if (!r.af && r.pad === S.eicel && Math.hypot(r.x - e.x, r.y - e.y) < 46) return einde(r.mens ? 'win' : 'verloren', r);
    }

    // zone en teksten
    const z = PAD[ik.pad][ik.idx].zone;
    if (z !== S.zone) {
      S.zone = z; const zz = D.zones[z];
      let tip = zz.tip;
      if (z === 'baarmoedermond') tip = (S.eicel ? 'Het slijm is dun: de eisprong is dichtbij!' : 'Het slijm is taai: er is nu waarschijnlijk geen eisprong.') + ' ' + zz.tip;
      info(zz.naam, zz.weetje, tip);
    }
    if (ik.pad === 'PL' || ik.pad === 'PR') {
      if (ik.pad !== S.eicel && ik.idx > PAD[ik.pad].length - 12 && !S.gezien[ik.pad]) { S.gezien[ik.pad] = 1; zweef(D.weetjes.geenEicel, ik.x, ik.y - 44, '#ffe14d'); }
    }
    S.tekst.forEach(t => { t.t -= dt; t.y -= 22 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    if (S.splash) { S.splash.t -= dt; if (S.splash.t <= 0) S.splash = null; }
  }

  function beweeg(r, dt) {
    if (r.af) return;
    r.vast = Math.max(0, r.vast - dt); r.kramp = Math.max(0, r.kramp - dt); r.sprint = Math.max(0, r.sprint - dt);
    r.onkw = Math.max(0, r.onkw - dt); r.staart = Math.max(0, r.staart - dt * 3);
    if (r.vast > 0) { r.v = 0; return; }
    r.v -= r.v * 1.15 * dt;
    const zone = PAD[r.pad][r.idx].zone;
    if (zone === 'baarmoedermond' && !S.eicel) r.v = Math.min(r.v, 95);          // taai slijm
    if (zone === 'vagina' && r.mens) r.energie = Math.max(0, r.energie - 2.5 * dt);    // zuur
    if ((r.pad === 'PL' || r.pad === 'PR') && r.mens && !S.eicel) r.energie = Math.max(0, r.energie - 0.8 * dt);
    r.x += Math.cos(r.hoek) * r.v * dt; r.y += Math.sin(r.hoek) * r.v * dt;
    volg(r);
  }

  /* De andere zaadcellen volgen het pad, tikken in een eigen ritme en kiezen bij de splitsing een eileider. */
  function denk(r, dt) {
    let pad = PAD[r.pad], doelIdx = r.terug ? r.idx - 6 : r.idx + 7;
    if (r.pad === 'P2' && r.idx > pad.length - 10) {
      if (!r.kant) r.kant = S.eicel ? (Math.random() < 0.6 ? S.eicel : (S.eicel === 'PL' ? 'PR' : 'PL')) : pak(['PL', 'PR']);
      if (r.terug) { r.terug = false; r.kant = r.kant === 'PL' ? 'PR' : 'PL'; }
      const t = PAD[r.kant][4]; return stuurNaar(r, t.x, t.y, dt);
    }
    if ((r.pad === 'PL' || r.pad === 'PR')) {
      if (r.pad !== S.eicel && r.idx > pad.length - 6 && S.eicel) r.terug = true;
      if (!S.eicel && r.idx > pad.length - 8) doelIdx = r.idx;   // wachten bij het eind
      if (r.terug && r.idx <= 2) { const e = laatste('P2'); return stuurNaar(r, e.x, e.y + 30, dt); }
    }
    doelIdx = Math.max(0, Math.min(pad.length - 1, doelIdx));
    stuurNaar(r, pad[doelIdx].x, pad[doelIdx].y, dt);
    r.itemKlok -= dt;
    if (r.item && r.itemKlok <= 0) {
      const achter = S.racers.some(o => o !== r && !o.af && Math.hypot(o.x - r.x, o.y - r.y) < 160 && voortgang(o) < voortgang(r));
      if (r.item !== 'condoom' || achter) { gebruik(r); r.itemKlok = rnd(3, 7); }
    }
  }
  /* Hulp voor de speler: volgt het pad. Bij de splitsing kies jij met ◀ of ▶ (anders kiest het toeval). */
  function autoStuur(r, dt) {
    let pad = PAD[r.pad], t;
    if (r.pad === 'P2' && r.idx > PAD.P2.length - 30 && !S.kantKeuze && !S.kantGevraagd) {
      S.kantGevraagd = true; zweef('Kies een eileider: ◀ links of rechts ▶', r.x, r.y - 50, '#ffe14d');
    }
    if (r.pad === 'P2' && r.idx > pad.length - 10) {
      if (!S.kantKeuze) S.kantKeuze = pak(['PL', 'PR']);
      t = PAD[S.kantKeuze][4];
    } else if ((r.pad === 'PL' || r.pad === 'PR') && S.eicel && r.pad !== S.eicel && r.idx > pad.length - 6) { S.autoTerug = true; t = pad[Math.max(0, r.idx - 6)]; }
    else if ((r.pad === 'PL' || r.pad === 'PR') && S.autoTerug) {
      if (r.idx <= 2) { S.autoTerug = false; S.kantKeuze = r.pad === 'PL' ? 'PR' : 'PL'; const e = laatste('P2'); t = { x: e.x, y: e.y + 30 }; }
      else t = pad[Math.max(0, r.idx - 6)];
    } else t = pad[Math.min(pad.length - 1, r.idx + 7)];
    const doel = Math.atan2(t.y - r.y, t.x - r.x);
    let dh = doel - r.hoek; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
    r.hoek += Math.max(-1, Math.min(1, dh * 4)) * 3.4 * dt;
  }

  function stuurNaar(r, x, y, dt) {
    const doel = Math.atan2(y - r.y, x - r.x);
    let dh = doel - r.hoek; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
    r.hoek += Math.max(-1, Math.min(1, dh * 4)) * 3.6 * dt;
    if (S.t - r.laatsteSlag > 0.45 / r.skill + rnd(-0.04, 0.04) && Math.abs(dh) < 1.2) { r.laatsteSlag = S.t - 0.45; slag(r); }
  }

  /* ---------- tekenen ---------- */
  function teken() {
    const ik = S.ik;
    S.cam.x += (ik.x - S.cam.x) * 0.2; S.cam.y += (ik.y - S.cam.y) * 0.2;
    const ox = W / 2 - S.cam.x, oy = H / 2 + 30 - S.cam.y;
    const zone = D.zones[PAD[ik.pad][ik.idx].zone];
    g.fillStyle = zone.wand; g.fillRect(0, 0, W, H);
    g.save(); g.translate(ox, oy);
    const zicht = p => p.x + ox > -260 && p.x + ox < W + 260 && p.y + oy > -260 && p.y + oy < H + 260;
    // wanden en holte
    for (const naam of ['P1', 'P2', 'PL', 'PR']) {
      const pad = PAD[naam];
      for (const p of pad) if (zicht(p)) { g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.arc(p.x, p.y, p.w + 5, 0, 7); g.fill(); }
      for (const p of pad) if (zicht(p)) { g.fillStyle = D.zones[p.zone].kleur; g.beginPath(); g.arc(p.x, p.y, p.w, 0, 7); g.fill(); }
    }
    // slijm bij de baarmoedermond
    PAD.P2.forEach((p, i) => {
      if (p.zone !== 'baarmoedermond' || !zicht(p)) return;
      g.strokeStyle = S.eicel ? 'rgba(220,240,255,.25)' : 'rgba(230,240,200,.6)'; g.lineWidth = S.eicel ? 1.5 : 4;
      for (let k = 0; k < (S.eicel ? 2 : 5); k++) { g.beginPath(); g.moveTo(p.x - p.w, p.y + k * 4); g.quadraticCurveTo(p.x, p.y + 10 + k * 3 + Math.sin(S.t + i) * 4, p.x + p.w, p.y + k * 4); g.stroke(); }
    });
    // eicel
    if (S.eicel) {
      const e = laatste(S.eicel), puls = RUSTIG_BEELD ? 0 : Math.sin(S.t * 2) * 2;
      g.fillStyle = 'rgba(255,240,200,.35)'; g.beginPath(); g.arc(e.x, e.y, 44 + puls, 0, 7); g.fill();
      g.fillStyle = '#fff4d6'; g.beginPath(); g.arc(e.x, e.y, 34, 0, 7); g.fill();
      g.fillStyle = '#e8b04a'; g.beginPath(); g.arc(e.x + 6, e.y - 4, 10, 0, 7); g.fill();
    }
    // labels van de eileiders
    g.font = '13px "Share Tech Mono", monospace'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.7)';
    ['PL', 'PR'].forEach(k => { const p = PAD[k][6]; if (zicht(p)) g.fillText(k === 'PL' ? 'linker eileider' : 'rechter eileider', p.x, p.y - p.w - 8); });
    // fructose en kistjes
    for (const f of S.fructose) if (f.weg <= 0 && zicht(f)) { g.fillStyle = '#ffd23f'; zeshoek(f.x, f.y, 9); g.fillStyle = '#12040a'; g.font = '10px "Share Tech Mono", monospace'; g.fillText('F', f.x, f.y + 4); }
    for (const k of S.kistjes) if (k.weg <= 0 && zicht(k)) {
      g.fillStyle = 'rgba(255,225,77,.25)'; g.beginPath(); g.arc(k.x, k.y, 15, 0, 7); g.fill();
      g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#ffe14d'; g.font = '14px "Press Start 2P", monospace'; g.fillText('?', k.x + 1, k.y + 7);
    }
    // dingen
    for (const d of S.dingen) {
      if (d.soort === 'condoom') {
        g.strokeStyle = d.vol ? '#ff8a8a' : '#e9e3ff'; g.lineWidth = 3; g.fillStyle = 'rgba(233,227,255,.25)';
        g.beginPath(); g.arc(d.x, d.y, 14, 0, 7); g.fill(); g.stroke();
        g.beginPath(); g.arc(d.x, d.y, 6, 0, 7); g.stroke();
      } else { g.fillStyle = 'rgba(200,230,140,.45)'; g.beginPath(); g.ellipse(d.x, d.y, 40, 28, 0, 0, 7); g.fill(); }
    }
    // menigte
    for (const m of S.menigte) if (zicht(m)) tekenZaadcel(m.x, m.y, m.hoek, m.dood ? '#6f6a80' : 'rgba(255,255,255,.55)', 0.5, m.dood ? 0 : S.t * 6 + m.x);
    // witte bloedcellen
    for (const b of S.wbc) if (zicht(b)) {
      g.fillStyle = 'rgba(240,240,255,.9)'; g.beginPath();
      for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2, rr = 26 + Math.sin(a * 3 + b.t * 3) * 4; i ? g.lineTo(b.x + Math.cos(a) * rr, b.y + Math.sin(a) * rr) : g.moveTo(b.x + rr, b.y); }
      g.fill(); g.fillStyle = '#9a8fd6'; g.beginPath(); g.arc(b.x - 4, b.y - 2, 9, 0, 7); g.fill();
    }
    // racers
    for (const r of S.racers) {
      if (r.af) continue;
      if (r.mens && r.onkw > 0 && !RUSTIG_BEELD && ((r.onkw * 8) | 0) % 2) g.globalAlpha = 0.5;
      tekenZaadcel(r.x, r.y, r.hoek, r.kleur, 1, S.t * (6 + r.v / 30) + r.id);
      g.globalAlpha = 1;
      if (r.mens && !inst.autoZwem) {
        // ritmering: groen = goed moment voor de volgende slag
        const dt = S.t - r.laatsteSlag, goed = dt >= 0.3 && dt <= 0.62;
        g.strokeStyle = r.kramp > 0 ? '#ff8a8a' : goed ? '#5dff8f' : 'rgba(255,255,255,.35)'; g.lineWidth = 3;
        g.beginPath(); g.arc(r.x, r.y, 22, -Math.PI / 2, -Math.PI / 2 + Math.min(1, dt / 0.62) * Math.PI * 2); g.stroke();
      } else { g.fillStyle = r.kleur; g.font = '11px "Share Tech Mono", monospace'; g.fillText(r.naam, r.x, r.y - 18); }
    }
    g.font = '15px "Share Tech Mono", monospace';
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); g.fillStyle = t.kleur; g.fillText(t.tekst, t.x, t.y); }
    g.globalAlpha = 1;
    g.restore();
    tekenBalk(); tekenKaart();
    if (S.splash) {
      g.globalAlpha = Math.min(1, S.splash.t); g.textAlign = 'center'; g.font = '30px "Press Start 2P", monospace';
      g.lineWidth = 6; g.strokeStyle = '#07060f'; g.strokeText(S.splash.tekst, W / 2, 140); g.fillStyle = '#ff4fd8'; g.fillText(S.splash.tekst, W / 2, 140);
      g.globalAlpha = 1;
    }
  }
  function zeshoek(x, y, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); g.fill(); }
  function tekenZaadcel(x, y, hoek, kleur, schaal, fase) {
    g.save(); g.translate(x, y); g.rotate(hoek); g.scale(schaal, schaal);
    g.strokeStyle = kleur; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-8, 0);
    for (let i = 1; i <= 10; i++) g.lineTo(-8 - i * 4, Math.sin(fase - i * 0.8) * (2 + i * 0.6));
    g.stroke();
    g.fillStyle = kleur; g.beginPath(); g.ellipse(0, 0, 10, 7, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(4, 0, 4, 4, 0, 0, 7); g.fill();
    g.restore();
  }
  function plek() {
    const lijst = S.racers.filter(r => !r.af).sort((a, b) => voortgang(b) - voortgang(a));
    return [lijst.indexOf(S.ik) + 1, lijst.length];
  }
  function tekenBalk() {
    const ik = S.ik;
    g.fillStyle = 'rgba(7,6,15,.86)'; g.fillRect(0, 0, W, 46);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(D.zones[PAD[ik.pad][ik.idx].zone].naam.toUpperCase(), 12, 28);
    const [p, n] = plek();
    g.fillStyle = '#fff'; g.fillText('PLEK ' + p + '/' + n, 360, 28);
    g.fillStyle = '#b9c3dd'; g.font = '13px "Share Tech Mono", monospace'; g.fillText('energie', 500, 27);
    g.fillStyle = '#3a3160'; g.fillRect(570, 16, 140, 14);
    g.fillStyle = ik.energie > 30 ? '#ffd23f' : '#ff6b6b'; g.fillRect(570, 16, 140 * ik.energie / 100, 14);
    g.fillStyle = '#ecf3ff'; g.font = '13px "Share Tech Mono", monospace';
    g.fillText('voorwerp: ' + (ik.item ? ITEMNAAM[ik.item] : '–'), 572, 42);
    if (S.wachtStart && !S.eicel) { g.fillStyle = '#ff9b3d'; g.fillText('wachten op eisprong… ' + Math.round(S.t - S.wachtStart) + ' s', 12, 42); }
  }
  function tekenKaart() {
    const kx = W - 196, ky = 54, kw = 186, kh = 110;
    g.fillStyle = 'rgba(7,6,15,.7)'; g.fillRect(kx, ky, kw, kh);
    const delen = [[['P1'], kx + 4, 86], [['P2', 'PL', 'PR'], kx + 96, 86]];
    for (const [paden, x0, bw] of delen) {
      let x1 = 1e9, x2 = -1e9, y1 = 1e9, y2 = -1e9;
      paden.forEach(n => PAD[n].forEach(p => { x1 = Math.min(x1, p.x); x2 = Math.max(x2, p.x); y1 = Math.min(y1, p.y); y2 = Math.max(y2, p.y); }));
      const s = Math.min((bw - 8) / (x2 - x1), (kh - 10) / (y2 - y1));
      const tx = x => x0 + 4 + (x - x1) * s, ty = y => ky + 5 + (y - y1) * s;
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 3;
      paden.forEach(n => { g.beginPath(); PAD[n].forEach((p, i) => i ? g.lineTo(tx(p.x), ty(p.y)) : g.moveTo(tx(p.x), ty(p.y))); g.stroke(); });
      for (const r of S.racers) {
        if (r.af || !paden.includes(r.pad)) continue;
        g.fillStyle = r.kleur; g.beginPath(); g.arc(tx(r.x), ty(r.y), r.mens ? 4 : 2.5, 0, 7); g.fill();
      }
    }
  }

  /* ---------- lus en schermen ---------- */
  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && !SH.draaiActief()) update(dt);
    if (S) teken(); else { g.fillStyle = '#2a0f22'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  const schermen = ['menu', 'pauze', 'vraag', 'eind'];
  function toon(naam) {
    fase = naam;
    document.body.classList.toggle('speelt', naam === 'spel' || naam === 'pauze');
    schermen.forEach(s => { $(s).hidden = s !== naam; });
    $('bediening').style.visibility = naam === 'spel' || naam === 'pauze' ? 'visible' : 'hidden';
    if (naam === 'spel') c.focus();
    else { const f = $(naam).querySelector('.groot, button:not([disabled]), input, a'); if (f) setTimeout(() => f.focus(), 30); }
  }
  function vulMenu() {
    document.querySelectorAll('[data-stand]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stand === inst.stand)));
    $('autoZwem').checked = !!inst.autoZwem; $('autoStuur').checked = !!inst.autoStuur;
    const r = SH.ranglijst('de-grote-race');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
  }
  function start() { SH.groot(); nieuweRace(); S.cam = { x: S.ik.x, y: S.ik.y }; toon('spel'); }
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
    const ik = S.ik, tijd = S.t;
    let titel, tekst, sterren = 0, score = 0;
    if (soort === 'win') {
      titel = 'BEVRUCHTING!';
      score = Math.max(500, Math.round(12000 - tijd * 60 + ik.energie * 20));
      sterren = 1 + (S.sterren.nooitWbc ? 1 : 0) + (S.sterren.goedeKant !== false ? 1 : 0);
      tekst = `Jij was als eerste bij de eicel, na ${Math.round(tijd)} seconden. ${D.weetjes.bevruchting} Score: ${score}.`;
    } else if (soort === 'verloren') {
      titel = 'NET NIET…';
      tekst = `${info2.naam} was eerder bij de eicel. ${D.weetjes.bevruchting} Jij werd ${plek()[0]}e.`;
    } else if (soort === 'geen') {
      titel = 'GEEN EISPRONG'; tekst = info2 + ' Grap van de natuur: deze keer wint niemand.';
    } else { titel = 'AF!'; tekst = info2 + ' De meeste zaadcellen halen de eicel nooit.'; }
    $('eindTitel').textContent = titel;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindTekst').textContent = tekst;
    $('eindOpname').textContent = soort === 'win'
      ? 'Sterren: eicel als eerste bereikt' + (S.sterren.nooitWbc ? ' · nooit geraakt door een witte bloedcel' : '') + (S.sterren.goedeKant !== false ? ' · meteen de goede eileider' : '') + '.'
      : 'Tip: tik in een rustig ritme (groene ring) en kijk bij de baarmoedermond naar het slijm.';
    S.eindScore = score;
    if (soort === 'win' && sterren > SH.lees('degroterace_sterren', 0)) SH.bewaar('degroterace_sterren', sterren);
    $('eindRecord').hidden = !(soort === 'win' && SH.isRecord('de-grote-race', score));
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); meld(titel + '. ' + tekst);
  }

  /* ---------- invoer ---------- */
  let knopStuur = 0;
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

  // Tikken op het speelveld: zweepslag en sturen naar je vinger.
  function naarWereld(e) {
    const r = c.getBoundingClientRect(), sx = (e.clientX - r.left) * W / r.width, sy = (e.clientY - r.top) * H / r.height;
    return { x: sx - W / 2 + S.cam.x, y: sy - (H / 2 + 30) + S.cam.y };
  }
  c.addEventListener('pointerdown', e => { if (fase !== 'spel') return; c.setPointerCapture(e.pointerId); aanraak = naarWereld(e); if (!inst.autoZwem) slag(S.ik); });
  c.addEventListener('pointermove', e => { if (aanraak) aanraak = naarWereld(e); });
  ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { aanraak = null; }));
  document.querySelectorAll('[data-stuur]').forEach(b => {
    b.addEventListener('pointerdown', () => { knopStuur = +b.dataset.stuur; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, () => { knopStuur = 0; }));
  });
  $('knopSlag').addEventListener('pointerdown', e => { e.preventDefault(); if (fase === 'spel') slag(S.ik); });
  $('knopSlag').addEventListener('keydown', e => { if ((e.key === 'Enter') && fase === 'spel') slag(S.ik); });
  $('knopItem').onclick = () => { if (fase === 'spel') gebruik(S.ik); };
  $('knopPauze').onclick = pauze;
  $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('start').onclick = start;
  $('opnieuw').onclick = start;
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('de-grote-race', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; meld('Record bewaard.'); };
  $('autoZwem').onchange = e => { inst.autoZwem = e.target.checked; SH.bewaar(OPSLAG, inst); };
  $('autoStuur').onchange = e => { inst.autoStuur = e.target.checked; SH.bewaar(OPSLAG, inst); };
  document.querySelectorAll('[data-stand]').forEach(b => b.onclick = () => { inst.stand = b.dataset.stand; SH.bewaar(OPSLAG, inst); vulMenu(); });

  function pas() {
    const klein = matchMedia('(max-height: 500px)').matches;
    const bh = klein ? 0 : ($('bediening').offsetHeight || 60) + ($('info').offsetHeight || 70);
    const bw = document.documentElement.clientWidth || innerWidth, hh = document.documentElement.clientHeight || innerHeight;
    const s = Math.min(bw / W, (hh - bh - 8) / H);
    c.style.width = Math.floor(W * s) + 'px'; c.style.height = Math.floor(H * s) + 'px';
  }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
