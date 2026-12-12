import { crane, hoist, winch, lift, FLOOR } from './model.mjs';

export const number = (value, digits = 2) => value.toLocaleString('nl-NL', { maximumFractionDigits: digits });
const slider = (key, label, min, max, step, unit) => ({ key, label, min, max, step, unit });
const select = (key, label, options) => ({ key, label, options });
const log = (label, value, unit) => ({ label, value, unit });
const graph = (title, x, y, points, current, other = [], otherLabel = '') =>
  ({ title, x, y, points, current, other, otherLabel });
const steps = (...entries) => entries.map(([title, text, patch, target]) => ({ title, text, patch, target }));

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
        ['Hang de last dichtbij', 'De rode pijl is de zwaartekracht op de last. Meet de horizontale arm vanaf de mast.', { reach: 8, mass: 3, ballast: 7 }, 2],
        ['Rijd de loopkat naar buiten', 'De kracht blijft gelijk. De arm wordt tweemaal zo groot en het lastmoment om de mast ook.', { reach: 16 }, 2],
        ['Verhoog de haak', 'De kabel wordt korter. Vergelijk het moment voor en na het hijsen: de horizontale arm blijft gelijk.', {}, 9],
      )],
      ['Tegenwicht en steun', steps(
        ['Weinig contragewicht', 'Het zwaartepunt Z is het gewogen gemiddelde van alle massaposities. Bekijk de loodlijn van Z.', { reach: 24, mass: 3.2, ballast: 2 }, 3],
        ['Vergroot het contragewicht', 'Het zwaartepunt gaat naar links. De linker steun gaat meer dragen en de momentreserve rechts neemt toe.', { ballast: 9 }, 3],
        ['Lees het lastdiagram', 'De buiggrens hangt hier af van het lastmoment om de mast. Extra ballast verhoogt die grens niet.', { reach: 28 }, 3],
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
        ['Meet het bereik', 'De giek staat schuin. Het bereik is de horizontale projectie van de gieklengte: L × cos(hoek).', { length: 18, angle: 55, mass: 2, span: 6 }, 1],
        ['Schuif de giek uit', 'Bij gelijke hoek groeien het bereik en het lastmoment. De linker steun neemt minder gewicht op.', { length: 25 }, 1],
        ['Zet de giek steiler', 'Dezelfde giek reikt horizontaal minder ver. Lees de nieuwe positie in het lastdiagram.', { angle: 69 }, 2.5],
      )],
      ['Stempels', steps(
        ['Begin dicht bij de rand', 'In dit voorbeeld draagt de rechter stempel bijna het hele gewicht. Volg de loodlijn van Z.', { length: 24, angle: 30, span: 4.2, mass: 2.1 }, 1],
        ['Schuif de stempels in', 'De rechter kantellijn komt dichterbij. Als Z voorbij die lijn ligt, komt de linker stempel los.', { span: 3.2 }, 1],
        ['Vergroot de steunbreedte', 'De lijn waar de kraan om kan kantelen schuift naar buiten. De buiggrens kan nu bepalen waar het diagram ophoudt.', { span: 8 }, 2],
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
        ['Eén dragend kabeldeel', 'De vaste katrol verandert de trekrichting. De trekkracht is bij 100% rendement gelijk aan het gewicht.', { parts: 1, efficiency: 1 }, 0.5],
        ['Vier dragende kabeldelen', 'De ideale trekkracht is een kwart. Elk dragend stuk wordt evenveel korter zodra de last stijgt.', { parts: 4 }, 0.5],
        ['Trek nog een halve meter hoger', 'Voor een halve meter extra hijshoogte gaat er 2 m kabel door de takel. Kracht × kabelweg blijft gelijk aan gewicht × stijghoogte.', {}, 1],
      )],
      ['Verliezen meten', steps(
        ['Stel een ideale takel in', 'Drie gekleurde kabeldelen dragen de last. Bij een oneven aantal zit één uiteinde aan het bewegende blok.', { parts: 3, efficiency: 1 }, 0.8],
        ['Verlaag het rendement', 'Bij 75% rendement komt driekwart van de ingevoerde arbeid terecht in de zwaarte-energie van de last.', { efficiency: 0.75 }, 0.8],
        ['Vergelijk de lijnen', 'De bovenste lijn toont de extra trekkracht. Het aantal kabeldelen bepaalt nog altijd hoeveel kabel je moet verplaatsen.', { parts: 6 }, 1.4],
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
        ['Hijs vanaf laag 1', 'Kijk hoe de trommel draait. Koppel op de trommel = kabelkracht × effectieve straal.', { layer: 1, ratio: 12 }, 0.6],
        ['Kies laag 5', 'Op een grotere straal windt de trommel per omwenteling meer kabel op. De kabelsnelheid stijgt, maar er is meer koppel nodig.', { layer: 5 }, 1.2],
        ['Lees beide lijnen', 'Vergelijk het benodigde koppel per laag met wat de motor levert. De afstand tussen de lijnen geeft de koppelreserve.', { torque: 35 }, 1.8],
      )],
      ['Overbrenging', steps(
        ['Probeer weinig vertraging', 'Een kleine verhouding vraagt veel koppel aan de motor. Volg het lastblok wanneer het koppel tekortschiet.', { ratio: 4, mass: 220, torque: 43, layer: 3 }, 0.6],
        ['Verhoog de verhouding', 'De trommel draait langzamer. De tandwielkast kan een groter trommelkoppel overbrengen.', { ratio: 16 }, 0.9],
        ['Vergelijk de snelheid', 'Het motortoerental bepaalt samen met de verhouding hoe snel de trommel draait. Een lager rendement verlaagt de trekkrachtgrens.', { efficiency: 0.65 }, 1.8],
      )],
    ],
    limits: 'Enkele kabel, constante laag per rit, kabellaagdikte 2 cm, vaste overbrengingsverhouding en rendement. De tandwielen in beeld tonen de aandrijflijn schematisch. Koppelvergelijking bij constante snelheid. Geen motorkarakteristiek, zijdelingse winding, rem, kabelsterkte of inschakelstroom.',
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
        ['Bekijk het klimtandwiel', 'Het tandwiel grijpt in op de vaste tandheugel. De motor tilt de hele massa van kooi en lading.', { drive: 'rack', mass: 200 }, 1],
        ['Bekijk de snelheid', 'De lift versnelt, rijdt een stuk gelijkmatig en remt af. De grafiek toont de snelheid op elk moment van de rit.', { speed: 1.5 }, 3],
        ['Daal met dezelfde lading', 'De zwaarte-energie neemt af. Zonder teruglevering verdwijnt afgevoerde mechanische energie als warmte.', {}, 0],
      )],
      ['Personenlift', steps(
        ['Even zware kooi en tegengewicht', 'Kooi en tegengewicht wisselen hoogte in gelijke mate. De verandering van de totale zwaarte-energie is dan nul.', { drive: 'traction', mass: 200, counter: 1000 }, 1],
        ['Verhoog de belading', 'De kooi is nu zwaarder. Tijdens stijgen is extra energie nodig om het verschil in gewicht op te tillen.', { mass: 450 }, 3],
        ['Daal met teruglevering', 'De dalende kooi drijft bij remmend bedrijf de motor aan. Een deel van die energie komt terug als elektriciteit.', { regen: true }, 0],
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

export function makeTask(id, index, variation) {
  const type = index % 3;
  const v = (index + variation) % 4;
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
  return { ...task, settings: c };
}
