/* Lab Kernsplijting en kernfusie. */
import { maakKernbeeld } from '../../gedeeld/kernbeeld.js';
import { NUCLIDEN, atoomVoor, vervalInfo, macht } from '../../gedeeld/kernhulp.js';
import * as P from './platen.js';
import * as RK from './reactorkern.js';
import { STAPPEN, LEVELS, REACTIES, energie } from './inhoud.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const APP = 'kernsplijting-kernfusie';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const later = (fn, ms) => (window.OefenlabAnimatie ? window.OefenlabAnimatie.timeout(fn, ms) : setTimeout(fn, ms));
const stopLater = id => { if (id == null) return; if (window.OefenlabAnimatie) window.OefenlabAnimatie.clear(id); else clearTimeout(id); };
const komma = x => String(x).replace('.', ',');
const minder = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- niveau ---------- */
const { Niveau } = window;
const NIVEAUS = [{ id: 'vmbo', naam: 'vmbo' }, { id: 'havo', naam: 'havo', extra: 'bindingsenergie, reactievergelijkingen en fusie op aarde' }, { id: 'vwo', naam: 'vwo', extra: 'bindingsenergie, reactievergelijkingen en fusie op aarde; alleen vwo: de energie berekenen uit het massaverschil' }];
let NIVEAU = Niveau.start(NIVEAUS, lees('niveau', null));
const vwo = () => NIVEAU === 'vwo';
function zetNiveau(n) { NIVEAU = n; bewaar('niveau', n); Niveau.bewaar(NIVEAUS, n); Niveau.regel(NIVEAUS, n); document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === n))); R = null; Q = null; U = 0; render(); }
document.querySelectorAll('[data-niveau]').forEach(b => b.onclick = () => zetNiveau(b.dataset.niveau));

/* ---------- het beeld ---------- */
const beeld = maakKernbeeld($('#kernbeeld'), { element: atoomVoor(92, 235) });
let HUIDIG = 'U-235', verberg = false;
function toonKern(naam, { splijt: vanzelf } = {}) {
  stopKeten();
  HUIDIG = naam;
  $('#plaat').hidden = true; $('#vbar').hidden = false;
  const x = NUCLIDEN[naam];
  beeld.zet({ ...atoomVoor(x.Z, x.A, { info: naam === 'U-235' ? 'splijtbaar met langzame neutronen' : vervalInfo(naam) }), verberg });
  $('#verval').disabled = naam !== 'U-235';
  if (vanzelf) later(() => { if (HUIDIG === naam && $('#plaat').hidden) splijt(); }, 900);
}
function toonPlaat(spec) {
  stopKeten();
  const { plaat, ...o } = spec;
  const beweegt = P.BEWEEGT.includes(plaat), A = window.OefenlabAnimatie, t0 = A ? A.now() : performance.now(), vlak = $('#plaat'), nr = PLAATNR;
  vlak.innerHTML = P[plaat](o);
  vlak.hidden = false; $('#vbar').hidden = true;
  if (!beweegt || minder()) return;
  let vorig = 0;
  const lus = nu => {
    if (nr !== PLAATNR || vlak.hidden) return;
    if (nu - vorig >= 32) { vorig = nu; vlak.innerHTML = P[plaat]({ ...o, t: (nu - t0) / 1000 }); }
    A ? A.frame(lus) : requestAnimationFrame(lus);
  };
  A ? A.frame(lus) : requestAnimationFrame(lus);
}
let PLAATNR = 0;   // elk nieuw beeld stopt de vorige animatie
function toonBeeld(b) { if (!b) return; if (b.plaat) toonPlaat(b); else toonKern(b.kern, b); }
function caption(f, t = '') { $('#caption').innerHTML = `<div class="f">${f}</div>${t ? `<div class="hand">${t}</div>` : ''}`; }
document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { beeld.weergave(b.dataset.w); document.querySelectorAll('[data-w]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
$('#lijnen').onchange = e => beeld.banen(e.target.checked);
/* Eindbeeld: de twee brokstukken en de drie vrije neutronen blijven staan. */
function toonBrokstukken() {
  stopKeten();
  const kern = (x, y, r, n, kl) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, d = r * Math.sqrt((i + .5) / n); return `<circle cx="${(x + Math.cos(a) * d).toFixed(1)}" cy="${(y + Math.sin(a) * d).toFixed(1)}" r="8" fill="${i % 5 < 2 ? '#ef6a6a' : '#9aa5b8'}" stroke="#16233b" stroke-width=".8"/>`; }).join('');
  const t = (x, y, s, f = 17) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="700" fill="#16233b">${s}</text>`;
  const neutron = (x, y, dx, dy) => `<circle cx="${x}" cy="${y}" r="8" fill="#9aa5b8" stroke="#16233b"/><path d="M${x + dx * .4} ${y + dy * .4}L${x + dx} ${y + dy}" stroke="#c2410c" stroke-width="3" marker-end="url(#npijl)"/>`;
  $('#plaat').innerHTML = `<svg viewBox="0 0 480 360" width="100%" height="100%" role="img" aria-label="Na de splijting: een bariumkern, een kryptonkern en drie losse neutronen vliegen uit elkaar"><defs><marker id="npijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#c2410c"/></marker></defs>
    ${kern(125, 180, 58, 47, 0)}${kern(365, 180, 47, 31, 0)}${t(125, 272, 'barium-141')}${t(365, 272, 'krypton-92')}
    ${neutron(240, 130, 0, -52)}${neutron(225, 215, -26, 52)}${neutron(257, 215, 26, 52)}${t(240, 40, '3 losse neutronen')}
    ${t(240, 335, 'Aantal kerndeeltjes vereenvoudigd getekend', 13)}</svg>`;
  $('#plaat').hidden = false; $('#vbar').hidden = true;
}
function splijt() {
  if (beeld.bezig()) return;
  caption('Uraan-235 + neutron', 'Kijk naar de grote kern rechts.');
  beeld.verval('sf', () => { toonBrokstukken(); caption('²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3 n', `De kern splijt in twee brokstukken en 3 nieuwe neutronen.${vwo() ? ` Vrijgekomen energie ≈ ${komma(energie(REACTIES.splijtBaKr).toFixed(0))} MeV.` : ''}`); });
}
$('#verval').onclick = splijt;

/* ---------- tabbladen ---------- */
let TAB = 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => {
  TAB = b.dataset.tab; stopLater(speel);
  document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  render();
});
document.querySelector('nav.tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const k = [...document.querySelectorAll('nav.tabs button')], i = k.indexOf(document.activeElement);
  if (i < 0) return;
  const n = k[(i + (e.key === 'ArrowRight' ? 1 : k.length - 1)) % k.length]; n.focus(); n.click();
});
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  if (TAB !== 'oefen') verberg = false;
  ({ vrij: renderVrij, uitleg: renderUitleg, oefen: renderOefen })[TAB]();
}

/* =================== Vrij proberen =================== */
const V = Object.assign({ modus: 'keten', verrijking: 0.9, staven: 0, reactie: 'splijtBaKr', fusie: 'fusieZon', water: true, diep: .7, auto: false }, lees('vrij', {}));
const bewaarV = () => bewaar('vrij', V);
function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Start een kettingreactie en regel hem met regelstaven. Volg het water in een kerncentrale. Of bekijk hoeveel energie er bij splijting en fusie vrijkomt.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score.</p>
    <div class="pick"><div class="picklabel">Wat wil je doen?</div><div class="pickrow"><select id="vmodus" aria-label="Wat wil je doen?">
      <option value="keten">Kettingreactie</option><option value="centrale">In de kern van een kerncentrale</option><option value="schema">De hele kerncentrale</option><option value="fusie">Fusie: kernen smelten samen</option><option value="energie">Energie bij splijting en fusie</option><option value="kern">Een uraankern splijten</option></select></div></div>
    <div id="vinhoud"></div></section>`;
  $('#vmodus').value = V.modus;
  $('#vmodus').onchange = e => { V.modus = e.target.value; bewaarV(); renderVrij(); };
  ({ keten: vrijKeten, centrale: vrijCentrale, schema: vrijSchema, fusie: vrijFusie, energie: vrijEnergie, kern: vrijKern })[V.modus]();
}
function vrijKern() {
  $('#vinhoud').innerHTML = `<p class="small">Een langzaam neutron botst op uraan-235. Kies <b>Laat splijten</b> onder het beeld.</p><div class="actions"><button type="button" class="btn sec" id="ksplijt">Laat splijten</button></div>`;
  $('#ksplijt').onclick = () => { if (!$('#plaat').hidden) toonKern('U-235'); splijt(); };
  toonKern('U-235'); caption('Uraan-235', 'splijtbaar met langzame neutronen');
}
function vrijEnergie() {
  $('#vinhoud').innerHTML = `<label class="small" for="ereactie">Kies een reactie</label>
    <select id="ereactie">${Object.entries(REACTIES).map(([k, r]) => `<option value="${k}">${esc(r.titel)}</option>`).join('')}</select>
    <div class="actions"><button type="button" class="btn sec" id="ekromme">Toon de bindingsenergie</button></div>
    <div class="status" id="estatus" aria-live="polite"></div>`;
  $('#ereactie').value = V.reactie;
  const toon = () => {
    const r = REACTIES[V.reactie], E = energie(r);
    toonPlaat({ plaat: 'reactie', ...r, verborgen: !vwo() && false });
    $('#estatus').innerHTML = `<b>Per reactie ≈ ${komma(E.toFixed(1))} MeV.</b> Per kilogram brandstof is dat ongeveer ${macht(E * 1.602e-13 / (r.links.reduce((t, [, m, n = 1]) => t + m * n, 0) * 1.66054e-27), 2)} J: miljoenen keren meer dan bij het verbranden van aardgas (ongeveer 5·10⁷ J per kg).`;
    caption(r.titel, `≈ ${komma(E.toFixed(1))} MeV`);
  };
  $('#ereactie').onchange = e => { V.reactie = e.target.value; bewaarV(); toon(); };
  $('#ekromme').onclick = () => toonPlaat({ plaat: 'bindingsKromme', pijlen: true });
  toon();
}

function vrijSchema() {
  $('#vinhoud').innerHTML = '<p class="small">Volg de drie waterkringen. Waar komt de warmte vandaan, en waar blijft ze?</p><p>Het water in kring 1 raakt het uraan. Daarom blijft het binnen. In de stoomgenerator gaat alleen de <b>warmte</b> naar kring 2.</p>';
  toonPlaat({ plaat: 'centrale' }); caption('Kerncentrale', 'Schematisch: maten en snelheden zijn niet op schaal.');
}
function vrijFusie() {
  $('#vinhoud').innerHTML = `<label class="small" for="fsoort">Waar?</label><select id="fsoort"><option value="fusieZon">in de zon</option><option value="fusieAarde">op aarde</option></select><p>Bij <b>fusie</b> smelten lichte kernen samen tot een zwaardere kern.</p>`;
  $('#fsoort').value = V.fusie; const zet = () => { toonPlaat({ plaat: V.fusie }); caption(V.fusie === 'fusieZon' ? 'Fusie in de zon' : 'Fusie op aarde', 'Sterk vergroot en vertraagd.'); };
  $('#fsoort').onchange = e => { V.fusie = e.target.value; bewaarV(); zet(); }; zet();
}
/* --- reactorkern: splijtstof, water en regelstaven (model in reactorkern.js) --- */
function vrijCentrale() {
  $('#vinhoud').innerHTML = `<p class="small">Houd de reactie aan de gang, maar laat haar niet te snel groeien.</p>
    <label class="vinkje"><input type="checkbox" id="cwater"> Water tussen de staven</label>
    <label class="small" for="cdiep">Regelstaven: <b id="cdiepw"></b></label><input type="range" id="cdiep" min="0" max="100" step="1">
    <label class="vinkje"><input type="checkbox" id="cauto"> Laat de computer de regelstaven bijsturen</label>
    <div class="actions"><button type="button" class="btn" id="cstart">Start</button><button type="button" class="btn sec" id="copnieuw">Opnieuw</button></div>
    <div class="status" id="cstatus" aria-live="polite"></div>`;
  stopKeten();
  $('#plaat').innerHTML = '<canvas id="kerndoek" style="width:100%;height:100%;display:block" role="img"></canvas>';
  $('#plaat').hidden = false; $('#vbar').hidden = true;
  caption('In de kern van een kerncentrale', 'Klein stukje, sterk vertraagd. In het echt zijn er veel meer neutronen en is de regeling trager.');
  const c = $('#kerndoek'), nr = PLAATNR, A = window.OefenlabAnimatie;
  let k = RK.maakKern({ water: V.water, diep: V.diep, auto: V.auto }), tekst = '', frame = 0, loopt = false; C = k;
  const maat = () => { const b = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(b.width * d) || c.height !== Math.round(b.height * d)) { c.width = Math.round(b.width * d); c.height = Math.round(b.height * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, b.width, b.height); RK.teken(g, k, b.width, b.height); };
  const toon = () => {
    maat();
    const s = $('#cdiep'); if (document.activeElement !== s || k.auto || k.nood) s.value = Math.round(k.diep * 100);
    $('#cdiepw').textContent = Math.round(k.diep * 100) + ' % naar binnen'; $('#cauto').checked = k.auto; $('#cwater').checked = k.water; s.disabled = k.auto || k.nood;
    if (frame % 30) return;
    const [a, b] = RK.toestand(k), nieuw = `<b>${a}.</b> ${b}`;
    if (nieuw !== tekst) { tekst = nieuw; $('#cstatus').innerHTML = nieuw; c.setAttribute('aria-label', `Reactorkern met splijtstofstaven${k.water ? ' en water' : ', zonder water'}. ${a}.`); }
  };
  const stap = () => {
    if (nr !== PLAATNR) return;
    frame++; const n = minder() ? 1 : 2; for (let i = 0; i < n; i++) RK.stap(k);
    if (!k.n.length && !k.flits.length) { loopt = false; frame = 0; toon(); return; }
    toon(); A ? A.frame(stap) : requestAnimationFrame(stap);
  };
  const bewaarC = () => { Object.assign(V, { water: k.water, diep: k.diep, auto: k.auto }); bewaarV(); };
  $('#cwater').onchange = e => { k.water = e.target.checked; frame = 0; toon(); bewaarC(); };
  $('#cauto').onchange = e => { k.auto = e.target.checked; frame = 0; toon(); bewaarC(); };
  $('#cdiep').oninput = e => { k.diep = e.target.value / 100; frame = 0; toon(); bewaarC(); };
  $('#cstart').onclick = () => { if (k.nood) { k.nood = false; k.diep = .7; } RK.start(k); frame = 0; toon(); if (!loopt) { loopt = true; A ? A.frame(stap) : requestAnimationFrame(stap); } };
  $('#copnieuw').onclick = () => { V.water = true; V.diep = .7; V.auto = false; bewaarV(); vrijCentrale(); };
  toon();
}

/* --- kettingreactie: eigen kleine simulatie op een canvas --- */
let K = null, C = null;
function stopKeten() { PLAATNR++; C = null; if (K && K.frame != null) { (window.OefenlabAnimatie ? window.OefenlabAnimatie.cancelFrame(K.frame) : cancelAnimationFrame(K.frame)); } if (K) K.frame = null; }
function vrijKeten() {
  $('#vinhoud').innerHTML = `<p class="small">Groene bolletjes zijn uraan-235 (splijtbaar), grijze uraan-238. Schiet één neutron in het midden en kijk wat er gebeurt.</p>
    <label class="small" for="kverr">Hoeveel uraan-235 zit erin (verrijking)?</label>
    <select id="kverr"><option value="0.04">4 % (zonder water)</option><option value="0.3">30 %</option><option value="0.9">90 %</option></select>
    <label class="small" for="kstaven">Regelstaven: <b id="kstw"></b></label><input type="range" id="kstaven" min="0" max="6" step="1">
    <div class="actions"><button type="button" class="btn" id="kstart">Schiet een neutron</button><button type="button" class="btn sec" id="kreset">Opnieuw</button></div>
    <div class="status" id="kstatus" aria-live="polite"></div>`;
  $('#kverr').value = String(V.verrijking); $('#kstaven').value = V.staven; $('#kstw').textContent = V.staven;
  $('#kverr').onchange = e => { V.verrijking = +e.target.value; bewaarV(); nieuwKeten(); };
  $('#kstaven').oninput = e => { V.staven = +e.target.value; $('#kstw').textContent = V.staven; bewaarV(); if (K) K.staven = staafPos(V.staven); tekenKeten(); };
  $('#kstart').onclick = () => { schiet(); };
  $('#kreset').onclick = nieuwKeten;
  nieuwKeten();
}
function staafPos(n) { return Array.from({ length: n }, (_, i) => (i + 1) / (n + 1)); }
function nieuwKeten() {
  stopKeten();
  $('#plaat').innerHTML = '<canvas id="ketendoek" style="width:100%;height:100%;display:block" role="img" aria-label="Simulatie van een kettingreactie"></canvas>';
  $('#plaat').hidden = false; $('#vbar').hidden = true;
  const c = $('#ketendoek'), r = c.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  c.width = r.width * dpr; c.height = r.height * dpr;
  const kol = 22, rij = Math.max(8, Math.round(kol * r.height / r.width)), kernen = [];
  for (let j = 0; j < rij; j++) for (let i = 0; i < kol; i++) kernen.push({ x: (i + 0.5 + (j % 2) * 0.3) / kol, y: (j + 0.5) / rij * 0.86 + 0.1, u5: Math.random() < V.verrijking, weg: 0 });
  K = { c, dpr, W: r.width, H: r.height, kernen, n: [], splijt: 0, gevangen: 0, staven: staafPos(V.staven), hist: [], t: 0, frame: null };
  tekenKeten(); status();
  caption('Kettingreactie', 'Schiet een neutron in het midden.');
}
function schiet() { if (!K) return; K.n.push({ x: 0.5, y: 0.55, vx: Math.cos(Math.random() * 6.28) * 0.004, vy: Math.sin(Math.random() * 6.28) * 0.004 }); lus(); }
function lus() {
  if (K.frame != null) return;
  const A = window.OefenlabAnimatie;
  const stap = () => {
    K.frame = null;
    if (TAB !== 'vrij' || V.modus !== 'keten') return;
    for (let s = 0; s < (minder() ? 6 : 2); s++) beweeg();
    tekenKeten(); status();
    if (K.n.length) K.frame = A ? A.frame(stap) : requestAnimationFrame(stap);
  };
  K.frame = A ? A.frame(stap) : requestAnimationFrame(stap);
}
function beweeg() {
  K.t++;
  const nieuw = [], ar = K.W / K.H;
  for (const n of K.n) {
    n.x += n.vx; n.y += n.vy * ar;
    if (n.x < 0 || n.x > 1 || n.y < 0.08 || n.y > 1) continue;
    if (K.staven.some(sx => Math.abs(n.x - sx) < 0.012 && n.y > 0.1)) { K.gevangen++; continue; }
    let weg = false;
    for (const k of K.kernen) {
      if (k.weg) continue;
      const dx = (k.x - n.x) * K.W, dy = (k.y - n.y) * K.H;
      if (dx * dx + dy * dy < 49) {
        if (k.u5) { k.weg = K.t; K.splijt++; const m = Math.random() < 0.5 ? 2 : 3; for (let i = 0; i < m; i++) { const h = Math.random() * 6.28; nieuw.push({ x: k.x, y: k.y, vx: Math.cos(h) * 0.004, vy: Math.sin(h) * 0.004 }); } weg = true; }
        else if (Math.random() < 0.08) { K.gevangen++; weg = true; }
        break;
      }
    }
    if (!weg) nieuw.push(n);
  }
  K.n = nieuw.slice(0, 600);
  if (K.t % 10 === 0) K.hist.push(K.n.length);
}
function tekenKeten() {
  if (!K) return;
  const g = K.c.getContext('2d'), W = K.W, H = K.H;
  g.setTransform(K.dpr, 0, 0, K.dpr, 0, 0); g.clearRect(0, 0, W, H);
  g.fillStyle = '#eef5fb'; g.fillRect(0, 0.08 * H, W, H);
  for (const sx of K.staven) { g.fillStyle = '#55647e'; g.fillRect(sx * W - 4, 0.08 * H, 8, H); }
  for (const k of K.kernen) {
    const x = k.x * W, y = k.y * H;
    if (k.weg) { const f = Math.min(1, (K.t - k.weg) / 40); if (f < 1) { g.fillStyle = `rgba(255,190,40,${1 - f})`; g.beginPath(); g.arc(x, y, 6 + 10 * f, 0, 7); g.fill(); } g.fillStyle = '#c9d4e5'; g.beginPath(); g.arc(x - 3, y, 2.5, 0, 7); g.arc(x + 3, y, 2.5, 0, 7); g.fill(); continue; }
    g.fillStyle = k.u5 ? '#3fa45a' : '#9aa5b1'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
  }
  g.fillStyle = '#2f86d6';
  for (const n of K.n) { g.beginPath(); g.arc(n.x * W, n.y * H, 2.6, 0, 7); g.fill(); }
  // kopregel met grafiekje
  g.fillStyle = '#16233b'; g.font = "700 13px 'Atkinson Hyperlegible', sans-serif";
  g.fillText(`Splijtingen: ${K.splijt}   Neutronen nu: ${K.n.length}`, 10, 0.05 * H + 4);
  const gw = 120, gh = 0.06 * H, gx = W - gw - 10, max = Math.max(5, ...K.hist);
  g.strokeStyle = '#c2410c'; g.lineWidth = 2; g.beginPath();
  K.hist.slice(-60).forEach((v, i, a) => { const x = gx + i / Math.max(1, a.length - 1) * gw, y = 0.07 * H - v / max * gh; i ? g.lineTo(x, y) : g.moveTo(x, y); });
  g.stroke();
}
function status() {
  if (!K) return;
  let t;
  if (!K.splijt) t = 'Nog geen splijtingen.';
  else if (!K.n.length) {
    const u5 = K.kernen.filter(k => k.u5).length;
    t = K.splijt > 0.6 * u5
      ? `De kettingreactie is gestopt na ${K.splijt} splijtingen: bijna al het uraan-235 is gespleten. De reactie was superkritisch.`
      : `De kettingreactie is uitgedoofd na ${K.splijt} splijtingen: onderkritisch.${V.verrijking < .1 ? ' In een kerncentrale lukt het wel met 4 %: daar remt water de neutronen af. Kies In de kern van een kerncentrale.' : ` ${K.gevangen} neutronen zijn weggevangen.`}`;
  }
  else if (K.n.length > 120) t = `De kettingreactie groeit snel: superkritisch. Schuif regelstaven naar binnen.`;
  else t = `De kettingreactie loopt: ${K.splijt} splijtingen.`;
  $('#kstatus').textContent = t;
}

/* =================== Uitleg =================== */
let U = lees('uitleg', 0), speel = null;
const terugNaar = UitlegHulp.hervat();
function stappen() { return STAPPEN.filter(s => s.niv.includes(NIVEAU)); }
function renderUitleg() {
  const L = stappen(); if (U >= L.length) U = 0;
  const w = L[U];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${U + 1} van ${L.length}<span class="wdots">${L.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < U ? 'done' : ''} ${i === U ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}${Niveau.label(NIVEAUS, NIVEAU, n => w.niv.includes(n))}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, { titel: w.t, laatste: U === L.length - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${U === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${U === L.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>`;
  const ga = i => { U = i; bewaar('uitleg', U); renderUitleg(); };
  $('#wvor').onclick = () => { stopLater(speel); ga(U - 1); };
  $('#wvol').onclick = () => { stopLater(speel); ga(U + 1); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { stopLater(speel); ga(+b.dataset.w); });
  $('#wspeel').onclick = () => { stopLater(speel); ga(0); const door = () => { if (TAB !== 'uitleg') return; if (U < stappen().length - 1) speel = later(() => { ga(U + 1); door(); }, 7000); }; door(); };
  toonBeeld(w.beeld);
  caption(w.t);
}
UitlegHulp.koppel({ gaNaar: id => { const i = stappen().findIndex(s => s.id === id); if (i >= 0) { stopLater(speel); U = i; bewaar('uitleg', U); renderUitleg(); } } });
document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) stopLater(speel); });
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav')) return;
  if (e.key === 'ArrowRight' && !$('#wvol').disabled) $('#wvol').click();
  if (e.key === 'ArrowLeft' && !$('#wvor').disabled) $('#wvor').click();
});

/* =================== Oefenen =================== */
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = { full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig' };
let PROG = lees('voortgang', {}), R = null, Q = null;
const sleutel = id => `${NIVEAU}-${id}`;
const levels = () => LEVELS.filter(l => l.niv.includes(NIVEAU));
function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  verberg = false;
  const L = levels(), next = L.find(l => !PROG[sleutel(l.id)]?.mastered) || L.at(-1);
  toonPlaat({ plaat: 'keten' });
  caption('Leerpad', `Niveau ${NIVEAU}. Kies een onderdeel.`);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad <span class="tag">${NIVEAU}</span></h2>
    <p class="hand">Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder.${NIVEAU === 'vmbo' ? '' : ' Getallen mag je typen als 1,2e-3 of 1,2·10^-3.'}</p>
    <ol class="path">${L.map((l, nr) => { const p = PROG[sleutel(l.id)] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : nr + 1}</span>
      <div class="lvtxt"><strong>${l.titel}${Niveau.label(NIVEAUS, NIVEAU, n => l.niv.includes(n))}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = { level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], vorige: -1 }; nieuweVraag(); }
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let q = null, i, poging = 0;
  while (!q && poging < 40) { i = Math.floor(Math.random() * L.maak.length); poging++; if (i === R.vorige && L.maak.length > 1) continue; q = L.maak[i](vwo(), NIVEAU); }
  R.vorige = i;
  Q = { ...q, stap: 0, fout: false };
  verberg = true;
  toonBeeld(Q.beeld);
  caption(L.titel, 'Lees de vraag. Het beeld helpt je.');
  render();
}
/* leest 1,2e-3 · 1,2·10^-3 · 1,2x10^-3 · 1.2*10^-3 */
function leesGetal(t) {
  t = t.trim().replace(/\s/g, '').replace(/,/g, '.').replace(/−/g, '-');
  const m = t.match(/^([-+]?\d*\.?\d+)(?:[·x×*]10\^?([-+]?\d+)|e([-+]?\d+))?$/i);
  if (!m) return NaN;
  return Number(m[1]) * 10 ** Number(m[2] ?? m[3] ?? 0);
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
const toonGetal = x => Math.abs(x) >= 1e5 || (Math.abs(x) < 1e-3 && x !== 0) ? macht(x, 3) : komma(Number(x.toPrecision(4)));
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  const st = Q.stappen.map((s, i) => {
    if (i > Q.stap) return '';
    const klaar = i < Q.stap, num = Q.stappen.length > 1 ? `<span class="num">${i + 1}</span>` : '';
    const inhoud = s.soort === 'keuze'
      ? `<div class="choices">${s.opties.map((t, k) => `<button type="button" class="choice ${klaar && k === s.goed ? 'ok' : ''}" data-k="${k}" ${klaar ? 'disabled' : ''}>${t}</button>`).join('')}</div>`
      : `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">Je antwoord${s.eenheid ? ` (in ${s.eenheid})` : ''}</label>
        <input id="in${i}" inputmode="decimal" autocomplete="off" ${klaar ? `disabled value="${toonGetal(s.goed)}"` : ''}><button class="btn" ${klaar ? 'disabled' : ''}>Controleer</button></form>`;
    return `<section class="card step ${klaar ? 'done' : ''}"><h3>${num}${s.vraag}</h3>${!klaar ? hint(s.hint) : ''}${inhoud}<div class="fb" id="fb${i}" aria-live="polite"></div></section>`;
  }).join('');
  $('#left').innerHTML = `<div class="qhead"><span>${levels().indexOf(L) + 1}. ${L.titel} · vraag ${R.i + 1} van ${ROUND_LEN}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="big">${Q.vraag}</div></div>${st}<div id="nextwrap"></div>`;
  $('#stop').onclick = () => { R = null; Q = null; verberg = false; render(); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  const s = Q.stappen[Q.stap]; if (!s) return;
  if (s.soort === 'keuze') $('#left').querySelectorAll('.step:not(.done) .choice').forEach(b => b.onclick = () => {
    if (+b.dataset.k === s.goed) { b.classList.add('ok'); stapGoed(s); }
    else { b.classList.add('no'); b.disabled = true; Q.fout = true; const fb = $('#fb' + Q.stap); fb.className = 'fb bad'; fb.innerHTML = '<b>✗ Niet goed.</b> Kijk nog eens naar de vraag en kies een ander antwoord.'; }
  });
  else {
    $(`form[data-f="${Q.stap}"]`).addEventListener('submit', e => {
      e.preventDefault();
      const v = leesGetal($('#in' + Q.stap).value), fb = $('#fb' + Q.stap);
      if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>! Vul een getal in.</b> Bijvoorbeeld 25 of 1,2e-3.'; return; }
      const ok = Math.abs(v - s.goed) <= Math.max(s.marge || 0, (s.rel || 0) * Math.abs(s.goed)) + 1e-12;
      if (ok) stapGoed(s);
      else { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>✗ Niet goed.</b> ${s.hint ? 'Tip: ' + s.hint : 'Probeer het nog eens.'}`; }
    });
    later(() => $('#in' + Q.stap)?.focus(), 0);
  }
}
function stapGoed(s) {
  const id = '#fb' + Q.stap;
  Q.stap++;
  if (Q.stap < Q.stappen.length) { renderVraag(); const fb = $('#fb' + (Q.stap - 1)); fb.className = 'fb good'; fb.innerHTML = `<b>✓ Goed.</b> ${s.uitleg || ''}`; return; }
  const schoon = !Q.fout;
  R.res.push({ ok: schoon, t: Q.vraag.replace(/<[^>]+>/g, '') }); schoon ? R.goed++ : R.fout++;
  const melding = adapt(schoon);
  verberg = false;
  if (Q.beeld && Q.beeld.kern) toonKern(Q.beeld.kern);
  else if (Q.beeld && Q.beeld.verborgen) toonPlaat({ ...Q.beeld, verborgen: false });
  renderVraag();
  const fb = $(id); fb.className = 'fb good'; fb.innerHTML = `<b>✓ Goed!</b> ${s.uitleg || ''}`;
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${melding}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; bewaarRonde(); render(); } else nieuweVraag(); };
  $('#verder').focus();
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
}
function adapt(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  return '';
}
function bewaarRonde() { const k = sleutel(R.level), p = PROG[k] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[k] = p; bewaar('voortgang', PROG); }
function renderResultaat() {
  $('#score').textContent = '';
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? `<div class="fb good"><b>✓ Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>✗ Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen nog een keer, of lees eerst de Uitleg.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}

document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === NIVEAU)));
Niveau.regel(NIVEAUS, NIVEAU);
const start = { '#uitleg': 'uitleg', '#oefenen': 'oefen', '#oefen': 'oefen' }[location.hash];
if (start) { TAB = start; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === start))); }
if (terugNaar) { const i = stappen().findIndex(s => s.id === terugNaar); if (i >= 0) { U = i; TAB = 'uitleg'; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === 'uitleg'))); } }
render();
