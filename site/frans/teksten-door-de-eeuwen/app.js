// Franse teksten door de eeuwen. Niets wordt verstuurd; voortgang alleen in localStorage (prefix franstekst_).
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';
import { TEKSTEN, PERIODEN, WALK } from './inhoud.js';
import { ROUND_LEN, MASTER, SUPPORT, T, maakVraag, plek, woorden } from './vragen.js';
import { BEELDEN } from '../literatuur/beelden.js';

const UitlegHulp = window.UitlegHulp, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem('franstekst_' + k) || 'null') ?? f; } catch { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem('franstekst_' + k, JSON.stringify(v)); } catch { /* zonder opslag werkt het lab ook */ } };
const kaal = h => h.replace(/<[^>]+>/g, ''), meld = t => { $('#melding').textContent = t; };
const caption = (kop, tekst) => { $('#caption').innerHTML = kop ? `<div class="f">${kop}</div><div class="hand">${tekst}</div>` : ''; };

// ---------- voorlezen ----------
const speler = typeof Audio === 'function' ? new Audio() : null;
const ICOON = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
const luister = (bestand, wat) => `<button type="button" class="luister" data-audio="${bestand}" aria-pressed="false" aria-label="Luister: ${wat}">${ICOON}</button>`;
const stil = () => { speler?.pause(); $$('[data-audio]').forEach(x => x.setAttribute('aria-pressed', 'false')); };
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-audio]'); if (!b || !speler) return;
  const zelfde = b.getAttribute('aria-pressed') === 'true'; stil(); if (zelfde) return;
  speler.src = `audio/${b.dataset.audio}.mp3`; b.setAttribute('aria-pressed', 'true');
  speler.onended = () => b.setAttribute('aria-pressed', 'false');
  speler.play().catch(() => { b.setAttribute('aria-pressed', 'false'); meld('Het geluid kon niet starten.'); });
});

// ---------- het tekstblad ----------
// o: { t, m: woorden om te markeren, goed: volgnummers, klikbaar: woordhulp, anoniem }
const volgnrs = (t, lijst) => (lijst || []).map(w => plek(t, [w])?.[0]);
function tekstHtml(t, o = {}) {
  const goed = o.goed || (o.m && plek(t, o.m)) || volgnrs(t, o.m), hulp = o.klikbaar ? volgnrs(t, t.woorden.map(w => w[0])) : []; let n = 0;
  return `<div class="tekst ${t.vers ? 'vers' : ''}" lang="fr">${t.tekst.map(r => r ? `<p>${woorden(r).map(w => { const i = n++, h = hulp.indexOf(i); return h >= 0 ? `<button type="button" class="hulpwoord" data-hulp="${h}" aria-pressed="false">${w}</button>` : goed.includes(i) ? `<mark>${w}</mark>` : w; }).join(' ')}</p>` : '<p class="wit"></p>').join('')}</div>`;
}
function toonBlad(o) {
  const t = T[o.t], st = $('#stage'); st.innerHTML = tekstHtml(t, o); st.scrollTop = 0;
  caption(`${t.wie}, <i lang="fr">${t.kort || t.werk}</i> (${t.jaar})`, o.cap || t.over);
  $$('[data-hulp]').forEach(b => { b.onclick = () => { const [f, n] = t.woorden[b.dataset.hulp]; $$('[data-hulp]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); caption(`<span lang="fr">${f}</span> = ${n}`, 'Zo wordt het woord hier gebruikt.'); meld(`${f} betekent ${n}`); }; });
}

// ---------- tabbladen ----------
let TAB = 'vrij', V = 'cigale', NL = false, W = 0, R = null, Q = null, speel = null, PROG = lees('voortgang', {});
const TABS = $$('nav.tabs button');
function kiesTab(t) { stopSpeel(); TAB = t; TABS.forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === t)); b.tabIndex = b.dataset.tab === t ? 0 : -1; }); render(); }
TABS.forEach((b, i) => { b.onclick = () => kiesTab(b.dataset.tab); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = TABS[(i + d + TABS.length) % TABS.length]; n.focus(); kiesTab(n.dataset.tab); } }; });
function render() { stil(); document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q); document.body.classList.toggle('lees-actief', TAB === 'oefen' && !!Q?.lees); $('#score').hidden = !(TAB === 'oefen' && R); ({ vrij: renderVrij, uitleg: renderUitleg, oefen: renderOefen })[TAB](); }

// ---------- Vrij proberen ----------
function renderVrij() {
  const t = T[V], i = TEKSTEN.indexOf(t), p = BEELDEN[t.per];
  $('#left').innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Hier zijn geen opgaven en geen score. Kies een tekst en lees. Klik op een onderstreept woord voor de betekenis.</p>
    <div class="pick"><div class="picklabel"><label for="kies">Kies een tekst</label> <span>(${TEKSTEN.length}, van oud naar nieuw)</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vor" aria-label="Vorige tekst" ${i ? '' : 'disabled'}>←</button>
      <select id="kies">${Object.entries(PERIODEN).map(([k, n]) => `<optgroup label="${n}">${TEKSTEN.filter(x => x.per === k).map(x => `<option value="${x.id}" ${x === t ? 'selected' : ''}>${x.wie} – ${x.kort || x.werk}</option>`).join('')}</optgroup>`).join('')}</select>
      <button type="button" class="btn sec" id="vol" aria-label="Volgende tekst" ${i < TEKSTEN.length - 1 ? '' : 'disabled'}>→</button></div></div></section>
  <section class="card"><div class="termkop"><div><h2>${t.wie}</h2><p><i lang="fr">${t.werk}</i> · ${t.jaar} · ${PERIODEN[t.per]}</p></div>${luister('t-' + t.id, 'de tekst van ' + t.wie)}</div>
    <p>${t.over}</p>${t.hertaling ? `<h3>In modern Frans</h3><p lang="fr">${t.hertaling.join('<br>')}</p><p class="small">De stem leest de moderne versie.</p>` : ''}
    <div class="actions"><button type="button" class="btn sec" id="nl" aria-expanded="${NL}" aria-controls="vertaling">${NL ? 'Verberg de vertaling' : 'Toon de vertaling'}</button></div><p id="vertaling" ${NL ? '' : 'hidden'}>${t.nl}</p></section>
  <section class="card"><h3>Let op de tijd en de taal</h3><p>${t.tijd}</p><p><i lang="fr">${t.taal[0]}</i> is nu <b lang="fr">${t.taal[1]}</b>. ${t.taal[2]}</p>
    ${p ? `<figure class="tijdbeeld"><img src="../literatuur/beeld/${p.bestand}" width="${p.b}" height="${p.h}" alt="${p.alt}" loading="lazy"><figcaption>${p.onderschrift} <span class="small">Beeld: ${p.maker}, <a href="${p.pagina}">${p.bron}</a>, ${p.licentie}.</span></figcaption></figure>` : ''}</section>`;
  const naar = (id, f) => { V = id; NL = false; render(); ($(f + ':not(:disabled)') || $('#kies')).focus({ preventScroll: true }); };
  $('#kies').onchange = e => naar(e.target.value, '#kies');
  $('#vor').onclick = () => naar(TEKSTEN[i - 1].id, '#vor'); $('#vol').onclick = () => naar(TEKSTEN[i + 1].id, '#vol');
  $('#nl').onclick = () => { NL = !NL; $('#vertaling').hidden = !NL; $('#nl').setAttribute('aria-expanded', String(NL)); $('#nl').textContent = NL ? 'Verberg de vertaling' : 'Toon de vertaling'; };
  toonBlad({ t: V, klikbaar: true });
}

// ---------- Uitleg ----------
function stopSpeel() { clearTimeout(speel); speel = null; }
function renderUitleg() {
  const w = WALK[W], n = WALK.length;
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${n}<span class="wdots">${WALK.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${x.t}" ${i === W ? 'aria-current="step"' : ''} class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3><p>${w.p}</p></div>${UitlegHulp.html(w.id, HULP, { titel: w.t, laatste: W === n - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W ? '' : 'disabled'}>← Vorige</button><button type="button" class="btn" id="wvol" ${W < n - 1 ? '' : 'disabled'}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${speel ? 'Pauzeren' : '▶ Speel alles af'}</button></div></section>
  <section class="card"><h2>Zo lees je een oude tekst</h2><ol><li>Kijk eerst: <b>wie</b>, <b>wanneer</b>, wat voor tekst?</li><li>Lees één keer door zonder te stoppen.</li><li>Zoek <b>wie</b> wat doet.</li><li>Raad woorden. Sla alleen de belangrijkste op.</li><li>Wat betekent dit in die <b>tijd</b>?</li></ol></section>`;
  const ga = i => { W = i; renderUitleg(); }, met = (id, i) => { stopSpeel(); ga(i); ($(`#${id}:not(:disabled)`) || $('#wvor:not(:disabled)') || $('#wvol')).focus(); };
  $('#wvor').onclick = () => met('wvor', W - 1); $('#wvol').onclick = () => met('wvol', W + 1);
  $$('[data-w]').forEach(x => { x.onclick = () => { stopSpeel(); ga(+x.dataset.w); $(`[data-w="${W}"]`).focus(); }; });
  const plan = () => { speel = setTimeout(() => { if (W < n - 1) { if (W + 1 < n - 1) plan(); else speel = null; ga(W + 1); } }, 11000); };
  $('#wspeel').onclick = () => { if (speel) { stopSpeel(); renderUitleg(); } else { if (W === n - 1) W = 0; plan(); renderUitleg(); } $('#wspeel').focus(); };
  toonBlad({ t: w.x, m: w.m });
  UitlegHulp.koppel({ gaNaar: naarStap });
}
const naarStap = id => { const i = WALK.findIndex(w => w.id === id); if (i >= 0) { stopSpeel(); W = i; renderUitleg(); } };
document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest?.('input,select,textarea,nav,summary')) return; if (e.key === 'ArrowRight') $('#wvol:not(:disabled)')?.click(); if (e.key === 'ArrowLeft') $('#wvor:not(:disabled)')?.click(); });

// ---------- Oefenen ----------
const LEVELS = [
  { id: 1, soort: 'woord', titel: 'Woorden in de tekst', over: 'Raad de betekenis uit de zin.', ex: 'bougie, étoiles …' },
  { id: 2, soort: 'inhoud', titel: 'Wat staat er?', over: 'Lees het fragment en kies het goede antwoord.', ex: 'wie, wat, waarom' },
  { id: 3, soort: 'klik', titel: 'Zoek het bewijs', over: 'Klik de woorden aan in de tekst.', ex: 'waar zie je dat?' },
  { id: 4, soort: 'taal', titel: 'Oud en modern Frans', over: 'Zet oude woorden om in het Frans van nu.', ex: 'li reis → le roi' },
  { id: 5, soort: 'tijd', titel: 'Uit welke tijd?', over: 'Herken de periode zonder de naam van de schrijver.', ex: 'middeleeuwen … 1913' },
  { id: 6, soort: 'mix', titel: 'Alles door elkaar', over: 'Alle soorten vragen.', ex: 'woorden, inhoud, tijd' }
];
const SUP = { full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig' };
function renderOefen() {
  if (R?.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  toonBlad({ t: 'mirabeau' });
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2><p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${LEVELS.map(l => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : l.id}</span>
      <div class="lvtxt"><strong>${l.titel}</strong><span class="small">${l.over}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn ${l === next ? '' : 'sec'}" data-start="${l.id}" aria-label="Start ${l.titel}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $$('[data-start]').forEach(b => { b.onclick = () => { R = { level: +b.dataset.start, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: new Set() }; $('#score').textContent = ''; nieuw(); }; });
}
function nieuw() { Q = { ...maakVraag(LEVELS[R.level - 1].soort, R.gehad), pogingen: 0, weg: [], sel: [], klaar: false, fb: null, hint: R.support === 'full' };
  if (Q.lees) { $('#stage').innerHTML = tekstHtml(T[Q.lees]); caption(Q.anoniem ? 'Wie schreef dit?' : `${T[Q.lees].wie} (${T[Q.lees].jaar})`, Q.anoniem ? 'De schrijver zie je na je antwoord.' : 'Lees eerst het fragment.'); }
  else { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt straks de hele tekst.</span></div>'; caption(''); }
  render(); $('.prompt')?.focus(); }
function invoer() {
  if (Q.type === 'klik') { let n = 0; const goed = Q.antwoord.split(',').map(Number);
    return Q.regels.map(r => `<div class="woordrij" role="group" aria-label="Woorden van de tekst">${r.map(w => { const i = n++; return `<button type="button" lang="fr" data-woord="${i}" aria-pressed="${Q.sel.includes(i)}" class="${Q.klaar && goed.includes(i) ? 'ok' : ''}" ${Q.klaar ? 'disabled' : ''}>${w}</button>`; }).join('')}</div>`).join(''); }
  return `<div class="choices">${Q.opties.map(([id, n, fr]) => `<button type="button" class="choice ${Q.klaar && id === Q.antwoord ? 'ok' : ''} ${Q.weg.includes(id) ? 'no' : ''}" data-k="${id}" ${Q.klaar || Q.weg.includes(id) ? 'disabled' : ''} ${fr ? 'lang="fr"' : ''}>${n}</button>`).join('')}</div>`;
}
function renderVraag() {
  const L = LEVELS[R.level - 1], i = SUPPORT.indexOf(R.support), vol = Q.sel.length > 0;
  $('#left').innerHTML = `<div class="qhead"><span>${L.id}. ${L.titel} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP[R.support]}</span><span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="ask">${Q.vraag}</div>${Q.groot ? `<div class="big" style="font-size:clamp(1.05rem,2.4vw,1.35rem)">${Q.groot}</div>` : ''}</div>${invoer()}
    ${!Q.klaar && Q.hint ? `<div class="fb hint"><b>Hint.</b> ${Q.hintTekst}</div>` : ''}<div class="fb ${Q.fb?.soort || ''}" id="fb">${Q.fb?.html || ''}</div>
    <div class="actions">${Q.klaar ? `<button type="button" class="btn" id="verder">${R.i === ROUND_LEN - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>${luister('t-' + Q.toon.t, 'de tekst van ' + T[Q.toon.t].wie)}`
      : `${Q.type !== 'kies' ? `<button type="button" class="btn" id="check" ${vol ? '' : 'disabled'}>Controleer</button>` : ''}${!Q.hint && R.support === 'medium' ? '<button type="button" class="btn sec" id="hint">Hint</button>' : ''}<button type="button" class="btn sec" id="voor">Doe voor</button>`}</div></section>`;
  $('#stop').onclick = () => { R = Q = null; render(); };
  $$('[data-k]').forEach(b => { b.onclick = () => antwoord(b.dataset.k); });
  $$('[data-woord]').forEach(b => { b.onclick = () => { const k = +b.dataset.woord; Q.sel = Q.sel.includes(k) ? Q.sel.filter(x => x !== k) : [...Q.sel, k]; Q.fb = null; renderVraag(); $(`[data-woord="${k}"]`).focus(); }; });
  $('#check') && ($('#check').onclick = () => antwoord([...Q.sel].sort((a, b) => a - b).join()));
  $('#hint') && ($('#hint').onclick = () => { Q.hint = true; R.hints++; renderVraag(); meld(kaal(Q.hintTekst)); $('[data-k]:not(:disabled),[data-woord]')?.focus(); });
  $('#voor') && ($('#voor').onclick = () => { Q.pogingen = 9; rond(false, '<b>Zo zit het.</b> '); });
  $('#verder') && ($('#verder').onclick = verder);
}
function antwoord(a) {
  Q.pogingen++;
  if (a === Q.antwoord) return rond(Q.pogingen === 1, '<b>Goed!</b> ');
  if (Q.pogingen < 2) {
    if (R.support !== 'none') Q.hint = true;
    let tip;
    if (Q.type === 'kies') { Q.weg.push(a); tip = 'Kijk nog eens naar de hint en naar de tekst.'; }
    else { const g = Q.antwoord.split(',').map(Number), n = Q.sel.filter(x => g.includes(x)).length; tip = `${n} van de ${g.length} ${g.length === 1 ? 'woord klopt' : 'woorden kloppen'}${Q.sel.length > n ? `; ${Q.sel.length - n} ${Q.sel.length - n === 1 ? 'woord hoort' : 'woorden horen'} er niet bij` : ''}.`; }
    Q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${tip} Probeer het nog een keer.` };
    renderVraag(); meld($('#fb').textContent); $('[data-k]:not(:disabled),[data-woord]')?.focus(); return;
  }
  if (Q.type === 'kies') Q.weg.push(a);
  rond(false, '<b>Niet goed.</b> ');
}
function rond(schoon, kop) {
  Q.klaar = true;
  R.res.push({ ok: schoon, t: Q.samen }); schoon ? R.goed++ : R.fout++;
  Q.fb = { soort: kop.includes('Goed!') ? 'good' : kop.includes('Zo zit') ? 'info' : 'bad', html: kop + Q.uitleg + adapt(schoon) };
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
  toonBlad(Q.toon);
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
  $('#score').textContent = ''; toonBlad({ t: 'mirabeau' });
  $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2><div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? '<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>' : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${r.t}</li>`).join('')}</ul>
    <div class="actions"><button type="button" class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}
const url = new URLSearchParams(location.search), terug = UitlegHulp.hervat();
if (T[url.get('tekst')]) V = url.get('tekst');
kiesTab(terug ? 'uitleg' : { oefen: 'oefen', uitleg: 'uitleg' }[url.get('tab')] || 'vrij');
if (terug) naarStap(terug);
