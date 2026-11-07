> Historie: dit document beschrijft de eerste ronde. Zie de [verdiepingsvergelijking](verdieping-vergelijking.html), [nieuwe beoordeling](visuele-beoordeling-verdieping.md) en [vervolgronde](vervolgronde.md) voor de actuele status.

# Materiaal- en productiestandaard

Bron: `bronnen/rekenhuis/assets/generate-gaming.mjs`; 48 zelfstandige SVG-aanzichten en een manifest. `--check` vergelijkt de volledige uitvoer byte voor byte. Projectie, 320×320-kader en anker (160,180) blijven gelijk. Vier geometrisch gedraaide aanzichten per model; wanddecoratie blijft alleen bij 0 en 3 plaatsbaar.

| Rol | Uitwerking |
|---|---|
| Antraciet | #252b31, lichte vlakken #414952, schaduw #171d24 |
| Metaal | #343b43, #15191e, reflectie #65737e; sledevoeten, verbindingen en bouten |
| Kunststof | Donkere panelen, glas-/behuizingsranden en beperkte reflecties |
| Stof/kunstleer | #303237 met radiaal volumeverloop; lokale afgeronde achthoeken, naden en enkele plooilijnen |
| Glas/scherm | Donkere basis, blauw/paars verloop, originele grafiek; smalle doorschijnende reflectie |
| Rood | #bc2830 voor constructieaccenten; #ff3947 alleen als losse lichtgloed |
| Koud wit | #eef7f5, beperkt in scherm-/posterinhoud en reflecties |

Contactschaduw: geroteerde voetcontour plus afzonderlijke pootvlakken. Lichtschaduw: vaste kleine schermverschuiving van de geroteerde contour, zodat de globale lichtrichting niet meedraait. Vormschaduw: donkere zijkanten, naden en onderranden tussen delen. Deze discrete vectorlagen zijn lichter dan tientallen filters, maar vervangen geen fysiek lichtmodel. Cilindervlakken gebruiken kijk-/lichtafhankelijke staaltinten.

Wanden: panelen en naden op bestaande vaste muursegmenten, geclipte kleine structuurpatronen, hoekdonkerte, plinten. Vloer: variërende donkere paneeltinten, naden, koel/rood omgevingsverloop. Raam: bestaande opening met extra dagkanten, reflectie en vensterbank. Deursegmenten, drempels en raamvoorwaarden blijven uit de oorspronkelijke bouwgeometrie volgen.

De architectonische rode bovennaad is bewust zwak. De koopbare LED voegt zichtbare bron- en vloergloed toe. Drie eenvoudige SVG-paden gebruiken de bestaande aan/uit-, pauze- en reduced-motionklassen. Geen zware filters of doorlopende decoratieve animaties. Schermlicht zit voornamelijk in de illustratie; reflecties op andere meubels zijn nog onvoldoende.

Winkel en inventaris gebruiken dezelfde `resolveVisual`-bron als de spelobjecten. Er zijn geen afwijkende marketingafbeeldingen. De bestaande schaal en uitsnede blijven behouden; kleine headsetdetails verdwijnen op 390 px deels. Selectie via inventaris blijft bruikbaar.
