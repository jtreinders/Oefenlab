const colors = ['#176a95', '#a84320', '#19746c'];
const format = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 });

export function plotsOf(result) {
  return result.charts.flatMap(plot => [...new Set(plot.series.map(series => series.unit))].map(unit => {
    const series = plot.series.filter(item => item.unit === unit);
    return { ...plot, unit, series, name: series.length > 1 ? `${series[0].label} en ${series.length - 1 === 1 ? 'vergelijking' : 'vergelijkingen'}` : series[0].label };
  }));
}

export function paintGraph(canvas, plot, marker) {
  const box = canvas.getBoundingClientRect();
  const width = box.width;
  const height = box.height;
  if (!width || !height) return;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  const values = plot.series.flatMap(item => item.values).filter(Number.isFinite);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || max * 0.1 || 1;
  const lo = Math.max(0, min - span * 0.12);
  const hi = Math.max(lo + span * 0.1, max + span * 0.12);
  const xStart = plot.x[0];
  const xEnd = plot.x.at(-1);
  const left = width < 410 ? 44 : 60;
  const bottom = height - 31;
  const right = width - 18;
  const xPos = x => left + (x - xStart) / (xEnd - xStart || 1) * (right - left);
  const yPos = y => bottom - (y - lo) / (hi - lo) * (bottom - 26);

  ctx.font = '13px "Atkinson Hyperlegible", sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) {
    const y = lo + (hi - lo) * i / 4;
    ctx.fillStyle = '#314c61';
    ctx.fillText(format.format(y), left - 6, yPos(y));
    ctx.strokeStyle = '#d7e3ed';
    ctx.beginPath();
    ctx.moveTo(left, yPos(y));
    ctx.lineTo(right, yPos(y));
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  const ticks = Math.min(width < 410 ? 4 : 7, plot.x.length);
  for (let i = 0; i < ticks; i++) {
    const x = xStart + (xEnd - xStart) * i / Math.max(1, ticks - 1);
    ctx.fillText(format.format(x), xPos(x), bottom + 14);
  }
  ctx.textAlign = 'left';
  ctx.fillText(plot.unit || 'Verhouding', left, 13);
  if (Number.isFinite(marker)) {
    ctx.beginPath();
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = '#515975';
    ctx.moveTo(xPos(marker), 18);
    ctx.lineTo(xPos(marker), bottom);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  plot.series.forEach((item, index) => {
    ctx.strokeStyle = colors[index];
    ctx.fillStyle = colors[index];
    ctx.lineWidth = 2.5;
    ctx.setLineDash(index ? [5, 4] : []);
    ctx.beginPath();
    let joined = false;
    item.values.forEach((value, i) => {
      if (!Number.isFinite(value)) { joined = false; return; }
      const x = xPos(plot.x[i]);
      const y = yPos(value);
      if (joined) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      joined = true;
    });
    ctx.stroke();
    ctx.setLineDash([]);
    if (item.values.length <= 8) item.values.forEach((value, i) => {
      if (!Number.isFinite(value)) return;
      ctx.beginPath();
      ctx.arc(xPos(plot.x[i]), yPos(value), 3.2, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

export { colors };
