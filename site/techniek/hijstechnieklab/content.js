import { crane, hoist, winch, lift, FLOOR } from './model.js';

export const number = (value, digits = 2) => value.toLocaleString('nl-NL', { maximumFractionDigits: digits });
const slider = (key, label, min, max, step, unit) => ({ key, label, min, max, step, unit });
const select = (key, label, options) => ({ key, label, options });
const log = (label, value, unit) => ({ label, value, unit });
const graph = (title, x, y, points, current, other = [], otherLabel = '') =>
  ({ title, x, y, points, current, other, otherLabel });
const steps = (...entries) => entries.map(([title, text, patch, target, id]) => ({ title, text, patch, target, id }));

function craneReport(kind, settings, result) {
  const reaction = value => value <= 0 ? 'Los' : !result.stable ? 'Geen evenwicht' : number(value, 1) + ' kN';
  return [
    log('Lastmoment om de as', result.payloadMoment, 'kN·m'),
    log('Moment last om rechter steun', result.tippingMoment, 'kN·m'),
    log('Momentreserve rechts', result.rightReserve, 'kN·m'),
    log('Steunreactie links', reaction(result.left)),
    log('Steunreactie rechts', reaction(result.right)),
    log('Zwaartepunt t.o.v. de as (rechts +)', result.center, 'm'),
    log('Virtuele massagrens', result.limit, 't'),
    log('Bepalende grens', result.limiting),
    ...(kind === 'mobile' ? [log('Horizontaal bereik', result.reach, 'm')] : []),
  ];
}

function craneGraph(kind, c, r) {
  const tower = kind === 'tower';
  const low = tower ? 4 : 9 * Math.cos(c.angle * Math.PI / 180);
  const high = tower ? 28 : 26 * Math.cos(c.angle * Math.PI / 180);
  const points = Array.from({ length: 49 }, (_, i) => {
    const x = low + (high - low) * i / 48;
    const s = tower ? { ...c, reach: x } : { ...c, length: 9 + 17 * i / 48 };
    return [x, crane(kind, s).limit];
  });
  return graph('Virtueel lastdiagram', 'Bereik (m)', 'Massa (t)', points, [r.reach, c.mass],
    [[low, c.mass], [high, c.mass]], 'Gekozen last');
}

const massCrane = slider('mass', 'Lastmassa', 0.5, 10, 0.1, 't');
const efficiency = slider('efficiency', 'Rendement', 0.55, 1, 0.05, '');
const load = slider('mass', 'Lastmassa', 20, 300, 10, 'kg');
const craneCaption = r => {
  if (!r.stable) return 'Het zwaartepunt valt buiten de steunen. De kraan kan zo niet rechtop in evenwicht blijven.';
  if (r.overloaded) return 'De steunen dragen nog, maar het lastmoment ligt boven de gekozen buiggrens.';
  return `De loodlijn van het zwaartepunt valt tussen de steunen. Op ${number(r.reach)} m bereik is het lastmoment om de as ${number(r.payloadMoment, 1)} kN·m.`;
};

export const labs = {
  tower: {
    title: 'Torenkraan',
    instruction: 'Hijs de kist naar de werkhoogte. Rijd daarna met de loopkat over de giek en volg het lastmoment.',
    note: 'De momentarm is de horizontale afstand tot de gekozen as. De hoogte van een stilhangende last telt hier niet mee.',
    initial: { mass: 2, reach: 10, ballast: 7 },
    fields: [massCrane, slider('reach', 'Positie loopkat', 4, 28, 0.5, 'm'), slider('ballast', 'Contragewicht', 2, 10, 0.5, 't')],
    target: slider('target', 'Doelhoogte haak', 0, 12, 0.5, 'm'),
    demo: ['Rijd naar de losplek', { reach: 22 }, 7],
    report: (c, r) => craneReport('tower', c, r),
    graph: (c, r) => craneGraph('tower', c, r),
    caption: craneCaption,
    examples: [
      ['Van dichtbij naar ver', steps(
        ['Hang de last dichtbij', 'De rode pijl is de zwaartekracht op de last. Meet de horizontale arm vanaf de mast.', { reach: 8, mass: 3, ballast: 7 }, 2, 'last-dichtbij'],
        ['Rijd de loopkat naar buiten', 'De kracht blijft gelijk. De arm wordt tweemaal zo groot en het lastmoment om de mast ook.', { reach: 16 }, 2, 'loopkat-buiten'],
        ['Verhoog de haak', 'De kabel wordt korter. Vergelijk het moment voor en na het hijsen: de horizontale arm blijft gelijk.', {}, 9, 'haak-hoger'],
      )],
      ['Tegenwicht en steun', steps(
        ['Weinig contragewicht', 'Het zwaartepunt Z is het gewogen gemiddelde van alle massaposities. Bekijk de loodlijn van Z.', { reach: 24, mass: 3.2, ballast: 2 }, 3, 'weinig-contragewicht'],
        ['Vergroot het contragewicht', 'Het zwaartepunt gaat naar links. De linker steun gaat meer dragen en de momentreserve rechts neemt toe.', { ballast: 9 }, 3, 'meer-contragewicht'],
        ['Lees het lastdiagram', 'De buiggrens hangt hier af van het lastmoment om de mast. Extra ballast verhoogt die grens niet.', { reach: 28 }, 3, 'lastdiagram'],
      )],
    ],
    limits: 'Vlak, statisch zijaanzicht op twee modelsteunen met een verzonnen buiggrens. De mast, het giekgewicht en de ballast zijn puntlasten. Geen funderingsankers, wind, zwenken, slingeren, schokbelasting of giekdoorbuiging.',
  },
  mobile: {
    title: 'Mobiele telescoopkraan',
    instruction: 'Zet de stempels uit, stel de telescoopgiek in en verplaats de last naar een hogere plek.',
    note: 'Een stempel brengt gewicht over op de grond. Zie de stempels in dit zijaanzicht als twee lijnen waar de kraan om kan kantelen.',
    initial: { mass: 2, length: 15, angle: 54, span: 5.2 },
    fields: [massCrane, slider('length', 'Gieklengte', 9, 26, 0.5, 'm'), slider('angle', 'Giekhoek', 22, 72, 1, '°'),
      slider('span', 'Afstand tussen stempels', 3.2, 8, 0.2, 'm')],
    target: slider('target', 'Doelhoogte haak', 0, 3, 0.25, 'm'),
    demo: ['Verplaats de last', { length: 21, angle: 43, span: 7.6 }, 2.5],
    report: (c, r) => craneReport('mobile', c, r),
    graph: (c, r) => craneGraph('mobile', c, r),
    caption: craneCaption,
    examples: [
      ['Telescoopgiek', steps(
        ['Meet het bereik', 'De giek staat schuin. Het bereik is de horizontale projectie van de gieklengte: L × cos(hoek).', { length: 18, angle: 55, mass: 2, span: 6 }, 1, 'bereik'],
        ['Schuif de giek uit', 'Bij gelijke hoek groeien het bereik en het lastmoment. De linker steun neemt minder gewicht op.', { length: 25 }, 1, 'giek-uitschuiven'],
        ['Zet de giek steiler', 'Dezelfde giek reikt horizontaal minder ver. Lees de nieuwe positie in het lastdiagram.', { angle: 69 }, 2.5, 'giek-steiler'],
      )],
      ['Stempels', steps(
        ['Begin dicht bij de rand', 'In dit voorbeeld draagt de rechter stempel bijna het hele gewicht. Volg de loodlijn van Z.', { length: 24, angle: 30, span: 4.2, mass: 2.1 }, 1, 'stempels-rand'],
        ['Schuif de stempels in', 'De rechter kantellijn komt dichterbij. Als Z voorbij die lijn ligt, komt de linker stempel los.', { span: 3.2 }, 1, 'stempels-in'],
        ['Vergroot de steunbreedte', 'De lijn waar de kraan om kan kantelen schuift naar buiten. De buiggrens kan nu bepalen waar het diagram ophoudt.', { span: 8 }, 2, 'stempels-breed'],
      )],
    ],
    limits: 'Statische 2D-opstelling met gelijkmatige giekmassa, star onderstel en vlakke vaste grond. De lengte verandert bij gelijkblijvende giekmassa. Geen bandenvering, zwenkhoek, bodemdruk, werksector, wind of telescoopvolgorde.',
  },
  hoist: {
    title: 'Takels en katrollen',
    instruction: 'Kies hoeveel kabeldelen de haak dragen. Trek de last omhoog en vergelijk kracht, kabelweg en arbeid.',
    note: 'De losse schijven bewegen met de last. Vaste schijven keren de trekrichting om. De gekleurde kabeldelen dragen samen het onderblok.',
    initial: { mass: 100, parts: 4, efficiency: 0.85 },
    fields: [load, select('parts', 'Dragende kabeldelen', [1, 2, 3, 4, 5, 6].map(n => [n, String(n)])), efficiency],
    target: slider('target', 'Doelhoogte last', 0, 1.5, 0.1, 'm'),
    demo: ['Trek de last omhoog', {}, 1.4],
    report: (c, r) => [log('Gewicht last', r.weight, 'N'), log('Trekkracht', r.pull, 'N'), log('Ideale trekkracht', r.ideal, 'N'),
      log('Verplaatste kabel', r.rope, 'm'), log('Mechanisch voordeel', r.advantage, '×'), log('Arbeid trekken', r.input / 1000, 'kJ'),
      log('Toename zwaarte-energie', r.output / 1000, 'kJ'), log('Verlies', (r.input - r.output) / 1000, 'kJ')],
    graph: (c, r) => {
      const counts = [1, 2, 3, 4, 5, 6];
      return graph('Trekkracht per takelconfiguratie', 'Dragende kabeldelen', 'Trekkracht (N)',
        counts.map(parts => [parts, hoist({ ...c, parts }).pull]), [c.parts, r.pull],
        counts.map(parts => [parts, hoist({ ...c, parts }).ideal]), 'Ideaal zonder verlies');
    },
    caption: (r, c) => `${c.parts} dragende kabeldelen. De last stijgt ${number(r.rope / c.parts)} m. De vrije kabel verplaatst ${number(r.rope)} m.`,
    examples: [
      ['Kracht en afstand', steps(
        ['Eén dragend kabeldeel', 'De vaste katrol verandert de trekrichting. De trekkracht is bij 100% rendement gelijk aan het gewicht.', { parts: 1, efficiency: 1 }, 0.5, 'een-kabeldeel'],
        ['Vier dragende kabeldelen', 'De ideale trekkracht is een kwart. Elk dragend stuk wordt evenveel korter zodra de last stijgt.', { parts: 4 }, 0.5, 'vier-kabeldelen'],
        ['Trek nog een halve meter hoger', 'Voor een halve meter extra hijshoogte gaat er 2 m kabel door de takel. Kracht × kabelweg blijft gelijk aan gewicht × stijghoogte.', {}, 1, 'halve-meter-hoger'],
      )],
      ['Verliezen meten', steps(
        ['Stel een ideale takel in', 'Drie gekleurde kabeldelen dragen de last. Bij een oneven aantal zit één uiteinde aan het bewegende blok.', { parts: 3, efficiency: 1 }, 0.8, 'ideale-takel'],
        ['Verlaag het rendement', 'Bij 75% rendement komt driekwart van de ingevoerde arbeid terecht in de zwaarte-energie van de last.', { efficiency: 0.75 }, 0.8, 'rendement'],
        ['Vergelijk de lijnen', 'De bovenste lijn toont de extra trekkracht. Het aantal kabeldelen bepaalt nog altijd hoeveel kabel je moet verplaatsen.', { parts: 6 }, 1.4, 'lijnen-vergelijken'],
      )],
    ],
    limits: 'Massaloze, onrekbare kabel, vaste geometrieverhouding en beweging op constante snelheid. Eén rendement voor de hele takel. Het model bepaalt geen aparte spanning per kabeldeel.',
  },
  winch: {
    title: 'Lieren',
    instruction: 'Kies een overbrenging en een kabellaag. Hijs de last en vergelijk snelheid met trekkracht.',
    note: 'De overbrengingsverhouding geeft aan hoeveel omwentelingen de motor maakt voor één omwenteling van de trommel.',
    initial: { mass: 150, ratio: 12, radius: 0.13, layer: 2, rpm: 70, efficiency: 0.8, torque: 52 },
    fields: [load, slider('ratio', 'Overbrengingsverhouding', 4, 24, 1, '∶1'), slider('radius', 'Straal eerste laag', 0.08, 0.18, 0.01, 'm'),
      slider('layer', 'Kabellaag', 1, 5, 1, ''), slider('rpm', 'Motortoerental', 25, 100, 5, 'omw/min'),
      slider('torque', 'Beschikbaar motorkoppel', 15, 70, 1, 'N·m'), efficiency],
    target: slider('target', 'Doelhoogte last', 0, 2.4, 0.1, 'm'),
    demo: ['Wikkel de kabel op', {}, 2],
    report: (c, r) => [log('Effectieve trommelstraal', r.effective, 'm'), log('Kabelbelasting', r.weight, 'N'),
      log('Nodig op de trommel', r.drumTorque, 'N·m'), log('Nodig aan de motor', r.motorTorque, 'N·m'),
      log('Virtuele trekkrachtgrens', r.maxPull, 'N'), log('Kabelsnelheid bij ingesteld toerental', r.speed, 'm/s'),
      log('Motorasvermogen bij hijsen', r.power, 'W')],
    graph: (c, r) => {
      const layers = [1, 2, 3, 4, 5];
      return graph('Motorkoppel per kabellaag', 'Kabellaag', 'Koppel (N·m)',
        layers.map(layer => [layer, winch({ ...c, layer }).motorTorque]), [c.layer, r.motorTorque],
        [[1, c.torque], [5, c.torque]], 'Beschikbaar motorkoppel');
    },
    caption: r => r.blocked ? 'De lier staat stil. De motor levert in deze proef te weinig koppel.' :
      `De kabel beweegt bij dit toerental met ${number(r.speed)} m/s. Elke trommelomwenteling verplaatst één omtrek aan kabel.`,
    examples: [
      ['Binnenste en buitenste laag', steps(
        ['Hijs vanaf laag 1', 'Kijk hoe de trommel draait. Koppel op de trommel = kabelkracht × effectieve straal.', { layer: 1, ratio: 12 }, 0.6, 'laag-1'],
        ['Kies laag 5', 'Op een grotere straal windt de trommel per omwenteling meer kabel op. De kabelsnelheid stijgt, maar er is meer koppel nodig.', { layer: 5 }, 1.2, 'laag-5'],
        ['Lees beide lijnen', 'Vergelijk het benodigde koppel per laag met wat de motor levert. De afstand tussen de lijnen geeft de koppelreserve.', { torque: 35 }, 1.8, 'lijnen-lier'],
      )],
      ['Overbrenging', steps(
        ['Probeer weinig vertraging', 'Een kleine verhouding vraagt veel koppel aan de motor. Volg het lastblok wanneer het koppel tekortschiet.', { ratio: 4, mass: 220, torque: 43, layer: 3 }, 0.6, 'weinig-vertraging'],
        ['Verhoog de verhouding', 'De trommel draait langzamer. De tandwielkast kan een groter trommelkoppel overbrengen.', { ratio: 16 }, 0.9, 'grotere-verhouding'],
        ['Vergelijk de snelheid', 'Het motortoerental bepaalt samen met de verhouding hoe snel de trommel draait. Een lager rendement verlaagt de trekkrachtgrens.', { efficiency: 0.65 }, 1.8, 'snelheid-lier'],
      )],
    ],
    limits: 'Enkele kabel, constante laag per rit, kabellaagdikte 2 cm, vaste overbrengingsverhouding en rendement. Je kijkt in de lengterichting van de assen; motor, tandwielkast en trommel zijn naast elkaar getekend. De motor is een vereenvoudigde doorsnede. Koppelvergelijking bij constante snelheid. Geen motorkarakteristiek, zijdelingse winding, rem, kabelsterkte of inschakelstroom.',
  },
  lift: {
    title: 'Bouwlift en personenlift',
    instruction: 'Kies een bouwlift of personenlift. Stuur de kooi naar een verdieping en volg snelheid en energie.',
    note: 'De bouwlift klimt met een tandwiel langs een vaste tandheugel. Bij de personenlift beweegt een tegengewicht in de andere richting.',
    initial: { drive: 'traction', mass: 300, counter: 1000, speed: 1.5, efficiency: 0.8, regen: true },
    fields: [select('drive', 'Aandrijving', [['rack', 'Bouwlift · tandheugel'], ['traction', 'Personenlift · tractie']]),
      slider('mass', 'Belading kooi', 0, 600, 25, 'kg'), slider('counter', 'Tegengewicht', 700, 1300, 25, 'kg'),
      slider('speed', 'Ingestelde topsnelheid', 0.5, 3, 0.1, 'm/s'), efficiency,
      select('regen', 'Remenergie terugleveren', [[true, 'Ja'], [false, 'Nee']])],
    target: select('target', 'Doelverdieping', [[0, 'Begane grond'], [1, 'Verdieping 1'], [2, 'Verdieping 2'], [3, 'Verdieping 3']]),
    demo: ['Rijd naar verdieping 3', {}, 3],
    report: (c, r) => [log('Hoogte kooi', r.height, 'm'), log('Kooi met lading', r.moving, 'kg'),
      log('Snelheid (+ omhoog)', r.velocity, 'm/s'), log('Aandrijfkracht (+ omhoog)', r.force, 'N'),
      log('Mechanisch vermogen (+ aandrijven)', r.mechanicalPower / 1000, 'kW'), log('Ritduur', r.duration, 's'),
      log('Verandering zwaarte-energie', r.potential / 1000, 'kJ'), log('Bewegingsenergie', r.kinetic / 1000, 'kJ'),
      log('Elektrisch afgenomen', r.drawn / 1000, 'kJ'),
      log('Elektrisch teruggeleverd', r.returned / 1000, 'kJ'), log('Energie als warmte', r.heat / 1000, 'kJ')],
    graph: (c, r, motion) => {
      const points = !r.duration ? [[0, 0], [1, 0]] : Array.from({ length: 37 }, (_, i) => {
        const t = r.duration * i / 36;
        return [t, lift(c, motion.from, motion.to, t).velocity];
      });
      return graph('Snelheid tijdens de rit', 'Tijd (s)', 'Snelheid (m/s)', points, [motion.elapsed, r.velocity]);
    },
    caption: (r, c) => `De kooi staat op ${number(r.height)} m. ${c.drive === 'rack' ?
      'Het tandwiel loopt langs de vaste tandheugel.' : 'Het tegengewicht beweegt tegengesteld aan de kooi.'}`,
    examples: [
      ['Bouwlift', steps(
        ['Bekijk het klimtandwiel', 'Het tandwiel grijpt in op de vaste tandheugel. De motor tilt de hele massa van kooi en lading.', { drive: 'rack', mass: 200 }, 1, 'klimtandwiel'],
        ['Bekijk de snelheid', 'De lift versnelt, rijdt een stuk gelijkmatig en remt af. De grafiek toont de snelheid op elk moment van de rit.', { speed: 1.5 }, 3, 'snelheid-lift'],
        ['Daal met dezelfde lading', 'De zwaarte-energie neemt af. Zonder teruglevering verdwijnt afgevoerde mechanische energie als warmte.', {}, 0, 'dalen-bouwlift'],
      )],
      ['Personenlift', steps(
        ['Even zware kooi en tegengewicht', 'Kooi en tegengewicht wisselen hoogte in gelijke mate. De verandering van de totale zwaarte-energie is dan nul.', { drive: 'traction', mass: 200, counter: 1000 }, 1, 'even-zwaar'],
        ['Verhoog de belading', 'De kooi is nu zwaarder. Tijdens stijgen is extra energie nodig om het verschil in gewicht op te tillen.', { mass: 450 }, 3, 'meer-belading'],
        ['Daal met teruglevering', 'De dalende kooi drijft bij remmend bedrijf de motor aan. Een deel van die energie komt terug als elektriciteit.', { regen: true }, 0, 'terugleveren'],
      )],
    ],
    limits: 'Ideale grip of tandingrijping, vaste versnelling van 0,8 m/s², kabel en draaiende delen zonder massa. Constant rendement en symmetrische rit. Geen deuren, vanginrichting, tegengewichtcompensatie, stand-byverbruik of echte liftregeling.',
  },
};

export function calculate(id, settings, motion) {
  if (id === 'lift') return lift(settings, motion.from, motion.to, motion.elapsed);
  if (id === 'hoist') return hoist({ ...settings, height: motion.height });
  if (id === 'winch') return winch({ ...settings, height: motion.height });
  return crane(id, settings);
}

export const START_TARGET = { tower: 7, mobile: 2, hoist: 0.8, winch: 1, lift: 2 };
export const START_HEIGHT = { tower: 1, mobile: 0.5, hoist: 0, winch: 0, lift: 0 };

// Volgorde van een ronde (#1423): eerst instellen, dan voorspellen, dan pas rekenen.
// T = een opdracht uit basisTaak (0, 1 of 2), V = een voorspelvraag uit voorspelTaak.
const VOLGORDE = {
  tower: ['T1', 'V0', 'T0', 'T2', 'V1', 'T0'],
  mobile: ['T1', 'V0', 'T0', 'T2', 'V1', 'T0'],
  hoist: ['T2', 'V0', 'T1', 'V1', 'T0', 'T1'],
  winch: ['T2', 'V0', 'T0', 'V1', 'T1', 'T0'],
  lift: ['T1', 'V0', 'T0', 'V1', 'T2', 'T0'],
};

export function makeTask(id, index, variation) {
  const soort = VOLGORDE[id][index % 6];
  const v = (index + variation) % 4;
  return soort[0] === 'V' ? voorspelTaak(id, Number(soort[1]), v) : basisTaak(id, Number(soort[1]), v);
}

// Voorspelvraag: de leerling kiest wat er gebeurt; daarna laat het model de nieuwe opstelling zien (after).
function voorspelTaak(id, nr, v) {
  const base = labs[id].initial;
  // De plaats van het goede antwoord wisselt per variant en per vraag.
  const draai = (lijst, n) => lijst.map((_, i) => lijst[(i + n) % lijst.length]);
  const keuze = (text, settings, after, answer, wrong, hint, reason) =>
    ({ text, settings, after, answer, choices: draai([answer, ...wrong.map(([t]) => t)], v + nr * 2 + Math.floor(Math.random() * 3)), wrongs: Object.fromEntries(wrong), hint, reason });
  const richting = (a, b) => Math.abs(b - a) < 1e-9 ? 'Blijft gelijk' : b > a ? 'Wordt groter' : 'Wordt kleiner';
  const drie = (a, b, fout) => {
    const goed = richting(a, b);
    return [goed, ['Wordt groter', 'Wordt kleiner', 'Blijft gelijk'].filter(k => k !== goed).map(k => [k, fout(k)])];
  };
  if (id === 'tower' && nr === 0) {
    const reach = [20, 22, 24, 26][v];
    const c = { ...base, mass: [3, 3.5, 4, 4.5][v], reach, ballast: [2, 2, 3, 3][v] };
    const stable = crane(id, c).stable;
    return keuze(`De loopkat staat op ${reach} m met ${number(c.mass)} t aan de haak. Valt de kraan om?`, c, c,
      stable ? 'Nee, hij blijft staan' : 'Ja, hij kantelt over de rechter steun',
      [[stable ? 'Ja, hij kantelt over de rechter steun' : 'Nee, hij blijft staan', stable
        ? 'Het contragewicht en het eigen gewicht houden het zwaartepunt nog tussen de steunen.'
        : 'Het zwaartepunt Z ligt rechts van de rechter steun. Dan kantelt de kraan om die steun.'],
      ['Ja, hij kantelt over de linker steun', 'De last hangt rechts. Een kraan kantelt naar de kant van de last, om de rechter steun.']],
      'Kijk waar het zwaartepunt komt: tussen de steunen of erbuiten?',
      stable ? 'Het zwaartepunt Z blijft tussen de steunen. De kraan blijft staan.' : 'Het zwaartepunt Z ligt buiten het steunvlak. De kraan kantelt om de rechter steun.');
  }
  if (id === 'tower') {
    const c = { ...base, mass: 2 + v / 2, reach: 10 + 2 * v };
    const verder = { ...c, reach: c.reach + 6 };
    const [goed, fout] = drie(crane(id, c).payloadMoment, crane(id, verder).payloadMoment,
      k => k === 'Blijft gelijk' ? 'De massa blijft gelijk, maar de arm wordt langer. Moment = kracht × arm.' : 'Een langere arm geeft juist een groter moment.');
    return keuze(`Je schuift de loopkat ${6} m verder naar buiten. Wat doet het lastmoment?`, c, verder, goed, fout,
      'Moment = kracht × arm. Welke van de twee verandert?', 'De arm wordt langer, dus het lastmoment wordt groter. De kraan komt dichter bij kantelen.');
  }
  if (id === 'mobile' && nr === 0) {
    const c = { ...base, length: 16 + 2 * v, angle: [30, 35, 40, 45][v] };
    const steil = { ...c, angle: c.angle + 20 };
    const [goed, fout] = drie(crane(id, c).reach, crane(id, steil).reach,
      k => k === 'Wordt groter' ? 'Een steilere giek wijst meer omhoog. De last komt dan dichter bij de kraan.' : 'Als de hoek verandert, verandert ook hoe ver de punt naar buiten steekt.');
    return keuze(`Je zet de giek ${20}° steiler. De lengte blijft gelijk. Wat doet het horizontale bereik?`, c, steil, goed, fout,
      'Stel je een ladder voor die steeds rechter tegen een muur staat.', 'Een steilere giek heeft een kleiner horizontaal bereik. Het lastmoment wordt ook kleiner.');
  }
  if (id === 'mobile') {
    const c = { ...base, length: 24, angle: 30, mass: [3.4, 3.8, 4.2, 4.6][v], span: 3.2 };
    const stable = crane(id, c).stable;
    return keuze(`De stempels staan maar ${number(c.span)} m uit elkaar. Er hangt ${number(c.mass)} t aan de haak. Blijft de kraan staan?`, c, c,
      stable ? 'Ja, hij blijft staan' : 'Nee, hij kantelt',
      [[stable ? 'Nee, hij kantelt' : 'Ja, hij blijft staan', stable ? 'Het zwaartepunt ligt nog net tussen de stempels.' : 'Het zwaartepunt komt buiten de stempels. Dan kantelt de kraan.']],
      'Hoe verder de stempels uit elkaar staan, hoe stabieler. Waar ligt het zwaartepunt?',
      stable ? 'Het zwaartepunt ligt binnen de stempels.' : 'Het zwaartepunt ligt buiten de stempels: de kraan kantelt. Zet de stempels verder uit.');
  }
  if (id === 'hoist') {
    const c = { ...base, mass: 80 + 20 * v, parts: 2, efficiency: 0.8 };
    const meer = { ...c, parts: 4 };
    if (nr === 0) {
      const [goed, fout] = drie(hoist(c).pull, hoist(meer).pull, k => k === 'Wordt groter' ? 'Meer dragende delen verdelen het gewicht. Elk deel draagt minder.' : 'Het gewicht wordt over meer kabeldelen verdeeld. Dat scheelt kracht.');
      return keuze('Je gaat van 2 naar 4 dragende kabeldelen. Wat doet de trekkracht?', c, meer, goed, fout,
        'Hoeveel kabeldelen dragen samen de last?', 'Met 4 delen draagt elk deel een kwart van het gewicht. De trekkracht halveert ongeveer.');
    }
    const h = 0.6;
    const [goed, fout] = drie(hoist({ ...c, height: h }).rope, hoist({ ...meer, height: h }).rope, k => k === 'Wordt kleiner' ? 'Minder kracht betaal je met meer kabel. Elk deel wordt korter.' : 'Elk dragend deel moet even veel korter worden als de hijshoogte.');
    return keuze(`Je gaat van 2 naar 4 dragende delen en hijst ${number(h)} m. Wat doet de lengte kabel die je trekt?`, c, meer, goed, fout,
      'Elk dragend kabeldeel wordt één hijshoogte korter.', 'Met 4 delen trek je 4 × de hijshoogte aan kabel. Minder kracht, meer weg: de arbeid blijft gelijk.');
  }
  if (id === 'winch') {
    const c = { ...base, mass: 100 + v * 20, layer: 1, ratio: 12, radius: 0.12 };
    if (nr === 0) {
      const vol = { ...c, layer: 4 };
      const [goed, fout] = drie(winch(c).drumTorque, winch(vol).drumTorque, k => k === 'Wordt kleiner' ? 'Een dikkere trommel is een langere arm. Dat geeft meer koppel.' : 'De straal van de trommel groeit met elke laag. Koppel = kracht × straal.');
      return keuze('De kabel wikkelt zich in vier lagen op de trommel. Wat doet het koppel op de trommel bij dezelfde last?', c, vol, goed, fout,
        'Koppel = kracht × straal. Wat doet een extra laag kabel met de straal?', 'Elke laag maakt de straal 2 cm groter. Bij dezelfde kracht wordt het koppel groter.');
    }
    const snel = { ...c, ratio: 20 };
    const [goed, fout] = drie(winch(c).speed, winch(snel).speed, k => k === 'Wordt groter' ? 'Een grotere overbrenging laat de trommel juist langzamer draaien.' : 'Bij een andere overbrenging draait de trommel anders snel.');
    return keuze('Je verandert de overbrenging van 12 : 1 naar 20 : 1. Wat doet de kabelsnelheid?', c, snel, goed, fout,
      'Bij 20 : 1 draait de motor 20 keer voor één trommelomwenteling.', 'De trommel draait langzamer, dus de kabel ook. In ruil daarvoor is minder motorkoppel nodig.');
  }
  // lift
  const c = { ...base, drive: 'traction', counter: 1000, mass: 200 + 25 * v };
  if (nr === 0) {
    const meer = { ...c, counter: 800 + c.mass };
    const [goed, fout] = drie(Math.abs(lift(c, 0, 2, 999).potential), Math.abs(lift(meer, 0, 2, 999).potential),
      k => k === 'Wordt groter' ? 'Het tegengewicht gaat omlaag als de kooi omhoog gaat. Dat helpt juist.' : 'Kooi en tegengewicht wisselen hoogte. Hoe dichter hun massa\'s bij elkaar, hoe minder verschil.');
    return keuze(`De kooi weegt 800 kg plus ${c.mass} kg lading. Je maakt het tegengewicht ${800 + c.mass} kg. Wat doet de energie die de motor bij stijgen moet leveren?`, c, meer, goed, fout,
      'Wat de kooi aan hoogte wint, verliest het tegengewicht.', 'Als kooi en tegengewicht even zwaar zijn, verandert de zwaarte-energie bijna niet. De motor hoeft dan weinig te tillen.');
  }
  const [goed, fout] = drie(lift(c, 0, 1, 999).duration, lift(c, 0, 3, 999).duration, k => k === 'Blijft gelijk' ? 'Een langere rit duurt langer, ook al is de topsnelheid gelijk.' : 'Een langere afstand kost meer tijd.');
  return { ...keuze('De lift gaat niet naar de 1e maar naar de 3e verdieping. Wat doet de ritduur?', c, c, goed, fout,
    'De lift versnelt en remt even lang. Wat verandert er dan?', 'Het stuk op topsnelheid wordt langer. De ritduur wordt groter.'), target: 3 };
}

function basisTaak(id, type, v) {
  const base = labs[id].initial;
  let c;
  let r;
  let task;
  const numeric = (text, answer, unit, hint, reason, tolerance = 0.0500001) =>
    ({ text, answer, unit, hint, reason, tolerance });
  const control = (text, key, initial, check, hint, reason) =>
    ({ text, key, initial, check, hint, reason });
  if (id === 'tower') {
    c = { ...base, mass: 2 + v / 2, reach: 10 + 2 * v };
    r = crane(id, c);
    task = [
      () => numeric('Bereken het lastmoment om de mastas in kN·m. Rond af op één decimaal.', r.payloadMoment, 'kN·m',
        'Zet de massa in ton om naar gewicht in kN met factor 9,81. Vermenigvuldig met het bereik.',
        `${number(c.mass)} × 9,81 × ${c.reach} = ${number(r.payloadMoment, 1)} kN·m.`),
      () => control('Verplaats de loopkat zodat het lastmoment halveert. Laat de massa gelijk.', 'reach', c.reach,
        x => x === c.reach / 2, 'M = F × arm. Welke van de twee kun je aanpassen?',
        `Met dezelfde last halveert het moment als het bereik naar ${c.reach / 2} m gaat.`),
      () => control('Voeg zo weinig mogelijk ballast toe tot het zwaartepunt tussen de steunen valt.', 'ballast', 2,
        x => crane(id, { ...c, ballast: x }).stable && !crane(id, { ...c, ballast: x - 0.5 }).stable,
        'Links van de mast werkt het contragewicht tegen het kantelen om de rechter steun.',
        'De eerste halve ton die de linker steun weer laat dragen is voldoende voor evenwicht. De buiggrens staat daar los van.'),
    ][type]();
    if (type === 2) {
      c = { ...c, mass: 3.4 + v * 0.2, reach: 24, ballast: 2 };
    }
  } else if (id === 'mobile') {
    c = { ...base, length: 16 + 2 * v, angle: [30, 45, 50, 60][v] };
    r = crane(id, c);
    task = [
      () => numeric('Bereken het horizontale bereik in meter. Rond af op één decimaal.', r.reach, 'm',
        'De giek is de schuine zijde. Gebruik de cosinus met graden.',
        `${c.length} × cos(${c.angle}°) = ${number(r.reach, 1)} m.`),
      () => control('Maak het horizontale bereik 25% tot 40% kleiner. Wijzig de giekhoek.', 'angle', c.angle,
        x => { const ratio = Math.cos(x * Math.PI / 180) / Math.cos(c.angle * Math.PI / 180); return ratio >= 0.6 && ratio <= 0.75; },
        'Welke hoek maakt de giek meer verticaal?', 'Een steilere giek heeft een kleinere horizontale projectie. Daardoor wordt ook het lastmoment kleiner.'),
      () => control('Zet de stempels precies ver genoeg uit om de linker stempel weer te belasten.', 'span', 3.2,
        x => crane(id, { ...c, span: x }).left > 0 && crane(id, { ...c, span: x - 0.2 }).left <= 0,
        'De helft van de afstand tussen stempels moet groter worden dan de horizontale positie van Z.',
        'De linker stempel draagt zodra de loodlijn van Z binnen de stempels valt. Verder uitschuiven vergroot de reserve.'),
    ][type]();
    if (type === 2) c = { ...c, length: 24 + v * 0.5, angle: 30, mass: 3.2 + v * 0.3, span: 3.2 };
  } else if (id === 'hoist') {
    c = { ...base, mass: 80 + 20 * v, parts: 2 + v, efficiency: 0.8 };
    const height = 0.5 + 0.2 * v;
    r = hoist({ ...c, height });
    task = [
      () => numeric('Hoeveel meter kabel moet je trekken voor de gekozen hijshoogte?', r.rope, 'm',
        'Elk dragend kabeldeel wordt één hijshoogte korter.', `${c.parts} × ${number(height)} = ${number(r.rope)} m.`, 0.01),
      () => numeric('Bereken de trekkracht in newton met dit rendement. Rond af op hele newton.', r.pull, 'N',
        'Deel het gewicht door het aantal dragende delen en daarna door het rendement.',
        `${c.mass} × 9,81 ÷ ${c.parts} ÷ ${number(c.efficiency)} ≈ ${number(r.pull, 0)} N.`, 0.51),
      () => control(`Kies zo weinig mogelijk dragende delen zodat de trekkracht hoogstens ${[320, 350, 390, 425][v]} N wordt.`,
        'parts', 1, x => hoist({ ...c, parts: x }).pull <= [320, 350, 390, 425][v] &&
          (x === 1 || hoist({ ...c, parts: x - 1 }).pull > [320, 350, 390, 425][v]),
        'Meer delen verlagen de trekkracht. Vergelijk je keuze ook met één deel minder.',
        'Deze takel blijft onder de krachtgrens. Met één dragend deel minder is de trekkracht te groot.'),
    ][type]();
    task.target = height;
  } else if (id === 'winch') {
    c = { ...base, mass: 100 + v * 20, layer: 2 + v, ratio: 10 + v, radius: 0.12 };
    r = winch(c);
    task = [
      () => numeric('Bereken het koppel op de trommel in N·m. Rond af op één decimaal.', r.drumTorque, 'N·m',
        'Elke extra laag voegt 2 cm toe aan de straal. Gebruik het gewicht als kabelkracht.',
        `${number(r.weight)} N × ${number(r.effective)} m = ${number(r.drumTorque, 1)} N·m.`),
      () => numeric('Welk koppel moet de motor leveren in N·m? Rond af op één decimaal.', r.motorTorque, 'N·m',
        'Deel het trommelkoppel door verhouding × rendement.',
        `${number(r.drumTorque)} ÷ (${c.ratio} × ${number(c.efficiency)}) ≈ ${number(r.motorTorque, 1)} N·m.`),
      () => control('Kies de kleinste overbrengingsverhouding waarbij de lier deze last kan hijsen.',
        'ratio', 4, x => !winch({ ...c, ratio: x }).blocked && winch({ ...c, ratio: x - 1 }).blocked,
        'Een grotere verhouding vraagt minder motorkoppel, maar maakt de kabel langzamer.',
        'Met deze verhouding blijft het benodigde koppel binnen wat de motor levert. Eén stap kleiner vraagt te veel.'),
    ][type]();
    if (type === 2) c = { ...c, ratio: 4, torque: 30 };
  } else {
    c = { ...base, counter: 1000 + 25 * v, mass: 325 + 25 * v };
    const floor = 1 + v % 3;
    r = lift(c, 0, floor, 999);
    task = [
      () => numeric('Bereken de verandering van de totale zwaarte-energie in kJ. Rond af op één decimaal.', r.potential / 1000, 'kJ',
        'Gebruik de beladen kooi (800 kg + lading) min het tegengewicht.',
        `(${r.moving} − ${r.counterMass}) × 9,81 × ${floor * FLOOR} m ÷ 1000 ≈ ${number(r.potential / 1000, 1)} kJ.`),
      () => control('Stel het tegengewicht zo in dat de totale zwaarte-energie na de rit gelijk blijft.',
        'counter', 900, x => x === 800 + c.mass, 'Hoe zwaar is de personenlift inclusief belading?',
        `Bij ${800 + c.mass} kg zijn kooi met lading en tegengewicht even zwaar. Wat de een wint aan zwaarte-energie, verliest de ander.`),
      () => numeric('Bereken de ritduur in seconden. Rond af op één decimaal.', r.duration, 's',
        'Versnelling is 0,8 m/s². Tijd per helling = topsnelheid ÷ versnelling. Bij deze rit wordt de topsnelheid bereikt.',
        `Tel tweemaal ${number(r.peak / 0.8)} s en de tijd op topsnelheid bij elkaar op: ${number(r.duration, 1)} s.`),
    ][type]();
    task.target = floor;
  }
  const hulp = rekenhulp(id, type, c, r, v);
  // Een denkfout die toevallig hetzelfde getal geeft (sin 45° = cos 45°), valt weg.
  if (hulp.fouten) hulp.fouten = hulp.fouten.filter(([w]) => Math.abs(w - task.answer) > 2 * task.tolerance);
  return { ...task, ...hulp, settings: c };
}

// Bij Met hulp: tussenstappen vóór een rekenopdracht. Bij een fout: gerichte feedback op veelgemaakte denkfouten.
// tussen = [{text, answer, unit, tolerance}]; fouten = [[waarde, uitleg]].
function rekenhulp(id, type, c, r, v) {
  const tol = (x, d) => Math.max(Math.abs(x) * 0.005, 0.5 * 10 ** -d + 1e-9);
  if (id === 'tower' && type === 0) {
    const F = c.mass * 9.81;
    return {
      tussen: [{ text: `Stap 1. Hoe groot is het gewicht van de last in kN? (${number(c.mass)} t, 1 t geeft 9,81 kN)`, answer: F, unit: 'kN', tolerance: tol(F, 1) + 0.05 }],
      fouten: [[c.mass * c.reach, 'Je vermenigvuldigt de massa met de arm. Reken eerst de massa om naar gewicht: × 9,81.'],
        [F, 'Dit is alleen het gewicht. Vermenigvuldig nog met de arm (het bereik).'],
        [c.mass * 1000 * 9.81 * c.reach, 'Je rekent in N·m. Het antwoord moet in kN·m: deel door 1000.']],
    };
  }
  if (id === 'mobile' && type === 0) {
    const cos = Math.cos(c.angle * Math.PI / 180);
    return {
      tussen: [{ text: `Stap 1. Hoe groot is cos(${c.angle}°)? Rond af op twee decimalen.`, answer: cos, unit: '', tolerance: 0.006 }],
      fouten: [[c.length * Math.sin(c.angle * Math.PI / 180), 'Je gebruikt de sinus. Die geeft de hoogte. Voor het horizontale bereik gebruik je de cosinus.'],
        [c.length * Math.cos(c.angle), 'Je rekenmachine staat op radialen. Zet hem op graden (DEG).']],
    };
  }
  if (id === 'hoist' && type === 1) {
    const W = c.mass * 9.81;
    return {
      tussen: [{ text: `Stap 1. Hoe groot is het gewicht van ${c.mass} kg in N?`, answer: W, unit: 'N', tolerance: 0.6 },
        { text: `Stap 2. Hoeveel N draagt één kabeldeel zonder verlies? (${c.parts} dragende delen)`, answer: W / c.parts, unit: 'N', tolerance: 0.6 }],
      fouten: [[W / c.parts, 'Dit is de kracht zonder verlies. Deel nog door het rendement: dan wordt de kracht groter.'],
        [W / c.parts * c.efficiency, 'Je vermenigvuldigt met het rendement. Door verlies moet je juist harder trekken: deel door het rendement.'],
        [W, 'Dit is het hele gewicht. Deel door het aantal dragende delen.']],
    };
  }
  if (id === 'hoist' && type === 0) {
    return { fouten: [[r.rope / c.parts, 'Dit is de hijshoogte. Elk dragend deel wordt zo veel korter: vermenigvuldig met het aantal delen.']] };
  }
  if (id === 'winch' && type === 0) {
    return {
      tussen: [{ text: `Stap 1. Hoe groot is de straal tot het midden van laag ${c.layer} in m? (eerste laag ${number(c.radius)} m, elke laag +0,02 m)`, answer: r.effective, unit: 'm', tolerance: 0.0006 },
        { text: `Stap 2. Hoe groot is de kabelkracht (het gewicht van ${c.mass} kg) in N?`, answer: r.weight, unit: 'N', tolerance: 0.6 }],
      fouten: [[r.weight * c.radius, 'Je rekent met de straal van de eerste laag. Tel 0,02 m per extra laag op.'],
        [c.mass * r.effective, 'Je vermenigvuldigt de massa. Reken eerst om naar gewicht: × 9,81.']],
    };
  }
  if (id === 'winch' && type === 1) {
    return {
      tussen: [{ text: 'Stap 1. Lees het koppel op de trommel af of reken het uit (gewicht × straal) in N·m.', answer: r.drumTorque, unit: 'N·m', tolerance: tol(r.drumTorque, 1) + 0.05 }],
      fouten: [[r.drumTorque / c.ratio, 'Je vergeet het rendement. Deel door verhouding × rendement.'],
        [r.drumTorque * c.ratio, 'De overbrenging vergroot het koppel naar de trommel toe. Het motorkoppel is dus kleiner: deel.']],
    };
  }
  if (id === 'lift' && type === 0) {
    return {
      tussen: [{ text: 'Stap 1. Hoeveel kg is de beladen kooi zwaarder dan het tegengewicht?', answer: r.deltaMass, unit: 'kg', tolerance: 0.5 }],
      fouten: [[r.potential, 'Je antwoord is in J. Deel door 1000 voor kJ.'], [r.moving * 9.81 * r.distance / 1000, 'Je vergeet het tegengewicht. Dat gaat omlaag terwijl de kooi stijgt.']],
    };
  }
  if (id === 'lift' && type === 2) {
    return { tussen: [{ text: 'Stap 1. Hoe lang duurt het optrekken tot topsnelheid in s? (topsnelheid ÷ 0,8 m/s²)', answer: r.peak / 0.8, unit: 's', tolerance: 0.06 }] };
  }
  return {};
}
