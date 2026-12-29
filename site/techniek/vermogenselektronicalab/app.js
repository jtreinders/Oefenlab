import '../../gedeeld/uitleghulp.js';
import { hulp, registreerHulp } from './uitleghulp.js';
import { modules } from './lessen.js';
import { schematic, crossSection } from './schema.js';
import { format, prepareScope } from './scope.js';
import { startMeetonderzoek } from '../oefenen/meetonderzoek.js';

const el = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('[data-tab]')];
const clock = window.OefenlabAnimatie;
const uitlegHulp = window.UitlegHulp;
registreerHulp(uitlegHulp);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const modes = ['vrij','uitleg','oefen'];
const frontPhases = {positive: 'Positief diodepaar laadt de tussenkring',
  negative: 'Negatief diodepaar laadt de tussenkring', discharge: 'Brug spert · tussenkring buffert'};
const settingsKey = 'vermogenselektronicalab-instellingen';
const progressKey = 'vermogenselektronicalab-voortgang';
const onderzoekKey = 'vermogenselektronicalab-onderzoek';
const defaults = m => Object.fromEntries(m.controls.map(control => [control.id, control.value]));

function stored(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
}
function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

const saved = stored(settingsKey);
const progress = stored(progressKey);
const onderzoekWerk = stored(onderzoekKey);
const free = Object.fromEntries(modules.map(m => {
  const settings = defaults(m);
  for (const control of m.controls) {
    const value = saved[m.id]?.[control.id];
    const valid = control.options ? control.options.some(([option]) => option === value)
      : Number.isFinite(value) && value >= control.min && value <= control.max;
    if (valid) settings[control.id] = value;
  }
  return [m.id, settings];
}));
const practice = Object.fromEntries(modules.map(m => [m.id, {index: 0, settings: defaults(m), passed: false}]));
const hidden = new Set();

let moduleIndex = 0;
let mode = 'vrij';
let step = 0;
let view = 'schema';
let stage = 'front';
let converterPart = 'spoel';
let settings;
let calculation;
let windowName;
let frames;
let phaseAnchors;
let position = 0;
let drawnFrame;
let drawnMarkup = '';
let plotCursor;
let time = clock.now();
let frameJob = 0;
let lessonJob = 0;
let scopeVisible = false;
let circuitVisible = false;
let modelJob = 0;

const lesson = () => modules[moduleIndex];
const exerciseState = () => practice[lesson().id];
const exercise = () => lesson().exercises[exerciseState().index];
const visiblePhase = f => lesson().id === 'frequentieregelaar' && stage === 'front' ? f.front : f.phase;
const phaseNames = () => lesson().id === 'frequentieregelaar' && stage === 'front' ? frontPhases : lesson().phases;
const updateHash = () => history.replaceState(null, '', '#' + lesson().id + '/' + mode);
const fmt = (value, unit, digits) => [format(value, digits), unit].filter(Boolean).join(' ');
const formatTime = seconds => lesson().id === 'gatelading' ? fmt(seconds * 1e6,'µs',3)
  : lesson().id === 'aanloop' ? fmt(seconds,'s',2) : fmt(seconds * 1000,'ms');
const initialWindow = () => lesson().id === 'frequentieregelaar'
  ? stage === 'front' ? 'Netperiode' : 'Motorperiode' : 'Hele opname';

function setText(node, value) {
  if (node.textContent !== value) node.textContent = value;
}

function stopLesson() {
  if (lessonJob) clock.clear(lessonJob);
  lessonJob = 0;
}

function refreshMeasurements() {
  const hideAnswer = mode === 'oefen' && exercise().evaluate && !exerciseState().passed;
  const rows = lesson().metrics.map(({label, unit, digits, bottom}, i) => {
    const value = calculation.metrics[i];
    const answer = hideAnswer && value === exercise().evaluate(calculation) && unit === exercise().unit;
    return {bottom, html: `<div><dt>${label}</dt><dd>${answer ? '—' : fmt(value,unit,digits)}</dd></div>`};
  });
  el('meetwaarden').innerHTML = rows.sort((a,b) => Number(Boolean(a.bottom)) - Number(Boolean(b.bottom)))
    .map(row => row.html).join('');
}

function updateControls() {
  el('instellingen').hidden = mode === 'uitleg';
  if (mode === 'uitleg') return;
  el('bediening').innerHTML = lesson().controls.map(({id,label,unit,min,max,step,options}) => {
    if (options) return `<div class="setting"><label for="control-${id}">${label}</label>
      <select id="control-${id}" data-setting="${id}">${options.map(([key,name]) =>
        `<option value="${key}"${settings[id] === key ? ' selected' : ''}>${name}</option>`).join('')}</select></div>`;
    return `<div class="setting"><label class="setting-name" for="control-${id}">${label}
      <span id="value-${id}" aria-hidden="true">${fmt(settings[id],unit)}</span></label>
      <input id="control-${id}" data-setting="${id}" type="range" min="${min}" max="${max}" step="${step}"
        value="${settings[id]}" aria-valuetext="${fmt(settings[id],unit)}"></div>`;
  }).join('');
}

function toonOnderzoek(work, m) {
  const proef = m.onderzoek;
  if (!proef) return;
  const detail = document.createElement('details');
  detail.className = 'uitklap';
  detail.innerHTML = '<summary>Open het onderzoek</summary><div id="onderzoek"></div>';
  work.append(detail);
  detail.addEventListener('toggle', () => {
    const root = detail.querySelector('#onderzoek');
    if (!detail.open || root.hasChildNodes()) return;
    const circuit = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    circuit.setAttribute('viewBox', '0 0 500 249');
    circuit.setAttribute('role', 'img');
    circuit.setAttribute('aria-label', 'Schakelschema van ' + m.short);
    circuit.classList.add('proefcircuit');
    const meting = m.metrics[proef.uitvoer];
    const veld = m.controls.find(v => v.id === proef.invoer);
    startMeetonderzoek(root, {...proef, xLabel: `${veld.label} (${veld.unit ?? 'µF'})`, yLabel: `${meting.label} (${meting.unit})`},
      onderzoekWerk[m.id] ??= {}, {
        model: circuit, bewaar: () => persist(onderzoekKey, onderzoekWerk),
        meet(value, toon) {
          const p = {...defaults(m), [proef.invoer]: value};
          const result = m.model(p);
          circuit.style.display = toon ? '' : 'none';
          circuit.innerHTML = toon ? schematic(m.id, result.frames.at(-1), p, 'front') : '';
          return result.metrics[proef.uitvoer];
        }
      });
  });
}

function updateWork() {
  const m = lesson();
  const work = el('opdracht');
  if (mode === 'vrij') {
    work.innerHTML = `<h2>${m.title}</h2><p class="module-level">${m.level}</p>
      <p>Hier zijn geen opgaven en geen score. ${m.intro}</p>
      <div class="buttons"><button class="btn sec" data-mode="uitleg">Uitleg</button>
      <button class="btn sec" data-mode="oefen">Oefenen</button></div>`;
    toonOnderzoek(work, m);
    return;
  }
  if (mode === 'uitleg') {
    const [title, body] = m.steps[step];
    const stapId = m.stapIds?.[step];
    work.innerHTML = `<h2>${m.title}</h2><p class="module-level">Stap ${step + 1} van ${m.steps.length}</p>
      <h3>${title}</h3><p class="lesson-step">${body}</p>
      ${stapId ? uitlegHulp.html(stapId, hulp, {titel:title, laatste:step === m.steps.length - 1}) : ''}
      <div class="buttons"><button class="btn sec" data-step="-1"${step === 0 ? ' disabled' : ''}>← Vorige</button>
      <button class="btn sec" data-step="1"${step + 1 === m.steps.length ? ' disabled' : ''}>Volgende →</button>
      <button class="btn sec" data-action="play-lesson">Speel alle stappen af</button></div>`;
    uitlegHulp.koppel({ gaNaar: naarStap });
    return;
  }
  const state = exerciseState();
  const current = exercise();
  const completed = Array.isArray(progress[m.id]) ? progress[m.id].filter(i => Number.isInteger(i) && i >= 0 && i < m.exercises.length) : [];
  work.innerHTML = `<h2>Oefenen · ${m.short}</h2>
    <p class="module-level">Opdracht ${state.index + 1} van ${m.exercises.length} · ${new Set(completed).size} voltooid</p>
    <p>${current.question}</p>
    <form id="antwoord" novalidate>
      ${current.evaluate ? `<label for="getal">Antwoord in ${current.unit}</label><br>
        <input id="getal" class="task-answer" type="text" inputmode="decimal" autocomplete="off">` : ''}
      <div class="buttons">
        <button type="submit" class="btn">Controleer</button>
        <button type="button" class="btn sec" data-action="hint">Hint</button>
        <button type="button" class="btn sec" data-action="retry">Opnieuw</button>
        <button type="button" class="btn sec" data-action="next">Volgende →</button>
      </div>
    </form>
    <div id="feedback" class="feedback" role="status">${state.passed ? '✓ Deze opdracht is voltooid.' : ''}</div>`;
}

function updateStage() {
  const vfd = lesson().id === 'frequentieregelaar';
  el('trap').hidden = !vfd;
  el('converter-onderdeel').hidden = lesson().id !== 'converters' || view !== 'doorsnede';
  el('aanloop-onderdeel').hidden = lesson().id !== 'aanloop' || view !== 'doorsnede';
  for (const id of ['spoel','condensator','stuurrelais','contactors','aanloopmotor']) el(id).setAttribute('aria-pressed', String(id === converterPart));
  for (const id of ['front','output','filter']) el(id).setAttribute('aria-pressed', String(id === stage));
  for (const id of ['schema','doorsnede']) el(id).setAttribute('aria-pressed', String(id === view));
  el('beeldtitel').textContent = view === 'schema' ? 'Schakeling' : 'Technische doorsnede';
  const explanation = {
    diode: 'De lichte strook is de verarmingslaag.',
    brug: 'De tekens tonen de lading op de platen. Zonder condensator zie je een gelijkrichtdiode.',
    schakelaar: 'De lagen tonen de aansluitingen en het geleidende gebied.',
    pwm: 'De as draait met het gemeten toerental op vertraagde tijd.',
    'h-brug': 'De pijl naast de rotor wijst in de draairichting.',
    aanloop: converterPart === 'aanloopmotor' ? 'Pijl: draaiveld. De rotor draait langzamer bij positieve slip.'
      : converterPart === 'stuurrelais' ? 'De relaisspoel en het wisselcontact hebben gescheiden stroomkringen.'
      : lesson().detail,
    converters: converterPart === 'spoel' ? 'De blauwe lijn toont de magnetische flux in de kern.'
      : 'De tekens tonen de lading op de condensatorplaten.',
    frequentieregelaar: stage === 'front' ? 'De tekens tonen de lading op de platen van de tussenkring.'
      : stage === 'filter' ? 'De lading van de condensator bepaalt de gefilterde uitgangsspanning.'
        : 'De pijl toont de richting van het draaiveld.'
  };
  const module = lesson();
  el('beeldlegenda').textContent = view === 'schema'
    ? module.legenda ?? 'De gekleurde pijltjes volgen de conventionele stroom.'
    : explanation[module.id] ?? module.detail;
}

function anchorsFor(samples) {
  const anchors = new Map();
  let start = 0;
  while (start < samples.length) {
    const phase = visiblePhase(samples[start]);
    let end = start + 1;
    while (end < samples.length && visiblePhase(samples[end]) === phase) end++;
    if (!anchors.has(phase) || end - start > anchors.get(phase).length) {
      anchors.set(phase, {index: Math.floor((start + end - 1) / 2), length: end - start});
    }
    start = end;
  }
  return anchors;
}

function updateScope() {
  const windows = {'Hele opname': null, ...calculation.windows};
  if (!(windowName in windows)) windowName = initialWindow();
  el('tijdbasis').innerHTML = Object.keys(windows).map(name =>
    `<option${name === windowName ? ' selected' : ''}>${name}</option>`).join('');
  const interval = windows[windowName];
  frames = interval ? calculation.frames.filter(f => f.t >= interval[0] && f.t <= interval[1]) : calculation.frames;
  rondes = 0;
  phaseAnchors = anchorsFor(frames);
  el('fasekeuze').innerHTML = Object.entries(phaseNames()).filter(([id]) => phaseAnchors.has(id)).map(([id,label]) =>
    `<option value="${id}">${label}</option>`).join('');
  plotCursor = prepareScope(el('plots'), el('cursorwaarden'), frames, lesson().traces, hidden, seek, formatTime);
  drawnFrame = null;
  paint();
}

function rebuild() {
  calculation = lesson().model(settings);
  refreshMeasurements();
  updateScope();
}

function focusPhase(id) {
  if (!phaseAnchors.has(id)) {
    windowName = 'Hele opname';
    updateScope();
  }
  if (phaseAnchors.has(id)) {
    position = phaseAnchors.get(id).index / (frames.length - 1);
    paint();
  }
}

function applyLesson() {
  const [, , phase, overrides, targetStage, targetView] = lesson().steps[step];
  settings = {...defaults(lesson()), ...lesson().lessonSettings, ...overrides};
  if (targetStage) stage = targetStage;
  view = targetView ?? 'schema';
  windowName = initialWindow();
  clock.pause(true);
  updateStage();
  rebuild();
  focusPhase(phase);
}

function show() {
  stopLesson();
  if (modelJob) cancelAnimationFrame(modelJob);
  modelJob = 0;
  const m = lesson();
  settings = mode === 'oefen' ? exerciseState().settings : free[m.id];
  position = 0;
  rondes = 0;
  step = 0;
  view = 'schema';
  stage = 'front';
  converterPart = m.id === 'aanloop' ? 'contactors' : 'spoel';
  windowName = initialWindow();
  el('module').value = m.id;
  el('vorige-module').disabled = moduleIndex === 0;
  el('volgende-module').disabled = moduleIndex === modules.length - 1;
  el('modelgrenzen').textContent = m.limit;
  document.querySelector('.powerlab').dataset.mode = mode;
  el('werkblad').setAttribute('aria-labelledby', 'tab-' + mode);
  for (const tab of tabs) {
    tab.setAttribute('aria-selected', String(tab.dataset.tab === mode));
    tab.tabIndex = tab.dataset.tab === mode ? 0 : -1;
  }
  updateWork();
  updateControls();
  updateStage();
  if (mode === 'uitleg') applyLesson();
  else rebuild();
  if (mode === 'oefen' || motion.matches) clock.pause(true);
  updateHash();
}

/** Springt naar de uitlegstap met deze vaste ID (hulpknoppen, terugkomen uit een ander lab). */
function naarStap(id) {
  const index = modules.findIndex(m => m.stapIds?.includes(id));
  if (index < 0) return false;
  moduleIndex = index;
  mode = 'uitleg';
  show();
  nextLesson(modules[index].stapIds.indexOf(id));
  return true;
}

function decorateCurrent() {
  const stage = el('circuit');
  const arrows = [];
  for (const path of stage.querySelectorAll('.flow')) {
    const length = path.getTotalLength();
    if (length < 40) continue;
    const reverse = path.classList.contains('reverse');
    const before = path.getPointAtLength(length * 0.35 + (reverse ? 4 : -4));
    const at = path.getPointAtLength(length * 0.35);
    const angle = Math.atan2(at.y - before.y, at.x - before.x) * 180 / Math.PI;
    const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    arrow.setAttribute('class', path.classList.contains('secondary') ? 'flow-arrow secondary' : 'flow-arrow');
    arrow.setAttribute('d', 'M-6,-4 L6,0 L-6,4 Z');
    arrow.setAttribute('transform', `translate(${at.x} ${at.y}) rotate(${angle})`);
    arrows.push(arrow);
  }
  stage.append(...arrows);
}

let rondes = 0;
const hoekVan = f => lesson().id === 'pwm' ? f.speed * (f.t - frames[0].t) : f.angle ?? 0;

function paint() {
  const f = frames[Math.round(position * (frames.length - 1))];
  if (drawnFrame === f) return;
  drawnFrame = f;
  const phase = visiblePhase(f);
  const phaseLabel = phaseNames()[phase];
  const currentDetail = lesson().moment?.(f) ?? {
    diode: () => `Belasting ${fmt(f.current * 1000,'mA',1)}`,
    brug: () => `Uitgang ${fmt(f.output,'V')} · laadstroom ${fmt(f.charging,'A')}`,
    schakelaar: () => `Belasting ${fmt(f.current,'A',3)} · schakelaarverlies ${fmt(f.loss,'W',3)}`,
    pwm: () => `Wikkeling ${fmt(f.current,'A')} · motorklemmen ${fmt(f.terminal,'V')}`,
    'h-brug': () => `Wikkeling ${fmt(f.current,'A')} · toerental ${fmt(f.speed,'omw/min',0)}`,
    converters: () => `Spoelenergie ${fmt(f.energy,'mJ',3)} · condensator ${fmt(f.electric,'mJ',3)}`,
    frequentieregelaar: () => stage === 'front' ? `Tussenkring ${fmt(f.bus,'V')} · brugstroom ${fmt(f.rectified,'A')}`
      : stage === 'filter' ? `Ruw ${fmt(f.line,'V')} · gefilterd ${fmt(f.filtered,'V')}`
      : `U − V ${fmt(f.line,'V')} · fasestroom U ${fmt(f.a,'A')}` +
        (settings.machine === 'motor' ? ` · rotor ${fmt(f.speed,'omw/min',0)}` : '')
  }[lesson().id]();
  const caption = phaseLabel + ' · ' + currentDetail;
  setText(el('phase'), caption);
  el('fasekeuze').value = phase;
  el('tijdwijzer').value = Math.round(position * 1000);
  const timeLabel = formatTime(f.t);
  el('tijdwijzer').setAttribute('aria-valuetext', timeLabel + ' · ' + phaseLabel);
  setText(el('tijdstip'), timeLabel);
  plotCursor(f);
  const angle = rondes + hoekVan(f);
  const markup = view === 'schema' ? schematic(lesson().id,f,settings,stage)
    : crossSection(lesson().id,f,settings,stage,angle,converterPart);
  const circuit = el('circuit');
  if (markup !== drawnMarkup) {
    circuit.innerHTML = markup;
    drawnMarkup = markup;
    decorateCurrent();
  }
  circuit.setAttribute('aria-label', el('beeldtitel').textContent + ' · ' + caption);
}

function seek(value) {
  clock.pause(true);
  position = value;
  paint();
}

function animate(now) {
  frameJob = 0;
  const delta = Math.min(64, Math.max(0, now - time));
  time = now;
  const circuit = el('circuit');
  if (mode !== 'uitleg') {
    const vorige = position;
    position = (position + delta / 7000) % 1;
    // De tijdlijn begint opnieuw, de motor draait door.
    if (position < vorige) rondes += hoekVan(frames.at(-1)) - hoekVan(frames[0]);
    paint();
  }
  if (circuitVisible) circuit.style.setProperty('--flow-offset', (-now / 48).toFixed(2));
  scheduleAnimation();
}

function scheduleAnimation() {
  if (!frameJob && !document.hidden && (circuitVisible || scopeVisible)) frameJob = clock.frame(animate);
}

function readHash() {
  const [id, requestedMode] = location.hash.slice(1).split('/');
  moduleIndex = Math.max(0, modules.findIndex(m => m.id === id));
  mode = requestedMode === 'oefenen' ? 'oefen' : modes.includes(requestedMode) ? requestedMode : 'vrij';
  show();
}

function moveModule(index) {
  moduleIndex = index;
  show();
}
function moveMode(next) {
  if (next === mode) return;
  mode = next;
  show();
}
function nextLesson(index, focus) {
  step = index;
  updateWork();
  applyLesson();
  if (focus) {
    const next = el('opdracht').querySelector(`[data-step="${focus}"]:not(:disabled)`) ??
      el('opdracht').querySelector('[data-step]:not(:disabled)');
    next?.focus();
  }
}

el('opdracht').addEventListener('click', event => {
  if (event.target.closest('.uh-knop')) stopLesson();
});

function playLesson() {
  stopLesson();
  nextLesson(0);
  clock.pause(false);
  lessonJob = clock.interval(() => {
    if (step + 1 === lesson().steps.length) {
      stopLesson();
      return;
    }
    nextLesson(step + 1);
    clock.pause(false);
  }, 4600);
}

function feedback(kind, label, content) {
  const block = el('feedback');
  block.dataset.state = kind;
  block.innerHTML = `<strong>${label}</strong> ${content}`;
}

el('module').innerHTML = modules.map(m => `<option value="${m.id}">${m.title}</option>`).join('');
el('module').addEventListener('change', event => moveModule(event.target.selectedIndex));
el('vorige-module').addEventListener('click', () => {
  moveModule(moduleIndex - 1);
  if (!moduleIndex) el('module').focus();
});
el('volgende-module').addEventListener('click', () => {
  moveModule(moduleIndex + 1);
  if (moduleIndex === modules.length - 1) el('module').focus();
});
for (const tab of tabs) {
  tab.addEventListener('click', () => moveMode(tab.dataset.tab));
  tab.addEventListener('keydown', event => {
    const i = tabs.indexOf(tab);
    const target = {ArrowLeft: (i + 2) % 3, ArrowRight: (i + 1) % 3, Home: 0, End: 2}[event.key];
    if (target === undefined) return;
    event.preventDefault();
    tabs[target].click();
    tabs[target].focus();
  });
}

el('opdracht').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.mode) {
    moveMode(button.dataset.mode);
    el('tab-' + mode).focus();
  }
  if (button.dataset.step) {
    stopLesson();
    nextLesson(step + Number(button.dataset.step), button.dataset.step);
  }
  switch (button.dataset.action) {
    case 'play-lesson': playLesson(); break;
    case 'hint': feedback('hint','! Hint',exercise().hint); break;
    case 'retry':
      exerciseState().passed = false;
      updateWork();
      refreshMeasurements();
      (el('getal') ?? el('antwoord').querySelector('button')).focus();
      break;
    case 'next':
      exerciseState().index = (exerciseState().index + 1) % lesson().exercises.length;
      exerciseState().passed = false;
      updateWork();
      refreshMeasurements();
      (el('getal') ?? el('antwoord').querySelector('button')).focus();
      break;
  }
});

el('opdracht').addEventListener('submit', event => {
  event.preventDefault();
  if (modelJob) {
    cancelAnimationFrame(modelJob);
    modelJob = 0;
    rebuild();
  }
  const task = exercise();
  const frame = frames[Math.round(position * (frames.length - 1))];
  const raw = el('getal')?.value.trim().replace('−','-').replace(',','.');
  if (task.evaluate && !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)) {
    feedback('hint','! Vul een getal in.', 'Je kunt een komma gebruiken voor decimalen.');
    return;
  }
  const success = task.evaluate ? Math.abs(Number(raw) - task.evaluate(calculation)) <= task.tolerance
    : task.target(calculation, frame, settings);
  if (!success) {
    feedback('bad','✗ Nog niet.', task.hint);
    return;
  }
  const state = exerciseState();
  state.passed = true;
  const old = progress[lesson().id];
  const completed = new Set(Array.isArray(old) ? old.filter(i => Number.isInteger(i) && i >= 0 && i < lesson().exercises.length) : []);
  completed.add(state.index);
  progress[lesson().id] = [...completed];
  persist(progressKey, progress);
  el('opdracht').querySelector('.module-level').textContent =
    `Opdracht ${state.index + 1} van ${lesson().exercises.length} · ${completed.size} voltooid`;
  feedback('good','✓ Goed.', task.feedback);
  refreshMeasurements();
});

el('bediening').addEventListener('input', event => {
  const input = event.target;
  const control = lesson().controls.find(c => c.id === input.dataset.setting);
  if (!control) return;
  settings[control.id] = control.options ? control.options[input.selectedIndex][0] : Number(input.value);
  const label = el('value-' + control.id);
  if (label) {
    label.textContent = fmt(settings[control.id],control.unit);
    input.setAttribute('aria-valuetext', label.textContent);
  }
  if (mode === 'vrij') persist(settingsKey, free);
  if (modelJob) cancelAnimationFrame(modelJob);
  modelJob = requestAnimationFrame(() => { modelJob = 0; rebuild(); });
});
el('herstel').addEventListener('click', () => {
  Object.assign(settings,defaults(lesson()));
  if (mode === 'vrij') persist(settingsKey, free);
  updateControls();
  rebuild();
});

for (const id of ['schema','doorsnede']) el(id).addEventListener('click', () => {
  view = id;
  drawnFrame = null;
  updateStage();
  paint();
});
for (const id of ['spoel','condensator','stuurrelais','contactors','aanloopmotor']) el(id).addEventListener('click', () => {
  converterPart = id;
  drawnFrame = null;
  updateStage();
  paint();
});
for (const id of ['front','output','filter']) el(id).addEventListener('click', () => {
  stage = id;
  windowName = initialWindow();
  updateStage();
  updateScope();
});
for (const id of ['fasekeuze','tijdwijzer']) el(id).addEventListener('focus', () => clock.pause(true));
for (const button of document.querySelectorAll('[data-jump]')) {
  button.addEventListener('click', () => {
    const target = el(button.dataset.jump);
    (target.querySelector('input, select') ?? target).focus({preventScroll: true});
    target.closest('.card').scrollIntoView({block: 'start'});
  });
}
el('tijdwijzer').addEventListener('input', event => seek(Number(event.target.value) / 1000));
el('fasekeuze').addEventListener('change', event => {
  clock.pause(true);
  focusPhase(event.target.value);
});
el('tijdbasis').addEventListener('change', event => {
  windowName = event.target.value;
  position = 0;
  updateScope();
});

clock.restart = () => {
  position = 0;
  if (mode === 'uitleg') nextLesson(0);
  else paint();
};
motion.addEventListener('change', event => { if (event.matches) clock.pause(true); });
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('[data-animatie-pauze]');
  if (button && clock.paused) {
    button.textContent = '▶ Afspelen';
    button.setAttribute('aria-pressed', 'true');
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && frameJob) {
    clock.cancelFrame(frameJob);
    frameJob = 0;
  }
  scheduleAnimation();
});
const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.target.id === 'stage') circuitVisible = entry.isIntersecting;
    else scopeVisible = entry.isIntersecting;
  }
  scheduleAnimation();
});
visibility.observe(el('stage'));
visibility.observe(el('plots'));
window.addEventListener('hashchange', readHash);
const terug = uitlegHulp.hervat();
if (!terug || !naarStap(terug)) readHash();
