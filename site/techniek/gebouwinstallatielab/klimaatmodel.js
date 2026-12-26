import {dampdrukVerzadigd, dauwpunt} from '../../aardrijkskunde/weerlab/kern/thermo.js';

const atmospheric = 101.325; // kPa
const epsilon = 0.62198;
const cpAir = 1.006;
const cpVapor = 1.86;
const cpLiquid = 4.186;
const latent = 2501;
export const vaporPressure = t => dampdrukVerzadigd(t) / 10;
const humidityRatio = e => epsilon * e / (atmospheric - e);
const saturatedRatio = t => humidityRatio(vaporPressure(t));
const enthalpy = (t, w) => cpAir * t + w * (latent + cpVapor * t);
const temperature = (h, w) => (h - w * latent) / (cpAir + w * cpVapor);
function state(t, w) {
  const e = atmospheric * w / (epsilon + w);
  const rh = 100 * e / vaporPressure(t);
  return {t, w, rh, e, h: enthalpy(t, w), dew: dauwpunt(t, rh),
    absolute: 1000 * e / (0.4615 * (t + 273.15))};
}
export function moistAir(t, rh) {
  return state(t, humidityRatio(vaporPressure(t) * rh / 100));
}
function bisect(low, high, residual) {
  for (let i = 0; i < 36; i++) {
    const mid = (high + low) / 2;
    if (residual(mid) > 0) high = mid;
    else low = mid;
  }
  return (low + high) / 2;
}
export function airProcess(p) {
  const start = moistAir(p.temp, p.rh);
  const other = moistAir(p.temp2, p.rh2);
  const cooling = p.proces === 'Koelen en ontvochtigen';
  const mixing = p.proces === 'Mengen';
  const humidifying = p.proces === 'Bevochtigen';
  function at(fraction) {
    if (mixing) {
      const f = fraction * p.fractie / 100;
      const w = start.w * (1 - f) + other.w * f;
      const h = start.h * (1 - f) + other.h * f;
      const t = temperature(h, w);
      if (w <= saturatedRatio(t)) return {air: state(t, w), condensate: 0};
      const final = bisect(t, Math.max(start.t, other.t),
        u => enthalpy(u, saturatedRatio(u)) + (w - saturatedRatio(u)) * cpLiquid * u - h);
      return {air: state(final, saturatedRatio(final)), condensate: w - saturatedRatio(final)};
    }
    if (humidifying) {
      // Onderwijsbenadering adiabatische verdamping: enthalpie van het toegevoegde water verwaarloosd.
      const wetBulb = bisect(-20, start.t, t => enthalpy(t, saturatedRatio(t)) - start.h);
      const t = start.t + fraction * p.stap / 100 * (wetBulb - start.t);
      return {air: state(t, (start.h - cpAir * t) / (latent + cpVapor * t)), condensate: 0};
    }
    const t = cooling ? Math.max(2, start.t - fraction * p.stap / 4) : start.t + fraction * p.stap / 6;
    const w = Math.min(start.w, saturatedRatio(t));
    return {air: state(t, w), condensate: start.w - w};
  }
  const end = at(1);
  const heat = mixing ? 0 : end.air.h + end.condensate * cpLiquid * end.air.t - start.h;
  return {start, other, end: end.air, condensate: end.condensate, at, heat};
}

export function condensation(p) {
  // Volledig gemengde badkamer met vochtbron. Extra lucht vervangt dezelfde massa binnenlucht.
  const room = moistAir(p.temp, p.rh);
  const fresh = moistAir(p.temp, 40);
  const bathroom = p.voorbeeld === 'Badkamer';
  const w = bathroom ? (room.w + fresh.w * p.vent / 100) / (1 + p.vent / 100) : room.w;
  const indoor = state(p.temp, w);
  const wall = state(p.oppervlak, Math.min(w, saturatedRatio(p.oppervlak)));
  return {indoor, wall, margin: p.oppervlak - indoor.dew, removed: Math.max(0, w - wall.w)};
}

export function fan(p) {
  const rate = p.toeren / 1500;
  const shutoff = 420 * rate ** 2;
  const filter = 40 + 3 * p.filter;
  const damper = p.klep > 0 ? 50 * (100 / p.klep - 1) ** 2 : 0;
  const resistance = 210 + filter + damper;
  const curvature = 280;
  const q = p.klep > 0 ? Math.sqrt(shutoff / (curvature + resistance)) : 0;
  const pressure = shutoff - curvature * q ** 2;
  return {q, pressure, shutoff, filterDrop: filter * q ** 2, damperDrop: damper * q ** 2,
    resistance, curvature, airPower: pressure * q};
}

export function convection(p) {
  const dT = p.wand - p.lucht;
  const forced = p.wind > 0;
  // Illustrative film coefficient for air, not a geometry-dependent design correlation.
  const naturalH = 1.65 * Math.abs(dT) ** .25;
  const forcedH = 6 * p.wind ** .65;
  const h = Math.hypot(naturalH, forcedH);
  return {dT, h, forced, power: h * p.area * dT};
}

export function exergy(p) {
  const hot = p.warm + 273.15;
  const ambient = p.omgeving + 273.15;
  const cold = p.proces === 'Warmtepomp' ? ambient : ambient + p.lift;
  const q = p.warmte;
  const factorHot = 1 - ambient / hot;
  const factorCold = 1 - ambient / cold;
  const ideal = q * factorHot;
  const merit = p.prestatie / 100;
  if (p.proces === 'Warmtewisselaar') {
    return {energyIn:q, energyUseful:q, energyRest:0, exergyIn:ideal, exergyUseful:q * factorCold,
      exergyRest:0, destroyed:q * (factorHot - factorCold), ambient, labelIn:'Warmte van warme zijde', labelUseful:'Warmte naar koude zijde', labelRest:'Overige stroom'};
  }
  if (p.proces === 'Warmtepomp') {
    const work = ideal / merit;
    return {energyIn:q, energyUseful:q, energyRest:0, work, source:q - work, exergyIn:work, exergyUseful:ideal,
      exergyRest:0, destroyed:work - ideal, ambient, labelIn:'Arbeid + omgevingswarmte', labelUseful:'Geleverde warmte', labelRest:'Overige stroom'};
  }
  const work = q * (1 - cold / hot) * merit;
  const waste = q - work;
  return {energyIn:q, energyUseful:work, energyRest:waste, exergyIn:ideal, exergyUseful:work,
    exergyRest:waste * factorCold, destroyed:ideal - work - waste * factorCold, ambient,
    labelIn:'Opgenomen warmte', labelUseful:'Arbeid', labelRest:'Afgevoerde warmte'};
}
