import { phaseSample, powerFactor, powerSample } from './wisselstroom.js';
import { charging, DAY_STEPS, phaseInstant, transport } from './model.js';
import { number } from './questions.js';

const ink = '#16233b';
const grid = '#d7e0ed';
const power = '#aa380b';
const flux = '#6e38a0';
const blue = '#195baf';
const green = '#14704d';
const pale = '#f3f6fb';
const series = [power, blue, green, flux, '#505b74'];
const dashes = [[], [9, 4], [3, 4], [12, 4, 3, 4], [2, 4]];
const width = 520;
const sceneHeight = 208;
const graphHeight = 172;

function surface(canvas, height) {
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== width * scale || canvas.height !== height * scale) {
    canvas.width = width * scale;
    canvas.height = height * scale;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return ctx;
}

function line(c, points, color = ink, thick = 2, dash = []) {
  c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.strokeStyle = color;
  c.lineWidth = thick;
  c.setLineDash(dash);
  c.stroke();
  c.setLineDash([]);
}

function text(c, str, x, y, { color = ink, size = 17, align = 'center' } = {}) {
  c.fillStyle = color;
  c.font = `700 ${size}px "Atkinson Hyperlegible", sans-serif`;
  c.textAlign = align;
  c.fillText(str, x, y);
}

function box(c, x, y, w, h, fill = pale, stroke = grid, weight = 1.5) {
  c.beginPath();
  c.roundRect(x, y, w, h, 5);
  c.fillStyle = fill;
  c.fill();
  c.lineWidth = weight;
  c.strokeStyle = stroke;
  c.stroke();
}

function arrow(c, x, y, direction, color) {
  c.save();
  c.translate(x, y);
  c.rotate(direction);
  line(c, [[-7, -5], [0, 0], [-7, 5]], color, 3);
  c.restore();
}

function flow(c, from, to, phase, magnitude) {
  line(c, [from, to], ink, 2);
  if (Math.abs(magnitude) < 1e-8) return;
  const [a, b] = magnitude > 0 ? [from, to] : [to, from];
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  for (const offset of [0, 0.5]) {
    const t = 0.1 + ((phase + offset) % 1) * 0.8;
    arrow(c, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, angle, power);
  }
}

function terminal(c, x, y, label, value, w = 134) {
  box(c, x - w / 2, y - 25, w, 50);
  text(c, label, x, y - 3);
  text(c, value, x, y + 16, { size: 15 });
}

function transformerScene(c, a, r, phase) {
  const oscillation = -Math.cos(phase * 2 * Math.PI);
  box(c, 177, 19, 166, 146, '#d7e0ed', ink, 2);
  for (let x = 183; x < 340; x += 6) {
    if (x < 211 || x > 309) line(c, [[x, 24], [x, 160]], '#a6b5cc', 1);
  }
  box(c, 215, 54, 90, 75, '#fff', ink, 2);
  for (const [x, sign, turns, active] of [[195, -1, a.primary, r.i1], [325, 1, a.secondary, r.i2]]) {
    const count = Math.max(1, Math.round(turns / 50)); // 1 lus = 50 windingen
    for (let i = 0; i < count; i++) {
      const y = count > 1 ? 55 + i * (75 / (count - 1)) : 92;
      c.beginPath();
      c.ellipse(x, y, 27, 8, 0, Math.PI, 2 * Math.PI);
      c.strokeStyle = '#ac9d92';
      c.lineWidth = 2;
      c.stroke();
      c.beginPath();
      c.ellipse(x, y, 27, 8, 0, 0, Math.PI);
      c.strokeStyle = power;
      c.stroke();
    }
    const outer = x + sign * 94;
    const edge = x + sign * 27;
    line(c, [[edge, 55], [outer, 55], [outer, 130], [edge, 130]]);
    box(c, outer - 14, 76, 28, 33, '#fff', ink);
    text(c, sign < 0 ? '~' : a.load ? 'R' : '○', outer, 99);
    if (active > 0) {
      for (const y of [55, 130]) {
        c.beginPath();
        c.arc(x + sign * 58 + 9 * oscillation * sign * (y === 55 ? 1 : -1), y, 4, 0, 2 * Math.PI);
        c.fillStyle = blue;
        c.fill();
      }
    }
  }
  const top = 36;
  const bottom = 147;
  const left = 195;
  const right = 325;
  c.globalAlpha = 0.2 + 0.8 * Math.abs(oscillation);
  line(c, [[left, top], [right, top], [right, bottom], [left, bottom], [left, top]], flux, 2, [6, 4]);
  arrow(c, 266, top, oscillation >= 0 ? 0 : Math.PI, flux);
  arrow(c, 254, bottom, oscillation >= 0 ? Math.PI : 0, flux);
  c.globalAlpha = 1;
  text(c, 'Kern', 260, 97);
  line(c, [[272, 83], [288, 46]], ink, 1.5); // wijst het ijzer aan
  c.beginPath(); c.arc(288, 46, 3, 0, 2 * Math.PI); c.fillStyle = ink; c.fill();
  text(c, `Primair · ${a.primary}`, 108, 192);
  text(c, `Secundair · ${a.secondary}`, 412, 192);
}

function plantIcon(c, x, y) {
  c.beginPath();
  for (const [px, py] of [[-22, 18], [-22, -4], [-10, -12], [-10, -4], [2, -12], [2, -4], [7, -4], [9, -28], [17, -28], [19, 18]]) c.lineTo(x + px, y + py);
  c.closePath();
  c.fillStyle = '#e2e8f1'; c.fill();
  c.strokeStyle = ink; c.lineWidth = 2; c.stroke();
  for (const px of [-16, -6, 4]) { c.fillStyle = blue; c.fillRect(x + px, y + 4, 6, 7); }
}

function transformerIcon(c, x, y) {
  c.fillStyle = '#fff';
  c.fillRect(x - 16, y - 13, 32, 26);
  for (const [dx, color] of [[-6, power], [6, green]]) {
    c.beginPath();
    c.arc(x + dx, y, 11, 0, 2 * Math.PI);
    c.strokeStyle = color; c.lineWidth = 3; c.stroke();
  }
}

function houseIcon(c, x, y) {
  c.beginPath();
  for (const [px, py] of [[-15, 18], [-15, -4], [-20, -4], [0, -22], [20, -4], [15, -4], [15, 18]]) c.lineTo(x + px, y + py);
  c.closePath();
  c.fillStyle = '#f3ead9'; c.fill();
  c.strokeStyle = ink; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#f2c14e'; c.fillRect(x - 10, y - 1, 8, 8);
  c.fillStyle = '#7a4a1f'; c.fillRect(x + 3, y + 2, 8, 16);
}

/** De lijn zelf: elektronen trillen met een uitwijking evenredig met de stroom, de gloed volgt het warmteverlies. */
export const swing = current => current * 0.025;       // beeldpunten per ampère, sterk vergroot
export const heatWaves = loss => Math.min(9, Math.round(3 * Math.sqrt(loss)));
export const heatGlow = loss => Math.min(0.8, loss / 9);

function transportLine(c, x0, x1, y, r, phase) {
  line(c, [[x0, y], [x1, y]], `rgba(214, 45, 32, ${heatGlow(r.loss)})`, 13);
  line(c, [[x0, y], [x1, y]], ink, 5);
  c.save();
  c.beginPath(); c.rect(x0, y - 8, x1 - x0, 16); c.clip();
  const shift = swing(r.current) * Math.sin(2 * Math.PI * phase);
  for (let x = x0 - 45; x <= x1 + 45; x += 15) {
    c.beginPath(); c.arc(x + shift, y, 3.6, 0, 2 * Math.PI);
    c.fillStyle = '#5b9bff'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1; c.stroke();
  }
  c.restore();
  const n = heatWaves(r.loss);
  for (let i = 0; i < n; i++) {
    const x = x0 + (i + 0.5) * (x1 - x0) / n, rise = (phase + i * 0.37) % 1;
    c.globalAlpha = Math.sin(Math.PI * rise);
    line(c, Array.from({ length: 9 }, (_, k) => [x + 3 * Math.sin(k * 1.4), y - 9 - 18 * rise - 2 * k]), '#d62d20', 2.2);
    c.globalAlpha = 1;
  }
}

function transportScene(c, a, r, phase) {
  const y = 87;
  flow(c, [73, y], [99, y], phase, r.supply);
  flow(c, [324, y], [377, y], phase, a.power);
  flow(c, [421, y], [458, y], phase, a.power);
  for (const x of [165, 245]) {
    line(c, [[x - 19, 126], [x, 56], [x + 19, 126]], ink);
    line(c, [[x - 14, 76], [x + 14, 76], [x - 18, 93], [x + 18, 93]], ink);
    line(c, [[x - 13, 108], [x + 13, 108], [x - 19, 126], [x + 19, 126]], ink);
  }
  transportLine(c, 130, 286, y, r, phase);
  plantIcon(c, 50, y);
  transformerIcon(c, 114, y);
  transformerIcon(c, 302, y);
  transformerIcon(c, 399, y);
  houseIcon(c, 478, y);
  for (const [x, label, value] of [
    [53, 'Centrale', `${number(r.supply, 1)} MW`],
    [302, 'Onderstation', '10 kV'],
    [399, 'Distributie', '400 / 230 V'],
    [482, 'Woningen', '230 V'],
  ]) {
    text(c, label, x, 148, { size: 14 });
    text(c, value, x, 166, { size: 14 });
  }
  text(c, `Hoogspanning · ${a.voltage} kV · ${number(r.current, 0)} A`, 208, 24);
  text(c, `Warmte in de kabel · ${number(r.loss, 2)} MW`, 225, 195, { color: power });
}

function resistor(c, from, to, label) {
  const x = (from[0] + to[0]) / 2;
  const y = (from[1] + to[1]) / 2;
  line(c, [from, to]);
  box(c, x - 23, y - 12, 46, 24, '#fff', ink);
  text(c, label, x, y + 6, { size: 15 });
}

/** Stand van de magneet (graden) waarbij spoel L1 op dit tijdstip de spanning uit phaseInstant geeft. */
export const rotorAngle = ms => 360 * ms / 20;

function generator(c, ms, x, y) {
  c.beginPath(); c.arc(x, y, 62, 0, 2 * Math.PI);
  c.strokeStyle = '#a6b5cc'; c.lineWidth = 14; c.stroke();
  for (let i = 0; i < 3; i++) {                         // drie spoelen, 120 graden uit elkaar
    c.save();
    c.translate(x, y); c.rotate(i * 2 * Math.PI / 3);
    c.fillStyle = '#fff'; c.fillRect(-17, -72, 34, 24);
    for (let k = 0; k < 5; k++) line(c, [[-14 + 7 * k, -72], [-14 + 7 * k, -48]], series[i], 4);
    c.restore();
  }
  c.save();
  c.translate(x, y); c.rotate(rotorAngle(ms) * Math.PI / 180);
  c.fillStyle = '#c62828'; c.fillRect(-11, -39, 22, 39);
  c.fillStyle = '#1f5fbf'; c.fillRect(-11, 0, 22, 39);
  c.strokeStyle = ink; c.lineWidth = 1.5; c.strokeRect(-11, -39, 22, 78);
  c.restore();
  const a = rotorAngle(ms) * Math.PI / 180;
  text(c, 'N', x + 27 * Math.sin(a), y - 27 * Math.cos(a) + 5, { color: '#fff', size: 14 });
  text(c, 'Z', x - 27 * Math.sin(a), y + 27 * Math.cos(a) + 5, { color: '#fff', size: 14 });
}

/** Momentane stroom per tak, van het eerste naar het tweede punt van die tak. */
export function branchCurrents(a) {
  const u = phaseInstant(a.time, a.voltage);
  return u.map((v, i) => (a.connection === 'ster' ? v : v - u[(i + 1) % 3]) / a.resistance);
}

function phaseScene(c, a) {
  const star = a.connection === 'ster';
  const values = phaseInstant(a.time, a.voltage);
  const pins = [[395, 42], [310, 150], [480, 150]];
  const middle = [395, 112];
  const ends = star ? [middle, middle, middle] : [pins[1], pins[2], pins[0]];
  line(c, [[100, 32], [100, 14], [395, 14], pins[0]], series[0], 2.5);
  line(c, [[162, 140], pins[1]], series[1], 2.5);
  line(c, [[44, 144], [26, 156], [26, 200], [480, 200], pins[2]], series[2], 2.5);
  generator(c, a.time, 100, 104);
  pins.forEach((point, i) => resistor(c, point, ends[i], `R${i + 1}`));
  const peak = a.voltage * Math.SQRT2 / (star ? Math.sqrt(3) : 1) / a.resistance;
  branchCurrents(a).forEach((amps, i) => {
    const share = amps / peak;
    if (Math.abs(share) < 0.04) return;
    const [p, q] = [pins[i], ends[i]], dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy);
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    let [nx, ny] = [-dy / d, dx / d];
    if (star ? i === 0 && nx < 0 : (mx - 395) * nx + (my - 114) * ny < 0 !== (i === 1)) [nx, ny] = [-nx, -ny];
    if (star && i > 0 && ny < 0) [nx, ny] = [-nx, -ny];
    const half = 20 * share, gap = star ? [30, 27, 27][i] : [31, 22, 31][i], ox = mx + nx * gap, oy = my + ny * gap;
    vector(c, [ox - dx / d * half, oy - dy / d * half], [ox + dx / d * half, oy + dy / d * half], ink);
  });
  if (star) text(c, 'Sterpunt', 405, 107, { size: 14, align: 'left' });
  pins.forEach(([x, y], i) => {
    c.beginPath();
    c.arc(x, y, 6, 0, 2 * Math.PI);
    c.fillStyle = series[i];
    c.fill();
  });
  const label = i => `L${i + 1} · ${number(values[i], 0)} V`;
  text(c, label(0), 408, 40, { color: series[0], size: 15, align: 'left' });
  text(c, label(1), 310, 178, { color: series[1], size: 15 });
  text(c, label(2), 470, 178, { color: series[2], size: 15, align: 'right' });
}

function chargeScene(c, a, r, phase) {
  box(c, 38, 41, 106, 125, pale, ink);
  text(c, 'Aansluiting', 91, 61);
  for (let i = 0; i < 3; i++) {
    text(c, `L${i + 1}`, 59, 87 + i * 31, { size: 15 });
    text(c, `${i < a.phases ? number(r.lineCurrent, 1) : 0} A`, 102, 87 + i * 31, { size: 15 });
  }
  flow(c, [144, 104], [216, 104], phase, r.total);
  box(c, 216, 69, 97, 70, '#fff', ink);
  text(c, 'Verdeler', 264, 96);
  text(c, `${number(r.total, 1)} kW`, 264, 120);
  for (let i = 0; i < a.cars; i++) {
    const y = a.cars === 1 ? 104 : 23 + i * 162 / (a.cars - 1);
    flow(c, [313, 104], [432, y], phase, r.perCar);
    box(c, 432, y - 11, 51, 22, pale, ink);
    text(c, `EV ${i + 1}`, 457, y + 5, { size: 14 });
  }
}

/** Stand van de frequentiemeter (−1 tot 1): tekort laat de generatoren trager draaien, overschot sneller. */
export const dial = s => Math.abs(s.residual) < 1e-8 ? 0 : -Math.sign(s.residual) * Math.min(1, 0.25 + 2.5 * Math.abs(s.residual) / s.load);

function frequencyDial(c, s, phase, x, y) {
  const at = (share, radius) => [x + radius * Math.sin(share * 1.15), y - radius * Math.cos(share * 1.15)];
  const stand = dial(s);
  c.beginPath(); c.moveTo(x - 47, y); c.arc(x, y, 47, Math.PI, 2 * Math.PI); c.closePath();
  c.fillStyle = '#fff'; c.fill(); c.strokeStyle = ink; c.lineWidth = 2; c.stroke();
  for (const share of [-1, -0.5, 0, 0.5, 1]) line(c, [at(share, 39), at(share, 46)], share ? '#8a9ab2' : green, share ? 2 : 5);
  line(c, [[x, y], at(stand + (stand ? 0.05 * Math.sin(4 * Math.PI * phase) : 0), 37)], stand ? '#b3261e' : green, 3.5);
  c.beginPath(); c.arc(x, y, 5, 0, 2 * Math.PI); c.fillStyle = ink; c.fill();
  text(c, stand < 0 ? 'lager dan 50 Hz' : stand > 0 ? 'hoger dan 50 Hz' : '50 Hz', x, y + 17, { size: 14, color: stand ? '#b3261e' : green });
}

function balanceScene(c, s, phase) {
  flow(c, [147, 56], [260, 72], phase, s.production);
  flow(c, [260, 72], [374, 56], phase, s.load);
  flow(c, [147, 158], [260, 72], phase, s.storage.power);
  flow(c, [374, 158], [260, 72], phase, s.transfer);
  terminal(c, 80, 56, 'Productie', `${number(s.production, 1)} MW`);
  terminal(c, 440, 56, 'Vraag', `${number(s.load, 1)} MW`);
  terminal(c, 80, 158, 'Opslag', `${number(s.storage.stored, 1)} MWh`);
  terminal(c, 440, 158, 'Buurregio', `${number(Math.abs(s.transfer), 1)} MW ${s.transfer >= 0 ? 'in' : 'uit'}`);
  frequencyDial(c, s, phase, 260, 184);
  terminal(c, 260, 72, 'Regionet', `${number(Math.abs(s.residual), 1)} MW ${s.residual > 0 ? 'tekort' : s.residual < 0 ? 'over' : 'rest'}`, 124);
}

function districtScene(c, a, s, phase) {
  const nodes = [
    [64, 'Net', s.grid], [194, 'Zon', s.sun], [324, 'Opslag', s.storage.power],
    [64, 'Woningen', -s.housePower], [194, 'Pompen', -s.heat], [324, 'Auto’s', -s.carPower],
  ];
  line(c, [[64, 106], [438, 106]], ink, 5);
  nodes.forEach(([x, label, p], i) => {
    const y = i < 3 ? 32 : 173;
    flow(c, [x, y], [x, 106], phase, p);
    terminal(c, x, y, label, `${number(Math.abs(p), 0)} kW`, 110);
  });
  box(c, 395, 62, 114, 88, pale, ink);
  text(c, 'Kabeldoorsnede', 452, 79, { size: 12 });
  c.beginPath();
  c.arc(423, 109, 22, 0, 2 * Math.PI);
  c.fillStyle = ink;
  c.fill();
  for (const [x, y] of [[416, 102], [430, 102], [416, 116], [430, 116]]) {
    c.beginPath();
    c.arc(x, y, 5, 0, 2 * Math.PI);
    c.fillStyle = '#f7d8b8';
    c.fill();
  }
  text(c, `${number(s.current, 0)} A`, 474, 111, { size: 15, color: s.current - a.limit > 1e-8 ? '#b3261e' : ink });
  text(c, `grens ${a.limit} A`, 452, 141, { size: 13 });
}

function vector(c, from, to, color) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const tip = sign => [to[0] - 8 * Math.cos(angle + sign * .55), to[1] - 8 * Math.sin(angle + sign * .55)];
  line(c, [from, to], color, 3);
  line(c, [tip(1), to, tip(-1)], color, 3);
}

function phaseLoadScene(c, a, r) {
  const origin = [90, 101];
  const turn = a.time / 20 * 2 * Math.PI;
  const point = (angle, radius) => [origin[0] + radius * Math.cos(angle), origin[1] - radius * Math.sin(angle)];
  line(c, [[24, 101], [156, 101]], grid, 1);
  line(c, [[90, 41], [90, 161]], grid, 1);
  c.beginPath();
  c.arc(...origin, 51, 0, 2 * Math.PI);
  c.strokeStyle = grid;
  c.stroke();
  vector(c, origin, point(turn, 51), power);
  vector(c, origin, point(turn - r.lag, 40), blue);
  text(c, 'Fasoren', 90, 26);
  text(c, `φ = ${number(r.lag * 180 / Math.PI)}°`, 90, 190);
  text(c, `+ ${number(Math.SQRT2 * r.voltage)} V`, 230, 41, { color: power });
  text(c, `+ ${number(Math.SQRT2 * r.current)} A`, 460, 41, { color: blue });
  text(c, `− ${number(Math.SQRT2 * r.voltage)} V`, 230, 178, { color: power });
  text(c, `− ${number(Math.SQRT2 * r.current)} A`, 460, 178, { color: blue });
  text(c, '0', 196, 108);
  line(c, [[209, 102], [490, 102]], grid, 1);
  const x = t => 209 + 281 * t;
  const sample = Array.from({ length: 101 }, (_, index) => phaseSample(r, index / 100));
  const voltage = sample.map(({ u }, index) => [x(index / 100), 102 - u / (r.voltage * Math.SQRT2) * 55]);
  const current = sample.map(({ i }, index) => [x(index / 100), 102 - i / (r.current * Math.SQRT2) * 55]);
  line(c, voltage, power, 3);
  line(c, current, blue, 2, [6, 4]);
  line(c, [[x(a.time / 20), 45], [x(a.time / 20), 160]], ink, 1.5, [3, 4]);
  text(c, '0 ms', x(0), 198);
  text(c, '20 ms', x(1), 198);
}

function feedArrow(c, x, y, amps, down = false) {
  if (Math.abs(amps) < 0.02) return;
  const shift = Math.sign(amps) * 8;
  vector(c, down ? [x, y - shift] : [x - shift, y], down ? [x, y + shift] : [x + shift, y], blue);
}

function factorScene(c, a, r, phase) {
  const sample = powerSample(r, phase);
  const upper = 58, lower = 158;
  line(c, [[38, 90], [38, upper], [260, upper], [260, 85]]);
  line(c, [[38, 128], [38, lower], [260, lower], [260, 131]]);
  c.beginPath();
  c.arc(38, 109, 19, 0, 2 * Math.PI);
  c.strokeStyle = ink;
  c.lineWidth = 2;
  c.stroke();
  text(c, '~', 38, 115);
  text(c, '230 V', 38, 190);
  text(c, 'Inductieve last', 236, 27);
  const coil = Array.from({ length: 5 }, (_, i) => [[260, 85 + 9 * i], [248, 89.5 + 9 * i], [260, 94 + 9 * i]]).flat();
  line(c, coil, power, 3);
  feedArrow(c, 81, upper, sample.line);
  feedArrow(c, 81, lower, -sample.line);
  feedArrow(c, 260, 141, sample.load, true);
  if (a.capacitor > 0) {
    line(c, [[154, upper], [154, 101]]);
    line(c, [[154, 117], [154, lower]]);
    line(c, [[133, 101], [175, 101]], ink, 4);
    line(c, [[133, 117], [175, 117]], ink, 4);
    for (const y of [upper, lower]) {
      c.beginPath();
      c.arc(154, y, 4, 0, 2 * Math.PI);
      c.fillStyle = ink;
      c.fill();
    }
    if (Math.abs(sample.u) > 10) {
      text(c, sample.u > 0 ? '+' : '−', 187, 105, { color: flux });
      text(c, sample.u > 0 ? '−' : '+', 187, 123, { color: flux });
      for (const x of [141, 154, 167]) {
        line(c, [[x, 105], [x, 113]], flux, 1, [2, 2]);
      }
    }
    feedArrow(c, 154, 80, sample.cap, true);
  }
  text(c, a.capacitor > 0 ? `${a.capacitor} µF` : 'Bank los', 154, 190);
  text(c, 'Vermogensdriehoek', 412, 22);
  const scale = 66 / Math.max(r.p, Math.abs(r.q), 1000);
  const origin = [351, 107], corner = [351 + r.p * scale, 107], end = [corner[0], 107 - r.q * scale];
  vector(c, origin, corner, power);
  if (Math.abs(r.q) > 35) vector(c, corner, end, blue);
  line(c, [origin, end], green, 2.5, [4, 4]);
  text(c, 'P', 380, 125, { color: power });
  text(c, r.q < 0 ? 'Q −' : r.q > 0 ? 'Q +' : 'Q = 0', end[0] + 20, end[1] + 5, { color: blue, size: 15 });
  text(c, `S = ${number(r.s / 1000)} kVA`, 414, 192, { color: green, size: 15 });
}

function spectrumScene(c, a, r, phase) {
  const [ground] = r.coefficients;
  const floor = 157;
  line(c, [[42, floor], [485, floor]], ink, 2);
  text(c, 'Spectrum · effectieve stroom (A)', 260, 26);
  r.coefficients.forEach((value, i) => {
    const x = 89 + i * 112;
    const amps = Math.abs(value);
    const height = 87 * amps / ground;
    c.fillStyle = i === 0 ? power : blue;
    c.fillRect(x - 15, floor - height, 30, height);
    text(c, number(amps), x, floor - height - 8, { size: 15 });
    text(c, `${(1 + i * 2) * a.frequency} Hz`, x, 178, { size: 15 });
  });
  const point = r.sample(phase);
  text(c, `i op cursor: ${number(point)} A`, 260, 201, { size: 15 });
}

export function paintScene(canvas, id, a, r, phase) {
  const c = surface(canvas, sceneHeight);
  switch (id) {
    case 'transformator': transformerScene(c, a, r, phase); break;
    case 'transport': transportScene(c, a, r, phase); break;
    case 'driefasen': phaseScene(c, a); break;
    case 'faseverschil': phaseLoadScene(c, a, r); break;
    case 'arbeidsfactor': factorScene(c, a, r, phase); break;
    case 'harmonischen': spectrumScene(c, a, r, phase); break;
    case 'laadpalen': chargeScene(c, a, r, phase); break;
    case 'netbalancering': balanceScene(c, r[a.time], phase); break;
    case 'netcongestie': districtScene(c, a, r.samples[a.time], phase); break;
  }
}

export function graphData(id, a, r) {
  switch (id) {
    case 'transformator': return {
      title: 'Magnetische flux', unit: 'mWb', axis: 'ms',
      x: [0, 5, 10, 15, 20], domain: 20,
      lines: [['Flux', Array.from({ length: 81 }, (_, i) => -1000 * r.flux * Math.cos(i * Math.PI / 40))]],
    };
    case 'transport': return {
      title: 'Lijnverlies bij gelijke afname', unit: 'MW', axis: 'kV',
      x: [110, 150, 220, 380], start: 110, domain: 380, cursor: a.voltage,
      lines: [['Warmteverlies', Array.from({ length: 55 }, (_, i) => transport({ ...a, voltage: 110 + 5 * i }).loss)]],
    };
    case 'driefasen': {
      const values = Array.from({ length: 81 }, (_, i) => phaseInstant(i / 4, a.voltage));
      return {
        title: 'Spanning ten opzichte van nul', unit: 'V', axis: 'ms',
        x: [0, 5, 10, 15, 20], domain: 20, cursor: a.time,
        lines: values[0].map((_, i) => [`L${i + 1}`, values.map(v => v[i])]),
      };
    }
    case 'faseverschil': return {
      title: 'Momentaan vermogen', unit: 'W', axis: 'ms',
      x: [0, 5, 10, 15, 20], domain: 20, cursor: a.time,
      lines: [['p = u × i', Array.from({ length: 201 }, (_, index) => phaseSample(r, index / 200).p)]],
    };
    case 'arbeidsfactor': return {
      title: 'Netstroom en capaciteit', unit: 'A effectief', axis: 'µF',
      x: [0, 90, 180, 270, 360], domain: 360, cursor: a.capacitor,
      lines: [['Netstroom', Array.from({ length: 73 }, (_, index) => powerFactor({ ...a, capacitor: 5 * index }).i)]],
    };
    case 'harmonischen': {
      const period = 1000 / a.frequency;
      return {
        title: 'Stroom in één periode', unit: 'A', axis: 'ms',
        x: [0, period / 4, period / 2, 3 * period / 4, period], domain: period,
        labels: [0, period / 4, period / 2, 3 * period / 4, period].map(value => number(value, 2)),
        lines: [
          ['Samengestelde stroom', Array.from({ length: 401 }, (_, index) => r.sample(index / 400))],
          ['Grondgolf', Array.from({ length: 401 }, (_, index) => Math.SQRT2 * r.coefficients[0] * Math.sin(Math.PI * index / 200))],
        ],
      };
    }
    case 'laadpalen': {
      const loads = Array.from({ length: 6 }, (_, i) => charging({ ...a, cars: i + 1 }));
      return {
        title: 'Laadvermogen per auto', unit: 'kW', axis: 'auto’s',
        x: [1, 2, 3, 4, 5, 6], start: 1, domain: 6, cursor: a.cars,
        lines: [['Beschikbaar', loads.map(x => x.perCar)], ['Gevraagd', loads.map(x => x.requested)]],
      };
    }
    case 'netbalancering': return {
      title: 'Vermogen per kwartier', unit: 'MW', axis: 'uur',
      x: [0, 6, 12, 18, 24], domain: 24, cursor: a.time / 4, day: true,
      lines: [
        ['Productie', r.map(s => s.production)], ['Vraag', r.map(s => s.load)],
        ['Restverschil', r.map(s => s.residual)], ['Opslag levert', r.map(s => s.storage.power)],
        ['Import (+) / export (−)', r.map(s => s.transfer)],
      ],
    };
    case 'netcongestie': return {
      title: 'Wijkvermogen per kwartier', unit: 'kW', axis: 'uur',
      x: [0, 6, 12, 18, 24], labels: ['12', '18', '00', '06', '12'], domain: 24, cursor: a.time / 4, day: true,
      lines: [
        ['Kabel netto', r.samples.map(s => s.grid)], ['Auto’s', r.samples.map(s => s.carPower)],
        ['Kabelgrens (+/−)', r.samples.map(() => r.powerLimit)], ['', r.samples.map(() => -r.powerLimit), 2],
        ['Opslag levert', r.samples.map(s => s.storage.power), 3],
      ],
    };
  }
}

export function paintGraph(canvas, graph, cursor = graph.cursor) {
  const c = surface(canvas, graphHeight);
  const { lines, start = 0, domain } = graph;
  const all = lines.flatMap(([, values]) => values);
  const min = Math.min(0, ...all);
  const max = Math.max(0, ...all);
  const span = max - min || 1;
  const rawStep = span / 3;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step = ([1, 2, 2.5, 5, 10].find(v => v >= rawStep / magnitude) ?? 10) * magnitude;
  const bottom = Math.floor(min / step) * step;
  const top = Math.ceil(max / step) * step || step;
  const x = value => 59 + (value - start) * 420 / (domain - start);
  const y = value => 130 - (value - bottom) * 108 / (top - bottom);
  text(c, graph.unit, 14, 14, { align: 'left', size: 13 });
  for (let v = bottom; v <= top + step * 0.001; v += step) {
    line(c, [[x(start), y(v)], [x(domain), y(v)]], Math.abs(v) < 1e-8 ? '#8a9ab2' : grid, 1);
    text(c, number(v, 2), 50, y(v) + 4, { align: 'right', size: 14 });
  }
  graph.x.forEach((value, i) => {
    line(c, [[x(value), 22], [x(value), 130]], grid, 1);
    text(c, graph.labels?.[i] ?? value, x(value), 149, { size: 14 });
  });
  text(c, graph.axis, 510, 166, { align: 'right', size: 13 });
  lines.forEach(([, values, color = null], i) => {
    const ix = color ?? i;
    const points = values.flatMap((value, j) => {
      const interval = (domain - start) / (graph.day ? DAY_STEPS : values.length - 1);
      const left = x(start + interval * j);
      return graph.day ? [[left, y(value)], [x(start + interval * (j + 1)), y(value)]] : [[left, y(value)]];
    });
    line(c, points, series[ix], 2.5, dashes[ix]);
  });
  if (cursor !== undefined) line(c, [[x(cursor), 18], [x(cursor), 133]], ink, 1.5, [3, 3]);
}

export function graphLegend(graph) {
  return graph.lines.flatMap(([label, , color], i) => {
    const ix = color ?? i;
    return label ? [{ label, color: series[ix], style: ix === 0 ? 'solid' : ix === 2 || ix === 4 ? 'dotted' : 'dashed' }] : [];
  });
}
