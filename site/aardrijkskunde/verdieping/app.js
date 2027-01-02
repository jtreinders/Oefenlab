import * as model from './model.js';
import { defaults, proeven } from './inhoud.js';
import { maakBeeld } from './beeld.js';
import { makePyramid } from '../bevolkingslab/charts.js';
import { LABELS } from '../bevolkingslab/model.js';
import { stedelijkeAandelen } from './stedelijke-aandelen.js';
import { maakOefenen } from '../oefenmotor.js';
import { vragen } from './vragen.js';
import { HULP, VERVOLG_THEMA } from './uitleghulp.js';

const { UitlegHulp } = window;
const $ = id => document.getElementById(id);
const fmt = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 }).format;
const percent = n => `${fmt(n)}%`;
const withUnit = (n, unit) => `${fmt(n)} ${unit}`;
const query = new URLSearchParams(location.search);
// Vier thema's delen deze pagina. ?thema= kiest het thema, ?proef= opent één proef in het thema waar die bij hoort.
const themas = {
  landschappen: ['Landschappen', 'Rivier, kust, gletsjer en bodem'], weer: ['Weer en klimaat', 'Weer en klimaatverandering'],
  bevolking: ['Bevolking', 'Bevolking en verhuizen'], handel: ['Wereldhandel', 'Grondstoffen en wereldhandel']
};
// ?stap=weer-druk (uit Presentaties) opent de proef waar die uitlegstap bij hoort.
const uitStap = (query.get('stap') || '').split('-')[0];
const gevraagd = [query.get('proef'), uitStap].find(id => Object.hasOwn(proeven, id)) || null;
const thema = gevraagd ? Object.keys(themas).find(id => themas[id][0] === proeven[gevraagd].group)
  : Object.hasOwn(themas, query.get('thema')) ? query.get('thema') : 'landschappen';
// Zo leer je dit: alleen de link van het gekozen thema blijft staan.
for (const link of document.querySelectorAll('.leren-link')) {
  if (link.dataset.thema === thema) link.hidden = false; else link.remove();
}
const keys = Object.keys(proeven).filter(id => proeven[id].group === themas[thema][0]);
const modes = ['free', 'explain', 'practice'];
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
  return [key, { values, preset: '', step: 0 }];
}));
let key = gevraagd || keys[0];
let mode = modes.find(id => ({ practice: 'oefenen', explain: 'uitleg', free: 'vrij' })[id] === query.get('werkvorm')) || 'free';
let autoplay = null;
let paused = false;
let pyramid;
let selectedAge = 0;
let tradeStage = 'winning';
const view = maakBeeld($('scene'));

const viewInfo = {
  transitie: ['Boven: geboorte en sterfte per 1.000 inwoners. Onder: het aantal inwoners.', r => [
    ['Inwoners', fmt(r.now.total)], ['Geboorte per 1.000', fmt(r.now.birthRate)], ['Sterfte per 1.000', fmt(r.now.deathRate)],
    ['Jonger dan 20', percent(r.now.young)], ['65 jaar en ouder', percent(r.now.old)], ['Kinderen per vrouw', fmt(r.now.fertility)]
  ]],
  migratie: ['Een verzonnen streek. De pijlen tonen wie verhuist en wie heen en weer reist.', r => [
    ['Dorp', fmt(r.dorp)], ['Stad', fmt(r.stad)], ['Stadsrand', fmt(r.rand)], ['Woont in de stad of stadsrand', percent(r.urban)],
    ['Naar de stad dit jaar', fmt(r.heen)], ['Naar het dorp dit jaar', fmt(r.terug)], ['Extra grond voor de stadsrand', withUnit(r.ruimte, 'ha')],
    ['Reist elke dag naar de stad', fmt(r.pendel)]
  ]],
  weer: ['Je kijkt van opzij naar de lucht. Rechtsboven zie je hoe de wind draait.', r => [
    ['Bij deze temperatuur ontstaan druppels', withUnit(r.dew, '°C')], ['Wolken beginnen op ongeveer', withUnit(Math.round(r.cloudBase), 'm')],
    ['De lucht stijgt', withUnit(Math.round(r.airLift), 'm')], ['Wolken', r.cloud ? 'Ja' : 'Nee'],
    ['Neerslag', r.rain], ['Luchtdruk', r.wind === 0 ? 'Geen drukverschil' : r.low ? 'Laag' : 'Hoog']
  ]],
  klimaat: ['Boven: hoeveel warmer het wordt. Onder: hoeveel de zee stijgt.', r => [
    ['CO₂', withUnit(r.now.co2, 'ppm')], ['Opwarming', withUnit(r.now.temp, '°C')], ['Extra energie door CO₂ (forcering)', withUnit(r.now.forcing, 'W/m²')],
    ['Energie die overblijft', withUnit(r.now.imbalance, 'W/m²')], ['Zee stijgt door uitzetten', withUnit(r.now.thermal, 'mm')],
    ['Zee stijgt door landijs', withUnit(r.now.ice, 'mm')], ['Zee stijgt samen', withUnit(r.now.thermal + r.now.ice, 'mm')]
  ]],
  rivier: ['Je kijkt van boven op de rivier. De pijl wijst waar het water heen stroomt.', r => [
    ['Rivierdeel', r.name], ['Kracht van het water', withUnit(r.power, 'W/m²')], ['Zand dat het water kan dragen', fmt(r.capacity)],
    ['Zand dat meegaat', fmt(r.carried)], ['Zand dat blijft liggen', fmt(r.deposited)],
    ['Grond die losraakt', fmt(r.erosion)], ['Uiterwaarden', r.flood ? 'Onder water' : 'Droog']
  ]],
  kust: ['Je kijkt van boven op het strand. De blauwe pijl wijst waar het zand heen gaat.', r => [
    ['Zand langs de kust', r.transport ? `${withUnit(Math.abs(r.transport), 'm³')}, ${r.transport > 0 ? 'naar oost' : 'naar west'}` : '0 m³'],
    ['Zand op het westelijk strand', withUnit(r.west, 'm³')], ['Zand op het oostelijk strand', withUnit(r.east, 'm³')],
    ['Extra zand erbij', withUnit(r.supply, 'm³')], ['Zand naar het duin', withUnit(r.dune, 'm³')]
  ]],
  gletsjer: ['Een gletsjer in een dal. De pijl wijst waar het ijs heen stroomt.', r => [
    ['Komt erbij', withUnit(r.acc, 'm per jaar')], ['Smelt weg', withUnit(r.ablation, 'm per jaar')],
    ['Verschil', withUnit(r.balance, 'm per jaar')], ['Sneeuwgrens op ongeveer', withUnit(r.equilibrium, 'm')],
    ['Lengte van de tong', withUnit(r.length, 'km')], ['Hoeveelheid ijs', fmt(r.volume)],
    ['Hoe snel het ijs stroomt', fmt(r.flow)], ['Schuren op de bodem', fmt(r.erosion)]
  ]],
  bodem: ['Je kijkt van opzij in de grond. De pijlen tonen waar het regenwater heen gaat.', r => [
    ['Stroomt over de grond weg', withUnit(r.runoff, 'mm')], ['Zakt de grond in', withUnit(r.infiltrated, 'mm')], ['Blijft in de grond', withUnit(r.stored, 'mm')],
    ['Zakt dieper weg', withUnit(r.drainage, 'mm')], ['Water in de grond na de bui', withUnit(r.final, 'mm')],
    ['Zoveel past erin', withUnit(r.capacity, 'mm')], ['Kans op wegspoelen', fmt(r.erosion)],
    ['Vruchtbaarheid', fmt(r.vruchtbaarheid)]
  ]],
  handel: ['De reis van een grondstof. Een dikkere pijl betekent dat er meer wordt vervoerd.', r => [
    ['Nodig', '100 eenheden'], ['Uit het grootste land', withUnit(r.delivered, 'eenheden')],
    ['Uit het andere land', withUnit(r.fromAlt, 'eenheden')], ['Uit recycling', withUnit(r.secondary, 'eenheden')],
    ['Samen', withUnit(r.arriving, 'eenheden')], ['Tekort', withUnit(r.shortage, 'eenheden')],
    ['Lengte van de zeereis', withUnit(r.distance, 'km')]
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
  const data = { ...saved, ...Object.fromEntries(keys.map(id => [id, { values: states[id].values }])) };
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
  if (mode === 'practice' && vraagbeeld) return { ...defaults(proef), ...vraagbeeld.instellingen };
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
    extra.innerHTML = `<section class="ancillary"><h3>Onderzoek de keten</h3><div class="research-actions" role="group" aria-label="Stap in de keten">${[
      ['winning', 'Winning'], ['verwerking', 'Verwerking'], ['gebruik', 'Gebruik']
    ].map(([id, label]) => `<button class="ol-btn ol-btn-ghost" type="button" data-stage="${id}">${label}</button>`).join('')}</div>
    <p id="chain-info" aria-live="polite"></p></section>`;
    extra.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      tradeStage = button.dataset.stage;
      renderPicture();
    }));
  }
  const descriptions = {
    winning: `${r.chain.mine[0]} en ${r.chain.alt[0]} zijn voorbeelden van productielanden. Samen leveren ze in deze proef ${fmt(r.delivered + r.fromAlt)} eenheden.`,
    verwerking: `In dit voorbeeld gaat de grondstof naar ${r.chain.refinery[0]} voor verwerking.`,
    gebruik: `Voorbeeldtoepassing in ${r.chain.market[0]}: ${r.chain.product}. Recycling levert ${fmt(r.secondary)} van 100 gevraagde eenheden.`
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
    ['Uitgestraalde warmte', now.outgoing]
  ];
  $('extra-view').innerHTML = `<section class="ancillary energy" aria-label="Energie erin en eruit">
    <h3>Energie in jaar ${now.year}</h3>
    ${energy.map(([label, amount]) => `<div><span>${label}</span><strong>${withUnit(amount, 'W/m²')}</strong>
      <meter aria-label="${label}" min="0" max="${scale}" value="${amount}">${amount}</meter></div>`).join('')}
    <p>Verschil: <strong>${withUnit(now.imbalance, 'W/m²')}</strong>. Is dit meer dan nul, dan warmt de aarde op.</p>
  </section>`;
}

function renderPicture() {
  const input = inputForView();
  const result = model[key](input);
  const [caption, metrics] = viewInfo[key];
  $('view-caption').textContent = caption;
  $('metrics').innerHTML = metrics(result).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  $('pause').hidden = key === 'transitie' || key === 'klimaat';
  $('research-results').hidden = mode === 'practice' && !vraagbeeld?.metingen;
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
  $('steps-help').innerHTML = UitlegHulp.html(step.id, { ...HULP, vervolg: VERVOLG_THEMA[thema] ?? HULP.vervolg },
    { titel: step.title, laatste: key === keys.at(-1) && state.step === steps.length - 1 });
  UitlegHulp.koppel({ gaNaar: gaNaarStap });
}

// De stap kan bij een andere proef in hetzelfde thema horen.
function gaNaarStap(id) {
  const doel = keys.find(proef => proeven[proef].steps.some(step => step.id === id));
  if (!doel) return;
  stopSteps();
  if (key !== doel) oefeningen[key]?.stop();
  key = doel;
  states[key].step = proeven[key].steps.findIndex(step => step.id === id);
  mode = 'explain';
  updateUrl();
  mount();
  $('steps').querySelector('[aria-current]').focus();
}
// Opent een leerling een hulpknop terwijl alles afspeelt, dan stopt het afspelen.
$('steps-help').addEventListener('click', event => { if (autoplay !== null && event.target.closest('.uh-knop')) stopSteps(); });

function setStep(step) {
  states[key].step = step;
  renderSteps();
  renderPicture();
}

// Oefenen: het beeld staat in de stand van de vraag. Zonder beeld bij de vraag verdwijnt het.
let vraagbeeld = null;
function toonVraag(vraag) {
  vraagbeeld = vraag?.beeld || null;
  document.body.classList.toggle('zonder-beeld', !vraagbeeld);
  document.body.classList.toggle('met-vraag', Boolean(vraagbeeld));
  renderPicture();
}
const oefeningen = {};
function oefening() {
  return oefeningen[key] ||= maakOefenen({
    panel: $('practice'), sleutel: `aardrijkskunde-onderzoeken-${key}-v2`, toonBeeld: toonVraag,
    intro: 'Een ronde heeft zes vragen. Bij sommige vragen hoort een beeld uit de proef.',
    levels: [{ title: proeven[key].title, desc: 'Kijk naar het beeld, leg uit en reken.', vragen: () => vragen[key] }]
  });
}

function renderMode() {
  for (const id of modes) {
    const active = id === mode;
    const button = $(`tab-${id}`);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    $(id).hidden = !active;
  }
  document.body.classList.remove('zonder-beeld', 'met-vraag');
  if (mode === 'practice') { oefening().render(); return; }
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

$('topic-select').innerHTML = keys.map(id => `<option value="${id}">${proeven[id].title}</option>`).join('');
$('topic-select').addEventListener('change', event => {
  stopSteps();
  oefeningen[key]?.stop();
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

document.querySelector('h1.logo').textContent = themas[thema][1];
document.title = `${themas[thema][1]} | Oefenlab`;
$('themas').innerHTML = Object.keys(themas).filter(id => id !== thema).map(id => `<li><a href="?thema=${id}">${themas[id][1]}</a></li>`).join('');
$('topic-select').closest('div').hidden = keys.length < 2;
mount();
{ const terug = UitlegHulp.hervat(); if (terug) gaNaarStap(terug); }
