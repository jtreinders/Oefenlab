import {opp, kracht, snelheid} from '../hydraulieklab/kern.js';
import {zuigerweg} from '../motorenlab/kern.js';

export const atmospheric = 1.01325;
export function compressor(p, phase) {
  const swept = p.type === 'Schroefcompressor' ? 0.24 : 0.16;
  const clearance = swept * 0.05;
  const ratio = (p.pressure + atmospheric) / atmospheric;
  const exponent = 1.3;
  const f = phase % 1;
  if (p.type === 'Schroefcompressor') {
    // Eerste helft: de groef vult zich. Tweede helft: hij loopt vast tegen de perszijde en wordt evenredig korter.
    const volume = swept * (f < 0.5 ? f / 0.5 : (1 - f) / 0.5);
    const pressure = p.n && f > 0.5 ? Math.min(p.pressure + atmospheric, atmospheric * (swept / volume) ** exponent) : atmospheric;
    const temperature = (p.temp+273.15) * (pressure/atmospheric) ** ((exponent-1)/exponent) - 273.15;
    return {volume,pressure,temperature,
      intake:p.n*swept,state:!p.n?'Stilstand':f<0.5?'Aanzuigen':pressure<p.pressure+atmospheric?'Comprimeren':'Afvoeren'};
  }
  const volume = clearance + swept * zuigerweg(360*f) / 86;
  const compression = atmospheric * ((swept + clearance) / volume) ** exponent;
  const expansion = (p.pressure + atmospheric) * (clearance / volume) ** exponent;
  const suction = f < 0.5;
  const pressure = !p.n ? atmospheric : suction ? Math.max(atmospheric, expansion) : Math.min(p.pressure + atmospheric, compression);
  const temperature = (p.temp + 273.15) * (pressure / atmospheric) ** ((exponent - 1) / exponent) - 273.15;
  const intake = p.n * swept * Math.max(0, 1.05 - 0.05 * ratio ** (1 / exponent));
  return {volume, pressure, temperature, intake,
    state: !p.n ? 'Stilstand' : suction ? (expansion <= atmospheric ? 'Aanzuigen' : 'Expansie restlucht') : compression >= p.pressure + atmospheric ? 'Afvoeren' : 'Comprimeren'};
}

export function treatment(p) {
  const q = p.use + p.leak;
  const pressure = Math.max(0, Math.min(p.set, p.supply - (0.25 + 1.7 * p.dirt / 100) * (q / 600) ** 2));
  return {q, pressure, moisture: p.wet * (p.dryer === 'Aan' ? 0.08 : 0.52),
    buffer: pressure > 0 && q > 0 ? 50 * pressure / (atmospheric * q) * 60 : 0};
}

export function cylinder(p, phase) {
  const area = opp(p.d), annulus = area - opp(p.d * 0.45);
  const extend = p.direction === 'Uitschuiven';
  const single = p.type === 'Enkelwerkend';
  const stroke = p.stroke / 1000;
  const spring = single ? 95 : 0;
  const force = extend ? kracht(p.pressure, area) - spring : single ? spring : kracht(p.pressure, annulus);
  const moving = force > p.load && (single && !extend || p.q > 0);
  const speed = moving ? (single && !extend ? 0.13 : snelheid(p.q, extend ? area : annulus)) : 0;
  const elapsed = phase;
  const coast = stroke * 0.82;
  const cushion = p.type === 'Met einddemping';
  const damped = cushion && elapsed * speed > coast;
  const travel = Math.min(stroke, damped ? coast + (elapsed * speed - coast) * 0.27 : elapsed * speed);
  return {area, annulus, force: Math.max(0, force), net: force - p.load,
    speed: travel >= stroke ? 0 : speed * (damped ? 0.27 : 1), position: 1000 * (extend ? travel : stroke - travel), extend, travel};
}

export const ports = {
  '2/2 (NC)': ['1', '2'],
  '3/2 (NC)': ['1', '2', '3'],
  '5/2': ['1', '2', '3', '4', '5'],
  '5/3 (gesloten midden)': ['1', '2', '3', '4', '5']
};
export function valve(p) {
  const right = p.position === 'B';
  switch (p.type) {
    case '2/2 (NC)': return right ? [['1', '2']] : [];
    case '3/2 (NC)': return right ? [['1', '2']] : [['2', '3']];
    case '5/2': return right ? [['1', '4'], ['2', '3']] : [['1', '2'], ['4', '5']];
    case '5/3 (gesloten midden)': return p.position === 'Midden' ? [] : valve({...p, type: '5/2'});
    case 'Terugslag': return right ? [] : [['1', '2']];
    case 'Smoor': return p.open > 0 ? [right ? ['2', '1'] : ['1', '2']] : [];
    default: return right ? [['2', '1']] : p.open > 0 ? [['1', '2']] : [];
  }
}

export const objects = {'Glasplaat': [2, 0.04], 'Karton': [0.8, 0.7], 'Staalplaat': [6, 0.08], 'Ruwe steen': [3, 1.9]};
export function vacuum(p) {
  const [mass, surfaceLeak] = objects[p.object];
  // Bij loslaten is de voeding dicht en stroomt er weer buitenlucht in de nap.
  const delta = p.action === 'Laat los' ? 0 : Math.min(82, 16 * p.supply) / (1 + surfaceLeak + p.leak);
  const area = opp(p.d) / 10000;
  const theory = delta * 1000 * area;
  const practical = theory * 0.5;
  return {delta, absolute: atmospheric * 100 - delta, theory, practical, weight: mass * 9.81, porous: surfaceLeak > 0.5, held: practical >= mass * 9.81};
}

// Debiet is het kenmerkende vrije-luchtverbruik in de betreffende meetfase.
export const faults = [
  {cause:'Lekkende leiding', meters:[6,3.2,460,'Halfweg','Uit'],target:0.49,duration:1.6},
  {cause:'Geblokkeerd ventiel', meters:[6,0,0,'In','Uit'],target:0,duration:0.7},
  {cause:'Onvoldoende toevoerdruk', meters:[1.4,1.3,95,'In','Uit'],target:0,duration:0.7},
  {cause:'Defecte eindstandsensor', meters:[6,5.8,0,'Uit','Uit'],target:1,duration:0.9},
  {cause:'Te sterk gesmoord', meters:[6,5.7,18,'Na 8 s uit','Aan'],target:1,duration:8},
  {cause:'Mechanisch geblokkeerde cilinder', meters:[6,5.8,0,'Halfweg','Uit'],target:0.5,duration:0.45}
];
export function diagnoseMotion(caseId,elapsed,stroke) {
  const {target,duration}=faults[caseId];
  const fraction=Math.min(1,Math.max(0,elapsed/duration));
  return {position:fraction*target*stroke, speed:fraction<1&&elapsed>0?target*stroke/1000/duration:0};
}
