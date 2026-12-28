// Weerlab — centrale toestand, tabbladen, bediening en opslag (fase 2: niveau Basis).
// De rekenkern rekent; het beeld tekent; deze laag verbindt ze.
import {simuleer, regenWoord} from './kern/pakketje.mjs';
import {tekenLandschap, sneeuwInfo} from './beeld/landschap.mjs';
import {UITLEG, ONDERDELEN, IDEEEN, vochtWoord, warmteZin, statusTekst} from './didactiek/basis.mjs';

import {tekenIllustratie, startProef} from './beeld/illustratie.mjs';
import {HULP} from './uitleghulp.mjs';
import {huidigeWerkvorm, zetWerkvorm, opWerkvorm} from './werkvorm.mjs';

const {UitlegHulp} = window;
const $ = s => document.querySelector(s);
const proef = new URLSearchParams(location.search).get('proef') === 'landschap';
// De normale route laadt de nieuwe proefmodules niet.
const kringloop = proef ? await import('./waterkringloop.mjs') : null;
const {extraInvoer, startWaterkringloop, updateWaterkringloop, waterPaneel} = kringloop || {};
const SLEUTEL = 'weerlab_v1';
const STANDAARD = {tab: huidigeWerkvorm(), stap: 0, lagen: {stromen: true, wolken: true, temp: false, grond: false},
  berg: 1500, wind: 'aanlandig', onderdeel: null};
const st = structuredClone(STANDAARD);

// Opslag: alleen in deze browser; de app werkt ook zonder.
try {
  const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null');
  if (o && typeof o === 'object') {
    // De werkvorm komt uit de gedeelde kop (werkvorm.mjs), niet meer uit deze opslag.
    if (Number.isInteger(o.stap) && o.stap >= 0 && o.stap < UITLEG.length) st.stap = o.stap;
    if (o.lagen && typeof o.lagen === 'object') for (const k in st.lagen) st.lagen[k] = !!o.lagen[k];
    if (Number.isFinite(o.berg)) st.berg = Math.min(3000, Math.max(0, Math.round(o.berg / 100) * 100));
    if (['aanlandig', 'aflandig'].includes(o.wind)) st.wind = o.wind;
  }
} catch (e) { /* geen opslag beschikbaar */ }
function bewaar() {
  if (proef) return; // Proefkeuzes overschrijven de gewone instellingen niet.
  let atlas;
  try { atlas = JSON.parse(localStorage.getItem(SLEUTEL) || 'null')?.atlas; } catch (e) { /* beschadigde of geblokkeerde opslag */ }
  try {
    localStorage.setItem(SLEUTEL, JSON.stringify({tab: st.tab, stap: st.stap, lagen: st.lagen, berg: st.berg, wind: st.wind, ...(atlas ? {atlas} : {})}));
  } catch (e) { /* geen opslag */ }
}

const woorden = {vocht: vochtWoord, warmteZin};

// Gewone route: Uitleg toont de standaardsituatie. Proef: dezelfde invoer in alle tabs.
const invoer = () => !proef && st.tab === 'uitleg' ? {berghoogte: 1500, wind: 'aanlandig'} : {berghoogte: st.berg, wind: st.wind};
function zichtbareLagen() {
  const l = {...st.lagen};
  if (!proef && st.tab === 'uitleg') for (const k of UITLEG[st.stap].lagen) l[k] = true;
  if (st.onderdeel === 'grondwater') l.grond = true;
  if (st.onderdeel === 'wolk') l.wolken = true;
  return l;
}

// Onderdelenlijst onder het beeld (ook voor telefoons en toetsenbord)
$('#onderdelen').innerHTML = Object.entries(ONDERDELEN)
  .map(([id, o]) => `<button type="button" data-kies="${id}" aria-pressed="false">${o.naam}</button>`).join('');

function render() {
  const res = simuleer({...invoer(), ...(proef ? extraInvoer : {})});
  if (proef) { tekenIllustratie(res, zichtbareLagen()); updateWaterkringloop(res); }
  const s = {...res.samenvatting, ...sneeuwInfo(res)};
  const svg = $('#landschap');
  tekenLandschap(svg, res, {
    lagen: zichtbareLagen(), woorden,
    uitlegDoel: st.tab === 'uitleg' ? UITLEG[st.stap].doel : null,
    smal: (svg.getBoundingClientRect().width || (proef ? svg.closest('.wl-beeld').clientWidth : 0)) < 640
  });
  svg.querySelectorAll('[data-onderdeel]').forEach(g => g.setAttribute('data-gekozen', g.dataset.onderdeel === st.onderdeel ? 'ja' : 'nee'));
  if (!svg.querySelector('[data-onderdeel="wolk"]') && st.onderdeel === 'wolk') st.onderdeel = null;

  $('#status').textContent = statusTekst(s, res.invoer.wind, regenWoord);
  document.querySelectorAll('[data-laag]').forEach(b => b.setAttribute('aria-pressed', st.lagen[b.dataset.laag]));
  document.querySelectorAll('[data-kies]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kies === st.onderdeel));
  document.querySelectorAll('[data-wind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.wind === st.wind));
  $('#schuiven').hidden = !proef && st.tab !== 'vrij';
  $('#berg').value = st.berg; $('#berg-uit').textContent = `${st.berg} m`;
  paneel(s, res);
  bewaar();
}

function infoBlok() {
  if (!st.onderdeel) return '';
  const o = ONDERDELEN[st.onderdeel];
  return `<section class="wl-info" aria-labelledby="info-titel"><h2 id="info-titel">${o.naam}</h2>
    ${o.tekst.map(t => `<p>${t}</p>`).join('')}
    <div class="ol-row"><button type="button" class="ol-btn-ghost" id="info-sluit">Sluiten</button></div></section>`;
}

function paneel(s, res) {
  const p = $('#paneel');
  p.setAttribute('aria-labelledby', `tab-${st.tab}`);
  if (proef) {
    waterPaneel(res, st.tab, infoBlok());
    const sluit = $('#info-sluit');
    if (sluit) sluit.onclick = () => { const terug = st.onderdeel; st.onderdeel = null; render(); $(`[data-kies="${terug}"]`)?.focus(); };
    return;
  }
  if (st.tab === 'uitleg') {
    const laatste = st.stap === UITLEG.length - 1;
    p.innerHTML = `${infoBlok()}<h2>Waarom is het achter de berg droog?</h2>
      <p class="wprog ol-muted">Stap ${st.stap + 1} van ${UITLEG.length}</p>
      <p class="ol-muted">De blauwe stippellijn in het landschap wijst aan waar het over gaat.</p>
      <ol class="ol-steps">${UITLEG.map((u, i) => `<li${i === st.stap ? ' aria-current="step"' : ''}>${u.tekst}</li>`).join('')}</ol>
      ${UitlegHulp.html(UITLEG[st.stap].id, HULP, {titel: UITLEG[st.stap].titel, laatste})}
      <div class="ol-row">
        <button type="button" class="ol-btn-ghost" id="vorige"${st.stap === 0 ? ' disabled' : ''}>Vorige</button>
        ${laatste ? '<button type="button" class="ol-btn" id="zelf">Probeer het zelf</button>' : '<button type="button" class="ol-btn" id="volgende">Volgende stap</button>'}
      </div>`;
    $('#vorige').onclick = () => { st.stap--; render(); };
    if (laatste) $('#zelf').onclick = () => kiesTab('vrij'); else $('#volgende').onclick = () => { st.stap++; render(); };
  } else {
    const top = s.sneeuw ? 'sneeuw' : s.regenTotaal >= 0.05 ? 'regen' : 'droog';
    const aan = res.invoer.wind === 'aanlandig';
    p.innerHTML = `${infoBlok()}<p>Hier zijn geen opgaven en geen score. Verander de berghoogte en de wind. Kijk wat er met de regen gebeurt.</p><h2>Wat zie je?</h2>
      <dl class="wl-uitkomst">
        <dt>${aan ? 'Regen vóór de berg' : 'Regen aan de landkant'}</dt><dd>${regenWoord(s.regenLoef)}</dd>
        <dt>Op de top</dt><dd>${top}</dd>
        <dt>${aan ? 'Achter de berg' : 'Aan de kust'}</dt><dd>${vochtWoord(s.rvEind)}, ${warmteZin(s.tempEind - res.invoer.temperatuur, res.invoer.wind)}</dd>
      </dl>
      <p class="ol-muted">Berekend door het model, in woorden.</p>
      <h2>Ideeën om te onderzoeken</h2>
      <ul class="wl-ideeen">${IDEEEN.map(t => `<li>${t}</li>`).join('')}</ul>`;
  }
  const sluit = $('#info-sluit');
  if (sluit) sluit.onclick = () => { const terug = st.onderdeel; st.onderdeel = null; render(); $(`[data-kies="${terug}"]`)?.focus(); };
}

function kiesOnderdeel(id) {
  st.onderdeel = st.onderdeel === id ? null : id;
  render();
  if (st.onderdeel) $('#info-titel')?.scrollIntoView({block: 'nearest'});
}
function kiesTab(tab) { zetWerkvorm(tab); }
opWerkvorm(tab => { st.tab = tab; render(); });

// Bediening (de tabs zelf staan in lab.mjs)
document.querySelectorAll('[data-laag]').forEach(b => b.onclick = () => { st.lagen[b.dataset.laag] = !st.lagen[b.dataset.laag]; render(); });
document.querySelectorAll('[data-wind]').forEach(b => b.onclick = () => { st.wind = b.dataset.wind; render(); });
$('#onderdelen').addEventListener('click', e => { const b = e.target.closest('[data-kies]'); if (b) kiesOnderdeel(b.dataset.kies); });
$('#berg').addEventListener('input', e => { st.berg = +e.target.value; render(); });
const svg = $('#landschap');
svg.addEventListener('click', e => { const g = e.target.closest('[data-onderdeel]'); if (g) kiesOnderdeel(g.dataset.onderdeel); });
svg.addEventListener('keydown', e => {
  const g = e.target.closest?.('[data-onderdeel]');
  if (g && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault(); const id = g.dataset.onderdeel; kiesOnderdeel(id);
    svg.querySelector(`[data-onderdeel="${id}"]`)?.focus();
  }
});
let wacht;
addEventListener('resize', () => { clearTimeout(wacht); wacht = setTimeout(render, 150); });
// De gedeelde animatiebediening toont Pauzeren/Afspelen alleen zolang ze een animatie ziet.
// Onze pijlen zijn CSS-animaties; die ziet ze na Pauzeren niet meer, waardoor Afspelen verdween.
// Een lege, pauzeerbare taak houdt de bediening zichtbaar. Pauzeren werkt via de gedeelde klasse
// ol-animatie-pauze, ook voor pijlen die na het hertekenen nieuw zijn.
if (window.OefenlabAnimatie) {
  window.OefenlabAnimatie.restart = render;
  window.OefenlabAnimatie.interval(() => {}, 1000);
}
if (proef) { st.berg = 500; st.wind = 'aanlandig'; }
if (proef) startProef(keuze => {
  if (st.tab !== 'vrij') zetWerkvorm('vrij');
  st.berg = keuze.invoer.berghoogte; st.wind = keuze.invoer.wind;
  Object.assign(extraInvoer, {rvLand:50}, keuze.invoer); delete extraInvoer.berghoogte; delete extraInvoer.wind; render();
}, render);
UitlegHulp.koppel({gaNaar: id => { st.stap = UITLEG.findIndex(u => u.id === id); render(); }});
const vervolg = proef ? -1 : UITLEG.findIndex(u => u.id === UitlegHulp.hervat());
if (vervolg >= 0) { st.stap = vervolg; zetWerkvorm('uitleg'); }
if (proef) startWaterkringloop(keuze => { Object.assign(st, keuze); render(); }, render);
render();
