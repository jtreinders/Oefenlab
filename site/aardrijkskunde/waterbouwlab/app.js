import { modules, levels } from './inhoud.js';
import { maakOefenen } from '../oefenmotor.js';
import { HULP } from './uitleghulp.js';

const { UitlegHulp } = window;
const $ = selector => document.querySelector(selector);
const tabs = [...document.querySelectorAll('[data-tab]')];
const names = tabs.map(button => button.dataset.tab);
const panel = $('#werkblad');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fmt = (n, digits = 1) => n.toLocaleString('nl-NL', { maximumFractionDigits: digits });
const states = new Map();
const seen = new Map();
let mode, active, state, playing = false, auto = false;
let frame = 0, previous = 0, accumulated = 0;
let visible = true, detail = null;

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
  for (const id of ['#stage', '#meting', '#bijschrift']) $(id).hidden = false;
  if (mode === 'oefen') oefenen.render();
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
      ${UitlegHulp.html(steps[index][2], HULP, { titel: steps[index][0], laatste: active === modules.at(-1) && index === steps.length - 1 })}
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
  // Opent een leerling een hulpknop terwijl alles afspeelt, dan stopt het afspelen.
  $('#stappen').onclick = event => { if (auto && event.target.closest('.uh-knop')) stopAuto(); };
  UitlegHulp.koppel({ gaNaar: gaNaarStap });
  $('#stappen').onkeydown = event => {
    if (event.target.closest('.uhulp')) return;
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

function gaNaarStap(id) {
  const module = modules.find(m => m.steps.some(step => step[2] === id));
  if (!module) return;
  seen.set(module, module.steps.findIndex(step => step[2] === id));
  navigate('uitleg', module);
  $('#stapkop').focus();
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
  showPicture(result);
  const caption = $('#bijschrift');
  $('#doorsnede').setAttribute('aria-label', result.caption);
  if (caption.textContent !== result.caption) caption.textContent = result.caption;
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
    detail = active.detail?.(p, sim) || null;
    $('#binnenin').hidden = !detail;
    if (detail) $('#binnenin').textContent = detail.knop;
  }
}

// Van overzicht naar detail en terug: het detail begint in de toestand van het overzicht.
$('#binnenin').onclick = () => {
  const { module: id, p } = detail;
  const module = modules.find(m => m.id === id);
  if (p) states.set(module, { p: { ...params(module), ...p }, sim: module.init(p), message: '' });
  navigate('vrij', module);
  $('#binnenin').focus();
};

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

function showPicture(result) {
  const picture = $('#doorsnede');
  picture.innerHTML = result.svg;
  picture.setAttribute('viewBox', `0 0 600 ${result.height || 316}`);
}

// Oefenen: bij veel vragen toont het beeld het model in de stand van de vraag.
function questionPicture(vraag) {
  const beeld = $('#beeld');
  if (!vraag?.beeld) { beeld.hidden = true; return; }
  beeld.hidden = false;
  $('#afspelen').hidden = true;
  $('#sluisbediening').hidden = true;
  const module = modules.find(m => m.id === vraag.beeld.module);
  const p = { ...params(module), ...(vraag.beeld.p || {}) };
  const sim = vraag.beeld.sim ? { ...module.init(p), ...vraag.beeld.sim } : module.example(p, vraag.beeld.stap || 0);
  const result = module.view(p, sim, fmt);
  showPicture(result);
  const toon = Boolean(vraag.beeld.metingen);
  $('#meting').hidden = !toon;
  $('#meting').innerHTML = toon ? result.metrics.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('') : '';
  $('#bijschrift').hidden = !toon;
  $('#bijschrift').textContent = toon ? result.caption : '';
  $('#doorsnede').setAttribute('aria-label', 'Beeld bij de vraag. ' + result.caption);
}

const oefenen = maakOefenen({ panel, levels, sleutel: 'waterbouw-oefenen-v2', toonBeeld: questionPicture });

route();
{ const terug = UitlegHulp.hervat(); if (terug) gaNaarStap(terug); }
