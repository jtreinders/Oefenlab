import { drawDestillatie } from './destillatiebeeld.js';

const C = {
  ink: '#243c51', seam: '#546d80', metal: '#c4d2de', light: '#edf3f7', paper: '#f5f9fc',
  purple: '#674d9a', blue: '#186993', cyan: '#39aeca', orange: '#bd551f', gold: '#c5832c',
  green: '#147c73', clear: '#b3dae8', sludge: '#99662f', signal: '#7757a0'
};
const WIDTH = 760;
const HEIGHT = 440;
const tau = 2 * Math.PI;
const mix = (x, y, f) => x + (y - x) * f;
const heatColor = temperature => {
  const scale = Math.max(0, Math.min(1, (temperature - 18) / 95));
  return `hsl(${mix(204, 21, scale)} 58% 65%)`;
};
const tr = (point, scale, dx, dy) => [dx + point[0] * scale, dy + point[1] * scale];

class Drawing {
  constructor(canvas, phase, labels) {
    this.ctx = canvas.getContext('2d');
    this.ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    this.phase = phase;
    this.labels = labels;
  }

  surface() {
    this.rect(0, 0, WIDTH, HEIGHT, C.paper);
    for (let x = 20; x < WIDTH; x += 24) this.line([[x, 0], [x, HEIGHT]], '#e5edf3', 1);
    for (let y = 16; y < HEIGHT; y += 24) this.line([[0, y], [WIDTH, y]], '#e5edf3', 1);
  }

  ball(x, y, r, color, stroke = C.ink, w = 1.4) {
    const g = this.ctx;
    g.beginPath();
    g.arc(x, y, r, 0, tau);
    if (color) { g.fillStyle = color; g.fill(); }
    if (stroke) { g.lineWidth = w; g.strokeStyle = stroke; g.stroke(); }
  }

  rect(x, y, w, h, color, stroke, radius = 0) {
    const g = this.ctx;
    g.beginPath();
    g.roundRect(x, y, w, h, radius);
    if (color) { g.fillStyle = color; g.fill(); }
    if (stroke) { g.lineWidth = 2; g.strokeStyle = stroke; g.stroke(); }
  }

  line(points, color, width = 2, dash = []) {
    const g = this.ctx;
    g.beginPath();
    g.lineJoin = 'round';
    g.lineCap = 'round';
    g.moveTo(...points[0]);
    points.slice(1).forEach(point => g.lineTo(...point));
    g.strokeStyle = color;
    g.lineWidth = width;
    g.setLineDash(dash);
    g.stroke();
    g.setLineDash([]);
  }

  poly(points, color, stroke = C.ink) {
    const g = this.ctx;
    g.beginPath();
    g.moveTo(...points[0]);
    points.slice(1).forEach(point => g.lineTo(...point));
    g.closePath();
    if (color) { g.fillStyle = color; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; g.stroke(); }
  }

  label(text, x, y, options = {}) {
    const { color = C.ink, size = 17, align = 'left', strong = false } = options;
    const g = this.ctx;
    if (this.labels && !options.instrument) {
      this.labels.push(text);
      text = String(this.labels.length);
      g.font = '700 30px "Atkinson Hyperlegible", sans-serif';
    } else {
      g.font = `${strong ? 700 : 400} ${size}px "Atkinson Hyperlegible", sans-serif`;
    }
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.strokeStyle = C.paper;
    g.lineWidth = this.labels ? 8 : 5;
    g.strokeText(text, x, y);
    g.fillStyle = color;
    g.fillText(text, x, y);
  }

  code(text, x, y) {
    this.rect(x - 19, y - 11, 38, 22, '#fff', C.signal, 6);
    this.label(text, x, y, { align: 'center', size: 13, strong: true, color: C.signal, instrument: true });
  }

  tag(text, x, y, point, align = 'left') {
    this.line([point, [x + (align === 'right' ? 8 : -8), y]], C.seam, 1.4);
    this.ball(...point, 3, C.ink, null);
    this.label(text, x, y, { align });
  }

  gradient(x, y, w, color = C.metal) {
    const gradient = this.ctx.createLinearGradient(x, y, x + w, y);
    gradient.addColorStop(0, '#7791a5');
    gradient.addColorStop(0.13, '#d7e2eb');
    gradient.addColorStop(0.36, '#f8fafc');
    gradient.addColorStop(0.68, color);
    gradient.addColorStop(1, '#8199aa');
    return gradient;
  }

  flange(x, y, w, h = 9) {
    this.rect(x, y, w, h, this.gradient(x, y, w), C.ink, 3);
    for (const fraction of [0.09, 0.30, 0.70, 0.91]) {
      this.ball(x + w * fraction, y + h / 2, 1.65, C.ink, null);
    }
  }

  arrow(points, color, speed = 0.55, spacing = 44, size = 6) {
    const lengths = points.slice(1).map((point, i) => Math.hypot(point[0] - points[i][0], point[1] - points[i][1]));
    const total = lengths.reduce((a, b) => a + b, 0);
    if (!total || speed <= 0) return;
    for (let v = (spacing * 0.35 + this.phase * speed * 42) % spacing; v < total; v += spacing) {
      let walked = v;
      let i = 0;
      while (i < lengths.length - 1 && walked >= lengths[i]) { walked -= lengths[i]; i++; }
      const dx = (points[i + 1][0] - points[i][0]) / (lengths[i] || 1);
      const dy = (points[i + 1][1] - points[i][1]) / (lengths[i] || 1);
      const x = points[i][0] + walked * dx;
      const y = points[i][1] + walked * dy;
      this.poly([[x + dx * size, y + dy * size], [x - dx * size + dy * 4, y - dy * size - dx * 4],
        [x - dx * size - dy * 4, y - dy * size + dx * 4]], color, null);
    }
  }

  pipe(points, color = C.blue, flow = 0.65, width = 16) {
    this.line(points, C.ink, width + 3);
    this.line(points, '#e1ebf2', width);
    this.line(points, flow > 0 ? color : '#9aabb8', width - 7);
    this.arrow(points, '#fff', flow, 43, 4);
  }

  floor(x, y, w) {
    this.line([[x, y], [x + w, y]], '#a8bac7', 2);
    for (let i = x + 5; i < x + w - 3; i += 13) this.line([[i, y], [i - 7, y + 7]], '#bacbd5', 1);
  }

  highlight([x, y, w, h]) {
    this.ctx.setLineDash([6, 6]);
    this.rect(x, y, w, h, null, C.purple, 8);
    this.ctx.setLineDash([]);
  }
}

function motor(d, x, y, width, height, phase = 0) {
  d.rect(x, y, width, height, d.gradient(x, y, width), C.ink, 5);
  for (let i = x + 8; i < x + width - 4; i += 8) d.line([[i, y + 5], [i, y + height - 5]], C.seam, 1.8);
  d.rect(x + width * 0.26, y - 6, width * 0.46, 9, C.metal, C.ink, 2);
  d.ball(x + width / 2, y + height / 2, 6, C.light);
  d.line([[x + width / 2, y + height / 2],
    [x + width / 2 + 5 * Math.cos(phase), y + height / 2 + 5 * Math.sin(phase)]], C.blue, 2);
}

function valve(d, x, y, color = C.blue) {
  d.poly([[x - 10, y - 8], [x, y], [x - 10, y + 8]], C.light);
  d.poly([[x + 10, y - 8], [x, y], [x + 10, y + 8]], C.light);
  d.line([[x, y], [x, y - 12]], color, 3);
  d.rect(x - 6, y - 15, 12, 4, color, null, 2);
}

function tank(d, x, y, w, h, level, color = C.clear) {
  d.rect(x, y, w, h, d.gradient(x, y, w), C.ink, Math.min(39, w / 4));
  d.rect(x + 10, y + 10, w - 20, h - 20, '#f9fcff', C.seam, Math.min(32, w / 5));
  const g = d.ctx;
  const inner = h - 22;
  const surface = y + 11 + inner * (1 - level);
  g.save();
  g.beginPath();
  g.roundRect(x + 11, y + 11, w - 22, inner, Math.min(31, w / 5));
  g.clip();
  if (level > 0) {
    g.beginPath();
    g.moveTo(x, surface);
    for (let i = x; i <= x + w + 4; i += 4) g.lineTo(i, surface + 2.4 * Math.sin(i / 18 + d.phase * 2));
    g.lineTo(x + w + 4, y + h);
    g.lineTo(x, y + h);
    g.closePath();
    g.fillStyle = color;
    g.fill();
    d.line([[x, surface + 4], [x + w, surface + 4]], '#ffffffa0', 2);
  }
  g.restore();
  d.flange(x - 7, y + h * 0.18, w + 14, 8);
  d.flange(x - 7, y + h * 0.82, w + 14, 8);
  for (const fraction of [0.22, 0.78]) {
    const leg = x + w * fraction;
    d.rect(leg - 4, y + h, 8, 13, C.metal, C.ink);
    d.rect(leg - 9, y + h + 13, 18, 4, C.seam);
  }
  return surface;
}

function plates(d, x, y, w, h, flow = 0.8, transfer = 1) {
  d.rect(x, y, w, h, d.gradient(x, y, w), C.ink, 9);
  for (let i = x + 10; i < x + w - 5; i += 7) d.line([[i + 2, y + 6], [i - 2, y + h - 6]], C.seam, 1.1);
  d.pipe([[x - 13, y + h * 0.30], [x + w + 13, y + h * 0.30]], C.orange, flow * transfer, 10);
  d.pipe([[x + w + 13, y + h * 0.73], [x - 13, y + h * 0.73]], C.blue, flow * transfer, 10);
  d.flange(x - 4, y - 2, w + 8, 8);
  d.flange(x - 4, y + h - 5, w + 8, 8);
}

function column(d, v, refinery) {
  const x = 292;
  const y = 59;
  const w = 152;
  const h = 306;
  const bottom = y + h;
  const floor = 404;
  const levels = v.trays;
  const flow = v.flow;
  d.floor(55, floor, 641);
  d.pipe([[62, 226], [x + 6, 226]], refinery ? C.orange : C.blue, flow);
  d.label(refinery ? 'Ruwe olie' : 'Voeding', 56, 205, { strong: true });
  valve(d, 99, 226);
  if (refinery) {
    d.rect(135, 192, 83, 106, d.gradient(135, 192, 83), C.ink, 7);
    d.rect(145, 203, 63, 83, '#ffe1be', C.seam, 5);
    d.line([[146, 226], [198, 226], [198, 246], [155, 246], [155, 260], [206, 260]], C.orange, 6);
    for (let i = 0; i < 3; i++) d.poly([[151 + i * 19, 278], [159 + i * 19, 270 - 3 * Math.sin(d.phase * 4 + i)], [167 + i * 19, 278]], '#e7a14e', null);
    d.tag('Oven', 140, 324, [176, 281]);
  }
  d.pipe([[x + w / 2, y + 16], [x + w / 2, 35], [578, 35], [578, 79]], C.orange, flow);
  tank(d, x, y, w, h, 0.1, heatColor(v.temperature[0]));
  const top = y + 39;
  const delta = (h - 87) / levels;
  for (let i = 0; i < levels; i++) {
    const row = top + i * delta;
    const isLeft = i % 2 === 0;
    const left = isLeft ? x + 15 : x + 40;
    const right = isLeft ? x + w - 40 : x + w - 15;
    const temp = v.temperature[Math.round((levels - i) / levels * (v.temperature.length - 1))];
    const liquid = v.x?.[levels - i] ?? (levels - i) / levels;
    const color = heatColor(refinery ? 20 + temp / 4 : temp);
    d.rect(left, row - 6, right - left, 7, color, C.seam, 3);
    for (let j = 0; j < 5; j++) {
      const px = mix(left + 8, right - 8, j / 4);
      const f = (d.phase * (0.50 + 0.3 * flow) + j * 0.43 + i * 0.26) % 1;
      d.ball(px + Math.sin(f * 3) * 4, row - 9 - f * Math.min(delta - 4, 17), 2 + liquid * 1.7,
        j / 5 < liquid ? '#efca83' : '#93ccdf', C.seam, 0.8);
    }
    const edge = isLeft ? right : left;
    d.line([[edge, row - 10], [edge, row + delta * 0.86]], C.ink, 2);
    d.arrow([[edge + (isLeft ? 7 : -7), row - 4], [edge + (isLeft ? 7 : -7), row + delta]], C.blue, v.reflux ?? flow, 15, 3);
  }
  d.pipe([[x + w / 2, bottom], [x + w / 2, 391], [658, 391]], C.gold, flow);
  d.label(refinery ? 'Residu' : 'Bodemproduct', 694, 367, { align: 'right', strong: true });
  d.tag('Schotels', 69, 125, [x + 33, top + delta]);
  d.tag('Ketelbodem', 175, 368, [x + 63, 350], 'right');
  if (refinery) {
    d.rect(522, 64, 113, 41, d.gradient(522, 64, 113), C.ink, 13);
    d.pipe([[633, 83], [679, 83]], C.gold, v.products[0].mass / 200, 13);
    d.label('Gas en lichte nafta', 694, 110, { align: 'right' });
    v.products.slice(1, 4).forEach((product, i) => {
      const py = 145 + i * 69;
      d.pipe([[x + w - 2, py], [676, py]], [C.gold, C.green, C.orange][i], product.mass / 230, 14);
      valve(d, 619, py);
      d.label(product.name, 682, py + 24, { align: 'right' });
    });
  } else {
    plates(d, 522, 65, 117, 55, flow);
    d.pipe([[578, 120], [578, 154], [x + w, 154]], C.blue, v.reflux / 2);
    d.pipe([[577, 156], [577, 205], [692, 205]], C.gold, flow);
    valve(d, 502, 154);
    d.tag('Condensor', 697, 48, [625, 75], 'right');
    d.label('Reflux', 485, 181, { color: C.blue });
    d.label('Destillaat', 695, 232, { align: 'right', strong: true });
    d.pipe([[x + 15, 344], [244, 344], [244, 299], [202, 299]], C.gold, flow * 0.75, 12);
    d.pipe([[210, 274], [255, 274], [255, 310], [x + 5, 310]], C.orange, flow, 12);
    d.rect(156, 268, 64, 54, d.gradient(156, 268, 64), C.ink, 9);
    d.pipe([[87, 293], [165, 293], [174, 280], [195, 309], [211, 293]], C.orange, flow, 10);
    d.tag('Verdamper', 128, 252, [174, 274], 'right');
    d.label('(reboiler)', 128, 271, { align: 'right' });
  }
  return [[45, 187, 252, 138], [277, 84, 182, 245], [508, 23, 205, refinery ? 305 : 216]];
}

function stirred(d, v, kind) {
  const batch = kind === 'batchreactor';
  const crystallizer = kind === 'kristallisatie';
  const x = 251;
  const y = 104;
  const w = 241;
  const h = 250;
  const filling = batch ? (v.phase === 'Vullen' ? v.flow : 0) : v.flow;
  const drain = batch ? (v.phase === 'Legen' ? v.flow : 0) : v.flow;
  d.floor(68, 395, 618);
  d.pipe([[75, 120], [223, 120], [223, 149], [269, 149]], C.blue, filling);
  valve(d, 164, 120);
  d.label(crystallizer ? 'Oplossing' : 'Toevoer A', 75, 93, { strong: true });
  d.pipe([[475, 314], [536, 314], [536, 345], [679, 345]], crystallizer ? C.green : C.purple, drain);
  valve(d, 605, 345);
  d.label(crystallizer ? 'Kristallen en moederloog' : 'Afvoer mengsel', 689, 375, { align: 'right', strong: true });
  d.rect(x - 22, 202, w + 44, 104, d.gradient(x - 22, 202, w + 44), C.ink, 24);
  d.pipe([[87, 264], [229, 264]], crystallizer ? C.blue : C.orange, batch && v.phase !== 'Verwarmen' && v.phase !== 'Koelen' ? 0 : 0.56, 14);
  d.pipe([[512, 226], [620, 226]], C.blue, 0.55, 14);
  d.tag(crystallizer ? 'Koelmantel' : 'Warmtemantel', 75, 232, [239, 251]);
  const surface = tank(d, x, y, w, h, v.level, heatColor(v.temp));
  motor(d, 345, 46, 54, 45, d.phase * v.rpm / 60);
  d.flange(322, 92, 100, 11);
  d.line([[372, 92], [372, 303]], C.ink, 11);
  d.line([[370, 102], [370, 299]], '#d7e4ea', 4);
  for (const py of [233, 289]) {
    const rotation = d.phase * v.rpm / 65 + py / 40;
    const amplitude = Math.cos(rotation) * 46;
    d.poly([[372 - amplitude, py + 7], [372 - amplitude, py - 4], [372 + amplitude, py - 11],
      [372 + amplitude, py + 4]], C.metal);
    d.ball(372, py, 5, C.seam);
  }
  if (v.level > 0) {
    for (let i = 0; i < 27; i++) {
      const phase = i * 2.43 + (v.rpm ? d.phase * 0.55 : 0);
      const fx = 372 + Math.cos(phase) * (31 + i % 7 * 9);
      const fy = mix(surface + 5, 332, (i % 12) / 12);
      if (crystallizer && i < Math.round(v.solids * 24)) {
        const r = 3 + v.solids * (i % 3 + 2);
        d.poly([[fx, fy - r], [fx + r * 0.75, fy - 1], [fx + r * 0.3, fy + r],
          [fx - r * 0.7, fy + r * 0.36]], '#e5f9f8', C.green);
      } else {
        d.ball(fx, fy, 2.65, i / 27 < v.conversion ? C.purple : '#e4f1f8', C.seam, 1);
      }
    }
  }
  d.tag(crystallizer ? 'Entkristallen' : 'Roerwerk', 627, 158, [413, crystallizer ? Math.max(surface + 17, 222) : 230], 'right');
  d.tag('Niveaumeting', 634, 106, [485, Math.min(surface + 6, 331)], 'right');
  d.code('LT', 503, 128);
  return [[68, 71, 208, 201], [247, 37, 249, 324], [477, 298, 218, 98]];
}

function tube(d, v) {
  const path = [[112, 149], [625, 149], [625, 222], [120, 222], [120, 296], [677, 296]];
  d.floor(57, 387, 648);
  d.rect(151, 92, 410, 252, d.gradient(151, 92, 410), C.ink, 23);
  d.rect(167, 107, 378, 220, '#ffe7cc', C.seam, 17);
  for (let x = 181; x < 547; x += 23) d.line([[x, 117], [x - 11, 321]], '#deac78', 1.3);
  for (const x of [193, 519]) {
    d.flange(x - 17, 94, 34, 247);
    d.rect(x - 11, 104, 22, 232, '#e9eef2', C.seam, 4);
  }
  d.pipe([[97, 81], [207, 81], [207, 108]], C.orange, v.flow, 14);
  d.pipe([[504, 327], [504, 370], [646, 370]], C.orange, v.flow, 14);
  d.pipe(path, C.blue, 0, 26);
  const hits = [];
  for (let i = 0; i < path.length - 1; i++) {
    const point = path[i];
    const next = path[i + 1];
    const segments = i % 2 === 0 ? 8 : 1;
    for (let k = 0; k < segments; k++) hits.push([mix(point[0], next[0], k / segments), mix(point[1], next[1], k / segments)]);
  }
  hits.push(path.at(-1));
  hits.slice(1).forEach((next, i) => {
    const color = heatColor(v.temperature[Math.round(24 * i / (hits.length - 2))]);
    d.line([hits[i], next], color, 17);
  });
  d.arrow(path, '#fff', v.flow * 1.4, 37);
  for (let i = 1; i <= 23; i++) {
    if ((i * 13 % 15) / 15 > v.c[i]) continue;
    const [x, y] = hits[i];
    d.ball(x, y + 4, 2.6, C.purple, null);
  }
  d.label('Voeding A', 65, 124, { strong: true });
  d.label('Reactormengsel', 691, 270, { align: 'right', strong: true });
  d.tag('Warmtemantel', 364, 59, [393, 109], 'right');
  d.code('TT', 579, 318);
  d.label('Warmtedrager uit', 656, 395, { align: 'right', color: C.orange });
  return [[61, 110, 108, 64], [145, 91, 429, 254], [558, 257, 144, 81]];
}

function centrifuge(d, v) {
  const rotor = [[198, 150], [485, 150], [600, 204], [600, 257], [485, 309], [198, 309]];
  d.floor(67, 392, 631);
  d.rect(144, 142, 59, 173, d.gradient(144, 142, 59), C.ink, 12);
  d.poly(rotor, d.gradient(198, 150, 402));
  d.poly([[209, 165], [481, 165], [585, 212], [585, 248], [480, 294], [209, 294]], '#eaf3f8');
  d.poly([[212, 177], [467, 177], [568, 219], [568, 241], [467, 280], [212, 280]], '#9dd2e3', null);
  for (let i = 0; i < 19; i++) {
    const x = 219 + i * 18;
    const wave = Math.sin(d.phase * v.rpm / 580 - i * 0.68);
    const y = mix(188, 272, (wave + 1) / 2);
    d.ball(x, y, 2.1 + v.solids * 2, i / 19 < v.capture ? C.sludge : '#e2f5fa', C.seam, 0.7);
  }
  d.line([[91, 228], [611, 228]], C.ink, 18);
  d.line([[93, 227], [597, 227]], C.metal, 11);
  d.pipe([[64, 228], [264, 228], [264, 255]], C.blue, v.flow, 12);
  for (let i = 0; i < 8; i++) {
    const x = 251 + i * 39;
    const r = i < 6 ? 61 : 61 - (i - 5) * 15;
    const shift = Math.sin(d.phase * v.rpm / 500 + i / 2) * 12;
    d.line([[x - shift, 228 - r], [x + shift * 0.65, 228], [x + 20 - shift, 228 + r]], C.ink, 4);
    d.line([[x + 4 - shift, 228 - r + 2], [x + shift * 0.65 + 4, 229],
      [x + 24 - shift, 228 + r - 2]], '#e4edf1', 3);
  }
  d.flange(188, 151, 15, 155);
  d.pipe([[209, 180], [174, 180], [174, 111], [90, 111]], C.blue, v.flow, 13);
  d.pipe([[566, 258], [566, 334], [682, 334]], C.gold, v.flow * v.capture, 15);
  motor(d, 626, 205, 56, 47, d.phase * v.rpm / 600);
  d.label('Suspensie', 64, 195, { strong: true });
  d.label('Centraat', 94, 82, { strong: true });
  d.label('Vaste fractie', 692, 365, { strong: true, align: 'right' });
  d.tag('Schroeftransport', 694, 114, [512, 232], 'right');
  d.tag('Bezinklaag buitenwand', 333, 348, [315, 287], 'right');
  return [[55, 184, 225, 83], [185, 140, 413, 173], [75, 70, 121, 104]];
}

function filtration(d, v) {
  const flow = v.flow;
  d.floor(66, 386, 631);
  d.pipe([[74, 164], [183, 164], [183, 206], [277, 206]], C.gold, flow);
  valve(d, 148, 164);
  d.code('PT', 169, 122);
  d.line([[169, 134], [169, 155]], C.signal, 2, [3, 5]);
  d.label('Suspensie', 67, 132, { strong: true });
  d.pipe([[493, 264], [588, 264], [588, 320], [686, 320]], C.blue, flow);
  d.label('Filtraat', 690, 352, { align: 'right', strong: true });
  if (v.bed) {
    tank(d, 274, 89, 217, 260, 0.76, '#add6e5');
    d.pipe([[188, 163], [307, 163], [307, 185], [454, 185]], C.gold, flow, 12);
    const layers = [['#b98755', 215, 8 + 30 * v.cake], ['#d5b88b', 252, 26], ['#9caec0', 278, 42]];
    layers.forEach(([color, y, h]) => {
      d.rect(286, y, 193, h, color, C.seam, 3);
      for (let k = 0; k < 26; k++) d.ball(294 + k * 53 % 175, y + 3 + k * 17 % (h - 5), 2.2, '#faf1dd', C.seam, 0.8);
    });
    for (let i = 0; i < 5; i++) d.arrow([[305 + i * 38, 195], [305 + i * 38, 313]], '#fff', flow, 27, 4);
    d.pipe([[454, 316], [526, 316], [526, 264], [568, 264]], C.blue, flow, 12);
    d.tag('Korrellagen', 656, 204, [468, 274], 'right');
  } else {
    d.rect(244, 151, 283, 149, d.gradient(244, 151, 283), C.ink, 9);
    d.rect(248, 169, 275, 111, '#dcecf4', C.ink, 5);
    const thickness = 3 + v.cake * 14;
    for (let i = 0; i < 7; i++) {
      const x = 266 + i * 35;
      d.rect(x, 164, 6, 121, C.seam, C.ink, 2);
      d.rect(x + 6, 174, thickness, 101, '#b78251');
      for (let y = 184; y < 270; y += 13) d.line([[x + 8, y], [x + 5 + thickness, y - 3]], '#e4bd8d', 1.3);
      d.arrow([[x + 7 + thickness, 206], [x + 32, 206], [x + 32, 260]], C.blue, flow, 25, 4);
    }
    d.pipe([[234, 205], [492, 205]], C.gold, flow, 12);
    d.pipe([[494, 264], [285, 264]].reverse(), C.blue, flow, 11);
    for (const y of [148, 287]) d.rect(233, y, 298, 8, C.seam, C.ink, 3);
    d.rect(525, 183, 64, 54, d.gradient(525, 183, 64), C.ink, 7);
    d.line([[535, 211], [580, 211]], C.seam, 7);
    d.tag('Filterkoek tussen platen', 461, 101, [413, 186], 'right');
    d.tag('Koek en plaatpakket', 469, 348, [386, 270], 'right');
  }
  return [[64, 110, 185, 111], [239, 87, 307, 256], [481, 250, 216, 112]];
}

function evaporation(d, v) {
  d.floor(55, 390, 653);
  d.pipe([[65, 169], [195, 169]], C.blue, v.flow);
  d.label('Natte voeding', 65, 143, { strong: true });
  d.pipe([[262, 82], [262, 46], [402, 46], [402, 85]], C.orange, v.evaporation + 0.02);
  d.label('Waterdamp', 466, 44, { strong: true });
  tank(d, 183, 79, 159, 234, 0.55, heatColor(v.temp));
  d.pipe([[82, 241], [194, 241]], C.orange, 0.8);
  d.pipe([[203, 241], [319, 241], [319, 260], [207, 260], [207, 281], [321, 281]], C.orange, 0.7, 10);
  for (let i = 0; i < 17; i++) {
    const f = (i * 0.171 + d.phase * 0.4) % 1;
    if (i / 17 > v.evaporation * 1.4 + 0.12) continue;
    d.ball(207 + i * 29 % 111, 240 - f * 131, 2.4 + f * 3, '#fcfaf0', C.orange, 0.8);
  }
  d.tag('Verwarmingsbundel', 56, 319, [210, 268]);
  d.code('PT', 344, 110);
  d.pipe([[263, 315], [263, 345], [424, 345], [424, 248]], C.gold, v.flow);
  d.rect(409, 144, 269, 150, d.gradient(409, 144, 269), C.ink, 16);
  d.rect(421, 156, 245, 124, '#f9e3ca', C.seam, 9);
  d.pipe([[622, 111], [484, 111], [484, 161]], C.orange, v.drying * 3, 14);
  motor(d, 601, 88, 59, 47, d.phase * v.drying * 5);
  d.pipe([[578, 160], [578, 126], [698, 126]], C.orange, v.drying * 2, 12);
  d.line([[424, 248], [685, 248]], C.ink, 16);
  for (let i = 0; i < 13; i++) {
    const x = 424 + ((i * 20 + d.phase * 25 * v.flow) % 243);
    d.ball(x, 245, mix(6.7, 2.8, (x - 424) / 243 * (0.35 + v.drying * 4)), '#b87d4a', C.ink, 0.7);
  }
  for (let i = 0; i < 4; i++) d.arrow([[471 + i * 49, 246], [471 + i * 49, 163]], C.orange, v.drying * 3, 28);
  d.label('Warme lucht', 637, 185, { align: 'right' });
  d.label('Banddroger', 679, 316, { align: 'right', strong: true });
  d.tag('Concentraat', 317, 374, [371, 345]);
  return [[64, 216, 278, 104], [179, 34, 239, 110], [406, 85, 297, 226]];
}

function scrubber(d, v) {
  d.floor(68, 392, 633);
  d.pipe([[66, 311], [288, 311]], C.orange, v.flow);
  d.pipe([[603, 95], [470, 95], [470, 123], [427, 123]], C.blue, v.liquid);
  valve(d, 534, 95);
  d.label('Vuil gas', 64, 285, { strong: true });
  d.label('Schoon waswater', 603, 67, { align: 'right', strong: true });
  d.pipe([[365, 72], [365, 40], [637, 40]], C.green, v.flow);
  d.label('Gewassen gas', 700, 41, { align: 'right', strong: true });
  d.pipe([[364, 344], [364, 364], [677, 364]], C.blue, v.liquid);
  d.label('Beladen waswater', 692, 336, { align: 'right', strong: true });
  tank(d, 274, 67, 183, 283, 0.12, '#7ab3cd');
  d.flange(288, 119, 153, 10);
  const rows = 9;
  for (let i = 0; i < rows; i++) {
    const y = 146 + i * 16;
    d.line([[294, y], [440, y]], C.seam, i % 2 ? 1 : 2);
    for (let j = 0; j < 8; j++) {
      const x = 298 + j * 18;
      d.poly([[x, y + 9], [x + 9, y + 1], [x + 16, y + 9], [x + 9, y + 14]], i % 2 ? '#cbdde8' : '#eff4f8', C.seam);
    }
  }
  for (let i = 0; i < 7; i++) {
    const x = 298 + i * 20;
    d.ball(x, 133, 2, C.blue);
    if (i < 7 * v.contact) d.arrow([[x, 134], [x + 5, 291]], C.blue, v.liquid, 35, 4);
    d.arrow([[x + 11, 321], [x + 10, 134], [x + 11, 84]], C.orange, v.flow, 54, 4);
    for (let k = 0; k < v.concentration.length; k++) {
      if ((i * 0.314 + k * 0.27) % 1 > v.concentration[k]) continue;
      const y = 315 - 210 * k / (v.concentration.length - 1) - (d.phase * 13 % 18);
      d.ball(x + 12, y, 2.8, '#b75d38', null);
    }
  }
  d.tag('Sproeiverdeler', 235, 113, [298, 128], 'right');
  d.tag('Pakking', 591, 204, [439, 204], 'right');
  return [[62, 269, 249, 67], [270, 114, 191, 179], [444, 28, 255, 75]];
}

function extraction(d, v) {
  d.floor(52, 382, 656);
  const width = Math.min(200, 552 / v.stages);
  const pitch = Math.min(176, 568 / v.stages);
  const start = 80 + (4 - v.stages) * 28;
  d.pipe([[46, 195], [start + 18, 195]], C.blue, v.flow);
  d.label('Voeding', 44, 172, { strong: true });
  d.pipe([[58, 95], [start + (v.stages - 1) * pitch + 19, 95]], C.green, v.solvent);
  d.label('Vers oplosmiddel per trap', 57, 68, { strong: true });
  const extractEnd = start + (v.stages - 1) * pitch + width * 0.55;
  d.pipe([[start + width * 0.55, 343], [Math.max(687, extractEnd), 343]], C.green, v.solvent);
  for (let i = 0; i < v.stages; i++) {
    const x = start + i * pitch;
    d.pipe([[x + 18, 95], [x + 18, 167]], C.green, v.solvent, 12);
    const gap = i === v.stages - 1 ? 686 : x + pitch + 12;
    d.pipe([[x + width - 15, 228], [gap, 228], ...(i === v.stages - 1 ? [] : [[gap, 195]])], C.blue, v.flow, 12);
    d.rect(x, 169, width - 14, 104, d.gradient(x, 169, width - 14), C.ink, 13);
    d.rect(x + 8, 178, width - 30, 86, '#d2e8ef', C.seam, 7);
    d.rect(x + width * 0.38, 182, width * 0.62 - 23, 30, '#a4d5c7', null, 4);
    d.line([[x + width * 0.38, 211], [x + width - 23, 211]], C.green, 2);
    d.line([[x + width * 0.37, 177], [x + width * 0.37, 241]], C.seam, 4);
    motor(d, x + 12, 147, 32, 22, d.phase * 5);
    d.line([[x + 28, 169], [x + 28, 229]], C.seam, 4);
    const amplitude = Math.cos(d.phase * 6) * 18;
    d.line([[x + 28 - amplitude, 234], [x + 28 + amplitude, 225]], C.ink, 5);
    for (let j = 0; j < 11; j++) d.ball(x + 14 + (j * 11 % 29), 190 + (j * 12 + d.phase * 21) % 65,
      1.8 + (j % 2), j % 3 ? C.green : C.blue, C.seam, 0.8);
    d.pipe([[x + width - 19, 199], [x + width - 7, 199], [x + width - 7, 298],
      [x + width * 0.55, 298], [x + width * 0.55, 343]], C.green, v.capture * v.solvent, 10);
    d.label(`Trap ${i + 1}`, x + 6, 288, { strong: true, size: 15 });
  }
  d.label('Raffinaat', 704, 203, { align: 'right', strong: true });
  d.label('Samengevoegd extract', 703, 366, { align: 'right', strong: true });
  d.tag('Bezinkkamer', 664, 130, [start + (v.stages - 1) * pitch + width * 0.64, 185], 'right');
  return [[start - 5, 143, 59, 132], [start + width * 0.36, 166, width * 0.64 - 7, 107], [start, 277, 700 - start, 79]];
}

function pump(d, x, y, speed) {
  d.rect(x - 20, y + 26, 40, 8, C.seam, C.ink, 2);
  d.ball(x, y, 28, d.gradient(x - 28, y, 56));
  d.ball(x, y, 19, '#b4dce7');
  for (let i = 0; i < 6; i++) {
    const a = i * tau / 6 + d.phase * speed / 170;
    d.line([[x + 5 * Math.cos(a), y + 5 * Math.sin(a)],
      [x + 12 * Math.cos(a + 0.25), y + 12 * Math.sin(a + 0.25)],
      [x + 15 * Math.cos(a + 0.65), y + 15 * Math.sin(a + 0.65)]], C.blue, 4);
  }
  d.ball(x, y, 5, C.seam);
}

function factory(d, v) {
  d.floor(56, 382, 649);
  d.pipe([[79, 73], [254, 73], [254, 104]], C.blue, v.inlet);
  valve(d, 174, 73);
  d.line([[276, 149], [331, 149], [331, 73], [185, 62]], C.signal, 2, [5, 5]);
  d.code('LIC', 302, 70);
  d.code('LT', 332, 119);
  d.label('Ontvangstvat', 390, 123, { strong: true });
  tank(d, 208, 100, 91, 106, v.level);
  d.pipe([[250, 207], [250, 247], [117, 247], [117, 261]], C.blue, 0.60, 12);
  d.label('Buffervoorraad', 52, 229);
  tank(d, 72, 254, 88, 103, 0.6);
  d.pipe([[156, 303], [256, 303], [256, 256], [434, 256], [434, 288], [479, 288]], C.blue, v.bypass ? 0 : v.flow, 13);
  d.pipe([[256, 303], [285, 338], [420, 338], [479, 288]], C.blue, v.bypass ? v.flow : 0, 13);
  d.pipe([[535, 288], [608, 288]], C.green, v.flow, 13);
  d.pipe([[507, 321], [507, 353], [578, 353]], C.gold, v.flow, 11);
  pump(d, 207, 304, v.rpm);
  d.code('PT', 271, 225);
  d.code('FT', 216, 246);
  d.code('TT', 441, 230);
  d.line([[216, 258], [238, 277]], C.signal, 1.6, [4, 3]);
  d.line([[271, 237], [271, 251]], C.signal, 1.6, [4, 3]);
  valve(d, 387, 338);
  plates(d, 308, 225, 99, 55, v.flow, v.bypass ? 0 : 1);
  d.rect(472, 260, 67, 65, d.gradient(472, 260, 67), C.ink, 7);
  for (let i = 0; i < 6; i++) d.rect(481 + i * 9, 270, 5, 46, i % 2 ? '#b48766' : C.seam, C.ink, 1);
  tank(d, 607, 254, 91, 102, 0.62, heatColor(v.temp));
  d.label('Productietank', 698, 226, { align: 'right', strong: true });
  d.label('Pomp', 229, 364, { align: 'right', strong: true });
  d.label('Wisselaar', 356, 201, { align: 'center', strong: true });
  d.label('Omloop', 371, 365, { align: 'center' });
  d.label('Filter', 521, 235, { align: 'center', strong: true });
  d.label('Koek', 578, 367, { align: 'right' });
  return [[68, 53, 285, 164], [175, 192, 290, 181], [470, 215, 235, 157]];
}

function food(d, v) {
  d.floor(53, 385, 652);
  d.pipe([[57, 194], [150, 194]], C.gold, v.flow);
  d.label('Appelmoes', 56, 167, { strong: true });
  d.rect(129, 148, 128, 113, d.gradient(129, 148, 128), C.ink, 13);
  d.rect(139, 173, 108, 68, '#f4e3bf', C.seam, 8);
  for (let i = 0; i < 12; i++) {
    const x = 146 + i * 8;
    d.line([[x, 175], [x, 239]], i % 2 ? C.seam : '#b28a60', 3);
  }
  d.pipe([[190, 262], [190, 303], [76, 303]], C.gold, v.flow * v.cake, 13);
  d.label('Natte pulp', 75, 332, { strong: true });
  d.tag('Pers en zeef', 199, 110, [186, 167], 'right');
  d.pipe([[256, 196], [299, 196], [299, 268], [422, 268], [422, 211], [486, 211]], C.gold, v.flow, 11);
  d.pipe([[547, 211], [592, 211], [592, 137], [298, 137], [298, 243], [422, 243], [422, 321], [601, 321]], C.orange, v.flow, 12);
  plates(d, 309, 225, 105, 61, v.flow);
  d.rect(474, 174, 81, 76, '#ffdec0', C.ink, 10);
  d.line([[482, 211], [488, 194], [501, 223], [517, 194], [533, 221], [546, 211]], C.orange, 5);
  d.code('TT', 588, 185);
  tank(d, 602, 266, 91, 93, 0.65, '#efd196');
  d.label('Regeneratie', 364, 309, { align: 'center', strong: true });
  d.label('Naverwarmer', 555, 271, { align: 'right', strong: true });
  d.label('Appelsap', 698, 243, { align: 'right', strong: true });
  return [[49, 103, 215, 234], [296, 220, 137, 96], [468, 163, 232, 210]];
}

const layouts = {
  destillatie: drawDestillatie, raffinage: (d, v) => column(d, v, true),
  mengreactor: (d, v) => stirred(d, v, 'mengreactor'), batchreactor: (d, v) => stirred(d, v, 'batchreactor'),
  kristallisatie: (d, v) => stirred(d, v, 'kristallisatie'), buisreactor: tube,
  centrifuge, filtratie: filtration, indampen: evaporation, gaswassing: scrubber,
  extractie: extraction, fabriek: factory, appelsap: food
};

export function draw(canvas, id, result, phase, focus = -1, labels) {
  const d = new Drawing(canvas, phase, labels);
  d.surface();
  const bounds = layouts[id](d, result.view);
  if (bounds[focus]) d.highlight(bounds[focus]);
}
