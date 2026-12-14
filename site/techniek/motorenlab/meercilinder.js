import { KLEPPEN, ONTSTEKING, ONTSTEKINGSVOLGORDE, druk, mod, motor, slag, volume } from './kern.js';

export const VOLGORDE = ONTSTEKINGSVOLGORDE;
export const BENZINE = motor('viertakt-benzine');
export const TIMING = {
  standaard: KLEPPEN,
  sportief: {inlaat: {open: 695, dicht: 245}, uitlaat: {open: 475, dicht: 30}},
};

export const overlap = timing => mod(timing.uitlaat.dicht - timing.inlaat.open, 720);

export function cilinders(hoek, defect = 0) {
  return [1, 2, 3, 4].map(nummer => {
    const fase = mod(hoek - VOLGORDE.indexOf(nummer) * 180 + ONTSTEKING, 720);
    return {nummer, fase, slag: slag(BENZINE, fase), storing: nummer === defect ? 'bougie' : 'geen'};
  });
}

/** Gasdrukkoppel dW/dθ = (p − pcarter)·dV/dθ. 1 bar·cm³ = 0,1 J. */
export function koppels(hoek, eps, defect, timing = KLEPPEN) {
  const radStap = 0.1 * Math.PI / 180;
  const perCilinder = cilinders(hoek, defect).map(({fase, storing}) => {
    const dV = (volume(fase + 0.1, eps) - volume(fase - 0.1, eps)) / (2 * radStap);
    return (druk(BENZINE, fase, eps, storing, 0, timing) - 1) * dV * 0.1;
  });
  return {perCilinder, totaal: perCilinder.reduce((som, koppel) => som + koppel, 0)};
}

export function koppelreeks(eps, defect, timing) {
  const reeks = Array.from({length: 360}, (_, i) => koppels(i * 2, eps, defect, timing));
  const gemiddeld = reeks.reduce((som, punt) => som + punt.totaal, 0) / reeks.length;
  return {reeks, gemiddeld};
}
