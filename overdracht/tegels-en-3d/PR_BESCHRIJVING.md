## Wat verandert er?

De startpagina toont de opgegeven leerjaren en niveaus op 21 tegels, naast het bestaande activiteitlabel. Ecologie blijft Simulatie; Reflections en de Boerenlabs blijven Spel.

Twintig scheikunde- en natuurkundepagina’s krijgen een lokale 3D-kijkstand met draaien, zoomen, labels, pauze en toetsenbordbediening. Onder andere: contactvlakken bij Druk, hefbomen en vier katrolopstellingen, voertuigen op de bestaande afstandsschaal, de gebouwde schakeling, deeltjes, moleculen, labapparatuur en indicatoren. Formulelab en Reactielab behouden hun bestaande 3D.

De bestaande proef en berekeningen blijven leidend. Tekenen, bouwen en opgaven beantwoorden blijft in het 2D-werkblad mogelijk. Bij vlakke kracht- en lichtschema’s voegt de kijkstand geen extra krachtcomponent of nieuw lichtmodel toe. Straling krijgt vier aanvullende 3D-modellen; de toegangsvraag en zestien oorspronkelijke animaties blijven behouden.

Nieuwe bestanden: gedeelde viewer, modellen, lokale CSS, SVGLoader r160 (MIT), browserregressies en overdrachtsverslag. Bronnen én gebouwde pagina’s zijn aangepast; geen bestand verplaatst of verwijderd. Het volledige overzicht staat in `overdracht/tegels-en-3d/VERWERKING.md` en `bestanden.tsv`.

## Controles

- Alle tegellabels gecontroleerd op 1280 en 390 pixels.
- Statische controle: 69 HTML-bestanden, 31 onderdelen, geen fouten.
- Volledige browsercontrole: 54 paginadoelen, geen JavaScript-fouten, ontbrekende of externe bronnen. Alleen de twee bestaande mobiele scrollwaarschuwingen van Schakelingenlab en practicum.
- Alle twintig nieuwe 3D-pagina’s: werkelijk WebGL-beeld, draaien met toetsen, labels, pauze, terug naar 2D en 390px-breedte.
- Gericht gecontroleerd: katrolverhoudingen/aangrijpingspunt, oppervlakteratio en antwoordmaskering, aantallen atomen en behoud tijdens reactie, indicatorkleur en wisselen van weergave, nucleonen/elektron bij straling.
- Zonder WebGL blijft 2D bruikbaar; minder beweging en geblokkeerde opslag getest. Bestaande Formulelab/Reactielab-3D en bediening-/auditregressies slagen.
- Bestaande Druk/Hefbomen/Verkeerslab-tests slagen. Elf gebouwde pagina’s zijn bytegelijk aan de gewijzigde bronnen.

Lokaal getest in Chromium. De nieuwe regressies zijn ook aan CI toegevoegd. Visuele/didactische kwaliteit blijft ter beoordeling; het verslag benoemt welke voorstellingen schematisch zijn. Niets naar Plesk gepubliceerd.
