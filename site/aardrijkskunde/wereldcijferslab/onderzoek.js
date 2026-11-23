import {formatNumber} from './berekeningen.js';
import {buildQuestions, checkAnswer} from './opdrachten.js';
import {button, element, selectField} from './interface.js';

const storeKey = 'wereldcijferslab-onderzoek-v1';
const levels = [['vmbo', 'Vmbo-TL'], ['advanced', 'Havo/vwo']];
const judgements = {
  correct: ['✓', 'Goed!', 'goed'],
  incorrect: ['✗', 'Probeer opnieuw.', 'fout'],
  empty: ['!', 'Geef eerst een antwoord.', 'info'],
  invalid: ['!', 'Vul een getal in.', 'info'],
  hint: ['?', 'Hint', 'hint'],
};

function message(type, text = '') {
  const [icon, title, style] = judgements[type];
  return element('div', {class: `ol-feedback is-${style}`},
    element('span', {class: 'ol-fb-icon', 'aria-hidden': 'true'}, icon),
    element('p', {}, element('strong', {}, title), text ? ` ${text}` : ''));
}

function orderedAnswers(task, index) {
  const options = [...task.distractors];
  options.splice(index % (options.length + 1), 0, task.correct);
  return options;
}

export function mountResearch(container, data, openIndicator) {
  const questions = buildQuestions(data);
  let level = 'vmbo';
  let positions = {vmbo: 0, advanced: 0};
  let progress = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey));
    if (saved?.revision === data.snapshot.retrieved && saved.progress && saved.positions) {
      level = Object.hasOwn(questions, saved.level) ? saved.level : level;
      positions = saved.positions;
      progress = saved.progress;
    }
  } catch {
    // De werkvorm blijft bruikbaar zonder opslag.
  }

  function save() {
    try {
      localStorage.setItem(storeKey, JSON.stringify({revision: data.snapshot.retrieved, level, positions, progress}));
    } catch {
      // Voortgang blijft beschikbaar zolang het tabblad open is.
    }
  }

  function render(moveFocus = false) {
    const group = questions[level];
    const index = Math.max(0, Math.min(group.length - 1, Number(positions[level]) || 0));
    const task = group[index];
    const state = progress[task.id] ??= {answer: '', hinted: false, outcome: null, solved: false};
    const prompt = element('h3', {class: 'exercise-prompt', tabindex: '-1'}, task.prompt);
    const status = element('div', {role: 'status'});
    const form = element('form', {'aria-label': 'Antwoord'});
    const numeric = 'solution' in task;

    if (numeric) {
      const input = element('input', {type: 'text', inputmode: 'decimal', class: 'ol-input', autocomplete: 'off'});
      input.value = state.answer;
      input.addEventListener('input', () => {
        state.answer = input.value;
        save();
      });
      form.append(element('label', {class: 'field'},
        element('span', {}, `Antwoord in ${task.unit}. ${task.digits ? `Rond af op ${task.digits} ${task.digits === 1 ? 'decimaal' : 'decimalen'}.` : 'Geef een heel getal.'}`), input));
    } else {
      const group = element('fieldset', {}, element('legend', {class: 'ol-sr'}, 'Kies één antwoord'));
      for (const option of orderedAnswers(task, index)) {
        const radio = element('input', {type: 'radio', name: 'antwoord', value: option});
        radio.checked = state.answer === option;
        radio.addEventListener('change', () => {
          state.answer = radio.value;
          save();
        });
        group.append(element('label', {class: 'ol-check'}, radio, option));
      }
      form.append(group);
    }

    const submitted = element('button', {class: 'ol-btn', type: 'submit'}, 'Controleer');
    const hint = button('Hint', () => {
      state.hinted = !state.hinted;
      save();
      updateFeedback();
    });
    const reset = button('Opnieuw', () => {
      Object.assign(state, {answer: '', outcome: null, hinted: false});
      save();
      render();
      container.querySelector('input')?.focus();
    });
    const next = button('Volgende', () => {
      positions[level] = index + 1;
      save();
      render(true);
    });
    next.disabled = index === group.length - 1;
    form.append(element('div', {class: 'ol-row'}, submitted, hint, reset, next), status);
    const score = element('p', {class: 'ol-muted'});
    const source = button('Bekijk de indicator', () => openIndicator(task.indicator, task.indicator === 'solar' ? 'WLD' : 'NLD'));
    function updateFeedback() {
      score.textContent = `${group.filter(question => progress[question.id]?.solved).length} van ${group.length} goed beantwoord`;
      hint.setAttribute('aria-expanded', String(state.hinted));
      status.replaceChildren();
      if (state.outcome) {
        const text = {
          correct: numeric ? `${formatNumber(task.solution, task.digits)} ${task.unit}. ${task.explanation}` : task.explanation,
          incorrect: 'Lees de vraag nog eens. Gebruik de hint als je vastloopt.',
          invalid: 'Gebruik een komma of punt voor decimalen.',
        }[state.outcome];
        status.append(message(state.outcome, text));
      }
      if (state.hinted) status.append(message('hint', task.hint));
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      state.outcome = checkAnswer(task, state.answer);
      state.solved ||= state.outcome === 'correct';
      save();
      updateFeedback();
    });
    const selectors = element('div', {class: 'fields'},
      selectField('Niveau', levels, value => {
        level = value;
        save();
        render();
        container.querySelector('select').focus();
      }, level),
      selectField('Opdracht', group.map((_, i) => [i, `Opdracht ${i + 1} van ${group.length}`]), value => {
        positions[level] = Number(value);
        save();
        render(true);
      }, index));
    container.replaceChildren(element('div', {class: 'exercise'}, selectors, score, prompt, form, element('div', {}, source)));
    updateFeedback();
    if (moveFocus) prompt.focus();
  }
  render();
}
