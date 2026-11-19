# Actuele dekking van Rekenlab

De actieve registry bevat **69 vaardigheden** bij generator **2.10.0**.
De canonieke catalogus telt **162 ontwerpen** in vier domeinen. PR #489 is de referentie voor 4L.
De aantallen volgen uit de runtime en de matrix.

| Dekking per ontwerp-ID | Aantal |
| --- | ---: |
| ontbreekt | 75 |
| gedeeltelijk actief | 20 |
| actief binnen broncontract | 29 |
| bronprototype | 11 |
| gedeeltelijke runtimeoverlap | 27 |

In dekking.json staat per ontwerp welke runtimevaardigheid of bronvorm beschikbaar is,
wat een antwoord aantoont en wat nog ontbreekt. Overlap geeft geen beheersing op een
ander ID. De catalogus en de app geven geen volledige curriculum- of referentieniveaudekking.

Backlog.json bevat de open ontwerpdoelen op prioriteit. De 4N-selectie is onderbouwd
in [het voorstel](voorstel-4n.md). Draai `node bronnen/rekenlab/inventarisatie/maak.mjs --check`
voor de reproduceerbaarheidscontrole van de matrix, backlog en deze samenvatting.
