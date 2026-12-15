export const crust = {
  oceaan: { label: 'Oceanische korst', thickness: 7 },
  land: { label: 'Continentale korst', thickness: 35 },
};

const radians = degrees => degrees * Math.PI / 180;

export function platesAt(p, millionYears) {
  const relative = p.leftSpeed + p.rightSpeed;
  const perpendicular = p.boundary === 'transform' ? 0 : Math.cos(radians(p.oblique));
  const parallel = p.boundary === 'transform' ? 1 : Math.sin(radians(p.oblique));
  const normalSpeed = relative * perpendicular;
  const slipSpeed = relative * parallel;
  const normalDistance = 10 * millionYears * normalSpeed;
  const slipDistance = 10 * millionYears * slipSpeed;
  const slipDirection = p.sense === 'reverse' ? -1 : 1;
  const oceanicLeft = p.leftCrust === 'oceaan';
  const oceanicRight = p.rightCrust === 'oceaan';
  let process = p.boundary === 'open' ? 'ridge' : 'transform';
  let subducting = null;
  if (p.boundary === 'open' && !(oceanicLeft && oceanicRight)) process = 'rift';
  if (p.boundary === 'close') {
    process = oceanicLeft || oceanicRight ? 'subduction' : 'collision';
    if (process === 'subduction') {
      subducting = oceanicLeft && oceanicRight ? p.olderOcean : oceanicLeft ? 'left' : 'right';
    }
  }
  return {
    process, subducting, normalSpeed, slipSpeed, normalDistance, slipDistance, slipDirection,
    leftDistance: 10 * millionYears * p.leftSpeed * perpendicular,
    rightDistance: 10 * millionYears * p.rightSpeed * perpendicular,
    slabDepth: subducting ? normalDistance * Math.sin(radians(p.dip)) : 0,
  };
}

export const waveSpeeds = { p: 6, s: 3.5 };

export function quakeAt(p, seconds) {
  const distance = Math.hypot(p.station, p.depth);
  const pArrival = distance / waveSpeeds.p;
  const sArrival = distance / waveSpeeds.s;
  return {
    distance, pArrival, sArrival,
    pRadius: seconds * waveSpeeds.p, sRadius: seconds * waveSpeeds.s,
    pReached: seconds >= pArrival, sReached: seconds >= sArrival,
  };
}

export const tsunamiDistance = { deep: 240_000, shelf: 40_000 };
const gravity = 9.81;

export function tsunamiAt(p, seconds) {
  const deepSpeed = Math.sqrt(gravity * p.ocean);
  const shelfSpeed = Math.sqrt(gravity * p.shelf);
  const deepTime = tsunamiDistance.deep / deepSpeed;
  const arrival = deepTime + tsunamiDistance.shelf / shelfSpeed;
  const sourceHeight = p.lift * 0.5;
  const shelfHeight = sourceHeight * (p.ocean / p.shelf) ** 0.25;
  const onShelf = seconds >= deepTime;
  const deepTravel = Math.min(tsunamiDistance.deep, deepSpeed * seconds);
  const shelfTravel = Math.min(tsunamiDistance.shelf, Math.max(0, seconds - deepTime) * shelfSpeed);
  return { deepSpeed, shelfSpeed, deepTime, arrival, sourceHeight, shelfHeight,
    onShelf, deepTravel, shelfTravel, atStation: sourceHeight > 0 && seconds >= arrival };
}
