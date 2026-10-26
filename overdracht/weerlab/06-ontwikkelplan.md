# 6. Gefaseerd ontwikkelplan

Elke fase is één pull request (eerst als concept), met tests en screenshots, volgens de [ontwikkelafspraken](../ONTWIKKELAFSPRAKEN.md). Na elke fase beslist JT of de volgende begint. Pas vanaf fase 2 staat er iets in `site/`.

Verschil met het ChatGPT-plan: ChatGPT wilde eerst een klikbaar scherm zonder rekenkern. Ik draai dat om. De rekenkern is klein (fase 1 is een paar honderd regels), en hij bepaalt wat het scherm mag laten zien. Een scherm dat eerst gebouwd wordt, moet anders later opnieuw.

| Fase | Wat | Resultaat dat JT kan beoordelen | Staat online? |
|---|---|---|---|
| **0** | Dit ontwerp | Beslissingen B1–B8 | Nee |
| **1** | Rekenkern regenschaduw + tests | Een testrapport en een eenvoudige tabel/grafiek (statische pagina in `overdracht/`) met de uitkomsten uit de referentieberekening | Nee |
| **2** | Landschap en Uitleg-tabblad (Basis) | Klikbaar landschap, waterstromen, lagen, berghoogte- en windschuif, statusregel. Tegel + kaartplaatje. Alleen niveau Basis | Na akkoord: ja, als eerste versie |
| **3** | Moleculaire zoom verdamping en condensatie | Zoompaneel met zoomladder, 2D en 3D, schaalbalken. Verdamping met juiste richting (ook condensatie) | Ja |
| **4** | Oefenen, Vrij proberen, niveaus Gevorderd en Verdieping | Opdrachten uit deel 4, meetpaneel, vergelijken, hints en feedback. Druppel-zoom. Schematische waterbalans en begroeiing | Ja → **versie 1.0** |
| **5** | Wereldkaart met vier gebieden | Klimaatnormalen met bron, gebied zet het model; eerlijke grenzen per gebied | Ja |
| **6** | Uitbreidingen, elk apart te kiezen | Sneeuw/ijs-zoom, transpiratie-zoom, seizoenen, 3D-landschap, luchtdruk en fronten | Per keuze |

## Wat JT per fase controleert
- **Fase 1:** kloppen de getallen met wat je van een vwo-opgave verwacht? (Tabel C in de referentieberekening.)
- **Fase 2:** begrijpt een klas 1-leerling het landschap zonder uitleg van de docent? Is het leesbaar op het digibord en op een telefoon?
- **Fase 3:** is de zoom rustig en duidelijk? Klopt de schaal?
- **Fase 4:** kloppen opdrachten, hints en antwoorden? Liefst één keer in een klas proberen.
- **Fase 5:** kloppen de klimaatwaarden met de bronnen?

## Wat er nodig is van JT
- Antwoorden op B1–B8 (zie [LEESMIJ](LEESMIJ.md)).
- Na fase 2 en 4: tien minuten kijken op digibord en telefoon.
- Bij fase 4: welke begrippen en waarden jouw aardrijkskundemethodes gebruiken (zonder methodenamen in de app, zoals bij Waterlab).
