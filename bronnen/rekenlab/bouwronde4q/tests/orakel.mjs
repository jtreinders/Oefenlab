// Bereken uitsluitend vanuit de leerlinggegevens. De maker en rekenkern
// leveren geen tussenresultaten aan dit orakel.
const sum = values => values.reduce((a, b) => a + b, 0);

function frequencies({data}, tier, variant) {
  const lists = data.visuals.filter(visual => visual.kind === 'list');
  const observations = lists.find(visual => visual.caption === (tier === 5 ? 'Dinsdag' : 'Antwoorden')).items;
  const table = data.visuals.at(-1);
  const discover = tier >= 4 && variant === 'ordenen';
  const rows = table.rows.slice(0, -1);
  const labels = discover ? [...new Set(observations)].sort() : rows.map(row => row[0]);
  const solution = {};
  rows.forEach(([category, ...entries], i) => {
    const label = labels[i];
    const count = observations.filter(value => value === label).length;
    if (discover) solution[category.field] = label;
    for (const entry of entries) {
      if (entry?.field) solution[entry.field] = entry.field.startsWith('turf') ? '|'.repeat(count) || '0' : count;
    }
  });
  solution.totaal = observations.length;
  return solution;
}

function pictures({data}, tier, variant) {
  const [chart, second] = data.visuals;
  const [first, other] = chart.rows;
  const a = first.halves / 2 * chart.unit;
  const b = other.halves / 2 * chart.unit;
  if (tier === 5) {
    const differentStore = second.rows.find(row => row.label === first.label).halves / 2 * second.unit;
    return variant === 'omrekenen' ? {werkelijk: a, b: differentStore}
      : {a, b: differentStore, verschil: Math.abs(differentStore - a)};
  }
  if (variant === 'vergelijken') return {werkelijk: a, tweede: b, uitkomst: Math.abs(b - a)};
  if (tier === 4) return {werkelijk: a, tweede: b, uitkomst: a + b};
  const whole = Math.floor(first.halves / 2);
  return {hele: whole, ...(tier === 3 ? {halve: first.halves - 2 * whole} : {}), werkelijk: a,
    ...(tier === 2 ? {'lege-rij': chart.rows[2].halves * chart.unit / 2} : {})};
}

function bars({data, prompt}, tier, variant) {
  const chart = data.visuals.find(visual => visual.kind === 'bars');
  if (variant === 'maken') {
    const report = data.visuals[0];
    const boxSize = tier === 5 ? Number(prompt.match(/doos van (\d+)/)[1]) : null;
    return Object.fromEntries(chart.bars.filter(bar => bar.field).map(({label, field}) => [
      field, tier === 5 ? boxSize * report.items.filter(value => value === label).length
        : report.rows.find(row => row[0] === label).at(-1),
    ]));
  }
  const [first, second, third] = chart.bars;
  switch (tier) {
    case 1: return {hoogte: first.value};
    case 2: return {hoogte: first.value, verschil: Math.abs(second.value - first.value), nulstaaf: third.value};
    case 3: {
      const maximum = Math.max(...data.visuals.find(visual => visual.kind === 'table').rows.map(([, count]) => count));
      const alternatives = data.fields.find(field => field.id === 'schaal').options;
      const [schaal] = alternatives.find(([, label]) => {
        const [min, max, step] = label.match(/\d+/g).map(Number);
        return min === 0 && max >= maximum && step > 0 && max % step === 0;
      });
      return {hoogte: first.value, schaal};
    }
    case 4: return {hoogte: first.value, basis: data.visuals.find(visual => visual.min === 0).caption.at(-1).toLowerCase()};
    case 5: {
      const interval = chart.ticks[1] - chart.ticks[0];
      const index = chart.ticks.findIndex((tick, i) => tick !== chart.ticks[0] + interval * i);
      return {correctie: chart.ticks[0] + interval * index, hoogte: second.value};
    }
    default: throw Error('Onbekende tier');
  }
}

function meanParts(values) {
  return {som: sum(values), aantal: values.length, gemiddelde: `${sum(values)}/${values.length}`};
}

function averages({data, prompt}, tier, variant) {
  const report = data.visuals[0];
  if (variant === 'berekenen') {
    if (tier <= 2) return meanParts(report.items);
    if (tier === 4) return meanParts(report.rows.filter(([status]) => status === 'Geldig').map(([, value]) => value));
    return meanParts(report.rows.flatMap(([value, frequency]) => Array(frequency).fill(value)));
  }
  switch (tier) {
    case 1: return {gemiddelde: meanParts(report.items).gemiddelde, uitleg: 'verdeeld'};
    case 2:
    case 4: {
      const values = report.rows.map(row => row[1]);
      const total = Number(prompt.match(/gemiddeld (\d+)/)[1]) * values.length;
      return {som: total, ontbreekt: total - sum(values.filter(value => value !== '?'))};
    }
    case 3: {
      const before = report.items;
      const added = Number(prompt.match(/van (\d+) minuten/)[1]);
      const after = [...before, added];
      const direction = Math.sign(sum(after) * before.length - sum(before) * after.length);
      return {oud: meanParts(before).gemiddelde, nieuw: meanParts(after).gemiddelde,
        richting: direction === 1 ? 'stijgt' : direction === -1 ? 'daalt' : 'gelijk'};
    }
    case 5: return {...meanParts(report.rows.flatMap(([, count, mean]) => Array(count).fill(mean))), uitleg: 'groter', conclusie: 'onbekend'};
    default: throw Error('Onbekende tier');
  }
}

export const solutionFor = {
  'rk.b.003': frequencies,
  'rk.b.020': pictures,
  'rk.b.021': bars,
  'rk.b.026': averages,
};
