# Rekenhuis Klassiek – losse speelproef

Herwerking van het klassieke concept van 18 november: visgraatparket, warme
lambrisering, een schuifraam met bomenlaan, een leren fauteuil met capitons
en een walnoten bibliotheekkamer. De basisvorm bepaalt de plaatsing;
de zichtbare render is per aanzicht opnieuw belicht. Het bed heeft één
doorlopende stoffen mesh met plooien, stiknaden en een afgeronde zoom.

Open `index.html` via een statische server vanuit de checkout en draai
`node controleer-klassiek.mjs` vanuit deze map. De vier afwerkingen
zijn afzonderlijke, niet draaibare aankopen. Het schilderij is alleen langs de
rechterwand verplaatsbaar. Bij proefstart staan acht meubels klaar. Met 120
proefmunten kun je alle aankopen doen en houd je er 22 over. Verversen of
“Beginopstelling” herstelt de demo. Geen echte aankopen, opslag, wijzigingen
aan spelers of koppeling aan de live site.

`kalibreer-kamer.py` registreert de lege kamer op de vier spelrasterhoeken.
`modellen/schilder-landschap.py` maakt het doek voor de vergulde lijst.
`blender -b -t 6 --python modellen/render-klassiek.py` rendert de voorwerpen
(Blender 4.5 met Cycles, RGBA; geen denoise-extensie nodig).
`maak-sprites.py` snijdt de transparante randen weg en bewaart de ankers.
De aparte offline speelproef gebruikt dezelfde sprites; de originele
kalibratieplaat `refs/lege-kamer.png` staat in het bronpakket, niet in de site.
Het gekalibreerde beeld `assets/room.webp` is al opgenomen.
