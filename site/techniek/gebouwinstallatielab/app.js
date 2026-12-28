import { modules, fmt } from './lessen.js';
import { createDrawing } from './beeld.js';
import { plot } from './grafiek.js';
import { maakOefenen } from '../oefenen/oefenen.js';
import { oefenmodules, naarLab, oplossen } from './oefenmodel.js';
import { keuzeHtml } from '../installatietechnieklab/installaties.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = selector => document.querySelector(selector);
const keys = Object.keys(modules);
const shortTitles = { ventilatie: 'Ventilatie', wtw: 'Balansventilatie met WTW', riolering: 'Riolering',
  sifon: 'Sifon en waterslot', isolatie: 'Gebouwisolatie', koudebruggen: 'Koudebruggen' };
const tabs = [...document.querySelectorAll('[data-tab]')];
const clock = window.OefenlabAnimatie;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = $('#pauze');
const paint = createDrawing($('#woning'), $('#detail'));
const work = $('#werkblad');
const experiments = Object.fromEntries(keys.map(id => [id, {
  params: { ...modules[id].defaults }, saved: null, step: 0, example: null
}]));
const viewLayers = {
  ventilatie: { air: true }, wtw: { air: true, heat: true }, riolering: { air: true, water: true },
  sifon: { air: true, water: true }, isolatie: { heat: true }, koudebruggen: { heat: true }
};
const labels = {
  ventilatie: 'Hoge en lage luchtopening', wtw: 'Platenpakket met luchtkanalen en vier meetpunten',
  riolering: 'Dakbeluchting, standleiding en liggende afvoerbuis', sifon: 'Uitvergrote bocht met twee waterpeilen',
  isolatie: 'Geveldoorsnede met pleister, muur en isolatie', koudebruggen: 'Temperatuurveld rond de vloerrand'
};

let id, mode, scene, startTime, manualTime = null, frame = 0, autoplay = null;
let visible = true;
let graphData = [];
let lastPhase = -1;
const lesson = () => modules[id];
const experiment = () => experiments[id];

function route() {
  const [chapter, tab] = location.hash.slice(1).split('/');
  return [keys.includes(chapter) ? chapter : keys[0], tabs.some(b => b.dataset.tab === tab) ? tab : 'vrij'];
}

function setRoute(nextId, nextMode, push = true) {
  if (nextId === id && nextMode === mode) return;
  stopAutoplay();
  const changed = nextId !== id;
  id = nextId;
  mode = nextMode;
  if (push) history.pushState(null, '', '#' + id + '/' + mode);
  $('#module').value = id;
  $('#vorige-module').disabled = keys.indexOf(id) === 0;
  $('#volgende-module').disabled = id === keys.at(-1);
  tabs.forEach(b => {
    const on = b.dataset.tab === mode;
    b.setAttribute('aria-selected', String(on));
    b.tabIndex = on ? 0 : -1;
  });
  work.setAttribute('aria-labelledby', 'tab-' + mode);
  if (changed) {
    document.querySelectorAll('[data-layer]').forEach(b =>
      b.setAttribute('aria-pressed', String(Boolean(viewLayers[id][b.dataset.layer]))));
  }
  render();
}

function chosenPreset(i) {
  return { ...lesson().defaults, ...lesson().presets[i][1] };
}
function render() {
  $('#modules').innerHTML = keuzeHtml('gebouwinstallatielab', id, mode);
  if (mode !== 'oefenen') $('#oefenmeters').hidden = true;
  if (mode === 'vrij') renderFree();
  if (mode === 'uitleg') renderLesson();
  if (mode === 'oefenen') renderPractice();
}

function controlHtml(c, p) {
  const name = 'inst-' + c.key;
  const heading = '<label for="' + name + '">' + c.label + '</label>';
  if (c.options) {
    return heading + '<select id="' + name + '" data-param="' + c.key + '">' +
      Object.entries(c.options).map(([v, label]) => '<option value="' + v + '"' +
        (String(p[c.key]) === v ? ' selected' : '') + '>' + label + '</option>').join('') + '</select>';
  }
  return heading + '<output for="' + name + '">' + valueText(c, p[c.key]) + '</output>' +
    '<input id="' + name + '" data-param="' + c.key + '" type="range" min="' + c.min + '" max="' + c.max +
      '" step="' + c.step + '" value="' + p[c.key] + '" aria-valuetext="' + valueText(c, p[c.key]) + '">';
}
const valueText = (c, value) => (fmt(value, 2) + ' ' + c.unit).trim();

function renderFree() {
  const lab = lesson();
  const p = experiment().params;
  work.innerHTML = `
    <section class="card">
      <div class="kop"><h2>${lab.title}</h2><details class="info"><summary aria-label="Over deze meetproef">?</summary>
        <p>Wijzig één instelling tegelijk. Lees het detail, de meetwaarden en de grafiek. De pijlen tonen richting en relatief tempo.</p></details></div>
      <p>Hier zijn geen opgaven en geen score. ${lab.intro}</p>
      <dl class="snelle-meters" id="snelle-meters" aria-label="Belangrijkste meetwaarden"></dl>
      <label for="scenario"><strong>Beginsituatie</strong></label>
      <select id="scenario">
        <option value="">Eigen instellingen</option>
        ${lab.presets.map(([label], i) => `<option value="${i}">${label}</option>`).join('')}
      </select>
      <div class="inst" id="instellingen">${lab.controls.map(c =>
        `<div class="instelling" data-field="${c.key}">${controlHtml(c, p)}</div>`).join('')}</div>
      <div class="knoppen">
        ${id === 'riolering' ? '<button class="btn" type="button" id="lozen">Lozing opnieuw</button>' : ''}
        ${id === 'sifon' ? '<button class="btn" type="button" id="vullen">Sifon vullen</button>' : ''}
        <button class="btn sec" type="button" id="bewaar">Bewaar als vergelijking</button>
        <button class="btn sec" type="button" id="wis" ${experiment().saved ? '' : 'hidden'}>Wis vergelijking</button>
      </div>
      ${id === 'riolering' ? '<div class="lozingsklok"><label for="lozingtijd">Bekijk de drukpuls op een tijdstip</label><input id="lozingtijd" type="range" min="0" max="16" step="0.1" value="0" aria-valuetext="0 seconden"><output id="actieve-tijd" for="lozingtijd">0 s</output></div>' : ''}
      <p class="fb info" id="meting-status" role="status"></p>
    </section>
    <section class="card">
      <h3>Onderzoek</h3><p>${lab.investigation}</p>
      ${id === 'riolering' ? '<button class="btn sec" type="button" id="koppeling">Test de piekdruk op de sifon</button>' : ''}
      ${id === 'ventilatie' ? '<button class="btn sec" type="button" id="koppeling">Vergelijk met balansventilatie bij hetzelfde debiet</button>' : ''}
    </section>
    <section class="card" id="metingen"><h3>Meetwaarden</h3><div id="meetresultaten"></div></section>
    <section class="card"><h3>Grafieken</h3><div id="grafieken"></div></section>`;

  const scenario = $('#scenario');
  const controls = [...work.querySelectorAll('[data-param]')];
  function syncControls() {
    controls.forEach(input => {
      const key = input.dataset.param;
      input.value = String(p[key]);
      input.parentElement.hidden = lab.visible ? !lab.visible(key, p) : false;
      const c = lab.controls.find(c => c.key === key);
      if (c.options) return;
      const value = valueText(c, p[key]);
      input.setAttribute('aria-valuetext', value);
      input.previousElementSibling.value = value;
    });
  }
  function update(withReset = false) {
    syncControls();
    const m = lab.solve(p);
    drawMeasurements(m, p, experiment().saved);
    showScene(p, m, null, withReset);
  }
  scenario.onchange = () => {
    if (scenario.value === '') return;
    Object.assign(p, chosenPreset(Number(scenario.value)));
    update(true);
  };
  controls.forEach(input => {
    input.addEventListener('input', () => {
      const key = input.dataset.param;
      const value = input.value;
      p[key] = input.type === 'range' ? Number(value) : typeof lab.defaults[key] === 'boolean' ? value === 'true' : value;
      scenario.value = '';
      update(id === 'riolering' && manualTime === null);
    });
  });
  $('#bewaar').onclick = () => {
    experiment().saved = { ...p };
    $('#wis').hidden = false;
    update();
    $('#meting-status').textContent = 'Vergelijking bewaard. Verander de instellingen om beide metingen te vergelijken.';
  };
  $('#wis').onclick = () => {
    experiment().saved = null;
    $('#wis').hidden = true;
    $('#bewaar').focus();
    update();
    $('#meting-status').textContent = 'Vergelijking gewist.';
  };
  if (id === 'riolering') {
    $('#lozen').onclick = () => {
      clock.pause(reduced.matches);
      showScene(p, scene.m, null, true);
    };
    $('#lozingtijd').oninput = e => {
      manualTime = Number(e.target.value);
      clock.pause(true);
      motionButton.textContent = reduced.matches ? 'Beweging uit' : '▶ Afspelen';
      drawFrame();
    };
    $('#koppeling').onclick = () => {
      experiments.sifon.params.pressure = Math.max(-800, Math.round(scene.m.peak / 10) * 10);
      setRoute('sifon', 'vrij');
      const status = $('#meting-status');
      status.textContent = 'Piekdruk uit de lozing overgenomen op 10 Pa nauwkeurig, binnen het instelbereik van de sifon.';
      $('#module').focus();
    };
  }
  if (id === 'sifon') {
    $('#vullen').onclick = () => {
      p.days = 0;
      scenario.value = '';
      update();
      $('#meting-status').textContent = 'Sifon bijgevuld. De tijd sinds gebruik staat op nul.';
    };
  }
  if (id === 'ventilatie') {
    $('#koppeling').onclick = () => {
      const flow = scene.m.flow;
      const target = experiments.wtw.params;
      Object.assign(target, Object.fromEntries(['inside', 'outside', 'volume', 'people', 'start'].map(key => [key, p[key]])));
      target.flow = Math.min(250, Math.round(flow / 5) * 5);
      target.bypass = false;
      setRoute('wtw', 'vrij');
      $('#meting-status').textContent = 'Binnenklimaat en luchtdebiet overgenomen. Het debiet is afgerond op 5 m³/h, binnen het instelbereik.';
      $('#module').focus();
    };
  }
  update(true);
}

function drawMeasurements(m, p, saved) {
  const lab = lesson();
  const metrics = lab.metrics(m, p);
  $('#snelle-meters').innerHTML = metrics.slice(0, 3).map(([name, value, unit]) =>
    '<div><dt>' + name + '</dt><dd>' + (value + ' ' + unit).trim() + '</dd></div>').join('');
  const old = saved && lab.solve(saved);
  const oldMetrics = old && new Map(lab.metrics(old, saved).map(([name, value, unit]) => [name, (value + ' ' + unit).trim()]));
  const showValue = ([, value, unit]) => (value + ' ' + unit).trim();
  const savedSettings = saved && lab.controls.filter(c => !lab.visible || lab.visible(c.key, saved))
    .map(c => c.label + ' ' + (c.options ? c.options[saved[c.key]] : valueText(c, saved[c.key]))).join(' · ');
  const results = $('#meetresultaten');
  const snapshot = oldMetrics && [...new Set([...metrics.map(([name]) => name), ...oldMetrics.keys()])];
  // Werk getallen bij zonder een opengeklapte tabel te sluiten.
  const unfolded = new Set([...work.querySelectorAll('details[open]')].map(e => e.id));
  results.innerHTML = snapshot ? `<table class="tabel"><thead><tr><th scope="col">Grootheid</th><th scope="col">Nu</th>
    <th scope="col">Bewaard</th></tr></thead><tbody>${snapshot.map(name => {
      const current = metrics.find(row => row[0] === name);
      return `<tr><th scope="row">${name}</th><td>${current ? showValue(current) : '—'}</td>
        <td>${oldMetrics.get(name) ?? '—'}</td></tr>`;
    }).join('')}</tbody></table>
    <details id="bewaar-instellingen"><summary>Bewaarde instellingen</summary><p>${savedSettings}</p></details>`
    : '<dl class="meters">' + metrics.map(row =>
      '<div class="meter"><dt>' + row[0] + '</dt><dd>' + showValue(row) + '</dd></div>').join('') + '</dl>';
  const graphs = lab.graphs(m, p);
  const previous = old ? lab.graphs(old, saved) : [];
  lastPhase = -1;
  graphData = graphs.map(current => ({ current, old: previous.find(graph => graph.title === current.title) }));
  $('#grafieken').innerHTML = graphData.map(({ current, old }, i) => {
    const oldPoints = new Map(old?.points ?? []);
    const records = new Map(current.points);
    const xs = [...new Set([...records.keys(), ...oldPoints.keys()])].sort((a, b) => a - b);
    const values = xs.map(x => `<tr><th scope="row">${fmt(x, 3)}</th><td>${records.has(x) ? fmt(records.get(x), 2) : '—'}</td>
      ${old ? `<td>${oldPoints.has(x) ? fmt(oldPoints.get(x), 2) : '—'}</td>` : ''}</tr>`).join('');
    return `<section class="grafiekkaart"><h4>${current.title}</h4>
      <div class="plotvlak"><canvas data-plottype="${i}" role="img" aria-label="${current.title}, ${current.x} tegenover ${current.y}"></canvas>
      ${id === 'riolering' ? '<i id="grafiek-cursor" aria-hidden="true"></i>' : ''}</div>
      <div class="legend"><span><i class="series"></i>Nu</span>${old ? '<span><i class="series old"></i>Bewaard</span>' : ''}
      ${current.guides.map(([value, name]) => '<span>' + name + ' · ' + fmt(value) + '</span>').join('')}</div>
      ${current.discrete ? '<p class="small">' + lab.graphNote + '</p>' : ''}
      <details id="grafiektabel-${i}"><summary>Lees de grafiek als tabel</summary>
        <table class="tabel"><thead><tr><th scope="col">${current.x}</th><th scope="col">${current.y}</th>
        ${old ? '<th scope="col">Bewaard</th>' : ''}</tr></thead><tbody>${values}</tbody></table>
      </details></section>`;
  }).join('');
  work.querySelectorAll('details').forEach(e => { if (unfolded.has(e.id)) e.open = true; });
  graphData.forEach(({ current, old }, i) =>
    plot(work.querySelector('[data-plottype="' + i + '"]'), current, old, id === 'sifon' ? p.days : undefined));
}

function renderLesson() {
  const lab = lesson();
  work.innerHTML = `
    <section class="card walk" id="uitlegstappen">
      <h2 tabindex="-1">${lab.title}</h2>
      <div class="knoppen" aria-label="Voorbeeld" role="group">${lab.presets.map(([name], i) =>
        `<button class="chipbtn" type="button" data-example="${i}" aria-pressed="false">${name}</button>`).join('')}</div>
      <p class="small" id="uitlegnummer"></p>
      <div class="knoppen wdots" role="group" aria-label="Stap kiezen">${lab.steps.map(([title], i) =>
        `<button class="chipbtn" type="button" data-step="${i}" aria-label="Stap ${i + 1}, ${title}" aria-pressed="false">${i + 1}</button>`).join('')}</div>
      <div class="wstep" id="uitlegtekst" aria-live="polite"></div>
      <div id="uitleghulp"></div>
      <div class="knoppen">
        <button id="vorigestap" class="btn sec" type="button">← Vorige</button>
        <button id="volgendestap" class="btn sec" type="button">Volgende →</button>
        <button id="automatisch" class="btn" type="button" aria-pressed="false">▶ Speel alles af</button>
      </div>
    </section>
    <section class="card"><h3>Rekenmodel</h3><p>${lab.formula}</p><p>${lab.limit}</p>
      <button id="in-vrij" class="btn sec" type="button">Onderzoek dit in Vrij proberen</button></section>`;
  function move(step) {
    stopAutoplay();
    experiment().step = Math.max(0, Math.min(step, lab.steps.length - 1));
    experiment().example = null;
    updateLesson(true);
  }
  $('#vorigestap').onclick = () => move(experiment().step - 1);
  $('#volgendestap').onclick = () => move(experiment().step + 1);
  work.querySelectorAll('[data-step]').forEach(b => b.onclick = () => move(Number(b.dataset.step)));
  work.querySelectorAll('[data-example]').forEach(b => b.onclick = () => {
    stopAutoplay();
    experiment().example = Number(b.dataset.example);
    updateLesson(true);
  });
  $('#uitlegstappen').onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(experiment().step + (event.key === 'ArrowRight' ? 1 : -1));
  };
  $('#automatisch').onclick = () => {
    if (autoplay !== null) { stopAutoplay(); return; }
    experiment().step = 0;
    experiment().example = null;
    if (!reduced.matches) clock.pause(false);
    updateLesson(true);
    $('#automatisch').setAttribute('aria-pressed', 'true');
    $('#automatisch').textContent = 'Stop afspelen';
    const advance = () => {
      if (document.hidden) {
        autoplay = setTimeout(advance, 7000);
        return;
      }
      experiment().step++;
      updateLesson(true);
      if (experiment().step === lab.steps.length - 1) stopAutoplay();
      else autoplay = setTimeout(advance, 7000);
    };
    autoplay = setTimeout(advance, 7000);
  };
  $('#in-vrij').onclick = () => {
    Object.assign(experiment().params, scene.p);
    setRoute(id, 'vrij');
    $('#tab-vrij').focus();
  };
  updateLesson(true);
}
function stopAutoplay() {
  if (autoplay === null) return;
  clearTimeout(autoplay);
  autoplay = null;
  const button = $('#automatisch');
  if (!button) return;
  button.textContent = '▶ Speel alles af';
  button.setAttribute('aria-pressed', 'false');
}
// Naar een stap via zijn vaste id: vanuit een hulptekst, of terug van een ander lab.
function naarStap(stapId, push = true) {
  const onderdeel = keys.find(key => modules[key].stapIds.includes(stapId));
  if (!onderdeel) return;
  stopAutoplay();
  experiments[onderdeel].step = modules[onderdeel].stapIds.indexOf(stapId);
  experiments[onderdeel].example = null;
  if (onderdeel === id && mode === 'uitleg') updateLesson(true);
  else setRoute(onderdeel, 'uitleg', push);
}
// Wie hulp opent, leest: de automatische uitleg stopt dan.
work.addEventListener('click', event => { if (event.target.closest('#uitleghulp')) stopAutoplay(); });
function updateLesson(reset) {
  const { step, example } = experiment();
  const [title, description, preset] = lesson().steps[step];
  $('#uitlegnummer').textContent = 'Stap ' + (step + 1) + ' van ' + lesson().steps.length;
  $('#uitlegtekst').innerHTML = '<h3>' + title + '</h3><p>' + description + '</p>';
  $('#uitleghulp').innerHTML = UitlegHulp.html(lesson().stapIds[step], HULP, { titel: title, laatste: step === lesson().steps.length - 1 });
  UitlegHulp.koppel({ gaNaar: naarStap });
  work.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.step) === step)));
  work.querySelectorAll('[data-example]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.example) === (example ?? preset))));
  $('#vorigestap').disabled = step === 0;
  $('#volgendestap').disabled = step === lesson().steps.length - 1;
  const p = chosenPreset(example ?? preset);
  showScene(p, lesson().solve(p), step, reset);
}

// ---------- Oefenen op het model (gedeelde techniekmotor, zie ../oefenen/LEESMIJ.md) ----------
const NIVEAUS = [['0', 'Basis (vmbo)'], ['1', 'Gevorderd (mbo)'], ['2', 'Verdieping (hbo)']];
let niveau = 0;
try { niveau = Math.min(2, Math.max(0, Number(localStorage.getItem('gebouwinstallatielab-niveau')) || 0)); } catch {}
// Eén paneel en één motor: een lopende ronde blijft bewaard bij wisselen van tab of onderdeel.
const oefenpaneel = document.createElement('div');
const oefen = maakOefenen({ panel: oefenpaneel, lab: 'gebouwinstallatielab', niveau: () => niveau, vernieuw: () => { if (mode === 'oefenen') showPracticeScene(); } });

function renderPractice() {
  graphData = [];
  work.innerHTML = `<div class="oef-niveaukeuze card"><label for="oef-niveau">Niveau</label>
      <select id="oef-niveau">${NIVEAUS.map(([v, t]) => `<option value="${v}" ${Number(v) === niveau ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <details class="info"><summary aria-label="Uitleg over het niveau">?</summary><p>Bij Basis oefen je met kijken, voorspellen en instellen. Bij Gevorderd en Verdieping reken je ook met de meetwaarden.</p></details></div>`;
  work.append(oefenpaneel);
  $('#oef-niveau').onchange = event => {
    niveau = Number(event.target.value);
    try { localStorage.setItem('gebouwinstallatielab-niveau', String(niveau)); } catch {}
    oefen.toon(oefenmodules[id]);
  };
  oefen.toon(oefenmodules[id]);
}

// Het beeld blijft staan. De meetwaarde die het antwoord geeft, is afgedekt.
let laatsteOefenbeeld = '';
function showPracticeScene() {
  const ov = oefen.view();
  const lab = lesson();
  const p = naarLab(lab, ov ? ov.params : oefenmodules[id].inputs.reduce((a, f) => ({ ...a, [f.id]: f.value }), {}));
  const m = oplossen(id, p);
  const sleutel = JSON.stringify(p) + id;
  const verberg = Boolean(ov?.dek.size);
  $('#oefenmeters').hidden = false;
  $('#oefenmeters').innerHTML = '<h3>Meetwaarden</h3><dl class="meters">' + lab.metrics(m, p).map(([naam, tekst, eenheid]) => {
    const dek = ov?.dek.has(naam);
    return `<div class="meter ${dek ? 'oef-dek' : ''} ${ov?.markeer === naam ? 'oef-markeer' : ''}"><dt>${naam}</dt><dd>${dek
      ? '<span aria-hidden="true">?</span><span class="oef-sr">afgedekt</span>' : (tekst + ' ' + eenheid).trim()}</dd></div>`;
  }).join('') + '</dl>';
  if (sleutel === laatsteOefenbeeld && scene?.verberg === verberg) return;
  laatsteOefenbeeld = sleutel;
  showScene(p, m, null, true, verberg);
}

function showScene(p, m, step, reset, verberg = false) {
  if (mode !== 'oefenen') $('#oefenmeters').hidden = true;
  $('#beeld').hidden = false;
  $('.vbar').hidden = false;
  $('#beeld-wissel').hidden = false;
  const caption = $('#bijschrift');
  // Houd de tekst synchroon met het beeld, zonder meldingen tijdens elke animatiestap.
  const note = verberg ? 'Beantwoord de vraag. Daarna zie je alle meetwaarden.' : lesson().caption(m, p);
  if (caption.dataset.note !== note || caption.firstElementChild?.textContent !== labels[id]) {
    caption.replaceChildren();
    const title = document.createElement('strong');
    title.textContent = labels[id];
    const text = document.createElement('p');
    text.textContent = note;
    caption.append(title, text);
    caption.dataset.note = note;
  }
  $('#detail').setAttribute('aria-label', labels[id]);
  if ($('#grenzen').dataset.module !== id) {
    $('#grenzen').innerHTML = '<h3>' + lesson().title + '</h3><p>' + lesson().limit + '</p>';
    $('#grenzen').dataset.module = id;
  }
  scene = { id, p, m, layers: viewLayers[id], step, verberg };
  if (reset) {
    startTime = clock.now();
    manualTime = null;
    lastPhase = -1;
  }
  drawFrame();
}

function drawFrame() {
  cancelAnimationFrame(frame);
  if (!scene || $('#beeld').hidden) return;
  const time = manualTime ?? (reduced.matches ? 3.9 : Math.max(0, (clock.now() - startTime) / 1000));
  const renderedTime = id === 'riolering' ? (manualTime ?? time % 16) : time;
  paint(scene, renderedTime);
  if (id === 'riolering' && mode === 'vrij') {
    const phase = Math.round(renderedTime * 10) / 10;
    if (phase !== lastPhase) {
      lastPhase = phase;
      const field = $('#lozingtijd');
      field.value = String(phase);
      field.setAttribute('aria-valuetext', fmt(phase) + ' seconden');
      $('#actieve-tijd').value = fmt(phase) + ' s';
      const cursor = $('#grafiek-cursor');
      if (cursor) cursor.style.left = (64 + phase / 16 * 452) / 540 * 100 + '%';
    }
  }
  if (!reduced.matches && !clock.paused && visible && !document.hidden) frame = requestAnimationFrame(drawFrame);
}

$('#module').innerHTML = keys.map(key => '<option value="' + key + '">' + shortTitles[key] + '</option>').join('');
$('#module').onchange = e => setRoute(e.target.value, mode);
$('#vorige-module').onclick = () => setRoute(keys[keys.indexOf(id) - 1], mode);
$('#volgende-module').onclick = () => setRoute(keys[keys.indexOf(id) + 1], mode);
tabs.forEach((b, i) => {
  b.onclick = () => setRoute(id, b.dataset.tab);
  b.onkeydown = event => {
    const index = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0, End: tabs.length - 1 }[event.key];
    if (index === undefined) return;
    event.preventDefault();
    tabs[index].focus();
    tabs[index].click();
  };
});
document.querySelectorAll('[data-layer]').forEach(b => b.onclick = () => {
  const key = b.dataset.layer;
  viewLayers[id][key] = !viewLayers[id][key];
  b.setAttribute('aria-pressed', String(viewLayers[id][key]));
  drawFrame();
});
$('#beeld-wissel').onclick = e => {
  const zoom = $('#beeld').classList.toggle('vergroot');
  e.target.textContent = zoom ? 'Toon woning' : 'Alleen detail';
  e.target.setAttribute('aria-pressed', String(zoom));
};
motionButton.onclick = () => {
  const wasPaused = clock.paused;
  if (wasPaused && manualTime !== null) {
    startTime = clock.now() - manualTime * 1000;
    manualTime = null;
  }
  clock.pause(!wasPaused);
  drawFrame();
};
function setMotion() {
  motionButton.disabled = reduced.matches;
  clock.pause(reduced.matches);
  if (reduced.matches) motionButton.textContent = 'Beweging uit';
  drawFrame();
}
reduced.addEventListener('change', setMotion);
document.addEventListener('visibilitychange', drawFrame);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  drawFrame();
}).observe($('#beeld'));
window.addEventListener('popstate', () => setRoute(...route(), false));
window.addEventListener('hashchange', () => setRoute(...route(), false));
setMotion();
const terugBij = UitlegHulp.hervat();
if (keys.some(key => modules[key].stapIds.includes(terugBij))) {
  naarStap(terugBij, false);
  history.replaceState(null, '', '#' + id + '/uitleg');
} else setRoute(...route(), false);
