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
