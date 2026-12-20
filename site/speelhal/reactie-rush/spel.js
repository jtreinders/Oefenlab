/* Reactie Rush — verborgen arcadespel in de Speelhal van Oefenlab.
   Bovenin staat een reactie zonder coëfficiënten. Moleculen vallen in golven van drie, één per baan.
   Kies per golf de baan met het molecuul dat je nodig hebt: dan vang je het met het reactievat
   en gaat de coëfficiënt van die stof 1 omhoog. Wil je geen van de drie, laat ze dan vallen.
   Een weegschaal per atoomsoort laat zien of links en rechts evenveel atomen staan (massabehoud).
   De reactie gaat af zodra alle rijen gelijk zijn. Een molecuul dat niet bij de reactie hoort, kost een leven.
   Rechtop gespeeld (staand canvas 540 × 960).
   Alleen localStorage (prefix reactierush_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.RR_VRAGEN || [];
  SH.staand = true;   // vóór draaiScherm() en groot(): geen draai-melding, rechtop vastzetten
  const W = 540, H = 960, MAXCO = 9, BAAN = 180;
  const BAAN_TOP = 414, START_Y = 492, VANG_Y = 790, VAT_Y = 822;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'reactierush_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false, uitleg: false, vragen: false }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);
  const zacht = () => SH.minderBeweging();

  /* ---------- formules ---------- */
  function atomen(f) {   // "Fe2O3" → { Fe: 2, O: 3 }
    const a = {}; f.replace(/([A-Z][a-z]?)(\d*)/g, (_, el, n) => { a[el] = (a[el] || 0) + (n ? +n : 1); });
    return a;
  }
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const mooi = f => f.replace(/\d/g, d => SUB[d]);
  const KLEUR = { H: '#f2f5fb', O: '#ff4a4a', C: '#3a3f4b', N: '#4a7cff', Cl: '#3fcf55', Na: '#a46bf2', Mg: '#e3d9a6', Fe: '#d8743a', Al: '#c9ced8', S: '#ffd84a', K: '#c18cff' };
  const RAND = { C: '#9aa3b2' };
  const pak = l => l[(Math.random() * l.length) | 0];
  const schud = l => { for (let i = l.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };

  const LEVELS = [
    { naam: 'Vormingsreacties', uitleg: 'Uit elementen ontstaat één nieuwe stof. Let op: waterstof, zuurstof, stikstof en chloor bestaan als twee-atomige moleculen (H₂, O₂, N₂, Cl₂).',
      tempo: 62, reacties: [
        { l: ['H2', 'O2'], r: ['H2O'], nep: ['H2O2', 'O3', 'N2'], naam: 'vorming van water' },
        { l: ['N2', 'H2'], r: ['NH3'], nep: ['N2H4', 'NO2', 'H2O'], naam: 'vorming van ammoniak' },
        { l: ['H2', 'Cl2'], r: ['HCl'], nep: ['NaCl', 'Cl2O', 'H2O'], naam: 'vorming van waterstofchloride' },
        { l: ['Mg', 'O2'], r: ['MgO'], nep: ['MgCl2', 'O3', 'CO2'], naam: 'verbranding van magnesium' },
        { l: ['Na', 'Cl2'], r: ['NaCl'], nep: ['Na2O', 'HCl', 'KCl'], naam: 'vorming van natriumchloride' }
      ] },
    { naam: 'Verbrandingen', uitleg: 'Bij de volledige verbranding van een koolwaterstof ontstaan koolstofdioxide en water. Maak eerst C kloppend, dan H, en pas daarna O.',
      tempo: 72, reacties: [
        { l: ['CH4', 'O2'], r: ['CO2', 'H2O'], nep: ['CO', 'H2O2', 'C'], naam: 'verbranding van methaan' },
        { l: ['C', 'O2'], r: ['CO'], nep: ['CO2', 'O3', 'CH4'], naam: 'onvolledige verbranding van koolstof' },
        { l: ['H2S', 'O2'], r: ['SO2', 'H2O'], nep: ['S', 'SO3', 'H2'], naam: 'verbranding van waterstofsulfide' },
        { l: ['C3H8', 'O2'], r: ['CO2', 'H2O'], nep: ['CO', 'C2H6', 'H2O2'], naam: 'verbranding van propaan' },
        { l: ['C2H6O', 'O2'], r: ['CO2', 'H2O'], nep: ['CO', 'CH4', 'O3'], naam: 'verbranding van ethanol' }
      ] },
    { naam: 'Metalen en ontleden', uitleg: 'Metalen reageren met zuurstof tot metaaloxiden. Bij een ontleding valt één stof uiteen in meerdere stoffen.',
      tempo: 82, reacties: [
        { l: ['Fe', 'O2'], r: ['Fe2O3'], nep: ['FeO', 'Fe3O4', 'O3'], naam: 'roesten van ijzer' },
        { l: ['Al', 'O2'], r: ['Al2O3'], nep: ['AlCl3', 'O3', 'Fe2O3'], naam: 'oxidatie van aluminium' },
        { l: ['H2O2'], r: ['H2O', 'O2'], nep: ['H2', 'O3', 'CO2'], naam: 'ontleding van waterstofperoxide' },
        { l: ['Al', 'Cl2'], r: ['AlCl3'], nep: ['NaCl', 'Al2O3', 'HCl'], naam: 'vorming van aluminiumchloride' },
        { l: ['Fe2O3', 'CO'], r: ['Fe', 'CO2'], nep: ['FeO', 'C', 'O2'], naam: 'ijzer maken in de hoogoven' }
      ] }
  ];

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schudder = new M.Schud();

  function nieuwLevel(i) {
    const L = LEVELS[i];
    S = { i, L, t: 0, score: 0, levens: 3, nr: 0, volgorde: schud(L.reacties.map((_, k) => k)),
      tekst: [], vat: { baan: 1, x: W / 2, open: false }, herkansing: false, klaar: false, flits: 0, gemaakt: 0, kleinst: 0,
      golven: 0, combo: 0, besteCombo: 0, puls: 0 };
    nieuweReactie();
    info(L.naam, L.uitleg, 'Tik op een baan (of druk 1, 2, 3) om dat molecuul te vangen. Tik nog eens: hij valt sneller.');
  }
  function nieuweReactie() {
    const R = S.L.reacties[S.volgorde[S.nr]];
    S.vangMarkering = null;
    S.R = R; S.co = { l: R.l.map(() => 0), r: R.r.map(() => 0) }; S.geschiedenis = [];
    S.min = oplossingCo();
    S.v = (vg.rustig ? 40 : S.L.tempo) * (1 + 0.05 * S.nr);   // valsnelheid (px/s), loopt per reactie op
    const golfTijd = (VANG_Y - START_Y) / S.v;
    S.tijd0 = S.tijd = Math.round(S.min.reduce((a, b) => a + b, 0) * golfTijd * 1.8 + 12);
    S.golf = null; S.wacht = 0.8; S.afgegaan = 0; S.melding = null; S.vat.open = false;
    S.eerste = !vg.uitleg || S.nr === 0;
    $('melding').textContent = 'Nieuwe reactie: ' + R.l.map(mooi).join(' + ') + ' geeft ' + R.r.map(mooi).join(' + ') + '.';
  }

  /* Telling per atoomsoort links en rechts. */
  function telling() {
    const t = {};
    const tel = (lijst, co, kant) => lijst.forEach((f, k) => { const a = atomen(f); for (const el in a) { t[el] = t[el] || [0, 0]; t[el][kant] += a[el] * co[k]; } });
    tel(S.R.l, S.co.l, 0); tel(S.R.r, S.co.r, 1);
    return t;
  }
  function klopt() {
    if (S.co.l.some(x => x < 1) || S.co.r.some(x => x < 1)) return false;
    return Object.values(telling()).every(([a, b]) => a === b);
  }
  const ggd = (a, b) => b ? ggd(b, a % b) : a;
  const echt = () => S.R.l.concat(S.R.r);
  const nu = () => S.co.l.concat(S.co.r);
  /* Het kleinste veelvoud van de oplossing dat je met wat je al hebt nog kunt halen (null: te veel). */
  function doel() {
    const n = nu();
    for (let m = 1; m * Math.max(...S.min) <= MAXCO; m++) if (n.every((x, k) => x <= m * S.min[k])) return { m, co: S.min.map(x => x * m) };
    return null;
  }
  /* Formules die je nog nodig hebt om het doel te halen. */
  function nodig() {
    const d = doel(), n = nu(), e = echt();
    return d ? e.filter((_, k) => n[k] < d.co[k]) : [];
  }

  /* Welk molecuul in de golf brengt de weegschaal het dichtst bij gelijk? (voor het oplichten in de rustige stand) */
  function besteKeuze() {
    const G = S.golf; if (!G || G.gevangen) return null;
    const nd = nodig(), t = telling();
    // eerst: een molecuul dat een rij van de weegschaal aan de kant die tekortkomt aanvult
    for (const el of Object.keys(t)) {
      const [a, b] = t[el]; if (a === b) continue;
      const kant = a < b ? 'l' : 'r', m = G.mols.find(m => S.R[kant].includes(m.f) && atomen(m.f)[el] && nd.includes(m.f));
      if (m) return m;
    }
    const scheef = tt => Object.values(tt).reduce((s, [a, b]) => s + Math.abs(a - b), 0), nu0 = scheef(t);
    let best = null, bs = 1e9;
    for (const m of G.mols) {
      if (!nd.includes(m.f)) continue;
      const kant = S.R.l.includes(m.f) ? 0 : 1, a = atomen(m.f), tt = {};
      for (const el in t) tt[el] = t[el].slice();
      for (const el in a) tt[el][kant] += a[el];
      const k = S.R.l.concat(S.R.r).indexOf(m.f), score = scheef(tt) - nu0 + (nu()[k] === 0 ? -0.5 : 0);
      if (score < bs) { bs = score; best = m; }
    }
    return best;
  }

  /* ---------- golven ---------- */
  function nieuweGolf() {
    const R = S.R, e = echt(), nd = nodig(), keuzes = [];
    if (nd.length) keuzes.push(pak(nd));                                       // minstens één molecuul dat je nodig hebt
    S.golven++;
    const oefen = S.golven === 1, risico = S.golven === 2;
    let nep = oefen;
    if (risico) { keuzes.push(pak(R.nep)); nep = true; }
    while (keuzes.length < 3) {
      if (!nep && Math.random() < (vg.rustig ? 0.2 : 0.33)) { keuzes.push(pak(R.nep.filter(f => !keuzes.includes(f)))); nep = true; continue; }   // hooguit één nep
      const vrij = e.filter(f => !keuzes.includes(f));
      keuzes.push(vrij.length ? pak(vrij) : pak(e));
    }
    schud(keuzes);
    if (oefen) tip('Oefengolf: hier kost niets een leven. Kies een baan of laat ze vallen.', 3.5);
    if (risico) tip('Let op: in deze golf zit één stof die niet in de reactie staat.', 3.5);
    S.golf = { y: START_Y, snel: false, gevangen: false, oefen, mols: keuzes.map((f, b) => ({ f, b, weg: false, rot: Math.random() * 6, dr: (Math.random() - 0.5) * 0.6 })) };
  }
  function kies(b) {
    if (!S || fase !== 'spel' || S.afgegaan || S.klaar) return;
    b = Math.max(0, Math.min(2, b));
    if (S.golf && !S.golf.gevangen && S.vat.open && S.vat.baan === b) { S.golf.snel = true; return; }
    S.vat.baan = b; S.vat.open = true;
  }
  const stap = d => { if (S) kies((S.vat.open ? S.vat.baan : S.vat.baan) + d); };

  /* ---------- vangen ---------- */
  function vang(m) {
    const R = S.R, li = R.l.indexOf(m.f), ri = R.r.indexOf(m.f), x = m.b * BAAN + BAAN / 2;
    m.weg = true;
    S.puls = 0.35;
    if (li < 0 && ri < 0) {
      const gratis = vg.rustig || (S.golf && S.golf.oefen);
      if (!gratis) S.levens--;
      S.combo = 0; SH.klank('fout');
      S.flits = 0.3; schudder.start(8, 0.3); deel.knal(x, VAT_Y, '#ff4a4a', 26, 220, 0.7, 3);
      zweef(`${mooi(m.f)} hoort er niet bij!`, x, VAT_Y - 70, '#ff8a8a', 22);
      const uitleg = `${mooi(m.f)} staat niet in de reactie. Vang alleen stoffen die in de vergelijking staan.`;
      tip('✗ ' + uitleg + (gratis ? ' Hij telt niet mee.' : ' Leven kwijt.'), 4);
      $('melding').textContent = uitleg + (gratis ? '' : ' Je bent een leven kwijt.');
      if (S.levens <= 0) gameOver();
      return;
    }
    const kant = li >= 0 ? 'l' : 'r', k = li >= 0 ? li : ri;
    if (S.co[kant][k] >= MAXCO) { zweef('Vol!', x, VAT_Y - 70, '#ffe14d', 22); return; }
    const welNodig = nodig().includes(m.f);
    S.co[kant][k]++; S.geschiedenis.push([kant, k]);
    S.vangMarkering = { kant, k, tot: S.t + 0.75 };
    if (welNodig) { S.combo++; S.besteCombo = Math.max(S.besteCombo, S.combo); } else S.combo = 0;
    const pt = 10 + (S.combo >= 2 ? 20 * (S.combo - 1) : 0); S.score += pt;
    SH.klank(welNodig ? 'raak' : 'bijna', Math.min(12, S.combo * 2));
    deel.knal(x, VAT_Y, '#5dff8f', 14, 150, 0.5, 2.5);
    zweef('+1 ' + mooi(m.f) + (S.combo >= 2 ? '  COMBO ×' + S.combo : ''), x, VAT_Y - 70, '#5dff8f', 22);
    $('melding').textContent = 'Gevangen: ' + mooi(m.f) + '. ' + weegTekst();
    if (klopt()) reactieAf();
    else if (!doel()) tip('! Je hebt te veel. Haal het laatste molecuul eruit met ERUIT, of begin opnieuw.', 4);
  }
  function eruit() {
    if (!S || fase !== 'spel' || !S.geschiedenis.length || S.afgegaan) return;
    S.vangMarkering = null;
    const [kant, k] = S.geschiedenis.pop(); S.co[kant][k]--; S.score = Math.max(0, S.score - 50); S.combo = 0; SH.klank('tik');
    const f = S.R[kant][k];
    zweef('−1 ' + mooi(f), S.vat.x, VAT_Y - 70, '#ffe14d', 22);
    $('melding').textContent = 'Eén ' + mooi(f) + ' eruit gehaald. ' + weegTekst();
  }
  function opnieuw() {
    if (!S || fase !== 'spel' || !S.geschiedenis.length || S.afgegaan) return;
    S.vangMarkering = null;
    S.co = { l: S.R.l.map(() => 0), r: S.R.r.map(() => 0) }; S.geschiedenis = []; S.score = Math.max(0, S.score - 100);
    zweef('Opnieuw: alles op 0', W / 2, 470, '#ffe14d', 22);
    $('melding').textContent = 'Opnieuw begonnen. Alle getallen staan weer op 0.';
  }
  function weegTekst() {
    const t = telling();
    return Object.keys(t).map(el => `${el}: links ${t[el][0]}, rechts ${t[el][1]}`).join('; ') + '.';
  }
  function reactieAf() {
    const alle = S.co.l.concat(S.co.r), deler = alle.reduce(ggd);
    const kleinst = deler === 1;
    const bonus = vg.rustig ? 0 : Math.round(Math.max(0, S.tijd)) * 10;
    S.score += 500 + bonus + (kleinst ? 300 : 0); S.gemaakt++; if (kleinst) S.kleinst++;
    S.afgegaan = 2; S.golf = null; S.vat.open = false; schudder.start(6, 0.3); SH.klank('goed');
    if (vg.rustig && !vg.uitleg) { vg.uitleg = true; bewaarVg(); }
    for (let k = 0; k < 4; k++) deel.knal(80 + k * 127, 122, ['#ffe14d', '#3ee8ff', '#ff4fd8', '#5dff8f'][k], 30, 240, 1, 3.5);
    const verg = vergelijking();
    zweef('KLOPT!', W / 2, 560, '#ffe14d', 40);
    zweef(kleinst ? 'Kleinste getallen +300' : 'Het kan met kleinere getallen', W / 2, 610, kleinst ? '#5dff8f' : '#ffb35a', 22);
    $('melding').textContent = 'De reactie klopt: ' + verg + '.' + (kleinst ? '' : ' Deel alle getallen door ' + deler + ' voor de kleinste getallen.');
    info('Klopt!', `${verg} (${S.R.naam}). Links en rechts staan evenveel atomen van elke soort.`, kleinst ? 'Mooi: met de kleinste hele getallen.' : `Deel alles door ${deler}: dan heb je de kleinste getallen.`);
  }
  const vergelijking = () => {
    const kant = (lijst, co) => lijst.map((f, k) => (co[k] > 1 ? co[k] + ' ' : '') + mooi(f)).join(' + ');
    return kant(S.R.l, S.co.l) + ' → ' + kant(S.R.r, S.co.r);
  };
  function volgendeReactie() {
    S.nr++;
    if (S.nr >= S.volgorde.length) return levelKlaar();
    nieuweReactie();
  }

  /* ---------- hulp (de regel boven de banen) ---------- */
  function tip(t, duur) { S.melding = { t, duur }; }
  function hulpTekst() {
    if (S.melding) return { t: S.melding.t, kleur: S.melding.t[0] === '✗' ? '#ff9a9a' : '#ffe14d' };
    if (!vg.rustig) return S.eerste && S.i === 0 && S.nr === 0 ? { t: 'Kies een baan: tik erop of druk 1, 2, 3. Wil je er geen? Laat ze vallen.', kleur: '#b9c3dd' } : null;
    const pre = n => !vg.uitleg ? 'Stap ' + n + '. ' : '';
    const d = doel();
    if (!d) return { t: pre(3) + 'Je hebt te veel. Druk op ERUIT om het laatste molecuul eruit te halen.', kleur: '#ffe14d' };
    const beste = besteKeuze(), vang = beste ? ` Vang ${mooi(beste.f)}: die licht op.` : '';
    if (!S.geschiedenis.length) return { t: pre(1) + 'Kies de baan met het molecuul dat oplicht. Dat heb je nodig.', kleur: '#5dff8f' };
    if (d.m > 1) return { t: 'Je hebt meer dan nodig. Haal er één uit met ERUIT. Of maak alles ' + d.m + ' keer zo groot.', kleur: '#ffe14d' };
    const t = telling(), nd = nodig();
    for (const el of Object.keys(t)) {
      const [a, b] = t[el]; if (a === b) continue;
      const kant = a < b ? 'l' : 'r', f = S.R[kant].find(x => atomen(x)[el] && nd.includes(x)) || nd[0];
      const tekort = `Weegschaal: ${el} is links ${a}, rechts ${b}. ${a < b ? 'Links' : 'Rechts'} mist ${el}`;
      if (!beste || beste.f === f) return { t: pre(2) + tekort + (beste ? `: vang ${mooi(f)}. Die licht op.` : `: wacht op ${mooi(f)}.`), kleur: '#5dff8f' };
      return { t: pre(2) + tekort + `. ${mooi(f)} zit niet in deze golf. ${mooi(beste.f)} heb je ook nodig.`, kleur: '#5dff8f' };
    }
    return nd.length ? { t: pre(2) + (beste ? `Alle rijen zijn gelijk, maar niet elke stof doet al mee.${vang}` : `Alle rijen zijn gelijk, maar ${mooi(nd[0])} doet nog niet mee. Wacht op ${mooi(nd[0])}.`), kleur: '#5dff8f' } : null;
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    deel.update(dt);
    S.flits = Math.max(0, S.flits - dt); S.puls = Math.max(0, S.puls - dt);
    if (S.melding && (S.melding.duur -= dt) <= 0) S.melding = null;
    S.tekst.forEach(t => { t.t -= dt; t.y -= 16 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    const doelX = S.vat.baan * BAAN + BAAN / 2;
    S.vat.x += (doelX - S.vat.x) * Math.min(1, dt * (zacht() ? 60 : 18));
    if (S.afgegaan) { S.afgegaan -= dt; if (S.afgegaan <= 0) { S.afgegaan = 0; volgendeReactie(); } return; }
    if (!S.golf) {   // korte pauze tussen golven: de tijd telt niet
      S.wacht -= dt; if (S.wacht <= 0) nieuweGolf();
      return;
    }
    const G = S.golf;
    if (!G.gevangen && !vg.rustig) {
      S.tijd -= dt;
      if (S.tijd <= 0) {
        S.levens--; schudder.start(8, 0.3); S.golf = null; S.combo = 0; SH.klank('fout');
        info('Te laat', `De reactie had moeten zijn: ${oplossing()}.`, 'Kijk naar de weegschaal: welke rij is nog niet gelijk?');
        if (S.levens <= 0) return gameOver();
        return volgendeReactie();
      }
    }
    G.y += (G.snel || G.gevangen ? 520 : S.v) * dt;
    if (!zacht()) G.mols.forEach(m => { m.rot += m.dr * dt; });
    if (!G.gevangen && G.y >= VANG_Y) {
      G.gevangen = true;
      if (S.vat.open) vang(G.mols[S.vat.baan]);
      S.vat.open = false;
      if (S.klaar || !S.golf) return;
    }
    if (G.y > H + 90) { S.golf = null; S.wacht = vg.rustig ? 1 : 0.6; }
  }
  /* Kleinste coëfficiënten (brute force over 1..9; de reacties zijn klein). */
  function oplossingCo() {
    const n = S.R.l.length + S.R.r.length, co = Array(n).fill(1), bewaar = S.co;
    let best = null, bs = 1e9;
    for (;;) {
      S.co = { l: co.slice(0, S.R.l.length), r: co.slice(S.R.l.length) };
      const sm = co.reduce((a, b) => a + b, 0);
      if (sm < bs && klopt()) { best = co.slice(); bs = sm; }
      let k = 0; while (k < n && co[k] === 9) { co[k] = 1; k++; }
      if (k === n) break;
      co[k]++;
    }
    S.co = bewaar; return best || Array(n).fill(1);
  }
  function oplossing() {
    const bewaar = S.co, co = S.min;
    S.co = { l: co.slice(0, S.R.l.length), r: co.slice(S.R.l.length) };
    const v = vergelijking(); S.co = bewaar; return v;
  }

  /* Modern: tokens tonen de samenstelling, niet de echte molecuulstructuur. */
  function rrPlaat(x, y, w, h, r, vulling, rand) {
    g.beginPath(); g.roundRect(x, y, w, h, r);
    g.fillStyle = vulling; g.fill();
    if (rand) { g.strokeStyle = rand; g.lineWidth = 2; g.stroke(); }
  }
  const rrStippen = new Path2D();
  for (let x = 14; x < W; x += 24) for (let y = BAAN_TOP; y < H; y += 24) rrStippen.rect(x, y, 2, 2);
  function rrDek() {
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#11152d'); grad.addColorStop(.54, '#080f20'); grad.addColorStop(1, '#182139');
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    g.fillStyle = '#283250'; g.fill(rrStippen);
  }
  function rrBaan(x, b, gekozen) {
    const h = H - BAAN_TOP - 10;
    rrPlaat(x + 7, BAAN_TOP, BAAN - 14, h, 13, gekozen ? 'rgba(27,98,126,.38)' : 'rgba(9,17,34,.78)', gekozen ? '#65eeff' : '#263951');
    for (const kant of [x + 15, x + BAAN - 18]) {
      g.fillStyle = gekozen ? '#56dff6' : '#354966';
      for (let y = BAAN_TOP + 44; y < H - 56; y += 31) g.fillRect(kant, y, 3, 10);
    }
    const mid = x + BAAN / 2;
    rrPlaat(mid - 53, 907, 106, 36, 8, gekozen ? '#11566c' : '#15273d', gekozen ? '#65eeff' : '#425774');
    tekst(gekozen ? '↓  ' + (b + 1) : String(b + 1), mid, 932, gekozen ? '#d4fbff' : '#cddbf1', 22);
  }
  function rrToken(m, x, y, licht, gekozen) {
    const telling = Object.entries(atomen(m.f));
    const at = telling.flatMap(([el, n]) => Array(n).fill(el));
    const goud = licht ? '#6dffac' : gekozen ? '#65eeff' : '#6f8eae';
    rrPlaat(x - 69, y - 45, 138, 106, 14, '#0a1527', goud);
    rrPlaat(x - 61, y - 38, 122, 57, 8, '#172942');
    const kol = Math.min(6, at.length), twee = at.length > kol;
    for (let i = 0; i < at.length; i++) {
      const rail = i >= kol ? at.length - kol : kol;
      const dx = ((i % kol) - (rail - 1) / 2) * 19;
      const dy = twee ? (i >= kol ? 1 : -21) : -10;
      const el = at[i], kl = KLEUR[el] || '#c9a7ff';
      g.beginPath(); g.arc(x + dx, y + dy, 9.5, 0, Math.PI * 2);
      g.fillStyle = kl; g.fill(); g.strokeStyle = RAND[el] || '#101827'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = el === 'C' || el === 'N' || el === 'Fe' ? '#fff' : '#131a27';
      g.font = '700 11px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center'; g.fillText(el, x + dx, y + dy + 4);
    }
    tekst(mooi(m.f), x, y + 49, '#fff', 29);
    if (licht) tekst('dit heb je nodig', x, y - 50, '#6dffac', 16);
  }
  function rrVat(vx, open, vat, vloeistof) {
    const y = VAT_Y;
    const gl = g.createLinearGradient(vx - 70, y, vx + 70, y + 84);
    gl.addColorStop(0, '#294760'); gl.addColorStop(.46, '#111b2d'); gl.addColorStop(1, '#304965');
    g.fillStyle = gl; g.fill(vat);
    g.fillStyle = S.afgegaan ? '#ffd664' : open ? '#1fb1d3' : '#3a5774'; g.fill(vloeistof);
    g.strokeStyle = S.afgegaan ? '#ffe180' : open ? '#a7f5ff' : '#96aec7'; g.lineWidth = 3; g.stroke(vat);
    g.strokeStyle = '#627eaa'; g.lineWidth = 2;
    for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(vx + 12, y + 39 + i * 10); g.lineTo(vx + 25 + i * 8, y + 39 + i * 10); g.stroke(); }
    rrPlaat(vx - 29, y - 8, 58, 12, 4, open ? '#142938' : '#405578', open ? '#b9f4ff' : '#8da6c0');
    if (!S.afgegaan) tekst(open ? 'VANGT' : 'KIES BAAN', vx, y + 67, '#fff', 16);
  }
  function rrGeslaagd() {
    rrPlaat(72, 462, W - 144, 154, 19, '#122734', '#6dffac');
    tekst('✓  REACTIE KLOPT', W / 2, 522, '#8bffc5', 37);
    tekst('Elke atoomsoort in balans', W / 2, 554, '#e8f9ff', 21);
    tekst(S.co.l.concat(S.co.r).reduce(ggd) === 1 ? 'Kleinste getallen  +300' : 'Het kan met kleinere getallen', W / 2, 588, '#ffdc85', 21);
  }

  /* ---------- tekenen ---------- */
  function molecuul(f, x, y, rot) {
    const a = atomen(f), lijst = [];
    for (const el in a) for (let k = 0; k < a[el]; k++) lijst.push(el);
    const n = lijst.length, r0 = n === 1 ? 0 : 9 + n * 2.2, s = Math.min(2.6, 64 / (r0 + 10));
    const plek = k => { const h = rot + k / n * Math.PI * 2; return [x + Math.cos(h) * r0 * s, y + Math.sin(h) * r0 * s]; };
    if (n > 1) lijst.forEach((el, k) => {
      const [ax, ay] = plek(k);
      g.strokeStyle = M.isRetro() ? '#5f574f' : 'rgba(200,210,235,.6)'; g.lineWidth = 3 * s; g.beginPath(); g.moveTo(x, y); g.lineTo(ax, ay); g.stroke();
    });
    lijst.forEach((el, k) => {
      const [ax, ay] = plek(k), r = (el === 'H' ? 7 : 10) * s;
      if (RAND[el]) { g.fillStyle = RAND[el]; g.beginPath(); g.arc(ax, ay, r + 2, 0, 7); g.fill(); }
      M.bol(g, ax, ay, r, KLEUR[el] || '#c9a7ff');
    });
  }
  function vergelijkingTekenen() {
    g.fillStyle = M.isRetro() ? '#1d2b53' : 'rgba(15,12,40,.88)'; g.beginPath(); g.roundRect(12, 72, W - 24, 100, 12); g.fill();
    g.strokeStyle = S.afgegaan ? '#ffe14d' : 'rgba(179,140,255,.6)'; g.lineWidth = 2; g.stroke();
    if (S.afgegaan) M.gloed(g, W / 2, 122, 220, '#ffe14d', 0.25);
    const delen = [];
    S.R.l.forEach((f, k) => { if (k) delen.push(['+']); delen.push([f, 'l', k]); });
    delen.push(['→']);
    S.R.r.forEach((f, k) => { if (k) delen.push(['+']); delen.push([f, 'r', k]); });
    let fs = 36, breed, totaal;
    for (; fs > 18; fs -= 2) {   // lettergrootte zo kiezen dat de hele vergelijking past
      g.font = `700 ${fs}px "Atkinson Hyperlegible", sans-serif`;
      breed = d => d.length === 1 ? g.measureText(d[0]).width + fs * 0.5 : fs * 1.35 + 6 + g.measureText(mooi(d[0])).width + 4;
      totaal = delen.reduce((s, d) => s + breed(d), 0);
      if (totaal <= W - 44) break;
    }
    let x = W / 2 - totaal / 2; const y = 122, bw = fs * 1.35, bh = fs * 1.4;
    g.textBaseline = 'middle'; g.textAlign = 'left';
    for (const d of delen) {
      if (d.length === 1) { g.fillStyle = '#b9c3dd'; g.fillText(d[0], x + fs * 0.25, y); x += breed(d); continue; }
      const co = S.co[d[1]][d[2]];
      M.blok(g, x, y - bh / 2, bw, bh, co ? '#3a2f00' : '#3a0d14', 8);
      const gemarkeerd = !M.isRetro() && S.vangMarkering && S.t < S.vangMarkering.tot &&
        S.vangMarkering.kant === d[1] && S.vangMarkering.k === d[2];
      if (gemarkeerd) rrPlaat(x, y - bh / 2, bw, bh, 8, '#214b43', '#6dffac');
      g.fillStyle = gemarkeerd ? '#a8ffd5' : co ? '#ffe14d' : '#ff8a8a'; g.textAlign = 'center'; g.fillText(co || '?', x + bw / 2, y + 1); g.textAlign = 'left';
      g.fillStyle = '#ecf3ff'; g.fillText(mooi(d[0]), x + bw + 6, y);
      x += breed(d);
    }
    g.textBaseline = 'alphabetic';
  }
  /* Weegschaal: per atoomsoort links en rechts de atomen als bolletjes. Wat aan de kleine kant ontbreekt, staat er als open rondje. */
  function weegschaal() {
    const t = telling(), soorten = Object.keys(t), y0 = 182, rij = 50, hoog = 30 + soorten.length * rij;
    g.fillStyle = M.isRetro() ? '#1d2b53' : 'rgba(15,12,40,.82)'; g.beginPath(); g.roundRect(12, y0, W - 24, hoog, 12); g.fill();
    g.strokeStyle = 'rgba(179,140,255,.4)'; g.lineWidth = 1.5; g.stroke();
    g.font = '700 14px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#b9c3dd'; g.textBaseline = 'middle';
    g.textAlign = 'left'; g.fillText('LINKS', 24, y0 + 16);
    g.textAlign = 'right'; g.fillText('RECHTS', W - 24, y0 + 16);
    g.textAlign = 'center'; g.fillText('✓ gelijk  ·  > links meer  ·  < rechts meer', W / 2, y0 + 16);
    soorten.forEach((el, k) => {
      const [a, b] = t[el], y = y0 + 30 + k * rij + rij / 2, ok = a === b && a > 0, leeg = a === 0 && b === 0;
      g.fillStyle = ok ? 'rgba(93,255,143,.12)' : leeg ? 'rgba(255,255,255,.04)' : 'rgba(255,179,90,.13)';
      g.beginPath(); g.roundRect(20, y - rij / 2 + 3, W - 40, rij - 6, 8); g.fill();
      // midden: atoomsoort en teken
      const kl = ok ? '#5dff8f' : leeg ? '#8f9ab5' : '#ffb35a';
      g.fillStyle = '#ecf3ff'; g.font = '700 18px "Atkinson Hyperlegible", sans-serif'; g.fillText(el, W / 2, y - 10);
      g.fillStyle = kl; g.font = '700 20px "Atkinson Hyperlegible", sans-serif'; g.fillText(ok ? '✓' : leeg ? '–' : a > b ? '>' : '<', W / 2, y + 12);
      // aantallen buiten
      g.font = '700 20px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = kl;
      g.fillText(String(a), 38, y); g.fillText(String(b), W - 38, y);
      bolletjes(a, Math.max(a, b), el, W / 2 - 36, y, -1);
      bolletjes(b, Math.max(a, b), el, W / 2 + 36, y, 1);
    });
    g.textBaseline = 'alphabetic';
    return y0 + hoog;
  }
  function bolletjes(n, max, el, x0, y, rich) {
    const per = 12, stapX = 15, r = 6, kleur = el === 'C' ? '#8a92a3' : KLEUR[el] || '#c9a7ff', grens = per * 2;   // C iets lichter: zichtbaar op de donkere achtergrond
    const toon = Math.min(max, grens);
    for (let i = 0; i < toon; i++) {
      const kol = i % per, rij = (i / per) | 0, x = x0 + rich * (kol * stapX + r + 1), yy = y + (rij ? 8 : -8) * (max > per ? 1 : 0);
      if (i < n) {
        if (RAND[el]) { g.fillStyle = '#e6eaf2'; g.beginPath(); g.arc(x, yy, r + 1.5, 0, 7); g.fill(); }
        g.fillStyle = kleur; g.beginPath(); g.arc(x, yy, r, 0, 7); g.fill();
      } else {   // ontbreekt: open rondje
        g.strokeStyle = '#ffb35a'; g.lineWidth = 2; g.beginPath(); g.arc(x, yy, r - 1, 0, 7); g.stroke();
      }
    }
    if (max > grens) { g.font = '700 13px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#ecf3ff'; g.fillText('+', x0 + rich * (per * stapX + 6), y); }
  }
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schudder.toepassen(g, dt || 0);
    const modern = !M.isRetro();
    if (modern) rrDek();
    else M.achtergrond(g, W, H, S.t, '#0d0a26', '#05030f', '#ff9b3d');
    vergelijkingTekenen();
    weegschaal();
    // hulpregel
    const hulp = hulpTekst();
    if (hulp && (!modern || !S.afgegaan)) regels(hulp.t, W / 2, 378, hulp.kleur, 17, W - 36, 21);
    // banen
    for (let b = 0; b < 3; b++) {
      const x = b * BAAN, gekozen = S.vat.open && S.vat.baan === b;
      if (modern) { rrBaan(x, b, gekozen); continue; }
      g.fillStyle = gekozen ? 'rgba(62,232,255,.10)' : 'rgba(255,255,255,.025)';
      g.fillRect(x + 4, BAAN_TOP, BAAN - 8, H - BAAN_TOP - 8);
      if (gekozen) { g.strokeStyle = 'rgba(62,232,255,.55)'; g.lineWidth = 2; g.strokeRect(x + 5, BAAN_TOP + 1, BAAN - 10, H - BAAN_TOP - 10); }
      g.font = '700 18px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center'; g.fillStyle = gekozen ? '#3ee8ff' : '#8f9ab5';
      g.fillText(String(b + 1), x + BAAN / 2, 930);
    }
    // landingsmarkering: hier komt het molecuul in je vat
    if (S.vat.open && S.golf && !S.golf.gevangen) {
      const lx = S.vat.baan * BAAN + BAAN / 2;
      g.strokeStyle = '#3ee8ff'; g.lineWidth = 3; g.setLineDash([12, 8]);
      g.beginPath(); g.moveTo(lx - 70, VANG_Y); g.lineTo(lx + 70, VANG_Y); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#3ee8ff'; g.beginPath(); g.moveTo(lx, VANG_Y + 2); g.lineTo(lx - 10, VANG_Y - 14); g.lineTo(lx + 10, VANG_Y - 14); g.fill();
    }
    if (S.golf && S.golf.oefen && !S.golf.gevangen) tekst('OEFENGOLF', W / 2, BAAN_TOP + 26, '#5dff8f', 18);
    // golf
    const G = S.golf, beste = vg.rustig ? besteKeuze() : null;
    if (G) for (const m of G.mols) {
      if (m.weg) continue;
      const x = m.b * BAAN + BAAN / 2, y = G.y;
      g.globalAlpha = G.gevangen ? Math.max(0, 1 - (G.y - VANG_Y) / 120) : 1;
      const licht = m === beste;
      if (modern) {
        rrToken(m, x, y, licht, S.vat.open && S.vat.baan === m.b);
        g.globalAlpha = 1;
        continue;
      }
      if (licht) {
        M.gloed(g, x, y, 110, '#5dff8f', 0.45);
        g.strokeStyle = '#5dff8f'; g.lineWidth = 4; g.setLineDash([10, 6]); g.beginPath(); g.roundRect(x - 82, y - 78, 164, 168, 14); g.stroke(); g.setLineDash([]);
        tekst('dit heb je nodig', x, y - 84, '#5dff8f', 16);
      } else M.gloed(g, x, y, 70, '#8fb3ff', 0.22);
      molecuul(m.f, x, y, m.rot);
      tekst(mooi(m.f), x, y + 80, '#ecf3ff', 32);
      g.globalAlpha = 1;
    }
    // reactievat (erlenmeyer)
    const vx = S.vat.x, open = S.vat.open, lijn = open ? '#bff6ff' : '#8f9ab5', ps = 1 + (zacht() ? 0 : S.puls * 0.35);
    g.save(); g.translate(vx, VAT_Y + 84); g.scale(ps, ps); g.translate(-vx, -(VAT_Y + 84));
    M.gloed(g, vx, VAT_Y + 40, 90, S.afgegaan ? '#ffe14d' : open ? '#3ee8ff' : '#556', 0.35);
    const vat = new Path2D();
    vat.moveTo(vx - 20, VAT_Y); vat.lineTo(vx - 20, VAT_Y + 24); vat.lineTo(vx - 66, VAT_Y + 84); vat.lineTo(vx + 66, VAT_Y + 84); vat.lineTo(vx + 20, VAT_Y + 24); vat.lineTo(vx + 20, VAT_Y);
    if (!modern) { g.fillStyle = M.isRetro() ? '#1d2b53' : 'rgba(62,232,255,.12)'; g.fill(vat); }
    const vloei = new Path2D(); vloei.moveTo(vx - 46, VAT_Y + 58); vloei.lineTo(vx - 66, VAT_Y + 84); vloei.lineTo(vx + 66, VAT_Y + 84); vloei.lineTo(vx + 46, VAT_Y + 58); vloei.closePath();
    if (modern) rrVat(vx, open, vat, vloei);
    else {
    g.fillStyle = S.afgegaan ? '#ffe14d' : open ? '#3ee8ff' : '#6b7390'; g.globalAlpha = 0.5; g.fill(vloei); g.globalAlpha = 1;
    M.neon(g, vat, lijn, 3);
    if (!open && !S.afgegaan) {   // dicht: nog geen baan gekozen
      g.fillStyle = '#8f9ab5'; g.fillRect(vx - 28, VAT_Y - 8, 56, 8);
      tekst('kies een baan', vx, VAT_Y + 50, '#ecf3ff', 15);
    }
    }
    g.restore();
    if (S.combo >= 2) tekst('COMBO ×' + S.combo, W - 80, BAAN_TOP + 26, '#ffe14d', 18);
    deel.teken(g);
    if (modern && S.afgegaan) rrGeslaagd();
    else for (const tx of S.tekst) { g.globalAlpha = Math.min(1, tx.t * 1.5); tekst(tx.tekst, Math.max(130, Math.min(W - 130, tx.x)), tx.y, tx.kleur, tx.px); }
    g.globalAlpha = 1;
    M.vignet(g, W, H, modern ? 0.16 : 0.4);
    g.restore();
    if (S.flits > 0) { g.fillStyle = `rgba(255,60,60,${S.flits * 0.5})`; g.fillRect(0, 0, W, H); }
    // balk
    g.fillStyle = 'rgba(7,6,15,.94)'; g.fillRect(0, 0, W, 44);
    g.textAlign = 'left'; g.font = '11px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(`${S.L.naam.toUpperCase()} ${S.nr + 1}/${S.volgorde.length}`, 10, 28);
    g.fillStyle = '#ecf3ff'; g.textAlign = 'right'; g.fillText(String(S.score).padStart(6, '0'), W - 64, 28);
    g.fillStyle = '#ff6b9a'; g.fillText('♥' + S.levens, W - 10, 28);
    // tijdbalk
    g.fillStyle = 'rgba(255,255,255,.1)'; g.beginPath(); g.roundRect(12, 50, W - 24, 16, 8); g.fill();
    if (vg.rustig) {
      g.font = '700 12px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center'; g.fillStyle = '#b9c3dd'; g.fillText('RUSTIG: GEEN TIJDSLIMIET', W / 2, 62);
    } else {
      const f = Math.max(0, S.tijd / S.tijd0), laag = f < 0.25;
      g.fillStyle = laag ? '#ff6b6b' : '#5dff8f'; g.beginPath(); g.roundRect(12, 50, Math.max(16, (W - 24) * f), 16, 8); g.fill();
      g.font = '700 12px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center'; g.fillStyle = '#07060f';
      g.fillText('TIJD ' + Math.ceil(Math.max(0, S.tijd)) + ' s' + (S.golf ? '' : ' (pauze)'), W / 2, 62);
    }
    M.naTeken(c);
  }
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px "Atkinson Hyperlegible", sans-serif';
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }
  function regels(t, x, y, kl, px, max, lh) {   // tekst over hooguit twee regels
    g.font = '700 ' + px + 'px "Atkinson Hyperlegible", sans-serif';
    const woorden = t.split(' '), lijnen = ['']; let i = 0;
    for (const w of woorden) { const proef = lijnen[i] ? lijnen[i] + ' ' + w : w; if (g.measureText(proef).width > max && lijnen[i]) lijnen[++i] = w; else lijnen[i] = proef; }
    const y0 = y - (lijnen.length - 1) * lh / 2;
    lijnen.slice(0, 2).forEach((l, k) => tekst(l, x, y0 + k * lh, kl, px));
  }
  const zweef = (t, x, y, kl, px) => S.tekst.push({ tekst: t, x, y, kleur: kl, px: px || 16, t: 1.8 });

  /* ---------- einde ---------- */
  function levelKlaar() {
    S.klaar = true;
    const sterren = vg.rustig ? 1 : 1 + (S.levens >= 3 ? 1 : 0) + (S.kleinst === S.gemaakt ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    SH.klank('record'); eind('LEVEL GEHAALD!', `${S.gemaakt} reacties kloppend gemaakt, ${S.kleinst} met de kleinste getallen. Langste combo: ${S.besteCombo}. Score: ${S.score}.`, sterren, true);
  }
  function gameOver() {
    if (vg.vragen && !S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('REACTIE MISLUKT', `Je maakte ${S.gemaakt} reacties kloppend. Langste combo: ${S.besteCombo}. Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekstE, sterren, gehaald) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = vg.rustig ? 'Rustige instap: maximaal 1 ster.' : 'Sterren: gehaald · geen leven kwijt · alles met de kleinste getallen.';
    $('volgende').hidden = !(gehaald && S.i + 1 < LEVELS.length);
    S.eindScore = S.score; $('eindRecord').hidden = !(S.score > 0 && SH.isRecord('reactie-rush', S.score));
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
    $('vraagSla').onclick = () => { S.klaar = true; eind('REACTIE MISLUKT', `Score: ${S.score}.`, 0, false); };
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
  function info(kop, tekstI, tipI) {
    const liggend = !!(window.matchMedia && matchMedia('(max-height: 500px) and (pointer: coarse)').matches);
    $('info').innerHTML = '<b>' + kop.toUpperCase() + '</b>' + tekstI + (tipI ? '<span class="tip">▶ ' + tipI + '</span>' : '') +
      (liggend ? '<span class="tip">▶ Houd je telefoon rechtop: dan is het speelveld groter.</span>' : '');
    $('melding').textContent = kop + '. ' + tekstI; pas();
  }
  function vulMenu() {
    $('rustig').setAttribute('aria-pressed', String(vg.rustig)); $('vragen').setAttribute('aria-pressed', String(!!vg.vragen));
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('reactie-rush');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.groot(); vg.level = Math.min(i, LEVELS.length - 1); bewaarVg(); nieuwLevel(vg.level); toon('spel'); SH.klank('start'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    if (fase === 'spel') {
      const k = e.key;
      if (k === 'ArrowLeft' || k === 'a') { stap(-1); e.preventDefault(); }
      else if (k === 'ArrowRight' || k === 'd') { stap(1); e.preventDefault(); }
      else if (k === '1' || k === '2' || k === '3') { kies(+k - 1); e.preventDefault(); }
      else if (k === 'ArrowUp' || k === ' ' || k === 'Enter' || k === 'w') { if (S) kies(S.vat.baan); e.preventDefault(); }
      else if (k === 'ArrowDown' || k === 'Backspace' || k === 's') { e.preventDefault(); eruit(); }
      else if (k === 'r' || k === 'R') { e.preventDefault(); opnieuw(); }
    }
    else if (fase === 'eind' && (e.key === 'r' || e.key === 'R') && S) { start(S.i); return; }
    if (e.key === 'p' || e.key === 'P') pauze();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  c.addEventListener('pointerdown', e => {
    if (!S || fase !== 'spel') return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (y >= BAAN_TOP - 20) kies(Math.floor(x / BAAN));
  });
  $('knopActie').addEventListener('click', eruit);
  $('knopOpnieuw').addEventListener('click', opnieuw);
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('vragen').onclick = () => { vg.vragen = !vg.vragen; bewaarVg(); vulMenu(); };
  SH.geluidKnop($('geluid'));
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('reactie-rush', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  const test = location.hash === '#test' ? { S: () => S, kies, eruit, opnieuw, nodig, tempo: 1, fase: () => fase, gameOver: () => gameOver() } : null;
  if (test) window.__RR = test;
  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.05, (nu - vorige) / 1000 || 0) * (test ? test.tempo : 1); vorige = nu;
    if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
    if (S) teken(dt); else { g.fillStyle = '#05030f'; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(lus);
  }
  /* Breed scherm (laptop, digibord): uitleg naast het staande veld, dus niet van de hoogte aftrekken. */
  const naast = () => !!(window.matchMedia && matchMedia('(min-width: 760px) and (min-height: 501px) and (min-aspect-ratio: 1/1)').matches);
  function pas() {
    const inf = $('info'); inf.style.maxHeight = '';
    SH.pasAan(c, W, H, naast() ? { offsetHeight: 1 } : inf, $('bediening'));
    // Smal en rechtop: het veld is zo breed als het scherm. Past de uitleg er dan niet meer onder, dan scrollt die zelf.
    if (!naast() && !document.body.classList.contains('vol') && !(window.matchMedia && matchMedia('(max-height: 500px)').matches)) {
      const vrij = (document.documentElement.clientHeight || innerHeight) - c.offsetHeight - $('bediening').offsetHeight - 6;
      if (inf.offsetHeight > vrij) { inf.style.maxHeight = Math.max(48, vrij) + 'px'; inf.style.overflowY = 'auto'; SH.pasAan(c, W, H, inf, $('bediening')); }
    }
  }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
})();
