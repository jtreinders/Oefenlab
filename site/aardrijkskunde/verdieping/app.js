import * as model from './model.js';
import { defaults, proeven } from './inhoud.js';
import { maakBeeld } from './beeld.js';
import { makePyramid } from '../bevolkingslab/charts.js';
import { LABELS } from '../bevolkingslab/model.js';
import { stedelijkeAandelen } from './stedelijke-aandelen.js';

const $ = id => document.getElementById(id);
const fmt = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 }).format;
const percent = n => `${fmt(n)}%`;
const withUnit = (n, unit) => `${fmt(n)} ${unit}`;
const keys = Object.keys(proeven);
const modes = ['practice', 'free', 'explain'];
const query = new URLSearchParams(location.search);
const has = (object, key) => Object.hasOwn(object, key);
const opslag = 'aardrijkskunde-onderzoeken-v1';
let saved;
try { saved = JSON.parse(localStorage.getItem(opslag)); } catch {}
const states = Object.fromEntries(keys.map(key => {
  const values = defaults(proeven[key]);
  for (const control of proeven[key].controls) {
    const value = saved?.[key]?.values?.[control.key];
    if (control.options ? has(control.options, value)
      : Number.isFinite(value) && value >= control.min && value <= control.max) {
      values[control.key] = value;
    }
  }
  const scores = saved?.[key]?.best;
  return [key, { values, preset: '', step: 0, practice: null,
    best: Number.isInteger(scores) && scores >= 0 && scores <= 6 ? scores : 0 }];
}));
let key = has(proeven, query.get('proef')) ? query.get('proef') : 'rivier';
let mode = modes.find(id => ({ practice: 'oefenen', explain: 'uitleg', free: 'vrij' })[id] === query.get('werkvorm')) || 'free';
let autoplay = null;
let paused = false;
let pyramid;
let selectedAge = 0;
let tradeStage = 'winning';
const view = maakBeeld($('scene'));

const viewInfo = {
  transitie: ['Tijdlijnen van het geboortecijfer, sterftecijfer en inwonertal. Onder de cijfers staat de leeftijdspiramide.', r => [
    ['Inwoners', fmt(r.now.total)], ['Geboorte per 1.000', fmt(r.now.birthRate)], ['Sterfte per 1.000', fmt(r.now.deathRate)],
    ['Jonger dan 20', percent(r.now.young)], ['65 jaar en ouder', percent(r.now.old)], ['Kindertal', fmt(r.now.fertility)]
  ]],
  migratie: ['Kaart van een fictieve regio. De pijlen tonen verhuizing tussen dorp en stad en pendel tussen stadsrand en kern.', r => [
    ['Dorp', fmt(r.dorp)], ['Kernstad', fmt(r.stad)], ['Stadsrand', fmt(r.rand)], ['Stedelijk aandeel', percent(r.urban)],
    ['Naar de stad dit jaar', fmt(r.heen)], ['Naar het dorp dit jaar', fmt(r.terug)], ['Nieuwe ruimte stadsrand', withUnit(r.ruimte, 'ha')],
    ['Pendel naar kern', fmt(r.pendel)]
  ]],
  weer: ['Doorsnede bij de waarnemer. De inzet toont hoge of lage druk op het noordelijk halfrond.', r => [
    ['Dauwpunt', withUnit(r.dew, '°C')], ['Condensatiehoogte (indicatie)', withUnit(Math.round(r.cloudBase), 'm')],
    ['Stijging luchtpakket (schema)', withUnit(Math.round(r.airLift), 'm')], ['Wolken', r.cloud ? 'Vorming bij het front' : 'Geen vorming door stijging'],
    ['Neerslagtype', r.rain], ['Druk bij de kern', r.wind === 0 ? 'Geen drukverschil' : r.low ? 'Laag' : 'Hoog']
  ]],
  klimaat: ['Tijdlijnen van temperatuurverandering en het mondiale zeeniveau. Onder de cijfers staat de stralingsbalans.', r => [
    ['CO₂', withUnit(r.now.co2, 'ppm')], ['Temperatuurverandering', withUnit(r.now.temp, '°C')], ['Forcering', withUnit(r.now.forcing, 'W/m²')],
    ['Netto straling', withUnit(r.now.imbalance, 'W/m²')], ['Uitzetting oceaan', withUnit(r.now.thermal, 'mm')],
    ['Bijdrage landijs', withUnit(r.now.ice, 'mm')], ['Totale zeespiegelbijdrage', withUnit(r.now.thermal + r.now.ice, 'mm')]
  ]],
  rivier: ['Bovenaanzicht van het gekozen rivierdeel. De bewegende punten tonen de stroomrichting van het water.', r => [
    ['Rivierdeel', r.name], ['Stroomvermogen per bodemoppervlak', withUnit(r.power, 'W/m²')], ['Transportcapaciteit', withUnit(r.capacity, 'index')],
    ['Meegevoerd sediment', withUnit(r.carried, 'index')], ['Afzetting', withUnit(r.deposited, 'index')],
    ['Mogelijke beddingserosie', withUnit(r.erosion, 'index')], ['Uiterwaarden', r.flood ? 'Overstroomd in deze proef' : 'Geen overstroming in dit beeld']
  ]],
  kust: ['Bovenaanzicht van kust, golven, strand en duin. De blauwe pijl geeft de richting van het zandtransport aan.', r => [
    ['Langstransport', r.transport ? `${withUnit(Math.abs(r.transport), 'm³')}, ${r.transport > 0 ? 'naar oost' : 'naar west'}` : '0 m³'],
    ['Zand westelijk strand', withUnit(r.west, 'm³')], ['Zand oostelijk strand', withUnit(r.east, 'm³')],
    ['Toegevoegd met suppletie', withUnit(r.supply, 'm³')], ['Opgenomen door duin', withUnit(r.dune, 'm³')]
  ]],
  gletsjer: ['Daldoorsnede met gletsjertong, evenwichtslijn en morene. De pijl toont waarheen het ijs beweegt.', r => [
    ['Accumulerende sneeuw', withUnit(r.acc, 'm w.e./jaar')], ['Ablatie', withUnit(r.ablation, 'm w.e./jaar')],
    ['Massabalans', withUnit(r.balance, 'm w.e./jaar')], ['Evenwichtslijn (schema)', withUnit(r.equilibrium, 'm')],
    ['Tonglengte', withUnit(r.length, 'model-km')], ['IJsvolume', withUnit(r.volume, 'index')],
    ['IJsbeweging', withUnit(r.flow, 'index')], ['Erosie onder het ijs', withUnit(r.erosion, 'index')]
  ]],
  bodem: ['Doorsnede van vier bodemlagen. Pijlen tonen afstroming, infiltratie en drainage. De resultaten samen vormen de waterbalans van de bui.', r => [
    ['Afstroming', withUnit(r.runoff, 'mm')], ['Infiltratie', withUnit(r.infiltrated, 'mm')], ['Extra opgeslagen', withUnit(r.stored, 'mm')],
    ['Drainage uit de laag', withUnit(r.drainage, 'mm')], ['Bodemwater na de bui', withUnit(r.final, 'mm')],
    ['Opslagcapaciteit', withUnit(r.capacity, 'mm')], ['Erosierisico', withUnit(r.erosion, 'index')],
    ['Vruchtbaarheid (indicatie)', withUnit(r.vruchtbaarheid, 'index')]
  ]],
  handel: ['Wereldkaart met voorbeeldlocaties voor winning, verwerking en gebruik. Dikkere pijlen geven grotere stromen in het scenario.', r => [
    ['Vraag', '100 eenheden'], ['Grootste leverancier levert', withUnit(r.delivered, 'eenheden')],
    ['Andere leverancier levert', withUnit(r.fromAlt, 'eenheden')], ['Lokaal hergebruik', withUnit(r.secondary, 'eenheden')],
    ['Totale aanvoer', withUnit(r.arriving, 'eenheden')], ['Tekort', withUnit(r.shortage, 'eenheden')],
    ['Voorbeeldafstand zeereis', withUnit(r.distance, 'km')], ['Transportwerk op zeeroute', withUnit(r.oceanUnits, 'eenheid·km')]
  ]]
};
const tableInfo = {
  transitie: [['Inwoners', r => r.total], ['Geboorte ‰', r => r.birthRate], ['Sterfte ‰', r => r.deathRate], ['65+ (%)', r => r.old]],
  migratie: [['Dorp', r => r.dorp], ['Kern', r => r.stad], ['Rand', r => r.rand]],
  klimaat: [['°C extra', r => r.temp], ['Netto W/m²', r => r.imbalance], ['Zee (mm)', r => r.thermal + r.ice]],
  gletsjer: [['Tong (model-km)', r => r.length], ['Volume (index)', r => r.volume]]
};
const photoCaptions = [
  'Meanders en uiterwaarden in een laaglandrivier.', 'Strand en duinen langs een zandige kust.',
  'Een gletsjertong in een hooggebergte.', 'Een blootgelegd bodemprofiel langs een akker.',
  'Stadsuitbreiding rond een bestaande kern.', 'Een regenfront boven een laag kustlandschap.'
];

function save() {
  const data = Object.fromEntries(keys.map(id => [id, { values: states[id].values, best: states[id].best }]));
  try { localStorage.setItem(opslag, JSON.stringify(data)); } catch {}
}

function updateUrl() {
  query.set('proef', key);
  query.set('werkvorm', { practice: 'oefenen', free: 'vrij', explain: 'uitleg' }[mode]);
  history.replaceState(null, '', `?${query}${location.hash}`);
}

function inputForView() {
  const proef = proeven[key];
  const state = states[key];
  if (mode === 'explain') return { ...defaults(proef), ...proef.steps[state.step].settings };
  if (mode === 'practice') {
    const index = state.practice?.index ?? 0;
    return { ...defaults(proef), ...proef.steps[Math.min(2, Math.floor(index / 2))].settings };
  }
  return state.values;
}

function renderTable(input, result) {
  const spec = tableInfo[key];
  $('data-details').hidden = !spec;
  if (!spec || !$('data-details').open) return;
  const last = result.reeks.length - 1;
  const step = last > 25 ? 10 : 2;
  const visible = result.reeks.map((_, i) => i).filter(i => i === last || i === input.jaar || i % step === 0);
  $('data-table').innerHTML = `<table><thead><tr><th scope="col">Jaar</th>${spec.map(([label]) => `<th scope="col">${label}</th>`).join('')}</tr></thead><tbody>${visible.map(i =>
    `<tr><th scope="row">${i}</th>${spec.map(([, get]) => `<td>${fmt(get(result.reeks[i]))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function renderPyramid(result) {
  const extra = $('extra-view');
  if (!extra.querySelector('#age-select')) {
    extra.innerHTML = `<section class="ancillary">
      <h3>Leeftijdspiramide</h3>
      <div class="pyramid-legend"><span><i class="key men"></i>Mannen</span><span><i class="key women"></i>Vrouwen</span></div>
      <div id="pyramid"></div><label>Leeftijdsgroep
      <select id="age-select">${LABELS.map((label, index) => `<option value="${index}">${label} jaar</option>`).join('')}</select>
      </label><p id="age-value"></p></section>`;
    pyramid = makePyramid($('pyramid'), age => {
      selectedAge = age;
      renderPicture();
    });
    $('age-select').addEventListener('change', event => {
      selectedAge = Number(event.target.value);
      renderPicture();
    });
  }
  pyramid.render(result.now, null, 'count', result.reeks, selectedAge, false);
  $('age-select').value = selectedAge;
  const [men, women] = result.now.bands[selectedAge];
  $('age-value').textContent = `${LABELS[selectedAge]} jaar · ${fmt(men)} mannen en ${fmt(women)} vrouwen`;
}

function renderTrade(r) {
  const extra = $('extra-view');
  if (!extra.querySelector('#chain-info')) {
    extra.innerHTML = `<section class="ancillary"><h3>Onderzoek de keten</h3><div class="research-actions" role="group" aria-label="Knooppunt in de keten">${[
      ['winning', 'Winning'], ['verwerking', 'Verwerking'], ['gebruik', 'Gebruik']
    ].map(([id, label]) => `<button class="ol-btn ol-btn-ghost" type="button" data-stage="${id}">${label}</button>`).join('')}</div>
    <p id="chain-info" aria-live="polite"></p></section>`;
    extra.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      tradeStage = button.dataset.stage;
      renderPicture();
    }));
  }
  const descriptions = {
    winning: `${r.chain.mine[0]} en ${r.chain.alt[0]} zijn voorbeelden van productielanden. Samen leveren ze in deze proef ${fmt(r.delivered + r.fromAlt)} primaire eenheden.`,
    verwerking: `In dit voorbeeld gaat de primaire grondstof naar ${r.chain.refinery[0]} voor verwerking. De keten heeft hier één verwerkingsknooppunt.`,
    gebruik: `Voorbeeldtoepassing in ${r.chain.market[0]}: ${r.chain.product}. Lokaal hergebruik dekt ${fmt(r.secondary)} van 100 gevraagde eenheden.`
  };
  extra.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stage === tradeStage)));
  $('chain-info').textContent = descriptions[tradeStage];
}

function renderCities() {
  const extra = $('extra-view');
  if (extra.querySelector('#cities-year')) return;
  const { countries, years, revision } = stedelijkeAandelen;
  extra.innerHTML = `<details class="ancillary research-table">
    <summary>Vergelijk met cijfers van de Wereldbank</summary>
    <p>Aandeel inwoners in stedelijk gebied volgens de nationale definitie. De definities verschillen per land. Deze reeksen verklaren op zichzelf geen verhuizingen.</p>
    <label>Bronjaar <select id="cities-year">${years.map(y => `<option value="${y}">${y}</option>`).join('')}</select></label>
    <dl id="cities-data" class="research-metrics"></dl>
    <p><a href="https://data.worldbank.org/indicator/SP.URB.TOTL.IN.ZS">Wereldbank · Urban population (% of total population)</a> · Bronversie ${revision}.</p>
  </details>`;
  const year = $('cities-year');
  year.value = years.at(-1);
  function show() {
    $('cities-data').innerHTML = countries.map(({ name, values }) =>
      `<div><dt>${name}</dt><dd>${percent(values[year.value])}<meter aria-label="Stedelijk aandeel ${name}" min="0" max="100" value="${values[year.value]}"></meter></dd></div>`).join('');
  }
  year.addEventListener('change', show);
  show();
}

function renderEnergy({ now }) {
  const scale = 245;
  const energy = [
    ['Opgenomen zonnestraling', now.absorbed],
    ['Uitgaande warmtestraling', now.outgoing]
  ];
  $('extra-view').innerHTML = `<section class="ancillary energy" aria-label="Stralingsbalans">
    <h3>Stralingsbalans in modeljaar ${now.year}</h3>
    ${energy.map(([label, amount]) => `<div><span>${label}</span><strong>${withUnit(amount, 'W/m²')}</strong>
      <meter aria-label="${label}" min="0" max="${scale}" value="${amount}">${amount}</meter></div>`).join('')}
    <p>Opgenomen min uitgaand: <strong>${withUnit(now.imbalance, 'W/m²')}</strong>. Bij een positief saldo houdt het aardesysteem netto energie vast.</p>
  </section>`;
}

function renderPicture() {
  const input = inputForView();
  const result = model[key](input);
  const [caption, metrics] = viewInfo[key];
  $('view-caption').textContent = caption;
  $('metrics').innerHTML = metrics(result).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  $('pause').hidden = key === 'transitie' || key === 'klimaat';
  $('extra-view').hidden = !['transitie', 'handel', 'klimaat', 'migratie'].includes(key);
  if (key === 'transitie') renderPyramid(result);
  else if (key === 'handel') renderTrade(result);
  else if (key === 'klimaat') renderEnergy(result);
  else if (key === 'migratie') renderCities();
  renderTable(input, result);
  view.show(key, result, input);
}

function controls() {
  const proef = proeven[key];
  const state = states[key];
  $('preset').innerHTML = '<option value="">Eigen instellingen</option>' +
    proef.presets.map(([label], i) => `<option value="${i}">${label}</option>`).join('');
  $('preset').value = state.preset;
  $('controls').innerHTML = proef.controls.map(({ key: name, label, options, min, max, step, unit }) => {
    const value = state.values[name];
    const id = `control-${name}`;
    return `<div class="research-control"><label for="${id}">${label}</label>${options
      ? `<select id="${id}">${Object.entries(options).map(([key, title]) =>
        `<option value="${key}"${key === value ? ' selected' : ''}>${title}</option>`).join('')}</select>`
      : `<output for="${id}">${withUnit(value, unit).trim()}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">`}</div>`;
  }).join('');
  for (const control of proef.controls) {
    const element = $(`control-${control.key}`);
    element.addEventListener('input', () => {
      state.values[control.key] = control.options ? element.value : element.valueAsNumber;
      state.preset = '';
      $('preset').value = '';
      if (!control.options) element.previousElementSibling.textContent = withUnit(element.valueAsNumber, control.unit).trim();
      renderPicture();
      save();
    });
  }
}

function stopSteps() {
  clearInterval(autoplay);
  autoplay = null;
  $('play-steps').textContent = 'Speel alles af';
}

function renderSteps() {
  const { steps } = proeven[key];
  const state = states[key];
  const step = steps[state.step];
  $('steps').innerHTML = `<div class="research-steps research-actions" role="group" aria-label="Uitlegstappen">${steps.map(({ title }, i) =>
    `<button class="ol-btn ol-btn-ghost" type="button" data-step="${i}" aria-label="Stap ${i + 1}: ${title}"${state.step === i ? ' aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
    <h3>${step.title}</h3><p>${step.text}</p>`;
  $('steps').querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    stopSteps();
    setStep(Number(button.dataset.step));
    $('steps').querySelector('[aria-current]').focus();
  }));
  $('prev-step').disabled = state.step === 0;
  $('next-step').disabled = state.step === steps.length - 1;
}

function setStep(step) {
  states[key].step = step;
  renderSteps();
  renderPicture();
}

function nextExercise(practice) {
  practice.index++;
  practice.attempts = 0;
  practice.hint = false;
  practice.correct = false;
  practice.answer = '';
  practice.feedback = '';
}

function renderPractice(focus) {
  const state = states[key];
  const practice = state.practice;
  const panel = $('practice');
  if (!practice || practice.index === 6) {
    const end = practice?.index === 6;
    panel.innerHTML = `<h3 tabindex="-1">${end ? 'Ronde afgerond' : 'Oefenleerpad'}</h3>
      <p>${end ? `${practice.score} van 6 in één keer goed zonder hint. ${practice.score >= 5 ? 'Beheerst.' : 'Bij 5 van 6 heb je deze proef onder de knie.'}`
        : 'Begin met begrippen en pas daarna toe wat je op de kaart of in het model ziet. Na een fout krijg je meer hulp.'}</p>
      ${state.best ? `<p>Beste ronde: ${state.best} van 6.</p>` : ''}
      <button class="ol-btn" type="button" id="start-round">${end ? 'Nieuwe ronde' : 'Start ronde'}</button>`;
    $('start-round').addEventListener('click', () => {
      state.practice = { index: -1, score: 0, round: (practice?.round ?? -1) + 1, help: 2 };
      nextExercise(state.practice);
      renderPractice(true);
      renderPicture();
    });
  } else {
    const questionIndex = Math.floor(practice.index / 2) * 2 + (practice.round + practice.index) % 2;
    const question = proeven[key].questions[questionIndex];
    const options = [['a', question.correct], ['b', question.wrong]];
    if ((practice.round + questionIndex * 3 + keys.indexOf(key)) % 4 < 2) options.reverse();
    panel.innerHTML = `<h3 tabindex="-1">Vraag ${practice.index + 1} van 6</h3>
      <p>Hulp: ${['weinig', 'gemiddeld', 'veel'][practice.help]}</p>
      <form><fieldset${practice.correct ? ' disabled' : ''}><legend>${question.ask}</legend>
      ${options.map(([value, answer]) => `<label class="research-option"><input type="radio" name="answer" value="${value}"${practice.answer === value ? ' checked' : ''}>${answer}</label>`).join('')}
      </fieldset><div class="research-actions">
      <button class="ol-btn" type="submit"${practice.correct ? ' disabled' : ''}>Controleer</button>
      <button class="ol-btn ol-btn-ghost" id="exercise-hint" type="button"${practice.correct || practice.hint ? ' disabled' : ''}>Hint</button>
      <button class="ol-btn ol-btn-ghost" id="exercise-next" type="button"${practice.correct ? '' : ' disabled'}>${practice.index === 5 ? 'Resultaat' : 'Volgende'}</button>
      </div></form>
      <p class="research-feedback" id="exercise-feedback" role="status"${practice.feedback ? '' : ' hidden'}></p>
      <button class="ol-btn ol-btn-ghost" id="stop-round" type="button">Stoppen</button>`;
    const form = panel.querySelector('form');
    const feedback = $('exercise-feedback');
    function showFeedback() {
      feedback.textContent = practice.feedback;
      feedback.dataset.result = practice.correct ? 'good' : practice.attempts ? 'bad' : 'help';
      feedback.hidden = !practice.feedback;
    }
    showFeedback();
    form.addEventListener('change', event => { practice.answer = event.target.value; });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (practice.correct) return;
      if (!practice.answer) {
        practice.feedback = 'Kies eerst een antwoord.';
      } else if (practice.answer === 'a') {
        practice.correct = true;
        if (!practice.hint && practice.attempts === 0) practice.score++;
        practice.help = Math.max(0, practice.help - 1);
        practice.feedback = `✓ Goed. ${question.feedback}`;
        renderPractice();
        $('exercise-next').focus();
        return;
      } else {
        practice.attempts++;
        practice.help = Math.min(2, practice.help + 1);
        practice.feedback = `✗ Probeer het nog eens.${practice.help === 2 ? ` ${question.hint}` : ''}`;
      }
      showFeedback();
    });
    $('exercise-hint').addEventListener('click', () => {
      practice.hint = true;
      practice.feedback = `Hint. ${question.hint}`;
      $('exercise-hint').disabled = true;
      showFeedback();
      form.querySelector('input').focus();
    });
    $('exercise-next').addEventListener('click', () => {
      nextExercise(practice);
      if (practice.index === 6) {
        state.best = Math.max(state.best, practice.score);
        save();
      }
      renderPractice(true);
      renderPicture();
    });
    $('stop-round').addEventListener('click', () => {
      state.practice = null;
      renderPractice(true);
      renderPicture();
    });
  }
  if (focus) panel.querySelector('h3').focus();
}

function renderMode() {
  for (const id of modes) {
    const active = id === mode;
    const button = $(`tab-${id}`);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    $(id).hidden = !active;
  }
  if (mode === 'practice') renderPractice();
  if (mode === 'explain') renderSteps();
  renderPicture();
}

function mount() {
  const proef = proeven[key];
  $('topic-select').value = key;
  $('subject').textContent = `${proef.group} · ${proef.level}`;
  $('topic').textContent = proef.title;
  $('intro').textContent = proef.intro;
  $('limits').textContent = proef.limits;
  const sources = [...proef.sources];
  if (key === 'handel') sources.push(['USGS · Koper', model.KETENS.koper.sources], ['USGS · Kobalt', model.KETENS.kobalt.sources], ['USGS · Lithium', model.KETENS.lithium.sources]);
  $('sources').innerHTML = sources.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('');
  $('related').innerHTML = proef.links.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('');
  $('landscape').hidden = proef.photo === undefined;
  if (proef.photo !== undefined) {
    $('landscape').style.setProperty('--tile-x', `${-100 * (proef.photo % 2)}%`);
    $('landscape').style.setProperty('--tile-y', `${-100 * Math.floor(proef.photo / 2)}%`);
    $('landscape-caption').textContent = photoCaptions[proef.photo];
  }
  $('extra-view').replaceChildren();
  $('data-details').open = false;
  controls();
  renderMode();
}

$('topic-select').innerHTML = [...new Set(keys.map(id => proeven[id].group))].map(group => `<optgroup label="${group}">${keys
  .filter(id => proeven[id].group === group).map(id => `<option value="${id}">${proeven[id].title}</option>`).join('')}</optgroup>`).join('');
$('topic-select').addEventListener('change', event => {
  stopSteps();
  key = event.target.value;
  updateUrl();
  mount();
});
for (const id of modes) {
  const button = $(`tab-${id}`);
  const select = next => {
    stopSteps();
    mode = next;
    updateUrl();
    renderMode();
  };
  button.addEventListener('click', () => select(id));
  button.addEventListener('keydown', event => {
    const next = { ArrowLeft: (modes.indexOf(id) + 2) % 3, ArrowRight: (modes.indexOf(id) + 1) % 3,
      Home: 0, End: 2 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(modes[next]);
    $(`tab-${modes[next]}`).focus();
  });
}

$('preset').addEventListener('change', event => {
  const selected = event.target.value;
  if (selected === '') return;
  const state = states[key];
  state.values = { ...defaults(proeven[key]), ...proeven[key].presets[Number(selected)][1] };
  state.preset = selected;
  controls();
  renderPicture();
  save();
});
$('reset').addEventListener('click', () => {
  Object.assign(states[key], { values: defaults(proeven[key]), preset: '' });
  controls();
  renderPicture();
  save();
});
$('prev-step').addEventListener('click', () => {
  stopSteps();
  setStep(Math.max(0, states[key].step - 1));
});
$('next-step').addEventListener('click', () => {
  stopSteps();
  setStep(Math.min(2, states[key].step + 1));
});
$('play-steps').addEventListener('click', () => {
  if (autoplay !== null) {
    stopSteps();
    return;
  }
  setStep(0);
  $('play-steps').textContent = 'Pauzeer uitleg';
  autoplay = setInterval(() => {
    if (states[key].step >= 2) stopSteps();
    else setStep(states[key].step + 1);
  }, 6500);
});
$('pause').addEventListener('click', () => {
  paused = !paused;
  view.pause(paused);
  $('pause').textContent = paused ? 'Hervat beeld' : 'Pauzeer beeld';
  $('pause').setAttribute('aria-pressed', String(paused));
});
$('data-details').addEventListener('toggle', () => {
  if (!$('data-details').open || !tableInfo[key]) return;
  const input = inputForView();
  renderTable(input, model[key](input));
});

mount();
