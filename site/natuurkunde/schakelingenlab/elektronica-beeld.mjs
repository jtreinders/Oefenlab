import { getal } from './elektronica-proeven.mjs';

const blue = '#1d4f91', orange = '#a64013', violet = '#7043a0';
const path = (d, extra = '') => `<path d="${d}" ${extra}/>`;
const text = (x, y, value, extra = '') => `<text x="${x}" y="${y}" ${extra}>${value}</text>`;
const dot = (x, y, r = 3, fill = '#243754') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`;
const box = (x, y, width, height, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, extra = '') => path(`M${x1} ${y1}L${x2} ${y2}`, extra);

function svg(title, contents, height = 190) {
  return `<svg viewBox="0 0 360 ${height}" role="img" aria-label="${title}">
  <g fill="none" stroke="#243754" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${contents}</g></svg>`;
}

function wire(points, current = 0, phase = 0, open = false) {
  const d = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  let result = path(d);
  if (open || Math.abs(current) < 1e-8) return result;
  // Dezelfde knopen vormen de draad en bepalen positie, hoek en richting van iedere pijl.
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i - 1], [xx, yy] = points[i];
    const length = Math.hypot(xx - x, yy - y);
    if (length < 20) continue;
    const direction = Math.sign(current);
    const pos = .2 + .6 * (direction > 0 ? phase : 1 - phase);
    const angle = Math.atan2(yy - y, xx - x) * 180 / Math.PI + (direction < 0 ? 180 : 0);
    result += path('M-6 -4L0 0L-6 4', `transform="translate(${x + pos * (xx - x)} ${y + pos * (yy - y)}) rotate(${angle})" stroke="${blue}" stroke-width="3"`);
  }
  return result;
}

const node = (x, y) => dot(x, y, 4);
const ground = (x, y) => line(x - 9, y, x + 9, y) + line(x - 6, y + 4, x + 6, y + 4) + line(x - 3, y + 8, x + 3, y + 8);
const source = (x, top, bottom, name, ac = false) => {
  const y = (top + bottom) / 2;
  const inside = ac ? path(`M${x - 11} ${y}q5 -10 11 0t11 0`) : text(x, y + 5, '+');
  return line(x, top, x, y - 17) + `<circle cx="${x}" cy="${y}" r="17" fill="#fff"/>` + inside
    + line(x, y + 17, x, bottom) + text(x + 23, y + 5, name, 'style="text-anchor:start"');
};

function symbol(type, x, y, label, vertical = false) {
  const symbols = {
    R: '<rect x="-18" y="-7" width="36" height="14" fill="#fff"/>',
    C: '<path d="M-18 0H-5M-5 -14V14M5 -14V14M5 0H18"/>',
    L: '<path d="M-18 0q4.5 -15 9 0q4.5 -15 9 0q4.5 -15 9 0q4.5 -15 9 0"/>',
    D: '<path d="M-18 0H-10M-10 -9L7 0L-10 9Z M7 -10V10M7 0H18"/>',
    LED: '<path d="M-18 0H-10M-10 -9L7 0L-10 9Z M7 -10V10M7 0H18 M-4 -14l7 -8m-4 0h4v4 M5 -13l7 -8m-4 0h4v4"/>',
  };
  return `<g transform="translate(${x} ${y})${vertical ? ' rotate(90)' : ''}">${symbols[type]}</g>`
    + text(x + (vertical ? 23 : 0), y - (vertical ? 0 : 20), label, vertical ? 'style="text-anchor:start"' : '');
}

function seriesCircuit(types, current, phase, ac, connected = true) {
  const y = 55, bottom = 145, left = 37, right = 327;
  const x = types.map((_, n) => 105 + n * 79);
  const elements = types.map(([type, label], n) => symbol(type, x[n], y, label)).join('');
  const top = wire([[left, y], [x[0] - 18, y]], current, phase) +
    x.map((v, i) => wire([[v + 18, y], [i === x.length - 1 ? right : x[i + 1] - 18, y]], current, phase)).join('');
  return top + elements + wire([[right, y], [right, bottom], [left, bottom]], current, phase)
    + (connected ? source(left, y, bottom, 'Ubron', ac) : wire([[left, bottom], [left, y]], current, phase) + text(80, 110, 'Afvoerpad'));
}

function meshes(r, phase) {
  return source(42, 48, 150, 'E₁') + source(318, 48, 150, 'E₂')
    + wire([[42, 48], [93, 48]], r.i1, phase) + symbol('R', 111, 48, 'R₁')
    + wire([[129, 48], [180, 48]], r.i1, phase)
    + wire([[180, 48], [231, 48]], r.i2, phase) + symbol('R', 249, 48, 'R₂')
    + wire([[267, 48], [318, 48]], r.i2, phase)
    + wire([[180, 48], [180, 81]], r.shared, phase) + symbol('R', 180, 99, 'Rₘ', true)
    + wire([[180, 117], [180, 150]], r.shared, phase)
    + wire([[180, 150], [42, 150]], r.i1, phase) + wire([[318, 150], [180, 150]], r.i2, phase)
    + node(180, 48) + node(180, 150) + ground(180, 150) + text(115, 116, 'Maas I₁ ↻') + text(256, 116, 'Maas I₂ ↻');
}

function parallel(r, phase) {
  const [left, top, bottom] = [32, 45, 154];
  const branch = [134, 218, 306];
  const currents = [r.iR, r.iL, r.iC];
  return source(left, top, bottom, 'Ubron', true) + branch.map((x, i) => {
    const from = branch[i - 1] ?? left;
    const toRight = currents.slice(i).reduce((sum, a) => sum + a, 0);
    return wire([[from, top], [x, top]], toRight, phase) + wire([[x, bottom], [from, bottom]], toRight, phase)
      + wire([[x, top], [x, 82]], currents[i], phase) + symbol(['R', 'L', 'C'][i], x, 100, ['R', 'L', 'C'][i], true)
      + wire([[x, 118], [x, bottom]], currents[i], phase)
      + (i < 2 ? node(x, top) + node(x, bottom) : '');
  }).join('');
}

function amplifier(a, r, phase) {
  const inv = a.kind === 'inv', follower = a.kind === 'volg', comparator = a.kind === 'comp';
  const feedback = !comparator;
  const plus = 62, minus = 96, out = 79, start = 151, end = 267;
  const input = inv ? wire([[25, minus], [55, minus]], r.currents[0], phase) + symbol('R', 73, minus, 'Rin')
    + wire([[91, minus], [126, minus]], r.currents[0], phase) + line(126, minus, start, minus) + line(111, plus, start, plus) + ground(111, plus)
    : line(25, plus, start, plus);
  const bottom = comparator ? line(25, minus, start, minus) + text(57, 118, 'Uref')
    : line(126, minus, start, minus) + wire([[126, minus], [126, 147]], inv ? r.currents[0] : 0, phase)
      + (inv ? node(126, minus) : '');
  const returnPath = !feedback ? '' : follower ? path(`M${end} ${out}V147H126`)
    : wire([[126, 147], [177, 147]], inv ? r.currents[0] : -r.currents[0], phase)
    + symbol('R', 195, 147, 'Rf') + wire([[213, 147], [end, 147], [end, out]], inv ? r.currents[0] : -r.currents[0], phase);
  const divider = a.kind === 'niet' ? wire([[126, 147], [88, 147]], r.currents[0], phase)
    + symbol('R', 70, 147, 'Rin') + line(52, 147, 30, 147) + ground(30, 147) + node(126, 147) : '';
  return input + bottom + returnPath + divider + path(`M${start} 36V122L235 ${out}Z M235 ${out}H330 M188 55V24 M188 103V123`)
    + text(164, plus + 4, '+') + text(164, minus + 4, '−') + text(46, inv ? 119 : 47, 'Uin')
    + text(312, 68, 'Uuit') + text(217, 25, '+rail') + text(224, 124, '−rail') + (feedback ? node(end, out) : '');
}

function filterCircuit(a, r, phase) {
  if (a.kind === 'band') {
    // De ideale buffer opent het stroompad naar de eerste trap en voedt de tweede trap.
    const [high, low] = r.currents;
    return source(25, 50, 156, 'Uin', true) + line(25, 50, 37, 50) + symbol('C', 55, 50, 'C₁')
      + wire([[73, 50], [100, 50], [100, 92]], high, phase) + symbol('R', 100, 110, 'R₁', true)
      + wire([[100, 128], [100, 156], [25, 156]], high, phase) + node(100, 50)
      + path('M100 50H142 M142 34V66L183 50Z M183 50H202') + symbol('R', 220, 50, 'R₂')
      + wire([[238, 50], [286, 50], [286, 92]], low, phase) + symbol('C', 286, 110, 'C₂', true)
      + wire([[286, 128], [286, 156], [100, 156]], low, phase) + node(100, 156)
      + path('M286 50H324 M286 156H324') + node(286, 50) + node(286, 156) + dot(324, 50) + dot(324, 156)
      + text(162, 85, 'Buffer') + text(321, 40, 'Uuit');
  }
  const hi = a.kind === 'hoog';
  const i = r.currents[0];
  return source(37, 54, 154, 'Uin', true) + wire([[37, 54], [122, 54]], i, phase)
    + symbol(hi ? 'C' : 'R', 140, 54, hi ? 'C' : 'R')
    + wire([[158, 54], [252, 54], [252, 86]], i, phase) + node(252, 54)
    + symbol(hi ? 'R' : 'C', 252, 104, hi ? 'R' : 'C', true)
    + wire([[252, 122], [252, 154], [37, 154]], i, phase) + line(252, 54, 324, 54) + line(252, 154, 324, 154)
    + dot(324, 54) + dot(324, 154) + text(321, 42, 'Uuit');
}

function transistor(id, r, phase) {
  const mos = id === 'mosfet';
  const [drain, drive, ret] = mos ? [r.id, r.gateCurrent, r.id] : [r.ic, r.ib, r.ie];
  return wire([[24, 155], [24, 36], [78, 36]], drain, phase)
    + path('M78 36H89 M89 31V41 M97 25V47 M97 36H108') + text(96, 17, mos ? '5 V' : 'Ucc')
    + wire([[108, 36], [173, 36]], drain, phase) + symbol('R', 191, 36, 'Rlast')
    + wire([[209, 36], [248, 36], [248, 68]], drain, phase)
    + wire([[70, 100], [100, 100]], drive, phase) + symbol('R', 118, 100, mos ? 'Rg' : 'Rb')
    + wire([[136, 100], [mos ? 223 : 230, 100]], drive, phase)
    + `<circle cx="242" cy="100" r="32" fill="#fff" fill-opacity="0" stroke-dasharray="3 4"/>`
    + (mos ? path('M223 83V117 M231 84V94 M231 97V104 M231 107V116 M231 88H248V68 M231 111H248V131 M231 100H255V111H248 M237 96l-5 4 5 4')
      : path('M230 82V118 M230 95L248 83V68 M230 105L248 117V131 M241 110l7 7-9 -1'))
    + wire([[248, 131], [248, 155], [70, 155]], ret, phase) + wire([[70, 155], [24, 155]], drain, phase)
    + source(70, 100, 155, mos ? 'Ustuur' : 'Ub') + node(70, 155)
    + text(304, 84, mos ? 'NMOS' : 'NPN') + text(170, 89, mos ? 'Gate' : 'Basis');
}

function threePhase(a, r, phase) {
  const y = [44, 80, 116], left = 49, join = 296;
  const neutral = a.neutral === 'vast';
  return y.map((h, i) => {
    const current = r.i[i];
    const enabled = a[`r${i + 1}`] > 0;
    return text(23, h + 4, `L${i + 1}`) + dot(left, h)
      + wire([[left, h], [173, h]], current, phase)
      + (enabled ? symbol('R', 191, h, '') + text(191, h - 12, `R${i + 1}`) : dot(173, h) + dot(209, h) + line(173, h, 202, h - 13))
      + wire([[209, h], [join, h]], current, phase)
      + (i ? node(join, h) : '');
  }).join('') + wire([[join, 44], [join, 80]], r.i[0], phase)
    + wire([[join, 80], [join, 116]], r.i[0] + r.i[1], phase)
    + wire([[join, 116], [join, 157], [204, 157]], r.neutral, phase)
    + (neutral ? wire([[204, 157], [left, 157]], r.neutral, phase) : dot(204, 157) + line(204, 157, 176, 142) + dot(168, 157) + line(168, 157, left, 157))
    + dot(left, 157) + text(26, 161, 'N') + text(291, 178, 'Sterpunt');
}

function interference(a, r) {
  const opacity = .25 + .75 * Math.abs(r.signal);
  const label = { cap: 'Elektrisch veld', ind: 'Magnetische koppeling', geleid: 'Gedeelde retourimpedantie' }[a.kind];
  const coupling = a.kind === 'geleid'
    ? path('M128 81V98H177 M213 98H241V114') + symbol('R', 195, 98, '') + node(128, 81) + node(241, 114)
    : a.kind === 'cap'
      ? [135, 155, 175].map(x => line(x, 81, x, 114, `stroke="${orange}" stroke-dasharray="3 4" opacity="${opacity}"`)).join('')
      : path('M137 81q0 34 35 33q30 -1 16 -33 M149 81q0 24 22 22q18 -2 6 -22',
        `stroke="${violet}" opacity="${opacity}"`);
  const control = a.kind === 'cap' && a.shield === 'maatregel' ? path('M110 101H213', 'stroke="#52657d" stroke-width="4"') + ground(213, 101) : '';
  return path('M45 32H291V38 M291 74V81H45 M45 114H291V120 M291 156V161H45V114')
    + source(45, 32, 81, '', true) + symbol('R', 291, 56, 'Dader', true) + symbol('R', 291, 138, 'Ingang', true)
    + coupling + control + text(180, 184, label) + text(247, 132, a.cutoff ? 'Filter aan' : '');
}

export function circuit(id, a, r, phase) {
  let picture;
  if (id === 'mazen') picture = meshes(r, phase);
  else if (id === 'rlc-parallel') picture = parallel(r, phase);
  else if (id === 'opamp') picture = amplifier(a, r, phase);
  else if (id === 'filters') picture = filterCircuit(a, r, phase);
  else if (id === 'bjt' || id === 'mosfet') picture = transistor(id, r, phase);
  else if (id === 'onbalans') picture = threePhase(a, r, phase);
  else if (id === 'emc') picture = interference(a, r);
  else {
    const types = {
      rc: [['R', 'R'], ['C', 'C']], rl: [['R', 'R'], ['L', 'L']],
      'rlc-serie': [['R', 'R'], ['L', 'L'], ['C', 'C']], diode: [['R', '330 Ω'], ['D', 'Diode']],
      led: [['R', '330 Ω'], ['LED', 'Led']],
    };
    picture = seriesCircuit(types[id], Math.abs(r.currents[0]) > (id === 'led' || id === 'diode' ? 1e-7 : 0) ? r.currents[0] : 0,
      phase, id === 'rlc-serie', a.action !== 'af');
  }
  return svg('Schema van de actieve schakeling', picture);
}

function capacitor(u, e) {
  const amount = Math.min(7, Math.ceil(Math.abs(u) * 1.4));
  return box(65, 40, 230, 115, '#eef4fa') + box(146, 53, 68, 87, '#fff4df', 'stroke="none"')
    + box(137, 50, 9, 94, '#6c819c') + box(214, 50, 9, 94, '#6c819c')
    + path('M24 97H137 M223 97H336')
    + Array.from({ length: amount }, (_, n) => {
      const y = 58 + n * 13, x1 = u >= 0 ? 155 : 205, x2 = 360 - x1;
      return line(x1, y, x2, y, `stroke="${orange}"`) + path(`M${x2 - 5 * Math.sign(u)} ${y - 3}L${x2} ${y}l${-5 * Math.sign(u)} 3`, `stroke="${orange}"`);
    }).join('') + text(122, 89, amount ? (u >= 0 ? '+' : '−') : '') + text(238, 89, amount ? (u >= 0 ? '−' : '+') : '')
    + text(180, 28, 'Isolator tussen de platen') + text(180, 175, `Elektrisch veld · ${getal(e * 1000)} mJ`);
}

function coil(i, e) {
  const strength = i === 0 ? 0 : Math.min(1, .2 + Math.abs(i) * 3);
  const x = i >= 0 ? 211 : 149;
  return box(76, 80, 208, 31, '#eaf2f8') + path('M23 95H78' + 'q12 -53 24 0'.repeat(8) + 'H336', 'stroke="#996037" stroke-width="5"')
    + [14, 26, 40].map(n => path(`M92 93 C42 ${90 - n * 2} 318 ${90 - n * 2} 268 93 C318 ${103 + n * 2} 42 ${103 + n * 2} 92 93Z`,
      `stroke="${violet}" stroke-dasharray="6 4" opacity="${strength}"`)).join('')
    + path(`M${x - 6 * Math.sign(i)} 88L${x} 94l${-6 * Math.sign(i)} 6`, `stroke="${violet}" opacity="${strength}"`)
    + text(180, 175, `Magnetisch veld · ${getal(e * 1000)} mJ`);
}

function diodeDetail(id, a, r, phase) {
  const width = Math.min(120, r.width * 38);
  const half = width / 2, pos = (phase * 2) % 1;
  const forward = r.i > 1e-7;
  const colour = { rood: '#b82822', groen: '#19843f', blauw: '#2b53c0' }[a.colour] ?? orange;
  const light = Math.min(1, Math.sqrt(Math.max(0, r.i) / .006));
  return box(55, 61, 125, 70, '#f7d8c8') + box(180, 61, 125, 70, '#d6e5fa')
    + box(180 - half, 61, width, 70, '#fffaed', 'stroke="none"')
    + line(180, 61, 180, 131, 'stroke-dasharray="4 4"') + path('M19 97H55 M305 97H341')
    + text(105, 50, 'p · gaten') + text(254, 50, 'n · elektronen')
    + [0, 1, 2].map(n => {
      const y = 78 + n * 17;
      return text(180 - half * .55, y, '−') + text(180 + half * .55, y, '+')
        + dot(forward ? 74 + pos * 105 : 74 + n * 12, y - 4, 4, '#a54624')
        + dot(forward ? 286 - pos * 105 : 286 - n * 12, y - 4, 4, blue);
    }).join('')
    + (id === 'led' && forward ? path(`M179 67q-10 -8 0 -16t0 -16t0 -16 M193 66q8 -5 5 -14t5 -17`, `stroke="${colour}" opacity="${light * (.25 + .75 * pos)}" stroke-width="4"`) : '')
    + text(180, 154, forward && id === 'led' ? 'Recombinatie → fotonen' : 'Ruimteladingslaag');
}

function bipolar(r, phase) {
  const on = r.state !== 'afsnijding';
  const density = Math.min(1, .2 + r.ic * 40);
  return box(74, 34, 214, 45, '#d5e6fb') + box(74, 79, 214, 30, '#f3cbb9') + box(74, 109, 214, 46, '#d5e6fb')
    + path('M180 11V34 M74 94H26 M180 155V174')
    + text(233, 59, 'n-collector') + text(240, 99, 'p-basis') + text(233, 136, 'n-emitter')
    + (on ? [0, .28, .63].map((p, n) => dot(149 + n * 10, 143 - 96 * ((phase + p) % 1), 3 + 2 * density, blue)).join('')
      + dot(61 + 38 * phase, 94, 4, orange) + (r.state === 'verzadiging' ? dot(123, 86 + 15 * phase, 5, blue) : '') : '')
    + text(180, 186, r.state);
}

function fieldEffect(r, phase) {
  const opacity = Math.min(1, r.vgs / 5);
  return box(46, 81, 268, 71, '#f3d9ca') + box(61, 81, 66, 31, '#cfdef6') + box(233, 81, 66, 31, '#cfdef6')
    + box(125, 72, 110, 9, '#fff0cd') + box(135, 52, 90, 20, '#a6b7cd')
    + path('M94 41V81 M267 41V81 M180 26V52')
    + text(93, 32, 'Source') + text(267, 32, 'Drain') + text(180, 17, 'Gate')
    + text(180, 137, 'p-substraat') + text(180, 65, 'oxide eronder')
    + [144, 162, 180, 198, 216].map(x => path(`M${x} 70v38m-4 -6l4 6 4 -6`, `stroke="${orange}" stroke-dasharray="3 4" opacity="${opacity}"`)).join('')
    + (r.overdrive > 0 ? box(124, 81, 112, Math.min(9, 2 + r.overdrive * 2), '#6599d8', 'stroke="none"')
      + [0, .33, .66].map(p => dot(95 + 170 * ((phase + p) % 1), 85, 3.5, blue)).join('') : '')
    + text(180, 172, r.overdrive > 0 ? 'Inversiekanaal · elektronen naar drain' : 'Onder drempel · kanaal spert');
}

export function detail(id, component, a, r, phase) {
  if (component === 'Condensator') return svg('Condensatorplaten en elektrisch veld', capacitor(r.uC ?? r.u, r.electric ?? r.energy));
  if (component === 'Spoel') return svg('Spoelwikkeling en magnetisch veld', coil(r.iL ?? r.i, r.magnetic ?? r.energy));
  if (id === 'diode' || id === 'led') return svg('Doorsnede van de pn-overgang', diodeDetail(id, a, r, phase));
  if (id === 'bjt') return svg('Doorsnede van een NPN-transistor', bipolar(r, phase));
  return svg('Doorsnede van een NMOS met gateoxide', fieldEffect(r, phase));
}

const plotColours = [blue, orange, violet, '#24664a'];
export function graph(g, cursor) {
  const [left, right, top, bottom] = [48, 340, 21, 100];
  const valueAt = f => g.log ? g.min * (g.max / g.min) ** f : g.min + (g.max - g.min) * f;
  const xAt = x => left + (right - left) * (g.log ? Math.log(x / g.min) / Math.log(g.max / g.min) : (x - g.min) / (g.max - g.min));
  const titles = [];
  let shapes = path(`M${left} ${top}V${bottom}H${right}`, 'stroke="#708098"');
  if (g.spectrum) {
    const peak = Math.max(1e-12, ...g.spectrum.map(point => point[1]));
    shapes += g.spectrum.map(([x, y]) => line(xAt(x), bottom, xAt(x), bottom - 72 * y / peak, `stroke="${blue}" stroke-width="5"`)).join('');
    titles.push(`Staafhoogte · piekspanning (mV) · schaal 0–${getal(peak)}`);
  } else {
    const xs = Array.from({ length: 121 }, (_, i) => valueAt(i / 120));
    if (cursor >= g.min && cursor <= g.max) xs.push(cursor);
    xs.sort((a, b) => a - b);
    const samples = g.lines.map(l => xs.map(l.value));
    const scales = Object.fromEntries(g.lines.map(l => [l.unit, Math.max(1e-12,
      ...samples.flatMap((values, i) => g.lines[i].unit === l.unit ? values.map(Math.abs) : []))]));
    const middle = (top + bottom) / 2;
    shapes += line(left, middle, right, middle, 'stroke="#708098" stroke-dasharray="2 4"') + text(left - 13, middle + 4, '0');
    g.lines.forEach(({ label, unit, value }, i) => {
      const limit = scales[unit];
      const yAt = y => middle - (middle - top) * y / limit;
      const colour = plotColours[i];
      shapes += path(samples[i].map((y, n) => `${n ? 'L' : 'M'}${xAt(xs[n]).toFixed(2)} ${yAt(y).toFixed(2)}`).join(''),
        `stroke="${colour}" stroke-dasharray="${['none', '6 3', '2 3', '9 3 2 3'][i]}"`);
      if (cursor >= g.min && cursor <= g.max) shapes += dot(xAt(cursor), yAt(value(cursor)), 3.5, colour);
      titles.push(`${label} (${unit}) · ±${getal(limit)}`);
    });
    if (cursor >= g.min && cursor <= g.max) shapes += line(xAt(cursor), top, xAt(cursor), bottom, 'stroke="#708098" stroke-dasharray="3 4"');
  }
  return svg(`${g.label}: ${titles.join(', ')}`, shapes + text(left, 117, getal(g.min)) + text(right - 9, 117, getal(g.max))
    + text(188, 135, `${g.label} (${g.unit})${g.log ? ' · log' : ''}`), 144)
    + `<ul class="grafieklegenda">${titles.map((title, i) => `<li style="--reekskleur:${plotColours[i]}">${title}</li>`).join('')}</ul>`;
}

export function phasor(angle, degrees) {
  const x = 170, y = 68;
  const end = [x + 50 * Math.cos(angle), y - 50 * Math.sin(angle)];
  return svg('Fasordiagram van bronspanning en bronstroom',
    line(65, y, 280, y, 'stroke="#718096" stroke-dasharray="3 4"') + line(x, 14, x, 124, 'stroke="#718096" stroke-dasharray="3 4"')
    + line(x, y, 220, y, `stroke="${orange}"`) + path('M214 64L220 68L214 72', `stroke="${orange}"`)
    + line(x, y, ...end, `stroke="${blue}" stroke-width="3" stroke-dasharray="6 4"`) + dot(...end, 4, blue)
    + text(261, 64, 'Ubron') + text(180, 143, `Ibron t.o.v. Ubron: ${getal(degrees)}°`), 154);
}

export function neutralPhasor(r) {
  const x = 170, y = 81;
  const vectors = [...r.phasors, r.returnPhasor];
  const scale = 55 / Math.max(1e-12, ...vectors.map(point => Math.hypot(...point)));
  const positions = [[101, 146], [152, 146], [204, 146], [255, 146]];
  const diagram = vectors.map(([re, im], i) => {
    const c = plotColours[i];
    const end = [x + re * scale, y - im * scale];
    const name = ['L1', 'L2', 'L3', 'N retour'][i];
    return line(x, y, ...end, `stroke="${c}" stroke-width="3" stroke-dasharray="${['none', '6 3', '2 3', '9 3 2 3'][i]}"`)
      + (Math.hypot(re, im) > 1e-10 ? dot(...end, 3.5, c) : '')
      + text(...positions[i], name, `style="fill:${c}"`);
  }).join('');
  return svg('Fasoren van de drie fasestromen en de retourstroom',
    line(83, y, 256, y, 'stroke="#718096" stroke-dasharray="3 4"') +
    line(x, 13, x, 136, 'stroke="#718096" stroke-dasharray="3 4"') + diagram + dot(x, y), 155);
}
