# Winkelreferenties, ronde 1

Zes winkelobjecten naar de door JT gedeelde platen: aquarium en telescoop voor
binnen, sneeuwbol en slee voor de winter, kampvuur en hangmat voor de tuin.
Vier beelden per object uit hetzelfde model, geen spiegeling van een afgewerkte
afbeelding. Alle beelden zijn transparante WebP's.

## Beelden opnieuw maken

1. Blender 4.3: `blender -b -t 8 -P bronnen/rekenhuis/winkelreferenties/maak-winkelbeelden.py -- /tmp/winkelbeelden`.
2. Met Python en Pillow: `python3 bronnen/rekenhuis/winkelreferenties/verwerk-winkelbeelden.py /tmp/winkelbeelden`.
3. Bouw en controleer de browsermodules met `python3 bronnen/rekenhuis/bouw-browser.py` en daarna met `--check`.

De orthografische camera staat op 30° elevatie. De rasterprojectie is
40 beeldpixels per grondhorizontaal en 20 per grondverticaal per rasteras.
Het grondanker van elk aanzicht is vóór het transparant bijsnijden gemeten.
Oneven kwartslagen wisselen breedte en diepte. Alleen de zes nieuwe ID's en hun
prijzen worden toegevoegd; bestaande opslag, prijzen en rekenbeloningen blijven gelijk.

Dit is de eerste productieronde uit drie unieke objectplaten. De reeds
aanwezige kerstboom, tuinfakkels, sportvelden en korte brug zijn geen doel
van deze ronde. De langere brug heeft een apart plaatsingsvraagstuk (#1253).
