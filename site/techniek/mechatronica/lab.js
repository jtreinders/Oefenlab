export const levels = ['Basis', 'Gevorderd', 'Verdieping'];
export function fmt(n, digits = 2) {
  const value = Math.abs(n) < .5 * 10 ** -digits ? 0 : n;
  return value.toLocaleString('nl-NL', {maximumFractionDigits: digits});
}
export const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
export const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

export function node(tag, text, props = {}) {
  const element = Object.assign(document.createElement(tag), props);
  if (text !== undefined) element.textContent = text;
  return element;
}
export function button(text, action, primary = false) {
  const b = node('button', text, {type: 'button', className: primary ? 'btn' : 'btn sec'});
  b.addEventListener('click', action);
  return b;
}
export function select(parent, text, options, value, change) {
  const label = node('label', text);
  const input = node('select', undefined, {ariaLabel:text});
  for (const [key, title] of options) input.add(new Option(title, key));
  input.value = value;
  input.onchange = () => change(input.value);
  label.append(input);
  parent.append(label);
  return input;
}
export function range(parent, text, min, max, step, value, change, unit = '') {
  const label = node('label');
  const name = node('span', text);
  const readout = node('span', '', {className: 'readout', ariaHidden: 'true'});
  const input = node('input', undefined, {type: 'range', min, max, step, value, ariaLabel: text});
  const update = () => {
    readout.textContent = fmt(input.valueAsNumber, 3) + ' ' + unit;
    input.setAttribute('aria-valuetext', readout.textContent.trim());
  };
  input.oninput = () => { update(); change(input.valueAsNumber); };
  update();
  label.append(name, readout, input);
  parent.append(label);
  return next => { input.value = next; update(); };
}
export function svg(parent, label, viewBox = '0 0 640 360') {
  const image = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  image.setAttribute('role', 'img');
  image.setAttribute('aria-label', label);
  image.setAttribute('viewBox', viewBox);
  parent.append(image);
  return image;
}
export function readings(parent, entries) {
  parent.replaceChildren(...entries.map(([key, value]) => {
    const cell = node('div');
    cell.append(node('dt', key), node('dd', value));
    return cell;
  }));
}
function safeStorage(key, value) {
  try {
    if (value) localStorage.setItem(key, JSON.stringify(value));
    else return JSON.parse(localStorage.getItem(key)) || {};
  } catch {}
  return {};
}
const tabs = {oefen: 'Oefenen', vrij: 'Vrij proberen', uitleg: 'Uitleg'};

export function start(modules) {
  const key = document.body.dataset.lab + '_2c';
  const saved = safeStorage(key);
  const get = id => document.getElementById(id);
  const cache = new Map();
  const selectors = get('selectors');
  const work = get('work');
  const visual = get('visual');
  const levelDefault = levels.includes(saved.level) ? saved.level : levels[0];
  const initialModule = modules.find(m => m.id === saved.module) ?? modules[0];
  let active;
  let previous;
  let tab = 'vrij';
  const nav = [...document.querySelectorAll('[data-tab]')];
  const moduleSelect = select(selectors, 'Onderdeel', modules.map(m => [m.id, m.title]), initialModule.id,
    id => navigate(id, tab));
  const levelSelect = select(selectors, 'Onderwijsniveau', levels.map((l,i) => [l, l + [' · vmbo en mbo 2–3',' · mbo 4 en havo/vwo',' · hbo'][i]]),
    levelDefault, () => render());
  function navigate(id, nextTab) {
    const hash = '#' + id + '/' + nextTab;
    if (location.hash === hash) render();
    else location.hash = hash;
  }
  for (const [i, b] of nav.entries()) {
    b.onclick = () => navigate(moduleSelect.value, b.dataset.tab);
    b.onkeydown = event => {
      const index = {ArrowLeft: (i+2)%3, ArrowRight:(i+1)%3, Home:0, End:2}[event.key];
      if (index === undefined) return;
      event.preventDefault();
      nav[index].focus();
      nav[index].click();
    };
  }
  function context(m) {
    if (!cache.has(m.id)) {
      const controls = node('div', undefined, {className:'mc-controls'});
      const stage = node('div', undefined, {className:'mc-stage'});
      const meter = node('dl', undefined, {className:'mc-readings'});
      const status = node('p', '', {className:'mc-status', role:'status'});
      const actions = node('div', undefined, {className:'mc-actions'});
      const figure = node('div');
      const plots = node('div');
      const graphPanel = node('details', undefined, {className:'mc-plots'});
      graphPanel.open = matchMedia('(min-width:880px)').matches;
      graphPanel.append(node('summary','Grafieken'), plots);
      figure.append(stage, actions, status, meter, graphPanel);
      const controller = m.mount({controls, stage, meter, status, actions, plots}) ?? {};
      graphPanel.hidden = !plots.hasChildNodes();
      cache.set(m.id, {controls, figure, controller, explanation:0, attempts: new Map()});
    }
    return cache.get(m.id);
  }
  function render() {
    const [id, mode] = location.hash.slice(1).split('/');
    const module = modules.find(m => m.id === id) ?? initialModule;
    const nextTab = Object.hasOwn(tabs, mode) ? mode : 'vrij';
    active = context(module);
    if (previous !== active || tab !== nextTab) previous?.controller.pause?.();
    previous = active;
    tab = nextTab;
    moduleSelect.value = module.id;
    const level = levels.indexOf(levelSelect.value);
    safeStorage(key, {module: module.id, level: levelSelect.value, progress: saved.progress});
    for (const b of nav) {
      const selected = b.dataset.tab === tab;
      b.setAttribute('aria-selected', selected);
      b.tabIndex = selected ? 0 : -1;
    }
    work.setAttribute('aria-labelledby', 'tab-' + tab);
    get('module-title').textContent = module.title;
    get('module-summary').textContent = module.summary;
    work.replaceChildren();
    if (visual.firstChild !== active.figure) visual.replaceChildren(active.figure);
    const card = node('section', undefined, {className:'card'});
    work.append(card);
    active.controller.mode?.(tab, level);
    if (tab === 'vrij') {
      const help = node('details', undefined, {className:'mc-help'});
      help.append(node('summary','? Hulp bij dit onderdeel'),node('p',module.steps[0][1]));
      card.append(node('h2', module.action ?? 'Bedien de simulatie'), help, active.controls);
    } else if (tab === 'uitleg') {
      const steps = module.steps;
      const draw = () => {
        const step = active.explanation;
        const row = node('div', undefined, {className:'mc-actions'});
        const back = button('Vorige stap', () => { active.explanation--; draw(); rowFocus('Vorige stap'); });
        const next = button('Volgende stap', () => { active.explanation++; draw(); rowFocus('Volgende stap'); }, true);
        back.disabled = step === 0;
        next.disabled = step === steps.length - 1;
        row.append(back, next);
        card.replaceChildren(node('h2', 'Stap voor stap'), node('p', 'Stap ' + (step + 1) + ' van ' + steps.length),
          node('h3', steps[step][0]), node('p', steps[step][1]), row);
        active.controller.explain?.(step);
      };
      const rowFocus = label => {
        const buttons = [...card.querySelectorAll('button')];
        (buttons.find(b => b.textContent === label && !b.disabled) ?? buttons.find(b => !b.disabled))?.focus();
      };
      draw();
    } else if (active.controller.practice) {
      card.append(node('h2', 'Onderzoeksopdracht'), active.controls);
    } else {
      exercises(card, module, active, level, saved, () =>
        safeStorage(key, {module:module.id, level:levelSelect.value, progress:saved.progress}));
      const details = node('details', undefined, {className:'card'});
      details.append(node('summary', 'Simulatie bedienen'), active.controls);
      work.append(details);
    }
    active.controller.redraw?.();
  }
  window.addEventListener('hashchange', render);
  render();
}

// Each item has its own concept, distractors and explanatory feedback.
export function bank(text) {
  return text.trim().split('\n').map(line => {
    const [prompt, correct, wrong1, wrong2, feedback] = line.split(' | ');
    return {prompt, correct, options:[correct, wrong1, wrong2], feedback};
  });
}
function exercises(card, module, active, level, saved, save) {
  const questions = module.questions;
  const order = questions.map((_,i)=>i);
  if (level > 0) order.unshift(...order.splice(level === 1 ? 2 : 5));
  const state = active.attempts.get(level) ?? {index:0, answers:{}};
  active.attempts.set(level, state);
  const progressKey = module.id + '-' + level;
  const draw = (focus = false) => {
    const index = order[state.index];
    const q = questions[index];
    const heading = node('h2', 'Opdracht ' + (state.index + 1) + ' van ' + questions.length, {tabIndex:-1});
    const feedback = node('p', '', {className:'fb', role:'status'});
    card.replaceChildren(heading);
    if (!q) {
      heading.textContent = 'Resultaat';
      const firstTry = Object.values(state.answers).filter(a => a.correct && a.tries === 1).length;
      saved.progress ??= {};
      const best = Math.max(firstTry, saved.progress[progressKey] ?? 0);
      saved.progress[progressKey] = best;
      save();
      card.append(node('p', firstTry + ' van ' + questions.length + ' direct goed. Beste ronde: ' + best + '.'),
        button('Opnieuw oefenen', () => { Object.assign(state,{index:0, answers:{}}); draw(true); }, true));
    } else {
      const answer = state.answers[index] ??= {tries:0};
      const form = node('form');
      const field = node('fieldset');
      field.append(node('legend', q.prompt));
      for (let i=0; i<q.options.length; i++) {
        const option = q.options[(i + index + level) % q.options.length];
        const label = node('label', undefined, {className:'mc-option'});
        const input = node('input', undefined, {type:'radio', name:'answer', value:option,
          checked:answer.selected === option, disabled:!!answer.correct, required:true});
        input.onchange = () => { answer.selected = option; };
        label.append(input, node('span', option));
        field.append(label);
      }
      const actions = node('div', undefined, {className:'mc-actions'});
      const check = node('button', 'Controleer', {type:'submit', className:'btn', disabled:!!answer.correct});
      const hint = button('Hint', () => {
        feedback.className = 'fb hint';
        feedback.textContent = level===0 ? module.steps[0][1] : 'Probeer het in de simulatie of lees de bijbehorende uitleg.';
      });
      const next = button(state.index + 1 === questions.length ? 'Bekijk resultaat' : 'Volgende', () => {
        state.index++; draw(true);
      });
      next.hidden = !answer.correct;
      // Eerste fout: alleen een aanwijzing. Vanaf de tweede fout: het goede antwoord met uitleg.
      const response = () => answer.correct ? 'Goed. ' + q.feedback
        : answer.tries < 2 ? 'Nog niet goed. Lees de vraag en de keuzes nog eens. Kies Hint als je vastloopt, en probeer opnieuw.'
        : 'Nog niet goed. Het goede antwoord is: ' + q.correct + '. ' + q.feedback;
      if (answer.tries) {
        feedback.classList.add(answer.correct?'good':'bad');
        feedback.textContent = response();
      }
      form.onsubmit = event => {
        event.preventDefault();
        if (answer.correct) return;
        answer.tries++;
        answer.correct = answer.selected === q.correct;
        feedback.className = 'fb ' + (answer.correct ? 'good' : 'bad');
        feedback.textContent = response();
        if (answer.correct) {
          field.disabled = true;
          check.disabled = true;
          next.hidden = false;
          next.focus();
        }
      };
      actions.append(check, hint, next);
      form.append(field, actions, feedback);
      card.append(form);
    }
    if (focus) heading.focus();
  };
  draw();
}
