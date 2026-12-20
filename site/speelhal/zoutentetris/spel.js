/* Zoutentetris — verborgen arcadespel in de Speelhal van Oefenlab.
   Ionen vallen per twee. Een aaneengesloten rij of kolom met één soort positief en één soort negatief ion
   die samen neutraal is, vormt een zout en verdwijnt. Namen en formules komen uit het Zoutenlab (kern.js).
   Alleen localStorage (prefix zoutentetris_ en via speelhal.js). */
import { pos, neg, ionF, formule, zoutNaam } from '../../scheikunde/zouten/kern.js';

const SH = window.Speelhal, M = window.Mooi, VRAGEN = window.ZT_VRAGEN || [];
/* Staand speelveld (rechtop): smal bord met grote vakken, zijkolom rechts voor score, opdracht en uitleg. */
const W = 600, H = 960, KOL = 6, RIJ = 14, VAK = 64, BX = 16, BY = 32;
const ZX = BX + KOL * VAK + 18, ZB = W - ZX - 10;   // zijkolom: begin en breedte
SH.staand = true;   // vóór draaiScherm() en groot(): niet om draaien vragen, staand vastzetten
const c = document.getElementById('c'), g = c.getContext('2d');
const $ = id => document.getElementById(id);
const RUSTIG_BEELD = SH.minderBeweging();
const OPSLAG = 'zoutentetris_voortgang';
const vg = Object.assign({ level: 0, open: 1, sterren: {}, rustig: false, vragen: false }, SH.lees(OPSLAG, {}));
const bewaarVg = () => SH.bewaar(OPSLAG, vg);

/* Levels: welke ionen vallen, hoeveel zouten je moet maken en hoe snel het gaat. */
const LEVELS = [
  { naam: 'Eenvoudig', pos: ['na', 'k'], neg: ['cl', 'br'], doel: 15, val: 0.9,
    uitleg: 'Alle ionen hebben lading 1. Een positief en een negatief ion naast of boven elkaar zijn samen neutraal: een zout.' },
  { naam: 'Lading 2', pos: ['na', 'mg', 'ca'], neg: ['cl', 's2'], doel: 15, val: 0.8,
    uitleg: 'Mg²⁺ en Ca²⁺ hebben lading 2+. Bij Cl⁻ heb je er dan twee nodig: MgCl₂. S²⁻ past precies bij Mg²⁺.' },
  { naam: 'Lading 3', pos: ['na', 'ca', 'al', 'fe3'], neg: ['cl', 's2'], doel: 15, val: 0.72,
    uitleg: 'Al³⁺ en Fe³⁺ hebben lading 3+. Met Cl⁻ heb je er drie nodig: AlCl₃.' },
  { naam: 'Samengesteld', pos: ['na', 'k', 'nh4', 'ca'], neg: ['oh', 'no3', 'so4', 'co3'], doel: 18, val: 0.68,
    uitleg: 'Samengestelde ionen: NH₄⁺, OH⁻, NO₃⁻, SO₄²⁻, CO₃²⁻. Ze blijven als één geheel bij elkaar.' },
  { naam: 'Alles door elkaar', pos: ['na', 'nh4', 'mg', 'ca', 'al'], neg: ['cl', 'oh', 'no3', 'so4', 'co3', 'po4'], doel: 20, val: 0.6,
    uitleg: 'Nu ook PO₄³⁻ (fosfaat). Kijk goed naar de ladingen!' }
];

let S = null, fase = 'menu';
const deel = new M.Deeltjes(), schud = new M.Schud();
const KLEUR = { '+': '#e23a7c', '-': '#2a86e0' }, GLOED = { '+': '#ff6fae', '-': '#5fd0ff' };
const ion = (soort, id) => ({ soort, id, q: soort === '+' ? pos(id).q : -neg(id).q, tekst: soort === '+' ? ionF(pos(id), true) : ionF(neg(id), false) });

function nieuwLevel(i) {
  const L = LEVELS[i];
  S = { i, L, bord: Array.from({ length: RIJ }, () => Array(KOL).fill(null)), stuk: null, volgend: maakStuk(L), valKlok: 0,
    zouten: 0, score: 0, combo: 0, lijst: [], tekst: [], flits: [], doelZout: null, herkansing: false, t: 0, klaar: false,
    weg: null, ketens: 0, cue: null };
  // voorspelbare start: eerst twee positieve, dan twee negatieve van dezelfde soort; daarna willekeurig
  const P0 = L.pos[0], N0 = L.neg[0];
  S.reeks = [[ion('+', P0), ion('+', P0)], [ion('-', N0), ion('-', N0)], [ion('+', P0), ion('+', P0)], [ion('-', N0), ion('-', N0)]];
  S.volgend = S.reeks.shift();
  S.doelZout = { p: P0, n: N0, naam: zoutNaam(P0, N0) }; nieuwStuk();
  info(L.naam, L.uitleg, 'Bonus ×3 als je het gevraagde zout maakt.');
}
function maakStuk(L) {
  // twee ionen met hetzelfde teken (anders is elk stuk al meteen een zout); vaak twee dezelfde
  const plus = Math.random() < 0.5, lijst = plus ? L.pos : L.neg, kies = () => lijst[(Math.random() * lijst.length) | 0];
  const a = kies(), b = Math.random() < 0.6 ? a : kies();
  return [ion(plus ? '+' : '-', a), ion(plus ? '+' : '-', b)];
}
function nieuwStuk() {
  S.stuk = { blok: S.volgend, x: (KOL / 2 | 0) - 1, y: 0, rot: 0 };   // rot 0: naast elkaar, 1: boven elkaar
  S.volgend = S.reeks && S.reeks.length ? S.reeks.shift() : maakStuk(S.L);
  if (!past(S.stuk.x, S.stuk.y, S.stuk.rot)) gameOver();
}
function nieuwDoel() {
  const L = S.L, p = L.pos[(Math.random() * L.pos.length) | 0], n = L.neg[(Math.random() * L.neg.length) | 0];
  S.doelZout = { p, n, naam: zoutNaam(p, n) };
}
const cellen = (x, y, rot) => rot === 0 ? [[x, y], [x + 1, y]] : rot === 1 ? [[x, y], [x, y + 1]] : rot === 2 ? [[x + 1, y], [x, y]] : [[x, y + 1], [x, y]];
function past(x, y, rot) {
  return cellen(x, y, rot).every(([a, b]) => a >= 0 && a < KOL && b >= 0 && b < RIJ && !S.bord[b][a]);
}
function beweeg(dx) { const s = S.stuk; if (past(s.x + dx, s.y, s.rot)) s.x += dx; }
function draai() {
  const s = S.stuk, r = (s.rot + 1) % 4;
  if (past(s.x, s.y, r)) s.rot = r; else if (past(s.x - 1, s.y, r)) { s.x--; s.rot = r; }
}
function zak() {
  const s = S.stuk;
  if (past(s.x, s.y + 1, s.rot)) { s.y++; return true; }
  const geland = cellen(s.x, s.y, s.rot);
  geland.forEach(([a, b], k) => { S.bord[b][a] = s.blok[k]; });
  S.stuk = null; S.combo = 0; S.keten = 0; zwaartekracht(); SH.klank('tik');
  losOp();
  if (!S.weg) { bijna(s.blok); if (fase === 'spel' && !S.klaar) nieuwStuk(); }
  return false;
}
function val() { while (zak()); }
function zwaartekracht() {
  for (let x = 0; x < KOL; x++) {
    const kolom = []; for (let y = RIJ - 1; y >= 0; y--) if (S.bord[y][x]) kolom.push(S.bord[y][x]);
    for (let y = RIJ - 1, k = 0; y >= 0; y--, k++) S.bord[y][x] = kolom[k] || null;
  }
}

/* Zoek groepen in rijen en kolommen: aaneengesloten, één soort + en één soort −, samen neutraal. */
function zoekZouten() {
  const gevonden = [];
  const bekijk = (vakken) => {
    for (let a = 0; a < vakken.length; a++) {
      let som = 0, P = null, N = null;
      for (let b = a; b < vakken.length && b < a + 6; b++) {
        const [x, y] = vakken[b], z = S.bord[y][x]; if (!z) break;
        if (z.soort === '+') { if (P && P !== z.id) break; P = z.id; } else { if (N && N !== z.id) break; N = z.id; }
        som += z.q;
        if (som === 0 && P && N) { gevonden.push({ vakken: vakken.slice(a, b + 1), p: P, n: N }); break; }
      }
    }
  };
  for (let y = 0; y < RIJ; y++) bekijk(Array.from({ length: KOL }, (_, x) => [x, y]));
  for (let x = 0; x < KOL; x++) bekijk(Array.from({ length: RIJ }, (_, y) => [x, y]));
  return gevonden;
}
function losOp() {
  {
    const gev = zoekZouten(); if (!gev.length) return;
    S.keten = (S.keten || 0) + 1; if (S.keten >= 2) S.ketens++;
    const weg = new Set();
    for (const z of gev) {
      if (z.vakken.some(([x, y]) => weg.has(x + ',' + y))) continue;
      z.vakken.forEach(([x, y]) => weg.add(x + ',' + y));
      S.combo++; S.zouten++;
      const f = formule(z.p, z.n), naam = zoutNaam(z.p, z.n), doel = S.doelZout && S.doelZout.p === z.p && S.doelZout.n === z.n;
      const punten = 100 * z.vakken.length * S.keten * (doel ? 3 : 1);   // een echte ketting (na het zakken) telt dubbel, driedubbel, …
      S.score += punten;
      const [mx, my] = z.vakken[(z.vakken.length / 2) | 0];
      zweef(f + '  ' + naam + (doel ? '  ×3!' : '') + (S.keten > 1 ? '  KETTING ×' + S.keten : ''), BX + mx * VAK + VAK / 2, BY + my * VAK, doel ? '#ffe14d' : '#5dff8f');
      SH.klank(S.keten > 1 ? 'raak' : 'goed', 4 * S.keten);
      S.lijst.unshift({ f, naam }); S.lijst.length = Math.min(S.lijst.length, 6);
      $('melding').textContent = 'Zout gevormd: ' + f + ', ' + naam + '.';
      if (doel) nieuwDoel();
      const cx = z.vakken.reduce((t, [x]) => t + x, 0) / z.vakken.length, cy = z.vakken.reduce((t, [, y]) => t + y, 0) / z.vakken.length;
      S.groepen = (S.groepen || []).concat([{ vakken: z.vakken, cx, cy }]);
      if (S.keten > 1) schud.start(Math.min(7, 2 + S.keten), 0.3);
    }
    S.weg = { cellen: weg, t: RUSTIG_BEELD ? 0.5 : 0.42, t0: RUSTIG_BEELD ? 0.5 : 0.42 };
  }
}
/* Na de animatie: weg met de groep, alles zakt, en kijk of er een ketting volgt. */
function wegKlaar() {
  S.weg.cellen.forEach(k => { const [x, y] = k.split(',').map(Number); const z = S.bord[y][x]; if (z) deel.knal(BX + x * VAK + VAK / 2, BY + y * VAK + VAK / 2, GLOED[z.soort], 10, 150, 0.6, 3); S.bord[y][x] = null; });
  S.weg = null; S.groepen = [];
  zwaartekracht();
  if (S.zouten >= S.L.doel) return levelKlaar();
  losOp();
  if (!S.weg && fase === 'spel' && !S.klaar) nieuwStuk();
}
/* Bijna neutraal: het stuk landde in een rij of kolom van één soort + en één soort −, maar het klopt nog net niet. */
function bijna(blok) {
  let beste = null;
  const bekijk = vakken => {
    let run = [], som = 0, P = null, N = null;
    const sluit = () => { if (run.length >= 2 && P && N && som !== 0 && Math.abs(som) <= 2 && run.some(([x, y]) => blok.includes(S.bord[y][x])) && (!beste || Math.abs(som) < Math.abs(beste))) beste = som; run = []; som = 0; P = N = null; };
    for (const [x, y] of vakken) {
      const z = S.bord[y][x]; if (!z) { sluit(); continue; }
      if ((z.soort === '+' && P && P !== z.id) || (z.soort === '-' && N && N !== z.id)) sluit();
      if (z.soort === '+') P = z.id; else N = z.id;
      som += z.q; run.push([x, y]);
    }
    sluit();
  };
  for (let y = 0; y < RIJ; y++) bekijk(Array.from({ length: KOL }, (_, x) => [x, y]));
  for (let x = 0; x < KOL; x++) bekijk(Array.from({ length: RIJ }, (_, y) => [x, y]));
  if (beste == null) return;
  const nodig = -beste, t = (nodig > 0 ? '+' : '−') + Math.abs(nodig);
  S.cue = { tekst: 'BIJNA: nog ' + t + ' nodig', t: 1.6 };
  SH.klank('bijna'); $('melding').textContent = 'Bijna neutraal: er is nog lading ' + t + ' nodig.';
}
/* Welke vakken zouden wegvallen als het stuk op de spookplek landt? Die markeren we vooraf. */
function voorspel(spook, blok) {
  const kopie = S.bord.map(r => r.slice());
  spook.forEach(([a, b], k) => { kopie[b][a] = blok[k]; });
  const echt = S.bord; S.bord = kopie;
  const gev = zoekZouten(); S.bord = echt;
  const uit = new Set(); gev.forEach(z => z.vakken.forEach(([x, y]) => uit.add(x + ',' + y)));
  return uit;
}

/* Zwevende zoutnaam. Staat er al een tekst op die plek, dan komt de nieuwe erboven (of eronder). */
const ZWEEF_FONT = '700 20px "Atkinson Hyperlegible", sans-serif', REGEL = 28;
function zweef(tekst, x, y, kleur) {
  g.font = ZWEEF_FONT; const b = g.measureText(tekst).width + 12;
  x = Math.max(b / 2 + 4, Math.min(W - b / 2 - 4, x));
  const botst = yy => S.tekst.some(t => Math.abs(t.y - yy) < REGEL && Math.abs(t.x - x) < (t.b + b) / 2);
  let kies = y;
  for (let k = 1; k < 30 && (botst(kies) || kies < 30 || kies > H - 10); k++) kies = y + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * REGEL;
  S.tekst.push({ tekst, x, y: kies, b, kleur, t: 2.2 });
}

/* ---------- update en tekenen ---------- */
let snel = false;
function update(dt) {
  S.t += dt;
  if (S.cue) { S.cue.t -= dt; if (S.cue.t <= 0) S.cue = null; }
  if (S.weg) {
    S.weg.t -= dt;
    S.tekst.forEach(t => { t.t -= dt; t.y -= 18 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0); deel.update(dt);
    if (S.weg.t <= 0) wegKlaar();
    return;
  }
  if (!S.stuk) return;
  S.valKlok += dt;
  const tempo = snel ? 0.05 : S.L.val * (vg.rustig ? 1.8 : 1);
  if (S.valKlok >= tempo) { S.valKlok = 0; zak(); }
  S.tekst.forEach(t => { t.t -= dt; t.y -= 18 * dt; }); S.tekst = S.tekst.filter(t => t.t > 0);
  S.flits.forEach(f => f.t -= dt); S.flits = S.flits.filter(f => f.t > 0);
  deel.update(dt);
}
function zoutProef() {return !M.isRetro();}
function ztShape(x,y,s,k) {
  const p=new Path2D();
  p.moveTo(x+k,y);p.lineTo(x+s-k,y);p.lineTo(x+s,y+k);p.lineTo(x+s,y+s-k);
  p.lineTo(x+s-k,y+s);p.lineTo(x+k,y+s);p.lineTo(x,y+s-k);p.lineTo(x,y+k);p.closePath();return p;
}
// Game tokens only: facets distinguish these tiles visually, not scientific ion shapes.
function ztCrystal(z,px,py,a) {
  g.save();g.globalAlpha=a;
  const x=px+2,y=py+2,s=VAK-4, k=z.q>0?5:12, kl=KLEUR[z.soort];
  const p=ztShape(x,y,s,k),inner=ztShape(x+5,y+5,s-10,Math.max(3,k-3));
  const grada=g.createLinearGradient(x,y,x+s,y+s);
  grada.addColorStop(0,M.mix(kl,.66));grada.addColorStop(.24,kl);
  grada.addColorStop(.66,M.mix(kl,-.42));grada.addColorStop(1,M.mix(kl,-.74));
  g.fillStyle=grada;g.fill(p);g.strokeStyle=M.mix(kl,-.32);g.lineWidth=1;g.stroke(p);
  const binnen=g.createLinearGradient(x,y,x,y+s);
  binnen.addColorStop(0,M.mix(kl,-.40));binnen.addColorStop(1,M.mix(kl,-.57));
  g.fillStyle=binnen;g.fill(inner);
  g.strokeStyle=M.mix(kl,.54);g.lineWidth=.9;g.stroke(inner);
  g.strokeStyle='#ffffffad';g.lineWidth=1.6;
  g.beginPath();g.moveTo(x+2,y+k);g.lineTo(x+k,y+2);g.lineTo(x+s-k,y+2);g.stroke();
  const bx=px+VAK/2, by=py+14;
  g.fillStyle=M.mix(kl,.72);g.strokeStyle='#14142b';g.lineWidth=1;
  g.beginPath();if(z.q>0)g.roundRect(bx-6,by-5,12,10,2);else{g.moveTo(bx,by-6);g.lineTo(bx+7,by);g.lineTo(bx,by+6);g.lineTo(bx-7,by);g.closePath();}g.fill();g.stroke();
  g.strokeStyle='#131629';g.lineWidth=1.4;g.beginPath();g.moveTo(bx-3,by);g.lineTo(bx+3,by);if(z.q>0){g.moveTo(bx,by-3);g.lineTo(bx,by+3);}g.stroke();
  g.textAlign='center';g.fillStyle='#fff';g.font=passend(z.tekst,VAK-14,24,700,13);
  g.fillText(z.tekst,bx,py+VAK/2+12);
  g.restore();
}
function ztFrame() {
  const w=KOL*VAK,h=RIJ*VAK,gr=g.createLinearGradient(0,BY,0,BY+h);
  gr.addColorStop(0,'#6772a4');gr.addColorStop(.38,'#262349');gr.addColorStop(1,'#494066');
  g.fillStyle=gr;g.beginPath();g.roundRect(BX-8,BY-8,w+16,h+16,10);g.fill();
  g.fillStyle='#121124';g.fillRect(BX,BY,w,h);
  for(let j=0;j<RIJ;j++)for(let i=0;i<KOL;i++){
    const x=BX+i*VAK,y=BY+j*VAK;
    g.fillStyle=(i+j)%2?'#17152a':'#1b1830';g.fillRect(x+1,y+1,VAK-2,VAK-2);
  }
  g.strokeStyle='#ded1fe68';g.lineWidth=1.2;g.strokeRect(BX-.5,BY-.5,w+1,h+1);
}
function ztKaarten() {
  const cards=[[26,112,'#292442'],[150,86,'#39304b'],[247,99,'#292442'],[355,101,'#292442'],[574,316,'#292442']];
  for(const [top,h,col] of cards) {
    g.fillStyle=col;g.strokeStyle='#9380bd55';g.lineWidth=1.4;g.beginPath();
    g.roundRect(ZX-6,top,ZB+12,h,8);g.fill();g.stroke();
  }
}

function tekenBlok(z, px, py, alfa) {
  if(zoutProef()){ztCrystal(z,px,py,alfa||1);return;}
  g.globalAlpha = alfa || 1;
  M.blok(g, px + 2, py + 2, VAK - 4, VAK - 4, KLEUR[z.soort], 7);
  g.globalAlpha = (alfa || 1) * 0.6; g.strokeStyle = '#ffffff'; g.lineWidth = 1.5;
  g.beginPath(); g.roundRect(px + 2.5, py + 2.5, VAK - 5, VAK - 5, 7); g.stroke();
  g.globalAlpha = alfa || 1;
  g.fillStyle = '#fff'; g.textAlign = 'center';
  g.font = passend(z.tekst, VAK - 10, 26, 700, 14);
  g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.5)'; g.strokeText(z.tekst, px + VAK / 2, py + VAK / 2 + 8); g.fillText(z.tekst, px + VAK / 2, py + VAK / 2 + 8);
  g.globalAlpha = 1;
}
/* Grootste lettergrootte (van basis naar min) waarbij de tekst binnen maxB past. Gemeten waarden worden onthouden. */
const MAAT = new Map();
try { document.fonts.addEventListener('loadingdone', () => MAAT.clear()); } catch (e) {}
function passend(tekst, maxB, basis, gewicht, min, fam) {
  fam = fam || '"Atkinson Hyperlegible", "Share Tech Mono", sans-serif';
  const sleutel = tekst + '|' + maxB + '|' + basis + '|' + gewicht + '|' + fam;
  let f = MAAT.get(sleutel);
  if (!f) {
    let s = basis;
    for (; s > min; s--) { g.font = gewicht + ' ' + s + 'px ' + fam; if (g.measureText(tekst).width <= maxB) break; }
    f = gewicht + ' ' + s + 'px ' + fam; MAAT.set(sleutel, f);
  }
  return f;
}
const PIX = '"Press Start 2P", monospace';
function kop(tekst, y) { g.fillStyle = '#ffe14d'; g.font = passend(tekst, ZB, 11, 400, 7, PIX); g.fillText(tekst, ZX, y); }
function regel(tekst, y, kleur, basis) { g.fillStyle = kleur; g.font = passend(tekst, ZB, basis || 16, 700, 11); g.fillText(tekst, ZX, y); }
function teken(dt) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.save(); schud.toepassen(g, dt || 0);
  M.achtergrond(g, W, H, S.t, '#120a2e', '#2a0f3e', '#b38cff');
  if(zoutProef())ztFrame(); else {
  // bord met neonrand
  g.fillStyle = 'rgba(7,6,15,.78)'; g.fillRect(BX - 6, BY - 6, KOL * VAK + 12, RIJ * VAK + 12);
  const rand = new Path2D(); rand.roundRect(BX - 6, BY - 6, KOL * VAK + 12, RIJ * VAK + 12, 6);
  M.neon(g, rand, '#b38cff', 3);
  g.strokeStyle = 'rgba(179,140,255,.12)'; g.lineWidth = 1;
  for (let x = 1; x < KOL; x++) { g.beginPath(); g.moveTo(BX + x * VAK, BY); g.lineTo(BX + x * VAK, BY + RIJ * VAK); g.stroke(); }
  for (let y = 1; y < RIJ; y++) { g.beginPath(); g.moveTo(BX, BY + y * VAK); g.lineTo(BX + KOL * VAK, BY + y * VAK); g.stroke(); }
  }
  const groepVan = new Map(); (S.groepen || []).forEach(gr => gr.vakken.forEach(([x, y]) => groepVan.set(x + ',' + y, gr)));
  for (let y = 0; y < RIJ; y++) for (let x = 0; x < KOL; x++) {
    const z = S.bord[y][x]; if (!z) continue;
    const gr = S.weg && groepVan.get(x + ',' + y);
    if (gr) {   // de groep trekt samen naar het midden en vervaagt: zo zie je welke ionen samen het zout vormden
      const k = 1 - S.weg.t / S.weg.t0, px = BX + (x + (gr.cx - x) * k) * VAK, py = BY + (y + (gr.cy - y) * k) * VAK;
      M.gloed(g, px + VAK / 2, py + VAK / 2, VAK, '#5dff8f', 0.5 * (1 - k));
      tekenBlok(z, px, py, 1 - 0.6 * k);
      g.strokeStyle = '#5dff8f'; g.lineWidth = 3; g.strokeRect(px + 2, py + 2, VAK - 4, VAK - 4);
    } else tekenBlok(z, BX + x * VAK, BY + y * VAK);
  }
  for (const f of S.flits) { g.fillStyle = `rgba(255,255,255,${f.t * 1.5})`; g.fillRect(BX + f.x * VAK, BY + f.y * VAK, VAK, VAK); }
  let spook = null;
  if (S.stuk) {
    const s = S.stuk; let gy = s.y; while (past(s.x, gy + 1, s.rot)) gy++;
    spook = cellen(s.x, gy, s.rot);
    spook.forEach(([a, b], k) => M.gloed(g, BX + a * VAK + VAK / 2, BY + b * VAK + VAK / 2, VAK * 0.95, GLOED[s.blok[k].soort], 0.35));
    spook.forEach(([a, b], k) => tekenBlok(s.blok[k], BX + a * VAK, BY + b * VAK, 0.3));
    // precies de ionen die met deze landing een zout vormen: groene stippelrand
    const reactie = voorspel(spook, s.blok);
    if (reactie.size) { g.save(); g.strokeStyle = '#5dff8f'; g.lineWidth = 3; g.setLineDash([7, 5]);
      reactie.forEach(k => { const [x, y] = k.split(',').map(Number); g.strokeRect(BX + x * VAK + 4, BY + y * VAK + 4, VAK - 8, VAK - 8); }); g.restore(); }
    cellen(s.x, s.y, s.rot).forEach(([a, b], k) => tekenBlok(s.blok[k], BX + a * VAK, BY + b * VAK));
  }
  deel.teken(g);
  M.vignet(g, W, H, 0.45);
  g.restore();
  if(zoutProef())ztKaarten();
  if (spook && S.stuk) tekenLading(spook, S.stuk.blok);
  // zijkolom rechts: level, score, opdracht, volgende, legenda en gemaakte zouten
  const L = S.L; g.textAlign = 'left';
  g.font = '13px ' + PIX; g.fillStyle = '#ffe14d'; g.fillText('LEVEL ' + (S.i + 1), ZX, 44);
  g.fillStyle = '#ecf3ff'; g.font = '15px ' + PIX; g.fillText(String(S.score).padStart(6, '0'), ZX, 76);
  regel('Zouten: ' + S.zouten + ' / ' + L.doel, 108, '#b9c3dd', 17);
  g.fillStyle = '#3a3160'; g.fillRect(ZX, 118, ZB, 10); g.fillStyle = '#5dff8f'; g.fillRect(ZX, 118, ZB * Math.min(1, S.zouten / L.doel), 10);
  kop('MAAK (×3):', 166);
  regel(S.doelZout.naam, 194, '#fff', 20);
  regel('Welke ionen nodig?', 220, '#b9c3dd', 17);
  kop('VOLGENDE', 260);
  S.volgend.forEach((z, k) => tekenBlok(z, ZX + k * VAK, 270));
  g.textAlign = 'left';
  (zoutProef() ? ['+  Positief','−  Negatief','0  Neutraal zout'] : ['Roze = positief', 'Blauw = negatief', 'Neutraal = zout']).forEach((r, k) => regel(r, 482 + k * 26, '#b9c3dd', 18));
  kop('GEMAAKT:', 582);
  S.lijst.slice(0, 5).forEach((z, k) => { const kl = k ? '#b9c3dd' : '#5dff8f'; regel(z.f, 612 + k * 54, kl, 20); regel(z.naam, 634 + k * 54, kl, 16); });
  if (S.cue) { g.globalAlpha = Math.min(1, S.cue.t * 2); g.font = '700 22px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center';
    const bw = g.measureText(S.cue.tekst).width + 24, cx = BX + KOL * VAK / 2; g.fillStyle = 'rgba(7,6,15,.9)'; g.beginPath(); g.roundRect(cx - bw / 2, BY + 10, bw, 36, 8); g.fill();
    g.strokeStyle = '#ffe14d'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#ffe14d'; g.fillText(S.cue.tekst, cx, BY + 36); g.globalAlpha = 1; }
  g.textAlign = 'center'; g.font = ZWEEF_FONT;
  for (const t of S.tekst) { g.globalAlpha = Math.min(1, t.t); g.lineWidth = 4; g.strokeStyle = 'rgba(7,6,15,.9)'; g.strokeText(t.tekst, t.x, t.y); g.fillStyle = t.kleur; g.fillText(t.tekst, t.x, t.y); }
  g.globalAlpha = 1;
  M.naTeken(c);
}

/* Totale lading van de rij en de kolom waar het stuk zou landen (ionen die aan elkaar vast liggen). */
function tekenLading(spook, blok) {
  const bij = new Map(spook.map(([a, b], k) => [a + ',' + b, blok[k]]));
  const op = (x, y) => bij.get(x + ',' + y) || (S.bord[y] && S.bord[y][x]);
  const som = (x, y, dx, dy) => { let t = 0; for (let k = 1; ; k++) { const z = op(x + dx * k, y + dy * k); if (!z) break; t += z.q; } return t; };
  const [x0, y0] = spook[0], [x1, y1] = spook[spook.length - 1];
  const rijQ = op(x0, y0).q + (y0 === y1 && x1 !== x0 ? op(x1, y1).q : 0) + som(Math.min(x0, x1), y0, -1, 0) + som(Math.max(x0, x1), y0, 1, 0);
  const onder = Math.max(y0, y1), xk = y0 === y1 ? x0 : x0;
  let kolQ = 0; for (let y = onder; y < RIJ; y++) { const z = op(xk, y); if (!z) break; kolQ += z.q; }
  for (let y = Math.min(y0, y1); y < onder; y++) { const z = op(xk, y); if (z) kolQ += z.q; }
  const t = q => q === 0 ? '0 ✓' : (q > 0 ? '+' : '−') + Math.abs(q);
  g.textAlign = 'left'; kop('LADING BIJ', 372); kop('LANDEN', 388);
  regel('rij: ' + t(rijQ), 416, rijQ === 0 ? '#5dff8f' : '#ecf3ff', 19);
  regel('kolom: ' + t(kolQ), 442, kolQ === 0 ? '#5dff8f' : '#ecf3ff', 19);

}

/* ---------- einde ---------- */
function levelKlaar() {
  S.klaar = true;
  const sterren = vg.rustig ? 1 : 1 + (S.ketens > 0 ? 1 : 0) + (S.herkansing ? 0 : 1); SH.klank('record');
  vg.sterren[S.i] = Math.max(vg.sterren[S.i] || 0, sterren); vg.open = Math.max(vg.open, Math.min(LEVELS.length, S.i + 2)); bewaarVg();
  eind('LEVEL GEHAALD!', `Je maakte ${S.zouten} zouten in ${Math.round(S.t)} seconden, met ${S.ketens} ketting(en). Score: ${S.score}.`, sterren, true);
}
function gameOver() {
  if (vg.vragen && !S.herkansing && VRAGEN.length) return stelVraag();
  SH.klank('fout');
  S.klaar = true; eind('VOL!', `Het bord liep vol. Je maakte ${S.zouten} zouten. Score: ${S.score}.`, 0, false);
}
function eind(titel, tekst, sterren, gehaald) {
  $('eindTitel').textContent = titel; $('eindTekst').textContent = tekst;
  $('eindSterren').textContent = '★'.repeat(sterren) + '☆'.repeat(3 - sterren);
  $('eindOpname').textContent = 'Sterren: level gehaald · minstens één ketting (zout na het zakken) · zonder herkansing. Laatste zouten: ' + S.lijst.map(z => z.f).join(', ');
  $('volgende').hidden = !(gehaald && S.i + 1 < LEVELS.length);
  S.eindScore = S.score;
  $('eindRecord').hidden = !SH.isRecord('zoutentetris', S.score);
  $('bewaar').disabled = false; $('letters').value = '';
  toon('eind'); $('melding').textContent = titel + '. ' + tekst;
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
      if (i === v.a) {
        $('vraagUitleg').innerHTML = '<span class="goed">✓ Goed!</span> ' + (v.u || '');
        setTimeout(() => { for (let y = 0; y < 5; y++) S.bord[y].fill(null); zwaartekracht(); nieuwStuk(); toon('spel'); }, 1600);
      } else {
        $('vraagUitleg').innerHTML = '<span class="fout">✗ Helaas.</span> Het goede antwoord is: <b>' + v.o[v.a] + '</b>. ' + (v.u || '');
        $('vraagSla').textContent = 'Verder';
      }
    };
    box.appendChild(b);
  });
  $('vraagSla').textContent = 'Overslaan';
  $('vraagSla').onclick = () => { S.klaar = true; eind('VOL!', `Het bord liep vol. Je maakte ${S.zouten} zouten. Score: ${S.score}.`, 0, false); };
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
function info(kop, tekst, tip) {
  $('info').innerHTML = '<b>' + kop.toUpperCase() + '</b>' + tekst + (tip ? '<span class="tip">▶ ' + tip + '</span>' : '');
  $('melding').textContent = kop + '. ' + tekst; pas();
}
function vulMenu() {
  M.lookKnoppen();
  $('rustig').setAttribute('aria-pressed', String(vg.rustig)); $('vragen').setAttribute('aria-pressed', String(!!vg.vragen));
  const box = $('levelknoppen');
  box.innerHTML = LEVELS.map((L, i) => `<button class="keuze" data-level="${i}" aria-pressed="${i === vg.level}" ${i >= vg.open ? 'disabled' : ''}>${i + 1}. ${L.naam} ${'★'.repeat(vg.sterren[i] || 0)}${i >= vg.open ? ' (op slot)' : ''}</button>`).join('');
  box.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { vg.level = +b.dataset.level; bewaarVg(); vulMenu(); });
  const r = SH.ranglijst('zoutentetris');
  $('records').innerHTML = r.length ? '<caption class="klein">Records op dit apparaat</caption>' +
    r.slice(0, 5).map((x, i) => `<tr><td>${i + 1}.</td><td>${x.naam}</td><td>${x.score}</td></tr>`).join('') : '';
}
function start(i) { SH.groot(); vg.level = i; bewaarVg(); nieuwLevel(i); toon('spel'); SH.klank('start'); }
function pauze() { if (fase === 'spel') toon('pauze'); else if (fase === 'pauze') toon('spel'); }
function actie(a) {
  if (fase !== 'spel' || !S || !S.stuk) return;
  if (a === 'links') beweeg(-1); else if (a === 'rechts') beweeg(1); else if (a === 'draai') draai();
  else if (a === 'omlaag') zak(); else if (a === 'val') val();
}
addEventListener('keydown', e => {
  if (e.target === $('letters')) return;
  const k = { ArrowLeft: 'links', ArrowRight: 'rechts', ArrowUp: 'draai', ArrowDown: 'omlaag', ' ': 'val' }[e.key];
  if (k && fase === 'spel') { e.preventDefault(); if (k === 'omlaag') snel = true; else actie(k); }
  if (e.key === 'p' || e.key === 'P') pauze();
  if ((e.key === 'r' || e.key === 'R') && fase === 'eind' && S) start(S.i);
});
addEventListener('keyup', e => { if (e.key === 'ArrowDown') snel = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden && fase === 'spel') pauze(); });
document.querySelectorAll('[data-actie]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); actie(b.dataset.actie); }));
document.querySelectorAll('[data-actie]').forEach(b => b.addEventListener('keydown', e => { if (e.key === 'Enter') actie(b.dataset.actie); }));
// vegen op het speelveld: links/rechts schuiven, tikken = draaien, omlaag vegen = vallen
let veeg = null;
c.addEventListener('pointerdown', e => { if (fase === 'spel') veeg = { x: e.clientX, y: e.clientY, t: performance.now() }; });
c.addEventListener('pointerup', e => {
  if (!veeg) return; const dx = e.clientX - veeg.x, dy = e.clientY - veeg.y; veeg = null;
  if (Math.abs(dx) < 15 && Math.abs(dy) < 15) actie('draai');
  else if (dy > 60 && Math.abs(dy) > Math.abs(dx)) actie('val');
  else if (Math.abs(dx) > 20) for (let i = 0; i < Math.min(4, Math.round(Math.abs(dx) / 40) || 1); i++) actie(dx > 0 ? 'rechts' : 'links');
});
$('knopPauze').onclick = pauze; $('verder').onclick = pauze;
$('stoppen').onclick = () => { S = null; vulMenu(); toon('menu'); };
$('rustig').onclick = () => { vg.rustig = !vg.rustig; bewaarVg(); vulMenu(); };
$('vragen').onclick = () => { vg.vragen = !vg.vragen; bewaarVg(); vulMenu(); };
SH.geluidKnop($('geluid'));
if (location.hash === '#test') window.__ZT = { S: () => S, fase: () => fase, actie, ion, gameOver: () => gameOver() };
$('start').onclick = () => start(vg.level);
$('opnieuw').onclick = () => start(S.i);
$('volgende').onclick = () => start(S.i + 1);
$('naarMenu').onclick = () => { S = null; vulMenu(); toon('menu'); };
$('bewaar').onclick = () => { SH.voegToe('zoutentetris', $('letters').value || 'AAA', S.eindScore); $('bewaar').disabled = true; $('eindRecord').hidden = true; };

let vorige = 0;
function lus(nu) {
  const dt = Math.min(0.05, (nu - vorige) / 1000 || 0); vorige = nu;
  if (fase === 'spel' && S && !S.klaar && !SH.draaiActief()) update(dt);
  if (S) teken(dt); else { g.fillStyle = '#120a2e'; g.fillRect(0, 0, W, H); }
  requestAnimationFrame(lus);
}
/* Breed scherm (laptop, digibord): uitleg naast het veld in plaats van eronder, dan wordt het staande veld hoger. */
const NEP_INFO = { offsetHeight: 1 };
function pas() {
  const de = document.documentElement, vw = de.clientWidth || innerWidth, vh = de.clientHeight || innerHeight, b = document.body;
  const bedH = $('bediening').offsetHeight || 60, cw = (vh - bedH - 9) * W / H;
  const naast = vh > 500 && !b.classList.contains('vol') && (vw - cw) / 2 >= 200;
  b.classList.toggle('naast', naast);
  SH.pasAan(c, W, H, naast ? NEP_INFO : $('info'), $('bediening'));
  de.style.setProperty('--veldb', c.style.width || '0px');
}
addEventListener('resize', pas); addEventListener('load', pas); addEventListener('orientationchange', () => setTimeout(pas, 200));
SH.draaiScherm();
pas(); vulMenu(); toon('menu');
requestAnimationFrame(lus);
