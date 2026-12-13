export const beginVolume = 1;
export const interneOsmolen = 300;
export const zwelgrens = 1.5;

export function osmoseToestand(plant, volume, bad) {
  const binnen = interneOsmolen / volume;
  // Drukpotentiaal in dezelfde eenheid (π/RT) als de osmotische term.
  const druk = plant ? 2800 * Math.max(0, volume - 1) : 0;
  return { binnen, druk, verschil: binnen - bad - druk };
}

export function osmoseStap(plant, volume, bad) {
  if (!plant && volume >= zwelgrens) return zwelgrens;
  const { verschil } = osmoseToestand(plant, volume, bad);
  const volgende = Math.abs(verschil) < 0.1 ? volume : volume + 0.00022 * verschil;
  return plant ? volgende : Math.min(zwelgrens, volgende);
}

export function toniciteit(bad) {
  if (bad < interneOsmolen) return 'Hypotoon';
  if (bad > interneOsmolen) return 'Hypertoon';
  return 'Isotoon';
}
