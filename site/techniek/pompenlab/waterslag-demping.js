import {rhoWater, waterHammer, waveSpeed} from './stromingsmodel.js';

export const vaporPressure = 2340; // Pa absoluut bij 20 °C
const segments = 48;
const impedance = rhoWater * waveSpeed;

export function hammerExperiment(p) {
  const transit = p.lengte / waveSpeed;
  const dt = transit / segments;
  const steps = Math.ceil((p.sluit + 12 * transit) / dt);
  const pressureAtRest = fraction => p.begindruk * 1000 - rhoWater * p.demping * p.snelheid * p.lengte * fraction;
  const frames = [];
  let pressure = new Float64Array(segments + 1);
  let speed = new Float64Array(segments + 1); // Afwijking van het begindebiet.
  let limit = null;
  let min = Infinity;
  for (let step = 0; step <= steps; step++) {
    const t = step * dt;
    for (let i = 0; i <= segments; i++) {
      const absolute = pressureAtRest(i/segments) + pressure[i];
      min = Math.min(min,absolute);
      if (absolute <= vaporPressure && !limit) limit = {t, fraction:i/segments};
    }
    frames.push({pressure, speed});
    if (limit) break;

    // Integratie over de karakteristieken dx/dt = ±a. Lineaire wandwrijving
    // werkt in de snelheid; reservoir houdt p vast, schuif legt v vast.
    const nextP = new Float64Array(segments + 1);
    const nextV = new Float64Array(segments + 1);
    const drag = p.demping * dt / 2;
    const plus = i => pressure[i] / impedance + (1-drag)*speed[i];
    const minus = i => -pressure[i] / impedance + (1-drag)*speed[i];
    nextV[0] = minus(1) / (1+drag);
    nextV[segments] = -p.snelheid * Math.min(1,(t+dt) / p.sluit);
    nextP[segments] = impedance * (plus(segments-1) - (1+drag)*nextV[segments]);
    for (let i = 1; i < segments; i++) {
      nextV[i] = (plus(i-1) + minus(i+1)) / (2*(1+drag));
      nextP[i] = impedance * (plus(i-1) - minus(i+1)) / 2;
    }
    pressure = nextP;
    speed = nextV;
  }
  const duration = (frames.length - 1) * dt;
  function at(seconds, fraction) {
    const time = Math.max(0, Math.min(duration,seconds));
    const x = Math.max(0, Math.min(1,fraction));
    const j = Math.min(frames.length-1,Math.floor(time/dt));
    const k = Math.min(segments,Math.floor(x*segments));
    const timePart = time/dt - j;
    const spacePart = x*segments-k;
    const along = values => values[k] + (values[Math.min(k+1,segments)]-values[k])*spacePart;
    const interp = key => {
      const value = along(frames[j][key]);
      return value + (along(frames[Math.min(j+1,frames.length-1)][key])-value)*timePart;
    };
    const exact = p.demping === 0 ? waterHammer(p,time,x*p.lengte) : null;
    const dp = exact?.dp ?? interp('pressure');
    return {dp, absolute:pressureAtRest(x) + dp, v:exact?.v ?? p.snelheid + interp('speed'),
      opening:1-Math.min(1,time/p.sluit)};
  }
  return {at, duration, limit, min};
}
