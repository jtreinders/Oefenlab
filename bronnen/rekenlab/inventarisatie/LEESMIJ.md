# Actuele dekking van Rekenlab

Rekenlab telt **102 actieve vaardigheden** bij generator **2.18.0**.
De ontwerpcatalogus telt **162 ontwerpdoelen** in vier domeinen. De stand verwerkt de acht 4T-vaardigheden. De plaatsingsprofielen blijven voorlopig.
De aantallen volgen uit de runtime en de matrix.

| Dekking per ontwerp-ID | Aantal |
| --- | ---: |
| actief binnen broncontract | 59 |
| gedeeltelijk actief | 23 |
| gedeeltelijke runtimeoverlap | 23 |
| ontbreekt | 54 |
| bronprototype | 3 |

In dekking.json staat per ontwerp welke runtimevaardigheid of bronvorm beschikbaar is,
wat een antwoord aantoont en wat nog ontbreekt. Overlap geeft geen beheersing op een
ander ID. De catalogus en de app geven geen volledige curriculum- of referentieniveaudekking.

Backlog.json bevat de resterende ontwerpdoelen en de acht prioriteiten voor 4U.
Zie [4T](../integratie4t/acceptatie.md) en [4U #703](https://github.com/jtreinders/Oefenlab/issues/703).
Draai `node bronnen/rekenlab/inventarisatie/maak.mjs --check`
voor de reproduceerbaarheidscontrole van de matrix, backlog en deze samenvatting.
