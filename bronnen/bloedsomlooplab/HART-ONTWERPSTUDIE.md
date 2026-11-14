# Hartmodel – ontwerpstudie 1 (niet publiceren)

Bestand: `concept-hartdoorsnede.svg`.

## Status
Dit is een **schematische vectorstudie**, geen gevalideerd anatomisch model en geen vervanging van `F.hart`. De bestaande live-site en `site/` blijven ongemoeid.

## Gelaagdheid
SVG-groepen: `bloedvaten`, `hartwand`, `holtes`, `kleppen`, `peesdraden`, `papillairspieren`, `stromingspijlen`, `labels`. Belangrijke onderdelen hebben stabiele ids.

## Kritische anatomische punten voor revisie
- Controleer de precieze ruimtelijke ligging en verbindingen van beide holle aders, longslagader, aorta en longaders. Deze versie geeft hun aansluitingen slechts schematisch weer.
- Zorg voor ondubbelzinnig zichtbare uitmondingen in de correcte boezem/kamer, inclusief echte dieptewerking.
- Vervang de vereenvoudigde klepvlakken door herkenbare tricuspidalis-, mitralis-, pulmonalis- en aortaklep. Peesdraden horen uitsluitend bij de atrioventriculaire kleppen.
- Controleer de doorsnede van het tussenschot en de veel dikkere wand van de linkerkamer.
- Maak onderscheid tussen bloedkleur als didactische codering en de werkelijke kleur van het weefsel.
- Stromingspijlen zijn momenteel nog zonder SVG-marker en moeten in de animatiefase pijlpunten krijgen.
- Het concept bevat nog geen ECG en geen bewegende animatie.

## Integratiecontract
Bestaande `F.hart(opt)`, `opt.hl`, `opt.klik`, `opt.cyclus`, `opt.route`, `data-id`-groepen en reduced-motion gedrag behouden. Pas productiecode pas aan na anatomische review. Bouw daarna tests voor alle aansluitingen en kleptoestanden, toegankelijkheid en animatie.

## Volgende stap
Anatomische beoordeling, correctie van deze vectorbasis en daarna pas een losstaande animatieprototype met één gemeenschappelijke tijdlijn voor ECG en mechanische hartslag.