import { storage, STORE } from './model.js';
import { fmt, modules } from './lessen.js';
import { maakOefenen } from '../oefenen/oefenen.js';
import { oefenmodules, naarLab } from './oefenmodel.js';
import { chart, drawings, lossData, metrics, reactions } from './beeld.js';

import { BREED, HOOG, binnentekst, tekenBinnenin } from './binnenin.js';
import { maakDetailkaart } from '../machines/detailkaart.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = selector => document.querySelector(selector);
const ids = Object.keys(modules);
const tabs = ['vrij', 'uitleg', 'oefen'];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clock = window.OefenlabAnimatie;
const free = Object.fromEntries(ids.map(id => [id, { ...modules[id].defaults }]));
const lessons = Object.fromEntries(ids.map(id => [id, { step: 0, example: null }]));
const views = Object.fromEntries(ids.map(id => [id, 'Doorsnede']));
let id = ids[0];
let tab = 'vrij';
let playback = null;
let visible = true;


function route() {
  const [nextId, nextTab] = location.hash.slice(1).split('/');
  return { id: ids.includes(nextId) ? nextId : ids[0], tab: tabs.includes(nextTab) ? nextTab : 'vrij' };
}

function go(nextId, nextTab, focus) {
  stopPlayback();
  id = nextId;
  tab = nextTab;
  const hash = `#${id}/${tab}`;
  if (location.hash !== hash) history.pushState(null, '', hash);
  render();
  if (focus) $(focus)?.focus();
}

function params() {
  if (tab === 'oefen') {
    const ov = oefen.view();
    return ov ? naarLab(modules[id], ov.params) : { ...modules[id].defaults };
  }
  if (tab === 'uitleg') {
    const lesson = lessons[id];
    const mod = modules[id];
    const changes = lesson.example === null ? mod.steps[lesson.step][2] : mod.examples[lesson.example][1];
    return { ...mod.defaults, ...changes };
  }
  return free[id];
}

const plotViews = {
  zonnepanelen: ['Opbrengstgrafiek'], 'pv-installaties': ['PV-curve', 'IV-curve'],
  windenergie: ['Vermogenscurve'], elektrolyse: ['H₂-productie', 'Energiegebruik'],
  energieopslag: ['Vergelijkingsgrafiek'], energiesysteem: ['Uurvermogen', 'Voorraad'],
};

function updateViews() {
  const active = views[id];
  const choices = ['Doorsnede', ...plotViews[id], 'Energiebalans'];
  $('#views').innerHTML = choices.map(view =>
    `<button type="button" class="chipbtn" data-view="${view}" aria-pressed="${view === active}">${view}</button>`).join('');
}

function metricList(rows, ov = null) {
  return `<dl class="meter-grid">${rows.map(([name, value, units, digits]) => {
    const dek = ov?.dek.has(name);
    return `<div class="${dek ? 'oef-dek' : ''} ${ov?.markeer === name ? 'oef-markeer' : ''}"><dt>${name}</dt><dd>${dek
      ? '<span aria-hidden="true">?</span><span class="oef-sr">afgedekt</span>' : `${fmt(value, digits)} <span>${units}</span>`}</dd></div>`;
  }).join('')}</dl>`;
}

function breakdown(id, p, r) {
  const [unit, data] = lossData(id, p, r);
  const total = data.reduce((sum, [, value]) => sum + value, 0);
  const base = id === 'energiesysteem' ? 'Etmaalproductie + beginvoorraad' : id === 'pv-installaties' ? 'Beschikbaar DC op MPP' : 'Invoer';
  return `<section class="balance"><h3>Energiebalans</h3><p>${base} <strong>${fmt(total)} ${unit}</strong></p>
    <div class="stack" aria-hidden="true">${data.map(([, value, color]) =>
      `<span style="flex: ${total ? value : 0};background:${color}"></span>`).join('')}</div>
    <dl class="balance-key">${data.map(([name, value, color]) =>
      `<div><dt><i style="--key:${color}"></i>${name}</dt><dd>${fmt(value)} ${unit}</dd></div>`).join('')}</dl>
    ${id === 'energiesysteem' ? '<p class="small">Tekort is onvervulde vraag. Het hoort niet bij de verdeling van de beschikbare energie.</p>' : ''}
    ${id === 'energieopslag' && r.spec.output === 'warmte' ? '<p class="small">De nuttige uitvoer bestaat uit warmte.</p>' : ''}
    </section>`;
}
function comparison(p) {
  return `<details class="data-table"><summary>Vergelijk de vier routes</summary>
    <div tabindex="0" role="region" aria-label="Vergelijking van energieopslag" class="table-wrap">
      <table><thead><tr><th scope="col">Route</th><th scope="col">Uitvoer</th><th scope="col">Energie</th><th scope="col">Rendement</th></tr></thead>
      <tbody>${Object.entries(STORE).map(([technology, spec]) => {
        const r = storage({ ...p, technology });
        return `<tr><th scope="row">${spec.label}</th><td>${spec.output}</td><td>${fmt(r.useful)} kWh</td><td>${fmt(r.eta * 100)}%</td></tr>`;
      }).join('')}</tbody></table>
    </div></details>`;
}

function systemTable(r, hour) {
  const row = r.rows[hour];
  return `<h3>Uurmeting · ${String(hour).padStart(2, '0')}:00–${String(hour + 1).padStart(2, '0')}:00</h3>
    ${metricList([['Zon', row.sun, 'kW'], ['Wind', row.turbine, 'kW'], ['Vraag', row.demand, 'kW'],
      ['Laden', row.charge, 'kW'], ['Ontladen', row.discharge, 'kW'], ['Voorraad aan einde uur', row.soc, 'kWh'],
      ['Ongebruikt', row.excess, 'kWh'], ['Tekort', row.shortage, 'kWh']])}
    <details class="data-table"><summary>Meetreeks van 24 uur</summary>
      <div tabindex="0" role="region" aria-label="Uurmeetwaarden" class="table-wrap"><table>
        <thead><tr><th scope="col">Uur</th><th scope="col">Productie (kW)</th><th scope="col">Vraag (kW)</th>
          <th scope="col">Laden (kW)</th><th scope="col">Ontladen (kW)</th><th scope="col">Eindvoorraad (kWh)</th>
          <th scope="col">Tekort (kWh)</th><th scope="col">Ongebruikt (kWh)</th></tr></thead>
        <tbody>${r.rows.map(t => `<tr class="${t.hour === hour ? 'current-hour' : ''}"><th scope="row">${t.hour}:00</th>
          ${['generation','demand','charge','discharge','soc','shortage','excess'].map(key => `<td>${fmt(t[key], 2)}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div></details>`;
}

function caption(id, p, r) {
  switch (id) {
    case 'zonnepanelen': return `Het paneel levert ${fmt(r.power)} W bij ${fmt(p.temperature)} °C en ${p.shade}% schaduw. In ${fmt(p.hours)} uur geeft dat ${fmt(r.energy)} kWh.`;
    case 'pv-installaties': return `De panelen staan in ${p.wiring}. Het werkpunt ligt op ${fmt(r.work.x)} V. ${r.diode ? 'De diode om de beschaduwde groep geleidt.' : 'Er loopt geen stroom door de bypass van de beschaduwde groep.'}`;
    case 'windenergie': return `${r.state}. Bij ${fmt(p.speed)} m/s levert de rotor ${fmt(r.shaft)} kW aan de as. De generator levert ${fmt(r.power)} kW elektrisch.`;
    case 'elektrolyse': return `De stack maakt ${fmt(r.hydrogenRate, 3)} kg H₂ per uur. De positieve anode geeft O₂ af. H₂ ontstaat aan de negatieve kathode.`;
    case 'energieopslag': return `${r.spec.label} geeft na ${fmt(p.hours)} uur ${fmt(r.useful)} kWh als ${r.spec.output} terug.`;
    default: break;
  }
  const row = r.rows[p.hour];
  return `Om ${p.hour}:00 is de productie ${fmt(row.generation)} kW en de vraag ${fmt(row.demand)} kW. ${row.charge
    ? 'De opslag laadt.' : row.discharge ? 'De opslag levert.' : 'De opslag staat stil.'}
    ${row.shortage ? `In dit uur blijft ${fmt(row.shortage)} kWh onvervuld.` : ''}`.trim();
}

// Detailkaart onder de metingen: wat er in de zonnecel, de elektrolyser of de brandstofcel gebeurt.
const binnentitels = { zon: 'Kijk in een zonnecel', pem: 'Kijk in de elektrolyser', stroom: 'Kijk in de brandstofcel', uit: 'Kijk in de cel en de tank' };
function binnenin() {
  if (tab === 'oefen') return null;
  const p = params();
  if (id === 'zonnepanelen') return { soort: 'zon', licht: p.sun / 1200 * (1 - p.shade / 100) };
  if (id === 'elektrolyse') return { soort: 'pem', stand: p.current > 0 ? 'splitsen' : 'uit', tempo: p.current / 160 };
  if (id !== 'energieopslag' || p.technology !== 'waterstof') return null;
  const r = modules[id].run(p), vol = p.input > 0;
  return { soort: 'pem', stand: vol && p.phase === 'laden' ? 'splitsen' : vol && p.phase === 'ontladen' ? 'stroom' : 'uit',
    tempo: p.input / 500, tank: Math.min(1, (p.phase === 'laden' ? r.charged : r.stored) / 313) };
}
let binnenkaart = null, binnensleutel = '';
function werkBinnenBij() {
  const stand = binnenin(), sleutel = JSON.stringify(stand);
  if (!binnenkaart || sleutel === binnensleutel) return;
  binnensleutel = sleutel;
  if (stand) $('#binnenin h2').textContent = binnentitels[stand.soort === 'zon' ? 'zon' : stand.stand === 'stroom' ? 'stroom' : stand.stand === 'uit' && stand.tank !== undefined ? 'uit' : 'pem'];
  binnenkaart();
}

function draw() {
  werkBinnenBij();
  const stage = $('#stage');
  const box = $('#measurements');
  const oldDetails = [...box.querySelectorAll('details')].map((element) => element.open);
  const ov = tab === 'oefen' ? oefen.view() : null;
  $('#to-settings').hidden = tab !== 'vrij';
  const verberg = Boolean(ov?.dek.size);
  // Bij een vraag over de stand van het dak toont het beeld geen dak, anders verklapt het een antwoord.
  const p = verberg ? { ...params(), _verberg: true, _zonderDak: ov.dek.has('Richtingsfactor') } : params();
  const r = modules[id].run(p);
  // Tijdens een vraag met afgedekte meetwaarden blijft de doorsnede staan; grafieken en balans tonen pas daarna.
  $('#views').hidden = verberg;
  const active = verberg ? 'Doorsnede' : $('#views [aria-pressed=true]')?.dataset.view ?? 'Doorsnede';
  stage.innerHTML = active === 'Doorsnede' ? drawings[id](p, r) : active === 'Energiebalans'
    ? breakdown(id, p, r) : chart(id, p, r, active);
  const firstMetric = metrics(id, p, r)[0];
  const mobile = $('#mobile-meter');
  if (mobile) {
    const [label, value, unit, digits] = firstMetric;
    mobile.textContent = `${label} · ${fmt(value, digits)} ${unit}`;
  }
  // Tijdens een vraag kan het bijschrift het antwoord noemen; dan staat er een korte opdracht.
  const message = ov?.dek.size ? 'Beantwoord de vraag. Daarna zie je alle meetwaarden.' : caption(id, p, r);
  if ($('#caption').textContent !== message) $('#caption').textContent = message;
  box.innerHTML = `${metricList(metrics(id, p, r), ov)}
    ${id === 'elektrolyse' ? `<dl class="reactions">${reactions.map(([where, reaction]) => `<div><dt>${where}</dt><dd>${reaction}</dd></div>`).join('')}</dl>` : ''}
    ${verberg ? '' : id === 'energieopslag' ? comparison(p) : id === 'energiesysteem' ? systemTable(r, p.hour) : ''}`;
  [...box.querySelectorAll('details')].forEach((element, index) => { element.open = oldDetails[index] ?? false; });
}

function paramValue(setting, value) {
  if (setting.options) return setting.options.find(([key]) => key === value)?.[1];
  if (setting.key === 'hour') return `${String(value).padStart(2, '0')}:00`;
  return `${fmt(value)} ${setting.unit}`;
}

function renderFree() {
  const m = modules[id];
  const p = free[id];
  $('#werkblad').innerHTML = `<section class="card">
    <div class="kop"><h2>${m.title}</h2><details class="info"><summary aria-label="Meer over de meting">?</summary><p>${m.formula}</p></details></div>
    <p>Hier zijn geen opgaven en geen score. ${m.goal}</p>
    <p class="mobile-control mobile-meter" id="mobile-meter"></p>
    <div class="actions examples" aria-label="Voorbeeldinstellingen">${m.examples.map(([name], i) => `<button class="btn sec" data-example="${i}">${name}</button>`).join('')}</div>
    <div class="controls">${m.settings.map(setting => {
      const { key, label, options, min, max, step } = setting;
      return `<div class="control"><label for="param-${key}">${label}</label>${options
        ? `<select id="param-${key}" data-param="${key}">${options.map(([value, name]) =>
          `<option value="${value}" ${value === p[key] ? 'selected' : ''}>${name}</option>`).join('')}</select>`
        : `<output for="param-${key}" id="read-${key}">${paramValue(setting, p[key])}</output>
          <input id="param-${key}" type="range" min="${min}" max="${max}" step="${step}" value="${p[key]}"
            aria-valuetext="${paramValue(setting, p[key])}" data-param="${key}">`}
        </div>`;
    }).join('')}</div>
    <div class="actions">${id === 'energiesysteem' ? '<button class="btn" id="day-play">▶ Speel etmaal af</button>' : ''}
      <button class="btn sec" id="reset">Beginwaarden</button></div>
    </section>`;
  syncInputs();
  $('#werkblad').querySelectorAll('[data-example]').forEach(button => button.onclick = () => {
    stopPlayback();
    Object.assign(p, m.defaults, m.examples[Number(button.dataset.example)][1]);
    syncInputs();
    draw();
  });
  $('#reset').onclick = () => {
    stopPlayback();
    Object.assign(p, m.defaults);
    syncInputs();
    draw();
  };
  $('#werkblad').oninput = event => {
    if (!event.target.matches('[data-param]')) return;
    if (event.target.dataset.param === 'hour') stopPlayback();
    p[event.target.dataset.param] = event.target.type === 'range' ? Number(event.target.value) : event.target.value;
    syncInputs();
    draw();
  };
  if ($('#day-play')) $('#day-play').onclick = () => {
    if (playback) return stopPlayback();
    if (p.hour === 23) p.hour = 0;
    syncInputs();
    draw();
    $('#stage').scrollIntoView({ block: 'nearest' });
    startPlayback('day', () => {
      if (p.hour >= 23) return false;
      p.hour++;
      syncInputs();
      draw();
      return p.hour < 23;
    }, 750);
  };
}

function syncInputs() {
  for (const setting of modules[id].settings) {
    const field = $(`#param-${setting.key}`);
    const value = free[id][setting.key];
    field.value = value;
    if (!setting.options) {
      const text = paramValue(setting, value);
      $(`#read-${setting.key}`).value = text;
      field.setAttribute('aria-valuetext', text);
    }
    if (setting.key === 'voltage') field.disabled = free[id].tracking === 'mppt';
  }
  if ($('#day-play')) $('#day-play').hidden = reduced.matches;
}

function stopPlayback() {
  if (!playback) return;
  clock.clear(playback.job);
  playback = null;
  if ($('#day-play')) $('#day-play').textContent = '▶ Speel etmaal af';
  if ($('#lesson-play')) $('#lesson-play').textContent = '▶ Speel alles af';
}
function startPlayback(type, advance, delay) {
  if (reduced.matches) return;
  playback = { type, job: null };
  const button = type === 'day' ? $('#day-play') : $('#lesson-play');
  if (button) button.textContent = '⏸ Pauzeren';
  const loop = () => {
    if (document.hidden || (type === 'day' && !visible)) return schedule();
    if (advance()) schedule();
    else stopPlayback();
  };
  const schedule = () => { playback.job = clock.timeout(loop, delay); };
  schedule();
}

function showStep(step, focus) {
  Object.assign(lessons[id], { step, example: null });
  views[id] = step === 2 && id !== 'energieopslag' ? plotViews[id][0] : 'Doorsnede';
  renderLesson();
  updateViews();
  draw();
  if (focus) $('.step-index [aria-current=step]')?.focus();
}

// Naar een stap via zijn vaste id: vanuit een hulptekst, of terug van een ander lab.
function naarStap(stapId) {
  const doel = ids.find(key => modules[key].stapIds.includes(stapId));
  if (!doel) return;
  stopPlayback();
  if (doel !== id || tab !== 'uitleg') go(doel, 'uitleg');
  showStep(modules[doel].stapIds.indexOf(stapId), true);
}

function renderLesson() {
  const m = modules[id];
  const { step, example } = lessons[id];
  const [title, body] = m.steps[step];
  $('#werkblad').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="actions examples" aria-label="Voorbeelden">${m.examples.slice(0, 3).map(([name], i) =>
      `<button class="btn sec" data-example="${i}" aria-pressed="${example === i}">${name}</button>`).join('')}</div>
    <div class="step-index" aria-label="Uitlegstappen">${m.steps.map((_, i) => `<button type="button" class="chipbtn"
      data-step="${i}" aria-label="Stap ${i + 1}" ${step === i && example === null ? 'aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
    <div class="lesson-body" aria-live="polite"><p class="small">${example === null ? `Stap ${step + 1} van ${m.steps.length}` : 'Meetvoorbeeld'}</p>
    <h3>${example === null ? title : m.examples[example][0]}</h3>
    <p>${example === null ? body : m.goal + ' Bekijk de doorsnede en lees de meetwaarden af.'}</p></div>
    ${example === null ? UitlegHulp.html(m.stapIds[step], HULP, { titel: title, laatste: step === m.steps.length - 1 }) : ''}
    <div class="actions">
      <button id="lesson-prev" class="btn sec" ${step === 0 && example === null ? 'disabled' : ''}>← Vorige</button>
      <button id="lesson-next" class="btn" ${step === m.steps.length - 1 && example === null ? 'disabled' : ''}>Volgende →</button>
      <button id="lesson-play" class="btn sec" ${reduced.matches ? 'hidden' : ''}>${playback ? '⏸ Pauzeren' : '▶ Speel alles af'}</button>
    </div></section>
    <section class="card"><h2>Zo reken je</h2><p>${m.formula}</p><button class="btn sec" id="apply">Probeer deze instelling</button></section>`;
  $('#werkblad').querySelectorAll('[data-example]').forEach(button => button.onclick = () => {
    stopPlayback();
    const index = Number(button.dataset.example);
    lessons[id].example = index;
    views[id] = 'Doorsnede';
    renderLesson();
    updateViews();
    draw();
    $(`[data-example="${index}"]`).focus();
  });
  $('#werkblad').querySelectorAll('[data-step]').forEach(button => button.onclick = () => {
    stopPlayback();
    showStep(Number(button.dataset.step), true);
  });
  const move = diff => {
    stopPlayback();
    showStep(example === null ? Math.max(0, Math.min(step + diff, m.steps.length - 1)) : 0, true);
  };
  UitlegHulp.koppel({ gaNaar: naarStap });
  // wie hulp opent, leest: het automatisch afspelen stopt dan
  $('#werkblad .uhulp')?.addEventListener('click', event => { if (playback && event.target.closest('.uh-knop')) stopPlayback(); });
  $('#lesson-prev').onclick = () => move(-1);
  $('#lesson-next').onclick = () => move(1);
  $('#werkblad').onkeydown = event => {
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  $('#lesson-play').onclick = () => {
    if (playback) return stopPlayback();
    showStep(0, false);
    $('#lesson-play').focus();
    startPlayback('lesson', () => {
      const next = lessons[id].step + 1;
      if (next >= m.steps.length) return false;
      const focusedPlay = document.activeElement?.id === 'lesson-play';
      showStep(next, false);
      if (focusedPlay) $('#lesson-play').focus();
      return true;
    }, 6200);
  };
  $('#apply').onclick = () => {
    Object.assign(free[id], params());
    go(id, 'vrij', '#werkblad');
  };
}

// ---------- Oefenen op het model (gedeelde techniekmotor, zie ../oefenen/LEESMIJ.md) ----------
const NIVEAUS = [['0', 'Basis (vmbo)'], ['1', 'Gevorderd (mbo)'], ['2', 'Verdieping (hbo)']];
let niveau = 0;
try { niveau = Math.min(2, Math.max(0, Number(localStorage.getItem('duurzame-energielab-niveau')) || 0)); } catch { /* Opslag is optioneel. */ }
// Eén paneel en één motor: een lopende ronde blijft bewaard bij wisselen van tab of onderdeel.
const oefenpaneel = document.createElement('div');
const oefen = maakOefenen({ panel: oefenpaneel, lab: 'duurzame-energielab', niveau: () => niveau, vernieuw: () => { if (tab === 'oefen') draw(); } });

function renderExercise() {
  const worksheet = $('#werkblad');
  worksheet.innerHTML = `<div class="oef-niveaukeuze card"><label for="oef-niveau">Moeilijkheid</label>
      <select id="oef-niveau">${NIVEAUS.map(([v, t]) => `<option value="${v}" ${Number(v) === niveau ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <details class="info"><summary aria-label="Uitleg over de moeilijkheid">?</summary><p>Bij Basis oefen je met kijken, voorspellen en instellen. Bij Gevorderd en Verdieping reken je ook met de meetwaarden.</p></details></div>`;
  worksheet.append(oefenpaneel);
  $('#oef-niveau').onchange = event => {
    niveau = Number(event.target.value);
    try { localStorage.setItem('duurzame-energielab-niveau', String(niveau)); } catch { /* Opslag is optioneel. */ }
    oefen.toon(oefenmodules[id]);
  };
  oefen.toon(oefenmodules[id]);
}

function render() {
  $('#module').value = id;
  $('#prev-module').disabled = id === ids[0];
  $('#next-module').disabled = id === ids.at(-1);
  document.querySelectorAll('[data-tab]').forEach(button => {
    const active = button.dataset.tab === tab;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  const worksheet = $('#werkblad');
  worksheet.setAttribute('aria-labelledby', 'tab-' + tab);
  worksheet.oninput = null;
  worksheet.onkeydown = null;
  $('#score').hidden = true;
  const m = modules[id];
  $('#teacher-body').innerHTML = `<h3>${m.title}</h3><p>${m.limits}</p>
    <p>De doorsnede is schematisch. Bewegende streepjes geven richting en activiteit aan. Het zijn geen aantallen deeltjes of metingen van stroomsnelheid.</p>
    <p>Vmbo leest meters af en verklaart richting en eenheden. Mbo rekent aan vermogen en rendement.
    Hbo verdiept zich in werkpunten, modelaannames en energiebalansen.</p>
    <ul>${m.sources.map(([title, url]) => `<li><a href="${url}">${title}</a></li>`).join('')}</ul>`;
  if (tab === 'vrij') renderFree();
  else if (tab === 'uitleg') renderLesson();
  else renderExercise();
  updateViews();
  draw();
}

$('#module').innerHTML = ids.map(key => `<option value="${key}">${modules[key].title}</option>`).join('');
function changeModule(nextId) {
  go(nextId, tab);
}
$('#to-settings').onclick = () => $('#werkblad').focus();
$('#module').onchange = event => changeModule(event.target.value);
$('#prev-module').onclick = () => changeModule(ids[ids.indexOf(id) - 1]);
$('#next-module').onclick = () => changeModule(ids[ids.indexOf(id) + 1]);
$('.tabs').onclick = event => {
  const next = event.target.dataset.tab;
  if (next) go(id, next);
};
$('.tabs').onkeydown = event => {
  const key = event.key;
  const options = { ArrowRight: (tabs.indexOf(tab) + 1) % tabs.length,
    ArrowLeft: (tabs.indexOf(tab) + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
  if (!Object.hasOwn(options, key)) return;
  event.preventDefault();
  const next = tabs[options[key]];
  go(id, next, `#tab-${next}`);
};
$('#views').onclick = event => {
  const view = event.target.dataset.view;
  if (!view) return;
  views[id] = view;
  $('#views').querySelectorAll('[data-view]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.view === view)));
  draw();
};
function restoreRoute() {
  stopPlayback();
  ({ id, tab } = route());
  render();
}
addEventListener('popstate', restoreRoute);
addEventListener('hashchange', restoreRoute);
reduced.addEventListener('change', () => {
  stopPlayback();
  if ($('#day-play')) $('#day-play').hidden = reduced.matches;
  if ($('#lesson-play')) $('#lesson-play').hidden = reduced.matches;
});
const viewObserver = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  $('#stage').classList.toggle('out-of-view', !visible);
});
viewObserver.observe($('#stage'));
document.addEventListener('visibilitychange', () => {
  $('#stage').classList.toggle('page-hidden', document.hidden);
});
clock.restart = () => {
  if (tab === 'vrij' && id === 'energiesysteem') {
    stopPlayback();
    free[id].hour = 0;
    syncInputs();
  }
  draw();
};
restoreRoute();
const terugBij = UitlegHulp.hervat();
if (terugBij) naarStap(terugBij);
binnenkaart = maakDetailkaart($('#binnenin'), { titel: binnentitels.zon, breed: BREED, hoog: HOOG, teken: tekenBinnenin, tekst: binnentekst, haal: binnenin });
werkBinnenBij();
