import { drawIndampen } from './indampbeeld.js';
import { drawDestillatie } from './destillatiebeeld.js';
import { drawRaffinage } from './raffinagebeeld.js';

const C = {
  ink: '#243c51', seam: '#546d80', metal: '#c4d2de', light: '#edf3f7', paper: '#f5f9fc',
  purple: '#674d9a', blue: '#186993', cyan: '#39aeca', orange: '#bd551f', gold: '#c5832c',
  green: '#147c73', clear: '#b3dae8', sludge: '#99662f', signal: '#7757a0', mantel: '#a8323e'
};
const WIDTH = 760;
const HEIGHT = 440;
const tau = 2 * Math.PI;
const mix = (x, y, f) => x + (y - x) * f;
const KOUD = 18, HEET = 113;
const heatColor = temperature => {
  // Van blauw via bijna wit naar oranje, dus zonder groen ertussen.
  const scale = 2 * Math.max(0, Math.min(1, (temperature - KOUD) / (HEET - KOUD))), k = scale < 1 ? 0 : 1;
  const stops = [[112, 178, 219], [240, 226, 204], [226, 120, 66]];
  return `rgb(${stops[k].map((v, i) => Math.round(mix(v, stops[k + 1][i], scale - k))).join(' ')})`;
};
// Kleurenschaal bij het beeld, van koud naar heet.
function temperatuurschaal(d, x, y) {
  for (let i = 0; i < 24; i++) d.rect(x + i * 5, y, 5.6, 12, heatColor(KOUD + (HEET - KOUD) * (i + 0.5) / 24));
  d.rect(x, y, 120, 12, null, C.seam);
  d.label(`${KOUD} °C`, x - 6, y + 12, { align: 'right', size: 14 });
  d.label(`${HEET} °C`, x + 126, y + 12, { size: 14 });
}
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

  line(points, color, width = 2, dash = [], cap = 'round') {
    const g = this.ctx;
    g.beginPath();
    g.lineJoin = 'round';
    g.lineCap = cap;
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

  pipe(points, color = C.blue, flow = 0.65, width = 16, open = false) {
    const cap = open ? 'butt' : 'round';
    this.line(points, C.ink, width + 3, [], cap);
    this.line(points, '#e1ebf2', width, [], cap);
    this.line(points, flow > 0 ? color : '#9aabb8', width - 7, [], cap);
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

// Twee gescheiden kanalen in tegenstroom: koud gaat naar rechts, warm naar links.
const kanalen = (y, h, koudBoven) => koudBoven ? { koud: y + h * 0.30, warm: y + h * 0.73 } : { koud: y + h * 0.73, warm: y + h * 0.30 };
function plates(d, x, y, w, h, koud, warm, koudBoven = false, kleur = C.blue) {
  const hoogte = kanalen(y, h, koudBoven);
  d.rect(x, y, w, h, d.gradient(x, y, w), C.ink, 9);
  for (let i = x + 10; i < x + w - 5; i += 7) d.line([[i + 2, y + 6], [i - 2, y + h - 6]], C.seam, 1.1);
  d.pipe([[x - 13, hoogte.koud], [x + w + 13, hoogte.koud]], kleur, koud, 10);
  d.pipe([[x + w + 13, hoogte.warm], [x - 13, hoogte.warm]], C.orange, warm, 10);
  d.flange(x - 4, y - 2, w + 8, 8);
  d.flange(x - 4, y + h - 5, w + 8, 8);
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
  // De mantel is één doorgaand kanaal: wat erin gaat, komt eruit. Bij koelen stroomt er koelwater.
  const koelt = crystallizer || batch && v.phase === 'Koelen';
  const mantel = batch && v.phase !== 'Verwarmen' && v.phase !== 'Koelen' ? 0 : 0.56;
  d.pipe([[87, 264], [229, 264]], koelt ? C.green : C.mantel, mantel, 14);
  d.pipe([[512, 226], [620, 226]], koelt ? C.green : C.mantel, mantel, 14);
  temperatuurschaal(d, 86, 405);
  d.tag(koelt ? 'Koelmantel' : 'Warmtemantel', 75, 232, [239, 251]);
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
  d.pipe([[97, 81], [207, 81], [207, 108]], C.mantel, v.flow, 14);
  d.pipe([[504, 327], [504, 370], [646, 370]], C.mantel, v.flow, 14);
  temperatuurschaal(d, 86, 405);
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
  d.label('Warmtedrager uit', 656, 395, { align: 'right', color: C.mantel });
  return [[61, 110, 108, 64], [145, 91, 429, 254], [558, 257, 144, 81]];
}

// Afstand van de as tot de binnenwand van de trommel; rechts loopt hij taps toe.
const trommel = x => x < 467 ? 51 : 51 - 42 * (x - 467) / 101;
// Deeltje i op tijd t. Afgevangen: van de as naar de wand, daarna met de schroef mee naar de uitgang.
export function centrifugeDeeltje(i, t, v) {
  const schroef = 18 * v.rpm / 2200;
  const kant = i % 2 ? 1 : -1;
  if (i / 26 >= v.capture) {
    const s = (t / 5 + i * 0.37) % 1;
    return { vast: false, kant, x: mix(430, 214, s), r: mix(16, 32, Math.min(1, s * 2)) };
  }
  const land = 400 - i * 47 % 170;
  const zakken = Math.min(6, 2.4 * 2200 / v.rpm);
  const duur = zakken + (568 - land) / schroef;
  const tijd = (t + i * 0.618 * duur) % duur;
  if (tijd < zakken) {
    const s = tijd / zakken;
    return { vast: true, kant, x: mix(430, land, s), r: mix(16, trommel(land) - 4, s ** 1.4) };
  }
  const x = land + (tijd - zakken) * schroef;
  return { vast: true, kant, opWand: true, x, r: trommel(x) - 4 };
}

function centrifuge(d, v) {
  const rotor = [[198, 150], [485, 150], [600, 204], [600, 257], [485, 309], [198, 309]];
  d.floor(67, 392, 631);
  d.rect(144, 142, 59, 173, d.gradient(144, 142, 59), C.ink, 12);
  d.poly(rotor, d.gradient(198, 150, 402));
  d.poly([[209, 165], [481, 165], [585, 212], [585, 248], [480, 294], [209, 294]], '#eaf3f8');
  d.poly([[212, 177], [467, 177], [568, 219], [568, 237], [467, 279], [212, 279]], '#9dd2e3', null);
  // Bezinklaag tegen de wand: dikker bij meer afgevangen vaste stof.
  const laag = v.flow > 0 ? 3 + 9 * Math.min(1, v.solids * v.capture) : 0;
  for (const kant of [-1, 1]) {
    const buiten = [225, 467, 568].map(x => [x, 228 + kant * trommel(x)]);
    const binnen = [[568, 228 + kant * Math.max(3, 9 - laag * 0.5)], [467, 228 + kant * (51 - laag)], [225, 228 + kant * 50]];
    if (laag) d.poly([...buiten, ...binnen], '#c9a06a', null);
  }
  d.line([[91, 228], [611, 228]], C.ink, 18);
  d.line([[93, 227], [597, 227]], C.metal, 11);
  // De schroefbladen schuiven gelijkmatig naar de vaste afvoer.
  const steek = 39;
  const schuif = (d.phase * 18 * v.rpm / 2200) % steek;
  for (let x = 216 + schuif; x < 566; x += steek) {
    const a = trommel(x - 9) - 2;
    const b = trommel(x + 9) - 2;
    d.line([[x - 9, 228 - a], [x + 9, 228 + b]], C.ink, 4.5);
    d.line([[x - 8, 229 - a], [x + 10, 227 + b]], '#e4edf1', 2.4);
  }
  if (v.flow > 0) {
    for (let i = 0; i < 26; i++) {
      const p = centrifugeDeeltje(i, d.phase, v);
      d.ball(p.x, 228 + p.kant * p.r, 2.2 + v.solids * 1.6, p.vast ? C.sludge : '#e2f5fa', C.seam, 0.7);
    }
  }
  d.pipe([[64, 228], [424, 228]], C.blue, v.flow, 11);
  d.arrow([[430, 224], [430, 204]], C.blue, v.flow, 20, 5);
  d.arrow([[430, 232], [430, 252]], C.blue, v.flow, 20, 5);
  d.flange(188, 151, 15, 155);
  d.pipe([[209, 190], [174, 190], [174, 111], [90, 111]], C.blue, v.flow, 13);
  d.pipe([[572, 240], [572, 334], [682, 334]], C.gold, v.flow * v.capture, 15);
  motor(d, 626, 205, 56, 47, d.phase * v.rpm / 600);
  d.label('Suspensie', 64, 195, { strong: true });
  d.label('Centraat', 94, 82, { strong: true });
  d.label('Vaste fractie', 692, 365, { strong: true, align: 'right' });
  d.tag('Schroeftransport', 694, 114, [512, 215], 'right');
  d.tag('Bezinklaag buitenwand', 333, 348, [315, 275], 'right');
  return [[55, 196, 392, 64], [185, 140, 413, 173], [75, 70, 121, 104]];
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

function evaporation(d,v) {
  return drawIndampen(d,v,tank,pump);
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
  // Oplosmiddel komt van onderen, extract gaat naar boven weg en het raffinaat loopt opzij door naar de volgende trap. Zo kruist er niets.
  const width = v.stages > 3 ? 104 : 124;
  const pitch = v.stages > 3 ? 152 : 176;
  const start = 96 + (4 - v.stages) * 60;
  const last = start + (v.stages - 1) * pitch;
  d.pipe([[46, 205], [start + 10, 205]], C.blue, v.flow);
  d.label('Voeding', 16, 180, { strong: true });
  d.pipe([[46, 336], [last + 18, 336]], C.green, v.solvent);
  d.label('Vers oplosmiddel per trap', 47, 363, { strong: true });
  d.pipe([[start + width - 24, 105], [700, 105]], C.green, v.capture * v.solvent);
  for (let i = 0; i < v.stages; i++) {
    const x = start + i * pitch, wall = x + width * 0.4, right = x + width;
    d.pipe([[x + 18, 336], [x + 18, 268]], C.green, v.solvent, 10);
    d.pipe([[right - 24, 190], [right - 24, 105]], C.green, v.capture * v.solvent, 10);
    d.pipe(i === v.stages - 1 ? [[right - 10, 246], [700, 246]]
      : [[right - 10, 246], [right + 20, 246], [right + 20, 205], [x + pitch + 10, 205]], C.blue, v.flow, 12);
    d.rect(x, 169, width, 104, d.gradient(x, 169, width), C.ink, 13);
    d.rect(x + 8, 178, width - 16, 86, '#a9cfe2', C.seam, 7);
    // Bezinker: het lichte extract drijft boven op het raffinaat.
    d.rect(wall, 182, right - 9 - wall, 32, '#8fcdb9', null, 4);
    d.line([[wall, 214], [right - 9, 214]], C.green, 2);
    d.line([[wall, 179], [wall, 238]], C.seam, 4);
    motor(d, x + 8, 147, 32, 22, d.phase * 5);
    d.line([[x + 24, 169], [x + 24, 229]], C.seam, 4);
    const amplitude = Math.cos(d.phase * 6) * 13;
    d.line([[x + 24 - amplitude, 234], [x + 24 + amplitude, 227]], C.ink, 5);
    for (let j = 0; j < 11; j++) d.ball(x + 13 + (j * 11 % 25), 190 + (j * 12 + d.phase * 21) % 65,
      1.8 + (j % 2), j % 3 ? C.green : C.blue, C.seam, 0.8);
    // Druppels oplosmiddel stijgen in de bezinker op naar de bovenste laag.
    if (v.flow > 0) for (let j = 0; j < 4; j++) {
      const f = (d.phase * 0.35 + j / 4) % 1;
      d.ball(wall + 8 + f * (right - wall - 26), 252 - 34 * f, 2.4, C.green, C.seam, 0.8);
    }
    d.label(`Trap ${i + 1}`, x + 38, 291, { strong: true, size: 15 });
  }
  d.label('Raffinaat', 750, 222, { align: 'right', strong: true });
  d.label('Samengevoegd extract', 703, 78, { align: 'right', strong: true });
  d.tag('Bezinkkamer', last + 60, 316, [last + width * 0.72, 240]);
  return [[start - 5, 143, width * 0.4 + 9, 132], [start + width * 0.38, 166, width * 0.62 + 3, 107], [start + width - 12, 190, v.stages > 1 ? pitch - width + 60 : 150, 70]];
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
  d.pipe([[250, 207], [250, 238], [117, 238], [117, 261]], C.blue, v.outlet, 12);
  d.label('Buffervoorraad', 52, 214);
  tank(d, 72, 254, 88, 103, 0.6);
  const wissel = kanalen(225, 55, false);
  d.pipe([[156, 303], [256, 303], [256, wissel.koud], [295, wissel.koud]], C.blue, v.bypass ? 0 : v.flow, 13);
  d.pipe([[420, wissel.koud], [436, wissel.koud], [436, 288], [479, 288]], C.blue, v.bypass ? 0 : v.flow, 13);
  d.pipe([[478, wissel.warm], [420, wissel.warm]], C.orange, 0.6, 11);
  d.pipe([[295, wissel.warm], [274, wissel.warm], [274, 219]], C.orange, 0.6, 11);
  d.label('Heet water', 424, 217, { size: 15, color: C.orange });
  d.pipe([[256, 303], [285, 338], [420, 338], [479, 288]], C.blue, v.bypass ? v.flow : 0, 13);
  d.pipe([[535, 288], [608, 288]], C.green, v.flow, 13);
  d.pipe([[507, 321], [507, 353], [578, 353]], C.gold, v.flow, 11);
  pump(d, 207, 304, v.rpm);
  d.code('PT', 250, 338);
  d.code('FT', 216, 246);
  d.code('TT', 402, 304);
  d.line([[216, 258], [238, 277]], C.signal, 1.6, [4, 3]);
  d.line([[250, 327], [250, 311]], C.signal, 1.6, [4, 3]);
  d.line([[416, 293], [431, 270]], C.signal, 1.6, [4, 3]);
  valve(d, 387, 338);
  plates(d, 308, 225, 99, 55, v.bypass ? 0 : v.flow, 0.6);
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

const mixPulp = droog => `rgb(${Math.round(mix(226, 168, droog))} ${Math.round(mix(190, 122, droog))} ${Math.round(mix(110, 74, droog))})`;
function food(d, v) {
  d.floor(53, 385, 652);
  d.pipe([[57, 194], [150, 194]], C.gold, v.flow);
  d.label('Appelmoes', 52, 134, { strong: true });
  // Eén persslag: vullen, persen, plaat omhoog en pulp eruit. De zeef houdt de pulp tegen.
  const slag = v.flow > 0 ? (d.phase * 0.22) % 1 : 0.1;
  const omlaag = slag < 0.2 ? 0 : slag < 0.7 ? (slag - 0.2) / 0.5 : slag < 0.8 ? 1 : 1 - (slag - 0.8) / 0.2;
  const plaat = 174 + 30 * omlaag, perst = slag > 0.2 && slag < 0.75, leeg = slag > 0.8 ? (slag - 0.8) / 0.2 : 0;
  d.pipe([[146, 214], [108, 214], [108, 303], [76, 303]], C.gold, slag > 0.78 ? v.flow * v.cake : 0, 13);
  d.rect(129, 148, 128, 113, d.gradient(129, 148, 128), C.ink, 13);
  d.rect(139, 158, 108, 95, '#fbf6ea', C.seam, 6);
  d.rect(140, 229, 106, 23, '#f3d58a', null, 4);
  const boven = slag < 0.2 ? 222 - 40 * slag / 0.2 : plaat + 10;
  d.rect(140, boven, 106 * (1 - leeg), 222 - boven, mixPulp(omlaag), null, 2);
  for (let i = 0; i < 26; i++) {
    const x = 144 + (i * 37) % 98, y = 220 - ((i * 13) % 37) * (222 - boven) / 40;
    if (y > boven + 2 && x < 140 + 104 * (1 - leeg)) d.ball(x, y, 2.6, i % 4 ? '#b07a3f' : '#8a5328', null);
  }
  d.line([[140, 225], [246, 225]], C.ink, 4, [5, 4], 'butt');
  d.rect(140, plaat, 106, 10, d.gradient(140, plaat, 106), C.ink, 2);
  d.line([[193, 138], [193, plaat]], C.ink, 9);
  d.line([[193, 138], [193, plaat]], C.metal, 5);
  if (perst) for (let i = 0; i < 9; i++) d.ball(147 + i * 11.5, 230 + ((d.phase * 0.9 + i * 0.37) % 1) * 17, 2.4, C.gold, '#8a5a12', 0.8);
  d.label('Natte pulp', 75, 332, { strong: true });
  d.tag('Pers en zeef', 262, 118, [230, 225]);
  // Koud sap boven, heet sap onder: twee eigen leidingen die elkaar nergens kruisen.
  const wissel = kanalen(225, 61, true);
  d.pipe([[246, 241], [280, 241], [280, wissel.koud], [296, wissel.koud]], C.gold, v.flow, 11);
  d.pipe([[427, wissel.koud], [450, wissel.koud], [450, 211], [486, 211]], C.gold, v.flow, 11);
  d.pipe([[547, 211], [580, 211], [580, 296], [444, 296], [444, wissel.warm], [427, wissel.warm]], C.orange, v.flow, 11);
  d.pipe([[296, wissel.warm], [280, wissel.warm], [280, 338], [603, 338]], C.orange, v.flow, 11);
  plates(d, 309, 225, 105, 61, v.flow, v.flow, true, C.gold);
  d.rect(474, 174, 81, 76, '#ffdec0', C.ink, 10);
  d.line([[482, 211], [488, 194], [501, 223], [517, 194], [533, 221], [546, 211]], C.orange, 5);
  d.code('TT', 588, 185);
  tank(d, 602, 266, 91, 93, 0.65, '#efd196');
  d.label('Regeneratie', 364, 309, { align: 'center', strong: true });
  d.label('Naverwarmer', 514, 154, { align: 'center', strong: true });
  d.label('Koud sap', 292, 206, { size: 15 });
  d.label('Heet sap terug', 462, 318, { size: 15, color: C.orange });
  d.label('Appelsap', 698, 243, { align: 'right', strong: true });
  return [[49, 103, 215, 234], [270, 196, 192, 128], [456, 138, 244, 232]];
}

const layouts = {
  destillatie: drawDestillatie, raffinage: drawRaffinage,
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
