import { clamp, sampleStep } from './model.js';
import { lessons, settingsFor } from './lessen.js';
import { draw } from './beeld.js';
import { graphs, simulation, spatialContext, number, readings, describe } from './meting.js';
import { makeRound, mastery, roundLength } from './vragen.js';

const $ = selector => document.querySelector(selector);
const tabs = [...document.querySelectorAll('[role="tab"]')];
const ids = Object.keys(lessons);
const modes = ['oefen', 'vrij', 'uitleg'];
const states = Object.fromEntries(ids.map(id => [id, {
  settings: settingsFor(lessons[id]), position: 0, notes: [],
  example: 0, step: 0, lessonPosition: null, round: null,
}]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clock = window.OefenlabAnimatie;
const work = $('#werkblad');
const picture = $('#beeld');
const time = $('#tijd');
const playButton = $('#afspelen');
const storageKey = 'autotechnieklab-voortgang';
const progress = readProgress();

let id;
let mode;
let frames;
let spatial;
let chartViews = [];
let index = 0;
let job = null;
let running = '';
let visible = true;
let lastTime = 0;
let elapsed = 0;

const state = () => states[id];
const lesson = () => lessons[id];
const settingSummary = (settings, controls) => controls.map(input => {
  const value = settings[input.key];
  const text = input.entries ? input.entries.find(([key]) => key === value)[1] : `${number(value, 2)} ${input.unit}`.trim();
  return `${input.label}: ${text}`;
}).join(' · ');
const formatted = (value, unit) => `${typeof value === 'number' ? number(value, 2) : value}${unit ? ` ${unit}` : ''}`;

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Object.fromEntries(ids.filter(key => saved?.[key] === true).map(key => [key, true]));
  } catch {
    return {};
  }
}

function saveProgress() {
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch { /* Lokaal oefenen blijft werken. */ }
}

function navigate(nextId, nextMode, fromHistory = false) {
  if (nextId === id && nextMode === mode) return;
  stop();
  id = nextId;
  mode = nextMode;
  if (!fromHistory) history.pushState(null, '', `#${id}/${mode}`);
  const moduleIndex = ids.indexOf(id);
  $('#module').value = id;
  $('#vorige-module').disabled = moduleIndex === 0;
  $('#volgende-module').disabled = moduleIndex === ids.length - 1;
  for (const [i, tab] of tabs.entries()) {
    tab.setAttribute('aria-selected', String(modes[i] === mode));
    tab.tabIndex = modes[i] === mode ? 0 : -1;
  }
  work.setAttribute('aria-labelledby', `tab-${mode}`);
  $('#indeling').classList.toggle('oefenen', mode === 'oefen');
  $('#viewer').hidden = $('#meten').hidden = mode === 'oefen';
  if (mode === 'oefen') renderPractice();
  if (mode === 'vrij') {
    renderFree();
    rebuild(state().settings, state().position);
  }
  if (mode === 'uitleg') {
    renderLesson();
    loadLesson(state().lessonPosition);
  }
}

function readLocation() {
  const [module, tab] = location.hash.slice(1).split('/');
  navigate(ids.includes(module) ? module : ids[0], modes.includes(tab) ? tab : 'vrij', true);
}

function rebuild(settings, position) {
  frames = simulation(id, settings);
  spatial = spatialContext(id, frames);
  time.max = frames.length - 1;
  $('#beeldtitel').textContent = lesson().visual;
  renderGraphs();
  seek(typeof position === 'function' ? position() : position, true);
}

function seek(next, announce = false) {
  index = clamp(Math.round(next), 0, frames.length - 1);
  if (mode === 'vrij') state().position = index;
  if (mode === 'uitleg') state().lessonPosition = index;
  const frame = frames[index];
  picture.innerHTML = draw(id, frame, { ...spatial, index });
  time.value = index;
  const text = `${number(frame.t, 2)} s`;
  $('#tijdwaarde').textContent = text;
  time.setAttribute('aria-valuetext', text);
  $('#waarden').innerHTML = readings(id, frame).map(([name, value, unit]) =>
    `<div><dt>${name}</dt><dd>${formatted(value, unit)}</dd></div>`).join('');
  for (const view of chartViews) {
    const x = view.x(frame.t);
    view.cursor.setAttribute('x1', x);
    view.cursor.setAttribute('x2', x);
    view.graph.lines.forEach((s, i) => { view.values[i].textContent = formatted(s.value(frame), view.graph.unit); });
  }
  $('#stap').disabled = index === frames.length - 1;
  if (announce) announceFrame();
  else {
    // Tijdens het afspelen volgt het bijschrift het beeld, zonder elke stap voor te lezen.
    const caption = $('#caption');
    caption.setAttribute('aria-live', 'off');
    const text = describe(id, frame);
    if (caption.textContent !== text) caption.textContent = text;
  }
}

function announceFrame() {
  const frame = frames[index];
  const text = describe(id, frame) + (id === 'abs' && index === frames.length - 1
    ? ' ' + ['on', 'off'].map((key, i) => frame[key].stopTime === null
      ? `${i ? 'Zonder' : 'Met'} ABS nog in beweging aan het einde van de meting.`
      : `${i ? 'Zonder' : 'Met'} ABS staat de auto na ${number(frame[key].x)} m stil.`).join(' ')
    : '');
  $('#caption').setAttribute('aria-live', 'polite');
  if ($('#caption').textContent !== text) $('#caption').textContent = text;
}

function stop() {
  if (job !== null) clock.cancelFrame(job);
  if (running === 'lessen') $('#speel-uitleg')?.replaceChildren('Speel alle stappen af');
  job = null;
  running = '';
  playButton.textContent = 'Afspelen';
}

function play() {
  if (reduced.matches || !visible) return;
  if (running === 'simulatie') {
    stop();
    announceFrame();
    return;
  }
  stop();
  if (index >= frames.length - 1) seek(0, true);
  running = 'simulatie';
  playButton.textContent = 'Pauzeren';
  const start = index * sampleStep;
  elapsed = 0;
  lastTime = clock.now();
  function tick(now) {
    elapsed += Math.min(0.1, (now - lastTime) / 1000) * Number($('#tempo').value);
    lastTime = now;
    const target = Math.round((start + elapsed) / sampleStep);
    if (target !== index) seek(target);
    if (index === frames.length - 1) {
      stop();
      announceFrame();
      return;
    }
    job = clock.frame(tick);
  }
  job = clock.frame(tick);
}

const bounds = { left: 49, right: 365, top: 10, bottom: 116, width: 376, height: 145 };
const stroke = ['#165983', '#b13b12', '#166c52'];
const dash = ['', '8 4', '2 4'];

function renderGraphs() {
  const holder = $('#grafieken');
  holder.replaceChildren();
  chartViews = graphs[id].map(graph => {
    const { left, right, top, bottom, width, height } = bounds;
    const duration = frames.at(-1).t || 1;
    const x = t => left + (t / duration) * (right - left);
    const values = graph.lines.flatMap(s => frames.map(p => {
      const value = s.value(p);
      return Math.abs(value) < 1e-8 ? 0 : value;
    }));
    const min = Math.min(0, ...values);
    const max = Math.max(0, ...values);
    const rough = (max - min || 1) / 4;
    const base = 10 ** Math.floor(Math.log10(rough));
    const tick = ([1, 2, 2.5, 5, 10].find(n => n >= rough / base) || 10) * base;
    const lo = Math.floor(min / tick) * tick;
    const hi = Math.max(lo + tick, Math.ceil(max / tick) * tick);
    const y = v => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
    const decimals = tick < 1 ? 2 : 1;
    const grid = Array.from({ length: Math.round((hi - lo) / tick) + 1 }, (_, i) => {
      const value = lo + i * tick;
      const yy = y(value);
      return `<path d="M${left} ${yy}H${right}" stroke="${value === 0 ? '#75889b' : '#d1dce5'}"/><text x="${left - 5}" y="${yy + 4}" text-anchor="end">${number(value, decimals)}</text>`;
    }).join('');
    const timeTicks = [0, 0.25, 0.5, 0.75, 1].map(f => `<text x="${x(duration * f)}" y="136" text-anchor="${f === 1 ? 'end' : 'middle'}">${number(duration * f, 2)}${f === 1 ? ' s' : ''}</text>`).join('');
    const paths = graph.lines.map(s => {
      // Maximaal circa 840 punten. Neem in snelle drukcurves alle meetpunten mee.
      const stride = id === 'abs' && graph.unit === 'bar' ? 1 : Math.max(1, Math.floor(frames.length / 840));
      const points = frames.filter((_, i) => i % stride === 0 || i === frames.length - 1)
        .map(p => `${x(p.t).toFixed(2)},${y(s.value(p)).toFixed(2)}`).join(' ');
      return `<polyline points="${points}" fill="none" stroke="${stroke[s.style]}" stroke-width="2" stroke-dasharray="${dash[s.style]}"/>`;
    }).join('');
    const figure = document.createElement('figure');
    figure.className = 'grafiek';
    figure.innerHTML = `<h3>${graph.title} <small>(${graph.unit})</small></h3>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${graph.title} in ${graph.unit} tegen de tijd, ${graph.lines.map(s => s.name).join(', ')}">
        <g fill="#243347" font-size="12">${grid}${timeTicks}</g>
        <path d="M${left} ${top}V${bottom}H${right}" stroke="#75889b" fill="none"/>
        ${paths}<line class="meetlijn" x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="#243347" stroke-dasharray="3 2"/>
      </svg><ul aria-label="Waarden op het gekozen tijdstip">${graph.lines.map(s =>
        `<li><span class="spoor spoor-${s.style}" aria-hidden="true"></span>${s.name} <strong></strong></li>`).join('')}</ul>`;
    holder.append(figure);
    const svg = figure.querySelector('svg');
    svg.addEventListener('click', event => {
      stop();
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      seek((p.x - left) / (right - left) * (frames.length - 1), true);
    });
    return { graph, x, cursor: figure.querySelector('line'), values: figure.querySelectorAll('strong') };
  });
}

function control(input, value) {
  const domId = `in-${input.key}`;
  if (input.entries) return `<div class="veld"><label for="${domId}">${input.label}</label>
    <select id="${domId}" data-key="${input.key}">${input.entries.map(([id, name]) =>
      `<option value="${id}"${id === value ? ' selected' : ''}>${name}</option>`).join('')}</select></div>`;
  return `<div class="veld"><label for="${domId}">${input.label}</label>
    <output for="${domId}" id="uit-${input.key}" aria-live="off">${formatted(value, input.unit)}</output>
    <input id="${domId}" data-key="${input.key}" type="range" min="${input.min}" max="${input.max}" step="${input.step}"
      value="${value}" aria-valuetext="${formatted(value, input.unit)}"></div>`;
}

function renderFree() {
  const l = lesson();
  work.innerHTML = `<section class="card">
    <div class="kop"><h2>${l.title}</h2><details class="info"><summary aria-label="Hulp bij ${l.title}"><span aria-hidden="true">?</span></summary>
    <div>Verander één instelling per proef. Je kunt pauzeren, terugkijken en een meetmoment bewaren.</div></details></div>
    <p>Hier zijn geen opgaven en geen score. ${l.intro}</p>
    <div class="acties">${l.presets.map(([name], i) => `<button type="button" class="btn sec" data-preset="${i}">${name}</button>`).join('')}</div>
    <div class="velden">${l.controls.map(input => control(input, state().settings[input.key])).join('')}</div>
    <button type="button" class="btn sec" id="standaard">Standaardwaarden</button>
    </section>
    <section class="card">
      <h3>Onderzoek</h3><p>${l.research}</p>
      <div class="acties"><button class="btn sec" type="button" id="bewaar">Bewaar meetmoment</button>
      <button class="btn sec" type="button" id="wis">Wis metingen</button></div>
      <p class="fb info" id="meetstatus" role="status"></p><ol class="proeflijst" id="proeflijst"></ol>
    </section>`;
  renderNotes();
  for (const element of work.querySelectorAll('[data-key]')) {
    element.addEventListener('input', () => {
      const key = element.dataset.key;
      const input = l.controls.find(item => item.key === key);
      const value = input.entries ? element.value : Number(element.value);
      state().settings[key] = value;
      if (!input.entries) {
        const text = formatted(value, input.unit);
        $('#uit-' + key).textContent = text;
        element.setAttribute('aria-valuetext', text);
      }
      stop();
      rebuild(state().settings, state().position);
    });
  }
  function apply(settings) {
    stop();
    state().settings = settings;
    state().position = 0;
    for (const element of work.querySelectorAll('[data-key]')) {
      const key = element.dataset.key;
      const input = l.controls.find(item => item.key === key);
      element.value = settings[key];
      if (!input.entries) {
        const text = formatted(settings[key], input.unit);
        $('#uit-' + key).textContent = text;
        element.setAttribute('aria-valuetext', text);
      }
    }
    rebuild(settings, 0);
  }
  work.querySelectorAll('[data-preset]').forEach((button, i) => {
    button.onclick = () => apply({ ...state().settings, ...l.presets[i][1] });
  });
  $('#standaard').onclick = () => apply(settingsFor(l));
  $('#bewaar').onclick = () => {
    if (running) stop();
    announceFrame();
    const frame = frames[index];
    const notes = state().notes;
    notes.unshift({
      t: frame.t,
      settings: settingSummary(state().settings, l.controls),
      values: readings(id, frame).map(([name, value, unit]) => `${name} ${formatted(value, unit)}`).join(' · '),
    });
    notes.splice(4);
    renderNotes();
    $('#meetstatus').textContent = `Meting bij ${number(frame.t, 2)} s bewaard. Je ziet de laatste vier metingen van dit onderdeel.`;
  };
  $('#wis').onclick = () => {
    state().notes = [];
    renderNotes();
    $('#meetstatus').textContent = 'De metingen van dit onderdeel zijn gewist.';
  };
}

function renderNotes() {
  $('#proeflijst').innerHTML = state().notes.map(note =>
    `<li><strong>${number(note.t, 2)} s</strong> · ${note.values}<small>${note.settings}</small></li>`).join('');
  $('#wis').disabled = !state().notes.length;
}

function exampleSettings() {
  const l = lesson();
  return state().example ? { ...settingsFor(l), ...l.presets[state().example - 1][1] } : settingsFor(l);
}

function loadLesson(saved = null) {
  const [target] = lesson().steps[state().step];
  rebuild(exampleSettings(), () => saved ?? (target === 'end' ? frames.length - 1 : target / sampleStep));
}

function renderLesson() {
  const l = lesson();
  const s = state();
  const [, title, body] = l.steps[s.step];
  work.innerHTML = `<section class="card walk">
    <h2>${l.title} stap voor stap</h2>
    <div class="veld"><label for="voorbeeld">Voorbeeld</label><select id="voorbeeld">
      ${['Standaardproef', ...l.presets.map(([name]) => name)].map((name, i) =>
        `<option value="${i}"${s.example === i ? ' selected' : ''}>${name}</option>`).join('')}
    </select></div>
    <nav class="uitlegstippen" aria-label="Uitlegstappen">${l.steps.map(([, stepTitle], i) =>
      `<button type="button" class="btn sec" aria-label="Stap ${i + 1}: ${stepTitle}"
        ${s.step === i ? 'aria-current="step"' : ''}>${i + 1}</button>`).join('')}</nav>
    <div class="wstep" id="staptekst" aria-live="polite">
      <p>Stap ${s.step + 1} van ${l.steps.length}</p><h3>${title}</h3><p>${body}</p>
    </div>
    <div class="acties"><button type="button" class="btn sec" id="vorige-stap"${s.step === 0 ? ' disabled' : ''}>← Vorige</button>
      <button type="button" class="btn" id="volgende-stap"${s.step === l.steps.length - 1 ? ' disabled' : ''}>Volgende →</button>
      <button type="button" class="btn sec" id="speel-uitleg"${reduced.matches ? ' hidden' : ''}>${running === 'lessen' ? 'Pauzeren' : 'Speel alle stappen af'}</button>
    </div>
    </section><details class="card uitklap"><summary>Verdieping</summary><p>${l.depth}</p></details>`;
  // Update alleen het meetbeeld bij een voorbeeld, zodat de selectiefocus behouden blijft.
  $('#voorbeeld').oninput = event => {
    stop();
    s.example = Number(event.target.value);
    loadLesson();
  };
  work.querySelectorAll('.uitlegstippen button').forEach((button, i) => {
    button.onclick = () => selectStep(i);
    button.onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      selectStep(clamp(i + (event.key === 'ArrowRight' ? 1 : -1), 0, l.steps.length - 1));
    };
  });
  $('#vorige-stap').onclick = () => selectStep(s.step - 1, '#vorige-stap');
  $('#volgende-stap').onclick = () => selectStep(s.step + 1, '#volgende-stap');
  $('#speel-uitleg').onclick = () => {
    if (running === 'lessen') {
      stop();
      return;
    }
    stop();
    running = 'lessen';
    if (s.step === l.steps.length - 1) selectStep(0, '#speel-uitleg', true);
    $('#speel-uitleg').textContent = 'Pauzeren';
    let due = clock.now() + 6800;
    const advance = now => {
      if (now >= due) {
        const keepFocus = document.activeElement === $('#speel-uitleg');
        selectStep(s.step + 1, keepFocus ? '#speel-uitleg' : null, true);
        if (s.step === l.steps.length - 1) {
          stop();
          return;
        }
        due = now + 6800;
      }
      job = clock.frame(advance);
    };
    job = clock.frame(advance);
  };
}

function selectStep(step, focus = null, automatic = false) {
  if (!automatic) stop();
  state().step = step;
  renderLesson();
  loadLesson();
  if (focus || !automatic) {
    const button = focus && $(focus);
    (button && !button.disabled ? button : work.querySelector('[aria-current="step"]')).focus();
  }
}

function startRound(module) {
  if (module !== id) navigate(module, 'oefen');
  state().round = { questions: makeRound(id), pos: 0, correct: 0, support: 2, streak: 0,
    selected: null, hint: false, results: [], answer: null, done: false };
  renderPractice();
  $('#vraag').focus();
}

function renderPractice() {
  const r = state().round;
  if (!r) {
    const next = ids.find(key => !progress[key]);
    work.innerHTML = `<section class="card"><h2>Leerpad</h2>
      <p>Kies een onderdeel. Je oefent zes vragen. Bij vijf goede antwoorden beheers je het onderdeel.</p>
      <ol class="path oefenpad">${ids.map((key, i) =>
        `<li class="lv${key === next ? ' next' : ''}"><span class="lvnum" aria-hidden="true">${progress[key] ? '✓' : i + 1}</span>
          <span><strong>${lessons[key].title}</strong><small>${progress[key] ? 'Beheerst' : states[key].round ? 'Ronde gestart' : 'Nog niet beheerst'}</small></span>
          <button type="button" class="btn ${key === id ? '' : 'sec'}" data-round="${key}" aria-label="${states[key].round ? 'Ga verder met' : 'Start'} ${lessons[key].title}">${states[key].round ? 'Ga verder' : 'Start'}</button></li>`).join('')}
      </ol></section>`;
    work.querySelectorAll('[data-round]').forEach(button => button.onclick = () => {
      const module = button.dataset.round;
      if (states[module].round) {
        navigate(module, 'oefen');
        ($('#vraag') || $('#resultaat')).focus();
      } else {
        startRound(module);
      }
    });
    return;
  }
  if (r.done) {
    work.innerHTML = `<section class="card"><h2 id="resultaat" tabindex="-1">${lesson().title} – resultaat</h2>
      <p class="fb ${r.correct >= mastery ? 'good' : 'info'}"><strong>${r.correct} van ${roundLength} goed.</strong>
      ${r.correct >= mastery ? 'Onderdeel beheerst.' : 'Bekijk de antwoorden en probeer het onderdeel nog een keer.'}</p>
      <ol>${r.results.map(result => `<li>${result.ok ? '✓ Goed.' : '✗ Niet goed.'} ${result.feedback}</li>`).join('')}</ol>
      <div class="acties"><button type="button" class="btn" id="terug-pad">Naar het leerpad</button>
        <button type="button" class="btn sec" id="nieuwe-ronde">Opnieuw</button></div></section>`;
    $('#terug-pad').onclick = leaveRound;
    $('#nieuwe-ronde').onclick = () => startRound(id);
    return;
  }
  const q = r.questions[r.pos];
  const answer = r.answer;
  const supportText = ['Zelfstandig', 'Minder hulp', 'Met hulp'];
  work.innerHTML = `<section class="card oefenvraag">
    <div class="qhead"><strong>${lesson().title} · vraag ${r.pos + 1} van ${roundLength}</strong>
      <span class="sup"><span aria-hidden="true">${'●'.repeat(r.support + 1) + '○'.repeat(2 - r.support)}</span> ${supportText[r.support]}</span>
      <button type="button" class="btn sec" id="stop-ronde">Stoppen</button></div>
    <h2 id="vraag" tabindex="-1">${q.prompt}</h2>
    ${!answer && (r.support === 2 || r.hint) ? `<p class="hand">${q.hint}</p>` : ''}
    <div class="keuzes" role="group" aria-labelledby="vraag">${q.choices.map((choice, i) =>
      `<button type="button" class="btn sec${answer && choice === q.correct ? ' correct' : ''}${answer && !answer.ok && choice === answer.guess ? ' incorrect' : ''}"
        data-answer="${i}" aria-pressed="${choice === r.selected}"${answer ? ' disabled' : ''}>${choice}</button>`).join('')}</div>
    <div class="acties">
      <button class="btn" type="button" id="controleer"${answer || r.selected === null ? ' disabled' : ''}>Controleer</button>
      ${!answer && r.support === 1 && !r.hint ? '<button class="btn sec" type="button" id="hint">Hint</button>' : ''}
      ${answer ? `<button class="btn" type="button" id="volgende-vraag">${r.pos === roundLength - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : ''}
    </div>
    <p class="fb ${answer ? answer.ok ? 'good' : 'bad' : ''}" id="feedback" aria-live="polite">${answer ?
      `<strong>${answer.ok ? 'Goed!' : 'Niet goed.'}</strong> ${q.feedback} ${answer.supportChange}` : ''}</p>
    <p class="score" aria-live="polite">${r.correct} goed</p>
  </section>`;
  $('#stop-ronde').onclick = leaveRound;
  work.querySelectorAll('[data-answer]').forEach(button => button.onclick = () => {
    r.selected = q.choices[Number(button.dataset.answer)];
    for (const b of work.querySelectorAll('[data-answer]')) b.setAttribute('aria-pressed', String(b === button));
    $('#controleer').disabled = false;
  });
  if ($('#hint')) $('#hint').onclick = () => {
    r.hint = true;
    renderPractice();
    $('#vraag').focus();
  };
  $('#controleer').onclick = () => {
    if (r.selected === null || r.answer) return;
    const ok = r.selected === q.correct;
    if (ok) r.correct++;
    const old = r.support;
    r.streak = ok ? r.streak + 1 : 0;
    if (!ok) r.support = Math.min(2, r.support + 1);
    if (ok && r.support > 0 && r.streak >= (r.support === 2 ? 2 : 3)) {
      r.support--;
      r.streak = 0;
    }
    const supportChange = r.pos < roundLength - 1 && old !== r.support
      ? `Volgende vraag: ${supportText[r.support].toLowerCase()}.` : '';
    r.answer = { ok, guess: r.selected, supportChange };
    r.results.push({ ok, feedback: q.feedback });
    renderPractice();
    $('#feedback').tabIndex = -1;
    $('#feedback').focus();
  };
  if ($('#volgende-vraag')) $('#volgende-vraag').onclick = () => {
    if (r.pos === roundLength - 1) {
      r.done = true;
      if (r.correct >= mastery) {
        progress[id] = true;
        saveProgress();
      }
    } else {
      r.pos++;
      r.answer = r.selected = null;
      r.hint = false;
    }
    renderPractice();
    ($('#vraag') || $('#resultaat')).focus();
  };
}

function leaveRound() {
  state().round = null;
  renderPractice();
  work.querySelector(`[data-round="${id}"]`).focus();
}

$('#module').innerHTML = ids.map(key => `<option value="${key}">${lessons[key].title}</option>`).join('');
$('#modelgrenzen').innerHTML = ids.map(key => `<dt>${lessons[key].title}</dt><dd>${lessons[key].limit}</dd>`).join('');
$('#module').onchange = event => navigate(event.target.value, mode);
$('#vorige-module').onclick = () => navigate(ids[ids.indexOf(id) - 1], mode);
$('#volgende-module').onclick = () => navigate(ids[ids.indexOf(id) + 1], mode);
tabs.forEach((tab, i) => {
  tab.onclick = () => navigate(id, modes[i]);
  tab.onkeydown = event => {
    const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    navigate(id, modes[next]);
    tabs[next].focus();
  };
});
time.oninput = () => { stop(); seek(Number(time.value), true); };
$('#stap').onclick = () => { stop(); seek(index + 5, true); };
$('#herstart').onclick = () => { stop(); seek(0, true); };
playButton.onclick = play;
function updateMotionPreference() {
  playButton.hidden = $('#tempo').hidden = $('[for=tempo]').hidden = reduced.matches;
  if (reduced.matches) stop();
  if ($('#speel-uitleg')) $('#speel-uitleg').hidden = reduced.matches;
}
reduced.addEventListener('change', updateMotionPreference);
document.addEventListener('visibilitychange', () => { if (document.hidden && running) { stop(); announceFrame(); } });
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && running === 'simulatie') { stop(); announceFrame(); }
  }).observe($('#stage'));
}
window.addEventListener('hashchange', readLocation);
readLocation();
updateMotionPreference();
