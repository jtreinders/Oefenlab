# Diersilhouetten voor biologie

`keuze.csv` noemt per silhouet de naam, de soort, de maker, de licentie en het nummer bij [PhyloPic](https://www.phylopic.org). Alle beelden zijn CC0 of publiek domein.

Een silhouet toevoegen:

1. Zoek het beeld op phylopic.org en controleer de licentie op de pagina van het beeld.
2. Zet een regel in `keuze.csv`.
3. Download alle png-bestanden als `<nummer>.png` in een map buiten de repository.
4. Draai `pip install potracer pillow` en daarna `python3 bronnen/biologie-silhouetten/bouw.py <map>`.

Dat maakt `site/biologie/silhouet-data.js`. Tekenen gaat met `site/biologie/silhouet.js`.
