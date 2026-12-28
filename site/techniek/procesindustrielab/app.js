import { INDAMP_LEGENDA } from './indampbeeld.js';
import { praktijkbeelden } from './praktijkbeelden.js';
import { groups, modules, sources, parameters } from './inhoud.js';
import { simulate } from './model.js';
import { draw } from './beeld.js';
import { plotsOf, paintGraph, colors } from './grafiek.js';
import { application } from './verdieping.js';
import { operatorronde, voorspel } from './oefenmodel.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';
import { proefstand, toonFilterdiagnose } from './filterdiagnose.js';

const $ = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('[role=tab]')];
const names = ['Vmbo', 'Mbo', 'Hbo'];
const modes = ['vrij', 'uitleg', 'oefenen'];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const compacteDoorsnede = matchMedia('(max-width: 530px)');
let vorigeLabels = '';
const fmt = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 });
const valueText = (value, unit = '') => Number.isFinite(value) ? `${fmt.format(value)}${unit ? ` ${unit}` : ''}` : '—';
const escape = text => String(text).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const btn = (id, label, secondary = true, attrs = '') => `<button type="button" class="btn${secondary ? ' sec' : ''}" id="${id}" ${attrs}>${label}</button>`;
const faultList = m => [m.fault, ...(m.faults ?? [])];
const notebookKey = 'procesindustrielab-instellingen';
const rawSaved = load();
const states = new Map();
let index = 0;
let module = modules[0];
let mode = 'vrij';
let level = 0;
let model;
let choice = 0;
let cutVisible = true;
let playing = false;
let teaching = false;
let phase = 0;
let lessonElapsed = 0;
let simulationElapsed = 0;
let previousTime = 0;
let savePending = false;
let paused = reduced.matches;
const legendColors = { blue: '#186993', orange: '#bd551f', green: '#147c73', purple: '#674d9a', gold: '#a66b21', procesvloeistof: '#26807d', procesdamp: '#d0782e', koelkring: '#17699c', stoomkring: '#8557aa', olie: '#503527', verhit: '#af6135', raffgas: '#82719c', benzine: '#dfb642', nafta: '#b49b35', kerosine: '#c88a29', gasolie: '#a85a37', zwaar: '#824737', residu: '#59413a' };
const legends = {
  destillatie: [['procesvloeistof', 'Procesvloeistof (voeding, reflux en producten)'], ['procesdamp', 'Procesdamp'], ['koelkring', 'Koelwater'], ['stoomkring', 'Verwarmingsstoom en condensaat']],
  raffinage: [['olie', 'Ruwe aardolie'], ['verhit', 'Warme voeding'], ['raffgas', 'Gas / topdamp'], ['benzine', 'Benzinefractie'], ['nafta', 'Nafta'], ['kerosine', 'Kerosine'], ['gasolie', 'Gasolie'], ['zwaar', 'Zware destillaten'], ['residu', 'Residu']],
  mengreactor: [['blue', 'Voeding A'], ['orange', 'Mantelwarmte'], ['purple', 'Product B']],
  buisreactor: [['blue', 'Koude instroom'], ['orange', 'Opwarming'], ['purple', 'Resterende stof A']],
  batchreactor: [['blue', 'Vloeistof en koeling'], ['orange', 'Toegevoerde warmte'], ['purple', 'Product B']],
  centrifuge: [['blue', 'Vloeistof'], ['gold', 'Vaste fractie']],
  filtratie: [['blue', 'Filtraat'], ['gold', 'Suspensie en koek'], ['purple', 'Drukmeting']],
  kristallisatie: [['blue', 'Koelmiddel'], ['green', 'Kristalafvoer'], ['purple', 'Niveaumeting']],
  indampen: INDAMP_LEGENDA,
  gaswassing: [['blue', 'Waswater neerwaarts'], ['orange', 'Gas opwaarts'], ['green', 'Gewassen gas']],
  extractie: [['blue', 'Raffinaat'], ['green', 'Oplosmiddel en extract']],
  fabriek: [['blue', 'Procesvloeistof'], ['orange', 'Warmtestroom'], ['green', 'Product'], ['gold', 'Koek'], ['purple', 'Sensorsignaal']],
  appelsap: [['gold', 'Perspulp en koud sap'], ['orange', 'Heet sap']]
};

function load() {
  try { return JSON.parse(localStorage.getItem(notebookKey)) ?? {}; }
  catch { return {}; }
}

function persist() {
  try {
    localStorage.setItem(notebookKey, JSON.stringify({
      level, states: Object.fromEntries([...states].map(([id, state]) => [id, {
        parameters: state.parameters, fault: state.fault, time: state.time,
        log: state.log, rounds: state.rounds
      }]))
    }));
  } catch { /* The same workforms remain available without storage. */ }
}

function queueSave() {
  if (savePending) return;
  savePending = true;
  setTimeout(() => { savePending = false; persist(); }, 280);
}

function stateFor(m) {
  if (states.has(m.id)) return states.get(m.id);
  const saved = rawSaved.states?.[m.id] ?? {};
  const p = parameters(m);
  for (const control of m.controls) {
    const v = saved.parameters?.[control.id];
    const valid = control.options ? control.options.includes(v) : Number.isFinite(v) && v >= control.min && v <= control.max;
    if (valid) p[control.id] = v;
  }
  const state = {
    parameters: p,
    fault: faultList(m).some(row => row[0] === saved.fault) ? saved.fault : '',
    time: Number.isInteger(saved.time) && saved.time >= 0 ? Math.min(saved.time, m.id === 'batchreactor' ? 24 + p.hold : 60) : 0,
    step: 0, log: Array.isArray(saved.log) ? saved.log.slice(0, 8).filter(row => Array.isArray(row.values)) : [],
    rounds: Array.isArray(saved.rounds) ? saved.rounds.slice(0, 3) : [], practice: []
  };
  states.set(m.id, state);
  return state;
}

function readRoute() {
  const [id, requestedMode] = location.hash.slice(1).split('/');
  const i = modules.findIndex(m => m.id === id);
  return { index: Math.max(0, i), mode: modes.includes(requestedMode) ? requestedMode : 'vrij' };
}

function go(i, m, history = true) {
  if (history) window.history.pushState(null, '', `#${modules[i].id}/${m}`);
  const changedModule = i !== index;
  index = i;
  module = modules[i];
  mode = m;
  playing = false;
  teaching = false;
  if (changedModule) choice = 0;
  render();
}

function controls(state) {
  return module.controls.filter(control => control.level <= level).map(c => {
    const current = state.parameters[c.id];
    if (c.options) {
      return `<div class="control"><label for="p-${c.id}">${c.label}</label>
        <select id="p-${c.id}" data-parameter="${c.id}">${c.options.map(option => `<option${option === current ? ' selected' : ''}>${option}</option>`).join('')}</select></div>`;
    }
    return `<div class="control">
      <div class="slider-head"><label for="p-${c.id}">${c.label}</label>
      <output for="p-${c.id}" id="v-${c.id}">${valueText(current, c.unit)}</output></div>
      <input type="range" id="p-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${current}" data-parameter="${c.id}" aria-valuetext="${valueText(current, c.unit)}">
      <div class="scale" aria-hidden="true"><span>${valueText(c.min)}</span><span>${valueText(c.max)}</span></div></div>`;
  }).join('');
}

function renderFree() {
  const state = stateFor(module);
  $('werkblad').innerHTML = `
    <article class="card">
      <div class="kop"><h2>${module.name}</h2></div>
      <p class="lead">${module.intro}</p>
      <details class="info"><summary aria-label="Hulp bij de bediening">?</summary>
        <p>Verander één instelling per keer en lees de uitkomst af. Met de pijltjestoetsen verander je een schuifregelaar in kleine stappen.</p>
      </details>
      <div class="controls">${controls(state)}</div>
      ${module.id === 'raffinage' ? '<details><summary>Bekijk zeven kooktrajecten</summary><div id="cut-ranges"></div></details>' : ''}
      <div id="controls-reading" class="controls-reading"></div>
      <div class="work-actions">${btn('reset', 'Begininstellingen')}</div>
    </article>
    <article class="card">
      <h3>Onderzoek</h3>
      <p class="lead">${module.task[0]}</p>
      <details><summary>Bekijk de verwachting</summary><p><strong>${module.task[1]}</strong> ${module.task[2]}</p></details>
      <div class="fault-zone">
        <label for="fault">Virtuele processtoring</label>
        <select id="fault"><option value="">Normaal bedrijf</option>${faultList(module).map(([id, title]) =>
          `<option value="${id}"${state.fault === id ? ' selected' : ''}>${title}</option>`).join('')}</select>
        <p id="fault-status" class="quiet" role="status"></p>
        <details id="diagnosis"><summary>Bekijk de diagnose</summary><p id="diagnosis-text"></p></details>
      </div>
    </article>`;
  $('werkblad').querySelectorAll('[data-parameter]').forEach(input => {
    input.addEventListener('input', () => {
      const key = input.dataset.parameter;
      const c = module.controls.find(control => control.id === key);
      const value = c.options ? input.value : Number(input.value);
      state.parameters[key] = value;
      if (!c.options) {
        const text = valueText(value, c.unit);
        $(`v-${key}`).value = text;
        input.setAttribute('aria-valuetext', text);
      }
      if (key === 'hold') state.time = Math.min(state.time, 24 + value);
      refresh();
      queueSave();
    });
  });
  $('fault').addEventListener('change', event => {
    state.fault = event.target.value;
    $('diagnosis').open = false;
    faultStatus();
    refresh();
    queueSave();
  });
  $('reset').addEventListener('click', () => {
    Object.assign(state, { parameters: parameters(module), fault: '', time: 0 });
    playing = false;
    render();
    $('reset').focus();
    persist();
  });
  faultStatus();
}

function faultStatus() {
  const state = stateFor(module);
  const active = faultList(module).find(row => row[0] === state.fault);
  $('fault-status').textContent = active ? 'Storing actief. Meet en vergelijk met normaal bedrijf.' : 'Meet eerst bij normaal bedrijf en verander daarna één oorzaak.';
  $('diagnosis').hidden = !active;
  $('diagnosis-text').textContent = active?.[2] ?? '';
}

function naarStap(stapId) {
  const i = modules.findIndex(m => m.stapIds.includes(stapId));
  if (i < 0) return;
  stateFor(modules[i]).step = modules[i].stapIds.indexOf(stapId);
  go(i, 'uitleg', i !== index || mode !== 'uitleg');
}

function renderLesson() {
  const state = stateFor(module);
  const focus = state.step;
  const photos = [
    ...(focus === 0 && module.photo ? [module.photo] : []),
    ...(praktijkbeelden[module.id] ?? []).filter(photo => photo.step === focus)
  ];
  const photoHtml = photos.map(photo => `<figure class="procesfoto">
    <strong class="praktijk-label">In de praktijk</strong>
    <img src="beelden/${photo.file}" width="${photo.width}" height="${photo.height}" alt="${photo.alt}" decoding="async">
    <figcaption>${photo.caption}<small><a href="${photo.source}">${photo.author}</a> ·
      <a href="${photo.licenseUrl}">${photo.license}</a> · verkleind.</small></figcaption>
  </figure>`).join('');
  $('werkblad').innerHTML = `<article class="card walk">
    <h2>${module.name}</h2>
    <p class="lead">${module.intro}</p>
    <h3>Stap voor stap</h3>
    <div class="step-dots" role="group" aria-label="Uitlegstappen">${module.steps.map((_, i) =>
      btn(`step-${i}`, i + 1, true, `aria-label="Stap ${i + 1}: ${module.parts[i]}"${i === focus ? ' aria-current="step"' : ''}`)).join('')}</div>
    <div class="walk-step" aria-live="polite">
      <h3>${module.parts[focus]}</h3><p>${module.steps[focus]}</p>${photoHtml}
    </div>
    ${UitlegHulp.html(module.stapIds[focus], HULP, { titel: module.parts[focus], laatste: focus === module.steps.length - 1 })}
    <div class="work-actions">
      ${btn('lesson-back', '← Vorige', true, focus === 0 ? 'disabled' : '')}
      ${btn('lesson-next', 'Volgende →', false, focus === module.steps.length - 1 ? 'disabled' : '')}
      ${btn('lesson-play', teaching ? 'Stop afspelen' : 'Speel alles af')}
    </div>
  </article>
  <article class="card">
    <h3>Onderzoeksopdracht</h3>
    <p>${module.task[0]}</p><p>${module.task[2]}</p>
    ${level ? `<p class="formula"><strong>Rekenrelatie.</strong> ${module.formula}</p>` : ''}
    ${btn('try-lesson', 'Onderzoek in Vrij proberen', false)}
  </article>`;
  UitlegHulp.koppel({ gaNaar: naarStap });
  // Wie hulp opent, wil lezen: het afspelen stopt dan.
  for (const knop of $('werkblad').querySelectorAll('.uh-knop')) knop.addEventListener('click', () => {
    if (!teaching) return;
    teaching = false;
    $('lesson-play').textContent = 'Speel alles af';
  });
  function move(step, focusId) {
    teaching = false;
    state.step = step;
    renderLesson();
    refresh();
    const target = $(focusId);
    if (target.disabled) $(`step-${step}`).focus();
    else target.focus();
  }
  module.steps.forEach((_, i) => {
    const button = $(`step-${i}`);
    button.onclick = () => move(i, button.id);
    button.onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = Math.min(module.steps.length - 1, Math.max(0, i + (event.key === 'ArrowLeft' ? -1 : 1)));
      move(next, `step-${next}`);
    };
  });
  $('lesson-back').onclick = () => move(focus - 1, 'lesson-back');
  $('lesson-next').onclick = () => move(focus + 1, 'lesson-next');
  $('lesson-play').onclick = () => {
    teaching = !teaching;
    lessonElapsed = 0;
    state.step = teaching ? 0 : focus;
    renderLesson();
    $('lesson-play').focus();
    refresh();
  };
  $('try-lesson').onclick = () => { go(index, 'vrij'); $('werkblad').focus(); };
}

function options(question, answers, hint, feedback, r, extra = {}) {
  const order = answers.map((_, i) => (i + r) % answers.length);
  return { question, choices: order.map(i => answers[i]), answer: order.indexOf(0), hint, feedback, ...extra };
}
// Een modelvraag uit oefenmodel.js in de vorm van options(), met feedback per fout antwoord en een eigen beeld.
const modelvraag = (v, r) => v && options(v.question, v.answers, v.hint, v.feedback, r, { wrongs: v.wrongs, view: v.view, na: v.na });

function numeric(question, answer, unit, hint, feedback, precision = 0.12) {
  return { question, answer, unit, hint, feedback, precision };
}

const rounded = value => Math.round(value * 100) / 100;

function makeQuestions(m, difficulty) {
  const p = parameters(m);
  const firstRange = m.controls.find(c => !c.options && c.level === 0);
  p[firstRange.id] = firstRange.min + firstRange.step * Math.round((firstRange.max - firstRange.min) / firstRange.step * 0.36);
  const t = m.id === 'batchreactor' ? 24 + p.hold : 60;
  const normal = simulate(m.id, p, '', t);
  const broken = simulate(m.id, p, m.fault[0], t);
  const pick = label => normal.readings.find(r => r.label === label);
  const pickFault = label => broken.readings.find(r => r.label === label);
  const measure = pick(m.measure[0]);
  const comparison = pickFault(m.measure[0]);
  const M = normal.massUnit;
  const input = normal.massIn;
  const first = normal.output[0];
  const energyBalance = normal.energy;
  const power = energyBalance.input;
  const useful = energyBalance.useful;
  const remainder = rounded(input) - rounded(first.mass) - rounded(normal.storage ?? 0);
  const rotate = (idx, count = 3) => (modules.indexOf(m) + difficulty + idx) % count;
  const difference = rounded(comparison.value) - rounded(measure.value);
  const unchanged = Math.abs(difference) < 0.005;
  const outcome = unchanged ? 'blijft gelijk' : difference < 0 ? 'daalt' : 'stijgt';
  const otherOutcomes = ['blijft gelijk', 'daalt', 'stijgt'].filter(s => s !== outcome).map(s => `${measure.label} ${s}.`);
  // De storingsvraag van vroeger: alleen nog als terugval als de operatorronde voor deze module geen goede vraag geeft.
  const aflezen = options(`De operator meldt ‘${m.fault[1]}’. ${measure.label} gaat van ${valueText(measure.value, measure.unit)} naar ${valueText(comparison.value, comparison.unit)}. Welke conclusie klopt?`,
    [`${measure.label} ${outcome}.`, ...otherOutcomes], 'Vergelijk de meting vóór en na de storing.', m.fault[2], rotate(1), { view: { params: p, fault: m.fault[0] } });
  const diagnose = modelvraag(operatorronde(m, difficulty, rotate(0)), rotate(1)) ?? aflezen;
  // Voorspelvragen met de instellingen van deze installatie; elke vraag hooguit één keer per ronde.
  const voorspellingen = [];
  for (let k = 0; voorspellingen.length < 3 && k < 12; k++) {
    const v = voorspel(m, difficulty, modules.indexOf(m) + difficulty * 3 + k);
    if (v && !voorspellingen.some(x => x.question === v.question)) voorspellingen.push(modelvraag(v, rotate(k + 2)));
  }
  const begrip = options(m.concept[0], m.concept.slice(1), m.steps[0], m.steps[1], rotate(0));
  const proef = options('Welke uitspraak volgt uit de voorbeeldproef?', [
    m.task[1], 'De massabalans verandert de invoermassa in warmte.', 'Dezelfde instelling geeft altijd dezelfde uitkomst, ook bij een andere voeding.'
  ], m.task[0], m.task[2], rotate(5));
  let round;
  if (!difficulty) {
    // Vmbo: herkennen, voorspellen, diagnose, voorspellen, de voorbeeldproef en nog een voorspelling.
    round = [begrip, voorspellingen[0], diagnose, voorspellingen[1], proef, voorspellingen[2]].map((q, i) => q ?? [aflezen, proef][i % 2]);
  } else {
    round = [
      begrip, diagnose, voorspellingen[0] ?? proef,
      numeric(`Er gaat ${valueText(input, M)} de installatie in. De eerste productstroom ‘${first.label}’ is ${valueText(first.mass, M)}${normal.storage ? ` en ${valueText(normal.storage, M)} blijft binnen` : ''}. Hoeveel wordt via alle andere productstromen afgevoerd?`,
        remainder, M, 'Trek het bekende product en de eventuele voorraadtoename van de invoer af.', `De andere productstromen voeren samen ${valueText(remainder, M)} af.`),
      numeric(`${measure.label} is ${valueText(measure.value, measure.unit)} in normaal bedrijf en ${valueText(comparison.value, comparison.unit)} met storing. Hoe groot is het absolute verschil?`,
        Math.abs(difference), measure.unit === '%' ? 'procentpunt' : measure.unit,
        'Trek de kleinste meetwaarde van de grootste af.', `Het verschil is ${valueText(Math.abs(difference), measure.unit === '%' ? 'procentpunt' : measure.unit)}. ${m.fault[2]}`),
      difficulty === 2 ? application(m, p, normal)
        : numeric(`Totaal ${valueText(power, energyBalance.unit)} gaat het systeem in. ${energyBalance.usefulLabel} is ${valueText(useful, energyBalance.unit)}. Hoe groot is de overige post?`,
          rounded(power) - rounded(useful), energyBalance.unit, 'Trek de genoemde post af van de energietoevoer.', `De overige post is ${valueText(power - useful, energyBalance.unit)}.`)
    ];
  }
  return round;
}

function renderPractice() {
  // Het beeld volgt de vraag (en na het antwoord de nieuwe situatie).
  queueMicrotask(() => { if (mode === 'oefenen') refresh(); });
  const state = stateFor(module);
  const round = state.practice[level];
  const diagnose = level > 0 && state.diagnose;
  if (diagnose) {
    toonFilterdiagnose($('werkblad'), diagnose, () => {
      state.diagnose = null;
      renderPractice();
      $('filterdiagnose').focus();
    }, refresh);
    return;
  }
  if (!round || round.difficulty !== level) {
    const best = state.rounds[level] ?? 0;
    $('werkblad').innerHTML = `<article class="card">
      <h2>${module.name}</h2><p>${module.intro}</p><h3>Leerpad ${names[level]}</h3>
      <ol class="practice-list"><li>Herken het proces en de onderdelen.</li><li>Vergelijk metingen en diagnoseer een storing.</li>
      <li>${level ? 'Reken met proces- en balansgegevens.' : 'Kies een onderzoek en verklaar de uitkomst.'}</li></ol>
      <p>Je maakt zes vragen. Vijf vragen in één keer goed betekent dat je deze ronde beheerst.</p>
      ${best ? `<p>Beste resultaat op dit niveau: <strong>${best} van 6</strong>.</p>` : ''}
      ${btn('start', 'Start oefenronde', false)}
      ${module.id === 'filtratie' && level > 0 ? btn('filterdiagnose', 'Los een filterstoring op') : ''}
    </article>`;
    const filterdiagnose = $('filterdiagnose');
    if (filterdiagnose) filterdiagnose.onclick = () => {
      state.diagnose = { index: 0, log: [] };
      renderPractice();
      $('werkblad').querySelector('h2').focus();
    };
    $('start').onclick = () => {
      state.practice[level] = { difficulty: level, questions: makeQuestions(module, level), index: 0, score: 0,
        wrong: false, help: 0, streak: 0, checked: false, answer: '', feedback: '' };
      renderPractice();
      $('question-title').focus();
    };
    return;
  }
  if (round.index === round.questions.length) {
    state.rounds[level] = Math.max(state.rounds[level] ?? 0, round.score);
    persist();
    $('werkblad').innerHTML = `<article class="card"><h2 id="question-title" tabindex="-1">Resultaat</h2>
      <p><strong>${round.score} van 6</strong> in één keer goed.</p>
      <p>${round.score >= 5 ? 'Je beheerst deze ronde.' : 'Herhaal de ronde en gebruik een hint bij vragen die je moeilijk vindt.'}</p>
      ${btn('stop', 'Terug naar het leerpad', false)}</article>`;
    $('stop').onclick = () => { state.practice[level] = null; renderPractice(); $('start').focus(); };
    return;
  }
  const q = round.questions[round.index];
  $('werkblad').innerHTML = `<article class="card">
    <p class="quiet">Vraag ${round.index + 1} van 6 · ${['Met hulp', 'Minder hulp', 'Zelfstandig'][round.help]}</p>
    <h2 id="question-title" tabindex="-1">Oefenen met ${module.name.toLowerCase()}</h2>
    <p id="prompt">${q.question}</p>
    <form id="answer-form" novalidate>
      <div class="answers">${q.choices ? q.choices.map((answer, i) =>
        `<label class="answer-option"><input type="radio" name="answer" value="${i}"${String(i) === round.answer ? ' checked' : ''}${round.checked ? ' disabled' : ''}><span>${answer}</span></label>`).join('')
        : `<label for="answer">Antwoord ${q.unit ? `in ${q.unit}` : ''}</label>
           <input type="text" inputmode="decimal" id="answer" name="answer" autocomplete="off" value="${escape(round.answer)}"${round.checked ? ' readonly' : ''}>`}</div>
      <div class="work-actions">
        <button class="btn" type="submit"${round.checked ? ' disabled' : ''}>Controleer</button>
        ${btn('hint', 'Hint', true, round.checked ? 'disabled' : '')}
        ${btn('stop', 'Stoppen')}
        ${round.checked ? btn('question-next', round.index === 5 ? 'Bekijk je resultaat' : 'Volgende vraag →', false) : ''}
      </div>
      <p id="question-hint" class="quiet"${round.help && !round.hinted ? ' hidden' : ''}>${q.hint}</p>
      <div class="fb ${round.feedback ? round.checked ? 'good' : 'bad' : ''}" id="feedback" aria-live="polite">${round.feedback}</div>
    </form>
  </article>`;
  $('answer-form').addEventListener('input', event => { round.answer = event.target.value; });
  $('hint').onclick = () => { round.hinted = true; $('question-hint').hidden = false; };
  $('stop').onclick = () => { state.practice[level] = null; renderPractice(); $('start').focus(); };
  $('answer-form').onsubmit = event => {
    event.preventDefault();
    if (round.checked) return;
    if (!round.answer.trim()) {
      $('feedback').className = 'fb info';
      $('feedback').textContent = 'Kies of vul eerst een antwoord in.';
      return;
    }
    const normalized = round.answer.trim().replace(',', '.');
    const correct = q.choices ? Number(normalized) === q.answer
      : /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i.test(normalized) &&
        Math.abs(Number(normalized) - q.answer) <= q.precision + Math.abs(q.answer) * 0.001;
    if (correct) {
      round.score += Number(!round.wrong);
      round.streak += Number(!round.wrong);
      round.checked = true;
      round.feedback = `<strong>Goed!</strong> ${q.feedback}`;
      renderPractice();
      $('question-next').focus();
    } else {
      round.wrong = true;
      round.streak = 0;
      round.help = Math.max(0, round.help - 1);
      round.hinted = true;
      const gekozen = q.choices ? q.choices[Number(normalized)] : null;
      round.feedback = `<strong>Probeer opnieuw.</strong> ${q.wrongs?.[gekozen] ?? q.hint}`;
      $('feedback').className = 'fb bad';
      $('feedback').innerHTML = round.feedback;
    }
  };
  if (round.checked) $('question-next').onclick = () => {
    round.index++;
    if (round.streak >= (round.help === 0 ? 2 : 3)) {
      round.help = Math.min(2, round.help + 1);
      round.streak = 0;
    }
    Object.assign(round, { wrong: false, checked: false, hinted: false, answer: '', feedback: '' });
    renderPractice();
    $('question-title').focus();
  };
}

function timelineRows() {
  $('timeline').innerHTML = `<div class="timeline-row">
    <label for="model-time">Modeltijd</label>
    <output for="model-time" id="clock"></output>
    <input id="model-time" type="range" min="0" step="1" value="0">
  </div>
  <ul id="process-phases" class="phases"></ul>
  <div class="work-actions">
    ${btn('run', 'Start tijdproef', false)}${btn('step-time', 'Volgende tijdstap')}${btn('reset-time', 'Tijd op nul')}
  </div>`;
  $('model-time').oninput = event => updateTime(Number(event.target.value));
  $('step-time').onclick = () => updateTime(model.time.value + 1);
  $('reset-time').onclick = () => updateTime(0);
  $('run').onclick = () => {
    if (playing) {
      playing = false;
    } else {
      if (model.time.value === model.time.max) updateTime(0);
      playing = true;
      simulationElapsed = 0;
    }
    updateTimeline();
  };
}

function updateTime(t, manual = true) {
  const state = stateFor(module);
  if (manual) playing = false;
  state.time = Math.min(model.time.max, t);
  if (state.time === model.time.max) playing = false;
  refresh(!manual);
  queueSave();
}

function updateTimeline() {
  const available = !!model.time && mode === 'vrij';
  $('timeline').hidden = !available;
  if (!available) return;
  const { max, value, unit, phase: current, phases } = model.time;
  $('clock').value = `${valueText(value, unit)} · ${current}`;
  $('model-time').max = max;
  $('model-time').value = value;
  $('model-time').setAttribute('aria-valuetext', `${valueText(value, unit)}, ${current}`);
  $('run').textContent = playing ? 'Pauzeer tijdproef' : 'Start tijdproef';
  $('step-time').disabled = value === max;
  $('process-phases').innerHTML = phases?.map(name => `<li${name === current ? ' aria-current="step"' : ''}>${name}</li>`).join('') ?? '';
}

function exampleTime(m, step) {
  if (m.id === 'batchreactor') return [6, 21, 40][step];
  if (m.id === 'fabriek') return [16, 32, 54][step];
  return 0;
}

const balanceLine = (label, amount, unit, total = false) => `<div${total ? ' class="total"' : ''}><dt>${label}</dt><dd>${valueText(amount, unit)}</dd></div>`;
function showBalances() {
  const { massUnit: u, energy: e } = model;
  $('mass').innerHTML = `<dl class="balance">${model.input.map(r => balanceLine(r.label, r.mass, u)).join('')}
    ${balanceLine('Totale aanvoer', model.massIn, u, true)}
    ${model.output.map(r => balanceLine(r.label, r.mass, u)).join('')}
    ${model.storage !== undefined ? balanceLine('Voorraad sinds start', model.storage, u) : ''}
    ${balanceLine('Afvoer + voorraadtoename', model.massOut + (model.storage ?? 0), u, true)}
    ${level ? balanceLine('Balansrest', Math.abs(model.massError), u) : ''}</dl>
    ${model.tank ? `<p class="subhead">Ontvangstvat sinds start</p><dl class="balance">
    ${balanceLine('Beginvoorraad', model.tank.start, 'kg')}${balanceLine('Aanvoer', model.tank.in, 'kg')}
    ${balanceLine('Afvoer', model.tank.out, 'kg')}${balanceLine('Voorraad', model.tank.inventory, 'kg', true)}
    ${level ? balanceLine('Balansrest ontvangstsysteem', Math.abs(model.tank.error), 'kg') : ''}</dl>` : ''}`;
  $('energy').innerHTML = `<dl class="balance">
    ${balanceLine(module.id === 'kristallisatie' ? 'Totale warmtestroom uit vat' : 'Totale modeltoevoer', e.input, e.unit, true)}
    ${balanceLine(e.usefulLabel, e.useful, e.unit)}${balanceLine(e.restLabel, e.rest, e.unit)}
    ${level && e.input > 0 ? balanceLine('Aandeel eerste energiepost', 100 * e.useful / e.input, '%') : ''}
    ${level ? balanceLine('Balansrest', Math.abs(model.energyError), e.unit) : ''}</dl>
    ${level === 2 ? `<p class="quiet formula">${module.formula}</p>` : ''}`;
  $('readings').innerHTML = model.readings.map(r => balanceLine(r.label, r.value, r.unit)).join('');
}

function table(head, rows, label) {
  return `<div class="table-scroll" tabindex="0" role="region" aria-label="${label}"><table><thead><tr>
    ${head.map(name => `<th scope="col">${escape(name)}</th>`).join('')}</tr></thead><tbody>${rows.map(row =>
    `<tr>${row.map((v, i) => i ? `<td>${escape(v)}</td>` : `<th scope="row">${escape(v)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function showPlots(updateOptions = false) {
  const plots = plotsOf(model);
  choice = Math.min(choice, plots.length - 1);
  const plot = plots[choice];
  if (updateOptions || $('curve').options.length !== plots.length) {
    $('curve').innerHTML = plots.map((item, i) => `<option value="${i}">${escape(item.name)}</option>`).join('');
    $('curve').value = choice;
  }
  const showCursor = model.time && (choice < (module.id === 'batchreactor' ? 3 : 2));
  $('chart-range').textContent = plot.axis + (showCursor ? ` · gekozen tijd ${valueText(model.time.value, model.time.unit)}` : '');
  $('graph').setAttribute('aria-label', `${plot.name} tegen ${plot.axis}`);
  $('graph-key').innerHTML = plot.series.map((series, i) =>
    `<span><i class="plot-dot" style="background:${colors[i]}" aria-hidden="true"></i>${escape(series.label)}${series.unit ? ` (${series.unit})` : ''}</span>`).join(' · ');
  if ($('graph-data').parentElement.open) showGraphTable(plot);
  paintGraph($('graph'), plot, showCursor ? model.time.value : undefined);
}

function showGraphTable(plot) {
  $('graph-data').innerHTML = table([plot.axis, ...plot.series.map(series => `${series.label}${series.unit ? ` (${series.unit})` : ''}`)],
    plot.x.map((x, i) => [valueText(x), ...plot.series.map(series => valueText(series.values[i]))]), 'Grafiekwaarden');
}

function showLog() {
  const log = stateFor(module).log;
  if (!log.length) {
    $('log-data').replaceChildren();
    $('log-actions').hidden = true;
    return;
  }
  $('log-actions').hidden = false;
  $('log-data').innerHTML = table(['Meting', 'Instellingen', ...log[0].values.map(row => row.label)],
    log.map((row, i) => [i + 1, row.setup, ...row.values.map(r => valueText(r.value, r.unit))]), 'Bewaarde procesmetingen');
}

function appendMeasurement() {
  const state = stateFor(module);
  if (state.log.length >= 8) {
    $('log-info').textContent = 'Het meetboek is vol. Download het meetboek of verwijder de laatste meting.';
    return;
  }
  const valuesInUse = activeParameters();
  const setup = [faultList(module).find(r => r[0] === state.fault)?.[1] ?? 'Normaal bedrijf',
    model.time ? `Tijd ${valueText(model.time.value, model.time.unit)}` : '',
    ...module.controls.map(c => `${c.label}: ${c.options ? valuesInUse[c.id] : valueText(valuesInUse[c.id], c.unit)}`)].filter(Boolean);
  const values = [...module.measure.map(name => model.readings.find(r => r.label === name)),
    { label: 'Energietoevoer of afvoer', value: model.energy.input, unit: model.energy.unit }];
  state.log.push({ setup: setup.join(' · '), values });
  $('log-info').textContent = `Meting ${state.log.length} bewaard.`;
  showLog();
  persist();
}

function showTeacher() {
  const source = sources[module.source];
  const separations = ['destillatie', 'raffinage', 'centrifuge', 'filtratie', 'kristallisatie', 'indampen', 'gaswassing', 'extractie'];
  const ranges = model.ranges ? table(['Pseudofractie', 'Kooktraject (°C)', 'In ruwe voeding (%)'],
    model.ranges.map(r => [r.name, `${r.min}–${r.max}`, valueText(100 * r.share)]), 'Fictieve kooktrajecten') : '';
  $('docent-content').innerHTML = `
    <p>De getallen volgen vereenvoudigde onderwijsmodellen. Gebruik de modellen voor vergelijking en uitleg. Industriële dimensionering en veiligheid vragen gevalideerde modellen en metingen aan echte installaties.</p>
    <p>${module.limit}</p>
    <p class="formula"><strong>Rekenrelatie.</strong> ${module.formula}</p>${ranges}
    <p>De pijlen laten richting en relatieve intensiteit zien. De getekende merktekens staan voor proceszones en illustratieve relatieve concentraties, zonder vaste omzetting naar aantallen moleculen.</p>
    <ul><li><a href="${source[1]}">${source[0]}</a></li>
    ${module.id === 'destillatie' ? '<li><a href="https://chemengvirtual.uwaterloo.ca/distillation-lab/media/documents/image-descriptions.html">University of Waterloo · schema van een destillatiekolom (figuur 2.2)</a></li>' : ''}
    ${module.id === 'raffinage' ? '<li>BINAS vmbo-kgt, schema van destilleerkolom met producten en toepassingen (terminologie). De getekende doorsnede en fictieve modelgetallen zijn zelfstandig gemaakt.</li>' : ''}
    ${separations.includes(module.id) ? '<li><a href="../../scheikunde/scheidingslab.html">Scheidingslab · scheidingsprincipes op labschaal</a></li>' : ''}
    ${module.id === 'fabriek' ? '<li><a href="../pompenlab/#pompkarakteristieken/vrij">Pompen</a> · <a href="../installatietechnieklab/#wisselaar/vrij">Warmtewisselaars</a> · <a href="../regeltechnieklab/#niveau/vrij">Regeltechniek</a></li><li><a href="../../aardrijkskunde/waterbouwlab/#zuivering/vrij">Sluizen, dijken en polders · afvalwaterzuivering</a></li>' : ''}
    ${module.id === 'indampen' ? '<li><a href="https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&amp;Mask=4">NIST Chemistry WebBook · dampdruk van water</a></li>' : ''}
    ${module.id === 'appelsap' ? '<li><a href="../installatietechnieklab/#wisselaar/vrij">Verwarming en warm water · platenwisselaar</a></li>' : ''}</ul>`;
}

function activeParameters() {
  const values = stateFor(module).parameters;
  return Object.fromEntries(module.controls.map(spec => [spec.id, spec.level <= level ? values[spec.id] : spec.value]));
}

function refresh(automatic = false, updateOptions = false) {
  const state = stateFor(module);
  // Oefenen: het beeld toont de situatie van de vraag; na het antwoord de situatie na de verandering.
  const ronde = mode === 'oefenen' ? state.practice[level] : null;
  const vraag = ronde?.questions?.[ronde.index];
  const diagnose = mode === 'oefenen' && level > 0 && state.diagnose;
  const beeld = diagnose ? { ...proefstand, fault: diagnose.index >= 6 ? '' : proefstand.fault }
    : vraag ? (ronde.checked && vraag.na) || vraag.view : null;
  const p = mode === 'vrij' ? activeParameters() : beeld?.params ?? parameters(module);
  model = simulate(module.id, p, mode === 'vrij' ? state.fault : beeld?.fault ?? '',
    mode === 'vrij' ? state.time : beeld ? (module.id === 'batchreactor' ? 24 + p.hold : 60) : exampleTime(module, state.step));
  const lead = mode === 'uitleg' ? module.steps[state.step] : module.intro;
  const detail = mode === 'vrij' && model.time ? ` ${model.time.phase}.` : '';
  const caption = lead + detail;
  if ($('caption').textContent !== caption) $('caption').textContent = caption;
  const routeDesc = module.id === 'raffinage' ? ' Ruwe olie door de oven naar de flashzone; gas en benzine via topkoeling, nafta, kerosine, gasolie en zware destillaten via zijafnames, residu onderaan.' : '';
  $('stage').setAttribute('aria-label', `Doorsnede van ${module.name}. ${module.parts.join(', ')}.${routeDesc}${detail}`);
  if (mode !== 'oefenen') {
    const selected = model.readings.slice(0, 3);
    const summary = $('controls-reading');
    if (summary) summary.textContent = selected.slice(0, 2).map(r => `${r.label} ${valueText(r.value, r.unit)}`).join(' · ');
    $('key-readings').innerHTML = selected.map(r => balanceLine(r.label, r.value, r.unit)).join('');
    showBalances();
    if (!automatic || graphVisible) showPlots(updateOptions);
  }
  updateTimeline();
  repaint();
}

function repaint() {
  const focus = mode === 'uitleg' ? stateFor(module).step : -1;
  const labels = compacteDoorsnede.matches ? [] : undefined;
  draw($('stage'), module.id, model, phase, focus, labels);
  $('onderdelen-doorsnede').hidden = !labels?.length;
  const lijst = labels?.join('\n') ?? '';
  if (lijst !== vorigeLabels) {
    vorigeLabels = lijst;
    $('doorsnede-labels').replaceChildren(...(labels ?? []).map(naam => {
      const item = document.createElement('li');
      item.textContent = naam;
      return item;
    }));
  }
  if ($('zoom-dialog').open) draw($('zoom-stage'), module.id, model, phase, focus);
}

function render() {
  $('module').value = module.id;
  Array.from($('niv').children).forEach((knop,i)=>knop.setAttribute('aria-pressed',String(level===i)));
  Niveau.regel(keuzes,keuzes[level].id);
  $('extra30').hidden = !level;
  $('extra30').textContent = level===1 ? 'mbo · Vergelijk de meting met de vatdruk. Welke fout verklaart het verschil?' :
    'hbo/wo · Per stap verandert de voorraad met 0,5 − klepopening × √((druk − 1)/2) − veeropening. Gebruik de druk aan het begin van de stap.';
  $('previous').disabled = index === 0;
  $('next').disabled = index === modules.length - 1;
  document.body.dataset.mode = mode;
  for (const tab of tabs) {
    const active = tab.dataset.mode === mode;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  $('werkblad').setAttribute('aria-labelledby', `tab-${mode}`);
  $('dashboard').hidden = mode === 'oefenen';
  $('plots').hidden = mode === 'oefenen';
  $('key-readings').hidden = mode === 'oefenen';
  $('log').hidden = mode !== 'vrij';
  $('log-info').textContent = 'Bewaar een beginmeting en vergelijk die met je volgende proef.';
  $('legend').innerHTML = legends[module.id].map(([color, text]) =>
    `<span><i style="background:${legendColors[color] ?? color}" aria-hidden="true"></i>${text}</span>`).join('');
  if (mode === 'vrij') renderFree();
  else if (mode === 'uitleg') renderLesson();
  else renderPractice();
  refresh(false, true);
  showTeacher();
  if ($('cut-ranges')) $('cut-ranges').innerHTML = table(['Fractie', 'Kooktraject (°C)'],
    model.ranges.map(r => [r.name, `${r.min}–${r.max}`]), 'Kooktrajecten');
  showLog();
}

$('module').innerHTML = groups.map((group, i) => `<optgroup label="${group}">${modules.filter(m => m.group === i).map(m =>
  `<option value="${m.id}">${m.name}</option>`).join('')}</optgroup>`).join('');
$('module').onchange = event => go(modules.findIndex(m => m.id === event.target.value), mode);
const keuzes = [{id:'vmbo',naam:'vmbo'},
  {id:'mbo',naam:'mbo',extra:'regelinstellingen en meetfouten onderzoeken'},
  {id:'hbo',naam:'hbo/wo',ook:['wo'],extra:'rekenen met modellen en drukverschillen'}];
Array.from($('niv').children).forEach((knop,i)=>knop.onclick=()=>{
  level=i;
  Niveau.bewaar(keuzes,keuzes[i].id);
  render();
  persist();
});
$('previous').onclick = () => go(index - 1, mode);
$('next').onclick = () => go(index + 1, mode);
tabs.forEach((tab, i) => {
  tab.onclick = () => go(index, tab.dataset.mode);
  tab.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 :
      (i + tabs.length + (event.key === 'ArrowLeft' ? -1 : 1)) % tabs.length;
    go(index, tabs[next].dataset.mode);
    tabs[next].focus();
  };
});
window.addEventListener('popstate', () => { const route = readRoute(); go(route.index, route.mode, false); });
window.addEventListener('hashchange', () => {
  const route = readRoute();
  if (route.index !== index || route.mode !== mode) go(route.index, route.mode, false);
});
$('zoom').onclick = () => {
  $('zoom-dialog').showModal();
  $('zoom-stage').setAttribute('aria-label', $('stage').getAttribute('aria-label'));
  repaint();
};
$('zoom-close').onclick = () => $('zoom-dialog').close();
$('pause').onclick = () => {
  paused = !paused;
  if (paused) { playing = false; teaching = false; updateTimeline(); if (mode === 'uitleg') renderLesson(); }
  updatePause();
};
function updatePause() { $('pause').textContent = paused ? 'Beweging starten' : 'Pauzeren'; }
reduced.addEventListener('change', event => { paused = event.matches; updatePause(); });
$('curve').onchange = event => { choice = Number(event.target.value); showPlots(); };
$('graph-data').parentElement.ontoggle = event => {
  if (event.target.open && mode !== 'oefenen') showGraphTable(plotsOf(model)[choice]);
};
$('save-measurement').onclick = appendMeasurement;
$('clear').onclick = () => {
  const { log } = stateFor(module);
  log.pop();
  showLog();
  if (!log.length) $('save-measurement').focus();
  $('log-info').textContent = 'Laatste meting verwijderd.';
  persist();
};
$('download').onclick = () => {
  const log = stateFor(module).log;
  const quote = value => '"' + String(value).replaceAll('"', '""') + '"';
  const rows = [['Meting', 'Instellingen', ...log[0].values.map(r => r.label)],
    ...log.map((row, i) => [i + 1, row.setup, ...row.values.map(r => valueText(r.value, r.unit))])];
  const url = URL.createObjectURL(new Blob(['\ufeff', rows.map(row => row.map(quote).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `procesindustrielab-${module.id}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

let graphVisible = false;
const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.target === $('stage')) cutVisible = entry.isIntersecting;
    else if (entry.target === $('graph')) {
      graphVisible = entry.isIntersecting;
      if (graphVisible && mode !== 'oefenen') showPlots();
    }
  }
});
visibility.observe($('stage'));
visibility.observe($('graph'));
new ResizeObserver(() => { if (model && mode !== 'oefenen') showPlots(); }).observe($('plots'));
window.addEventListener('pagehide', persist);

function animate(now) {
  const elapsed = Math.min(70, now - (previousTime || now));
  previousTime = now;
  if (!document.hidden) {
    if (!paused && cutVisible) {
      phase += elapsed / 1000;
      repaint();
    }
    if (playing && cutVisible) {
      simulationElapsed += elapsed;
      if (simulationElapsed >= (module.id === 'fabriek' ? 300 : 440)) {
        simulationElapsed = 0;
        updateTime(model.time.value + 1, false);
      }
    }
    if (teaching && cutVisible) {
      lessonElapsed += elapsed;
      if (lessonElapsed >= 5200) {
        lessonElapsed = 0;
        const state = stateFor(module);
        if (state.step === module.steps.length - 1) teaching = false;
        else state.step++;
        const focusId = document.activeElement?.id;
        renderLesson();
        if (focusId && $(focusId) && !$(focusId).disabled) $(focusId).focus();
        refresh();
      }
    }
  }
  requestAnimationFrame(animate);
}

timelineRows();
updatePause();
const startKeuze=Niveau.start(keuzes,keuzes[rawSaved.level]?.id);
level=Math.max(0,keuzes.findIndex(k=>k.id===startKeuze));
const route = readRoute();
go(route.index, route.mode, false);
const terugBij = UitlegHulp.hervat();
if (terugBij) naarStap(terugBij);
document.fonts.ready.then(repaint);
compacteDoorsnede.addEventListener('change', repaint);
requestAnimationFrame(animate);
