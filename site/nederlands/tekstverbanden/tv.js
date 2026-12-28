// Tekstverbanden — signaalwoorden, tekstverbanden en hoofd- en bijzaken (Nederlands, leerjaar 1–2).
// Het materiaal komt uit de Tekstenbank (../tekstenbank/data/leerjaar-1.json, sleutel hoofd_bijzaken).
// Niets wordt verstuurd; voortgang alleen in localStorage.

import { HULP } from './uitleghulp.js';
const { UitlegHulp } = window;
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const SPLIT = /(?<=[.!?])\s+(?=[A-Z‘“"'(])/;
const SLEUTEL = 'tekstverbanden_staat';
const norm = t => String(t).trim().toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').replace(/[.:!?]+$/, '');

const VERBAND = {
  chronologisch: { wat: 'de volgorde in de tijd', sw: 'eerst, daarna, toen, voordat, nadat, later, uiteindelijk' },
  opsommend: { wat: 'iets wordt aan een rij toegevoegd', sw: 'ook, daarnaast, bovendien, verder, ten slotte' },
  tegenstellend: { wat: 'het ene deel is het tegenovergestelde van het andere', sw: 'maar, echter, daarentegen, toch, juist' },
  vergelijkend: { wat: 'twee dingen worden met elkaar vergeleken', sw: 'net als, evenals, even … als, vergeleken met' },
  toelichtend: { wat: 'een voorbeeld of uitleg bij het vorige', sw: 'bijvoorbeeld, zoals, dat wil zeggen, met andere woorden' },
  oorzakelijk: { wat: 'iets gebeurt vanzelf door iets anders (oorzaak en gevolg)', sw: 'daardoor, doordat, waardoor, als gevolg van' },
  redengevend: { wat: 'iemand kiest of zegt iets en geeft een reden', sw: 'want, omdat, namelijk, immers, om die reden' },
  'doel-middel': { wat: 'hoe je een doel bereikt', sw: 'om … te, zodat, daarvoor, met behulp van, door middel van' },
  concluderend: { wat: 'uit het vorige volgt een conclusie', sw: 'dus, daarom, hieruit volgt dat, de conclusie is dat' },
  samenvattend: { wat: 'het vorige wordt kort samengevat', sw: 'kortom, samengevat, kort gezegd, in het kort' }
};
const NAMEN = Object.keys(VERBAND);
const PAAR = { oorzakelijk: 'redengevend', redengevend: 'oorzakelijk', concluderend: 'samenvattend', samenvattend: 'concluderend', opsommend: 'toelichtend', toelichtend: 'opsommend', vergelijkend: 'tegenstellend', tegenstellend: 'vergelijkend', chronologisch: 'doel-middel', 'doel-middel': 'redengevend' };

// ---------- toestand ----------
let S = { tab: 'vrij', voortgang: {}, vrij: { soort: 'verband', i: 0 } };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, voortgang: { ...(o.voortgang || {}) }, vrij: { ...S.vrij, ...(o.vrij || {}) } }; } catch { /* zonder opslag werkt het lab ook */ }
if (!['oefen', 'vrij', 'uitleg'].includes(S.tab)) S.tab = 'vrij';
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = String(t).replace(/<[^>]+>/g, ''); }, 30); }

// ---------- data ----------
let FRAG = [], INVUL = [], TEKST = [];
function bereik(tekst, stuk) { const b = tekst.indexOf(stuk); return b < 0 || tekst.indexOf(stuk, b + 1) >= 0 ? null : [b, b + stuk.length]; }
async function laad() {
  const hb = (await fetch('../tekstenbank/data/leerjaar-1.json').then(r => r.json())).hoofd_bijzaken;
  FRAG = hb.verbanden.filter(r => VERBAND[r.verband] && bereik(r.tekst, r.signaalwoord));
  INVUL = hb.signaalwoorden_invullen.filter(r => VERBAND[r.verband] && r.tekst.includes('___') && r.antwoorden?.length);
  for (const r of hb.teksten) {
    const zinnen = r.tekst.split('\n\n').map(a => a.trim().split(SPLIT));
    const plat = zinnen.flat(), rol = { [r.markeringen.hoofdzaak]: 'hoofd' };
    r.markeringen.bijzaken.forEach(b => { rol[b] = 'bij'; });
    if (Object.keys(rol).some(z => plat.filter(y => y === z).length !== 1)) continue;
    TEKST.push({ ...r, zinnen, rol });
  }
}

// ---------- het beeld ----------
function caption(c) { $('#caption').innerHTML = c ? `<div class="f">${c[0]}</div><div class="hand">${c[1]}</div>` : ''; }
function markeer(tekst, b, label) { return esc(tekst.slice(0, b[0])) + `<mark class="kenmerk">${esc(tekst.slice(...b))}${label ? `<sup>${esc(label)}</sup>` : ''}</mark>` + esc(tekst.slice(b[1])); }
function tekenFrag(r, v = {}) {
  $('#stage').innerHTML = `<p class="zinkaart">${markeer(r.tekst, bereik(r.tekst, r.signaalwoord), v.toon ? r.verband : '')}</p>${v.toon ? `<div class="betekenis"><b>${esc(r.verband)}</b>: ${esc(VERBAND[r.verband].wat)}. ${esc(r.feedback || '')}</div>` : ''}<p class="bronregel">Oefenfragment uit de Tekstenbank (Oefenlab).</p>`;
  caption(v.caption);
}
function tekenInvul(r, v = {}) {
  const [voor, na] = r.tekst.split('___');
  const gat = v.ingevuld ? `<mark class="kenmerk">${esc(v.ingevuld)}</mark>` : '<span class="gat" aria-label="open plek">_____</span>';
  $('#stage').innerHTML = `<p class="zinkaart">${esc(voor)}${gat}${esc(na)}</p>${v.toon ? `<div class="betekenis"><b>${esc(r.verband)}</b>. Passend: ${r.antwoorden.map(esc).join(', ')}. ${esc(r.feedback || '')}</div>` : ''}<p class="bronregel">Oefenfragment uit de Tekstenbank (Oefenlab).</p>`;
  caption(v.caption);
}
function tekenTekst(r, v = {}) {
  const html = r.zinnen.map(zinnen => `<p class="alinea" style="padding-left:8px">${zinnen.map(z => {
    const rol = r.rol[z], toon = rol && v.toon?.[rol], fout = v.fout?.includes(z);
    const cls = ['zin', toon ? (rol === 'hoofd' ? 'rol-standpunt' : 'rol-mening') : '', fout ? 'fout' : ''].filter(Boolean).join(' ');
    const label = toon ? `<span class="rollabel">${rol === 'hoofd' ? 'hoofdzaak' : 'bijzaak'}</span>` : '';
    return v.klik ? `<button type="button" class="${cls}" data-zin="${esc(z)}" aria-pressed="${v.gekozen === z}">${esc(z)}</button>${label}` : `<span class="${cls}">${esc(z)}</span>${label}`;
  }).join(' ')}</p>`).join('');
  $('#stage').innerHTML = `<h2 class="leestitel">${esc(r.titel)}</h2>${html}${v.feedback ? `<div class="betekenis">${esc(r.feedback)}</div>` : ''}<p class="bronregel">Oefentekst uit de Tekstenbank (Oefenlab).</p>`;
  caption(v.caption);
}

// ---------- vragen ----------
function vraagVerband(r) {
  const opties = schud([r.verband, PAAR[r.verband], ...schud(NAMEN.filter(n => n !== r.verband && n !== PAAR[r.verband])).slice(0, 2)]);
  return { ask: 'Verband', vraag: 'Welk <b>tekstverband</b> laat het gemarkeerde signaalwoord zien?', opties, goed: r.verband,
    hint: r.verband === 'oorzakelijk' || r.verband === 'redengevend' ? 'Gebeurt iets vanzelf (oorzakelijk), of kiest iemand iets en geeft hij een reden (redengevend)?' : 'Lees het deel vóór en na het signaalwoord. Wat doet het deel na het signaalwoord: een volgorde, een tegenstelling, een voorbeeld, een gevolg, een reden, een conclusie, een samenvatting?',
    uitleg: `<b>${esc(r.verband)}</b>: ${esc(VERBAND[r.verband].wat)}. ${esc(r.feedback || '')}`,
    beeld: klaar => tekenFrag(r, { toon: klaar, caption: ['Verband herkennen', 'Het signaalwoord is gemarkeerd.'] }) };
}
function vraagInvul(r) {
  return { ask: 'Invullen', vraag: `Typ een signaalwoord dat past op de open plek. Het verband is <b>${esc(r.verband)}</b>.`, invul: true, check: t => r.antwoorden.some(a => norm(a) === norm(t)),
    hint: `Signaalwoorden bij ${esc(r.verband)}: ${esc(VERBAND[r.verband].sw)}.`,
    uitleg: `Passend is bijvoorbeeld: <b>${esc(r.modelantwoord)}</b>. Ook goed: ${r.antwoorden.filter(a => a !== r.modelantwoord).map(esc).join(', ') || '–'}. ${esc(r.feedback || '')}`,
    beeld: (klaar, q) => tekenInvul(r, { toon: klaar, ingevuld: klaar ? (q?.goed ? q.tekst : r.modelantwoord) : '', caption: ['Signaalwoord invullen', `Verband: ${r.verband}`] }) };
}
function vraagTekst(r, rol) {
  const goed = Object.keys(r.rol).filter(z => r.rol[z] === rol);
  return { ask: 'Hoofd- en bijzaken', vraag: rol === 'hoofd' ? 'Klik de zin aan met de <b>hoofdzaak</b>: de belangrijkste informatie van de tekst.' : 'Klik een <b>bijzaak</b> aan: een detail dat je kunt weglaten zonder dat de boodschap verandert.', klik: true, check: z => goed.includes(z),
    hint: rol === 'hoofd' ? 'Vraag je af: wat moet de lezer na het lezen weten of doen?' : 'Laat de zin in gedachten weg. Verandert de boodschap van de tekst? Nee? Dan is het een bijzaak.',
    uitleg: goed.map((zin, i) => `${rol === 'hoofd' ? 'Hoofdzaak' : i === 0 ? 'Bijzaak' : 'Ook een bijzaak'}: <i>${esc(zin)}</i>`).join(' '),
    beeld: (klaar, q) => tekenTekst(r, {
      klik: !klaar, gekozen: q?.gekozen, fout: q?.fout_keuzes,
      toon: klaar ? { hoofd: true, bij: rol === 'bij' } : null,
      caption: ['Hoofd- en bijzaken', !klaar ? 'Klik een zin aan in de tekst.' : rol === 'hoofd' ? 'Hoofdzaak gemarkeerd.' : 'Hoofdzaak en bijzaken gemarkeerd.']
    }) };
}

// ---------- Oefenen ----------
const STAPPEN = [
  { id: 'verband', naam: 'Verband herkennen', kort: 'Welk tekstverband laat het signaalwoord zien?', ex: 'oorzakelijk · redengevend · tegenstellend · concluderend …', ronde: 10, gehaald: 8,
    maak: () => { const per = Object.fromEntries(NAMEN.map(n => [n, schud(FRAG.filter(r => r.verband === n))])); return schud(NAMEN.map(n => per[n][0]).filter(Boolean)).slice(0, 10).map(vraagVerband); } },
  { id: 'invul', naam: 'Signaalwoord invullen', kort: 'Typ zelf een passend signaalwoord.', ex: 'daarna · maar · daardoor · want · dus', ronde: 8, gehaald: 6,
    maak: () => schud(INVUL).slice(0, 8).map(vraagInvul) },
  { id: 'tekst', naam: 'Hoofd- en bijzaken', kort: 'Klik in een korte tekst de hoofdzaak en een bijzaak aan.', ex: 'hoofdzaak · bijzaak', ronde: 8, gehaald: 6,
    maak: () => schud(TEKST).slice(0, 4).flatMap(r => [vraagTekst(r, 'hoofd'), vraagTekst(r, 'bij')]) }
];
let R = { oefen: null };
function startOefen(id) { const st = STAPPEN.find(s => s.id === id); R.oefen = { stap: st, vragen: st.maak(), i: 0, res: [] }; nieuweVraag(R.oefen); render(); $('#left .prompt')?.focus(); }
function nieuweVraag(r) { r.q = { poging: 0, hint: false, goed: null, fout: false, gekozen: null, tekst: '', fouteOpties: [], fout_keuzes: [], fb: null }; }
function controleer(r, keuze) {
  const v = r.vragen[r.i], q = r.q;
  if (keuze === null || keuze === undefined || keuze === '') { q.fb = { soort: 'info', html: v.klik ? 'Klik eerst een zin aan in de tekst.' : v.invul ? 'Typ eerst een signaalwoord.' : 'Kies eerst een antwoord.' }; render(); return; }
  q.poging++;
  const goed = v.check ? v.check(keuze) : keuze === v.goed;
  if (goed) { q.goed = true; q.fb = { soort: 'good', html: `<b>Goed!</b> ${v.uitleg}` }; }
  else {
    q.fout = true;
    if (v.klik) q.fout_keuzes = [...q.fout_keuzes, keuze]; else if (!v.invul) q.fouteOpties = [...q.fouteOpties, keuze];
    if (q.poging < 2) { q.hint = true; q.gekozen = null; q.fb = { soort: 'bad', html: '<b>Niet goed.</b> Kijk naar de hint en probeer het nog een keer.' }; }
    else { q.goed = false; q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${v.uitleg}` }; }
  }
  render(); ($('#q-verder') || $('#q-in') || $('[data-opt]:not(:disabled)') || $('#stage button'))?.focus(); meld(q.fb.html);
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
  let invoer = '';
  if (v.opties) invoer = `<div class="choices" role="group" aria-label="Kies een antwoord">${v.opties.map((o, i) => { const fout = q.fouteOpties.includes(o); return `<button type="button" class="choice ${klaar && o === v.goed ? 'ok' : ''} ${fout ? 'no' : ''}" data-opt="${i}" ${klaar || fout ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
  else if (v.invul) invoer = `<form id="q-form" class="inrow" autocomplete="off"><label class="sr-only" for="q-in">Jouw signaalwoord</label><input id="q-in" lang="nl" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(q.tekst)}" ${klaar ? 'disabled' : ''}>${klaar ? '' : '<button class="btn" id="q-check">Controleer</button>'}</form>`;
  else invoer = `<p class="small">Jouw keuze: ${q.gekozen ? `<i>${esc(q.gekozen)}</i>` : '–'}</p>`;
  const laatste = r.i === r.vragen.length - 1;
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>`
    : `${v.klik ? '<button type="button" class="btn" id="q-check">Controleer</button>' : ''}${!q.hint ? '<button type="button" class="btn sec hintbtn" id="q-hint">Hint</button>' : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${esc(r.stap.naam)} · vraag ${r.i + 1} van ${r.vragen.length}</span><span class="tag">${v.ask}</span><span class="grow"></span><button type="button" class="link" id="q-stop">Stoppen</button></div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="big vraagtekst">${v.vraag}</div></div>
    ${invoer}${q.hint ? `<div class="fb hint"><b>Hint.</b> ${v.hint}</div>` : ''}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div>
    <div class="actions">${knoppen}</div></section>`;
  document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => controleer(r, v.opties[+b.dataset.opt]));
  document.querySelectorAll('#stage button.zin').forEach(b => b.onclick = () => { q.gekozen = b.dataset.zin; q.fb = null; render(); [...document.querySelectorAll('#stage button.zin')].find(x => x.dataset.zin === q.gekozen)?.focus(); });
  if (v.invul && !klaar) { $('#q-in').oninput = e => { q.tekst = e.target.value; }; $('#q-form').onsubmit = e => { e.preventDefault(); q.tekst = $('#q-in').value; controleer(r, q.tekst.trim()); }; }
  else if ($('#q-check')) $('#q-check').onclick = () => controleer(r, q.gekozen);
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint = true; render(); meld(v.hint); });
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
function leegBeeld() { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt de tekst.</span></div>'; caption(null); }
function renderOefen() {
  const r = R.oefen;
  if (r?.klaar) return renderResultaat(r);
  if (r) return renderVraag(r);
  leegBeeld();
  const eerste = STAPPEN.find(s => !S.voortgang[s.id]?.gehaald);
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>Drie onderdelen. Je krijgt bij elke vraag één nieuwe poging met een hint als je een fout maakt.</p>
    <ol class="path">${STAPPEN.map((s, i) => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : i + 1}</span><span class="lvtxt"><b>${esc(s.naam)}</b><span>${s.kort}</span><span class="ex">${s.ex}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.id}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${s.ronde}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startOefen(b.dataset.start));
}

// ---------- Vrij proberen ----------
let VT = { toon: {} };
function renderVrij() {
  const soorten = { verband: 'Tekstverbanden', tekst: 'Hoofd- en bijzaken' };
  if (!soorten[S.vrij.soort]) S.vrij.soort = 'verband';
  // Op alfabet van de zin, niet per verband: de volgorde mag het antwoord niet verklappen.
  const L = S.vrij.soort === 'verband' ? [...FRAG].sort((a, b) => a.tekst.localeCompare(b.tekst, 'nl')) : TEKST;
  const i = Math.min(S.vrij.i || 0, L.length - 1), x = L[i];
  const label = y => S.vrij.soort === 'verband' ? `${y.tekst.slice(0, 56)}…` : y.titel;
  let knoppen;
  if (S.vrij.soort === 'verband') { knoppen = `<button type="button" class="btn sec" data-toon="verband" aria-pressed="${!!VT.toon.verband}">Toon het verband</button>`; tekenFrag(x, { toon: !!VT.toon.verband, caption: ['Tekstverband', 'Welk verband laat het signaalwoord zien?'] }); }
  else { knoppen = `<button type="button" class="btn sec" data-toon="hoofd" aria-pressed="${!!VT.toon.hoofd}">Hoofdzaak</button><button type="button" class="btn sec" data-toon="bij" aria-pressed="${!!VT.toon.bij}">Bijzaken</button>`; tekenTekst(x, { toon: VT.toon, feedback: VT.toon.hoofd && VT.toon.bij, caption: ['Hoofd- en bijzaken', 'Zet de markeringen aan en uit.'] }); }
  $('#left').innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Bekijk de voorbeelden en zet de markeringen aan en uit.</p>
    <div class="pick kiezer"><div class="picklabel"><label for="vsoort">Soort</label></div><div class="pickrow"><select id="vsoort">${Object.entries(soorten).map(([k, n]) => `<option value="${k}" ${k === S.vrij.soort ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
    <div class="pick kiezer"><div class="picklabel"><label for="vitem">Kies</label> <span>(${L.length})</span></div><div class="pickrow"><select id="vitem">${L.map((y, j) => `<option value="${j}" ${j === i ? 'selected' : ''}>${esc(label(y))}</option>`).join('')}</select></div></div>
    <div class="toggles" role="group" aria-label="Markeringen">${knoppen}</div>
    <div class="actions"><button type="button" class="btn" id="v-volgende">Volgende →</button></div></section>`;
  $('#vsoort').onchange = e => { S.vrij = { soort: e.target.value, i: 0 }; VT.toon = {}; render(); $('#vsoort')?.focus(); };
  $('#vitem').onchange = e => { S.vrij.i = +e.target.value; VT.toon = {}; render(); $('#vitem')?.focus(); };
  document.querySelectorAll('[data-toon]').forEach(b => b.onclick = () => { VT.toon[b.dataset.toon] = !VT.toon[b.dataset.toon]; render(); document.querySelector(`[data-toon="${b.dataset.toon}"]`)?.focus(); });
  $('#v-volgende').onclick = () => { S.vrij.i = (i + 1) % L.length; VT.toon = {}; render(); $('#v-volgende')?.focus(); };
}

// ---------- Uitleg ----------
function dias() {
  const vb = n => FRAG.find(r => r.verband === n);
  const t = TEKST[0];
  return [
    { uid: 'tv-wat', kop: 'Tekstverbanden en signaalwoorden', tekst: `Zinnen en alinea’s hangen met elkaar samen. Dat heet een <b>tekstverband</b>. Een <b>signaalwoord</b> laat zien welk verband er is. Als je het verband herkent, begrijp je de tekst beter.<table class="verbandtabel"><tr><th>verband</th><th>signaalwoorden</th></tr>${NAMEN.map(n => `<tr><td>${n}</td><td>${esc(VERBAND[n].sw)}</td></tr>`).join('')}</table>`, beeld: () => tekenFrag(vb('tegenstellend'), { toon: true, caption: ['Voorbeeld', 'Het signaalwoord is gemarkeerd.'] }) },
    ...NAMEN.filter(vb).map(n => ({ uid: `tv-${n}`, kop: `${n[0].toUpperCase() + n.slice(1)} verband`, tekst: `Het tweede deel geeft ${esc(VERBAND[n].wat)}. Signaalwoorden: <i>${esc(VERBAND[n].sw)}</i>.${n === 'oorzakelijk' ? ' Let op: bij een oorzaak gebeurt iets <b>vanzelf</b>. Niemand kiest het.' : n === 'redengevend' ? ' Let op: bij een reden <b>kiest</b> iemand iets of zegt iets, en legt uit waarom.' : ''}`, beeld: () => tekenFrag(vb(n), { toon: true, caption: [n, 'Het signaalwoord is gemarkeerd.'] }) })),
    { uid: 'tv-hoofdzaken', kop: 'Hoofd- en bijzaken', tekst: 'De <b>hoofdzaak</b> is de belangrijkste informatie: wat moet de lezer weten of doen? <b>Bijzaken</b> zijn details, voorbeelden of extra informatie. Laat je een bijzaak weg, dan blijft de boodschap hetzelfde. In een samenvatting zet je alleen de hoofdzaken.', beeld: () => tekenTekst(t, { toon: { hoofd: true, bij: true }, feedback: true, caption: ['Hoofd- en bijzaken', 'Hoofdzaak en bijzaken gemarkeerd.'] }) }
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
      <div class="wstep" aria-live="polite"><h3>${esc(d.kop)}</h3><p>${d.tekst}</p></div>
      ${UitlegHulp.html(d.uid, HULP, { titel: esc(d.kop), laatste: k === D.length - 1 })}
      <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === D.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
    <section class="card"><h2>Zo doe je het</h2><ol><li>Zoek het signaalwoord.</li><li>Kijk wat het tweede deel doet met het eerste: volgorde, toevoeging, tegenstelling, vergelijking, voorbeeld, gevolg, reden, doel, conclusie of samenvatting.</li><li>Twijfel tussen oorzaak en reden? Kiest iemand iets? Dan is het een reden.</li></ol>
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
  wisMoment = 0; S = { tab: S.tab, voortgang: {}, vrij: { soort: 'verband', i: 0 } }; R = { oefen: null }; render(); st.textContent = 'Voortgang gewist.';
};

try {
  await laad();
  if (!FRAG.length || !INVUL.length || !TEKST.length) throw new Error('geen materiaal');
  hervatUitleg();
  render();
} catch {
  $('#left').innerHTML = '<section class="card"><div class="fb bad"><b>Het oefenmateriaal kon niet worden geladen.</b> Open deze pagina via de website (niet als los bestand) en probeer het opnieuw.</div></section>';
}
