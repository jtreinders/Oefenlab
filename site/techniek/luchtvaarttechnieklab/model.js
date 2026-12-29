import {G, kracht} from '../hydraulieklab/kern.js';
import {brayton, propulsion} from '../turbinelab/model.js';

const rad = Math.PI / 180;
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
export function atmosphere(height) {
  const troposphere = Math.min(height,11000);
  const temperature = 288.15 - .0065*troposphere;
  const pressure = 101.325*(temperature/288.15)**(G/(287.05*.0065)) *
    Math.exp(-G*Math.max(0,height-11000)/(287.05*temperature));
  return {temperature,pressure,density:pressure*1000/(287.05*temperature)};
}

export const profiles = {
  'Symmetrisch': {zero:0,stall:15,thickness:15,camber:0},
  'Gewelfd': {zero:-3,stall:16,thickness:17,camber:7},
  'Dun gewelfd': {zero:-2,stall:12,thickness:9,camber:4}
};
export function aero(p) {
  const {zero,stall} = profiles[p.profile];
  const flap = (p.flap ?? 0)/40;
  const slat = (p.slat ?? 0)/25;
  const spoiler = (p.spoiler ?? 0)/60;
  const posStall = stall + 6*slat - 2*flap - 3*spoiler;
  const negStall = -14;
  const effective = clamp(p.alpha,negStall,posStall);
  const separation = clamp(Math.abs(p.alpha-effective)/16,0,1);
  const cl = (.093*(effective-zero)+.72*flap+.09*slat)*(1-.66*separation)*(1-.68*spoiler);
  const cd = .022+.055*cl**2+.15*separation+.09*flap**2+.018*slat+.15*spoiler;
  const q = .5*p.rho*p.speed**2;
  return {cl,cd,lift:q*p.area*cl/1000,drag:q*p.area*cd/1000,q,separation,posStall,negStall};
}

export const flightStart = p => ({speed:p.speed, height:p.height, distance:0});
export function flight(p,s = flightStart(p)) {
  const rho = atmosphere(s.height).density*p.density/100;
  const gamma = p.path*rad;
  const a = aero({...p,speed:s.speed,rho,profile:'Gewelfd',area:70});
  const mass = p.mass*1000;
  const weight = mass*G/1000;
  const thrust = 105*p.throttle/100;
  const thrustNet = thrust-a.drag-weight*Math.sin(gamma);
  const normalNet = a.lift-weight*Math.cos(gamma);
  return {...a, ...s, rho, weight, thrust, thrustNet, normalNet, acceleration:thrustNet*1000/mass,
    vertical:s.speed*Math.sin(gamma), power:thrust*s.speed, kinetic:.5*mass*s.speed**2/1e6,
    potential:mass*G*s.height/1e6};
}
export function flightStep(p,s,dt) {
  const r = flight(p,s);
  const speed = clamp(s.speed+r.acceleration*dt, 0, 230);
  return {speed,height:clamp(s.height+r.vertical*dt,0,13000),distance:s.distance+speed*Math.cos(p.path*rad)*dt};
}

export const controlsStart = () => ({roll:0,pitch:0,yaw:0});
export function controls(p,s = controlsStart()) {
  const q = .5*1.225*p.speed**2;
  return {...s, rollMoment:.015*q*42*21*p.aileron*rad/1000,
    pitchMoment:.12*q*42*3*p.elevator*rad/1000,
    yawMoment:.12*q*42*18*p.rudder*rad/1000};
}
export function controlsStep(p,s,dt) {
  const r = controls(p,s);
  const response = -Math.expm1(-dt/1.35);
  return {roll:s.roll+(clamp(38*r.rollMoment,-65,65)-s.roll)*response,
    pitch:s.pitch+(clamp(8*r.pitchMoment,-32,32)-s.pitch)*response,
    yaw:s.yaw+(clamp(8*r.yawMoment,-60,60)-s.yaw)*response};
}

export function jet(p) {
  const a = atmosphere(p.height);
  const ambient = a.temperature-273.15;
  const cycle = brayton({ambient,hot:p.hot,ratio:p.ratio,flow:1,cycle:p.cycle});
  const turboprop = p.type === 'Turboprop';
  const power = propulsion({...p,ambient,ambientPressure:a.pressure, fuel:8+24*p.throttle/100},turboprop);
  const pressures = [a.pressure,a.pressure*p.ratio,a.pressure*p.ratio,a.pressure];
  const entropy = cycle.temperatures.map((k,i)=>1.005*Math.log(k/cycle.temperatures[0])-.28705*Math.log(pressures[i]/pressures[0]));
  const ts = cycle.temperatures.map((k,i)=>[entropy[i],k]);
  return {...power,cycle,pressures,ts,effect: power.thrust*p.speed/power.thermal*100,
    fan: p.type==='Turbofan' ? p.bypass : 0};
}

export function propeller(p) {
  const rho = atmosphere(p.height).density;
  const n = p.rpm/60;
  const disk = Math.PI*p.diameter**2/4;
  const pitchSpeed = Math.tan(p.blade*rad)*Math.PI*.72*p.diameter*n;
  const factor = p.type === 'Zuigermotor' ? .92 : .98;
  const rated = p.type === 'Zuigermotor' ? 350 : 780;
  const power = rated*p.throttle/100*(p.rpm/2600)**1.45*(p.type === 'Zuigermotor' ? rho/1.225 : 1);
  // Voorwaarts aangedreven schijf. Negatieve slip verlaagt de aandrijfbijdrage tot nul.
  const coupling = factor * clamp((pitchSpeed-p.speed)/Math.max(1,pitchSpeed)*2,0,1);
  const diskPower = 1000*power*coupling;
  let low = 0, high = Math.cbrt(diskPower/(2*rho*disk));
  for (let i=0;i<24;i++) {
    const vi = (low+high)/2;
    if (2*rho*disk*vi*(p.speed+vi)**2 < diskPower) low=vi;
    else high=vi;
  }
  const induced = (low+high)/2;
  const thrust = 2*rho*disk*induced*(p.speed+induced);
  return {power,torque:n ? power*1000/(2*Math.PI*n) : 0, induced, thrust:thrust/1000,
    efficiency:power ? thrust*p.speed/(power*1000)*100 : 0,pitchSpeed};
}

export function rotor(p) {
  const rpm = p.rpm;
  const omega = rpm*2*Math.PI/60;
  const disk = Math.PI*5.7**2;
  const tip = omega*5.7;
  const auto = p.mode === 'Autorotatie';
  const coax = p.layout === 'Coaxiaal';
  const upflow = auto ? p.descent : 0;
  const effectivePitch = clamp(p.collective+(auto ? upflow*.9 : 0),0,19);
  const cl = .00043*effectivePitch*(coax ? 1.65 : 1);
  const lift = .5*1.225*disk*tip**2*cl/1000;
  const induced = Math.sqrt(lift*1000/(2*1.225*disk));
  const losses = .00011*tip**3;
  const power = auto ? 0 : (lift*induced+losses)*(coax?1.12:1);
  const torque = power/omega;
  const tilt = Math.hypot(p.cyclic,p.lateral)*.68*rad;
  const axial = lift*Math.cos(tilt);
  const horizontal = lift*Math.sin(tilt);
  const weight = p.mass*G/1000;
  return {lift, axial, horizontal, weight, climb:(axial-weight)*1000/p.mass, power, torque,
    tail:coax ? 0 : torque/6.2, balance:coax ? 0 : torque, autoPower:lift*upflow, autoLoss:lift*induced+losses};
}

export const gearStart = p => ({deploy:1,speed:p.speed,distance:0,land:false,elapsed:0});
export function landing(p,s = gearStart(p)) {
  const mu = {Droog:.66,Nat:.38,Glad:.16}[p.runway];
  const mass = p.mass*1000;
  const wheelLoad = mass*G*(p.spoiler==='Uit' ? .9 : .65);
  const brake = p.brake/100*wheelLoad*mu*(p.skid==='Aan' ? .9 : p.brake > 65 ? .58 : .78);
  const reverse = p.reverse==='Aan' ? 45000 : 0;
  const decel = (brake+reverse)/mass;
  const force = kracht(p.pressure,37);
  const stroke = clamp(p.sink**2*mass*.5/(2*force),0,.45);
  return {...s, brake:brake/1000, reverse:reverse/1000, decel, force:force/1000,stroke, wheelLoad:wheelLoad/1000,
    stop:decel ? s.speed**2/(2*decel) : null,energy:.5*mass*s.speed**2/1e6};
}
export function gearStep(p,s,dt) {
  const deploy = s.land ? s.deploy : clamp(s.deploy+(p.gear==='Uit' ? dt : -dt)/3,0,1);
  if (!s.land) return {...s,deploy};
  const decel = landing(p,s).decel;
  const speed = Math.max(0,s.speed-dt*decel);
  const moving = decel ? Math.min(dt,s.speed/decel) : dt;
  return {...s,deploy,speed,distance:s.distance+(speed+s.speed)*moving/2,elapsed:s.elapsed+dt};
}

export const cabinStart = () => ({pressure:101.325, temperature:21});
export function cabin(p,s = cabinStart()) {
  const outside = atmosphere(p.height).pressure;
  const desired = Math.min(101.325,Math.max(atmosphere(p.target).pressure,outside));
  const target = Math.min(desired,outside+57);
  const supply = p.supply/100*1.5;
  const delta = Math.max(0,s.pressure-outside);
  const conductance = .27*Math.sqrt(delta);
  const opening = p.mode==='Automatisch' ? clamp((supply-.02*(target-outside)) / Math.max(.02, .27*Math.sqrt(target-outside))+
    .075*(s.pressure-target),0,1) : p.valve/100;
  const outflow = opening*conductance;
  const loss = .02*delta;
  return {...s,outside,target,delta,opening,supply,outflow,loss,stress:delta*2.15/3.2,
    heat:.12*(p.temp-s.temperature)+.010*supply*(24-s.temperature)};
}
export function cabinStep(p,s,dt) {
  const r = cabin(p,s);
  return {pressure:clamp(s.pressure+dt*(r.supply-r.outflow-r.loss),r.outside,103),
    temperature:s.temperature+r.heat*dt};
}

/** Standen per vluchtfase van een middelgroot passagiersvliegtuig (vleugel 122 m²). Hoeken in graden, snelheid in m/s. */
export const phases = {
  'Startrol': {v:62,h:0,path:0,flap:12,slat:18,gear:true,ground:true,thrust:210,mu:.02,cl:.75},
  'Klim': {v:130,h:3000,path:5,flap:0,slat:0},
  'Kruisvlucht': {v:230,h:11000,path:0,flap:0,slat:0},
  'Daling': {v:140,h:4000,path:-3,flap:0,slat:0},
  'Nadering': {v:70,h:300,path:-3,flap:36,slat:25,gear:true},
  'Uitrol': {v:50,h:0,path:0,flap:36,slat:25,gear:true,ground:true,spoiler:true,thrust:0,mu:.3,cl:.35}
};
export function phase(p) {
  const f = phases[p.fase], S = 122, g = G, W = p.mass*g, gamma = f.path*rad;
  const speed = f.v*p.factor/100, rho = atmosphere(f.h).density, q = .5*rho*speed**2/1000;
  const clMax = 1.5+.9*f.flap/36+.2*f.slat/25;
  // In de lucht houdt de piloot de baan recht: de lift past bij het gewicht. Op de grond ligt de stand van de vleugel vast.
  const needed = f.ground ? f.cl : W*Math.cos(gamma)/(q*S), stalled = !f.ground && needed > clMax;
  const cl = stalled ? clMax*.75 : needed;
  const cd = .02+.04*cl**2+.045*(f.flap/36)**2+(f.gear ? .02 : 0)+(f.spoiler ? .1 : 0)+(stalled ? .12 : 0);
  const lift = q*S*cl, drag = q*S*cd, wheel = f.ground ? Math.max(0,W-lift) : 0;
  const thrust = f.ground ? f.thrust : Math.max(0,drag+W*Math.sin(gamma)), brake = wheel*(f.mu ?? 0);
  const accel = (thrust-drag-brake-W*Math.sin(gamma))/p.mass;
  return {...f, speed, height:f.h, weight:W, lift, drag, thrust, wheel, brake, accel, cl, clMax, stalled, ratio:lift/drag,
    alpha:f.ground ? 0 : clamp((cl-.25-.75*f.flap/36)/.1,-5,20), margin:f.ground ? null : 100*(Math.sqrt(clMax/needed)-1),
    vertical:speed*Math.sin(gamma)};
}

/** Orthografische camera bij de stuurvlakken: schuin van boven, zodat het toestel niet vervormt.
 *  Geeft x en y op het scherm en de diepte. Het richtingsroer naar rechts (+y, naar de kijker) draait ook de neus naar rechts. */
export function controlsView(r,[x,y,z]) {
  const yaw=(-r.yaw-35)*rad,pitch=r.pitch*rad,roll=r.roll*rad,elev=26*rad,k=1.12;
  const yy=y*Math.cos(roll)-z*Math.sin(roll), zz=y*Math.sin(roll)+z*Math.cos(roll);
  const xx=x*Math.cos(pitch)+zz*Math.sin(pitch), up=-x*Math.sin(pitch)+zz*Math.cos(pitch);
  const across=xx*Math.cos(yaw)-yy*Math.sin(yaw), deep=xx*Math.sin(yaw)+yy*Math.cos(yaw);
  return [320+k*across, 190+k*(deep*Math.sin(elev)-up*Math.cos(elev)), deep*Math.cos(elev)+up*Math.sin(elev)];
}
