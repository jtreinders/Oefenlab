import {G} from '../hydraulieklab/kern.js';

export function steam(p) {
  const t = p.temp + 273.15;
  const pressures = Array.from({length: 5}, (_, i) => p.inlet * (p.outlet / p.inlet) ** (i / 4));
  const efficiency = p.type === 'Impuls' ? 0.78 : 0.85;
  const temperatures = pressures.map(pressure => t * (1 - efficiency * (1 - (pressure / p.inlet) ** (0.3 / 1.3))));
  const power = p.flow * 2.08 * (t - temperatures.at(-1));
  return {pressures, temperatures, power, electric: power * 0.96};
}

export function brayton(p) {
  const t1 = p.ambient + 273.15;
  const t3 = p.hot + 273.15;
  const ratio = p.ratio ** (2 / 7);
  const ideal = p.cycle === 'Ideaal';
  const t2 = t1 + t1 * (ratio - 1) / (ideal ? 1 : 0.86);
  const t4 = t3 - t3 * (1 - 1 / ratio) * (ideal ? 1 : 0.9);
  const compressor = p.flow * 1.005 * (t2 - t1);
  const turbine = p.flow * 1.005 * (t3 - t4);
  const input = p.flow * 1.005 * (t3 - t2);
  const net = turbine - compressor;
  return {temperatures: [t1, t2, t3, t4], compressor, turbine, input, net,
    waste: input - net, efficiency: input ? net / input : 0, ratio: p.ratio};
}

export function propulsion(p, propeller = false) {
  const bypass = propeller ? 0 : p.type === 'Turbofan' ? p.bypass : 0;
  const core = p.flow / (1 + bypass);
  const fuel = core * p.fuel / 1000;
  const thermal = fuel * 43e6;
  const useful = thermal * (propeller ? 0.3 : 0.32);
  const propPower = propeller ? useful * 0.86 : 0;
  const corePower = propeller ? useful - propPower : useful / (1 + 0.48 * bypass);
  const secondary = useful - corePower;
  const coreExit = core ? Math.sqrt(p.speed ** 2 + 2 * corePower / (core + fuel)) : p.speed;
  const rho = p.ambientPressure * 1000 / (287.05 * (p.ambient + 273.15));
  const diskArea = Math.PI * 1.2 ** 2;
  let lower = 0, upper = Math.cbrt(propPower / (2 * rho * diskArea));
  for (let i=0; propeller && i<24; i++) {
    const induced = (lower + upper) / 2;
    if (2 * rho * diskArea * induced * (p.speed + induced) ** 2 < propPower) lower = induced;
    else upper = induced;
  }
  const induced = (lower + upper) / 2;
  const external = propeller ? rho * diskArea * (p.speed + induced) : p.flow - core;
  const secondaryExit = propeller ? p.speed + 2 * induced
    : external ? Math.sqrt(p.speed ** 2 + 2 * secondary / external) : p.speed;
  const secondaryThrust = external * (secondaryExit - p.speed);
  return {core, fuel, coreExit, secondaryExit, thermal, useful, propPower,
    thrust: (core + fuel) * coreExit - core * p.speed + secondaryThrust, secondaryThrust, rho};
}

export const waterTypes = {
  Pelton: {head: 260, width: 2, efficiency: 0.9},
  Francis: {head: 75, width: 2.6, efficiency: 0.93},
  Kaplan: {head: 12, width: 2.2, efficiency: 0.92}
};
export function water(p) {
  const type = waterTypes[p.type];
  const fit = Math.exp(-0.5 * (Math.log(p.head / type.head) / Math.log(type.width)) ** 2);
  const aperture = p.type === 'Pelton' ? 1 : p.blade / 100;
  const flow = p.flow * aperture;
  const hydraulic = 1000 * G * p.head * flow / 1000;
  const load = p.load / 100;
  const efficiency = flow > 0 ? type.efficiency * fit * Math.sin(Math.PI * load / 2) * (0.78 + 0.22 * aperture) : 0;
  return {flow, hydraulic, mechanical: hydraulic * efficiency, efficiency, fit};
}

export function rankineEnergy([condenser,pumpOut,turbineIn,turbineOut]) {
  const heat = turbineIn - pumpOut;
  const turbine = turbineIn - turbineOut;
  const pump = pumpOut - condenser;
  const work = turbine - pump;
  return {heat,turbine,pump,work,loss:turbineOut-condenser,efficiency:heat?work/heat:0};
}

// Entalpiepunten in kJ/kg voor één afgeronde Rankine-referentiekring.
export function rankine(ideal) {
  const condenser = 191.81, pumpIdeal = 199.88, turbineIn = 3349;
  const vaporization = 2392.82, saturatedLiquidEntropy = 0.6492, vaporizationEntropy = 7.5009;
  const idealQuality = (6.66-saturatedLiquidEntropy)/vaporizationEntropy;
  const turbineIdeal = condenser+idealQuality*vaporization;
  const pumpOut = condenser + (pumpIdeal - condenser) / (ideal ? 1 : 0.8);
  const turbineOut = turbineIn - (turbineIn - turbineIdeal) * (ideal ? 1 : 0.84);
  const h = [condenser,pumpOut,turbineIn,turbineOut];
  const exhaustEntropy = saturatedLiquidEntropy+(turbineOut-condenser)/vaporization*vaporizationEntropy;
  return {...rankineEnergy(h),h,exhaustEntropy};
}

export function plant(p) {
  const rank = rankine(p.cycle === 'Ideaal');
  const gas = brayton({ambient: 15, hot: 1150, ratio: p.ratio, flow: 1, cycle: p.cycle});
  const eta = {'Stoomcentrale': rank.efficiency, 'Gasturbinecentrale': gas.efficiency,
    'Combinatiecentrale': gas.efficiency + (1 - gas.efficiency) * 0.76 * rank.efficiency,
    Waterkrachtcentrale: p.cycle === 'Ideaal' ? 1 : 0.88}[p.type];
  const input = p.input;
  const electrical = input * eta;
  return {input, electrical, loss: input - electrical, efficiency: eta, rank, gas};
}
