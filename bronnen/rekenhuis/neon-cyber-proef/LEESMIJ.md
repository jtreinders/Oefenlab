# Neon & Cyber: afgeschermde kamerproef

Negen proefobjecten in een eigen nachtkamer, naar het afzonderlijke stijlconcept.
Geen herkleuring van Hardcore Gaming. Eigen gebogen schermen (vast aan het
bureau), pc met lichtventilatoren, hexagonen, circuitkleed, lichtkubus,
kast, stoel, plant en een laag bed. Het beddengoed is een doorlopend
stofvlak met asymmetrische plooien, stiknaden, zachte kussens en getinte
textuur. Cyaan, magenta en indigo hebben elk een eigen laag.

De proef blijft buiten site/, opslag, economie en de catalogus. De stad is
raamzicht, geen speelgebied. Camera en vloer volgen het vaste 2:1-spelraster.
De architectuurbasis gebruikt de vier zichtbare hoekankers in kamervloer.json.
De meubels mogen bewegen en kwartslagen draaien. De losse neonwanddecoratie
heeft twee toegestane wandposities; het raam blijft vrij.

- Vanaf de projectroot via lokale HTTP-server: bronnen/rekenhuis/neon-cyber-proef/index.html.
- Controle: node bronnen/rekenhuis/neon-cyber-proef/controleer-winkel.mjs.
- Reproduceer de 36 transparante Blender-views met modellen/render-neon.py;
  maak-sprites.py bewaart de ankers en zet de afgesneden sprites om.
- In Chrome: bed, bureau, stoel en pc vier standen; bureau verplaatst,
  een ingenomen plek geweigerd, wandlampen naar andere wand en raamcel geweigerd.


## Afwerkingswinkel (nieuwe proef)
Raam met stijleigen uitzicht en wanddecoratie worden afzonderlijk gekocht. De
raamopening staat vast in de linker buitenwand; de decoratie is niet langer
vrij draaibaar maar blijft langs haar eigen wand verplaatsbaar. De oudere
positie- en rotatieproef hierboven beschrijft de eerste bouwronde. In de
huidige versie toont de winkeltest dat het proefsaldo 70 → 38 → 20 gaat,
dubbelaankopen worden geweigerd en een reset de aankopen wist. De winkel is
niet verbonden met echte munten, catalogus of gebruikersopslag.
