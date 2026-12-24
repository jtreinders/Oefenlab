/* Uitleg: een vaste vergelijking van dezelfde branderproef op twee temperaturen.
   De beginbellen zijn uitsluitend een schematische momentopname voor het beeld,
   ook bij pauze of minder beweging. Ze tellen niet mee in het warmtemodel. */
export const KOOKVERGELIJK = {
  verdampen: {
    label: 'Aan het wateroppervlak',
    soort: 'water',
    opt: {T: 20, gas: false, houd: true, kijk: 'oppervlak'},
    goed: true,
    feedback: 'Bij 20 °C ontsnappen sommige H₂O-moleculen aan het oppervlak van het vloeibare water. Daarvoor hoeft het water niet te koken.'
  },
  koken: {
    label: 'In dampbellen in het water',
    soort: 'koken',
    opt: {T: 100, gas: true, houd: true, kijk: 'oppervlak'},
    goed: false,
    feedback: 'Kijk: bij koken ontstaan óók in het water bellen met waterdamp. Bij een natte doek op kamertemperatuur gebeurt dat niet; water verdampt daar aan het oppervlak.'
  }
};

export function kookmomentBellen(glas, oppervlak) {
  const diepte = glas.bodem - oppervlak;
  const breedte = glas.x1 - glas.x0;
  if (diepte < 22 || breedte < 22) return [];
  return [[.18,.18,4], [.32,.45,5.5], [.49,.75,5], [.82,.36,5]].map(([x, y, r]) => ({
    soort: 'damp',
    x: glas.x0 + x * breedte,
    y: glas.bodem - y * diepte,
    r: Math.min(r, diepte*.12, breedte*.12), groei: false, vy: 15
  }));
}
