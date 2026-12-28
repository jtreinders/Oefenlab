import { initial, models, STEP } from './model.js';
import { modules, questions } from './lessen.js';
import { mountDiagram, updateDiagram, moveDiagram, caption } from './beeld.js';
import { maakOefenen } from '../oefenen/oefenen.js';
import { oefenmodules, naarLab } from './oefenmodel.js';
import { keuzeHtml } from './installaties.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const modes = ['vrij', 'uitleg', 'oefenen'];
const colors = ['#a93919', '#17638e', '#216a4c'];
const patterns = ['', '7 4', '2 4'];
const number = (value, digits = 1) => value.toLocaleString('nl-NL', { maximumFractionDigits: digits });
const formatted = (value, unit, digits) => `${number(value, digits)}${unit ? ` ${unit}` : ''}`;

const states = Object.fromEntries(Object.entries(modules).map(([id, module]) => [id, {
  free: makeRun(id, module.defaults), lesson: 0, lessonExample: 0, chart: 0, view: 'diagram',
}]));

let id, mode;
let pipes = [];
let previousArt;
let playing = !reduced.matches;
let lessonPlay = false;
let elapsed = 0;
let tick = 0;
let lastFrame = 0;
let lastLesson = 0;

const svg = $('#doorsnede');
const viewer = document.querySelector('.viewer-card');
const panel = $('#werkblad');
const moduleNav = $('#modules');
const tabs = [...document.querySelectorAll('[role="tab"]')];

function makeRun(moduleId, p) {
  const state = initial(moduleId, p);
  return { p: { ...p }, state, fault: '', time: 0, history: [{ t: 0, ...models[moduleId](p, state, 0) }] };
}

function readRoute() {
  const [nextId, nextMode] = location.hash.slice(1).split('/');
  return {
    id: Object.hasOwn(modules, nextId) ? nextId : 'cv',
    mode: modes.includes(nextMode) ? nextMode : 'vrij',
  };
}

function route() {
  const next = readRoute();
  if (id === next.id && mode === next.mode) return;
  id = next.id;
  mode = next.mode;
  lessonPlay = false;
  tick = 0;
  render();
}

function go(nextId, nextMode) {
  location.hash = `${nextId}/${nextMode}`;
  route();
}

function render() {
  const module = modules[id];
  moduleNav.innerHTML = keuzeHtml('installatietechnieklab', id, mode);
  tabs.forEach(tab => {
    const selected = tab.dataset.mode === mode;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `tab-${mode}`);
  $('#modelgrens').textContent = module.limit;
  if (mode === 'vrij') renderFree();
  if (mode === 'uitleg') renderLesson();
  if (mode === 'oefenen') renderExercise();
  updateViewer();
}

function help(text) {
  return `<details class="help"><summary aria-label="Hulp">?</summary><p>${text}</p></details>`;
}

function controlMarkup(control, p) {
  const { key, label, options, unit, min, max, step } = control;
  if (options) {
    return `<div class="instelling"><label for="p-${key}">${label}</label>
      <select id="p-${key}" data-control="${key}">${options.map(([value, name], i) =>
        `<option value="${i}" ${value === p[key] ? 'selected' : ''}>${name}</option>`).join('')}</select></div>`;
  }
  const value = unit === '%' ? p[key] * 100 : p[key];
  const scale = unit === '%' ? 100 : 1;
  return `<div class="instelling"><label for="p-${key}">${label}</label>
    <output id="out-${key}" aria-live="off">${formatted(value, unit, 3)}</output>
    <input type="range" id="p-${key}" data-control="${key}" min="${min * scale}" max="${max * scale}"
      step="${step * scale}" value="${value}" aria-valuetext="${formatted(value, unit, 3)}"></div>`;
}

function renderFree() {
  const module = modules[id];
  const run = states[id].free;
  panel.innerHTML = `
    <article class="card">
      <h2>${module.title}</h2><p>Hier zijn geen opgaven en geen score. ${module.goal}</p>
      <label for="preset">Kies een beginsituatie</label>
      <select class="pick" id="preset">
        ${module.presets.map(([label], i) => `<option value="${i}">${label}</option>`).join('')}
        <option value="custom" disabled>Eigen instellingen</option>
      </select>
      <details class="help"><summary aria-label="Voorspel eerst">?</summary><p><strong>Voorspel eerst.</strong> ${module.prediction}</p><p>${module.help}</p></details>
    </article>
    <article class="card">
      <h3>Instellingen</h3>
      <div class="instellingen">${module.controls.map(c => controlMarkup(c, run.p)).join('')}</div>
    </article>
    <article class="card">
      <h3>Meetwaarden</h3>
      <dl class="metingen">${module.meters.map(m => `<div><dt>${m.label}</dt><dd id="meter-${m.key}"></dd></div>`).join('')}</dl>
      ${module.terms ? help(module.terms) : ''}
    </article>
    <article class="card">
      <h3>Virtuele storingsdiagnose</h3>
      <p>Vergelijk de metingen met en zonder storing bij dezelfde instellingen. Test daarna je verklaring in Oefenen.</p>
      <button class="btn sec" id="fault" type="button" aria-pressed="${Boolean(run.fault)}">${run.fault ? 'Storing actief' : 'Storing uit'}</button>
      <div id="vergelijking"></div>
    </article>`;

  $('#preset').value = run.preset ?? (id === 'warmtenet' ? '1' : '0');
  $('#preset').addEventListener('change', event => {
    const index = Number(event.target.value);
    states[id].free = makeRun(id, { ...module.defaults, ...module.presets[index][1] });
    states[id].free.preset = String(index);
    render();
    $('#preset').focus();
  });
  panel.querySelector('.instellingen').addEventListener('input', event => {
    const control = module.controls.find(c => c.key === event.target.dataset.control);
    if (!control) return;
    const { key, options, unit } = control;
    if (options) run.p[key] = options[Number(event.target.value)][0];
    else {
      run.p[key] = Number(event.target.value) / (unit === '%' ? 100 : 1);
      const value = formatted(Number(event.target.value), unit, 3);
      $(`#out-${key}`).textContent = value;
      event.target.setAttribute('aria-valuetext', value);
    }
    run.preset = 'custom';
    $('#preset').value = run.preset;
    if (key === 'start') {
      states[id].free = makeRun(id, run.p);
      Object.assign(states[id].free, { preset: run.preset, fault: run.fault });
      renderFree();
      $(`#p-${key}`).focus();
    }
    updateViewer();
  });
  $('#fault').addEventListener('click', event => {
    run.fault = run.fault ? '' : module.fault.id;
    event.target.setAttribute('aria-pressed', Boolean(run.fault));
    event.target.textContent = run.fault ? 'Storing actief' : 'Storing uit';
    updateViewer();
  });
}

function lessonConfig() {
  const { lesson, lessonExample } = states[id];
  const module = modules[id];
  const selected = module.steps[lesson];
  // Step-specific settings drive the first example. The comparison explicitly
  // keeps the selected preset so pupils can view the same component in context.
  const setup = lessonExample ? module.presets[lessonExample][1] : selected.p;
  return { p: { ...module.defaults, ...setup }, selected };
}

function renderLesson() {
  const module = modules[id];
  const current = states[id];
  const { selected } = lessonConfig();
  panel.innerHTML = `
    <article class="card walk">
      <h2>Stap voor stap</h2><p>${module.goal}</p>
      <label for="voorbeeld">Voorbeeld</label>
      <select id="voorbeeld">
        <option value="0">Onderdelen op volgorde</option>
        ${module.presets.slice(1).map(([label], i) => `<option value="${i + 1}">${label}</option>`).join('')}
      </select>
      <p id="step-count">Stap ${current.lesson + 1} van ${module.steps.length}</p>
      <div class="walkdots" aria-label="Kies een stap">
        ${module.steps.map((s, i) => `<button class="btn sec" type="button" data-step="${i}" aria-label="Stap ${i + 1}: ${s.title}" ${i === current.lesson ? 'aria-current="step"' : ''}>${i + 1}</button>`).join('')}
      </div>
      <h3 id="step-title" tabindex="-1">${selected.title}</h3>
      <p>${selected.text}</p>
      ${UitlegHulp.html(module.stapIds[current.lesson], HULP, { titel: selected.title, laatste: current.lesson === module.steps.length - 1 })}
      <div class="actions">
        <button class="btn sec" type="button" id="previous" ${current.lesson === 0 ? 'disabled' : ''}>← Vorige</button>
        <button class="btn" type="button" id="next" ${current.lesson === module.steps.length - 1 ? 'disabled' : ''}>Volgende →</button>
        <button class="btn sec" type="button" id="autolesson" aria-pressed="${lessonPlay}">${lessonPlay ? 'Uitleg stoppen' : 'Speel alles af'}</button>
      </div>
    </article>
    <article class="card"><h3>Alles op een rij</h3><p>${module.summary}</p>${help(module.help)}
      <h3>Rekenvoorbeeld</h3><p>${module.extension}</p>
    </article>`;
  $('#voorbeeld').value = current.lessonExample;
  $('#voorbeeld').addEventListener('change', event => {
    current.lessonExample = Number(event.target.value);
    updateViewer();
  });
  panel.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => lessonStep(Number(button.dataset.step), button.dataset.step)));
  $('#previous').addEventListener('click', () => lessonStep(current.lesson - 1, 'previous'));
  $('#next').addEventListener('click', () => lessonStep(current.lesson + 1, 'next'));
  $('#autolesson').addEventListener('click', () => {
    lessonPlay = !lessonPlay;
    if (lessonPlay) {
      playing = true;
      lastLesson = elapsed;
      current.lesson = 0;
    }
    renderLesson();
    $('#autolesson').focus();
    updateViewer();
  });
  UitlegHulp.koppel({ gaNaar: naarStap });
  // wie hulp opent, leest: de automatische uitleg stopt dan
  panel.querySelector('.walk').addEventListener('click', event => {
    if (!lessonPlay || !event.target.closest('.uh-knop')) return;
    lessonPlay = false;
    $('#autolesson').textContent = 'Speel alles af';
    $('#autolesson').setAttribute('aria-pressed', 'false');
  });
  panel.querySelector('.walk').addEventListener('keydown', event => {
    if (event.target.tagName === 'SELECT') return;
    const delta = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (delta) {
      event.preventDefault();
      lessonStep(current.lesson + delta);
    }
  });
}

// Naar een stap via zijn vaste id: vanuit een hulptekst, of terug van een ander lab.
function naarStap(stapId, focus = true) {
  const doel = Object.keys(modules).find(key => modules[key].stapIds.includes(stapId));
  if (!doel) return;
  states[doel].lesson = modules[doel].stapIds.indexOf(stapId);
  id = undefined;
  go(doel, 'uitleg');
  if (focus) $('#step-title').focus();
}

function lessonStep(index, focus) {
  if (!modules[id].steps[index]) return;
  states[id].lesson = index;
  states[id].view = 'diagram';
  lessonPlay = false;
  renderLesson();
  const target = focus === 'previous' || focus === 'next' ? $(`#${focus}`) : $(`[data-step="${index}"]`);
  (target.disabled ? $('#step-title') : target).focus();
  updateViewer();
}

function compareTable(module, p, state) {
  const normal = models[id](p, state, 0, '');
  const fault = models[id](p, state, 0, module.fault.id);
  return `<table class="diagnose-data">
    <caption>Metingen bij gelijke instellingen</caption>
    <thead><tr><th scope="col">Meetpunt</th><th scope="col">Normaal</th><th scope="col">Storing</th></tr></thead>
    <tbody>${module.meters.filter(m => normal[m.key] !== fault[m.key]).map(({ key, label, unit, digits }) =>
      `<tr><th scope="row">${label}</th><td>${formatted(normal[key], unit, digits)}</td><td>${formatted(fault[key], unit, digits)}</td></tr>`).join('') ||
      '<tr><td colspan="3">Onder deze omstandigheden zie je geen afwijking. Kies een situatie waarin de installatie warmte overdraagt.</td></tr>'}</tbody>
    </table>`;
}

// ---------- Oefenen op het model (gedeelde techniekmotor, zie ../oefenen/LEESMIJ.md) ----------
const NIVEAUS = [['0', 'Basis (vmbo)'], ['1', 'Gevorderd (mbo)'], ['2', 'Verdieping (hbo)']];
let niveau = 0;
try { niveau = Math.min(2, Math.max(0, Number(localStorage.getItem('installatietechnieklab-niveau')) || 0)); } catch {}
// Eén paneel en één motor: een lopende ronde blijft bewaard bij wisselen van tab of installatie.
const oefenpaneel = document.createElement('div');
oefenpaneel.id = 'oefenpaneel';
const oefen = maakOefenen({ panel: oefenpaneel, lab: 'installatietechnieklab', niveau: () => niveau, vernieuw: () => updateViewer() });

function renderExercise() {
  panel.innerHTML = `<div class="oef-niveaukeuze card"><label for="oef-niveau">Niveau</label>
      <select id="oef-niveau">${NIVEAUS.map(([v, t]) => `<option value="${v}" ${Number(v) === niveau ? 'selected' : ''}>${t}</option>`).join('')}</select>
      ${help('Bij Basis oefen je met kijken, voorspellen en instellen. Bij Gevorderd en Verdieping reken je ook met de meetwaarden.')}</div>
`;
  panel.append(oefenpaneel);
  $('#oef-niveau').addEventListener('change', event => {
    niveau = Number(event.target.value);
    try { localStorage.setItem('installatietechnieklab-niveau', String(niveau)); } catch {}
    oefen.toon(oefenmodules[id]);
  });
  oefen.toon(oefenmodules[id]);
}

function oefenMeters(module, m, ov) {
  const box = $('#oefenmeters');
  box.innerHTML = `<h3>Meetwaarden</h3><dl class="metingen">${module.meters.map(({ label, unit, digits, key }) => {
    const dek = ov?.dek.has(label);
    const licht = ov?.markeer === label;
    return `<div class="${dek ? 'oef-dek' : ''} ${licht ? 'oef-markeer' : ''}"><dt>${label}</dt><dd>${dek ? '<span aria-hidden="true">?</span><span class="oef-sr">afgedekt</span>' : formatted(m[key], unit, digits)}</dd></div>`;
  }).join('')}</dl>`;
}

function seriesGraph(chart, samples) {
  const values = samples.flatMap(point => chart.curves.map(({ key }) => point[key]));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const rough = (max - min || Math.max(1, Math.abs(min) * 0.12)) / 3;
  const base = 10 ** Math.floor(Math.log10(rough));
  const gridStep = [1, 2, 5, 10].find(n => n * base >= rough) * base;
  const bottom = Math.floor(min / gridStep) * gridStep;
  const top = Math.max(bottom + gridStep, Math.ceil(max / gridStep) * gridStep);
  const y = value => 155 - (value - bottom) / (top - bottom) * 112;
  const interval = samples.at(-1).t - samples[0].t || 1;
  const x = point => 61 + (point.t - samples[0].t) / interval * 425;
  const ticks = Array.from({ length: Math.round((top - bottom) / gridStep) + 1 }, (_, i) => bottom + i * gridStep);
  const positions = samples.length < 3 ? samples : [samples[0], samples[Math.floor(samples.length / 2)], samples.at(-1)];
  const positionName = point => chart.labels
    ? point.t === 0 ? chart.labels[0] : point.t === 100 ? chart.labels[1] : `${point.t}%`
    : `${point.t} s`;
  return {
    image: `<svg viewBox="0 0 530 191" role="img" aria-label="${chart.title}; exacte waarden staan in de tabel">
      <text x="12" y="24">${chart.y}</text>
      ${ticks.map(value => `<path class="graph-grid" d="M56 ${y(value)}H498"/><text x="50" y="${y(value) + 5}" text-anchor="end">${number(value, 3)}</text>`).join('')}
      ${chart.curves.map(({ key }, i) => `<polyline class="graph-line" stroke="${colors[i]}" stroke-dasharray="${patterns[i]}"
        points="${samples.map(point => `${x(point)},${y(point[key])}`).join(' ')}"/>
        ${samples.length === 1 ? `<circle cx="${x(samples[0])}" cy="${y(samples[0][key])}" r="4" fill="${colors[i]}"/>` : ''}`).join('')}
      ${positions.map(point => `<text x="${x(point)}" y="175" text-anchor="${point === samples[0] ? 'start' : point === samples.at(-1) ? 'end' : 'middle'}">${number(point.t, 1)}</text>`).join('')}
    </svg>
    <p>${chart.x || 'Gesimuleerde tijd (s)'}</p>
    <ul class="graph-key">${chart.curves.map(({ label }, i) =>
      `<li><span style="color:${colors[i]};border-top-style:${['solid', 'dashed', 'dotted'][i]}"></span>${label}</li>`).join('')}</ul>`,
    table: `<table class="chart-data"><caption>${chart.y}</caption><thead><tr>
      <th scope="col">${chart.x ? 'Positie' : 'Tijd'}</th>${chart.curves.map(c => `<th scope="col">${c.label}</th>`).join('')}
      </tr></thead><tbody>${positions.map(point => `<tr><th scope="row">${positionName(point)}</th>
      ${chart.curves.map(({ key }) => `<td>${number(point[key], 2)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
  };
}

function renderChart(module, m, history) {
  const page = states[id];
  const graph = $('#grafiek');
  const standardChart = module.charts[page.chart];
  const kind = id === 'wisselaar' ? page.free.p.kind : '';
  const chart = kind === 'cross' ? {...standardChart,
    title:'Gemiddelde temperaturen per stroomrichting',x:'Afstand per stroom vanaf de eigen ingang (%)',labels:['Ingangen','Uitgangen']}
    : kind === 'shell' ? {...standardChart,title:'Mantel en beide buispassen',
      curves:[{key:'hot',label:'Mantel →'},{key:'cold',label:'Eerste buispas ←'},{key:'return',label:'Tweede buispas →'}]}
    : standardChart;
  const samples = m.profile ? m.profile.map((point, i, data) => ({ t: i * 100 / (data.length - 1), ...point })) : history;
  const tableOpen = graph.dataset.key?.startsWith(`${id}/`) && graph.querySelector('details')?.open;
  if (graph.dataset.key !== `${id}/${page.chart}/${kind}`) {
    graph.dataset.key = `${id}/${page.chart}/${kind}`;
    graph.innerHTML = `<div id="chart-wrap">
      ${module.charts.length > 1 ? `<label for="chart-choice">Kies een grafiek</label><select id="chart-choice">${module.charts.map(({ title }, i) =>
        `<option value="${i}" ${page.chart === i ? 'selected' : ''}>${title}</option>`).join('')}</select>` : ''}
      <h3>${chart.title}</h3><div id="chart-image"></div>
      <details ${tableOpen ? 'open' : ''}><summary>Waarden bij de grafiek</summary><div id="chart-table"></div></details>
    </div>`;
    $('#chart-choice')?.addEventListener('change', event => {
      page.chart = Number(event.target.value);
      updateViewer();
      $('#chart-choice')?.focus();
    });
  }
  const view = seriesGraph(chart, samples);
  $('#chart-image').innerHTML = view.image;
  $('#chart-table').innerHTML = view.table;
}

function updateViewer() {
  const module = modules[id];
  const page = states[id];
  const run = page.free;
  const isFree = mode === 'vrij';
  const isLesson = mode === 'uitleg';
  const isExercise = mode === 'oefenen';
  const ov = isExercise ? oefen.view() : null;
  const isChart = page.view === 'chart' && isFree;
  const lesson = isLesson ? lessonConfig() : null;
  const p = isFree ? run.p : ov ? naarLab(module, ov.params) : lesson?.p || module.defaults;
  const state = isFree ? run.state : initial(id, p);
  const fault = isFree ? run.fault : ov?.params._storing ? module.fault.id : '';
  const m = models[id](p, state, 0, fault);
  $('#beeldtitel').textContent = lesson?.selected.title || module.title;
  $('#views').hidden = !isFree;
  $('#views').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', button.dataset.view === page.view));
  viewer.classList.toggle('show-flow', isFree && !isChart);
  viewer.classList.toggle('oefent', isExercise);
  $('#beeld').hidden = isChart;
  $('#grafiek').hidden = !isChart;
  $('#oefenmeters').hidden = !isExercise;
  $('#advance').hidden = !isFree;
  $('#reset').hidden = !isFree;
  $('#time').textContent = isFree ? `${run.time} s modeltijd` : '';
  $('#play').textContent = playing ? 'Pauzeren' : 'Afspelen';
  $('#advance').disabled = playing;

  if (isFree) {
    for (const { key, unit, digits } of module.meters) {
      $(`#meter-${key}`).textContent = formatted(m[key], unit, digits);
    }
    const compare = $('#vergelijking');
    const markup = fault ? compareTable(module, p, state) : '';
    if (compare.innerHTML !== markup) compare.innerHTML = markup;
    const point = { t: run.time, ...m };
    const position = run.history.length - 1;
    if (run.history[position].t === run.time) run.history[position] = point;
    else run.history.push(point);
    if (run.history.length > 121) run.history.shift();
  }
  if (isExercise) oefenMeters(module, m, ov);
  if (isChart) renderChart(module, m, run.history);
  if (!isChart) {
    const shape = `${id}/${p.kind || ''}`;
    if (shape !== previousArt) {
      pipes = mountDiagram(svg, id, p, module.title);
      previousArt = shape;
    }
    updateDiagram(svg, pipes, id, p, m, lesson?.selected.part);
    moveDiagram(svg, pipes, elapsed, id, fault);
    // Wijs aan: labels weg, genummerde punten erbij.
    svg.querySelectorAll('.oef-punt').forEach(node => node.remove());
    svg.classList.toggle('oef-zonder-labels', Boolean(ov?.labelsUit || ov?.punten));
    if (ov?.punten) oefen.decoreer(svg);
    // Het bijschrift noemt meetwaarden; tijdens een vraag met afgedekte waarden blijft het leeg.
    const description = ov?.dek.size || ov?.punten ? 'Beantwoord de vraag. Daarna zie je alle meetwaarden.' : caption(id, p, m);
    if ($('#bijschrift').textContent !== description) $('#bijschrift').textContent = description;
  }
}

function advance() {
  const run = states[id].free;
  const { next } = models[id](run.p, run.state, STEP, run.fault);
  run.state = next;
  run.time += STEP;
  updateViewer();
}

function frame(now) {
  const dt = Math.min(0.1, (now - (lastFrame || now)) / 1000);
  lastFrame = now;
  if (playing && !document.hidden) {
    elapsed += dt;
    if (mode === 'vrij') {
      tick += dt;
      if (tick >= 0.8) {
        tick -= 0.8;
        advance();
      }
    }
    if (lessonPlay && elapsed - lastLesson >= 4.5) {
      const current = states[id];
      if (current.lesson < modules[id].steps.length - 1) current.lesson++;
      else lessonPlay = false;
      lastLesson = elapsed;
      const focus = document.activeElement?.id;
      renderLesson();
      // Keep focus on the play button when its state changes during playback.
      if (focus === 'autolesson') $('#autolesson').focus();
      updateViewer();
    }
    if (!$('#beeld').hidden) {
      const ov = mode === 'oefenen' ? oefen.view() : null;
      const fault = mode === 'vrij' ? states[id].free.fault : ov?.params._storing ? modules[id].fault.id : '';
      moveDiagram(svg, pipes, elapsed, id, fault);
    }
  }
  requestAnimationFrame(frame);
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => go(id, tab.dataset.mode));
  tab.addEventListener('keydown', event => {
    const destination = {
      ArrowLeft: (index + 2) % 3, ArrowRight: (index + 1) % 3, Home: 0, End: 2,
    }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    tabs[destination].click();
    tabs[destination].focus();
  });
});
$('#views').querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
  states[id].view = button.dataset.view;
  updateViewer();
}));
$('#play').addEventListener('click', () => {
  playing = !playing;
  updateViewer();
});
$('#advance').addEventListener('click', () => {
  if (playing || mode !== 'vrij') return;
  elapsed += 0.45;
  advance();
});
$('#reset').addEventListener('click', () => {
  const run = states[id].free;
  states[id].free = makeRun(id, run.p);
  Object.assign(states[id].free, { preset: run.preset, fault: run.fault });
  tick = 0;
  elapsed = 0;
  renderFree();
  updateViewer();
});
reduced.addEventListener('change', () => {
  if (!reduced.matches) return;
  lessonPlay = false;
  playing = false;
  if (mode === 'uitleg') renderLesson();
  updateViewer();
});
addEventListener('hashchange', route);
const terugBij = UitlegHulp.hervat();
if (terugBij) naarStap(terugBij, false);
route();
requestAnimationFrame(frame);
