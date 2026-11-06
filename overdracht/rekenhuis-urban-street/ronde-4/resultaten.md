# Urban ronde 4 — huisoverzicht en atelier

## Presentatie

De geselecteerde kamer en het huisoverzicht gebruiken dezelfde `presentationRoom()`-regel: uitsluitend profiel `urban-trial` presenteert Cozy als Urban. Een nieuwe kamerbeschrijving gaat naar `roomShell()`, zonder mutatie van de save. Gaming en andere stijlen behouden hun eigen architectuur. Zonder proefprofiel blijft Cozy gelijk.

## Plaatsingsontwerp atelier

Afzonderlijk voorbeeldspel, geen uitbreiding van een echt spel en geen migratie van het bestaande 6×6-voorbeeld. Via de bestaande bouwtransactie komt een 6×8-kamer ten zuiden van de lege startkamer (wereldpositie 0,6). De bestaande prijs blijft 1500 munten, de negen objecten samen 113. Het voorbeeld verdient via bestaande resultaten voldoende munten; bouwbewijs, saldo en export worden gewoon gevalideerd.

Coördinaten hieronder zijn **nulgebaseerd** en lokaal in het atelier. Rotatie 0 voor alle artikelen.

| Artikel | x | y | Voetafdruk | Laag |
|---|---:|---:|---|---|
| Bureau | 0 | 3 | 2×1 | furniture |
| Boekenkast | 4 | 0 | 2×1 | furniture |
| Stoel | 1 | 4 | 1×1 | furniture |
| Bed | 5 | 5 | 1×2 | furniture |
| Bank | 0 | 6 | 2×1 | furniture |
| Kleed | 1 | 4 | 3×2 | floor |
| Skateboard | 4 | 7 | 1×1 | furniture |
| Sportposter | 0 | 0 | 2×1 | wall |
| Vloerlamp | 4 | 4 | 1×1 | furniture |

Het model heeft deze matrix vóór implementatie volledig geplaatst en geëxporteerd. Deur op (2,0), breedte 1; de bijbehorende tegel blijft leeg. Kolom x=2 blijft als looplijn vrij van meubels. Het westraam blijft aanwezig; de poster hangt aan de noordwand naast de deur. Alleen het kleed overlapt de stoel, wat volgens de bestaande lagenregels geldig is. Raamafmetingen, botsingsregels en oude wanddecoraties veranderen niet.

Opslagontwerp: `rekenhuis_urban_atelier_v1`, profiel-ID `urban-atelier-v1`, opt-in `?urbanproef=1&urbanvoorbeeld=atelier`. De bestaande route `urbanvoorbeeld=1` en sleutel `rekenhuis_urban_voorbeeld_v1` blijven behouden. Een bestaande atelier-save wordt herladen, nooit opnieuw ingericht. Beschadigde of geblokkeerde opslag blijft beschermd zoals bij het eerste voorbeeld. Terugkeer naar eigen spel en wisselen tussen beide voorbeelden lezen/schrijven uitsluitend de gekozen sleutel.

## Controle

Opdracht 1: 98 modeltests geslaagd; gerichte browsermatrix op 390/768/1280 geslaagd. Zes screenshots: `*-kamer.png` en `*-huis.png`. Op 390 px is baksteen/beton herkenbaar en blijven meubels los zichtbaar; geen horizontale overloop. De algemene `browser.cjs` is daarna volledig geslaagd, inclusief oude saves 1–5, bouwen/verdiepingen, tuin/sport en proeven 4B/4C/4D. Pas daarna is de atelierroute geïmplementeerd.


Eindcontrole na implementatie van het atelier:

- **101 Rekenhuis-modeltests** geslaagd, inclusief 14 Urban-integratietests; 0 mislukt.
- Gerichte browsermatrix `browser-urban-rooms.py`: **390, 768 en 1280 px** geslaagd. Geselecteerde kamer, huisoverzicht met beide kamers, Cozy/Gaming, eigen 6×6-voorbeeld, atelier, touchselectie/draaien/opbergen, herladen, echte bestandsimport/export en bytegelijke isolatie van drie sleutels gecontroleerd. De atelierparameter zonder Urban-opt-in activeert niets.
- Extra browsercontrole op 1280 px: beschadigde atelieropslag blijft intact; bij geblokkeerde opslag blijft het atelier zichtbaar en als geldig bestand exporteerbaar.
- Browserkoppelingen **5A en 5B** volledig geslaagd, met echte antwoorden, hervatten, ontvangst, opslagfouten en bescherming tegen dubbele betaling. Deze suites draaiden bij opdracht 1; economie en ontvangst zijn daarna niet gewijzigd.
- Snelle Rekenlab-set: **185 tests** geslaagd.
- Browserbouwcontroles: **43 Rekenhuis- en 75 Rekenlab-modules** in orde. Urban-generator: **36 SVG-aanzichten** exact.
- `python3 tools/controleer.py`: **geen fouten**, alleen de reeds bestaande Meetlab-leerhulpwaarschuwing buiten scope.
- **Twaalf screenshots**, vier per breedte: oorspronkelijke kamer/huis en atelier/kamer met huisoverzicht. De ateliermatrix is vooraf als tijdelijk browserbeeld op 390 px beoordeeld; de poster is links van de deur gezet om bedekking door de kast te voorkomen.
- Actuele main zonder conflicten opgenomen; alleen Rekenhuis, zijn tests en deze overdracht verschillen van main. Open PR's #348/#349/#350 (Rekenlab) en #308/#309/#310 (Weerlab) zijn geen noodzakelijke voorgangers en zijn niet aangepast.

Getest met lokaal Chromium. Echte mobiele hardware, Firefox, WebKit en schermlezer zijn niet getest. Geen productiepublicatie uitgevoerd; de bestaande publicatieworkflow is alleen handmatig te starten en is niet gestart.

Herhalen: serveer `site/` op poort 8099, stel eventueel `REKENHUIS_BROWSER` in en voer `python3 bronnen/rekenhuis/tests/browser-urban-rooms.py` uit. Standaard draait de volledige driematenmatrix; `REKENHUIS_WIDTHS=1280` is alleen een gerichte herhaling.
