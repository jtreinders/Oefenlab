/* =====================================================================
   Industriële chemie (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Rekenwerk in model.js; tekeningen in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'industrie';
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
const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'een recyclestroom berekenen en rendement over meer stappen'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { beeld(T.blokschema(M.proces('ammoniak'))); caption('Leerpad', 'Kies een onderdeel.'); }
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
if (!V || !V.mode) V = {mode: 'blok', p: 'ammoniak', P: 10, c: 15, m: 1000, rd: 80};
const PROC = M.PROCESSEN.map(p => [p.id, p.naam]);
function renderVrij() {
  const p = M.proces(V.p) || M.PROCESSEN[0], rec = p.conversie < 100;
  let f = `<div><label for="vp">Proces</label><select id="vp">${opt(PROC, p.id)}</select></div>`;
  if (V.mode === 'blok') f += `<div class="rij"><div><label for="vP">Productie ${esc(p.rechts[p.gewenst][2])} (ton per uur)</label><select id="vP">${opt([1, 5, 10, 20, 50, 100].map(x => [x, String(x)]), V.P)}</select></div>
      ${rec ? `<div><label for="vc">Omzetting per doorgang: <output id="vco">${V.c} %</output></label><input type="range" id="vc" min="5" max="100" step="5" value="${V.c}"></div>` : '<p class="small">Hier reageert alles in één keer: er is geen recycling nodig.</p>'}</div>`;
  if (V.mode === 'rend') f += `<div class="rij"><div><label for="vm">Massa ${esc(p.links[0][2])} (kg)</label><select id="vm">${opt([100, 250, 500, 1000, 2000, 5000].map(x => [x, String(x)]), V.m)}</select></div>
      <div><label for="vrd">Rendement: <output id="vrdo">${V.rd} %</output></label><input type="range" id="vrd" min="10" max="100" step="5" value="${V.rd}"></div></div>`;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een proces uit de chemische industrie. Bekijk het blokschema met de massastromen, de atoomeconomie of het rendement. Verander de instellingen en kijk wat er gebeurt.</p></div></details></div>
    <div class="seg" role="group" aria-label="Wat wil je zien?">${[['blok', 'Blokschema'], ['ae', 'Atoomeconomie'], ['rend', 'Rendement']].map(([k, n]) => `<button type="button" data-m="${k}" aria-pressed="${V.mode === k}">${n}</button>`).join('')}</div>
    <div class="vrijform" style="margin-top:12px">${f}</div></section>
    <section class="card"><h3>Wat zie je?</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.mode = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  $('#vp').onchange = e => { V.p = e.target.value; V.c = M.proces(V.p).conversie < 100 ? M.proces(V.p).conversie : V.c; bewaar('vrij', V); renderVrij(); };
  $('#vP')?.addEventListener('change', e => { V.P = +e.target.value; bewaar('vrij', V); toonVrij(); });
  $('#vm')?.addEventListener('change', e => { V.m = +e.target.value; bewaar('vrij', V); toonVrij(); });
  $('#vc')?.addEventListener('input', e => { V.c = +e.target.value; $('#vco').textContent = V.c + ' %'; bewaar('vrij', V); toonVrij(); });
  $('#vrd')?.addEventListener('input', e => { V.rd = +e.target.value; $('#vrdo').textContent = V.rd + ' %'; bewaar('vrij', V); toonVrij(); });
  toonVrij();
}
function toonVrij() {
  const p = M.proces(V.p) || M.PROCESSEN[0], gew = p.rechts[p.gewenst];
  const st = [`<b>Reactie:</b> ${esc(M.vergelijking(p))}`, `<b>Omstandigheden:</b> ${esc(p.voorwaarde)}.`];
  if (V.mode === 'blok') {
    const c = p.conversie < 100 ? V.c : 100, b = M.blokschema(p, V.P, c);
    beeld(T.blokschema(p, {massa: b}));
    st.push(`<b>Verse grondstoffen (1):</b> ${b.vers.map(x => `${K(x.m, 1)} t ${esc(x.n)}`).join(' + ')} = ${K(b.s1, 1)} t per uur.`);
    st.push(`<b>Massabehoud:</b> wat er vers in gaat, komt er als product${b.bij.length ? ' en bijproduct' : ''} weer uit: ${K(b.s1, 1)} = ${K(b.s4, 1)}${b.bij.length ? ' + ' + K(b.s5, 1) : ''} t per uur.`);
    if (c < 100) st.push(`<b>Recycling (6):</b> per doorgang reageert ${c} %. De rest (${K(b.s6, 1)} t per uur) gaat terug naar de reactor. Hoe kleiner de omzetting, hoe groter de recyclestroom.`);
    st.push(`<b>Scheiding:</b> ${esc(p.scheiding)}.`);
    caption(p.naam, 'Blokschema met massastromen in ton per uur');
  } else if (V.mode === 'ae') {
    beeld(T.atoomeconomie(p));
    st.push(`<b>Massa beginstoffen:</b> ${p.links.map(([c, f]) => `${c > 1 ? c + ' × ' : ''}${K(M.molmassa(f), 2)}`).join(' + ')} = ${K(M.massaLinks(p), 2)} u.`);
    st.push(`<b>Massa gewenst product:</b> ${gew[0] > 1 ? gew[0] + ' × ' : ''}${K(M.molmassa(gew[1]), 2)} = ${K(M.massaGewenst(p), 2)} u (${esc(gew[2])}).`);
    st.push(`<b>Atoomeconomie</b> = ${K(M.massaGewenst(p), 2)} / ${K(M.massaLinks(p), 2)} × 100 % = <b>${K(M.atoomeconomie(p), 1)} %</b>.`);
    if (p.bijTekst) st.push(`Bijproduct: ${esc(p.bijTekst)}.`);
    caption(p.naam, 'Welk deel van de atomen komt in het gewenste product?');
  } else {
    const theo = M.theoretisch(p, V.m), w = theo * V.rd / 100, inM = V.m / M.molmassa(p.links[0][1]) / p.links[0][0] * M.massaLinks(p);
    beeld(T.rendement(theo, w));
    st.push(`<b>Theoretische opbrengst:</b> ${V.m} kg ${esc(p.links[0][2])} = ${K(V.m / M.molmassa(p.links[0][1]), 2)} kmol. Molverhouding ${p.links[0][0]} : ${gew[0]}, dus ${K(theo / M.molmassa(gew[1]), 2)} kmol ${esc(gew[2])} = ${K(theo, 1)} kg.`);
    st.push(`<b>Werkelijke opbrengst</b> bij ${V.rd} % rendement: ${K(w, 1)} kg.`);
    st.push(`<b>E-factor:</b> ${K(inM, 0)} kg beginstoffen, ${K(w, 0)} kg product, dus ${K(inM - w, 0)} kg afval: E = ${K((inM - w) / w, 1)} kg afval per kg product.`);
    if (p.links.length > 1) st.push(`Aanname: de andere beginstoffen zijn precies genoeg aanwezig.`);
    caption(p.naam, 'Theoretische en werkelijke opbrengst');
  }
  st.push(esc(p.info));
  $('#uitw').innerHTML = `<ol>${st.map(t => `<li>${t}</li>`).join('')}</ol>`;
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const AM = M.proces('ammoniak');
const WALK = [
  {id: 'b-schema', t: 'Een blokschema', b: () => T.blokschema(AM), p: 'Een chemische fabriek teken je als <b>blokschema</b>. Elk blok is een stap: een reactor (R) waarin de reactie plaatsvindt en een scheidingsruimte (S) waarin de stoffen worden gescheiden. De pijlen zijn de <b>stofstromen</b>; bij elke pijl staat welke stoffen erin zitten. Rechts: de productie van ammoniak.'},
  {id: 'b-continu', t: 'Continu of batch', b: () => T.blokschema(M.proces('methanol')), p: 'Grote fabrieken werken meestal <b>continu</b>: er gaat steeds grondstof in en er komt steeds product uit. Bij een <b>batchproces</b> maak je steeds een portie, zoals in een brouwerij. Een continu proces is goedkoper per kilogram, maar minder flexibel.'},
  {id: 'b-recycling', t: 'Recycling', b: () => T.blokschema(AM, {vraag: 6}), p: 'Bij een evenwichtsreactie reageert per doorgang maar een deel van de grondstoffen. De stoffen die niet hebben gereageerd, worden na de scheiding <b>teruggevoerd</b> naar de reactor (stroom 6). Zo gaat er uiteindelijk bijna niets verloren.'},
  {id: 'b-massabalans', t: 'Massabalans', b: () => T.blokschema(M.proces('ester'), {massa: M.blokschema(M.proces('ester'), 10, 50)}), p: 'In een fabriek die continu draait, geldt <b>massabehoud</b>: wat er vers in gaat, komt er als product en bijproduct weer uit. Hier: verse grondstoffen = ester + water. De recyclestroom draait rond en telt niet mee voor wat er in en uit gaat.'},
  {id: 'g-rendement', t: 'Rendement', b: () => T.rendement(1000, 820), p: 'Het <b>rendement</b> vergelijkt wat je echt krijgt met wat je volgens de reactievergelijking maximaal kunt krijgen: rendement = werkelijke opbrengst / theoretische opbrengst × 100 %. De theoretische opbrengst bereken je met de molverhouding.'},
  {id: 'g-atoomeconomie', t: 'Atoomeconomie', b: () => T.atoomeconomie(M.proces('ethanol-v')), p: 'De <b>atoomeconomie</b> zegt welk deel van de massa van de beginstoffen in het gewenste product terechtkomt: atoomeconomie = massa gewenst product / massa alle beginstoffen × 100 %. Je rekent met de molaire massa\'s en de coëfficiënten uit de reactievergelijking. Bij vergisting is de atoomeconomie 51,1 %: bijna de helft van de massa komt in CO₂ terecht.'},
  {id: 'g-efactor', t: 'E-factor', b: () => T.efactor(100, 25), p: 'De <b>E-factor</b> (environmental factor) is het aantal kilogram afval per kilogram product: E = massa afval / massa product. Hoe kleiner, hoe beter. Bulkchemie haalt vaak minder dan 1; bij medicijnen is 25 tot 100 normaal.'},
  {id: 'g-groen', t: 'Groene chemie', b: () => T.atoomeconomie(M.proces('eo-oud')), p: '<b>Groene chemie</b> wil processen schoner maken: weinig afval, een hoge atoomeconomie, katalysatoren in plaats van hulpstoffen die opraken, hernieuwbare grondstoffen, weinig energie (lage temperatuur en druk) en veilige stoffen. Vergelijk de oude route naar epoxyethaan (25,5 %) met de directe oxidatie (100 %).'},
  {id: 'v-stappen', t: 'Rendement over meer stappen', vwo: true, b: () => T.rendement(100, 72), p: 'Gaat een product door meer stappen, dan vermenigvuldig je de rendementen: twee stappen van 90 % en 80 % geven 0,90 × 0,80 = 0,72, dus 72 %. Daarom zoekt de industrie routes met zo weinig mogelijk stappen.'},
  {id: 'v-recycle', t: 'Recyclestroom berekenen', vwo: true, b: () => T.blokschema(AM, {massa: M.blokschema(AM, 10, 25)}), p: 'Reageert per doorgang een fractie <i>c</i> van wat de reactor in gaat, dan geldt in een stabiele fabriek: verse grondstof = <i>c</i> × stroom naar de reactor. Bij 10 ton per uur vers en 25 % omzetting gaat er 40 ton per uur de reactor in; 30 ton per uur wordt teruggevoerd.'},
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
  <section class="card uitleg"><h2>De formules</h2><ul>
    <li><b>Rendement</b> = werkelijke opbrengst / theoretische opbrengst × 100 %</li>
    <li><b>Atoomeconomie</b> = massa gewenst product / massa beginstoffen × 100 %</li>
    <li><b>E-factor</b> = massa afval / massa product</li>
    <li><b>Massabalans</b>: massa erin = massa eruit</li></ul>
    <p class="small">Molaire massa's en molverhoudingen oefen je in het <a href="../massalab.html">Massalab</a>.</p></section>`;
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
  {id: 1, title: 'Blokschema lezen', ex: 'welke stoffen in stroom 3?', desc: 'Welke stoffen zitten in een stroom?', soort: ['stroom']},
  {id: 2, title: 'Massabalans', ex: 'erin = eruit', desc: 'Bereken een ontbrekende massastroom.', soort: ['balans']},
  {id: 3, title: 'Rendement', ex: 'werkelijk / theoretisch', desc: 'Bereken de theoretische opbrengst en het rendement.', soort: ['rend']},
  {id: 4, title: 'Atoomeconomie', ex: 'gewenst / beginstoffen', desc: 'Bereken de atoomeconomie uit de reactievergelijking.', soort: ['ae']},
  {id: 5, title: 'E-factor', ex: 'kg afval per kg product', desc: 'Bereken de E-factor.', soort: ['efac']},
  {id: 6, title: 'Groene chemie', ex: 'welk proces is groener?', desc: 'Beoordeel processen met de principes van groene chemie.', soort: ['groen']},
  {id: 7, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen.', soort: ['stroom', 'balans', 'rend', 'ae', 'efac', 'groen']},
  {id: 8, title: 'Recyclestroom berekenen', ex: 'omzetting per doorgang', desc: 'Hoe groot is de stroom die wordt teruggevoerd?', soort: ['recycle'], vwo: true},
  {id: 9, title: 'Rendement over meer stappen', ex: '0,90 × 0,80', desc: 'Bereken het totale rendement.', soort: ['totaal'], vwo: true},
  {id: 10, title: 'Alles door elkaar (vwo)', ex: 'vwo', desc: 'Vragen van alle onderdelen.', soort: ['stroom', 'balans', 'rend', 'ae', 'efac', 'groen', 'recycle', 'totaal'], vwo: true},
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
    <p class="small">Je voortgang blijft bewaard in deze browser. Rond af zoals gevraagd; een kleine afrondingsafwijking wordt goed gerekend.</p></section>`;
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
const GROEN = [
  {v: 'Welk principe van groene chemie pas je toe als je een katalysator gebruikt in plaats van een hulpstof die opraakt?', g: 'minder afval: een katalysator wordt niet verbruikt', f: ['hernieuwbare grondstoffen gebruiken', 'een hogere temperatuur gebruiken', 'meer stappen in het proces']},
  {v: 'Waarom is ethanol uit suikerriet groener dan ethanol uit etheen, terwijl de atoomeconomie lager is?', g: 'de grondstof is hernieuwbaar', f: ['er ontstaat geen CO₂', 'de reactie is sneller', 'er is geen scheiding nodig']},
  {v: 'Welke verandering maakt een proces groener?', g: 'werken bij lagere temperatuur en druk', f: ['een extra reactiestap toevoegen', 'een giftig oplosmiddel gebruiken', 'het bijproduct storten']},
  {v: 'Een proces heeft een atoomeconomie van 100 %. Wat betekent dat?', g: 'alle atomen van de beginstoffen komen in het product', f: ['het rendement is 100 %', 'er is geen energie nodig', 'de E-factor is altijd 0']},
  {v: 'Waarom is de E-factor in de praktijk vaak hoger dan je uit de atoomeconomie verwacht?', g: 'het rendement is lager dan 100 % en er zijn oplosmiddelen en hulpstoffen', f: ['de molaire massa\'s kloppen niet', 'atoomeconomie houdt al rekening met afval', 'producten wegen meer dan beginstoffen']},
  {v: 'Hoe kun je een bijproduct gebruiken zodat het geen afval meer is?', g: 'het verkopen of als grondstof in een ander proces gebruiken', f: ['het verbranden', 'het lozen in water', 'het opslaan in de fabriek']},
  {v: 'Welke waterstof heet "groen"?', g: 'waterstof uit elektrolyse met stroom uit zon of wind', f: ['waterstof uit aardgas zonder CO₂-opslag', 'waterstof uit aardgas met CO₂-opslag', 'waterstof uit steenkool']},
];
function bouwVraag(soort) {
  if (soort === 'stroom') {
    const g = M.genStroom(), p = g.p, alle = [...p.links.map(x => x[2]), ...p.rechts.map(x => x[2])];
    const goed = g.stoffen.join(', '), st = M.stromen(p);
    const fout = [st[1].join(', '), st[4].join(', '), [...st[1], ...st[4]].join(', '), st[5].join(', '), alle.join(', ')];
    const k = mix(goed, fout);
    return {sleutel: 's' + p.id + g.s, label: 'blokschema', resTekst: `${p.naam}, stroom ${g.s}: ${goed}`, beeld: na => beeld(T.blokschema(p, {vraag: g.s, verberg: na ? null : g.s})),
      cap: p.naam, prompt: `<div class="ask">Productie van ${esc(p.rechts[p.gewenst][2])}: ${esc(M.vergelijking(p))}. ${p.conversie < 100 ? 'Per doorgang reageert maar een deel.' : ''}</div><div class="mid">Welke stoffen zitten in stroom ${g.s}?</div>`,
      stappen: [keuze(`Stroom ${g.s}`, {3: 'Uit de reactor komen de producten én de beginstoffen die niet hebben gereageerd.', 4: 'Dit is de uitgang voor het gewenste product.', 5: 'Hier gaan de andere producten weg.', 6: 'Wat wordt na de scheiding teruggestuurd naar de reactor?'}[g.s], 'altijd', k.o, k.g, k.o.map(() => 'Volg de pijl: waar komt de stroom vandaan en wat is daar gebeurd?'))],
      extra: [`Stroom ${g.s}: ${esc(goed)}. Scheiding: ${esc(p.scheiding)}.`]};
  }
  if (soort === 'balans') {
    const g = M.genMassabalans(), p = g.p, b = g.b, bij = p.rechts.length > 1;
    const s1 = M.r1(b.s1), s4 = M.r1(b.s4), s6 = M.r1(b.s6);
    if (bij && Math.random() < 0.6) {
      const juist = M.r1(s1 - s4);
      return {sleutel: 'b5' + p.id + g.P, label: 'massabalans', resTekst: `stroom 5 = ${K(s1)} − ${K(s4)} = ${K(juist)} t/h`, beeld: () => beeld(T.blokschema(p, {massa: {...b, s1, s4, s5: NaN, s2: s1 + s6, s3: s1 + s6, s6}, verberg: 5, vraag: 5})), cap: p.naam,
        prompt: `<div class="ask">${esc(M.vergelijking(p))}. Er gaat ${K(s1)} ton per uur verse grondstof in (stroom 1) en er komt ${K(s4)} ton per uur ${esc(p.rechts[p.gewenst][2])} uit (stroom 4).</div><div class="mid">Hoeveel ton per uur bijproduct komt er uit (stroom 5)?</div>`,
        stappen: [keuze('Welke regel gebruik je?', 'Er verdwijnt geen massa.', 'full', ['massa erin = massa eruit', 'massa eruit is altijd kleiner', 'de recyclestroom telt mee als uitgang'], 0, ['', 'Massa blijft behouden.', 'De recyclestroom blijft binnen de fabriek.']),
          getal('Stroom 5 (ton per uur, één decimaal)', 'Trek het product af van wat erin gaat.', 'altijd', juist, {label: 'Ton per uur', tol: 0.15})], extra: [`${K(s1)} − ${K(s4)} = ${K(juist)} ton per uur.`]};
    }
    const juist = M.r1(s1 + s6);
    return {sleutel: 'b2' + p.id + g.P + g.c, label: 'massabalans', resTekst: `stroom 2 = ${K(s1)} + ${K(s6)} = ${K(juist)} t/h`, beeld: () => beeld(T.blokschema(p, {massa: {...b, s1, s6, s2: NaN}, verberg: 2, vraag: 2})), cap: p.naam,
      prompt: `<div class="ask">${esc(M.vergelijking(p))}. Er gaat ${K(s1)} ton per uur verse grondstof in (stroom 1) en ${K(s6)} ton per uur wordt teruggevoerd (stroom 6).</div><div class="mid">Hoeveel ton per uur gaat de reactor in (stroom 2)?</div>`,
      stappen: [getal('Stroom 2 (ton per uur, één decimaal)', 'Bij het mengpunt komen stroom 1 en 6 samen.', 'altijd', juist, {label: 'Ton per uur', tol: 0.15})], extra: [`${K(s1)} + ${K(s6)} = ${K(juist)} ton per uur.`]};
  }
  if (soort === 'rend') {
    const g = M.genRendement(), p = g.p, [cb, fb, nb] = p.links[0], [cp, fp, np] = p.rechts[p.gewenst];
    const Mb = M.r2(M.molmassa(fb)), Mp = M.r2(M.molmassa(fp)), theo = M.r1(g.m / Mb * cp / cb * Mp), rd = M.r1(100 * g.werkelijk / theo);
    return {sleutel: 'r' + p.id + g.m, label: 'rendement', resTekst: `${g.werkelijk} / ${K(theo)} × 100 % = ${K(rd)} %`, beeld: na => beeld(T.rendement(theo, g.werkelijk, {verberg: !na, verbergTheo: !na})), cap: p.naam,
      prompt: `<div class="ask">${esc(M.vergelijking(p))}. Uit ${g.m} kg ${esc(nb)} ontstaat ${g.werkelijk} kg ${esc(np)}.${p.links.length > 1 ? ' De andere beginstoffen zijn in overmaat.' : ''}</div><div class="mid">Bereken het rendement.</div>`,
      stappen: [getal(`Hoeveel kmol ${esc(nb)} is ${g.m} kg? (twee decimalen)`, `Deel door de molaire massa: ${K(Mb, 2)} kg/kmol.`, 'full', M.r2(g.m / Mb), {label: 'kmol', tol: 0.02}),
        getal(`Theoretische opbrengst ${esc(np)} in kg (één decimaal)`, `Molverhouding ${nb} : ${np} = ${cb} : ${cp}. Vermenigvuldig met ${K(Mp, 2)} kg/kmol.`, 'medium', theo, {label: 'kg', tol: Math.max(0.3, theo * 0.004)}),
        getal('Rendement in procent (één decimaal)', 'Werkelijk / theoretisch × 100 %.', 'altijd', rd, {label: '%', tol: 0.25})],
      extra: [`${g.m} kg / ${K(Mb, 2)} = ${K(g.m / Mb, 2)} kmol ${esc(nb)} → ${K(g.m / Mb * cp / cb, 2)} kmol ${esc(np)} × ${K(Mp, 2)} = ${K(theo)} kg.`, `Rendement = ${g.werkelijk} / ${K(theo)} × 100 % = ${K(rd)} %.`]};
  }
  if (soort === 'ae') {
    const g = M.genAtoomeconomie(), p = g.p, mL = M.r2(g.mIn), mG = M.r2(g.mGew), ae = M.r1(100 * mG / mL), gew = p.rechts[p.gewenst];
    return {sleutel: 'a' + p.id, label: 'atoomeconomie', resTekst: `${p.naam}: ${K(ae)} %`, beeld: na => beeld(T.atoomeconomie(p, {verberg: !na})), cap: p.naam,
      prompt: `<div class="ask">Gewenst product: ${esc(gew[2])}.</div><div class="mid">${esc(M.vergelijking(p))}</div>`,
      stappen: [getal('Massa van alle beginstoffen in u (twee decimalen)', `Tel op met de coëfficiënten: ${p.links.map(([c, f]) => `${c > 1 ? c + ' × ' : ''}${M.mooi(f)}`).join(' + ')}.`, 'medium', mL, {label: 'u', tol: 0.1}),
        getal(`Massa van het gewenste product in u (twee decimalen)`, `${gew[0] > 1 ? gew[0] + ' × ' : ''}${M.mooi(gew[1])}`, 'full', mG, {label: 'u', tol: 0.1}),
        getal('Atoomeconomie in procent (één decimaal)', 'Massa gewenst product / massa beginstoffen × 100 %.', 'altijd', ae, {label: '%', tol: 0.25})],
      extra: [`Beginstoffen: ${K(mL, 2)} u. Gewenst: ${K(mG, 2)} u. Atoomeconomie = ${K(mG, 2)} / ${K(mL, 2)} × 100 % = ${K(ae)} %.`]};
  }
  if (soort === 'efac') {
    const g = M.genEfactor(), e = M.r1(g.afval / g.prod);
    return {sleutel: 'e' + g.prod + g.afval, label: 'E-factor', resTekst: `${g.afval} / ${g.prod} = ${K(e)}`, beeld: na => na ? beeld(T.efactor(g.prod, g.afval)) : geenBeeld('Het beeld verschijnt na je antwoord.'), cap: 'E-factor',
      prompt: `<div class="ask">Een fabriek gebruikt per dag ${g.inMassa} kg grondstoffen en hulpstoffen en maakt ${g.prod} kg product. De rest is afval.</div><div class="mid">Bereken de E-factor.</div>`,
      stappen: [getal('Massa afval in kg', 'Alles wat erin gaat en geen product wordt, is afval.', 'medium', g.afval, {label: 'kg'}),
        getal('E-factor (één decimaal)', 'Massa afval / massa product.', 'altijd', e, {label: 'E-factor', tol: 0.05})],
      extra: [`Afval = ${g.inMassa} − ${g.prod} = ${g.afval} kg. E = ${g.afval} / ${g.prod} = ${K(e)} kg afval per kg product.`]};
  }
  if (soort === 'groen') {
    if (Math.random() < 0.4) {
      const [a, b] = M.hussel(M.PROCESSEN).filter((p, i, l) => l.findIndex(q => M.r1(M.atoomeconomie(q)) === M.r1(M.atoomeconomie(p))) === i).slice(0, 2);
      const beste = M.atoomeconomie(a) > M.atoomeconomie(b) ? a : b;
      return {sleutel: 'gv' + a.id + b.id, label: 'groene chemie', resTekst: `hoogste atoomeconomie: ${beste.naam}`, beeld: na => beeld(T.atoomeconomie(na ? beste : a, {verberg: !na})), cap: 'Atoomeconomie vergelijken',
        prompt: `<div class="ask">Welk proces heeft de hoogste atoomeconomie?</div><div class="mid">${esc(a.naam)}: ${esc(M.vergelijking(a))}<br>${esc(b.naam)}: ${esc(M.vergelijking(b))}</div>`,
        stappen: [keuze('Hoogste atoomeconomie', 'Kijk welk deel van de massa in het gewenste product komt. Een reactie met maar één product heeft 100 %.', 'altijd', [a.naam, b.naam], a === beste ? 0 : 1, ['Hier komt een groter deel in bijproducten terecht.', 'Hier komt een groter deel in bijproducten terecht.'])],
        extra: [`${esc(a.naam)}: ${K(M.atoomeconomie(a))} %. ${esc(b.naam)}: ${K(M.atoomeconomie(b))} %.`]};
    }
    const v = M.kies(GROEN), k = mix(v.g, v.f);
    return {sleutel: 'g' + v.v, label: 'groene chemie', resTekst: v.g, beeld: null,
      prompt: `<div class="mid">${esc(v.v)}</div>`, stappen: [keuze('Kies het beste antwoord', 'Groene chemie: weinig afval, hoge atoomeconomie, katalysatoren, hernieuwbare grondstoffen, weinig energie, veilige stoffen.', 'altijd', k.o, k.g, k.o.map(() => 'Denk aan de principes van groene chemie.'))]};
  }
  if (soort === 'recycle') {
    const g = M.genMassabalans(), p = g.p, s1 = M.r1(g.b.s1), f = g.c / 100, s2 = M.r1(s1 / f), s6 = M.r1(s2 - s1);
    return {sleutel: 'rc' + p.id + g.P + g.c, label: 'recycling', resTekst: `${K(s1)} / ${K(f, 2)} − ${K(s1)} = ${K(s6)} t/h`, beeld: na => beeld(T.blokschema(p, {massa: na ? {...g.b, s1, s2, s3: s2, s6} : {...g.b, s1, s2: NaN, s3: NaN, s6: NaN}, verberg: na ? null : 6, vraag: 6})), cap: p.naam,
      prompt: `<div class="ask">${esc(M.vergelijking(p))}. Er gaat ${K(s1)} ton per uur verse grondstof in. Per doorgang reageert ${g.c} % van wat de reactor in gaat. De fabriek draait stabiel.</div><div class="mid">Hoe groot is de recyclestroom (stroom 6)?</div>`,
      stappen: [getal('Stroom 2 naar de reactor (ton per uur, één decimaal)', `In een stabiele fabriek reageert per doorgang evenveel als er vers in gaat: ${g.c} % van stroom 2 = ${K(s1)}.`, 'medium', s2, {label: 'Ton per uur', tol: 0.15}),
        getal('Stroom 6 (ton per uur, één decimaal)', 'Recycle = stroom 2 − verse grondstof.', 'altijd', s6, {label: 'Ton per uur', tol: 0.2})],
      extra: [`Stroom 2 = ${K(s1)} / ${K(f, 2)} = ${K(s2)} t/h. Stroom 6 = ${K(s2)} − ${K(s1)} = ${K(s6)} t/h.`]};
  }
  // totaal
  const g = M.genTotaalrendement(), tot = M.r1(g.tot);
  return {sleutel: 't' + g.r.join('-'), label: 'totaalrendement', resTekst: `${g.r.map(x => K(x / 100, 2)).join(' × ')} = ${K(tot)} %`, beeld: na => na ? beeld(T.rendement(100, g.tot)) : geenBeeld('Het beeld verschijnt na je antwoord.'), cap: 'Rendement over meer stappen',
    prompt: `<div class="ask">Een product wordt in ${g.r.length} stappen gemaakt. De rendementen zijn ${g.r.map(x => x + ' %').join(', ')}.</div><div class="mid">Wat is het totale rendement?</div>`,
    stappen: [getal('Totaal rendement in procent (één decimaal)', 'Vermenigvuldig de rendementen als decimale getallen en maak er weer een percentage van.', 'altijd', tot, {label: '%', tol: 0.15})],
    extra: [`${g.r.map(x => K(x / 100, 2)).join(' × ')} = ${K(g.tot / 100, 3)}, dus ${K(tot)} %.`]};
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
zetNiveau(NIV); { const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
