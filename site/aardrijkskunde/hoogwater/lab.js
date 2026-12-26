import { FOTO } from './foto.js';
import { filmvak, film, klok as filmtijd, echt, legenda } from '../beweging.js';
import { helling, kaart, uurNu } from './beeld.js';
import { MAATREGELEN, TOEN, WIJK, UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP as STAPHULP } from './uitleghulp.js';
import { bui, LAND, RUIMTE, DUUR } from './model.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const APP = 'hoogwater';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const hussel = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nl = (x, d = 0) => x.toLocaleString('nl-NL', { maximumFractionDigits: d });
const rustig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- het beeld: een echte foto, met eventueel een grafiek eronder ---------- */
let nu = null;
function toon(sleutel, { vraag = false, onder = '', kop = '', grafiek = '' } = {}) {
  const f = FOTO[sleutel], stage = $('#stage');
  if (f && nu !== sleutel) {
    stage.innerHTML = '<img id="foto" width="960" height="640" alt="">';
    $('#foto').src = 'foto/' + f.f;
    nu = sleutel;
  }
  stage.hidden = !f; if (!f) nu = null; $('.viewer-card').hidden = !f && !grafiek;
  if (f) $('#foto').alt = f.zie;
  $('#bron').innerHTML = f ? `${f.soort}: ${vraag ? f.maker : `<a href="${f.url}">${f.maker}</a>`} · ${f.lic}` : '';
  $('#grafiek').innerHTML = grafiek; $('#grafiek').hidden = !grafiek;
  $('#caption').innerHTML = vraag ? (f ? 'Kijk goed naar de foto.' : 'Bij deze vraag hoort geen foto.') : `<div class="f">${kop}</div>${onder}`;
}
/* ---------- grafieken (svg, met de hand geschaald) ---------- */
const B = 560, H = 200, L = 66, R = 12, T = 12, O = 34;
const vlak = (binnen, x, y, naam) => `<svg viewBox="0 0 ${B} ${H}" role="img" aria-label="${naam}"><line class="as" x1="${L}" y1="${H - O}" x2="${B - R}" y2="${H - O}"/><line class="as" x1="${L}" y1="${T}" x2="${L}" y2="${H - O}"/>${binnen}<text x="${(L + B - R) / 2}" y="${H - 4}" text-anchor="middle">${x}</text><text x="${-(H - O + T) / 2}" y="13" transform="rotate(-90)" text-anchor="middle">${y}</text></svg>`;
const pad = p => 'M' + p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L');
const KLEUR = { bos: '#17703f', akker: '#8a5a00', stad: '#b3261e' };
// lijnen: [{ reeks, kleur, stippel, naam }], grens: afvoer die nog past
function afvoergrafiek(lijnen, grens, naam, grenstekst = 'tot hier past het') {
  const top = Math.max(grens * 1.35, ...lijnen.flatMap(l => l.reeks)) * 1.08;
  const X = t => L + (B - L - R) * t / DUUR, Y = v => H - O - (H - O - T) * v / top;
  const stap = [10, 20, 50, 100, 200].find(s => top / s <= 5) || 200, tik = []; for (let v = 0; v <= top; v += stap) tik.push(v);
  return vlak(`<line class="nulijn" data-x0="${X(0)}" data-x1="${X(DUUR)}" y1="${T}" y2="${H - O}" stroke="#111" stroke-width="2" stroke-dasharray="4 3"/><rect class="regen" x="${X(0)}" y="${T}" width="${X(6) - X(0)}" height="${H - O - T}"/><text class="tik" x="${X(6) + 4}" y="${T + 10}">regen</text>
    ${lijnen.map(l => `<path fill="none" stroke="${l.kleur}" stroke-width="3" ${l.stippel ? 'stroke-dasharray="7 5"' : ''} d="${pad(l.reeks.map((v, i) => [X(i / 4), Y(v)]))}"/>`).join('')}
    <line class="grens" x1="${L}" x2="${B - R}" y1="${Y(grens)}" y2="${Y(grens)}"/><text class="zt" x="${B - R}" y="${Y(grens) - 5}" text-anchor="end">${grenstekst}</text>
    ${tik.map(v => `<text class="tik" x="${L - 5}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
    ${[0, 24, 48, 72].map((k, i) => `<text class="tik" x="${X(k)}" y="${H - O + 14}" text-anchor="${i === 3 ? 'end' : 'middle'}">${k}</text>`).join('')}`, 'uren sinds het begin van de bui', 'afvoer (m³ per s)', naam)
    + `<p class="sleutel">${lijnen.map(l => `<span><i style="border-top:3px ${l.stippel ? 'dashed' : 'solid'} ${l.kleur}"></i>${l.naam}</span>`).join('')}</p>`;
}

// loopt met de film mee door de grafiek
function nulijn(uur) { const n = $('.nulijn'); if (!n) return; n.style.display = uur === null ? 'none' : ''; const x = +n.dataset.x0 + (n.dataset.x1 - n.dataset.x0) * (uur || 0) / DUUR; n.setAttribute('x1', x); n.setAttribute('x2', x); }

/* ---------- tabbladen ---------- */
let TAB = 'vrij', Rn = null, Q = null;
const TABS = ['vrij', 'uitleg', 'oefen'];
function kiesTab(t) { stop(); TAB = t; $$('nav.tabs button').forEach(x => { const aan = x.dataset.tab === t; x.setAttribute('aria-selected', String(aan)); x.tabIndex = aan ? 0 : -1; }); render(); }
$$('nav.tabs button').forEach(b => { b.onclick = () => kiesTab(b.dataset.tab);
  b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); kiesTab(TABS[(TABS.indexOf(TAB) + d + 3) % 3]); $(`nav.tabs [data-tab="${TAB}"]`).focus(); }; });
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  $('#left').setAttribute('aria-label', { vrij: 'Vrij proberen', uitleg: 'Uitleg', oefen: 'Oefenen' }[TAB]);
  ({ vrij: renderVrij, uitleg: renderUitleg, oefen: renderOefen })[TAB]();
}

/* ---------- automatisch afspelen (reis en uitleg) ---------- */
let klok = null;
function stop() { clearInterval(klok); klok = null; }
function speel(verder, klaar) { if (klok) { stop(); return false; } klok = setInterval(() => { if (!verder()) { stop(); klaar(); } }, 5000); return true; }

/* ---------- Vrij proberen ---------- */
const PROEVEN = [['bui', 'Laat het regenen'], ['maat', 'Bescherm de stad'], ['toen', 'Toen en nu'], ['wijk', 'Water in de wijk']];
const V = { proef: 'bui', land: 'akker', mm: 60, nat: false, voorspel: '', eerder: {}, m: {}, mm2: 70, toen: 'reevediep', jaar: 'voor', wijk: 0 };
const schuif = (id, label, min, max, stap) => `<label class="schuif" for="s-${id}"><span>${label}</span><output id="o-${id}"></output><input type="range" id="s-${id}" min="${min}" max="${max}" step="${stap}" value="${V[id]}"></label>`;
const seg = (id, opties, label) => `<div class="keuze"><span class="small" id="l-${id}">${label}</span><span class="seg" role="group" aria-labelledby="l-${id}">${opties.map(([k, t]) => `<button type="button" data-${id}="${k}" aria-pressed="${String(V[id]) === String(k)}">${t}</button>`).join('')}</span></div>`;
const info = t => `<details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>${t}</p></div></details>`;
const druk = (id, f) => $$(`#proef [data-${id}]`).forEach(b => b.onclick = () => { V[id] = b.dataset[id]; $$(`#proef [data-${id}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b))); f(); });
function renderVrij() {
  const i = PROEVEN.findIndex(p => p[0] === V.proef);
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>${info('Kies een proef. Voorspel eerst en kijk dan of het klopt. Hier is geen score.')}</div>
    <div class="pick"><div class="picklabel">Kies een proef <span>(${PROEVEN.length} proeven)</span></div><div class="pickrow">
      <button type="button" class="btn sec" id="pvor" aria-label="Vorige proef">←</button>
      <select id="pkies" aria-label="Proef">${PROEVEN.map(([k, t]) => `<option value="${k}" ${k === V.proef ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <button type="button" class="btn sec" id="pvol" aria-label="Volgende proef">→</button></div></div>
    <div id="proef"></div></section>
    <section class="card"><h3>Verder onderzoeken</h3><ul class="verder">
      <li><a href="../waterbouwlab/index.html">Sluizen, dijken en polders</a></li>
      <li><a href="../verdieping/index.html?proef=rivier">Rivier: water en sediment</a></li>
      <li><a href="../weerlab/index.html">Weer en klimaat: waar komt de regen vandaan?</a></li></ul></section>`;
  const kies = k => { V.proef = k; renderVrij(); };
  $('#pkies').onchange = e => { kies(e.target.value); $('#pkies').focus(); };
  $('#pvor').onclick = () => { kies(PROEVEN[(i + PROEVEN.length - 1) % PROEVEN.length][0]); $('#pvor').focus(); };
  $('#pvol').onclick = () => { kies(PROEVEN[(i + 1) % PROEVEN.length][0]); $('#pvol').focus(); };
  ({ bui: proefBui, maat: proefMaat, toen: proefToen, wijk: proefWijk })[V.proef]();
}
const klasse = p => p < 30 ? 'laag' : p < 90 ? 'midden' : 'hoog';
function proefBui() {
  $('#proef').innerHTML = `<p>Er valt zes uur lang regen op een gebied van 100 km². Hoe hoog wordt de piek in de rivier?</p>
    ${seg('land', Object.entries(LAND).map(([k, l]) => [k, l.naam]), 'Wat ligt er in het gebied?')}
    ${schuif('mm', 'Regen in zes uur', 20, 120, 10)}
    <label class="vink"><input type="checkbox" id="nat" ${V.nat ? 'checked' : ''}> De bodem is al nat</label>
    ${seg('voorspel', [['laag', 'onder 30'], ['midden', '30 tot 90'], ['hoog', '90 of meer']], 'Voorspel de piek (m³ per seconde)')}
    <div class="actions"><button type="button" class="btn" id="regen">Laat het regenen</button><button type="button" class="btn sec" id="wis">Lijnen wissen</button></div>
    <div class="fb info" id="uit" aria-live="polite">Kies eerst je voorspelling. Laat het dan regenen.</div>`;
  const lijnen = () => Object.values(V.eerder);
  let R = null, t0 = 0;
  const teken = (kop, t) => { toon('', { kop, onder: `${t} Drie dagen duren hier twaalf seconden.`, grafiek: `${filmvak(`Een helling met ${LAND[V.land].naam} en een rivier. ${t}`, 430)}${legenda([['#1f6f8b', 'stroomt over de grond naar de rivier'], ['#7a3f98', 'zakt de bodem in']])}${lijnen().length ? afvoergrafiek(lijnen(), RUIMTE.stad, `Afvoergrafiek. ${lijnen().map(l => `${l.naam}: piek ${nl(Math.max(...l.reeks))}`).join('; ')} kubieke meter per seconde.`) : ''}${echt(FOTO[V.land])}` });
    film(t => { const u = R ? uurNu(t, t0) : null; nulijn(u); return helling(V.land, V.mm, V.nat, R, u, t); }); };
  const klaar = () => { R = null; $('#o-mm').textContent = `${V.mm} mm`; $('#uit').className = 'fb info'; $('#uit').textContent = V.voorspel ? 'Laat het nu regenen.' : 'Kies eerst je voorspelling. Laat het dan regenen.'; teken('Voor de bui', { bos: 'Bos: de bodem is los.', akker: 'Akkers: een deel van de bodem is kaal.', stad: 'Stad: bijna overal ligt steen.' }[V.land]); };
  const reset = () => { V.voorspel = ''; $$('#proef [data-voorspel]').forEach(x => x.setAttribute('aria-pressed', 'false')); klaar(); };
  druk('land', reset); druk('voorspel', klaar);
  $('#s-mm').oninput = e => { V.mm = +e.target.value; reset(); }; $('#nat').onchange = e => { V.nat = e.target.checked; reset(); };
  $('#wis').onclick = () => { V.eerder = {}; reset(); };
  $('#regen').onclick = () => {
    if (!V.voorspel) { $('#uit').className = 'fb hint'; $('#uit').textContent = 'Kies eerst een voorspelling.'; return; }
    const r = R = bui(V), goed = klasse(r.piek) === V.voorspel;
    delete V.eerder[V.land]; V.eerder[V.land] = { reeks: r.stad, kleur: KLEUR[V.land], stippel: V.land === 'akker', naam: `${LAND[V.land].naam}, ${V.mm} mm${V.nat ? ', natte bodem' : ''}` };
    t0 = filmtijd();
    const t = `De piek is ongeveer ${nl(r.piek)} m³ per seconde, ${nl(r.uurPiek, 0)} uur na het begin. ${r.natStad > 0 ? 'Dat past niet: de rivier overstroomt.' : 'Dat past nog in de rivier.'}`;
    $('#uit').className = 'fb info'; $('#uit').innerHTML = `<b>${goed ? 'Je voorspelling klopt.' : 'Je voorspelling klopt niet.'}</b> ${t} Kies nu een ander gebied en vergelijk de lijnen.`; teken('Na de bui', t); };
  klaar();
}
function proefMaat() {
  $('#proef').innerHTML = `<p>De rivier stroomt eerst langs een stad en daarna langs een dorp. Kies maatregelen. Let op: wat merkt het dorp?</p>
    ${schuif('mm2', 'Regen in zes uur, op natte akkers', 30, 120, 10)}
    <fieldset class="maat"><legend class="small">Maatregelen</legend>${Object.entries(MAATREGELEN).map(([k, m]) => `<label class="vink"><input type="checkbox" data-m="${k}" ${V.m[k] ? 'checked' : ''}><span><b>${m.naam}.</b> ${m.wat}</span></label>`).join('')}</fieldset>
    <table class="telling"><thead><tr><th>Piek (m³ per s)</th><th>zonder</th><th>met</th><th>overstroming?</th></tr></thead><tbody><tr><th scope="row">stad</th><td id="a1"></td><td id="a2"></td><td id="a3"></td></tr><tr><th scope="row">dorp</th><td id="b1"></td><td id="b2"></td><td id="b3"></td></tr></tbody></table>
    <div class="fb info" id="uit" aria-live="polite"></div>`;
  const f = () => { const o = { land: 'akker', mm: V.mm2, nat: true }, r0 = bui(o), r = bui({ ...o, ...V.m }), iets = Object.values(V.m).some(Boolean);
    $('#o-mm2').textContent = `${V.mm2} mm`; const zet = (i, x) => { $(i).textContent = x; };
    zet('#a1', nl(r0.piek)); zet('#a2', nl(r.piek)); zet('#a3', r.natStad > 0 ? 'ja' : 'nee'); zet('#b1', nl(r0.piekDorp)); zet('#b2', nl(r.piekDorp)); zet('#b3', r.natDorp > 0 ? 'ja' : 'nee');
    const d = r.piekDorp - r0.piekDorp;
    const t = !iets ? 'Zonder maatregelen vangt de stad het water op. Daardoor komt er minder in het dorp.' : r.natStad > 0 && r.natDorp > 0 ? 'Stad en dorp overstromen allebei. Kies een extra maatregel.' : r.natDorp > 0 ? 'De stad blijft droog, maar het dorp krijgt het water.' : r.natStad > 0 ? 'Het dorp blijft droog. De stad overstroomt nog.' : 'Stad en dorp blijven allebei droog.';
    const e = !iets || Math.abs(d) < 1 ? '' : d > 0 ? ' De piek bij het dorp is hoger dan zonder maatregelen.' : ' De piek bij het dorp is lager dan zonder maatregelen.';
    $('#uit').textContent = t + e;
    const u0 = filmtijd(), foto = V.m.dijk ? 'dijk' : V.m.ruimte ? 'nij25' : V.m.bergen ? 'uiterwaard' : V.m.vasthouden ? 'bos' : 'valkenburg';
    toon('', { kop: 'De golf bij het dorp', onder: `${t}${e} Drie dagen duren hier twaalf seconden.`, grafiek: filmvak(`De rivier van boven, eerst langs de stad en dan langs het dorp. ${t}`) + afvoergrafiek([{ reeks: r0.dorp, kleur: '#6b6250', stippel: true, naam: 'dorp, zonder maatregelen' }, { reeks: r.dorp, kleur: '#7a5a12', naam: 'dorp, met jouw keuze' }], RUIMTE.dorp, `Afvoer bij het dorp: piek ${nl(r0.piekDorp)} zonder en ${nl(r.piekDorp)} met maatregelen.`, 'tot hier past het bij het dorp') + echt(FOTO[foto]) });
    film(t => { const u = uurNu(t, u0); nulijn(u); return kaart(V.m, r, u, t); }); };
  $('#s-mm2').oninput = e => { V.mm2 = +e.target.value; f(); }; $$('#proef [data-m]').forEach(c => c.onchange = () => { V.m[c.dataset.m] = c.checked; f(); }); f();
}
function proefToen() {
  $('#proef').innerHTML = `<p>Bekijk dezelfde plek in twee jaren. Wat hebben mensen veranderd?</p>
    ${seg('toen', TOEN.map(x => [x.id, x.naam]), 'Kies een plek')}${seg('jaar', [['voor', '2016'], ['na', '2025']], 'Jaar van de luchtfoto')}
    <p class="hand" id="kijk"></p><details class="uitklap" id="wat"><summary>Wat is hier gebeurd?</summary><p id="watt"></p></details>`;
  const f = () => { const x = TOEN.find(y => y.id === V.toen); $('#kijk').textContent = x.kijk; $('#watt').textContent = x.t; toon(x[V.jaar], { kop: `${x.naam}, ${V.jaar === 'voor' ? '2016' : '2025'}`, onder: FOTO[x[V.jaar]].zie }); };
  druk('toen', () => { $('#wat').open = false; f(); }); druk('jaar', f); f();
}
function proefWijk() {
  $('#proef').innerHTML = `<p>Kies een foto. Waar blijft de regen?</p>${seg('wijk', WIJK.map((w, i) => [i, w.naam]), 'Kies een plek')}<div class="fb info" id="uit" aria-live="polite"></div>`;
  const f = () => { const w = WIJK[V.wijk]; $('#uit').innerHTML = w.t; toon(w.foto, { kop: w.naam, onder: FOTO[w.foto].zie }); }; druk('wijk', f); f();
}

/* ---------- Uitleg ---------- */
let W = 0;
function uitlegGrafiek(g) {
  if (!g) return '';
  if (g[0] === 'dijk') { const o = { mm: 70, nat: true }, a = bui(o), b = bui({ ...o, dijk: true }); return afvoergrafiek([{ reeks: a.dorp, kleur: '#6b6250', stippel: true, naam: 'dorp, gewone dijk' }, { reeks: b.dorp, kleur: '#7a5a12', naam: 'dorp, hogere dijk bij de stad' }], RUIMTE.dorp, `Afvoer bij het dorp: piek ${nl(a.piekDorp)} met een gewone dijk en ${nl(b.piekDorp)} met een hogere dijk bij de stad.`); }
  const l = g.map(k => ({ reeks: bui({ land: k, mm: 60 }).stad, kleur: KLEUR[k], naam: `${LAND[k].naam}, 60 mm regen` }));
  return afvoergrafiek(l, RUIMTE.stad, l.map(x => `${x.naam}: piek ${nl(Math.max(...x.reeks))} kubieke meter per seconde`).join('; '));
}
function renderUitleg() {
  const w = UITLEG[W], n = UITLEG.length;
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${n}<span class="wdots">${UITLEG.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" ${i === W ? 'aria-current="step"' : ''} class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3>${[].concat(w.p).map(p => `<p>${p}</p>`).join('')}</div>
    ${window.UitlegHulp.html(w.id, STAPHULP, { titel: w.t, laatste: W === n - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === n - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${klok ? 'Pauzeren' : '▶ Speel alles af'}</button></div></section>
    <section class="card"><h2>Samengevat</h2><div class="decide"><div class="a"><b>Piek lager maken</b><br>vasthouden · bergen</div><div class="b"><b>Meer water doorlaten</b><br>ruimte voor de rivier · hogere dijk</div></div></section>`;
  toon(w.foto, { kop: w.t, onder: FOTO[w.foto].zie, grafiek: uitlegGrafiek(w.grafiek) });
  const ga = i => { W = i; renderUitleg(); };
  window.UitlegHulp.koppel({ gaNaar: id => { stop(); ga(Math.max(0, UITLEG.findIndex(u => u.id === id))); } });
  $('#wvor').onclick = () => { stop(); ga(W - 1); ($('#wvor:not(:disabled)') || $('#wvol')).focus(); };
  $('#wvol').onclick = () => { stop(); ga(W + 1); ($('#wvol:not(:disabled)') || $('#wvor')).focus(); };
  $$('[data-w]').forEach(b => b.onclick = () => { stop(); ga(+b.dataset.w); });
  $('#wspeel').onclick = () => { if (!klok && W === n - 1) W = 0; speel(() => { W++; renderUitleg(); return W < n - 1; }, renderUitleg); renderUitleg(); $('#wspeel').focus(); };
}
document.addEventListener('click', e => { if (klok && TAB === 'uitleg' && e.target.closest('.uh-knop')) { stop(); $('#wspeel').textContent = '▶ Speel alles af'; } });
document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav,video')) return;
  if (e.key === 'ArrowRight' && W < UITLEG.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click(); });

/* ---------- Oefenen ---------- */
const RONDE = 6, GENOEG = 5, HULP = ['veel', 'minder', 'geen'], HNAAM = { veel: 'Met hulp', minder: 'Minder hulp', geen: 'Zelfstandig' };
let PROG = lees('voortgang', {});
function renderOefen() {
  if (Rn?.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = ONDERDELEN.find(l => !PROG[l.id]?.mastered) || ONDERDELEN.at(-1);
  toon('normaal', { kop: 'Kies een onderdeel', onder: 'Bij veel vragen hoort een echte foto. Kijk daar eerst goed naar.' });
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2><p>Je begint met veel hulp. Gaat het goed, dan krijg je minder hulp.</p>
    <ol class="path">${ONDERDELEN.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : i + 1}</span><div class="lvtxt"><strong>${l.titel}</strong><span class="small">${l.wat}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${i}" aria-label="Start ${l.titel}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${RONDE}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Vijf van de zes vragen in één keer goed is beheerst. Je voortgang blijft bewaard in deze browser.</p></section>`;
  $$('[data-start]').forEach(b => b.onclick = () => start(+b.dataset.start));
}
function start(i) {
  const L = ONDERDELEN[i], pot = L.id === 'mix' ? [...hussel(L.vragen), ...hussel(ONDERDELEN.filter(x => x !== L).flatMap(x => x.vragen))] : hussel(L.vragen);
  Rn = { L, i: 0, goed: 0, fout: 0, hints: 0, hulp: 'veel', reeks: 0, res: [], vragen: hussel(pot.slice(0, RONDE)) }; volgende();
}
function volgende() { const v = Rn.vragen[Rn.i]; Q = { v, opties: hussel(v.opties), fout: false, klaar: false }; render(); scrollTo(0, 0); $('.ask').focus({ preventScroll: true }); }
function renderVraag() {
  const { v } = Q, h = HULP.indexOf(Rn.hulp);
  toon(v.foto, { vraag: true });
  $('#left').innerHTML = `<div class="qhead"><span>${Rn.L.titel} · vraag ${Rn.i + 1} van ${RONDE}</span><span class="sup">${[0, 1, 2].map(k => `<i class="${k <= 2 - h ? 'on' : ''}"></i>`).join('')} ${HNAAM[Rn.hulp]}</span><span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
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
    $('#verderwrap').innerHTML = `${hulpaanpassing(!Q.fout)}<div class="actions"><button class="btn" id="verder">${Rn.i === RONDE - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
    $('#score').textContent = `${Rn.goed} van ${Rn.i + 1} in één keer goed`;
    $('#verder').onclick = () => { Rn.i++; if (Rn.i < RONDE) return volgende(); Rn.klaar = true; Q = null;
      const p = PROG[Rn.L.id] || {}; p.best = Math.max(p.best || 0, Rn.goed); if (Rn.goed >= GENOEG) p.mastered = true; PROG[Rn.L.id] = p; bewaar('voortgang', PROG); render(); };
    $('#verder').focus();
  });
}
function hulpaanpassing(schoon) {
  const i = HULP.indexOf(Rn.hulp);
  if (schoon) { if (++Rn.reeks >= 2 && i < 2) { Rn.hulp = HULP[i + 1]; Rn.reeks = 0; return `<div class="fb info">Goed bezig. Bij de volgende vraag: <b>${HNAAM[Rn.hulp].toLowerCase()}</b>.</div>`; } }
  else { Rn.reeks = 0; if (i > 0) { Rn.hulp = HULP[i - 1]; return '<div class="fb info">Bij de volgende vraag krijg je weer meer hulp.</div>'; } }
  return '';
}
function renderResultaat() {
  $('#score').textContent = ''; const goed = Rn.goed >= GENOEG;
  toon('normaal', { kop: Rn.L.titel, onder: goed ? 'Dit onderdeel is klaar.' : 'Kijk de vragen met een kruisje nog eens na.' });
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${Rn.goed}</b>in één keer goed</div><div><b>${Rn.fout}</b>met een fout</div><div><b>${Rn.hints}</b>hints</div></div>
    <div class="fb ${goed ? 'good' : 'bad'}">${goed ? '<b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.' : `<b>Nog niet gehaald.</b> Je hebt ${GENOEG} van de ${RONDE} vragen in één keer goed nodig.`}</div>
    <ul class="reslist">${Rn.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${r.t}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terugpad">Naar het leerpad</button><button class="btn sec" id="nogeens">Nog een keer</button></div></section>`;
  $('#terugpad').onclick = () => { Rn = null; render(); }; $('#nogeens').onclick = () => start(ONDERDELEN.indexOf(Rn.L)); $('#terugpad').focus();
}

/* ---------- bronnen in het docentblok, en starten ---------- */
$('#beeldbronnen').innerHTML = Object.values(FOTO).map(f => `<li>${f.titel}: <a href="${f.url}">${f.maker}</a>, ${f.lic}</li>`).join('');
const vraagTab = new URLSearchParams(location.search).get('tab') || location.hash.slice(1);
const verderBij = UITLEG.findIndex(u => u.id === window.UitlegHulp.hervat()); // terug van een link in de hulp
if (verderBij >= 0) { W = verderBij; kiesTab('uitleg'); } else kiesTab({ uitleg: 'uitleg', oefen: 'oefen', oefenen: 'oefen' }[vraagTab] || 'vrij');
