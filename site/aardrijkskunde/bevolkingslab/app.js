import { START, END, SCENARIOS, PARAMETERS, AGES, LABELS, initialPopulation, simulate,
  percent, fertilityProfile, mortality, immigrationProfile, emigrationProfile } from './model.js';
import { number } from './questions.js';
import { LESSONS } from './lessons.js';
import { makePyramid, lineChart } from './charts.js';
import { createPractice } from './practice.js';
import { HULP } from './uitleghulp.js';

const { UitlegHulp } = window;
const $ = selector => document.querySelector(selector);
const options = entries => entries.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
const years = Array.from({ length: END - START + 1 }, (_, index) => START + index);
const zero = { fertility: 0, immigration: 0, emigration: 0, mortality: 0 };
const totalLine = { read: state => state.total, color: '#355c81' };
const ageNames = ['0–19 jaar', '20–64 jaar', '65 jaar en ouder'];
const ageColors = ['#39768c', '#7a5a12', '#94627a'];
const ageDashes = ['', '5 3', '2 3'];
const comparisonLine = { color: '#7a5a12', dash: '5 3', read: state => comparison.series[state.year - START].total };
const lineKey = (color, dash = '') => `<svg class="chart-key" viewBox="0 0 20 8" aria-hidden="true">
  <line x1="0" x2="20" y1="4" y2="4" stroke="${color}" stroke-width="2.6" stroke-dasharray="${dash}"/></svg>`;
const flowDefinitions = [
  ['Geboorten', '#286c6e', state => state.flows?.births],
  ['Sterfgevallen', '#955570', state => state.flows ? -state.flows.deaths : undefined, '5 3'],
  ['Immigratie', '#39598e', state => state.flows?.immigration, '3 3'],
  ['Emigratie', '#8a5a12', state => state.flows ? -state.flows.emigration : undefined, '7 3'],
  ['Natuurlijke groei', '#2e6252', state => state.natural, '2 3'],
  ['Migratiesaldo', '#573c78', state => state.netMigration, '7 3 2 3']
];
const clock = window.OefenlabAnimatie;
if (typeof clock?.clear !== 'function' || typeof clock?.timeout !== 'function') {
  throw new Error('De animatieklok ontbreekt.');
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let mode = 'free';
let scenario = SCENARIOS[0];
let settings = { ...scenario.settings };
let year = START;
let band = 0;
let cohort = null;
let simulation;
let comparison = null;
let timer = null;
let playing = false;
let started = false;
let lesson = 0;
let lessonRun = null;
let allLessons = false;
let practiceVisual = null;
const pyramid = makePyramid($('#pyramid'), (index, clicked) => {
  if (mode === 'free') {
    inspect(index);
    if (clicked) announce($('#age-detail').textContent);
  }
});

$('#age-band').innerHTML = options(LABELS.map((label, index) => [index, label]));
$('#scenario').innerHTML = options(SCENARIOS.map(({ id, name }) => [id, name]));
$('#year-compare').insertAdjacentHTML('beforeend', options(years.map(value => [value, value])));
$('#compare').innerHTML = options([
  ['', 'Geen vergelijking'], ['same', 'Begininstellingen van dit scenario'],
  ['no-immigration', 'Zonder immigratie, overige instellingen gelijk'],
  ['low-fertility', 'Lage vruchtbaarheid, overige instellingen gelijk'],
  ['low-mortality', 'Lagere sterftekansen, overige instellingen gelijk'],
  ['no-emigration', 'Zonder emigratie, overige instellingen gelijk'],
  ...SCENARIOS.map(({ id, name }) => [id, name])
]);

const parameterHelp = {
  fertility: 'Het gemiddeld kindertal bepaalt het aantal geboorten bij vrouwen van 15–49 jaar.',
  mortality: 'Bij 1× gelden de basissterftekansen. Bij 0,5× zijn ze half zo groot.',
  immigration: 'Instroom, vooral van jongvolwassenen. De leeftijd bij aankomst telt op de volgende peildatum.',
  emigration: 'Gewenst vertrek. Het werkelijke vertrek is begrensd door het aantal inwoners per leeftijd.'
};
$('#settings').innerHTML = Object.entries(PARAMETERS).map(([name, p]) => `
  <div class="settings-row">
    <div class="panel-heading"><label for="${name}">${p.label}</label><output id="${name}-value" for="${name}"></output></div>
    <input type="range" id="${name}" min="${p.min}" max="${p.max}" step="${p.step}" aria-describedby="${name}-help">
    <p class="small" id="${name}-help">${parameterHelp[name]}</p>
  </div>`).join('');

function announce(text) { $('#announce').textContent = text; }
const activeState = () => simulation[year - START];
const formatted = (value, unit) => unit === 'share' ? `${number(value)}%` : number(value);
const signed = value => value > 0 ? `+${number(value)}` : number(value);
const profileFormat = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 });

function renderProfiles() {
  const pct = value => `${profileFormat.format(value * 100)}%`;
  $('#profiles').innerHTML = `<p class="small">Vruchtbaarheid: gemiddeld aantal geboorten per 100 vrouwen van deze leeftijd per jaar.
    Sterfte: jaarlijkse kans per leeftijd. Migratie: aandeel van de ingestelde stroom per leeftijd.</p>
    <p class="small">Van de geplande instroom is 52% man. Bij gepland vertrek is dat 51%. De verdeling naar leeftijd is per geslacht gelijk.</p>
    <table><thead><tr><th scope="col">Leeftijd</th><th scope="col">Geboorte</th>
    <th scope="col">Sterfte man</th><th scope="col">Sterfte vrouw</th><th scope="col">In</th><th scope="col">Uit</th></tr></thead>
    <tbody>${[0, 8, 15, 20, 25, 27, 30, 32, 40, 49, 55, 65, 80, 95, 100].map(age => `<tr>
      <th scope="row">${age === 100 ? '100+' : age}</th><td>${pct(fertilityProfile[age] * settings.fertility)}</td>
      <td>${pct(mortality(age, 0, settings.mortality))}</td><td>${pct(mortality(age, 1, settings.mortality))}</td>
      <td>${pct(immigrationProfile[age] + immigrationProfile[age + AGES.length])}</td>
      <td>${pct(emigrationProfile[age] + emigrationProfile[age + AGES.length])}</td>
    </tr>`).join('')}</tbody></table>`;
}

function recalculate() {
  const population = initialPopulation(scenario.shape);
  simulation = simulate(population, settings, cohort?.band, cohort?.year);
  const value = $('#compare').value;
  const alternatives = {
    same: scenario.settings, 'no-immigration': { ...settings, immigration: 0 },
    'low-fertility': { ...settings, fertility: 1 }, 'low-mortality': { ...settings, mortality: 0.5 },
    'no-emigration': { ...settings, emigration: 0 }
  };
  const other = alternatives[value] || SCENARIOS.find(item => item.id === value)?.settings;
  comparison = other ? { series: simulate(population, other), settings: other } : null;
}

function updateSettings() {
  for (const [name, parameter] of Object.entries(PARAMETERS)) {
    const input = $(`#${name}`);
    const numeral = name === 'mortality' ? profileFormat.format(settings[name]) : number(settings[name]);
    input.value = settings[name];
    const value = `${numeral}${name === 'mortality' ? '' : ' '}${parameter.unit}`;
    $(`#${name}-value`).textContent = value;
    input.setAttribute('aria-valuetext', value);
  }
  if ($('.profiles').open) renderProfiles();
}
for (const name of Object.keys(PARAMETERS)) {
  $(`#${name}`).oninput = event => {
    stopFree();
    settings[name] = +event.target.value;
    updateSettings();
    recalculate();
    renderFree(false);
  };
}
$('.profiles').ontoggle = () => { if ($('.profiles').open) renderProfiles(); };

function inspect(index) {
  band = index;
  pyramid.select(band);
  $('#age-band').value = band;
  const state = activeState();
  const [men, women] = state.bands[band];
  const share = $('#pyramid-unit').value === 'share';
  const value = count => share ? `${number(count)} (${number(percent(count, state.total))}%)` : number(count);
  const reference = comparison?.series[year - START]
    || simulation[Number($('#year-compare').value) - START];
  const compared = $('#age-reference');
  compared.hidden = !reference;
  if (reference) {
    const [refMen, refWomen] = reference.bands[band];
    const referenceValue = share ? `${number(percent(refMen + refWomen, reference.total))}%` : number(refMen + refWomen);
    compared.textContent = `${comparison ? 'Vergelijkend scenario' : reference.year} · ${LABELS[band]} jaar: ${referenceValue}${share ? ' van alle inwoners' : ' inwoners'}.`;
  }
  $('#age-detail').innerHTML = `<strong>${LABELS[band]} jaar</strong> · Mannen <b>${value(men)}</b> · Vrouwen <b>${value(women)}</b> · Totaal <b>${value(men + women)}</b>`;
}

function showPyramid(state, { reference = null, unit = 'count', horizon = [state], highlight = null, animate = false,
  referenceLabel = '', trackedLabel = '' } = {}) {
  $('#viewer').hidden = false;
  $('#view-title').textContent = 'Bevolkingspiramide';
  $('#view-year').textContent = state.year;
  $('#pyramid-view').hidden = false;
  $('#unit-label').textContent = unit === 'share' ? '% van alle inwoners' : 'Inwoners';
  pyramid.render(state, reference, unit, horizon, highlight, animate);
  const legend = $('#mark-legend');
  legend.innerHTML = [
    reference ? `<span><i class="key reference"></i>${referenceLabel}</span>` : '',
    trackedLabel ? `<span><i class="key cohort"></i>${trackedLabel}</span>` : ''
  ].join('');
  legend.hidden = !legend.innerHTML;
}

function renderData(state) {
  $('#data-table').innerHTML = `<table><caption>1 januari ${state.year}. Aantal met aandeel van alle inwoners.</caption>
    <thead><tr><th scope="col">Leeftijd</th><th scope="col">Mannen</th><th scope="col">Vrouwen</th><th scope="col">Totaal</th></tr></thead>
    <tbody>${state.bands.map(([men, women], index) => `<tr><th scope="row">${LABELS[index]}</th>${
      [men, women, men + women].map(count => `<td>${number(count)}<br>(${number(percent(count, state.total))}%)</td>`).join('')
    }</tr>`).reverse().join('')}</tbody></table>`;
}

function renderComparison(state, second) {
  const contrast = $('#contrast');
  contrast.hidden = !second;
  if (!second) return;
  const rows = [['Inwoners', state.total, second.total, 'count'],
    ['0–19 jaar', state.shares[0], second.shares[0], 'share'],
    ['65 jaar en ouder', state.shares[2], second.shares[2], 'share']];
  contrast.innerHTML = `<table><caption>Peildatum 1 januari ${state.year}</caption><thead><tr>
    <th scope="col">Kenmerk</th><th scope="col">Jouw scenario</th><th scope="col">Vergelijking</th></tr></thead>
    <tbody>${rows.map(([title, a, b, unit]) => `<tr><th scope="row">${title}</th>
      <td>${formatted(a, unit)}</td><td>${formatted(b, unit)}</td></tr>`).join('')}</tbody></table>
    <p class="small">Vergelijking: ${number(comparison.settings.fertility)} kinderen per vrouw,
    ${profileFormat.format(comparison.settings.mortality)}× sterfte, ${number(comparison.settings.immigration)} immigranten
    en ${number(comparison.settings.emigration)} geplande emigranten per jaar.</p>`;
}

function renderTrends(state) {
  const unit = $('#age-unit').value;
  $('#trend-period').textContent = `2025–2055 · Peildatum 1 januari ${year}`;
  $('#indicators').innerHTML = [
    ['Inwoners', number(state.total)], ['Jonger dan 20', formatted(state.shares[0], 'share')],
    ['65 jaar en ouder', formatted(state.shares[2], 'share')]
  ].map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join('');
  const change = state.flows ? signed(state.natural + state.netMigration) : null;
  const totalLines = comparison ? [totalLine, comparisonLine] : [totalLine];
  const other = comparison ? comparisonLine.read(state) : null;
  $('#population-chart').innerHTML = lineChart(simulation, state, totalLines, { label: 'Totale bevolking' })
    + `<p>${comparison ? lineKey(totalLine.color) : ''}${number(state.total)} inwoners${change === null ? ' aan het begin' : ` · ${change} in het afgelopen modeljaar`}</p>`
    + (comparison ? `<p>${lineKey(comparisonLine.color, comparisonLine.dash)}Vergelijking: ${number(other)} inwoners</p>` : '');
  const read = index => s => unit === 'share' ? s.shares[index] : s.ages[index];
  $('#age-chart').innerHTML = lineChart(simulation, state, ageColors.map((color, index) =>
    ({ color, read: read(index), dash: ageDashes[index] })),
  { label: 'Leeftijdsopbouw', percentScale: unit === 'share', unit: unit === 'share' ? '%' : '' });
  $('#age-values').innerHTML = `<table><thead><tr><th scope="col">Leeftijd</th><th scope="col">Aantal</th><th scope="col">Aandeel</th></tr></thead>
    <tbody>${ageNames.map((name, index) => `<tr><th scope="row">${lineKey(ageColors[index], ageDashes[index])}${name}</th>
      <td>${number(state.ages[index])}</td><td>${formatted(state.shares[index], 'share')}</td></tr>`).join('')}</tbody></table>`;
  $('#flow-chart').innerHTML = lineChart(simulation, state, flowDefinitions.map(([, color, read, dash]) =>
    ({ read, color, dash })), { label: 'Bevolkingsstromen' });
  $('#flow-values').innerHTML = state.flows ? `<table><caption>Van 1 januari ${year - 1} tot 1 januari ${year}</caption><tbody>
    ${flowDefinitions.map(([name, color, read, dash]) => `<tr><th scope="row">${lineKey(color, dash)}${name}</th>
    <td>${signed(read(state))}</td></tr>`).join('')}</tbody></table>
    <div id="balance">Jaarbalans: ${number(simulation[year - START - 1].total)} + (${number(state.natural)}) + (${number(state.netMigration)}) = ${number(state.total)} inwoners.</div>`
    : '<p>Op 1 januari 2025 start het model. Kies een later jaar om de jaarstromen te lezen.</p>';
}

function renderFree(animate = false) {
  const state = activeState();
  const second = comparison?.series[year - START];
  const otherYear = Number($('#year-compare').value);
  const historical = otherYear ? simulation[otherYear - START] : null;
  $('#view-label').textContent = `Fictief scenario · ${scenario.place}`;
  $('#visual-note').hidden = true;
  showPyramid(state, { reference: second || historical, unit: $('#pyramid-unit').value, highlight: band,
    horizon: comparison ? [...simulation, ...comparison.series] : simulation, animate,
    referenceLabel: second ? 'Scenario ter vergelijking' : `Peildatum ${otherYear}`,
    trackedLabel: cohort && year >= cohort.year ? `Cohort ${LABELS[cohort.band]} in ${cohort.year}` : '' });
  inspect(band);
  $('#track').textContent = cohort ? 'Stop volgen' : 'Volg dit cohort';
  const detail = $('#cohort-detail');
  detail.hidden = !cohort;
  if (cohort) {
    const count = state.trackedBands.flat().reduce((total, value) => total + value, 0);
    const loss = year > cohort.year ? ` Afgelopen jaar overleden ${number(state.cohortLoss.deaths)} en vertrokken ${number(state.cohortLoss.emigration)} gevolgde inwoners.` : '';
    detail.textContent = year >= cohort.year
      ? `${number(count)} gevolgde inwoners. Nieuwe inwoners komen buiten de markering bij de balk.${loss}`
      : `De markering begint in ${cohort.year}. Ga naar dat jaar of verder.`;
  }
  $('#date-label').textContent = `1 januari ${year}`;
  $('#year').value = year;
  $('#year').setAttribute('aria-valuetext', `1 januari ${year}`);
  $('#prev').disabled = year === START;
  $('#next').disabled = year === END;
  renderComparison(state, second);
  if ($('.data').open) renderData(state);
  renderTrends(state);
}
$('.data').ontoggle = () => { if ($('.data').open) renderData(activeState()); };

function renderPlay() {
  $('#play').textContent = playing ? 'Pauzeren' : year === END ? 'Opnieuw afspelen' : started ? 'Hervatten' : 'Start';
}
function stopFree() {
  clock.clear(timer);
  timer = null;
  playing = false;
  renderPlay();
}
function go(value, manual = true) {
  year = Math.max(START, Math.min(END, value));
  renderFree(true);
  renderPlay();
  if (manual) announce(`1 januari ${year}. ${number(activeState().total)} inwoners.`);
}
function queueYear() {
  timer = clock.timeout(() => {
    go(year + 1, false);
    if (year === END) stopFree();
    else queueYear();
  }, +$('#speed').value);
}
$('#play').onclick = () => {
  if (playing) { stopFree(); announce(`Gepauzeerd in ${year}.`); return; }
  if (year === END) go(START);
  started = true;
  playing = true;
  renderPlay();
  queueYear();
};
$('#speed').onchange = () => { if (playing) { clock.clear(timer); queueYear(); } };
$('#year').oninput = event => { stopFree(); go(+event.target.value); };
$('#next').onclick = () => { stopFree(); go(year + 1); };
$('#prev').onclick = () => { stopFree(); go(year - 1); };
$('#reset').onclick = () => { stopFree(); started = false; go(START); };
$('#age-band').onchange = event => { inspect(+event.target.value); announce($('#age-detail').textContent); };
$('#pyramid-unit').onchange = () => renderFree();
$('#age-unit').onchange = () => renderTrends(activeState());
$('#track').onclick = () => {
  cohort = cohort ? null : { year, band };
  recalculate();
  renderFree();
  announce(cohort ? `Cohort ${LABELS[band]} jaar in ${year} gemarkeerd.` : 'Cohort volgen gestopt.');
};
$('#compare').onchange = () => {
  if ($('#compare').value) $('#year-compare').value = '';
  recalculate();
  renderFree();
};
$('#year-compare').onchange = () => {
  if ($('#year-compare').value) $('#compare').value = '';
  recalculate();
  renderFree();
};
$('#scenario').onchange = event => {
  stopFree();
  scenario = SCENARIOS.find(item => item.id === event.target.value);
  settings = { ...scenario.settings };
  cohort = null;
  started = false;
  year = START;
  $('#scenario-note').textContent = `${scenario.place}. ${scenario.description}`;
  updateSettings();
  recalculate();
  renderFree();
  renderPlay();
};

const chart = document.createElement('div');
chart.id = 'practice-chart';
$('#pyramid-view').after(chart);
const note = $('#visual-note');
function drawPractice(question, revealed = false) {
  practiceVisual = [question, revealed];
  if (mode !== 'practice') return;
  chart.hidden = true;
  $('#pyramid-view').hidden = true;
  const visible = Boolean(question?.visual);
  $('.viewer-card').hidden = !visible;
  if (!visible) return;
  $('#viewer').hidden = false;
  $('#view-label').textContent = 'Fictief scenario · Oefenvraag';
  $('#view-year').textContent = '';
  note.hidden = false;
  const { context: c } = question;
  if (question.visual === 'pyramid') {
    showPyramid(c.a, { highlight: c.band });
    const [men, women] = c.a.bands[c.band];
    note.textContent = `${c.age} jaar: ${number(men)} mannen links, ${number(women)} vrouwen rechts. Hele bevolking: ${number(c.a.total)} inwoners.`;
  } else if (question.visual === 'trend') {
    $('#view-title').textContent = 'Totale bevolking';
    chart.hidden = false;
    chart.innerHTML = lineChart(c.series, c.a, [totalLine], { label: 'Totale bevolking',
      markers: [{ year: c.a.year, value: c.a.total, name: 'A' }, { year: c.b.year, value: c.b.total, name: 'B' }] });
    note.textContent = `A · ${c.a.year}: ${number(c.a.total)} inwoners. B · ${c.b.year}: ${number(c.b.total)} inwoners.`;
  } else if (revealed) {
    const preset = SCENARIOS[question.type === 4 ? (c.advanced ? 1 : 2) : 0];
    const population = initialPopulation(preset.shape);
    const overrides = [{ fertility: 4.8 }, { immigration: 5000 }, { mortality: 0.1 }, { fertility: 4.8 },
      c.advanced ? { immigration: 1800 } : { emigration: 6000 }];
    const firstSettings = { ...preset.settings, ...overrides[question.type] };
    const first = simulate(population, firstSettings);
    const second = simulate(population, preset.settings);
    const index = question.type === 4 && c.advanced ? 15 : 1;
    const reference = question.type === 4 ? first[0] : second[index];
    showPyramid(first[index], { reference, horizon: [first[index], reference], referenceLabel:
      question.type === 4 ? 'Piramide in 2025' : 'Met de begininstellingen', highlight: [0, 5, 16, 0, 0][question.type] });
    note.textContent = question.type === 4
      ? `Inwoners: ${number(first[0].total)} in 2025 en ${number(first[index].total)} in ${first[index].year}. Aandeel 65+: ${number(first[0].shares[2])}% → ${number(first[index].shares[2])}%.`
      : `Met de begininstellingen telt de plaats ${number(reference.total)} inwoners. Na de wijziging telt de plaats ${number(first[index].total)} inwoners.`;
  } else {
    $('#view-title').textContent = 'Voorspel de verandering';
    note.textContent = 'De modeluitkomst verschijnt zodra je de voorspelling hebt beantwoord.';
  }
}

function setLesson(index) {
  lesson = Math.max(0, Math.min(LESSONS.length - 1, index));
  const example = LESSONS[lesson];
  const preset = SCENARIOS[example.scenario];
  const population = initialPopulation(preset.shape);
  const normal = { ...preset.settings, ...example.base };
  const series = simulate(population, { ...normal, ...example.change }, example.track ? example.band : null);
  const reference = example.change ? simulate(population, normal) : null;
  lessonRun = { series, reference, index: 0 };
  $('#lesson-title').textContent = example.title;
  $('#lesson-count').textContent = `Stap ${lesson + 1} van ${LESSONS.length}`;
  $('#lesson-text').textContent = example.text;
  $('#lesson-result').textContent = example.result;
  $('#lesson-result').hidden = true;
  $('#lesson-prev').disabled = lesson === 0;
  $('#lesson-next').disabled = lesson === LESSONS.length - 1;
  $('#lesson-dots').querySelectorAll('button').forEach((button, i) => {
    button.setAttribute('aria-current', i === lesson ? 'step' : 'false');
    button.classList.toggle('on', i === lesson);
  });
  if ($('#lesson-help').dataset.stap !== example.id) {
    $('#lesson-help').dataset.stap = example.id;
    $('#lesson-help').innerHTML = UitlegHulp.html(example.id, HULP, { titel: example.title, laatste: lesson === LESSONS.length - 1 });
    UitlegHulp.koppel({ gaNaar: gaNaarStap });
  }
  renderLesson(false);
}

function gaNaarStap(id) {
  const index = LESSONS.findIndex(example => example.id === id);
  if (index < 0) return;
  stopLesson();
  if (mode !== 'explain') openMode($('#tab-explain'));
  setLesson(index);
  $(`[data-lesson="${index}"]`).focus();
}
// Opent een leerling een hulpknop terwijl alles afspeelt, dan stopt het afspelen.
$('#lesson-help').onclick = event => { if (allLessons && event.target.closest('.uh-knop')) stopLesson(); };

function renderLesson(animate) {
  const example = LESSONS[lesson];
  const { series, reference, index } = lessonRun;
  const state = series[index];
  $('#view-label').textContent = 'Fictief scenario · Uitleg';
  const horizon = series.slice(0, example.year + 1);
  if (reference) horizon.push(...reference.slice(0, example.year + 1));
  showPyramid(state, { reference: index > 0 ? reference?.[index] : null, unit: example.unit, horizon,
    highlight: example.track && index ? null : example.band, animate,
    referenceLabel: 'Met de begininstellingen', trackedLabel: example.track ? 'Cohort 10–14 in 2025' : '' });
  note.hidden = false;
  const [men, women] = state.bands[example.band];
  const bandSummary = example.unit === 'share' ? `${LABELS[example.band]} jaar: ${number(percent(men + women, state.total))}%.` : '';
  const streams = state.flows && lesson === 3
    ? ` Geboorten: ${number(state.flows.births)}. Sterfgevallen: ${number(state.flows.deaths)}. Natuurlijke groei: ${signed(state.natural)}.`
    : state.flows && lesson === 4
      ? ` Immigratie: ${number(state.flows.immigration)}. Emigratie: ${number(state.flows.emigration)}. Migratiesaldo: ${signed(state.netMigration)}.` : '';
  note.textContent = `1 januari ${state.year} · ${number(state.total)} inwoners. ${bandSummary}${streams}`;
  if (index === example.year) $('#lesson-result').hidden = false;
}

function stopLesson() {
  clock.clear(timer);
  timer = null;
  allLessons = false;
  $('#lesson-play').textContent = 'Speel voorbeeld af';
  $('#lesson-all').textContent = 'Speel alles af';
}
function tickLesson() {
  const example = LESSONS[lesson];
  lessonRun.index = reduceMotion.matches ? example.year : lessonRun.index + 1;
  renderLesson(true);
  if (lessonRun.index < example.year) timer = clock.timeout(tickLesson, 450);
  else if (allLessons && lesson < LESSONS.length - 1) {
    $('#lesson-play').textContent = 'Speel voorbeeld af';
    timer = clock.timeout(() => { setLesson(lesson + 1); beginLesson(); }, 4200);
  } else stopLesson();
}
function beginLesson() {
  if (lessonRun.index === LESSONS[lesson].year) setLesson(lesson);
  $('#lesson-play').textContent = 'Pauzeren';
  timer = clock.timeout(tickLesson, reduceMotion.matches ? 0 : 350);
}
$('#lesson-dots').innerHTML = LESSONS.map((example, index) =>
  `<button type="button" class="btn sec" aria-label="${index + 1}. ${example.title}" data-lesson="${index}">${index + 1}</button>`).join('');
$('#lesson-dots').onclick = event => {
  const button = event.target.closest('[data-lesson]');
  if (button) { stopLesson(); setLesson(+button.dataset.lesson); }
};
$('#lesson-prev').onclick = () => { stopLesson(); setLesson(lesson - 1); };
$('#lesson-next').onclick = () => { stopLesson(); setLesson(lesson + 1); };
$('#lesson-play').onclick = () => { if (timer) stopLesson(); else beginLesson(); };
$('#lesson-all').onclick = () => {
  if (allLessons) { stopLesson(); return; }
  stopLesson();
  allLessons = true;
  $('#lesson-all').textContent = 'Pauzeer reeks';
  if (lesson === LESSONS.length - 1) setLesson(0);
  beginLesson();
};

const tabs = [...document.querySelectorAll('[role="tab"]')];
function openMode(target) {
  if (mode === 'free') stopFree();
  else if (mode === 'explain') stopLesson();
  mode = target.getAttribute('aria-controls');
  tabs.forEach(tab => {
    const selected = tab === target;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    $(`#${tab.getAttribute('aria-controls')}`).hidden = !selected;
  });
  $('.viewer-card').hidden = false;
  $('#trends').hidden = mode !== 'free';
  $('#prediction-card').hidden = mode !== 'free';
  $('#free-view').hidden = mode !== 'free';
  chart.hidden = true;
  if (mode === 'free') renderFree();
  else if (mode === 'practice') drawPractice(...practiceVisual);
  else if (lessonRun) renderLesson(false);
  else setLesson(0);
}
tabs.forEach((tab, index) => {
  tab.onclick = () => openMode(tab);
  tab.onkeydown = event => {
    const target = { ArrowLeft: tabs[(index + tabs.length - 1) % tabs.length], ArrowRight: tabs[(index + 1) % tabs.length],
      Home: tabs[0], End: tabs[tabs.length - 1] }[event.key];
    if (target) { event.preventDefault(); target.focus(); openMode(target); }
  };
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  if (mode === 'free') stopFree();
  if (mode === 'explain') stopLesson();
});

createPractice($('#practice'), drawPractice);
$('#scenario').onchange({ target: $('#scenario') });
// Deeplink vanuit Zo leer je dit: ?tab=oefen, ?tab=vrij of ?tab=uitleg
{
  const gekozen = { oefen: 'tab-practice', vrij: 'tab-free', uitleg: 'tab-explain' }[new URLSearchParams(location.search).get('tab')];
  if (gekozen) openMode($(`#${gekozen}`));
  const terug = UitlegHulp.hervat();
  if (terug) gaNaarStap(terug);
}

const initialized = $('#scenario').options.length === SCENARIOS.length
  && $('#age-band').options.length === LABELS.length
  && document.querySelectorAll('#settings input[type="range"]').length === Object.keys(PARAMETERS).length
  && document.querySelectorAll('#pyramid .age-row').length === LABELS.length
  && activeState().total > 0
  && $('#indicators').childElementCount > 0;
if (!initialized) throw new Error('De eerste simulatie is onvolledig.');
