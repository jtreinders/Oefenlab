// Natuurkundige constanten voor de Weerlab-rekenkern.
// Elke waarde met eenheid en bron. Geen kennis van het scherm.

export const CONST = Object.freeze({
  g: 9.81,          // m/s², zwaarteveldsterkte
  cp: 1004,         // J/(kg·K), soortelijke warmte droge lucht bij constante druk
  Rd: 287,          // J/(kg·K), gasconstante droge lucht
  Lv: 2.501e6,      // J/kg, verdampingswarmte water bij 0 °C
  eps: 0.622,       // molmassa water / molmassa droge lucht
  p0: 1013.25,      // hPa, luchtdruk op zeeniveau (standaardatmosfeer)
  H: 8400,          // m, schaalhoogte van de atmosfeer (vereenvoudigde drukformule)
  T0K: 273.15       // K bij 0 °C
});

// Bronnen (zie overdracht/weerlab/03-simulatiemodel.md):
// - Verzadigingsdampdruk: Bolton, D. (1980). Monthly Weather Review 108, 1046–1053.
// - Droog- en natadiabatische temperatuurgradiënt: Wallace, J.M. & Hobbs, P.V. (2006).
//   Atmospheric Science: An Introductory Survey, 2e druk, hoofdstuk 3.

// Schoolvuistregels (besluit B4, 23 oktober 2026). Alleen voor teksten en opdrachten;
// de rekenkern rekent zelf met de echte waarden.
export const VUISTREGEL = Object.freeze({
  droog: 1.0,        // °C per 100 m
  nat: 0.5,          // °C per 100 m
  wolkenbasis: 125   // m per °C verschil tussen temperatuur en dauwpunt
});
