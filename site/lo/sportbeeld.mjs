import { $, clamp, fmt } from './sportlab.mjs';

export const palette = ['#145b91', '#9d410c', '#167354', '#684086'];

export function canvas(label, width = 720, height = 385) {
  const view = document.createElement('canvas');
  view.className = 'sport-stage';
  view.width = width * 2;
  view.height = height * 2;
  view.setAttribute('role', 'img');
  view.setAttribute('aria-label', label);
  const ctx = view.getContext('2d');
  ctx.scale(2, 2);
  return {view, ctx, width, height};
}

export function line(ctx, points, color, width = 1, dash = []) {
  if (!points.length) return;
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function text(ctx, label, x, y, color = '#16233b', size = 20, align = 'left') {
  ctx.font = `700 ${size}px "Atkinson Hyperlegible", sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(label, x, y);
}

export function legend(root, series) {
  root.innerHTML = series.map(({label, color, dash}) =>
    `<span class="sport-key"><i aria-hidden="true" class="${dash?.length ? 'dash' : ''}" style="--series:${color}"></i>${label}</span>`).join('');
}

function niceStep(span, count) {
  const raw = span / count;
  const scale = 10 ** Math.floor(Math.log10(raw || 1));
  return ([1, 2, 2.5, 5, 10].find(factor => factor * scale >= raw) || 10) * scale;
}

export function chart(scene, series, {unit, xUnit, maxX, maxY, minY = 0, cursor, bands = []}) {
  const {ctx, width, height} = scene;
  const left = 73, right = width - 18, top = 38, bottom = height - 57;
  const x = value => left + (right - left) * value / maxX;
  const y = value => bottom - (bottom - top) * (value - minY) / (maxY - minY);
  ctx.fillStyle = '#fbfdff';
  ctx.fillRect(0, 0, width, height);
  bands.forEach(([start, end]) => {
    ctx.fillStyle = '#e9f2f1';
    ctx.fillRect(x(start), top, x(end) - x(start), bottom - top);
  });
  const yStep = niceStep(maxY - minY, 5);
  for (let value = Math.ceil(minY / yStep) * yStep; value <= maxY + 1e-8; value += yStep) {
    line(ctx, [[left, y(value)], [right, y(value)]], '#d6e0ea');
    text(ctx, fmt(value, 3), left - 9, y(value) + 6, '#42546b', 20, 'right');
  }
  const xStep = niceStep(maxX, 6);
  for (let value = 0; value <= maxX + 1e-8; value += xStep) {
    line(ctx, [[x(value), top], [x(value), bottom]], '#e0e8ef');
    text(ctx, fmt(value, 3), x(value), bottom + 24, '#42546b', 20, 'center');
  }
  line(ctx, [[left, top], [left, bottom], [right, bottom]], '#50647b', 2);
  text(ctx, unit, left, 25);
  text(ctx, xUnit, right, height - 9, '#16233b', 20, 'right');
  ctx.save();
  ctx.beginPath();
  ctx.rect(left - 1, top - 4, right - left + 2, bottom - top + 8);
  ctx.clip();
  series.forEach(({points, color, dash}) => line(ctx, points.map(([t, v]) => [x(t), y(v)]), color, 3.5, dash));
  if (cursor != null) line(ctx, [[x(cursor), top], [x(cursor), bottom]], '#16233b', 2, [4, 5]);
  ctx.restore();
}

export function timeline(draw, {unit = 's', step = .05, rates = true, playDuration = 0} = {}) {
  const node = document.createElement('div');
  node.className = 'sport-tools';
  node.innerHTML = `<div class="sport-time"><label for="sport-tijd">Tijd</label><input id="sport-tijd" type="range" min="0" step="any"><output for="sport-tijd"></output></div>
    <div class="sport-actions">
      <button type="button" class="btn sec" data-act="first">Opnieuw</button>
      <button type="button" class="btn sec" data-act="back" aria-label="Stap terug">‹</button>
      <button type="button" class="btn" data-act="play">Afspelen</button>
      <button type="button" class="btn sec" data-act="next" aria-label="Stap vooruit">›</button>
      ${rates ? '<label>Tempo <select aria-label="Afspeeltempo"><option value="1">1×</option><option value=".5">½×</option><option value=".25">¼×</option></select></label>' : ''}
    </div>`;
  const input = $('input', node), output = $('output', node), play = $('[data-act=play]', node);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let t = 0, end = 1, request = null, last = null, buttons = {}, capture = null;
  function show() {
    input.max = end;
    input.value = t;
    output.value = `${fmt(t, 2)} ${unit}`;
    input.setAttribute('aria-valuetext', output.value);
    buttons.back.disabled = t <= 0;
    buttons.next.disabled = t >= end;
    play.hidden = reduced.matches;
  }
  function stop() {
    if (request != null) cancelAnimationFrame(request);
    request = null;
    last = null;
    play.textContent = 'Afspelen';
  }
  function frame(now) {
    const rate = rates ? Number($('select', node).value) : 1;
    t = Math.min(end, t + (last == null ? 0 : (now - last) * rate / 1000 * (playDuration ? end / playDuration : 1)));
    last = now;
    show();
    draw(t, t === end);
    if (t >= end) stop();
    else request = requestAnimationFrame(frame);
  }
  function seek(value) {
    stop();
    t = clamp(value, 0, end);
    show();
    draw(t, true);
  }
  for (const button of node.querySelectorAll('button')) buttons[button.dataset.act] = button;
  buttons.first.onclick = () => seek(0);
  buttons.back.onclick = () => seek(capture ? capture(t, -1) : t - step);
  buttons.next.onclick = () => seek(capture ? capture(t, 1) : t + step);
  play.onclick = () => {
    if (request != null) { stop(); draw(t, true); return; }
    if (t >= end) t = 0;
    play.textContent = 'Pauzeren';
    request = requestAnimationFrame(frame);
  };
  input.oninput = () => seek(input.valueAsNumber);
  input.onkeydown = event => {
    const direction = {ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1}[event.key];
    if (!direction) return;
    event.preventDefault();
    seek(capture ? capture(t, direction) : t + direction * step);
  };
  reduced.addEventListener('change', () => { if (reduced.matches) stop(); play.hidden = reduced.matches; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop(); }).observe(node);
  return {node, seek, stop, get time() { return t; }, setEnd(value, at = t, keyframes = null) {
    end = Math.max(.001, value);
    capture = keyframes;
    seek(at);
  }};
}
