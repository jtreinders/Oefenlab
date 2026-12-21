// Rekenkern van het lab Osmose. Geen DOM: ook te gebruiken in node-tests.
// Volume is relatief (1 = beginvolume van de celinhoud). Concentraties in mOsm/L.
export const beginVolume = 1;
export const interneOsmolen = 300;
export const zwelgrens = 1.5;
const evenwichtsmarge = 0.1; // mOsm/L, ook voor de richting in het beeld

export function osmoseToestand(plant, volume, bad) {
  const binnen = interneOsmolen / volume;
  // Drukpotentiaal in dezelfde eenheid (π/RT) als de osmotische term.
  const druk = plant ? 2800 * Math.max(0, volume - 1) : 0;
  return { binnen, druk, verschil: binnen - bad - druk };
}

export function osmoseStap(plant, volume, bad) {
  if (!plant && volume >= zwelgrens) return zwelgrens;
  const { verschil } = osmoseToestand(plant, volume, bad);
  const volgende = Math.abs(verschil) < evenwichtsmarge ? volume : volume + 0.00022 * verschil;
  return plant ? volgende : Math.min(zwelgrens, volgende);
}

export function toniciteit(bad) {
  if (bad < interneOsmolen) return 'Hypotoon';
  if (bad > interneOsmolen) return 'Hypertoon';
  return 'Isotoon';
}

// De drie baden van de instap. Zoet water bevat een beetje opgeloste stof (zoals kraanwater).
export const baden = { zoet: 20, gelijk: 300, zout: 600 };
export const badNamen = { zoet: 'Zoet water', gelijk: 'Even zout als de cel', zout: 'Zout water' };
export const badKort = { zoet: 'Zoet water', gelijk: 'Gelijk', zout: 'Zout water' };

// Volume na lange tijd (evenwicht). Een dierlijke cel boven de zwelgrens barst.
export function eindVolume(plant, bad, start = beginVolume) {
  let volume = start;
  for (let i = 0; i < 6000; i++) {
    const volgende = osmoseStap(plant, volume, bad);
    if (Math.abs(volgende - volume) < 1e-7) return volgende;
    volume = volgende;
  }
  return volume;
}

export const gebarsten = (plant, volume) => !plant && volume >= zwelgrens;

// Netto waterstroom: 'in', 'uit' of 'geen'.
export function richting(plant, volume, bad) {
  if (gebarsten(plant, volume)) return 'geen';
  const { verschil } = osmoseToestand(plant, volume, bad);
  if (Math.abs(verschil) < evenwichtsmarge) return 'geen';
  return verschil > 0 ? 'in' : 'uit';
}

// Toestand van de cel in woorden.
// Plant: turgor, slap of plasmolyse. Dier: gekrompen, normaal, gezwollen of gebarsten.
export function celToestand(plant, volume) {
  if (plant) return volume > 1.005 ? 'turgor' : volume < 0.97 ? 'plasmolyse' : 'slap';
  if (volume >= zwelgrens) return 'gebarsten';
  return volume < 0.97 ? 'gekrompen' : volume > 1.03 ? 'gezwollen' : 'normaal';
}

// Waterpotentiaal in MPa bij 20 °C: ψ = ψs + ψp, met ψs = −c·R·T (c in mol/m³ = mOsm/L).
export const mpaPerMosm = 8.314 * 293.15 / 1e6;
export function waterpotentiaal(plant, volume, bad) {
  const { binnen, druk } = osmoseToestand(plant, volume, bad);
  const osmotisch = -binnen * mpaPerMosm;
  const drukpotentiaal = druk * mpaPerMosm;
  return { osmotisch, druk: drukpotentiaal, binnen: osmotisch + drukpotentiaal, buiten: -bad * mpaPerMosm };
}

// Didactische tekenschaal (lengte) voor de celinhoud.
// Bewust overdreven: bij plasmolyse krimpt de breedte lineair met het volume, niet met de derdemachtswortel.
export function tekenSchaal(plant, volume) {
  if (plant) return volume < 1 ? Math.max(0.5, volume) : 1;
  return volume < 1 ? Math.max(0.6, 1 - 0.85 * (1 - volume)) : 1 + 0.7 * (Math.min(volume, zwelgrens) - 1);
}
