# Herstel startpaginalabels, gezamenlijke 2D/3D-beelden en animatiebediening

De vorige update voegde losse 3D-panelen toe, waaronder ruimtelijke versies van vlakke schema's. Deze correctie gebruikt één beeld op dezelfde plaats, met dezelfde toestand. De startpagina toont afzonderlijke niveau- en activiteitslabels.

- Meetlab, Reflections, schakelschema's, vectorconstructies en de onafhankelijke extra Straling-modellen krijgen hun oorspronkelijke 2D-weergave terug.
- Zinvolle 3D blijft behouden. Druk heeft echte contactoppervlakken. Boot en helling krijgen ruimtelijke modellen; massa, dichtheid en diepgang blijven gekoppeld aan dezelfde bron. Titreerlab toont afzonderlijke vallende druppels, ook bij langzaam druppelen.
- Een gedeelde klok maakt pauze/hervatten en herstart mogelijk voor bestaande demonstraties, uitlegstappen en beide weergaven. Bestaande rekenmodellen blijven leidend.
- Zichtbare hoofdstukcodes in Druk en Hefbomen zijn vervangen door inhoudelijke titels. Bouwbronnen zijn bijgewerkt; onnodige SVG-extrusie en de bijbehorende loader zijn verwijderd.

Alle beslissingen, een overzicht vóór aanpassing, bestandslijst en teststatus per eis staan in `overdracht/herstel-3d/`. `site/index.html` en `onderdelen.js` bevatten alleen de gevraagde kaartlabels. `site/gedeeld/` bevat de gedeelde viewer, inhoudelijke modellen, stijl en animatieklok. De gewijzigde appbestanden laden deze componenten en behouden hun oorspronkelijke opdrachten en instellingen. `bronnen/` bevat de bijpassende bouwbronnen en browserregressies; CI voert de herstelregressies uit.

Controle: 69 HTML-bestanden/31 onderdelen statisch in orde; 54 paginadoelen op desktop/mobiel zonder scriptfouten, externe bronnen of ontbrekende bestanden. Gerichte Chromium-tests slagen voor echte rendering, één beeld, camera, 2D-terugkeer, vijf drukoppervlakken, boot/helling, zichtbare druppels op drie buretstanden, werkelijke bronpauze/herstart en WebGL-uitval. Eerdere bediening- en auditregressies slagen. Elf gegenereerde HTML-bestanden zijn vergeleken met de bouwuitvoer.

Bekend en behouden: Schakelingenlab/practicum scrollen horizontaal op mobiel (615/567 px bij 390 px). Niet afzonderlijk gecontroleerd: iedere mogelijke opgave/uitlegstap, echte hardware en didactische beoordeling door docent/leerlingen. Hosting/Plesk niet getest of gewijzigd. Geen merge en geen livepublicatie.
