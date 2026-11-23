// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// De host bewaart deze waarden bij de open opgave. Een lege staaf blijft leeg.
export function statisticsDraft(questionId, data, saved) {
  const values = {};
  const bars = {};
  for (const field of data.fields) {
    const key = field.format === 'bar' ? 'bars' : 'values';
    const group = key === 'bars' ? bars : values;
    const previous = saved?.questionId === questionId ? saved[key] : null;
    const value = previous && Object.hasOwn(previous, field.id) ? previous[field.id] : null;
    group[field.id] = typeof value === 'string' ? value.slice(0, 80) : '';
  }
  const marks = saved?.questionId === questionId && Array.isArray(saved.marks)
    ? [...new Set(saved.marks.filter(mark => Number.isSafeInteger(mark) && mark >= 0))].slice(0, 100) : [];
  return {questionId, values, bars, marks};
}

export function barValue(raw, min, max) {
  if (typeof raw !== 'string' || !/^\d{1,16}$/.test(raw.trim())) return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) && value >= min && value <= max ? value : null;
}

export function serializeStatisticsAnswer(data, draft) {
  const scaleByField = new Map(data.visuals.filter(visual => visual.kind === 'bars')
    .flatMap(visual => visual.bars.filter(bar => bar.field).map(bar => [bar.field, visual])));
  return data.fields.map(field => {
    if (field.format === 'bar') {
      const {min, max} = scaleByField.get(field.id);
      const value = barValue(draft.bars[field.id], min, max);
      return value === null ? '' : `hoogte=${value}`;
    }
    const value = draft.values[field.id]?.trim() ?? '';
    if (field.format === 'tally') {
      if (value === '0') return 'turven=0';
      if (!/^\|+(?: +\|+)*$/.test(value)) return '';
      return `turven=${value.replaceAll(' ', '').length}`;
    }
    if (field.format === 'category') return /^[a-z]+$/i.test(value) ? value.toLowerCase() : '';
    return value.includes(';') ? '' : value;
  }).join(';');
}
