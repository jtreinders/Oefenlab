// Trainen en conditie: Uitleg in acht stappen, een schemabouwer (Vrij proberen) en een leerpad (Oefenen).
import {$, fmt} from '../../lo/sportlab.js';
import {canvas, chart, legend, palette} from '../../lo/sportbeeld.js';
import {DAGEN, DAGKORT, SOORTEN, DOELEN, NIVEAUS, PRINCIPES, ZONES, leegSchema, analyseer, samenvatting, belasting,
  karvonen, zoneVan, procentReserve, schatMax, ONZEKER_MAX, energy, adaptation, sample} from './model.js';
import {modules as grafiekModules, UITLEG, VOORBEELDEN, HERKENNEN, SCHEMA_OPGAVEN, PRINCIPE_UITLEG} from './inhoud.js';
import {HULP as UITLEGHULP} from './uitleghulp.js';
import {maakGrafieken} from './grafieken.js';
import {esc, weekHTML, legendaHTML, zonesHTML, fittHTML, lichaamSVG, verhoogTekst, dagTekst} from './beeld.js';

const TABS = ['vrij', 'uitleg', 'oefen'];
const SLEUTEL = {schema:'trainen-schema', voortgang:'trainen-voortgang', hartslag:'trainen-hartslag'};
const laad = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const bewaar = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
const kopie = x => JSON.parse(JSON.stringify(x));
const husselen = lijst => { const a = [...lijst]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kies = lijst => lijst[Math.floor(Math.random() * lijst.length)];
const getal = tekst => { const n = parseFloat(String(tekst).replace(',', '.').trim()); return Number.isFinite(n) ? n : null; };
const SYMBOOL = {goed:'✓', 'let-op':'!', fout:'✗'};
const OORDEEL = {goed:'In orde', 'let-op':'Let op', fout:'Verbeter dit'};
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

function geldigSchema(s) {
  return s && DOELEN[s.doel] && NIVEAUS[s.niveau] && Array.isArray(s.dagen) && s.dagen.length === 7 &&
    s.dagen.every(d => SOORTEN[d.soort] && Number.isFinite(d.minuten) && Number.isFinite(d.rpe)) && s.verhoog;
}

const staat = {
  tab:'vrij', vrijModus:'schema', grafiek:grafiekModules[0].id, stap:0, auto:null, ronde:null,
  schema:geldigSchema(laad(SLEUTEL.schema)) ? laad(SLEUTEL.schema) : kopie(VOORBEELDEN.cardio.schema),
  voortgang:laad(SLEUTEL.voortgang) || {},
  hartslag:Object.assign({leeftijd:15, rust:65, max:''}, laad(SLEUTEL.hartslag) || {})
};

const panelen = Object.fromEntries(TABS.map(t => [t, $('#' + t)]));
const knoppen = TABS.map(t => $('#' + t + '-tab'));
const tekenvlak = $('#tekenvlak');
const grafiekvlak = $('#grafiekvlak');
const bijschrift = $('#meetwaarden');
const grafiekMeting = document.createElement('div');
grafiekMeting.className = 'caption';
const grafiekBeeld = document.createElement('div');
grafiekvlak.append(grafiekBeeld, grafiekMeting);
const grafieken = maakGrafieken(grafiekBeeld, grafiekMeting);

function toonBeeld(html, tekst = '', grafiek = false) {
  grafiekvlak.hidden = !grafiek;
  tekenvlak.hidden = grafiek;
  if (!grafiek) tekenvlak.innerHTML = html;
  bijschrift.hidden = grafiek;
  if (bijschrift.textContent !== tekst) bijschrift.textContent = tekst;
}

/* ---------- grafieken in de Uitleg ---------- */

function lijnGrafiek(label, series, opties) {
  const plot = canvas(label, 720, 340);
  const keys = document.createElement('div');
  keys.className = 'sport-legend';
  legend(keys, series);
  chart(plot, series, opties);
  tekenvlak.replaceChildren(plot.view, keys);
}

function adaptatieReeks(config, eind, kleur, dash = []) {
  return {label:'', color:kleur, dash, points:sample((t, c) => adaptation(t, c), config, eind).map(([t, r]) => [t, r.capacity])};
}

const UITLEGBEELD = {
  adaptatie() {
    const c = {type:'duur', load:70, spacing:4, sessions:1};
    const lijn = adaptatieReeks(c, 15, palette[0]);
    lijn.points = [[0, 100], [1, 100], ...lijn.points.map(([t, v]) => [t + 1, v])];
    lijn.label = 'Wat je kunt';
    lijnGrafiek('Grafiek: na één training (de lichte band) zakt wat je kunt eerst onder de beginlijn. Daarna komt het er tijdelijk boven.',
      [lijn, {label:'Beginniveau', color:palette[3], dash:[10,5], points:[[0,100],[16,100]]}],
      {unit:'Wat je kunt (start = 100)', xUnit:'Fictieve tijd', maxX:16, maxY:102, minY:94, bands:[[1,1.2]]});
  },
  progressie() {
    const weken = [1,2,3,4,5,6];
    const reeks = (label, waarden, kleur, dash = []) => ({label, color:kleur, dash, points:waarden.map((v, i) => [weken[i], v])});
    lijnGrafiek('Grafiek: weekbelasting in zes weken. Rustig opbouwen stijgt in kleine stapjes, te snel stijgt in grote sprongen, gelijk blijven blijft vlak.', [
      reeks('Rustig opbouwen', [600,660,720,780,840,900], palette[0]),
      reeks('Te snel', [600,1000,1400,1800,2200,2600], palette[1], [10,5]),
      reeks('Steeds hetzelfde', [600,600,600,600,600,600], palette[3], [2,5])
    ], {unit:'Weekbelasting (min × RPE)', xUnit:'Week', maxX:6, maxY:2800, minY:0});
  },
  energie() {
    const c = {intensity:100};
    const t = sample((tt, cc) => energy(tt, cc.intensity), c, 120);
    const keys = [['cp','ATP-CP'],['glycolysis','Anaerobe glycolyse'],['aerobic','Aeroob']];
    lijnGrafiek('Grafiek: bijdrage van de drie energiesystemen bij alles geven. ATP-CP is in het begin het grootst, daarna anaerobe glycolyse en na ongeveer een minuut aeroob.',
      keys.map(([k, label], i) => ({label, color:palette[i], dash:i === 1 ? [10,5] : i === 2 ? [2,5] : [], points:t.map(([x, r]) => [x, r[k]])})),
      {unit:'Bijdrage (%)', xUnit:'Tijd (s)', maxX:120, maxY:100, minY:0, bands:[[0,10]]});
  },
  herstel() {
    const reeks = (label, spacing, kleur, dash = []) => ({label, color:kleur, dash,
      points:sample((t, c) => adaptation(t, c), {type:'kracht', load:70, spacing, sessions:3}, 14).map(([t, r]) => [t, r.fatigue])});
    const kort = reeks('Elke dag zwaar', 1, palette[1], [10,5]);
    const goed = reeks('Herstel ertussen', 4, palette[0]);
    const top = Math.max(...kort.points.map(p => p[1]));
    lijnGrafiek('Grafiek van de vermoeidheid na drie zware trainingen. Elke dag zwaar: de vermoeidheid stapelt op tot ongeveer drie keer zo hoog. Met herstel ertussen zakt hij tussen de trainingen weer bijna weg.',
      [goed, kort], {unit:'Vermoeidheid (punten)', xUnit:'Fictieve tijd', maxX:14, maxY:Math.ceil(top / 2) * 2 + 2, minY:0});
  },
  fitt() { tekenvlak.innerHTML = fittHTML(); },
  zones() { tekenvlak.innerHTML = zonesHTML(60, 200); },
  lichaam() { tekenvlak.innerHTML = lichaamSVG(); },
  voorbeelden() {
    tekenvlak.innerHTML = weekHTML(VOORBEELDEN.cardio.schema, {titel:VOORBEELDEN.cardio.titel, schaal:300}) +
      weekHTML(VOORBEELDEN.kracht.schema, {titel:VOORBEELDEN.kracht.titel, schaal:300}) + legendaHTML();
  }
};

// Eén vaste, ongescoorde vergelijking met dezelfde modelprikkel als stap 1.
// De twee assen hebben bewust een ander bereik en tonen verschillende grootheden.
function vergelijkHerstelGrafieken() {
  const c = {type:'duur', load:70, spacing:4, sessions:1};
  const data = sample(adaptation, c, 2);
  const a = data[0][1], b = data.at(-1)[1];
  function mini(key, label, min, max, ticks, color, betekenis) {
    const x = t => 42 + 259 * t / 2;
    const y = v => 99 - 82 * (v - min) / (max - min);
    const points = data.map(([t,r]) => x(t).toFixed(2) + ',' + y(r[key]).toFixed(2)).join(' ');
    const aflezing = fmt(a[key],1) + ' → ' + fmt(b[key],1);
    return `<figure class="tw-asfig"><figcaption><strong>${label}</strong> · ${aflezing}</figcaption>
      <svg viewBox="0 0 320 136" role="img" aria-label="${label}: ${aflezing}. ${betekenis}">
       <rect width="320" height="136" rx="6" fill="#fbfdff"/>
       <g font-family="Atkinson Hyperlegible,sans-serif" font-size="14" fill="#16233b">
       ${ticks.map(v=>`<path d="M42 ${y(v)}H301" stroke="#d6e0ea" stroke-width="1"/><text x="34" y="${y(v)+4}" text-anchor="end">${v}</text>`).join('')}
       <path d="M42 17V99H301" fill="none" stroke="#50647b" stroke-width="1.5"/>
       <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
       ${[[0,a,'A'],[2,b,'B']].map(([t,r,n])=>`<circle cx="${x(t)}" cy="${y(r[key])}" r="4" fill="${color}" stroke="#fff"/><text x="${x(t)}" y="115" text-anchor="middle" font-weight="700">${n}</text>`).join('')}
       <text x="171" y="130" text-anchor="middle">Fictieve tijd na prikkel</text></g></svg>
      <p>${betekenis}</p></figure>`;
  }
  return `<section class="tw-asvergelijk" aria-label="Dezelfde herstelperiode op twee verschillende y-assen"><h3>Vergelijk dezelfde periode: A → B</h3>
    <p>Direct na één modeltraining (A) tot later in het herstel (B). Het gaat om bedachte tijd en indexwaarden, niet om echte hersteltijd.</p>
    <div class="tw-asrij">
      ${mini('capacity','Prestatie-index (start = 100)',97,103,[97,99,101,103],palette[0],'Omhoog: je kunt in het model meer.')}
      ${mini('fatigue','Vermoeidheid (punten)',0,6,[0,2,4,6],palette[1],'Omlaag: de vermoeidheid in het model neemt af.')}
    </div></section>`;
}

/* ---------- navigatie ---------- */

const OUDE_STAP = {adaptatie:0, belasting:1, energiesystemen:2, interval:3, hartslag:5};

function leesHash() {
  const [a = '', b = '', c = ''] = location.hash.slice(1).split('/');
  if (grafiekModules.some(m => m.id === a)) {
    staat.tab = TABS.includes(b) ? b : 'vrij';
    if (staat.tab === 'vrij') { staat.vrijModus = 'grafieken'; staat.grafiek = a; }
    if (staat.tab === 'uitleg') staat.stap = OUDE_STAP[a] ?? 0;
    return;
  }
  staat.tab = TABS.includes(a) ? a : 'vrij';
  if (staat.tab === 'uitleg' && /^\d+$/.test(b)) staat.stap = Math.min(UITLEG.length - 1, Math.max(0, +b - 1));
  if (staat.tab === 'vrij') {
    staat.vrijModus = b === 'grafieken' ? 'grafieken' : 'schema';
    if (grafiekModules.some(m => m.id === c)) staat.grafiek = c;
  }
}

function zetHash() {
  const hash = staat.tab === 'uitleg' ? `#uitleg/${staat.stap + 1}` : staat.tab === 'vrij' ?
    (staat.vrijModus === 'grafieken' ? `#vrij/grafieken/${staat.grafiek}` : '#vrij') : '#oefen';
  if (location.hash !== hash) history.replaceState(null, '', hash);
}

function kiesTab(tab) {
  if (tab !== 'uitleg') stopAuto();
  staat.tab = tab;
  render();
}

knoppen.forEach((knop, i) => {
  knop.onclick = () => kiesTab(TABS[i]);
  knop.onkeydown = e => {
    const stap = {ArrowLeft:-1, ArrowRight:1}[e.key];
    if (stap == null && !['Home','End'].includes(e.key)) return;
    e.preventDefault();
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? 2 : (i + stap + 3) % 3;
    kiesTab(TABS[n]);
    knoppen[n].focus();
  };
});
window.addEventListener('hashchange', () => { leesHash(); render(); });

function render() {
  knoppen.forEach((knop, i) => {
    const actief = TABS[i] === staat.tab;
    knop.setAttribute('aria-selected', String(actief));
    knop.tabIndex = actief ? 0 : -1;
    panelen[TABS[i]].hidden = !actief;
  });
  document.body.classList.toggle('tw-oefen', staat.tab === 'oefen');
  zetHash();
  if (staat.tab === 'vrij') renderVrij();
  if (staat.tab === 'uitleg') renderUitleg();
  if (staat.tab === 'oefen') renderOefen();
}

function focusKop(root) {
  const kop = root.querySelector('h2');
  if (!kop) return;
  kop.tabIndex = -1;
  kop.focus({preventScroll:true});
}

/* ---------- Vrij proberen ---------- */

function opties(lijst, waarde) {
  return lijst.map(([k, t]) => `<option value="${k}" ${String(k) === String(waarde) ? 'selected' : ''}>${esc(t)}</option>`).join('');
}

const RPE_TEKST = ['', '1 · heel licht', '2 · heel licht', '3 · licht', '4 · licht', '5 · matig', '6 · matig', '7 · zwaar', '8 · zwaar', '9 · bijna maximaal', '10 · maximaal'];
const RPE_OPTIES = Array.from({length:10}, (_, i) => [i + 1, RPE_TEKST[i + 1]]);
const SOORT_OPTIES = Object.entries(SOORTEN).map(([k, s]) => [k, s.naam]);

function dagVelden(dag, i, prefix) {
  const rust = dag.soort === 'rust';
  return `<fieldset class="tw-rij" data-dag="${i}"><legend>${DAGEN[i]}</legend><div class="tw-velden">
    <label><span>Soort</span><select data-veld="soort" id="${prefix}-soort-${i}">${opties(SOORT_OPTIES, dag.soort)}</select></label>
    <label><span>Minuten</span><input type="number" inputmode="numeric" min="0" max="240" step="5" data-veld="minuten" value="${rust ? '' : dag.minuten}" ${rust ? 'disabled' : ''}></label>
    <label><span>Hoe zwaar (RPE)</span><select data-veld="rpe" ${rust || dag.soort === 'licht' ? 'disabled' : ''}>${opties(RPE_OPTIES, dag.rpe)}</select></label>
  </div></fieldset>`;
}

function verhoogVelden(verhoog, prefix) {
  return [['duur','Langer trainen (duur)'],['keer','Eén keer vaker (frequentie)'],['zwaarte','Zwaarder trainen (intensiteit)']].map(([k, t]) =>
    `<label class="sport-choice"><input type="checkbox" data-verhoog="${k}" id="${prefix}-verhoog-${k}" ${verhoog[k] ? 'checked' : ''}>${t}</label>`).join('');
}

// Leest een dag-rij terug in het schema; houdt minuten en RPE redelijk bij wisselen van soort.
function werkDagBij(schema, rij, veld) {
  const i = +rij.dataset.dag;
  const dag = schema.dagen[i];
  const waarde = rij.querySelector(`[data-veld="${veld}"]`).value;
  if (veld === 'soort') {
    dag.soort = waarde;
    if (waarde === 'rust') { dag.minuten = 0; dag.rpe = 1; }
    else if (waarde === 'licht') { dag.minuten = dag.minuten || 30; dag.rpe = 3; }
    else { dag.minuten = dag.minuten || 30; if (dag.rpe < 3) dag.rpe = 5; }
    rij.outerHTML = dagVelden(dag, i, rij.closest('[data-prefix]')?.dataset.prefix || 'vrij');
  } else if (veld === 'minuten') dag.minuten = Math.max(0, Math.min(240, Math.round(getal(waarde) ?? 0)));
  else dag.rpe = +waarde;
}

function principesHTML(uitkomst, alleen = null) {
  return `<ul class="tw-principes">${uitkomst.filter(p => !alleen || alleen.includes(p.id)).map(p =>
    `<li class="tw-${p.status}"><span class="tw-sym" aria-hidden="true">${SYMBOOL[p.status]}</span><div><strong>${p.naam}: ${OORDEEL[p.status]}.</strong> ${esc(p.tekst)}</div></li>`).join('')}</ul>`;
}

function vrijBeeld() {
  const uitkomst = analyseer(staat.schema);
  const mark = [...new Set(uitkomst.filter(p => p.status === 'fout').flatMap(p => p.dagen))];
  const s = samenvatting(staat.schema);
  toonBeeld(weekHTML(staat.schema, {markeer:mark, titel:'Jouw week'}) + legendaHTML(),
    `Jouw week: ${s.training} trainingen, ${s.minuten} minuten, ${s.punten} punten (minuten × RPE), ${s.zwaar} zware ${s.zwaar === 1 ? 'dag' : 'dagen'}. Een ! betekent: kijk naar de feedback.`);
  return uitkomst;
}

function hartslagHTML() {
  const h = staat.hartslag;
  const leeftijd = getal(h.leeftijd), rust = getal(h.rust), gemeten = getal(h.max);
  let uit = '<p class="small">Vul je leeftijd en rusthartslag in.</p>';
  if (leeftijd && rust && rust > 30 && rust < 110 && leeftijd >= 8 && leeftijd <= 90) {
    const s = schatMax(leeftijd);
    const max = gemeten && gemeten > rust + 40 && gemeten < 240 ? gemeten : s.schatting;
    const noot = gemeten && max === gemeten ? 'Je gebruikt je eigen gemeten maximum.' :
      `Geschat maximum: 220 − ${leeftijd} = ${s.schatting}. ${ONZEKER_MAX}${s.jong ? ` Bij jou kan het maximum ergens tussen ${s.laag} en ${s.hoog} liggen.` : ''} Let dus vooral op RPE en de praattest.`;
    uit = `<p class="small">${noot}</p>${zonesHTML(rust, max)}`;
  }
  return uit;
}

function renderVrij() {
  const root = $('#vrij-inhoud');
  const modus = staat.vrijModus;
  root.innerHTML = `<section class="card">
      <div class="kop"><h2>${modus === 'schema' ? 'Maak je eigen trainingsschema' : 'Grafieken onderzoeken'}</h2>
      <details class="info"><summary aria-label="Hulp">?</summary><div><p>Hier zijn geen opgaven en geen score. ${modus === 'schema' ?
        'Vul je week in. Bij elke wijziging krijg je feedback per trainingsprincipe. Je schema blijft bewaard op dit apparaat.' :
        'Verander de schuiven en kijk wat er in de grafiek gebeurt. De sporters en getallen zijn bedacht voor de les.'}</p></div></details></div>
      <div class="seg" role="group" aria-label="Wat wil je doen?">
        <button type="button" data-modus="schema" aria-pressed="${modus === 'schema'}">Schema maken</button>
        <button type="button" data-modus="grafieken" aria-pressed="${modus === 'grafieken'}">Grafieken onderzoeken</button>
      </div></section><div id="vrij-werk" class="tw-stapel"></div>`;
  root.querySelectorAll('[data-modus]').forEach(b => b.onclick = () => {
    staat.vrijModus = b.dataset.modus;
    render();
    root.querySelector(`[data-modus="${b.dataset.modus}"]`).focus();
  });
  $('#disclaimer').hidden = modus !== 'schema';
  if (modus === 'grafieken') return renderGrafieken($('#vrij-werk'));
  renderSchemabouwer($('#vrij-werk'));
}

function renderGrafieken(root) {
  const module = grafiekModules.find(m => m.id === staat.grafiek) || grafiekModules[0];
  root.innerHTML = `<section class="card"><div class="pick"><label class="picklabel" for="grafiekkeuze">Kies een grafiek <span>(${grafiekModules.length} grafieken)</span></label>
      <div class="pickrow"><select id="grafiekkeuze">${opties(grafiekModules.map(m => [m.id, m.name]), module.id)}</select></div></div>
      <p>${esc(module.intro)}</p><div class="sport-controls" id="instellingen"></div></section>
    ${module.task ? `<section class="card"><h3>Onderzoek</h3><p>${esc(module.task)}</p></section>` : ''}`;
  $('#grafiekkeuze').onchange = e => { staat.grafiek = e.target.value; render(); $('#grafiekkeuze').focus(); };
  grafieken.controls($('#instellingen', root), module);
  toonBeeld('', '', true);
  grafieken.show(module, 'vrij', 0, false);
}

function renderSchemabouwer(root) {
  const sch = staat.schema;
  root.innerHTML = `<section class="card">
      <h3><span class="num">1</span> Kies je doel en je beginpunt</h3>
      <div class="tw-twee">
        <label class="sport-field">Mijn doel<select id="doel">${opties(Object.entries(DOELEN), sch.doel)}</select></label>
        <label class="sport-field">Wat doe ik nu?<select id="niveau">${opties(Object.entries(NIVEAUS).map(([k, n]) => [k, n.naam]), sch.niveau)}</select></label>
      </div></section>
    <section class="card" data-prefix="vrij">
      <div class="kop"><h3><span class="num">2</span> Vul je week in</h3>
      <details class="info"><summary aria-label="Hulp bij RPE">?</summary><div><p>RPE is hoe zwaar het voelt, van 1 tot 10. Bij 5–6 kun je nog praten, maar niet zingen. Bij 7–8 lukt nog maar een paar woorden. Een dag met RPE 7 of hoger telt als zware dag.</p></div></details></div>
      <div id="weekvelden">${sch.dagen.map((d, i) => dagVelden(d, i, 'vrij')).join('')}</div></section>
    <section class="card"><h3><span class="num">3</span> Volgende week</h3><p>Wat maak je volgende week zwaarder?</p>
      <div id="verhoogvelden">${verhoogVelden(sch.verhoog, 'vrij')}</div></section>
    <section class="card" aria-labelledby="fb-kop"><h3 id="fb-kop">Feedback per trainingsprincipe</h3><div id="feedback" aria-live="polite"></div>
      <div class="sport-actions"><button type="button" class="btn" id="afdrukken">Afdrukken</button>
        <button type="button" class="btn sec" id="voorbeeld-cardio">Voorbeeld cardio</button>
        <button type="button" class="btn sec" id="voorbeeld-kracht">Voorbeeld kracht</button>
        <button type="button" class="btn sec" id="leeg">Leeg schema</button></div>
      <p class="small" id="schemamelding" role="status"></p></section>
    <details class="card uitklap" id="hartslagkaart"><summary>Extra: jouw hartslagzones</summary>
      <div class="tw-twee">
        <label class="sport-field">Leeftijd<input type="number" inputmode="numeric" id="hs-leeftijd" min="8" max="90" value="${esc(staat.hartslag.leeftijd)}"></label>
        <label class="sport-field">Rusthartslag<input type="number" inputmode="numeric" id="hs-rust" min="35" max="110" value="${esc(staat.hartslag.rust)}"></label>
        <label class="sport-field">Gemeten maximum (als je dat weet)<input type="number" inputmode="numeric" id="hs-max" min="120" max="230" value="${esc(staat.hartslag.max)}"></label>
      </div><div id="hartslaguit">${hartslagHTML()}</div></details>`;
  const ververs = () => {
    bewaar(SLEUTEL.schema, staat.schema);
    $('#feedback').innerHTML = principesHTML(vrijBeeld());
  };
  ververs();
  $('#doel').onchange = e => { staat.schema.doel = e.target.value; ververs(); };
  $('#niveau').onchange = e => { staat.schema.niveau = e.target.value; ververs(); };
  $('#weekvelden').addEventListener('change', e => {
    const veld = e.target.dataset.veld;
    if (!veld) return;
    const rij = e.target.closest('.tw-rij');
    const dagIndex = rij.dataset.dag;
    werkDagBij(staat.schema, rij, veld);
    if (veld === 'soort') $(`#vrij-soort-${dagIndex}`).focus();
    ververs();
  });
  $('#weekvelden').addEventListener('input', e => {
    if (e.target.dataset.veld !== 'minuten') return;
    werkDagBij(staat.schema, e.target.closest('.tw-rij'), 'minuten');
    ververs();
  });
  $('#verhoogvelden').onchange = e => { staat.schema.verhoog[e.target.dataset.verhoog] = e.target.checked; ververs(); };
  const laadSchema = (schema, melding) => {
    staat.schema = kopie(schema);
    renderSchemabouwer(root);
    $('#schemamelding').textContent = melding;
    $('#doel').focus();
  };
  $('#voorbeeld-cardio').onclick = () => laadSchema(VOORBEELDEN.cardio.schema, 'Het voorbeeld voor cardio staat in je schema. Pas het gerust aan.');
  $('#voorbeeld-kracht').onclick = () => laadSchema(VOORBEELDEN.kracht.schema, 'Het voorbeeld voor kracht staat in je schema. Pas het gerust aan.');
  $('#leeg').onclick = () => laadSchema(leegSchema(staat.schema.doel, staat.schema.niveau), 'Je schema is leeg. Begin bij maandag.');
  $('#afdrukken').onclick = drukAf;
  $('#hartslagkaart').addEventListener('input', () => {
    staat.hartslag = {leeftijd:$('#hs-leeftijd').value, rust:$('#hs-rust').value, max:$('#hs-max').value};
    bewaar(SLEUTEL.hartslag, staat.hartslag);
    $('#hartslaguit').innerHTML = hartslagHTML();
  });
}

function drukAf() {
  const sch = staat.schema;
  const disclaimer = $('#disclaimer').cloneNode(true);
  disclaimer.removeAttribute('id');
  disclaimer.removeAttribute('aria-labelledby');
  disclaimer.hidden = false;
  disclaimer.querySelector('h2').removeAttribute('id');
  const afdruk = $('#afdruk');
  afdruk.innerHTML = `<h1>Mijn trainingsschema</h1>
    <p><strong>Doel:</strong> ${esc(DOELEN[sch.doel])} · <strong>Beginpunt:</strong> ${esc(NIVEAUS[sch.niveau].naam)}</p>
    <table><thead><tr><th>Dag</th><th>Soort</th><th>Minuten</th><th>RPE</th><th>Punten</th></tr></thead><tbody>
    ${sch.dagen.map((d, i) => `<tr><td>${DAGEN[i]}</td><td>${esc(SOORTEN[d.soort].naam)}</td><td>${d.soort === 'rust' ? '–' : d.minuten}</td><td>${SOORTEN[d.soort].training ? d.rpe : '–'}</td><td>${belasting(d) || '–'}</td></tr>`).join('')}
    </tbody></table>
    <p><strong>Volgende week:</strong> ${esc(verhoogTekst(sch.verhoog))}</p>
    <h2>Feedback</h2>${principesHTML(analyseer(sch))}
    <p class="tw-bron">Gemaakt met Trainen en conditie op Oefenlab (jtreinders.nl).</p>`;
  afdruk.prepend(disclaimer);
  window.print();
}

/* ---------- Uitleg ---------- */

const {UitlegHulp} = window;
function stopAuto() { clearInterval(staat.auto); staat.auto = null; }
/* Opent een leerling hulp, dan stopt Speel alles af: anders verdwijnt de hulp bij de volgende stap. */
document.addEventListener('click', event => {
  if (!staat.auto || !event.target.closest('.uh-knop')) return;
  stopAuto();
  const knop = $('#alle-stappen');
  if (knop) knop.textContent = '▶ Speel alles af';
});

function renderUitleg(focus) {
  const root = panelen.uitleg;
  const stap = UITLEG[staat.stap];
  const laatste = staat.stap === UITLEG.length - 1;
  root.innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${staat.stap + 1} van ${UITLEG.length}<span class="wdots" role="group" aria-label="Uitlegstappen">${UITLEG.map((s, i) =>
      `<button type="button" data-stap="${i}" class="${i < staat.stap ? 'done' : ''} ${i === staat.stap ? 'on' : ''}" aria-label="Stap ${i + 1}: ${esc(s.titel)}" ${i === staat.stap ? 'aria-current="step"' : ''}></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3><span class="num">${staat.stap + 1}</span> ${esc(stap.titel)}</h3>${stap.tekst}</div>
    ${UitlegHulp.html(stap.id, UITLEGHULP, {titel: esc(stap.titel), laatste})}
    ${laatste ? `<div class="sport-actions"><button type="button" class="btn sec" data-voorbeeld="cardio">Zet cardio in de schemabouwer</button>
      <button type="button" class="btn sec" data-voorbeeld="kracht">Zet kracht in de schemabouwer</button></div>
      <p class="fb hint"><strong>Let op:</strong> dit zijn oefenschema's, geen advies voor jou. Vraag eerst advies aan je docent LO of een trainer als je echt gaat trainen.</p>` : ''}
    <div class="sport-actions">
      <button type="button" class="btn sec" id="stap-terug" ${staat.stap === 0 ? 'disabled' : ''}>← Vorige</button>
      <button type="button" class="btn" id="stap-verder" ${laatste ? 'disabled' : ''}>Volgende →</button>
      ${reduce.matches ? '' : `<button type="button" class="btn sec" id="alle-stappen">${staat.auto ? 'Pauzeren' : '▶ Speel alles af'}</button>`}
    </div></section>`;
  UITLEGBEELD[stap.beeld]();
  if (stap.beeld === 'herstel') tekenvlak.insertAdjacentHTML('beforeend', vergelijkHerstelGrafieken());
  grafiekvlak.hidden = true; tekenvlak.hidden = false; bijschrift.hidden = false;
  bijschrift.textContent = stap.bijschrift;
  const naar = (n, doel) => { stopAuto(); staat.stap = Math.max(0, Math.min(UITLEG.length - 1, n)); zetHash(); renderUitleg(doel); };
  root.querySelectorAll('[data-stap]').forEach(b => b.onclick = () => naar(+b.dataset.stap, '[aria-current=step]'));
  $('#stap-terug').onclick = () => naar(staat.stap - 1, '#stap-terug');
  $('#stap-verder').onclick = () => naar(staat.stap + 1, '#stap-verder');
  $('.wdots', root).onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    naar(staat.stap + (e.key === 'ArrowRight' ? 1 : -1), '[aria-current=step]');
  };
  root.querySelectorAll('[data-voorbeeld]').forEach(b => b.onclick = () => {
    staat.schema = kopie(VOORBEELDEN[b.dataset.voorbeeld].schema);
    bewaar(SLEUTEL.schema, staat.schema);
    staat.vrijModus = 'schema';
    kiesTab('vrij');
    $('#schemamelding').textContent = `Het voorbeeld voor ${b.dataset.voorbeeld} staat in je schema. Pas het gerust aan.`;
    $('#doel').focus();
  });
  UitlegHulp.koppel({gaNaar: id => { naar(UITLEG.findIndex(s => s.id === id)); focusKop(root); }});
  const speel = $('#alle-stappen');
  if (speel) speel.onclick = () => {
    if (staat.auto) stopAuto();
    else {
      staat.stap = 0;
      staat.auto = setInterval(() => {
        if (staat.stap >= UITLEG.length - 1) stopAuto(); else staat.stap++;
        zetHash();
        renderUitleg(document.activeElement?.id === 'alle-stappen' ? '#alle-stappen' : null);
      }, 9000);
    }
    renderUitleg('#alle-stappen');
  };
  if (focus) {
    const doel = $(focus, root);
    (doel && !doel.disabled ? doel : $('[aria-current=step]', root)).focus({preventScroll:true});
  }
}
document.addEventListener('visibilitychange', () => { if (document.hidden && staat.auto) { stopAuto(); if (staat.tab === 'uitleg') renderUitleg(); } });

/* ---------- Oefenen ---------- */

const RONDE = 6, BEHEERST = 5;
const HULP = ['Met hulp', 'Minder hulp', 'Zelfstandig'];
const NIVEAU = [
  {id:'herkennen', titel:'Herkennen', zin:'Principes, FITT, zones en energiesystemen herkennen.', ex:'Mila loopt elke week 5 minuten langer. Welk principe?'},
  {id:'rekenen', titel:'Rekenen met je hartslag', zin:'Een doelhartslag uitrekenen met Karvonen en de zone bepalen.', ex:'60 + 0,50 × (200 − 60) = ?'},
  {id:'beoordelen', titel:'Schema\'s beoordelen', zin:'Wat klopt er niet aan het schema? Klik de dag of het blok aan.', ex:'Sam traint drie zware dagen achter elkaar.'},
  {id:'verbeteren', titel:'Zelf verbeteren', zin:'Pas een schema aan tot het principe klopt.', ex:'Geef Sam een hersteldag.'}
];

function maakRekenVraag(soort) {
  const rust = 50 + Math.floor(Math.random() * 7) * 5;
  const max = 185 + Math.floor(Math.random() * 5) * 5;
  if (soort === 'karvonen') return {soort, rust, max, procent:kies([50, 60, 65, 70, 75, 80])};
  if (soort === 'zone') {
    let hartslag, z;
    do { hartslag = rust + 20 + Math.floor(Math.random() * (max - rust - 25)); z = zoneVan(rust, max, hartslag); }
    while (!z.zone || ZONES.some(zz => Math.abs(z.procent - zz.van) < 4 || Math.abs(z.procent - zz.tot) < 4));
    return {soort, rust, max, hartslag};
  }
  return Math.random() < .5 ? {soort:'max', leeftijd:kies([35, 40, 45, 50, 55])} : {soort:'jong', leeftijd:kies([13, 14, 15, 16])};
}

function maakVragen(niveau) {
  if (niveau === 'herkennen') return husselen(HERKENNEN).slice(0, RONDE).map(v => ({soort:'mc', ...v, opties:husselen(v.opties)}));
  if (niveau === 'rekenen') return ['karvonen','zone','karvonen','max','zone','karvonen'].map(maakRekenVraag);
  const opgaven = husselen(SCHEMA_OPGAVEN).slice(0, RONDE);
  if (niveau === 'beoordelen') return opgaven.map(o => ({soort:'beoordeel', ...o, principes:husselen(Object.keys(PRINCIPE_UITLEG))}));
  return opgaven.map(o => ({soort:'verbeter', ...o, werk:kopie(o.schema)}));
}

function startRonde(niveau) {
  staat.ronde = {niveau, vragen:maakVragen(niveau), i:0, hulp:0, reeks:0, goed:0, fout:0, hints:0, uitslag:[], ...nieuweVraagstaat()};
  render();
  focusKop(panelen.oefen);
}

function nieuweVraagstaat() {
  return {stap:0, gemist:false, opgelost:false, fb:'', fbSoort:'', gekozen:[], gekozenDagen:[], dag:null, melding:''};
}

function renderOefen() {
  const r = staat.ronde;
  if (!r) return renderLeerpad();
  if (r.i >= RONDE) return renderResultaat();
  renderVraag();
}

function renderLeerpad() {
  const root = panelen.oefen;
  const volgende = NIVEAU.find(n => !staat.voortgang[n.id]?.beheerst) || NIVEAU[0];
  root.innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p>Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp. Een ronde heeft ${RONDE} vragen. Heb je er ${BEHEERST} foutloos, dan beheers je het niveau.</p>
    <ol class="path">${NIVEAU.map((n, i) => {
      const p = staat.voortgang[n.id] || {};
      return `<li class="${p.beheerst ? 'mastered' : ''} ${n === volgende ? 'next' : ''}"><span class="lvnum">${p.beheerst ? '✓' : i + 1}</span>
        <div class="lvtxt"><strong>${n.titel}</strong><span>${n.zin}</span><span class="ex">${esc(n.ex)}</span></div>
        <div class="lvact"><button type="button" class="btn sec" data-start="${n.id}">Start<span class="sr-only"> ${n.titel}</span></button>
        <span class="small">${p.beste != null ? `Beste ronde: ${p.beste} van ${RONDE} foutloos` : 'Nog niet gedaan'}</span></div></li>`;
    }).join('')}</ol></section>`;
  root.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(b.dataset.start));
  toonBeeld(`<div class="tw-leeg"><b aria-hidden="true">?</b>Kies een niveau. Bij de vragen zie je hier een schema of de hartslagzones.</div>`, 'Kies een niveau op het leerpad.');
}

function hulpStipjes(hulp) {
  return `<span class="sup" title="Hoeveel hulp je krijgt">${[0,1,2].map(k => `<i class="${k <= 2 - hulp ? 'on' : ''}"></i>`).join('')} ${HULP[hulp]}</span>`;
}

function zetFb(soort, html) {
  const r = staat.ronde;
  r.fb = html; r.fbSoort = soort;
  const el = $('#vraagfb');
  if (el) { el.className = 'fb ' + soort; el.innerHTML = html; }
}

function fout(html) {
  const r = staat.ronde;
  if (!r.gemist) r.fout++;
  r.gemist = true;
  zetFb('bad', `<strong>Niet goed.</strong> ${html}`);
}

function goed(html) {
  const r = staat.ronde;
  r.opgelost = true;
  r.fb = `<strong>Goed!</strong> ${html}`; r.fbSoort = 'good';
  renderVraag();
  $('#volgende-vraag')?.focus({preventScroll:true});
}

function volgendeStap(html) {
  const r = staat.ronde;
  r.stap++;
  r.fb = `<strong>Goed!</strong> ${html}`; r.fbSoort = 'good';
  renderVraag();
  const veld = panelen.oefen.querySelector('.step:last-of-type input, .step:last-of-type button.choice:not(:disabled)');
  veld?.focus({preventScroll:true});
}

function hint(tekst) {
  staat.ronde.hints++;
  zetFb('hint', `<strong>Hint.</strong> ${tekst}`);
}

function gaVerder() {
  const r = staat.ronde;
  r.uitslag.push({vraag:vraagTitel(r.vragen[r.i]), goed:!r.gemist});
  if (!r.gemist) r.goed++;
  let melding = '';
  if (r.gemist) {
    r.reeks = 0;
    if (r.hulp > 0) { r.hulp--; melding = `Bij de volgende vraag krijg je meer hulp: ${HULP[r.hulp]}.`; }
  } else if (++r.reeks >= (r.hulp === 0 ? 2 : 3) && r.hulp < 2) {
    r.hulp++; r.reeks = 0; melding = `Goed bezig! Bij de volgende vraag krijg je minder hulp: ${HULP[r.hulp]}.`;
  }
  r.i++;
  Object.assign(r, nieuweVraagstaat(), {melding});
  if (r.vragen[r.i]?.soort === 'verbeter') r.vragen[r.i].werk = kopie(r.vragen[r.i].schema);
  if (r.i >= RONDE) {
    const p = staat.voortgang[r.niveau] || {};
    staat.voortgang[r.niveau] = {beste:Math.max(p.beste ?? 0, r.goed), beheerst:p.beheerst || r.goed >= BEHEERST};
    bewaar(SLEUTEL.voortgang, staat.voortgang);
  }
  render();
  focusKop(panelen.oefen);
}

function vraagTitel(v) {
  if (v.soort === 'mc') return v.vraag;
  if (v.soort === 'karvonen') return `Doelhartslag bij ${v.procent}% (rust ${v.rust}, max ${v.max})`;
  if (v.soort === 'zone') return `Zone bij ${v.hartslag} slagen (rust ${v.rust}, max ${v.max})`;
  if (v.soort === 'max') return `Maximale hartslag van iemand van ${v.leeftijd}`;
  if (v.soort === 'jong') return `Maximale hartslag als je ${v.leeftijd} bent`;
  return `Schema van ${v.wie}: ${PRINCIPES[v.principe].toLowerCase()}`;
}

function renderResultaat() {
  const r = staat.ronde;
  const root = panelen.oefen;
  const beheerst = r.goed >= BEHEERST;
  root.innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${r.goed}</b>foutloos</div><div><b>${r.fout}</b>met een fout</div><div><b>${r.hints}</b>hints</div></div>
    <p><strong>${beheerst ? 'Niveau beheerst.' : 'Nog niet gehaald.'}</strong> ${beheerst ? 'Ga verder met het volgende niveau.' : `Je had ${r.goed} van ${RONDE} foutloos. Oefen dit niveau nog een keer.`}</p>
    <ul class="reslist">${r.uitslag.map(u => `<li><span class="mk" aria-hidden="true">${u.goed ? '✓' : '✗'}</span><span class="sr-only">${u.goed ? 'Foutloos' : 'Met een fout'}: </span>${esc(u.vraag)}</li>`).join('')}</ul>
    <div class="sport-actions"><button type="button" class="btn" id="nog-eens">Nog een ronde</button><button type="button" class="btn sec" id="naar-pad">Naar het leerpad</button></div></section>`;
  $('#nog-eens').onclick = () => startRonde(r.niveau);
  $('#naar-pad').onclick = () => { staat.ronde = null; render(); focusKop(root); };
  toonBeeld(`<div class="tw-leeg"><b aria-hidden="true">${beheerst ? '✓' : '…'}</b>${beheerst ? 'Niveau beheerst.' : 'Nog één ronde?'}</div>`, `Resultaat: ${r.goed} van ${RONDE} foutloos.`);
}

function stapKaart(nr, titel, inhoud, klaar) {
  return `<section class="card step ${klaar ? 'done' : ''}"><h3><span class="num">${klaar ? '✓' : nr}</span> ${titel}</h3>${inhoud}</section>`;
}

function invoerForm(id, label, eenheid, klaar, waarde = '') {
  return `<form class="inrow" data-form="${id}"><label for="${id}" class="sr-only">${label}</label>
    <input id="${id}" inputmode="decimal" autocomplete="off" value="${esc(waarde)}" ${klaar ? 'disabled' : ''} aria-label="${label}"><span>${eenheid}</span>
    ${klaar ? '' : '<button type="submit" class="btn">Controleer</button>'}</form>`;
}

function keuzes(id, lijst, klaar, gekozen = []) {
  return `<div class="choices" data-keuze="${id}">${lijst.map(([waarde, tekst, isGoed], i) => {
    const cls = klaar && isGoed ? 'ok' : gekozen.includes(i) ? 'no' : '';
    return `<button type="button" class="choice ${cls}" data-i="${i}" ${klaar || gekozen.includes(i) ? 'disabled' : ''}>${cls === 'ok' ? '✓ ' : cls === 'no' ? '✗ ' : ''}${esc(tekst)}</button>`;
  }).join('')}</div>`;
}

function renderVraag() {
  const r = staat.ronde;
  const v = r.vragen[r.i];
  const n = NIVEAU.find(x => x.id === r.niveau);
  const root = panelen.oefen;
  const bouw = {mc:vraagMC, karvonen:vraagKarvonen, zone:vraagZone, max:vraagMax, jong:vraagJong, beoordeel:vraagBeoordeel, verbeter:vraagVerbeter}[v.soort];
  const {prompt, stappen, hintTekst, beeld, na} = bouw(v, r);
  const hintKnop = !r.opgelost && r.hulp < 2 && hintTekst;
  root.innerHTML = `<div class="qhead"><span>${NIVEAU.indexOf(n) + 1}. ${n.titel} · vraag ${r.i + 1} van ${RONDE}</span>${hulpStipjes(r.hulp)}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    ${r.melding ? `<p class="fb info">${esc(r.melding)}</p>` : ''}
    <div class="prompt"><h2 class="ask">${prompt}</h2></div>
    ${stappen}
    <div class="fb ${r.fbSoort}" id="vraagfb" role="status">${r.fb}</div>
    <div class="sport-actions">
      ${hintKnop ? '<button type="button" class="btn sec" id="hintknop">Hint</button>' : ''}
      ${r.opgelost ? `<button type="button" class="btn" id="volgende-vraag">${r.i === RONDE - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : ''}
    </div>`;
  $('#stop').onclick = () => { staat.ronde = null; render(); focusKop(root); };
  if (hintKnop) $('#hintknop').onclick = () => hint(hintTekst);
  $('#volgende-vraag') && ($('#volgende-vraag').onclick = gaVerder);
  toonBeeld(beeld.html, beeld.tekst);
  na?.(root);
}

function koppelKeuze(root, id, lijst, bijGoed) {
  const box = root.querySelector(`[data-keuze="${id}"]`);
  if (!box) return;
  box.querySelectorAll('button').forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    const [, , isGoed, feedback] = lijst[i];
    if (isGoed) return bijGoed(feedback);
    staat.ronde.gekozen.push(i);
    b.disabled = true; b.classList.add('no'); b.textContent = '✗ ' + b.textContent;
    fout(`${esc(feedback)} Kies opnieuw.`);
    box.querySelector('button:not(:disabled)')?.focus();
  });
}

function koppelInvoer(root, id, controle) {
  const form = root.querySelector(`[data-form="${id}"]`);
  if (!form) return;
  form.onsubmit = e => {
    e.preventDefault();
    const waarde = getal(form.querySelector('input').value);
    if (waarde == null) return zetFb('hint', '<strong>Vul een getal in.</strong> Gebruik alleen cijfers.');
    controle(waarde);
  };
}

const dichtbij = (a, b, marge = 1) => Math.abs(a - b) <= marge;
const rond = x => Math.round(x * 10) / 10;

function vraagMC(v, r) {
  const lijst = v.opties.map(([tekst, isGoed, fb], i) => [i, tekst, isGoed, fb]);
  const beeldId = {zones:'zones', fitt:'fitt', energie:'energie', progressie:'progressie', adaptatie:'adaptatie'}[v.beeld];
  return {
    prompt:esc(v.vraag), hintTekst:v.hint,
    stappen:stapKaart(1, 'Kies het goede antwoord', keuzes('mc', lijst, r.opgelost, r.gekozen), r.opgelost),
    beeld:{html:`<div class="tw-leeg"><b aria-hidden="true">?</b>Denk eerst zelf na. Na je antwoord zie je hier een beeld dat erbij hoort.</div>`, tekst:'Het beeld verschijnt na je antwoord.'},
    na(root) {
      koppelKeuze(root, 'mc', lijst, fb => goed(esc(fb)));
      if (r.opgelost && beeldId) {
        UITLEGBEELD[beeldId]();
        bijschrift.textContent = UITLEG.find(u => u.beeld === beeldId)?.bijschrift || '';
      }
    }
  };
}

function vraagKarvonen(v, r) {
  const {reserve, deel, doel} = karvonen(v.rust, v.max, v.procent);
  const p = v.procent / 100;
  const plan = r.hulp === 0 ? ['reserve','deel','doel'] : r.hulp === 1 ? ['reserve','doel'] : ['doel'];
  const titels = {reserve:'Bereken de hartslagreserve: max − rust', deel:`Bereken ${v.procent}% van de reserve`, doel:r.hulp === 0 ? 'Tel de rusthartslag erbij op' : 'Bereken de doelhartslag'};
  const juist = {reserve, deel, doel};
  const stappen = plan.slice(0, r.stap + 1).map((s, k) => stapKaart(k + 1, titels[s],
    invoerForm('in-' + s, titels[s], 'slagen/min', k < r.stap || r.opgelost, k < r.stap || r.opgelost ? fmt(rond(juist[s])) : ''), k < r.stap || r.opgelost)).join('');
  const controles = {
    reserve(x) {
      if (dichtbij(x, reserve, .5)) return volgendeStap(`De reserve is ${v.max} − ${v.rust} = ${reserve}.`);
      if (dichtbij(x, v.max + v.rust)) return fout('Je telde op. De reserve is het verschil: max − rust.');
      if (dichtbij(x, v.max)) return fout('Je vergat de rusthartslag eraf te halen. Reken max − rust.');
      fout(`Reken ${v.max} − ${v.rust}.`);
    },
    deel(x) {
      if (dichtbij(x, deel)) return volgendeStap(`${fmt(p, 2)} × ${reserve} = ${fmt(rond(deel))}.`);
      if (dichtbij(x, p * v.max)) return fout(`Je nam ${v.procent}% van het maximum. Neem het percentage van de reserve (${reserve}).`);
      fout(`${v.procent}% is ${fmt(p, 2)}. Reken ${fmt(p, 2)} × ${reserve}.`);
    },
    doel(x) {
      if (dichtbij(x, doel)) return goed(`Doel = ${v.rust} + ${fmt(p, 2)} × (${v.max} − ${v.rust}) = ${fmt(rond(doel))} slagen per minuut.`);
      if (dichtbij(x, deel)) return fout('Je vergat de rusthartslag erbij op te tellen. Doel = rust + % × reserve.');
      if (dichtbij(x, p * v.max)) return fout('Je nam een percentage van je maximale hartslag. Karvonen gebruikt de reserve: rust + % × (max − rust).');
      if (dichtbij(x, reserve)) return fout('Dat is de hele reserve. Neem er eerst het percentage van en tel dan de rusthartslag erbij op.');
      fout('Gebruik doel = rust + % × (max − rust). Reken stap voor stap.');
    }
  };
  return {
    prompt:`Rusthartslag ${v.rust}, maximale hartslag ${v.max}. Wat is de doelhartslag bij ${v.procent}% van de hartslagreserve?`,
    hintTekst:{reserve:'De reserve is de ruimte tussen rust en maximum.', deel:`${v.procent}% = ${fmt(p, 2)}. Vermenigvuldig dat met de reserve.`, doel:'Doel = rust + % × (max − rust).'}[plan[Math.min(r.stap, plan.length - 1)]],
    stappen,
    beeld:{html:zonesHTML(v.rust, v.max, {verberg:!r.opgelost}), tekst:r.opgelost ? `Doelhartslag ${fmt(rond(doel))}: zone ${zoneVan(v.rust, v.max, doel).zone?.naam.toLowerCase()}.` : 'Hartslagzones. De hartslaggetallen zie je na je antwoord.'},
    na(root) { const s = plan[r.stap]; if (!r.opgelost) koppelInvoer(root, 'in-' + s, controles[s]); }
  };
}

function vraagZone(v, r) {
  const z = zoneVan(v.rust, v.max, v.hartslag);
  const procent = z.procent;
  const metStap = r.hulp === 0;
  const zoneStap = metStap ? 1 : 0;
  const naarMax = ZONES.find(zz => 100 * v.hartslag / v.max < zz.tot) || ZONES.at(-1);
  const lijst = ZONES.map((zz, i) => [i, `${zz.naam} (${zz.van}–${zz.tot}%)`, zz.id === z.zone.id,
    zz.id === naarMax.id && zz.id !== z.zone.id ? 'Je rekende met een percentage van je maximum. Zones gaan hier over de hartslagreserve: (hartslag − rust) ÷ (max − rust).' :
    zz.van > procent ? 'Die zone is te hoog. Reken het percentage van de reserve uit.' : 'Die zone is te laag. Reken het percentage van de reserve uit.']);
  let stappen = '';
  if (metStap) stappen += stapKaart(1, 'Welk percentage van de reserve is dat? (hartslag − rust) ÷ (max − rust) × 100',
    invoerForm('in-procent', 'Percentage van de reserve', '%', r.stap > 0, r.stap > 0 ? fmt(Math.round(procent)) : ''), r.stap > 0);
  if (r.stap >= zoneStap) stappen += stapKaart(zoneStap + 1, 'Kies de zone', keuzes('zone', lijst, r.opgelost, r.gekozen), r.opgelost);
  return {
    prompt:`Rusthartslag ${v.rust}, maximale hartslag ${v.max}. Tijdens het lopen meet je ${v.hartslag} slagen per minuut. In welke zone zit je?`,
    hintTekst:metStap && r.stap === 0 ? `Reken (${v.hartslag} − ${v.rust}) ÷ (${v.max} − ${v.rust}) × 100.` : 'Reken eerst uit welk percentage van de reserve het is. Vergelijk dat met de grenzen van de zones.',
    stappen,
    beeld:{html:zonesHTML(v.rust, v.max, {verberg:!r.opgelost, markeer:r.opgelost ? z.zone.id : null}), tekst:r.opgelost ? `${v.hartslag} slagen is ${fmt(Math.round(procent))}% van de reserve: zone ${z.zone.naam.toLowerCase()}.` : 'Hartslagzones als percentage van de reserve.'},
    na(root) {
      koppelInvoer(root, 'in-procent', x => {
        if (dichtbij(x, procent, 1.5)) return volgendeStap(`(${v.hartslag} − ${v.rust}) ÷ ${v.max - v.rust} × 100 ≈ ${fmt(Math.round(procent))}%.`);
        if (dichtbij(x, 100 * v.hartslag / v.max, 1.5)) return fout('Je deelde door het maximum. Deel door de reserve (max − rust) en haal eerst de rust van je hartslag af.');
        fout(`Reken (${v.hartslag} − ${v.rust}) ÷ (${v.max} − ${v.rust}) × 100.`);
      });
      koppelKeuze(root, 'zone', lijst, () => goed(`${v.hartslag} slagen is ongeveer ${fmt(Math.round(procent))}% van de reserve. Dat is zone ${z.zone.naam.toLowerCase()}: ${z.zone.praat.toLowerCase()}`));
    }
  };
}

function vraagMax(v, r) {
  const oud = 220 - v.leeftijd;
  const lijst = [[0, 'Het kan er wel 10 slagen of meer naast zitten', true, 'De formule geeft een gemiddelde. Bij één persoon kan het flink afwijken.'],
    [1, 'Het klopt precies', false, 'Een formule geeft een gemiddelde van veel mensen. Bij één persoon kan het flink afwijken.'],
    [2, 'Het klopt altijd tot op 1 slag', false, 'Zo precies is geen enkele formule. De afwijking is vaak 10 slagen of meer.']];
  const lijstH = husselen(lijst);
  let stappen = stapKaart(1, 'Wat geeft 220 − leeftijd?', invoerForm('in-max', 'Uitkomst van 220 min leeftijd', 'slagen/min', r.stap > 0, r.stap > 0 ? oud : ''), r.stap > 0);
  if (r.stap > 0) stappen += stapKaart(2, 'Hoe zeker is dit getal?', keuzes('zeker', v.lijst ||= lijstH, r.opgelost, r.gekozen), r.opgelost);
  return {
    prompt:`Een docent LO is ${v.leeftijd} jaar. Hij schat zijn maximale hartslag met 220 − leeftijd.`,
    hintTekst:r.stap === 0 ? `Reken 220 − ${v.leeftijd}.` : 'Een formule geeft een gemiddelde van veel mensen.',
    stappen,
    beeld:{html:`<div class="tw-leeg"><b aria-hidden="true">${r.stap > 0 ? oud : '?'}</b>${r.stap > 0 ? `220 − ${v.leeftijd} = ${oud}. ${ONZEKER_MAX}` : 'Maximale hartslag schatten'}</div>`, tekst:'Maximale hartslag schatten met een formule.'},
    na(root) {
      koppelInvoer(root, 'in-max', x => {
        if (dichtbij(x, oud, 0)) return volgendeStap(`220 − ${v.leeftijd} = ${oud}.`);
        if (dichtbij(x, 220 + v.leeftijd, 0)) return fout('Je telde op. Haal de leeftijd van 220 af.');
        fout(`Reken 220 − ${v.leeftijd}.`);
      });
      koppelKeuze(root, 'zeker', v.lijst || lijstH, fb => goed(esc(fb)));
    }
  };
}

function vraagJong(v, r) {
  const ruw = 220 - v.leeftijd;
  v.lijst ||= husselen([[0, `220 − ${v.leeftijd} geeft ongeveer ${ruw}, maar bij jou kan het 15 tot 20 slagen hoger of lager zijn`, true, 'Voor jongeren bestaat geen betrouwbare formule. 220 − leeftijd is alleen een ruwe schatting. Daarom gebruik je ook RPE en de praattest.'],
    [1, `Precies ${ruw}, want 220 − ${v.leeftijd} = ${ruw}`, false, 'Zo precies is de formule niet. Voor jongeren bestaat geen betrouwbare formule. Het echte maximum kan flink hoger of lager zijn.'],
    [2, 'Dat kun je alleen met een formule weten, dus de uitkomst klopt', false, 'Een formule geeft een gemiddelde van veel mensen. Je echte maximum kun je alleen zeker weten door het te meten bij een heel zware inspanning.']]);
  return {
    prompt:`Je bent ${v.leeftijd} jaar. Wat kun je zeggen over je maximale hartslag?`,
    hintTekst:'Is er voor jongeren een formule die goed werkt?',
    stappen:stapKaart(1, 'Kies het beste antwoord', keuzes('jong', v.lijst, r.opgelost, r.gekozen), r.opgelost),
    beeld:{html:`<div class="tw-leeg"><b aria-hidden="true">?</b>Maximale hartslag bij jongeren</div>`, tekst:'Maximale hartslag bij jongeren.'},
    na(root) { koppelKeuze(root, 'jong', v.lijst, fb => goed(esc(fb))); }
  };
}

function schemaInfo(v) {
  return `${v.intro ? esc(v.intro) + ' ' : ''}Doel: ${esc(DOELEN[v.schema.doel].toLowerCase())}. Beginpunt: ${esc(NIVEAUS[v.schema.niveau].naam.toLowerCase())}.`;
}

function weekKnoppen(schema, {gekozen = [], goedeKeuze = null, uit = false, actief = null} = {}) {
  const knop = (sleutel, inhoud, label) => {
    const no = gekozen.includes(sleutel), ok = goedeKeuze === sleutel;
    return `<button type="button" class="tw-dagknop ${no ? 'no' : ''} ${ok ? 'ok' : ''} ${actief === sleutel ? 'actief' : ''}" data-sleutel="${sleutel}" aria-label="${esc(label)}" ${uit || no ? 'disabled' : ''} ${actief === sleutel ? 'aria-pressed="true"' : actief !== null ? 'aria-pressed="false"' : ''}>${inhoud}</button>`;
  };
  return `<div class="tw-knopweek">${schema.dagen.map((d, i) => knop(i,
    `<strong>${DAGKORT[i]}</strong><span>${SOORTEN[d.soort].kort}</span><span>${d.soort === 'rust' ? '–' : SOORTEN[d.soort].training ? `${d.minuten}′ · RPE ${d.rpe}` : `${d.minuten}′`}</span>`,
    `${DAGEN[i]}: ${dagTekst(d)}`)).join('')}
    ${knop('blok', `<strong>Volgende week</strong><span>${esc(verhoogTekst(schema.verhoog))}</span>`, `Volgende week: ${verhoogTekst(schema.verhoog)}`)}</div>`;
}

function vraagBeoordeel(v, r) {
  const klikGoed = r.stap > 0;
  const gevonden = klikGoed ? r.dag : null;
  const lijst = v.principes.map((id, i) => [i, PRINCIPES[id], id === v.principe, `${PRINCIPE_UITLEG[id]} Dat is hier in orde.`]);
  let stappen = stapKaart(1, 'Klik op de dag of het blok waar het misgaat',
    weekKnoppen(v.schema, {gekozen:r.gekozenDagen || [], goedeKeuze:gevonden, uit:klikGoed}), klikGoed);
  if (klikGoed) stappen += stapKaart(2, 'Welk principe gaat hier mis?', keuzes('principe', lijst, r.opgelost, r.gekozen), r.opgelost);
  const markeer = r.opgelost ? v.goed : [];
  return {
    prompt:`Wat klopt er niet aan het schema van ${esc(v.wie)}? ${schemaInfo(v)}`,
    hintTekst:v.hint,
    stappen,
    beeld:{html:weekHTML(v.schema, {markeer, titel:`Schema van ${v.wie}`}) + legendaHTML(), tekst:r.opgelost ? v.waarom : `Het schema van ${v.wie}. Zoek wat er niet klopt.`},
    na(root) {
      root.querySelectorAll('.tw-knopweek button').forEach(b => b.onclick = () => {
        const s = b.dataset.sleutel === 'blok' ? 'blok' : +b.dataset.sleutel;
        if (v.goed.includes(s)) { r.dag = s; return volgendeStap(esc(v.waarom)); }
        (r.gekozenDagen ||= []).push(s);
        b.disabled = true; b.classList.add('no');
        fout(s === 'blok' ? `Het blok "Volgende week" is hier in orde. ${r.hulp === 0 ? esc(v.hint) : 'Kijk naar de dagen.'}` :
          `Op ${DAGEN[s].toLowerCase()} zit het probleem niet. ${r.hulp === 0 ? esc(v.hint) : 'Kijk naar het doel, de RPE en de rustdagen.'}`);
      });
      koppelKeuze(root, 'principe', lijst, () => goed(`Het gaat om ${PRINCIPES[v.principe].toLowerCase()}. ${esc(PRINCIPE_UITLEG[v.principe])}`));
    }
  };
}

function vraagVerbeter(v, r) {
  const werk = v.werk;
  const actief = r.dag;
  let editor = '<p class="small">Klik op een dag of op het blok "Volgende week" om het te veranderen.</p>';
  if (actief === 'blok') editor = `<fieldset class="tw-rij"><legend>Volgende week</legend>${verhoogVelden(werk.verhoog, 'oefen')}</fieldset>`;
  else if (actief !== null) editor = `<div data-prefix="oefen">${dagVelden(werk.dagen[actief], actief, 'oefen')}</div>`;
  const stappen = stapKaart(1, 'Verander het schema', `${weekKnoppen(werk, {actief, uit:r.opgelost})}
    <div id="editor" class="tw-editor">${r.opgelost ? '' : editor}</div>
    ${r.opgelost ? '' : `<div class="sport-actions"><button type="button" class="btn" id="controleer-schema">Controleer</button><button type="button" class="btn sec" id="opnieuw-schema">Opnieuw</button></div>`}`, r.opgelost);
  return {
    prompt:`${esc(v.opdracht)} ${schemaInfo(v)}`,
    hintTekst:v.hint,
    stappen,
    beeld:{html:weekHTML(werk, {titel:`Schema van ${v.wie}`}) + legendaHTML(), tekst:`Het schema van ${v.wie}, met jouw veranderingen.`},
    na(root) {
      root.querySelectorAll('.tw-knopweek button').forEach(b => b.onclick = () => {
        r.dag = b.dataset.sleutel === 'blok' ? 'blok' : +b.dataset.sleutel;
        renderVraag();
        root.querySelector('#editor select, #editor input')?.focus();
      });
      const ed = root.querySelector('#editor');
      const verversBeeld = () => { tekenvlak.innerHTML = weekHTML(werk, {titel:`Schema van ${v.wie}`}) + legendaHTML();
        const knop = root.querySelector(`.tw-knopweek [data-sleutel="${actief}"]`);
        if (knop && actief !== 'blok') knop.innerHTML = `<strong>${DAGKORT[actief]}</strong><span>${SOORTEN[werk.dagen[actief].soort].kort}</span><span>${werk.dagen[actief].soort === 'rust' ? '–' : SOORTEN[werk.dagen[actief].soort].training ? `${werk.dagen[actief].minuten}′ · RPE ${werk.dagen[actief].rpe}` : `${werk.dagen[actief].minuten}′`}</span>`;
        if (knop && actief === 'blok') knop.innerHTML = `<strong>Volgende week</strong><span>${esc(verhoogTekst(werk.verhoog))}</span>`; };
      ed?.addEventListener('change', e => {
        if (e.target.dataset.verhoog) werk.verhoog[e.target.dataset.verhoog] = e.target.checked;
        else if (e.target.dataset.veld) {
          werkDagBij(werk, e.target.closest('.tw-rij'), e.target.dataset.veld);
          if (e.target.dataset.veld === 'soort') $(`#oefen-soort-${actief}`)?.focus();
        }
        verversBeeld();
      });
      ed?.addEventListener('input', e => { if (e.target.dataset.veld === 'minuten') { werkDagBij(werk, e.target.closest('.tw-rij'), 'minuten'); verversBeeld(); } });
      $('#opnieuw-schema') && ($('#opnieuw-schema').onclick = () => { v.werk = kopie(v.schema); r.dag = null; r.fb = ''; r.fbSoort = ''; renderVraag(); });
      $('#controleer-schema') && ($('#controleer-schema').onclick = () => {
        const uitkomst = analyseer(werk);
        const doel = uitkomst.find(p => p.id === v.principe);
        if (werk.doel !== v.schema.doel) return fout('Het doel moet hetzelfde blijven.');
        if (doel.status !== 'goed') return fout(`${PRINCIPES[v.principe]}: ${esc(doel.tekst)}`);
        const kapot = uitkomst.find(p => ['overload','specificiteit','herstel','progressie'].includes(p.id) && p.status === 'fout');
        if (kapot) return fout(`${PRINCIPES[v.principe]} klopt nu, maar ${kapot.naam.toLowerCase()} gaat mis: ${esc(kapot.tekst)}`);
        goed(`${PRINCIPES[v.principe]} klopt nu. ${esc(doel.tekst)}`);
      });
    }
  };
}

/* ---------- start ---------- */

$('#modelgrenzen').innerHTML = `
  <h3>Wat leert de leerling?</h3>
  <p>Trainingsprincipes (overload, progressie, specificiteit, herstel), FITT, RPE en hartslagzones toepassen in een eenvoudig weekschema. Past bij vmbo LO1/K/7 en LO2/K/11, havo/vwo BSM D2 (een trainingsprogramma ontwerpen) en biologie BI/K/8, BI/K/9 en BI/K/11.</p>
  <h3>Hoe de feedback werkt</h3>
  <ul><li><strong>Overload</strong>: het aantal trainingsminuten vergeleken met het gekozen beginpunt (ongeveer 30, 120 of 240 minuten per week). Minder of gelijk = te licht; meer dan 2 × beginpunt + 90 minuten = te veel ineens. Minstens één training met RPE 5 of hoger. Deze grenzen zijn een eigen vuistregel voor de les, geen norm uit de literatuur.</li>
  <li><strong>Specificiteit</strong>: verhouding duur/interval/sport tegenover kracht, passend bij het doel. Bij kracht minstens 2 sessies per week (NSCA, ACSM).</li>
  <li><strong>Herstel</strong>: geen rustdag, drie dagen met RPE ≥ 7 achter elkaar, of krachttraining voor het hele lichaam op twee opeenvolgende dagen. De week loopt rond (zondag → maandag). Vier of meer zware dagen geeft een waarschuwing.</li>
  <li><strong>Progressie</strong>: precies één van duur, frequentie of intensiteit verhogen. Kracht: 5–10 % zwaarder als het goed gaat (NSCA 2009); volwassenen 2–10 % (ACSM 2009).</li>
  <li><strong>Beweegrichtlijn</strong>: gemiddeld bewegen per dag in het schema en het aantal keer kracht of sport met RPE ≥ 5, vergeleken met de richtlijn voor jongeren (elke dag een uur, 3 × per week spier- en botversterkend).</li>
  <li><strong>Belasting</strong> = minuten × RPE (sessie-RPE volgens Foster).</li></ul>
  <h3>Hartslag</h3>
  <p>Zones als percentage van de hartslagreserve volgens de ACSM-indeling (10e editie): licht 30–39 %, matig 40–59 %, zwaar 60–84 %, zeer zwaar 85–100 %. De RPE-waarden op de schaal 1–10 en de praattest zijn een benadering; ACSM gebruikt de Borg-schaal 6–20. De app schat de maximale hartslag overal met 220 − leeftijd (bewuste keuze voor één bekende formule, ook in de calculator). Bij elke uitkomst staat dat die onzeker is en dat er voor jongeren geen betrouwbare formule bestaat. De spreiding bij volwassenen is ongeveer 10–12 slagen (Roy &amp; McCrory). Voor volwassenen is 208 − 0,7 × leeftijd (Tanaka e.a., 2001) iets nauwkeuriger; die formule staat bewust niet in de leerlingtekst. Bij jongeren onder 18 hangt het maximum nauwelijks af van de leeftijd: gemiddeld ongeveer 197, met een spreiding van ongeveer 180–215 (Gelbart e.a., 2017). De calculator toont voor jongeren daarom een marge van 20 slagen rond 220 − leeftijd.</p>
  <h3>Voorbeeldschema's</h3>
  <p>Het cardioschema (wandelen en joggen afwisselen) is een eigen uitwerking van de beweegrichtlijn, geen bronschema. Het krachtschema volgt de richtlijnen van de NSCA voor jongeren: toezicht, warming-up, eerst techniek, 1–3 series van 6–15 herhalingen, 2–3 keer per week op niet-opeenvolgende dagen.</p>
  <h3>Grafieken</h3>
  <p>De grafieken in de Uitleg en bij <em>Grafieken onderzoeken</em> zijn vereenvoudigde lesmodellen met bedachte getallen. De tijdas bij aanpassing en herstel is fictief. De sporters zijn bedacht. Er wordt niets van de leerling verstuurd; het schema, de hartslaginvoer en de voortgang staan alleen in de browser (localStorage).</p>
  <h3>Rekenregels van de grafieken</h3>
  <ul><li><strong>Energie.</strong> Drie positieve, tijdafhankelijke bijdragen samen op 100 %. Intensiteit = percentage van de maximale inspanning. Coëfficiënten gekozen om overlap te tonen, niet geijkt.</li>
  <li><strong>Hartslag.</strong> Doel = rust + fractie × (maximum − rust), met een exponentiële overgang.</li>
  <li><strong>Belasting.</strong> Minuten × RPE; restbelasting neemt af met een tijdconstante van 1,35 dagen.</li>
  <li><strong>Interval.</strong> Geleverd vermogen = gevraagd × (1 − 0,34 × vermoeidheidsfractie).</li>
  <li><strong>Adaptatie.</strong> Een positieve en een snellere negatieve exponentiële bijdrage tellen op.</li></ul>
  <h3>Bronnen</h3><ul>
  <li><a href="https://www.gezondheidsraad.nl/sites/default/files/grpublication/samenvatting_beweegrichtlijnen_2017_1.pdf">Gezondheidsraad (2017) · Beweegrichtlijnen, samenvatting</a></li>
  <li><a href="https://www.who.int/europe/news-room/fact-sheets/item/physical-activity">WHO (2020) · richtlijnen bewegen, factsheet</a></li>
  <li><a href="https://dxpprod.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf">NSCA (2009) · Youth resistance training</a></li>
  <li><a href="https://sfu.ca/~ryand/kin343/ACSMresistance.pdf">ACSM (2009) · Progression models in resistance training</a></li>
  <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8581515/">Overzicht intensiteitsindelingen ACSM en ESSA (tabel 1)</a></li>
  <li><a href="https://doi.org/10.1016/S0735-1097(00)01054-8">Tanaka, Monahan &amp; Seals (2001) · leeftijd en maximale hartslag</a></li>
  <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4831892">Roy &amp; McCrory (2015) · formules voor de maximale hartslag</a></li>
  <li><a href="https://ore.exeter.ac.uk/repository/handle/10871/22287">Gelbart e.a. (2017) · maximale hartslag bij kinderen en jongeren</a></li>
  <li><a href="https://doi.org/10.2165/00007256-200131100-00003">Gastin (2001) · samenwerking van de energiesystemen</a></li>
  <li><a href="https://doi.org/10.1097/00005768-199703000-00018">Swain &amp; Leutholtz (1997) · hartslagreserve</a></li>
  <li><a href="https://doi.org/10.2165/11317780-000000000-00000">Borresen &amp; Lambert · trainingsbelasting</a></li>
  <li><a href="https://doi.org/10.1080/15438629109511936">Morton (1991) · trainingsrespons modelleren</a></li></ul>`;

leesHash();
const terug = UitlegHulp.hervat(), hervatStap = UITLEG.findIndex(s => s.id === terug);
if (hervatStap >= 0) { staat.tab = 'uitleg'; staat.stap = hervatStap; }
render();
