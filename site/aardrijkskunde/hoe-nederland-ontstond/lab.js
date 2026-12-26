import { LETTERS, KLEUR, RASTER, OPP } from './kaartdata.js';
import { TIJD, LAND, VOLG, PLEKKEN, UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP as STAPHULP } from './uitleghulp.js';
import { filmvak, film, legenda } from '../beweging.js';
import { veen } from './veen.js';
import { stuwwal } from './stuwwal.js';
import { FOTO } from './foto.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const APP = 'nederlandontstond';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const hussel = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nl = x => x.toLocaleString('nl-NL');
const hoofd = t => t[0].toUpperCase() + t.slice(1);

/* ---------- kaartgegevens ---------- */
const KB = 138, KH = 160;
// In de oude kaarten lijkt een klein deel van de löss op de kleur van bedijkte klei. Dijken waren er toen nog niet.
const echt = (k, land) => land === 'bedijkt' && k < 9 ? 'loss' : land;
const ROOSTER = RASTER.map((r, k) => { const uit = []; for (const [, c, n] of r.matchAll(/([a-z])(\d*)/g)) { const l = echt(k, LETTERS[c.charCodeAt(0) - 97]); for (let i = 0; i < (+n || 1); i++) uit.push(l); } return uit; });
const opp = (k, l) => l === 'bedijkt' && k < 9 ? 0 : OPP[k][l] || 0;

/* ---------- het beeld ---------- */
const KAARTBRON = 'Kaart: <a href="https://www.cultureelerfgoed.nl/onderwerpen/b/bronnen-en-kaarten/overzicht/paleogeografische-kaarten">Rijksdienst voor het Cultureel Erfgoed</a> · CC BY 4.0';
const bronVan = b => b.startsWith('kaart') ? KAARTBRON : b.includes('hoogte') ? 'Hoogtekaart: AHN via PDOK · CC0' : 'Luchtfoto: Beeldmateriaal.nl via PDOK · CC BY 4.0';
function toon(b, { alt = '', kop = '', onder = '', vraag = false, klik = false } = {}) {
  $('.viewer-card').hidden = !b; if (!b) return;
  const f = b.startsWith('f:') ? FOTO[b.slice(2)] : null, src = f ? 'foto/' + f.f : b, img = $('#beeld');
  if (img.getAttribute('src') !== src) img.src = src;
  img.alt = f ? f.zie : alt;
  $('#vlak').classList.toggle('klik', klik); $('#speld').hidden = true;
  const v = $('#vlak'); if (klik) { v.tabIndex = 0; v.setAttribute('role', 'application'); v.setAttribute('aria-label', 'Kaart. Verplaats de stip met de pijltjestoetsen. Houd shift ingedrukt voor kleine stappen.'); } else ['tabindex', 'role', 'aria-label'].forEach(a => v.removeAttribute(a)); licht(null);
  $('#bron').innerHTML = f ? `${f.soort || 'Foto'}: ${vraag ? f.maker : `<a href="${f.url}">${f.maker}</a>`} · ${f.lic}` : bronVan(b);
  $('#caption').innerHTML = vraag ? 'Kijk goed naar het beeld.' : `<div class="f">${kop}</div>${onder}`;
}
// Maakt alles behalve één landschap doffer.
function licht(k, land) {
  const c = $('#licht').getContext('2d'); c.clearRect(0, 0, KB, KH); if (k === null || !land) return;
  const d = c.createImageData(KB, KH); ROOSTER[k].forEach((l, i) => { if (l !== land) { d.data[4 * i] = d.data[4 * i + 1] = d.data[4 * i + 2] = 255; d.data[4 * i + 3] = 205; } }); c.putImageData(d, 0, 0);
}
const kaart = k => `kaart/kaart-${String(k + 1).padStart(2, '0')}.webp`;

/* ---------- tabbladen ---------- */
let TAB = 'vrij', Rn = null, Q = null, klok = null;
const TABS = ['vrij', 'uitleg', 'oefenen'];
const stop = () => { clearInterval(klok); klok = null; };
function kiesTab(t) { stop(); TAB = t; $$('nav.tabs button').forEach(x => { const aan = x.dataset.tab === t; x.setAttribute('aria-selected', String(aan)); x.tabIndex = aan ? 0 : -1; }); render(); }
$$('nav.tabs button').forEach(b => { b.onclick = () => kiesTab(b.dataset.tab);
  b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); kiesTab(TABS[(TABS.indexOf(TAB) + d + 3) % 3]); $(`nav.tabs [data-tab="${TAB}"]`).focus(); }; });
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefenen' && !!Q);
  $('#score').hidden = !(TAB === 'oefenen' && Q);
  ({ vrij: renderVrij, uitleg: renderUitleg, oefenen: renderOefen })[TAB]();
}

/* ---------- Vrij proberen ---------- */
const PROEVEN = [['tijd', 'Schuif door de tijd'], ['punt', 'Geschiedenis van één plek'], ['plek', 'Lees het landschap'], ['ijs', 'Landijs duwt heuvels op'], ['veen', 'De bodem zakt']];
const V = { proef: 'tijd', k: 0, land: '', x: 40, y: 92, plek: 0, beeld: 'lucht', gok: '', veen: 0, ijs: 0 };
const info = t => `<details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>${t}</p></div></details>`;
function renderVrij() {
  const i = PROEVEN.findIndex(p => p[0] === V.proef), n = PROEVEN.length;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>${info('Kies een proef. Verander iets en kijk wat er gebeurt. Hier is geen score.')}</div>
    <div class="pick"><div class="picklabel">Kies een proef <span>(${n} proeven)</span></div><div class="pickrow">
      <button type="button" class="btn sec" id="pvor" aria-label="Vorige proef">←</button>
      <select id="pkies" aria-label="Proef">${PROEVEN.map(([k, t]) => `<option value="${k}" ${k === V.proef ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <button type="button" class="btn sec" id="pvol" aria-label="Volgende proef">→</button></div></div><div id="proef"></div></section>`;
  const kies = (k, f) => { stop(); V.proef = k; renderVrij(); if (f) $(f).focus(); };
  $('#pkies').onchange = e => kies(e.target.value, '#pkies');
  $('#pvor').onclick = () => kies(PROEVEN[(i + n - 1) % n][0], '#pvor'); $('#pvol').onclick = () => kies(PROEVEN[(i + 1) % n][0], '#pvol');
  ({ tijd: proefTijd, punt: proefPunt, plek: proefPlek, ijs: proefIjs, veen: proefVeen })[V.proef]();
}
function grafiek(land) {
  const B = 520, H = 170, L = 62, R = 14, T = 12, O = 32, max = Math.max(...TIJD.map((_, k) => opp(k, land)), 1000) * 1.08;
  const X = k => L + 14 + (B - L - R - 28) * k / 12, Y = v => H - O - (H - O - T) * v / max, st = max > 12000 ? 10000 : max > 5000 ? 5000 : max > 2000 ? 2000 : 500, tik = []; for (let v = 0; v < max; v += st) tik.push(v);
  return `<svg class="graf" viewBox="0 0 ${B} ${H}" role="img" aria-label="Oppervlakte ${LAND[land][0]} op dertien tijden. Rond ${TIJD[V.k].j}: ongeveer ${nl(opp(V.k, land))} vierkante kilometer.">
    ${tik.map(v => `<line x1="${L}" x2="${B - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#d8d2c4"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${nl(v)}</text>`).join('')}
    ${TIJD.map((_, k) => `<rect x="${X(k) - 12}" width="24" y="${Y(opp(k, land))}" height="${H - O - Y(opp(k, land))}" fill="${k === V.k ? 'var(--vak)' : '#b9a67a'}"/>`).join('')}
    ${[[0, '9000 v.Chr.', 'start'], [5, '500 v.Chr.', 'middle'], [8, '800', 'middle'], [12, '2000', 'end']].map(([k, t, a]) => `<text x="${X(k)}" y="${H - 14}" text-anchor="${a}">${t}</text>`).join('')}</svg>`;
}
function proefTijd() {
  $('#proef').innerHTML = `<p>Schuif van de laatste ijstijd naar nu. Waar komt de zee? Waar groeit veen?</p>
    <p class="jaar" id="jaar"></p><input type="range" id="tijd" min="0" max="12" value="${V.k}" aria-label="Tijd" style="min-height:44px">
    <div class="actions"><button type="button" class="btn sec" id="tvor" aria-label="Eén stap terug">←</button><button type="button" class="btn sec" id="speel">▶ Speel af</button><button type="button" class="btn sec" id="tvol" aria-label="Eén stap verder">→</button></div>
    <label for="land">Laat één landschap zien</label>
    <select id="land"><option value="">alles</option>${VOLG.map(l => `<option value="${l}" ${l === V.land ? 'selected' : ''}>${LAND[l][0]}</option>`).join('')}</select>
    <div id="uit" aria-live="polite"></div><details class="uitklap" open><summary>Legenda</summary><ul class="legenda" id="legenda"></ul></details>`;
  const f = () => { $('#jaar').textContent = TIJD[V.k].j; $('#tijd').value = V.k; $('#tijd').setAttribute('aria-valuetext', TIJD[V.k].j); $('#tvor').disabled = V.k === 0; $('#tvol').disabled = V.k === 12;
    toon(kaart(V.k), { alt: `Landschapskaart van Nederland, ${TIJD[V.k].j}`, kop: TIJD[V.k].j, onder: TIJD[V.k].t }); licht(V.k, V.land);
    $('#uit').innerHTML = V.land ? `<h3>${hoofd(LAND[V.land][0])}: ongeveer ${nl(Math.round(opp(V.k, V.land) / 100) * 100)} km²</h3><p class="small">${LAND[V.land][1]}</p>${grafiek(V.land)}<p class="small">Oppervlakte in km². De tijd tussen de staven is niet steeds even lang.</p>` : '';
    $('#legenda').innerHTML = LETTERS.filter(l => l !== 'buitenland' && opp(V.k, l) >= 100).map(l => `<li><i style="background:${KLEUR[l]}"></i>${LAND[l][0]}</li>`).join(''); };
  const uit = () => { stop(); $('#speel').textContent = '▶ Speel af'; };
  $('#tijd').oninput = e => { uit(); V.k = +e.target.value; f(); }; $('#tvor').onclick = () => { uit(); if (V.k) V.k--; f(); }; $('#tvol').onclick = () => { uit(); if (V.k < 12) V.k++; f(); };
  $('#land').onchange = e => { V.land = e.target.value; f(); };
  $('#speel').onclick = () => { if (klok) return uit(); if (V.k === 12) { V.k = 0; f(); } $('#speel').textContent = 'Pauzeren'; klok = setInterval(() => { V.k++; f(); if (V.k >= 12) uit(); }, 3500); };
  f();
}
const ORIENT = [['Amsterdam', 121, 487], ['Rotterdam', 92, 437], ['Utrecht', 137, 456], ['Groningen', 234, 582], ['Leeuwarden', 182, 579], ['Middelburg', 32, 391], ['Lelystad', 160, 500], ['Assen', 234, 557], ['Apeldoorn', 194, 469], ['Tilburg', 133, 397], ['Maastricht', 176, 318]];
function proefPunt() {
  $('#proef').innerHTML = `<p>Klik op de kaart, gebruik de pijltjestoetsen op de kaart of kies een stad. Welke landschappen waren daar?</p>
    <label for="stad">Kies een plek</label><select id="stad"><option value="">zelf gekozen</option>${ORIENT.map(([n], i) => `<option value="${i}">${n}</option>`).join('')}</select>
    <p class="sr-only" id="hier" role="status"></p><ol class="lijn" id="lijst"></ol>`;
  const f = () => { toon(kaart(12), { alt: 'Landschapskaart van Nederland in 2000. Klik om een plek te kiezen.', kop: 'Kaart van 2000', onder: 'De ronde stip is de gekozen plek. In de lijst zie je wat daar in elke tijd was.', klik: true });
    const s = $('#speld'); s.hidden = false; s.style.left = 100 * (V.x + .5) / KB + '%'; s.style.top = 100 * (V.y + .5) / KH + '%';
    $('#lijst').innerHTML = TIJD.map((t, k) => { const l = ROOSTER[k][V.y * KB + V.x] || 'buitenland'; return `<li><span>${t.kort}</span><i style="background:${KLEUR[l]}"></i><span>${LAND[l][0]}</span></li>`; }).join('');
    const land = k => LAND[ROOSTER[k][V.y * KB + V.x] || 'buitenland'][0]; $('#hier').textContent = `Nu: ${land(12)}. Rond 500 v.Chr.: ${land(5)}. Rond 9000 v.Chr.: ${land(0)}.`; };
  $('#stad').onchange = e => { const s = ORIENT[e.target.value]; if (!s) return; [V.x, V.y] = naarVak(s[1], s[2]); f(); };
  $('#beeld').onclick = e => { if (V.proef !== 'punt' || TAB !== 'vrij') return; const r = e.target.getBoundingClientRect(); V.x = Math.min(KB - 1, Math.max(0, Math.floor(KB * (e.clientX - r.left) / r.width))); V.y = Math.min(KH - 1, Math.max(0, Math.floor(KH * (e.clientY - r.top) / r.height))); $('#stad').value = ''; f(); };
  $('#vlak').onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || V.proef !== 'punt' || TAB !== 'vrij') return; e.preventDefault(); const st = e.shiftKey ? 1 : 4; V.x = Math.min(KB - 1, Math.max(0, V.x + d[0] * st)); V.y = Math.min(KH - 1, Math.max(0, V.y + d[1] * st)); $('#stad').value = ''; f(); };
  f();
}
// Rijksdriehoekscoördinaten (km) naar een vak op de kaart
const naarVak = (x, y) => [Math.floor((x - KAARTX) / 2), Math.floor((KAARTY - y) / 2)];
const KAARTX = 8, KAARTY = 624;
function proefPlek() {
  const p = PLEKKEN[V.plek], WIE = ['ijs', 'zee en mensen', 'rivier', 'mensen', 'wind en zee', 'wind en mensen'];
  $('#proef').innerHTML = `<p>Bekijk dezelfde plek als luchtfoto en als hoogtekaart. Wie of wat maakte dit landschap?</p>
    <label for="plek">Kies een plek</label><select id="plek">${PLEKKEN.map((x, i) => `<option value="${i}" ${i === V.plek ? 'selected' : ''}>Plek ${i + 1}</option>`).join('')}</select>
    <div class="actions"><span class="seg" role="group" aria-label="Beeld">${[['lucht', 'Luchtfoto'], ['hoogte', 'Hoogtekaart']].map(([k, t]) => `<button type="button" data-b="${k}" aria-pressed="${V.beeld === k}">${t}</button>`).join('')}</span></div>
    <label for="gok">Voorspel: gemaakt door</label><select id="gok"><option value="">kies…</option>${WIE.map(w => `<option ${w === V.gok ? 'selected' : ''}>${w}</option>`).join('')}</select>
    <div class="actions"><button type="button" class="btn" id="bekijk">Bekijk de uitleg</button></div><div id="uit" aria-live="polite"></div>`;
  const f = () => toon(`beeld/plek-${p.n}-${V.beeld}.webp`, { alt: p[V.beeld], kop: V.beeld === 'lucht' ? 'Luchtfoto' : 'Hoogtekaart', onder: p[V.beeld] + (V.beeld === 'hoogte' ? ' Van laag naar hoog: blauw, groen, geel, oranje, rood. Wit is water of een gebouw.' : '') });
  $('#plek').onchange = e => { V.plek = +e.target.value; V.gok = ''; proefPlek(); $('#plek').focus(); };
  $$('#proef [data-b]').forEach(b => b.onclick = () => { V.beeld = b.dataset.b; $$('#proef [data-b]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); f(); });
  $('#gok').onchange = e => { V.gok = e.target.value; };
  $('#bekijk').onclick = () => { $('#uit').innerHTML = `<div class="fb info">${V.gok ? `<b>${V.gok === p.wie ? 'Je voorspelling klopt.' : `Gemaakt door: ${p.wie}.`}</b> ` : ''}<b>${p.naam}.</b> ${p.soort} in ${p.deel}-Nederland.<br>${p.t}</div>`; };
  f();
}

const VEEN = [['Vroeger', 'Het veen is nat en ligt hoger dan het water.', 'Er zijn nog geen sloten. Het huis staat op palen die tot in het zand gaan.'], ['Na het graven van sloten', 'Het land is even hoog als het water.', 'Het water loopt via sloten weg. Er komt lucht bij het veen. Plantenresten verteren en de bodem klinkt in.'], ['Nu', 'Het land ligt ver onder het water.', 'Een dijk houdt het water tegen en een gemaal pompt regenwater weg. Het huis staat op palen en zakt niet mee.']];
const DIKTE = [100, 88, 51]; // dikte van de veenlaag in de beelden, in procenten van het begin
function proefVeen() {
  $('#proef').innerHTML = `<p>Mensen willen op het veen wonen en boeren. Schuif door de tijd. Wat zakt er wel en wat niet?</p>
    <p class="jaar" id="jaar"></p><input type="range" id="veen" min="0" max="2" value="${V.veen}" aria-label="Tijd" style="min-height:44px"><div id="uit" aria-live="polite"></div><div id="grafiek"></div>`;
  const f = () => { const [kop, kort, t] = VEEN[V.veen]; $('#jaar').textContent = kop; $('#veen').setAttribute('aria-valuetext', kop);
    $('#uit').innerHTML = `<div class="fb info"><b>${kort}</b> ${t}</div><h3>Dikte van het veen in dit beeld: ${DIKTE[V.veen]}%</h3><div style="height:16px;border-radius:4px;background:var(--vak-soft)"><div style="height:100%;width:${DIKTE[V.veen]}%;border-radius:4px;background:#4a2f1c"></div></div>`;
    toon('f:veen' + (V.veen + 1), { kop, onder: 'Bruin is veen, geel is zand. Let op het huis, de palen en het water rechts. In het echt duurt dit honderden jaren.' });
    $('#grafiek').innerHTML = `<h3>Wat gebeurt er in de grond?</h3>${filmvak(`Doorsnede van het veen: ${kop.toLowerCase()}. ${kort}`, 430)}${legenda(V.veen ? [['#5aa9cf', 'water'], ['#fff', 'lucht gaat erin'], ['#5b5f63', 'CO₂ komt eruit']] : [['#5aa9cf', 'water'], ['#d2b06a', 'plantenresten']])}`; film(t => veen(V.veen, DIKTE[V.veen], t)); };
  $('#veen').oninput = e => { V.veen = +e.target.value; f(); }; f();
}

const IJS = [['Vóór het landijs', 'De lagen liggen vlak.', 'Rivieren hebben zand, grind en klei neergelegd, laag op laag. Uit het noorden komt landijs dichterbij.'], ['Het landijs duwt', 'Het ijs schuift de grond voor zich uit.', 'Stukken grond breken los en schuiven scheef over elkaar heen. Zo ontstaat een heuvel. Onder het ijs wordt een dal uitgediept.'], ['Na het smelten', 'De stuwwal blijft liggen.', 'Het ijs is weg. De lagen in de heuvel liggen scheef: ze lopen schuin omlaag naar de kant waar het ijs lag. Naast de stuwwal ligt een laag dal.']];
function proefIjs() {
  $('#proef').innerHTML = `<p>Ongeveer 150.000 jaar geleden kwam landijs tot in Nederland. Schuif door de tijd. Wat gebeurt er met de lagen in de grond?</p>
    <p class="jaar" id="jaar"></p><input type="range" id="ijs" min="0" max="100" value="${V.ijs}" aria-label="Tijd" style="min-height:44px"><div id="uit" aria-live="polite"></div><div id="grafiek">${filmvak('Doorsnede: landijs duwt vlakke lagen op tot een stuwwal.', 430)}</div>`;
  toon('f:stuwwal', { kop: FOTO.stuwwal.titel, onder: FOTO.stuwwal.zie });
  let vorig = -1;
  const f = () => { const k = V.ijs < 15 ? 0 : V.ijs < 72 ? 1 : 2; if (k === vorig) return; vorig = k; const [kop, kort, t] = IJS[k]; $('#jaar').textContent = kop; $('#ijs').setAttribute('aria-valuetext', kop); $('#uit').innerHTML = `<div class="fb info"><b>${kort}</b> ${t}</div>`; };
  $('#ijs').oninput = e => { V.ijs = +e.target.value; f(); film(t => stuwwal(V.ijs / 100, t)); }; f(); film(t => stuwwal(V.ijs / 100, t));
}

/* ---------- Uitleg ---------- */
let W = 0;
function renderUitleg() {
  const w = UITLEG[W], n = UITLEG.length;
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${n}<span class="wdots">${UITLEG.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" ${i === W ? 'aria-current="step"' : ''} class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3>${[].concat(w.p).map(p => `<p>${p}</p>`).join('')}</div>
    ${window.UitlegHulp.html(w.id, STAPHULP, { titel: w.t, laatste: W === n - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === n - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${klok ? 'Pauzeren' : '▶ Speel alles af'}</button></div></section>
    <section class="card"><h2>Samengevat</h2><div class="decide"><div class="a"><b>Hoog-Nederland</b><br>zand en löss · oud · gevormd door ijs, wind en rivieren</div><div class="b"><b>Laag-Nederland</b><br>klei en veen · jong · gevormd door zee, rivieren en mensen</div></div></section>`;
  const f = w.f && FOTO[w.f];
  toon(w.f ? 'f:' + w.f : w.b, { alt: w.a || (w.k ? `Landschapskaart van Nederland, ${TIJD[w.k - 1].j}` : ''), kop: f ? f.titel : w.k ? TIJD[w.k - 1].j : w.t, onder: f ? f.zie : w.k ? 'Bruin is veen, geel en oranje zijn zand, groen is klei.' : w.a });
  const ga = i => { W = i; renderUitleg(); };
  window.UitlegHulp.koppel({ gaNaar: id => { stop(); ga(Math.max(0, UITLEG.findIndex(u => u.id === id))); } });
  $('#wvor').onclick = () => { stop(); ga(W - 1); ($('#wvor:not(:disabled)') || $('#wvol')).focus(); };
  $('#wvol').onclick = () => { stop(); ga(W + 1); ($('#wvol:not(:disabled)') || $('#wvor')).focus(); };
  $$('[data-w]').forEach(b => b.onclick = () => { stop(); ga(+b.dataset.w); });
  $('#wspeel').onclick = () => { if (klok) stop(); else { if (W === n - 1) W = 0; klok = setInterval(() => { W++; if (W >= n - 1) stop(); renderUitleg(); }, 6000); } renderUitleg(); $('#wspeel').focus(); };
}
document.addEventListener('click', e => { if (klok && TAB === 'uitleg' && e.target.closest('.uh-knop')) { stop(); $('#wspeel').textContent = '▶ Speel alles af'; } });
document.addEventListener('keydown', e => { if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav')) return;
  if (e.key === 'ArrowRight' && W < UITLEG.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click(); });

/* ---------- Oefenen ---------- */
const RONDE = 6, GENOEG = 5, HULP = ['veel', 'minder', 'geen'], HNAAM = { veel: 'Met hulp', minder: 'Minder hulp', geen: 'Zelfstandig' };
let PROG = lees('voortgang', {});
const beginbeeld = (kop, onder) => toon(kaart(12), { alt: 'Landschapskaart van Nederland in 2000', kop, onder });
function renderOefen() {
  if (Rn?.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const next = ONDERDELEN.find(l => !PROG[l.id]?.mastered) || ONDERDELEN.at(-1);
  beginbeeld('Kies een onderdeel', 'Bij veel vragen hoort een kaart, een luchtfoto of een foto.');
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2><p>Je begint met veel hulp. Gaat het goed, dan krijg je minder hulp.</p>
    <ol class="path">${ONDERDELEN.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : i + 1}</span><div class="lvtxt"><strong>${l.titel}</strong><span class="small">${l.wat}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${i}" aria-label="Start ${l.titel}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${RONDE}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Vijf van de zes vragen in één keer goed is beheerst. Je voortgang blijft bewaard in deze browser.</p></section>`;
  $$('[data-start]').forEach(b => b.onclick = () => start(+b.dataset.start));
}
function start(i) {
  const L = ONDERDELEN[i], pot = L.vragen.length ? L.vragen : ONDERDELEN.flatMap(x => x.vragen);
  Rn = { L, i: 0, goed: 0, fout: 0, hints: 0, hulp: 'veel', reeks: 0, res: [], vragen: hussel(pot).slice(0, RONDE) }; volgende();
}
function volgende() { const v = Rn.vragen[Rn.i]; Q = { v, opties: hussel(v.opties) , fout: false, klaar: false }; render(); scrollTo(0, 0); $('.ask').focus({ preventScroll: true }); }
const neutraal = b => b?.startsWith('kaart') ? 'Landschapskaart van Nederland' : PLEKKEN.find(p => b?.includes('-' + p.n + '-'))?.[b.includes('hoogte') ? 'hoogte' : 'lucht'] || '';
function renderVraag() {
  const { v } = Q, h = HULP.indexOf(Rn.hulp);
  toon(v.b, { vraag: true, alt: neutraal(v.b) });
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
  beginbeeld(Rn.L.titel, goed ? 'Dit onderdeel is klaar.' : 'Kijk de vragen met een kruisje nog eens na.');
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${Rn.goed}</b>in één keer goed</div><div><b>${Rn.fout}</b>met een fout</div><div><b>${Rn.hints}</b>hints</div></div>
    <div class="fb ${goed ? 'good' : 'bad'}">${goed ? '<b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.' : `<b>Nog niet gehaald.</b> Je hebt ${GENOEG} van de ${RONDE} vragen in één keer goed nodig.`}</div>
    <ul class="reslist">${Rn.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${r.t}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terugpad">Naar het leerpad</button><button class="btn sec" id="nogeens">Nog een keer</button></div></section>`;
  $('#terugpad').onclick = () => { Rn = null; render(); }; $('#nogeens').onclick = () => start(ONDERDELEN.indexOf(Rn.L)); $('#terugpad').focus();
}

/* ---------- bronnen en starten ---------- */
$('#fotolijst').innerHTML = Object.values(FOTO).map(f => `<li>${f.titel}: <a href="${f.url}">${f.maker}</a>, ${f.lic}</li>`).join('');
const t = new URLSearchParams(location.search).get('tab') || location.hash.slice(1);
const verderBij = UITLEG.findIndex(u => u.id === window.UitlegHulp.hervat()); // terug van een link in de hulp
if (verderBij >= 0) { W = verderBij; kiesTab('uitleg'); } else kiesTab({ uitleg: 'uitleg', oefen: 'oefenen', oefenen: 'oefenen' }[t] || 'vrij');
