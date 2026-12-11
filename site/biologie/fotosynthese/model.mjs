export function fotosynthese({ licht, co2, temperatuur }) {
  // Relatieve capaciteiten: verzadiging voor licht/CO₂, een optimum voor temperatuur.
  const capaciteiten = [licht / (licht + 240), co2 / (co2 + 300),
    Math.exp(-((temperatuur - 27) ** 2) / 260)];
  const laagste = Math.min(...capaciteiten);
  const bruto = 28 * laagste;
  const ademhaling = 1.8 * 2 ** ((temperatuur - 20) / 10);
  return {
    bruto, ademhaling, netto: bruto - ademhaling,
    beperkend: ['Licht', 'CO₂', 'Temperatuur'].filter((_, i) => capaciteiten[i] <= laagste + 0.015)
  };
}
