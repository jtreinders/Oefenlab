const ns = 'http://www.w3.org/2000/svg';
const fmt = value => value.toLocaleString('nl-NL', { maximumFractionDigits: 1 });
const label = (x, y, text, cls = '') => `<text class="${cls}" x="${x}" y="${y}">${text}</text>`;
const box = (x, y, w, h, cls = 'shell', rx = 8) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const path = (d, cls) => `<path class="${cls}" d="${d}"/>`;
const part = (id, body, x, y, w, h) => `<g data-part="${id}">${box(x, y, w, h, 'highlight')}${body}</g>`;
const pump = (x, y, radius = 15) => `<g transform="translate(${x} ${y})">
  <circle r="${radius}" class="pump"/><path class="rotor" d="M-9 -5 Q-2 -10 1 -2 Q7 -7 10 -1 Q10 6 2 6 Q1 14 -6 8 Q-10 5 -4 1Z"/>
  <circle r="2.5" class="shaft"/></g>`;
const valve = (x, y, moving = false) => `<g transform="translate(${x} ${y})">
  <path class="valve" d="M-12 -9L12 9V-9L-12 9Z"/><path class="valve-stem ${moving ? 'moving-valve' : ''}" d="M0 0V-18M-8 -18H8"/></g>`;
const arrows = (d, type = 'heat') => path(d, `transfer ${type}`);
const house = (x, y) => `<g transform="translate(${x} ${y})">
  ${path('M0 20L30 0L60 20V60H0Z', 'house')}
  ${box(9, 28, 13, 14, 'window', 1)}${box(33, 35, 15, 25, 'window', 1)}</g>`;

const cvPipes = [
  ['M78 120H135V85H394V125', 'supply', 'supply', 'flow'],
  ['M394 125H524V136H405V147H524V158H405V169H524V180H405V191H524V214H394', 'supply', 'ret', 'flow'],
  ['M394 214V259H77V193', 'ret', 'ret', 'flow'],
  ['M77 193H164V181H77V168H164V156H78V144H164V132H78V120', 'ret', 'supply', 'flow'],
];
const warmPipe = 'M36 116H91V130H469V116H524';
const coldPipe = 'M36 230H91V211H469V230H524';
const counterPipe = 'M524 230H469V211H91V230H36';

function cvArt() {
  return `${box(45, 70, 155, 165)}${box(58, 112, 127, 91, 'chamber')}
  ${box(368, 69, 173, 167, 'room')}${box(393, 116, 135, 93, 'shell')}
  ${part('ketel', label(55, 96, 'Cv-ketel') + path('M82 220Q92 202 103 220Q115 207 128 220Q142 202 154 220Z', 'burner'), 43, 69, 158, 169)}
  ${part('condens', box(103, 226, 44, 9, 'tray', 2) + '<g class="condensate"><circle cx="113" cy="219" r="3"/><circle cx="128" cy="225" r="3"/><circle cx="140" cy="217" r="3"/></g>' + label(48, 289, 'Condensafvoer') + path('M124 235V239H57V271', 'signal'), 44, 211, 161, 86)}
  ${part('thermostaat', box(425, 77, 109, 28, 'window') + label(434, 97, 'Thermostaat') + path('M425 94H418V48H175V70', 'signal'), 434, 72, 100, 38)}
  ${part('radiator', label(413, 230, 'Radiator') + arrows('M442 119V108 M471 119V108 M504 119V108'), 386, 112, 148, 127)}
  ${label(219, 72, 'Aanvoer')}${label(316, 283, 'Retour')}${label(207, 284, 'Pomp')}`;
}
function exchangerArt(p) {
  const plates = p.kind === 'plate'
    ? [141, 156, 171, 186, 201].map(y => path(`M110 ${y}l25 6 25 -6 25 6 25 -6 25 6 25 -6 25 6 25 -6 25 6 25 -6 25 6 25 -6 25 6`, 'plate')).join('')
    : path('M107 171H453', 'plate divider');
  return `${box(90, 92, 380, 151)}${box(105, 117, 350, 50, 'hot-space')}${box(105, 175, 350, 51, 'cold-space')}
  ${box(78, 99, 23, 137, 'manifold')}${box(459, 99, 23, 137, 'manifold')}
  ${part('wand', plates + arrows('M170 146V196 M280 146V196 M389 146V196'), 104, 139, 353, 64)}
  ${part('warm', label(29, 94, 'Warm in') + label(530, 94, 'Warm uit', 'end'), 21, 76, 514, 62)}
  ${part('koud', label(29, 263, p.kind === 'parallel' ? 'Koud in' : 'Koud uit') +
    label(530, 263, p.kind === 'parallel' ? 'Koud uit' : 'Koud in', 'end'), 21, 208, 514, 64)}
  ${label(280, 65, p.kind === 'plate' ? 'Plaatpakket · twee buurkanalen' : 'Wisselaar met scheidingswand', 'middle')}`;
}
function networkArt() {
  return `${path('M0 137H560V310H0Z', 'ground')}${path('M0 137H560', 'grade')}
  ${part('bron', box(23, 59, 104, 164) + path('M35 104Q75 72 115 104V195Q75 215 35 195Z', 'chamber') +
     path('M43 149Q66 103 88 149Q101 131 107 153H43Z', 'burner') + label(31, 83, 'Warmtebron'), 18, 53, 114, 173)}
  ${house(398, 51)}${house(475, 51)}${label(466, 40, 'Woningen', 'middle')}
  ${part('afleverset', box(406, 153, 66, 94) + path('M414 177L462 219M462 177L414 219', 'plate') +
    label(401, 267, 'Afleverset'), 398, 151, 96, 123)}
  ${part('leiding', path('M127 168H406', 'insulation') + arrows('M224 179V198 M309 179V198', 'loss') +
    label(231, 148, 'Aanvoer'), 132, 140, 269, 61)}
  ${part('retour', path('M127 229H406', 'insulation') + label(231, 260, 'Retour') +
    arrows('M224 237V254 M309 237V254', 'loss'), 127, 211, 279, 57)}
  ${label(146, 207, 'Netpomp')}${label(46, 266, 'Bodem')}`;
}
function solarArt() {
  return `${path('M24 161L137 65L250 161', 'roof')}
  ${part('collector', path('M54 129L112 78L176 110L120 158Z', 'panel') +
    path('M71 129L127 86M89 139L143 95M105 149L160 104', 'plate') + label(28, 183, 'Collector') +
    '<g class="sun"><circle cx="72" cy="54" r="15"/><path d="M72 31V24M72 77V83M49 54H42M95 54H102M55 37L50 32M89 38L96 32"/></g>' + arrows('M105 52L125 69 M133 54L154 81'), 33, 32, 167, 158)}
  ${part('vat', box(364, 95, 159, 159) + box(373, 106, 141, 137, 'tank-water', 30) +
    label(395, 123, 'Voorraadvat') + arrows('M461 153H497 M461 178H497 M450 201H486'), 358, 90, 171, 169)}
  ${part('spiraal', label(411, 226, 'Spiraal'), 370, 135, 111, 95)}
  ${part('pomp', label(237, 276, 'Pomp'), 220, 229, 75, 58)}
  ${valve(538, 144)}${label(556, 116, 'Afname', 'end')}${label(556, 262, 'Koud water in', 'end')}`;
}
const solarPipes = [
  ['M122 143L149 120L116 104L94 123L125 137L152 114L124 96L142 84', 'ret', 'collector', 'flow'],
  ['M142 84H290V145H379', 'collector', 'collector', 'flow'],
  ['M379 145H455Q465 145 465 153Q465 161 455 161H391Q382 161 382 169Q382 177 391 177H455Q465 177 465 185Q465 193 455 193H391V214H294', 'collector', 'ret', 'flow'],
  ['M294 214V248H69V143H122', 'ret', 'ret', 'flow'],
  ['M498 144H556', 'tank', 'tank', 'draw'],
  ['M556 236H498', 'cold', 'cold', 'draw'],
];
function airArt() {
  return `${box(23, 64, 230, 199, 'room')}${box(279, 62, 255, 201)}
  ${label(39, 92, 'Binnen')}${label(294, 92, 'Buiten')}
  ${part('verdamper', box(73, 118, 79, 87, 'cold-space') + label(29, 224, 'Verdamper', 'compact') +
    arrows('M27 146H70 M27 161H70 M27 176H70', 'cool'), 64, 113, 101, 116)}
  ${part('compressor', box(395, 113, 91, 56, 'chamber', 16) + label(426, 108, 'Compressor', 'middle'), 367, 93, 120, 78)}
  ${part('condensor', box(408, 176, 90, 52, 'hot-space') + label(459, 249, 'Condensor', 'middle') +
    arrows('M497 187H523 M497 202H523 M497 217H523'), 405, 171, 122, 85)}
  ${part('expansieventiel', label(282, 293, 'Expansieventiel', 'middle'), 211, 226, 149, 75)}
  ${label(184, 106, 'Damp · lage druk')}${label(278, 226, 'Vloeistof · hoge druk', 'compact')}`;
}
const airPipes = [
  ['M184 238H108V199H142V188H88V176H142V164H88V152H142V140H88V128H151', 'evaporator', 'evaporator', 'power'],
  ['M151 128H395V141H443', 'evaporator', 'evaporator', 'power'],
  ['M443 141H510V181H417V191H488V201H417V211H488V222H416V237', 'condenser', 'condenser', 'power'],
  // De vloeistof blijft warm tot het expansieventiel; pas daar dalen druk en temperatuur.
  ['M416 237H227', 'condenser', 'condenser', 'power'],
  ['M227 237H184V238', 'evaporator', 'evaporator', 'power'],
];

const art = {
  cv: () => [cvArt(), cvPipes,
    pump(249, 259) + valve(346, 85, true)],
  wisselaar: p => [exchangerArt(p), [
    [warmPipe, 'hot', 'hotOut', 'hotFlow'],
    [p.kind === 'parallel' ? coldPipe : counterPipe, 'cold', 'coldOut', 'coldFlow'],
  ], valve(49, 116) + valve(p.kind === 'parallel' ? 49 : 511, 230)],
  warmtenet: () => [networkArt(), [
    ['M84 113H108V168H435', 'source', 'arrival', 'flow'],
    ['M435 168V229H87V194', 'remoteReturn', 'sourceReturn', 'flow'],
    ['M448 214V184H458V130H427V110 M458 130H505V111', 'arrival', 'arrival', 'delivered'],
    ['M439 111V141H473V219H447 M517 111V141H473', 'remoteReturn', 'remoteReturn', 'delivered'],
  ], pump(173, 168) + valve(435, 205)],
  zonneboiler: () => [solarArt(), solarPipes, pump(262, 248)],
  airco: () => [airArt(), airPipes, pump(215, 164, 19) + pump(362, 191, 23) + pump(443, 141, 17) + valve(227, 237)],
};

const temperatureStops = [[8, 34, 105, 177], [35, 29, 137, 143], [55, 170, 123, 32], [85, 180, 59, 39]];
function temperatureColor(temp) {
  const high = temperatureStops.findIndex(([limit]) => temp < limit);
  const a = temperatureStops[Math.max(0, high - 1)];
  const b = temperatureStops[high] ?? temperatureStops.at(-1);
  if (high <= 0) return `rgb(${b.slice(1).join(' ')})`;
  const fraction = (temp - a[0]) / (b[0] - a[0]);
  const channels = a.slice(1).map((value, i) => Math.round(value + fraction * (b[i + 1] - value)));
  return `rgb(${channels.join(' ')})`;
}

function createPipe(svg, entry, index) {
  const [, start, end, rate] = entry;
  const curve = svg.querySelector(`#pipe-${index}`);
  const gradient = svg.querySelector(`#temp-${index}`);
  const length = curve.getTotalLength();
  const a = curve.getPointAtLength(0);
  const b = curve.getPointAtLength(length);
  // A return loop can start and end at nearly the same point. Use a horizontal
  // fallback so the temperature gradient remains visible on the whole part.
  const horizontal = Math.hypot(a.x - b.x, a.y - b.y) < 14;
  for (const [key, value] of Object.entries({ x1: a.x, y1: a.y, x2: horizontal ? a.x + 80 : b.x, y2: horizontal ? a.y : b.y })) {
    gradient.setAttribute(key, value);
  }
  const pointers = Array.from({ length: Math.max(1, Math.round(length / 75)) }, () => {
    const arrow = document.createElementNS(ns, 'path');
    arrow.setAttribute('d', 'M-4 -3L1 0L-4 3');
    arrow.setAttribute('class', 'flow-arrow');
    svg.querySelector('.flow').append(arrow);
    return arrow;
  });
  return { curve, length, pointers, gradient, start, end, rate };
}

export function mountDiagram(svg, id, p, title) {
  const [mechanism, pipes, overlay] = art[id](p);
  svg.setAttribute('aria-label', `Doorsnede ${title}`);
  svg.innerHTML = `<defs>
    <marker id="heat-tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8Z" fill="context-stroke"/></marker>
    ${pipes.map((_, i) => `<linearGradient id="temp-${i}" gradientUnits="userSpaceOnUse"><stop/><stop offset="100%"/></linearGradient>`).join('')}
  </defs>${mechanism}
  ${pipes.map(([d], i) => `<path class="pipe-edge" d="${d}"/><path class="pipe" id="pipe-${i}" d="${d}" stroke="url(#temp-${i})"/>`).join('')}
  <g class="flow"></g>${overlay}`;
  return pipes.map((entry, index) => createPipe(svg, entry, index));
}

export function updateDiagram(svg, pipes, id, p, m, focus) {
  const values = { ...p, ...m };
  for (const pipe of pipes) {
    const { gradient, start, end, rate } = pipe;
    gradient.children[0].setAttribute('stop-color', temperatureColor(values[start]));
    gradient.children[1].setAttribute('stop-color', temperatureColor(values[end]));
    pipe.speed = values[rate] || 0;
  }
  svg.classList.toggle('inactive', !(m.flow ?? m.power ?? 1));
  svg.classList.toggle('condensing', Boolean(m.condensing));
  if (id === 'zonneboiler') {
    svg.querySelector('.sun').style.opacity = 0.22 + 0.78 * p.sun / 1000;
    svg.querySelector('.tank-water').style.fill = `color-mix(in srgb, ${temperatureColor(m.tank)} 30%, white)`;
  }
  if (id === 'cv') svg.querySelector('.moving-valve').setAttribute('transform', `translate(0 ${-6 * p.valve})`);
  if (id === 'warmtenet') svg.querySelector('g[data-part="afleverset"] .plate').style.opacity = m.delivered > 0 ? 1 : 0.25;
  svg.querySelectorAll('[data-part]').forEach(node => node.classList.toggle('active-part', node.dataset.part === focus));
  svg.querySelectorAll('.transfer').forEach(node => {
    // Separate passive losses, solar incident energy and active heat transfer.
    const active = id === 'zonneboiler'
      ? node.closest('[data-part="collector"]') ? p.sun > 0 : m.collected > 0
      : (m.heat ?? m.power ?? m.loss) > 0;
    node.style.opacity = active ? 1 : 0;
  });
}

export function moveDiagram(svg, pipes, elapsed, id, fault) {
  for (const { curve, length, pointers, speed } of pipes) {
    pointers.forEach((arrow, i) => {
      arrow.style.display = speed > 0 ? '' : 'none';
      if (speed <= 0) return;
      const position = (i * length / pointers.length + 10 + elapsed * (14 + 42 * Math.min(speed, 1))) % length;
      const here = curve.getPointAtLength(position);
      const next = curve.getPointAtLength(Math.min(length, position + 1));
      const angle = Math.atan2(next.y - here.y, next.x - here.x) * 180 / Math.PI;
      arrow.setAttribute('transform', `translate(${here.x} ${here.y}) rotate(${angle})`);
    });
  }
  const speed = id === 'warmtenet' ? pipes[0].speed : pipes.at(-2)?.speed ?? pipes[0].speed;
  svg.querySelectorAll('.rotor').forEach((rotor, index) => {
    const slow = id === 'airco' && fault === 'airflow' && index === 1;
    rotor.setAttribute('transform', `rotate(${(elapsed * (speed || 0) * (slow ? 50 : 190)) % 360})`);
  });
}

export function caption(id, p, m) {
  if (id === 'cv') {
    if (m.heat <= 0) return `Cv-water staat stil of draagt geen warmte over. Kamer ${fmt(m.room)} °C.`;
    return `Aanvoer ${fmt(m.supply)} °C naar de radiator. Retour ${fmt(m.ret)} °C naar de ketel. ${m.condensing ? 'Het rookgas condenseert.' : 'Geen condensatiewinst.'}`;
  }
  if (id === 'wisselaar') return `Warm stroomt van links naar rechts. Koud stroomt ${p.kind === 'parallel' ? 'in dezelfde richting' : 'in de andere richting'}. Overdracht ${fmt(m.heat)} kW.`;
  if (id === 'warmtenet') return `Aanvoer bij de wijk ${fmt(m.arrival)} °C. De afleverset geeft ${fmt(m.delivered)} kW door. Beide netleidingen verliezen samen ${fmt(m.loss)} kW.`;
  if (id === 'zonneboiler') return `De circulatiepomp staat ${m.flow ? 'aan' : 'uit'}. Van de collector gaat ${fmt(m.collected)} kW naar het vat. Vatwater ${fmt(m.tank)} °C.`;
  return m.power ? `De verdamper neemt ${fmt(m.heatIn)} kW op uit de kamer. De condensor geeft buiten ${fmt(m.heatOut)} kW af.`
    : `Compressor en kringloop staan stil. Kamer ${fmt(m.room)} °C.`;
}
