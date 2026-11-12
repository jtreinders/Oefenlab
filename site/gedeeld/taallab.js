// Taallab — gedeelde motor voor de kleine grammaticalabs van Engels, Frans en Duits (één onderdeel per lab).
// Een lab = een html-bestand met <body data-lab="to-be"> en een databestand <lab>.js met uitleg en zinnen.
// Oefenvormen: klik (woorden aanklikken), kies (knoppen) en vul (typen). Niets wordt verstuurd; voortgang alleen in localStorage.
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const labId = document.body.dataset.lab, vak = document.body.dataset.vak, taal = document.body.dataset.taal || 'en';
const LAB = (await import(new URL(`${labId}.js`, location.href).href)).default;      // het databestand staat naast de pagina
const SLEUTEL = `taallab_${vak}_${labId}`;
const RONDE = 10, GEHAALD = 8;
const VORMNAAM = { klik: 'aanklikken', kies: 'kiezen', vul: 'invullen' };

// ---------- zinnen ontleden ----------
// klik: "She [is] my sister."   kies en vul: "I ___ from Spain.|am|regel|optie1,optie2"
// Een gat mag aan een woord vastzitten ("J'___ un chien.") en er mogen twee gaten zijn ("Ich ___ früh ___.|stehe+auf").
// Meer goede antwoorden: "a/b".
function maakItem(stap, ruw, nr) {
  const [zin, antwoord, regel, opties] = ruw.split('|');
  const woorden = [], doel = []; let gaten = 0;
  for (const deel of zin.split(' ')) {
    const m = deel.match(/^\[(.+?)\]([.,!?]*)$/);
    if (m) { doel.push(woorden.length); woorden.push({ w: m[1], na: m[2] }); }
    else if (deel.includes('___')) { const g = deel.match(/^(.*?)___(.*?)([.,!?]*)$/); woorden.push({ w: '___', voor: g[1], achter: g[2], na: g[3], gat: true, gi: gaten++ }); }
    else { const n = deel.match(/^(.*?)([.,!?]*)$/); woorden.push({ w: n[1], na: n[2] }); }
  }
  return { id: `${stap.id}:${nr}`, woorden, doel, gaten, antwoord: antwoord ? antwoord.split('/').map(a => a.split('+')) : [], regel, opties: opties ? opties.split(',') : stap.opties };
}
const STAPPEN = LAB.stappen.map((s, i) => { const st = { ...s, nr: i + 1 }; st.items = s.zinnen.map((z, k) => maakItem(s, z, k)); return st; });
const norm = t => t.trim().toLowerCase().replace(/[’`´]/g, "'").replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ');
const TEKENS = { fr: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ô', 'ë', 'ï', 'œ'], de: ['ä', 'ö', 'ü', 'ß'] }[taal] || [];
const schud = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- toestand ----------
let S = { tab: 'vrij', voortgang: {}, gezien: [], uitleg: 0 };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, voortgang: { ...(o.voortgang || {}) }, gezien: Array.isArray(o.gezien) ? o.gezien : [] }; } catch { /* zonder opslag werkt het lab ook */ }
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
if (!['oefen', 'vrij', 'uitleg'].includes(S.tab)) S.tab = 'vrij';
let R = { oefen: null, vrij: null };          // lopende ronde per werkvorm (niet bewaard)

function kiesItems(stap, aantal) {
  const gezien = new Set(S.gezien), vers = stap.items.filter(i => !gezien.has(i.id));
  const pool = schud([...(vers.length >= aantal ? vers : stap.items)]).slice(0, aantal);
  S.gezien = [...S.gezien, ...pool.map(i => i.id)].slice(-150);
  return pool;
}
function nieuweVraag(r) { r.q = { item: r.items[r.i], keuze: [], tekst: '', poging: 0, hint: 0, goed: null, fout: false, fb: null }; }
function startOefen(nr) { const stap = STAPPEN[nr - 1]; R.oefen = { modus: 'oefen', stap, items: kiesItems(stap, RONDE), i: 0, res: [], hints: 0 }; nieuweVraag(R.oefen); render(); $('#left .prompt')?.focus(); }
function startVrij() {
  const items = schud(STAPPEN.flatMap(st => kiesItems(st, 4).map(item => ({ item, stap: st }))));
  R.vrij = { modus: 'vrij', lijst: items, i: 0, res: [], hints: 0 };
  R.vrij.stap = items[0].stap; R.vrij.items = items.map(x => x.item); nieuweVraag(R.vrij);
}

// ---------- het beeld: de zin ----------
function tekenZin(item, stap, q) {
  if (!item) { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt de zin.</span></div>'; $('#caption').innerHTML = ''; return; }
  const klaar = q.goed !== null, toon = klaar, keuze = new Set(q.keuze);
  const html = item.woorden.map((x, i) => {
    const na = x.na ? `<span class="leesteken" aria-hidden="true">${esc(x.na)}</span>` : '';
    if (x.gat) {
      const inhoud = toon ? esc(hoofd(item.antwoord[0][x.gi], i, x)) : (stap.vorm === 'vul' && q.tekst && item.gaten === 1 ? esc(q.tekst) : '&nbsp;');
      return `<span class="tokw"><span class="tokrij">${x.voor ? `<span class="vast">${esc(x.voor)}</span>` : ''}<span class="tok gat ${toon ? 'ok' : ''}">${inhoud}</span>${x.achter ? `<span class="vast">${esc(x.achter)}</span>` : ''}${na}</span><span class="lab">${toon ? '<span class="v">✓</span>' : ''}</span></span>`;
    }
    if (stap.vorm === 'klik') {
      const isDoel = item.doel.includes(i), fout = (q.foutKeuze || []).includes(i) || (klaar && !q.goed && keuze.has(i) && !isDoel);
      const cls = ['tok', toon && isDoel ? 'ok' : '', fout ? 'no' : ''].filter(Boolean).join(' ');
      return `<span class="tokw"><span class="tokrij"><button type="button" class="${cls}" data-i="${i}" aria-pressed="${keuze.has(i)}" ${klaar ? 'disabled' : ''}>${esc(x.w)}</button>${na}</span><span class="lab">${toon && isDoel ? '<span class="v">✓</span>' : fout ? '<span class="x">✗</span>' : ''}</span></span>`;
    }
    return `<span class="tokw"><span class="tokrij"><span class="tok">${esc(x.w)}</span>${na}</span><span class="lab"></span></span>`;
  }).join('');
  $('#stage').innerHTML = `<div class="zin" lang="${taal}" role="group" aria-label="De zin">${html}</div>`;
  $('#caption').innerHTML = klaar && LAB.regels[item.regel] ? `<div class="f">Regel</div><div class="hand">${LAB.regels[item.regel]}</div>` : '';
}
const hoofd = (t, i, x) => i === 0 && !x?.voor ? t[0].toUpperCase() + t.slice(1) : t;      // een antwoord vooraan in de zin krijgt een hoofdletter
const zinTekst = (item, metAntwoord) => item.woorden.map((x, i) => (x.gat ? (x.voor || '') + (metAntwoord ? hoofd(item.antwoord[0][x.gi], i, x) : '…') + (x.achter || '') : x.w) + x.na).join(' ');
const toonAntwoord = a => a.join(' … ');
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = t.replace(/<[^>]+>/g, ''); }, 30); }

// ---------- vraag ----------
const isGoed = (item, o) => item.antwoord.some(a => a.join('+') === o);
function hints(item, stap) { return [stap.hint, LAB.regels[item.regel]].filter(Boolean); }
function renderVraag(r) {
  const q = r.q, item = q.item, stap = r.modus === 'vrij' ? r.lijst[r.i].stap : r.stap, klaar = q.goed !== null, oef = r.modus === 'oefen';
  tekenZin(item, stap, q);
  const h = hints(item, stap), toonHint = q.hint ? `<div class="fb hint"><b>Hint.</b> ${h.slice(0, q.hint).join(' ')}</div>` : '';
  const laatste = oef && r.i === r.items.length - 1;
  let invoer = '';
  if (stap.vorm === 'kies') invoer = `<div class="opts" role="group" aria-label="Kies">${item.opties.map(o => `<button type="button" class="opt ${klaar && isGoed(item, o) ? 'ok' : ''} ${q.gekozen === o && !isGoed(item, o) ? 'no' : ''}" data-opt="${esc(o)}" lang="${taal}" ${klaar || (q.fouteOpties || []).includes(o) ? 'disabled' : ''}>${esc(o.replace('+', ' … '))}</button>`).join('')}</div>`;
  if (stap.vorm === 'vul') invoer = `<form id="q-form" class="inrow" autocomplete="off"><label class="sr-only" for="q-in">Jouw antwoord</label><input id="q-in" lang="${taal}" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(q.tekst)}" ${klaar ? 'disabled' : ''}>${klaar ? '' : '<button class="btn" id="q-check">Controleer</button>'}</form>${item.gaten > 1 && !klaar ? '<p class="small">Typ de twee woorden achter elkaar, met een spatie ertussen.</p>' : ''}${TEKENS.length && !klaar ? `<div class="tekens" role="group" aria-label="Bijzondere tekens">${TEKENS.map(c => `<button type="button" class="teken" data-teken="${c}" lang="${taal}" aria-label="Teken ${c}">${c}</button>`).join('')}</div>` : ''}`;
  if (stap.vorm === 'klik') invoer = `<p class="keuzeregel">Jouw keuze: <b lang="${taal}">${esc(q.keuze.map(i => item.woorden[i].w).join(', ')) || '–'}</b></p>`;
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? 'Bekijk je resultaat' : 'Volgende zin →'}</button>`
    : `${stap.vorm === 'klik' ? '<button type="button" class="btn" id="q-check">Controleer</button>' : ''}${q.hint < h.length ? `<button type="button" class="btn sec hintbtn" id="q-hint">${q.hint ? 'Meer hulp' : 'Hint'}</button>` : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${oef ? `${stap.nr}. ${esc(stap.naam)} · zin ${r.i + 1} van ${r.items.length}` : `Vrij proberen · zin ${r.res.length + 1}`}</span><span class="tag">${VORMNAAM[stap.vorm]}</span><span class="grow"></span>${oef ? '<button type="button" class="link" id="q-stop">Stoppen</button>' : ''}</div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="ask">${esc(LAB.titel)}</div><div class="big vraagtekst">${stap.vraag}</div></div>
    ${invoer}${toonHint}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div><div class="actions">${knoppen}</div></section>`;
  document.querySelectorAll('#stage button.tok').forEach(b => b.onclick = () => { const i = +b.dataset.i, k = q.keuze.indexOf(i); if (k >= 0) q.keuze.splice(k, 1); else q.keuze.push(i); q.foutKeuze = []; render(); document.querySelector(`#stage button[data-i="${i}"]`)?.focus(); });
  document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => controleer(r, stap, b.dataset.opt));
  if ($('#q-form')) { $('#q-form').onsubmit = e => { e.preventDefault(); q.tekst = $('#q-in').value; controleer(r, stap, q.tekst); }; $('#q-in').oninput = e => { q.tekst = e.target.value; }; }
  else if ($('#q-check')) $('#q-check').onclick = () => controleer(r, stap, q.keuze);
  document.querySelectorAll('[data-teken]').forEach(b => b.onclick = () => {
    const el = $('#q-in'), a = el.selectionStart ?? el.value.length, e = el.selectionEnd ?? a;
    el.value = el.value.slice(0, a) + b.dataset.teken + el.value.slice(e); q.tekst = el.value; el.focus(); el.setSelectionRange(a + 1, a + 1);
  });
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint++; r.hints++; render(); ($('#q-hint') || $('#q-in') || $('#q-check'))?.focus(); meld(h[q.hint - 1]); });
  $('#q-verder') && ($('#q-verder').onclick = () => verder(r));
  $('#q-stop') && ($('#q-stop').onclick = () => { R.oefen = null; render(); });
}
function controleer(r, stap, invoer) {
  const q = r.q, item = q.item, h = hints(item, stap);
  let goed, wat = '';
  if (stap.vorm === 'klik') {
    const mist = item.doel.filter(i => !invoer.includes(i)), teveel = invoer.filter(i => !item.doel.includes(i));
    goed = !mist.length && !teveel.length; q.foutKeuze = teveel;
    wat = [mist.length ? `Je mist ${mist.length} ${mist.length === 1 ? 'woord' : 'woorden'}.` : '', teveel.length ? `Dit hoort er niet bij: <span lang="${taal}">${esc(teveel.map(i => item.woorden[i].w).join(', '))}</span>.` : ''].join(' ');
    if (!invoer.length) wat = 'Klik eerst een woord aan in de zin.';
  } else if (stap.vorm === 'kies') {
    goed = isGoed(item, invoer); q.gekozen = invoer; if (!goed) q.fouteOpties = [...(q.fouteOpties || []), invoer];
    wat = `<span lang="${taal}">${esc(invoer.replace('+', ' … '))}</span> past hier niet.`;
  } else {
    if (!norm(invoer)) { q.fb = { soort: 'info', html: 'Typ eerst je antwoord.' }; render(); $('#q-in')?.focus(); return; }
    goed = item.antwoord.some(a => norm(a.join(' ')) === norm(invoer));
    wat = `Jij typte: <b lang="${taal}">${esc(invoer.trim())}</b>.`;
  }
  q.poging++;
  const regel = LAB.regels[item.regel] || '';
  if (goed) { q.goed = true; q.fb = { soort: 'good', html: `<b>Goed!</b> ${regel}` }; }
  else if (q.poging < 2 && !(stap.vorm === 'kies' && item.opties.length <= 2)) {
    q.fout = true; q.hint = Math.max(q.hint, 1);
    q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${wat} Kijk naar de hint en probeer het nog een keer.` };
  } else {
    q.fout = true; q.goed = false;
    q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${wat} Goed is: <b lang="${taal}">${esc(stap.vorm === 'klik' ? item.doel.map(i => item.woorden[i].w).join(', ') : toonAntwoord(item.antwoord[0]))}</b>. ${regel}` };
  }
  render(); ($('#q-verder') || $('#q-in') || $('#q-check') || document.querySelector('[data-opt]:not(:disabled)'))?.focus(); meld(q.fb.html);
}
function verder(r) {
  const q = r.q; r.res.push({ zin: zinTekst(q.item, true), schoon: !q.fout });
  r.i++;
  if (r.modus === 'vrij') { if (r.i >= r.lijst.length) { const res = r.res, hn = r.hints; startVrij(); R.vrij.res = res; R.vrij.hints = hn; } else nieuweVraag(r); render(); $('#left .prompt')?.focus(); return; }
  if (r.i >= r.items.length) {
    const schoon = r.res.filter(x => x.schoon).length, p = S.voortgang[r.stap.id] || { best: 0 };
    p.best = Math.max(p.best, schoon); if (schoon >= GEHAALD) p.gehaald = true; S.voortgang[r.stap.id] = p; r.klaar = true;
    render(); $('#left h2')?.focus(); return;
  }
  nieuweVraag(r); render(); $('#left .prompt')?.focus();
}

// ---------- werkvormen ----------
function renderOefen() {
  const r = R.oefen;
  if (r && r.klaar) {
    const schoon = r.res.filter(x => x.schoon).length; tekenZin(null);
    const volgende = STAPPEN[r.stap.nr];
    $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2><p>${r.stap.nr}. ${esc(r.stap.naam)}</p>
      <div class="sumgrid"><div><b>${schoon}</b>zonder fout</div><div><b>${r.res.length - schoon}</b>met een fout</div><div><b>${r.hints}</b>hints</div></div>
      ${schoon >= GEHAALD ? `<div class="fb good"><b>Gehaald!</b> ${volgende ? `Ga door met stap ${volgende.nr}: ${esc(volgende.naam.toLowerCase())}.` : 'Je hebt alle stappen van dit lab gedaan.'}</div>` : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${GEHAALD} van de ${RONDE} zinnen zonder fout nodig. Bekijk de uitleg en oefen deze stap nog een keer.</div>`}
      <ul class="reslist" lang="${taal}">${r.res.map(x => `<li><span class="mk ${x.schoon ? 'ok' : 'no'}">${x.schoon ? '✓' : '✗'}</span>${esc(x.zin)}</li>`).join('')}</ul>
      <div class="actions">${schoon >= GEHAALD && volgende ? `<button type="button" class="btn" id="r-volgende">Stap ${volgende.nr} →</button>` : ''}<button type="button" class="btn ${schoon >= GEHAALD && volgende ? 'sec' : ''}" id="r-opnieuw">Nog een ronde</button><button type="button" class="btn sec" id="r-terug">Naar het overzicht</button></div></section>`;
    $('#r-volgende') && ($('#r-volgende').onclick = () => startOefen(volgende.nr));
    $('#r-opnieuw').onclick = () => startOefen(r.stap.nr); $('#r-terug').onclick = () => { R.oefen = null; render(); };
    return;
  }
  if (r) return renderVraag(r);
  tekenZin(null);
  const eerste = STAPPEN.find(s => !S.voortgang[s.id]?.gehaald);
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>Drie stappen, van makkelijk naar moeilijk. Een ronde is ${RONDE} zinnen. Met ${GEHAALD} zinnen zonder fout heb je de stap gehaald.</p>
    <ol class="path">${STAPPEN.map(s => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : s.nr}</span><span class="lvtxt"><b>${esc(s.naam)}</b><span>${s.kort}</span><span class="ex" lang="${taal}">${esc(zinTekst(s.items[0], false))}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.nr}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${RONDE}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startOefen(+b.dataset.start));
}
function renderVrij() { if (!R.vrij) startVrij(); renderVraag(R.vrij); }
function renderUitleg() {
  const u = LAB.uitleg, vb = u.voorbeelden, k = Math.min(S.uitleg, vb.length - 1), v = vb[k];
  const item = maakItem({ id: 'vb' }, v.zin, k);
  tekenZin(item, { vorm: 'klik' }, { keuze: [], goed: true });
  $('#caption').innerHTML = `<div class="f">Voorbeeld ${k + 1}</div><div class="hand">${v.tekst}</div>`;
  $('#left').innerHTML = `<section class="card"><h2>Uitleg</h2><h3>${esc(LAB.titel)}</h3><p>${u.wat}</p>
      ${u.tabel ? `<div class="tabelrol" tabindex="0" role="region" aria-label="Tabel met vormen"><table class="taaltabel" lang="${taal}"><tbody>${u.tabel.map(rij => `<tr>${rij.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}</section>
    <section class="card walk"><h2>Voorbeelden</h2><div class="wprog">Voorbeeld ${k + 1} van ${vb.length}<span class="wdots">${vb.map((_, i) => `<button type="button" aria-label="Voorbeeld ${i + 1}" class="${i < k ? 'done' : ''} ${i === k ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><p class="vbzin" lang="${taal}">${esc(item.woorden.map(x => x.w + x.na).join(' '))}</p><p>${v.tekst}</p></div>
      <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === vb.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
    <section class="card naslag"><h2>Zo doe je het</h2><ol>${u.stappen.map(x => `<li>${x}</li>`).join('')}</ol><h3>Let op</h3><ul>${u.letop.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="actions"><button type="button" class="btn" id="u-oefen">Ga oefenen →</button></div></section>`;
  const ga = i => { S.uitleg = Math.max(0, Math.min(vb.length - 1, i)); render(); };
  $('#w-vor').onclick = () => { ga(k - 1); $('#w-vor')?.focus(); }; $('#w-vol').onclick = () => { ga(k + 1); ($('#w-vol')?.disabled ? $('#w-vor') : $('#w-vol'))?.focus(); };
  document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#u-oefen').onclick = () => kiesTab('oefen');
}
function render() {
  document.querySelectorAll('nav.tabs button').forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === S.tab)); b.tabIndex = b.dataset.tab === S.tab ? 0 : -1; });
  ({ oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg })[S.tab]();
  const r = R[S.tab];
  $('#score').textContent = S.tab === 'oefen' && r && !r.klaar && r.res?.length ? `${r.res.filter(x => x.schoon).length} van ${r.res.length} foutloos` : '';
  bewaar();
}
function kiesTab(t) { S.tab = t; render(); }
document.querySelectorAll('nav.tabs button').forEach((b, i, alle) => {
  b.onclick = () => kiesTab(b.dataset.tab);
  b.onkeydown = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); const nb = alle[(i + n + alle.length) % alle.length]; nb.focus(); kiesTab(nb.dataset.tab); };
});
$('#wis-voortgang').onclick = () => {
  const nu = Date.now(), st = $('#docent-status');
  if (!(render.wis && nu - render.wis < 5000)) { render.wis = nu; st.textContent = 'Je voortgang wissen? Klik nog een keer om te bevestigen.'; return; }
  render.wis = 0; S = { tab: S.tab, voortgang: {}, gezien: [], uitleg: 0 }; R = { oefen: null, vrij: null }; render(); st.textContent = 'Voortgang gewist.';
};
$('#docent-aantal').textContent = STAPPEN.map(s => `${s.naam.toLowerCase()} ${s.items.length}`).join(', ');
render();
