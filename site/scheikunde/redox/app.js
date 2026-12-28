/* =====================================================================
   Redoxreacties (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   De tabel en het rekenwerk staan in model.js; tekenen in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';
import * as A from './animatie.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'redox';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${String(w) === String(gekozen) ? 'selected' : ''}>${esc(t)}</option>`).join('');
const isVwo = () => NIV === 'vwo';

function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
const STIL = matchMedia('(prefers-reduced-motion: reduce)').matches;
function toonAnim(b) { $('#beeld').classList.remove('rx-scroll'); $('#beeld').removeAttribute('tabindex'); $('#leeg').hidden = true; $('#beeld').hidden = false; A.start($('#beeld'), b.ox, b.red, b.tot, {stil: STIL}); }
/* Op een smal scherm: de smalle redoxtabel op leesbare grootte, in een vak dat je kunt scrollen (ook met de pijltjestoetsen). */
const SMAL = matchMedia('(max-width: 880px)');
let laatsteTabel = null;
function toonTabel(o) {
  A.stop(); laatsteTabel = o; const b = $('#beeld'), smal = SMAL.matches;
  $('#leeg').hidden = true; b.hidden = false; b.classList.toggle('rx-scroll', smal);
  if (smal) { b.tabIndex = 0; b.setAttribute('aria-label', 'Redoxtabel, scroll om alle rijen te zien'); } else { b.removeAttribute('tabindex'); b.removeAttribute('aria-label'); }
  b.innerHTML = T.tabel({...o, smal});
  if (smal) { // telefoon: scroll naar de oxidator of anders naar het eerste aanwezige deeltje
    const a = o.aanwezig || [], rijen = o.alles ? M.TABEL : M.TABEL.filter(h => a.includes(h.ox) || a.includes(h.red) || h === o.ox || h === o.red);
    const i = o.ox ? rijen.indexOf(o.ox) : rijen.findIndex(h => a.includes(h.ox) || a.includes(h.red));
    b.scrollTop = i > 0 ? b.querySelector('svg').clientHeight * i / (rijen.length + 2) : 0;
  }
}
SMAL.addEventListener?.('change', () => { if (laatsteTabel && !$('#beeld').hidden && !$('#beeld').querySelector('.rx-animwrap')) toonTabel(laatsteTabel); });
function geenBeeld(t) { A.stop(); $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = t; }

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const zoek = new URLSearchParams(location.search);
const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'halfreacties zelf opstellen en de bronspanning'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { toonTabel({alles: true}); caption('Leerpad', 'De redoxtabel: boven de sterkste oxidatoren, onder de sterkste reductoren.'); }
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
   Vrij proberen: twee stoffen bij elkaar
   ===================================================================== */
let V = lees('vrij', null);
if (!V || !V.a) V = {a: 'kmno4z', b: 'fe2', alles: false};
V.beeld ||= 'tabel';
function renderVrij() {
  const lijst = M.OPLOSSINGEN.map(x => [x.id, x.naam]);
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies twee stoffen of oplossingen. Het lab zoekt in de redoxtabel de sterkste oxidator en de sterkste reductor, kijkt of de reactie verloopt en stelt de totaalreactie op.</p></div></details></div>
    <div class="vrijform"><div class="rij"><div><label for="va">Stof of oplossing 1</label><select id="va">${opt(lijst, V.a)}</select></div><div><label for="vb">Stof of oplossing 2</label><select id="vb">${opt(lijst, V.b)}</select></div></div>
    <div class="seg" role="group" aria-label="Wat zie je rechts?"><button type="button" data-beeld="tabel" aria-pressed="${V.beeld === 'tabel'}">Redoxtabel</button><button type="button" data-beeld="elektronen" aria-pressed="${V.beeld === 'elektronen'}">Elektronen</button></div>
    ${V.beeld === 'tabel' ? `<label class="check"><input type="checkbox" id="valles" ${V.alles ? 'checked' : ''}> Laat de hele tabel zien</label>` : ''}</div></section>
    <section class="card"><h3>Stappenplan</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  const lees2 = () => { V.a = $('#va').value; V.b = $('#vb').value; V.alles = !!$('#valles')?.checked; bewaar('vrij', V); toonVrij(); };
  ['va', 'vb', 'valles'].forEach(id => $('#' + id)?.addEventListener('change', lees2));
  $('#left').querySelectorAll('[data-beeld]').forEach(b => b.onclick = () => { V.beeld = b.dataset.beeld; bewaar('vrij', V); renderVrij(); });
  toonVrij();
}
function uitwerking(b) {
  const st = [];
  st.push(`<b>Deeltjes:</b> ${b.d.join(', ')}. Water is er altijd.`);
  st.push(b.ox ? `<b>Sterkste oxidator:</b> ${b.ox.ox} (V₀ = ${M.volt(b.ox.E0)}).` : '<b>Sterkste oxidator:</b> geen.');
  st.push(b.red ? `<b>Sterkste reductor:</b> ${b.red.red} (V₀ = ${M.volt(b.red.E0)}).` : '<b>Sterkste reductor:</b> geen.');
  if (M.waterWeggelaten(b)) st.push('Let op: volgens de tabel kan water hier ook reductor zijn (+1,23 V). Die reactie gaat heel langzaam. Daarom laat het lab haar weg.');
  if (b.neerslag) st.push(`<b>Neerslag:</b> ${b.neerslag.vgl}. Je ziet een ${b.neerslag.kleur} neerslag van ${b.neerslag.zout}. Dat is geen redoxreactie: er gaan geen elektronen over.`);
  if (b.doorNeerslag) { st.push(`<b>Verloopt er ook een redoxreactie?</b> Volgens de tabel kan dat (ΔV₀ = ${M.komma(b.dV)} V). In de proef zie je alleen het neerslag. Daarom laat het lab de redoxreactie weg.`); return st; }
  if (!b.verloopt) { st.push(`<b>Verloopt de reactie?</b> Nee. ${b.ox && b.red ? `De oxidator staat niet hoger in de tabel dan de reductor (${M.volt(b.ox.E0)} tegen ${M.volt(b.red.E0)}).` : ''}`); return st; }
  st.push(`<b>Verloopt de reactie?</b> Ja: de oxidator staat hoger in de tabel dan de reductor (ΔV₀ = ${M.komma(b.ox.E0)} − ${M.komma(b.red.E0)} = ${M.komma(b.dV)} V > 0).`);
  if (Math.round(b.dV * 100) < 30) st.push('Let op: het verschil is klein (ΔV₀ kleiner dan 0,3 V). De reactie loopt dan niet helemaal af: er ontstaat een evenwicht. In een proef zie je soms weinig.');
  const t = b.tot;
  st.push(`<b>Halfreacties:</b><br>OX: ${M.alsReductie(b.ox)}${t.a > 1 ? ` &nbsp;(× ${t.a})` : ''}<br>RED: ${M.alsOxidatie(b.red)}${t.b > 1 ? ` &nbsp;(× ${t.b})` : ''}`);
  st.push(`<b>Elektronen gelijk maken:</b> ${b.ox.e === b.red.e ? `beide ${b.ox.e} e⁻, dus niets vermenigvuldigen.` : `${b.ox.e} en ${b.red.e} e⁻ worden allebei ${t.k}.`}`);
  st.push(`<b>Optellen${t.weggestreept ? ' en wegstrepen' : ''}:</b> ${t.vgl}`);
  if (b.ox.rechts.some(x => x[1] === 'OH⁻') && b.red.links.some(x => x[1] === 'H⁺')) st.push('De OH⁻ en H⁺ die ontstaan, vormen samen water.');
  if (isVwo()) st.push(`<b>Bronspanning</b> (als je er een cel van maakt): ΔV₀ = ${M.komma(b.dV)} V.`);
  if (b.d.includes('MnO₄⁻') && !b.d.includes('H⁺')) st.push('Let op: zonder zuur reageert permanganaat anders: er ontstaat bruinsteen (MnO₂).');
  return st;
}
function toonVrij() {
  const b = M.beoordeel(M.deeltjesVan([V.a, V.b]));
  if ($('#uitw')) $('#uitw').innerHTML = `<p class="naamgroot">${b.verloopt ? esc(b.tot.vgl) : b.neerslag ? `Er ontstaat een neerslag: ${esc(b.neerslag.vgl)}` : 'Er treedt geen redoxreactie op.'}</p><ol>${uitwerking(b).map(t => `<li>${t}</li>`).join('')}</ol>`;
  const geen = () => b.neerslag ? caption('Neerslag, geen redoxreactie', `Er ontstaat een ${b.neerslag.kleur} neerslag van ${b.neerslag.zout}. Er gaan geen elektronen over.`) : caption('Geen reactie', b.ox && b.red ? 'De sterkste oxidator staat niet boven de sterkste reductor.' : `Er is geen ${b.ox ? 'reductor' : 'oxidator'} die meedoet.`);
  if (V.beeld === 'elektronen' && b.verloopt) { toonAnim(b); caption('Elektronenoverdracht', `Elk geel bolletje is een elektron. ${b.tot.b} × ${b.red.red} geeft ${b.tot.k} e⁻ aan ${b.tot.a} × ${b.ox.ox}.`); return; }
  if (V.beeld === 'elektronen') { geenBeeld('Er treedt geen redoxreactie op: er gaan geen elektronen over.'); geen(); return; }
  toonTabel({aanwezig: b.d, ox: b.ox, red: b.red, alles: V.alles, pijl: b.verloopt});
  if (b.verloopt) caption('Er treedt een reactie op', 'De reductor (rechts) geeft elektronen aan de oxidator (links), die hoger in de tabel staat.'); else geen();
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const d = ids => M.deeltjesVan(ids), bo = ids => M.beoordeel(d(ids));
const WALK = [
  {id: 'r-overdracht', t: 'Elektronenoverdracht', anim: ['cuso4', 'zn'], b: () => ({aanwezig: d(['cuso4', 'zn']), ox: bo(['cuso4', 'zn']).ox, red: bo(['cuso4', 'zn']).red}), p: 'Bij een <b>redoxreactie</b> gaan elektronen van het ene deeltje naar het andere. Een <b>reductor</b> staat elektronen af, een <b>oxidator</b> neemt ze op. Zet je zink in een kopersulfaatoplossing, dan geeft Zn elektronen aan Cu²⁺: er slaat koper neer en het zink lost op.'},
  {id: 'r-half', t: 'Halfreacties', b: () => ({aanwezig: d(['cuso4', 'zn']), ox: bo(['cuso4', 'zn']).ox, red: bo(['cuso4', 'zn']).red}), p: 'Je schrijft de reactie op in twee <b>halfreacties</b>. Oxidator: Cu²⁺ + 2 e⁻ → Cu. Reductor: Zn → Zn²⁺ + 2 e⁻. Bij de oxidator staan de elektronen links, bij de reductor rechts. Atomen en lading moeten links en rechts gelijk zijn.'},
  {id: 'r-tabel', t: 'De redoxtabel', b: () => ({alles: true}), p: 'In de <b>redoxtabel</b> staan halfreacties met hun <b>standaardelektrodepotentiaal V₀</b>. Links staan de oxidatoren: hoe hoger, hoe sterker. Rechts de reductoren: hoe lager, hoe sterker. In deze tabel is F₂ de sterkste oxidator en K de sterkste reductor. In de Binas staan nog meer halfreacties, bijvoorbeeld Li (−3,04 V) onder K. De letter z betekent: als oxidator alleen in zuur milieu (met H⁺); b: alleen in neutraal of basisch milieu.'},
  {id: 'r-deeltjes', t: 'Welke deeltjes zijn er?', b: () => ({aanwezig: d(['kmno4z', 'fe2'])}), p: 'Stap 1: schrijf alle deeltjes op die aanwezig zijn, ook water. Een aangezuurde kaliumpermanganaatoplossing bevat K⁺, MnO₄⁻, H⁺ en SO₄²⁻. Een ijzer(II)sulfaatoplossing bevat Fe²⁺ en SO₄²⁻. In de tabel zie je ze vet.'},
  {id: 'r-sterkste', t: 'Sterkste oxidator en reductor', b: () => ({aanwezig: d(['kmno4z', 'fe2']), ox: bo(['kmno4z', 'fe2']).ox, red: bo(['kmno4z', 'fe2']).red}), p: 'Stap 2: zoek de <b>sterkste oxidator</b> (het hoogst in de linkerkolom) en de <b>sterkste reductor</b> (het laagst in de rechterkolom). Hier: MnO₄⁻ (met H⁺) en Fe²⁺. Let op: Fe²⁺ staat twee keer in de tabel, als oxidator en als reductor.'},
  {id: 'r-verloopt', t: 'Verloopt de reactie?', b: () => ({aanwezig: d(['hcl', 'cu']), ox: bo(['hcl', 'cu']).ox, red: bo(['hcl', 'cu']).red, pijl: false}), p: 'Stap 3: een redoxreactie verloopt als de oxidator <b>hoger</b> in de tabel staat dan de reductor (V₀ oxidator > V₀ reductor). Koper in zoutzuur: H⁺ (0,00 V) staat lager dan Cu (+0,34 V). Er gebeurt niets. Zink in zoutzuur reageert wel.'},
  {id: 'r-elektronen', t: 'Elektronen gelijk maken', anim: ['agno3', 'cu'], b: () => ({aanwezig: d(['agno3', 'cu']), ox: bo(['agno3', 'cu']).ox, red: bo(['agno3', 'cu']).red}), p: 'Stap 4: de reductor moet evenveel elektronen afstaan als de oxidator opneemt. Ag⁺ + e⁻ → Ag (× 2) en Cu → Cu²⁺ + 2 e⁻. Opgeteld: 2 Ag⁺ + Cu → 2 Ag + Cu²⁺. De elektronen vallen weg.'},
  {id: 'r-zuur', t: 'Halfreacties met H⁺ en H₂O', anim: ['kmno4z', 'fe2'], b: () => ({aanwezig: d(['kmno4z', 'fe2']), ox: bo(['kmno4z', 'fe2']).ox, red: bo(['kmno4z', 'fe2']).red}), p: 'Sommige halfreacties hebben H⁺ en H₂O nodig: MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O. Die werken alleen in zuur milieu. Met Fe²⁺ → Fe³⁺ + e⁻ (× 5): MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺. De paarse kleur verdwijnt.'},
  {id: 'r-metalen', t: 'Metalen en zuren', b: () => ({aanwezig: d(['hcl', 'mg']), ox: bo(['hcl', 'mg']).ox, red: bo(['hcl', 'mg']).red}), p: 'Onedele metalen (onder H₂ in de tabel) reageren met H⁺ uit een zuur: Mg + 2 H⁺ → Mg²⁺ + H₂. Je ziet gasbelletjes. Koper en kwik zijn halfedel, zilver en goud zijn edel. Ze staan boven H₂ in de tabel en reageren niet met zoutzuur. Koper reageert wel met verdund salpeterzuur: daar is NO₃⁻ (met H⁺) de oxidator.'},
  {id: 'r-water', t: 'Water als oxidator of reductor', b: () => ({aanwezig: d(['water', 'na']), ox: bo(['water', 'na']).ox, red: bo(['water', 'na']).red}), p: 'Water staat twee keer in de tabel. Met een heel sterke reductor, zoals natrium, is water de oxidator: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻. De oplossing wordt basisch. Daarom bewaar je natrium onder olie.'},
  {id: 'r-opstellen', t: 'Halfreacties zelf opstellen', vwo: true, b: () => ({aanwezig: ['Cr₂O₇²⁻', 'Cr³⁺', 'H⁺', 'H₂O'], alles: false}), p: 'Staat een halfreactie niet in de tabel, dan stel je hem zelf op (zuur milieu): 1. zet de deeltjes neer en maak de atomen behalve O en H kloppend; 2. maak O kloppend met H₂O; 3. maak H kloppend met H⁺; 4. maak de lading kloppend met e⁻. Voor Cr₂O₇²⁻ → 2 Cr³⁺ krijg je zo: Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O. In basisch milieu tel je daarna aan beide kanten OH⁻ op om de H⁺ weg te werken.'},
  {id: 'r-bron', t: 'Bronspanning', vwo: true, b: () => ({aanwezig: d(['cuso4', 'zn']), ox: bo(['cuso4', 'zn']).ox, red: bo(['cuso4', 'zn']).red}), p: 'Laat je de oxidator en reductor in twee halfcellen reageren, dan krijg je een elektrochemische cel. De <b>bronspanning</b> is ΔV₀ = V₀(oxidator) − V₀(reductor). Daniellcel: 0,34 − (−0,76) = 1,10 V. Meer over cellen in het lab <a href="../elektrochemielab/">Elektrochemie</a>.'},
];
const walk = () => WALK.filter(x => !x.vwo || isVwo());
let W = 0;
function gaStap(i) { W = i; const w = walk()[W]; if (w.anim) toonAnim(bo(w.anim)); else toonTabel(w.b()); caption(w.t, w.anim ? 'Elk geel bolletje is een elektron: het gaat van de reductor (links) naar de oxidator (rechts).' : `${W + 1} van ${walk().length}`); }
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.vwo || n === 'vwo')}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Stappenplan</h2><ol>
    <li>Schrijf alle deeltjes op, ook H₂O.</li><li>Zoek de sterkste oxidator (hoog, links) en de sterkste reductor (laag, rechts).</li>
    <li>Staat de oxidator hoger dan de reductor? Dan verloopt de reactie.</li><li>Schrijf beide halfreacties op en maak de elektronen gelijk.</li><li>Tel op en streep weg wat links en rechts staat.</li></ol></section>`;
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
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < walk().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Oxidator of reductor', ex: 'neemt of geeft elektronen', desc: 'Wat kan dit deeltje zijn?', soort: ['rol']},
  {id: 2, title: 'Halfreacties', ex: 'Cu²⁺ + 2 e⁻ → Cu', desc: 'Kies de juiste halfreactie.', soort: ['half']},
  {id: 3, title: 'Sterkste oxidator en reductor', ex: 'kijk in de tabel', desc: 'Welke deeltjes reageren in een mengsel?', soort: ['sterkste']},
  {id: 4, title: 'Verloopt de reactie?', ex: 'OX boven RED', desc: 'Ja of nee, met de tabel.', soort: ['verloopt']},
  {id: 5, title: 'Totaalreactie', ex: 'elektronen gelijk maken', desc: 'Kies de juiste totaalreactie.', soort: ['totaal']},
  {id: 6, title: 'Redox in zuur milieu', ex: 'MnO₄⁻, Cr₂O₇²⁻, H₂O₂', desc: 'Totaalreacties met H⁺ en H₂O.', soort: ['zuur']},
  {id: 7, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen.', soort: ['rol', 'half', 'sterkste', 'verloopt', 'totaal', 'zuur']},
  {id: 8, title: 'Halfreacties opstellen', ex: 'H₂O, H⁺ en e⁻', desc: 'Maak een halfreactie zelf kloppend.', soort: ['opstellen'], vwo: true},
  {id: 9, title: 'Bronspanning', ex: 'ΔV₀ = V₀(OX) − V₀(RED)', desc: 'Bereken de bronspanning.', soort: ['bron'], vwo: true},
  {id: 10, title: 'Alles door elkaar (vwo)', ex: 'vwo', desc: 'Vragen van alle onderdelen.', soort: ['half', 'sterkste', 'totaal', 'zuur', 'opstellen', 'bron'], vwo: true},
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
  caption(Q.label, Q.cap || 'Gebruik de redoxtabel: oxidatoren links, reductoren rechts.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, ...extra});
function bouwVraag(soort) {
  if (soort === 'rol') {
    const x = M.genRol(), opties = ['oxidator', 'reductor', 'allebei'], goed = x.rol === 'beide' ? 2 : opties.indexOf(x.rol);
    const uitleg = {oxidator: `${x.f} staat alleen links in de tabel: het kan elektronen opnemen.`, reductor: `${x.f} staat alleen rechts in de tabel: het kan elektronen afstaan.`, beide: `${x.f} staat links én rechts in de tabel.`}[x.rol];
    return {sleutel: 'r' + x.f, label: 'oxidator of reductor', resTekst: `${x.f}: ${opties[goed]}`, beeld: na => toonTabel({aanwezig: na ? [x.f] : [], alles: true}),
      prompt: `<div class="ask">Kan dit deeltje reageren als oxidator, als reductor of als allebei?</div><div class="mid">${esc(x.f)}</div>`,
      stappen: [keuze('Oxidator of reductor?', 'Zoek het deeltje in de tabel: links = oxidator, rechts = reductor.', 'altijd', opties, goed, opties.map(() => uitleg), {uitleg})]};
  }
  if (soort === 'half') {
    const x = M.genHalf();
    return {sleutel: 'h' + x.goed, label: 'halfreactie', resTekst: x.goed, beeld: na => toonTabel({aanwezig: na ? [x.alsOx ? x.h.red : x.h.ox] : [], alles: true}),
      prompt: `<div class="ask">Welke halfreactie is juist voor ${esc(x.alsOx ? x.h.red : x.h.ox)} als ${x.alsOx ? 'reductor' : 'oxidator'}?</div>`,
      stappen: [keuze('Halfreactie', x.alsOx ? 'Een reductor staat elektronen af: de e⁻ staan rechts. Tel atomen en lading.' : 'Een oxidator neemt elektronen op: de e⁻ staan links. Tel atomen en lading.', 'altijd', x.opties, x.opties.indexOf(x.goed), x.opties.map(() => 'Controleer de kant van de elektronen en tel de lading links en rechts.'))]};
  }
  if (soort === 'sterkste') {
    const b = M.genMengsel(x => x.ox && x.red), vul = (l, goed) => { const k = [...new Set([goed, ...l, ...b.d])].slice(0, Math.max(4, new Set(l).size)); return b.d.filter(x => k.includes(x)); },   // altijd genoeg keuzes: vul aan met andere aanwezige deeltjes
      oxen = vul(b.oxen.map(h => h.ox), b.ox.ox), reds = vul(b.reds.map(h => h.red), b.red.red).filter(x => x !== 'H₂O' || b.red.E0 < 1.23);   // staat water lager dan de reductor, dan is water geen eerlijke afleider
    return {sleutel: 's' + b.ids.join(), label: 'sterkste', resTekst: `OX ${b.ox.ox}, RED ${b.red.red}`, beeld: na => toonTabel({aanwezig: b.d, ox: na ? b.ox : null, red: na ? b.red : null, pijl: na && b.verloopt}),
      cap: 'De vetgedrukte deeltjes zijn aanwezig.',
      prompt: `<div class="ask">Je voegt deze stoffen samen.</div><div class="mid">${esc(b.namen.join(' + '))}</div>`,
      stappen: [keuze('Wat is de sterkste oxidator?', 'De oxidator die het hoogst in de linkerkolom staat. Let op de z: die halfreactie geldt alleen met H⁺.', 'altijd', oxen, oxen.indexOf(b.ox.ox), oxen.map(() => 'Kijk welke aanwezige oxidator het hoogst staat.')),
        keuze('Wat is de sterkste reductor?', 'De reductor die het laagst in de rechterkolom staat.', 'altijd', reds, reds.indexOf(b.red.red), reds.map(() => 'Kijk welke aanwezige reductor het laagst staat.'))]};
  }
  if (soort === 'verloopt') {
    const ja = Math.random() < .5, b = M.genMengsel(x => x.ox && x.red && x.verloopt === ja);
    return {sleutel: 'v' + b.ids.join(), label: 'verloopt', resTekst: `${b.namen.join(' + ')}: ${b.verloopt ? 'ja' : 'nee'}`, beeld: na => toonTabel({aanwezig: b.d, ox: b.ox, red: b.red, pijl: na && b.verloopt}),
      prompt: `<div class="ask">Treedt er een redoxreactie op?</div><div class="mid">${esc(b.namen.join(' + '))}</div>`,
      stappen: [getal('V₀ van de sterkste oxidator', `Het hoogste omkaderde deeltje links.`, 'full', b.ox.E0, {dec: true, label: 'V₀ (V)'}),
        keuze('Verloopt de reactie?', 'Ja als de oxidator hoger staat dan de reductor: V₀(OX) > V₀(RED).', 'altijd', ['ja', 'nee'], b.verloopt ? 0 : 1, ['', ''].map(() => `V₀(OX) = ${M.volt(b.ox.E0)}, V₀(RED) = ${M.volt(b.red.E0)}.`), {uitleg: b.verloopt ? b.tot.vgl : ''})]};
  }
  if (soort === 'totaal' || soort === 'zuur') {
    const b = M.genMengsel(x => x.verloopt && (soort === 'zuur' ? x.ox.voorwaarde === 'zuur' && x.ox.ox !== 'H⁺' : true)), o = M.totaalOpties(b);
    return {sleutel: 't' + b.ids.join(), label: soort === 'zuur' ? 'zuur milieu' : 'totaalreactie', resTekst: b.tot.vgl, beeld: na => na ? toonAnim(b) : toonTabel({aanwezig: b.d, ox: R.support === 'full' ? b.ox : null, red: R.support === 'full' ? b.red : null, pijl: false}),
      prompt: `<div class="ask">Geef de totaalreactie.</div><div class="mid">${esc(b.namen.join(' + '))}</div>`,
      extra: uitwerking(b),
      stappen: [
        keuze('Hoeveel elektronen draagt de reactie in totaal over?', `OX neemt ${b.ox.e} e⁻ op, RED staat ${b.red.e} e⁻ af. Zoek het kleinste gemeenschappelijke veelvoud.`, 'medium', [...new Set([b.tot.k, b.ox.e + b.red.e, b.ox.e * b.red.e, Math.max(b.ox.e, b.red.e)])].sort((x, y) => x - y).map(String), [...new Set([b.tot.k, b.ox.e + b.red.e, b.ox.e * b.red.e, Math.max(b.ox.e, b.red.e)])].sort((x, y) => x - y).indexOf(b.tot.k), [], {}),
        keuze('Totaalreactie', 'Halfreacties × de juiste factor, optellen, en wegstrepen wat links en rechts staat.', 'altijd', o.opties, o.opties.indexOf(o.goed), o.opties.map(() => 'Controleer: zijn de elektronen gelijk gemaakt, staat alles aan de goede kant en is weggestreept wat aan beide kanten staat?'))]};
  }
  if (soort === 'opstellen') {
    const x = M.genOpstellen(), h = x.h;
    return {sleutel: 'o' + h.id, label: 'opstellen', resTekst: M.alsReductie(h), beeld: na => na ? toonTabel({aanwezig: [h.ox, h.red], ox: h, alles: false, pijl: false}) : geenBeeld('Stel de halfreactie zelf op.'),
      prompt: `<div class="ask">Maak deze halfreactie kloppend (zuur milieu).</div><div class="mid">${x.ox[0] > 1 ? x.ox[0] + ' ' : ''}${esc(x.ox[1])} → ${h.rechts[0][0] > 1 ? h.rechts[0][0] + ' ' : ''}${esc(h.rechts[0][1])}</div>`,
      extra: [`${M.alsReductie(h)}`],
      stappen: [getal('Hoeveel H₂O komen erbij?', 'Maak de O-atomen kloppend met H₂O.', 'altijd', x.h2o, {label: 'Aantal H₂O'}),
        getal('Hoeveel H⁺ komen erbij?', 'Maak de H-atomen kloppend met H⁺.', 'altijd', x.hplus, {label: 'Aantal H⁺'}),
        getal('Hoeveel elektronen?', 'Tel de lading links en rechts; het verschil vul je aan met e⁻.', 'altijd', x.e, {label: 'Aantal e⁻'})]};
  }
  // bron
  const b = M.genMengsel(x => x.verloopt);
  return {sleutel: 'b' + b.ids.join(), label: 'bronspanning', resTekst: `ΔV₀ = ${M.komma(b.dV)} V`, beeld: () => toonTabel({aanwezig: b.d, ox: b.ox, red: b.red}),
    prompt: `<div class="ask">Bereken de bronspanning van een cel met deze stoffen.</div><div class="mid">${esc(b.namen.join(' + '))}</div>`,
    stappen: [getal('ΔV₀ (in V)', 'ΔV₀ = V₀(oxidator) − V₀(reductor). Let op min-tekens.', 'altijd', b.dV, {dec: true, label: 'ΔV₀ (V)', fout: v => Math.abs(v - (b.ox.E0 + b.red.E0)) < .005 ? 'Je telt op. Trek V₀(reductor) af van V₀(oxidator).' : Math.abs(v + b.dV) < .005 ? 'Andersom: oxidator min reductor.' : ''})]};
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level), klaar = Q.stap >= Q.stappen.length;
  let html = `<div class="qhead"><span>${levels().indexOf(L) + 1}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${Q.label}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt">${Q.prompt}</div>`;
  Q.stappen.forEach((s, i) => {
    if (i > Q.stap) return;
    const af = i < Q.stap;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${s.titel}</h3>${af ? '' : hint(s.hint)}`;
    if (s.soort === 'keuze') html += `<div class="choices${s.opties.some(o => o.length > 30) ? ' lang' : ''}">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''} ${(s.fouteKeuzes || []).includes(k) ? 'no' : ''}" data-s="${i}" data-k="${k}" ${af || (s.fouteKeuzes || []).includes(k) ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.label || 'Antwoord'}</label><input id="in${i}" inputmode="${s.dec ? 'decimal' : 'numeric'}" autocomplete="off" ${af ? `disabled value="${s.dec ? M.komma(s.juist) : s.juist}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? (s.verklapt ? 'bad' : 'good') : ''}" id="fb${i}" aria-live="polite">${af ? (s.verklapt ? `<b>Niet goed.</b> Het juiste antwoord is <b>${esc(antwoord(s))}</b>. ${s.goedTekst || ''}` : `<b>Goed.</b> ${s.goedTekst || ''}`) : ''}</div>`;
    if (i === Q.stappen.length - 1) html += `<div id="nextwrap"></div>`;
    html += `</section>`;
  });
  if (klaar && Q.extra) html += `<section class="card"><h3>Uitwerking</h3><ol class="uitwerking">${Q.extra.map(t => `<li>${t}</li>`).join('')}</ol></section>`;
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; zetTab('oefen'); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => {
    const i = +b.dataset.s, k = +b.dataset.k, s = Q.stappen[i];
    if (k === s.goed) { s.goedTekst = s.uitleg ? esc(s.uitleg) : ''; stapGoed(i); }
    else { Q.fout = true; (s.fouteKeuzes ||= []).push(k); b.classList.add('no'); b.disabled = true; if (tweedeFout(s)) { s.goedTekst = esc(s.uitleg || s.fouten[k] || ''); stapGoed(i); return; } const fb = $('#fb' + i); fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(s.hint)} Probeer het nog een keer.`; }
  });
  $('#left').querySelectorAll('form[data-f]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); controleer(+f.dataset.f); }));
  if (!klaar && Q.focus) ($('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`))?.focus();
  if (klaar) eindVraag();
}
// eerste fout: een hint; tweede fout: het antwoord
const tweedeFout = s => { s.mis = (s.mis || 0) + 1; return s.verklapt = s.mis >= 2; };
const antwoord = s => s.soort === 'keuze' ? s.opties[s.goed] : s.dec ? M.komma(s.juist) : String(s.juist);
function controleer(i) {
  const s = Q.stappen[i], fb = $('#fb' + i), tekst = $('#in' + i).value.trim().replace(',', '.').replace('−', '-').replace(/\s*V$/i, '');
  const v = Number(tekst);
  if (!tekst || !Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>Geen getal.</b> Typ een getal.'; return; }
  const goed = s.dec ? Math.abs(v - s.juist) < .006 : v === s.juist;
  if (!goed) { Q.fout = true; if (tweedeFout(s)) { s.goedTekst = esc(s.hint); stapGoed(i); return; } fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(s.fout?.(v) || s.hint)} Probeer het nog een keer.`; return; }
  stapGoed(i);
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
/* Komt de leerling terug van een link in een hulptekst, dan gaat Uitleg open bij de stap waar hij was. */
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
