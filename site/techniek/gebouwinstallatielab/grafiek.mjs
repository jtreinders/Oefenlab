import { fmt } from './lessen.mjs';

export function plot(canvas, current, previous, cursor) {
  const scale = Math.min(2, devicePixelRatio || 1);
  const w = 540, h = 232;
  canvas.width = w * scale; canvas.height = h * scale;
  const c = canvas.getContext('2d');
  c.scale(scale, scale);
  const { points, guides, discrete } = current;
  const old = previous?.points ?? [];
  const all = [...points, ...old];
  let xmin = Math.min(...all.map(([x]) => x)), xmax = Math.max(...all.map(([x]) => x));
  if (discrete) { xmin -= 0.3; xmax += 0.3; }
  const ys = [...all.map(([, y]) => y), ...guides.map(([y]) => y)];
  let ymin = Math.min(...ys), ymax = Math.max(...ys);
  const spread = ymax - ymin || 2;
  ymin -= spread * 0.09; ymax += spread * 0.09;
  const x = n => 64 + (n - xmin) / (xmax - xmin) * 452;
  const y = n => 184 - (n - ymin) / (ymax - ymin) * 154;
  const line = (x1, y1, x2, y2, color, width = 1) => {
    c.strokeStyle = color; c.lineWidth = width;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  };
  const label = (text, px, py, align = 'center', color = '#253342') => {
    c.textAlign = align;
    c.fillStyle = color;
    c.font = 'bold 15px "Atkinson Hyperlegible", sans-serif';
    c.fillText(text, px, py);
  };
  c.fillStyle = '#f9fbfd'; c.fillRect(0, 0, w, h);
  for (let i = 0; i <= 4; i++) {
    const v = ymin + (ymax - ymin) * i / 4;
    line(64, y(v), 516, y(v), '#d2dde4');
    label(fmt(v, spread > 30 ? 0 : 1), 57, y(v) + 5, 'right');
  }
  line(64, 30, 64, 184, '#536474');
  line(64, 184, 516, 184, '#536474');
  const ticks = discrete ? points.map(([v]) => v) : Array.from({ length: 5 }, (_, i) => xmin + (xmax - xmin) * i / 4);
  ticks.forEach(v => {
    line(x(v), 184, x(v), 190, '#536474');
    label(fmt(v, xmax - xmin > 30 ? 0 : 2), x(v), 206);
  });
  label(current.y, 65, 20, 'left');
  label(current.x, 294, 226);

  c.setLineDash([6, 4]);
  guides.forEach(([v, name]) => {
    line(64, y(v), 516, y(v), '#74828d', 1.4);
    // De legenda buiten het canvas geeft de betekenis van de referentielijnen.
    label(fmt(v, spread > 30 ? 0 : 1), 510, y(v) - 5, 'right', '#40515f');
  });
  if (cursor !== undefined && cursor >= xmin && cursor <= xmax) line(x(cursor), 30, x(cursor), 184, '#aa591c', 1.8);
  c.setLineDash([]);

  function series(data, color, reference) {
    if (!data.length) return;
    if (reference) c.setLineDash([7, 4]);
    if (!discrete) data.slice(1).forEach(([px, py], i) => line(x(data[i][0]), y(data[i][1]), x(px), y(py), color, 2.4));
    c.setLineDash([]);
    if (discrete || data.length < 9) for (const [px, py] of data) {
      c.fillStyle = color;
      c.beginPath();
      if (reference) c.rect(x(px) - 4, y(py) - 4, 8, 8);
      else c.arc(x(px), y(py), 4, 0, 2 * Math.PI);
      c.fill();
    }
  }
  series(old, '#76528d', true);
  series(points, '#086b62', false);
}
