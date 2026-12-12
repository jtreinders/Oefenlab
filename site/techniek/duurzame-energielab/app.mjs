import { assessCalculation, parseDutchNumber } from '../../scheikunde/elektrochemielab/energiekern.mjs';
import { storage, STORE } from './model.mjs';
import { fmt, modules, makeQuestion } from './lessen.mjs';
import { chart, drawings, lossData, metrics, reactions } from './beeld.mjs';

const $ = selector => document.querySelector(selector);
const ids = Object.keys(modules);
const tabs = ['oefen', 'vrij', 'uitleg'];
const ROUND_LENGTH = 6;
const MASTER = 5;
const progressKey = 'duurzame-energielab-voortgang';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clock = window.OefenlabAnimatie;
const free = Object.fromEntries(ids.map(id => [id, { ...modules[id].defaults }]));
const lessons = Object.fromEntries(ids.map(id => [id, { step: 0, example: null }]));
const views = Object.fromEntries(ids.map(id => [id, 'Doorsnede']));
let progress = {};
try { progress = JSON.parse(localStorage.getItem(progressKey)) ?? {}; } catch { /* Storage is optional. */ }
let id = ids[0];
let tab = 'vrij';
let playback = null;
let questionRound = null;
let visible = true;


function route() {
  const [nextId, nextTab] = location.hash.slice(1).split('/');
  return { id: ids.includes(nextId) ? nextId : ids[0], tab: tabs.includes(nextTab) ? nextTab : 'vrij' };
}

function go(nextId, nextTab, focus) {
  stopPlayback();
  id = nextId;
  tab = nextTab;
  const hash = `#${id}/${tab}`;
  if (location.hash !== hash) history.pushState(null, '', hash);
  render();
  if (focus) $(focus)?.focus();
}

function params() {
  if (tab === 'oefen' && questionRound?.current && !questionRound.done) return questionRound.current.params;
  if (tab === 'uitleg') {
    const lesson = lessons[id];
    const mod = modules[id];
    const changes = lesson.example === null ? mod.steps[lesson.step][2] : mod.examples[lesson.example][1];
    return { ...mod.defaults, ...changes };
  }
  return free[id];
}

const plotViews = {
  zonnepanelen: ['Opbrengstgrafiek'], 'pv-installaties': ['PV-curve', 'IV-curve'],
  windenergie: ['Vermogenscurve'], elektrolyse: ['H₂-productie', 'Energiegebruik'],
  energieopslag: ['Vergelijkingsgrafiek'], energiesysteem: ['Uurvermogen', 'Voorraad'],
};

function updateViews() {
  const active = views[id];
  const choices = ['Doorsnede', ...plotViews[id], 'Energiebalans'];
  $('#views').innerHTML = choices.map(view =>
    `<button type="button" class="chipbtn" data-view="${view}" aria-pressed="${view === active}">${view}</button>`).join('');
}

function metricList(rows) {
  return `<dl class="meter-grid">${rows.map(([name, value, units, digits]) =>
    `<div><dt>${name}</dt><dd>${fmt(value, digits)} <span>${units}</span></dd></div>`).join('')}</dl>`;
}

function breakdown(id, p, r) {
  const [unit, data] = lossData(id, p, r);
  const total = data.reduce((sum, [, value]) => sum + value, 0);
  const base = id === 'energiesysteem' ? 'Etmaalproductie + beginvoorraad' : id === 'pv-installaties' ? 'Beschikbaar DC op MPP' : 'Invoer';
  return `<section class="balance"><h3>Energiebalans</h3><p>${base} <strong>${fmt(total)} ${unit}</strong></p>
    <div class="stack" aria-hidden="true">${data.map(([, value, color]) =>
      `<span style="flex: ${total ? value : 0};background:${color}"></span>`).join('')}</div>
    <dl class="balance-key">${data.map(([name, value, color]) =>
      `<div><dt><i style="--key:${color}"></i>${name}</dt><dd>${fmt(value)} ${unit}</dd></div>`).join('')}</dl>
    ${id === 'energiesysteem' ? '<p class="small">Tekort is onvervulde vraag. Het hoort niet bij de verdeling van de beschikbare energie.</p>' : ''}
    ${id === 'energieopslag' && r.spec.output === 'warmte' ? '<p class="small">De nuttige uitvoer bestaat uit warmte.</p>' : ''}
    </section>`;
}
function comparison(p) {
  return `<details class="data-table"><summary>Vergelijk de vier routes</summary>
    <div tabindex="0" role="region" aria-label="Vergelijking van energieopslag" class="table-wrap">
      <table><thead><tr><th scope="col">Route</th><th scope="col">Uitvoer</th><th scope="col">Energie</th><th scope="col">Rendement</th></tr></thead>
      <tbody>${Object.entries(STORE).map(([technology, spec]) => {
        const r = storage({ ...p, technology });
        return `<tr><th scope="row">${spec.label}</th><td>${spec.output}</td><td>${fmt(r.useful)} kWh</td><td>${fmt(r.eta * 100)}%</td></tr>`;
      }).join('')}</tbody></table>
    </div></details>`;
}

function systemTable(r, hour) {
  const row = r.rows[hour];
  return `<h3>Uurmeting · ${String(hour).padStart(2, '0')}:00–${String(hour + 1).padStart(2, '0')}:00</h3>
    ${metricList([['Zon', row.sun, 'kW'], ['Wind', row.turbine, 'kW'], ['Vraag', row.demand, 'kW'],
      ['Laden', row.charge, 'kW'], ['Ontladen', row.discharge, 'kW'], ['Voorraad aan einde uur', row.soc, 'kWh'],
      ['Ongebruikt', row.excess, 'kWh'], ['Tekort', row.shortage, 'kWh']])}
    <details class="data-table"><summary>Meetreeks van 24 uur</summary>
      <div tabindex="0" role="region" aria-label="Uurmeetwaarden" class="table-wrap"><table>
        <thead><tr><th scope="col">Uur</th><th scope="col">Productie (kW)</th><th scope="col">Vraag (kW)</th>
          <th scope="col">Laden (kW)</th><th scope="col">Ontladen (kW)</th><th scope="col">Eindvoorraad (kWh)</th>
          <th scope="col">Tekort (kWh)</th><th scope="col">Ongebruikt (kWh)</th></tr></thead>
        <tbody>${r.rows.map(t => `<tr class="${t.hour === hour ? 'current-hour' : ''}"><th scope="row">${t.hour}:00</th>
          ${['generation','demand','charge','discharge','soc','shortage','excess'].map(key => `<td>${fmt(t[key], 2)}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div></details>`;
}

function caption(id, p, r) {
  switch (id) {
    case 'zonnepanelen': return `Het paneel levert ${fmt(r.power)} W bij ${fmt(p.temperature)} °C en ${p.shade}% schaduw. In ${fmt(p.hours)} uur geeft dat ${fmt(r.energy)} kWh.`;
    case 'pv-installaties': return `De panelen staan in ${p.wiring}. Het werkpunt ligt op ${fmt(r.work.x)} V. ${r.diode ? 'De diode om de beschaduwde groep geleidt.' : 'Er loopt geen stroom door de bypass van de beschaduwde groep.'}`;
    case 'windenergie': return `${r.state}. Bij ${fmt(p.speed)} m/s levert de rotor ${fmt(r.shaft)} kW aan de as. De generator levert ${fmt(r.power)} kW elektrisch.`;
    case 'elektrolyse': return `De stack maakt ${fmt(r.hydrogenRate, 3)} kg H₂ per uur. De positieve anode geeft O₂ af. H₂ ontstaat aan de negatieve kathode.`;
    case 'energieopslag': return `${r.spec.label} geeft na ${fmt(p.hours)} uur ${fmt(r.useful)} kWh als ${r.spec.output} terug.`;
    default: break;
  }
  const row = r.rows[p.hour];
  return `Om ${p.hour}:00 is de productie ${fmt(row.generation)} kW en de vraag ${fmt(row.demand)} kW. ${row.charge
    ? 'De opslag laadt.' : row.discharge ? 'De opslag levert.' : 'De opslag staat stil.'}
    ${row.shortage ? `In dit uur blijft ${fmt(row.shortage)} kWh onvervuld.` : ''}`.trim();
}

function draw() {
  const stage = $('#stage');
  const box = $('#measurements');
  const oldDetails = [...box.querySelectorAll('details')].map((element) => element.open);
  const showMeasurements = tab !== 'oefen' || !questionRound || questionRound.current.solved || questionRound.done;
  $('#views').hidden = !showMeasurements;
  $('#to-settings').hidden = tab !== 'vrij';
  if (!showMeasurements) {
    // The scenario inputs stay visible in the exercise, while all computed outputs stay covered.
    stage.innerHTML = '<div class="covered"><strong>Meetwaarden afgedekt</strong><p>Los de vraag op. Daarna kun je de proef nameten.</p></div>';
    $('#caption').textContent = 'Open Vrij proberen om zelf waarden te meten.';
    box.replaceChildren();
    return;
  }
  const p = params();
  const r = modules[id].run(p);
  const active = $('#views [aria-pressed=true]')?.dataset.view ?? 'Doorsnede';
  stage.innerHTML = active === 'Doorsnede' ? drawings[id](p, r) : active === 'Energiebalans'
    ? breakdown(id, p, r) : chart(id, p, r, active);
  const firstMetric = metrics(id, p, r)[0];
  const mobile = $('#mobile-meter');
  if (mobile) {
    const [label, value, unit, digits] = firstMetric;
    mobile.textContent = `${label} · ${fmt(value, digits)} ${unit}`;
  }
  const message = caption(id, p, r);
  if ($('#caption').textContent !== message) $('#caption').textContent = message;
  box.innerHTML = `${metricList(metrics(id, p, r))}
    ${id === 'elektrolyse' ? `<dl class="reactions">${reactions.map(([where, reaction]) => `<div><dt>${where}</dt><dd>${reaction}</dd></div>`).join('')}</dl>` : ''}
    ${id === 'energieopslag' ? comparison(p) : id === 'energiesysteem' ? systemTable(r, p.hour) : ''}`;
  [...box.querySelectorAll('details')].forEach((element, index) => { element.open = oldDetails[index] ?? false; });
}

function paramValue(setting, value) {
  if (setting.options) return setting.options.find(([key]) => key === value)?.[1];
  if (setting.key === 'hour') return `${String(value).padStart(2, '0')}:00`;
  return `${fmt(value)} ${setting.unit}`;
}

function renderFree() {
  const m = modules[id];
  const p = free[id];
  $('#werkblad').innerHTML = `<section class="card">
    <div class="kop"><h2>${m.title}</h2><details class="info"><summary aria-label="Meer over de meting">?</summary><p>${m.formula}</p></details></div>
    <p>Hier zijn geen opgaven en geen score. ${m.goal}</p>
    <p class="mobile-control mobile-meter" id="mobile-meter"></p>
    <div class="actions examples" aria-label="Voorbeeldinstellingen">${m.examples.map(([name], i) => `<button class="btn sec" data-example="${i}">${name}</button>`).join('')}</div>
    <div class="controls">${m.settings.map(setting => {
      const { key, label, options, min, max, step } = setting;
      return `<div class="control"><label for="param-${key}">${label}</label>${options
        ? `<select id="param-${key}" data-param="${key}">${options.map(([value, name]) =>
          `<option value="${value}" ${value === p[key] ? 'selected' : ''}>${name}</option>`).join('')}</select>`
        : `<output for="param-${key}" id="read-${key}">${paramValue(setting, p[key])}</output>
          <input id="param-${key}" type="range" min="${min}" max="${max}" step="${step}" value="${p[key]}"
            aria-valuetext="${paramValue(setting, p[key])}" data-param="${key}">`}
        </div>`;
    }).join('')}</div>
    <div class="actions">${id === 'energiesysteem' ? '<button class="btn" id="day-play">▶ Speel etmaal af</button>' : ''}
      <button class="btn sec" id="reset">Beginwaarden</button></div>
    </section>`;
  syncInputs();
  $('#werkblad').querySelectorAll('[data-example]').forEach(button => button.onclick = () => {
    stopPlayback();
    Object.assign(p, m.defaults, m.examples[Number(button.dataset.example)][1]);
    syncInputs();
    draw();
  });
  $('#reset').onclick = () => {
    stopPlayback();
    Object.assign(p, m.defaults);
    syncInputs();
    draw();
  };
  $('#werkblad').oninput = event => {
    if (!event.target.matches('[data-param]')) return;
    if (event.target.dataset.param === 'hour') stopPlayback();
    p[event.target.dataset.param] = event.target.type === 'range' ? Number(event.target.value) : event.target.value;
    syncInputs();
    draw();
  };
  if ($('#day-play')) $('#day-play').onclick = () => {
    if (playback) return stopPlayback();
    if (p.hour === 23) p.hour = 0;
    syncInputs();
    draw();
    $('#stage').scrollIntoView({ block: 'nearest' });
    startPlayback('day', () => {
      if (p.hour >= 23) return false;
      p.hour++;
      syncInputs();
      draw();
      return p.hour < 23;
    }, 750);
  };
}

function syncInputs() {
  for (const setting of modules[id].settings) {
    const field = $(`#param-${setting.key}`);
    const value = free[id][setting.key];
    field.value = value;
    if (!setting.options) {
      const text = paramValue(setting, value);
      $(`#read-${setting.key}`).value = text;
      field.setAttribute('aria-valuetext', text);
    }
    if (setting.key === 'voltage') field.disabled = free[id].tracking === 'mppt';
  }
  if ($('#day-play')) $('#day-play').hidden = reduced.matches;
}

function stopPlayback() {
  if (!playback) return;
  clock.clear(playback.job);
  playback = null;
  if ($('#day-play')) $('#day-play').textContent = '▶ Speel etmaal af';
  if ($('#lesson-play')) $('#lesson-play').textContent = '▶ Speel alles af';
}
function startPlayback(type, advance, delay) {
  if (reduced.matches) return;
  playback = { type, job: null };
  const button = type === 'day' ? $('#day-play') : $('#lesson-play');
  if (button) button.textContent = '⏸ Pauzeren';
  const loop = () => {
    if (document.hidden || (type === 'day' && !visible)) return schedule();
    if (advance()) schedule();
    else stopPlayback();
  };
  const schedule = () => { playback.job = clock.timeout(loop, delay); };
  schedule();
}

function showStep(step, focus) {
  Object.assign(lessons[id], { step, example: null });
  views[id] = step === 2 && id !== 'energieopslag' ? plotViews[id][0] : 'Doorsnede';
  renderLesson();
  updateViews();
  draw();
  if (focus) $('.step-index [aria-current=step]')?.focus();
}

function renderLesson() {
  const m = modules[id];
  const { step, example } = lessons[id];
  const [title, body] = m.steps[step];
  $('#werkblad').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="actions examples" aria-label="Voorbeelden">${m.examples.slice(0, 3).map(([name], i) =>
      `<button class="btn sec" data-example="${i}" aria-pressed="${example === i}">${name}</button>`).join('')}</div>
    <div class="step-index" aria-label="Uitlegstappen">${m.steps.map((_, i) => `<button type="button" class="chipbtn"
      data-step="${i}" aria-label="Stap ${i + 1}" ${step === i && example === null ? 'aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
    <div class="lesson-body" aria-live="polite"><p class="small">${example === null ? `Stap ${step + 1} van ${m.steps.length}` : 'Meetvoorbeeld'}</p>
    <h3>${example === null ? title : m.examples[example][0]}</h3>
    <p>${example === null ? body : m.goal + ' Bekijk de doorsnede en lees de meetwaarden af.'}</p></div>
    <div class="actions">
      <button id="lesson-prev" class="btn sec" ${step === 0 && example === null ? 'disabled' : ''}>← Vorige</button>
      <button id="lesson-next" class="btn" ${step === m.steps.length - 1 && example === null ? 'disabled' : ''}>Volgende →</button>
      <button id="lesson-play" class="btn sec" ${reduced.matches ? 'hidden' : ''}>${playback ? '⏸ Pauzeren' : '▶ Speel alles af'}</button>
    </div></section>
    <section class="card"><h2>Zo reken je</h2><p>${m.formula}</p><button class="btn sec" id="apply">Probeer deze instelling</button></section>`;
  $('#werkblad').querySelectorAll('[data-example]').forEach(button => button.onclick = () => {
    stopPlayback();
    const index = Number(button.dataset.example);
    lessons[id].example = index;
    views[id] = 'Doorsnede';
    renderLesson();
    updateViews();
    draw();
    $(`[data-example="${index}"]`).focus();
  });
  $('#werkblad').querySelectorAll('[data-step]').forEach(button => button.onclick = () => {
    stopPlayback();
    showStep(Number(button.dataset.step), true);
  });
  const move = diff => {
    stopPlayback();
    showStep(example === null ? Math.max(0, Math.min(step + diff, m.steps.length - 1)) : 0, true);
  };
  $('#lesson-prev').onclick = () => move(-1);
  $('#lesson-next').onclick = () => move(1);
  $('#werkblad').onkeydown = event => {
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  $('#lesson-play').onclick = () => {
    if (playback) return stopPlayback();
    showStep(0, false);
    $('#lesson-play').focus();
    startPlayback('lesson', () => {
      const next = lessons[id].step + 1;
      if (next >= m.steps.length) return false;
      const focusedPlay = document.activeElement?.id === 'lesson-play';
      showStep(next, false);
      if (focusedPlay) $('#lesson-play').focus();
      return true;
    }, 6200);
  };
  $('#apply').onclick = () => {
    Object.assign(free[id], params());
    go(id, 'vrij', '#werkblad');
  };
}

function renderExercise() {
  const worksheet = $('#werkblad');
  if (!questionRound) {
    const next = ids.find(key => !(progress[key]?.best >= MASTER));
    worksheet.innerHTML = `<section class="card"><h2>Leerpad</h2>
      <p>Voorspel wat er gebeurt en reken daarna met de proef. Gaat het goed, dan krijg je minder hulp.</p>
      <ol class="path">${ids.map((key, index) => {
        const best = progress[key]?.best ?? 0;
        return `<li class="${key === next ? 'next' : ''} ${best >= MASTER ? 'mastered' : ''}">
          <span class="lvnum">${best >= MASTER ? '✓' : index + 1}</span><div class="lvtxt">
          <strong>${modules[key].title}</strong><span class="small">${modules[key].goal}</span></div>
          <div class="lvact"><button class="btn sec" data-start="${key}" aria-label="Start ${modules[key].title}">Start</button>
          <span class="small">${best >= MASTER ? 'beheerst' : best ? `beste: ${best} van ${ROUND_LENGTH}` : 'nog niet gedaan'}</span></div></li>`;
      }).join('')}</ol></section>`;
    worksheet.querySelectorAll('[data-start]').forEach(button => button.onclick = () => {
      questionRound = { id: button.dataset.start, index: 0, good: 0, streak: 0, help: 0, done: false,
        variant: Math.floor(Math.random() * 8), result: [] };
      newQuestion();
      go(questionRound.id, 'oefen', '#vraag-titel');
    });
    return;
  }
  const round = questionRound;
  if (round.done) {
    worksheet.innerHTML = `<section class="card"><h2 id="vraag-titel" tabindex="-1">Resultaat · ${modules[round.id].title}</h2>
      <p><strong>${round.good} van ${ROUND_LENGTH} foutloos.</strong> ${round.good >= MASTER ? 'Onderdeel beheerst.' : 'Oefen dit onderdeel nog een keer.'}</p>
      <ol>${round.result.map(([prompt, good]) => `<li>${good ? '✓' : '✗'} ${prompt}</li>`).join('')}</ol>
      <button class="btn" id="stop">Terug naar leerpad</button></section>`;
    $('#stop').onclick = stopRound;
    return;
  }
  const q = round.current;
  const assistance = ['Met hulp', 'Minder hulp', 'Zelfstandig'][round.help];
  worksheet.innerHTML = `<section class="card">
    <div class="qhead"><strong>${modules[id].title} · vraag ${round.index + 1} van ${ROUND_LENGTH}</strong>
      <span class="support">${['●●●', '●●○', '●○○'][round.help]} ${assistance}</span>
      <button class="btn sec" id="stop">Stoppen</button></div>
    <h2 tabindex="-1" id="vraag-titel">${q.concept}</h2>
    <div class="answers">${q.options.map((option, i) => `<button class="choice" type="button" data-answer="${i}"
      ${q.conceptDone ? 'disabled' : ''}>${option}</button>`).join('')}</div>
    <div id="concept-feedback" class="fb" role="status"></div>
    <section id="calculation" ${q.conceptDone ? '' : 'hidden'}>
      <h3>Reken met de proef</h3>
      <dl class="scenario">${modules[id].settings.filter(s => s.key !== 'voltage' || q.params.tracking === 'vast').map(s =>
        `<div><dt>${s.label}</dt><dd>${paramValue(s, q.params[s.key])}</dd></div>`).join('')}</dl>
      <form id="answer-form"><label for="answer">${q.prompt} <strong>(${q.unit})</strong></label>
        <p class="small">Rond zo nodig af op ${q.digits} decimalen.</p>
        <div class="actions"><input id="answer" class="answer-input" type="text" inputmode="decimal" autocomplete="off"
          aria-describedby="numeric-feedback" ${q.solved ? 'disabled' : ''}><button class="btn" ${q.solved ? 'disabled' : ''}>Controleer</button>
          ${round.help === 1 ? '<button type="button" class="btn sec" id="hint">Hint</button>' : ''}</div>
        <p id="calc-hint" class="hand" ${round.help === 0 || q.hintOpen ? '' : 'hidden'}>${q.hint}</p>
      </form>
      <div id="numeric-feedback" class="fb" role="status"></div>
      <button class="btn" id="next-question" ${q.solved ? '' : 'hidden'}>${round.index + 1 === ROUND_LENGTH ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>
    </section>
  </section>`;
  worksheet.querySelectorAll('[data-answer]').forEach(button => button.onclick = () => {
    const chosen = Number(button.dataset.answer);
    if (chosen !== q.correct) q.error = true;
    q.conceptDone = true;
    q.chosen = chosen;
    updateExercise();
    $('#answer').focus();
  });
  $('#answer-form').onsubmit = event => {
    event.preventDefault();
    if (q.solved) return;
    q.input = $('#answer').value;
    const value = parseDutchNumber(q.input);
    const tolerance = Math.max(0.5 * 10 ** -q.digits + 1e-10, Math.abs(q.answer) * 0.0075);
    q.solved = value !== null && (assessCalculation(value, q.answer, { relativeTolerance: 0.0075 }).correct
      || Math.abs(value - q.answer) <= tolerance);
    if (q.solved) {
      if (!q.error) round.good++;
      round.result.push([q.prompt, !q.error]);
      q.feedback = ['good', `Goed! ${q.explain} Uitkomst: ${fmt(q.answer, q.digits)} ${q.unit}.`];
      updateViews();
      draw();
    } else {
      if (value !== null) q.error = true;
      q.feedback = ['bad', value === null ? 'Vul een getal in, bijvoorbeeld 2,5.' : `Controleer je berekening. ${q.hint}`];
    }
    updateExercise();
    (q.solved ? $('#next-question') : $('#answer')).focus();
  };
  if ($('#hint')) $('#hint').onclick = () => {
    q.hintOpen = true;
    $('#calc-hint').hidden = false;
  };
  $('#next-question').onclick = () => {
    if (q.error) {
      round.help = Math.max(0, round.help - 1);
      round.streak = 0;
    } else if (++round.streak >= (round.help === 0 ? 2 : 3)) {
      round.help = Math.min(2, round.help + 1);
      round.streak = 0;
    }
    round.index++;
    if (round.index === ROUND_LENGTH) {
      round.done = true;
      progress[round.id] = { best: Math.max(progress[round.id]?.best ?? 0, round.good) };
      try { localStorage.setItem(progressKey, JSON.stringify(progress)); } catch { /* Storage is optional. */ }
    } else newQuestion();
    render();
    $('#vraag-titel').focus();
  };
  $('#stop').onclick = stopRound;
  $('#answer').oninput = () => { q.input = $('#answer').value; };
  updateExercise();
}

function updateExercise() {
  const round = questionRound;
  const q = round.current;
  $('#score').textContent = `${round.good} foutloos`;
  if (q.conceptDone) {
    const correct = q.chosen === q.correct;
    $('#concept-feedback').className = 'fb ' + (correct ? 'good' : 'bad');
    $('#concept-feedback').textContent = correct ? `Goed. ${q.conceptFeedback}`
      : `Het juiste antwoord is ${q.options[q.correct]}. ${q.conceptFeedback}`;
    $('#werkblad').querySelectorAll('[data-answer]').forEach(button => {
      button.disabled = true;
      if (Number(button.dataset.answer) === q.correct) button.classList.add('ok');
      if (!correct && Number(button.dataset.answer) === q.chosen) button.classList.add('no');
    });
    $('#calculation').hidden = false;
  }
  $('#answer').value = q.input ?? '';
  $('#answer').disabled = q.solved;
  $('#answer').setAttribute('aria-invalid', String(q.feedback?.[0] === 'bad'));
  $('#answer-form button').disabled = q.solved;
  $('#next-question').hidden = !q.solved;
  if (q.feedback) {
    $('#numeric-feedback').className = 'fb ' + q.feedback[0];
    $('#numeric-feedback').textContent = q.feedback[1];
  }
}

function newQuestion() {
  const round = questionRound;
  round.current = { ...makeQuestion(round.id, round.index, round.variant), solved: false, error: false };
}
function stopRound() {
  questionRound = null;
  render();
  $('[data-start]')?.focus();
}

function render() {
  $('#module').value = id;
  $('#prev-module').disabled = id === ids[0];
  $('#next-module').disabled = id === ids.at(-1);
  document.querySelectorAll('[data-tab]').forEach(button => {
    const active = button.dataset.tab === tab;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  const worksheet = $('#werkblad');
  worksheet.setAttribute('aria-labelledby', 'tab-' + tab);
  worksheet.oninput = null;
  worksheet.onkeydown = null;
  $('#score').hidden = !(tab === 'oefen' && questionRound && !questionRound.done);
  const m = modules[id];
  $('#teacher-body').innerHTML = `<h3>${m.title}</h3><p>${m.limits}</p>
    <p>De doorsnede is schematisch. Bewegende streepjes geven richting en activiteit aan. Het zijn geen aantallen deeltjes of metingen van stroomsnelheid.</p>
    <p>Vmbo leest meters af en verklaart richting en eenheden. Mbo rekent aan vermogen en rendement.
    Hbo verdiept zich in werkpunten, modelaannames en energiebalansen.</p>
    <ul>${m.sources.map(([title, url]) => `<li><a href="${url}">${title}</a></li>`).join('')}</ul>`;
  if (tab === 'vrij') renderFree();
  else if (tab === 'uitleg') renderLesson();
  else renderExercise();
  updateViews();
  draw();
}

$('#module').innerHTML = ids.map(key => `<option value="${key}">${modules[key].title}</option>`).join('');
function changeModule(nextId) {
  if (tab === 'oefen' && questionRound?.id !== nextId) questionRound = null;
  go(nextId, tab);
}
$('#to-settings').onclick = () => $('#werkblad').focus();
$('#module').onchange = event => changeModule(event.target.value);
$('#prev-module').onclick = () => changeModule(ids[ids.indexOf(id) - 1]);
$('#next-module').onclick = () => changeModule(ids[ids.indexOf(id) + 1]);
$('.tabs').onclick = event => {
  const next = event.target.dataset.tab;
  if (next) go(next === 'oefen' && questionRound ? questionRound.id : id, next);
};
$('.tabs').onkeydown = event => {
  const key = event.key;
  const options = { ArrowRight: (tabs.indexOf(tab) + 1) % tabs.length,
    ArrowLeft: (tabs.indexOf(tab) + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
  if (!Object.hasOwn(options, key)) return;
  event.preventDefault();
  const next = tabs[options[key]];
  go(next === 'oefen' && questionRound ? questionRound.id : id, next, `#tab-${next}`);
};
$('#views').onclick = event => {
  const view = event.target.dataset.view;
  if (!view) return;
  views[id] = view;
  $('#views').querySelectorAll('[data-view]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.view === view)));
  draw();
};
function restoreRoute() {
  stopPlayback();
  ({ id, tab } = route());
  if (tab === 'oefen' && questionRound?.id !== id) questionRound = null;
  render();
}
addEventListener('popstate', restoreRoute);
addEventListener('hashchange', restoreRoute);
reduced.addEventListener('change', () => {
  stopPlayback();
  if ($('#day-play')) $('#day-play').hidden = reduced.matches;
  if ($('#lesson-play')) $('#lesson-play').hidden = reduced.matches;
});
const viewObserver = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  $('#stage').classList.toggle('out-of-view', !visible);
});
viewObserver.observe($('#stage'));
document.addEventListener('visibilitychange', () => {
  $('#stage').classList.toggle('page-hidden', document.hidden);
});
clock.restart = () => {
  if (tab === 'vrij' && id === 'energiesysteem') {
    stopPlayback();
    free[id].hour = 0;
    syncInputs();
  }
  draw();
};
restoreRoute();
