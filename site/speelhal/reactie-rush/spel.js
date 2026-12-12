/* Reactie Rush — verborgen arcadespel in de Speelhal van Oefenlab.
   Bovenin staat een reactie zonder coëfficiënten. Vang de juiste moleculen met het reactievat:
   elk gevangen molecuul verhoogt de coëfficiënt van die stof met 1. De reactie gaat af zodra
   links en rechts van elke atoomsoort evenveel atomen staan (massabehoud). Een molecuul dat niet
   bij de reactie hoort, kost een leven.
   Alleen localStorage (prefix reactierush_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.RR_VRAGEN || [];
  const W = 960, H = 540, VAT_Y = 488, MAXCO = 9;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'reactierush_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);

  /* ---------- formules ---------- */
  function atomen(f) {   // "Fe2O3" → { Fe: 2, O: 3 }
    const a = {}; f.replace(/([A-Z][a-z]?)(\d*)/g, (_, el, n) => { a[el] = (a[el] || 0) + (n ? +n : 1); });
    return a;
  }
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const mooi = f => f.replace(/\d/g, d => SUB[d]);
  const KLEUR = { H: '#f2f5fb', O: '#ff4a4a', C: '#3a3f4b', N: '#4a7cff', Cl: '#3fcf55', Na: '#a46bf2', Mg: '#e3d9a6', Fe: '#d8743a', Al: '#c9ced8', S: '#ffd84a', K: '#c18cff' };
  const RAND = { C: '#9aa3b2' };

  const LEVELS = [
    { naam: 'Vormingsreacties', uitleg: 'Eenvoudige reacties waarbij uit elementen één nieuwe stof ontstaat. Let op: waterstof, zuurstof, stikstof en chloor bestaan als twee-atomige moleculen (H₂, O₂, N₂, Cl₂).',
      tijd: 45, val: 95, reacties: [
        { l: ['H2', 'O2'], r: ['H2O'], nep: ['H2O2', 'O3', 'OH'], naam: 'vorming van water' },
        { l: ['N2', 'H2'], r: ['NH3'], nep: ['NH2', 'N2H4', 'H'], naam: 'vorming van ammoniak' },
        { l: ['H2', 'Cl2'], r: ['HCl'], nep: ['Cl', 'H2Cl', 'ClO'], naam: 'vorming van waterstofchloride' },
        { l: ['Mg', 'O2'], r: ['MgO'], nep: ['MgO2', 'O', 'Mg2O'], naam: 'verbranding van magnesium' },
        { l: ['Na', 'Cl2'], r: ['NaCl'], nep: ['NaCl2', 'Na2Cl', 'Cl'], naam: 'vorming van natriumchloride' }
      ] },
    { naam: 'Verbrandingen', uitleg: 'Bij de volledige verbranding van een koolwaterstof ontstaan koolstofdioxide en water. Maak eerst C kloppend, dan H, en pas daarna O.',
      tijd: 50, val: 105, reacties: [
        { l: ['CH4', 'O2'], r: ['CO2', 'H2O'], nep: ['CO', 'H2O2', 'C'], naam: 'verbranding van methaan' },
        { l: ['C', 'O2'], r: ['CO'], nep: ['CO2', 'O3', 'C2O'], naam: 'onvolledige verbranding van koolstof' },
        { l: ['H2S', 'O2'], r: ['SO2', 'H2O'], nep: ['S', 'SO3', 'H2'], naam: 'verbranding van waterstofsulfide' },
        { l: ['C3H8', 'O2'], r: ['CO2', 'H2O'], nep: ['CO', 'C2H6', 'H2O2'], naam: 'verbranding van propaan' },
        { l: ['C2H6O', 'O2'], r: ['CO2', 'H2O'], nep: ['CO', 'CH4', 'O3'], naam: 'verbranding van ethanol' }
      ] },
    { naam: 'Metalen en ontleden', uitleg: 'Metalen reageren met zuurstof tot metaaloxiden. Bij een ontleding valt één stof uiteen in meerdere stoffen.',
      tijd: 55, val: 115, reacties: [
        { l: ['Fe', 'O2'], r: ['Fe2O3'], nep: ['FeO2', 'Fe3O2', 'O'], naam: 'roesten van ijzer' },
        { l: ['Al', 'O2'], r: ['Al2O3'], nep: ['AlO', 'Al3O2', 'O3'], naam: 'oxidatie van aluminium' },
        { l: ['H2O2'], r: ['H2O', 'O2'], nep: ['H2', 'O3', 'OH'], naam: 'ontleding van waterstofperoxide' },
        { l: ['Al', 'Cl2'], r: ['AlCl3'], nep: ['AlCl', 'Al2Cl', 'Cl'], naam: 'vorming van aluminiumchloride' },
        { l: ['Fe2O3', 'CO'], r: ['Fe', 'CO2'], nep: ['FeO', 'C', 'O2'], naam: 'ijzer maken in de hoogoven' }
      ] }
  ];

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud();

  function nieuwLevel(i) {
    const L = LEVELS[i];
    S = { i, L, t: 0, score: 0, levens: 3, nr: 0, volgorde: L.reacties.map((_, k) => k).sort(() => Math.random() - 0.5),
      vallend: [], tekst: [], vat: { x: W / 2, doel: W / 2 }, klok: 0, herkansing: false, klaar: false, flits: 0, gemaakt: 0, kleinst: 0 };
    nieuweReactie();
    info(L.naam, L.uitleg, 'Vang moleculen met je reactievat. ↓ haalt het laatste molecuul er weer uit.');
  }
  function nieuweReactie() {
    const R = S.L.reacties[S.volgorde[S.nr]];
    S.R = R; S.co = { l: R.l.map(() => 0), r: R.r.map(() => 0) }; S.geschiedenis = [];
    S.min = oplossingCo(); S.tijd = 18 + 4 * S.min.reduce((a, b) => a + b, 0) + (S.L.tijd - 45); S.vallend = []; S.klok = 0.3; S.afgegaan = 0;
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

  /* ---------- vangen ---------- */
  function vang(m) {
    const R = S.R, li = R.l.indexOf(m.f), ri = R.r.indexOf(m.f);
    if (li < 0 && ri < 0) {
      if (!vg.rustig) S.levens--;
      S.flits = 0.3; schud.start(8, 0.3); deel.knal(m.x, m.y, '#ff4a4a', 26, 220, 0.7, 3);
      zweef(`${mooi(m.f)} hoort niet bij deze reactie!`, m.x, VAT_Y - 60, '#ff8a8a', 18);
      $('melding').textContent = mooi(m.f) + ' hoort niet bij deze reactie.' + (vg.rustig ? '' : ' Leven kwijt.');
      if (S.levens <= 0) return gameOver();
      return;
    }
    const kant = li >= 0 ? 'l' : 'r', k = li >= 0 ? li : ri;
    if (S.co[kant][k] >= MAXCO) { zweef('Vol!', m.x, VAT_Y - 60, '#ffe14d', 18); return; }
    S.co[kant][k]++; S.geschiedenis.push([kant, k]); S.score += 10;
    deel.knal(m.x, VAT_Y - 10, '#5dff8f', 12, 140, 0.5, 2.5);
    zweef('+1 ' + mooi(m.f), m.x, VAT_Y - 50, '#5dff8f', 16);
    if (klopt()) reactieAf();
  }
  function eruit() {
    if (!S || fase !== 'spel' || !S.geschiedenis.length || S.afgegaan) return;
    const [kant, k] = S.geschiedenis.pop(); S.co[kant][k]--; S.score = Math.max(0, S.score - 50);
    const f = S.R[kant][k];
    zweef('−1 ' + mooi(f), S.vat.x, VAT_Y - 50, '#ffe14d', 16);
    $('melding').textContent = 'Eén ' + mooi(f) + ' eruit gehaald.';
  }
  function reactieAf() {
    const alle = S.co.l.concat(S.co.r), deler = alle.reduce(ggd);
    const kleinst = deler === 1;
    const bonus = vg.rustig ? 0 : Math.round(S.tijd) * 10;
    S.score += 500 + bonus + (kleinst ? 300 : 0); S.gemaakt++; if (kleinst) S.kleinst++;
    S.afgegaan = 1.8; schud.start(6, 0.3);
    for (let k = 0; k < 4; k++) deel.knal(200 + k * 180, 90, ['#ffe14d', '#3ee8ff', '#ff4fd8', '#5dff8f'][k], 30, 260, 1, 3.5);
    const verg = vergelijking();
    zweef(kleinst ? 'KLOPT! Kleinste getallen +300' : 'KLOPT! (maar het kan met kleinere getallen)', W / 2, 250, '#ffe14d', 24);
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

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    deel.update(dt);
    S.flits = Math.max(0, S.flits - dt);
    S.tekst.forEach(t => { t.t -= dt; t.y -= 16 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
    // vat
    if (toets.l) S.vat.doel -= 560 * dt;
    if (toets.r) S.vat.doel += 560 * dt;
    S.vat.doel = Math.max(60, Math.min(W - 60, S.vat.doel));
    S.vat.x += (S.vat.doel - S.vat.x) * Math.min(1, dt * 16);
    if (S.afgegaan) { S.afgegaan -= dt; if (S.afgegaan <= 0) { S.afgegaan = 0; volgendeReactie(); } return; }
    if (!vg.rustig) {
      S.tijd -= dt;
      if (S.tijd <= 0) {
        S.levens--; schud.start(8, 0.3);
        info('Te laat', `De reactie had moeten zijn: ${oplossing()}.`, 'Tel per atoomsoort hoeveel er links en rechts staan.');
        if (S.levens <= 0) return gameOver();
        return volgendeReactie();
      }
    }
    // nieuwe moleculen: vooral stoffen die nog nodig zijn, soms een verkeerde
    S.klok -= dt;
    if (S.klok <= 0) {
      S.klok = (vg.rustig ? 1.5 : 1.05) * (0.8 + Math.random() * 0.5) - S.i * 0.08;
      const R = S.R, echt = R.l.concat(R.r), nu = S.co.l.concat(S.co.r);
      // stoffen die nog nodig zijn vallen vaker (gewicht 3), de rest blijft ook komen: je moet zelf kiezen
      const gew = echt.map((_, k) => nu[k] < S.min[k] ? 3 : 1), som = gew.reduce((a, b) => a + b, 0);
      let r = Math.random() * som, k = 0; while ((r -= gew[k]) > 0) k++;
      const f = Math.random() < (vg.rustig ? 0.15 : 0.25) ? R.nep[(Math.random() * R.nep.length) | 0] : echt[Math.min(k, echt.length - 1)];
      S.vallend.push({ f, x: 60 + Math.random() * (W - 120), y: 200, v: (vg.rustig ? 0.65 : 1) * S.L.val * (0.85 + Math.random() * 0.3), rot: Math.random() * 6, dr: (Math.random() - 0.5) * 1.2 });
    }
    for (const m of S.vallend) {
      m.y += m.v * dt; m.rot += m.dr * dt;
      if (!m.weg && m.y > VAT_Y - 22 && m.y < VAT_Y + 14 && Math.abs(m.x - S.vat.x) < 58) { m.weg = true; vang(m); if (S.klaar) return; }
    }
    S.vallend = S.vallend.filter(m => !m.weg && m.y < H + 30);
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

  /* ---------- tekenen ---------- */
  function molecuul(f, x, y, rot, s) {
    const a = atomen(f), lijst = [];
    for (const el in a) for (let k = 0; k < a[el]; k++) lijst.push(el);
    const n = lijst.length, r0 = n === 1 ? 0 : 9 + n * 2.2;
    lijst.forEach((el, k) => {
      const hoek = rot + k / n * Math.PI * 2, ax = x + Math.cos(hoek) * r0 * s, ay = y + Math.sin(hoek) * r0 * s;
      if (n > 1) { g.strokeStyle = M.isRetro() ? '#5f574f' : 'rgba(200,210,235,.6)'; g.lineWidth = 3 * s; g.beginPath(); g.moveTo(x, y); g.lineTo(ax, ay); g.stroke(); }
    });
    lijst.forEach((el, k) => {
      const hoek = rot + k / n * Math.PI * 2, ax = x + Math.cos(hoek) * r0 * s, ay = y + Math.sin(hoek) * r0 * s;
      const r = (el === 'H' ? 7 : 10) * s;
      if (RAND[el]) { g.fillStyle = RAND[el]; g.beginPath(); g.arc(ax, ay, r + 1.5, 0, 7); g.fill(); }
      M.bol(g, ax, ay, r, KLEUR[el] || '#c9a7ff');
    });
  }
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); schud.toepassen(g, dt || 0);
    M.achtergrond(g, W, H, S.t, '#0d0a26', '#05030f', '#ff9b3d');
    // vergelijking
    g.fillStyle = M.isRetro() ? '#1d2b53' : 'rgba(15,12,40,.85)'; g.beginPath(); g.roundRect(20, 50, W - 40, 96, 12); g.fill();
    g.strokeStyle = S.afgegaan ? '#ffe14d' : 'rgba(179,140,255,.6)'; g.lineWidth = 2; g.stroke();
    if (S.afgegaan) M.gloed(g, W / 2, 98, 300, '#ffe14d', 0.25);
    const delen = [];
    S.R.l.forEach((f, k) => { if (k) delen.push(['+']); delen.push([f, 'l', k]); });
    delen.push(['→']);
    S.R.r.forEach((f, k) => { if (k) delen.push(['+']); delen.push([f, 'r', k]); });
    g.font = '700 30px "Atkinson Hyperlegible", sans-serif';
    const breed = d => d.length === 1 ? g.measureText(d[0]).width + 26 : 76 + g.measureText(mooi(d[0])).width;
    let x = W / 2 - delen.reduce((s, d) => s + breed(d), 0) / 2;
    g.textBaseline = 'middle'; g.textAlign = 'left';
    for (const d of delen) {
      if (d.length === 1) { g.fillStyle = '#b9c3dd'; g.fillText(d[0], x + 13, 98); x += breed(d); continue; }
      const co = S.co[d[1]][d[2]];
      g.fillStyle = co ? '#ffe14d' : '#ff8a8a'; g.font = '700 30px "Atkinson Hyperlegible", sans-serif';
      M.blok(g, x, 76, 46, 44, co ? '#3a2f00' : '#3a0d14', 8);
      g.fillStyle = co ? '#ffe14d' : '#ff8a8a'; g.textAlign = 'center'; g.fillText(co || '?', x + 23, 99); g.textAlign = 'left';
      g.fillStyle = '#ecf3ff'; g.fillText(mooi(d[0]), x + 54, 98);
      x += breed(d);
    }
    // atoomtelling
    const t = telling(), soorten = Object.keys(t);
    const bw = 250, bx0 = W / 2 - soorten.length * bw / 2;
    g.font = '700 16px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center';
    soorten.forEach((el, k) => {
      const [a, b] = t[el], ok = a === b && a > 0, bx = bx0 + k * bw + bw / 2;
      g.fillStyle = ok ? '#5dff8f' : a === 0 && b === 0 ? '#8f9ab5' : '#ffb35a';
      g.fillText(`${el}: ${a} links · ${b} rechts ${ok ? '✓' : ''}`, bx, 164);
    });
    g.textBaseline = 'alphabetic';
    // vallende moleculen
    for (const m of S.vallend) {
      const hoort = S.R.l.includes(m.f) || S.R.r.includes(m.f);
      M.gloed(g, m.x, m.y, 40, '#8fb3ff', 0.25);
      molecuul(m.f, m.x, m.y, m.rot, 1);
      g.font = '700 16px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center';
      g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(mooi(m.f), m.x, m.y + 34); g.fillStyle = '#ecf3ff'; g.fillText(mooi(m.f), m.x, m.y + 34);
      void hoort;
    }
    // reactievat (erlenmeyer)
    const vx = S.vat.x;
    M.gloed(g, vx, VAT_Y + 10, 80, S.afgegaan ? '#ffe14d' : '#3ee8ff', 0.35);
    const vat = new Path2D();
    vat.moveTo(vx - 14, VAT_Y - 26); vat.lineTo(vx - 14, VAT_Y - 8); vat.lineTo(vx - 52, VAT_Y + 40); vat.lineTo(vx + 52, VAT_Y + 40); vat.lineTo(vx + 14, VAT_Y - 8); vat.lineTo(vx + 14, VAT_Y - 26);
    g.fillStyle = M.isRetro() ? '#1d2b53' : 'rgba(62,232,255,.12)'; g.fill(vat);
    const vloei = new Path2D(); vloei.moveTo(vx - 36, VAT_Y + 20); vloei.lineTo(vx - 52, VAT_Y + 40); vloei.lineTo(vx + 52, VAT_Y + 40); vloei.lineTo(vx + 36, VAT_Y + 20); vloei.closePath();
    g.fillStyle = S.afgegaan ? '#ffe14d' : '#3ee8ff'; g.globalAlpha = 0.5; g.fill(vloei); g.globalAlpha = 1;
    M.neon(g, vat, '#bff6ff', 3);
    deel.teken(g);
    for (const tx of S.tekst) { g.globalAlpha = Math.min(1, tx.t * 1.5); tekst(tx.tekst, Math.max(160, Math.min(W - 160, tx.x)), tx.y, tx.kleur, tx.px); }
    g.globalAlpha = 1;
    M.vignet(g, W, H, 0.45);
    g.restore();
    if (S.flits > 0) { g.fillStyle = `rgba(255,60,60,${S.flits * 0.5})`; g.fillRect(0, 0, W, H); }
    // balk
    g.fillStyle = 'rgba(7,6,15,.92)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(`${S.L.naam.toUpperCase()} ${S.nr + 1}/${S.volgorde.length}`, 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 470, 26);
    g.fillStyle = '#ff6b9a'; g.fillText('♥ ' + S.levens, 610, 26);
    g.textAlign = 'right'; g.fillStyle = S.tijd < 10 && !vg.rustig ? '#ff6b6b' : '#5dff8f';
    g.fillText(vg.rustig ? 'RUSTIG' : Math.ceil(Math.max(0, S.tijd)) + ' s', W - 12, 26);
    M.naTeken(c);
  }
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px "Atkinson Hyperlegible", sans-serif';
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }
  const zweef = (t, x, y, kl, px) => S.tekst.push({ tekst: t, x, y, kleur: kl, px: px || 16, t: 1.8 });

  /* ---------- einde ---------- */
  function levelKlaar() {
    S.klaar = true;
    const sterren = vg.rustig ? 1 : 1 + (S.levens >= 3 ? 1 : 0) + (S.kleinst === S.gemaakt ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    eind('LEVEL GEHAALD!', `${S.gemaakt} reacties kloppend gemaakt, ${S.kleinst} met de kleinste getallen. Score: ${S.score}.`, sterren, true);
  }
  function gameOver() {
    if (!S.herkansing && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('REACTIE MISLUKT', `Je maakte ${S.gemaakt} reacties kloppend. Score: ${S.score}.`, 0, false);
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
    const r = SH.ranglijst('reactie-rush');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.groot(); vg.level = Math.min(i, LEVELS.length - 1); bewaarVg(); nieuwLevel(vg.level); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  const toets = { l: false, r: false };
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    if (fase === 'spel') {
      if (e.key === 'ArrowLeft' || e.key === 'a') { toets.l = true; e.preventDefault(); }
      if (e.key === 'ArrowRight' || e.key === 'd') { toets.r = true; e.preventDefault(); }
      if (e.key === 'ArrowDown' || e.key === 'Backspace' || e.key === 's') { e.preventDefault(); eruit(); }
    }
    if (e.key === 'p' || e.key === 'P') pauze();
  });
  addEventListener('keyup', e => {
    if (e.key === 'ArrowLeft' || e.key === 'a') toets.l = false;
    if (e.key === 'ArrowRight' || e.key === 'd') toets.r = false;
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  function volg(e) { if (!S || fase !== 'spel') return; const r = c.getBoundingClientRect(); S.vat.doel = (e.clientX - r.left) / r.width * W; }
  c.addEventListener('pointermove', volg); c.addEventListener('pointerdown', volg);
  const vasthouden = (knop, k) => {
    knop.addEventListener('pointerdown', e => { e.preventDefault(); toets[k] = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => knop.addEventListener(t, () => { toets[k] = false; }));
  };
  vasthouden($('knopLinks'), 'l'); vasthouden($('knopRechts'), 'r');
  $('knopActie').addEventListener('click', eruit);
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('start').onclick = () => start(vg.level);
  $('opnieuw').onclick = () => start(S.i);
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('reactie-rush', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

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
  if (location.hash === '#test') window.__RR = () => S;
})();
