/* =====================================================================
   BOERENLAB – scherm, tekeningen en bediening
   ===================================================================== */
(function () {
'use strict';
const B = window.BOER, SC = B.SCENARIO;
const OPSLAG = 'boerenlab-' + SC.id + '-v1';
const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
const INK = '#2a2622';
const euro = n => (n < 0 ? '−€' : '€') + Math.abs(Math.round(n)).toLocaleString('nl-NL');
const kg = n => Math.round(n).toLocaleString('nl-NL') + ' kg';
const pct = n => Math.round(n * 100) + '%';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const prijs2 = n => '€' + n.toFixed(2).replace('.', ',');

let s = null;                 // spelstand
let fase = 'plan';            // plan | groei | verslag
let tab = 'akker';
let sel = 'gierst';           // gekozen gewas om te zaaien ('gum' = leegmaken)
let laatsteVerslag = null;

/* ---------- opslaan ---------- */
function bewaar() { try { localStorage.setItem(OPSLAG, JSON.stringify(s)); } catch (e) {} }
function laad() { try { const t = localStorage.getItem(OPSLAG); if (t) { const x = JSON.parse(t); if (x && x.v === 1 && !x.klaar) return x; } } catch (e) {} return null; }
function wis() { try { localStorage.removeItem(OPSLAG); } catch (e) {} }

/* =====================================================================
   TEKENINGEN (SVG als tekst)
   ===================================================================== */
const KLEUR = {
  gierst: '#a07a3c', sorghum: '#a8452f', mais: '#e2b93b', pinda: '#5c9a45', katoen: '#ffffff', groente: '#d2452f', jatropha: '#3f6b3a'
};
const SAHEL_BEELD = './boerenlab-sahel-beeld/';
const OOGST_BEELD = { gierst: 'gierst-oogst', sorghum: 'sorghum-oogst', mais: 'mais-oogst', pinda: 'pinda-oogst', katoen: 'katoen-oogst', groente: 'groente-oogst' };
const GRAAN_BEELD = new Set(['gierst','sorghum','mais']);
const GEWAS_BEELD = new Set(['gierst','sorghum','mais','pinda','katoen','groente','jatropha']);
const GEWAS_HOOGTE = {gierst:62, sorghum:56, mais:68, pinda:28, katoen:48, groente:37, jatropha:44};
const BEELD_UITGEVALLEN = new Set();
const BEELD_SYMBOOL = {
  gierst:'🌾',sorghum:'🌾',mais:'🌽',pinda:'🥜',katoen:'✿',groente:'🍅',jatropha:'🌿',
  'jong-graan':'🌱','jong-blad':'🌱','droog-graan':'╱','droog-blad':'╱',
  geit:'🐐',koe:'🐂',kip:'🐓',hut:'⌂',schuur:'⌂',put:'◉',compost:'▲',hakken:'⚒',kar:'⌑',ploeg:'⌑',
  baobab:'🌳',school:'⌂',kliniek:'✚',coop:'⌂',veearts:'⌂',telefoon:'▏',steen:'●',
  'volwassen-man':'●','volwassen-vrouw':'●','jongen-ouder':'●','jongen-jong':'●',meisje:'●'
};
const reserveSymbool = id => BEELD_SYMBOOL[id.replace(/-oogst$/, '')] || '';
function reserveBeeld(id, x, y, w, h, extra = '') {
  return `<text x="${x+w/2}" y="${y+h*.9}" text-anchor="middle" font-size="${Math.min(w,h)*.8}" fill="#653918" aria-hidden="true" ${extra}>${reserveSymbool(id)}</text>`;
}
function gameBeeld(id, x, y, w, h, extra = '') {
  return BEELD_UITGEVALLEN.has(id) ? reserveBeeld(id,x,y,w,h,extra)
   : `<image href="${SAHEL_BEELD}${id}.webp" data-sahel-art="${id}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" ${extra}/>`;
}
document.addEventListener('error', event => {
  const img = event.target;
  const id = img.dataset?.sahelArt;
  if (!id) return;
  BEELD_UITGEVALLEN.add(id);
  const el = document.createElementNS('http://www.w3.org/2000/svg','text');
  const [x,y,w,h] = ['x','y','width','height'].map(k => Number(img.getAttribute(k)));
  const attrs = {x:x+w/2,y:y+h*.9,'text-anchor':'middle','font-size':Math.min(w,h)*.8,fill:'#653918','aria-hidden':'true'};
  if (img.hasAttribute('class')) attrs.class = img.getAttribute('class');
  Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));
  el.textContent = reserveSymbool(id);
  img.replaceWith(el);
}, true);
function plantSVG(g, x, y, k = 1, uitslag = null) {
  if (!GEWAS_BEELD.has(g)) return '';
  const graan = GRAAN_BEELD.has(g);
  const hoogte = GEWAS_HOOGTE[g] * k, breedte = (graan ? 44 : 53) * k;
  const sprite = (id, w, h, cls) => gameBeeld(id, x - w / 2, y - h, w, h, `class="${cls}"`);
  if (!uitslag) return sprite(g, breedte, hoogte, 'volgroeid');
  const mislukt = uitslag.kg < SC.gewassen[g].kg * 0.6 * 0.5;
  const jong = sprite(graan ? 'jong-graan' : 'jong-blad', breedte * .66, hoogte * .45, 'jong');
  const volwassen = sprite(g, breedte, hoogte, 'volgroeid');
  const eind = sprite(mislukt ? (graan ? 'droog-graan' : 'droog-blad') : (OOGST_BEELD[g] || g),
    breedte, hoogte * (mislukt ? .8 : .58), 'eindoogst');
  return jong + volwassen + eind;
}

const DIER_MAAT = {koe: [88,58], geit: [57,48], kip: [30,28]};
function dierSVG(soort, x, y, k, flip) {
  if (!Object.hasOwn(DIER_MAAT, soort)) return '';
  const [w,h] = DIER_MAAT[soort];
  return `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})">${gameBeeld(soort,-w/2,-h,w,h)}</g>`;
}

function persoonSVG(p, x, y, k, label) {
  const h = p.leeftijd >= 16 ? 1 : p.leeftijd >= 12 ? .85 : p.leeftijd >= 8 ? .7 : .58;
  const kk = (k || 1) * h;
  const vasteFamilie = ['volwassen-man','volwassen-vrouw','jongen-ouder','meisje','jongen-jong'];
  const id = vasteFamilie[p.id] || (p.leeftijd >= 16 ? (p.m ? 'volwassen-man' : 'volwassen-vrouw')
    : p.m ? (p.leeftijd >= 12 ? 'jongen-ouder' : 'jongen-jong') : 'meisje');
  const ziek = p.gezondheid < 35;
  return `<g class="figuur" data-p="${p.id}" transform="translate(${x} ${y})"><title>${esc(p.naam)} (${p.leeftijd})</title>
    <ellipse cx="0" cy="3" rx="${17*kk}" ry="${4*kk}" fill="#46220d" opacity=".23"/>
    <g transform="scale(${kk})">${gameBeeld(id,-34,-98,68,101)}
    ${p.taak === 'school' ? '<circle cx="18" cy="-47" r="5" fill="#ffda59" stroke="#432a15"/>' : ''}
    ${ziek ? '<path d="M16 -88 q4 6 0 9 q-4 -3 0 -9z" fill="#7fb7e0" stroke="#432a15" stroke-width="1.2"/>' : ''}</g>
    ${label ? `<text x="0" y="23" text-anchor="middle" font-family="Kalam,cursive" font-weight="700" font-size="19" fill="${INK}" stroke="#f6ecd2" stroke-width="5" paint-order="stroke">${esc(p.naam)}</text>` : ''}</g>`;
}

function persoonIcoon(p) {
  const q = Object.assign({}, p);
  return `<svg viewBox="-34 -100 68 122" aria-hidden="true">${persoonSVG(q, 0, 0, 1, false)}</svg>`;
}

/* ---------- geometrie van de akkers ---------- */
const AKKER = { A: [110, 410], Bq: [770, 410], C: [860, 858], D: [24, 858], kol: 4, rij: 3 };
const TUIN = { A: [1010, 585], Bq: [1220, 585], C: [1250, 700], D: [995, 700], kol: 2, rij: 2 };
function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
function punt(q, u, v) { return lerp(lerp(q.A, q.Bq, u), lerp(q.D, q.C, u), v); }
function vakHoeken(q, i) {
  const c = i % q.kol, r = Math.floor(i / q.kol), g = 0.018;
  const u0 = c / q.kol + g, u1 = (c + 1) / q.kol - g, v0 = r / q.rij + g * 1.6, v1 = (r + 1) / q.rij - g * 1.6;
  return [punt(q, u0, v0), punt(q, u1, v0), punt(q, u1, v1), punt(q, u0, v1)];
}
function bodemKleur(b) {
  const t = Math.max(0, Math.min(1, (b - 0.15) / 0.85));
  const a = [232, 211, 158], z = [118, 78, 44];
  return `rgb(${a.map((v, i) => Math.round(v + (z[i] - v) * t)).join(',')})`;
}
function vakSVG(q, i, veld, tuin, uitslag) {
  const h = vakHoeken(q, i);
  const d = 'M' + h.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + 'Z';
  const dicht = tuin && !s.bezit.put;
  let out = `<g class="akker${dicht || veld.gewas === 'jatropha' ? ' dicht' : ''}" data-tuin="${tuin ? 1 : 0}" data-i="${i}">`;
  out += `<path class="vlak" d="${d}" fill="${dicht ? '#efe4c8' : bodemKleur(veld.bodem)}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" ${dicht ? 'stroke-dasharray="8 7" opacity=".7"' : ''}/>`;
  if (!dicht) {
    out += `<path d="${d}" fill="url(#sahel-bodem)" opacity=".36" pointer-events="none"/>`;
    // ploegvoren
    for (let f = 1; f < 5; f++) {
      const a = lerp(h[0], h[3], f / 5), b = lerp(h[1], h[2], f / 5);
      out += `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${INK}" stroke-opacity=".18" stroke-width="1.5"/>`;
    }
  }
  if (veld.gewas) {
    const midY = (h[0][1] + h[3][1]) / 2;
    const k = (0.62 + (midY - 400) / 450 * 0.55) * 1.4;
    const pl = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const top = lerp(h[0], h[1], (c + 0.5) / 3), bot = lerp(h[3], h[2], (c + 0.5) / 3);
      const p = lerp(top, bot, 0.28 + r * 0.29);
      pl.push(plantSVG(veld.gewas, p[0] + (r ? 6 : -4), p[1], k * (r ? 1.04 : 0.92), uitslag));
    }
    out += `<g class="plant" data-tuin="${tuin ? 1 : 0}" data-i="${i}">${pl.join('')}</g>`;
  }
  out += `<title>${tuin ? 'Moestuin' : 'Akker'} ${i + 1}${veld.gewas ? ' – ' + (veld.gewas === 'jatropha' ? 'verhuurd (jatropha)' : SC.gewassen[veld.gewas].naam) : ''} · bodem ${pct(veld.bodem)}</title></g>`;
  return out;
}

/* ---------- vaste achtergrond ---------- */
function achtergrond() {
  return `<defs><pattern id="sahel-bodem" width="172" height="120" patternUnits="userSpaceOnUse">
    ${gameBeeld('grond',0,0,172,120)}
  </pattern></defs>
  <rect x="-400" y="-300" width="2200" height="1450" fill="#bf8750"/>
  <image href="${SAHEL_BEELD}landschap.webp" x="0" y="-470" width="1400" height="1860" preserveAspectRatio="none" aria-hidden="true"/>
  <g id="weg"></g>
  ${gameBeeld('baobab',1183,155,213,289)}
  ${gameBeeld('hut',1080,278,139,145)}
  ${gameBeeld('hut',918,271,162,171)}`;
}

const DORPSBEELDEN = {
  telefoon: [122,209,76,131,'telefoonmast'], school: [322,265,142,75,'school'],
  kliniek: [506,287,112,53,'gezondheidspost'], coop: [650,277,110,63,'coöperatie'],
  veearts: [1157,292,91,48,'veearts']
};
function dorpSVG() {
  return Object.entries(DORPSBEELDEN).filter(([id]) => s.bezit[id]).map(([id,[x,y,w,h,label]]) =>
    gameBeeld(id,x,y,w,h) + `<text x="${x+w/2}" y="360" text-anchor="middle" font-family="Kalam,cursive" font-size="17" fill="${INK}" stroke="#f6ecd2" stroke-width="4" paint-order="stroke">${label}</text>`
  ).join('');
}

function wegSVG() {
  if (s.bezit.weg) return `<path d="M1000 452 Q930 410 760 365 L700 344 L716 344 L790 365 Q980 394 1052 452z" fill="#cdb488" stroke="${INK}" stroke-width="2"/>
    <path d="M1026 450 Q950 401 774 365 L708 344" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="10 10" opacity=".7"/>`;
  return `<path d="M1020 452 Q960 401 800 370 Q760 356 720 344" fill="none" stroke="#d9c08b" stroke-width="10" stroke-linecap="round"/>`;
}

/* ---------- erf: eigen bezit ---------- */
const ERFBEELDEN = {
  schuur: [848,333,88,111], compost: [1214,413,76,36], put: [1260,529,80,101],
  hakken: [1058,370,42,73], kar: [877,461,128,81], ploeg: [869,697,128,83]
};
function erfSVG() {
  let o = Object.entries(ERFBEELDEN).filter(([id]) => s.bezit[id]).map(([id,maat]) => gameBeeld(id,...maat)).join('');
  if (s.bezit.zai) {
    for (let r = 1; r < AKKER.rij; r++) {
      const a = punt(AKKER, 0, r / AKKER.rij), b = punt(AKKER, 1, r / AKKER.rij);
      for (let t = .02; t < 1; t += .035) {
        const [x,y] = lerp(a,b,t);
        o += gameBeeld('steen',x-11,y-7,22,13);
      }
    }
  }
  return o;
}

function veeSVG() {
  const cx = 1120, cy = 810, rx = 230, ry = 66;
  let o = `<ellipse cx="${cx}" cy="${cy + 6}" rx="${rx}" ry="${ry}" fill="#dcc48e" opacity=".7"/>`;
  const plekken = [];
  const n = { koe: Math.min(s.dieren.koe, 4), geit: Math.min(s.dieren.geit, 9), kip: Math.min(s.dieren.kip, 10) };
  let i = 0;
  for (let k = 0; k < n.koe; k++) plekken.push(['koe', cx - 150 + k * 100, cy - 2 + (k % 2) * 30, 0.95]);
  for (let k = 0; k < n.geit; k++) plekken.push(['geit', cx - 170 + (k % 5) * 80 + (k > 4 ? 40 : 0), cy - 28 + (k > 4 ? 52 : 0) + (k % 2) * 8, 0.85]);
  for (let k = 0; k < n.kip; k++) plekken.push(['kip', cx - 190 + k * 40, cy + 54 - (k % 2) * 10, 0.8]);
  plekken.sort((a, b) => a[2] - b[2]);
  for (const [soort, x, y, k] of plekken) o += dierSVG(soort, x, y, k, (i++) % 3 === 0);
  /* omheining van takken */
  let hek = '';
  for (let t = 0; t <= 1.001; t += 1 / 28) {
    const a = Math.PI * (1 + t);
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry * 0.6 + 10;
    hek += `<path d="M${x.toFixed(1)} ${(y + 6).toFixed(1)} v-30" stroke="#7a5638" stroke-width="4" stroke-linecap="round"/>`;
  }
  o = `<g><path d="M${cx - rx} ${cy - 10} Q${cx} ${cy - ry - 30} ${cx + rx} ${cy - 10}" fill="none" stroke="#7a5638" stroke-width="3"/>${hek}</g>` + o;
  const tot = s.dieren.kip + s.dieren.geit + s.dieren.koe;
  if (!tot) o += `<text x="${cx}" y="${cy + 20}" text-anchor="middle" font-family="Kalam,cursive" font-size="22" fill="${INK}" opacity=".6">lege kraal</text>`;
  const meer = [];
  if (s.dieren.koe > n.koe) meer.push(s.dieren.koe + ' koeien');
  if (s.dieren.geit > n.geit) meer.push(s.dieren.geit + ' geiten');
  if (s.dieren.kip > n.kip) meer.push(s.dieren.kip + ' kippen');
  if (meer.length) o += `<text x="${cx + rx - 10}" y="${cy + ry + 26}" text-anchor="end" font-family="Kalam,cursive" font-size="18" fill="${INK}">${meer.join(' · ')}</text>`;
  return o;
}

/* ---------- familie op het erf ---------- */
function mensenSVG() {
  const hier = s.familie.filter(p => p.levend && !['stad', 'mijn', 'plukken'].includes(p.taak));
  let o = '';
  const x0 = 905, stap = Math.min(86, 400 / Math.max(1, hier.length));
  hier.forEach((p, k) => { o += persoonSVG(p, x0 + k * stap, 515 + (k % 2) * 14, 1.22, true); });
  return o;
}

/* ---------- weer (tijdens het groeien en na de oogst) ---------- */
function weerSVG(regen) {
  if (regen == null) return '';
  if (regen <= 1) {
    const sterk = regen === 0;
    return `<g class="weer"><defs>
      <linearGradient id="sahel-hitte" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#f8bd56" stop-opacity=".08"/><stop offset="1" stop-color="#f6ad4d" stop-opacity="${sterk ? '.32' : '.19'}"/></linearGradient>
      </defs><rect x="0" y="40" width="1400" height="840" fill="url(#sahel-hitte)"/>
      ${sterk ? '<path d="M92 736l25-9 12 4 22-11m-34 7-5-13 13-8m422 40 14-9 21 3 21-18m-43 15 6-14" fill="none" stroke="#573018" stroke-width="2.4" opacity=".69"/>' : ''}</g>`;
  }
  const nDruppels = regen === 2 ? 40 : regen === 3 ? 80 : 130;
  let dr = '';
  for (let i = 0; i < nDruppels; i++) {
    const x = (i * 137) % 1500 - 40, y = (i * 61) % 820;
    dr += `<path class="druppel" style="animation-delay:-${(i % 7) / 10}s" d="M${x} ${y} l-6 18" stroke="#5a86b8" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>`;
  }
  return `<g class="weer"><defs>
    <linearGradient id="sahel-regennevel" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#102c44" stop-opacity="${regen === 4 ? '.68' : '.37'}"/><stop offset="1" stop-color="#284e69" stop-opacity=".16"/></linearGradient>
    </defs><rect x="0" y="40" width="1400" height="840" fill="url(#sahel-regennevel)"/>
    ${regen === 4 ? '<path d="M24 840 q200 -30 420 -10 q200 18 420 -6 v40 h-840z" fill="#7fa9cf" opacity=".55" stroke="#2a2622" stroke-width="2"/>' : ''}
    <g>${dr}</g></g>`;
}

/* ---------- de hele scène ---------- */
let vasteAchtergrond = null;
function tekenScene(R) {
  const svg = $('scene');
  if (!vasteAchtergrond) vasteAchtergrond = achtergrond();
  const resultaten = new Map((R ? R.velden : []).map(r => [`${r.tuin ? 1 : 0}:${r.i}`,r]));
  let akkers = '';
  s.velden.forEach((v, i) => akkers += vakSVG(AKKER, i, v, false, resultaten.get(`0:${i}`)));
  let tuin = '';
  s.tuin.forEach((v, i) => tuin += vakSVG(TUIN, i, v, true, resultaten.get(`1:${i}`)));
  const tuinLabel = s.bezit.put ? '' :
    `<text x="1122" y="728" text-anchor="middle" font-family="Kalam,cursive" font-size="19" fill="${INK}" opacity=".7">moestuin (eerst een waterput)</text>`;
  let opbr = '';
  if (R) for (const r of R.velden) {
    if (!r.gewas) continue;
    const q = r.tuin ? TUIN : AKKER, h = vakHoeken(q, r.i);
    const m = lerp(lerp(h[0], h[2], 0.5), lerp(h[1], h[3], 0.5), 0.5);
    const g = SC.gewassen[r.gewas], verw = g.kg * 0.6;
    opbr += `<text class="opbrengst" x="${m[0].toFixed(0)}" y="${(m[1] - 10).toFixed(0)}" text-anchor="middle" font-size="26" fill="${r.kg < verw * 0.5 ? '#c3303a' : '#1f6b34'}" stroke="#fffaf0" stroke-width="6" paint-order="stroke">${r.kg} kg</text>`;
  }
  svg.innerHTML = vasteAchtergrond.replace('<g id="weg"></g>', `<g id="weg">${wegSVG()}</g>`) +
    weerSVG(R ? R.regen : null) +
    `<g>${dorpSVG()}</g>` +
    `<g>${akkers}</g><g>${tuin}${tuinLabel}</g>` +
    `<g>${erfSVG()}</g>` +
    `<g>${veeSVG()}</g>` +
    `<g>${mensenSVG()}</g>` +
    `<g>${opbr}</g>`;
  if (R) {
    R.velden.forEach(r => {
      if (!r.gewas) return;
      const verw = SC.gewassen[r.gewas].kg * 0.6;
      if (r.kg < verw * 0.5) { const el = svg.querySelector(`.plant[data-tuin="${r.tuin ? 1 : 0}"][data-i="${r.i}"]`); if (el) el.classList.add('mis'); }
    });
  }
}

/* =====================================================================
   PANELEN
   ===================================================================== */
function icoonGewas(g) { return `<svg class="ico" viewBox="-30 -72 60 78" aria-hidden="true">${plantSVG(g, 0, 0, 1)}</svg>`; }
function icoonDier(d) { const vb = d === 'koe' ? '-44 -62 104 76' : d === 'geit' ? '-32 -48 66 60' : '-16 -32 36 42'; return `<svg class="ico" viewBox="${vb}" aria-hidden="true">${dierSVG(d, 0, 0, 1)}</svg>`; }
const ICOON_SPUL = {
  hakken: '<path d="M10 36 L30 6" stroke="#7a5638" stroke-width="4"/><path d="M26 6 l12 -2 l-2 10z" fill="#8a8f96" stroke="#2a2622" stroke-width="2"/>',
  kar: '<path d="M4 22 h30 v-12 h-30z" fill="#b5834e" stroke="#2a2622" stroke-width="2"/><circle cx="19" cy="26" r="7" fill="none" stroke="#2a2622" stroke-width="2.5"/><path d="M34 16 h8" stroke="#2a2622" stroke-width="2"/>',
  ploeg: '<path d="M4 30 l20 -10 l6 5 l-16 11z" fill="#8a8f96" stroke="#2a2622" stroke-width="2"/><path d="M22 20 l18 -12" stroke="#7a5638" stroke-width="4"/>',
  zaaigoed: '<ellipse cx="22" cy="37" rx="17" ry="3" fill="#6c4a24" opacity=".23"/><path d="M8 32Q8 23 14 17L16 10L28 10L29 17Q35 24 36 32Q35 37 22 37Q8 37 8 32Z" fill="#bd9160" stroke="#67472e" stroke-width="1"/><path d="M9 31Q10 22 16 17L18 13H24Q22 21 24 26Q25 33 30 35Q16 38 11 34Z" fill="#e1bb88"/><path d="M14 9L29 9L28 16Q22 19 16 16Z" fill="#aa8050" stroke="#67472e" stroke-width="1"/><ellipse cx="22" cy="9" rx="8" ry="3" fill="#72522f" stroke="#64412a" stroke-width="1"/><path d="M14 16Q22 19 30 15M12 32Q13 35 18 36" fill="none" stroke="#855d35"/><g fill="#e7ae4b" stroke="#936528" stroke-width=".5"><ellipse cx="18" cy="9" rx="2.1" ry="1.2"/><ellipse cx="22" cy="8" rx="2.2" ry="1.4"/><ellipse cx="25" cy="10" rx="2.2" ry="1.2"/><ellipse cx="34" cy="35" rx="3" ry="1.5"/><ellipse cx="39" cy="36" rx="2.1" ry="1.4"/><ellipse cx="30" cy="38" rx="2.4" ry="1.1"/></g>',
  kunstmest: '<ellipse cx="24" cy="37" rx="16" ry="3" fill="#6c4a24" opacity=".23"/><path d="M11 7Q22 9 34 7L32 14Q36 25 36 34Q24 38 10 34Q10 22 13 14Z" fill="#dfdcc7" stroke="#636456" stroke-width="1"/><path d="M14 14Q15 23 12 33Q17 35 23 35Q17 27 21 16Q17 16 14 14Z" fill="#f3f0de"/><path d="M13 21Q24 18 34 21L35 29Q23 31 11 29Z" fill="#496d58"/><path d="M11 8Q22 11 34 8M12 34Q22 37 35 34" fill="none" stroke="#797866"/><text x="23" y="27.5" text-anchor="middle" font-size="7" font-weight="700" fill="#fffdf2">NPK</text>',
  verzekering: '<path d="M22 4 l14 6 v10 q0 12 -14 18 q-14 -6 -14 -18 v-10z" fill="#9ccbe0" stroke="#2a2622" stroke-width="2"/><path d="M16 20 l5 5 l9 -10" fill="none" stroke="#2a2622" stroke-width="2.5"/>',
  schuur: '<path d="M10 38 v-18 q12 -4 24 0 v18" fill="#c98c55" stroke="#2a2622" stroke-width="2"/><path d="M6 22 L22 4 L38 22z" fill="#d8b15e" stroke="#2a2622" stroke-width="2"/>',
  put: '<ellipse cx="22" cy="28" rx="16" ry="6" fill="#9aa0a6" stroke="#2a2622" stroke-width="2"/><path d="M8 28 v-20 M36 28 v-20 M6 8 h32" stroke="#7a5638" stroke-width="3"/>',
  compost: '<path d="M4 36 q10 -26 18 -26 q10 0 18 26z" fill="#6b5233" stroke="#2a2622" stroke-width="2"/><path d="M14 26 l5 -3 M24 20 l4 3" stroke="#9fbf5a" stroke-width="2.5"/>',
  zai: '<g fill="#a39a8c" stroke="#2a2622" stroke-width="1.5"><ellipse cx="8" cy="30" rx="6" ry="4"/><ellipse cx="20" cy="31" rx="6" ry="4"/><ellipse cx="32" cy="30" rx="6" ry="4"/></g><g fill="#6b5233"><ellipse cx="12" cy="16" rx="5" ry="3"/><ellipse cx="30" cy="16" rx="5" ry="3"/></g>',
  telefoon: '<path d="M14 40 L22 6 L30 40 M16 30 h12 M18 20 h8" fill="none" stroke="#2a2622" stroke-width="2"/><path d="M14 6 q8 -8 16 0" fill="none" stroke="#2a2622" stroke-width="2"/>',
  weg: '<path d="M3 36L18 8H30L49 36Z" fill="#bc884e"/><path d="M10 36L21 8H28L40 36Z" fill="#d7ae75"/><path d="M15 36L23 8M34 36L26 8" stroke="#a77847" stroke-width="1.3"/><path d="M7 36L20 8M44 36L29 8" stroke="#e5c692" stroke-width="1.1"/><g fill="#8f6e45"><ellipse cx="17" cy="25" rx="1.7" ry="1"/><ellipse cx="36" cy="28" rx="2.2" ry="1"/><ellipse cx="26" cy="34" rx="1.7" ry=".8"/><ellipse cx="47" cy="37" rx="1.5" ry=".7"/></g>',
  coop: '<path d="M6 38 v-20 h32 v20z" fill="#d8c08f" stroke="#2a2622" stroke-width="2"/><path d="M2 20 L22 6 L42 20z" fill="#8a8f96" stroke="#2a2622" stroke-width="2"/>',
  veearts: '<path d="M8 38 v-22 h28 v22z" fill="#e8e0d0" stroke="#2a2622" stroke-width="2"/><path d="M20 22 h4 v4 h4 v4 h-4 v4 h-4 v-4 h-4 v-4 h4z" fill="#4f8a4b"/>',
  school: '<path d="M6 38 v-20 h30 v20z" fill="#e7d2b0" stroke="#2a2622" stroke-width="2"/><path d="M2 20 L21 8 L40 20z" fill="#b5523a" stroke="#2a2622" stroke-width="2"/><path d="M40 38 v-30 h10 v6 h-10" fill="#2f7d45" stroke="#2a2622" stroke-width="1.5"/>',
  kliniek: '<path d="M6 38 v-24 h32 v24z" fill="#f4efe6" stroke="#2a2622" stroke-width="2"/><path d="M19 18 h6 v5 h5 v6 h-5 v5 h-6 v-5 h-5 v-6 h5z" fill="#d2452f"/>',
  gum: '<path d="M8 30 l14 -18 l14 10 l-14 18z" fill="#f2b6c0" stroke="#2a2622" stroke-width="2"/><path d="M8 30 l8 6" stroke="#2a2622" stroke-width="2"/>',
  geld: '<circle cx="22" cy="22" r="16" fill="#e2b93b" stroke="#2a2622" stroke-width="2"/><text x="22" y="29" text-anchor="middle" font-size="18" font-weight="700" fill="#2a2622">€</text>'
};
function icoonSpul(id) {
  if (Object.hasOwn(ERFBEELDEN,id) || Object.hasOwn(DORPSBEELDEN,id) || id === 'zai') {
    return `<svg class="ico" viewBox="0 0 52 44" aria-hidden="true">${gameBeeld(id === 'zai' ? 'steen' : id,1,1,50,42)}</svg>`;
  }
  return `<svg class="ico" viewBox="0 0 52 44" aria-hidden="true">${ICOON_SPUL[id] || ''}</svg>`; }

const TABS = [['akker', 'Akker'], ['vee', 'Vee'], ['werktuig', 'Werktuigen'], ['erf', 'Erf'], ['dorp', 'Dorp'], ['geld', 'Geld']];
function tekenTabs() {
  $('tabs').innerHTML = TABS.map(([id, n]) => `<button role="tab" data-tab="${id}" aria-selected="${tab === id}">${n}</button>`).join('');
}
function tekenWinkel() {
  const w = $('winkel'); let h = '';
  const plan = fase === 'plan';
  if (tab === 'akker') {
    h += `<p class="notitie" style="margin:0">Kies een gewas en klik op een akker. Nog eens klikken haalt het weg.</p>`;
    for (const [id, g] of Object.entries(SC.gewassen)) {
      const geenTuin = g.tuin && !s.bezit.put;
      h += `<button class="item" data-gewas="${id}" aria-pressed="${sel === id}" ${geenTuin ? 'disabled style="opacity:.55"' : ''}>${icoonGewas(id)}
        <span class="nm">${g.naam}<span class="tag ${g.soort}">${g.soort === 'voedsel' ? 'eten' : 'verkopen'}</span></span>
        <span class="pr">${g.zaad ? euro(g.zaad) : 'eigen zaad'}</span>
        <span class="ui">${geenTuin ? 'Alleen in de moestuin. Koop eerst een waterput (tab Erf).' : g.uitleg}</span></button>`;
    }
    h += `<button class="item" data-gewas="gum" aria-pressed="${sel === 'gum'}">${icoonSpul('gum')}<span class="nm">Leegmaken</span><span class="pr"></span><span class="ui">Een lege akker rust uit (braak): de bodem wordt beter.</span></button>`;
    h += `<div class="rij"><button class="btn sec klein" data-actie="vul" ${!plan || sel === 'gum' || (sel && SC.gewassen[sel] && SC.gewassen[sel].tuin) ? 'disabled' : ''}>Lege akkers vullen</button>
      <button class="btn sec klein" data-actie="leeg" ${!plan ? 'disabled' : ''}>Alles leeg</button></div>`;
    const tel = s.bezit.telefoon;
    h += `<p class="notitie" style="margin:0">Prijzen ${tel ? 'op de markt nu' : 'vorig jaar'}: katoen ${prijs2(s.prijzen.katoen)}/kg · pinda ${prijs2(s.prijzen.pinda)}/kg · groente ${prijs2(SC.prijzen.groente)}/kg.${tel ? '' : ' Met een telefoonmast weet je meer.'}</p>`;
  } else if (tab === 'vee') {
    h += `<p class="notitie" style="margin:0">Vee is je spaarpot. Na een droog jaar wil iedereen verkopen, dan is de prijs laag.</p>`;
    for (const [id, d] of Object.entries(SC.dieren)) {
      const vp = B.veePrijs(s, SC, id);
      h += `<div class="item">${icoonDier(id)}<span class="nm">${d.naam}</span><span class="pr"><span class="teller">${s.dieren[id]}</span><span class="muted small"> / ${d.max}</span></span>
        <span class="ui">${d.uitleg}</span>
        <span class="acties"><button class="btn klein" data-koopdier="${id}" ${!plan ? 'disabled' : ''}>Koop ${euro(d.koop)}</button>
        <button class="btn sec klein" data-verkoopdier="${id}" ${!plan || !s.dieren[id] ? 'disabled' : ''}>Verkoop ${euro(vp)}</button></span></div>`;
    }
  } else if (tab === 'geld') {
    const r = B.rente(s, SC);
    h += `<div class="item">${icoonSpul('geld')}<span class="nm">Schuld</span><span class="pr">${euro(s.schuld)}</span>
      <span class="ui">Rente: ${Math.round(r * 100)}% per jaar${s.bezit.coop ? ' (lening van de coöperatie)' : ' (lening van de handelaar)'}. Elk jaar betaal je ${euro(s.schuld * r)} rente.</span>
      <span class="acties"><button class="btn klein" data-actie="leen" ${!plan ? 'disabled' : ''}>Leen ${euro(SC.lening)}</button>
      <button class="btn sec klein" data-actie="los50" ${!plan || !s.schuld || s.geld <= 0 ? 'disabled' : ''}>Los €50 af</button>
      <button class="btn sec klein" data-actie="losalles" ${!plan || !s.schuld || s.geld <= 0 ? 'disabled' : ''}>Los alles af</button></span></div>`;
    h += `<p class="notitie">Kom je geld tekort voor eten, dan verkoop je eerst vee. Is dat op, dan leen je bij de handelaar. Loopt je schuld op tot ${euro(SC.maxSchuld)}, dan moet je je land verkopen en is het spel voorbij.</p>`;
    if (!s.bezit.coop) h += `<p class="notitie">Met een coöperatie in het dorp leen je goedkoper.</p>`;
  } else {
    if (tab === 'dorp') h += `<p class="notitie" style="margin:0">Samen met andere families betaal je mee aan iets voor het hele dorp.</p>`;
    for (const [id, it] of Object.entries(SC.spullen)) {
      if (it.groep !== tab) continue;
      const heb = it.perJaar ? s.ditJaar[id] : s.bezit[id];
      h += `<button class="item${heb && !it.perJaar ? ' bezit' : ''}" data-koop="${id}" ${(!plan || (heb && !it.perJaar)) ? 'disabled' : ''} aria-pressed="${!!(it.perJaar && heb)}">${icoonSpul(id)}
        <span class="nm">${it.naam}${it.perJaar ? '<span class="tag verkoop">dit jaar</span>' : ''}</span>
        <span class="pr">${heb && !it.perJaar ? '✓' : euro(it.prijs)}</span>
        <span class="ui">${it.uitleg}${it.perJaar && heb ? ' <b>Gekocht. Klik nog eens om terug te geven.</b>' : ''}</span></button>`;
    }
  }
  w.innerHTML = h;
}
function infoStandaard() {
  if (fase !== 'plan') return '';
  if (sel && SC.gewassen[sel]) return `<b>${SC.gewassen[sel].naam} zaaien</b><br>Klik op een akker${SC.gewassen[sel].tuin ? ' in de moestuin' : ''}. Hoe donkerder de grond, hoe vruchtbaarder.`;
  if (sel === 'gum') return '<b>Leegmaken</b><br>Klik op een akker om hem leeg te maken. Je krijgt het zaadgeld terug.';
  return '';
}
function zetInfo(html) { $('info').innerHTML = html || infoStandaard(); }

let bevroren = null;           // tijdens het groeien nog de oude stand tonen
function tekenStats() {
  const st = $('stats');
  const v = bevroren || s;
  const vorige = st.dataset.geld;
  st.innerHTML = `<span class="stat"><span>Jaar</span><b>${Math.min(v.jaar, SC.jaren)}</b><span>van ${SC.jaren}</span></span>
    <span class="stat" id="statGeld"><span>Geld</span><b>${euro(v.geld)}</b></span>
    <span class="stat"><span>Graan</span><b>${kg(v.voorraad)}</b></span>
    ${v.schuld ? `<span class="stat schuld"><span>Schuld</span><b>${euro(v.schuld)}</b></span>` : ''}`;
  if (vorige != null && +vorige !== v.geld) { const g = $('statGeld'); g.classList.add('pulse'); }
  st.dataset.geld = v.geld;
}

const TAAKNAAM = { thuis: 'Thuis', boer: 'Land', school: 'School', stad: 'Stad', mijn: 'Goudmijn', plukken: 'Katoen plukken' };
function tekenFamilie() {
  const plan = fase === 'plan';
  let h = '';
  for (const p of s.familie) {
    if (!p.levend) { h += `<div class="persoon weg"><svg viewBox="-34 -100 68 122" aria-hidden="true"><text x="0" y="-30" text-anchor="middle" font-size="40">✝</text></svg><div class="kop"><span class="naam">${esc(p.naam)}</span><span class="lft">overleden</span></div></div>`; continue; }
    const g = p.gezondheid;
    const kl = g < 35 ? 'zlaag' : g < 65 ? 'laag' : '';
    const opties = B.taakOpties(p);
    const vast = p.taak === 'mijn' || p.taak === 'plukken';
    const med = B.medicijnPrijs(s, p, SC);
    const wk = B.werkkrachtPersoon(p, s);
    h += `<div class="persoon${p.taak === 'stad' ? ' weg' : ''}">${persoonIcoon(p)}
      <div class="kop"><span class="naam" data-p="${p.id}">${esc(p.naam)}</span><span class="lft" title="jaren school${wk ? ' · werkkracht' : ''}">${p.leeftijd} jaar</span></div>
      <div class="lft">${p.opleiding} jr school${wk ? ' · werkkracht ' + wk.toFixed(1).replace('.', ',') : p.taak === 'stad' ? ' · stuurt geld' : ''}</div>
      <div class="gez" title="gezondheid"><span>♥</span><div class="balk ${kl}"><i style="width:${g}%"></i></div><b>${g}</b></div>
      <div class="taken">${vast ? `<button aria-pressed="true" disabled>${TAAKNAAM[p.taak]}</button>` :
        opties.map(t => `<button data-taak="${t}" data-p="${p.id}" aria-pressed="${p.taak === t}" ${!plan ? 'disabled' : ''}>${TAAKNAAM[t]}${t === 'school' && p.taak !== 'school' ? ' ' + euro(B.schoolgeld(s, SC)) : ''}</button>`).join('')}
        ${p.gezondheid < 80 && p.taak !== 'stad' ? `<button class="med" data-med="${p.id}" ${!plan ? 'disabled' : ''}>Medicijn ${euro(med)}</button>` : ''}</div>
    </div>`;
  }
  $('familie').innerHTML = h;
  const op = s.familie.filter(p => p.levend && p.taak !== 'stad').length;
  $('famTitel').textContent = 'Familie ' + SC.familienaam;
  $('famSub').textContent = op + ' op de boerderij';
}
function tekenJaarkaart() {
  const wk = B.werkkracht(s), nodig = B.werkNodig(s, SC);
  const eten = B.voedselNodig(s);
  const over = nodig > wk + 0.01;
  const deel = wk > 0 ? Math.min(100, nodig / wk * 100) : 100;
  let h = '';
  if (s.bezit.telefoon) {
    const r = s.verwachting;
    h += `<div class="weerbericht" style="margin-bottom:8px">${regenIcoon(r, 30)}<span><b>Weerbericht:</b> waarschijnlijk <b>${SC.regen.namen[r]}</b>.</span></div>`;
  }
  h += `<div class="meter"><div class="txt"><b>Werk</b><span>${String(nodig).replace('.', ',')} gezaaid · kracht ${wk.toFixed(1).replace('.', ',')}</span></div>
    <div class="bar${over ? ' over' : ''}"><i style="width:${deel}%"></i></div></div>`;
  if (over) h += `<div class="waarschuwing" style="margin-top:6px">Te weinig handen: niet alles wordt goed verzorgd. De oogst wordt ${Math.round((1 - wk / nodig) * 100)}% lager.</div>`;
  const leeg = s.velden.filter(v => !v.gewas).length;
  h += `<div class="meter" style="margin-top:8px"><div class="txt"><b>Eten nodig</b><span>${kg(eten)} graan</span></div></div>
    <div class="small muted">In voorraad: ${kg(s.voorraad)}${leeg ? ` · ${leeg} akker${leeg > 1 ? 's' : ''} leeg` : ''}</div>`;
  if (s.vlag.voorschot) h += `<div class="small" style="margin-top:6px">Na de oogst gaat er 250 kg graan naar de opkoper.</div>`;
  if (s.schuld) h += `<div class="small" style="margin-top:6px;color:var(--bad)">Rente dit jaar: ${euro(s.schuld * B.rente(s, SC))}.</div>`;
  $('jaarkaart').innerHTML = h;
  $('knopStart').disabled = fase !== 'plan';
}
function regenIcoon(r, sz) {
  sz = sz || 34;
  const zon = '<circle cx="20" cy="20" r="9" fill="#f8d65a" stroke="#2a2622" stroke-width="2"/>';
  const wolk = '<path d="M8 30 q-6 0 -6 -6 q0 -6 7 -6 q2 -8 11 -7 q7 -6 14 1 q8 0 8 8 q0 10 -8 10z" fill="#e9eef2" stroke="#2a2622" stroke-width="2"/>';
  const dr = n => Array.from({ length: n }, (_, i) => `<path d="M${10 + i * 7} 36 l-2 6" stroke="#2f6fa8" stroke-width="2.4" stroke-linecap="round"/>`).join('');
  const inh = r === 0 ? zon + '<g stroke="#e6b93a" stroke-width="3">' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M${20 + Math.cos(a) * 12} ${20 + Math.sin(a) * 12} L${20 + Math.cos(a) * 17} ${20 + Math.sin(a) * 17}"/>`; }).join('') + '</g>' :
    r === 1 ? '<g transform="translate(-4 -4)">' + zon + '</g><g transform="translate(6 4) scale(.7)">' + wolk + '</g>' :
    wolk + dr(r === 2 ? 2 : r === 3 ? 4 : 5);
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 46 46" aria-hidden="true">${inh}</svg>`;
}
function alles() { tekenStats(); tekenTabs(); tekenWinkel(); tekenFamilie(); tekenJaarkaart(); if (fase === 'plan') tekenScene(null); zetInfo(); }

/* ---------- meldingen ---------- */
let toastTimer;
function toast(t) { const el = $('toast'); el.textContent = t; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => el.hidden = true, 2600); }
function doe(fout) { if (fout) toast(fout); else { bewaar(); } alles(); }

/* =====================================================================
   VENSTERS
   ===================================================================== */
function open(html, smal) {
  const b = $('blad'); b.className = 'blad schrift' + (smal ? ' smal' : ''); b.innerHTML = html; $('venster').hidden = false;
  b.scrollTop = 0;
  const f = b.querySelector('[data-focus]') || b.querySelector('button'); if (f) f.focus();
}
function sluit() { $('venster').hidden = true; }

function startScherm() {
  const bewaard = laad();
  open(`<h1>${SC.naam}: ${SC.ondertitel}</h1>
    <p class="hand">Kun jij je familie 25 jaar lang laten overleven?</p>
    <p>Jij bent de familie ${SC.familienaam}. Jullie wonen in ${SC.plaats}, aan de rand van de Sahara. Het regent er maar een paar maanden per jaar, en je weet nooit hoeveel. Van je akkers en je vee moet de hele familie leven.</p>
    <div class="stappen">
      <div class="stap"><span class="num">1</span><span><b>Zaai je akkers.</b> Kies links een gewas en klik op een akker. Gierst en sorghum zijn om te eten, katoen en pinda's om te verkopen.</span></div>
      <div class="stap"><span class="num">2</span><span><b>Kies wat iedereen doet.</b> Rechts zie je de familie. Op het land werken, naar school, of geld verdienen in de stad?</span></div>
      <div class="stap"><span class="num">3</span><span><b>Start het regenseizoen.</b> Dan zie je hoeveel het regent, wat je oogst en of er genoeg te eten is.</span></div>
    </div>
    <p class="muted small">Tip: geld kun je ook uitgeven aan vee, werktuigen, je erf en projecten in het dorp. Elke keuze heeft voor- en nadelen.</p>
    <div class="knoppen">${bewaard ? `<button class="btn sec" id="kNieuw">Nieuw spel</button><button class="btn" id="kVerder" data-focus>Verder spelen (jaar ${bewaard.jaar})</button>` : `<button class="btn" id="kNieuw" data-focus>Begin</button>`}</div>
    <p class="credits">Geïnspireerd op het spel <i>3rd World Farmer</i> (© 3rd World Farmer Team). Deze versie is opnieuw gemaakt door Jan Tiemen Reinders, met eigen tekeningen, regels en getallen.</p>`);
  $('kNieuw').onclick = () => { wis(); s = B.nieuwSpel(); fase = 'plan'; bewaar(); sluit(); alles(); };
  if (bewaard) $('kVerder').onclick = () => { s = bewaard; fase = 'plan'; sluit(); alles(); toonKeuze(); };
}

function uitlegScherm() {
  open(`<button class="btn sec klein sluit" data-sluit>Sluiten</button><h1>Hoe werkt het?</h1>
    <div class="verslag">
      <div class="card"><h3>Akkers en eten</h3><p>Elke akker is ongeveer een kwart hectare. Per jaar heeft een volwassene 200 kg graan nodig, een kind 140 kg. Wat je over hebt, bewaar je of verkoop je. Kom je tekort, dan koop je graan in de <i>magere maanden</i>, en dan is het duur.</p></div>
      <div class="card"><h3>Regen</h3><p>Je weet vooraf niet hoeveel het gaat regenen. Gierst kan het best tegen droogte, maïs het slechtst. Na jaar 10 komen droge jaren vaker voor.</p></div>
      <div class="card"><h3>De bodem</h3><p>Donkere grond is vruchtbaar, lichte grond is uitgeput. Graan en katoen putten de bodem uit. Pinda's, een jaar braak (leeg laten), mest van je vee, compost en zaï maken hem weer beter.</p></div>
      <div class="card"><h3>Werkkracht</h3><p>Een volwassene kan 3,5 akkers bewerken, een tiener 2,5 en een kind van 8 tot 11 jaar ongeveer 1. Gaat een kind naar school, dan helpt het minder mee. Maar met meer opleiding werkt het later beter en verdient het meer in de stad.</p></div>
      <div class="card"><h3>Gezondheid</h3><p>Honger en ziekte maken je familie zwakker. Wie zwak is, werkt minder. Medicijnen helpen, en een waterput en een gezondheidspost ook.</p></div>
      <div class="card"><h3>Geld lenen</h3><p>Kom je geld tekort voor eten, dan verkoop je eerst vee en leen je daarna bij de handelaar (${Math.round(SC.renteHandelaar * 100)}% rente). Een schuld van ${euro(SC.maxSchuld)} betekent: einde spel.</p></div>
    </div>
    <div class="knoppen"><button class="btn" data-sluit data-focus>Verder spelen</button></div>`);
}
function weetjesScherm() {
  open(`<button class="btn sec klein sluit" data-sluit>Sluiten</button><h1>Weetjes</h1>
    <div class="verslag">
      <div class="card"><h3>De Sahel</h3><p>De Sahel is een brede strook ten zuiden van de Sahara, van Senegal tot Soedan. Het regent er alleen in de zomer, ongeveer van juni tot september. Hoeveel het regent, verschilt sterk van jaar tot jaar.</p></div>
      <div class="card"><h3>Gierst en sorghum</h3><p>Dit zijn granen die goed tegen hitte en droogte kunnen. Van het meel maak je pap of <i>tô</i>, een soort stevige pap die je met saus eet.</p></div>
      <div class="card"><h3>De magere maanden</h3><p>Vlak voor de nieuwe oogst is bij veel families het graan op. Dan is graan op de markt het duurst. Wie na de oogst moest verkopen omdat hij geld nodig had, koopt later duur terug.</p></div>
      <div class="card"><h3>Zaï</h3><p>Zaï is een oude techniek uit Burkina Faso. Je graaft kuiltjes met mest erin, waarin het regenwater blijft staan. De boer Yacouba Sawadogo maakte de techniek bekend en liet er een stuk woestijn mee groen worden.</p></div>
      <div class="card"><h3>Katoen</h3><p>Burkina Faso verbouwt veel katoen voor de wereldmarkt. Rijke landen, zoals de Verenigde Staten, geven hun eigen katoenboeren subsidie. Daardoor is er veel katoen en blijft de prijs laag voor boeren in Afrika.</p></div>
      <div class="card"><h3>Geld uit het buitenland</h3><p>Veel families hebben iemand die in de stad of in een ander land werkt en geld naar huis stuurt. Voor veel landen is dat geld samen meer dan alle ontwikkelingshulp die ze krijgen.</p></div>
    </div>
    <div class="knoppen"><button class="btn" data-sluit data-focus>Verder spelen</button></div>`);
}

/* ---------- keuze aan het begin van het jaar ---------- */
function toonKeuze() {
  if (!s.keuze) return;
  const k = B.KEUZES.find(x => x.id === s.keuze.id);
  const p = s.keuze.persoon != null ? s.familie[s.keuze.persoon] : null;
  const tekst = k.tekst.replace('{naam}', p ? esc(p.naam) + ' (' + p.leeftijd + ')' : '');
  open(`<p class="hand" style="margin:0">Jaar ${s.jaar} · er is iets gebeurd</p><h1>${k.titel}</h1>
    <p class="keuzetekst">${tekst}</p>
    <div class="knoppen"><button class="btn sec" id="kNee">${k.nee}</button><button class="btn" id="kJa">${k.ja}</button></div>`, true);
  $('kJa').onclick = () => { B.beslis(s, true, SC); bewaar(); sluit(); alles(); };
  $('kNee').onclick = () => { B.beslis(s, false, SC); bewaar(); sluit(); alles(); };
}

/* ---------- het jaar spelen ---------- */
function startSeizoen() {
  if (fase !== 'plan') return;
  const leeg = s.velden.filter(v => !v.gewas).length;
  const nodig = B.werkNodig(s, SC);
  if (nodig === 0) { toast('Je hebt nog niets gezaaid. Kies links een gewas en klik op een akker.'); return; }
  fase = 'groei';
  bevroren = { jaar: s.jaar, geld: s.geld, voorraad: s.voorraad, schuld: s.schuld };
  const R = B.oogstJaar(s, SC);
  laatsteVerslag = R;
  alles();
  tekenScene(R);
  const svg = $('scene');
  requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add('groeit')));
  setTimeout(() => { svg.classList.remove('groeit'); svg.classList.add('geoogst'); }, 1700);
  setTimeout(() => { fase = 'verslag'; bevroren = null; tekenStats(); toonVerslag(R); }, 3300);
}

function regel(t, n) { return `<tr><td>${t}</td><td class="n ${n >= 0 ? 'plus' : 'min'}">${n >= 0 ? '+' : ''}${euro(n)}</td></tr>`; }
function toonVerslag(R) {
  const V = R.voedsel;
  const regenNaam = SC.regen.namen[R.regen];
  const mmMax = 950;
  /* oogst */
  let oogst = '';
  for (const [id, t] of Object.entries(R.gewassen)) {
    const g = SC.gewassen[id];
    oogst += `<tr><td>${g.naam}</td><td class="n">${t.velden}</td><td class="n">${kg(t.kg)}</td><td class="n">${g.soort === 'voedsel' ? 'eten' : euro(t.geld)}</td></tr>`;
  }
  if (!oogst) oogst = '<tr><td colspan="4" class="muted">Niets geoogst.</td></tr>';
  const werk = R.werk.factor < 0.999 ? `<p class="small" style="color:var(--bad)">Er waren te weinig handen: de oogst was ${Math.round((1 - R.werk.factor) * 100)}% lager.</p>` : '';
  /* voedsel */
  let eten = `<tr><td>Nodig voor de familie</td><td class="n">${kg(V.nodig)}</td></tr>
    <tr><td>Voorraad van vorig jaar</td><td class="n">${kg(V.voorraadBegin)}</td></tr>
    <tr><td>Eigen oogst (graan)</td><td class="n">${kg(V.oogst)}</td></tr>
    <tr><td>Melk en eieren</td><td class="n">${kg(V.vee)}</td></tr>`;
  if (V.hulp) eten += `<tr><td>Voedselhulp</td><td class="n">${kg(V.hulp)}</td></tr>`;
  if (V.burenTerug) eten += `<tr><td>De buren betalen terug</td><td class="n">${kg(V.burenTerug)}</td></tr>`;
  if (V.opkoper) eten += `<tr><td>Naar de opkoper (voorschot)</td><td class="n min">−${kg(V.opkoper)}</td></tr>`;
  let etenTekst;
  if (V.tekort) {
    eten += `<tr class="som"><td>Tekort</td><td class="n min">${kg(V.tekort)}</td></tr>`;
    etenTekst = `<p>In de magere maanden kocht je ${kg(V.gekocht)} graan voor ${prijs2(V.magerPrijs)} per kg.</p>`;
    if (V.veeVerkocht && Object.keys(V.veeVerkocht).length) etenTekst += `<p class="small">Om dat te betalen moest je vee verkopen.</p>`;
    if (V.geleend) etenTekst += `<p class="small" style="color:var(--bad)">Je moest ${euro(V.geleend)} lenen bij de handelaar.</p>`;
    if (V.honger > 0.02) etenTekst += `<div class="waarschuwing">Er was niet genoeg eten. De familie had honger en werd zwakker.</div>`;
  } else {
    eten += `<tr class="som"><td>Over</td><td class="n plus">${kg(V.bewaard + (V.bedorven || 0) + (V.verkocht || 0))}</td></tr>`;
    etenTekst = `<p>Iedereen had genoeg te eten. ${V.bewaard ? `Je bewaart ${kg(V.bewaard)}.` : ''} ${V.bedorven ? `${kg(V.bedorven)} ging verloren door ratten en vocht.` : ''} ${V.verkocht ? `${kg(V.verkocht)} paste niet in je opslag en is verkocht.` : ''}</p>`;
  }
  /* vee */
  let vee = '';
  for (const [id, d] of Object.entries(R.dieren)) {
    if (!d.begin && !d.jong && !d.eind) continue;
    const bits = [];
    if (d.jong) bits.push(`+${d.jong} jong`);
    if (d.dood) bits.push(`${d.dood} dood`);
    if (d.gestolen) bits.push(`${d.gestolen} gestolen`);
    if (d.noodverkoop) bits.push(`${d.noodverkoop} verkocht`);
    vee += `<tr><td>${SC.dieren[id].naam}</td><td class="n">${d.begin} → ${d.eind}</td><td class="small muted">${bits.join(', ')}</td></tr>`;
  }
  if (!vee) vee = '<tr><td class="muted">Geen vee.</td></tr>';
  /* geld */
  let geld = R.geld.map(g => regel(g[0], g[1])).join('');
  geld += `<tr class="som"><td>Geld nu</td><td class="n">${euro(R.geldEind)}</td></tr>`;
  if (R.schuld) geld += `<tr><td style="color:var(--bad)">Schuld</td><td class="n min">${euro(R.schuld)}</td></tr>`;
  /* familie */
  let fam = '';
  for (const f of R.familie) {
    const d = f.na - f.voor;
    fam += `<tr><td>${esc(f.naam)}</td><td class="n">${f.overleden ? '<b style="color:var(--bad)">overleden</b>' : `${f.na} <span class="${d >= 0 ? 'plus' : 'min'} small">(${d >= 0 ? '+' : ''}${d})</span>`}</td></tr>`;
  }
  const dood = R.familie.filter(f => f.overleden);
  const bodemD = R.bodem.na - R.bodem.voor;
  const n = s.velden.length + s.tuin.length - s.verhuurd;
  /* regengeschiedenis */
  const hist = s.geschiedenis.slice(-12);
  const bw = 16, bh = 46;
  const histSVG = `<svg width="${hist.length * (bw + 4)}" height="${bh + 16}" aria-label="regen in de afgelopen jaren">${hist.map((x, i) => {
    const h = Math.max(4, SC.regen.mm[x.regen] / mmMax * bh);
    const c = x.regen <= 0 ? '#c3303a' : x.regen === 1 ? '#d9a42b' : x.regen === 2 ? '#7fa9cf' : '#2f6fa8';
    return `<rect x="${i * (bw + 4)}" y="${bh - h}" width="${bw}" height="${h}" rx="3" fill="${c}" stroke="#2a2622" stroke-width="1.2"/><text x="${i * (bw + 4) + bw / 2}" y="${bh + 13}" text-anchor="middle" font-size="10" fill="currentColor">${x.jaar}</text>`;
  }).join('')}</svg>`;
  const tip = kiesTip(R);
  open(`<p class="hand" style="margin:0">Jaarverslag</p><h1>Jaar ${R.jaar}: ${regenNaam === 'normaal' ? 'een normaal jaar' : 'het was ' + regenNaam}</h1>
    <div class="verslag">
      <div class="card"><h3>Regen</h3><div class="regenmeter">${regenIcoon(R.regen, 54)}<div><b style="font-size:1.4rem">${R.mm} mm</b><br><span class="muted small">een normaal jaar: ongeveer ${SC.regen.mm[2]} mm</span></div></div>
        <div style="margin-top:8px">${histSVG}</div></div>
      <div class="card"><h3>${esc(R.gebeurtenis.titel)}</h3><p style="margin:.3em 0 0">${esc(R.gebeurtenis.tekst)}</p>
        ${R.meldingen.map(m => `<p class="small" style="margin:.4em 0 0">${esc(m)}</p>`).join('')}</div>
      <div class="card"><h3>Oogst</h3><table class="t"><tr><th>gewas</th><th class="n">akkers</th><th class="n">oogst</th><th class="n">waarde</th></tr>${oogst}</table>${werk}
        <p class="small muted" style="margin:.4em 0 0">Prijzen: graan ${prijs2(R.prijzen.graan)}/kg na de oogst · katoen ${prijs2(R.prijzen.katoen)} · pinda ${prijs2(R.prijzen.pinda)}</p></div>
      <div class="card"><h3>Eten</h3><table class="t">${eten}</table>${etenTekst}</div>
      <div class="card"><h3>Geld</h3><table class="t">${geld}</table></div>
      <div class="card"><h3>Familie en vee</h3><table class="t">${fam}</table>
        <table class="t" style="margin-top:6px">${vee}</table>
        <p class="small muted" style="margin:.4em 0 0">Bodem gemiddeld: ${pct(R.bodem.voor / n)} → ${pct(R.bodem.na / n)} ${bodemD / n < -0.01 ? '<b style="color:var(--bad)">(slechter)</b>' : bodemD / n > 0.01 ? '<b class="plus">(beter)</b>' : ''}</p></div>
    </div>
    ${dood.length ? `<div class="waarschuwing" style="margin-top:12px">${dood.map(f => esc(f.naam)).join(' en ')} ${dood.length > 1 ? 'zijn' : 'is'} overleden. Honger en ziekte maken mensen zwak.</div>` : ''}
    ${tip ? `<div class="weetje" style="margin-top:12px"><b>Tip:</b> ${tip}</div>` : ''}
    <div class="knoppen"><button class="btn" id="kVerder" data-focus>${R.jaar >= SC.jaren ? 'Bekijk de uitslag' : 'Verder naar jaar ' + (R.jaar + 1)}</button></div>`);
  $('kVerder').onclick = naVerslag;
}
function kiesTip(R) {
  const V = R.voedsel;
  if (V.geleend && !s.bezit.coop) return 'een coöperatie in het dorp (tab Dorp) leent je geld tegen veel minder rente.';
  if (V.tekort && !s.bezit.schuur) return 'met een graanschuur kun je in een goed jaar graan bewaren voor een slecht jaar.';
  if (R.regen <= 1 && !s.bezit.zai) return 'zaï-putjes en stenen wallen (tab Erf) houden regenwater vast. Dat helpt in droge jaren.';
  if (R.bodem.na / (s.velden.length) < 0.45) return 'je bodem raakt uitgeput. Zaai pinda\'s, laat een akker een jaar leeg, of koop een composthoop.';
  if (R.werk.factor < 0.9) return 'je hebt meer akkers ingezaaid dan je familie kan bewerken. Werktuigen geven meer werkkracht.';
  if (V.verkocht > 200 && !s.bezit.schuur) return 'je moest graan direct na de oogst verkopen, als het goedkoop is. Met een schuur bewaar je het.';
  if (R.jaar === 1) return 'kinderen die naar school gaan helpen minder mee, maar verdienen later meer.';
  return '';
}
function naVerslag() {
  B.volgendJaar(s, SC);
  const svg = $('scene'); svg.classList.remove('geoogst', 'groeit');
  fase = 'plan';
  if (s.klaar) { wis(); eindScherm(); alles(); return; }
  bewaar(); sluit(); alles(); toonKeuze();
}

/* ---------- einde ---------- */
function grafiek() {
  const h = s.geschiedenis; if (!h.length) return '';
  const W = 640, H = 200, p = 34;
  const x = i => p + i * (W - p - 10) / Math.max(1, h.length - 1);
  const maxG = Math.max(100, ...h.map(d => d.geld - d.schuld), ...h.map(d => d.voorraad / 4));
  const minG = Math.min(0, ...h.map(d => d.geld - d.schuld));
  const y = v => H - 22 - (v - minG) / (maxG - minG) * (H - 40);
  const lijn = f => h.map((d, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(f(d)).toFixed(1)).join(' ');
  const yg = v => H - 22 - v / 100 * (H - 40);
  const gez = h.map((d, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + yg(d.gezondheid).toFixed(1)).join(' ');
  const regen = h.map((d, i) => `<rect x="${(x(i) - 6).toFixed(1)}" y="${H - 18}" width="12" height="10" rx="2" fill="${d.regen <= 0 ? '#c3303a' : d.regen === 1 ? '#d9a42b' : d.regen === 2 ? '#7fa9cf' : '#2f6fa8'}"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;background:var(--card);border:2px solid var(--line);border-radius:12px">
    <path d="M${p} ${y(0).toFixed(1)} H${W - 10}" stroke="#999" stroke-dasharray="4 4"/>
    <path d="${lijn(d => d.geld - d.schuld)}" fill="none" stroke="#b0531a" stroke-width="3"/>
    <path d="${gez}" fill="none" stroke="#2f7d45" stroke-width="3" stroke-dasharray="7 5"/>
    ${regen}
    <text x="${p}" y="14" font-size="12" fill="#b0531a" font-weight="700">geld min schuld</text>
    <text x="${p + 130}" y="14" font-size="12" fill="#2f7d45" font-weight="700">gezondheid (0–100)</text>
    <text x="${p + 290}" y="14" font-size="12" fill="currentColor">blokjes: regen per jaar</text></svg>`;
}
function eindScherm() {
  const sc = B.score(s, SC);
  const h = s.geschiedenis, netto = h.map(x => x.geld - x.schuld);
  const verschil = netto.map((v, i) => v - (i ? netto[i - 1] : SC.startgeld));
  const uitslag = { scenario: 'sahel', bezit: sc.bezit, gemiddeld: verschil.length ? Math.round(verschil.reduce((t, v) => t + v, 0) / verschil.length) : 0, slechtste: verschil.length ? Math.min(...verschil) : 0 };
  try { localStorage.setItem('boerenlab-uitslag-sahel', JSON.stringify(uitslag)); } catch (e) {}
  let gr = null; try { gr = JSON.parse(localStorage.getItem('boerenlab-uitslag-groningen') || 'null'); } catch (e) {}
  const k = n => (n < 0 ? '−€' : '€') + Math.abs(Math.round(n / 1000)).toLocaleString('nl-NL') + 'k';
  const vgl = `<h3 style="margin-top:14px">Vergelijk met een boer in Groningen</h3>
    <table class="t" style="background:var(--card);border:2px solid var(--line);border-radius:12px"><tr><th></th><th>Sahel (jij)</th><th>Groningen</th></tr>
    <tr><td>Bezit aan het eind</td><td class="n">${euro(uitslag.bezit)}</td><td class="n">${gr ? k(gr.vermogen) : 'ongeveer €3 – €7 miljoen'}</td></tr>
    <tr><td>Gemiddeld per jaar over</td><td class="n">${euro(uitslag.gemiddeld)}</td><td class="n">${gr ? k(gr.gemiddeld) : 'tienduizenden euro\'s'}</td></tr>
    <tr><td>Slechtste jaar</td><td class="n">${euro(uitslag.slechtste)}</td><td class="n">${gr ? k(gr.slechtste) : 'een flink verlies, opgevangen door de bank'}</td></tr></table>
    <p class="small muted">${gr ? 'De Groningen-cijfers komen uit jouw laatste spel van Boer in Groningen.' : 'Speel ook Boer in Groningen; dan staan hier jouw eigen cijfers.'}</p>`;
  const kop = { tijd: 'Het is je gelukt!', schuld: 'Je moest je land verkopen', leeg: 'Niemand woont meer op de boerderij', kinderen: 'Er is niemand meer die het land kan bewerken' }[s.einde];
  const tekst = {
    tijd: `De familie ${SC.familienaam} heeft ${SC.jaren} jaar op de boerderij geleefd. Hoe staan jullie ervoor?`,
    schuld: `Je schuld werd zo groot dat de handelaar je land overnam. Dit gebeurt in het echt ook: één of twee slechte jaren, lenen tegen hoge rente, en dan kom je er niet meer uit.`,
    leeg: 'Alle familieleden zijn weg of overleden.',
    kinderen: 'Er is niemand van 12 jaar of ouder meer op de boerderij. De kinderen gaan bij familie wonen.'
  }[s.einde];
  open(`<p class="hand" style="margin:0">Na ${s.geschiedenis.length} jaar</p><h1>${kop}</h1><p>${tekst}</p>
    <div class="score">
      <div>Bezit<b>${euro(sc.bezit)}</b><span class="small muted">geld, vee en spullen min schuld</span></div>
      <div>Familie<b>${sc.levend} van ${sc.totaal}</b><span class="small muted">nog in leven</span></div>
      <div>Gezondheid<b>${sc.gezondheid}</b><span class="small muted">gemiddeld</span></div>
      <div>Opleiding<b>${sc.opleiding} jaar</b><span class="small muted">school, samen</span></div>
      <div>Bodem<b>${sc.bodem}%</b><span class="small muted">vruchtbaarheid</span></div>
      <div>Dorp<b>${sc.dorp} van 6</b><span class="small muted">projecten meebetaald</span></div>
    </div>
    ${grafiek()}${vgl}
    <div class="weetje" style="margin-top:12px"><b>Denk na:</b> welke keuze hielp je het meest? En wat had een boer in Nederland in dezelfde situatie anders kunnen doen?</div>
    <div class="knoppen"><button class="btn" id="kOpnieuw" data-focus>Nog een keer spelen</button></div>`);
  $('kOpnieuw').onclick = () => { s = B.nieuwSpel(); fase = 'plan'; bewaar(); sluit(); alles(); };
}

/* =====================================================================
   BEDIENING
   ===================================================================== */
function klikAkker(el) {
  if (fase !== 'plan') return;
  const tuin = el.dataset.tuin === '1', i = +el.dataset.i;
  const v = (tuin ? s.tuin : s.velden)[i];
  if (v.gewas === 'jatropha') { toast('Deze akker is verhuurd aan het jatropha-bedrijf (nog ' + s.verhuurJaren + ' jaar).'); return; }
  if (tuin && !s.bezit.put) { toast('Voor de moestuin heb je eerst een waterput nodig (tab Erf).'); return; }
  let g = sel;
  if (!g || g === 'gum' || v.gewas === g) g = null;
  else if (tuin && !SC.gewassen[g].tuin) g = 'groente';
  else if (!tuin && SC.gewassen[g].tuin) { toast('Groente kan alleen in de moestuin bij de put.'); return; }
  doe(B.plant(s, tuin, i, g, SC));
}
document.addEventListener('click', e => {
  const t = e.target.closest('button, .akker, .figuur, [data-sluit]');
  if (!t) return;
  if (t.matches('[data-sluit]')) { sluit(); return; }
  if (t.classList.contains('akker')) { klikAkker(t); return; }
  if (t.classList.contains('figuur')) { const p = s.familie[+t.dataset.p]; zetInfo(persoonInfo(p)); return; }
  const d = t.dataset;
  if (d.tab) { tab = d.tab; tekenTabs(); tekenWinkel(); zetInfo(); return; }
  if (d.gewas) { sel = d.gewas; if (d.gewas === 'groente' && !s.bezit.put) return; tekenWinkel(); zetInfo(); return; }
  if (d.koopdier) return doe(B.koopDier(s, d.koopdier, SC));
  if (d.verkoopdier) return doe(B.verkoopDier(s, d.verkoopdier, SC));
  if (d.koop) { const f = B.koop(s, d.koop, SC); if (!f && !SC.spullen[d.koop].perJaar) toast(SC.spullen[d.koop].naam + ' gekocht!'); return doe(f); }
  if (d.taak) return doe(B.zetTaak(s, +d.p, d.taak, SC));
  if (d.med) return doe(B.medicijn(s, +d.med, SC));
  if (d.actie === 'leen') return doe(B.leen(s, SC));
  if (d.actie === 'los50') return doe(B.los(s, 50));
  if (d.actie === 'losalles') return doe(B.los(s, s.schuld));
  if (d.actie === 'vul') {
    let fout = null, n = 0;
    const wk = B.werkkracht(s);
    s.velden.forEach((v, i) => {
      if (!v.gewas && !fout && B.werkNodig(s, SC) + 1 <= wk + 0.05) { fout = B.plant(s, false, i, sel, SC); if (!fout) n++; }
    });
    const leeg = s.velden.filter(v => !v.gewas).length;
    if (fout && !n) toast(fout);
    else if (fout) toast(n + ' akkers ingezaaid. ' + fout);
    else if (leeg) toast(n + ' akkers ingezaaid: zoveel kan je familie bewerken. ' + leeg + ' blijven leeg (braak).');
    bewaar(); alles(); return;
  }
  if (d.actie === 'leeg') { s.velden.forEach((v, i) => { if (v.gewas && v.gewas !== 'jatropha') B.plant(s, false, i, null, SC); }); s.tuin.forEach((v, i) => { if (v.gewas) B.plant(s, true, i, null, SC); }); bewaar(); alles(); return; }
});
function persoonInfo(p) {
  return `<b>${esc(p.naam)}</b>, ${p.leeftijd} jaar<br>Gezondheid ${p.gezondheid} · ${p.opleiding} jaar school · ${TAAKNAAM[p.taak]}`;
}
$('scene').addEventListener('mouseover', e => {
  const a = e.target.closest('.akker'); if (!a || fase !== 'plan') return;
  const tuin = a.dataset.tuin === '1', v = (tuin ? s.tuin : s.velden)[+a.dataset.i];
  zetInfo(`<b>${tuin ? 'Moestuin' : 'Akker'} ${+a.dataset.i + 1}</b><br>${v.gewas ? (v.gewas === 'jatropha' ? 'Verhuurd: jatropha' : SC.gewassen[v.gewas].naam) : 'Leeg'} · bodem ${pct(v.bodem)} ${v.bodem < 0.4 ? '(uitgeput)' : v.bodem > 0.8 ? '(vruchtbaar)' : ''}`);
});
$('scene').addEventListener('mouseleave', () => zetInfo());
$('knopStart').onclick = startSeizoen;
$('knopUitleg').onclick = uitlegScherm;
$('knopWeetjes').onclick = weetjesScherm;
$('knopNieuw').onclick = () => { if (fase === 'plan') startScherm(); };
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('venster').hidden && $('blad').querySelector('[data-sluit]')) sluit();
});

/* ---------- start ---------- */
s = laad() || B.nieuwSpel();
alles();
startScherm();
window.__boer = { get s() { return s; }, set s(v) { s = v; alles(); }, B, alles, startSeizoen, naVerslag };
})();
