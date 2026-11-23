// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export const sum = values => values.reduce((total, value) => total + value, 0);

export function shuffle(values, random) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = random(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function field(id, label, value, feedback, format = 'integer', options) {
  return {id, label, value, feedback, format, ...(options ? {options} : {})};
}

export function table(caption, columns, rows) {
  return {kind: 'table', caption, columns, rows};
}

export const cell = id => ({field: id});

export function list(caption, items) {
  return {kind: 'list', caption, items};
}
