# Tweede Wereldoorlog en Holocaust

Het lab staat in `site/geschiedenis/tweede-wereldoorlog/` en gebruikt `site/gedeeld/stappenlab.js`.

| Bestand | Inhoud |
|---|---|
| `kern.js` | niveaus, gegevens voor Vrij proberen, vragenbank, tijdlijnen |
| `uitleg.js` | zes onderdelen en alle uitlegstappen |
| `uitleghulp.js` | hulpknoppen en animaties |
| `beeld.js` | kaarten, foto's en grafieken |
| `fotos.js`, `bronnen.csv` | beschrijving, maker en licentie per foto |
| `kaarten.js` | **gemaakt** met `kaarten.py`; niet met de hand aanpassen |

**Kaarten opnieuw maken:** zet de geojson-bestanden van Natural Earth in een map en draai `python3 kaarten.py <map>`. Nodig: Python met `shapely`, en Node. De bestandsnamen staan bovenin het script.

**Een niveau erbij (havo, vwo):** voeg het achteraan toe in `NIVEAUS`. Stappen, vragen en onderdelen met `min` doen vanzelf mee. Extra leerstof krijgt `min: 'havo'` of `min: 'vwo'`. Is minder dan de helft van de uitleg gedeeld, maak dan een eigen pagina (LABSTIJL.md §4a).

**Toon bij de Holocaust:** geen rollenspel of simulatie, geen schokkende foto's, geen vergelijkingen met het dagelijks leven, wel echte mensen en precieze woorden. Bedachte voorbeelden staan als bedacht vermeld.

Test: `node --test bronnen/tests/tweede-wereldoorlog.test.mjs`
