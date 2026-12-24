// Maandtemperaturen: World Weather Information Service van de WMO (gemiddelde van de laagste en hoogste dagtemperatuur).
// De meetperiodes verschillen per station; ze staan bij 'per'.
export const STATIONS = {
 "Trondheim": { "naam": "Trondheim", "lat": 63.4, "lon": 10.4, "t": [  -3.2,  -2.4,  0.5,  4.0,  9.6,  13.1,  14.3,  13.8,  10.1,  6.2,  0.9,  -1.6 ], "per": "1961–1990" },
 "Iqaluit": { "naam": "Iqaluit", "lat": 63.8, "lon": -68.5, "t": [  -26.6,  -28.0,  -23.7,  -14.8,  -4.3,  3.5,  7.7,  6.8,  2.1,  -4.8,  -12.8,  -22.7 ], "per": "1971–2000" },
 "Bergen": { "naam": "Bergen", "lat": 60.4, "lon": 5.3, "t": [  1.6,  1.8,  3.4,  6.0,  10.6,  13.5,  14.6,  14.5,  11.6,  8.9,  4.8,  2.6 ], "per": "1961–1990" },
 "Goose Bay": { "naam": "Goose Bay", "lat": 53.3, "lon": -60.4, "t": [  -18.1,  -16.2,  -9.6,  -1.6,  5.1,  11.0,  15.3,  14.4,  9.2,  2.4,  -4.5,  -13.9 ], "per": "1971–2000" },
 "Lima": { "naam": "Lima", "lat": -12.0, "lon": -77.1, "t": [  22.5,  22.9,  22.6,  21.0,  18.9,  17.5,  16.9,  16.5,  16.6,  17.5,  19.1,  20.8 ], "per": "periode niet vermeld" },
 "Salvador": { "naam": "Salvador", "lat": -12.9, "lon": -38.5, "t": [  26.8,  26.9,  27.1,  25.8,  25.4,  24.3,  23.8,  23.9,  24.5,  25.3,  25.9,  26.1 ], "per": "1961–1990" },
 "Kaapstad": { "naam": "Kaapstad", "lat": -34.0, "lon": 18.6, "t": [  20.9,  21.1,  19.8,  17.4,  14.9,  13.0,  12.2,  12.7,  13.9,  15.9,  18.4,  19.9 ], "per": "1961–1990" },
 "Durban": { "naam": "Durban", "lat": -30.0, "lon": 30.9, "t": [  24.5,  24.6,  23.9,  21.8,  19.1,  16.8,  16.6,  17.6,  19.3,  20.4,  21.8,  23.4 ], "per": "1961–1990" }
};
export const PAREN = [
  { id: 'noord', a: 'Trondheim', b: 'Iqaluit', naam: 'Noorwegen en Noord-Canada', foto: 'jan', warm: 'a', t: 'De plaatsen liggen even ver naar het noorden. Langs Noorwegen stroomt vrij warm water. De wind komt daar vaak van zee en brengt die warmte naar het land. Bij Iqaluit is de zee in de winter bevroren en komt de wind vaak van koud land.' },
  { id: 'west', a: 'Bergen', b: 'Goose Bay', naam: 'Bergen en Oost-Canada', foto: 'jan', warm: 'a', t: 'Bergen ligt veel noordelijker en is toch warmer in de winter. Langs Oost-Canada stroomt de koude Labradorstroom naar het zuiden. Ook komt de wind daar vaak van het koude land.' },
  { id: 'zuid', a: 'Lima', b: 'Salvador', naam: 'Peru en Brazilië', foto: 'jul', warm: 'b', t: 'Beide plaatsen liggen ongeveer 12 graden onder de evenaar. Langs Peru stroomt de koude Humboldtstroom. Langs Brazilië stroomt warm water. Daarom is het in Lima het hele jaar koeler.' },
  { id: 'kaap', a: 'Kaapstad', b: 'Durban', naam: 'Twee kusten van Zuid-Afrika', foto: 'jul', warm: 'b', t: 'Aan de westkust stroomt koud water, aan de oostkust warm water. Kaapstad ligt ook iets zuidelijker. Het verschil komt dus niet alleen door de zeestroom.' }
];
// pad = punten [lengte, breedte] waar de stroom ongeveer loopt; r = kleur van de pijl
export const STROMEN = [
  { id: 'golf', naam: 'Golfstroom', soort: 'warm', pad: [[-80, 26], [-77, 33], [-68, 38], [-55, 41], [-42, 45]], t: 'Warm water stroomt van Midden-Amerika langs de Verenigde Staten naar het noordoosten.' },
  { id: 'drift', naam: 'Noord-Atlantische stroom', soort: 'warm', pad: [[-42, 45], [-28, 51], [-14, 57], [-2, 62], [8, 68]], t: 'Het verlengde van de Golfstroom. Het water is bij Europa al afgekoeld, maar nog warm voor deze breedte. Daardoor blijven havens in Noorwegen in de winter ijsvrij.' },
  { id: 'labrador', naam: 'Labradorstroom', soort: 'koud', pad: [[-59, 65], [-59, 60], [-53, 54], [-50, 47]], t: 'Koud water stroomt van het noorden langs de oostkust van Canada. Het neemt ijsbergen mee.' },
  { id: 'humboldt', naam: 'Humboldtstroom', soort: 'koud', pad: [[-76, -45], [-75, -35], [-73, -24], [-78, -13], [-84, -5]], t: 'Koud water stroomt langs Chili en Peru naar het noorden. Er komt ook koud water uit de diepte omhoog. Daar zit veel voedsel in, dus er is veel vis.' },
  { id: 'benguela', naam: 'Benguelastroom', soort: 'koud', pad: [[17, -34], [14, -28], [12, -21], [9, -14]], t: 'Koud water stroomt langs Namibië naar het noorden. Boven koud water ontstaat weinig regen. Aan de kust ligt een woestijn.' },
  { id: 'agulhas', naam: 'Agulhasstroom', soort: 'warm', pad: [[38, -18], [35, -26], [31, -31], [25, -35]], t: 'Warm water stroomt langs de oostkust van Zuid-Afrika naar het zuiden.' },
  { id: 'kuroshio', naam: 'Kuroshio', soort: 'warm', pad: [[122, 21], [128, 28], [137, 32], [148, 36], [160, 38]], t: 'De “Golfstroom” van Azië: warm water stroomt langs Japan naar het noordoosten.' },
  { id: 'californie', naam: 'Californiëstroom', soort: 'koud', pad: [[-130, 47], [-126, 40], [-121, 33], [-114, 25]], t: 'Koel water stroomt langs de westkust van de Verenigde Staten naar het zuiden.' }
];
