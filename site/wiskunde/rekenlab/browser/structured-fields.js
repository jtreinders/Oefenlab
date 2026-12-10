// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function mountFields(container, questionId, fields, { store = true } = {}) {
  const root = element('div', '', 'structured-fields');
  const storageKey = 'rekenlab_structured_fields_draft';
  let initial;
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (store && stored?.questionId === questionId) initial = stored.values;
  } catch {}

  const groups = fields.map(({ id, label, kind, options, notation }) => {
    const multiple = kind === 'selectie';
    const radio = kind === 'enkele-keuze';
    const group = element(multiple || radio ? 'fieldset' : 'div');
    group.dataset.field = id;
    const feedback = element('p', '', 'structured-field-feedback');
    feedback.id = `structured-feedback-${id}`;
    feedback.hidden = true;
    const controls = [];

    if (multiple || radio) {
      group.append(element('legend', label));
      const choices = element('div', '', radio ? 'structured-choices structured-radio' : 'structured-choices');
      for (const option of options) {
        const input = element('input');
        input.type = radio ? 'radio' : 'checkbox';
        if (radio) input.name = 'structured-' + id;
        input.value = option;
        input.checked = radio ? initial?.[id] === option : Array.isArray(initial?.[id]) && initial[id].includes(option);
        const choice = element('label', '', 'structured-choice');
        choice.append(input, document.createTextNode(option));
        choices.append(choice);
        controls.push(input);
      }
      group.append(choices);
    } else {
      const title = element('label', label);
      const input = element(kind === 'keuze' ? 'select' : 'input', '', 'ol-input');
      if (kind === 'keuze') {
        input.append(new Option('Kies een antwoord', ''), ...options.map(option => typeof option === 'object' ? new Option(option.label, option.id) : new Option(option, option)));
      } else {
        input.inputMode = kind === 'tekst' || notation === 'fraction' ? 'text' : kind === 'getal' || notation === 'integer' ? 'numeric' : 'decimal';
        if (kind === 'klokstand' || kind === 'verzameling') {
          input.type = 'hidden';
          title.hidden = true;
        }
        input.autocomplete = 'off';
      }
      if (typeof initial?.[id] === 'string') input.value = initial[id];
      controls.push(input);
      title.append(input);
      group.append(title);
    }

    for (const control of controls) control.setAttribute('aria-describedby', feedback.id);
    group.append(feedback);
    root.append(group);
    return { id, multiple, radio, controls, feedback };
  });

  const values = () => Object.fromEntries(groups.map(({ id, multiple, radio, controls }) => [
    id, multiple ? controls.filter(input => input.checked).map(input => input.value)
      : radio ? controls.find(input => input.checked)?.value ?? '' : controls[0].value
  ]));
  let listener = () => {};
  let resetListener = () => {};
  function changed() {
    const current = values();
    if (store) try { localStorage.setItem(storageKey, JSON.stringify({ questionId, values: current })); } catch {}
    listener(current);
  }
  function showFeedback(messages = {}) {
    for (const { id, controls, feedback } of groups) {
      const message = messages[id] ?? '';
      feedback.textContent = message;
      feedback.hidden = !message;
      for (const input of controls) input.setAttribute('aria-invalid', String(Boolean(message)));
    }
  }
  root.addEventListener('input', changed);
  container.append(root);

  return {
    values,
    showFeedback,
    onChange(fn) { listener = fn; fn(values()); },
    select(id, option) {
      groups.find(group => group.id === id)?.controls.find(input => input.value === option)?.click();
    },
    set(id, value) {
      const control = groups.find(group => group.id === id)?.controls[0];
      if (!control) return;
      control.value = value;
      changed();
    },
    onReset(fn) { resetListener = fn; },
    reset() {
      for (const { multiple, radio, controls } of groups) for (const input of controls) {
        if (multiple || radio) input.checked = false;
        else input.value = '';
      }
      resetListener();
      showFeedback();
      changed();
    }
  };
}
