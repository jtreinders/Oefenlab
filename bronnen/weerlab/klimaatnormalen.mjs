// Klimaatgemiddelden per maand voor regionale modellen. Soort: klimaatgemiddelde.
// Alleen gemeten stationsnormalen met bron en periode; geen eigen schattingen.
export const NORMALEN = Object.freeze({
  canada: Object.freeze({
    station: 'Stony Rapids Airport, Saskatchewan',
    ligging: 'ca. 59,25° N, 105,84° W; ongeveer 60 km van de Canada-locatie in het register',
    periode: '1981–2010',
    bron: 'Environment and Climate Change Canada, Canadian Climate Normals 1981–2010 (station Stony Rapids). Overgenomen via de klimaattabel op en.wikipedia.org/wiki/Stony_Rapids, 31 oktober 2026.',
    licentie: 'Gegevens van de Canadese overheid (Open Government Licence – Canada); bron vermeld.',
    // jan … dec
    temperatuur: Object.freeze([-24.8, -21.2, -14.1, -3.0, 5.6, 12.9, 15.9, 14.0, 7.5, -0.5, -12.4, -21.4]), // °C, daggemiddelde
    neerslag: Object.freeze([19.3, 15.3, 20.6, 18.9, 32.0, 45.6, 62.4, 70.3, 59.3, 34.6, 30.1, 17.8]),        // mm, totaal (regen + sneeuw als water)
    regen: Object.freeze([0.1, 0.0, 0.4, 5.2, 22.5, 45.5, 62.4, 70.3, 57.2, 16.7, 1.7, 0.3])                 // mm; alleen om het model te toetsen
  })
});
