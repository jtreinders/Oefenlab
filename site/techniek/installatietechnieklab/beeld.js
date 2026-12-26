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
  ['M164 144H192V85H394V125', 'supply', 'supply', 'flow'],
  ['M394 125H524V136H405V147H524V158H405V169H524V180H405V191H524V214H394', 'supply', 'ret', 'flow'],
  ['M394 214V259H90V193', 'ret', 'ret', 'flow'],
  ['M90 193H164V181H90V168H164V156H90V144H164', 'ret', 'supply', 'flow'],
];
const warmPipe = 'M36 116H91V130H469V116H524';
const coldPipe = 'M36 230H91V211H469V230H524';
const counterPipe = 'M524 230H469V211H91V230H36';

function cvArt() {
  // Zoals in een HR-ketel: de brander zit boven, het rookgas gaat langs de koudste buizen naar beneden en dan pas naar de afvoer.
  return `${box(45, 70, 163, 165)}${path('M54 218V34H76V206H174V218Z', 'flue')}${box(76, 98, 104, 114, 'chamber', 4)}${path('M77 201V211', 'opening')}
  ${box(368, 69, 173, 167, 'room')}${box(393, 116, 135, 93, 'shell')}
  ${part('ketel', label(214, 122, 'Cv-ketel') + path('M128 50V96', 'gasfeed') + box(92, 96, 76, 8, 'tray', 2) +
    path('M94 104Q100 128 106 104Q113 134 120 104Q128 138 136 104Q143 134 150 104Q158 128 166 104Z', 'burner') +
    label(96, 44, 'Gas + lucht', 'compact') + label(30, 26, 'Rookgas', 'compact'), 43, 69, 167, 169)}
  <g class="rookgas">${Array.from({ length: 16 }, () => '<circle r="3.4"/>').join('')}</g>
  ${part('condens', box(98, 224, 66, 9, 'tray', 2) + label(48, 289, 'Condensafvoer') + path('M104 233V240H57V271', 'signal'), 44, 211, 161, 86)}
  ${part('thermostaat', box(425, 77, 109, 28, 'window') + label(434, 97, 'Thermostaat') + path('M425 94H418V54H196V70', 'signal'), 434, 72, 100, 38)}
  ${part('radiator', label(413, 230, 'Radiator') + arrows('M442 119V108 M471 119V108 M504 119V108'), 386, 112, 148, 127)}
  ${label(219, 72, 'Aanvoer')}${label(316, 283, 'Retour')}${label(207, 284, 'Pomp')}`;
}
// Platenwisselaar: warm en koud stromen om en om door de kanalen tussen de platen.
const warmRows = [120, 156, 192], coldRows = [138, 174, 210];
const platePipes = [
  ['M452 210V138', 'cold', 'cold', 'coldFlow'], ['M524 230H452V210', 'cold', 'cold', 'coldFlow'],
  ['M108 138V210', 'coldOut', 'coldOut', 'coldFlow'],
  ...coldRows.map(y => [`M452 ${y}H108`, 'cold', 'coldOut', 'coldFlow']), ['M108 210V230H36', 'coldOut', 'coldOut', 'coldFlow'],
  ['M88 120V192', 'hot', 'hot', 'hotFlow'], ['M472 120V192', 'hotOut', 'hotOut', 'hotFlow'],
  ...warmRows.map(y => [`M88 ${y}H472`, 'hot', 'hotOut', 'hotFlow']),
  ['M36 116H88V120', 'hot', 'hot', 'hotFlow'], ['M472 120V116H524', 'hotOut', 'hotOut', 'hotFlow'],
];
function plateArt() {
  return `${box(66, 92, 428, 151)}
  ${part('wand', [111, 129, 147, 165, 183, 201, 219].map(y => path(`M128 ${y}H432`, 'plate')).join('') + label(280, 268, 'Dunne platen ertussen', 'middle'), 124, 104, 312, 122)}
  ${part('warm', label(29, 94, 'Warm in') + label(530, 94, 'Warm uit', 'end'), 21, 76, 514, 62)}
  ${part('koud', label(29, 263, 'Koud uit') + label(530, 263, 'Koud in', 'end'), 21, 208, 514, 64)}
  ${label(280, 65, 'Platenwisselaar · warm en koud om en om', 'middle')}`;
}
// De leidingen, temperatuurbaan en bewegende pijlen delen de paden hieronder.
function shellArt() {
  const hot = 'M146 36V149 Q146 188 181 195 S221 149 258 149 S303 195 339 195 S382 166 439 166 H524';
  const first = 'M524 116H155 Q131 116 113 134';
  const bend = 'M113 134 C72 172 72 185 113 213';
  const second = 'M113 213 Q131 230 155 230 H524';
  const body = `${box(103,79,340,175,'hot-space',45)}${box(432,97,53,151,'shell',12)}
    ${path('M113 105V132 M113 216V239 M435 92V108 M435 124V222 M435 239V246','plate')}
    ${path('M177 83V171 M259 175V251 M339 83V173','plate')}
    ${part('wand',arrows('M221 174V133 M365 177V214'),188,122,198,100)}
    ${part('warm',label(145,27,'Mantel in','middle')+label(524,150,'Mantel uit','end'),26,132,505,60)}
    ${part('koud',label(524,97,'Buis in','end')+label(524,254,'Buis uit','end'),441,80,87,192)}
    ${label(106,276,'Keerkamer')}${label(313,65,'Mantel met schotten','middle')}`;
  return [body,[
    [hot,'hot','hotOut','hotFlow',undefined,undefined,0],
    [first,'cold','tubeTurn','coldFlow',undefined,undefined,1],
    [bend,'tubeTurn','tubeTurn','coldFlow'],
    [second,'tubeTurn','coldOut','coldFlow',undefined,undefined,2],
  ],''];
}

function crossArt() {
  const rows = [106,139,172,205], cols = [176,239,302,365];
  const hot = [
    ['M34 155H116','hot','hot','hotFlow'],
    ['M116 155V106','hot','hot','hotBranch'],['M116 155V205','hot','hot','hotBranch'],
    ...rows.map((y,i)=>[`M116 ${y}H449`,'hot','hotOut','hotBranch',undefined,undefined,i]),
    ['M449 106V155','hotOut','hotOut','hotBranch'],['M449 205V155','hotOut','hotOut','hotBranch'],
    ['M449 155H524','hotOut','hotOut','hotFlow'],
  ];
  const cold = [
    ['M271 37V69','cold','cold','coldFlow'],
    ['M271 69H176','cold','cold','coldBranch'],['M271 69H365','cold','cold','coldBranch'],
    ...cols.map((x,i)=>[`M${x} 69V244`,'cold','coldOut','coldBranch',undefined,undefined,i+4]),
    ['M176 244H271','coldOut','coldOut','coldBranch'],['M365 244H271','coldOut','coldOut','coldBranch'],
    ['M271 244V283','coldOut','coldOut','coldFlow'],
  ];
  const body = `${box(108,79,348,152)}
    ${part('wand',arrows('M201 112L224 128 M264 145L287 161 M328 178L351 194'),188,95,195,119)}
    ${part('warm',label(33,137,'Warm in')+label(526,137,'Warm uit','end'),29,119,503,56)}
    ${part('koud',label(285,42,'Koud in')+label(284,275,'Koud uit'),259,27,83,261)}
    ${label(534,305,'Verticale buizen liggen vóór de horizontale','end')}`;
  return [body,[...hot,...cold],''];
}

function exchangerArt(p) {
  const plates = path('M107 171H453', 'plate divider');
  return `${box(90, 92, 380, 151)}${box(105, 117, 350, 50, 'hot-space')}${box(105, 175, 350, 51, 'cold-space')}
  ${box(78, 99, 23, 137, 'manifold')}${box(459, 99, 23, 137, 'manifold')}
  ${part('wand', plates + arrows('M170 146V196 M280 146V196 M389 146V196'), 104, 139, 353, 64)}
  ${part('warm', label(29, 94, 'Warm in') + label(530, 94, 'Warm uit', 'end'), 21, 76, 514, 62)}
  ${part('koud', label(29, 263, p.kind === 'parallel' ? 'Koud in' : 'Koud uit') +
    label(530, 263, p.kind === 'parallel' ? 'Koud uit' : 'Koud in', 'end'), 21, 208, 514, 64)}
  ${label(280, 65, 'Wisselaar met scheidingswand', 'middle')}`;
}
function networkArt() {
  return `${path('M0 137H560V310H0Z', 'ground')}${path('M0 137H560', 'grade')}
  ${part('bron', box(23, 59, 104, 164) + path('M35 104Q75 72 115 104V195Q75 215 35 195Z', 'chamber') +
     path('M43 149Q66 103 88 149Q101 131 107 153H43Z', 'burner') + label(31, 83, 'Warmtebron'), 18, 53, 114, 173)}
  ${house(398, 51)}${house(475, 51)}${label(466, 40, 'Woningen', 'middle')}
  ${part('afleverset', box(404, 151, 96, 98) + path('M440 176V221', 'plate divider') +
    label(401, 267, 'Afleverset') + label(402, 284, 'water mengt niet', 'compact'), 398, 146, 108, 144)}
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
// Zuigercompressor in het klein. De zuiger en de kleppen beweegt moveDiagram.
const compressor = () => `<g class="compressor">${box(424, 116, 38, 44, 'cylinder', 2)}<path class="gasdruk" d="M425 117H461V130H425Z"/>
  <path class="drijfstang" d="M443 140V164"/><rect class="zuiger" x="425" y="0" width="36" height="9"/>
  <path class="klep-in" d="M424 121V135"/><path class="klep-uit" d="M462 121V135"/></g>`;
function airArt() {
  return `${box(23, 64, 230, 199, 'room')}${box(279, 62, 255, 201)}
  ${label(39, 92, 'Binnen')}${label(294, 92, 'Buiten')}
  ${part('verdamper', box(73, 118, 79, 87, 'cold-space') + label(29, 224, 'Verdamper', 'compact') +
    arrows('M27 146H70 M27 161H70 M27 176H70', 'cool'), 64, 113, 101, 116)}
  ${part('compressor', box(400, 108, 86, 62, 'chamber', 12) + label(426, 103, 'Compressor', 'middle'), 367, 93, 120, 78)}
  ${part('condensor', box(408, 176, 90, 52, 'hot-space') + label(459, 249, 'Condensor', 'middle') +
    arrows('M497 187H523 M497 202H523 M497 217H523'), 405, 171, 122, 85)}
  ${part('expansieventiel', label(282, 293, 'Expansieventiel', 'middle'), 211, 226, 149, 75)}
  ${label(184, 106, 'Damp · lage druk')}${label(278, 226, 'Vloeistof · hoge druk', 'compact')}
  ${label(28, 286, '○ damp   ● vloeistof', 'compact')}`;
}
const airPipes = [
  ['M184 238H108V199H142V188H88V176H142V164H88V152H142V140H88V128H151', 'evaporator', 'evaporator', 'power', .2, 1],
  ['M151 128H420', 'evaporator', 'evaporator', 'power', 1, 1],
  ['M466 128H510V181H417V191H488V201H417V211H488V222H416V237', 'condenser', 'condenser', 'power', 1, 0],
  // De vloeistof blijft warm tot het expansieventiel; pas daar dalen druk en temperatuur.
  ['M416 237H227', 'condenser', 'condenser', 'power', 0, 0],
  ['M227 237H184V238', 'evaporator', 'evaporator', 'power', .2, .2],
];

const art = {
  cv: () => [cvArt(), cvPipes,
    pump(249, 259) + valve(346, 85, true) +
    `<g class="condensate">${Array.from({ length: 7 }, () => '<path d="M0 -5Q-4 1 0 4Q4 1 0 -5Z"/>').join('')}</g>`],
  wisselaar: p => p.kind === 'shell' ? shellArt() : p.kind === 'cross' ? crossArt() : p.kind === 'plate' ? [plateArt(), platePipes,
    valve(52, 116) + valve(511, 230)] : [exchangerArt(p), [
    [warmPipe, 'hot', 'hotOut', 'hotFlow'],
    [p.kind === 'parallel' ? coldPipe : counterPipe, 'cold', 'coldOut', 'coldFlow'],
  ], valve(49, 116) + valve(p.kind === 'parallel' ? 49 : 511, 230)],
  warmtenet: () => [networkArt(), [
    ['M84 113H108V168H421', 'source', 'arrival', 'flow'],
    ['M421 168V229', 'arrival', 'remoteReturn', 'flow'],
    ['M421 229H87V194', 'remoteReturn', 'sourceReturn', 'flow'],
    ['M439 111V141H486', 'huisRetour', 'huisRetour', 'delivered'],
    ['M517 111V141H486V229H459', 'huisRetour', 'huisRetour', 'delivered'],
    ['M459 229V168', 'huisRetour', 'huisWarm', 'delivered'],
    ['M459 168V128H427V110', 'huisWarm', 'huisWarm', 'delivered'],
    ['M459 128H505V111', 'huisWarm', 'huisWarm', 'delivered'],
  ], pump(173, 168) + valve(388, 168) + `<g class="over">${arrows('M431 184H449 M431 199H449 M431 214H449')}</g>`],
  zonneboiler: () => [solarArt(), solarPipes, pump(262, 248)],
  airco: () => [airArt(), airPipes, pump(215, 164, 19) + pump(362, 191, 23) + compressor() + valve(227, 237)],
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
  const [, start, end, rate, dampStart, dampEnd, profileIndex] = entry;
  const fase = dampStart === undefined ? null : [dampStart, dampEnd];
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
  const pointers = Array.from({ length: Math.max(1, Math.round(length / (dampStart === undefined ? 75 : 26))) }, () => {
    const arrow = document.createElementNS(ns, 'path');
    // Koudemiddel: een open bolletje is damp, een gevuld bolletje vloeistof.
    arrow.setAttribute('d', fase ? 'M-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0' : 'M-4 -3L1 0L-4 3');
    arrow.setAttribute('class', 'flow-arrow');
    svg.querySelector('.flow').append(arrow);
    return arrow;
  });
  return { curve, length, pointers, gradient, start, end, rate, fase, profileIndex };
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
  // Het huiswater wordt net iets minder warm dan het netwater: zonder verschil gaat er geen warmte over.
  const values = { ...p, ...m, huisWarm: m.arrival - 4, huisRetour: m.remoteReturn - 4, tubeTurn:m.profile?.[0]?.cold, hotBranch:p.hotFlow/4, coldBranch:p.coldFlow/4 };
  for (const pipe of pipes) {
    const { gradient, start, end, rate, profileIndex } = pipe;
    const profile = m.streamProfiles?.[profileIndex] ?? [values[start],values[end]];
    while (gradient.children.length < profile.length) gradient.append(document.createElementNS(ns,'stop'));
    while (gradient.children.length > profile.length) gradient.lastElementChild.remove();
    profile.forEach((value,i)=>{
      gradient.children[i].setAttribute('offset', i/(profile.length-1));
      gradient.children[i].setAttribute('stop-color', temperatureColor(value));
    });
    pipe.speed = values[rate] || 0;
  }
  svg.classList.toggle('inactive', !(m.flow ?? m.power ?? 1));
  svg.classList.toggle('condensing', Boolean(m.condensing));
  if (id === 'zonneboiler') {
    svg.querySelector('.sun').style.opacity = 0.22 + 0.78 * p.sun / 1000;
    svg.querySelector('.tank-water').style.fill = `color-mix(in srgb, ${temperatureColor(m.tank)} 30%, white)`;
  }
  if (id === 'cv') svg.querySelector('.moving-valve').setAttribute('transform', `translate(0 ${-6 * p.valve})`);
  if (id === 'warmtenet') svg.querySelector('.over').style.opacity = m.delivered > 0 ? 1 : 0;
  svg.querySelectorAll('[data-part]').forEach(node => node.classList.toggle('active-part', node.dataset.part === focus));
  svg.querySelectorAll('.transfer').forEach(node => {
    // Separate passive losses, solar incident energy and active heat transfer.
    const active = id === 'zonneboiler'
      ? node.closest('[data-part="collector"]') ? p.sun > 0 : m.collected > 0
      : (m.heat ?? m.power ?? m.loss) > 0;
    node.style.opacity = active ? 1 : 0;
  });
}

// Rookgas gaat van de vlam langs de buizen omlaag en via de afvoer naar buiten. Het koelt onderweg af.
function moveFlueGas(svg, elapsed) {
  const dots = svg.querySelectorAll('.rookgas circle');
  dots.forEach((dot, i) => {
    const f = (i / dots.length + elapsed * 0.09) % 1, x0 = 98 + (i * 37) % 66;
    const [x, y] = f < 0.42 ? [x0, 122 + 84 * f / 0.42] : f < 0.6 ? [x0 + (65 - x0) * (f - 0.42) / 0.18, 206] : [65, 206 - 172 * (f - 0.6) / 0.4];
    const koel = Math.min(1, f / 0.5);
    dot.setAttribute('cx', x); dot.setAttribute('cy', y);
    dot.style.fill = `rgb(${225 - 115 * koel} ${110 + 15 * koel} ${45 + 90 * koel})`;
  });
  const drops = svg.querySelectorAll('.condensate path');
  drops.forEach((drop, i) => {
    const f = (i / drops.length + elapsed * 0.35) % 1, y = f < 0.55 ? 202 : 202 + 20 * ((f - 0.55) / 0.45) ** 2;
    drop.setAttribute('transform', `translate(${100 + (i * 23) % 62} ${y}) scale(${Math.min(1, 0.3 + f * 1.4)})`);
  });
}

export function moveDiagram(svg, pipes, elapsed, id, fault) {
  for (const { curve, length, pointers, speed, fase } of pipes) {
    pointers.forEach((arrow, i) => {
      arrow.style.display = speed > 0 ? '' : 'none';
      if (speed <= 0) return;
      const position = (i * length / pointers.length + 10 + elapsed * (14 + 42 * Math.min(speed, 1))) % length;
      const here = curve.getPointAtLength(position);
      const next = curve.getPointAtLength(Math.min(length, position + 1));
      const angle = Math.atan2(next.y - here.y, next.x - here.x) * 180 / Math.PI;
      arrow.setAttribute('transform', `translate(${here.x} ${here.y}) rotate(${angle})`);
      if (fase) arrow.style.fill = (i * 0.618 + 0.3) % 1 < fase[0] + (fase[1] - fase[0]) * position / length ? 'none' : 'white';
    });
  }
  const speed = id === 'warmtenet' ? pipes[0].speed : pipes.at(-2)?.speed ?? pipes[0].speed;
  if (id === 'cv') moveFlueGas(svg, elapsed);
  if (id === 'airco') {
    const hoek = elapsed * (speed || 0) * 5, top = 135 - 9 * Math.cos(hoek), omlaag = Math.sin(hoek) > 0;
    svg.querySelector('.zuiger').setAttribute('y', top);
    svg.querySelector('.drijfstang').setAttribute('d', `M443 ${top + 8}L${443 + 7 * Math.sin(hoek)} 164`);
    svg.querySelector('.gasdruk').setAttribute('d', `M425 117H461V${top}H425Z`);
    svg.querySelector('.gasdruk').style.fill = `rgb(${omlaag ? '160 205 215' : `${190 + 40 * (144 - top) / 18} ${200 - 60 * (144 - top) / 18} 130`})`;
    svg.querySelector('.klep-in').setAttribute('d', omlaag && speed ? 'M424 121L433 131' : 'M424 121V135');
    svg.querySelector('.klep-uit').setAttribute('d', !omlaag && speed && top < 136 ? 'M462 121L471 131' : 'M462 121V135');
  }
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
  if (id === 'wisselaar' && p.kind === 'shell') return `De warme mantelstroom loopt om de schotten. Koud water keert links in de buis om. Overdracht ${fmt(m.heat)} kW.`;
  if (id === 'wisselaar' && p.kind === 'cross') return `Warm water gaat naar rechts. Koud water gaat omlaag in eigen buizen. Overdracht ${fmt(m.heat)} kW.`;
  if (id === 'wisselaar') return `Warm stroomt van links naar rechts. Koud stroomt ${p.kind === 'parallel' ? 'in dezelfde richting' : 'in de andere richting'}. Overdracht ${fmt(m.heat)} kW.`;
  if (id === 'warmtenet') return `Aanvoer bij de wijk ${fmt(m.arrival)} °C. De afleverset geeft ${fmt(m.delivered)} kW door. Beide netleidingen verliezen samen ${fmt(m.loss)} kW.`;
  if (id === 'zonneboiler') return `De circulatiepomp staat ${m.flow ? 'aan' : 'uit'}. Van de collector gaat ${fmt(m.collected)} kW naar het vat. Vatwater ${fmt(m.tank)} °C.`;
  return m.power ? `De verdamper neemt ${fmt(m.heatIn)} kW op uit de kamer. De condensor geeft buiten ${fmt(m.heatOut)} kW af.`
    : `Compressor en kringloop staan stil. Kamer ${fmt(m.room)} °C.`;
}
