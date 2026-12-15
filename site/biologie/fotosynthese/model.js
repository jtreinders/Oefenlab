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

// Belletjesproef met waterpest (basisstof vmbo). Hetzelfde lesmodel als hierboven:
// een lamp op afstand d geeft licht ∝ 1/d² (op 10 cm het maximum van de schuif),
// natriumwaterstofcarbonaat levert CO₂ en de watertemperatuur is de bladtemperatuur.
// De zuurstofbelletjes volgen de netto fotosynthese: de plant gebruikt zelf ook zuurstof.
export const bicarbonaatCo2 = { geen: 150, weinig: 420, veel: 1200 };

export function lichtOpAfstand(afstand) {
  return Math.min(1600, 1600 * (10 / afstand) ** 2);
}

export function belletjes({ afstand, bicarbonaat, water, lamp }) {
  const licht = lamp === 'uit' ? 0 : lichtOpAfstand(afstand);
  const resultaat = fotosynthese({ licht, co2: bicarbonaatCo2[bicarbonaat] ?? 420, temperatuur: water });
  return { licht, ...resultaat, perMinuut: Math.max(0, Math.round(2 * resultaat.netto)) };
}
