const left = 64;
const right = 588;
const top = 10;
const bottom = 102;
const width = 600;
const height = 126;
const colors = ['#17658b', '#a33d12', '#60429b', '#3d6945'];
const patterns = ['', '8 3', '3 3', '8 3 2 3'];
export const format = (number, digits = 2) => number.toLocaleString('nl-NL', {maximumFractionDigits: digits});
const xAt = (t, start, end) => left + (t - start) / (end - start) * (right - left);

function wave(frames, key, x, y) {
  // Keep the extrema per screen column, so narrow switching pulses survive zooming out.
  let pixel = -1;
  let points = [];
  let segments = [];
  function flush() {
    if (!points.length) return;
    const min = points.reduce((a,b) => a[key] < b[key] ? a : b);
    const max = points.reduce((a,b) => a[key] > b[key] ? a : b);
    for (const f of [...new Set([points[0], min, max, points.at(-1)])].sort((a,b) => a.t - b.t)) {
      segments.push(x(f.t).toFixed(2) + ',' + y(f[key]).toFixed(2));
    }
  }
  for (const frame of frames) {
    const next = Math.floor(x(frame.t));
    if (pixel !== next) {
      flush();
      pixel = next;
      points = [];
    }
    points.push(frame);
  }
  flush();
  return 'M' + segments.join(' L');
}

function plot(frames, unit, traces, formatTime) {
  const start = frames[0].t;
  const end = frames.at(-1).t;
  let min = 0;
  let max = 0;
  for (const f of frames) {
    for (const {id} of traces) {
      min = Math.min(min, f[id]);
      max = Math.max(max, f[id]);
    }
  }
  const pad = (max - min || 1) * 0.06;
  min -= pad;
  max += pad;
  const x = t => xAt(t,start,end);
  const y = value => bottom - (value - min) / (max - min) * (bottom - top);
  const horizontal = [0, 0.25, 0.5, 0.75, 1].map(f => {
    const y = top + (bottom - top) * f;
    const label = format(max - (max - min) * f);
    return `<path class="grid" d="M${left},${y} H${right}"/><text x="58" y="${y + 5}" text-anchor="end">${label}</text>`;
  }).join('');
  const vertical = [0, 0.25, 0.5, 0.75, 1].map(f => {
    const x = left + (right - left) * f;
    return `<path class="grid" d="M${x},${top} V${bottom}"/>`;
  }).join('');
  const curves = traces.map(({id, color, pattern}) =>
    `<path class="wave" data-wave="${id}" stroke="${color}" stroke-dasharray="${pattern}" d="${wave(frames,id,x,y)}"/>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafiek in ${unit}. ${traces.map(t => t.label).join(', ')}.">
    ${horizontal}${vertical}
    <path class="grid zero" d="M${left},${y(0)} H${right}"/>
    ${curves}
    <line class="cursor" x1="${left}" y1="${top}" x2="${left}" y2="${bottom}"/>
    <text x="5" y="120">${unit}</text>
    <text x="${left}" y="120">${formatTime(start)}</text>
    <text x="${right}" y="120" text-anchor="end">${formatTime(end)}</text>
  </svg>`;
}

export function prepareScope(plots, readouts, frames, groups, hidden, seek, formatTime = t => `${format(t * 1000)} ms`) {
  const channels = [];
  plots.innerHTML = groups.map(([unit, ...traces]) => {
    const group = traces.map((trace, i) => ({...trace, unit, color: colors[i], pattern: patterns[i]}));
    channels.push(...group);
    const buttons = group.map(({id,label,color}) =>
      `<button type="button" class="btn sec trace-toggle" data-trace="${id}" aria-pressed="${!hidden.has(id)}">
        <span class="trace-dot" style="--trace:${color}"></span>${label}</button>`).join('');
    return `<figure class="scope-plot">${plot(frames,unit,group,formatTime)}
      <figcaption class="trace-controls buttons">${buttons}</figcaption></figure>`;
  }).join('');
  readouts.innerHTML = channels.map(({id,label,color}) =>
    `<div data-reading="${id}" style="--trace:${color}"><dt>${label}</dt><dd></dd></div>`).join('');
  for (const channel of channels) {
    const {id} = channel;
    const curve = plots.querySelector(`[data-wave="${id}"]`);
    const button = plots.querySelector(`[data-trace="${id}"]`);
    const reading = readouts.querySelector(`[data-reading="${id}"]`);
    const updateVisibility = () => {
      button.setAttribute('aria-pressed', String(!hidden.has(id)));
      curve.style.visibility = hidden.has(id) ? 'hidden' : 'visible';
      reading.hidden = hidden.has(id);
    };
    updateVisibility();
    button.addEventListener('click', () => {
      if (hidden.has(id)) hidden.delete(id);
      else hidden.add(id);
      updateVisibility();
    });
    channel.reading = reading.querySelector('dd');
  }
  const cursors = [...plots.querySelectorAll('.cursor')];
  for (const svg of plots.querySelectorAll('svg')) {
    svg.addEventListener('click', event => {
      const bound = svg.getBoundingClientRect();
      seek(Math.min(1, Math.max(0, ((event.clientX - bound.left) / bound.width * width - left) / (right - left))));
    });
  }
  return frame => {
    const x = xAt(frame.t, frames[0].t, frames.at(-1).t);
    for (const cursor of cursors) {
      cursor.setAttribute('x1', x);
      cursor.setAttribute('x2', x);
    }
    for (const {id, unit, reading} of channels) {
      const display = `${format(frame[id], unit === 'A' ? 4 : 2)} ${unit}`;
      if (reading.textContent !== display) reading.textContent = display;
    }
  };
}
