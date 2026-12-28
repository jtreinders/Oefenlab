/* =====================================================================
   Materialen (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Gegevens in model.js; tekeningen in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'materialen';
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
const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'stijfheid per gram en de vezelfractie berekenen'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { beeld(T.kaart()); caption('Leerpad', 'Kies een onderdeel.'); }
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
if (!V || !V.mode) V = {mode: 'kaart', m: 'staal', k: 'keramiek', schuif: false, v: 'koolstof', mx: 'epoxy', f: 0.6};
const KL = Object.entries(M.KLASSEN).map(([id, k]) => [id, k.naam]);
function renderVrij() {
  let f = '';
  if (V.mode === 'kaart') f = `<div><label for="vm">Materiaal</label><select id="vm">${opt(M.MATERIALEN.map(m => [m.id, `${m.naam} (${M.KLASSEN[m.klasse].naam})`]), V.m)}</select></div>`;
  if (V.mode === 'opbouw') f = `<div><label for="vk">Soort materiaal</label><select id="vk">${opt(KL, V.k)}</select></div>${V.k === 'keramiek' ? `<button type="button" class="btn sec" id="vs">${V.schuif ? 'Laag terugzetten' : 'Schuif een laag op'}</button>` : ''}`;
  if (V.mode === 'comp') f = `<div class="rij"><div><label for="vv">Vezel</label><select id="vv">${opt(M.VEZELS.map(v => [v.id, v.naam]), V.v)}</select></div>
    <div><label for="vx">Bindmiddel</label><select id="vx">${opt(M.MATRIX.map(v => [v.id, v.naam]), V.mx)}</select></div></div>
    <div><label for="vf">Volumefractie vezel: <output id="vfo">${K(V.f * 100, 0)} %</output></label><input type="range" id="vf" min="0" max="0.7" step="0.05" value="${V.f}"></div>`;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Zoek materialen op de materiaalkaart, bekijk hoe metalen, keramiek, kunststoffen en composieten zijn opgebouwd, of ontwerp zelf een composiet met vezels.</p></div></details></div>
    <div class="seg ma-modus" role="group" aria-label="Wat wil je zien?">${[['kaart', 'Materiaalkaart'], ['opbouw', 'Opbouw'], ['comp', 'Composiet']].map(([k, n]) => `<button type="button" data-m="${k}" aria-pressed="${V.mode === k}">${n}</button>`).join('')}</div>
    <div class="vrijform" style="margin-top:12px">${f}</div></section>
    <section class="card"><h3>Wat zie je?</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.mode = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  $('#vm')?.addEventListener('change', e => { V.m = e.target.value; bewaar('vrij', V); toonVrij(); });
  $('#vk')?.addEventListener('change', e => { V.k = e.target.value; V.schuif = false; bewaar('vrij', V); renderVrij(); });
  $('#vs')?.addEventListener('click', () => { V.schuif = !V.schuif; bewaar('vrij', V); renderVrij(); });
  $('#vv')?.addEventListener('change', e => { V.v = e.target.value; bewaar('vrij', V); toonVrij(); });
  $('#vx')?.addEventListener('change', e => { V.mx = e.target.value; bewaar('vrij', V); toonVrij(); });
  $('#vf')?.addEventListener('input', e => { V.f = +e.target.value; $('#vfo').textContent = K(V.f * 100, 0) + ' %'; bewaar('vrij', V); toonVrij(); });
  toonVrij();
}
function toonVrij() {
  const st = [];
  if (V.mode === 'kaart') {
    const m = M.mat(V.m) || M.MATERIALEN[0], k = M.KLASSEN[m.klasse];
    beeld(T.kaart({markeer: [m.id]}));
    st.push(`<b>${esc(m.naam)}</b> is een ${k.naam}: ${esc(k.bouw)}.`);
    st.push(`<b>Dichtheid</b> ${K(m.rho, 2)} g/cm³, <b>stijfheid</b> E = ${K(m.E, m.E < 1 ? 2 : 0)} GPa, ${m.klasse === 'thermoharder' || m.noot?.includes('ontleedt') ? 'bruikbaar tot' : m.klasse === 'thermoplast' ? 'zacht vanaf' : 'smelt rond'} ${m.T} °C${m.noot ? ` (${esc(m.noot)})` : ''}.`);
    st.push(`${m.geleidt ? 'Geleidt stroom.' : 'Isoleert.'} ${m.bros ? 'Bros: breekt zonder eerst te vervormen.' : 'Taai: vervormt eerst voordat het breekt.'}`);
    st.push(`<b>Toepassing:</b> ${esc(m.toepassing)}. Stijfheid per gram: E/ρ = ${K(M.specifiek(m), 1)}.`);
    st.push(`Op de kaart liggen materialen van dezelfde soort bij elkaar: keramiek stijf, metalen zwaar, kunststoffen licht en buigzaam. Composieten vullen het gat: stijf én licht.`);
    caption(m.naam, 'Materiaalkaart (logaritmische assen)');
  } else if (V.mode === 'opbouw') {
    const k = M.KLASSEN[V.k];
    beeld(T.opbouw(V.k, {schuif: V.schuif}));
    st.push(`<b>Opbouw:</b> ${esc(k.bouw)}.`);
    st.push(`<b>Eigenschappen:</b> ${k.eig.map(esc).join('; ')}.`);
    for (const w of Object.values(k.waarom)) st.push(`<b>Waarom?</b> ${esc(w)}.`);
    st.push(`<b>Voorbeelden:</b> ${M.MATERIALEN.filter(m => m.klasse === V.k).map(m => esc(m.naam)).join(', ')}.`);
    caption(k.naam, 'Opbouw en eigenschappen');
  } else {
    const v = M.vezel(V.v) || M.VEZELS[0], m = M.matrix(V.mx) || M.MATRIX[0], f = V.f;
    beeld(T.composiet(v, m, f));
    st.push(`<b>Mengregel langs de vezels:</b> E = ${K(f, 2)} × ${K(v.E, 0)} + ${K(1 - f, 2)} × ${K(m.E, 1)} = <b>${K(M.Elangs(v, m, f), 1)} GPa</b>.`);
    st.push(`<b>Dichtheid:</b> ρ = ${K(f, 2)} × ${K(v.rho, 2)} + ${K(1 - f, 2)} × ${K(m.rho, 2)} = <b>${K(M.rhoC(v, m, f), 2)} g/cm³</b>.`);
    st.push(`<b>Dwars op de vezels</b> is het composiet veel slapper (${K(M.Edwars(v, m, f), 1)} GPa): daar moet de matrix de kracht dragen. Daarom leggen fabrikanten vezels in meer richtingen.`);
    st.push(`<b>Stijfheid per gram</b> (E/ρ): ${K(M.Elangs(v, m, f) / M.rhoC(v, m, f), 1)}. Ter vergelijking: staal ${K(M.specifiek(M.mat('staal')), 1)}, aluminium ${K(M.specifiek(M.mat('aluminium')), 1)}.`);
    caption(`${v.naam} in ${m.naam}`, 'Composiet ontwerpen');
  }
  $('#uitw').innerHTML = `<ol>${st.map(t => `<li>${t}</li>`).join('')}</ol>`;
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 'soorten', t: 'Soorten materialen', b: () => T.kaart(), p: 'Materialen deel je in naar hun opbouw: <b>metalen</b>, <b>keramiek</b>, <b>kunststoffen</b> (polymeren) en <b>composieten</b>. De opbouw verklaart de eigenschappen. Op de materiaalkaart staat de dichtheid tegen de stijfheid; elke soort ligt in een eigen gebied.'},
  {id: 'metalen', t: 'Metalen', b: () => T.opbouw('metaal'), p: 'Een metaal is een rooster van positieve atoomresten met vrije elektronen ertussen. Die elektronen geleiden stroom en warmte. De metaalbinding werkt in alle richtingen. Daardoor kunnen lagen langs elkaar schuiven: een metaal is <b>vervormbaar</b>.'},
  {id: 'keramiek', t: 'Keramiek', b: () => T.opbouw('keramiek'), p: '<b>Keramiek</b> bestaat uit een ionrooster of een covalent netwerk, zoals aluminiumoxide, siliciumcarbide en glas. Alle deeltjes zitten met sterke bindingen vast. Daardoor is keramiek hard, stijf en hittebestendig, en geleidt het geen stroom.'},
  {id: 'bros', t: 'Waarom is keramiek bros?', b: () => T.opbouw('keramiek', {schuif: true}), p: 'Schuift in een ionrooster een laag een stukje op, dan komen gelijke ladingen naast elkaar. Die stoten elkaar af en het kristal scheurt. In een atoomrooster moeten juist sterke bindingen breken. Keramiek buigt dus niet, maar <b>breekt</b>.'},
  {id: 'kunststoffen', t: 'Kunststoffen', b: () => T.opbouw('thermoharder'), p: 'Een <b>thermoplast</b> bestaat uit losse ketens: hij wordt zacht bij verwarmen en is te recyclen. Een <b>thermoharder</b> is één netwerk met veel dwarsverbindingen: hij wordt niet zacht. Een <b>elastomeer</b> heeft een paar dwarsverbindingen: hij is rekbaar en veert terug.'},
  {id: 'composieten', t: 'Composieten', b: () => T.opbouw('composiet'), p: 'Een <b>composiet</b> combineert twee materialen: sterke vezels in een bindmiddel (matrix). Zo maak je iets dat stijf én licht is, zoals koolstofvezel in epoxy. Gewapend beton en hout zijn ook composieten.'},
  {id: 'mengregel', t: 'Mengregel', b: () => T.composiet(M.vezel('glas'), M.matrix('polyester'), 0.4), p: 'Langs de vezels tellen de eigenschappen naar verhouding op: E = f · E<sub>vezel</sub> + (1 − f) · E<sub>matrix</sub>, met f de volumefractie vezel. Voor de dichtheid geldt hetzelfde. Dwars op de vezels is het composiet veel slapper.'},
  {id: 'kiezen', t: 'Het juiste materiaal kiezen', b: () => T.kaart({markeer: ['cfrp', 'aluminium', 'staal']}), p: 'Een ontwerper kijkt naar de eisen: moet het stijf, licht, hittebestendig, isolerend of recyclebaar zijn? Voor een racefiets telt stijfheid per gram (E/ρ). Koolstofvezel-epoxy wint dan van staal en aluminium, maar is duurder en lastig te recyclen.'},
  {id: 'vezelfractie', t: 'Vezelfractie berekenen', vwo: true, b: () => T.composiet(M.vezel('koolstof'), M.matrix('epoxy'), 0.5), p: 'Wil je een bepaalde stijfheid, dan reken je de mengregel terug: f = (E − E<sub>matrix</sub>) / (E<sub>vezel</sub> − E<sub>matrix</sub>). Meer dan ongeveer 70 % vezel lukt in de praktijk niet: de vezels moeten nog in de matrix ingebed zijn.'},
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
  <section class="card uitleg"><h2>Kort overzicht</h2><ul>
    ${Object.values(M.KLASSEN).map(k => `<li><b>${k.naam}</b>: ${esc(k.bouw)}</li>`).join('')}</ul>
    <p class="small">Bindingen en roosters oefen je in <a href="../bindingen/">Bindingen en roosters</a>, kunststoffen in <a href="../polymeren/">Polymeren</a> en rekenen aan stijfheid in het <a href="../../natuurkunde/materialenlab.html">Materialenlab</a>.</p></section>`;
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. Een vwo-stap zet het niveau op vwo. */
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
  {id: 1, title: 'Welke soort materiaal?', ex: 'bros, isoleert, hoog smeltpunt', desc: 'Herken de soort aan de eigenschappen.', soort: ['klasse']},
  {id: 2, title: 'Opbouw verklaart eigenschap', ex: 'waarom geleidt een metaal?', desc: 'Verklaar een eigenschap uit de opbouw.', soort: ['waarom']},
  {id: 3, title: 'Kunststoffen', ex: 'thermoplast of thermoharder', desc: 'Thermoplast, thermoharder of elastomeer?', soort: ['kunst']},
  {id: 4, title: 'Materiaalkaart lezen', ex: 'stijf en licht · verdieping, geen examenstof', desc: 'Vergelijk materialen op de kaart.', soort: ['kaart']},
  {id: 5, title: 'Materiaal kiezen', ex: 'voor een pannengreep', desc: 'Kies het materiaal dat aan de eisen voldoet.', soort: ['kies']},
  {id: 6, title: 'Composiet: mengregel', ex: 'f · E + (1 − f) · E · verdieping, geen examenstof', desc: 'Bereken de dichtheid of stijfheid van een composiet.', soort: ['meng']},
  {id: 7, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen.', soort: ['klasse', 'waarom', 'kunst', 'kaart', 'kies', 'meng']},
  {id: 8, title: 'Stijfheid per gram', ex: 'E / ρ · verdieping, geen examenstof', desc: 'Vergelijk een composiet met een metaal.', soort: ['spec'], vwo: true},
  {id: 9, title: 'Vezelfractie berekenen', ex: 'f = (E − Em) / (Ev − Em) · verdieping, geen examenstof', desc: 'Hoeveel vezel heb je nodig?', soort: ['frac'], vwo: true},
  {id: 10, title: 'Alles door elkaar (vwo)', ex: 'vwo', desc: 'Vragen van alle onderdelen.', soort: ['klasse', 'waarom', 'kunst', 'kaart', 'kies', 'meng', 'spec', 'frac'], vwo: true},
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
  caption(Q.label, Q.cap || 'Gebruik de gegevens uit de vraag.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, tol: 0, ...extra});
const mix = (goed, fout) => { const o = M.hussel([...new Set([goed, ...fout.filter(x => x && x !== goed)])].slice(0, 4)); if (!o.includes(goed)) o[0] = goed; return {o, g: o.indexOf(goed)}; };
const KLASSE_VRAGEN = [
  {k: 'keramiek', v: 'Een materiaal is hard, stijf, smelt pas boven 2000 °C, isoleert en breekt als je ertegen slaat.'},
  {k: 'metaal', v: 'Een materiaal geleidt stroom, glanst en kun je tot een dunne plaat uitwalsen.'},
  {k: 'thermoplast', v: 'Een licht materiaal wordt zacht in heet water en is daarna opnieuw te vormen.'},
  {k: 'thermoharder', v: 'Een kunststof wordt niet zacht bij verwarmen. Bij hoge temperatuur ontleedt hij.'},
  {k: 'elastomeer', v: 'Een materiaal kun je tot vijf keer zijn lengte uitrekken. Laat je los, dan veert het terug.'},
  {k: 'composiet', v: 'Een materiaal bestaat uit glasvezels in hars. Het is licht en langs de vezels heel stijf.'},
];
const WAAROM = [
  {v: 'Waarom geleidt een metaal stroom?', g: 'Er zijn vrije elektronen die kunnen bewegen', f: ['De ionen kunnen bewegen', 'Metalen hebben een hoog smeltpunt', 'De atomen zijn klein']},
  {v: 'Waarom kun je een metaal buigen zonder dat het breekt?', g: 'De metaalbinding werkt in alle richtingen, lagen kunnen langs elkaar schuiven', f: ['Er zitten waterstofbruggen tussen de atomen', 'Metalen zijn zachter dan keramiek', 'De elektronen houden de lagen op hun plaats vast']},
  {v: 'Waarom is een ionkristal bros?', g: 'Bij verschuiven komen gelijke ladingen naast elkaar en stoten elkaar af', f: ['De ionbinding is zwak', 'Er zijn vrije elektronen', 'De ionen zijn te groot']},
  {v: 'Waarom heeft siliciumcarbide een heel hoog smeltpunt?', g: 'Het is een atoomrooster: alle atomen zitten met atoombindingen aan elkaar', f: ['Er werken sterke vanderwaalskrachten', 'Het bevat ionen', 'Het geleidt warmte goed']},
  {v: 'Waarom wordt een thermoplast zacht bij verwarmen?', g: 'Tussen de ketens werken alleen zwakke krachten; de ketens kunnen langs elkaar glijden', f: ['De atoombindingen in de ketens breken', 'Er ontstaan dwarsverbindingen', 'Het materiaal neemt water op']},
  {v: 'Waarom is een composiet langs de vezels zo stijf?', g: 'De stijve vezels dragen de kracht', f: ['De matrix is stijver dan de vezels', 'De vezels zijn zwaar', 'Er zitten ionen in de matrix']},
  {v: 'Waarom geleidt keramiek geen stroom?', g: 'Er zijn geen vrije elektronen en de ionen zitten vast', f: ['Keramiek is bros', 'Keramiek heeft een lage dichtheid', 'Keramiek bevat geen metalen']},
];
function bouwVraag(soort) {
  if (soort === 'klasse') {
    const q = M.kies(KLASSE_VRAGEN), goed = M.KLASSEN[q.k].naam, k = mix(goed, M.hussel(Object.values(M.KLASSEN).map(x => x.naam).filter(n => n !== goed)).slice(0, 3));
    return {sleutel: 'k' + q.k, label: 'soort materiaal', resTekst: goed, beeld: na => na ? beeld(T.opbouw(q.k)) : geenBeeld('Het beeld verschijnt na je antwoord.'),
      prompt: `<div class="mid">${esc(q.v)} Wat voor soort materiaal is dit?</div>`,
      stappen: [keuze('Soort', 'Geleidt het? Is het bros? Wordt het zacht bij verwarmen?', 'altijd', k.o, k.g, k.o.map(n => { const x = Object.values(M.KLASSEN).find(y => y.naam === n); return `${n}: ${x.eig.slice(0, 2).join(', ')}.`; }))],
      extra: [`${goed}: ${esc(M.KLASSEN[q.k].bouw)}.`]};
  }
  if (soort === 'waarom') {
    const q = M.kies(WAAROM), k = mix(q.g, q.f);
    return {sleutel: 'w' + q.v, label: 'opbouw en eigenschap', resTekst: q.g, beeld: null,
      prompt: `<div class="mid">${esc(q.v)}</div>`, stappen: [keuze('Verklaring', 'Denk aan de deeltjes en de bindingen tussen de deeltjes.', 'altijd', k.o, k.g, k.o.map(() => 'Dit verklaart de eigenschap niet vanuit de opbouw.'))], extra: [esc(q.g) + '.']};
  }
  if (soort === 'kunst') {
    const m = M.kies(M.MATERIALEN.filter(x => ['thermoplast', 'thermoharder', 'elastomeer'].includes(x.klasse))), goed = M.KLASSEN[m.klasse].naam;
    const k = mix(goed, ['thermoplast', 'thermoharder', 'elastomeer']);
    return {sleutel: 'ku' + m.id, label: 'kunststoffen', resTekst: `${m.naam}: ${goed}`, beeld: na => beeld(T.opbouw(na ? m.klasse : 'thermoplast')), cap: 'Kunststof',
      prompt: `<div class="ask">${esc(m.naam)} wordt gebruikt voor ${esc(m.toepassing)}.</div><div class="mid">Is ${esc(m.naam)} een thermoplast, een thermoharder of een elastomeer?</div>`,
      stappen: [keuze('Soort kunststof', 'Wordt het zacht bij verwarmen? Kan het ver uitrekken en terugveren?', 'altijd', k.o, k.g, k.o.map(n => n === 'thermoplast' ? 'Een thermoplast wordt zacht bij verwarmen.' : n === 'thermoharder' ? 'Een thermoharder is hard en wordt niet zacht.' : 'Een elastomeer is rekbaar.'))],
      extra: [`${esc(m.naam)}: ${goed}. ${esc(M.KLASSEN[m.klasse].bouw)}.`]};
  }
  if (soort === 'kaart') {
    const wat = M.kies(['stijfst', 'lichtst', 'zwaarst', 'slapst']);
    const f = {stijfst: (a, b) => b.E - a.E, slapst: (a, b) => a.E - b.E, lichtst: (a, b) => a.rho - b.rho, zwaarst: (a, b) => b.rho - a.rho}[wat];
    let sel, rij; do { sel = M.hussel(M.MATERIALEN).slice(0, 4); rij = [...sel].sort(f); } while (wat === 'stijfst' || wat === 'slapst' ? Math.max(rij[0].E, rij[1].E) / Math.min(rij[0].E, rij[1].E) < 1.5 : Math.abs(rij[0].rho - rij[1].rho) < 0.3);
    const best = rij[0], k = {o: sel.map(m => m.naam), g: sel.indexOf(best)};
    const vraag = {stijfst: 'Welk materiaal is het stijfst (hoogste E)?', slapst: 'Welk materiaal is het minst stijf?', lichtst: 'Welk materiaal heeft de kleinste dichtheid?', zwaarst: 'Welk materiaal heeft de grootste dichtheid?'}[wat];
    return {sleutel: 'ka' + wat + sel.map(m => m.id).join(), label: 'materiaalkaart', resTekst: `${wat}: ${best.naam}`, beeld: () => beeld(T.kaart({markeer: sel.map(m => m.id)})), cap: 'Materiaalkaart',
      prompt: `<div class="ask">Op de kaart zijn vier materialen gemarkeerd.</div><div class="mid">${vraag}</div>`,
      stappen: [keuze('Materiaal', wat === 'stijfst' || wat === 'slapst' ? 'Stijfheid staat op de verticale as: hoger is stijver. Let op: de schaal is logaritmisch.' : 'Dichtheid staat op de horizontale as: verder naar rechts is zwaarder.', 'altijd', k.o, k.g, k.o.map(n => { const m = sel.find(x => x.naam === n); return `${n}: ρ = ${K(m.rho, 2)} g/cm³, E = ${K(m.E, m.E < 1 ? 2 : 0)} GPa.`; }))],
      extra: sel.map(m => `${esc(m.naam)}: ρ = ${K(m.rho, 2)} g/cm³, E = ${K(m.E, m.E < 1 ? 2 : 0)} GPa`)};
  }
  if (soort === 'kies') {
    const t = M.kies(M.TOEPASSINGEN), goede = M.MATERIALEN.filter(t.eis), g = M.kies(goede);
    const k = mix(g.naam, M.hussel(M.MATERIALEN.filter(m => !t.eis(m) && t.fout(m))).slice(0, 3).map(m => m.naam));
    return {sleutel: 'ki' + t.t, label: 'materiaal kiezen', resTekst: `${t.t}: ${g.naam}`, beeld: na => beeld(T.kaart(na ? {markeer: [g.id]} : {})), cap: 'Materiaalkaart',
      prompt: `<div class="mid">Welk materiaal is het meest geschikt voor ${esc(t.t)}?</div>`,
      stappen: [keuze('Materiaal', 'Bedenk eerst welke eigenschap het belangrijkst is.', 'altijd', k.o, k.g, k.o.map(n => { const m = M.MATERIALEN.find(x => x.naam === n); return `${n} is een ${M.KLASSEN[m.klasse].naam}${m.geleidt ? ', geleidt' : ''}${m.bros ? ', bros' : ''}, ${m.T} °C.`; }))],
      extra: [esc(t.uitleg)]};
  }
  if (soort === 'meng') {
    const v = M.kies(M.VEZELS), m = M.kies(M.MATRIX), f = M.kies([0.3, 0.4, 0.5, 0.6]), wat = Math.random() < 0.5 ? 'rho' : 'E';
    const juist = wat === 'rho' ? M.rond(M.rhoC(v, m, f), 2) : M.rond(M.Elangs(v, m, f), 1);
    return {sleutel: 'me' + v.id + m.id + f + wat, label: 'mengregel', resTekst: `${wat === 'rho' ? 'ρ' : 'E'} = ${K(juist, wat === 'rho' ? 2 : 1)}`, beeld: na => beeld(T.composiet(v, m, f, {verberg: !na})), cap: 'Composiet',
      prompt: `<div class="ask">Een composiet bevat ${K(f * 100, 0)} volumeprocent ${esc(v.naam)} (E = ${K(v.E, 0)} GPa, ρ = ${K(v.rho, 2)} g/cm³) in ${esc(m.naam)} (E = ${K(m.E, 1)} GPa, ρ = ${K(m.rho, 2)} g/cm³).</div><div class="mid">Bereken ${wat === 'rho' ? 'de dichtheid van het composiet' : 'de stijfheid E langs de vezels'}.</div>`,
      stappen: [getal(wat === 'rho' ? 'Dichtheid (g/cm³, twee decimalen)' : 'E langs de vezels (GPa, één decimaal)', `Mengregel: ${K(f, 2)} × vezel + ${K(1 - f, 2)} × matrix.`, 'altijd', juist, {label: wat === 'rho' ? 'g/cm³' : 'GPa', tol: wat === 'rho' ? 0.01 : 0.15})],
      extra: [`${K(f, 2)} × ${wat === 'rho' ? K(v.rho, 2) : K(v.E, 0)} + ${K(1 - f, 2)} × ${wat === 'rho' ? K(m.rho, 2) : K(m.E, 1)} = ${K(juist, wat === 'rho' ? 2 : 1)} ${wat === 'rho' ? 'g/cm³' : 'GPa'}.`]};
  }
  if (soort === 'spec') {
    const v = M.kies(M.VEZELS), m = M.kies(M.MATRIX), f = M.kies([0.4, 0.5, 0.6]), metaal = M.mat(M.kies(['staal', 'aluminium', 'titaan']));
    const Ec = M.rond(M.Elangs(v, m, f), 1), rc = M.rond(M.rhoC(v, m, f), 2), sc = M.rond(Ec / rc, 1), sm = M.rond(metaal.E / metaal.rho, 1);
    const goed = sc > sm ? 'het composiet' : metaal.naam;
    return {sleutel: 'sp' + v.id + m.id + f + metaal.id, label: 'stijfheid per gram', resTekst: `${K(sc, 1)} tegen ${K(sm, 1)}: ${goed}`, beeld: na => beeld(T.kaart({markeer: [metaal.id], extra: {naam: 'composiet', rho: rc, E: Ec}})), cap: 'Materiaalkaart',
      prompt: `<div class="ask">Composiet: ${K(f * 100, 0)} % ${esc(v.naam)} (E = ${K(v.E, 0)} GPa, ρ = ${K(v.rho, 2)}) in ${esc(m.naam)} (E = ${K(m.E, 1)} GPa, ρ = ${K(m.rho, 2)}). ${esc(metaal.naam)}: E = ${K(metaal.E, 0)} GPa, ρ = ${K(metaal.rho, 2)} g/cm³.</div><div class="mid">Wat is stijver per gram (hoogste E/ρ) langs de vezels: het composiet of ${esc(metaal.naam)}?</div>`,
      stappen: [getal('E van het composiet langs de vezels (GPa, één decimaal)', 'Mengregel.', 'full', Ec, {label: 'GPa', tol: 0.15}),
        getal('Dichtheid van het composiet (g/cm³, twee decimalen)', 'Mengregel.', 'full', rc, {label: 'g/cm³', tol: 0.01}),
        getal('E/ρ van het composiet (één decimaal)', 'Deel E door ρ.', 'medium', sc, {label: 'E/ρ', tol: 0.3}),
        keuze('Stijver per gram', `${esc(metaal.naam)}: E/ρ = ${K(metaal.E, 0)} / ${K(metaal.rho, 2)} = ${K(sm, 1)}.`, 'altijd', ['het composiet', metaal.naam], goed === 'het composiet' ? 0 : 1, ['Vergelijk de twee waarden van E/ρ.', 'Vergelijk de twee waarden van E/ρ.'])],
      extra: [`Composiet: ${K(Ec, 1)} / ${K(rc, 2)} = ${K(sc, 1)}. ${esc(metaal.naam)}: ${K(sm, 1)}. Stijver per gram: ${esc(goed)}.`]};
  }
  // frac
  const v = M.kies(M.VEZELS), m = M.kies(M.MATRIX), f0 = M.kies([0.25, 0.35, 0.45, 0.55, 0.65]), E = M.rond(M.Elangs(v, m, f0), 0), f = M.rond(M.fVoor(v, m, E) * 100, 1);
  return {sleutel: 'fr' + v.id + m.id + E, label: 'vezelfractie', resTekst: `${K(f, 1)} % vezel`, beeld: na => beeld(T.composiet(v, m, na ? f / 100 : 0.5, {verberg: !na})), cap: 'Composiet',
    prompt: `<div class="ask">Een ontwerper wil een composiet van ${esc(v.naam)} (E = ${K(v.E, 0)} GPa) in ${esc(m.naam)} (E = ${K(m.E, 1)} GPa) met een stijfheid van ${E} GPa langs de vezels.</div><div class="mid">Hoeveel volumeprocent vezel is nodig?</div>`,
    stappen: [getal('Volumeprocent vezel (één decimaal)', `f = (E − E_matrix) / (E_vezel − E_matrix) = (${E} − ${K(m.E, 1)}) / (${K(v.E, 0)} − ${K(m.E, 1)}).`, 'altijd', f, {label: '%', tol: 0.3})],
    extra: [`f = (${E} − ${K(m.E, 1)}) / (${K(v.E, 0)} − ${K(m.E, 1)}) = ${K(f / 100, 3)}, dus ${K(f, 1)} % vezel.`]};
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
zetNiveau(NIV);
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
