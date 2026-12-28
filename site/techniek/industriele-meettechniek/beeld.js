import { analysis, clamp, encoder, magneticAngle, position, spectrum, tau, trigger, uartLevels, wave, wrap } from './model.js';

const ink = '#193044', steel = '#8da5b3', light = '#e3eef1', blue = '#16758e';
const copper = '#a85428', orange = '#cc652e', teal = '#007466', pale = '#f6fafb';
const W = 640, H = 388;

function drawing(canvas) {
  const c = canvas.getContext('2d');
  c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  c.fillStyle = pale;
  c.fillRect(0, 0, W, H);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const line = (points, color = ink, width = 2, dash = []) => {
    c.beginPath();
    points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
    c.strokeStyle = color;
    c.lineWidth = width;
    c.setLineDash(dash);
    c.stroke();
    c.setLineDash([]);
  };
  const path = (d, color = ink, width = 2, fill) => {
    const p = new Path2D(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke(p);
  };
  const box = (x, y, w, h, fill = light, stroke = ink, radius = 4) => {
    c.beginPath();
    c.roundRect(x, y, w, h, radius);
    c.fillStyle = fill;
    c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
  };
  const circle = (x, y, r, fill, stroke = ink, width = 2) => {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    if (fill) { c.fillStyle = fill; c.fill(); }
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke();
  };
  const text = (value, x, y, align = 'left', size = 17, color = ink, weight = 700) => {
    c.font = `${weight} ${size}px "Atkinson Hyperlegible", sans-serif`;
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(value, x, y);
  };
  const metal = (x, y, h) => {
    const gradient = c.createLinearGradient(x, y, x, y + h);
    ['#f7fafb', '#a8bdc9', '#dae7ed', '#7794a7'].forEach((col, i) => gradient.addColorStop(i / 3, col));
    return gradient;
  };
  const flange = (x, y, h = 70) => {
    box(x - 9, y, 18, h, metal(x, y, h));
    for (const dy of [10, h - 10]) {
      circle(x, y + dy, 3.5, '#567585');
      line([[x - 3, y + dy], [x + 3, y + dy]], light, 1);
    }
  };
  const arrow = (x, y, direction, color = blue, size = 8) => {
    const dx = Math.cos(direction) * size, dy = Math.sin(direction) * size;
    line([[x - dx - dy / 2, y - dy + dx / 2], [x, y], [x - dx + dy / 2, y - dy - dx / 2]], color, 3);
  };
  const callout = (label, x, y, toX, toY) => {
    line([[x, y + 6], [x, (y + toY) / 2], [toX, toY]], '#536c7d', 1.3);
    circle(toX, toY, 2.8, orange, copper, 1);
    text(label, x, y, 'center', 16);
  };
  const spring = (x, y, length, width, n = 9) =>
    line([[x, y], ...Array.from({ length: n }, (_, i) => [
      x + (i % 2 ? width : -width), y + length * (i + 1) / (n + 1)
    ]), [x, y + length]], steel, 3);
  c.beginPath();
  for (let x = 12; x < W; x += 16) for (let y = 12; y < H; y += 16) c.rect(x, y, 1.2, 1.2);
  c.fillStyle = '#dce8ed';
  c.fill();
  return { c, line, path, box, circle, text, metal, flange, arrow, callout, spring };
}

function tank(d, p, x, y, w, h, variant, time) {
  const { c, line, path, text, box, metal, circle, arrow } = d;
  box(x - 10, y + h, w + 20, 12, steel);
  box(x, y, w, h, metal(x, y, h), ink, 16);
  box(x + 11, y + 12, w - 22, h - 24, '#f5fbfc', ink, 6);
  const surface = y + h - 13 - (h - 26) * p.level / 2;
  const water = c.createLinearGradient(x, surface, x, y + h);
  water.addColorStop(0, '#a4e1e9');
  water.addColorStop(1, '#4fa2ba');
  box(x + 12, surface, w - 24, Math.max(0, y + h - 13 - surface), water, null, 0);
  line([[x + 12, surface], [x + w - 12, surface]], blue);
  for (let i = 0; i <= 10; i++) {
    const tickY = y + h - 13 - (h - 26) * i / 10;
    line([[x + 12, tickY], [x + (i % 5 === 0 ? 33 : 23), tickY]], '#35596a', 1.3);
    if (i % 5 === 0) text((i / 5).toFixed(0) + ' m', x + 37, tickY + 4, 'left', 12);
  }
  for (const px of [x + 19, x + w - 19]) {
    circle(px, y + 6, 3, steel);
    circle(px, y + h - 6, 3, steel);
    box(px - 6, y + h + 12, 12, 18, steel);
  }
  const cx = x + w * 0.62;
  if (variant === 'float') {
    line([[cx, y + 8], [cx, y + h - 15]], steel, 6);
    box(cx - 25, clamp(surface - 7, y + 14, y + h - 29), 50, 16, '#efac55', copper, 8);
    box(cx - 16, y - 22, 32, 29, metal(cx, y - 22, 29));
  }
  if (variant === 'hydro') {
    line([[cx, y + h - 24], [cx, y + h + 42], [cx + 45, y + h + 42]], ink, 10);
    line([[cx, y + h - 24], [cx, y + h + 42], [cx + 45, y + h + 42]], blue, 5);
    circle(cx + 61, y + h + 42, 18, light);
    line([[cx + 51, y + h + 42], [cx + 71, y + h + 42]], copper, 2);
  }
  if (variant === 'ultra' || variant === 'radar') {
    box(cx - 15, y - 24, 30, 28, metal(cx, y - 24, 28));
    path(`M${cx - 9} ${y + 3}l-9 14h36l-9 -14z`, ink, 2, steel);
    const start = y + 20;
    if (surface > start) {
      line([[cx - 13, start], [cx - 44, surface], [cx + 44, surface], [cx + 13, start]], blue, 1.5, [5, 5]);
      const phase = wrap(time * 1.3, 2);
      const pulseY = start + (phase < 1 ? phase : 2 - phase) * (surface - start);
      line([[cx - 19, pulseY], [cx + 19, pulseY]], orange, 3);
      if (surface - start > 35) arrow(cx, (start + surface) / 2, Math.PI / 2);
    }
  }
  return surface;
}

function workshop(d, p, time, tag, schematic) {
  const { line, path, box, text, circle, metal, flange, arrow } = d;
  const pipe = [[178, 254], [268, 254], [268, 179], [554, 179], [554, 102], [120, 102], [120, 133]];
  line(pipe, ink, schematic ? 4 : 20);
  if (!schematic) {
    line(pipe, '#8eb8c9', 15);
    line(pipe, '#4b9db6', 8);
    tank(d, p, 37, 132, 150, 152, '', time);
    for (const x of [198, 332, 432, 522]) flange(x, x === 198 ? 231 : 156, 46);
    box(301, 241, 130, 77, metal(301, 241, 77), ink, 13);
    for (let y = 252; y < 316; y += 7) line([[325, y], [407, y]], '#42677a', 2);
    box(397, 264, 63, 23, steel);
    box(250, 324, 218, 10, steel);
  } else {
    box(37, 133, 150, 152, '#fff');
    const y = 283 - p.level * 70;
    line([[41, y], [182, y]], blue, 3);
  }
  circle(268, 254, 44, schematic ? '#fff' : metal(268, 210, 88));
  if (schematic) {
    path('M241 274L269 229L295 274Z', ink, 2, '#cde4e9');
  } else {
    const rotor = time * Math.min(7, p.speed / 300);
    circle(268, 254, 32, '#d7e9ef', blue, 2);
    for (let i = 0; i < 7; i++) {
      const t = rotor * p.direction + i * tau / 7;
      const a = (r, v) => [268 + r * Math.cos(v), 254 + r * Math.sin(v)];
      line([a(8, t), a(21, t + 0.4), a(28, t + 0.65)], blue, 6);
    }
    circle(268, 254, 7, steel);
  }
  path('M447 163L470 179L447 195ZM493 163L470 179L493 195Z', ink, 2.5, '#eab278');
  // De klepplaat gaat omhoog als de klep opent.
  const op = clamp((p.opening ?? p.valve ?? 0) / 100, 0, 1);
  if (!schematic) {
    box(462, 170, 16, 18, op > 0.02 ? '#4b9db6' : steel);
    box(465, 170 - 16 * op, 10, 18, steel);
  }
  line([[470, 172 - 16 * op], [470, 152 - 10 * op]], ink, 4);
  path(`M452 ${152 - 10 * op}Q470 ${128 - 10 * op} 488 ${152 - 10 * op}Z`, ink, 2, '#dae9ef');
  if (!schematic) text(`${Math.round(op * 100)}% open`, 486, 215, 'left', 14);
  if (p.flow > 0) {
    if (schematic) for (const [x, y, dir] of [[216, 254, 0], [304, 179, 0], [527, 179, 0], [515, 102, Math.PI], [208, 102, Math.PI]]) arrow(x, y, dir, ink);
    else {
      // De pijltjes lopen door de leiding; hun snelheid volgt het debiet.
      const stuk = pipe.slice(1).map(([x, y], i) => Math.hypot(x - pipe[i][0], y - pipe[i][1])), som = stuk.reduce((a, b) => a + b);
      for (let i = 0; i < 12; i++) {
        let rest = wrap(time * 26 * p.flow + i * som / 12, som), k = 0;
        while (k < stuk.length - 1 && rest > stuk[k]) rest -= stuk[k++];
        const [a, b] = [pipe[k], pipe[k + 1]], f = rest / stuk[k], x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
        if (Math.hypot(x - 268, y - 254) < 48 || (y < 200 && Math.abs(x - 470) < 27)) continue;
        arrow(x, y, Math.atan2(b[1] - a[1], b[0] - a[0]), '#074b64');
      }
    }
  }
  text('V-101  Tank', 48, 305);
  text(schematic ? 'Pomp' : 'P-101  Pomp', schematic ? 314 : 225, schematic ? 332 : 358);
  if (!schematic) {
    text('M-101  Motor', 367, 353);
    text('Persleiding', 335, 211);
    text('Retourleiding', 253, 83);
    text('Regelklep', 504, 151);
    box(344, 162, 74, 34, metal(344, 162, 34));
    line([[349, 179], [411, 179]], blue, 6);
    circle(381, 178, 8, '#bdebf0');
    // Aftakken voor druk, temperatuur en debiet.
    for (const [x, y, label, active] of [
      [287, 146, 'PT', tag === 'PT-101'], [82, 113, 'TT', tag === 'TT-101'],
      [381, 146, 'FT', tag === 'FT-101'], [157, 113, 'LT', tag === 'LT-101']
    ]) {
      line([[x, y + 9], [x, y + 26]], ink, 2);
      circle(x, y, 18, active ? '#f5c295' : '#f5fbfc');
      text(label, x, y + 5, 'center', 14);
    }
  } else {
    line([[383, 179], [383, 129]], ink, 2);
    line([[383, 129], [383, 73], [467, 73], [470, 137]], '#53697b', 2, [6, 5]);
    line([[287, 179], [287, 127]], ink);
    line([[83, 171], [83, 118]], ink);
    line([[158, 168], [158, 119]], ink);
  }
}

function pressureDrawing(d, id, reading, time) {
  const { line, path, box, circle, text, flange, metal, callout } = d;
  const deflection = clamp((reading ?? 0) / 180, -1, 1);
  if (id === 'mano') {
    const left = 205 + 65 * deflection, right = 205 - 65 * deflection;
    path('M197 96V275Q197 321 242 321H395Q440 321 440 275V96', ink, 33);
    path('M197 96V275Q197 321 242 321H395Q440 321 440 275V96', '#cfe9ed', 27);
    path(`M197 ${left}V275Q197 321 242 321H395Q440 321 440 275V${right}`, blue, 21);
    line([[176, left], [302, left]], blue, 1, [5, 4]);
    line([[338, right], [460, right]], blue, 1, [5, 4]);
    box(306, 119, 28, 173, '#fff');
    for (let i = 0; i <= 16; i++) line([[309, 125 + 10 * i], [i % 4 === 0 ? 328 : 319, 125 + 10 * i]], ink, 1);
    text('H', 197, 78, 'center'); text('L', 440, 78, 'center');
    callout('Meetvloeistof', 123, 350, 217, 313);
    text('Δh', 320, 107, 'center');
    return;
  }
  if (id === 'bourdon') {
    circle(320, 188, 144, metal(320, 44, 288));
    circle(320, 188, 128, '#f6fbfb');
    for (let i = 0; i <= 20; i++) {
      const a = Math.PI * (0.76 + 1.49 * i / 20);
      line([[320 + 109 * Math.cos(a), 188 + 109 * Math.sin(a)], [320 + 121 * Math.cos(a), 188 + 121 * Math.sin(a)]], ink, i % 5 ? 1 : 3);
    }
    path(`M294 322L294 270C226 253 222 162 271 131C327 95 392 132 ${386 + 13 * deflection} ${186 - 9 * deflection}`, copper, 21);
    path(`M294 322L294 270C226 253 222 162 271 131C327 95 392 132 ${386 + 13 * deflection} ${186 - 9 * deflection}`, '#e39d69', 12);
    line([[386 + 13 * deflection, 186 - 9 * deflection], [345, 214], [320, 188]], ink, 4);
    circle(344, 214, 18, steel);
    for (let i = 0; i < 12; i++) {
      const a = i * tau / 12;
      line([[344 + 14 * Math.cos(a), 214 + 14 * Math.sin(a)], [344 + 22 * Math.cos(a), 214 + 22 * Math.sin(a)]], ink, 3);
    }
    const a = Math.PI * (1.3 + deflection * 0.82);
    line([[320, 188], [320 + 104 * Math.cos(a), 188 + 104 * Math.sin(a)]], orange, 5);
    circle(320, 188, 7, ink);
    flange(294, 321, 40);
    callout('Bourdonbuis', 111, 121, 251, 148);
    callout('Hefboom', 511, 165, 377, 192);
    return;
  }
  box(151, 105, 338, 172, metal(151, 105, 172), ink, 52);
  box(177, 129, 286, 124, '#d2edf2', ink, 38);
  box(95, 169, 80, 46, steel);
  box(465, 169, 80, 46, steel);
  flange(112, 149, 85);
  flange(529, 149, 85);
  const dx = deflection * 48;
  path(`M320 122Q${301 + dx * 0.5} 143 ${320 + dx * 0.62} 157Q${347 + dx} 176 ${320 + dx} 192Q${296 + dx} 213 ${320 + dx * 0.62} 228Q341 245 320 257`, copper, 7);
  box(309 + dx, 184, 20, 16, '#efaa62');
  line([[319 + dx, 192], [395, 192], [395, 285], [420, 285]], ink, 2);
  callout('Membraan', 315, 77, 318, 132);
  callout('Omzetter', 448, 324, 409, 285);
  text('H', 137, 251); text('L', 495, 251);
  if (time) d.arrow(258, 192, 0);
}

function thermal(d, id, p, time) {
  const { box, line, path, circle, metal, callout, arrow, text } = d;
  if (id === 'ir') {
    box(66, 126, 234, 133, metal(66, 126, 133), ink, 17);
    box(86, 145, 195, 95, '#fff');
    path('M257 152Q305 194 257 234Q242 192 257 152Z', blue, 3, '#b8e4eb');
    box(138, 175, 27, 38, '#ebac64');
    line([[150, 194], [106, 194], [106, 226]], ink, 3);
    box(491, 97, 67, 197, metal(491, 97, 197));
    box(485, 97, 12, 197, p.temp > 50 ? '#df875c' : '#83b7ca');
    for (const off of [-65, -33, 0, 33, 65]) {
      line([[486, 193 + off], [269, 193 + off / 2], [164, 194]], copper, 2, [7, 5]);
      const u = wrap(time * 0.7 + off * 0.01, 1);
      arrow(478 - 182 * u, 193 + off * (1 - u / 2), Math.PI, copper, 6);
    }
    callout('IR-detector', 139, 91, 150, 176);
    callout('Lens', 267, 300, 267, 221);
    callout('Oppervlak', 501, 327, 491, 276);
    return;
  }
  box(47, 134, 133, 112, metal(47, 134, 112), ink, 12);
  box(64, 150, 95, 80, '#f4fafb');
  for (const y of [169, 210]) circle(117, y, 9, '#e4af71');
  box(155, 151, 379, 81, metal(155, 151, 81), ink, 39);
  box(164, 169, 349, 46, '#fffbf2', ink, 21);
  const isTC = id === 'tc';
  line([[117, 169], [205, 182], [isTC ? 488 : 421, 182]], copper, 4);
  line([[117, 210], [205, 201], [isTC ? 488 : 421, 201]], blue, 4);
  if (isTC) {
    line([[488, 182], [504, 191], [488, 201]], orange, 5);
    circle(504, 191, 6, '#ffcc75', copper);
  } else if (id === 'pt') {
    box(419, 173, 79, 37, '#ece7d9');
    const points = Array.from({ length: 10 }, (_, i) => [426 + i * 6, i % 2 ? 199 : 182]);
    line([[421, 182], ...points, [488, 201], [421, 201]], copper, 2.6);
  } else {
    circle(464, 191, 16, '#c35b3d');
    line([[421, 182], [450, 185]], copper, 3);
    line([[421, 201], [450, 197]], blue, 3);
  }
  box(541, 126, 55, 134, '#a7dce5', blue, 6);
  for (let i = 0; i < 4; i++) arrow(572 - 11 * Math.sin(time * 2 + i), 151 + i * 25, Math.PI);
  callout('Aansluitklemmen', 112, 106, 115, 169);
  callout('Beschermbuis', 310, 278, 304, 229);
  callout(isTC ? 'Meetlas' : id === 'pt' ? 'Platina' : 'NTC-parel', 467, 109, isTC ? 504 : 465, 192);
  text('Proceswater', 562, 299, 'center');
}

// Uitslag (-1 tot 1) bij beide opnemers, vertraagd en met een sterk vergroot faseverschil.
export function coriolisUitslag(flow, time) {
  const verschil = clamp(flow / 6, 0, 1) * 1.2;
  return { links: Math.sin(5 * time - verschil / 2), rechts: Math.sin(5 * time + verschil / 2), verschil };
}

// Dwarsdoorsnede. Veld omlaag en stroming naar de kijker: positieve ionen gaan naar rechts.
function magDrawing(d, p, time) {
  const { box, line, circle, path, metal, callout, arrow, text } = d;
  const x = 320, y = 196;
  for (const kant of [-1, 1]) {
    const top = kant < 0 ? 76 : 284;
    box(262, top, 116, 32, metal(262, top, 32));
    for (let i = 0; i < 9; i++) box(269 + i * 12, top - 4, 8, 40, '#dc9967', copper, 3);
  }
  circle(x, y, 84, '#8da5b3', ink, 3);
  circle(x, y, 74, '#f1ede0', ink, 2);
  circle(x, y, 68, '#b1e0e9', blue, 2);
  for (const off of [-45, -15, 15, 45]) {
    const h = Math.sqrt(66 ** 2 - off ** 2);
    line([[x + off, y - h], [x + off, y + h - 6]], '#5b46a0', 2, [6, 5]);
    arrow(x + off, y + h - 8, Math.PI / 2, '#5b46a0');
  }
  // Stroming naar je toe: bellen worden groter terwijl ze dichterbij komen.
  for (let i = 0; i < 14; i++) {
    const hoek = i * 2.4, s = p.flow > 0 ? wrap(time * clamp(p.flow, 0.5, 8) * 0.12 + i * 0.37, 1) : 0.45;
    const r = (12 + 46 * Math.sqrt((i + 0.5) / 14)) * (0.8 + 0.2 * s);
    circle(x + r * Math.cos(hoek), y + r * Math.sin(hoek), 1.5 + 3.5 * s, '#f4fbfd', blue, 1.2);
  }
  for (const kant of [-1, 1]) {
    line([[x + kant * 70, y], [x + kant * 118, y], [x + kant * 118, 345], [x + kant * 34, 345]], copper, 3);
    box(kant < 0 ? x - 88 : x + 64, y - 9, 24, 18, '#e6ab67', ink);
    if (p.flow > 0) text(kant < 0 ? '−' : '+', x + kant * 50, y + 1, 'center', 26, copper);
  }
  box(286, 329, 68, 32, '#fff', ink);
  text('mV', x, 346, 'center', 15);
  callout('Spoel', 176, 82, 262, 92);
  callout('Magneetveld', 508, 118, x + 45, y - 40);
  callout('Elektrode', 118, 168, x - 84, y - 4);
  callout('Elektrode', 520, 168, x + 84, y - 4);
  text('Dwarsdoorsnede', 92, 250, 'center', 15);
  text(p.flow > 0 ? 'water stroomt' : 'water staat', 92, 270, 'center', 14);
  text(p.flow > 0 ? 'naar je toe' : 'stil', 92, 288, 'center', 14);
}

// Halve hoogte van het water op plek x. In een nauw stuk stroomt hetzelfde debiet sneller.
const halveHoogte = (id, x) => {
  if (id === 'venturi') return x < 172 || x > 472 ? 38 : x < 260 ? 38 - 22 * (x - 172) / 88 : x <= 356 ? 16 : 16 + 22 * (x - 356) / 116;
  return x > 296 && x < 352 ? 14 : 38;
};
/** Plek van een meegevoerd pijltje; f loopt van 0 tot 1 en gelijke stappen in f duren even lang. */
export function buisPlek(id, f) {
  const van = 90, tot = 543, stap = 3;
  let som = 0; for (let x = van; x < tot; x += stap) som += halveHoogte(id, x);
  let rest = wrap(f, 1) * som;
  for (let x = van; x < tot; x += stap) { const h = halveHoogte(id, x); if (rest <= h) return x + stap * rest / h; rest -= h; }
  return tot;
}

function flowDrawing(d, id, p, raw, time) {
  const { box, line, circle, path, flange, metal, callout, arrow } = d;
  if (id === 'rota') {
    path('M272 80H366L344 303H297Z', ink, 4, '#acdce8');
    for (let y = 96; y < 297; y += 11) line([[368, y], [y % 22 ? 378 : 389, y]], ink, 1);
    const f = clamp(raw?.[0] ?? 0, 0, 160);
    const y = 280 - f;
    path(`M296 ${y}Q320 ${y - 17} 344 ${y}L332 ${y + 19}H308Z`, copper, 2, '#edb06f');
    line([[320, 303], [320, 344]], steel, 29);
    line([[320, 80], [320, 43]], steel, 37);
    if (p.flow > 0) arrow(320, 330, -Math.PI / 2);
    callout('Vlotter', 174, 158, 307, y + 4);
    callout('Taps toelopende buis', 470, 113, 357, 151);
    return;
  }
  if (id === 'mag') return magDrawing(d, p, time);
  if (id === 'coriolis') {
    box(67, 67, 506, 270, metal(67, 67, 270), ink, 25);
    box(82, 82, 475, 240, '#fff', ink, 18);
    // De buizen trillen altijd, tegen elkaar in. Stroming laat de inlaatkant iets na-ijlen.
    const { links, rechts } = coriolisUitslag(p.flow, time);
    for (const kant of [-1, 1]) {
      const offset = 11 * kant, l = 5 * kant * links, r = 5 * kant * rechts;
      path(`M65 ${258 + offset}H171Q206 ${258 + offset} 206 ${221 + offset}V${170 + offset}Q206 ${111 + offset + l} 258 ${111 + offset + l}C300 ${111 + offset + l} 340 ${111 + offset + r} 382 ${111 + offset + r}Q435 ${111 + offset + r} 435 ${170 + offset}V${221 + offset}Q435 ${258 + offset} 470 ${258 + offset}H576`, '#426276', 14);
      path(`M65 ${258 + offset}H171Q206 ${258 + offset} 206 ${221 + offset}V${170 + offset}Q206 ${111 + offset + l} 258 ${111 + offset + l}C300 ${111 + offset + l} 340 ${111 + offset + r} 382 ${111 + offset + r}Q435 ${111 + offset + r} 435 ${170 + offset}V${221 + offset}Q435 ${258 + offset} 470 ${258 + offset}H576`, '#b1e0e9', 8);
    }
    if (p.flow > 0) for (const y of [247, 269]) for (const x of [90, 500]) arrow(x + wrap(time * p.flow * 0.5, 1) * 50, y, 0, blue, 5);
    // Wat de opnemers zien: twee golven die door stroming uit elkaar schuiven.
    box(226, 156, 190, 84, '#fff', steel);
    const golf = (kant, color, dash) => line(Array.from({ length: 60 }, (_, i) => [232 + i * 3, 198 - 24 * coriolisUitslag(p.flow, time - (59 - i) / 25)[kant]]), color, 2.6, dash);
    golf('links', copper, []);
    golf('rechts', teal, [7, 5]);
    d.text('links', 236, 170, 'left', 13, copper);
    d.text('rechts', 408, 170, 'right', 13, teal);
    for (const x of [241, 397]) box(x, 101, 34, 39, '#e7aa64');
    box(298, 103, 44, 31, '#8bc6d1');
    callout('Linkeropnemer', 185, 56, 253, 111);
    callout('Rechteropnemer', 456, 56, 413, 111);
    callout('Trilbuis', 140, 176, 206, 195);
    d.text(p.flow > 0 ? 'Tijdverschil door stroming (sterk vergroot)' : 'Geen stroming: beide kanten tegelijk', 320, 304, 'center', 15);
    return;
  }
  box(54, 133, 532, 125, metal(54, 133, 125), ink, 13);
  const shape = id === 'venturi' ? 'M54 157H172L260 179H356L472 157H586V233H472L356 211H260L172 233H54Z'
    : id === 'flange' ? 'M54 157H306V184H330V157H586V233H330V208H306V233H54Z'
      : 'M54 157H586V233H54Z';
  path(shape, blue, 2.5, '#b1e0e9');
  if (id === 'flange') {
    box(305, 126, 25, 55, steel);
    box(305, 211, 25, 55, steel);
    callout('Meetplaat', 320, 307, 319, 237);
  }
  {
    const x2 = id === 'venturi' ? 294 : 375;
    line([[154, 156], [154, 94], [x2, 94], [x2, id === 'venturi' ? 179 : 156]], ink, 9);
    line([[154, 156], [154, 94], [x2, 94], [x2, id === 'venturi' ? 179 : 156]], blue, 4);
    box(203, 70, 53, 47, metal(203, 70, 47));
    d.text('Δp', 230, 99, 'center');
    callout('Drukaftappen', 470, 64, x2, 128);
    // Twee stijgbuisjes: waar het water sneller stroomt, is de druk lager en staat het water lager.
    const val = 52 * clamp(p.flow / 6, 0, 1) ** 2, keel = id === 'venturi' ? 330 : 345;
    for (const [bx, onder, peil] of [[110, 157, 70], [keel, id === 'venturi' ? 179 : 157, 70 + val]]) {
      box(bx - 7, 56, 14, onder - 56, '#fff', ink, 0);
      box(bx - 5, peil, 10, onder - peil + 3, '#4fb0c6', null, 0);
    }
    if (id === 'venturi') callout('Keel', 319, 305, 320, 209);
  }
  flange(69, 122, 147); flange(571, 122, 147);
  if (p.flow > 0) {
    for (let i = 0; i < 9; i++) {
      arrow(buisPlek(id, time * (0.06 + 0.055 * p.flow) + i / 9), 195, 0);
    }
  }
}

function force(d, id, p, k) {
  const { box, line, circle, path, metal, callout, arrow, text } = d;
  if (id === 'bridge') {
    const points = [[320, 63], [480, 195], [320, 323], [160, 195], [320, 63]];
    for (let i = 0; i < 4; i++) {
      const [x, y] = points[i], [xx, yy] = points[i + 1];
      line([[x, y], [xx, yy]], ink, 3);
      d.c.save();
      d.c.translate((x + xx) / 2, (y + yy) / 2);
      d.c.rotate(Math.atan2(yy - y, xx - x));
      box(-33, -10, 66, 20, i % 2 ? '#a8d7e3' : '#f5bc85');
      d.c.restore();
      text(i % 2 ? '−ΔR' : '+ΔR', (x + xx) / 2 + (x < 400 && xx < 400 ? -52 : 53), (y + yy) / 2, 'center');
    }
    for (const [x, y] of points) circle(x, y, 5, ink);
    line([[160, 195], [275, 195]], ink); line([[365, 195], [480, 195]], ink);
    circle(320, 195, 43, '#fff');
    text('mV', 320, 201, 'center', 22);
    text(k.excite.toLocaleString('nl-NL') + ' V voeding', 320, 45, 'center');
    text('0 V', 320, 353, 'center');
    return;
  }
  const flex = p.load * 0.6;
  box(66, 261, 146, 41, metal(66, 261, 41));
  box(84, 175, 114, 39, metal(84, 175, 39));
  path(`M110 211H214Q354 211 542 ${207 + flex}V${251 + flex}Q354 252 214 252H110Z`, ink, 3, metal(0, 209, 66));
  for (const x of [112, 168]) { circle(x, 196, 8, steel); circle(x, 279, 8, steel); }
  box(466, 155 + flex, 74, 48, '#628497', ink, 5);
  box(488, 147 + flex, 29, 10, steel);
  arrow(503, 144 + flex, Math.PI / 2, copper, 14);
  text('Proefmassa', 503, 110 + flex, 'center');
  for (const [x, y] of [[255, 202], [316, 205], [252, 251], [318, 252]].slice(0, id === 'strain' ? 1 : 4)) {
    box(x, y, 50, 16, '#efbc78', copper);
    line(Array.from({ length: 10 }, (_, i) => [x + 5 + 4.4 * i, y + (i % 2 ? 12 : 4)]), copper, 1.8);
    line([[x + 2, y + 8], [x - 11, y + 8], [x - 11, y < 230 ? 158 : 290]], blue, 1.5);
  }
  callout('Rekstrookjes', 266, 128, 284, 208);
  callout('Elastische buigbalk', 430, 317, 419, 237 + flex * 0.8);
}

function positionDrawing(d, id, p, k, time) {
  const { box, line, circle, path, callout, metal, text } = d;
  if (id === 'pot') {
    box(74, 118, 492, 149, metal(74, 118, 149), ink, 22);
    box(105, 179, 428, 68, '#f7fbfb');
    box(129, 208, 380, 15, '#99664c');
    for (let i = 0; i <= 20; i++) line([[130 + i * 19, 229], [130 + i * 19, 238]], ink, 1);
    const x = 130 + p.position * 3.78;
    line([[x, 135], [x, 199]], steel, 8);
    path(`M${x - 15} 185h30l-15 30Z`, ink, 2, '#edab6c');
    circle(132, 216, 6, '#f4bd77'); circle(506, 216, 6, '#f4bd77');
    callout('Loper', x, 96, x, 195);
    callout('Weerstandsbaan', 342, 309, 342, 215);
    text('0 V', 130, 291, 'center'); text(k.excite + ' V', 509, 291, 'center');
    return;
  }
  box(58, 128, 295, 139, metal(58, 128, 139), ink, 14);
  box(76, 148, 263, 99, '#f6fbfb');
  box(122, 173, 101, 48, '#d7e9d8');
  for (let i = 0; i < 5; i++) line([[128, 181 + i * 7], [171 + (i % 2) * 34, 181 + i * 7]], '#53745e', 2);
  if (id === 'reflective') {
    box(284, 158, 37, 26, '#e8a56a'); text('Led', 302, 177, 'center', 14);
    box(284, 211, 37, 26, '#a0d4dd'); text('Rx', 302, 230, 'center', 14);
  } else if (id === 'inductive') {
    box(254, 185, 71, 24, steel);
    for (let i = 0; i < 9; i++) path(`M${261 + i * 7} 171q-8 26 0 52`, copper, 4);
  } else if (id === 'capacitive') {
    box(284, 167, 12, 59, '#e1a15e');
    box(309, 167, 12, 59, '#e1a15e');
  } else {
    box(275, 177, 52, 40, '#e8a56a');
    text('Hall', 301, 202, 'center', 14);
  }
  const x = 370 + p.position * 1.8;
  const target = k.targetMaterial;
  box(x, 145, 43, 102, target === 'metaal' ? steel : target === 'magneet' ? '#e6a58c' : '#d4c5a5');
  if (target === 'magneet') {
    box(x + 2, 198, 39, 47, '#9cc9e0', null, 2);
    text('N', x + 21, 179, 'center'); text('Z', x + 21, 230, 'center');
  }
  const signal = position(id,p,k).extra[0]/100;
  if (id === 'reflective') {
    line([[321,171],[x,195]], copper, 2);
    if (signal>.05) {
      line([[x,195],[321,224]], blue, 1 + 6*signal);
      const f = wrap(time*1.6,1);
      circle(x+(321-x)*f,195+29*f,3,blue);
    }
    const f = wrap(time*1.6,1);
    circle(321+(x-321)*f,171+24*f,3,copper);
  } else if(id !== 'hall' || target === 'magneet') {
    for (let i = 1; i < 5; i++) path(`M324 ${162 + i * 6}Q${340 + i * 23} ${151 - i * 5} ${340 + i * 23} 195Q${340 + i * 23} ${241 + i * 5} 324 ${228 - i * 6}`, '#4c93aa', .7+signal);
    if (id==='inductive' && target==='metaal') {
      const w = 3 + signal*(7+3*Math.sin(time*10));
      d.c.beginPath(); d.c.ellipse(x+20,195,w,33,0,0,tau);
      d.c.strokeStyle=copper; d.c.lineWidth=2; d.c.stroke();
    }
  }
  callout(id === 'reflective' ? 'Optische kop' : id === 'inductive' ? 'Spoel' : id === 'capacitive' ? 'Elektroden' : 'Hallplaat', 265, 105, 296, 190);
  callout('Doel', x + 20, 115, x + 20, 148);
  line([[352, 278], [589, 278]], ink);
  for (let i = 0; i <= 10; i++) line([[352 + i * 23.7, 278], [352 + i * 23.7, i % 5 ? 286 : 292]], ink, 1);
  text('Meetafstand', 468, 326, 'center');
}

function magnetischeEncoder(d, k, angle, speed) {
  const {c,box,circle,line,text,callout,metal} = d;
  const enc = magneticAngle(angle,speed,k.gap,k.lines);
  c.save();
  c.translate(185,174);
  c.rotate(-wrap(angle,360)*tau/360);
  circle(0,0,90,metal(-90,-90,180));
  box(-63,-34,63,68,'#9cc9e0');
  box(0,-34,63,68,'#e6a58c');
  text('Z',-33,6,'center',20); text('N',33,6,'center',20);
  circle(0,0,9,ink);
  c.restore();
  text('Magneet op de as',185,291,'center');
  const x = 373+k.gap*9;
  box(337,127,45,91,metal(337,127,91));
  box(x,143,54,60,'#d7e9d8');
  callout('Hall-chip',470,93,x+27,142);
  line([[402,176],[402+enc.bx*.8,176-enc.by*.8]], blue, 3);
  text('Luchtspleet '+k.gap.toLocaleString('nl-NL')+' mm',437,248,'center');
  text(enc.value===null?'Signaal te zwak':'Hoek '+enc.value.toLocaleString('nl-NL',{maximumFractionDigits:1})+'°',437,292,'center');
}

function coder(d, id, k, angle, speed, motionAngle = angle) {
  const { c, box, line, circle, text, metal, callout } = d;
  const cx = 180, cy = 193;
  circle(cx, cy, 132, metal(cx, cy - 132, 264));
  circle(cx, cy, 106, '#d1e4eb');
  const offset = wrap(motionAngle, 360) * tau / 360;
  if (id === 'incremental') {
    const visualLines = k.lines;
    for (let i = 0; i < visualLines; i++) {
      const a = i * tau / visualLines + offset;
      line([[cx + 91 * Math.cos(a), cy + 91 * Math.sin(a)], [cx + 116 * Math.cos(a), cy + 116 * Math.sin(a)]], '#f7fcfc', Math.max(1, 150 / visualLines));
    }
  } else {
    const sectors = k.lines;
    for (let n = 0; n < sectors; n++) {
      const code = n ^ (n >> 1);
      for (let bit = 0; bit < Math.log2(sectors); bit++) {
        if (!(code & (1 << bit))) continue;
        c.beginPath();
        c.arc(cx, cy, 114 - bit * 10, n * tau / sectors + offset, (n + 0.94) * tau / sectors + offset);
        c.strokeStyle = ink;
        c.lineWidth = 9;
        c.stroke();
      }
    }
  }
  circle(cx, cy, 36, steel);
  circle(cx, cy, 20, '#486b7d');
  box(162, 50, 36, 44, '#eda963');
  callout('Leeskop', 79, 48, 171, 71);
  callout('As', 112, 351, 171, 193);
  box(335, 84, 257, 218, '#fff', ink, 12);
  const enc = encoder(angle, speed, k.lines, id);
  if (id === 'absolute') {
    text('Graycode', 463, 133, 'center', 20);
    text(enc.gray, 463, 178, 'center', 27);
    text('Sector ' + enc.raw[0], 463, 236, 'center');
  } else {
    for (const [r, label] of ['A', 'B', 'Z'].entries()) {
      const y = 131 + r * 55;
      const coords = [];
      for (let j = 0; j < 20; j++) {
        const sample = encoder((speed < 0 ? -1 : 1) * (j / 4) * 360 / k.lines, speed, k.lines, id);
        const value = !speed ? (r === 2 ? enc.index : enc.channel[r])
          : r === 2 ? (j === 0 ? 1 : 0) : sample.channel[r];
        if (j) coords.push([384 + j * 9, coords.at(-1)[1]]);
        coords.push([384 + j * 9, y + 18 - 24 * value]);
      }
      line(coords, r ? copper : blue, 2.4);
      text(label, 357, y + 10);
    }
    text('Tijd →', 560, 281, 'right');
  }
}

function accelerometer(d, p, v, time) {
  const { box, spring, line, circle, metal, text, callout } = d;
  const displacement = clamp((v?.peak ?? 0) * 3, 0, 24) * Math.sin(time * 10);
  box(105, 66, 430, 238, metal(105, 66, 238), ink, 23);
  box(127, 88, 385, 192, '#f8fcfc', ink, 12);
  spring(274, 104, 60 + displacement, 21);
  spring(370, 104, 60 + displacement, 21);
  box(240, 165 + displacement, 165, 50, steel);
  for (let i = 0; i < 6; i++) {
    line([[245 + i * 18, 192 + displacement], [256 + i * 18, 204 + displacement]], '#3f687d', 1.6);
  }
  box(216, 241, 206, 12, '#a0d4dd');
  line([[422, 247], [476, 247], [476, 179], [535, 179]], ink, 3);
  for (const x of [143, 496]) circle(x, 285, 6, steel);
  box(89, 310, 460, 28, steel);
  callout('Veren', 197, 50, 263, 131);
  callout('Meetmassa', 467, 52, 398, 189 + displacement);
  text('Lagerhuis', 318, 365, 'center');
}

function signal(d, id, reading, k, linked) {
  const { box, line, circle, text, arrow, metal } = d;
  box(63, 85, 156, 196, metal(63, 85, 196), ink, 13);
  box(81, 106, 120, 55, '#e1f3eb');
  text('LT-101', 141, 140, 'center', 23);
  box(424, 85, 148, 196, '#e3ecef', ink, 13);
  box(443, 108, 110, 53, '#f3fcf7');
  text(id === 'digital' ? 'PLC' : 'AI-101', 498, 140, 'center', 23);
  for (const [x, tx] of [[198, 182], [448, 465]]) {
    for (const [y, label] of [[190, '+'], [233, '−']]) {
      circle(x, y, 8, '#ebbb84');
      text(label, tx, y + 5, 'center');
    }
  }
  line([[206, 190], [293, 190]], copper, 5);
  line([[linked ? 293 : 325, 190], [440, 190]], copper, 5);
  if (!linked) line([[293, 190], [315, 172]], copper, 4);
  line([[206, 233], [440, 233]], ink, 5);
  if (id === 'convert') {
    line([[385, 191], [385, 233]], ink, 2);
    box(373, 200, 24, 23, '#ebbb84');
    text(k.shunt + ' Ω', 385, 263, 'center');
  }
  if (linked && reading != null) arrow(279, 190, 0, copper);
  text('Veldzender', 141, 315, 'center');
  text('Ontvanger', 498, 315, 'center');
  text(id === 'volt' ? 'Signaaldraad' : id === 'digital' ? 'Schakeldraad' : 'Stroomlus', 319, 158, 'center');
}

function calibrator(d, reading, k) {
  const { box, line, circle, text, metal } = d;
  box(56, 103, 169, 170, metal(56, 103, 170), ink, 13);
  box(77, 134, 127, 59, '#e2f1e4');
  text(k.referencePoint + ' kPa', 140, 171, 'center', 25);
  box(434, 107, 133, 161, metal(434, 107, 161), ink, 13);
  box(451, 135, 99, 58, '#e2f1e4');
  text(reading == null ? '—' : reading.toLocaleString('nl-NL', { maximumFractionDigits: 2 }), 501, 171, 'center', 24);
  line([[140, 273], [140, 298], [501, 298], [501, 268]], ink, 17);
  line([[140, 273], [140, 298], [501, 298], [501, 268]], blue, 9);
  box(279, 245, 76, 62, steel);
  line([[317, 249], [317, 165]], ink, 13);
  line([[275, 165], [359, 165]], steel, 13);
  circle(317, 298, 13, steel);
  text('Referentie', 140, 85, 'center'); text('Testzender', 501, 85, 'center'); text('Drukpomp', 317, 343, 'center');
}

function analyzer(d, id, k) {
  const { c, box, line, path, circle, text, metal, callout, arrow } = d;
  if (id === 'ph' || id === 'ec') {
    path('M198 178V313Q198 338 225 338H417Q443 338 443 313V178', ink, 4, '#e1eff3');
    path('M202 228V312Q202 333 225 333H417Q439 333 439 312V228Z', blue, 2, '#a5dce7');
    if (id === 'ph') {
      box(276, 76, 57, 214, '#f4fcfd', ink, 24);
      line([[301, 78], [301, 246]], copper, 4);
      circle(304, 278, 17, '#bcdbe6');
      box(354, 96, 27, 159, '#e6e1d8', ink, 9);
      circle(367, 247, 5, steel);
      callout('Glasmembraan', 151, 298, 288, 280);
      callout('Referentie', 462, 87, 373, 115);
    } else {
      box(274, 73, 99, 102, metal(274, 73, 102), ink, 11);
      box(280, 172, 20, 115, '#8eacbb');
      box(346, 172, 20, 115, '#8eacbb');
      for (let y = 232; y <= 280; y += 12) line([[301, y], [345, y]], blue, 2, [3, 5]);
      callout('Geleidende vloeistof', 475, 266, 394, 274);
      callout('Elektroden', 183, 199, 282, 244);
    }
    return;
  }
  if (id === 'optical') {
    const x = 275 + k.distance * 128;
    box(78, 123, 156, 148, metal(78, 123, 148), ink, 15);
    circle(133, 162, 17, '#e7ac83'); circle(133, 225, 17, '#a3c6d6');
    box(207, 142, 17, 103, '#bbdce9');
    box(x, 98, 21, 201, steel);
    line([[151, 163], [x, 163], [151, 226]], copper, 2, [7, 4]);
    arrow((x + 230) / 2, 163, 0, copper);
    callout('Pulsbron', 146, 87, 130, 158);
    callout('Doel', x, 326, x, 285);
    text('Ontvanger', 131, 295, 'center');
    return;
  }
  box(68, 107, 505, 171, metal(68, 107, 171), ink, 14);
  box(84, 125, 474, 131, '#f5fbfb', ink, 8);
  circle(131, 193, 26, '#ffdc97');
  path('M197 146l32 48l-32 48Z', blue, 2, '#c6e4ec');
  box(279, 146, 82, 91, '#f9fdff');
  box(286, 172, 68, 58, `rgba(155,62,92,${0.15 + k.concentration / 19})`, null, 1);
  box(471, 165, 35, 57, steel);
  const color = `hsl(${270 - (k.wavelength - 400) * 0.9} 70% 40%)`;
  // De bundel wordt in de cuvet zwakker; wat overblijft valt op de detector.
  const door = clamp(analysis('spectro', k).raw[0] / 100, 0, 1), half = 7;
  c.fillStyle = color;
  c.fillRect(156, 193 - half, 130, 2 * half);
  c.beginPath(); c.moveTo(286, 193 - half); c.lineTo(354, 193 - half * door); c.lineTo(354, 193 + half * door); c.lineTo(286, 193 + half); c.fill();
  if (door > 0.005) c.fillRect(354, 193 - Math.max(0.4, half * door), 117, Math.max(0.8, 2 * half * door));
  arrow(262, 193, 0, '#fff'); if (door > 0.25) arrow(437, 193, 0, '#fff');
  text('100%', 246, 172, 'center', 15); text(Math.round(100 * door) + '%', 414, 172, 'center', 15);
  for (const [t, x] of [['Lichtbron', 130], ['Filter', 212], ['Cuvet', 320], ['Detector', 490]]) callout(t, x, 304, x, 221);
}

function plot(d, { rows, low, high, xLabel, yLabel, xAxis, bars = false, dark = false }) {
  const { c, box, line, text } = d;
  const [x, y, width, height] = [66, 34, 549, 292];
  const grid = dark ? '#31535d' : '#d3e2e8';
  const fg = dark ? '#e8f4f3' : ink;
  const py = a => y + (1 - (a - low) / (high - low)) * height;
  box(x, y, width, height, dark ? '#112e38' : '#fff', grid, 2);
  for (let j = 0; j <= 10; j++) {
    const at = x + j / 10 * width;
    line([[at, y], [at, y + height]], grid, 1);
    if (j % 2 === 0) text(xAxis(j / 10), at, y + height + 21, 'center', 13);
  }
  for (let i = 0; i <= 8; i++) {
    const value = low + i / 8 * (high - low);
    const at = py(value);
    line([[x, at], [x + width, at]], Math.abs(value) < 1e-10 ? (dark ? '#638d97' : steel) : grid, 1);
    if (i % 2 === 0) text(value.toLocaleString('nl-NL', { maximumFractionDigits: 2 }), x - 8, at + 5, 'right', 13);
  }
  text(xLabel, x + width, 373, 'right', 15);
  text(yLabel, x, 23, 'left', 15);
  c.save();
  c.beginPath(); c.rect(x, y, width, height); c.clip();
  for (const { values, color, dash } of rows) {
    if (bars) {
      for (const [t, v] of values) line([[x + t * width, py(0)], [x + t * width, py(v)]], color, 4);
      continue;
    }
    let segment = [];
    for (const [t, v] of values) {
      if (v == null) { line(segment, color, 2.5, dash); segment = []; }
      else segment.push([x + t * width, py(v)]);
    }
    line(segment, color, 2.5, dash);
  }
  c.restore();
}

export function scopePlot(d, k, t, connected, fault, measuredAmplitude, baseline) {
  const start = connected && fault !== 'open' && fault !== 'low' && fault !== 'stuck' && (k.triggerChannel !== 'b' || k.channelB) ? trigger(k, measuredAmplitude ?? 0) : null;
  const end = k.timebase * 10;
  const points = Array.from({ length: 720 }, (_, i) => i / 719);
  const phase = start ?? t * 1.25;
  const levels = k.shape === 'uart' ? uartLevels(k.uartByte ?? 0x53) : undefined;
  const safe = connected && fault !== 'open';
  const first = connected && measuredAmplitude != null ? points.map(x => [
    x, fault === 'low' ? 0 : fault === 'stuck' ? measuredAmplitude : measuredAmplitude * wave(k.shape, phase + x * end / 1000 * k.frequency, levels) + baseline
  ]) : [];
  const second = safe && k.channelB ? points.map(x => [
    x, fault === 'low' ? 0 : k.amplitude * 0.7 * wave(k.shape, phase + x * end / 1000 * k.frequency + k.phase / 360, levels)
  ]) : [];
  plot(d, { low: -4 * k.volts, high: 4 * k.volts, dark: true, xLabel: 'Tijd (ms)', yLabel: 'Spanning (V)',
    xAxis: x => (x * end).toLocaleString('nl-NL', { maximumFractionDigits: 2 }),
    rows: [{ values: first, color: '#79e9dc' }, { values: second, color: '#ffc977', dash: [8, 3] }] });
}

export function vibrateSamples(v, amplitude, baseline = 0) {
  return Array.from({ length: 128 }, (_, i) =>
    (amplitude ?? 0) * Math.sin(tau * v.f * i / 128)
      + (v.peak > 0 ? (amplitude ?? 0) / v.peak * v.harmonic : 0) * Math.sin(2 * tau * v.f * i / 128 + 0.6) + baseline);
}

export function draw(canvas, data) {
  const d = drawing(canvas);
  const { id, sensor, p, k, view, time, reading, history, vibration, angle, connected, fault } = data;
  if (view === 'trend') {
    const end = history.at(-1)?.t ?? 0, begin = Math.max(0, end - 24);
    const valid = history.filter(h => h.t >= begin);
    const extrema = valid.flatMap(h => [h.a, h.b, h.ref]).filter(Number.isFinite);
    const min = Math.min(...extrema, 0), max = Math.max(...extrema, 0.01);
    const margin = (max - min) * 0.1;
    const series = key => valid.map(h => [(h.t - begin) / 24, h[key]]);
    plot(d, { low: min - margin, high: max + margin, xLabel: 'Tijd (s)', yLabel: reading?.unit || 'Waarde',
      xAxis: x => (begin + x * 24).toFixed(0),
      rows: [{ values: series('ref'), color: '#526b82', dash: [3, 4] }, { values: series('a'), color: teal },
        { values: series('b'), color: copper, dash: [7, 4] }] });
  } else if (view === 'spectrum' || view === 'wave') {
    const samples = reading?.value == null ? [] : vibrateSamples(vibration, reading.value);
    const bins = samples.length ? spectrum(samples, 128) : [];
    const bars = view === 'spectrum';
    const max = Math.max(0.1, ...samples.map(Math.abs), ...bins.map(bin => bin[1])) * 1.1;
    plot(d, { low: bars ? 0 : -max, high: max, bars, xLabel: bars ? 'Frequentie (Hz)' : 'Tijd (s)', yLabel: 'Versnelling (m/s²)',
      xAxis: x => (bars ? x * 64 : x).toLocaleString('nl-NL', { maximumFractionDigits: 1 }),
      rows: [{ values: bars ? bins.map(([f, a]) => [f / 64, a]) : samples.map((a, i) => [i / 128, a]), color: teal }] });
  } else if (view === 'plant' || view === 'pid') workshop(d, p, time, data.tag, view === 'pid');
  else if (id === 'druk') pressureDrawing(d, sensor, reading?.value, time);
  else if (id === 'temperatuur') thermal(d, sensor, p, time);
  else if (id === 'debiet') flowDrawing(d, sensor, p, reading?.raw, time);
  else if (id === 'niveau') tank(d, p, 175, 67, 290, 234, sensor, time);
  else if (id === 'kracht') force(d, sensor, p, k);
  else if (id === 'positie') positionDrawing(d, sensor, p, k, time);
  else if (id === 'encoders' && sensor === 'magnetic') magnetischeEncoder(d,k,angle,p.rpm);
  else if (id === 'encoders') coder(d, sensor, k, angle, p.rpm, data.motion ? data.motionAngle : angle);
  else if (id === 'trilling') accelerometer(d, p, vibration, time);
  else if (id === 'scope') scopePlot(d, k, time, connected, fault, reading?.value, 0);
  else if (id === 'signaal') signal(d, sensor, reading?.value, k, connected && fault !== 'open');
  else if (id === 'kalibratie') calibrator(d, reading?.value, k);
  else if (id === 'analyse') analyzer(d, sensor, k);
  else workshop(d, p, time, data.tag, false);
}
