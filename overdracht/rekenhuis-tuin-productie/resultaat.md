# Tuin & buiten — complete speelbare voorbeeldtuin

Alle zestien bestaande tuinartikelen staan in een aparte interactieve voorbeeldtuin. De acht goede 4C/4D-illustraties blijven ongewijzigd. De acht overige artikelen gebruiken nieuwe directe AI-pixels met houtnerf, steen, water, metaal en organisch groen. Geen nieuwe artikelen, prijzen of spelregels.

## Openen

Branch `production/rekenhuis-tuin-compleet-20261108`. Start `python3 -m http.server 8000 --directory site` en open **http://localhost:8000/wiskunde/rekenhuis/garden-room.html**. Kies, draai, sleep, plaats via tegel of kolom/rij, berg op en plaats terug. De bestaande buitenregels begrenzen het perceel en houden ruimte rond het huis vrij. De presentatiefocus ligt op de tuin; het huis wordt niet getekend, maar blijft wel een echte plaatsingsbeperking. Eigen sleutel `rekenhuis_productie_garden_v1`; gewone voortgang en de eerdere 4D-proef blijven apart. Export/import en vergelijken met dezelfde tuin met bestaande beelden zijn beschikbaar.

## Alle artikelen

| ID | Bron/besluit |
|---|---|
| garden-tree | Goede 4C-boom behouden |
| garden-shrub | Goede 4D-struik behouden |
| garden-flowers | Goed 4D-bloemenperk behouden |
| garden-bench | Goede 4D-tuinbank behouden |
| garden-umbrella | Goede 4D-parasol behouden |
| garden-lounger | Goede 4D-ligstoel behouden |
| garden-pond | Goede 4D-vijver behouden |
| garden-fence | Goed 4D-hek behouden |
| garden-table | Nieuw AI-beeld: eikenhout en zichtbare verbindingen |
| garden-swing | Nieuw AI-beeld: complete houten schommel met hangende zitting |
| garden-trampoline | Nieuw AI-beeld: frame, poten, mat, net en veiligheidsstangen |
| garden-fountain | Nieuw AI-beeld: natuursteen en stromend water |
| garden-path | Nieuw AI-beeld: één bestaande natuursteentegel, geen nieuw terreinartikel |
| garden-shed | Nieuw AI-beeld: houten tuinhuisje, groen dak, raam en deur |
| garden-light | Nieuw AI-beeld: metaal, glas, warm licht en stenen voet |
| garden-vegetables | Nieuw AI-beeld: houten bak met gevarieerde groenten en aarde |

De zes sportprojecten zijn bestaande bouwprojecten, geen afzonderlijke vastgestelde stijlcollectie; hun prijzen, fasen en beelden blijven intact. Het historische voorstel Sport & Stadion is niet als nieuwe collectie geactiveerd.

## Voor/na

| Breedte | Voor | Na |
|---|---|---|
| 390 | [Tuin](../../bronnen/rekenhuis/productie/garden/screenshots/voor-390.png) | [Tuin](../../bronnen/rekenhuis/productie/garden/screenshots/na-390.png) |
| 768 | [Tuin](../../bronnen/rekenhuis/productie/garden/screenshots/voor-768.png) | [Tuin](../../bronnen/rekenhuis/productie/garden/screenshots/na-768.png) |
| 1280 | [Tuin](../../bronnen/rekenhuis/productie/garden/screenshots/voor-1280.png) | [Tuin](../../bronnen/rekenhuis/productie/garden/screenshots/na-1280.png) |

Echte browserbeelden; dezelfde zestien plaatsingen en camera. Onder de tuin staat het complete artikeloverzicht met vier aanzichten. Bron: bestaande goedgekeurde conceptplaat, één nieuwe transparante [AI-sheet](../../bronnen/rekenhuis/productie/garden/voor-achter-bron.png), [prompt](../../bronnen/rekenhuis/productie/garden/prompt.txt), [exportspecificatie](../../bronnen/rekenhuis/productie/garden/spec.json), [manifest](../../site/wiskunde/rekenhuis/assets/garden-production/manifest.json). Voor-/achterbeelden plus spiegeling. Twee visuele correctierondes: eerst de tuin krapper kaderen, huis uit de tuinpresentatie laten en dubbele schaduwen onder behouden beelden vermijden; daarna op 390 px de linkermarge verruimen zodat de moestuin volledig binnen beeld blijft. Geen Blender en geen nieuwe generatie voor behouden artikelen.

## Uitgevoerde controles

101/101 bestaande modeltests en twee aanvullende tuin-/opslagtests groen. Alle zestien betaalde artikelen en vier rotaties volgen `placeOutdoor`; import/export valideert echte speldata en verbiedt huisoverlap. 32 nieuwe lossless WebP’s en metadata bytegelijk bij herexport; 47 browsermodules actueel; algemene sitecontrole Alles in orde.

Chromium 156 op 390/768/1280: zestien artikelen plaatsen, selecteren, vier richtingen, opbergen/terugplaatsen, herladen en echte export/import geslaagd. Gewone save bytegelijk. Geen pagina-/HTTP-fouten, externe verzoeken of horizontale overloop. Beschadigde/geblokkeerde opslag blijft intact met speelbare vensterproef. [Resultaten](../../bronnen/rekenhuis/productie/garden/browser-results.json); herhaal met `node bronnen/rekenhuis/productie/garden/acceptance.cjs` bij draaiende server.

## Grenzen en samenloop

AI-richtingen kunnen enigszins verschillen; trampolinegaas en water zijn illustratie, geen simulatie. De bestaande 4D-lichtzijde blijft behouden. De tuin wordt op mobiel als compleet overzicht getoond; individuele beelden staan eronder groter. Geen fysieke telefoon of Safari getest. Bestaande kamerstijlen en sportprojecten zijn ongewijzigd. `main` tijdens afronding opnieuw gecontroleerd op `21595e06`: alleen Stoffenonderzoekslab en bijbehorende workflows veranderden sinds de productie begon, geen Rekenhuis-bestand. Niet gemergd of gepubliceerd.

Definitieve samenloopcontrole: alle vijf stijlkandidaten combineren zonder conflicten met actuele main `21595e06`; 116 modeltests groen, 60 browsermodules actueel, sitecontrole Alles in orde. De korte-klikfout door pointercapture is opgelost. De laatste tuinacceptatie bevestigt echte muis-/aanraakselectie van alle zestien artikelen op 390/768/1280. Een scheef buitenraakvlak heeft niet altijd zijn rechthoekmidden binnen het klikgebied; de test gebruikt daarom een bereikbaar punt in het vaste raakvlak, zoals #407. Geen hitbox, footprint of plaatsingsregel veranderd. Zie het [centrale opleverrapport](https://github.com/jtreinders/Oefenlab/blob/production/rekenhuis-pipeline-inventaris-20261108/overdracht/rekenhuis-productie/oplevering.md).
