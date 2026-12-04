// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {barValue, serializeStatisticsAnswer, statisticsDraft} from './invoer.js';

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const numberText = value => String(value).replace('.', ',');
const symbolShape = `
  <path d="M2 13 C2 1 22 1 22 13 V17 Q22 20 19 20 H5 Q2 20 2 17 Z"/>
  <path class="statistics-symbol-mark" d="M6 11 L9 8 M15 11 L18 8"/>`;

const symbol = (half = false) => `<svg class="statistics-symbol" viewBox="0 0 24 24" aria-hidden="true">
  ${half ? `<svg width="12" height="24" overflow="hidden">${symbolShape}</svg>` : symbolShape}
</svg>`;

function symbols(halves) {
  return Array.from({length: Math.ceil(halves / 2)}, (_, i) => {
    const half = i === Math.floor(halves / 2);
    return `<button type="button" class="ol-btn-ghost statistics-mark"
      aria-label="${half ? 'Half symbool markeren' : 'Heel symbool markeren'}" aria-pressed="false">${symbol(half)}</button>`;
  }).join('');
}

export function pictureDiagram({caption, unit, showHalf, rows}) {
  const legend = `${symbol()}<span>Heel symbool = ${unit} broodjes</span>`;
  const half = showHalf ? `${symbol(true)}<span>Half symbool = ${unit / 2} broodjes</span>` : '';
  return `<figure><figcaption>${escape(caption)}</figcaption>
    <div class="statistics-legend">${legend}${half}</div>
    <p class="ol-muted">Tik op een symbool om het te markeren tijdens het tellen.</p>
    <table><thead><tr><th scope="col">Dag</th><th scope="col">Symbolen</th></tr></thead><tbody>
    ${rows.map(({label, halves}) => `<tr><th scope="row">${escape(label)}</th>
      <td>${halves ? `<div class="statistics-symbols" role="group" aria-label="Symbolen bij ${escape(label)}">${symbols(halves)}</div>`
        : 'Geen symbolen'}</td></tr>`).join('')}
    </tbody></table></figure>`;
}

export function frequencyTable({caption, columns, rows}, input) {
  return `<div class="table-wrap"><table><caption>${escape(caption)}</caption>
    <thead><tr>${columns.map(label => `<th scope="col">${escape(label)}</th>`).join('')}</tr></thead><tbody>
    ${rows.map(row => `<tr>${row.map((value, i) => {
      const cell = value?.field ? input(value.field, true) : escape(value);
      return i === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function observations({caption, items}) {
  return `<figure><figcaption>${escape(caption)}</figcaption><ul class="statistics-observations">
    ${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul></figure>`;
}

const WIDTH = 360;
const TOP = 30;
const BASE = 216;
const RIGHT = 354;

function geometry(chart) {
  const {min, max, step, ticks} = chart;
  const intervals = (max - min) / step;
  if (![min, max, step].every(Number.isSafeInteger) || min < 0 || max <= min || step <= 0
      || !Number.isInteger(intervals) || intervals > 10 || ticks.length !== intervals + 1
      || ticks.some((label, i) => !Number.isSafeInteger(label) || (i > 0 && label <= ticks[i - 1]))) {
    throw new RangeError('Ongeldige schaal voor het staafdiagram.');
  }
  const left = Math.max(42, 12 + 7 * Math.max(...ticks.map(label => String(label).length)));
  const width = (RIGHT - left) / chart.bars.length;
  const y = value => BASE - (BASE - TOP) * ((value - min) / (max - min));
  return {left, width, y};
}

export function barDiagram(chart, draft, index) {
  const {left, width, y} = geometry(chart);
  const values = chart.bars.map(bar => bar.field ? barValue(draft.bars[bar.field], chart.min, chart.max) : bar.value);
  const interactive = chart.bars.some(bar => bar.field);
  const axis = chart.ticks.map((tick, i) => {
    const height = y(chart.min + i * chart.step);
    return `<line class="statistics-grid" x1="${left}" x2="${RIGHT}" y1="${height}" y2="${height}"/>
      <text x="${left - 7}" y="${height + 4}" text-anchor="end">${tick}</text>`;
  }).join('');
  const bars = chart.bars.map((bar, i) => {
    const value = values[i];
    if (value !== null && (!Number.isSafeInteger(value) || value < chart.min || value > chart.max)) {
      throw new RangeError('Een staaf valt buiten de aangeboden schaal.');
    }
    const x = left + width * i;
    const center = x + width / 2;
    const mark = value === null ? '' : value === chart.min
      ? `<line class="statistics-zero" x1="${x + width / 5}" x2="${x + width * 4 / 5}" y1="${BASE}" y2="${BASE}"/>`
      : `<rect class="statistics-bar" x="${x + width / 5}" y="${y(value)}" width="${width * 3 / 5}" height="${BASE - y(value)}"/>`;
    const hitbox = bar.field ? `<rect class="statistics-bar-target" data-bar-field="${escape(bar.field)}" x="${x}" y="${TOP}"
      width="${width}" height="${BASE - TOP + 3}" fill="transparent"/>` : '';
    return `${mark}<text x="${center}" y="${BASE + 20}" text-anchor="middle">${escape(bar.label)}</text>${hitbox}`;
  }).join('');
  // De tekst geeft de standen op het rooster, zoals het beeld. Leerlingen lezen de as zelf.
  const positions = chart.bars.map((bar, i) => values[i] === null
    ? `${bar.label} is nog leeg.`
    : `${bar.label} eindigt ${numberText((values[i] - chart.min) / chart.step)} roosterafstanden boven de onderste lijn.`);
  return `<svg class="statistics-chart" data-chart="${index}" viewBox="0 0 ${WIDTH} 264" aria-hidden="true">
    <text x="4" y="18">${escape(chart.valueLabel)}</text>${axis}
    <path class="statistics-axis" d="M${left} ${TOP} V${BASE} H${RIGHT}"/>
    ${bars}<text x="${RIGHT}" y="257" text-anchor="end">${escape(chart.categoryLabel)}</text>
    </svg>
    <p class="ol-sr">${escape(chart.valueLabel)} per ${escape(chart.categoryLabel.toLowerCase())}.
    Aslabels van onder naar boven: ${chart.ticks.join(', ')}. ${escape(positions.join(' '))}
    ${interactive ? 'Gebruik de velden voor de staafhoogtes om het diagram aan te passen.' : ''}</p>`;
}

export function mountStatistics(visualRoot, inputRoot, data, {
  questionId, saved, onDraft = () => {}, formId, instructionId,
}) {
  const draft = statisticsDraft(questionId, data, saved);
  const fields = new Map(data.fields.map(field => [field.id, field]));
  const placed = new Set();
  const barCharts = new Map();
  const control = (id, hiddenLabel = false) => {
    const {label, format, options} = fields.get(id);
    const name = `<span${hiddenLabel ? ' class="ol-sr"' : ''}>${escape(label)}</span>`;
    const key = `data-statistics-field="${escape(id)}"${formId ? ` form="${escape(formId)}"` : ''}
      ${instructionId ? `aria-describedby="${escape(instructionId)}"` : ''}`;
    if (options) return `<label>${name}<select class="ol-input" ${key}><option value="">Kies een antwoord</option>
      ${options.map(([value, text]) => `<option value="${escape(value)}">${escape(text)}</option>`).join('')}</select></label>`;
    const mode = format === 'integer' || format === 'bar' ? 'numeric' : 'text';
    return `<label>${name}<input class="ol-input" ${key} inputmode="${mode}" maxlength="80" autocomplete="off" spellcheck="false"></label>`;
  };
  visualRoot.innerHTML = `<div class="statistics-presentation">${data.visuals.map((visual, index) => {
    if (visual.kind === 'list') return observations(visual);
    if (visual.kind === 'table') return frequencyTable(visual, (id, hidden) => {
      placed.add(id);
      return control(id, hidden);
    });
    if (visual.kind === 'picture') return pictureDiagram(visual);
    for (const bar of visual.bars) {
      if (bar.field) barCharts.set(bar.field, index);
    }
    return `<figure><figcaption>${escape(visual.caption)}</figcaption>
      <div data-chart-holder="${index}">${barDiagram(visual, draft, index)}</div></figure>`;
  }).join('')}</div>`;
  inputRoot.innerHTML = `<div class="statistics-fields">${data.fields.filter(field => !placed.has(field.id))
    .map(field => control(field.id)).join('')}</div>`;
  const marks = visualRoot.querySelectorAll('.statistics-mark');
  marks.forEach((el, index) => {
    el.setAttribute('aria-pressed', String(draft.marks.includes(index)));
    el.addEventListener('click', () => {
      const pressed = el.getAttribute('aria-pressed') === 'true';
      el.setAttribute('aria-pressed', String(!pressed));
      draft.marks = pressed ? draft.marks.filter(mark => mark !== index) : [...draft.marks, index];
      onDraft(draft);
    });
  });
  const controls = new Map([...visualRoot.querySelectorAll('[data-statistics-field]'),
    ...inputRoot.querySelectorAll('[data-statistics-field]')].map(el => [el.dataset.statisticsField, el]));
  const redraw = index => {
    visualRoot.querySelector(`[data-chart-holder="${index}"]`).innerHTML = barDiagram(data.visuals[index], draft, index);
  };
  const updateBar = (id, value) => {
    const el = controls.get(id);
    const index = barCharts.get(id);
    const {min, max} = data.visuals[index];
    draft.bars[id] = value;
    if (value.trim() && barValue(value, min, max) === null) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
    redraw(index);
  };
  for (const [id, el] of controls) {
    const isBar = barCharts.has(id);
    el.value = isBar ? draft.bars[id] : draft.values[id];
    if (isBar) {
      const {min, max} = data.visuals[barCharts.get(id)];
      if (el.value.trim() && barValue(el.value, min, max) === null) el.setAttribute('aria-invalid', 'true');
      el.addEventListener('keydown', event => {
        if (!['ArrowUp', 'ArrowDown'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        const current = barValue(el.value, min, max);
        const next = current === null ? min : Math.min(max, Math.max(min, current + (event.key === 'ArrowUp' ? 1 : -1)));
        el.value = String(next);
        updateBar(id, el.value);
        onDraft(draft);
      });
    }
    el.addEventListener('input', () => {
      el.removeAttribute('aria-invalid');
      if (isBar) updateBar(id, el.value);
      else draft.values[id] = el.value;
      onDraft(draft);
    });
  }
  // Gebruik lokale SVG-coördinaten, ook bij schaalverandering en op aanraakschermen.
  for (const holder of visualRoot.querySelectorAll('[data-chart-holder]')) {
    holder.addEventListener('click', event => {
      const id = event.target.dataset.barField;
      if (!barCharts.has(id)) return;
      const svg = event.target.ownerSVGElement;
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const {y} = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      const {min, max, step} = data.visuals[barCharts.get(id)];
      const fraction = Math.min(1, Math.max(0, (BASE - y) / (BASE - TOP)));
      const interval = Math.round(fraction * ((max - min) / step));
      const value = String(min + interval * step);
      controls.get(id).value = value;
      updateBar(id, value);
      onDraft(draft);
    });
  }
  return {
    answer: () => serializeStatisticsAnswer(data, draft),
    showFeedback(components) {
      for (const [id, el] of controls) {
        if (components?.[id] === false) el.setAttribute('aria-invalid', 'true');
        else el.removeAttribute('aria-invalid');
      }
    },
    reset() {
      marks.forEach(el => el.setAttribute('aria-pressed', 'false'));
      draft.marks = [];
      for (const [id, el] of controls) {
        el.value = '';
        el.removeAttribute('aria-invalid');
        if (barCharts.has(id)) updateBar(id, '');
        else draft.values[id] = '';
      }
      onDraft(draft);
    },
  };
}
