/* =====================================================================
   Zouten havo/vwo – de app: Vrij proberen, Uitleg, Oefenen
   Rekenwerk in vwo-model.js; tekeningen in vwo-beeld.js.
   ===================================================================== */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import {HULP} from './vwo-uitleghulp.js';
import * as M from './vwo-model.js';
import * as T from './vwo-beeld.js';
const Z = M.Z;

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'zoutenvwo';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${String(w) === String(gekozen) ? 'selected' : ''}>${esc(t)}</option>`).join('');
const isVwo = () => NIV === 'vwo';
const K = M.komma;

function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function geenBeeld(t) { $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = t; }
function beeld(svg) { $('#leeg').hidden = true; $('#beeld').hidden = false; $('#beeld').innerHTML = svg; }

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const zoek = new URLSearchParams(location.search);
const NIVEAUS = [{id: 'havo', naam: 'havo', extra: 'hydraten, kristalwater en rekenen met de concentratie van ionen'}, {id: 'vwo', naam: 'vwo', extra: 'hydraten, concentratie van ionen, en rekenen aan een neerslag en het ion dat overblijft'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
Niveau.paginas([{id: 'vmbo', naam: 'vmbo', pagina: 'index.html'}]);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { beeld(T.verhitten({h: M.HYDRATEN[0], mH: 2.497, mZ: 1.596}, {toonFormule: true})); caption('Leerpad', 'Kies een onderdeel.'); }
  render();
}
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {niveau: n});
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  if (W >= walk().length) W = 0;
  render();
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => { Q = null; R = null; Niveau.bewaar(NIVEAUS, b.dataset.n); zetNiveau(b.dataset.n); if (TAB === 'uitleg') gaStap(W); });
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
}

/* =====================================================================
   Vrij proberen
   ===================================================================== */
let V = lees('vrij', null);
if (!V || !V.mode) V = {mode: 'hydraat', h: 0, mol: 0.010, zout: 'ca-cl', m: 5.55, vol: 250, ns: 0, V1: 25, V2: 25, c1: 0.2, c2: 0.1};
const HYD = M.HYDRATEN.map((h, i) => [i, `${M.hFormule(h)}${h.roep ? ' (' + h.roep + ')' : ''}`]);
const ZOUT = M.GOEDE_ZOUTEN.map(([p, n]) => [`${p}-${n}`, `${Z.zoutNaam(p, n)} (${Z.formule(p, n)})`]);
function renderVrij() {
  let f = '';
  if (V.mode === 'hydraat') f = `<div><label for="vh">Hydraat</label><select id="vh">${opt(HYD, V.h)}</select></div>
    <div><label for="vmol">Hoeveelheid: <output id="vmolo">${K(V.mol * 1000, 1)} mmol</output></label><input type="range" id="vmol" min="0.002" max="0.03" step="0.001" value="${V.mol}"></div>`;
  if (V.mode === 'opl') f = `<div><label for="vz">Zout</label><select id="vz">${opt(ZOUT, V.zout)}</select></div>
    <div class="rij"><div><label for="vm">Massa zout: <output id="vmo">${K(V.m, 2)} g</output></label><input type="range" id="vm" min="0.5" max="30" step="0.05" value="${V.m}"></div>
    <div><label for="vv">Volume (mL)</label><select id="vv">${opt([100, 250, 500, 1000].map(x => [x, String(x)]), V.vol)}</select></div></div>`;
  if (V.mode === 'ns') f = `<div><label for="vn">Neerslag</label><select id="vn">${opt(M.NEERSLAGEN.map((n, i) => [i, `${Z.zoutNaam(n.p, n.n)} (${Z.formule(n.p, n.n)})`]), V.ns)}</select></div>
    <div class="rij"><div><label for="vV1">Oplossing 1: <output id="vV1o">${V.V1} mL</output></label><input type="range" id="vV1" min="5" max="60" step="5" value="${V.V1}"></div>
    <div><label for="vV2">Oplossing 2: <output id="vV2o">${V.V2} mL</output></label><input type="range" id="vV2" min="5" max="60" step="5" value="${V.V2}"></div></div>
    <p class="small">Beide oplossingen zijn 0,100 M.</p>`;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Verhit een hydraat en zie hoeveel kristalwater verdwijnt. Los een zout op en bekijk de concentraties van de ionen. Of meng twee oplossingen en zie hoeveel neerslag ontstaat en welk ion overblijft.</p></div></details></div>
    <div class="seg" role="group" aria-label="Wat wil je doen?">${[['hydraat', 'Hydraat verhitten'], ['opl', 'Oplossing maken'], ['ns', 'Neerslag']].map(([k, n]) => `<button type="button" data-m="${k}" aria-pressed="${V.mode === k}">${n}</button>`).join('')}</div>
    <div class="vrijform" style="margin-top:12px">${f}</div></section>
    <section class="card"><h3>Wat zie je?</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.mode = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  const bind = (id, key, fmt, num = true) => $(id)?.addEventListener('input', e => { V[key] = num ? +e.target.value : e.target.value; if ($(id + 'o')) $(id + 'o').textContent = fmt(V[key]); bewaar('vrij', V); toonVrij(); });
  $('#vh')?.addEventListener('change', e => { V.h = +e.target.value; bewaar('vrij', V); toonVrij(); });
  $('#vz')?.addEventListener('change', e => { V.zout = e.target.value; bewaar('vrij', V); toonVrij(); });
  $('#vv')?.addEventListener('change', e => { V.vol = +e.target.value; bewaar('vrij', V); toonVrij(); });
  $('#vn')?.addEventListener('change', e => { V.ns = +e.target.value; bewaar('vrij', V); toonVrij(); });
  bind('#vmol', 'mol', v => K(v * 1000, 1) + ' mmol'); bind('#vm', 'm', v => K(v, 2) + ' g'); bind('#vV1', 'V1', v => v + ' mL'); bind('#vV2', 'V2', v => v + ' mL');
  toonVrij();
}
function toonVrij() {
  const st = [];
  if (V.mode === 'hydraat') {
    const h = M.HYDRATEN[V.h] || M.HYDRATEN[0], mH = V.mol * M.hM(h), mZ = V.mol * M.zM(h.p, h.n), k = {h, mH, mZ};
    beeld(T.verhitten(k, {toonFormule: true}));
    st.push(`<b>${M.hFormule(h)}</b> heet ${esc(M.hNaam(h))} of ${esc(M.hNaamGrieks(h))}${h.roep ? ` (${esc(h.roep)})` : ''}. In het kristalrooster zitten ${h.w} watermoleculen per formule-eenheid: <b>kristalwater</b>.`);
    st.push(`<b>Molaire massa:</b> ${K(M.zM(h.p, h.n), 2)} + ${h.w} × 18,02 = ${K(M.hM(h), 2)} g/mol.`);
    st.push(`<b>Verhitten:</b> ${K(mH, 3)} g wordt ${K(mZ, 3)} g. Er is ${K(mH - mZ, 3)} g water verdampt${h.opm ? `; het zout is ${esc(h.opm)}` : ''}.`);
    st.push(`<b>Terugrekenen:</b> ${K(mH - mZ, 3)} / 18,02 = ${K((mH - mZ) / 18.02 * 1000, 2)} mmol water en ${K(mZ, 3)} / ${K(M.zM(h.p, h.n), 2)} = ${K(V.mol * 1000, 2)} mmol zout. Verhouding ${K((mH - mZ) / 18.02 / V.mol, 2)} : 1, dus x = ${h.w}.`);
    st.push(`<b>Oplossen:</b> ${M.hOplos(h)}`);
    caption(M.hNaam(h), 'Kristalwater verdampt bij verhitten');
  } else if (V.mode === 'opl') {
    const [p, n] = V.zout.split('-'), Mz = M.zM(p, n), cz = V.m / Mz / (V.vol / 1000), [a, b] = Z.verhouding(p, n);
    beeld(T.maatkolf({p, n, V: V.vol, m: V.m, cz}, {toon: true}));
    st.push(`<b>Molaire massa</b> ${Z.formule(p, n)}: ${K(Mz, 2)} g/mol.`);
    st.push(`<b>Hoeveelheid:</b> ${K(V.m, 2)} / ${K(Mz, 2)} = ${K(V.m / Mz, 4)} mol in ${K(V.vol / 1000, 3)} L, dus [${Z.formule(p, n)}] = ${K(cz, 3)} M. Dat is de concentratie van het opgeloste zout.`);
    st.push(`<b>Ionen:</b> per formule-eenheid ${a} ${esc(Z.pos(p).naam)}-ion${a > 1 ? 'en' : ''} en ${b} ${esc(Z.neg(n).naam)}-ion${b > 1 ? 'en' : ''}. Dus [${Z.ionF(Z.pos(p), true)}] = ${a > 1 ? a + ' × ' : ''}${K(cz, 3)} = ${K(cz * a, 3)} M en [${Z.ionF(Z.neg(n), false)}] = ${b > 1 ? b + ' × ' : ''}${K(cz, 3)} = ${K(cz * b, 3)} M.`);
    caption(Z.oplossingNaam(p, n), 'Ionen in een oplossing');
  } else {
    const ns = M.NEERSLAGEN[V.ns] || M.NEERSLAGEN[0], [a, b] = Z.verhouding(ns.p, ns.n), [a1] = Z.verhouding(...ns.van[0]), [, b2] = Z.verhouding(...ns.van[1]);
    const nPos = 0.1 * V.V1 * a1, nNeg = 0.1 * V.V2 * b2, nZ = Math.min(nPos / a, nNeg / b), Mz = M.zM(ns.p, ns.n);
    const n = {ns, a, b, z1: ns.van[0], z2: ns.van[1], V1: V.V1, V2: V.V2, c1: 0.1, c2: 0.1, nPos, nNeg, nZout: nZ};
    beeld(T.neerslag(n, {toon: true}));
    st.push(`<b>Reactie:</b> ${M.neerslagVgl(ns)}. De andere ionen zijn tribune-ionen.`);
    st.push(`<b>Begin:</b> ${K(nPos, 2)} mmol ${Z.ionF(Z.pos(ns.p), true)} en ${K(nNeg, 2)} mmol ${Z.ionF(Z.neg(ns.n), false)}.`);
    const bep = nPos / a < nNeg / b ? Z.ionF(Z.pos(ns.p), true) : nPos / a > nNeg / b ? Z.ionF(Z.neg(ns.n), false) : null;
    st.push(bep ? `<b>Beperkend:</b> ${bep} raakt als eerste op. Er ontstaat ${K(nZ, 3)} mmol ${Z.formule(ns.p, ns.n)} = ${K(nZ * Mz, 1)} mg neerslag.` : `De ionen zijn precies in de goede verhouding: alles reageert. Er ontstaat ${K(nZ * Mz, 1)} mg neerslag.`);
    st.push(`Maak een oplossing groter of kleiner en kijk welk ion overblijft.`);
    caption(Z.zoutNaam(ns.p, ns.n), 'Twee oplossingen samenvoegen');
  }
  $('#uitw').innerHTML = `<ol>${st.map(t => `<li>${t}</li>`).join('')}</ol>`;
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const VB = {h: M.HYDRATEN[0], mH: 2.497, mZ: 1.596};
const WALK = [
  {id: 'zv-hydraten', t: 'Hydraten', b: () => T.verhitten(VB, {toonFormule: true}), p: 'Veel zouten bevatten <b>kristalwater</b>: watermoleculen die vast in het ionrooster zitten. Zo’n zout heet een <b>hydraat</b>. Je schrijft het met een punt: CuSO₄·5H₂O. De naam is kopersulfaat-5-water, of kopersulfaatpentahydraat.'},
  {id: 'zv-molair', t: 'Molaire massa van een hydraat', b: () => T.verhitten(VB, {toonFormule: true}), p: 'Tel het water mee: M(CuSO₄·5H₂O) = 159,61 + 5 × 18,02 = 249,71 g/mol. Wil je een oplossing maken met een hydraat, dan reken je met deze molaire massa.'},
  {id: 'zv-kristalwater', t: 'Kristalwater bepalen', b: () => T.verhitten(VB), p: 'Verhit je een hydraat, dan verdampt het water. Uit het massaverlies bereken je het aantal mol water. Uit de massa die overblijft het aantal mol watervrij zout. De verhouding tussen die twee is x in ·xH₂O.'},
  {id: 'zv-oplossen', t: 'Oplossen van een hydraat', b: () => T.maatkolf({p: 'cu', n: 'so4', V: 250, m: 6.24, cz: 0.1}), p: 'Bij het oplossen komt het kristalwater vrij als gewoon water: CuSO₄·5H₂O(s) → Cu²⁺(aq) + SO₄²⁻(aq) + 5 H₂O(l).'},
  {id: 'zv-concentratie', t: 'Concentratie van ionen', b: () => T.maatkolf({p: 'ca', n: 'cl', V: 250, m: 2.77, cz: 0.1}, {toon: true}), p: 'Los je 0,100 mol CaCl₂ op per liter, dan is [CaCl₂] = 0,100 M. Elke formule-eenheid geeft één Ca²⁺ en twee Cl⁻. Dus [Ca²⁺] = 0,100 M en [Cl⁻] = 0,200 M. Gebruik de coëfficiënten uit de oplosvergelijking.'},
  {id: 'zv-maken', t: 'Een oplossing maken', b: () => T.maatkolf({p: 'na', n: 'cl', V: 500, m: 2.92, cz: 0.1}), p: 'Nodig: 500,0 mL 0,100 M NaCl. Dat is 0,500 × 0,100 = 0,0500 mol. Met M = 58,44 g/mol: 2,92 g. Los dit op in een maatkolf van 500 mL en vul aan tot de streep.'},
  {id: 'zv-neerslag', t: 'Rekenen aan een neerslag', vwo: true, b: () => { const n = {ns: M.NEERSLAGEN[1], a: 1, b: 1, z1: ['ba', 'cl'], z2: ['na', 'so4'], V1: 25, V2: 40, c1: 0.1, c2: 0.1, nPos: 2.5, nNeg: 4, nZout: 2.5}; return T.neerslag(n, {toon: true}); }, p: 'Voeg je twee oplossingen samen, dan bereken je eerst de mmol van beide ionen. Het ion dat volgens de molverhouding als eerste opraakt, is <b>beperkend</b>: dat bepaalt hoeveel neerslag ontstaat. Een tabel met begin, reactie en eind houdt het overzichtelijk.'},
  {id: 'zv-over', t: 'Wat blijft er over?', vwo: true, b: () => { const n = {ns: M.NEERSLAGEN[1], a: 1, b: 1, z1: ['ba', 'cl'], z2: ['na', 'so4'], V1: 25, V2: 40, c1: 0.1, c2: 0.1, nPos: 2.5, nNeg: 4, nZout: 2.5}; return T.neerslag(n, {toon: true}); }, p: 'Het ion in overmaat blijft in oplossing, samen met de tribune-ionen. De concentratie na mengen reken je uit met het <b>totale</b> volume: hier 1,5 mmol SO₄²⁻ in 65 mL = 0,023 M.'},
];
const walk = () => WALK.filter(x => !x.vwo || isVwo());
let W = 0;
function gaStap(i) { W = i; const w = walk()[W]; beeld(w.b()); caption(w.t, `${W + 1} van ${walk().length}`); }
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.vwo || n === 'vwo')}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Griekse telwoorden</h2><p>${M.GRIEKS.slice(1).map((g, i) => `${i + 1} = ${g}`).join(', ')}.</p>
    <p class="small">Ionen, formules, de oplosbaarheidstabel en neerslagreacties zonder rekenwerk oefen je in de <a href="index.html">vmbo-versie</a>. Molaire massa en de mol oefen je bij <a href="../chemisch-rekenlab/vwo.html?niveau=havo">Chemisch rekenen</a>.</p></section>`;
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: id => { const i = walk().findIndex(x => x.id === id); if (i >= 0) { gaStap(i); renderUitleg(); } }});
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < walk().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Hydraten: naam en formule', ex: 'CuSO₄·5H₂O', desc: 'Geef de naam of de formule van een hydraat.', soort: ['hnaam', 'hformule']},
  {id: 2, title: 'Oplosvergelijking van een hydraat', ex: '+ 5 H₂O(l)', desc: 'Kies de juiste oplosvergelijking.', soort: ['hoplos']},
  {id: 3, title: 'Molaire massa van een hydraat', ex: '159,61 + 5 × 18,02', desc: 'Reken het kristalwater mee.', soort: ['hM']},
  {id: 4, title: 'Kristalwater bepalen', ex: 'x in ·xH₂O', desc: 'Bereken x uit de massa vóór en na verhitten.', soort: ['krist']},
  {id: 5, title: 'Concentratie van ionen', ex: '[Cl⁻] = 2 × [CaCl₂]', desc: 'Van gram zout naar de concentratie van een ion.', soort: ['conc']},
  {id: 6, title: 'Een oplossing maken', ex: 'hoeveel gram?', desc: 'Hoeveel gram zout (of hydraat) heb je nodig?', soort: ['maak']},
  {id: 7, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen.', soort: ['hnaam', 'hformule', 'hoplos', 'hM', 'krist', 'conc', 'maak']},
  {id: 8, title: 'Massa van een neerslag', ex: 'beperkend ion', desc: 'Hoeveel neerslag ontstaat er?', soort: ['ns'], vwo: true},
  {id: 9, title: 'Ion in overmaat', ex: 'concentratie na mengen', desc: 'Welk ion blijft over, en hoeveel?', soort: ['over'], vwo: true},
  {id: 10, title: 'Alles door elkaar (vwo)', ex: 'vwo', desc: 'Vragen van alle onderdelen.', soort: ['hnaam', 'hoplos', 'hM', 'krist', 'conc', 'maak', 'ns', 'over'], vwo: true},
];
const levels = () => LEVELS.filter(l => !l.vwo || isVwo());
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${L.map((l, k) => { const p = PROG[l.id] || {}; return `${l.vwo && !L[k - 1].vwo ? '<li class="groep">Verder voor vwo</li>' : ''}<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : k + 1}</span>
      <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser. Gebruik de molaire massa's uit BINAS; een kleine afrondingsafwijking wordt goed gerekend.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: []}; nieuweVraag(); }
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let q, n = 0;
  do { q = bouwVraag(L.soort[Math.floor(Math.random() * L.soort.length)]); n++; } while (n < 12 && R.gehad.includes(q.sleutel));
  R.gehad.push(q.sleutel);
  Q = q; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  Q.beeld ? Q.beeld(false) : geenBeeld('Bij deze vraag hoort geen beeld.');
  caption(Q.label, Q.cap || 'Gebruik de gegevens uit de vraag.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, tol: 0, ...extra});
const mix = (goed, fout) => { const o = M.hussel([...new Set([goed, ...fout.filter(x => x && x !== goed)])].slice(0, 4)); if (!o.includes(goed)) o[0] = goed; return {o, g: o.indexOf(goed)}; };
function bouwVraag(soort) {
  const h = M.kies(M.HYDRATEN);
  if (soort === 'hnaam') {
    const ander = M.HYDRATEN.filter(x => x !== h), fout = [`${Z.zoutNaam(h.p, h.n)}-${h.w === 10 ? 7 : h.w + 1}-water`, `${Z.zoutNaam(h.p, h.n)}`, M.hNaam(M.kies(ander.filter(x => x.p !== h.p || x.n !== h.n)))];
    const k = mix(M.hNaam(h), fout);
    return {sleutel: 'hn' + M.hFormule(h), label: 'hydraat', resTekst: `${M.hFormule(h)}: ${M.hNaam(h)}`, beeld: na => beeld(T.verhitten({h, mH: 0.01 * M.hM(h), mZ: 0.01 * M.zM(h.p, h.n)}, {toonFormule: true})), cap: 'Hydraat',
      prompt: `<div class="mid">Wat is de naam van ${M.hFormule(h)}?</div>`,
      stappen: [keuze('Naam', 'Naam van het zout, dan een streepje, het aantal watermoleculen en "water".', 'altijd', k.o, k.g, k.o.map(n => n === Z.zoutNaam(h.p, h.n) ? 'Het kristalwater hoort ook in de naam.' : 'Kijk naar de ionen en het getal voor H₂O.'))],
      extra: [`${M.hFormule(h)} = ${esc(M.hNaam(h))}, ook wel ${esc(M.hNaamGrieks(h))}.`]};
  }
  if (soort === 'hformule') {
    const fout = [`${Z.formule(h.p, h.n)}·${h.w + 1}H₂O`, `${Z.formule(h.p, h.n)}`, `${Z.pos(h.p).s}${Z.neg(h.n).s}·${h.w}H₂O`].filter(f => f !== M.hFormule(h));
    const k = mix(M.hFormule(h), fout);
    return {sleutel: 'hf' + M.hFormule(h), label: 'hydraat', resTekst: `${M.hNaam(h)}: ${M.hFormule(h)}`, beeld: null,
      prompt: `<div class="mid">Wat is de formule van ${esc(M.hNaam(h))}?</div>`,
      stappen: [keuze('Formule', `Eerst de formule van ${esc(Z.zoutNaam(h.p, h.n))} (let op de ladingen), dan ·${h.w}H₂O.`, 'altijd', k.o, k.g, k.o.map(() => 'Controleer de ladingen van de ionen en het aantal watermoleculen.'))],
      extra: [`${esc(Z.zoutNaam(h.p, h.n))}: ${Z.ionF(Z.pos(h.p), true)} en ${Z.ionF(Z.neg(h.n), false)} → ${Z.formule(h.p, h.n)}; met ${h.w} watermoleculen: ${M.hFormule(h)}.`]};
  }
  if (soort === 'hoplos') {
    const [a, b] = Z.verhouding(h.p, h.n), c = k => k === 1 ? '' : k + ' ', P = Z.ionF(Z.pos(h.p), true), N = Z.ionF(Z.neg(h.n), false), lnks = `${M.hFormule(h)}(s) →`;
    const goed = M.hOplos(h);
    const fout = [`${lnks} ${c(a)}${P}(aq) + ${c(b)}${N}(aq)`, `${lnks} ${c(a)}${P}(aq) + ${c(b)}${N}(aq) + H₂O(l)`, `${lnks} ${Z.formule(h.p, h.n)}(aq) + ${h.w} H₂O(l)`, `${lnks} ${c(b)}${P}(aq) + ${c(a)}${N}(aq) + ${h.w} H₂O(l)`].filter(x => x !== goed);
    const k = mix(goed, fout);
    return {sleutel: 'ho' + M.hFormule(h), label: 'oplosvergelijking', resTekst: goed, beeld: null,
      prompt: `<div class="mid">Welke oplosvergelijking hoort bij ${M.hFormule(h)} (${esc(M.hNaam(h))})?</div>`,
      stappen: [keuze('Oplosvergelijking', 'Het zout valt uiteen in losse ionen; het kristalwater komt vrij als water.', 'altijd', k.o, k.g, k.o.map(() => 'Tel de ionen en het water na: links en rechts evenveel van elk atoom.'))],
      extra: [goed]};
  }
  if (soort === 'hM') {
    const mz = M.rond(M.zM(h.p, h.n), 2), mh = M.rond(mz + h.w * 18.02, 2);
    return {sleutel: 'hm' + M.hFormule(h), label: 'molaire massa', resTekst: `${M.hFormule(h)}: ${K(mh, 2)} g/mol`, beeld: null,
      prompt: `<div class="mid">Bereken de molaire massa van ${M.hFormule(h)}.</div>`,
      stappen: [getal(`Molaire massa van ${Z.formule(h.p, h.n)} (g/mol, twee decimalen)`, 'Tel de atoommassa’s uit BINAS op.', 'full', mz, {label: 'g/mol', tol: 0.1}),
        getal(`Molaire massa van ${M.hFormule(h)} (g/mol, twee decimalen)`, `Tel ${h.w} × 18,02 erbij.`, 'altijd', mh, {label: 'g/mol', tol: 0.15})],
      extra: [`${K(mz, 2)} + ${h.w} × 18,02 = ${K(mh, 2)} g/mol.`]};
  }
  if (soort === 'krist') {
    const k = M.genKristalwater(), mz = M.rond(M.zM(k.h.p, k.h.n), 2), nW = M.rond(k.mW / 18.02 * 1000, 2), nZ = M.rond(k.mZ / mz * 1000, 2);
    return {sleutel: 'kr' + k.mH, label: 'kristalwater', resTekst: `${Z.formule(k.h.p, k.h.n)}·${k.h.w}H₂O`, beeld: na => beeld(T.verhitten(k, {toonFormule: na})), cap: 'Verhitten',
      prompt: `<div class="ask">${K(k.mH, 3)} g van een hydraat van ${esc(Z.zoutNaam(k.h.p, k.h.n))} (${Z.formule(k.h.p, k.h.n)}·xH₂O) wordt verhit tot al het water weg is. Er blijft ${K(k.mZ, 3)} g over.</div><div class="mid">Bereken x.</div>`,
      stappen: [getal('Massa water (g, drie decimalen)', 'Massa vóór min massa na.', 'full', M.rond(k.mW, 3), {label: 'g', tol: 0.0015}),
        getal('mmol water (twee decimalen)', 'Deel door 18,02 g/mol; × 1000 voor mmol.', 'medium', nW, {label: 'mmol', tol: Math.max(0.02, nW * 0.003)}),
        getal(`mmol ${Z.formule(k.h.p, k.h.n)} (twee decimalen)`, `Deel ${K(k.mZ, 3)} g door ${K(mz, 2)} g/mol.`, 'medium', nZ, {label: 'mmol', tol: Math.max(0.02, nZ * 0.003)}),
        getal('x (geheel getal)', 'Deel mmol water door mmol zout en rond af.', 'altijd', k.h.w, {label: 'x'})],
      extra: [`Water: ${K(k.mW, 3)} g = ${K(nW, 2)} mmol. Zout: ${K(k.mZ, 3)} g = ${K(nZ, 2)} mmol. ${K(nW, 2)} / ${K(nZ, 2)} = ${K(nW / nZ, 2)}, dus x = ${k.h.w}: ${M.hFormule(k.h)}.`]};
  }
  if (soort === 'conc') {
    const r = M.genConcentratie(), P = Z.pos(r.p), N = Z.neg(r.n), ion = r.welk === 'pos' ? Z.ionF(P, true) : Z.ionF(N, false), f = r.welk === 'pos' ? r.a : r.b;
    const Mz = M.rond(r.M, 2), mol = M.rond(r.m / Mz, 4), cz = M.rond(mol / (r.V / 1000), 3), ci = M.rond(cz * f, 3);
    return {sleutel: 'c' + r.p + r.n + r.m, label: 'concentratie', resTekst: `[${ion}] = ${K(ci, 3)} M`, beeld: na => beeld(T.maatkolf({...r, cz}, {toon: na})), cap: Z.oplossingNaam(r.p, r.n),
      prompt: `<div class="ask">${K(r.m, 2)} g ${esc(Z.zoutNaam(r.p, r.n))} (${Z.formule(r.p, r.n)}) wordt opgelost tot ${K(r.V, 1)} mL oplossing.</div><div class="mid">Bereken [${ion}].</div>`,
      stappen: [getal(`Molaire massa ${Z.formule(r.p, r.n)} (g/mol)`, 'Tel de atoommassa’s op.', 'full', Mz, {label: 'g/mol', tol: 0.1}),
        getal(`Aantal mol ${Z.formule(r.p, r.n)} (vier decimalen)`, 'Massa / molaire massa.', 'medium', mol, {label: 'mol', tol: Math.max(0.0002, mol * 0.002)}),
        getal(`[${ion}] in mol/L (drie decimalen)`, `Deel door het volume in liter. Per formule-eenheid ${f} ${ion}.`, 'altijd', ci, {label: 'M', tol: Math.max(0.002, ci * 0.004)})],
      extra: [`${K(r.m, 2)} / ${K(Mz, 2)} = ${K(mol, 4)} mol; / ${K(r.V / 1000, 3)} L = ${K(cz, 3)} M ${Z.formule(r.p, r.n)}. [${ion}] = ${f > 1 ? f + ' × ' : ''}${K(cz, 3)} = ${K(ci, 3)} M.`]};
  }
  if (soort === 'maak') {
    const r = M.genOplossingMaken(), f = r.h ? M.hFormule(r.h) : Z.formule(r.p, r.n), naam = r.h ? M.hNaam(r.h) : Z.zoutNaam(r.p, r.n);
    const Mz = M.rond(r.M, 2), mol = M.rond(r.mol, 4), m = M.rond(mol * Mz, 2);
    return {sleutel: 'mk' + f + r.V + r.c, label: 'oplossing maken', resTekst: `${K(m, 2)} g ${f}`, beeld: na => beeld(T.maatkolf({p: r.p, n: r.n, V: r.V, m, cz: r.c}, {toon: na})), cap: 'Maatkolf',
      prompt: `<div class="ask">Je wilt ${K(r.V, 1)} mL ${K(r.c, 3)} M ${esc(Z.oplossingNaam(r.p, r.n))} maken. Je hebt ${r.h ? 'alleen het hydraat ' : ''}${esc(naam)} (${f}).</div><div class="mid">Hoeveel gram moet je afwegen?</div>`,
      stappen: [getal('Aantal mol nodig (vier decimalen)', 'Molariteit × volume in liter.', 'medium', mol, {label: 'mol', tol: 0.00006}),
        getal(`Molaire massa ${f} (g/mol)`, r.h ? 'Tel het kristalwater mee!' : 'Tel de atoommassa’s op.', r.h ? 'altijd' : 'full', Mz, {label: 'g/mol', tol: 0.15}),
        getal('Massa afwegen (g, twee decimalen)', 'mol × g/mol.', 'altijd', m, {label: 'g', tol: Math.max(0.01, m * 0.003)})],
      extra: [`${K(r.V / 1000, 3)} L × ${K(r.c, 3)} M = ${K(mol, 4)} mol; × ${K(Mz, 2)} g/mol = ${K(m, 2)} g.`]};
  }
  // vwo: neerslag en overmaat
  const n = M.genNeerslag(), P = Z.ionF(Z.pos(n.ns.p), true), N = Z.ionF(Z.neg(n.ns.n), false), zf = Z.formule(n.ns.p, n.ns.n);
  const beginTekst = `<div class="ask">${K(n.V1, 1)} mL ${K(n.c1, 3)} M ${esc(Z.oplossingNaam(...n.z1))} wordt gemengd met ${K(n.V2, 1)} mL ${K(n.c2, 3)} M ${esc(Z.oplossingNaam(...n.z2))}.<br>${M.neerslagVgl(n.ns)}</div>`;
  const bep = n.beperkend === 'pos' ? P : N, ov = n.beperkend === 'pos' ? N : P;
  const st0 = [getal(`mmol ${P} (twee decimalen)`, `M × mL${n.a1 > 1 ? ` × ${n.a1} (per formule-eenheid)` : ''}.`, 'full', M.rond(n.nPos, 2), {label: 'mmol', tol: 0.01}),
    getal(`mmol ${N} (twee decimalen)`, `M × mL${n.b2 > 1 ? ` × ${n.b2} (per formule-eenheid)` : ''}.`, 'full', M.rond(n.nNeg, 2), {label: 'mmol', tol: 0.01}),
    keuze('Welk ion is beperkend?', `Deel elk aantal mmol door de coëfficiënt in de reactievergelijking (${n.a} en ${n.b}). Het kleinste getal is beperkend.`, 'medium', [P, N], n.beperkend === 'pos' ? 0 : 1, ['Dit ion is in overmaat: er blijft van over.', 'Dit ion is in overmaat: er blijft van over.'])];
  if (soort === 'ns') {
    const nz = M.rond(n.nZout, 3), mg = M.rond(nz * M.rond(n.Mz, 2), 0);
    return {sleutel: 'ns' + zf + n.V1 + n.V2 + n.c1 + n.c2, label: 'neerslag', resTekst: `${K(mg, 0)} mg ${zf}`, beeld: na => beeld(T.neerslag(n, {toon: na})), cap: 'Neerslag',
      prompt: `${beginTekst}<div class="mid">Hoeveel mg ${zf} slaat er neer?</div>`,
      stappen: [...st0, getal(`mmol ${zf} (drie decimalen)`, `Volgt uit het beperkende ion (${bep}) en de molverhouding.`, 'medium', nz, {label: 'mmol', tol: 0.003}),
        getal(`Massa neerslag (mg, geheel getal)`, `mmol × ${K(n.Mz, 2)} mg/mmol.`, 'altijd', mg, {label: 'mg', tol: Math.max(1, mg * 0.004)})],
      extra: [`${P}: ${K(n.nPos, 2)} mmol, ${N}: ${K(n.nNeg, 2)} mmol. Beperkend: ${bep}. ${K(nz, 3)} mmol ${zf} × ${K(n.Mz, 2)} = ${K(mg, 0)} mg.`]};
  }
  const over = M.rond(n.over.mmol, 2), c = M.rond(over / (n.V1 + n.V2), 4);
  return {sleutel: 'ov' + zf + n.V1 + n.V2 + n.c1 + n.c2, label: 'overmaat', resTekst: `[${ov}] = ${K(c, 4)} M`, beeld: na => beeld(T.neerslag(n, {toon: na})), cap: 'Neerslag',
    prompt: `${beginTekst}<div class="mid">Welk ion blijft over, en wat is de concentratie ervan na het mengen?</div>`,
    stappen: [...st0, getal(`mmol ${ov} over (twee decimalen)`, `Begin min wat met ${bep} heeft gereageerd (let op de molverhouding).`, 'medium', over, {label: 'mmol', tol: 0.02}),
      getal(`[${ov}] na mengen in mol/L (vier decimalen)`, `Deel door het totale volume: ${K(n.V1 + n.V2, 1)} mL.`, 'altijd', c, {label: 'M', tol: Math.max(0.0003, c * 0.006)})],
    extra: [`Beperkend: ${bep}. Er blijft ${K(over, 2)} mmol ${ov} over in ${K(n.V1 + n.V2, 1)} mL: ${K(c, 4)} M.`]};
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level), klaar = Q.stap >= Q.stappen.length;
  let html = `<div class="qhead"><span>${LEVELS.indexOf(L) + 1}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${Q.label}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt">${Q.prompt}</div>`;
  Q.stappen.forEach((s, i) => {
    if (i > Q.stap) return;
    const af = i < Q.stap;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${s.titel}</h3>${af ? '' : hint(s.hint)}`;
    if (s.soort === 'keuze') html += `<div class="choices${s.grid ? ' svgkeuze' : ''}">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''} ${(s.fouteKeuzes || []).includes(k) ? 'no' : ''}" data-s="${i}" data-k="${k}" ${af || (s.fouteKeuzes || []).includes(k) ? 'disabled' : ''}${s.grid ? ` aria-label="Mogelijkheid ${k + 1}"` : ''}>${s.grid ? o : esc(o)}</button>`).join('')}</div>`;
    else if (s.soort === 'getal') html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.label || 'Antwoord'}</label><input id="in${i}" inputmode="decimal" autocomplete="off" ${af ? `disabled value="${String(s.juist).replace('.', ',')}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.label || 'Antwoord'}</label><input id="in${i}" class="naamin" autocomplete="off" autocapitalize="characters" spellcheck="false" ${af ? `disabled value="${esc(s.ingevuld || s.antwoordNaam)}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? (s.toonFout ? 'bad' : 'good') : ''}" id="fb${i}" aria-live="polite">${af ? (s.toonFout ? `<b>Het goede antwoord:</b> ${esc(s.antwoordNaam)}.` : `<b>Goed.</b> ${s.goedTekst || ''}`) : ''}</div>`;
    if (i === Q.stappen.length - 1) html += `<div id="nextwrap"></div>`;
    html += `</section>`;
  });
  if (klaar && Q.extra) html += `<section class="card"><h3>Uitwerking</h3><ul class="uitwerking">${Q.extra.map(t => `<li>${t}</li>`).join('')}</ul></section>`;
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; zetTab('oefen'); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => {
    const i = +b.dataset.s, k = +b.dataset.k, s = Q.stappen[i];
    if (k === s.goed) { s.goedTekst = s.uitleg || ''; stapGoed(i); }
    else { Q.fout = true; (s.fouteKeuzes ||= []).push(k); b.classList.add('no'); b.disabled = true; const fb = $('#fb' + i); fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(s.fouten[k] || 'Kies een ander antwoord.')}`; }
  });
  $('#left').querySelectorAll('form[data-f]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); controleer(+f.dataset.f); }));
  if (!klaar && Q.focus) ($('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`))?.focus();
  if (klaar) eindVraag();
}
function controleer(i) {
  const s = Q.stappen[i], inp = $('#in' + i), fb = $('#fb' + i), tekst = inp.value.trim();
  if (s.soort === 'getal') {
    const v = parseFloat(tekst.replace(/\s/g, '').replace(',', '.'));
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>Geen getal.</b> Typ een getal, bijvoorbeeld 51,1.'; return; }
    if (Math.abs(v - s.juist) > (s.tol || 0) + 1e-9) {
      Q.fout = true; s.pogingen = (s.pogingen || 0) + 1;
      if (s.pogingen >= 3) { s.toonFout = true; s.antwoordNaam = String(s.juist).replace('.', ','); stapGoed(i); return; }
      fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(s.fout?.(v) || 'Reken nog eens na en let op de afronding.')}${s.pogingen === 2 ? ' Nog één poging; daarna zie je het goede antwoord.' : ''}`; return;
    }
    s.goedTekst = ''; stapGoed(i); return;
  }
  if (!tekst) { fb.className = 'fb hint'; fb.innerHTML = '<b>Leeg.</b> Typ een naam.'; return; }
  const c = s.check(tekst);
  if (c.goed) { s.ingevuld = tekst; stapGoed(i); return; }
  Q.fout = true; s.pogingen = (s.pogingen || 0) + 1;
  if (s.pogingen >= 3) { s.toonFout = true; s.ingevuld = tekst; stapGoed(i); return; }
  fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(c.melding)}${s.pogingen === 2 ? ' Nog één poging; daarna zie je het goede antwoord.' : ''}`;
}
function stapGoed(i) {
  Q.stap = i + 1; Q.focus = true;
  if (Q.stap >= Q.stappen.length) { const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.resTekst}); schoon ? R.goed++ : R.fout++; Q.melding = adapt(schoon); Q.beeld?.(true); }
  renderVraag();
}
function eindVraag() {
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${Q.melding || ''}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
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
function bewaarRonde() { const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[R.level] = p; bewaar('voortgang', PROG); }
function renderResultaat() {
  $('#score').textContent = '';
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? `<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}


/* ---------- start ---------- */
{ const id = UitlegHulp.hervat(), w = WALK.find(x => x.id === id); if (w) { if (w.vwo) NIV = 'vwo'; W = walk().indexOf(w); TAB = 'uitleg'; } }   // terug van een ander lab: verder bij dezelfde stap
zetNiveau(NIV); zetTab(TAB);
