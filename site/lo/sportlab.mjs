export const $ = (selector, root = document) => root.querySelector(selector);
const formats = new Map();
export function fmt(n, digits = 1) {
  if (!formats.has(digits)) formats.set(digits, new Intl.NumberFormat('nl-NL', {maximumFractionDigits: digits}));
  return formats.get(digits).format(n);
}
export const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const tabNames = ['oefen', 'vrij', 'uitleg'];
const helpNames = ['Met hulp', 'Minder hulp', 'Zelfstandig'];

export function range(label, min, max, step, value, unit, update) {
  const box = document.createElement('label');
  box.className = 'sport-field';
  box.innerHTML = `<span>${label} · <output></output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}">
    <span class="bounds" aria-hidden="true"><span>${fmt(min)} ${unit}</span><span>${fmt(max)} ${unit}</span></span>`;
  const input = $('input', box);
  const output = $('output', box);
  input.setAttribute('aria-label', label);
  const show = () => {
    const text = `${fmt(input.valueAsNumber, 3)}${unit === '°' ? '' : ' '}${unit}`.trim();
    output.value = text;
    input.setAttribute('aria-valuetext', text);
  };
  input.oninput = () => { show(); update(input.valueAsNumber); };
  show();
  return box;
}

export function selectField(label, options, value, update) {
  const box = document.createElement('label');
  box.className = 'sport-field';
  box.append(label);
  const select = document.createElement('select');
  select.setAttribute('aria-label', label);
  for (const [key, name] of options) select.add(new Option(name, key));
  select.value = value;
  select.onchange = () => update(select.value);
  box.append(select);
  return box;
}

export function metrics(container, description, values = []) {
  container.innerHTML = `<p class="sport-caption">${description}</p>${values.length ? `<dl class="sport-data">${values.map(
    ([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>` : ''}`;
}

export function focusHeading(root) {
  const heading = $('h2, h3', root);
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({preventScroll: true});
}

export function startLab({id, modules, connect, sources, reflection}) {
  const picker = $('#onderdeel');
  const pickerCard = $('#onderdeelkaart');
  const sections = Object.fromEntries(tabNames.map(name => [name, $('#' + name)]));
  const buttons = tabNames.map(name => $('#' + name + '-tab'));
  const viewer = $('#beeld');
  const measure = $('#meetwaarden');
  const hash = () => location.hash.slice(1).split('/');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let tab = 'vrij', module = modules[0], step = 0, round = null, automatic = null;
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(id + '-voortgang')) || {}; } catch {}
  for (const item of modules) picker.add(new Option(item.name, item.id));
  $('#modelgrenzen').innerHTML = sources;
  const controller = connect(viewer, measure);

  function chooseFromHash() {
    const [key, mode] = hash();
    const next = modules.find(item => item.id === key) || modules[0];
    if (module !== next) step = 0;
    module = next;
    tab = tabNames.includes(mode) ? mode : 'vrij';
    stopExplanation();
    render();
  }

  function go(picked, mode) {
    const target = `#${picked.id}/${mode}`;
    if (location.hash === target) return;
    history.pushState(null, '', target);
    chooseFromHash();
  }

  picker.onchange = () => go(modules.find(item => item.id === picker.value), tab);
  $('#vorig-onderdeel').onclick = () => go(modules[modules.indexOf(module) - 1], tab);
  $('#volgend-onderdeel').onclick = () => go(modules[modules.indexOf(module) + 1], tab);
  window.addEventListener('hashchange', chooseFromHash);
  buttons.forEach((button, index) => {
    button.onclick = () => go(module, tabNames[index]);
    button.onkeydown = event => {
      const offsets = {ArrowLeft: -1, ArrowRight: 1};
      if (!(event.key in offsets) && !['Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (index + offsets[event.key] + 3) % 3;
      go(module, tabNames[next]);
      buttons[next].focus();
    };
  });

  function render() {
    buttons.forEach((button, index) => {
      const active = tabNames[index] === tab;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      sections[tabNames[index]].hidden = !active;
    });
    picker.value = module.id;
    pickerCard.hidden = tab === 'oefen' && !!round;
    $('#vorig-onderdeel').disabled = module === modules[0];
    $('#volgend-onderdeel').disabled = module === modules.at(-1);
    if (tab === 'vrij') renderFree();
    if (tab === 'uitleg') renderExplanation();
    if (tab === 'oefen') renderPractice();
    updateViewer();
  }

  function updateViewer() {
    controller.show(tab === 'oefen' && round ? round.module : module, tab, step, !!round);
  }

  function renderFree() {
    const root = sections.vrij;
    root.innerHTML = `<section class="card">
      <div class="kop"><h2>${module.name}</h2><details class="info"><summary aria-label="Hulp">?</summary><div>${module.help}</div></details></div>
      <p>${module.intro}</p><div class="sport-controls" id="instellingen"></div>
      <button type="button" class="btn sec sport-naar-beeld">Naar het beeld ↑</button></section>
      ${module.task ? `<section class="card"><h3>Onderzoek</h3><p>${module.task}</p></section>` : ''}`;
    controller.controls($('#instellingen', root), module);
    $('.sport-naar-beeld', root).onclick = () => {
      viewer.tabIndex = -1;
      viewer.focus({preventScroll:true});
      viewer.scrollIntoView({block:'start'});
    };
  }

  function stopExplanation() {
    clearInterval(automatic);
    automatic = null;
  }

  function renderExplanation(focus) {
    const root = sections.uitleg;
    const steps = module.steps;
    const entry = steps[step];
    root.innerHTML = `<div class="card walk"><h2>Stap voor stap</h2>
      <p class="hand">Stap ${step + 1} van ${steps.length}</p>
      <div class="wdots" role="group" aria-label="Uitlegstappen">${steps.map(([title], i) =>
        `<button type="button" data-step="${i}" aria-label="Stap ${i + 1}: ${title}" ${i === step ? 'aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
      <div class="wstep" aria-live="polite"><h3>${entry[0]}</h3><p>${entry[1]}</p></div>
      <div class="sport-actions">
        <button type="button" class="btn sec" id="stap-terug" ${step === 0 ? 'disabled' : ''}>← Vorige</button>
        <button type="button" class="btn" id="stap-verder" ${step === steps.length - 1 ? 'disabled' : ''}>Volgende →</button>
        ${reduce.matches ? '' : `<button type="button" class="btn sec" id="alle-stappen">${automatic ? 'Pauzeren' : 'Speel alles af'}</button>`}
      </div></div>`;
    function change(next, target) {
      stopExplanation();
      step = clamp(next, 0, steps.length - 1);
      renderExplanation(target);
      updateViewer();
    }
    root.querySelectorAll('[data-step]').forEach(button => button.onclick = () => change(+button.dataset.step, '[aria-current=step]'));
    $('#stap-terug').onclick = () => change(step - 1, '#stap-terug');
    $('#stap-verder').onclick = () => change(step + 1, '#stap-verder');
    $('.wdots', root).onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      change(step + (event.key === 'ArrowRight' ? 1 : -1), '[aria-current=step]');
    };
    const play = $('#alle-stappen');
    if (play) play.onclick = () => {
      if (automatic) stopExplanation();
      else {
        step = 0;
        updateViewer();
        automatic = setInterval(() => {
          if (step === steps.length - 1) stopExplanation();
          else { step++; updateViewer(); }
          renderExplanation(document.activeElement.id === 'alle-stappen' ? '#alle-stappen' : null);
        }, 5200);
      }
      renderExplanation('#alle-stappen');
    };
    if (focus) {
      const target = $(focus, root);
      (target && !target.disabled ? target : $('[aria-current=step]', root)).focus({preventScroll: true});
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && automatic) { stopExplanation(); renderExplanation(); }
  });

  function renderPractice() {
    const root = sections.oefen;
    if (!round) {
      root.innerHTML = `<section class="card"><h2>Leerpad</h2><p>Zes vragen per ronde. Na vijf foutloze antwoorden beheers je dit onderdeel.</p>
        <ol class="path">${modules.map((item, index) => `<li class="${item === module ? 'next' : ''}"><span class="lvnum">${progress[item.id] >= 5 ? '✓' : index + 1}</span>
          <div class="lvtxt"><strong>${item.name}</strong><span class="small">${progress[item.id] ? `Beste ronde: ${progress[item.id]} van 6 foutloos` : 'Nog geen ronde afgerond'}</span></div>
          <button type="button" class="btn sec" data-start="${item.id}">Start<span class="sr-only"> ${item.name}</span></button></li>`).join('')}</ol></section>`;
      root.querySelectorAll('[data-start]').forEach(button => button.onclick = () => {
        const picked = modules.find(item => item.id === button.dataset.start);
        const positions = picked.questions.map(() => Math.floor(Math.random() * 3));
        round = {module:picked, i:0, correct:0, support:0, streak:0, missed:false, picked:null,
          feedback:'', feedbackKind:'', solved:false, positions};
        render();
        focusHeading(root);
      });
      if (reflection) reflection(root, module);
      return;
    }
    if (round.i === 6) {
      root.innerHTML = `<section class="card"><h2>Resultaat</h2><p>${round.correct} van 6 foutloos. <strong>${round.correct >= 5 ? 'Onderdeel beheerst.' : 'Oefen dit onderdeel nog een keer.'}</strong></p>
        <button type="button" class="btn" id="stop-ronde">Naar het leerpad</button></section>`;
    } else {
      const [prompt, answer, wrong1, wrong2, hint, why] = round.module.questions[round.i];
      const index = round.positions[round.i];
      const answers = [wrong1, wrong2];
      answers.splice(index, 0, answer);
      root.innerHTML = `<section class="card step"><p class="qhead">${round.module.name} · vraag ${round.i + 1} van 6</p>
        <h2><span class="num">${round.i + 1}</span> ${prompt}</h2>
        <p class="hand">${round.i < 3 ? 'Basis' : 'Toepassing'} · ${helpNames[round.support]}</p>
        ${round.support === 0 ? `<p class="hand">${hint}</p>` : ''}
        <form class="sport-qform"><fieldset ${round.solved ? 'disabled' : ''}><legend>Kies een antwoord</legend>
          ${answers.map((option, i) => `<label class="sport-choice"><input type="radio" name="antwoord" value="${i}" ${round.picked === i ? 'checked' : ''} required>${option}</label>`).join('')}</fieldset>
          <div class="sport-actions">
            <button type="submit" class="btn" ${round.solved ? 'disabled' : ''}>Controleer</button>
            ${round.support > 0 && !round.solved ? '<button type="button" class="btn sec" id="vraaghint">Hint</button>' : ''}
            ${round.solved ? `<button type="button" class="btn sec" id="volgende-vraag">${round.i === 5 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : ''}
            <button type="button" class="btn sec" id="stop-ronde">Stoppen</button>
          </div><div class="fb ${round.feedbackKind}" id="vraagfb" role="status">${round.feedback}</div></form></section>`;
      const feedback = $('#vraagfb');
      $('form', root).onchange = event => { round.picked = Number(event.target.value); };
      $('form', root).onsubmit = event => {
        event.preventDefault();
        if (round.solved) return;
        round.solved = round.picked === index;
        if (round.solved) {
          if (!round.missed) round.correct++;
          round.streak = round.missed ? 0 : round.streak + 1;
          round.feedback = `<strong>Goed.</strong> ${why}`;
          round.feedbackKind = 'good';
          renderPractice();
          $('#volgende-vraag').focus({preventScroll: true});
        } else {
          round.missed = true;
          round.feedback = `<strong>Probeer opnieuw.</strong> ${hint}`;
          feedback.className = 'fb bad';
          round.feedbackKind = 'bad';
          feedback.innerHTML = round.feedback;
        }
      };
      const hintButton = $('#vraaghint');
      if (hintButton) hintButton.onclick = () => {
        round.feedback = `<strong>Hint.</strong> ${hint}`;
        feedback.className = 'fb hint';
        round.feedbackKind = 'hint';
        feedback.innerHTML = round.feedback;
      };
      const next = $('#volgende-vraag');
      if (next) next.onclick = () => {
        if (round.missed) round.support = Math.max(0, round.support - 1);
        else if (round.streak >= (round.support === 0 ? 2 : 3)) {
          round.support = Math.min(2, round.support + 1);
          round.streak = 0;
        }
        Object.assign(round, {i: round.i + 1, picked: null, missed: false, solved: false, feedback: '', feedbackKind:''});
        if (round.i === 6) {
          progress[round.module.id] = Math.max(progress[round.module.id] || 0, round.correct);
          try { localStorage.setItem(id + '-voortgang', JSON.stringify(progress)); } catch {}
        }
        renderPractice();
        focusHeading(root);
      };
    }
    $('#stop-ronde').onclick = () => { round = null; render(); focusHeading(root); };
  }
  chooseFromHash();
}
