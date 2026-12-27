/* Outlabrun — arcaderacer in de stijl van de jaren 80, met leerstof in vraagpoorten.
   Alle beelden en muziek worden in deze code getekend en gespeeld: niets van buiten.
   Weg: klassieke pseudo-3D-techniek met segmenten (bochten en heuvels). */
(() => {
'use strict';
const SH = window.Speelhal || { instellingen: {}, zet() {}, ranglijst: () => [], isRecord: () => false, voegToe() {}, minderBeweging: () => false, pasAan() {}, draaiScherm() {}, groot() {} };
const D = window.OLR, VR = window.OLR_VRAGEN || {};
const $ = id => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d');
const W = 320, H = 224, HOR = 96;                     // logische maat (zoals de arcade) en hoogte van de horizon
const laag = document.createElement('canvas'); laag.width = W; laag.height = H;
const lctx = laag.getContext('2d');
const zacht = () => SH.minderBeweging();
const isRetro = () => (SH.instellingen.look || 'retro') === 'retro';

/* ---------- maat van het speelveld ---------- */
let schaal = 3;
function maat() {
  SH.pasAan(cv, W, H, $('info'), $('bediening'));
  const cssW = parseFloat(cv.style.width) || W * 3, dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pw = Math.min(1440, Math.max(W, Math.round(cssW * dpr)));
  if (cv.width !== pw) { cv.width = pw; cv.height = Math.round(pw * H / W); }
  schaal = cv.width / W;
}
window.addEventListener('resize', maat);

/* ---------- weg ---------- */
const SEG = 200, RUMBLE = 3, ROADW = 2000, CAMH = 1000, CAMD = 1 / Math.tan(50 * Math.PI / 180);
const PLAYERZ = CAMH * CAMD, MAXV = SEG * 60, TOPKMH = 293;
const SPLITMAX = ROADW * 2.6;
let segs = [];
const ease = { in: (a, b, p) => a + (b - a) * p * p, inout: (a, b, p) => a + (b - a) * (-Math.cos(p * Math.PI) / 2 + 0.5) };
function laatsteY() { return segs.length ? segs[segs.length - 1].p2.world.y : 0; }
function nieuwSeg(curve, y, etappe) {
  const n = segs.length;
  segs.push({ i: n, p1: { world: { y: laatsteY(), z: n * SEG }, camera: {}, screen: {} }, p2: { world: { y, z: (n + 1) * SEG }, camera: {}, screen: {} },
    curve, sprites: [], cars: [], donker: Math.floor(n / RUMBLE) % 2 === 1, et: etappe, split: 0, uit: 0, poort: null, boog: null, clip: 0 });
}
function stuk(enter, hold, leave, curve, hoogte, et) {
  const y0 = laatsteY(), y1 = y0 + hoogte * SEG, tot = enter + hold + leave;
  for (let n = 0; n < enter; n++) nieuwSeg(ease.in(0, curve, n / enter), ease.inout(y0, y1, n / tot), et);
  for (let n = 0; n < hold; n++) nieuwSeg(curve, ease.inout(y0, y1, (enter + n) / tot), et);
  for (let n = 0; n < leave; n++) nieuwSeg(ease.inout(curve, 0, n / leave), ease.inout(y0, y1, (enter + hold + n) / tot), et);
}
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* Bouw één etappe aan het eind van de weg. Geeft het eerste segment terug. */
const ETAPPE_LEN = 4000, OVERGANG = 360;   // ongeveer 75–95 seconden per etappe, zoals een arcaderit hoort te duren
function bouwEtappe(nr, metSplitsing) {
  const E = D.ETAPPES[nr], R = rng(nr * 977 + 13), start = segs.length;
  // checkpoint of start
  stuk(0, nr === 1 ? 110 : 30, 0, 0, 0, nr);   // etappe 1: eerst een lang recht stuk om te wennen
  segs[start + 6].boog = nr === 1 ? 'start' : 'checkpoint';
  // Het eerste beeld staat wat verder op de rechte aanloop en is meteen zichtbaar.
  segs[start + (nr === 1 ? 23 : 10)].olifant = nr === 1 ? 'start' : 'checkpoint';
  while (segs.length - start < ETAPPE_LEN) {
    const k = R(), b = E.bochten, h = E.heuvels, len = 40 + Math.floor(R() * 60);
    const mild = nr === 1 && segs.length - start < 900 ? 0.45 : 1;   // de eerste bochten zijn flauw
    const curve = (R() < 0.5 ? -1 : 1) * (1.5 + R() * 4.5) * b * mild;
    const heuvel = (R() - 0.45) * 75 * h;
    if (k < 0.2) stuk(20, len, 20, 0, heuvel * 0.5, nr);
    else if (k < 0.75) stuk(25, len, 25, curve, heuvel, nr);
    else { stuk(20, 30, 20, curve, heuvel * 0.4, nr); stuk(20, 30, 20, -curve, -heuvel * 0.4, nr); }
  }
  const eind = segs.length;
  // bermpalen: geven het gevoel van snelheid (je kunt er niet tegenaan botsen)
  for (let n = start + 4; n < eind; n += 6) segs[n].sprites.push({ naam: 'paal', off: -1.12, zacht: true }, { naam: 'paal', off: 1.12, zacht: true });
  // bijzondere stukken: een tunnel in Stroomstad en een brug over het Magneetmeer
  const stuk2 = (soort, van, len) => { for (let n = van; n < Math.min(eind, van + len); n++) { segs[n][soort] = true; segs[n].sprites = segs[n].sprites.filter(x => x.naam === 'paal'); } };
  if (E.tunnel) stuk2('tunnel', start + Math.floor((eind - start) * 0.3), 420);
  if (E.brug) { const b0 = start + Math.floor((eind - start) * 0.45); stuk2('brug', b0, 380); for (let n = b0; n < b0 + 380; n += 4) if (segs[n]) segs[n].sprites.push({ naam: 'reling', off: -1.08 }, { naam: 'reling', off: 1.08 }); }
  // decor langs de weg
  for (let n = start + 12; n < eind; n += 3) {
    if (segs[n].tunnel || segs[n].brug) continue;
    E.decor.forEach(([naam, kant, afst, gewicht]) => {
      if (R() < gewicht * 0.045) {
        const zijde = kant === 'B' ? (R() < 0.5 ? -1 : 1) : kant === 'L' ? -1 : 1;
        segs[n].sprites.push({ naam, off: zijde * (afst + R() * 0.5) });
      }
    });
  }
  // vraagpoorten op 25, 55 en 82 % van de etappe; aankondiging ervoor
  if (run && run.leren) [0.2, 0.4, 0.6, 0.8].forEach(f => {
    const p = start + Math.floor((eind - start) * f);
    segs[p].poort = { nr };
    segs[p - 480].aankondiging = { poort: p };
    segs[p - 480].sprites.push({ naam: 'vraagbord', off: -1.45 }, { naam: 'vraagbord', off: 1.45 });
  });
  // verkeer
  const aantal = Math.round(E.verkeer * (run ? NIVEAU[run.niveau || 'normaal'].verkeer : 1) * 1.4);
  for (let c = 0; c < aantal; c++) {
    const z = (start + 60 + R() * (eind - start - 120)) * SEG;
    const soort = ['hatch', 'busje', 'truck', 'bus', 'hatch', 'kever'][Math.floor(R() * 6)];
    const snel = R() < 0.15;   // af en toe een snelle sportwagen
    verkeer.push({ z, off: [-0.66, 0, 0.66][Math.floor(R() * 3)], v: MAXV * (snel ? 0.62 + R() * 0.15 : 0.22 + R() * 0.28), soort: snel ? 'sport' : soort, wissel: 2 + R() * 6 });
  }
  // overgang: splitsing (of finish in rij 5)
  if (metSplitsing) {
    const s0 = segs.length;
    stuk(0, OVERGANG, 0, 0, 0, nr);
    for (let n = 0; n < OVERGANG; n++) {
      const sg = segs[s0 + n];
      sg.split = n < 160 ? ease.inout(0, SPLITMAX, n / 160) : SPLITMAX;
      sg.uit = n > 160 ? (n - 160) * (n - 160) * 1.4 : 0;
      sg.overgang = true;
      if (n > 20 && n % 7 === 0) { sg.sprites.push({ naam: E.decor[0][0], off: -1.7, splitKant: -1, buiten: true }, { naam: E.decor[0][0], off: 1.7, splitKant: 1, buiten: true }); }
    }
    segs[s0 + 30].splitsbord = { links: D.volgende(nr, 'L'), rechts: D.volgende(nr, 'R') };
    segs[s0 + 140].splitsbord = { links: D.volgende(nr, 'L'), rechts: D.volgende(nr, 'R') };
    segs[s0 + 160].beslis = true;
  } else {
    stuk(0, 260, 0, 0, 0, nr);
    segs[eind + 20].boog = 'finish';
    segs[eind + 22].finish = true;
  }
  return start;
}

/* ---------- toestand ---------- */
let scherm = 'menu', T = 0, run = null, verkeer = [];
let pos = 0, speed = 0, playerX = 0, playerY = 0, stuurStand = 0, achtergrondX = 0, achtergrondX2 = 0;
const keys = {};
let crash = null, botsT = 0, berichten = [], deeltjes = [], eind = null, demo = false;
function leegRun() {
  return { etappe: 1, route: [1], tijd: Math.round(100 * NIVEAU[niveauKeuze()].tijd), score: 0, leren: optie('leren'), vinger: optie('vinger'), hand: false, hoog: true, lap: 0, laps: [], vragen: [], vraag: null, herkansing: false, niveau: niveauKeuze(), rustig: niveauKeuze() === 'makkelijk',
           keuze: 0, beslist: false, finish: false, doel: null, kleurOud: null, kleurT: 1, autogas: autogas() };
}
function niveauKeuze() { const b = document.querySelector('[data-niveau][aria-pressed="true"]'); return b ? b.dataset.niveau : 'normaal'; }
const NIVEAU = { makkelijk: { tijd: 1.3, verkeer: 0.8 }, normaal: { tijd: 1, verkeer: 1 }, moeilijk: { tijd: 1, verkeer: 1.5 } };
function optie(id) { const b = $(id); return !!(b && b.getAttribute('aria-pressed') === 'true'); }
function autogas() { const b = $('autogas'); return !!(b && b.getAttribute('aria-pressed') === 'true'); }
function nieuweRun(isDemo, tijdrit) {
  segs = []; verkeer = []; demo = !!isDemo;
  run = leegRun(); if (demo) { run.niveau = 'normaal'; run.autogas = true; run.leren = false; }
  if (tijdrit) { run.tijdrit = true; run.leren = false; run.tijd = 999; }
  run.genade = 8;   // de eerste seconden: van de weg raken remt minder en decor laat je niet crashen
  bouwEtappe(1, !tijdrit);
  pos = 0; speed = 0; playerX = 0; stuurStand = 0; crash = null; berichten = []; deeltjes = []; eind = null;
  run.kleur = kleurenVan(1);
}
function kleurenVan(nr) { const E = D.ETAPPES[nr]; return { lucht: E.lucht, grond: E.grond, berm: E.berm, weg: E.weg }; }

/* ---------- kleuren mengen (voor de overgang tussen etappes, zoals in het origineel) ---------- */
function hex(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function mengHex(a, b, t) { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
function kleur(pad, i) {
  const k = run.kleur[pad][i];
  if (run.kleurT >= 1 || !run.kleurOud) return k;
  return mengHex(run.kleurOud[pad][i], k, run.kleurT);
}

/* ================= SPRITES (alles zelf getekend) ================= */
const SPR = {};
function maak(naam, w, h, wereldH, teken) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); teken(g, w, h);
  SPR[naam] = { c, wereldH, wereldB: wereldH * w / h };
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function verloop(g, x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => gr.addColorStop(i / (stops.length - 1), s)); return gr; }
function tekst(g, t, x, y, px, kleur, font, align) { g.font = (font || '700 ') + px + 'px ' + (font && font.includes('Press') ? '' : '"Atkinson Hyperlegible", sans-serif'); g.fillStyle = kleur; g.textAlign = align || 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); }
function pix(g, t, x, y, px, kleur, align) { g.font = px + 'px "Press Start 2P", monospace'; g.fillStyle = kleur; g.textAlign = align || 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); }

/* Moderne voertuigen delen het bestaande beeldkader en grondpunt.
   Deze canvasjes worden één keer getekend; verkeer, camera en botsingen blijven ongewijzigd. */
const MODERN_AUTO = {};
function maakModerneVoertuigen() {
  const sprite = (naam, teken) => {
    const oud = SPR[naam], c = document.createElement('canvas');
    c.width = oud.c.width; c.height = oud.c.height;
    const g = c.getContext('2d');
    g.scale(c.width / 200, c.height / 150);
    teken(g);
    MODERN_AUTO[naam] = { ...oud, c };
  };
  const vlak = (g, punten, kleur) => {
    g.beginPath();
    punten.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    g.closePath(); g.fillStyle = kleur; g.fill();
  };
  const rect = (g, x, y, w, h, k, r = 0) => {
    g.fillStyle = k;
    if (r) { rr(g, x, y, w, h, r); g.fill(); }
    else g.fillRect(x, y, w, h);
  };
  const basis = (g, breed, wielY) => {
    g.fillStyle = '#0a142d75';
    g.beginPath(); g.ellipse(100, 146, 97, 3.5, 0, 0, Math.PI * 2); g.fill();
    for (const x of [100-breed, 100+breed-28]) {
      rect(g, x, wielY, 28, 148-wielY, '#141827', 5);
      rect(g, x+5, wielY+5, 4, 140-wielY, '#354050', 1);
      rect(g, x+20, wielY+9, 3, 134-wielY, '#262d3a', 1);
    }
  };
  const glas = (g, punten, weerkaatsing) => {
    vlak(g, punten, verloop(g, 0, 20, 0, 78, ['#5498ad','#294864','#192740']));
    vlak(g, weerkaatsing, '#c5f8ee61');
  };
  const lamp = (g, x, y, breed, h) => {
    rect(g, x, y, breed, h, '#330f27', 2);
    rect(g, x+2, y+1, breed-4, h-2, '#ff3549', 1);
    rect(g, x+3, y+2, breed-6, Math.max(2,Math.round(h/3)), '#ffb28b', 1);
  };
  const plaat = (g, y, eigen) => {
    rect(g, 78, y, 44, 13, '#231d31', 2);
    rect(g, 81, y+2, 38, 9, '#ffe498', 1);
    if (eigen) {
      g.fillStyle = '#34202d'; g.font = 'bold 7px monospace';
      g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText('LAB-80',100,y+6.6);
    }
  };
  ['recht', 'links', 'rechts'].forEach((stand, i) => sprite('auto_'+stand, g => {
    const lean = [0,-5,5][i];
    basis(g, 88, 110);
    g.save();
    g.transform(1, 0, -lean/90, 1, lean*1.6, 0);
    // De ruit zit vóór de twee silhouetten, achterklep en lichten blijven leesbaar van bovenaf.
    vlak(g, [[18,73],[36,25],[164,25],[182,73]], '#352438');
    glas(g, [[25,71],[40,29],[160,29],[175,71]], [[43,31],[146,31],[129,39],[39,42]]);
    for (const [x, haar] of [[68,'#694127'],[132,'#f5c670']]) {
      rect(g,x-13,41,26,29,'#402638',6);
      rect(g,x-10,23,20,28,'#774e47',8);
      rect(g,x-10,19,20,21,haar,7);
      vlak(g,[[x-15,51],[x+15,51],[x+21,69],[x-21,69]],'#dfefef');
      rect(g,x-11,49,22,10,'#98a9ba',4);
    }
    vlak(g, [[3,116],[11,82],[26,68],[174,68],[189,82],[197,116],[190,132],[10,132]], '#551427');
    vlak(g, [[6,112],[13,83],[27,71],[173,71],[187,83],[194,112],[185,127],[15,127]], verloop(g,0,71,0,125,['#ff7960','#ed3945','#ab1736']));
    vlak(g, [[16,83],[27,72],[173,72],[184,83],[165,92],[35,92]], '#ff6551');
    rect(g,29,75,142,3,'#ffb18b',2);
    rect(g,31,96,138,20,'#64223a',3);
    lamp(g,12,95,45,13); lamp(g,143,95,45,13);
    rect(g,19,119,162,9,'#292035',3);
    plaat(g,105,true);
    rect(g,22,124,23,6,'#a6b0bd',2); rect(g,155,124,23,6,'#a6b0bd',2);
    g.restore();
  }));
  // Verkeer verschilt in omtrek en hoogte, niet alleen in kleur.
  const verkeer = {
    hatch: { body:[[5,117],[13,75],[37,32],[163,32],[187,75],[195,117],[185,134],[15,134]], raam:[[26,76],[44,41],[156,41],[174,76]], glans:[[46,44],[155,44],[142,50],[41,55]], verf:['#76bdff','#3579db','#243a82'], y:93, lamp:33 },
    sport: { body:[[4,119],[12,88],[35,80],[55,52],[145,52],[165,80],[188,88],[196,119],[182,135],[18,135]], raam:[[49,80],[60,56],[140,56],[151,80]], glans:[[61,58],[139,58],[124,64],[58,66]], verf:['#f4fcff','#c6d9e8','#7085ab'], y:100, lamp:47 },
    kever: { body:[[7,116],[10,87],[29,72],[36,49],[62,29],[88,23],[112,23],[138,29],[164,49],[171,72],[190,87],[193,116],[182,135],[18,135]], raam:[[46,72],[57,54],[76,43],[124,43],[143,54],[154,72]], glans:[[64,54],[78,46],[121,46],[110,51],[59,59]], verf:['#ffe382','#ecb84f','#945329'], y:94, lamp:20 },
    busje: { body:[[9,121],[9,27],[21,13],[179,13],[191,27],[191,121],[182,136],[18,136]], raam:[[22,66],[22,27],[178,27],[178,66]], glans:[[25,29],[175,29],[156,35],[25,44]], verf:['#93eddb','#51b5b1','#20687c'], y:106, lamp:29 },
    truck: { body:[[6,14],[13,6],[187,6],[194,14],[194,122],[184,135],[16,135],[6,122]], verf:['#e8ebf3','#a0b0c9','#273b57'], y:112, lamp:30 },
    bus: { body:[[6,112],[6,18],[15,9],[185,9],[194,18],[194,112],[183,135],[17,135]], raam:[[19,23],[181,23],[181,63],[19,63]], glans:[[22,25],[178,25],[154,31],[22,40]], verf:['#ffe187','#ffbc4c','#a35728'], y:106, lamp:26 }
  };
  Object.entries(verkeer).forEach(([naam, v]) => sprite(naam,g => {
    basis(g, 89, naam === 'truck' || naam === 'bus' ? 119 : 111);
    vlak(g,v.body,verloop(g,0,9,180,132,v.verf));
    g.strokeStyle = '#1c2745'; g.lineWidth = 3; g.stroke();
    if (v.raam) glas(g,v.raam,v.glans);
    if (naam === 'sport') {
      rect(g, 87,80,26,42,'#328ddb');
      rect(g, 14,80,172,6,'#253144',2);
    } else if (naam === 'truck') {
      rect(g,16,16,80,91,'#b4c3d6',2); rect(g,104,16,80,91,'#9dadc7',2);
      rect(g,83,27,6,77,'#495d79',1); rect(g,111,27,6,77,'#495d79',1);
      rect(g,24,21,54,4,'#e7f2fe',1);
      rect(g,23,98,154,4,'#f6d569',1);
    } else if (naam === 'busje') {
      rect(g,99,67,2,47,'#286779'); rect(g,73,81,12,4,'#20667c'); rect(g,115,81,12,4,'#20667c');
      rect(g,18,73,164,5,'#dcfff0',2);
    } else if (naam === 'bus') {
      rect(g,25,72,150,13,'#324251',2);
      rect(g,35,76,45,3,'#ffdf67',1);
    } else {
      rect(g,28,83,144,3,'#fff6d380',2);
    }
    rect(g,15,121,170,11,'#293348',3);
    lamp(g,16,v.y,v.lamp,naam==='kever'?19:10); lamp(g,184-v.lamp,v.y,v.lamp,naam==='kever'?19:10);
    plaat(g,115,false);
  }));
}

function maakSprites() {
  // ---------- de auto: rode cabrio van het (verzonnen) merk Fermi, achteraanzicht ----------
  ['recht', 'links', 'rechts'].forEach((stand, si) => maak('auto_' + stand, 320, 170, 0, (g, w, h) => {
    const lean = [0, -1, 1][si] * 10;
    g.save(); g.translate(w / 2, h);
    // schaduw
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, -6, 150, 12, 0, 0, 7); g.fill();
    // banden
    g.fillStyle = '#121214'; rr(g, -146, -52, 44, 50, 8); g.fill(); rr(g, 102, -52, 44, 50, 8); g.fill();
    g.fillStyle = '#2c2c30'; g.fillRect(-140, -40, 32, 6); g.fillRect(108, -40, 32, 6);
    g.save(); g.translate(lean * 0.4, 0);
    // carrosserie
    g.fillStyle = verloop(g, 0, -120, 0, -20, ['#ff4a3a', '#e3191b', '#a80d12']);
    g.beginPath(); g.moveTo(-150, -40); g.lineTo(-146, -92); g.quadraticCurveTo(-140, -112, -110, -114); g.lineTo(110, -114); g.quadraticCurveTo(140, -112, 146, -92); g.lineTo(150, -40); g.quadraticCurveTo(150, -24, 132, -22); g.lineTo(-132, -22); g.quadraticCurveTo(-150, -24, -150, -40); g.fill();
    // glanslijn
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-130, -108, 260, 4);
    // achterlichten
    g.fillStyle = '#3a0000'; rr(g, -140, -86, 76, 22, 5); g.fill(); rr(g, 64, -86, 76, 22, 5); g.fill();
    g.fillStyle = '#ff2a1a'; rr(g, -136, -83, 68, 16, 4); g.fill(); rr(g, 68, -83, 68, 16, 4); g.fill();
    g.fillStyle = '#ffb0a0'; g.fillRect(-130, -80, 20, 4); g.fillRect(110, -80, 20, 4);
    // grille en kenteken
    g.fillStyle = '#1a1a1e'; rr(g, -60, -84, 120, 22, 4); g.fill();
    g.strokeStyle = '#555'; g.lineWidth = 2; for (let x = -52; x < 60; x += 10) { g.beginPath(); g.moveTo(x, -82); g.lineTo(x, -64); g.stroke(); }
    g.fillStyle = '#f4f1e2'; rr(g, -40, -56, 80, 24, 3); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 2; g.stroke();
    g.font = '700 16px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LAB-80', 0, -44);
    // merk: Fermi (naar natuurkundige Enrico Fermi)
    g.font = 'italic 700 13px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#ffe14d'; g.fillText('FERMI', 0, -98);
    // uitlaten
    g.fillStyle = '#9aa0a8'; g.beginPath(); g.ellipse(-100, -26, 9, 5, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(100, -26, 9, 5, 0, 0, 7); g.fill();
    // interieur, inzittenden
    g.fillStyle = '#2a1010'; g.beginPath(); g.moveTo(-120, -114); g.quadraticCurveTo(0, -128, 120, -114); g.lineTo(110, -118); g.quadraticCurveTo(0, -132, -110, -118); g.fill();
    g.restore();
    const hoofd = (x, haar, lang) => {
      g.fillStyle = '#2a1b14'; g.fillRect(x - 16 + lean, -150, 32, 30); // nek/schouders
      g.fillStyle = '#e8b48c'; g.beginPath(); g.ellipse(x + lean * 1.2, -158, 14, 16, 0, 0, 7); g.fill();
      g.fillStyle = haar; g.beginPath(); g.ellipse(x + lean * 1.2, -164, 16, 16, 0, Math.PI, 0); g.fill();
      if (lang) { g.beginPath(); g.moveTo(x - 16 + lean * 1.2, -164); g.quadraticCurveTo(x - 22 + lean, -130, x - 8 + lean, -122); g.lineTo(x + 8 + lean, -122); g.quadraticCurveTo(x + 22 + lean, -130, x + 16 + lean * 1.2, -164); g.fill(); }
      else { g.fillRect(x - 15 + lean * 1.2, -166, 30, 14); }
      g.fillStyle = '#f2f2f2'; g.fillRect(x - 18 + lean, -126, 36, 8); // labjas-kraag
    };
    hoofd(-44, '#3a2416', false); hoofd(44, '#f2cc5c', true);
    // voorruit-rand
    g.strokeStyle = 'rgba(200,230,255,.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-104 + lean, -118); g.lineTo(-92 + lean, -146); g.lineTo(92 + lean, -146); g.lineTo(104 + lean, -118); g.stroke();
    g.restore();
  }));
  // ---------- verkeer (achteraanzicht) ----------
  const auto = (naam, w, h, wh, kleurA, kleurB, extra) => maak(naam, w, h, wh, (g, cw, ch) => {
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(cw / 2, ch - 4, cw * 0.46, 7, 0, 0, 7); g.fill();
    g.fillStyle = '#141416'; rr(g, cw * 0.06, ch - 30, cw * 0.16, 28, 5); g.fill(); rr(g, cw * 0.78, ch - 30, cw * 0.16, 28, 5); g.fill();
    extra(g, cw, ch, kleurA, kleurB);
  });
  auto('hatch', 200, 150, 520, '#2f6fd6', '#1c4aa0', (g, w, h, a, b) => {
    g.fillStyle = verloop(g, 0, 20, 0, h, [a, b]); rr(g, 8, 44, w - 16, h - 64, 14); g.fill();
    g.fillStyle = '#9fd0ff'; rr(g, 34, 20, w - 68, 46, 10); g.fill(); g.fillStyle = a; rr(g, 26, 14, w - 52, 12, 6); g.fill();
    g.fillStyle = '#ff3a2a'; g.fillRect(14, 74, 30, 14); g.fillRect(w - 44, 74, 30, 14);
    g.fillStyle = '#f4f1e2'; g.fillRect(w / 2 - 26, 96, 52, 16);
  });
  auto('sport', 220, 130, 440, '#f4f4f0', '#c8ccd4', (g, w, h, a, b) => {
    g.fillStyle = verloop(g, 0, 20, 0, h, [a, b]); rr(g, 6, 40, w - 12, h - 58, 16); g.fill();
    g.fillStyle = '#1a1a2a'; rr(g, 50, 22, w - 100, 30, 10); g.fill(); g.fillStyle = '#2a6ae0'; g.fillRect(w / 2 - 12, 40, 24, h - 58);
    g.fillStyle = '#ff3a2a'; g.fillRect(14, 64, 46, 10); g.fillRect(w - 60, 64, 46, 10);
    g.fillStyle = '#1a1a1a'; g.fillRect(20, 36, w - 40, 6); // spoiler
  });
  auto('kever', 200, 150, 500, '#e8c23a', '#b89618', (g, w, h, a, b) => {
    g.fillStyle = verloop(g, 0, 10, 0, h, [a, b]); g.beginPath(); g.ellipse(w / 2, 86, 92, 64, 0, Math.PI, 0); g.fill(); rr(g, 8, 80, w - 16, 44, 14); g.fill();
    g.fillStyle = '#9fd0ff'; g.beginPath(); g.ellipse(w / 2, 58, 44, 22, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#ff3a2a'; g.beginPath(); g.ellipse(24, 92, 9, 14, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(w - 24, 92, 9, 14, 0, 0, 7); g.fill();
  });
  auto('busje', 210, 220, 860, '#f1efe6', '#4ab3a6', (g, w, h, a, b) => {
    g.fillStyle = b; rr(g, 6, 18, w - 12, 110, 22); g.fill(); g.fillStyle = a; rr(g, 6, 110, w - 12, h - 136, 10); g.fill();
    g.fillStyle = '#9fd0ff'; rr(g, 24, 32, w - 48, 54, 10); g.fill();
    g.fillStyle = '#ff3a2a'; g.fillRect(14, 150, 22, 24); g.fillRect(w - 36, 150, 22, 24);
    g.fillStyle = '#c8c8c8'; g.fillRect(w / 2 - 30, 160, 60, 16);
  });
  auto('truck', 230, 300, 1300, '#d8dde6', '#8a94a8', (g, w, h, a, b) => {
    g.fillStyle = verloop(g, 0, 0, w, 0, [b, a, b]); g.fillRect(4, 4, w - 8, h - 50);
    g.strokeStyle = '#6a7488'; g.lineWidth = 3; for (let x = 20; x < w; x += 24) { g.beginPath(); g.moveTo(x, 8); g.lineTo(x, h - 52); g.stroke(); }
    g.fillStyle = '#2a2a30'; g.fillRect(4, h - 50, w - 8, 22); g.fillStyle = '#ff3a2a'; g.fillRect(12, h - 46, 24, 12); g.fillRect(w - 36, h - 46, 24, 12);
    g.font = '700 26px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#2f6fd6'; g.textAlign = 'center'; g.fillText('CHEMIE', w / 2, 90);
  });
  auto('bus', 230, 280, 1150, '#ffcf3a', '#e0a400', (g, w, h, a, b) => {
    g.fillStyle = verloop(g, 0, 0, 0, h, [a, b]); rr(g, 4, 6, w - 8, h - 36, 12); g.fill();
    g.fillStyle = '#1a1a1a'; g.fillRect(4, 140, w - 8, 10);
    g.fillStyle = '#9fd0ff'; rr(g, 22, 24, w - 44, 80, 8); g.fill();
    g.font = '700 22px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.fillText('SCHOOL', w / 2, 180);
    g.fillStyle = '#ff3a2a'; g.fillRect(14, 200, 22, 22); g.fillRect(w - 36, 200, 22, 22);
  });

  // ---------- decor (per etappe) ----------
  maak('palm', 220, 380, 3600, (g, w, h) => {
    g.strokeStyle = '#8a5a2a'; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(110, h - 4); g.quadraticCurveTo(70, 200, 120, 70); g.stroke();
    g.strokeStyle = '#6a4420'; g.lineWidth = 4; for (let y = 90; y < h - 20; y += 22) { const x = 120 - (y - 70) * 0.05 - Math.sin((y - 70) / 120) * 20; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x + 9, y + 4); g.stroke(); }
    const blad = (a, l) => { g.save(); g.translate(120, 70); g.rotate(a); g.fillStyle = '#2f9a3a'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.5, -40, l, 20); g.quadraticCurveTo(l * 0.5, -10, 0, 8); g.fill(); g.fillStyle = '#4fc54a'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.5, -36, l, 18); g.quadraticCurveTo(l * 0.5, -22, 0, 2); g.fill(); g.restore(); };
    [-2.6, -2.0, -1.3, -0.6, 0.1, 0.7, 2.9].forEach((a, i) => blad(a, 90 + (i % 3) * 10));
    g.fillStyle = '#7a4a1e'; [[112, 80], [124, 86], [118, 92]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); });
  });
  maak('kolf', 220, 300, 2600, (g, w, h) => { // reuze-erlenmeyer op het strand
    g.fillStyle = 'rgba(210,240,255,.85)'; g.beginPath(); g.moveTo(90, 10); g.lineTo(130, 10); g.lineTo(130, 110); g.lineTo(210, h - 10); g.lineTo(10, h - 10); g.lineTo(90, 110); g.closePath(); g.fill();
    g.fillStyle = '#ff4fd8'; g.beginPath(); g.moveTo(52, 190); g.lineTo(168, 190); g.lineTo(206, h - 14); g.lineTo(14, h - 14); g.closePath(); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.moveTo(90, 10); g.lineTo(90, 110); g.lineTo(10, h - 10); g.lineTo(210, h - 10); g.lineTo(130, 110); g.lineTo(130, 10); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(100, 30, 8, 70);
  });
  maak('strandhuis', 260, 220, 2200, (g, w, h) => {
    g.fillStyle = '#f4f4f0'; g.fillRect(30, 90, 200, h - 90); g.fillStyle = '#3ab0e0'; for (let x = 30; x < 230; x += 40) g.fillRect(x, 90, 20, h - 90);
    g.fillStyle = '#e04a3a'; g.beginPath(); g.moveTo(10, 96); g.lineTo(130, 20); g.lineTo(250, 96); g.fill();
    g.fillStyle = '#5a3a20'; g.fillRect(110, 140, 40, h - 140);
  });
  maak('parasol', 200, 220, 1500, (g, w, h) => {
    g.strokeStyle = '#ddd'; g.lineWidth = 6; g.beginPath(); g.moveTo(100, 40); g.lineTo(100, h); g.stroke();
    ['#ff4fd8', '#ffffff', '#ff4fd8', '#ffffff', '#ff4fd8'].forEach((k, i) => { g.fillStyle = k; g.beginPath(); g.moveTo(100, 30); g.lineTo(10 + i * 36, 90); g.lineTo(46 + i * 36, 90); g.fill(); });
  });
  maak('vuurtoren', 160, 420, 5200, (g, w, h) => {
    for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e02a2a'; const y0 = 90 + i * 55, k = i * 4; g.beginPath(); g.moveTo(50 - k, y0); g.lineTo(110 + k, y0); g.lineTo(114 + k, y0 + 55); g.lineTo(46 - k, y0 + 55); g.fill(); }
    g.fillStyle = '#ffe14d'; g.fillRect(52, 50, 56, 40); g.fillStyle = '#2a2a30'; g.beginPath(); g.moveTo(44, 52); g.lineTo(80, 14); g.lineTo(116, 52); g.fill();
  });
  maak('druppel', 140, 220, 1700, (g, w, h) => { // verkeersbord met druppel
    g.fillStyle = '#9aa0a8'; g.fillRect(64, 90, 12, h - 90);
    g.fillStyle = '#2a6ae0'; rr(g, 10, 6, 120, 100, 12); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(70, 20); g.quadraticCurveTo(100, 64, 70, 88); g.quadraticCurveTo(40, 64, 70, 20); g.fill();
  });
  maak('rots', 240, 150, 1200, (g, w, h) => {
    g.fillStyle = '#8a7a6a'; g.beginPath(); g.moveTo(10, h); g.lineTo(30, 50); g.lineTo(90, 10); g.lineTo(170, 30); g.lineTo(230, h); g.fill();
    g.fillStyle = '#a8988a'; g.beginPath(); g.moveTo(40, 60); g.lineTo(90, 18); g.lineTo(120, 40); g.lineTo(60, h); g.fill();
  });
  maak('trechter', 200, 300, 2600, (g, w, h) => {
    g.fillStyle = '#9aa0a8'; g.fillRect(94, 150, 12, h - 150);
    g.fillStyle = 'rgba(210,240,255,.9)'; g.beginPath(); g.moveTo(10, 20); g.lineTo(190, 20); g.lineTo(110, 150); g.lineTo(110, 230); g.lineTo(90, 230); g.lineTo(90, 150); g.fill();
    g.fillStyle = '#f4f4f0'; g.beginPath(); g.moveTo(30, 30); g.lineTo(170, 30); g.lineTo(100, 130); g.fill();
    g.fillStyle = '#7a5a3a'; g.beginPath(); g.moveTo(60, 70); g.lineTo(140, 70); g.lineTo(100, 126); g.fill();
    g.fillStyle = '#3ab0e0'; g.beginPath(); g.arc(100, 270, 10, 0, 7); g.fill();
  });
  maak('toren', 200, 420, 6200, (g, w, h) => { // destillatietoren
    g.fillStyle = verloop(g, 40, 0, 160, 0, ['#8a94a8', '#e6ecf5', '#8a94a8']); rr(g, 60, 30, 80, h - 30, 30); g.fill();
    g.fillStyle = '#5f6478'; for (let y = 70; y < h; y += 50) g.fillRect(56, y, 88, 6);
    g.fillStyle = '#c0c6d2'; g.fillRect(140, 80, 50, 10); g.fillRect(180, 80, 10, 200);
  });
  maak('boom', 220, 300, 3200, (g, w, h) => {
    g.fillStyle = '#6a4420'; g.fillRect(98, 170, 24, h - 170);
    [[110, 110, 90, '#2f8a3a'], [70, 140, 60, '#3aa04a'], [150, 140, 60, '#3aa04a'], [110, 80, 60, '#4fc54a']].forEach(([x, y, r, k]) => { g.fillStyle = k; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  });
  maak('herfstboom', 220, 300, 3200, (g, w, h) => {
    g.fillStyle = '#6a4420'; g.fillRect(98, 170, 24, h - 170);
    [[110, 110, 90, '#d0601e'], [70, 140, 60, '#e88a2a'], [150, 140, 60, '#c84a1a'], [110, 80, 60, '#f0b03a']].forEach(([x, y, r, k]) => { g.fillStyle = k; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  });
  maak('den', 160, 340, 3600, (g, w, h) => {
    g.fillStyle = '#5a3a20'; g.fillRect(72, h - 50, 16, 50);
    for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#2a6a3a' : '#1f5a30'; g.beginPath(); g.moveTo(80, 10 + i * 60); g.lineTo(10 + i * 4, 120 + i * 60); g.lineTo(150 - i * 4, 120 + i * 60); g.fill(); }
  });
  maak('molen', 260, 380, 5000, (g, w, h) => { // Hollandse molen
    g.fillStyle = '#5a5a62'; g.beginPath(); g.moveTo(90, h); g.lineTo(110, 120); g.lineTo(150, 120); g.lineTo(170, h); g.fill();
    g.fillStyle = '#3a3a40'; g.beginPath(); g.arc(130, 120, 22, Math.PI, 0); g.fill();
    g.save(); g.translate(130, 110); g.strokeStyle = '#d8d0c0'; g.lineWidth = 6;
    for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -105); g.stroke(); g.fillStyle = 'rgba(240,235,220,.85)'; g.fillRect(2, -100, 22, 80); }
    g.restore();
  });
  maak('element', 200, 260, 2000, (g, w, h) => { // bord met een element uit het periodiek systeem
    g.fillStyle = '#9aa0a8'; g.fillRect(40, 140, 10, h - 140); g.fillRect(150, 140, 10, h - 140);
    g.fillStyle = '#ffffff'; rr(g, 10, 10, 180, 150, 10); g.fill(); g.strokeStyle = '#7a3ce0'; g.lineWidth = 8; g.stroke();
    g.font = '700 28px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#7a3ce0'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText('26', 24, 20);
    g.font = '700 74px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a2a'; g.textAlign = 'center'; g.fillText('Fe', 100, 56);
  });
  maak('atoom', 240, 360, 4200, (g, w, h) => {
    g.fillStyle = '#9aa0a8'; g.fillRect(114, 200, 12, h - 200);
    g.strokeStyle = '#3ee8ff'; g.lineWidth = 6; [0, 1.05, -1.05].forEach(a => { g.save(); g.translate(120, 120); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 105, 36, 0, 0, 7); g.stroke(); g.restore(); });
    g.fillStyle = '#ff4a4a'; g.beginPath(); g.arc(112, 116, 16, 0, 7); g.fill(); g.fillStyle = '#c0c6d2'; g.beginPath(); g.arc(128, 126, 16, 0, 7); g.fill();
    g.fillStyle = '#ffe14d'; [[225, 120], [65, 30], [70, 210]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); });
  });
  maak('brander', 140, 300, 2200, (g, w, h) => { // bunsenbrander
    g.fillStyle = '#3a3a42'; rr(g, 20, h - 30, 100, 28, 6); g.fill(); g.fillStyle = verloop(g, 50, 0, 90, 0, ['#8a94a8', '#e6ecf5', '#8a94a8']); g.fillRect(56, 110, 28, h - 140);
    g.fillStyle = '#3a6ae0'; g.beginPath(); g.moveTo(70, 10); g.quadraticCurveTo(100, 70, 84, 110); g.lineTo(56, 110); g.quadraticCurveTo(40, 70, 70, 10); g.fill();
    g.fillStyle = '#9fd0ff'; g.beginPath(); g.moveTo(70, 50); g.quadraticCurveTo(84, 86, 76, 108); g.lineTo(64, 108); g.quadraticCurveTo(56, 86, 70, 50); g.fill();
  });
  maak('kampvuur', 200, 180, 1300, (g, w, h) => {
    g.fillStyle = '#5a3a20'; g.save(); g.translate(100, h - 20); [-0.4, 0.4].forEach(a => { g.save(); g.rotate(a); g.fillRect(-70, -8, 140, 16); g.restore(); }); g.restore();
    [['#ff3a1a', 70], ['#ff9a2a', 50], ['#ffe14d', 28]].forEach(([k, r]) => { g.fillStyle = k; g.beginPath(); g.moveTo(100 - r, h - 24); g.quadraticCurveTo(100 - r * 0.4, h - 24 - r * 2.2, 100, h - 24 - r * 2.4); g.quadraticCurveTo(100 + r * 0.4, h - 24 - r * 2.2, 100 + r, h - 24); g.fill(); });
  });
  maak('driehoek', 200, 260, 1900, (g, w, h) => { // bord: verbrandingsdriehoek
    g.fillStyle = '#9aa0a8'; g.fillRect(94, 150, 12, h - 150);
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(100, 6); g.lineTo(194, 166); g.lineTo(6, 166); g.fill(); g.strokeStyle = '#e02a2a'; g.lineWidth = 12; g.stroke();
    g.font = '700 22px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.fillText('O₂', 100, 80); g.fillText('brandstof', 100, 120); g.fillText('warmte', 100, 148);
  });
  maak('cactus', 160, 300, 2600, (g, w, h) => {
    g.fillStyle = '#2f8a3a'; rr(g, 60, 20, 40, h - 20, 20); g.fill(); rr(g, 14, 110, 32, 90, 16); g.fill(); rr(g, 114, 80, 32, 90, 16); g.fill();
    g.fillRect(30, 180, 40, 24); g.fillRect(96, 150, 34, 24);
    g.strokeStyle = '#4fc54a'; g.lineWidth = 4; g.beginPath(); g.moveTo(80, 30); g.lineTo(80, h); g.stroke();
  });
  maak('phbord', 220, 260, 2000, (g, w, h) => { // bord met pH-schaal in indicatorkleuren
    g.fillStyle = '#9aa0a8'; g.fillRect(40, 130, 10, h - 130); g.fillRect(170, 130, 10, h - 130);
    g.fillStyle = '#fff'; rr(g, 6, 10, 208, 130, 10); g.fill();
    ['#e02a2a', '#f06a2a', '#f0b03a', '#e8e040', '#7ad04a', '#2ab07a', '#2a7ae0', '#5a3ae0', '#7a2ab0'].forEach((k, i) => { g.fillStyle = k; g.fillRect(18 + i * 20.5, 70, 20, 50); });
    g.font = '700 38px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.fillText('pH', 110, 42);
  });
  maak('rotswand', 300, 340, 4200, (g, w, h) => {
    g.fillStyle = '#8a7058'; g.beginPath(); g.moveTo(0, h); g.lineTo(10, 60); g.lineTo(80, 10); g.lineTo(170, 40); g.lineTo(260, 0); g.lineTo(300, 80); g.lineTo(300, h); g.fill();
    g.strokeStyle = '#6a5440'; g.lineWidth = 5; for (let y = 80; y < h; y += 50) { g.beginPath(); g.moveTo(10, y); g.lineTo(290, y + 10); g.stroke(); }
  });
  maak('kraan', 300, 460, 7000, (g, w, h) => { // hijskraan met tegengewicht (hefboom)
    g.strokeStyle = '#ffb020'; g.lineWidth = 8;
    g.beginPath(); g.moveTo(130, h); g.lineTo(130, 40); g.moveTo(160, h); g.lineTo(160, 40); g.stroke();
    for (let y = 60; y < h; y += 40) { g.beginPath(); g.moveTo(130, y); g.lineTo(160, y + 40); g.stroke(); }
    g.beginPath(); g.moveTo(20, 50); g.lineTo(290, 50); g.stroke();
    g.fillStyle = '#5f6478'; g.fillRect(20, 54, 60, 40);
    g.strokeStyle = '#444'; g.lineWidth = 3; g.beginPath(); g.moveTo(260, 52); g.lineTo(260, 180); g.stroke(); g.fillStyle = '#3ab0e0'; g.fillRect(240, 180, 40, 30);
  });
  maak('veer', 120, 300, 2200, (g, w, h) => {
    g.fillStyle = '#9aa0a8'; g.fillRect(50, 0, 20, 20);
    g.strokeStyle = '#c8d0dc'; g.lineWidth = 8; g.beginPath(); g.moveTo(60, 20); for (let i = 0; i < 10; i++) g.lineTo(i % 2 ? 100 : 20, 40 + i * 20); g.lineTo(60, 240); g.stroke();
    g.fillStyle = '#e02a2a'; rr(g, 30, 240, 60, 56, 6); g.fill(); g.font = '700 22px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('10 N', 60, 272);
  });
  maak('speaker', 180, 300, 2400, (g, w, h) => {
    g.fillStyle = '#1a1a1e'; rr(g, 10, 10, 160, h - 10, 12); g.fill();
    g.fillStyle = '#3a3a44'; g.beginPath(); g.arc(90, 90, 54, 0, 7); g.fill(); g.fillStyle = '#5a5a66'; g.beginPath(); g.arc(90, 90, 22, 0, 7); g.fill();
    g.fillStyle = '#3a3a44'; g.beginPath(); g.arc(90, 210, 36, 0, 7); g.fill();
    g.strokeStyle = '#ff4fd8'; g.lineWidth = 4; [30, 48].forEach(r => { g.beginPath(); g.arc(90, 90, 54 + r, -0.6, 0.6); g.stroke(); });
  });
  maak('stemvork', 120, 320, 2600, (g, w, h) => {
    g.strokeStyle = verloop(g, 0, 0, w, 0, ['#8a94a8', '#eef2f8', '#8a94a8']); g.lineWidth = 14; g.lineCap = 'round';
    g.beginPath(); g.moveTo(34, 10); g.lineTo(34, 160); g.quadraticCurveTo(34, 200, 60, 200); g.quadraticCurveTo(86, 200, 86, 160); g.lineTo(86, 10); g.moveTo(60, 200); g.lineTo(60, h - 6); g.stroke();
  });
  maak('hoogoven', 260, 440, 6600, (g, w, h) => {
    g.fillStyle = '#5a4a44'; g.beginPath(); g.moveTo(60, h); g.lineTo(80, 100); g.lineTo(180, 100); g.lineTo(200, h); g.fill();
    g.fillStyle = '#3a302c'; g.fillRect(100, 20, 60, 90); g.fillStyle = '#ff7a2a'; g.fillRect(110, h - 80, 40, 60);
    g.fillStyle = 'rgba(200,200,200,.6)'; g.beginPath(); g.arc(130, 10, 30, 0, 7); g.fill();
  });
  maak('erts', 220, 160, 1300, (g, w, h) => {
    g.fillStyle = '#5a5a62'; g.beginPath(); g.moveTo(10, h); g.lineTo(40, 40); g.lineTo(120, 10); g.lineTo(200, 50); g.lineTo(214, h); g.fill();
    g.fillStyle = '#ffd23f'; [[70, 70], [130, 60], [150, 110], [90, 120]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 8, y); g.lineTo(x, y + 10); g.lineTo(x - 8, y); g.fill(); });
  });
  maak('lantaarn', 120, 420, 4400, (g, w, h) => {
    g.fillStyle = '#3a3a44'; g.fillRect(52, 40, 12, h - 40); g.fillRect(52, 40, 50, 8);
    g.fillStyle = '#ffe9a0'; rr(g, 84, 46, 30, 16, 6); g.fill();
  });
  maak('mast', 260, 460, 7600, (g, w, h) => {
    g.strokeStyle = '#8a94a8'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(80, h); g.lineTo(120, 20); g.lineTo(160, h); g.moveTo(10, 90); g.lineTo(250, 90); g.moveTo(40, 160); g.lineTo(220, 160); g.stroke();
    for (let y = 60; y < h; y += 50) { g.beginPath(); g.moveTo(100 - (y - 20) * 0.04, y); g.lineTo(140 + (y - 20) * 0.04, y + 50); g.stroke(); }
    g.fillStyle = '#c8d0dc'; [20, 230, 50, 210].forEach((x, i) => g.fillRect(x - 4, i < 2 ? 90 : 160, 8, 20));
  });
  maak('batterij', 140, 260, 2200, (g, w, h) => {
    g.fillStyle = '#c0c6d2'; g.fillRect(50, 4, 40, 20);
    g.fillStyle = verloop(g, 0, 0, w, 0, ['#1a1a1e', '#4a4a54', '#1a1a1e']); rr(g, 10, 24, 120, h - 28, 12); g.fill();
    g.fillStyle = verloop(g, 0, 0, w, 0, ['#b07a10', '#ffd23f', '#b07a10']); rr(g, 10, 24, 120, 90, [12, 12, 0, 0]); g.fill();
    g.font = '700 54px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a1e'; g.textAlign = 'center'; g.fillText('+', 70, 86);
    g.fillStyle = '#fff'; g.fillText('−', 70, 200);
  });
  maak('gebouw', 220, 420, 9000, (g, w, h) => {
    g.fillStyle = '#2a2a3a'; g.fillRect(10, 20, 200, h - 20);
    for (let y = 40; y < h - 20; y += 34) for (let x = 26; x < 200; x += 36) { g.fillStyle = ((x * 7 + y * 3) % 5) < 2 ? '#ffe9a0' : '#3a3a52'; g.fillRect(x, y, 20, 20); }
  });
  maak('magneet', 200, 240, 2000, (g, w, h) => {
    g.lineWidth = 46; g.lineCap = 'butt';
    g.strokeStyle = '#e02a2a'; g.beginPath(); g.arc(100, 110, 60, Math.PI, Math.PI * 1.5); g.lineTo(100, 50); g.stroke();
    g.strokeStyle = '#2a6ae0'; g.beginPath(); g.arc(100, 110, 60, Math.PI * 1.5, 0); g.stroke();
    g.fillStyle = '#e02a2a'; g.fillRect(17, 110, 46, h - 110); g.fillStyle = '#2a6ae0'; g.fillRect(137, 110, 46, h - 110);
    g.fillStyle = '#e6ecf5'; g.fillRect(17, h - 30, 46, 30); g.fillRect(137, h - 30, 46, 30);
    g.font = '700 26px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.fillText('N', 40, h - 12); g.fillText('Z', 160, h - 12);
  });
  maak('kompas', 180, 260, 1800, (g, w, h) => {
    g.fillStyle = '#9aa0a8'; g.fillRect(84, 170, 12, h - 170);
    g.fillStyle = '#e6ecf5'; g.beginPath(); g.arc(90, 90, 84, 0, 7); g.fill(); g.fillStyle = '#1b2233'; g.beginPath(); g.arc(90, 90, 70, 0, 7); g.fill();
    g.fillStyle = '#ff4a4a'; g.beginPath(); g.moveTo(90, 26); g.lineTo(104, 90); g.lineTo(76, 90); g.fill(); g.fillStyle = '#e6ecf5'; g.beginPath(); g.moveTo(90, 154); g.lineTo(104, 90); g.lineTo(76, 90); g.fill();
  });
  maak('kas', 300, 200, 2600, (g, w, h) => {
    g.fillStyle = 'rgba(200,240,230,.75)'; g.beginPath(); g.moveTo(10, h); g.lineTo(10, 80); g.lineTo(80, 20); g.lineTo(150, 80); g.lineTo(220, 20); g.lineTo(290, 80); g.lineTo(290, h); g.fill();
    g.strokeStyle = '#f4f4f4'; g.lineWidth = 5; g.stroke(); for (let x = 40; x < 290; x += 30) { g.beginPath(); g.moveTo(x, 70); g.lineTo(x, h); g.stroke(); }
    g.fillStyle = '#3aa04a'; for (let x = 20; x < 290; x += 22) { g.beginPath(); g.arc(x, h - 14, 10, 0, 7); g.fill(); }
  });
  maak('turbine', 240, 480, 8200, (g, w, h) => {
    g.fillStyle = '#f2f4f8'; g.beginPath(); g.moveTo(114, h); g.lineTo(118, 110); g.lineTo(126, 110); g.lineTo(130, h); g.fill();
    g.save(); g.translate(122, 104); g.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) { g.rotate(Math.PI * 2 / 3); g.beginPath(); g.moveTo(-5, 0); g.lineTo(0, -100); g.lineTo(8, 0); g.fill(); } g.restore();
    g.fillStyle = '#c8d0dc'; g.beginPath(); g.arc(122, 104, 9, 0, 7); g.fill();
  });
  maak('zonnepaneel', 240, 160, 1400, (g, w, h) => {
    g.fillStyle = '#8a94a8'; g.fillRect(110, 80, 14, h - 80);
    g.fillStyle = '#1c3a8a'; g.beginPath(); g.moveTo(10, 90); g.lineTo(50, 10); g.lineTo(230, 10); g.lineTo(200, 90); g.fill();
    g.strokeStyle = '#6a8cff'; g.lineWidth = 2; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(10 + i * 32 + 8, 90); g.lineTo(50 + i * 30, 10); g.stroke(); }
  });
  maak('kristal', 200, 200, 1500, (g, w, h) => { // zoutkristal: kubus
    g.fillStyle = '#e8f4ff'; g.beginPath(); g.moveTo(30, 70); g.lineTo(110, 30); g.lineTo(190, 70); g.lineTo(110, 110); g.fill();
    g.fillStyle = '#b8d4f0'; g.beginPath(); g.moveTo(30, 70); g.lineTo(110, 110); g.lineTo(110, h - 4); g.lineTo(30, h - 44); g.fill();
    g.fillStyle = '#d0e4f8'; g.beginPath(); g.moveTo(190, 70); g.lineTo(110, 110); g.lineTo(110, h - 4); g.lineTo(190, h - 44); g.fill();
    g.fillStyle = '#a46bf2'; [[60, 140], [140, 150], [110, 70]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); });
    g.fillStyle = '#3fcf55'; [[80, 160], [160, 130], [80, 66]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); });
  });
  maak('zoutberg', 280, 160, 1700, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(0, h); g.quadraticCurveTo(140, -40, 280, h); g.fill();
    g.fillStyle = '#dfe6f2'; g.beginPath(); g.moveTo(140, 20); g.quadraticCurveTo(240, 60, 280, h); g.lineTo(140, h); g.fill();
  });
  maak('stralingsbord', 180, 260, 2000, (g, w, h) => {
    g.fillStyle = '#9aa0a8'; g.fillRect(84, 150, 12, h - 150);
    g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(90, 6); g.lineTo(176, 156); g.lineTo(4, 156); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(90, 104, 8, 0, 7); g.fill();
    for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 3; g.beginPath(); g.moveTo(90, 104); g.arc(90, 104, 34, a - 0.5, a + 0.5); g.fill(); }
  });
  maak('koeltoren', 300, 380, 7800, (g, w, h) => {
    g.fillStyle = verloop(g, 30, 0, 270, 0, ['#9aa0a8', '#e6ecf5', '#9aa0a8']);
    g.beginPath(); g.moveTo(40, h); g.quadraticCurveTo(110, 220, 70, 90); g.lineTo(230, 90); g.quadraticCurveTo(190, 220, 260, h); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)'; [[120, 60, 40], [170, 50, 46], [150, 20, 36]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  });
  maak('geiger', 180, 240, 1700, (g, w, h) => {
    g.fillStyle = '#9aa0a8'; g.fillRect(84, 150, 12, h - 150);
    g.fillStyle = '#ffd23f'; rr(g, 10, 10, 160, 140, 12); g.fill();
    g.fillStyle = '#1a1a1a'; rr(g, 26, 26, 128, 60, 6); g.fill();
    g.strokeStyle = '#5dff8f'; g.lineWidth = 4; g.beginPath(); g.moveTo(40, 70); g.lineTo(80, 70); g.lineTo(140, 40); g.stroke();
    g.font = '700 22px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.fillText('Geiger', 90, 116);
  });
  maak('observatorium', 280, 280, 4200, (g, w, h) => {
    g.fillStyle = '#d8dde6'; g.fillRect(50, 140, 180, h - 140);
    g.fillStyle = verloop(g, 50, 0, 230, 0, ['#9aa0a8', '#f2f4f8', '#9aa0a8']); g.beginPath(); g.arc(140, 142, 92, Math.PI, 0); g.fill();
    g.fillStyle = '#1a1a2a'; g.fillRect(120, 52, 34, 90);
    g.fillStyle = '#ffe9a0'; g.fillRect(90, 190, 20, 26); g.fillRect(170, 190, 20, 26);
  });
  maak('raket', 160, 480, 8600, (g, w, h) => {
    g.fillStyle = verloop(g, 40, 0, 120, 0, ['#c0c6d2', '#ffffff', '#c0c6d2']); g.beginPath(); g.moveTo(80, 10); g.quadraticCurveTo(124, 80, 116, h - 70); g.lineTo(44, h - 70); g.quadraticCurveTo(36, 80, 80, 10); g.fill();
    g.fillStyle = '#e02a2a'; g.beginPath(); g.moveTo(44, h - 140); g.lineTo(8, h - 40); g.lineTo(44, h - 70); g.fill(); g.beginPath(); g.moveTo(116, h - 140); g.lineTo(152, h - 40); g.lineTo(116, h - 70); g.fill();
    g.fillStyle = '#3ee8ff'; g.beginPath(); g.arc(80, 140, 16, 0, 7); g.fill();
    g.fillStyle = '#5a5a62'; g.fillRect(56, h - 70, 48, 30); g.fillStyle = '#3a3a44'; g.fillRect(30, h - 40, 100, 40);
  });
  maak('telescoop', 200, 260, 2000, (g, w, h) => {
    g.strokeStyle = '#8a94a8'; g.lineWidth = 8; g.beginPath(); g.moveTo(100, 150); g.lineTo(50, h); g.moveTo(100, 150); g.lineTo(150, h); g.moveTo(100, 150); g.lineTo(100, h); g.stroke();
    g.save(); g.translate(100, 140); g.rotate(-0.6); g.fillStyle = verloop(g, 0, -20, 0, 20, ['#ffffff', '#c0c6d2']); rr(g, -80, -20, 170, 40, 10); g.fill(); g.fillStyle = '#3a3a44'; g.fillRect(84, -22, 14, 44); g.restore();
  });
  maak('paal', 40, 200, 900, (g, w, h) => { // bermpaal met reflector
    g.fillStyle = '#f4f4f0'; g.fillRect(12, 10, 16, h - 10); g.fillStyle = '#1a1a1a'; g.fillRect(12, 34, 16, 20); g.fillStyle = '#ff5a2a'; g.fillRect(15, 38, 10, 12);
  });
  maak('reling', 120, 100, 520, (g, w, h) => { // brugleuning
    g.fillStyle = '#d8dde6'; g.fillRect(0, 10, w, 12); g.fillRect(0, 50, w, 8); g.fillStyle = '#8a94a8'; g.fillRect(8, 10, 10, h - 10); g.fillRect(w - 18, 10, 10, h - 10);
  });
  maak('vraagbord', 160, 240, 1900, (g, w, h) => {
    g.fillStyle = '#9aa0a8'; g.fillRect(74, 140, 12, h - 140);
    g.fillStyle = '#ffe14d'; rr(g, 10, 10, 140, 130, 14); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 8; g.stroke();
    g.font = '700 96px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 80, 80);
  });
  maak('vlagman', 140, 320, 1900, (g, w, h) => { // vlagzwaaier in labjas
    g.fillStyle = '#2a2a3a'; g.fillRect(52, 220, 14, h - 220); g.fillRect(74, 220, 14, h - 220);
    g.fillStyle = '#f4f4f4'; rr(g, 40, 110, 60, 120, 10); g.fill();
    g.fillStyle = '#e8b48c'; g.beginPath(); g.arc(70, 90, 20, 0, 7); g.fill(); g.fillStyle = '#3a2416'; g.beginPath(); g.arc(70, 84, 20, Math.PI, 0); g.fill();
    g.fillStyle = 'rgba(160,220,255,.8)'; g.fillRect(58, 86, 24, 8); // veiligheidsbril
  });
}

/* ================= ACHTERGRONDEN (horizon per etappe) ================= */
const ACHTER = {};
function achtergrond(nr) {
  if (ACHTER[nr]) return ACHTER[nr];
  const E = D.ETAPPES[nr], k = 3, bw = 640 * k, bh = 90 * k;
  const ver = document.createElement('canvas'), dichtbij = document.createElement('canvas');
  ver.width = dichtbij.width = bw; ver.height = dichtbij.height = bh;
  const a = ver.getContext('2d'), b = dichtbij.getContext('2d'), R = rng(nr * 31);
  const golf = (g, kleur, basis, amp, freq, ruis) => { g.fillStyle = kleur; g.beginPath(); g.moveTo(0, bh);
    for (let x = 0; x <= bw; x += 6) { const y = bh - basis - amp * (Math.sin(x / bw * Math.PI * 2 * freq) * 0.5 + 0.5) - Math.sin(x / bw * Math.PI * 2 * freq * 3.1) * amp * ruis; g.lineTo(x, y); } g.lineTo(bw, bh); g.fill(); };
  switch (E.achtergrond) {
    case 'zee':
      a.fillStyle = '#1a6ac8'; a.fillRect(0, bh - 20 * k, bw, 20 * k); a.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 60; i++) a.fillRect(R() * bw, bh - R() * 18 * k, 14 * k * R(), 2);
      golf(a, '#5a8ab8', 18 * k, 14 * k, 2, 0.2);
      b.fillStyle = '#e8d08a'; b.fillRect(0, bh - 4 * k, bw, 4 * k); break;
    case 'heuvels': golf(a, '#6a9a8a', 10 * k, 40 * k, 3, 0.15); golf(b, '#3f8a46', 0, 26 * k, 5, 0.2); break;
    case 'bergen':
      golf(a, '#6a72a8', 0, 70 * k, 4, 0.35); a.fillStyle = '#f2f4ff';
      for (let x = 0; x < bw; x += 6) { const y = bh - 70 * k * (Math.sin(x / bw * Math.PI * 8) * 0.5 + 0.5) - Math.sin(x / bw * Math.PI * 24.8) * 70 * k * 0.35; if (y < bh - 55 * k) a.fillRect(x, y, 6, 8 * k); }
      golf(b, '#4a7a5a', 0, 22 * k, 6, 0.25); break;
    case 'mesas':
      a.fillStyle = '#c0582a'; for (let i = 0; i < 9; i++) { const x = R() * bw, w = (40 + R() * 80) * k, hh = (25 + R() * 35) * k; a.fillRect(x, bh - hh, w, hh); a.fillStyle = '#d87a3a'; a.fillRect(x, bh - hh, w, 6 * k); a.fillStyle = '#c0582a'; }
      golf(b, '#c89a5a', 0, 10 * k, 7, 0.2); break;
    case 'kliffen': golf(a, '#7a6a5a', 0, 80 * k, 3, 0.5); golf(b, '#5a4a3a', 0, 34 * k, 9, 0.4); break;
    case 'stad':
      for (let x = 0; x < bw;) { const w = (14 + R() * 30) * k, hh = (20 + R() * 60) * k; a.fillStyle = E.lucht[0] === '#3a2a7a' ? '#1e1a3a' : '#7a7ab0'; a.fillRect(x, bh - hh, w - 2 * k, hh);
        a.fillStyle = '#ffe9a0'; for (let y = bh - hh + 6 * k; y < bh - 4 * k; y += 8 * k) for (let xx = x + 3 * k; xx < x + w - 6 * k; xx += 7 * k) if (R() < 0.45) a.fillRect(xx, y, 3 * k, 3 * k); x += w; }
      golf(b, '#3a5a46', 0, 12 * k, 8, 0.2); break;
    case 'meer': a.fillStyle = '#3a8ae0'; a.fillRect(0, bh - 14 * k, bw, 14 * k); golf(a, '#6a8ac8', 14 * k, 50 * k, 3, 0.3); golf(b, '#3f8a46', 0, 10 * k, 6, 0.2); break;
    case 'zoutbergen': golf(a, '#d8e0ee', 0, 50 * k, 3, 0.3); golf(b, '#f4f6fa', 0, 16 * k, 6, 0.2); break;
    case 'koeltorens':
      golf(a, '#8a8a7a', 0, 20 * k, 2, 0.2);
      for (let i = 0; i < 6; i++) { const x = R() * bw, s = (0.6 + R() * 0.5) * k; a.fillStyle = '#c8ccd4'; a.beginPath(); a.moveTo(x - 24 * s, bh - 12 * k); a.quadraticCurveTo(x - 10 * s, bh - 40 * s, x - 14 * s, bh - 70 * s); a.lineTo(x + 14 * s, bh - 70 * s); a.quadraticCurveTo(x + 10 * s, bh - 40 * s, x + 24 * s, bh - 12 * k); a.fill();
        a.fillStyle = 'rgba(255,255,255,.8)'; a.beginPath(); a.arc(x, bh - 80 * s, 14 * s, 0, 7); a.arc(x + 12 * s, bh - 92 * s, 16 * s, 0, 7); a.fill(); }
      golf(b, '#8a8a5a', 0, 10 * k, 6, 0.2); break;
    case 'ruimte':
      a.fillStyle = '#ffffff'; for (let i = 0; i < 260; i++) { const s = R() < 0.1 ? 2 * k : k; a.fillRect(R() * bw, R() * bh * 0.9, s, s); }
      a.fillStyle = '#f2f0e0'; a.beginPath(); a.arc(bw * 0.2, 28 * k, 16 * k, 0, 7); a.fill(); a.fillStyle = '#d8d4c0'; a.beginPath(); a.arc(bw * 0.2 - 5 * k, 24 * k, 4 * k, 0, 7); a.fill();
      a.fillStyle = '#e8a05a'; a.beginPath(); a.arc(bw * 0.7, 36 * k, 10 * k, 0, 7); a.fill(); a.strokeStyle = '#f2d0a0'; a.lineWidth = 2 * k; a.beginPath(); a.ellipse(bw * 0.7, 36 * k, 18 * k, 4 * k, -0.3, 0, 7); a.stroke();
      golf(b, '#1a1a3a', 0, 18 * k, 5, 0.3); break;
  }
  return (ACHTER[nr] = { ver, dichtbij, k });
}

/* ================= TEKENEN ================= */
function project(p, camX, camY, camZ) {
  p.camera.x = -camX; p.camera.y = p.world.y - camY; p.camera.z = p.world.z - camZ;
  p.screen.scale = CAMD / p.camera.z;
  p.screen.x = W / 2 + p.screen.scale * p.camera.x * W / 2;
  p.screen.y = HOR - p.screen.scale * p.camera.y * H / 2;
  p.screen.w = p.screen.scale * ROADW * W / 2;
}
function poly(g, x1, y1, x2, y2, x3, y3, x4, y4, k) { g.fillStyle = k; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.lineTo(x4, y4); g.closePath(); g.fill(); }
function wegStuk(g, seg, x1, y1, w1, x2, y2, w2) {
  const d = seg.donker ? 1 : 0, r1 = w1 / 6, r2 = w2 / 6;
  if (!isRetro()) y1 += 1;
  poly(g, x1 - w1 - r1, y1, x1 - w1, y1, x2 - w2, y2, x2 - w2 - r2, y2, kleur('berm', d));
  poly(g, x1 + w1 + r1, y1, x1 + w1, y1, x2 + w2, y2, x2 + w2 + r2, y2, kleur('berm', d));
  poly(g, x1 - w1, y1, x1 + w1, y1, x2 + w2, y2, x2 - w2, y2, kleur('weg', d));
  if (!d) { const l1 = w1 / 40, l2 = w2 / 40, lane1 = w1 * 2 / 3, lane2 = w2 * 2 / 3;
    for (let ln = 1; ln < 3; ln++) poly(g, x1 - w1 + lane1 * ln - l1, y1, x1 - w1 + lane1 * ln + l1, y1, x2 - w2 + lane2 * ln + l2, y2, x2 - w2 + lane2 * ln - l2, y2, '#f4f4f0'); }
}
function lucht(g) {
  const retro = isRetro(), boven = kleur('lucht', 0), onder = kleur('lucht', 1);
  if (retro) { const banden = 12; for (let i = 0; i < banden; i++) { g.fillStyle = mengHex(boven, onder, i / (banden - 1)); g.fillRect(0, Math.floor(i * HOR / banden), W, Math.ceil(HOR / banden) + 1); } }
  else { g.fillStyle = verloop(g, 0, 0, 0, HOR, [boven, onder]); g.fillRect(0, 0, W, HOR + 2); }
  const nacht = D.ETAPPES[run.etappe].nacht;
  if (!nacht) { // zon
    const zx = W * 0.72 - (achtergrondX * 0.15 % W), zy = 30;
    if (!retro) { const gr = g.createRadialGradient(zx, zy, 4, zx, zy, 50); gr.addColorStop(0, 'rgba(255,250,200,.9)'); gr.addColorStop(1, 'rgba(255,240,180,0)'); g.fillStyle = gr; g.fillRect(zx - 50, zy - 50, 100, 100); }
    g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(((zx % W) + W) % W, zy, 9, 0, 7); g.fill();
  }
}
function horizon(g, nr, alpha) {
  const A = achtergrond(nr), bw = 640, bh = 90, y0 = HOR - bh + 6 + Math.max(-8, Math.min(8, -playerY / 400));
  [[A.ver, achtergrondX * 0.5], [A.dichtbij, achtergrondX]].forEach(([c, off], i) => {
    g.globalAlpha = alpha * (isRetro() ? 1 : (i === 0 ? 0.66 : 0.88));
    const x = -(((off % bw) + bw) % bw);
    g.drawImage(c, x, y0, bw, bh); g.drawImage(c, x + bw, y0, bw, bh);
  });
  g.globalAlpha = 1;
}
function tekenWereld(g) {
  const retro = isRetro();
  g.imageSmoothingEnabled = !retro;
  lucht(g);
  if (run.kleurT < 1 && run.etOud) horizon(g, run.etOud, 1 - run.kleurT);
  horizon(g, run.etappe, run.kleurT < 1 ? run.kleurT : 1);
  // grond tot de horizon
  g.fillStyle = kleur('grond', 0); g.fillRect(0, HOR, W, H - HOR);
  if (!segs.length) return;
  const base = vindSeg(pos), bp = (pos % SEG) / SEG, ps = vindSeg(pos + PLAYERZ), pp = ((pos + PLAYERZ) % SEG) / SEG;
  playerY = ps.p1.world.y + (ps.p2.world.y - ps.p1.world.y) * pp;
  let maxy = H, x = 0, dx = -(base.curve * bp);
  const afstand = retro ? 140 : 220;
  for (let n = 0; n < afstand; n++) {
    const seg = segs[base.i + n]; if (!seg) break;
    seg.vorig = n;
    project(seg.p1, playerX * ROADW - x, playerY + CAMH, pos);
    project(seg.p2, playerX * ROADW - x - dx, playerY + CAMH, pos);
    x += dx; dx += seg.curve;
    seg.clip = maxy;
    if (seg.p1.camera.z <= CAMD || seg.p2.screen.y >= seg.p1.screen.y || seg.p2.screen.y >= maxy) continue;
    const a = seg.p1.screen, b = seg.p2.screen, d = seg.donker ? 1 : 0;
    g.fillStyle = seg.brug ? (d ? '#2a72c8' : '#3080d8') : seg.tunnel ? (d ? '#2a2a34' : '#32323e') : kleur('grond', d); g.fillRect(0, b.y, W, a.y - b.y + 1);
    for (const off of wegen(seg)) wegStuk(g, seg, a.x + a.scale * off * W / 2, a.y, a.w, b.x + b.scale * off * W / 2, b.y, b.w);
    maxy = b.y;
  }
  // sprites, auto's en bogen van achter naar voren
  for (let n = afstand - 1; n > 0; n--) {
    const seg = segs[base.i + n]; if (!seg || seg.vorig !== n) continue;
    const s = seg.p1.screen; if (seg.p1.camera.z <= CAMD) continue;
    const verschuif = splitVerschuiving(seg);
    seg.sprites.forEach(sp => {
      let off = sp.off * ROADW;
      if (sp.splitKant) off += sp.splitKant * (seg.split + (keuzeOther(seg, sp.splitKant) ? seg.uit : 0));
      off += verschuif;
      if (!retro) g.globalAlpha = 0.76;
      tekenSprite(g, SPR[sp.naam], s.scale, s.x + s.scale * off * W / 2, s.y, seg.clip);
      if (!retro) g.globalAlpha = 1;
    });
    seg.cars.forEach(c => tekenSprite(g, (!retro && MODERN_AUTO[c.soort]) || SPR[c.soort], s.scale, s.x + s.scale * (c.off * ROADW + verschuif) * W / 2, s.y, seg.clip));
    if (seg.tunnel) tekenTunnel(g, seg);
    if (!retro && seg.olifant && window.SpeelhalOlifant) {
      const beeld = window.SpeelhalOlifant.standbeeld(seg.olifant === 'start');
      const half = beeld.wereldB * s.scale * H / 4;
      const kant = seg.olifant === 'start' || seg.et % 2 === 0 ? -1 : 1;
      tekenSprite(g, beeld, s.scale, s.x + kant * (s.w * 1.18 + half), s.y, seg.clip);
    }
    if (seg.boog) tekenBoog(g, seg, seg.boog);
    if (seg.poort) tekenPoort(g, seg);
    if (seg.splitsbord) tekenSplitsbord(g, seg);
  }
}
// welke wegen (verschuiving t.o.v. het midden, in wereldeenheden) liggen op dit segment?
function splitVerschuiving(seg) { return (seg.overgang && run.beslist) ? -run.keuze * SPLITMAX : 0; }
function keuzeOther(seg, kant) { return run.beslist && kant === -run.keuze; }
function wegen(seg) {
  if (!seg.split) return [0];
  const v = splitVerschuiving(seg);
  if (!run.beslist) return [-seg.split, seg.split];
  return [run.keuze * seg.split + v, -run.keuze * (seg.split + seg.uit) + v];
}
function vindSeg(z) { return segs[Math.max(0, Math.min(segs.length - 1, Math.floor(z / SEG)))]; }
function tekenSprite(g, S, scale, x, y, clip) {
  if (!S) return;
  const h = S.wereldH * scale * H / 2, w = S.wereldB * scale * H / 2;
  if (h < 0.6 || x + w / 2 < 0 || x - w / 2 > W) return;
  const top = y - h, zicht = Math.min(h, (clip || H) - top);
  if (zicht <= 0) return;
  g.drawImage(S.c, 0, 0, S.c.width, S.c.height * zicht / h, x - w / 2, top, w, zicht);
}
function tekenTunnel(g, seg) { // elk tunnelsegment is een ring; van achter naar voren getekend vormen ze samen de tunnel
  const s = seg.p1.screen; if (s.w < 1) return;
  const wand = s.w * 1.35, hoog = 3000 * s.scale * H / 2, top = s.y - hoog, d = seg.donker;
  g.fillStyle = d ? '#1c1c24' : '#24242e';
  g.fillRect(0, 0, W, Math.max(0, top)); g.fillRect(0, top, Math.max(0, s.x - wand), s.y - top); g.fillRect(s.x + wand, top, W, s.y - top);
  if (seg.i % 8 === 0 && hoog > 2) { g.fillStyle = '#ffe9a0'; g.fillRect(s.x - s.w * 0.3, top, s.w * 0.6, Math.max(1, hoog * 0.03)); }
  if (seg.i % 4 === 0) { g.fillStyle = '#ffb020'; g.fillRect(s.x - wand, s.y - hoog * 0.35, Math.max(1, s.w * 0.04), hoog * 0.06); g.fillRect(s.x + wand, s.y - hoog * 0.35, Math.max(1, s.w * 0.04), hoog * 0.06); }
}
function tekenBoog(g, seg, soort) {
  const s = seg.p1.screen, w = s.w * 1.15, hoog = 2600 * s.scale * H / 2, x = s.x;
  if (w < 3 || s.y > seg.clip + hoog) return;
  const paal = Math.max(1, w * 0.05);
  g.fillStyle = '#2a2a30'; g.fillRect(x - w - paal, s.y - hoog, paal, hoog); g.fillRect(x + w, s.y - hoog, paal, hoog);
  const bh = hoog * 0.22;
  g.fillStyle = soort === 'finish' ? '#ffffff' : soort === 'start' ? '#1a1a1a' : '#2a6ae0';
  g.fillRect(x - w - paal, s.y - hoog, w * 2 + paal * 2, bh);
  if (soort === 'finish' || soort === 'start') { const n = 16, cw = (w * 2 + paal * 2) / n; g.fillStyle = soort === 'finish' ? '#1a1a1a' : '#ffffff'; for (let i = 0; i < n; i++) for (let r = 0; r < 2; r++) if ((i + r) % 2) g.fillRect(x - w - paal + i * cw, s.y - hoog + r * bh / 2, cw, bh / 2); }
  if (bh > 5 && soort !== 'finish' && soort !== 'start') { g.font = '700 ' + Math.floor(bh * 0.7) + 'px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CHECKPOINT', x, s.y - hoog + bh / 2); }
  if (soort === 'start' && bh > 4) { g.fillStyle = '#e02a2a'; g.fillRect(x - w * 0.4, s.y - hoog + bh, w * 0.8, bh * 0.8); g.font = '700 ' + Math.floor(bh * 0.6) + 'px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('START', x, s.y - hoog + bh * 1.4); }
  if (soort === 'finish' && bh > 4) { g.fillStyle = '#e02a2a'; g.fillRect(x - w * 0.4, s.y - hoog + bh, w * 0.8, bh * 0.8); g.font = '700 ' + Math.floor(bh * 0.6) + 'px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FINISH', x, s.y - hoog + bh * 1.4); }
}
const LETTERS = ['A', 'B', 'C'], PANEELKLEUR = ['#2f3d7a', '#2f3d7a', '#2f3d7a'];   // alle banen even opvallend: de kleur verraadt niets
function tekenPoort(g, seg) {
  if (!run.leren) return;
  const s = seg.p1.screen, w = s.w, hoog = 2300 * s.scale * H / 2, x = s.x;
  if (w < 3) return;
  const paal = Math.max(1, w * 0.04);
  g.fillStyle = '#c8ccd4'; g.fillRect(x - w - paal, s.y - hoog, paal, hoog); g.fillRect(x + w, s.y - hoog, paal, hoog);
  const ph = hoog * 0.3, lane = w * 2 / 3, v = seg.poort.vraag;
  for (let i = 0; i < 3; i++) {
    const px = x - w + i * lane;
    g.fillStyle = v && v.uitslag != null ? (i === v.goed ? '#2fbf4a' : (i === v.gekozen ? '#6a6a72' : PANEELKLEUR[i])) : PANEELKLEUR[i];
    g.fillRect(px + lane * 0.04, s.y - hoog, lane * 0.92, ph);
    g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(0.5, ph * 0.05); g.strokeRect(px + lane * 0.04, s.y - hoog, lane * 0.92, ph);
    if (ph > 4) { g.font = '700 ' + Math.floor(ph * 0.7) + 'px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(LETTERS[i], px + lane / 2, s.y - hoog + ph / 2); }
  }
  if (v && v.uitslag == null) {   // jouw baan: dikke gele rand en een pijl eronder
    const x2 = relX(), baan = x2 < -1 / 3 ? 0 : x2 > 1 / 3 ? 2 : 1, bx = x - w + baan * lane;
    g.strokeStyle = '#ffe14d'; g.lineWidth = Math.max(1, ph * 0.14); g.strokeRect(bx + lane * 0.04, s.y - hoog, lane * 0.92, ph);
    g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(bx + lane / 2, s.y - hoog + ph * 1.5); g.lineTo(bx + lane / 2 - ph * 0.3, s.y - hoog + ph * 1.1); g.lineTo(bx + lane / 2 + ph * 0.3, s.y - hoog + ph * 1.1); g.fill();
  }
}
function tekenSplitsbord(g, seg) {
  const s = seg.p1.screen, sc = s.scale; if (s.w < 3) return;
  const h = 2200 * sc * H / 2, bw = 2000 * sc * H / 2, x = s.x + sc * splitVerschuiving(seg) * W / 2;
  g.fillStyle = '#5a5a62'; g.fillRect(x - bw * 0.02, s.y - h * 0.5, bw * 0.04, h * 0.5);
  const top = s.y - h;
  [[-1, seg.splitsbord.links], [1, seg.splitsbord.rechts]].forEach(([k, nr]) => {
    const bx = x + k * bw * 0.52 - bw / 2;
    g.fillStyle = '#1f7a3a'; g.fillRect(bx, top, bw, h * 0.5); g.strokeStyle = '#fff'; g.lineWidth = Math.max(0.5, h * 0.015); g.strokeRect(bx, top, bw, h * 0.5);
    if (h > 18) {
      const E = D.ETAPPES[nr];
      g.font = '700 ' + Math.floor(h * 0.1) + 'px "Atkinson Hyperlegible", sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText((k < 0 ? '◀ ' : '') + E.naam + (k > 0 ? ' ▶' : ''), bx + bw / 2, top + h * 0.16);
      g.font = '400 ' + Math.floor(h * 0.07) + 'px "Atkinson Hyperlegible", sans-serif'; g.fillText(E.uitleg, bx + bw / 2, top + h * 0.3);
      g.fillText(k < 0 ? 'makkelijker' : 'moeilijker', bx + bw / 2, top + h * 0.42);
    }
  });
}

/* ---------- de eigen auto ---------- */
function tekenAuto(g) {
  const breed = 104, hoog = breed * 170 / 320;
  let x = W / 2, y = H - 4, rot = 0;
  const stand = stuurStand < -0.3 ? 'links' : stuurStand > 0.3 ? 'rechts' : 'recht';
  if (crash) { const p = crash.t / crash.duur; y -= Math.sin(Math.min(1, p) * Math.PI) * 50; rot = p * Math.PI * 2 * (crash.kant || 1); x += crash.kant * p * 30; }
  else if (speed > 0 && !zacht()) y -= (Math.sin(T * 30) > 0.6 ? 1 : 0) * (offroad() ? 2 : 1);
  const naam = 'auto_' + stand;
  const S = isRetro() ? SPR[naam] : MODERN_AUTO[naam];
  if (crash) { // de twee laboranten vliegen met wapperende labjassen uit de cabrio en landen naast de weg
    const p = Math.min(1, crash.t / (crash.duur * 0.8));
    [[-1, '#3a2416', false], [1, '#f2cc5c', true]].forEach(([k, haar, lang]) => {
      const fx = W / 2 + k * p * 70 + crash.kant * p * 20, fy = H - 20 - Math.sin(p * Math.PI) * 80;
      g.save(); g.translate(fx, fy); g.rotate(k * p * Math.PI * 2); g.scale(0.9, 0.9);
      figuurtje(g, 0, 20, haar, lang, Math.sin(crash.t * 14) * 0.5 + 0.5);
      g.restore();
    });
  }
  g.save(); g.translate(x, y); g.rotate(rot);
  g.drawImage(S.c, -breed / 2, -hoog, breed, hoog);
  if (!isRetro() && !crash) { // achterlichten gloeien bij remmen
    const rem = keys.rem;
    if (rem) { [-38, 38].forEach(dx => { const gr = g.createRadialGradient(dx, -hoog * 0.47, 1, dx, -hoog * 0.47, 22); gr.addColorStop(0, 'rgba(255,80,60,.9)'); gr.addColorStop(1, 'rgba(255,40,20,0)'); g.fillStyle = gr; g.fillRect(dx - 22, -hoog * 0.47 - 22, 44, 44); }); }
  }
  g.restore();
}

/* ---------- deeltjes (stof, rook) ---------- */
function stof(x, y, k) { if (zacht() && deeltjes.length > 20) return; deeltjes.push({ x, y, vx: (Math.random() - 0.5) * 40, vy: -10 - Math.random() * 20, t: 0, l: 0.5 + Math.random() * 0.4, k }); }
function tekenDeeltjes(g, dt) {
  deeltjes.forEach(d => { d.t += dt; d.x += d.vx * dt; d.y += d.vy * dt; });
  deeltjes = deeltjes.filter(d => d.t < d.l);
  deeltjes.forEach(d => { g.globalAlpha = 1 - d.t / d.l; g.fillStyle = d.k; g.beginPath(); g.arc(d.x, d.y, 2 + d.t * 8, 0, 7); g.fill(); });
  g.globalAlpha = 1;
}

/* ================= SPEL-LOGICA ================= */
function offroad() { return Math.abs(relX()) > 1; }
function relX() { // positie t.o.v. het midden van de weg waar je op rijdt (in weg-breedtes)
  const seg = vindSeg(pos + PLAYERZ);
  if (seg.split && !run.beslist) { const wx = playerX * ROADW, c = wx < 0 ? -seg.split : seg.split; return (wx - c) / ROADW; }
  if (seg.split && run.beslist) { const wx = playerX * ROADW, c = run.keuze * seg.split - run.keuze * SPLITMAX; return (wx - c) / ROADW; }
  return playerX;
}
function update(dt) {
  T += dt;
  if (!run) return;
  if (scherm === 'eindscene') { eind.t += dt; return; }
  if (scherm !== 'spel' && scherm !== 'demo' && scherm !== 'aftellen') return;
  const pseg = vindSeg(pos + PLAYERZ), sp = speed / MAXV;
  // kleuren van de nieuwe etappe langzaam inmengen
  if (run.kleurT < 1) run.kleurT = Math.min(1, run.kleurT + dt / 2.5);
  if (scherm === 'aftellen') { run.aftel -= dt; if (run.aftel <= 0) { scherm = 'spel'; meld('Start! Rijden maar.'); toon('START!', '#5dff8f', 1.2); } return; }

  // besturing
  let links = keys.links, rechts = keys.rechts, gas = keys.gas || run.autogas || (run.vinger && vinger.aan), rem = keys.rem;
  if (scherm === 'demo') { // automaat voor het titelscherm
    const doel = -pseg.curve * 0.12 + (pseg.cars.length ? 0.5 : 0); links = playerX > doel + 0.08; rechts = playerX < doel - 0.08; gas = true; rem = false;
  }
  if (crash) {
    crash.t += dt; speed = Math.max(0, speed - MAXV * dt * 1.2);
    if (crash.t >= crash.duur) { crash = null; speed = 0; playerX -= relX(); } // terug naar het midden van de weg waar je op reed (ook bij een splitsing)
  } else {
    const draai = dt * 2.4 * Math.max(0.25, sp);
    if (run.vinger && vinger.aan && !links && !rechts) { playerX += draai * vinger.stuur; stuurStand += (vinger.stuur - stuurStand) * Math.min(1, dt * 10); }
    else if (links) { playerX -= draai; stuurStand = Math.max(-1, stuurStand - dt * 6); }
    else if (rechts) { playerX += draai; stuurStand = Math.min(1, stuurStand + dt * 6); }
    else stuurStand *= Math.max(0, 1 - dt * 8);
    let slip = 1;
    if (Math.abs(pseg.curve) > 3.2 && sp > 0.8) { // te hard de bocht in: de banden piepen en je glijdt naar buiten
      slip = 1.7; run.slipT = (run.slipT || 0) + dt;
      if (Math.random() < 0.5) stof(W / 2 + (Math.random() < 0.5 ? -40 : 40), H - 10, 'rgba(230,230,230,.8)');
      if (run.slipT > 0.25) { run.slipT = 0; sfx.piepband(); }
    }
    playerX -= dt * 2 * sp * pseg.curve * 0.32 * slip;   // middelpuntvliedende kracht in de bocht
    const lowGear = sp < 0.45;
    if (rem) speed -= MAXV * 0.9 * dt;
    else if (run.hand) { // versnelling met de hand: LOW trekt snel op maar haalt geen topsnelheid, HIGH andersom
      if (gas) speed += (run.hoog ? (sp < 0.4 ? MAXV / 14 : MAXV / 6.5) : MAXV / 3.2) * dt;
      else speed -= MAXV / 5 * dt;
      if (!run.hoog && speed > MAXV * 0.55) speed -= MAXV / 2 * dt;
    }
    else if (gas) speed += (lowGear ? MAXV / 3.2 : MAXV / 6.5) * dt;
    else speed -= MAXV / 5 * dt;
    if (offroad()) {
      if (speed > MAXV / 4) speed -= MAXV / (run.genade > 0 ? 3.2 : 1.6) * dt;
      if (speed > MAXV * 0.15 && Math.random() < 0.6) stof(W / 2 + (Math.random() - 0.5) * 90, H - 8, kleur('grond', 1));
      // botsing met decor
      const vooruit = vindSeg(pos + PLAYERZ);
      for (const s of vooruit.sprites) {
        const S = SPR[s.naam]; if (!S || s.zacht) continue;
        let off = s.off * ROADW; if (s.splitKant) off += s.splitKant * (vooruit.split + (keuzeOther(vooruit, s.splitKant) ? vooruit.uit : 0)); off += splitVerschuiving(vooruit);
        if (Math.abs(playerX * ROADW - off) < S.wereldB * 0.35 + 300) { botsDecor(); break; }
      }
    }
    if (pseg.tunnel && Math.abs(relX()) > 1.25) { playerX -= Math.sign(relX()) * 0.15; speed *= 0.7; sfx.bots(); if (!zacht()) schud = 0.2; }
    if (pseg.split && !run.beslist) { // het middenstuk tussen de twee wegen
      const wx = playerX * ROADW; if (Math.abs(wx) < 700 && speed > MAXV * 0.2) { /* bord in het midden */ if (vindSeg(pos + PLAYERZ).splitsbord) botsDecor(); }
    }
  }
  speed = Math.max(0, Math.min(MAXV, speed));
  playerX = Math.max(-4.5, Math.min(4.5, playerX));
  // verkeer
  verkeerStap(dt);
  // positie
  const oudSeg = vindSeg(pos + PLAYERZ).i;
  pos += speed * dt;
  if (pos + PLAYERZ >= (segs.length - 2) * SEG) pos = (segs.length - 2) * SEG - PLAYERZ;
  achtergrondX += pseg.curve * sp * dt * 60 * 0.6;
  if (run.beslist) opruimenOvergang();
  const nieuwSeg = vindSeg(pos + PLAYERZ).i;
  for (let i = oudSeg + 1; i <= nieuwSeg; i++) gebeurtenissen(segs[i]);
  if (scherm === 'demo') { if (pos > (segs.length - 600) * SEG) nieuweRun(true), scherm = 'demo'; return; }
  // tijd en score
  if (!run.finish) { if (!run.tijdrit) run.tijd -= dt; run.lap += dt; run.genade = Math.max(0, (run.genade || 0) - dt); }
  run.score += Math.round(speed * dt * 0.025);
  if (run.vraag && run.vraag.uitslag != null) { run.vraag.na -= dt; if (run.vraag.na <= 0) run.vraag = null; }
  if (run.finish) toon('TIJDBONUS +' + Math.round(run.bonusTel || 0), '#5dff8f', 0.2, 1);
  if (run.tijd <= 0 && !run.finish) { run.tijd = 0; if (speed < 50) tijdOp(); else speed -= MAXV / 2 * dt; }
  berichten.forEach(b => b.t -= dt); berichten = berichten.filter(b => b.t > 0);
  if (botsT > 0) botsT -= dt;
  if (run.finish) {
    playerX *= 1 - dt * 2; speed = Math.max(0, speed - MAXV * 0.4 * dt);
    if (run.tijd > 0) { const over = Math.min(run.tijd, dt * 25); run.tijd -= over; run.score += Math.round(over * 2000); run.bonusTel = (run.bonusTel || 0) + over * 2000; if (Math.random() < 0.3) toonAan(1600, 1600, 0.03, 0.02, 'square'); }
    else if (speed < 30) startEinde();
  }
  geluidMotor();
}
function botsDecor() {
  if (crash) return;
  if (speed > MAXV * 0.3 && !(run.genade > 0)) { crash = { t: 0, duur: 2.2, kant: playerX < 0 ? 1 : -1 }; sfx.crash(); meld('Gecrasht! Even opnieuw starten.'); if (!zacht()) schud = 0.5; }
  else { speed = 0; playerX -= Math.sign(relX()) * 0.08; sfx.bots(); } // langzaam tegen iets aan: duw terug naar de weg
}
let schud = 0;
function verkeerStap(dt) {
  verkeer.forEach(c => {
    c.wissel -= dt;
    if (c.wissel <= 0) { c.wissel = 3 + Math.random() * 6; const mog = [-0.66, 0, 0.66].filter(x => Math.abs(x - c.off) < 0.7 && Math.abs(x - c.off) > 0.1); c.doel = mog[Math.floor(Math.random() * mog.length)]; }
    if (c.doel != null) { const st = dt * 0.5; c.off += Math.max(-st, Math.min(st, c.doel - c.off)); if (Math.abs(c.doel - c.off) < 0.01) c.doel = null; }
    const oud = vindSeg(c.z); c.z += c.v * dt;
    const nieuw = vindSeg(c.z);
    if (nieuw.overgang || nieuw.i >= segs.length - 3) { c.weg = true; }
    if (oud !== nieuw) { const i = oud.cars.indexOf(c); if (i >= 0) oud.cars.splice(i, 1); if (!c.weg) nieuw.cars.push(c); }
    else if (!oud.cars.includes(c) && !c.weg) oud.cars.push(c);
    // botsing met de speler
    const pz = pos + PLAYERZ;
    if (!crash && speed > c.v && Math.abs(c.z - pz) < SEG * 1.2 && Math.abs(relX() - c.off) < 0.42) {
      speed = c.v * 0.6; pos = c.z - PLAYERZ - SEG * 1.3; sfx.bots(); botsT = 0.4; if (!zacht()) schud = 0.25;
      toon('BOTSING!', '#ff8a8a', 0.8);
    }
  });
  verkeer = verkeer.filter(c => { if (c.weg) { const s = vindSeg(c.z); const i = s.cars.indexOf(c); if (i >= 0) s.cars.splice(i, 1); } return !c.weg; });
}
function gebeurtenissen(seg) {
  if (!seg) return;
  if (seg.aankondiging && scherm === 'spel') stelVraag(seg.aankondiging.poort);
  if (seg.poort && seg.poort.vraag && seg.poort.vraag.uitslag == null && scherm === 'spel') beantwoord(seg.poort);
  if (seg.boog === 'checkpoint' && scherm === 'spel') checkpoint(seg.et);
  if (seg.beslis && !run.beslist) beslis();
  if (seg.finish && scherm === 'spel' && !run.finish && run.tijdrit) return tijdritKlaar();
  if (seg.finish && scherm === 'spel' && !run.finish) { run.finish = true; run.doel = D.ETAPPES[run.etappe].doel; run.laps.push(run.lap); toon('FINISH!', '#ffe14d', 3); sfx.finish(); meld('Finish! Je hebt doel ' + run.doel + ' bereikt.'); }
}
function stelVraag(poortIdx) {
  if (!run.leren) return;
  const lijst = VR[run.etappe] || []; if (!lijst.length) return;
  run.gebruikt = run.gebruikt || {};
  let kandidaten = lijst.map((q, i) => i).filter(i => !run.gebruikt[run.etappe + '-' + i]); if (!kandidaten.length) kandidaten = lijst.map((q, i) => i);
  const qi = kandidaten[Math.floor(Math.random() * kandidaten.length)], q = lijst[qi];
  run.gebruikt[run.etappe + '-' + qi] = 1;
  const fout = q.o.map((_, i) => i).filter(i => i !== q.a).sort(() => Math.random() - 0.5).slice(0, 2);
  const opties = [q.a, ...fout].sort(() => Math.random() - 0.5);
  const v = { q, opties, goed: opties.indexOf(q.a), uitslag: null, gekozen: null, na: 0 };
  segs[poortIdx].poort.vraag = v; run.vraag = v;
  meld(`Vraag: ${q.q} Links A: ${q.o[opties[0]]}. Midden B: ${q.o[opties[1]]}. Rechts C: ${q.o[opties[2]]}.`);
  sfx.vraag();
}
function beantwoord(poort) {
  const v = poort.vraag, x = relX(), baan = x < -1 / 3 ? 0 : x > 1 / 3 ? 2 : 1;
  v.gekozen = baan; v.uitslag = baan === v.goed; v.na = 2.2;
  run.vragen.push({ q: v.q.q, goed: v.uitslag, antwoord: v.q.o[v.q.a] });
  if (v.uitslag) { run.tijd += 3; run.score += 5000; toon('GOED! +3 SEC', '#5dff8f', 1.6); sfx.goed(); meld('Goed! Drie seconden erbij.'); }
  else { run.tijd = Math.max(0.5, run.tijd - 2); toon('FOUT −2 SEC', '#ff8a8a', 1.6); sfx.fout(); meld('Fout. Het goede antwoord was: ' + v.q.o[v.q.a]); }
}
function checkpoint(nr) {
  if (nr === 1) return;
  const bonus = Math.round((102 - D.ETAPPES[nr].rij * 3) * NIVEAU[run.niveau].tijd);
  run.tijd += bonus; run.laps.push(run.lap); run.lap = 0;
  toon('EXTRA TIJD!', '#ffe14d', 2.5); toon('ETAPPE ' + D.ETAPPES[nr].rij + ': ' + D.ETAPPES[nr].naam.toUpperCase(), '#ffffff', 3, 1);
  sfx.checkpoint(); meld(`Checkpoint! ${bonus} seconden erbij. Etappe ${D.ETAPPES[nr].rij}: ${D.ETAPPES[nr].naam}.`);
}
function beslis() {
  run.keuze = relX() !== 0 && playerX < 0 ? -1 : 1;
  if (playerX < 0) run.keuze = -1; else run.keuze = 1;
  run.beslist = true;
  playerX = playerX - run.keuze * SPLITMAX / ROADW;
  const volgende = D.volgende(run.etappe, run.keuze < 0 ? 'L' : 'R');
  run.kleurOud = run.kleur; run.etOud = run.etappe;
  run.etappe = volgende; run.route.push(volgende); run.kleur = kleurenVan(volgende); run.kleurT = 0;
  bouwEtappe(volgende, D.ETAPPES[volgende].rij < 5);
  // overgangssegmenten blijven verschoven; zodra je de overgang uit bent, is alles weer gewoon
  setTimeout(() => {}, 0);
}
// na de overgang: verschuiving resetten (de overgang ligt dan achter je)
function opruimenOvergang() {
  if (!run.beslist) return;
  const seg = vindSeg(pos);
  if (!seg.overgang) { run.beslist = false; run.keuze = 0; }
}
function tijdOp() {
  if (scherm !== 'spel') return;
  const lijst = VR[run.etappe] || [];
  if (!run.herkansing && lijst.length && run.leren) { run.herkansing = true; scherm = 'herkansing'; toonHerkansing(); return; }
  gameOver();
}
function gameOver() { scherm = 'over'; sfx.over(); stopMuziek(); toonEind(false); }
const tijdTekst = t => { const m = Math.floor(t / 60), s = t % 60; return `${m}:${s.toFixed(2).padStart(5, '0').replace('.', ',')}`; };
const besteTijd = () => { const b = SH.lees ? SH.lees('outlabrun_tijdrit', null) : null; return b && b.beste ? b.beste : null; };
function tijdritKlaar() {
  run.finish = true; sfx.finish(); stopMuziek();
  const t = run.lap, oud = besteTijd(), nieuw = !oud || t < oud;
  if (nieuw && SH.bewaar) SH.bewaar('outlabrun_tijdrit', { beste: Math.round(t * 100) / 100 });
  scherm = 'over'; schermen('eind'); document.body.classList.remove('speelt');
  $('eindTitel').textContent = nieuw ? 'NIEUW RECORD!' : 'FINISH!';
  $('eindTekst').textContent = `Je tijd: ${tijdTekst(t)}.` + (oud ? (nieuw ? ` Je vorige beste was ${tijdTekst(oud)}.` : ` Je beste: ${tijdTekst(oud)} (nog ${(t - oud).toFixed(2).replace('.', ',')} s sneller).`) : ' Dit is je eerste tijd op dit apparaat.');
  $('eindRoute').textContent = 'Tijdrit: ' + D.ETAPPES[1].naam + ' (altijd dezelfde weg, zodat je eerlijk kunt vergelijken).';
  $('eindScore').textContent = 'Tip: rem vóór de bocht, niet erin. Te hard de bocht in = glijden.';
  $('eindFout').innerHTML = ''; $('eindRecord').hidden = true;
  setTimeout(() => $('opnieuw').focus(), 40);
  meld($('eindTitel').textContent + ' ' + $('eindTekst').textContent);
}
function startEinde() { if (scherm !== 'spel') return; scherm = 'eindscene'; eind = { doel: run.doel, t: 0 }; meld('Gefeliciteerd! ' + D.DOELEN[run.doel].titel + '. ' + D.DOELEN[run.doel].tekst); }

/* ---------- berichten in beeld ---------- */
function toon(tekst, kleur, duur, rij) { berichten = berichten.filter(b => (b.rij || 0) !== (rij || 0)); berichten.push({ tekst, kleur, t: duur, d: duur, rij: rij || 0 }); }
const meldEl = $('melding');
function meld(t) { if (meldEl) meldEl.textContent = t; }

/* ================= HUD (altijd scherp, op het grote canvas) ================= */
function wrap(g, t, maxW) { const w = t.split(' '), regels = []; let r = ''; w.forEach(x => { const p = r ? r + ' ' + x : x; if (g.measureText(p).width > maxW && r) { regels.push(r); r = x; } else r = p; }); if (r) regels.push(r); return regels; }
function tekenHUD(g) {
  const retro = isRetro();
  const schaduw = (t, x, y, px, k, al) => { pix(g, t, x + 0.8, y + 0.8, px, '#000', al); pix(g, t, x, y, px, k, al); };
  // tijd
  if (run.tijdrit) {
    schaduw('TIJDRIT', 10, 9, 6, '#ff5a3c', 'left'); schaduw(tijdTekst(run.lap), 10, 22, 11, '#ffe14d', 'left');
    const b = besteTijd(); if (b) schaduw('BESTE ' + tijdTekst(b), 10, 36, 5, '#b9c3dd', 'left');
  } else {
  schaduw('TIME', 10, 9, 6, '#ff5a3c', 'left');
  schaduw(String(Math.ceil(run.tijd)), 10, 24, 15, run.tijd < 10 ? '#ff5a3c' : '#ffe14d', 'left');
  }
  // score
  schaduw('SCORE', W / 2 - 30, 9, 6, '#7fe3ff', 'left'); schaduw(String(run.score).padStart(8, '0'), W / 2 - 30, 19, 7, '#ffffff', 'left');
  // lap
  const m = Math.floor(run.lap / 60), s = run.lap % 60;
  schaduw('LAP', W - 70, 9, 6, '#5dff8f', 'left'); schaduw(`${m}'${s.toFixed(2).padStart(5, '0').replace('.', '"')}`, W - 70, 19, 7, '#ffffff', 'left');
  // snelheid
  const kmh = Math.round(speed / MAXV * TOPKMH);
  schaduw(String(kmh).padStart(3, ' '), 10, H - 20, 13, '#ffe14d', 'left'); schaduw('km/h', 52, H - 18, 6, '#ffffff', 'left');
  for (let i = 0; i < 12; i++) { const aan = i < Math.round(kmh / TOPKMH * 12); g.fillStyle = aan ? (i > 9 ? '#ff4a3a' : i > 6 ? '#ffe14d' : '#5dff8f') : 'rgba(255,255,255,.15)'; g.fillRect(10 + i * 6, H - 9, 5, 4); }
  pix(g, run.hand ? (run.hoog ? 'HIGH' : 'LOW') : (speed / MAXV < 0.45 ? 'LOW' : 'HIGH'), 88, H - 8, 5, run.hand ? '#ffe14d' : '#ffffff', 'left');
  // routekaart (piramide)
  const mx = W - 58, my = H - 44;
  D.OPBOUW.forEach((rij, r) => rij.forEach((nr, p) => {
    const x = mx + (p - r / 2) * 10 + 20, y = my + r * 8, gereden = run.route.includes(nr), nu = nr === run.etappe;
    g.fillStyle = nu ? '#ffe14d' : gereden ? '#ff5a3c' : 'rgba(255,255,255,.35)'; g.fillRect(x - 3, y - 2, 6, 4);
  }));
  pix(g, 'ETAPPE ' + D.ETAPPES[run.etappe].rij, W - 38, H - 50, 5, '#ffffff', 'center');
  // berichten
  berichten.forEach(b => { const a = Math.min(1, b.t * 2); g.globalAlpha = zacht() ? 1 : a; schaduw(b.tekst, W / 2, b.rij ? 84 : 66, b.rij ? 7 : 11, b.kleur, 'center'); g.globalAlpha = 1; });
  // vraag
  if (run.vraag && scherm === 'spel') tekenVraagbox(g, run.vraag);
  if (scherm === 'aftellen') { const n = Math.ceil(run.aftel); schaduw(n > 0 ? String(n) : 'GO!', W / 2, 70, 20, n > 1 ? '#ff5a3c' : '#5dff8f', 'center'); }
}
function tekenVraagbox(g, v) {
  const x = 40, w = W - 80, pad = 4;
  g.font = '700 6.5px "Atkinson Hyperlegible", sans-serif';
  const regels = wrap(g, v.q.q, w - pad * 2);
  const h = 10 + regels.length * 8 + 3 * 9 + 4, y = 30;
  g.fillStyle = 'rgba(8,10,24,.82)'; g.fillRect(x, y, w, h); g.strokeStyle = '#ffe14d'; g.lineWidth = 0.8; g.strokeRect(x, y, w, h);
  pix(g, 'VRAAG', x + pad, y + 5, 4.5, '#ffe14d', 'left');
  regels.forEach((r, i) => tekst(g, r, x + pad, y + 13 + i * 8, 6.5, '#ffffff', '700 ', 'left'));
  const pijl = ['◀ links', '▲ midden', '▶ rechts'];
  v.opties.forEach((oi, i) => {
    const yy = y + 14 + regels.length * 8 + i * 9, kl = v.uitslag != null ? (i === v.goed ? '#5dff8f' : i === v.gekozen ? '#ff8a8a' : '#8a94a8') : '#ffffff';
    g.fillStyle = PANEELKLEUR[i]; g.fillRect(x + pad, yy - 3.5, 9, 7); tekst(g, LETTERS[i], x + pad + 4.5, yy, 6, '#fff', '700 ', 'center');
    tekst(g, v.q.o[oi], x + pad + 13, yy, 6.5, kl, '700 ', 'left');
    tekst(g, pijl[i], x + w - pad, yy, 5, '#b9c3dd', '400 ', 'right');
  });
}

/* ================= EINDSCÈNES (vijf doelen) ================= */
function figuurtje(g, x, y, haar, lang, arm) {
  g.fillStyle = '#2a2a3a'; g.fillRect(x - 4, y - 14, 3, 14); g.fillRect(x + 1, y - 14, 3, 14);
  g.fillStyle = '#f4f4f4'; g.fillRect(x - 6, y - 32, 12, 19);
  g.strokeStyle = '#f4f4f4'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 5, y - 29); g.lineTo(x - 10, y - 29 - arm * 10); g.moveTo(x + 5, y - 29); g.lineTo(x + 10, y - 29 - arm * 10); g.stroke();
  g.fillStyle = '#e8b48c'; g.beginPath(); g.arc(x, y - 37, 5, 0, 7); g.fill();
  g.fillStyle = haar; g.beginPath(); g.arc(x, y - 39, 5.5, Math.PI, 0); g.fill(); if (lang) g.fillRect(x - 5.5, y - 39, 2.5, 10), g.fillRect(x + 3, y - 39, 2.5, 10);
}
const EINDES = {
  A(g, t) { // diploma-uitreiking
    g.fillStyle = '#3a2a5a'; g.fillRect(0, 0, W, H); g.fillStyle = '#5a3a2a'; g.fillRect(0, 150, W, 74);
    g.fillStyle = '#8a1a2a'; g.fillRect(40, 10, 240, 20); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#a02030' : '#801828'; g.fillRect(i * 28, 30, 28, 120); }
    g.fillStyle = '#c8a04a'; g.fillRect(100, 120, 120, 30);
    const op = Math.min(1, t / 3);
    figuurtje(g, 140, 120, '#3a2416', false, op); figuurtje(g, 180, 120, '#f2cc5c', true, op);
    g.fillStyle = '#f4f1e2'; g.save(); g.translate(160, 70 + (1 - op) * 30); g.rotate(-0.2); g.fillRect(-20, -6, 40, 12); g.fillStyle = '#e02a2a'; g.fillRect(-3, -6, 6, 12); g.restore();
    confetti(g, t);
  },
  B(g, t) { // proefjesshow: olifantentandpasta
    g.fillStyle = '#1a1030'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2a3a'; g.fillRect(0, 160, W, 64);
    g.fillStyle = 'rgba(210,240,255,.8)'; g.beginPath(); g.moveTo(150, 100); g.lineTo(170, 100); g.lineTo(170, 120); g.lineTo(196, 160); g.lineTo(124, 160); g.lineTo(150, 120); g.fill();
    const hoogte = Math.min(140, t * 45);
    ['#ff4fd8', '#ffe14d', '#5dff8f', '#3ee8ff'].forEach((k, i) => { g.fillStyle = k; g.beginPath(); g.moveTo(152 + i * 4, 100); g.quadraticCurveTo(160 + Math.sin(t * 3 + i) * 40, 100 - hoogte, 140 + i * 12 + Math.sin(t * 2 + i) * 30, 100 - hoogte * (0.8 + i * 0.07)); g.lineWidth = 12 - i * 2; g.strokeStyle = k; g.stroke(); });
    figuurtje(g, 90, 160, '#3a2416', false, 1); figuurtje(g, 230, 160, '#f2cc5c', true, 1);
  },
  C(g, t) { // de grote uitvinding: gloeilamp
    const aan = t > 2;
    g.fillStyle = aan ? '#2a2a5a' : '#0a0a18'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2a3a'; g.fillRect(0, 170, W, 54);
    if (aan) { const gr = g.createRadialGradient(160, 80, 5, 160, 80, 140); gr.addColorStop(0, 'rgba(255,240,160,.9)'); gr.addColorStop(1, 'rgba(255,240,160,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
    g.fillStyle = aan ? '#fff6c8' : 'rgba(200,220,255,.3)'; g.beginPath(); g.arc(160, 80, 40, 0, 7); g.fill();
    g.fillStyle = '#8a94a8'; g.fillRect(142, 116, 36, 26); g.strokeStyle = aan ? '#ffb020' : '#666'; g.lineWidth = 3; g.beginPath(); g.moveTo(148, 116); g.lineTo(152, 80); g.lineTo(160, 90); g.lineTo(168, 80); g.lineTo(172, 116); g.stroke();
    figuurtje(g, 110, 170, '#3a2416', false, aan ? 1 : 0); figuurtje(g, 210, 170, '#f2cc5c', true, aan ? 1 : 0);
  },
  D(g, t) { // Nobelprijs
    g.fillStyle = '#1a2a4a'; g.fillRect(0, 0, W, H); g.fillStyle = '#3a2a1a'; g.fillRect(0, 160, W, 64);
    g.fillStyle = '#c8a04a'; g.fillRect(120, 130, 80, 30); g.fillStyle = '#a07a2a'; g.fillRect(70, 145, 50, 15); g.fillRect(200, 145, 50, 15);
    figuurtje(g, 150, 130, '#3a2416', false, 1); figuurtje(g, 172, 130, '#f2cc5c', true, 1);
    const y = Math.max(60, 20 + t * 20); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(160, y, 14, 0, 7); g.fill(); g.fillStyle = '#c8a020'; g.beginPath(); g.arc(160, y, 9, 0, 7); g.fill();
    g.strokeStyle = '#2a6ae0'; g.lineWidth = 4; g.beginPath(); g.moveTo(150, y - 12); g.lineTo(160, y - 30); g.lineTo(170, y - 12); g.stroke();
    confetti(g, t);
  },
  E(g, t) { // lancering
    g.fillStyle = verloop(g, 0, 0, 0, H, ['#05061a', '#2a1a5a']); g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) g.fillRect((i * 97) % W, (i * 53) % 150, 1, 1);
    g.fillStyle = '#2a2a3a'; g.fillRect(0, 180, W, 44);
    const op = Math.max(0, t - 2) * 30;
    const S = SPR.raket; g.drawImage(S.c, 140, 60 - op, 40, 120);
    if (t > 2) { ['#ffe14d', '#ff7a2a'].forEach((k, i) => { g.fillStyle = k; g.beginPath(); g.moveTo(150 + i * 4, 180 - op); g.lineTo(160, 200 - op + Math.random() * 20 + i * 10); g.lineTo(170 - i * 4, 180 - op); g.fill(); }); }
    figuurtje(g, 80, 180, '#3a2416', false, 1); figuurtje(g, 100, 180, '#f2cc5c', true, 1);
  }
};
function confetti(g, t) { if (zacht()) return; for (let i = 0; i < 40; i++) { g.fillStyle = ['#ff4fd8', '#ffe14d', '#5dff8f', '#3ee8ff'][i % 4]; g.fillRect((i * 53 + Math.sin(t + i) * 20) % W, (i * 31 + t * 40) % H, 3, 2); } }
function tekenEindscene(g) {
  EINDES[eind.doel](g, eind.t);
}

/* ================= HOOFDLUS ================= */
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  update(dt);
  render(dt);
  requestAnimationFrame(frame);
}
function render(dt) {
  const retro = isRetro();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!run) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height); return; }
  let g = retro ? lctx : ctx;
  if (retro) lctx.setTransform(1, 0, 0, 1, 0, 0); else ctx.setTransform(schaal, 0, 0, schaal, 0, 0);
  g.save();
  if (schud > 0 && !zacht()) { g.translate((Math.random() - 0.5) * schud * 8, (Math.random() - 0.5) * schud * 6); schud = Math.max(0, schud - dt); }
  if (scherm === 'eindscene') tekenEindscene(g);
  else {
    tekenWereld(g);
    if (!retro) { // modern: nevel bij de horizon en snelheidsstrepen
      const gr = g.createLinearGradient(0, HOR - 10, 0, HOR + 30); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.4, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, HOR - 10, W, 40);
    }
    tekenDeeltjes(g, dt);
    if (scherm !== 'demo') tekenAuto(g);
    if (!retro) { const v = g.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, W * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = v; g.fillRect(0, 0, W, H); }
  }
  g.restore();
  if (retro) { ctx.imageSmoothingEnabled = false; ctx.drawImage(laag, 0, 0, cv.width, cv.height); if (SH.instellingen.scanlines !== false) { ctx.fillStyle = 'rgba(0,0,0,.16)'; const st = cv.height / H; for (let y = 0; y < H; y++) ctx.fillRect(0, Math.floor(y * st + st * 0.6), cv.width, Math.max(1, Math.floor(st * 0.3))); } }
  ctx.setTransform(schaal, 0, 0, schaal, 0, 0);
  if (scherm === 'eindscene') tekenEindTekst(ctx);
  else if (scherm !== 'demo' && scherm !== 'menu' && scherm !== 'radio') tekenHUD(ctx);
  else if (scherm === 'demo') { pix(ctx, 'OUTLABRUN', W / 2 + 1, 41, 18, '#000'); pix(ctx, 'OUTLABRUN', W / 2, 40, 18, '#ffe14d'); }
}
function tekenEindTekst(g) {
  const d = D.DOELEN[eind.doel];
  const sch = (t, x, y, px, k) => { pix(g, t, x + 0.8, y + 0.8, px, '#000'); pix(g, t, x, y, px, k); };
  sch('GEFELICITEERD!', W / 2, 18, 12, '#ffe14d');
  sch('DOEL ' + eind.doel + ': ' + d.titel.toUpperCase(), W / 2, 34, 6, '#ffffff');
  g.font = '700 7px "Atkinson Hyperlegible", sans-serif'; const r = wrap(g, d.tekst, W - 60);
  g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(24, H - 14 - r.length * 9, W - 48, r.length * 9 + 8);
  r.forEach((x, i) => tekst(g, x, W / 2, H - 9 - (r.length - i) * 9 + 4, 7, '#ffffff', '700 ', 'center'));
  if (eind.t > 9 && !eind.klaar) { eind.klaar = true; stopMuziek(); toonEind(true); }
}

/* ================= GELUID EN MUZIEK (zelf gecomponeerd, met de Web Audio API) ================= */
let ac = null, master = null, motorOsc = null, motorGain = null;
function audio() {
  if (!SH.instellingen.geluid) return null;
  try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.22; const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; master.connect(comp); comp.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); } catch (e) { return null; }
  return ac;
}
function toonAan(f1, f2, dur, vol, type, wanneer) {
  const a = audio(); if (!a) return;
  const t = wanneer || a.currentTime, o = a.createOscillator(), g = a.createGain();
  o.type = type || 'square'; o.frequency.setValueAtTime(f1, t); if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}
function ruis(dur, vol, freq, wanneer, type) {
  const a = audio(); if (!a) return;
  const t = wanneer || a.currentTime, n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = buf; f.type = type || 'bandpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t);
}
const sfx = {
  crash: () => { ruis(0.8, 0.5, 300, null, 'lowpass'); toonAan(200, 40, 0.6, 0.15, 'sawtooth'); },
  bots: () => { ruis(0.25, 0.3, 900); toonAan(600, 300, 0.15, 0.06, 'square'); },
  goed: () => { toonAan(880, 880, 0.1, 0.08, 'square'); setTimeout(() => toonAan(1320, 1320, 0.18, 0.08, 'square'), 100); },
  fout: () => toonAan(300, 150, 0.35, 0.08, 'square'),
  vraag: () => { toonAan(660, 660, 0.08, 0.05, 'triangle'); setTimeout(() => toonAan(660, 660, 0.08, 0.05, 'triangle'), 140); },
  checkpoint: () => [0, 120, 240, 360].forEach((d, i) => setTimeout(() => toonAan([523, 659, 784, 1047][i], [523, 659, 784, 1047][i], 0.2, 0.08, 'square'), d)),
  finish: () => [0, 150, 300, 450, 600].forEach((d, i) => setTimeout(() => toonAan([523, 659, 784, 1047, 1319][i], [523, 659, 784, 1047, 1319][i], 0.3, 0.08, 'square'), d)),
  over: () => [0, 200, 400].forEach((d, i) => setTimeout(() => toonAan([392, 330, 262][i], [392, 330, 262][i], 0.4, 0.08, 'square'), d)),
  piepband: () => { ruis(0.25, 0.05, 2600); toonAan(1400, 1150, 0.2, 0.015, 'sawtooth'); },
  piep: (hoog) => toonAan(hoog ? 1046 : 523, hoog ? 1046 : 523, hoog ? 0.5 : 0.2, 0.08, 'square')
};
function geluidMotor() {
  const a = audio();
  if (!a || scherm !== 'spel') { if (motorGain) motorGain.gain.value = 0; return; }
  if (!motorOsc) { motorOsc = a.createOscillator(); motorOsc.type = 'sawtooth'; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; motorGain = a.createGain(); motorGain.gain.value = 0; motorOsc.connect(f); f.connect(motorGain); motorGain.connect(master); motorOsc.start(); }
  const sp = speed / MAXV, low = sp < 0.45;
  motorOsc.frequency.value = 40 + (low ? sp / 0.45 : (sp - 0.45) / 0.55) * 90 + (low ? 0 : 30);
  motorGain.gain.value = 0.025 + sp * 0.03;
}
// Twee eigen nummers in de stijl van arcade-fusion uit de jaren 80, speciaal voor Outlabrun geschreven.
// Een maat = 16 zestienden. akk: [[stap, grondtoon (midi), soort]], mel: [[stap, duur, midi]].
const AK = { maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], d7: [0, 4, 7, 10], m9: [0, 3, 7, 10, 14], maj9: [0, 4, 7, 11, 14], d9: [0, 4, 7, 10, 14], sus: [0, 5, 7, 10], six: [0, 4, 7, 9], maj: [0, 4, 7], d7s9: [0, 4, 7, 10, 15] };
const M = (akk, mel, extra) => Object.assign({ akk, mel }, extra || {});
const MUZIEK = {
  valentie: { bpm: 152, lead: 'pan', bas: 'latin', drum: 'samba', stabs: [0, 3, 6, 10, 14], vorm: ['intro', 'A', 'B', 'A', 'B'], delen: {
    intro: [M([[0, 46, 'maj9']], [], { hits: 1 }), M([[0, 48, 'd9']], [], { hits: 1 }), M([[0, 46, 'maj9']], [], { hits: 1 }),
      M([[0, 48, 'sus']], [[0, 2, 72], [3, 2, 72], [6, 2, 74], [10, 6, 77]], { hits: 1, koper: 1 })],
    A: [M([[0, 41, 'maj7']], [[0, 3, 72], [3, 1, 74], [4, 2, 76], [6, 2, 77], [8, 1, 76], [9, 1, 74], [10, 4, 72], [14, 2, 69]]),
      M([[0, 43, 'm7'], [8, 48, 'd7']], [[0, 2, 70], [2, 2, 72], [4, 4, 74], [8, 2, 72], [10, 2, 70], [12, 2, 67], [14, 2, 72]]),
      M([[0, 45, 'm7'], [8, 38, 'm7']], [[0, 6, 76], [6, 2, 74], [8, 2, 72], [10, 2, 74], [12, 3, 77], [15, 1, 79]]),
      M([[0, 43, 'm7'], [8, 48, 'd9']], [[0, 4, 81], [4, 2, 79], [6, 2, 77], [8, 4, 76], [12, 2, 74], [14, 2, 72]]),
      M([[0, 41, 'maj7']], [[0, 2, 69], [2, 2, 72], [4, 2, 76], [6, 4, 79], [10, 2, 77], [12, 2, 76], [14, 2, 77]]),
      M([[0, 46, 'maj7']], [[0, 4, 81], [4, 2, 79], [6, 2, 77], [8, 2, 74], [10, 2, 77], [12, 4, 81]]),
      M([[0, 45, 'm7'], [8, 38, 'd7']], [[0, 3, 84], [3, 1, 81], [4, 2, 79], [6, 2, 78], [8, 4, 76], [12, 2, 78], [14, 2, 81]]),
      M([[0, 43, 'm7'], [8, 48, 'sus']], [[0, 8, 79], [8, 2, 77], [10, 2, 79], [12, 4, 72]], { koper: 1 })],
    B: [M([[0, 46, 'maj7']], [[0, 3, 77], [3, 3, 81], [6, 4, 84], [10, 2, 81], [12, 4, 79]], { koper: 1 }),
      M([[0, 48, 'd9']], [[0, 3, 76], [3, 3, 79], [6, 4, 84], [10, 2, 79], [12, 4, 76]], { koper: 1 }),
      M([[0, 45, 'm7']], [[0, 3, 76], [3, 3, 79], [6, 4, 84], [10, 2, 81], [12, 2, 79], [14, 2, 76]], { koper: 1 }),
      M([[0, 38, 'm9']], [[0, 8, 77], [8, 2, 74], [10, 2, 76], [12, 4, 77]]),
      M([[0, 43, 'm7']], [[0, 3, 74], [3, 3, 77], [6, 4, 82], [10, 2, 81], [12, 4, 79]], { koper: 1 }),
      M([[0, 48, 'd7']], [[0, 3, 76], [3, 3, 79], [6, 2, 82], [8, 2, 81], [10, 2, 79], [12, 2, 76], [14, 2, 72]]),
      M([[0, 41, 'maj9']], [[0, 12, 77], [12, 2, 76], [14, 2, 77]]),
      M([[0, 48, 'd7']], [[0, 1, 79], [1, 1, 77], [2, 1, 76], [3, 1, 74], [4, 1, 72], [5, 1, 70], [6, 1, 69], [7, 1, 67], [8, 2, 72], [10, 2, 76], [12, 2, 79], [14, 2, 82]], { fill: 1 })] } },
  lichtsnelheid: { bpm: 140, lead: 'koper', bas: 'drive', drum: 'rock', stabs: [0, 6, 10], vorm: ['intro', 'A', 'B', 'A', 'B'], delen: {
    intro: [M([[0, 45, 'm9']], [], { hits: 1 }), M([[0, 45, 'm9']], [], { hits: 1 }),
      M([[0, 41, 'maj7']], [[0, 4, 69], [4, 4, 72], [8, 4, 76], [12, 4, 79]], { hits: 1 }),
      M([[0, 40, 'd7s9']], [[0, 4, 80], [4, 4, 83], [8, 4, 86], [12, 4, 88]], { hits: 1, fill: 1 })],
    A: [M([[0, 45, 'm9']], [[0, 2, 76], [2, 2, 79], [4, 2, 81], [6, 6, 79], [12, 2, 76], [14, 2, 74]]),
      M([[0, 45, 'm9']], [[0, 3, 76], [3, 1, 74], [4, 4, 72], [8, 2, 71], [10, 2, 72], [12, 4, 74]]),
      M([[0, 41, 'maj7']], [[0, 2, 72], [2, 2, 76], [4, 2, 77], [6, 6, 76], [12, 2, 72], [14, 2, 69]]),
      M([[0, 43, 'six']], [[0, 4, 71], [4, 2, 74], [6, 2, 76], [8, 8, 74]]),
      M([[0, 45, 'm9']], [[0, 2, 76], [2, 2, 79], [4, 2, 81], [6, 2, 84], [8, 4, 83], [12, 2, 81], [14, 2, 79]]),
      M([[0, 45, 'm9']], [[0, 6, 81], [6, 2, 79], [8, 2, 76], [10, 2, 79], [12, 4, 81]]),
      M([[0, 38, 'm9']], [[0, 3, 77], [3, 3, 76], [6, 2, 74], [8, 4, 72], [12, 2, 74], [14, 2, 77]]),
      M([[0, 40, 'd7s9']], [[0, 4, 80], [4, 4, 76], [8, 2, 74], [10, 2, 71], [12, 4, 68]], { fill: 1 })],
    B: [M([[0, 41, 'maj7']], [[0, 6, 81], [6, 2, 79], [8, 2, 77], [10, 2, 76], [12, 4, 77]], { koper: 1 }),
      M([[0, 43, 'maj']], [[0, 6, 79], [6, 2, 74], [8, 4, 79], [12, 4, 83]], { koper: 1 }),
      M([[0, 40, 'm7']], [[0, 6, 84], [6, 2, 83], [8, 2, 79], [10, 2, 76], [12, 4, 79]], { koper: 1 }),
      M([[0, 45, 'm7']], [[0, 10, 81], [10, 2, 79], [12, 2, 76], [14, 2, 72]]),
      M([[0, 38, 'm7']], [[0, 6, 77], [6, 2, 76], [8, 2, 74], [10, 2, 72], [12, 4, 74]], { koper: 1 }),
      M([[0, 43, 'maj']], [[0, 4, 79], [4, 4, 83], [8, 4, 86], [12, 4, 83]], { koper: 1 }),
      M([[0, 48, 'maj9']], [[0, 12, 84], [12, 2, 83], [14, 2, 79]]),
      M([[0, 40, 'd7']], [[0, 2, 80], [2, 2, 83], [4, 2, 86], [6, 2, 88], [8, 8, 83]], { fill: 1 })] } }
};
const BASPATROON = {
  latin: [[0, 3, 0], [3, 1, 7], [4, 2, 12], [6, 2, 7], [8, 3, 0], [11, 1, 7], [12, 2, 12], [14, 2, 10]],
  drive: [[0, 1, 0], [2, 1, 12], [3, 1, 0], [4, 1, 0], [6, 1, 12], [7, 1, 0], [8, 1, 0], [10, 1, 12], [11, 1, 0], [12, 1, 0], [14, 1, 7], [15, 1, 10]] };
const mf = m => 440 * Math.pow(2, (m - 69) / 12);
let muziek = null, mus = null, galm = null, echo = null;
function muziekBus() {
  if (mus) return mus;
  mus = ac.createGain(); mus.gain.value = 1.6; mus.connect(master);
  galm = ac.createConvolver(); const n = Math.floor(ac.sampleRate * 1.8), b = ac.createBuffer(2, n, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
  galm.buffer = b; const gg = ac.createGain(); gg.gain.value = 0.22; galm.connect(gg); gg.connect(mus);
  echo = ac.createDelay(); const fb = ac.createGain(), eg = ac.createGain(); fb.gain.value = 0.28; eg.gain.value = 0.18; echo.connect(fb); fb.connect(echo); echo.connect(eg); eg.connect(mus);
  return mus;
}
function hul(g, t, a, d, s, r, dur, top) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(top, t + a); g.gain.linearRampToValueAtTime(top * s, t + a + d); g.gain.setValueAtTime(top * s, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + r); }
function os(type, f, t, stop, doel, det) { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; if (det) o.detune.value = det; o.connect(doel); o.start(t); o.stop(stop); return o; }
function naar(node, droog, nat, ech) { const a = ac.createGain(); a.gain.value = droog; node.connect(a); a.connect(mus); if (nat) { const b = ac.createGain(); b.gain.value = nat; node.connect(b); b.connect(galm); } if (ech) { const c = ac.createGain(); c.gain.value = ech; node.connect(c); c.connect(echo); } }
const KLANK = {
  pan(m, t, dur, v) { const g = ac.createGain(); naar(g, 1, 0.6, 1); hul(g, t, 0.004, 0.12, 0.35, 0.25, Math.min(dur, 0.35), v);
    [[1, 1], [2, 0.35], [3.92, 0.18]].forEach(([r, a]) => { const gg = ac.createGain(); gg.gain.value = a; gg.connect(g); os('sine', mf(m) * r, t, t + dur + 0.4, gg); }); },
  koper(m, t, dur, v) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 2; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(3200, t + 0.06); f.frequency.linearRampToValueAtTime(1800, t + 0.25);
    const g = ac.createGain(); f.connect(g); naar(g, 1, 0.5, 0.6); hul(g, t, 0.03, 0.1, 0.75, 0.12, dur, v);
    os('sawtooth', mf(m), t, t + dur + 0.2, f, -7); os('sawtooth', mf(m), t, t + dur + 0.2, f, 7); },
  bas(m, t, dur, v) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 6; f.frequency.setValueAtTime(2400, t); f.frequency.exponentialRampToValueAtTime(300, t + 0.15);
    const g = ac.createGain(); f.connect(g); naar(g, 1, 0.05); hul(g, t, 0.003, 0.08, 0.55, 0.05, dur, v); os('sawtooth', mf(m), t, t + dur + 0.1, f); os('square', mf(m - 12), t, t + dur + 0.1, f); },
  stab(ms, t, v) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(4000, t); f.frequency.exponentialRampToValueAtTime(900, t + 0.18);
    const g = ac.createGain(); f.connect(g); naar(g, 1, 0.7); hul(g, t, 0.004, 0.1, 0.25, 0.1, 0.16, v); ms.forEach(m => { os('sawtooth', mf(m), t, t + 0.4, f, -5); os('square', mf(m), t, t + 0.4, f, 5); }); },
  pad(ms, t, dur, v) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100; const g = ac.createGain(); f.connect(g); naar(g, 0.8, 0.9); hul(g, t, 0.15, 0.2, 0.8, 0.3, dur, v);
    ms.forEach(m => { os('triangle', mf(m), t, t + dur + 0.4, f, -6); os('sawtooth', mf(m), t, t + dur + 0.4, f, 6); }); },
  ruis(t, dur, v, ft, fr, nat) { const n = Math.floor(ac.sampleRate * dur), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(); s.buffer = b; const f = ac.createBiquadFilter(); f.type = ft; f.frequency.value = fr; const g = ac.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); naar(g, 1, nat || 0.15); s.start(t); },
  kick(t, v) { const g = ac.createGain(); naar(g, 1, 0); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); const o = os('sine', 150, t, t + 0.32, g); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); },
  snare(t, v) { KLANK.ruis(t, 0.18, v, 'bandpass', 1900, 0.5); const g = ac.createGain(); naar(g, 1, 0.3); g.gain.setValueAtTime(v * 0.6, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); os('triangle', 190, t, t + 0.12, g); },
  hat(t, v, open) { KLANK.ruis(t, open ? 0.22 : 0.04, v, 'highpass', 8000, 0.05); },
  bel(t, v, hoog) { const g = ac.createGain(); naar(g, 1, 0.2); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12); os('square', hoog ? 800 : 540, t, t + 0.14, g); os('square', hoog ? 1190 : 800, t, t + 0.14, g); },
  tom(t, v, f) { const g = ac.createGain(); naar(g, 1, 0.3); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); const o = os('sine', f, t, t + 0.27, g); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.2); }
};
function akkoordOp(m, i) { let a = m.akk[0]; m.akk.forEach(x => { if (x[0] <= i) a = x; }); return a; }
function planStap(s, t, mi, i) {
  const K = KLANK, { m, d } = s._maten[mi], st = 60 / s.bpm / 4, [, w, soort] = akkoordOp(m, i), noten = AK[soort].map(x => w + 12 + x);
  m.akk.forEach(([p]) => { if (p === i) { const tot = (m.akk.find(x => x[0] > p) || [16])[0]; K.pad(noten.map(x => x + 12), t, (tot - p) * st * 0.95, 0.022); } });
  BASPATROON[s.bas].forEach(([p, du, int]) => { if (p === i) K.bas(w - 12 + int, t, du * st * 0.85, s.bas === 'drive' ? 0.16 : 0.2); });
  if (s.stabs.includes(i)) K.stab(noten.map(x => x + 12), t, m.hits ? 0.07 : 0.035);
  m.mel.forEach(([p, du, n]) => { if (p === i) { const dur = du * st * 0.95;
    if (s.lead === 'pan') { K.pan(n, t, dur, 0.16); if (m.koper) K.koper(n - 12, t, dur, 0.05); }
    else { K.koper(n, t, dur, 0.075); if (m.koper) K.pan(n + 12, t, Math.min(dur, 0.2), 0.05); } } });
  if (m.fill && i >= 12) { K.tom(t, 0.35, [220, 180, 150, 120][i - 12]); if (i === 12) K.snare(t, 0.25); return; }
  if (s.drum === 'samba') {
    if (i === 0 || i === 8) K.kick(t, 0.8); if (i === 6 || i === 14) K.kick(t, 0.45);
    if (i === 4 || i === 12) K.snare(t, 0.3);
    if ([0, 3, 6, 10, 12].includes(i)) K.bel(t, 0.05, i % 2 === 0); K.hat(t, i % 4 === 2 ? 0.08 : 0.04, i === 14);
  } else { if (i === 0 || i === 8 || i === 10) K.kick(t, 0.85); if (i === 4 || i === 12) K.snare(t, 0.38); K.hat(t, i % 2 ? 0.035 : 0.075, i === 6 || i === 14); }
  if (s._maten[mi].i === 0 && i === 0 && d !== 'intro') K.ruis(t, 1.4, 0.1, 'highpass', 6000, 0.6);
}
function speelMuziek(id) {
  stopMuziek();
  const a = audio(); if (!a || !MUZIEK[id]) return;
  muziekBus();
  const s = MUZIEK[id]; if (!s._maten) { s._maten = []; s.vorm.forEach(d => s.delen[d].forEach((m, i) => s._maten.push({ d, i, m }))); }
  muziek = { s, volgende: a.currentTime + 0.08, maat: 0, stap: 0, timer: null };
  muziek.timer = setInterval(() => {
    const a2 = audio(); if (!a2 || !muziek) return;
    const st = 60 / s.bpm / 4;
    while (muziek.volgende < a2.currentTime + 0.12) {
      planStap(s, muziek.volgende, muziek.maat, muziek.stap);
      muziek.volgende += st;
      if (++muziek.stap === 16) { muziek.stap = 0; if (++muziek.maat >= s._maten.length) muziek.maat = s.delen.intro.length; }
    }
  }, 25);
}
function stopMuziek() { if (muziek) { clearInterval(muziek.timer); muziek = null; } }

/* ================= MENU'S EN INVOER ================= */
function schermen(id) { ['menu', 'radio', 'pauze', 'herkansingScherm', 'eind'].forEach(x => { const el = $(x); if (el) el.hidden = x !== id; }); }
function toonMenu() { scherm = 'demo'; nieuweRun(true); scherm = 'demo'; schermen('menu'); document.body.classList.remove('speelt'); vulRecords(); setTimeout(() => $('speel') && $('speel').focus(), 50); }
function vulRecords() {
  const rt = $('recordTijdrit'), b = besteTijd(); if (rt) rt.innerHTML = b ? `<caption>Op dit apparaat</caption><tr><td>Beste tijdrit</td><td>${tijdTekst(b)}</td></tr>` : '';
  const t = $('records'); if (!t) return;
  const r = SH.ranglijst('outlabrun');
  t.innerHTML = r.length ? '<caption>Records op dit apparaat</caption>' + r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '<caption>Nog geen records</caption>';
}
let gekozenZender = 'valentie';
function toonRadio() {
  schermen('radio'); scherm = 'radio';
  const rij = $('zenders'); rij.innerHTML = '';
  D.ZENDERS.forEach(z => {
    const b = document.createElement('button'); b.className = 'keuze'; b.dataset.zender = z.id; b.setAttribute('aria-pressed', String(z.id === gekozenZender));
    b.innerHTML = `<span class="titel">${z.titel}</span><small>${z.sfeer}</small>`;
    b.onclick = () => { gekozenZender = z.id; rij.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); speelMuziek(z.id); };
    rij.appendChild(b);
  });
  zetGeluidKnop();
  if (SH.instellingen.geluid) speelMuziek(gekozenZender);
  setTimeout(() => rij.querySelector('[aria-pressed="true"]').focus(), 50);
}
function zetGeluidKnop() { const b = $('geluid'); if (b) { b.setAttribute('aria-pressed', String(!!SH.instellingen.geluid)); b.textContent = SH.instellingen.geluid ? 'Geluid: aan' : 'Geluid: uit'; } }
function startRace(tijdrit) {
  schermen(null); nieuweRun(false, tijdrit === true);
  if (!SH.instellingen.geluid) stopMuziek(); else if (!muziek) speelMuziek(gekozenZender);
  segs[3].sprites.push({ naam: 'vlagman', off: -1.4 });
  scherm = 'aftellen'; run.aftel = run.tijdrit ? 1.6 : 3.2; document.body.classList.add('speelt'); SH.groot();
  const stap = run.tijdrit ? 500 : 1000;
  [3, 2, 1].forEach((n, i) => setTimeout(() => { if (scherm === 'aftellen') sfx.piep(false); }, i * stap + 200));
  setTimeout(() => { if (scherm === 'spel') sfx.piep(true); }, stap * 3 + 250);
  meld(run.vinger ? 'Drie, twee, één... Houd je vinger op het scherm voor gas en schuif naar links of rechts om te sturen.' : 'Drie, twee, één... Stuur met de pijltjes. Pijltje omhoog is gas, omlaag is remmen. Spatie schakelt tussen LOW en HIGH.');
  toonVersnelling();
  $('info').innerHTML = run.tijdrit ? '<b>TIJDRIT</b>Rijd zo snel mogelijk naar de finish. Na de start eerst een lang recht stuk.' : run.leren ? '<b>OUTLABRUN</b>Stuur door de baan met het goede antwoord. Links afslaan = makkelijker, rechts = moeilijker.' : '<b>OUTLABRUN</b>Vrij racen, zonder vragen. Links afslaan = rustiger, rechts = pittiger.';
  cv.focus();
}
function pauze(aan) {
  if (aan && scherm === 'spel') { scherm = 'pauze'; schermen('pauze'); stopMuziek(); setTimeout(() => $('verder').focus(), 30); }
  else if (!aan && scherm === 'pauze') { schermen(null); scherm = 'spel'; if (SH.instellingen.geluid) speelMuziek(gekozenZender); cv.focus(); }
}
function toonHerkansing() {
  schermen('herkansingScherm'); stopMuziek();
  const lijst = VR[run.etappe], q = lijst[Math.floor(Math.random() * lijst.length)];
  $('hkVraag').textContent = q.q; $('hkUitleg').textContent = '';
  const box = $('hkAntwoorden'); box.innerHTML = '';
  q.o.forEach((o, i) => { const b = document.createElement('button'); b.textContent = o; b.onclick = () => {
    box.querySelectorAll('button').forEach(x => x.disabled = true);
    const goed = i === q.a;
    $('hkUitleg').innerHTML = (goed ? '<b class="goed">✓ Goed!</b> Je krijgt 20 seconden extra.' : `<b class="fout">✗ Helaas.</b> Het goede antwoord is: ${q.o[q.a]}.`) + (q.u ? ' ' + q.u : '');
    const verder = document.createElement('button'); verder.className = 'groot'; verder.textContent = goed ? 'VERDER RIJDEN ▶' : 'NAAR DE UITSLAG';
    verder.onclick = () => { if (goed) { run.tijd = 20; schermen(null); scherm = 'spel'; speed = Math.max(speed, MAXV * 0.2); if (SH.instellingen.geluid) speelMuziek(gekozenZender); cv.focus(); } else gameOver(); };
    box.appendChild(verder); verder.focus();
  }; box.appendChild(b); });
  setTimeout(() => box.querySelector('button').focus(), 30);
}
function toonEind(gehaald) {
  scherm = 'over'; schermen('eind'); document.body.classList.remove('speelt');
  const goed = run.vragen.filter(v => v.goed).length;
  if (gehaald) run.score += 100000;
  $('eindTitel').textContent = gehaald ? 'GEFELICITEERD!' : 'GAME OVER';
  $('eindTekst').textContent = gehaald ? `Je bereikte doel ${run.doel}: ${D.DOELEN[run.doel].titel}.` : 'De tijd is op.';
  $('eindRoute').textContent = 'Jouw route: ' + run.route.map(n => D.ETAPPES[n].naam).join(' → ');
  $('eindScore').textContent = `Score: ${run.score.toLocaleString('nl-NL')} · Vragen goed: ${goed} van ${run.vragen.length}`;
  const fout = run.vragen.filter(v => !v.goed);
  $('eindFout').innerHTML = fout.length ? '<b>Om nog eens te bekijken:</b><ul>' + fout.slice(0, 5).map(v => `<li>${v.q} <i>Goed antwoord: ${v.antwoord}</i></li>`).join('') + '</ul>' : '';
  const rec = SH.isRecord('outlabrun', run.score);
  $('eindRecord').hidden = !rec;
  if (rec) setTimeout(() => $('letters').focus(), 40); else setTimeout(() => $('opnieuw').focus(), 40);
  meld($('eindTitel').textContent + '. ' + $('eindTekst').textContent + ' ' + $('eindScore').textContent);
}

function schakel() { if (!run || scherm !== 'spel') return; run.hand = true; run.hoog = !run.hoog; sfx.bots && toonAan(run.hoog ? 300 : 200, run.hoog ? 420 : 140, 0.08, 0.05, 'square'); meld(run.hoog ? 'Versnelling HIGH' : 'Versnelling LOW'); toonVersnelling(); }
function toonVersnelling() {
  const knop = document.querySelector('[data-knop=versnelling]');
  if (!knop) return;
  knop.textContent = run.hoog ? 'HIGH' : 'LOW';
  knop.setAttribute('aria-label', run.hoog ? 'HIGH, schakel naar LOW' : 'LOW, schakel naar HIGH');
}
/* sturen met je vinger: tik en houd vast = gas, schuif naar links of rechts = sturen (zoals een stuur) */
const vinger = { aan: false, x0: 0, stuur: 0, id: null };
cv.addEventListener('pointerdown', e => { if (!run || !run.vinger || scherm !== 'spel' && scherm !== 'aftellen') return; vinger.aan = true; vinger.id = e.pointerId; vinger.x0 = e.clientX; vinger.stuur = 0; try { cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
cv.addEventListener('pointermove', e => { if (!vinger.aan || e.pointerId !== vinger.id) return; const b = cv.getBoundingClientRect().width; vinger.stuur = Math.max(-1, Math.min(1, (e.clientX - vinger.x0) / (b * 0.15))); });
['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, e => { if (e.pointerId === vinger.id) { vinger.aan = false; vinger.stuur = 0; } }));
const TOETS = { arrowleft: 'links', a: 'links', arrowright: 'rechts', d: 'rechts', arrowup: 'gas', w: 'gas', arrowdown: 'rem', s: 'rem' };
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (TOETS[k] && (scherm === 'spel' || scherm === 'aftellen')) { keys[TOETS[k]] = true; e.preventDefault(); }
  if ((k === ' ' || k === 'shift') && scherm === 'spel') { if (!e.repeat) schakel(); e.preventDefault(); }
  if ((k === 'p' || k === 'escape') && scherm === 'spel') { pauze(true); e.preventDefault(); }
  else if ((k === 'escape') && scherm === 'pauze') pauze(false);
  if (scherm === 'eindscene' && (k === 'enter' || k === ' ')) { eind.t = 99; }
});
window.addEventListener('keyup', e => { const k = TOETS[e.key.toLowerCase()]; if (k) keys[k] = false; });
window.addEventListener('blur', () => { Object.keys(keys).forEach(k => keys[k] = false); pauze(true); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pauze(true); });
document.querySelectorAll('[data-knop]').forEach(b => {
  const k = b.dataset.knop;
  const aan = e => { e.preventDefault(); if (k === 'pauze') { pauze(true); return; } if (k === 'versnelling') { schakel(); return; } keys[k] = true; b.classList.add('in'); };
  const uit = () => { keys[k] = false; b.classList.remove('in'); };
  b.addEventListener('pointerdown', aan); b.addEventListener('pointerup', uit); b.addEventListener('pointerleave', uit); b.addEventListener('pointercancel', uit);
  b.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.stopPropagation();
    if (!e.repeat) aan(e);
    else e.preventDefault();
  });
  b.addEventListener('keyup', uit);
});
cv.addEventListener('pointerdown', () => { if (scherm === 'eindscene') eind.t = 99; });

/* menuknoppen */
function wissel(id, aanAf) { const b = $(id); if (!b) return; b.onclick = () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(v)); if (aanAf) aanAf(v); }; }
const bewaarOpties = () => { try { SH.bewaar('outlabrun_opties', { leren: optie('leren'), vinger: optie('vinger'), niveau: niveauKeuze() }); } catch (x) {} };
const zetNiveau = n => document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === n)));
document.querySelectorAll('[data-niveau]').forEach(b => { b.onclick = () => { zetNiveau(b.dataset.niveau); bewaarOpties(); }; }); wissel('autogas', v => SH.bewaar && SH.bewaar('outlabrun_autogas', v)); wissel('leren', bewaarOpties); wissel('vinger', v => { document.body.classList.toggle('vinger', v); bewaarOpties(); });
(function () { const o = SH.lees ? SH.lees('outlabrun_opties', null) : null; const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  const zet = (id, v) => { const b = $(id); if (b) b.setAttribute('aria-pressed', String(v)); };
  zet('leren', o ? o.leren !== false : false); zet('vinger', o ? !!o.vinger : touch); zetNiveau(o && o.niveau ? o.niveau : 'normaal');
  document.body.classList.toggle('vinger', optie('vinger')); })();
document.querySelectorAll('[data-look]').forEach(b => {
  const zet = () => document.querySelectorAll('[data-look]').forEach(x => x.setAttribute('aria-pressed', String((x.dataset.look === 'retro') === isRetro())));
  b.onclick = () => { SH.zet('look', b.dataset.look); zet(); }; zet();
});
$('start').onclick = () => { audio(); toonRadio(); };
$('speel').onclick = () => { audio(); startRace(true); };
$('rijden').onclick = () => startRace(false);
$('geluid').onclick = () => { SH.zet('geluid', !SH.instellingen.geluid); zetGeluidKnop(); if (SH.instellingen.geluid) speelMuziek(gekozenZender); else stopMuziek(); };
$('verder').onclick = () => pauze(false);
$('stoppen').onclick = () => { stopMuziek(); toonMenu(); };
$('opnieuw').onclick = () => { if (run && run.tijdrit) { startRace(true); return; } schermen(null); toonRadio(); };
window.addEventListener('keydown', e => { if ((e.key === 'r' || e.key === 'R') && scherm === 'over' && document.activeElement !== $('letters')) $('opnieuw').click(); });
$('naarMenu').onclick = toonMenu;
$('bewaar').onclick = () => { SH.voegToe('outlabrun', $('letters').value, run.score); $('eindRecord').hidden = true; vulRecords(); $('opnieuw').focus(); };
$('letters').addEventListener('keydown', e => { if (e.key === 'Enter') $('bewaar').click(); });

// automatisch gas standaard aan op een aanraakscherm
(function () { const b = $('autogas'); const opgeslagen = SH.lees ? SH.lees('outlabrun_autogas', null) : null; const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches; b.setAttribute('aria-pressed', String(opgeslagen == null ? touch : opgeslagen)); })();

/* start */
const spriteLettertype = '700 16px "Atkinson Hyperlegible"';
const wachtOpSpriteLettertype = document.fonts && !document.fonts.check(spriteLettertype);
maakSprites();
maakModerneVoertuigen();
maat();
SH.draaiScherm();
toonMenu();
requestAnimationFrame(frame);
if (document.fonts) document.fonts.ready.then(() => {
  // Teken de letters in de sprites opnieuw zodra het spellettertype beschikbaar is.
  if (wachtOpSpriteLettertype && document.fonts.check(spriteLettertype)) maakSprites();
  maat();
});

window.__olrGameOver = () => gameOver();
// testhaak (alleen voor geautomatiseerde controles)
window.__olr = { relX: () => relX(), bouw: nr => { const i = bouwEtappe(nr, true); run.etappe = nr; run.kleur = kleurenVan(nr); run.kleurT = 1; return i; }, crash: () => { speed = MAXV; crash = { t: 0, duur: 2.2, kant: 1 }; }, get scherm() { return scherm; }, get run() { return run; }, get pos() { return pos; }, set pos(v) { pos = v; }, get speed() { return speed; }, set speed(v) { speed = v; },
  get playerX() { return playerX; }, set playerX(v) { playerX = v; }, keys, segs: () => segs, startRace, toonRadio, update, render, zetScherm: v => { scherm = v; }, eind: () => eind };
})();
