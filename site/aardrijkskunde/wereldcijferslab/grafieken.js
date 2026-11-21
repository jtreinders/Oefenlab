import {formatNumber, recentHistory, showValue} from './berekeningen.js';
import {element, selectField} from './interface.js';

const svgNamespace = 'http://www.w3.org/2000/svg';
const width = 600;
const height = 212;
const inset = {left: 82, right: 26, top: 14, bottom: 38};

function svgNode(tag, attributes, text = '') {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (text) node.textContent = text;
  return node;
}

export function plotDomain(points, bars) {
  const values = points.map(point => point.value);
  const max = Math.max(...values);
  const min = bars ? 0 : Math.min(...values);
  const range = max - min || Math.max(1, max * 0.1);
  const increment = 10 ** Math.floor(Math.log10(range / 4));
  const step = ([1, 2, 2.5, 5, 10].find(n => n * increment >= range / 4) ?? 10) * increment;
  const first = Math.floor(min / step);
  const last = Math.max(first + 1, Math.ceil(max / step));
  const ticks = Array.from({length: last - first + 1}, (_, i) => (first + i) * step);
  return {min: ticks[0], max: ticks.at(-1), step, ticks};
}

export function formatAxis(value, step) {
  const scale = Math.abs(value) >= 1e9 ? 1e9 : Math.abs(value) >= 1e6 ? 1e6 : 1;
  const scaled = value / scale;
  const digits = Number.isInteger(scaled) ? 0 : Math.max(1, 1 - Math.floor(Math.log10(step / scale)));
  const suffix = scale === 1e9 ? ' mld' : scale === 1e6 ? ' mln' : '';
  return new Intl.NumberFormat('nl-NL', {maximumFractionDigits: Math.min(4, digits)}).format(scaled) + suffix;
}

function plot(points, view, bars, title, interactive) {
  const graph = svgNode('svg', {viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': title, class: 'plot'});
  const right = width - inset.right;
  const bottom = height - inset.bottom;
  const span = right - inset.left;
  const domain = plotDomain(points, bars);
  const start = points[0].year;
  const end = points.at(-1).year;
  const mapX = year => start === end ? inset.left + span / 2 : inset.left + (year - start) * span / (end - start);
  const mapY = value => bottom - (value - domain.min) * (bottom - inset.top) / (domain.max - domain.min);
  const axisDigits = Math.max(0, 1 - Math.floor(Math.log10(domain.step)));
  for (const value of domain.ticks) {
    const y = mapY(value);
    graph.append(svgNode('line', {x1: inset.left, x2: right, y1: y, y2: y, class: 'gridline'}),
      svgNode('text', {x: inset.left - 8, y: y + 5, 'text-anchor': 'end'}, formatAxis(value, domain.step)));
  }
  const labelCount = Math.min(4, end - start + 1);
  for (let i = 0; i < labelCount; i++) {
    const year = labelCount === 1 ? start : Math.round(start + i * (end - start) / (labelCount - 1));
    graph.append(svgNode('text', {x: mapX(year), y: bottom + 24, 'text-anchor': 'middle'}, String(year)));
  }

  if (bars) {
    const barWidth = Math.min(26, span / (end - start + 1) * 0.67);
    for (const {year, value} of points) {
      const y = mapY(value);
      graph.append(svgNode('rect', {x: mapX(year) - barWidth / 2, y, width: barWidth,
        height: Math.max(0, bottom - y), rx: 2, class: 'chart-bar'}));
    }
  } else {
    const line = points.map((point, i) => {
      const action = i && point.year === points[i - 1].year + 1 ? 'L' : 'M';
      return `${action}${mapX(point.year)} ${mapY(point.value)}`;
    }).join(' ');
    graph.append(svgNode('path', {d: line, class: 'chart-line'}));
    if (points.length <= 20 || points.some((point, index) => index && point.year > points[index - 1].year + 1)) {
      for (const point of points) {
        graph.append(svgNode('circle', {cx: mapX(point.year), cy: mapY(point.value), r: 3.5, class: 'chart-point'}));
      }
    }
  }

  if (!interactive) return graph;
  const marker = svgNode('circle', {r: 6, class: 'chart-marker'});
  const guide = svgNode('line', {y1: inset.top, y2: bottom, class: 'chart-guide'});
  graph.append(guide, marker);
  const range = element('input', {type: 'range', min: '0', max: points.length - 1, value: points.length - 1});
  const selected = element('span', {class: 'graph-selected'});
  const field = element('label', {class: 'graph-picker'}, element('span', {}, 'Meetpunt kiezen'), range, selected);
  function select(index) {
    range.value = index;
    const {year, value} = points[index];
    const label = `${year} · ${showValue(view, value)} ${view.unit}`;
    selected.textContent = label;
    range.setAttribute('aria-valuetext', label);
    const x = mapX(year);
    marker.setAttribute('cx', x);
    marker.setAttribute('cy', mapY(value));
    guide.setAttribute('x1', x);
    guide.setAttribute('x2', x);
  }
  range.addEventListener('input', () => select(Number(range.value)));
  function locate(event) {
    const box = graph.getBoundingClientRect();
    if (!box.width) return;
    const x = (event.clientX - box.left) * width / box.width;
    const closest = points.reduce((best, point, i) =>
      Math.abs(mapX(point.year) - x) < Math.abs(mapX(points[best].year) - x) ? i : best, 0);
    select(closest);
  }
  graph.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') locate(event);
  });
  graph.addEventListener('click', locate);
  select(points.length - 1);
  if (points.length === 1) range.disabled = true;
  return element('div', {}, graph, field,
    element('p', {class: 'chart-note'}, `Verticale as vanaf ${formatNumber(domain.min, domain.min % 1 === 0 ? 0 : axisDigits)} ${view.unit}.`));
}

export function sparkline(points, view, title) {
  if (!points.length) return null;
  return plot(points, view, false, title, false);
}

export function dataTable(headers, rows, caption) {
  const head = element('thead', {}, element('tr', {}, ...headers.map(label => element('th', {scope: 'col'}, label))));
  const body = element('tbody', {}, ...rows.map(([label, ...values]) => element('tr', {},
    element('th', {scope: 'row'}, label), ...values.map(value => element('td', {}, value)))));
  return element('table', {}, element('caption', {class: 'ol-sr'}, caption), head, body);
}

export function historyGraph(indicator, getHistory, initialMode = 'absolute') {
  let years = 10;
  let bars = false;
  let mode = initialMode;
  const picture = element('div', {class: 'history-picture'});
  const table = element('details', {class: 'small-details'}, element('summary', {}, 'Bekijk de gegevenstabel'));
  const controls = element('div', {class: 'fields'},
    selectField('Periode', [[5, 'Laatste 5 jaar'], [10, 'Laatste 10 jaar'], [20, 'Laatste 20 jaar'], [0, 'Volledige reeks']], value => {
      years = Number(value);
      render();
    }, 10),
    selectField('Grafiektype', [['line', 'Lijn'], ['bars', 'Staven']], value => {
      bars = value === 'bars';
      render();
    }));
  if (indicator.views.relative) {
    controls.append(selectField('Eenheid', Object.entries(indicator.views).map(([key, view]) => [key, view.unit]), value => {
      mode = value;
      render();
    }, mode));
  }

  function render() {
    const points = recentHistory(getHistory(mode), years);
    const view = indicator.views[mode];
    const title = `${indicator.name} in ${view.unit}`;
    picture.replaceChildren();
    table.hidden = !points.length;
    controls.hidden = getHistory(mode).length === 0 && !indicator.views.relative;
    if (!points.length) {
      picture.append(element('p', {class: 'ol-muted'}, 'Geen historische meetpunten voor deze selectie.'));
      return;
    }
    const {year: first} = points[0];
    const {year: last} = points.at(-1);
    if (points.length < 2) {
      picture.append(element('p', {class: 'ol-muted'}, `Eén beschikbaar meetpunt (${first}). Voor een trend zijn meerdere jaren nodig.`));
    } else {
      picture.append(plot(points, view, bars, `${title}, ${first}–${last}`, true));
    }
    if (table.children.length > 1) table.lastElementChild.remove();
    table.append(dataTable(['Jaar', view.unit], points.map(({year, value}) => [String(year), showValue(view, value)]), title));
  }
  render();
  return element('section', {class: 'history'}, element('h3', {}, 'Historische ontwikkeling'), controls, picture, table);
}

export function comparisonBars(rows, view) {
  const max = Math.max(...rows.map(row => row.value), 1);
  return element('ul', {class: 'comparison-bars'},
    ...rows.map(({area, value}) => element('li', {},
      element('div', {class: 'bar-label'}, element('span', {}, area), element('b', {}, showValue(view, value))),
      element('div', {class: 'bar-track', 'aria-hidden': 'true'},
        element('span', {style: `width:${value / max * 100}%`})))),
  );
}
