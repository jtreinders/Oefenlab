import { initial, models, STEP } from './model.js';
import { modules, questions } from './lessen.js';
import { mountDiagram, updateDiagram, moveDiagram, caption } from './beeld.js';

const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const modes = ['oefenen', 'vrij', 'uitleg'];
const colors = ['#a93919', '#17638e', '#216a4c'];
const patterns = ['', '7 4', '2 4'];
const storageKey = 'installatietechnieklab-voortgang';
const number = (value, digits = 1) => value.toLocaleString('nl-NL', { maximumFractionDigits: digits });
const formatted = (value, unit, digits) => `${number(value, digits)}${unit ? ` ${unit}` : ''}`;

let progress = {};
try { progress = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
const states = Object.fromEntries(Object.entries(modules).map(([id, module]) => [id, {
  free: makeRun(id, module.defaults), lesson: 0, lessonExample: 0, exercise: null, chart: 0, view: 'diagram',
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
  moduleNav.querySelectorAll('a').forEach(link => {
    link.href = `#${link.dataset.id}/${mode}`;
    if (link.dataset.id === id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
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
      <div class="actions">
        <button class="btn sec" type="button" id="previous" ${current.lesson === 0 ? 'disabled' : ''}>← Vorige</button>
        <button class="btn" type="button" id="next" ${current.lesson === module.steps.length - 1 ? 'disabled' : ''}>Volgende →</button>
        <button class="btn sec" type="button" id="autolesson" aria-pressed="${lessonPlay}">${lessonPlay ? 'Uitleg stoppen' : 'Speel alles af'}</button>
      </div>
    </article>
    <article class="card"><h3>Alles op een rij</h3><p>${module.summary}</p>${help(module.help)}
      <details><summary>Verdieping met een rekenvoorbeeld</summary><p>${module.extension}</p></details>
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
  panel.querySelector('.walk').addEventListener('keydown', event => {
    if (event.target.tagName === 'SELECT') return;
    const delta = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (delta) {
      event.preventDefault();
      lessonStep(current.lesson + delta);
    }
  });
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

function startRound() {
  const variant = 1 + Math.floor(Math.random() * 5);
  const items = questions(modules[id], variant).map((question, index) => {
    const options = question.wrong ? [...question.wrong] : [];
    if (question.wrong) options.splice((variant + index) % (options.length + 1), 0, question.good);
    return { question, options };
  });
  states[id].exercise = { items, index: 0, clean: 0, support: 2, streak: 0, tried: false, value: '' };
  renderExercise();
  updateViewer();
  $('#vraag')?.focus();
}

function renderPath() {
  const module = modules[id];
  panel.innerHTML = `<article class="card">
    <h2>Leerpad installatietechniek</h2>
    <p>Kies hierboven een installatie. Per module krijg je zes vragen. Bij vijf foutloze antwoorden beheers je deze ronde.</p>
    <ol class="path">${Object.entries(modules).map(([key, m], index) =>
      `<li class="${key === id ? 'next' : ''}"><span class="lvnum">${progress[key]?.best >= 5 ? '✓' : index + 1}</span>
      <span class="lvtxt"><strong>${m.title}</strong><br>${progress[key] ? `Beste ronde: ${progress[key].best} van 6 foutloos` : 'Nog geen afgeronde ronde'}</span>
      <button type="button" class="btn ${key === id ? '' : 'sec'}" data-round="${key}" aria-label="Start ${m.title}">Start</button></li>`).join('')}</ol>
    ${help(module.goal)}
  </article>`;
  panel.querySelectorAll('[data-round]').forEach(button => button.addEventListener('click', () => {
    go(button.dataset.round, 'oefenen');
    startRound();
  }));
}

function renderExercise() {
  const attempt = states[id].exercise;
  if (!attempt) {
    renderPath();
    return;
  }
  if (attempt.done) {
    panel.innerHTML = `<article class="card"><h2 id="vraag" tabindex="-1">Resultaat</h2><p aria-live="polite">
      <strong>${attempt.clean} van 6 foutloos.</strong> ${attempt.clean >= 5 ? 'Deze ronde beheers je.' : 'Bekijk de uitleg en probeer deze ronde opnieuw.'}</p>
      <div class="actions"><button type="button" class="btn" id="new-round">Opnieuw</button>
      <button type="button" class="btn sec" id="stop">Naar het leerpad</button></div></article>`;
    $('#new-round').addEventListener('click', startRound);
    $('#stop').addEventListener('click', stopRound);
    return;
  }
  const { question, options } = attempt.items[attempt.index];
  const checked = Boolean(attempt.correct);
  const helpLabel = ['●○○ Zelfstandig', '●●○ Minder hulp', '●●● Met hulp'][attempt.support];
  const module = modules[id];
  panel.innerHTML = `<article class="card step">
    <div class="qhead"><span>Vraag ${attempt.index + 1} van 6</span><span id="hulpscore">${helpLabel}</span><span id="round-score" class="score" aria-live="polite">${attempt.clean} foutloos</span>
      <button class="btn sec" type="button" id="stop">Stoppen</button></div>
    <h2 id="vraag" tabindex="-1">${module.title}</h2>
    <p class="prompt">${question.prompt}</p>
    ${question.diagnosis ? compareTable(module, module.defaults, initial(id, module.defaults)) : ''}
    <form id="answer">
      <h3><span class="num">1</span> ${question.diagnosis ? 'Vergelijk de meetwaarden' : options.length ? 'Denk aan de werking' : 'Bepaal welke waarden je nodig hebt'}</h3>
      <p id="hint" ${attempt.support === 2 || attempt.hint ? '' : 'hidden'}>${question.hint}</p>
      <h3><span class="num">2</span> Geef je antwoord</h3>
      ${options.length ? `<fieldset class="answer" ${checked ? 'disabled' : ''}><legend>Kies één antwoord</legend>
        ${options.map((option, i) => `<label><input type="radio" name="keuze" value="${i}" ${attempt.value === String(i) ? 'checked' : ''}> ${option}</label>`).join('')}</fieldset>` :
        `<label class="number-answer" for="getal">Vermogen (${question.unit})</label>
        <input type="text" inputmode="decimal" autocomplete="off" id="getal" name="getal" ${checked ? 'disabled' : ''}>`}
      <div class="actions">
        <button class="btn" type="submit" ${checked ? 'disabled' : ''}>Controleer</button>
        <button class="btn sec" id="show-hint" type="button" ${attempt.support === 2 || checked ? 'hidden' : ''}>Hint</button>
        <button class="btn sec" id="next-question" type="button" ${checked ? '' : 'hidden'}>${attempt.index === 5 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>
      </div>
    </form>
    <div id="feedback" class="fb" role="status"></div>
  </article>`;

  if (!options.length) $('#getal').value = attempt.value;
  showFeedback(attempt);
  $('#stop').addEventListener('click', stopRound);
  $('#show-hint').addEventListener('click', () => {
    attempt.hint = true;
    $('#hint').hidden = false;
  });
  $('#answer').addEventListener('input', event => { attempt.value = event.target.value; });
  $('#answer').addEventListener('submit', event => {
    event.preventDefault();
    if (checked) return;
    if (attempt.value.trim() === '') {
      attempt.feedback = ['info', 'Geef eerst een antwoord.', 'Vul de tweede stap in.'];
      showFeedback(attempt);
      return;
    }
    const normalized = attempt.value.trim().replace(',', '.');
    const correct = options.length ? options[Number(normalized)] === question.good
      : /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(normalized) && Math.abs(Number(normalized) - question.good) <= 0.051;
    if (!correct) {
      attempt.tried = true;
      attempt.streak = 0;
      attempt.support = Math.min(2, attempt.support + 1);
      attempt.hint = true;
      attempt.feedback = ['bad', 'Probeer het nog eens.', question.hint];
      $('#hint').hidden = false;
      showFeedback(attempt);
      return;
    }
    attempt.correct = true;
    if (!attempt.tried) {
      attempt.clean++;
      attempt.streak++;
      if ((attempt.support === 2 && attempt.streak === 2) || (attempt.support === 1 && attempt.streak === 3)) {
        attempt.support--;
        attempt.streak = 0;
      }
    }
    $('#round-score').textContent = `${attempt.clean} foutloos`;
    attempt.feedback = ['good', 'Goed!', question.why];
    $('#answer').querySelectorAll('input, button[type="submit"]').forEach(el => { el.disabled = true; });
    $('#show-hint').hidden = true;
    $('#next-question').hidden = false;
    showFeedback(attempt);
    updateViewer();
    $('#next-question').focus();
  });
  $('#next-question').addEventListener('click', () => {
    if (attempt.index === 5) {
      attempt.done = true;
      progress[id] = { best: Math.max(progress[id]?.best || 0, attempt.clean) };
      try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch {}
    } else {
      attempt.index++;
      Object.assign(attempt, { feedback: null, tried: false, correct: false, hint: false, value: '' });
    }
    renderExercise();
    updateViewer();
    $('#vraag').focus();
  });
}

function showFeedback(attempt) {
  const feedback = $('#feedback');
  if (!attempt.feedback) return;
  const [kind, title, explanation] = attempt.feedback;
  feedback.className = `fb ${kind}`;
  feedback.innerHTML = `<strong>${kind === 'info' ? '! ' : ''}${title}</strong> ${explanation}`;
}

function stopRound() {
  states[id].exercise = null;
  renderExercise();
  updateViewer();
  panel.querySelector(`[data-round="${id}"]`).focus();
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
  const chart = module.charts[page.chart];
  const samples = m.profile ? m.profile.map((point, i, data) => ({ t: i * 100 / (data.length - 1), ...point })) : history;
  const tableOpen = graph.dataset.key?.startsWith(`${id}/`) && graph.querySelector('details')?.open;
  if (graph.dataset.key !== `${id}/${page.chart}`) {
    graph.dataset.key = `${id}/${page.chart}`;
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
  const attempt = page.exercise;
  const showExerciseModel = !attempt || attempt.done || attempt.correct;
  const masked = mode === 'oefenen' && !showExerciseModel;
  const isFree = mode === 'vrij';
  const isLesson = mode === 'uitleg';
  const isChart = page.view === 'chart' && !isLesson && mode !== 'oefenen';
  const lesson = isLesson ? lessonConfig() : null;
  const p = isFree ? run.p : lesson?.p || module.defaults;
  const state = isFree ? run.state : initial(id, p);
  const fault = isFree ? run.fault : mode === 'oefenen' && attempt?.correct && attempt.items[attempt.index].question.diagnosis ? module.fault.id : '';
  const m = models[id](p, state, 0, fault);
  $('#beeldtitel').textContent = lesson?.selected.title || module.title;
  $('#views').hidden = !isFree;
  $('#views').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', button.dataset.view === page.view));
  viewer.classList.toggle('show-flow', isFree && !isChart);
  $('#beeld').hidden = masked || isChart;
  $('#grafiek').hidden = !isChart;
  $('#oefenbeeld').hidden = !masked;
  $('#oefenbeeld').textContent = 'De doorsnede verschijnt hier na je antwoord.';
  $('#transport').hidden = masked;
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
  if (isChart) renderChart(module, m, run.history);
  if (!masked && !isChart) {
    const shape = `${id}/${p.kind || ''}`;
    if (shape !== previousArt) {
      pipes = mountDiagram(svg, id, p, module.title);
      previousArt = shape;
    }
    updateDiagram(svg, pipes, id, p, m, lesson?.selected.part);
    moveDiagram(svg, pipes, elapsed, id, fault);
    const description = caption(id, p, m);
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
      const fault = mode === 'vrij' ? states[id].free.fault : '';
      moveDiagram(svg, pipes, elapsed, id, fault);
    }
  }
  requestAnimationFrame(frame);
}

moduleNav.innerHTML = Object.entries(modules).map(([key, module]) => `<a data-id="${key}" href="#${key}/vrij">${module.title}</a>`).join('');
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
route();
requestAnimationFrame(frame);
