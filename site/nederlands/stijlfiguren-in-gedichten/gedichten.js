// Stijlfiguren in gedichten — beeldspraak en stijlfiguren herkennen in echte oude gedichten (Nederlands, leerjaar 2).
// De strofen komen uit de Tekstenbank (publiek domein); data.js wordt gebouwd met bronnen/gedichtenlab/bouw.py.
// Niets wordt verstuurd; voortgang alleen in localStorage.
import DATA from './data.js';

import { HULP } from './uitleghulp.js';
const { UitlegHulp } = window;
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const SLEUTEL = 'gedichtenlab_staat';

const BEGRIP = {
  vergelijking: 'Het object (wat er echt is) en het beeld staan er allebei, vaak met <i>als</i>, <i>zoals</i> of <i>gelijk</i>.',
  metafoor: 'Alleen het beeld staat er. Het object moet je zelf bedenken.',
  personificatie: 'Iets wat geen mens is, doet iets menselijks: lachen, kussen, huilen, slapen.',
  herhaling: 'Een woord, een stuk van een regel of een hele regel komt terug.',
  opsomming: 'Een rij dingen achter elkaar.',
  'opsomming in drieën': 'Precies drie dingen achter elkaar.',
  climax: 'Een opsomming die steeds sterker wordt.',
  tegenstelling: 'Twee dingen staan tegenover elkaar.',
  overdrijving: 'Iets wordt groter, erger of mooier gemaakt dan het is.'
};
const HINT = {
  beeld: 'Zoek het beeld: het woord dat je niet letterlijk moet nemen. Doet iets niet-menselijks iets menselijks? Personificatie. Staan object en beeld er allebei? Vergelijking. Alleen het beeld? Metafoor.',
  regel: 'Lees de strofe regel voor regel. Een vergelijking herken je vaak aan <i>als</i> of <i>gelijk</i> (zoals). Bij personificatie doet iets niet-menselijks iets menselijks.',
  figuur: 'Komt iets terug? Herhaling. Een rij dingen? Opsomming. Steeds sterker? Climax. Twee dingen tegenover elkaar? Tegenstelling. Groter dan echt? Overdrijving.'
};

// ---------- toestand ----------
let S = { tab: 'vrij', voortgang: {}, vrij: { i: 0 }, origineel: false };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, voortgang: { ...(o.voortgang || {}) }, vrij: { ...S.vrij, ...(o.vrij || {}) } }; } catch { /* zonder opslag werkt het lab ook */ }
if (!['oefen', 'vrij', 'uitleg'].includes(S.tab)) S.tab = 'vrij';
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = String(t).replace(/<[^>]+>/g, ''); }, 30); }

// ---------- het gedicht ----------
function caption(c) { $('#caption').innerHTML = c ? `<div class="f">${c[0]}</div><div class="hand">${c[1]}</div>` : ''; }
// v: { markeer:[], klik:bool, gekozen:n, goed:[], fout:[], extra:html, caption }
function tekenFragment(f, v = {}) {
  const regels = S.origineel ? f.origineel : f.modern;
  const li = regels.map((r, n) => {
    const cls = v.goed?.includes(n) ? 'goed' : v.fout?.includes(n) ? 'fout' : v.markeer?.includes(n) ? 'mark' : '';
    const tekst = esc(r.replace(/^\s+/, m => ' '.repeat(m.length)));
    return `<li class="${cls}">${v.klik ? `<button type="button" class="regel" data-regel="${n}" aria-pressed="${v.gekozen === n}" aria-label="Regel ${n + 1}: ${esc(r.trim())}">${tekst}</button>` : tekst}</li>`;
  }).join('');
  const woorden = f.woorden.length ? `<dl class="woordenlijst" aria-label="Moeilijke woorden">${f.woorden.map(([w, u]) => `<div><dt>${esc(w)}</dt>: <dd>${esc(u)}</dd></div>`).join('')}</dl>` : '';
  $('#stage').innerHTML = `<div class="spellingknop"><button type="button" class="btn sec" id="spelling" aria-pressed="${S.origineel}">Originele spelling</button></div>
    <h2 class="leestitel">${esc(f.titel)}</h2><p class="dichter">${esc(f.auteur)}</p>
    <ol class="strofe" aria-label="Strofe">${li}</ol>${woorden}${v.extra || ''}
    <p class="bronregel">Uit: ${esc(f.auteur)}, <i>${esc(f.bundel)}</i> (${esc(f.editie)}). Publiek domein, via <a href="${esc(f.url)}" rel="noopener">${esc(f.bron)}</a>. ${S.origineel ? 'Originele spelling.' : 'Spelling gemoderniseerd door Oefenlab; de woorden zijn niet veranderd.'}</p>`;
  $('#spelling').onclick = () => { S.origineel = !S.origineel; render(); $('#spelling')?.focus(); meld(S.origineel ? 'Originele spelling' : 'Moderne spelling'); };
  caption(v.caption);
}

// ---------- vragen ----------
function maakVraag(f, v) {
  const regel = v.stap === 'regel';
  return { f, v, ask: { beeld: 'Beeldspraak', regel: 'Regel zoeken', figuur: 'Stijlfiguur' }[v.stap], opties: regel ? null : schud(v.opties), klik: regel,
    check: k => regel ? v.goed.includes(k) : k === v.goed || (v.ook || []).includes(k),   // ook: tweede vorm die methodes ook goed rekenen
    uitleg: `${v.uitleg}${!regel && BEGRIP[v.goed] ? ` <span class="small">(${esc(v.goed)}: ${BEGRIP[v.goed]})</span>` : ''}`,
    beeld: (klaar, q) => tekenFragment(f, { markeer: v.markeer || [], klik: regel && !klaar, gekozen: q?.gekozen, goed: klaar && regel ? v.goed : [], fout: regel ? q?.fout_keuzes : [],
      caption: [esc(f.titel), regel ? (klaar ? 'De goede regel is groen.' : 'Klik een regel aan in de strofe.') : (v.markeer?.length ? 'Let op de gemarkeerde regel.' : 'Lees de hele strofe.')] }) };
}
const STAPPEN = [
  { id: 'beeld', naam: 'Beeldspraak', kort: 'Vergelijking, metafoor of personificatie? En wat wordt bedoeld?', ex: 'als een appel van goud · de zonne lacht · een parel van liefde', ronde: 10, gehaald: 8 },
  { id: 'regel', naam: 'Regel zoeken', kort: 'Klik de regel aan met een vergelijking of personificatie.', ex: 'gelijk een verlaten kind · de wind zingt', ronde: 10, gehaald: 8 },
  { id: 'figuur', naam: 'Stijlfiguren', kort: 'Herhaling, opsomming, climax, tegenstelling of overdrijving?', ex: 'Klonk daar niet … · luider en luider · hemel en hel', ronde: 10, gehaald: 8 }
];
function vragenVoor(stap) {
  const alle = schud(DATA.flatMap(f => f.vragen.filter(v => v.stap === stap).map(v => ({ f, v }))));
  const gezien = new Set(), uit = [];
  for (const x of alle) if (!gezien.has(x.f.id)) { gezien.add(x.f.id); uit.push(x); }
  for (const x of alle) if (uit.length < 10 && !uit.includes(x)) uit.push(x);
  return uit.slice(0, 10).map(x => maakVraag(x.f, x.v));
}
let R = { oefen: null };
function startOefen(id) { const st = STAPPEN.find(s => s.id === id); R.oefen = { stap: st, vragen: vragenVoor(id), i: 0, res: [] }; nieuweVraag(R.oefen); render(); $('#left .prompt')?.focus(); }
function nieuweVraag(r) { r.q = { poging: 0, hint: false, goed: null, fout: false, gekozen: null, fouteOpties: [], fout_keuzes: [], fb: null }; }
function controleer(r, keuze) {
  const v = r.vragen[r.i], q = r.q;
  if (keuze === null || keuze === undefined) { q.fb = { soort: 'info', html: v.klik ? 'Klik eerst een regel aan in de strofe.' : 'Kies eerst een antwoord.' }; render(); return; }
  q.poging++;
  if (v.check(keuze)) { q.goed = true; if (!v.klik) q.gekozen = keuze; q.fb = { soort: 'good', html: `<b>Goed!</b> ${v.uitleg}` }; }
  else {
    q.fout = true;
    if (v.klik) q.fout_keuzes = [...q.fout_keuzes, keuze]; else q.fouteOpties = [...q.fouteOpties, keuze];
    if (q.poging < 2 && (v.klik || v.opties.length - q.fouteOpties.length > 1)) { q.hint = true; q.gekozen = null; q.fb = { soort: 'bad', html: '<b>Niet goed.</b> Kijk naar de hint en probeer het nog een keer.' }; }
    else { q.goed = false; q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${v.uitleg}` }; }
  }
  render(); ($('#q-verder') || $('[data-opt]:not(:disabled)') || $('#stage button.regel'))?.focus(); meld(q.fb.html);
}
function verder(r) {
  r.res.push({ schoon: !r.q.fout && r.q.goed === true }); r.i++;
  if (r.i >= r.vragen.length) {
    const schoon = r.res.filter(x => x.schoon).length, p = S.voortgang[r.stap.id] || { best: 0 };
    p.best = Math.max(p.best || 0, schoon); if (schoon >= r.stap.gehaald) p.gehaald = true; S.voortgang[r.stap.id] = p;
    r.klaar = true; render(); $('#left h2')?.focus(); return;
  }
  nieuweVraag(r); render(); $('#left .prompt')?.focus();
}
function renderVraag(r) {
  const v = r.vragen[r.i], q = r.q, klaar = q.goed !== null;
  v.beeld(klaar, q);
  let invoer = v.opties
    ? `<div class="choices" role="group" aria-label="Kies een antwoord">${v.opties.map((o, i) => { const fout = q.fouteOpties.includes(o); return `<button type="button" class="choice ${klaar && (o === v.v.goed || (q.goed && o === q.gekozen)) ? 'ok' : ''} ${fout ? 'no' : ''}" data-opt="${i}" ${klaar || fout ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`
    : `<p class="small">Jouw keuze: ${q.gekozen !== null ? `regel ${q.gekozen + 1}` : '–'}</p>`;
  const laatste = r.i === r.vragen.length - 1;
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>`
    : `${v.klik ? '<button type="button" class="btn" id="q-check">Controleer</button>' : ''}${!q.hint ? '<button type="button" class="btn sec hintbtn" id="q-hint">Hint</button>' : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${esc(r.stap.naam)} · vraag ${r.i + 1} van ${r.vragen.length}</span><span class="tag">${v.ask}</span><span class="grow"></span><button type="button" class="link" id="q-stop">Stoppen</button></div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="big vraagtekst">${v.v.vraag}</div></div>
    ${invoer}${q.hint ? `<div class="fb hint"><b>Hint.</b> ${HINT[v.v.stap]}</div>` : ''}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div>
    <div class="actions">${knoppen}</div></section>`;
  document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => controleer(r, v.opties[+b.dataset.opt]));
  document.querySelectorAll('#stage button.regel').forEach(b => b.onclick = () => { q.gekozen = +b.dataset.regel; q.fb = null; render(); document.querySelector(`#stage button.regel[data-regel="${q.gekozen}"]`)?.focus(); });
  $('#q-check') && ($('#q-check').onclick = () => controleer(r, q.gekozen));
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint = true; render(); meld(HINT[v.v.stap]); });
  $('#q-verder') && ($('#q-verder').onclick = () => verder(r));
  $('#q-stop').onclick = () => { R.oefen = null; render(); };
}
function renderResultaat(r) {
  const schoon = r.res.filter(x => x.schoon).length, st = r.stap, gehaald = schoon >= st.gehaald, volgende = STAPPEN[STAPPEN.indexOf(st) + 1];
  $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2><p>${esc(st.naam)}</p>
    <div class="sumgrid"><div><b>${schoon}</b>zonder fout</div><div><b>${r.res.length - schoon}</b>met een fout</div></div>
    ${gehaald ? `<div class="fb good"><b>Gehaald!</b> ${volgende ? `Ga door met: ${esc(volgende.naam.toLowerCase())}.` : 'Je hebt alle onderdelen gedaan.'}</div>` : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${st.gehaald} van de ${st.ronde} vragen zonder fout nodig. Bekijk de uitleg en probeer het nog een keer.</div>`}
    <div class="actions">${gehaald && volgende ? `<button type="button" class="btn" id="r-volgende">${esc(volgende.naam)} →</button>` : ''}<button type="button" class="btn ${gehaald && volgende ? 'sec' : ''}" id="r-opnieuw">Nog een ronde</button><button type="button" class="btn sec" id="r-terug">Naar het overzicht</button></div></section>`;
  $('#r-volgende') && ($('#r-volgende').onclick = () => startOefen(volgende.id));
  $('#r-opnieuw').onclick = () => startOefen(st.id); $('#r-terug').onclick = () => { R.oefen = null; render(); };
}
function leegBeeld() { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt het gedicht.</span></div>'; caption(null); }
function renderOefen() {
  const r = R.oefen;
  if (r?.klaar) return renderResultaat(r);
  if (r) return renderVraag(r);
  leegBeeld();
  const eerste = STAPPEN.find(s => !S.voortgang[s.id]?.gehaald);
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>Drie onderdelen met echte strofen uit oude gedichten. Je krijgt bij een fout één nieuwe poging met een hint.</p>
    <ol class="path">${STAPPEN.map((s, i) => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : i + 1}</span><span class="lvtxt"><b>${esc(s.naam)}</b><span>${s.kort}</span><span class="ex">${s.ex}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.id}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${s.ronde}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startOefen(b.dataset.start));
}

// ---------- Vrij proberen ----------
let VT = { toon: false };
function renderVrij() {
  const L = DATA, i = Math.min(S.vrij.i || 0, L.length - 1), f = L[i];
  const alleMarkeer = [...new Set(f.vragen.flatMap(v => v.markeer || (v.stap === 'regel' ? v.goed : [])))];
  const extra = VT.toon ? `<div class="betekenis">${f.vragen.map(v => `<p>${v.stap === 'regel' ? `<b>Regel ${v.goed.map(n => n + 1).join(' of ')}</b>` : `<b>${esc(v.goed)}</b>`}: ${v.uitleg}</p>`).join('')}</div>` : '';
  tekenFragment(f, { markeer: VT.toon ? alleMarkeer : [], extra, caption: ['Vrij proberen', 'Zoek zelf de beeldspraak en de stijlfiguren.'] });
  $('#left').innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Lees de strofe. Welke beeldspraak en welke stijlfiguren zie je? Zet daarna de antwoorden aan.</p>
    <div class="pick kiezer"><div class="picklabel"><label for="vitem">Gedicht</label> <span>(${L.length})</span></div><div class="pickrow"><select id="vitem">${L.map((y, j) => `<option value="${j}" ${j === i ? 'selected' : ''}>${esc(y.auteur)}: ${esc(y.titel.slice(0, 40))}</option>`).join('')}</select></div></div>
    <div class="toggles" role="group" aria-label="Antwoorden"><button type="button" class="btn sec" id="v-toon" aria-pressed="${VT.toon}">Toon beeldspraak en stijlfiguren</button></div>
    <div class="actions"><button type="button" class="btn" id="v-volgende">Volgende →</button></div></section>`;
  $('#vitem').onchange = e => { S.vrij.i = +e.target.value; VT.toon = false; render(); $('#vitem')?.focus(); };
  $('#v-toon').onclick = () => { VT.toon = !VT.toon; render(); $('#v-toon')?.focus(); };
  $('#v-volgende').onclick = () => { S.vrij.i = (i + 1) % L.length; VT.toon = false; render(); $('#v-volgende')?.focus(); };
}

// ---------- Uitleg ----------
const vind = id => DATA.find(f => f.id === id);
function dias() {
  return [
    { uid: 'sg-beeldspraak', kop: 'Beeldspraak in gedichten', tekst: `Dichters zeggen iets vaak met een <b>beeld</b>: woorden die je niet letterlijk moet nemen. Er zijn drie soorten beeldspraak.<table class="begrippen"><tr><th>vergelijking</th><td>${BEGRIP.vergelijking}</td></tr><tr><th>metafoor</th><td>${BEGRIP.metafoor}</td></tr><tr><th>personificatie</th><td>${BEGRIP.personificatie}</td></tr></table>`,
      beeld: () => tekenFragment(vind('maan-appel'), { markeer: [2], caption: ['Vergelijking', 'De maan als een appel van goud.'] }) },
    { uid: 'sg-vergelijking', kop: 'Vergelijking: met of zonder als', tekst: '<i>Haar lokken als de nacht</i> is een vergelijking met <i>als</i>. <i>Haar mondje was een roosje</i> is ook een vergelijking: het object (haar mondje) en het beeld (een roosje) staan er allebei. Sommige mensen noemen dit een metafoor; in de oefening is dat ook goed. In oude gedichten staat vaak <i>gelijk</i>: dat betekent <i>zoals</i>.',
      beeld: () => tekenFragment(vind('mondje-roosje'), { markeer: [0], caption: ['Vergelijking zonder als', 'Object en beeld staan er allebei.'] }) },
    { uid: 'sg-metafoor', kop: 'Metafoor', tekst: 'Bij een metafoor staat <b>alleen het beeld</b>. Je moet zelf bedenken wat er bedoeld wordt. <i>Een parel van liefde op uw aanschijn</i> is een traan op een gezicht.',
      beeld: () => tekenFragment(vind('parel-van-liefde'), { markeer: [3], caption: ['Metafoor', 'Alleen het beeld: een parel.'] }) },
    { uid: 'sg-personificatie', kop: 'Personificatie', tekst: 'Bij personificatie doet iets wat geen mens is iets menselijks. <i>De zonne lacht</i>: de zon lacht als een mens.',
      beeld: () => tekenFragment(vind('zonne-lacht'), { markeer: [0], caption: ['Personificatie', 'De zon lacht.'] }) },
    { uid: 'sg-stijlfiguren', kop: 'Stijlfiguren', tekst: `Stijlfiguren maken een gedicht sterker.<table class="begrippen">${['herhaling', 'opsomming', 'climax', 'tegenstelling', 'overdrijving'].map(b => `<tr><th>${b}</th><td>${BEGRIP[b]}</td></tr>`).join('')}</table>`,
      beeld: () => tekenFragment(vind('haasje'), { markeer: [3, 4, 5], caption: ['Herhaling', 'Klonk daar niet …'] }) },
    { uid: 'sg-oud', kop: 'Oude gedichten lezen', tekst: 'Deze gedichten zijn meer dan honderd jaar oud. Daarom staat de strofe in <b>moderne spelling</b>: <i>zoo</i> wordt <i>zo</i>, <i>oogen</i> wordt <i>ogen</i>. De woorden zelf zijn niet veranderd. Met de knop <b>Originele spelling</b> zie je hoe de dichter het schreef. Moeilijke woorden staan onder de strofe uitgelegd.',
      beeld: () => tekenFragment(vind('dageraad'), { caption: ['Oude spelling', 'Probeer de knop Originele spelling.'] }) }
  ];
}
let UITLEG = 0;
// Komt de leerling terug uit een ander lab, dan gaat de uitleg verder bij dezelfde stap.
function hervatUitleg() {
  const terug = UitlegHulp.hervat();
  const i = dias().findIndex(d => d.uid === terug);
  if (i >= 0) { UITLEG = i; S.tab = 'uitleg'; }
}
function renderUitleg() {
  const D = dias(), k = Math.min(UITLEG, D.length - 1), d = D[k];
  d.beeld();
  $('#left').innerHTML = `<section class="card walk"><h2>Uitleg</h2><div class="wprog">${k + 1} van ${D.length}<span class="wdots">${D.map((_, i) => `<button type="button" aria-label="Uitleg ${i + 1}: ${esc(D[i].kop)}" class="${i < k ? 'done' : ''} ${i === k ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><h3>${esc(d.kop)}</h3><div>${d.tekst}</div></div>
      ${UitlegHulp.html(d.uid, HULP, { titel: esc(d.kop), laatste: k === D.length - 1 })}
      <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === D.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
    <section class="card"><h2>Zo doe je het</h2><ol><li>Lees de strofe twee keer. Kijk bij de moeilijke woorden.</li><li>Zoek woorden die je niet letterlijk moet nemen: dat is beeldspraak.</li><li>Kijk daarna naar de vorm: komt iets terug, staat er een rij, wordt het steeds sterker, of staan twee dingen tegenover elkaar?</li></ol>
      <div class="actions"><button type="button" class="btn" id="u-oefen">Ga oefenen →</button></div></section>`;
  const ga = i => { UITLEG = Math.max(0, Math.min(D.length - 1, i)); render(); };
  UitlegHulp.koppel({ gaNaar: id => ga(D.findIndex(x => x.uid === id)) });
  $('#w-vor').onclick = () => { ga(k - 1); $('#w-vor')?.focus(); };
  $('#w-vol').onclick = () => { ga(k + 1); ($('#w-vol')?.disabled ? $('#w-vor') : $('#w-vol'))?.focus(); };
  document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#u-oefen').onclick = () => kiesTab('oefen');
}

// ---------- algemeen ----------
function render() {
  document.querySelectorAll('nav.tabs button').forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === S.tab)); b.tabIndex = b.dataset.tab === S.tab ? 0 : -1; });
  ({ oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg })[S.tab]();
  const r = R.oefen;
  $('#score').textContent = S.tab === 'oefen' && r && !r.klaar && r.res.length ? `${r.res.filter(x => x.schoon).length} van ${r.res.length} foutloos` : '';
  bewaar();
}
function kiesTab(t) { S.tab = t; render(); }
document.querySelectorAll('nav.tabs button').forEach((b, i, alle) => {
  b.onclick = () => kiesTab(b.dataset.tab);
  b.onkeydown = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); const nb = alle[(i + n + alle.length) % alle.length]; nb.focus(); kiesTab(nb.dataset.tab); };
});
let wisMoment = 0;
$('#wis-voortgang').onclick = () => {
  const nu = Date.now(), st = $('#docent-status');
  if (nu - wisMoment > 5000) { wisMoment = nu; st.textContent = 'Je voortgang wissen? Klik nog een keer om te bevestigen.'; return; }
  try { localStorage.removeItem(SLEUTEL); } catch { /* geen opslag */ }
  wisMoment = 0; S = { tab: S.tab, voortgang: {}, vrij: { i: 0 }, origineel: false }; R = { oefen: null }; render(); st.textContent = 'Voortgang gewist.';
};
hervatUitleg();
render();
