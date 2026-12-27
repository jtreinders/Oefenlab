import { labs, number, calculate, makeTask, START_HEIGHT, START_TARGET } from './content.js';
import { draw, drawGraph } from './drawing.js';
import { lift, FLOOR, clamp } from './model.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = selector => document.querySelector(selector);
const sheet = $('#werkblad');
const clock = window.OefenlabAnimatie;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const modes = ['vrij', 'uitleg', 'oefen'];
const ids = Object.keys(labs);
const emptyMotion = id => ({ height: START_HEIGHT[id], from: 0, to: 0, elapsed: 0 });
const fresh = id => ({ settings: { ...labs[id].initial }, motion: emptyMotion(id), target: START_TARGET[id] });
const states = Object.fromEntries(ids.map(id => [id, {
  vrij: { ...fresh(id), baseline: [] },
  uitleg: { ...fresh(id), example: 0, step: 0 },
  oefen: { ...fresh(id), round: null },
}]));
let id;
let mode;
let forces = true;
let animation = null;
let frame;
let lessonTimer;
let auto = false;
let replay = null;
let mastered = [];
try {
  const saved = JSON.parse(localStorage.getItem('hijstechnieklab-voortgang') || '[]');
  if (Array.isArray(saved)) mastered = saved.filter(value => ids.includes(value));
} catch { /* The lab also works with storage disabled. */ }

const current = () => states[id][mode];
const lab = () => labs[id];
const report = (config, result) => lab().report(config.settings, result);
const measureText = ({ value, unit }) => [typeof value === 'number' ? number(value) : value, unit].filter(Boolean).join(' ');
const status = message => {
  const element = $('#transport-status');
  if (element) element.textContent = message;
};
const descriptions = {
  tower: [['kracht', 'Gewicht'], ['steun', 'Steunreactie'], ['kantel', 'Rechtsom rond kantellijn']],
  mobile: [['kracht', 'Gewicht'], ['steun', 'Steunreactie'], ['kantel', 'Rechtsom rond kantellijn']],
  hoist: [['kracht', 'Gewicht'], ['beweging', 'Dragende delen en trekrichting']],
  winch: [['kracht', 'Kabelbelasting'], ['beweging', 'Effectieve straal']],
  lift: [['kracht', 'Gewicht'], ['beweging', 'Bewegingsrichting']],
};

function fieldHtml(field, value) {
  const { key, label, options, unit, min, max, step } = field;
  const input = options
    ? `<select id="field-${key}" data-field="${key}">${options.map(([v, name]) =>
      `<option value="${v}"${v === value ? ' selected' : ''}>${name}</option>`).join('')}</select>`
    : `<output for="field-${key}">${number(value)} ${unit}</output>
       <input id="field-${key}" data-field="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-valuetext="${number(value)} ${unit}">`;
  return `<div class="field"><label for="field-${key}">${label}</label>${input}</div>`;
}

function bindField(input, field, onInput) {
  input.addEventListener(field.options ? 'change' : 'input', () => {
    const value = field.options ? field.options.find(([v]) => String(v) === input.value)[0] : Number(input.value);
    const output = input.parentElement.querySelector('output');
    if (output) {
      output.value = `${number(value)} ${field.unit}`.trim();
      input.setAttribute('aria-valuetext', output.value);
    }
    onInput(value);
  });
}

function updateParameters(config, key, value) {
  stopLesson();
  if (animation) stop();
  if (id === 'lift' && key !== 'target') {
    const result = calculate(id, config.settings, config.motion);
    const floor = result.height / FLOOR;
    config.motion = { ...config.motion, from: floor, to: floor, elapsed: 0 };
  }
  if (key === 'target') config.target = value;
  else config.settings[key] = value;
  replay = null;
  syncTransport();
  renderViewer();
}

function renderFree() {
  const config = current();
  const free = lab();
  const actions = id === 'lift'
    ? 'Rijd naar de doelverdieping' : 'Verplaats naar doelhoogte';
  sheet.innerHTML = `<div class="card">
    <div class="kop"><h2>Bedien de opstelling</h2>
      <details class="info"><summary aria-label="Hulp bij deze opstelling">?</summary><div>${free.note}</div></details>
    </div>
    <p>Hier zijn geen opgaven en geen score. ${free.instruction}</p>
    <div class="controls">${free.fields.filter(field => id !== 'lift' || config.settings.drive === 'traction' ||
      !['counter', 'regen'].includes(field.key)).map(field => fieldHtml(field, config.settings[field.key])).join('')}</div>
    <div class="target">${fieldHtml(free.target, config.target)}</div>
    <div class="actions">
      <button class="btn" type="button" id="move">${actions}</button>
      <button class="btn sec" type="button" id="demo">${free.demo[0]}</button>
      <button class="btn sec" type="button" id="reset">Beginstand</button>
    </div>
    <div id="transport-status" class="fb info" role="status"></div>
  </div>`;
  for (const input of sheet.querySelectorAll('[data-field]')) {
    const key = input.dataset.field;
    const field = [...free.fields, free.target].find(f => f.key === key);
    bindField(input, field, value => {
      updateParameters(config, key, value);
      if (key === 'drive') {
        renderFree();
        $('#field-drive').focus();
      } else {
        status('');
      }
    });
  }
  $('#move').onclick = () => travel(config.target);
  $('#demo').onclick = () => {
    const [, patch, target] = free.demo;
    const previous = { ...config.settings };
    Object.assign(config.settings, patch);
    config.target = target;
    renderFree();
    $('#demo').focus();
    travel(target, previous);
  };
  $('#reset').onclick = () => {
    stop();
    Object.assign(config, fresh(id));
    replay = null;
    renderFree();
    $('#reset').focus();
    syncTransport();
    renderViewer();
  };
}

function lessonConfig() {
  const config = current();
  const [, steps] = lab().examples[config.example];
  return { ...lab().initial, ...Object.assign({}, ...steps.slice(0, config.step + 1).map(step => step.patch)) };
}

function showStep(change) {
  const config = current();
  const previous = { ...config.settings };
  change(config);
  config.settings = lessonConfig();
  const step = lab().examples[config.example][1][config.step];
  renderLesson();
  travel(step.target, previous, true);
}

function renderLesson() {
  const config = current();
  const [, steps] = lab().examples[config.example];
  const step = steps[config.step];
  sheet.innerHTML = `<div class="card walk">
    <h2>Stap voor stap</h2>
    <div class="actions">${lab().examples.map(([title], i) =>
      `<button class="btn sec wex" type="button" data-example="${i}" aria-pressed="${config.example === i}">${title}</button>`).join('')}</div>
    <p class="progress">Stap ${config.step + 1} van ${steps.length}</p>
    <div class="actions wdots" aria-label="Uitlegstappen">${steps.map((s, i) =>
      `<button class="btn sec" type="button" data-step="${i}" aria-label="Stap ${i + 1}: ${s.title}"${config.step === i ? ' aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
    <div class="wstep"><h3>${step.title}</h3><p>${step.text}</p></div>
    ${window.UitlegHulp.html(step.id, HULP, { titel: step.title, laatste: id === ids.at(-1) && config.example === lab().examples.length - 1 && config.step === steps.length - 1 })}
    <div class="actions">
      <button class="btn sec" id="previous-step" type="button"${config.step === 0 ? ' disabled' : ''}>← Vorige</button>
      <button class="btn" id="next-step" type="button"${config.step >= steps.length - 1 ? ' disabled' : ''}>Volgende →</button>
      <button class="btn sec" id="autoplay" type="button">${auto ? 'Stop afspelen' : 'Speel alles af'}</button>
    </div>
    <div id="transport-status" class="fb info" role="status"></div>
  </div>`;
  const selectStep = (i, focus, fallback) => {
    stopLesson();
    showStep(c => { c.step = i; });
    ($(focus) ?? (fallback && $(fallback)))?.focus();
  };
  for (const button of sheet.querySelectorAll('[data-example]')) {
    button.onclick = () => {
      stopLesson();
      const example = Number(button.dataset.example);
      showStep(c => {
        c.example = example;
        c.step = 0;
        c.motion = emptyMotion(id);
      });
      $("[data-example='" + example + "']").focus();
    };
  }
  for (const button of sheet.querySelectorAll('[data-step]')) {
    const i = Number(button.dataset.step);
    button.onclick = () => selectStep(i, "[data-step='" + i + "']");
  }
  $('#previous-step').onclick = () => selectStep(config.step - 1, '#previous-step:not(:disabled)', '#next-step');
  $('#next-step').onclick = () => selectStep(config.step + 1, '#next-step:not(:disabled)', '#previous-step');
  $('#autoplay').onclick = () => {
    if (auto) {
      stopLesson();
      renderLesson();
    } else {
      auto = true;
      showStep(c => {
        c.step = 0;
        c.motion = emptyMotion(id);
      });
    }
    $('#autoplay').focus();
  };
  // Opent een leerling de hulp, dan stopt Speel alles af.
  for (const button of sheet.querySelectorAll('.uh-knop')) button.addEventListener('click', () => {
    if (!auto) return;
    stopLesson();
    $('#autoplay').textContent = 'Speel alles af';
    syncTransport();
  });
  window.UitlegHulp.koppel({ gaNaar: goToStep });
  sheet.querySelector('.walk').onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const i = clamp(config.step + (event.key === 'ArrowLeft' ? -1 : 1), 0, steps.length - 1);
    selectStep(i, "[data-step='" + i + "']");
  };
}

// Vanuit een hulptekst of na terugkomst uit een ander lab: open de stap met deze vaste ID.
function goToStep(stepId) {
  for (const module of ids) for (const [example, [, steps]] of labs[module].examples.entries()) {
    const step = steps.findIndex(s => s.id === stepId);
    if (step < 0) continue;
    Object.assign(states[module].uitleg, { example, step });
    navigate(module, 'uitleg');
    return;
  }
}

function stopLesson() {
  if (lessonTimer) clock.clear(lessonTimer);
  lessonTimer = null;
  auto = false;
}
function queueLesson() {
  if (!auto) return;
  const config = current();
  const steps = lab().examples[config.example][1];
  if (config.step === steps.length - 1) {
    auto = false;
    $('#autoplay').textContent = 'Speel alles af';
    return;
  }
  lessonTimer = clock.timeout(() => {
    lessonTimer = null;
    const hadFocus = sheet.contains(document.activeElement);
    showStep(c => { c.step++; });
    if (hadFocus) $('#autoplay').focus();
  }, 4200);
}

const helpNames = ['Met hulp', 'Minder hulp', 'Zelfstandig'];
function prepareTask(config) {
  const round = config.round;
  round.task = makeTask(id, round.index, round.variation);
  round.value = '';
  round.feedback = '';
  round.kind = '';
  round.hinted = round.help === 0;
  round.missed = false;
  round.solved = false;
  round.sub = 0;
  round.choice = null;
  config.settings = { ...round.task.settings };
  config.motion = emptyMotion(id);
  config.target = round.task.target ?? START_TARGET[id];
  if (round.task.key) config.settings[round.task.key] = round.task.initial;
  replay = null;
}
function startRound() {
  const config = current();
  config.round = { index: 0, correct: 0, independent: 0, answers: [], help: mastered.includes(id) ? 1 : 0,
    streak: 0, variation: Math.floor(Math.random() * 4) };
  prepareTask(config);
  render();
  $('#question').focus();
}

function givens(config, task) {
  const fields = lab().fields.filter(f => f.key !== task.key &&
    (id !== 'lift' || ['mass', 'counter', 'speed', 'drive'].includes(f.key)) &&
    (id !== 'winch' || f.key !== 'rpm'));
  return fields.map(f => {
    const value = config.settings[f.key];
    const label = f.options ? f.options.find(([v]) => v === value)[1] : `${number(value)} ${f.unit}`.trim();
    return `<div><dt>${f.label}</dt><dd>${label}</dd></div>`;
  }).join('') + (task.target === undefined ? '' :
    `<div><dt>${id === 'lift' ? 'Ritafstand' : 'Hijshoogte'}</dt><dd>${number(id === 'lift' ? task.target * FLOOR : task.target)} m</dd></div>`);
}

function renderPractice() {
  const config = current();
  const round = config.round;
  if (!round) {
    sheet.innerHTML = `<div class="card">
      <h2>Leerpad hijstechniek</h2><p>Kies een onderdeel. Reken met de meetgegevens en stel de opstellingen in. Een ronde heeft zes opdrachten.</p>
      <ol class="path">${ids.map((key, index) => `<li${key === id ? ' class="next"' : ''}>
        <span class="lvnum">${mastered.includes(key) ? '✓' : index + 1}</span>
        <div class="lvtxt"><strong>${labs[key].title}</strong><br><span>${mastered.includes(key) ? 'Beheerst' : 'Nog te beheersen'}</span></div>
        <button class="btn ${key === id ? '' : 'sec'}" type="button" data-start="${key}" aria-label="Start ${labs[key].title}">Start</button>
      </li>`).join('')}</ol>
    </div>`;
    for (const button of sheet.querySelectorAll('[data-start]')) button.onclick = () => {
      if (id !== button.dataset.start) navigate(button.dataset.start, 'oefen');
      if (!current().round) startRound();
      else $('#question, #result-title')?.focus();
    };
    return;
  }
  if (round.index === 6) {
    sheet.innerHTML = `<div class="card"><h2 id="result-title" tabindex="-1">${round.correct >= 5 ? 'Onderdeel beheerst' : 'Ronde afgerond'}</h2>
      <p>${round.correct} van de 6 in één keer goed. Daarvan ${round.independent} zonder hint.</p>
      <ol>${round.answers.map(answer => `<li>${answer ? 'In één keer goed' : 'Goed na een nieuwe poging'}</li>`).join('')}</ol>
      <div class="actions"><button id="new-round" class="btn" type="button">Opnieuw oefenen</button>
      <button id="back-to-path" class="btn sec" type="button">Terug naar leerpad</button></div></div>`;
    $('#new-round').onclick = startRound;
    $('#back-to-path').onclick = endRound;
    return;
  }
  const task = round.task;
  const field = lab().fields.find(f => f.key === task.key);
  // Met hulp: eerst de tussenstappen van een rekenopdracht (#1423).
  const sub = !round.solved && round.help === 0 && task.tussen && round.sub < task.tussen.length ? task.tussen[round.sub] : null;
  const soort = field ? 'stel in' : task.choices ? 'voorspel' : 'reken';
  const antwoordveld = field ? fieldHtml(field, config.settings[field.key])
    : task.choices ? `<div class="keuzes" role="radiogroup" aria-labelledby="question">${task.choices.map((keuze, i) =>
      `<label class="keuze"><input type="radio" name="keuze" value="${i}"${round.choice === i ? ' checked' : ''}${round.solved ? ' disabled' : ''}> ${keuze}</label>`).join('')}</div>`
    : `<label for="answer">${sub ? sub.text : 'Je antwoord'} (${sub ? sub.unit || 'getal' : task.unit})</label><input id="answer" type="text" inputmode="decimal" autocomplete="off">`;
  sheet.innerHTML = `<div class="card step">
    <div class="qhead"><strong>Opdracht ${round.index + 1} van 6 · ${soort}</strong><span class="sup">${'●'.repeat(3 - round.help)} <span>${helpNames[round.help]}</span></span></div>
    <h2 id="question" tabindex="-1">${task.text}</h2>
    <dl class="waarden">${givens(config, task)}</dl>
    ${task.tussen && round.help === 0 && !round.solved ? `<p class="small">Tussenstap ${Math.min(round.sub + 1, task.tussen.length + 1)} van ${task.tussen.length + 1}${sub ? '' : ': nu de hele opdracht'}</p>` : ''}
    <form class="answer" novalidate>
      ${antwoordveld}
      ${round.help === 0 && !round.solved ? `<p class="hand">${task.hint}</p>` : ''}
      <div class="actions">
        <button type="submit" class="btn"${round.solved ? ' disabled' : ''}>Controleer</button>
        ${round.help > 0 && !round.solved ? '<button id="hint" class="btn sec" type="button">Hint</button>' : ''}
        ${round.solved ? `<button id="next-task" class="btn" type="button">${round.index < 5 ? 'Volgende vraag →' : 'Bekijk je resultaat'}</button>` : ''}
        <button id="end-round" class="btn sec" type="button">Stoppen</button>
      </div>
    </form>
    <div id="feedback" class="fb ${round.kind}" role="status"></div>
    <div id="transport-status" class="fb info" role="status"></div>
  </div>`;
  if (task.choices) {
    sheet.querySelectorAll('input[name=keuze]').forEach(input => { input.onchange = () => { round.choice = Number(input.value); }; });
  }
  if (field) {
    const input = $('#field-' + field.key);
    input.disabled = round.solved;
    bindField(input, field, value => updateParameters(config, field.key, value));
  } else if (!task.choices) {
    $('#answer').value = round.value;
    $('#answer').disabled = round.solved;
    $('#answer').oninput = event => { round.value = event.target.value; };
  }
  $('#feedback').textContent = round.feedback;
  $('#end-round').onclick = endRound;
  if ($('#hint')) $('#hint').onclick = () => {
    round.hinted = true;
    feedback(round, 'hint', task.hint);
  };
  if ($('#next-task')) $('#next-task').onclick = () => {
    stop();
    round.index++;
    if (round.index < 6) prepareTask(config);
    else if (round.correct >= 5 && !mastered.includes(id)) {
      mastered.push(id);
      try { localStorage.setItem('hijstechnieklab-voortgang', JSON.stringify(mastered)); } catch { /* Optional. */ }
    }
    render();
    $('#question, #result-title').focus();
  };
  sheet.querySelector('form').onsubmit = event => {
    event.preventDefault();
    if (!round.solved) check(round, config, field);
  };
}

function endRound() {
  stop();
  Object.assign(current(), fresh(id), { round: null });
  replay = null;
  render();
  sheet.querySelector(`[data-start="${id}"]`).focus();
}

function feedback(round, kind, message) {
  round.feedback = message;
  round.kind = kind;
  const box = $('#feedback');
  box.className = 'fb ' + kind;
  box.textContent = message;
}

function check(round, config, field) {
  const task = round.task;
  const value = round.value.trim().replace(',', '.');
  if (task.choices) {
    if (round.choice === null) {
      feedback(round, 'info', 'Kies eerst een antwoord.');
      return;
    }
    const keuze = task.choices[round.choice];
    if (keuze !== task.answer) {
      round.missed = true;
      feedback(round, 'bad', 'Nog niet goed. ' + (task.wrongs[keuze] ?? task.hint) + (round.hinted ? '' : ' Kies opnieuw.'));
      return;
    }
  } else if (!field && !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) {
    feedback(round, 'info', 'Vul een getal in. De eenheid staat er al bij.');
    $('#answer').focus();
    return;
  }
  const sub = !field && !task.choices && round.help === 0 && task.tussen && round.sub < task.tussen.length ? task.tussen[round.sub] : null;
  if (sub) {
    if (Math.abs(Number(value) - sub.answer) <= sub.tolerance) {
      round.sub++;
      round.value = '';
      renderPractice();
      feedback(round, 'good', `Goed: ${number(sub.answer, 2)} ${sub.unit}. ${round.sub < task.tussen.length ? 'Op naar de volgende stap.' : 'Reken nu de hele opdracht uit.'}`);
      $('#answer').focus();
    } else feedback(round, 'bad', `Nog niet goed. ${task.hint}`);
    return;
  }
  if (!task.choices) {
    const solved = field ? task.check(config.settings[task.key]) : Math.abs(Number(value) - task.answer) <= task.tolerance;
    if (!solved) {
      round.missed = true;
      const denkfout = !field && (task.fouten ?? []).find(([w]) => Math.abs(Number(value) - w) <= Math.max(task.tolerance, Math.abs(w) * 0.02));
      feedback(round, 'bad', 'Nog niet goed. ' + (denkfout ? denkfout[1] : task.hint));
      return;
    }
  }
  if (task.after) config.settings = { ...task.after };
  round.solved = true;
  if (!round.missed) round.correct++;
  if (!round.missed && !round.hinted) round.independent++;
  round.answers.push(!round.missed);
  const oldHelp = round.help;
  round.streak = round.missed ? 0 : round.streak + 1;
  if (round.missed) round.help = Math.max(0, round.help - 1);
  else if (round.streak >= (round.help === 0 ? 2 : 3)) {
    round.help = Math.min(2, round.help + 1);
    round.streak = 0;
  }
  round.feedback = 'Goed! ' + task.reason + (oldHelp !== round.help ? ' Volgende opdracht: ' + helpNames[round.help] + '.' : '');
  round.kind = 'good';
  renderPractice();
  renderViewer();
  $('#next-task').focus();
  travel(config.target);
}

function canMove(config) {
  const r = calculate(id, config.settings, config.motion);
  if (r.blocked) return 'De lier blijft stil door een tekort aan motorkoppel.';
  if (r.overloaded) return 'De hijsbeweging stopt aan de grens van dit onderwijsmodel. Verander de opstelling.';
  return '';
}

function travel(target, previous, explain = false) {
  stop();
  const config = current();
  const start = { ...config.motion };
  const problem = canMove(config);
  const goal = problem ? start.height : target;
  if (problem) status(problem);
  else status('');
  let seconds;
  if (id === 'lift') {
    start.from = calculate(id, config.settings, start).height / FLOOR;
    start.to = target;
    start.elapsed = 0;
    seconds = lift(config.settings, start.from, start.to).duration;
  } else if (id === 'winch') {
    seconds = Math.abs(goal - start.height) / calculate(id, config.settings, start).speed;
  } else {
    seconds = Math.abs(goal - start.height) / (id === 'hoist' ? 0.9 : 3.5);
  }
  const animatedSettings = previous && ['tower', 'mobile'].includes(id) && Object.keys(previous)
    .some(key => previous[key] !== config.settings[key]);
  const duration = reduced.matches ? 0 : Math.min(8000, Math.max(animatedSettings ? 800 : 0, seconds * 1000));
  const animate = () => {
    animation = { start, goal, seconds, duration, previous: animatedSettings ? previous : null, t0: clock.now(), explain };
    syncTransport();
    tick(clock.now());
  };
  replay = animate;
  animate();
}

function syncTransport() {
  $('#pause').disabled = !animation && !auto;
  $('#pause').textContent = clock.paused ? 'Hervatten' : 'Pauzeren';
  $('#restart').disabled = !replay;
}
function stop() {
  if (frame) clock.cancelFrame(frame);
  frame = null;
  animation = null;
  clock.pause(false);
  syncTransport();
}
function tick(time) {
  frame = null;
  const { start, goal, seconds, duration, previous, t0, explain } = animation;
  const fraction = duration ? clamp((time - t0) / duration, 0, 1) : 1;
  const config = current();
  if (id === 'lift') config.motion = { ...start, elapsed: seconds * fraction };
  else config.motion.height = start.height + (goal - start.height) * fraction;
  const pose = previous && fraction < 1 ? Object.fromEntries(Object.keys(previous).map(key =>
    [key, previous[key] + (config.settings[key] - previous[key]) * fraction])) : config.settings;
  renderViewer(fraction === 1, pose);
  if (fraction < 1) frame = clock.frame(tick);
  else {
    animation = null;
    if (explain) queueLesson();
    syncTransport();
  }
}

function renderViewer(full = true, pose = current().settings) {
  const config = current();
  const unlocked = mode !== 'oefen' || config.round?.solved || config.round?.index === 6;
  const result = calculate(id, pose, config.motion);
  draw($('#stage'), id, pose, result, config.motion, unlocked && forces);
  const measure = $('#metingen');
  const chart = $('#grafiekkaart');
  measure.hidden = !unlocked;
  chart.hidden = !unlocked;
  $('#forces').hidden = !unlocked;
  $('#forces').setAttribute('aria-pressed', String(forces));
  $('#measure-controls').hidden = mode !== 'vrij';
  if (full) {
    $('#legend').hidden = !unlocked || !forces;
    $('#legend').innerHTML = descriptions[id].map(([cls, label]) => `<span><i class="${cls}" aria-hidden="true"></i>${label}</span>`).join('');
    const caption = unlocked ? lab().caption(result, pose) : 'Bekijk de opstelling. Na het controleren verschijnen de metingen en de grafiek.';
    if ($('#caption').textContent !== caption) $('#caption').textContent = caption;
  }
  if (!unlocked) return;
  $('#values').innerHTML = report({ ...config, settings: pose }, result).map(m =>
    `<div><dt>${m.label}</dt><dd>${measureText(m)}</dd></div>`).join('');
  const spec = lab().graph(pose, result, config.motion);
  drawGraph($('#graph'), spec);
  if (full) {
    renderChartDetails(spec);
    renderBaseline();
  }
}

function renderChartDetails(spec) {
  $('#chart-title').textContent = spec.title;
  $('#chart-warning').hidden = id !== 'tower' && id !== 'mobile';
  const pointLabel = id === 'tower' || id === 'mobile' ? 'gekozen last' : 'huidige meting';
  const sub = spec.other.length ? ` Streeplijn: ${spec.otherLabel.toLowerCase()}.` : '';
  const position = `Punt (${pointLabel}): ${number(spec.current[0])}, ${number(spec.current[1])}.`;
  $('#chart-caption').textContent = `${spec.y} tegen ${spec.x}.${sub} ${position}`;
  $('#table-head').innerHTML = `<tr><th scope="col">${spec.x}</th><th scope="col">${spec.y}</th>${spec.other.length ?
    `<th scope="col">${spec.otherLabel}</th>` : ''}</tr>`;
  $('#table-body').innerHTML = spec.points.filter((_, i) => spec.points.length <= 6 || i % 6 === 0).map(([x, y]) => {
    const other = spec.other.find(p => p[0] === x) || spec.other[0];
    return `<tr><td>${number(x)}</td><td>${number(y)}</td>${other ? `<td>${number(other[1])}</td>` : ''}</tr>`;
  }).join('');
}
function renderBaseline() {
  const baseline = mode === 'vrij' ? current().baseline : [];
  $('#baseline').hidden = baseline.length === 0;
  $('#clear-capture').hidden = baseline.length === 0;
  $('#capture-status').textContent = baseline.length ? 'Bewaarde meting ter vergelijking' : '';
  $('#baseline').innerHTML = baseline.map(m => `<div><dt>${m.label}</dt><dd>${measureText(m)}</dd></div>`).join('');
}
function render() {
  for (const tab of document.querySelectorAll('[data-mode]')) {
    const selected = tab.dataset.mode === mode;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  sheet.setAttribute('aria-labelledby', 'tab-' + mode);
  $('#module').value = id;
  $('#previous-module').disabled = ids.indexOf(id) === 0;
  $('#next-module').disabled = ids.indexOf(id) === ids.length - 1;
  $('#beeldtitel').textContent = lab().title;
  $('#limit-title').textContent = 'Modelgrenzen · ' + lab().title;
  $('#limits').textContent = lab().limits;
  $('#chart-data').open = false;
  if (mode === 'vrij') renderFree();
  else if (mode === 'uitleg') renderLesson();
  else renderPractice();
  syncTransport();
  renderViewer();
}
function navigate(module, workMode, updateUrl = true) {
  stopLesson();
  stop();
  replay = null;
  id = ids.includes(module) ? module : ids[0];
  mode = modes.includes(workMode) ? workMode : 'vrij';
  if (mode === 'uitleg') {
    const config = current();
    config.settings = lessonConfig();
  }
  if (updateUrl) history.replaceState(null, '', '#' + id + '/' + mode);
  render();
}

$('#module').innerHTML = ids.map(key => `<option value="${key}">${labs[key].title}</option>`).join('');
$('#module').onchange = event => navigate(event.target.value, mode);
$('#previous-module').onclick = () => navigate(ids[ids.indexOf(id) - 1], mode);
$('#next-module').onclick = () => navigate(ids[ids.indexOf(id) + 1], mode);
for (const tab of document.querySelectorAll('[data-mode]')) {
  tab.onclick = () => navigate(id, tab.dataset.mode);
  tab.onkeydown = event => {
    const index = modes.indexOf(mode);
    const steps = { ArrowRight: (index + 1) % modes.length, ArrowLeft: (index + modes.length - 1) % modes.length,
      Home: 0, End: modes.length - 1 };
    if (!Object.hasOwn(steps, event.key)) return;
    event.preventDefault();
    navigate(id, modes[steps[event.key]]);
    $('#tab-' + mode).focus();
  };
}
$('#pause').onclick = () => {
  clock.pause(!clock.paused);
  syncTransport();
};
$('#restart').onclick = () => {
  if (lessonTimer) clock.clear(lessonTimer);
  lessonTimer = null;
  stop();
  replay?.();
};
$('#forces').onclick = () => {
  forces = !forces;
  renderViewer();
};
$('#capture').onclick = () => {
  const config = current();
  config.baseline = report(config, calculate(id, config.settings, config.motion));
  renderBaseline();
};
$('#clear-capture').onclick = () => {
  current().baseline = [];
  renderBaseline();
  $('#capture').focus();
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden && (animation || auto)) {
    clock.pause(true);
    syncTransport();
  }
});
reduced.addEventListener('change', () => {
  if (reduced.matches && animation) {
    if (frame) clock.cancelFrame(frame);
    animation.duration = 0;
    clock.pause(false);
    tick(clock.now());
  }
});
const route = () => {
  const [module, workMode] = location.hash.slice(1).split('/');
  navigate(module, workMode, false);
};
window.addEventListener('hashchange', route);
route();
const resumed = window.UitlegHulp.hervat();
if (resumed) goToStep(resumed);
