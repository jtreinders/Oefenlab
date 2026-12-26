/* =====================================================================
   Reactiemechanismen (vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Mechanismen in model.js; tekeningen en animatie in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'mechanismen';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${String(w) === String(gekozen) ? 'selected' : ''}>${esc(t)}</option>`).join('');

function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function geenBeeld(t) { stopAnim(); $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = t; }
function beeld(svg) { stopAnim(); $('#leeg').hidden = true; $('#beeld').hidden = false; $('#beeld').innerHTML = svg; }
let stopAnim = () => {};

/* Korte formules van de deeltjes, voor keuzeantwoorden */
const F = {kation1: '⁺CH₂–CH₂Br', Brmin: 'Br⁻', Clmin: 'Cl⁻', kation2: 'CH₃–⁺CH–CH₃', kation3: 'BrCH₂–⁺CH–CH=CH₂', kation4: 'BrCH₂–CH=CH–⁺CH₂', tBuPlus: '(CH₃)₃C⁺',
  dibroomethaan: 'BrCH₂–CH₂Br', broomchloorethaan: 'BrCH₂–CH₂Cl', broompropaan: 'CH₃–CHBr–CH₃', dibroombuteen14: 'BrCH₂–CH=CH–CH₂Br', methanol: 'CH₃OH', tBuOH: '(CH₃)₃COH',
  CH3rad: 'CH₃·', Clrad: 'Cl·', HCl: 'HCl', CH3Cl: 'CH₃Cl', C2H6: 'C₂H₆'};
const lab = l => l.replace(/[₀-₉]/g, d => d);   // labels zijn al netjes

/* =====================================================================
   Tabbladen (alleen vwo)
   ===================================================================== */
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(W);
  if (t === 'oefen' && !Q) { beeld(T.stap(M.mech('additie-br2').stappen[0])); caption('Leerpad', 'Kies een onderdeel.'); }
  render();
}
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
}

/* =====================================================================
   Vrij proberen: mechanisme stap voor stap, met animatie
   ===================================================================== */
let V = lees('vrij', null);
if (!V || !V.m) V = {m: 'additie-br2', s: 0};
let speelt = false;
function renderVrij() {
  const m = M.mech(V.m) || M.MECHANISMEN[0]; if (V.s >= m.stappen.length) V.s = 0;
  const st = m.stappen[V.s];
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een reactie en loop het mechanisme stap voor stap door. Met <b>Afspelen</b> zie je de elektronen langs de pijlen bewegen. Boven staat de toestand vóór de stap, onder die erna.</p></div></details></div>
    <div class="vrijform"><div><label for="vm">Reactie</label><select id="vm">${opt(M.MECHANISMEN.map(x => [x.id, x.titel]), m.id)}</select></div>
    <p class="small">${m.vergelijking}</p>
    <div class="wprog">Stap ${V.s + 1} van ${m.stappen.length}: <b>${esc(st.fase)}</b></div>
    <div class="actions"><button type="button" class="btn sec" id="vvor" ${V.s === 0 ? 'disabled' : ''}>← Vorige stap</button>
      <button type="button" class="btn" id="vspeel" ${st.pijlen.length ? '' : 'disabled'}>${speelt ? 'Pauze' : 'Afspelen'}</button>
      <button type="button" class="btn sec" id="vvol" ${V.s === m.stappen.length - 1 ? 'disabled' : ''}>Volgende stap →</button></div></div></section>
    <section class="card"><h3>Wat gebeurt er?</h3><div class="uitwerking" aria-live="polite"><p>${st.tekst}</p>${st.pijlen.length ? '' : '<p class="small">Bij deze stap tekenen we geen pijlen; de radicalen zie je aan het losse elektron (gekleurde stip).</p>'}</div></section>`;
  $('#vm').onchange = e => { V.m = e.target.value; V.s = 0; speelt = false; bewaar('vrij', V); renderVrij(); };
  $('#vvor').onclick = () => { V.s--; speelt = false; bewaar('vrij', V); renderVrij(); };
  $('#vvol').onclick = () => { V.s++; speelt = false; bewaar('vrij', V); renderVrij(); };
  $('#vspeel').onclick = () => {
    if (speelt) { speelt = false; stopAnim(); stopAnim = () => {}; renderVrijKnop(); return; }
    speelt = true; renderVrijKnop();
    stopAnim = T.animeer($('#beeld svg'), () => { speelt = false; renderVrijKnop(); });
  };
  if (!speelt) { beeld(T.stap(st)); caption(m.titel, `${st.fase} · stap ${V.s + 1} van ${m.stappen.length}`); }
}
function renderVrijKnop() { const b = $('#vspeel'); if (b) b.textContent = speelt ? 'Pauze' : 'Afspelen'; }

/* =====================================================================
   Uitleg
   ===================================================================== */
const S = (id, i, o) => () => T.stap(M.mech(id).stappen[i], o);
const WALK = [
  {id: 'm-wat', t: 'Wat is een reactiemechanisme?', b: S('additie-br2', 0, {zonderPijlen: true}), p: 'Een reactievergelijking laat zien wat er reageert en wat er ontstaat. Een <b>reactiemechanisme</b> laat zien hoe dat gebeurt: in welke stappen, welke bindingen breken en welke ontstaan. Daarvoor teken je lewisstructuren met de vrije elektronenparen erbij.'},
  {id: 'm-pijlen', t: 'Elektronenpijlen', b: S('additie-br2', 1), p: 'Een gebogen pijl laat zien waar een <b>elektronenpaar</b> naartoe gaat. De pijl begint bij een vrij elektronenpaar of bij een binding. De pijl eindigt bij een atoom (dat krijgt het paar) of tussen twee atomen (daar ontstaat een nieuwe binding). Een halve pijl (vishaak) verplaatst één elektron.'},
  {id: 'm-splitsing', t: 'Homolytisch en heterolytisch', b: S('radicaal', 0), p: 'Breekt een binding en krijgt elk atoom één elektron, dan heet dat <b>homolytisch</b>: er ontstaan radicalen. Krijgt één atoom het hele paar, dan is de splitsing <b>heterolytisch</b>: er ontstaan ionen.'},
  {id: 'r-initiatie', t: 'Radicaalreactie: initiatie', b: S('radicaal', 0), p: 'Een radicaalreactie begint met de <b>initiatie</b>: licht splitst Cl₂ in twee chloorradicalen. Een <b>radicaal</b> heeft een ongepaard elektron en is heel reactief.'},
  {id: 'r-propagatie', t: 'Propagatie', b: S('radicaal', 1), p: 'Bij de <b>propagatie</b> reageert een radicaal met een molecuul. Er ontstaat steeds weer een nieuw radicaal: CH₄ + Cl· → CH₃· + HCl en CH₃· + Cl₂ → CH₃Cl + Cl·. Zo loopt een kettingreactie.'},
  {id: 'r-terminatie', t: 'Terminatie', b: S('radicaal', 3), p: 'Bij de <b>terminatie</b> reageren twee radicalen met elkaar. Het aantal radicalen daalt en de keten stopt. Zo ontstaan ook bijproducten, zoals ethaan. Omdat ook CH₃Cl weer een H kan verliezen, ontstaan ook CH₂Cl₂, CHCl₃ en CCl₄.'},
  {id: 'i-nucleofiel', t: 'Nucleofiel en elektrofiel', b: S('additie-br2', 1), p: 'Een <b>nucleofiel</b> heeft een vrij elektronenpaar (of een dubbele binding) en zoekt een positief deel van een ander deeltje. Een <b>elektrofiel</b> heeft een tekort aan elektronen: een positieve lading of δ+. De pijl loopt altijd van het nucleofiel naar het elektrofiel.'},
  {id: 'i-stap1', t: 'Ionaire additie: stap 1', b: S('additie-br2', 0), p: 'Bij de additie van broom aan een alkeen valt de dubbele binding een broomatoom aan. De Br–Br-binding splitst heterolytisch. Er ontstaan een <b>carbokation</b> (positief C-atoom) en een bromide-ion.'},
  {id: 'i-stap2', t: 'Ionaire additie: stap 2', b: S('additie-br2', 1), p: 'Het bromide-ion valt het carbokation aan. Zo ontstaat 1,2-dibroomethaan. Zitten er ook andere nucleofielen in de oplossing, zoals Cl⁻ of watermoleculen, dan kunnen die in stap 2 ook reageren.'},
  {id: 'i-14', t: '1,4-additie', b: S('additie-14', 1), p: 'Bij buta-1,3-dieen ligt de positieve lading naast een dubbele binding. Die lading kan verschuiven naar C4. Daarom ontstaan twee producten: 3,4-dibroombut-1-een (1,2-additie) en 1,4-dibroombut-2-een (1,4-additie).'},
  {id: 's-substitutie', t: 'Substitutie en snelheidsbepalende stap', b: S('sn-twee', 0), p: 'Bij een nucleofiele substitutie vervangt een nucleofiel een halogeenatoom. Soms gebeurt dat in één stap, soms via een carbokation. De langzaamste stap is de <b>snelheidsbepalende stap</b>: alleen de deeltjes in die stap bepalen de reactiesnelheid.'},
];
let W = 0;
function gaStap(i) { W = Math.max(0, Math.min(WALK.length - 1, i)); beeld(WALK[W].b()); caption(WALK[W].t, `${W + 1} van ${WALK.length}`); }
function renderUitleg() {
  const w = WALK[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${WALK.length}<span class="wdots">${WALK.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === WALK.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WALK.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Begrippen</h2><ul>${M.BEGRIPPEN.map(x => `<li><b>${x.b}</b>: ${x.d}</li>`).join('')}</ul>
    <p class="small">Structuurformules en namen oefen je in <a href="../naamgeving/">Organische naamgeving</a>, de reactietypen in <a href="../organische-reacties/">Organische reacties</a>.</p></section>`;
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(id) {
  const stap = WALK.find(x => x.id === id); if (!stap) return;
  if (TAB !== 'uitleg') zetTab('uitleg');
  gaStap(WALK.indexOf(stap)); renderUitleg();
  const kop = $('#left .wstep h3'); if (kop) { kop.tabIndex = -1; kop.focus(); }
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < WALK.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Begrippen', ex: 'radicaal, nucleofiel, heterolytisch', desc: 'Ken de woorden van reactiemechanismen.', soort: ['begrip', 'splits']},
  {id: 2, title: 'Radicaalreactie: fasen', ex: 'initiatie, propagatie, terminatie', desc: 'In welke fase hoort deze stap?', soort: ['fase']},
  {id: 3, title: 'Radicaalreactie: aanvullen', ex: 'CH₃· + Cl₂ → ?', desc: 'Vul een stap aan en verklaar bijproducten.', soort: ['aanvul', 'bijprod']},
  {id: 4, title: 'Elektronenpijlen lezen', ex: 'van binding naar atoom', desc: 'Wat laat een pijl zien?', soort: ['pijl']},
  {id: 5, title: 'Nucleofiel en elektrofiel', ex: 'wie valt wie aan?', desc: 'Wijs het nucleofiel en het elektrofiel aan.', soort: ['nucel']},
  {id: 6, title: 'Ionaire additie', ex: 'carbokation, ook Cl⁻ of water', desc: 'Welk tussenproduct en welke producten ontstaan?', soort: ['tussen', 'anders']},
  {id: 7, title: '1,4-additie', ex: 'buta-1,3-dieen + Br₂', desc: 'Waar zit de lading en welke producten ontstaan?', soort: ['veertien']},
  {id: 8, title: 'Snelheidsbepalende stap', ex: 'wat gebeurt er als [OH⁻] verdubbelt?', desc: 'Koppel het mechanisme aan de reactiesnelheid.', soort: ['snelheid']},
  {id: 9, title: 'Alles door elkaar', ex: 'vwo', desc: 'Vragen van alle onderdelen.', soort: ['begrip', 'splits', 'fase', 'aanvul', 'bijprod', 'pijl', 'nucel', 'tussen', 'anders', 'veertien', 'snelheid']},
];
const levels = () => LEVELS;
const isVwo = () => true;
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${L.map((l, k) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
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
const mix = (goed, fout) => { const o = M.hussel([...new Set([goed, ...fout.filter(x => x && x !== goed)])].slice(0, 4)); if (!o.includes(goed)) o[0] = goed; return {o, g: o.indexOf(goed)}; };
const een = (sleutel, label, vraag, goed, fout, hint, uitleg, b = null, foutUitleg = 'Kijk nog eens naar de uitleg.') => {
  const k = mix(goed, fout);
  return {sleutel, label, resTekst: goed, beeld: b, prompt: `<div class="mid">${vraag}</div>`, stappen: [keuze('Kies het juiste antwoord', hint, 'altijd', k.o, k.g, k.o.map(() => foutUitleg))], extra: [uitleg]};
};
/* Beschrijving van een pijl in woorden */
function pijlTekst(st, p) {
  const d = i => M.DEELTJES[st.voor[i]], at = (i, id) => { const l = d(i).atomen.find(a => a.id === id).l; return /C(?!l)/.test(l) ? 'C' : l; };
  const [vs, vd, v1, v2] = p.van, [ns, nd, n1, nd2, n2] = p.naar;
  const bron = vs === 'bind' ? (d(vd).bindingen.find(b => (b[0] === v1 && b[1] === v2) || (b[0] === v2 && b[1] === v1))[2] === 2 ? 'Het elektronenpaar van de dubbele binding' : `Het bindende elektronenpaar van ${at(vd, v1)}–${at(vd, v2)}`) : `Een vrij elektronenpaar van ${at(vd, v1)}`;
  const doel = ns === 'atoom' ? `gaat helemaal naar ${at(nd, n1)}` : `vormt een nieuwe binding tussen ${at(nd, n1)} en ${at(nd2, n2)}`;
  return `${bron} ${doel}`;
}
function bouwVraag(soort) {
  if (soort === 'begrip') {
    const b = M.kies(M.BEGRIPPEN);
    return een('b' + b.b, 'begrippen', `Welk begrip hoort bij: <i>${esc(b.d)}</i>?`, b.b, M.hussel(M.BEGRIPPEN.filter(x => x !== b)).slice(0, 3).map(x => x.b), 'Lees de omschrijving woord voor woord.', `${b.b}: ${b.d}.`);
  }
  if (soort === 'splits') {
    const g = M.kies([{m: 'radicaal', s: 0, a: 'homolytisch: elk atoom krijgt één elektron'}, {m: 'additie-br2', s: 0, a: 'heterolytisch: één atoom krijgt het hele paar'}, {m: 'sn-twee', s: 0, a: 'heterolytisch: één atoom krijgt het hele paar'}, {m: 'additie-hbr', s: 0, a: 'heterolytisch: één atoom krijgt het hele paar'}]);
    const st = M.mech(g.m).stappen[g.s];
    return {...een('s' + g.m, 'splitsing', `Hoe splitst de binding in deze stap (${esc(M.mech(g.m).kort)})?`, g.a, ['homolytisch: elk atoom krijgt één elektron', 'heterolytisch: één atoom krijgt het hele paar', 'er breekt geen binding'], 'Kijk naar de pijlen: halve pijlen (één elektron) of hele pijlen (een paar)? Ontstaan er radicalen of ionen?', `${g.a}. ${st.tekst.replace(/<[^>]+>/g, '')}`), beeld: () => beeld(T.stap(st)), cap: M.mech(g.m).titel};
  }
  if (soort === 'fase') {
    const r = M.kies(M.RADICAALSTAPPEN);
    return een('f' + r.v, 'radicaalreactie', `In welke fase van een radicaalreactie hoort deze stap?<br><span class="rm-vgl">${r.v}</span>`, r.f, ['initiatie', 'propagatie', 'terminatie'], 'Initiatie: radicalen ontstaan uit een molecuul. Propagatie: radicaal in, radicaal uit. Terminatie: twee radicalen worden één molecuul.',
      `${r.v}: ${r.f}.`, null, 'Tel de radicalen links en rechts.');
  }
  if (soort === 'aanvul') {
    const a = M.kies(M.AANVULLEN);
    return een('a' + a.v, 'radicaalreactie', `Vul de stap aan:<br><span class="rm-vgl">${a.v} …</span>`, a.g, a.f, 'Een radicaal neemt één atoom over of vormt met een ander radicaal een binding. Let op: de atomen moeten kloppen.', `${a.v} ${a.g}.`, null, 'Controleer of de atomen kloppen en of er een radicaal overblijft.');
  }
  if (soort === 'bijprod') {
    const b = M.kies([
      {v: 'Bij het chloreren van methaan ontstaat ook een beetje ethaan. Hoe ontstaat dat?', g: 'Twee methylradicalen vormen samen een binding (terminatie)', f: ['Methaan reageert met chloormethaan', 'Twee methaanmoleculen reageren met elkaar', 'Een chloorradicaal reageert met methaan']},
      {v: 'Bij het chloreren van methaan ontstaat ook dichloormethaan. Hoe?', g: 'Een chloorradicaal neemt een H-atoom van chloormethaan over; dat radicaal reageert met Cl₂', f: ['Chloormethaan reageert met HCl', 'Twee chloormethaanmoleculen reageren', 'Methaan reageert in één stap met twee Cl₂']},
      {v: 'Welk bijproduct verwacht je bij het chloreren van ethaan als twee ethylradicalen elkaar treffen?', g: 'butaan', f: ['propaan', 'etheen', 'ethaan']},
      {v: 'Waarom heet een radicaalreactie een kettingreactie?', g: 'In de propagatie ontstaat steeds weer een nieuw radicaal', f: ['De producten vormen een keten', 'De reactie stopt na één stap', 'Er zijn altijd lange moleculen nodig']},
    ]);
    return een('bp' + b.v, 'radicaalreactie', esc(b.v), b.g, b.f, 'Denk aan alle radicalen die tijdens de reactie aanwezig zijn.', b.g + '.');
  }
  if (soort === 'pijl') {
    const opties = []; for (const m of M.MECHANISMEN) m.stappen.forEach((st, i) => st.pijlen.forEach((p, j) => { if (!p.half) opties.push([m, st, j]); }));
    const [m, st, j] = M.kies(opties), goed = pijlTekst(st, st.pijlen[j]);
    const fout = M.hussel(opties.map(([, s2, j2]) => pijlTekst(s2, s2.pijlen[j2])).filter(t => t !== goed)).slice(0, 3);
    const stap1 = {...st, pijlen: [st.pijlen[j]]};
    return {...een('p' + m.id + st.fase + j, 'elektronenpijl', 'Wat laat de getekende pijl zien?', goed, fout, 'Waar begint de pijl: bij een binding of bij een vrij elektronenpaar? Eindigt hij bij een atoom of tussen twee atomen?', `${goed}. ${st.tekst.replace(/<[^>]+>/g, '')}`), beeld: na => beeld(T.stap(stap1, {zonderNa: !na})), cap: m.titel};
  }
  if (soort === 'nucel') {
    const n = M.kies([
      {m: 'additie-br2', s: 1, v: 'Welk deeltje is in deze stap het nucleofiel?', g: 'het bromide-ion', f: ['het carbokation', 'het broomatoom dat al aan C vastzit', 'etheen']},
      {m: 'additie-br2', s: 1, v: 'Welk deeltje is in deze stap het elektrofiel?', g: 'het carbokation', f: ['het bromide-ion', 'een watermolecuul', 'het broommolecuul']},
      {m: 'additie-br2', s: 0, v: 'Welk deeltje is in deze stap het nucleofiel?', g: 'etheen (de dubbele binding)', f: ['het broommolecuul', 'het bromide-ion', 'het carbokation']},
      {m: 'sn-een', s: 0, v: 'Welk deeltje is het nucleofiel?', g: 'het hydroxide-ion', f: ['chloormethaan', 'het chloride-ion', 'methanol']},
      {m: 'sn-een', s: 0, v: 'Welk atoom wordt aangevallen?', g: 'het C-atoom (δ+) naast chloor', f: ['het Cl-atoom', 'een H-atoom', 'het O-atoom']},
      {m: 'additie-hbr', s: 0, v: 'Welk atoom van HBr wordt aangevallen door de dubbele binding?', g: 'het H-atoom (δ+)', f: ['het Br-atoom (δ−)', 'geen van beide', 'beide tegelijk']},
    ]);
    const st = M.mech(n.m).stappen[n.s];
    return {...een('n' + n.m + n.s + n.v, 'nucleofiel en elektrofiel', esc(n.v), n.g, n.f, 'Het nucleofiel heeft elektronen over (vrij paar, negatieve lading of dubbele binding); het elektrofiel heeft er te weinig (+ of δ+). De pijl loopt van nucleofiel naar elektrofiel.', `${n.g}.`), beeld: () => beeld(T.stap(st)), cap: M.mech(n.m).titel};
  }
  if (soort === 'tussen') {
    const m = M.kies(M.MECHANISMEN.filter(x => x.soort !== 'radicaal' && x.id !== 'sn-een' && x.id !== 'additie-nacl')), st = m.stappen[0], goed = st.na.map(n => F[n]).join(' en ');
    const alle = ['kation1', 'kation2', 'kation3', 'tBuPlus'].filter(k => !st.na.includes(k)).map(k => `${F[k]} en Br⁻`);
    return {...een('t' + m.id, 'tussenproduct', `Wat ontstaat er in de eerste stap van deze reactie?<br><span class="rm-vgl">${m.vergelijking}</span>`, goed, [...M.hussel(alle).slice(0, 2), m.stappen.at(-1).na.map(n => F[n]).join(' en ')], 'Volg de pijlen: welke binding ontstaat, welke breekt? Op welk C-atoom komt de positieve lading?', `${goed}. ${st.tekst.replace(/<[^>]+>/g, '')}`), beeld: na => beeld(T.stap(st, {zonderNa: !na})), cap: m.titel};
  }
  if (soort === 'anders') {
    const x = M.kies([{ion: 'chloride-ionen (NaCl-oplossing)', p: 'BrCH₂–CH₂Cl', z: 'ClCH₂–CH₂Cl'}, {ion: 'jodide-ionen (KI-oplossing)', p: 'BrCH₂–CH₂I', z: 'ICH₂–CH₂I'}, {ion: 'water (broom in water)', p: 'BrCH₂–CH₂OH', z: 'HOCH₂–CH₂OH'}]);
    const goed = `BrCH₂–CH₂Br en ${x.p}`;
    return {...een('an' + x.ion, 'ionaire additie', `Etheen reageert met broom in een oplossing met ${esc(x.ion)}. Welke producten ontstaan?`, goed, ['alleen BrCH₂–CH₂Br', `BrCH₂–CH₂Br, ${x.p} en ${x.z}`, `alleen ${x.z}`], 'In stap 1 komt er altijd een broomatoom aan. In stap 2 kan elk nucleofiel in de oplossing het carbokation aanvallen.', `${goed}. ${x.z} ontstaat niet, want de eerste stap is altijd de aanval op Br₂.`), beeld: () => beeld(T.stap(M.mech('additie-nacl').stappen[1], {zonderNa: true})), cap: 'Additie met een ander nucleofiel'};
  }
  if (soort === 'veertien') {
    const v = M.kies([
      {v: 'Op welke C-atomen kan de positieve lading in het carbokation zitten?', g: 'op C2 en op C4', f: ['alleen op C2', 'op C1 en C3', 'alleen op C4'], s: 1, b: 1},
      {v: 'Welke producten ontstaan bij de additie van Br₂ aan buta-1,3-dieen?', g: '3,4-dibroombut-1-een en 1,4-dibroombut-2-een', f: ['alleen 3,4-dibroombut-1-een', 'alleen 1,4-dibroombutaan', '1,2,3,4-tetrabroombutaan'], s: 2, b: 0},
      {v: 'Waar zit de dubbele binding na een 1,4-additie?', g: 'tussen C2 en C3', f: ['tussen C1 en C2', 'tussen C3 en C4', 'er is geen dubbele binding meer'], s: 2, b: 0},
    ]);
    const stappen14 = M.mech('additie-14').stappen, st = stappen14[v.s];
    return {...een('v' + v.v, '1,4-additie', esc(v.v), v.g, v.f, 'Bekijk hoe het elektronenpaar van de tweede dubbele binding kan opschuiven.', `${v.g}. ${st.tekst.replace(/<[^>]+>/g, '')}`), beeld: na => beeld(na ? T.stap(st) : T.stap(stappen14[v.b], {zonderNa: true})), cap: '1,4-additie'};
  }
  // snelheid
  const s = M.kies([
    {m: 'sn-twee', v: 'Wat gebeurt er met de reactiesnelheid als je de concentratie OH⁻ verdubbelt?', g: 'die blijft gelijk', f: ['die verdubbelt', 'die halveert', 'die wordt vier keer zo groot']},
    {m: 'sn-twee', v: 'Wat gebeurt er met de reactiesnelheid als je de concentratie (CH₃)₃CBr verdubbelt?', g: 'die verdubbelt', f: ['die blijft gelijk', 'die halveert', 'die wordt vier keer zo groot']},
    {m: 'sn-twee', v: 'Welke stap is de snelheidsbepalende stap?', g: 'de langzaamste stap: het ontstaan van het carbokation', f: ['de snelste stap', 'de laatste stap', 'de stap met de meeste deeltjes']},
    {m: 'sn-een', v: 'Deze substitutie verloopt in één stap. Wat gebeurt er met de reactiesnelheid als je de concentratie OH⁻ verdubbelt?', g: 'die verdubbelt', f: ['die blijft gelijk', 'die halveert', 'die wordt vier keer zo groot']},
  ]);
  return {...een('sn' + s.v, 'snelheid', esc(s.v), s.g, s.f, 'Alleen de deeltjes die in de snelheidsbepalende stap reageren, bepalen de snelheid.', `${s.g}.`), beeld: () => beeld(T.stap(M.mech(s.m).stappen[0])), cap: M.mech(s.m).titel};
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
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
