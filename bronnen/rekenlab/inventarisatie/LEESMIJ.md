# Actuele dekking van Rekenlab

Rekenlab telt **109 actieve vaardigheden** bij generator **2.19.0**.
De ontwerpcatalogus telt **162 ontwerpdoelen** in vier domeinen. De stand verwerkt de zeven 4U-vaardigheden. De plaatsingsprofielen blijven voorlopig.
De aantallen volgen uit de runtime en de matrix.

| Dekking per ontwerp-ID | Aantal |
| --- | ---: |
| actief binnen broncontract | 66 |
| gedeeltelijk actief | 23 |
| gedeeltelijke runtimeoverlap | 20 |
| ontbreekt | 44 |
| bronprototype | 9 |

In dekking.json staat per ontwerp welke runtimevaardigheid of bronvorm beschikbaar is,
wat een antwoord aantoont en wat nog ontbreekt. Overlap geeft geen beheersing op een
ander ID. De catalogus en de app geven geen volledige curriculum- of referentieniveaudekking.

Backlog.json bevat de resterende ontwerpdoelen en de acht bestaande kandidaten voor 4V.
Zie [4U](../integratie4u/acceptatie.md), de [integratievolgorde voor 4V](voorstel-4v.md) en [4V #707](https://github.com/jtreinders/Oefenlab/issues/707).
Het zelfstandige bewijs voor `rk.m.001` blijft open in [#584](https://github.com/jtreinders/Oefenlab/issues/584).
Draai `node bronnen/rekenlab/inventarisatie/maak.mjs --check`
voor de reproduceerbaarheidscontrole van de matrix, backlog en deze samenvatting.
