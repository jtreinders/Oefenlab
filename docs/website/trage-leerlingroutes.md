# Technische inventarisatie van trage leerlingroutes

Steekproef voor Fable op Oefenlab-commit `958970bf` van 25 december 2026. Per route twee nieuwe Chromium 156-profielen op 390 × 844 px (mobiel, 85 ms vertraging, 1,6 Mbit/s download, CPU ×4 vertraagd) en 1280 × 900 px (desktop, zonder vertraging). De bestanden kwamen van een lokale HTTP-server zonder compressie. De tabel toont mediane tijd tot `DOMContentLoaded`. De grootste downloads zijn geobserveerde overdrachten rond de start. Waar de pagina na het eerste scherm verder laadt, kan de exacte hoeveelheid per meetvenster verschillen. Dit zijn vergelijkbare labmetingen, geen productiepercentielen.

| Leerlingroute | Mobiel | Desktop | Bevinding bij het openen |
| --- | ---: | ---: | --- |
| [Zon, maan en sterren](https://jtreinders.nl/natuurkunde/heelallab/index.html) | 7,19 s | 0,85 s | Circa 2,02 MiB in 23 requests. Three.js neemt 655 KiB in en de vier grootste texturen samen ongeveer 1 MiB. Dit is de zwaarste koude start in de steekproef. |
| [Hart en bloedsomloop](https://jtreinders.nl/biologie/bloedsomloop/bloedsomlooplab.html) | 6,40 s | 0,66 s | Circa 1,15 MiB in 32 requests. Het startscript is 404 KiB, de hartfoto 164 KiB. Meerdere scripts staan in de kritieke laadroute. |
| [Bouw je rekenhuis](https://jtreinders.nl/wiskunde/rekenhuis/index.html) | 4,96 s | 1,27 s | 85 requests. Op mobiel was rond het meetmoment 623 KiB binnen, op desktop 1,68 MiB. Inrichtingsdata is 158 KiB en meerdere meubelbeelden laden al in de eerste fase. |
| [Reactievergelijkingen](https://jtreinders.nl/scheikunde/reactielab.html) | 2,70 s | 0,68 s | 267 KiB verdeeld over 15 requests. De HTML met ingebedde logica is 115 KiB. |
| [Spijsvertering](https://jtreinders.nl/biologie/spijsvertering/spijsverteringslab.html) | 2,29 s | 0,59 s | De 2D-start kost 400 KiB. De apart geladen 3D-route gebruikt een torsobestand van 2,93 MiB en Three.js r128 van 589 KiB. Beide bestanden blijven buiten de 2D-start. |
| [Rekenlab](https://jtreinders.nl/wiskunde/rekenlab/index.html) | 2,04 s | 0,34 s | Op desktop verschenen 173–223 requests in het meetvenster. Een deel van de uitlegmodules wordt na de start geladen. Het aantal requests bij koude start nader uitsplitsen naar functie en tijdstip. |
| [Cellen](https://jtreinders.nl/biologie/cellen/cellenlab.html) | 1,77 s | 0,35 s | Circa 445 KiB in 16 requests. Het eerste waterpestbeeld is 183 KiB en daarmee de grootste download. |
| [Weer en klimaat](https://jtreinders.nl/aardrijkskunde/weerlab/index.html) | 1,23 s | 0,41 s | De eerste interface verschijnt vrij snel. Desktop haalt in het meetvenster circa 1,78 MiB op voor onder meer de begroeiingsatlas (782 KiB), reliëf (377 KiB) en bodem (284 KiB). Controleer wachttijd en eerste bruikbare kaart afzonderlijk. |

Werk voor Fable begint bij de koude mobiele starts van Zon, maan en sterren en Hart en bloedsomloop. Meet voor Rekenhuis apart welk deel nodig is om het eerste scherm te bedienen. Meet bij Spijsvertering de 2D-start en de eerste 3D-klik apart. Meet bij Weer en klimaat vanaf het openen tot het eerste bruikbare landschap. De inventarisatie heeft geen labbestanden gewijzigd.
