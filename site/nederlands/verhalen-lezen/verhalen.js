// Verhalen lezen — fictiebegrippen herkennen in korte verhaalfragmenten (Nederlands, leerjaar 1 en 2).
// Alle fragmenten zijn geschreven voor Oefenlab; data.js wordt gebouwd met bronnen/verhalenlab/bouw.py.
// Niets wordt verstuurd; voortgang alleen in localStorage.
import DATA from './data.js';

import { HULP } from './uitleghulp.js';
const { UitlegHulp } = window;
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const SLEUTEL = 'verhalenlab_staat';

const BEGRIP = {
  fictie: 'Een verzonnen verhaal, met personages en een verteller.',
  'non-fictie': 'Een tekst over de echte wereld, met informatie die je kunt controleren.',
  avontuur: 'Spannende tochten, gevaar en ontdekkingen.',
  detective: 'Een misdaad of raadsel oplossen met sporen en verdachten.',
  fantasy: 'Magie, tovenaars, draken of andere dingen die niet kunnen bestaan.',
  sciencefiction: 'Toekomst, ruimte, robots of techniek die er nog niet is.',
  griezel: 'Het verhaal wil je bang maken.',
  historisch: 'Het verhaal speelt in het verleden.',
  liefde: 'Verliefdheid en relaties staan centraal.',
  humor: 'Het verhaal wil je laten lachen.',
  dystopie: 'Een samenleving, vaak in de toekomst, waarin mensen niet vrij zijn.',
  'ik-verteller': 'De verteller vertelt over zichzelf: buiten de dialoog staat ik, mij of mijn.',
  'hij/zij-verteller': 'De verteller staat buiten het verhaal en zegt hij, zij of de naam van het personage.',
  flashback: 'Het verhaal springt terug naar vroeger.',
  flashforward: 'Het verhaal springt vooruit en vertelt al wat er later gebeurt.',
  chronologisch: 'Alles staat in de volgorde waarin het gebeurt.',
  'niet chronologisch': 'Het verhaal springt in de tijd, bijvoorbeeld met een flashback.',
  cliffhanger: 'Een hoofdstuk stopt op het spannendste moment.',
  vooruitwijzing: 'Een hint dat er later iets gebeurt, zonder te zeggen wat.'
};
const HINT = {
  soort: 'Is het een verzonnen verhaal met personages? Dan is het fictie. Geeft de tekst echte informatie? Dan is het non-fictie. Voor het genre: is het spannend, eng, grappig, magisch, verliefd, van vroeger of uit de toekomst?',
  verteller: 'Lees alleen de zinnen buiten de aanhalingstekens. Staat daar <i>ik</i>, <i>mij</i> of <i>mijn</i>? Dan is het een ik-verteller. Staat daar <i>hij</i>, <i>zij</i> of een naam? Dan is het een hij/zij-verteller. De hoofdpersoon is het personage dat het verhaal volgt.',
  tijd: 'Waar en wanneer speelt het? Welke woorden maken de sfeer? Springt het verhaal terug (flashback) of vooruit (flashforward)? Stopt het op een spannend moment (cliffhanger), of verraadt de schrijver iets wat nog komt (vooruitwijzing)?'
};

// ---------- toestand ----------
let S = { tab: 'vrij', voortgang: {}, vrij: { i: 0 } };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, voortgang: { ...(o.voortgang || {}) }, vrij: { ...S.vrij, ...(o.vrij || {}) } }; } catch { /* zonder opslag werkt het lab ook */ }
if (!['oefen', 'vrij', 'uitleg'].includes(S.tab)) S.tab = 'vrij';
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = String(t).replace(/<[^>]+>/g, ''); }, 30); }

// ---------- het fragment ----------
function caption(c) { $('#caption').innerHTML = c ? `<div class="f">${c[0]}</div><div class="hand">${c[1]}</div>` : ''; }
// v: { markeer:[], klik:bool, gekozen:n, goed:[], fout:[], extra:html, caption }
function tekenFragment(f, v = {}) {
  const alineas = [[]];
  f.zinnen.forEach((z, n) => {
    if (f.alinea.includes(n) && alineas[alineas.length - 1].length) alineas.push([]);
    const cls = v.goed?.includes(n) ? 'goed' : v.fout?.includes(n) ? 'fout' : v.markeer?.includes(n) ? 'mark' : '';
    const sr = cls === 'mark' ? '<span class="sr-only">gemarkeerd: </span>' : cls === 'goed' ? '<span class="sr-only">goede zin: </span>' : cls === 'fout' ? '<span class="sr-only">fout gekozen: </span>' : '';
    alineas[alineas.length - 1].push(v.klik
      ? `<button type="button" class="zin ${cls}" data-zin="${n}" aria-pressed="${v.gekozen === n}" aria-label="Zin ${n + 1}: ${esc(z)}">${esc(z)}</button>`
      : `<span class="zin ${cls}">${sr}${esc(z)}</span>`);
  });
  const woorden = f.woorden.length ? `<dl class="woordenlijst" aria-label="Moeilijke woorden">${f.woorden.map(([w, u]) => `<div><dt>${esc(w)}</dt>: <dd>${esc(u)}</dd></div>`).join('')}</dl>` : '';
  $('#stage').innerHTML = `<h2 class="leestitel">${esc(f.titel)}</h2>
    <div class="verhaal" role="group" aria-label="Fragment">${alineas.map(a => `<p>${a.join(' ')}</p>`).join('')}</div>${woorden}${v.extra || ''}
    <p class="bronregel">Fragment geschreven voor Oefenlab. De titel is verzonnen.</p>`;
  caption(v.caption);
}

// ---------- vragen ----------
const ASK = { soort: 'Soort tekst', verteller: 'Verteller', tijd: 'Tijd en spanning' };
function maakVraag(f, v) {
  const klik = !v.opties;
  return { f, v, ask: klik ? 'Klik de zin' : ASK[v.stap], opties: klik ? null : (v.opties.length === 2 ? v.opties : schud(v.opties)), klik,
    check: k => klik ? v.goed.includes(k) : k === v.goed,
    uitleg: `${v.uitleg}${!klik && BEGRIP[v.goed] ? ` <span class="small">(${esc(v.goed)}: ${BEGRIP[v.goed]})</span>` : ''}`,
    beeld: (klaar, q) => tekenFragment(f, { markeer: v.markeer || [], klik: klik && !klaar, gekozen: q?.gekozen, goed: klaar && klik ? v.goed : [], fout: klik ? q?.fout_keuzes : [],
      caption: [esc(f.titel), klik ? (klaar ? 'De goede zin is groen.' : 'Klik een zin aan in het fragment.') : (v.markeer?.length ? 'Let op de gemarkeerde zin.' : 'Lees het hele fragment.')] }) };
}
const STAPPEN = [
  { id: 'soort', naam: 'Soort tekst en genre', jaar: 'Leerjaar 1', kort: 'Fictie of non-fictie? En welk genre?', ex: 'avontuur · detective · fantasy · griezel · humor', ronde: 10, gehaald: 8 },
  { id: 'verteller', naam: 'Verteller en personages', jaar: 'Leerjaar 1', kort: 'Ik-verteller of hij/zij-verteller? Wie is de hoofdpersoon?', ex: 'Ik stond midden in de grot · Fenna raapte het op', ronde: 10, gehaald: 8 },
  { id: 'tijd', naam: 'Tijd, sfeer en spanning', jaar: 'Leerjaar 2', kort: 'Setting, sfeer, flashback, cliffhanger, vooruitwijzing en dystopie.', ex: 'Een jaar geleden… · Langzaam begon de lift te zakken.', ronde: 10, gehaald: 8 }
];
function vragenVoor(stap) {
  const alle = schud(DATA.flatMap(f => f.vragen.filter(v => v.stap === stap).map(v => ({ f, v }))));
  const gezien = new Set(), uit = [];
  for (const x of alle) if (!gezien.has(x.f.id)) { gezien.add(x.f.id); uit.push(x); }
  for (const x of alle) if (uit.length < 10 && !uit.includes(x)) uit.push(x);
  return uit.slice(0, 10).map(x => maakVraag(x.f, x.v));
}
let R = { oefen: null };
function startOefen(id) { const st = STAPPEN.find(s => s.id === id); R.oefen = { stap: st, vragen: vragenVoor(id), i: 0, res: [] }; nieuweVraag(R.oefen); render(); toonVraag(); }
// Telefoon: het fragment plakt bovenin (zie verhalen.css). Zet de gemarkeerde zin in beeld en de vraag net onder het fragment.
function toonVraag() {
  $('#left .prompt')?.focus({ preventScroll: true });
  const st = $('#stage'), m = st?.querySelector('.zin.mark');
  if (st) st.scrollTop = m ? Math.max(0, m.getBoundingClientRect().top - st.getBoundingClientRect().top + st.scrollTop - 40) : 0;
  if (!matchMedia('(max-width:880px)').matches) return;
  const l = $('#left'), v = document.querySelector('.viewer-card');
  if (!l || !v) return;
  const d = l.getBoundingClientRect().top - v.getBoundingClientRect().height - 8;
  if (d < 0) window.scrollBy(0, d);
}
function nieuweVraag(r) { r.q = { poging: 0, hint: false, goed: null, fout: false, gekozen: null, fouteOpties: [], fout_keuzes: [], fb: null }; }
function controleer(r, keuze) {
  const v = r.vragen[r.i], q = r.q;
  if (keuze === null || keuze === undefined) { q.fb = { soort: 'info', html: v.klik ? 'Klik eerst een zin aan in het fragment.' : 'Kies eerst een antwoord.' }; render(); return; }
  q.poging++;
  if (v.check(keuze)) { q.goed = true; q.fb = { soort: 'good', html: `<b>Goed!</b> ${v.uitleg}` }; }
  else {
    q.fout = true;
    if (v.klik) q.fout_keuzes = [...q.fout_keuzes, keuze]; else q.fouteOpties = [...q.fouteOpties, keuze];
    if (q.poging < 2 && (v.klik || v.opties.length - q.fouteOpties.length > 1)) { q.hint = true; q.gekozen = null; q.fb = { soort: 'bad', html: '<b>Niet goed.</b> Kijk naar de hint en probeer het nog een keer.' }; }
    else { q.goed = false; q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${v.uitleg}` }; }
  }
  render(); ($('#q-verder') || $('[data-opt]:not(:disabled)') || $('#stage button.zin'))?.focus(); meld(q.fb.html);
}
function verder(r) {
  r.res.push({ schoon: !r.q.fout && r.q.goed === true }); r.i++;
  if (r.i >= r.vragen.length) {
    const schoon = r.res.filter(x => x.schoon).length, p = S.voortgang[r.stap.id] || { best: 0 };
    p.best = Math.max(p.best || 0, schoon); if (schoon >= r.stap.gehaald) p.gehaald = true; S.voortgang[r.stap.id] = p;
    r.klaar = true; render(); $('#left h2')?.focus(); return;
  }
  nieuweVraag(r); render(); toonVraag();
}
function renderVraag(r) {
  const v = r.vragen[r.i], q = r.q, klaar = q.goed !== null;
  v.beeld(klaar, q);
  const invoer = v.opties
    ? `<div class="choices" role="group" aria-label="Kies een antwoord">${v.opties.map((o, i) => { const fout = q.fouteOpties.includes(o); return `<button type="button" class="choice ${klaar && o === v.v.goed ? 'ok' : ''} ${fout ? 'no' : ''}" data-opt="${i}" ${klaar || fout ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`
    : `<p class="small">Jouw keuze: ${q.gekozen !== null ? `zin ${q.gekozen + 1}` : '–'}</p>`;
  const laatste = r.i === r.vragen.length - 1;
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>`
    : `${v.klik ? '<button type="button" class="btn" id="q-check">Controleer</button>' : ''}${!q.hint ? '<button type="button" class="btn sec hintbtn" id="q-hint">Hint</button>' : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${esc(r.stap.naam)} · vraag ${r.i + 1} van ${r.vragen.length}</span><span class="tag">${v.ask}</span><span class="grow"></span><button type="button" class="link" id="q-stop">Stoppen</button></div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="big vraagtekst">${v.v.vraag}</div></div>
    ${invoer}${q.hint ? `<div class="fb hint"><b>Hint.</b> ${HINT[v.v.stap]}</div>` : ''}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div>
    <div class="actions">${knoppen}</div></section>`;
  document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => controleer(r, v.opties[+b.dataset.opt]));
  document.querySelectorAll('#stage button.zin').forEach(b => b.onclick = () => { q.gekozen = +b.dataset.zin; q.fb = null; render(); document.querySelector(`#stage button.zin[data-zin="${q.gekozen}"]`)?.focus(); });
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
function leegBeeld() { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt het fragment.</span></div>'; caption(null); }
function renderOefen() {
  const r = R.oefen;
  if (r?.klaar) return renderResultaat(r);
  if (r) return renderVraag(r);
  leegBeeld();
  const eerste = STAPPEN.find(s => !S.voortgang[s.id]?.gehaald);
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>Drie onderdelen met korte verhaalfragmenten. Je krijgt bij een fout één nieuwe poging met een hint.</p>
    <ol class="path">${STAPPEN.map((s, i) => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : i + 1}</span><span class="lvtxt"><b>${esc(s.naam)} <span class="jaar">${s.jaar}</span></b><span>${s.kort}</span><span class="ex">${s.ex}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.id}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${s.ronde}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startOefen(b.dataset.start));
}

// ---------- Vrij proberen ----------
let VT = { toon: false };
function antwoordTekst(v) { return v.opties ? esc(v.goed) : `Zin ${v.goed.map(n => n + 1).join(' of ')}`; }
function renderVrij() {
  const L = DATA, i = Math.min(S.vrij.i || 0, L.length - 1), f = L[i];
  const alleMarkeer = [...new Set(f.vragen.flatMap(v => v.markeer || (v.opties ? [] : v.goed)))];
  const extra = VT.toon ? `<div class="betekenis">${f.vragen.map(v => `<p><b>${v.vraag.replace(/<[^>]+>/g, '')}</b><br>${antwoordTekst(v)}. ${v.uitleg}</p>`).join('')}</div>` : '';
  tekenFragment(f, { markeer: VT.toon ? alleMarkeer : [], extra, caption: ['Vrij proberen', 'Wat voor tekst is dit? Wie vertelt? Wanneer en waar speelt het?'] });
  $('#left').innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Hier zijn geen opgaven en geen score. Lees het fragment. Is het fictie of non-fictie? Welk genre, welke verteller, welke sfeer? Zet daarna de antwoorden aan.</p>
    <div class="pick kiezer"><div class="picklabel"><label for="vitem">Fragment</label> <span>(${L.length})</span></div><div class="pickrow"><select id="vitem">${L.map((y, j) => `<option value="${j}" ${j === i ? 'selected' : ''}>${esc(y.titel)}</option>`).join('')}</select></div></div>
    <div class="toggles" role="group" aria-label="Antwoorden"><button type="button" class="btn sec" id="v-toon" aria-pressed="${VT.toon}">Toon de antwoorden</button></div>
    <div class="actions"><button type="button" class="btn sec" id="v-vorige">← Vorige</button><button type="button" class="btn" id="v-volgende">Volgende →</button></div></section>`;
  const ga = j => { S.vrij.i = (j + L.length) % L.length; VT.toon = false; render(); };
  $('#vitem').onchange = e => { ga(+e.target.value); $('#vitem')?.focus(); };
  $('#v-toon').onclick = () => { VT.toon = !VT.toon; render(); $('#v-toon')?.focus(); };
  $('#v-vorige').onclick = () => { ga(i - 1); $('#v-vorige')?.focus(); };
  $('#v-volgende').onclick = () => { ga(i + 1); $('#v-volgende')?.focus(); };
}

// ---------- Uitleg ----------
const vind = id => DATA.find(f => f.id === id);
const tabel = woorden => `<table class="begrippen">${woorden.map(b => `<tr><th>${esc(b)}</th><td>${BEGRIP[b]}</td></tr>`).join('')}</table>`;
function dias() {
  return [
    { uid: 'vl-fictie', kop: 'Fictie en non-fictie', tekst: `Een verhaal dat iemand heeft verzonnen, heet <b>fictie</b>. Een tekst over de echte wereld heet <b>non-fictie</b>.${tabel(['fictie', 'non-fictie'])}<p>Ook een verhaal dat echt <i>zou kunnen</i> gebeuren, is fictie als de personages verzonnen zijn. Rechts zie je non-fictie: echte informatie over uilen.</p>`,
      beeld: () => tekenFragment(vind('uilen'), { caption: ['Non-fictie', 'Echte informatie, geen personages.'] }) },
    { uid: 'vl-personages', kop: 'Personages: hoofdpersoon en bijfiguur', tekst: 'De mensen (of dieren) in een verhaal heten <b>personages</b>. De <b>hoofdpersoon</b> is het personage dat het verhaal volgt: je leest wat hij of zij doet en voelt. Een <b>bijfiguur</b> speelt een kleinere rol. Rechts is Bram de hoofdpersoon. Tante Ria is een bijfiguur.',
      beeld: () => tekenFragment(vind('taart'), { markeer: [0, 2, 5], caption: ['Personages', 'Bram is de hoofdpersoon, tante Ria een bijfiguur.'] }) },
    { uid: 'vl-genres', kop: 'Genres', tekst: `Verhalen kun je indelen in <b>genres</b>. Kijk naar waar en wanneer het speelt, en wat het verhaal met je doet.${tabel(['avontuur', 'detective', 'fantasy', 'sciencefiction', 'griezel', 'historisch', 'liefde', 'humor'])}`,
      beeld: () => tekenFragment(vind('fiets-weg'), { markeer: [3, 5], caption: ['Detective', 'Een spoor en een verdachte.'] }) },
    { uid: 'vl-ik', kop: 'De ik-verteller', tekst: 'Een <b>ik-verteller</b> vertelt over zichzelf: buiten de dialoog staat <i>ik</i>, <i>mij</i> of <i>mijn</i>. Let op: wat een personage zegt tussen aanhalingstekens telt niet mee. Rechts zegt de kat ook <i>ik</i>, maar dat is dialoog.',
      beeld: () => tekenFragment(vind('toverstaf'), { markeer: [0, 1], caption: ['Ik-verteller', 'Ik en mijn buiten de dialoog.'] }) },
    { uid: 'vl-hijzij', kop: 'De hij/zij-verteller', tekst: 'Een <b>hij/zij-verteller</b> staat buiten het verhaal. Hij noemt de personages bij hun naam of zegt <i>hij</i> en <i>zij</i>. Rechts vertelt niemand over zichzelf: de verteller zegt <i>Jesse</i> en <i>hij</i>.',
      beeld: () => tekenFragment(vind('vlot'), { markeer: [1, 5], caption: ['Hij/zij-verteller', 'Jesse, hij, zijn.'] }) },
    { uid: 'vl-setting', kop: 'Setting en sfeer', tekst: 'De <b>setting</b> is de tijd en de plaats van een verhaal: wanneer en waar speelt het? De <b>sfeer</b> is het gevoel dat het verhaal je geeft, bijvoorbeeld vrolijk, eng, verdrietig of eenzaam. Let op de woorden die de schrijver kiest: <i>ver van het dorp</i>, <i>harde wind</i>, <i>al weken geen boot</i>.',
      beeld: () => tekenFragment(vind('vuurtoren'), { markeer: [0, 1, 4], caption: ['Setting en sfeer', 'Een vuurtoren in november: eenzaam.'] }) },
    { uid: 'vl-flashback', kop: 'Tijdsprong: flashback en flashforward', tekst: `Soms springt een verhaal in de tijd.${tabel(['flashback', 'flashforward'])}<p>Rechts begint de flashback bij <i>Hij was zes toen het gebeurde</i>. Met <i>Nu</i> is het verhaal weer terug.</p>`,
      beeld: () => tekenFragment(vind('litteken'), { markeer: [1], caption: ['Flashback', 'Terug naar toen Noah zes was.'] }) },
    { uid: 'vl-chronologisch', kop: 'Chronologisch of niet', tekst: `${tabel(['chronologisch', 'niet chronologisch'])}<p>Rechts begint het verhaal bij het einde, op het podium. Daarna springt het terug naar een jaar geleden. Het is dus niet chronologisch.</p>`,
      beeld: () => tekenFragment(vind('podium'), { markeer: [0, 1], caption: ['Niet chronologisch', 'Eerst het einde, dan terug in de tijd.'] }) },
    { uid: 'vl-lijnen', kop: 'Verhaallijnen', tekst: 'Een <b>verhaallijn</b> is een reeks gebeurtenissen rond een personage. Soms heeft een verhaal er twee of meer, en wisselt het tussen personages of plekken. Woorden als <i>ondertussen</i> of <i>aan de andere kant van de stad</i> laten zien dat een andere verhaallijn begint.',
      beeld: () => tekenFragment(vind('twee-kanten'), { markeer: [2], caption: ['Twee verhaallijnen', 'Sara en Kevin, op twee plekken.'] }) },
    { uid: 'vl-spanning', kop: 'Spanning: vooruitwijzing en cliffhanger', tekst: `Schrijvers maken een verhaal spannend met deze middelen.${tabel(['vooruitwijzing', 'cliffhanger'])}<p>Rechts staat een vooruitwijzing: je weet nu dat er iets mis gaat, maar nog niet wat. Een cliffhanger zie je bijvoorbeeld in het fragment <i>Vast</i>: het hoofdstuk stopt als de lift begint te zakken.</p>`,
      beeld: () => tekenFragment(vind('ijs'), { markeer: [5], caption: ['Vooruitwijzing', 'De laatste keer dat hij zorgeloos schaatste…'] }) },
    { uid: 'vl-dystopie', kop: 'Dystopie', tekst: 'Een <b>dystopie</b> speelt in een samenleving waarin alles slecht en streng is geworden, vaak in de toekomst. De regering of een systeem bepaalt alles, en mensen zijn niet vrij. Vaak verzet de hoofdpersoon zich, zoals Isa met haar verboden boek.',
      beeld: () => tekenFragment(vind('stad-zonder-kleur'), { markeer: [1, 2, 3], caption: ['Dystopie', 'De Raad bepaalt alles.'] }) }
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
    <section class="card"><h2>Zo doe je het</h2><ol><li>Lees het fragment twee keer.</li><li>Is het verzonnen of echt? Welk genre past erbij?</li><li>Lees de zinnen buiten de aanhalingstekens: wie vertelt er?</li><li>Zoek de tijd, de plaats en de woorden die de sfeer maken. Springt het verhaal in de tijd?</li></ol>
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
  document.body.classList.toggle('vraag-actief', S.tab === 'oefen' && !!r && !r.klaar);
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
  wisMoment = 0; S = { tab: S.tab, voortgang: {}, vrij: { i: 0 } }; R = { oefen: null }; render(); st.textContent = 'Voortgang gewist.';
};
hervatUitleg();
render();
