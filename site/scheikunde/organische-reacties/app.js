/* =====================================================================
   Organische reacties (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Reacties in model.js; structuurformules uit ../naamgeving/tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from '../naamgeving/tekening.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'orgreacties';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${String(w) === String(gekozen) ? 'selected' : ''}>${esc(t)}</option>`).join('');
const isVwo = () => NIV === 'vwo';

function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function geenBeeld(t) { $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = t; }
const stofHTML = (s, o = {}) => `<figure class="or-stof">${T.svg(s, {klein: true, label: `structuurformule van ${M.naam(s)}`})}<figcaption>${o.verberg ? '?' : esc(M.naam(s))}</figcaption></figure>`;
/* het reactieschema: beginstof + reagens → product(en) + bijproduct */
/* condensatie: de OH van het zuur en de H van het alkanol (gekleurd) vormen samen water */
function condensatieSVG(r) {
  const T = (x, y, t, k = '#1d211c', a = 'middle', s = 16) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="${s > 14 ? 700 : 400}" fill="${k}">${esc(t)}</text>`;
  const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1d211c" stroke-width="2"/>`;
  const acyl = (x, y) => T(x, y, r.zuur.links) + L(x + 20, y - 5, x + 36, y - 5) + T(x + 44, y, 'C') + L(x + 41, y - 16, x + 41, y - 30) + L(x + 47, y - 16, x + 47, y - 30) + T(x + 44, y - 34, 'O') + L(x + 53, y - 5, x + 69, y - 5);
  const W = '#b91c1c';
  return `<svg viewBox="0 0 400 250" role="img" aria-label="${esc(`${r.zuur.naam} en ${r.alkanol.naam} koppelen tot ${r.ester.naam}. De OH van het zuur en de H van het alkanol vormen samen water.`)}" style="display:block;width:100%;max-width:560px;margin:0 auto" font-family="Atkinson Hyperlegible, system-ui, sans-serif">
    ${acyl(40, 66)}<rect x="110" y="46" width="34" height="28" rx="6" fill="#fee2e2" stroke="${W}"/>${T(127, 66, 'OH', W)}
    ${T(172, 66, '+')}<rect x="194" y="46" width="24" height="28" rx="6" fill="#fee2e2" stroke="${W}"/>${T(206, 66, 'H', W)}${L(219, 61, 233, 61)}${T(242, 66, 'O')}${L(251, 61, 265, 61)}${T(268, 66, r.alkanol.rechts, '#1d211c', 'start')}
    ${T(84, 94, r.zuur.naam, '#1d211c', 'middle', 13)}${T(272, 94, r.alkanol.naam, '#1d211c', 'middle', 13)}
    ${T(200, 134, '⇌', '#1d211c', 'middle', 26)}${T(222, 131, r.voorwaarde, '#4b5563', 'start', 12)}
    ${acyl(40, 204)}${T(118, 204, 'O')}${L(127, 199, 141, 199)}${T(144, 204, r.alkanol.rechts, '#1d211c', 'start')}
    ${T(268, 204, '+')}<rect x="292" y="184" width="44" height="28" rx="6" fill="#fee2e2" stroke="${W}"/>${T(314, 204, 'H₂O', W)}
    ${T(120, 232, r.ester.naam + ' (een ester)', '#1d211c', 'middle', 13)}${T(314, 232, 'water', '#1d211c', 'middle', 13)}</svg>`;
}
function schema(r, o = {}) {
  $('#leeg').hidden = true; $('#beeld').hidden = false;
  if (r.type === 'condensatie') { $('#beeld').innerHTML = condensatieSVG(r) + `<p class="or-vgl onder">${esc(r.vgl)}</p>`; return; }
  let h = `<div class="or-schema"><div class="or-kol">${stofHTML(r.start)}${r.type === 'kraken' ? '' : ''}</div>`;
  h += `<div class="or-pijl"><span class="or-reagens">${r.reagens ? '+ ' + esc(r.reagens) : r.type === 'verbranding' ? '+ O₂' : r.type === 'oxidatie' ? '+ oxidator' : ''}</span><span class="or-arrow">→</span><span class="or-vw">${esc(r.voorwaarde || '')}</span></div>`;
  if (r.type === 'verbranding') h += `<div class="or-kol"><p class="or-vgl">${r.volledig ? 'CO₂ + H₂O' : 'CO + H₂O'}</p></div>`;
  else if (!r.producten.length) h += `<div class="or-kol"><p class="or-vgl">geen reactie</p></div>`;
  else {
    const sep = r.type === 'kraken' ? '+' : r.type === 'oxidatie' ? '→' : 'of';
    h += `<div class="or-kol">${r.producten.map((p, i) => `${i ? `<span class="or-of">${sep}</span>` : ''}${stofHTML(p, {verberg: o.verberg})}`).join('')}${r.bij ? `<span class="or-of">+ ${esc(r.bij)}</span>` : ''}</div>`;
  }
  h += `</div><p class="or-vgl onder">${esc(o.verberg ? '' : M.vergelijking(r))}</p>`;
  $('#beeld').innerHTML = h;
}

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const zoek = new URLSearchParams(location.search);
const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'de oxidatie van alkanolen'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { schema(M.additie(M.alkeen(3, 1), 'Br2')); caption('Leerpad', 'Kies een onderdeel.'); }
  render();
}
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {niveau: n});
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  if (W >= walk().length) W = 0;
  if (!isVwo() && V.type === 'oxidatie') V.type = 'additie';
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
if (!V || !V.type) V = {type: 'additie', n: 3, p: 1, X: 'Br', R: 'HBr', k: 3, n2: 10, stof: 'alkaan-3', vol: true, ox: '3-1'};
const TYPEN = () => [['substitutie', 'Substitutie'], ['additie', 'Additie'], ['eliminatie', 'Eliminatie'], ['kraken', 'Kraken'], ['verbranding', 'Verbranding'], ...(isVwo() ? [['oxidatie', 'Oxidatie']] : [])];
const nOpt = (a, b) => Array.from({length: b - a + 1}, (_, i) => [a + i, String(a + i)]);
const STOFFEN = [...[1, 2, 3, 4, 5, 6, 7, 8].map(n => [`alkaan-${n}`, M.naam(M.alkaan(n))]), ...[2, 3, 4].map(n => [`alkeen-${n}`, M.naam(M.alkeen(n, 1))]), ...[1, 2, 3].map(n => [`alkanol-${n}`, M.naam(M.alkanol(n, 1))])];
const stofVan = id => { const [t, n] = id.split('-'); return t === 'alkaan' ? M.alkaan(+n) : t === 'alkeen' ? M.alkeen(+n, 1) : M.alkanol(+n, 1); };
const OXSTOF = [['3-1', 'propaan-1-ol (primair)'], ['2-1', 'ethanol (primair)'], ['4-1', 'butaan-1-ol (primair)'], ['3-2', 'propaan-2-ol (secundair)'], ['4-2', 'butaan-2-ol (secundair)'], ['t', '2-methylpropaan-2-ol (tertiair)']];
function huidig() {
  if (V.type === 'substitutie') return M.substitutie(M.alkaan(V.n), V.X);
  if (V.type === 'additie') return M.additie(M.alkeen(V.n, Math.min(V.p, V.n - 1)), V.R);
  if (V.type === 'eliminatie') return M.eliminatie(M.alkanol(V.n, Math.min(V.p, V.n)));
  if (V.type === 'kraken') return M.kraken(V.n2, Math.min(V.k, V.n2 - 1));
  if (V.type === 'verbranding') return M.verbranding(stofVan(V.stof), V.vol);
  return M.oxidatie(V.ox === 't' ? M.alkanol(3, 2, [{p: 2, g: 'me'}]) : M.alkanol(+V.ox.split('-')[0], +V.ox.split('-')[1]));
}
function renderVrij() {
  const t = V.type;
  let f = '';
  if (t === 'substitutie') f = `<div class="rij"><div><label for="vn">Alkaan (aantal C)</label><select id="vn">${opt(nOpt(1, 6).map(([v]) => [v, M.naam(M.alkaan(v))]), V.n)}</select></div><div><label for="vX">Halogeen</label><select id="vX">${opt([['Cl', 'chloor (Cl₂)'], ['Br', 'broom (Br₂)']], V.X)}</select></div></div>`;
  if (t === 'additie') f = `<div class="rij"><div><label for="vn">Aantal C</label><select id="vn">${opt(nOpt(2, 6), V.n)}</select></div><div><label for="vp">C=C begint op</label><select id="vp">${opt(nOpt(1, Math.max(1, V.n - 1)).map(([v]) => [v, `C${v}`]), Math.min(V.p, V.n - 1))}</select></div></div><div><label for="vR">Reagens</label><select id="vR">${opt(Object.entries(M.ADD).map(([k, a]) => [k, `${a.naam} (${a.mol})`]), V.R)}</select></div>`;
  if (t === 'eliminatie') f = `<div class="rij"><div><label for="vn">Aantal C</label><select id="vn">${opt(nOpt(2, 6), V.n)}</select></div><div><label for="vp">OH-groep op</label><select id="vp">${opt(nOpt(1, V.n).map(([v]) => [v, `C${v}`]), Math.min(V.p, V.n))}</select></div></div>`;
  if (t === 'kraken') f = `<div class="rij"><div><label for="vn2">Alkaan (aantal C)</label><select id="vn2">${opt(nOpt(6, 16), V.n2)}</select></div><div><label for="vk">Alkeen dat ontstaat (aantal C)</label><select id="vk">${opt(nOpt(2, 5), V.k)}</select></div></div>`;
  if (t === 'verbranding') f = `<div><label for="vstof">Brandstof</label><select id="vstof">${opt(STOFFEN, V.stof)}</select></div><label class="check"><input type="checkbox" id="vvol" ${V.vol ? 'checked' : ''}> Genoeg zuurstof (volledige verbranding)</label>`;
  if (t === 'oxidatie') f = `<div><label for="vox">Alkanol</label><select id="vox">${opt(OXSTOF, V.ox)}</select></div>`;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een reactietype en een beginstof. Rechts zie je de structuurformules van de beginstof en de producten. Kunnen er meer producten ontstaan, dan zie je ze allemaal.</p></div></details></div>
    <div class="seg zes" role="group" aria-label="Reactietype">${TYPEN().map(([k, n]) => `<button type="button" data-t="${k}" aria-pressed="${t === k}">${n}</button>`).join('')}</div>
    <div class="vrijform" style="margin-top:12px">${f}</div></section>
    <section class="card"><h3>Wat gebeurt er?</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { V.type = b.dataset.t; bewaar('vrij', V); renderVrij(); });
  const zet = (id, k, num = true) => $('#' + id)?.addEventListener('change', e => { V[k] = num ? +e.target.value : e.target.value; bewaar('vrij', V); renderVrij(); });
  zet('vn', 'n'); zet('vp', 'p'); zet('vX', 'X', false); zet('vR', 'R', false); zet('vn2', 'n2'); zet('vk', 'k'); zet('vstof', 'stof', false); zet('vox', 'ox', false);
  $('#vvol')?.addEventListener('change', e => { V.vol = e.target.checked; bewaar('vrij', V); renderVrij(); });
  toonVrij();
}
function toonVrij() {
  const r = huidig();
  schema(r);
  const st = [`<b>${r.type[0].toUpperCase() + r.type.slice(1)}:</b> ${M.TYPES[r.type]}`, `<b>Vergelijking:</b> ${esc(M.vergelijking(r))}`];
  if (r.voorwaarde) st.push(`<b>Omstandigheden:</b> ${esc(r.voorwaarde)}.`);
  if (r.producten && r.producten.length > 1 && ['substitutie', 'additie', 'eliminatie'].includes(r.type)) st.push(`Er kunnen <b>${r.producten.length}</b> verschillende producten ontstaan: ${r.producten.map(p => esc(M.naam(p))).join(', ')}. Je krijgt een mengsel.${r.hoofd ? ` Er ontstaat vooral <b>${esc(M.naam(r.hoofd))}</b>. ${r.reagens === 'H₂O' ? 'De OH-groep' : 'Het halogeenatoom'} komt vooral op het C-atoom dat aan de meeste andere C-atomen vastzit.` : ''}`);
  if (r.type === 'substitutie') st.push('Bij overmaat halogeen gaat de substitutie verder: er ontstaan ook stoffen met twee of meer halogeenatomen.');
  if (r.type === 'additie' && r.reagens === 'Br₂') st.push('Broomwater ontkleurt: zo toon je een C=C aan.');
  if (r.type === 'kraken') st.push('Kraken levert kortere moleculen voor benzine en alkenen als grondstof voor kunststoffen.');
  if (r.type === 'oxidatie') st.push(`Dit is een <b>${r.soort}</b> alkanol: het C-atoom met de OH-groep is aan ${r.soort === 'primair' ? 'hooguit één' : r.soort === 'secundair' ? 'twee' : 'drie'} andere C-atomen gebonden.`);
  $('#uitw').innerHTML = `<p class="naamgroot">${esc(M.vergelijking(r))}</p><ol>${st.map(t => `<li>${t}</li>`).join('')}</ol>`;
  caption(r.type[0].toUpperCase() + r.type.slice(1), M.TYPES[r.type]);
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 't-typen', t: 'Reactietypen', r: () => M.additie(M.alkeen(2, 1), 'Br2'), p: 'Bij organische reacties onderscheid je een paar <b>reactietypen</b>: substitutie, additie, eliminatie, kraken, verbranding en condensatie. Aan de beginstof en de producten zie je welk type het is. Rechts: etheen + broom.'},
  {id: 't-substitutie', t: 'Substitutie', r: () => M.substitutie(M.alkaan(3), 'Cl'), p: 'Bij <b>substitutie</b> wordt een H-atoom vervangen door een ander atoom. Een alkaan reageert onder invloed van licht met chloor of broom: C₃H₈ + Cl₂ → C₃H₇Cl + HCl. Er kunnen verschillende producten ontstaan, afhankelijk van welk H-atoom wordt vervangen.'},
  {id: 't-additie', t: 'Additie', r: () => M.additie(M.alkeen(3, 1), 'Br2'), p: 'Bij <b>additie</b> koppelt een molecuul aan een dubbele binding. De C=C wordt een enkele binding en de twee moleculen worden samen één molecuul. Broom adderen: broomwater ontkleurt. Zo toon je onverzadigde verbindingen aan.'},
  {id: 't-hx', t: 'Additie van H₂, HX en H₂O', r: () => M.additie(M.alkeen(3, 1), 'H2O'), p: 'Ook H₂ (harden), HCl, HBr en H₂O kunnen adderen. Bij H₂O ontstaat een alkanol. Is het alkeen niet symmetrisch, dan kunnen twee producten ontstaan: propeen + water geeft propaan-1-ol of propaan-2-ol. Er ontstaat vooral propaan-2-ol: de OH-groep komt vooral op het C-atoom dat aan de meeste andere C-atomen vastzit. Waarom dat zo is, zie je (vwo) bij Reactiemechanismen.'},
  {id: 't-eliminatie', t: 'Eliminatie', r: () => M.eliminatie(M.alkanol(4, 2)), p: '<b>Eliminatie</b> is het omgekeerde van additie: uit een alkanol wordt H₂O afgesplitst en er ontstaat een C=C. Uit butaan-2-ol kan but-1-een of but-2-een ontstaan.'},
  {id: 't-kraken', t: 'Kraken', r: () => M.kraken(10, 3), p: 'Bij <b>kraken</b> worden lange alkanen bij hoge temperatuur gesplitst in kortere moleculen. Omdat er H-atomen tekort zijn, ontstaat altijd minstens één alkeen: C₁₀H₂₂ → C₇H₁₆ + C₃H₆. Zo maakt de industrie benzine en grondstoffen voor plastic.'},
  {id: 't-verbranding', t: 'Verbranding', r: () => M.verbranding(M.alkaan(3)), p: 'Bij <b>volledige verbranding</b> ontstaan CO₂ en H₂O. Kloppend maken: eerst C (met CO₂), dan H (met H₂O), dan O (met O₂). C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Bij te weinig zuurstof ontstaan CO of roet (C): <b>onvolledige verbranding</b>.'},
  {id: 't-condensatie', t: 'Condensatie', r: () => M.verestering(2, 2), p: 'Bij <b>condensatie</b> koppelen twee moleculen en komt een klein molecuul vrij, meestal water. Verestering is een condensatiereactie; de omgekeerde reactie is hydrolyse. Dit oefen je in het lab <a href="../polymeren/">Polymeren</a>.'},
  {id: 't-oxidatie', t: 'Oxidatie van alkanolen', vwo: true, r: () => M.oxidatie(M.alkanol(3, 1)), p: 'Een alkanol kan reageren met een oxidator (zoals aangezuurd kaliumdichromaat). Een <b>primair</b> alkanol (OH aan het eind) wordt eerst een aldehyde en daarna een alkaanzuur. Een <b>secundair</b> alkanol wordt een keton. Een <b>tertiair</b> alkanol reageert niet.'},
];
const walk = () => WALK.filter(x => !x.vwo || isVwo());
let W = 0;
function gaStap(i) { W = i; const w = walk()[W]; schema(w.r()); caption(w.t, `${W + 1} van ${walk().length}`); }
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.vwo || n === 'vwo')}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Herken het type</h2><ul>
    <li><b>Substitutie:</b> alkaan + halogeen → halogeenalkaan + HX.</li><li><b>Additie:</b> C=C + X₂ of HX → de twee moleculen worden één molecuul, C=C verdwijnt.</li>
    <li><b>Eliminatie:</b> één stof → C=C + klein molecuul.</li><li><b>Kraken:</b> lang alkaan → korter alkaan + alkeen.</li>
    <li><b>Verbranding:</b> + O₂ → CO₂ + H₂O.</li><li><b>Condensatie:</b> twee stoffen → één stof + H₂O.</li></ul>
    <p class="small">Namen oefen je in <a href="../naamgeving/">Organische naamgeving</a>.</p></section>`;
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(id) {
  const stap = WALK.find(x => x.id === id); if (!stap) return;
  if (stap.vwo && !isVwo()) zetNiveau('vwo');
  if (TAB !== 'uitleg') zetTab('uitleg');
  gaStap(walk().indexOf(stap)); renderUitleg();
  const kop = $('#left .wstep h3'); if (kop) { kop.tabIndex = -1; kop.focus(); }
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < walk().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Reactietype herkennen', ex: 'substitutie, additie, …', desc: 'Welk type reactie is dit?', soort: ['type']},
  {id: 2, title: 'Substitutie', ex: 'alkaan + Cl₂', desc: 'Welke producten kunnen ontstaan?', soort: ['subst']},
  {id: 3, title: 'Additie', ex: 'alkeen + Br₂, H₂O, HCl', desc: 'Welk product ontstaat?', soort: ['add']},
  {id: 4, title: 'Eliminatie (verdieping)', ex: 'alkanol → alkeen + H₂O · niet in de CE-syllabus', desc: 'Welk alkeen ontstaat?', soort: ['elim']},
  {id: 5, title: 'Kraken', ex: 'C₁₀H₂₂ → C₇H₁₆ + ?', desc: 'Vul het ontbrekende product in.', soort: ['krak']},
  {id: 6, title: 'Verbranding kloppend maken', ex: 'C, H, dan O', desc: 'Bepaal de coëfficiënten.', soort: ['verbr']},
  {id: 7, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen.', soort: ['type', 'subst', 'add', 'elim', 'krak', 'verbr']},
  {id: 8, title: 'Oxidatie van alkanolen', ex: 'primair, secundair, tertiair', desc: 'Aldehyde, zuur, keton of niets?', soort: ['ox'], vwo: true},
  {id: 9, title: 'Alles door elkaar (vwo)', ex: 'vwo', desc: 'Vragen van alle onderdelen.', soort: ['type', 'subst', 'add', 'elim', 'krak', 'verbr', 'ox'], vwo: true},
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
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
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
  caption(Q.label, Q.cap || 'Kijk wat er met de bindingen gebeurt.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, ...extra});
const mix = (goed, fout) => { const o = M.hussel([...new Set([goed, ...fout.filter(x => x && x !== goed)])].slice(0, 4)); if (!o.includes(goed)) o[0] = goed; return {o, g: o.indexOf(goed)}; };
const TYPENAMEN = ['substitutie', 'additie', 'eliminatie', 'kraken', 'verbranding'];
function bouwVraag(soort) {
  if (soort === 'type') {
    const r = M.genType(), k = mix(r.type, TYPENAMEN);
    return {sleutel: 't' + M.vergelijking(r), label: 'reactietype', resTekst: `${M.vergelijking(r)}: ${r.type}`, beeld: na => schema(r, {verberg: false}),
      prompt: `<div class="ask">Welk type reactie is dit?</div><div class="mid">${esc(M.vergelijking(r))}</div>`,
      stappen: [keuze('Reactietype', 'Verdwijnt er een C=C? Ontstaat er een? Wordt een H vervangen? Wordt de keten korter? Reageert O₂?', 'altijd', k.o, k.g, k.o.map(x => x === r.type ? '' : M.TYPES[x] ? `Bij ${x}: ${M.TYPES[x]}` : ''), {uitleg: M.TYPES[r.type]})]};
  }
  if (soort === 'subst') {
    const r = M.genSubstitutie(), goedP = M.kies(r.producten), X = r.reagens === 'Cl₂' ? 'Cl' : 'Br';
    const fout = [M.naam({...r.start, groepen: [{p: 1, g: X}, {p: Math.min(2, r.start.n), g: X}]}), M.naam(M.alkeen(r.start.n, 1)), M.naam({...M.alkaan(r.start.n + 1), groepen: [{p: 1, g: X}]})];
    const k = mix(M.naam(goedP), fout.filter(f => !r.producten.some(p => M.naam(p) === f)));
    return {sleutel: 's' + M.naam(r.start) + X, label: 'substitutie', resTekst: `${M.naam(r.start)} + ${r.reagens}: ${r.producten.map(M.naam).join(', ')}`, beeld: na => schema(r, {verberg: !na}),
      prompt: `<div class="ask">${esc(M.naam(r.start))} reageert onder invloed van licht met ${r.reagens}. Er wordt één H-atoom vervangen.</div>`,
      stappen: [keuze('Welke stof kan ontstaan?', 'Eén H wordt vervangen door een halogeenatoom; de keten blijft gelijk.', 'altijd', k.o, k.g, k.o.map(() => 'Bij substitutie blijft de koolstofketen gelijk en komt er één halogeenatoom op de plek van een H.')),
        getal('Hoeveel verschillende producten met één halogeenatoom zijn mogelijk?', 'Tel de verschillende plaatsen; let op symmetrie.', 'medium', r.producten.length, {label: 'Aantal'}),
        keuze('Welk tweede product ontstaat er altijd?', 'Het vervangen H-atoom gaat samen met het andere halogeenatoom.', 'full', [r.bij, 'H₂', 'H₂O', r.reagens], 0, ['', 'Er komt geen waterstofgas vrij.', 'Er is geen O.', 'Dat is de beginstof.'])],
      extra: [`Mogelijke producten: ${r.producten.map(p => esc(M.naam(p))).join(', ')}, plus ${r.bij}.`]};
  }
  if (soort === 'add') {
    const r = M.genAdditie(), goedP = M.kies(r.producten);
    const fout = [M.naam(r.start), ...M.additie(r.start, M.kies(Object.keys(M.ADD).filter(x => M.ADD[x].mol !== r.reagens))).producten.map(M.naam)];
    if (r.reagens === 'H₂O') fout.push(M.naam(M.alkaan(r.start.n)));
    const k = mix(M.naam(goedP), fout.filter(f => !r.producten.some(p => M.naam(p) === f)));
    return {sleutel: 'a' + M.naam(r.start) + r.reagens, label: 'additie', resTekst: `${M.naam(r.start)} + ${r.reagens} → ${r.producten.map(M.naam).join(' of ')}`, beeld: na => schema(r, {verberg: !na}),
      prompt: `<div class="ask">Welk product kan ontstaan?</div><div class="mid">${esc(M.naam(r.start))} + ${esc(r.reagens)}</div>`,
      stappen: [keuze('Wat gebeurt er met de C=C?', 'Additie: de dubbele binding gaat open.', 'full', ['wordt een enkele binding', 'blijft een dubbele binding', 'wordt een drievoudige binding'], 0, ['', 'Bij additie verdwijnt de dubbele binding.', 'Bij additie verdwijnt de dubbele binding.']),
        keuze('Product', `De twee delen van ${r.reagens} komen elk op één C-atoom van de dubbele binding.`, 'altijd', k.o, k.g, k.o.map(() => 'Zet de twee delen van het reagens op de C-atomen van de dubbele binding.'))],
      extra: [`${esc(M.vergelijking(r))}. Mogelijk: ${r.producten.map(p => esc(M.naam(p))).join(' of ')}.${r.hoofd ? ` Er ontstaat vooral ${esc(M.naam(r.hoofd))}.` : ''}`]};
  }
  if (soort === 'elim') {
    let r; do r = M.genEliminatie(); while (!r.producten.length);
    const goedP = M.kies(r.producten), fout = [M.naam(M.alkaan(r.start.n)), M.naam(M.alkeen(r.start.n + 1, 1)), ...[1, 2, 3].filter(p => p < r.start.n).map(p => M.naam(M.alkeen(r.start.n, p)))];
    const k = mix(M.naam(goedP), fout.filter(f => !r.producten.some(p => M.naam(p) === f)));
    return {sleutel: 'e' + M.naam(r.start), label: 'eliminatie', resTekst: `${M.naam(r.start)} → ${r.producten.map(M.naam).join(' of ')} + H₂O`, beeld: na => schema(r, {verberg: !na}),
      prompt: `<div class="ask">Uit dit alkanol wordt water afgesplitst. Welk alkeen kan ontstaan?</div><div class="mid">${esc(M.naam(r.start))}</div>`,
      stappen: [keuze('Product', 'De OH gaat weg met een H van een buur-C-atoom. Tussen die twee C-atomen ontstaat de C=C.', 'altijd', k.o, k.g, k.o.map(() => 'De dubbele binding komt naast het C-atoom waar de OH-groep zat.'))],
      extra: [`Mogelijk: ${r.producten.map(p => esc(M.naam(p))).join(' of ')}, plus H₂O.`]};
  }
  if (soort === 'krak') {
    const r = M.genKraken(), [a, b] = r.producten, f = M.formule(b), n = b.n;
    const k = mix(f, [`C${'₀₁₂₃₄₅₆₇₈₉'[n] || n}H${[...String(2 * n + 2)].map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('')}`, `C${'₀₁₂₃₄₅₆₇₈₉'[n] || n}H${[...String(2 * n - 2)].map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('')}`, M.formule(M.alkeen(n + 1, 1))]);
    return {sleutel: 'k' + r.start.n + n, label: 'kraken', resTekst: `${M.vergelijking(r)}`, beeld: na => schema(r, {verberg: !na}),
      prompt: `<div class="ask">Vul het ontbrekende product in.</div><div class="mid">${M.formule(r.start)} → ${M.formule(a)} + ?</div>`,
      stappen: [keuze('Ontbrekend product', 'Tel de C- en H-atomen links en rechts. Het verschil is het andere product.', 'altijd', k.o, k.g, k.o.map(() => 'Trek de atomen van het gegeven product af van de beginstof.')),
        keuze('Wat voor stof is dat?', `C${'₀₁₂₃₄₅₆₇₈₉'[n] || n}H${[...String(2 * n)].map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('')} past bij CₙH₂ₙ.`, 'medium', ['een alkeen', 'een alkaan', 'een alkanol'], 0, ['', 'Een alkaan is CₙH₂ₙ₊₂.', 'Er zit geen O in.'])],
      extra: [`${M.vergelijking(r)}: ${esc(M.naam(a))} en ${esc(M.naam(b))}.`]};
  }
  if (soort === 'verbr') {
    const r = M.genVerbranding(), k = x => x === 1 ? '' : x + ' ';
    return {sleutel: 'v' + r.vgl, label: 'verbranding', resTekst: r.vgl, beeld: null,
      prompt: `<div class="ask">Maak de vergelijking van de ${r.volledig ? 'volledige' : 'onvolledige (CO)'} verbranding kloppend.</div><div class="mid">${k(r.a)}${M.formule(r.start)} + … O₂ → … ${r.volledig ? 'CO₂' : 'CO'} + … H₂O</div>`,
      stappen: [getal(`Hoeveel ${r.volledig ? 'CO₂' : 'CO'}?`, 'Maak eerst de C-atomen kloppend.', 'altijd', r.c, {label: `Aantal ${r.volledig ? 'CO₂' : 'CO'}`}),
        getal('Hoeveel H₂O?', 'Maak dan de H-atomen kloppend: elke H₂O heeft 2 H.', 'altijd', r.d, {label: 'Aantal H₂O'}),
        getal('Hoeveel O₂?', 'Tel de O-atomen rechts, trek de O uit de brandstof af en deel door 2.', 'altijd', r.b, {label: 'Aantal O₂'})],
      extra: [r.vgl]};
  }
  // ox
  const r = M.genOxidatie(), soortGoed = r.soort, k1 = mix(soortGoed, ['primair', 'secundair', 'tertiair']);
  const goedTekst = r.producten.length ? r.producten.map(M.naam).join(' en daarna ') : 'er treedt geen reactie op';
  const andere = [M.naam(M.alkanol(r.start.n, 1)) === M.naam(r.start) ? M.naam({n: r.start.n, groepen: [{p: 2, g: 'O'}]}) : M.naam({n: r.start.n, groepen: [{p: 1, g: 'O'}]}), 'er treedt geen reactie op', M.naam(M.alkeen(r.start.n, 1))];
  const k2 = mix(goedTekst, andere.filter(Boolean));
  return {sleutel: 'o' + M.naam(r.start), label: 'oxidatie', resTekst: `${M.naam(r.start)}: ${goedTekst}`, beeld: na => schema(r, {verberg: !na}),
    prompt: `<div class="ask">Dit alkanol reageert met een oxidator (aangezuurd kaliumdichromaat).</div><div class="mid">${esc(M.naam(r.start))}</div>`,
    stappen: [keuze('Primair, secundair of tertiair?', 'Tel hoeveel C-atomen er vastzitten aan het C-atoom met de OH-groep.', 'altijd', k1.o, k1.g, k1.o.map(() => 'Tel de C-buren van het C-atoom met de OH.')),
      keuze('Wat ontstaat er?', 'Primair → aldehyde → zuur; secundair → keton; tertiair → niets.', 'altijd', k2.o, k2.g, k2.o.map(() => 'Kijk naar het soort alkanol.'))]};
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
    else if (s.soort === 'getal') html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.label || 'Antwoord'}</label><input id="in${i}" inputmode="numeric" autocomplete="off" ${af ? `disabled value="${s.juist}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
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
    const v = parseInt(tekst, 10);
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>Geen getal.</b> Typ een heel getal.'; return; }
    if (v !== s.juist) { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(s.fout?.(v) || 'Reken of tel nog eens.')}`; return; }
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
zetNiveau(NIV);
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
