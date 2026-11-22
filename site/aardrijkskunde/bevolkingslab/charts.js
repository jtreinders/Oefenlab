import { LABELS, percent } from './model.js';
import { number } from './questions.js';

const scaleStep = max => {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(max, 1)) - Math.log10(2));
  return [1, 2, 2.5, 5, 10].map(n => n * magnitude).find(step => step * 2 >= max) || 10 * magnitude;
};

export function bandValues(snapshot, unit) {
  return snapshot.bands.map(row => row.map(count => unit === 'share' ? percent(count, snapshot.total) : count));
}

export function makePyramid(container, onInspect) {
  const center = 215;
  const gap = 27;
  const span = 162;
  const rowHeight = 17.5;
  const height = 397;
  const rows = LABELS.map((label, index) => {
    const y = 7 + (20 - index) * rowHeight;
    return `<g class="age-row" data-band="${index}">
      <rect class="row-bg" x="10" y="${y - 1}" width="410" height="${rowHeight}" rx="3"/>
      ${[0, 1].map(sex => `<g transform="translate(${center + (sex ? gap : -gap)} ${y}) scale(${sex ? 1 : -1} 1)">
        <rect class="bar-data ${sex ? 'women' : 'men'}" width="${span}" height="12" y="1.5" rx="2"/>
        <rect class="bar-data cohort-bar" width="${span}" height="5" y="5" rx="1"/>
        <rect class="bar-data reference-bar" width="${span - 1}" height="14" y=".5" rx="2"/>
      </g>`).join('')}
      <text class="age-label" x="${center}" y="${y + 11.5}" text-anchor="middle">${label}</text>
    </g>`;
  }).join('');
  const xs = [center - gap - span, center - gap - span / 2, center - gap,
    center + gap, center + gap + span / 2, center + gap + span];
  container.innerHTML = `<svg viewBox="0 0 430 ${height}" role="img" aria-label="Bevolkingspiramide">
    ${xs.map(x => `<line class="axis" x1="${x}" x2="${x}" y1="5" y2="376"/>`).join('')}
    ${rows}
    ${xs.map(x => `<text class="tick" x="${x}" y="391" text-anchor="middle"></text>`).join('')}
  </svg>`;
  const svg = container.firstElementChild;
  const groups = [...svg.querySelectorAll('.age-row')];
  const ticks = [...svg.querySelectorAll('.tick')];
  groups.forEach((row, index) => {
    row.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') onInspect(index); });
    row.addEventListener('click', () => onInspect(index, true));
  });
  return {
    select(index) {
      groups.forEach((row, group) => row.classList.toggle('selected', group === index));
    },
    render(current, reference, unit, horizon, selected, animate = true) {
      const values = bandValues(current, unit);
      const max = Math.max(...horizon.flatMap(state => bandValues(state, unit).flat()));
      const half = scaleStep(max);
      const scale = half * 2;
      const observed = reference ? bandValues(reference, unit) : null;
      this.select(selected);
      svg.setAttribute('aria-label', `Bevolkingspiramide ${current.year}, ${unit === 'share' ? 'percentages van alle inwoners' : 'inwoners'}, mannen links en vrouwen rechts`);
      groups.forEach((row, index) => {
        row.querySelectorAll('.bar-data').forEach((bar, item) => {
          const sex = Math.floor(item / 3);
          const layer = item % 3;
          const trueCount = current.bands[index][sex];
          const cohortCount = current.trackedBands[index][sex];
          const count = layer === 0 ? values[index][sex]
            : layer === 1 ? (trueCount ? values[index][sex] * cohortCount / trueCount : 0) : observed?.[index][sex] || 0;
          bar.style.transitionDuration = animate ? '' : '0ms';
          bar.style.transform = `scaleX(${count / scale})`;
          bar.style.visibility = layer && !count ? 'hidden' : 'visible';
          if (layer === 2) bar.setAttribute('stroke-width', '1.6');
        });
      });
      [scale, half, 0, 0, half, scale].forEach((tick, i) => {
        ticks[i].textContent = number(tick) + (unit === 'share' ? '%' : '');
      });
    }
  };
}

export function lineChart(series, shown, definitions, { label, unit = '', markers = [], percentScale = false } = {}) {
  const width = 380;
  const left = 64;
  const right = 365;
  const top = 16;
  const bottom = 132;
  const values = series.flatMap(state => definitions.map(({ read }) => read(state))).filter(Number.isFinite);
  const highest = Math.max(0, ...values);
  const lowest = Math.min(0, ...values);
  const interval = percentScale ? 25 : scaleStep((highest - lowest) / 2);
  const min = Math.floor(lowest / interval) * interval;
  const max = percentScale ? 100 : Math.max(min + interval, Math.ceil(highest / interval) * interval);
  const x = year => left + (year - series[0].year) / Math.max(1, series[series.length - 1].year - series[0].year) * (right - left);
  const y = value => bottom - (value - min) / (max - min) * (bottom - top);
  const ticks = Array.from({ length: Math.round((max - min) / interval) + 1 }, (_, n) => min + interval * n);
  const cursor = x(shown.year);
  const middle = series[Math.floor((series.length - 1) / 2)].year;
  return `<svg viewBox="0 0 ${width} 161" role="img" aria-label="${label}, modeljaar ${shown.year}">
    ${ticks.map(tick => `<line class="axis ${tick === 0 ? 'zero' : ''}" x1="${left}" x2="${right}" y1="${y(tick)}" y2="${y(tick)}"/>
      <text class="tick" x="${left - 6}" y="${y(tick) + 4}" text-anchor="end">${number(tick)}${unit}</text>`).join('')}
    ${definitions.map(({ read, color, dash }) => `<polyline fill="none" stroke="${color}" stroke-width="2.6" stroke-dasharray="${dash || ''}"
      points="${series.filter(state => Number.isFinite(read(state))).map(state => `${x(state.year)},${y(read(state))}`).join(' ')}"/>`).join('')}
    <line class="cursor" x1="${cursor}" x2="${cursor}" y1="${top}" y2="${bottom}"/>
    ${definitions.filter(({ read }) => Number.isFinite(read(shown))).map(({ read, color }) =>
    `<circle cx="${cursor}" cy="${y(read(shown))}" r="3.5" fill="${color}" stroke="white"/>`).join('')}
    ${[...new Set([series[0].year, middle, series[series.length - 1].year])].map(year =>
    `<text class="tick" x="${x(year)}" y="151" text-anchor="middle">${year}</text>`).join('')}
    ${markers.map(({ year, value, name }) =>
    `<g><circle cx="${x(year)}" cy="${y(value)}" r="8" fill="var(--vak)"/><text class="marker" x="${x(year)}" y="${y(value) + 4}" text-anchor="middle">${name}</text></g>`).join('')}
  </svg>`;
}
