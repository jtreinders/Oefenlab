import { leesGetal } from '../plclab/kern.js';
import {
  analysis, bridge, calibration, defaults, disturbances, encoder, flow, g, imperfections, level,
  magneticAngle, newProbe, plant, position, pressure, regulate, spectrum, temperature, transmitter, trigger, vibration
} from './model.js';
import { bySensor, modules, plantFields, sensorFields, settings, uitlegStappen } from './lessen.js';
import { draw, vibrateSamples } from './beeld.js';
import { onderzoek } from './onderzoek.js';
import { roundFor } from './oefeningen.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = selector => document.querySelector(selector);
const work = $('#werkblad');
const canvas = $('#beeld');
const idMap = new Map(modules.map(m => [m.id, m]));
const format = (n, digits = 3) => Number.isFinite(n)
  ? n.toLocaleString('nl-NL', { maximumFractionDigits: digits, useGrouping: false }) : '—';
// Meetwaarden zonder schijnnauwkeurigheid: standaard drie significante cijfers (90,4 kPa, 678 mm), hoogstens drie decimalen.
const significant = n => !Number.isFinite(n) || n === 0 ? 3 : Math.min(3, Math.max(0, 2 - Math.floor(Math.log10(Math.abs(n)))));
const quantity = (n, unit, digits) => [format(n, digits ?? significant(n)), Number.isFinite(n) ? unit : ''].filter(Boolean).join(' ');
const storageKey = 'industriele-meettechniek';
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(storageKey + '-' + key)) ?? fallback; }
  catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(storageKey + '-' + key, JSON.stringify(value)); }
  catch { /* De werkplaats blijft bruikbaar als opslag is geblokkeerd. */ }
}

const noiseFields = {
  noise: ['Meetruis (standaardafwijking)', 0, 4, 0.1, '% bereik'],
  lag: ['Tijdconstante τ', 0, 12, 0.01, 's'],
  offset: ['Nulafwijking', -15, 15, 0.1, '% bereik'],
  drift: ['Drift per minuut', -5, 5, 0.1, '% bereik/min'],
  hysteresis: ['Hysterese', 0, 10, 0.1, '% bereik'],
  fault: ['Sensorstoring', [['ok', 'Geen storing'], ['open', 'Draadbreuk / geen signaal'], ['stuck', 'Vastgelopen aanwijzing'], ['low', 'Uitgang vast op nul']]]
};
const symbols = {
  'PT-101': ['Druktransmitter', 'PT meet de persdruk na P-101. Volg de volle aftaklijn naar de persleiding.', 'druk', 287, 126],
  'FT-101': ['Debiettransmitter', 'FT meet het debiet en stuurt een signaal naar FIC. De stippellijn toont die verbinding.', 'debiet', 383, 129],
  'LT-101': ['Niveautransmitter', 'LT meet het peil van V-101. Deze transmitter heeft hier geen regeluitgang.', 'niveau', 157, 118],
  'TT-101': ['Temperatuurtransmitter', 'TT zit op de tank. De voeler meet de vloeistoftemperatuur.', 'temperatuur', 83, 118],
  'FIC-101': ['Debietregelaar met weergave', 'FIC ontvangt de meting van FT. In automatisch bedrijf stuurt hij FV naar een andere opening.', '', 383, 72],
  'FV-101': ['Regelklep', 'FV verandert de doorlaat van de retourleiding. De gestippelde lijn eindigt bij de aandrijving boven de klep.', '', 500, 140],
  'P-101': ['Pomp', 'P-101 zuigt aan uit V-101 en bouwt druk op. De pijlen tonen de stroomrichting.', 'encoders', 268, 327]
};

let module = modules[0], mode = 'vrij';
let educationalLevel = Number(read('niveau', 0));
if (![0, 1, 2].includes(educationalLevel)) educationalLevel = 0;
const progress = read('voortgang', {});
const process = { ...defaults };
const uartInput = new URLSearchParams(location.search).get('uart');
const uartByte = /^\d{1,3}$/.test(uartInput ?? '') && Number(uartInput) <= 255 ? Number(uartInput) : null;
const states = new Map();
const rounds = new Map();
const onderzoekWerk = read('onderzoek', {});
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let time = 0, opening = process.valve, angle = 0, visibleAngle = 0, paused = reduced.matches;
let currentProcess = plant(process);
const frameTime = 0.05;

function stateFor(m) {
  if (!states.has(m.id)) {
    const probes = new Map(m.sensors.map(sensor => [
      sensor.id, { config: { ...disturbances, lag: sensor.lag, resolution: sensor.resolution,
        noise: ['encoders', 'scope', 'signaal'].includes(m.id) ? 0 : disturbances.noise },
      settings: { ...settings, ...(sensor.id === 'scope' && uartByte !== null
        ? {shape:'uart', uartByte, amplitude:3.3, triggerLevel:1.6, falling:true, channelB:false} : {}) }, connected: true, memory: newProbe(), zero: 0 }
    ]));
    states.set(m.id, {
      probes, sensor: m.sensors[0].id, comparison: '', view: m.id === 'pid' ? 'pid' : 'cut',
      t: 0, history: [], rows: [], result: null, second: null, explanation: 0, playing: false, lastPlay: 0,
      symbol: 'FT-101', rotation: 0, v: null, baseline: angle
    });
  }
  return states.get(m.id);
}
const active = () => stateFor(module);
const sensorFor = (id, m = module) => m.sensors.find(sensor => sensor.id === id);
const probe = () => active().probes.get(active().sensor);
const roundKey = () => module.id + '-' + educationalLevel;
const lessonRound = () => rounds.get(roundKey());

function measures(id, p, k, st, m) {
  switch (m.id) {
    case 'druk': {
      const value = pressure(p, k.reference, k.port);
      return { value, raw: id === 'mano' ? [value * 1000 / (13600 * g) * 1000, 'mm', 'Kolomverschil']
        : [value, 'kPa', 'Druk op instrument'] };
    }
    case 'temperatuur': return temperature(id, p, k);
    case 'debiet': return flow(id, p, k);
    case 'niveau': return level(id, p, k);
    case 'kracht': return bridge(p, k, id);
    case 'positie': return position(id, p, k);
    case 'encoders': {
      if (id === 'magnetic') return magneticAngle(angle, p.rpm, k.gap, k.lines);
      const value = encoder(angle - (id === 'incremental' ? st.baseline : 0), p.rpm, k.lines, id);
      value.extra = id === 'incremental' ? [value.pulses, 'Hz', 'Pulsfrequentie A']
        : [360 / k.lines, '°', 'Sectorresolutie'];
      return value;
    }
    case 'trilling': {
      st.v = vibration(p, k);
      return { value: st.v.peak, extra: [st.v.f, 'Hz', 'Rotatiefrequentie'] };
    }
    case 'scope': return { value: k.amplitude, extra: [1000 / k.frequency, 'ms', 'Periode generator'] };
    case 'signaal': return transmitter(id, p.level, k);
    case 'kalibratie': return { value: k.referencePoint };
    case 'pid': return { value: p.flow };
    default: return analysis(id, k);
  }
}

function unitRange(id, m) {
  if (m.id === 'signaal') return { ma: ['mA', 16], volt: ['V', 10], convert: ['V', 10], digital: ['', 1] }[id];
  if (m.id === 'analyse') return { spectro: ['A', 2], ph: ['pH', 14], ec: ['µS/cm', 1500], optical: ['m', 2] }[id];
  return [m.unit, m.range];
}

function reference(m, p, k, id) {
  switch (m.id) {
    case 'druk': return pressure(p, k.reference, k.port);
    case 'temperatuur': return p.temp;
    case 'debiet': case 'pid': return p.flow;
    case 'niveau': return p.level;
    case 'kracht': return p.load * g;
    case 'positie': return p.position;
    case 'kalibratie': return k.referencePoint;
    case 'analyse': return id === 'ec' ? k.conductivity : measures(id, p, k, active(), m).value;
    default: return null;
  }
}

function sample(id, p, dt, m, st) {
  const meter = st.probes.get(id);
  const [unit, range] = unitRange(id, m);
  const { config, settings: k, connected } = meter;
  const ideal = measures(id, p, k, st, m);
  let value = connected ? imperfections(meter.memory, ideal.value, range, config, dt) : null;
  if (value != null && config.fault !== 'low') {
    value -= meter.zero;
    if (id === 'digital') value = Number(value >= 0.5);
  }
  const suppressRaw = value == null || config.fault !== 'ok';
  return { ...ideal, unit, range, value, raw: suppressRaw ? null : ideal.raw, extra: suppressRaw ? null : ideal.extra };
}

function update(dt) {
  const st = active();
  const loop = stateFor(idMap.get('pid'));
  let loopReading;
  if (mode === 'vrij' && dt) {
    const p = plant(process, opening);
    // FIC blijft verbonden met hetzelfde proces als je een andere module opent.
    if (process.automatic) loopReading = sample('loop', p, dt, idMap.get('pid'), loop);
    opening = regulate(process, opening, loopReading?.value ?? null, dt);
    time += dt;
    angle += process.speed * process.direction * 6 * dt;
    visibleAngle += process.speed * process.direction * 0.23 * dt;
    st.t += dt;
  }
  currentProcess = plant(process, opening);
  st.result = module.id === 'pid' && loopReading ? loopReading : sample(st.sensor, currentProcess, dt, module, st);
  st.second = st.comparison ? sample(st.comparison, currentProcess, dt, module, st) : null;
  st.reference = reference(module, currentProcess, probe().settings, st.sensor);
  if (mode === 'vrij' && dt) {
    st.history.push({ t: st.t, a: st.result.value, b: st.second?.value ?? null, ref: st.reference });
    if (st.history.length > Math.ceil(24 / frameTime) + 2) st.history.shift();
  }
}

const select = (name, value, options, scope) => `<select data-key="${name}" data-scope="${scope}">
  ${options.map(([id, label]) => `<option value="${id}"${String(id) === String(value) ? ' selected' : ''}>${label}</option>`).join('')}
</select>`;

function field(key, source, table, scope) {
  const [label, a, b, step, unit] = table[key], value = source[key];
  const control = `data-key="${key}" data-scope="${scope}" id="${scope}-${key}"`;
  if (a == null) return `<label class="check-label"><input ${control} type="checkbox" ${value ? 'checked' : ''}> ${label}</label>`;
  if (Array.isArray(a)) return `<label>${label} ${select(key, value, a, scope)}</label>`;
  return `<label>${label} <span class="field-value" id="value-${scope}-${key}">${quantity(value, unit)}</span>
    <input ${control} type="range" min="${a}" max="${b}" step="${step}" value="${value}" aria-valuetext="${quantity(value, unit)}"></label>`;
}

function optionsFor(m) {
  return m.sensors.map(s => [s.id, s.name]);
}

function renderFree() {
  const st = active();
  const instrument = sensorFor(st.sensor);
  const settingsFor = bySensor[st.sensor] ?? [];
  const meter = probe();
  const [unit, range] = unitRange(st.sensor, module);
  const settingsBlock = settingsFor.map(key => field(key, meter.settings, sensorFields, 'meter')).join('');
  const resolution = { resolution: ['Resolutie (0 = uit)', 0, Math.max(instrument.resolution * 5, range / 20), instrument.resolution || range / 200 || 0.001, unit] };
  const sharedKeys = Object.keys(plantFields).filter(key => !module.keys.includes(key));
  const compare = module.sensors.length > 1 && !['signaal', 'analyse'].includes(module.id);
  work.innerHTML = `
    <section class="card">
      <h2>${module.name}</h2><p>${module.intro}</p>
      ${module.sensors.length > 1 ? `<div class="work-grid">
        <label>Instrument A ${select('sensor', st.sensor, optionsFor(module), 'view')}</label>
        ${compare ? `<label>Instrument B ${select('comparison', st.comparison,
          [['', 'Geen tweede instrument'], ...optionsFor(module).filter(([id]) => id !== st.sensor)], 'view')}</label>` : ''}
      </div>` : ''}
      <div class="row"><button class="btn primary" type="button" data-action="connect" aria-pressed="${meter.connected}">${meter.connected ? 'Koppel instrument los' : 'Sluit instrument aan'}</button>
        ${module.id === 'encoders' && st.sensor === 'incremental' ? '<button class="btn" type="button" data-action="encoder-zero">Zet teller op nul</button>' : ''}
      </div>
      <details class="uitklap" id="principe"><summary>? Hoe werkt dit instrument?</summary>
        <p><strong>${instrument.part}.</strong> ${instrument.explanation}</p>
      </details>
      ${settingsBlock ? `<fieldset><legend>Instrument instellen</legend><div class="work-grid">${settingsBlock}</div></fieldset>` : ''}
      <details class="uitklap" id="fouten"><summary>Meetafwijkingen en storingen</summary>
        <div class="work-grid">${Object.keys(noiseFields).map(key => field(key, meter.config, noiseFields, 'noise')).join('')}
        ${field('resolution', meter.config, resolution, 'noise')}</div>
        <div class="row"><button class="btn" type="button" data-action="noise-zero">Ideale meting</button>
        <button class="btn" type="button" data-action="noise-reset">Herstel sensorwaarden</button></div>
      </details>
    </section>
    ${module.id === 'pid' ? `<section class="card"><h3>Symbolen en meetkring</h3>
      <label>Instrumenttag ${select('symbol', st.symbol, Object.entries(symbols).map(([tag, data]) => [tag, tag + ' · ' + data[0]]), 'view')}</label>
      <div id="symbooltekst"></div>
      <ul class="view-symbols"><li>Volle lijn · procesleiding of procesaansluiting</li><li>Stippellijn · instrumentsignaal</li>
        <li>Twee driehoeken met aandrijving · regelklep</li><li>Cirkel met driehoek · pomp</li></ul></section>` : ''}
    <section class="card">
      <h3>Procesinstellingen</h3>
      <div class="work-grid">${module.keys.map(key => field(key, process, plantFields, 'plant')).join('')}</div>
      <details class="uitklap" id="proces"><summary>${module.keys.length ? 'Overige instellingen van de werkplaats' : 'Instellingen van de werkplaats'}</summary>
        <div class="work-grid">${sharedKeys.map(key => field(key, process, plantFields, 'plant')).join('')}</div>
      </details>
    </section>
    <section class="card"><h3>Meetreeks</h3>
      <p>${module.id === 'kalibratie' ? 'Leg herhalingen vast bij gelijke referentiedruk. Laat de aanwijzing stabiliseren voor elke opname.' : 'Leg meetpunten vast. Wacht bij een stap eerst af of de sensor zijn eindwaarde bereikt.'}</p>
      <div class="row"><button class="btn primary" type="button" data-action="record">Leg meetpunt vast</button>
        <button class="btn" type="button" data-action="csv">Download meetreeks</button>
        <button class="btn" type="button" data-action="clear">Wis meetreeks</button>
        ${['kalibratie', 'kracht', 'temperatuur'].includes(module.id) ? '<button class="btn" type="button" data-action="zero">Nul bijstellen</button><button class="btn" type="button" data-action="unzero">Wis nulcorrectie</button>' : ''}
      </div>
      <p id="meetbericht" role="status"></p><div id="log"></div>
    </section>
    <section class="card" id="onderzoek"><h3>Onderzoek</h3><p>${module.task}</p>
      <details class="uitklap"><summary>? Verband en formule</summary><p>${module.formula}</p></details>
    </section>`;
  renderSymbol();
  renderLog();
  const proefModule = module;
  onderzoek($('#onderzoek'), proefModule, onderzoekWerk[proefModule.id] ??= {}, {
    meet: (sensor, p, k) => measures(sensor, p, k, st, proefModule),
    teken: draw,
    bewaar: () => write('onderzoek', onderzoekWerk)
  });
}

function renderSymbol() {
  const container = $('#symbooltekst');
  if (!container) return;
  const [heading, description, linked] = symbols[active().symbol];
  container.innerHTML = `<p><strong>${heading}.</strong> ${description}</p>${linked
    ? `<a href="#${linked}/vrij">Open ${idMap.get(linked).name.toLowerCase()}</a>` : ''}`;
}

function renderLog() {
  const root = $('#log');
  if (!root) return;
  const list = active().rows;
  if (!list.length) {
    root.textContent = 'Er zijn nog geen meetpunten vastgelegd.';
    return;
  }
  const statistics = ['kalibratie', 'temperatuur'].includes(module.id)
    ? calibration(list.filter(row => row.sensor === active().sensor), probe().config.resolution) : null;
  const unit = unitRange(active().sensor, module)[0];
  root.innerHTML = `<div class="tabelvak" tabindex="0" role="region" aria-label="Vastgelegde meetreeks">
    <table><thead><tr><th scope="col">Tijd</th><th scope="col">Referentie</th><th scope="col">A</th><th scope="col">Ruw A</th><th scope="col">B</th></tr></thead>
    <tbody>${list.slice().reverse().map(v =>
      `<tr><td>${quantity(v.t, 's', 1)}</td><td>${quantity(v.reference, v.unit)}</td>
      <td>${quantity(v.indicated, v.unit)}</td><td>${v.raw ? quantity(v.raw[0], v.raw[1]) : '—'}</td><td>${quantity(v.second, v.secondUnit)}</td></tr>`).join('')}</tbody></table>
  </div>${statistics ? `<div class="meetwaarden" aria-label="Statistiek van het gekozen instrument">
     ${tile('Gemiddelde afwijking', quantity(statistics.bias, unit))}
     ${tile('Grootste absolute afwijking', quantity(statistics.accuracy, unit))}
     ${tile('Herhaalbaarheid s', quantity(statistics.repeat, unit))}
     ${tile('Grootste gemeten hysterese', quantity(statistics.hysteresis, unit))}
     ${tile('Uitgebreide onzekerheid U', quantity(statistics.expanded, unit))}
    </div>${statistics.repeat == null ? '<p>Herhaal een referentiepunt om s en U te bepalen.</p>' : ''}
    <p>U gebruikt de huidige resolutie. Hysterese vergelijkt oplopende en aflopende punten bij dezelfde referentie. Gebruik aparte reeksen voor en na nul bijstellen.</p>` : ''}`;
}

function explanationSteps() {
  return uitlegStappen(module);
}

function renderExplain(focus = '') {
  const st = active(), steps = explanationSteps();
  const [title, body] = steps[st.explanation];
  const last = st.explanation === steps.length - 1;
  work.innerHTML = `<section class="card"><h2>Stap voor stap · ${module.name}</h2>
    <p class="reading">Stap ${st.explanation + 1} van ${steps.length}</p>
    <h3>${title}</h3><p>${body}</p>
    ${UitlegHulp.html(module.stapIds[st.explanation], HULP, { titel: title, laatste: last })}
    <div class="row">
      <button class="btn" type="button" data-action="prev-explain" ${st.explanation === 0 ? 'disabled' : ''}>← Vorige</button>
      <button class="btn primary" type="button" data-action="next-explain" ${last ? 'disabled' : ''}>Volgende →</button>
      <button class="btn" type="button" data-action="play-explain" aria-pressed="${st.playing}">${st.playing ? 'Stop afspelen' : 'Speel alles af'}</button>
    </div>
    <div class="row" role="group" aria-label="Uitlegstappen">${steps.map((step, index) =>
      `<button class="chipbtn" type="button" data-explain="${index}" aria-pressed="${index === st.explanation}" aria-label="Stap ${index + 1}, ${step[0]}">${index + 1}</button>`).join('')}</div>
    </section>
    <section class="card"><h3>Grenzen van het model</h3><p>${module.limits}</p>
      <a href="${module.source[1]}">${module.source[0]}</a></section>`;
  UitlegHulp.koppel({ gaNaar: naarStap });
  if (focus) {
    const target = work.querySelector(focus);
    (target?.disabled ? work.querySelector('[data-action="play-explain"]') : target)?.focus();
  }
}

// Naar een stap via zijn vaste id: vanuit een hulptekst, of terug van een ander lab.
function naarStap(stapId) {
  const doel = modules.find(m => m.stapIds.includes(stapId));
  if (!doel) return;
  navigate(doel.id, 'uitleg');
  active().playing = false;
  const index = doel.stapIds.indexOf(stapId);
  setExplanation(index, `[data-explain="${index}"]`);
}

function renderPractice(focus = false) {
  const r = lessonRound(), mastered = progress[roundKey()];
  if (!r || r.done) {
    work.innerHTML = `<section class="card"><h2>Oefenen · ${module.name}</h2>
      ${r?.done ? `<p role="status"><strong>${r.score} van 6 vragen in één keer goed.</strong>
        ${r.score >= 5 ? 'Je beheerst deze ronde.' : 'Herhaal de ronde en gebruik de hint als je vastloopt.'}</p>` : ''}
      <p>Beantwoord zes vragen. Vijf vragen in één keer goed is voldoende voor een voortgangsvinkje.</p>
      ${mastered ? '<p>✓ Dit niveau is behaald voor deze module.</p>' : ''}
      <button class="btn primary" type="button" data-action="start">${r?.done ? 'Start een nieuwe ronde' : 'Start'}</button>
      </section>`;
    if (focus) work.querySelector('[data-action="start"]').focus();
    return;
  }
  const q = r.questions[r.index];
  const feedback = r.feedback ? `<p id="feedback" class="feedback ${r.correct ? 'good' : 'bad'}" role="status">${r.feedback}</p>` :
    '<p id="feedback" class="feedback" role="status" hidden></p>';
  const type = q.options
    ? `<fieldset class="keuzes"><legend>Kies je antwoord</legend>${q.options.map((option, i) =>
      `<label><input type="radio" name="answer" value="${i}" ${String(i) === r.answer ? 'checked' : ''} ${r.correct ? 'disabled' : ''}> ${option}</label>`).join('')}</fieldset>`
    : `<label for="answer">Antwoord${q.unit ? ' in ' + q.unit : ''}</label>
       <input id="answer" name="answer" type="text" inputmode="decimal" autocomplete="off" ${r.correct ? 'readonly' : ''}>`;
  work.innerHTML = `<section class="card">
    <h2>Oefenen · ${module.name}</h2>
    <p class="reading" id="vraagnummer" tabindex="-1">Vraag ${r.index + 1} van 6 · ${r.score} foutloos</p>
    <p>${q.prompt.replace(/\d+\.\d+/g, value => format(Number(value), 4))}</p>
    <form id="antwoordformulier">
      ${type}
      ${r.showHint ? `<p id="tip" class="hintline"><strong>Hint.</strong> ${q.hint}</p>` : ''}
      <div class="row">
        <button class="btn primary" type="submit" ${r.correct ? 'disabled' : ''}>Controleer</button>
        <button class="btn" type="button" data-action="hint" ${r.correct ? 'disabled' : ''}>Hint</button>
        <button class="btn" type="button" data-action="next-question" ${r.correct || r.showAnswer ? '' : 'disabled'}>${r.index === 5 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>
      </div>
      ${feedback}
    </form>
    <button class="btn" type="button" data-action="stop">Stoppen</button>
    </section>`;
  if (!q.options) $('#answer').value = r.answer;
  if (focus) $('#vraagnummer').focus();
}

// Gerichte feedback op veelgemaakte rekenfouten: verkeerde eenheid (factor 10, 60, 100, 1000, 3600) of verkeerd teken.
function denkfout(goed, x) {
  if (!goed) return '';
  if (Math.abs(x + goed) <= Math.abs(goed) * 0.015) return 'Je hebt het goede getal, maar het teken klopt niet. ';
  for (const f of [1000, 3600, 100, 60, 10]) {
    if (Math.abs(x - goed * f) <= Math.abs(goed * f) * 0.015) return `Je antwoord is ${f} keer te groot. Controleer de eenheden. `;
    if (Math.abs(x - goed / f) <= Math.abs(goed / f) * 0.015) return `Je antwoord is ${f} keer te klein. Controleer de eenheden. `;
  }
  return '';
}

function tile(label, value) {
  return `<dl class="meetwaarde"><dt>${label}</dt><dd>${value}</dd></dl>`;
}

function textIfChanged(node, content) {
  if (node.textContent !== content) node.textContent = content;
}

function viewOptions() {
  const special = module.id === 'scope' ? 'Oscilloscoop' : 'Doorsnede';
  if (module.id === 'pid') return [['pid', 'P&ID'], ['plant', 'Installatie'], ['trend', 'Trend']];
  const views = [['cut', special], ['plant', 'Installatie'], ['trend', 'Trend']];
  if (module.id === 'trilling') views.push(['wave', 'Tijdsignaal'], ['spectrum', 'Spectrum']);
  return views;
}

function renderViews() {
  const st = active();
  const buttons = $('#beeldkeuze');
  buttons.hidden = mode !== 'vrij';
  buttons.innerHTML = viewOptions().map(([id, label]) => `<button class="chipbtn" type="button" data-view="${id}" aria-pressed="${id === st.view}">${label}</button>`).join('');
  const diagram = $('#diagramknoppen');
  diagram.hidden = mode !== 'vrij' || st.view !== 'pid';
  diagram.innerHTML = Object.entries(symbols).map(([tag, data]) =>
    `<button type="button" data-symbol="${tag}" aria-label="${tag}, ${data[0]}" aria-pressed="${st.symbol === tag}" style="left:${data[3] / 6.4}%;top:${data[4] / 3.88}%">${tag.startsWith('P-') || tag.startsWith('FV-') || tag.startsWith('FIC-') ? tag : tag.replace('-', '<br>')}</button>`).join('');
  $('#simulatie').hidden = mode === 'oefen';
}

function renderViewer() {
  const free = mode === 'vrij';
  const st = active();
  const step = mode === 'uitleg' ? explanationSteps()[st.explanation] : null;
  const instrument = sensorFor(step?.[2] ?? st.sensor);
  const k = free ? probe().settings : settings;
  const view = free ? st.view : mode === 'oefen' ? 'plant' : module.id === 'pid' ? 'pid' : 'cut';
  const p = free ? currentProcess : plant(defaults);
  const animating = !reduced.matches && mode !== 'oefen';
  const reading = free ? st.result : { ...measures(instrument.id, p, k, {}, module), unit: module.unit };
  const v = free ? st.v : vibration(p, k);
  const connected = free ? probe().connected : true;
  const fault = free ? probe().config.fault : 'ok';
  const activeTag = view === 'pid' ? st.symbol : module.tag;
  draw(canvas, {
    id: module.id, sensor: instrument.id, p, k, view, time: animating ? time : 0,
    reading, history: st.history, vibration: v, connected, fault, angle: angle - (instrument.id === 'incremental' ? st.baseline : 0),
    motionAngle: visibleAngle, motion: animating && instrument.id === 'incremental', tag: activeTag
  });

  const title = view === 'plant' ? 'Recirculatiewerkplaats'
    : view === 'pid' ? 'Proces- en instrumentatiediagram'
      : view === 'trend' ? 'Meettrend' : view === 'wave' ? 'Versnelling in de tijd'
        : view === 'spectrum' ? 'Frequentiespectrum' : instrument.name;
  textIfChanged($('#beeldtitel'), title);
  textIfChanged($('#tag'), activeTag);
  canvas.setAttribute('aria-label', view === 'plant' || view === 'pid'
    ? 'Open tank met recirculatie. De vloeistof gaat via de pomp en de regelklep terug naar de tank.'
    : view === 'trend' ? 'Tijdgrafiek van de referentie en de gekozen instrumenten.'
      : view === 'spectrum' || view === 'wave' ? title + ' van het signaal van de accelerometer.'
        : title + '. ' + instrument.part + '. ' + instrument.explanation);

  const readings = $('#meetwaarden');
  if (!free || !reading) {
    readings.hidden = true;
    textIfChanged($('#caption'), mode === 'oefen' ? 'Werkplaats met tank, pomp en regelklep.' : instrument.part + '. ' + instrument.explanation);
  } else {
    readings.hidden = false;
    const unit = reading.unit;
    const primaryLabel = module.id === 'scope' ? 'Amplitude A' : module.id === 'trilling' ? 'Piekversnelling A'
      : module.id === 'kracht' ? 'Kracht A' : 'Instrument A';
    let html = tile(primaryLabel, quantity(reading.value, unit));
    if (module.id === 'signaal' && ['ma', 'convert'].includes(instrument.id) && (!connected || fault === 'open')) {
      html += tile('Stroom op ingang', '0 mA');
    }
    if (st.reference != null) html += tile('Referentie bij A', quantity(st.reference, unit));
    if (st.second) html += tile(sensorFor(st.comparison).name + ' · B', quantity(st.second.value, st.second.unit));
    if (reading.raw) {
      const [n, u, label] = reading.raw;
      html += tile(label + ' · ideaal', quantity(n, u));
    }
    if (reading.extra) {
      const [n, u, label] = reading.extra;
      html += tile(label, quantity(n, u));
    }
    if (module.id === 'kracht' && reading.value != null) html += tile('Omgerekende massa', quantity(reading.value / g, 'kg'));
    if (module.id === 'pid') html += tile('Werkelijke klepstand', quantity(p.opening, '%', 1));
    if (module.id === 'encoders' && reading.value != null && fault === 'ok') {
      html += tile('Toerental', quantity(reading.rpm, 'omw/min', 0));
      if (instrument.id === 'absolute') html += tile('Graycode', reading.gray);
      else if (instrument.id === 'magnetic') {
        html += tile('Hall X / Y', quantity(reading.bx, 'mT') + ' / ' + quantity(reading.by, 'mT'));
      } else {
        html += tile('A / B / Z', reading.channel.join(' / ') + ' / ' + reading.index);
        html += tile('Hoek per flank', quantity(360 / (4 * k.lines), '°'));
      }
    }
    if (view === 'spectrum' && reading.value != null) {
      const bins = spectrum(vibrateSamples(v, reading.value), 128).slice(1);
      const strongest = bins.reduce((a, b) => b[1] > a[1] ? b : a);
      html += tile('Sterkste AC-bin', strongest[1] > 1e-10 ? quantity(strongest[0], 'Hz') : '—');
    }
    if (readings.dataset.html !== html) {
      readings.innerHTML = html;
      readings.dataset.html = html;
    }
    const status = $('#caption');
    if (!connected) textIfChanged(status, 'Instrument A is losgekoppeld.');
    else if (reading.value == null) {
      textIfChanged(status, fault === 'open' ? 'Geen meting: onderbroken verbinding.'
        : instrument.id === 'magnetic' ? 'Geen hoekmeting: de luchtspleet is te groot.'
        : module.id === 'signaal' ? 'Stel de bovengrens hoger in dan de ondergrens.'
          : instrument.id === 'mag' ? 'Te weinig geleidbaarheid: deze meter heeft minstens 5 µS/cm nodig.'
            : ['ultra', 'radar'].includes(instrument.id) ? 'De vloeistofspiegel zit in de blinde zone van de meetkop.'
              : 'De veldsterkte is te laag om een afstand te bepalen.');
    } else if (view === 'trend') {
      const legend = '<div class="legenda"><span>A</span>' + (st.second ? '<span class="b">B</span>' : '')
        + (st.reference != null ? '<span class="ref">Referentie</span>' : '') + '</div>';
      if (status.innerHTML !== legend) status.innerHTML = legend;
    } else if (module.id === 'scope' && view === 'cut') {
      const stable = trigger(k, reading.value) != null && fault !== 'low' && fault !== 'stuck' && (k.triggerChannel !== 'b' || k.channelB);
      const words = stable ? 'Trigger vergrendeld.' : 'Vrijlopende tijdbasis. Kies een geldig triggerniveau en kanaal.';
      const channels = k.channelB ? ' Kanaal A: doorgetrokken. Kanaal B: gestreept.' : ' Alleen kanaal A aangesloten.';
      const source = k.shape === 'uart' ? ' Virtueel UART-meetpunt met databyte 0x' + (k.uartByte ?? 0x53).toString(16).padStart(2, '0').toUpperCase() + '.' : '';
      textIfChanged(status, words + channels + source);
    } else if (view === 'pid') textIfChanged(status, symbols[st.symbol][1]);
    else if (view === 'wave') textIfChanged(status, 'Tijdsignaal. Elke seconde bevat 128 meetpunten.');
    else if (view === 'spectrum') textIfChanged(status, 'Frequentieanalyse van één seconde. Elke staaf is één frequentieband van 1 Hz.');
    else if (view === 'plant') textIfChanged(status, 'De pomp stuurt het water door de persleiding. De retourklep laat het terugstromen naar de tank.');
    else textIfChanged(status, instrument.part + '. ' + instrument.explanation);
  }
  textIfChanged($('#tijd'), quantity(time, 's', 1));
  textIfChanged($('#pauze'), paused ? 'Verder' : 'Pauzeren');
  $('#pauze').setAttribute('aria-pressed', String(paused));
  updateBrief();
}

function render() {
  $('#module').value = module.id;
  $('#niveau').value = String(educationalLevel);
  // De moeilijkheid verandert alleen de vragen en staat daarom alleen bij Oefenen (LABSTIJL §4a).
  $('#niveau').closest('label').hidden = mode !== 'oefen';
  document.querySelectorAll('[data-tab]').forEach(button => {
    const chosen = button.dataset.tab === mode;
    button.setAttribute('aria-selected', String(chosen));
    button.tabIndex = chosen ? 0 : -1;
  });
  work.setAttribute('aria-labelledby', 'tab-' + mode);
  if (mode === 'vrij') renderFree();
  else if (mode === 'uitleg') renderExplain();
  else renderPractice();
  $('#modelgrenzen').innerHTML = `<p><strong>${module.name}.</strong> ${module.limits}</p>
    <p><a href="${module.source[1]}">${module.source[0]}</a></p>`;
  renderViews();
  if (mode === 'vrij') update(0);
  renderViewer();
}

function setRouteFromHash() {
  const [id, tab] = location.hash.slice(1).split('/');
  const next = idMap.get(id) ?? modules[0];
  const nextMode = ['vrij', 'uitleg', 'oefen'].includes(tab) ? tab : 'vrij';
  if (next !== module || nextMode !== mode) active().playing = false;
  module = next;
  mode = nextMode;
  render();
}

function navigate(id, tab) {
  const hash = '#' + id + '/' + tab;
  if (location.hash === hash) return;
  history.pushState(null, '', hash);
  setRouteFromHash();
}

function updateFreeKeepingDetails(focusSelector) {
  const open = [...work.querySelectorAll('details[id][open]')].map(el => el.id);
  renderFree();
  for (const id of open) $('#' + id).open = true;
  if (focusSelector) work.querySelector(focusSelector)?.focus();
  update(0);
  renderViews();
  renderViewer();
}

$('#module').innerHTML = modules.map(m => `<option value="${m.id}">${m.name}</option>`).join('');
$('#module').addEventListener('change', event => navigate(event.target.value, mode));
$('#niveau').addEventListener('change', event => {
  educationalLevel = Number(event.target.value);
  write('niveau', educationalLevel);
  if (mode === 'oefen') renderPractice();
});
window.addEventListener('hashchange', setRouteFromHash);

const tabs = [...document.querySelectorAll('[data-tab]')];
tabs.forEach((button, index) => {
  button.addEventListener('click', () => navigate(module.id, button.dataset.tab));
  button.addEventListener('keydown', event => {
    const key = event.key;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
    event.preventDefault();
    let next = (index + (key === 'ArrowLeft' ? 2 : 1)) % 3;
    if (key === 'Home') next = 0;
    if (key === 'End') next = 2;
    tabs[next].click();
    tabs[next].focus();
  });
});

$('#beeldkeuze').addEventListener('click', event => {
  const button = event.target.closest('[data-view]');
  if (!button) return;
  active().view = button.dataset.view;
  renderViews();
  $('#beeldkeuze').querySelector('[data-view="' + active().view + '"]').focus();
  renderViewer();
});

function selectSymbol(tag) {
  active().symbol = tag;
  const selectElement = work.querySelector('[data-key="symbol"]');
  if (selectElement) selectElement.value = tag;
  for (const button of $('#diagramknoppen').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.symbol === tag));
  }
  renderSymbol();
  renderViewer();
}

$('#diagramknoppen').addEventListener('click', event => {
  const tag = event.target.closest('[data-symbol]')?.dataset.symbol;
  if (tag) selectSymbol(tag);
});

$('#pauze').addEventListener('click', () => {
  paused = !paused;
  renderViewer();
});
$('#stap').addEventListener('click', () => {
  paused = true;
  if (mode === 'vrij') for (let i = 0; i < 1 / frameTime; i++) update(frameTime);
  else time += 1;
  renderViewer();
});
reduced.addEventListener('change', () => {
  if (reduced.matches) paused = true;
  renderViewer();
});

work.addEventListener('input', event => {
  const { target } = event;
  if (target.name === 'answer') {
    lessonRound().answer = target.value;
    return;
  }
  const { key, scope } = target.dataset;
  if (!key || !scope) return;
  const st = active();
  if (scope === 'view') {
    if (key === 'symbol') { selectSymbol(target.value); return; }
    st[key] = target.value;
    if (st.sensor === st.comparison) st.comparison = '';
    st.history = [];
    updateFreeKeepingDetails('[data-key="' + key + '"]');
    return;
  }
  const source = scope === 'plant' ? process : scope === 'noise' ? probe().config : probe().settings;
  const table = scope === 'plant' ? plantFields : scope === 'noise' ? noiseFields : sensorFields;
  const value = target.type === 'checkbox' ? target.checked
    : typeof source[key] === 'number' ? Number(target.value) : target.value;
  source[key] = value;
  if (target.type === 'range') {
    const label = quantity(value, table[key]?.[4] ?? unitRange(st.sensor, module)[0]);
    $('#value-' + scope + '-' + key).textContent = label;
    target.setAttribute('aria-valuetext', label);
  }
  if (key === 'reference' || key === 'port' || key === 'lines') {
    probe().memory = newProbe();
    st.history = [];
  }
  if (['automatic', 'valve'].includes(key) && !process.automatic) opening = process.valve;
  if (key === 'resolution') renderLog();
  update(0);
  renderViewer();
});

function setExplanation(index, focus) {
  const st = active();
  st.explanation = Math.max(0, Math.min(explanationSteps().length - 1, index));
  renderExplain(focus);
  renderViewer();
}

function downloadLog() {
  const rows = active().rows;
  const status = $('#meetbericht');
  if (!rows.length) {
    status.textContent = 'Leg eerst een meetpunt vast.';
    return;
  }
  const csvNumber = n => Number.isFinite(n) ? format(n, 6) : '';
  const columns = ['Tijd (s)', 'Instrument A', 'Eenheid A', 'Referentie A', 'Aanwijzing A',
    'Naam ruw A', 'Ruw A', 'Eenheid ruw A', 'Instrument B', 'Eenheid B', 'Aanwijzing B'];
  const values = rows.map(r => [csvNumber(r.t), sensorFor(r.sensor).name, r.unit, csvNumber(r.reference),
    csvNumber(r.indicated), r.raw?.[2], csvNumber(r.raw?.[0]), r.raw?.[1],
    r.comparison ? sensorFor(r.comparison).name : '', r.secondUnit, csvNumber(r.second)]);
  const contents = [columns, ...values].map(line => line.join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', contents], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'meetwerkplaats-' + module.id + '.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Meetreeks opgeslagen als CSV.';
}

function record() {
  const st = active();
  const output = $('#meetbericht');
  if (st.result?.value == null) {
    output.textContent = 'Geen geldig meetpunt. Controleer de aansluiting en de meetcondities.';
    return;
  }
  const row = { indicated: st.result.value, reference: st.reference, unit: st.result.unit, t: time,
    direction: probe().memory.direction, sensor: st.sensor, comparison: st.comparison, raw: st.result.raw,
    second: st.second?.value, secondUnit: st.second?.unit };
  st.rows.push(row);
  if (st.rows.length > 100) st.rows.shift();
  output.textContent = 'Meetpunt vastgelegd: ' + quantity(row.indicated, row.unit) + ' op ' + quantity(row.t, 's', 1) + '.';
  renderLog();
}

work.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const st = active(), meter = probe();
  // Wie hulp opent, leest: het automatisch afspelen stopt dan.
  if (button.closest('.uhulp') && st.playing) {
    st.playing = false;
    const play = work.querySelector('[data-action="play-explain"]');
    play.textContent = 'Speel alles af';
    play.setAttribute('aria-pressed', 'false');
  }
  if ('explain' in button.dataset) {
    st.playing = false;
    setExplanation(Number(button.dataset.explain), '[data-explain="' + button.dataset.explain + '"]');
    return;
  }
  const r = lessonRound(), action = button.dataset.action;
  switch (action) {
    case 'connect':
      meter.connected = !meter.connected;
      if (meter.connected) meter.memory = newProbe();
      button.textContent = meter.connected ? 'Koppel instrument los' : 'Sluit instrument aan';
      button.setAttribute('aria-pressed', String(meter.connected));
      break;
    case 'encoder-zero':
      st.baseline = angle;
      meter.memory = newProbe();
      st.history = [];
      break;
    case 'noise-zero':
    case 'noise-reset': {
      const instrument = sensorFor(st.sensor);
      const ideal = action === 'noise-zero';
      meter.config = { ...disturbances, lag: ideal ? 0 : instrument.lag, resolution: ideal ? 0 : instrument.resolution,
        noise: ideal || ['encoders', 'scope', 'signaal'].includes(module.id) ? 0 : disturbances.noise };
      meter.memory = newProbe();
      updateFreeKeepingDetails('[data-action="' + action + '"]');
      return;
    }
    case 'record': record(); return;
    case 'csv': downloadLog(); return;
    case 'clear':
      st.rows = [];
      $('#meetbericht').textContent = 'Meetreeks gewist.';
      renderLog();
      return;
    case 'zero':
    case 'unzero':
      if (action === 'zero' && st.result?.value == null) {
        $('#meetbericht').textContent = 'Sluit een werkend instrument aan voordat je de nul bijstelt.';
        return;
      }
      meter.zero = action === 'zero' ? meter.zero + st.result.value - (st.reference ?? 0) : 0;
      $('#meetbericht').textContent = action === 'zero' ? 'Nulcorrectie toegepast bij de huidige referentie.' : 'Nulcorrectie gewist.';
      break;
    case 'prev-explain':
    case 'next-explain':
      st.playing = false;
      setExplanation(st.explanation + (action === 'prev-explain' ? -1 : 1), '[data-action="' + action + '"]');
      return;
    case 'play-explain':
      st.playing = !st.playing;
      if (st.playing) paused = false;
      st.lastPlay = performance.now();
      setExplanation(st.playing ? 0 : st.explanation, '[data-action="play-explain"]');
      return;
    case 'start':
      rounds.set(roundKey(), { questions: roundFor(module.id, educationalLevel, st.rotation++), index: 0,
        score: 0, attempts: 0, help: 1, showHint: false, answer: '', feedback: '', correct: false, showAnswer: false });
      renderPractice(true);
      return;
    case 'hint':
      r.showHint = true;
      renderPractice();
      work.querySelector('[data-action="hint"]').focus();
      return;
    case 'next-question':
      if (r.index === 5) {
        r.done = true;
        if (r.score >= 5) {
          progress[roundKey()] = true;
          write('voortgang', progress);
        }
      } else {
        r.index += 1;
        r.help = r.correct && r.attempts === 1 ? 0 : 1;
        Object.assign(r, { attempts: 0, answer: '', feedback: '', correct: false, showHint: false, showAnswer: false });
      }
      renderPractice(true);
      return;
    case 'stop':
      rounds.delete(roundKey());
      renderPractice(true);
      return;
    default: return;
  }
  update(0);
  renderViewer();
});

work.addEventListener('submit', event => {
  event.preventDefault();
  const r = lessonRound();
  if (!r || r.correct) return;
  const q = r.questions[r.index];
  const value = q.options ? q.options[r.answer] : leesGetal(r.answer);
  if (!r.answer.trim() || (q.options ? value == null : !Number.isFinite(value))) {
    r.feedback = '! Vul een geldig antwoord in.';
    renderPractice();
    work.querySelector('[name="answer"]').focus();
    return;
  }
  r.correct = q.options ? q.correct === value : Math.abs(q.correct - value) <= Math.max(0.002, Math.abs(q.correct) * 0.015);
  r.attempts += 1;
  // De hint staat na een fout al in de feedback; het hintblok verschijnt alleen via de knop Hint.
  if (r.correct) r.showHint = false;
  r.showAnswer = !r.correct && r.attempts >= 2;
  if (r.correct) {
    if (r.attempts === 1) r.score += 1;
    r.feedback = '✓ <strong>Goed.</strong> ' + q.feedback;
  } else if (r.showAnswer) {
    r.feedback = '✗ <strong>Nog niet goed.</strong> Het antwoord is ' + (q.options ? q.correct : quantity(q.correct, q.unit)) + '. ' + q.feedback;
  } else {
    r.feedback = '✗ <strong>Nog niet goed.</strong> ' + (q.options ? '' : denkfout(q.correct, value)) + q.hint + ' Probeer opnieuw.';
  }
  renderPractice();
  work.querySelector(r.correct || r.showAnswer ? '[data-action="next-question"]' : '[name="answer"]').focus();
});

let inView = false;
let viewerInView = true;
const brief = $('#mobielmeting');
new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }).observe(canvas);
new IntersectionObserver(([entry]) => {
  viewerInView = entry.isIntersecting;
  updateBrief();
}).observe($('.viewer-card'));

function updateBrief() {
  const st = active();
  brief.hidden = viewerInView || mode !== 'vrij' || !st.result;
  if (brief.hidden) return;
  const a = 'A  ' + quantity(st.result.value, st.result.unit);
  const b = st.second ? '   ·   B  ' + quantity(st.second.value, st.second.unit) : '';
  textIfChanged(brief, a + b);
}
setInterval(() => {
  const st = active();
  if (document.hidden) return;
  if (mode === 'uitleg' && st.playing && !paused && performance.now() - st.lastPlay > 4200) {
    const next = st.explanation + 1;
    st.lastPlay = performance.now();
    if (next >= explanationSteps().length) st.playing = false;
    setExplanation(next, work.contains(document.activeElement) ? '[data-action="play-explain"]' : '');
  }
  if (paused || mode === 'oefen') return;
  if (mode === 'vrij') update(frameTime);
  else time += frameTime;
  if (inView) renderViewer();
  else updateBrief();
}, frameTime * 100);

setRouteFromHash();
const terugBij = UitlegHulp.hervat();
if (terugBij) naarStap(terugBij);
