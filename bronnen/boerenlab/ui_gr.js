/* =====================================================================
   BOERENLAB – Boer in Groningen: scherm, tekeningen en bediening
   ===================================================================== */
(function () {
'use strict';
const B = window.BOER_GR, SC = B.SCENARIO, HA = B.HA;
const OPSLAG = 'boerenlab-groningen-v1';
const UITSLAG = 'boerenlab-uitslag-';
const $ = id => document.getElementById(id);
const INK = '#1d2a30';
const euro = n => (n < 0 ? '−€' : '€') + Math.abs(Math.round(n)).toLocaleString('nl-NL');
const keuro = n => (n < 0 ? '−€' : '€') + Math.abs(Math.round(n / 1000)).toLocaleString('nl-NL') + 'k';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pct = n => Math.round(n * 100) + '%';
const komma = (n, d) => n.toFixed(d == null ? 1 : d).replace('.', ',');

let s = null, fase = 'plan', tab = 'land', sel = 'tarwe', bevroren = null;

function bewaar() { try { localStorage.setItem(OPSLAG, JSON.stringify(s)); } catch (e) {} }
function laad() { try { const t = localStorage.getItem(OPSLAG); if (t) { const x = JSON.parse(t); if (x && x.v === 1 && !x.klaar) return x; } } catch (e) {} return null; }
function wis() { try { localStorage.removeItem(OPSLAG); } catch (e) {} }
function bewaarUitslag(u) { try { localStorage.setItem(UITSLAG + 'groningen', JSON.stringify(u)); } catch (e) {} }
function leesUitslag(id) { try { const t = localStorage.getItem(UITSLAG + id); return t ? JSON.parse(t) : null; } catch (e) { return null; } }

/* =====================================================================
   TEKENINGEN
   ===================================================================== */
const BEELD_GR = 'boerenlab-beeld/groningen/';
const foto = (naam, x, y, w, h, extra = '') =>
  `<image href="${BEELD_GR}${naam}.webp" x="${x}" y="${y}" width="${w}" height="${h}" pointer-events="none" aria-hidden="true" ${extra}/>`;
const gewasMaten = { tarwe: [47, 55], biet: [52, 39], poot: [52, 37],
  ui: [39, 43], gras: [47, 23], mais: [53, 62], bloem: [52, 38] };
const beeldKlaar = new Set();
let beeldFrame = 0;
const ladenBeeld = naam => {
  const img = new Image();
  img.onload = () => {
    beeldKlaar.add(naam);
    if (!beeldFrame) beeldFrame = requestAnimationFrame(() => {
      beeldFrame = 0;
      if (!plan()) return;
      tekenScene(null);
      if (!$('winkel').contains(document.activeElement)) tekenWinkel();
      if (!$('familie').contains(document.activeElement)) tekenFamilie();
    });
  };
  img.src = BEELD_GR + naam + '.webp';
};
const VELDKLEUR = { tarwe: '#e8c45a', biet: '#6fae5a', poot: '#5e9b4e', ui: '#97c26c', gras: '#7dbb5c', mais: '#4f8f3a', bloem: '#b9cf72' };
function plantSVG(g, x, y, k) {
  if (beeldKlaar.has(g) && gewasMaten[g]) {
    const [w, h] = gewasMaten[g].map(z => +(z * k).toFixed(2));
    return foto(g, +(x - w / 2).toFixed(2), +(y - h).toFixed(2), w, h);
  }
  const st = `stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`;
  const T = `transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})"`;
  switch (g) {
    case 'tarwe': return `<g ${T}><path d="M-8 0 Q-9 -20 -11 -34 M0 0 V-38 M8 0 Q9 -20 11 -33" fill="none" stroke="#b58a2a" stroke-width="2"/>
      <g fill="#f0c94e" ${st}><path d="M-11 -34 l-3 -12 l3 -4 l3 4z"/><path d="M0 -38 l-3 -13 l3 -4 l3 4z"/><path d="M11 -33 l-3 -12 l3 -4 l3 4z"/></g></g>`;
    case 'biet': return `<g ${T}><g ${st} fill="#5f9f48"><path d="M0 -2 q-22 -6 -20 -22 q14 4 20 22z"/><path d="M0 -2 q22 -6 20 -22 q-14 4 -20 22z"/><path d="M0 -2 q-6 -22 0 -32 q6 10 0 32z" fill="#78b85a"/></g>
      <ellipse cx="0" cy="0" rx="6" ry="4" fill="#efe4c8" ${st}/></g>`;
    case 'poot': return `<g ${T}><g ${st} fill="#4f8f3f"><circle cx="-10" cy="-10" r="9"/><circle cx="9" cy="-11" r="9"/><circle cx="0" cy="-18" r="10"/></g>
      <g fill="#fff" stroke="${INK}" stroke-width="1"><circle cx="-4" cy="-24" r="2.6"/><circle cx="7" cy="-20" r="2.6"/><circle cx="-12" cy="-16" r="2.4"/></g><circle cx="7" cy="-20" r="1" fill="#e2b93b"/></g>`;
    case 'ui': return `<g ${T}><path d="M-6 -6 L-9 -34 M0 -6 V-38 M6 -6 L9 -32" stroke="#4f8f3a" stroke-width="2.6" fill="none"/>
      <ellipse cx="0" cy="-3" rx="8" ry="6" fill="#d9a24e" ${st}/></g>`;
    case 'gras': return `<g ${T}><path d="M-14 0 l-3 -12 M-10 0 l1 -14 M-4 0 l-2 -10 M2 0 l2 -14 M8 0 l-1 -11 M13 0 l4 -12" stroke="#3f7d2e" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
    case 'mais': return `<g ${T}><path d="M0 0 V-56" stroke="#3f7d2e" stroke-width="3"/><path d="M0 -12 q-16 -2 -20 -14 M0 -22 q16 -4 20 -16 M0 -36 q-14 -2 -16 -14 M0 -44 q12 -2 14 -14" fill="none" stroke="#4f8f3a" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 -56 l-4 -8 M0 -56 l4 -8" stroke="#c9a54a" stroke-width="2"/><path d="M2 -28 q8 -4 6 -16 q-7 2 -8 12z" fill="#efd27a" ${st}/></g>`;
    case 'bloem': return `<g ${T}><path d="M-10 0 v-16 M0 0 v-22 M10 0 v-14" stroke="#4f8f3a" stroke-width="2"/>
      <g ${st}><circle cx="-10" cy="-18" r="4.5" fill="#d2452f"/><circle cx="0" cy="-24" r="4.5" fill="#3b6fc0"/><circle cx="10" cy="-16" r="4.5" fill="#f2d24b"/><circle cx="-4" cy="-10" r="3.5" fill="#fff"/><circle cx="6" cy="-6" r="3.5" fill="#c86fc0"/></g></g>`;
  }
  return '';
}
function koeSVG(x, y, k, flip) {
  if (beeldKlaar.has('koe')) return `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})">${foto('koe', -47, -58, 94, 58)}</g>`;
  const st = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(flip ? -k : k).toFixed(3)} ${k.toFixed(3)})">
    <path d="M-36 -36 q0 -10 12 -10 h40 q12 0 12 10 v18 q0 8 -10 8 h-44 q-10 0 -10 -8z" fill="#fbfbf7" ${st}/>
    <path d="M-26 -46 q10 4 6 16 q-10 6 -16 -2 v-6 q0 -8 10 -8z M2 -46 h14 q4 10 -4 16 q-12 2 -12 -8z M-6 -24 q8 -4 12 4 q-4 6 -12 4z" fill="${INK}"/>
    <path d="M-28 -10 v18 M-16 -10 v18 M14 -10 v18 M24 -10 v18" ${st}/>
    <path d="M26 -42 q4 -10 16 -8 q8 2 8 12 v8 q0 8 -10 8 q-10 0 -12 -8z" fill="#fbfbf7" ${st}/><path d="M30 -44 q6 -4 14 0 v8 q-8 -2 -14 0z" fill="${INK}"/>
    <path d="M30 -48 q-4 -6 -10 -6 M44 -48 q4 -6 10 -4" fill="none" ${st}/><ellipse cx="44" cy="-24" rx="6" ry="4" fill="#e7b9a6" ${st}/>
    <path d="M-36 -34 q-8 4 -6 16" fill="none" ${st}/><path d="M-4 -8 q4 6 8 0" fill="#f0b8b0" ${st}/></g>`;
}
const PKLEUR = ['#2c5f93', '#c8553d', '#3f7d3a', '#8a4fa0'];
function persoonSVG(p, x, y, k, label) {
  const h = p.leeftijd >= 18 ? 1 : 0.88;
  const kk = (k || 1) * h;
  const kleur = PKLEUR[p.id % PKLEUR.length];
  const st = `stroke="${INK}" stroke-width="${(2.4 / kk).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`;
  const huid = '#f1c9a5';
  let lijf;
  if (p.id === 0) lijf = `<path class="lijf" d="M-15 -62 q15 -6 30 0 l3 36 h-36z" fill="#2f5b8f" ${st}/><path d="M-8 -62 v14 h16 v-14" fill="none" ${st}/>`;  // overall
  else if (p.id === 1) lijf = `<path class="lijf" d="M-14 -62 q14 -6 28 0 l4 34 h-36z" fill="${kleur}" ${st}/>`;
  else lijf = `<path class="lijf" d="M-15 -62 q15 -6 30 0 l2 34 h-34z" fill="${kleur}" ${st}/><path d="M-8 -60 q8 8 16 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`;
  const benen = `<path d="M-9 -28 l-2 30 M9 -28 l2 30" ${st}/><path d="M-11 -28 h22 l-1 6 h-20z" fill="#334a66" ${st}/>`;
  const laarzen = p.id <= 2 ? `<path d="M-15 0 h8 v-10 h-6z M7 0 h8 l-2 -10 h-6z" fill="#3f7d3a" ${st}/>` : '';
  const armen = `<path d="M-15 -58 q-10 14 -8 28 M15 -58 q10 14 8 28" fill="none" ${st}/>`;
  const haar = p.m ? `<path d="M-12 -80 q12 -14 24 0 q-6 -4 -12 -4 q-6 0 -12 4z" fill="#8a6a42" ${st}/>` :
    `<path d="M-13 -78 q13 -18 26 0 v10 q-4 -4 -4 -10 q-9 -4 -18 0 q0 6 -4 10z" fill="${p.id === 1 ? '#b8a07a' : '#6b4a2a'}" ${st}/>`;
  const pet = p.id === 0 ? `<path d="M-13 -82 q13 -12 26 0 l8 2 h-34z" fill="#2c5f93" ${st}/>` : '';
  const hoofd = `<circle cx="0" cy="-76" r="12" fill="${huid}" ${st}/>` + haar + pet;
  return `<g class="figuur" data-p="${p.id}" transform="translate(${x} ${y})"><title>${esc(p.naam)} (${p.leeftijd})</title>
    <ellipse cx="0" cy="4" rx="${22 * kk}" ry="${5 * kk}" fill="#000" opacity=".15"/>
    <g transform="scale(${kk.toFixed(3)})">${beeldKlaar.has('figuur-' + p.id) ? '<rect x="-18" y="-94" width="36" height="97" fill="transparent"/> ' + foto('figuur-' + p.id, -30, -101, 60, 101) : benen + laarzen + armen + lijf + hoofd}</g>
    ${label ? `<text x="0" y="26" text-anchor="middle" font-family="Kalam,cursive" font-weight="700" font-size="19" fill="${INK}" stroke="#eef4e8" stroke-width="5" paint-order="stroke">${esc(p.naam)}</text>` : ''}</g>`;
}
function persoonIcoon(p) { return `<svg viewBox="-34 -100 68 112" aria-hidden="true">${beeldKlaar.has('portret-' + p.id) ? foto('portret-' + p.id, -34, -95, 68, 96) : persoonSVG(p, 0, 0, 1, false)}</svg>`; }

/* ---------- percelen in perspectief ---------- */
const VELD = { A: [120, 330], Bq: [860, 330], C: [930, 860], D: [-10, 860], kol: 4, rij: 4 };
function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
function punt(q, u, v) { return lerp(lerp(q.A, q.Bq, u), lerp(q.D, q.C, u), v); }
/* index 0..11 = eigen percelen (rij 1..3), 12..15 = buurman (achterste rij) */
function rijKol(i) { return i < 12 ? [1 + Math.floor(i / 4), i % 4] : [0, i - 12]; }
function vakHoeken(i) {
  const [r, c] = rijKol(i), g = 0.012;
  const u0 = c / 4 + g, u1 = (c + 1) / 4 - g, v0 = r / 4 + g * 2.4, v1 = (r + 1) / 4 - g * 2.4;
  return [punt(VELD, u0, v0), punt(VELD, u1, v0), punt(VELD, u1, v1), punt(VELD, u0, v1)];
}
function kleiKleur(b) {
  const t = Math.max(0, Math.min(1, (b - 0.2) / 0.8));
  const a = [176, 150, 118], z = [92, 70, 52];
  return `rgb(${a.map((v, i) => Math.round(v + (z[i] - v) * t)).join(',')})`;
}
function vakSVG(i, v) {
  const h = vakHoeken(i);
  const d = 'M' + h.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + 'Z';
  const vreemd = !v.eigen;
  const fill = v.zon ? '#cbd7de' : vreemd ? '#b5c79a' : v.gewas && v.gewas !== 'gras' && beeldKlaar.has('aarde') ?
    '#73563a' : v.gewas ? VELDKLEUR[v.gewas] : kleiKleur(v.bodem);
  let o = `<g class="akker${vreemd || v.zon ? ' dicht' : ''}" data-i="${i}">`;
  o += `<path class="vlak" d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" ${vreemd ? 'stroke-dasharray="9 7" opacity=".8"' : ''}/>`;
  if (beeldKlaar.has('aarde') && !vreemd && !v.zon && v.gewas !== 'gras') {
    o += `<path d="${d}" fill="url(#grond-gr)" opacity="${v.gewas ? '.41' : '.78'}" pointer-events="none"/>`;
  }
  /* ruggen of rijen */
  const n = v.gewas === 'gras' || v.zon ? 0 : 6;
  for (let f = 1; f < n; f++) {
    const a = lerp(h[0], h[3], f / n), b = lerp(h[1], h[2], f / n);
    o += `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${INK}" stroke-opacity=".16" stroke-width="1.6"/>`;
  }
  const midY = (h[0][1] + h[3][1]) / 2;
  const k = (0.55 + (midY - 330) / 530 * 0.6) * 1.25;
  if (v.zon) {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const top = lerp(h[0], h[1], (c + 0.5) / 3), bot = lerp(h[3], h[2], (c + 0.5) / 3), p = lerp(top, bot, 0.25 + r * 0.27);
      if (beeldKlaar.has('panelen')) {
        o += foto('panelen', +(p[0] - 25*k).toFixed(1), +(p[1] - 21*k).toFixed(1), 50*k, 25*k);
        continue;
      }
      o += `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${k.toFixed(2)})"><path d="M-26 0 l8 -16 h40 l-8 16z" fill="#2f4f7a" stroke="${INK}" stroke-width="1.6"/><path d="M-18 -8 h40 M-6 0 l8 -16 M8 0 l8 -16" stroke="#9cc0e0" stroke-width="1"/></g>`;
    }
  } else if (vreemd) {
    const m = lerp(lerp(h[0], h[2], 0.5), lerp(h[1], h[3], 0.5), 0.5);
    o += `<text x="${m[0].toFixed(0)}" y="${(m[1] + 6).toFixed(0)}" text-anchor="middle" font-family="Kalam,cursive" font-size="17" fill="${INK}" opacity=".75">${v.verkocht ? 'verkocht' : 'buurman'}</text>`;
  } else if (v.gewas && v.gewas !== 'gras') {
    const pl = [];
    const fotoGewas = beeldKlaar.has(v.gewas);
    const rijen = fotoGewas ? 4 : 2;
    const kolommen = fotoGewas ? 7 : 4;
    for (let r = 0; r < rijen; r++) for (let c = 0; c < kolommen; c++) {
      const t = (c + (r % 2 ? .59 : .43)) / kolommen;
      const top = lerp(h[0], h[1], t), bot = lerp(h[3], h[2], t);
      const diepte = fotoGewas ? .28 + r * .19 : .42 + r * .42;
      const p = lerp(top, bot, diepte);
      const grootte = fotoGewas ? k * (.57 + diepte * .35 + (c % 3) * .035) : k * (r ? 1.04 : .92);
      const plant = plantSVG(v.gewas, p[0], p[1], grootte);
      pl.push(fotoGewas ? `<g class="scheut">${plant}</g>` : plant);
    }
    o += `<g class="plant${fotoGewas ? ' beeldplant' : ''}" data-i="${i}">${pl.join('')}</g>`;
  } else if (v.gewas === 'gras') {
    const pl = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const top = lerp(h[0], h[1], (c + 0.3 + (r % 2) * 0.3) / 3), bot = lerp(h[3], h[2], (c + 0.3 + (r % 2) * 0.3) / 3);
      const p = lerp(top, bot, 0.3 + r * 0.28); pl.push(plantSVG('gras', p[0], p[1], k * 0.8));
    }
    o += `<g class="plant" data-i="${i}">${pl.join('')}</g>`;
  }
  const naam = v.zon ? 'zonnepark' : vreemd ? (v.verkocht ? 'verkocht' : 'land van de buurman') : v.gewas ? SC.gewassen[v.gewas].naam : 'leeg';
  o += `<title>Perceel ${i + 1} (5 ha): ${naam}${v.eigen && !v.zon ? ' · bodem ' + pct(v.bodem) + ' · vorig jaar: ' + (v.vorig.length ? (SC.gewassen[v.vorig[v.vorig.length - 1]] || { naam: 'braak' }).naam : '-') : ''}</title></g>`;
  return o;
}
function slotenSVG() {
  let o = '';
  for (let r = 1; r < 4; r++) {
    const a = punt(VELD, 0, r / 4), b = punt(VELD, 1, r / 4);
    o += `<path d="M${a[0] - 30} ${a[1]} L${b[0] + 40} ${b[1]}" stroke="#4f86b8" stroke-width="${3 + r * 1.6}" stroke-linecap="round"/>`;
  }
  for (let c = 1; c < 4; c++) {
    const a = punt(VELD, c / 4, 0), b = punt(VELD, c / 4, 1);
    o += `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="#7aa35a" stroke-width="5"/>`;
  }
  return o;
}

/* ---------- vaste achtergrond: Groninger lucht en land ---------- */
function achtergrond() {
  const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const wolk = (x, y, k, f) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-90 20 q-34 0 -34 -22 q0 -24 34 -22 q8 -34 48 -30 q26 -30 66 -8 q44 -8 50 28 q32 2 30 28 q-4 26 -36 26z" fill="${f || '#f4f7fa'}" ${st}/>`;
  const molen = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" ${st}><path d="M-3 0 L-1.5 -90 h3 L3 0z" fill="#f1f3f4"/><circle cx="0" cy="-90" r="4" fill="#f1f3f4"/>
     <path d="M0 -90 L-6 -150 M0 -90 L52 -62 M0 -90 L-46 -58" stroke-width="5"/></g>`;
  return `
  <defs>
    <filter id="ruw" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
    <linearGradient id="lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa9cf"/><stop offset=".7" stop-color="#bcd3e4"/><stop offset="1" stop-color="#e3ecf1"/></linearGradient>
  </defs>
  <rect x="-400" y="-300" width="2200" height="610" fill="url(#lucht)"/>
  <g filter="url(#ruw)">
    ${wolk(240, 110, 1.1)}${wolk(700, 70, 0.8, '#e8eef3')}${wolk(1120, 130, 1.2)}${wolk(520, 210, 0.6, '#eef3f7')}
    <!-- wierde met kerk -->
    <path d="M60 300 q120 -46 260 0z" fill="#8fb36a" ${st}/>
    <g ${st}><path d="M150 286 v-34 h70 v34z" fill="#b5523a"/><path d="M144 254 l41 -26 l41 26z" fill="#6b3a2c"/>
      <path d="M210 286 v-66 h28 v66z" fill="#b5523a"/><path d="M206 222 l18 -26 l18 26z" fill="#6b3a2c"/><path d="M220 240 h8 v12 h-8z" fill="${INK}"/></g>
    <g fill="#5d8a45" ${st}><ellipse cx="110" cy="284" rx="22" ry="16"/><ellipse cx="270" cy="282" rx="24" ry="18"/></g>
    <!-- dijk en windmolens -->
    <path d="M500 302 q300 -18 1300 -6" fill="none" stroke="#6f9a4f" stroke-width="10"/>
    ${molen(860, 300, 0.75)}${molen(980, 298, 0.7)}${molen(1100, 300, 0.75)}
    <!-- bomenrij langs de weg -->
    <g fill="#4f7f3a" ${st}>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${560 + i * 48} 304 v-14"/><ellipse cx="${560 + i * 48}" cy="${282 - (i % 2) * 3}" rx="15" ry="20"/>`).join('')}</g>
  </g>
  <rect x="-400" y="300" width="2200" height="700" fill="#7aa35a"/>
  <path d="M-400 300 H1800" ${st}/>`;
}

/* ---------- de boerderij ---------- */
function erfSVG() {
  const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  let o = '';
  /* singel met bomen achter het erf */
  if (!beeldKlaar.has("landschap")) o += `<g fill="#3f6f32" ${st}>${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${985 + i * 62}" cy="${318 - (i % 3) * 6}" rx="34" ry="30"/>`).join('')}</g>`;
  /* kop-hals-rompboerderij */
  const huis = s.bezit.zon ? 'huis-zon' : 'huis';
  if (beeldKlaar.has(huis)) o += foto(huis, 960, 254, 398, 200);
  else o += `<g ${st}>
    <path d="M1080 448 v-96 h250 v96z" fill="#c9a27a"/>
    <path d="M1066 356 L1205 262 L1344 356z" fill="${s.bezit.zon ? '#2f4f7a' : '#8a3b2a'}"/>
    ${s.bezit.zon ? '<path d="M1100 340 L1205 272 L1310 340" fill="none" stroke="#9cc0e0" stroke-width="2"/><path d="M1130 322 h150 M1160 300 h90" stroke="#9cc0e0" stroke-width="1.6"/>' : '<path d="M1110 330 h190 M1140 308 h130 M1170 286 h70" stroke="#5a2418" stroke-width="2"/>'}
    <path d="M1180 448 v-60 h50 v60z" fill="#6b4a2a"/><path d="M1205 388 v60" stroke-width="1.6"/>
    <path d="M990 448 v-72 h90 v72z" fill="#b5523a"/><path d="M982 380 L1035 336 L1088 380z" fill="#6b3a2c"/>
    <g fill="#e9f1f6"><rect x="1002" y="398" width="20" height="24"/><rect x="1048" y="398" width="20" height="24"/></g>
    <path d="M1012 398 v24 M1002 410 h20 M1058 398 v24 M1048 410 h20" stroke-width="1.4"/></g>`;
  /* ligboxstal */
  const breed = s.bezit.stal ? 330 : 250;
  const stalBeeld = s.bezit.stal ? 'stal-groot' : 'stal';
  const stalNaam = (s.bezit.robot ? 'stal met melkrobots' : 'ligboxstal') + (s.bezit.vloer ? ' · emissiearm' : '');
  if (beeldKlaar.has(stalBeeld)) {
    o += foto(stalBeeld, 1380 - breed, 553, breed, 138);
    if (s.bezit.robot && beeldKlaar.has('robot')) o += foto('robot', 1362, 643, 35, 40);
    o += `<text x="${1380 - breed / 2}" y="716" text-anchor="middle" font-family="Kalam,cursive" font-size="17" stroke="#eef4e8" stroke-width="5" paint-order="stroke" fill="${INK}">${stalNaam}</text>`;
  } else o += `<g ${st}><path d="M${1380 - breed} 690 v-58 h${breed} v58z" fill="#d6dde1"/><path d="M${1370 - breed} 634 L${1380 - breed / 2} 600 L1390 634z" fill="#8f9aa2"/>
    ${Array.from({ length: Math.floor(breed / 40) }, (_, i) => `<path d="M${1390 - breed + i * 40} 642 v40" stroke-width="1.4"/>`).join('')}
    <text x="${1380 - breed / 2}" y="716" text-anchor="middle" font-family="Kalam,cursive" font-size="17" stroke="#eef4e8" stroke-width="5" paint-order="stroke" fill="${INK}">${s.bezit.robot ? 'stal met melkrobots' : 'ligboxstal'}${s.bezit.vloer ? ' · emissiearm' : ''}</text></g>`;
  /* sleufsilo */
  if (beeldKlaar.has('silo')) o += foto('silo', 990, 729, 181, 66);
  else o += `<g ${st}><path d="M1000 790 l20 -24 h120 l20 24z" fill="#f2f2ee"/>${[0, 1, 2, 3].map(i => `<circle cx="${1040 + i * 26}" cy="${774}" r="5" fill="${INK}"/>`).join('')}</g>`;
  if (s.bezit.vergister && beeldKlaar.has('vergister')) o += foto('vergister', 1175, 717, 105, 87);
  else if (s.bezit.vergister) o += `<g ${st}><path d="M1180 800 v-30 h80 v30z" fill="#9aa0a6"/><path d="M1180 770 q40 -44 80 0z" fill="#5f9b4f"/></g>`;
  if (s.bezit.loods && beeldKlaar.has('loods')) o += foto('loods', 1240, 495, 150, 96);
  else if (s.bezit.loods) o += `<g ${st}><path d="M1250 590 v-60 h140 v60z" fill="#e3e6e8"/><path d="M1242 532 l78 -26 l78 26z" fill="#6f7a82"/><circle cx="1290" cy="560" r="10" fill="#cfd6da"/><circle cx="1350" cy="560" r="10" fill="#cfd6da"/></g>`;
  if (s.bezit.beregening && beeldKlaar.has('beregening')) o += foto('beregening', 929, 564, 78, 70);
  else if (s.bezit.beregening) o += `<g ${st} transform="translate(975 610)"><circle cx="0" cy="0" r="22" fill="#d2452f"/><circle cx="0" cy="0" r="8" fill="#f2f2ee"/><path d="M-18 16 l-10 18 M18 16 l10 18" /><path d="M0 0 q-60 30 -120 20" fill="none" stroke="#4f86b8" stroke-width="3"/></g>`;
  if (s.bezit.precisie && beeldKlaar.has('tractor')) o += foto('tractor', 392, 496, 75, 68);
  else if (s.bezit.precisie) o += `<g ${st} transform="translate(430 560)"><rect x="-30" y="-30" width="44" height="26" rx="4" fill="#3f7d3a"/><rect x="-8" y="-50" width="24" height="22" fill="#cfe3ef"/><circle cx="-18" cy="0" r="12" fill="${INK}"/><circle cx="12" cy="2" r="8" fill="${INK}"/><path d="M4 -50 v-10"/><circle cx="4" cy="-62" r="3" fill="#d2452f"/></g>`;
  if (s.bezit.drainage) o += `<g ${st}><path d="M930 852 q10 -6 22 0" fill="none"/><circle cx="941" cy="846" r="5" fill="#f2f2ee"/></g>`;
  if (s.bezit.camping && beeldKlaar.has('camping')) o += foto('camping', 1280, 758, 116, 100);
  else if (s.bezit.camping) o += `<g ${st}><path d="M1290 810 l26 -34 l26 34z" fill="#e2b93b"/><path d="M1350 810 l20 -26 l20 26z" fill="#d2452f"/><rect x="1290" y="826" width="50" height="28" rx="6" fill="#f2f2ee"/></g>`;
  if (s.vlag.windmolen && s.jaar - s.vlag.windmolen < 15 && beeldKlaar.has('windmolen')) o += foto('windmolen', 686, 54, 186, 276);
  else if (s.vlag.windmolen && s.jaar - s.vlag.windmolen < 15) o += `<g ${st} transform="translate(780 330) scale(1.6)"><path d="M-3 0 L-1.5 -90 h3 L3 0z" fill="#f1f3f4"/><circle cx="0" cy="-90" r="4" fill="#f1f3f4"/><path d="M0 -90 L-6 -150 M0 -90 L52 -62 M0 -90 L-46 -58" stroke-width="5"/></g>`;
  return o;
}
function koeienSVG() {
  /* koeien op het grasland (zomer) en een paar bij de stal */
  let o = '';
  const gras = [];
  s.velden.forEach((v, i) => { if (v.eigen && v.gewas === 'gras') gras.push(i); });
  let n = Math.min(s.koeien, 16);
  const perVeld = gras.length ? Math.ceil(n / gras.length) : 0;
  const pos = [];
  for (const i of gras) {
    const h = vakHoeken(i);
    for (let k = 0; k < Math.min(perVeld, 3) && pos.length < n; k++) {
      const top = lerp(h[0], h[1], 0.25 + k * 0.28), bot = lerp(h[3], h[2], 0.25 + k * 0.28);
      const p = lerp(top, bot, 0.45 + (k % 2) * 0.25);
      const sc = (0.45 + (p[1] - 330) / 530 * 0.5);
      pos.push([p[0], p[1], sc]);
    }
  }
  const vast = pos.length;
  for (let k = vast; k < Math.min(n, vast + 3); k++) pos.push([1080 + (k - vast) * 80, 735 + (k % 2) * 14, 0.62]);
  pos.sort((a, b) => a[1] - b[1]).forEach((p, k) => o += koeSVG(p[0], p[1], p[2], k % 3 === 0));
  return o;
}
function mensenSVG() {
  const hier = s.familie.filter(p => !p.weg);
  return hier.map((p, k) => persoonSVG(p, 1015 + k * 78, 545 + (k % 2) * 14, 1.15, true)).join('');
}
function weerSVG(w) {
  if (w == null) return '';
  if (w === 0) return `<g class="weer"><circle cx="1300" cy="90" r="46" fill="#f8d65a" stroke="${INK}" stroke-width="2.4"/></g>`;
  if (w === 1) return `<g class="weer"><rect x="-400" y="-300" width="2200" height="1300" fill="#f2b84a" opacity=".22"/><circle cx="1300" cy="90" r="60" fill="#f8d65a" stroke="${INK}" stroke-width="2.4"/>
    <path d="M120 760 l30 -10 l10 14 l26 -8 M520 700 l26 -8 l8 12 M300 820 l30 -6 l6 10" fill="none" stroke="#6b4a2a" stroke-width="3" opacity=".6"/></g>`;
  let dr = '';
  const n = w === 3 ? 90 : w === 4 ? 140 : 90;
  for (let i = 0; i < n; i++) {
    const x = (i * 137) % 1500 - 40, y = (i * 61) % 820;
    dr += w === 3 ? `<circle class="druppel" style="animation-delay:-${(i % 7) / 10}s" cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${INK}" stroke-width="1"/>`
      : `<path class="druppel" style="animation-delay:-${(i % 7) / 10}s" d="M${x} ${y} l-7 20" stroke="#3f6f9e" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>`;
  }
  return `<g class="weer"><rect x="-400" y="-300" width="2200" height="610" fill="#4a5a68" opacity="${w === 3 ? 0.4 : 0.3}"/>
    ${w === 4 ? '<path d="M-10 860 q240 -40 470 -10 q240 26 470 -6 v60 h-940z" fill="#6f9fcf" opacity=".6" stroke="#1d2a30" stroke-width="2"/>' : ''}
    <g>${dr}</g></g>`;
}
let vast = null;
function tekenScene(R) {
  if (!vast) vast = achtergrond();
  let velden = '';
  s.velden.forEach((v, i) => velden += vakSVG(i, v));
  let opbr = '';
  if (R) for (const r of R.velden) {
    if (r.euro == null && !r.ziek) continue;
    const h = vakHoeken(r.i), m = lerp(lerp(h[0], h[2], 0.5), lerp(h[1], h[3], 0.5), 0.5);
    const tekst = r.euro != null ? keuro(r.euro) : 'ziek';
    opbr += `<text class="opbrengst" x="${m[0].toFixed(0)}" y="${(m[1] - 6).toFixed(0)}" text-anchor="middle" font-size="24" fill="${r.factor < 0.65 ? '#c3303a' : '#1d4d2c'}" stroke="#fff" stroke-width="6" paint-order="stroke">${tekst}${r.ziek ? ' ⚠' : ''}</text>`;
  }
  const grond = beeldKlaar.has('aarde') ? `<defs><pattern id="grond-gr" width="145" height="100" patternUnits="userSpaceOnUse">${foto('aarde', 0, 0, 145, 100, 'preserveAspectRatio="none"')}</pattern></defs>` : '';
  const landschap = beeldKlaar.has('landschap') ? foto('landschap', -270, -350, 1940, 1660, 'preserveAspectRatio="none"') : '';
  $('scene').innerHTML = vast + landschap + grond + `<g pointer-events="none">${slotenSVG()}</g><g>${velden}</g>` + `<g filter="url(#ruw)" pointer-events="none">${erfSVG()}</g>` + `<g pointer-events="none">${koeienSVG()}</g><g>${mensenSVG()}</g>` + weerSVG(R ? R.weer : null) + `<g>${opbr}</g>`;
  if (R) R.velden.forEach(r => { if (r.factor != null && r.factor < 0.65) { const el = $('scene').querySelector(`.plant[data-i="${r.i}"]`); if (el) el.classList.add('mis'); } });
}

/* =====================================================================
   PANELEN
   ===================================================================== */
function icoonGewas(g) { return `<svg class="ico" viewBox="-30 -62 60 68" aria-hidden="true"><rect x="-30" y="-12" width="60" height="18" fill="${VELDKLEUR[g]}" opacity=".7"/>${plantSVG(g, 0, 0, 1)}</svg>`; }
const ICO = {
  robot: '<rect x="8" y="10" width="30" height="26" rx="4" fill="#cfd6da" stroke="#1d2a30" stroke-width="2"/><circle cx="18" cy="22" r="3" fill="#1d2a30"/><circle cx="28" cy="22" r="3" fill="#1d2a30"/><path d="M23 10 v-6" stroke="#1d2a30" stroke-width="2"/>',
  vloer: '<path d="M4 34 h40 M4 28 h40" stroke="#1d2a30" stroke-width="2"/><path d="M10 22 q6 -10 12 0 q6 -10 12 0" fill="none" stroke="#3f7d3a" stroke-width="2.5"/><text x="24" y="14" text-anchor="middle" font-size="10" font-weight="700" fill="#3f7d3a">NH3−</text>',
  stal: '<path d="M4 38 v-18 h40 v18z" fill="#d6dde1" stroke="#1d2a30" stroke-width="2"/><path d="M2 20 L24 6 L46 20z" fill="#8f9aa2" stroke="#1d2a30" stroke-width="2"/><text x="24" y="34" text-anchor="middle" font-size="11" font-weight="700">+40</text>',
  vergister: '<path d="M6 38 v-10 h36 v10z" fill="#9aa0a6" stroke="#1d2a30" stroke-width="2"/><path d="M6 28 q18 -26 36 0z" fill="#5f9b4f" stroke="#1d2a30" stroke-width="2"/>',
  zon: '<path d="M4 36 l8 -22 h32 l-8 22z" fill="#2f4f7a" stroke="#1d2a30" stroke-width="2"/><path d="M8 25 h32 M20 36 l8 -22" stroke="#9cc0e0" stroke-width="1.4"/>',
  beregening: '<circle cx="18" cy="24" r="12" fill="#d2452f" stroke="#1d2a30" stroke-width="2"/><path d="M30 20 q10 -10 14 4" fill="none" stroke="#4f86b8" stroke-width="2.5"/>',
  drainage: '<path d="M4 16 h40" stroke="#6b4a2a" stroke-width="6"/><path d="M6 30 h36" stroke="#cfd6da" stroke-width="5"/><path d="M42 30 q4 4 2 10" stroke="#4f86b8" stroke-width="2.5" fill="none"/>',
  precisie: '<rect x="8" y="16" width="26" height="16" rx="3" fill="#3f7d3a" stroke="#1d2a30" stroke-width="2"/><circle cx="14" cy="34" r="6" fill="#1d2a30"/><path d="M26 16 v-8" stroke="#1d2a30" stroke-width="2"/><circle cx="26" cy="7" r="3" fill="#d2452f"/>',
  loods: '<path d="M4 38 v-20 h40 v20z" fill="#e3e6e8" stroke="#1d2a30" stroke-width="2"/><path d="M2 18 L24 8 L46 18z" fill="#6f7a82" stroke="#1d2a30" stroke-width="2"/><text x="24" y="33" text-anchor="middle" font-size="10" fill="#2c5f93">❄</text>',
  verzekering: '<path d="M24 4 l14 6 v10 q0 12 -14 18 q-14 -6 -14 -18 v-10z" fill="#9ccbe0" stroke="#1d2a30" stroke-width="2"/><path d="M18 20 l5 5 l9 -10" fill="none" stroke="#1d2a30" stroke-width="2.5"/>',
  contract: '<path d="M10 4 h22 l8 8 v28 h-30z" fill="#fff" stroke="#1d2a30" stroke-width="2"/><path d="M15 18 h18 M15 24 h18 M15 30 h10" stroke="#1d2a30" stroke-width="1.5"/>',
  personeel: '<circle cx="24" cy="12" r="7" fill="#f1c9a5" stroke="#1d2a30" stroke-width="2"/><path d="M12 38 q0 -18 12 -18 q12 0 12 18z" fill="#d2452f" stroke="#1d2a30" stroke-width="2"/>',
  bank: '<path d="M6 18 L24 6 L42 18z" fill="#cfd6da" stroke="#1d2a30" stroke-width="2"/><path d="M10 20 v14 M18 20 v14 M30 20 v14 M38 20 v14 M6 36 h36" stroke="#1d2a30" stroke-width="2.5"/>',
  koe: '<g transform="translate(14 36) scale(.42)">' + '</g>'
};
function ico(id) { return `<svg class="ico" viewBox="0 0 48 44" aria-hidden="true">${beeldKlaar.has({ zon: 'panelen', precisie: 'tractor' }[id] || id) ? foto({ zon: 'panelen', precisie: 'tractor' }[id] || id, 1, 1, 46, 42) : ICO[id] || ''}</svg>`; }
const TABS = [['land', 'Land'], ['koeien', 'Koeien'], ['investeren', 'Investeren'], ['bank', 'Bank'], ['regels', 'Regels']];
function tekenTabs() {
  const nieuw = Object.values(s.regel).some(r => r.status === 'aangekondigd');
  $('tabs').innerHTML = TABS.map(([id, n]) => `<button role="tab" data-tab="${id}" aria-selected="${tab === id}">${n}${id === 'regels' && nieuw ? ' •' : ''}</button>`).join('');
}
function tekenWinkel() {
  const plan = fase === 'plan';
  let h = '';
  if (tab === 'land') {
    h += `<p class="notitie" style="margin:0">Kies een teelt en klik op een perceel (5 hectare). Let op de vruchtwisseling: aardappelen en uien niet te vaak op dezelfde plek.</p>`;
    for (const [id, g] of Object.entries(SC.gewassen)) {
      let pr;
      if (g.soort === 'akker') pr = id === 'poot' ? `€${Math.round(s.prijzen.poot)}/t` : id === 'ui' ? `€${Math.round(s.prijzen.ui)}/t` : `€${g.prijs}/t`;
      else if (g.soort === 'voer') pr = komma(g.voer) + ' koe/ha';
      else pr = '€1.800/ha';
      h += `<button class="item" data-gewas="${id}" aria-pressed="${sel === id}">${icoonGewas(id)}
        <span class="nm">${g.naam}<span class="tag ${g.soort === 'akker' ? 'verkoop' : 'voedsel'}">${g.soort === 'akker' ? 'verkopen' : g.soort === 'voer' ? 'voer' : 'natuur'}</span></span>
        <span class="pr">${pr}</span><span class="ui">${g.uitleg} Kosten: ${euro(g.kosten)} per hectare.</span></button>`;
    }
    h += `<button class="item" data-gewas="leeg" aria-pressed="${sel === 'leeg'}">${ico('drainage')}<span class="nm">Braak laten</span><span class="pr"></span><span class="ui">Niets telen: de bodem herstelt een beetje.</span></button>`;
    h += `<div class="rij"><button class="btn sec klein" data-actie="zelfde" ${!plan ? 'disabled' : ''}>Vruchtwisseling: schuif op</button><button class="btn sec klein" data-actie="leeg" ${!plan ? 'disabled' : ''}>Alles leeg</button></div>
      <p class="notitie" style="margin:0">"Schuif op" zet op elk perceel het volgende gewas: aardappel → tarwe → biet → ui → aardappel. Grasland en maïs blijven staan.</p>`;
  } else if (tab === 'koeien') {
    h += `<div class="item">${ico('stal')}<span class="nm">Melkkoeien</span><span class="pr"><span class="teller">${s.koeien}</span><span class="muted small"> / ${B.stal(s)}</span></span>
      <span class="ui">Een koe geeft ongeveer 9.500 kg melk per jaar. Melkprijs vorig jaar: €${komma(s.prijzen.melk, 2)} per kg.</span>
      <span class="acties"><button class="btn klein" data-koe="5" ${!plan ? 'disabled' : ''}>+5 koeien (${euro(5 * SC.koe.koop)})</button><button class="btn sec klein" data-koe="-5" ${!plan ? 'disabled' : ''}>−5 (${euro(5 * SC.koe.verkoop)})</button></span></div>`;
    const voerP = B.voer(s), mestP = B.mestProductie(s), mestR = B.mestRuimte(s), nh3 = B.uitstoot(s);
    const norm = B.regelActief(s, 'stikstof') ? 600 : (s.regel.stikstof && s.regel.stikstof.status === 'aangekondigd' ? 600 : null);
    h += `<div class="card"><div class="kengetal"><span>Voer van eigen land</span><span></span><b>${Math.round(voerP)} van ${s.koeien} koeien</b></div>
      <div class="notitie">${voerP < s.koeien ? `Tekort: je koopt voer bij voor ${Math.round(s.koeien - voerP)} koeien (€1.000 per koe).` : 'Genoeg voer. Wat over is, verkoop je.'}</div></div>`;
    h += `<div class="card"><div class="kengetal"><span>Mest</span><span></span><b>${mestP.toLocaleString('nl-NL')} m³</b></div>
      <div class="notitie">Op eigen land mag ${mestR.toLocaleString('nl-NL')} m³. ${mestP > mestR ? `Afvoeren kost €${B.mestPrijs(s)} per m³.` : ''}</div></div>`;
    h += `<div class="card"><div class="kengetal"><span>Stikstof (ammoniak)</span><span></span><b style="color:${norm && nh3 > norm ? 'var(--bad)' : 'inherit'}">${nh3} kg</b></div>
      <div class="notitie">${norm ? `Norm: ${norm} kg per jaar${B.regelActief(s, 'stikstof') ? '' : ' (komt eraan)'}.` : 'Nog geen norm voor jouw bedrijf.'} Minder uitstoot: minder koeien of een emissiearme stalvloer.</div></div>`;
  } else if (tab === 'investeren') {
    for (const [id, it] of Object.entries(SC.investeringen)) {
      const heb = s.bezit[id];
      h += `<button class="item${heb ? ' bezit' : ''}" data-inv="${id}" ${!plan || heb ? 'disabled' : ''}>${ico(id)}<span class="nm">${it.naam}</span>
        <span class="pr">${heb ? '✓' : keuro(it.prijs)}</span><span class="ui">${it.uitleg}</span></button>`;
    }
    h += `<p class="notitie" style="margin:0">Dit jaar:</p>`;
    const akkerHa = s.velden.filter(v => v.eigen && v.gewas && SC.gewassen[v.gewas].soort === 'akker').length * HA;
    h += `<button class="item" data-pj="verzekering" aria-pressed="${!!s.ditJaar.verzekering}" ${!plan ? 'disabled' : ''}>${ico('verzekering')}<span class="nm">${SC.perJaar.verzekering.naam}</span><span class="pr">${euro(akkerHa * 50)}</span><span class="ui">${SC.perJaar.verzekering.uitleg} (€50 per hectare akkerbouw)</span></button>`;
    h += `<button class="item" data-pj="contract" aria-pressed="${!!s.ditJaar.contract}" ${!plan ? 'disabled' : ''}>${ico('contract')}<span class="nm">${SC.perJaar.contract.naam}</span><span class="pr">€280/t</span><span class="ui">${SC.perJaar.contract.uitleg} De marktprijs was vorig jaar €${Math.round(s.prijzen.poot)} per ton.</span></button>`;
  } else if (tab === 'bank') {
    const bezit = B.bezitWaarde(s);
    h += `<div class="item">${ico('bank')}<span class="nm">Lening</span><span class="pr">${euro(s.schuld)}</span>
      <span class="ui">Rente ${komma(B.renteNu(s) * 100)}% per jaar: ${euro(s.schuld * B.renteNu(s))}. Je lost elk jaar 3% af. Je bezit is ${keuro(bezit)} waard (grond, gebouwen, koeien), dus je schuld is ${pct(s.schuld / bezit)} daarvan. Boven 60% leent de bank niets meer.</span>
      <span class="acties"><button class="btn klein" data-lening="100000" ${!plan ? 'disabled' : ''}>Leen €100.000</button><button class="btn klein" data-lening="250000" ${!plan ? 'disabled' : ''}>Leen €250.000</button>
      <button class="btn sec klein" data-aflos="100000" ${!plan || s.bank <= 0 ? 'disabled' : ''}>Los €100.000 af</button></span></div>
      <p class="notitie">Je mag ${euro(SC.kredietlimiet)} rood staan. Sta je verder rood aan het eind van het jaar, dan moet je grond verkopen. Heb je minder dan 6 percelen over, dan is het spel voorbij.</p>`;
  } else if (tab === 'regels') {
    const ids = Object.keys(s.regel);
    if (!ids.length) h += `<p class="notitie">Nog geen nieuwe regels aangekondigd. Die komen vanzelf: let op het nieuws aan het begin van elk jaar.</p>`;
    for (const id of ids) {
      const r = s.regel[id], R = SC.regels[id];
      const st = r.status === 'actief' ? 'geldt nu' : r.status === 'weg' ? 'geschrapt of afgelopen' : 'komt in jaar ' + r.ingang;
      h += `<div class="regel ${r.status === 'actief' ? 'actief' : r.status === 'weg' ? 'weg' : 'komt'}"><span class="st">${st}</span><b>${R.titel}</b><span class="small">${R.effect}</span></div>`;
    }
  }
  $('winkel').innerHTML = h;
}
function infoStandaard() {
  if (fase !== 'plan') return '';
  if (sel && SC.gewassen[sel]) return `<b>${SC.gewassen[sel].naam}</b><br>Klik op een perceel. Nog eens klikken maakt het leeg.`;
  if (sel === 'leeg') return '<b>Braak laten</b><br>Klik op een perceel om het leeg te laten.';
  return '';
}
function zetInfo(h) { $('info').innerHTML = h || infoStandaard(); }
function tekenStats() {
  const v = bevroren || s;
  $('stats').innerHTML = `<span class="stat"><span>Jaar</span><b>${Math.min(v.jaar, SC.jaren)}</b><span>van ${SC.jaren}</span></span>
    <span class="stat${v.bank < 0 ? ' schuld' : ''}"><span>Bank</span><b>${euro(v.bank)}</b></span>
    <span class="stat"><span>Lening</span><b>${keuro(v.schuld)}</b></span>
    <span class="stat"><span>Land</span><b>${B.hectares(v)} ha</b></span>`;
}
function tekenFamilie() {
  const plan = fase === 'plan';
  let h = '';
  for (const p of s.familie) {
    const opties = B.taakOpties(p);
    const f = B.fte(p, s);
    h += `<div class="persoon${p.weg ? ' weg' : ''}">${persoonIcoon(p)}
      <div class="kop"><span class="naam">${esc(p.naam)}</span><span class="lft">${p.leeftijd} jaar</span></div>
      <div class="lft">${p.weg ? 'dit jaar in Nieuw-Zeeland' : B.TAKEN[p.taak] + (f ? ' · ' + komma(f) + ' fte' : '')}${p.has ? ' · HAS' : ''}</div>
      ${p.kind ? `<div class="gez" title="Hoe graag wil ${esc(p.naam)} de boerderij later overnemen?"><span>wil boer worden</span><div class="balk ${p.motivatie < 40 ? 'zlaag' : p.motivatie < 60 ? 'laag' : ''}"><i style="width:${p.motivatie}%"></i></div><b>${p.motivatie}</b></div>` : '<div></div>'}
      <div class="taken">${p.weg ? '' : opties.map(t => `<button data-taak="${t}" data-p="${p.id}" aria-pressed="${p.taak === t}" ${!plan ? 'disabled' : ''}>${{ boer: 'Boerderij', school: p.leeftijd >= 18 ? 'Studie' : 'School', buiten: 'Baan buiten', rust: 'Pensioen' }[t]}</button>`).join('')}</div></div>`;
  }
  $('familie').innerHTML = h;
  $('famTitel').textContent = 'Gezin ' + SC.familienaam;
  $('famSub').textContent = '';
}
function tekenJaarkaart() {
  const nodig = B.werkNodig(s), fam = B.werkFamilie(s), pers = s.ditJaar.personeel || 0;
  const druk = nodig / Math.max(0.1, fam + pers);
  let h = `<div class="meter"><div class="txt"><b>Werkdruk</b><span>${komma(nodig)} fte werk / ${komma(fam + pers)} fte</span></div>
    <div class="bar${druk > 1 ? ' over' : ''}"><i style="width:${Math.min(100, druk * 100)}%"></i></div></div>
    <div class="rij" style="margin-top:6px;justify-content:space-between"><span class="small">Personeel inhuren</span>
    <span class="stepper"><button data-pers="-0.5" ${!plan() ? 'disabled' : ''} aria-label="minder personeel">−</button><span>${komma(pers)} fte</span><button data-pers="0.5" ${!plan() ? 'disabled' : ''} aria-label="meer personeel">+</button></span></div>
    <div class="notitie">${euro(SC.loonFte)} per fte per jaar.${druk > 1.05 ? ' <b style="color:var(--bad)">Te veel werk: je haalt minder oogst en melk, en de kinderen haken af.</b>' : ''}</div>`;
  const nat = B.natuurPunten(s), niv = B.ecoNiveau(nat);
  h += `<div class="kengetal" style="margin-top:8px"><span>Natuurpunten</span><span></span><b>${nat} (${niv})</b></div>`;
  const leeg = s.velden.filter(v => v.eigen && !v.zon && !v.gewas).length;
  if (leeg) h += `<div class="small muted">${leeg} perceel${leeg > 1 ? 'en' : ''} nog leeg.</div>`;
  $('jaarkaart').innerHTML = h;
  $('knopStart').disabled = !plan();
}
function plan() { return fase === 'plan'; }
function alles() { tekenStats(); tekenTabs(); tekenWinkel(); tekenFamilie(); tekenJaarkaart(); if (plan()) tekenScene(null); zetInfo(); }
let toastT;
function toast(t) { const el = $('toast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 3000); }
function doe(f) { if (f) toast(f); else bewaar(); alles(); }

/* =====================================================================
   VENSTERS
   ===================================================================== */
function open(html, smal) { const b = $('blad'); b.className = 'blad schrift' + (smal ? ' smal' : ''); b.innerHTML = html; $('venster').hidden = false; b.scrollTop = 0; const f = b.querySelector('[data-focus]') || b.querySelector('button'); if (f) f.focus(); }
function sluit() { $('venster').hidden = true; }
function startScherm() {
  const bew = laad();
  open(`<h1>${SC.naam}: ${SC.ondertitel}</h1>
    <p class="hand">Kun jij het bedrijf 25 jaar overeind houden, en is er dan een opvolger?</p>
    <p>Jij bent het gezin ${SC.familienaam}, met een gemengd bedrijf op ${SC.plaats}. Je hebt 60 hectare klei en ${SC.startKoeien} melkkoeien. Het weer, de prijzen op de wereldmarkt en de regels uit Den Haag en Brussel kun je niet zelf bepalen. Wat je wel kiest: wat je teelt, waarin je investeert, hoeveel je leent en wie er meewerkt.</p>
    <div class="stappen">
      <div class="stap"><span class="num">1</span><span><b>Kies je teelten.</b> Akkerbouw levert geld op, grasland en maïs zijn voer voor de koeien. Met "Vruchtwisseling: schuif op" ben je snel klaar.</span></div>
      <div class="stap"><span class="num">2</span><span><b>Regel het werk en het geld.</b> Wie werkt er mee, huur je personeel in, investeer je, leen je bij de bank?</span></div>
      <div class="stap"><span class="num">3</span><span><b>Start het seizoen.</b> Dan zie je het weer, de oogst, de melkprijs en wat je overhoudt.</span></div>
    </div>
    <p class="muted small">Let op het nieuws: nieuwe regels worden meestal een paar jaar van tevoren aangekondigd (tab Regels).</p>
    <div class="knoppen">${bew ? `<button class="btn sec" id="kNieuw">Nieuw spel</button><button class="btn" id="kVerder" data-focus>Verder spelen (jaar ${bew.jaar})</button>` : `<button class="btn" id="kNieuw" data-focus>Begin</button>`}</div>
    <p class="credits">Deel 2 van Boerenlab. Deel 1 is "Boer in de Sahel", geïnspireerd op <i>3rd World Farmer</i> (© 3rd World Farmer Team). Gemaakt door Jan Tiemen Reinders. De bedragen zijn afgerond en vereenvoudigd.</p>`);
  $('kNieuw').onclick = () => { wis(); nieuw(); sluit(); alles(); };
  if (bew) $('kVerder').onclick = () => { s = bew; fase = 'plan'; sluit(); alles(); toonNieuws(); };
}
function uitlegScherm() {
  open(`<button class="btn sec klein sluit" data-sluit>Sluiten</button><h1>Hoe werkt het?</h1><div class="verslag">
    <div class="card"><h3>Percelen</h3><p>Je hebt 12 percelen van 5 hectare. Akkerbouw (tarwe, bieten, pootaardappelen, uien) verkoop je. Grasland en snijmaïs zijn voer voor je koeien. Een bloemrand levert subsidie en natuurpunten op.</p></div>
    <div class="card"><h3>Vruchtwisseling</h3><p>Zet je te vaak aardappelen of uien op hetzelfde perceel, dan krijg je ziektes en aaltjes in de grond (30% minder oogst). Tarwe is een rustgewas.</p></div>
    <div class="card"><h3>Koeien</h3><p>Melk is je vaste inkomen, maar de melkprijs schommelt. Koeien hebben voer nodig (eigen land of bijkopen), maken mest (afvoeren kost geld) en stoten ammoniak uit (stikstof).</p></div>
    <div class="card"><h3>Geld</h3><p>Je hebt een grote lening. Elk jaar betaal je rente en los je een deel af. Daarnaast heb je vaste kosten en huishoudgeld nodig. Investeren kost nu veel, maar levert later op.</p></div>
    <div class="card"><h3>Regels</h3><p>Regels uit Den Haag en Brussel worden aangekondigd en gaan een paar jaar later in. Bereid je voor, of wacht af: soms schrapt een nieuw kabinet een regel weer.</p></div>
    <div class="card"><h3>Opvolging</h3><p>Ruben en Lotte bepalen of de boerderij in de familie blijft. Als ze meewerken, een goede opleiding hebben en het niet te zwaar is, willen ze het eerder overnemen.</p></div>
  </div><div class="knoppen"><button class="btn" data-sluit data-focus>Verder spelen</button></div>`);
}
function weetjesScherm() {
  open(`<button class="btn sec klein sluit" data-sluit>Sluiten</button><h1>Weetjes</h1><div class="verslag">
    <div class="card"><h3>Groninger klei</h3><p>Noord-Groningen heeft zware, vruchtbare zeeklei. Die grond is ontstaan door de zee, en de dorpen liggen op wierden: heuvels die mensen opwierpen tegen het water.</p></div>
    <div class="card"><h3>Pootaardappelen</h3><p>Nederland is wereldwijd de grootste exporteur van pootaardappelen. Die worden in andere landen geplant om er weer aardappelen van te telen.</p></div>
    <div class="card"><h3>Kop-hals-romp</h3><p>De typische Groninger boerderij: een woonhuis (kop), een smal tussenstuk (hals) en een enorme schuur (romp) onder één groot dak.</p></div>
    <div class="card"><h3>Stikstof</h3><p>Koeien en kunstmest geven ammoniak af. Dat komt als stikstof in de natuur terecht, en dan groeien brandnetels en gras ten koste van zeldzame planten. Daarom zijn er regels bij Natura 2000-gebieden.</p></div>
    <div class="card"><h3>EU-subsidie</h3><p>Boeren in de EU krijgen subsidie uit het GLB, het Gemeenschappelijk Landbouwbeleid. Steeds meer van dat geld is alleen voor boeren die iets doen voor natuur, water of klimaat.</p></div>
    <div class="card"><h3>Coöperaties</h3><p>Suiker Unie en Avebe (zetmeel) zijn coöperaties van boeren, net als FrieslandCampina voor melk. De boeren zijn samen de eigenaar van de fabriek.</p></div>
  </div><div class="knoppen"><button class="btn" data-sluit data-focus>Verder spelen</button></div>`);
}

/* nieuws over regels, daarna eventueel een keuze */
function toonNieuws() {
  const n = (s.nieuws || []).filter(x => !x.gezien);
  if (!n.length) return toonKeuze();
  const items = n.map(x => {
    const R = SC.regels[x.id], r = s.regel[x.id];
    x.gezien = true;
    if (x.soort === 'komt') return `<div class="nieuws"><b>Aangekondigd: ${R.titel}</b><br>${R.aankondiging}<br><span class="small"><b>Vanaf jaar ${r.ingang}:</b> ${R.effect}</span></div>`;
    if (x.soort === 'nu') return `<div class="nieuws" style="border-color:var(--bad)"><b>Vanaf nu: ${R.titel}</b><br>${R.effect}</div>`;
    return `<div class="nieuws" style="border-color:var(--green)"><b>Afgelopen: ${R.titel}</b><br>Deze regel geldt niet meer.</div>`;
  }).join('');
  open(`<p class="hand" style="margin:0">Jaar ${s.jaar} · nieuws uit Den Haag en Brussel</p><h1>Nieuwe regels</h1>${items}
    <div class="knoppen"><button class="btn" id="kOk" data-focus>Begrepen</button></div>`, true);
  $('kOk').onclick = () => { bewaar(); sluit(); alles(); toonKeuze(); };
}
function toonKeuze() {
  if (!s.keuze) return;
  const k = B.KEUZES.find(x => x.id === s.keuze.id);
  const p = s.keuze.persoon != null ? s.familie[s.keuze.persoon] : null;
  open(`<p class="hand" style="margin:0">Jaar ${s.jaar} · een beslissing</p><h1>${k.titel}</h1><p class="keuzetekst">${k.tekst.replace('{naam}', p ? esc(p.naam) : '')}</p>
    <div class="knoppen"><button class="btn sec" id="kNee">${k.nee}</button><button class="btn" id="kJa">${k.ja}</button></div>`, true);
  $('kJa').onclick = () => { B.beslis(s, true); if (s.klaar) { eind(); return; } bewaar(); sluit(); alles(); };
  $('kNee').onclick = () => { B.beslis(s, false); bewaar(); sluit(); alles(); };
}

/* ---------- seizoen ---------- */
function startSeizoen() {
  if (!plan()) return;
  if (!s.velden.some(v => v.eigen && v.gewas)) { toast('Je hebt nog niets ingezaaid. Kies links een teelt, of klik op "Vruchtwisseling: schuif op".'); return; }
  fase = 'groei';
  bevroren = { jaar: s.jaar, bank: s.bank, schuld: s.schuld, velden: s.velden.map(v => ({ eigen: v.eigen })) };
  const R = B.oogstJaar(s);
  alles(); tekenScene(R);
  const svg = $('scene');
  requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add('groeit')));
  setTimeout(() => { svg.classList.remove('groeit'); svg.classList.add('geoogst'); }, 1700);
  setTimeout(() => { fase = 'verslag'; bevroren = null; tekenStats(); verslag(R); }, 3300);
}
function rg(t, n) { return `<tr><td>${esc(t)}</td><td class="n ${n >= 0 ? 'plus' : 'min'}">${n >= 0 ? '+' : ''}${euro(n)}</td></tr>`; }
function weerIcoon(w) {
  const zon = '<circle cx="20" cy="18" r="9" fill="#f8d65a" stroke="#1d2a30" stroke-width="2"/>';
  const wolk = f => `<path d="M8 30 q-6 0 -6 -6 q0 -6 7 -6 q2 -8 11 -7 q7 -6 14 1 q8 0 8 8 q0 10 -8 10z" fill="${f || '#e9eef2'}" stroke="#1d2a30" stroke-width="2"/>`;
  const dr = n => Array.from({ length: n }, (_, i) => `<path d="M${10 + i * 7} 36 l-2 6" stroke="#2c5f93" stroke-width="2.4" stroke-linecap="round"/>`).join('');
  const inh = w === 0 ? '<g transform="translate(-6 -2)">' + zon + '</g><g transform="translate(8 6) scale(.7)">' + wolk() + '</g>' : w === 1 ? zon + '<path d="M6 40 l8 -3 l3 4 l8 -2" stroke="#6b4a2a" stroke-width="2" fill="none"/>' :
    w === 3 ? wolk('#9aa4ad') + '<g fill="#fff" stroke="#1d2a30" stroke-width="1"><circle cx="12" cy="39" r="2.6"/><circle cx="22" cy="41" r="2.6"/><circle cx="32" cy="39" r="2.6"/></g>' : wolk(w === 4 ? '#9aa4ad' : null) + dr(w === 4 ? 5 : 3);
  return `<svg width="54" height="54" viewBox="0 0 46 46" aria-hidden="true">${inh}</svg>`;
}
function verslag(R) {
  let akker = '';
  for (const [id, t] of Object.entries(R.gewassen)) {
    const g = SC.gewassen[id];
    if (g.soort === 'voer') akker += `<tr><td>${g.naam}</td><td class="n">${t.percelen * HA} ha</td><td class="n">voer voor ${t.voer} koeien</td><td class="n min">−${keuro(t.kosten)}</td></tr>`;
    else if (g.soort === 'natuur') akker += `<tr><td>${g.naam}</td><td class="n">${t.percelen * HA} ha</td><td class="n">subsidie</td><td class="n">${keuro(t.euro - t.kosten)}</td></tr>`;
    else akker += `<tr><td>${g.naam}</td><td class="n">${t.percelen * HA} ha</td><td class="n">${t.ton.toLocaleString('nl-NL')} t</td><td class="n ${t.euro - t.kosten >= 0 ? 'plus' : 'min'}">${keuro(t.euro - t.kosten)}</td></tr>`;
  }
  const ziek = R.velden.filter(v => v.ziek).length;
  const geld = R.geld.map(g => rg(g[0], g[1])).join('') + `<tr class="som"><td>Over op de bank (na aflossing)</td><td class="n ${R.saldo >= 0 ? 'plus' : 'min'}">${R.saldo >= 0 ? '+' : ''}${euro(R.saldo)}</td></tr>`;
  const regels = Object.entries(s.regel).filter(([k, r]) => r.status !== 'weg').map(([k, r]) => `<li>${SC.regels[k].titel}: <b>${r.status === 'actief' ? 'geldt nu' : 'vanaf jaar ' + r.ingang}</b></li>`).join('');
  const kinderen = s.familie.filter(p => p.kind).map(p => `<tr><td>${esc(p.naam)}</td><td class="n">wil boer worden: <b>${p.motivatie}</b></td></tr>`).join('');
  const tip = kiesTip(R);
  open(`<p class="hand" style="margin:0">Jaarverslag</p><h1>Jaar ${R.jaar}: ${R.resultaat >= 0 ? 'winst ' + euro(R.resultaat) : 'verlies ' + euro(-R.resultaat)}</h1>
    <div class="verslag">
      <div class="card"><h3>Weer</h3><div class="regenmeter">${weerIcoon(R.weer)}<div><b style="font-size:1.3rem">${SC.weer.namen[R.weer]}</b><br><span class="muted small">${['Prima groeiweer.', 'Weinig regen in het voorjaar: minder groei' + (s.bezit.beregening ? ', maar je kon beregenen.' : '.'), 'Een natte herfst: rooien ging moeizaam en een deel bleef in de grond.', 'Een hagelbui sloeg gewassen kapot.', 'Veel te veel regen: water bleef op het land staan.'][R.weer]}</span></div></div></div>
      <div class="card"><h3>${esc(R.gebeurtenis.titel)}</h3><p style="margin:.3em 0 0">${esc(R.gebeurtenis.tekst)}</p>${R.meldingen.map(m => `<p class="small" style="margin:.4em 0 0;color:var(--bad)">${esc(m)}</p>`).join('')}</div>
      <div class="card"><h3>Akkers</h3><table class="t"><tr><th>teelt</th><th class="n">opp.</th><th class="n">oogst</th><th class="n">saldo</th></tr>${akker}</table>
        ${ziek ? `<p class="small" style="color:var(--bad)">Op ${ziek} perceel${ziek > 1 ? 'en' : ''} ging het mis door te nauwe vruchtwisseling.</p>` : ''}
        ${R.werk.factor < 0.99 ? `<p class="small" style="color:var(--bad)">Te veel werk voor te weinig mensen: ${Math.round((1 - R.werk.factor) * 100)}% minder oogst en melk.</p>` : ''}
        <p class="small muted" style="margin:.3em 0 0">Prijzen: pootaardappelen €${Math.round(R.prijzen.poot)}/t${s.ditJaar.contract ? ' (contract)' : ''} · uien €${Math.round(R.prijzen.ui)}/t</p></div>
      <div class="card"><h3>Koeien</h3><p style="margin:0">${R.koeien.eind} koeien${R.koeien.dood ? ` (${R.koeien.dood} dood door blauwtong)` : ''} gaven ${R.koeien.melk.toLocaleString('nl-NL')} kg melk. Melkprijs: €${komma(R.koeien.prijs, 2)} per kg.</p>
        <p class="small" style="margin:.4em 0 0">Voer van eigen land: genoeg voor ${R.voer.productie} van de ${R.voer.nodig} koeien.</p>
        <p class="small" style="margin:.3em 0 0">Mest: ${R.mest.productie.toLocaleString('nl-NL')} m³, ruimte op eigen land ${R.mest.ruimte.toLocaleString('nl-NL')} m³.</p>
        <p class="small" style="margin:.3em 0 0">Ammoniak: ${R.stikstof.uitstoot} kg${R.stikstof.norm ? ` (norm ${R.stikstof.norm} kg)` : ''}. Natuurpunten: ${R.natuur.punten} (${R.natuur.niveau}).</p></div>
      <div class="card" style="grid-column:1/-1"><h3>Geld</h3><table class="t">${geld}</table>
        <p class="small muted" style="margin:.4em 0 0">Bank nu: ${euro(R.bank)} · lening: ${euro(R.schuld)}</p></div>
      <div class="card"><h3>Gezin</h3><table class="t">${kinderen}</table><p class="small muted" style="margin:.4em 0 0">Werkdruk: ${pct(R.werkdruk)}</p></div>
      ${regels ? `<div class="card"><h3>Regels</h3><ul style="margin:.3em 0 0;padding-left:1.1em">${regels}</ul></div>` : ''}
    </div>
    ${tip ? `<div class="weetje" style="margin-top:12px"><b>Tip:</b> ${tip}</div>` : ''}
    <div class="knoppen"><button class="btn" id="kVerder" data-focus>${R.jaar >= SC.jaren ? 'Bekijk de uitslag' : 'Verder naar jaar ' + (R.jaar + 1)}</button></div>`);
  $('kVerder').onclick = naVerslag;
}
function kiesTip(R) {
  if (R.velden.some(v => v.ziek)) return 'gebruik "Vruchtwisseling: schuif op" om aardappelen en uien niet te vaak op dezelfde plek te zetten.';
  if (R.stikstof.norm && R.stikstof.uitstoot > R.stikstof.norm) return 'je zit boven de stikstofnorm. Een emissiearme stalvloer of minder koeien voorkomt de boete.';
  if (s.regel.stikstof && s.regel.stikstof.status === 'aangekondigd' && B.uitstoot(s) > 600 && !s.bezit.vloer) return 'de stikstofnorm komt eraan en je zit erboven. Bereid je voor (tab Koeien).';
  if (R.voer.productie < R.voer.nodig * 0.7) return 'je koopt veel voer bij. Meer grasland of maïs is goedkoper.';
  if (R.werk.factor < 0.95) return 'huur personeel in of investeer in melkrobots: te veel werk kost je oogst en melk.';
  if (R.weer === 1 && !s.bezit.beregening) return 'met beregening is een droog voorjaar minder erg.';
  if ((R.weer === 2 || R.weer === 4) && !s.bezit.drainage) return 'drainage helpt in natte jaren.';
  if (R.natuur.niveau === 'geen') return 'met bloemranden, grasland en tarwe haal je natuurpunten en krijg je eco-subsidie.';
  return '';
}
function naVerslag() {
  B.volgendJaar(s);
  const svg = $('scene'); svg.classList.remove('geoogst', 'groeit');
  fase = 'plan';
  if (s.klaar) { eind(); return; }
  bewaar(); sluit(); alles(); toonNieuws();
}
function grafiek() {
  const h = s.geschiedenis; if (!h.length) return '';
  const W = 640, H = 200, p = 44;
  const x = i => p + i * (W - p - 10) / Math.max(1, h.length - 1);
  const mx = Math.max(50000, ...h.map(d => d.resultaat)), mn = Math.min(-50000, ...h.map(d => d.resultaat));
  const y = v => H - 24 - (v - mn) / (mx - mn) * (H - 44);
  const staaf = h.map((d, i) => `<rect x="${(x(i) - 7).toFixed(1)}" y="${Math.min(y(0), y(d.resultaat)).toFixed(1)}" width="14" height="${Math.abs(y(d.resultaat) - y(0)).toFixed(1)}" fill="${d.resultaat >= 0 ? '#2f7d45' : '#c3303a'}"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;background:var(--card);border:2px solid var(--line);border-radius:12px;color:var(--ink)">
    <path d="M${p} ${y(0).toFixed(1)} H${W - 10}" stroke="currentColor" stroke-opacity=".4"/>${staaf}
    <text x="${p - 6}" y="${y(mx) + 4}" text-anchor="end" font-size="11" fill="currentColor">${keuro(mx)}</text>
    <text x="${p - 6}" y="${y(0) + 4}" text-anchor="end" font-size="11" fill="currentColor">€0</text>
    <text x="${p - 6}" y="${y(mn) + 4}" text-anchor="end" font-size="11" fill="currentColor">${keuro(mn)}</text>
    <text x="${p}" y="14" font-size="12" font-weight="700" fill="currentColor">winst of verlies per jaar</text></svg>`;
}
function eind() {
  const sc = B.score(s);
  const kop = { tijd: 'Na 25 jaar', bank: 'De bank stopt ermee', uitkoop: 'Je hebt het bedrijf verkocht aan de overheid' }[s.einde];
  const tekst = { tijd: sc.opvolger ? `${sc.opvolger.naam} neemt de boerderij over. Het bedrijf blijft in de familie.` : 'Geen van de kinderen wil de boerderij overnemen. Het bedrijf wordt verkocht.',
    bank: 'Je moest zoveel grond verkopen dat er geen bedrijf meer over is.',
    uitkoop: 'Je kreeg een flink bedrag. Het land wordt deels natuur, de stallen worden afgebroken.' }[s.einde];
  const uitslag = { scenario: 'groningen', jaren: s.geschiedenis.length, gemiddeld: sc.resultaat, slechtste: sc.slechtste, vermogen: sc.vermogen };
  bewaarUitslag(uitslag);
  const sahel = leesUitslag('sahel');
  const vgl = `<table class="vergelijk"><tr><th></th><th>Boer in Groningen</th><th>Boer in de Sahel</th></tr>
    <tr><td>Bezit aan het eind</td><td class="n">${keuro(sc.vermogen)}</td><td class="n">${sahel ? euro(sahel.bezit) : 'ongeveer €500 – €4.000'}</td></tr>
    <tr><td>Gemiddeld per jaar over</td><td class="n">${keuro(sc.resultaat)}</td><td class="n">${sahel ? euro(sahel.gemiddeld) : 'ongeveer €50 – €150'}</td></tr>
    <tr><td>Slechtste jaar</td><td class="n">${keuro(sc.slechtste)}</td><td class="n">${sahel ? euro(sahel.slechtste) : 'honger en schulden'}</td></tr>
    <tr><td>Vangnet bij een slecht jaar</td><td>bank, verzekering, EU-subsidie</td><td>vee verkopen, familie, lenen bij de handelaar</td></tr></table>
    <p class="small muted">${sahel ? 'De Sahel-cijfers komen uit jouw laatste spel van Boer in de Sahel.' : 'Speel ook Boer in de Sahel; dan staan hier jouw eigen cijfers.'}</p>`;
  open(`<p class="hand" style="margin:0">${s.einde === 'tijd' ? 'Einde van het spel' : 'Na ' + s.geschiedenis.length + ' jaar'}</p><h1>${kop}</h1><p>${tekst}</p>
    <div class="score">
      <div>Vermogen<b>${keuro(sc.vermogen)}</b><span class="small muted">bezit min lening</span></div>
      <div>Gemiddeld per jaar<b>${keuro(sc.resultaat)}</b><span class="small muted">winst of verlies</span></div>
      <div>Opvolger<b>${sc.opvolger ? esc(sc.opvolger.naam) : 'geen'}</b><span class="small muted">blijft het in de familie?</span></div>
      <div>Natuurpunten<b>${sc.natuur}</b><span class="small muted">gemiddeld</span></div>
      <div>Ammoniak<b>${sc.nh3} kg</b><span class="small muted">uitstoot per jaar aan het eind</span></div>
      <div>Werkdruk<b>${sc.druk}%</b><span class="small muted">gemiddeld</span></div>
    </div>${grafiek()}
    <h3 style="margin-top:14px">Vergelijk met de Sahel</h3>${vgl}
    <div class="weetje" style="margin-top:12px"><b>Denk na:</b> beide boeren hebben last van het weer en de wereldmarkt. Waarom kan de ene boer een slecht jaar veel beter opvangen dan de andere?</div>
    <div class="knoppen"><button class="btn" id="kOpnieuw" data-focus>Nog een keer spelen</button></div>`);
  wis();
  $('kOpnieuw').onclick = () => { nieuw(); sluit(); alles(); };
}

/* =====================================================================
   BEDIENING
   ===================================================================== */
const VOLGORDE = { poot: 'tarwe', tarwe: 'biet', biet: 'ui', ui: 'poot', gras: 'gras', mais: 'mais', bloem: 'bloem', braak: 'tarwe' };
function schuifOp() { s.velden.forEach((v, i) => { if (v.eigen && !v.zon) { const vorig = v.vorig[v.vorig.length - 1] || 'braak'; B.plant(s, i, VOLGORDE[vorig] || 'tarwe'); } }); }
function nieuw() { s = B.nieuwSpel(); schuifOp(); fase = 'plan'; bewaar(); }
document.addEventListener('click', e => {
  const t = e.target.closest('button, .akker, .figuur, [data-sluit]');
  if (!t) return;
  if (t.matches('[data-sluit]')) { sluit(); return; }
  if (t.classList.contains('akker')) {
    if (!plan()) return;
    const i = +t.dataset.i, v = s.velden[i];
    const g = sel === 'leeg' || v.gewas === sel ? null : sel;
    const f = B.plant(s, i, g);
    if (!f && g) { const w = B.wisselWaarschuwing(s, i, g); if (w) toast(w); }
    return doe(f);
  }
  if (t.classList.contains('figuur')) { const p = s.familie[+t.dataset.p]; zetInfo(`<b>${esc(p.naam)}</b>, ${p.leeftijd} jaar<br>${B.TAKEN[p.taak]}${p.kind ? ' · wil boer worden: ' + p.motivatie : ''}`); return; }
  const d = t.dataset;
  if (d.tab) { tab = d.tab; tekenTabs(); tekenWinkel(); return; }
  if (d.gewas) { sel = d.gewas; tekenWinkel(); zetInfo(); return; }
  if (d.koe) { const n = +d.koe; return doe(n > 0 ? B.koopKoe(s, n) : B.verkoopKoe(s, -n)); }
  if (d.inv) { const f = B.investeer(s, d.inv); if (!f) toast(SC.investeringen[d.inv].naam + ': besteld!'); return doe(f); }
  if (d.pj) return doe(B.zetPerJaar(s, d.pj, !s.ditJaar[d.pj]));
  if (d.lening) { const f = B.lening(s, +d.lening); if (!f) toast('De bank leent je ' + euro(+d.lening) + '.'); return doe(f); }
  if (d.aflos) return doe(B.aflossen(s, +d.aflos));
  if (d.taak) return doe(B.zetTaak(s, +d.p, d.taak));
  if (d.pers) return doe(B.zetPersoneel(s, (s.ditJaar.personeel || 0) + +d.pers));
  if (d.actie === 'zelfde') { schuifOp(); bewaar(); alles(); return; }
  if (d.actie === 'leeg') { s.velden.forEach((v, i) => { if (v.eigen && !v.zon) B.plant(s, i, null); }); bewaar(); alles(); return; }
});
$('scene').addEventListener('mouseover', e => {
  const a = e.target.closest('.akker'); if (!a || !plan()) return;
  const v = s.velden[+a.dataset.i];
  if (!v.eigen || v.zon) { zetInfo(`<b>Perceel ${+a.dataset.i + 1}</b><br>${v.zon ? 'Zonnepark' : v.verkocht ? 'Verkocht' : 'Land van de buurman'}`); return; }
  const vorig = v.vorig.map(x => (SC.gewassen[x] || { naam: 'braak' }).naam).join(' → ');
  zetInfo(`<b>Perceel ${+a.dataset.i + 1}</b> (5 ha) · bodem ${pct(v.bodem)}<br>${v.gewas ? SC.gewassen[v.gewas].naam : 'Leeg'}<br><span class="small">Vorige jaren: ${vorig || '-'}</span>`);
});
$('scene').addEventListener('mouseleave', () => zetInfo());
$('knopStart').onclick = startSeizoen;
$('knopUitleg').onclick = uitlegScherm;
$('knopWeetjes').onclick = weetjesScherm;
$('knopNieuw').onclick = () => { if (plan()) startScherm(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('venster').hidden && $('blad').querySelector('[data-sluit]')) sluit(); });

s = laad(); if (!s) { s = B.nieuwSpel(); schuifOp(); }
alles();
startScherm();
['landschap', 'aarde', ...Object.keys(gewasMaten), 'koe', 'tractor',
  'huis', 'huis-zon', 'stal', 'stal-groot', 'vergister', 'loods', 'beregening', 'camping',
  'silo', 'windmolen', 'panelen', 'robot',
  ...[0, 1, 2, 3].flatMap(i => ['figuur-' + i, 'portret-' + i])
].forEach(ladenBeeld);
window.__boer = { get s() { return s; }, B, alles };
})();
