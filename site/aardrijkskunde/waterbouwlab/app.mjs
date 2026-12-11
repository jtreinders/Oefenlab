import { modules, levels } from './inhoud.mjs';

const $ = selector => document.querySelector(selector);
const tabs = [...document.querySelectorAll('[data-tab]')];
const names = tabs.map(button => button.dataset.tab);
const panel = $('#werkblad');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fmt = (n, digits = 1) => n.toLocaleString('nl-NL', { maximumFractionDigits: digits });
const key = document.title.toLowerCase() + '-voortgang';
const states = new Map();
const seen = new Map();
let progress = {};
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) progress = saved;
} catch {}
let mode, active, state, round, playing = false, auto = false;
let frame = 0, previous = 0, accumulated = 0;
let visible = true;

function params(module) {
  return Object.fromEntries(module.fields.map(f => [f.id, f.value]));
}

function navigate(modeName, module = active) {
  if (playing) setPlaying(false);
  stopAuto();
  mode = modeName;
  active = module;
  if (!states.has(module)) {
    const p = params(module);
    states.set(module, { p, sim: module.init(p), message: '' });
  }
  state = states.get(module);
  if (!seen.has(module)) seen.set(module, 0);
  history.replaceState(null, '', '#' + module.id + '/' + mode);
  render();
}

function route() {
  const [id, tab] = location.hash.slice(1).split('/');
  navigate(names.includes(tab) ? tab : names.includes(id) ? id : 'vrij', modules.find(m => m.id === id) || modules[0]);
}

function render() {
  tabs.forEach(button => {
    const selected = button.dataset.tab === mode;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', 'tab-' + mode);
  $('#beeld').hidden = mode === 'oefen';
  $('#afspelen').hidden = mode !== 'vrij';
  $('#sluisbediening').hidden = mode !== 'vrij';
  if (mode === 'vrij') renderFree();
  if (mode === 'uitleg') renderLesson();
  if (mode === 'oefen') renderExercise();
  draw();
}

tabs.forEach(button => button.addEventListener('click', () => navigate(button.dataset.tab)));
$('.tabs').addEventListener('keydown', event => {
  const i = names.indexOf(mode);
  const target = { ArrowLeft: (i + 2) % 3, ArrowRight: (i + 1) % 3, Home: 0, End: 2 }[event.key];
  if (target === undefined) return;
  event.preventDefault();
  tabs[target].click();
  tabs[target].focus();
});
addEventListener('hashchange', route);

const selectOptions = (options, value) => options.map(([id, label]) => (
  `<option value="${id}" ${id === value ? 'selected' : ''}>${label}</option>`
)).join('');

function scenario() {
  const index = modules.indexOf(active);
  return `<div class="scenario">
    <label for="module"><strong>Onderdeel</strong></label>
    <button class="btn sec" type="button" data-module="${modules[(index + modules.length - 1) % modules.length].id}" aria-label="Vorig onderdeel">←</button>
    <select id="module">${selectOptions(modules.map(m => [m.id, m.title]), active.id)}</select>
    <button class="btn sec" type="button" data-module="${modules[(index + 1) % modules.length].id}" aria-label="Volgend onderdeel">→</button>
    </div>`;
}

function bindScenario() {
  const set = id => navigate(mode, modules.find(m => m.id === id));
  $('#module').onchange = event => { set(event.target.value); $('#module').focus(); };
  panel.querySelectorAll('[data-module]').forEach((button, index) => {
    button.onclick = () => { set(button.dataset.module); panel.querySelectorAll('[data-module]')[index].focus(); };
  });
}

function renderFree() {
  const { p } = state;
  panel.innerHTML = `<section class="card pick">
    <div class="kop"><h2>Vrij proberen</h2><details class="info"><summary aria-label="Hulp bij vrij proberen">?</summary>
    <p>Verander één instelling per proef. Vergelijk daarna de metingen met je voorspelling.</p></details></div>
    <p>Hier zijn geen opgaven en geen score.</p>${scenario()}
    </section>
    <section class="card">
    <h2>${active.title}</h2><p>${active.intro}</p>
    <div class="velden">${active.fields.map(field => {
      const { id, label, options, min, max, step = 1, unit = '' } = field;
      const control = options ? `<select id="v-${id}">${selectOptions(options, p[id])}</select>` :
        `<input type="range" id="v-${id}" min="${min}" max="${max}" step="${step}" value="${p[id]}" aria-valuetext="${fmt(p[id], 3)} ${unit}">
        <output for="v-${id}" id="o-${id}">${fmt(p[id], 3)} ${unit}</output>`;
      return `<div id="field-${id}"><label for="v-${id}">${label}</label>${control}</div>`;
    }).join('')}</div>
    <a class="model-link" href="#stage">Bekijk het bijgewerkte beeld ↑</a>
    </section>
    <section class="card"><h2>Onderzoek</h2><p>${active.research}</p>
    <p class="limit">${active.limit}</p>
    <button type="button" class="btn sec" id="naar-uitleg">Bekijk de uitleg</button></section>`;
  bindScenario();
  $('.model-link').onclick = event => {
    event.preventDefault();
    $('#stage').focus({ preventScroll: true });
    $('#stage').scrollIntoView({ block: 'nearest' });
  };
  $('#naar-uitleg').onclick = () => { navigate('uitleg'); $('#stapkop').focus(); };
  for (const field of active.fields) {
    const input = $('#v-' + field.id);
    input.oninput = () => {
      p[field.id] = field.options ? input.value : input.valueAsNumber;
      if (!field.options) {
        const value = `${fmt(p[field.id], 3)} ${field.unit || ''}`;
        $('#o-' + field.id).value = value;
        input.setAttribute('aria-valuetext', value);
      }
      if (field.reset) reset();
      if (active.onInput) state.sim = active.onInput(state.p, state.sim);
      updateFields();
      draw();
    };
  }
  const controls = $('#sluisbediening');
  controls.hidden = !active.controls;
  controls.innerHTML = active.controls ? `<div class="actions">${active.controls.map(([id, label]) =>
    `<button type="button" class="btn sec" data-action="${id}">${label}</button>`).join('')}</div>
    <div class="fb info" id="melding" role="status">${state.message}</div>` : '';
  controls.querySelectorAll('[data-action]').forEach(button => {
    button.onclick = () => {
      const result = active.act(state.p, state.sim, button.dataset.action);
      if (result.sim) state.sim = result.sim;
      message(result.message);
      if (result.play && !reduced.matches) setPlaying(true);
      draw();
    };
  });
  updateFields();
}

function updateFields() {
  for (const field of active.fields) {
    $('#field-' + field.id).hidden = Boolean(field.show && !field.show(state.p));
  }
}

function message(text) {
  if (!text || text === state.message) return;
  state.message = text;
  if ($('#melding')) $('#melding').textContent = text;
}

function renderLesson() {
  const index = seen.get(active);
  const { steps } = active;
  panel.innerHTML = `<section class="card pick"><h2>Uitleg</h2>${scenario()}</section>
    <section class="card walk" id="stappen">
      <h2 id="stapkop" tabindex="-1">Stap voor stap · ${active.title}</h2>
      <p>Stap ${index + 1} van ${steps.length}</p>
      <div class="wdots" aria-label="Kies een stap">${steps.map(([title], i) => (
        `<button type="button" data-step="${i}" aria-label="Stap ${i + 1}: ${title}" ${i === index ? 'aria-current="step"' : ''}>${i + 1}</button>`
      )).join('')}</div>
      <div class="wstep"><h3>${steps[index][0]}</h3><p>${steps[index][1]}</p></div>
      <div class="actions">
        <button type="button" class="btn sec" id="vorige" ${index === 0 ? 'disabled' : ''}>← Vorige</button>
        <button type="button" class="btn" id="volgende" ${index === steps.length - 1 ? 'disabled' : ''}>Volgende →</button>
        <button type="button" class="btn sec" id="auto">${auto ? 'Pauzeren' : reduced.matches ? 'Volg de stappen' : 'Speel alles af'}</button>
      </div>
    </section><section class="card"><h2>Onthoud</h2><p>${active.recap}</p><p class="limit">${active.limit}</p></section>`;
  bindScenario();
  function move(i, focus = 'stapkop') {
    stopAuto();
    if (i < 0 || i >= steps.length) return;
    showStep(i);
    document.getElementById(focus)?.focus();
  }
  panel.querySelectorAll('[data-step]').forEach(button => button.onclick = () => move(Number(button.dataset.step)));
  $('#vorige').onclick = () => move(index - 1);
  $('#volgende').onclick = () => move(index + 1);
  $('#stappen').onkeydown = event => {
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      move(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  };
  $('#auto').onclick = () => {
    if (auto) { stopAuto(); return; }
    if (reduced.matches) { move((index + 1) % steps.length); return; }
    auto = true;
    if (index === steps.length - 1) showStep(0);
    $('#auto').textContent = 'Pauzeren';
    $('#auto').focus();
    scheduleLesson();
  };
}

let lessonTimer;
function stopAuto() {
  clearTimeout(lessonTimer);
  auto = false;
  if ($('#auto')) $('#auto').textContent = reduced.matches ? 'Volg de stappen' : 'Speel alles af';
}
function showStep(index) {
  seen.set(active, index);
  renderLesson();
  draw();
}
function scheduleLesson() {
  clearTimeout(lessonTimer);
  lessonTimer = setTimeout(() => {
    if (!auto || mode !== 'uitleg' || document.hidden) { stopAuto(); return; }
    const index = seen.get(active) + 1;
    const hadFocus = document.activeElement === $('#auto');
    showStep(index);
    if (hadFocus) $('#auto').focus();
    if (index === active.steps.length - 1) stopAuto();
    else scheduleLesson();
  }, 6500);
}

function draw() {
  if (mode === 'oefen') return;
  const p = mode === 'vrij' ? state.p : params(active);
  const sim = mode === 'vrij' ? state.sim : active.example(p, seen.get(active));
  const result = active.view(p, sim, fmt);
  const picture = $('#doorsnede');
  picture.innerHTML = result.svg;
  const caption = $('#bijschrift');
  if (caption.textContent !== result.caption) {
    picture.setAttribute('aria-label', result.caption);
    caption.textContent = result.caption;
  }
  const metrics = result.metrics.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  if ($('#meting').innerHTML !== metrics) $('#meting').innerHTML = metrics;
  if (mode === 'vrij') {
    const canPlay = Boolean(active.tick && (active.ready?.(p, sim) ?? true));
    if (playing && !canPlay) setPlaying(false);
    $('#afspelen').hidden = !active.tick;
    $('#speel').hidden = reduced.matches;
    $('#speel').disabled = !canPlay;
    $('#stap').disabled = !canPlay;
    $('#speel').textContent = playing ? 'Pauzeren' : 'Afspelen';
  }
}

function advance(seconds) {
  const result = active.tick(state.p, state.sim, seconds);
  state.sim = result.sim;
  message(result.message);
  if (result.done) setPlaying(false);
}

function animate(now) {
  if (!playing) return;
  if (previous && visible) accumulated += Math.min(0.06, (now - previous) / 1000);
  previous = now;
  if (accumulated >= 1 / 32) {
    advance(accumulated);
    accumulated = 0;
    draw();
  }
  if (playing) frame = requestAnimationFrame(animate);
}

function setPlaying(value) {
  if (value === playing) return;
  playing = value;
  cancelAnimationFrame(frame);
  previous = 0;
  accumulated = 0;
  if (value) frame = requestAnimationFrame(animate);
  $('#speel').textContent = value ? 'Pauzeren' : 'Afspelen';
}

function reset() {
  setPlaying(false);
  state.sim = active.init(state.p);
  state.message = '';
  if ($('#melding')) $('#melding').textContent = '';
  draw();
}

$('#speel').onclick = () => { setPlaying(!playing); draw(); };
$('#stap').onclick = () => { setPlaying(false); advance(1); draw(); };
$('#herstel').onclick = reset;
reduced.addEventListener('change', () => { setPlaying(false); stopAuto(); draw(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { setPlaying(false); stopAuto(); }
});
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe($('#beeld'));

const support = ['Met hulp', 'Minder hulp', 'Zelfstandig'];
const roundSize = 6;
function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderExercise(focus = false) {
  if (!round) {
    panel.innerHTML = `<section class="card"><div class="kop"><h2 id="vraagkop" tabindex="-1">Leerpad</h2>
      <details class="info"><summary aria-label="Hulp bij oefenen">?</summary><p>Een ronde telt zes vragen. Vijf vragen in één keer goed zonder gevraagde hint betekent beheerst.</p></details></div>
      <p>Begin met de basis. Kies daarna een niveau om verder te oefenen. Na een reeks goede antwoorden krijg je minder hulp.</p>
      <ol class="levels">${levels.map((level, i) => `<li><span class="lvnum">${i + 1}</span><div>
      <strong>${level.title}</strong><p>${level.desc}</p><p>${progress[i] ? '✓ Beheerst' : 'Nog te beheersen'}</p></div>
      <button type="button" class="btn ${i === levels.findIndex((_, n) => !progress[n]) ? '' : 'sec'}" data-level="${i}" aria-label="Start ${level.title}">Start</button></li>`).join('')}</ol></section>`;
    panel.querySelectorAll('[data-level]').forEach(button => button.onclick = () => {
      const level = Number(button.dataset.level);
      const qs = shuffled(levels[level].questions()).slice(0, roundSize);
      round = { level, qs, index: 0, results: [], assistance: level > 1 ? 1 : 0, streak: 0 };
      initQuestion();
      renderExercise(true);
    });
  } else if (round.index === round.qs.length) {
    const score = round.results.filter(item => item.clean).length;
    panel.innerHTML = `<section class="card"><h2 id="vraagkop" tabindex="-1">Je resultaat</h2>
      <p class="fb ${score >= 5 ? 'good' : 'info'}"><strong>${score} van ${roundSize} foutloos.</strong>
      ${score >= 5 ? 'Dit niveau is beheerst.' : 'Bekijk de vragen en probeer het niveau nog eens.'}</p>
      <ol>${round.results.map(({ prompt, clean }) => `<li>${clean ? '✓' : '◇'} ${prompt}</li>`).join('')}</ol>
      <button type="button" class="btn" id="stop">Terug naar het leerpad</button></section>`;
  } else {
    const { q, index, level } = round;
    const [prompt, correct, , , explanation, hint] = round.qs[index];
    panel.innerHTML = `<section class="card">
      <div class="qhead"><strong>${levels[level].title} · Vraag ${index + 1} van ${roundSize}</strong>
      <span class="sup">${['●●●', '●●○', '●○○'][round.assistance]} ${support[round.assistance]}</span>
      <button class="btn sec" type="button" id="stop">Stoppen</button></div>
      <h2 id="vraagkop" tabindex="-1">${prompt}</h2>
      <form id="antwoord"><div class="card step"><h3><span class="num">1</span> Denk na</h3>
      <p>${q.hint || round.assistance === 0 ? hint : 'Bepaal welke regel je nodig hebt.'}</p></div>
      <div class="card step"><h3><span class="num">2</span> Kies je antwoord</h3>
      <div role="group" aria-label="Antwoordkeuzes">${q.options.map((option, i) => `<label class="answer">
        <input type="radio" name="keuze" value="${i}" ${q.choice === i ? 'checked' : ''} ${q.done ? 'disabled' : ''}> ${option}</label>`).join('')}</div>
      <div class="antwoordknoppen">
        <button class="btn" type="submit" ${q.done ? 'disabled' : ''}>Controleer</button>
        ${!q.done && round.assistance === 1 && !q.hint ? '<button class="btn sec" type="button" id="hint">Hint</button>' : ''}
        ${q.done ? `<button class="btn sec" type="button" id="next">${index === roundSize - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : ''}
      </div><div class="fb ${q.status}" id="feedback" aria-live="polite" tabindex="-1">${q.feedback}</div></div></form></section>`;
    const form = $('#antwoord');
    form.onchange = event => { q.choice = Number(event.target.value); };
    form.onsubmit = event => {
      event.preventDefault();
      if (q.done) return;
      if (q.choice === null) {
        q.status = 'info'; q.feedback = '<strong>Kies eerst een antwoord.</strong>';
      } else if (q.options[q.choice] === correct) {
        q.done = true;
        q.status = 'good';
        q.feedback = '<strong>Goed!</strong> ' + explanation;
      } else {
        q.clean = false;
        q.hint = true;
        q.status = 'bad';
        q.feedback = '<strong>Niet goed.</strong> Lees stap 1 nog eens. Kies daarna een ander antwoord.';
      }
      renderExercise();
      $('#feedback').focus();
    };
    if ($('#hint')) $('#hint').onclick = () => {
      q.hint = true; q.clean = false;
      q.status = 'hint'; q.feedback = '<strong>Hint.</strong> Bekijk stap 1.';
      renderExercise();
      $('#feedback').focus();
    };
    if ($('#next')) $('#next').onclick = () => {
      round.results.push({ prompt, clean: q.clean });
      round.streak = q.clean ? round.streak + 1 : 0;
      if (!q.clean) round.assistance = Math.max(0, round.assistance - 1);
      else if (round.assistance < 2 && round.streak >= round.assistance + 2) {
        round.assistance += 1;
        round.streak = 0;
      }
      round.index++;
      if (round.index < round.qs.length) initQuestion();
      else if (round.results.filter(item => item.clean).length >= 5) {
        progress[round.level] = true;
        try { localStorage.setItem(key, JSON.stringify(progress)); } catch {}
      }
      renderExercise(true);
    };
  }
  if ($('#stop')) $('#stop').onclick = () => { round = null; renderExercise(true); };
  if (focus) $('#vraagkop')?.focus();
}

function initQuestion() {
  round.q = { options: shuffled(round.qs[round.index].slice(1, 4)), choice: null, clean: true,
    done: false, hint: false, status: '', feedback: '' };
}

route();
