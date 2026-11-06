# Urban & Street — register van beeldreferenties

Status: 1 november 2026. Dit register onderscheidt **daadwerkelijk opgeslagen beelden** van een eerder in de chat gegenereerd concept dat nog niet als binair bestand in de repository is opgenomen.

## Vastgelegde beeldbestanden

1. **Oorspronkelijk goedgekeurd Rekenhuis-concept** — [rekenhuis-goedgekeurd-concept.jpg](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg). Dit blijft de algemene kwaliteitsreferentie, niet een Urban-illustratie. Herkomst en SHA-256 staan in [visueel/LEESMIJ.md](../../bronnen/rekenhuis/visueel/LEESMIJ.md).
2. **Urban & Street materiaalreferentie** — [urban-street-referentiekaart.svg](../../bronnen/rekenhuis/visueel/urban-street-referentiekaart.svg). Nieuwe eigen vectorafbeelding met baksteen, beton, gerecycled hout en accentpalet. Vastgelegd op deze branch; geen spelachtergrond.
3. **Negen plaatsbare Urban-objecten, elk vier SVG-aanzichten** — [urban-trial/illustrations.json](../../site/wiskunde/rekenhuis/assets/urban-trial/illustrations.json) en de 36 SVG-bestanden in dezelfde map. Dit zijn echte spelassets; bron: [generate-urban.mjs](../../bronnen/rekenhuis/assets/generate-urban.mjs).
4. **Cozy-proefkamer als technisch precedent** — [beoordeling](../rekenhuis-cozy-proefkamer/beoordeling.md) en [1280 px-browserbeeld](../rekenhuis-cozy-proefkamer/ronde-2/1280-dpr1-kamer.png). Niet gebruiken als Urban-kleurreferentie.

## Echte browserbeelden van de proef, 4 november 2026

Zie [screenshots/](screenshots/) en [de beoordeling](beoordeling.md): volledige kamer en winkel op 390/768/1280 px, materiaalbeelden, dezelfde inrichting zonder proefschil en twaalf rotatiebeelden. Gemaakt met lokaal Chromium via `bronnen/rekenhuis/tests/browser-urban.py`; geen gegenereerde conceptafbeeldingen.

## Nog niet in de repository

Het eerder in de chat gegenereerde **Urban & Street-conceptbeeld** (isometrische jongerenkamer met baksteen, beton, sportdecoratie, skateboard en meubels) is visueel besproken, maar het afbeeldingsbestand is niet via de huidige GitHub-bestandstools als ongewijzigd origineel overgezet. Het is daarom **niet** als vastgelegd GitHub-bestand geregistreerd. Het concept bevat relatief veel gamingapparatuur/neon en is geen definitieve stijlstandaard. Een kopie van dat origineel moet apart als afbeelding worden toegevoegd voordat we het als blijvende bron kunnen aanwijzen.

## Acceptatie voor vervolg

Gebruik de originele goedgekeurde JPG voor algemene kwaliteit, de Urban-referentiekaart voor materiaalrollen, en echte browserbeelden voor beoordeling van de werkende kamer. Geen niet-bestaande screenshots of referentiebeelden claimen.

## Ronde 2, 5 november 2026

[PR #347](https://github.com/jtreinders/Oefenlab/pull/347) en [beoordeling](ronde-2/beoordeling.md): 60 directe Chromium-screenshots op 390/768/1280 px, met bed, stoel en kleed in vier rotaties, alle zes meubels samen, winkel en vergelijking zonder proefschil. De onbewerkte bestanden staan in [ronde-2/](ronde-2/).

## Ronde 3

[PR #351](https://github.com/jtreinders/Oefenlab/pull/351), [ontwerp](ronde-3/ontwerp.md) en [kritische vergelijking met ronde 2](ronde-3/beoordeling.md). De 73 directe browserbeelden staan in [ronde-3/](ronde-3/), inclusief alle nieuwe objecten, de ingerichte losse voorbeeldkamer op drie breedtes en de [SVG-aanzichtkaart](ronde-3/assetkaart.png). De twee achteraanzichten van de wandposter zijn bronaanzichten; de bestaande plaatsingsregels ondersteunen alleen 0 en 3.
