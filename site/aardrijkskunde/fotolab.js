// Gedeelde basis voor de fotolabs van aardrijkskunde: foto met bron, tabbladen, stap voor stap en leerpad.
// Een lab geeft zijn eigen proeven, uitleg en vragen mee aan startLab(). Het juiste antwoord staat in de vragen altijd vooraan.
// Hulpknoppen (LABSTIJL §7a): geef startLab({ hulp: HULP }) mee en elke uitlegstap een vaste id.
import '../gedeeld/uitleghulp.js';
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const nl = (x, d = 0) => x.toLocaleString('nl-NL', { maximumFractionDigits: d }).replace(/\./g, '\u202f');
const hussel = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rustig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- beeld ---------- */
let FOTO = {}, CLIP = {}, nu = null, START = '';
export function toon(sleutel, { vraag = false, onder = '', kop = '', grafiek = '' } = {}) {
  const f = FOTO[sleutel], stage = $('#stage');
  $('.viewer-card').hidden = !f && !grafiek; stage.hidden = !f;
  if (f && nu !== sleutel) { stage.innerHTML = '<img id="foto" width="960" height="640" alt="">'; $('#foto').src = 'foto/' + f.f; nu = sleutel; }
  stage.querySelector('.op')?.remove(); // een laag op de kaart hoort bij de vorige proef
  if (f) $('#foto').alt = f.zie;
  $('#bron').innerHTML = f ? `${f.soort || 'Foto'}: ${vraag ? f.maker : `<a href="${f.url}">${f.maker}</a>`} · ${f.lic}` : '';
  $('#grafiek').innerHTML = grafiek; $('#grafiek').hidden = !grafiek;
  $('#caption').innerHTML = vraag ? (sleutel === START ? '' : 'Kijk goed naar het beeld.') : `<div class="f">${kop}</div>${onder}`;
}
export function speelClip(id) {
  const c = CLIP[id]; nu = null; $('.viewer-card').hidden = false; $('#stage').hidden = false; $('#grafiek').hidden = true;
  $('#stage').innerHTML = `<video controls muted playsinline ${rustig() ? '' : 'autoplay'} src="clip/${c.f}" aria-label="${c.zie}"></video>`;
  $('#bron').innerHTML = `Animatie: <a href="${c.url}">${c.maker}</a> · ${c.lic} · fragment, zonder geluid`;
  $('#caption').innerHTML = `<div class="f">${c.titel}</div>${c.t}`;
}

/* ---------- grafieken en bediening ---------- */
export const B = 560, H = 200, L = 66, R = 12, T = 12, O = 34;
export const vlak = (binnen, x, y, naam) => `<svg viewBox="0 0 ${B} ${H}" role="img" aria-label="${naam}"><line class="as" x1="${L}" y1="${H - O}" x2="${B - R}" y2="${H - O}"/><line class="as" x1="${L}" y1="${T}" x2="${L}" y2="${H - O}"/>${binnen}<text x="${(L + B - R) / 2}" y="${H - 4}" text-anchor="middle">${x}</text><text x="${-(H - O + T) / 2}" y="13" transform="rotate(-90)" text-anchor="middle">${y}</text></svg>`;
export const pad = p => 'M' + p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L');
// rijen: [naam, waarde, tekst, kleur?]; de langste balk is de grootste waarde
export const balken = (rijen, max = Math.max(...rijen.map(r => r[1]))) => `<ul class="balken">${rijen.map(([n, v, t, k]) => `<li><span>${n}</span><i><b style="width:${max ? 100 * v / max : 0}%${k ? `;background:${k}` : ''}"></b></i><em>${t}</em></li>`).join('')}</ul>`;
export const schuif = (id, label, min, max, stap, waarde) => `<label class="schuif" for="s-${id}"><span>${label}</span><output id="o-${id}"></output><input type="range" id="s-${id}" min="${min}" max="${max}" step="${stap}" value="${waarde}"></label>`;
export const seg = (id, opties, label, waarde) => `<div class="keuze"><span class="small" id="l-${id}">${label}</span><span class="seg" role="group" aria-labelledby="l-${id}">${opties.map(([k, t]) => `<button type="button" data-${id}="${k}" aria-pressed="${String(k) === String(waarde)}">${t}</button>`).join('')}</span></div>`;
export const lijst = (id, opties, label, waarde) => `<label class="keuze" for="k-${id}"><span class="small">${label}</span><select id="k-${id}">${opties.map(([k, t]) => `<option value="${k}" ${String(k) === String(waarde) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
// koppel(V, ['a','b'], teken): zet schuiven, knoppen en lijsten met die namen op toestand V
export function koppel(V, ids, teken) {
  for (const id of ids) {
    const s = $('#s-' + id), k = $('#k-' + id);
    if (s) s.oninput = () => { V[id] = +s.value; teken(id); };
    if (k) k.onchange = () => { V[id] = k.value; teken(id); };
    $$(`#proef [data-${id}]`).forEach(b => b.onclick = () => { V[id] = b.dataset[id]; $$(`#proef [data-${id}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b))); teken(id); });
  }
}

/* ---------- het lab ---------- */
export function startLab({ app, foto, clip = {}, proeven, uitleg, samen, onderdelen, begin, verder, hulp = null }) {
  FOTO = foto; CLIP = clip; START = begin; // bij het beginbeeld hoort geen kijkopdracht
  const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(app + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
  const bewaar = (k, v) => { try { localStorage.setItem(app + '-' + k, JSON.stringify(v)); } catch (e) {} };
  const TABS = ['vrij', 'uitleg', 'oefen'];
  let TAB = 'vrij', proef = proeven[0][0], W = 0, klok = null, Rn = null, Q = null, PROG = lees('voortgang', {});
  const stop = () => { clearInterval(klok); klok = null; };
  function kiesTab(t) { stop(); TAB = t; $$('nav.tabs button').forEach(x => { const aan = x.dataset.tab === t; x.setAttribute('aria-selected', String(aan)); x.tabIndex = aan ? 0 : -1; }); render(); }
  $$('nav.tabs button').forEach(b => { b.onclick = () => kiesTab(b.dataset.tab);
    b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); kiesTab(TABS[(TABS.indexOf(TAB) + d + 3) % 3]); $(`nav.tabs [data-tab="${TAB}"]`).focus(); }; });
  function render() {
    document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
    $('#score').hidden = !(TAB === 'oefen' && Q);
    $('#left').setAttribute('aria-label', { vrij: 'Vrij proberen', uitleg: 'Uitleg', oefen: 'Oefenen' }[TAB]);
    ({ vrij: renderVrij, uitleg: renderUitleg, oefen: renderOefen })[TAB]();
  }

  /* Vrij proberen */
  function renderVrij() {
    const i = proeven.findIndex(p => p[0] === proef), n = proeven.length;
    $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2><details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een proef. Voorspel, verander iets en kijk wat er gebeurt. Hier is geen score.</p></div></details></div>
      <div class="pick"><div class="picklabel">Kies een proef <span>(${n} proeven)</span></div><div class="pickrow"><button type="button" class="btn sec" id="pvor" aria-label="Vorige proef">←</button>
        <select id="pkies" aria-label="Proef">${proeven.map(([k, t]) => `<option value="${k}" ${k === proef ? 'selected' : ''}>${t}</option>`).join('')}</select><button type="button" class="btn sec" id="pvol" aria-label="Volgende proef">→</button></div></div>
      <div id="proef"></div></section>
      ${verder ? `<section class="card"><h3>Verder onderzoeken</h3><ul class="verder">${verder.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></section>` : ''}`;
    const kies = (k, terug) => { proef = k; renderVrij(); $(terug).focus(); };
    $('#pkies').onchange = e => kies(e.target.value, '#pkies');
    $('#pvor').onclick = () => kies(proeven[(i + n - 1) % n][0], '#pvor'); $('#pvol').onclick = () => kies(proeven[(i + 1) % n][0], '#pvol');
    proeven[i][2]($('#proef'));
  }

  /* Uitleg */
  function renderUitleg() {
    const w = uitleg[W], n = uitleg.length;
    $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
      <div class="wprog">Stap ${W + 1} van ${n}<span class="wdots">${uitleg.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" ${i === W ? 'aria-current="step"' : ''} class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3>${[].concat(w.p).map(p => `<p>${p}</p>`).join('')}</div>
      ${hulp ? window.UitlegHulp.html(w.id, hulp, { titel: w.t, laatste: W === n - 1 }) : ''}
      ${w.clip ? `<div class="actions"><button type="button" class="btn sec" id="wclip">▶ ${CLIP[w.clip].knop}</button></div>` : ''}
      <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === n - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${klok ? 'Pauzeren' : '▶ Speel alles af'}</button></div></section>
      <section class="card"><h2>Samengevat</h2><div class="decide"><div class="a"><b>${samen[0][0]}</b><br>${samen[0][1]}</div><div class="b"><b>${samen[1][0]}</b><br>${samen[1][1]}</div></div></section>`;
    toon(w.foto, { kop: w.t, onder: w.onder || FOTO[w.foto]?.zie || '', grafiek: w.grafiek ? w.grafiek() : '' });
    w.na?.(); // start bijvoorbeeld een film
    if (hulp) window.UitlegHulp.koppel({ gaNaar: id => { stop(); W = Math.max(0, uitleg.findIndex(x => x.id === id)); if (TAB !== 'uitleg') kiesTab('uitleg'); else renderUitleg(); } });
    const ga = i => { W = i; renderUitleg(); };
    $('#wvor').onclick = () => { stop(); ga(W - 1); ($('#wvor:not(:disabled)') || $('#wvol')).focus(); };
    $('#wvol').onclick = () => { stop(); ga(W + 1); ($('#wvol:not(:disabled)') || $('#wvor')).focus(); };
    $$('[data-w]').forEach(b => b.onclick = () => { stop(); ga(+b.dataset.w); });
    if (w.clip) $('#wclip').onclick = () => { stop(); $('#wspeel').textContent = '▶ Speel alles af'; speelClip(w.clip); $('#stage video').onended = () => window.OefenlabAfspeel?.klaar('#wclip'); };
    $('#wspeel').onclick = () => { if (klok) stop(); else { if (W === n - 1) W = 0; klok = setInterval(() => { W++; if (W >= n - 1) stop(); renderUitleg(); }, 6000); } renderUitleg(); $('#wspeel').focus(); };
  }
  document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav,video')) return;
    if (e.key === 'ArrowRight' && W < uitleg.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click(); });

  document.addEventListener('click', e => { if (klok && e.target.closest('.uh-knop')) { stop(); $('#wspeel').textContent = '▶ Speel alles af'; } });

  /* Oefenen */
  const RONDE = 6, GENOEG = 5, HULP = ['veel', 'minder', 'geen'], HNAAM = { veel: 'Met hulp', minder: 'Minder hulp', geen: 'Zelfstandig' };
  function renderOefen() {
    if (Rn?.klaar) return renderResultaat();
    if (Q) return renderVraag();
    const next = onderdelen.find(l => !PROG[l.id]?.mastered) || onderdelen.at(-1);
    toon(begin, { kop: 'Kies een onderdeel', onder: 'Bij veel vragen hoort een beeld. Kijk daar eerst goed naar.' });
    $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2><p>Je begint met veel hulp. Gaat het goed, dan krijg je minder hulp.</p>
      <ol class="path">${onderdelen.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : i + 1}</span><div class="lvtxt"><strong>${l.titel}</strong><span class="small">${l.wat}</span></div>
        <div class="lvact"><button type="button" class="btn sec" data-start="${i}" aria-label="Start ${l.titel}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${RONDE}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
      <p class="small">Vijf van de zes vragen in één keer goed is beheerst. Je voortgang blijft bewaard in deze browser.</p></section>`;
    $$('[data-start]').forEach(b => b.onclick = () => start(+b.dataset.start));
  }
  function start(i) {
    const l = onderdelen[i], pot = l.id === 'mix' ? hussel(onderdelen.flatMap(x => x.vragen)) : hussel(l.vragen);
    Rn = { l, i: 0, goed: 0, fout: 0, hints: 0, hulp: 'veel', reeks: 0, res: [], vragen: pot.slice(0, RONDE) }; volgende();
  }
  function volgende() { const v = Rn.vragen[Rn.i]; Q = { v, opties: hussel(v.opties), fout: false, klaar: false }; render(); scrollTo(0, 0); $('.ask').focus({ preventScroll: true }); }
  function renderVraag() {
    const { v } = Q, h = HULP.indexOf(Rn.hulp);
    toon(v.foto, { vraag: true, grafiek: v.grafiek ? v.grafiek() : '' }); v.na?.();
    $('#left').innerHTML = `<div class="qhead"><span>${Rn.l.titel} · vraag ${Rn.i + 1} van ${RONDE}</span><span class="sup">${[0, 1, 2].map(k => `<i class="${k <= 2 - h ? 'on' : ''}"></i>`).join('')} ${HNAAM[Rn.hulp]}</span><span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
      <div class="prompt"><div class="ask" tabindex="-1">${v.vraag}</div></div>
      <section class="card">${Rn.hulp === 'veel' ? `<p class="hand">Hint: ${v.hint}</p>` : Rn.hulp === 'minder' ? `<div><button class="link hintbtn" type="button" id="hint">Hint</button><p class="hand" id="hinttekst" hidden>${v.hint}</p></div>` : ''}
        <div class="choices kolom">${Q.opties.map((o, i) => `<button type="button" class="choice" data-k="${i}">${o}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"></div><div id="verderwrap"></div></section>`;
    $('#stop').onclick = () => { Rn = null; Q = null; render(); };
    if ($('#hint')) $('#hint').onclick = () => { $('#hinttekst').hidden = false; $('#hint').remove(); Rn.hints++; };
    $$('.choice').forEach(b => b.onclick = () => {
      if (Q.klaar) return; const goed = Q.opties[+b.dataset.k] === v.opties[0], fb = $('#fb');
      if (!goed) { Q.fout = true; b.classList.add('no'); b.disabled = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${v.hint} Kies opnieuw.`; return; }
      Q.klaar = true; b.classList.add('ok'); $$('.choice').forEach(x => x.disabled = true); Q.fout ? Rn.fout++ : Rn.goed++;
      Rn.res.push({ ok: !Q.fout, t: v.vraag }); fb.className = 'fb good'; fb.innerHTML = `<b>Goed!</b> ${v.uitleg}`;
      $('#verderwrap').innerHTML = `${aanpassen(!Q.fout)}<div class="actions"><button class="btn" id="verder">${Rn.i === RONDE - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
      $('#score').textContent = `${Rn.goed} van ${Rn.i + 1} in één keer goed`;
      $('#verder').onclick = () => { Rn.i++; if (Rn.i < RONDE) return volgende(); Rn.klaar = true; Q = null;
        const p = PROG[Rn.l.id] || {}; p.best = Math.max(p.best || 0, Rn.goed); if (Rn.goed >= GENOEG) p.mastered = true; PROG[Rn.l.id] = p; bewaar('voortgang', PROG); render(); };
      $('#verder').focus();
    });
  }
  function aanpassen(schoon) {
    const i = HULP.indexOf(Rn.hulp);
    if (schoon) { if (++Rn.reeks >= 2 && i < 2) { Rn.hulp = HULP[i + 1]; Rn.reeks = 0; return `<div class="fb info">Goed bezig. Bij de volgende vraag: <b>${HNAAM[Rn.hulp].toLowerCase()}</b>.</div>`; } }
    else { Rn.reeks = 0; if (i > 0) { Rn.hulp = HULP[i - 1]; return '<div class="fb info">Bij de volgende vraag krijg je weer meer hulp.</div>'; } }
    return '';
  }
  function renderResultaat() {
    $('#score').textContent = ''; const goed = Rn.goed >= GENOEG;
    toon(begin, { kop: Rn.l.titel, onder: goed ? 'Dit onderdeel is klaar.' : 'Kijk de vragen met een kruisje nog eens na.' });
    $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${Rn.goed}</b>in één keer goed</div><div><b>${Rn.fout}</b>met een fout</div><div><b>${Rn.hints}</b>hints</div></div>
      <div class="fb ${goed ? 'good' : 'bad'}">${goed ? '<b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.' : `<b>Nog niet gehaald.</b> Je hebt ${GENOEG} van de ${RONDE} vragen in één keer goed nodig.`}</div>
      <ul class="reslist">${Rn.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${r.t}</li>`).join('')}</ul>
      <div class="actions"><button class="btn" id="terugpad">Naar het leerpad</button><button class="btn sec" id="nogeens">Nog een keer</button></div></section>`;
    $('#terugpad').onclick = () => { Rn = null; render(); }; $('#nogeens').onclick = () => start(onderdelen.indexOf(Rn.l)); $('#terugpad').focus();
  }

  $('#beeldbronnen').innerHTML = [...Object.values(FOTO), ...Object.values(CLIP)].map(f => `<li>${f.titel}: <a href="${f.url}">${f.maker}</a>, ${f.lic}</li>`).join('');
  const verderBij = hulp ? uitleg.findIndex(x => x.id === window.UitlegHulp.hervat()) : -1;
  if (verderBij >= 0) { W = verderBij; return kiesTab('uitleg'); }
  const vraagTab = new URLSearchParams(location.search).get('tab') || location.hash.slice(1);
  kiesTab({ uitleg: 'uitleg', oefen: 'oefen', oefenen: 'oefen' }[vraagTab] || 'vrij');
}
