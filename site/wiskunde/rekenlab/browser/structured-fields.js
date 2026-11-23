// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function mountFields(container, questionId, fields) {
  const root = element('div', '', 'structured-fields');
  const storageKey = 'rekenlab_structured_fields_draft';
  let initial;
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored?.questionId === questionId) initial = stored.values;
  } catch {}

  const groups = fields.map(({ id, label, kind, options }) => {
    const multiple = kind === 'selectie';
    const group = element(multiple ? 'fieldset' : 'div');
    group.dataset.field = id;
    const feedback = element('p', '', 'structured-field-feedback');
    feedback.id = `structured-feedback-${id}`;
    feedback.hidden = true;
    const controls = [];

    if (multiple) {
      group.append(element('legend', label));
      const choices = element('div', '', 'structured-choices');
      for (const option of options) {
        const input = element('input');
        input.type = 'checkbox';
        input.value = option;
        input.checked = Array.isArray(initial?.[id]) && initial[id].includes(option);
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
        input.append(new Option('Kies een antwoord', ''), ...options.map(option => new Option(option, option)));
      } else {
        input.inputMode = kind === 'getal' ? 'numeric' : 'decimal';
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
    return { id, multiple, controls, feedback };
  });

  const values = () => Object.fromEntries(groups.map(({ id, multiple, controls }) => [
    id, multiple ? controls.filter(input => input.checked).map(input => input.value) : controls[0].value
  ]));
  let listener = () => {};
  function changed() {
    const current = values();
    try { localStorage.setItem(storageKey, JSON.stringify({ questionId, values: current })); } catch {}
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
    reset() {
      for (const { multiple, controls } of groups) for (const input of controls) {
        if (multiple) input.checked = false;
        else input.value = '';
      }
      showFeedback();
      changed();
    }
  };
}
