import { clamp, FLOOR, G } from './model.js';
import { number } from './content.js';

const line = (x1, y1, x2, y2, cls = 'seam') => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const text = (x, y, value, cls = 'label', anchor = 'start') =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${value}</text>`;
const rect = (x, y, w, h, cls, r = 0) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const circle = (x, y, r, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
const path = (d, cls) => `<path class="${cls}" d="${d}"/>`;
const arrow = (x1, y1, x2, y2, cls) =>
  `<line class="vector ${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#arrow-${cls})"/>`;
// Krachtenschaal zoals in Druk: alle krachtpijlen in een beeld delen één schaal, met een vast lijntje van 1, 2 of 5 × 10^n.
function forceScale(values, room, unit) {
  const raw = Math.max(...values) / 2 || 1, m = 10 ** Math.floor(Math.log10(raw)), bar = room / 2;
  const per = [1, 2, 5, 10].map(k => k * m).find(v => v >= raw * (1 - 1e-9));
  const length = value => value / per * bar;
  return {
    length,
    // dir: 1 = omlaag, -1 = omhoog. De punt wordt kleiner bij een korte pijl, zodat de lengte klopt.
    arrow(x, y, dir, value, cls = 'force') {
      const L = length(value);
      if (L < 1) return '';
      const head = Math.min(13, L * 0.7), end = y + dir * L, base = end - dir * head;
      return `<line class="vector ${cls}" x1="${x}" y1="${y}" x2="${x}" y2="${base}"/><path class="${cls} head" d="M${x - head * 0.45} ${base}H${x + head * 0.45}L${x} ${end}Z"/>`;
    },
    legend: (x = 36, y = 28) => `<g class="krachtenschaal"><path d="M${x} ${y - 6}V${y + 6}M${x} ${y}H${x + bar}M${x + bar} ${y - 6}V${y + 6}" fill="none" stroke="#1d3145" stroke-width="3"/>${text(x + bar + 8, y + 6, `${per.toLocaleString('nl-NL')} ${unit}`)}</g>`,
  };
}
const dim = (x1, x2, y, title) =>
  `${line(x1, y, x2, y, 'dim')}${line(x1, y - 5, x1, y + 5, 'dim')}${line(x2, y - 5, x2, y + 5, 'dim')}
   ${text((x1 + x2) / 2, y - 7, title, 'dimension', 'middle')}`;
const defs = `<defs>
  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" class="grid-line"/></pattern>
  <pattern id="ground" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V8" class="ground-line"/></pattern>
  <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#f0f5f7"/><stop offset="1" stop-color="#a8bac9"/></linearGradient>
  <linearGradient id="paint" x2="0" y2="1"><stop stop-color="#f8cb72"/><stop offset="1" stop-color="#d77b29"/></linearGradient>
  ${['motion-arrow', 'turn'].map(cls => `<marker id="arrow-${cls}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path class="${cls} head" d="M0 0L8 4L0 8Z"/></marker>`).join('')}
</defs>`;
const bolt = (x, y) => circle(x, y, 3.2, 'bolt');
function ground(y) {
  return `${rect(20, y, 640, 13, 'ground')}${line(20, y, 660, y, 'seam')}`;
}
function truss(length, width, panels) {
  const panel = length / panels;
  return rect(0, -width, length, width, 'truss-fill') +
    Array.from({ length: panels }, (_, i) => line(i * panel, 0, (i + 1) * panel, -width, 'truss') +
      line(i * panel, -width, (i + 1) * panel, 0, 'truss')).join('') +
    rect(0, -width, length, width, 'truss-outline');
}
function hook(x, y, size = 22) {
  return rect(x - 9, y - 8, 18, 12, 'paint') +
    path(`M${x} ${y + 3} v6 c0 9 10 5 10 0 M${x} ${y + 10}l${-size} 14h${2 * size}z`, 'cable') +
    rect(x - size, y + 24, size * 2, 24, 'cargo', 2) +
    line(x - size + 3, y + 44, x + size - 3, y + 28, 'cargo-line') +
    line(x - size + 3, y + 28, x + size - 3, y + 44, 'cargo-line');
}
function reaction(x, y, value, scale) {
  if (value <= 0) return `${text(x, y - 11, 'los', 'force-label', 'middle')}`;
  return scale.arrow(x, y, -1, value, 'reaction');
}

function craneDrawing(id, c, r, motion, show) {
  const tower = id === 'tower';
  const base = tower ? 218 : 208;
  const scale = tower ? 12 : 14;
  const floor = 365;
  const axisY = tower ? 99 : 289;
  const x = base + r.reach * scale;
  const tip = tower ? axisY : axisY - c.length * Math.sin(c.angle * Math.PI / 180) * 9.2;
  const loadY = floor - 51 - motion.height * (tower ? 12 : 11);
  const ax = base - r.halfSpan * scale;
  const bx = base + r.halfSpan * scale;
  const machine = tower ? `
    <g transform="translate(${base + 15},347) rotate(-90)">${truss(248, 30, 9)}</g>
    <g transform="translate(${base - 117},99)">${truss(454, 23, 16)}</g>
    ${path(`M${base - 104} 76 L${base} 31 L${base + 250} 76 M${base} 31 V76`, 'cable')}
    ${rect(base - 18, 98, 49, 26, 'paint', 3)}${rect(base + 3, 104, 22, 14, 'glass', 2)}
    ${rect(base - 84 - 18, 100, 36, 12 + c.ballast * 2, 'steel', 2)}
    ${line(base - 98, 106, base - 70, 106)}
    ${rect(ax - 12, 340, bx - ax + 24, 20, 'steel', 2)}
    ${rect(x - 13, 93, 26, 10, 'paint', 2)}
    ${circle(x - 7, 94, 4, 'bolt')}${circle(x + 7, 94, 4, 'bolt')}
    ${text(base - 109, 154, 'Ballast')}${text(x, 65, 'Loopkat', 'label', 'middle')}
  ` : `
    <g transform="translate(${base} ${axisY}) rotate(${Math.atan2(tip - axisY, x - base) * 180 / Math.PI})">
      ${rect(0, -13, Math.hypot(x - base, tip - axisY) * 0.53, 26, 'paint', 3)}
      ${rect(Math.hypot(x - base, tip - axisY) * 0.36, -10, Math.hypot(x - base, tip - axisY) * 0.47, 20, 'steel', 2)}
      ${rect(Math.hypot(x - base, tip - axisY) * 0.64, -7, Math.hypot(x - base, tip - axisY) * 0.36, 14, 'paint', 2)}
      ${line(13, 5, Math.hypot(x - base, tip - axisY) * 0.5, 5)}
    </g>
    ${path(`M${base + 35} 315 L${base + (x - base) * 0.52} ${axisY + (tip - axisY) * 0.52}`, 'hydraulic')}
    ${circle(base, axisY, 12, 'steel')}${bolt(base, axisY)}
    ${rect(base - 72, 299, 64, 32, 'steel', 4)}
    ${path(`M${base + 31} 320v-25h42l18 13v12Z`, 'glass')}
    ${rect(base - 97, 319, 194, 23, 'paint', 3)}
    ${[-60, -26, 48, 77].map(offset => circle(base + offset, 348, 11, 'tyre') + circle(base + offset, 348, 5, 'steel')).join('')}
    ${rect(ax, 325, bx - ax, 8, 'steel')}
    ${text(38, 304, 'Telescoopgiek', 'label')}${path(`M144 298L${base - 25} 274L${base + 22} 273`, 'dim')}
  `;
  let overlay = '';
  if (show) {
    const center = base + r.center * scale;
    const zy = tower ? 222 : 258;
    const unstableRight = r.left < 0;
    const unstableLeft = r.right < 0;
    const forces = forceScale([r.weight], 56, 'kN');
    const pivot = unstableLeft ? ax : bx;
    overlay = `
      ${line(base, axisY + (tower ? 18 : -16), base, tower ? 196 : 55, 'axis')}
      ${tower ? '' : line(x, tip, x, 55, 'axis')}
      ${line(center, zy, center, floor, 'center-line')}
      ${circle(center, zy, 10, 'center')}${text(center, zy - 15, 'Z', 'center-label', 'middle')}
      ${forces.legend()}${forces.arrow(center, zy, 1, r.weight)}
      ${forces.arrow(x, loadY + 36, 1, r.payload.weight)}
      ${reaction(ax, floor, unstableLeft ? r.weight : r.left, forces)}
      ${reaction(bx, floor, unstableRight ? r.weight : r.right, forces)}
      ${line(ax, floor + 12, bx, floor + 12, 'support-line')}
      ${circle(pivot, floor, 5, 'pivot')}
      ${unstableLeft ? '' : `<path d="M${pivot + 15} ${floor - 30}a25 25 0 0 1 32 23" class="vector turn" marker-end="url(#arrow-turn)"/>`}
      ${dim(ax, bx, 401, tower ? 'Steunvlak' : 'Stempelafstand')}
      ${dim(base, x, tower ? 197 : 55, 'Bereik')}
      ${!r.stable ? text(645, 29, 'Kantelen', 'force-label', 'end') : ''}
    `;
  } else {
    // Zonder krachten (ook in Oefenen vóór het antwoord): maatlijn voor de arm en het kantelpunt bij de rechter steun.
    overlay = `
      ${line(base, axisY + (tower ? 18 : -16), base, tower ? 196 : 55, 'axis')}
      ${dim(base, x, tower ? 197 : 55, `Bereik ${number(r.reach, 1)} m`)}
      ${path(`M${bx} ${floor - 2}l-8 14h16z`, 'pivot')}
      ${text(bx + 12, floor + 26, 'Kantelpunt', 'label', 'start')}
    `;
  }
  return `${ground(floor)}${machine}
    ${[ax, bx].map(s => rect(s - 4, 334, 8, 26, 'steel') + rect(s - 15, 358, 30, 7, 'steel')).join('')}
    ${circle(x, tip, 6, 'bolt')}${line(x, tip, x, loadY - 5, 'cable')}${hook(x, loadY)}
    ${overlay}`;
}

function wheel(x, y, radius, rotation = 0, cls = 'steel') {
  return `<g transform="translate(${x} ${y}) rotate(${rotation})">
    ${circle(0, 0, radius, cls)}${circle(0, 0, radius * 0.76, 'wheel-rim')}
    ${[0, 120, 240].map(angle => `<g transform="rotate(${angle})">${line(0, 0, 0, -radius * 0.72, 'spoke')}</g>`).join('')}
    ${circle(0, 0, Math.max(radius * 0.16, 3), 'bolt')}</g>`;
}

function hoistDrawing(c, r, motion, show) {
  const n = c.parts;
  const odd = n % 2;
  const radius = 23;
  const spacing = radius * 2;
  const start = 306 - n * spacing / 2;
  const top = 97;
  const bottom = 270 - 81 * motion.height;
  const end = start + n * spacing;
  let previousY = odd ? bottom : top;
  let route = `M${start} ${previousY}`;
  let cables = '';
  let wheels = '';
  for (let i = 0; i < n; i++) {
    const x = start + i * spacing;
    const fixed = (i + odd) % 2 === 1;
    const cy = fixed ? top : bottom;
    route += `V${cy} A${radius} ${radius} 0 0 ${fixed ? 1 : 0} ${x + spacing} ${cy}`;
    cables += line(x, previousY, x, cy, 'strand');
    const rotation = motion.height * 81 * (i + 1) * (fixed ? 1 : -1) * 180 / (Math.PI * radius);
    wheels += wheel(x + radius, cy, radius, rotation, fixed ? 'steel' : 'paint');
    previousY = cy;
  }
  const movingLeft = start + (odd ? 0 : radius);
  const movingRight = n === 1 ? start : end - radius * 3;
  const hookX = (movingLeft + movingRight) / 2;
  route += `V347 q0 16 16 16 H610`;
  const forces = forceScale([r.weight], 66, 'N');
  return `${ground(378)}
    ${rect(110, 50, 408, 18, 'steel')}${rect(110, 50, 408, 18, 'ground')}
    ${line(148, 50, 148, 68)}${line(478, 50, 478, 68)}
    ${rect(start - 10, 70, end - start + 20, 33, 'block', 6)}
    ${rect(movingLeft - 16, bottom - 6, Math.max(32, movingRight - movingLeft + 32), 38, 'block', 5)}
    ${line(hookX, bottom + 12, hookX, bottom + 31, 'cable')}
    ${hook(hookX, bottom + 31)}
    ${wheels}${path(route, 'cable')}
    ${show ? cables : ''}
    <path d="${route}" class="cable-ticks" style="stroke-dashoffset:${-r.rope * 81}"/>
    ${bolt(start, odd ? bottom : top)}
    ${text(34, 96, 'Bovenblok')}${text(34, bottom + 16, 'Onderblok')}
    ${text(end + 26, 331, 'Vrije kabel')}
    ${show ? arrow(end + 24, 363, end + 76, 363, 'motion-arrow') : ''}
    ${show ? forces.arrow(hookX, bottom + 45, 1, r.weight) + forces.legend() : ''}
    ${show ? Array.from({ length: n }, (_, i) => forces.arrow(start + i * spacing, bottom - 8, -1, r.weight / n)).join('') : ''}
    ${show ? `<g transform="translate(${Math.min(612, 670 - forces.length(r.pull))} 363) rotate(-90)">${forces.arrow(0, 0, 1, r.pull)}</g>${text(670, 410, 'Trekkracht', 'label', 'end')}` : ''}
    ${show ? text(639, 48, `${n} ${n === 1 ? 'dragend deel' : 'dragende delen'}`, 'dimension', 'end') : ''}
  `;
}

function gear(x, y, r, angle, teeth, cls = 'steel') {
  const points = Array.from({ length: teeth * 4 }, (_, i) => {
    const a = i * Math.PI * 2 / (teeth * 4);
    const radius = i % 4 === 1 || i % 4 === 2 ? r : r - Math.min(5, r * 0.3);
    return `${Math.cos(a) * radius},${Math.sin(a) * radius}`;
  }).join(' ');
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    <polygon points="${points}" class="${cls}"/>
    ${[0, 90, 180, 270].map(a => `<g transform="rotate(${a})">${line(0, 0, 0, r * 0.72, 'spoke')}</g>`).join('')}
    ${circle(0, 0, Math.max(4, r * 0.25), 'bolt')}
  </g>`;
}
function winchDrawing(c, r, motion, show) {
  const degrees = -r.turns * 360;
  const drum = 37 + (c.layer - 1) * 5;
  const ax = 508;
  const x = ax + drum;
  const y = 321 - 53 * motion.height;
  const forces = forceScale([r.weight], 44, 'N');
  // Twee gelijke trappen, elk van klein naar groot tandwiel. Hartafstand 50; de draaisnelheid volgt uit het aantal tanden.
  const step = Math.sqrt(c.ratio), small = 50 / (1 + step), big = 50 - small;
  const z1 = 8, z2 = Math.round(z1 * step), first = -135 / z1, last = 180 - 315 / z2;
  const middle = -degrees * z2 / z1, input = -middle * z2 / z1;
  return `${ground(372)}
    ${rect(68, 242, 514, 28, 'steel', 3)}
    ${rect(105, 268, 22, 104, 'steel')}${rect(482, 268, 22, 104, 'steel')}
    ${rect(96, 226, 98, 18, 'steel', 3)}${circle(145, 181, 52, 'paint')}${circle(145, 181, 42, 'bolt')}
    ${[0, 60, 120, 180, 240, 300].map(a => `<g transform="translate(145 181) rotate(${a})"><rect x="-9" y="-41" width="18" height="12" rx="2" fill="#c98a5a" stroke="#7a4b28"/></g>`).join('')}
    <g transform="translate(145 181) rotate(${input})"><circle r="25" fill="#9fb1bd" stroke="#33495b" stroke-width="2"/><path d="M-25 0A25 25 0 0 1 25 0Z" fill="#c23b33"/><path d="M-25 0A25 25 0 0 0 25 0Z" fill="#2e7d4f"/><circle r="6" fill="#33495b"/></g>
    ${rect(245, 112, 190, 130, 'block', 9)}
    ${[[199, 262], [430, 462]].map(([a, b]) => `<path d="M${a} 181H${b}" stroke="#33495b" stroke-width="2.5" stroke-dasharray="7 5"/>`).join('')}
    ${gear(392, 181, big + 2, degrees + last, z2)}
    ${gear(342, 181, small + 2, middle + first, z1, 'paint')}
    <g opacity=".72">${gear(342, 181, big + 2, middle + last, z2)}</g>
    ${gear(292, 181, small + 2, input + first, z1, 'paint')}
    ${rect(464, 150, 43, 61, 'steel')}
    ${wheel(ax, 181, drum + 7, degrees, 'paint')}
    ${Array.from({ length: c.layer }, (_, i) => circle(ax, 181, 37 + i * 5, 'winding')).join('')}
    ${path(`M${ax} ${181 - drum} A${drum} ${drum} 0 0 1 ${x} 181 V${y - 7}`, 'cable')}
    ${hook(x, y)}
    ${text(145, 105, 'Motor', 'label', 'middle')}
    ${text(338, 85, 'Tandwielkast', 'label', 'middle')}
    ${text(512, 92, 'Kabeltrommel', 'label', 'middle')}
    ${show ? forces.arrow(x, y + 36, 1, r.weight) + forces.legend() : ''}
    ${show ? arrow(ax, 181, x - 2, 181, 'motion-arrow') : ''}
    ${show ? text(338, 264, `${c.ratio} ∶ 1 in twee trappen`, 'dimension', 'middle') + text(24, 400, 'Je kijkt tegen de assen aan. Stippellijn: zelfde as.', 'dimension') : ''}
  `;
}

function liftDrawing(c, r, show) {
  const railX = 209;
  const toY = height => 345 - height * 24;
  const y = toY(r.height);
  const traction = c.drive === 'traction';
  const counterY = toY(3 * FLOOR - r.height);
  const sheave = 402;
  const sheaveY = 62;
  const cabinWeight = r.moving * G, counterWeight = r.counterMass * G;
  const forces = forceScale([cabinWeight, counterWeight], 50, 'N');
  return `${ground(366)}
    ${rect(215, 83, 312, 283, 'shaft-cut', 2)}
    ${[0, 1, 2, 3].map(floor => rect(74, toY(floor * FLOOR), 130, 9, 'steel') +
      text(83, toY(floor * FLOOR) - 8, floor === 0 ? 'BG' : `V${floor}`, 'label')).join('')}
    ${rect(railX, 83, 10, 283, 'steel')}${rect(455, 83, 7, 283, 'steel')}
    ${traction ? `
      ${rect(368, 39, 68, 16, 'paint', 4)}
      ${wheel(sheave, sheaveY, 27, r.height * 24 * 180 / (Math.PI * 27), 'paint')}
      ${path(`M${sheave - 27} ${y - 54} V${sheaveY} A27 27 0 0 1 ${sheave + 27} ${sheaveY} V${counterY - 50}`, 'cable')}
      ${rect(sheave + 10, counterY - 50, 34, 50, 'steel', 3)}
      ${[12, 25, 38].map(off => line(sheave + 12, counterY - off, sheave + 42, counterY - off)).join('')}
      ${text(474, 52, 'Tractieschijf')}${text(471, clamp(counterY - 18, 95, 348), 'Tegengewicht')}
      ${show ? forces.arrow(sheave + 27, counterY - 25, 1, counterWeight) : ''}
    ` : `
      ${Array.from({ length: 28 }, (_, i) => rect(219, 87 + i * 10, 8, 4, 'bolt')).join('')}
      ${gear(242, y - 32, 18, -r.height * 24 * 180 / (Math.PI * 18), 9, 'paint')}
      ${line(263, y - 32, 288, y - 32, 'shaft-line')}
      ${rect(275, y - 46, 34, 24, 'paint', 3)}
      ${text(468, 83, 'Tandheugel')}${path('M460 77H247L223 103', 'dim')}
    `}
    ${rect(266, y - 53, 127, 53, 'block', 4)}
    ${rect(266, y - 53, 127, 7, 'paint')}${rect(266, y - 5, 127, 6, 'paint')}
    ${rect(313, y - 34, 34, 26, 'cargo', 2)}
    ${line(315, y - 32, 344, y - 10, 'cargo-line')}${line(315, y - 10, 344, y - 32, 'cargo-line')}
    ${bolt(273, y - 11)}${bolt(386, y - 11)}
    ${text(325, y + 19, 'Kooi', 'label', 'middle')}
    ${show ? forces.arrow(329, y - 26, 1, cabinWeight) + forces.legend() : ''}
    ${show && Math.abs(r.velocity) > 0.04 ? arrow(401, y - 24, 401, y - 24 - 28 * Math.sign(r.velocity), 'motion-arrow') : ''}
  `;
}

export function draw(stage, id, settings, result, motion, show) {
  let picture;
  if (id === 'tower' || id === 'mobile') picture = craneDrawing(id, settings, result, motion, show);
  else if (id === 'hoist') picture = hoistDrawing(settings, result, motion, show);
  else if (id === 'winch') picture = winchDrawing(settings, result, motion, show);
  else picture = liftDrawing(settings, result, show);
  stage.innerHTML = defs + rect(0, 0, 680, 420, 'grid') + picture;
}

export function drawGraph(element, spec) {
  const { points, other, current, x, y } = spec;
  const all = [...points, ...other, current];
  const xmin = Math.min(...all.map(p => p[0]));
  const xmax = Math.max(xmin + 0.01, ...all.map(p => p[0]));
  const lower = Math.min(0, ...all.map(p => p[1]));
  const upper = Math.max(0, ...all.map(p => p[1]));
  const spread = Math.max(upper - lower, 0.5);
  const ymin = lower < 0 ? lower - spread * 0.07 : 0;
  const ymax = upper + spread * 0.1;
  const px = v => 73 + 514 * (v - xmin) / (xmax - xmin);
  const py = v => 166 - 135 * (v - ymin) / (ymax - ymin);
  const series = (p, cls) => path(p.map(([a, b], i) => `${i ? 'L' : 'M'}${px(a)},${py(b)}`).join(' '), cls);
  let ticks = '';
  for (let i = 0; i <= 4; i++) {
    const v = ymin + (ymax - ymin) * i / 4;
    const u = xmin + (xmax - xmin) * i / 4;
    ticks += line(73, py(v), 587, py(v), 'guide') + text(65, py(v) + 5, number(v, 1), 'chart-label', 'end') +
      line(px(u), 166, px(u), 172) + text(px(u), 192, number(u, 1), 'chart-label', 'middle');
  }
  element.innerHTML = ticks + path('M73 31V166H587', 'dim') +
    text(73, 20, y, 'chart-label') + text(330, 218, x, 'chart-label', 'middle') +
    (other.length ? series(other, 'reference-line') : '') + series(points, 'trace-line') +
    circle(px(current[0]), py(current[1]), 6, 'trace-marker');
}
