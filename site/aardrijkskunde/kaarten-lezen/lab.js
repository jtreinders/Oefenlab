import { BREED, hoogte, afstand, doorsnede, hoogtelijnen, snijpunten, kaartNaarKm } from './model.js';
import { GEBIEDEN, ZOOM, UITLEG, ZOOMVRAGEN } from './inhoud.js';
import { HULP as STAPHULP } from './uitleghulp.js';

const $ = s => document.querySelector(s), APP = 'kaartenlezen_';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + k, JSON.stringify(v)); } catch (e) { } };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), kies = l => l[rnd(0, l.length - 1)];
const hussel = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = rnd(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const nl = (x, d = 1) => x.toLocaleString('nl-NL', { minimumFractionDigits: 0, maximumFractionDigits: d }).replace(/\./g, '\u00a0');
const schaalTekst = s => '1 : ' + String(s).replace(/\B(?=(\d{3})+$)/g, '\u00a0');

/* ---------- beeld ---------- */
const doek = $('#doek'), c = doek.getContext('2d'), beelden = {}, lijnCache = {};
function beeld(naam) {
  if (!beelden[naam]) { const i = new Image(); i.onload = () => teken(); i.src = `kaart/${naam}.webp`; beelden[naam] = i; }
  return beelden[naam];
}
let B = {};          // huidige toestand van het beeld
const px = m => m / BREED * 1000;
function toon(nieuw) { B = nieuw; teken(); grepen(); }
function label(t, x, y, kleur = '#fff', rand = '#1d211c', straal = 25) {
  c.beginPath(); c.arc(x, y, straal, 0, 7); c.fillStyle = kleur; c.fill(); c.lineWidth = 4; c.strokeStyle = rand; c.stroke();
  c.fillStyle = rand; c.font = `700 ${straal * 1.2}px "Atkinson Hyperlegible",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, x, y + 2);
}
function teken() {
  c.clearRect(0, 0, 1000, 1000);
  const im = beeld(B.zoom != null ? 'zoom-' + B.zoom : `${B.g}-${B.laag || 'kaart'}`);
  if (im.complete && im.naturalWidth) { c.globalAlpha = B.zoom != null || B.laag === 'foto' ? 1 : .8; c.drawImage(im, 0, 0, 1000, 1000); c.globalAlpha = 1; }
  if (B.zoom != null) return;
  if (B.lijnen) tekenLijnen();
  // schaalstok
  c.fillStyle = '#ffffffe0'; c.fillRect(14, 938, 366, 50); c.fillStyle = '#1d211c'; c.fillRect(26, 974, px(1000), 6); c.font = '700 26px "Atkinson Hyperlegible",sans-serif'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText('1 kilometer', 26, 966);
  for (const l of B.streep || []) {
    c.lineCap = 'round'; for (const [w, k] of [[13, '#fff'], [7, l.kleur || '#a3123a']]) { c.beginPath(); c.moveTo(px(l.A[0]), px(l.A[1])); c.lineTo(px(l.B[0]), px(l.B[1])); c.lineWidth = w; c.strokeStyle = k; c.stroke(); }
    if (l.naam) label(l.naam, px((l.A[0] + l.B[0]) / 2) + (l.dx ?? 34), px((l.A[1] + l.B[1]) / 2) - 34, '#fff', '#a3123a');
    if (l.letters) { label('A', px(l.A[0]), px(l.A[1]), '#fff', '#a3123a'); label('B', px(l.B[0]), px(l.B[1]), '#fff', '#a3123a'); }
  }
  for (const p of B.punt || []) label(p.naam, px(p.x), px(p.y), '#fff7c2', '#1d211c', p.r || 25);
}
function tekenLijnen() {
  const k = B.g + B.lijnen, L = lijnCache[k] ??= hoogtelijnen(B.g, B.lijnen), foto = B.laag === 'foto', bezet = [];
  for (const [halo, w] of [[true, 7], [false, 3]]) for (const [h, st] of L) {
    c.beginPath(); for (const [a, b] of st) { c.moveTo(px(a[0]), px(a[1])); c.lineTo(px(b[0]), px(b[1])); }
    c.lineWidth = w; c.strokeStyle = halo ? (foto ? '#0008' : '#fffb') : (foto ? '#ffe08a' : '#7a3b00'); c.stroke();
  }
  for (const [h, st] of L) for (let i = Math.floor(st.length / 3), n = 0; n < st.length; n += 3, i = (i + 3) % st.length) {
    const [a, b] = st[i], x = px((a[0] + b[0]) / 2), y = px((a[1] + b[1]) / 2);
    if (x < 45 || x > 955 || y < 35 || y > 920) continue;
    if (bezet.some(q => Math.hypot(q[0] - x, q[1] - y) < (q[2] === h ? 230 : 62))) continue;
    bezet.push([x, y, h]); let r = Math.atan2(b[1] - a[1], b[0] - a[0]); if (r > Math.PI / 2) r -= Math.PI; if (r < -Math.PI / 2) r += Math.PI;
    c.save(); c.translate(x, y); c.rotate(r); c.font = '700 25px "Atkinson Hyperlegible",sans-serif'; const br = c.measureText(h).width + 10;
    c.fillStyle = '#fffd'; c.fillRect(-br / 2, -14, br, 28); c.fillStyle = '#5f2e00'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(h, 0, 2); c.restore();
  }
}
/* doorsnede als grafiek */
function assen(p) { const hs = p.map(q => q.h), lo = Math.floor(Math.min(...hs) / 10) * 10; let hi = Math.ceil(Math.max(...hs) / 10) * 10; if (hi - lo < 20) hi = lo + 20; return [lo, hi]; }
function profielSvg(p, { as = assen(p), lijn = true, punten = [], loop = null, klein = false, naam = 'Doorsnede van A naar B' } = {}) {
  const W = 560, H = klein ? 130 : 190, l = 46, r = 14, t = 14, b = 30, L = p.at(-1).d, [lo, hi] = as;
  const X = d => l + d / L * (W - l - r), Y = h => t + (hi - h) / (hi - lo) * (H - t - b), st = hi - lo > 60 ? 20 : 10;
  let s = ''; for (let h = Math.ceil(lo / st) * st; h <= hi; h += st) s += `<line x1="${l}" x2="${W - r}" y1="${Y(h)}" y2="${Y(h)}" stroke="#c9d2df"/><text x="${l - 6}" y="${Y(h) + 5}" text-anchor="end">${h}</text>`;
  const pad = p.map((q, i) => (i ? 'L' : 'M') + X(q.d).toFixed(1) + ' ' + Y(q.h).toFixed(1)).join('');
  if (lijn) s += `<path d="${pad}L${X(L)} ${Y(lo)}L${l} ${Y(lo)}Z" fill="#e9dcb8"/><path d="${pad}" fill="none" stroke="#7a3b00" stroke-width="3"/>`;
  if (punten.length) { if (!lijn && punten.length > 1) s += `<polyline points="${punten.map(q => X(q.d) + ',' + Y(q.h)).join(' ')}" fill="none" stroke="#a3123a" stroke-width="3"/>`; s += punten.map(q => `<circle cx="${X(q.d)}" cy="${Y(q.h)}" r="6" fill="#fff" stroke="#a3123a" stroke-width="3"/>`).join(''); }
  if (loop != null) { const q = p[Math.round(loop * (p.length - 1))]; s += `<line x1="${X(q.d)}" x2="${X(q.d)}" y1="${t}" y2="${H - b}" stroke="#a3123a" stroke-dasharray="4 4"/><circle cx="${X(q.d)}" cy="${Y(q.h)}" r="7" fill="#a3123a"/>`; }
  s += `<text x="${l}" y="${H - 8}" font-weight="700">A</text><text x="${W - r}" y="${H - 8}" text-anchor="end" font-weight="700">B</text>` + (klein ? '' : `<text x="${W / 2}" y="${H - 8}" text-anchor="middle">${nl(L / 1000, 2)} km · hoogte in meters</text>`);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${naam}" font-family="Atkinson Hyperlegible,sans-serif" font-size="15" fill="#1d211c">${s}</svg>`;
}
const profiel = h => { $('#profiel').innerHTML = h || ''; };
function caption(f, t = '') { $('#caption').innerHTML = `<div class="f">${f}</div><div>${t}</div>`; }
const BRON = { kaart: 'Kaart: Kadaster, BRT (CC BY 4.0). ', foto: 'Luchtfoto 2024: Beeldmateriaal Nederland (CC BY 4.0). ' };
function bron() { $('#bron').textContent = B.zoom != null ? BRON.kaart : BRON[B.laag || 'kaart'] + (B.lijnen ? 'Hoogte: AHN (CC0), gladgemaakt.' : ''); }
function naamBeeld(t) { doek.setAttribute('aria-label', t); bron(); }

/* ---------- tabbladen ---------- */
const TABS = ['vrij', 'uitleg', 'oefen'];
let TAB = { '#uitleg': 'uitleg', '#oefenen': 'oefen' }[location.hash] || ({ uitleg: 'uitleg', oefen: 'oefen' })[new URLSearchParams(location.search).get('tab')] || 'vrij';
const tabs = [...document.querySelectorAll('nav.tabs button')];
function zetTab(t, focus) { stopSpeel(); TAB = t; render(); if (focus) tabs.find(b => b.dataset.tab === t).focus(); }
tabs.forEach(b => { b.onclick = () => zetTab(b.dataset.tab); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); zetTab(TABS[(TABS.indexOf(TAB) + d + 3) % 3], true); } }; });
function render() {
  tabs.forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === TAB)); b.tabIndex = b.dataset.tab === TAB ? 0 : -1; });
  $('#score').textContent = TAB === 'oefen' && R && !R.klaar ? `${R.goed} foutloos` : '';
  ({ vrij: renderVrij, uitleg: renderUitleg, oefen: renderOefen })[TAB]();
}

/* ---------- Vrij proberen ---------- */
const V = { deel: 'hoogte', g: 'posbank', laag: 'kaart', lijnen: 10, A: [...GEBIEDEN.posbank.A], B: [...GEBIEDEN.posbank.B], loop: 50, zoom: 1 };
function renderVrij() {
  const kop = `<div class="kop"><h2>Vrij proberen</h2><details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Sleep A en B over de kaart. De doorsnede verandert mee. Er is geen score.</p></div></details></div>
    <div class="seg" role="group" aria-label="Kies een proef"><button type="button" data-deel="hoogte" aria-pressed="${V.deel === 'hoogte'}">Hoogte en doorsnede</button><button type="button" data-deel="schaal" aria-pressed="${V.deel === 'schaal'}">Zoomen en schaal</button></div>`;
  if (V.deel === 'schaal') $('#left').innerHTML = `<section class="card">${kop}
    <p>Zoom in en uit op Amersfoort. Kijk wat er bijkomt en wat er verdwijnt.</p>
    <div class="veld"><label for="zoom">Zoomen</label><input type="range" id="zoom" min="0" max="3" step="1" value="${V.zoom}"><div class="small" style="display:flex;justify-content:space-between"><span>inzoomen</span><span>uitzoomen</span></div></div>
    <table class="telling"><tbody id="ztab"></tbody></table>
    <p class="hand">Zoek de binnenstad van Amersfoort op alle vier de kaarten.</p></section>`;
  else $('#left').innerHTML = `<section class="card">${kop}
    <div class="veld"><label for="gebied"><b>Kies een gebied</b></label><select id="gebied">${Object.entries(GEBIEDEN).map(([k, g]) => `<option value="${k}" ${k === V.g ? 'selected' : ''}>${g.naam}</option>`).join('')}</select><p class="small" id="gt"></p></div>
    <div class="actions"><div class="seg" role="group" aria-label="Ondergrond">${[['kaart', 'Kaart'], ['foto', 'Luchtfoto']].map(([k, t]) => `<button type="button" data-laag="${k}" aria-pressed="${V.laag === k}">${t}</button>`).join('')}</div></div>
    <div class="veld"><label for="stap">Hoogtelijnen</label><select id="stap">${[[0, 'geen'], [5, 'elke 5 meter'], [10, 'elke 10 meter'], [20, 'elke 20 meter']].map(([k, t]) => `<option value="${k}" ${k === V.lijnen ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="veld"><label for="loop">Loop van A naar B</label><input type="range" id="loop" min="0" max="100" value="${V.loop}"></div>
    <table class="telling"><tbody id="tab"></tbody></table>
    <div class="actions"><button type="button" class="btn sec" id="om">Wissel A en B</button><button type="button" class="btn sec" id="opnieuw">Opnieuw</button></div>
    <p class="hand">Probeer dit: leg de lijn zo neer dat de doorsnede bijna vlak is.</p></section>`;
  document.querySelectorAll('[data-deel]').forEach(b => b.onclick = () => { V.deel = b.dataset.deel; renderVrij(); document.querySelector(`[data-deel="${V.deel}"]`).focus(); });
  if (V.deel === 'schaal') { $('#zoom').oninput = e => { V.zoom = +e.target.value; vrijZoom(); }; return vrijZoom(); }
  const nieuw = () => { V.A = [...GEBIEDEN[V.g].A]; V.B = [...GEBIEDEN[V.g].B]; };
  $('#gebied').onchange = e => { V.g = e.target.value; nieuw(); vrijBeeld(); };
  document.querySelectorAll('[data-laag]').forEach(b => b.onclick = () => { V.laag = b.dataset.laag; document.querySelectorAll('[data-laag]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); vrijBeeld(); });
  $('#stap').onchange = e => { V.lijnen = +e.target.value; vrijBeeld(); };
  $('#loop').oninput = e => { V.loop = +e.target.value; vrijBeeld(); };
  $('#om').onclick = () => { [V.A, V.B] = [V.B, V.A]; vrijBeeld(); };
  $('#opnieuw').onclick = () => { nieuw(); V.loop = 50; $('#loop').value = 50; vrijBeeld(); };
  vrijBeeld();
}
function vrijZoom() {
  const z = ZOOM[V.zoom];
  toon({ zoom: V.zoom }); profiel(); naamBeeld(`Kaart van ${z.naam}, ${z.km} kilometer breed`);
  $('#zoom').setAttribute('aria-valuetext', `${z.km} kilometer breed`);
  $('#ztab').innerHTML = `<tr><th scope="row">Breedte van het gebied</th><td>${z.km} km</td></tr><tr><th scope="row">Schaal als je dit 10 cm breed afdrukt</th><td>${schaalTekst(z.schaal)}</td></tr><tr><th scope="row">1 cm op die afdruk is dan</th><td>${z.schaal >= 100000 ? nl(z.schaal / 100000) + ' km' : z.schaal / 100 + ' m'}</td></tr>`;
  caption('Je ziet ' + z.naam, `Schaal bij 10 cm breed: ${schaalTekst(z.schaal)}`);
}
function vrijBeeld() {
  const p = doorsnede(V.g, V.A, V.B), s = V.loop / 100, x = V.A[0] + s * (V.B[0] - V.A[0]), y = V.A[1] + s * (V.B[1] - V.A[1]), hs = p.map(q => q.h), L = afstand(V.A, V.B), h = hoogte(V.g, x, y);
  let steil = 0; const n = Math.max(1, Math.round(100 / (L / 120))); for (let i = n; i < p.length; i++) steil = Math.max(steil, Math.abs(p[i].h - p[i - n].h) / (p[i].d - p[i - n].d));
  toon({ g: V.g, laag: V.laag, lijnen: V.lijnen, streep: [{ A: V.A, B: V.B }], punt: [{ naam: '', x, y, r: 13 }], greep: true });
  profiel(profielSvg(p, { loop: s })); naamBeeld(`${V.laag === 'foto' ? 'Luchtfoto' : 'Kaart'} van ${GEBIEDEN[V.g].kort} met een lijn van A naar B`);
  $('#gt').textContent = GEBIEDEN[V.g].t;
  $('#tab').innerHTML = `<tr><th scope="row">Afstand van A naar B</th><td>${nl(L / 1000, 2)} km</td></tr><tr><th scope="row">Laagste en hoogste punt op de lijn</th><td>${Math.round(Math.min(...hs))} m en ${Math.round(Math.max(...hs))} m</td></tr><tr><th scope="row">Hoogte waar je nu loopt</th><td>${Math.round(h)} m</td></tr><tr><th scope="row">Steilste stuk</th><td>${Math.round(100 * steil)} m omhoog per 100 m</td></tr>`;
  $('#loop').setAttribute('aria-valuetext', `${nl(s * L / 1000, 2)} kilometer van A, hoogte ${Math.round(h)} meter`);
  caption('Doorsnede van A naar B', 'De hoogte is uitvergroot. In het echt zijn de hellingen veel flauwer.');
}
/* grepen A en B */
function grepen() {
  for (const k of ['A', 'B']) { const g = $('#g' + k); g.hidden = !B.greep; if (B.greep) { g.style.left = V[k][0] / 30 + '%'; g.style.top = V[k][1] / 30 + '%'; } }
}
for (const k of ['A', 'B']) {
  const g = $('#g' + k), zet = (x, y) => { const n = [Math.min(2920, Math.max(80, x)), Math.min(2920, Math.max(80, y))]; if (afstand(n, V[k === 'A' ? 'B' : 'A']) < 300) return; V[k] = n; vrijBeeld(); };
  g.onpointerdown = e => { g.setPointerCapture(e.pointerId); g.onpointermove = m => { const r = $('#kaart').getBoundingClientRect(); zet((m.clientX - r.left) / r.width * BREED, (m.clientY - r.top) / r.height * BREED); }; };
  g.onpointerup = g.onpointercancel = () => { g.onpointermove = null; };
  g.onkeydown = e => { const d = { ArrowLeft: [-50, 0], ArrowRight: [50, 0], ArrowUp: [0, -50], ArrowDown: [0, 50] }[e.key]; if (d) { e.preventDefault(); zet(V[k][0] + d[0], V[k][1] + d[1]); } };
}

/* ---------- Uitleg ---------- */
let W = 0, speel = null;
function stopSpeel() { clearTimeout(speel); speel = null; }
function renderUitleg() {
  const w = UITLEG[W], n = UITLEG.length;
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${UITLEG.length}<span class="wdots">${UITLEG.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${w.t}</h3>${[].concat(w.p).map(p => `<p>${p}</p>`).join('')}</div>
    ${window.UitlegHulp.html(w.id, STAPHULP, { titel: w.t, laatste: W === n - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W ? '' : 'disabled'}>← Vorige</button><button type="button" class="btn" id="wvol" ${W < UITLEG.length - 1 ? '' : 'disabled'}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${speel ? 'Pauze' : '▶ Speel alles af'}</button></div></section>
    <section class="card"><h2>Samengevat</h2><div class="decide"><div class="a"><b>Lijnen dicht bij elkaar</b><br>steile helling</div><div class="b"><b>Lijnen ver uit elkaar</b><br>flauwe helling</div></div><p>Van centimeter naar kilometer: deel door 100 000.</p></section>`;
  if (w.zoom != null) { const z = ZOOM[w.zoom]; toon({ zoom: w.zoom }); profiel(); naamBeeld(`Kaart van ${z.naam}`); caption(`${schaalTekst(z.schaal)}`, `Als je deze kaart 10 centimeter breed afdrukt. Je ziet ${z.naam}.`); }
  else {
    const g = GEBIEDEN[w.g], sn = w.AB ? snijpunten(w.g, g.A, g.B, w.lijnen) : [];
    toon({ g: w.g, lijnen: w.lijnen, streep: w.AB ? [{ A: g.A, B: g.B, letters: true }] : [] });
    profiel(w.prof ? profielSvg(doorsnede(w.g, g.A, g.B), { punten: sn }) : ''); naamBeeld(`Kaart van ${g.kort}${w.lijnen ? ' met hoogtelijnen' : ''}`); caption(g.naam, w.prof ? 'Elk rondje hoort bij een kruising met een hoogtelijn.' : g.t);
  }
  const ga = i => { stopSpeel(); W = i; renderUitleg(); };
  window.UitlegHulp.koppel({ gaNaar: id => { stopSpeel(); ga(Math.max(0, UITLEG.findIndex(u => u.id === id))); } });
  $('#wvor').onclick = () => ga(W - 1); $('#wvol').onclick = () => ga(W + 1);
  document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#wspeel').onclick = () => {
    if (speel) { stopSpeel(); return renderUitleg(); }
    if (W === UITLEG.length - 1) W = 0;
    const door = () => { speel = setTimeout(() => { if (W < UITLEG.length - 1) { W++; if (W < UITLEG.length - 1) door(); else speel = null; renderUitleg(); } }, 7000); };
    door(); renderUitleg();
  };
}

document.addEventListener('click', e => { if (speel && TAB === 'uitleg' && e.target.closest('.uh-knop')) { stopSpeel(); $('#wspeel').textContent = '▶ Speel alles af'; } });

/* ---------- Oefenen ---------- */
const LEVELS = [
  { id: 'aflezen', titel: 'Hoogte aflezen', wat: 'Lees de hoogte van een plek af.', maak: maakAflezen },
  { id: 'steil', titel: 'Steil of flauw', wat: 'Vergelijk twee hellingen.', maak: maakSteil },
  { id: 'kies', titel: 'Welke doorsnede hoort erbij?', wat: 'Kies de goede doorsnede bij de lijn.', maak: maakKies },
  { id: 'teken', titel: 'Zelf een doorsnede maken', wat: 'Vul vijf hoogtes in. Jouw doorsnede wordt getekend.', maak: maakTeken },
  { id: 'schaal', titel: 'Rekenen met schaal', wat: 'Van centimeter op de kaart naar kilometer.', maak: maakSchaal },
  { id: 'zoom', titel: 'In- en uitzoomen', wat: 'Welke kaart heb je nodig?', maak: maakZoom }
];
const RONDE = 6, NODIG = 5, SUP = ['Met hulp', 'Minder hulp', 'Zelfstandig'];
let PROG = lees('voortgang', {}), R = null, Q = null;
const gebied = () => kies(Object.keys(GEBIEDEN)), plek = () => [rnd(300, 2700), rnd(300, 2600)];
function zoek(f, reserve) { for (let i = 0; i < 4000; i++) { const x = f(); if (x) return x; } return reserve(); }

function maakAflezen() {
  if (R.i % 2) return zoek(() => {
    const g = gebied(), [x1, y1] = plek(), [x2, y2] = plek(), h1 = hoogte(g, x1, y1), h2 = hoogte(g, x2, y2), a = Math.round(h1 / 10) * 10, b = Math.round(h2 / 10) * 10;
    if (Math.abs(h1 - a) > .25 || Math.abs(h2 - b) > .25 || Math.abs(a - b) < 20 || Math.hypot(x1 - x2, y1 - y2) < 600) return;
    const v = Math.abs(a - b);
    return { g, punt: [{ naam: 'P', x: x1, y: y1 }, { naam: 'Q', x: x2, y: y2 }], vraag: 'P en Q liggen allebei op een hoogtelijn. Hoe groot is het hoogteverschil?', opties: [v, v + 10, v - 10].map(n => n + ' meter'), hint: 'Zoek de getallen op de twee hoogtelijnen. Trek ze van elkaar af.', uitleg: `P ligt op ${a} meter en Q op ${b} meter. Het verschil is ${v} meter.` };
  }, () => { throw Error('geen vraag'); });
  return zoek(() => {
    const g = gebied(), [x, y] = plek(), h = hoogte(g, x, y), a = Math.floor(h / 10) * 10; if (h - a < 3 || h - a > 7 || a < 0) return;
    return { g, punt: [{ naam: 'P', x, y }], vraag: 'Hoe hoog ligt P?', opties: [a, a + 10, a >= 10 ? a - 10 : a + 20].map(n => `tussen ${n} en ${n + 10} meter`), hint: 'Zoek de hoogtelijn aan de ene kant van P. Zoek dan de lijn aan de andere kant.', uitleg: `P ligt tussen de hoogtelijnen van ${a} en ${a + 10} meter. De berekende hoogte is ${Math.round(h)} meter.` };
  }, () => { throw Error('geen vraag'); });
}
function maakSteil() {
  return zoek(() => {
    const g = gebied(), maak = () => { const [x, y] = plek(), r = Math.random() * 6.28, e = [x + 450 * Math.cos(r), y + 450 * Math.sin(r)]; return e.every(v => v > 150 && v < 2750) && { A: [x, y], B: e }; };
    const a = maak(), b = maak(); if (!a || !b) return;
    const s = l => { const p = doorsnede(g, l.A, l.B, 30), d = p.at(-1).h - p[0].h; let tegen = 0; for (let i = 1; i < 30; i++) if ((p[i].h - p[i - 1].h) * d < -.05) tegen++; return tegen ? null : Math.abs(d); };
    const da = s(a), db = s(b); if (da == null || db == null || da < 18 || db < 3 || da < 3 * db) return;
    if (Math.hypot(a.A[0] + a.B[0] - b.A[0] - b.B[0], a.A[1] + a.B[1] - b.A[1] - b.B[1]) < 1700) return;
    const eerst = Math.random() < .5, flauw = R.i % 3 === 2, ls = eerst ? [a, b] : [b, a]; ls.forEach((l, i) => l.naam = String(i + 1));
    const steilste = eerst ? 1 : 2, goed = flauw ? 3 - steilste : steilste;
    return { g, streep: ls, vraag: `Bij welke streep is de helling het ${flauw ? 'flauwst' : 'steilst'}?`, opties: [`Streep ${goed}`, `Streep ${3 - goed}`], vast: true, hint: 'Beide strepen zijn even lang. Tel hoeveel hoogtelijnen elke streep kruist.', uitleg: `Over 450 meter is het hoogteverschil bij streep ${steilste} ongeveer ${Math.round(da)} meter en bij streep ${3 - steilste} ongeveer ${Math.round(db)} meter. Dichter bij elkaar betekent steiler.` };
  }, () => { throw Error('geen vraag'); });
}
function lijnVoorbeeld(min) {
  return zoek(() => {
    const g = gebied(), A = [rnd(200, 2800), rnd(200, 2700)], E = [rnd(200, 2800), rnd(200, 2700)], L = afstand(A, E); if (L < 1500) return;
    const p = doorsnede(g, A, E), hs = p.map(q => q.h), rk = Math.max(...hs) - Math.min(...hs); if (rk < min) return;
    return { g, A, E, p, rk };
  }, () => ({ g: 'geuldal', A: GEBIEDEN.geuldal.A, E: GEBIEDEN.geuldal.B, p: doorsnede('geuldal', GEBIEDEN.geuldal.A, GEBIEDEN.geuldal.B), rk: 60 }));
}
function maakKies() {
  let l; for (let i = 0; i < 500; i++) {
    l = lijnVoorbeeld(35); const h = l.p.map(q => q.h), n = h.length, verschil = f => h.reduce((s, v, k) => s + Math.abs(v - f(k)), 0) / n / l.rk, mi = Math.min(...h), ma = Math.max(...h);
    if (verschil(k => h[n - 1 - k]) > .22 && verschil(k => ma + mi - h[k]) > .22 && h.reduce((s, _, k) => s + Math.abs(h[n - 1 - k] - (ma + mi - h[k])), 0) / n / l.rk > .15) break;
  }
  const h = l.p.map(q => q.h), n = h.length, ma = Math.max(...h), mi = Math.min(...h), as = assen(l.p), van = f => l.p.map((q, k) => ({ d: q.d, h: f(k) }));
  return { g: l.g, streep: [{ A: l.A, B: l.E, letters: true }], prof: l.p, vraag: 'Welke doorsnede hoort bij de lijn van A naar B?', svg: true, opties: [l.p, van(k => h[n - 1 - k]), van(k => ma + mi - h[k])].map((p, i) => [p, as]), hint: 'Begin bij A. Lees de hoogte af. Ga je daarna omhoog of omlaag?', uitleg: `Bij A is het ongeveer ${Math.round(h[0])} meter hoog en bij B ongeveer ${Math.round(h.at(-1))} meter.` };
}
function maakTeken() {
  const l = zoek(() => {
    const l = lijnVoorbeeld(30), alle = snijpunten(l.g, l.A, l.E, 10), pt = []; for (const s of alle) if (s.d > 150 && s.d < l.p.at(-1).d - 150 && (!pt.length || s.d - pt.at(-1).d > 220)) pt.push(s);
    if (pt.length < 5) return; const k = pt.length === 5 ? pt : [0, 1, 2, 3, 4].map(i => pt[Math.round(i * (pt.length - 1) / 4)]);
    return new Set(k.map(q => q.h)).size >= 3 && { ...l, k };
  }, () => { throw Error('geen vraag'); });
  const L = l.p.at(-1).d;
  return { soort: 'teken', g: l.g, streep: [{ A: l.A, B: l.E, letters: true }], prof: l.p, k: l.k, punt: l.k.map((q, i) => ({ naam: String(i + 1), x: l.A[0] + q.d / L * (l.E[0] - l.A[0]), y: l.A[1] + q.d / L * (l.E[1] - l.A[1]), r: 19 })), vraag: 'De punten 1 tot en met 5 liggen precies op een hoogtelijn. Hoe hoog is elk punt?', hint: 'Volg de hoogtelijn door het punt tot je een getal ziet. Tussen twee lijnen naast elkaar zit 10 meter, of ze zijn even hoog.', uitleg: 'Zo wordt een kaart van bovenaf een zijaanzicht.' };
}
function maakSchaal() {
  const s = kies([10000, 25000, 50000, 100000, 200000, 250000]), cm = kies([2, 3, 4, 5, 6, 8, 10, 12]), km = kaartNaarKm(cm, s), soort = R.i % 3;
  const zoomBeeld = { zoom: 1 };
  if (soort === 0) return { ...zoomBeeld, soort: 'getal', eenheid: 'km', antwoord: km, vraag: `Een kaart heeft schaal ${schaalTekst(s)}. Je meet ${cm} centimeter op de kaart. Hoeveel kilometer is dat in het echt?`, hint: `Reken eerst ${cm} × ${nl(s)}. Dan heb je centimeters. Deel daarna door 100 000.`, uitleg: `${cm} × ${nl(s)} = ${nl(cm * s)} cm. Gedeeld door 100 000 is dat ${nl(km, 2)} km.` };
  if (soort === 1) return { ...zoomBeeld, soort: 'getal', eenheid: 'cm', antwoord: cm, vraag: `Een fietstocht is ${nl(km, 2)} kilometer. De kaart heeft schaal ${schaalTekst(s)}. Hoeveel centimeter is dat op de kaart?`, hint: `Maak van ${nl(km, 2)} km eerst centimeters: × 100 000. Deel daarna door ${nl(s)}.`, uitleg: `${nl(km, 2)} km = ${nl(km * 100000)} cm. Gedeeld door ${nl(s)} is dat ${cm} cm.` };
  const m = s / 100; return { ...zoomBeeld, vraag: `Schaal ${schaalTekst(s)}. Hoeveel is 1 centimeter op de kaart in het echt?`, opties: [m, m * 10, m / 10].map(v => v >= 1000 ? nl(v / 1000) + ' kilometer' : nl(v) + ' meter'), hint: `1 centimeter wordt ${nl(s)} centimeter. Er gaan 100 centimeter in een meter.`, uitleg: `${nl(s)} cm = ${nl(m)} meter${m >= 1000 ? ` = ${nl(m / 1000)} kilometer` : ''}.` };
}
function maakZoom() { R.zak ??= hussel(ZOOMVRAGEN); const q = R.zak[R.i]; return { zoom: q.z, vraag: q.v, opties: [q.g, ...q.f], hint: 'Kijk hoeveel details je ziet en hoe groot het gebied is.', uitleg: q.u }; }

function renderOefen() { if (R?.klaar) return resultaat(); if (Q) return vraag(); leerpad(); }
function leerpad() {
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  toon({ g: 'posbank', lijnen: 10 }); profiel(); naamBeeld('Kaart van de Posbank met hoogtelijnen'); caption('Oefenen met echte kaarten', 'Kies een onderdeel.');
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2><p>Werk van boven naar beneden. Gaat het goed, dan krijg je minder hulp.</p><ol class="path">${LEVELS.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : i + 1}</span><div class="lvtxt"><strong>${l.titel}</strong><span class="small">${l.wat}</span></div><div class="lvact"><button type="button" class="btn sec" data-start="${i}" aria-label="Start ${l.titel}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best != null ? `beste: ${p.best} van ${RONDE}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol><p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => { R = { l: LEVELS[b.dataset.start], i: 0, goed: 0, sup: 0, reeks: 0, res: [] }; nieuw(); });
}
function nieuw() { Q = R.l.maak(); Q.fout = false; Q.klaar = false; if (Q.opties) { const o = Q.opties.map((o, i) => ({ o, goed: i === 0 })); Q.keus = Q.vast ? o.sort((a, b) => a.o < b.o ? -1 : 1) : hussel(o); } render(); }
function vraagBeeld() {
  if (Q.zoom != null) { toon({ zoom: Q.zoom }); profiel(); naamBeeld('Kaart bij de vraag'); caption(R.l.id === 'schaal' ? 'Voorbeeld van een kaart' : 'Kaart bij de vraag', R.l.id === 'schaal' ? 'Je hebt de kaart niet nodig om de som te maken.' : ''); return; }
  toon({ g: Q.g, lijnen: 10, streep: Q.streep, punt: Q.punt }); naamBeeld(`Kaart van ${GEBIEDEN[Q.g].kort} met hoogtelijnen om de 10 meter`);
  caption(GEBIEDEN[Q.g].naam, 'Tussen twee hoogtelijnen zit 10 meter.');
  if (Q.soort === 'teken') profiel(profielSvg(Q.prof, { lijn: Q.klaar, punten: Q.k.map((k, i) => ({ d: k.d, h: Q.in?.[i] })).filter(k => k.h != null && Number.isFinite(k.h)), naam: 'Jouw doorsnede' }));
  else profiel(Q.prof && Q.klaar ? profielSvg(Q.prof) : '');
}
function vraag() {
  const hint = R.sup === 0 ? `<p class="hand">${Q.hint}</p>` : R.sup === 1 ? `<div><button type="button" class="link" id="hint">Hint</button><p class="hand" hidden>${Q.hint}</p></div>` : '';
  const inv = Q.soort === 'getal' ? `<form class="inrow" id="form"><label for="inv" style="width:100%">Antwoord in ${Q.eenheid === 'km' ? 'kilometer' : 'centimeter'}</label><input id="inv" inputmode="decimal" autocomplete="off"><button class="btn">Controleer</button></form>`
    : Q.soort === 'teken' ? `<form id="form" style="display:grid;gap:12px"><div class="punten">${Q.k.map((_, i) => `<label>Punt ${i + 1} (m)<input data-p="${i}" inputmode="numeric" autocomplete="off"></label>`).join('')}</div><div><button class="btn">Controleer</button></div></form>`
      : `<div class="choices ${Q.svg ? 'profkeus' : ''}">${Q.keus.map((k, i) => `<button type="button" class="choice" data-k="${i}">${Q.svg ? `<span class="small">Doorsnede ${i + 1}</span>` + profielSvg(k.o[0], { as: k.o[1], klein: true, naam: `Doorsnede ${i + 1}: begint op ${Math.round(k.o[0][0].h)} meter en eindigt op ${Math.round(k.o[0].at(-1).h)} meter` }) : k.o}</button>`).join('')}</div>`;
  $('#left').innerHTML = `<div class="qhead"><span>${R.l.titel} · vraag ${R.i + 1} van ${RONDE}</span><span class="sup">${[0, 1, 2].map(k => `<i class="${k <= 2 - R.sup ? 'on' : ''}"></i>`).join('')} ${SUP[R.sup]}</span><span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <section class="card"><h2 style="font-size:1.35rem">${Q.vraag}</h2>${hint}${inv}<div class="fb" id="fb" aria-live="polite"></div><div id="next"></div></section>`;
  vraagBeeld();
  $('#stop').onclick = () => { R = Q = null; render(); };
  if ($('#hint')) $('#hint').onclick = e => { e.target.nextElementSibling.hidden = false; e.target.remove(); };
  if (Q.klaar) return klaarVraag();
  document.querySelectorAll('.choice').forEach(b => b.onclick = () => { if (Q.keus[b.dataset.k].goed) { b.classList.add('ok'); goed(); } else { b.classList.add('no'); b.disabled = true; mis(Q.hint); } });
  const form = $('#form'); if (!form) return;
  if (Q.soort === 'teken') form.oninput = () => { Q.in = [...form.querySelectorAll('input')].map(x => x.value.trim() === '' ? null : Math.max(-10, Math.min(250, Number(x.value.replace(',', '.'))))); const [lo, hi] = assen(Q.prof); Q.in = Q.in.map(v => v == null || !Number.isFinite(v) ? null : Math.max(lo, Math.min(hi, v))); vraagBeeld(); };
  form.onsubmit = e => {
    e.preventDefault();
    if (Q.soort === 'getal') { const v = $('#inv').value.trim().replace(/\s|km|cm/g, '').replace(',', '.'), n = Number(v); if (v === '' || !Number.isFinite(n)) return meld('hint', 'Vul een getal in.'); return Math.abs(n - Q.antwoord) < 1e-6 ? goed() : mis(Math.abs(Math.log10(n / Q.antwoord) - Math.round(Math.log10(n / Q.antwoord))) < 1e-6 ? 'De cijfers kloppen, maar de komma staat verkeerd. Tel de nullen na.' : Q.hint); }
    const ins = [...form.querySelectorAll('input')]; if (ins.some(x => x.value.trim() === '')) return meld('hint', 'Vul alle vijf hoogtes in.');
    let f = 0; ins.forEach((x, i) => { const ok = Number(x.value.replace(',', '.')) === Q.k[i].h; x.classList.toggle('ok', ok); x.classList.toggle('no', !ok); x.setAttribute('aria-invalid', String(!ok)); if (!ok) f++; });
    f ? mis(`${f === 1 ? 'Eén punt klopt' : f + ' punten kloppen'} nog niet: ${ins.map((x, i) => x.classList.contains('no') ? 'punt ' + (i + 1) : '').filter(Boolean).join(', ')}.`) : goed();
  };
}
const meld = (k, t) => { const f = $('#fb'); f.className = 'fb ' + k; f.innerHTML = t; };
const mis = t => { Q.fout = true; meld('bad', `<b>Nog niet goed.</b> ${t} Probeer het nog eens.`); };
function goed() {
  Q.klaar = true; const ok = !Q.fout; R.res.push(ok); if (ok) R.goed++;
  let m = ''; if (ok) { if (++R.reeks >= 2 && R.sup < 2) { R.nieuwSup = R.sup + 1; R.reeks = 0; m = ' Bij de volgende vraag krijg je minder hulp.'; } } else { R.reeks = 0; if (R.sup) { R.nieuwSup = R.sup - 1; m = ' Bij de volgende vraag krijg je weer meer hulp.'; } }
  Q.meld = m; vraagBeeld(); klaarVraag();
}
function klaarVraag() {
  document.querySelectorAll('.choice,#form input,#form .btn').forEach(x => x.disabled = true);
  document.querySelectorAll('.choice').forEach(b => { if (Q.keus[b.dataset.k].goed) b.classList.add('ok'); });
  meld('good', `<b>Goed!</b> ${Q.uitleg}${Q.meld}`); $('#score').textContent = `${R.goed} foutloos`;
  $('#next').innerHTML = `<button type="button" class="btn" id="verder">${R.i === RONDE - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>`; $('#verder').focus({ preventScroll: true });
  $('#verder').onclick = () => { if (R.nieuwSup != null) { R.sup = R.nieuwSup; R.nieuwSup = null; } if (++R.i < RONDE) return nieuw(); R.klaar = true; Q = null; const p = PROG[R.l.id] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= NODIG) p.mastered = true; PROG[R.l.id] = p; bewaar('voortgang', PROG); render(); };
}
function resultaat() {
  const ok = R.goed >= NODIG;
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${R.goed}</b>foutloos</div><div><b>${RONDE - R.goed}</b>met een fout</div></div><div class="fb ${ok ? 'good' : 'bad'}">${ok ? '<b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.' : `<b>Nog niet gehaald.</b> Je hebt ${NODIG} van de ${RONDE} vragen foutloos nodig. Oefen dit onderdeel nog een keer.`}</div><div class="actions"><button type="button" class="btn" id="pad">Naar het leerpad</button></div></section>`;
  $('#pad').onclick = () => { R = null; render(); }; $('#pad').focus({ preventScroll: true });
}
const verderBij = UITLEG.findIndex(u => u.id === window.UitlegHulp.hervat()); // terug van een link in de hulp
if (verderBij >= 0) { W = verderBij; TAB = 'uitleg'; }
render(); document.fonts?.ready.then(teken);
