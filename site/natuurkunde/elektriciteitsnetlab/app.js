import { modules, defaults } from './modules.js';
import { number } from './questions.js';
import { maakOefenen } from '../../techniek/oefenen/oefenen.js';
import { oefenmodules, naarLab } from './oefenmodel.js';
import { paintScene, paintGraph, graphData, graphLegend } from './visuals.js';
import { phaseInstant } from './model.js';
import { readings } from './metingen.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = id => document.getElementById(id);
const modes = ['vrij', 'uitleg', 'oefenen'];
const levels = ['vmbo', 'mbo', 'hbo'];
const levelNames = { vmbo: 'Basis (vmbo)', mbo: 'Gevorderd (mbo)', hbo: 'Verdieping (hbo)' };
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let savedLevel = 'vmbo';
try { savedLevel = levels.includes(localStorage.getItem('elektriciteitsnetlab-niveau')) ? localStorage.getItem('elektriciteitsnetlab-niveau') : 'vmbo'; } catch {}
const states = Object.fromEntries(Object.entries(modules).map(([id, module]) => [id, {
  free: defaults(module), example: 0, step: 0,
}]));
const [initialModule, initialMode] = location.hash.slice(1).split('/');
let id = Object.hasOwn(modules, initialModule) ? initialModule : 'transformator';
let mode = modes.includes(initialMode) ? initialMode : 'vrij';
let playing = false;
let frame;
let previousFrame = 0;
let elapsed = 0;
let sceneVisible = false;
let phase = 0;
let result;
let graph;
let current;
let lessonTimer;
const dayModules = ['netbalancering', 'netcongestie'];
const state = () => states[id];
const module = () => modules[id];
const hasDay = () => dayModules.includes(id);
const acModules = ['faseverschil', 'arbeidsfactor', 'harmonischen'];
const hasCycle = () => id === 'driefasen' || id === 'faseverschil';
const timeLabel = (index, offset = 0) => {
  const hour = String((Math.floor(index / 4) + offset) % 24).padStart(2, '0');
  return `${hour}:${String((index % 4) * 15).padStart(2, '0')}`;
};

function timeField() {
  if (hasCycle()) return { key: 'time', label: 'Tijd in de periode', unit: 'ms', min: 0, max: 20, step: 0.1 };
  if (hasDay()) return { key: 'time', label: 'Begin van het kwartier', min: 0, max: 95, step: 1 };
  return null;
}

function control(field, settings) {
  const { key, label, options, unit, min, max, step } = field;
  const name = `input-${key}`;
  if (options) return `<div class="net-field"><label for="${name}">${label}</label>
    <select id="${name}" data-field="${key}">
      ${options.map(([value, name]) => `<option value="${value}" ${settings[key] === value ? 'selected' : ''}>${name}</option>`).join('')}
    </select></div>`;
  return `<div class="net-field"><label for="${name}">${label}</label><output id="out-${key}" for="${name}"></output>
    <input id="${name}" data-field="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${settings[key]}" data-unit="${unit ?? ''}"></div>`;
}

function renderFree() {
  const controls = [timeField(), ...module().controls].filter(Boolean);
  $('vrij').innerHTML = `<div class="net-work">
    <article class="card"><h2>${module().title}</h2><p>Hier zijn geen opgaven en geen score. ${module().intro}</p>
      <div class="net-controls">${controls.map(field => control(field, state().free)).join('')}</div>
      <button type="button" class="btn sec" id="reset">Beginwaarden herstellen</button>
    </article>
    <article class="card"><h2>Meetwaarden</h2><dl class="net-measures"></dl></article>
  </div>`;
}

function lessonSettings() {
  const steps = module().examples[state().example][1];
  return Object.assign(defaults(module()), ...steps.slice(0, state().step + 1).map(step => step[2]));
}

function renderLesson() {
  const { example, step } = state();
  const [, steps] = module().examples[example];
  $('uitleg').innerHTML = `<div class="net-work"><article class="card walk">
    <h2>Stap voor stap</h2>
    <div class="net-examples" aria-label="Voorbeeld">${module().examples.map(([label], i) =>
      `<button class="btn sec" data-example="${i}" aria-pressed="${i === example}">${label}</button>`).join('')}</div>
    <div class="net-steps" aria-label="Stappen">${steps.map((_, i) =>
      `<button class="btn sec" data-step="${i}" aria-label="Stap ${i + 1}" ${i === step ? 'aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
    <div class="net-step-text" tabindex="-1" aria-live="polite">
      <h3>${steps[step][0]}</h3><p>${steps[step][1]}</p>
      ${hasDay() ? `<p>Kwartier vanaf ${timeLabel(lessonSettings().time, id === 'netcongestie' ? 12 : 0)}.</p>` : ''}
    </div>
    ${UitlegHulp.html(steps[step][3], HULP, { titel: steps[step][0], laatste: step === steps.length - 1 })}
    <div class="net-actions">
      <button class="btn sec" data-move="-1" ${step === 0 ? 'disabled' : ''}>← Vorige</button>
      <button class="btn" data-move="1" ${step === steps.length - 1 ? 'disabled' : ''}>Volgende →</button>
      <button class="btn sec" id="auto-lesson">${lessonTimer ? 'Pauzeer uitleg' : 'Speel alles af'}</button>
    </div>
  </article><article class="card"><h2>Meetwaarden</h2><dl class="net-measures"></dl></article>
  <article class="card"><h2>Rekenregels</h2><ul>${module().formulas.map(rule => `<li>${rule}</li>`).join('')}</ul></article></div>`;
  UitlegHulp.koppel({ gaNaar: gaNaarStap });
}

/* Naar een uitlegstap springen: vanuit een hulptekst, of terug uit een ander lab. */
function zoekStap(doel) {
  for (const [naam, m] of Object.entries(modules)) for (const [e, [, steps]] of m.examples.entries()) {
    const s = steps.findIndex(step => step[3] === doel);
    if (s >= 0) return { naam, e, s };
  }
}
function gaNaarStap(doel) {
  const plek = zoekStap(doel);
  if (!plek) return;
  Object.assign(states[plek.naam], { example: plek.e, step: plek.s });
  show(plek.naam, 'uitleg');
  $('uitleg').querySelector('.net-step-text').focus();
}

// ---------- Oefenen op het model (gedeelde techniekmotor, zie ../../techniek/oefenen/LEESMIJ.md) ----------
// Eén paneel en één motor: een lopende ronde blijft bewaard bij wisselen van tab of onderdeel.
let level = savedLevel;
const oefenpaneel = document.createElement('div');
const oefen = maakOefenen({ panel: oefenpaneel, lab: 'elektriciteitsnetlab', niveau: () => levels.indexOf(level),
  vernieuw: () => { if (mode === 'oefenen') updateModel(); } });

function renderExercise() {
  $('oefenen').innerHTML = `<div class="card oef-niveaukeuze"><label for="level">Moeilijkheid</label>
    <select id="level">${levels.map(l => `<option value="${l}" ${l === level ? 'selected' : ''}>${levelNames[l]}</option>`).join('')}</select>
    <details class="info"><summary aria-label="Uitleg over de moeilijkheid"><span>?</span></summary><div><p>Bij Basis kijk je eerst naar het schema en voorspel je. Daarna reken je. Bij Gevorderd en Verdieping reken je meer en met moeilijkere formules.</p></div></details></div>`;
  $('oefenen').append(oefenpaneel);
  oefen.toon(oefenmodules[id]);
}

function syncControls() {
  $('vrij').querySelectorAll('input[type=range]').forEach(input => {
    const key = input.dataset.field;
    input.value = state().free[key];
    const value = key === 'time' && hasDay() ? timeLabel(state().free.time, id === 'netcongestie' ? 12 : 0) :
      `${number(state().free[key])} ${input.dataset.unit}`.trim();
    $(`out-${key}`).value = value;
    input.setAttribute('aria-valuetext', value);
  });
}

function updateTable() {
  const lines = graph.lines.filter(([label]) => label);
  const count = lines[0][1].length;
  const first = graph.start ?? 0;
  let xValues = graph.day ? graph.x.slice(0, -1) : graph.x;
  if (graph.cursor !== undefined && !xValues.includes(graph.cursor)) xValues = [...xValues, graph.cursor].sort((a, b) => a - b);
  $('table-caption').textContent = `${graph.title} · ${graph.unit}. De tabel toont meetpunten langs de tijd- of invoeras.`;
  $('table-head').innerHTML = `<tr><th scope="col">${graph.axis}</th>${lines.map(([label]) => `<th scope="col">${label}</th>`).join('')}</tr>`;
  $('table-body').innerHTML = xValues.map(x => {
    const label = graph.day ? timeLabel(x * 4, id === 'netcongestie' ? 12 : 0) : number(x, 3);
    const i = Math.min(count - 1, Math.round((x - first) * (graph.day ? count : count - 1) / (graph.domain - first)));
    const values = id === 'driefasen' ? phaseInstant(x, current.voltage) :
      lines.map(([name, data]) => name.startsWith('Kabelgrens') ? `±${number(data[i])}` : number(data[i]));
    return `<tr><th scope="row">${label}${x === graph.cursor ? ' · nu' : ''}</th>${values.map(v => `<td>${typeof v === 'number' ? number(v) : v}</td>`).join('')}</tr>`;
  }).join('');
}

function updateModel() {
  const ov = mode === 'oefenen' ? oefen.view() : null;
  current = mode === 'uitleg' ? lessonSettings() : mode === 'oefenen' ? (ov ? naarLab(id, ov.params) : defaults(module())) : state().free;
  result = module().solve(current);
  graph = graphData(id, current, result);
  const data = readings(id, current, result);
  const measures = mode === 'oefenen' ? $('oefen-measures') : $(mode).querySelector('.net-measures');
  measures.innerHTML = data.map(({ label, value, unit, alert }) => {
    const dek = ov?.dek.has(label);
    const cls = [alert && !dek ? 'net-alert' : '', dek ? 'oef-dek' : '', ov?.markeer === label ? 'oef-markeer' : ''].filter(Boolean).join(' ');
    return `<div ${cls ? `class="${cls}"` : ''}><dt>${label}</dt><dd>${dek ? '<span aria-hidden="true">?</span><span class="oef-sr">afgedekt</span>'
      : `${typeof value === 'number' ? number(value) : value}${unit && value !== '—' ? ' ' + unit : ''}`}</dd></div>`;
  }).join('');
  // Tijdens een vraag met afgedekte meetwaarden kan de grafiek het antwoord tonen; dan staat hij dicht.
  $('chart-panel').hidden = Boolean(ov?.dek.size);
  $('oefen-measures-wrap').hidden = mode !== 'oefenen';
  $('chart-title').textContent = graph.title;
  $('legend').innerHTML = graphLegend(graph).map(({ label, color, style }) =>
    `<li><span style="border-color:${color};border-top-style:${style}" aria-hidden="true"></span>${label}</li>`).join('');
  $('scene').setAttribute('aria-label', `Schema · ${module().title}`);
  const help = $('scene-help');
  help.textContent = module().help;
  if (id === 'driefasen') {
    const link = document.createElement('a');
    link.href = '../schakelingenlab/elektronica.html#onbalans/vrij';
    link.textContent = 'Onderzoek ongelijke takken en de nulleider';
    help.append(' ', link);
  }
  $('scene-caption').textContent = module().caption;
  $('scene-key').textContent = id === 'transformator' ? '● Lading · gestreepte lijn = flux · 1 lus = 50 windingen' :
    id === 'transport' ? '» Energie · ● elektronen · rood = warmte' :
    id === 'driefasen' ? 'L1, L2, L3 = fasen · zwarte pijl = stroom in de tak' :
    id === 'faseverschil' ? 'Oranje: U · Blauw gestreept: I' :
    id === 'arbeidsfactor' ? 'Oranje: P · Blauw: Q en stroompijlen · Groen gestreept: S' :
    id === 'harmonischen' ? 'Oranje: grondgolf · Blauw: hogere harmonischen' : '» Richting van energieoverdracht';
  const timed = hasDay() || hasCycle();
  const canPlay = !reduced.matches && (!timed || mode === 'vrij');
  $('play').hidden = !canPlay;
  $('cycle-step').hidden = !acModules.includes(id) || mode !== 'vrij';
  $('cycle-speed-wrap').hidden = $('cycle-step').hidden || !canPlay;
  if (mode === 'vrij') syncControls();
  updateTable();
  draw();
}

function draw() {
  paintScene($('scene'), id, current, result, phase);
  const cursor = id === 'transformator' || id === 'harmonischen' ? phase * graph.domain : graph.cursor;
  paintGraph($('chart'), graph, cursor);
}

function tick(timestamp) {
  if (!playing) return;
  const delta = previousFrame ? timestamp - previousFrame : 0;
  previousFrame = timestamp;
  const speed = acModules.includes(id) ? Number($('cycle-speed').value) : 1;
  elapsed += delta * speed;
  const timed = mode === 'vrij' && (hasDay() || hasCycle());
  if (timed && elapsed >= (hasDay() ? 850 : 120)) {
    const a = state().free;
    a.time = hasDay() ? (a.time + 1) % 96 : (Math.round(a.time * 10) + 2) % 201 / 10;
    updateModel();
    elapsed = 0;
  }
  if (!reduced.matches && !hasCycle()) {
    phase = (phase + delta * speed / 2300) % 1;
    paintScene($('scene'), id, current, result, phase);
    if (id === 'transformator' || id === 'harmonischen') paintGraph($('chart'), graph, phase * graph.domain);
  }
  frame = requestAnimationFrame(tick);
}

function play(value) {
  playing = value;
  cancelAnimationFrame(frame);
  $('play').setAttribute('aria-pressed', String(value));
  $('play').textContent = value ? 'Pauzeer beweging' : 'Speel beweging af';
  elapsed = 0;
  resumeFrame();
}

function resumeFrame() {
  cancelAnimationFrame(frame);
  previousFrame = 0;
  if (playing && sceneVisible && !document.hidden) frame = requestAnimationFrame(tick);
}

new IntersectionObserver(([entry]) => {
  sceneVisible = entry.isIntersecting;
  resumeFrame();
}).observe($('stage'));
document.addEventListener('visibilitychange', resumeFrame);

function stopLesson() {
  clearInterval(lessonTimer);
  lessonTimer = undefined;
}

function show(nextId, nextMode, initial = false) {
  play(false);
  stopLesson();
  if ((nextId !== id || initial) && acModules.includes(nextId)) $('chart-panel').open = true;
  id = nextId;
  mode = nextMode;
  $('module').value = id;
  $('limits').textContent = module().limits;
  modes.forEach(name => {
    const active = name === mode;
    $(name).hidden = !active;
    $(`tab-${name}`).setAttribute('aria-selected', String(active));
    $(`tab-${name}`).tabIndex = active ? 0 : -1;
  });
  if (mode === 'oefenen') renderExercise();
  if (mode === 'vrij') renderFree();
  if (mode === 'uitleg') renderLesson();
  phase = 0;
  updateModel();
  if (mode !== 'oefenen') {
    if (!reduced.matches && mode === 'vrij' && !hasCycle() && !hasDay()) play(true);
  }
  const route = `#${id}/${mode}`;
  if (!initial && location.hash !== route) history.replaceState(null, '', route);
}

$('module').addEventListener('change', event => show(event.target.value, mode));
$('learn-toggle').addEventListener('click', () => {
  $('learn').hidden = !$('learn').hidden;
  $('learn-toggle').setAttribute('aria-expanded', String(!$('learn').hidden));
});
modes.forEach((name, i) => {
  const tab = $(`tab-${name}`);
  tab.addEventListener('click', () => show(id, name));
  tab.addEventListener('keydown', event => {
    const next = { ArrowLeft: (i + 2) % 3, ArrowRight: (i + 1) % 3, Home: 0, End: 2 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    show(id, modes[next]);
    $(`tab-${modes[next]}`).focus();
  });
});
window.addEventListener('hashchange', () => {
  const [target, tab] = location.hash.slice(1).split('/');
  show(Object.hasOwn(modules, target) ? target : 'transformator', modes.includes(tab) ? tab : 'vrij', true);
});
$('play').addEventListener('click', () => play(!playing));
$('cycle-step').addEventListener('click', () => {
  play(false);
  if (id === 'faseverschil') {
    state().free.time = (Math.floor(state().free.time / 2.5) + 1) % 8 * 2.5;
    updateModel();
  } else {
    phase = (Math.floor(phase * 8) + 1) % 8 / 8;
    draw();
  }
});
reduced.addEventListener('change', event => {
  if (event.matches) play(false);
  updateModel();
});

$('vrij').addEventListener('input', event => {
  const { field } = event.target.dataset;
  if (!field) return;
  const config = module().controls.find(c => c.key === field);
  const value = config?.options ? config.options.find(([option]) => String(option) === event.target.value)[0] : Number(event.target.value);
  if (field === 'time') play(false);
  state().free[field] = value;
  updateModel();
});
$('vrij').addEventListener('click', event => {
  if (event.target.id !== 'reset') return;
  state().free = defaults(module());
  renderFree();
  updateModel();
  $('reset').focus();
});

function lessonStep(focus) {
  renderLesson();
  updateModel();
  if (focus) ($('uitleg').querySelector(focus) ?? $('uitleg').querySelector('.net-step-text')).focus();
}

$('uitleg').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const s = state();
  const { example, step, move } = button.dataset;
  const wasPlaying = Boolean(lessonTimer);
  stopLesson();
  if (example !== undefined) {
    s.example = Number(example);
    s.step = 0;
    lessonStep(`[data-example="${example}"]`);
  } else if (step !== undefined || move !== undefined) {
    s.step = step !== undefined ? Number(step) : s.step + Number(move);
    lessonStep(`[data-step="${s.step}"]`);
  } else if (button.id === 'auto-lesson') {
    if (!wasPlaying) {
      s.step = 0;
      lessonTimer = setInterval(() => {
        s.step++;
        if (s.step + 1 === module().examples[s.example][1].length) stopLesson();
        const focus = document.activeElement?.id === 'auto-lesson' ? '#auto-lesson' : undefined;
        lessonStep(focus);
      }, 5000);
    }
    lessonStep('#auto-lesson');
  } else if (wasPlaying) $('auto-lesson').textContent = 'Speel alles af'; // een hulpknop stopt het afspelen
});
$('uitleg').addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  const direction = event.key === 'ArrowLeft' ? -1 : 1;
  const button = $('uitleg').querySelector(`[data-move="${direction}"]:not(:disabled)`);
  if (button) {
    event.preventDefault();
    button.click();
  }
});

$('oefenen').addEventListener('change', event => {
  if (event.target.id !== 'level') return;
  level = event.target.value;
  try { localStorage.setItem('elektriciteitsnetlab-niveau', level); } catch {}
  oefen.toon(oefenmodules[id]);
});

if (matchMedia('(max-width: 879px)').matches) $('chart-panel').open = false;
const terugBij = zoekStap(UitlegHulp.hervat());
if (terugBij) { id = terugBij.naam; mode = 'uitleg'; Object.assign(states[id], { example: terugBij.e, step: terugBij.s }); }
show(id, mode, true);
document.fonts.ready.then(() => draw());
