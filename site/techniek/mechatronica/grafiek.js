import {fmt, node, svg} from './lab.js';
const colors = ['#126482','#ab460d','#5742a2','#207245','#9d2b58','#354254'];
export function chart(parent, title, series, {xLabel='Tijd (s)', yLabel='', height=174, log=false}={}) {
  const box = node('div', undefined, {className:'mc-chart'});
  parent.append(box);
  const image = svg(box, title, '0 0 640 ' + height);
  const legend = node('div', undefined, {className:'mc-graph-key'});
  series.forEach((s,i) => {
    const item = node('span', s.label);
    item.style.setProperty('--series', colors[i]);
    legend.append(item);
  });
  box.append(legend);
  return (rows, domain, cursor) => {
    if (!rows.length) return;
    const values = rows.flatMap(r=>series.map(s=>r[s.key]).filter(Number.isFinite));
    const lo = domain?.[0] ?? Math.min(...values,0);
    const hi = domain?.[1] ?? Math.max(...values,0.001);
    const x0 = log ? Math.log10(rows[0].x) : rows[0].x;
    const x1 = Math.max(x0+(rows.length===1 ? 1 : .001),log ? Math.log10(rows.at(-1).x) : rows.at(-1).x);
    const bottom=height-31, top=23, left=67, right=620;
    const px=x=>left+(right-left)*((log?Math.log10(x):x)-x0)/(x1-x0);
    const py=y=>bottom-(bottom-top)*(y-lo)/Math.max(hi-lo,0.001);
    const ticks = Array.from({length:5},(_,i) => {
      const x=x0+(x1-x0)*i/4, y=lo+(hi-lo)*i/4;
      return `<path d="M${left} ${py(y)}H${right} M${px(log?10**x:x)} ${top}V${bottom}" stroke="#d7e1eb"/>
        <text x="61" y="${py(y)+4}" text-anchor="end">${fmt(y,2)}</text><text x="${px(log?10**x:x)}" y="${bottom+15}" text-anchor="middle">${fmt(log?10**x:x,3)}</text>`;
    }).join('');
    const lines = series.map(({key,dots},i) => {
      if(dots) return rows.filter(r=>Number.isFinite(r[key])).map(r=>
        `<circle cx="${px(r.x)}" cy="${py(r[key])}" r="4" fill="white" stroke="${colors[i]}" stroke-width="2"/>`).join('');
      let penDown=false;
      const d=rows.map(r=>{
        if (!Number.isFinite(r[key])) {penDown=false;return '';}
        const op=penDown?'L':'M';
        penDown=true;
        return op+px(r.x).toFixed(2)+','+py(r[key]).toFixed(2);
      }).join('');
      return `<path d="${d}" fill="none" stroke="${colors[i]}" stroke-width="2.5" ${i%2?'stroke-dasharray="7 4"':''}/>`;
    }).join('');
    const marker=Number.isFinite(cursor)?`<path d="M${px(cursor)} ${top}V${bottom}" stroke="#247258" stroke-width="2" stroke-dasharray="3 4"/>`:'';
    image.innerHTML = `<g font-family="sans-serif" font-size="12" fill="#26374c">${ticks}<path d="M${left} ${top}V${bottom}H${right}" fill="none" stroke="#647589"/>${lines}${marker}<text x="${left}" y="15">${yLabel}</text><text x="344" y="${height-2}" text-anchor="middle">${xLabel}</text></g>`;
    const last=rows.at(-1);
    image.setAttribute('aria-label',title + '. Laatste punt ' + fmt(last.x) + '. ' + series.map(s=>s.label+' '+(Number.isFinite(last[s.key])?fmt(last[s.key]):'geen waarde')).join('. '));
  };
}
