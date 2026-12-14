import { LABELS, percent } from './model.js';
import { makePyramid } from './charts.js';

const $ = id => document.getElementById(id);
const count = new Intl.NumberFormat('nl-NL').format;
const percentage = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 }).format;
const date = new Intl.DateTimeFormat('nl-NL', { dateStyle: 'long', timeZone: 'UTC' }).format;
const display = (amount, total) => `${count(amount)} · ${percentage(percent(amount, total))}%`;
const snapshots = data => data.years.map(({ year, men, women, flow }) => ({
  year, flow, total: flow.end,
  bands: men.map((amount, index) => [amount, women[index]]),
  trackedBands: LABELS.map(() => [0, 0])
}));

function start(data) {
  const states = snapshots(data);
  const age = $('cbs-age');
  const unit = $('cbs-unit');
  const year = $('cbs-year');
  const compare = $('cbs-compare');
  const options = states.map(({ year }) => `<option value="${year}">1 januari ${year}</option>`).join('');
  year.innerHTML = options;
  year.value = states.at(-1).year;
  compare.innerHTML = `<option value="">Geen vergelijking</option>${options}`;
  age.innerHTML = LABELS.map((label, index) => `<option value="${index}">${label} jaar</option>`).join('');
  $('cbs-version').textContent = `Opgehaald op ${date(new Date(data.retrieved))}. Tabelversies: ${Object.entries(data.tables).map(([id, table]) => `${id}, ${date(new Date(table.Modified.slice(0, 10)))}`).join(' · ')}. Licentie CC BY 4.0.`;

  const pyramid = makePyramid($('pyramid'), (index, clicked) => {
    age.value = index;
    renderAge();
    if (clicked) age.focus({ preventScroll: true });
  });
  const selected = () => states.find(state => state.year === Number(year.value));
  const reference = () => states.find(state => state.year === Number(compare.value));
  const dl = rows => rows.map(([term, value]) => `<dt>${term}</dt><dd>${value}</dd>`).join('');
  function renderAge() {
    const current = selected();
    const previous = reference();
    const index = Number(age.value);
    const amounts = state => state.bands[index].map(value =>
      unit.value === 'count' ? count(value) : `${percentage(percent(value, state.total))}%`);
    const describe = state => {
      const [m, v] = amounts(state);
      return `${state.year}: mannen ${m}, vrouwen ${v}`;
    };
    pyramid.select(index);
    $('cbs-values').textContent = `${LABELS[index]} jaar · ${describe(current)}${previous ? ` · ${describe(previous)}` : ''}`;
  }
  function render() {
    const state = selected();
    const previous = reference();
    const { flow, year: shown, total, bands } = state;
    $('cbs-date').textContent = `1 januari ${shown}`;
    $('cbs-reference').hidden = !previous;
    $('cbs-reference').querySelector('span').textContent = previous ? `Vergelijking · 1 januari ${previous.year}` : '';
    pyramid.render(state, previous, unit.value, states, Number(age.value), false);
    renderAge();
    const group = (start, end) => bands.slice(start, end).flat().reduce((sum, value) => sum + value, 0);
    $('cbs-groups').innerHTML = dl([
      ['Tot 20 jaar', display(group(0, 4), total)],
      ['20–64 jaar', display(group(4, 13), total)],
      ['65 jaar en ouder', display(group(13), total)],
      ['Alle inwoners', count(total)]
    ]);
    $('cbs-flow-year').textContent = `Bevolkingsontwikkeling ${shown - 1}`;
    $('cbs-flow').innerHTML = dl([
      ['Beginstand', count(flow.begin)],
      ['Levend geboren', count(flow.born)],
      ['Overleden', count(flow.died)],
      ['Natuurlijke groei', count(flow.born - flow.died)],
      ['Immigratie', count(flow.in)],
      ['Emigratie inclusief correcties', count(flow.out)],
      ['Migratiesaldo', count(flow.in - flow.out)],
      ['Overige correcties', count(flow.correction)],
      ['Totale groei', count(flow.growth)],
      ['Eindstand', count(flow.end)]
    ]);
    const col = ([men, women], denominator) => [men, women].map(amount =>
      `<td>${unit.value === 'share' ? `${percentage(percent(amount, denominator))}%` : count(amount)}</td>`).join('');
    const sexHeadings = suffix => ['M', 'V'].map(sex => `<th scope="col" aria-label="${sex === 'M' ? 'Mannen' : 'Vrouwen'} ${suffix}">${sex} ${suffix}</th>`).join('');
    $('cbs-table').innerHTML = `<table><thead><tr><th scope="col">Leeftijd</th>${sexHeadings(shown)}${previous ? sexHeadings(previous.year) : ''}</tr></thead><tbody>${bands.map((band, index) =>
      `<tr><th scope="row">${LABELS[index]}</th>${col(band, total)}${previous ? col(previous.bands[index], previous.total) : ''}</tr>`).join('')}</tbody></table>`;
  }
  for (const control of [year, compare, unit]) control.addEventListener('change', render);
  age.addEventListener('change', renderAge);
  render();
  $('cbs-status').hidden = true;
  $('cbs').hidden = false;
}

try {
  const response = await fetch('./cbs.json');
  if (!response.ok) throw new Error('CBS-momentopname ontbreekt');
  start(await response.json());
} catch {
  $('cbs-status').textContent = 'De CBS-cijfers konden niet worden geladen. Laad de pagina opnieuw om het nog eens te proberen.';
}
