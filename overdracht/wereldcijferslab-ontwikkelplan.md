# Wereldcijferslab 1.0 — ontwikkelplan en overdracht

Wereldcijferslab is een zelfstandige Proefversie voor vmbo-TL en havo/vwo. Leerlingen kiezen Nederland, de EU-27 of de wereld, lezen een herleidbaar cijfer, controleren de betekenis en gebruiken grafieken of een vergelijking met dezelfde definitie en hetzelfde meetjaar. De bronlaag ondersteunt de vakken aardrijkskunde, maatschappijleer, economie en natuurwetenschappen.

## Opbouw

- **Vrij proberen** opent met de bevolkingsstand, een grafiek, de bevolkingsmonitor en vier categorieën met samen 22 indicatoren. Alle tellers hebben een uitklapbaar informatiepaneel. De historische grafieken ondersteunen lijnen, staven, een meetpuntkiezer en een tabel. Grafiekvensters gebruiken 5, 10 en 20 kalenderjaren of de volledige beschikbare reeks.
- **Oefenen** bevat 13 vmbo-TL- en 14 havo/vwo-opdrachten. Leerlingen oefenen definities, voorraad en stroom, procentpunten, bronkwaliteit en de invloed van een andere noemer. Vijf rekenopdrachten hebben directe controle en afrondingsinstructies. Hints en correctie staan bij het antwoord. Voortgang en invoer zijn lokaal bewaard en werken tijdens de sessie door wanneer opslag geblokkeerd is.
- **Uitleg** laat de leerling een fictieve jaarbalans aanpassen. Uit elk bevolkingspaneel kan de leerling doorklikken naar de actuele werkvorm Vrij proberen van Bevolkingslab. Wereldcijferslab toont de vergelijkbare medio-jaarstanden van de Wereldbank. Bevolkingslab werkt met fictieve beginsituaties en heeft bij oplevering geen eigen officiële bevolkingsreeks.

## Techniek

De app draait rechtstreeks vanuit `site/aardrijkskunde/wereldcijferslab/`. `data.js` controleert de lokale JSON-bestanden. `berekeningen.js` rekent alleen met metingen uit hetzelfde gebied en jaar. `tellers.js` beheert de absolute UTC-klok. `grafieken.js` en `vergelijken.js` tonen alleen passende gegevens en melden hiaten. De interface- en onderzoeksmodules zijn los van de databerekeningen opgebouwd.

Tijdens een normale sessie vraagt de browser alleen bestanden van Oefenlab op. De bronnen openen via expliciete bronlinks. Afgeleide broncijfers en bronramingen blijven staan. De jaartellers lopen door waar recente jaarstromen beschikbaar zijn. De actuele bevolkingsschatting trekt de groei tussen twee opeenvolgende medio-jaarstanden tijdelijk door. Een vaste bronstand blijft in dezelfde monitor zichtbaar. De uitleg beschrijft het modeltempo en de stapgrootte. De NASA-teller gebruikt een fysisch model. Beweging stopt op verzoek en standaard bij een voorkeur voor minder beweging. Na hervatten rekent de teller opnieuw vanaf 1 januari.

## Broncontrole en vrijgave

- De import controleert selecties, bereiken, ontbrekende punten, onverwachte herzieningen en de EU-lidmaatschapscontrole voor de bevolkingsstand. Pas als alle bronreeksen geldig zijn, kan de momentopname lokaal in één stap worden vervangen.
- De updateprocedure kan met de openbare API’s van Wereldbank, Eurostat, WHO en het publieke OWID-downloadformaat werken. Het bronregister beschrijft de drie handmatig bijgehouden publicaties.
- De geplande GitHub Actions-controle wordt afzonderlijk beoordeeld. Een gewijzigde dataset wordt voorgesteld via een gegevens-PR. De publicatieroute van Oefenlab vereist een afzonderlijke handmatige handeling.
- De tegel, canonieke URL en sitemap gebruiken dezelfde interne route. Het kaartbeeld is een uitsnede van de bevolkingsgrafiek in de werkende app.
- Testresultaten en schermafbeeldingen staan in het [controlerapport](wereldcijferslab-controle.md). Definities en onderhoud staan in het [databronnenregister](wereldcijferslab-bronnen.md).
