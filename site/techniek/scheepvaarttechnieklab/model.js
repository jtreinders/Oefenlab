import {G} from '../hydraulieklab/kern.js';
import {vaporPressure} from '../pompenlab/model.js';

const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const rad = Math.PI / 180;
export const hulls = {
  Vrachtschip: {height: 12, flare: .22},
  Tanker: {height: 14, flare: .10},
  Containerschip: {height: 13, flare: .35}
};

export function flotation(p) {
  const {height, flare} = hulls[p.type];
  const mass = 1000 * (p.ship + p.cargo);
  const displaced = Math.min(mass / p.rho, p.volume);
  const relative = displaced / p.volume;
  const draft = height * (Math.sqrt(1 + 4 * flare * relative * (1 + flare)) - 1) / (2 * flare);
  return {draft, displaced, lift: p.rho * G * displaced / 1e6, weight: mass * G / 1e6,
    margin: (p.rho * p.volume - mass) / 1000, height, afloat: mass <= p.rho * p.volume};
}

export function stability(p) {
  const rho = 1025;
  const width = 25;
  const fill = p.fill / 100;
  const tankMass = rho * 24 * 19 * 4 * fill;
  const mass = 9e6 + 1000 * p.cargo + tankMass;
  const volume = mass / rho;
  const draft = volume / (120 * width);
  const kb = draft / 2;
  const bm = (120 * width ** 3 / 12) / volume;
  const kg = (9e6 * 5 + p.cargo * 1000 * p.height + tankMass * (1 + 2 * fill)) / mass;
  const fsc = fill > 0 && fill < 1 ? (24 * 19 ** 3 / 12) / volume : 0;
  const gm = kb + bm - kg - fsc;
  const shift = p.cargo * 1000 * p.offset / mass;
  const angle = p.heel * rad;
  const gz = gm * Math.sin(angle) - shift * Math.cos(angle);
  return {draft, kb, km: kb + bm, kg, fsc, gm, shift, gz, moment: mass * G * gz / 1e6, weight: mass * G / 1e6};
}

export const ballastStart = () => ({fore:.35, aft:.35});
export function ballast(p, state = ballastStart()) {
  const tankCapacity = 850;
  const {fore, aft} = state;
  const ballastMass = (fore + aft) * tankCapacity;
  const mass = 8800 + p.cargo + ballastMass;
  const draft = mass / (1.025 * 2200);
  const trim = (p.cargo * p.offset + tankCapacity * 38 * (fore - aft)) / 93000;
  const kg = (8800 * 6 + p.cargo * 10 + ballastMass * 2) / mass;
  const slack = [fore,aft].filter(level => level > 0 && level < 1).length;
  const gm = draft / 2 + 82000 * 1.025 / mass - kg - slack * .22;
  const auto = p.mode === 'Automatisch';
  const bias = p.cargo * p.offset / (tankCapacity * 38);
  const targetFore = clamp(p.target / 100 - bias / 2, 0, 1);
  const targetAft = clamp(p.target / 100 + bias / 2, 0, 1);
  const command = (level, target, manual) => clamp(auto ? 5 * (target - level) : manual / 100, -1, 1);
  const allowed = (level, rate) => level === 0 && rate < 0 || level === 1 && rate > 0 ? 0 : rate;
  return {fore, aft, ballastMass, draft, trim, gm,
    qFore: allowed(fore, command(fore, targetFore, p.fore)) * p.pump / 2,
    qAft: allowed(aft, command(aft, targetAft, p.aft)) * p.pump / 2};
}
export function ballastStep(p, s, dt) {
  const r = ballast(p,s);
  return {fore: clamp(s.fore + r.qFore * dt / 850,0,1), aft: clamp(s.aft + r.qAft * dt / 850,0,1)};
}

export function screw(p) {
  const sign = p.direction === 'Achteruit' ? -1 : 1;
  const fixed = p.pitchMode === 'Vaste spoed';
  const pitch = fixed ? sign * 24 : p.pitch * sign;
  const rotation = p.rpm * (fixed ? sign : 1);
  const n = Math.abs(rotation) / 60;
  const j = n ? p.speed / (n * p.diameter) : 0;
  const kt = Math.max(0, .34 * Math.abs(pitch) / 30 - .18 * j);
  const f = Math.sign(pitch) * 1025 * n ** 2 * p.diameter ** 4 * kt;
  const torque = 1025 * n ** 2 * p.diameter ** 5 * (.012 + .041 * Math.abs(pitch) / 30);
  const power = 2 * Math.PI * n * torque;
  const useful = Math.abs(f) * p.speed;
  return {pitch, rotation, j, thrust:f / 1000, torque:torque / 1000, power:power / 1000,
    efficiency: power ? 100 * useful / power : 0};
}

export function cavitation(p) {
  const tip = Math.PI * p.diameter * p.rpm / 60;
  const drop = .42 * .5 * 1025 * tip ** 2 / 1000;
  const local = p.pressure - drop;
  const vapor = vaporPressure(p.temp);
  const index = clamp((vapor - local) / 65, 0, 1);
  return {tip, drop, local, vapor, index, loss: 28 * index, vibration: 100 * index ** .7,
    sigma: tip ? (p.pressure - vapor) / (.5 * 1025 * tip ** 2 / 1000) : null};
}

export function bladePressure(p, percentage) {
  const x = percentage / 100;
  const depression = Math.exp(-((x - .38) ** 2) / .046);
  return p.pressure - cavitation(p).drop * depression;
}

export const maneuverStart = p => ({x:0,y:0,heading:0, trail:[], speed:p.speed, brake:false});
export function maneuver(p, s = maneuverStart(p)) {
  const speed = s.speed;
  const rudderForce = .5 * 1025 * speed ** 2 * 18 * Math.sin(p.rudder * rad) * (p.mode === 'Azimut' ? 0 : 1);
  const bowForce = p.bow * 350 * Math.max(0, 1 - speed / 4);
  const azimuth = p.mode === 'Azimut' ? 75000 * Math.sin(p.rudder * rad) : 0;
  const moment = 42 * rudderForce + 38 * bowForce + 42 * azimuth;
  const yaw = moment / 2.4e8;
  const braking = .045 + p.brake / 100 * .32;
  return {speed, rudderForce:rudderForce/1000, bowForce:bowForce/1000, azimuth:azimuth/1000, moment:moment / 1e6,
    yaw, diameter:Math.abs(yaw) > .0001 ? 2 * speed / Math.abs(yaw) : null,
    stop: speed ** 2 / (2 * braking), braking, ...s};
}
export function maneuverStep(p,s,dt,time) {
  const r = maneuver(p,s);
  const speed = Math.max(0, s.speed - (s.brake ? r.braking * dt : 0));
  const heading = s.heading + r.yaw * dt;
  const x = s.x + speed * Math.cos(heading) * dt;
  const y = s.y + (speed * Math.sin(heading) + r.bowForce / 90) * dt;
  const trail = Math.floor(time*2) !== Math.floor((time-dt)*2) ? [...s.trail.slice(-89),[x,y]] : s.trail;
  return {...s, speed, heading, x, y, trail};
}

const drives = {
  'Tweetaktdiesel direct': [.50,.99,1,1],
  'Viertaktdiesel met reductie': [.43,.96,1,1],
  'Diesel-elektrisch': [.43,.95,.97,.94],
  'Elektrisch': [1,1,.97,.94],
  'Hybride': [.43,.95,.97,.94]
};
export function drivetrain(p) {
  const [engine, transmission, inverter, motor] = drives[p.type];
  const demand = p.input * p.load / 100;
  const electricFraction = p.type === 'Elektrisch' ? 1 : p.type === 'Hybride' ? p.battery / 100 : 0;
  const fuel = demand * (1 - electricFraction);
  const battery = demand * electricFraction;
  const crank = fuel * engine;
  const bus = crank * transmission + battery;
  const shaft = bus * inverter * motor;
  const useful = shaft * p.prop / 100;
  return {demand,fuel,battery,crank,bus,shaft,useful,loss:demand-useful,
    efficiency: demand ? useful/demand*100 : 0, rpm:p.type === 'Tweetaktdiesel direct' ? 0.12*p.load+65 : .7*p.load+120};
}

export function resistance(p) {
  const fn = p.speed / Math.sqrt(G * p.length);
  const load = p.load / 100;
  const planing = p.type === 'Planerende romp';
  const trimLift = planing ? clamp((fn - .38) * 1.3,0,.62) : 0;
  const area = 1.44 * p.length ** 1.55 * (.65 + .55 * load) * (1 - trimLift);
  const re = p.speed * p.length / 1.19e-6;
  const cf = re > 10000 ? .075 / (Math.log10(re) - 2) ** 2 : 0;
  const q = .5 * 1025 * p.speed ** 2;
  const fit = Math.exp(-((fn - .28) ** 2) / .012);
  const bulb = p.bulb === 'Ja' && !planing ? 1 - .27 * fit + .08 * (1 - fit) : 1;
  const wave = q * area * (.001 + .019 * fn ** 2 / (.1 + fn ** 2)) * bulb * (1 - trimLift) ** 2 / 1000;
  const friction = q * area * cf / 1000;
  return {fn,re,area,friction,wave,total:friction+wave,power:(friction+wave)*p.speed, trimLift,bulb};
}

export const subStart = () => ({depth:18, velocity:0, fill:.5});
export function submarine(p, s = subStart()) {
  const water = 160 * s.fill;
  const mass = 1.025 * (910 + water + p.trim);
  const lift = 1.025 * G * 1000;
  const net = lift - mass * G;
  return {depth:s.depth,velocity:s.velocity,fill:s.fill,water,air:160-water,mass,net,
    pressure:101.325 + 1.025*G*s.depth, trim:p.trim - 15, plane: .35*p.speed**2*Math.sin(p.plane*rad)};
}
export function subStep(p, s, dt) {
  const fill = s.fill + (p.ballast / 100 - s.fill) * -Math.expm1(-dt / 5);
  const r = submarine(p,{...s,fill});
  const velocity = clamp(s.velocity + dt * (-(r.net + r.plane) / r.mass - .18*s.velocity*Math.abs(s.velocity)), -4, 4);
  const depth = clamp(s.depth+dt*velocity, 0, 120);
  return {depth,velocity:depth===0||depth===120 ? 0 : velocity,fill};
}

/** Roer in doorsnede: een vleugel in het water. Slankheid 1,6; helling van de liftlijn volgens Söding.
 *  Positieve hoek is stuurboord: de roerkracht duwt het hek naar bakboord en de boeg naar stuurboord. */
export function rudderSection(p) {
  const slank = 1.6, a = p.rudder * rad, helling = 2 * Math.PI * slank * (slank + 1) / (slank + 2) ** 2;
  const vaart = p.speed / 1.944, inflow = Math.sqrt(vaart ** 2 + (p.prop === 'Draait vooruit' ? 4 ** 2 : 0));
  const separation = clamp((Math.abs(p.rudder) - 32) / 14, 0, 1);
  const cl = helling * Math.sin(a) * (1 - .55 * separation);
  const cd = .02 + cl ** 2 / (Math.PI * slank) + .7 * separation;
  const q = .5 * 1025 * inflow ** 2, side = q * p.area * cl / 1000, drag = q * p.area * cd / 1000;
  return {inflow, separation, cl, cd, side, drag, moment: side * p.arm / 1000};
}
