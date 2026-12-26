/* Korfkoorts — arcadekorfbal, 2 tegen 2 per vak. Eigen spel voor de Speelhal van Oefenlab.
   Joystick (pijltjes of slepen over het veld) = de speler zónder bal. Knoppen = de speler mét bal (passen, schieten).
   In de verdediging bestuur je de verdediger van de speler zonder bal. */
(() => {
'use strict';
const SH = window.Speelhal || { instellingen: {}, zet() {}, ranglijst: () => [], isRecord: () => false, voegToe() {}, minderBeweging: () => false, pasAan() {}, draaiScherm() {}, groot() {}, lees: (k, d) => d, bewaar() {} };
const S = window.Sport, KK = window.KK, { W, H } = S;
const $ = id => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d');
const laag = document.createElement('canvas'); laag.width = W; laag.height = H; const lctx = laag.getContext('2d');
const isRetro = () => (SH.instellingen.look || 'modern') === 'retro';   // zelfde standaard als de hal (Modern); een eigen keuze blijft gelden
const zacht = () => SH.minderBeweging();
const geluid = S.geluid(SH);

/* ---------- veld: één vak van 20 × 20 meter, de paal op 1/6 van de veldlengte van de achterlijn ---------- */
const VAK = 20, PAAL = { x: VAK - 40 / 6, z: 10 }, KORF = 3.5, RING = 0.2, ARM = 1.1;
// Ingezoomd met grote spelers; de camera schuift mee met de bal over de lengte van het vak.
const cam = S.camera({ lengte: VAK, breedte: VAK, midx: 10, cx: W / 2, y0: 150, px: 38, pz: 5.2, ph: 36, zoom: 1.35, volgAs: 'x', volgMin: 6.2, volgMax: 14 });
const NIVEAU = { makkelijk: { snel: 4.5, traag: 0.5, hulp: 0.35, ai: 0.7 }, normaal: { snel: 5.4, traag: 0.32, hulp: 0.55, ai: 1 }, moeilijk: { snel: 6.1, traag: 0.2, hulp: 0.8, ai: 1.25 } };

let schaal = 3;
function maat() {
  SH.pasAan(cv, W, H, $('info'), $('bediening'));
  const cssW = parseFloat(cv.style.width) || W * 3, dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pw = Math.min(1440, Math.max(W, Math.round(cssW * dpr)));
  if (cv.width !== pw) { cv.width = pw; cv.height = Math.round(pw * H / W); }
  schaal = cv.width / W;
}
window.addEventListener('resize', maat);

/* ---------- toestand ---------- */
const inv = S.invoer(cv, { ' ': 'actie', z: 'actie', x: 'schiet', enter: 'schiet', shift: 'turbo', c: 'duw' });
let scherm = 'menu', wed = null, spelers = [], bal = S.nieuweBal(), T = 0, berichten = [], demo = false, vraagOpen = null;
const keuze = id => { const b = document.querySelector(`[data-${id}][aria-pressed="true"]`); return b ? b.dataset[id] : null; };
const optie = id => { const b = $(id); return !!(b && b.getAttribute('aria-pressed') === 'true'); };

function nieuweWedstrijd(isDemo) {
  demo = !!isDemo;
  wed = { thuis: 0, gast: 0, helft: 1, sprites: BEELD.ok, klok: 90, schotklok: 25, aanval: 'thuis', score: 0, reeks: 0, heet: false, doelpunten: 0,
    niveau: isDemo ? 'normaal' : (keuze('niveau') || 'normaal'), leren: !isDemo && optie('leren'), wissel: 0, statistiek: { schoten: 0, raak: 0, vragen: 0, goed: 0 }, banner: null };
  nieuweAanval('thuis', 'aftrap');
}
// per vak twee spelers per ploeg: een dame (D) en een heer (H)
function maakSpelers(aanval) {
  const verdediging = aanval === 'thuis' ? 'gast' : 'thuis';
  const nrA = wed.wissel % 2 === 0 ? [1, 3] : [5, 7], nrV = wed.wissel % 2 === 0 ? [5, 7] : [1, 3];
  const sp = (team, rol, gesl, nr, x, z) => ({ team, rol, gesl, nr, x, z, vx: 0, vz: 0, kijkX: 1, stap: 0, armOp: false, tx: x, tz: z, doel: null, vrijT: 0, duwT: 0 });
  spelers = [
    sp(aanval, 'aanval', 'D', nrA[0], 6, 11), sp(aanval, 'aanval', 'H', nrA[1], 9, 5),
    sp(verdediging, 'verdediging', 'D', nrV[0], 7, 11), sp(verdediging, 'verdediging', 'H', nrV[1], 10, 6)
  ];
  // wie verdedigt wie: dame verdedigt dame, heer verdedigt heer
  spelers[2].man = spelers[0]; spelers[3].man = spelers[1]; spelers[0].man = spelers[2]; spelers[1].man = spelers[3];
}
function nieuweAanval(team, reden) {
  wed.aanval = team; wed.schotklok = 25;
  maakSpelers(team);
  const houder = spelers[0]; houder.x = 5.5; houder.z = 10.5;
  geefBal(houder);
  wed.pauze = 1.3;
  const T2 = KK.TEAMS[team];
  wed.banner = { tekst: team === 'thuis' ? 'JIJ VALT AAN' : T2.naam.toUpperCase() + ' VALLEN AAN', sub: reden || '', t: 1.3 };
  meld(team === 'thuis' ? 'Jij valt aan. Loop vrij met de speler zonder bal en vraag de bal.' : `De ${KK.TEAMS.gast.naam} vallen aan. Verdedig je man: blijf tussen hem of haar en de paal, en steek je armen op.`);
}
/* ---------- één aanval: de standaardstart (#1901). Geen klok van 90 s, geen vragen.
   Jouw medespeler heeft de bal; jij loopt vrij van je verdediger, vraagt de bal en schiet. Daarna: direct opnieuw. ---------- */
const PROEF_KLOK = 15;
const serieOpslag = () => (SH.lees ? SH.lees('korfkoorts_aanval', null) : null) || { beste: 0 };
function nieuweAanvalProef(serie) {
  demo = false;
  wed = { thuis: 0, gast: 0, helft: 1, sprites: BEELD.ok, klok: 999, schotklok: PROEF_KLOK, aanval: 'thuis', score: serie ? serie.score || 0 : 0, reeks: 0, heet: false, doelpunten: 0,
    niveau: keuze('niveau') || 'normaal', leren: false, wissel: 0, statistiek: { schoten: 0, raak: 0, vragen: 0, goed: 0 }, banner: null,
    proef: { serie: serie || { aanvallen: 0, raak: 0, reeks: 0, beste: serieOpslag().beste || 0, score: 0 }, einde: null } };
  nieuweAanval('thuis', 'één aanval');
  wed.pauze = 0;
  wed.schotklok = PROEF_KLOK;
  wed.banner = { tekst: 'LOOP VRIJ', sub: 'Weg bij je verdediger, dan PASS (bal vragen) en SCHIET.', t: 1.6 };
  meld('Eén aanval. Je bestuurt de speler zonder bal. Loop vrij van je verdediger, vraag de bal met PASS en schiet met SCHIET als je vrij staat.');
}
function eindAanval(soort, tekst) {
  const P = wed.proef; if (P.einde) return;
  const sr = P.serie; sr.aanvallen++;
  if (soort === 'raak') { sr.raak++; sr.reeks++; if (sr.reeks > sr.beste) { sr.beste = sr.reeks; try { SH.bewaar('korfkoorts_aanval', { beste: sr.beste }); } catch (e) {} } } else sr.reeks = 0;
  sr.score = wed.score; P.einde = { soort, tekst, t: 0 }; laad = null; inv.leeg(); document.body.classList.add('klaar');
  $('knopOpnieuw').focus({ preventScroll: true });
  meld(`${tekst}. ${sr.raak} van ${sr.aanvallen} aanvallen raak. Druk op Opnieuw, spatie of X voor een nieuwe aanval.`);
}
function opnieuwAanval() { const sr = wed && wed.proef ? wed.proef.serie : null; document.body.classList.remove('klaar'); nieuweAanvalProef(sr); inv.leeg(); cv.focus(); }
function cue(x, z, tekst, kleur) { if (wed) wed.cue = { x, z, tekst, kleur, t: 1.6 }; }   // korte melding op het veld, op de plek zelf

function geefBal(p) { bal.houder = p; bal.los = false; bal.vx = bal.vz = bal.vh = 0; p.vx = p.vz = 0; p.balT = 0; }
const aanvallers = () => spelers.filter(p => p.rol === 'aanval');
const verdedigers = () => spelers.filter(p => p.rol === 'verdediging');
const ikVal = () => wed.aanval === 'thuis';
// welke speler bestuur je nu?
function bestuurd() {
  const a = aanvallers();
  if (ikVal()) {
    if (bal.houder) return a.find(p => p !== bal.houder);
    if (bal.doel && bal.doel.rol === 'aanval') return bal.doel;
    return a.reduce((m, p) => S.afstand(p, bal) < S.afstand(m, bal) ? p : m);
  }
  // verdediging: de verdediger van de aanvaller zónder bal (bij een losse bal: die het dichtst bij de bal staat)
  const v = verdedigers();
  if (bal.houder && bal.houder.rol === 'aanval') return v.find(p => p.man !== bal.houder);
  if (bal.doel && bal.doel.rol === 'aanval') return bal.doel.man;
  return v.reduce((m, p) => S.afstand(p, bal) < S.afstand(m, bal) ? p : m);
}

/* ---------- spelregels ---------- */
const dPaal = p => Math.hypot(p.x - PAAL.x, p.z - PAAL.z);
function kijktNaar(v, s) { const dx = s.x - v.x, dz = s.z - v.z, l = Math.hypot(dx, dz) || 1; return (dx * v.kijkX + dz * (v.kijkZ || 0)) / l > 0.4; }
// Verdedigd (spelregels korfbal): binnen armlengte, dichter bij de paal, kijkt de schutter aan, verdedigt actief (arm op), en hetzelfde geslacht.
function verdedigdDoor(s) {
  return verdedigers().find(v => v.gesl === s.gesl && S.afstand(v, s) <= ARM && dPaal(v) < dPaal(s) && kijktNaar(v, s) && v.armOp) || null;
}

/* ---------- schieten ---------- */
let laad = null; // {t, p}
function schiet(p, kracht, auto) {
  const d = dPaal(p), h0 = 2.3, theta = d < 3 ? 1.15 : 0.98;
  const vIdeaal = S.worpSnelheid(d, KORF + 0.05 - h0, theta) || 8;
  let v;
  if (auto != null) v = vIdeaal * (1 + auto);
  else {
    const vMax = 13.5, vSpeler = vMax * kracht, fout = (vSpeler - vIdeaal) * NIVEAU[wed.niveau].hulp * (wed.heet ? 0.5 : 1);
    v = vIdeaal + fout;
  }
  const dx = (PAAL.x - p.x) / (d || 1), dz = (PAAL.z - p.z) / (d || 1);
  bal.houder = null; bal.los = true; bal.x = p.x + dx * 0.3; bal.z = p.z + dz * 0.3; bal.h = h0;
  bal.vx = dx * v * Math.cos(theta); bal.vz = dz * v * Math.cos(theta); bal.vh = v * Math.sin(theta);
  bal.schot = { door: p, team: p.team, afstand: d, v0: v, theta, h0, t: 0, x0: p.x, z0: p.z }; bal.doel = null; bal.t = 0; bal.laatst = p; p.schotT = T;
  p.armOp = true; p.armT = 0.4;
  if (p.team === 'thuis') wed.statistiek.schoten++;
  geluid.pass();
}
function controleerKorf(dt, vorigeH) {
  if (!bal.schot) return;
  const dh = Math.hypot(bal.x - PAAL.x, bal.z - PAAL.z);
  // paal
  if (dh < 0.17 && bal.h < KORF - 0.1 && bal.h > 0.2) { bal.vx = -bal.vx * 0.5; bal.vz = -bal.vz * 0.5; geluid.rand(); }
  if (vorigeH >= KORF && bal.h < KORF && bal.vh < 0) {
    if (dh < RING + 0.06) { doelpunt(); return; }
    if (dh < RING + 0.17) { // op de rand
      const hoek = Math.random() * Math.PI * 2, k = 1.2 + Math.random() * 1.4;
      bal.vx = Math.cos(hoek) * k; bal.vz = Math.sin(hoek) * k; bal.vh = 1.6 + Math.random() * 1.6; bal.h = KORF + 0.02; geluid.rand(); bal.schot.rand = true; toon('RAND!', '#ffe14d', 0.6);
      wed.schotklok = 25; // de bal raakt de korf: schotklok opnieuw
    }
  }
}

/* ---------- gebeurtenissen ---------- */
function doelpunt() {
  const sch = bal.schot, team = sch.team;
  if (wed.proef) { bal.schot = null; bal.vx *= 0.2; bal.vz *= 0.2; bal.vh = -1; geluid.net(); const p = sch.doorloop ? 1500 : sch.afstand > 7 ? 1500 : 1000; wed.score += p; wed.thuis++; toon('DOELPUNT! +' + p, '#5dff8f', 1.6); return eindAanval('raak', sch.doorloop ? 'Doorloopbal' : sch.afstand > 7 ? 'Afstandsschot' : 'Doelpunt'); }
  bal.schot = null; bal.vx *= 0.2; bal.vz *= 0.2; bal.vh = -1;
  wed[team]++; wed.doelpunten++;
  geluid.net(); setTimeout(() => geluid.juich(), 120);
  let tekst = 'DOELPUNT!';
  if (team === 'thuis') {
    wed.statistiek.raak++; wed.reeks++;
    let p = sch.doorloop ? 1500 : sch.afstand > 7 ? 1500 : 1000;
    if (wed.heet) p *= 2;
    wed.score += p;
    if (sch.doorloop) tekst = 'DOORLOOPBAL!'; else if (sch.afstand > 7) tekst = 'AFSTANDSSCHOT!';
    if (wed.reeks >= 3 && !wed.heet) { wed.heet = true; toon('HEET!', '#ff7a2a', 2.5, 1); meld('Je bent heet! Je schoten gaan makkelijker raak en tellen dubbel.'); }
    toon(tekst + ' +' + p, '#5dff8f', 1.6);
  } else { wed.reeks = 0; wed.heet = false; toon(KK.TEAMS.gast.kort + ' SCOORT', '#ff8a8a', 1.6); }
  meld(`${team === 'thuis' ? 'Doelpunt voor jou' : 'De ' + KK.TEAMS.gast.naam + ' scoren'}. Stand ${wed.thuis}–${wed.gast}.`);
  wed.na = { t: 1.8, doe: () => {
    if (wed.doelpunten % 2 === 0) { wed.wissel++; toon('VAKWISSEL!', '#3ee8ff', 1.8, 1); meld('Vakwissel: na elke twee doelpunten wisselen aanvallers en verdedigers.'); }
    nieuweAanval(team === 'thuis' ? 'gast' : 'thuis', 'uitworp na het doelpunt');
  } };
}
function balWissel(reden, soortVraag, kort, plek) {
  geluid.fluit();
  if (plek) cue(plek.x, plek.z, kort.replace('!', ''), '#ff8a8a');
  if (wed.proef) {
    const t = { 'VERDEDIGD!': 'Verdedigd: loop eerst vrij van je verdediger', 'UIT!': 'Uitbal: de lijn is al uit', 'SCHOTKLOK!': 'Tijd op: schiet binnen ' + PROEF_KLOK + ' seconden', 'DUWEN!': 'Duwen is een overtreding' }[kort] || reden;
    return eindAanval(kort === 'VERDEDIGD!' ? 'mis' : 'kwijt', t);
  }
  const naar = wed.aanval === 'thuis' ? 'gast' : 'thuis';
  if (wed.aanval === 'thuis') { wed.reeks = 0; if (wed.heet) { wed.heet = false; } }
  toon(kort, '#ffe14d', 1.6);
  meld(reden);
  const vraagNu = wed.leren && soortVraag && T - (wed.laatsteVraag || -99) > 35;   // hooguit één vraag per 35 seconden
  if (vraagNu) wed.laatsteVraag = T;
  wed.na = { t: 1.2, doe: () => { if (vraagNu) stelVraag(soortVraag, () => nieuweAanval(naar, reden)); else nieuweAanval(naar, reden); } };
}

/* ---------- Fluit jij? ---------- */
function stelVraag(soort, verder) {
  const lijst = KK.VRAGEN[soort] && Math.random() < 0.6 ? KK.VRAGEN[soort] : KK.VRAGEN.algemeen;
  const q = lijst[Math.floor(Math.random() * lijst.length)];
  const volgorde = q.o.map((_, i) => i).sort(() => Math.random() - 0.5);
  scherm = 'vraag'; vraagOpen = verder; inv.leeg();
  $('vraagTekst').textContent = q.q; $('vraagUitleg').textContent = '';
  const box = $('vraagOpties'); box.innerHTML = '';
  volgorde.forEach(i => {
    const b = document.createElement('button'); b.textContent = q.o[i];
    b.onclick = () => {
      box.querySelectorAll('button').forEach(x => x.disabled = true);
      const goed = i === q.a; wed.statistiek.vragen++;
      if (goed) { wed.statistiek.goed++; wed.score += 500; geluid.goed(); } else geluid.fout();
      $('vraagUitleg').innerHTML = (goed ? '<b class="goed">✓ Goed! +500</b> ' : `<b class="fout">✗ Niet goed.</b> Het goede antwoord: ${q.o[q.a]}. `) + q.u;
      const v = document.createElement('button'); v.className = 'groot'; v.textContent = 'VERDER ▶';
      v.onclick = () => { $('vraagScherm').hidden = true; scherm = 'spel'; const f = vraagOpen; vraagOpen = null; f && f(); cv.focus(); };
      box.appendChild(v); v.focus();
    };
    box.appendChild(b);
  });
  $('vraagScherm').hidden = false;
  setTimeout(() => box.querySelector('button').focus(), 30);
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
  p.x = Math.max(0.3, Math.min(VAK - 0.3, p.x + p.vx * dt)); p.z = Math.max(0.3, Math.min(VAK - 0.3, p.z + p.vz * dt));
  if (Math.abs(p.vx) + Math.abs(p.vz) > 0.4) { p.stap += Math.hypot(p.vx, p.vz) * dt * 2.2; }
  // niet door de paal heen lopen
  const dp = dPaal(p); if (dp < 0.45) { p.x = PAAL.x + (p.x - PAAL.x) / (dp || 1) * 0.45; p.z = PAAL.z + (p.z - PAAL.z) / (dp || 1) * 0.45; }
}
function kijk(p, x, z) { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz) || 1; p.kijkX = dx / l; p.kijkZ = dz / l; }
function naarDoel(p, x, z, vmax, dt) { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz); beweeg(p, l > 0.15 ? dx / l * Math.min(1, l / 1.2) : 0, l > 0.15 ? dz / l * Math.min(1, l / 1.2) : 0, vmax, dt); }

let turbo = 1;
function update(dt) {
  T += dt;
  cam.volg((bal.x + PAAL.x) / 2, dt);   // bal én korf in beeld
  berichten.forEach(b => b.d -= dt); berichten = berichten.filter(b => b.d > 0);
  if (!wed || (scherm !== 'spel' && scherm !== 'demo')) return;
  if (wed.banner) { wed.banner.t -= dt; if (wed.banner.t <= 0) wed.banner = null; }
  if (wed.cue) { wed.cue.t -= dt; if (wed.cue.t <= 0) wed.cue = null; }
  if (wed.proef && wed.proef.einde) {
    const E = wed.proef.einde; E.t += dt; spelers.forEach(p => { if (bal.houder !== p) beweeg(p, 0, 0, 0, dt, 6); }); if (!bal.houder) S.balStap(bal, dt, null);
    if (E.t > 0.35 && (inv.isIn('schiet') || inv.isIn('actie'))) opnieuwAanval();
    return;
  }
  if (wed.na) { wed.na.t -= dt; balStapjes(dt); if (wed.na.t <= 0) { const f = wed.na.doe; wed.na = null; f(); } return; }
  if (wed.pauze > 0) { wed.pauze -= dt; inv.isIn('actie'); inv.isIn('schiet'); return; }
  // klokken
  if (scherm === 'spel') {
    if (!wed.proef) wed.klok -= dt; wed.schotklok -= dt;
    if (wed.klok <= 0) { wed.klok = 0; return eindeHelft(); }
    if (wed.schotklok <= 0) { wed.schotklok = 0; return balWissel('De schotklok is afgelopen: 25 seconden zonder schot op de korf. De bal gaat naar de andere ploeg.', 'klok', 'SCHOTKLOK!'); }
  }
  const N = NIVEAU[wed.niveau], ik = demo ? null : bestuurd();
  // turbo
  const wilTurbo = inv.knop.turbo && ik;
  turbo = wilTurbo ? Math.max(0, turbo - dt / 2.5) : Math.min(1, turbo + dt / 4);
  const vIk = 6 * (wilTurbo && turbo > 0 ? 1.3 : 1);
  // spelers
  spelers.forEach(p => {
    p.duwT = Math.max(0, p.duwT - dt); p.armT = Math.max(0, (p.armT || 0) - dt);
    if (bal.houder === p) { p.vx = p.vz = 0; kijk(p, PAAL.x, PAAL.z); p.balT += dt; return; }
    if (p === ik) { beweeg(p, inv.x, inv.z, vIk, dt, 12); if (Math.abs(inv.x) + Math.abs(inv.z) > 0.1) { p.kijkX = inv.x; p.kijkZ = inv.z; }
      if (p.rol === 'verdediging') { p.armOp = !!inv.knop.actie || p.armT > 0; if (p.man) { if (!(Math.abs(inv.x) + Math.abs(inv.z) > 0.1)) kijk(p, p.man.x, p.man.z); } }
      else p.armOp = false;
      return; }
    if (p.rol === 'verdediging') aiVerdediger(p, dt, N);
    else aiAanvaller(p, dt, N);
  });
  // acties van de speler
  if (!demo) {
    if (ikVal()) {
      const h = bal.houder;
      if (h && h.rol === 'aanval') {
        if (inv.isIn('actie')) passeer(h, aanvallers().find(p => p !== h));
        if (inv.isIn('schiet')) laad = { t: 0 };
        if (laad) { laad.t += dt; if (!inv.knop.schiet) { const k = 1 - Math.abs(1 - ((laad.t / 0.85) % 2)); laad = null; schotPoging(h, k); } }
      } else { inv.isIn('actie'); inv.isIn('schiet'); laad = null; }
      if (inv.isIn('duw') && ik) duw(ik);
    } else {
      if (inv.isIn('duw') && ik) duw(ik);
      inv.isIn('schiet');
    }
  } else aiDemo(dt);
  // AI: de aanval van de tegenstander, en je eigen balbezitter als hij te lang wacht
  aiBalbezitter(dt, N);
  // bal
  balStapjes(dt);
}
function balStapjes(dt) {
  const vh = bal.h;
  if (bal.houder) { const p = bal.houder; bal.x = p.x + (p.kijkX || 0) * 0.25; bal.z = p.z + (p.kijkZ || 0) * 0.25; bal.h = 2.15; return; }
  S.balStap(bal, dt, geluid);
  if (bal.schot) { bal.schot.t += dt; controleerKorf(dt, vh); }
  // één aanval: een schot dat op de vloer valt is mis; zeg of het te kort of te lang was
  if (wed.proef && !wed.proef.einde && bal.schot && bal.schot.team === 'thuis' && bal.h < 0.35 && bal.vh < 0) {
    const s = bal.schot, gelopen = Math.hypot(bal.x - s.x0, bal.z - s.z0), dh = Math.hypot(bal.x - PAAL.x, bal.z - PAAL.z);
    cue(bal.x, bal.z, 'MIS', '#ffe14d');
    return eindAanval('mis', s.rand ? 'Op de rand en eruit' : dh < 1.2 ? 'Bijna: net naast de korf' : gelopen < s.afstand ? 'Te kort: meer kracht' : 'Te lang: minder kracht');
  }
  if (wed.na) return;
  // uit: bij korfbal is de lijn al uit
  if ((bal.x < 0 || bal.x > VAK || bal.z < 0 || bal.z > VAK) && bal.h < 1.2) {
    bal.schot = null; bal.x = Math.max(0.5, Math.min(VAK - 0.5, bal.x)); bal.z = Math.max(0.5, Math.min(VAK - 0.5, bal.z)); bal.vx = bal.vz = 0;
    const laatst = bal.laatst ? bal.laatst.team : wed.aanval;
    if (laatst === wed.aanval) return balWissel('Uitbal: de aanval raakte de bal het laatst. Bij korfbal is de lijn al uit.', 'uit', 'UIT!', { x: bal.x, z: bal.z });
    geluid.fluit(); toon('UIT! BAL BLIJFT', '#ffe14d', 1.2); const h = aanvallers()[0]; h.x = bal.x; h.z = bal.z; geefBal(h); wed.pauze = 0.8; return;
  }
  // vangen
  if (bal.t < 0.18) return;
  for (const p of spelers) {
    if (p.duwT > 0) continue;
    const bereik = p.armOp ? 0.75 : 0.55, hoog = p.armOp ? 2.75 : 2.3;
    if (S.afstand(p, bal) < bereik && bal.h < hoog) {
      if (bal.schot && bal.h > 2.6) continue; // een schot hoog in de lucht vang je niet
      vang(p); return;
    }
  }
}
function vang(p) {
  const wasSchot = !!bal.schot; bal.schot = null; const doel = bal.doel; bal.doel = null;
  if (p.rol === 'verdediging' && wed.proef && !wed.proef.einde) { geefBal(p); cue(p.x, p.z, wasSchot ? 'REBOUND' : 'ONDERSCHEPT', '#3ee8ff'); return eindAanval(wasSchot ? 'mis' : 'kwijt', wasSchot ? 'Mis: de rebound is voor de tegenstander' : 'Onderschept'); }
  if (p.rol === 'verdediging') {
    geefBal(p);
    if (wasSchot) { toon('REBOUND', '#3ee8ff', 0.9); }
    else { toon('ONDERSCHEPT!', '#3ee8ff', 1.2); }
    if (p.team === 'thuis') wed.score += 300;
    wed.na = { t: 0.8, doe: () => nieuweAanval(p.team, wasSchot ? 'rebound' : 'onderschepte pass') };
    return;
  }
  geefBal(p);
  if (wasSchot) { toon('REBOUND!', '#5dff8f', 0.8); wed.schotklok = Math.max(wed.schotklok, 12); }
  // doorloopbal: de bal vangen in volle vaart richting de paal, dichtbij de korf
  const sn = Math.hypot(p.lvx || 0, p.lvz || 0), richting = ((PAAL.x - p.x) * (p.lvx || 0) + (PAAL.z - p.z) * (p.lvz || 0)) / ((dPaal(p) || 1) * (sn || 1));
  if (!wasSchot && doel === p && sn > 4 && richting > 0.55 && dPaal(p) < 4.2 && !verdedigdDoor(p)) doorloop(p);
}
function doorloop(p) {
  const N = NIVEAU[wed.niveau];
  const kans = p.team === 'thuis' ? (wed.niveau === 'moeilijk' ? 0.78 : wed.niveau === 'makkelijk' ? 0.94 : 0.86) * (wed.heet ? 1.1 : 1) : 0.6 * N.ai;
  const raak = Math.random() < kans;
  setTimeout(() => { if (bal.houder === p && scherm === 'spel') { schiet(p, 0, raak ? (Math.random() - 0.5) * 0.01 : (Math.random() < 0.5 ? -1 : 1) * (0.05 + Math.random() * 0.05)); bal.schot.doorloop = true; } }, 140);
}
function passeer(van, naar) {
  if (!naar) return;
  const d = S.afstand(van, naar), t = Math.max(0.3, d / 12);
  const ax = naar.x + naar.vx * t * 0.9, az = naar.z + naar.vz * t * 0.9;
  const dd = Math.hypot(ax - van.x, az - van.z) || 1;
  bal.houder = null; bal.los = true; bal.h = 1.8; bal.x = van.x; bal.z = van.z;
  bal.vx = (ax - van.x) / t; bal.vz = (az - van.z) / t; bal.vh = 9.81 * t / 2;
  bal.doel = naar; bal.t = 0; bal.laatst = van; bal.schot = null;
  geluid.pass(); van.passT = T; naar.vraagT = T;
}
function schotPoging(p, kracht) {
  const v = verdedigdDoor(p);
  if (v) { // verdedigd schieten is een overtreding
    schiet(p, kracht);
    bal.schot = null; // telt niet
    return balWissel(`Verdedigd schot: de verdediger stond binnen armlengte, dichter bij de paal, keek de schutter aan en verdedigde actief. Het schot telt niet en de bal gaat naar de verdediging.`, 'verdedigd', 'VERDEDIGD!', p);
  }
  schiet(p, kracht);
}
function duw(p) {
  // contact is bij korfbal een overtreding
  const doel = spelers.filter(x => x.team !== p.team).find(x => S.afstand(x, p) < 1.2);
  geluid.fluit();
  if (doel) { doel.duwT = 0.6; const d = S.afstand(doel, p) || 1; doel.vx += (doel.x - p.x) / d * 4; doel.vz += (doel.z - p.z) / d * 4; }
  if (p.rol === 'verdediging') {
    toon('DUWEN! STRAFWORP', '#ff8a8a', 1.6);
    const sch = aanvallers()[0]; wed.na = { t: 1.2, doe: () => {
      const f = () => { maakSpelers(wed.aanval); const s = aanvallers()[0]; s.x = PAAL.x - 2.5; s.z = PAAL.z; spelers.filter(x => x !== s).forEach(x => { x.x = Math.max(1, x.x - 3); }); geefBal(s); wed.pauze = 0.9; toon('STRAFWORP', '#ffe14d', 1); setTimeout(() => { if (bal.houder === s) schiet(s, 0, Math.random() < 0.7 ? 0 : 0.07); }, 1300); };
      if (wed.leren) stelVraag('algemeen', f); else f();
    } };
    meld('Duwen is een overtreding. Gaat er een scoringskans verloren, dan volgt een strafworp op 2,5 meter voor de paal.');
  } else {
    balWissel('Duwen is een overtreding van de aanval: de bal gaat naar de verdediging.', 'algemeen', 'DUWEN!');
  }
}

/* ---------- computerspelers ---------- */
function aiVerdediger(v, dt, N) {
  const m = v.man; if (!m) return;
  // blijf tussen je man en de paal; met een kleine vertraging
  const dx = PAAL.x - m.x, dz = PAAL.z - m.z, l = Math.hypot(dx, dz) || 1;
  const dicht = bal.houder === m ? 0.75 : 0.95;
  v.tx += ((m.x + dx / l * dicht) - v.tx) * Math.min(1, dt / N.traag);
  v.tz += ((m.z + dz / l * dicht) - v.tz) * Math.min(1, dt / N.traag);
  naarDoel(v, v.tx, v.tz, N.snel * (v.team === 'thuis' ? 1.05 : 1), dt);
  kijk(v, m.x, m.z);
  // armen omhoog bij een schutter dichtbij, of bij een pass die langskomt
  const passKomt = bal.doel && !bal.houder && S.afstand(v, bal) < 2.2;
  v.armOp = (S.afstand(v, m) < 1.6 && (bal.houder === m || dPaal(m) < 6)) || passKomt || v.armT > 0;
}
const plekken = () => { const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 5; return { x: Math.max(1, Math.min(VAK - 1, PAAL.x + Math.cos(a) * r)), z: Math.max(1, Math.min(VAK - 1, PAAL.z + Math.sin(a) * r)) }; };
function aiAanvaller(p, dt, N) {
  // vrijlopen: een plek kiezen, soms een snelle actie naar de paal
  p.vrijT -= dt;
  if (!p.doel || p.vrijT <= 0 || Math.hypot(p.doel.x - p.x, p.doel.z - p.z) < 0.4) { p.doel = Math.random() < 0.35 ? { x: PAAL.x - 1.2 + Math.random() * 2.4, z: PAAL.z - 1.5 + Math.random() * 3 } : plekken(); p.vrijT = 1.2 + Math.random() * 1.8; }
  if (bal.doel === p) { naarDoel(p, p.x + p.vx * 0.2, p.z + p.vz * 0.2, 5.5, dt); }
  else naarDoel(p, p.doel.x, p.doel.z, 5.4 * (p.team === 'gast' ? N.ai * 0.95 + 0.05 : 1), dt);
  p.lvx = p.vx; p.lvz = p.vz;
  kijk(p, bal.x, bal.z); p.armOp = false;
}
function aiBalbezitter(dt, N) {
  const h = bal.houder; if (!h || h.rol !== 'aanval') { spelers.forEach(p => { p.lvx = p.vx; p.lvz = p.vz; }); return; }
  spelers.forEach(p => { p.lvx = p.vx; p.lvz = p.vz; });
  if (h.team === 'thuis' && !demo) return; // jij beslist zelf
  if (h.balT < 0.5 + Math.random() * 0.2) return;
  const maat = aanvallers().find(p => p !== h), vrij = !verdedigdDoor(h), d = dPaal(h);
  // schieten als het mag en kan
  if (vrij && d < 8 && Math.random() < dt * 3 * N.ai) {
    const kans = Math.max(0.15, Math.min(0.7, 0.85 - d * 0.075)) * N.ai * (d < 1.5 ? 1.2 : 1);
    const raak = Math.random() < kans;
    return schiet(h, 0, raak ? (Math.random() - 0.5) * 0.012 : (Math.random() < 0.5 ? -1 : 1) * (0.04 + Math.random() * 0.08));
  }
  // af en toe verdedigd schieten op de moeilijke stand (een fout van de computer)
  if (!vrij && wed.niveau !== 'moeilijk' && Math.random() < dt * 0.06) { schiet(h, 0, 0.1); bal.schot = null; return balWissel(`Verdedigd schot van de ${KK.TEAMS.gast.naam}: jij verdedigde goed. De bal is voor jou.`, 'verdedigd', 'VERDEDIGD!'); }
  // passen naar een vrije maat
  const maatVrij = maat && S.afstand(maat, maat.man) > 1.3;
  if (maat && (maatVrij && Math.random() < dt * 2.5 || h.balT > 3 + Math.random() * 2)) passeer(h, maat);
}
function aiDemo(dt) {
  const h = bal.houder; if (!h) return;
  if (h.balT > 1 + Math.random()) { const maat = aanvallers().find(p => p !== h); if (!verdedigdDoor(h) && dPaal(h) < 7) schiet(h, 0, Math.random() < 0.6 ? 0 : 0.06); else passeer(h, maat); }
}

/* ---------- einde van een helft en van de wedstrijd ---------- */
function eindeHelft() {
  geluid.zoem(); geluid.fluit(true);
  if (wed.helft === 1) {
    wed.helft = 2; wed.klok = 90; toon('RUST', '#ffe14d', 2);
    meld(`Rust. Stand ${wed.thuis}–${wed.gast}.`);
    wed.na = { t: 1.6, doe: () => { const f = () => { wed.wissel++; nieuweAanval('gast', 'tweede helft'); }; if (wed.leren) stelVraag('algemeen', f); else f(); } };
  } else { scherm = 'einde'; toonEind(); }
}
function toonEind() {
  const win = wed.thuis > wed.gast, gelijk = wed.thuis === wed.gast;
  if (win) wed.score += 5000; else if (gelijk) wed.score += 2000;
  $('eindTitel').textContent = win ? 'GEWONNEN!' : gelijk ? 'GELIJKSPEL' : 'VERLOREN';
  $('eindStand').textContent = `${KK.TEAMS.thuis.naam} ${wed.thuis} – ${wed.gast} ${KK.TEAMS.gast.naam}`;
  const st = wed.statistiek;
  $('eindScore').textContent = `Score: ${wed.score.toLocaleString('nl-NL')} · Schoten raak: ${st.raak} van ${st.schoten}` + (st.vragen ? ` · Fluit jij: ${st.goed} van ${st.vragen} goed` : '');
  const rec = SH.isRecord('korfkoorts', wed.score);
  $('eindRecord').hidden = !rec;
  schermen('eind'); document.body.classList.remove('speelt');
  setTimeout(() => (rec ? $('letters') : $('opnieuw')).focus(), 40);
  meld($('eindTitel').textContent + '. ' + $('eindStand').textContent + '. ' + $('eindScore').textContent);
}

/* ================= TEKENEN ================= */
function tekenZaal(g) {
  const retro = isRetro(), off = -cam.focus * 18;   // de tribune schuift langzamer mee (diepte)
  if (retro) { g.fillStyle = '#2a2050'; g.fillRect(0, 0, W, 80); } else { const gr = g.createLinearGradient(0, 0, 0, 80); gr.addColorStop(0, '#120c2a'); gr.addColorStop(1, '#3a2a6a'); g.fillStyle = gr; g.fillRect(0, 0, W, 80); }
  for (let rij = 0; rij < 5; rij++) for (let i = -2; i < 34; i++) {
    const x = ((i * 16 + (rij % 2) * 8 + off) % 560 + 560) % 560 - 40, y = 20 + rij * 12, spring = wed && wed.na && !zacht() ? Math.max(0, Math.sin(T * 14 + i)) * 2 : 0, n = ((i % 7) + 7) % 7;
    g.fillStyle = ['#e0342a', '#14a3a0', '#f4f4f4', '#ffe14d', '#7a5aff', '#e0342a', '#14a3a0'][(n + rij * 3) % 7]; g.fillRect(x, y - spring, 10, 9);
    g.fillStyle = ['#e8b48c', '#8a5a3a', '#f2cc9c', '#5a3a2a'][(n + rij) % 4]; g.fillRect(x + 2, y - 7 - spring, 6, 6);
    if ((n + rij) % 3 === 0 && wed && wed.na && !zacht()) { g.fillRect(x - 2, y - 10 - spring, 2, 6); g.fillRect(x + 10, y - 10 - spring, 2, 6); }
  }
  g.fillStyle = 'rgba(8,10,24,.5)'; g.fillRect(0, 0, W, 80);   // rustiger tribune: het spel staat op de voorgrond
  if (!retro && window.SpeelhalOlifant) window.SpeelhalOlifant.bord(g, 'korfkoorts', Math.max(12, Math.min(W - 130, 32 + off * .35)), 46, 117, 33);
  const borden = ['KORF 3,5 M', 'DAME VERDEDIGT DAME', 'SCHOTKLOK 25 S', 'NA 2 DOELPUNTEN: WISSEL'], bw = W / borden.length;
  borden.forEach((t, i) => { const bx = ((i * bw + off * 1.4) % W + W) % W; [bx, bx - W].forEach(xx => { g.fillStyle = ['#1d4fd8', '#c2410c', '#15803d', '#6d28d9'][i]; g.fillRect(xx, 80, bw, 14); S.tekst(g, t, xx + bw / 2, 87, 8, '#fff'); }); });
  // vloer
  const a = cam.punt(-0.6, 0), b = cam.punt(VAK + 0.6, 0), c = cam.punt(VAK + 0.6, VAK), d = cam.punt(-0.6, VAK);
  g.fillStyle = retro ? '#2a6a3a' : '#215a32'; g.fillRect(0, 94, W, H - 94);
  g.fillStyle = retro ? '#d8a860' : '#c99a55';
  g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineTo(c.x, c.y); g.lineTo(d.x, d.y); g.closePath(); g.fill();
  g.strokeStyle = retro ? 'rgba(150,100,40,.35)' : 'rgba(120,80,30,.25)'; g.lineWidth = 1;
  for (let z = 0; z <= VAK; z += 0.6) { const p1 = cam.punt(-0.6, z), p2 = cam.punt(VAK + 0.6, z); g.beginPath(); g.moveTo(p1.x, Math.round(p1.y) + 0.5); g.lineTo(p2.x, Math.round(p2.y) + 0.5); g.stroke(); }
  // lijnen
  const lijn = (x1, z1, x2, z2) => { const p = cam.punt(x1, z1), q = cam.punt(x2, z2); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); };
  g.strokeStyle = '#ffffff'; g.lineWidth = 2;
  lijn(0, 0, VAK, 0); lijn(VAK, 0, VAK, VAK); lijn(VAK, VAK, 0, VAK); lijn(0, VAK, 0, 0);
  // de cirkel rond het strafworppunt (2,5 m voor de paal)
  g.beginPath(); for (let i = 0; i <= 48; i++) { const h = i / 48 * Math.PI * 2, p = cam.punt(PAAL.x - 2.5 + Math.cos(h) * 2.5, PAAL.z + Math.sin(h) * 2.5); i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); } g.stroke();
  const sp = cam.punt(PAAL.x - 2.5, PAAL.z); g.fillStyle = '#fff'; g.fillRect(sp.x - 2, sp.y - 1, 4, 2);
  const ml = cam.punt(0, 0); S.tekst(g, 'MIDDENLIJN', ml.x + 4, ml.y - 6, 7, 'rgba(255,255,255,.75)', 'left');
}
function tekenPaal(g, voor) {
  const v = cam.punt(PAAL.x, PAAL.z, 0), t = cam.punt(PAAL.x, PAAL.z, KORF);
  if (!voor) { g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(v.x, v.y, 3, 1.2, 0, 0, 7); g.fill(); }
  g.fillStyle = isRetro() ? '#c8ccd4' : '#d8dde6'; g.fillRect(v.x - 2.5, t.y, 5, v.y - t.y); g.fillStyle = '#9aa0a8'; g.fillRect(v.x + 1, t.y, 1.5, v.y - t.y);
  // de korf: geel, cilindervormig, zonder bord
  const r = RING * cam.px * t.s * 1.3, hh = 0.3 * cam.ph * t.s;   // de korf: 40 cm doorsnede, iets groter getekend
  g.fillStyle = '#ffd23f'; g.fillRect(t.x - r + r, t.y - hh, r * 2, hh);
  g.strokeStyle = '#e0a800'; g.lineWidth = 2; g.beginPath(); g.ellipse(t.x + r, t.y - hh, r, r * 0.35, 0, 0, 7); g.stroke();
  g.fillStyle = '#c89a1a'; g.fillRect(t.x, t.y - hh * 0.55, r * 2, 1.5); g.fillStyle = '#b8860b'; g.fillRect(t.x - 2, t.y - hh * 0.5, 4, 2.5);
}
function tekenWereld(g) {
  tekenZaal(g);
  // alles van achter naar voren
  const items = spelers.map(p => ({ z: p.z, f: () => tekenSpelerVan(g, p) }));
  items.push({ z: PAAL.z, f: () => tekenPaal(g) });
  items.push({ z: bal.houder ? bal.houder.z + 0.01 : bal.z, f: () => { const h = bal.houder; if (h && h.beeld && beeldAan()) SportBeelden.balInHand(g, S, cam, h.beeld); else S.tekenBal(g, bal, cam, isRetro()); } });
  items.sort((a, b) => a.z - b.z).forEach(i => i.f());
  if (wed && wed.cue) { const q = cam.punt(wed.cue.x, wed.cue.z, 0), a = Math.min(1, wed.cue.t * 2);
    g.globalAlpha = a; g.strokeStyle = wed.cue.kleur; g.lineWidth = 2; g.beginPath(); g.ellipse(q.x, q.y, 14, 5, 0, 0, 7); g.stroke();
    g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(q.x - 38, q.y + 8, 76, 14); S.tekst(g, wed.cue.tekst, q.x, q.y + 15, 8, wed.cue.kleur); g.globalAlpha = 1; }
  // baan van het schot als je heet bent (de parabool)
  if (wed && wed.heet && bal.schot && bal.schot.team === 'thuis') tekenBaan(g);
}
/* ---------- spelerbeelden (Modern) ----------
   Vier personages: per ploeg een dame en een heer. Korfbal: afstandsschot uit stand, geen sprongschot.
   Ontbreekt er een beeld, dan de hele wedstrijd de getekende figuren; Retro altijd de getekende figuren. */
const BEELD = window.SportBeelden ? SportBeelden.laad(window.KK_SPRITES, 'spelers/') : { ok: false };
const beeldAan = () => !!(wed && wed.sprites && !isRetro());
function kkPose(p) {
  const A = KK_SPRITES.actiesVeldspeler, D = KK_SPRITES.duurPerFrameMs, F = SportBeelden.frame, heeft = bal.houder === p, v = Math.hypot(p.vx || 0, p.vz || 0);
  if (bal.schot && bal.schot.door === p && p.schotT != null && T - p.schotT < 0.45) return 'afstandsschot-02';
  if (heeft && laad && p === bestuurd()) return 'afstandsschot-01';
  if (p.passT != null && T - p.passT < 0.32) return F(A.pass, T - p.passT, D.pass, true);
  if (!heeft && p.vraagT != null && T - p.vraagT < 0.55 && p.rol === 'aanval') return 'vraag-01';
  if (p.rol === 'verdediging') return p.armOp ? 'verdedigen-01' : v > 0.6 ? F(A.vrijlopen, T + p.nr * 0.11, D.vrijlopen) : 'verdedigen-02';
  if (v > 0.6) return F(A.vrijlopen, T + p.nr * 0.11, D.vrijlopen);
  if (heeft) return 'pass-01';   // bal vast voor de borst
  return 'klaar-01';
}
function tekenSpelerVan(g, p) {
  const T2 = KK.TEAMS[p.team], ik = !demo && p === bestuurd();
  if (beeldAan()) {
    const pers = (p.team === 'thuis' ? 'thuis' : 'uit') + '-' + (p.gesl === 'D' ? 'dame' : 'heer');
    const info = BEELD.teken(g, cam, p, pers, kkPose(p), SportBeelden.richting(p, cam), { rand: ik ? '#ffe14d' : null });
    if (info) {
      p.beeld = info;
      // D of H blijft zichtbaar: dame verdedigt dame is een spelregel
      g.fillStyle = 'rgba(8,10,24,.78)'; g.fillRect(Math.round(info.x - 5), Math.round(info.top - 9), 10, 10);
      g.font = '700 8px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = p.gesl === 'D' ? '#ff9ad8' : '#9ad8ff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.gesl, info.x, info.top - 4);
      return kkMarkeringen(g, p, { x: info.x, top: info.top - 10 }, ik);
    }
  }
  p.beeld = null;
  const q = S.tekenSpeler(g, p, cam, { shirt: T2.shirt, broek: T2.broek, nrKleur: T2.nrKleur, huid: p.gesl === 'D' ? (p.team === 'thuis' ? '#e8b48c' : '#8a5a3a') : (p.team === 'thuis' ? '#c88a5a' : '#f2cc9c'), haar: p.gesl === 'D' ? (p.team === 'thuis' ? '#f2cc5c' : '#1a1a1a') : (p.team === 'thuis' ? '#3a2416' : '#7a4a1a'), staart: p.gesl === 'D',
    armOp: p.armOp || bal.houder === p, nr: p.nr, label: p.gesl, labelKleur: p.gesl === 'D' ? '#ff9ad8' : '#9ad8ff', rand: ik ? '#ffe14d' : null });
  kkMarkeringen(g, p, q, ik);
}
function kkMarkeringen(g, p, q, ik) {
  if (ik) { g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(q.x, q.top - 14); g.lineTo(q.x - 5, q.top - 22); g.lineTo(q.x + 5, q.top - 22); g.fill(); }
  if (bal.houder === p && !demo) {   // balbezit: een bal-icoon (andere vorm dan het gele pijltje van jouw speler)
    const y = q.top - (ik ? 30 : 16); g.fillStyle = '#1a0a24'; g.beginPath(); g.arc(q.x, y, 6, 0, 7); g.fill(); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(q.x, y, 4.5, 0, 7); g.fill();
    g.strokeStyle = '#1a0a24'; g.lineWidth = 1; g.beginPath(); g.moveTo(q.x - 4.5, y); g.lineTo(q.x + 4.5, y); g.stroke();
  }
  if (p.duwT > 0) S.tekst(g, '!', q.x + 12, q.top, 14, '#ff8a8a');
}
function tekenBaan(g) {
  const s = bal.schot; g.strokeStyle = 'rgba(255,122,42,.8)'; g.setLineDash([2, 2]); g.lineWidth = 1; g.beginPath();
  const vx = Math.cos(s.theta) * s.v0, vh = Math.sin(s.theta) * s.v0, dx = (PAAL.x - s.door.x) / s.afstand, dz = (PAAL.z - s.door.z) / s.afstand;
  for (let i = 0; i <= 30; i++) { const d = s.afstand * i / 30, t = d / vx, h = s.h0 + vh * t - 4.905 * t * t, p = cam.punt(s.door.x + dx * d, s.door.z + dz * d, h); i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); }
  g.stroke(); g.setLineDash([]);
}

/* ---------- HUD (altijd scherp) ---------- */
function tekenHUDProef(g) {
  const P = wed.proef, sr = P.serie, M = W / 2;
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(M - 128, 3, 256, 30);
  S.pix(g, 'AANVAL ' + (sr.aanvallen + (P.einde ? 0 : 1)) + ' · RAAK ' + sr.raak, M, 12, 7, '#ffe14d');
  S.pix(g, sr.reeks >= 2 ? sr.reeks + ' OP RIJ · BESTE ' + sr.beste : 'BESTE REEKS ' + sr.beste, M, 25, 6, '#ecf3ff');
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 3, 70, 30); S.pix(g, 'TIJD', 39, 11, 6, '#b9c3dd'); S.pix(g, String(Math.max(0, Math.ceil(wed.schotklok))), 39, 24, 9, wed.schotklok < 5 ? '#ff5a3c' : '#5dff8f');
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(W - 74, 3, 70, 30); S.pix(g, 'PUNTEN', W - 39, 11, 6, '#b9c3dd'); S.pix(g, String(wed.score), W - 39, 24, 7, '#fff');
  const h = bal.houder;
  if (h && h.rol === 'aanval' && !P.einde) { const q = cam.punt(h.x, h.z, 0), vd = verdedigdDoor(h); g.fillStyle = vd ? '#b3261e' : '#17703f'; g.fillRect(q.x - 34, q.y + 9, 68, 14); S.tekst(g, vd ? '✗ VERDEDIGD' : '✓ VRIJ', q.x, q.y + 16.5, 9, '#fff'); }
  if (laad && h && !P.einde) { const q = cam.punt(h.x, h.z, 0), k = 1 - Math.abs(1 - ((laad.t / 0.85) % 2)), d = dPaal(h), th = d < 3 ? 1.15 : 0.98, ideaal = (S.worpSnelheid(d, KORF + 0.05 - 2.3, th) || 8) / 13.5;
    const bx = q.x - 40, by = q.y - 10, bh = 70, zone = 0.05 / NIVEAU[wed.niveau].hulp;
    g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(bx, by - bh, 9, bh); g.fillStyle = '#17703f'; g.fillRect(bx, by - bh * Math.min(1, ideaal + zone), 9, bh * zone * 2); g.fillStyle = '#ffe14d'; g.fillRect(bx - 2, by - bh * k - 1.5, 13, 3); }
  berichten.forEach(b => S.pix(g, b.t, M, b.rij ? 112 : 96, b.rij ? 9 : 13, b.k));
  if (wed.banner && !P.einde) { g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(M - 170, 112, 340, 42); S.pix(g, wed.banner.tekst, M, 126, 11, '#ffe14d'); if (wed.banner.sub) S.tekst(g, wed.banner.sub, M, 143, 10, '#ecf3ff'); }
  if (P.einde) {
    const kl = P.einde.soort === 'raak' ? '#5dff8f' : P.einde.soort === 'mis' ? '#ffe14d' : '#ff8a8a';
    g.fillStyle = 'rgba(8,10,24,.9)'; g.fillRect(M - 128, 36, 256, 44);
    S.pix(g, P.einde.soort === 'raak' ? 'RAAK!' : P.einde.soort === 'mis' ? 'MIS' : 'BAL KWIJT', M, 46, 9, kl);
    S.tekst(g, P.einde.tekst, M, 59, 8, '#ecf3ff'); S.pix(g, 'OPNIEUW: SPATIE · X · TIK', M, 72, 5, '#b9c3dd');
  }
  S.tekenStick(g, inv);
}
function tekenHUD(g) {
  if (wed.proef) return tekenHUDProef(g);
  const T1 = KK.TEAMS.thuis, T2 = KK.TEAMS.gast, M = W / 2;
  // scorebord bovenin het midden
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(M - 128, 3, 256, 30);
  g.fillStyle = T1.shirt; g.fillRect(M - 126, 5, 70, 26); g.fillStyle = T2.shirt; g.fillRect(M + 56, 5, 70, 26);
  S.pix(g, T1.kort, M - 91, 12, 7, '#fff'); S.pix(g, T2.kort, M + 91, 12, 7, '#fff');
  S.pix(g, String(wed.thuis), M - 91, 24, 9, '#fff'); S.pix(g, String(wed.gast), M + 91, 24, 9, '#fff');
  const m = Math.floor(wed.klok / 60), s = Math.floor(wed.klok % 60);
  S.pix(g, `${m}:${String(s).padStart(2, '0')}`, M, 13, 11, '#ffe14d');
  S.pix(g, (wed.helft === 1 ? '1E' : '2E') + ' HELFT', M, 27, 6, '#b9c3dd');
  // links: schotklok en turbo (niet onderin: daar liggen op een telefoon de knoppen)
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 3, 70, 30); S.pix(g, 'SCHOT', 39, 11, 6, '#b9c3dd'); S.pix(g, String(Math.ceil(wed.schotklok)), 39, 24, 9, wed.schotklok < 6 ? '#ff5a3c' : '#5dff8f');
  if (!demo) { g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 36, 70, 14); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(8, 44, 62, 3); g.fillStyle = turbo > 0.3 ? '#3ee8ff' : '#ff8a8a'; g.fillRect(8, 44, 62 * turbo, 3); S.pix(g, 'TURBO', 8, 39.5, 4.5, '#b9c3dd', 'left'); }
  // rechts: punten
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(W - 74, 3, 70, 30); S.pix(g, 'PUNTEN', W - 39, 11, 6, '#b9c3dd'); S.pix(g, String(wed.score), W - 39, 24, 7, '#fff');
  if (wed.heet) S.pix(g, 'HEET!', W - 39, 44, 8, T % 0.6 < 0.3 || zacht() ? '#ff7a2a' : '#ffe14d');
  // vrij of verdedigd, onder de voeten van de balbezitter
  const h = bal.houder;
  if (h && h.rol === 'aanval' && !wed.na && !demo) {
    const q = cam.punt(h.x, h.z, 0), vd = verdedigdDoor(h);
    g.fillStyle = vd ? '#b3261e' : '#17703f'; g.fillRect(q.x - 34, q.y + 9, 68, 14);
    S.tekst(g, vd ? '✗ VERDEDIGD' : '✓ VRIJ', q.x, q.y + 16.5, 9, '#fff');
    if (laad && ikVal()) { // krachtmeter
      const k = 1 - Math.abs(1 - ((laad.t / 0.85) % 2)), d = dPaal(h), th = d < 3 ? 1.15 : 0.98, ideaal = (S.worpSnelheid(d, KORF + 0.05 - 2.3, th) || 8) / 13.5;
      const bx = q.x - 40, by = q.y - 10, bh = 70, zone = 0.05 / NIVEAU[wed.niveau].hulp * (wed.heet ? 2 : 1);
      g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(bx, by - bh, 9, bh);
      g.fillStyle = '#17703f'; g.fillRect(bx, by - bh * Math.min(1, ideaal + zone), 9, bh * zone * 2);
      g.fillStyle = '#ffe14d'; g.fillRect(bx - 2, by - bh * k - 1.5, 13, 3);
    }
  }
  // berichten en banners
  berichten.forEach(b => S.pix(g, b.t, M, b.rij ? 96 : 74, b.rij ? 10 : 14, b.k));
  if (wed.banner) { g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(M - 170, 112, 340, 42); S.pix(g, wed.banner.tekst, M, 126, 11, '#ffe14d'); if (wed.banner.sub) S.tekst(g, wed.banner.sub, M, 143, 10, '#ecf3ff'); }
  S.tekenStick(g, inv);
}

/* ---------- hoofdlus ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}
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
  if (scherm === 'demo' || scherm === 'menu') { S.pix(ctx, 'KORFKOORTS', W / 2 + 1, 40, 24, '#ffe14d'); }
  else tekenHUD(ctx);
}

/* ================= MENU'S ================= */
function schermen(id) { ['menu', 'pauze', 'vraagScherm', 'eind'].forEach(x => { const el = $(x); if (el) el.hidden = x !== id; }); }
function toonMenu() { nieuweWedstrijd(true); scherm = 'demo'; inv.actief = false; schermen('menu'); document.body.classList.remove('speelt', 'proef', 'klaar'); vulRecords(); setTimeout(() => $('speel').focus(), 50); }
function startProef() {
  schermen(null); document.body.classList.remove('klaar'); nieuweAanvalProef(null); scherm = 'spel'; inv.actief = true; inv.leeg();
  document.body.classList.add('speelt', 'proef'); SH.groot(); geluid.fluit(true); cv.focus();
  $('info').innerHTML = '<b>KORFKOORTS</b>Eén aanval. Joystick: de speler zónder bal. PASS: vraag de bal. SCHIET: ingedrukt houden voor kracht. Schiet alleen als je vrij staat.';
}
function vulRecords() { const b = serieOpslag().beste || 0; $('recordsProef').innerHTML = b ? `<caption>Op dit apparaat</caption><tr><td>Langste reeks raak op rij</td><td>${b}</td></tr>` : ''; const t = $('records'), r = SH.ranglijst('korfkoorts'); t.innerHTML = r.length ? '<caption>Records op dit apparaat</caption>' + r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '<caption>Nog geen records</caption>'; }
function start() {
  schermen(null); document.body.classList.remove('proef', 'klaar'); nieuweWedstrijd(false); scherm = 'spel'; inv.actief = true; inv.leeg();
  document.body.classList.add('speelt'); SH.groot(); geluid.fluit(true); cv.focus();
  $('info').innerHTML = '<b>KORFKOORTS</b>Joystick: de speler zónder bal. PASS en SCHIET: de speler mét bal. In de verdediging: ARMEN omhoog.';
}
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
// knoplabel volgt de situatie: PASS in de aanval, ARMEN in de verdediging
setInterval(() => { const b = document.querySelector('[data-knop=actie]'); if (b && wed) b.textContent = wed.aanval === 'thuis' ? 'PASS' : 'ARMEN'; const s = document.querySelector('[data-knop=schiet]'); if (s && wed) s.disabled = wed.aanval !== 'thuis'; }, 200);

const bewaarOpties = () => { try { SH.bewaar('korfkoorts_opties', { leren: optie('leren'), niveau: keuze('niveau') }); } catch (x) {} };
const zetNiveau = n => document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === n)));
document.querySelectorAll('[data-niveau]').forEach(b => { b.onclick = () => { zetNiveau(b.dataset.niveau); bewaarOpties(); }; });
$('leren').onclick = () => { const b = $('leren'); b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); bewaarOpties(); };
document.querySelectorAll('[data-look]').forEach(b => { const zet = () => document.querySelectorAll('[data-look]').forEach(x => x.setAttribute('aria-pressed', String((x.dataset.look === 'retro') === isRetro()))); b.onclick = () => { SH.zet('look', b.dataset.look); zet(); }; zet(); });
(() => { const o = SH.lees ? SH.lees('korfkoorts_opties', null) : null; zetNiveau(o && o.niveau ? o.niveau : 'normaal'); $('leren').setAttribute('aria-pressed', String(o ? o.leren !== false : false)); })();
$('start').onclick = start;
$('speel').onclick = startProef;
$('knopOpnieuw').addEventListener('click', () => { if (wed && wed.proef && wed.proef.einde) opnieuwAanval(); });
$('knopMenu').addEventListener('click', () => toonMenu());
cv.addEventListener('pointerdown', () => { if (scherm === 'spel' && wed && wed.proef && wed.proef.einde && wed.proef.einde.t > 0.35) opnieuwAanval(); });
$('verder').onclick = () => pauze(false);
$('stoppen').onclick = toonMenu;
$('opnieuw').onclick = start;
$('naarMenu').onclick = toonMenu;
$('bewaar').onclick = () => { SH.voegToe('korfkoorts', $('letters').value, wed.score); $('eindRecord').hidden = true; vulRecords(); $('opnieuw').focus(); };
$('letters').addEventListener('keydown', e => { if (e.key === 'Enter') $('bewaar').click(); });

function begin() { maat(); SH.draaiScherm(); toonMenu(); requestAnimationFrame(frame); }
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('16px "Press Start 2P"'), document.fonts.load('700 16px "Atkinson Hyperlegible"')]).catch(() => {}).finally(begin); else begin();

// testhaak (alleen voor geautomatiseerde controles)
window.__kk = { BEELD, startProef, opnieuwAanval, eindAanval, schotPoging, passeer, get wed() { return wed; }, get scherm() { return scherm; }, set scherm(v) { scherm = v; }, get spelers() { return spelers; }, bal: () => bal, inv, update, render, start, verdedigdDoor, bestuurd, schiet, passeer, PAAL };
})();
