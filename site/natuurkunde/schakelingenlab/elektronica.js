import { proeven, getal } from './elektronica-proeven.js';
import { circuit, detail, graph, phasor, neutralPhasor } from './elektronica-beeld.js';
import { heeftDragers, maakDragers, zetDragers, tekenDragers, vertelDragers } from './elektronica-dragers.js';
import './elektronica-hulpbeelden.js';
import { hulpteksten } from './elektronica-hulp.js';
import { vragen, vraagvolgorde, rekenvragen } from './elektronica-vragen.js';

const $ = id => document.getElementById(id);
const clock = window.OefenlabAnimatie;
const help = window.UitlegHulp;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const tabs = [...document.querySelectorAll('[data-tab]')];
const modes = tabs.map(button => button.dataset.tab);
const defaults = p => Object.fromEntries(p.fields.map(field => [field.key, field.initial]));
const states = Object.fromEntries(Object.entries(proeven).map(([id, p]) => [id, {
  settings: defaults(p), step: 0, selected: heeftDragers(id) ? p.details[0] : '', position: 0, exercise: { level: 'havo', index: 0, answers: [] },
}]));
const [initial, initialMode] = location.hash.slice(1).split('/');
let id = Object.hasOwn(proeven, initial) ? initial : Object.keys(proeven)[0];
let mode = modes.includes(initialMode) ? initialMode : 'vrij';
let frame = null;
let visible = false;
let last = null;
let phase = 0;
let lastPaint = 0;
let latest;
let lessonTimer = null;
let dragers = null;       // bewegende doorsnede van een halfgeleider: { id, sim, doek, tekst }

const state = () => states[id];
const proef = () => proeven[id];

$('proef').innerHTML = Object.entries(proeven).map(([key, p]) => `<option value="${key}">${p.title}</option>`).join('');

function input(field) {
  const { key, label, unit, min, max, step, options } = field;
  const value = state().settings[key];
  return `<div class="proefveld"><label for="veld-${key}">${label}</label>${options
    ? `<select id="veld-${key}" data-setting="${key}">${options.map(([v, name]) =>
      `<option value="${v}" ${v === value ? 'selected' : ''}>${name}</option>`).join('')}</select>`
    : `<output id="waarde-${key}" for="veld-${key}">${getal(value)} ${unit}</output>
       <input id="veld-${key}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-setting="${key}">`}
  </div>`;
}

function free() {
  const p = proef();
  const timeline = p.timing !== 'stroom';
  return `<section class="card"><div class="kop"><h2>${p.title}</h2>
    <details class="info"><summary aria-label="Hulp bij deze proef"><span>?</span></summary>
    <div><p>Lees de stroomrichting af aan de pijlen. Open een onderdeel onder het schema om het van binnen te bekijken. Gebruik de tijdschuif om een toestand stil te zetten.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. ${p.intro}</p>
    <div class="proefvelden">${p.fields.map(input).join('')}</div>
    ${timeline ? `<div class="proefveld"><label for="tijd">Plaats in ${p.timing === 'stap' ? 'de staprespons' : 'de periode'}</label>
    <input id="tijd" type="range" min="0" max="1000" value="${Math.round(state().position * 1000)}"></div>` : ''}
    <button class="btn sec" id="reset-proef" type="button">Beginwaarden herstellen</button>
    ${id === 'rlc-serie' || id === 'rlc-parallel' ? '<button class="btn sec" id="naar-resonantie" type="button">Stel exact af op resonantie</button>' : ''}
    </section><section class="card"><h2>Meetwaarden</h2><dl class="proefmetingen" id="metingen"></dl></section>`;
}

const verdieping = {
  mazen: 'Schrijf de middenstroom als I₁ − I₂. Deel bij de knooppuntmethode elke spanningsval door zijn takweerstand en tel de takstromen met teken op.',
  rc: 'Tijdens een ontlading daalt U als e^(−t/τ). Energie daalt als e^(−2t/τ) doordat E = ½CU².',
  rl: 'In de stroomafbouw is Uₗ negatief en I nog positief. p = UₗI is dan negatief: de spoel levert energie terug.',
  'rlc-serie': 'De −3 dB-bandbreedte van de bronstroom bedraagt R/(2πL). De verhouding f₀/bandbreedte is Q.',
  'rlc-parallel': 'De susceptantie is ωC − 1/(ωL). Bij resonantie is deze nul. De impedantie is dan maximaal en gelijk aan R.',
  opamp: 'In dit model is de ingangsweerstand oneindig groot. De terugkoppelweerstanden kunnen wel stroom voeren.',
  filters: 'Bij een enkel RC-filter volgt uit |Zc| = R de afsnijfrequentie 1/(2πRC). Daar is de amplitudeverhouding 1/√2.',
  bjt: 'In het actieve gebied wordt Ic = βIb gebruikt. Verzadiging volgt hier zodra de lastlijn Uce = 0,2 V bereikt.',
  mosfet: 'Bij constante gatecapaciteit geldt Qg = CgUgs. In een echte MOSFET varieert de capaciteit en beïnvloedt Uds de gatelading.',
  diode: 'De werkpuntvergelijking is Ubron = 330 Ω × I + Udiode. De oplossing verschuift als de temperatuur de diodecurve verandert.',
  led: 'De geschatte golflengte in nm is 1240 gedeeld door de bandafstand in eV. Werkelijke leds hebben een emissieband.',
  emc: 'Het eenvoudige stoormodel bevat vier oneven harmonischen. Elke harmonische heeft een eigen koppelfactor en filterverzwakking.',
  onbalans: 'Bij een los sterpunt bepaal je de sterpuntfasor als het geleidingsgewogen gemiddelde van de bronfasoren.',
};

function lesson() {
  const p = proef(), i = state().step, topic = id;
  const [title, body, changes, position] = p.steps[i];
  const lessonId = `${id}-${i}`;
  const name = `elektronica-${lessonId}`;
  const settings = { ...defaults(p), ...changes };
  const part = p.details[0];
  help.animaties[name] = { naam: title, duur: 6000, fasen: 4, teken: phase => {
    const t = p.timing === 'stap' ? Math.min(1, position + phase * .78) :
      p.timing === 'periode' ? (position + phase) % 1 : position;
    const r = p.solve(settings, t);
    return {
      svg: part ? detail(topic, part, settings, r, phase) : circuit(topic, settings, r, phase),
      tekst: r.readings.slice(0, 3).map(([label, value, unit]) =>
        `${label}: ${typeof value === 'number' ? getal(value) : value} ${unit}`.trim()).join(' · '),
    };
  } };
  const hulp = heeftDragers(id) ? hulpteksten : { [lessonId]: { snap: `<p>Volg dezelfde toestand in het schema of de doorsnede. De waarden lopen mee.</p><div data-uh-anim="${name}"></div>`,
    meer: `<p>${verdieping[id]}</p>` } };
  return `<section class="card walk"><h2>Stap voor stap</h2><p>Stap ${i + 1} van ${p.steps.length}</p>
    <div class="wdots">${p.steps.map(([name], n) => `<button type="button" class="btn sec" aria-label="Stap ${n + 1}: ${name}"
      ${i === n ? 'aria-current="step"' : ''} data-step="${n}">${n + 1}</button>`).join('')}</div>
    <div class="wstep"><h3>${title}</h3><p>${body}</p></div>
    <div class="proefknoppen"><button type="button" class="btn sec" data-step="${i - 1}" ${i === 0 ? 'disabled' : ''}>← Vorige</button>
    <button type="button" class="btn" data-step="${i + 1}" ${i === p.steps.length - 1 ? 'disabled' : ''}>Volgende →</button>
    <button type="button" class="btn sec" id="speel-les">${lessonTimer === null ? 'Speel alles af' : 'Pauzeer uitleg'}</button></div>
    ${help.html(lessonId, hulp, { titel: title })}</section><section class="card"><h2>Meetwaarden</h2><dl class="proefmetingen" id="metingen"></dl></section>`;
}

function assessed() {
  const { level, index, answers } = state().exercise;
  const set = vraagvolgorde[level].map(i => vragen[id][i]);
  if (level === 'mbo') set[4] = rekenvragen[id];
  if (level === 'hbo') set.push(rekenvragen[id]);
  const score = answers.filter(Boolean).length;
  const levelSelect = `<label for="oefenniveau">Niveau</label> <select id="oefenniveau">
    ${[['vmbo', 'Vmbo · begrippen'], ['havo', 'Havo/vwo · verbanden'], ['mbo', 'Mbo · praktijk'], ['hbo', 'Hbo · verdieping']].map(([key, label]) =>
      `<option value="${key}" ${key === level ? 'selected' : ''}>${label}</option>`).join('')}</select>`;
  if (index >= set.length) return `<section class="card"><h2>${proef().title}</h2>${levelSelect}
    <p>${score} van ${set.length} vragen goed. ${score >= set.length - 1 ? 'Onderdeel beheerst.' : 'Bekijk de uitleg en probeer het nog eens.'}</p>
    <button type="button" class="btn" id="herhaal">Opnieuw oefenen</button></section>`;
  const [prompt, right, wrong, why] = set[index];
  const options = index % 2 === 0 ? [[right, true], [wrong, false]] : [[wrong, false], [right, true]];
  const answered = index in answers;
  const feedback = answered ? `<div class="fb ${answers[index] ? 'good' : 'bad'}" role="status"><strong>${answers[index] ? 'Goed!' : 'Niet goed.'}</strong> ${why}</div>
    <button type="button" class="btn" id="volgende-vraag">${index === set.length - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : '';
  return `<section class="card"><h2>${proef().title}</h2>${levelSelect}<p>Vraag ${index + 1} van ${set.length}</p>
    <h3 class="prompt">${prompt}</h3>${level === 'vmbo' ? '<p>Let op welke grootheid of richting verandert. Neem de andere instellingen gelijk.</p>' : ''}<div class="proefopties">${options.map(([label, correct]) =>
      `<button type="button" class="btn sec" data-answer="${correct}" ${answered ? 'disabled' : ''}>${label}</button>`).join('')}</div>${feedback}</section>`;
}

function context() {
  const p = proef(), s = state();
  if (mode === 'uitleg') {
    const [, , settings, time] = p.steps[s.step];
    return [{ ...defaults(p), ...settings }, time];
  }
  return [s.settings, s.position];
}

function measures(r) {
  if (!$('metingen')) return;
  $('metingen').innerHTML = r.readings.map(([label, number, unit]) =>
    `<dt>${label}</dt><dd>${typeof number === 'number' ? getal(number) : number} ${unit}</dd>`).join('');
}

function tables(r) {
  // Werk de onderliggende tabel alleen bij als de leerling die heeft geopend.
  if (!$('meetpunten').parentElement.open) return;
  $('meetpunten').innerHTML = r.graphs.map(g => {
    const headings = g.spectrum ? ['Frequentie (Hz)', 'Storing (mV piek)'] : [
      `${g.label} (${g.unit})`, ...g.lines.map(l => `${l.label} (${l.unit})`),
    ];
    const values = g.spectrum ?? Array.from({ length: 9 }, (_, i) => {
      const x = g.log ? g.min * (g.max / g.min) ** (i / 8) : g.min + (g.max - g.min) * i / 8;
      return [x, ...g.lines.map(l => l.value(x))];
    });
    return `<table><thead><tr>${headings.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>${values.map(row => `<tr>${row.map(v => `<td>${getal(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }).join('');
}

function paint() {
  if (mode === 'oefenen') return;
  const [settings, t] = context(), r = proef().solve(settings, t);
  const position = mode === 'uitleg' ? t : phase;
  $('schema').innerHTML = circuit(id, settings, r, position);
  const selected = state().selected;
  $('doorsnede').hidden = !selected;
  $('beeld').classList.toggle('dragers-eerst', heeftDragers(id));
  if (selected && heeftDragers(id)) toonDragers(settings, r);
  else {
    dragers = null;
    if (selected) $('doorsnede').innerHTML = detail(id, selected, settings, r, position);
  }
  $('grafieken').innerHTML = r.graphs.map((g, i) => `<figure><figcaption>${g.spectrum ? 'Frequentiespectrum' : g.label === 'Tijd'
    ? 'Momentwaarden' : g.label === 'Frequentie' ? (id === 'filters' ? 'Bodeplot' : 'Resonantiekromme') : 'Karakteristiek'}</figcaption>
    ${graph(g, g.cursor ?? (i === 0 ? r.cursor : undefined))}</figure>`).join('') +
    (id.startsWith('rlc-') ? `<figure><figcaption>Fasoren</figcaption>${phasor(r.angle, r.angle * 180 / Math.PI)}</figure>` :
      id === 'onbalans' ? `<figure><figcaption>Stroomfasoren</figcaption>${neutralPhasor(r)}</figure>` : '');
  $('meetpunten').parentElement.hidden = r.graphs.length === 0;
  latest = r;
  measures(r);
  tables(r);
  if ($('tijd')) $('tijd').value = Math.round(t * 1000);
}

/** Doorsnede met losse elektronen en gaten. Het canvas blijft staan; alleen de toestand verandert. */
function toonDragers(settings, r) {
  if (!dragers || dragers.id !== id) {
    $('doorsnede').innerHTML = `<div class="dragers"><canvas role="img" aria-label="Doorsnede: ${proef().details[0]}"></canvas></div>
      <p class="dragertekst"></p><p class="dragerlegenda"><span class="elektron">elektron</span><span class="gat">gat</span><span class="min">− en</span><span class="plus">+ vaste ladingen</span></p>`;
    dragers = { id, sim: maakDragers(id), doek: $('doorsnede').querySelector('canvas'), tekst: $('doorsnede').querySelector('.dragertekst') };
    zetDragers(id, dragers.sim, settings, r);
    dragers.sim.reset();
    for (let i = 0; i < 60; i++) dragers.sim.stap(.05);
  }
  zetDragers(id, dragers.sim, settings, r);
  // Zonder beweging, of buiten beeld, hoort de tekening meteen bij de nieuwe instelling.
  if (clock.paused || !allowed()) for (let i = 0; i < 80; i++) dragers.sim.stap(.05);
  const zin = vertelDragers(id, r);
  if (dragers.tekst.textContent !== zin) dragers.tekst.textContent = zin;
  tekenDoorsnede();
}

function tekenDoorsnede() {
  const { doek, sim } = dragers, W = doek.clientWidth, H = doek.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
  if (!W) return;
  if (doek.width !== Math.round(W * dpr) || doek.height !== Math.round(H * dpr)) { doek.width = Math.round(W * dpr); doek.height = Math.round(H * dpr); }
  const c = doek.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  tekenDragers(dragers.id, c, W, H, sim);
}

function syncFields() {
  if (mode !== 'vrij' || id !== 'opamp') return;
  const { kind } = state().settings;
  $('veld-reference').closest('.proefveld').hidden = kind !== 'comp';
  $('veld-ratio').closest('.proefveld').hidden = kind !== 'inv' && kind !== 'niet';
}

function show() {
  stopFrame();
  const freeMode = mode === 'vrij';
  $('proef').value = id;
  tabs.forEach(button => {
    const current = button.dataset.tab === mode;
    button.setAttribute('aria-selected', String(current));
    button.tabIndex = current ? 0 : -1;
  });
  $('werkblad').setAttribute('aria-labelledby', `tab-${mode}`);
  $('werkblad').innerHTML = freeMode ? free() : mode === 'uitleg' ? lesson() : assessed();
  $('viewer').hidden = mode === 'oefenen';
  syncFields();
  $('legenda').textContent = id === 'emc' ? 'Gestreept: veldkoppeling. Doorgetrokken: fysieke verbinding.' :
    'Blauwe pijlen: conventionele stroom. Oranje: elektrisch veld. Paars: magnetisch veld.';
  $('detailknoppen').hidden = !proef().details.length;
  $('detailknoppen').innerHTML = proef().details.map(label => `<button class="chipbtn" type="button" data-detail="${label}"
    aria-controls="doorsnede" aria-expanded="${state().selected === label}">${label}</button>`).join('');
  history.replaceState(null, '', `#${id}/${mode}`);
  help.koppel({});
  paint();
  startFrame();
}

function stopFrame() {
  if (frame !== null) clock.cancelFrame(frame);
  frame = null;
  last = null;
}

function allowed() {
  const beweegt = mode === 'vrij' ? !state().scrubbing : mode === 'uitleg' && dragers !== null;
  return beweegt && visible && !document.hidden && !reduced.matches;
}

function startFrame() {
  if (frame === null && allowed()) frame = clock.frame(tick);
}

function tick(now) {
  frame = null;
  if (!allowed()) return;
  const dt = last === null ? 0 : Math.min(100, now - last);
  last = now;
  if (dragers) {
    dragers.sim.stap(dt / 1000);
    tekenDoorsnede();
  }
  if (mode === 'uitleg') { startFrame(); return; }       // het schema staat stil bij het moment van de stap
  phase = (phase + dt / 1600) % 1;
  const p = proef(), s = state();
  if (p.timing === 'stap') s.position = Math.min(1, s.position + dt / 6500);
  if (p.timing === 'periode') s.position = (s.position + dt / 4000) % 1;
  if (now - lastPaint > 60) { paint(); lastPaint = now; }
  startFrame();
}

const visibleViews = new Map();
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) visibleViews.set(entry.target, entry.intersectionRatio >= .15);
  visible = [...visibleViews.values()].some(Boolean);
  if (visible) startFrame();
  else stopFrame();
}, { threshold: .15 });
observer.observe($('schema'));
observer.observe($('doorsnede'));

addEventListener('resize', () => { if (dragers) tekenDoorsnede(); });
document.addEventListener('visibilitychange', () => document.hidden ? stopFrame() : startFrame());
reduced.addEventListener('change', () => reduced.matches ? stopFrame() : startFrame());
clock.restart = () => {
  dragers = null;
  state().position = 0;
  state().scrubbing = false;
  phase = 0;
  paint();
  startFrame();
};

function stopLesson() {
  if (lessonTimer === null) return;
  clock.clear(lessonTimer);
  lessonTimer = null;
}

function switchMode(next, focus = false) {
  stopLesson();
  mode = next;
  show();
  if (focus) $(`tab-${mode}`).focus();
}

document.querySelector('.tabs').addEventListener('click', event => {
  const button = event.target.closest('[data-tab]');
  if (button) switchMode(button.dataset.tab);
});
document.querySelector('.tabs').addEventListener('keydown', event => {
  const key = event.key, n = modes.indexOf(mode);
  const target = { ArrowLeft: (n + 2) % 3, ArrowRight: (n + 1) % 3, Home: 0, End: 2 }[key];
  if (target === undefined) return;
  event.preventDefault();
  switchMode(modes[target], true);
});

$('proef').addEventListener('change', event => {
  stopLesson();
  id = event.target.value;
  show();
});

window.addEventListener('hashchange', () => {
  const [topic, tab] = location.hash.slice(1).split('/');
  if (Object.hasOwn(proeven, topic) && modes.includes(tab)) {
    id = topic;
    switchMode(tab);
  }
});

$('detailknoppen').addEventListener('click', event => {
  const button = event.target.closest('[data-detail]');
  if (!button) return;
  const part = button.dataset.detail;
  state().selected = state().selected === part ? '' : part;
  $('detailknoppen').querySelectorAll('button').forEach(b =>
    b.setAttribute('aria-expanded', String(b.dataset.detail === state().selected)));
  paint();
});
$('meetpunten').parentElement.addEventListener('toggle', () => { if (latest) tables(latest); });

$('werkblad').addEventListener('input', ({ target }) => {
  if (target.id === 'tijd') {
    state().scrubbing = true;
    stopFrame();
    clock.pause(true);
    state().position = Number(target.value) / 1000;
    paint();
    return;
  }
  const key = target.dataset.setting;
  if (!key) return;
  const field = proef().fields.find(f => f.key === key);
  const value = field.options ? field.options.find(([v]) => String(v) === target.value)[0] : Number(target.value);
  state().settings[key] = value;
  syncFields();
  if (!field.options) $(`waarde-${key}`).value = `${getal(value)} ${field.unit}`;
  if (proef().timing === 'stap') state().position = 0;
  paint();
  startFrame();
});

$('werkblad').addEventListener('change', ({ target }) => {
  if (target.id !== 'oefenniveau') return;
  state().exercise = { level: target.value, index: 0, answers: [] };
  show();
  $('oefenniveau').focus();
});

$('werkblad').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.id === 'reset-proef') {
    state().settings = defaults(proef());
    state().position = 0;
    state().scrubbing = false;
    show();
    $('reset-proef').focus();
  } else if (button.id === 'naar-resonantie') {
    state().settings.frequency = latest.f0;
    show();
    $('naar-resonantie').focus();
  } else if (button.dataset.step !== undefined) {
    stopLesson();
    state().step = Number(button.dataset.step);
    show();
    document.querySelector('[aria-current=step]').focus();
  } else if (button.id === 'speel-les') {
    if (lessonTimer !== null) stopLesson();
    else {
      state().step = 0;
      clock.pause(false);
      lessonTimer = clock.interval(() => {
        if (state().step + 1 === proef().steps.length) stopLesson();
        else state().step++;
        show();
      }, 4500);
    }
    show();
    $('speel-les').focus();
  } else if (button.dataset.answer !== undefined) {
    state().exercise.answers[state().exercise.index] = button.dataset.answer === 'true';
    show();
    $('volgende-vraag').focus();
  } else if (button.id === 'volgende-vraag') {
    state().exercise.index++;
    show();
    $('werkblad').querySelector('[data-answer], #herhaal').focus();
  } else if (button.id === 'herhaal') {
    Object.assign(state().exercise, { index: 0, answers: [] });
    show();
    $('werkblad').querySelector('[data-answer]').focus();
  }
});

// De gedeelde pauzeknop hervat ook na handmatig kiezen van een tijdstip.
document.addEventListener('click', event => {
  if (event.target.closest('.uh-knop') && lessonTimer !== null) {
    stopLesson();
    $('speel-les').textContent = 'Speel alles af';
  }
  if (event.target.closest('[data-animatie-pauze]') && !clock.paused) {
    state().scrubbing = false;
    startFrame();
  }
});

show();
