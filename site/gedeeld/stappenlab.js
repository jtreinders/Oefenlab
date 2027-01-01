/* stappenlab.js – gedeelde motor voor labs met Vrij proberen, Uitleg en Oefenen (opbouw van Energie en vermogen, Warmte en Drijven).

   Een lab levert zijn eigen rekenkern, beeld, uitlegstappen en hulpteksten. Deze motor regelt wat in elk lab hetzelfde is:
   tabbladen, niveau, leerpad, rondes van 6 vragen met minder of meer hulp, stap-voor-stap-uitleg, pauze en bewaren.

   Gebruik (zie natuurkunde/schakelingen-berekenen/index.html voor de vaste html eromheen):
     import {startLab} from '../../gedeeld/stappenlab.js';
     startLab({
       app: 'naam',                    // voorvoegsel in localStorage
       kern: K,                        // NIVEAUS (van laag naar hoog, met extra of pagina: zie niveau.js), vanaf, levelsVoor(niv), maakVraag(level,niv), komma, leesGetal, kloptStap(stap,getal,niv), puntAanwijzing
       doorsturen: true,               // alleen op de pagina achter de tegel, als een ander niveau een eigen pagina heeft
       walk: WALK,                     // [{id, t, p, b: beeld, min?, voor?: [niveaus]}]; p mag een functie van het niveau zijn
       hulp: HULP,                     // teksten voor gedeeld/uitleghulp.js
       teken: (B, niv) => ({vast, los, label, legenda, eind}),   // los(t) is optioneel: de bewegende laag, t in seconden; eind = tijd van de eindstand bij een stil beeld
       vrij: {scenes, begin, bediening, toestand, woord},  // zie hieronder; woord: ['kaart', 'kaarten'] als het geen proeven zijn
       delen: [{id, naam, min?}],      // optioneel: onderdelen van de uitleg, te kiezen met het menu met pijlen; elke stap in WALK noemt dan zijn deel: 'id'
       start: niv => ({beeld, titel, tekst}),              // beeld bij het leerpad
       naslag: niv => html,                                // kaarten onder de uitleg
       schrijf: (tekst, niv) => tekst                      // schrijfwijze van het niveau (× en : of · en /)
     });

   vrij.scenes      [{id, n: naam, t: één zin, min?}]
   vrij.bediening   (V, niv, scene) => [{soort: 'schuif', k, label, min, max, step, toon: x => tekst} |
                    {soort: 'knoppen'|'lijst', k, label, opties: [[waarde, tekst], …]} | {soort: 'doe', label, doe: V => …} | {soort: 'html', html}]
   vrij.toestand    (V, niv, scene) => ({beeld, rijen: [[naam, waarde]], titel, tekst, uit})
   vrij.klik        (naam, V) => …     bij een element met data-klik="naam" in het beeld (ook met Enter en spatie)
   vrij.sleep       (naam, x, y, V)    bij een element met data-sleep="naam"; geef altijd ook een schuif of data-klik voor het toetsenbord
   vrij.laatLos     (naam, V, verschoven)   optioneel: na het slepen; verschoven is false na een gewone klik
   uitlegKlik       (naam, beeld, niv) => [titel, tekst]    optioneel: maakt data-klik in het beeld van een uitlegstap aanklikbaar

   Een vraag uit maakVraag: {tag, prompt, groot, beeld, stappen, samen}. Een stap is soort 'keuze' (vraag, opties, goed) of
   'getal' (vraag, antwoord, eenheid, rel, fouten: [[waarde, tekst]]) of 'volgorde' (vraag, items in de goede volgorde, boven: 'Bovenaan staat …'),
   of 'sorteer' (vraag, bakken: [naam, …], items: [[tekst, nummer van de bak], …]) of 'klik' (vraag, goed: naam van data-klik, namen: {naam: tekst}):
   de leerling klikt dan het antwoord aan in het beeld, dat tijdens die stap klik: true krijgt; allemaal met hint en toon (wat het beeld na deze stap laat zien). Met bron: {tekst, van} staat er een bronfragment onder de vraag.
   Het beeld krijgt open: true zolang de vraag loopt; teken() laat dan niet zien wat de leerling nog moet vinden.
   Staat er in kern.js een lijst TUSSEN, dan krijgt de leerling een voorbeeld vooraf en vervallen de tussenstappen bij Zelfstandig: zie oefensteun.js. */
import './uitleghulp.js';
import './niveau.js';
import {metIndex} from './letterindex.js';
import {klap, klapOpen, zoekVoorbeeld, steunKnop, toonVoorbeeld} from './oefensteun.js';

const RONDE = 6, BEHEERST = 5, HULPSTAND = ['full', 'medium', 'none'], HULPNAAM = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
const $ = s => document.querySelector(s);
export const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const T = t => metIndex(esc(t));

export function startLab(o) {
  const NIVLIJST = o.kern.NIVEAUS, K = {...o.kern, NIVEAUS: NIVLIJST.filter(n => !n.pagina)}, svg = $('#beeld'), links = $('#left'), zoek = new URLSearchParams(location.search);
  const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(o.app + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
  const bewaar = (k, v) => { try { localStorage.setItem(o.app + '-' + k, JSON.stringify(v)); } catch (e) { /* zonder opslag werkt het lab ook */ } };
  const MINDER = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const schrijf = t => metIndex(o.schrijf ? o.schrijf(t, NIV) : t);
  const {Niveau} = window;
  let NIV = Niveau.start(K.NIVEAUS, lees('niveau', null));

  /* ---------- beeld: een vaste laag en een bewegende laag ---------- */
  let PAUZE = MINDER || lees('pauze', false), klok = 0, vorig = null, los = null, scene = null;
  function zetBeeld(B) {
    const uit = o.teken(B, NIV);
    if (B.scene !== scene || B.herstart) { klok = PAUZE && uit.eind || 0; scene = B.scene; }   // stil beeld: meteen de eindstand
    const actief = document.activeElement?.dataset?.klik;
    svg.innerHTML = `<g>${uit.vast}</g><g id="los" aria-hidden="true">${uit.los ? uit.los(klok) : ''}</g>${uit.boven || ''}`;
    los = uit.los || null;
    svg.setAttribute('aria-label', (uit.label || '').replace(/_/g, ' '));
    svg.setAttribute('role', /data-klik/.test(uit.vast + (uit.boven || '')) ? 'group' : 'img');
    if (actief) svg.querySelector(`[data-klik="${actief}"]`)?.focus();
    $('#legenda').innerHTML = (uit.legenda || []).map(([k, t]) => `<span><i class="dot" style="background:${k}"></i>${t}</span>`).join('');
    $('#pauze').hidden = !los;
  }
  function loop(t) {
    if (vorig != null && !PAUZE && los && !document.hidden) { klok += Math.min(.1, (t - vorig) / 1000); const g = $('#los'); if (g) g.innerHTML = los(klok); }
    vorig = t; requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  function pauzeKnop() { $('#pauze').setAttribute('aria-pressed', String(PAUZE)); $('#pauze').textContent = PAUZE ? 'Verder' : 'Pauzeren'; }
  $('#pauze').onclick = () => { PAUZE = !PAUZE; bewaar('pauze', PAUZE); pauzeKnop(); };
  function bijschrift(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }

  /* ---------- tabbladen en niveau ---------- */
  let TAB = ['oefen', 'vrij', 'uitleg'].includes(zoek.get('tab')) ? zoek.get('tab') : 'vrij';
  const tabs = [...document.querySelectorAll('nav.tabs button')];
  const toonTab = () => tabs.forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === TAB)));
  tabs.forEach(b => b.onclick = () => { clearTimeout(SPEEL); TAB = b.dataset.tab; toonTab(); render(); });
  $('nav.tabs').addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const i = tabs.findIndex(b => b.dataset.tab === TAB), n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click();
  });
  $('#niv').innerHTML = NIVLIJST.map(n => n.pagina ? `<a class="nivlink" href="${n.pagina}">${n.naam}</a>` : `<button type="button" data-n="${n.id}">${n.naam}</button>`).join('');
  if (NIVLIJST.length < 2) $('#niv').closest('.nivwrap').hidden = true;   // één niveau: niets te kiezen
  if (K.NIVEAUS.length < NIVLIJST.length) {   // niveaus op een eigen pagina
    document.querySelectorAll('#niv .nivlink').forEach(a => a.addEventListener('click', () => bewaar('niveau', NIVLIJST.find(n => n.pagina === a.getAttribute('href')).id)));
    Niveau.paginas(NIVLIJST, o.doorsturen ? NIV : null, lees('niveau', null));
  }
  const nivKnoppen = () => { document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === NIV))); Niveau.regel(K.NIVEAUS, NIV); };
  document.querySelectorAll('#niv button').forEach(b => b.onclick = () => { clearTimeout(SPEEL); NIV = b.dataset.n; bewaar('niveau', NIV); Niveau.bewaar(K.NIVEAUS, NIV); nivKnoppen(); R = Q = null; WS = 0; render(); });
  function render() {
    document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
    document.body.classList.toggle('vrij-actief', TAB === 'vrij');
    $('#score').hidden = !(TAB === 'oefen' && Q);
    ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
  }

  /* ---------- Vrij proberen ---------- */
  const pastOp = (x, niv) => (!x.min || K.vanaf(niv, x.min)) && (!x.voor || x.voor.includes(niv)), past = x => pastOp(x, NIV);
  let V = {...o.vrij.begin, ...lees('vrij', {})};
  if (o.vrij.scenes.some(s => s.id === zoek.get('scene'))) V.scene = zoek.get('scene');
  const sceneNu = () => { const zicht = o.vrij.scenes.filter(past), s = zicht.find(x => x.id === V.scene) || zicht[0]; V.scene = s.id; return s; };
  let UIT = false;
  const [WOORD, WOORDEN] = o.vrij.woord || ['proef', 'proeven'];
  function renderVrij() {
    const s = sceneNu(), zicht = o.vrij.scenes.filter(past), i = zicht.indexOf(s), B = o.vrij.bediening(V, NIV, s);
    const veld = (b, k) => b.soort === 'schuif' ? `<div class="schuif"><label for="b${k}">${b.label}: <span class="waarde" id="w${k}">${b.toon(V[b.k])}</span></label><input type="range" id="b${k}" data-i="${k}" min="${b.min}" max="${b.max}" step="${b.step}" value="${V[b.k]}" aria-valuetext="${esc(b.toon(V[b.k]))}"></div>`
      : b.soort === 'knoppen' ? `<div class="knoprij"><span class="small" id="l${k}">${b.label}</span><span class="seg" role="group" aria-labelledby="l${k}">${b.opties.map(([w, t], j) => `<button type="button" data-i="${k}" data-j="${j}" aria-pressed="${V[b.k] === w}">${t}</button>`).join('')}</span></div>`
      : b.soort === 'lijst' ? `<div class="schuif"><label for="b${k}">${b.label}</label><select id="b${k}" data-i="${k}">${b.opties.map(([w, t], j) => `<option value="${j}" ${V[b.k] === w ? 'selected' : ''}>${t}</option>`).join('')}</select></div>`
      : b.soort === 'doe' ? `<div class="knoprij"><button type="button" class="btn sec" data-i="${k}">${b.label}</button></div>` : `<div data-html="${k}" style="display:contents">${b.html}</div>`;
    links.innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Hier zijn geen opgaven en geen score. ${s.t}</p>
      <div class="pick"><div class="picklabel">Kies een ${WOORD} <span>(${zicht.length} ${WOORDEN})</span></div><div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorige ${WOORD}">←</button>
        <select id="vkies" aria-label="${WOORD[0].toUpperCase() + WOORD.slice(1)}">${zicht.map((x, j) => `<option value="${j}" ${x === s ? 'selected' : ''}>${x.n}</option>`).join('')}</select><button type="button" class="btn sec" id="vvol" aria-label="Volgende ${WOORD}">→</button></div></div>
      ${B.map(veld).join('')}
      <table class="status"><tbody id="vstatus"></tbody></table>
      <div class="knoprij"><button type="button" class="btn sec" id="leguit" aria-expanded="${UIT}">Leg uit</button></div><div class="fb info" id="vuitleg" aria-live="polite" ${UIT ? '' : 'hidden'}></div></section>`;
    const kies = j => { V.scene = zicht[(j + zicht.length) % zicht.length].id; UIT = false; renderVrij(); };
    $('#vkies').onchange = e => kies(+e.target.value); $('#vvor').onclick = () => { kies(i - 1); $('#vvor').focus(); }; $('#vvol').onclick = () => { kies(i + 1); $('#vvol').focus(); };
    links.querySelectorAll('[data-i]').forEach(el => {
      const b = B[+el.dataset.i];
      if (b.soort === 'schuif') el.oninput = () => { V[b.k] = +el.value; $('#w' + el.dataset.i).textContent = b.toon(V[b.k]); el.setAttribute('aria-valuetext', b.toon(V[b.k])); b.na?.(V); vrijBij(); };
      else if (b.soort === 'lijst') el.onchange = () => { V[b.k] = b.opties[+el.value][0]; b.na?.(V); renderVrij(); $('#' + el.id)?.focus(); };
      else el.onclick = () => { if (b.soort === 'doe') b.doe(V); else { V[b.k] = b.opties[+el.dataset.j][0]; b.na?.(V); } renderVrij(); links.querySelector(`button[data-i="${el.dataset.i}"]${el.dataset.j ? `[data-j="${el.dataset.j}"]` : ''}`)?.focus(); };
    });
    $('#leguit').onclick = () => { UIT = !UIT; $('#vuitleg').hidden = !UIT; $('#leguit').setAttribute('aria-expanded', String(UIT)); };
    vrijBij();
  }
  function vrijBij() {
    const T = o.vrij.toestand(V, NIV, sceneNu()); bewaar('vrij', V);
    zetBeeld({...T.beeld, vrij: true}); bijschrift(T.titel, T.tekst);
    $('#vstatus').innerHTML = (T.rijen || []).map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('');
    $('#vuitleg').innerHTML = T.uit || ''; $('#leguit').hidden = !T.uit;
    const vakken = [...links.querySelectorAll('[data-html]')]; if (vakken.length) { const B = o.vrij.bediening(V, NIV, sceneNu()); vakken.forEach(el => { const b = B[+el.dataset.html]; if (b?.soort === 'html' && el.dataset.nu !== b.html) { if (el.dataset.nu !== undefined) el.innerHTML = b.html; el.dataset.nu = b.html; } }); }   // tekstblokken lopen mee met de schuif
  }
  let KLIKSTAP = null;   // de open stap 'klik' bij Oefenen
  const klik = el => { if (!el) return; const naam = el.dataset.klik;
    if (TAB === 'vrij' && o.vrij.klik) { o.vrij.klik(naam, V); renderVrij(); }
    else if (TAB === 'oefen' && KLIKSTAP) KLIKSTAP(naam);
    else if (TAB === 'uitleg' && o.uitlegKlik) { clearTimeout(SPEEL); const w = walk()[WS], uit = o.uitlegKlik(naam, typeof w.b === 'function' ? w.b(NIV) : w.b, NIV); if (uit) bijschrift(schrijf(uit[0]), schrijf(uit[1])); } };
  svg.addEventListener('click', e => klik(e.target.closest('[data-klik]')));
  svg.addEventListener('keydown', e => { const el = e.target.closest('[data-klik]'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); klik(el); } });
  let SLEEP = null, BEGIN = null, VER = false;
  const punt = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  svg.addEventListener('pointerdown', e => { const el = e.target.closest('[data-sleep]'); if (!el || TAB !== 'vrij' || !o.vrij.sleep) return; SLEEP = el.dataset.sleep; BEGIN = [e.clientX, e.clientY]; VER = false; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove', e => { if (!SLEEP || !(VER ||= Math.hypot(e.clientX - BEGIN[0], e.clientY - BEGIN[1]) > 5)) return; o.vrij.sleep(SLEEP, ...punt(e), V); vrijBij(); });
  for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => { if (SLEEP) { const naam = SLEEP; SLEEP = null; o.vrij.laatLos?.(naam, V, VER); renderVrij(); } });

  /* ---------- Uitleg ---------- */
  let WS = Math.max(0, (+zoek.get('stap') || 1) - 1), SPEEL = null;
  const delen = () => (o.delen || []).filter(d => past(d) && o.walk.some(w => w.deel === d.id && past(w)));
  let DEEL = zoek.get('deel');
  const deelNu = () => { const D = delen(); return D.length ? (D.find(d => d.id === DEEL) || D[0]).id : null; };
  const walk = () => { const d = deelNu(); return o.walk.filter(w => past(w) && (d === null || w.deel === d)); };
  const tekstVan = w => schrijf(typeof w.p === 'function' ? w.p(NIV) : w.p);
  function stapVan(id) { const w = o.walk.find(x => x.id === id && past(x)); if (!w) return -1; if (w.deel) DEEL = w.deel; return walk().indexOf(w); }   // kiest ook het onderdeel
  function toonStap() { const w = walk()[WS]; zetBeeld(typeof w.b === 'function' ? w.b(NIV) : w.b); bijschrift(schrijf(w.t), w.zie ? schrijf(w.zie) : tekstVan(w).replace(/<[^>]+>/g, '')); }
  function renderUitleg() {
    const L = walk(); if (WS >= L.length) WS = 0; const w = L[WS], D = delen(), deel = deelNu();
    links.innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
      ${D.length > 1 ? `<select data-onderdeel id="wdeel" aria-label="Kies een onderdeel">${D.map(d => `<option value="${d.id}" ${d.id === deel ? 'selected' : ''}>${d.naam}</option>`).join('')}</select>` : ''}
      <div class="wprog">Stap ${WS + 1} van ${L.length}<span class="wdots">${L.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" ${i === WS ? 'aria-current="step"' : ''} class="${i < WS ? 'done' : ''} ${i === WS ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><h3>${WS + 1}. ${schrijf(w.t)}${Niveau.label(K.NIVEAUS, NIV, n => pastOp(w, n))}</h3><p>${tekstVan(w)}</p></div>
      ${schrijf(window.UitlegHulp.html(w.id, o.hulp, {titel: w.t, laatste: WS === L.length - 1 && (!D.length || deel === D.at(-1).id)}))}
      <div class="actions"><button type="button" class="btn sec" id="wvor" ${WS === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${WS === L.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>${o.naslag ? o.naslag(NIV) : ''}`;
    const ga = i => { clearTimeout(SPEEL); WS = i; renderUitleg(); };
    if ($('#wdeel')) $('#wdeel').onchange = e => { DEEL = e.target.value; ga(0); $('#wdeel').focus(); };
    $('#wvor').onclick = () => { ga(WS - 1); ($('#wvor').disabled ? $('#wvol') : $('#wvor')).focus(); };
    $('#wvol').onclick = () => { ga(WS + 1); ($('#wvol').disabled ? $('#wvor') : $('#wvol')).focus(); };
    links.querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
    $('#wspeel').onclick = () => { ga(0); const door = () => { if (WS < walk().length - 1) SPEEL = setTimeout(() => { if (TAB !== 'uitleg') return; if (!PAUZE || MINDER) { WS++; renderUitleg(); } door(); }, 7000); }; door(); };
    window.UitlegHulp.koppel({gaNaar: id => { const i = stapVan(id); if (i >= 0) ga(i); }});
    toonStap();
  }
  document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) clearTimeout(SPEEL); });   // hulp openen stopt het afspelen
  document.addEventListener('keydown', e => {
    if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,[role=tab]')) return;
    const b = e.key === 'ArrowRight' ? $('#wvol') : e.key === 'ArrowLeft' ? $('#wvor') : null; if (b && !b.disabled) b.click();
  });

  /* ---------- Oefenen ---------- */
  let PROG = lees('voortgang', {}), R = null, Q = null;
  const sleutel = id => NIV + ':' + id;
  for (const n of K.NIVEAUS) for (const oud of n.ook || []) for (const k in PROG) if (k.startsWith(oud + ':')) PROG[n.id + k.slice(oud.length)] ??= PROG[k];   // samengevoegd niveau: voortgang blijft
  function renderOefen() {
    if (R?.klaar) return renderResultaat();
    if (Q) { zetBeeld(vraagBeeld()); bijschrift(T(Q.groot || Q.tag), T(Q.prompt)); return renderVraag(); }
    const LV = K.levelsVoor(NIV), volgende = LV.find(l => !PROG[sleutel(l.id)]?.mastered) || LV.at(-1), s = o.start(NIV);
    zetBeeld(s.beeld); bijschrift(s.titel, s.tekst);
    links.innerHTML = `<section class="card"><h2>Leerpad</h2>
      <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
      <ol class="path">${LV.map((l, i) => { const p = PROG[sleutel(l.id)] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === volgende ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : i + 1}</span>
        <div class="lvtxt"><strong>${l.titel}${Niveau.label(K.NIVEAUS, NIV, n => K.levelsVoor(n).some(x => x.id === l.id))}</strong><span class="small">${l.desc}</span><span class="ex">${schrijf(l.ex)}</span></div>
        <div class="lvact"><button type="button" class="btn ${l === volgende ? '' : 'sec'}" data-start="${l.id}" aria-label="Start ${esc(l.titel)}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${RONDE}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
      <p class="small">Je voortgang blijft bewaard in deze browser, per niveau.</p></section>`;
    links.querySelectorAll('[data-start]').forEach(b => b.onclick = () => { R = {level: b.dataset.start, i: 0, goed: 0, fout: 0, hints: 0, stand: 'full', reeks: 0, res: [], gezien: new Set()}; $('#score').textContent = ''; nieuweVraag(); });
  }
  function nieuweVraag() { for (let i = 0; i < 25; i++) { Q = K.maakVraag(R.level, NIV); if (!R.gezien.has(Q.prompt)) break; } R.gezien.add(Q.prompt);   // liefst geen vraag twee keer in een ronde
     if (K.TUSSEN) { if (R.stand === 'none') klap(Q, R.level, K.TUSSEN); else Q.voorbeeld = zoekVoorbeeld(Q, () => K.maakVraag(R.level, NIV)); }
     Q.stap = 0; Q.fout = false; Q.mis = 0; Q.beeld = {...Q.beeld, herstart: true}; render(); Q.beeld.herstart = false; window.vraagInBeeld?.(); }
  function vraagBeeld(Q_ = Q) { const Q = Q_; const b = {...Q.beeld, open: Q.stap < Q.stappen.length}; for (let i = 0; i < Q.stap; i++) Object.assign(b, Q.stappen[i].toon || {}); if (Q.stappen[Q.stap]?.soort === 'klik') b.klik = true; return b; }
  const stipjes = () => { const i = HULPSTAND.indexOf(R.stand); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${HULPNAAM[R.stand]}</span>`; };
  const hint = t => !t || R.stand === 'none' && !Q.opgedeeld ? '' : R.stand !== 'full' ? `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${T(t)}</p></div>` : `<p class="hand">${T(t)}</p>`;
  const antw = st => st.soort === 'klik' ? st.namen[st.goed] : st.soort === 'sorteer' ? st.bakken.map((n, j) => `${n}: ${st.items.filter(x => x[1] === j).map(x => x[0]).join(', ')}`).join('; ') : st.soort === 'volgorde' ? st.items.join(' → ') : st.soort === 'keuze' ? st.goed : `${K.komma(st.antwoord)}${st.eenheid ? (st.eenheid === '°' ? '' : ' ') + st.eenheid : ''}`;
  /* Volgorde: st.rij houdt bij waar elk item staat. Aan het begin staat er altijd minstens één verkeerd. */
  function husselRij(n) { const r = [...Array(n).keys()]; do for (let i = n - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } while (n > 1 && r.every((x, i) => x === i)); return r; }
  const volgorde = (st, i, klaar) => { st.rij ??= husselRij(st.items.length); const rij = klaar ? st.items.map((_, k) => k) : st.rij;
    return `<ol class="volgorde">${rij.map((x, k) => `<li><span>${T(st.items[x])}</span>${klaar ? '' : `<span class="volgknop"><button type="button" class="btn sec" data-op="${k}" aria-label="${esc(st.items[x])} omhoog" ${k ? '' : 'disabled'}>↑</button><button type="button" class="btn sec" data-neer="${k}" aria-label="${esc(st.items[x])} omlaag" ${k < rij.length - 1 ? '' : 'disabled'}>↓</button></span>`}</li>`).join('')}</ol>${klaar ? '' : `<p class="small">${T(st.boven || 'Bovenaan staat wat het eerst gebeurde.')}</p><button type="button" class="btn" data-nakijk>Controleer</button>`}`; };
  /* Sorteren: st.plek houdt per kaartje de bak bij (null = nog niet gelegd). Eerst een kaartje kiezen, dan een bak; met de muis kan ook slepen. */
  const sorteer = (st, klaar) => { st.plek ??= st.items.map(() => null); st.rij ??= husselRij(st.items.length); st.kies ??= null;
    const kaart = x => klaar ? `<li>${T(st.items[x][0])}</li>` : `<li><button type="button" class="kaartje" data-kaart="${x}" aria-pressed="${st.kies === x}">${T(st.items[x][0])}</button></li>`;
    const los = st.rij.filter(x => !klaar && st.plek[x] === null);
    return `<div class="sorteer">${klaar ? '' : `<ul class="stapel" data-bak="" aria-label="Kaartjes">${los.map(kaart).join('')}${los.length ? '' : '<li class="small">Alle kaartjes liggen in een vak.</li>'}</ul><p class="small">Kies een kaartje en daarna een vak. Met een muis kun je ook slepen.</p>`}
      <div class="bakken">${st.bakken.map((n, j) => `<div class="bak" data-bak="${j}">${klaar ? `<b>${T(n)}</b>` : `<button type="button" class="btn sec" data-in="${j}">${T(n)}</button>`}<ul aria-label="${esc(n)}">${st.rij.filter(x => klaar ? st.items[x][1] === j : st.plek[x] === j).map(kaart).join('')}</ul></div>`).join('')}</div>
      ${klaar ? '' : '<button type="button" class="btn" data-nakijk>Controleer</button>'}</div>`; };
  function koppelSorteer(st, vak, mis) {
    const teken2 = focus => { vak.outerHTML = sorteer(st, false); vak = links.querySelector('.sorteer:has([data-nakijk])'); koppelSorteer(st, vak, mis); vak.querySelector(focus)?.focus(); };
    const leg = (x, bak) => { st.plek[x] = bak; st.kies = null; const fb = $('#fb' + Q.stap); fb.className = 'fb'; fb.textContent = ''; const v = st.rij.find(y => st.plek[y] === null); teken2(v === undefined ? '[data-nakijk]' : `[data-kaart="${v}"]`); };
    vak.querySelectorAll('[data-kaart]').forEach(k => { const x = +k.dataset.kaart; let van = null;
      k.onclick = () => { if (k.dataset.versleept) return; st.kies = st.kies === x ? null : x; teken2(`[data-kaart="${x}"]`); };
      k.onpointerdown = e => { if (e.pointerType !== 'touch' && !e.button) { van = [e.clientX, e.clientY]; k.setPointerCapture(e.pointerId); } };
      k.onpointermove = e => { if (!van) return; const d = [e.clientX - van[0], e.clientY - van[1]]; if (Math.hypot(...d) > 5) k.dataset.versleept = 1; if (k.dataset.versleept) k.style.transform = `translate(${d[0]}px,${d[1]}px)`; };
      k.onpointerup = e => { if (!van) return; van = null; if (!k.dataset.versleept) return; k.style.visibility = 'hidden'; const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-bak]'); k.style.visibility = k.style.transform = '';
        setTimeout(() => { if (b && vak.contains(b)) leg(x, b.dataset.bak === '' ? null : +b.dataset.bak); else delete k.dataset.versleept; }); };
      k.onpointercancel = () => { van = null; k.style.transform = ''; delete k.dataset.versleept; }; });
    vak.querySelectorAll('[data-in]').forEach(b => b.onclick = () => { if (st.kies !== null) leg(st.kies, +b.dataset.in); });
    vak.querySelector('[data-nakijk]').onclick = () => { const over = st.plek.filter(p => p === null).length; if (over) { const fb = $('#fb' + Q.stap); fb.className = 'fb hint'; fb.textContent = `Leg eerst alle kaartjes in een vak. Je hebt er nog ${over}.`; return; }
      const fout = st.items.map((_, x) => x).filter(x => st.plek[x] !== st.items[x][1]); if (!fout.length) return stapGoed();
      fout.forEach(x => { st.plek[x] = null; }); teken2(`[data-kaart="${fout[0]}"]`); mis(`${fout.length} van de ${st.items.length} ${fout.length === 1 ? 'lag' : 'lagen'} verkeerd. ${fout.length === 1 ? 'Dat kaartje ligt' : 'Die kaartjes liggen'} weer op de stapel.`); };
  }
  function renderVraag() {
    KLIKSTAP = null;
    const L = K.levelsVoor(NIV).find(l => l.id === R.level);
    links.innerHTML = `<div class="qhead"><span>${L.titel} · vraag ${R.i + 1} van ${RONDE}</span><span class="tag">${T(Q.tag)}</span>${stipjes()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
      <div class="prompt"><div class="ask">${T(Q.prompt)}</div>${Q.groot ? `<div class="big" style="font-size:clamp(1.2rem,3vw,1.7rem)">${T(Q.groot)}</div>` : ''}</div>`
      + (Q.bron ? `<blockquote class="bronfragment"><p>${T(Q.bron.tekst)}</p><footer class="small">${T(Q.bron.van)}</footer></blockquote>` : '') + steunKnop(Q, R.stand === 'none')
      + Q.stappen.map((st, i) => { if (i > Q.stap) return ''; const klaar = i < Q.stap;
        return `<section class="card step ${klaar ? 'done' : ''}"><h3><span class="num">${i + 1}</span><span>${T(st.vraag)}</span></h3>${klaar ? '' : hint(st.hint)}`
          + (st.soort === 'keuze' ? `<div class="choices">${st.opties.map((t, k) => `<button type="button" class="choice ${klaar && t === st.goed ? 'ok' : ''}" data-k="${k}" ${klaar ? 'disabled' : ''}>${T(t)}</button>`).join('')}</div>`
            : st.soort === 'volgorde' ? volgorde(st, i, klaar)
            : st.soort === 'sorteer' ? sorteer(st, klaar)
            : st.soort === 'klik' && !klaar ? '<p class="klikhier"><b>Klik het antwoord aan in het beeld.</b> Met het toetsenbord: Tab en Enter.</p>'
            : klaar ? `<p><b>${T(antw(st))}</b> ✓</p>` : `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">Jouw antwoord${st.eenheid ? ` (in ${st.eenheid})` : ''}:</label><input id="in${i}" inputmode="decimal" autocomplete="off"><button class="btn">Controleer</button></form>`)
          + `<div class="fb" id="fb${i}" aria-live="polite"></div></section>`; }).join('')
      + `<div id="nextwrap">${Q.stap < Q.stappen.length ? '<button type="button" class="link" id="voor">Doe alles voor</button>' : ''}</div>`;
    $('#stop').onclick = () => { R = Q = null; render(); };
    links.querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
    const st = Q.stappen[Q.stap]; if (!st) return;
    if ($('#opdelen')) $('#opdelen').onclick = () => { R.hints++; deelOp(); };
    if ($('#voorbeeld')) $('#voorbeeld').onclick = () => { if (!Q.bekeken) R.hints++; Q.bekeken = true;
      toonVoorbeeld(Q.voorbeeld, {links, tekst: T, antwoord: antw, beeld: V => { zetBeeld({...vraagBeeld(V), herstart: V.stap === 1}); bijschrift('Voorbeeld', T(V.prompt)); },
        terug: () => { zetBeeld({...vraagBeeld(), herstart: true}); bijschrift(T(Q.groot || Q.tag), T(Q.prompt)); renderVraag(); $('#voorbeeld').focus(); }}); };
    $('#voor').onclick = () => { klapOpen(Q); Q.fout = true; Q.voor = true; while (Q.stap < Q.stappen.length - 1) Q.stap++; stapGoed(); };
    const mis = tekst => { Q.fout = true; Q.mis++;
      if (Q.vol && Q.mis > 1) return deelOp('<b>Nog niet goed.</b> Doe de vraag nu in stappen.');
      const fb = $('#fb' + Q.stap); fb.className = 'fb bad';
      fb.innerHTML = Q.mis > 1 ? `<b>Niet goed.</b> ${T(st.hint || '')} Het antwoord is <b>${T(antw(st))}</b>. ${{keuze: 'Kies dat antwoord om verder te gaan.', volgorde: 'Zet ze zo neer om verder te gaan.', sorteer: 'Leg ze zo neer om verder te gaan.', klik: 'Klik dat aan om verder te gaan.'}[st.soort] || 'Vul dat in om verder te gaan.'}` : `<b>Niet goed.</b> ${tekst} ${T(st.hint || '')} Probeer het nog een keer.`; };
    if (st.soort === 'keuze') links.querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => {
      const t = st.opties[+b.dataset.k]; if (t === st.goed) return stapGoed(); b.classList.add('no'); b.disabled = true; mis(T(st.foutbij?.[t] || '')); });
    else if (st.soort === 'volgorde') {
      const vak = links.querySelector('ol.volgorde:has([data-op])');
      vak.onclick = e => { const b = e.target.closest('button'); if (!b) return; const op = b.dataset.op != null, k = +(op ? b.dataset.op : b.dataset.neer), n = op ? k - 1 : k + 1;
        [st.rij[k], st.rij[n]] = [st.rij[n], st.rij[k]]; const li = [...vak.children]; op ? li[n].before(li[k]) : li[n].after(li[k]);
        [...vak.children].forEach((el, j) => { const [o1, n1] = el.querySelectorAll('button'); o1.dataset.op = n1.dataset.neer = j; o1.disabled = !j; n1.disabled = j === st.rij.length - 1; });
        (b.disabled ? b.parentElement.querySelector('button:not(:disabled)') : b).focus(); };
      links.querySelector('[data-nakijk]').onclick = () => { const mis2 = st.rij.filter((x, k) => x !== k).length; mis2 ? mis(`${mis2} van de ${st.rij.length} staan nog niet goed.`) : stapGoed(); };
    }
    else if (st.soort === 'sorteer') koppelSorteer(st, links.querySelector('.sorteer:has([data-nakijk])'), mis);
    else if (st.soort === 'klik') KLIKSTAP = naam => { if (naam === st.goed) return stapGoed(); if (st.namen[naam]) mis(T(st.foutbij?.[naam] || `Je koos: ${st.namen[naam]}.`)); };
    else $(`[data-f="${Q.stap}"]`).onsubmit = e => { e.preventDefault();
      const tekst = $('#in' + Q.stap).value, x = K.leesGetal(tekst), fb = $('#fb' + Q.stap);
      if (!Number.isFinite(x)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in. Gebruik een komma voor decimalen.'; return; }
      if (K.kloptStap(st, x, NIV)) return stapGoed();
      const f = (st.fouten || []).find(([w]) => Math.abs(x - w) <= .02 * Math.abs(w));
      mis(T(K.puntAanwijzing?.(tekst, st.antwoord) || f?.[1] || '')); };
  }
  function deelOp(melding) {
    klapOpen(Q); zetBeeld(vraagBeeld()); renderVraag();
    if (melding) { const fb = $('#fb' + Q.stap); fb.className = 'fb info'; fb.innerHTML = melding; }
    links.querySelector('.step:not(.done) :is(input, button)')?.focus();
  }
  function stapGoed() {
    Q.stap++; Q.mis = 0; zetBeeld(vraagBeeld());
    if (Q.stap < Q.stappen.length) { renderVraag(); const fb = $('#fb' + (Q.stap - 1)); fb.className = 'fb good'; fb.innerHTML = `<b>Goed!</b> ${T(Q.stappen[Q.stap - 1].goedtekst || '')}`; const v = $('#in' + Q.stap); if (v && matchMedia('(min-width:881px)').matches) v.focus(); return; }
    const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.samen}); schoon ? R.goed++ : R.fout++;
    const melding = pasHulpAan(schoon); renderVraag();
    const fb = $('#fb' + (Q.stappen.length - 1)); fb.className = Q.voor ? 'fb info' : 'fb good'; fb.innerHTML = `<b>${Q.voor ? 'Zo doe je het.' : 'Goed!'}</b> ${T(Q.samen)}`;
    bijschrift('Opgelost', T(Q.samen));
    $('#nextwrap').innerHTML = `${melding}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${R.i === RONDE - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
    $('#verder').onclick = () => { R.i++; if (R.i < RONDE) return nieuweVraag(); R.klaar = true; Q = null; const k = sleutel(R.level), p = PROG[k] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= BEHEERST) p.mastered = true; PROG[k] = p; bewaar('voortgang', PROG); render(); };
    $('#verder').focus(); $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
  }
  function pasHulpAan(schoon) {
    const i = HULPSTAND.indexOf(R.stand);
    if (schoon) { R.reeks++; if (i < 2 && R.reeks >= (R.stand === 'full' ? 2 : 3)) { R.stand = HULPSTAND[i + 1]; R.reeks = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${HULPNAAM[R.stand]}</b>.</div>`; } }
    else { R.reeks = 0; if (i > 0) { R.stand = HULPSTAND[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${HULPNAAM[R.stand]}</b>.</div>`; } }
    return '';
  }
  function renderResultaat() {
    $('#score').textContent = '';
    links.innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
      ${R.goed >= BEHEERST ? '<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>' : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${BEHEERST} van de ${RONDE} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
      <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${T(r.t)}</li>`).join('')}</ul>
      <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
    $('#terug').onclick = () => { R = null; render(); };
  }

  /* ---------- start ---------- */
  if (zoek.has('selftest')) window.__lab = {vraag: () => Q};
  const terug = window.UitlegHulp.hervat(), ti = terug ? stapVan(terug) : -1; if (ti >= 0) { TAB = 'uitleg'; WS = ti; }
  nivKnoppen(); pauzeKnop(); toonTab(); render();
}
