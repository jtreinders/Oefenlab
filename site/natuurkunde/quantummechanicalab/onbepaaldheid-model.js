// Rekenkern van het onderdeel Onbepaaldheid. SI-eenheden, tenzij anders aangegeven.
// Alle spreidingen zijn standaardafwijkingen. Voor Gaussische toestanden is
// Δx·Δp = h/(4π) en Δt·Δf = 1/(4π), de kleinst mogelijke waarde.
export const H = 6.62607015e-34;
export const GRENS = H / (4 * Math.PI);
export const deeltjes = [
  { id: 'elektron', naam: 'Elektron', massa: 9.1093837139e-31 },
  { id: 'proton', naam: 'Proton', massa: 1.67262192595e-27 },
  { id: 'stof', naam: 'Stofkorrel', massa: 1e-12 },
  { id: 'voetbal', naam: 'Voetbal', massa: .43 }
];

// Toon met een Gaussische omhullende. dt is de spreiding van de intensiteit (s).
export const toon = (t, dt, f = 440) => Math.exp(-((t / dt) ** 2) / 4) * Math.cos(2 * Math.PI * f * t);
export const toonSpreiding = dt => 1 / (4 * Math.PI * dt);
export const toonSpectrum = (f, dt, midden = 440) => Math.exp(-(((f - midden) / toonSpreiding(dt)) ** 2) / 2);

export const kleinsteImpulsSpreiding = dx => GRENS / dx;
export const kleinsteSnelheidSpreiding = (dx, massa) => GRENS / (dx * massa);

// Som van een oneven aantal golven rond λ = 1 nm. Impuls als veelvoud van p₀ = h/λ₀,
// positie in nm. De golven liggen op gelijke afstand binnen twee standaardafwijkingen.
export function golvenreeks(aantal, spreiding) {
  const m = (aantal - 1) / 2;
  const stap = m ? 2 * spreiding / m : 0;
  const golven = Array.from({ length: aantal }, (_, i) => {
    const afwijking = (i - m) * stap;
    return { p: 1 + afwijking, gewicht: Math.exp(-((afwijking / spreiding) ** 2) / 4) };
  });
  const totaal = golven.reduce((som, g) => som + g.gewicht, 0);
  const kans = golven.reduce((som, g) => som + g.gewicht ** 2, 0);
  const dp = Math.sqrt(golven.reduce((som, g) => som + g.gewicht ** 2 * (g.p - 1) ** 2, 0) / kans);
  return { golven, totaal, dp, herhaling: stap ? 1 / stap : Infinity };
}

export function som(x, { golven, totaal }) {
  let uitkomst = 0;
  for (const { p, gewicht } of golven) uitkomst += gewicht * Math.cos(2 * Math.PI * p * x);
  return uitkomst / totaal;
}

export function normaal(trek = Math.random) {
  return Math.sqrt(-2 * Math.log(1 - trek())) * Math.cos(2 * Math.PI * trek());
}

export function spreidingVan(waarden) {
  if (waarden.length < 2) return null;
  const midden = waarden.reduce((a, b) => a + b, 0) / waarden.length;
  return Math.sqrt(waarden.reduce((a, b) => a + (b - midden) ** 2, 0) / (waarden.length - 1));
}

export function macht(waarde, cijfers = 2) {
  const [getal, exponent] = waarde.toExponential(cijfers - 1).split('e');
  const boven = [...String(+exponent)].map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
  return getal.replace('.', ',') + ' × 10' + boven;
}
