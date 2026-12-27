/* =====================================================================
   Chemie van het leven (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Gegevens in model.js; tekeningen in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'biochemie';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${String(w) === String(gekozen) ? 'selected' : ''}>${esc(t)}</option>`).join('');

function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function toon(svg) { $('#leeg').hidden = true; $('#beeld').hidden = false; $('#beeld').innerHTML = svg; }
function geenBeeld(t) { $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = t; }

/* =====================================================================
   Tabbladen
   ===================================================================== */
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(W);
  if (t === 'oefen' && !Q) { toon(T.vetSvg(['pal', 'ole', 'ste'])); caption('Leerpad', 'Kies een onderdeel.'); }
  render();
}
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
}

/* =====================================================================
   Vrij proberen
   ===================================================================== */
let V = lees('vrij', null);
if (!V || !V.modus) V = {modus: 'vet', vz: ['pal', 'ole', 'ste'], a: 'glc', b: 'fru', dna: 'ATGCGTAC', rna: false, eiwit: 'primair'};
function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Bouw een vet uit drie vetzuren, koppel suikers, bekijk de vouwing van een eiwit of maak de tweede streng van een stukje DNA.</p></div></details></div>
    <div class="seg vier" role="group" aria-label="Onderwerp">${[['vet', 'Vetten'], ['suiker', 'Koolhydraten'], ['eiwit', 'Eiwitten'], ['dna', 'DNA']].map(([m, t]) => `<button type="button" data-m="${m}" aria-pressed="${V.modus === m}">${t}</button>`).join('')}</div>
    <div id="vrijin" style="margin-top:12px"></div></section>
    <section class="card"><h3>Wat zie je?</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.modus = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  ({vet: vrijVet, suiker: vrijSuiker, eiwit: vrijEiwit, dna: vrijDNA})[V.modus]();
}
const koppel = (ids, f) => ids.forEach(id => $('#' + id).addEventListener('change', () => { f(); bewaar('vrij', V); }));
function vrijVet() {
  const lijst = M.VETZUREN.map(v => [v.id, `${v.naam} (C${v.C}, ${v.cc} C=C)`]);
  $('#vrijin').innerHTML = `<div class="vrijform">${[0, 1, 2].map(i => `<div><label for="vz${i}">Vetzuur ${i + 1}</label><select id="vz${i}">${opt(lijst, V.vz[i])}</select></div>`).join('')}</div>`;
  koppel(['vz0', 'vz1', 'vz2'], () => { V.vz = [0, 1, 2].map(i => $('#vz' + i).value); toonVet(); });
  toonVet();
}
function toonVet() {
  const v = M.vet(V.vz);
  toon(T.vetSvg(V.vz));
  $('#uitw').innerHTML = `<p class="naamgroot">${v.formule} · ${v.soort}</p><ol>
    <li>Een <b>vet</b> (triglyceride) is een <b>ester</b> van glycerol (propaan-1,2,3-triol) en drie vetzuren. Bij de vorming komen <b>3 H₂O</b> vrij.</li>
    <li>Vetzuren: ${v.vz.map(x => `${x.naam} ${M.vzKort(x)}`).join(', ')}.</li>
    <li>Aantal C=C: <b>${v.cc}</b>. ${v.verzadigd ? 'Geen dubbele bindingen: een verzadigd vet.' : 'Elke cis-dubbele binding geeft een knik in de staart; de moleculen passen slechter op elkaar.'} Dit vet is ${v.vast}.</li>
    <li>${v.cc ? `<b>Harden:</b> met ${v.cc} H₂ per molecuul (additie aan de C=C) wordt het vet verzadigd en vaster.` : 'Harden is niet nodig: er zijn geen C=C.'}</li>
    <li><b>Verzepen:</b> met 3 OH⁻ (natronloog) splitsen de esterbindingen. Er ontstaan glycerol en drie zeepionen, zoals ${M.ZEEP(v.vz[0])}.</li>
    <li>Molaire massa: ${v.M.toFixed(1).replace('.', ',')} g/mol.</li></ol>`;
  caption(v.formule, 'Paars: de drie esterbindingen. Bij elke C=C knikt de staart (cis).');
}
function vrijSuiker() {
  const lijst = M.MONO.map(x => [x.id, x.naam]);
  $('#vrijin').innerHTML = `<div class="vrijform"><div class="rij"><div><label for="sa">Monosacharide 1</label><select id="sa">${opt(lijst, V.a)}</select></div><div><label for="sb">Monosacharide 2</label><select id="sb">${opt(lijst, V.b)}</select></div></div>
    <button type="button" class="btn sec" id="spoly">Laat een polysacharide zien</button></div>`;
  koppel(['sa', 'sb'], () => { V.a = $('#sa').value; V.b = $('#sb').value; toonSuiker(); });
  $('#spoly').onclick = () => { toon(T.polySvg(5)); $('#uitw').innerHTML = `<p class="naamgroot">(C₆H₁₀O₅)ₙ</p><ol><li>Een <b>polysacharide</b> is een lange keten van glucose-eenheden, gekoppeld door condensatie.</li><li>n glucose geeft n − 1 watermoleculen; per eenheid blijft C₆H₁₀O₅ over.</li>${M.POLY.map(p => `<li><b>${p.naam}</b>: ${p.waar}.</li>`).join('')}<li>Bij de vertering wordt zetmeel door enzymen (amylase) gehydrolyseerd tot glucose.</li></ol>`; caption('Polysacharide', 'Glucose-eenheden, steeds gekoppeld via een O-atoom.'); };
  toonSuiker();
}
function toonSuiker() {
  const d = M.di(V.a, V.b), a = M.mono(V.a), b = M.mono(V.b);
  toon(T.suikerSvg(V.a, V.b, {los: true}));
  $('#uitw').innerHTML = `<p class="naamgroot">${d ? esc(d.naam) : 'geen bekende disacharide'}</p><ol>
    <li>${a.naam} en ${b.naam} zijn <b>monosachariden</b> met de formule C₆H₁₂O₆. Het zijn isomeren.</li>
    <li>Twee monosachariden koppelen door <b>condensatie</b>: een OH-groep van de ene en een OH-groep van de andere vormen samen H₂O. Er blijft een O-brug over.</li>
    <li>C₆H₁₂O₆ + C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O.</li>
    <li>${d ? `${esc(d.naam)}: ${d.waar}.` : 'Deze combinatie komt in de examenstof niet voor als bekende suiker.'}</li>
    <li>Hydrolyse (met water en een enzym of zuur) splitst de disacharide weer in de twee monosachariden.</li></ol>`;
  caption(d ? esc(d.naam) : 'Disacharide', 'Links de losse monosachariden, rechts gekoppeld via een O-brug.');
}
function vrijEiwit() {
  $('#vrijin').innerHTML = `<div class="vrijform"><div class="seg vier" role="group" aria-label="Structuur">${M.STRUCTUUR.map(x => `<button type="button" data-e="${x.id}" aria-pressed="${V.eiwit === x.id}">${x.naam.split(' ')[0]}</button>`).join('')}</div></div>`;
  $('#vrijin').querySelectorAll('[data-e]').forEach(b => b.onclick = () => { V.eiwit = b.dataset.e; bewaar('vrij', V); vrijEiwit(); });
  const x = M.STRUCTUUR.find(s => s.id === V.eiwit);
  toon(T.eiwitSvg(x.id));
  $('#uitw').innerHTML = `<p class="naamgroot">${x.naam}</p><ol><li>${x.wat[0].toUpperCase() + x.wat.slice(1)}.</li><li>Hierbij horen: ${x.binding}.</li>
    <li><b>Denatureren</b> (verhitten, zuur, alcohol): de secundaire, tertiaire en quaternaire structuur gaan verloren; de primaire structuur blijft. Het eiwit werkt dan niet meer.</li>
    <li>De peptidebinding zelf oefen je in het lab <a href="../polymeren/">Polymeren</a>.</li></ol>`;
  caption(x.naam, x.wat);
}
function vrijDNA() {
  $('#vrijin').innerHTML = `<div class="vrijform"><div><label for="dseq">Basen van streng 1 (A, T, G, C)</label><input id="dseq" value="${esc(V.dna)}" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false"></div>
    <div class="rij"><button type="button" class="btn sec" id="drand">Willekeurige streng</button><label class="check"><input type="checkbox" id="drna" ${V.rna ? 'checked' : ''}> Maak RNA (transcriptie)</label></div></div>`;
  $('#dseq').addEventListener('input', () => { V.dna = M.schoon($('#dseq').value).slice(0, 12) || 'A'; bewaar('vrij', V); toonDNA(); });
  $('#drand').onclick = () => { V.dna = M.willekeurig(8); $('#dseq').value = V.dna; bewaar('vrij', V); toonDNA(); };
  $('#drna').onchange = () => { V.rna = $('#drna').checked; bewaar('vrij', V); toonDNA(); };
  toonDNA();
}
function toonDNA() {
  const s = M.schoon(V.dna).slice(0, 12) || 'A';
  toon(T.dnaSvg(s, {rna: V.rna}));
  $('#uitw').innerHTML = `<p class="naamgroot">${V.rna ? `RNA: ${M.rna(s)}` : `streng 2: ${M.complement(s)}`}</p><ol>
    <li>DNA bestaat uit twee strengen van <b>nucleotiden</b>: een fosfaatgroep, de suiker deoxyribose en een base.</li>
    <li>De basen vormen vaste paren: <b>A–T</b> (2 waterstofbruggen) en <b>G–C</b> (3 waterstofbruggen). De tweede streng is <b>complementair</b>.</li>
    <li>Deze ${s.length} basenparen hebben samen <b>${M.bruggen(s)}</b> waterstofbruggen. Veel G–C maakt DNA stabieler.</li>
    <li>${V.rna ? 'Bij transcriptie wordt RNA gemaakt: in plaats van T staat dan U (uracil), en de suiker is ribose.' : 'In DNA is het percentage A gelijk aan T en G gelijk aan C.'}</li></ol>`;
  caption(V.rna ? 'Transcriptie' : 'Basenparing', 'De stippellijnen zijn waterstofbruggen.');
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 'b-vet', t: 'Vetten zijn esters', b: () => T.vetSvg(['ste', 'ste', 'ste']), p: 'Een <b>vet</b> (triglyceride) is een ester van <b>glycerol</b> (propaan-1,2,3-triol) en drie <b>vetzuren</b>: lange alkaanzuren. Bij de vorming ontstaan drie esterbindingen en komen 3 H₂O vrij. Rechts: tristearine, C₅₇H₁₁₀O₆.'},
  {id: 'b-verzadigd', t: 'Verzadigd en onverzadigd', b: () => T.vetSvg(['ole', 'lin', 'lnn']), p: 'Een vetzuur zonder C=C is <b>verzadigd</b> (C<sub>n</sub>H<sub>2n+1</sub>COOH). Met C=C is het <b>onverzadigd</b>. In natuurlijke vetten zijn die dubbele bindingen <b>cis</b>: de staart knikt. De moleculen passen dan slechter op elkaar, dus het smeltpunt is lager. Onverzadigde vetten zijn meestal vloeibaar: oliën.'},
  {id: 'b-harden', t: 'Harden en verzepen', b: () => T.vetSvg(['ole', 'ole', 'pal'], {verzeping: true}), p: '<b>Harden</b>: H₂ adderen aan de C=C maakt een vet verzadigd en vaster (margarine). Per C=C is één H₂ nodig. <b>Verzepen</b>: met natronloog splitsen de drie esterbindingen. Er ontstaan glycerol en drie zeepionen (RCOO⁻). Zeep heeft een polaire kop en een apolaire staart.'},
  {id: 'b-mono', t: 'Monosachariden', b: () => T.suikerSvg('glc'), p: '<b>Koolhydraten</b> zijn suikers en hun polymeren. Glucose, fructose en galactose zijn <b>monosachariden</b>: alle drie C₆H₁₂O₆, dus isomeren. In water vormen ze vooral een ring met een O-atoom erin. Glucose is de brandstof van je cellen.'},
  {id: 'b-di', t: 'Disachariden', b: () => T.suikerSvg('glc', 'fru', {los: true}), p: 'Twee monosachariden koppelen door <b>condensatie</b>: er komt H₂O vrij en er blijft een O-brug over. Glucose + fructose → sacharose (kristalsuiker). Glucose + glucose → maltose; glucose + galactose → lactose. Allemaal C₁₂H₂₂O₁₁.'},
  {id: 'b-poly', t: 'Polysachariden', b: () => T.polySvg(5), p: 'Lange ketens van glucose heten <b>polysachariden</b>: zetmeel (opslag in planten), glycogeen (opslag in lever en spieren) en cellulose (celwanden). n glucose-eenheden → n − 1 H₂O. Bij de vertering hydrolyseren enzymen zetmeel weer tot glucose.'},
  {id: 'b-primair', t: 'Eiwitten: primaire structuur', b: () => T.eiwitSvg('primair'), p: 'Een eiwit is een keten van <b>aminozuren</b>, gekoppeld door <b>peptidebindingen</b>. De volgorde van de aminozuren is de <b>primaire structuur</b>. Die ligt vast in het DNA.'},
  {id: 'b-vouwen', t: 'Vouwen: secundair en tertiair', b: () => T.eiwitSvg('secundair'), p: 'De keten vormt spiralen (α-helix) en vlakke stukken (β-plaat). Die worden bij elkaar gehouden door <b>waterstofbruggen</b> tussen C=O en N–H: de <b>secundaire structuur</b>. De hele keten vouwt verder tot een vaste vorm (<b>tertiaire structuur</b>), door bindingen tussen de zijgroepen, zoals zwavelbruggen.'},
  {id: 'b-denatureren', t: 'Denatureren', b: () => T.eiwitSvg('tertiair'), p: 'Bij verhitten, of in zuur of alcohol, gaat de vouwing verloren: het eiwit <b>denatureert</b>. De peptidebindingen blijven heel, dus de primaire structuur blijft. Een enzym werkt daarna niet meer, want de vorm van de actieve plaats is weg.'},
  {id: 'b-dna', t: 'DNA en basenparing', b: () => T.dnaSvg('ATGCGTA'), p: '<b>DNA</b> bestaat uit twee strengen nucleotiden (fosfaat, deoxyribose, base). De basen vormen paren: <b>A–T</b> met 2 waterstofbruggen en <b>G–C</b> met 3. Daardoor is de ene streng <b>complementair</b> aan de andere. De strengen draaien om elkaar heen: de dubbele helix.'},
  {id: 'b-rna', t: 'Van DNA naar RNA', b: () => T.dnaSvg('ATGCGTA', {rna: true}), p: 'Bij <b>transcriptie</b> wordt een RNA-kopie gemaakt van een stuk DNA. RNA heeft ribose in plaats van deoxyribose en <b>U</b> (uracil) in plaats van T. Het RNA bepaalt daarna de volgorde van de aminozuren in een eiwit.'},
];
let W = 0;
function gaStap(i) { W = i; const w = WALK[W]; toon(w.b()); caption(w.t, `${W + 1} van ${WALK.length}`); }
function renderUitleg() {
  const w = WALK[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${WALK.length}<span class="wdots">${WALK.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === WALK.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WALK.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Kort overzicht</h2><ul>
    <li><b>Vet:</b> glycerol + 3 vetzuren → triglyceride + 3 H₂O.</li><li><b>Suikers:</b> C₆H₁₂O₆ → disacharide C₁₂H₂₂O₁₁ → polysacharide (C₆H₁₀O₅)ₙ.</li>
    <li><b>Eiwit:</b> aminozuren via peptidebindingen; vouwing door waterstofbruggen en zijgroepen.</li><li><b>DNA:</b> A–T (2), G–C (3).</li></ul>
    <p class="small">Esters, condensatie en hydrolyse: zie <a href="../polymeren/">Polymeren</a>. Enzymen: zie <a href="../enzymen/">Enzymen</a>.</p></section>`;
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(id) {
  const i = WALK.findIndex(x => x.id === id); if (i < 0) return;
  if (TAB !== 'uitleg') zetTab('uitleg');
  gaStap(i); renderUitleg();
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < WALK.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Vetten opbouwen', ex: 'glycerol + 3 vetzuren', desc: 'Molecuulformule en water bij de vorming van een vet.', soort: ['vet']},
  {id: 2, title: 'Verzadigd of onverzadigd', ex: 'C₁₇H₃₃COOH', desc: 'Hoeveel C=C heeft een vetzuur?', soort: ['vetzuur']},
  {id: 3, title: 'Harden en verzepen', ex: 'H₂ en OH⁻', desc: 'Hoeveel H₂ of OH⁻ reageert er?', soort: ['harden', 'verzepen']},
  {id: 4, title: 'Disachariden', ex: 'glucose + fructose', desc: 'Welke suiker ontstaat?', soort: ['di']},
  {id: 5, title: 'Polysachariden', ex: 'n glucose → n − 1 H₂O', desc: 'Water en formule bij lange ketens.', soort: ['poly']},
  {id: 6, title: 'Eiwitstructuur', ex: 'primair tot quaternair', desc: 'Welke structuur wordt beschreven?', soort: ['eiwit']},
  {id: 7, title: 'DNA', ex: 'A–T, G–C', desc: 'Complementaire streng en waterstofbruggen.', soort: ['dna', 'chargaff']},
  {id: 8, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen.', soort: ['vet', 'vetzuur', 'harden', 'verzepen', 'di', 'poly', 'eiwit', 'dna', 'chargaff']},
];
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${LEVELS.map((l, k) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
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
  caption(Q.label, Q.cap || 'Gebruik de uitleg als je vastloopt.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, ...extra});
const mix = (goed, fout) => { const o = M.hussel([...new Set([goed, ...fout])].slice(0, 4)); return {o, g: o.indexOf(goed)}; };
function bouwVraag(soort) {
  if (soort === 'vet') {
    const v = M.genVet(), f = M.formule;
    const plus = (t, d) => { const u = {...t}; for (const [e, n] of Object.entries(d)) u[e] = (u[e] || 0) + n; return u; };
    const k = mix(v.formule, [f(plus(v.at, {H: 6, O: 3})), f(plus(v.at, {H: 2, O: 1})), f(plus(v.at, {H: -2}))]);
    return {sleutel: 'v' + v.ids.join(), label: 'vet', resTekst: `${v.vz.map(x => x.naam).join(' + ')} → ${v.formule}`, beeld: () => toon(T.vetSvg(v.ids)),
      prompt: `<div class="ask">Een vet wordt gemaakt uit glycerol (C₃H₈O₃) en deze drie vetzuren. Wat is de molecuulformule van het vet?</div><div class="mid">${v.vz.map(x => `${x.naam} ${M.vzKort(x)}`).join('<br>')}</div>`,
      stappen: [getal('Hoeveel H₂O ontstaan bij de vorming?', 'Er ontstaan drie esterbindingen.', 'full', 3, {label: 'Aantal H₂O'}),
        keuze('Molecuulformule', 'Tel glycerol en de drie vetzuren op en trek 3 H₂O af.', 'altijd', k.o, k.g, k.o.map(() => 'Tel C, H en O op en trek 6 H en 3 O af voor het water.'))]};
  }
  if (soort === 'vetzuur') {
    const x = M.genVetzuur();
    return {sleutel: 'z' + x.v.id, label: 'vetzuur', resTekst: `${M.vzKort(x.v)}: ${x.v.cc} C=C`, beeld: null,
      prompt: `<div class="ask">Hoeveel C=C-bindingen heeft dit vetzuur?</div><div class="mid">${M.vzKort(x.v)}</div>`,
      stappen: [keuze('Verzadigd of onverzadigd?', 'Een verzadigd vetzuur is CₙH₂ₙ₊₁COOH. Vergelijk het aantal H.', 'medium', ['verzadigd', 'onverzadigd'], x.verzadigd ? 0 : 1, ['Reken 2n + 1 uit voor de alkylgroep.', 'Reken 2n + 1 uit voor de alkylgroep.']),
        getal('Aantal C=C', 'Elke C=C kost 2 H-atomen ten opzichte van CₙH₂ₙ₊₁.', 'altijd', x.v.cc, {label: 'Aantal C=C'})],
      extra: [`${M.vzKort(x.v)} is ${x.v.naam}: alkylgroep C${M.sub(x.v.C - 1)}, verzadigd zou H${M.sub(2 * (x.v.C - 1) + 1)} zijn; er zijn ${2 * x.v.cc} H minder, dus ${x.v.cc} C=C.`]};
  }
  if (soort === 'harden') {
    const v = M.genVet();
    return {sleutel: 'h' + v.ids.join(), label: 'harden', resTekst: `${v.cc} H₂ per molecuul`, beeld: () => toon(T.vetSvg(v.ids)),
      prompt: `<div class="ask">Hoeveel moleculen H₂ zijn nodig om één molecuul van dit vet volledig te harden?</div><div class="mid">${v.vz.map(x => x.naam).join(', ')}</div>`,
      stappen: [getal('Aantal H₂', 'Tel de C=C-bindingen in de drie staarten. Per C=C één H₂.', 'altijd', v.cc, {label: 'Aantal H₂'})], extra: [`${v.vz.map(x => `${x.naam}: ${x.cc} C=C`).join('; ')}.`]};
  }
  if (soort === 'verzepen') {
    const v = M.genVet(), k = mix('glycerol en zeepionen', ['glycerol en vetzuren en water', 'alleen zeepionen', 'glucose en zeepionen']);
    return {sleutel: 'p' + v.ids.join(), label: 'verzepen', resTekst: 'glycerol + 3 zeepionen', beeld: () => toon(T.vetSvg(v.ids, {verzeping: true})),
      prompt: `<div class="ask">Dit vet wordt verzeept met natronloog.</div>`,
      stappen: [getal('Hoeveel OH⁻ reageert er per molecuul vet?', 'Elke esterbinding reageert met één OH⁻.', 'altijd', 3, {label: 'Aantal OH⁻'}), keuze('Wat ontstaat er?', 'De esterbindingen splitsen.', 'medium', k.o, k.g, k.o.map(() => 'Bij verzepen met een base ontstaan de zouten van de vetzuren.'))],
      extra: [`Vet + 3 OH⁻ → glycerol + 3 zeepionen, zoals ${M.ZEEP(v.vz[0])}.`]};
  }
  if (soort === 'di') {
    const d = M.genDi(), opt2 = M.DI.map(x => x.naam), k = mix(d.naam, opt2.concat('cellulose'));
    return {sleutel: 'd' + d.a + d.b, label: 'disacharide', resTekst: `${M.mono(d.a).naam} + ${M.mono(d.b).naam} → ${d.naam}`, beeld: () => toon(T.suikerSvg(d.a, d.b, {los: true})),
      prompt: `<div class="ask">Welke disacharide ontstaat?</div><div class="mid">${M.mono(d.a).naam} + ${M.mono(d.b).naam}</div>`,
      stappen: [keuze('Disacharide', 'glucose + glucose, glucose + fructose of glucose + galactose?', 'altijd', k.o, k.g, k.o.map(() => 'Kijk welke twee monosachariden het zijn.')),
        keuze('Molecuulformule', 'C₆H₁₂O₆ + C₆H₁₂O₆ − H₂O.', 'medium', ['C₁₂H₂₂O₁₁', 'C₁₂H₂₄O₁₂', 'C₆H₁₀O₅', 'C₁₂H₂₀O₁₀'], 0, ['', 'Vergeet het water niet.', 'Dat is één eenheid in een polysacharide.', 'Er gaat maar één H₂O af.'])]};
  }
  if (soort === 'poly') {
    const x = M.genKeten(), p = M.kies(M.POLY), k = mix(p.naam, M.POLY.map(q => q.naam).concat('sacharose'));
    return {sleutel: 'k' + x.n + p.id, label: 'polysacharide', resTekst: `${x.n} glucose → ${x.water} H₂O`, beeld: () => toon(T.polySvg(5, {tekst: `een keten van ${x.n} glucose-eenheden`})),
      prompt: `<div class="ask">${x.n} glucosemoleculen koppelen tot één lange keten.</div>`,
      stappen: [getal('Hoeveel H₂O komen vrij?', 'Tussen n eenheden zitten n − 1 bindingen.', 'altijd', x.water, {label: 'Aantal H₂O', fout: v => v === x.n ? `Niet ${x.n}: tussen ${x.n} eenheden zitten ${x.water} bindingen.` : ''}),
        keuze(`Welk polysacharide is dit? (${p.waar})`, 'Zetmeel: planten; glycogeen: lever en spieren; cellulose: celwanden.', 'altijd', k.o, k.g, k.o.map(() => 'Lees waar het polysacharide voorkomt.'))]};
  }
  if (soort === 'eiwit') {
    const x = M.genStructuur(), k = mix(x.naam, M.STRUCTUUR.map(s => s.naam));
    return {sleutel: 'e' + x.id, label: 'eiwit', resTekst: `${x.wat}: ${x.naam}`, beeld: na => na ? toon(T.eiwitSvg(x.id)) : geenBeeld('Lees de beschrijving.'),
      prompt: `<div class="ask">Welke structuur van een eiwit wordt beschreven?</div><div class="mid">${x.wat}</div>`,
      stappen: [keuze('Structuur', 'Primair: volgorde. Secundair: helix/plaat. Tertiair: vouwing van één keten. Quaternair: meer ketens.', 'altijd', k.o, k.g, k.o.map(() => 'Lees de beschrijving nog eens.')),
        keuze('Wat blijft er over na denatureren?', 'Welke bindingen breken niet bij verhitten?', 'medium', ['de primaire structuur', 'de tertiaire structuur', 'niets', 'de secundaire structuur'], 0, ['', 'Juist de vouwing gaat verloren.', 'De peptidebindingen blijven heel.', 'Waterstofbruggen breken bij verhitten.'])]};
  }
  if (soort === 'dna') {
    const x = M.genDNA();
    return {sleutel: 'n' + x.s, label: 'DNA', resTekst: `${x.s} → ${x.c}`, beeld: na => toon(T.dnaSvg(x.s, {verberg: !na})),
      prompt: `<div class="ask">Geef de complementaire streng.</div><div class="mid">${x.s}</div>`,
      stappen: [{titel: 'Complementaire streng', hint: 'A paart met T, G met C.', toon: 'altijd', soort: 'tekst', label: 'Basen van streng 2', antwoordNaam: x.c, check: t => M.schoon(t) === x.c ? {goed: true} : {goed: false, melding: M.schoon(t).length !== x.s.length ? `De streng heeft ${x.s.length} basen.` : 'Controleer de paren: A–T en G–C.'}},
        getal('Hoeveel waterstofbruggen zijn er tussen de strengen?', 'A–T: 2, G–C: 3.', 'medium', x.h, {label: 'Aantal'})]};
  }
  // chargaff
  const x = M.genChargaff();
  return {sleutel: 'c' + x.A + x.vraag, label: 'DNA', resTekst: `A ${x.A}% → ${x.vraag} ${x[x.vraag]}%`, beeld: () => toon(T.dnaSvg('ATGCAT')),
    prompt: `<div class="ask">In een stuk dubbelstrengs DNA is ${x.A}% van de basen adenine (A). Hoeveel procent is ${M.BASE[x.vraag]} (${x.vraag})?</div>`,
    stappen: [getal(`Percentage ${x.vraag}`, 'A = T en G = C; alles samen 100%.', 'altijd', x[x.vraag], {label: '%', fout: v => v === 100 - x.A ? 'A + T samen zijn al 2 × ' + x.A + '%.' : ''})],
    extra: [`A = T = ${x.A}%, dus G + C = ${100 - 2 * x.A}%, G = C = ${50 - x.A}%.`]};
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
/* Komt de leerling terug van een link in een hulptekst, dan gaat Uitleg open bij de stap waar hij was. */
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
