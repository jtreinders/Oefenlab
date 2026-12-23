import { windpad } from './model.js';
import { WERELDDATA } from '../weerlab/beeld/werelddata.js';

const W = 720;
const H = 388;
const BLUE = '#185b79';
const LIGHT = '#dbf0fb';
const INK = '#183643';
const TEAL = '#087971';
const GOLD = '#98621f';
const PINK = '#8d4a73';
const fmt = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 }).format;
let coastlines;
const cap = (v, max) => Math.min(v, max);

function line(ctx, points, stroke, width = 2, smooth = false) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let i = 1; i < points.length; i++) {
    if (smooth && i < points.length - 1) {
      const [x, y] = points[i];
      const [nx, ny] = points[i + 1];
      ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
    } else ctx.lineTo(...points[i]);
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function polygon(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function circle(ctx, x, y, radius, color) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function text(ctx, label, x, y, { color = INK, center = false, size = 19, badge = false } = {}) {
  ctx.font = `700 ${size}px "Atkinson Hyperlegible", sans-serif`;
  ctx.textAlign = center ? 'center' : 'left';
  ctx.textBaseline = 'middle';
  if (badge) {
    const width = ctx.measureText(label).width;
    ctx.fillStyle = '#fffffff1';
    ctx.beginPath();
    ctx.roundRect(x - (center ? width / 2 : 0) - 6, y - size * .72, width + 12, size * 1.44, 5);
    ctx.fill();
  }
  ctx.fillStyle = color;
  ctx.fillText(label, x, y);
}

function arrow(ctx, points, color, width, time = 0, animated = true) {
  line(ctx, points, color, width);
  const a = points.at(-2);
  const b = points.at(-1);
  const theta = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const wing = width + 10;
  polygon(ctx, [b, [b[0] - wing * Math.cos(theta - .54), b[1] - wing * Math.sin(theta - .54)],
    [b[0] - wing * Math.cos(theta + .54), b[1] - wing * Math.sin(theta + .54)]], color);
  if (!animated) return;
  let length = 0;
  const segments = points.slice(1).map(([x, y], i) => {
    const [sx, sy] = points[i];
    const distance = Math.hypot(x - sx, y - sy);
    const start = length;
    length += distance;
    return { sx, sy, dx: x - sx, dy: y - sy, start, distance };
  });
  for (let n = time * 38 % 35; n < length - 10; n += 35) {
    const part = segments.find(segment => n < segment.start + segment.distance);
    const progress = (n - part.start) / part.distance;
    circle(ctx, part.sx + part.dx * progress, part.sy + part.dy * progress, width * .17 + 1, '#fff');
  }
}

function background(ctx, start = '#c9e6ef', end = '#f5f1db') {
  const gradient = ctx.createLinearGradient(0, 0, 0, H);
  gradient.addColorStop(0, start);
  gradient.addColorStop(1, end);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
}

function series(ctx, rows, at, lines, title, { top = 38, height = 306, min: lower, max: upper, unit = '' } = {}) {
  const low = lower ?? Math.min(0, ...rows.flatMap(row => lines.map(item => item.get(row))));
  const high = upper ?? Math.max(low + 1, ...rows.flatMap(row => lines.map(item => item.get(row))));
  const posX = index => 72 + 610 * index / Math.max(1, rows.length - 1);
  const posY = value => top + height - (value - low) / (high - low) * (height - 32);
  text(ctx, title, 72, top + 2, { size: 20 });
  for (let i = 0; i <= 4; i++) {
    const value = low + (high - low) * i / 4;
    line(ctx, [[72, posY(value)], [682, posY(value)]], '#cbd8dd', 1);
    text(ctx, `${fmt(value)}${unit}`, 7, posY(value), { size: 15 });
  }
  line(ctx, [[posX(at), top + 32], [posX(at), top + height]], '#546b76', 2);
  for (const { get, color } of lines) {
    line(ctx, rows.map((row, i) => [posX(i), posY(get(row))]), color, 3.5);
    circle(ctx, posX(at), posY(get(rows[at])), 5, color);
  }
  for (const i of [0, Math.round((rows.length - 1) / 2), rows.length - 1]) {
    text(ctx, i === 0 ? 'Jaar 0' : String(i), posX(i), top + height + 17, { center: true, size: 16 });
  }
}

function transitie(ctx, result, input) {
  background(ctx, '#f3f8fa', '#fdfbf4');
  series(ctx, result.reeks, input.jaar, [
    { color: TEAL, get: row => row.birthRate }, { color: PINK, get: row => row.deathRate }
  ], 'Geboorte (groen) en sterfte (paars) per 1.000', { top: 20, height: 143, max: 60 });
  series(ctx, result.reeks, input.jaar, [
    { color: BLUE, get: row => row.total / 1000 }
  ], 'Totale bevolking × 1.000', { top: 207, height: 145 });
}

function buildings(ctx, x, y, count, tall, color) {
  for (let i = 0; i < count; i++) {
    const col = i % 9;
    const row = Math.floor(i / 9);
    const bx = x + col * 16 + row * 5;
    const by = y - row * 19;
    const h = tall ? 15 + i * 19 % 30 : 10 + i * 11 % 10;
    ctx.fillStyle = color;
    ctx.fillRect(bx, by - h, 11, h);
    polygon(ctx, [[bx + 11, by - h], [bx + 16, by - h - 4], [bx + 16, by - 4], [bx + 11, by]], '#537075');
    ctx.fillStyle = '#feeed1';
    ctx.fillRect(bx + 3, by - h + 5, 5, 3);
  }
}

function migratie(ctx, r, input, time) {
  background(ctx, '#d6e5c7', '#a8bd87');
  for (let i = 0; i < 10; i++) {
    const x = (i % 5) * 144;
    const y = Math.floor(i / 5) * 198;
    polygon(ctx, [[x, y + 9], [x + 131, y], [x + 108, y + 165], [x, y + 190]],
      ['#b2c68d', '#bacf9a', '#a7bc84', '#bfd6a1'][i % 4]);
  }
  line(ctx, [[-10, 304], [137, 299], [226, 352], [458, 305], [729, 290]], '#74aebc', 32, true);
  line(ctx, [[143, 175], [339, 108], [560, 178]], '#edddbd', 10, true);
  buildings(ctx, 71, 158, Math.max(4, Math.round(r.dorp / 5000)), false, '#7b5844');
  buildings(ctx, 284, 130, Math.round(r.stad / 2900), true, '#4d6870');
  buildings(ctx, 490, 180, Math.round(r.ruimte / 24), false, '#806351');
  text(ctx, 'Dorp', 117, 184, { center: true, badge: true });
  text(ctx, 'Stad', 352, 155, { center: true, badge: true });
  text(ctx, 'Stadsrand', 560, 205, { center: true, badge: true });
  if (r.heen) arrow(ctx, [[140, 212], [215, 211], [301, 182]], GOLD, 4 + r.heen / 700, time);
  arrow(ctx, [[301, 231], [237, 251], [145, 245]], '#526e51', 4, time);
  if (r.rand) arrow(ctx, [[535, 237], [460, 254], [387, 189]], BLUE, 4 + r.pendel / 2600, time);
  text(ctx, 'Verhuizing', 159, 284, { badge: true, color: GOLD });
  if (r.rand) text(ctx, 'Woon-werkverkeer', 493, 276, { center: true, badge: true, color: BLUE });
}

const weerSprites = {};
function laadWeerbeelden(herteken) {
  for (const naam of ['koufront', 'warmtefront', 'mooiweer', 'landschap']) {
    if (weerSprites[naam]) continue;
    const beeld = new Image();
    beeld.addEventListener('load', herteken, { once: true });
    weerSprites[naam] = beeld;
    beeld.src = new URL(`./beelden/weer-${naam}.webp`, import.meta.url).href;
  }
}
function weerSprite(ctx, naam, x, y, b, h) {
  const sprite = weerSprites[naam];
  if (!sprite?.complete || !sprite.naturalWidth) return false;
  ctx.drawImage(sprite, x, y, b, h);
  return true;
}
function weerWolk(ctx, naam, x, y, b, h) {
  if (weerSprite(ctx, naam, x, y, b, h)) return;
  // De uitleg blijft volledig leesbaar wanneer beeldbestanden niet laden.
  ctx.save();
  ctx.translate(x, y); ctx.scale(b / 160, h / 80);
  const g = ctx.createLinearGradient(0, 0, 0, 80);
  g.addColorStop(0, '#fff');
  g.addColorStop(1, naam === 'mooiweer' ? '#b1c6d1' : '#687f90');
  ctx.beginPath();
  ctx.moveTo(6, 62);
  ctx.bezierCurveTo(5, 43, 19, 38, 35, 40);
  ctx.bezierCurveTo(30, 18, 55, 12, 72, 24);
  ctx.bezierCurveTo(94, 1, 119, 17, 119, 32);
  ctx.bezierCurveTo(147, 23, 164, 47, 150, 66);
  ctx.lineTo(22, 70);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.restore();
}
function weather(ctx, r, input, time) {
  const flat = 309;
  const frontX = 180 + input.passage * 3.7;
  const koud = input.front === 'koud';
  const tip = koud ? frontX - 132 : frontX + 260;
  background(ctx, r.low ? '#7a9eb6' : '#6aaed2', '#f0f3db');

  if (r.low) {
    const warmSide = koud ? W : 0;
    ctx.fillStyle = '#ecc27c32';
    ctx.fillRect(Math.min(warmSide, tip), 0, Math.abs(warmSide - tip), flat);
    const coolSide = koud ? 0 : W;
    polygon(ctx, [[coolSide, flat], [frontX, flat], [tip, 145], [coolSide, 145]], '#82b8d46f');
  }
  if (r.cloud) {
    const extent = koud ? 90 : 210;
    const where = cap(Math.max(100, (frontX + tip) / 2), W - 100);
    const y = 131 - cap(r.cloud / 42, 42);
    // Warmtefront: laag en breed. Koufront: ondiepe horizontale buienzone,
    // met een verticaal opgebouwde wolk. Wolkpositie volgt het bewegende front.
    const breedte = koud ? 234 : 312;
    const hoogte = koud ? 132 : 90;
    weerWolk(ctx, koud ? 'koufront' : 'warmtefront', where - breedte / 2,
      y + 44 - hoogte, breedte, hoogte);
    if (r.cloud > 250) {
      ctx.save();
      const waas = ctx.createLinearGradient(0, y + 45, 0, y + 150);
      waas.addColorStop(0, '#647f9b72'); waas.addColorStop(1, '#647f9b00');
      ctx.fillStyle = waas;
      ctx.fillRect(where - extent / 2, y + 43, extent, 108);
      const n = koud ? 34 : 50;
      for (let i = 0; i < n; i++) {
        const x = where + ((i * 43 % 101) / 100 - .5) * extent;
        const yy = y + 45 + (i * 17 + time * (koud ? 94 : 55)) % 106;
        line(ctx, [[x, yy], [x - 3, yy + (koud ? 12 : 8)]],
          i % 4 === 1 ? '#cce6efb3' : '#2c678d88', i % 3 === 0 ? 1.4 : .8);
      }
      ctx.restore();
    }
  } else if (!r.low) {
    ctx.save(); ctx.globalAlpha = .68;
    weerWolk(ctx, 'mooiweer', 34, 79, 125, 53);
    weerWolk(ctx, 'mooiweer', 421, 57, 98, 42);
    ctx.restore();
  }

  if (!weerSprite(ctx, 'landschap', 0, flat - 24, W, H - flat + 24)) {
    const land = ctx.createLinearGradient(0, flat, 0, H);
    land.addColorStop(0, '#a4b686'); land.addColorStop(1, '#4e7951');
    polygon(ctx, [[0, flat], [190, flat - 6], [350, flat + 1], [550, flat - 7], [W, flat], [W, H], [0, H]], land);
  }
  if (r.low) {
    line(ctx, [[frontX, flat], [tip, 145]], '#ffffffb0', 8);
    line(ctx, [[frontX, flat], [tip, 145]], koud ? BLUE : '#9d432f', 4);
    arrow(ctx, [[frontX - (tip - frontX) * .17, flat - 24], [frontX, flat - 56], [tip, 159]], '#96502d', 5, time);
    text(ctx, koud ? 'Koude lucht' : 'Warme lucht', 73, 280, { badge: true });
    text(ctx, koud ? 'Warme lucht' : 'Koude lucht', 528, 280, { badge: true });
  } else {
    for (const x of [180, 335, 505]) arrow(ctx, [[x, 101], [x, 232]], BLUE, 5, time);
    text(ctx, 'Dalende lucht', 333, 76, { center: true, badge: true });
  }
  line(ctx, [[360, 243], [360, 343]], INK, 2);
  circle(ctx, 360, 243, 6, '#fff2bd');
  text(ctx, 'Waarnemer', 360, 356, { center: true, badge: true });

  const cx = 625, cy = 74;
  ctx.beginPath(); ctx.roundRect(547, 13, 158, 125, 10);
  ctx.fillStyle = '#f5fbfff2'; ctx.fill();
  for (let i = 0; r.wind > 0 && i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, 27 + i * 12, 24 + i * 11, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#507889'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  if (r.wind === 0) {
    text(ctx, 'Geen drukverschil', cx, cy, { center: true, size: 14 });
  } else {
    text(ctx, r.low ? 'L' : 'H', cx, cy, { center: true, size: 26 });
    arrow(ctx, windpad(r, cx, cy), BLUE, 3 + r.wind * 2, time);
  }
}

function klimaat(ctx, r, input) {
  background(ctx, '#f1f7fa', '#f7fbf4');
  series(ctx, r.reeks, input.jaar, [{ color: PINK, get: row => row.temp }],
    'Temperatuurverandering (°C)', { top: 23, height: 140 });
  series(ctx, r.reeks, input.jaar, [
    { color: BLUE, get: row => row.thermal }, { color: TEAL, get: row => row.thermal + row.ice }
  ], 'Zeeniveau (mm): uitzetting (blauw) · totaal (groen)', { top: 209, height: 140, unit: '' });
}

const meander = [[-18, 188], [116, 128], [210, 115], [257, 154], [213, 230],
  [253, 279], [353, 273], [418, 195], [465, 152], [555, 158], [596, 214], [734, 244]];
function rivier(ctx, r, input, time) {
  background(ctx, '#c1d3a6', '#e4dfb1');
  const points = input.zone === 'midden' ? meander : input.zone === 'boven'
    ? [[-12, 77], [88, 123], [164, 111], [257, 173], [360, 167], [475, 240], [570, 230], [731, 306]]
    : [[-12, 158], [118, 157], [218, 183], [369, 195], [525, 196], [620, 201], [733, 214]];
  if (input.zone === 'boven') {
    polygon(ctx, [[0, 75], [43, 16], [102, 122], [153, 43], [257, 140], [356, 51], [475, 186], [575, 122], [720, 258], [720, 0], [0, 0]], '#788a67');
    polygon(ctx, [[0, 139], [80, 207], [108, 157], [192, 206], [250, 198], [368, 261], [450, 269], [545, 315], [650, 310], [720, 355], [720, 388], [0, 388]], '#899272');
  }
  if (input.zone !== 'boven') {
    // De percelen en hagen zijn een illustratieve achtergrond bij het rivierprofiel.
    for (let i = 0; i < 10; i++) {
      const row = i < 5 ? 0 : 1;
      const x = (i % 5) * 146;
      const y = row ? 336 : 7;
      polygon(ctx, [[x + 4, y], [x + 142, y + 8], [x + 130, y + 49], [x, y + 43]],
        ['#afc18f', '#cbca90', '#b7c197'][i % 3]);
      line(ctx, [[x + 5, y + 46], [x + 129, y + 52]], '#879b6e', 2);
    }
  }
  if (input.zone === 'beneden') {
    polygon(ctx, [[550, 0], [584, 103], [650, 134], [613, 194], [638, 279], [567, 388], [720, 388], [720, 0]], '#5999ac');
    for (const end of [[609, 84], [669, 310]]) {
      const branch = [[350, 198], [460, end[1] < 200 ? 120 : 267], end];
      line(ctx, branch, '#5999ac', 22, true);
      arrow(ctx, branch, '#348096', 3, time);
    }
  }
  const waterWidth = 20 + input.debiet / 45;
  line(ctx, points, r.flood ? '#8bbfbb' : '#abb98a', waterWidth + 32, true);
  line(ctx, points, '#327f97', waterWidth, true);
  line(ctx, points, '#72b7c9', waterWidth * .66, true);
  const flow = points.filter((_, index) => index > 0 && index < points.length - 1)
    .map(([x, y], i, a) => i < a.length - 1 ? [(x + a[i + 1][0]) / 2, (y + a[i + 1][1]) / 2] : [x, y]);
  arrow(ctx, flow, BLUE, 3.8, time);
  if (input.zone === 'midden') {
    line(ctx, [[172, 171], [213, 175], [198, 208]], '#ddc092', 8 + r.deposited / 8, true);
    text(ctx, 'Binnenbocht', 103, 207, { badge: true });
    text(ctx, 'Buitenbocht', 250, 111, { badge: true });
    text(ctx, r.flood ? 'Uiterwaarden onder water' : 'Uiterwaarden', 380, 329, { badge: true, center: true });
  } else {
    text(ctx, input.zone === 'boven' ? 'Steile bedding' : 'Afzetting bij de monding', 88, 308, { badge: true });
    if (input.zone === 'beneden') {
      for (let i = 0; i < Math.round(r.deposited / 2); i++) {
        circle(ctx, 549 + i * 17 % 97, 158 + i * 37 % 98, 3, '#d9bb78');
      }
    }
  }
}

function kust(ctx, r, input, time) {
  background(ctx, '#41899f', '#91ccd2');
  const wy = 193 - (r.west - 22000) / 270;
  const ey = 193 - (r.east - 22000) / 270;
  // Bij een strandhoofd springt de strandlijn bij de dam: aanwas aan de ene, afslag aan de andere kant.
  const midden = input.bescherming === 'strandhoofd' ? [[355, wy + 4], [367, ey + 6]] : [[360, (wy + ey) / 2]];
  polygon(ctx, [[0, wy], [230, wy + 8], ...midden, [535, ey + 11], [720, ey],
    [720, 388], [0, 388]], '#e6cf9e');
  polygon(ctx, [[0, 300], [82, 272], [182, 288], [292, 262], [395, 285], [520, 262],
    [638, 294], [720, 274], [720, 388], [0, 388]], '#a4a770');
  for (let i = 0; i < 115; i++) {
    const x = i * 83 % 720;
    const y = 309 + i * 29 % 80;
    line(ctx, [[x, y], [x + 2, y - 5 - i % 5]], i % 2 ? '#76864d' : '#c5c58a', 1.6);
  }
  for (let i = 0; i < 6; i++) {
    const wave = 27 + i * 23 + time * 14 % 23;
    const skew = Math.sin(input.hoek * Math.PI / 180) * 55;
    line(ctx, [[10, wave + skew], [200, wave + skew * .47 + 5], [371, wave - 4], [550, wave - skew * .54 + 5], [712, wave - skew]],
      '#d1edf1', 1 + .48 * input.golf, true);
  }
  if (input.bescherming === 'strandhoofd') {
    line(ctx, [[361, 249], [361, 126]], '#6d6a5a', 12);
    text(ctx, 'Strandhoofd', 380, 124, { badge: true });
  }
  if (r.transport !== 0) {
    const points = [[90, 211], [325, 221], [660, 211]];
    arrow(ctx, r.transport > 0 ? points : points.reverse(), BLUE, 3 + Math.abs(r.transport) / 1500, time);
  }
  if (r.dune) arrow(ctx, [[180, 241], [180, 286], [197, 332]], GOLD, 4 + r.dune / 480, time);
  text(ctx, 'Westelijk strand', 130, 255, { center: true, badge: true });
  text(ctx, 'Oostelijk strand', 567, 255, { center: true, badge: true });
  text(ctx, 'Duinen', 420, 329, { center: true, badge: true });
}

function gletsjer(ctx, r, input, time) {
  background(ctx, '#c3d8e6', '#ecedd8');
  polygon(ctx, [[0, 226], [113, 104], [160, 142], [228, 70], [290, 135], [355, 42], [431, 150],
    [551, 79], [636, 183], [720, 118], [720, 388], [0, 388]], '#9baaad');
  polygon(ctx, [[0, 231], [96, 122], [185, 251], [286, 263], [386, 235], [501, 146],
    [557, 113], [673, 215], [720, 196], [720, 388], [0, 388]], '#727a73');
  polygon(ctx, [[0, 256], [112, 214], [183, 92], [259, 155], [302, 209], [353, 185], [443, 222], [512, 291],
    [628, 322], [720, 326], [720, 388], [0, 388]], '#8b8d7e');
  const ridges = [
    [[183, 92], [193, 169], [224, 172], [259, 155]],
    [[557, 113], [558, 181], [597, 194], [610, 164]],
    [[112, 214], [151, 180], [150, 247], [84, 267]],
    [[353, 185], [377, 222], [419, 226], [443, 222]],
    [[443, 222], [484, 270], [520, 286], [528, 272]]
  ];
  ridges.forEach((ridge, index) => polygon(ctx, ridge, index % 2 ? '#566d752a' : '#e5e1c444'));
  for (let i = 0; i < 25; i++) {
    const x = i * 127 % 720;
    const y = 316 + i * 29 % 70;
    line(ctx, [[x, y], [x + 13, y - 2]], i % 2 ? '#626b63' : '#b0aa96', 1);
  }
  const tongue = 245 + Math.min(390, r.length * 52);
  if (r.volume > 0) {
    polygon(ctx, [[128, 180], [188, 108], [247, 158], [320, 203], [tongue - 45, 277],
      [tongue, 303], [tongue - 5, 321], [tongue - 67, 315], [310, 267], [225, 209], [174, 193]], '#a6d9e7');
    line(ctx, [[156, 179], [224, 172], [336, 230], [tongue - 45, 293], [tongue - 13, 308]], '#e8f7f9', 7, true);
    arrow(ctx, [[190, 163], [269, 208], [352, 249], [tongue - 16, 306]].filter(([x]) => x < tongue), BLUE, 4 + r.flow / 30, time);
  }
  for (let i = 0; i < 25; i++) circle(ctx, 509 + i * 47 % 201, 321 + i * 19 % 56, 2 + i % 4, '#685f50');
  const equilibriumY = 246 - (r.equilibrium - 2000) * .064;
  ctx.setLineDash([8, 7]);
  line(ctx, [[25, equilibriumY], [680, equilibriumY]], '#553a6c', 3);
  ctx.setLineDash([]);
  text(ctx, 'Sneeuwgrens', 31, equilibriumY - 18, { badge: true });
  text(ctx, r.volume > 0 ? 'IJs stroomt naar beneden' : 'Het ijs is weg', 330, 345, { center: true, badge: true });
  text(ctx, 'Morene', 624, 351, { badge: true });
}

function bodem(ctx, r, input, time) {
  background(ctx, '#d5ebef', '#e9e4c4');
  const colors = input.grond === 'zand' ? ['#574a36', '#bd8e59', '#d2ba92', '#aca18e']
    : input.grond === 'klei' ? ['#594239', '#967060', '#ac9380', '#8d877b'] : ['#513e2c', '#9d6b49', '#c4a07d', '#9f8b81'];
  const zones = [105, 166, 246, 326, 390];
  for (let layer = 0; layer < colors.length; layer++) {
    const [a, b] = [zones[layer], zones[layer + 1]];
    polygon(ctx, [[0, a], [134, a - 7], [325, a + 8], [568, a + 4], [720, a + 11],
      [720, b + 11], [568, b + 4], [325, b + 8], [134, b - 7], [0, b]], colors[layer]);
    for (let i = 0; i < 135; i++) {
      const x = (i * 113 + 9 * layer) % 720;
      const yy = a + 10 + (i * 41 % (b - a - 14));
      circle(ctx, x, yy, 1 + layer * .55 + i % 3, i % 2 ? '#fff1bb2c' : '#46332943');
    }
  }
  if (input.beheer !== 'kaal') {
    for (let i = 0; i < (input.beheer === 'gras' ? 28 : 13); i++) {
      const x = 12 + i * (input.beheer === 'gras' ? 25 : 53);
      line(ctx, [[x - 6, 82], [x, 106], [x + 3, 137 + i % 19]], '#547338', 3);
      line(ctx, [[x, 106], [x + 10, 91]], '#547338', 3);
    }
  }
  if (input.regen) {
    for (let i = 0; i < Math.ceil(input.regen / 2); i++) {
      const x = (i * 71 + 8) % 700;
      const y = 15 + (i * 33 + time * 68) % 71;
      line(ctx, [[x, y], [x - 5, y + 11]], '#2b7c9d', 2);
    }
  }
  if (r.runoff) arrow(ctx, [[325, 100], [505, 100], [694, 111]], BLUE, 3 + r.runoff / 10, time);
  if (r.infiltrated) arrow(ctx, [[329, 112], [335, 153], [344, 216]], LIGHT, 3 + r.infiltrated / 9, time);
  if (r.drainage) arrow(ctx, [[353, 229], [359, 285], [369, 354]], LIGHT, 3 + r.drainage / 9, time);
  for (const [i, label] of ['Bovengrond met humus', 'Ondergrond', 'Verweerd materiaal', 'Hard gesteente'].entries()) {
    text(ctx, label, 36, zones[i] + 37, { badge: true });
  }
}

const coord = ([lon, lat]) => [(lon + 180) * 2, (83 - lat) * 2.25 + 10];
function handel(ctx, r, input, time) {
  background(ctx, '#d2e8ef', '#a7cddc');
  for (const lat of [-60, -30, 0, 30, 60]) line(ctx, [coord([-180, lat]), coord([180, lat])], '#86b0bd', 1);
  coastlines ??= WERELDDATA.land.map(path => new Path2D(path));
  ctx.save();
  ctx.translate(0, -5.75);
  ctx.scale(.5, .5625);
  ctx.fillStyle = '#b7bd92';
  ctx.strokeStyle = '#879c84';
  ctx.lineWidth = 1.5;
  for (const shape of coastlines) {
    ctx.fill(shape);
    ctx.stroke(shape);
  }
  ctx.restore();
  const loc = ([, lon, lat]) => coord([lon, lat]);
  const { mine, alt, refinery, market } = r.chain;
  const [a, b, factory, end] = [mine, alt, refinery, market].map(loc);
  // Vanuit Zuid-Amerika varen schepen over de Grote Oceaan: links de kaart uit en rechts weer erin.
  function mijnroute(land, van, dy, dx, kleur, breedte) {
    if (land[1] > -30) return arrow(ctx, [van, [(van[0] + factory[0]) / 2 + dx, Math.max(van[1], factory[1]) + dy], factory], kleur, breedte, time);
    arrow(ctx, [van, [8, van[1] - 14]], kleur, breedte, time);
    arrow(ctx, [[719, factory[1] + 34 + dy], factory], kleur, breedte, time);
  }
  if (r.delivered) mijnroute(mine, a, 13, 0, GOLD, 2 + r.delivered / 11);
  if (r.fromAlt) mijnroute(alt, b, 25, -12, '#b0743d', 2 + r.fromAlt / 11);
  const crossing = input.route === 'suez'
    ? [[103, 4], [68, 11], [48, 13], [43, 15], [33, 30], [14, 37], [-5, 36], [-11, 43]]
    : [[103, 4], [78, -8], [51, -29], [24, -36], [0, -33], [-15, 5], [-18, 27], [-13, 42]];
  const primary = r.fromAlt + r.delivered;
  if (primary) arrow(ctx, [factory, ...crossing.map(coord), end], BLUE, 2 + primary / 15, time);
  // Liggen de twee landen dicht bij elkaar (Chili en Peru), dan komt het zuidelijke label eronder.
  const onder = Math.hypot(a[0] - b[0], a[1] - b[1]) < 60 ? mine[0] : alt[0];
  for (const [spot, label] of [[a, mine[0]], [b, alt[0]], [factory, refinery[0]], [end, market[0]]]) {
    circle(ctx, ...spot, 5, INK);
    text(ctx, label, Math.max(62, Math.min(645, spot[0])), spot[1] - (label === onder ? -20 : 16),
      { size: 17, center: true, badge: true });
  }
  text(ctx, 'Winning', 27, 351, { badge: true, color: GOLD });
  text(ctx, 'Verwerking → gebruik', 465, 351, { badge: true, color: BLUE });
}

const draw = { transitie, migratie, weer: weather, klimaat, rivier, kust, gletsjer, bodem, handel };

export function maakBeeld(canvas) {
  const ctx = canvas.getContext('2d');
  let frame = 0;
  let time = 0;
  let last = null;
  let content;
  let playing = true;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function paint() {
    if (!content) return;
    const [key, result, input] = content;
    draw[key](ctx, result, input, time);
  }
  function tick(now) {
    if (last !== null) time += Math.min(.08, (now - last) / 1000);
    last = now;
    paint();
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    last = null;
    paint();
    if (playing && !motion.matches && !document.hidden && content && !['transitie', 'klimaat'].includes(content[0])) {
      frame = requestAnimationFrame(tick);
    }
  }
  function size() {
    const width = Math.min(1200, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    if (!width || canvas.width === width) return;
    canvas.width = width;
    canvas.height = Math.round(width * H / W);
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    paint();
  }
  new ResizeObserver(size).observe(canvas);
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  size();
  return {
    show(key, result, input) {
      content = [key, result, input];
      if (key === 'weer') laadWeerbeelden(update);
      update();
    },
    pause(value) {
      playing = !value;
      update();
    }
  };
}
