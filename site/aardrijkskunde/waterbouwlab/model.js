export const gravity = 9.81;
export const density = 1000;
export const chamberArea = 2500;
export const polderArea = 2_000_000;

export function newLock(p) {
  return { level: sideLevel(p, p.direction), gate: null, ship: 'start', target: null };
}

const sideLevel = (p, side) => side === 'high' ? p.lift : 0;
const opposite = side => side === 'high' ? 'low' : 'high';
const equalLevel = (p, state, side) => Math.abs(state.level - sideLevel(p, side)) < 1e-8;

export function lockAction(p, state, action) {
  const destination = opposite(p.direction);
  switch (action) {
    case 'openLow':
    case 'openHigh': {
      const side = action === 'openHigh' ? 'high' : 'low';
      if (state.target !== null) return { message: 'Wacht tot de schuif dicht is.' };
      if (state.gate === side) return { message: 'Deze deur is al open.' };
      if (state.gate) return { message: 'Sluit eerst de andere deur.' };
      if (!equalLevel(p, state, side)) return { message: 'Maak eerst de waterstanden aan beide kanten van deze deur gelijk.' };
      return { gate: side, message: 'De deur is open. Het schip kan varen als het aan deze kant ligt.' };
    }
    case 'close':
      if (!state.gate) return { message: 'Beide deuren zijn al dicht.' };
      return { gate: null, message: 'Beide deuren zijn dicht. Gebruik een schuif om het kolkpeil te veranderen.' };
    case 'sail':
      if (state.ship === 'end') return { message: 'Het schip heeft zijn bestemming bereikt.' };
      if (state.ship === 'start' && state.gate === p.direction) return { ship: 'chamber', message: 'Het schip komt de kolk in.' };
      if (state.ship === 'chamber' && state.gate === destination) return { ship: 'end', message: 'Het schip verlaat de kolk. De schutting is voltooid.' };
      return { message: 'Open de deur voor de volgende vaarbeweging.' };
    case 'fill':
    case 'empty': {
      const side = action === 'fill' ? 'high' : 'low';
      if (state.gate) return { message: 'Sluit beide deuren voordat je een schuif opent.' };
      if (state.target !== null) return { message: 'Er staat al een schuif open.' };
      if (equalLevel(p, state, side)) return { message: 'De waterstanden zijn al gelijk.' };
      return { target: side, message: action === 'fill' ? 'Water stroomt van hoog naar de kolk.' : 'Water stroomt van de kolk naar laag.' };
    }
    default:
      return { message: 'Kies een bediening voor de sluis.' };
  }
}

export function lockAt(p, state, seconds) {
  if (state.target === null) return state;
  const targetLevel = sideLevel(p, state.target);
  const change = Math.sign(targetLevel - state.level) * p.flow * seconds / chamberArea;
  if (Math.abs(change) >= Math.abs(targetLevel - state.level)) {
    return { ...state, level: targetLevel, target: null, message: 'Peil gelijk. De schuif is dicht en de deur aan die kant kan open.' };
  }
  return { ...state, level: state.level + change };
}

export const soil = {
  fine: { label: 'Fijn zand', conductivity: 0.00005 },
  coarse: { label: 'Grof zand', conductivity: 0.0005 },
};

export function dike(p) {
  const length = p.width + p.cutoff * 2;
  const head = p.river - p.inside;
  const gradient = head / length;
  const pressure = density * gravity * p.river / 1000;
  const discharge = soil[p.soil].conductivity * 4 * gradient * 1000;
  const transportPossible = gradient >= 0.12 && p.exit === 'open';
  return { length, head, gradient, pressure, discharge, transportPossible };
}

// Didactic progression, in metres per model hour. The cap limits what the model draws,
// and the reach of the pipe is not a dike failure criterion.
export function pipeGrowth(p, metres, hours) {
  const { transportPossible, gradient, length } = dike(p);
  if (!transportPossible) return metres;
  const growth = (gradient - 0.12) * 12 * soil[p.soil].conductivity / soil.coarse.conductivity;
  return metres + Math.min(growth * hours, Math.max(0, length * 0.85 - metres));
}

export function polderFlows(p) {
  const rain = p.rain / 1000 * p.catchment / 3600 * polderArea;
  return { rain, input: rain + p.seepage, capacity: p.pumps * p.capacity };
}

export function newPolder() {
  return { level: -6.05, pumping: false, hours: 0, drained: 0 };
}

// Split a time step at the switch levels so the result does not depend on frame rate.
export function polderAt(p, state, hours) {
  const { input, capacity } = polderFlows(p);
  const high = p.target + 0.05;
  const low = p.target - 0.05;
  let { level, pumping, drained } = state;
  if (capacity === 0 || level <= low) pumping = false;
  if (capacity > 0 && level >= high) pumping = true;
  let remaining = hours;
  while (remaining > 1e-9) {
    const output = pumping ? capacity : 0;
    const speed = (input - output) * 3600 / polderArea;
    const switching = (pumping && speed < 0) || (!pumping && capacity > 0 && speed > 0);
    const switchLevel = pumping ? low : high;
    const untilSwitch = switching ? (switchLevel - level) / speed : Infinity;
    if (untilSwitch <= remaining) {
      level = switchLevel;
      remaining -= untilSwitch;
      drained += output * untilSwitch * 3600;
      pumping = !pumping;
    } else {
      level += speed * remaining;
      drained += output * remaining * 3600;
      remaining = 0;
    }
  }
  return { level, pumping, drained, hours: state.hours + hours };
}

export const treatmentSteps = ['Rooster', 'Voorbezinking', 'Beluchting', 'Nabezinking'];
export const tankVolumes = [0, 900, 4200, 1600];

export function treatment(p) {
  // Modelkeuze: het rooster vangt vooral grof vuil en haalt weinig organische stof weg (3%).
  // De voorbezinking haalt daarna ongeveer een derde van de rest weg.
  const fractions = [1, 0.97, 0.65];
  const inlet = p.concentration * p.flow / 1000;
  const hours = tankVolumes.map(volume => volume / p.flow);
  const bio = 1 - Math.exp(-0.45 * p.air * hours[2]);
  fractions.push(fractions.at(-1) * (1 - bio), fractions.at(-1) * (1 - bio) * (1 - 0.22 * Math.min(1, hours[3] / 2)));
  return { inlet, bio, hours, fractions, effluent: inlet * fractions.at(-1),
    concentration: p.concentration * fractions.at(-1) };
}

// Soorten polders: hoogte van het land door de tijd, in meter ten opzichte van NAP. Afgeronde lesmodellen.
export const polderTypes = {
  veen: { start: 1000, naam: 'Veenpolder' }, droog: { start: 1600, naam: 'Droogmakerij' }, klei: { start: 1300, naam: 'Zeekleipolder' },
};
export function polderLand({ soort, peil }, year) {
  const past = Math.min(year, 2025), later = Math.max(0, year - 2025);
  // Zee: ongeveer 0 tot 1900, daarna 2 mm per jaar; na 2025 gekozen op 6 mm per jaar.
  const sea = .002 * Math.max(0, past - 1900) + .006 * later;
  if (soort === 'veen') {
    // Voor de ontginning lag het veen 2 tot 3 m boven NAP. Nu daalt het gemiddeld 8 mm per jaar; bij een hoog peil de helft.
    const land = 2.3 - .0031 * Math.min(past - 1000, 900) - .008 * Math.max(0, past - 1900) - (peil === 'hoog' ? .004 : .008) * later;
    return { land, sea, rate: year < 1900 ? 3 : year < 2025 || peil === 'laag' ? 8 : 4 };
  }
  // Het water in de ringvaart wordt op peil gehouden, een paar decimeter onder NAP.
  if (soort === 'droog') return { land: -3.4 - .25 * Math.min(1, Math.max(0, (past - 1612) / 150)), sea: -.5, rate: year >= 1612 && year < 1762 ? 2 : 0, lake: year < 1612 };
  return { land: 1 - .7 * Math.min(1, (past - 1300) / 400), sea, rate: year < 1700 ? 2 : 0 };
}
export function polderTool(p, year) { // waarmee gaat het water weg?
  if (polderLand(p, year).lake) return 'nog niets';
  if (year < (p.soort === 'veen' ? 1450 : p.soort === 'klei' ? 1900 : 0)) return 'sluisje';
  return year < 1880 ? 'windmolen' : 'gemaal';
}

// Hoe gaat het water weg? Peil van de sloot in meter boven normaal, stroom in centimeter per uur. Lesmodel.
export const lozers = { sluis: 'Sluisje met klep', molen: 'Windmolen met scheprad', gemaal: 'Gemaal met pomp' };
export const opvoer = 1.6; // hoger dan dit krijgt het scheprad het water niet
export const buitenpeil = (p, t) => p.buiten + (p.werk === 'sluis' ? Math.cos(t / 12.4 * 2 * Math.PI) : 0); // eb en vloed
export function lozing(p, s) {
  const verschil = buitenpeil(p, s.t) - s.peil;
  if (s.peil <= -.3) return 0; // de sloot staat op zijn laagst
  if (p.werk === 'sluis') return verschil < -.02 ? 9 * Math.sqrt(-verschil) : 0;
  if (p.werk === 'molen') return p.wind >= 3 && verschil <= opvoer ? 1.1 * (p.wind - 1) : 0;
  return p.pomp === 'aan' ? 8 : 0;
}
export const newLozing = () => ({ t: 0, peil: .2, hoek: 0, weg: 0 });
export function lozingAt(p, state, hours) {
  const s = { ...state };
  for (let over = hours; over > 1e-9; over -= .05) {
    const dt = Math.min(.05, over), q = lozing(p, s);
    s.t += dt; s.peil = Math.max(-.31, Math.min(1.1, s.peil + (p.regen - q) * dt / 100)); s.weg += q * dt;
    s.hoek += dt * (p.werk === 'molen' ? (p.wind >= 3 ? p.wind * 14 : 0) : p.werk === 'gemaal' && p.pomp === 'aan' ? 260 : 0);
  }
  return s;
}
