/* route.js – motor voor de techniekroutes van de onderbouw (Technisch tekenen, Papieren brug, Materialen kiezen en verbinden,
   Eerste stroomkringen).

   Zelfde opbouw en afspraken als gedeeld/stappenlab.js, met twee dingen erbij die deze routes nodig hebben:
   - eigen soorten stappen (tekenen op een raster, lijnen trekken, bouwen, meten), via `soorten`;
   - onderdelen in het beeld die je kunt aanklikken voor hun naam en functie, via `data-deel` en `delen`.

   startRoute({
     app        voorvoegsel in localStorage
     onderdelen [{id, titel, desc, ex, vanaf?}]      het leerpad; 'mix' komt er vanzelf achter
     maakVraag  (onderdeel, r) => {tag, prompt, groot?, beeld, stappen, samen, sleutel?}
     walk       [{id, t, p, b: beeld, zie?}]         de uitlegstappen
     hulp       teksten voor gedeeld/uitleghulp.js
     teken      B => {vast, los?, boven?, label, legenda?, eind?, delen?, draai?}
                los(t) is de bewegende laag, t in seconden. eind = tijd van de eindstand als het beeld stilstaat.
                draai: true toont de draaiknoppen en laat slepen toe (zie camera).
     camera     {draai(dx, dy), knoppen: [[tekst, doe]]}
     vrij       {begin, scenes: [{id, n, t}], bediening(V, scene), toestand(V, scene), klik(naam, V)}
                Een bediening is {soort: 'schuif'|'knoppen'|'lijst'|'doe'|'html'|'eigen', …}; 'eigen' heeft html en koppel(el, V, bij).
     start      () => ({beeld, titel, tekst})        beeld bij het leerpad
     naslag     html onder de uitleg
     foto       B => praktijkfoto bij dit beeld of undefined (zie fietstechnieklab/praktijkfoto.js); nooit in Oefenen
     soorten    {naam: {html(st, S), koppel(el, st, S, api), antwoord(st) => html}}
   })

   Een stap: {soort: 'keuze', vraag, opties: [{t, svg?, ok?, fout?}], hint, toon?, goedtekst?, voor?}   toon = beeld na deze stap, voor = beeld bij Doe alles voor
             {soort: 'getal', vraag, antwoord, eenheid, hint, fouten: [[waarde, tekst]]}
             {soort: 'volgorde', vraag, items: [tekst in de goede volgorde], hint}
             of een eigen soort. S is het geheugen van de stap; dat blijft staan als je van tabblad wisselt.
             api = {goed(), mis(tekst), beeld(patch)}.
   De teksten in vragen komen uit de eigen bestanden van het lab en mogen html bevatten; invoer van de leerling komt er nooit in. */
import '../../gedeeld/uitleghulp.js';
import {leesGetal, getalGoed} from '../../gedeeld/nakijken.js';
import {schud, komma} from './vraag.js';
import {toonPraktijkfoto} from '../fietstechnieklab/praktijkfoto.js';

export const RONDE = 6, BEHEERST = 5;
const STANDEN = ['veel', 'minder', 'geen'], NAAM = {veel: 'Met hulp', minder: 'Minder hulp', geen: 'Zelfstandig'};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
export function startRoute(o) {
  const svg = $('#beeld'), links = $('#left'), zoek = new URLSearchParams(location.search);
  const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(o.app + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
  const bewaar = (k, v) => { try { localStorage.setItem(o.app + '-' + k, JSON.stringify(v)); } catch (e) { /* zonder opslag werkt het lab ook */ } };
  const MINDER = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NIVEAUS = [...o.onderdelen, {id: 'mix', titel: 'Alles door elkaar', desc: 'Vragen uit alle onderdelen.', ex: 'zo onthoud je het beter'}];
  const nivo = id => NIVEAUS.find(n => n.id === id);

  /* ---------- beeld: vaste laag, bewegende laag, klikbare laag ---------- */
  let PAUZE = MINDER, klok = 0, vorig = null, uit = {}, scene = null, laatste = null, DEEL = '', zichtbaar = !('IntersectionObserver' in window);
  let fotovak = null;
  if (o.foto) { fotovak = document.createElement('section'); fotovak.className = 'praktijkfoto'; fotovak.hidden = true; $('#caption').after(fotovak); }
  function zetBeeld(B) {
    laatste = B; uit = o.teken(B);
    if (B.scene !== scene || B.herstart) { klok = PAUZE ? uit.eind || 0 : 0; scene = B.scene; DEEL = ''; }
    const actief = document.activeElement, sleutel = actief?.dataset?.klik ? `[data-klik="${actief.dataset.klik}"]` : actief?.dataset?.deel ? `[data-deel="${actief.dataset.deel}"]` : '';
    svg.innerHTML = `<g>${uit.vast || ''}</g><g id="los" aria-hidden="true">${uit.los ? uit.los(klok) : ''}</g>${uit.boven || ''}`;
    svg.setAttribute('aria-label', uit.label || '');
    svg.setAttribute('role', /data-(klik|deel)/.test((uit.vast || '') + (uit.boven || '')) ? 'group' : 'img');
    if (sleutel) svg.querySelector(sleutel)?.focus();
    svg.classList.toggle('draaibaar', !!uit.draai);
    $('#legenda').innerHTML = (uit.legenda || []).map(([k, t]) => `<span><i class="dot" style="background:${k}"></i>${t}</span>`).join('');
    $('#pauze').hidden = $('#opnieuw').hidden = !uit.los;
    $('#draai').hidden = !uit.draai;
    $('#vbar').hidden = !uit.los && !uit.draai;
    if (fotovak) toonPraktijkfoto(fotovak, TAB === 'oefen' ? null : o.foto(B));
  }
  function loop(t) {
    if (vorig != null && !PAUZE && uit.los && zichtbaar && !document.hidden) { klok += Math.min(.1, (t - vorig) / 1000); const g = $('#los'); if (g) g.innerHTML = uit.los(klok); }
    vorig = t; requestAnimationFrame(loop);
  }
  // Een animatie loopt alleen als het beeld echt te zien is.
  if ('IntersectionObserver' in window) new IntersectionObserver(l => { zichtbaar = l.at(-1).intersectionRatio >= .3; }, {threshold: [0, .3, .6]}).observe(svg);
  requestAnimationFrame(loop);
  $('#vbar').innerHTML = `<span id="draai" class="draai" role="group" aria-label="Draai het model">${(o.camera?.knoppen || []).map(([t, , naam], i) => `<button type="button" class="chipbtn" data-cam="${i}"${naam ? ` aria-label="${naam}"` : ''}>${t}</button>`).join('')}</span><span class="grow"></span><button type="button" class="chipbtn" id="pauze" aria-pressed="false">Pauzeren</button><button type="button" class="chipbtn" id="opnieuw">Opnieuw</button>`;
  const pauzeKnop = () => { $('#pauze').setAttribute('aria-pressed', String(PAUZE)); $('#pauze').textContent = PAUZE ? 'Afspelen' : 'Pauzeren'; };
  $('#pauze').onclick = () => { PAUZE = !PAUZE; if (!PAUZE && uit.eind && klok >= uit.eind) klok = 0; pauzeKnop(); };
  $('#opnieuw').onclick = () => { klok = 0; if (!MINDER) PAUZE = false; pauzeKnop(); const g = $('#los'); if (g && uit.los) g.innerHTML = uit.los(PAUZE ? uit.eind || 0 : 0); };
  $$('[data-cam]').forEach(b => b.onclick = () => { o.camera.knoppen[+b.dataset.cam][1](); zetBeeld({...laatste, herstart: false}); });
  function bijschrift(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t || ''}</div>`; }
  let SLEEP = null;
  svg.addEventListener('pointerdown', e => { if (uit.draai && !e.target.closest('[data-klik]')) { SLEEP = [e.clientX, e.clientY]; try { svg.setPointerCapture(e.pointerId); } catch (_) { /* oude browser */ } } });
  svg.addEventListener('pointermove', e => { if (!SLEEP) return; o.camera.draai(e.clientX - SLEEP[0], e.clientY - SLEEP[1]); SLEEP = [e.clientX, e.clientY]; zetBeeld({...laatste, herstart: false}); });
  for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => { SLEEP = null; });
  /* Klik op een onderdeel: naam en functie in het bijschrift. Tijdens een open vraag niet, want dan verklapt het beeld iets. */
  function klik(el) {
    if (!el) return;
    if (el.dataset.klik !== undefined) {
      if (TAB === 'oefen' && Q && Q.stap < Q.stappen.length) { Q.klik?.(el.dataset.klik); return; }
      if (TAB === 'vrij' && o.vrij.klik) { o.vrij.klik(el.dataset.klik, V); renderVrij(); svg.querySelector(`[data-klik="${el.dataset.klik}"]`)?.focus(); }
      return;
    }
    const d = uit.delen?.[el.dataset.deel];
    if (!d || (TAB === 'oefen' && Q && Q.stap < Q.stappen.length)) return;
    DEEL = el.dataset.deel; svg.querySelectorAll('[data-deel]').forEach(x => x.classList.toggle('gekozen', x.dataset.deel === DEEL)); bijschrift(d[0], d[1]);
  }
  svg.addEventListener('click', e => klik(e.target.closest('[data-klik],[data-deel]')));
  svg.addEventListener('keydown', e => { const el = e.target.closest('[data-klik],[data-deel]'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); klik(el); } });

  /* ---------- tabbladen ---------- */
  const TABS = ['vrij', 'uitleg', 'oefen'];
  let TAB = TABS.includes(zoek.get('tab')) ? zoek.get('tab') : 'vrij';
  function toonTab(focus) { $$('nav.tabs button').forEach(b => { const a = b.dataset.tab === TAB; b.setAttribute('aria-selected', String(a)); b.tabIndex = a ? 0 : -1; if (a && focus) b.focus(); }); }
  const naarTab = (t, focus) => { clearTimeout(SPEEL); TAB = t; toonTab(focus); render(); };
  $$('nav.tabs button').forEach(b => { b.onclick = () => naarTab(b.dataset.tab); });
  $('nav.tabs').addEventListener('keydown', e => { const i = TABS.indexOf(TAB), n = {ArrowRight: (i + 1) % 3, ArrowLeft: (i + 2) % 3, Home: 0, End: 2}[e.key]; if (n === undefined) return; e.preventDefault(); e.stopPropagation(); naarTab(TABS[n], true); });
  function render() {
    document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
    document.body.classList.toggle('vrij-actief', TAB === 'vrij');
    $('#score').hidden = !(TAB === 'oefen' && R);
    ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
  }

  /* ---------- Vrij proberen ---------- */
  let V = {...o.vrij.begin, ...lees('vrij', {})};
  if (o.vrij.scenes.some(s => s.id === zoek.get('scene'))) V.scene = zoek.get('scene');
  const sceneNu = () => { const s = o.vrij.scenes.find(x => x.id === V.scene) || o.vrij.scenes[0]; V.scene = s.id; return s; };
  function renderVrij() {
    const S = o.vrij.scenes, s = sceneNu(), i = S.indexOf(s), B = o.vrij.bediening(V, s);
    const veld = (b, k) => b.soort === 'schuif' ? `<div class="schuif"><label for="b${k}">${b.label}: <span class="waarde" id="w${k}">${b.toon(V[b.k])}</span></label><input type="range" id="b${k}" data-i="${k}" min="${b.min}" max="${b.max}" step="${b.step}" value="${V[b.k]}" aria-valuetext="${esc(b.toon(V[b.k]))}"></div>`
      : b.soort === 'knoppen' ? `<div class="knoprij"><span class="small" id="l${k}">${b.label}</span><span class="seg" role="group" aria-labelledby="l${k}">${b.opties.map(([w, t], j) => `<button type="button" data-i="${k}" data-j="${j}" aria-pressed="${V[b.k] === w}">${t}</button>`).join('')}</span></div>`
      : b.soort === 'lijst' ? `<div class="schuif"><label for="b${k}">${b.label}</label><select id="b${k}" data-i="${k}">${b.opties.map(([w, t], j) => `<option value="${j}" ${V[b.k] === w ? 'selected' : ''}>${t}</option>`).join('')}</select></div>`
      : b.soort === 'doe' ? `<button type="button" class="btn ${b.hoofd ? '' : 'sec'}" data-i="${k}" ${b.uit ? 'disabled' : ''}>${b.label}</button>` : `<div data-eigen="${k}">${b.html}</div>`;
    links.innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Hier zijn geen opgaven en geen score. ${s.t}</p>
      <div class="pick"><label class="picklabel" for="vkies">Kies een proef <span>(${S.length} proeven)</span></label><div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorige proef">←</button>
        <select id="vkies">${S.map((x, j) => `<option value="${j}" ${x === s ? 'selected' : ''}>${j + 1}. ${x.n}</option>`).join('')}</select><button type="button" class="btn sec" id="vvol" aria-label="Volgende proef">→</button></div></div>
      ${B.map(veld).join('').replace(/((?:<button type="button" class="btn[^>]*>[^<]*<\/button>)+)(?=<div|$)/g, '<div class="actions">$1</div>')}
      <table class="status"><tbody id="vstatus"></tbody></table><div class="fb info" id="vuitleg" aria-live="polite"></div></section>`;
    const kiesScene = j => { V.scene = S[(j + S.length) % S.length].id; renderVrij(); };
    $('#vkies').onchange = e => { kiesScene(+e.target.value); $('#vkies').focus(); }; $('#vvor').onclick = () => { kiesScene(i - 1); $('#vvor').focus(); }; $('#vvol').onclick = () => { kiesScene(i + 1); $('#vvol').focus(); };
    links.querySelectorAll('[data-i]').forEach(el => {
      const b = B[+el.dataset.i];
      if (b.soort === 'schuif') el.oninput = () => { V[b.k] = +el.value; $('#w' + el.dataset.i).textContent = b.toon(V[b.k]); el.setAttribute('aria-valuetext', b.toon(V[b.k])); b.na?.(V); vrijBij(); };
      else if (b.soort === 'lijst') el.onchange = () => { V[b.k] = b.opties[+el.value][0]; b.na?.(V); renderVrij(); $('#' + el.id)?.focus(); };
      else el.onclick = () => { if (b.soort === 'doe') b.doe(V); else { V[b.k] = b.opties[+el.dataset.j][0]; b.na?.(V); } renderVrij(); links.querySelector(`button[data-i="${el.dataset.i}"]${el.dataset.j ? `[data-j="${el.dataset.j}"]` : ''}`)?.focus(); };
    });
    links.querySelectorAll('[data-eigen]').forEach(el => B[+el.dataset.eigen].koppel?.(el, V, vrijBij, renderVrij));
    vrijBij();
  }
  function vrijBij() {
    const T = o.vrij.toestand(V, sceneNu()); bewaar('vrij', V);
    zetBeeld({...T.beeld, vrij: true}); V.herstart = false; bijschrift(T.titel, T.tekst);
    $('#vstatus').innerHTML = (T.rijen || []).map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('');
    const u = $('#vuitleg'), soort = T.soort || 'info', h = T.uit || ''; if (u.innerHTML !== h || !u.classList.contains(soort)) { u.className = 'fb ' + soort; u.innerHTML = h; }
  }

  /* ---------- Uitleg ---------- */
  let WS = Math.max(0, Math.min(o.walk.length, +zoek.get('stap') || 1) - 1), SPEEL = null;
  function renderUitleg() {
    const L = o.walk, w = L[WS];
    links.innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
      <div class="wprog">Stap ${WS + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" ${i === WS ? 'aria-current="step"' : ''} class="${i < WS ? 'done' : ''} ${i === WS ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><h3>${WS + 1}. ${w.t}</h3><p>${w.p}</p></div>
      ${window.UitlegHulp.html(w.id, o.hulp, {titel: w.t, laatste: WS === L.length - 1})}
      <div class="actions"><button type="button" class="btn sec" id="wvor" ${WS === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${WS === L.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>${o.naslag || ''}`;
    const ga = i => { clearTimeout(SPEEL); WS = i; renderUitleg(); };
    $('#wvor').onclick = () => { ga(WS - 1); ($('#wvor').disabled ? $('#wvol') : $('#wvor')).focus(); };
    $('#wvol').onclick = () => { ga(WS + 1); ($('#wvol').disabled ? $('#wvor') : $('#wvol')).focus(); };
    links.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { ga(+b.dataset.w); $(`[data-w="${WS}"]`).focus(); });
    $('#wspeel').onclick = () => { ga(0); const door = () => { if (WS < o.walk.length - 1) SPEEL = setTimeout(() => { if (TAB !== 'uitleg') return; if (!PAUZE || MINDER) { WS++; renderUitleg(); } door(); }, 8000); }; door(); };
    window.UitlegHulp.koppel({gaNaar: id => { const i = L.findIndex(x => x.id === id); if (i >= 0) ga(i); }});
    zetBeeld(w.b); bijschrift(w.t, w.zie || '');
  }
  document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) clearTimeout(SPEEL); });
  document.addEventListener('keydown', e => {
    if (TAB !== 'uitleg' || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,select,textarea,[role=tab],.uhulp')) return;
    const b = e.key === 'ArrowRight' ? $('#wvol') : e.key === 'ArrowLeft' ? $('#wvor') : null; if (b && !b.disabled) b.click();
  });

  /* ---------- Oefenen ---------- */
  let PROG = lees('voortgang', {}), R = null, Q = null;
  const volgorde = {
    html: (st, S) => { S.opt ||= schud(st.items.map((t, v) => ({t, v}))); S.rij ||= []; return `<div class="volg">${S.opt.map(x => { const n = S.rij.indexOf(x.v); return `<button type="button" class="choice" data-v="${x.v}" aria-pressed="${n >= 0}"><span class="nr" aria-hidden="true">${n >= 0 ? n + 1 : ''}</span><span>${x.t}</span>${n >= 0 ? `<span class="ol-sr">, stap ${n + 1}</span>` : ''}</button>`; }).join('')}</div><div class="actions"><button type="button" class="btn" data-kijk>Controleer</button></div>`; },
    koppel: (el, st, S, api) => {
      el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const v = +b.dataset.v, i = S.rij.indexOf(v); i < 0 ? S.rij.push(v) : S.rij.splice(i, 1); api.opnieuw(`[data-v="${v}"]`); });
      el.querySelector('[data-kijk]').onclick = () => { if (S.rij.length < st.items.length) return api.meld(`Kies eerst alle ${st.items.length} stappen. Klik ze aan in de goede volgorde.`); const t = S.rij.findIndex((v, i) => v !== i); t < 0 ? api.goed() : api.mis(`${t ? `De eerste ${t === 1 ? 'stap klopt' : t + ' stappen kloppen'}. ` : ''}Stap ${t + 1} klopt nog niet.`); };
    },
    antwoord: st => `<ol>${st.items.map(t => `<li>${t}</li>`).join('')}</ol>`
  };
  const SOORTEN = {volgorde, ...o.soorten};
  function renderOefen() {
    if (R?.klaar) return renderResultaat();
    if (Q) return renderVraag();
    const volgende = NIVEAUS.find(l => !PROG[l.id]?.mastered) || NIVEAUS.at(-1), s = o.start();
    zetBeeld(s.beeld); bijschrift(s.titel, s.tekst);
    links.innerHTML = `<section class="card"><h2>Leerpad</h2>
      <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
      <ol class="path">${NIVEAUS.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === volgende ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : i + 1}</span>
        <div class="lvtxt"><strong>${l.titel}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span>${l.vanaf ? `<span><span class="tag">${l.vanaf}</span></span>` : ''}</div>
        <div class="lvact"><button type="button" class="btn ${l === volgende ? '' : 'sec'}" data-start="${l.id}" aria-label="Start ${esc(l.titel)}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best !== undefined ? `beste: ${p.best} van ${RONDE}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
      <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
    links.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(b.dataset.start));
  }
  function startRonde(id) { R = {id, i: 0, goed: 0, fout: 0, hints: 0, stand: 'veel', reeks: 0, res: [], gezien: new Set(), rij: id === 'mix' ? schud(o.onderdelen.map(x => x.id)) : null}; $('#score').textContent = ''; nieuweVraag(); }
  function nieuweVraag() {
    const ond = R.rij ? R.rij[R.i % R.rij.length] : R.id;
    for (let i = 0; i < 40; i++) { Q = o.maakVraag(ond, Math.random, R.stand); Q.sleutel ||= Q.prompt; if (!R.gezien.has(Q.sleutel)) break; }
    R.gezien.add(Q.sleutel); Q.stap = 0; Q.mis = 0; Q.fout = false; Q.extra = {}; Q.vers = true; render(); window.vraagInBeeld?.();
  }
  function vraagBeeld() { const b = {...Q.beeld, open: Q.stap < Q.stappen.length, ...Q.extra, herstart: Q.vers}; Q.vers = false; for (let i = 0; i < Q.stap; i++) Object.assign(b, Q.stappen[i].toon || {}, Q.voor ? Q.stappen[i].voor || {} : {}); return b; }
  const stipjes = () => { const i = STANDEN.indexOf(R.stand); return `<span class="sup">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${NAAM[R.stand]}</span>`; };
  const hint = (st, i) => !st.hint || (R.stand === 'geen' && !st.hintOpen) ? '' : R.stand === 'veel' || st.hintOpen ? `<p class="hand">${st.hint}</p>` : `<div><button class="link hintbtn" type="button" data-hint="${i}">Hint</button></div>`;
  const antwoord = st => st.soort === 'keuze' ? (x => x.svg ? `<span class="optsvg">${x.svg}</span>` : '')(st.opties.find(x => x.ok)) + (st.opties.find(x => x.ok).t || '') : st.soort === 'getal' ? `${komma(st.antwoord, 3)}${st.eenheid ? ' ' + st.eenheid : ''}` : SOORTEN[st.soort].antwoord(st);
  function stapHTML(st, i) {
    const klaar = i < Q.stap, S = st.S ||= {};
    const kop = `<h3><span class="num">${klaar ? '✓' : i + 1}</span><span>${st.vraag}</span></h3>`;
    if (klaar) return `<section class="card step done">${kop}<div class="klaar">${antwoord(st)}</div><div class="fb" id="fb${i}" aria-live="polite"></div></section>`;
    const lijf = st.soort === 'keuze' ? `<div class="choices ${st.opties.some(x => x.svg) ? 'metbeeld' : ''}">${st.opties.map((x, k) => `<button type="button" class="choice ${S.no?.includes(k) ? 'no' : ''}" data-k="${k}" ${S.no?.includes(k) ? 'disabled' : ''}>${x.svg || ''}${x.t ? `<span>${x.t}</span>` : ''}</button>`).join('')}</div>`
      : st.soort === 'getal' ? `<form class="inrow"><label class="small" for="in${i}" style="width:100%">Jouw antwoord${st.eenheid ? ` (in ${st.eenheid})` : ''}:</label><input id="in${i}" inputmode="decimal" autocomplete="off" value="${esc(S.tekst || '')}"><button class="btn">Controleer</button></form>`
      : `<div data-soort>${SOORTEN[st.soort].html(st, S)}</div>`;
    return `<section class="card step">${kop}${hint(st, i)}${lijf}<div class="fb ${S.fb?.[0] || ''}" id="fb${i}" aria-live="polite">${S.fb?.[1] || ''}</div></section>`;
  }
  function renderVraag() {
    const L = nivo(R.id), klaar = Q.stap >= Q.stappen.length;
    zetBeeld(vraagBeeld()); bijschrift(klaar ? 'Opgelost' : Q.kop || 'Kijk goed naar het beeld', klaar ? Q.samen : Q.zie || '');
    links.innerHTML = `<div class="qhead"><span>${L.titel} · vraag ${R.i + 1} van ${RONDE}</span><span class="tag">${Q.tag}</span>${stipjes()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
      <div class="prompt"><div class="ask">${Q.prompt}</div>${Q.groot ? `<div class="big">${Q.groot}</div>` : ''}</div>`
      + Q.stappen.slice(0, Q.stap + 1).map(stapHTML).join('') + `<div id="nextwrap">${klaar ? Q.slot || '' : '<button type="button" class="link" id="voor">Doe alles voor</button>'}</div>`;
    $('#stop').onclick = () => { R = Q = null; render(); };
    if (klaar) { const f = $('#fb' + (Q.stappen.length - 1)); f.className = Q.voor ? 'fb info' : 'fb good'; f.innerHTML = `<b>${Q.voor ? 'Zo doe je het.' : 'Goed!'}</b> ${Q.samen}`; $('#verder').onclick = verder; return; }
    const i = Q.stap, st = Q.stappen[i], S = st.S;
    if (i > 0 && !S.fb) { const f = $('#fb' + (i - 1)); f.className = 'fb good'; f.innerHTML = `<b>Goed!</b> ${Q.stappen[i - 1].goedtekst || ''}`; }
    links.querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { st.hintOpen = true; R.hints++; renderVraag(); });
    $('#voor').onclick = () => { Q.fout = Q.voor = true; Q.extra = {}; Q.stap = Q.stappen.length; af(); };
    const meld = t => { S.fb = ['hint', t]; const f = $('#fb' + i); f.className = 'fb hint'; f.innerHTML = t; };
    const api = {
      goed: () => { Q.stap++; Q.mis = 0; Q.beeld = {...Q.beeld, ...Q.extra}; Q.extra = {}; Q.stap < Q.stappen.length ? (renderVraag(), $('#in' + Q.stap) && matchMedia('(min-width:881px)').matches && $('#in' + Q.stap).focus({preventScroll: true})) : af(); },
      mis: t => { Q.fout = true; Q.mis++; const hulp = st.hint && R.stand !== 'veel' && !st.hintOpen ? st.hint : ''; S.fb = ['bad', Q.mis > 1 ? `<b>Niet goed.</b> ${t || ''} Dit is het goede antwoord: <div class="klaar">${antwoord(st)}</div>Neem het over om verder te gaan.` : `<b>Niet goed.</b> ${t || ''} ${hulp} Probeer het nog een keer.`]; const f = $('#fb' + i); if (f) { f.className = 'fb bad'; f.innerHTML = S.fb[1]; } },
      meld, beeld: p => { Object.assign(Q.extra, p); zetBeeld(vraagBeeld()); },
      opnieuw: sel => { const y = scrollY; renderVraag(); scrollTo(0, y); if (sel) links.querySelector(sel)?.focus({preventScroll: true}); }
    };
    if (st.soort === 'keuze') links.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = +b.dataset.k, x = st.opties[k]; if (x.ok) return api.goed(); (S.no ||= []).push(k); b.classList.add('no'); b.disabled = true; api.mis(x.fout || ''); });
    else if (st.soort === 'getal') links.querySelector('form.inrow').onsubmit = e => {
      e.preventDefault(); const t = $('#in' + i).value, x = leesGetal(t); S.tekst = t;
      if (!Number.isFinite(x)) return meld('Vul een getal in. Gebruik een komma voor decimalen.');
      if (getalGoed({antwoord: st.antwoord, tol: 0, streng: true}, x)) return api.goed();
      api.mis((st.fouten || []).find(([w]) => Math.abs(x - w) <= 1e-6 + .001 * Math.abs(w))?.[1] || '');
    };
    else { Q.klik = null; SOORTEN[st.soort].koppel(links.querySelector('[data-soort]'), st, S, {...api, bijKlik: f => { Q.klik = f; }}); }
  }
  function af() {
    const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.samen}); schoon ? R.goed++ : R.fout++;
    Q.slot = `${pasAan(schoon)}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${R.i === RONDE - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
    $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`; renderVraag(); $('#verder').focus({preventScroll: true});
  }
  function verder() { R.i++; if (R.i < RONDE) return nieuweVraag(); R.klaar = true; Q = null; const p = PROG[R.id] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= BEHEERST) p.mastered = true; PROG[R.id] = p; bewaar('voortgang', PROG); render(); }
  function pasAan(schoon) {
    const i = STANDEN.indexOf(R.stand);
    if (schoon) { R.reeks++; if (i < 2 && R.reeks >= (i === 0 ? 2 : 3)) { R.stand = STANDEN[i + 1]; R.reeks = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${NAAM[R.stand]}</b>.</div>`; } }
    else { R.reeks = 0; if (i > 0) { R.stand = STANDEN[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${NAAM[R.stand]}</b>.</div>`; } }
    return '';
  }
  function renderResultaat() {
    const s = o.start(); zetBeeld(s.beeld); bijschrift(s.titel, s.tekst); $('#score').textContent = '';
    links.innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
      ${R.goed >= BEHEERST ? '<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>' : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${BEHEERST} van de ${RONDE} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
      <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span><span>${r.t}</span></li>`).join('')}</ul>
      <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
    $('#terug').onclick = () => { R = null; render(); }; $('#terug').focus();
  }

  /* ---------- start ---------- */
  if (zoek.has('selftest')) window.__route = {vraag: () => Q, ronde: () => R, V: () => V, klok: () => klok};
  const terug = window.UitlegHulp.hervat(), ti = o.walk.findIndex(x => x.id === terug); if (ti >= 0) { TAB = 'uitleg'; WS = ti; }
  pauzeKnop(); toonTab(); render();
  if (TAB === 'oefen' && nivo(zoek.get('onderdeel'))) startRonde(zoek.get('onderdeel'));
}
