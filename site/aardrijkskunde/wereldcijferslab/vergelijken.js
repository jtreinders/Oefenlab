import {compareAreas, yearLabel} from './berekeningen.js';
import {comparisonBars} from './grafieken.js';
import {element, selectField, sourceLink} from './interface.js';

export function comparison(data, getInitialIndicator, standalone = false) {
  let indicator = getInitialIndicator();
  let mode = indicator.views.relative ? 'relative' : 'absolute';
  let selectedYear;
  const areaNames = data.catalog.areas;
  const selectedAreas = new Set(Object.keys(areaNames));
  const visual = element('div', {class: 'compare-content'});
  const viewControls = element('div', {class: 'fields'});
  const shell = element('div', {class: 'compare-content'});
  if (standalone) {
    const metrics = data.catalog.indicators.map(item => [item.code, item.name]);
    shell.append(
      selectField('Indicator', metrics, code => {
        indicator = data.catalog.indicators.find(item => item.code === code);
        mode = indicator.views.relative ? 'relative' : 'absolute';
        selectedYear = undefined;
        renderViewControls();
        render();
      }, indicator.code),
      element('div', {class: 'ol-row', role: 'group', 'aria-label': 'Gebieden om te vergelijken'},
        ...Object.entries(areaNames).map(([code, name]) => {
          const input = element('input', {type: 'checkbox', checked: ''});
          input.addEventListener('change', () => {
            if (input.checked) selectedAreas.add(code);
            else selectedAreas.delete(code);
            render();
          });
          return element('label', {class: 'ol-check'}, input, name);
        })),
    );
  }
  shell.append(viewControls, visual);

  function renderViewControls() {
    viewControls.replaceChildren();
    if (indicator.views.relative) {
      viewControls.append(selectField('Eenheid', Object.entries(indicator.views).map(([key, view]) => [key, view.unit]), value => {
        mode = value;
        render();
      }, mode));
    }
  }

  function render(focusYear = false) {
    visual.replaceChildren();
    const orderedAreas = Object.keys(areaNames).filter(area => selectedAreas.has(area));
    const result = compareAreas(data, indicator, mode, orderedAreas);
    const view = indicator.views[mode];
    if (orderedAreas.length < 2) {
      visual.append(element('p', {class: 'compare-warning'}, 'Kies minstens twee gebieden.'));
      return;
    }
    if (result.blocked) {
      const reason = {
        cars: 'Dekking van productiecijfers verschilt. De gepubliceerde EU-reeks omvat ook het Verenigd Koninkrijk.',
        solar: 'Deze berekening gebruikt de doorsnede van de hele aarde.',
        books: 'Er is alleen een Nederlandse telling met deze definitie beschikbaar.',
      }[indicator.code];
      visual.append(element('p', {class: 'compare-warning'}, `Vergelijking niet verantwoord. ${reason ?? indicator.uncertainty}`));
      return;
    }
    for (const area of result.unavailable) {
      visual.append(element('p', {class: 'compare-warning'},
        `${areaNames[area]}. ${indicator.missing?.[area] ?? 'Geen betrouwbare gegevens beschikbaar voor deze selectie.'}`));
    }
    if (!result.years.length) {
      visual.append(element('p', {class: 'ol-muted'}, 'Geen vergelijkbare waarden voor twee of meer gekozen gebieden in hetzelfde meetjaar.'));
      return;
    }
    if (!result.years.includes(selectedYear)) selectedYear = result.years[0];
    const year = selectField('Gezamenlijk meetjaar', result.years.map(year => [year, yearLabel(indicator, year)]),
      value => {
        selectedYear = Number(value);
        render(true);
      }, selectedYear);
    const rows = result.rows.map(row => ({area: areaNames[row.area], value: row.values.get(selectedYear).value}));
    visual.append(element('div', {class: 'compare-year'}, year,
      element('p', {class: 'compare-period'}, view.unit)),
    comparisonBars(rows, view));
    if (result.rows.some(row => Math.max(...row.values.keys()) > selectedYear)) {
      visual.append(element('p', {class: 'ol-muted'}, 'Voor sommige gebieden zijn er nieuwere cijfers. De vergelijking gebruikt één gedeeld meetjaar.'));
    }
    if (indicator.code === 'co2' && result.rows.some(row => row.area === 'WLD')) {
      visual.append(element('p', {class: 'chart-note'}, 'Internationaal vervoer kan meetellen in het wereldcijfer. Een deel van die uitstoot is nergens nationaal meegeteld.'));
    }
    if (standalone) {
      const sources = view.series.map(code => {
        const source = data.catalog.sources[code];
        return element('li', {}, sourceLink(source.url, source.organization));
      });
      visual.append(element('ul', {class: 'sources chart-note', 'aria-label': 'Bronnen van deze vergelijking'}, ...sources));
    }
    if (focusYear) year.querySelector('select').focus({preventScroll: true});
  }
  renderViewControls();
  render();
  return shell;
}
