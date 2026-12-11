import { modules, defaults } from './modules.mjs';
import { correctAnswer, makeQuestion, number } from './questions.mjs';
import { paintScene, paintGraph, graphData, graphLegend } from './visuals.mjs';
import { phaseInstant } from './model.mjs';

const $ = id => document.getElementById(id);
const modes = ['oefenen', 'vrij', 'uitleg'];
const levels = ['vmbo', 'mbo', 'hbo'];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let progress = {};
try { progress = JSON.parse(localStorage.getItem('elektriciteitsnetlab-voortgang')) ?? {}; } catch {}
const states = Object.fromEntries(Object.entries(modules).map(([id, module]) => [id, {
  free: defaults(module), example: 0, step: 0, level: levels[0], round: null,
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
const measure = (label, value, unit = '', alert = false) => ({ label, value, unit, alert });
const timeLabel = (index, offset = 0) => {
  const hour = String((Math.floor(index / 4) + offset) % 24).padStart(2, '0');
  return `${hour}:${String((index % 4) * 15).padStart(2, '0')}`;
};

function readings(a, r) {
  switch (id) {
    case 'transformator': return [
      measure('Wikkelverhouding N₂/N₁', r.ratio), measure('Uitgangsspanning', r.u2, 'V'),
      measure('Primaire stroom (effectief)', r.i1, 'A'), measure('Secundaire stroom (effectief)', r.i2, 'A'),
      measure('Piekflux', r.flux * 1000, 'mWb'), measure('Ingangsvermogen', r.input, 'W'),
      measure('Uitgangsvermogen', r.output, 'W'), measure('Koperverlies', r.copperLoss, 'W'),
      measure('Kernverlies', r.coreLoss, 'W'), measure('Rendement', r.efficiency === null ? '—' : r.efficiency * 100, '%'),
    ];
    case 'transport': return [
      measure('Lijnstroom', r.current, 'A'), measure('Weerstand per lijn', r.resistance, 'Ω'),
      measure('Vermogen aan de ingang', r.supply, 'MW'), measure('Vermogen bij ontvangst', a.power, 'MW'),
      measure('Zendspanning', r.sendingVoltage, 'kV'), measure('Lijnverlies', r.loss, 'MW'),
      measure('Verlies per uur', r.loss, 'MWh'), measure('Verliesdeel van opwek', 100 * r.loss / r.supply, '%'),
    ];
    case 'driefasen': return [
      measure('Takspanning (effectief)', r.windingVoltage, 'V'), measure('Takstroom (effectief)', r.windingCurrent, 'A'),
      measure('Lijnstroom (effectief)', r.lineCurrent, 'A'), measure('Totaal vermogen', r.power / 1000, 'kW'),
      ...phaseInstant(a.time, a.voltage).map((u, i) => measure(`L${i + 1} op ${number(a.time, 3)} ms`, u, 'V')),
    ];
    case 'laadpalen': return [
      measure('Gevraagd per auto', r.requested, 'kW'), measure('Uit net per auto', r.perCar, 'kW'),
      measure('Naar accu per auto', r.perCar * a.efficiency, 'kW'), measure('Alle auto’s uit het net', r.total, 'kW'),
      measure('Stroom per gebruikte aansluitfase', r.lineCurrent, 'A'), measure('Laadtijd per auto', r.hours, 'uur'),
      measure('Totaal omzettingsverlies', r.loss, 'kW'),
    ];
    case 'netbalancering': {
      const s = r[a.time];
      const residual = Math.abs(s.residual) < 1e-8 ? 0 : s.residual;
      return [
        measure('Productie', s.production, 'MW'), measure('Vraag', s.load, 'MW'),
        measure('Verschil vóór regeling (vraag − productie)', s.gap, 'MW'),
        measure(s.storage.power > 0 ? 'Opslag levert' : 'Opslag neemt op', Math.abs(s.storage.power), 'MW'),
        measure('Voorraad einde kwartier', s.storage.stored, 'MWh'),
        measure(s.transfer >= 0 ? 'Import' : 'Export', Math.abs(s.transfer), 'MW'),
        measure(residual > 0 ? 'Resttekort' : residual < 0 ? 'Restoverschot' : 'In balans', Math.abs(residual), 'MW', residual !== 0),
      ];
    }
    case 'netcongestie': {
      const s = r.samples[a.time];
      const overload = s.current - a.limit > 1e-8;
      return [
        measure('Woningen', s.housePower, 'kW'), measure('Warmtepompen', s.heat, 'kW'),
        measure('Zonnepanelen', s.sun, 'kW'), measure('Auto’s', s.carPower, 'kW'),
        measure(s.storage.power > 0 ? 'Opslag levert' : 'Opslag neemt op', Math.abs(s.storage.power), 'kW'),
        measure('Voorraad einde kwartier', s.storage.stored, 'kWh'),
        measure(s.grid >= 0 ? 'Import via kabel' : 'Teruglevering via kabel', Math.abs(s.grid), 'kW'),
        measure(overload ? 'Kabelstroom · boven grens' : 'Kabelstroom · binnen grens', s.current, 'A', overload),
        measure('Kabelgrens', a.limit, 'A'), measure('Dagsmaximum (absolute waarde)', r.peak, 'kW'),
        measure('Tijd boven kabelgrens', r.overloadHours, 'uur'),
        measure('Ontbrekende auto-energie bij vertrek', r.remaining, 'kWh', r.remaining > 1e-8),
      ];
    }
  }
}

function timeField() {
  if (id === 'driefasen') return { key: 'time', label: 'Tijd in de periode', unit: 'ms', min: 0, max: 20, step: 0.1 };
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
    <div class="net-actions">
      <button class="btn sec" data-move="-1" ${step === 0 ? 'disabled' : ''}>← Vorige</button>
      <button class="btn" data-move="1" ${step === steps.length - 1 ? 'disabled' : ''}>Volgende →</button>
      <button class="btn sec" id="auto-lesson">${lessonTimer ? 'Pauzeer uitleg' : 'Speel alles af'}</button>
    </div>
  </article><article class="card"><h2>Meetwaarden</h2><dl class="net-measures"></dl></article>
  <article class="card"><h2>Rekenregels</h2><ul>${module().formulas.map(rule => `<li>${rule}</li>`).join('')}</ul></article></div>`;
}

function exerciseLevel() {
  return `<label class="net-level">Niveau <select id="level">
    ${levels.map(level => `<option ${level === state().level ? 'selected' : ''}>${level}</option>`).join('')}
    </select></label>`;
}

function renderExercise(focus) {
  const round = state().round;
  const level = state().level;
  let html;
  if (!round) {
    const best = progress[id]?.[level];
    html = `<article class="card"><h2>Leerpad · ${module().title}</h2>${exerciseLevel()}
      <p>Begin met vmbo voor de basis, kies mbo om een installatie door te rekenen of oefen met de extra modelstap op hbo-niveau.</p>
      <p>Je krijgt zes vragen. Bij vijf foutloze antwoorden beheers je deze ronde. Na goede antwoorden krijg je minder hulp.</p>
      ${Number.isInteger(best) ? `<p class="net-score">Beste ronde: ${best} van 6 foutloos.</p>` : ''}
      <button class="btn" id="start-round">Start ronde</button></article>`;
  } else if (round.index === 6) {
    const mastered = round.score >= 5;
    html = `<article class="card"><h2 tabindex="-1">Resultaat</h2>
      <p class="net-score">${round.score} van 6 foutloos · ${round.hints} hints gebruikt</p>
      <p>${mastered ? 'Je beheerst deze ronde.' : 'Bekijk de vragen waarbij je een tweede poging nodig had.'}</p>
      <ol>${round.results.map((ok, i) => `<li>${ok ? '✓ Foutloos' : '✗ Meer pogingen'} · ${makeQuestion(id, level, i).prompt}</li>`).join('')}</ol>
      <button class="btn" id="stop-round">Naar het leerpad</button></article>`;
  } else {
    const q = makeQuestion(id, level, round.index);
    const showHint = round.help === 0 || round.hint;
    html = `<div class="net-work"><article class="card">
      <div class="qhead"><h2 tabindex="-1">${module().title} · ${level}</h2></div>
      <p class="net-score" aria-live="polite">Vraag ${round.index + 1} van 6 · ${['Met hulp', 'Minder hulp', 'Zelfstandig'][round.help]}</p>
      <button class="btn sec" id="stop-round">Stoppen</button>
      </article>
      <article class="card step"><h3><span class="num">1</span> Lees de gegevens</h3><p>${q.given}</p></article>
      <article class="card step"><h3><span class="num">2</span> Bereken je antwoord</h3>
      <form id="answer-form"><label for="answer">${q.prompt}</label>
        <div class="net-answer"><input id="answer" type="text" inputmode="decimal" autocomplete="off" aria-describedby="answer-unit answer-rounding" ${round.done ? 'readonly' : ''}>
        <span id="answer-unit">${q.unit}</span></div>
        <p id="answer-rounding">Rond zo nodig af op twee decimalen.</p>
        <div class="net-actions">
          <button class="btn" ${round.done ? 'disabled' : ''}>Controleer</button>
          ${round.help === 1 && !round.hint && !round.done ? '<button class="btn sec" id="hint" type="button">Hint</button>' : ''}
          ${round.done ? `<button class="btn sec" id="next-question" type="button">${round.index === 5 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : ''}
        </div>
      </form>
      ${showHint ? `<p class="net-hint">${q.hint}</p>` : ''}
      <p class="fb ${round.done ? 'good' : 'bad'}" role="status">${round.feedback}</p></article></div>`;
  }
  $('oefenen').innerHTML = html;
  if ($('answer')) $('answer').value = round.answer;
  if (focus) ($('oefenen').querySelector(focus) ?? $('answer'))?.focus();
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
  current = mode === 'uitleg' ? lessonSettings() : state().free;
  result = module().solve(current);
  graph = graphData(id, current, result);
  const data = readings(current, result);
  $(mode).querySelector('.net-measures').innerHTML = data.map(({ label, value, unit, alert }) =>
    `<div ${alert ? 'class="net-alert"' : ''}><dt>${label}</dt><dd>${typeof value === 'number' ? number(value) : value}${unit && value !== '—' ? ' ' + unit : ''}</dd></div>`).join('');
  $('chart-title').textContent = graph.title;
  $('legend').innerHTML = graphLegend(graph).map(({ label, color, style }) =>
    `<li><span style="border-color:${color};border-top-style:${style}" aria-hidden="true"></span>${label}</li>`).join('');
  $('scene').setAttribute('aria-label', `Schema · ${module().title}`);
  $('scene-help').textContent = module().help;
  $('scene-caption').textContent = module().caption;
  $('scene-key').textContent = id === 'transformator' ? '● Lading · gestreepte lijn = flux' :
    id === 'driefasen' ? 'L1, L2, L3 = fasen' : '» Richting van energieoverdracht';
  const timed = hasDay() || id === 'driefasen';
  const canPlay = !reduced.matches && (!timed || mode === 'vrij');
  $('play').hidden = !canPlay;
  if (mode === 'vrij') syncControls();
  updateTable();
  draw();
}

function draw() {
  paintScene($('scene'), id, current, result, phase);
  paintGraph($('chart'), graph, id === 'transformator' ? phase * 20 : graph.cursor);
}

function tick(timestamp) {
  if (!playing) return;
  const delta = previousFrame ? timestamp - previousFrame : 0;
  previousFrame = timestamp;
  elapsed += delta;
  const timed = mode === 'vrij' && (hasDay() || id === 'driefasen');
  if (timed && elapsed >= (hasDay() ? 850 : 120)) {
    const a = state().free;
    a.time = hasDay() ? (a.time + 1) % 96 : (Math.round(a.time * 10) + 2) % 201 / 10;
    updateModel();
    elapsed = 0;
  }
  if (!reduced.matches && id !== 'driefasen') {
    phase = (phase + delta / 2300) % 1;
    paintScene($('scene'), id, current, result, phase);
    if (id === 'transformator') paintGraph($('chart'), graph, phase * 20);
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
  $('exercise-view').hidden = mode !== 'oefenen';
  $('model-view').hidden = mode === 'oefenen';
  if (mode === 'oefenen') renderExercise();
  if (mode === 'vrij') renderFree();
  if (mode === 'uitleg') renderLesson();
  if (mode !== 'oefenen') {
    phase = 0;
    updateModel();
    if (!reduced.matches && mode === 'vrij' && id !== 'driefasen' && !hasDay()) play(true);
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
reduced.addEventListener('change', event => {
  if (event.matches) play(false);
  if (mode !== 'oefenen') updateModel();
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
  }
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
  if (event.target.id === 'level') {
    state().level = event.target.value;
    renderExercise('#level');
  }
});
$('oefenen').addEventListener('input', event => {
  if (event.target.id === 'answer') state().round.answer = event.target.value;
});
$('oefenen').addEventListener('click', event => {
  const s = state();
  switch (event.target.id) {
    case 'start-round':
      s.round = { index: 0, score: 0, mistakes: 0, hints: 0, help: 0, streak: 0, feedback: '', answer: '', results: [] };
      renderExercise('h2'); break;
    case 'stop-round': s.round = null; renderExercise('#start-round'); break;
    case 'hint':
      s.round.hint = true;
      s.round.hints++;
      renderExercise('#answer');
      break;
    case 'next-question': {
      const r = s.round;
      r.index++;
      Object.assign(r, { mistakes: 0, done: false, hint: false, feedback: '', answer: '' });
      if (r.index === 6) {
        try {
          progress[id] ??= {};
          progress[id][s.level] = Math.max(r.score, progress[id][s.level] ?? 0);
          localStorage.setItem('elektriciteitsnetlab-voortgang', JSON.stringify(progress));
        } catch {}
      }
      renderExercise('h2');
      break;
    }
  }
});
$('oefenen').addEventListener('submit', event => {
  event.preventDefault();
  const s = state();
  const r = s.round;
  if (r.done) return;
  const q = makeQuestion(id, s.level, r.index);
  if (correctAnswer(r.answer, q.answer)) {
    r.done = true;
    const clean = r.mistakes === 0;
    r.results.push(clean);
    r.score += Number(clean);
    r.streak += Number(clean);
    const lift = clean && r.help < 2 && r.streak >= r.help + 2;
    if (lift) { r.help++; r.streak = 0; }
    r.feedback = `Goed! ${number(q.answer)} ${q.unit}. ${q.feedback}${lift ? ' Bij de volgende vraag krijg je minder hulp.' : ''}`;
    renderExercise('#next-question');
  } else {
    const filled = r.answer.trim();
    if (filled) {
      r.mistakes++;
      r.help = Math.max(0, r.help - 1);
      r.hint = true;
      r.streak = 0;
    }
    r.feedback = filled ? 'Nog niet goed. Controleer je berekening met de hint en probeer opnieuw.' : 'Vul eerst een getal in.';
    renderExercise('#answer');
  }
});

if (matchMedia('(max-width: 879px)').matches) $('chart-panel').open = false;
show(id, mode, true);
document.fonts.ready.then(() => { if (mode !== 'oefenen') draw(); });
