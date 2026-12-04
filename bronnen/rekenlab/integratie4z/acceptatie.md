# Rekenlab 4Z — Meten en meetkunde

Generator 2.22.0 voegt negen vaardigheden toe. De kandidaat telt 139 actieve
runtimevaardigheden en 132 van 162 afgeronde ontwerpdoelen. De [dekkingsmatrix](../inventarisatie/LEESMIJ.md)
wordt uit de runtime, de catalogus en de vakuitleg afgeleid.

| Bron-PR | Ontwerpdoelen | Opgavevormen |
| --- | --- | --- |
| [#1010](https://github.com/jtreinders/Oefenlab/pull/1010) | rk.m.009, .015, .016, .019, .024 | Thermometers aflezen, temperatuurverandering, onbekende maat en haalbaarheid, omtrek en oppervlakte vergelijken, uitslagen en contactvlakken, saldi en begrotingen |
| [#1009](https://github.com/jtreinders/Oefenlab/pull/1009) | rk.m.027, .028, .029, .039 | Gradenboog aflezen en een hoekbeen plaatsen, hoekensommen, cirkeldelen herkennen, straal en diameter, omtrek en oppervlakte met π |

De makers hebben vijf tiers, foutfeedback per antwoordveld en hints. Uitleg
bevat per vaardigheid een uitgewerkt voorbeeld. Het hoekbeen volgt de klik op
de gradenboog of het getal uit het toetsenbordveld. Bij meten geven de
tekstalternatieven aan welke twee waarden op de gradenboog staan. De
temperatuurtekening heeft elf gelijkmatig verdeelde streepjes. De uitslag
toont zes vlakken op dezelfde schaal.

De leerlingroute en Vrij proberen gebruiken het bestaande antwoordcontract.
De integratietests lopen voor elk ID een volledige oefenreeks door en
controleren het Rekenhuis-ontvangstbewijs en een geweigerde dubbele uitkering.
Het 2.21.0-ijkpunt legde vóór integratie drie tiers van alle bestaande
varianten vast, plus een opgeslagen grafiekreeks. Het ijkpunt is afgeleid
van main-commit `826d7d0a2864e87bb89407c0145682d46c656af7`.

De bronmodeltests controleren samen 3.150 opgaven. De Chromium-rooktest
doorloopt voor elk nieuw ID één opgave bij zowel 390 als 1280 pixels. De
bronbouw, browserbouw, dekkingsmatrix en repositorycontrole zijn
reproduceerbaar. De basiscontrole meldt de bestaande waarschuwing over de
pauzeknop in Stereolab.

## Overdracht aan de volgende integratie

Pakket B volgt op deze versie. Gebruik de opgave-, uitleg- en
antwoordcontracten uit deze ronde, en voeg nieuwe beeldmodellen toe waar
nodig. Laat de historische 2.21.0-registratie en -opgaven intact.

De drie prototypes staan afzonderlijk in de bestaande backlog. Bij rk.m.001
vraagt [#584](https://github.com/jtreinders/Oefenlab/issues/584) nog expliciet
een gekoppeld docentoordeel voor het open meetplan. De open schatting van
rk.m.002 vraagt beoordeling van eigen referentie en toelichting. Het
prototypecontract heeft daarvoor een rubric en veilige opslag, maar geeft
geen automatische juistheid aan de vrije schatting. Voor rk.m.008 is de
schaaltekening van .010 bruikbaar. De volgende stap is een eigen generator
met startwaarde, schaalstap en markering, zodat aflezen los van
afrondinterval en meetprecisie wordt geoefend.
