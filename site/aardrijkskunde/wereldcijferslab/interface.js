export function element(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (value !== undefined && value !== null) node.setAttribute(name, value);
  }
  for (const child of children) {
    if (child !== null && child !== undefined) node.append(child);
  }
  return node;
}

export function selectField(label, options, change, value = options[0]?.[0]) {
  const select = element('select', {'aria-label': label});
  for (const [key, text] of options) select.append(element('option', {value: key}, text));
  select.value = value;
  select.addEventListener('change', () => change(select.value));
  return element('label', {class: 'field'}, element('span', {}, label), select);
}

export function button(label, onClick, primary = false) {
  const node = element('button', {class: primary ? 'ol-btn' : 'ol-btn-ghost', type: 'button'}, label);
  node.addEventListener('click', onClick);
  return node;
}

export function sourceLink(url, label) {
  return element('a', {href: url, target: '_blank', rel: 'noopener noreferrer'}, label);
}
