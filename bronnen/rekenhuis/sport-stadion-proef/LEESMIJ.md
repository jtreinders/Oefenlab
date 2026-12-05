# Sport & Stadion, losse kamerproef

Afzonderlijke proef met negen nieuwe meubelontwerpen: het teamblauwe bed, de
locker en de zitzak uit Sport & Team opnieuw gemodelleerd plus sportbureau,
stoel, bokaal, vloerlamp, veldkleed en een ingelijst teamshirt. Geen clubmerken.
De oudere V2/V3-uitvoer zelf (met verschillende perspectieven) is niet hergebruikt.
Het stadion is alleen een zicht door het raam, geen speelgebied.

Vaste 2:1-spelprojectie. De vier gemeten zichtbare vloerhoeken en de registratie
zijn vastgelegd in `kamervloer.json`. Van de meubels zijn vier orthografische
kwartslagbeelden gemaakt; de lijst gebruikt alleen twee geldige wandstanden.
Spel- en beeldlaag zijn gescheiden. Prijzen, beloningen, opslag en echte
catalogus-ID's vallen buiten deze proef. Er verandert niets in site/.

- Lokale HTTP-server vanaf de projectroot; open `bronnen/rekenhuis/sport-stadion-proef/index.html`.
- `node bronnen/rekenhuis/sport-stadion-proef/controleer-sport.mjs`: 9 plaatsingen, 34 standen, vier hoeken, botsing en raam getest.
- In Chrome: de drie historische meubels plus bureau vier standen; bureau
  verplaatst en botsing geweigerd; teamshirt naar andere wand, raamplek geblokkeerd.
- `modellen/render-sport.py` maakt de Blender-modellen en gerenderde PNG’s; `maak-sprites.py` snijdt de transparante renders af en bewaart de spelankers.

## Stoffering bijgesteld na visuele beoordeling
Het dekbed volgt één gedrapeerd stofvlak met asymmetrische omboording,
geweven kleurbanen, kleine vezelstructuur, plooien en gestikte naden.
De vier voetenankers en voetafdruk zijn exact overgenomen. Alleen het bed
wijzigt visueel; vloer en andere meubels bleven gelijk. In Chrome opnieuw
alle vier de bedstanden en verplaatsing naar een vrij vak gecontroleerd.
