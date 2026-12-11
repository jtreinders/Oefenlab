export const dodeRuimte = 0.15; // L per ademteug
const waterdamp = 6.27; // kPa bij 37 °C
const atmosfeerO2 = 0.2095;
const rq = 0.8;

export function ventilatie({ teug, frequentie, luchtdruk }) {
  const minuut = teug * frequentie;
  const alveolair = (teug - dodeRuimte) * frequentie;
  // PACO₂ in kPa bij V̇CO₂ = 0,20 L/min (863 mmHg omgerekend).
  const aCO2 = 115.1 * 0.20 / alveolair;
  const ingeademdO2 = atmosfeerO2 * (luchtdruk - waterdamp);
  const aO2 = ingeademdO2 - aCO2 / rq;
  return { minuut, alveolair, aCO2, ingeademdO2, aO2 };
}

// Hill-benadering; P50 = pO₂ waarbij de helft van de Hb-plaatsen bezet is.
export function verzadiging(po2, p50 = 3.5) {
  const verhouding = (Math.max(0, po2) / p50) ** 2.7;
  return 100 * verhouding / (1 + verhouding);
}

export function diffusie(tijd, resultaat, dikte) {
  // Apart gekozen tijdconstanten illustreren drukgradiënt en barrière; geen patiëntmodel.
  return {
    po2: 5.3 - (resultaat.aO2 - 5.3) * Math.expm1(-tijd / (0.10 * dikte)),
    pco2: 6.1 - (resultaat.aCO2 - 6.1) * Math.expm1(-tijd / (0.055 * dikte))
  };
}

export function zuurstofinhoud(po2, p50, hb) {
  // mL O₂/dL bloed: Hb-gebonden + opgelost (0,0031 per mmHg).
  return 1.34 * hb * verzadiging(po2, p50) / 100 + 0.0233 * po2;
}
