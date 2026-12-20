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
const isRetro = () => (SH.instellingen.look || 'modern') === 'retro';   // zelfde standaard als de hal (Modern); een eigen keuze blijft gelden
const zacht = () => SH.minderBeweging();
const geluid = S.geluid(SH);

/* ---------- veld: een helft van 15 × 14 m. x = breedte, z = afstand tot de achterlijn ---------- */
const BR = 15, LEN = 14, MIDX = 7.5, RING = { x: 7.5, z: 1.575, h: 3.05, r: 0.25 }, BORD = { z: 1.2, x1: 6.6, x2: 8.4, h1: 2.9, h2: 3.95 };
const DRIE = 6.75, HOEK = 6.6, BUCKET = { x1: 5.05, x2: 9.95, z: 5.8 };
// Zijaanzicht: je kijkt van opzij, de basket staat rechts en de camera volgt de bal. Ingezoomd, met grote spelers.
const camWedstrijd = S.camera({ zij: true, lengte: LEN, breedte: BR, cx: W / 2, y0: 168, px: 46, pz: 6.1, ph: 38, zoom: 1.35, volgMin: 4.2, volgMax: 11 });
// Eén aanval: iets verder uitgezoomd, zodat schutter, baan en ring altijd samen in beeld passen (overdracht #1901)
const camAanval = S.camera({ zij: true, lengte: LEN, breedte: BR, cx: W / 2, y0: 176, px: 38, pz: 5.3, ph: 33, zoom: 1.17, volgMin: 4.2, volgMax: 11 });
// Lokaal duel: één gezamenlijk beeld. Beide spelers én de basket blijven zichtbaar.
const camDuel = S.camera({ zij: true, lengte: LEN, breedte: BR, cx: W / 2, y0: 165, px: 27, pz: 5.4, ph: 34, zoom: 1.18, volgMin: 7, volgMax: 7 });
let cam = camWedstrijd;
const MAX_Z_AANVAL = 11.3;   // verder weg dan dit past de ring niet meer naast de schutter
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

// Alleen Paraboolpunt gebruikt deze tweede invoerroute; solo en andere sportkasten houden de gedeelde invoer.
function lokaalToetsen(richting, passen, schieten) {
  const vast = new Set(), nieuw = new Set();
  const assen = { [richting[0]]: [0,-1], [richting[1]]: [-1,0], [richting[2]]: [0,1], [richting[3]]: [1,0] };
  return {
    sleutel(k, neer, herhaal = false) {
      if (!Object.hasOwn(assen, k) && k !== passen && k !== schieten) return false;
      if (herhaal) return true;
      if (neer) { if (!vast.has(k)) nieuw.add(k); vast.add(k); }
      else vast.delete(k);
      return true;
    },
    richting() {
      let x = 0, z = 0;
      for (const k of vast) if (assen[k]) { x += assen[k][0]; z += assen[k][1]; }
      const l = Math.max(1, Math.hypot(x, z));
      return [x/l,z/l];
    },
    vast(actie) { return vast.has(actie === 'actie' ? passen : schieten); },
    in(actie) { return nieuw.delete(actie === 'actie' ? passen : schieten); },
    wis() { vast.clear(); nieuw.clear(); }
  };
}
const lokaleInvoer = {
  thuis: lokaalToetsen(['w','a','s','d'], 'f', 'g'),
  gast: lokaalToetsen(['arrowup','arrowleft','arrowdown','arrowright'], 'k', 'l')
};
const wisLokaleInvoer = () => Object.values(lokaleInvoer).forEach(i => i.wis());
let scherm = 'menu', wed = null, spelers = [], bal = S.nieuweBal(), T = 0, berichten = [], demo = false, vraagOpen = null, laad = null, turbo = 1;
const keuze = id => { const b = document.querySelector(`[data-${id}][aria-pressed="true"]`); return b ? b.dataset[id] : null; };
const optie = id => { const b = $(id); return !!(b && b.getAttribute('aria-pressed') === 'true'); };

function nieuweWedstrijd(isDemo, twee = false) {
  demo = !!isDemo; cam = twee ? camDuel : camWedstrijd; turbo = 1;
  wed = { twee, thuis: 0, gast: 0, helft: 1, klok: 90, aanval: 'thuis', score: 0, reeks: 0, heet: false, schotklok: 24,
    niveau: isDemo ? 'normaal' : (keuze('niveau') || 'normaal'), leren: !isDemo && !twee && optie('leren'), st: { schoten: 0, raak: 0, drie: 0, vragen: 0, goed: 0 }, banner: null, formule: null, sprites: SPR.ok };
  nieuweAanval('thuis', 'inbrengen');
}
/* ---------- één aanval: de standaardstart (overdracht #1901). 2 tegen 2, één bal, één ring, geen klok van 90 s en geen vragen.
   Je medespeler speelt je aan; dan dribbel je, pass je of schiet je. Na raak, mis of balverlies: direct opnieuw, dezelfde beginsituatie. ---------- */
const AANVAL_KLOK = 14;
const camDoel = p => Math.max(4.2, Math.min(11, LEN - (Math.min(p.z, MAX_Z_AANVAL) + RING.z) / 2));   // speler met de bal én de ring in beeld
const serieOpslag = () => (SH.lees ? SH.lees('paraboolpunt_aanval', { beste: 0 }) : { beste: 0 }) || { beste: 0 };
function nieuweAanvalProef(serie) {
  demo = false;
  wed = { thuis: 0, gast: 0, helft: 1, klok: 999, aanval: 'thuis', score: serie ? serie.score : 0, reeks: 0, heet: false, schotklok: AANVAL_KLOK,
    niveau: keuze('niveau') || 'normaal', leren: false, st: { schoten: 0, raak: 0, drie: 0, vragen: 0, goed: 0 }, banner: null, formule: null, sprites: SPR.ok,
    proef: { serie: serie || { aanvallen: 0, raak: 0, reeks: 0, beste: serieOpslag().beste || 0 }, oordeel: null, spoor: [], einde: null, aanloop: true } };
  wed.score = wed.proef.serie.score || 0;
  cam = camAanval;
  maakSpelers('thuis');
  // beginsituatie: jouw medespeler (23) heeft de bal links, jij (7) staat vrij op de vleugel
  const ik = spelers[0], mede = spelers[1];
  ik.x = 11; ik.z = 7.6; mede.x = 4; mede.z = 9.4;
  spelers[2].x = 10.2; spelers[2].z = 5.8; spelers[3].x = 4.6; spelers[3].z = 7.6;
  spelers.forEach(p => { p.tx = p.x; p.tz = p.z; });
  geefBal(mede); laad = null; wed.pauze = 0.8; cam.focus = camDoel({ z: (ik.z + mede.z) / 2 });
  wed.banner = { tekst: 'JIJ VALT AAN', sub: 'Pass of Schiet. Je hebt ' + AANVAL_KLOK + ' seconden.', t: 1.1 };
  meld('Eén aanval. Je medespeler speelt je aan. Dribbel met de pijltjes of door te slepen, pass met spatie, schiet met X: vasthouden en loslaten.');
}
function oordeelProef(dr) {
  const P = wed.proef, s = bal.schot; if (!s || P.oordeel || s.team !== 'thuis' || s.sx == null) return;
  const ux = (RING.x - s.sx) / (s.d || 1), uz = (RING.z - s.sz) / (s.d || 1);
  const verschil = (bal.x - s.sx) * ux + (bal.z - s.sz) * uz - s.d;
  const zij = Math.abs((bal.x - s.sx) * uz - (bal.z - s.sz) * ux);
  const soort = dr == null ? 'ver' : dr < RING.r - 0.02 ? 'raak' : dr < RING.r + 0.14 ? 'rand' : zij > RING.r + 0.2 && Math.abs(verschil) < 0.6 ? 'langs' : verschil < 0 ? 'kort' : 'lang';
  P.oordeel = { soort, verschil, x: bal.x, z: bal.z, h: dr == null ? Math.max(0.2, bal.h) : RING.h, t: 0 };
  if (soort === 'raak') return;
  P.oordeel.tekst = soort === 'ver' ? 'VEEL TE KORT' : soort === 'rand' ? (verschil < 0 ? 'BIJNA! NET TE KORT' : 'BIJNA! NET TE LANG') : soort === 'langs' ? 'LANGS DE RING' : soort === 'kort' ? 'TE KORT' : 'TE LANG';
  SH.klank && SH.klank('bijna');
  const hoe = soort === 'kort' || soort === 'ver' ? ' Laat later los.' : soort === 'lang' ? ' Laat eerder los.' : '';
  meld(P.oordeel.tekst + (soort === 'kort' || soort === 'lang' ? `: ${nl(Math.abs(verschil), 1)} meter ${soort === 'kort' ? 'voor' : 'achter'} de ring.` : '.') + hoe);
  const dit = wed; setTimeout(() => { if (wed === dit && !wed.proef.einde) eindAanval('mis', P.oordeel.tekst); }, 1300);
}
function eindAanval(soort, tekst) {
  const P = wed.proef; if (P.einde) return;
  const sr = P.serie; sr.aanvallen++;
  if (soort === 'raak') { sr.raak++; sr.reeks++; if (sr.reeks > sr.beste) { sr.beste = sr.reeks; try { SH.bewaar('paraboolpunt_aanval', { beste: sr.beste }); } catch (e) {} } }
  else sr.reeks = 0;
  sr.score = wed.score;
  P.einde = { soort, tekst, t: 0 }; laad = null; inv.leeg();
  document.body.classList.add('klaar');
  meld(`${tekst}. ${sr.raak} van ${sr.aanvallen} aanvallen raak.` + (sr.reeks >= 2 ? ` ${sr.reeks} op rij.` : '') + ' Druk op Opnieuw, spatie of X voor een nieuwe aanval.');
}
function opnieuwAanval() {
  const sr = wed && wed.proef ? wed.proef.serie : null;
  document.body.classList.remove('klaar'); nieuweAanvalProef(sr); inv.leeg(); SH.klank && SH.klank('start'); cv.focus();
}
function maakSpelers(aanval) {
  const verd = aanval === 'thuis' ? 'gast' : 'thuis';
  const sp = (team, rol, nr, x, z) => ({ team, rol, nr, x, z, vx: 0, vz: 0, kijkX: 0, kijkZ: -1, stap: 0, armOp: false, tx: x, tz: z, h: 0, vh: 0, bucketT: 0 });
  spelers = [sp(aanval, 'aanval', 7, 7.5, 10.5), sp(aanval, 'aanval', 23, 2, 5), sp(verd, 'verdediging', 11, 7.5, 9), sp(verd, 'verdediging', 33, 3, 4.2)];
  spelers[2].man = spelers[0]; spelers[3].man = spelers[1];
}
function nieuweAanval(team, reden) {
  wed.aanval = team; wed.schotklok = 24; maakSpelers(team); geefBal(spelers[0]); wed.pauze = 1.2; laad = null;
  wed.banner = { tekst: wed.twee ? PP.TEAMS[team].kort + ' VALT AAN' : team === 'thuis' ? 'JIJ VALT AAN' : PP.TEAMS[team].naam.toUpperCase() + ' VALLEN AAN', sub: reden || '', t: 1.2 };
  meld(wed.twee ? PP.TEAMS[team].naam + ' vallen aan.' : team === 'thuis' ? 'Jij valt aan. Dribbel, pass en schiet. Houd SCHIET vast: je ziet de baan van de bal als parabool.' : `De ${PP.TEAMS[team].naam} vallen aan. Houd BLOK ingedrukt om je armen op te steken.`);
}
function geefBal(p) { bal.houder = p; bal.schot = null; bal.doel = null; p.vx *= 0.4; p.vz *= 0.4; }
const aanvallers = () => spelers.filter(p => p.rol === 'aanval');
const verdedigers = () => spelers.filter(p => p.rol === 'verdediging');
const ikVal = () => wed.aanval === 'thuis';
function bestuurd(team = 'thuis') {
  if (wed.aanval === team) {
    if (bal.houder && bal.houder.team === team) return bal.houder;
    if (bal.doel && bal.doel.team === team) return bal.doel;
    return aanvallers().reduce((m, p) => S.afstand(p, bal) < S.afstand(m, bal) ? p : m);
  }
  // In een duel wisselt de bestuurde verdediger niet plotseling wanneer de ander passt.
  return wed.twee ? verdedigers()[0] : verdedigers().reduce((m, p) => S.afstand(p, bal) < S.afstand(m, bal) ? p : m);
}
const isBestuurd = p => !demo && (p.team === 'thuis' || wed.twee) && p === bestuurd(p.team);
function updateDuel(dt, N) {
  const aanv = bestuurd(wed.aanval), verd = bestuurd(wed.aanval === 'thuis' ? 'gast' : 'thuis');
  spelers.forEach(p => {
    p.armT = Math.max(0, (p.armT || 0) - dt);
    if (p !== aanv && p !== verd) {
      if (p.rol === 'verdediging') aiVerdediger(p, dt, N);
      else aiAanvaller(p, dt, N);
      return;
    }
    const input = lokaleInvoer[p.team], rr = cam.richting(...input.richting());
    if (laad && laad.speler === p) beweeg(p, 0, 0, 0, dt, 12);
    else {
      beweeg(p, rr.dx, rr.dz, bal.houder === p ? 5.52 : 6, dt, 12);
      if (Math.abs(rr.dx) + Math.abs(rr.dz) > 0.1) { p.kijkX = rr.dx; p.kijkZ = rr.dz; }
    }
    p.armOp = p === verd && (input.vast('actie') || p.armT > 0);
    if (p === verd && input.in('actie') && p.h <= 0 && S.afstand(p, bal) < 2.5) { p.vh = 3.2; p.h = 0.01; }
    if (p === verd) input.in('schiet');
  });
  const h = bal.houder, invoer = lokaleInvoer[wed.aanval];
  if (h !== aanv || (laad && laad.speler !== h)) laad = null;
  const pass = invoer.in('actie'), poging = invoer.in('schiet');
  if (h === aanv && h.rol === 'aanval') {
    if (pass && !laad) passeer(h, aanvallers().find(p => p !== h));
    else {
      if (poging && invoer.vast('schiet')) laad = { t: 0, speler: h };
      if (laad) {
        laad.t += dt;
        if (!invoer.vast('schiet')) {
          const k = 1 - Math.abs(1 - ((laad.t / 1.6) % 2));
          laad = null; h.vh = 3; h.h = 0.01;
          const w = worp(h, k); schiet(h, w.v, w.d, w.h0);
        }
      }
    }
  }
  balStap(dt);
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
  bal.schot = { door: p, team: p.team, drie: isDrie(p), d, h0, v, t: 0, sx: p.x, sz: p.z }; bal.doel = null; p.schotT = T;
  if (wed && wed.proef && p.team === 'thuis') { wed.proef.spoor = []; wed.proef.oordeel = null; wed.proef.schotZ = p.z; } bal.t = 0; bal.laatst = p; p.armT = 0.4;
  if (p.team === 'thuis' && !wed.twee) { wed.st.schoten++; const f = topvorm(h0, v); wed.formule = { ...f, t: 4 }; }
  // een computerverdediger springt soms mee om te blokken
  verdedigers().forEach(v2 => { if (v2.man === p && !isBestuurd(v2) && S.afstand(v2, p) < 1.6 && v2.h <= 0 && Math.random() < 0.28 * NIVEAU[wed.niveau].ai) { v2.vh = 3.2; v2.h = 0.01; v2.armT = 0.6; } });
  geluid.pass();
}

/* ---------- spel ---------- */
function update(dt) {
  T += dt;
  berichten.forEach(b => b.d -= dt); berichten = berichten.filter(b => b.d > 0);
  if (wed && wed.formule) { wed.formule.t -= dt; if (wed.formule.t <= 0) wed.formule = null; }
  if (wed && wed.proef) {
    // rustig meebewegen met de bal of de speler; tijdens een schot staat de camera stil (schutter, baan en ring blijven in beeld)
    // na je worp blijft hij op de schotplek staan, ook bij raak of mis, zodat je de schutter blijft zien
    const P0 = wed.proef, f = P0.schotZ != null && (P0.oordeel || P0.einde || bal.schot) ? { z: P0.schotZ } : (bal.houder || bal.doel || bestuurd());
    cam.focus += (camDoel(f) - cam.focus) * Math.min(1, dt * 2.2);
  } else cam.volg(bal.z, dt);
  if (!wed || (scherm !== 'spel' && scherm !== 'demo')) return;
  if (wed.banner) { wed.banner.t -= dt; if (wed.banner.t <= 0) wed.banner = null; }
  if (wed.proef) {
    const P = wed.proef;
    if (P.oordeel) P.oordeel.t += dt;
    if (bal.schot && bal.schot.team === 'thuis' && P.spoor.length < 400) P.spoor.push({ x: bal.x, z: bal.z, h: bal.h });
    if (bal.schot && bal.schot.team === 'thuis' && !P.oordeel && bal.vh < 0 && bal.h < 1.2) oordeelProef(null);   // haalde de ring niet eens
    if (P.einde) {   // aanval voorbij: alleen nog de bal laten uitrollen en wachten op Opnieuw
      P.einde.t += dt; spelers.forEach(p => beweeg(p, 0, 0, 0, dt, 6)); if (!bal.houder) S.balStap(bal, dt, null);
      if (P.einde.t > 0.35 && (inv.isIn('schiet') || inv.isIn('actie'))) opnieuwAanval();
      return;
    }
    spelers.forEach(p => { if (p.z > MAX_Z_AANVAL) { p.z = MAX_Z_AANVAL; p.vz = Math.min(0, p.vz); } });
    if (P.vangen && bal.houder) P.vangen = false;
    if (P.aanloop && wed.pauze <= dt) { P.aanloop = false; P.vangen = true; passeer(spelers[1], spelers[0]); SH.klank && SH.klank('tik'); }
  }
  spelers.forEach(p => { if (p.h > 0 || p.vh > 0) { p.vh -= 9.81 * dt; p.h += p.vh * dt; if (p.h <= 0) { p.h = 0; p.vh = 0; } } });
  if (wed.na) { if (wed.twee) leegLokaleActies(); wed.na.t -= dt; balStap(dt); if (wed.na.t <= 0) { const f = wed.na.doe; wed.na = null; f(); } return; }
  if (wed.pauze > 0) { wed.pauze -= dt; inv.isIn('actie'); inv.isIn('schiet'); if (wed.twee) leegLokaleActies(); return; }
  if (scherm === 'spel') {
    wed.klok -= dt; wed.schotklok -= dt;
    if (wed.klok <= 0) { wed.klok = 0; return eindeHelft(); }
    if (wed.schotklok <= 0) return wissel(wed.proef ? 'De tijd is op: ' + AANVAL_KLOK + ' seconden zonder schot.' : 'De schotklok is afgelopen: 24 seconden zonder schot dat de ring raakt.', 'klok', wed.proef ? 'TIJD OP!' : 'SCHOTKLOK!');
  }
  // 3 seconden in de bucket
  for (const p of aanvallers()) { p.bucketT = inBucket(p) ? p.bucketT + dt : 0; if (p.bucketT > 3 && scherm === 'spel') return wissel('Een aanvaller stond langer dan 3 seconden in de bucket. De bal gaat naar de tegenstander.', 'bucket', '3 SECONDEN!'); }
  const N = NIVEAU[wed.niveau];
  if (wed.twee) return updateDuel(dt, N);
  const ik = demo ? null : bestuurd();
  const wilTurbo = inv.knop.turbo && ik; turbo = wilTurbo ? Math.max(0, turbo - dt / 2.5) : Math.min(1, turbo + dt / 4);
  const vIk = 6 * (wilTurbo && turbo > 0 ? 1.28 : 1);
  spelers.forEach(p => {
    p.armT = Math.max(0, (p.armT || 0) - dt);
    if (p === ik) {
      const rr = cam.richting(inv.x, inv.z);
      const wachtOpPass = wed.proef && wed.proef.vangen && bal.doel === p;   // de eerste pass vang je altijd: even stilstaan
      if (!(laad && bal.houder === p) && !wachtOpPass) { beweeg(p, rr.dx, rr.dz, vIk * (bal.houder === p ? 0.92 : 1), dt, 12); if (Math.abs(rr.dx) + Math.abs(rr.dz) > 0.1) { p.kijkX = rr.dx; p.kijkZ = rr.dz; } }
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
  bal.doel = naarP; bal.t = 0; bal.laatst = van; bal.schot = null; geluid.pass(); van.passT = T;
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
    if (wed.proef && bal.schot) oordeelProef(dr);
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
    if (v.armOp && v.h > 0.2 && S.afstand(v, bal) < 0.6 && bal.h < 2.7 + v.h) { /* blokken kan alleen met een sprong */ bal.vx *= -0.3; bal.vz = Math.abs(bal.vz) * 0.5 + 1; bal.vh = 1.5; bal.schot = null; geluid.stuit(1); toon('BLOK!', '#3ee8ff', 1); if (v.team === 'thuis') wed.score += 300;
      if (wed.proef && v.team !== 'thuis' && !wed.proef.oordeel) { const P = wed.proef, dit = wed; P.oordeel = { soort: 'blok', verschil: 0, x: bal.x, z: bal.z, h: bal.h, t: 0, tekst: 'GEBLOKT' }; meld('Geblokt. Schiet als er niemand vlak voor je staat, of pass eerst.'); setTimeout(() => { if (wed === dit && !P.einde) eindAanval('mis', 'Geblokt: schiet als je vrij staat'); }, 1100); }
      break; }
  }
  if (bal.t < 0.15) return;
  for (const p of spelers) {
    const bereik = p.armOp ? 0.75 : 0.55;
    if (S.afstand(p, bal) < bereik && bal.h < 2.4 + p.h) {
      if (bal.schot && bal.h > 1.6) continue;
      if (wed.proef && p.rol === 'verdediging' && bal.doel && S.afstand(p, bal) > 0.35) continue;   // één aanval: een pass onderscheppen kan alleen als je er pal voor staat
      const wasSchot = !!bal.schot || (bal.laatst && bal.laatst.rol === 'aanval' && !bal.doel && bal.t > 0.6), ring = bal.schot && bal.schot.ring; bal.schot = null;
      if (p.rol === 'verdediging' && wed.proef) { geefBal(p); toon(wasSchot ? 'REBOUND PUMAS' : 'ONDERSCHEPT!', '#3ee8ff', 1.1); const o = wed.proef.oordeel; if (o && o.tekst) eindAanval('mis', o.tekst); else eindAanval('kwijt', wasSchot ? 'Rebound voor de Pumas' : 'Onderschept'); return; }
      if (p.rol === 'verdediging') { geefBal(p); toon(wasSchot ? 'REBOUND' : 'ONDERSCHEPT!', '#3ee8ff', 1.1); if (p.team === 'thuis') wed.score += 300; wed.na = { t: 0.8, doe: () => nieuweAanval(p.team, wasSchot ? 'verdedigende rebound' : 'onderschepte bal') }; return; }
      geefBal(p); if (wasSchot) { toon('REBOUND!', '#5dff8f', 0.8); if (ring) wed.schotklok = 14; }
      return;
    }
  }
}
function score() {
  const sch = bal.schot, team = sch.team, pt = sch.drie ? 3 : 2;
  bal.schot = null; bal.vx *= 0.1; bal.vz *= 0.1;
  if (wed.proef) {
    const P = wed.proef;
    if (team !== 'thuis') { wed.gast += pt; return eindAanval('kwijt', 'De Pumas scoren'); }
    const reeks = P.serie.reeks + 1, p = pt * 100 + (reeks - 1) * 50; wed.score += p; wed.thuis += pt;
    P.oordeel = { soort: 'raak', verschil: 0, x: RING.x, z: RING.z, h: RING.h, t: 0, tekst: reeks >= 2 ? reeks + ' OP RIJ!' : (pt === 3 ? 'DRIEPUNTER!' : 'RAAK!') };
    toon('+' + p, '#5dff8f', 1.4); geluid.net(); SH.klank && SH.klank('goed');
    eindAanval('raak', (pt === 3 ? 'Driepunter' : 'Raak') + ', ' + pt + ' punten'); return;
  }
  wed[team] += pt; geluid.net(); setTimeout(() => geluid.juich(), 120);
  if (wed.twee) toon(PP.TEAMS[team].kort + ' SCOORT ' + pt, team === 'thuis' ? '#ffe14d' : '#83faff', 1.6);
  else if (team === 'thuis') {
    wed.st.raak++; if (sch.drie) wed.st.drie++; wed.reeks++;
    let p = pt * 500; if (wed.heet) p *= 2; wed.score += p;
    toon((pt === 3 ? 'DRIEPUNTER! +' : 'SCORE! +') + p, '#5dff8f', 1.6);
    if (wed.reeks >= 3 && !wed.heet) { wed.heet = true; toon('HEET!', '#ff7a2a', 2.5, 1); meld('Je bent heet: je worpen gaan makkelijker raak en tellen dubbel.'); }
  } else { wed.reeks = 0; wed.heet = false; toon(PP.TEAMS.gast.kort + ' SCOORT ' + pt, '#ff8a8a', 1.6); }
  meld(`${wed.twee ? PP.TEAMS[team].naam + ' scoren ' + pt : team === 'thuis' ? pt + ' punten voor jou' : 'De ' + PP.TEAMS.gast.naam + ' scoren ' + pt}. Stand ${wed.thuis}–${wed.gast}.`);
  wed.na = { t: 1.8, doe: () => nieuweAanval(team === 'thuis' ? 'gast' : 'thuis', 'inbrengen na de score') };
}
function wissel(reden, soortVraag, kort) {
  geluid.fluit();
  if (wed.proef) {
    if (!wed.proef.oordeel && bal.schot && bal.schot.team === 'thuis') oordeelProef(null);   // schot dat uitging: toch te kort/te lang tonen
    if (wed.proef.oordeel && wed.proef.oordeel.tekst) return eindAanval('mis', wed.proef.oordeel.tekst);   // na een gemist schot telt de misser, niet wat daarna gebeurt
    toon(kort, '#ffe14d', 1.4); bal.schot = null; laad = null; return eindAanval('kwijt', reden.replace(/\.$/, ''));
  }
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
  inv.actief = false; wisLokaleInvoer(); laad = null;
  if (wed.twee) {
    $('eindTitel').textContent = gelijk ? 'GELIJKSPEL' : (win ? 'SPELER 1 WINT!' : 'SPELER 2 WINT!');
    $('eindStand').textContent = `${PP.TEAMS.thuis.naam} ${wed.thuis} – ${wed.gast} ${PP.TEAMS.gast.naam}`;
    $('eindScore').textContent = 'Twee spelers op dit apparaat';
    $('eindRecord').hidden = true; schermen('eind'); document.body.classList.remove('speelt', 'twee');
    setTimeout(() => { if (scherm === 'einde') $('opnieuw').focus(); }, 40);
    meld($('eindTitel').textContent + '. ' + $('eindStand').textContent);
    return;
  }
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
/* Tribune in Modern: de goedgekeurde strook van ChatGPT, herhaald over de breedte. Niet geladen of Retro: de blokjestribune. */
const TRIBUNE = new Image(); TRIBUNE.src = 'spelers/tribune.webp';
function tekenTribune(g, off) {
  if (!TRIBUNE.complete || !TRIBUNE.naturalWidth) return false;
  const h = 80, w = TRIBUNE.naturalWidth * h / TRIBUNE.naturalHeight, x0 = ((off % w) + w) % w - w;
  g.save(); g.imageSmoothingEnabled = false; for (let x = x0; x < W; x += w) g.drawImage(TRIBUNE, Math.round(x), 0, Math.ceil(w) + 1, h); g.restore();
  return true;
}
function tekenZaal(g) {
  const retro = isRetro(), off = -cam.focus * 18;   // de tribune schuift langzamer mee (diepte)
  if (!retro && wed && wed.sprites && tekenTribune(g, off)) { /* strook getekend */ }
  else if (retro) { g.fillStyle = '#2a2050'; g.fillRect(0, 0, W, 80); } else { const gr = g.createLinearGradient(0, 0, 0, 80); gr.addColorStop(0, '#120c2a'); gr.addColorStop(1, '#3a2a6a'); g.fillStyle = gr; g.fillRect(0, 0, W, 80); }
  if (retro || !(wed && wed.sprites) || !TRIBUNE.naturalWidth) for (let rij = 0; rij < 5; rij++) for (let i = -2; i < 34; i++) {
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
  items.push({ z: bal.houder ? bal.houder.x + 0.01 : bal.x, f: () => { const h = bal.houder; if (h && h.beeld && spritesAan()) tekenBalInHand(g, h.beeld); else S.tekenBal(g, bal, cam, isRetro()); } });
  items.sort((a, b) => a.z - b.z).forEach(i => i.f());
  if (wed.proef) tekenProef(g);
  // de parabool tijdens het mikken
  const h = bal.houder;
  if (laad && h && (wed.twee || ikVal())) {
    const k = 1 - Math.abs(1 - ((laad.t / 1.6) % 2)), w = worp(h, k), pts = baanPunten(h, w.v, w.d, w.h0, NIVEAU[wed.niveau].kijk + (wed.heet ? 0.3 : 0));
    g.fillStyle = '#ffe14d'; pts.forEach((s, i) => { if (i % 2 === 0) g.fillRect(Math.round(s.x) - 1.5, Math.round(s.y) - 1.5, 3, 3); });
  }
}
/* Schietronde: de echte baan blijft even staan, en bij de ring zie je of het te kort of te lang was. */
function tekenProef(g) {
  const P = wed.proef;
  g.fillStyle = 'rgba(255,255,255,.75)';
  P.spoor.forEach((q, i) => { if (i % 3) return; const s = cam.punt(q.x, q.z, q.h); g.fillRect(Math.round(s.x) - 1, Math.round(s.y) - 1, 2, 2); });
  const o = P.oordeel; if (!o) return;
  const ring = cam.punt(RING.x, RING.z, RING.h), q = cam.punt(o.x, o.z, o.h), raak = o.soort === 'raak';
  const kl = raak ? '#5dff8f' : o.soort === 'rand' ? '#ffe14d' : '#ff8a8a';
  if (!raak && o.soort !== 'blok') {
    // kruisje waar de bal de ringhoogte passeerde, en een pijl naar de ring
    g.strokeStyle = kl; g.lineWidth = 2; g.beginPath(); g.moveTo(q.x - 4, q.y - 4); g.lineTo(q.x + 4, q.y + 4); g.moveTo(q.x + 4, q.y - 4); g.lineTo(q.x - 4, q.y + 4); g.stroke();
    if (Math.abs(q.x - ring.x) > 8) { g.setLineDash([3, 3]); g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(ring.x, ring.y); g.stroke(); g.setLineDash([]); }
  } else if (!zacht() || o.t < 0.05) { g.strokeStyle = kl; g.lineWidth = 2; g.beginPath(); g.ellipse(ring.x, ring.y, 10 + o.t * 30, 3 + o.t * 9, 0, 0, 7); g.globalAlpha = Math.max(0, 1 - o.t * 1.5); g.stroke(); g.globalAlpha = 1; }
  const tx = Math.max(70, Math.min(W - 70, ring.x - 10)), ty = ring.y - 34;
  g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(tx - 66, ty - 10, 132, (o.soort === 'kort' || o.soort === 'lang') ? 30 : 20);
  S.pix(g, o.tekst || '', tx, ty, 7, kl);
  if (o.soort === 'kort' || o.soort === 'lang') S.tekst(g, nl(Math.abs(o.verschil), 1) + ' m ' + (o.soort === 'kort' ? 'voor' : 'achter') + ' de ring', tx, ty + 12, 8, '#ecf3ff');
}
/* ---------- spelerbeelden (Modern, #1904) ----------
   Losse beelden per pose met een voet- en een handanker. Alleen de tekenlaag verandert: positie, sprong, bal,
   camera en regels komen uit het spel. Retro, of een set die niet compleet laadt: de oude getekende spelers. */
const SPR = (() => {
  const A = window.PP_SPRITES; if (!A) return { ok: false };
  const st = { ok: false, A, img: {}, n: 0, mis: 0, nodig: 0 };
  const TEAM = { thuis: 'raketten', gast: 'pumas' };
  for (const t of Object.values(TEAM)) for (const f in A.teams[t]) {
    st.nodig++;
    const im = new Image();
    im.onload = () => { st.n++; if (st.n === st.nodig && !st.mis) st.ok = true; };
    im.onerror = () => { st.mis++; st.ok = false; };
    im.src = 'spelers/' + A.teams[t][f].png; st.img[t + '/' + f] = im;
  }
  st.team = TEAM;
  return st;
})();
const spritesAan = () => !!(wed && wed.sprites && !isRetro());
function pose(p) {
  const heeft = bal.houder === p, v = Math.hypot(p.vx || 0, p.vz || 0), A = SPR.A.acties, D = SPR.A.duurPerFrameMs;
  const frame = (actie, t, eenmalig) => { const l = A[actie], k = Math.floor(t * 1000 / D[actie]); return { actie, f: l[eenmalig ? Math.min(l.length - 1, k) : k % l.length] }; };
  if (bal.schot && bal.schot.door === p && p.schotT != null && T - p.schotT < 0.45) return frame('schot', 0.38, true);           // loslaten
  if (heeft && laad && isBestuurd(p)) return frame('schot', 0, true);                                             // inzakken
  if ((p.h || 0) > 0.05) return frame('schot', heeft ? 0.19 : 0.38, true);                                                     // in de lucht
  if (p.passT != null && T - p.passT < 0.48) return frame('pass', T - p.passT, true);
  if (p.armOp) return frame('verdedigen', 0.3, true);
  if (v > 0.6) return frame(heeft ? 'dribbel' : 'lopen', T + (p.nr || 0) * 0.13);
  if (p.rol === 'verdediging' && !heeft) return frame('verdedigen', 0, true);
  return frame('klaar', T + (p.nr || 0) * 0.3);
}
/* Tekent de speler als beeld. Geeft {x, y, top, hand} terug, of null als het niet kan. */
function tekenSpelerBeeld(g, p, rand) {
  const t = SPR.team[p.team], ps = pose(p), a = SPR.A.teams[t][ps.f], im = SPR.img[t + '/' + ps.f];
  if (!a || !im || !im.complete || !im.naturalWidth) return null;
  const grond = cam.punt(p.x, p.z, 0), q = cam.punt(p.x, p.z, p.h || 0), u = 2.1 * q.s * (cam.zoom || 1), sch = 29 * u / 101;
  // kijkrichting: zoals de getekende spelers (bewegen, anders de kijkrichting)
  const zij = cam.zij ? -(p.vz || 0) : (p.vx || 0), r = (zij < -0.3 || (Math.abs(zij) <= 0.3 && (cam.zij ? -(p.kijkZ || 0) : (p.kijkX || 0)) < 0)) ? -1 : 1;
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(grond.x, grond.y, 6.5 * u, 2.2 * u, 0, 0, 7); g.fill();
  if (rand) { g.strokeStyle = rand; g.lineWidth = Math.max(1.5, u * 0.6); g.beginPath(); g.ellipse(grond.x, grond.y, 8.5 * u, 3 * u, 0, 0, 7); g.stroke(); }
  const [vx, vy] = a.voet, [hx, hy] = a.balhand;
  g.save(); g.imageSmoothingEnabled = false; g.translate(Math.round(q.x), Math.round(q.y)); g.scale(r * sch, sch);
  g.drawImage(im, -vx, -vy); g.restore();
  return { x: q.x, y: q.y, top: q.y - (vy - 35) * sch, hand: { x: q.x + r * (hx - vx) * sch, y: q.y + (hy - vy) * sch }, dribbel: ps.actie === 'dribbel', grond: grond.y, u };
}
/* De bal bij balbezit in de hand (alleen beeld; de spelbal zelf verandert niet). Dribbel: tussen hand en vloer. */
function tekenBalInHand(g, info) {
  const r = 3.6 * cam.punt(bal.x, bal.z, 0).s * (cam.zoom || 1);
  let x = info.hand.x, y = info.hand.y;
  if (info.dribbel) { const k = Math.abs(Math.sin(T * 8)); y = info.hand.y + (info.grond - r - info.hand.y) * (1 - k); }
  const nep = { x: 0, z: 0, h: 1 }, camNep = { zoom: cam.zoom, punt: (xx, zz, hh) => hh ? { x, y, s: r / 3.6 / (cam.zoom || 1) } : { x, y: info.grond, s: r / 3.6 / (cam.zoom || 1) } };
  S.tekenBal(g, nep, camNep, false);
}
function tekenSpelerVan(g, p) {
  const T2 = PP.TEAMS[p.team], ik = isBestuurd(p);
  const kleur = wed.twee && p.team === 'gast' ? '#83faff' : '#ffe14d';
  if (spritesAan()) {
    const info = tekenSpelerBeeld(g, p, ik && !wed.proef ? kleur : null);
    if (info) { p.beeld = info; return markeringen(g, p, info, ik); }
  }
  p.beeld = null;
  const huid = ['#e8b48c', '#8a5a3a', '#c88a5a', '#f2cc9c'][(p.nr * 3 + (p.team === 'thuis' ? 0 : 1)) % 4], haar = ['#3a2416', '#1a1a1a', '#f2cc5c', '#7a4a1a'][(p.nr + (p.team === 'thuis' ? 1 : 2)) % 4];
  const q = S.tekenSpeler(g, p, { ...cam, punt: (x, z, hh) => cam.punt(x, z, (hh || 0) + p.h) }, { shirt: T2.shirt, broek: T2.broek, nrKleur: T2.nrKleur, huid, haar, kapsel: ['staart', 'kort', 'afro', 'knot'][(p.nr + (p.team === 'thuis' ? 0 : 2)) % 4], schoen: p.team === 'thuis' ? '#f4f4f4' : '#1a1a22', armOp: p.armOp || (bal.houder === p && (p.h > 0 || laad)), nr: p.nr, rand: ik ? kleur : null });
  markeringen(g, p, q, ik);
}
function markeringen(g, p, q, ik) {
  if (ik && wed.twee) {
    const num = p.team === 'thuis' ? '1' : '2';
    g.fillStyle = '#111021'; g.fillRect(q.x - 7, q.top - 17, 14, 14);
    S.tekst(g, num, q.x, q.top - 10, 11, num === '1' ? '#ffe14d' : '#83faff');
  } else if (ik && wed && wed.proef) {
    // jouw speler: een groene ring onder de voeten (komt uit de goedgekeurde beeldrichting)
    const v = cam.punt(p.x, p.z, 0); g.strokeStyle = '#7dff5a'; g.lineWidth = 2; g.beginPath(); g.ellipse(v.x, v.y, 15 * v.s, 5 * v.s, 0, 0, 7); g.stroke();
  } else if (ik) { g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(q.x, q.top - 8); g.lineTo(q.x - 5, q.top - 16); g.lineTo(q.x + 5, q.top - 16); g.fill(); }
  if (wed && wed.proef && bal.houder === p) {
    // balbezit: een ander teken, een oranje bal-icoon met pijl boven het hoofd (ook zonder kleur te herkennen aan de vorm)
    g.fillStyle = '#1a0a24'; g.beginPath(); g.arc(q.x, q.top - 15, 6, 0, 7); g.fill();
    g.fillStyle = '#ff9a2a'; g.beginPath(); g.arc(q.x, q.top - 15, 4.5, 0, 7); g.fill();
    g.strokeStyle = '#1a0a24'; g.lineWidth = 1; g.beginPath(); g.moveTo(q.x - 4.5, q.top - 15); g.lineTo(q.x + 4.5, q.top - 15); g.moveTo(q.x, q.top - 19.5); g.lineTo(q.x, q.top - 10.5); g.stroke();
    g.fillStyle = '#ff9a2a'; g.beginPath(); g.moveTo(q.x, q.top - 4); g.lineTo(q.x - 3, q.top - 8); g.lineTo(q.x + 3, q.top - 8); g.fill();
  }
  if (p.h > 0) { const sch = cam.punt(p.x, p.z, 0); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(sch.x, sch.y, 10 * sch.s, 3 * sch.s, 0, 0, 7); g.fill(); }
}
function tekenHUDProef(g) {
  const P = wed.proef, sr = P.serie, M = W / 2;
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(M - 128, 3, 256, 30);
  S.pix(g, 'AANVAL ' + (sr.aanvallen + (P.einde ? 0 : 1)) + ' · RAAK ' + sr.raak, M, 12, 7, '#ffe14d');
  S.pix(g, sr.reeks >= 2 ? sr.reeks + ' OP RIJ · BESTE ' + sr.beste : 'BESTE REEKS ' + sr.beste, M, 25, 6, '#ecf3ff');
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 3, 70, 30); S.pix(g, 'TIJD', 39, 11, 6, '#b9c3dd'); S.pix(g, String(Math.max(0, Math.ceil(wed.schotklok))), 39, 24, 9, wed.schotklok < 5 ? '#ff5a3c' : '#5dff8f');
  if (!wed.twee) { g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(W - 74, 3, 70, 30); S.pix(g, 'PUNTEN', W - 39, 11, 6, '#b9c3dd'); S.pix(g, String(wed.score), W - 39, 24, 7, '#fff'); }
  else S.tekst(g, '2 SPELERS', W - 12, 15, 10, '#ecf3ff', 'right');
  const h = bal.houder;
  if (h && h.team === 'thuis' && !P.einde) { const q = cam.punt(h.x, h.z, 0), drie = isDrie(h); g.fillStyle = drie ? '#6d28d9' : '#1d4fd8'; g.fillRect(q.x - 24, q.y + 9, 48, 14); S.tekst(g, drie ? '3 PUNTEN' : '2 PUNTEN', q.x, q.y + 16.5, 8, '#fff'); }
  // de baanformule is extra informatie: klein, na de worp
  if (wed.formule) { const f = wed.formule; g.fillStyle = 'rgba(8,10,24,.7)'; g.fillRect(4, H - 22, 170, 18); S.tekst(g, `baan: h = ${nl(f.a, 2)}(x − ${nl(f.p, 1)})² + ${nl(f.q, 1)}`, 89, H - 13, 8, '#ffe14d'); }
  berichten.forEach(b => S.pix(g, b.t, M, b.rij ? 112 : 96, b.rij ? 9 : 13, b.k));
  if (wed.banner && !P.einde) { g.fillStyle = 'rgba(8,10,24,.85)'; g.fillRect(M - 170, 116, 340, 42); S.pix(g, wed.banner.tekst, M, 130, 11, '#ffe14d'); if (wed.banner.sub) S.tekst(g, wed.banner.sub, M, 147, 10, '#ecf3ff'); }
  if (P.einde) {
    const kl = P.einde.soort === 'raak' ? '#5dff8f' : P.einde.soort === 'mis' ? '#ffe14d' : '#ff8a8a';
    // in de tribune, niet over het veld
    g.fillStyle = 'rgba(8,10,24,.9)'; g.fillRect(M - 128, 36, 256, 44);
    S.pix(g, P.einde.soort === 'raak' ? 'RAAK!' : P.einde.soort === 'mis' ? 'MIS' : 'BAL KWIJT', M, 46, 9, kl);
    S.tekst(g, P.einde.tekst.length > 46 ? P.einde.tekst.slice(0, 44) + '…' : P.einde.tekst, M, 59, 8, '#ecf3ff');
    S.pix(g, 'OPNIEUW: SPATIE · X · TIK', M, 72, 5, '#b9c3dd');
  }
}
function tekenHUD(g) {
  if (wed.proef) return tekenHUDProef(g);
  const T1 = PP.TEAMS.thuis, T2 = PP.TEAMS.gast, M = W / 2;
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(M - 128, 3, 256, 30);
  g.fillStyle = T1.shirt; g.fillRect(M - 126, 5, 70, 26); g.fillStyle = T2.shirt; g.fillRect(M + 56, 5, 70, 26);
  S.pix(g, T1.kort, M - 91, 12, 7, '#fff'); S.pix(g, T2.kort, M + 91, 12, 7, '#fff');
  S.pix(g, String(wed.thuis), M - 91, 24, 9, '#fff'); S.pix(g, String(wed.gast), M + 91, 24, 9, '#fff');
  const m = Math.floor(wed.klok / 60), s = Math.floor(wed.klok % 60);
  S.pix(g, `${m}:${String(s).padStart(2, '0')}`, M, 13, 11, '#ffe14d'); S.pix(g, (wed.helft === 1 ? '1E' : '2E') + ' HELFT', M, 27, 6, '#b9c3dd');
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 3, 70, 30); S.pix(g, 'SCHOT', 39, 11, 6, '#b9c3dd'); S.pix(g, String(Math.ceil(wed.schotklok)), 39, 24, 9, wed.schotklok < 6 ? '#ff5a3c' : '#5dff8f');
  if (!demo && !wed.twee) { g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(4, 36, 70, 14); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(8, 44, 62, 3); g.fillStyle = turbo > 0.3 ? '#3ee8ff' : '#ff8a8a'; g.fillRect(8, 44, 62 * turbo, 3); S.pix(g, 'TURBO', 8, 39.5, 4.5, '#b9c3dd', 'left'); }
  if (!wed.twee) { g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(W - 74, 3, 70, 30); S.pix(g, 'PUNTEN', W - 39, 11, 6, '#b9c3dd'); S.pix(g, String(wed.score), W - 39, 24, 7, '#fff'); }
  else S.tekst(g, '2 SPELERS', W - 12, 15, 10, '#ecf3ff', 'right');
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
  if (laad && h && (wed.twee || ikVal())) { const k = 1 - Math.abs(1 - ((laad.t / 1.6) % 2)), w = worp(h, k); f = topvorm(w.h0, w.v); }
  else if (wed.formule) f = wed.formule;
  if (f && !demo && !wed.twee) {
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
function schermen(id) {
  ['menu', 'wedstrijdKeuze', 'pauze', 'vraagScherm', 'eind'].forEach(x => { const el = $(x); if (el) el.hidden = x !== id; });
  $('wedstrijd').setAttribute('aria-expanded', String(id === 'wedstrijdKeuze'));
}
function toonMenu() { nieuweWedstrijd(true); scherm = 'demo'; inv.actief = false; wisLokaleInvoer(); schermen('menu'); document.body.classList.remove('speelt', 'proef', 'klaar', 'twee'); vulRecords(); setTimeout(() => $('speel').focus(), 50); }
function vulRecords() {
  const best = serieOpslag().beste || 0;
  $('recordsProef').innerHTML = best ? `<caption>Op dit apparaat</caption><tr><td>Langste reeks raak op rij</td><td>${best}</td></tr>` : '';
  const t = $('records'), r = SH.ranglijst('paraboolpunt'); t.innerHTML = r.length ? '<caption>Records op dit apparaat</caption>' + r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '<caption>Nog geen records</caption>'; }
const standaardVeld = cv.getAttribute('aria-label');
const standaardInfo = $('info').innerHTML;
function ingangTekst(twee) {
  cv.setAttribute('aria-label', twee ? 'Paraboolpunt. Speler 1: WASD, F voor pass of blok, G om te schieten. Speler 2: pijltjes, K voor pass of blok, L om te schieten. P of Escape pauzeert.' : standaardVeld);
  $('info').innerHTML = twee ? '<b>2 SPELERS</b>1 · WASD / F / G &nbsp;&nbsp; 2 · pijltjes / K / L &nbsp;&nbsp; P · pauze' : standaardInfo;
}
function start(twee = false) {
  schermen(null); nieuweWedstrijd(false, twee); scherm = 'spel'; inv.actief = !twee; inv.leeg(); wisLokaleInvoer();
  document.body.classList.remove('proef', 'klaar'); document.body.classList.toggle('twee', twee); document.body.classList.add('speelt');
  ingangTekst(twee); SH.groot(); geluid.fluit(true); cv.focus();
}
function startProef() { schermen(null); document.body.classList.remove('twee'); ingangTekst(false); document.body.classList.remove('klaar'); nieuweAanvalProef(null); scherm = 'spel'; inv.actief = true; inv.leeg(); document.body.classList.add('speelt', 'proef'); SH.groot(); SH.klank && SH.klank('start'); cv.focus(); }
function pauze(aan) {
  if (aan && scherm === 'spel') { scherm = 'pauze'; inv.actief = false; if (wed.twee) { wisLokaleInvoer(); laad = null; } schermen('pauze'); setTimeout(() => $('verder').focus(), 30); }
  else if (!aan && scherm === 'pauze') { schermen(null); scherm = 'spel'; inv.actief = !wed.twee; inv.leeg(); wisLokaleInvoer(); cv.focus(); }
}
window.addEventListener('keydown', e => { const k = e.key.toLowerCase(); if ((k === 'p' || k === 'escape') && scherm === 'spel') { pauze(true); e.preventDefault(); } else if (k === 'escape' && scherm === 'pauze') pauze(false); else if (k === 'escape' && !$('wedstrijdKeuze').hidden) sluitWedstrijdKeuze(); });
function leegLokaleActies() { Object.values(lokaleInvoer).forEach(i => { i.in('actie'); i.in('schiet'); }); }
window.addEventListener('keydown', e => {
  if (scherm !== 'spel' || !wed.twee || e.ctrlKey || e.metaKey || e.altKey || e.target !== cv) return;
  const k = e.key.toLowerCase();
  if (lokaleInvoer.thuis.sleutel(k, true, e.repeat) || lokaleInvoer.gast.sleutel(k, true, e.repeat)) e.preventDefault();
});
window.addEventListener('keyup', e => { const k = e.key.toLowerCase(); lokaleInvoer.thuis.sleutel(k, false); lokaleInvoer.gast.sleutel(k, false); });
window.addEventListener('blur', () => { wisLokaleInvoer(); if (wed && wed.twee) laad = null; });
cv.addEventListener('blur', () => { wisLokaleInvoer(); if (wed && wed.twee) laad = null; });
document.addEventListener('visibilitychange', () => { if (document.hidden) pauze(true); });
document.querySelector('[data-knop=pauze]').addEventListener('click', () => pauze(true));
setInterval(() => { const b = document.querySelector('[data-knop=actie]'); if (b && wed) b.textContent = wed.aanval === 'thuis' ? 'PASS' : 'BLOK'; const s = document.querySelector('[data-knop=schiet]'); if (s && wed) s.disabled = wed.aanval !== 'thuis'; }, 200);
const bewaarOpties = () => { try { SH.bewaar('paraboolpunt_opties', { leren: optie('leren'), niveau: keuze('niveau') }); } catch (x) {} };
const zetNiveau = n => document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === n)));
document.querySelectorAll('[data-niveau]').forEach(b => { b.onclick = () => { zetNiveau(b.dataset.niveau); bewaarOpties(); }; });
$('leren').onclick = () => { const b = $('leren'); b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); bewaarOpties(); };
if (SH.geluidKnop) SH.geluidKnop($('geluid'));
document.querySelectorAll('[data-look]').forEach(b => { const zet = () => document.querySelectorAll('[data-look]').forEach(x => x.setAttribute('aria-pressed', String((x.dataset.look === 'retro') === isRetro()))); b.onclick = () => { SH.zet('look', b.dataset.look); zet(); }; zet(); });
(() => { const o = SH.lees ? SH.lees('paraboolpunt_opties', null) : null; zetNiveau(o && o.niveau ? o.niveau : 'normaal'); $('leren').setAttribute('aria-pressed', String(o ? o.leren === true : false)); })();
const toetsenbord = matchMedia('(any-pointer: fine)');
function toetsenKeuze() { $('startTwee').hidden = !toetsenbord.matches; $('toetsenBeperkt').hidden = toetsenbord.matches; }
toetsenbord.addEventListener('change', toetsenKeuze); toetsenKeuze();
$('wedstrijd').onclick = () => { schermen('wedstrijdKeuze'); $('start').focus(); };
function sluitWedstrijdKeuze() { schermen('menu'); $('wedstrijd').focus(); }
$('wedstrijdTerug').onclick = sluitWedstrijdKeuze;
$('start').onclick = () => start(); $('startTwee').onclick = () => start(true); $('speel').onclick = startProef; $('verder').onclick = () => pauze(false); $('stoppen').onclick = toonMenu;
$('opnieuw').onclick = () => start(wed.twee); $('naarMenu').onclick = toonMenu;
$('knopOpnieuw').addEventListener('click', () => { if (wed && wed.proef && wed.proef.einde) opnieuwAanval(); });
$('knopMenu').addEventListener('click', () => { toonMenu(); });
$('bewaar').onclick = () => { if (wed.twee) return; SH.voegToe('paraboolpunt', $('letters').value, wed.score); $('eindRecord').hidden = true; vulRecords(); $('opnieuw').focus(); };
$('letters').addEventListener('keydown', e => { if (e.key === 'Enter') $('bewaar').click(); });

function begin() { maat(); SH.draaiScherm(); toonMenu(); requestAnimationFrame(frame); }
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('16px "Press Start 2P"'), document.fonts.load('700 16px "Atkinson Hyperlegible"')]).catch(() => {}).finally(begin); else begin();

cv.addEventListener('pointerdown', () => { if (scherm === 'spel' && wed && wed.proef && wed.proef.einde && wed.proef.einde.t > 0.35) opnieuwAanval(); });
window.__pp = { SPR, get bal() { return bal; }, startProef, opnieuwAanval, get laad() { return laad; }, get wed() { return wed; }, get scherm() { return scherm; }, set scherm(v) { scherm = v; }, get spelers() { return spelers; }, bal: () => bal, inv, update, render, start, bestuurd, RING, schiet };
})();
