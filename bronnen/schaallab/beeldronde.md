# Van atoom tot heelal: detailbeelden
Het schaalcanvas toont de oorspronkelijke geometrie en maten. De detailkaart staat daar los van: een lokaal bronbeeld, een illustratie of een schematische uitleg staat naast de maat (op kleine schermen erboven). Label, maker en licentie zijn aanwezig bij het beeld. Met **Beeldsoort** kun je echte foto’s, microscoopbeelden en waarnemingen onderscheiden van illustraties en modellen. Met **Vergroot model** opent het schematische beeld in een eigen venster zonder de zoomstand te veranderen.

## Herkomst en definities
- De oorspronkelijke 150 objecten met beeld zijn behouden; ook de Voetbal uit de beeldpilot verschijnt nu in de objectkaart.
- De 186 aanvullingen bestaan uit 69 atoomillustraties, 90 kernschema’s en 27 voorbeelden van menselijke referentiematen, deeltjesschalen, afstanden, manen en kleine hemellichamen.
- De atoomillustraties tonen bronwaarden voor de covalente straal, met een **symbolische** wolk. Ze geven geen elektronbanen, exacte elektronenwolk, foto of vaste atoomrand weer. Elke kern toont exact het aantal protonen en neutronen; de stippen geven geen werkelijke posities of afmetingen weer. De getoonde elektrische RMS-ladingsstraal is de bronmaat en niet de straal van het getekende stippenpatroon.
- De zes afstandschema’s geven aan wát wordt gemeten. Bij manen en planetoïden hebben bekende beelden voorrang, met een apart maatschema als alternatief. Waar geen passend beeld met bevestigd hergebruik is gevonden (Varuna en Patientia), blijft alleen een maatdiagram, zonder fictieve vorm of oppervlak.
- De vijf NASA-maanbeelden, ESO-impressie, Hubble-opname en drie DAMIT-vormmodellen zijn lokaal opgeslagen. Het beeldregister noemt oorspronkelijke bestanden, auteurs, licenties, bewerkingen en hashes. De NASA-bron gebruikt de gepubliceerde [richtlijnen voor NASA-media](https://www.nasa.gov/nasa-brand-center/images-and-media/). De ESO- en ESA/Hubble-beelden en DAMIT-vormmodellen zijn CC BY 4.0 volgens de respectievelijke bronnen; de oorspronkelijke DAMIT-studies zijn vermeld.
- Geen extra externe netwerkverzoeken tijdens het leren. De toegankelijke bronlinks openen alleen op verzoek.

## Onderhoud
De compacte inline diagrammen worden gegenereerd door `site/natuurkunde/schaallab/aanvullende-beelden.js` op basis van de bestaande catalogus. De schaalbeeldentabel is ongewijzigd. Om de lokale bronbeelden opnieuw te verwerken, draai `python bronnen/schaallab/maak-waarnemingen.py` (Pillow en internet nodig; geen buildstap voor de gepubliceerde site). De nieuwe tests lopen met `node --test bronnen/schaallab/tests/aanvullende-beelden.test.mjs`.

- De catalogustegel is een gegenereerde redactionele compositie van een symbolische atoomwolk, de aarde en een sterrenstelsel in gescheiden beeldzones, geen schaalmeting of waarneming.
