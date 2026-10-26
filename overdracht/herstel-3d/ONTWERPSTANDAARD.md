# Ontwerpstandaard voor visualisaties

- Eén bronbeeld per proef. De 3D-laag bedekt exact de bronafmetingen; geen los kijkvenster, tweede uitlegkaart of tweede titel.
- Rechtsboven in dat kader 2D/3D, alleen als een inhoudelijk ruimtelijk model bestaat. Onbekende modellen blijven 2D; geen generieke SVG-extrusie.
- Rekenmodel en invoer behoren aan de app. Beide weergaven lezen dezelfde toestand. Teken- en meetinteracties blijven in de oorspronkelijke 2D-modus beschikbaar.
- Gebruik `ruimte-viewer.js` en `ruimte.css` voor nieuwe gedeelde kijkstanden. Bestaande goede viewers van Formulelab/Reactielab blijven behouden.
- Camerabediening: slepen, knijpen/wiel, links/rechts, +/− en Beginstand; pijltjes en Home op het canvas. Geen automatische cameradraaiing in nieuwe modellen. Labels zijn schakelbaar en blijven naar de camera gericht.
- Rustige lichte materialen; vak- en tekstkleuren uit bestaande vormgeving. Echte bol-, cilinder-, balk-, romp- of apparatuurgeometrie; ondergrond alleen ter verduidelijking. Krachtpijlen behouden hun aangrijpingspunt.
- Animatiebediening: `animatie-bediening.js`, Afspelen/Pauzeren en Opnieuw bij het beeld. Gebruik expliciet de klok voor frames, vertragingen en sequenties. Pauze bewaart toestand en resterende wachttijd; een onafhankelijke 3D-pauze is verboden.
- Statische uitleg en uitsluitend handmatige spellen krijgen geen automatische animatiebediening. Bij een voltooide animatie blijven de eigen herstartknoppen bruikbaar.
- Geen renderlus in 2D. Nieuwe modellen ruimen geometrieën, texturen en materialen op bij vervanging; observer, camera en renderer bij verlaten van de pagina. Geen nieuwe CDN of serververzoeken.
- WebGL-uitval zet terug naar zichtbaar, bruikbaar 2D met een melding. Verminderde beweging schakelt zelfstandige 3D-beweging uit; bestaande voorkeuren blijven intact.
- Test echte rendering en bediening op 1280 én 390 px. Een aanwezig element of lege WebGL-canvas is geen geslaagde visuele controle.
