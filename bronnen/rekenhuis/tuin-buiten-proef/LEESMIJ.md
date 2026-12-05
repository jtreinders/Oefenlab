# Tuin & buiten: losse stijlproef

Deze kavel is een **afzonderlijke proef**, geen wijziging aan het live Rekenhuis.
Serveer de repositoryroot met een lokale HTTP-server; open
`bronnen/rekenhuis/tuin-buiten-proef/index.html`. Geen opslag, beloningen, verbinding
met het huis of grote sportprojecten. Die onderdelen horen bij latere integratie.

- 16 bestaande catalogusartikelen uit Tuin & buiten; het 12×12-proefgebied is overgenomen en genormaliseerd uit de eerdere productieproef.
- Boom, struik, bloemenperk, tuinbank, vijver, parasol, ligstoel en hek gebruiken de oorspronkelijke 32 sprites, zonder aanpassing of kopie in deze map.
- Tuinhuisje, schommel, trampoline, fontein, tuintafel, buitenverlichting, moestuin en tuinpad hebben elk vier orthografische Blender-renders. `modellen/render-tuin-aanvulling.py` schrijft het draaipunt en contactpunten mee. `maak-sprites.py` snijdt af en rekent de pixelankers naar het vaste 2:1-spelraster om.
- Het terrein verandert de plaatsingsregels niet. De vier rasterhoeken volgen exact de geprojecteerde rand. Het selecteerbare tuinpad ligt op de lagere grondlaag.
- Plaatsing en botsingen gebruiken het bestaande model. De dieptevolgorde is dezelfde als in de landgoed-renderer, inclusief grond eerst.
- Controle: `node bronnen/rekenhuis/tuin-buiten-proef/controleer-tuin.mjs`; 16 objecten, 64 spriteverwijzingen, vier hoeken, botsing en kavelgrenzen.
- Getest in Chrome met dezelfde losse HTML: tuinhuisje, tuintafel, trampoline en tuinbank vier standen; tafel verplaatst; bezet en buiten de kavel geblokkeerd; raster en reset gecontroleerd.
