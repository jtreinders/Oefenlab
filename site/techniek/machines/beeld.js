export const blue = '#105b83', cyan = '#087f99', orange = '#af471e', green = '#247652';
const dark = '#22354a';
export const defs = `<defs>
  <linearGradient id="staal" x2="0%" y2="100%"><stop stop-color="#f8fcff"/><stop offset=".27" stop-color="#bdcbd5"/><stop offset=".53" stop-color="#657d92"/><stop offset=".75" stop-color="#c5d3dd"/><stop offset="1" stop-color="#738a9f"/></linearGradient>
  <radialGradient id="gietwerk" cx=".35" cy=".2" r=".8"><stop stop-color="#e6edf2"/><stop offset=".65" stop-color="#9aacbb"/><stop offset="1" stop-color="#566c81"/></radialGradient>
  <linearGradient id="koper" x2="0%" y2="100%"><stop stop-color="#f6dbac"/><stop offset=".55" stop-color="#a86237"/><stop offset="1" stop-color="#75432e"/></linearGradient>
  <linearGradient id="water"><stop stop-color="#edfafe"/><stop offset="1" stop-color="#91d3e2"/></linearGradient>
  <linearGradient id="heet"><stop stop-color="#ffd8ae"/><stop offset="1" stop-color="#f6af87"/></linearGradient>
  <radialGradient id="druk"><stop stop-color="#e8faff"/><stop offset=".6" stop-color="#91d3e2"/><stop offset="1" stop-color="#eea264"/></radialGradient>
  <pattern id="snede" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="7" height="7" fill="#dbe4eb"/><path d="M0 0 V7" stroke="#718aa0" stroke-width="1"/></pattern>
  <filter id="diepte" x="-.2" y="-.2" width="1.4" height="1.4"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#30475b" flood-opacity=".28"/></filter>
  <marker id="pijl" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L6 3 L0 6 Z" fill="context-stroke"/></marker>
</defs>`;
// Kleur bij een berekende temperatuur, met een schaal die in het beeld past.
const WARMTE = [[0,[126,190,226]],[.3,[244,222,170]],[.6,[240,142,76]],[1,[190,45,34]]];
export function warmtekleur(temp, min, max) {
  const f = Math.min(1, Math.max(0, (temp - min) / (max - min)));
  const i = Math.max(1, WARMTE.findIndex(([g]) => f <= g));
  const [a, van] = WARMTE[i-1], [b, naar] = WARMTE[i];
  return `rgb(${van.map((v, k) => Math.round(v + (naar[k] - v) * (f - a) / (b - a))).join(' ')})`;
}
export const warmteschaal = (x, y, w, min, max) => `<g class="machine-label"><linearGradient id="warmteschaal">${WARMTE.map(([g, k]) => `<stop offset="${g}" stop-color="rgb(${k.join(' ')})"/>`).join('')}</linearGradient>
  <rect x="${x}" y="${y}" width="${w}" height="10" rx="3" fill="url(#warmteschaal)" stroke="#30495d"/><text x="${x-6}" y="${y+10}" text-anchor="end">${min} °C</text><text x="${x+w+6}" y="${y+10}">${max} °C</text></g>`;
export const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
export const shaft = (x, y, w, h = 16) => `<rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="3" fill="url(#staal)" stroke="${dark}" stroke-width="1.5"/>`;
export const bolt = (x, y, r = 5) => `<g transform="translate(${x} ${y})"><circle r="${r+1}" fill="#50697e"/><path d="M${-r} 0 l${r/2} ${-r*.87} h${r} l${r/2} ${r*.87} l${-r/2} ${r*.87} h${-r} Z" fill="url(#staal)" stroke="${dark}"/><path d="M${-r*.55} 0 H${r*.55}" stroke="#51677a"/></g>`;
export const bearing = (x, y, r = 18) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#snede)" stroke="${dark}" stroke-width="2"/><circle r="${r*.62}" fill="#eef5fb" stroke="#64788b"/>${repeat(8, i => `<circle cy="${-r*.79}" r="${r*.12}" fill="#546c85" transform="rotate(${i*45})"/>`)}<circle r="${r*.48}" fill="url(#staal)" stroke="${dark}"/></g>`;
export const pipe = (d, w = 22, fill = '#dcf0f9') => `<path d="${d}" fill="none" stroke="#30495d" stroke-width="${w+9}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="url(#staal)" stroke-width="${w+5}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const flow = (d, phase, color = blue, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="9 12" stroke-dashoffset="${-(phase*90)%21}" marker-end="url(#pijl)" stroke-linecap="round"/>`;
export const label = (name, x, y, px, py, align = 'start') => `<g class="machine-label"><path d="M${px} ${py} L${x} ${y+5}" stroke="#526982" stroke-width="1.2"/><circle cx="${px}" cy="${py}" r="2.6" fill="#22354a"/><text x="${x}" y="${y}" text-anchor="${align}">${name}</text></g>`;
export const text = (value, x, y, align = 'middle') => `<text x="${x}" y="${y}" text-anchor="${align}">${value}</text>`;
export const valveCheck = (x, y, open, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-15" y="-15" width="30" height="30" rx="8" fill="url(#staal)" stroke="${dark}"/><path d="M-12 -7 H-4 L2 0 L-4 7 H-12 M12 -9 H4 M12 9 H4" fill="none" stroke="${dark}" stroke-width="2"/><circle cx="${open ? 7 : 1}" r="5" fill="#be7850" stroke="${dark}"/></g>`;
export const gear = (x, y, radius, teeth, angle) => {
  const polygon = repeat(teeth * 4, i => {
    const theta = i * Math.PI / (teeth * 2);
    const r = i % 4 === 1 || i % 4 === 2 ? radius : radius * 0.82;
    return `${r * Math.cos(theta)},${r * Math.sin(theta)} `;
  });
  return `<g transform="translate(${x} ${y}) rotate(${angle})"><polygon points="${polygon}" fill="url(#staal)" stroke="${dark}" stroke-width="2"/><circle r="${radius*.66}" fill="url(#gietwerk)" stroke="#384d60"/>${repeat(5, i => `<circle cy="${-radius*.48}" r="${radius*.084}" transform="rotate(${i*72})" fill="#44586d" stroke="#bfd3df"/>`)}${bearing(0,0,radius*.32)}<path d="M0 -8 V-3 H7" fill="none" stroke="#263b4d" stroke-width="2"/></g>`;
};
export const motor = (x, y, w = 138) => `<g transform="translate(${x} ${y})"><path d="M3 16 Q4 0 23 0 H${w-19} Q${w} 4 ${w} 20 V79 Q${w} 96 ${w-18} 98 H19 Q3 93 3 82Z" fill="url(#gietwerk)" stroke="${dark}" stroke-width="2"/>${repeat(7, i => `<path d="M19 ${16+i*10} H${w-16}" stroke="#51687d" stroke-width="4"/><path d="M21 ${15+i*10} H${w-18}" stroke="#d8e5ee" stroke-width="1.5"/>`)}<path d="M25 92 L16 109 H${w-15} L${w-27} 92" fill="url(#staal)" stroke="${dark}"/><rect x="36" y="-11" width="49" height="17" rx="3" fill="url(#staal)" stroke="${dark}"/>${bolt(12,48)}${bolt(w-9,48)}</g>`;
export function chart(xName, yName, lines, point, bounds = {}) {
  const xMax = bounds.x ?? Math.max(1, ...lines.flatMap(line => line.points.map(p => p[0])));
  const yMax = bounds.y ?? Math.max(1, ...lines.flatMap(line => line.points.map(p => p[1])));
  const tx = x => 84 + 500*x/xMax;
  const ty = y => 292 - 208*y/yMax;
  const fmt = number => number.toLocaleString('nl-NL', {maximumFractionDigits: 2});
  return `<g class="chart">
    ${repeat(6, i => `<path d="M84 ${ty(yMax*i/5)} H584 M${tx(xMax*i/5)} 84 V292" stroke="#d7e2eb"/>${text(fmt(yMax*i/5),72,ty(yMax*i/5)+5,'end')}${text(fmt(xMax*i/5),tx(xMax*i/5),315)}`)}
    <path d="M84 84 V292 H584" fill="none" stroke="${dark}" stroke-width="2"/>
    ${text(yName,84,66,'start')}${text(xName,584,342,'end')}
    ${lines.map((l,i) => `<polyline points="${l.points.map(([x,y])=>`${tx(x)},${ty(y)}`).join(' ')}" fill="none" stroke="${l.color}" stroke-width="3" ${i%2 ? 'stroke-dasharray="7 4"' : ''}/><path d="M${84+i*172} 40 h20" stroke="${l.color}" stroke-width="3" ${i%2 ? 'stroke-dasharray="7 4"' : ''}/>${text(l.name,111+i*172,45,'start')}`).join('')}
    ${point ? `<circle cx="${tx(point[0])}" cy="${ty(point[1])}" r="6" fill="#fff" stroke="${dark}" stroke-width="3"/>` : ''}
  </g>`;
}
