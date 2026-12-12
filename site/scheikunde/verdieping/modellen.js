import { beginsnelheid } from '../enzymen/enzymkern.js';
import { molmassa, stof } from '../chemisch-rekenlab/vwo-model.js';

export const KALK_M = molmassa(stof('caco3'));
export const KALK_OXIDE_M = molmassa(stof('cao'));

export function remming(soort, substraat, remmer, enzym) {
  const factor = 1 + remmer / 2;
  const km = 2 * (soort === 'competitief' ? factor : 1);
  const kcat = 5 / (soort === 'niet-competitief' ? factor : 1);
  return { ...beginsnelheid({ substraat, enzym, km, kcat }), fractie: substraat / (km + substraat) };
}

export function materiaal(soort, temperatuur, rek) {
  const data = {
    pe: { naam: 'Polyetheen', klasse: 'thermoplast', crosslinks: 0, stijf: 3, overgang: 115, grens: 0.18 },
    rubber: { naam: 'Gevulkaniseerd rubber', klasse: 'elastomeer', crosslinks: 5, stijf: 0.7, overgang: -55, grens: 0.48 },
    epoxy: { naam: 'Uitgeharde epoxy', klasse: 'thermoharder', crosslinks: 18, stijf: 12, overgang: 85, grens: 0.07 },
  }[soort];
  const boven = temperatuur >= data.overgang;
  const stijf = data.stijf * (soort === 'pe' && boven ? 0 : soort === 'epoxy' && boven ? 0.3 : 1);
  const breekt = stijf > 0 && rek > data.grens;
  return { ...data, stijf, breekt, spanning: breekt ? 0 : rek * stijf };
}

export function vrijeEnergie(h, s, t, logQ) {
  const R = 8.314;
  const standaard = h - t * s / 1000;
  const logK = -1000 * standaard / (R * t * Math.LN10);
  return { standaard, logK, delta: R * t * Math.LN10 * (logQ - logK) / 1000 };
}

export function calciumcarbonaat(m, zuiverheid, rendement) {
  const zuiver = m * zuiverheid / 100;
  const n = zuiver / KALK_M;
  const theoretisch = n * KALK_OXIDE_M;
  return { zuiver, n, theoretisch, werkelijk: theoretisch * rendement / 100 };
}

export const gaussian = (x, centrum, breedte) => Math.exp(-0.5 * ((x - centrum) / breedte) ** 2);
export function licht(wavelength, concentration, path) {
  const epsilon = 18000 * gaussian(wavelength, 610, 28) + 6200 * gaussian(wavelength, 395, 21);
  const absorbance = epsilon * concentration * 1e-6 * path;
  return { epsilon, absorbance, transmissie: 100 * 10 ** -absorbance,
    emissie: (1 - 10 ** -(18000 * concentration * 1e-6 * path)) * gaussian(wavelength, 660, 32) };
}
