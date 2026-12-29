/* Waterlab — ijs, water en waterdamp.
   Eén module: beelden (bekerglas op de brander, thermometer, faseovergangen, neerslag, fasebalk),
   het temperatuur-tijddiagram, het vergrootglas, en de drie werkvormen Oefenen, Vrij proberen en Uitleg.
   Het warmtemodel staat in warmte.js (met tests in bronnen/waterlab/tests/). */
import {glasDef,ijsDef,thermoDefs,bekerAchter,bekerVoor,waterSpiegel,driepootBeeld,ijsblok,belBeeld,nevelBeeld,thermometerHuls,rodeKolom} from './beeldstijl.js';
import {BAK,AANTAL,VLOEISTOFLIJN,maakFaseModel,stelFaseTemperatuur,stapFaseModel,faseBanden} from './fasedeeltjes.js';
import {nieuweOvergangsloep,stelLoep,stapOvergangsloep,loepBeeld} from './overgangsloep.js';
import {overgangVak} from './faseovergangbeeld.js';
import {neerslagVak} from './neerslagbeeld.js';
import {branderSVG} from '../../gedeeld/brander.js';
import {maakWater, stap, M, vloeibaar, smeltpunt, KAMER, temperatuurBij, positieBij} from './warmte.js';
import {KOOKVERGELIJK, kookmomentBellen} from './uitleg-fasen.js';
import '../../gedeeld/uitleghulp.js';
import {leesGetal} from '../../gedeeld/nakijken.js';
import {HULP} from './uitleghulp.js';

/* ================= hulpjes ================= */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const fmt = (x, d = 0) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ','); return /^-0(,0+)?$/.test(s) ? s.slice(1) : s.replace('-', '−'); };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const INK = '#1d211c', GRIJS = '#5b6558';
const APP = 'waterlab';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const stil = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const vakKleur = () => getComputedStyle(document.body).getPropertyValue('--vak').trim() || '#c2410c';

/* ================= gegevens ================= */
const ONDERDELEN = [
  {id: 'fasen', t: 'IJs, water, waterdamp', d: 'De drie fasen in de praktijk. Waarom een sneeuwkristal een zeshoek is.', ex: 'ijsblokje → vast'},
  {id: 'neerslag', t: 'Neerslag', d: 'Regen, dauw, sneeuw, hagel, rijp en ijzel herkennen.', ex: 'rijp op het gras → vast'},
  {id: 'thermo', t: 'De thermometer', d: 'Reservoir, stijgbuis en schaalverdeling. Waarom de vloeistof stijgt. Soorten thermometers.', ex: 'warmer → vloeistof zet uit'},
  {id: 'schaal', t: 'Een schaal maken en aflezen', d: 'IJken met smeltend ijs en kokend water. Aflezen, ook onder 0 °C.', ex: '0 °C en 100 °C, tien gelijke stappen'},
  {id: 'overgang', t: 'Zes faseovergangen', d: 'Smelten, stollen, verdampen, condenseren, rijpen en vervluchtigen. Ook bij het weer.', ex: 'dauw → condenseren'},
  {id: 'koken', t: 'Water koken', d: 'Luchtbelletjes, dampbellen en koken bij 100 °C.', ex: 'dampbellen halen het oppervlak → koken'},
  {id: 'punten', t: 'Kookpunt en smeltpunt', d: 'Stofeigenschappen, zout op de weg en het temperatuur-tijddiagram.', ex: 'vlak stuk = smelten of koken'},
  {id: 'door', t: 'Alles door elkaar', d: 'Opgaven uit alle onderdelen door elkaar. Zo onthoud je het beter.', ex: ''},
];
const OVERGANGEN = [
  {n: 'smelten', van: 'vast', naar: 'vloeibaar', w: 'erbij', vb: 'Zuiver ijs smelt bij 0 °C als het warmte opneemt.'},
  {n: 'stollen', van: 'vloeibaar', naar: 'vast', w: 'eraf', vb: 'Water bevriest tot ijs onder 0 °C. Bij water zeg je ook: bevriezen.'},
  {n: 'verdampen', van: 'vloeibaar', naar: 'gas', w: 'erbij', vb: 'Een plas regenwater verdwijnt langzaam.'},
  {n: 'condenseren', van: 'gas', naar: 'vloeibaar', w: 'eraf', vb: 'In een koude nacht ontstaan druppels op het gras: dauw.'},
  {n: 'rijpen', van: 'gas', naar: 'vast', w: 'eraf', vb: 'Op koude takken onder het vriespunt kan waterdamp direct ijskristallen vormen: rijp.'},
  {n: 'vervluchtigen', van: 'vast', naar: 'gas', w: 'erbij', vb: 'Een laag sneeuw verdwijnt langzaam, ook als het vriest.'},
];
const NEERSLAG = [
  {n: 'regen', f: 'vloeibaar', b: 'druppels water die uit de wolken vallen', o: 'Waterdamp condenseert in de wolk tot druppels. Zijn ze zwaar genoeg, dan vallen ze.'},
  {n: 'dauw', f: 'vloeibaar', b: 'kleine waterdruppeltjes die ’s ochtends op grassprieten en bladeren zitten', o: 'In een koele nacht condenseert onzichtbare waterdamp uit de lucht tot vloeibare druppeltjes op het gras.'},
  {n: 'sneeuw', f: 'vast', b: 'zeshoekige ijskristallen die uit de wolken dwarrelen', o: 'Hoog in een koude wolk rijpt waterdamp tot ijskristallen.'},
  {n: 'hagel', f: 'vast', b: 'harde bolletjes ijs die uit een buienwolk vallen', o: 'Druppels gaan in een buienwolk op en neer en bevriezen laag voor laag.'},
  {n: 'rijp', f: 'vast', b: 'heel veel kleine ijskristallen op takken en stengels', o: 'Als een oppervlak koud genoeg is, verandert waterdamp daar direct in ijskristallen (rijpen), zonder eerst vloeibaar te worden.'},
  {n: 'ijzel', f: 'vast', b: 'een vaak helder, glad ijslaagje om een tak of op de grond na bevriezende regen', o: 'Bij ijzel stollen regendruppels op een oppervlak; vaak zijn de druppels nog vloeibaar terwijl hun temperatuur al onder 0 °C ligt (onderkoeld).'},
];
const STOFFEN = [
  {n: 'water', s: 0, k: 100}, {n: 'alcohol', s: -114, k: 78}, {n: 'kwik', s: -39, k: 357},
  {n: 'aceton', s: -95, k: 56}, {n: 'zuurstof', s: -218, k: -183}, {n: 'stikstof', s: -210, k: -196},
  {n: 'kalium', s: 63, k: 759}, {n: 'zwavel', s: 113, k: 445}, {n: 'tin', s: 232, k: 2602}, {n: 'lood', s: 327, k: 1749},
];
const DELEN = {
  reservoir: ['reservoir', 'de ruimte onderin met een voorraad vloeistof'],
  stijgbuis: ['stijgbuis', 'het smalle, doorzichtige buisje waarin de vloeistof stijgt en daalt'],
  vloeistof: ['thermometervloeistof', 'de gekleurde vloeistof, meestal alcohol'],
  schaal: ['schaalverdeling', 'de streepjes met getallen waarop je de temperatuur afleest'],
};

/* ================= toestand van het beeld ================= */
const V = {
  beeld: 'pan', houd: null, namen: true, loep: true, kijk: 'water', pauze: false, snel: 8,
  th: {T: 20, Ts: 20, schaal: 'normaal', stapT: 10, min: -20, max: 110, p0: 40, p100: 220, merk0: null, merk100: null, verdeeld: false,
       fout: null, licht: null, bad: null, soort: 'vloeistof', toonWaarde: true},
  ov: {licht: null, naamVerborgen: false},
  ns: {licht: null, namenVerborgen: false},
  fb: {stof: STOFFEN[0], T: 20, verberg: false},
  graf: {modus: 'live', curve: null, plateauNamen: true, verberg: false},
};
let S = maakWater('ijs'), overgangsloep=nieuweOvergangsloep();
let faseModel=maakFaseModel(20), fasenWeergave='brander', modelTijd=0;
let plateau = {}, waargenomen = [], huidigVlak = null;
const OVERGANG = {
  smelten: {T: 0, vraag: 'Het ijs begint te smelten.', wacht: 'Laat het ijs smelten. Kijk naar de thermometer en het diagram.',
    uitleg: 'De warmte maakt watermoleculen los uit hun vaste patroon. Ze bewegen dan langs elkaar. Kijk in het vergrootglas hoe het ijs vloeibaar water wordt, terwijl de temperatuur gelijk blijft.'},
  koken: {T: 100, vraag: 'Het water kookt.', wacht: 'Laat het water koken. Kijk naar de thermometer en het diagram.',
    uitleg: 'De warmte maakt watermoleculen los uit de vloeistof. In de dampbellen zitten ze verder uit elkaar. Kies ‘het oppervlak’ om te zien dat water ook onder het kookpunt kan verdampen. Bij koken ontstaan bovendien dampbellen in het water. De temperatuur blijft gelijk.'},
};
const MIN_VLAK = 18; // seconden modeltijd: wacht tot er een zichtbaar horizontaal stuk ligt
const BELLEN = [], PLOF = [], WOLK = [];
let luchtVoorraad = 1;
function nieuwWater(soort) {
  S = maakWater(soort); overgangsloep=nieuweOvergangsloep(); plateau = {}; waargenomen = []; huidigVlak = null; BELLEN.length = 0; PLOF.length = 0; WOLK.length = 0;
  luchtVoorraad = soort === 'water' || soort === 'ijs' || soort === 'ijs0' ? 1 : 0.15;
}

/* ================= beeld: bekerglas op de brander ================= */
const G = {x0: 130, x1: 300, bodem: 286, top: 120};
const ML_PER_PX = 250 / (G.bodem - G.top);            // glas van 250 mL
const TH = {x: 246, top: 44, bol: 262, yMin: 238, yMax: 62};
const tY = T => TH.yMin - (T + 20) / 130 * (TH.yMin - TH.yMax);
const heeftWater = () => vloeibaar(S) > 0.5;
function niveau() { const vol = heeftWater() ? vloeibaar(S) + S.ijs : 0; return G.bodem - vol / ML_PER_PX; }
function ijsblokken() {
  const f = S.ijs / M; if (f <= 0.002) return [];
  const z = Math.cbrt(f) * 30, y = niveau(), alleenIjs = !heeftWater(), t = performance.now();
  return [0, 1, 2, 3, 4].map(i => {
    if (alleenIjs) { const rij = i < 4 ? 0 : 1; return {x: 148 + (i % 4) * 36 + (rij ? 20 : 0), y: G.bodem - z - (rij ? z + 2 : 0) - 2, z}; }
    return {x: 150 + i * 30 + (i % 2 ? 4 : -2), y: y - z * 0.12 + (stil()?0:Math.sin(t / 900 + i) * 1.2), z};
  });
}
function nieuweBel(soort) {
  const x = G.x0 + 12 + Math.random() * (G.x1 - G.x0 - 24);
  if (soort === 'lucht') { const wand = Math.random() < .35;
    return {soort, x: wand ? (Math.random() < .5 ? G.x0 + 3 : G.x1 - 3) : x, y: wand ? G.bodem - Math.random() * (G.bodem - niveau()) * .8 : G.bodem - 2, r: 1 + Math.random() * 1.2, vast: 2 + Math.random() * 5, vy: 0}; }
  return {soort, x, y: G.bodem - 3, r: 1.5, groei: true, vy: 0, max: 4 + Math.random() * 2.5};
}
function bellenStap(dt) {
  const lvl = niveau(), T = S.T, water = heeftWater();
  if (water && T > 35 && T < 99.9 && luchtVoorraad > 0.05 && Math.random() < dt * (T - 35) / 12 * luchtVoorraad) { BELLEN.push(nieuweBel('lucht')); luchtVoorraad = Math.max(0, luchtVoorraad - 0.004); }
  if (water && T >= 90 && S.gas && Math.random() < dt * (T >= 99.9 ? 14 : (T - 88) / 1.5)) BELLEN.push(nieuweBel('damp'));
  for (let i = BELLEN.length - 1; i >= 0; i--) {
    const b = BELLEN[i];
    if (!water) { BELLEN.splice(i, 1); continue; }
    if (b.soort === 'lucht') {
      if (b.vast > 0) { b.vast -= dt; if (T >= 99.9) b.vast = 0; continue; }
      b.vy = Math.min(40, b.vy + 60 * dt); b.y -= b.vy * dt; b.x += Math.sin(b.y / 9) * .2;
      if (b.y <= lvl + 1) { PLOF.push({x: b.x, y: lvl, r: b.r, t: 0}); BELLEN.splice(i, 1); }
    } else {
      if (b.groei) { b.r += dt * 9; if (b.r > b.max) b.groei = false; continue; }
      b.vy = Math.min(90, b.vy + 160 * dt); b.y -= b.vy * dt; b.x += Math.sin(b.y / 7) * .35;
      if (T < 99.9) {                                      // in koeler water krimpt de dampbel en verdwijnt
        const hoog = (G.bodem - b.y) / Math.max(1, G.bodem - lvl), grens = klem((T - 90) / 10) * .85;
        if (hoog > grens * .6) b.r -= dt * 14;
        if (b.r <= .4) { BELLEN.splice(i, 1); continue; }
      } else b.r = Math.min(9, b.r + dt * 3);
      if (b.y <= lvl + 1) { PLOF.push({x: b.x, y: lvl, r: b.r, t: 0}); BELLEN.splice(i, 1); if (T >= 99.9 && Math.random() < .3) WOLK.push({x: b.x, y: G.top - 22, r: 6 + Math.random() * 6, t: 0}); }
    }
  }
  if (BELLEN.length > 160) BELLEN.splice(0, BELLEN.length - 160);
  for (let i = PLOF.length - 1; i >= 0; i--) { PLOF[i].t += dt; if (PLOF[i].t > .35) PLOF.splice(i, 1); }
  if (water && T >= 99.9 && S.gas && Math.random() < dt * 4) WOLK.push({x: G.x0 + 20 + Math.random() * (G.x1 - G.x0 - 40), y: G.top - 22, r: 7 + Math.random() * 7, t: 0});
  for (let i = WOLK.length - 1; i >= 0; i--) { const w = WOLK[i]; w.t += dt; w.y -= dt * 28; w.r += dt * 7; w.x += Math.sin(w.t * 2 + i) * .3; if (w.t > 2.6) WOLK.splice(i, 1); }
}
let branderG = '', branderKey = '';
function branderLaag() {
  const key = String(S.gas);
  if (key !== branderKey) { branderKey = key; branderG = branderSVG({lucht: .55, gas: S.gas ? 1 : 0, los: true, x: 215, y: 462, schaal: .6}); }
  return branderG;
}
function lbl(x1, y1, x2, y2, t, anchor = 'start') {
  if (!V.namen) return '';
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2}" y2="${y2.toFixed ? y2.toFixed(1) : y2}" stroke="${GRIJS}" stroke-width="1"/><text x="${x2 + (anchor === 'start' ? 4 : -4)}" y="${(+y2 + 4).toFixed(1)}" font-size="12" text-anchor="${anchor}" fill="${INK}">${t}</text>`;
}
function tekenPan() {
  const lvl = niveau(), water = heeftWater(), T = S.T;
  let s = `<defs>${glasDef}${ijsDef}${thermoDefs}
    <clipPath id="glasclip"><rect x="${G.x0}" y="${G.top - 60}" width="${G.x1 - G.x0}" height="${G.bodem - G.top + 60}"/></clipPath>
    <clipPath id="loepclip"><circle cx="${LC.x}" cy="${LC.y}" r="${LC.r}"/></clipPath></defs>`;
  s += driepootBeeld()+branderLaag()+bekerAchter(G);
  if (water) s += waterSpiegel(G,lvl,stil()?0:(T>=99.9&&S.gas?2.2:.6),performance.now()/260);
  if (S.zout) for (let i = 0; i < 26; i++) { const x = G.x0 + 8 + (i * 37) % (G.x1 - G.x0 - 16), y = G.bodem - 3 - (i * 13) % 7; s += `<rect x="${x}" y="${y}" width="3" height="3" fill="#fff" stroke="#8a95a3" stroke-width=".7"/>`; }
  ijsblokken().forEach((b,variant)=>{s += ijsblok({...b,variant});});
  for (const b of BELLEN) s += belBeeld(b.x.toFixed(1),b.y.toFixed(1),b.r,b.soort==='lucht');
  for (const p of PLOF) { const f = p.t / .35; s += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(p.r + f * 6).toFixed(1)}" fill="none" stroke="#4c86b8" stroke-width="1" opacity="${(1 - f).toFixed(2)}"/>`; }
  for (const w of WOLK) s += nevelBeeld(w);
  s += bekerVoor(G);
  for (let ml = 50; ml <= 200; ml += 50) { const y = G.bodem - ml / ML_PER_PX; s += `<line x1="${G.x0 + 4}" y1="${y}" x2="${G.x0 + 18}" y2="${y}" stroke="#8a95a3" stroke-width="1.2"/><text x="${G.x0 + 22}" y="${y + 4}" font-size="10" fill="${GRIJS}">${ml}</text>`; }
  // thermometer in het glas
  const kol = tY(klem(T, -20, 110));
  s += thermometerHuls(TH.x,TH.top,TH.bol,12,9)+rodeKolom(TH.x,kol,TH.bol,4,9);
  for (let t = -20; t <= 110; t += 10) { const y = tY(t), groot = t % 50 === 0;
    s += `<line x1="${TH.x + 6}" y1="${y}" x2="${TH.x + (groot ? 16 : 11)}" y2="${y}" stroke="${INK}" stroke-width="${groot ? 1.4 : 1}"/>`;
    if (t % 20 === 0 || t === 100) s += `<text x="${TH.x + 19}" y="${y + 4}" font-size="10" fill="${INK}">${t < 0 ? '−' + (-t) : t}</text>`; }
  s += `<text x="${TH.x + 19}" y="${TH.top + 4}" font-size="11" fill="${INK}">°C</text>`;
  s += lbl(G.x0, G.bodem - 30, 70, G.bodem - 30, 'bekerglas', 'end') + lbl(TH.x, TH.top + 30, TH.x - 30, TH.top + 6, 'thermometer', 'end') + lbl(110, 296, 62, 320, 'gaasje', 'end') + lbl(100, 380, 62, 400, 'driepoot', 'end');
  if (V.namen) {
    if (water && T >= 99.9 && S.gas) s += `<text x="${G.x0 + 44}" y="${(lvl - 22).toFixed(1)}" font-size="11" fill="${GRIJS}">onzichtbare</text><text x="${G.x0 + 44}" y="${(lvl - 9).toFixed(1)}" font-size="11" fill="${GRIJS}">waterdamp</text><line x1="${G.x0 + 20}" y1="${G.top - 38}" x2="60" y2="${G.top - 62}" stroke="${GRIJS}" stroke-width="1"/><text x="8" y="${G.top - 80}" font-size="12" fill="${INK}">nevel: kleine</text><text x="8" y="${G.top - 66}" font-size="12" fill="${INK}">waterdruppeltjes</text>`;
    const lb = BELLEN.find(b => b.soort === 'lucht' && b.vast > 0), db = BELLEN.find(b => b.soort === 'damp' && !b.groei);
    if (lb) s += lbl(lb.x, lb.y, 330, 248, 'luchtbelletje');
    if (db) s += lbl(db.x, db.y, 330, 272, 'dampbel');
    if (S.ijs > .5) { const b = ijsblokken()[3]; if (b) s += lbl(b.x + b.z / 2, b.y + b.z / 2, 330, b.y - 14, 'ijs'); }
  }
  if (V.loep) s += loep();
  return s;
}

/* ================= vergrootglas met watermoleculen ================= */
const LC = {x: 440, y: 150, r: 82};
function molecuul(x, y, h, sch = 1) {
  const d = 7.6 * sch, a = 104.5 / 2 * Math.PI / 180, p = [[x + Math.cos(h - a) * d, y + Math.sin(h - a) * d], [x + Math.cos(h + a) * d, y + Math.sin(h + a) * d]];
  return p.map(([u, v]) => `<circle cx="${u.toFixed(1)}" cy="${v.toFixed(1)}" r="${(4.2 * sch).toFixed(1)}" fill="#fafafa" stroke="#546878" stroke-width=".95"/>`).join('') +
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(6.6 * sch).toFixed(1)}" fill="#e9706a" stroke="#904445" stroke-width="1"/>`;
}
function huidigLoepBeeld(){
  stelLoep(overgangsloep,S,vloeibaar(S),stil()||V.pauze);
  return loepBeeld(overgangsloep,V.kijk);
}
function loep() {
  const b=huidigLoepBeeld(), cx=LC.x, cy=LC.y, r=LC.r;
  const doelY=V.kijk==='water' ? (S.ijs>0 ? Math.max(G.top+6,niveau()+7) : Math.min(G.bodem-20,niveau()+25))
    : V.kijk==='oppervlak' ? niveau() : Math.max(G.top-6,niveau()-32);
  const x=196;
  let g=`<line x1="${x}" y1="${doelY}" x2="${cx-r*.7}" y2="${cy+r*.7}" stroke="#8a95a3" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="${x}" cy="${doelY}" r="9" fill="none" stroke="#8a95a3" stroke-width="1.4"/>
    <g data-waterloep="${b.soort}" role="img" aria-label="${b.titel}. ${b.bijschrift}">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${b.soort==='lucht'||b.lijn!=null||b.soort==='leeg'?'#fbfdff':b.soort==='ijs'?'#eef6fc':'#e2f0fa'}" stroke="#415a6b" stroke-width="2.1"/>
    <g clip-path="url(#loepclip)">`;
  if(b.lijn!=null)g+=`<rect x="${cx-r}" y="${cy+b.lijn}" width="${2*r}" height="${r-b.lijn}" fill="#d9edf9"/><path d="M${cx-r} ${cy+b.lijn}h${r*2}" stroke="#517b95" stroke-width="1.4" stroke-dasharray="5 3" data-wateroppervlak=""/>`;
  const f=n=>n.toFixed(1);
  for(const [i,j] of b.buren){
    const a=b.deeltjes[i],c=b.deeltjes[j];
    g+=`<path d="M${f(cx+a.x)} ${f(cy+a.y)}L${f(cx+c.x)} ${f(cy+c.y)}" fill="none" stroke="#6383a0" stroke-width="1.3" stroke-dasharray="3 2.5"/>`;
  }
  for(const a of b.deeltjes)if(a.spoor>0&&b.lijn!=null)
    g+=`<path d="M${f(cx+a.beginX)} ${f(cy+a.beginY)}L${f(cx+a.x)} ${f(cy+a.y)}" fill="none" stroke="#537f9e" stroke-width="1.6" stroke-dasharray="3 3" opacity="${f(Math.min(1,a.spoor))}"/>`;
  const zicht=b.lijn==null?b.deeltjes:b.deeltjes.filter(a=>Math.hypot(a.x,a.y)<r+2);
  for(const a of zicht)g+=`<g data-waterfase="${a.fase}" data-waterid="${a.i}">${molecuul(cx+a.x,cy+a.y,a.h,.69)}</g>`;
  const regels=b.bijschrift.match(/.{1,34}(?:\s|$)/g)||[b.bijschrift];
  return g+`</g><text x="${cx}" y="${cy+r+18}" font-size="12" font-weight="700" text-anchor="middle" fill="#364b5a">${b.titel}</text>`+
    (V.namen?regels.map((zin,i)=>`<text x="${cx}" y="${cy+r+33+i*13}" font-size="10.5" text-anchor="middle" fill="#455868">${zin.trim()}</text>`).join(''):'')+'</g>';
}

const FASE_NAMEN={vast:'vast (ijs)',vloeibaar:'vloeibaar (water)',gas:'gas (waterdamp)'};
const FASE_UITLEG={vast:'Vaste plaatsen: de moleculen trillen rond hun plek in het open ijsrooster.',
  vloeibaar:'Dicht bij elkaar: moleculen schuiven langs elkaar en krijgen steeds andere buren.',
  gas:'Ver uit elkaar: moleculen vliegen door de ruimte en veranderen van richting bij botsingen.'};
const faseNaam=m=>m.fasen.map(f=>FASE_NAMEN[f]).join(' + ');
function tekenFaseBak(){
  const m=faseModel,{x0,x1,y0,y1}=BAK, P=m.deeltjes;
  const g=(i)=>P[i];
  const molec=(p)=>`<g transform="translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${(180*p.h/Math.PI).toFixed(2)})" data-deeltje="${p.doel}">
    <path d="M5-6l-5 6l5 6" fill="none" stroke="#8ba1af" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="5" cy="-6" r="3.9" fill="#ffffff" stroke="#6b8494" stroke-width=".75"/>
    <circle cx="5" cy="6" r="3.9" fill="#ffffff" stroke="#6b8494" stroke-width=".75"/>
    <circle r="5.65" fill="url(#fase-zuurstof)" stroke="#974148" stroke-width=".85"/></g>`;
  return `<defs><linearGradient id="fase-baklaag" x2="0%" y2="100%"><stop stop-color="#f8fcff"/><stop offset="1" stop-color="#ddeef6"/></linearGradient>
    <radialGradient id="fase-zuurstof" cx=".28" cy=".2" r=".80"><stop stop-color="#f5a296"/><stop offset="1" stop-color="#c54c51"/></radialGradient>
    <clipPath id="fase-bakclip"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="16"/></clipPath></defs>
    <g data-waterbeeld="fasebak" data-fasen="${m.fasen.join(' ')}">
    <text x="36" y="46" font-size="24" font-weight="700" fill="#214358">${faseNaam(m)}</text>
    ${V.namen?`<text x="504" y="44" font-size="18" text-anchor="end" fill="#244960">${fmt(m.T)} °C</text>`:''}
    <rect x="${x0-6}" y="${y0-6}" width="${x1-x0+12}" height="${y1-y0+12}" rx="21" fill="#c6dce7" stroke="#7497a9" stroke-width="2"/>
    <rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="16" fill="url(#fase-baklaag)" stroke="#668b9f" stroke-width="1.5"/>
    <g clip-path="url(#fase-bakclip)">
      ${m.T===100?`<rect x="${x0}" y="${VLOEISTOFLIJN}" width="${x1-x0}" height="${y1-VLOEISTOFLIJN}" fill="#b7daed" opacity=".58"/>
        <path d="M${x0} ${VLOEISTOFLIJN}H${x1}" stroke="#517b95" stroke-width="1.5" stroke-dasharray="6 4" data-fasebak-oppervlak=""/>`:''}
      ${faseBanden(m).map(([i,j])=>`<path d="M${g(i).x.toFixed(2)} ${g(i).y.toFixed(2)}L${g(j).x.toFixed(2)} ${g(j).y.toFixed(2)}" stroke="#598398" stroke-width="1.15" stroke-dasharray="3 3"/>`).join('')}
      ${P.map(molec).join('')}
    </g>
    <rect x="${x0+2}" y="${y1-4}" width="${x1-x0-4}" height="8" rx="4" fill="#7497a9" opacity=".55"/>
    ${V.namen?`<circle cx="49" cy="392" r="6" fill="#c95458"/><text x="64" y="398" font-size="16" fill="#244960">zuurstof</text>
      <circle cx="171" cy="392" r="6" fill="#fff" stroke="#748d9c" stroke-width="1.3"/><text x="186" y="398" font-size="16" fill="#244960">waterstof</text>
      <text x="504" y="398" font-size="16" text-anchor="end" fill="#244960">${AANTAL} H₂O-moleculen</text>`:''}
    <text x="36" y="438" font-size="15" fill="#426876">Model bij normale luchtdruk · niet op schaal</text></g>`;
}
function faseBijschrift(){
  const m=faseModel;
  return m.fasen.length>1?`Bij ${fmt(m.T)} °C kunnen beide fasen tegelijk voorkomen. De getoonde verhouding is illustratief.`:FASE_UITLEG[m.fasen[0]];
}

/* ================= beeld: grote thermometer ================= */
const BT = {x: 170, top: 40, bol: 392, vrij: 380};     // stijgbuis van y=380 (onder) tot y=56 (boven)
const posY = p => BT.vrij - p * 1.35;                   // p in mm boven het reservoir
function schaalPos(T) { const t = V.th; return positieBij(T, t.p0, t.p100); }
function tekenThermo() {
  const t = V.th, uit = [`<defs>${thermoDefs}${glasDef}${ijsDef}</defs>`];
  t.Ts += (t.T - t.Ts) * (stil() ? 1 : .12);
  const kolY = posY(klem(schaalPos(t.Ts), 0, 240));
  const licht = (k, d) => t.licht === k ? `<g fill="none" stroke="#f0b414" stroke-width="5" opacity=".85">${d}</g>` : '';
  // bad onderaan
  if (t.bad) {
    const bad = {x0:BT.x-70,x1:BT.x+70,top:BT.bol-45,bodem:449}, y = BT.bol-40;
    uit.push(`<defs><clipPath id="glasclip"><rect x="${bad.x0+4}" y="${bad.top-25}" width="${bad.x1-bad.x0-8}" height="${bad.bodem-bad.top+28}"/></clipPath></defs>`);
    uit.push(bekerAchter(bad)+waterSpiegel(bad,y,0,0));
    if (t.bad === 'ijs') for (let i = 0; i < 7; i++) uit.push(ijsblok({x:BT.x-52+(i*19)%120,y:BT.bol-36+(i*23)%45,z:22,variant:i}));
    if (t.bad === 'kook') for (let i = 0; i < 12; i++) {
      const by=449-((performance.now()/12+i*37)%Math.max(1,449-y));
      uit.push(belBeeld(BT.x-55+(i*29)%110,by,3+i%3));
    }
    uit.push(bekerVoor(bad));
    if (V.namen) uit.push(`<text x="${BT.x}" y="468" font-size="12" text-anchor="middle" fill="${INK}">${t.bad === 'ijs' ? 'smeltend ijs' : t.bad === 'kook' ? 'kokend water' : 'lauw water'}</text>`);
  }
  // glas en vloeistof
  uit.push(thermometerHuls(BT.x,BT.top,BT.bol,22,22,{schaalkaart:t.schaal!=='blanco'})+rodeKolom(BT.x,kolY,BT.bol,8,22));
  uit.push(licht('reservoir', `<circle cx="${BT.x}" cy="${BT.bol + 14}" r="27"/>`) + licht('stijgbuis', `<rect x="${BT.x - 15}" y="${BT.top - 4}" width="30" height="${BT.bol - BT.top - 10}" rx="14"/>`) +
    licht('vloeistof', `<rect x="${BT.x - 8}" y="${(kolY - 4).toFixed(1)}" width="16" height="${(BT.bol - kolY + 4).toFixed(1)}" rx="6"/>`) + licht('schaal', `<rect x="${BT.x + 14}" y="${BT.top + 6}" width="80" height="${BT.vrij - BT.top}" rx="8"/>`));
  // schaal
  const tekst = (x, y, s, sz = 13) => `<text x="${x}" y="${(y + 4).toFixed(1)}" font-size="${sz}" fill="${INK}" font-variant-numeric="tabular-nums">${s}</text>`;
  const streep = (y, l, w = 1.3) => `<line x1="${BT.x + 12}" y1="${y.toFixed(1)}" x2="${BT.x + 12 + l}" y2="${y.toFixed(1)}" stroke="${INK}" stroke-width="${w}"/>`;
  if (t.schaal === 'normaal' || t.schaal === 'fout') {
    const lab = Math.max(t.stapT * (t.stapT === 1 ? 10 : t.stapT === 2 ? 5 : t.stapT === 5 ? 2 : 1), 10);
    for (let T = Math.ceil(t.min / t.stapT) * t.stapT; T <= t.max + 1e-9; T += t.stapT) {
      let p = schaalPos(T);
      if (t.fout === 'ongelijk') p = schaalPos(T) + Math.sin(T / 13) * 9 * (T > 0 && T < 100 ? 1 : 0);
      const y = posY(p), groot = Math.abs(T % lab) < 1e-9;
      uit.push(streep(y, groot ? 20 : t.stapT < 10 && Math.abs(T % (lab / 2)) < 1e-9 ? 14 : 10, groot ? 1.6 : 1));
      if (groot) { const shown = t.fout === 'verschoven' ? T + 10 : T; uit.push(tekst(BT.x + 38, y, shown < 0 ? '−' + (-shown) : shown)); }
    }
    uit.push(tekst(BT.x + 38, BT.top - 2, '°C'));
  } else if (t.schaal === 'blanco') {
    if (t.merk0 != null) uit.push(`<line x1="${BT.x - 30}" y1="${posY(t.merk0)}" x2="${BT.x + 40}" y2="${posY(t.merk0)}" stroke="#2766ad" stroke-width="3"/>` + tekst(BT.x + 46, posY(t.merk0), '0 °C'));
    if (t.merk100 != null) uit.push(`<line x1="${BT.x - 30}" y1="${posY(t.merk100)}" x2="${BT.x + 40}" y2="${posY(t.merk100)}" stroke="#2766ad" stroke-width="3"/>` + tekst(BT.x + 46, posY(t.merk100), '100 °C'));
    if (t.verdeeld && t.merk0 != null && t.merk100 != null) for (let i = 1; i < 10; i++) { const p = t.merk0 + (t.merk100 - t.merk0) * i / 10; uit.push(streep(posY(p), i === 5 ? 18 : 12) + tekst(BT.x + 46, posY(p), i * 10, 12)); }
    if (t.toonWaarde) uit.push(`<line x1="${BT.x - 18}" y1="${kolY.toFixed(1)}" x2="${BT.x - 4}" y2="${kolY.toFixed(1)}" stroke="#17703f" stroke-width="2"/>`);
  }
  if (t.licht === 'schaal' || t.licht === 'stijgbuis' || t.licht === 'reservoir' || t.licht === 'vloeistof') {}
  if (V.namen && t.toonDelen) {
    uit.push(lbl(BT.x - 22, BT.bol + 14, 132, BT.bol + 14, 'reservoir', 'end') + lbl(BT.x - 11, 120, 132, 110, 'stijgbuis', 'end') +
      lbl(BT.x - 4, Math.min(BT.bol - 30, kolY + 40), 132, Math.min(BT.bol - 60, kolY + 30), 'vloeistof', 'end') + lbl(BT.x + 40, 200, 300, 160, 'schaalverdeling'));
  }
  // andere soorten thermometers
  if (t.soort && t.soort !== 'vloeistof') uit.push(andereThermometer(t.soort, t.T));
  if (t.toonWaarde && t.schaal === 'normaal' && !t.fout) uit.push(`<text x="${BT.x + 120}" y="40" font-size="13" fill="${GRIJS}">${V.namen ? '' : ''}</text>`);
  return uit.join('');
}
function andereThermometer(soort, T) {
  const x = 400, y = 240; let s = `<g>`;
  if (soort === 'oven') {
    const a = -210 + klem(T, 0, 300) / 300 * 240;
    s += `<circle cx="${x}" cy="${y}" r="73" fill="url(#water-sonde)" stroke="${INK}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="67" fill="#fbfcfb" stroke="#8595a1" stroke-width="2"/>`;
    for (let v = 0; v <= 300; v += 50) { const r = (-210 + v / 300 * 240) * Math.PI / 180; s += `<line x1="${x + Math.cos(r) * 56}" y1="${y + Math.sin(r) * 56}" x2="${x + Math.cos(r) * 66}" y2="${y + Math.sin(r) * 66}" stroke="${INK}" stroke-width="2"/><text x="${(x + Math.cos(r) * 43).toFixed(1)}" y="${(y + Math.sin(r) * 43 + 4).toFixed(1)}" font-size="11" text-anchor="middle">${v}</text>`; }
    const r = a * Math.PI / 180; s += `<line x1="${x}" y1="${y}" x2="${(x + Math.cos(r) * 52).toFixed(1)}" y2="${(y + Math.sin(r) * 52).toFixed(1)}" stroke="#d0342c" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`;
    s += `<text x="${x}" y="${y + 100}" font-size="13" text-anchor="middle">oventhermometer: met een wijzer</text>`;
  } else if (soort === 'koorts') {
    s += `<rect x="${x - 22}" y="${y - 110}" width="44" height="200" rx="20" fill="url(#water-kaart)" stroke="#596b76" stroke-width="1.65"/><path d="M${x-13} ${y-86}V${y+64}" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/><rect x="${x - 6}" y="${y + 90}" width="12" height="40" rx="6" fill="url(#water-sonde)" stroke="#596c79" stroke-width="1.4"/>`;
    s += `<rect x="${x - 16}" y="${y - 80}" width="32" height="56" rx="4" fill="#cfe8c8" stroke="${INK}" stroke-width="1.5"/><text x="${x}" y="${y - 46}" font-size="13" text-anchor="middle" font-family="Share Tech Mono, monospace" transform="rotate(-90 ${x} ${y - 52})">${fmt(klem(T, 32, 42), 1)}</text>`;
    s += `<text x="${x}" y="${y + 150}" font-size="13" text-anchor="middle">koortsthermometer: elektronisch</text>`;
  } else if (soort === 'bimetaal') {
    const buig = klem((T - 20) / 100, -.5, 1) * 50;
    s += `<rect x="${x - 70}" y="${y - 60}" width="16" height="120" rx="3" fill="url(#water-sonde)" stroke="${INK}" stroke-width="1.5"/><circle cx="${x-62}" cy="${y-40}" r="3" fill="#d9e1e5"/><circle cx="${x-62}" cy="${y+43}" r="3" fill="#d9e1e5"/>`;
    s += `<path d="M${x - 54} ${y - 4} Q${x + 10} ${y - 4 - buig * .3} ${x + 70} ${y - 4 - buig}" fill="none" stroke="#c98a4a" stroke-width="7"/>`;
    s += `<path d="M${x - 54} ${y + 4} Q${x + 10} ${y + 4 - buig * .3} ${x + 70} ${y + 4 - buig}" fill="none" stroke="#a9b4bf" stroke-width="7"/>`;
    if (V.namen) s += `<text x="${x + 76}" y="${y - buig - 8}" font-size="11">koper</text><text x="${x + 76}" y="${y - buig + 14}" font-size="11">ijzer</text>`;
    s += `<text x="${x}" y="${y + 90}" font-size="13" text-anchor="middle">bimetaal: buigt bij verwarmen</text>`;
  }
  return s + `</g>`;
}

/* ================= beeld: zes faseovergangen ================= */
const KNOOP = {vast: [92, 392], vloeibaar: [448, 392], gas: [270, 92]};
function tekenOvergang() {
  const ov = V.ov; let s = `<defs><marker id="pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>`;
  const kleur = w => w === 'erbij' ? '#c2410c' : '#2766ad';
  OVERGANGEN.forEach((o, i) => {
    const [x1, y1] = KNOOP[o.van], [x2, y2] = KNOOP[o.naar];
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, sch = 24;
    const sx = x1 + dx / L * 62 + nx * sch, sy = y1 + dy / L * 62 + ny * sch, ex = x2 - dx / L * 62 + nx * sch, ey = y2 - dy / L * 62 + ny * sch;
    const cx = (sx + ex) / 2 + nx * 22, cy = (sy + ey) / 2 + ny * 22, licht = ov.licht === i;
    s += `<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${kleur(o.w)}" stroke-width="${licht ? 6 : 3}" marker-end="url(#pijl)" opacity="${ov.licht == null || licht ? 1 : .35}"/>`;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, binnen = nx * (270 - mx) + ny * (300 - my) > 0;
    const lx = binnen ? mx : cx + nx * 16, ly = binnen ? my : cy + ny * 16;   // binnenste pijl: naam tussen de twee pijlen
    if (V.namen && !(ov.naamVerborgen && licht)) {
      s += `<text x="${lx.toFixed(1)}" y="${(ly + 5).toFixed(1)}" font-size="${licht ? 16 : 13}" font-weight="${licht ? 700 : 400}" text-anchor="middle" fill="${INK}" stroke="#fff" stroke-width="5" paint-order="stroke" opacity="${ov.licht == null || licht ? 1 : .45}">${o.n}</text>`;
    } else if (ov.naamVerborgen && licht) { s += `<text x="${lx.toFixed(1)}" y="${(ly + 6).toFixed(1)}" font-size="20" font-weight="700" text-anchor="middle" fill="${INK}">?</text>`; }
  });
  // knopen
  const [vx, vy] = KNOOP.vast, [lx, ly] = KNOOP.vloeibaar, [gx, gy] = KNOOP.gas;
  s += `<defs><radialGradient id="fase-druppel" cx=".28" cy=".2" r=".82"><stop stop-color="#f8ffff"/><stop offset=".48" stop-color="#a8d7e9"/><stop offset="1" stop-color="#5891b2"/></radialGradient>
    ${ijsDef}</defs>
    <circle cx="${vx}" cy="${vy}" r="55" fill="#eaf3f8" stroke="#698a9d" stroke-width="1.8"/>
    ${ijsblok({x:vx-6,y:vy-34,z:36})}${ijsblok({x:vx+14,y:vy-18,z:28})}
    <text x="${vx}" y="${vy+37}" font-size="17" font-weight="700" text-anchor="middle" fill="#244960">vast</text>
    <circle cx="${lx}" cy="${ly}" r="55" fill="#eaf3f8" stroke="#698a9d" stroke-width="1.8"/>
    <path d="M${lx} ${ly-36}C${lx+17} ${ly-13} ${lx+27} ${ly+5} ${lx+10} ${ly+15}Q${lx} ${ly+22} ${lx-11} ${ly+15}C${lx-27} ${ly+5} ${lx-17} ${ly-13} ${lx} ${ly-36}Z" fill="url(#fase-druppel)" stroke="#527c96" stroke-width="1.7"/><path d="M${lx-6} ${ly-16} Q${lx-19} ${ly-2} ${lx-11} ${ly+5}" fill="none" stroke="#faffff" stroke-width="2.1" stroke-linecap="round"/>
    <text x="${lx}" y="${ly+37}" font-size="17" font-weight="700" text-anchor="middle" fill="#244960">vloeibaar</text>
    <circle cx="${gx}" cy="${gy}" r="55" fill="#f3f8fb" stroke="#698a9d" stroke-width="1.8" stroke-dasharray="4 4"/>`;
  [[-22, -20], [16, -26], [-6, 0], [24, 6]].forEach(([dx, dy], i) => s += molecuul(gx + dx, gy + dy, i * 1.7, .7));
  s += `<text x="${gx}" y="${gy + 36}" font-size="15" font-weight="700" text-anchor="middle">gas</text>`;
  if (V.namen) s += `<text x="20" y="455" font-size="12" fill="#c2410c">━ warmte erbij</text><text x="140" y="455" font-size="12" fill="#2766ad">━ warmte eraf</text>`;
  if (ov.licht != null) s += overgangVak(OVERGANGEN[ov.licht], tijdVoor('overgang' + ov.licht), molecuul, stil());
  return s;
}

/* ================= beeld: neerslag ================= */
function tekenNeerslag() {
  let s = '';
  NEERSLAG.forEach((n, i) => {
    const kx = 20 + (i % 3) * 172, ky = 20 + Math.floor(i / 3) * 220, licht = V.ns.licht === i;
    s += `<rect x="${kx}" y="${ky}" width="160" height="200" rx="12" fill="${licht ? '#fff7e0' : '#fff'}" stroke="${licht ? '#f0b414' : '#c9d4df'}" stroke-width="${licht ? 4 : 1.5}" opacity="${V.ns.licht == null || licht ? 1 : .45}"/>`;
    const id=`neerslag-uitsnede-${i}`, y=ky+7;
    s += `<defs><clipPath id="${id}"><rect x="${kx+7}" y="${y}" width="146" height="146" rx="8"/></clipPath></defs>
      <image href="./beeld/${n.n}.webp" x="${kx+7}" y="${y}" width="146" height="146" preserveAspectRatio="xMidYMid slice"
       clip-path="url(#${id})" opacity="${V.ns.licht==null||licht?1:.50}" data-neerslagbeeld="${n.n}"/>`;
    if (V.namen && !V.ns.namenVerborgen) s += `<text x="${kx + 80}" y="${ky + 172}" font-size="17" font-weight="700" text-anchor="middle">${n.n}</text><text x="${kx + 80}" y="${ky + 190}" font-size="12" text-anchor="middle" fill="${GRIJS}">${n.f}</text>`;
    else if (licht) s += `<text x="${kx + 80}" y="${ky + 180}" font-size="22" font-weight="700" text-anchor="middle">?</text>`;
  });
  if (metNeerslagvak()) s += neerslagVak(NEERSLAG[V.ns.licht].n, tijdVoor('neerslag' + V.ns.licht), stil());
  return s;
}

// Echte waarnemingen: alleen de ijsvorm is zichtbaar, niet de eerdere faseovergang.
function neerslagVergelijking() {
  return `<section class="neerslag-vergelijking" aria-label="Rijp en ijzel vergelijken">
    <h3>Beide zijn ijs. Hoe ontstonden ze?</h3>
    <div class="neerslag-paar">
      <figure><a href="./beeld/rijp.webp" target="_blank" rel="noopener"><img src="./beeld/rijp.webp" width="1200" height="800" loading="lazy" alt="Tak met een ruwe witte laag van losse ijskristallen."></a><figcaption><b>Rijp</b> – witte, ruwe kristallen op een tak. <p>Waterdamp (gas) → ijs (vast): <b>rijpen</b>.</p><small>W.carter (Ann-Sophie Qvarnström), <a href="https://commons.wikimedia.org/wiki/File:Hoar_frost_on_a_branch_in_Tuntorp_7.jpg" target="_blank" rel="noopener">bron</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.nl">CC BY-SA 4.0</a>. Verkleind, WebP.</small></figcaption></figure>
      <figure><a href="./beeld/ijzel.webp" target="_blank" rel="noopener"><img src="./beeld/ijzel.webp" width="1200" height="900" loading="lazy" alt="Boomtakken omhuld door helder ijs met een ijspegel."></a><figcaption><b>IJzel</b> – een laag helder ijs rondom de tak. <p>Regendruppels (vloeibaar) → ijs (vast): <b>stollen</b>.</p><small>Davepark (David Park), <a href="https://commons.wikimedia.org/wiki/File:Freezing_rain_branch.JPG" target="_blank" rel="noopener">bron</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.nl">CC BY-SA 3.0</a>. Verkleind, WebP.</small></figcaption></figure>
    </div>
    <p class="small">Twee echte foto’s, op verschillende locaties en momenten en niet op dezelfde schaal. Je ziet het ijs; de faseovergang zelf is niet gefotografeerd. Tik op een foto om die te vergroten.</p>
    <details class="uitklap"><summary>Controlevraag: bij welke foto was het water eerst vloeibaar?</summary><p><b>IJzel.</b> Regendruppels zijn vloeibaar en stollen. Bij gewone rijp gaat waterdamp direct over in ijs.</p></details>
  </section>`;
}

/* ================= beeld: fasebalk (smeltpunt en kookpunt van een stof) ================= */
function tekenFasebalk() {
  const f = V.fb, st = f.stof, lo = Math.min(st.s - 60, f.T - 20), hi = Math.max(st.k + 60, f.T + 20);
  const y = T => 430 - (T - lo) / (hi - lo) * 390, x = 230;
  let s = `<rect x="70" y="12" width="413" height="441" rx="18" fill="#f0f6fa" stroke="#d7e5ed"/>`;
  const zone = (a, b, kl, naam) => { const y1 = y(b), y2 = y(a); s += `<rect x="${x - 40}" y="${y1.toFixed(1)}" width="80" height="${(y2 - y1).toFixed(1)}" fill="${kl}"/>`; if (!f.verberg) s += `<text x="${x}" y="${((y1 + y2) / 2 + 5).toFixed(1)}" font-size="15" font-weight="700" text-anchor="middle">${naam}</text>`; };
  zone(lo, st.s, f.verberg ? '#eef2f5' : '#d6e8f4', 'vast'); zone(st.s, st.k, f.verberg ? '#eef2f5' : '#aed6e7', 'vloeibaar'); zone(st.k, hi, f.verberg ? '#eef2f5' : '#f8fcfe', 'gas');
  s += `<rect x="${x - 40}" y="40" width="80" height="390" fill="none" stroke="${INK}" stroke-width="2"/>`;
  for (const [T, naam] of [[st.s, 'smeltpunt'], [st.k, 'kookpunt']]) s += `<line x1="${x - 52}" y1="${y(T)}" x2="${x + 52}" y2="${y(T)}" stroke="${INK}" stroke-width="2" stroke-dasharray="6 3"/><text x="${x + 60}" y="${y(T) + 5}" font-size="14">${naam}: ${fmt(T)} °C</text>`;
  const ty = y(f.T); s += `<path d="M${x - 70} ${ty} l-14 -8 v16 z" fill="#d0342c"/><text x="${x - 90}" y="${ty + 5}" font-size="15" font-weight="700" text-anchor="end">${fmt(f.T)} °C</text>`;
  s += `<text x="${x}" y="28" font-size="16" font-weight="700" text-anchor="middle">${st.n}</text>`;
  return s;
}

/* ================= het diagram ================= */
const D = {x0: 46, x1: 528, y0: 160, y1: 14};
function tekenGrafiek() {
  const g = V.graf;
  $('#diagramvak').hidden = g.verberg;
  const branderproef = bijVrijeBranderproef();
  tekenObservaties(branderproef);
  if (g.verberg) return;
  let pts, tMax, lo = -20, hi = 110, nu = null;
  if (g.modus === 'vast' && g.curve) { pts = g.curve.pts; tMax = g.curve.tMax; lo = g.curve.lo; hi = g.curve.hi; }
  else { pts = S.hist.concat([[S.tijd, S.T]]); tMax = Math.max(600, Math.ceil((S.tijd + 60) / 300) * 300); nu = [S.tijd, S.T]; }
  const X = t => D.x0 + t / tMax * (D.x1 - D.x0), Y = T => D.y0 - (T - lo) / (hi - lo) * (D.y0 - D.y1);
  const stapT = (hi - lo) > 200 ? 50 : 20;
  let s = `<rect x="1" y="1" width="538" height="186" rx="9" fill="#fcfeff"/><g font-size="11" fill="${GRIJS}">`;
  for (let T = Math.ceil(lo / stapT) * stapT; T <= hi; T += stapT) { const yy = Y(T), sterk = g.modus === 'live' && (T === 0 || T === 100);
    s += `<line x1="${D.x0}" y1="${yy}" x2="${D.x1}" y2="${yy}" stroke="${sterk ? '#b9c4d0' : '#e5eaf0'}" stroke-width="1" ${sterk ? 'stroke-dasharray="4 3"' : ''}/><text x="${D.x0 - 6}" y="${yy + 4}" text-anchor="end">${T < 0 ? '−' + (-T) : T}</text>`; }
  const stapM = Math.max(1, Math.round(tMax / 60 / 8));
  for (let m = 0; m < tMax / 60; m += stapM) s += `<text x="${X(m * 60)}" y="${D.y0 + 16}" text-anchor="middle">${m}</text>`;
  s += `<text x="${D.x0 - 6}" y="${D.y1 - 2}" text-anchor="end">°C</text><text x="${D.x1}" y="${D.y0 - 6}" text-anchor="end">tijd (min) →</text></g>`;
  s += `<line x1="${D.x0}" y1="${D.y0}" x2="${D.x1}" y2="${D.y0}" stroke="${INK}" stroke-width="1.4"/><line x1="${D.x0}" y1="${D.y0}" x2="${D.x0}" y2="${D.y1}" stroke="${INK}" stroke-width="1.4"/>`;
  if (pts.length > 1) s += `<polyline points="${pts.map(([t, T]) => `${X(t).toFixed(1)},${Y(T).toFixed(1)}`).join(' ')}" fill="none" stroke="${vakKleur()}" stroke-width="2.4" stroke-linejoin="round"/>`;
  if (branderproef) for (const p of waargenomen) {
    if (p.eind - p.begin < MIN_VLAK) continue;
    const {T} = OVERGANG[p.fase], x1 = X(p.begin), x2 = X(p.eind), y = Y(T);
    const tx = Math.max(D.x0 + 46, Math.min(D.x1 - 46, (x1 + x2) / 2));
    s += `<line data-fasevlak="${p.fase}" x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="${vakKleur()}" stroke-width="5" stroke-linecap="round"/>
      <text x="${tx}" y="${T === 100 ? y + 16 : y - 9}" font-size="12" text-anchor="middle" fill="${INK}" font-weight="700">${p.fase}: ${T} °C</text>`;
  }
  if (nu) s += `<circle cx="${X(nu[0]).toFixed(1)}" cy="${Y(nu[1]).toFixed(1)}" r="4" fill="#d0342c" stroke="${INK}" stroke-width="1"/>`;
  if (!branderproef && g.modus === 'live' && g.plateauNamen) for (const T of Object.keys(plateau).map(Number)) { const p = plateau[T]; if (p.eind - p.begin > 40) {
    const naam = T >= 99 ? 'koken' : 'smelten', xx = (X(p.begin) + X(p.eind)) / 2;
    s += `<text x="${xx}" y="${T >= 99 ? Y(T) + 16 : Y(T) - 7}" font-size="12" text-anchor="middle" fill="${INK}" font-weight="700">${naam}: ${fmt(T)} °C</text>`; } }
  $('#grafiek').innerHTML = s;
}
function bijVrijeBranderproef() {
  return V.beeld === 'pan' && V.graf.modus === 'live' && !V.graf.verberg && TAB === 'vrij'
    && (OND === 'fasen' || OND === 'koken' || OND === 'door') && !S.zout;
}
function volgFasevlak(voorT, voorIjs, voorDamp, voorTijd, brandde) {
  // Twee punten op dezelfde temperatuur én een veranderende massa: gewoon afkoelen telt niet.
  const fase = !brandde || !bijVrijeBranderproef() || voorT !== S.T ? null
    : S.T === 0 && S.ijs < voorIjs ? 'smelten'
    : S.T === 100 && S.damp > voorDamp ? 'koken' : null;
  if (!fase) { huidigVlak = null; return; }
  if (huidigVlak?.fase !== fase) {
    huidigVlak = {fase, begin: voorTijd, eind: S.tijd};
    waargenomen.push(huidigVlak);
  }
  huidigVlak.eind = S.tijd;
}
function faseGezien(fase) { return waargenomen.some(p => p.fase === fase && p.eind - p.begin >= MIN_VLAK); }
function tekenObservaties(branderproef) {
  const vak = $('#fase-observatie');
  const fasen = branderproef ? Object.keys(OVERGANG).filter(faseGezien) : [];
  const sleutel = fasen.join(' ');
  if ((vak.dataset.fasen || '') === sleutel) return;
  vak.dataset.fasen = sleutel;
  vak.innerHTML = fasen.map(fase => `<p><b>${fase === 'smelten' ? 'Smelten' : 'Koken'} · ${OVERGANG[fase].T} °C.</b> ${OVERGANG[fase].uitleg}</p>`).join('');
}
function volgPlateau() { for (const T of [smeltpunt(S), 100]) if (Math.abs(S.T - T) < .02) { const p = plateau[T] || (plateau[T] = {begin: S.tijd, eind: S.tijd}); p.eind = S.tijd; } }
/* curve voor een vast diagram: opwarmen van een stof met smeltpunt s en kookpunt k */
function maakCurve(st, {begin, eind} = {}) {
  const lo = begin ?? Math.floor((st.s - 30) / 10) * 10, hi = eind ?? Math.ceil((st.k + 20) / 10) * 10;
  const pts = [[0, lo]]; let t = 0;
  const op = (a, b, sn) => { t += (b - a) / sn; pts.push([t, b]); };
  op(lo, st.s, 1.2); t += 90; pts.push([t, st.s]); op(st.s, st.k, .5); t += 160; pts.push([t, st.k]); op(st.k, hi, 1.5);
  return {pts, tMax: Math.ceil(t / 60) * 60 + 60, lo: Math.min(lo, -20), hi: Math.max(hi, st.k + 10)};
}

/* ================= bijschrift ================= */
let CAP = null;   // vast bijschrift (bij een vraag of een uitlegstap); null = automatisch
function panTekst() {
  const T = S.T;
  if (!heeftWater()) return ['IJs', `Vast water. De temperatuur van het ijs stijgt tot ${fmt(smeltpunt(S))} °C.`];
  if (S.droog && !S.gas) return ['Brander uit', 'Er is bijna geen water meer. Daarom is de brander uitgezet. Kies Opnieuw.'];
  if (S.ijs > .5) return S.zout ? ['IJs met zout', 'Zout maakt het smeltpunt lager. Het ijs smelt en haalt de warmte uit het mengsel zelf: de temperatuur zakt onder 0 °C.']
    : ['IJs smelt bij 0 °C', S.gas ? 'Het ijs smelt. De temperatuur blijft 0 °C tot al het ijs gesmolten is. Het ijs drijft.' : 'IJs en water. Zonder brander smelt het ijs langzaam.'];
  if (T >= 99.9 && S.gas) return ['Het water kookt bij 100 °C', 'Dampbellen komen boven en barsten. De temperatuur blijft 100 °C zolang het water kookt.'];
  if (T >= 90 && S.gas) return ['Bijna 100 °C', 'Onderin ontstaan dampbellen. Ze verdwijnen voordat ze het oppervlak halen.'];
  if (T > 35 && BELLEN.some(b => b.soort === 'lucht')) return ['Luchtbelletjes', 'Er ontstaan kleine luchtbelletjes. De lucht gaat uit het water. Het water kookt nog niet.'];
  return ['Vloeibaar water', S.gas ? 'Het water wordt warmer.' : T > KAMER + 1 ? 'Het water koelt langzaam af.' : T < KAMER - 1 ? 'Het water warmt langzaam op tot kamertemperatuur.' : 'Water op kamertemperatuur.'];
}
function tekenCaption() {
  if (CAP) { $('#caption').innerHTML = CAP.html || `<div class="f">${CAP[0]}</div><div class="hand">${CAP[1]}</div>`; return; }
  if (V.beeld !== 'pan') return;
  const [f, t] = panTekst();
  $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>
   <div class="meter"><span>temperatuur <b>${fmt(S.T)} °C</b></span><span>ijs <b>${fmt(S.ijs)} g</b></span><span>water <b>${fmt(vloeibaar(S))} g</b></span><span>verdampt <b>${fmt(S.damp)} g</b></span></div>`;
}
function zetCaption(f, t) { CAP = f == null ? null : [f, t]; tekenCaption(); }

/* ================= animatielus ================= */
let vorige = performance.now(), capT = 0, vraagGeluk = 0;
/* Klok voor het bewegende vak onder het schema of de foto's: begint opnieuw bij een andere keuze. */
const klok = {id: '', t: 0};
const tijdVoor = id => { if (klok.id !== id) { klok.id = id; klok.t = 0; } return klok.t; };
const metNeerslagvak = () => V.beeld === 'neerslag' && V.ns.licht != null && V.namen && !V.ns.namenVerborgen;
const metVak = () => V.beeld === 'overgang' && V.ov.licht != null || metNeerslagvak();
function tekenScene() {
  const svg = $('#scene'), vb = metVak() ? '0 0 540 684' : '0 0 540 470';
  if (svg.getAttribute('viewBox') !== vb) svg.setAttribute('viewBox', vb);
  const html = V.beeld === 'pan' ? tekenPan() : V.beeld === 'thermo' ? tekenThermo() : V.beeld === 'overgang' ? tekenOvergang() : V.beeld === 'neerslag' ? tekenNeerslag() : V.beeld === 'fasebak' ? tekenFaseBak() : tekenFasebalk();
  svg.innerHTML = html;
  const label=({pan: 'Bekerglas op een driepoot boven een Teclubrander, met een thermometer. ' + panTekst().join('. ') + (V.loep ? ' Vergrootglas: '+loepBeeld(overgangsloep,V.kijk).bijschrift : ''),
    fasebak: 'Waterdeeltjes: '+faseNaam(faseModel)+'. '+faseBijschrift(),
    thermo: 'Vloeistofthermometer', overgang: 'Schema van de drie fasen met de zes faseovergangen' + (V.ov.licht != null ? `. Daaronder gaan watermoleculen van ${OVERGANGEN[V.ov.licht].van} naar ${OVERGANGEN[V.ov.licht].naar}` : ''), neerslag: 'Zes soorten neerslag' + (metNeerslagvak() ? `. Daaronder zie je hoe ${NEERSLAG[V.ns.licht].n} ontstaat` : ''), fasebalk: 'Smeltpunt en kookpunt van ' + V.fb.stof.n})[V.beeld];
  if(svg.getAttribute('aria-label')!==label)svg.setAttribute('aria-label',label);
}
function lus(nu) {
  const dt = Math.min(.05, (nu - vorige) / 1000); vorige = nu;
  if (!V.pauze && !document.hidden) {
    if (V.beeld === 'pan') {
      if (V.houd == null) {
        const {T, ijs, damp, tijd, gas} = S;
        stap(S, dt * V.snel); volgPlateau();
        volgFasevlak(T, ijs, damp, tijd, gas);
      } else S.T = V.houd;
      if (!stil()) { bellenStap(dt); if(V.loep)stapOvergangsloep(overgangsloep,dt,S,vloeibaar(S)); }
      tekenScene(); tekenGrafiek();
      capT += dt; if (capT > .25) { capT = 0; tekenCaption(); haak(); }
    } else if (V.beeld === 'thermo') { tekenScene(); }
    else if (metVak() && !stil()) { klok.t += dt; if (nu - modelTijd >= 32) { tekenScene(); modelTijd = nu; } }
    else if(V.beeld==='fasebak'&&!stil()){
      stapFaseModel(faseModel,dt);
      if(nu-modelTijd>=32){tekenScene();modelTijd=nu;}
    }
  }
  requestAnimationFrame(lus);
}
let haken = [];   // functies die af en toe kijken of iets gebeurd is (voorspellen)
function haak() { haken.forEach(f => f()); }
function zetBeeld(b, opt = {}) {
  V.beeld = b; CAP = null; V.houd = null;
  V.graf.verberg = !(b === 'pan' || opt.grafiek);
  if (opt.grafiek) { V.graf.modus = 'vast'; V.graf.curve = opt.grafiek; } else V.graf.modus = 'live';
  $('#diagramvak').classList.toggle('verberg-mobiel', !opt.grafiek);
  document.querySelector('#loep').hidden = b !== 'pan';
  document.querySelector('#snel').hidden = b !== 'pan';
  tekenScene(); tekenGrafiek(); tekenCaption();
}

/* ================= tabbladen ================= */
let TAB = lees('tab', 'vrij'), OND = lees('onderdeel', 'fasen');
const par = new URLSearchParams(location.search);
if (['oefen', 'vrij', 'uitleg'].includes(par.get('tab'))) TAB = par.get('tab');
if (ONDERDELEN.some(o => o.id === par.get('onderdeel'))) OND = par.get('onderdeel');
if (!ONDERDELEN.some(o => o.id === OND)) OND = 'fasen';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => kiesTab(b.dataset.tab));
document.querySelector('nav.tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const bs = [...document.querySelectorAll('nav.tabs button')], i = bs.indexOf(document.activeElement); if (i < 0) return;
  const n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.focus(); kiesTab(n.dataset.tab);
});
function kiesTab(t) { TAB = t; bewaar('tab', t); stopSpeel(); haken = [];
  document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') { if (OND === 'door') OND = 'fasen'; zetWalk(); } else render(); }
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
}
function kiesOnderdeelSelect(huidig, opties = ONDERDELEN.filter(o => o.id !== 'door')) {
  return `<label class="small" for="ondkies">Onderdeel</label><select id="ondkies">${opties.map((o, i) => `<option value="${o.id}" ${o.id === huidig ? 'selected' : ''}>${i + 1}. ${o.t}</option>`).join('')}</select>`;
}
function bindOnderdeel(fn) { const el = $('#ondkies'); if (el) el.onchange = e => { OND = e.target.value; bewaar('onderdeel', OND); fn(); }; }
function ondNav(fn) {
  const lijst = ONDERDELEN.filter(o => o.id !== 'door'), i = lijst.findIndex(o => o.id === OND);
  const v = lijst[i - 1], n = lijst[i + 1];
  return `<div class="actions" style="justify-content:space-between;margin-top:4px">${v ? `<button type="button" class="btn sec" id="ondvor">← ${i}. ${v.t}</button>` : '<span></span>'}${n ? `<button type="button" class="btn" id="ondvol">${i + 2}. ${n.t} →</button>` : ''}</div>`;
}
function bindNav(fn) {
  const lijst = ONDERDELEN.filter(o => o.id !== 'door'), i = lijst.findIndex(o => o.id === OND);
  if ($('#ondvor')) $('#ondvor').onclick = () => { OND = lijst[i - 1].id; bewaar('onderdeel', OND); fn(); };
  if ($('#ondvol')) $('#ondvol').onclick = () => { OND = lijst[i + 1].id; bewaar('onderdeel', OND); fn(); };
}

/* =====================================================================
   OEFENEN — leerpad, rondes van 6 (5 foutloos = beheerst), aanpasbare hulp
   ===================================================================== */
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;

/* vraagbouwers: kies(...) en getal(...) zijn stappen */
const kies = (vraag, opties, goed, hint, uitleg) => ({soort: 'kies', vraag, opties: schud(opties), goed, hint, uitleg});
const getal = (vraag, goed, eenheid, hint, uitleg, fouten = [], marge = 0) => ({soort: 'getal', vraag, goed, eenheid, hint, uitleg, fouten, marge});
// Bekende fout bij een getalvraag: fouten = [[uitkomst, uitleg], ...]. Is alleen het teken fout, dan is het minteken vergeten of te veel.
const foutBijGetal = (st, v) => st.fouten.find(([f]) => Math.abs(f - v) < 1e-9)?.[1]
  || (v !== 0 && Math.abs(v + st.goed) < 1e-9 ? (st.goed < 0 ? 'Je bent het minteken vergeten. De temperatuur is onder 0.' : 'Het getal klopt, maar het minteken hoort er niet.') : 'Kijk nog eens.');
const zonder = (a, x) => a.filter(y => y !== x);

// Bekende fouten bij het aflezen van een thermometer met een getal bij elke 10 graden.
const fouteAflezing = (T, stapT) => {
  const onder = Math.floor(T / 10) * 10, stapjes = Math.round((T - onder) / stapT), uit = [];
  if (stapjes) uit.push([onder, 'Je las alleen het getal onder de vloeistof af. Tel de kleine streepjes erbij.'], [onder + 10, 'Je las het getal boven de vloeistof af. Zo ver komt de vloeistof nog niet.']);
  if (stapT > 1) uit.push([onder + stapjes, `Je telde elk streepje als 1 graad. Eén streepje is hier ${stapT} graden.`]);
  if (T < 0 && stapjes) uit.push([-(-onder + stapjes * stapT), 'Je telde de verkeerde kant op. Onder 0 komt het getal naar boven toe dichter bij 0.']);
  return uit.filter(([f], i) => f !== T && uit.findIndex(([g]) => g === f) === i);
};

const GEN = {
  fasen() {
    const SIT = [['een ijsblokje in je limonade', 'vast'], ['een plas regenwater op straat', 'vloeibaar'], ['de onzichtbare waterdamp in de lucht', 'gas', 'Waterdamp is een gas. Je kunt het niet zien.'],
      ['het witte wolkje boven een pan met kokend water', 'vloeibaar', 'Het wolkje bestaat uit kleine waterdruppeltjes. Echte waterdamp zie je niet.'], ['sneeuw op het dak', 'vast'], ['mist boven een weiland', 'vloeibaar', 'Mist bestaat uit heel kleine waterdruppeltjes.'],
      ['de bellen in kokend water', 'gas', 'In de dampbellen zit waterdamp.'], ['een ijspegel aan de dakgoot', 'vast'], ['water uit de kraan', 'vloeibaar'], ['hagelstenen', 'vast'], ['dauw op het gras', 'vloeibaar']];
    const soort = rnd(0, 9);
    if (soort <= 5) { const [s, f, u] = pick(SIT);
      return {tag: 'fase herkennen', ask: 'In welke fase is het water?', big: s, beeld: () => panVraag('water'),
        stappen: [kies(`In welke fase is het water in ${s}?`, ['vast', 'vloeibaar', 'gas'], f, 'Vast heeft een eigen vorm. Vloeibaar neemt de vorm van de bak aan. Gas zie je niet en vult de hele ruimte.', u || `Het water is ${f}.`)]}; }
    if (soort === 6) return {tag: 'begrip', ask: 'Vul in', big: 'De drie toestanden van een stof heten …', beeld: () => panVraag('water'),
      stappen: [kies('De drie toestanden (vast, vloeibaar, gas) heten …', ['fasen', 'mengsels', 'stoffen', 'temperaturen'], 'fasen', 'Vast, vloeibaar en gas: zo kan een stof voorkomen.', 'Vast, vloeibaar en gas zijn de drie fasen.')]};
    if (soort === 7) return {tag: 'kristal', ask: 'Sneeuwkristallen', big: 'Welke vorm heeft een sneeuwkristal altijd?', beeld: () => panVraag('water'),
      stappen: [kies('Een sneeuwkristal heeft altijd een …', ['zeshoekige vorm', 'vierkante vorm', 'driehoekige vorm', 'ronde vorm'], 'zeshoekige vorm', 'Tel de armen van een sneeuwvlok.', 'Sneeuwkristallen zijn altijd zeshoekig.')]};
    if (soort === 8) return {tag: 'kristal', ask: 'Vul in', big: 'Veel vaste stoffen hebben een kenmerkende, regelmatige …', beeld: () => panVraag('ijs0', {kijk: 'water'}),
      stappen: [kies('Veel vaste stoffen hebben een kenmerkende, regelmatige …', ['kristalstructuur', 'kookpunt', 'oplossing', 'dichtheid'], 'kristalstructuur', 'Kijk in het vergrootglas naar het ijs.', 'Een regelmatige structuur van een vaste stof heet een kristalstructuur.')]};
    return {tag: 'PLUS', ask: 'IJs drijft', big: 'Waarom blijft ijs drijven op water?', beeld: () => panVraag('ijs0'),
      stappen: [kies('IJs drijft op water, omdat …', ['ijs een kleinere dichtheid heeft dan water', 'ijs kouder is dan water', 'er altijd lucht in ijs zit', 'ijs een grotere dichtheid heeft dan water'], 'ijs een kleinere dichtheid heeft dan water', 'In ijs zitten de moleculen in een open patroon. Dezelfde massa neemt dan meer ruimte in.', 'IJs heeft een open structuur. Daardoor is de dichtheid van ijs kleiner dan die van water.')]};
  },
  neerslag() {
    const n = pick(NEERSLAG), i = NEERSLAG.indexOf(n), soort = rnd(0, 2);
    const naamOpties = [n.n, ...schud(zonder(NEERSLAG.map(x => x.n), n.n)).slice(0, 3)];
    if (soort === 0) return {tag: 'beschrijving → naam', ask: 'Welke soort neerslag is dit?', big: n.b, beeld: () => { zetBeeld('neerslag'); V.ns.licht = null; V.ns.namenVerborgen = true; tekenScene(); },
      stappen: [kies('Welke soort neerslag is dit?', naamOpties, n.n, 'Is het vast of vloeibaar? Valt het uit de lucht of ontstaat het op de grond?', `Dit is ${n.n}. ${n.o}`)], na: () => { V.ns.licht = i; V.ns.namenVerborgen = false; tekenScene(); }};
    if (soort === 1) return {tag: 'plaatje → naam', ask: 'Welke soort neerslag zie je in het gele vak?', big: 'Kijk naar het beeld', beeld: () => { zetBeeld('neerslag'); V.ns.licht = i; V.ns.namenVerborgen = true; tekenScene(); },
      stappen: [kies('Welke soort neerslag zie je in het gele vak?', naamOpties, n.n, 'Kijk goed: druppels of ijs? In de lucht of op de grond?', `Dit is ${n.n}: ${n.b}.`)], na: () => { V.ns.namenVerborgen = false; tekenScene(); }};
    return {tag: 'fase', ask: 'Vast of vloeibaar?', big: n.n, beeld: () => { zetBeeld('neerslag'); V.ns.licht = i; V.ns.namenVerborgen = true; tekenScene(); },
      stappen: [kies(`Is ${n.n} water in de vaste of in de vloeibare fase?`, ['vast', 'vloeibaar'], n.f, 'Regen en dauw zijn druppels. De andere soorten zijn ijs.', `${n.n[0].toUpperCase() + n.n.slice(1)} is ${n.f}.`)], na: () => { V.ns.namenVerborgen = false; tekenScene(); }};
  },
  thermo() {
    const soort = rnd(0, 7), keys = Object.keys(DELEN);
    if (soort <= 1) { const k = pick(keys);
      return {tag: 'onderdeel aanwijzen', ask: 'Welk onderdeel is geel omlijnd?', big: 'Kijk naar de thermometer', beeld: () => thermoVraag({licht: k, toonDelen: false}),
        stappen: [kies('Welk onderdeel van de thermometer is geel omlijnd?', keys.map(x => DELEN[x][0]), DELEN[k][0], 'Reservoir onderin, stijgbuis erboven, de vloeistof erin, de streepjes ernaast.', `Dat is de ${DELEN[k][0]}: ${DELEN[k][1]}.`)], na: () => { V.th.toonDelen = true; }}; }
    if (soort === 2) { const k = pick(keys);
      return {tag: 'beschrijving → onderdeel', ask: 'Welk onderdeel is dit?', big: DELEN[k][1], beeld: () => thermoVraag({toonDelen: false}),
        stappen: [kies('Welk onderdeel van de thermometer is dit?', keys.map(x => DELEN[x][0]), DELEN[k][0], 'Lees de beschrijving en kijk dan naar de thermometer.', `Dat is de ${DELEN[k][0]}.`)], na: () => { V.th.licht = k; V.th.toonDelen = true; }}; }
    if (soort <= 4) { const warm = Math.random() < .5;
      return {tag: 'werking', ask: warm ? 'Je zet de thermometer in warm water.' : 'Je haalt de thermometer uit warm water.', big: 'Wat doet de vloeistof?', beeld: () => thermoVraag({T: warm ? 20 : 60}),
        stappen: [kies('Wat gebeurt er met de vloeistof in de thermometer?', ['hij zet uit en stijgt', 'hij krimpt en daalt', 'hij blijft even hoog'], warm ? 'hij zet uit en stijgt' : 'hij krimpt en daalt', 'Een vloeistof neemt meer ruimte in als hij warmer wordt.', warm ? 'Warmer: de vloeistof zet uit. In de smalle stijgbuis stijgt hij dan.' : 'Kouder: de vloeistof krimpt. Het niveau in de stijgbuis daalt.')],
        na: () => { V.th.T = warm ? 60 : 20; }}; }
    if (soort <= 6) { const SIT = [['de temperatuur in een oven', 'oventhermometer', 'oven'], ['koorts', 'koortsthermometer', 'koorts'], ['de temperatuur van water bij een proef', 'vloeistofthermometer', 'vloeistof']];
      const [s, g, k] = pick(SIT);
      return {tag: 'soorten', ask: 'Welke thermometer gebruik je?', big: `Je meet ${s}.`, beeld: () => thermoVraag({}),
        stappen: [kies(`Waarmee meet je ${s}?`, SIT.map(x => x[1]), g, 'Een oven is heel heet. Koorts meet je op je lichaam.', g === 'oventhermometer' ? 'Een oventhermometer werkt met een wijzer en kan hoge temperaturen aan.' : g === 'koortsthermometer' ? 'Een koortsthermometer werkt elektronisch.' : 'Bij een proef gebruik je meestal een vloeistofthermometer.')],
        na: () => { V.th.soort = k; V.th.T = k === 'oven' ? 180 : k === 'koorts' ? 38.2 : 20; }}; }
    return {tag: 'PLUS', ask: 'Bimetaal', big: 'Waarom buigt een bimetaal als het warmer wordt?', beeld: () => thermoVraag({soort: 'bimetaal', T: 20}),
      stappen: [kies('Een bimetaal buigt bij verwarmen, omdat …', ['de twee metalen niet even veel uitzetten', 'de twee metalen smelten', 'het metaal krimpt bij verwarmen', 'er een vloeistof in zit'], 'de twee metalen niet even veel uitzetten', 'Een bimetaal is een strip van twee metalen die op elkaar vastzitten.', 'Het ene metaal zet meer uit dan het andere. Daardoor buigt de strip. Een wijzer laat dat zien.')],
      na: () => { V.th.T = 100; }};
  },
  schaal() {
    const soort = rnd(0, 6);
    if (soort <= 2) {       // aflezen, ook onder 0
      const stapT = pick([1, 2, 5]), T = stapT * rnd(Math.ceil(-18 / stapT), Math.floor(98 / stapT));
      return {tag: 'aflezen', ask: 'Lees de thermometer af.', big: 'Hoeveel graden is het?', beeld: () => thermoVraag({T, stapT}),
        stappen: [getal('Hoeveel graden is één klein streepje?', stapT, '°C', 'Tussen twee getallen staan een paar streepjes. Deel het verschil door het aantal stapjes.', `Eén klein streepje is ${stapT} °C.`,
                    [[10, 'Dat is het verschil tussen twee getallen op de schaal. Ertussen staan nog kleine streepjes.'], [10 / stapT, 'Je telde de stapjes. Deel het verschil door dat aantal.']].filter(([f]) => f !== stapT)),
                  getal('Welke temperatuur geeft de thermometer aan?', T, '°C', 'Zoek het getal net onder de bovenkant van de vloeistof. Tel dan de streepjes erbij.' + (T < 0 ? ' Onder 0 tel je naar beneden: het getal wordt negatief.' : ''), `De thermometer geeft ${fmt(T)} °C aan.`, fouteAflezing(T, stapT))]}; }
    if (soort === 3) { const p0 = 10 * rnd(2, 5), p100 = p0 + 10 * pick([16, 18, 20]), T = 10 * rnd(1, 9), pos = positieBij(T, p0, p100), per10 = (p100 - p0) / 10;
      return {tag: 'ijken', ask: `Het nulpunt staat op ${p0} mm, het honderdpunt op ${p100} mm.`, big: `Waar zet je het streepje voor ${T} °C?`, beeld: () => thermoVraag({schaal: 'blanco', merk0: p0 * 1.2, merk100: p100 * 1.2, T: -40, toonWaarde: false}),
        stappen: [getal('Hoeveel mm is 10 °C op deze schaal?', per10, 'mm', `Verdeel de afstand tussen 0 °C en 100 °C (${p100 - p0} mm) in tien gelijke delen.`, `${p100 - p0} mm : 10 = ${per10} mm per 10 °C.`,
                    [[p100 - p0, 'Dat is de afstand voor 100 °C. Deel door tien.'], [(p100 - p0) / 100, 'Dat is de afstand voor 1 °C. Je zoekt die voor 10 °C.'], [p100 / 10, 'Trek eerst de hoogte van het nulpunt af. Deel daarna door tien.']]),
                  getal(`Op welke hoogte (in mm) zet je het streepje voor ${T} °C?`, pos, 'mm', `Begin bij het nulpunt (${p0} mm) en tel ${T / 10} × ${per10} mm erbij.`, `${p0} + ${T / 10} × ${per10} = ${pos} mm.`,
                    [[pos - p0, 'Je bent het nulpunt vergeten. Tel de hoogte van het nulpunt erbij.']])]}; }
    if (soort === 4) return {tag: 'ijkpunten', ask: 'Je maakt zelf een schaal.', big: pick([0, 100]) === 0 ? 'Waar zet je de thermometer voor het nulpunt (0 °C)?' : 'Waar zet je de thermometer voor het honderdpunt (100 °C)?',
      beeld: () => thermoVraag({schaal: 'blanco', toonWaarde: false}), stappen: [], dyn: true};
    if (soort === 5) return {tag: 'verdelen', ask: 'Je hebt de streepjes voor 0 °C en 100 °C gezet.', big: 'Je verdeelt de afstand in tien gelijke delen. Hoeveel graden is één deel?', beeld: () => thermoVraag({schaal: 'blanco', merk0: 48, merk100: 264, T: -40, toonWaarde: false}),
      stappen: [getal('Hoeveel graden is één deel?', 10, '°C', 'Van 0 tot 100 °C is 100 graden. Deel door het aantal delen.', '100 : 10 = 10 °C per deel.', [[100, 'Dat is de hele schaal. Verdeel die over de delen.'], [1, 'Dan zou de schaal in honderd delen verdeeld zijn. Tel de delen.']])], na: () => { V.th.verdeeld = true; }};
    const fout = pick(['verschoven', 'ongelijk']);
    return {tag: 'schaal herstellen', ask: 'Deze schaal is fout gemaakt.', big: 'Wat is er mis?', beeld: () => thermoVraag({fout, stapT: 10, T: 50}),
      stappen: [kies('Wat is er mis met deze schaal?', ['het nulpunt zit op de verkeerde plek', 'de streepjes staan niet even ver uit elkaar', 'er is niets mis'], fout === 'verschoven' ? 'het nulpunt zit op de verkeerde plek' : 'de streepjes staan niet even ver uit elkaar',
        fout === 'verschoven' ? 'Staat de 0 bij smeltend ijs? Kijk naar de onderste getallen.' : 'Meet de afstand tussen de streepjes. Is die overal gelijk?',
        fout === 'verschoven' ? 'Alle getallen zijn 10 graden verschoven: de thermometer geeft overal 10 °C te veel aan. Zet het nulpunt opnieuw in smeltend ijs.' : 'Gelijke temperatuurverschillen horen bij gelijke afstanden. Verdeel de afstand opnieuw in tien gelijke delen.')]};
  },
  overgang() {
    const SIT = [['Een ijsblokje in de zon wordt een plasje water.', 'smelten'], ['Water in de vriezer wordt ijs.', 'stollen'], ['Een plas regenwater verdwijnt in de zon.', 'verdampen'],
      ['De badkamerspiegel beslaat na het douchen.', 'condenseren'], ['Een laag sneeuw verdwijnt op een koude, zonnige dag zonder te smelten.', 'vervluchtigen'], ['Op een koude nacht ontstaan ijskristallen op de autoruit.', 'rijpen'],
      ['’s Ochtends zitten er druppeltjes op het gras: dauw.', 'condenseren'], ['Op de takken ontstaat rijp.', 'rijpen'], ['Hoog in de lucht koelt waterdamp af en vormt een wolk.', 'condenseren'], ['Natte was droogt aan de lijn.', 'verdampen'],
      ['Koude regen wordt ijs op de bevroren weg: ijzel.', 'stollen'], ['Een sneeuwpop wordt kleiner terwijl het vriest.', 'vervluchtigen'], ['Kaarsvet loopt langs de kaars naar beneden.', 'smelten'], ['Er komen druppels op een koud blikje uit de koelkast.', 'condenseren']];
    const soort = rnd(0, 7), namen = OVERGANGEN.map(o => o.n);
    if (soort <= 2) { const o = pick(OVERGANGEN), i = OVERGANGEN.indexOf(o);
      return {tag: 'van → naar', ask: `Van ${o.van} naar ${o.naar}.`, big: 'Hoe heet deze faseovergang?', beeld: () => { zetBeeld('overgang'); V.ov.licht = i; V.ov.naamVerborgen = true; tekenScene(); },
        stappen: [kies(`Hoe heet de overgang van ${o.van} naar ${o.naar}?`, namen, o.n, 'Kijk naar de pijl in het beeld.', `Van ${o.van} naar ${o.naar} heet ${o.n}. ${o.vb}`)], na: () => { V.ov.naamVerborgen = false; tekenScene(); }}; }
    if (soort <= 5) { const [s, n] = pick(SIT), o = OVERGANGEN.find(x => x.n === n);
      return {tag: 'situatie', ask: s, big: 'Welke faseovergang is dit?', beeld: () => { zetBeeld('overgang'); V.ov.licht = null; tekenScene(); },
        stappen: [kies('Welke faseovergang is dit?', namen, n, 'Wat was het eerst: vast, vloeibaar of gas? En wat wordt het?', `Van ${o.van} naar ${o.naar}: ${n}.`)], na: () => { V.ov.licht = OVERGANGEN.indexOf(o); tekenScene(); }}; }
    if (soort === 6) { const o = pick(OVERGANGEN);
      return {tag: 'warmte', ask: `Bij ${o.n} …`, big: 'Moet er warmte bij of gaat er warmte af?', beeld: () => { zetBeeld('overgang'); V.ov.licht = null; tekenScene(); },
        stappen: [kies(`Moet er bij ${o.n} warmte bij, of gaat er warmte af?`, ['er moet warmte bij', 'er gaat warmte af'], o.w === 'erbij' ? 'er moet warmte bij' : 'er gaat warmte af', 'Van vast naar vloeibaar naar gas kost warmte. Andersom komt warmte vrij.', `Bij ${o.n} ${o.w === 'erbij' ? 'moet er warmte bij' : 'gaat er warmte af'}.`)], na: () => { V.ov.licht = OVERGANGEN.indexOf(o); tekenScene(); }}; }
    return {tag: 'PLUS', ask: 'Vriesdrogen', big: 'Bevroren voedsel wordt droog in een ruimte met heel weinig lucht. Wat gebeurt er met het ijs?', beeld: () => { zetBeeld('overgang'); V.ov.licht = null; tekenScene(); },
      stappen: [kies('Wat gebeurt er met het ijs bij vriesdrogen?', ['het vervluchtigt', 'het smelt', 'het condenseert', 'het rijpt'], 'het vervluchtigt', 'Het ijs wordt niet eerst water.', 'Bij vriesdrogen gaat het ijs direct over in waterdamp: vervluchtigen. Het voedsel blijft droog over.')],
      na: () => { V.ov.licht = 5; tekenScene(); }};
  },
  koken() {
    const soort = rnd(0, 6);
    if (soort <= 2) { const [T, goed] = pick([[60, 'kleine luchtbelletjes'], [95, 'dampbellen die verdwijnen'], [100, 'het water kookt']]);
      return {tag: 'kijken', ask: 'Kijk naar het bekerglas.', big: 'Wat zie je?', beeld: () => { panVraag(T >= 95 ? 'heet' : 'water', {T, gas: true, houd: true}); V.graf.verberg = true; tekenGrafiek(); },
        stappen: [kies('Wat zie je in het bekerglas?', ['kleine luchtbelletjes', 'dampbellen die verdwijnen', 'het water kookt'], goed, 'Kijk waar de bellen ontstaan en of ze het oppervlak halen.',
          goed === 'kleine luchtbelletjes' ? 'Kleine belletjes op de bodem en tegen de wand: er gaat lucht uit het water.' : goed === 'dampbellen die verdwijnen' ? 'Grote bellen onderin die verdwijnen: het water is bijna 100 °C.' : 'De dampbellen halen het oppervlak en barsten: het water kookt.')], na: () => { V.graf.verberg = false; zetCaption(null); }}; }
    if (soort === 3) return {tag: 'dampbel', ask: 'Koken', big: 'Wat zit er in een dampbel?', beeld: () => panVraag('koken', {gas: true}),
      stappen: [kies('Wat zit er in een dampbel?', ['waterdamp', 'lucht', 'niets', 'zuurstof'], 'waterdamp', 'Bij koken wordt water een gas.', 'In een dampbel zit waterdamp: water in de gasfase.')]};
    if (soort === 4) return {tag: 'verklaren', ask: 'Het water is 95 °C.', big: 'Waarom verdwijnen de dampbellen voordat ze boven zijn?', beeld: () => panVraag('heet', {T: 95, gas: true, houd: true}),
      stappen: [kies('Waarom verdwijnen de dampbellen?', ['bovenin is het water nog iets koeler: de damp wordt weer water', 'de bellen lossen op in de lucht', 'de bellen ontploffen', 'de brander is te zwak'], 'bovenin is het water nog iets koeler: de damp wordt weer water', 'Waar is het water het warmst: bij de bodem of bovenin?', 'Onderin, vlak boven de vlam, is het water het warmst. Bovenin is het nog geen 100 °C. Daar condenseert de damp weer.')]};
    if (soort === 5) return {tag: 'kookpunt', ask: 'Water koken', big: 'Bij welke temperatuur kookt water?', beeld: () => panVraag('heet', {gas: true}),
      stappen: [getal('Bij welke temperatuur kookt water?', 100, '°C', 'Kijk naar het honderdpunt van een thermometer.', 'Water kookt bij 100 °C. Dat is het kookpunt van water.', [[0, 'Dat is het smeltpunt van ijs, het nulpunt van de thermometer.']])]};
    return {tag: 'voorspellen', ask: 'Het water kookt. De brander blijft aan.', big: 'Wat doet de temperatuur?', beeld: () => panVraag('koken', {gas: true}),
      stappen: [kies('Wat doet de temperatuur als je blijft verwarmen?', ['die blijft 100 °C', 'die stijgt verder', 'die daalt'], 'die blijft 100 °C', 'Kijk naar het diagram onder het beeld.', 'De temperatuur blijft 100 °C. De warmte gaat naar het verdampen van het water.')]};
  },
  punten() {
    const soort = rnd(0, 8);
    if (soort === 0) return {tag: 'begrippen', ask: 'Vul in', big: pick(['De temperatuur waarbij water bevriest, heet het …', 'De temperatuur waarbij een vaste stof gaat smelten, heet het …', 'De temperatuur waarbij een vloeistof gaat koken, heet het …']), beeld: () => panVraag('water'), stappen: [], dyn: true};
    if (soort <= 2) { const st = pick(STOFFEN.filter(x => x.n !== 'water')), T = pick([st.s - 20, Math.round((st.s + st.k) / 2), st.k + 30]), f = T < st.s ? 'vast' : T < st.k ? 'vloeibaar' : 'gas';
      return {tag: 'fase bij temperatuur', ask: `${st.n[0].toUpperCase() + st.n.slice(1)}: smeltpunt ${fmt(st.s)} °C, kookpunt ${fmt(st.k)} °C.`, big: `In welke fase is ${st.n} bij ${fmt(T)} °C?`,
        beeld: () => fasebalkVraag(st, T, true), stappen: [kies(`In welke fase is ${st.n} bij ${fmt(T)} °C?`, ['vast', 'vloeibaar', 'gas'], f, 'Onder het smeltpunt: vast. Tussen smeltpunt en kookpunt: vloeibaar. Boven het kookpunt: gas.', `${fmt(T)} °C ligt ${f === 'vast' ? 'onder het smeltpunt' : f === 'gas' ? 'boven het kookpunt' : 'tussen smeltpunt en kookpunt'}: ${st.n} is ${f}.`)],
        na: () => { V.fb.verberg = false; tekenScene(); }}; }
    if (soort === 3) { const vl = STOFFEN.filter(x => x.s < 20 && x.k > 20), st = pick(vl), opts = [st.n, ...schud(vl.filter(x => x !== st)).slice(0, 2).map(x => x.n)];
      return {tag: 'stofeigenschap', ask: `Een onbekende vloeistof kookt bij ${fmt(st.k)} °C.`, big: 'Welke stof kan het zijn?', beeld: () => { zetBeeld('pan'); toonTabelCaption(); },
        extra: true, stappen: [kies('Welke stof kan het zijn? Kijk in de tabel.', opts, st.n, 'Elke stof heeft een eigen kookpunt.', `${st.n[0].toUpperCase() + st.n.slice(1)} kookt bij ${fmt(st.k)} °C. Het kookpunt is een stofeigenschap: zo kun je een stof herkennen.`)]}; }
    if (soort === 4) { const st = pick(STOFFEN), d = st.k - st.s;
      return {tag: 'rekenen', ask: `${st.n[0].toUpperCase() + st.n.slice(1)} smelt bij ${fmt(st.s)} °C en kookt bij ${fmt(st.k)} °C.`, big: 'Hoeveel graden zit er tussen smeltpunt en kookpunt?', beeld: () => fasebalkVraag(st, Math.round((st.s + st.k) / 2), false),
        stappen: [getal('Hoeveel graden zit ertussen?', d, '°C', st.k < 0 ? `Beide temperaturen liggen onder 0. Trek ${-st.k} af van ${-st.s}.` : st.s < 0 ? `Van ${fmt(st.s)} naar 0 is ${-st.s} graden. Tel daar het stuk van 0 tot ${fmt(st.k)} bij.` : 'Trek het smeltpunt af van het kookpunt.', `${fmt(st.k)} − (${fmt(st.s)}) = ${d} °C.`,
                    st.k < 0 ? [[-st.k - st.s, 'Je telde de getallen op. Beide temperaturen liggen onder 0: trek ze van elkaar af.']] : st.s < 0 ? [[st.k + st.s, 'Je bent vergeten dat het smeltpunt onder 0 ligt. Tel de twee stukken bij elkaar op.']] : [[st.k + st.s, 'Je telde de getallen op. Je zoekt het verschil.']])]}; }
    if (soort === 5) return {tag: 'zout', ask: 'In de winter strooien ze zout op de weg.', big: 'Waarom?', beeld: () => panVraag('ijs0', {zout: true}),
      stappen: [kies('Waarom strooien ze zout op de weg?', ['zout maakt het vriespunt van water lager', 'zout maakt het ijs warmer', 'zout maakt het kookpunt lager', 'zout lost het ijs op zonder dat het smelt'], 'zout maakt het vriespunt van water lager', 'Bij welke temperatuur bevriest zout water?', 'Met zout bevriest water pas bij een lagere temperatuur. Antivries in een auto werkt net zo.')]};
    if (soort === 6) return {tag: 'stofeigenschap', ask: 'Kookpunt en smeltpunt', big: 'Waarom zijn kookpunt en smeltpunt stofeigenschappen?', beeld: () => { zetBeeld('pan'); toonTabelCaption(); },
      extra: true, stappen: [kies('Kookpunt en smeltpunt zijn stofeigenschappen, omdat …', ['elke stof een eigen kookpunt en smeltpunt heeft', 'alle stoffen bij 100 °C koken', 'ze afhangen van hoeveel stof je hebt', 'ze afhangen van de vorm van de stof'], 'elke stof een eigen kookpunt en smeltpunt heeft', 'Kijk in de tabel: hebben stoffen dezelfde waarden?', 'Elke stof heeft een eigen kookpunt en smeltpunt. Daarmee kun je stoffen herkennen.')]};
    const st = pick(STOFFEN.filter(x => x.k <= 400 && x.s > -150)), c = maakCurve(st);
    return {tag: 'PLUS diagram', ask: 'Een stof wordt verwarmd.', big: 'Lees het diagram af.', beeld: () => { zetBeeld('pan', {grafiek: c}); V.graf.plateauNamen = false; zetCaption('Temperatuur-tijddiagram', 'Een onbekende stof wordt verwarmd. Kijk naar de vlakke stukken.'); },
      stappen: [getal('Bij welke temperatuur smelt deze stof?', st.s, '°C', 'Het eerste vlakke stuk is het smelten.', `Op het eerste vlakke stuk smelt de stof: ${fmt(st.s)} °C.`),
                kies('Wat gebeurt er op het tweede vlakke stuk?', ['de stof kookt', 'de stof smelt', 'de stof stolt', 'er gebeurt niets'], 'de stof kookt', 'Het tweede vlakke stuk ligt bij een hogere temperatuur.', `Op het tweede vlakke stuk kookt de stof: ${fmt(st.k)} °C. De temperatuur blijft gelijk tot alles verdampt is.`)]};
  },
};
/* vragen die een keuze vooraf vragen (dyn) worden hier afgemaakt */
function maakDyn(q) {
  if (q.tag === 'ijkpunten') { const nul = q.big.includes('nulpunt'); /* niet zoeken op '0 °C)': dat staat ook in '100 °C)' (audit Vakinhoud, #2270) */ q.stappen = [kies(q.big, ['in smeltend ijs', 'in kokend water', 'in water van kamertemperatuur'], nul ? 'in smeltend ijs' : 'in kokend water', 'Welke twee temperaturen zijn altijd hetzelfde?', nul ? 'Smeltend ijs is altijd 0 °C. Daar zet je het nulpunt.' : 'Kokend zuiver water is altijd 100 °C (bij normale luchtdruk). Daar zet je het honderdpunt.')];
    q.na = () => { V.th.bad = nul ? 'ijs' : 'kook'; V.th.T = nul ? 0 : 100; V.th.toonWaarde = true; }; }
  if (q.tag === 'begrippen') { const g = q.big.includes('bevriest') ? 'vriespunt' : q.big.includes('smelten') ? 'smeltpunt' : 'kookpunt';
    q.stappen = [kies(q.big.replace(' …', ':'), ['vriespunt', 'smeltpunt', 'kookpunt', 'stolpunt'].filter(x => !(g === 'vriespunt' && x === 'stolpunt')), g, 'Smelten → smeltpunt, koken → kookpunt, bevriezen → vriespunt.', g === 'vriespunt' ? 'Het vriespunt van water is 0 °C. Bij andere stoffen zeg je stolpunt.' : g === 'smeltpunt' ? 'Het smeltpunt van ijs is 0 °C.' : 'Het kookpunt van water is 100 °C.')]; }
  return q;
}
function panVraag(soort, o = {}) {
  zetBeeld('pan'); nieuwWater(soort);
  if (o.T != null) S.T = o.T; if (o.gas) S.gas = true; if (o.zout) S.zout = true; if (o.kijk) V.kijk = o.kijk;
  if (S.T >= 95) luchtVoorraad = 0;
  if (o.houd) V.houd = S.T;
  S.hist = [[0, S.T]]; V.snel = 8; zetSnel(); V.graf.plateauNamen = true;
}
function zoom(min, max) { const d = 224 * 100 / (max - min); return {min, max, p0: 8 - d * min / 100, p100: 8 - d * min / 100 + d}; }
function zoomVoor(T, stapT) { const R = stapT === 1 ? 40 : stapT === 2 ? 80 : 130; let min = Math.floor((T - R / 2) / 10) * 10; min = klem(min, -20, 110 - R); return zoom(min, min + R); }
function thermoVraag(o) {
  if (o.stapT && o.T != null && !o.min) Object.assign(o, zoomVoor(o.T, o.stapT));
  Object.assign(V.th, {T: 20, schaal: 'normaal', stapT: 10, min: -20, max: 110, p0: 40, p100: 220, merk0: null, merk100: null, verdeeld: false, fout: null, licht: null, bad: null, soort: 'vloeistof', toonWaarde: true, toonDelen: true}, o);
  V.th.Ts = V.th.T; zetBeeld('thermo'); zetCaption('Vloeistofthermometer', V.th.schaal === 'blanco' ? 'Een thermometer zonder schaal.' : 'Lees af waar de vloeistof ophoudt.');
}
function fasebalkVraag(st, T, verberg) { V.fb = {stof: st, T, verberg}; zetBeeld('fasebalk'); zetCaption(st.n, `Smeltpunt ${fmt(st.s)} °C, kookpunt ${fmt(st.k)} °C.`); }
const stofTabel = () => `<table class="stoftabel"><thead><tr><th>stof</th><th>smeltpunt</th><th>kookpunt</th></tr></thead><tbody>${STOFFEN.filter(x => x.k < 800).map(x => `<tr><td>${x.n}</td><td>${fmt(x.s)} °C</td><td>${fmt(x.k)} °C</td></tr>`).join('')}</tbody></table>`;
function toonTabelCaption() { CAP = {html: `<div class="f">Smeltpunt en kookpunt</div>${stofTabel()}`}; tekenCaption(); }

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  zetBeeld('pan'); if (S.tijd === 0 && !S.gas) nieuwWater('water');
  const next = ONDERDELEN.find(l => !PROG[l.id]?.mastered) || ONDERDELEN.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${ONDERDELEN.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : i + 1}</span>
      <div class="lvtxt"><strong>${l.t}</strong><span class="small">${l.d}</span>${l.ex ? `<span class="ex">${l.ex}</span>` : ''}</div>
      <div class="lvact"><button type="button" class="btn ${l === next ? '' : 'sec'}" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p>
    <div class="actions"><button type="button" class="btn sec" id="wis">Voortgang wissen</button></div></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(b.dataset.start));
  $('#wis').onclick = () => { if (confirmWis()) { PROG = {}; bewaar('voortgang', PROG); renderOefen(); } };
}
let wisKlik = 0; function confirmWis() { if (++wisKlik >= 2) { wisKlik = 0; return true; } $('#wis').textContent = 'Klik nog een keer om te wissen'; setTimeout(() => { wisKlik = 0; if ($('#wis')) $('#wis').textContent = 'Voortgang wissen'; }, 3000); return false; }
const sleutel = q => q.ask + '|' + q.big + '|' + q.stappen.map(s => s.goed).join('|');
function startRonde(id) { R = {ond: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gezien: new Set()}; nieuweVraag(); }
function nieuweVraag() {
  let q, k = 0;
  do { const id = R.ond === 'door' ? pick(ONDERDELEN.filter(o => o.id !== 'door')).id : R.ond; q = maakDyn(GEN[id]()); q.van = id; k++; }
  while (R.gezien.has(sleutel(q)) && k < 25);
  R.gezien.add(sleutel(q));
  Q = {...q, si: 0, fout: false, gekozen: {}};
  document.body.classList.add('vraag-actief');
  q.beeld && q.beeld();
  render();
  vraagInBeeld();
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hintHTML(tekst) {
  if (R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = ONDERDELEN.find(o => o.id === R.ond);
  const stappen = Q.stappen.map((st, i) => {
    if (i > Q.si) return '';
    const klaar = i < Q.si, nr = Q.stappen.length > 1 ? `<span class="num">${i + 1}</span>` : '';
    let inv = '';
    if (st.soort === 'kies') inv = `<div class="choices">${st.opties.map(o => `<button type="button" class="choice ${klaar && o === st.goed ? 'ok' : ''} ${Q.gekozen[i]?.includes(o) && o !== st.goed ? 'no' : ''}" data-i="${i}" data-o="${esc(o)}" ${klaar ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
    else inv = `<form class="inrow" data-form="${i}"><input id="in${i}" inputmode="decimal" autocomplete="off" aria-label="${esc(st.vraag)}" ${klaar ? `disabled value="${fmt(st.goed, st.goed % 1 ? 1 : 0)}"` : ''}><span class="small">${st.eenheid}</span><button class="btn" ${klaar ? 'disabled' : ''}>Controleer</button></form>`;
    return `<section class="card step ${klaar ? 'done' : ''}"><h3>${nr}${esc(st.vraag)}</h3>${klaar ? '' : hintHTML(st.hint)}${inv}<div class="fb ${klaar ? 'good' : ''}" id="fb${i}" aria-live="polite">${klaar ? `<b>Goed!</b> ${st.uitleg}` : ''}</div></section>`;
  }).join('');
  $('#left').innerHTML = `<div class="qhead"><span>${ONDERDELEN.indexOf(L) + 1}. ${L.t} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${esc(Q.tag)}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="ask">${esc(Q.ask)}</div><div class="big" style="font-size:clamp(1.25rem,3.4vw,1.7rem)">${esc(Q.big)}</div></div>${Q.extra ? `<section class="card">${stofTabel()}</section>` : ''}${stappen}<div id="nextwrap"></div>`;
  $('#stop').onclick = () => { R = null; Q = null; document.body.classList.remove('vraag-actief'); render(); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not([disabled])').forEach(b => b.onclick = () => antwoord(+b.dataset.i, b.dataset.o));
  $('#left').querySelectorAll('form[data-form]').forEach(f => f.onsubmit = e => { e.preventDefault(); const i = +f.dataset.form, v = $('#in' + i).value.trim();
    if (!v) { const fb = $('#fb' + i); fb.className = 'fb hint'; fb.textContent = 'Vul een getal in.'; return; }
    antwoord(i, leesGetal(v)); /* gedeelde leesregel: komma of punt, minteken, eenheid erachter mag */ });
  const open = $('#left').querySelector('form[data-form] input:not([disabled])'); if (open) open.focus();
}
function antwoord(i, v) {
  const st = Q.stappen[i], goed = st.soort === 'kies' ? v === st.goed : Number.isFinite(v) && Math.abs(v - st.goed) <= st.marge + 1e-9;
  if (!goed) {
    Q.fout = true; (Q.gekozen[i] = Q.gekozen[i] || []).push(v);
    if (st.soort === 'kies') { const b = [...$('#left').querySelectorAll(`.choice[data-i="${i}"]`)].find(x => x.dataset.o === v); if (b) { b.classList.add('no'); b.disabled = true; } }
    const fb = $('#fb' + i); fb.className = 'fb bad';
    fb.innerHTML = `<b>Niet goed.</b> ${st.soort === 'getal' && !Number.isFinite(v) ? 'Dat is geen getal.' : st.soort === 'getal' ? foutBijGetal(st, v) : 'Kijk nog eens.'} ${st.hint}`;
    return;
  }
  Q.si = i + 1;
  if (Q.si < Q.stappen.length) { renderVraag(); return; }
  const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.big}); schoon ? R.goed++ : R.fout++;
  Q.na && Q.na(); if (V.beeld !== 'pan') tekenScene();
  const melding = aanpassen(schoon); renderVraag();
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${melding}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; document.body.classList.remove('vraag-actief'); bewaarRonde(); render(); } else nieuweVraag(); };
  $('#verder').focus();
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
}
function aanpassen(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  return '';
}
function bewaarRonde() { const p = PROG[R.ond] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[R.ond] = p; bewaar('voortgang', PROG); }
function renderResultaat() {
  $('#score').textContent = '';
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? '<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>' : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terugpad">Naar het leerpad</button><button class="btn sec" id="nogeens">Nog een ronde</button></div></section>`;
  $('#terugpad').onclick = () => { R = null; render(); };
  $('#nogeens').onclick = () => startRonde(R.ond);
}

/* =====================================================================
   VRIJ PROBEREN
   ===================================================================== */
const BEGIN = [['ijs', 'IJs van −20 °C'], ['water', 'Water van 20 °C'], ['heet', 'Heet water van 95 °C'], ['ijs0', 'IJs en water van 0 °C']];
let BEGINKEUZE = 'ijs';
const VOORSPEL = {smelten: lees('voorspel-smelten', ''), koken: lees('voorspel', '')};
function vrijKop(titel, uitleg, info) {
  return `<section class="card"><div class="kop" style="display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap"><h2 style="margin-right:auto">Vrij proberen</h2><div style="min-width:220px">${kiesOnderdeelSelect(OND)}</div></div>
    <p><b>${titel}.</b> ${uitleg} <span class="small">Hier zijn geen opgaven en geen score.</span></p>${info ? `<details class="info"><summary aria-label="Meer uitleg"><span aria-hidden="true">?</span></summary><div><p>${info}</p></div></details>` : ''}`;
}
function renderVrij() {
  haken = [];
  ({fasen: fasenWeergave==='deeltjes'?vrijFaseBak:vrijPan, koken: vrijPan, door: vrijPan, punten: vrijPunten, neerslag: vrijNeerslag, thermo: vrijThermo, schaal: vrijSchaal, overgang: vrijOvergang})[OND]();
}
function kiesFasenBeeld(waarde){
  fasenWeergave=waarde;
  renderVrij();
  document.querySelector(`[data-fasen-beeld="${waarde}"]`)?.focus();
}
function fasenKeuze(actief){
  return `<div class="ctrl"><div class="seg" role="group" aria-label="Weergave van water">
    <button type="button" data-fasen-beeld="brander" aria-pressed="${actief==='brander'}">Branderproef</button>
    <button type="button" data-fasen-beeld="deeltjes" aria-pressed="${actief==='deeltjes'}">Fasen vergelijken</button>
    </div></div>`;
}
function koppelFasenKeuze(){
  document.querySelectorAll('[data-fasen-beeld]').forEach(b=>b.onclick=()=>kiesFasenBeeld(b.dataset.fasenBeeld));
}
function vrijFaseBak(){
  zetBeeld('fasebak');
  $('#left').innerHTML=vrijKop('Fasen vergelijken','Bekijk hetzelfde aantal H₂O-moleculen als ijs, vloeibaar water en waterdamp.',
    'Dit model werkt bij normale luchtdruk. De bak begrenst alleen het beeld; het is geen afgesloten drukvat. Aantallen, snelheden en afstanden zijn niet op schaal.')+
    fasenKeuze('deeltjes')+`<div class="ctrl" role="group" aria-label="Kies een voorbeeldfase">
     <button type="button" class="chipbtn" data-faset="-20">Vast</button>
     <button type="button" class="chipbtn" data-faset="20">Vloeibaar</button>
     <button type="button" class="chipbtn" data-faset="120">Gas</button>
    </div>
    <div class="schuif"><label for="fase-temperatuur">Temperatuur: <b id="fase-celsius"></b></label>
    <input type="range" id="fase-temperatuur" min="-40" max="140" step="1" value="${faseModel.T}"></div>
    <p class="small">Probeer ook precies 0 °C of 100 °C.</p></section>`+ondNav(renderVrij);
  const schuif=$('#fase-temperatuur'), knoppen=[...document.querySelectorAll('[data-faset]')];
  function tekst(){
    const t=`${fmt(faseModel.T)} °C`;
    $('#fase-celsius').textContent=t;
    schuif.value=faseModel.T;
    schuif.setAttribute('aria-valuetext',`${t}: ${faseNaam(faseModel)}`);
    knoppen.forEach(b=>b.setAttribute('aria-pressed',String(faseModel.T===Number(b.dataset.faset))));
    zetCaption(faseNaam(faseModel),faseBijschrift());
    tekenScene();
  }
  knoppen.forEach(b=>b.onclick=()=>{faseModel=maakFaseModel(Number(b.dataset.faset));tekst();});
  schuif.oninput=()=>{
    if(stil()||V.pauze)faseModel=maakFaseModel(Number(schuif.value));
    else stelFaseTemperatuur(faseModel,Number(schuif.value));
    tekst();
  };
  tekst();
  koppelFasenKeuze();bindOnderdeel(renderVrij);bindNav(renderVrij);
}
function vrijPan() {
  if (V.beeld !== 'pan' || V.graf.modus !== 'live' || V.graf.verberg || V.houd != null || S.zout) {
    nieuwWater(BEGINKEUZE); zetBeeld('pan');
  }
  CAP = null; V.graf.plateauNamen = true;
  const koken = OND === 'koken';
  const fase = koken || !BEGINKEUZE.startsWith('ijs') ? 'koken' : 'smelten';
  const vraag = OVERGANG[fase];
  $('#left').innerHTML = vrijKop(koken ? 'Water koken' : 'IJs, water en waterdamp', 'Verwarm ijs of water. Kijk naar de thermometer, het diagram en het vergrootglas.', 'Met <b>Tijd ×5</b> boven het beeld gaat het sneller. Kijk in ijs en water om smelten te volgen of kies het oppervlak om verdampen te zien. Alleen watermoleculen zijn getekend; afstanden en snelheid zijn schematisch.') + `
    ${OND==='fasen'?fasenKeuze('brander'):''}
    <div class="pick"><div class="picklabel">Waar begin je mee? <span>(${BEGIN.length} keuzes)</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorige keuze">←</button>
        <select id="vkies" aria-label="Begin met">${BEGIN.map(([k, t]) => `<option value="${k}" ${k === BEGINKEUZE ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <button type="button" class="btn sec" id="vvol" aria-label="Volgende keuze">→</button></div></div>
    <div class="ctrl"><button type="button" class="btn" id="gas" aria-pressed="${S.gas}">${S.gas ? 'Brander uit' : 'Brander aan'}</button><button type="button" class="btn sec" id="opnieuw">Opnieuw</button></div>
    <div class="ctrl"><span class="small">Waar kijk je met de loep?</span><span class="seg" role="group" aria-label="Waar kijk je met de loep?">
      <button type="button" data-k="water" aria-pressed="${V.kijk === 'water'}">ijs / water</button><button type="button" data-k="oppervlak" aria-pressed="${V.kijk === 'oppervlak'}">het oppervlak</button><button type="button" data-k="lucht" aria-pressed="${V.kijk === 'lucht'}">de lucht erboven</button></span></div>
  </section>
  <section class="card"><h3><span class="num">?</span>Voorspel eerst</h3>
    <p>${vraag.vraag} Je laat de brander aan. Wat doet de temperatuur?</p>
    <div class="choices" id="vsp">${['Die stijgt verder', `Die blijft ${vraag.T} °C`, 'Die daalt'].map((t, i) => `<button type="button" class="choice" data-v="${i}" aria-pressed="${VOORSPEL[fase] === String(i)}">${t}</button>`).join('')}</div>
    <div class="fb" id="vfb" aria-live="polite"></div><p class="small">Voorspellen mag, maar hoeft niet.</p></section>${ondNav(renderVrij)}`;
  const kiesB = k => { BEGINKEUZE = k; V.kijk=k.startsWith('ijs')?'water':'oppervlak'; nieuwWater(k); vrijPan(); };
  $('#vkies').onchange = e => kiesB(e.target.value);
  const i = BEGIN.findIndex(([k]) => k === BEGINKEUZE);
  $('#vvor').onclick = () => kiesB(BEGIN[(i - 1 + BEGIN.length) % BEGIN.length][0]); $('#vvol').onclick = () => kiesB(BEGIN[(i + 1) % BEGIN.length][0]);
  $('#gas').onclick = () => { S.gas = !S.gas; S.droog = false; vrijPan(); $('#gas').focus(); };
  $('#opnieuw').onclick = () => kiesB(BEGINKEUZE);
  document.querySelectorAll('.seg [data-k]').forEach(b => b.onclick = () => { V.kijk = b.dataset.k; vrijPan(); tekenScene(); document.querySelector('.seg [data-k="'+V.kijk+'"]')?.focus(); });
  document.querySelectorAll('#vsp .choice').forEach(b => b.onclick = () => {
    VOORSPEL[fase] = b.dataset.v; bewaar(fase === 'koken' ? 'voorspel' : 'voorspel-smelten', VOORSPEL[fase]);
    document.querySelectorAll('#vsp .choice').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    voorspelCheck(fase);
  });
  haken = [() => voorspelCheck(fase)]; voorspelCheck(fase);
  tekenGrafiek();
  koppelFasenKeuze();bindOnderdeel(renderVrij); bindNav(renderVrij);
}
function voorspelCheck(fase) {
  const fb = $('#vfb'), v = VOORSPEL[fase];
  if (!fb || v === '') return;
  const gezien = faseGezien(fase), sleutel = gezien ? v : 'wacht';
  if (fb.dataset.toestand === sleutel) return;
  fb.dataset.toestand = sleutel;
  fb.className = 'fb ' + (!gezien ? 'info' : v === '1' ? 'good' : 'bad');
  fb.innerHTML = !gezien ? OVERGANG[fase].wacht
    : (v === '1' ? '<b>Goed voorspeld!</b> ' : '<b>Kijk nog eens.</b> ')
      + `Het vlakke stuk in het diagram laat zien dat de temperatuur ${OVERGANG[fase].T} °C blijft.`;
}
function vrijPunten() {
  const modus = lees('puntenmodus', 'zout');
  if (modus === 'zout') { if (V.beeld !== 'pan' || !S.zout) { zetBeeld('pan'); nieuwWater('ijs0'); } }
  else { V.fb.verberg = false; zetBeeld('fasebalk'); }
  $('#left').innerHTML = vrijKop('Kookpunt en smeltpunt', 'Doe zout bij ijs, of kijk bij welke temperatuur een stof smelt en kookt.', 'Elke stof heeft een eigen smeltpunt en kookpunt. Daarom zijn het stofeigenschappen.') + `
    <div class="ctrl"><span class="seg" role="group" aria-label="Proef"><button type="button" data-m="zout" aria-pressed="${modus === 'zout'}">Zout bij ijs</button><button type="button" data-m="stof" aria-pressed="${modus === 'stof'}">Smeltpunt en kookpunt</button></span></div>
    ${modus === 'zout' ? `<p>Je hebt ijs en water van 0 °C. Er staat geen brander onder. Doe er zout bij en kijk naar de thermometer.</p>
      <div class="ctrl"><button type="button" class="btn" id="zout" ${S.zout ? 'disabled' : ''}>Zout erbij</button><button type="button" class="btn sec" id="opn">Opnieuw</button></div>
      <p class="small">Zo maak je een koudmakend mengsel. Zout op de weg werkt net zo: het vriespunt wordt lager.</p>`
    : `<div class="pick"><div class="picklabel">Kies een stof <span>(${STOFFEN.length} stoffen)</span></div><div class="pickrow"><select id="stof" aria-label="Stof">${STOFFEN.map((s, i) => `<option value="${i}" ${s === V.fb.stof ? 'selected' : ''}>${s.n}</option>`).join('')}</select></div></div>
      <div class="schuif"><label for="tschuif">Temperatuur: <b id="tlab">${fmt(V.fb.T)} °C</b></label><input type="range" id="tschuif" min="${V.fb.stof.s - 60}" max="${V.fb.stof.k + 60}" step="1" value="${V.fb.T}"></div>
      <div class="fb info" id="fasemelding" aria-live="polite"></div>`}
    </section>${ondNav(renderVrij)}`;
  document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { bewaar('puntenmodus', b.dataset.m); if (b.dataset.m === 'stof') { V.fb.T = 20; } vrijPunten(); });
  if (modus === 'zout') { $('#zout').onclick = () => { S.zout = true; vrijPunten(); }; $('#opn').onclick = () => { nieuwWater('ijs0'); vrijPunten(); }; }
  else {
    const melding = () => { const st = V.fb.stof, T = V.fb.T, f = T < st.s ? 'vast' : T < st.k ? 'vloeibaar' : 'gas'; $('#fasemelding').innerHTML = `Bij ${fmt(T)} °C is ${st.n} <b>${f}</b>.`; $('#tlab').textContent = fmt(T) + ' °C'; zetCaption(st.n, `Smeltpunt ${fmt(st.s)} °C, kookpunt ${fmt(st.k)} °C.`); tekenScene(); };
    $('#stof').onchange = e => { V.fb.stof = STOFFEN[+e.target.value]; V.fb.T = Math.round((V.fb.stof.s + V.fb.stof.k) / 2); vrijPunten(); };
    $('#tschuif').oninput = e => { V.fb.T = +e.target.value; melding(); }; melding();
  }
  bindOnderdeel(renderVrij); bindNav(renderVrij);
}
function vrijNeerslag() {
  zetBeeld('neerslag'); V.ns.namenVerborgen = false;
  const i = V.ns.licht, n = NEERSLAG[i];
  $('#left').innerHTML = vrijKop('Neerslag', 'Klik op een soort neerslag. Je ziet hoe het ontstaat en of het vast of vloeibaar is.') + `
    <div class="kaartjes" role="group" aria-label="Soort neerslag">${NEERSLAG.map((x, k) => `<button type="button" class="btn sec" data-n="${k}" aria-pressed="${k === i}">${x.n}</button>`).join('')}</div>
    <div class="fb info" aria-live="polite">${n ? `<b>${n.n[0].toUpperCase() + n.n.slice(1)}</b> (${n.f}): ${n.b}. ${n.o}` : 'Kies een soort neerslag.'}</div>${n && ['rijp','ijzel'].includes(n.n) ? neerslagVergelijking() : ''}</section>${ondNav(renderVrij)}`;
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { V.ns.licht = +b.dataset.n; vrijNeerslag(); });
  zetCaption('Neerslag', 'Regen en dauw zijn vloeibaar. Sneeuw, hagel, rijp en ijzel zijn vast. In het bewegende beeld zijn druppels, ijs en waterdamp (roze randjes) sterk vergroot en gaat alles sneller. Waterdamp is in het echt onzichtbaar.');
  tekenScene(); bindOnderdeel(renderVrij); bindNav(renderVrij);
}
function vrijThermo() {
  if (V.beeld !== 'thermo') thermoVraag({toonDelen: true});
  const t = V.th;
  $('#left').innerHTML = vrijKop('De thermometer', 'Verander de temperatuur en kijk wat de vloeistof doet. Klik op een onderdeel.', 'De vloeistof zet uit als hij warmer wordt. Omdat de stijgbuis heel smal is, zie je een klein beetje uitzetten toch goed.') + `
    <div class="schuif"><label for="tschuif">Temperatuur: <b id="tlab">${fmt(t.T)} °C</b></label><input type="range" id="tschuif" min="-20" max="${t.soort === 'oven' ? 300 : 110}" step="1" value="${t.T}"></div>
    <div class="ctrl"><span class="small">Onderdeel:</span>${Object.entries(DELEN).map(([k, [n]]) => `<button type="button" class="btn sec" data-d="${k}" aria-pressed="${t.licht === k}">${n}</button>`).join('')}</div>
    <div class="fb info" aria-live="polite">${t.licht ? `<b>${DELEN[t.licht][0]}</b>: ${DELEN[t.licht][1]}.` : 'Kies een onderdeel om het aan te wijzen.'}</div>
    <div class="ctrl"><span class="small">Andere thermometers:</span><span class="seg" role="group" aria-label="Soort thermometer">${[['vloeistof', 'alleen deze'], ['oven', 'oven'], ['koorts', 'koorts'], ['bimetaal', 'bimetaal (PLUS)']].map(([k, n]) => `<button type="button" data-s="${k}" aria-pressed="${t.soort === k}">${n}</button>`).join('')}</span></div>
    </section>${ondNav(renderVrij)}`;
  $('#tschuif').oninput = e => { t.T = +e.target.value; $('#tlab').textContent = fmt(t.T) + ' °C'; };
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { t.licht = t.licht === b.dataset.d ? null : b.dataset.d; vrijThermo(); });
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { t.soort = b.dataset.s; if (t.soort !== 'oven' && t.T > 110) t.T = 100; vrijThermo(); });
  zetCaption('Vloeistofthermometer', 'Warmer: de vloeistof zet uit en stijgt. Kouder: de vloeistof krimpt en daalt.');
  bindOnderdeel(renderVrij); bindNav(renderVrij);
}
let IJK = {stap: 0};
function vrijSchaal() {
  const modus = lees('schaalmodus', 'ijken'), t = V.th;
  if (V.beeld !== 'thermo' || IJK.modus !== modus) {
    IJK = {stap: 0, modus};
    if (modus === 'ijken') thermoVraag({schaal: 'blanco', T: 20, toonWaarde: true});
    else if (modus === 'aflezen') thermoVraag({T: rnd(-15, 95), stapT: pick([1, 2, 5])});
    else thermoVraag({fout: pick(['verschoven', 'ongelijk']), T: 40});
  }
  const knoppen = {ijken: `<ol class="small" style="margin:6px 0 10px;padding-left:20px"><li>Zet de thermometer in smeltend ijs en zet een streepje: dat is 0 °C.</li><li>Zet hem in kokend water en zet een streepje: dat is 100 °C.</li><li>Verdeel de afstand in tien gelijke delen.</li><li>Meet daarna een bekerglas met lauw water.</li></ol>
      <div class="ctrl"><button type="button" class="btn sec" data-a="ijs">In smeltend ijs</button><button type="button" class="btn sec" data-a="kook">In kokend water</button><button type="button" class="btn sec" data-a="lauw">In lauw water</button></div>
      <div class="ctrl"><button type="button" class="btn" data-a="merk">Zet een streepje</button><button type="button" class="btn sec" data-a="verdeel" ${t.merk0 != null && t.merk100 != null ? '' : 'disabled'}>Verdeel in tien delen</button><button type="button" class="btn sec" data-a="opnieuw">Opnieuw</button></div>`,
    aflezen: `<p>Lees de thermometer af. Bepaal eerst hoeveel graden één klein streepje is.</p><div class="ctrl"><button type="button" class="btn" data-a="nieuw">Andere thermometer</button><button type="button" class="btn sec" data-a="toon">Toon de temperatuur</button></div>`,
    herstellen: `<p>Deze schaal is fout gemaakt. Wat is er mis? Vergelijk met smeltend ijs en kokend water.</p><div class="ctrl"><button type="button" class="btn sec" data-a="ijs">In smeltend ijs</button><button type="button" class="btn sec" data-a="kook">In kokend water</button><button type="button" class="btn" data-a="nieuwfout">Andere fout</button><button type="button" class="btn sec" data-a="toonfout">Wat is er mis?</button></div>`}[modus];
  $('#left').innerHTML = vrijKop('Een schaal maken en aflezen', 'Maak zelf een schaal, lees een thermometer af of zoek de fout in een schaal.') + `
    <div class="ctrl"><span class="seg" role="group" aria-label="Wat wil je doen?">${[['ijken', 'Zelf ijken'], ['aflezen', 'Aflezen'], ['herstellen', 'Fout zoeken']].map(([k, n]) => `<button type="button" data-m="${k}" aria-pressed="${modus === k}">${n}</button>`).join('')}</span></div>
    ${knoppen}<div class="fb info" id="ijkfb" aria-live="polite">${IJK.melding || ''}</div></section>${ondNav(renderVrij)}`;
  document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { bewaar('schaalmodus', b.dataset.m); IJK.modus = null; vrijSchaal(); });
  const zeg = m => { IJK.melding = m; $('#ijkfb').innerHTML = m; };
  document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'ijs' || a === 'kook' || a === 'lauw') { t.bad = a; t.T = a === 'ijs' ? 0 : a === 'kook' ? 100 : 37;
      if (modus === 'ijken' && a === 'lauw') { if (t.verdeeld) setTimeout(() => zeg(`Lees af op je eigen schaal. Het water is <b>37 °C</b>. Klopt jouw aflezing?`), 600); else zeg('Maak eerst de schaal af.'); }
      else if (modus === 'herstellen') zeg(a === 'ijs' ? 'In smeltend ijs moet de thermometer 0 °C aanwijzen. Wat wijst hij aan?' : 'In kokend water moet hij 100 °C aanwijzen.');
      else zeg(a === 'ijs' ? 'De thermometer staat in smeltend ijs: precies 0 °C. Wacht tot de vloeistof stilstaat.' : 'De thermometer staat in kokend water: 100 °C.'); }
    if (a === 'merk') { if (t.bad === 'ijs') { t.merk0 = schaalPos(0); zeg('<b>Nulpunt gezet.</b> Dit streepje is 0 °C.'); } else if (t.bad === 'kook') { t.merk100 = schaalPos(100); zeg('<b>Honderdpunt gezet.</b> Dit streepje is 100 °C.'); } else zeg('Zet de thermometer eerst in smeltend ijs of in kokend water.'); vrijSchaal(); return; }
    if (a === 'verdeel') { t.verdeeld = true; zeg('<b>Klaar!</b> Tussen twee streepjes zit nu 10 °C. Meet nu het lauwe water.'); vrijSchaal(); return; }
    if (a === 'opnieuw') { IJK.modus = null; IJK.melding = ''; vrijSchaal(); return; }
    if (a === 'nieuw') { const T = rnd(-15, 95), st = pick([1, 2, 5]); Object.assign(t, {T, Ts: T, stapT: st}, zoomVoor(T, st)); zeg(''); vrijSchaal(); return; }
    if (a === 'toon') zeg(`Eén klein streepje is <b>${t.stapT} °C</b>. De thermometer wijst <b>${fmt(t.T)} °C</b> aan.`);
    if (a === 'nieuwfout') { t.fout = t.fout === 'verschoven' ? 'ongelijk' : 'verschoven'; t.bad = null; t.T = 40; zeg(''); }
    if (a === 'toonfout') zeg(t.fout === 'verschoven' ? 'Het nulpunt zit op de verkeerde plek: alle getallen zijn 10 °C te hoog. Zet het nulpunt opnieuw in smeltend ijs.' : 'De streepjes staan niet even ver uit elkaar. Gelijke stappen in temperatuur horen bij gelijke afstanden.');
  });
  zetCaption('Vloeistofthermometer', modus === 'ijken' ? 'IJken: een betrouwbare schaal maken met twee vaste punten.' : modus === 'aflezen' ? 'Lees recht van voren af, waar de vloeistof ophoudt.' : 'Een schaal klopt als de ijkpunten goed zijn én de streepjes even ver uit elkaar staan.');
  bindOnderdeel(renderVrij); bindNav(renderVrij);
}
function vrijOvergang() {
  zetBeeld('overgang'); V.ov.naamVerborgen = false;
  const i = V.ov.licht, o = OVERGANGEN[i];
  $('#left').innerHTML = vrijKop('Zes faseovergangen', 'Klik op een overgang. Je ziet van welke fase naar welke fase het gaat, en een voorbeeld bij het weer.') + `
    <div class="kaartjes" role="group" aria-label="Faseovergang">${OVERGANGEN.map((x, k) => `<button type="button" class="btn sec" data-o="${k}" aria-pressed="${k === i}">${x.n}</button>`).join('')}</div>
    <div class="fb info" aria-live="polite">${o ? `<b>${o.n[0].toUpperCase() + o.n.slice(1)}</b>: van ${o.van} naar ${o.naar}. Er ${o.w === 'erbij' ? 'moet warmte bij' : 'gaat warmte af'}. ${o.vb}` : 'Kies een overgang.'}</div></section>${ondNav(renderVrij)}`;
  document.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { V.ov.licht = +b.dataset.o; vrijOvergang(); });
  zetCaption('Faseovergangen', 'Oranje pijlen: er moet warmte bij. Blauwe pijlen: er gaat warmte af. De moleculen zijn sterk vergroot en bewegen vertraagd.');
  tekenScene(); bindOnderdeel(renderVrij); bindNav(renderVrij);
}

/* =====================================================================
   UITLEG — stap voor stap, het beeld loopt mee
   ===================================================================== */
const WALKS = {
  fasen: [
    {id: 'fasen-drie', t: 'Drie fasen', p: 'Water kan <b>vast</b> zijn (ijs), <b>vloeibaar</b> (water) of een <b>gas</b> (waterdamp). Deze drie toestanden heten <b>fasen</b>. In alle drie de fasen blijven het H₂O-moleculen; de moleculen zelf worden niet groter of kleiner. Hun beweging en onderlinge afstand veranderen.', zet: () => { panVraag('ijs0'); }},
    {id: 'fasen-ijs', t: 'Vast: ijs', p: 'IJs heeft een eigen vorm. In het vergrootglas zie je: de moleculen zitten in een regelmatig patroon. Ze staan niet stil: ze <b>trillen rond hun vaste plek</b>.', zet: () => { panVraag('ijs'); V.kijk = 'water'; }},
    {id: 'fasen-water', t: 'Vloeibaar: water', p: 'Water heeft geen eigen vorm: het neemt de vorm van het glas aan. De moleculen zitten dicht bij elkaar, maar bewegen <b>langs elkaar</b> en wisselen van buren.', zet: () => { panVraag('water'); V.kijk = 'water'; }},
    {id: 'fasen-damp', t: 'Gas: waterdamp', p: 'Waterdamp is <b>onzichtbaar</b>. De H₂O-moleculen zijn even groot als die in ijs of water. Ze zitten ver uit elkaar en bewegen vrij tussen botsingen. Het witte wolkje boven kokend water is géén damp: dat zijn kleine <b>druppeltjes</b>.', zet: () => { panVraag('koken', {gas: true}); V.kijk = 'lucht'; }},
    {id: 'fasen-kristal', t: 'Kristalstructuur', p: 'Veel vaste stoffen hebben een <b>kristalstructuur</b>: een vast, regelmatig patroon. Bij ijs is dat een <b>zeshoek</b>. Daarom zie je in sneeuwkristallen vaak zes armen of zes hoeken.', zet: () => { panVraag('ijs'); V.kijk = 'water'; }},
    {id: 'fasen-drijft', t: 'PLUS: ijs drijft', p: 'Het zeshoekige patroon is <b>open</b>. Daardoor neemt ijs meer ruimte in dan dezelfde massa water. De <b>dichtheid</b> van ijs is kleiner: ijs drijft.', zet: () => { panVraag('ijs0'); V.kijk = 'water'; }},
  ],
  neerslag: NEERSLAG.map((n, i) => ({id: `neerslag-${n.n}`, t: n.n[0].toUpperCase() + n.n.slice(1), neerslagVergelijk: ['rijp','ijzel'].includes(n.n), p: `${n.n[0].toUpperCase() + n.n.slice(1)}: ${n.b}. ${n.o} ${n.n[0].toUpperCase() + n.n.slice(1)} is <b>${n.f}</b>.`, zet: () => { zetBeeld('neerslag'); V.ns.licht = i; V.ns.namenVerborgen = false; tekenScene(); }})),
  thermo: [
    {id: 'thermo-reservoir', t: 'Reservoir', p: 'Onderin zit het <b>reservoir</b>: een ruimte met een voorraad vloeistof, meestal gekleurde alcohol.', zet: () => thermoVraag({licht: 'reservoir'})},
    {id: 'thermo-stijgbuis', t: 'Stijgbuis', p: 'Daarboven zit de <b>stijgbuis</b>: een heel smal, doorzichtig buisje.', zet: () => thermoVraag({licht: 'stijgbuis'})},
    {id: 'thermo-schaal', t: 'Schaalverdeling', p: 'Naast de buis staat de <b>schaalverdeling</b>: streepjes met getallen in graden Celsius (°C).', zet: () => thermoVraag({licht: 'schaal'})},
    {id: 'thermo-warmer', t: 'Warmer: uitzetten', p: 'Wordt de vloeistof warmer, dan <b>zet hij uit</b>: hij neemt meer ruimte in. In de smalle stijgbuis zie je het niveau dan <b>stijgen</b>.', zet: () => { thermoVraag({T: 10}); setTimeout(() => { V.th.T = 80; }, 400); }},
    {id: 'thermo-kouder', t: 'Kouder: krimpen', p: 'Wordt de vloeistof kouder, dan <b>krimpt</b> hij. Het niveau <b>daalt</b>.', zet: () => { thermoVraag({T: 80}); setTimeout(() => { V.th.T = 5; }, 400); }},
    {id: 'thermo-andere', t: 'Andere thermometers', p: 'Een <b>oventhermometer</b> werkt met een wijzer. Een <b>koortsthermometer</b> werkt elektronisch.', zet: () => thermoVraag({soort: 'oven', T: 180})},
    {id: 'thermo-bimetaal', t: 'PLUS: bimetaal', p: 'Een <b>bimetaal</b> is een strip van twee metalen die vastzitten. Het ene metaal zet meer uit dan het andere. Bij verwarmen <b>buigt</b> de strip.', zet: () => { thermoVraag({soort: 'bimetaal', T: 20}); setTimeout(() => { V.th.T = 100; }, 500); }},
  ],
  schaal: [
    {id: 'schaal-leeg', t: 'Een lege thermometer', p: 'Een thermometer zonder schaal vertelt je nog niets. Je maakt de schaal zelf. Dat heet <b>ijken</b>.', zet: () => thermoVraag({schaal: 'blanco', T: 20})},
    {id: 'schaal-nulpunt', t: 'Het nulpunt', p: 'Zet de thermometer in <b>smeltend ijs</b>. Wacht tot de vloeistof stilstaat en zet een streepje: dat is <b>0 °C</b>.', zet: () => { thermoVraag({schaal: 'blanco', T: 0, bad: 'ijs'}); V.th.merk0 = schaalPos(0); }},
    {id: 'schaal-honderdpunt', t: 'Het honderdpunt', p: 'Zet de thermometer in <b>kokend water</b>. Het streepje dat je nu zet is <b>100 °C</b>.', zet: () => { thermoVraag({schaal: 'blanco', T: 100, bad: 'kook'}); V.th.merk0 = schaalPos(0); V.th.merk100 = schaalPos(100); }},
    {id: 'schaal-tien-delen', t: 'Tien gelijke delen', p: 'Verdeel de afstand tussen 0 en 100 °C in <b>tien gelijke delen</b>. Tussen twee streepjes zit dan <b>10 °C</b>.', zet: () => { thermoVraag({schaal: 'blanco', T: 37}); V.th.merk0 = schaalPos(0); V.th.merk100 = schaalPos(100); V.th.verdeeld = true; }},
    {id: 'schaal-aflezen', t: 'Aflezen', p: 'Kijk <b>recht van voren</b>. Bepaal eerst hoeveel graden één klein streepje is. Onder 0 °C tel je naar beneden: <b>−5 °C</b> is 5 graden onder nul.', zet: () => thermoVraag({T: -5, stapT: 1})},
  ],
  overgang: OVERGANGEN.map((o, i) => ({id: `overgang-${o.n}`, t: o.n[0].toUpperCase() + o.n.slice(1), p: `Van <b>${o.van}</b> naar <b>${o.naar}</b> heet <b>${o.n}</b>. Er ${o.w === 'erbij' ? 'moet warmte bij' : 'gaat warmte af'}. ${o.vb}`, zet: () => { zetBeeld('overgang'); V.ov.licht = i; V.ov.naamVerborgen = false; tekenScene(); }}))
    .concat([{id: 'overgang-vriesdrogen', t: 'PLUS: vriesdrogen', p: 'Bij <b>vriesdrogen</b> wordt voedsel eerst bevroren. In een ruimte met heel weinig lucht <b>vervluchtigt</b> het ijs. Het voedsel blijft droog over.', zet: () => { zetBeeld('overgang'); V.ov.licht = 5; tekenScene(); }}]),
  koken: [
    {id: 'koken-verwarmen', t: 'Je verwarmt water', p: 'Het bekerglas staat op een gaasje boven de brander. De thermometer staat in het water. Het water wordt steeds warmer.', zet: () => panVraag('water', {T: 24, gas: true})},
    {id: 'koken-luchtbelletjes', t: 'Luchtbelletjes', p: 'Bij ongeveer 40 °C zie je <b>kleine luchtbelletjes</b> op de bodem en tegen de wand. Er zit lucht opgelost in water. Die lucht gaat eruit. Het water kookt nog niet.', zet: () => panVraag('water', {T: 58, gas: true, houd: true})},
    {id: 'koken-dampbellen', t: 'Dampbellen die verdwijnen', p: 'Bij bijna 100 °C ontstaan onderin <b>grote dampbellen</b>. Daarin zit waterdamp. Bovenin is het water nog iets koeler. Daar worden de bellen weer water: ze verdwijnen.', zet: () => panVraag('heet', {T: 93, gas: true, houd: true})},
    {id: 'koken-kookt', t: 'Het water kookt', p: 'Bij normale luchtdruk kookt water bij <b>100 °C</b>. Bij koken ontstaan ook <b>bellen met waterdamp in de vloeistof</b>. Die halen het oppervlak en barsten open. Waterdamp is onzichtbaar. Het witte wolkje erboven bestaat uit kleine waterdruppeltjes.', zet: () => { panVraag('koken', {gas: true, kijk: 'oppervlak'}); BELLEN.push(...kookmomentBellen(G, niveau())); }},
    {id: 'koken-vergelijken', t: 'Verdampen of koken?', p: 'Vloeibaar water kan al bij 20 °C verdampen. Sommige H₂O-moleculen ontsnappen aan het wateroppervlak. Bij koken gebeurt dat óók in de vloeistof: daar ontstaan dampbellen. Vergelijk de twee beelden bij dezelfde vergroting. H₂O blijft H₂O; alleen de beweging en afstanden veranderen.', vergelijk: true, zet: () => zetKookVergelijking()},
    {id: 'koken-blijft-100', t: 'De temperatuur blijft 100 °C', p: 'Je laat de brander aan. Toch blijft de temperatuur 100 °C. In het diagram zie je een <b>vlak stuk</b>. De warmte gaat naar het verdampen.', zet: () => { panVraag('koken', {gas: true}); V.snel = 40; zetSnel(); }},
  ],
  punten: [
    {id: 'punten-kookpunt', t: 'Kookpunt', p: 'De temperatuur waarbij een vloeistof kookt, heet het <b>kookpunt</b>. Het kookpunt van water is <b>100 °C</b>.', zet: () => { panVraag('heet', {gas: true}); V.snel = 40; zetSnel(); }},
    {id: 'punten-smeltpunt', t: 'Smeltpunt en vriespunt', p: 'IJs smelt bij <b>0 °C</b>: het <b>smeltpunt</b> van ijs. Water bevriest ook bij 0 °C: het <b>vriespunt</b>. Bij andere stoffen zeg je <b>stolpunt</b>.', zet: () => { panVraag('ijs', {gas: true}); V.snel = 40; zetSnel(); }},
    {id: 'punten-eigenschap', t: 'Een stofeigenschap', p: 'Elke stof heeft een <b>eigen</b> smeltpunt en kookpunt. Daarom zijn het <b>stofeigenschappen</b>: je kunt er een stof mee herkennen.', zet: () => { zetBeeld('pan'); toonTabelCaption(); }},
    {id: 'punten-fase', t: 'Fase bij een temperatuur', p: 'Onder het smeltpunt is een stof <b>vast</b>. Tussen smeltpunt en kookpunt is hij <b>vloeibaar</b>. Boven het kookpunt is hij een <b>gas</b>.', zet: () => fasebalkVraag(STOFFEN[1], 20, false)},
    {id: 'punten-zout', t: 'Zout op de weg', p: 'Met <b>zout</b> of <b>antivries</b> wordt het vriespunt van water <b>lager</b>. Het water bevriest dan pas bij een lagere temperatuur. IJs met zout wordt zelfs kouder dan 0 °C.', zet: () => { panVraag('ijs0', {zout: true}); }},
    {id: 'punten-diagram', t: 'PLUS: het diagram', p: 'In een temperatuur-tijddiagram zie je twee <b>vlakke stukken</b>. Op het eerste <b>smelt</b> de stof, op het tweede <b>kookt</b> hij. Zolang dat duurt, blijft de temperatuur gelijk.', zet: () => { zetBeeld('pan', {grafiek: maakCurve(STOFFEN[0], {begin: -20, eind: 120})}); V.graf.plateauNamen = false; zetCaption('Temperatuur-tijddiagram van water', 'Eerst ijs, dan water, dan waterdamp.'); }},
  ],
};
let WI = 0, SPEEL = null, kookKeuze = null;
function zetKookVergelijking(keuze = 'verdampen') {
  const v = KOOKVERGELIJK[keuze];
  panVraag(v.soort, v.opt);
  if (v.opt.gas) BELLEN.push(...kookmomentBellen(G, niveau()));
  tekenScene(); tekenGrafiek(); tekenCaption();
}
function renderUitleg() {
  if (OND === 'door') OND = 'fasen';
  const W = WALKS[OND]; WI = klem(WI, 0, W.length - 1); const w = W[WI];
  $('#left').innerHTML = `<section class="card walk"><div style="display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap"><h2 style="margin-right:auto">Uitleg</h2><div style="min-width:220px">${kiesOnderdeelSelect(OND)}</div></div>
    <div class="small">Stap ${WI + 1} van ${W.length}</div>
    <div class="walkdots" role="group" aria-label="Stappen">${W.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" ${i === WI ? 'aria-current="step"' : ''} data-i="${i}"></button>`).join('')}</div>
    <div class="wstep"><h3><span class="num">${WI + 1}</span>${w.t}</h3><p>${w.p}</p></div>
    ${w.vergelijk ? `<div class="wstep"><p><b>Controleer:</b> Een natte doek droogt bij 20 °C. Waar verandert het vloeibare water in waterdamp?</p>
      <div class="choices" role="group" aria-label="Kies en vergelijk">${Object.entries(KOOKVERGELIJK).map(([id, v]) => `<button type="button" class="choice" data-kookvergelijk="${id}" aria-pressed="${id === kookKeuze}">${v.label}</button>`).join('')}</div>
      <div class="fb ${kookKeuze ? KOOKVERGELIJK[kookKeuze].goed ? 'good' : 'bad' : ''}" id="kookvergelijk-fb" aria-live="polite">${kookKeuze ? `<b>${KOOKVERGELIJK[kookKeuze].goed ? 'Goed!' : 'Let op:'}</b> ${KOOKVERGELIJK[kookKeuze].feedback}` : ''}</div>
      <p class="small">Kies beide antwoorden om de twee situaties te bekijken. Zet het vergrootglas aan als je het niet ziet. Je bekijkt een momentopname; er is geen score.</p></div>` : ''}
    ${w.neerslagVergelijk ? neerslagVergelijking() : ''}
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === Object.values(WALKS).at(-1) && WI === W.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${WI === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${WI === W.length - 1 ? 'disabled' : ''}>Volgende →</button>
      <button type="button" class="btn sec" id="wspeel">${SPEEL ? '■ Stoppen' : '▶ Speel alles af'}</button></div>
    <p class="small">Pijltjestoetsen werken ook.</p></section>${ondNav(() => { WI = 0; zetWalk(); })}`;
  document.querySelectorAll('[data-kookvergelijk]').forEach(b => b.onclick = () => {
    stopSpeel(); kookKeuze = b.dataset.kookvergelijk; zetKookVergelijking(kookKeuze);
    const v = KOOKVERGELIJK[kookKeuze], fb = $('#kookvergelijk-fb');
    document.querySelectorAll('[data-kookvergelijk]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    fb.className = 'fb ' + (v.goed ? 'good' : 'bad'); fb.innerHTML = `<b>${v.goed ? 'Goed!' : 'Let op:'}</b> ${v.feedback}`;
    $('#wspeel').textContent = '▶ Speel alles af';
  });
  $('#wvor').onclick = () => { stopSpeel(); ga(WI - 1); }; $('#wvol').onclick = () => { stopSpeel(); ga(WI + 1); };
  document.querySelectorAll('.walkdots [data-i]').forEach(b => b.onclick = () => { stopSpeel(); ga(+b.dataset.i); });
  $('#wspeel').onclick = () => { if (SPEEL) { stopSpeel(); renderUitleg(); return; } ga(0); SPEEL = setInterval(() => { if (V.pauze) return; if (WI >= WALKS[OND].length - 1) { stopSpeel(); renderUitleg(); return; } ga(WI + 1); }, 7000); renderUitleg(); };
  bindOnderdeel(() => { WI = 0; zetWalk(); }); bindNav(() => { WI = 0; zetWalk(); });
  UitlegHulp.koppel({gaNaar: id => { const z = zoekStap(id); if (z) { stopSpeel(); OND = z.ond; WI = z.i; zetWalk(); } }});
}
/* Hulpknoppen (gedeeld/uitleghulp.js): zoek een stap op zijn vaste ID; hulp openen stopt het afspelen. */
function zoekStap(id) { for (const [ond, l] of Object.entries(WALKS)) { const i = l.findIndex(x => x.id === id); if (i >= 0) return {ond, i}; } return null; }
document.addEventListener('click', e => { if (SPEEL && e.target.closest('.uh-knop')) { stopSpeel(); $('#wspeel').textContent = '▶ Speel alles af'; } });
function ga(i) { WI = klem(i, 0, WALKS[OND].length - 1); zetWalk(); }
function zetWalk() { kookKeuze = null; V.snel = 8; zetSnel(); const w = WALKS[OND][WI]; w.zet(); if (!CAP && V.beeld !== 'pan') zetCaption(w.t, ''); tekenScene(); tekenGrafiek(); tekenCaption(); renderUitleg(); }
function stopSpeel() { if (SPEEL) { clearInterval(SPEEL); SPEEL = null; } }
document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav')) return;
  if (e.key === 'ArrowRight') { stopSpeel(); ga(WI + 1); } if (e.key === 'ArrowLeft') { stopSpeel(); ga(WI - 1); } });

/* ================= knoppen bij het beeld ================= */
function zetSnel() { $('#snel').textContent = V.snel === 8 ? 'Tijd ×1' : 'Tijd ×5'; $('#snel').setAttribute('aria-pressed', String(V.snel !== 8)); }
$('#snel').onclick = () => { V.snel = V.snel === 8 ? 40 : 8; zetSnel(); };
$('#pauze').onclick = () => { V.pauze = !V.pauze; $('#pauze').textContent = V.pauze ? 'Verder' : 'Pauzeren'; $('#pauze').setAttribute('aria-pressed', String(V.pauze)); vorige = performance.now(); };
$('#loep').onclick = () => { V.loep = !V.loep; $('#loep').setAttribute('aria-pressed', String(V.loep)); tekenScene(); };
$('#namen').onclick = () => { V.namen = !V.namen; $('#namen').setAttribute('aria-pressed', String(V.namen)); tekenScene(); };

/* ================= start ================= */
const HERVAT = zoekStap(UitlegHulp.hervat());   // terug van een ander lab: verder bij dezelfde uitlegstap
if (HERVAT) { TAB = 'uitleg'; OND = HERVAT.ond; }
document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === TAB)));
nieuwWater(BEGINKEUZE); V.kijk=BEGINKEUZE.startsWith('ijs')?'water':'oppervlak'; zetBeeld('pan');
if (TAB === 'uitleg') { WI = HERVAT ? HERVAT.i : 0; WALKS[OND === 'door' ? 'fasen' : OND][WI].zet(); }
render(); tekenScene(); tekenGrafiek(); tekenCaption();
requestAnimationFrame(lus);
/* 3D-moleculen bij het vergrootglas (knoppen 2D · 3D boven het beeld). Pas na het eerste beeld laden: three.js is groot. */
const RUIMTE = {V, huidigLoepBeeld, viewer:null};
setTimeout(() => import('./ruimte3d.js').then(m => { RUIMTE.viewer = m.mount($('#scene'), RUIMTE); }).catch(() => {}), 300);
window.WATERLAB = {GEN, ONDERDELEN, maakDyn, V, RUIMTE, get S() { return S; }, get Q() { return Q; }, get R() { return R; }};   // voor de tests
