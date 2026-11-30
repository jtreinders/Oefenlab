# Actuele dekking van Rekenlab

Rekenlab telt **115 actieve vaardigheden** bij generator **2.20.0**.
De ontwerpcatalogus telt **162 ontwerpdoelen** in vier domeinen. De stand verwerkt de acht 4V-doelen. Zes zijn nieuw in de registratie. Twee bestaande vaardigheden hebben extra antwoordvormen. De plaatsingsprofielen blijven voorlopig.
De aantallen volgen uit de runtime en de matrix.

| Dekking per ontwerp-ID | Aantal |
| --- | ---: |
| actief binnen broncontract | 74 |
| gedeeltelijk actief | 21 |
| gedeeltelijke runtimeoverlap | 20 |
| ontbreekt | 44 |
| bronprototype | 3 |

In dekking.json staat per ontwerp welke runtimevaardigheid of bronvorm beschikbaar is,
wat een antwoord aantoont en wat nog ontbreekt. Overlap geeft geen beheersing op een
ander ID. De catalogus en de app geven geen volledige curriculum- of referentieniveaudekking.

Backlog.json houdt de resterende ontwerpdoelen bij.
Zie [4V](../integratie4v/acceptatie.md) en [ontwerpselectie #707](https://github.com/jtreinders/Oefenlab/issues/707).
Het zelfstandige bewijs voor `rk.m.001` blijft open in [#584](https://github.com/jtreinders/Oefenlab/issues/584).
Draai `node bronnen/rekenlab/inventarisatie/maak.mjs --check`
voor de reproduceerbaarheidscontrole van de matrix, backlog en deze samenvatting.
