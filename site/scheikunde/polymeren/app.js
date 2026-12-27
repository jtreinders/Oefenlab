/* =====================================================================
   Polymeren (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Gegevens en vragen in model.js; tekenen in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';
import * as N from '../naamgeving/model.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'polymeren';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${String(w) === String(gekozen) ? 'selected' : ''}>${esc(t)}</option>`).join('');

/* ---------- beeld ---------- */
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function toon(regels, label) { $('#leeg').hidden = true; $('#beeld').hidden = false; $('#beeld').innerHTML = T.teken(regels, {label}); }
function geenBeeld(tekst) { $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = tekst; }

/* tekeningen per onderwerp */
const P = t => ({tekst: t});
function beeldEster(n, k, hydrolyse = false) {
  const v = M.verestering(n, k);
  if (hydrolyse) toon([[{rij: M.esterRij(n, k)}, P('+ H₂O')], [P('→'), {rij: {units: M.zuurRij(n).units.map(u => ({...u, weg: false}))}}, P('+'), {rij: {units: M.alkanolRij(k).units.map(u => ({...u, weg: false}))}}]], `hydrolyse van ${v.ester}`);
  else toon([[{rij: M.zuurRij(n)}, P('+'), {rij: M.alkanolRij(k)}], [P('→'), {rij: M.esterRij(n, k)}, P('+ H₂O')]], `verestering tot ${v.ester}`);
  return v;
}
function beeldAdditie(m) { toon([[{rij: M.monomeerRij(m)}, P('→'), {rij: M.herhaalRij(m)}], [{rij: M.stukjeAdditie(m)}]], `${m.naam} en ${m.poly}`); }
function beeldCondensatie(a, b) {
  const ra = M.monomeerRijC(a), rb = b && M.monomeerRijC(b);
  const breed = b && T.rijBreedte(ra) + T.rijBreedte(rb) > 640;
  const regels = [...(b ? (breed ? [[{rij: ra}, P('+')], [{rij: rb}]] : [[{rij: ra}, P('+'), {rij: rb}]]) : [[{rij: ra}]]), [{rij: M.herhaalRijC(a, b)}]];
  if (!b) regels.push([{rij: M.stukjeC(a, b)}]);
  toon(regels, 'monomeren en herhalingseenheid');
}
const vindC = id => [...M.DIOLEN, ...M.DIAMINES, ...M.DIZUREN, ...M.EEN].find(x => x.id === id);

/* =====================================================================
   Tabbladen
   ===================================================================== */
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(W);
  if (t === 'oefen' && !Q) { beeldAdditie(M.additie('propeen')); caption('Leerpad', 'Kies een onderdeel. Rechts verschijnen bij elke vraag de structuurformules.'); }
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
if (!V || !V.modus) V = {modus: 'ester', n: 2, k: 2, hydro: false, mono: 'propeen', c1: 'd2', c2: 'z4', aa: ['Gly', 'Ala', '']};
const ALKANOLEN = [1, 2, 3, 4].map(k => [k, N.naamVan(M.alkanolSpec(k))]), ZUREN = [1, 2, 3, 4, 5].map(n => [n, N.naamVan(M.zuurSpec(n))]);
function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies stoffen en kijk wat er ontstaat. Rechts zie je de structuurformules. De paarse vlakken zijn de ester- of amidegroepen; de gestippelde vlakken zijn de atomen die samen water vormen.</p></div></details></div>
    <div class="seg vier" role="group" aria-label="Onderwerp">${[['ester', 'Esters'], ['additie', 'Additie'], ['condensatie', 'Condensatie'], ['eiwit', 'Eiwitten']].map(([m, t]) => `<button type="button" data-m="${m}" aria-pressed="${V.modus === m}">${t}</button>`).join('')}</div>
    <div id="vrijin" style="margin-top:12px"></div></section>
    <section class="card"><h3>Wat gebeurt er?</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.modus = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  ({ester: vrijEster, additie: vrijAdditie, condensatie: vrijCondensatie, eiwit: vrijEiwit})[V.modus]();
}
const koppel = (ids, f) => ids.forEach(id => $('#' + id).addEventListener('change', () => { f(); bewaar('vrij', V); }));
function vrijEster() {
  $('#vrijin').innerHTML = `<div class="vrijform"><div class="seg" role="group" aria-label="Richting"><button type="button" data-h="0" aria-pressed="${!V.hydro}">Verestering</button><button type="button" data-h="1" aria-pressed="${V.hydro}">Hydrolyse</button></div>
    <div class="rij"><div><label for="vz">Zuur</label><select id="vz">${opt(ZUREN, V.n)}</select></div><div><label for="va">Alkanol</label><select id="va">${opt(ALKANOLEN, V.k)}</select></div></div></div>`;
  $('#vrijin').querySelectorAll('[data-h]').forEach(b => b.onclick = () => { V.hydro = b.dataset.h === '1'; bewaar('vrij', V); vrijEster(); });
  koppel(['vz', 'va'], () => { V.n = +$('#vz').value; V.k = +$('#va').value; toonEster(); });
  toonEster();
}
function toonEster() {
  const v = beeldEster(V.n, V.k, V.hydro);
  $('#uitw').innerHTML = V.hydro
    ? `<p class="naamgroot">${esc(v.ester)} + water → ${esc(v.zuur)} + ${esc(v.alkanol)}</p><ol><li>Bij <b>hydrolyse</b> splitst water de ester weer in het zuur en het alkanol: de omgekeerde reactie van verestering.</li><li>De binding tussen de C=O en de O breekt. Het zuurdeel krijgt een OH, het alkanoldeel een H.</li><li>Een zuur helpt als katalysator. Met een base gaat het ook, maar die wordt verbruikt: er ontstaat het zuurrestion. Ook in je darmen worden esters (vetten) zo afgebroken, door enzymen.</li><li>Lees de naam: <b>${esc(v.ester.match(/^(\w+?yl)/)[1])}</b> komt van het alkanol, <b>${esc(v.ester.replace(/^\w+?yl/, ''))}</b> van het zuur.</li></ol>`
    : `<p class="naamgroot">${esc(v.zuur)} + ${esc(v.alkanol)} → ${esc(v.ester)} + water</p><p class="vgl">${esc(v.vgl)}</p><ol><li>Het zuur verliest de <b>OH</b> van de COOH-groep, het alkanol de <b>H</b> van de OH-groep. Samen vormen ze een watermolecuul.</li><li>De twee delen koppelen via een <b>estergroep</b> –COO–. Zo'n reactie waarbij een klein molecuul (water) vrijkomt, heet een <b>condensatiereactie</b>.</li><li>Naam: eerst de alkylgroep van het alkanol (${esc(v.ester.match(/^(\w+?yl)/)[1])}), dan het zuurdeel met -oaat (${esc(v.ester.replace(/^\w+?yl/, ''))}).</li><li>Esters ruiken vaak naar fruit. Je hebt een zuur als katalysator nodig, en het is een evenwicht.</li></ol>`;
  caption(esc(V.hydro ? `hydrolyse van ${v.ester}` : v.ester), `${v.formule.ester}. ${V.hydro ? 'Water splitst de estergroep.' : 'De paarse groep is de estergroep.'}`);
}
function vrijAdditie() {
  $('#vrijin').innerHTML = `<div class="vrijform"><div><label for="vm">Monomeer</label><select id="vm">${opt(M.ADDITIE.map(m => [m.id, m.naam]), V.mono)}</select></div></div>`;
  koppel(['vm'], () => { V.mono = $('#vm').value; toonAdditie(); });
  toonAdditie();
}
function toonAdditie() {
  const m = M.additie(V.mono) || M.ADDITIE[0];
  beeldAdditie(m);
  $('#uitw').innerHTML = `<p class="naamgroot">${esc(m.naam)} → ${esc(m.poly)}</p><p class="small">${esc(m.afk)}${m.gebruik ? `: ${esc(m.gebruik)}` : ''}</p><ol>
    <li>Het monomeer heeft een <b>C=C</b>. Bij <b>additiepolymerisatie</b> klapt de dubbele binding open: elk C-atoom maakt een nieuwe binding met een buurmolecuul.</li>
    <li>Er komt <b>geen</b> klein molecuul vrij. Het polymeer heeft dezelfde verhoudingsformule als het monomeer.</li>
    <li>De <b>herhalingseenheid</b> (tussen haken) bevat de twee C-atomen van de dubbele binding, met hun groepen. De hoofdketen bestaat alleen uit C-atomen.</li>
    <li>Naam: poly + de naam van het monomeer${m.poly.includes('(') ? ', tussen haakjes omdat de naam uit meer delen bestaat' : ''}.</li></ol>`;
  caption(esc(m.poly), `${m.afk}. Onder: een stukje van het polymeer met drie monomeren.`);
}
function vrijCondensatie() {
  const een = M.EEN.some(x => x.id === V.c1);
  $('#vrijin').innerHTML = `<div class="vrijform"><div class="rij"><div><label for="vc1">Monomeer 1</label><select id="vc1">${opt([...M.DIOLEN, ...M.DIAMINES, ...M.EEN].map(x => [x.id, x.naam]), V.c1)}</select></div>
    <div><label for="vc2">Monomeer 2</label><select id="vc2" ${een ? 'disabled' : ''}>${een ? '<option>niet nodig</option>' : opt(M.DIZUREN.map(x => [x.id, x.naam]), V.c2)}</select></div></div></div>`;
  koppel(['vc1'], () => { V.c1 = $('#vc1').value; vrijCondensatie(); });
  if (!een) koppel(['vc2'], () => { V.c2 = $('#vc2').value; toonCondensatie(); });
  toonCondensatie();
}
function toonCondensatie() {
  const a = vindC(V.c1), b = M.EEN.includes(a) ? null : vindC(V.c2), p = M.polymeerC(a, b);
  beeldCondensatie(a, b);
  $('#uitw').innerHTML = `<p class="naamgroot">${esc(p.type)}${p.bekend ? ` (${esc(p.bekend)})` : ''}</p><ol>
    <li>${b ? `Elk monomeer heeft <b>twee</b> reactieve groepen: ${a.soort === 'diol' ? 'twee OH-groepen' : 'twee NH₂-groepen'} en twee COOH-groepen. Zo kan de keten aan beide kanten groeien.` : `Dit monomeer heeft zelf twee verschillende groepen: ${a.soort === 'hydroxyzuur' ? 'een OH- en een COOH-groep' : 'een NH₂- en een COOH-groep'}. Het reageert met zichzelf.`}</li>
    <li>Bij elke koppeling ontstaat een <b>${esc(p.binding)}</b> en komt een <b>watermolecuul</b> vrij: <b>condensatiepolymerisatie</b>.</li>
    <li>Per herhalingseenheid ontstaan ${p.water} ${p.water === 1 ? 'binding' : 'bindingen'}, dus ${p.water} H₂O.</li>
    <li>In de keten zitten ook O- of N-atomen. Met water (hydrolyse) kun je het polymeer weer afbreken tot de monomeren.</li></ol>`;
  caption(esc(p.bekend || p.type), b ? 'Boven: de monomeren. Onder: de herhalingseenheid met de gemarkeerde groep.' : 'Boven: het monomeer. Midden: de herhalingseenheid. Onder: twee eenheden; de paarse groep verbindt ze.');
}
function vrijEiwit() {
  const lijst = M.AMINOZUREN.map(a => [a.id, `${a.naam} (${a.id})`]);
  $('#vrijin').innerHTML = `<div class="vrijform"><div class="rij drie">${[0, 1, 2].map(i => `<div><label for="aa${i}">Aminozuur ${i + 1}</label><select id="aa${i}">${i === 2 ? '<option value="">geen</option>' : ''}${opt(lijst, V.aa[i])}</select></div>`).join('')}</div></div>`;
  koppel(['aa0', 'aa1', 'aa2'], () => { V.aa = [0, 1, 2].map(i => $('#aa' + i).value); toonEiwit(); });
  toonEiwit();
}
function toonEiwit() {
  const ids = V.aa.filter(Boolean), a = M.aminozuur;
  toon([[{rij: M.peptideRij(ids)}], [P(`${ids.join('–')}: ${ids.length - 1} ${ids.length === 2 ? 'peptidebinding' : 'peptidebindingen'}`)]], 'peptide');
  $('#uitw').innerHTML = `<p class="naamgroot">${ids.map(x => a(x).naam).join(' + ')}</p><ol>
    <li>Een <b>aminozuur</b> heeft een NH₂-groep en een COOH-groep aan hetzelfde C-atoom, met een zijgroep R (hier ${ids.map(x => `${a(x).id}: ${a(x).R}`).join(', ')}).</li>
    <li>De COOH-groep van het ene aminozuur reageert met de NH₂-groep van het volgende: een <b>peptidebinding</b> (amidebinding) –CO–NH–, en er komt water vrij.</li>
    <li>${ids.length} aminozuren geven ${ids.length - 1} ${ids.length === 2 ? 'peptidebinding' : 'peptidebindingen'} en ${ids.length - 1} H₂O. Een eiwit is een lange keten van aminozuren.</li>
    <li>De volgorde telt: ${ids.join('–')} is een andere stof dan ${[...ids].reverse().join('–')}${ids[0] === ids.at(-1) ? ' (hier toevallig gelijk)' : ''}. Links zit de vrije NH₂, rechts de vrije COOH.</li></ol>`;
  caption(ids.join('–'), 'De paarse vlakken zijn de peptidebindingen.');
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 'p-verestering', t: 'Verestering', b: () => beeldEster(2, 2), p: 'Een alkaanzuur en een alkanol reageren tot een <b>ester</b> en water. Het zuur verliest de OH van de COOH-groep, het alkanol de H van zijn OH-groep. Er komt een watermolecuul vrij: een <b>condensatiereactie</b>. Rechts: ethaanzuur + ethanol → ethylethanoaat + water.'},
  {id: 'p-naam', t: 'De naam van een ester', b: () => beeldEster(4, 1), p: 'De naam heeft twee delen. Eerst de alkylgroep van het alkanol (methyl, ethyl …), dan het zuurdeel met de uitgang <b>-oaat</b>. Butaanzuur + methanol → <b>methylbutanoaat</b>. Het C-atoom met de =O hoort bij het zuurdeel.'},
  {id: 'p-hydrolyse', t: 'Hydrolyse', b: () => beeldEster(2, 2, true), p: 'Bij <b>hydrolyse</b> splitst water een ester weer in het zuur en het alkanol. Het is de omgekeerde reactie. Een zuur helpt als katalysator. Met een base gaat het ook, maar die wordt verbruikt: er ontstaat het zuurrestion. Verestering en hydrolyse vormen samen een evenwicht.'},
  {id: 'p-polymeren', t: 'Polymeren', b: () => toon([[{rij: M.stukjeAdditie(M.additie('etheen'), 4)}], [{rij: M.herhaalRij(M.additie('etheen'))}]], 'polyetheen'), p: 'Een <b>polymeer</b> is een heel lang molecuul uit duizenden kleine moleculen: de <b>monomeren</b>. Het stukje dat steeds terugkomt, is de <b>herhalingseenheid</b>. Die teken je tussen haken met een n. De bindingen aan beide kanten lopen door de haken heen.'},
  {id: 'p-additie', t: 'Additiepolymerisatie', b: () => beeldAdditie(M.additie('propeen')), p: 'Monomeren met een <b>C=C</b> kunnen aan elkaar koppelen. De dubbele binding klapt open en elk C-atoom bindt aan een buurmolecuul. Er komt niets vrij. Propeen geeft zo <b>polypropeen</b>. Let op: de CH₃-groep hangt aan de keten, hij hoort er niet in.'},
  {id: 'p-terug', t: 'Terug naar het monomeer', b: () => beeldAdditie(M.additie('chlooretheen')), p: 'Van een additiepolymeer vind je het monomeer zo: neem twee C-atomen uit de keten met hun groepen, en zet er een dubbele binding tussen. Polychlooretheen (PVC) komt van chlooretheen, CH₂=CHCl.'},
  {id: 'p-polyester', t: 'Polyesters', b: () => beeldCondensatie(M.DIOLEN[0], M.DIZUREN[1]), p: 'Een monomeer met <b>twee</b> OH-groepen (een diol) en een monomeer met <b>twee</b> COOH-groepen (een dizuur) koppelen steeds verder via estergroepen. Bij elke koppeling komt water vrij: <b>condensatiepolymerisatie</b>. Het product is een <b>polyester</b>. PET (van petflessen) is zo gemaakt.'},
  {id: 'p-polyamide', t: 'Polyamiden', b: () => beeldCondensatie(M.DIAMINES[1], M.DIZUREN[2]), p: 'Een diamine (twee NH₂-groepen) en een dizuur geven <b>amidebindingen</b> –CO–NH–. Het product is een <b>polyamide</b>. Hexaan-1,6-diamine + hexaandizuur → nylon-6,6. Ook hier komt per binding een watermolecuul vrij.'},
  {id: 'p-een', t: 'Eén monomeer, twee groepen', b: () => beeldCondensatie(M.EEN[0], null), p: 'Een monomeer kan ook zelf twee verschillende groepen hebben, zoals 2-hydroxypropaanzuur (melkzuur). Het reageert met zichzelf tot een polyester: <b>PLA</b>. PLA is afbreekbaar door hydrolyse en wordt gebruikt voor bekers en hechtdraad.'},
  {id: 'p-thermo', t: 'Thermoplast of thermoharder', b: () => toon([[{rij: {units: [{t: 'label', l: 'H'}, {t: 'O'}, {t: 'C'}, {t: 'C', down: 'OH'}, {t: 'C'}, {t: 'O'}, {t: 'label', l: 'H'}]}}], [P('propaan-1,2,3-triol (glycerol): drie OH-groepen')]], 'propaan-1,2,3-triol'), p: 'Monomeren met twee reactieve groepen geven lange, losse ketens: een <b>thermoplast</b>. Die wordt zacht bij verwarmen en kun je opnieuw vormen. Heeft een monomeer <b>drie</b> reactieve groepen, zoals propaan-1,2,3-triol, dan ontstaan dwarsverbindingen: een <b>netwerk</b>. Dat is een <b>thermoharder</b>: bij verwarmen ontleedt hij voordat hij smelt.'},
  {id: 'p-eiwitten', t: 'Eiwitten', b: () => toon([[{rij: M.aminozuurRij(M.aminozuur('Gly'))}, P('+'), {rij: M.aminozuurRij(M.aminozuur('Ala'))}], [P('→'), {rij: M.peptideRij(['Gly', 'Ala'])}, P('+ H₂O')]], 'glycine en alanine'), p: 'Eiwitten zijn polyamiden uit <b>aminozuren</b>. De COOH-groep van het ene aminozuur reageert met de NH₂-groep van het volgende. Zo ontstaat een <b>peptidebinding</b> –CO–NH– en komt water vrij. n aminozuren geven n − 1 peptidebindingen.'},
  {id: 'p-afbreken', t: 'Afbreken door hydrolyse', b: () => toon([[{rij: M.peptideRij(['Gly', 'Ala'])}, P('+ H₂O')], [P('→'), {rij: M.aminozuurRij(M.aminozuur('Gly'))}, P('+'), {rij: M.aminozuurRij(M.aminozuur('Ala'))}]], 'hydrolyse van een dipeptide'), p: 'Ester- en amidebindingen kun je met water weer verbreken. Bij de vertering splitsen enzymen zo eiwitten in aminozuren en vetten in glycerol en vetzuren. Condensatiepolymeren zoals PLA breken op dezelfde manier af; additiepolymeren zoals PE niet, daarom zijn die zo lang houdbaar in het milieu.'},
];
let W = 0;
function gaStap(i) { W = i; const w = WALK[W]; w.b(); caption(w.t, `${W + 1} van ${WALK.length}`); }
function renderUitleg() {
  const w = WALK[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${WALK.length}<span class="wdots">${WALK.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === WALK.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WALK.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Kort overzicht</h2><ul>
    <li><b>Additie:</b> monomeer met C=C, niets komt vrij, keten van alleen C-atomen.</li>
    <li><b>Condensatie:</b> monomeren met twee groepen (OH, NH₂, COOH), per binding komt H₂O vrij.</li>
    <li><b>Polyester:</b> –COO–; <b>polyamide/eiwit:</b> –CO–NH–.</li>
    <li><b>Thermoplast:</b> losse ketens; <b>thermoharder:</b> netwerk (monomeer met drie groepen).</li></ul>
    <p class="small">Systematische namen oefen je in <a href="../naamgeving/">Organische naamgeving</a>; polymeren voor het vmbo in <a href="../koolstof/">Aardolie en kunststoffen</a>.</p></section>`;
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
  {id: 1, title: 'Verestering', ex: 'zuur + alkanol → ester + water', desc: 'Geef de naam van de ester.', soort: ['ester']},
  {id: 2, title: 'Hydrolyse', ex: 'ester + water → ?', desc: 'Uit welk zuur en alkanol bestaat de ester?', soort: ['hydrolyse']},
  {id: 3, title: 'Additiepolymerisatie', ex: 'monomeer → herhalingseenheid', desc: 'Kies de juiste herhalingseenheid.', soort: ['additie']},
  {id: 4, title: 'Van polymeer naar monomeer', ex: 'PVC → ?', desc: 'Welk monomeer hoort bij dit polymeer?', soort: ['terug']},
  {id: 5, title: 'Condensatiepolymerisatie', ex: 'polyester en polyamide', desc: 'Welke monomeren, welke binding, hoeveel water?', soort: ['condensatie']},
  {id: 6, title: 'Additie of condensatie?', ex: 'kijk naar de groepen', desc: 'Welke soort polymerisatie hoort bij deze monomeren?', soort: ['soort']},
  {id: 7, title: 'Thermoplast of thermoharder', ex: 'ketens of netwerk', desc: 'Ontstaan losse ketens of een netwerk?', soort: ['netwerk']},
  {id: 8, title: 'Eiwitten', ex: 'peptidebinding', desc: 'Aminozuren, peptidebindingen en water.', soort: ['peptide']},
  {id: 9, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen.', soort: ['ester', 'hydrolyse', 'additie', 'terug', 'condensatie', 'soort', 'netwerk', 'peptide']},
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
  caption(Q.label, Q.cap || 'Kijk naar de reactieve groepen van de monomeren.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, ...extra});
const mixKeuze = (goed, fout) => { const o = M.hussel([goed, ...fout.filter(x => x !== goed)]).slice(0, 4); if (!o.includes(goed)) o[0] = goed; return {o, g: o.indexOf(goed)}; };
function bouwVraag(soort) {
  if (soort === 'ester') {
    const v = M.genVerestering();
    const w = mixKeuze('water', ['waterstof', 'koolstofdioxide', 'zuurstof']);
    return {sleutel: 'e' + v.ester, label: 'verestering', resTekst: `${v.zuur} + ${v.alkanol} → ${v.ester}`, beeld: na => na ? beeldEster(v.n, v.k) : toon([[{rij: M.zuurRij(v.n)}, P('+'), {rij: M.alkanolRij(v.k)}]], `${v.zuur} en ${v.alkanol}`), cap: 'Het zuur en het alkanol koppelen. Kijk naar de gestippelde atomen.',
      prompt: `<div class="ask">Welke ester ontstaat uit deze stoffen?</div><div class="mid">${esc(v.zuur)} + ${esc(v.alkanol)}</div>`,
      stappen: [
        keuze('Welk klein molecuul komt vrij?', 'Het zuur verliest OH, het alkanol H.', 'full', w.o, w.g, w.o.map(() => 'OH + H vormen samen H₂O.')),
        keuze('Welk deel komt vooraan in de naam?', 'De naam begint met de alkylgroep van het alkanol.', 'medium', [M.ALKYL[v.k - 1], M.ALKYL[v.k % 4]], 0, ['', 'Die alkylgroep hoort niet bij het alkanol.']),
        {titel: 'Naam van de ester', hint: 'alkylgroep van het alkanol + zuurdeel met -oaat.', toon: 'altijd', soort: 'naam', r: v.r, antwoordNaam: v.ester}],
      extra: [`${esc(v.vgl)}`, `Naam: <b>${esc(v.ester)}</b> (${esc(M.ALKYL[v.k - 1])} van ${esc(v.alkanol)}, ${esc(v.ester.slice(M.ALKYL[v.k - 1].length))} van ${esc(v.zuur)}).`]};
  }
  if (soort === 'hydrolyse') {
    const v = M.genHydrolyse();
    return {sleutel: 'h' + v.ester, label: 'hydrolyse', resTekst: `${v.ester} → ${v.goed}`, beeld: na => na ? beeldEster(v.n, v.k, true) : toon([[{rij: {units: M.esterRij(v.n, v.k).units}}, P('+ H₂O')]], v.ester),
      prompt: `<div class="ask">Bij hydrolyse van deze ester ontstaan een alkanol en een zuur. Welke?</div><div class="mid">${esc(v.ester)}</div>`,
      stappen: [keuze('Welke stoffen ontstaan?', 'Het eerste deel van de naam (…yl) komt van het alkanol; het deel met -oaat van het zuur.', 'altijd', v.opties, v.opties.indexOf(v.goed), v.opties.map(o => o === v.goed ? '' : 'Kijk welk deel van de naam bij het alkanol hoort en welk bij het zuur.'))],
      extra: [`${esc(v.ester)} + water → ${esc(v.goed)}.`]};
  }
  if (soort === 'additie') {
    const m = M.genAdditie(), af = M.afleidersAdditie(m), opties = M.hussel([{rij: M.herhaalRij(m), goed: true}, ...af]);
    return {sleutel: 'a' + m.id, label: 'additie', resTekst: `${m.naam} → ${m.poly}`, beeld: na => na ? beeldAdditie(m) : toon([[{rij: M.monomeerRij(m)}]], m.naam),
      prompt: `<div class="ask">Welke herhalingseenheid hoort bij het additiepolymeer van ${esc(m.naam)}?</div>`,
      stappen: [keuze('Kies de herhalingseenheid', 'De dubbele binding klapt open; de groepen blijven aan dezelfde C-atomen.', 'altijd', opties.map(o => `<span class="optsvg">${T.teken([[{rij: o.rij}]], {klein: true, label: 'herhalingseenheid'})}</span>`), opties.findIndex(o => o.goed), opties.map(o => o.waarom || ''), {grid: true})],
      extra: [`${esc(m.naam)} → ${esc(m.poly)} (${esc(m.afk)}).`]};
  }
  if (soort === 'terug') {
    const m = M.genAdditie(), fout = M.hussel(M.ADDITIE.filter(x => x.id !== m.id)).slice(0, 3).map(x => x.naam), k = mixKeuze(m.naam, fout);
    return {sleutel: 't' + m.id, label: 'monomeer', resTekst: `${m.poly} ← ${m.naam}`, beeld: na => na ? beeldAdditie(m) : toon([[{rij: M.stukjeAdditie(m)}]], 'stukje polymeer'),
      cap: 'Een stukje van het polymeer: drie monomeren.',
      prompt: `<div class="ask">Rechts staat een stukje van een additiepolymeer. Van welk monomeer is het gemaakt?</div>`,
      stappen: [keuze('Monomeer', 'Neem twee C-atomen uit de keten met hun groepen en zet er een dubbele binding tussen.', 'altijd', k.o, k.g, k.o.map(x => x === m.naam ? '' : 'Vergelijk de groepen aan de keten met die van dit monomeer.'))],
      extra: [`Het polymeer is ${esc(m.poly)} (${esc(m.afk)}).`]};
  }
  if (soort === 'condensatie') {
    const c = M.genCondensatie(), af = M.afleidersCondensatie(c), typeOpties = ['polyester', 'polyamide'];
    return {sleutel: 'c' + c.a.id + (c.b?.id || ''), label: 'condensatie', resTekst: `${af.goed} → ${c.type}`, beeld: na => na ? beeldCondensatie(c.a, c.b) : toon([[{rij: M.herhaalRijC(c.a, c.b)}]], 'herhalingseenheid'),
      cap: 'De herhalingseenheid van het polymeer.',
      prompt: `<div class="ask">Rechts staat de herhalingseenheid van een condensatiepolymeer.</div>`,
      stappen: [
        keuze('Polyester of polyamide?', 'Zoek in de keten –COO– (ester) of –CO–NH– (amide).', 'full', typeOpties, typeOpties.indexOf(c.type), ['Zit er een N in de keten?', 'Zit er een N in de keten?']),
        keuze('Van welke monomeren is het gemaakt?', 'Knip de ester- of amidebinding door. De O of N krijgt een H terug, de C=O een OH.', 'altijd', af.opties, af.opties.indexOf(af.goed), af.opties.map(o => o === af.goed ? '' : 'Tel de C-atomen tussen de groepen en kijk of er O of N in de keten zit.')),
        getal('Hoeveel watermoleculen komen vrij per herhalingseenheid?', 'Per ester- of amidebinding komt één H₂O vrij. Hoeveel bindingen maakt één herhalingseenheid?', 'medium', c.water, {label: 'Aantal H₂O'})],
      extra: [`${esc(c.type)} uit ${esc(af.goed)}${c.bekend ? ` (${esc(c.bekend)})` : ''}; per herhalingseenheid ${c.water} H₂O.`]};
  }
  if (soort === 'soort') {
    const s = M.genSoort();
    return {sleutel: 's' + s.tekst, label: 'soort', resTekst: `${s.tekst}: ${s.soort}`, beeld: null,
      prompt: `<div class="ask">Welke soort polymerisatie hoort bij deze monomeren?</div><div class="mid">${esc(s.tekst)}</div>`,
      stappen: [keuze('Additie of condensatie?', 'Een C=C → additie. Twee groepen die water kunnen afsplitsen (OH, NH₂, COOH) → condensatie.', 'altijd', ['additiepolymerisatie', 'condensatiepolymerisatie'], s.soort === 'additie' ? 0 : 1, [s.uitleg, s.uitleg])],
      extra: [s.uitleg]};
  }
  if (soort === 'netwerk') {
    const x = M.genNetwerk();
    return {sleutel: 'n' + x.monomeren.join(), label: 'netwerk', resTekst: `${x.monomeren.join(' + ')}: ${x.soort}`, beeld: null,
      prompt: `<div class="ask">Ontstaat uit deze monomeren een thermoplast of een thermoharder?</div><div class="mid">${esc(x.monomeren.join(' + '))}</div>`,
      stappen: [keuze('Thermoplast of thermoharder?', 'Tel de reactieve groepen per monomeer. Drie of meer → dwarsverbindingen → netwerk.', 'altijd', ['thermoplast', 'thermoharder'], x.soort === 'thermoplast' ? 0 : 1, [x.uitleg, x.uitleg])],
      extra: [x.uitleg]};
  }
  // peptide
  const p = M.genPeptide(), ids = [p.a.id, p.b.id];
  const variant = Math.random();
  if (variant < .5) {
    const opties = M.hussel([`${p.a.naam} en ${p.b.naam}`, `${p.a.naam} en ${M.AMINOZUREN.find(x => x.id !== p.a.id && x.id !== p.b.id).naam}`, `${p.b.naam} en ${M.AMINOZUREN.filter(x => x.id !== p.a.id && x.id !== p.b.id).at(-1).naam}`]);
    return {sleutel: 'p' + ids.join(), label: 'eiwitten', resTekst: `${ids.join('–')} → ${p.a.naam} + ${p.b.naam}`, beeld: () => toon([[{rij: M.peptideRij(ids)}]], 'dipeptide'),
      cap: 'Een dipeptide. Zoek de peptidebinding.',
      prompt: `<div class="ask">Welke aminozuren ontstaan bij hydrolyse van het dipeptide rechts?</div>`,
      stappen: [getal('Hoeveel peptidebindingen heeft dit molecuul?', 'Zoek –CO–NH– in de keten.', 'full', 1, {label: 'Aantal'}),
        keuze('Aminozuren', `Knip de peptidebinding door en vergelijk de zijgroepen: ${M.AMINOZUREN.map(a => `${a.naam} ${a.R}`).join(', ')}.`, 'altijd', opties, opties.indexOf(`${p.a.naam} en ${p.b.naam}`), opties.map(() => 'Vergelijk de zijgroepen R aan de C-atomen naast de NH.'))],
      extra: [`Zijgroepen: ${esc(p.a.R)} (${esc(p.a.naam)}) en ${esc(p.b.R)} (${esc(p.b.naam)}).`]};
  }
  return {sleutel: 'q' + p.lengte, label: 'eiwitten', resTekst: `${p.lengte} aminozuren → ${p.bindingen} peptidebindingen`, beeld: null,
    prompt: `<div class="ask">Een peptide bestaat uit ${p.lengte} aminozuren. Hoeveel watermoleculen komen vrij als het wordt gevormd?</div>`,
    stappen: [getal('Aantal peptidebindingen', 'Tussen elk paar buren zit één binding.', 'medium', p.bindingen, {label: 'Aantal'}), getal('Aantal H₂O', 'Bij elke peptidebinding komt één watermolecuul vrij.', 'altijd', p.bindingen, {label: 'Aantal H₂O', fout: v => v === p.lengte ? `Niet ${p.lengte}: tussen ${p.lengte} aminozuren zitten ${p.bindingen} bindingen.` : ''})],
    extra: [`${p.lengte} aminozuren → ${p.bindingen} peptidebindingen → ${p.bindingen} H₂O.`]};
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
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">Naam</label><input id="in${i}" class="naamin" autocomplete="off" autocapitalize="off" spellcheck="false" ${af ? `disabled value="${esc(s.ingevuld || s.antwoordNaam)}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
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
    if (v !== s.juist) { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(s.fout?.(v) || 'Tel nog eens.')}`; return; }
    s.goedTekst = ''; stapGoed(i); return;
  }
  if (!tekst) { fb.className = 'fb hint'; fb.innerHTML = '<b>Leeg.</b> Typ een naam.'; return; }
  const c = N.controleerNaam(tekst, s.r);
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
