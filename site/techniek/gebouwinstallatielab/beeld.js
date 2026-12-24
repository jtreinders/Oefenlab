import { fmt } from './lessen.js';

export const colors = { ink: '#253342', air: '#08756e', exhaust: '#915239', water: '#1469ac', heat: '#ad461e', gas: '#72539a' };
const { ink, air, exhaust, water, heat, gas } = colors;
export const houseSize = [640, 342];
export const detailSize = [640, 220];
const mix = (a, b, f) => a + (b - a) * f;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const temperatures = [[39, 101, 173], [84, 166, 192], [247, 235, 182], [230, 132, 62], [163, 63, 47]];

function tint(f) {
  const scale = clamp(f, 0, 1) * (temperatures.length - 1);
  const index = Math.min(temperatures.length - 2, Math.floor(scale));
  return 'rgb(' + temperatures[index].map((c, i) => Math.round(mix(c, temperatures[index + 1][i], scale - index))).join(',') + ')';
}

function paper(ctx, w, h) {
  ctx.fillStyle = '#f7fbfd';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#e5edf2';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  for (let x = 0; x < w; x += 16) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  for (let y = 0; y < h; y += 16) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
  ctx.stroke();
}

function pen(canvas, size) {
  const [w, h] = size;
  const scale = Math.min(2.5, Math.max(1, devicePixelRatio || 1));
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const line = (points, color = ink, width = 2, closed = false, fill = null) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (closed) ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (width) ctx.stroke();
  };
  const rect = (x, y, w, h, fill, border = ink, width = 1.6) => {
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
    if (width) { ctx.strokeStyle = border; ctx.lineWidth = width; ctx.strokeRect(x, y, w, h); }
  };
  const circle = (x, y, r, fill, border = ink, width = 1.5) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (width) { ctx.strokeStyle = border; ctx.lineWidth = width; ctx.stroke(); }
  };
  const label = (text, x, y, size = 17, color = ink, align = 'center') => {
    ctx.fillStyle = color;
    ctx.font = 'bold ' + size + 'px "Atkinson Hyperlegible", sans-serif';
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
  };
  const hatch = (x, y, w, h, fill, stripe) => {
    rect(x, y, w, h, fill);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (let i = -h; i < w; i += 9) line([[x + i, y + h], [x + i + h, y]], stripe, 1);
    ctx.restore();
  };
  const badge = (text, x, y, color = ink) => {
    ctx.font = 'bold 16px "Atkinson Hyperlegible", sans-serif';
    const width = ctx.measureText(text).width + 16;
    rect(x - width / 2, y - 11, width, 22, '#ffffff', color, 1);
    label(text, x, y, 16, color);
  };
  const reset = () => paper(ctx, w, h);
  return { ctx, line, rect, circle, label, hatch, badge, reset };
}

function arrow(d, x, y, angle, color, size = 7) {
  const point = (r, a) => [x + Math.cos(a) * r, y + Math.sin(a) * r];
  d.line([point(size, angle), point(size * 1.15, angle + 2.45), point(size * 1.15, angle - 2.45)],
    '#fff', 1.2, true, color);
}

// Pijlen volgen de volledige leiding. Positie en richting volgen de booglengte.
function flow(d, route, color, quantity, time, reverse = false, spacing = 44) {
  if (quantity <= 0.00001) return;
  const path = reverse ? [...route].reverse() : route;
  const lengths = path.slice(1).map(([x, y], i) => Math.hypot(x - path[i][0], y - path[i][1]));
  const total = lengths.reduce((a, b) => a + b, 0);
  d.ctx.globalAlpha = 0.72;
  d.line(path, color, 2.5);
  d.ctx.globalAlpha = 1;
  const count = Math.max(1, Math.round(total / spacing));
  const shift = time * clamp(16 + 52 * quantity, 17, 135);
  for (let n = 0; n < count; n++) {
    let pos = (total * (n + 0.5) / count + shift) % total;
    let segment = 0;
    while (pos > lengths[segment]) pos -= lengths[segment++];
    const [xa, ya] = path[segment]; const [xb, yb] = path[segment + 1];
    const f = pos / lengths[segment];
    arrow(d, mix(xa, xb, f), mix(ya, yb, f), Math.atan2(yb - ya, xb - xa), color);
  }
}

function fan(d, x, y, r, time) {
  d.circle(x, y, r, '#f4fbfc');
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + time * 4;
    d.line([[x, y], [x + (r - 3) * Math.cos(a), y + (r - 3) * Math.sin(a)],
      [x + (r - 3) * Math.cos(a + 0.7), y + (r - 3) * Math.sin(a + 0.7)]], ink, 0.5, true, '#687e8b');
  }
  d.circle(x, y, r / 5, ink, ink, 0);
}

function architectural(d) {
  const { rect, line, hatch, circle, label } = d;
  hatch(48, 289, 544, 39, '#e6decb', '#c4b498');
  line([[62, 289], [577, 289]], '#6e6556', 2);
  rect(126, 111, 382, 169, '#fffaf1');
  rect(126, 196, 382, 82, '#f7f4ec', ink, 0);
  line([[112, 121], [306, 30], [527, 121]], ink, 14);
  line([[114, 118], [306, 29], [523, 118]], '#a26249', 8);
  line([[128, 120], [306, 43], [505, 120]], ink, 1.7, true, '#f2eee4');
  line([[153, 114], [306, 49], [478, 114], [153, 114], [219, 84], [306, 113],
    [390, 85], [478, 114]], '#a77e58', 2.4);
  line([[306, 49], [306, 113]], '#a77e58', 2.4);
  [126, 490].forEach(x => hatch(x, 121, 18, 157, '#e8bda2', '#a96f54'));
  d.rect(134, 121, 4, 157, '#fce5a4', ink, 0);
  d.rect(496, 121, 4, 157, '#fce5a4', ink, 0);
  hatch(138, 183, 357, 12, '#dedbd3', '#a7a5a0');
  hatch(120, 276, 394, 13, '#d6d5d3', '#9d9f9e');
  [129, 477].forEach(x => hatch(x, 289, 33, 17, '#c2c3be', '#959990'));
  // Trapgat met trap: hierlangs gaat de lucht naar boven.
  rect(325, 181, 20, 16, '#fffaf1', ink, 0);
  line([[325, 183], [325, 195]], ink, 1.6); line([[345, 183], [345, 195]], ink, 1.6);
  line(Array.from({ length: 15 }, (_, i) => [297 + Math.ceil(i / 2) * 4.4, 276 - Math.floor(i / 2) * 11.5]), '#a77e58', 2);
  rect(314, 124, 9, 59, '#e7e1d9');
  rect(345, 196, 8, 80, '#e7e1d9');
  for (const [x, y] of [[126, 143], [126, 219], [490, 218]]) {
    rect(x - 1, y, 20, 33, '#ccecf5');
    line([[x + 8, y + 1], [x + 8, y + 32]], '#628797', 1.5);
    line([[x - 1, y + 16], [x + 19, y + 16]], '#628797', 1.5);
  }
  // Slaapkamer, badkamer, keuken en zithoek.
  rect(166, 164, 87, 15, '#bed4d3');
  rect(163, 155, 22, 24, '#8eaaab');
  rect(184, 159, 20, 8, '#fff');
  line([[167, 179], [167, 183], [248, 183], [248, 179]]);
  line([[378, 168], [430, 168], [427, 181], [383, 181]], ink, 1.5, true, '#edf9fc');
  line([[420, 167], [420, 158], [413, 158]], ink, 2);
  rect(436, 160, 12, 14, '#f1f9fb');
  line([[433, 171], [453, 171], [450, 180], [440, 181]], ink, 1.4, true, '#edf9fc');
  rect(169, 251, 114, 21, '#a7bfc3');
  rect(168, 238, 17, 34, '#8eaaab');
  rect(271, 243, 15, 29, '#8eaaab');
  line([[178, 272], [178, 276], [278, 276], [278, 272]]);
  rect(374, 248, 82, 28, '#c7a582');
  rect(370, 244, 90, 6, '#526b76');
  rect(396, 243, 35, 7, '#cce5eb');
  line([[424, 242], [424, 231], [413, 231], [413, 236]], ink, 2);
  circle(392, 260, 2, ink); circle(439, 260, 2, ink);
  label('Slaapkamer', 233, 137, 16); label('Badkamer', 395, 138, 16);
  label('Woonkamer', 233, 212, 16); label('Keuken', 400, 213, 16);
  line([[22, 282], [40, 267], [61, 271]], '#8a9c77', 2);
  line([[535, 282], [563, 269], [603, 280]], '#8a9c77', 2);
}

// Een breuklijn: de buis loopt hier verder dan de tekening.
const breuklijn = (d, x, y, r) => d.line([[x - 2, y - r - 3], [x + 4, y - r / 3], [x - 4, y + r / 3], [x + 2, y + r + 3]], ink, 2);
const drainHouse = [[414, 247], [414, 266], [465, 266], [465, 302], [559, 317]];
const ventHouse = [[465, 83], [465, 263]];
const naturalRoute = [[89, 234], [146, 234], [200, 230], [298, 230], [335, 210],
  [335, 166], [354, 151], [462, 151], [507, 151], [547, 150]];
// Toevoer en afvoer lopen allebei door de kast; elke kamer heeft een eigen aftakking.
const supplyHouse = [[88, 110], [264, 110], [264, 124], [150, 124], [150, 235], [179, 235]];
const extractHouse = [[420, 229], [478, 229], [478, 108], [300, 108], [300, 97], [236, 97], [236, 61]];
const supplyBedroom = [[178, 124], [178, 149]];
const extractBathroom = [[458, 150], [458, 108]];
const focus = { ventilatie: [135, 233], wtw: [250, 101], riolering: [495, 307], sifon: [414, 256], isolatie: [499, 239], koudebruggen: [499, 189] };
const stepFocus = {
  ventilatie: [[135, 233], [501, 151], [501, 151], [234, 229]],
  wtw: [[150, 171], [248, 102], [277, 102], [150, 171]],
  riolering: [[466, 277], [497, 307], [466, 87], [466, 140]],
  sifon: [[414, 253], [416, 261], [414, 253], [433, 263]],
  isolatie: [[499, 238], [499, 250], [499, 235], [499, 251]],
  koudebruggen: [[500, 189], [491, 190], [500, 189], [500, 181]]
};

function house(d, scene, time) {
  d.reset();
  const { id, p, m, layers, step } = scene;
  const drain = id === 'riolering';
  const wtw = id === 'wtw';
  const trap = id === 'sifon';
  if (layers.air) {
    if (wtw) {
      d.rect(218, 89, 64, 28, '#fff7de');
      [supplyHouse, supplyBedroom].forEach(route => d.line(route, '#c7e9e3', 9));
      [extractHouse, extractBathroom].forEach(route => d.line(route, '#ecd0b8', 9));
      flow(d, supplyHouse, air, p.flow / 120, time);
      flow(d, extractHouse, exhaust, p.flow / 120, time);
      flow(d, supplyBedroom, air, p.flow / 240, time, false, 24);
      flow(d, extractBathroom, exhaust, p.flow / 240, time, false, 24);
    } else {
      d.rect(126, 226, 18, 14, '#d8e9e7');
      d.rect(490, 143, 18, 15, '#d8e9e7');
      if (id === 'ventilatie' && p.system === 'fan') fan(d, 499, 151, 9, m.flow ? time : 0);
      flow(d, naturalRoute, air, (id === 'ventilatie' ? m.flow : 48) / 80, time, id === 'ventilatie' && m.signedFlow < 0);
    }

  }
  if (layers.water) {
    d.line(drainHouse, '#6d6c68', 11);
    d.line(drainHouse, '#d8dfe1', 7);
    breuklijn(d, 559, 317, 8);
    if (drain) d.line(ventHouse, '#87919b', 8);
    const active = time < 4;
    if (!trap && (!drain || active)) {
      if (drain) {
        flow(d, drainHouse.slice(0, 4), water, p.inflow / 2, time);
        flow(d, drainHouse.slice(3), water, m.flow / 2, time);
      } else flow(d, drainHouse, water, 0.4, time);
    }
    if (trap) {
      d.line([[414, 247], [414, 261], [423, 269], [433, 261], [433, 256]], '#637789', 8);
      if (m.depth) d.line([[416, 263], [423, 269], [431, 263]], water, 5);
    }
  }
  if (drain && layers.air) {
    if (p.vent === 'blocked') d.line([[456, 84], [474, 84]], '#a33c23', 4);
    else if (time < 4) flow(d, ventHouse, gas, p.inflow / (p.vent === 'narrow' ? 8 : 4), time);
  }
  if (layers.heat) {
    const power = id === 'isolatie' ? m.flux : id === 'koudebruggen' ? m.loss : wtw ? m.loss / 30 : id === 'ventilatie' ? m.power / 30 : 14;
    if (id === 'koudebruggen') {
      [163, 188, 213].forEach((y, i) => flow(d, [[481, y], [541, y]], heat, Math.abs(power) / (i === 1 ? 12 : 32), time, power < 0, 34));
    } else if (wtw || id === 'ventilatie') {
      flow(d, wtw ? [[235, 92], [245, 110]] : [[507, 150], [561, 150]], heat,
        Math.abs(wtw ? m.recovered / 350 : m.power / 500), time, (wtw ? m.recovered : m.power) < 0, 25);
    } else {
      [217, 240, 260].forEach(y => flow(d, [[481, y], [548, y]], heat, Math.abs(power) / 16, time, power < 0, 28));
    }
  }
  const [x, y] = Number.isInteger(step) ? stepFocus[id][step] : focus[id];
  d.circle(x, y, 12, '#fff7e2aa', '#84310f', 2);
  d.circle(x, y, 4, '#a7441c', '#fff', 1);
}

function ventilationDetail(d, { m, p, layers, verberg }, time) {
  d.rect(169, 50, 304, 119, '#fffaf0');
  d.hatch(169, 50, 17, 119, '#e8bda2', '#a96f54');
  d.hatch(456, 50, 17, 119, '#e8bda2', '#a96f54');
  d.label('Gemengde binnenlucht', 319, 79);
  if (!verberg) d.badge(fmt(m.flow, 0) + ' m³/h', 320, 57, air);
  d.rect(169, 130, 17, 22, '#d6ebe8');
  d.rect(456, 76, 17, 22, '#d6ebe8');
  if (p.system === 'fan') fan(d, 465, 87, 12, m.flow && layers.air ? time : 0);
  d.label('Laag rooster', 90, 167);
  d.label(p.system === 'fan' ? 'Afzuigventilator' : 'Hoog rooster', 548, 110);
  if (layers.air) flow(d, [[54, 141], [268, 141], [353, 87], [586, 87]], air, m.flow / 90, time, m.signedFlow < 0);
  d.label('Buiten ' + fmt(p.outside) + ' °C', 84, 48, 15);
  d.label('Binnen ' + fmt(p.inside) + ' °C', 319, 195, 16);
}

function wtwDetail(d, { m, p, layers, verberg }, time) {
  const x = 213, w = 214;
  d.rect(x, 55, w, 114, '#f6f1e4');
  d.hatch(x + 54, 66, 104, 91, '#f8ead0', '#aa9273');
  for (let y = 91; y < 150; y += 15) d.line([[267, y], [371, y]], '#676456', 2);
  const inlet = p.bypass ? [[40, 91], [165, 91], [165, 43], [476, 43], [476, 91], [602, 91]]
    : [[40, 91], [602, 91]];
  const outlet = p.bypass ? [[602, 135], [476, 135], [476, 182], [165, 182], [165, 135], [40, 135]]
    : [[602, 135], [40, 135]];
  d.line(inlet, '#c6e8df', 12); d.line(outlet, '#e9cbb7', 12);
  if (layers.air) {
    flow(d, inlet, air, p.flow / 100, time, false, 62);
    flow(d, outlet, exhaust, p.flow / 100, time, false, 62);
  }
  if (!p.bypass && layers.heat) {
    [290, 319, 348].forEach(cx => flow(d, [[cx, 129], [cx, 97]], heat, Math.abs(m.recovered) / 320, time, m.recovered < 0));
  }
  fan(d, 505, 91, 13, p.flow && layers.air ? time : 0);
  fan(d, 135, 135, 13, p.flow && layers.air ? time : 0);
  d.label('Buiten', 82, 25, 16); d.label('Woning', 555, 25, 16);
  const port = (n, t) => n + (p.flow ? ' · ' + fmt(t) + ' °C' : '');
  d.badge(port(1, p.outside), 79, 69, air); if (!verberg) d.badge(port(2, m.supply), 561, 69, air);
  if (!verberg) d.badge(port(4, m.exhaust), 79, 159, exhaust); d.badge(port(3, p.inside), 561, 159, exhaust);
  d.label(p.bypass ? 'Bypass open · platen omzeild' : 'Platenpakket · tegenstroom', 320, 204, 16);
}

function drainDetail(d, { m, p, layers, verberg }, time) {
  const phase = time;
  const active = phase < m.pulseSeconds;
  const endY = 137 + p.slope * 9;
  const dPipe = 26 + p.diameter / 7;
  const base = [[168, 39], [168, 113], [205, 137], [467, endY]];
  d.line(base, ink, dPipe);
  d.line(base, '#e6e9e8', dPipe - 6);
  d.line([[168, 22], [168, 78]], '#a3aeb1', 21);
  d.line([[168, 22], [168, 78]], '#ededeb', 16);
  d.line([[85, 67], [168, 67]], ink, 26);
  d.line([[85, 67], [168, 67]], '#e6e9e8', 21);
  breuklijn(d, 467 + dPipe / 2 - 2, endY, dPipe / 2);
  breuklijn(d, 74, 67, 13);
  if (p.vent === 'blocked') d.line([[154, 22], [182, 22]], '#ab442e', 5);
  if (layers.air && active && p.vent !== 'blocked') flow(d, [[168, 14], [168, 113]], gas, p.inflow / 2, time, false, 38);
  if (active && layers.water) {
    flow(d, [[75, 67], [160, 67], [160, 109], [205, 151]], water, p.inflow / 2, time);
    const level = Math.max(0, m.depth * 1000 / p.diameter * (dPipe - 6));
    if (level > 0) {
      const bottom = (dPipe - 6) / 2 - 1;
      d.line([[205, 137 + bottom], [467, endY + bottom], [467, endY + bottom - level],
        [205, 137 + bottom - level]], water, 0, true, '#82c6ed');
      flow(d, [[206, 137 + bottom - level / 2], [465, endY + bottom - level / 2]], water, m.velocity, time);
    }
  }
  d.label('Beluchting', 243, 22, 16); d.label('Lozing', 71, 41, 16);
  if (!verberg) d.badge(fmt(Math.round(m.pressure(phase)) || 0, 0) + ' Pa', 313, 75, gas);
  d.label('Afschot ' + fmt(p.slope) + '%', 337, 108, 17);
  const cx = 543, cy = 98, r = 20 + p.diameter / 11;
  d.circle(cx, cy, r, '#e6e9e8');
  if (active && layers.water && m.depth) {
    d.ctx.save();
    d.ctx.beginPath(); d.ctx.arc(cx, cy, r - 2, 0, 2 * Math.PI); d.ctx.clip();
    d.rect(cx - r, cy + r - 2 - m.depth * 1000 / p.diameter * (r - 2) * 2,
      r * 2, r, '#82c6ed', ink, 0);
    d.ctx.restore();
  }
  d.label('Buis van voren', cx, 40, 16);
  d.label(fmt(phase, 1) + ' s · ' + (active ? 'lozingsfase' : 'drukherstel'), 318, 202, 16);
}

function trapDetail(d, { m, p, layers, verberg }, time) {
  const route = [[127, 48], [127, 137], [133, 162], [150, 178],
    [176, 184], [207, 184], [233, 178], [250, 162], [256, 137], [256, 54], [426, 54]];
  d.line(route, '#4b5964', 42);
  d.line(route, '#e8ecec', 35);
  d.line([[98, 47], [156, 47]], ink, 5);
  breuklijn(d, 445, 54, 21);
  const left = 169 - m.roomSide * 0.74;
  const right = 169 - m.sewerSide * 0.74;
  if (m.depth && layers.water) {
    // De gekleurde kolom wordt door beide horizontale waterpeilen begrensd.
    const ctx = d.ctx;
    ctx.save();
    const waterArea = new Path2D();
    waterArea.rect(109.5, left, 82, 205 - left);
    waterArea.rect(191.5, right, 82, 205 - right);
    ctx.clip(waterArea);
    d.line(route.slice(0, -1), '#81c9ef', 34);
    ctx.restore();
    if (left < 137) d.line([[111, left], [143, left]], water, 2.5);
    if (right < 137 && right > 74) d.line([[240, right], [272, right]], water, 2.5);
  }
  if (m.broken && layers.air) {
    if (p.pressure) flow(d, route, gas, Math.abs(p.pressure) / 500, time, p.pressure > 0);
    else d.label('Open gasverbinding', 357, 132, 16, gas);
  }
  d.label('Kamer', 127, 22); d.label('Riool', 481, 54);
  d.badge(fmt(p.pressure, 0) + ' Pa t.o.v. kamer', 486, 114, gas);
  // In Oefenen kan de diepte het antwoord zijn; dan staat er alleen 'Waterslot'.
  d.label(verberg ? 'Waterslot' : m.depth ? 'Waterslot ' + fmt(m.depth) + ' mm' : 'Droog waterslot', 476, 164, 17);
  if (!verberg) d.label(m.broken ? 'Gas kan passeren' : 'Gas blijft tegengehouden', 477, 190, 16, gas);
}

function wallDetail(d, { m, p, layers }, time) {
  const palette = [['#ede9db', '#c4ba9e'], ['#d2a591', '#a16b52'], ['#f5da85', '#bc942d'], ['#cf9175', '#994f37']];
  const present = m.layers.filter(l => l.d);
  const total = present.reduce((sum, l) => sum + l.d, 0);
  const graphWidth = 355;
  let x = 150;
  d.label('Binnen', 66, 63); d.label('Buiten', 574, 63);
  m.layers.forEach((l, i) => {
    if (!l.d) return;
    const w = i === 0 ? 14 : (graphWidth - 14) * l.d / (total - m.layers[0].d);
    d.hatch(x, 52, w, 94, ...palette[i]);
    if (i) d.label(l.name, x + w / 2, i === 2 ? 181 : 160, w < 60 ? 13 : 16);
    if (i === 0) {
      d.line([[157, 145], [127, 177], [104, 177]], ink, 1.2);
      d.label('Pleister', 69, 177, 15);
    }
    x += w;
  });
  if (layers.heat) [78, 105, 131].forEach(y => flow(d, [[57, y], [565, y]], heat, Math.abs(m.flux) / 17, time, m.flux < 0,
    clamp(95 - Math.abs(m.flux), 25, 88)));
  d.badge(fmt(m.profile[0][1]) + ' °C', 129, 27);
  d.badge(fmt(m.profile.at(-1)[1]) + ' °C', 512, 27);
  d.label('Isolatiedikte ' + fmt(p.thickness) + ' mm', 330, 204, 15);
}

function bridgeDetail(d, { m, p, layers, verberg }, time) {
  const left = 232, top = 23, dx = 10.2, dy = 5.3;
  const w = dx * m.nx, h = dy * m.ny;
  const lower = Math.min(p.inside, p.outside);
  const warmer = Math.max(p.inside, p.outside);
  d.label('Binnen', 98, 29); d.label('Buiten', 535, 29);
  if (!verberg) {
    d.label(fmt(m.min) + ' °C koudste plek', 105, 77, 16);
    d.badge('Dauwpunt ' + fmt(m.dew) + ' °C', 113, 111);
  }
  m.t.forEach((t, n) => d.rect(left + n % m.nx * dx, top + Math.floor(n / m.nx) * dy,
    dx + 0.3, dy + 0.3, tint(warmer === lower ? 0.5 : (t - lower) / (warmer - lower)), ink, 0));
  d.rect(left, top, w, h, null);
  const bandTop = top + (Math.floor(m.ny / 2) - 2) * dy;
  const bandEnd = p.detail === 'wrapped' ? left + 10 * dx : left + 16 * dx;
  d.ctx.setLineDash([4, 4]);
  d.line([[left + 10 * dx, top], [left + 10 * dx, top + h]], ink, 1);
  d.line([[left + 16 * dx, top], [left + 16 * dx, top + h]], ink, 1);
  d.ctx.setLineDash([]);
  if (p.detail !== 'plain') {
    d.rect(left, bandTop, bandEnd - left, 5 * dy, null, ink, 2);
    d.label(p.detail === 'break' ? 'Onderbreking' : 'Vloerrand', 529, bandTop + 12, 16);
    d.line([[bandEnd, bandTop + 12], [470, bandTop + 12]], ink, 1);
  }
  m.surface.forEach((t, j) => {
    if (t <= m.dew) d.line([[left - 7, top + j * dy], [left - 7, top + (j + 1) * dy]], water, 4);
  });
  if (layers.heat) {
    for (const j of [7, 15, 23]) {
      const flux = (p.inside - m.surface[j]) / 0.13;
      const y = top + (j + 0.5) * dy;
      flow(d, [[left - 19, y], [left + w + 19, y]], heat, Math.abs(flux) / 12, time, flux < 0,
        clamp(90 - Math.abs(flux), 22, 86));
    }
  }
  for (let i = 0; i < 80; i++) d.rect(256 + i * 1.6, 201, 1.8, 9, tint(warmer === lower ? 0.5 : i / 79), ink, 0);
  d.label(fmt(lower) + ' °C', 216, 205, 15);
  d.label(fmt(warmer) + ' °C', 430, 205, 15);
}

const details = { ventilatie: ventilationDetail, wtw: wtwDetail, riolering: drainDetail,
  sifon: trapDetail, isolatie: wallDetail, koudebruggen: bridgeDetail };

export function createDrawing(overview, detail) {
  const d = pen(overview, houseSize);
  const e = pen(detail, detailSize);
  // Cached architecture. The geometry is the same in all six views.
  const background = document.createElement('canvas');
  const base = pen(background, houseSize);
  base.reset();
  architectural(base);
  d.reset = () => d.ctx.drawImage(background, 0, 0, ...houseSize);
  function paint(scene, time) {
    house(d, scene, time);
    e.reset();
    details[scene.id](e, scene, time);
  }
  return paint;
}
