// Franse literatuur: tijdlijn en stromingen. Niets wordt verstuurd; voortgang alleen in localStorage (prefix franslit_).
import { HULP } from './uitleghulp.js';
import { THEMAS, STROMINGEN, GEBEURTENISSEN, WERKEN, VERHAAL } from './gegevens.js';
import { BEELDEN } from './beelden.js';
import { ROUND_LEN, MASTER, SUPPORT, maakVraag } from './vragen.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem('franslit_' + k) || 'null') ?? f; } catch { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem('franslit_' + k, JSON.stringify(v)); } catch { /* zonder opslag werkt het lab ook */ } };
const S = Object.fromEntries(STROMINGEN.map(s => [s.id, s]));
const periode = s => `${s.van}–${s.id === 'he' ? 'nu' : s.tot}`;
const meld = t => { $('#melding').textContent = t; };
const caption = (kop, tekst) => { $('#caption').innerHTML = `<div class="f">${kop}</div><div class="hand">${tekst}</div>`; };

// ---------- uitspraak ----------
const speler = typeof Audio === 'function' ? new Audio() : null;
const ICOON = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
const luister = (bestand, wat) => `<button type="button" class="luister" data-audio="${bestand}" aria-pressed="false" aria-label="Luister naar de uitspraak van ${esc(wat)}">${ICOON}</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-audio]'); if (!b || !speler) return;
  const zelfde = b.getAttribute('aria-pressed') === 'true';
  speler.pause(); $$('[data-audio]').forEach(x => x.setAttribute('aria-pressed', 'false'));
  if (zelfde) return;
  speler.src = `audio/${b.dataset.audio}.mp3`; b.setAttribute('aria-pressed', 'true');
  speler.onended = () => b.setAttribute('aria-pressed', 'false');
  speler.play().catch(() => { b.setAttribute('aria-pressed', 'false'); meld('Het geluid kon niet starten.'); });
});

// ---------- tijdlijn ----------
// Vóór 1800 is de schaal samengedrukt: anders vullen de middeleeuwen het hele beeld.
// Op een smal scherm is de tijdlijn hoger, zodat de namen in de balken passen; het beeld schuift daar.
const maat = () => { const b = $('#stage').clientWidth; return b < 340 ? 1.9 : b < 480 ? 1.55 : 1; };
let KNIK, HOOG;
function zetSchaal() { const f = maat(); KNIK = [[500, 0], [1500, 74], [1800, 74 + 180 * Math.min(f, 1.4)], [2030, 74 + 180 * Math.min(f, 1.4) + 452 * f]]; HOOG = KNIK[3][1]; }
const y = j => { for (let i = 1; i < KNIK.length; i++) { const [a, p] = KNIK[i - 1], [b, q] = KNIK[i]; if (j <= b) return p + (j - a) / (b - a) * (q - p); } return HOOG; };
const BAAN = { ra: [0, 2], sy: [1, 2], mo: [0, 2], da: [1, 2], ex: [0, 2], nr: [1, 2] };      // stromingen naast elkaar: [baan, aantal banen]
const telWerken = (s, thema) => WERKEN.filter(w => w.s === s && (!thema || w.thema.includes(thema))).length;

let laatste = {};
function tekenTijdlijn(keuze = {}) {
  laatste = keuze; zetSchaal(); const { aan = [], thema = 0 } = keuze;
  const balken = STROMINGEN.map(s => {
    const [b, n] = BAAN[s.id] || [0, 1], top = y(s.van) + 1, h = y(s.tot) - y(s.van) - 2, k = telWerken(s.id, thema);
    return `<button type="button" class="tl-balk ${thema && !k ? 'leeg' : ''}" data-s="${s.id}" aria-pressed="${aan.includes(s.id)}" style="top:${top}px;height:${h}px;left:${b / n * 100}%;width:calc(${100 / n}% - 3px)" aria-label="${esc(s.naam)}, ${s.van} tot ${s.id === 'he' ? 'nu' : s.tot}${thema ? `, ${k} werken bij dit thema` : ''}">${esc(s.naam)}${thema && k ? `<small>${k} ${k === 1 ? 'werk' : 'werken'}</small>` : ''}</button>`;
  }).join('');
  $('#stage').innerHTML = `<div class="tl"><div class="tl-koppen" aria-hidden="true"><span>Geschiedenis</span><span></span><span>Literatuur</span></div>
    <div class="tl-veld" style="height:${HOOG + 8}px" role="group" aria-label="Tijdlijn van 500 tot nu. Kies een periode of stroming.">
      <ul class="tl-geb" aria-label="Geschiedenis">${GEBEURTENISSEN.map(g => `<li class="${aan.includes(g[3]) ? 'aan' : ''}" data-y="${y(g[0])}"><b>${g[1]}</b> ${esc(g[2])}</li>`).join('')}</ul>
      <div class="tl-as" aria-hidden="true">${[500, 1500, 1600, 1700, 1800, 1850, 1900, 1950, 2000].map(j => `<span style="top:${Math.max(8, y(j))}px">${j}</span>`).join('')}</div>
      <div class="tl-balken">${balken}</div></div></div>`;
  plaatsGebeurtenissen();
  $$('.tl-balk').forEach(b => { b.onclick = () => naarStroming(b.dataset.s, true); });
  const eerste = aan[0] && $(`.tl-balk[data-s="${aan[0]}"]`), st = $('#stage');
  if (eerste && st.scrollHeight > st.clientHeight + 4) st.scrollTop = Math.max(0, eerste.offsetTop - 30);
}
// Teksten mogen elkaar niet raken: eerst naar beneden schuiven, dan van onderaf weer omhoog.
function plaatsGebeurtenissen() {
  const li = $$('.tl-geb li'); let onder = 0;
  const pos = li.map(e => { const t = Math.max(onder, +e.dataset.y); onder = t + e.offsetHeight + 3; return t; });
  let grens = HOOG + 8;
  for (let i = li.length - 1; i >= 0; i--) { pos[i] = Math.min(pos[i], grens - li[i].offsetHeight); grens = pos[i] - 3; li[i].style.top = pos[i] + 'px'; }
}
let breed = 0;
new ResizeObserver(() => { const b = $('#stage').clientWidth; if (b !== breed) { breed = b; if ($('.tl')) tekenTijdlijn(laatste); } }).observe($('#stage'));
document.fonts?.ready.then(() => { if ($('.tl')) plaatsGebeurtenissen(); });

const beeldkaart = id => { const b = BEELDEN[id]; return b ? `<figure class="beeldkaart"><img src="beeld/${b.bestand}" alt="${esc(b.alt)}" width="${b.b}" height="${b.h}"><figcaption>${esc(b.onderschrift)}</figcaption></figure>` : ''; };

// ---------- tabbladen ----------
let TAB = 'vrij', V = { s: 'me', thema: 0 }, W = 0, speel = null, R = null, Q = null, PROG = lees('voortgang', {});
const TABS = $$('nav.tabs button');
function kiesTab(t) { stopSpeel(); TAB = t; TABS.forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === t)); b.tabIndex = b.dataset.tab === t ? 0 : -1; }); render(); }
TABS.forEach((b, i) => { b.onclick = () => kiesTab(b.dataset.tab); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = TABS[(i + d + TABS.length) % TABS.length]; n.focus(); kiesTab(n.dataset.tab); } }; });
function render() {
  speler?.pause();
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('.viewer-card').setAttribute('aria-label', TAB === 'oefen' && Q ? 'Beeld bij de vraag' : 'Tijdlijn');
  $('#score').hidden = !(TAB === 'oefen' && R);
  ({ vrij: renderVrij, uitleg: renderUitleg, oefen: renderOefen })[TAB]();
}

// ---------- Vrij proberen ----------
function naarStroming(id, focus) { stopSpeel(); V.s = id; if (TAB !== 'vrij') kiesTab('vrij'); else render(); if (focus) { $('#detail h2')?.focus({ preventScroll: matchMedia('(min-width:880px)').matches }); } }
const werkKaart = w => { const i = WERKEN.indexOf(w), wie = w.naam === 'onbekend' ? 'Schrijver onbekend' : `<span lang="fr">${esc(w.naam)}</span>${w.leven ? ` (${/^\d{4}$/.test(w.leven) ? 'geboren in ' : ''}${esc(w.leven)})` : ''}`;
  return `<li><div class="kopw"><div><p><b><i lang="fr">${esc(w.werk)}</i></b> · ${esc(w.jaar)}</p><p>${wie} · ${esc(w.soort)}</p></div>${luister('w' + i, w.werk)}</div><p>${esc(w.over)}</p>${w.thema.length ? `<p class="them">Thema: ${w.thema.map(t => THEMAS[t].toLowerCase()).join(', ')}</p>` : ''}</li>`; };
function renderVrij() {
  const s = S[V.s], i = STROMINGEN.indexOf(s), ws = WERKEN.filter(w => w.s === s.id && (!V.thema || w.thema.includes(V.thema)));
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een stroming in de lijst of op de tijdlijn. Met een thema zie je welke boeken door de eeuwen heen over hetzelfde gaan.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. Reis door de tijd en kijk wat schrijvers bezighield.</p>
    <div class="pick"><div class="picklabel"><label for="kies">Kies een periode of stroming</label> <span>(${STROMINGEN.length})</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vor" aria-label="Vorige stroming" ${i ? '' : 'disabled'}>←</button>
      <select id="kies">${STROMINGEN.map(x => `<option value="${x.id}" ${x === s ? 'selected' : ''}>${esc(x.naam)} (${periode(x)})</option>`).join('')}</select>
      <button type="button" class="btn sec" id="vol" aria-label="Volgende stroming" ${i < STROMINGEN.length - 1 ? '' : 'disabled'}>→</button></div></div>
    <h3 id="themakop">Kijk door een thema</h3>
    <div class="filter" role="group" aria-labelledby="themakop">${[[0, 'Alles'], ...Object.entries(THEMAS)].map(([k, t]) => `<button type="button" class="btn ${+k === V.thema ? '' : 'sec'}" data-t="${k}" aria-pressed="${+k === V.thema}">${t}</button>`).join('')}</div></section>
  <section class="card" id="detail"><div class="kopw werkkop" style="display:flex;justify-content:space-between;gap:10px"><div><h2 tabindex="-1">${esc(s.naam)}</h2><p><i lang="fr">${esc(s.fr)}</i> · ${periode(s)}</p></div>${luister('s-' + s.id, s.fr)}</div>
    <p>${esc(s.kern)}</p>${beeldkaart(s.id)}
    <h3>Kenmerken</h3><ul class="kenm">${s.kenmerken.map(k => `<li>${esc(k[0])}</li>`).join('')}</ul>
    <h3>Schrijvers en werken${V.thema ? `: ${THEMAS[V.thema].toLowerCase()}` : ''}</h3>
    ${ws.length ? `<ul class="werken">${ws.map(werkKaart).join('')}</ul>` : '<p>Bij dit thema staat hier geen werk in de lijst. Kies een andere stroming of een ander thema.</p>'}</section>`;
  $('#kies').onchange = e => { naarStroming(e.target.value); $('#kies').focus(); };
  $('#vor').onclick = () => { naarStroming(STROMINGEN[i - 1].id); ($('#vor:not(:disabled)') || $('#vol')).focus(); };
  $('#vol').onclick = () => { naarStroming(STROMINGEN[i + 1].id); ($('#vol:not(:disabled)') || $('#vor')).focus(); };
  $$('[data-t]').forEach(b => { b.onclick = () => { V.thema = +b.dataset.t; render(); $(`[data-t="${V.thema}"]`).focus(); }; });
  tekenTijdlijn({ aan: [s.id], thema: V.thema });
  caption(`${esc(s.naam)} · ${periode(s)}`, V.thema ? `Thema: ${THEMAS[V.thema].toLowerCase()}. Op de tijdlijn staat hoeveel werken erbij horen.` : 'De tijd vóór 1800 is samengedrukt. Naast elkaar betekent: in dezelfde tijd.');
}

// ---------- Uitleg ----------
const { UitlegHulp } = window;
function stopSpeel() { clearTimeout(speel); speel = null; }
/* Opent een leerling hulp, dan stopt Speel alles af: anders verdwijnt de hulp bij de volgende stap. */
document.addEventListener('click', e => { if (speel && e.target.closest('.uh-knop')) { stopSpeel(); $('#wspeel').textContent = '▶ Speel alles af'; } });
function renderUitleg() {
  const [t, p, aan, id] = VERHAAL[W], n = VERHAAL.length;
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${n}<span class="wdots">${VERHAAL.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" ${i === W ? 'aria-current="step"' : ''} class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${esc(t)}</h3><p>${p}</p></div>
    ${UitlegHulp.html(id, HULP, { titel: esc(t), laatste: W === n - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W ? '' : 'disabled'}>← Vorige</button><button type="button" class="btn" id="wvol" ${W < n - 1 ? '' : 'disabled'}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${speel ? 'Pauzeren' : '▶ Speel alles af'}</button></div></section>
  ${aan.map(id => `<section class="card"><h2>${esc(S[id].naam)}</h2><p>${esc(S[id].kern)}</p>${beeldkaart(id)}<div class="actions"><button type="button" class="btn sec" data-naar="${id}">Bekijk schrijvers en werken</button></div></section>`).join('')}
  <section class="card"><h2>Zo herken je een stroming</h2><ol><li>Kijk naar het <b>jaartal</b>. Wat gebeurde er toen in Frankrijk?</li><li>Kijk naar het <b>onderwerp</b>: ridders, de koning, het gevoel, gewone mensen of de schrijver zelf?</li><li>Kijk naar de <b>vorm</b>: strenge regels, een sonnet, vrije verzen of een spel met taal?</li></ol>
    <p>Een stroming is een hulpmiddel. Schrijvers houden zich er niet altijd aan.</p></section>`;
  const ga = i => { W = i; renderUitleg(); };
  const met = (id, i) => { stopSpeel(); ga(i); ($(`#${id}:not(:disabled)`) || $('#wvor:not(:disabled)') || $('#wvol')).focus(); };
  $('#wvor').onclick = () => met('wvor', W - 1); $('#wvol').onclick = () => met('wvol', W + 1);
  $$('[data-w]').forEach(b => { b.onclick = () => { stopSpeel(); ga(+b.dataset.w); $(`[data-w="${W}"]`).focus(); }; });
  $$('[data-naar]').forEach(b => { b.onclick = () => naarStroming(b.dataset.naar, true); });
  const plan = () => { speel = setTimeout(() => { if (W < n - 1) { if (W + 1 < n - 1) plan(); else speel = null; ga(W + 1); } }, 9000); };
  $('#wspeel').onclick = () => { if (speel) { stopSpeel(); renderUitleg(); } else { if (W === n - 1) W = 0; plan(); renderUitleg(); } $('#wspeel').focus(); };
  UitlegHulp.koppel({ gaNaar: naar => ga(VERHAAL.findIndex(v => v[3] === naar)) });
  tekenTijdlijn({ aan }); caption(aan.map(id => `${esc(S[id].naam)} (${periode(S[id])})`).join(' · '), esc(t) + '.');
}
document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest?.('input,select,textarea,nav,summary')) return; if (e.key === 'ArrowRight') $('#wvol:not(:disabled)')?.click(); if (e.key === 'ArrowLeft') $('#wvor:not(:disabled)')?.click(); });

// ---------- Oefenen ----------
const LEVELS = [
  { id: 1, soort: 'kenmerk', titel: 'Kenmerken', over: 'Welk kenmerk hoort bij welke stroming?', ex: 'gevoel boven verstand → ?' },
  { id: 2, soort: 'gebeurtenis', titel: 'Geschiedenis en literatuur', over: 'Koppel een gebeurtenis aan een stroming.', ex: '1789 → ?' },
  { id: 3, soort: 'volgorde', titel: 'Op volgorde', over: 'Zet stromingen van oud naar nieuw.', ex: 'eerst … dan …' },
  { id: 4, soort: 'werk', titel: 'Schrijvers en werken', over: 'Wie schreef het, en bij welke stroming hoort het?', ex: 'Candide → ?' },
  { id: 5, soort: 'mix', titel: 'Alles door elkaar', over: 'Alle soorten vragen.', ex: 'kenmerk, jaartal of werk' }
];
const SUP = { full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig' };
const vraagteken = () => { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt een beeld na je antwoord.</span></div>'; $('#stage').scrollTop = 0; $('#caption').innerHTML = ''; };
function renderOefen() {
  if (R?.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  tekenTijdlijn(); caption('Tijdlijn', 'Bekijk de tijdlijn nog eens. Tijdens de vragen is hij weg.');
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2><p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${LEVELS.map(l => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : l.id}</span>
      <div class="lvtxt"><strong>${l.titel}</strong><span class="small">${l.over}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn ${l === next ? '' : 'sec'}" data-start="${l.id}" aria-label="Start ${l.titel}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $$('[data-start]').forEach(b => { b.onclick = () => { R = { level: +b.dataset.start, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: new Set() }; $('#score').textContent = ''; nieuw(); }; });
}
function nieuw() { const L = LEVELS[R.level - 1]; Q = { ...maakVraag(L.soort, R.gehad), pogingen: 0, weg: [], gekozen: [], klaar: false, fb: null, hint: R.support === 'full' }; vraagteken(); render(); $('.prompt')?.focus(); }
const naamVan = id => Q.type === 'schrijver' ? id : S[id].naam;
function renderVraag() {
  const L = LEVELS[R.level - 1], i = SUPPORT.indexOf(R.support);
  const hint = Q.klaar ? '' : Q.hint ? `<div class="fb hint"><b>Hint.</b> ${Q.hintTekst}</div>` : '';
  let keuze;
  if (Q.type === 'volgorde') {
    const over = Q.opties.filter(o => !Q.gekozen.includes(o));
    keuze = `<ol class="volgorde" aria-label="Jouw volgorde, de oudste eerst">${Q.opties.map((_, k) => `<li>${Q.gekozen[k] ? `<span>${esc(S[Q.gekozen[k]].naam)}${Q.klaar ? ` (${periode(S[Q.gekozen[k]])})` : ''}</span>` : '<span class="small">…</span>'}</li>`).join('')}</ol>
      ${Q.klaar ? '' : `<div class="choices">${over.map(o => `<button type="button" class="choice" data-zet="${o}">${esc(S[o].naam)}</button>`).join('')}</div>`}`;
  } else keuze = `<div class="choices">${Q.opties.map(o => `<button type="button" class="choice ${Q.klaar && o === Q.antwoord ? 'ok' : ''} ${Q.weg.includes(o) ? 'no' : ''}" data-k="${esc(o)}" ${Q.klaar || Q.weg.includes(o) ? 'disabled' : ''} ${Q.type === 'schrijver' ? 'lang="fr"' : ''}>${esc(naamVan(o))}</button>`).join('')}</div>`;
  const vol = Q.type === 'volgorde' && Q.gekozen.length === Q.opties.length;
  $('#left').innerHTML = `<div class="qhead"><span>${L.id}. ${L.titel} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP[R.support]}</span><span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="ask">${Q.vraag}</div><div class="big" style="font-size:clamp(1.15rem,2.6vw,1.5rem)">${Q.groot}</div></div>${keuze}${hint}<div class="fb ${Q.fb?.soort || ''}" id="fb">${Q.fb?.html || ''}</div>
    <div class="actions">${Q.klaar ? `<button type="button" class="btn" id="verder">${R.i === ROUND_LEN - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>${Q.audio ? luister(Q.audio, Q.audioWat) : ''}`
      : `${Q.type === 'volgorde' ? `<button type="button" class="btn" id="check" ${vol ? '' : 'disabled'}>Controleer</button><button type="button" class="btn sec" id="leeg" ${Q.gekozen.length ? '' : 'disabled'}>Opnieuw</button>` : ''}${!Q.hint && R.support === 'medium' ? '<button type="button" class="btn sec" id="hint">Hint</button>' : ''}<button type="button" class="btn sec" id="voor">Doe voor</button>`}</div></section>`;
  $('#stop').onclick = () => { R = Q = null; render(); };
  $$('[data-k]').forEach(b => { b.onclick = () => antwoord(b.dataset.k); });
  $$('[data-zet]').forEach(b => { b.onclick = () => { Q.gekozen.push(b.dataset.zet); Q.fb = null; renderVraag(); ($('[data-zet]') || $('#check')).focus(); }; });
  $('#leeg') && ($('#leeg').onclick = () => { Q.gekozen = []; Q.fb = null; renderVraag(); $('[data-zet]').focus(); });
  $('#check') && ($('#check').onclick = () => antwoord(Q.gekozen.join()));
  $('#hint') && ($('#hint').onclick = () => { Q.hint = true; R.hints++; renderVraag(); meld(Q.hintTekst.replace(/<[^>]+>/g, '')); ($('[data-k]:not(:disabled)') || $('[data-zet]') || $('#check')).focus(); });
  $('#voor') && ($('#voor').onclick = () => { Q.pogingen = 9; rond(false, '<b>Zo zit het.</b> '); });
  $('#verder') && ($('#verder').onclick = verder);
}
function antwoord(a) {
  Q.pogingen++;
  if (a === Q.antwoord) return rond(Q.pogingen === 1, '<b>Goed!</b> ');
  if (Q.pogingen < 2) {
    if (R.support !== 'none') Q.hint = true;
    if (Q.type === 'volgorde') { const g = Q.antwoord.split(','); const n = g.findIndex((x, k) => x !== Q.gekozen[k]); Q.gekozen = Q.gekozen.slice(0, n); Q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${n ? `De eerste ${n === 1 ? 'klopt' : `${n} kloppen`} en ${n === 1 ? 'blijft' : 'blijven'} staan.` : 'De eerste klopt nog niet.'} Maak de rij opnieuw af.` }; }
    else { Q.weg.push(a); Q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${Q.type === 'schrijver' ? `${esc(a)} schreef een ander werk.` : `${esc(S[a].naam)} is ${periode(S[a])}: ${esc(S[a].kern)}`} Kies nog een keer.` }; }
    renderVraag(); meld($('#fb').textContent); ($('[data-k]:not(:disabled)') || $('[data-zet]')).focus(); return;
  }
  if (Q.type !== 'volgorde') Q.weg.push(a);
  rond(false, '<b>Niet goed.</b> ');
}
function rond(schoon, kop) {
  const goed = kop.includes('Goed!'); Q.klaar = true; if (Q.type === 'volgorde') Q.gekozen = Q.antwoord.split(',');
  R.res.push({ ok: schoon, t: Q.samen }); schoon ? R.goed++ : R.fout++;
  Q.fb = { soort: goed ? 'good' : kop.includes('Zo zit') ? 'info' : 'bad', html: kop + Q.uitleg + adapt(schoon) };
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
  const s = S[Q.beeld]; $('#stage').innerHTML = beeldkaart(s.id) || `<div class="stage-msg"><span>${esc(s.naam)}</span></div>`; caption(`${esc(s.naam)} · ${periode(s)}`, esc(s.kern));
  renderVraag(); meld($('#fb').textContent); $('#verder').focus();
}
function adapt(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { if (++R.streak >= (i === 0 ? 2 : 3) && i < 2) { R.support = SUPPORT[i + 1]; R.streak = 0; return ` <br>Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP[R.support]}</b>.`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return ` <br>Bij de volgende vraag krijg je weer meer hulp: <b>${SUP[R.support]}</b>.`; } }
  return '';
}
function verder() {
  if (++R.i < ROUND_LEN) return nieuw();
  R.klaar = true; Q = null; const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[R.level] = p; bewaar('voortgang', PROG); render(); $('#left h2').focus();
}
function renderResultaat() {
  $('#score').textContent = ''; tekenTijdlijn(); caption('Tijdlijn', 'Kijk waar het misging en klik op die stroming.');
  $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2><div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? '<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>' : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button type="button" class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}
const bronnen = Object.values(BEELDEN);
if (bronnen.length) $('#bronnen').innerHTML = `<p><b>Beeldbronnen.</b></p><ul>${bronnen.map(b => `<li>${esc(b.titel)} – ${esc(b.maker)}. ${esc(b.licentie)}. <a href="${esc(b.pagina)}">${esc(b.bron)}</a>${b.bewerking ? ` (${esc(b.bewerking)})` : ''}</li>`).join('')}</ul>`;
const start = new URLSearchParams(location.search), tab = start.get('tab'), st = start.get('stroming');
if (S[st]) V.s = st;
const hervat = VERHAAL.findIndex(v => v[3] === UitlegHulp.hervat());
if (hervat >= 0) W = hervat;
kiesTab(hervat >= 0 ? 'uitleg' : { oefen: 'oefen', uitleg: 'uitleg' }[tab] || 'vrij');
