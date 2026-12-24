// Mijnbouw en raffinage van koper, mijnbouw van kobalt en lithium: U.S. Geological Survey, Mineral Commodity Summaries 2026, schatting voor 2025 (publiek domein).
// Lithium: zonder de Verenigde Staten, want dat cijfer is geheim. Raffinage van kobalt: IISD, Commodity Profile Cobalt (2026), schatting voor 2023.
// Aandeel van de wereld in procenten, afgerond. De rest is 'andere landen'.
export const STOF = {
  koper: { naam: 'koper', waarvoor: 'Koper geleidt stroom goed. Het zit in de printplaat en in alle draadjes.', mijn: [['Chili', 23], ['Congo-Kinshasa', 14], ['Peru', 12], ['China', 8], ['Rusland', 6]], raffinage: [['China', 48], ['Congo-Kinshasa', 10], ['Chili', 6], ['Japan', 5], ['Rusland', 3]], jaar: { mijn: '2025', raffinage: '2025' } },
  kobalt: { naam: 'kobalt', waarvoor: 'Kobalt zit in de batterij. Het zorgt dat de batterij lang meegaat.', mijn: [['Congo-Kinshasa', 74], ['Indonesië', 14], ['Rusland', 2]], raffinage: [['China', 80], ['Finland', 6], ['Canada', 3], ['Japan', 2], ['Madagaskar', 2]], jaar: { mijn: '2025', raffinage: '2023' } },
  lithium: { naam: 'lithium', waarvoor: 'Lithium zit in de batterij. Het is een heel licht metaal.', mijn: [['Australië', 32], ['China', 21], ['Chili', 19], ['Zimbabwe', 10], ['Argentinië', 8]], raffinage: null, jaar: { mijn: '2025' } }
};
// Plekken op de kaart: [lengtegraad, breedtegraad]
export const MIJN = { koper: { plek: [-68.9, -22.3], land: 'Chili' }, kobalt: { plek: [25.5, -10.7], land: 'Congo-Kinshasa' }, lithium: { plek: [-66.7, -23.5], land: 'Argentinië' } };
export const CHINA = [115, 27], FABRIEK = [114.1, 22.5], ROTTERDAM = [4.1, 51.9], ACCRA = [-0.2, 5.5];
// Vaarroutes als punten in zee. Het zijn voorbeelden, geen echte reizen.
export const ZEE = {
  koper: [[-68.9, -22.3], [-70.4, -23.6], [-110, -20], [-150, -8], [-180, 2]], koper2: [[180, 2], [150, 14], [122, 21], [115, 27]],
  lithium: [[-66.7, -23.5], [-70.4, -23.6], [-110, -20], [-150, -8], [-180, 2]], lithium2: [[180, 2], [150, 14], [122, 21], [115, 27]],
  kobalt: [[25.5, -10.7], [31, -29.9], [48, -28], [75, -10], [95, 2], [101, 2.5], [104.5, 1.2], [110, 10], [115, 27]],
  europa: [[114.1, 22.5], [110, 10], [104.5, 1.2], [101, 2.5], [95, 6], [80, 5], [52, 13], [43.3, 12.5], [38, 20], [32.6, 30], [32.3, 31.4], [20, 34.5], [11, 37.6], [-5.6, 36], [-9.8, 38], [-9.8, 44], [-5, 48.8], [1.5, 51], [4.1, 51.9]],
  ghana: [[4.1, 51.9], [1.5, 51], [-5, 48.8], [-9.8, 44], [-17.5, 28], [-18.5, 14], [-13, 7], [-7, 3.8], [-0.2, 5.5]]
};
// Fraunhofer IZM (2024), Life Cycle Assessment of the Fairphone 5: kg CO2-equivalent bij drie jaar gebruik, en de daling per jaar bij langer gebruik.
export const FASEN = [['maken', 32.7], ['vervoeren', 2.8], ['opladen', 6.6], ['verwerken als afval', .04]];
export const PERJAAR = { 3: 14, 5: 14 * .72, 8: 14 * .54, 10: 14 * .49 };
export const ACCU = { 3: 'geen', 5: 'één', 8: 'twee', 10: 'drie' };
