import { axleRun, brakeDemo, espRun, loadRun, steeringRun, stoppingComparison, suspensionRun } from './model.js';

export const number = (x, digits = 1) => new Intl.NumberFormat('nl-NL', { maximumFractionDigits: digits }).format(Math.abs(x) < 1e-8 ? 0 : x);
const deg = scale => scale * 180 / Math.PI;
const mm = x => 1000 * x;
const series = (name, value, style = 0) => ({ name, value, style });
const graph = (title, unit, ...lines) => ({ title, unit, lines });
const pair = (title, unit, read) => graph(title, unit,
  series('Met ABS', s => read(s.on)), series('Zonder ABS', s => read(s.off), 1));

const brakes = (drum) => [
  graph('Remdruk', 'bar', series('Leidingdruk', s => s.bar)),
  graph('Krachten', 'N', ...(drum ? [
    series('Oplopende schoen', s => s.leading), series('Aflopende schoen', s => s.trailing, 1),
  ] : [series('Zuigerkracht per blok', s => s.pistonForce), series('Totale aandrukkracht', s => s.normal, 1)])),
  graph('Remkoppel', 'N·m', series('Koppel aan het wiel', s => s.torque)),
  graph('Wieltoerental', 'omw/min', series('Testwiel', s => s.omega * 60 / (2 * Math.PI))),
];

export const graphs = {
  schijfrem: brakes(false),
  trommelrem: brakes(true),
  abs: [
    pair('Voertuigsnelheid', 'km/h', s => 3.6 * s.v),
    pair('Wielslip', '%', s => 100 * s.slip),
    pair('Remdruk', 'bar', s => s.bar),
    pair('Remkracht per wiel', 'N', s => s.force),
  ],
  esp: [
    graph('Draaisnelheid auto (gieren)', '°/s',
      series('Met ESP', s => deg(s.on.yaw)), series('Zonder ESP', s => deg(s.off.yaw), 1),
      series('Stuurwens bij vrij rollen', s => deg(s.on.desired), 2)),
    graph('Hoek rijrichting t.o.v. lengteas', '°',
      series('Met ESP', s => deg(s.on.beta)), series('Zonder ESP', s => deg(s.off.beta), 1)),
    graph('Krachten met ESP', 'N', series('Dwarskracht vooras', s => s.on.front),
      series('Dwarskracht achteras', s => s.on.rear, 1), series('Remkracht op gekozen wiel', s => s.on.brake, 2)),
  ],
  sturen: [
    graph('Krachten op de tandheugel', 'N', series('Bestuurder', s => s.driver),
      series('Hulp', s => s.help, 1), series('Benodigd', s => s.demand, 2)),
    graph('Handkoppel', 'N·m', series('Aan het stuurwiel', s => s.handTorque)),
  ],
  vering: [
    graph('Verticale verplaatsing', 'mm', series('Carrosserie', s => mm(s.body)),
      series('Wiel', s => mm(s.wheel), 1), series('Weg', s => mm(s.road), 2)),
    graph('Krachten op de carrosserie', 'N', series('Veerkracht', s => s.springForce),
      series('Demperkracht', s => s.damperForce, 1)),
  ],
  ophanging: [
    graph('Verticale verplaatsing', 'mm', series('Carrosserie', s => mm(s.body)),
      series('Wiel links (opgelegd)', s => mm(s.leftRoad), 1), series('Wiel rechts (opgelegd)', s => mm(s.rightRoad), 2)),
    graph('Wielvlucht en rol', '°', series('Wiel links', s => s.leftCamber),
      series('Wiel rechts', s => s.rightCamber, 1), series('Carrosserierol (+ rechts omhoog)', s => deg(s.roll), 2)),
  ],
  gewicht: [
    graph('Last per as', 'N', series('Vooras', s => s.front), series('Achteras', s => s.rear, 1)),
    graph('Last per kant', 'N', series('Linkerwielen', s => s.left), series('Rechterwielen', s => s.right, 1)),
    graph('Snelheid', 'km/h', series('Auto', s => 3.6 * s.v)),
    graph('Afgelegde weg', 'm', series('Auto', s => s.x)),
    graph('Gebruikte grip', '%', series('Deel van de grens', s => s.used)),
  ],
};

export function simulation(id, settings) {
  switch (id) {
    case 'schijfrem':
    case 'trommelrem': return brakeDemo(id, settings);
    case 'abs': {
      const frames = stoppingComparison(settings);
      const stopIndex = frames.findIndex(s => s.on.stopTime !== null && s.off.stopTime !== null);
      return stopIndex === -1 ? frames : frames.slice(0, Math.max(50, stopIndex) + 1);
    }
    case 'esp': {
      const on = espRun(settings, true);
      const off = espRun(settings, false);
      return on.map((frame, i) => ({ t: frame.t, on: frame, off: off[i] }));
    }
    case 'sturen': return steeringRun(settings);
    case 'vering': return suspensionRun(settings);
    case 'ophanging': return axleRun(settings);
    case 'gewicht': return loadRun(settings);
  }
}

export function spatialContext(id, frames) {
  if (id === 'abs') {
    const final = frames.at(-1);
    const max = Math.max(final.on.x, final.off.x);
    const step = max < 20 ? 5 : max < 100 ? 10 : 50;
    return { distanceScale: Math.max(step, Math.ceil(max / step) * step) };
  }
  if (id === 'esp') {
    const points = frames.flatMap(({ on, off }) => [[on.x, on.y], [off.x, off.y], [on.refX, on.refY]]);
    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);
    const minX = Math.min(...xs);
    const maxY = Math.max(...ys);
    const width = Math.max(...xs) - minX;
    const height = maxY - Math.min(...ys);
    const scale = Math.min(458 / Math.max(1, width), 156 / Math.max(1, height));
    return { frames, minX, maxY: maxY + (156 / scale - height) / 2, scale };
  }
  return {};
}

const wheelNames = { linksvoor: 'linksvoor', rechtsvoor: 'rechtsvoor', linksachter: 'linksachter', rechtsachter: 'rechtsachter' };

export function readings(id, s) {
  switch (id) {
    case 'schijfrem': return [
      ['Remdruk', s.bar, 'bar'], ['Kracht per blok', s.pistonForce, 'N'], ['Remkoppel', s.torque, 'N·m'],
    ];
    case 'trommelrem': return [
      ['Remdruk', s.bar, 'bar'], ['Oplopende schoen', s.leading, 'N'], ['Aflopende schoen', s.trailing, 'N'], ['Remkoppel', s.torque, 'N·m'],
    ];
    case 'abs': return [
      ['Afstand met ABS', s.on.x, 'm'], ['Afstand zonder ABS', s.off.x, 'm'],
      ['Slip met ABS', 100 * s.on.slip, '%'], ['Slip zonder ABS', 100 * s.off.slip, '%'],
      ['Remdruk met ABS', s.on.bar, 'bar'], ['Remdruk zonder ABS', s.off.bar, 'bar'],
    ];
    case 'esp': return [
      ['Stuurwens (gier)', deg(s.on.desired), '°/s'], ['Gier met ESP', deg(s.on.yaw), '°/s'],
      ['Gier zonder ESP', deg(s.off.yaw), '°/s'], ['Remwiel', wheelNames[s.on.wheel] || 'Geen', ''],
    ];
    case 'sturen': return [
      ['Kracht bestuurder', s.driver, 'N'], ['Hulpkracht', s.help, 'N'], ['Handkoppel', s.handTorque, 'N·m'],
      ...(s.type === 'hydraulisch' ? [['Drukverschil', s.bar, 'bar']] : s.type === 'elektrisch' ? [['Motorstroom', s.current, 'A']] : []),
    ];
    case 'vering': return [
      ['Carrosserie', mm(s.body), 'mm'], ['Wiel', mm(s.wheel), 'mm'],
      ['Geschatte eigenfrequentie', s.naturalHz, 'Hz'],
    ];
    case 'ophanging': return [
      ['Wielvlucht links', s.leftCamber, '°'], ['Wielvlucht rechts', s.rightCamber, '°'],
      ['Rolhoek', deg(s.roll), '°'], ['Carrosserie omhoog', mm(s.body), 'mm'],
    ];
    case 'gewicht': return [
      ...(s.manoeuvre === 'bocht' ? [['Last linkerwielen', s.left, 'N'], ['Last rechterwielen', s.right, 'N']]
        : [['Last vooras', s.front, 'N'], ['Last achteras', s.rear, 'N']]),
      ['Gebruikte grip', s.used, '%'], ['Snelheid', 3.6 * s.v, 'km/h'],
      ...(s.manoeuvre === 'remmen' ? [['Reactieafstand', s.reactionDistance, 'm'], ['Remweg', s.brakeDistance, 'm'], ['Stopafstand', s.reactionDistance + s.brakeDistance, 'm']]
        : [s.manoeuvre === 'bocht' ? ['Straal van de bocht', s.radius, 'm'] : ['Versnelling', s.size, 'm/s²']]),
    ];
  }
}

export function describe(id, s) {
  switch (id) {
    case 'schijfrem': return s.bar > 0 ? 'De klauw klemt beide blokken tegen de schijf.' : 'Beide remblokken staan vrij.';
    case 'trommelrem': return s.bar > 0 ? 'De schoenen drukken naar buiten tegen de trommel.' : 'De veren houden de schoenen vrij van de trommel.';
    case 'abs': {
      const status = state => state.stopTime !== null ? 'stilstand' : state.slip >= 0.995 ? 'wiel geblokkeerd' : 'wiel draait';
      return `Met ABS ${status(s.on)}. Zonder ABS ${status(s.off)}. Ventiel met ABS: ${s.on.valve.toLowerCase()}.`;
    }
    case 'esp': return s.on.wheel ? `ESP remt ${wheelNames[s.on.wheel]}. De groene pijl toont waarheen de auto beweegt.` :
      'ESP remt geen wiel. De blauwe pijl toont de lokale stuurwens, de groene pijl de werkelijke rijrichting.';
    case 'sturen': return s.help > 1 ? `De stuurhulp duwt de tandheugel naar ${s.position < 0 ? 'links' : 'rechts'}.` : 'De stuurhulp levert nu geen kracht.';
    case 'vering': return `Het wiel staat ${number(mm(s.wheel))} mm en de carrosserie ${number(mm(s.body))} mm boven hun ruststand. Negatieve waarden liggen eronder.`;
    case 'ophanging': return `De carrosserie ${Math.abs(s.roll) < 1e-5 ? 'staat horizontaal' : s.roll > 0 ? 'helt naar links' : 'helt naar rechts'}. Negatieve wielvlucht betekent dat het wiel bovenaan naar binnen helt.`;
    case 'gewicht': {
      if (!s.busy) return s.stopped ? 'De auto staat stil. De lasten zijn weer verdeeld zoals in rust.'
        : s.manoeuvre === 'remmen' ? 'Je hebt het gevaar gezien, maar remt nog niet. De auto rijdt even hard door.' : 'De auto rijdt met vaste snelheid rechtuit.';
      if (s.tipping) return 'De linkerwielen dragen niets meer. De auto staat op het punt te kantelen.';
      const grens = s.short ? ' Alle grip is op: harder vragen helpt niet.' : '';
      return (s.manoeuvre === 'remmen' ? 'De neus duikt. De vooras draagt meer, de achteras minder.'
        : s.manoeuvre === 'optrekken' ? 'De achteras draagt meer, de vooras minder. Juist de voorwielen moeten trekken.'
          : 'De auto helt naar rechts. De rechterwielen dragen meer.') + grens;
    }
  }
}
