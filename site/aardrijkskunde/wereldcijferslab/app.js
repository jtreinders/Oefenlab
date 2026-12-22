import {formatNumber, history, recentHistory, showValue, yearLabel} from './berekeningen.js';
import {bevolkingslabHref, mountPopulationModel, populationMonitor} from './bevolking.js';
import {getIndicator, loadData} from './data.js';
import {historyGraph, sparkline} from './grafieken.js';
import {mountLanden} from './landen.js';
import {mountResearch} from './onderzoek.js';
import {button, element, sourceLink} from './interface.js';
import {counterReading, currentPopulationReading, estimateDescription, makeClock} from './tellers.js';
import {comparison} from './vergelijken.js';

const $ = selector => document.querySelector(selector);
const scope = $('#indicator-scope');
const counters = $('#indicatoren');
const monitor = $('#bevolkingsmonitor');
const tags = {
  source: 'Broncijfer',
  'source-estimate': 'Bronraming of afgeleid jaarcijfer',
  estimate: 'Berekende schatting — geen realtime registratie',
};
const defaultMissing = 'Geen betrouwbare gegevens beschikbaar voor deze selectie.';

function mountTabs() {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  function show(id, focus = false) {
    tabs.forEach((tab, i) => {
      const active = panels[i].id === id;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
      if (active && focus) tab.focus();
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(panels[i].id));
    tab.addEventListener('keydown', event => {
      const moves = {ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1};
      if (!(event.key in moves)) return;
      event.preventDefault();
      const next = (moves[event.key] + tabs.length) % tabs.length;
      show(panels[next].id, true);
    });
  });
  return show;
}

function sourceList(data, indicator, area, year) {
  const codes = new Set(Object.values(indicator.views).flatMap(view => view.series));
  return element('ul', {class: 'sources'}, ...[...codes].map(code => {
    const source = data.catalog.sources[code];
    const provenance = data.snapshot.series[code].provenance;
    const flagged = provenance.flags?.[year];
    const documentDate = provenance.publication ? `Bronversie ${provenance.publication}. ` : '';
    return element('li', {},
      sourceLink(source.url, source.organization),
      element('small', {}, `${source.code}. ${documentDate}Opgehaald op ${provenance.retrieved}.${flagged && area === 'NLD' ? ` Eurostat-bronvlag: ${flagged}.` : ''}`),
      element('small', {}, sourceLink(source.licenseUrl, 'Gebruiksvoorwaarden'), ` · ${source.terms}`));
  }));
}

function start(data) {
  let area = 'NLD';
  let category = 'population';
  const {areas, categories} = data.catalog;
  const showTab = mountTabs();
  const openCodes = new Set();
  const areaButtons = new Map();
  const categoryButtons = new Map();
  const liveRows = [];
  const pause = $('#pauze');
  let updateMonitor;
  let updateHero;
  let displayTime = Date.now();
  const population = getIndicator(data, 'population');
  const comparisonTitle = $('#comparison-title');

  function showHash() {
    const hash = window.location.hash;
    if (hash === '#onderzoek') showTab('onderzoek');
    if (hash === '#uitleg' || hash === '#bevolkingsmodel') showTab('uitleg');
    if (hash === '#cijfers' || hash === '#vergelijken' || hash === '#landen') showTab('cijfers');
  }

  function areaControls() {
    for (const [code, name] of Object.entries(areas)) {
      const control = button(name, () => {
        if (area === code) return;
        area = code;
        render();
      });
      areaButtons.set(code, control);
      $('#gebieden').append(control);
    }
  }

  function categoryControls() {
    for (const [code, name] of Object.entries(categories)) {
      const control = button(name, () => {
        if (category === code) return;
        category = code;
        render();
      });
      categoryButtons.set(code, control);
      $('#categorieen').append(control);
    }
  }

  function showIndicator(code, territory = area) {
    const indicator = getIndicator(data, code);
    if (!indicator) return;
    showTab('cijfers');
    area = territory;
    category = indicator.category;
    openCodes.add(code);
    render();
    const summary = counters.querySelector(`#teller-${code} summary`);
    summary?.focus();
  }

  function renderFeature() {
    const points = recentHistory(history(data, population, area), 10);
    const latest = points.at(-1);
    const view = population.views.absolute;
    const open = button('Bekijk bevolkingscijfer', () => showIndicator('population'));
    open.className = 'action-link feature-link';
    const number = element('div', {class: 'hero-number'}, latest ? showValue(view, latest.value) : '—');
    const label = element('p', {}, latest ? `inwoners · ${yearLabel(population, latest.year).toLowerCase()} · Wereldbank` : defaultMissing);
    const published = element('p', {class: 'hero-published', hidden: ''},
      latest ? `Gepubliceerd: ${showValue(view, latest.value)} inwoners · ${yearLabel(population, latest.year).toLowerCase()} · Wereldbank` : '');
    let live = null;
    updateHero = timestamp => {
      const reading = latest ? currentPopulationReading(points, timestamp) : null;
      const text = reading ? reading.value : (latest ? showValue(view, latest.value) : '—');
      if (number.textContent !== text) number.textContent = text;
      if (Boolean(reading) === live) return;
      live = Boolean(reading);
      label.textContent = reading
        ? `inwoners nu · berekende schatting, geen realtime registratie`
        : (latest ? `inwoners · ${yearLabel(population, latest.year).toLowerCase()} · Wereldbank` : defaultMissing);
      published.hidden = !reading;
    };
    $('#uitgelicht').replaceChildren(
      element('div', {class: 'feature-copy'},
        element('h2', {}, 'Totale bevolking'),
        number, label, published,
        open),
      element('div', {class: 'feature-graph'}, element('p', {}, `Bevolkingsontwikkeling · ${areas[area]}`),
        sparkline(points, view, `Bevolking ${areas[area]} van ${points[0]?.year} tot ${latest?.year}`)));
  }

  function updateMeter(row, timestamp) {
    const reading = counterReading(data, row.indicator, row.area, row.points, timestamp);
    const previous = row.current;
    if (previous?.value === reading.value && previous.type === reading.type && previous.period === reading.period && previous.base === reading.base) return;
    if (previous?.value !== reading.value) {
      row.number.textContent = reading.value ?? '';
    }
    if (reading.unit && previous?.unit !== reading.unit) row.unit.textContent = reading.unit;
    row.current = reading;
    if (previous?.type === reading.type && previous.period === reading.period && previous.base === reading.base) return;
    const available = reading.value !== null;
    row.value.hidden = !available;
    row.absent.hidden = available;
    row.absent.textContent = reading.type === 'bounded' ? 'Minder dan 2,5% · geen exact aantal' : defaultMissing;
    row.period.textContent = reading.base && reading.type === 'estimate' && reading.previous === undefined
      ? `${reading.period} · Bronjaar ${reading.base}` : reading.period;
    row.rate.textContent = reading.perHour === undefined ? '' : estimateDescription(reading);
    row.badge.textContent = tags[reading.type] ?? '';
    row.badge.classList.toggle('estimate', reading.type === 'estimate');
    row.dot.hidden = !reading.period || !tags[reading.type];
    row.meta.hidden = !reading.period && !tags[reading.type];
    if (row.baseline) {
      row.baseline.hidden = reading.type !== 'estimate' || !reading.base;
      row.baseline.lastElementChild.textContent = reading.base ? String(reading.base) : '';
    }
  }

  function drawDetails(row) {
    const {indicator, area, points, current} = row;
    const latest = points.at(-1);
    const view = indicator.views.absolute;
    const year = current.base;
    let lastValue = latest ? `${showValue(view, latest.value)} ${view.unit} · ${yearLabel(indicator, latest.year)}` : defaultMissing;
    if (current.type === 'bounded') lastValue = `Minder dan 2,5% in ${year}. Het aantal personen is onbekend.`;
    if (indicator.counter === 'solar' && area === 'WLD') lastValue = 'Zie de berekende teller hierboven. Het model heeft geen historische metingen.';
    const methods = {
      annual: `Lopende teller: meest recente geldige jaartotaal × verstreken deel van het UTC-kalenderjaar. Het bronjaar is maximaal ${indicator.counterMaxAge ?? 3} jaar oud.`,
      trend: 'Lopende teller: de verandering tussen de laatste twee jaarstanden wordt gelijkmatig doorgetrokken tot nu. Peildatum is 1 juli.',
    };
    const liveUnit = indicator.live ? ` De teller toont ${indicator.live.unit} in plaats van ${view.unit}, zodat je hem ziet lopen.` : '';
    const method = methods[indicator.counter] ? `${indicator.method} ${methods[indicator.counter]}${liveUnit}` : indicator.method;
    const fields = [
      ['Laatste beschikbare bronwaarde', lastValue],
      ['Meetperiode en soort cijfer', `${indicator.period} · ${indicator.kind}`],
      ['Methode', method],
      ['Onzekerheid', indicator.uncertainty],
      ['Bij het onderzoeken', indicator.lesson],
    ];
    if (latest?.low !== undefined && current.type !== 'bounded') {
      fields.splice(4, 0, ['Onzekerheidsinterval bij dit meetjaar', `${formatNumber(latest.low, 1)}–${formatNumber(latest.high, 1)}%`]);
    }
    if (row.indicator.code === 'forest' && area === 'EUU') {
      fields.splice(3, 0, ['Samenstelling EU-27', 'Optelsom van de 27 landen. Alleen jaren met data voor alle landen tellen mee.']);
    }
    const metadata = element('dl', {class: 'metadata'}, ...fields.map(([label, text]) =>
      element('div', {}, element('dt', {}, label), element('dd', {}, text))));
    if (indicator.counter === 'annual') {
      row.baseline = element('div', {hidden: current.type === 'estimate' && year ? null : ''},
        element('dt', {}, 'Bronjaar voor de teller'), element('dd', {}, year ? String(year) : ''));
      metadata.prepend(row.baseline);
    }
    const intro = element('div', {class: 'explanation'}, element('h3', {}, 'Betekenis en bron'),
      element('p', {}, indicator.definition),
      ...(current.value === null && indicator.missing?.[area]
        ? [element('p', {class: 'compare-warning'}, indicator.missing[area])] : []),
      metadata, sourceList(data, indicator, area, year));
    if (indicator.category === 'population') {
      intro.append(element('p', {class: 'ol-muted'}, 'In Bevolking verander je geboorte, sterfte en migratie in een fictief scenario.'),
        element('a', {class: 'action-link', href: bevolkingslabHref}, 'Onderzoek hoe de bevolking verandert in Bevolking'));
    }
    const graph = historyGraph(indicator, mode => history(data, indicator, area, mode));
    return element('div', {class: 'counter-detail'}, intro, graph,
      element('div', {class: 'compare-content'}, element('h3', {}, 'Vergelijk gebieden'),
        comparison(data, () => indicator)));
  }

  function buildCounter(indicator) {
    const number = element('strong', {class: 'counter-number'});
    const unit = element('span', {class: 'counter-unit'}, indicator.views.absolute.unit);
    const value = element('span', {class: 'counter-value'}, number, unit);
    const absent = element('span', {class: 'counter-missing'});
    const period = element('span');
    const dot = element('span', {'aria-hidden': 'true'}, '·');
    const badge = element('span');
    const meta = element('span', {class: 'counter-meta'}, period, dot, badge);
    const rate = element('span', {class: 'monitor-rate'});
    const title = element('span', {class: 'counter-name'}, indicator.name);
    const details = element('details', {class: 'counter', id: `teller-${indicator.code}`},
      element('summary', {},
        element('span', {class: 'counter-heading'}, title, value, absent, meta, rate),
        element('span', {class: 'counter-plus', 'aria-hidden': 'true'})));
    const row = {indicator, area, number, unit, value, absent, period, badge, dot, meta, rate, points: history(data, indicator, area)};
    updateMeter(row, displayTime);
    if (indicator.counter) liveRows.push(row);
    if (openCodes.has(indicator.code)) {
      details.open = true;
      details.append(drawDetails(row));
    }
    details.addEventListener('toggle', () => {
      if (details.open) {
        openCodes.add(indicator.code);
        if (!details.querySelector('.counter-detail')) details.append(drawDetails(row));
      } else {
        openCodes.delete(indicator.code);
      }
    });
    return details;
  }

  function render() {
    for (const [code, control] of areaButtons) control.setAttribute('aria-pressed', String(code === area));
    for (const [code, control] of categoryButtons) control.setAttribute('aria-pressed', String(code === category));
    scope.textContent = `${areas[area]} · ${categories[category]}`;
    renderFeature();
    monitor.hidden = category !== 'population';
    updateMonitor = monitor.hidden ? null : populationMonitor(monitor, data, area);
    updateMonitor?.(displayTime);
    updateHero(displayTime);
    liveRows.length = 0;
    counters.replaceChildren(...data.catalog.indicators.filter(item => item.category === category).map(buildCounter));
  }

  areaControls();
  categoryControls();
  render();
  $('#vergelijking').append(comparison(data, () => getIndicator(data, 'co2'), true));
  mountLanden($('#landenvergelijking')).then(() => {
    if (window.location.hash === '#landen') $('#landen').scrollIntoView();
  });
  mountResearch($('#opdrachten'), data, showIndicator);
  mountPopulationModel();
  $('#bronversie').textContent = `Gegevensmomentopname van ${data.snapshot.retrieved}.`;
  makeClock(now => {
    displayTime = now;
    updateMonitor?.(now);
    updateHero(now);
    for (const row of liveRows) updateMeter(row, now);
  }, pause);
  $('a[href="#vergelijken"]').addEventListener('click', () => comparisonTitle.focus({preventScroll: true}));
  $('a[href="#landen"]').addEventListener('click', () => $('#landen-title').focus({preventScroll: true}));
  showTab('cijfers');
  showHash();
  window.addEventListener('hashchange', showHash);
}

export async function initialize() {
  start(await loadData());
}
