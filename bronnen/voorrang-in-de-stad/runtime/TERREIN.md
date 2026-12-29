# Vrije terreinverkenning en Wandeltocht (#2755)

Afzonderlijke spelmodus: alle bestaande bestuurbare landvoertuigen (fiets, e-bike, fatbike, auto) kunnen in de vrije omgeving langzaam verkennen. Wandeltocht gebruikt een voetganger met optionele ogen-/derdepersoonscamera. Geen les, examenoordeel of reguliere routescore; de actor is geen `w.speler`. Boten blijven in hun bestaande vaarwerkvorm. Pilotkaartcapaciteiten volgen het publicatiemanifest; op Ameland en Schiermonnikoog geen vrije auto-optie.

De echte geladen terrein-/wegmesh bepaalt de hoogte en ondergrond, zonder terugtrekken naar de rijlijn. Ontbrekende grond (groenvlak zonder echte terreinmesh), daken, water, obstakels, steile hoogteovergang en kaartgrens blokkeren de beweging; de volledige voetafdruk wordt gecontroleerd. De bestaande noodremfunctie reageert ook op de onafhankelijke terreinactor; zonder actor verandert de verkeersmotor niet. Het is een eenvoudige spelmodus met lokale begrenzing, **geen** uitspraak over werkelijke toegankelijkheid, rij- of wandelrechten op locaties. Geen garantie dat alle dynamische botsingen in iedere situatie vermeden worden. Nieuwe kaartherstelpunten blijven afzonderlijk.

Bediening: pijltjes/WASD, ingedrukte aanraakknoppen, stop, terug naar start, rondkijken door slepen en wissel tussen camera-standen. De speler kiest een veilige plek bij het menugebied; als geen betrouwbare ondergrond geladen is, duidelijke melding en fly-over blijft mogelijk.

Vervolgtest: `node --test bronnen/voorrang-in-de-stad/runtime/terrein.test.mjs`. Met werkelijk net.bin: `node bronnen/voorrang-in-de-stad/runtime/proef-terrein-verkeer.mjs /pad/naar/net.bin`. De normale game moet op 390/1280 px en de gewone verkeersles, het examen, varen en fly-over na iedere wijziging onveranderd werken; route-/kaartdata blijven buiten de repository. Test ook groen, water, gebouw, obstakel, vlakke/steile helling en kaartgrens.

De hoogte van nieuwe pilots wordt nog onafhankelijk gecontroleerd. De verkenner volgt de geladen modelmesh; dat bewijst niet dat het terrein de absolute werkelijke AHN-hoogte heeft.
