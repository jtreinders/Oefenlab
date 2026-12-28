import { filmvak, film, echt } from '../beweging.js';
import { rots, vervoer, bergen, lagen } from './beeld.js';
import { FOTO, CLIP } from './foto.js';
import { REIS, VERWEERKAART, PLEKKEN, UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP as STAPHULP } from './uitleghulp.js';
import { LENGTE, hoogte, verwering, GESTEENTE, LOSMAKEN, NEERLEGGEN, inWater, gebergte, KORREL, begraven } from './model.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const APP = 'zandkorrel';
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
  $('#bron').innerHTML = f ? `${f.soort || 'Foto'}: ${vraag ? f.maker : `<a href="${f.url}">${f.maker}</a>`} · ${f.lic}` : '';
  $('#grafiek').innerHTML = grafiek; $('#grafiek').hidden = !grafiek;
  $('#caption').innerHTML = vraag ? (f ? 'Kijk goed naar de foto.' : 'Bij deze vraag hoort geen foto.') : `<div class="f">${kop}</div>${onder}`;
}
function speelClip(id) {
  const c = CLIP[id]; nu = null; $('#stage').hidden = false;
  $('#stage').innerHTML = `<video controls muted playsinline ${rustig() ? '' : 'autoplay'} src="clip/${c.f}" aria-label="${c.zie}"></video>`;
  $('#bron').innerHTML = `Animatie: <a href="${c.url}">${c.maker}</a> · ${c.lic} · fragment, zonder geluid`;
  $('#caption').innerHTML = `<div class="f">${c.titel}</div>${c.t}`;
  $('#grafiek').hidden = true;
}

/* ---------- grafieken (svg, met de hand geschaald) ---------- */
const B = 560, H = 200, L = 66, R = 12, T = 12, O = 34;
const vlak = (binnen, x, y, naam) => `<svg viewBox="0 0 ${B} ${H}" role="img" aria-label="${naam}"><line class="as" x1="${L}" y1="${H - O}" x2="${B - R}" y2="${H - O}"/><line class="as" x1="${L}" y1="${T}" x2="${L}" y2="${H - O}"/>${binnen}<text x="${(L + B - R) / 2}" y="${H - 4}" text-anchor="middle">${x}</text><text x="${-(H - O + T) / 2}" y="13" transform="rotate(-90)" text-anchor="middle">${y}</text></svg>`;
const pad = p => 'M' + p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L');
// De bergen krijgen meer ruimte in de grafiek dan de vlakte: x volgt de wortel van de afstand.
const kx = km => L + (B - L - R) * Math.sqrt(km / LENGTE);
const ky = h => H - O - (H - O - T) * h / 3200;
function profiel(stap) {
  const p = []; for (let i = 0; i <= 80; i++) { const km = LENGTE * (i / 80) ** 2; p.push([kx(km), ky(hoogte(km))]); }
  const s = REIS[stap];
  return vlak(`<path class="land" d="${pad([...p, [B - R, H - O], [L, H - O]])}Z"/><path class="lijn" d="${pad(p)}"/>
    ${[0, 20, 150, 450, 800].map(k => `<text class="tik" x="${kx(k)}" y="${H - O + 14}" text-anchor="${k === 0 ? 'start' : k === 800 ? 'end' : 'middle'}">${k}</text>`).join('')}
    ${[1000, 2000, 3000].map(h => `<text class="tik" x="${L - 5}" y="${ky(h) + 4}" text-anchor="end">${nl(h)}</text>`).join('')}
    <circle class="punt" cx="${kx(s.km)}" cy="${ky(hoogte(s.km))}" r="8"/>`, 'afstand vanaf de bergtop (km), begin uitgerekt', 'hoogte (m)', `Hoogtelijn van de rivier. De steen is op ${s.km} km, op ${nl(hoogte(s.km))} meter hoogte.`);
}
// Overzichtsbeeld met een stip op de plek van de steen (2400 x 1000)
const PLEK_IN_BEELD = [[92, 95], [445, 425], [640, 590], [900, 625], [1290, 610], [1790, 605], [1850, 520], [2120, 850]];
const overzicht = stap => `<div class="overzicht"><img src="foto/berg-tot-zee.webp" width="1400" height="583" alt="Doorsnede van hooggebergte links naar zee rechts. De stip staat bij: ${REIS[stap].naam.toLowerCase()}."><span style="left:${PLEK_IN_BEELD[stap][0] / 24}%;top:${PLEK_IN_BEELD[stap][1] / 10}%"></span></div><p class="small">Overzicht gemaakt met AI (ChatGPT), niet op schaal.</p>`;
const lg = Math.log10, hx = d => L + (B - L - R) * (lg(d) + 3) / 6, hy = v => H - O - (H - O - T) * (lg(v) + 1) / 4;
function stroomgrafiek(d, v) {
  const a = LOSMAKEN.map(([x, y]) => [hx(x), hy(y)]), b = NEERLEGGEN.map(([x, y]) => [hx(x), hy(y)]);
  return vlak(`<path class="zone los" d="${pad([[L, T], ...a, [B - R, T]])}Z"/><path class="zone mee" d="${pad([...a, ...[...b].reverse()])}Z"/><path class="zone neer" d="${pad([...b, [B - R, H - O], [L, H - O]])}Z"/>
    <path class="lijn" d="${pad(a)}"/><path class="lijn" d="${pad(b)}"/>
    <text class="zt" x="${hx(.6)}" y="${T + 18}">losmaken en meenemen</text><text class="zt" x="${hx(.0015)}" y="${hy(5)}">blijft zweven</text><text class="zt" x="${hx(6)}" y="${H - O - 14}">blijft liggen</text>
    ${[[.001, 'klei'], [.3, 'zand'], [20, 'grind'], [1000, 'blok']].map(([k, n], i) => `<text class="tik" x="${hx(k)}" y="${H - O + 14}" text-anchor="${i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}">${n}</text>`).join('')}
    ${[.1, 1, 10, 100, 1000].map(k => `<text class="tik" x="${L - 5}" y="${hy(k) + 4}" text-anchor="end">${nl(k, 1)}</text>`).join('')}
    <circle class="punt" cx="${hx(d)}" cy="${hy(v)}" r="8"/>`, 'korrelgrootte, van klein naar groot', 'snelheid (cm/s)', 'Grafiek van korrelgrootte tegen stroomsnelheid met drie gebieden: losmaken en meenemen, blijft zweven en blijft liggen');
}
function berggrafiek(m) {
  const X = t => L + (B - L - R) * t / 400, Y = h => H - O - (H - O - T) * h / 8800, p = [];
  for (let t = 0; t <= 400; t += 5) p.push([X(t), Y(gebergte(t))]);
  return vlak(`<path class="land" d="${pad([...p, [B - R, H - O], [L, H - O]])}Z"/><path class="lijn" d="${pad(p)}"/>
    ${[0, 100, 200, 300, 400].map(k => `<text class="tik" x="${X(k)}" y="${H - O + 14}" text-anchor="${k === 400 ? 'end' : 'middle'}">${k}</text>`).join('')}
    ${[2000, 4000, 6000, 8000].map(h => `<text class="tik" x="${L - 5}" y="${Y(h) + 4}" text-anchor="end">${nl(h)}</text>`).join('')}
    <circle class="punt" cx="${X(m)}" cy="${Y(gebergte(m))}" r="8"/>`, 'miljoen jaar sinds het begin van de botsing', 'hoogte (m)', `Hoogte van het gebergte. Na ${m} miljoen jaar is het ongeveer ${nl(gebergte(m))} meter.`);
}
const balken = r => `<div class="balken">${r.map(([n, v, hoog]) => `<div class="${hoog ? 'top' : ''}"><span>${n}</span><i><b style="width:${v}%"></b></i><em>${v < 10 ? 'bijna niet' : v < 35 ? 'zwak' : v < 65 ? 'matig' : 'sterk'}</em></div>`).join('')}</div>`;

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
const PROEVEN = [['reis', 'Volg één steen'], ['verwering', 'Rots breekt af'], ['stroom', 'Meenemen of laten liggen'], ['gebergte', 'Jong en oud gebergte'], ['steen', 'Van korrel tot steen']];
const V = { proef: 'reis', reis: 0, plek: 'berg', gesteente: 'graniet', temp: -1, neerslag: 1500, planten: false, door: 'water', korrel: -.5, snelheid: 1.5, mln: 40, soort: 'zand', diepte: 0 };
const schuif = (id, label, min, max, stap, tekst) => `<label class="schuif" for="s-${id}"><span>${label}</span><output id="o-${id}">${tekst}</output><input type="range" id="s-${id}" min="${min}" max="${max}" step="${stap}" value="${V[id]}"></label>`;
const seg = (id, opties, label) => `<div class="keuze"><span class="small" id="l-${id}">${label}</span><span class="seg" role="group" aria-labelledby="l-${id}">${opties.map(([k, t]) => `<button type="button" data-${id}="${k}" aria-pressed="${V[id] === k}">${t}</button>`).join('')}</span></div>`;
const info = t => `<details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>${t}</p></div></details>`;
function renderVrij() {
  const i = PROEVEN.findIndex(p => p[0] === V.proef);
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>${info('Kies een proef. Verander iets en kijk wat er gebeurt. Hier is geen score.')}</div>
    <div class="pick"><div class="picklabel">Kies een proef <span>(${PROEVEN.length} proeven)</span></div><div class="pickrow">
      <button type="button" class="btn sec" id="pvor" aria-label="Vorige proef">←</button>
      <select id="pkies" aria-label="Proef">${PROEVEN.map(([k, t]) => `<option value="${k}" ${k === V.proef ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <button type="button" class="btn sec" id="pvol" aria-label="Volgende proef">→</button></div></div>
    <div id="proef"></div></section>
    <section class="card"><h3>Verder onderzoeken</h3><ul class="verder">
      <li><a href="../verdieping/index.html?proef=rivier">Rivier: water, sediment en hoogwater</a></li>
      <li><a href="../verdieping/index.html?proef=gletsjer">Gletsjer: groeien en krimpen</a></li>
      <li><a href="../verdieping/index.html?proef=kust">Kust: zand op reis</a></li>
      <li><a href="../platentektonieklab/index.html">Platentektoniek: hoe een gebergte ontstaat</a></li></ul></section>`;
  const kies = k => { stop(); V.proef = k; renderVrij(); };
  $('#pkies').onchange = e => kies(e.target.value);
  $('#pvor').onclick = () => { kies(PROEVEN[(i + PROEVEN.length - 1) % PROEVEN.length][0]); $('#pvor').focus(); };
  $('#pvol').onclick = () => { kies(PROEVEN[(i + 1) % PROEVEN.length][0]); $('#pvol').focus(); };
  ({ reis: proefReis, verwering: proefVerwering, stroom: proefStroom, gebergte: proefGebergte, steen: proefSteen })[V.proef]();
}
const bij = (id, f) => { $('#s-' + id).oninput = e => { V[id] = +e.target.value; f(); }; };
const knoppen = (id, f) => $$(`#proef [data-${id}]`).forEach(b => b.onclick = () => { V[id] = b.dataset[id]; $$(`#proef [data-${id}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b))); f(); });

function proefReis() {
  $('#proef').innerHTML = `<p>Een steen reist van de bergtop naar de zee. Schuif hem verder. Wat gebeurt er met zijn grootte en vorm?</p>
    ${schuif('reis', 'Plek van de steen', 0, REIS.length - 1, 1, '')}
    <div class="actions"><button type="button" class="btn sec" id="rspeel">▶ Speel de reis af</button></div>
    <table class="telling"><tbody><tr><th scope="row">Plek</th><td id="r1"></td></tr><tr><th scope="row">Wat gebeurt er?</th><td id="r2"></td></tr><tr><th scope="row">De steen is nu</th><td id="r3"></td></tr><tr><th scope="row">Grootte</th><td id="r4"></td></tr></tbody></table>`;
  const f = () => { const s = REIS[V.reis]; $('#o-reis').textContent = `${V.reis + 1} van ${REIS.length}`; $('#s-reis').value = V.reis; $('#s-reis').setAttribute('aria-valuetext', s.naam);
    $('#r1').textContent = s.naam; $('#r2').textContent = s.wat; $('#r3').textContent = s.korrel; $('#r4').textContent = s.maat;
    toon(s.foto, { kop: s.naam, onder: s.t, grafiek: overzicht(V.reis) + profiel(V.reis) }); };
  const knop = aan => { $('#rspeel').textContent = aan ? 'Pauzeren' : '▶ Speel de reis af'; };
  $('#s-reis').oninput = e => { stop(); knop(false); V.reis = +e.target.value; f(); };
  $('#rspeel').onclick = () => { if (!klok && V.reis === REIS.length - 1) { V.reis = 0; f(); }
    knop(speel(() => { V.reis++; f(); return V.reis < REIS.length - 1; }, () => knop(false))); };
  f();
}
function proefVerwering() {
  $('#proef').innerHTML = `<p>Verander het klimaat en het gesteente. Welke verwering is het sterkst?</p>
    ${seg('plek', Object.entries(PLEKKEN).map(([k, p]) => [k, p.naam]), 'Kies een plek')}
    ${schuif('temp', 'Gemiddelde temperatuur', -30, 35, 1, '')}${schuif('neerslag', 'Neerslag per jaar', 0, 3000, 50, '')}
    ${seg('gesteente', Object.entries(GESTEENTE).map(([k, g]) => [k, g.naam]), 'Gesteente')}
    <label class="vink"><input type="checkbox" id="planten" ${V.planten ? 'checked' : ''}> Er groeien planten en bomen</label>
    <div id="uit"></div><div class="fb info" id="grot" aria-live="polite"></div>`;
  const f = () => { const r = verwering(V), k = VERWEERKAART[r.sterkste];
    $('#o-temp').textContent = `${V.temp} °C`; $('#o-neerslag').textContent = `${nl(V.neerslag)} mm`;
    $('#uit').innerHTML = balken(Object.entries(VERWEERKAART).map(([id, x]) => [x.naam, r[id], id === r.sterkste]));
    $('#grot').textContent = V.gesteente === 'kalksteen' ? (r.grot ? 'Hier kan na heel lange tijd een grot ontstaan: kalksteen lost op in regenwater.' : 'Voor een grot is hier te weinig vloeibaar water.') : `In ${GESTEENTE[V.gesteente].naam} ontstaan geen druipsteengrotten: het lost bijna niet op.`;
    const kop = k ? `Het sterkst: ${k.naam.toLowerCase()}` : 'Bijna geen verwering';
    toon('', { kop, onder: `${k ? k.t : 'Zonder vloeibaar water, warmte of planten breekt rots heel langzaam af.'} In het echt duurt dit honderden tot duizenden jaren.`, grafiek: filmvak(`${kop}. ${GESTEENTE[V.gesteente].naam} bij ${V.temp} graden.`, 430) + echt(FOTO[k ? k.foto : 'schillen']) });
    film(t => rots(r, V.gesteente, V.temp, t)); };
  const plekUit = () => { V.plek = ''; $$('#proef [data-plek]').forEach(x => x.setAttribute('aria-pressed', 'false')); };
  knoppen('plek', () => { const p = PLEKKEN[V.plek]; Object.assign(V, { temp: p.temp, neerslag: p.neerslag, planten: p.planten }); $('#s-temp').value = p.temp; $('#s-neerslag').value = p.neerslag; $('#planten').checked = p.planten; f(); });
  bij('temp', () => { plekUit(); f(); }); bij('neerslag', () => { plekUit(); f(); }); knoppen('gesteente', f);
  $('#planten').onchange = e => { V.planten = e.target.checked; plekUit(); f(); };
  f();
}
const korrelNaam = d => d < .002 ? 'klei' : d < .063 ? 'silt (heel fijn)' : d < 2 ? 'zand' : d < 63 ? 'grind' : d < 200 ? 'kei' : 'blok';
const maat = d => d < 1 ? `${nl(d, 3)} mm` : d < 100 ? `${nl(d, d < 10 ? 1 : 0)} mm` : d < 1000 ? `${nl(d / 10)} cm` : '1 meter';
function proefStroom() {
  $('#proef').innerHTML = `<p>Neemt het water, de wind of het ijs deze korrel mee? Voorspel eerst. Verschuif dan.</p>
    ${seg('door', [['water', 'Water'], ['wind', 'Wind'], ['ijs', 'IJs']], 'Vervoer door')}
    ${schuif('korrel', 'Korrel', -3, 3, .1, '')}
    <div id="snel">${schuif('snelheid', 'Snelheid van het water', -1, 2.9, .1, '')}</div>
    <div class="fb info" id="uit" aria-live="polite"></div>`;
  const f = () => { const d = 10 ** V.korrel, v = 10 ** V.snelheid, n = korrelNaam(d), stand = inWater(d, v);
    $('#o-korrel').textContent = `${n}, ${maat(d)}`; $('#o-snelheid').textContent = v < 100 ? `${nl(v, v < 10 ? 1 : 0)} cm/s` : `${nl(v / 100, 1)} m/s`;
    $('#snel').hidden = V.door !== 'water'; let t, foto, kop;
    if (V.door === 'water') { const r = inWater(d, v); foto = r === 'los' ? 'bovenloop' : n === 'zand' ? 'meander' : d > 2 ? 'grind' : 'delta';
      kop = { los: 'Erosie', mee: 'Vervoer', neer: 'Afzetting' }[r];
      t = { los: 'Het water maakt deze korrel los van de bodem en neemt hem mee.', mee: 'Een korrel die al beweegt, blijft meegaan. Een korrel die stilligt, komt niet los.', neer: 'Het water is te langzaam. De korrel zakt en blijft liggen.' }[r];
      if (r !== 'neer' && d < .01) t += ' Klei blijft bijna altijd zweven. Vastgekoekte klei komt juist moeilijk los.';
    } else if (V.door === 'wind') { foto = 'duin'; kop = d < .063 ? 'De wind neemt het ver mee' : d < 2 ? 'De wind laat zand springen' : 'Te zwaar voor de wind';
      t = d < .063 ? 'Heel fijn stof zweeft hoog in de lucht. Zo is de löss in Zuid-Limburg gekomen.' : d < 2 ? 'Droge zandkorrels springen over de grond. Achter planten blijft zand liggen: zo groeit een duin.' : 'Grind en stenen blijven liggen. De wind blaast alleen het zand ertussen weg.';
    } else { foto = 'gletsjer'; kop = 'IJs neemt alles mee'; t = 'IJs vervoert klei, zand én enorme blokken. Smelt het ijs, dan blijft alles door elkaar liggen. IJs sorteert dus niet.'; }
    $('#uit').innerHTML = `<b>${kop}.</b> ${t}`; toon('', { kop, onder: t, grafiek: filmvak(`${kop}. ${t}`, 430) + (V.door === 'water' ? stroomgrafiek(d, v) : '') + echt(FOTO[foto]) }); film(q => vervoer(V.door, d, v, stand, q)); };
  knoppen('door', f); bij('korrel', f); bij('snelheid', f); f();
}
function proefGebergte() {
  $('#proef').innerHTML = `<p>Twee platen botsen en duwen een gebergte omhoog. Schuif door de tijd. Wanneer wint het afbreken?</p>
    ${schuif('mln', 'Tijd sinds de botsing begon', 0, 400, 5, '')}
    <div class="actions">${[[10, 'Begin'], [50, 'Jong gebergte'], [350, 'Oud gebergte']].map(([m, t]) => `<button type="button" class="btn sec" data-m="${m}">${t}</button>`).join('')}</div>
    <div class="fb info" id="uit" aria-live="polite"></div>`;
  const f = () => { const m = V.mln, jong = m <= 120, h = gebergte(m); $('#o-mln').textContent = `${m} miljoen jaar`; $('#s-mln').value = m;
    const t = m < 50 ? 'De platen duwen nog. Het gebergte groeit sneller dan het afslijt.' : jong ? 'De platen duwen niet meer. Vanaf nu slijt het gebergte alleen nog af.' : 'Verwering en erosie hebben de toppen lager en ronder gemaakt.';
    $('#uit').innerHTML = `<b>${jong ? 'Jong' : 'Oud'} gebergte, ongeveer ${nl(Math.round(h / 100) * 100)} meter.</b> ${t}`;
    toon('', { kop: jong ? 'Jong gebergte: spits en hoog' : 'Oud gebergte: rond en lager', onder: jong ? 'De Himalaya begon ongeveer 50 miljoen jaar geleden te groeien. India duwt daar nog steeds tegen Azië.' : 'De Appalachen in Amerika zijn honderden miljoenen jaren oud.', grafiek: filmvak(`Doorsnede van een gebergte van ongeveer ${nl(Math.round(h / 100) * 100)} meter hoog. ${t}`, 430) + berggrafiek(m) + echt(FOTO[jong ? 'top' : 'oud']) }); film(q => bergen(m, h, q)); };
  bij('mln', f); $$('#proef [data-m]').forEach(b => b.onclick = () => { V.mln = +b.dataset.m; f(); }); f();
}
function proefSteen() {
  $('#proef').innerHTML = `<p>Bedek een laag met steeds meer nieuwe lagen. Hoeveel ruimte blijft er tussen de korrels over?</p>
    ${seg('soort', Object.entries(KORREL).map(([k, x]) => [k, x.naam]), 'Kies het materiaal')}
    ${schuif('diepte', 'Dikte van de lagen erboven', 0, 5000, 100, '')}
    <div id="porie"></div><div class="fb info" id="uit" aria-live="polite"></div>`;
  const los = { grind: 'grind', zand: 'zand', klei: 'klei', schelpen: 'fossielen' }, vast = { grind: 'conglomeraat', zand: 'zandsteen', klei: 'schalie', schelpen: 'fossielen' };
  const f = () => { const k = KORREL[V.soort], r = begraven(V.soort, V.diepte); $('#o-diepte').textContent = `${nl(V.diepte)} meter`;
    $('#porie').innerHTML = `<div class="porie" role="img" aria-label="${r.porie} procent ruimte tussen de korrels"><b style="width:${100 - r.porie}%">${V.soort === 'schelpen' ? 'kalk' : 'korrels'} ${100 - r.porie}%</b><span>ruimte ${r.porie}%</span></div>`;
    const t = { los: `Los materiaal: ${k.naam}. Er zit veel water tussen.`, samengedrukt: 'Het gewicht drukt de korrels dichter op elkaar. Water wordt eruit geperst.', steen: `De korrels zijn aan elkaar gekit. Dit is nu <b>${k.steen}</b>, een sedimentgesteente.` }[r.fase];
    $('#uit').innerHTML = t; const foto = r.fase === 'steen' ? vast[V.soort] : los[V.soort]; toon('', { kop: r.fase === 'steen' ? k.steen[0].toUpperCase() + k.steen.slice(1) : k.naam[0].toUpperCase() + k.naam.slice(1), onder: `${t} Dit duurt miljoenen jaren.`, grafiek: filmvak(`Doorsnede van een laag ${k.naam} onder ${nl(V.diepte)} meter andere lagen. ${r.porie} procent is ruimte.`, 430) + echt(FOTO[foto]) }); film(q => lagen(V.soort, V.diepte, r, q)); };
  knoppen('soort', f); bij('diepte', f); f();
}

/* ---------- Uitleg ---------- */
let W = 0;
function renderUitleg() {
  const w = UITLEG[W], n = UITLEG.length;
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${n}<span class="wdots">${UITLEG.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" ${i === W ? 'aria-current="step"' : ''} class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3>${[].concat(w.p).map(p => `<p>${p}</p>`).join('')}</div>
    ${window.UitlegHulp.html(w.id, STAPHULP, { titel: w.t, laatste: W === n - 1 })}
    ${w.clip ? `<div class="actions"><button type="button" class="btn sec" id="wclip">▶ ${CLIP[w.clip].knop}</button></div>` : ''}
    ${w.foto2 ? `<div class="actions"><button type="button" class="btn sec" id="w2">Bekijk ook: ${w.foto2naam}</button></div>` : ''}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === n - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${klok ? 'Pauzeren' : '▶ Speel alles af'}</button></div></section>
    <section class="card"><h2>Samengevat</h2><div class="decide"><div class="a"><b>Afbreken</b><br>verwering · massabeweging · erosie</div><div class="b"><b>Opbouwen</b><br>afzetting · nieuw gesteente · omhoog duwen</div></div></section>`;
  toon(w.foto, { kop: w.t, onder: FOTO[w.foto].zie });
  const ga = i => { W = i; renderUitleg(); };
  window.UitlegHulp.koppel({ gaNaar: id => { stop(); ga(Math.max(0, UITLEG.findIndex(u => u.id === id))); } });
  $('#wvor').onclick = () => { stop(); ga(W - 1); ($('#wvor:not(:disabled)') || $('#wvol')).focus(); };
  $('#wvol').onclick = () => { stop(); ga(W + 1); ($('#wvol:not(:disabled)') || $('#wvor')).focus(); };
  $$('[data-w]').forEach(b => b.onclick = () => { stop(); ga(+b.dataset.w); });
  if (w.clip) $('#wclip').onclick = () => { stop(); $('#wspeel').textContent = '▶ Speel alles af'; speelClip(w.clip); $('#stage video').onended = () => window.OefenlabAfspeel?.klaar('#wclip'); };
  if (w.foto2) $('#w2').onclick = () => { stop(); $('#wspeel').textContent = '▶ Speel alles af'; toon(w.foto2, { kop: w.foto2naam, onder: FOTO[w.foto2].zie }); };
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
  toon('top', { kop: 'Kies een onderdeel', onder: 'Bij veel vragen hoort een echte foto. Kijk daar eerst goed naar.' });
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
  toon('top', { kop: Rn.L.titel, onder: goed ? 'Dit onderdeel is klaar.' : 'Kijk de vragen met een kruisje nog eens na.' });
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${Rn.goed}</b>in één keer goed</div><div><b>${Rn.fout}</b>met een fout</div><div><b>${Rn.hints}</b>hints</div></div>
    <div class="fb ${goed ? 'good' : 'bad'}">${goed ? '<b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.' : `<b>Nog niet gehaald.</b> Je hebt ${GENOEG} van de ${RONDE} vragen in één keer goed nodig.`}</div>
    <ul class="reslist">${Rn.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${r.t}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terugpad">Naar het leerpad</button><button class="btn sec" id="nogeens">Nog een keer</button></div></section>`;
  $('#terugpad').onclick = () => { Rn = null; render(); }; $('#nogeens').onclick = () => start(ONDERDELEN.indexOf(Rn.L)); $('#terugpad').focus();
}

/* ---------- bronnen in het docentblok, en starten ---------- */
$('#beeldbronnen').innerHTML = [...Object.values(FOTO), ...Object.values(CLIP)].map(f => `<li>${f.titel}: <a href="${f.url}">${f.maker}</a>, ${f.lic}</li>`).join('');
const vraagTab = new URLSearchParams(location.search).get('tab') || location.hash.slice(1);
const verderBij = UITLEG.findIndex(u => u.id === window.UitlegHulp.hervat()); // terug van een link in de hulp
if (verderBij >= 0) { W = verderBij; kiesTab('uitleg'); } else kiesTab({ uitleg: 'uitleg', oefen: 'oefen', oefenen: 'oefen' }[vraagTab] || 'vrij');
