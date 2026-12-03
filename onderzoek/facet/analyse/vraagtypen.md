# Vraagtypen en interacties

De Facet-FAQ bevestigt dat de openbare omgeving meerkeuze automatisch kan beoordelen en bij open vragen een correctievoorschrift kan tonen. Dat is documentatie over gedrag. Het aantal varianten per interactie en de exacte antwoordrepresentatie vereisen itemwaarnemingen. [Facet-FAQ](https://vo-oefenomgeving.facet.onl/facet-openbaar-portaal/veelgestelde-vragen)

## Interacties vastgesteld in item-XML

De verkorte itemhash verwijst naar de betreffende proefwaarneming. De antwoordrepresentatie is afgeleid uit de aanwezige QTI-declaraties. Toetsenbordgedrag, schermlezerondersteuning en de volledige beoordelingsuitvoer zijn niet per item gevalideerd.

| Technische naam | Functie en waarneming | Antwoord, beoordeling en component |
| --- | --- | --- |
| `qti-choice-interaction` | Keuze uit opties. Nederlandstalig voorbeeld `4dca177b73` met enkelvoudige cardinaliteit. | Antwoord-ID, expliciet correct-response-element en verwerkingslaag gezien. Lage complexiteit voor `mc`. Valideer optievolgorde en focus. |
| `qti-inline-choice-interaction` | Keuzelijst binnen lopende inhoud. NaSk1 `a9c1a1a656` combineert twee lijsten met media en MathML. | Afzonderlijke keuze-ID per lijst. Middelmatige complexiteit door inline weergave en meerdere antwoorden. Een gelabelde keuzelijst is een mogelijke native implementatie. |
| `qti-match-interaction` | Elementen koppelen. Nederlands `de436c8e14` en Engels `c67b8fae70`. | `directedPair` en meervoudige cardinaliteit. Hergebruik `koppel` zodra combinatieregels overeenkomen. Middelmatige complexiteit, inclusief bediening zonder slepen. |
| `qti-extended-text-interaction` | Uitgebreide open tekst. Biologie `45c0bb21d1` en economie `2bf5480ee6`. | Stringrespons. Eigen `open`-component kan invoer en rubric weergeven. Middelmatige complexiteit bij criteria, schermlezerlabels en afname. |
| `qti-hotspot-interaction` | Een gedefinieerd gebied in een afbeelding kiezen. Biologie `8b89df77d2`. | Identifier in plaats van alleen een pixelpositie. Hoge complexiteit door schaalbare gebieden, beeldbron en toetsenbordalternatief. |
| `qti-media-interaction` | Audiovisuele bron, zelfstandig of met een antwoordinteractie. Engels `4b03fa80a7`, muziek `210b6352b6`. | De bron en een technische waarde zijn los van het antwoord op de opgave. Vereist media-afspeler, rechten, transcript/ondertiteling en voorspelbare bediening. |
| Samengesteld | NaSk1 `a9c1a1a656` bevat meerdere interacties in één item. | Meerdere responsdeclaraties, bundeling in één item en gevalideerde deelbeoordeling. Hoge complexiteit zodra puntentoekenning afhankelijk is van combinaties. |

[Proefmetingen per item](../catalogus/proef.json) · [QTI-specificaties](https://www.1edtech.org/standards/qti/index)

## Overige onderzoekscategorieën

| Onderzoekscategorie | Bronstatus | Onderzoekspunt / component voor Toetslab |
| --- | --- | --- |
| Eén of meer keuzes | Meerkeuze algemeen beschreven. Onderscheid enkel/meervoudig volgt uit de interactie. | Optie-IDs, cardinaliteit, toetsenbord. `mc` en `mm`. |
| Korte of lange open tekst | Open vragen beschreven. Lengte en HTML-invoer per item vaststellen. | Tekstinvoer, rubrics, indien passend `woord` of `open`. |
| Getal, getal met eenheid, invulveld | Per item te bevestigen. | Eenheden, equivalentie, precisie en afronding. `getal` of `bereken` waar de regels passen. |
| Dropdown | Per item te bevestigen. | Keuzelijst, antwoord-ID en toetsbediening. |
| Ordenen, koppelen en slepen | Per item te bevestigen. | Volgorde of koppels bewaren. Bestaande `volgorde` en `koppel` alleen voor equivalente interacties. |
| Hotspot, afbeelding selecteren | Per item te bevestigen. | Coördinaten normaliseren en lijst-alternatief voor toetsenbord/voorlezen. |
| Tabel, grafiek | De diagramtool staat in CvTE-documentatie. | Semantische tabel en eigen grafiekeditor, punten en geometrie expliciet bewaren. |
| Meetkunde, wiskundeformule, chemische formule | MathJax geladen, wat een aanwijzing voor rendercapaciteit is. Invoervorm en scoring per item te bevestigen. | Bestaande modellen waar passend. Formulepresentatie, syntax en equivalentie als afzonderlijke componenten. |
| Elektrische schakeling | CvTE noemt het schakelbord voor NaSk1. | Eigen schakelingeditor met netlijst, toetsenbordalternatief en expliciete modelcontrole. |
| Audio en video | Mediacapaciteit in examenmetadata. | Afspeelfunctie, bediening, transcript en rechten per asset. |
| Samengestelde vraag | Voorkomen per item te bevestigen. | Meerdere interacties, gedeelde bron en expliciete deelpunten. |

Complexiteit is doorgaans laag voor enkelvoudige keuze en tekst, middel voor structurering en gevalideerde numerieke interacties, en hoog voor editors, interactieve bronnen en samengestelde scoring. De parser voor HTML-/ARIA-controltypen is lokaal met synthetische gegevens getest. Het neutrale formaat en de voorbeelden laten zien welke vorm Oefenlab zelf kan representeren. [NaSk1-hulpmiddelen](https://www.examenblad.nl/system/files/2025-03/vakspecifiek_nask1_vmbo-2025_v2.pdf#page=3) · [Voorbeelden](../voorbeelden/synthetische-vraagtypen.json)
