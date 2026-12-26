/* Cirkelduik — arcadehandbal, 3 tegen 3 plus keeper. Eigen spel voor de Speelhal van Oefenlab.
   Aanval: je bestuurt de speler mét bal (stuiten mag). PASS = naar de vrijste medespeler. SCHIET = sprongworp:
   houd ingedrukt, een richtkruis zwaait over het doel, laat los om te gooien.
   Verdediging: je bestuurt de verdediger die het dichtst bij de bal staat. BLOK = armen omhoog. */
(() => {
'use strict';
const SH = window.Speelhal || { instellingen: {}, zet() {}, ranglijst: () => [], isRecord: () => false, voegToe() {}, minderBeweging: () => false, pasAan() {}, draaiScherm() {}, groot() {}, lees: (k, d) => d, bewaar() {} };
const S = window.Sport, CD = window.CD, { W, H } = S;
const $ = id => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d');
const laag = document.createElement('canvas'); laag.width = W; laag.height = H; const lctx = laag.getContext('2d');
const isRetro = () => (SH.instellingen.look || 'modern') === 'retro';   // zelfde standaard als de hal (Modern); een eigen keuze blijft gelden
const zacht = () => SH.minderBeweging();
const geluid = S.geluid(SH);

/* ---------- veld: een helft van 20 × 20 m. x = breedte, z = afstand tot de doellijn (z = 0 is de doellijn) ---------- */
// Arcade: het doel is groter dan in het echt (echt: 3 × 2 m), zodat je de hoeken goed kunt mikken.
const BR = 20, LEN = 20, HALF = 2.5, DOEL = { x1: 10 - 2.5, x2: 10 + 2.5, h: 2.4 }, MIDX = 10;
// Ingezoomd met grote spelers; de camera schuift mee met de bal (naar het doel toe en ervan af).
const cam = S.camera({ lengte: LEN, breedte: LEN, midx: MIDX, cx: W / 2, y0: 150, px: 23, pz: 10.5, ph: 33, zoom: 1.35, volgAs: 'z', volgMin: 0, volgMax: 6 });
const NIVEAU = { makkelijk: { snel: 4.6, keeper: 0.3, raad: 0.35, ai: 0.7, zwaai: 1.25 }, normaal: { snel: 5.3, keeper: 0.22, raad: 0.5, ai: 1, zwaai: 1 }, moeilijk: { snel: 6, keeper: 0.16, raad: 0.65, ai: 1.25, zwaai: 0.8 } };
// afstand tot het doel (tot het stuk doellijn tussen de palen)
const dDoel = p => { const x = Math.max(DOEL.x1, Math.min(DOEL.x2, p.x)); return Math.hypot(p.x - x, p.z); };
const inGebied = p => dDoel(p) < 6;

let schaal = 3;
function maat() {
  SH.pasAan(cv, W, H, $('info'), $('bediening'));
  const cssW = parseFloat(cv.style.width) || W * 2, dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pw = Math.min(1600, Math.max(W, Math.round(cssW * dpr)));
  if (cv.width !== pw) { cv.width = pw; cv.height = Math.round(pw * H / W); }
  schaal = cv.width / W;
}
window.addEventListener('resize', maat);

/* ---------- toestand ---------- */
const inv = S.invoer(cv, { ' ': 'actie', z: 'actie', x: 'schiet', enter: 'schiet', shift: 'turbo' });
let scherm = 'menu', wed = null, spelers = [], bal = S.nieuweBal(), T = 0, berichten = [], demo = false, vraagOpen = null, richt = null, turbo = 1;
const keuze = id => { const b = document.querySelector(`[data-${id}][aria-pressed="true"]`); return b ? b.dataset[id] : null; };
const optie = id => { const b = $(id); return !!(b && b.getAttribute('aria-pressed') === 'true'); };

function nieuweWedstrijd(isDemo) {
  demo = !!isDemo;
  wed = { thuis: 0, gast: 0, helft: 1, sprites: BEELD.ok, klok: 90, aanval: 'thuis', score: 0, reeks: 0, heet: false,
    niveau: isDemo ? 'normaal' : (keuze('niveau') || 'normaal'), leren: !isDemo && optie('leren'), st: { schoten: 0, raak: 0, vragen: 0, goed: 0 }, banner: null };
  nieuweAanval('thuis', 'beginworp');
}
function maakSpelers(aanval) {
  const verd = aanval === 'thuis' ? 'gast' : 'thuis';
  const sp = (team, rol, nr, x, z, post) => ({ team, rol, nr, x, z, vx: 0, vz: 0, kijkX: 0, kijkZ: -1, stap: 0, armOp: false, tx: x, tz: z, post, vasthoud: 0, h: 0, vh: 0 });
  spelers = [
    sp(aanval, 'aanval', 9, 10, 12, { x: 10, z: 10 }), sp(aanval, 'aanval', 3, 4, 10, { x: 3.5, z: 9 }), sp(aanval, 'aanval', 6, 16, 10, { x: 16.5, z: 9 }),
    sp(verd, 'verdediging', 4, 10, 6.6), sp(verd, 'verdediging', 2, 6, 6.6), sp(verd, 'verdediging', 7, 14, 6.6),
    sp(verd, 'keeper', 1, 10, 0.8)
  ];
  const a = spelers.filter(p => p.rol === 'aanval'), v = spelers.filter(p => p.rol === 'verdediging');
  v.forEach((d, i) => d.man = a[i]);
}
function nieuweAanval(team, reden) {
  wed.aanval = team; wed.passief = null; wed.aanvalT = 0;
  maakSpelers(team);
  geefBal(spelers[0]);
  wed.pauze = 1.3;
  wed.banner = { tekst: team === 'thuis' ? 'JIJ VALT AAN' : CD.TEAMS[team].naam.toUpperCase() + ' VALLEN AAN', sub: reden || '', t: 1.3 };
  meld(team === 'thuis' ? 'Jij valt aan. Stuit de bal, pass en gooi met een sprongworp. Blijf met de bal uit het doelgebied.' : `De ${CD.TEAMS[team].naam} vallen aan. Je bestuurt de verdediger bij de bal. Houd BLOK ingedrukt om je armen op te steken.`);
}
/* ---------- één sprongworp: de standaardstart (#1901). Jij en de keeper; geen klok, geen vragen.
   De eerste worp zonder haast. Vanaf de tweede worp komt er een verdediger bij en telt de 3-secondenregel. ---------- */
const serieOpslag = () => (SH.lees ? SH.lees('cirkelduik_worp', null) : null) || { beste: 0 };
const hoekNaam = (x, h) => (h > 1.6 ? 'hoog ' : h < 0.8 ? 'laag ' : '') + (x < MIDX - 0.8 ? 'links' : x > MIDX + 0.8 ? 'rechts' : 'midden');
function nieuweAanvalProef(serie) {
  demo = false; richt = null;
  const sr = serie || { worpen: 0, raak: 0, reeks: 0, beste: serieOpslag().beste || 0, score: 0 };
  wed = { thuis: 0, gast: 0, helft: 1, sprites: BEELD.ok, klok: 999, aanval: 'thuis', score: sr.score || 0, reeks: 0, heet: false,
    niveau: keuze('niveau') || 'normaal', leren: false, st: { schoten: 0, raak: 0, vragen: 0, goed: 0 }, banner: null, proef: { serie: sr, einde: null, mik: null } };
  maakSpelers('thuis');
  const ik = spelers[0], kp = spelers.find(p => p.rol === 'keeper'), metVerdediger = sr.worpen >= 1;
  ik.x = 10 + (Math.random() - 0.5) * 3; ik.z = 10.5;
  spelers = metVerdediger ? [ik, spelers.find(p => p.rol === 'verdediging' && p.man === ik), kp] : [ik, kp];
  if (metVerdediger) { const v = spelers[1]; v.x = ik.x; v.z = 7.4; v.tx = v.x; v.tz = v.z; }
  geefBal(ik); wed.pauze = 0; wed.aanvalT = 0;
  wed.banner = metVerdediger ? { tekst: 'NU MET VERDEDIGER', sub: 'Blijf in beweging: stilstaan met de bal mag hooguit 3 seconden.', t: 1.4 }
    : { tekst: 'JOUW SPRONGWORP', sub: 'Houd SCHIET vast, laat los als het kruis in een hoek staat.', t: 1.6 };
  meld(metVerdediger ? 'Er staat nu een verdediger. Stilstaan met de bal mag hooguit 3 seconden. Spring vóór de lijn van het doelgebied.' : 'Eén sprongworp, zonder haast. Houd SCHIET vast: het kruis zwaait over het doel. Laat los als het in een hoek staat, ver van de keeper.');
}
function eindAanval(soort, tekst) {
  const P = wed.proef; if (P.einde) return;
  const sr = P.serie; sr.worpen++;
  if (soort === 'raak') { sr.raak++; sr.reeks++; if (sr.reeks > sr.beste) { sr.beste = sr.reeks; try { SH.bewaar('cirkelduik_worp', { beste: sr.beste }); } catch (e) {} } } else sr.reeks = 0;
  sr.score = wed.score; P.einde = { soort, tekst, t: 0 }; richt = null; inv.leeg(); document.body.classList.add('klaar');
  $('knopOpnieuw').focus({ preventScroll: true });
  meld(`${tekst}. ${sr.raak} van ${sr.worpen} worpen raak. Druk op Opnieuw, spatie of X voor een nieuwe worp.`);
}
function keeperTekst() { const P = wed.proef, k = keeper(); if (!P.mik || k.doelX == null) return ''; const goed = Math.abs(k.doelX - P.mik.x) < 0.05; return goed ? 'de keeper koos dezelfde kant' : 'de keeper koos de andere kant'; }
function opnieuwAanval() { const sr = wed && wed.proef ? wed.proef.serie : null; document.body.classList.remove('klaar'); nieuweAanvalProef(sr); inv.leeg(); cv.focus(); }

function geefBal(p) { bal.houder = p; bal.schot = null; bal.doel = null; p.vasthoud = 0; p.vx *= 0.4; p.vz *= 0.4; }
const aanvallers = () => spelers.filter(p => p.rol === 'aanval');
const verdedigers = () => spelers.filter(p => p.rol === 'verdediging');
const keeper = () => spelers.find(p => p.rol === 'keeper');
const ikVal = () => wed.aanval === 'thuis';
function bestuurd() {
  if (ikVal()) { if (bal.houder && bal.houder.rol === 'aanval') return bal.houder; if (bal.doel && bal.doel.rol === 'aanval') return bal.doel; return aanvallers().reduce((m, p) => S.afstand(p, bal) < S.afstand(m, bal) ? p : m); }
  return verdedigers().reduce((m, p) => S.afstand(p, bal) < S.afstand(m, bal) ? p : m);
}

/* ---------- berichten ---------- */
function toon(t, k, d, rij) { berichten = berichten.filter(b => b.rij !== (rij || 0)); berichten.push({ t, k, d, rij: rij || 0 }); }
function meld(t) { const m = $('melding'); if (m) m.textContent = t; }

/* ---------- beweging ---------- */
function beweeg(p, dx, dz, vmax, dt, acc) {
  const l = Math.hypot(dx, dz);
  const tvx = l > 0.05 ? dx / Math.max(1, l) * vmax : 0, tvz = l > 0.05 ? dz / Math.max(1, l) * vmax : 0;
  const k = Math.min(1, dt * (acc || 9));
  p.vx += (tvx - p.vx) * k; p.vz += (tvz - p.vz) * k;
  p.x = Math.max(0.3, Math.min(BR - 0.3, p.x + p.vx * dt)); p.z = Math.max(0.3, Math.min(16.5, p.z + p.vz * dt));   // tot 16,5 m: zo blijft iedereen in beeld
  if (Math.abs(p.vx) + Math.abs(p.vz) > 0.4) p.stap += Math.hypot(p.vx, p.vz) * dt * 2.2;
  // veldspelers zonder sprong blijven buiten het doelgebied, behalve de speler met de bal (die krijgt dan een fluitsignaal)
  if (p.rol !== 'keeper' && p.h <= 0 && bal.houder !== p && inGebied(p)) { const x = Math.max(DOEL.x1, Math.min(DOEL.x2, p.x)), d = dDoel(p) || 1; p.x = x + (p.x - x) / d * 6.02; p.z = p.z / d * 6.02; if (p.z < 0.3) p.z = 0.3; }
}
function naar(p, x, z, vmax, dt) { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz); beweeg(p, l > 0.15 ? dx / l * Math.min(1, l / 1.2) : 0, l > 0.15 ? dz / l * Math.min(1, l / 1.2) : 0, vmax, dt); }
function kijk(p, x, z) { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz) || 1; p.kijkX = dx / l; p.kijkZ = dz / l; }

/* ---------- spel ---------- */
function update(dt) {
  T += dt;
  cam.volg(bal.z - 6.5, dt);
  berichten.forEach(b => b.d -= dt); berichten = berichten.filter(b => b.d > 0);
  if (!wed || (scherm !== 'spel' && scherm !== 'demo')) return;
  if (wed.banner) { wed.banner.t -= dt; if (wed.banner.t <= 0) wed.banner = null; }
  spelers.forEach(springStap.bind(null, dt));
  if (wed.proef && wed.proef.einde) {
    const E = wed.proef.einde; E.t += dt; spelers.forEach(p => { if (p.rol === 'keeper') { p.duik = 0; } else beweeg(p, 0, 0, 0, dt, 6); }); if (!bal.houder) S.balStap(bal, dt, null);
    if (E.t > 0.35 && (inv.isIn('schiet') || inv.isIn('actie'))) opnieuwAanval();
    return;
  }
  if (wed.na) { wed.na.t -= dt; balStap(dt); if (wed.na.t <= 0) { const f = wed.na.doe; wed.na = null; f(); } return; }
  if (wed.pauze > 0) { wed.pauze -= dt; inv.isIn('actie'); inv.isIn('schiet'); return; }
  if (scherm === 'spel') {
    if (!wed.proef) wed.klok -= dt; wed.aanvalT += dt;
    if (wed.klok <= 0) { wed.klok = 0; return eindeHelft(); }
    // passief spel: na 20 seconden zonder schot steekt de scheidsrechter zijn arm op
    if (!wed.proef && !wed.passief && wed.aanvalT > 20) { wed.passief = { passes: 0 }; toon('PASSIEF? NOG 4 PASSES', '#ffe14d', 2.5, 1); meld('De scheidsrechter steekt zijn arm op: passief spel dreigt. Je hebt nog hooguit 4 passes.'); }
  }
  const N = NIVEAU[wed.niveau], ik = demo ? null : bestuurd();
  const wilTurbo = inv.knop.turbo && ik;
  turbo = wilTurbo ? Math.max(0, turbo - dt / 2.5) : Math.min(1, turbo + dt / 4);
  const vIk = 6 * (wilTurbo && turbo > 0 ? 1.28 : 1);
  spelers.forEach(p => {
    p.armT = Math.max(0, (p.armT || 0) - dt);
    if (p.rol === 'keeper') return aiKeeper(p, dt, N);
    if (p === ik) {
      if (p.h > 0) { p.x += p.vx * dt; p.z = Math.max(0.3, p.z + p.vz * dt); } // in de lucht: je vliegt door
      else { beweeg(p, inv.x, inv.z, vIk * (bal.houder === p ? 0.92 : 1), dt, 12); if (Math.abs(inv.x) + Math.abs(inv.z) > 0.1) { p.kijkX = inv.x; p.kijkZ = inv.z; } }
      p.armOp = p.rol === 'verdediging' ? (!!inv.knop.actie || p.armT > 0) : false;
      return;
    }
    if (p.rol === 'verdediging') aiVerdediger(p, dt, N); else aiAanvaller(p, dt, N);
  });
  // de speler met de bal
  const h = bal.houder;
  if (h && h.rol === 'aanval') {
    const loopt = Math.hypot(h.vx, h.vz) > 0.6;
    h.vasthoud = loopt || h.h > 0 ? 0 : h.vasthoud + dt;  // lopen = stuiten (mag); stilstaan met de bal: hooguit 3 seconden
    if (h.vasthoud > 3 && !(wed.proef && wed.proef.serie.worpen === 0)) return fluit('Langer dan 3 seconden de bal vasthouden is een overtreding: vrije worp voor de tegenstander.', 'drie', '3 SECONDEN!');
    if (h.h <= 0 && inGebied(h)) return fluit('Met de bal in het doelgebied staan mag niet: alleen de keeper mag daar staan. Uitworp voor de keeper.', 'doelgebied', 'DOELGEBIED!');
  }
  if (!demo && ikVal() && h && h.rol === 'aanval') {
    if (inv.isIn('actie') && !richt && aanvallers().length > 1) passeer(h, besteMaat(h));
    if (inv.isIn('schiet') && h.h <= 0) { spring(h); richt = { t: 0 }; }
    if (richt) { richt.t += dt; if (!inv.knop.schiet || h.h <= 0.02 && richt.t > 0.2) { const r = richtPunt(richt.t); richt = null; if (wed.proef) wed.proef.mik = { x: r.x, h: r.h }; gooi(h, r.x, r.h, false); } }
  } else if (!demo) { inv.isIn('actie'); inv.isIn('schiet'); if (!(h && h.rol === 'aanval')) richt = null; }
  if (demo || !ikVal()) aiBalbezitter(dt, N);
  balStap(dt);
}
function springStap(dt, p) { if (p.h > 0 || p.vh > 0) { p.vh -= 9.81 * dt; p.h += p.vh * dt; if (p.h <= 0) { p.h = 0; p.vh = 0; } } }
function spring(p) { p.vh = 3.9; p.h = 0.01; const l = Math.hypot(p.vx, p.vz); if (l > 0.5) { p.vx *= 0.9; p.vz *= 0.9; } }
// het richtkruis zwaait over het doel: links-rechts en hoog-laag
function richtPunt(t) {
  const N = NIVEAU[wed.niveau], s = (wed.heet ? 0.75 : 1) / N.zwaai;
  const fx = Math.sin(t * 3.4 * s), fh = Math.sin(t * 5.3 * s + 1);
  return { x: MIDX + fx * (HALF - 0.2), h: 1.2 + fh * 1.0 };
}
function besteMaat(h) {
  const andere = aanvallers().filter(p => p !== h);
  const vrij = p => Math.min(...verdedigers().map(v => S.afstand(v, p)));
  if (!demo && Math.abs(inv.x) + Math.abs(inv.z) > 0.2) { // in de richting van de joystick
    return andere.reduce((m, p) => ((p.x - h.x) * inv.x + (p.z - h.z) * inv.z) > ((m.x - h.x) * inv.x + (m.z - h.z) * inv.z) ? p : m);
  }
  return andere.reduce((m, p) => vrij(p) > vrij(m) ? p : m);
}
function passeer(van, naarP) {
  if (!naarP) return;
  if (wed.passief) { wed.passief.passes++; if (wed.passief.passes >= 5) return fluit('Passief spel: na de waarschuwing heb je hooguit 4 passes. De 5e pass is een overtreding.', 'passief', 'PASSIEF SPEL!'); }
  const d = S.afstand(van, naarP), t = Math.max(0.25, d / 14);
  const ax = naarP.x + naarP.vx * t * 0.8, az = naarP.z + naarP.vz * t * 0.8;
  bal.houder = null; bal.h = 1.5 + van.h; bal.x = van.x; bal.z = van.z;
  bal.vx = (ax - van.x) / t; bal.vz = (az - van.z) / t; bal.vh = 9.81 * t / 2;
  bal.doel = naarP; bal.t = 0; bal.laatst = van; bal.schot = null; geluid.pass(); van.passT = T;
}
// gooien naar een punt op het doel (x op de doellijn, hoogte h)
function gooi(p, tx, th, ai) {
  const d = Math.hypot(tx - p.x, p.z), v = 15 + Math.min(5, d * 0.4), t = d / v;
  const h0 = 1.9 + p.h;
  bal.houder = null; bal.x = p.x; bal.z = p.z - 0.2; bal.h = h0;
  bal.vx = (tx - p.x) / t; bal.vz = (0 - p.z) / t; bal.vh = (th - h0 + 4.905 * t * t) / t;
  bal.schot = { door: p, team: p.team, tx, th, t: 0, afstand: d, uitLucht: p.h > 0.05, inGebiedLanding: false };
  bal.doel = null; bal.t = 0; bal.laatst = p; p.armT = 0.4; p.schotT = T;
  if (p.team === 'thuis') wed.st.schoten++; else wed.st.tegen = (wed.st.tegen || 0) + 1;
  wed.aanvalT = 0; wed.passief = null;
  // de keeper reageert
  const k = keeper(); k.reactie = NIVEAU[wed.niveau].keeper + Math.random() * 0.1;
  // de keeper gokt een kant; een schot ver in de hoek is moeilijker te raden
  const raad = (p.team === 'thuis' ? NIVEAU[wed.niveau].raad : 0.5) - Math.max(0, Math.abs(tx - MIDX) - HALF * 0.55) * 0.25;
  k.doelX = Math.random() < raad ? tx : MIDX - (tx - MIDX) * 0.6; k.doelH = th;
  geluid.pass();
}
function balStap(dt) {
  if (bal.houder) { const p = bal.houder; const stuit = p.rol === 'aanval' && Math.hypot(p.vx, p.vz) > 0.6 && p.h <= 0;
    bal.x = p.x + (p.kijkX || 0) * 0.35; bal.z = p.z + (p.kijkZ || 0) * 0.3; bal.h = stuit ? 0.15 + Math.abs(Math.sin(T * 7)) * 0.9 : 1.6 + p.h; return; }
  const vz = bal.z;
  S.balStap(bal, dt, geluid);
  if (bal.schot) bal.schot.t += dt;
  if (wed.na) return;
  // de doellijn
  if (vz > 0 && bal.z <= 0) {
    if (bal.x > DOEL.x1 && bal.x < DOEL.x2 && bal.h < DOEL.h) {
      if (bal.schot) return doelpunt();
    } else if (bal.h < DOEL.h + 0.2 && (Math.abs(bal.x - DOEL.x1) < 0.12 || Math.abs(bal.x - DOEL.x2) < 0.12)) { bal.vz = -bal.vz * 0.5; bal.z = 0.05; geluid.rand(); toon('PAAL!', '#ffe14d', 0.7); if (wed.proef) { bal.schot = null; return eindAanval('mis', 'Op de paal: net iets meer naar binnen'); } return; }
    // naast of over: uitworp voor de keeper
    return wissel('Naast of over het doel: uitworp voor de keeper.', null, 'NAAST!');
  }
  // uit over de zijlijn
  if ((bal.x < 0 || bal.x > BR || bal.z > LEN) && bal.h < 1) {
    const laatst = bal.laatst ? bal.laatst.team : wed.aanval;
    if (laatst === wed.aanval) return wissel('De bal ging over de zijlijn: inworp voor het andere team.', null, 'UIT!');
    toon('INWORP', '#ffe14d', 1); const a = aanvallers()[0]; a.x = Math.max(0.5, Math.min(BR - 0.5, bal.x)); a.z = Math.min(LEN - 0.5, bal.z); geefBal(a); wed.pauze = 0.7; return;
  }
  // blok door een verdediger met de armen omhoog
  if (bal.schot) for (const v of verdedigers()) {
    if (v.armOp && S.afstand(v, bal) < 0.55 && bal.h < 2.5 + v.h && bal.h > 1.2) { bal.vz = -bal.vz * 0.35; bal.vx = (Math.random() - 0.5) * 4; bal.vh = 2; bal.schot = null; geluid.stuit(1); toon('GEBLOKT!', '#3ee8ff', 1); if (v.team === 'thuis') wed.score += 300; if (wed.proef) return eindAanval('mis', 'Geblokt: spring verder weg van de verdediger of gooi langs zijn armen'); break; }
  }
  // de keeper houdt de bal tegen
  const k = keeper();
  if (bal.schot && bal.z < 0.9 && bal.z > 0 && Math.abs(bal.x - k.x) < 0.5 + (k.duik || 0) && bal.h < 2.2 + k.h) {
    bal.schot = null; geluid.stuit(1); toon('REDDING!', k.team === 'thuis' ? '#5dff8f' : '#ff8a8a', 1.2);
    if (wed.proef) { geefBal(k); const P = wed.proef; return eindAanval('mis', 'Redding: je mikte ' + hoekNaam(P.mik.x, P.mik.h) + ' en ' + keeperTekst()); }
    if (k.team === 'thuis') wed.score += 400;
    geefBal(k); wed.na = { t: 0.9, doe: () => nieuweAanval(k.team, 'redding van de keeper') }; return;
  }
  // vangen
  if (bal.t < 0.15) return;
  for (const p of spelers) {
    if (p.rol === 'keeper') continue;
    const bereik = p.armOp ? 0.8 : 0.6;
    if (S.afstand(p, bal) < bereik && bal.h < 2.4 + p.h) {
      if (bal.schot && bal.h > 1.4) continue;
      if (inGebied(bal) && p.h <= 0) continue; // een bal in het doelgebied is voor de keeper
      bal.schot = null;
      if (p.rol === 'verdediging') { geefBal(p); toon('ONDERSCHEPT!', '#3ee8ff', 1.1); if (p.team === 'thuis') wed.score += 300; wed.na = { t: 0.8, doe: () => nieuweAanval(p.team, 'onderschepte bal') }; return; }
      geefBal(p); return;
    }
  }
  // een losse bal die stil in het doelgebied ligt: voor de keeper
  if (!bal.schot && inGebied(bal) && bal.h < 0.3 && Math.hypot(bal.vx, bal.vz) < 1.5) { geefBal(k); toon('KEEPERSBAL', '#ffe14d', 1); wed.na = { t: 0.8, doe: () => nieuweAanval(k.team, 'de keeper heeft de bal') }; }
}
function doelpunt() {
  const sch = bal.schot, team = sch.team; bal.schot = null; bal.vz *= 0.1; bal.vx *= 0.1;
  if (wed.proef) { wed[team]++; geluid.net(); const pt = sch.afstand > 9 ? 1500 : 1000; wed.score += pt; toon('DOELPUNT! +' + pt, '#5dff8f', 1.6);
    const P = wed.proef; return eindAanval('raak', 'Raak ' + hoekNaam(P.mik.x, P.mik.h) + ' — ' + keeperTekst()); }
  wed[team]++; geluid.net(); setTimeout(() => geluid.juich(), 120);
  if (team === 'thuis') {
    wed.st.raak++; wed.reeks++;
    let pt = sch.afstand > 9 ? 1500 : 1000; if (sch.zeven) pt = 800; if (wed.heet) pt *= 2;
    wed.score += pt;
    toon((sch.afstand > 9 ? 'VAN AFSTAND! +' : sch.uitLucht && sch.afstand < 7 ? 'CIRKELDUIK! +' : 'DOELPUNT! +') + pt, '#5dff8f', 1.6);
    if (wed.reeks >= 3 && !wed.heet) { wed.heet = true; toon('HEET!', '#ff7a2a', 2.5, 1); meld('Je bent heet: het richtkruis gaat trager en je doelpunten tellen dubbel.'); }
  } else { wed.reeks = 0; wed.heet = false; toon(CD.TEAMS.gast.kort + ' SCOORT', '#ff8a8a', 1.6); }
  meld(`${team === 'thuis' ? 'Doelpunt voor jou' : 'De ' + CD.TEAMS.gast.naam + ' scoren'}. Stand ${wed.thuis}–${wed.gast}.`);
  wed.na = { t: 1.8, doe: () => nieuweAanval(team === 'thuis' ? 'gast' : 'thuis', 'beginworp na het doelpunt') };
}
function wissel(reden, soortVraag, kort) {
  if (wed.proef) {
    bal.schot = null; richt = null; if (wed.proef.einde) return;
    const t = { 'NAAST!': 'Naast of over het doel', '3 SECONDEN!': 'Te lang stil met de bal: hooguit 3 seconden', 'DOELGEBIED!': 'Met de bal in het doelgebied: spring vóór de lijn', 'UIT!': 'Uitbal' }[kort] || reden;
    const k = kort === 'NAAST!' && wed.proef.mik ? ' (je mikte ' + hoekNaam(wed.proef.mik.x, wed.proef.mik.h) + ', te dicht bij de paal)' : '';
    return eindAanval(kort === 'NAAST!' ? 'mis' : 'kwijt', t + k);
  }
  const naarT = wed.aanval === 'thuis' ? 'gast' : 'thuis';
  if (wed.aanval === 'thuis') { wed.reeks = 0; wed.heet = false; }
  toon(kort, '#ffe14d', 1.4); meld(reden); bal.schot = null; richt = null;
  const vraagNu = wed.leren && soortVraag && T - (wed.laatsteVraag || -99) > 35;
  if (vraagNu) wed.laatsteVraag = T;
  wed.na = { t: 1.2, doe: () => { if (vraagNu) stelVraag(soortVraag, () => nieuweAanval(naarT, reden)); else nieuweAanval(naarT, reden); } };
}
function fluit(reden, soort, kort) { geluid.fluit(); bal.houder = bal.houder || null; wissel(reden, soort, kort); }

/* ---------- Fluit jij? ---------- */
function stelVraag(soort, verder) {
  const lijst = CD.VRAGEN[soort] && Math.random() < 0.65 ? CD.VRAGEN[soort] : CD.VRAGEN.algemeen;
  const q = lijst[Math.floor(Math.random() * lijst.length)];
  const volgorde = q.o.map((_, i) => i).sort(() => Math.random() - 0.5);
  scherm = 'vraag'; vraagOpen = verder; inv.leeg();
  $('vraagTekst').textContent = q.q; $('vraagUitleg').textContent = '';
  const box = $('vraagOpties'); box.innerHTML = '';
  volgorde.forEach(i => {
    const b = document.createElement('button'); b.textContent = q.o[i];
    b.onclick = () => {
      box.querySelectorAll('button').forEach(x => x.disabled = true);
      const goed = i === q.a; wed.st.vragen++;
      if (goed) { wed.st.goed++; wed.score += 500; geluid.goed(); } else geluid.fout();
      $('vraagUitleg').innerHTML = (goed ? '<b class="goed">✓ Goed! +500</b> ' : `<b class="fout">✗ Niet goed.</b> Het goede antwoord: ${q.o[q.a]}. `) + q.u;
      const v = document.createElement('button'); v.className = 'groot'; v.textContent = 'VERDER ▶';
      v.onclick = () => { $('vraagScherm').hidden = true; scherm = 'spel'; const f = vraagOpen; vraagOpen = null; f && f(); cv.focus(); };
      box.appendChild(v); v.focus();
    };
    box.appendChild(b);
  });
  $('vraagScherm').hidden = false; setTimeout(() => box.querySelector('button').focus(), 30);
}

/* ---------- computerspelers ---------- */
function aiKeeper(k, dt, N) {
  k.duik = 0;
  if (bal.schot && k.reactie != null) {
    k.reactie -= dt;
    if (k.reactie <= 0) { const dx = k.doelX - k.x; k.x += Math.sign(dx) * Math.min(Math.abs(dx), dt * 6.5); k.duik = Math.abs(k.doelX - MIDX) > 0.6 ? 1.05 : 0.35; if (k.doelH > 1.3 && k.h <= 0) { k.vh = 2.6; k.h = 0.01; } }
    k.armOp = true; return;
  }
  // tussen bal en het midden van het doel, op ongeveer 1 meter voor de lijn
  const a = Math.atan2(bal.x - MIDX, Math.max(0.5, bal.z)), tx = MIDX + Math.sin(a) * 1.6, tz = Math.max(0.5, Math.cos(a) * 1.1);
  naar(k, Math.max(DOEL.x1 + 0.1, Math.min(DOEL.x2 - 0.1, tx)), tz, 4, dt);
  kijk(k, bal.x, bal.z); k.armOp = S.afstand(k, bal) < 9;
}
function aiVerdediger(v, dt, N) {
  const m = v.man; if (!m) return;
  // dek je man af tussen hem en het doel, maar blijf buiten het doelgebied; stap uit op de speler met de bal
  const dx = MIDX - m.x, dz = -m.z, l = Math.hypot(dx, dz) || 1, afst = bal.houder === m ? 0.9 : 1.6;
  let tx = m.x + dx / l * afst, tz = m.z + dz / l * afst;
  const p = { x: tx, z: tz }; if (dDoel(p) < 6.3) { const x = Math.max(DOEL.x1, Math.min(DOEL.x2, tx)), d = dDoel(p) || 1; tx = x + (tx - x) / d * 6.3; tz = tz / d * 6.3; }
  v.tx += (tx - v.tx) * Math.min(1, dt / 0.3); v.tz += (tz - v.tz) * Math.min(1, dt / 0.3);
  naar(v, v.tx, v.tz, N.snel, dt); kijk(v, m.x, m.z);
  v.armOp = (bal.houder === m && S.afstand(v, m) < 2.2) || (bal.doel && !bal.houder && S.afstand(v, bal) < 2) || v.armT > 0;
}
function aiAanvaller(p, dt, N) {
  // opstelling: twee hoekspelers en een middenspeler die naar gaten zoeken
  p.zoekT = (p.zoekT || 0) - dt;
  if (p.zoekT <= 0) { p.zoekT = 1 + Math.random() * 1.5; p.doelP = { x: Math.max(1, Math.min(BR - 1, p.post.x + (Math.random() - 0.5) * 4)), z: Math.max(6.6, p.post.z + (Math.random() - 0.5) * 3) }; }
  if (bal.doel === p) naar(p, p.x + p.vx * 0.2, p.z + p.vz * 0.2, 5.5, dt);
  else if (bal.houder === p) { if (p.loopNaar && Math.hypot(p.loopNaar.x - p.x, p.loopNaar.z - p.z) < 0.5) p.loopNaar = null; const ga = p.loopNaar || p.doelP; naar(p, ga.x, ga.z, 5 * (p.team === 'gast' ? N.ai * 0.9 + 0.1 : 1), dt); }
  else naar(p, p.doelP.x, p.doelP.z, 5, dt);
  kijk(p, bal.x, bal.z); p.armOp = false;
}
function aiBalbezitter(dt, N) {
  const h = bal.houder; if (!h || h.rol !== 'aanval') return;
  if (h.gooi) { h.gooi.t -= dt; if (h.gooi.t <= 0) { const g2 = h.gooi; h.gooi = null; h.loopNaar = null; h.denkT = 0; gooi(h, g2.tx, g2.th, true); } return; }   // de sprongworp: loslaten in de lucht
  if (h.h > 0) return;
  h.denkT = (h.denkT || 0) + dt;
  if (!h.loopNaar) h.loopNaar = { x: Math.max(2, Math.min(BR - 2, h.x + (Math.random() - 0.5) * 6)), z: 7.5 + Math.random() * 3 };
  const d = dDoel(h), vrijVoor = !verdedigers().some(v => S.afstand(v, h) < 1.4 && v.z < h.z);
  if (h.denkT > 0.6 && d < 10.5 && (vrijVoor || Math.random() < dt * 0.3) && Math.random() < dt * 2.5 * N.ai) {
    spring(h);
    const k = keeper(), weg = k.x < MIDX ? 1 : -1, kans = Math.max(0.3, Math.min(0.85, 1.1 - d * 0.06)) * N.ai * (vrijVoor ? 1 : 0.65);
    const raak = Math.random() < kans, tx = raak ? MIDX + weg * (HALF * 0.72 + Math.random() * HALF * 0.2) : MIDX + (Math.random() < 0.5 ? 1 : -1) * (HALF + 0.3 + Math.random() * 0.6);
    h.gooi = { t: 0.26, tx, th: 0.4 + Math.random() * 1.3 }; return;
  }
  if (h.denkT > 1.4 + Math.random() || h.vasthoud > 2) { h.loopNaar = null; h.denkT = 0; passeer(h, besteMaat(h)); }
}

/* ---------- einde ---------- */
function eindeHelft() {
  geluid.zoem(); geluid.fluit(true);
  if (wed.helft === 1) {
    wed.helft = 2; wed.klok = 90; toon('RUST', '#ffe14d', 2); meld(`Rust. Stand ${wed.thuis}–${wed.gast}.`);
    wed.na = { t: 1.6, doe: () => { const f = () => nieuweAanval('gast', 'tweede helft'); if (wed.leren) stelVraag('algemeen', f); else f(); } };
  } else { scherm = 'einde'; toonEind(); }
}
function toonEind() {
  const win = wed.thuis > wed.gast, gelijk = wed.thuis === wed.gast;
  if (win) wed.score += 5000; else if (gelijk) wed.score += 2000;
  $('eindTitel').textContent = win ? 'GEWONNEN!' : gelijk ? 'GELIJKSPEL' : 'VERLOREN';
  $('eindStand').textContent = `${CD.TEAMS.thuis.naam} ${wed.thuis} – ${wed.gast} ${CD.TEAMS.gast.naam}`;
  const st = wed.st;
  $('eindScore').textContent = `Score: ${wed.score.toLocaleString('nl-NL')} · Schoten raak: ${st.raak} van ${st.schoten}` + (st.vragen ? ` · Fluit jij: ${st.goed} van ${st.vragen} goed` : '');
  const rec = SH.isRecord('cirkelduik', wed.score);
  $('eindRecord').hidden = !rec; schermen('eind'); document.body.classList.remove('speelt');
  setTimeout(() => (rec ? $('letters') : $('opnieuw')).focus(), 40);
  meld($('eindTitel').textContent + '. ' + $('eindStand').textContent + '. ' + $('eindScore').textContent);
}

/* ================= TEKENEN ================= */
function boog(g, straal, stippel) {
  g.beginPath(); let eerst = true;
  const pt = (x, z) => { const p = cam.punt(x, z); if (eerst) { g.moveTo(p.x, p.y); eerst = false; } else g.lineTo(p.x, p.y); };
  for (let i = 0; i <= 24; i++) { const a = Math.PI - i / 24 * Math.PI / 2; pt(DOEL.x1 + Math.cos(a) * straal, Math.sin(a) * straal); }
  pt(DOEL.x2, straal);
  for (let i = 0; i <= 24; i++) { const a = Math.PI / 2 - i / 24 * Math.PI / 2; pt(DOEL.x2 + Math.cos(a) * straal, Math.sin(a) * straal); }
  if (stippel) g.setLineDash([6, 5]); g.stroke(); g.setLineDash([]);
}
function tekenZaal(g) {
  const retro = isRetro(), dy = 50 - cam.focus * 10.5;   // tribune en borden schuiven mee met het doel
  g.fillStyle = retro ? '#2a2050' : '#241a48'; g.fillRect(0, 0, W, H);
  g.save(); g.translate(0, dy);
  for (let rij = -5; rij < 5; rij++) for (let i = -1; i < 31; i++) {
    const x = i * 16 + (((rij % 2) + 2) % 2) * 8, y = 20 + rij * 12, spring = wed && wed.na && !zacht() ? Math.max(0, Math.sin(T * 14 + i)) * 2 : 0, n = ((i % 7) + 7) % 7;
    g.fillStyle = ['#2a62d8', '#f0b020', '#f4f4f4', '#e0342a', '#3ee8ff', '#2a62d8', '#f0b020'][(n + rij * 3 + 21) % 7]; g.fillRect(x, y - spring, 10, 9);
    g.fillStyle = ['#e8b48c', '#8a5a3a', '#f2cc9c', '#5a3a2a'][(n + rij + 8) % 4]; g.fillRect(x + 2, y - 7 - spring, 6, 6);
    if ((n + rij + 9) % 3 === 0 && wed && wed.na && !zacht()) { g.fillRect(x - 2, y - 10 - spring, 2, 6); g.fillRect(x + 10, y - 10 - spring, 2, 6); }
  }
  g.fillStyle = 'rgba(8,10,24,.5)'; g.fillRect(0, -70, W, 150);   // rustiger tribune: het spel staat op de voorgrond
  if (!retro && window.SpeelhalOlifant) window.SpeelhalOlifant.bord(g, 'cirkelduik', W - 131, 46, 117, 33);
  const borden = ['DOELGEBIED 6 M', 'HOOGUIT 3 PASSEN', 'HOOGUIT 3 SECONDEN', '7-METERWORP'], bw = W / borden.length;
  borden.forEach((t, i) => { g.fillStyle = ['#1d4fd8', '#c2410c', '#15803d', '#6d28d9'][i]; g.fillRect(i * bw, 80, bw, 14); S.tekst(g, t, i * bw + bw / 2, 87, 8, '#fff'); });
  g.fillStyle = retro ? '#3a5aa0' : '#2f4f90'; g.fillRect(0, 94, W, H);
  g.restore();
  // vloer
  const a = cam.punt(-0.6, -1.2), b = cam.punt(BR + 0.6, -1.2), c = cam.punt(BR + 0.6, LEN), d = cam.punt(-0.6, LEN);
  g.fillStyle = retro ? '#d8a860' : '#c99a55'; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineTo(c.x, c.y); g.lineTo(d.x, d.y); g.closePath(); g.fill();
  // doelgebied in een eigen kleur
  g.fillStyle = retro ? '#e8c070' : '#d8ad62'; g.beginPath(); { const p0 = cam.punt(DOEL.x1 - 6, 0); g.moveTo(p0.x, p0.y); for (let i = 0; i <= 24; i++) { const an = Math.PI - i / 24 * Math.PI / 2, p = cam.punt(DOEL.x1 + Math.cos(an) * 6, Math.sin(an) * 6); g.lineTo(p.x, p.y); } for (let i = 0; i <= 24; i++) { const an = Math.PI / 2 - i / 24 * Math.PI / 2, p = cam.punt(DOEL.x2 + Math.cos(an) * 6, Math.sin(an) * 6); g.lineTo(p.x, p.y); } } g.closePath(); g.fill();
  g.strokeStyle = retro ? 'rgba(150,100,40,.35)' : 'rgba(120,80,30,.25)'; g.lineWidth = 1;
  for (let z = 0; z <= LEN; z += 0.8) { const p1 = cam.punt(-0.6, z), p2 = cam.punt(BR + 0.6, z); g.beginPath(); g.moveTo(p1.x, Math.round(p1.y) + 0.5); g.lineTo(p2.x, Math.round(p2.y) + 0.5); g.stroke(); }
  g.strokeStyle = '#ffffff'; g.lineWidth = 2;
  const lijn = (x1, z1, x2, z2) => { const p = cam.punt(x1, z1), q = cam.punt(x2, z2); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); };
  lijn(0, 0, BR, 0); lijn(0, 0, 0, LEN); lijn(BR, 0, BR, LEN); lijn(0, LEN, BR, LEN);
  { const a2 = cam.punt(0, 0), b2 = cam.punt(BR, 0), c2 = cam.punt(BR, LEN), d2 = cam.punt(0, LEN); g.save(); g.beginPath(); g.moveTo(a2.x, a2.y); g.lineTo(b2.x, b2.y); g.lineTo(c2.x, c2.y); g.lineTo(d2.x, d2.y); g.closePath(); g.clip(); boog(g, 6, false); boog(g, 9, true); g.restore(); }
  lijn(MIDX - 0.5, 7, MIDX + 0.5, 7);   // 7-meterstreep
  lijn(MIDX - 0.08, 4, MIDX + 0.08, 4); // 4-meterstreep voor de keeper
  const ml = cam.punt(0, LEN); S.tekst(g, 'MIDDENLIJN', ml.x + 6, ml.y - 6, 7, 'rgba(255,255,255,.75)', 'left');
}
function tekenDoel(g) {
  const lo = cam.punt(DOEL.x1, 0, 0), ro = cam.punt(DOEL.x2, 0, 0), lb = cam.punt(DOEL.x1, 0, DOEL.h), rb = cam.punt(DOEL.x2, 0, DOEL.h), al = cam.punt(DOEL.x1, -1, 0), ar = cam.punt(DOEL.x2, -1, 0), abl = cam.punt(DOEL.x1, -1, DOEL.h * 0.8), abr = cam.punt(DOEL.x2, -1, DOEL.h * 0.8);
  // net
  g.fillStyle = 'rgba(240,240,240,.18)'; g.beginPath(); g.moveTo(lb.x, lb.y); g.lineTo(rb.x, rb.y); g.lineTo(abr.x, abr.y); g.lineTo(ar.x, ar.y); g.lineTo(al.x, al.y); g.lineTo(abl.x, abl.y); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; for (let i = 1; i < 17; i++) { const x = DOEL.x1 + i * 0.3, p = cam.punt(x, -1, 0), q = cam.punt(x, -1, DOEL.h * 0.8); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); }
  // palen en lat: rood-wit gestreept
  const paal = (p, q) => { const n = 8; for (let i = 0; i < n; i++) { g.strokeStyle = i % 2 ? '#ffffff' : '#e02a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(p.x + (q.x - p.x) * i / n, p.y + (q.y - p.y) * i / n); g.lineTo(p.x + (q.x - p.x) * (i + 1) / n, p.y + (q.y - p.y) * (i + 1) / n); g.stroke(); } };
  paal(lo, lb); paal(ro, rb); paal(lb, rb);
}
function tekenWereld(g) {
  tekenZaal(g);
  tekenDoel(g);
  const items = spelers.map(p => ({ z: p.z, f: () => tekenSpelerVan(g, p) }));
  items.push({ z: bal.houder ? bal.houder.z + 0.01 : bal.z, f: () => { const h = bal.houder; if (h && h.beeld && beeldAan()) SportBeelden.balInHand(g, S, cam, h.beeld, h.beeldDribbel ? Math.abs(Math.sin(T * 8)) : null); else S.tekenBal(g, { ...bal, h: bal.h }, cam, isRetro()); } });
  items.sort((a, b) => a.z - b.z).forEach(i => i.f());
  if (wed && wed.proef && wed.proef.mik) { const m = wed.proef.mik, p = cam.punt(m.x, 0, m.h); g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.setLineDash([3, 2]); g.beginPath(); g.arc(p.x, p.y, 8, 0, 7); g.stroke(); g.setLineDash([]); }
  if (wed && wed.proef && !wed.proef.einde && !richt && bal.houder && bal.houder.team === 'thuis') {   // hint: de vier hoeken van het doel
    g.strokeStyle = 'rgba(255,225,77,.55)'; g.lineWidth = 1.5; [[DOEL.x1 + 0.35, 0.4], [DOEL.x2 - 0.35, 0.4], [DOEL.x1 + 0.35, 2.0], [DOEL.x2 - 0.35, 2.0]].forEach(([x, hh]) => { const p = cam.punt(x, 0, hh); g.strokeRect(p.x - 5, p.y - 5, 10, 10); }); }
  if (richt && bal.houder) { const r = richtPunt(richt.t), p = cam.punt(r.x, 0, r.h); g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.beginPath(); g.arc(p.x, p.y, 6, 0, 7); g.moveTo(p.x - 9, p.y); g.lineTo(p.x + 9, p.y); g.moveTo(p.x, p.y - 9); g.lineTo(p.x, p.y + 9); g.stroke(); }
}
/* ---------- spelerbeelden (Modern) ----------
   Per ploeg een veldspeler en een eigen keeper. De keeper staat bijna frontaal: uitval links/rechts is de kant die je
   op het scherm ziet. Ontbreekt er een beeld, dan de hele wedstrijd de getekende figuren; Retro altijd de getekende figuren. */
const BEELD = window.SportBeelden ? SportBeelden.laad(window.CD_SPRITES, 'spelers/') : { ok: false };
const beeldAan = () => !!(wed && wed.sprites && !isRetro());
function cdPose(p) {
  const A = CD_SPRITES.actiesVeldspeler, D = CD_SPRITES.duurPerFrameMs, F = SportBeelden.frame, heeft = bal.houder === p, v = Math.hypot(p.vx || 0, p.vz || 0);
  if (p.rol === 'keeper') {
    if ((p.h || 0) > 0.05 || (p.duik && p.doelH > 1.3)) return 'hoog-01';
    if (p.duik && p.doelX != null && Math.abs(p.doelX - MIDX) > 0.3) return p.doelX < MIDX ? 'uitval-links-01' : 'uitval-rechts-01';
    if (p.duik) return 'hoog-01';
    return 'klaar-01';
  }
  if (bal.schot && bal.schot.door === p && p.schotT != null && T - p.schotT < 0.4) return 'sprongworp-03';
  if (heeft && (p.h || 0) > 0.05) return richt ? 'sprongworp-02' : 'sprongworp-01';
  if (heeft && richt) return 'sprongworp-01';
  if (p.passT != null && T - p.passT < 0.3) return 'pass-01';
  if (p.rol === 'verdediging' && p.armOp) return 'verdedigen-01';
  if (v > 0.6) return heeft ? F(A.dribbel, T + p.nr * 0.1, D.dribbel) : F(A.lopen, T + p.nr * 0.1, D.lopen);
  return 'klaar-01';
}
function tekenSpelerVan(g, p) {
  const T2 = CD.TEAMS[p.team], ik = !demo && p === bestuurd();
  if (beeldAan()) {
    const kant = p.team === 'thuis' ? 'thuis' : 'uit', pers = kant + (p.rol === 'keeper' ? '-keeper' : '-speler'), pose = cdPose(p);
    const info = BEELD.teken(g, cam, p, pers, pose, p.rol === 'keeper' ? 1 : SportBeelden.richting(p, cam), { rand: ik ? '#ffe14d' : null });
    if (info) {
      p.beeld = info; p.beeldDribbel = pose.startsWith('dribbel');
      if (ik) { g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(info.x, info.top - 8); g.lineTo(info.x - 5, info.top - 16); g.lineTo(info.x + 5, info.top - 16); g.fill(); }
      return;
    }
  }
  p.beeld = null;
  const huid = ['#e8b48c', '#8a5a3a', '#c88a5a', '#f2cc9c'][(p.nr * 3 + (p.team === 'thuis' ? 0 : 1)) % 4];
  const haar = ['#3a2416', '#1a1a1a', '#f2cc5c', '#7a4a1a'][(p.nr + (p.team === 'thuis' ? 1 : 2)) % 4];
  const hp = { ...p, z: p.z };
  const q = S.tekenSpeler(g, hp, { punt: (x, z, h) => cam.punt(x, z, (h || 0) + p.h) }, { shirt: p.rol === 'keeper' ? T2.keeper : T2.shirt, broek: T2.broek, nrKleur: p.rol === 'keeper' ? '#fff' : T2.nrKleur, huid, haar, staart: p.nr % 2 === 0,
    armOp: p.armOp || bal.houder === p && p.h > 0, nr: p.nr, rand: ik ? '#ffe14d' : null });
  if (ik) { g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(q.x, q.top - 8); g.lineTo(q.x - 5, q.top - 16); g.lineTo(q.x + 5, q.top - 16); g.fill(); }
  if (p.h > 0) { const sch = cam.punt(p.x, p.z, 0); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(sch.x, sch.y, 10 * sch.s, 3 * sch.s, 0, 0, 7); g.fill(); }
}
function tekenHUDProef(g) {
  const P = wed.proef, sr = P.serie, M = W / 2, h = bal.houder;
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(M - 128, 3, 256, 30);
  S.pix(g, 'WORP ' + (sr.worpen + (P.einde ? 0 : 1)) + ' · RAAK ' + sr.raak, M, 12, 7, '#ffe14d');
  S.pix(g, sr.reeks >= 2 ? sr.reeks + ' OP RIJ · BESTE ' + sr.beste : 'BESTE REEKS ' + sr.beste, M, 25, 6, '#ecf3ff');
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 3, 70, 30);
  if (sr.worpen === 0) { S.pix(g, 'GEEN', 39, 12, 6, '#b9c3dd'); S.pix(g, 'HAAST', 39, 24, 6, '#5dff8f'); }
  else if (h && h.rol === 'aanval') { const v = Math.max(0, 3 - h.vasthoud); S.pix(g, 'VASTHOUDEN', 39, 11, 4.5, '#b9c3dd'); S.pix(g, h.vasthoud > 0.05 ? v.toFixed(1) : 'STUIT', 39, 24, 7, v < 1.2 && h.vasthoud > 0.05 ? '#ff5a3c' : '#5dff8f'); }
  else S.pix(g, 'WORP', 39, 18, 6, '#b9c3dd');
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(W - 74, 3, 70, 30); S.pix(g, 'PUNTEN', W - 39, 11, 6, '#b9c3dd'); S.pix(g, String(wed.score), W - 39, 24, 7, '#fff');
  if (h && h.rol === 'aanval' && !P.einde && dDoel(h) < 7) { const q = cam.punt(h.x, h.z, 0); g.fillStyle = '#8a5a00'; g.fillRect(q.x - 44, q.y + 6, 88, 14); S.tekst(g, '! SPRING VOOR DE LIJN', q.x, q.y + 13.5, 8, '#fff'); }
  berichten.forEach(b => S.pix(g, b.t, M, b.rij ? 112 : 98, b.rij ? 9 : 13, b.k));
  if (wed.banner && !P.einde) { g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(M - 170, 116, 340, 42); S.pix(g, wed.banner.tekst, M, 130, 11, '#ffe14d'); if (wed.banner.sub) S.tekst(g, wed.banner.sub, M, 147, 10, '#ecf3ff'); }
  if (P.einde) {
    const kl = P.einde.soort === 'raak' ? '#5dff8f' : P.einde.soort === 'mis' ? '#ffe14d' : '#ff8a8a';
    g.fillStyle = 'rgba(8,10,24,.9)'; g.fillRect(M - 150, 36, 300, 44);
    S.pix(g, P.einde.soort === 'raak' ? 'RAAK!' : P.einde.soort === 'mis' ? 'MIS' : 'BAL KWIJT', M, 46, 9, kl);
    S.tekst(g, P.einde.tekst, M, 59, 8, '#ecf3ff'); S.pix(g, 'OPNIEUW: SPATIE · X · TIK', M, 72, 5, '#b9c3dd');
  }
  S.tekenStick(g, inv);
}
function tekenHUD(g) {
  if (wed.proef) return tekenHUDProef(g);
  const T1 = CD.TEAMS.thuis, T2 = CD.TEAMS.gast, M = W / 2;
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(M - 128, 3, 256, 30);
  g.fillStyle = T1.shirt; g.fillRect(M - 126, 5, 70, 26); g.fillStyle = T2.shirt; g.fillRect(M + 56, 5, 70, 26);
  S.pix(g, T1.kort, M - 91, 12, 7, '#fff'); S.pix(g, T2.kort, M + 91, 12, 7, '#1a1a22');
  S.pix(g, String(wed.thuis), M - 91, 24, 9, '#fff'); S.pix(g, String(wed.gast), M + 91, 24, 9, '#1a1a22');
  const m = Math.floor(wed.klok / 60), s = Math.floor(wed.klok % 60);
  S.pix(g, `${m}:${String(s).padStart(2, '0')}`, M, 13, 11, '#ffe14d'); S.pix(g, (wed.helft === 1 ? '1E' : '2E') + ' HELFT', M, 27, 6, '#b9c3dd');
  // links: vasthouden (3 seconden) en turbo
  const h = bal.houder;
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 3, 70, 30);
  if (h && h.rol === 'aanval') { const v = Math.max(0, 3 - h.vasthoud); S.pix(g, 'VASTHOUDEN', 39, 11, 4.5, '#b9c3dd'); S.pix(g, h.vasthoud > 0.05 ? v.toFixed(1) : 'STUIT', 39, 24, 7, v < 1.2 && h.vasthoud > 0.05 ? '#ff5a3c' : '#5dff8f'); }
  else { S.pix(g, 'BAL LOS', 39, 18, 6, '#b9c3dd'); }
  if (!demo) { g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 36, 70, 14); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(8, 44, 62, 3); g.fillStyle = turbo > 0.3 ? '#3ee8ff' : '#ff8a8a'; g.fillRect(8, 44, 62 * turbo, 3); S.pix(g, 'TURBO', 8, 39.5, 4.5, '#b9c3dd', 'left'); }
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(W - 74, 3, 70, 30); S.pix(g, 'PUNTEN', W - 39, 11, 6, '#b9c3dd'); S.pix(g, String(wed.score), W - 39, 24, 7, '#fff');
  if (wed.heet) S.pix(g, 'HEET!', W - 39, 44, 8, T % 0.6 < 0.3 || zacht() ? '#ff7a2a' : '#ffe14d');
  if (wed.passief) { g.fillStyle = '#b3261e'; g.fillRect(W - 74, 52, 70, 14); S.tekst(g, `PASSIEF: ${Math.max(0, 4 - wed.passief.passes)} PASSES`, W - 39, 59.5, 7, '#fff'); }
  // waarschuwing bij het doelgebied
  if (h && h.rol === 'aanval' && !wed.na && !demo && dDoel(h) < 7) { const q = cam.punt(h.x, h.z, 0); g.fillStyle = '#8a5a00'; g.fillRect(q.x - 44, q.y + 6, 88, 14); S.tekst(g, '! SPRING VOOR DE LIJN', q.x, q.y + 13.5, 8, '#fff'); }
  berichten.forEach(b => S.pix(g, b.t, M, b.rij ? 100 : 84, b.rij ? 9 : 13, b.k));
  if (wed.banner) { g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(M - 170, 116, 340, 42); S.pix(g, wed.banner.tekst, M, 130, 11, '#ffe14d'); if (wed.banner.sub) S.tekst(g, wed.banner.sub, M, 147, 10, '#ecf3ff'); }
  S.tekenStick(g, inv);
}

/* ---------- hoofdlus ---------- */
let last = performance.now();
function frame(now) { const dt = Math.min(0.05, (now - last) / 1000); last = now; update(dt); render(); requestAnimationFrame(frame); }
function render() {
  const retro = isRetro();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!wed) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height); return; }
  const g = retro ? lctx : ctx;
  if (retro) lctx.setTransform(1, 0, 0, 1, 0, 0); else { ctx.setTransform(schaal, 0, 0, schaal, 0, 0); ctx.imageSmoothingEnabled = true; }
  tekenWereld(g);
  if (!retro) { const v = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = v; g.fillRect(0, 0, W, H); }
  if (retro) { ctx.imageSmoothingEnabled = false; ctx.drawImage(laag, 0, 0, cv.width, cv.height); if (SH.instellingen.scanlines !== false) { ctx.fillStyle = 'rgba(0,0,0,.14)'; const st = cv.height / H; for (let y = 0; y < H; y++) ctx.fillRect(0, Math.floor(y * st + st * 0.6), cv.width, Math.max(1, Math.floor(st * 0.25))); } }
  ctx.setTransform(schaal, 0, 0, schaal, 0, 0);
  if (scherm === 'demo' || scherm === 'menu') S.pix(ctx, 'CIRKELDUIK', W / 2 + 1, 40, 24, '#ffe14d'); else tekenHUD(ctx);
}

/* ================= MENU'S ================= */
function schermen(id) { ['menu', 'pauze', 'vraagScherm', 'eind'].forEach(x => { const el = $(x); if (el) el.hidden = x !== id; }); }
function toonMenu() { nieuweWedstrijd(true); scherm = 'demo'; inv.actief = false; schermen('menu'); document.body.classList.remove('speelt', 'proef', 'klaar'); vulRecords(); setTimeout(() => $('speel').focus(), 50); }
const INFO_WEDSTRIJD = '<b>CIRKELDUIK</b>Stuit en pass. SCHIET = sprongworp: laat los als het richtkruis in een hoek staat.';
function startProef() { schermen(null); $('info').innerHTML = '<b>CIRKELDUIK</b>Eén sprongworp. Joystick: je speler. SCHIET vasthouden: het kruis zwaait over het doel. Loslaten = gooien.'; document.body.classList.remove('klaar'); nieuweAanvalProef(null); scherm = 'spel'; inv.actief = true; inv.leeg(); document.body.classList.add('speelt', 'proef'); SH.groot(); geluid.fluit(true); cv.focus(); }
function vulRecords() { const b = serieOpslag().beste || 0; $('recordsProef').innerHTML = b ? `<caption>Op dit apparaat</caption><tr><td>Langste reeks raak op rij</td><td>${b}</td></tr>` : ''; const t = $('records'), r = SH.ranglijst('cirkelduik'); t.innerHTML = r.length ? '<caption>Records op dit apparaat</caption>' + r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '<caption>Nog geen records</caption>'; }
function start() { schermen(null); $('info').innerHTML = INFO_WEDSTRIJD; document.body.classList.remove('proef', 'klaar'); nieuweWedstrijd(false); scherm = 'spel'; inv.actief = true; inv.leeg(); document.body.classList.add('speelt'); SH.groot(); geluid.fluit(true); cv.focus(); }
function pauze(aan) {
  if (aan && scherm === 'spel') { scherm = 'pauze'; inv.actief = false; schermen('pauze'); setTimeout(() => $('verder').focus(), 30); }
  else if (!aan && scherm === 'pauze') { schermen(null); scherm = 'spel'; inv.actief = true; inv.leeg(); cv.focus(); }
}
window.addEventListener('keydown', e => { const k = e.key.toLowerCase(); if ((k === 'p' || k === 'escape') && scherm === 'spel') { pauze(true); e.preventDefault(); } else if (k === 'escape' && scherm === 'pauze') pauze(false); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pauze(true); });
$('knopPauze').addEventListener('click', () => pauze(true));
$('bediening').addEventListener('keydown', e => {
  if (e.target.matches('button:not([data-knop])') && (e.key === 'Enter' || e.key === ' ')) e.stopPropagation();
});
setInterval(() => { const b = document.querySelector('[data-knop=actie]'); if (b && wed) b.textContent = wed.aanval === 'thuis' ? 'PASS' : 'BLOK'; const s = document.querySelector('[data-knop=schiet]'); if (s && wed) s.disabled = wed.aanval !== 'thuis'; }, 200);
const bewaarOpties = () => { try { SH.bewaar('cirkelduik_opties', { leren: optie('leren'), niveau: keuze('niveau') }); } catch (x) {} };
const zetNiveau = n => document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === n)));
document.querySelectorAll('[data-niveau]').forEach(b => { b.onclick = () => { zetNiveau(b.dataset.niveau); bewaarOpties(); }; });
$('leren').onclick = () => { const b = $('leren'); b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); bewaarOpties(); };
document.querySelectorAll('[data-look]').forEach(b => { const zet = () => document.querySelectorAll('[data-look]').forEach(x => x.setAttribute('aria-pressed', String((x.dataset.look === 'retro') === isRetro()))); b.onclick = () => { SH.zet('look', b.dataset.look); zet(); }; zet(); });
(() => { const o = SH.lees ? SH.lees('cirkelduik_opties', null) : null; zetNiveau(o && o.niveau ? o.niveau : 'normaal'); $('leren').setAttribute('aria-pressed', String(o ? o.leren !== false : false)); })();
$('speel').onclick = startProef;
$('knopOpnieuw').addEventListener('click', () => { if (wed && wed.proef && wed.proef.einde) opnieuwAanval(); });
$('knopMenu').addEventListener('click', () => toonMenu());
cv.addEventListener('pointerdown', () => { if (scherm === 'spel' && wed && wed.proef && wed.proef.einde && wed.proef.einde.t > 0.35) opnieuwAanval(); });
$('start').onclick = start; $('verder').onclick = () => pauze(false); $('stoppen').onclick = toonMenu; $('opnieuw').onclick = start; $('naarMenu').onclick = toonMenu;
$('bewaar').onclick = () => { SH.voegToe('cirkelduik', $('letters').value, wed.score); $('eindRecord').hidden = true; vulRecords(); $('opnieuw').focus(); };
$('letters').addEventListener('keydown', e => { if (e.key === 'Enter') $('bewaar').click(); });

function begin() { maat(); SH.draaiScherm(); toonMenu(); requestAnimationFrame(frame); }
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('16px "Press Start 2P"'), document.fonts.load('700 16px "Atkinson Hyperlegible"')]).catch(() => {}).finally(begin); else begin();

window.__cd = { BEELD, startProef, opnieuwAanval, eindAanval, get richt() { return richt; }, get wed() { return wed; }, get scherm() { return scherm; }, set scherm(v) { scherm = v; }, get spelers() { return spelers; }, bal: () => bal, inv, update, render, start, bestuurd, richtPunt, DOEL };
})();
