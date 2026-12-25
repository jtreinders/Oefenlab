/* Elementenbreker — verborgen arcadespel in de Speelhal van Oefenlab (breakout in de stijl van Arkanoid).
   Zeven levels, elk met een eigen regel die de leerstof is:
   1 periodiek systeem · 2 atoombouw · 3 ionrooster · 4 moleculen · 5 groepen · 6 metaalrooster · 7 eindbaas: reactievat.
   Klassieke power-ups met een scheikundig jasje. Alleen localStorage (prefix elementenbreker_ en via speelhal.js). */
(function () {
  'use strict';
  const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.EB_VRAGEN || [];
  const W = 960, H = 540;
  const c = document.getElementById('c'), g = c.getContext('2d');
  const $ = id => document.getElementById(id);
  const OPSLAG = 'elementenbreker_voortgang';
  const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false, vragen: false }, SH.lees(OPSLAG, {}));
  const bewaarVg = () => SH.bewaar(OPSLAG, vg);
  const TEST = location.hash === '#test';
  const zacht = () => SH.minderBeweging();
  const LETTER = '"Atkinson Hyperlegible", sans-serif';
  /* hex-kleur lichter (f > 0) of donkerder (f < 0), weer als hex (M.blok verwacht hex) */
  function tint(h, f) {
    const n = parseInt(h.slice(1), 16), t = f > 0 ? 255 : 0, a = Math.abs(f);
    return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v + (t - v) * a).toString(16).padStart(2, '0')).join('');
  }

  /* ---------- elementen (Z 1 t/m 54) ---------- */
  const SOORT = {
    alkali:   { naam: 'alkalimetaal',     groep: 'alkalimetalen',       kleur: '#ff5a6e' },
    aardalk:  { naam: 'aardalkalimetaal', groep: 'aardalkalimetalen',   kleur: '#ff9b3d' },
    overgang: { naam: 'overgangsmetaal',  groep: 'overgangsmetalen',    kleur: '#f2c94c' },
    metaal:   { naam: 'metaal',           groep: 'overige metalen',     kleur: '#9fb3c8' },
    halfmet:  { naam: 'halfmetaal',       groep: 'halfmetalen',         kleur: '#4fd1a5' },
    nietmet:  { naam: 'niet-metaal',      groep: 'niet-metalen',        kleur: '#3ee8ff' },
    halogeen: { naam: 'halogeen',         groep: 'halogenen',           kleur: '#b38cff' },
    edelgas:  { naam: 'edelgas',          groep: 'edelgassen',          kleur: '#ff4fd8' }
  };
  const EL = ('H waterstof nietmet|He helium edelgas|Li lithium alkali|Be beryllium aardalk|B boor halfmet|C koolstof nietmet|N stikstof nietmet|O zuurstof nietmet|F fluor halogeen|Ne neon edelgas|' +
    'Na natrium alkali|Mg magnesium aardalk|Al aluminium metaal|Si silicium halfmet|P fosfor nietmet|S zwavel nietmet|Cl chloor halogeen|Ar argon edelgas|' +
    'K kalium alkali|Ca calcium aardalk|Sc scandium overgang|Ti titaan overgang|V vanadium overgang|Cr chroom overgang|Mn mangaan overgang|Fe ijzer overgang|Co kobalt overgang|Ni nikkel overgang|Cu koper overgang|Zn zink overgang|Ga gallium metaal|Ge germanium halfmet|As arseen halfmet|Se seleen nietmet|Br broom halogeen|Kr krypton edelgas|' +
    'Rb rubidium alkali|Sr strontium aardalk|Y yttrium overgang|Zr zirkonium overgang|Nb niobium overgang|Mo molybdeen overgang|Tc technetium overgang|Ru ruthenium overgang|Rh rhodium overgang|Pd palladium overgang|Ag zilver overgang|Cd cadmium overgang|In indium metaal|Sn tin metaal|Sb antimoon halfmet|Te telluur halfmet|I jood halogeen|Xe xenon edelgas')
    .split('|').map((s, i) => { const [sym, naam, soort] = s.split(' '); return { z: i + 1, sym, naam, soort }; });
  /* Plaats in het periodiek systeem: [periode, groep]. */
  function plek(z) {
    if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
    if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8];
    if (z <= 18) return [3, z <= 12 ? z - 10 : z];
    if (z <= 36) return [4, z - 18];
    return [5, z - 36];
  }

  const VX = 30, BW = 50, BH = 34, VY = 64;   // veld: 18 kolommen van 50 px
  const steen = o => Object.assign({ hp: 1, flits: 0, weg: false, telt: true, vorm: 'blok', groei: 0 }, o, { max: o.hp || 1 });
  function elementSteen(e, hp) {
    const [p, gr] = plek(e.z);
    return steen({ soort: 'element', e, naam: e.naam, x: VX + (gr - 1) * BW + 1, y: VY + (p - 1) * BH + 1, w: BW - 2, h: BH - 2, hp,
      kleur: SOORT[e.soort].kleur, bonus: e.soort === 'edelgas' && hp > 1 ? 100 : 0 });
  }
  // Modern: the group colour is an edge accent, never the text background.
  function tekenElementModern(st, dim) {
    const { x, y, w, h, e } = st, kl = SOORT[e.soort].kleur, pantser = st.max > 1;
    g.save();
    g.globalAlpha = dim ? 0.4 : 1;
    g.beginPath();
    g.moveTo(x + 4, y + 1); g.lineTo(x + w - 4, y + 1); g.lineTo(x + w - 1, y + 4);
    g.lineTo(x + w - 1, y + h - 4); g.lineTo(x + w - 4, y + h - 1);
    g.lineTo(x + 4, y + h - 1); g.lineTo(x + 1, y + h - 4); g.lineTo(x + 1, y + 4); g.closePath();
    g.fillStyle = st.flits > 0 ? '#3d3150' : tint(kl, -0.78); g.fill();
    g.strokeStyle = kl; g.lineWidth = pantser ? 2 : 1.25; g.stroke();
    if (pantser) {
      // A second rail marks a reinforced tile. Pips count remaining hits; neither depends on colour.
      g.fillStyle = kl; g.fillRect(x + 7, y + h - 5, w - 14, 1.5);
      g.lineWidth = 0.85;
      for (let k = 0; k < st.max; k++) {
        const px = x + w - 7 - k * 5;
        if (k < st.hp) { g.fillStyle = '#fff6ff'; g.fillRect(px, y + 4, 3.3, 3.3); }
        else { g.strokeStyle = kl; g.strokeRect(px, y + 4, 3.3, 3.3); }
      }
      if (st.hp < st.max) {
        g.strokeStyle = kl; g.lineWidth = 1.25;
        g.beginPath(); g.moveTo(x + w - 4, y + h - 7); g.lineTo(x + w - 9, y + h - 12);
        g.lineTo(x + w - 6, y + h - 16); g.stroke();
      }
    }
    g.fillStyle = '#fffaff'; g.font = '700 18px ' + LETTER;
    g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(e.sym, x + w / 2, y + h / 2 + 2.5);
    g.fillStyle = '#eee8fa'; g.font = '700 10px ' + LETTER; g.textAlign = 'left'; g.fillText(e.z, x + 5, y + 8);
    g.restore();
  }
  function tekenElement(st, dim) {
    if (!M.isRetro()) { tekenElementModern(st, dim); return; }
    const so = SOORT[st.e.soort];
    let kl = so.kleur;
    if (st.max > 1 && st.hp < st.max) kl = tint(kl, -0.25 * (st.max - st.hp));
    g.globalAlpha = dim ? 0.4 : 1;
    M.blok(g, st.x, st.y, st.w, st.h, st.flits > 0 ? '#ffffff' : kl, 5);
    g.fillStyle = '#0b0a1e'; g.font = '700 17px ' + LETTER; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(st.e.sym, st.x + st.w / 2, st.y + st.h / 2 + 2);
    g.font = '700 9px ' + LETTER; g.textAlign = 'left';
    g.fillText(st.e.z, st.x + 3, st.y + 7); g.textAlign = 'center';
    if (st.max > 1) for (let k = 0; k < st.hp; k++) g.fillRect(st.x + st.w - 6 - k * 5, st.y + 4, 3, 3);
    if (st.max > 1 && st.hp < st.max) barst(st);
    g.globalAlpha = 1;
  }
  /* Barsten: hoe vaker geraakt, hoe meer scheuren (ook zonder kleur te zien). */
  function barst(st) {
    const n = st.max - st.hp, x = st.x, y = st.y, w = st.w, h = st.h;
    g.save(); g.strokeStyle = 'rgba(11,10,30,.85)'; g.lineWidth = 2; g.lineJoin = 'bevel';
    g.beginPath(); g.moveTo(x + w * 0.5, y); g.lineTo(x + w * 0.42, y + h * 0.4); g.lineTo(x + w * 0.58, y + h * 0.62); g.lineTo(x + w * 0.48, y + h); g.stroke();
    if (n > 1) { g.beginPath(); g.moveTo(x, y + h * 0.3); g.lineTo(x + w * 0.42, y + h * 0.4); g.lineTo(x + w * 0.2, y + h * 0.85); g.stroke(); g.beginPath(); g.moveTo(x + w, y + h * 0.55); g.lineTo(x + w * 0.58, y + h * 0.62); g.stroke(); }
    g.restore();
  }
  function elementKaartje() {   // kaartje van het laatst gebroken element (in het lege vak van periode 1)
    if (!S.laatste) return;
    const e = S.laatste.e, so = SOORT[e.soort], x = W / 2 - 220, y = VY + 2;
    g.globalAlpha = Math.min(1, S.laatste.t * 2);
    g.fillStyle = 'rgba(10,9,30,.9)'; g.beginPath(); g.roundRect(x, y, 440, BH - 4, 8); g.fill();
    g.strokeStyle = so.kleur; g.lineWidth = 2; g.stroke();
    g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillStyle = so.kleur; g.font = '700 22px ' + LETTER; g.fillText(e.sym, x + 14, y + 16);
    g.fillStyle = '#ecf3ff'; g.font = '700 17px ' + LETTER; g.fillText(e.naam, x + 64, y + 16);
    g.fillStyle = '#b9c3dd'; g.font = '15px ' + LETTER; g.textAlign = 'right'; g.fillText(`Z = ${e.z} · ${so.naam}`, x + 426, y + 16);
    g.textBaseline = 'alphabetic'; g.globalAlpha = 1;
  }
  const minuten = s => (s % 60 ? String(s / 60).replace('.', ',') : s / 60) + ' minuten';
  const stenenVan = soort => S.stenen.filter(s => s.soort === soort);

  /* ================= LEVELS =================
     Elk level: naam, uitleg (#info), regel (eerste uitlegkaartje), snel, tijd (ster), bouw() → stenen,
     en eventueel haken: raak(st, laser) (false = geblokkeerd), deuk(st), weg(st), update(dt), klaar(),
     tekenSteen(st), tekenOnder(), tekenBoven(), hud(), eind(), rest(), pak(cp), kansen, kapKans, geenDeur. */

  /* ---------- 1. Periodiek systeem ---------- */
  const L_PS = {
    naam: 'Periodiek systeem', snel: 360, tijd: 180, raster: true,
    uitleg: 'Breek alle elementen van periode 1 tot en met 5 weg. Kleur = soort element. Spelregel: een edelgasblok kost drie treffers.',
    regel: ['Spelregel: edelgasblokken', 'Een edelgasblok kost drie treffers. Zo laat het spel zien dat edelgassen bijna nergens mee reageren.'],
    bouw: () => EL.map(e => elementSteen(e, e.soort === 'edelgas' ? 3 : 1)),
    tekenSteen: st => tekenElement(st, false),
    deuk(st) {
      zweef(`${st.e.sym}: edelgasblok, nog ${st.hp}`, st.x + st.w / 2, st.y + st.h + 14, SOORT.edelgas.kleur, 14);
      kaart('edelgas', 'Edelgasblok', 'Spelregel: een edelgasblok kost meer treffers. Edelgassen hebben een volle buitenste schil en reageren bijna niet. Nog ' + st.hp + ' keer raken.', SOORT.edelgas.kleur);
    },
    weg(st) {
      const e = st.e, so = SOORT[e.soort];
      S.laatste = { e, t: 3 };
      $('melding').textContent = `${e.sym}, ${e.naam}, atoomnummer ${e.z}, ${so.naam}.`;
      if (!S.groepKlaar.has(e.soort) && S.stenen.every(s => s.e.soort !== e.soort || s.weg)) {
        S.groepKlaar.add(e.soort); S.score += 1000;
        zweef(`Alle ${so.groep} weg! +1000`, W / 2, 300, so.kleur, 24);
        kaart('groep' + e.soort, `Alle ${so.groep} weg!`, `Bonus: 1000 punten. Elementen in één groep lijken op elkaar.`, so.kleur);
        deel.knal(W / 2, 300, so.kleur, 50, 320, 1.2, 4);
      }
    },
    tekenOnder() {   // legenda onder de stenen (alleen soorten die nog over zijn)
      g.font = '700 13px ' + LETTER; g.textAlign = 'left';
      Object.entries(SOORT).forEach(([k, so], i) => {
        const x = VX + 2 * BW + 12 + (i % 3) * 166, y = VY + BH + 18 + Math.floor(i / 3) * 21;
        g.globalAlpha = S.groepKlaar.has(k) ? 0.35 : 0.9;
        g.fillStyle = so.kleur; g.fillRect(x, y - 9, 12, 12);
        g.fillStyle = '#d9def0'; g.fillText(so.groep + (S.groepKlaar.has(k) ? ' ✓' : ''), x + 18, y + 2);
      });
      g.globalAlpha = 1;
    },
    tekenBoven: elementKaartje,
    eind: () => `Hele groepen leeg: ${S.groepKlaar.size} van 8.`
  };

  /* ---------- 2. Atoombouw: calcium, 20 p + 20 n, elektronen 2-8-8-2 ---------- */
  const SCHIL = ['K', 'L', 'M', 'N'];
  const volAantal = s => (s === 0 ? 2 : 8);
  const L_ATOOM = {
    naam: 'Atoombouw', snel: 330, tijd: 150, kansen: { L: 10 },
    uitleg: 'Een calciumatoom (Ca): 20 protonen (+) en 20 neutronen in de kern. Eromheen 20 elektronen (−) in vier schillen: 2-8-8-2. Breek de elektronen weg, van buiten naar binnen. Een volle schil (2 of 8) is stabiel: twee keer raken.',
    tip: 'De kern zit op slot. Alleen de laser (power-up L) breekt kerndeeltjes.',
    regel: ['Van buiten naar binnen', 'De buitenste elektronen zitten het losst. Begin bij schil N.'],
    bouw() {
      const cx = 480, cy = 258;
      S.x = { cx, cy, R: [76, 112, 148, 184], n: [2, 8, 8, 2] };
      const st = [], pts = [], d = 15;
      for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) {
        const x = (i + (Math.abs(j) % 2 ? 0.5 : 0)) * d, y = j * d * 0.866; pts.push([x, y, Math.hypot(x, y)]);
      }
      pts.sort((a, b) => a[2] - b[2]).slice(0, 40).forEach(([x, y], k) => {
        const p = (k * 37) % 40 < 20;   // 20 protonen en 20 neutronen, door elkaar
        st.push(steen({ soort: 'kern', proton: p, x: cx + x - 7, y: cy + y - 7, w: 14, h: 14, vorm: 'rond', r: 7.5,
          kleur: p ? '#ff5a6e' : '#9fb3c8', tekst: p ? '+' : '', px: 12, telt: false, naam: p ? 'proton' : 'neutron', bonus: 150 }));
      });
      S.x.n.forEach((n, s) => {
        for (let k = 0; k < n; k++) st.push(steen({ soort: 'e', schil: s, hoek: -Math.PI / 2 + k / n * Math.PI * 2 + s * 0.4,
          x: 0, y: 0, w: 22, h: 22, vorm: 'rond', r: 11, kleur: '#6f9bff', tekst: '−', px: 18, hp: n === volAantal(s) ? 2 : 1, naam: 'elektron' }));
      });
      return st;
    },
    start() { L_ATOOM.update(0); },
    update(dt) {
      const x = S.x, w = [0.5, 0.32, 0.22, 0.15];
      for (const st of S.stenen) if (st.soort === 'e') {
        st.hoek += (zacht() ? 0 : w[st.schil]) * dt;
        st.x = x.cx + x.R[st.schil] * Math.cos(st.hoek) - 11; st.y = x.cy + x.R[st.schil] * Math.sin(st.hoek) - 11;
      }
    },
    aantal: s => S.stenen.filter(st => st.soort === 'e' && st.schil === s && !st.weg).length,
    raak(st, laser) {
      if (st.soort === 'kern') {
        if (laser) return;
        kaart('slot', 'De kern zit op slot', 'De kern zit heel vast: daar heb je veel meer energie voor nodig. Gebruik de laser (L).', '#ffe14d', true);
        return false;
      }
      for (let s = 3; s > st.schil; s--) if (L_ATOOM.aantal(s) > 0) {
        kaart('binnen', 'Eerst de buitenste schil', `Buitenste elektronen zitten het losst. Haal eerst schil ${SCHIL[s]} leeg.`, '#6f9bff');
        return false;
      }
      if (st.hp === 2) kaart('vol', 'Volle schil: stabiel', `Schil ${SCHIL[st.schil]} is vol (${volAantal(st.schil)}). Een volle schil houdt elektronen goed vast. Twee keer raken.`, '#6f9bff');
    },
    weg(st) {
      if (st.soort === 'kern') {
        const p = 20 - stenenVan('kern').filter(k => k.proton && k.weg).length;
        if (st.proton) kaart('proton' + p, 'Proton weg!', p > 0 ? `Het aantal protonen bepaalt het element. ${p} protonen = ${EL[p - 1].naam}. Geen calcium meer!` : 'Geen protonen meer: geen element meer.', '#ff5a6e');
        else kaart('neutron', 'Neutron weg', 'Hetzelfde element, maar een andere massa. Dat heet een isotoop.', '#9fb3c8');
        return;
      }
      const s = st.schil, n = L_ATOOM.aantal(s), weg = stenenVan('e').filter(e => e.weg).length;
      $('melding').textContent = `Elektron weg uit schil ${SCHIL[s]}. Nog ${n} in deze schil. Lading van het ion: ${weg}+.`;
      if (n + 1 === volAantal(s) && n > 0) {
        S.stenen.forEach(e => { if (e.soort === 'e' && e.schil === s && !e.weg) e.hp = e.max = 1; });
        kaart('nietvol' + s, 'Schil niet meer vol', `Schil ${SCHIL[s]} is niet meer vol. Nu gaan de andere elektronen makkelijker los.`, '#6f9bff');
      }
      if (n === 0) {
        S.score += 300; zweef(`Schil ${SCHIL[s]} leeg! +300`, W / 2, 250, '#6f9bff', 22);
        if (s === 3) kaart('ca2', 'Nu is het Ca²⁺', 'Twee elektronen weg: een Ca²⁺-ion. Zo zit calcium ook echt in zouten, bijvoorbeeld in kalk.', '#6f9bff');
        else if (s > 0) kaart('leeg' + s, `Schil ${SCHIL[s]} leeg`, `Nu is schil ${SCHIL[s - 1]} de buitenste schil. Die is vol en zit nog vaster.`, '#6f9bff');
      }
    },
    klaar: () => stenenVan('e').every(e => e.weg),
    tekenOnder() {
      const x = S.x;
      g.save(); g.setLineDash([4, 6]); g.lineWidth = 1.5;
      x.R.forEach((r, s) => { g.strokeStyle = L_ATOOM.aantal(s) ? 'rgba(111,155,255,.45)' : 'rgba(111,155,255,.15)'; g.beginPath(); g.arc(x.cx, x.cy, r, 0, 7); g.stroke(); });
      g.restore();
      M.gloed(g, x.cx, x.cy, 90, '#ff5a6e', 0.25);
    },
    tekenBoven() {
      const x = S.x, open = S.macht.laser > 0;
      if (stenenVan('kern').some(k => !k.weg)) slotje(x.cx, x.cy - 4, open);
      // paneel: elektronen per schil
      const p = 20 - stenenVan('kern').filter(k => k.proton && k.weg).length, weg = stenenVan('e').filter(e => e.weg).length;
      g.fillStyle = 'rgba(10,9,30,.82)'; g.beginPath(); g.roundRect(40, 58, 214, 150, 8); g.fill();
      g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      g.fillStyle = '#ffe14d'; g.font = '700 16px ' + LETTER;
      g.fillText(p > 0 ? `${EL[p - 1].sym} · ${EL[p - 1].naam}` : 'geen element', 52, 80);
      g.font = '15px ' + LETTER;
      x.R.forEach((_, s) => {
        const n = L_ATOOM.aantal(s);
        g.fillStyle = n ? '#cfe0ff' : '#7d86a6';
        g.fillText(`Schil ${s + 1} (${SCHIL[s]}): ${n} van ${x.n[s]}` + (n === 0 ? ' ✓' : n === volAantal(s) ? ' · vol' : ''), 52, 103 + s * 20);
      });
      g.fillStyle = '#ff8a9a'; g.fillText(`Kern: ${p} p⁺ · ${stenenVan('kern').filter(k => !k.proton && !k.weg).length} n`, 52, 186);
      g.fillStyle = '#ecf3ff'; g.textAlign = 'right'; g.fillText(`lading ${weg ? weg + '+' : '0'}`, 244, 186);
    },
    hud: () => stenenVan('e').filter(e => !e.weg).length + ' e⁻ over',
    eind: () => `Alle 20 elektronen weg. Kerndeeltjes gebroken met de laser: ${stenenVan('kern').filter(k => k.weg).length} van 40.`,
    rest: () => `Nog ${stenenVan('e').filter(e => !e.weg).length} elektronen over.`
  };
  function slotje(x, y, open) {
    g.save();
    g.strokeStyle = open ? '#5dff8f' : '#ffe14d'; g.lineWidth = 4;
    g.beginPath(); g.arc(x, y - 6, 8, Math.PI, open ? Math.PI * 1.75 : 0); if (!open) g.lineTo(x + 8, y); g.stroke();
    g.fillStyle = open ? '#5dff8f' : '#ffe14d'; g.beginPath(); g.roundRect(x - 12, y - 2, 24, 18, 3); g.fill();
    g.fillStyle = '#1a1530'; g.fillRect(x - 2, y + 4, 4, 7);
    g.restore();
  }

  /* ---------- 3. Ionrooster: NaCl ---------- */
  const L_ION = {
    naam: 'Ionrooster', snel: 350, tijd: 180,
    uitleg: 'Keukenzout (NaCl) is een rooster van Na⁺- en Cl⁻-ionen. Een zout is altijd neutraal: de lading is 0. Breek je een ion? Breek dan snel een buurion met de andere lading. Anders groeit er een ion terug.',
    regel: ['Lading blijft 0', 'Na⁺ en Cl⁻ gaan samen weg. Breek na een ion binnen 3 seconden een buur met de andere lading.'],
    termijn: () => (vg.rustig ? 6 : 3),
    bouw() {
      const cols = 14, rows = 7, cw = 56, ch = 40, x0 = VX + (900 - cols * cw) / 2, y0 = 72, st = [];
      S.x = { open: [] };
      for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
        const na = (r + k) % 2 === 0;
        st.push(steen({ soort: 'ion', rij: r, kol: k, lading: na ? 1 : -1, x: x0 + k * cw + 1, y: y0 + r * ch + 1, w: cw - 2, h: ch - 2,
          vorm: 'rond', r: na ? 14 : 18, kleur: na ? '#ffb35a' : '#5dff8f', tekst: na ? 'Na⁺' : 'Cl⁻', px: 13, naam: na ? 'Na⁺' : 'Cl⁻' }));
      }
      return st;
    },
    buren: (a, b) => Math.abs(a.rij - b.rij) + Math.abs(a.kol - b.kol) === 1,
    heeftBuur: a => S.stenen.some(b => !b.weg && b.lading === -a.lading && L_ION.buren(a, b)),
    netto: () => S.x.open.reduce((s, o) => s + o.st.lading, 0),
    weg(st) {
      const o = S.x.open, i = o.findIndex(p => p.st.lading === -st.lading && (L_ION.buren(p.st, st) || !L_ION.heeftBuur(p.st)));
      if (i >= 0) {
        const p = o.splice(i, 1)[0]; S.score += 100;
        zweef('lading 0 ✓', st.x + st.w / 2, st.y + st.h + 12, '#5dff8f', 16);
        kaart('paar', 'Lading blijft 0', `${p.st.tekst} en ${st.tekst} samen weg: +1 en −1 = 0.`, '#5dff8f');
      } else {
        o.push({ st, t: L_ION.termijn() });
        kaart('open', `Lading ${st.lading > 0 ? '+1' : '−1'}!`, `Breek binnen ${L_ION.termijn()} seconden een buurion met lading ${st.lading > 0 ? '−1 (Cl⁻)' : '+1 (Na⁺)'}.`, '#ffe14d');
      }
      $('melding').textContent = `${st.tekst} weg. Netto lading weggehaald: ${ladingTekst(L_ION.netto())}.`;
    },
    update(dt) {
      const nog = S.stenen.filter(s => !s.weg).length;
      for (const o of S.x.open) {
        o.t -= dt;
        if (o.t > 0) continue;
        if (nog < 6) { o.t = Infinity; continue; }   // bijna klaar: niets laten teruggroeien
        if (S.ballen.some(b => b.x > o.st.x - 10 && b.x < o.st.x + o.st.w + 10 && b.y > o.st.y - 10 && b.y < o.st.y + o.st.h + 10)) { o.t = 0.2; continue; }
        o.st.weg = false; o.st.hp = 1; o.st.groei = 0.5; o.klaar = true;
        deel.knal(o.st.x + o.st.w / 2, o.st.y + o.st.h / 2, '#ff8a8a', 14, 120, 0.6, 3);
        kaart('terug', 'Er groeit een ion terug', `De lading was niet 0. Een zout blijft neutraal, dus ${o.st.tekst} komt terug.`, '#ff8a8a');
        $('melding').textContent = `${o.st.tekst} groeit terug. Netto lading weggehaald: ${ladingTekst(L_ION.netto() - o.st.lading)}.`;
      }
      S.x.open = S.x.open.filter(o => !o.klaar);
    },
    tekenOnder() {
      for (const o of S.x.open) {
        const st = o.st, x = st.x + st.w / 2, y = st.y + st.h / 2, f = isFinite(o.t) ? Math.max(0, o.t / L_ION.termijn()) : 1;
        g.strokeStyle = st.kleur; g.lineWidth = 2; g.setLineDash([3, 4]); g.beginPath(); g.arc(x, y, st.r, 0, 7); g.stroke(); g.setLineDash([]);
        g.strokeStyle = '#ff8a8a'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, st.r + 4, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); g.stroke();
      }
    },
    tekenBoven() {
      const n = L_ION.netto();
      g.fillStyle = 'rgba(10,9,30,.82)'; g.beginPath(); g.roundRect(W / 2 - 190, 362, 380, 44, 8); g.fill();
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 19px ' + LETTER;
      g.fillStyle = n === 0 ? '#5dff8f' : '#ff8a8a';
      g.fillText(`Netto lading weggehaald: ${ladingTekst(n)} ${n === 0 ? '✓' : '!'}`, W / 2, 385);
      g.textBaseline = 'alphabetic';
    },
    hud: () => S.stenen.filter(s => !s.weg).length + ' ionen over',
    eind: () => 'Het hele zoutrooster is weg. Na⁺ en Cl⁻ samen: altijd lading 0.',
    rest: () => `Nog ${S.stenen.filter(s => !s.weg).length} ionen over.`
  };
  const ladingTekst = n => (n > 0 ? '+' + n : n < 0 ? '−' + -n : '0');

  /* ---------- 4. Moleculen ---------- */
  const ATOOM = { H: { kleur: '#eef1ff', tekst: '#0b0a1e', naam: 'waterstof' }, O: { kleur: '#ff5a6e', tekst: '#0b0a1e', naam: 'zuurstof' },
    C: { kleur: '#4a5266', tekst: '#ffffff', naam: 'koolstof' }, N: { kleur: '#5b8cff', tekst: '#0b0a1e', naam: 'stikstof' } };
  const MOL = {
    H2O: { f: 'H₂O', naam: 'water', a: [['O', 0, 0], ['H', -1, 0], ['H', 0, 1]], b: [[0, 1, 1], [0, 2, 1]] },
    CO2: { f: 'CO₂', naam: 'koolstofdioxide', a: [['O', -1, 0], ['C', 0, 0], ['O', 1, 0]], b: [[0, 1, 2], [1, 2, 2]] },
    CH4: { f: 'CH₄', naam: 'methaan', a: [['C', 0, 0], ['H', 0, -1], ['H', 1, 0], ['H', 0, 1], ['H', -1, 0]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
    NH3: { f: 'NH₃', naam: 'ammoniak', a: [['N', 0, 0], ['H', -1, 0], ['H', 1, 0], ['H', 0, 1]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
    O2: { f: 'O₂', naam: 'zuurstof', a: [['O', -0.5, 0], ['O', 0.5, 0]], b: [[0, 1, 2]] }
  };
  const L_MOL = {
    naam: 'Moleculen', snel: 340, tijd: 240,
    uitleg: 'Moleculen: atomen die met bindingen aan elkaar zitten. Een atoom zit vast zolang er nog een binding aan zit. Breek eerst de bindingen. Dan vallen de atomen los en kun je ze breken. Een dubbele binding (O=C=O, O=O) kost twee treffers.',
    regel: ['Eerst de bindingen', 'Breek eerst de bindingen tussen de atomen. Dan vallen de atomen los.'],
    bouw() {
      const st = [], U = 52, A = 15, rijen = [[128, ['H2O', 'CO2', 'CH4', 'NH3', 'O2']], [300, ['CH4', 'O2', 'H2O', 'CO2', 'NH3']]];
      S.x = { mols: [] };
      for (const [cy, lijst] of rijen) {
        const maten = lijst.map(k => { const xs = MOL[k].a.map(a => a[1]); return { k, min: Math.min(...xs), br: (Math.max(...xs) - Math.min(...xs)) * U + 2 * A }; });
        const gat = (900 - maten.reduce((s, m) => s + m.br, 0)) / (lijst.length + 1);
        let x = VX + gat;
        for (const m of maten) {
          const def = MOL[m.k], mol = { def, atomen: [], bindingen: [], x: x + m.br / 2, y: cy + (Math.max(...def.a.map(a => a[2])) * U) + A + 18 };
          const ox = x + A - m.min * U;
          def.a.forEach(([el, dx, dy]) => {
            const s = steen({ soort: 'atoom', el, mol, x: ox + dx * U - A, y: cy + dy * U - A, w: 2 * A, h: 2 * A, vorm: 'rond', r: A,
              kleur: ATOOM[el].kleur, tekst: el, tekstKleur: ATOOM[el].tekst, px: 16, naam: el + '-atoom', bonden: 0, val: 0 });
            mol.atomen.push(s); st.push(s);
          });
          def.b.forEach(([i, j, orde]) => {
            const a = mol.atomen[i], b = mol.atomen[j], hor = Math.abs(a.y - b.y) < 1;
            const mx = (a.x + b.x) / 2 + A, my = (a.y + b.y) / 2 + A, lang = U - 2 * A + 4, dik = orde === 2 ? 16 : 12;
            const s = steen({ soort: 'binding', orde, hor, a, b, mol, hp: orde, x: mx - (hor ? lang : dik) / 2, y: my - (hor ? dik : lang) / 2,
              w: hor ? lang : dik, h: hor ? dik : lang, kleur: '#d9def0', naam: orde === 2 ? 'dubbele binding' : 'binding' });
            a.bonden++; b.bonden++; mol.bindingen.push(s); st.push(s);
          });
          S.x.mols.push(mol); x += m.br + gat;
        }
      }
      return st;
    },
    raak(st) {
      if (st.soort === 'atoom' && st.bonden > 0) {
        kaart('vast', 'Dit atoom zit vast', `Aan dit ${st.el}-atoom zit nog een binding. Breek eerst de bindingen.`, '#d9def0', true);
        return false;
      }
      if (st.soort === 'binding' && st.hp === 2) kaart('dubbel', 'Dubbele binding', 'Twee gedeelde elektronenparen tussen twee atomen. Dat kost twee treffers.', '#d9def0');
    },
    weg(st) {
      if (st.soort !== 'binding') return;
      for (const a of [st.a, st.b]) {
        a.bonden--;
        if (a.bonden === 0) { a.val = 8; deel.knal(a.x + a.w / 2, a.y + a.h / 2, a.kleur, 10, 90, 0.5, 2); kaart('los', 'Atoom los!', `Het ${a.el}-atoom zit nergens meer aan vast. Nu kun je het breken.`, ATOOM[a.el].kleur); }
      }
      const mol = st.mol;
      if (mol.bindingen.every(b => b.weg) && !mol.uit) {
        mol.uit = true; S.score += 200;
        zweef(`${mol.def.f} uit elkaar! +200`, mol.x, mol.y - 40, '#ffe14d', 18);
        const tel = {}; mol.atomen.forEach(a => tel[a.el] = (tel[a.el] || 0) + 1);
        kaart('mol' + mol.def.f, `${mol.def.f} (${mol.def.naam}) is uit elkaar`, 'Over: ' + Object.entries(tel).map(([el, n]) => `${n} ${el}-atoom` + (n > 1 ? 'en' : '')).join(' en ') + '.', '#ffe14d');
      }
    },
    update(dt) {
      for (const st of S.stenen) if (st.soort === 'atoom' && st.val > 0) { const d = Math.min(st.val, 30 * dt); st.y += d; st.val -= d; }
    },
    tekenSteen(st) {
      if (st.soort !== 'binding') return false;
      const kl = st.flits > 0 ? '#ffffff' : st.kleur;
      g.fillStyle = kl;
      const lijn = (o) => st.hor ? g.fillRect(st.x, st.y + o, st.w, 4) : g.fillRect(st.x + o, st.y, 4, st.h);
      if (st.hp === 2) { lijn(2); lijn(st.orde === 2 ? (st.hor ? st.h : st.w) - 6 : 0); }
      else lijn(((st.hor ? st.h : st.w) - 4) / 2);
      return true;
    },
    tekenBoven() {
      g.textAlign = 'center'; g.font = '700 15px ' + LETTER;
      for (const m of S.x.mols) { g.fillStyle = m.uit ? '#7d86a6' : '#ecf3ff'; g.fillText(m.def.f + (m.uit ? ' ✓' : ''), m.x, m.y); }
      for (const st of S.stenen) if (st.soort === 'atoom' && !st.weg && st.bonden > 0) {
        g.strokeStyle = 'rgba(255,225,77,.55)'; g.lineWidth = 2; g.beginPath(); g.arc(st.x + st.w / 2, st.y + st.h / 2, st.r + 3, 0, 7); g.stroke();
      }
    },
    hud: () => stenenVan('binding').filter(s => !s.weg).length + ' bindingen · ' + stenenVan('atoom').filter(s => !s.weg).length + ' atomen',
    eind: () => 'Alle tien moleculen zijn uit elkaar en alle atomen zijn weg.',
    rest: () => `Nog ${S.stenen.filter(s => !s.weg).length} stenen over.`
  };

  /* ---------- 5. Groepen: opdrachten in het periodiek systeem ---------- */
  const RONDES = [
    { kop: 'Breek alle halogenen', test: e => e.soort === 'halogeen', fout: e => `${e.sym} is een ${SOORT[e.soort].naam}, geen halogeen. Halogenen staan in groep 17.` },
    { kop: 'Breek alle alkalimetalen', test: e => e.soort === 'alkali', fout: e => e.sym === 'H' ? 'H staat wel in groep 1, maar is geen alkalimetaal. Waterstof is een niet-metaal.' : `${e.sym} is een ${SOORT[e.soort].naam}, geen alkalimetaal. Alkalimetalen staan in groep 1.` },
    { kop: 'Breek alle edelgassen', test: e => e.soort === 'edelgas', fout: e => `${e.sym} is een ${SOORT[e.soort].naam}, geen edelgas. Edelgassen staan in groep 18.` },
    { kop: 'Breek alle elementen van periode 3', test: e => plek(e.z)[0] === 3, fout: e => `${e.sym} staat in periode ${plek(e.z)[0]}, niet in periode 3. Een periode is een rij.` }
  ];
  const L_GROEP = {
    naam: 'Groepen', snel: 350, tijd: 210, raster: true, geenDeur: true,
    uitleg: 'Het periodiek systeem, met een opdracht per ronde. Alleen de gevraagde elementen tellen (die zijn fel). Breek je een verkeerd element? Dat kost punten en 3 seconden.',
    regel: ['Lees de opdracht', 'Alleen de felle stenen tellen. Een verkeerde steen kost punten en tijd.'],
    bouw() { S.x = { ronde: 0, fout: 0 }; return EL.map(e => elementSteen(e, 1)); },
    start() { L_GROEP.volgende(true); },
    doelen: () => S.stenen.filter(s => !s.weg && RONDES[S.x.ronde] && RONDES[S.x.ronde].test(s.e)),
    volgende(eerste) {
      if (!eerste) S.x.ronde++;
      while (S.x.ronde < RONDES.length && !L_GROEP.doelen().length) S.x.ronde++;
      const R = RONDES[S.x.ronde];
      if (!R) return;
      S.stenen.forEach(s => { s.telt = R.test(s.e); });
      info(`${S.L.naam} · opdracht ${S.x.ronde + 1} van ${RONDES.length}`, R.kop + '. ' + S.L.uitleg);
      if (!eerste) kaart('ronde' + S.x.ronde, 'Nieuwe opdracht', R.kop + '.', '#ffe14d');
    },
    weg(st) {
      const R = RONDES[S.x.ronde], e = st.e;
      S.laatste = { e, t: 3 };
      if (R && !R.test(e)) {
        S.x.fout++; S.score = Math.max(0, S.score - 50 - 60); if (!vg.rustig) S.t += 3;
        zweef('✗ niet gevraagd' + (vg.rustig ? '' : ' +3 s'), st.x + st.w / 2, st.y + st.h + 14, '#ff8a8a', 15);
        kaart('fout' + e.sym, 'Niet gevraagd', R.fout(e), '#ff8a8a');
        $('melding').textContent = 'Niet gevraagd. ' + R.fout(e);
        return;
      }
      zweef('✓ ' + e.naam, st.x + st.w / 2, st.y + st.h + 14, '#5dff8f', 15);
      $('melding').textContent = `Goed: ${e.sym}, ${e.naam}. ${R.kop}: nog ${L_GROEP.doelen().length}.`;
      if (!L_GROEP.doelen().length) {
        S.score += 500; zweef('Opdracht klaar! +500', W / 2, 300, '#ffe14d', 22);
        L_GROEP.volgende(false);
      }
    },
    klaar: () => S.x.ronde >= RONDES.length,
    tekenSteen: st => tekenElement(st, !(RONDES[S.x.ronde] && RONDES[S.x.ronde].test(st.e))),
    tekenOnder() {
      const R = RONDES[S.x.ronde]; if (!R) return;
      g.fillStyle = 'rgba(10,9,30,.82)'; g.beginPath(); g.roundRect(W / 2 - 250, 262, 500, 50, 8); g.fill();
      g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.stroke();
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe14d'; g.font = '700 20px ' + LETTER;
      g.fillText(`${R.kop} · nog ${L_GROEP.doelen().length}`, W / 2, 287); g.textBaseline = 'alphabetic';
    },
    tekenBoven: elementKaartje,
    hud: () => `opdracht ${Math.min(RONDES.length, S.x.ronde + 1)}/${RONDES.length}`,
    eind: () => `Alle vier opdrachten klaar. Verkeerde elementen: ${S.x.fout}.`,
    rest: () => `Je was bij opdracht ${S.x.ronde + 1} van ${RONDES.length}.`
  };

  /* ---------- 6. Metaalrooster: Mg²⁺-ionen in een elektronenzee ---------- */
  const L_METAAL = {
    naam: 'Metaalrooster', snel: 350, tijd: 210,
    uitleg: 'Magnesium is een metaal: Mg²⁺-ionen in een rooster, met vrije elektronen ertussen (de elektronenzee). Raak je een ion, dan schuift de hele rij op. Metaal buigt in plaats van te breken. Pas de tweede treffer breekt het ion.',
    regel: ['Metaal buigt', 'Een treffer laat een rij ionen opschuiven. De tweede treffer breekt het ion.'],
    bouw() {
      const st = [], cols = 10, rows = 4, cw = 64, ch = 46, x0 = VX + (900 - cols * cw) / 2, y0 = 76;
      S.x = { rijen: Array.from({ length: rows }, () => ({ off: 0, doel: 0 })), x0, cw };
      for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++)
        st.push(steen({ soort: 'ion', rij: r, kol: k, x: x0 + k * cw + 12, y: y0 + r * ch + 3, w: 40, h: 40, vorm: 'rond', r: 19, hp: 2,
          kleur: '#a9bdd4', tekst: 'Mg²⁺', px: 13, naam: 'Mg²⁺' }));
      for (let i = 0; i < 16; i++) st.push(L_METAAL.elektron());
      return st;
    },
    elektron() {
      const a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 30;
      return steen({ soort: 'e', x: 50 + Math.random() * 850, y: 76 + Math.random() * 180, w: 14, h: 14, vorm: 'rond', r: 6.5, telt: false,
        kleur: '#6f9bff', vx: Math.cos(a) * v, vy: Math.sin(a) * v, naam: 'elektron', bonus: -40 });
    },
    raak(st, laser, b) {
      if (st.soort !== 'ion' || st.hp !== 2) return;
      const rij = S.x.rijen[st.rij], dir = b ? (b.vx >= 0 ? 1 : -1) : (Math.random() < 0.5 ? -1 : 1);
      rij.doel = Math.max(-128, Math.min(128, rij.doel + dir * 32));
      if (Math.abs(rij.doel) === 128) rij.doel -= dir * 64;   // aan de rand: terugbuigen
      kaart('buig', 'Metaal buigt', 'De laag ionen schuift langs de andere lagen. De elektronenzee houdt alles bij elkaar. Daarom kun je metaal buigen en pletten.', '#a9bdd4');
    },
    weg(st) {
      if (st.soort === 'e') {
        kaart('ezee', 'Een vrij elektron', 'Dit elektron hoort bij de elektronenzee. Er komt meteen een ander voor in de plaats.', '#6f9bff');
        setTimeout(() => { if (S && S.L === L_METAAL) S.stenen.push(L_METAAL.elektron()); }, 1500);
        return;
      }
      const rest = stenenVan('ion').filter(s => !s.weg && s.rij === st.rij).length;
      if (!rest) { S.score += 400; zweef('Rij weg! +400', W / 2, st.y + 30, '#a9bdd4', 20); }
    },
    update(dt) {
      const x = S.x, v = zacht() ? 0.3 : 1;
      x.rijen.forEach(r => { r.off += (r.doel - r.off) * Math.min(1, dt * 6); });
      for (const st of S.stenen) {
        if (st.soort === 'ion') st.x = x.x0 + st.kol * x.cw + 12 + x.rijen[st.rij].off;
        else if (st.soort === 'e' && !st.weg) {
          st.x += st.vx * v * dt; st.y += st.vy * v * dt;
          if (st.x < 40 || st.x > 906) st.vx = -st.vx; if (st.y < 70 || st.y > 256) st.vy = -st.vy;
          st.x = Math.max(40, Math.min(906, st.x)); st.y = Math.max(70, Math.min(256, st.y));
        }
      }
    },
    klaar: () => stenenVan('ion').every(s => s.weg),
    tekenOnder() {
      g.fillStyle = 'rgba(111,155,255,.07)'; g.fillRect(40, 66, 880, 204);
      g.fillStyle = '#7d8fc0'; g.font = '13px ' + LETTER; g.textAlign = 'right'; g.fillText('blauw = vrije elektronen (elektronenzee)', 918, 288);
    },
    tekenBoven() {   // deuk in een ion dat al één keer geraakt is
      for (const st of stenenVan('ion')) if (!st.weg && st.hp === 1) {
        g.strokeStyle = '#0b0a1e'; g.lineWidth = 2; g.beginPath(); g.moveTo(st.x + 10, st.y + 8); g.lineTo(st.x + 18, st.y + 15); g.lineTo(st.x + 13, st.y + 20); g.stroke();
      }
    },
    hud: () => stenenVan('ion').filter(s => !s.weg).length + ' ionen over',
    eind: () => 'Alle Mg²⁺-ionen zijn weg. Metaal buigt eerst en breekt pas na veel geweld.',
    rest: () => `Nog ${stenenVan('ion').filter(s => !s.weg).length} ionen over.`
  };

  /* ---------- 7. Eindbaas: het reactievat ---------- */
  const DEELTJES = ['H₂', 'O₂', 'N₂', 'CO₂', 'H₂O', 'CH₄', 'NH₃'];
  const L_KOLF = {
    naam: 'Eindbaas: Reactievat', snel: 360, tijd: 180, geenDeur: true, kapKans: 0.3, maxBallenKap: 3, kansen: { A: 9, S: 9, L: 4 },
    uitleg: 'De kolf is een reactievat: er komen steeds nieuwe deeltjes uit die stenen terugzetten. Raak de kolf tot hij kapot is. Afkoelen (A) maakt de reactie trager. Splijting (S) geeft extra ballen.',
    regel: ['Eindbaas!', 'Raak de kolf. Pak A om de reactie af te koelen en S voor extra ballen.'],
    bouw() {
      const st = [], kolf = steen({ soort: 'kolf', kleur: '#ff9b3d', x: 410, y: 112, w: 140, h: 170, hp: vg.rustig ? 14 : 24, naam: 'reactievat', bonus: 3000 });
      S.x = { kolf, klok: 4, druppels: [], belletjes: [] };
      const blokje = (x, y, w, h, k, schild) => st.push(steen({ soort: 'deeltje', schild, x, y, w, h, kleur: schild ? '#ff9b3d' : '#f2c94c', tekst: DEELTJES[k % DEELTJES.length], px: 13, telt: false, naam: DEELTJES[k % DEELTJES.length] }));
      let k = 0;
      for (let i = 0; i < 6; i++) blokje(356 + i * 42 + 1, 290, 40, 26, k++, true);       // onder de kolf
      for (let i = 0; i < 6; i++) blokje(356 + i * 42 + 1, 64, 40, 26, k++, true);        // boven de kolf: helemaal ingesloten
      for (let j = 0; j < 5; j++) { blokje(356 + 1, 100 + j * 38, 40, 34, k++, true); blokje(564 + 1, 100 + j * 38, 40, 34, k++, true); }
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { blokje(46 + i * 48, 70 + r * 32, 46, 28, k++, false); blokje(626 + i * 48, 70 + r * 32, 46, 28, k++, false); }
      st.push(kolf);
      return st;
    },
    interval: () => (vg.rustig ? 4 : 2.4) * (S.macht.koel > 0 ? 2.5 : 1),
    deuk(st) {
      if (st.soort !== 'kolf') return;
      schud.start(5, 0.2);
      zweef(`kolf ${st.hp}`, st.x + st.w / 2, st.y + st.h + 30, '#ffe14d', 16);
      if (st.hp === Math.floor(st.max / 2)) kaart('half', 'De kolf scheurt!', 'Nog de helft. Houd de reactie langzaam met afkoelen (A).', '#ff9b3d');
      else kaart('kolfraak', 'Raak!', `De kolf kan nog ${st.hp} treffers hebben.`, '#ff9b3d');
    },
    weg(st) {
      if (st.soort === 'kolf') { deel.knal(480, 200, '#ff9b3d', 90, 420, 1.6, 5); deel.knal(480, 200, '#ffe14d', 60, 300, 1.4, 4); schud.start(14, 0.7); }
    },
    pak(cp) {
      if (cp.k === 'A') kaart('koel', 'Afkoelen', 'Bij een lagere temperatuur bewegen deeltjes trager en botsen ze minder vaak. De reactie gaat langzamer: de kolf zet trager stenen terug.', '#8fb3ff');
      if (cp.k === 'S') kaart('splijt', 'Splijting', 'Extra ballen! Zo raak je de kolf vaker.', '#ff9b3d');
    },
    update(dt) {
      const x = S.x, kolf = x.kolf;
      if (kolf.weg) return;
      x.klok -= dt;
      if (x.klok <= 0) {
        x.klok = L_KOLF.interval();
        const leeg = stenenVan('deeltje').filter(s => s.weg && !x.druppels.some(d => d.doel === s));
        const keus = leeg.filter(s => s.schild).length ? leeg.filter(s => s.schild) : leeg;
        if (keus.length) {
          const doel = keus[(Math.random() * keus.length) | 0];
          x.druppels.push({ x: 480, y: 120, doel });
          kaart('terugzet', 'De reactie gaat door', 'Uit de kolf komen nieuwe deeltjes. Ze zetten stenen terug. Afkoelen (A) remt dat af.', '#ff9b3d');
        }
      }
      for (const d of x.druppels) {
        const tx = d.doel.x + d.doel.w / 2, ty = d.doel.y + d.doel.h / 2, dx = tx - d.x, dy = ty - d.y, af = Math.hypot(dx, dy), v = 260 * dt;
        if (af <= v) {
          if (S.ballen.some(b => b.x > d.doel.x - 10 && b.x < d.doel.x + d.doel.w + 10 && b.y > d.doel.y - 10 && b.y < d.doel.y + d.doel.h + 10)) continue;
          d.doel.weg = false; d.doel.hp = 1; d.doel.groei = 0.5; d.klaar = true;
        } else { d.x += dx / af * v; d.y += dy / af * v; }
      }
      x.druppels = x.druppels.filter(d => !d.klaar);
      if (!zacht() && Math.random() < dt * (S.macht.koel > 0 ? 3 : 9)) x.belletjes.push({ x: kolf.x + 30 + Math.random() * (kolf.w - 60), y: kolf.y + kolf.h - 12, t: 1.2 });
      x.belletjes.forEach(b => { b.y -= (S.macht.koel > 0 ? 20 : 45) * dt; b.t -= dt; }); x.belletjes = x.belletjes.filter(b => b.t > 0);
    },
    klaar: () => S.x.kolf.weg,
    tekenSteen(st) {
      if (st.soort !== 'kolf') return false;
      const x = st.x, y = st.y, w = st.w, h = st.h, koel = S.macht.koel > 0, vloei = koel ? '#5b8cff' : '#ff9b3d';
      const pad = () => { g.beginPath(); g.moveTo(x + w / 2 - 16, y); g.lineTo(x + w / 2 + 16, y); g.lineTo(x + w / 2 + 16, y + 50); g.lineTo(x + w, y + h - 10);
        g.quadraticCurveTo(x + w, y + h, x + w - 10, y + h); g.lineTo(x + 10, y + h); g.quadraticCurveTo(x, y + h, x, y + h - 10); g.lineTo(x + w / 2 - 16, y + 50); g.closePath(); };
      M.gloed(g, x + w / 2, y + h - 40, 120, vloei, koel ? 0.25 : 0.45);
      g.save(); pad(); g.clip();
      g.fillStyle = 'rgba(200,220,255,.10)'; g.fillRect(x, y, w, h);
      const niveau = y + h * 0.5;
      g.fillStyle = st.flits > 0 ? '#ffffff' : vloei; g.globalAlpha = 0.8; g.fillRect(x, niveau, w, h);
      g.globalAlpha = 1; g.fillStyle = 'rgba(255,255,255,.7)';
      for (const b of S.x.belletjes) if (b.y > niveau) { g.beginPath(); g.arc(b.x, b.y, 3, 0, 7); g.fill(); }
      g.restore();
      pad(); g.strokeStyle = '#dfe9ff'; g.lineWidth = 3; g.stroke();
      // scheuren
      const sch = st.max - st.hp; g.strokeStyle = '#1a1530'; g.lineWidth = 2;
      for (let i = 0; i < Math.min(8, Math.floor(sch / (st.max / 8))); i++) {
        const sx = x + 20 + ((i * 37) % (w - 40)), sy = y + 70 + ((i * 53) % (h - 90));
        g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + 8, sy + 10); g.lineTo(sx + 3, sy + 18); g.stroke();
      }
      // levensbalk
      g.fillStyle = '#1a1530'; g.fillRect(x, y - 16, w, 8); g.fillStyle = '#ff5a6e'; g.fillRect(x, y - 16, w * st.hp / st.max, 8);
      return true;
    },
    tekenBoven() {
      for (const d of S.x.druppels) { M.gloed(g, d.x, d.y, 22, '#ff9b3d', 0.7); g.fillStyle = '#ffd6a8'; g.beginPath(); g.arc(d.x, d.y, 5, 0, 7); g.fill(); }
      g.textAlign = 'center'; g.font = '700 14px ' + LETTER; g.fillStyle = S.macht.koel > 0 ? '#8fb3ff' : '#ffb35a';
      g.fillText(S.macht.koel > 0 ? 'afgekoeld: reactie traag' : 'warm: reactie snel', 480, 340);
    },
    hud: () => `kolf ${S.x.kolf.hp}`,
    eind: () => 'Het reactievat is kapot. Je hebt de reactie onder controle gekregen!',
    rest: () => `De kolf had nog ${S.x.kolf.hp} treffers nodig.`
  };

  const LEVELS = [L_PS, L_ATOOM, L_ION, L_MOL, L_GROEP, L_METAAL, L_KOLF];

  /* ================= ARCADE: korte velden achter elkaar =================
     SPEEL start hier. Score en levens lopen door, er komt geen uitlegkaart en geen vraag tussendoor.
     Veld 1 is klein en vergevingsgezind; veld 2 vraagt een andere route (een schild dat heen en weer schuift).
     Daarna begint het opnieuw, steeds iets sneller. */
  const edelgasWeg = st => zweef(`${st.e.sym} · ${st.e.naam}`, st.x + st.w / 2, st.y + st.h / 2, st.kleur, 15);
  const A_KLEIN = {
    naam: 'Periode 1 t/m 3', snel: 290,
    uitleg: 'Breek alle blokken. Raak je meerdere blokken zonder dat de bal je batje raakt? Dan stijgt je combo.',
    tip: 'Spelregel: een roze edelgasblok kost twee treffers.',
    bouw: () => EL.filter(e => e.z <= 18).map(e => { const st = elementSteen(e, e.soort === 'edelgas' ? 2 : 1); st.y += 76; return st; }),
    tekenSteen: st => tekenElement(st, false),
    deuk: st => zweef(`${st.e.sym}: edelgasblok, nog ${st.hp}`, st.x + st.w / 2, st.y + st.h + 14, SOORT.edelgas.kleur, 14),
    weg: edelgasWeg, kapKans: 0.16, kansen: { D: 0, L: 1 }
  };
  const A_SCHILD = {
    naam: 'Periode 4 + schild', snel: 310,
    uitleg: 'Het grijze schild schuift heen en weer en breekt niet. Kaats de bal er langs, door het gat.',
    tip: 'Mik met de rand van je batje: daar kaatst de bal schuiner.',
    bouw: () => {
      const rij = EL.filter(e => e.z >= 19 && e.z <= 36).map(e => { const st = elementSteen(e, e.soort === 'edelgas' ? 2 : 1); st.y = 120; return st; });
      const boven = EL.filter(e => e.z >= 3 && e.z <= 10).map(e => { const st = elementSteen(e, e.soort === 'edelgas' ? 2 : 1); st.y = 86; return st; });
      const schild = steen({ soort: 'schild', telt: false, hp: 1e9, x: VX + 330, y: 280, w: 240, h: 18, kleur: '#7c86a3', tekst: 'SCHILD', px: 12, tekstKleur: '#0b0a1e' });
      return rij.concat(boven, [schild]);
    },
    tekenSteen: st => (st.soort === 'element' ? tekenElement(st, false) : false),
    raak: st => st.soort !== 'schild',
    deuk: st => { if (st.soort === 'element') zweef(`${st.e.sym}: edelgasblok, nog ${st.hp}`, st.x + st.w / 2, st.y + st.h + 14, SOORT.edelgas.kleur, 14); },
    weg: edelgasWeg,
    update(dt) {
      const sch = S.stenen.find(s => s.soort === 'schild'); if (!sch) return;
      const v = 90 * S.tempo, links = VX + 20, rechts = VX + 900 - 20 - sch.w;
      sch.x += (sch.richting || 1) * v * dt;
      if (sch.x < links) { sch.x = links; sch.richting = 1; } if (sch.x > rechts) { sch.x = rechts; sch.richting = -1; }
    },
    kapKans: 0.2, kansen: { D: 0 }
  };
  const ARCADE = [A_KLEIN, A_SCHILD];

  let S = null, fase = 'menu';
  const deel = new M.Deeltjes(), schud = new M.Schud();

  function nieuwLevel(i, run) {
    const L = run ? ARCADE[i % ARCADE.length] : LEVELS[i];
    S = { i, L, t: 0, score: run ? run.score : 0, levens: run ? run.levens : 3, arcade: !!run, ronde: run ? run.ronde : 1, velden: run ? run.velden : 0,
      tempo: run ? 1 + 0.12 * (run.ronde - 1) : 1, beste: run ? run.beste || 0 : 0, ringen: [], stenen: [], ballen: [], caps: [], lasers: [], tekst: [], x: {}, bat: { x: W / 2, w: vg.rustig ? 150 : 110, doel: W / 2 },
      macht: { plak: 0, laser: 0, breed: 0, koel: 0 }, groepKlaar: new Set(), klaar: false, verloren: false, herkansing: false,
      laatste: null, doorbraak: false, kogelKlok: 0, combo: 0, kaart: null, kaartGezien: {} };
    S.stenen = L.bouw();
    S.totaal = over();
    // Apart van het periodiek systeem, zonder invloed op score, balbaan of leveldoelen.
    S.olifant = !run && L === L_PS && !M.isRetro() && window.SpeelhalOlifant && Math.random() < 0.24
      ? { x: W / 2 - 43, y: 48, w: 86, h: 16 } : null;
    nieuweBal(true);
    info(run ? 'Veld ' + (S.velden + 1) + ': ' + L.naam : L.naam, L.uitleg, L.tip || 'Spatie of LANCEER om de bal weg te schieten. Mik met de plek waar de bal je batje raakt.');
    if (L.start) L.start();
    if (L.regel) kaart('regel', L.regel[0], L.regel[1], '#ffe14d');
  }
  function startArcade() {
    SH.groot(); nieuwLevel(0, { score: 0, levens: 3, ronde: 1, velden: 0 }); toon('spel'); SH.klank('start');
  }
  function volgendVeld() {
    const velden = S.velden + 1, i = S.i + 1, ronde = 1 + Math.floor(i / ARCADE.length);
    nieuwLevel(i, { score: S.score, levens: S.levens, ronde, velden, beste: S.beste });
    if (ronde > 1 && i % ARCADE.length === 0) zweef('RONDE ' + ronde + ': SNELLER!', W / 2, 330, '#ffe14d', 26);
  }
  function nieuweBal(vast) {
    S.ballen = [{ x: S.bat.x, y: 488, vx: 0, vy: 0, vast: vast ? 0 : null, spoor: [] }];
  }
  const snelheid = () => (vg.rustig ? 260 : S.L.snel + Math.min(140, S.t * 1.2)) * (S.tempo || 1) * (S.macht.koel > 0 ? 0.65 : 1);
  const over = () => S.stenen.filter(s => !s.weg && s.telt).length;

  /* ---------- uitlegkaartje bij een speciale gebeurtenis ---------- */
  function kaart(sleutel, titel, tekstK, kleur, slot) {
    if (S.arcade) { $('melding').textContent = titel + '. ' + tekstK; return; }
    const nu = S.t, vorige = S.kaartGezien[sleutel];
    if (vorige != null && nu - vorige < 8) return;
    S.kaartGezien[sleutel] = nu;
    S.kaart = { titel, tekst: tekstK, kleur: kleur || '#ffe14d', slot, t: 4.5 };
    $('melding').textContent = titel + '. ' + tekstK;
  }
  function regels(t, maxW) {
    const woorden = t.split(' '), uit = []; let r = '';
    for (const w of woorden) { const p = r ? r + ' ' + w : w; if (g.measureText(p).width > maxW && r) { uit.push(r); r = w; } else r = p; }
    if (r) uit.push(r); return uit;
  }
  function tekenKaart() {
    const k = S.kaart; if (!k) return;
    g.font = '15px ' + LETTER;
    const rg = regels(k.tekst, 560).slice(0, 3), h = 34 + rg.length * 19, x = W / 2 - 310, y = 486 - h - 8;
    g.globalAlpha = Math.min(1, k.t * 2) * 0.92;
    g.fillStyle = 'rgba(10,9,30,.95)'; g.beginPath(); g.roundRect(x, y, 620, h, 10); g.fill();
    g.strokeStyle = k.kleur; g.lineWidth = 2; g.stroke();
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    let tx = x + 16;
    if (k.slot) { slotje(x + 30, y + 22, S.macht.laser > 0); tx = x + 54; }
    g.fillStyle = k.kleur; g.font = '700 16px ' + LETTER; g.fillText(k.titel, tx, y + 23);
    g.fillStyle = '#ecf3ff'; g.font = '15px ' + LETTER;
    rg.forEach((r, i) => g.fillText(r, x + 16, y + 44 + i * 19));
    g.globalAlpha = 1;
  }

  /* ---------- acties ---------- */
  function actie() {
    if (!S || fase !== 'spel') return;
    const vast = S.ballen.filter(b => b.vast != null);
    if (vast.length) { SH.klank('tik'); vast.forEach(b => { const a = -Math.PI / 2 + b.vast / (S.bat.w / 2) * 0.9 + (b.vast === 0 ? 0.25 : 0); b.vx = Math.cos(a); b.vy = Math.sin(a); b.vast = null; }); return; }
    if (S.macht.laser > 0 && S.kogelKlok <= 0) {
      S.lasers.push({ x: S.bat.x - S.bat.w / 2 + 10, y: 492 }, { x: S.bat.x + S.bat.w / 2 - 10, y: 492 }); S.kogelKlok = 0.28;
    }
  }

  const CAPS = [
    { k: 'U', naam: 'Uitzetten', uitleg: 'Warm metaal zet uit: je batje wordt breder.', kleur: '#5dff8f', kans: 5 },
    { k: 'P', naam: 'Plakken', uitleg: 'De bal plakt aan je batje. Spatie schiet hem weg.', kleur: '#3ee8ff', kans: 4 },
    { k: 'L', naam: 'Laser', uitleg: 'Fotonen! Spatie schiet laserstralen.', kleur: '#ff5a6e', kans: 3 },
    { k: 'S', naam: 'Splijting', uitleg: 'Kernsplijting: je bal splitst in drie.', kleur: '#ff9b3d', kans: 4 },
    { k: 'A', naam: 'Afkoelen', uitleg: 'Lagere temperatuur: deeltjes bewegen trager. De bal ook.', kleur: '#8fb3ff', kans: 4 },
    { k: '+', naam: 'Extra leven', uitleg: 'Een extra leven.', kleur: '#ff4fd8', kans: 1 },
    { k: 'D', naam: 'Doorbraak', uitleg: 'Rechts gaat een deur open. Rijd erdoor en het level is klaar.', kleur: '#ffe14d', kans: 1 }
  ];
  function misschienCapsule(st) {
    const L = S.L;
    if (S.ballen.length > (L.maxBallenKap || 1) || Math.random() > (L.kapKans || 0.2)) return;
    const kans = cp => (L.kansen && L.kansen[cp.k] != null ? L.kansen[cp.k] : cp.kans);
    const pool = CAPS.filter(cp => !(cp.k === 'D' && (L.geenDeur || S.doorbraak || over() > 0.4 * S.totaal)) && kans(cp) > 0);
    let r = Math.random() * pool.reduce((a, cp) => a + kans(cp), 0);
    const cp = pool.find(x => (r -= kans(x)) < 0) || pool[0];
    S.caps.push({ cp, x: st.x + st.w / 2, y: st.y + st.h / 2, t: 0 });
  }
  function pakCapsule(cp) {
    zweef(cp.naam.toUpperCase() + '!', S.bat.x, 450, cp.kleur, 18);
    $('melding').textContent = cp.naam + '. ' + cp.uitleg;
    S.score += 100;
    if (cp.k !== 'P') S.macht.plak = 0;
    if (cp.k !== 'L') S.macht.laser = 0;
    if (cp.k === 'U') { S.macht.breed = 20; }
    if (cp.k === 'P') S.macht.plak = 20;
    if (cp.k === 'L') S.macht.laser = 15;
    if (cp.k === 'A') S.macht.koel = 12;
    if (cp.k === '+') S.levens = Math.min(6, S.levens + 1);
    if (cp.k === 'D') S.doorbraak = true;
    if (cp.k === 'S') {
      const b = S.ballen.find(x => x.vast == null) || S.ballen[0];
      if (b.vast != null) { b.vast = null; b.vx = 0.3; b.vy = -1; }
      const extra = [-0.5, 0.5].map(d => { const a = Math.atan2(b.vy, b.vx) + d; return { x: b.x, y: b.y, vx: Math.cos(a), vy: Math.sin(a), vast: null, spoor: [] }; });
      S.ballen.push(...extra);
    }
    if (S.L.pak) S.L.pak(cp);
  }

  /* ---------- botsen ---------- */
  function raak(st, b, laser) {
    const L = S.L;
    const mx = st.x + st.w / 2, my = st.y + st.h / 2;
    if (L.raak && L.raak(st, !!laser, b) === false) {
      st.flits = 0.12; deel.knal(mx, my, '#ffffff', 4, 70, 0.25, 2); SH.klank('bijna'); return;
    }
    st.hp--; st.flits = 0.25;
    S.ringen.push({ x: mx, y: my, r: 6, t: 0.35, kleur: st.hp > 0 ? '#ffffff' : st.kleur });
    if (st.hp > 0) {
      if (L.deuk) L.deuk(st);
      deel.knal(mx, my, '#ffffff', 6, 90, 0.3, 2); SH.klank('raak', 0);
      S.score += 20; return;
    }
    st.weg = true; S.combo++;
    S.beste = Math.max(S.beste, S.combo);
    S.score = Math.max(0, S.score + 50 + 10 * Math.min(10, S.combo) + (st.bonus || 0));
    SH.klank('raak', Math.min(12, S.combo) * 2);
    if (S.combo >= 2) zweef('COMBO ×' + S.combo, mx, my - 22, S.combo >= 5 ? '#ffe14d' : '#5dff8f', S.combo >= 5 ? 20 : 17);
    deel.knal(st.x + st.w / 2, st.y + st.h / 2, st.kleur, 18, 200, 0.7, 3, 120);
    schud.start(3, 0.12);
    if (st.naam && st.soort !== 'element') zweef(st.naam, st.x + st.w / 2, st.y + st.h / 2, st.kleur, 15);
    else if (st.soort === 'element' && L === L_PS) zweef(st.naam, st.x + st.w / 2, st.y + st.h / 2, st.kleur, 15);
    $('melding').textContent = (st.naam || 'Steen') + ' weg.';
    if (L.weg) L.weg(st);
    misschienCapsule(st);
    controleerKlaar();
  }
  function controleerKlaar() {
    if (!S || S.klaar) return;
    if (S.L.klaar ? S.L.klaar() : over() === 0) levelKlaar();
  }
  function botsSteen(b, r) {
    for (const st of S.stenen) {
      if (st.weg || st.groei > 0) continue;
      const nx = Math.max(st.x, Math.min(b.x, st.x + st.w)), ny = Math.max(st.y, Math.min(b.y, st.y + st.h));
      const dx = b.x - nx, dy = b.y - ny;
      if (dx * dx + dy * dy > r * r) continue;
      // terugkaatsen langs de as met de kleinste overlap
      const ox = Math.min(b.x + r - st.x, st.x + st.w - (b.x - r)), oy = Math.min(b.y + r - st.y, st.y + st.h - (b.y - r));
      if (ox < oy) { b.vx = b.x < st.x + st.w / 2 ? -Math.abs(b.vx) : Math.abs(b.vx); }
      else { b.vy = b.y < st.y + st.h / 2 ? -Math.abs(b.vy) : Math.abs(b.vy); }
      raak(st, b, false);
      return true;
    }
    return false;
  }

  function raakOlifant(x, y, rx = 0, ry = rx) {
    const o = S.olifant;
    if (!o || M.isRetro() || x + rx < o.x || x - rx > o.x + o.w || y + ry < o.y || y - ry > o.y + o.h) return;
    S.olifant = null;
    $('melding').textContent = 'Geheim mascotteblok geraakt!';
    zweef('Mascotte gevonden!', x, o.y + 32, '#ffe18a', 14);
    if (!zacht()) deel.knal(x, o.y + o.h / 2, '#70dacf', 12, 72, 0.42, 2);
  }

  /* ---------- update ---------- */
  function update(dt) {
    S.t += dt;
    for (const k in S.macht) S.macht[k] = Math.max(0, S.macht[k] - dt);
    S.kogelKlok -= dt;
    const bat = S.bat, doelW = S.macht.breed > 0 ? 190 : vg.rustig ? 150 : 110;
    bat.w += (doelW - bat.w) * Math.min(1, dt * 8);
    if (toets.l) bat.doel -= 620 * dt;
    if (toets.r) bat.doel += 620 * dt;
    const maxX = S.doorbraak ? W + bat.w / 2 : VX + 900 - bat.w / 2;
    bat.doel = Math.max(VX + bat.w / 2, Math.min(maxX, bat.doel));
    bat.x += (bat.doel - bat.x) * Math.min(1, dt * 18);
    if (S.doorbraak && bat.x - bat.w / 2 > VX + 900 - 20) { S.score += 2000; return levelKlaar(true); }
    if (S.L.update) S.L.update(dt);

    const v = snelheid(), r = 8;
    for (const b of S.ballen) {
      if (b.vast != null) { b.x = bat.x + b.vast; b.y = 492 - r; continue; }
      const stappen = Math.ceil(v * dt / 4);
      for (let k = 0; k < stappen; k++) {
        b.x += b.vx * v * dt / stappen; b.y += b.vy * v * dt / stappen;
        if (b.x < VX + r) { b.x = VX + r; b.vx = Math.abs(b.vx); }
        if (b.x > VX + 900 - r) { b.x = VX + 900 - r; b.vx = -Math.abs(b.vx); }
        if (b.y < 48 + r) { b.y = 48 + r; b.vy = Math.abs(b.vy); }
        // batje
        if (b.vy > 0 && b.y + r >= 492 && b.y + r <= 506 && Math.abs(b.x - bat.x) <= bat.w / 2 + r) {
          const rel = Math.max(-1, Math.min(1, (b.x - bat.x) / (bat.w / 2)));
          const a = -Math.PI / 2 + rel * 1.05;
          b.vx = Math.cos(a); b.vy = Math.sin(a); b.y = 492 - r; S.combo = 0; SH.klank('tik');
          deel.knal(b.x, 494, '#ecf3ff', 5, 80, 0.3, 2);
          if (S.macht.plak > 0) { b.vast = b.x - bat.x; break; }
        }
        raakOlifant(b.x, b.y, r);
        if (botsSteen(b, r)) break;
      }
      if (S.klaar) return;
      // voorkom te vlakke en te steile banen (anders blijft de bal eindeloos in één kolom stuiteren)
      if (b.vast == null) {
        if (Math.abs(b.vy) < 0.3) b.vy = b.vy < 0 ? -0.3 : 0.3;
        if (Math.abs(b.vx) < 0.2) b.vx = b.vx < 0 ? -0.2 : 0.2;
        const n = Math.hypot(b.vx, b.vy); b.vx /= n; b.vy /= n;
      }
      b.spoor.push([b.x, b.y]); if (b.spoor.length > 10) b.spoor.shift();
    }
    const voor = S.ballen.length;
    S.ballen = S.ballen.filter(b => b.y < H + 20);
    if (!S.ballen.length && voor) balKwijt();
    if (S.klaar) return;
    // capsules
    for (const cp of S.caps) { cp.y += 140 * dt; cp.t += dt; }
    S.caps = S.caps.filter(cp => {
      if (cp.y > 482 && cp.y < 512 && Math.abs(cp.x - bat.x) < bat.w / 2 + 18) { pakCapsule(cp.cp); return false; }
      return cp.y < H + 20;
    });
    // laser
    for (const l of S.lasers) {
      const vorigY = l.y;
      l.y -= 700 * dt;
      raakOlifant(l.x, (l.y + vorigY) / 2, 1.5, (vorigY - l.y) / 2);
      const st = S.stenen.find(s => !s.weg && !(s.groei > 0) && l.x > s.x && l.x < s.x + s.w && l.y > s.y && l.y < s.y + s.h);
      if (st) { raak(st, null, true); l.weg = true; if (S.klaar) return; }
    }
    S.lasers = S.lasers.filter(l => !l.weg && l.y > 40);
    for (const s of S.stenen) { s.flits = Math.max(0, s.flits - dt); s.groei = Math.max(0, s.groei - dt); }
    if (S.laatste) { S.laatste.t -= dt; if (S.laatste.t <= 0) S.laatste = null; }
    S.ringen.forEach(rg => { rg.t -= dt; rg.r += 160 * dt; }); S.ringen = S.ringen.filter(rg => rg.t > 0);
    if (S.kaart) { S.kaart.t -= dt; if (S.kaart.t <= 0) S.kaart = null; }
    S.tekst.forEach(t => { t.t -= dt; t.y -= 18 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
  }
  function balKwijt() {
    S.levens--; schud.start(8, 0.35); SH.klank('fout'); S.combo = 0;
    deel.knal(S.bat.x, 500, '#ff5a6e', 30, 220, 0.8, 3);
    S.macht = { plak: 0, laser: 0, breed: 0, koel: 0 }; S.caps = []; S.lasers = [];
    if (S.levens <= 0) return gameOver();
    zweef('Bal kwijt!', W / 2, 400, '#ff8a8a', 22);
    $('melding').textContent = 'Bal kwijt. Nog ' + S.levens + ' levens.';
    nieuweBal(true);
  }
  const zweef = (tekst, x, y, kl, px) => S.tekst.push({ tekst, x, y, kleur: kl, px: px || 15, t: 1.6 });

  /* ---------- tekenen ---------- */
  function tekenSteen(st) {
    if (S.L.tekenSteen && S.L.tekenSteen(st) !== false) return;
    const kl = st.flits > 0 ? '#ffffff' : (st.max > 1 && st.hp < st.max ? tint(st.kleur, -0.3) : st.kleur);
    const cx = st.x + st.w / 2, cy = st.y + st.h / 2, sc = st.groei > 0 ? 1 - st.groei : 1;
    if (sc < 1) { g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy); }
    if (st.vorm === 'rond') M.bol(g, cx, cy, st.r || st.w / 2, kl);
    else M.blok(g, st.x, st.y, st.w, st.h, kl, 5);
    if (st.max > 1 && st.hp > 1 && st.vorm === 'rond') { g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, (st.r || st.w / 2) + 2.5, 0, 7); g.stroke(); }
    if (st.tekst) {
      g.fillStyle = st.tekstKleur || '#0b0a1e'; g.font = `700 ${st.px || 15}px ${LETTER}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(st.tekst, cx, cy + 1); g.textBaseline = 'alphabetic';
    }
    if (sc < 1) g.restore();
  }
  function teken(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.save();
    schud.toepassen(g, dt);
    M.achtergrond(g, W, H, S.t, '#0b0a24', '#04030c', '#b38cff');
    // raster op de achtergrond (periodiek systeem-vakjes)
    if (!M.isRetro() && S.L.raster) {
      g.strokeStyle = 'rgba(120,110,200,.08)'; g.lineWidth = 1;
      for (let x = VX; x <= VX + 900; x += BW) { g.beginPath(); g.moveTo(x, 48); g.lineTo(x, 500); g.stroke(); }
    }
    // zijmuren
    g.fillStyle = M.isRetro() ? '#5f574f' : '#1c1a3a'; g.fillRect(0, 40, VX, H); g.fillRect(VX + 900, 40, W - VX - 900, H);
    if (S.doorbraak) {
      const a = zacht() ? 0.5 : 0.5 + 0.5 * Math.sin(S.t * 6);
      g.fillStyle = `rgba(255,225,77,${0.4 + a * 0.4})`; g.fillRect(VX + 900, 470, W - VX - 900, 50);
      M.gloed(g, VX + 915, 495, 50, '#ffe14d', 0.6);
      tekst('UIT →', VX + 870, 462, '#ffe14d', 14);
    }
    const o = S.olifant;
    if (o && !M.isRetro()) {
      g.save();
      g.fillStyle = '#211836'; g.strokeStyle = '#ffe18a'; g.lineWidth = 1;
      g.fillRect(o.x, o.y, o.w, o.h); g.strokeRect(o.x + 0.5, o.y + 0.5, o.w - 1, o.h - 1);
      window.SpeelhalOlifant(g, o.x + 13, o.y + 8, 21);
      g.font = '700 11px ' + LETTER; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillStyle = '#fff5e3'; g.fillText('BONUS', o.x + 26, o.y + 8);
      g.restore();
    }
    if (S.L.tekenOnder) S.L.tekenOnder();
    for (const st of S.stenen) if (!st.weg) tekenSteen(st);
    g.textBaseline = 'alphabetic';
    if (S.L.tekenBoven) S.L.tekenBoven();
    // capsules
    for (const cp of S.caps) {
      M.gloed(g, cp.x, cp.y, 30, cp.cp.kleur, 0.5);
      M.blok(g, cp.x - 18, cp.y - 9, 36, 18, cp.cp.kleur, 9);
      g.fillStyle = '#07060f'; g.font = '700 14px ' + LETTER; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(cp.cp.k, cp.x, cp.y + 1); g.textBaseline = 'alphabetic';
    }
    // lasers
    for (const l of S.lasers) { M.gloed(g, l.x, l.y, 16, '#ff5a6e', 0.7); g.fillStyle = '#ffd0d6'; g.fillRect(l.x - 1.5, l.y - 10, 3, 14); }
    // batje
    const bat = S.bat, bk = S.macht.laser > 0 ? '#ff5a6e' : S.macht.plak > 0 ? '#3ee8ff' : '#c9d3e2';
    M.gloed(g, bat.x, 498, bat.w * 0.7, bk, 0.35);
    M.blok(g, bat.x - bat.w / 2, 492, bat.w, 14, bk, 7);
    g.fillStyle = '#ff5a6e'; g.fillRect(bat.x - bat.w / 2 + 4, 495, 6, 8); g.fillRect(bat.x + bat.w / 2 - 10, 495, 6, 8);
    // ballen met spoor
    for (const b of S.ballen) {
      if (!M.isRetro()) b.spoor.forEach(([x, y], k) => { g.globalAlpha = k / b.spoor.length * 0.35; g.fillStyle = '#9fe9ff'; g.beginPath(); g.arc(x, y, 2 + k * 0.5, 0, 7); g.fill(); });
      g.globalAlpha = 1;
      M.gloed(g, b.x, b.y, 26, S.macht.koel > 0 ? '#8fb3ff' : '#9fe9ff', 0.7);
      M.bol(g, b.x, b.y, 8, '#e9f6ff');
    }
    deel.teken(g);
    // trefferring: laat zien wáár je raakte (ook zonder geluid of kleur)
    for (const rg of S.ringen) { g.globalAlpha = Math.max(0, rg.t / 0.35); g.strokeStyle = rg.kleur; g.lineWidth = 3; g.beginPath(); g.arc(rg.x, rg.y, rg.r, 0, 7); g.stroke(); }
    g.globalAlpha = 1;
    // eerste actie: zeg wat je moet doen zolang de bal op het batje ligt
    if (S.ballen.some(b => b.vast != null) && !S.macht.plak) {
      const a = zacht() ? 1 : 0.7 + 0.3 * Math.sin(S.t * 4);
      g.globalAlpha = a; tekst('TIK OF SPATIE: LANCEER', S.bat.x, 468, '#ffe14d', 16); g.globalAlpha = 1;
    }
    // zwevende teksten
    for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t * 1.5); tekst(t.tekst, Math.max(120, Math.min(W - 120, t.x)), t.y, t.kleur, t.px); }
    g.globalAlpha = 1;
    tekenKaart();
    M.vignet(g, W, H, 0.45);
    g.restore();
    // balk bovenin
    g.fillStyle = 'rgba(7,6,15,.92)'; g.fillRect(0, 0, W, 40);
    g.textAlign = 'left'; g.font = '12px "Press Start 2P", monospace'; g.fillStyle = '#ffe14d';
    g.fillText(S.arcade ? 'VELD ' + (S.velden + 1) + ' ' + S.L.naam.toUpperCase() : (S.i + 1) + '. ' + S.L.naam.toUpperCase().replace('EINDBAAS: ', ''), 12, 26);
    g.fillStyle = '#ecf3ff'; g.fillText(String(S.score).padStart(6, '0'), 360, 26);
    if (S.combo >= 2) { g.fillStyle = '#5dff8f'; g.fillText('×' + S.combo, 440, 26); }
    g.fillStyle = '#ff6b9a'; g.fillText('♥ ' + S.levens, 500, 26);
    const actief = [['U', 'breed'], ['P', 'plak'], ['L', 'laser'], ['A', 'koel']].filter(([, k]) => S.macht[k] > 0).map(([l, k]) => l + Math.ceil(S.macht[k]));
    g.textAlign = 'right'; g.fillStyle = '#5dff8f'; g.font = '700 16px ' + LETTER;
    g.fillText(actief.join(' ') + '  ' + (S.L.hud ? S.L.hud() : over() + ' over'), W - 12, 26);
    M.naTeken(c);
  }
  function tekst(t, x, y, kl, px) {
    g.textAlign = 'center'; g.font = '700 ' + px + 'px ' + LETTER;
    g.lineWidth = 4; g.strokeStyle = 'rgba(5,4,15,.9)'; g.strokeText(t, x, y); g.fillStyle = kl; g.fillText(t, x, y);
  }

  /* ---------- einde ---------- */
  function levelKlaar(viaDeur) {
    if (S.klaar) return;
    S.klaar = true;
    if (S.arcade) {
      const bonus = 500 + 100 * S.levens; S.score += bonus; SH.klank('goed');
      zweef('VELD GEHAALD! +' + bonus, W / 2, 300, '#5dff8f', 26);
      deel.knal(W / 2, 300, '#5dff8f', 50, 320, 1.2, 4);
      $('melding').textContent = 'Veld gehaald. Bonus ' + bonus + '. Score ' + S.score + '.';
      S.doorgaan = 0.8;
      return;
    }
    const L = S.L, sterren = vg.rustig ? 1 : 1 + (S.levens >= 3 ? 1 : 0) + (S.t < L.tijd ? 1 : 0);
    vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
    const laatste = S.i + 1 >= LEVELS.length;
    eind(viaDeur ? 'DOORBRAAK!' : laatste ? 'GEWONNEN!' : 'LEVEL GEHAALD!',
      `Klaar in ${Math.round(S.t)} s. Score: ${S.score}. ` + (L.eind && !viaDeur ? L.eind() : '') + (laatste ? ' Je hebt alle levels gehaald!' : ''), sterren, true);
  }
  function gameOver() {
    if (S.arcade) {
      S.klaar = true; const vorige = SH.ranglijst('elementenbreker')[0];
      const beter = !vorige || S.score > vorige.score;
      return eind('GAME OVER', `Je haalde ${S.velden} ${S.velden === 1 ? 'veld' : 'velden'}. Score: ${S.score}. Langste combo: ${S.beste}.` +
        (vorige ? (beter ? ' Dat is je beste score op dit apparaat!' : ` Beste op dit apparaat: ${vorige.score}.`) : ''), 0, false);
    }
    if (!S.herkansing && vg.vragen && VRAGEN.length) return stelVraag();
    S.klaar = true; eind('GAME OVER', `${S.L.rest ? S.L.rest() : 'Nog ' + over() + ' stenen over.'} Score: ${S.score}.`, 0, false);
  }
  function eind(titel, tekstE, sterren, gehaald) {
    $('eindTitel').textContent = titel; $('eindTekst').textContent = tekstE;
    $('eindSterren').textContent = S.arcade ? '' : '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
    $('eindOpname').textContent = S.arcade ? 'Tip: raak blokken achter elkaar zonder dat de bal je batje raakt. Zo groeit je combo, en je score.'
      : `Sterren: gehaald · nog minstens 3 levens · binnen ${minuten(S.L.tijd)}.` + (vg.rustig ? ' Rustige instap: maximaal 1 ster.' : '');
    $('volgende').hidden = !(gehaald && S.i + 1 < LEVELS.length);
    S.eindScore = S.score; $('eindRecord').hidden = !(S.score > 0 && SH.isRecord('elementenbreker', S.score));
    $('bewaar').disabled = false; $('letters').value = '';
    toon('eind'); $('melding').textContent = titel + '. ' + tekstE;
    if (!$('eindRecord').hidden) SH.klank('record');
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
        if (i === v.a) { $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || ''); setTimeout(() => { S.levens = 3; nieuweBal(true); toon('spel'); }, 1600); }
        else { $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || ''); $('vraagSla').textContent = 'Verder'; }
      };
      box.appendChild(b);
    });
    $('vraagSla').textContent = 'Overslaan';
    $('vraagSla').onclick = () => { S.klaar = true; eind('GAME OVER', `${S.L.rest ? S.L.rest() : ''} Score: ${S.score}.`, 0, false); };
    toon('vraag');
  }

  /* ---------- schermen en invoer ---------- */
  const schermen = ['menu', 'pauze', 'vraag', 'eind'];
  function toon(naam) {
    toets.l = toets.r = false;
    mikGebaar = null;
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
    $('rustig').setAttribute('aria-pressed', String(vg.rustig)); $('vragenAan').setAttribute('aria-pressed', String(vg.vragen));
    vg.level = Math.min(vg.level, vg.open - 1, LEVELS.length - 1);
    const box = $('levelknoppen');
    box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
    box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
    const r = SH.ranglijst('elementenbreker');
    $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
      r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
    M.lookKnoppen();
  }
  function start(i) { SH.groot(); vg.level = Math.min(i, LEVELS.length - 1); bewaarVg(); nieuwLevel(vg.level); toon('spel'); }
  function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
  const toets = { l: false, r: false };
  let mikGebaar = null;
  addEventListener('keydown', e => {
    if (e.target === $('letters')) return;
    if (fase === 'spel') {
      if (e.key === ' ' && !e.target.closest?.('button, a')) { e.preventDefault(); if (!e.repeat) actie(); }
      if (e.key === 'ArrowLeft' || e.key === 'a') { toets.l = true; e.preventDefault(); }
      if (e.key === 'ArrowRight' || e.key === 'd') { toets.r = true; e.preventDefault(); }
    }
    if (e.key === 'p' || e.key === 'P') pauze();
    if ((e.key === 'r' || e.key === 'R') && fase === 'eind') $('opnieuw').click();
  });
  addEventListener('keyup', e => {
    if (e.key === 'ArrowLeft' || e.key === 'a') toets.l = false;
    if (e.key === 'ArrowRight' || e.key === 'd') toets.r = false;
  });
  addEventListener('blur', () => { toets.l = toets.r = false; mikGebaar = null; });
  document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
  // Met je vinger slepen om te mikken, kort tikken om te lanceren.
  function volg(e) {
    if (!S || fase !== 'spel') return;
    const r = c.getBoundingClientRect(); S.bat.doel = (e.clientX - r.left) / r.width * W;
  }
  c.addEventListener('pointerdown', e => {
    if (fase !== 'spel' || !e.isPrimary || e.button !== 0) return;
    volg(e);
    if (e.pointerType === 'mouse') { actie(); return; }
    mikGebaar = { id: e.pointerId, x: e.clientX, y: e.clientY, gesleept: false };
    c.setPointerCapture(e.pointerId);
  });
  c.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { volg(e); return; }
    if (mikGebaar?.id !== e.pointerId) return;
    if (Math.hypot(e.clientX - mikGebaar.x, e.clientY - mikGebaar.y) > 8) mikGebaar.gesleept = true;
    volg(e);
  });
  c.addEventListener('pointerup', e => {
    if (mikGebaar?.id !== e.pointerId) return;
    const tik = !mikGebaar.gesleept && Math.hypot(e.clientX - mikGebaar.x, e.clientY - mikGebaar.y) <= 8;
    mikGebaar = null;
    if (tik) actie();
  });
  c.addEventListener('lostpointercapture', e => { if (mikGebaar?.id === e.pointerId) mikGebaar = null; });
  const vasthouden = (knop, k) => {
    knop.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.preventDefault(); knop.setPointerCapture(e.pointerId); toets[k] = true;
    });
    knop.addEventListener('lostpointercapture', () => { toets[k] = false; });
    const actietoets = e => e.key === ' ' || e.key === 'Enter';
    knop.addEventListener('keydown', e => { if (actietoets(e)) { e.preventDefault(); toets[k] = true; } });
    knop.addEventListener('keyup', e => { if (actietoets(e)) toets[k] = false; });
    knop.addEventListener('blur', () => { toets[k] = false; });
  };
  vasthouden($('knopLinks'), 'l'); vasthouden($('knopRechts'), 'r');
  $('knopActie').onclick = actie;
  $('knopPauze').onclick = pauze; $('verder').onclick = pauze;
  $('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
  $('vragenAan').onclick = () => { vg.vragen = !vg.vragen; bewaarVg(); vulMenu(); };
  SH.geluidKnop($('geluid'));
  $('speel').onclick = startArcade;
  $('start').onclick = () => start(vg.level);
  $('pauzeOpnieuw').onclick = $('opnieuw').onclick = () => (S.arcade ? startArcade() : start(S.i));
  $('volgende').onclick = () => start(S.i + 1);
  $('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
  $('bewaar').onclick = () => { SH.voegToe('elementenbreker', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

  /* ---------- testhaak (alleen met #test): automatische speler en versnelling ---------- */
  const T = { auto: false, tempo: 1, onsterfelijk: true, off: null };
  function autopilot() {
    if (S.ballen.some(x => x.vast != null)) { actie(); return; }
    if (S.macht.laser > 0) actie();
    const b = S.ballen.filter(x => x.vy > 0).sort((p, q) => q.y - p.y)[0] || S.ballen[0];
    if (!b) return;
    if (b.vy < 0 || b.y < 300) T.off = null;
    else if (T.off == null) T.off = (Math.random() - 0.5) * S.bat.w * 0.8;
    S.bat.doel = S.bat.x = Math.max(VX + S.bat.w / 2, Math.min(VX + 900 - S.bat.w / 2, b.x + (T.off || 0)));
    if (T.onsterfelijk) S.levens = Math.max(S.levens, 2);
  }

  let vorige = 0;
  function lus(nu) {
    const dt = Math.min(0.033, (nu - vorige) / 1000 || 0); vorige = nu;
    if (fase === 'spel' && S && !SH.draaiActief()) {
      if (S.doorgaan > 0) {
        S.doorgaan -= dt;
        if (S.doorgaan <= 0) volgendVeld();
      } else if (!S.klaar) {
        const n = TEST ? T.tempo : 1;
        for (let k = 0; k < n && fase === 'spel' && !S.klaar; k++) { if (TEST && T.auto) autopilot(); update(dt); deel.update(dt); }
      }
    }
    if (S) teken(dt); else { g.fillStyle = '#05040f'; g.fillRect(0, 0, W, H); }
    if (S) $('knopActie').textContent = S.ballen.some(b => b.vast != null) ? 'LANCEER' : S.macht.laser > 0 ? 'LASER' : '—';
    requestAnimationFrame(lus);
  }
  function pas() { SH.pasAan(c, W, H, $('info'), $('bediening')); }
  addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
  SH.draaiScherm();
  pas(); vulMenu(); toon('menu');
  requestAnimationFrame(lus);
  if (TEST) {
    window.__EB = () => S;
    window.__EBtest = { T, start, startArcade, levels: LEVELS.length, geef: k => pakCapsule(CAPS.find(cp => cp.k === k)), vg };
  }
})();
