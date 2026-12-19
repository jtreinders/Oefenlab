/* Paraboolpunt — arcadebasketbal, 2 tegen 2. Eigen spel voor de Speelhal van Oefenlab.
   Aanval: je bestuurt de speler mét bal (dribbelen mag). PASS = naar je medespeler. SCHIET: houd vast; je ziet de baan
   als parabool, met de formule in topvorm. Laat los als de baan door de ring gaat.
   Verdediging: je bestuurt de verdediger bij de bal. BLOK = armen omhoog. */
(() => {
'use strict';
const SH = window.Speelhal || { instellingen: {}, zet() {}, ranglijst: () => [], isRecord: () => false, voegToe() {}, minderBeweging: () => false, pasAan() {}, draaiScherm() {}, groot() {}, lees: (k, d) => d, bewaar() {} };
const S = window.Sport, PP = window.PP, { W, H } = S;
const $ = id => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d');
const laag = document.createElement('canvas'); laag.width = W; laag.height = H; const lctx = laag.getContext('2d');
const isRetro = () => (SH.instellingen.look || 'retro') === 'retro';
const zacht = () => SH.minderBeweging();
const geluid = S.geluid(SH);

/* ---------- veld: een helft van 15 × 14 m. x = breedte, z = afstand tot de achterlijn ---------- */
const BR = 15, LEN = 14, MIDX = 7.5, RING = { x: 7.5, z: 1.575, h: 3.05, r: 0.25 }, BORD = { z: 1.2, x1: 6.6, x2: 8.4, h1: 2.9, h2: 3.95 };
const DRIE = 6.75, HOEK = 6.6, BUCKET = { x1: 5.05, x2: 9.95, z: 5.8 };
// Zijaanzicht: je kijkt van opzij, de basket staat rechts en de camera volgt de bal. Ingezoomd, met grote spelers.
const cam = S.camera({ zij: true, lengte: LEN, breedte: BR, cx: W / 2, y0: 168, px: 46, pz: 6.1, ph: 38, zoom: 1.35, volgMin: 4.2, volgMax: 11 });
const NIVEAU = { makkelijk: { snel: 4.5, hulp: 0.2, ai: 0.75, kijk: 1 }, normaal: { snel: 5.2, hulp: 0.32, ai: 1, kijk: 0.75 }, moeilijk: { snel: 5.9, hulp: 0.5, ai: 1.2, kijk: 0.45 } };
const dRing = p => Math.hypot(p.x - RING.x, p.z - RING.z);
const isDrie = p => (p.x < MIDX - HOEK || p.x > MIDX + HOEK) ? true : dRing(p) > DRIE;
const inBucket = p => p.x > BUCKET.x1 && p.x < BUCKET.x2 && p.z < BUCKET.z;
const THETA = 0.92;   // vaste werphoek (ongeveer 53 graden)

let schaal = 3;
function maat() {
  SH.pasAan(cv, W, H, $('info'), $('bediening'));
  const cssW = parseFloat(cv.style.width) || W * 2, dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pw = Math.min(1600, Math.max(W, Math.round(cssW * dpr)));
  if (cv.width !== pw) { cv.width = pw; cv.height = Math.round(pw * H / W); }
  schaal = cv.width / W;
}
window.addEventListener('resize', maat);

const inv = S.invoer(cv, { ' ': 'actie', z: 'actie', x: 'schiet', enter: 'schiet', shift: 'turbo' });
let scherm = 'menu', wed = null, spelers = [], bal = S.nieuweBal(), T = 0, berichten = [], demo = false, vraagOpen = null, laad = null, turbo = 1;
const keuze = id => { const b = document.querySelector(`[data-${id}][aria-pressed="true"]`); return b ? b.dataset[id] : null; };
const optie = id => { const b = $(id); return !!(b && b.getAttribute('aria-pressed') === 'true'); };

function nieuweWedstrijd(isDemo) {
  demo = !!isDemo;
  wed = { thuis: 0, gast: 0, helft: 1, klok: 90, aanval: 'thuis', score: 0, reeks: 0, heet: false, schotklok: 24,
    niveau: isDemo ? 'normaal' : (keuze('niveau') || 'normaal'), leren: !isDemo && optie('leren'), st: { schoten: 0, raak: 0, drie: 0, vragen: 0, goed: 0 }, banner: null, formule: null };
  nieuweAanval('thuis', 'inbrengen');
}
function maakSpelers(aanval) {
  const verd = aanval === 'thuis' ? 'gast' : 'thuis';
  const sp = (team, rol, nr, x, z) => ({ team, rol, nr, x, z, vx: 0, vz: 0, kijkX: 0, kijkZ: -1, stap: 0, armOp: false, tx: x, tz: z, h: 0, vh: 0, bucketT: 0 });
  spelers = [sp(aanval, 'aanval', 7, 7.5, 10.5), sp(aanval, 'aanval', 23, 2, 5), sp(verd, 'verdediging', 11, 7.5, 9), sp(verd, 'verdediging', 33, 3, 4.2)];
  spelers[2].man = spelers[0]; spelers[3].man = spelers[1];
}
function nieuweAanval(team, reden) {
  wed.aanval = team; wed.schotklok = 24; maakSpelers(team); geefBal(spelers[0]); wed.pauze = 1.2; laad = null;
  wed.banner = { tekst: team === 'thuis' ? 'JIJ VALT AAN' : PP.TEAMS[team].naam.toUpperCase() + ' VALLEN AAN', sub: reden || '', t: 1.2 };
  meld(team === 'thuis' ? 'Jij valt aan. Dribbel, pass en schiet. Houd SCHIET vast: je ziet de baan van de bal als parabool.' : `De ${PP.TEAMS[team].naam} vallen aan. Houd BLOK ingedrukt om je armen op te steken.`);
}
function geefBal(p) { bal.houder = p; bal.schot = null; bal.doel = null; p.vx *= 0.4; p.vz *= 0.4; }
const aanvallers = () => spelers.filter(p => p.rol === 'aanval');
const verdedigers = () => spelers.filter(p => p.rol === 'verdediging');
const ikVal = () => wed.aanval === 'thuis';
function bestuurd() {
  if (ikVal()) { if (bal.houder && bal.houder.rol === 'aanval') return bal.houder; if (bal.doel && bal.doel.rol === 'aanval') return bal.doel; return aanvallers().reduce((m, p) => S.afstand(p, bal) < S.afstand(m, bal) ? p : m); }
  return verdedigers().reduce((m, p) => S.afstand(p, bal) < S.afstand(m, bal) ? p : m);
}
function toon(t, k, d, rij) { berichten = berichten.filter(b => b.rij !== (rij || 0)); berichten.push({ t, k, d, rij: rij || 0 }); }
function meld(t) { const m = $('melding'); if (m) m.textContent = t; }
function beweeg(p, dx, dz, vmax, dt, acc) {
  const l = Math.hypot(dx, dz), tvx = l > 0.05 ? dx / Math.max(1, l) * vmax : 0, tvz = l > 0.05 ? dz / Math.max(1, l) * vmax : 0, k = Math.min(1, dt * (acc || 9));
  p.vx += (tvx - p.vx) * k; p.vz += (tvz - p.vz) * k;
  p.x = Math.max(0.3, Math.min(BR - 0.3, p.x + p.vx * dt)); p.z = Math.max(0.3, Math.min(LEN - 0.3, p.z + p.vz * dt));
  if (Math.abs(p.vx) + Math.abs(p.vz) > 0.4) p.stap += Math.hypot(p.vx, p.vz) * dt * 2.2;
}
function naar(p, x, z, vmax, dt) { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz); beweeg(p, l > 0.15 ? dx / l * Math.min(1, l / 1.2) : 0, l > 0.15 ? dz / l * Math.min(1, l / 1.2) : 0, vmax, dt); }
function kijk(p, x, z) { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz) || 1; p.kijkX = dx / l; p.kijkZ = dz / l; }

/* ---------- de worp: een parabool ---------- */
const VMAX = 12.5;
function worp(p, k) { // beginsnelheid bij kracht k (0..1); de hulp trekt een stukje naar de ideale snelheid
  const d = dRing(p), h0 = 2.25 + p.h, ideaal = S.worpSnelheid(d, RING.h - h0, THETA) || 8;
  const v = ideaal + (VMAX * k - ideaal) * NIVEAU[wed.niveau].hulp * (wed.heet ? 0.5 : 1);
  return { d, h0, v, ideaal };
}
function topvorm(h0, v) { // h(x) = a(x − p)² + q, x = horizontale afstand vanaf het loslaten
  const c = Math.cos(THETA), s = Math.sin(THETA), g = 9.81;
  return { a: -g / (2 * v * v * c * c), p: v * v * s * c / g, q: h0 + v * v * s * s / (2 * g) };
}
const nl = (x, n) => x.toFixed(n).replace('.', ',');
function schiet(p, v, d, h0) {
  const dx = (RING.x - p.x) / (d || 1), dz = (RING.z - p.z) / (d || 1);
  bal.houder = null; bal.x = p.x + dx * 0.2; bal.z = p.z + dz * 0.2; bal.h = h0;
  bal.vx = dx * v * Math.cos(THETA); bal.vz = dz * v * Math.cos(THETA); bal.vh = v * Math.sin(THETA);
  bal.schot = { door: p, team: p.team, drie: isDrie(p), d, h0, v, t: 0 }; bal.doel = null; bal.t = 0; bal.laatst = p; p.armT = 0.4;
  if (p.team === 'thuis') { wed.st.schoten++; const f = topvorm(h0, v); wed.formule = { ...f, t: 4 }; }
  // een computerverdediger springt soms mee om te blokken
  verdedigers().forEach(v2 => { if (v2.man === p && v2 !== (demo ? null : bestuurd()) && S.afstand(v2, p) < 1.6 && v2.h <= 0 && Math.random() < 0.28 * NIVEAU[wed.niveau].ai) { v2.vh = 3.2; v2.h = 0.01; v2.armT = 0.6; } });
  geluid.pass();
}

/* ---------- spel ---------- */
function update(dt) {
  T += dt;
  berichten.forEach(b => b.d -= dt); berichten = berichten.filter(b => b.d > 0);
  if (wed && wed.formule) { wed.formule.t -= dt; if (wed.formule.t <= 0) wed.formule = null; }
  cam.volg(bal.z, dt);
  if (!wed || (scherm !== 'spel' && scherm !== 'demo')) return;
  if (wed.banner) { wed.banner.t -= dt; if (wed.banner.t <= 0) wed.banner = null; }
  spelers.forEach(p => { if (p.h > 0 || p.vh > 0) { p.vh -= 9.81 * dt; p.h += p.vh * dt; if (p.h <= 0) { p.h = 0; p.vh = 0; } } });
  if (wed.na) { wed.na.t -= dt; balStap(dt); if (wed.na.t <= 0) { const f = wed.na.doe; wed.na = null; f(); } return; }
  if (wed.pauze > 0) { wed.pauze -= dt; inv.isIn('actie'); inv.isIn('schiet'); return; }
  if (scherm === 'spel') {
    wed.klok -= dt; wed.schotklok -= dt;
    if (wed.klok <= 0) { wed.klok = 0; return eindeHelft(); }
    if (wed.schotklok <= 0) return wissel('De schotklok is afgelopen: 24 seconden zonder schot dat de ring raakt.', 'klok', 'SCHOTKLOK!');
  }
  // 3 seconden in de bucket
  for (const p of aanvallers()) { p.bucketT = inBucket(p) ? p.bucketT + dt : 0; if (p.bucketT > 3 && scherm === 'spel') return wissel('Een aanvaller stond langer dan 3 seconden in de bucket. De bal gaat naar de tegenstander.', 'bucket', '3 SECONDEN!'); }
  const N = NIVEAU[wed.niveau], ik = demo ? null : bestuurd();
  const wilTurbo = inv.knop.turbo && ik; turbo = wilTurbo ? Math.max(0, turbo - dt / 2.5) : Math.min(1, turbo + dt / 4);
  const vIk = 6 * (wilTurbo && turbo > 0 ? 1.28 : 1);
  spelers.forEach(p => {
    p.armT = Math.max(0, (p.armT || 0) - dt);
    if (p === ik) {
      const rr = cam.richting(inv.x, inv.z);
      if (!(laad && bal.houder === p)) { beweeg(p, rr.dx, rr.dz, vIk * (bal.houder === p ? 0.92 : 1), dt, 12); if (Math.abs(rr.dx) + Math.abs(rr.dz) > 0.1) { p.kijkX = rr.dx; p.kijkZ = rr.dz; } }
      else beweeg(p, 0, 0, 0, dt, 12);
      p.armOp = p.rol === 'verdediging' ? (!!inv.knop.actie || p.armT > 0) : false;
      if (p.rol === 'verdediging' && inv.isIn('actie') && p.h <= 0 && S.afstand(p, bal) < 2.5) { p.vh = 3.2; p.h = 0.01; }
      return;
    }
    if (p.rol === 'verdediging') aiVerdediger(p, dt, N); else aiAanvaller(p, dt, N);
  });
  const h = bal.houder;
  if (!demo && ikVal() && h && h.rol === 'aanval') {
    if (inv.isIn('actie') && !laad) passeer(h, aanvallers().find(p => p !== h));
    if (inv.isIn('schiet')) { laad = { t: 0 }; }
    if (laad) { laad.t += dt; if (!inv.knop.schiet) { const k = 1 - Math.abs(1 - ((laad.t / 1.6) % 2)); laad = null; h.vh = 3; h.h = 0.01; const w = worp(h, k); schiet(h, w.v, w.d, w.h0); } }
  } else if (!demo) { inv.isIn('actie'); inv.isIn('schiet'); if (!(h && h.rol === 'aanval')) laad = null; }
  if (demo || !ikVal()) aiBalbezitter(dt, N);
  balStap(dt);
}
function passeer(van, naarP) {
  if (!naarP) return;
  const d = S.afstand(van, naarP), t = Math.max(0.25, d / 13), ax = naarP.x + naarP.vx * t * 0.8, az = naarP.z + naarP.vz * t * 0.8;
  bal.houder = null; bal.h = 1.4; bal.x = van.x; bal.z = van.z; bal.vx = (ax - van.x) / t; bal.vz = (az - van.z) / t; bal.vh = 9.81 * t / 2;
  bal.doel = naarP; bal.t = 0; bal.laatst = van; bal.schot = null; geluid.pass();
}
function balStap(dt) {
  if (bal.houder) { const p = bal.houder, dribbel = Math.hypot(p.vx, p.vz) > 0.5 && p.h <= 0 && !laad;
    bal.x = p.x + (p.kijkX || 0) * 0.35 + 0.25; bal.z = p.z + (p.kijkZ || 0) * 0.3; bal.h = dribbel ? 0.15 + Math.abs(Math.sin(T * 8)) * 0.85 : 1.6 + p.h; return; }
  const vh = bal.h, vz = bal.z;
  S.balStap(bal, dt, geluid);
  if (bal.schot) bal.schot.t += dt;
  // bord
  if (vz > BORD.z && bal.z <= BORD.z && bal.x > BORD.x1 && bal.x < BORD.x2 && bal.h > BORD.h1 && bal.h < BORD.h2) { bal.vz = -bal.vz * 0.6; bal.z = BORD.z + 0.02; geluid.stuit(0.6); }
  // ring
  if (vh >= RING.h && bal.h < RING.h && bal.vh < 0) {
    const dr = Math.hypot(bal.x - RING.x, bal.z - RING.z);
    if (dr < RING.r - 0.02 && bal.schot) return score();
    if (dr < RING.r + 0.14) { const a = Math.random() * Math.PI * 2; bal.vx = Math.cos(a) * 1.6; bal.vz = Math.abs(Math.sin(a)) * 1.6 + 0.4; bal.vh = 1.8 + Math.random(); bal.h = RING.h + 0.02; geluid.rand(); toon('RING!', '#ffe14d', 0.6); if (bal.schot) bal.schot.ring = true; }
  }
  if (wed.na) return;
  if ((bal.x < 0 || bal.x > BR || bal.z < 0 || bal.z > LEN) && bal.h < 1) {
    const laatst = bal.laatst ? bal.laatst.team : wed.aanval;
    if (laatst === wed.aanval) return wissel('De bal ging uit. Bij basketbal is de lijn al uit: de tegenstander brengt in.', 'uit', 'UIT!');
    toon('INBRENGEN', '#ffe14d', 1); const a = aanvallers()[0]; a.x = Math.max(0.5, Math.min(BR - 0.5, bal.x)); a.z = Math.max(0.5, Math.min(LEN - 0.5, bal.z)); geefBal(a); wed.pauze = 0.7; return;
  }
  // blok
  if (bal.schot && bal.t < 0.35) for (const v of verdedigers()) {
    if (v.armOp && v.h > 0.2 && S.afstand(v, bal) < 0.6 && bal.h < 2.7 + v.h) { /* blokken kan alleen met een sprong */ bal.vx *= -0.3; bal.vz = Math.abs(bal.vz) * 0.5 + 1; bal.vh = 1.5; bal.schot = null; geluid.stuit(1); toon('BLOK!', '#3ee8ff', 1); if (v.team === 'thuis') wed.score += 300; break; }
  }
  if (bal.t < 0.15) return;
  for (const p of spelers) {
    const bereik = p.armOp ? 0.75 : 0.55;
    if (S.afstand(p, bal) < bereik && bal.h < 2.4 + p.h) {
      if (bal.schot && bal.h > 1.6) continue;
      const wasSchot = !!bal.schot || (bal.laatst && bal.laatst.rol === 'aanval' && !bal.doel && bal.t > 0.6), ring = bal.schot && bal.schot.ring; bal.schot = null;
      if (p.rol === 'verdediging') { geefBal(p); toon(wasSchot ? 'REBOUND' : 'ONDERSCHEPT!', '#3ee8ff', 1.1); if (p.team === 'thuis') wed.score += 300; wed.na = { t: 0.8, doe: () => nieuweAanval(p.team, wasSchot ? 'verdedigende rebound' : 'onderschepte bal') }; return; }
      geefBal(p); if (wasSchot) { toon('REBOUND!', '#5dff8f', 0.8); if (ring) wed.schotklok = 14; }
      return;
    }
  }
}
function score() {
  const sch = bal.schot, team = sch.team, pt = sch.drie ? 3 : 2;
  bal.schot = null; bal.vx *= 0.1; bal.vz *= 0.1;
  wed[team] += pt; geluid.net(); setTimeout(() => geluid.juich(), 120);
  if (team === 'thuis') {
    wed.st.raak++; if (sch.drie) wed.st.drie++; wed.reeks++;
    let p = pt * 500; if (wed.heet) p *= 2; wed.score += p;
    toon((pt === 3 ? 'DRIEPUNTER! +' : 'SCORE! +') + p, '#5dff8f', 1.6);
    if (wed.reeks >= 3 && !wed.heet) { wed.heet = true; toon('HEET!', '#ff7a2a', 2.5, 1); meld('Je bent heet: je worpen gaan makkelijker raak en tellen dubbel.'); }
  } else { wed.reeks = 0; wed.heet = false; toon(PP.TEAMS.gast.kort + ' SCOORT ' + pt, '#ff8a8a', 1.6); }
  meld(`${team === 'thuis' ? pt + ' punten voor jou' : 'De ' + PP.TEAMS.gast.naam + ' scoren ' + pt}. Stand ${wed.thuis}–${wed.gast}.`);
  wed.na = { t: 1.8, doe: () => nieuweAanval(team === 'thuis' ? 'gast' : 'thuis', 'inbrengen na de score') };
}
function wissel(reden, soortVraag, kort) {
  geluid.fluit();
  const naarT = wed.aanval === 'thuis' ? 'gast' : 'thuis';
  if (wed.aanval === 'thuis') { wed.reeks = 0; wed.heet = false; }
  toon(kort, '#ffe14d', 1.4); meld(reden); bal.schot = null; laad = null;
  const vraagNu = wed.leren && soortVraag && T - (wed.laatsteVraag || -99) > 35; if (vraagNu) wed.laatsteVraag = T;
  wed.na = { t: 1.2, doe: () => { if (vraagNu) stelVraag(soortVraag, () => nieuweAanval(naarT, reden)); else nieuweAanval(naarT, reden); } };
}

/* ---------- Fluit jij? ---------- */
function stelVraag(soort, verder) {
  const lijst = PP.VRAGEN[soort] && Math.random() < 0.65 ? PP.VRAGEN[soort] : PP.VRAGEN.algemeen;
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
function aiVerdediger(v, dt, N) {
  const m = v.man; if (!m) return;
  const dx = RING.x - m.x, dz = RING.z - m.z, l = Math.hypot(dx, dz) || 1, afst = bal.houder === m ? 0.9 : 1.4;
  v.tx += ((m.x + dx / l * afst) - v.tx) * Math.min(1, dt / 0.3); v.tz += ((m.z + dz / l * afst) - v.tz) * Math.min(1, dt / 0.3);
  naar(v, v.tx, v.tz, N.snel, dt); kijk(v, m.x, m.z);
  v.armOp = (bal.houder === m && S.afstand(v, m) < 1.8) || (bal.doel && !bal.houder && S.afstand(v, bal) < 2) || v.armT > 0;
  // rebound: naar de bal
  if (!bal.houder && !bal.doel && bal.t > 0.5) naar(v, bal.x, bal.z, N.snel, dt);
}
function aiAanvaller(p, dt, N) {
  p.zoekT = (p.zoekT || 0) - dt;
  if (p.zoekT <= 0) { p.zoekT = 1 + Math.random() * 1.6; const a = Math.random() * Math.PI, r = 2.5 + Math.random() * 5.5; p.doelP = { x: Math.max(1, Math.min(BR - 1, RING.x + Math.cos(a) * r)), z: Math.max(1, Math.min(LEN - 1, RING.z + Math.sin(a) * r)) }; }
  if (!bal.houder && !bal.doel && bal.t > 0.5) { naar(p, bal.x, bal.z, 5.2, dt); return; }   // rebound
  if (bal.doel === p) naar(p, p.x + p.vx * 0.2, p.z + p.vz * 0.2, 5.5, dt);
  else if (bal.houder === p) { if (!p.loopNaar || Math.hypot(p.loopNaar.x - p.x, p.loopNaar.z - p.z) < 0.4) p.loopNaar = p.doelP; naar(p, p.loopNaar.x, p.loopNaar.z, 4.6 * N.ai, dt); }
  else naar(p, p.doelP.x, p.doelP.z, 5, dt);
  if (inBucket(p) && p.bucketT > 1.8) naar(p, p.x, BUCKET.z + 1.5, 5, dt);   // op tijd uit de bucket
  kijk(p, bal.x, bal.z); p.armOp = false;
}
function aiBalbezitter(dt, N) {
  const h = bal.houder; if (!h || h.rol !== 'aanval') { if (!h && !bal.doel && bal.t > 0.5) spelers.filter(p => p.rol === 'aanval' && p !== (demo ? null : bestuurd())).forEach(p => naar(p, bal.x, bal.z, 5, dt)); return; }
  if (h.gooi) { h.gooi.t -= dt; if (h.gooi.t <= 0) { const g2 = h.gooi; h.gooi = null; schiet(h, g2.v, g2.d, g2.h0); } return; }
  h.denkT = (h.denkT || 0) + dt;
  const d = dRing(h), vrij = !verdedigers().some(v => S.afstand(v, h) < 1.3);
  if (h.denkT > 0.7 && d < 8 && (vrij || wed.schotklok < 4) && Math.random() < dt * 2.2 * N.ai) {
    const kans = Math.max(0.2, Math.min(0.6, 0.76 - d * 0.07)) * N.ai * (vrij ? 1 : 0.55), raak = Math.random() < kans;
    const h0 = 2.25 + 0.4, ideaal = S.worpSnelheid(d, RING.h - h0, THETA) || 8;
    h.vh = 3; h.h = 0.01; h.gooi = { t: 0.25, v: ideaal * (raak ? 1 + (Math.random() - 0.5) * 0.006 : 1 + (Math.random() < 0.5 ? -1 : 1) * (0.03 + Math.random() * 0.05)), d, h0 }; h.denkT = 0; return;
  }
  if (h.denkT > 1.6 + Math.random() * 1.2) { h.denkT = 0; h.loopNaar = null; passeer(h, aanvallers().find(p => p !== h)); }
}
function aiDemoAanval(dt) { if (demo) aiBalbezitter(dt, NIVEAU.normaal); }

/* ---------- einde ---------- */
function eindeHelft() {
  geluid.zoem(); geluid.fluit(true);
  if (wed.helft === 1) { wed.helft = 2; wed.klok = 90; toon('RUST', '#ffe14d', 2); meld(`Rust. Stand ${wed.thuis}–${wed.gast}.`); wed.na = { t: 1.6, doe: () => { const f = () => nieuweAanval('gast', 'tweede helft'); if (wed.leren) stelVraag('algemeen', f); else f(); } }; }
  else { scherm = 'einde'; toonEind(); }
}
function toonEind() {
  const win = wed.thuis > wed.gast, gelijk = wed.thuis === wed.gast;
  if (win) wed.score += 5000; else if (gelijk) wed.score += 2000;
  $('eindTitel').textContent = win ? 'GEWONNEN!' : gelijk ? 'GELIJKSPEL' : 'VERLOREN';
  $('eindStand').textContent = `${PP.TEAMS.thuis.naam} ${wed.thuis} – ${wed.gast} ${PP.TEAMS.gast.naam}`;
  const st = wed.st;
  $('eindScore').textContent = `Score: ${wed.score.toLocaleString('nl-NL')} · Raak: ${st.raak} van ${st.schoten} (driepunters: ${st.drie})` + (st.vragen ? ` · Vragen: ${st.goed} van ${st.vragen} goed` : '');
  const rec = SH.isRecord('paraboolpunt', wed.score); $('eindRecord').hidden = !rec; schermen('eind'); document.body.classList.remove('speelt');
  setTimeout(() => (rec ? $('letters') : $('opnieuw')).focus(), 40);
  meld($('eindTitel').textContent + '. ' + $('eindStand').textContent + '. ' + $('eindScore').textContent);
}

/* ================= TEKENEN ================= */
function tekenZaal(g) {
  const retro = isRetro(), off = -cam.focus * 18;   // de tribune schuift langzamer mee (diepte)
  if (retro) { g.fillStyle = '#2a2050'; g.fillRect(0, 0, W, 80); } else { const gr = g.createLinearGradient(0, 0, 0, 80); gr.addColorStop(0, '#120c2a'); gr.addColorStop(1, '#3a2a6a'); g.fillStyle = gr; g.fillRect(0, 0, W, 80); }
  for (let rij = 0; rij < 5; rij++) for (let i = -2; i < 34; i++) {
    const x = ((i * 16 + (rij % 2) * 8 + off) % 560 + 560) % 560 - 40, y = 20 + rij * 12, spring = wed && wed.na && !zacht() ? Math.max(0, Math.sin(T * 14 + i)) * 2 : 0, n = ((i % 7) + 7) % 7;
    g.fillStyle = ['#1f9d4a', '#7a3ad8', '#f4f4f4', '#ffe14d', '#3ee8ff', '#e0342a', '#1f9d4a'][(n + rij * 3) % 7]; g.fillRect(x, y - spring, 10, 9);
    g.fillStyle = ['#e8b48c', '#8a5a3a', '#f2cc9c', '#5a3a2a'][(n + rij) % 4]; g.fillRect(x + 2, y - 7 - spring, 6, 6);
    if ((n + rij) % 3 === 0 && wed && wed.na && !zacht()) { g.fillRect(x - 2, y - 10 - spring, 2, 6); g.fillRect(x + 10, y - 10 - spring, 2, 6); }
  }
  const borden = ['DRIEPUNTSLIJN 6,75 M', 'RING OP 3,05 M', 'SCHOTKLOK 24 S', 'BUCKET: MAX 3 S'], bw = W / borden.length;
  borden.forEach((t, i) => { const bx = ((i * bw + off * 1.4) % W + W) % W; [bx, bx - W].forEach(xx => { g.fillStyle = ['#1d4fd8', '#c2410c', '#15803d', '#6d28d9'][i]; g.fillRect(xx, 80, bw, 14); S.tekst(g, t, xx + bw / 2, 87, 8, '#fff'); }); });
  const a = cam.punt(-0.5, 0), b = cam.punt(BR + 0.5, 0), c = cam.punt(BR + 0.5, LEN), d = cam.punt(-0.5, LEN);
  g.fillStyle = retro ? '#5a2a2a' : '#4a2222'; g.fillRect(0, 94, W, H - 94);
  g.fillStyle = retro ? '#d8a860' : '#c99a55'; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineTo(c.x, c.y); g.lineTo(d.x, d.y); g.closePath(); g.fill();
  // bucket in een eigen kleur
  const q = (x, z) => cam.punt(x, z); let p1 = q(BUCKET.x1, 0), p2 = q(BUCKET.x2, 0), p3 = q(BUCKET.x2, BUCKET.z), p4 = q(BUCKET.x1, BUCKET.z);
  g.fillStyle = retro ? '#c0402a' : '#b03a26'; g.beginPath(); g.moveTo(p1.x, p1.y); g.lineTo(p2.x, p2.y); g.lineTo(p3.x, p3.y); g.lineTo(p4.x, p4.y); g.closePath(); g.fill();
  g.strokeStyle = retro ? 'rgba(150,100,40,.35)' : 'rgba(120,80,30,.25)'; g.lineWidth = 1;
  for (let x = 0; x <= BR; x += 0.5) { const s1 = cam.punt(x, -0.5), s2 = cam.punt(x, LEN + 0.5); g.beginPath(); g.moveTo(s1.x, Math.round(s1.y) + 0.5); g.lineTo(s2.x, Math.round(s2.y) + 0.5); g.stroke(); }
  g.strokeStyle = '#fff'; g.lineWidth = 2;
  const lijn = (x1, z1, x2, z2) => { const s1 = cam.punt(x1, z1), s2 = cam.punt(x2, z2); g.beginPath(); g.moveTo(s1.x, s1.y); g.lineTo(s2.x, s2.y); g.stroke(); };
  lijn(0, 0, BR, 0); lijn(0, 0, 0, LEN); lijn(BR, 0, BR, LEN); lijn(0, LEN, BR, LEN);
  lijn(BUCKET.x1, 0, BUCKET.x1, BUCKET.z); lijn(BUCKET.x2, 0, BUCKET.x2, BUCKET.z); lijn(BUCKET.x1, BUCKET.z, BUCKET.x2, BUCKET.z);
  // driepuntslijn: rechte stukken in de hoeken en een boog van 6,75 m
  const zh = RING.z + Math.sqrt(DRIE * DRIE - HOEK * HOEK);
  lijn(MIDX - HOEK, 0, MIDX - HOEK, zh); lijn(MIDX + HOEK, 0, MIDX + HOEK, zh);
  g.beginPath(); const a0 = Math.acos(HOEK / DRIE);
  for (let i = 0; i <= 40; i++) { const an = Math.PI - a0 - i / 40 * (Math.PI - 2 * a0), s1 = cam.punt(RING.x + Math.cos(an) * DRIE, RING.z + Math.sin(an) * DRIE); i ? g.lineTo(s1.x, s1.y) : g.moveTo(s1.x, s1.y); }
  g.stroke();
  S.tekst(g, '3 PUNTEN', cam.punt(MIDX, RING.z + DRIE + 1).x, cam.punt(MIDX, RING.z + DRIE + 1).y, 7, 'rgba(255,255,255,.7)');
}
function vlak(g, pts, kleur, rand) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); if (kleur) { g.fillStyle = kleur; g.fill(); } if (rand) { g.strokeStyle = rand; g.lineWidth = 2; g.stroke(); } }
function tekenBasket(g) {
  // paal achter de achterlijn met een arm naar het bord
  const voet = cam.punt(MIDX, -0.9, 0), top = cam.punt(MIDX, -0.9, BORD.h2 + 0.1), arm = cam.punt(MIDX, BORD.z, BORD.h2 - 0.2);
  g.strokeStyle = '#5a5a66'; g.lineWidth = 7; g.beginPath(); g.moveTo(voet.x, voet.y); g.lineTo(top.x, top.y); g.lineTo(arm.x, arm.y); g.stroke();
  g.fillStyle = '#2a62d8'; g.fillRect(voet.x - 10, voet.y - 22, 20, 22);   // beschermkussen
  // bord (van opzij een smalle strook)
  const P = (x, z, h) => cam.punt(x, z, h);
  vlak(g, [P(BORD.x1, BORD.z, BORD.h1), P(BORD.x2, BORD.z, BORD.h1), P(BORD.x2, BORD.z, BORD.h2), P(BORD.x1, BORD.z, BORD.h2)], 'rgba(235,245,255,.92)', '#1a1a22');
  vlak(g, [P(BORD.x1, BORD.z - 0.06, BORD.h1), P(BORD.x2, BORD.z - 0.06, BORD.h1), P(BORD.x2, BORD.z - 0.06, BORD.h2), P(BORD.x1, BORD.z - 0.06, BORD.h2)], null, '#3a3a44');
  vlak(g, [P(7.2, BORD.z, 3.05), P(7.8, BORD.z, 3.05), P(7.8, BORD.z, 3.5), P(7.2, BORD.z, 3.5)], null, '#e0402a');
  // net en ring
  const n = 14, ringPt = i => { const a = i / n * Math.PI * 2; return P(RING.x + Math.cos(a) * RING.r, RING.z + Math.sin(a) * RING.r, RING.h); };
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.2;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b2 = P(RING.x + Math.cos(a) * RING.r * 0.55, RING.z + Math.sin(a) * RING.r * 0.55, RING.h - 0.42), t = ringPt(i); g.beginPath(); g.moveTo(t.x, t.y); g.lineTo(b2.x, b2.y); g.stroke(); }
  g.strokeStyle = wed && wed.heet && !zacht() ? '#ff7a2a' : '#e0502a'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= n; i++) { const t = ringPt(i); i ? g.lineTo(t.x, t.y) : g.moveTo(t.x, t.y); } g.stroke();
}
function baanPunten(p, v, d, h0, fractie) {
  const dx = (RING.x - p.x) / (d || 1), dz = (RING.z - p.z) / (d || 1), f = topvorm(h0, v), pts = [];
  const tot = Math.min(d + 0.5, d * fractie + 0.3);
  for (let i = 0; i <= 36; i++) { const x = tot * i / 36, hh = f.a * (x - f.p) ** 2 + f.q; if (hh < 0) break; pts.push(cam.punt(p.x + dx * x, p.z + dz * x, hh)); }
  return pts;
}
function tekenWereld(g) {
  tekenZaal(g);
  // diepte: van opzij gezien is x de diepte (verder weg = eerst tekenen)
  const items = spelers.map(p => ({ z: p.x, f: () => tekenSpelerVan(g, p) }));
  items.push({ z: MIDX - 0.3, f: () => tekenBasket(g) });
  items.push({ z: bal.houder ? bal.houder.x + 0.01 : bal.x, f: () => S.tekenBal(g, bal, cam, isRetro()) });
  items.sort((a, b) => a.z - b.z).forEach(i => i.f());
  // de parabool tijdens het mikken
  const h = bal.houder;
  if (laad && h && ikVal()) {
    const k = 1 - Math.abs(1 - ((laad.t / 1.6) % 2)), w = worp(h, k), pts = baanPunten(h, w.v, w.d, w.h0, NIVEAU[wed.niveau].kijk + (wed.heet ? 0.3 : 0));
    g.fillStyle = '#ffe14d'; pts.forEach((s, i) => { if (i % 2 === 0) g.fillRect(Math.round(s.x) - 1.5, Math.round(s.y) - 1.5, 3, 3); });
  }
}
function tekenSpelerVan(g, p) {
  const T2 = PP.TEAMS[p.team], ik = !demo && p === bestuurd();
  const huid = ['#e8b48c', '#8a5a3a', '#c88a5a', '#f2cc9c'][(p.nr * 3 + (p.team === 'thuis' ? 0 : 1)) % 4], haar = ['#3a2416', '#1a1a1a', '#f2cc5c', '#7a4a1a'][(p.nr + (p.team === 'thuis' ? 1 : 2)) % 4];
  const q = S.tekenSpeler(g, p, { ...cam, punt: (x, z, hh) => cam.punt(x, z, (hh || 0) + p.h) }, { shirt: T2.shirt, broek: T2.broek, nrKleur: T2.nrKleur, huid, haar, kapsel: ['staart', 'kort', 'afro', 'knot'][(p.nr + (p.team === 'thuis' ? 0 : 2)) % 4], schoen: p.team === 'thuis' ? '#f4f4f4' : '#1a1a22', armOp: p.armOp || (bal.houder === p && (p.h > 0 || laad)), nr: p.nr, rand: ik ? '#ffe14d' : null });
  if (ik) { g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(q.x, q.top - 8); g.lineTo(q.x - 5, q.top - 16); g.lineTo(q.x + 5, q.top - 16); g.fill(); }
  if (p.h > 0) { const sch = cam.punt(p.x, p.z, 0); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(sch.x, sch.y, 10 * sch.s, 3 * sch.s, 0, 0, 7); g.fill(); }
}
function tekenHUD(g) {
  const T1 = PP.TEAMS.thuis, T2 = PP.TEAMS.gast, M = W / 2;
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(M - 128, 3, 256, 30);
  g.fillStyle = T1.shirt; g.fillRect(M - 126, 5, 70, 26); g.fillStyle = T2.shirt; g.fillRect(M + 56, 5, 70, 26);
  S.pix(g, T1.kort, M - 91, 12, 7, '#fff'); S.pix(g, T2.kort, M + 91, 12, 7, '#fff');
  S.pix(g, String(wed.thuis), M - 91, 24, 9, '#fff'); S.pix(g, String(wed.gast), M + 91, 24, 9, '#fff');
  const m = Math.floor(wed.klok / 60), s = Math.floor(wed.klok % 60);
  S.pix(g, `${m}:${String(s).padStart(2, '0')}`, M, 13, 11, '#ffe14d'); S.pix(g, (wed.helft === 1 ? '1E' : '2E') + ' HELFT', M, 27, 6, '#b9c3dd');
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 3, 70, 30); S.pix(g, 'SCHOT', 39, 11, 6, '#b9c3dd'); S.pix(g, String(Math.ceil(wed.schotklok)), 39, 24, 9, wed.schotklok < 6 ? '#ff5a3c' : '#5dff8f');
  if (!demo) { g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 36, 70, 14); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(8, 44, 62, 3); g.fillStyle = turbo > 0.3 ? '#3ee8ff' : '#ff8a8a'; g.fillRect(8, 44, 62 * turbo, 3); S.pix(g, 'TURBO', 8, 39.5, 4.5, '#b9c3dd', 'left'); }
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(W - 74, 3, 70, 30); S.pix(g, 'PUNTEN', W - 39, 11, 6, '#b9c3dd'); S.pix(g, String(wed.score), W - 39, 24, 7, '#fff');
  if (wed.heet) S.pix(g, 'HEET!', W - 39, 44, 8, T % 0.6 < 0.3 || zacht() ? '#ff7a2a' : '#ffe14d');
  // 2 of 3 punten en de bucket-teller bij je speler
  const h = bal.houder;
  if (h && h.rol === 'aanval' && !wed.na && !demo) {
    const q = cam.punt(h.x, h.z, 0), drie = isDrie(h);
    g.fillStyle = drie ? '#6d28d9' : '#1d4fd8'; g.fillRect(q.x - 24, q.y + 8, 48, 14); S.tekst(g, drie ? '3 PUNTEN' : '2 PUNTEN', q.x, q.y + 15.5, 8, '#fff');
  }
  aanvallers().forEach(p => { if (p.bucketT > 0.5 && !demo) { const q = cam.punt(p.x, p.z, 0); g.fillStyle = '#b3261e'; g.fillRect(q.x - 26, q.y + 22, 52, 12); S.tekst(g, 'BUCKET ' + (3 - p.bucketT).toFixed(1), q.x, q.y + 28.5, 7, '#fff'); } });
  // de formule van de baan, in topvorm
  let f = null;
  if (laad && h && ikVal()) { const k = 1 - Math.abs(1 - ((laad.t / 1.6) % 2)), w = worp(h, k); f = topvorm(w.h0, w.v); }
  else if (wed.formule) f = wed.formule;
  if (f && !demo) {
    g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(W / 2 - 110, 36, 220, 32);
    S.tekst(g, `h = ${nl(f.a, 2)}(x − ${nl(f.p, 1)})² + ${nl(f.q, 1)}`, W / 2, 46, 9, '#ffe14d');
    S.tekst(g, `top: na ${nl(f.p, 1)} m is de bal ${nl(f.q, 1)} m hoog`, W / 2, 60, 7, '#ecf3ff');
  }
  berichten.forEach(b => S.pix(g, b.t, M, b.rij ? 100 : 84, b.rij ? 9 : 13, b.k));
  if (wed.banner) { g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(M - 170, 116, 340, 42); S.pix(g, wed.banner.tekst, M, 130, 11, '#ffe14d'); if (wed.banner.sub) S.tekst(g, wed.banner.sub, M, 147, 10, '#ecf3ff'); }
  S.tekenStick(g, inv);
}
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
  if (scherm === 'demo' || scherm === 'menu') S.pix(ctx, 'PARABOOLPUNT', W / 2 + 1, 40, 22, '#ffe14d'); else tekenHUD(ctx);
}

/* ================= MENU'S ================= */
function schermen(id) { ['menu', 'pauze', 'vraagScherm', 'eind'].forEach(x => { const el = $(x); if (el) el.hidden = x !== id; }); }
function toonMenu() { nieuweWedstrijd(true); scherm = 'demo'; inv.actief = false; schermen('menu'); document.body.classList.remove('speelt'); vulRecords(); setTimeout(() => $('start').focus(), 50); }
function vulRecords() { const t = $('records'), r = SH.ranglijst('paraboolpunt'); t.innerHTML = r.length ? '<caption>Records op dit apparaat</caption>' + r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '<caption>Nog geen records</caption>'; }
function start() { schermen(null); nieuweWedstrijd(false); scherm = 'spel'; inv.actief = true; inv.leeg(); document.body.classList.add('speelt'); SH.groot(); geluid.fluit(true); cv.focus(); }
function pauze(aan) {
  if (aan && scherm === 'spel') { scherm = 'pauze'; inv.actief = false; schermen('pauze'); setTimeout(() => $('verder').focus(), 30); }
  else if (!aan && scherm === 'pauze') { schermen(null); scherm = 'spel'; inv.actief = true; inv.leeg(); cv.focus(); }
}
window.addEventListener('keydown', e => { const k = e.key.toLowerCase(); if ((k === 'p' || k === 'escape') && scherm === 'spel') { pauze(true); e.preventDefault(); } else if (k === 'escape' && scherm === 'pauze') pauze(false); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pauze(true); });
document.querySelector('[data-knop=pauze]').addEventListener('click', () => pauze(true));
setInterval(() => { const b = document.querySelector('[data-knop=actie]'); if (b && wed) b.textContent = wed.aanval === 'thuis' ? 'PASS' : 'BLOK'; const s = document.querySelector('[data-knop=schiet]'); if (s && wed) s.disabled = wed.aanval !== 'thuis'; }, 200);
const bewaarOpties = () => { try { SH.bewaar('paraboolpunt_opties', { leren: optie('leren'), niveau: keuze('niveau') }); } catch (x) {} };
const zetNiveau = n => document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === n)));
document.querySelectorAll('[data-niveau]').forEach(b => { b.onclick = () => { zetNiveau(b.dataset.niveau); bewaarOpties(); }; });
$('leren').onclick = () => { const b = $('leren'); b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); bewaarOpties(); };
document.querySelectorAll('[data-look]').forEach(b => { const zet = () => document.querySelectorAll('[data-look]').forEach(x => x.setAttribute('aria-pressed', String((x.dataset.look === 'retro') === isRetro()))); b.onclick = () => { SH.zet('look', b.dataset.look); zet(); }; zet(); });
(() => { const o = SH.lees ? SH.lees('paraboolpunt_opties', null) : null; zetNiveau(o && o.niveau ? o.niveau : 'normaal'); $('leren').setAttribute('aria-pressed', String(o ? o.leren !== false : true)); })();
$('start').onclick = start; $('verder').onclick = () => pauze(false); $('stoppen').onclick = toonMenu; $('opnieuw').onclick = start; $('naarMenu').onclick = toonMenu;
$('bewaar').onclick = () => { SH.voegToe('paraboolpunt', $('letters').value, wed.score); $('eindRecord').hidden = true; vulRecords(); $('opnieuw').focus(); };
$('letters').addEventListener('keydown', e => { if (e.key === 'Enter') $('bewaar').click(); });

function begin() { maat(); SH.draaiScherm(); toonMenu(); requestAnimationFrame(frame); }
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('16px "Press Start 2P"'), document.fonts.load('700 16px "Atkinson Hyperlegible"')]).catch(() => {}).finally(begin); else begin();

window.__pp = { get wed() { return wed; }, get scherm() { return scherm; }, set scherm(v) { scherm = v; }, get spelers() { return spelers; }, bal: () => bal, inv, update, render, start, bestuurd, RING, schiet };
})();
