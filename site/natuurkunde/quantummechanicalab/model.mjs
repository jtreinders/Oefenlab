// Energie in eV, tijd in fs, lengte in nm en massa als veelvoud van m_e,
// tenzij anders aangegeven. SI-constanten uit CODATA 2022.
export const HBAR = 1.0545718176461565e-34 / 1.602176634e-19 * 1e15;
export const KINETISCH = 1.0545718176461565e-34 ** 2 /
  (2 * 9.1093837139e-31 * 1.602176634e-19) * 1e18;

const sinc = x => Math.abs(x) < 1e-8 ? 1 : Math.sin(x) / x;

// y in mm. Angular Fraunhofer profile mapped onto a planar screen.
export function spleetProfiel(y, { lambda, d, L, a, modus }) {
  const afstand = L * 1000;
  const sin = y / Math.hypot(afstand, y);
  const golf = lambda * 1e-6;
  const envelop = sinc(Math.PI * a * sin / golf) ** 2;
  const interferentie = modus === 'coherent' ? Math.cos(Math.PI * d * sin / golf) ** 2 : 1;
  return envelop * interferentie * (1 - sin * sin) ** 1.5;
}

export function spleetVerdeling(instellingen, grens = 15, bins = 100, perBin = 24) {
  const dx = 2 * grens / (bins * perBin);
  const dichtheid = Float64Array.from({ length: bins * perBin },
    (_, i) => spleetProfiel((i + 0.5) * dx - grens, instellingen));
  const totaal = dichtheid.reduce((som, p) => som + p, 0);
  const cumulatief = new Float64Array(dichtheid.length);
  const kansen = new Float64Array(bins);
  let som = 0;
  for (let i = 0; i < dichtheid.length; i++) {
    const kans = dichtheid[i] / totaal;
    som += kans;
    cumulatief[i] = som;
    dichtheid[i] = kans / dx;
    kansen[Math.floor(i / perBin)] += kans;
  }
  cumulatief[cumulatief.length - 1] = 1;
  return { dichtheid, cumulatief, kansen, dx, grens };
}

export function trekDetectie({ cumulatief, dx, grens }, trek = Math.random) {
  const doel = trek();
  let links = 0;
  let rechts = cumulatief.length - 1;
  while (links < rechts) {
    const midden = (links + rechts) >>> 1;
    if (cumulatief[midden] <= doel) links = midden + 1;
    else rechts = midden;
  }
  return (links + trek()) * dx - grens;
}

export function faseOrde(order, lambda, d, L) {
  const sinus = order * lambda * 1e-6 / d;
  return Math.abs(sinus) < 1 ? 1000 * L * Math.tan(Math.asin(sinus)) : null;
}

export function pakketMaten(t, { sigma, k, massa, x0 = 0 }) {
  const spreidingstijd = HBAR * sigma ** 2 * massa / KINETISCH;
  const tau = t / spreidingstijd;
  const midden = x0 + snelheid(k, massa) * t;
  return { tau, midden, breedte: sigma * Math.hypot(1, tau), impulsSpreiding: 1 / (2 * sigma) };
}

export function snelheid(k, massa) {
  return 2 * KINETISCH * k / (massa * HBAR);
}

export function gauss(x, t, parameters, maten = pakketMaten(t, parameters)) {
  const { k, massa, x0 = 0 } = parameters;
  const { midden, breedte, tau } = maten;
  const kwadraat = ((x - midden) / breedte) ** 2;
  const kans = Math.exp(-0.5 * kwadraat) / (Math.sqrt(2 * Math.PI) * breedte);
  const fase = k * (x - x0) - KINETISCH * k * k * t / (massa * HBAR) +
    tau * kwadraat / 4 - Math.atan(tau) / 2;
  const amplitude = Math.sqrt(kans);
  return { re: amplitude * Math.cos(fase), im: amplitude * Math.sin(fase), kans };
}

export function transmissie(energie, hoogte, breedte, massa) {
  if (breedte === 0 || hoogte === 0) return { T: 1, R: 0 };
  if (energie <= 0) return { T: 0, R: 1 };
  const verschil = energie - hoogte;
  const q = breedte * Math.sqrt(Math.abs(verschil) * massa / KINETISCH);
  let factor;
  if (verschil < 0) {
    const sinhc = q < 1e-6 ? 1 : Math.sinh(q) / q;
    factor = sinhc ** 2;
  } else {
    factor = sinc(q) ** 2;
  }
  const verhouding = hoogte ** 2 * breedte ** 2 * massa / (4 * energie * KINETISCH) * factor;
  return { T: 1 / (1 + verhouding), R: 1 - 1 / (1 + verhouding) };
}

export function putEnergie(n, lengte, massa) {
  return KINETISCH * (n * Math.PI / lengte) ** 2 / massa;
}

export function putGolf(x, n, lengte) {
  return x <= 0 || x >= lengte ? 0 : Math.sqrt(2 / lengte) * Math.sin(n * Math.PI * x / lengte);
}

export function waterstofEnergie(n, Z) {
  return -13.605693123 * (Z / n) ** 2;
}
