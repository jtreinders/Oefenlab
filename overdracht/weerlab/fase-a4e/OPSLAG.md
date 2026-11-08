# A4e — opslagfouten zichtbaar maken

Broncontrole liet zien dat de atlas fouten van `localStorage.setItem` stil
opving. De proef bleef werken, maar een leerling zag niet dat tekst na afsluiten
kon verdwijnen. De normale aanwijzing dat een conclusie wordt bewaard was dan
onvoldoende begrensd.

Een korte statusmelding zegt nu dat lokaal bewaren niet lukt, dat verder werken
in het tabblad mogelijk is en dat de leerling de tekst vóór afsluiten moet kopiëren.
De melding is niet blokkerend en wordt bij herhaalde fouten niet steeds opnieuw
herschreven. Na een geslaagde opslag verdwijnt ze. Ontbrekende meldingmarkup uit
een oudere gecachte HTML-versie verhindert de app niet.

Geen nieuwe opslagsleutel, externe opslag of leerlingdataverwerking. De bestaande
instellingen, antwoorden en teksten blijven dezelfde gegevensstructuur gebruiken.

Werkelijk getest: 18 browsergevallen, Chromium/Firefox/WebKit × 390/768/1280 ×
quotaweigering/lees-en-schrijfblokkade. De melding is zichtbaar en heeft `role=status`;
invoer en werkvormen blijven werken. Na herstel verdwijnt de melding en overleeft
de tekst herladen. Geen paginafouten of horizontale overloop. Dit simuleert
browserfouten; geen fysieke iPhone of echte schermlezer getest. Bouw, structuur,
algemene controle en elf gerichte model-/opdrachttests slagen.

Reproduceren: `python3 bronnen/weerlab/tests/a4e-opslag-browser.py`.
Het bericht maakt mislukte opslag zichtbaar; het kan een door de browser geweigerde
schrijfhandeling niet afdwingen.
