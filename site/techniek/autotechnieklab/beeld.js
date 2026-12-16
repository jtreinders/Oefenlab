import { clamp } from './model.js';

const ink = '#243347';
const blue = '#165983';
const orange = '#b13b12';
const green = '#166c52';
const slate = '#dce6ee';
const steel = '#9eb6c7';
const cream = '#fff0d6';
const red = '#aa251e';
const surface = {
  "metal": [
    "#273543",
    "#eef4f7",
    "#647888",
    "#d8e2e8",
    "#394c59"
  ],
  "cast": [
    "#20313d",
    "#8b9eaa",
    "#4a606f",
    "#263a49"
  ],
  "silver": [
    "#7a8a95",
    "#fbfcfd",
    "#bcc9d0",
    "#647683"
  ],
  "pad": [
    "#483322",
    "#c9a477",
    "#91633f",
    "#503827"
  ],
  "rubber": [
    "#101720",
    "#64717c",
    "#282f36",
    "#131b23"
  ],
  "paint": [
    "#742d1c",
    "#ed895f",
    "#b44425",
    "#942e1d"
  ],
  "blue": [
    "#264c6d",
    "#82acbc",
    "#2e6083",
    "#143b5a"
  ],
  "ground": [
    "#75848f",
    "#cdd6dc",
    "#94a4ae"
  ]
};
const material = name => 'url(#auto-visual-' + name + ')';
const gradients = '<defs>' + Object.entries(surface).map(([name, stops]) =>
  '<linearGradient id="auto-visual-' + name + '" x1="13%" y1="0%" x2="82%" y2="100%">' +
  stops.map((color, i) => '<stop offset="' + (i / (stops.length - 1)) + '" stop-color="' + color + '"/>').join('') +
  '</linearGradient>').join('') + '</defs>';
const f = n => Number(n.toFixed(2));
const line = (x1, y1, x2, y2, color = ink, width = 3, extra = '') =>
  `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
const poly = (d, fill = 'none', stroke = ink, width = 2.5) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const circle = (x, y, r, fill = slate, color = ink, width = 2.5) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="${width}"/>`;
const box = (x, y, w, h, fill = slate, r = 4) =>
  `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${ink}" stroke-width="2.3"/>`;
const label = (x, y, value, color = ink, anchor = 'start', size = 17) =>
  `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" font-size="${size}">${value}</text>`;
// In Oefenen (Wijs aan) worden de bijschriften onzichtbare labels in de vorm van label() uit machines/beeld.js.
// De oefenmotor maakt er genummerde punten van; zo verklapt de tekening het antwoord niet.
let alsPunten = false;
let zonderStatus = false; // in Oefenen: het beeld verklapt niet welk wiel blokkeert
const verborgen = (text, x, y) => `<g class="machine-label"><path d="M${f(x)} ${f(y)} L${f(x)} ${f(y)}" stroke="none"/><circle r="0"/><text visibility="hidden">${text}</text></g>`;
// Een punt dat alleen in Oefenen bestaat (geen zichtbaar bijschrift in Vrij proberen).
const punt = (text, x, y) => alsPunten ? verborgen(text, x, y) : '';
function callout(x, y, text, toX, toY, color = ink) {
  if (alsPunten) return verborgen(text, toX, toY);
  const edge = clamp(toX, x, x + text.length * 7.5);
  const fromY = toY < y - 10 ? y - 18 : y + 5;
  return line(edge, fromY, toX, toY, color, 1.4) + circle(toX, toY, 2.5, color, color, 0) + label(x, y, text, color);
}
const rotate = (angle, x, y, parts) => `<g transform="rotate(${f(angle)} ${f(x)} ${f(y)})">${parts}</g>`;
const arrow = (x, y, dx, dy, color, dashed = false) => {
  const endX = x + dx;
  const endY = y + dy;
  const a = Math.atan2(dy, dx);
  return line(x, y, endX, endY, color, 3, dashed ? 'stroke-dasharray="6 4"' : '') +
    poly(`M ${f(endX - 10 * Math.cos(a - 0.55))} ${f(endY - 10 * Math.sin(a - 0.55))} L ${f(endX)} ${f(endY)} L ${f(endX - 10 * Math.cos(a + 0.55))} ${f(endY - 10 * Math.sin(a + 0.55))}`, 'none', color, 3);
};

function coil(x, y, end, size = 10) {
  const length = end - y;
  const turns = 8;
  const path = Array.from({ length: 65 }, (_, i) => {
    const t = i / 64;
    const dx = Math.sin(t * turns * Math.PI * 2) * size * Math.min(1, t * 9, (1 - t) * 9);
    return (i ? 'L' : 'M') + f(x + dx) + ' ' + f(y + t * length);
  }).join(' ');
  return poly(path, 'none', '#18392e', 6) + poly(path, 'none', '#48a98a', 3.2);
}

function rotor(x, y, r, angle, drum = false) {
  const bolt = (xx, yy) => poly(Array.from({ length: 6 }, (_, j) => {
    const a = j * Math.PI / 3;
    return (j ? 'L' : 'M') + f(xx + 4.7 * Math.cos(a)) + ' ' + f(yy + 4.7 * Math.sin(a));
  }).join(' ') + ' Z', material('metal'), ink, 1.4);
  return circle(x, y, r, drum ? material('cast') : material('metal'), ink, drum ? 5 : 2) +
    circle(x, y, r - 6, drum ? material('silver') : 'none', '#eef3f6', 1.5) +
    (drum ? circle(x, y, r - 13, material('cast'), '#52687a', 1.4) :
      [0.50, 0.67, 0.74, 0.81, 0.93].map(k => circle(x, y, r * k, 'none', '#627684', 0.7)).join('')) +
    rotate(angle * 180 / Math.PI, x, y, [
      ...Array.from({ length: 12 }, (_, i) => {
        const a = i * Math.PI / 6;
        return drum
          ? rotate(i * 30, x, y, box(x - 2.4, y - r + 2.5, 4.8, 8, material('silver'), 1))
          : circle(x + (r - 12) * Math.cos(a), y + (r - 12) * Math.sin(a), 3.15, '#405563', '#edf4f6', 0.85);
      }),
      circle(x, y, r * 0.36, material('cast')),
      circle(x, y, r * 0.32, material('silver')),
      ...Array.from({ length: 5 }, (_, i) => bolt(x + r * 0.233 * Math.cos(i * Math.PI * 2 / 5), y + r * 0.233 * Math.sin(i * Math.PI * 2 / 5))),
      circle(x, y, r * 0.115, material('cast'), ink, 1.5),
    ].join(''));
}

function disc(s) {
  const gap = s.bar > 0 ? 1 : 8;
  const outerPad = 345 - gap - 10;
  const innerPad = 366 + gap;
  const fluid = s.bar > 0 ? blue : steel;
  const forceLength = 14 + 17 * clamp(s.pistonForce / 18000, 0, 1);
  return label(160, 30, 'Vooraanzicht', ink, 'middle', 19) +
    label(360, 30, 'Doorsnede klauw', ink, 'middle', 19) +
    rotor(146, 145, 83, s.angle) +
    poly('M197 67 Q231 64 241 88 L242 132 Q228 141 215 136 L210 96 Z', material('paint')) + poly('M205 73 Q224 70 232 84 L239 110', 'none', '#ffd6bd', 2) +
    box(220, 121, 13, 30, material('pad')) +
    box(345, 83, 21, 154, material('metal'), 1) + line(352, 85, 352, 235, '#eaf2f4', 2) + line(359, 85, 359, 235, '#405563', 2) +
    box(282, 176, 63, 23, steel) +
    poly(`M${outerPad - 15} 139 V65 H452 Q470 65 470 85 V158 H422 V98 H${outerPad - 4} V139 Z`, material('paint')) + poly(`M${outerPad - 10} 73 H445 Q459 73 462 91`, 'none', '#f9ba9c', 2.1) +
    box(405, 102, 52, 48, fluid) + box(innerPad + 10, 106, 428 - (innerPad + 10), 40, material('metal')) +
    box(outerPad, 99, 10, 55, material('pad'), 1) + box(innerPad, 99, 10, 55, material('pad'), 1) +
    poly('M457 119 H502 V73 H524', 'none', fluid, 7) +
    (s.bar > 0 ? arrow(outerPad - 5 - forceLength, 165, forceLength, 0, orange) +
      arrow(innerPad + 16 + forceLength, 165, -forceLength, 0, orange) : '') +
    (s.omega > 0.1 ? arrow(85, 67, 25, -14, blue) : '') +
    callout(22, 256, 'Remschijf', 108, 217) +
    callout(245, 58, 'Remklauw', 326, 77) +
    (alsPunten ? verborgen('Remleiding', 512, 73) : label(535, 61, 'Remleiding', blue, 'end', 16)) +
    callout(391, 231, 'Zuiger', 400, 139) +
    callout(388, 267, 'Remblokken', innerPad + 5, 151, orange);
}

function drum(s) {
  const spread = s.bar > 0 ? 6 : 0;
  return rotor(278, 144, 105, s.angle, true) +
    rotate(-spread, 228, 223, poly('M227 223 C180 198 174 124 220 77 L230 86 C192 127 194 188 232 211 Z', material('metal')) +
      poly('M217 85 C178 120 175 184 213 213', 'none', material('pad'), 10)) +
    rotate(spread, 328, 223, poly('M329 223 C376 198 382 124 336 77 L326 86 C364 127 362 188 324 211 Z', material('metal')) +
      poly('M339 85 C378 120 381 184 343 213', 'none', material('pad'), 10)) +
    box(242 - spread, 77, 72 + 2 * spread, 27, s.bar > 0 ? blue : material('cast')) +
    box(229 - spread, 81, 25, 19, steel) + box(302 + spread, 81, 25, 19, steel) +
    rotate(-90, 275, 119, coil(275, 68 - spread, 169 + spread, 7)) +
    circle(228, 223, 8, slate) + circle(328, 223, 8, slate) +
    (s.bar > 0 ? arrow(222, 90, -25, 0, orange) + arrow(334, 90, 25, 0, orange) : '') +
    (s.omega > 0.1 ? arrow(266, 24, 43, 3, blue) : '') +
    callout(12, 72, 'Trommel', 201, 74) + callout(370, 59, 'Wielcilinder', 284, 87) +
    callout(10, 239, 'Aflopende schoen', 195, 175) +
    callout(393, 239, 'Oplopende schoen', 360, 175) +
    callout(394, 137, 'Terugtrekveer', 315, 119, green) + label(278, 268, 'Vaste steunpunten', ink, 'middle');
}

function abs(s, scale) {
  const on = s.on;
  // Band met profiel, velg met spaken en het getande sensorwiel (tone wheel) dat met het wiel meedraait.
  const wheel = (x, angle, locked, sensor) => circle(x, 100, 52, material('rubber'), ink, 2) + circle(x, 100, 44, 'none', '#7b8b94', 1) +
    rotate(angle * 180 / Math.PI, x, 100, Array.from({ length: 24 }, (_, i) =>
      rotate(i * 15, x, 100, line(x, 50, x, 56, '#6b7785', 3))).join('')) +
    circle(x, 100, 37, material('silver'), ink, 2.5) +
    rotate(angle * 180 / Math.PI, x, 100, [0, 72, 144, 216, 288].map(a =>
      rotate(a, x, 100, poly(`M${x - 5} 96 L${x - 4} 66 L${x + 4} 66 L${x + 5} 96 Z`, steel, ink, 1.5))).join('') +
      Array.from({ length: 18 }, (_, i) => rotate(i * 20, x, 100, box(x - 2.5, 74, 5, 6, ink, 0))).join('') +
      circle(x, 100, 21, 'none', ink, 2) + circle(x, 100, 9, steel)) +
    (sensor ? box(x + 15, 69, 12, 15, cream) + poly(`M${x + 27} 74 Q${x + 40} 62 ${x + 56} 65`, 'none', blue, 2) : '') +
    (locked && !zonderStatus ? label(x, 173, 'Wiel geblokkeerd', red, 'middle') : '');
  const rail = (y, state, name, color) => {
    const x = 132 + state.x * 385 / scale;
    return label(12, y + 4, name, color) + line(132, y, 517, y, steel, 2) +
      line(132, y - 5, 132, y + 6, ink, 1) + line(517, y - 5, 517, y + 6, ink, 1) +
      box(x - 12, y - 11, 24, 12, color, 4) + circle(x - 6, y + 3, 3, ink) + circle(x + 6, y + 3, 3, ink);
  };
  return label(103, 26, 'Met ABS', blue, 'middle', 20) + label(459, 26, 'Zonder ABS', orange, 'middle', 20) +
    wheel(103, on.angle, on.slip >= 0.995, true) + wheel(459, s.off.angle, s.off.slip >= 0.995, false) +
    poly('M159 65 H201', 'none', blue, 2) +
    box(200, 53, 166, 91, 'white') +
    label(283, 77, 'ABS-regelaar', ink, 'middle', 19) +
    label(283, 105, 'Ventiel', blue, 'middle') +
    label(283, 130, on.valve, orange, 'middle', 18) +
    poly('M200 119 H172 V134 H146', 'none', on.bar > 0 ? blue : steel, 5) +
    (alsPunten ? verborgen('Wielsensor', 124, 76) + verborgen('Sensorwiel met tanden', 103, 77) + verborgen('Band', 103, 151) +
      verborgen('Velg', 140, 100) + verborgen('ABS-regelaar', 283, 60) :
      callout(150, 48, 'Wielsensor', 126, 70, blue)) +
    rail(208, on, 'Met ABS', blue) + rail(250, s.off, 'Zonder ABS', orange) +
    label(132, 280, '0 m', ink, 'start', 15) + label(517, 280, `${scale} m`, ink, 'middle', 15);
}

function car(px, py, s, color, withArrows) {
  const heading = -s.heading * 180 / Math.PI;
  const wheels = [['linksvoor', 11, -9], ['rechtsvoor', 11, 9], ['linksachter', -12, -9], ['rechtsachter', -12, 9]];
  return rotate(heading, px, py, box(px - 21, py - 8, 41, 16, color, 5) +
    box(px - 7, py - 6, 14, 12, slate, 4) + wheels.map(([id, dx, dy]) =>
      rotate(id.endsWith('voor') ? -s.angle * 180 / Math.PI : 0, px + dx, py + dy,
        box(px + dx - 4, py + dy - 2.5, 8, 5, s.wheel === id ? red : ink, 1))).join('') +
    (s.wheel ? circle(px + (s.wheel.endsWith('voor') ? 11 : -12), py + (s.wheel.startsWith('links') ? -9 : 9), 6, 'none', red, 2.5) : '')) +
    (withArrows ? arrow(px, py, 48 * Math.cos(s.heading + s.angle), -48 * Math.sin(s.heading + s.angle), blue, true) +
      arrow(px, py, 35 * Math.cos(s.actualDirection), -35 * Math.sin(s.actualDirection), green) : '');
}

function esp(s, view) {
  const mapX = x => 49 + (x - view.minX) * view.scale;
  const mapY = y => 46 + (view.maxY - y) * view.scale;
  const trail = (frames, x, y, color, width, dashed = false) =>
    `<polyline points="${frames.filter((_, i) => i % 4 === 0 || i === frames.length - 1).map(p =>
      `${f(mapX(x(p)))},${f(mapY(y(p)))}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" ${dashed ? 'stroke-dasharray="6 5"' : ''}/>`;
  return box(4, 4, 552, 244, '#f3f6fb', 8) +
    trail(view.frames, p => p.on.refX, p => p.on.refY, blue, 2, true) +
    trail(view.frames.slice(0, view.index + 1), p => p.off.x, p => p.off.y, orange, 2) +
    trail(view.frames.slice(0, view.index + 1), p => p.on.x, p => p.on.y, green, 3) +
    car(mapX(s.off.x), mapY(s.off.y), s.off, cream, false) +
    car(mapX(s.on.x), mapY(s.on.y), s.on, steel, true) +
    label(12, 271, '— Werkelijk (met ESP)', green) + label(207, 271, '— Zonder ESP', orange) +
    label(345, 271, '– – Gewenst spoor', blue);
}

function steering(s) {
  const shift = s.position * 39;
  const x = 290 + shift;
  const press = s.help > 0 && s.type === 'hydraulisch';
  const power = s.help > 0 && s.type === 'elektrisch';
  const fluid = press ? blue : steel;
  return rotate(s.position * 110, 125, 68, circle(125, 68, 37, 'none', material('rubber'), 9) + circle(125, 68, 34, 'none', '#a8bbc6', 1.3) +
    line(94, 68, 156, 68, ink, 7) + line(125, 68, 125, 102, ink, 7) + circle(125, 68, 10, steel)) +
    poly('M156 86 L204 134', 'none', material('metal'), 8) + circle(179, 110, 6, material('cast')) +
    box(189 + shift, 151, 194, 19, material('metal')) +
    Array.from({ length: 18 }, (_, i) => box(193 + shift + i * 10, 147, 6, 6, material('silver'), 1)).join('') +
    rotate(s.position * 90, 202, 132, circle(202, 132, 15, material('cast')) + Array.from({ length: 12 }, (_, i) => rotate(i * 30, 202, 132, box(200, 115, 4, 5, material('silver'), 1))).join('') + line(193, 128, 211, 136, ink, 4)) +
    line(69, 195, 191 + shift, 162) + line(491, 195, 380 + shift, 162) +
    rotate(s.position * -19, 62, 202, box(48, 167, 28, 70, material('rubber'))) +
    rotate(s.position * -19, 499, 202, box(485, 167, 28, 70, material('rubber'))) +
    (s.type === 'hydraulisch' ?
      box(224, 183, 142, 41, material('cast')) + box(s.position >= 0 ? 225 : x, 184, s.position >= 0 ? x - 225 : 365 - x, 39, fluid) +
      box(x - 4, 183, 8, 41, steel) + line(191 + shift, 201, 398 + shift, 201, ink, 6) +
      poly('M249 225 V251 H397 V225 M343 225 V238 H432 V225', 'none', fluid, 4) +
      box(378, 200, 72, 26, cream) + label(414, 219, 'Klep', ink, 'middle') +
      poly('M432 225 V253 H458 M480 252 H500 V230', 'none', fluid, 3) +
      circle(470, 251, 11, slate) + poly('M464 256 L470 245 L476 256 Z', blue) +
      label(511, 276, 'Pomp', blue, 'end', 16) + label(250, 278, 'Hydraulische cilinder', ink, 'middle') :
      s.type === 'elektrisch' ? box(257, 192, 106, 43, power ? cream : slate) +
        label(310, 219, 'Hulpmotor', ink, 'middle') +
        rotate(s.position * 155, 296, 181, circle(296, 181, 13, steel) + line(288, 185, 304, 177, ink, 3)) +
        box(172, 92, 48, 21, cream) + poly('M220 104 H409 V188 H364', 'none', power ? blue : steel, 3) +
        label(232, 93, 'Koppelsensor', blue) + box(369, 122, 79, 27, power ? cream : slate) + label(408, 141, 'Regelaar', blue, 'middle') :
        label(286, 220, 'Handkracht via stuurkolom', ink, 'middle')) +
    (s.help > 0 ? arrow(292, 133, Math.sign(s.position) * (22 + s.help / 110), 0, orange) : '') +
    callout(21, 27, 'Stuurwiel', 106, 38) + callout(281, 50, 'Tandheugel', 346 + shift, 157) +
    punt('Rondsel', 202, 132) + punt('Spoorstang', 130 + shift / 2, 179) + punt('Wiel', 62, 230);
}

function suspension(s) {
  const bodyY = 76 - clamp(s.body * 510, -70, 50);
  const wheelY = Math.max(bodyY + 68, 207 - clamp(s.wheel * 510, -39, 68));
  const groundY = 241 - clamp(s.road * 510, -43, 50);
  const shaftEnd = wheelY - 23;
  return poly(`M55 246 H101 Q150 246 252 ${groundY} Q297 ${groundY} 328 243 H510 V263 H55 Z`, material('ground')) +
    circle(256, wheelY, 36, material('rubber')) + circle(256, wheelY, 31, 'none', '#758592', 1.4) + circle(256, wheelY, 24, material('silver')) + circle(256, wheelY, 13, material('cast')) +
    line(218, wheelY, 322, wheelY, ink, 5) +
    box(168, bodyY - 26, 194, 45, material('silver')) + line(174, bodyY - 17, 355, bodyY - 17, '#eaf2f4', 2) + label(265, bodyY + 3, 'Carrosserie', ink, 'middle') +
    coil(220, bodyY + 19, wheelY, 13) +
    line(321, bodyY + 19, 321, wheelY, material('metal'), 7) +
    box(312, shaftEnd - 12, 18, 8, material('cast'), 2) +
    box(309, shaftEnd - 6, 24, wheelY - shaftEnd + 6, material('blue'), 4) +
    line(315, shaftEnd - 2, 315, wheelY - 4, '#a3c0cd', 1.7) +
    callout(33, 155, 'Veer', 210, (wheelY + bodyY + 19) / 2, green) +
    callout(381, 159, 'Schokdemper', 322, shaftEnd) +
    callout(394, 230, 'Wegprofiel', 321, 240) +
    punt('Carrosserie', 190, bodyY) + punt('Wiel met band', 256, wheelY + 30) +
    label(49, 281, 'Uitwijking schematisch uitvergroot', ink, 'start', 15);
}

function axle(s) {
  const cx = 280;
  const cy = 178 - s.body * 228;
  const px = v => cx + v * 228;
  const py = v => cy - v * 228;
  const side = (arm, sign) => {
    const { upper, lower, topPivot, lowPivot, camber } = arm;
    const ax = px(sign * (lower.x + 0.065));
    const ay = py(lower.z + 0.083);
    return line(cx + sign * 94, py(topPivot.z), px(sign * topPivot.x), py(topPivot.z), ink, 5) +
      line(px(sign * topPivot.x), py(topPivot.z), px(sign * upper.x), py(upper.z), blue, 7) +
      line(px(sign * lowPivot.x), py(lowPivot.z), px(sign * lower.x), py(lower.z), green, 7) +
      line(px(sign * upper.x), py(upper.z), px(sign * lower.x), py(lower.z), ink, 6) +
      rotate(sign * camber * 180 / Math.PI, ax, ay, box(ax - 14, ay - 38, 28, 76, material('rubber'), 9) + box(ax - 7, ay - 25, 14, 50, material('silver'), 3) + circle(ax, ay, 4, steel, ink, 1.5)) +
      [upper, lower, topPivot, lowPivot].map(p => circle(px(sign * p.x), py(p.z), 5, 'white')).join('');
  };
  const road = (height, x) => box(x, 200 - height * 228, 95, 10, slate, 1);
  return line(25, 205, 535, 205, ink, 3) + road(s.leftRoad, 44) + road(s.rightRoad, 420) +
    rotate(-s.roll * 180 / Math.PI, cx, cy,
      box(168, cy - 83, 224, 23, material('silver')) + box(173, cy - 63, 24, 66, material('cast')) + box(363, cy - 63, 24, 66, material('cast')) +
      side(s.left, -1) + side(s.right, 1) +
      label(280, cy - 65, 'Carrosserie', ink, 'middle') +
      punt('Bovenste draagarm', (px(s.right.topPivot.x) + px(s.right.upper.x)) / 2, (py(s.right.topPivot.z) + py(s.right.upper.z)) / 2) +
      punt('Onderste draagarm', (px(-s.left.lowPivot.x) + px(-s.left.lower.x)) / 2, (py(s.left.lowPivot.z) + py(s.left.lower.z)) / 2) +
      punt('Fusee', (px(s.right.upper.x) + px(s.right.lower.x)) / 2, (py(s.right.upper.z) + py(s.right.lower.z)) / 2) +
      punt('Wiel', px(-(s.left.lower.x + 0.065)), py(s.left.lower.z + 0.083) + 30)) +
    (alsPunten ? '' : label(27, 249, '— Bovenste draagarm', blue) + label(281, 249, '— Onderste draagarm', green) +
    label(27, 276, 'Fusee tussen beide kogelgewrichten', ink));
}

export function draw(id, frame, context) {
  alsPunten = Boolean(context?.punten);
  zonderStatus = Boolean(context?.zonderStatus);
  try { return gradients + tekening(id, frame, context); } finally { alsPunten = zonderStatus = false; }
}

function tekening(id, frame, context) {
  switch (id) {
    case 'schijfrem': return disc(frame);
    case 'trommelrem': return drum(frame);
    case 'abs': return abs(frame, context.distanceScale);
    case 'esp': return esp(frame, context);
    case 'sturen': return steering(frame);
    case 'vering': return suspension(frame);
    case 'ophanging': return axle(frame);
  }
}
