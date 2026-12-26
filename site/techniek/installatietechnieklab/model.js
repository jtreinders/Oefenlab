import {crossflow, shellTube, logarithmicMean} from './wisselaar-kernen.js';
import { toestel, energie, tVerdamper, tCondensor } from '../warmtepomplab/kern.js';

export const CP = 4.18; // kJ/(kg K), water
export const STEP = 10; // gesimuleerde seconden
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const roomChange = (t, power, capacity, dt) => t + power * dt / capacity;

function heatCall(on, room, target) {
  return on ? room < target + 0.3 : room <= target - 0.3;
}

function cv(p, s, dt, fault) {
  const on = heatCall(s.on, s.room, p.target);
  const flow = on && p.valve > 0 ? p.flow * (fault === 'pump' ? 0.25 : 1) : 0;
  const c = CP * flow;
  const radiator = c ? -Math.expm1(-0.45 * p.valve / c) : 0;
  const heat = Math.min(20, c * radiator * Math.max(0, p.supply - s.room));
  const ret = heat > 0 ? s.room + heat / (c * radiator) * (1 - radiator) : s.room;
  const supply = heat > 0 ? ret + heat / c : s.room;
  const condensing = p.hr && heat > 0 && ret < 55;
  const efficiency = 0.88 + (condensing ? 0.09 * clamp((55 - ret) / 30, 0, 1) : 0);
  const gas = heat / efficiency;
  const loss = 0.25 * (s.room - p.outside);
  return {
    next: { room: roomChange(s.room, heat - loss, 850, dt), on },
    supply, ret, flow, heat, gas, room: s.room, condensing, loss,
    efficiency: heat ? 100 * efficiency : 0,
  };
}

export function exchanger(p, s, dt, fault) {
  const hotC = p.hotFlow * CP;
  const coldC = p.coldFlow * CP;
  const min = Math.min(hotC, coldC);
  const ratio = min ? min / Math.max(hotC, coldC) : 0;
  const ua = p.ua * (p.kind === 'plate' ? 1.65 : 1) * (fault === 'fouling' ? 0.35 : 1);
  const ntu = min ? ua / min : 0;
  if (!min) return {next:s,hotOut:p.hot,coldOut:p.cold,heat:0,coldHeat:0,effect:0,ua,ntu,
    profile:[{hot:p.hot,cold:p.cold,return:p.cold},{hot:p.hot,cold:p.cold,return:p.cold}],
    lmtd:p.hot-p.cold, correction:'—', streamProfiles:[]};
  const geometry = p.kind === 'shell' ? shellTube : p.kind === 'cross' ? crossflow : null;
  if (geometry) {
    const {heat, profile, streamProfiles} = geometry(p.hot,p.cold,hotC,coldC,ua);
    const hotOut = profile.at(-1).hot;
    const coldOut = p.kind === 'shell' ? profile.at(-1).return : profile.at(-1).cold;
    const lmtd = logarithmicMean(p.hot-coldOut,hotOut-p.cold);
    return {next:s,heat,hotOut,coldOut,profile,streamProfiles,ua,ntu,lmtd,
      coldHeat:coldC*(coldOut-p.cold), effect:p.hot===p.cold?0:100*heat/(min*(p.hot-p.cold)),
      correction:ua && lmtd ? heat/(ua*lmtd) : '—'};
  }
  const parallel = p.kind === 'parallel';
  const difference = p.hot - p.cold;
  const factor = Math.exp(-ntu * (1 - ratio));
  const effect = parallel
    ? -Math.expm1(-ntu * (1 + ratio)) / (1 + ratio)
    : ratio > 1 - 1e-8 ? ntu / (1 + ntu) : -Math.expm1(-ntu * (1 - ratio)) / (1 - ratio * factor);
  const heat = min * difference * effect;
  const hotOut = p.hot - heat / hotC;
  const coldOut = p.cold + heat / coldC;
  const slope = parallel ? -ua * (1 / hotC + 1 / coldC) : ua * (1 / coldC - 1 / hotC);
  const profile = Array.from({ length: 17 }, (_, i) => {
    const x = i / 16; // gemeten in de richting van de warme stroom
    const portion = Math.abs(slope) < 1e-8 ? x : Math.expm1(slope * x) / Math.expm1(slope);
    const q = heat * portion;
    return { hot: p.hot - q / hotC, cold: parallel ? p.cold + q / coldC : coldOut - q / coldC };
  });
  const left = profile[0].hot - profile[0].cold;
  const right = profile.at(-1).hot - profile.at(-1).cold;
  const lmtd = logarithmicMean(left,right);
  return { next: s, hotOut, coldOut, heat, effect: 100 * effect, ua, ntu, profile, lmtd, coldHeat:coldC*(coldOut-p.cold), correction:ua && lmtd ? 1 : '—' };
}

function network(p, s, dt, fault) {
  const c = CP * p.flow;
  const decay = Math.exp(-p.length * p.loss * (fault === 'insulation' ? 3 : 1) / c);
  const cool = t => p.ground + (t - p.ground) * decay;
  const arrival = cool(p.source);
  const delivered = Math.min(p.demand, c * Math.max(0, arrival - 32));
  const remoteReturn = arrival - delivered / c;
  const sourceReturn = cool(remoteReturn);
  const sourceHeat = c * (p.source - sourceReturn);
  const loss = sourceHeat - delivered;
  return { next: s, arrival, remoteReturn, sourceReturn, delivered, sourceHeat, loss,
    shortage: p.demand - delivered, fraction: 100 * delivered / sourceHeat,
    profile: Array.from({ length: 17 }, (_, i) => ({
      supply: p.ground + (p.source - p.ground) * decay ** (i / 16),
      return: p.ground + (remoteReturn - p.ground) * decay ** (1 - i / 16),
    })),
  };
}

function solar(p, s, dt, fault) {
  const solarHeat = p.sun * p.area * 0.72 / 1000;
  const lossFactor = 0.006 * p.area;
  const stagnation = p.outside + solarHeat / lossFactor;
  const on = fault !== 'circulation' && s.tank < 80 &&
    (s.on ? stagnation > s.tank + 2 : stagnation >= s.tank + 6);
  const flow = on ? p.flow : 0;
  const c = flow * CP;
  const coupling = c ? c * -Math.expm1(-0.24 / c) : 0;
  const collector = (solarHeat + lossFactor * p.outside + coupling * s.tank) / (lossFactor + coupling);
  const collected = on ? coupling * (collector - s.tank) : 0;
  const ret = flow ? collector - collected / c : collector;
  const standingLoss = 0.002 * (s.tank - 18);
  const draw = Math.min(p.draw, 0.25 * Math.max(0, s.tank - 12));
  const stored = collected - standingLoss - draw;
  return { next: { tank: roomChange(s.tank, stored, p.volume * CP, dt), on },
    tank: s.tank, cold: 12, collector, ret, flow, absorbed: solarHeat, collected, standingLoss, draw, stored,
  };
}

const airco = toestel('airco');

function air(p, s, dt, fault) {
  const on = heatCall(s.on, -s.room, -p.target);
  const power = on ? p.power : 0;
  const warmSide = Math.max(p.outside, s.room) + (fault === 'airflow' ? 8 : 0);
  const upper = energie(airco, s.room, warmSide, power);
  const heatIn = upper.Qkoud * 0.3;
  const heatOut = heatIn + power;
  const load = p.load + 0.12 * (p.outside - s.room);
  return { next: { room: roomChange(s.room, load - heatIn, 540, dt), on },
    room: s.room, evaporator: tVerdamper(s.room), condenser: tCondensor(warmSide),
    power, heatIn, heatOut, load, cop: upper.cop * 0.3, maxCop: upper.cop,
  };
}

export const models = { cv, wisselaar: exchanger, warmtenet: network, zonneboiler: solar, airco: air };

export function initial(id, p) {
  if (id === 'cv') return { room: 18, on: false };
  if (id === 'airco') return { room: 27, on: false };
  if (id === 'zonneboiler') return { tank: p.start, on: false };
  return {};
}
