/* Mierenlab – simulatie (geen DOM). Eigen werk, geïnspireerd op SimAnt (Maxis, 1991). */
'use strict';
const ML = (() => {
const fauna=typeof DIEREN!=='undefined'?DIEREN:require('./dieren.js');
const KAARTEN = typeof GEBIEDEN !== 'undefined' ? GEBIEDEN : require('./gebieden.js');
const SW = 80, SH = 56;          // oppervlak in cellen
const NW = 64, NH = 40;          // nest in cellen
const ZWART = 0, ROOD = 1;
const KASTE = { w: { hp: 10, dmg: 1, sp: 0.30 }, s: { hp: 28, dmg: 3, sp: 0.26 } };
const NAAM = ['zwart', 'rood'];

// --- toeval met zaadje (zodat opslaan/laden voorspelbaar blijft) ---
let seed = 1;
function rnd() { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const rr = (a, b) => a + rnd() * (b - a);
const ri = (a, b) => Math.floor(rr(a, b + 1));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const d2 = (ax, ay, bx, by) => (ax - bx) ** 2 + (ay - by) ** 2;

let broedDeel = null; // een actieve wereldkaart kan een tactische geboorte als voortplanter indelen
let S = null;              // de spelstand
const listeners = [];      // berichten naar de UI
function bericht(t, soort) { S.msgs.push({ t: S.t, tekst: t, soort: soort || 'info' }); if (S.msgs.length > 40) S.msgs.shift(); listeners.forEach((f) => f(t, soort)); }
const geluiden = [];
function geluid(n) { geluiden.push(n); }

// ------------------------------------------------------------ nieuw spel
function nieuwSpel(opties) {
  opties = opties || {};
  invoer.dx=invoer.dy=0; invoer.doel=null;
  seed = opties.seed || ((Date.now() & 0x7fffffff) | 1);
  const moeilijk = opties.niveau ?? 1;
  S = {
    versie: 1, sandbox: opties.sandbox === true, eetDrempel: 35, gebied: Number.isInteger(opties.gebied) ? opties.gebied : null, t: 0, niveau: moeilijk, msgs: [], afgelopen: null, nextId: 1,
    opp: { rots: new Uint8Array(SW * SH), voer: new Uint16Array(SW * SH), gras: new Uint8Array(SW * SH),
      spoor: [new Float32Array(SW * SH), new Float32Array(SW * SH)], alarm: [new Float32Array(SW * SH), new Float32Array(SW * SH)],
      afst: [null, null], kuilen: [] },
    kol: [], mieren: [], geel: 0, volgers: new Set(), geurspoor: false,
    duel:null, spin: null, spinWacht: [6000, 4000, 2400][moeilijk], gebeurtenis: null, volgendeGebeurtenis: 2400 + ri(0, 1200),
    regen: 0, zwareRegen: false, werkbankEffect: null, rodeAanval: 0,
  };
  const O = S.opp;
  // stenen: een paar grote keien en losse steentjes
  for (let k = 0; k < 9; k++) {
    const cx = ri(6, SW - 7), cy = ri(5, SH - 6), r = rr(1.2, 2.8);
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
      const nx = cx + x, ny = cy + y;
      if (nx < 0 || ny < 0 || nx >= SW || ny >= SH) continue;
      if (x * x + y * y * 1.3 <= r * r + rr(-0.8, 0.8)) O.rots[ny * SW + nx] = 1;
    }
  }
  for (let k = 0; k < 40; k++) O.rots[ri(0, SH - 1) * SW + ri(0, SW - 1)] = 1;
  for (let i = 0; i < SW * SH; i++) if (rnd() < 0.05) O.gras[i] = 1 + ri(0, 2);
  // ingangen: zwart links, rood rechts
  const ingang = [{ x: ri(10, 16) + 0.5, y: ri(18, SH - 18) + 0.5 }, { x: ri(SW - 17, SW - 11) + 0.5, y: ri(14, SH - 14) + 0.5 }];
  const kaart = KAARTEN[S.gebied];
  if (kaart) {
    O.rots.fill(0); O.gras.fill(0);
    for(let y=0;y<SH;y++)for(let x=0;x<SW;x++) {
      const px=(x+.5)/SW,py=(y+.5)/SH;
      if(kaart.blokkade.some(([x0,y0,x1,y1])=>px>=x0&&px<x1&&py>=y0&&py<y1)) O.rots[y*SW+x]=1;
    }
    for(const [i,pos] of [kaart.start,kaart.rood].entries()) ingang[i]={x:Math.floor(pos[0]*SW)+.5,y:Math.floor(pos[1]*SH)+.5};
  }
  for (const g of ingang) for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) O.rots[((g.y | 0) + y) * SW + (g.x | 0) + x] = 0;
  // kuilen van mierenleeuwen
  for (let k = 0; k < 2; k++) {
    let x, y, tries = 0;
    do { x = ri(25, SW - 26) + 0.5; y = ri(6, SH - 7) + 0.5; tries++; } while ((O.rots[(y | 0) * SW + (x | 0)] || ingang.some((g) => d2(g.x, g.y, x, y) < 200)) && tries < 50);
    O.kuilen.push({ x, y, r: 1.3, gegeten: 0 });
  }
  if(kaart) O.kuilen=(kaart.kuilen||[]).map(([x,y])=>({x:x*SW,y:y*SH,r:1.28,gegeten:0}));
  // voedsel
  for (let k = 0; k < 7; k++) nieuwVoer();
  for (const g of ingang) { // een voedselplek in de buurt van elk nest
    let x, y, t = 0;
    do { const h = rr(0, 6.28), r = rr(9, 14); x = g.x + Math.cos(h) * r; y = g.y + Math.sin(h) * r; t++; } while ((!vrijOpp(x, y) || x < 3 || y < 3 || x > SW - 4 || y > SH - 4) && t < 60);
    nieuwVoer(x, y, 60);
  }
  for (let c = 0; c < 2; c++) {
    S.kol.push(nieuweKolonie(c, ingang[c]));
    if(S.gebied===3&&c===ROOD){const hp=[180,250,330][moeilijk];S.kol[c].koningin.hp=S.kol[c].koningin.max=hp;}
    O.afst[c] = afstandVeld(ingang[c].x | 0, ingang[c].y | 0);
  }
  for (let c = 0; c < 2; c++) for (let k = 0; k < 4; k++) maakMier(c, k === 3 ? 's' : 'w', 'n', S.kol[c].nest.kx + 0.5, S.kol[c].nest.ky + 0.5);
  // gele mier: een zwarte werkster bovengronds bij de ingang
  const g = maakMier(ZWART, 'w', 'o', ingang[0].x + 1, ingang[0].y);
  S.geel = g.id; g.taak = 'geel'; g.hp = g.max = 14;
  if(!S.gebied){const p=KAARTEN[0].rups[0];S.rups={x:p[0]*SW,y:p[1]*SH};while(!vrijOpp(S.rups.x,S.rups.y)&&S.rups.x>3)S.rups.x--;let x=27,y=25;for(let n=0;n<40&&!vrijOpp(x+.5,y+.5);n++){x=25+(n*11)%16;y=18+(n*7)%17;}if(vrijOpp(x+.5,y+.5))S.bladluis={x:x+.5,y:y+.5};}
  if(kaart) nieuwVoer(g.x+3,g.y+1,36);
  bericht(kaart ? 'Ontdekt: '+kaart.naam+'. Zoek voedsel en help je kolonie.' : 'Welkom in de tuin! Jij bent de gele mier van de zwarte kolonie.', 'start');
  return S;
}
function nieuweKolonie(c, ingang) {
  const nest = { gang: new Uint8Array(NW * NH), steen: new Uint8Array(NW * NH), ix: 0, kx: 0, ky: 0, opslagx: 0, opslagy: 0, graaf: new Float32Array(NW * NH), dE: null, dK: null, waterlijn: null, waterBodem: null, waterDiepte: 0, noodUitgangen: [] };
  nest.ix = Math.floor(NW / 2) + ri(-6, 6);
  for (let k = 0; k < 26; k++) nest.steen[ri(3, NH - 1) * NW + ri(0, NW - 1)] = 1;
  // ingangsgang naar beneden en een kamer voor de koningin
  let x = nest.ix, y = 0;
  for (; y < 9; y++) { nest.gang[y * NW + x] = 1; nest.steen[y * NW + x] = 0; if (rnd() < 0.3 && y > 1) { x = clamp(x + (rnd() < 0.5 ? -1 : 1), 3, NW - 4); nest.gang[y * NW + x] = 1; nest.steen[y * NW + x] = 0; } }
  for (let yy = y - 1; yy <= y + 1; yy++) for (let xx = x - 3; xx <= x + 3; xx++) { nest.gang[yy * NW + xx] = 1; nest.steen[yy * NW + xx] = 0; }
  nest.kx = x; nest.ky = y;
  nest.opslagx = nest.ix; nest.opslagy = 2;
  const k = { c, naam: NAAM[c], ingang, nest, voer: 24, broed: [], koningin: { hp: 400, max: 400, leeft: true, legt: 0 },
    instel: { soldaat: 0.2, zoek: 0.6, graaf: 0.2, zorg: 0.2 },
    stat: { geboren: 0, gestorven: 0, gedood: 0, voerIn: 0, gegraven: 0 }, honger: 0 };
  netwerk(k);
  return k;
}
function nieuwVoer(x, y, n) {
  const O = S.opp;
  if (x === undefined) {
    let tries = 0;
    do { x = ri(3, SW - 4); y = ri(3, SH - 4); tries++; } while ((O.rots[y * SW + x] || S.kol.some && S.kol.some((k) => d2(k.ingang.x, k.ingang.y, x, y) < 64)) && tries < 80);
  }
  n = n || ri(35, 80);
  const r = 1 + Math.sqrt(n) / 4;
  for (let yy = -3; yy <= 3; yy++) for (let xx = -3; xx <= 3; xx++) {
    const nx = (x | 0) + xx, ny = (y | 0) + yy;
    if (nx < 0 || ny < 0 || nx >= SW || ny >= SH || O.rots[ny * SW + nx]) continue;
    if (xx * xx + yy * yy <= r * r && !O.kuilen.some(p=>d2(nx+.5,ny+.5,p.x,p.y)<(p.r+.75)**2)) O.voer[ny * SW + nx] += Math.max(1, Math.round(n / (r * r * 3) * rr(0.6, 1.4)));
  }
}
function maakMier(c, kaste, loc, x, y) {
  const a = { id: S.nextId++, c, kaste, hp: KASTE[kaste].hp, max: KASTE[kaste].hp, loc, nest: c, x, y, hoek: rr(0, 6.28),
    taak: 'idle', draagt: 0, leeftijd: 0, levensduur: ri(9000, 15000), vecht: 0, zoektijd: 0, doel: null, tx: x, ty: y, fase: rr(0, 6) };
  S.mieren.push(a);
  return a;
}

// ------------------------------------------------------------ velden
function vrijOpp(x, y) { return x >= 0 && y >= 0 && x < SW && y < SH && !S.opp.rots[(y | 0) * SW + (x | 0)]; }
function veiligeCel(x,y){return vrijOpp(x+.5,y+.5)&&!S.opp.kuilen.some(p=>d2(x+.5,y+.5,p.x,p.y)<(p.r+.75)**2);}
function afstandVeld(sx, sy, veilig=false) {
  const d = new Int16Array(SW * SH).fill(-1), q = [sy * SW + sx];
  d[sy * SW + sx] = 0;
  for (let h = 0; h < q.length; h++) {
    const i = q[h], x = i % SW, y = (i / SW) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= SW || ny >= SH) continue;
      const j = ny * SW + nx;
      if (d[j] >= 0 || S.opp.rots[j] || (veilig && (!veiligeCel(nx,ny)||(dx&&dy&&(!veiligeCel(x+dx,y)||!veiligeCel(x,y+dy)))))) continue;
      d[j] = d[i] + 1; q.push(j);
    }
  }
  return d;
}
function netwerk(k) { // afstanden binnen het nest (tot ingang en tot koningin)
  const N = k.nest;
  const bfs = (sx, sy) => {
    const d = new Int16Array(NW * NH).fill(-1), q = [sy * NW + sx];
    d[sy * NW + sx] = 0;
    for (let h = 0; h < q.length; h++) {
      const i = q[h], x = i % NW, y = (i / NW) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= NW || ny >= NH) continue;
        const j = ny * NW + nx;
        if (d[j] >= 0 || !N.gang[j]) continue;
        d[j] = d[i] + 1; q.push(j);
      }
    }
    return d;
  };
  N.dE = bfs(N.ix, 0); N.dK = bfs(N.kx, N.ky);
  N.diepsteGang = 0;
  for (let i = NW * NH - 1; i >= 0; i--) {
    if (N.gang[i] && N.dE[i] >= 0) { N.diepsteGang = (i / NW) | 0; break; }
  }
  let n = 0; for (let i = 0; i < NW * NH; i++) n += N.gang[i];
  N.cellen = n;
}
const beschermKoningin=()=>!S.sandbox&&(S.niveau===0||S.gebied==null);
const capaciteit = (k) => Math.floor(k.nest.cellen * 0.9);
function zorgers(k) { let n = 0; for (const a of S.mieren) if (a.c === k.c && a.hp > 0 && a.loc === 'n' && a.taak === 'zorg') n++; return n; }

// ------------------------------------------------------------ hulpfuncties mieren
const geel = () => S.mieren.find((a) => a.id === S.geel);
function telKolonie(c) {
  let w = 0, s = 0, opp = 0, nest = 0;
  for (const a of S.mieren) if (a.c === c && a.hp > 0) { if (a.kaste === 's') s++; else w++; if (a.loc === 'o') opp++; else nest++; }
  const k = S.kol[c];
  const eieren = k.broed.filter((b) => b.fase === 0).length, larven = k.broed.filter((b) => b.fase === 1).length, poppen = k.broed.filter((b) => b.fase === 2).length;
  return { werksters: w, soldaten: s, totaal: w + s, opp, nest, eieren, larven, poppen, voer: k.voer, cap: capaciteit(k), koningin: k.koningin };
}
function wisselMier(id,stil=false){
  const n=S.mieren.find(a=>a.id===id&&a.c===ZWART&&a.hp>0);
  if(!n||n.id===S.geel)return false;
  const oud=geel();if(oud?.hp>0)oud.taak=oud.loc==='n'&&oud.nest===ROOD?'inval':'idle';
  for(const a of S.mieren)if(S.volgers.has(a.id)&&a.taak==='volg')a.taak='idle';
  S.volgers.clear();S.geurspoor=false;if(!stil)S.duel=null;S.geel=n.id;n.taak='geel';
  invoer.dx=0;invoer.dy=0;invoer.doel=null;
  n.autoNestWacht=n.loc==='o'&&[ZWART,ROOD].some(c=>bijIngang(n,c,1.08));
  if(!stil)bericht(n.kaste==='s'?'Je bestuurt nu een zwarte soldaat.':'Je bestuurt nu een zwarte werkster.','info');
  return true;
}
function sterf(a, oorzaak) {
  if (a.hp <= -999) return;
  a.hp = -999;
  S.kol[a.c].stat.gestorven++;
  if (a.loc === 'o' && !S.opp.kuilen.some(p=>d2(p.x,p.y,a.x,a.y)<(p.r+.75)**2)) { const i = (a.y | 0) * SW + (a.x | 0); if (a.draagt) S.opp.voer[i] += 1; S.opp.voer[i] += 1; } // dode mier wordt voedsel
  else if (a.draagt) S.kol[a.nest].voer += 1;
  if (a.id === S.geel) {
    S.volgers.clear();
    const nieuw = S.mieren.filter((b) => b.c === ZWART && b.hp > 0 && b.id !== a.id).sort((p, q) => (q.loc === 'o') - (p.loc === 'o'))[0];
    if (nieuw) { wisselMier(nieuw.id,true); bericht('Je gele mier is ' + (oorzaak || 'gestorven') + '. Je kruipt in een andere zwarte mier.', 'slecht'); }
    else { S.geel=0;invoer.dx=invoer.dy=0;invoer.doel=null;S.geurspoor=false;bericht('Je gele mier is gestorven en er zijn geen zwarte mieren meer.', 'slecht'); }
  }
  S.volgers.delete(a.id);
}

// ------------------------------------------------------------ oppervlak: gedrag
function proef(veld, x, y) { const xi = x | 0, yi = y | 0; return (xi < 0 || yi < 0 || xi >= SW || yi >= SH) ? -1 : veld[yi * SW + xi]; }
function stap(a, sp) {
  const nx = a.x + Math.cos(a.hoek) * sp, ny = a.y + Math.sin(a.hoek) * sp;
  if (vrijOpp(nx, ny)) { a.x = nx; a.y = ny; return true; }
  a.hoek += rr(1.2, 2.6) * (rnd() < 0.5 ? -1 : 1);
  return false;
}
function stuurNaar(a, tx, ty, kracht) {
  const doel = Math.atan2(ty - a.y, tx - a.x);
  let d = doel - a.hoek; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  a.hoek += clamp(d, -kracht, kracht);
}
function volgVeld(a, veld, min) { // volg een geurveld: proef links, midden, rechts
  let best = min, besth = null;
  for (const dh of [-0.6, 0, 0.6]) {
    const h = a.hoek + dh, v = proef(veld, a.x + Math.cos(h) * 1.6, a.y + Math.sin(h) * 1.6);
    if (v > best) { best = v; besth = h; }
  }
  if (besth !== null) { a.hoek += (besth - a.hoek) * 0.6; return true; }
  return false;
}
function naarHuis(a, c) { // daal af in het afstandsveld naar de ingang van kolonie c
  const d = S.opp.afst[c], xi = a.x | 0, yi = a.y | 0;
  let best = d[yi * SW + xi], bx = null, by = null;
  if (best < 0) best = 9999;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const nx = xi + dx, ny = yi + dy;
    if (nx < 0 || ny < 0 || nx >= SW || ny >= SH) continue;
    const v = d[ny * SW + nx];
    if (v >= 0 && v < best) { best = v; bx = nx + 0.5; by = ny + 0.5; }
  }
  if (bx !== null) stuurNaar(a, bx + rr(-0.3, 0.3), by + rr(-0.3, 0.3), 0.9);
  else stuurNaar(a, S.kol[c].ingang.x, S.kol[c].ingang.y, 0.9);
}
function bijIngang(a, c, r) { const g = S.kol[c].ingang; return d2(a.x, a.y, g.x, g.y) < (r || 0.8) ** 2; }
function gaNestIn(a, c) {
  const k = S.kol[c];
  if (a.draagt && c === a.c) { k.voer += a.draagt * 2; k.stat.voerIn += a.draagt; a.draagt = 0; }
  a.loc = 'n'; a.nest = c; a.x = k.nest.ix + 0.5; a.y = 0.5; a.tx = a.x; a.ty = a.y; a.taak = c === a.c ? 'idle' : 'inval';
  if (c !== a.c && a.id !== S.geel) a.taak = 'inval';
}
function gaNaarBuiten(a) {
  const k = S.kol[a.nest];
  a.loc = 'o'; a.x = k.ingang.x + rr(-0.4, 0.4); a.y = k.ingang.y + rr(-0.4, 0.4); a.hoek = rr(0, 6.28);
  if (a.nest !== a.c) a.taak = 'thuis'; // terug van een aanval
  a.nest = a.c;
  if(a.id===S.geel)a.autoNestWacht=true;
}

function oppervlakMier(a) {
  const k = S.kol[a.c], O = S.opp, sp = KASTE[a.kaste].sp * (S.regen > 0 ? 0.6 : 1);
  const i = (a.y | 0) * SW + (a.x | 0);
  // mierenleeuw
  for (const p of O.kuilen) if (d2(a.x, a.y, p.x, p.y) < p.r * p.r) {
    p.gegeten++; geluid('hap');
    if (a.c === ZWART && (a.id === S.geel || rnd() < 0.2)) bericht('Een mierenleeuw heeft een ' + (a.id === S.geel ? 'gele' : 'zwarte') + ' mier opgegeten!', 'slecht');
    sterf(a, 'opgegeten door een mierenleeuw'); return;
  }
  if (a.vecht) return;
  if (a.taak === 'volg') {
    const g = geel();
    if (!g || g.loc !== 'o') { a.taak = 'idle'; return; }
    if (d2(a.x, a.y, g.x, g.y) > 2.5) stuurNaar(a, g.x + rr(-1, 1), g.y + rr(-1, 1), 0.8); else a.hoek += rr(-0.6, 0.6);
    stap(a, sp * 1.15); return;
  }
  if (a.taak === 'aanval') { // naar de ingang van de vijand en naar binnen
    const v = 1 - a.c;
    if (!S.kol[v].koningin.leeft) { a.taak = 'thuis'; return; }
    naarHuis(a, v); a.hoek += rr(-0.25, 0.25); stap(a, sp);
    if (bijIngang(a, v, 1.0)) gaNestIn(a, v);
    return;
  }
  if (a.taak === 'thuis' || a.draagt) {
    if (a.draagt) { O.spoor[a.c][i] = Math.min(12, O.spoor[a.c][i] + 1.5); }
    naarHuis(a, a.c); a.hoek += rr(-0.2, 0.2); stap(a, sp);
    if (bijIngang(a, a.c)) gaNestIn(a, a.c);
    return;
  }
  if (a.kaste === 's') { // soldaat: bewaken, alarmgeur volgen
    const g = k.ingang;
    if (!volgVeld(a, O.alarm[a.c], 0.4)) {
      if (d2(a.x, a.y, g.x, g.y) > 81) stuurNaar(a, g.x, g.y, 0.5);
      a.hoek += rr(-0.5, 0.5);
    }
    stap(a, sp); a.zoektijd++;
    if (a.zoektijd > 900 && rnd() < 0.01) { a.taak = 'thuis'; a.zoektijd = 0; }
    return;
  }
  // werkster: voedsel zoeken
  if (O.voer[i] > 0) {
    O.voer[i]--; a.draagt = 1; a.hoek += Math.PI; a.zoektijd = 0; return;
  }
  let gezien = false;
  for (let r = 1; r <= 2 && !gezien; r++) for (let yy = -r; yy <= r && !gezien; yy++) for (let xx = -r; xx <= r; xx++) {
    const nx = (a.x | 0) + xx, ny = (a.y | 0) + yy;
    if (nx >= 0 && ny >= 0 && nx < SW && ny < SH && O.voer[ny * SW + nx] > 0) { stuurNaar(a, nx + 0.5, ny + 0.5, 1); gezien = true; break; }
  }
  if (!gezien && !volgVeld(a, O.spoor[a.c], 0.15)) a.hoek += rr(-0.45, 0.45);
  stap(a, sp);
  a.zoektijd++;
  if (a.zoektijd > 700) { a.taak = 'thuis'; a.zoektijd = 0; }
}

// ------------------------------------------------------------ nest: gedrag
function nestBuren(N, x, y) {
  const r = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < NW && ny < NH && N.gang[ny * NW + nx]) r.push([nx, ny]);
  }
  return r;
}
function kiesNestTaak(a) {
  const k = S.kol[a.c], I = k.instel;
  if (a.kaste === 's') { a.taak = rnd() < 0.7 ? 'naarbuiten' : 'bewaak'; return; }
  const st = rnd() * (I.zoek + I.graaf + I.zorg + 1e-6);
  a.taak = st < I.zoek ? 'naarbuiten' : st < I.zoek + I.graaf ? 'graaf' : 'zorg';
  if (a.taak === 'zorg' && (k.broed.length === 0 || zorgers(k) > k.broed.length / 2 + 1)) a.taak = 'naarbuiten';
  if (a.taak === 'graaf' && (k.voer < 5 || telKolonie(a.c).totaal + k.broed.length < capaciteit(k) * 0.65) && rnd() < 0.7) a.taak = 'naarbuiten';
  a.zoektijd = 0;
}
function nestMier(a) {
  const k = S.kol[a.nest], N = k.nest;
  if (a.vecht) return;
  const sp = KASTE[a.kaste].sp * 0.9;
  // onderweg naar de volgende cel
  if (d2(a.x, a.y, a.tx, a.ty) > 0.01) {
    const d = Math.sqrt(d2(a.x, a.y, a.tx, a.ty)), s = Math.min(sp, d);
    a.hoek = Math.atan2(a.ty - a.y, a.tx - a.x);
    a.x += (a.tx - a.x) / d * s; a.y += (a.ty - a.y) / d * s;
    return;
  }
  const xi = a.x | 0, yi = a.y | 0;
  const buren = nestBuren(N, xi, yi);
  const kies = (veld, omlaag) => { // buur met lagere (of hogere) waarde in veld
    let best = null, bv = omlaag ? veld[yi * NW + xi] : -1;
    for (const [nx, ny] of buren) { const v = veld[ny * NW + nx]; if (omlaag ? (v >= 0 && v < bv) : v > bv) { bv = v; best = [nx, ny]; } }
    return best;
  };
  const ga = (p) => { if (p) { a.tx = p[0] + 0.5; a.ty = p[1] + 0.5; } };
  const dwaal = () => { if (buren.length) ga(buren[ri(0, buren.length - 1)]); };
  // Werksters en soldaten vluchten bij water naar hoger gelegen, verbonden gangen.
  // De bestuurde mier bepaalt zelf zijn route; een afgetakte, niet verbonden tunnel vult niet.
  if (N.waterlijn !== null && a.y > N.waterlijn - 0.6 && N.dE[yi * NW + xi] > 0) {
    const vlucht = kies(N.dE, true);
    if (vlucht) { ga(vlucht); return; }
  }
  if (a.taak === 'inval') { // vijand in het nest: naar de koningin
    if (!k.koningin.leeft) { a.taak = 'eruit'; }
    else if (N.dK[yi * NW + xi] <= 1) {
      k.koningin.hp -= KASTE[a.kaste].dmg * 0.25;
      a.hp -= 0.8; if (a.hp <= 0) { k.stat.gedood++; sterf(a, 'gedood door de koningin'); return; }
      if (rnd() < 0.05) geluid('gevecht');
      if (k.koningin.hp <= 0) koninginDood(k);
      return;
    } else { ga(kies(N.dK, true)); return; }
  }
  if (a.taak === 'eruit' || a.taak === 'naarbuiten') {
    if (yi === 0 && xi === N.ix) { const vreemd = a.nest !== a.c; gaNaarBuiten(a); a.taak = vreemd ? 'thuis' : 'idle'; a.zoektijd = 0; return; }
    ga(kies(N.dE, true)); return;
  }
  if (a.taak === 'idle') { kiesNestTaak(a); return; }
  if (k.indringers && a.nest === a.c && a.taak !== 'inval') { // indringers: iedereen naar de koningin
    if (N.dK[yi * NW + xi] > 2) { ga(kies(N.dK, true)); return; }
  }
  if (a.taak === 'bewaak') { // soldaat binnen: blijft bij de ingang en koningin
    dwaal(); a.zoektijd++;
    if (a.zoektijd > 300) kiesNestTaak(a);
    return;
  }
  if (a.taak === 'zorg') {
    if (N.dK[yi * NW + xi] > 3) ga(kies(N.dK, true)); else dwaal();
    a.zoektijd++; if (a.zoektijd > 250) kiesNestTaak(a);
    return;
  }
  if (a.taak === 'graaf') {
    // graaf alleen aan de punt van een gang (gangen) en soms een kamer
    const vrij = [];
    for (const [dx, dy, w] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1.4], [0, -1, 0.15]]) {
      const nx = xi + dx, ny = yi + dy;
      if (nx < 2 || ny < 1 || nx >= NW - 2 || ny >= NH - 1) continue;
      const j = ny * NW + nx;
      if (N.gang[j] || N.steen[j]) continue;
      let open = 0; for (const [ex, ey] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) open += N.gang[(ny + ey) * NW + nx + ex] || 0;
      if (open <= 2) vrij.push([nx, ny, w]);
    }
    const kop = vrij.length && nestBuren(N, xi, yi).length <= 1; // aan het eind van een gang
    if ((kop || (vrij.length && rnd() < 0.08)) && capaciteit(k) < 400) {
      let som = 0; for (const v of vrij) som += v[2];
      let r = rnd() * som, keus = vrij[0];
      for (const v of vrij) { r -= v[2]; if (r <= 0) { keus = v; break; } }
      const [nx, ny] = keus, j = ny * NW + nx;
      N.graaf[j] += 0.07;
      if (N.graaf[j] >= 1) {
        N.gang[j] = 1; k.stat.gegraven++;
        if (rnd() < 0.12 && ny > 4) { // een kamer uitgraven
          for (let yy = ny - 1; yy <= ny; yy++) for (let xx = nx - 2; xx <= nx + 2; xx++) {
            if (xx > 1 && xx < NW - 2 && yy > 1 && yy < NH - 1 && !N.steen[yy * NW + xx] && !N.gang[yy * NW + xx]) { N.gang[yy * NW + xx] = 1; k.stat.gegraven++; }
          }
        }
        netwerk(k);
      }
    } else {
      // loop naar een gangpunt: kies vaker diepere cellen
      const b = nestBuren(N, xi, yi);
      if (b.length) { b.sort((p, q) => (q[1] - p[1]) + rr(-1.5, 1.5)); ga(b[0]); }
    }
    a.zoektijd++; if (a.zoektijd > 500) kiesNestTaak(a);
  }
}
function koninginDood(k) {
  k.koningin.leeft = false; k.koningin.hp = 0;
  geluid('dood');
  if (S.sandbox) { bericht('Een koningin is uitgeschakeld. Het experiment gaat verder.', 'info'); return; }
  if (k.c === ROOD) { bericht('De rode koningin is dood! De zwarte kolonie heeft de tuin veroverd!', 'goed'); S.afgelopen = 'gewonnen'; }
  else { bericht('Je koningin is gedood. De zwarte kolonie is verloren...', 'slecht'); S.afgelopen = 'verloren'; }
}

// ------------------------------------------------------------ kolonie: koningin, broed, honger
function kolonieStap(k) {
  const tel = telKolonie(k.c), Q = k.koningin;
  if (!Q.leeft) { k.broed.length = 0; return; }
  // koningin legt eieren
  Q.legt++;
  if (Q.legt >= 30 && k.voer >= 4 + k.broed.length && tel.totaal + k.broed.length < capaciteit(k)) { Q.legt = 0; k.voer -= 1; k.broed.push({ fase: 0, t: 0 }); }
  if (Q.hp < Q.max && S.t % 20 === 0) Q.hp += 1;
  // broed groeit sneller met meer verzorgsters
  let zorg = 0; for (const a of S.mieren) if (a.c === k.c && a.loc === 'n' && a.nest === k.c && a.taak === 'zorg') zorg++;
  const tempo = clamp((zorg * 5 + 2) / Math.max(1, k.broed.length), 0.25, 1.6);
  for (const b of k.broed) {
    b.t += tempo;
    if (b.fase === 0 && b.t > 160) { b.fase = 1; b.t = 0; }
    else if (b.fase === 1 && b.t > 180) { if (k.voer >= 1) { k.voer -= 1; b.fase = 2; b.t = 0; } else b.t = 170; }
    else if (b.fase === 2 && b.t > 160) {
      b.klaar = true;
      if(k.c===ZWART&&broedDeel&&broedDeel(k)){
        k.stat.geboren++;k.stat.voortplanters=(k.stat.voortplanters||0)+1;continue;
      }
      let kaste = rnd() < k.instel.soldaat ? 's' : 'w';
      if (kaste === 's') { if (k.voer >= 1) k.voer -= 1; else kaste = 'w'; }
      const a = maakMier(k.c, kaste, 'n', k.nest.kx + 0.5, k.nest.ky + 0.5);
      a.nest = k.c; k.stat.geboren++;
    }
  }
  k.broed = k.broed.filter((b) => !b.klaar);
  // eten: elke 60 stappen eet de kolonie een deel
  k.honger += (tel.totaal + 2) / 1000;
  while (k.honger >= 1) {
    k.honger -= 1;
    if (k.voer >= 1) k.voer -= 1;
    else {
      const leden = S.mieren.filter((a) => a.c === k.c && a.hp > 0);
      if (leden.length) { const a = leden[ri(0, leden.length - 1)]; a.hp -= 3; if (a.hp <= 0) sterf(a, 'van honger gestorven'); }
      else if(!beschermKoningin()){ Q.hp -= 2; if (Q.hp <= 0) koninginDood(k); }
      if (k.c === ZWART && rnd() < 0.15) bericht('De zwarte kolonie heeft honger! Zoek voedsel.', 'slecht');
    }
  }
}

// ------------------------------------------------------------ gevechten
function gevechten() {
  if(S.duel && S.t-S.duel.gezien>24)S.duel=null;
  const kracht=m=>KASTE[m.kaste].dmg*(.46+.76*clamp(m.hp/m.max,0,1))*rr(.83,1.15);
  // ruimtelijke indeling per plek (oppervlak / nest c)
  const bak = new Map();
  for (const a of S.mieren) {
    if (a.hp <= 0) continue;
    a.vecht = 0;
    const key = (a.loc === 'o' ? 'o' : 'n' + a.nest) + ((a.x | 0) >> 1) + ',' + ((a.y | 0) >> 1);
    if (!bak.has(key)) bak.set(key, []); bak.get(key).push(a);
  }
  for (const a of S.mieren) {
    if (a.hp <= 0 || a.vecht) continue;
    const pre = a.loc === 'o' ? 'o' : 'n' + a.nest, bx = (a.x | 0) >> 1, by = (a.y | 0) >> 1;
    let tegen = null;
    for (let dy = -1; dy <= 1 && !tegen; dy++) for (let dx = -1; dx <= 1 && !tegen; dx++) {
      const l = bak.get(pre + (bx + dx) + ',' + (by + dy)); if (!l) continue;
      for (const b of l) if (b.c !== a.c && b.hp > 0 && d2(a.x, a.y, b.x, b.y) < 0.85) { tegen = b; break; }
    }
    if (!tegen) continue;
    a.vecht = tegen.id; tegen.vecht = a.id;
    if(a.id===S.geel||tegen.id===S.geel) {
      const geelM=a.id===S.geel?a:tegen, roodM=a.id===S.geel?tegen:a;
      // 'Eerst' heeft bij gelijke kaste de beste relatieve conditie.
      let d=S.duel;
      if(!d||d.speler!==geelM.id||d.rivaal!==roodM.id||S.t-d.gezien>1){
        d=S.duel={speler:geelM.id,rivaal:roodM.id,tegenKaste:roodM.kaste,gMax:geelM.max,rMax:roodM.max,gezien:S.t,volgende:S.t+4,
          gHp:geelM.hp,rHp:roodM.hp,beurt:geelM.hp/geelM.max>=roodM.hp/roodM.max?'geel':'rood',klap:null,slag:-100};
      }
      d.gezien=S.t;
      if(S.t>=d.volgende) {
        const g=d.beurt==='geel', aanvaller=g?geelM:roodM, ontvanger=g?roodM:geelM;
        ontvanger.hp-=kracht(aanvaller)*2.65;
        d.klap=d.beurt;d.slag=S.t;d.beurt=g?'rood':'geel';d.volgende=S.t+7;
        geluid('gevecht');
      }
      d.gHp=Math.max(0,geelM.hp);d.rHp=Math.max(0,roodM.hp);
      if(!d.gHp||!d.rHp)d.uitslag=d.gHp?'Gewonnen':'Verloren';
    }else{
      tegen.hp -= KASTE[a.kaste].dmg * rr(0.6, 1.2);
      a.hp -= KASTE[tegen.kaste].dmg * rr(0.6, 1.2);
    }
    if (a.loc === 'o') { const i = (a.y | 0) * SW + (a.x | 0); S.opp.alarm[a.c][i] = 6; S.opp.alarm[tegen.c][i] = 6; }
    if (rnd() < 0.08) geluid('gevecht');
    for (const m of [a, tegen]) if (m.hp <= 0) { S.kol[1 - m.c].stat.gedood++; sterf(m, 'gesneuveld in een gevecht'); }
  }
}

// ------------------------------------------------------------ spin
function spinStap() {
  if (!S.spin) {
    if (--S.spinWacht <= 0) {
      const rand = ri(0, 3);
      const x = rand === 0 ? 1 : rand === 1 ? SW - 2 : ri(5, SW - 6), y = rand === 2 ? 1 : rand === 3 ? SH - 2 : ri(5, SH - 6);
      S.spin = { x: x + 0.5, y: y + 0.5, hoek: 0, hp: 160, max: 160, rust: 0, fase: 0, gegeten: 0, weg: false };
      bericht('Pas op: er loopt een spin door de tuin!', 'slecht'); geluid('spin');
    }
    return;
  }
  const P = S.spin;
  P.fase += 0.3;
  if (P.rust > 0) P.rust--;
  let doel = null, best = 14 * 14;
  if (P.weg) { // vol: kruip naar de dichtstbijzijnde rand en verdwijn
    const tx = P.x < SW / 2 ? -2 : SW + 2;
    stuurNaar(P, tx, P.y, 0.3);
    P.x += Math.cos(P.hoek) * 0.25; P.y = clamp(P.y + Math.sin(P.hoek) * 0.25, 1, SH - 1);
    if (P.x < -1 || P.x > SW + 1) { S.spin = null; S.spinWacht = 3000 + ri(0, 2400) - S.niveau * 600; }
    return;
  }
  for (const a of S.mieren) if (a.loc === 'o' && a.hp > 0) { const dd = d2(a.x, a.y, P.x, P.y); if (dd < best) { best = dd; doel = a; } }
  if (doel) stuurNaar(P, doel.x, doel.y, 0.4); else P.hoek += rr(-0.4, 0.4);
  if (P.rust === 0 || !doel) {
    const nx = P.x + Math.cos(P.hoek) * 0.2, ny = P.y + Math.sin(P.hoek) * 0.2;
    if (nx > 1 && ny > 1 && nx < SW - 1 && ny < SH - 1 && vrijOpp(nx, ny)) { P.x = nx; P.y = ny; } else P.hoek += 2;
  }
  // bijten en terugvechten
  for (const a of S.mieren) {
    if (a.loc !== 'o' || a.hp <= 0) continue;
    const dd = d2(a.x, a.y, P.x, P.y);
    if (dd < 1.4 && P.rust === 0) { P.rust = 30; geluid('hap'); if (a.c === ZWART && (a.id === S.geel || rnd() < 0.3)) bericht('De spin heeft een ' + (a.id === S.geel ? 'gele' : NAAM[a.c] === 'zwart' ? 'zwarte' : 'rode') + ' mier gegrepen!', 'slecht'); sterf(a, 'opgegeten door de spin'); if (++P.gegeten >= 6 + S.niveau * 2) { P.weg = true; bericht('De spin zit vol en kruipt weg.', 'info'); } }
    else if (dd < 2.6) { P.hp -= KASTE[a.kaste].dmg * 0.35; if (a.loc === 'o') S.opp.alarm[a.c][(a.y | 0) * SW + (a.x | 0)] = 6; }
  }
  if (P.hp <= 0) {
    bericht('De spin is verslagen! Er ligt nu een berg voedsel.', 'goed'); geluid('dood');
    nieuwVoer(P.x, P.y, 90); S.spin = null; S.spinWacht = 3600 + ri(0, 2400) - S.niveau * 600;
  }
}

// ------------------------------------------------------------ gebeurtenissen: regen, maaier, voet
function startRegen(zwaar) {
  if (S.regen > 0) return false;
  S.regen = 300; S.zwareRegen = zwaar;
  bericht(zwaar ? 'Wolkbreuk! Water verzamelt zich onderin de nesten. Zoek hogere gangen.' : 'Het begint te regenen! Geursporen spoelen weg.', 'slecht');
  geluid('regen');
  return true;
}
function waterStap() {
  const groeit = S.regen > 0 && S.zwareRegen;
  for (const k of S.kol) {
    const N = k.nest;
    if (groeit && !N.waterDiepte) N.waterBodem = N.diepsteGang + 1;
    N.waterDiepte = groeit ? Math.min(7.5, (N.waterDiepte || 0) + 0.031) : Math.max(0, (N.waterDiepte || 0) - 0.022);
    N.waterlijn = N.waterDiepte > 0 ? Math.max(1.05, N.waterBodem - N.waterDiepte) : null;
    if (N.waterlijn === null) { N.waterBodem = null; continue; }
    if (S.t % 18 !== 0) continue;
    for (const a of S.mieren) {
      if (a.hp <= 0 || a.loc !== 'n' || a.nest !== k.c || a.y <= N.waterlijn + 0.22) continue;
      const i = (a.y | 0) * NW + (a.x | 0);
      if (N.gang[i] && N.dE[i] >= 0) { a.hp -= 1; if (a.hp <= 0) sterf(a, 'in een ondergelopen gang verdronken'); }
    }
    const Q = k.koningin;
    const qi = N.ky * NW + N.kx;
    if (Q.leeft && N.ky + .5 > N.waterlijn + .22 && N.gang[qi] && N.dE[qi] >= 0) {
      if(!beschermKoningin()){Q.hp -= 3; if (Q.hp <= 0) koninginDood(k);}
    }
  }
}
function gebeurtenisStap(willekeurig=true) {
  if (S.regen > 0) {
    S.regen--;
    if (S.regen === 0) {
      S.zwareRegen = false;
      for (let c = 0; c < 2; c++) { S.opp.spoor[c].fill(0); S.opp.alarm[c].fill(0); }
      let n = 0;
      for (const a of S.mieren) if (a.loc === 'o' && a.hp > 0 && rnd() < 0.15) { sterf(a, 'verdronken'); n++; }
      bericht('De regen is voorbij. Alle geursporen zijn weggespoeld' + (n ? ' en ' + n + ' mieren zijn verdronken.' : '.'), 'info');
    }
  }
  if (!willekeurig) return;
  const G = S.gebeurtenis;
  if (G) {
    G.t++;
    if (G.soort === 'maaier' && G.t > 70) {
      G.x += 1.1;
      for (const a of S.mieren) if (a.loc === 'o' && a.hp > 0 && Math.abs(a.x - G.x) < 2 && a.y >= G.y0 && a.y <= G.y1) sterf(a, 'onder de grasmaaier gekomen');
      for (let y = Math.max(0, G.y0 | 0); y <= Math.min(SH - 1, G.y1 | 0); y++) { const x = G.x | 0; if (x >= 0 && x < SW) S.opp.gras[y * SW + x] = 0; }
      if (G.x > SW + 3) S.gebeurtenis = null;
    }
    if (G.soort === 'voet' && G.t > 50 && (G.t - 50) % 30 === 0) {
      const s = G.stappen[(G.t - 50) / 30 - 1];
      if (!s) { S.gebeurtenis = null; return; }
      s.neer = true; geluid('stamp');
      for (const a of S.mieren) if (a.loc === 'o' && a.hp > 0 && d2(a.x, a.y, s.x, s.y) < 3.2 * 3.2) sterf(a, 'geplet door een mensenvoet');
    }
    return;
  }
  if (--S.volgendeGebeurtenis > 0) return;
  S.volgendeGebeurtenis = 3000 + ri(0, 2400) - S.niveau * 400;
  const keuze = rnd();
  if (keuze < 0.4) startRegen(keuze < 0.22);
  else if (keuze < 0.7) {
    const y0 = ri(0, SH - 14);
    S.gebeurtenis = { soort: 'maaier', t: 0, x: -4, y0, y1: y0 + 12 };
    bericht('Je hoort een grasmaaier aankomen! Breng je mieren in veiligheid.', 'slecht'); geluid('maaier');
  } else {
    const st = [], x0 = ri(5, SW - 30), y0 = ri(8, SH - 8), dy = rr(-0.3, 0.3);
    for (let k = 0; k < 5; k++) st.push({ x: x0 + k * 6, y: y0 + k * 6 * dy + (k % 2 ? 3 : -3), neer: false });
    S.gebeurtenis = { soort: 'voet', t: 0, stappen: st };
    bericht('De grond trilt... er loopt een mens door de tuin!', 'slecht');
  }
}

// ------------------------------------------------------------ rode kolonie (computer)
function rodeAI() {
  const R = S.kol[ROOD], tR = telKolonie(ROOD), tZ = telKolonie(ZWART);
  if (!R.koningin.leeft) return;
  const I = R.instel;
  I.zoek = R.voer < 10 ? 0.65 : 0.45; I.graaf = tR.totaal + R.broed.length > capaciteit(R) - 4 ? 0.4 : 0.15; I.zorg = 1 - I.zoek - I.graaf;
  I.soldaat = clamp(0.2 + S.niveau * 0.05 + (tZ.soldaten > tR.soldaten ? 0.1 : 0), 0.15, 0.45);
  const wacht = [12000, 8400, 6000][S.niveau];
  if (S.t > wacht && S.t - S.rodeAanval > [3200, 2400, 1800][S.niveau] && tR.soldaten >= 8 && tR.totaal > tZ.totaal * [1.5, 1, 0.8][S.niveau]) {
    S.rodeAanval = S.t;
    let n = 0;
    for (const a of S.mieren) if (a.c === ROOD && a.kaste === 's' && rnd() < [0.5, 0.75, 0.85][S.niveau]) { a.taak = 'aanval'; if (a.loc === 'n') a.taak = 'naarbuiten', a.straksAanval = true; n++; }
    if (n) { bericht('Een leger van ' + n + ' rode soldaten trekt op naar jullie nest!', 'slecht'); geluid('alarm'); }
  }
}

// ------------------------------------------------------------ hoofdstap
function stapSpel() {
  if (!S) return;
  if(S.afgelopen) {
    const g=geel(); if(S.afgelopen==='gewonnen' && Number.isInteger(S.gebied) && g) geleMier(g);
    return;
  }
  S.t++;
  const O = S.opp;
  // geur verdampt
  if (S.t % 4 === 0) for (let c = 0; c < 2; c++) {
    const sp = O.spoor[c], al = O.alarm[c];
    for (let i = 0; i < SW * SH; i++) { if (sp[i] > 0.01) sp[i] *= 0.985; else sp[i] = 0; if (al[i] > 0.01) al[i] *= 0.85; else al[i] = 0; }
  }
  if (S.geurspoor) { const g = geel(); if (g && g.loc === 'o') O.spoor[ZWART][(g.y | 0) * SW + (g.x | 0)] = 12; }
  for (const k of S.kol) k.indringers = 0;
  for (const a of S.mieren) if (a.hp > 0 && a.loc === 'n' && a.nest !== a.c) S.kol[a.nest].indringers++;
  gevechten();
  for (const a of S.mieren) {
    if (a.hp <= 0) continue;
    a.leeftijd++; a.fase += 0.5;
    if (a.leeftijd > a.levensduur && a.id !== S.geel) { sterf(a, 'van ouderdom gestorven'); continue; }
    if (a.id === S.geel) { geleMier(a); continue; }
    if (a.straksAanval && a.loc === 'o') { a.straksAanval = false; a.taak = 'aanval'; }
    if (a.loc === 'o'){if(!fauna.bezig(S,a))oppervlakMier(a);}else nestMier(a);
  }
  if (S.t % 50 === 0) S.mieren = S.mieren.filter((a) => a.hp > 0);
  for (const k of S.kol) kolonieStap(k);
  if(!S.gebied) spinStap();
  if(!S.gebied || S.regen > 0) gebeurtenisStap(!S.gebied && S.regen === 0);
  waterStap();
  if (S.werkbankEffect && S.werkbankEffect.tot <= S.t) S.werkbankEffect = null;
  if(S.rups) {
    const [begin,eind]=KAARTEN[0].rups, d=(1-Math.cos(S.t/200))/2;
    S.rups.x=(begin[0]+(eind[0]-begin[0])*d)*SW;
    S.rups.y=(begin[1]+(eind[1]-begin[1])*d)*SH;
    S.rups.hoek=Math.sin(S.t/200)>=0?0:Math.PI;
    if(S.t%1100===0)nieuwVoer(S.rups.x,S.rups.y,12);
  }
  if (S.t % 100 === 0) rodeAI();
  // af en toe nieuw voedsel
  let totVoer = 0; if (S.t % 200 === 0) { for (let i = 0; i < SW * SH; i++) totVoer += O.voer[i]; if (totVoer < 250) nieuwVoer(); }
  if (!beschermKoningin() && S.t % 50 === 0 && S.mieren.filter((a) => a.c === ZWART && a.hp > 0).length === 0 && S.kol[ZWART].broed.length === 0 && S.kol[ZWART].voer < 1 && S.kol[ZWART].koningin.leeft) {
    S.kol[ZWART].koningin.hp -= 5; if (S.kol[ZWART].koningin.hp <= 0) koninginDood(S.kol[ZWART]);
  }
}

// ------------------------------------------------------------ gele mier (speler)
const invoer = { dx: 0, dy: 0, doel: null };
function voerBij(a){
  const O=S.opp;let best=-1,afstand=3;
  for(let yy=-1;yy<=1;yy++)for(let xx=-1;xx<=1;xx++){
    const x=(a.x|0)+xx,y=(a.y|0)+yy,i=y*SW+x,d=d2(a.x,a.y,x+.5,y+.5);
    if(vrijOpp(x+.5,y+.5)&&O.voer[i]>0&&d<afstand&&!O.kuilen.some(k=>d2(k.x,k.y,x+.5,y+.5)<(k.r+.75)**2)){best=i;afstand=d;}
  }
  return best;
}
function eetDrempel(v){if(S) S.eetDrempel=clamp(Number(v)||0,0,100);}
function autoEet(a){
 if(a.loc!=='o'||a.hp>=a.max||a.hp/a.max*100>=(S.eetDrempel??35)||(a.laatstGegeten!=null&&S.t-a.laatstGegeten<14))return;
 const i=a.draagt?-1:voerBij(a);
 if(!a.draagt&&i<0)return;
 if(a.draagt)a.draagt--;else S.opp.voer[i]--;
 a.hp=Math.min(a.max,a.hp+5);a.laatstGegeten=S.t;geluid('pak');
 bericht('De gele mier eet en herstelt.','goed');
}
function noodIngang(a,straal=.59){
 for(const k of S.kol) if(k.c===a.c||k.koningin.leeft)for(const p of k.nest.noodUitgangen||[]){
   if(d2(a.x,a.y,p.x,p.y)<straal**2)return {k,p};
 }
 return null;
}
function extraUitgang(a,ix){
 const N=S.kol[a.nest].nest;
 if(a.nest!==a.c||ix===N.ix||!N.gang[ix]||N.dE[ix]<0)return null;
 N.noodUitgangen ||= [];
 let p=N.noodUitgangen.find(e=>e.ix===ix);
 if(p)return p;
 for(let i=0;i<180;i++){
  const x=ri(3,SW-4)+.5,y=ri(3,SH-4)+.5;
  if(!veiligeCel(x|0,y|0)||S.kol.some(k=>d2(k.ingang.x,k.ingang.y,x,y)<10**2||(k.nest.noodUitgangen||[]).some(e=>d2(e.x,e.y,x,y)<7**2)))continue;
  p={ix,x,y};N.noodUitgangen.push(p);bericht('Je hebt een nieuwe uitgang gegraven!','goed');return p;
 }
 return null;
}
function uitVia(a,p){
 gaNaarBuiten(a);a.x=p.x;a.y=p.y;a.autoNestWacht=true;a.taak='geel';a.autoNestView=true;invoer.doel=null;
}
function nestDoel(x,y,modus='lopen'){
 const a=geel();if(a?.loc!=='n'||!Number.isFinite(x)||!Number.isFinite(y))return false;
 const N=S.kol[a.nest].nest, eigen=a.nest===a.c,graven=eigen&&modus!=='lopen',boven=y<.60&&graven;
 const px=clamp(x|0,1,NW-2),py=boven?0:clamp(y|0,0,NH-2),eind=py*NW+px;
 if(N.steen[eind]||(!graven&&!N.gang[eind])){bericht(N.steen[eind]?'Daar zit steen. Graaf eromheen.':'Kies een gang, of zet Gang graven aan.','info');return false;}
 const ori=(a.y|0)*NW+(a.x|0), af=new Float32Array(NW*NH).fill(Infinity),prev=new Int16Array(NW*NH).fill(-1),todo=[ori],done=new Uint8Array(NW*NH);af[ori]=0;
 while(todo.length){
  let j=0;for(let i=1;i<todo.length;i++)if(af[todo[i]]<af[todo[j]])j=i;
  const i=todo.splice(j,1)[0];if(done[i])continue;done[i]=1;
  if(i===eind)break;
  const ix=i%NW,iy=i/NW|0;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const nx=ix+dx,ny=iy+dy,p=ny*NW+nx;
    if(nx<1||nx>=NW-1||ny<0||ny>=NH-1||N.steen[p]||done[p]||(!N.gang[p]&&(!graven||(ny===0&&p!==eind))))continue;
    const gg=af[i]+(N.gang[p]?1:2.1);
    if(gg<af[p]){af[p]=gg;prev[p]=i;todo.push(p);}
  }
 }
 if(!Number.isFinite(af[eind])){bericht('Geen route naar dit punt.','info');return false;}
 const route=[];for(let i=eind;i!==ori;i=prev[i])route.unshift(i);
 invoer.doel={loc:'n',route,modus,x:px+.5,y:py+.5,boven,leeg:route.length===0};return true;
}
function openCel(a,N,i){
 if(N.steen[i]||N.gang[i])return false;
 N.graaf[i]=1;N.gang[i]=1;S.kol[a.c].stat.gegraven++;return true;
}
function knaagRoute(a,N,d){
 const i=d.route[0];
 if(i!==undefined){
  if(N.steen[i]){invoer.doel=null;return;}
  if(!N.gang[i]){
   N.graaf[i]=Math.min(1,N.graaf[i]+.13);
   if(S.t%7===0)geluid('graaf');
   if(N.graaf[i]>=1){openCel(a,N,i);netwerk(S.kol[a.nest]);}
   return;
  }
  const x=i%NW+.5,y=(i/NW|0)+.5,dx=x-a.x,dy=y-a.y,afstand=Math.hypot(dx,dy);
  if(afstand<=.32){a.x=x;a.y=y;d.route.shift();}
  else{a.hoek=Math.atan2(dy,dx);a.x+=dx/afstand*.31;a.y+=dy/afstand*.31;}
  return;
 }
 if(d.boven&&a.nest===a.c&&a.y<1){
   const p=extraUitgang(a,a.x|0);if(p){uitVia(a,p);return;}
   if((a.x|0)===N.ix){gaNaarBuiten(a);a.autoNestView=true;}
 }
 if(d.modus==='kamer'&&a.nest===a.c){
  const px=a.x|0,py=a.y|0;
  if(py>=2&&py<NH-2){
   let nieuws=0;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
    const x=px+dx,y=py+dy;if(x<1||x>=NW-1)continue;
    if(dx&&dy&&!N.gang[py*NW+x]&&!N.gang[y*NW+px])continue;
    if(openCel(a,N,y*NW+x))nieuws++;
   }
   if(nieuws){netwerk(S.kol[a.nest]);geluid('graaf');bericht('Kamer uitgegraven.','goed');}
  }
 }
 invoer.doel=null;
}
function geleMier(a) {
  const sp = 0.36 * (S.regen > 0 ? 0.7 : 1);
  if (a.loc === 'o') {
    for (const p of S.opp.kuilen) if (d2(a.x, a.y, p.x, p.y) < p.r * p.r) { p.gegeten++; geluid('hap'); bericht('Oei! Je bent in de kuil van een mierenleeuw gevallen.', 'slecht'); sterf(a, 'opgegeten door een mierenleeuw'); return; }
    if (a.vecht) return;
    autoEet(a);
    if(a.autoNestWacht && ![ZWART,ROOD].some(c=>bijIngang(a,c,1.08))&&!noodIngang(a,1.08))a.autoNestWacht=false;
    const mikpunt=invoer.doel;
    let mx = invoer.dx, my = invoer.dy;
    if (!mx && !my && invoer.doel && invoer.doel.loc === 'o') {
      const D=invoer.doel;
      if(!D.veld && veiligeCel(D.x|0,D.y|0))D.veld=afstandVeld(D.x|0,D.y|0,true);
      const ix=a.x|0,iy=a.y|0,afstand=D.veld?.[iy*SW+ix] ?? -1;
      let tx=D.x,ty=D.y;
      if(afstand>0) {
        let beste=afstand;
        for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) {
          const x=ix+dx,y=iy+dy;
          if(!veiligeCel(x,y)||(dx&&dy&&(!veiligeCel(ix+dx,iy)||!veiligeCel(ix,iy+dy))))continue;
          const n=D.veld[y*SW+x];
          if(n>=0&&n<beste){beste=n;tx=x+.5;ty=y+.5;}
        }
      }
      const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy);
      if(d<.38 || afstand<0) invoer.doel=null; else {mx=dx/d;my=dy/d;}
    }
    if (mx || my) {
      const l = Math.hypot(mx, my); a.hoek = Math.atan2(my, mx);
      const nx = a.x + mx / l * sp, ny = a.y + my / l * sp;
      if (vrijOpp(nx, ny)) { a.x = nx; a.y = ny; }
      else if (vrijOpp(nx, a.y)) a.x = nx; else if (vrijOpp(a.x, ny)) a.y = ny; else invoer.doel = null;
      const extra=noodIngang(a);
      if(!a.autoNestWacht && ((extra&&(!mikpunt||d2(mikpunt.x,mikpunt.y,extra.p.x,extra.p.y)<.72**2))||[ZWART,ROOD].some(c=>{
        const D=mikpunt,k=S.kol[c].ingang;
        return bijIngang(a,c,.59)&&(c===ZWART||S.kol[c].koningin.leeft)&&(!D||d2(D.x,D.y,k.x,k.y)<.72**2);
      }))){
        actie('nest',.63); if(a.loc==='n')a.autoNestView=true;
      }
    }
  } else {
    // in een nest: lopen door gangen, graven in de eigen grond
    const N = S.kol[a.nest].nest;
    if(!invoer.dx&&!invoer.dy&&Array.isArray(invoer.doel?.route)){knaagRoute(a,N,invoer.doel);return;}
    let mx = Math.sign(invoer.dx), my = Math.sign(invoer.dy);
    if (!mx && !my && invoer.doel && invoer.doel.loc === 'n') {
      const D = invoer.doel, tx = D.x | 0, ty = D.y | 0, xi = a.x | 0, yi = a.y | 0;
      if (!D.veld || D.nest !== a.nest) { // route door de gangen naar het doel
        D.nest = a.nest; D.veld = new Int16Array(NW * NH).fill(-1);
        if (tx >= 0 && ty >= 0 && tx < NW && ty < NH && N.gang[ty * NW + tx]) {
          const q = [ty * NW + tx]; D.veld[q[0]] = 0;
          for (let h = 0; h < q.length; h++) { const i = q[h], x = i % NW, y = (i / NW) | 0; for (const [nx, ny] of nestBuren(N, x, y)) { const j = ny * NW + nx; if (D.veld[j] < 0) { D.veld[j] = D.veld[i] + 1; q.push(j); } } }
        }
      }
      const here = D.veld[yi * NW + xi];
      if (here === 0 && Math.abs(a.x - (tx + 0.5)) < 0.3 && Math.abs(a.y - (ty + 0.5)) < 0.3) invoer.doel = null;
      else if (here === 0) { const dx = tx + 0.5 - a.x, dy = ty + 0.5 - a.y; if (Math.abs(dx) > Math.abs(dy)) mx = Math.sign(dx); else my = Math.sign(dy); }
      else if (here > 0) { for (const [nx, ny] of nestBuren(N, xi, yi)) if (D.veld[ny * NW + nx] === here - 1) { mx = nx - xi; my = ny - yi; break; } }
      else { const dx = D.x - a.x, dy = D.y - a.y; if (Math.abs(dx) < 0.3 && Math.abs(dy) < 0.3) invoer.doel = null; else if (Math.abs(dx) > Math.abs(dy)) mx = Math.sign(dx); else my = Math.sign(dy); }
    }
    if (mx && my) my = 0;
    if (mx || my) {
      a.hoek = Math.atan2(my, mx);
      const tx = (a.x | 0) + mx, ty = (a.y | 0) + my;
      if(my<0&&a.y<1&&a.nest===a.c&&(a.x|0)!==N.ix){const p=extraUitgang(a,a.x|0);if(p){uitVia(a,p);return;}}
      if (tx >= 0 && ty >= 0 && tx < NW && ty < NH) {
        const j = ty * NW + tx;
        if (N.gang[j]) { a.x += mx * 0.34; a.y += my * 0.34; const cx = (a.x | 0) + 0.5, cy = (a.y | 0) + 0.5; if (mx) a.y += (cy - a.y) * 0.5; else a.x += (cx - a.x) * 0.5; }
        else if (!N.steen[j] && a.nest === a.c && ty >= 0 && tx > 0 && tx < NW - 1 && ty < NH - 1) {
          N.graaf[j] += 0.12; if (rnd() < 0.2) geluid('graaf');
          if (N.graaf[j] >= 1) { N.gang[j] = 1; S.kol[a.c].stat.gegraven++; netwerk(S.kol[a.c]); }
        }
      }
    }
    // vijandelijk nest: de gele mier valt de koningin aan
    const k = S.kol[a.nest];
    if (a.nest !== a.c && k.koningin.leeft && d2(a.x, a.y, N.kx + 0.5, N.ky + 0.5) < 2.5) {
      k.koningin.hp -= 0.6; if (k.koningin.hp <= 0) koninginDood(k);
    }
  }
}
function actie(soort,nestStraal=1.6) {
  const a = geel(); if (!a || (S.afgelopen && !(S.afgelopen==='gewonnen' && Number.isInteger(S.gebied) && soort==='nest'))) return;
  const O = S.opp;
  if(soort==='dierStop'){fauna.stop(S);bericht('Groepsaanval afgebroken.','info');return;}
  if (soort === 'pak') {
    if (a.loc !== 'o') return;
    const i = (a.y | 0) * SW + (a.x | 0);
    if (a.draagt) {
      if (bijIngang(a, ZWART, 1.6)) { S.kol[ZWART].voer += 1; S.kol[ZWART].stat.voerIn += 1; bericht('Voedsel afgeleverd in het nest.', 'goed'); }
      else O.voer[i] += 1;
      a.draagt = 0; geluid('pak');
    } else {
      const best = voerBij(a);
      if (best >= 0) { O.voer[best]--; a.draagt = 1; geluid('pak'); } else bericht('Hier ligt geen voedsel.', 'info');
    }
  } else if (soort === 'spoor') { S.geurspoor = !S.geurspoor; bericht(S.geurspoor ? 'Je legt nu een geurspoor. Andere mieren volgen het.' : 'Je legt geen geurspoor meer.', 'info'); }
  else if (soort === 'rekruteer5' || soort === 'rekruteeralle') {
    if (a.loc !== 'o') { bericht('Rekruteren kan alleen bovengronds.', 'info'); return; }
    const kand = S.mieren.filter((b) => b.c === ZWART && b.hp > 0 && b.loc === 'o' && b.id !== a.id && !S.volgers.has(b.id) && d2(a.x, a.y, b.x, b.y) < 15 * 15)
      .sort((p, q) => d2(a.x, a.y, p.x, p.y) - d2(a.x, a.y, q.x, q.y));
    const n = soort === 'rekruteer5' ? 5 : kand.length;
    let k = 0; for (const b of kand.slice(0, n)) { b.taak = 'volg'; S.volgers.add(b.id); k++; }
    bericht(k ? k + ' mieren volgen je nu.' : 'Er zijn geen zwarte mieren in de buurt om te rekruteren.', k ? 'goed' : 'info'); if (k) geluid('rekruteer');
  } else if (soort === 'ontsla') {
    for (const b of S.mieren) if (S.volgers.has(b.id)) b.taak = 'idle';
    S.volgers.clear(); bericht('Je volgers gaan weer hun eigen gang.', 'info');
  } else if (soort === 'nest') {
    if (a.loc === 'o') {
      const door=noodIngang(a,nestStraal);
      if(door){
        const {k,p}=door;gaNestIn(a,k.c);a.x=p.ix+.5;a.tx=a.x;a.taak='geel';a.autoNestView=true;invoer.doel=null;return;
      }
      for (const c of [ZWART, ROOD]) if (bijIngang(a, c, nestStraal)) {
        if (c === ROOD && !S.kol[ROOD].koningin.leeft) return;
        const mee = S.mieren.filter((b) => S.volgers.has(b.id) && b.loc === 'o' && d2(a.x, a.y, b.x, b.y) < 36);
        gaNestIn(a, c); a.taak = 'geel';
        if (c === ROOD) { for (const b of mee) { gaNestIn(b, ROOD); b.taak = 'inval'; } S.volgers.clear(); bericht('Je dringt het rode nest binnen' + (mee.length ? ' met ' + mee.length + ' volgers' : '') + '! Vecht je naar de koningin.', 'goed'); }
        else { bericht('Je bent in je eigen nest. Loop tegen de grond om te graven.', 'info'); if (a.draagt) bericht('Voedsel afgeleverd.', 'goed'); }
        invoer.doel = null; return;
      }
      bericht('Ga eerst naar een nestingang.', 'info');
    } else {
      const N = S.kol[a.nest].nest;
      const extra=(a.y|0)===0&&(N.noodUitgangen||[]).find(p=>p.ix===(a.x|0));
      if(extra){uitVia(a,extra);return;}
      if ((a.y | 0) === 0 && Math.abs((a.x | 0) - N.ix) <= 1) { gaNaarBuiten(a); a.taak = 'geel'; invoer.doel = null; }
      else bericht('Loop eerst omhoog naar de uitgang van het nest.', 'info');
    }
  } else if (soort === 'aanval') {
    let n = 0;
    for (const b of S.mieren) if (b.c === ZWART && b.kaste === 's' && b.hp > 0 && b.id !== S.geel) { if (b.loc === 'o') b.taak = 'aanval'; else { b.taak = 'naarbuiten'; b.straksAanval = true; } n++; }
    bericht(n ? n + ' zwarte soldaten trekken op naar het rode nest!' : 'Je hebt nog geen soldaten.', n ? 'goed' : 'info'); if (n) geluid('alarm');
  } else if (soort === 'terug') {
    let n = 0;
    for (const b of S.mieren) if (b.c === ZWART && (b.taak === 'aanval' || b.straksAanval)) { b.taak = 'thuis'; b.straksAanval = false; n++; }
    bericht(n ? 'Je soldaten keren terug.' : 'Er is geen aanval bezig.', 'info');
  }
}

// ------------------------------------------------------------ vrije werkbank / strategisch vak
function werkbank(soort, x, y, loc='o', nest=ZWART) {
  if (!S?.sandbox) return false;
  if (soort === 'regen') return startRegen(true);
  if (!Number.isFinite(x) || !Number.isFinite(y) || (loc !== 'o' && loc !== 'n') || ![ZWART, ROOD].includes(nest)) return false;
  const [ww,hh] = loc === 'o' ? [SW,SH] : [NW,NH];
  if (x < 0 || y < 0 || x >= ww || y >= hh) return false;
  const xi = x | 0, yi = y | 0, i = yi * ww + xi, O = S.opp, N = S.kol[nest].nest;
  const vloer = loc === 'o' ? !O.rots[i] : !!N.gang[i];
  const hier = (a) => a.hp > 0 && a.loc === loc && (loc === 'o' || a.nest === nest);
  const vloerWijzigen = () => {
    for (const k of S.kol) O.afst[k.c] = afstandVeld(k.ingang.x | 0, k.ingang.y | 0);
    invoer.doel = null;
  };
  if (soort === 'voer' && vloer) {
    if (loc === 'o') O.voer[i] = Math.min(999, O.voer[i] + 30);
    else S.kol[nest].voer += 30;
  } else if (['zwart', 'rood'].includes(soort) && vloer) {
    const c = soort === 'zwart' ? ZWART : ROOD;
    for (let j = 0; j < 5; j++) {
      const a = maakMier(c, j === 4 ? 's' : 'w', loc, xi + .5, yi + .5);
      if (loc === 'n') a.nest = nest;
      if (c === ZWART && !geel()) { S.geel = a.id; a.taak = 'geel'; }
    }
  } else if (soort === 'steen') {
    if (loc === 'o') {
      if (O.rots[i] || O.kuilen.some(p => d2(p.x,p.y,xi+.5,yi+.5) < p.r**2) || S.kol.some(k => d2(k.ingang.x,k.ingang.y,xi+.5,yi+.5) < 3**2) ||
          S.mieren.some(a => hier(a) && (a.x|0) === xi && (a.y|0) === yi)) return false;
      O.rots[i] = 1; O.voer[i] = 0; vloerWijzigen();
    } else {
      if (N.gang[i] || N.steen[i] || N.ix === xi && yi === 0) return false;
      N.steen[i] = 1; N.graaf[i] = 0;
    }
  } else if (soort === 'wissen') {
    if (loc === 'o') { O.rots[i] = 0; O.voer[i] = 0; vloerWijzigen(); }
    else { if (N.gang[i] || !N.steen[i]) return false; N.steen[i] = 0; }
  } else if (soort === 'insecticide' && vloer) {
    // Abstracte spelinterventie; geen echte stoffen of gebruiksinstructies.
    for (const a of S.mieren) if (hier(a) && d2(a.x,a.y,xi+.5,yi+.5) < 3**2) sterf(a,'door een proefinterventie geraakt');
    if (loc==='n') {
      const k=S.kol[nest];
      if (k.koningin.leeft && d2(N.kx+.5,N.ky+.5,xi+.5,yi+.5) < 3**2) {k.koningin.hp-=70;if(k.koningin.hp<=0)koninginDood(k);}
    }
  } else return false;
  S.werkbankEffect = {soort,x:xi+.5,y:yi+.5,loc,nest,tot:S.t+65};
  return true;
}
function vertaalStrategie({zwart,rood,voer}) {
  if (!S || !Number.isFinite(zwart) || !Number.isFinite(rood)) return false;
  for(const [c,doel] of [[ZWART,zwart],[ROOD,rood]]) {
    const n=clamp(Math.round(doel),0,100), k=S.kol[c];
    const ploeg=S.mieren.filter(a=>a.c===c&&a.hp>0).sort((a,b)=>(b.id===S.geel)-(a.id===S.geel));
    if(ploeg.length>n){
      const ids=new Set(ploeg.slice(n).map(a=>a.id));
      S.mieren=S.mieren.filter(a=>!ids.has(a.id));
      for(const id of ids)S.volgers.delete(id);
    }
    for(let i=ploeg.length;i<n;i++)maakMier(c,i%5===4?'s':'w','n',k.nest.kx+.5,k.nest.ky+.5);
    if(n===0){k.koningin.leeft=false;k.koningin.hp=0;k.broed.length=0;}
    else if(!k.koningin.leeft){k.koningin.leeft=true;k.koningin.hp=k.koningin.max;}
  }
  if(!geel()){
    const a=S.mieren.find(a=>a.c===ZWART&&a.hp>0);
    S.geel=a?.id||0;
    if(a)a.taak='geel';
  }
  if(Number.isFinite(voer))S.kol[ZWART].voer=Math.max(0,voer);
  S.afgelopen=null;
  return true;
}
// ------------------------------------------------------------ opslaan / laden
function opslaan() {
  const enc = (ta) => Array.from(ta);
  const O = S.opp;
  return JSON.stringify({ ...S, seed, volgers: [...S.volgers], msgs: S.msgs.slice(-10),
    opp: { rots: enc(O.rots), voer: enc(O.voer), gras: enc(O.gras), kuilen: O.kuilen, spoor: O.spoor.map(enc), alarm: O.alarm.map(enc) },
    kol: S.kol.map((k) => ({ ...k, nest: { ...k.nest, gang: enc(k.nest.gang), steen: enc(k.nest.steen), graaf: enc(k.nest.graaf), dE: null, dK: null } })) });
}
function laden(json) {
  const d = JSON.parse(json);
  if(d?.versie!==1 || !Array.isArray(d.kol) || d.kol.length!==2 || d.opp?.rots?.length!==SW*SH || !Array.isArray(d.mieren))throw Error('Ongeldige spelstand');
  seed = d.seed;
  d.sandbox = d.sandbox === true;
  d.eetDrempel=Number.isFinite(d.eetDrempel)?clamp(d.eetDrempel,0,100):35;
  invoer.dx=invoer.dy=0; invoer.doel=null;
  const O = d.opp;
  d.opp = { rots: Uint8Array.from(O.rots), voer: Uint16Array.from(O.voer), gras: Uint8Array.from(O.gras), kuilen: O.kuilen,
    spoor: O.spoor ? O.spoor.map(v=>Float32Array.from(v)) : [new Float32Array(SW * SH), new Float32Array(SW * SH)], alarm: O.alarm ? O.alarm.map(v=>Float32Array.from(v)) : [new Float32Array(SW * SH), new Float32Array(SW * SH)], afst: [null, null] };
  d.volgers = new Set(d.volgers);
  for (const k of d.kol) { k.nest.gang = Uint8Array.from(k.nest.gang); k.nest.steen = Uint8Array.from(k.nest.steen); k.nest.graaf = Float32Array.from(k.nest.graaf); }
  S = d;
  for (const k of S.kol) {
    k.nest.waterDiepte = Number.isFinite(k.nest.waterDiepte) ? Math.max(0,k.nest.waterDiepte) : 0;
    k.nest.noodUitgangen=Array.isArray(k.nest.noodUitgangen)?k.nest.noodUitgangen:[];
    k.nest.waterlijn = k.nest.waterDiepte && Number.isFinite(k.nest.waterlijn) ? k.nest.waterlijn : null;
    netwerk(k);
  }
  for (let c = 0; c < 2; c++) S.opp.afst[c] = afstandVeld(S.kol[c].ingang.x | 0, S.kol[c].ingang.y | 0);
  return S;
}

return { SW, SH, NW, NH, ZWART, ROOD, KASTE, nieuwSpel, stapSpel, actie, invoer, telKolonie, capaciteit, geel, opslaan, laden, werkbank, vertaalStrategie, eetDrempel, veiligeCel, wisselMier, nestDoel,
  dierDoelen:()=>fauna.doelen(S),valDierAan:(soort,i)=>{const ok=fauna.valAan(S,soort,i);bericht(ok?'Je groep valt het dier aan. Blijf in de buurt.':'Roep eerst minstens twee zwarte mieren en ga dichterbij.','info');return ok;},
  zetBroedDeel:(f)=>{broedDeel=typeof f==='function'?f:null;},
  get S() { return S; }, luister: (f) => listeners.push(f), geluiden };
})();
if (typeof module !== 'undefined') module.exports = ML;
